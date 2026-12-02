'use strict';

const engine = window.BonbonEngine;
const { size, count, levels, chapters } = engine;
const $ = id => document.getElementById(id);
const boardElement = $('board');
const mapDialog = $('map-dialog');
const resultDialog = $('result-dialog');
const helpDialog = $('help-dialog');
const rewardsDialog = $('rewards-dialog');
const moveText = $('moves');
const swapNote = 'Swipe or tap two candies to match three.';
const popNote = 'Tap a group of three or more matching candies.';
const labels = {
  berry: 'Berry candy', lemon: 'Lemon candy', mint: 'Mint candy',
  violet: 'Grape candy', orange: 'Orange candy', blue: 'Blueberry candy', frost: 'Frosting layer', points: 'Points'
};
const specials = { row: 'row-striped', column: 'column-striped', burst: 'burst', rainbow: 'rainbow' };
const boosterTypes = ['hammer', 'shuffle', 'star', 'sweep'];
const boosterNotes = { hammer: 'Tap a candy to clear its tile.', star: 'Tap a candy to clear that color.', sweep: 'Tap a candy to clear its row.' };
const saveKey = 'bonbon-alley-save-v1';
let save = {
  current: 0, best: {}, attempts: {}, muted: false, streak: 0, supplies: 0,
  collected: {},
  music: true, haptics: true, quietMotion: false, tutorial: {}, bestScores: {}
};
try {
  const saved = JSON.parse(localStorage.getItem(saveKey));
  if (saved && Number.isInteger(saved.current) && levels[saved.current] && saved.best && saved.attempts) {
    save = { ...save, ...saved };
  }
} catch {
  // Storage can be unavailable in restricted browsing contexts.
}

let levelIndex = save.current;
let state;
let level;
let selectedChapter = 0;
let locked = false;
let selected = -1;
let booster = null;
let suggested = [];
let touch = null;
let keyboardCell = 0;
let coached = [];
let checkpointSaved = false;
const cells = [];
const pieceViews = new WeakMap();

function candy(piece) {
  const node = document.createElement('span');
  node.className = 'candy ' + piece.color + (piece.special ? ' special-' + piece.special : '');
  node.setAttribute('aria-hidden', 'true');
  return node;
}

function writeSave() {
  try {
    localStorage.setItem(saveKey, JSON.stringify(save));
    checkpointSaved = true;
  } catch {
    checkpointSaved = false;
  }
}

function note(message = level.mode === 'pop' ? popNote : swapNote, emphasis = false) {
  const line = $('board-note');
  line.removeAttribute('aria-label');
  line.textContent = message;
  line.classList.toggle('combo', emphasis);
}

function updateFocus(index) {
  cells[keyboardCell].tabIndex = -1;
  keyboardCell = index;
  cells[index].tabIndex = 0;
}

function delay(ms) {
  return feedback.motion() ? new Promise(resolve => setTimeout(resolve, ms)) : Promise.resolve();
}

function renderBoard(drops = new Map()) {
  const animations = [];
  const movePieces = drops.size && feedback.motion();
  const falling = [];
  const pitch = movePieces ? cells[size].offsetTop - cells[0].offsetTop : 0;
  for (let i = 0; i < count; i++) {
    const tile = cells[i];
    const piece = state.board[i];
    const frosted = state.frost.includes(i);
    const glazed = state.glaze.includes(i);
    const flavor = piece.special === 'rainbow' ? 'Rainbow candy' : labels[piece.color];
    const effect = piece.special && piece.special !== 'rainbow' ? ', ' + specials[piece.special] : '';
    const position = (Math.floor(i / size) + 1) + ', column ' + (i % size + 1);
    const name = flavor + effect + (glazed ? ', double frosting' : frosted ? ', frosted' : '') + ', row ' + position;
    if (tile.getAttribute('aria-label') !== name) tile.setAttribute('aria-label', name);
    tile.setAttribute('aria-pressed', i === selected);
    tile.classList.toggle('active', i === selected);
    tile.classList.toggle('frost', frosted);
    tile.classList.toggle('glaze', glazed);
    tile.classList.remove('pop', 'suggest');

    let node = pieceViews.get(piece);
    if (!node) {
      node = candy(piece);
      pieceViews.set(piece, node);
    }
    if (tile.firstElementChild !== node) tile.replaceChildren(node);
    if (movePieces && drops.has(i)) falling.push([i, node, drops.get(i)]);
  }
  for (const [i, node, rows] of falling) {
    const distance = pitch * rows;
    const from = '0 -' + distance + 'px';
    const stagger = (i % size) * .012;
    animations.push(feedback.animate(node, [
      { translate: from },
      { translate: from, offset: stagger, easing: 'cubic-bezier(.38,.05,.62,1)' },
      { translate: '0 1.5px', offset: .90, easing: 'ease-out' },
      { translate: '0 0' }
    ], Math.min(258, 154 + 17 * rows), 'linear'));
  }
  return Promise.all(animations);
}

function renderMoves() {
  moveText.textContent = state.moves;
  moveText.parentElement.classList.toggle('low', state.moves <= 4);
}

function renderHUD() {
  renderMoves();
  const score = $('score');
  const points = state.score.toLocaleString('en-US');
  if (points !== score.textContent) score.textContent = points;
  const targets = $('targets');
  for (const [color, remaining] of Object.entries(state.goal)) {
    let target = targets.querySelector('[data-goal="' + color + '"]');
    if (!target) {
      target = document.createElement('div');
      target.className = 'target';
      target.dataset.goal = color;
      target.setAttribute('role', 'img');
      const isMarker = color === 'frost' || color === 'points';
      const icon = isMarker ? document.createElement('span') : candy({ color });
      if (isMarker) {
        icon.className = color === 'frost' ? 'frost-glyph' : 'points-glyph';
        icon.textContent = color === 'frost' ? '❄' : '✦';
      }
      target.append(icon, document.createElement('span'));
      targets.append(target);
    }
    const previous = target.dataset.amount;
    if (previous === String(remaining)) continue;
    const summary = labels[color] + (remaining ? ': ' + remaining + ' left' : ': complete');
    target.setAttribute('aria-label', summary);
    target.title = summary;
    target.dataset.amount = remaining;
    target.classList.toggle('complete', remaining === 0);
    target.style.setProperty('--filled', Math.min(1, 1 - remaining / level.goal[color]));
    target.lastElementChild.textContent = remaining ? remaining.toLocaleString('en-US') : '✓';
    if (previous !== undefined && remaining < Number(previous)) {
      feedback.animate(target, [
        { transform: 'scale(1)' }, { transform: 'scale(1.14)', offset: .42 }, { transform: 'scale(1)' }
      ], 205);
    }
  }
  renderControls();
}

function canUse(type) {
  return state.charges[type] > 0 || (save.supplies > 0);
}

function spend(type) {
  if (state.charges[type] > 0) state.charges[type]--;
  else save.supplies--;
}

function renderControls() {
  for (const type of boosterTypes) {
    const button = $(type);
    const available = canUse(type);
    button.disabled = locked || state.status !== 'active' || !available;
    button.querySelector('.charge').textContent = state.charges[type] || (available ? '+' : '0');
    if (type !== 'shuffle') button.setAttribute('aria-pressed', booster === type);
  }
  $('hint-button').disabled = locked;
  $('hint-text').textContent = state.status === 'active' ? 'Hint' : 'Result';
  $('hint-button').title = state.status === 'active' ? 'Show a possible move' : 'Show the level result';
  for (const id of ['map-button', 'help-button', 'settings-button', 'supplies-button', 'coach-skip']) {
    $(id).disabled = locked;
  }
  const share = $('supplies-button');
  share.hidden = save.supplies === 0;
  share.textContent = save.supplies + (save.supplies === 1 ? ' supply' : ' supplies');
  boardElement.setAttribute('aria-busy', locked);
}

function hideHints() {
  suggested.forEach(i => cells[i].classList.remove('suggest'));
  suggested = [];
}

function deselect() {
  if (selected < 0) return;
  cells[selected].classList.remove('active');
  cells[selected].setAttribute('aria-pressed', 'false');
  selected = -1;
}

function boardRandom(attempt) {
  if (attempt.seed == null) return Math.random;
  return () => {
    attempt.seed = (Math.imul(1664525, attempt.seed) + 1013904223) >>> 0;
    return attempt.seed / 4294967296;
  };
}

function makeAttempt(config, seed = null, streak = 0) {
  const attempt = {
    seed,
    score: 0,
    moves: config.moves,
    goal: { ...config.goal },
    frost: config.frost?.slice() || [],
    glaze: config.glaze?.slice() || [],
    charges: { hammer: 1, shuffle: 1, star: 1, sweep: 1 },
    status: 'active'
  };
  attempt.board = engine.createBoard(config.colors, boardRandom(attempt), config.mode);
  const bonuses = [[31, 'row'], [17, 'burst'], [24, 'rainbow']];
  for (const [index, special] of bonuses.slice(0, streak)) attempt.board[index].special = special;
  return attempt;
}

function openLevel(index, retry = false) {
  level = levels[index];
  levelIndex = index;
  save.current = index;
  if (retry || !save.attempts[index]) {
    const streak = save.best[index] ? 0 : save.streak;
    save.attempts[index] = makeAttempt(level, null, streak);
  }
  state = save.attempts[index];
  state.glaze ||= [];
  state.charges.sweep ??= 1;
  displayStage();
}

function displayStage() {
  deselect();
  updateFocus(0);
  booster = null;
  hideHints();
  const district = chapters[Math.floor(levelIndex / 8)];
  $('stage').dataset.theme = district.theme;
  document.documentElement.dataset.district = $('stage').dataset.theme;
  $('level-number').textContent = 'Level ' + String(levelIndex + 1).padStart(2, '0');
  $('level-name').textContent = level.name;
  $('mode-chip').textContent = level.mode === 'pop' ? 'Tap Groups' : 'Match 3';
  $('streak-chip').hidden = save.streak === 0;
  $('streak-chip').textContent = save.streak + ' win streak';
  boardElement.classList.toggle('pop-mode', level.mode === 'pop');
  note();
  feedback.resetEffects();
  $('targets').replaceChildren();
  renderBoard();
  renderHUD();
  updateCoach();
  writeSave();
  if (state.status !== 'active') showResult();
}

function coachMode() {
  if (state.status !== 'active' || save.best[levelIndex] || state.score > 0 || state.moves < level.moves) return null;
  if (levelIndex === 0 && !save.tutorial.swap) return 'swap';
  if (levelIndex === 8 && !save.tutorial.pop) return 'pop';
  return null;
}

function updateCoach() {
  coached.forEach(i => cells[i].classList.remove('coached'));
  const mode = !booster && coachMode();
  coached = mode ? engine.hint(state.board, level.mode) || [] : [];
  const show = coached.length > 0;
  $('coach-tip').hidden = !show;
  $('board-note').classList.toggle('has-coach', show);
  if (!show) return;
  coached.forEach(i => cells[i].classList.add('coached'));
  if (mode === 'pop') {
    $('coach-text').textContent = coached.length === 1
      ? 'Tap the glowing special candy to activate it.'
      : 'Tap a glowing candy to clear its matching group.';
  } else {
    $('coach-text').textContent = 'Swipe one glowing candy toward the other, or tap both.';
  }
}

function finishCoach() {
  const mode = coachMode();
  if (!mode) return;
  save.tutorial[mode] = true;
  updateCoach();
}

function showSettings() {
  $('setting-sound').checked = !save.muted;
  $('setting-music').checked = save.music;
  $('setting-haptics').checked = save.haptics;
  $('setting-motion').checked = save.quietMotion;
  $('haptics-setting-row').hidden = !window.CarmenTouch;
  $('save-status').textContent = checkpointSaved
    ? 'Progress saves automatically on this device.'
    : 'Progress could not be saved on this device.';
  $('settings-dialog').showModal();
  window.CarmenUpdates?.refresh();
}

function applyOptions() {
  feedback.update(save);
  feedback.unlock();
  writeSave();
}

function canAct() {
  return !locked && state.status === 'active';
}

function beginTurn() {
  locked = true;
  deselect();
  hideHints();
  renderControls();
}

function endTurn() {
  locked = false;
  renderControls();
}

function displacement(a, b, amount = 1) {
  return (cells[b].offsetLeft - cells[a].offsetLeft) * amount + 'px ' +
    (cells[b].offsetTop - cells[a].offsetTop) * amount + 'px';
}

async function trySwap(a, b, fraction = 0) {
  if (!canAct() || level.mode === 'pop' || !engine.adjacent(a, b)) return;
  feedback.unlock();
  beginTurn();
  engine.swap(state.board, a, b);
  const plan = engine.swapPlan(state.board, a, b);
  if (!plan) engine.swap(state.board, a, b);
  const pieces = [cells[a], cells[b]];
  const paths = [[a, b], [b, a]].map(([from, to]) => {
    const beginning = { translate: displacement(from, to, fraction) };
    const end = { translate: displacement(from, to) };
    if (plan) return [beginning, end];
    return [beginning, { translate: displacement(from, to, Math.max(.78, fraction)), offset: .37 }, { translate: '0 0' }];
  });
  pieces.forEach(tile => tile.classList.add('in-motion'));
  await Promise.all(pieces.map((tile, i) => feedback.animate(
    tile.firstElementChild, paths[i], plan ? Math.max(62, 127 - 69 * fraction) : 215,
    plan ? 'cubic-bezier(.18,.78,.24,1)' : 'cubic-bezier(.31,.64,.32,1)'
  )));
  pieces.forEach(tile => tile.classList.remove('in-motion'));
  if (!plan) {
    feedback.chime([277.18, 220], .037);
    feedback.haptic('reject');
    note('Line up at least three matching candies.');
    endTurn();
    return;
  }
  finishCoach();
  state.moves--;
  renderMoves();
  renderBoard();
  await resolve(plan);
}

function tryPop(at) {
  const plan = engine.popPlan(state.board, at);
  if (!plan) {
    note('Choose three or more touching candies of the same color.');
    feedback.chime([277.18, 220], .037);
    feedback.haptic('reject');
    return;
  }
  beginTurn();
  finishCoach();
  state.moves--;
  renderMoves();
  resolve(plan);
}

async function resolve(first) {
  let plan = first;
  let chain = 0;
  while (plan) {
    chain++;
    const cleared = engine.expand(state.board, plan);
    const special = [...cleared].find(i => !plan.creations.has(i) && state.board[i].special);
    const activation = special === undefined ? '' : {
      row: 'Ribbon blast', column: 'Ribbon blast', burst: 'Candy burst', rainbow: 'Rainbow rush'
    }[state.board[special].special];
    const power = Boolean(plan.combo || plan.effect || activation) || cleared.size >= 10;
    const caption = plan.combo || (plan.effect && { hammer: 'Hammer smash', star: 'Sugar Star', sweep: 'Row Sweep' }[plan.effect])
      || activation || (chain > 1 ? chain + '× cascade' : plan.creations.size ? 'Special candy' : '');
    const points = cleared.size * 60 * chain + plan.creations.size * 120 + (plan.combo ? 160 : 0);
    feedback.clearSound(chain, power);
    feedback.haptic(power ? 'combo' : 'match');
    if (caption) note(caption + '!', true);
    else note();
    feedback.clearEffects(cleared, state.board, cells, { caption, power, points, effect: plan.effect, origin: plan.origin, creations: plan.creations });
    for (const i of cleared) cells[i].classList.add('pop');
    await delay(132);
    for (const i of cleared) {
      const piece = state.board[i];
      if (state.goal[piece.color] > 0 && piece.special !== 'rainbow' && !plan.creations.has(i)) {
        state.goal[piece.color]--;
      }
      const frostIndex = state.frost.indexOf(i);
      if (frostIndex >= 0) {
        const extra = state.glaze.indexOf(i);
        if (extra >= 0) state.glaze.splice(extra, 1);
        else state.frost.splice(frostIndex, 1);
        state.goal.frost--;
      }
      state.board[i] = plan.creations.get(i) || null;
    }
    state.score += points;
    renderHUD();
    const drops = engine.refill(state.board, level.colors, boardRandom(state));
    await renderBoard(drops);
    const matches = level.mode === 'pop' ? [] : engine.runs(state.board);
    plan = matches.length ? engine.matchPlan(state.board, matches) : null;
  }
  const complete = Object.values(state.goal).every(n => n === 0);
  if (state.moves === 0 || complete) {
    finishAttempt(complete);
  } else if (!engine.hint(state.board, level.mode)) {
    await reshuffle(false);
  }
  writeSave();
  endTurn();
  if (state.status !== 'active') showResult(true);
}

function finishAttempt(won) {
  state.status = won ? 'won' : 'lost';
  if (won) {
    state.stars = 1 + Number(state.moves >= 4) + Number(state.moves >= 8);
    feedback.chime([523.25, 659.25, 783.99, 1046.5], .087, .083);
    feedback.haptic('win');
  }
  if (!save.best[levelIndex]) save.streak = won ? Math.min(3, save.streak + 1) : 0;
  if (won) {
    save.best[levelIndex] = Math.max(save.best[levelIndex] || 0, state.stars);
    state.newRecord = state.score > (save.bestScores[levelIndex] || 0);
    save.bestScores[levelIndex] = Math.max(save.bestScores[levelIndex] || 0, state.score);
  }
  $('streak-chip').hidden = save.streak === 0;
  $('streak-chip').textContent = save.streak + ' win streak';
}

async function reshuffle(usedBooster) {
  note(usedBooster ? 'Board shuffled.' : 'No moves left on this board. Shuffling…');
  await feedback.animate(boardElement, [{ opacity: 1, scale: 1 }, { opacity: .28, scale: .975 }], 136, 'ease-in');
  state.board = engine.shuffledBoard(state.board, level.colors, boardRandom(state), level.mode);
  await renderBoard();
  await feedback.animate(boardElement, [{ opacity: .28, scale: .975 }, { opacity: 1, scale: 1 }], 216, 'cubic-bezier(.16,.78,.27,1)');
}

async function useShuffle() {
  feedback.unlock();
  booster = null;
  beginTurn();
  finishCoach();
  spend('shuffle');
  renderHUD();
  feedback.chime([392, 493.88, 587.33], .048);
  feedback.shuffleEffects();
  await reshuffle(true);
  writeSave();
  endTurn();
}

function useTargetedBooster(index) {
  feedback.unlock();
  const type = booster;
  const piece = state.board[index];
  if (type === 'star' && piece.special === 'rainbow') {
    note('Choose a colored candy for Sugar Star.');
    return;
  }
  beginTurn();
  finishCoach();
  spend(type);
  booster = null;
  renderControls();
  const affected = new Set([index]);
  if (type === 'star') {
    state.board.forEach((other, i) => {
      if (other.color === piece.color && other.special !== 'rainbow') affected.add(i);
    });
  }
  if (type === 'sweep') {
    const row = Math.floor(index / size) * size;
    for (let col = 0; col < size; col++) affected.add(row + col);
  }
  resolve({ cells: affected, creations: new Map(), effect: type, origin: index });
}

function tap(index) {
  if (!canAct()) return;
  feedback.unlock();
  if (booster) {
    useTargetedBooster(index);
    return;
  }
  hideHints();
  if (level.mode === 'pop') {
    tryPop(index);
    return;
  }
  if (selected === index) {
    deselect();
    note();
  } else if (selected >= 0 && engine.adjacent(selected, index)) {
    trySwap(selected, index);
  } else {
    deselect();
    selected = index;
    feedback.haptic('tap');
    cells[index].classList.add('active');
    cells[index].setAttribute('aria-pressed', 'true');
    note('Choose a neighboring candy.');
  }
}

function unlockedLevel() {
  let next = 0;
  while (next < levels.length && save.best[next]) next++;
  return next;
}

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}

function action(value, className, onClick) {
  const button = element('button', className, value);
  button.type = 'button';
  button.addEventListener('click', onClick);
  return button;
}

function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  svg.classList.add('icon');
  svg.setAttribute('aria-hidden', 'true');
  use.setAttribute('href', '#i-' + name);
  svg.append(use);
  return svg;
}

function renderMap() {
  const list = $('level-list');
  const tabs = $('chapter-list');
  list.replaceChildren();
  tabs.replaceChildren();
  const next = unlockedLevel();
  const stars = Object.values(save.best).reduce((sum, value) => sum + value, 0);
  $('map-progress').textContent = next + ' of ' + levels.length + ' levels cleared · ' + stars + ' stars';
  chapters.forEach((district, index) => {
    const button = action(district.name, '', () => {
      selectedChapter = index;
      renderMap();
      tabs.children[index].focus();
    });
    button.setAttribute('aria-pressed', String(selectedChapter === index));
    tabs.append(button);
  });
  const district = chapters[selectedChapter];
  $('chapter-banner').dataset.theme = district.theme;
  $('chapter-name').textContent = district.name;
  $('chapter-story').textContent = district.story;

  const start = selectedChapter * 8;
  levels.slice(start, start + 8).forEach((config, offset) => {
    const index = start + offset;
    const tile = action('', 'level-tile', () => {
      mapDialog.close();
      openLevel(index, save.attempts[index]?.status !== 'active');
    });
    tile.disabled = index > next;
    tile.setAttribute('aria-current', String(index === levelIndex));
    const number = element('small', '', 'Level ' + (index + 1) + ' · ' + (config.mode === 'pop' ? 'Tap' : 'Match'));
    tile.append(number, element('b', '', config.name));
    if (save.best[index]) {
      const stars = element('small', 'mini-stars');
      for (let i = 0; i < 3; i++) stars.append(element('i', i < save.best[index] ? 'earned' : ''));
      stars.setAttribute('aria-label', save.best[index] + ' of 3 stars');
      tile.append(stars);
    }
    if (tile.disabled) tile.append(icon('lock'));
    list.append(tile);
  });
}

function showMap() {
  selectedChapter = Math.floor(levelIndex / 8);
  renderMap();
  mapDialog.showModal();
}

const formatNumber = number => number.toLocaleString('en-US');

function earnedRewards() {
  const value = Object.values(save.best).reduce((total, stars) => total + stars, 0);
  return [9, 24, 45, 65].map((target, index) => ({
    key: 'stars:' + target, title: 'Star chest ' + (index + 1), target, value,
    unit: 'stars', supplies: index + 2
  }));
}

function renderPrizes() {
  const content = $('reward-content');
  content.replaceChildren();
  const wallet = element('div', 'reward-wallet');
  const info = element('div', '');
  info.append(element('strong', '', save.supplies + (save.supplies === 1 ? ' supply' : ' supplies')),
    element('p', '', 'Use one for a bonus campaign booster, or two for three extra moves.'));
  wallet.append(element('i', 'reward-emblem'), info);
  content.append(wallet);
  for (const prize of earnedRewards()) {
    const row = element('article', 'prize-row');
    const details = element('div', '');
    const collected = save.collected[prize.key];
    const progress = element('progress', '');
    progress.max = prize.target;
    progress.value = Math.min(prize.value, prize.target);
    progress.setAttribute('aria-label', prize.title + ' progress');
    details.append(element('h3', '', prize.title), element('p', '', formatNumber(progress.value) + ' / ' + formatNumber(prize.target) + ' ' + prize.unit), progress);
    const button = action(collected ? 'Claimed' : '+' + prize.supplies + ' supplies', 'small-action', () => {
      if (save.collected[prize.key] || prize.value < prize.target) return;
      save.collected[prize.key] = true;
      save.supplies += prize.supplies;
      writeSave();
      renderControls();
      renderPrizes();
      const toast = element('div', 'prize-toast', '+' + prize.supplies + ' supplies added');
      toast.setAttribute('role', 'status');
      rewardsDialog.querySelector('.prize-toast')?.remove();
      $('reward-content').before(toast);
      setTimeout(() => toast.remove(), 2200);
      feedback.haptic('win');
      feedback.unlock();
      feedback.chime([523.25, 659.25, 783.99, 1046.5], .082, .082);
    });
    button.disabled = collected || prize.value < prize.target;
    button.setAttribute('aria-label', button.textContent + ' for ' + prize.title);
    row.classList.toggle('claimable', !collected && prize.value >= prize.target);
    row.append(element('i', 'prize-medal' + (collected ? ' collected' : '')), details, button);
    content.append(row);
  }
}

function showRewards() {
  renderPrizes();
  rewardsDialog.showModal();
}

function showResult(celebrate = false) {
  if (!$('splash').hidden) {
    document.addEventListener('shop-ready', () => showResult(celebrate), { once: true });
    return;
  }
  const won = state.status === 'won';
  const last = levelIndex + 1 === levels.length;
  const stars = won ? state.stars : 0;
  $('receipt-cover').dataset.theme = $('stage').dataset.theme;
  $('receipt-label').textContent = level.name;
  resultDialog.classList.toggle('won', won);
  const award = $('result-stars');
  award.replaceChildren(...(won
    ? Array.from({ length: 3 }, (_, i) => element('span', 'victory-star' + (i < stars ? ' earned' : '')))
    : [element('span', 'result-retry-mark', '✧')]));
  const confetti = $('receipt-confetti');
  confetti.replaceChildren();
  if (won && celebrate) feedback.celebrate(confetti);
  const best = $('result-best');
  best.hidden = !won || !save.bestScores[levelIndex];
  best.textContent = state.newRecord ? 'New personal best' : 'Personal best · ' + formatNumber(save.bestScores[levelIndex] || 0);
  $('result-title').textContent = won ? (last ? 'Showcase complete!' : 'Order filled!') : 'Out of moves';
  $('result-summary').textContent = won ? stars + ' of 3 stars · ' + formatNumber(state.score) + ' points' : 'Try again to fill the rest of your order.';
  if (won && !last && (levelIndex + 1) % 8 === 0) {
    $('result-summary').textContent += ' · ' + chapters[(levelIndex + 1) / 8].name + ' unlocked';
  }
  $('result-main').textContent = won && !last ? 'Next level' : won ? 'Play level again' : 'Try again';
  $('result-continue').hidden = won || state.continued || save.supplies < 2;
  resultDialog.showModal();
}

for (let i = 0; i < count; i++) {
  const tile = document.createElement('button');
  tile.className = 'cell';
  tile.type = 'button';
  tile.tabIndex = i === 0 ? 0 : -1;
  tile.dataset.index = i;
  tile.addEventListener('click', event => { if (event.detail === 0) tap(i); });
  tile.addEventListener('focus', () => { updateFocus(i); });
  cells.push(tile);
  boardElement.append(tile);
}

boardElement.addEventListener('keydown', event => {
  const offsets = { ArrowUp: -size, ArrowDown: size, ArrowLeft: -1, ArrowRight: 1 };
  const offset = offsets[event.key];
  if (!offset) return;
  event.preventDefault();
  const next = keyboardCell + offset;
  if (engine.adjacent(keyboardCell, next)) cells[next].focus();
});

function readDrag(gesture, event) {
  const dx = event.clientX - gesture.x;
  const dy = event.clientY - gesture.y;
  const horizontal = Math.abs(dx) > Math.abs(dy);
  const delta = horizontal ? dx : dy;
  const other = gesture.index + Math.sign(delta) * (horizontal ? 1 : size);
  const magnitude = Math.abs(delta);
  return {
    other,
    magnitude,
    threshold: Math.max(11, gesture.pitch * .23),
    fraction: Math.min(.88, magnitude / gesture.pitch),
    legal: engine.adjacent(gesture.index, other)
  };
}

function clearDrag(gesture) {
  if (gesture.other !== undefined) {
    for (const index of [gesture.index, gesture.other]) {
      cells[index].classList.remove('in-motion');
      cells[index].firstElementChild.style.translate = '';
    }
    gesture.other = undefined;
  }
  gesture.group.forEach(index => cells[index].classList.remove('press-group'));
}

boardElement.addEventListener('pointerdown', event => {
  const tile = event.target.closest('.cell');
  if (!tile || !event.isPrimary || event.button !== 0 || !canAct()) return;
  feedback.unlock();
  const index = Number(tile.dataset.index);
  const piece = state.board[index];
  const group = level.mode === 'pop' && !booster && !piece.special
    ? [...(engine.popPlan(state.board, index)?.cells || [])] : [];
  const pitch = cells[1].offsetLeft - cells[0].offsetLeft;
  touch = { id: event.pointerId, index, x: event.clientX, y: event.clientY, pitch, group };
  group.forEach(i => cells[i].classList.add('press-group'));
  tile.setPointerCapture(event.pointerId);
});

function paintDrag(gesture, next) {
  if (gesture.other !== next.other || !next.legal || next.magnitude < 4) clearDrag(gesture);
  if (!next.legal || next.magnitude < 4) return;
  gesture.other = next.other;
  const horizontal = Math.abs(gesture.other - gesture.index) === 1;
  const pixels = Math.sign(gesture.other - gesture.index) * gesture.pitch * next.fraction;
  const origin = cells[gesture.index];
  const target = cells[gesture.other];
  origin.classList.add('in-motion');
  target.classList.add('in-motion');
  origin.firstElementChild.style.translate = horizontal ? pixels + 'px 0' : '0 ' + pixels + 'px';
  target.firstElementChild.style.translate = horizontal ? -pixels + 'px 0' : '0 ' + -pixels + 'px';
  gesture.fraction = next.fraction;
}

boardElement.addEventListener('pointermove', event => {
  if (!touch || touch.id !== event.pointerId || level.mode === 'pop' || booster || !feedback.motion()) return;
  const gesture = touch;
  gesture.pending = readDrag(gesture, event);
  if (gesture.frame) return;
  gesture.frame = requestAnimationFrame(() => {
    gesture.frame = 0;
    paintDrag(gesture, gesture.pending);
  });
});

boardElement.addEventListener('pointerup', event => {
  if (!touch || touch.id !== event.pointerId) return;
  const gesture = touch;
  touch = null;
  cancelAnimationFrame(gesture.frame);
  const next = readDrag(gesture, event);
  const fraction = gesture.other === next.other ? gesture.fraction : 0;
  clearDrag(gesture);
  if (next.magnitude < next.threshold) {
    tap(gesture.index);
  } else if (!booster && next.legal) {
    trySwap(gesture.index, next.other, fraction);
  }
});

function cancelDrag(event) {
  if (touch?.id !== event.pointerId) return;
  cancelAnimationFrame(touch.frame);
  clearDrag(touch);
  touch = null;
}

boardElement.addEventListener('pointercancel', cancelDrag);
boardElement.addEventListener('lostpointercapture', cancelDrag);

$('hint-button').addEventListener('click', () => {
  if (state.status !== 'active') {
    showResult();
    return;
  }
  booster = null;
  deselect();
  hideHints();
  updateCoach();
  renderControls();
  suggested = engine.hint(state.board, level.mode) || [];
  suggested.forEach(i => cells[i].classList.add('suggest'));
  const positions = suggested.map(i => 'row ' + (Math.floor(i / size) + 1) + ', column ' + (i % size + 1));
  if (level.mode === 'pop') {
    note(suggested.length > 1 ? 'Tap a highlighted candy.' : 'Tap the highlighted special candy.');
    if (positions.length) $('board-note').setAttribute('aria-label', 'Tap ' + positions[0]);
  } else {
    note('Swap the two highlighted candies.');
    $('board-note').setAttribute('aria-label', 'Swap ' + positions.join(' with '));
  }
});

for (const type of boosterTypes) {
  $(type).addEventListener('click', () => {
    if (!canAct() || !canUse(type)) return;
    if (type === 'shuffle') {
      useShuffle();
      return;
    }
    hideHints();
    deselect();
    booster = booster === type ? null : type;
    updateCoach();
    note(booster ? boosterNotes[booster] : undefined);
    renderControls();
  });
}

$('settings-button').addEventListener('click', showSettings);
for (const [id, key] of [['sound', 'muted'], ['music', 'music'], ['haptics', 'haptics'], ['motion', 'quietMotion']]) {
  $('setting-' + id).addEventListener('change', event => {
    save[key] = id === 'sound' ? !event.target.checked : event.target.checked;
    applyOptions();
    if (id === 'haptics') feedback.haptic('tap');
  });
}
$('coach-skip').addEventListener('click', () => {
  finishCoach();
  writeSave();
});
$('map-button').addEventListener('click', showMap);
$('star-rewards-button').addEventListener('click', () => {
  $('settings-dialog').close();
  showRewards();
});
$('supplies-button').addEventListener('click', showRewards);
$('help-button').addEventListener('click', () => helpDialog.showModal());
document.querySelectorAll('[data-close]').forEach(button => {
  button.addEventListener('click', () => button.closest('dialog').close());
});
$('result-main').addEventListener('click', () => {
  resultDialog.close();
  const next = state.status === 'won' && levelIndex < levels.length - 1;
  openLevel(next ? levelIndex + 1 : levelIndex, !next);
});
$('result-continue').addEventListener('click', () => {
  if (state.status !== 'lost' || state.continued || save.supplies < 2) return;
  save.supplies -= 2;
  state.continued = true;
  state.moves = 3;
  state.status = 'active';
  if (!engine.hint(state.board, level.mode)) {
    state.board = engine.shuffledBoard(state.board, level.colors, boardRandom(state), level.mode);
    renderBoard();
  }
  resultDialog.close();
  note('Three extra moves added.');
  renderHUD();
  writeSave();
});
$('result-map').addEventListener('click', () => {
  resultDialog.close();
  showMap();
});

window.Bonbon = {
  back() {
    const dialog = document.querySelector('dialog[open]');
    if (dialog) {
      dialog.close();
      return true;
    }
    if (!locked && (selected >= 0 || booster)) {
      deselect();
      booster = null;
      updateCoach();
      renderControls();
      note();
      return true;
    }
    return false;
  }
};

if (window.CarmenUpdates) {
  $('update-settings').hidden = false;
  window.carmenUpdateStatus = (automatic, available, ready, busy, message) => {
    $('auto-update').checked = automatic;
    $('check-update').disabled = busy;
    $('install-update').hidden = !available;
    $('install-update').disabled = busy;
    $('install-update').textContent = ready ? 'Install update' : 'Download & install';
    $('update-status').textContent = message;
    $('update-dot').hidden = !available;
    $('settings-button').setAttribute('aria-label', available ? 'Settings, update available' : 'Settings');
  };
  $('auto-update').addEventListener('change', event => window.CarmenUpdates.setAutomatic(event.target.checked));
  $('check-update').addEventListener('click', () => window.CarmenUpdates.check());
  $('install-update').addEventListener('click', () => window.CarmenUpdates.install());
  window.CarmenUpdates.refresh();
}

feedback.update(save);
delete save.activeRound;
delete save.rounds;
delete save.records;
delete save.ribbons;
openLevel(levelIndex);
