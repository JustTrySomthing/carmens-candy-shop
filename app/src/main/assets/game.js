'use strict';

const engine = window.BonbonEngine;
const { size, count, levels, chapters, chapterIndexAt } = engine;
const $ = id => document.getElementById(id);
const boardElement = $('board');
const resultDialog = $('result-dialog');
const bonusDialog = $('bonus-dialog');
const bonusFrame = $('bonus-frame');
const helpDialog = $('help-dialog');
const replayDialog = $('replay-dialog');
const progressDialog = $('progress-dialog');
const settingsDialog = $('settings-dialog');
const welcomeDialog = $('welcome-dialog');
const carmenMotion = createCarmenMotion($('stage-carmen'), () => canAct() && !touch && !booster);
const moveText = $('moves');
const labels = {
  berry: 'Berry candy', lemon: 'Lemon candy', mint: 'Mint candy',
  violet: 'Grape candy', orange: 'Orange candy', blue: 'Blueberry candy', frost: 'Frosting layer'
};
const specials = { row: 'Soda Rocket', column: 'Soda Rocket', burst: 'Bonbon Bomb', rainbow: 'Rainbow Drop', bounce: 'Bouncing Bonbon', atomic: 'Atomic Jawbreaker' };
const activationSounds = { row: 'rocket', column: 'rocket', burst: 'bomb', rainbow: 'rainbow', bounce: 'bounce', atomic: 'atomic' };
const specialActions = { bounce: ', bounces onto six tiles', atomic: ', clears nearby tiles in a circular shockwave' };
const directions = { row: 'across the row', column: 'down the column' };
const boosterNames = { hammer: 'Hammer', shuffle: 'Shuffle', star: 'Sugar Star', paint: 'Candy Paint' };
const boosterTypes = Object.keys(boosterNames);
const boosterRewardTarget = 8;
const starCoins = [0, 8, 12, 18];
const candiesPerPayout = 40;
const coinsPerPayout = 2;
const coinClearLimit = candiesPerPayout * 3;
const shopGoods = [
  ['move', 'Extra move', 'Add one move on any level', 40],
  ['shuffle', 'Shuffle', 'Mix the board', 70, 'art-shuffle.webp'],
  ['hammer', 'Hammer', 'Smash one tile', 90, 'art-hammer.webp'],
  ['paint', 'Candy Paint', 'Recolor a candy', 110, 'art-candy-paint.webp'],
  ['star', 'Sugar Star', 'Clear one color', 150, 'art-sugar.webp']
];
const winMessages = [
  ['Good job!', 'Nicely done!', 'Well played!', 'Sweet work!', 'You made it!', 'Good going!', 'Order filled!', 'You pulled it off!', 'Nicely finished!'],
  ['Great job!', 'Lovely work!', 'Great moves!', 'Sweet success!', 'You did it!', 'Nicely played!', 'Brilliant work!', 'That was sweet!', 'Great finish!'],
  ['Excellent!', 'Amazing job!', 'Spectacular!', 'Outstanding!', 'Fantastic work!', 'A perfect finish!', 'You nailed it!', 'Three cheers!', 'Beautifully played!']
];
const bonusInterval = 20;
const catchRules = window.CandyCatch;
const firstStarChestTarget = 18;
const campaignStarChests = [];
for (let stars = 125; stars <= levels.length * 3; stars += 55) campaignStarChests.push(stars);
const totalStars = best => Object.values(best).reduce((total, stars) => total + stars, 0);
const boosterNotes = { hammer: 'Tap a tile to smash it.', star: 'Tap a color to preview.', paint: 'Tap a candy to preview.' };
const saveKey = 'bonbon-alley-save-v1';
const newSave = () => ({
  current: 0, best: {}, attempts: {}, muted: false, streak: 0, supplies: 0, coins: 0, shopMoves: 1, coinClears: {},
  boosterStock: { hammer: 1, shuffle: 1, star: 1, paint: 1 }, boosterRewardProgress: 0, boosterPicks: 0, earlyStarChest: false,
  collected: {}, milestoneBoosters: {}, candyCatchRewards: {}, wordSearchHistory: [], winMessageHistory: {},
  rareCandy: { cleared: 0, earned: 0 },
  soundEffects: true, music: true, haptics: true, quietMotion: false, tutorial: { welcomePending: true, tapCampaign: true }
});
let save = newSave();
try {
  const saved = JSON.parse(localStorage.getItem(saveKey));
  if (saved && Number.isInteger(saved.current) && levels[saved.current] && saved.best && saved.attempts) {
    save = { ...save, ...saved, shopMoves: saved.shopMoves ?? 0, tutorial: saved.tutorial ?? {} };
    migrateCoinProgress(save);
    if (saved.earlyStarChest === undefined) save.earlyStarChest = totalStars(saved.best) >= 9;
    if (saved.boosterRewardProgress === undefined && saved.boosterPicks > 0) {
      // Introduce the new pacing without discarding choices already earned in an older save.
      const attempt = save.attempts[save.current];
      if (attempt?.status === 'won') attempt.boosterRewardDue = true;
      else save.boosterRewardProgress = boosterRewardTarget - 1;
    }
  }
} catch {
  // Storage can be unavailable in restricted browsing contexts.
}

let levelIndex = save.current;
let state;
let level;
let locked = false;
let booster = null;
const boosterTargets = new Map();
let boosterSelection = null;
let boosterPreview = null;
let suggested = [];
let hintMarker;
let touch = null;
let pendingTap = null;
let keyboardCell = 0;
let coached = [];
let checkpointSaved = false;
let rejection;
let progressAction;
let backupBusy = false;
let bonusRevealTimer;
let resultCoinTimer;
const cells = [];
const pieceViews = new WeakMap();
const pendingGoals = new Map();
const goalFlights = new Set();
const coinFlights = new Set();
const coinShopDialog = $('coin-shop');
let resumeBonusFromShop;
let resultCoinCount = 0;
const coinSound = fanfare => feedback.chime(fanfare
  ? [783.99, 1046.5, 1318.51, 1567.98] : [1046.5, 1318.51], .065, .042);
const walletMotion = () => feedback.motion();
const boardWallet = makeCoinWallet($('board-wallet'), {
  read: () => ({balance:save.coins}),
  sound: coinSound, motion: walletMotion, showcase: true
});
const shopWallet = makeCoinWallet($('shop-wallet'), {
  read: () => ({balance:save.coins}), motion: walletMotion
});
const resultWallet = makeCoinWallet($('result-wallet'), {
  read: () => ({balance:resultCoinCount}), sound: coinSound, motion: walletMotion, countDuration: 470
});

function openCoinShop() {
  if (locked || coinShopDialog.open) return;
  if (bonusDialog.open) resumeBonusFromShop = bonusFrame.contentWindow?.pauseForCoinShop?.();
  feedback.unlock();
  $('shop-status').textContent = '';
  refreshCoinShop();
  coinShopDialog.showModal();
}

function refreshCoinShop() {
  shopWallet.refresh();
  const moveLimit = catchRules.limits.movesPerLevel;
  $('shop-move-detail').textContent = save.shopMoves >= moveLimit
    ? moveLimit + ' saved · use one to buy more'
    : 'Add one move on any level';
  for (const [type,, ,price] of shopGoods) {
    const button = $('shop-' + type);
    button.disabled = save.coins < price || (type === 'move' && save.shopMoves >= moveLimit);
  }
}

for (const [type, name, detail, price, asset] of shopGoods) {
  const row = element('div', 'shop-item');
  row.dataset.product = type;
  const art = asset ? element('img', '') : candyCoin();
  if (asset) { art.src = asset; art.alt = ''; }
  const description = element('div', '');
  const instruction = element('small', '', detail);
  if (type === 'move') instruction.id = 'shop-move-detail';
  description.append(element('strong', '', name), instruction);
  const buy = element('button', '');
  buy.type = 'button';
  buy.id = 'shop-' + type;
  buy.setAttribute('aria-label', 'Buy ' + name + ' for ' + price + ' coins');
  buy.append(candyCoin(), document.createTextNode(price));
  buy.addEventListener('click', () => {
    if (!coinShopDialog.open || buy.disabled || save.coins < price) return;
    const stock = type === 'move' ? save : save.boosterStock;
    const key = type === 'move' ? 'shopMoves' : type;
    if (type === 'move' && stock[key] >= catchRules.limits.movesPerLevel) return;
    save.coins -= price;
    stock[key]++;
    if (!storeSave(save)) {
      stock[key]--;
      save.coins += price;
      $('shop-status').textContent = 'Purchase could not be saved. Try again.';
      return;
    }
    $('shop-status').textContent = name + ' added.';
    coinSound(false);
    refreshCoinShop();
    boardWallet.refresh();
    resultWallet.refresh();
    if (state.status === 'lost') renderResultActions();
    else renderControls();
    bonusFrame.contentWindow?.refreshBonusCoins?.();
    if (buy.disabled) $('shop-close').focus();
  });
  const display = element('div', 'shop-product-art');
  display.append(art);
  row.append(display, description, buy);
  $('shop-items').append(row);
}
$('shop-close').addEventListener('click', () => coinShopDialog.close());
$('board-shop').addEventListener('click', openCoinShop);
coinShopDialog.addEventListener('close', () => {
  resumeBonusFromShop?.();
  resumeBonusFromShop = undefined;
});

function migrateCoinProgress(progress) {
  for (const [index, attempt] of Object.entries(progress.attempts)) {
    // In 2.88, collected stamps were only spendable after a win.
    // Bank unclaimed finds once and apply them toward the new per-level cap.
    if (attempt.coinFinds && attempt.status !== 'won' && !progress.best[index]) {
      progress.coins += attempt.coinFinds;
      const credited = Math.floor(attempt.coinFinds / coinsPerPayout) * candiesPerPayout;
      progress.coinClears[index] = Math.min(coinClearLimit, Math.max(progress.coinClears[index] ?? 0, credited));
    }
    delete attempt.coinFinds;
    delete attempt.coinStamped;
    for (const piece of attempt.board ?? []) if (piece?.coin !== undefined) delete piece.coin;
  }
}

function collectClearCoins(cleared, creations, impacts) {
  if (save.best[levelIndex]) return;
  const previous = save.coinClears[levelIndex] ?? 0;
  if (previous >= coinClearLimit) return;
  const removed = [...cleared].filter(index => !creations.has(index));
  const total = Math.min(coinClearLimit, previous + removed.length);
  save.coinClears[levelIndex] = total;
  const payouts = Math.floor(total / candiesPerPayout) - Math.floor(previous / candiesPerPayout);
  if (!payouts) return;
  const amount = payouts * coinsPerPayout;
  save.coins += amount;
  const first = candiesPerPayout - previous % candiesPerPayout - 1;
  const origins = Array.from({ length: payouts }, (_, i) => {
    const index = removed[first + i * candiesPerPayout];
    const { left, top, width, height } = cells[index].getBoundingClientRect();
    return { left, top, width, height, delay: impacts.get(index) ?? 0 };
  });
  const flight = boardWallet.collect(origins.flatMap(origin => [origin, origin]), { amount });
  coinFlights.add(flight);
  flight.then(() => coinFlights.delete(flight));
}

function candy(piece) {
  const node = document.createElement('span');
  node.className = 'candy ' + piece.color + (piece.special ? ' special-' + piece.special : '');
  node.setAttribute('aria-hidden', 'true');
  return node;
}

function storeSave(value) {
  try {
    // Keep earned stars without retaining finished boards.
    const current = String(value.current);
    for (const [index, attempt] of Object.entries(value.attempts)) {
      if (index !== current && attempt?.status === 'won' && value.best[index] &&
          !attempt.boosterRewardDue && !attempt.wordSearchBonus && !attempt.candyCatchBonus) delete value.attempts[index];
    }
    localStorage.setItem(saveKey, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function writeSave() {
  checkpointSaved = storeSave(save);
}

function frostHint() {
  if (state?.status === 'active' && state.opening && level.lesson) return level.lesson;
  return state?.status === 'active' && state.goal.frost > 0 && !save.tutorial.frost
    ? 'Clear a candy to crack its ice.' : '';
}

function note(message = frostHint(), emphasis = false) {
  clearRejection();
  $('board-status').classList.remove('show-order-hint');
  const line = $('board-note');
  line.removeAttribute('aria-label');
  line.textContent = message;
  line.classList.toggle('combo', emphasis);
}

function clearRejection() {
  if (!rejection) return;
  clearTimeout(rejection.timer);
  rejection.tile.classList.remove('rejected');
  rejection.motion?.cancel();
  $('board-status').classList.remove('is-rejected');
  rejection = undefined;
}

function rejectTap(index, message = 'Tap a group of matching candies.') {
  note(message);
  const tile = cells[index];
  tile.classList.add('rejected');
  $('board-status').classList.add('is-rejected');
  const motion = feedback.motion() ? tile.firstElementChild.animate?.([
    { translate: '0' }, { translate: '-2px' }, { translate: '2px' }, { translate: '0' }
  ], { duration: 165, easing: 'ease-in-out' }) : null;
  rejection = { tile, motion, timer: setTimeout(note, 1400) };
  feedback.chime([329.63, 261.63], .029, .047);
  feedback.haptic('reject');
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
  const rewards = new Map();
  for (let index = 0; index < count; index++) {
    if (state.board[index].special || rewards.has(index)) continue;
    const plan = engine.popPlan(state.board, index);
    if (!plan) continue;
    const reward = plan.creations.get(index)?.special;
    for (const member of plan.cells) rewards.set(member, reward);
  }
  for (let i = 0; i < count; i++) {
    const tile = cells[i];
    const piece = state.board[i];
    const frosted = state.frost.includes(i);
    const glazed = state.glaze.includes(i);
    const flavor = piece.special ? specials[piece.special] : labels[piece.color];
    const effect = directions[piece.special] ? ', fires ' + directions[piece.special]
      : piece.special === 'rainbow' ? ', clears ' + labels[piece.color] : specialActions[piece.special] || '';
    const position = (Math.floor(i / size) + 1) + ', column ' + (i % size + 1);
    const reward = rewards.get(i);
    const creates = reward ? ', makes a ' + specials[reward] + (directions[reward] ? ' that fires ' + directions[reward] : '') : '';
    const name = flavor + effect + creates + (glazed ? ', double frosting' : frosted ? ', frosted' : '') + ', row ' + position;
    if (tile.getAttribute('aria-label') !== name) tile.setAttribute('aria-label', name);
    tile.classList.toggle('frost', frosted);
    tile.classList.toggle('glaze', glazed);
    if (reward) tile.dataset.creates = reward;
    else delete tile.dataset.creates;
    if (tile.classList.contains('pop')) tile.style.removeProperty('--hit-delay');
    tile.classList.remove('pop', 'suggest', 'bounce-impact');

    let node = pieceViews.get(piece);
    if (!node) {
      node = candy(piece);
      pieceViews.set(piece, node);
    }
    if (tile.firstElementChild !== node) tile.replaceChildren(node);
    if (movePieces && drops.has(i)) falling.push([i, node, drops.get(i)]);
  }
  if (falling.length) boardElement.classList.add('tiles-moving');
  for (const [i, node, rows] of falling) {
    const distance = pitch * rows;
    const from = '0 -' + distance + 'px';
    const stagger = (i % size) * .012;
    animations.push(feedback.animate(node, [
      { translate: from },
      { translate: from, offset: stagger, easing: 'cubic-bezier(.34,.06,.64,1)' },
      { translate: '0 1px', offset: .91, easing: 'ease-out' },
      { translate: '0 0' }
    ], Math.min(280, 157 + 17 * rows), 'linear'));
  }
  return Promise.all(animations).finally(() => boardElement.classList.remove('tiles-moving'));
}

function renderMoves() {
  moveText.textContent = state.moves;
  moveText.parentElement.classList.toggle('low', state.moves <= 4);
}

function goalIcon(color) {
  if (color !== 'frost') return candy({ color });
  const marker = document.createElement('span');
  marker.className = 'frost-glyph';
  marker.textContent = '❄';
  marker.setAttribute('aria-hidden', 'true');
  return marker;
}

function renderHUD() {
  renderMoves();
  const targets = $('targets');
  for (const [color, remaining] of Object.entries(state.goal)) {
    let target = targets.querySelector('[data-goal="' + color + '"]');
    if (!target) {
      target = document.createElement('div');
      target.className = 'target';
      target.dataset.goal = color;
      target.setAttribute('role', 'img');
      target.append(goalIcon(color), document.createElement('span'));
      targets.append(target);
    }
    if (!pendingGoals.has(color)) updateGoalCounter(target, color, remaining);
  }
  renderOrderProgress();
  renderControls();
}

function orderTotals() {
  return !state.raisedOpeningOrder && level.legacyGoal ? level.legacyGoal : level.goal;
}

function renderOrderProgress() {
  // Use the displayed counts so progress advances when the pieces land.
  const goals = Object.entries(orderTotals()).filter(([, total]) => total > 0);
  const targets = $('targets');
  let completed = 0;
  for (const [goal, total] of goals) {
    const target = targets.querySelector('[data-goal="' + goal + '"]');
    const remaining = Number(target?.dataset.amount ?? total);
    completed += (total - Math.min(total, Math.max(0, remaining))) / total;
  }
  const percent = goals.length ? Math.floor(100 * completed / goals.length) : 100;
  const meter = $('order-progress');
  if (meter.getAttribute('aria-valuenow') === String(percent)) return;
  meter.setAttribute('aria-valuenow', percent);
  meter.style.setProperty('--order-progress', percent / 100);
  $('order-progress-percent').textContent = percent + '%';
}

function updateGoalCounter(target, color, remaining) {
  const previous = target.dataset.amount;
  if (previous === String(remaining)) return;
  const summary = labels[color] + (remaining ? ': ' + remaining + ' left' : ': complete');
  target.setAttribute('aria-label', summary);
  target.title = summary;
  target.dataset.amount = remaining;
  target.classList.toggle('complete', remaining === 0);
  target.style.setProperty('--filled', Math.min(1, 1 - remaining / orderTotals()[color]));
  target.lastElementChild.textContent = remaining ? remaining.toLocaleString('en-US') : '✓';
  if (previous !== undefined && remaining === 0) {
    feedback.goalFilled(target.lastElementChild, color);
  } else if (previous !== undefined && remaining < Number(previous)) {
    feedback.animate(target, [
      { transform: 'scale(1)' }, { transform: 'scale(1.16)', offset: .31 }, { transform: 'scale(1)' }
    ], 220);
  }
}

function catchStock() {
  const milestone = levelIndex - (levelIndex + 10) % bonusInterval;
  return save.candyCatchRewards?.[milestone];
}

function activeBonusBoosters() {
  const word = save.milestoneBoosters[levelIndex - levelIndex % bonusInterval];
  const candy = catchStock();
  return levelIndex % bonusInterval < 10 ? [candy, word] : [word, candy];
}

function bonusMoves() {
  return (catchStock()?.move ?? 0) + save.shopMoves;
}

function canSpendBonusMove() {
  return !locked && (state.status === 'active' || state.status === 'lost') &&
    bonusMoves() > 0 && (state.catchMovesUsed ?? 0) < catchRules.limits.movesPerLevel;
}

function spendBonusMove() {
  if (!canSpendBonusMove()) return;
  if (catchStock()?.move) catchStock().move--;
  else save.shopMoves--;
  state.catchMovesUsed = (state.catchMovesUsed ?? 0) + 1;
  state.moves++;
  if (state.status === 'lost') {
    state.status = 'active';
    resultDialog.close();
    ensurePlayableBoard();
  }
  carmenMotion.activity();
  feedback.chime([523.25, 659.25], .065);
  note('One extra move added.', true);
  renderHUD();
  writeSave();
}

function boosterCount(type) {
  return activeBonusBoosters().reduce((total, stock) => total + (stock?.[type] ?? 0), save.boosterStock[type]);
}

function canUse(type) {
  return boosterCount(type) > 0 || save.supplies > 0;
}

function spend(type) {
  const bonus = activeBonusBoosters().find(stock => stock?.[type] > 0);
  if (bonus?.[type] > 0) bonus[type]--;
  else if (save.boosterStock[type] > 0) save.boosterStock[type]--;
  else save.supplies--;
}

function renderControls() {
  const extraMove = $('bonus-move');
  const moves = bonusMoves();
  const moveCharge = $('bonus-move-count');
  extraMove.disabled = state.status !== 'active' || !canSpendBonusMove();
  extraMove.setAttribute('aria-label', 'Use one extra move, ' + moves + ' available');
  moveCharge.textContent = Math.min(moves, 99);
  moveCharge.classList.toggle('has-many', moves >= 10);
  for (const type of boosterTypes) {
    const button = $(type);
    const stock = boosterCount(type);
    const available = canUse(type);
    button.disabled = locked || state.status !== 'active' || !available;
    const charge = button.querySelector('.charge');
    charge.textContent = stock || (available ? '+' : '0');
    charge.classList.toggle('has-many', stock >= 10);
    button.setAttribute('aria-label', boosterNames[type] + (!stock && available
      ? ', uses one supply' : ', ' + stock + (stock === 1 ? ' charge' : ' charges')));
    if (type !== 'shuffle') button.setAttribute('aria-pressed', booster === type);
  }
  $('hint-button').disabled = locked;
  $('hint-text').textContent = state.status === 'active' ? 'Hint' : 'Result';
  $('hint-button').title = state.status === 'active' ? 'Find a move for your order' : 'Show the level result';
  for (const id of ['help-button', 'settings-button', 'coach-skip']) {
    $(id).disabled = locked;
  }
  boardElement.setAttribute('aria-busy', locked);
}

function hideHints() {
  suggested.forEach(i => cells[i].classList.remove('suggest'));
  suggested = [];
  hintMarker?.remove();
  hintMarker = null;
}

function boardRandom(attempt) {
  if (attempt.seed == null) return Math.random;
  return () => {
    attempt.seed = (Math.imul(1664525, attempt.seed) + 1013904223) >>> 0;
    return attempt.seed / 4294967296;
  };
}

function firstSurprise(index) {
  return index < 8 ? 7 : 5;
}

function makeAttempt(index, seed = Math.floor(Math.random() * 4294967296), streak = 0) {
  const config = levels[index];
  const attempt = {
    seed,
    moves: config.moves,
    goal: { ...config.goal },
    frost: config.frost?.slice() || [],
    glaze: config.glaze?.slice() || [],
    status: 'active',
    groupsUntilSurprise: firstSurprise(index),
    opening: Boolean(config.lesson)
  };
  if (config.legacyGoal) attempt.raisedOpeningOrder = true;
  attempt.board = engine.createBoard(config.colors, boardRandom(attempt), config.mode, config.opening);
  if (index >= 4 && streak >= 3) {
    const prepared = new Set(config.opening?.map(([tile]) => tile) || []);
    const lessonSpecials = config.opening?.filter(([, , special]) => special).map(([tile]) => tile) || [];
    const allowed = tile => !prepared.has(tile) && !lessonSpecials.some(other => engine.adjacent(tile, other));
    const place = allowed(31) ? 31 : attempt.board.findIndex((_, tile) => allowed(tile));
    if (place >= 0) attempt.board[place].special = 'row';
  }
  return attempt;
}

function openLevel(index, retry = false) {
  level = levels[index];
  levelIndex = index;
  save.current = index;
  if (retry || !save.attempts[index]) {
    const streak = save.best[index] ? 0 : save.streak;
    save.attempts[index] = makeAttempt(index, undefined, streak);
  }
  state = save.attempts[index];
  state.goal = engine.mergeOrderGoal(state.goal, level.orderMerge);
  state.glaze ||= [];
  state.groupsUntilSurprise ??= firstSurprise(index);
  if (state.status === 'active' && !engine.hint(state.board, 'pop')) {
    state.board = engine.shuffledBoard(state.board, level.colors, boardRandom(state), 'pop');
  }
  displayStage();
}

function displayStage() {
  boardWallet.refresh();
  clearPress();
  pendingTap = null;
  updateFocus(0);
  selectBooster(null);
  hideHints();
  $('level-value').textContent = formatNumber(levelIndex + 1);
  carmenMotion.reset();
  note();
  feedback.resetEffects();
  pendingGoals.clear();
  goalFlights.clear();
  coinFlights.clear();
  $('targets').replaceChildren();
  renderBoard();
  renderHUD();
  updateCoach();
  writeSave();
  if (state.status !== 'active') showResult();
  else if (levelIndex === 0 && save.tutorial.welcomePending) {
    if (splash.hidden) welcomeDialog.showModal();
    else document.addEventListener('shop-ready', () => {
      if (levelIndex === 0 && save.tutorial.welcomePending) welcomeDialog.showModal();
    }, { once: true });
  }
}

function shouldCoach() {
  return levelIndex > 0 && !save.tutorial.tapCampaign && state.status === 'active';
}

function updateCoach() {
  coached.forEach(i => cells[i].classList.remove('coached'));
  coached = !booster && shouldCoach() ? engine.hint(state.board, 'pop') || [] : [];
  const show = coached.length > 0;
  $('coach-tip').hidden = !show;
  $('board-note').classList.toggle('has-coach', show);
  if (!show) return;
  coached.forEach(i => cells[i].classList.add('coached'));
  const creation = engine.popPlan(state.board, coached[0]).creations.get(coached[0]);
  $('coach-text').textContent = creation ? 'Tap a glow for a ' + specials[creation.special] + '.'
    : coached.length === 1 ? 'Tap the glowing special.'
    : 'Tap a glowing candy.';
}

function finishCoach() {
  if (!shouldCoach()) return;
  save.tutorial.tapCampaign = true;
  updateCoach();
}

function showSettings() {
  renderSoundControls();
  $('setting-haptics').checked = save.haptics;
  $('setting-motion').checked = save.quietMotion;
  $('haptics-setting-row').hidden = !window.CarmenTouch;
  $('save-status').hidden = checkpointSaved;
  $('export-progress').hidden = !window.CarmenBackup;
  $('restore-progress').hidden = !window.CarmenBackup;
  $('progress-heading').closest('section').hidden = !window.CarmenBackup && checkpointSaved;
  const latest = unlockedLevel();
  const resume = $('resume-campaign');
  resume.hidden = levelIndex >= latest;
  resume.textContent = 'Resume Level ' + formatNumber(latest + 1);
  if (!settingsDialog.open) settingsDialog.showModal();
  window.CarmenUpdates?.refresh();
}

function confirmReplay() {
  const name = 'Level ' + formatNumber(levelIndex + 1);
  $('replay-title').textContent = 'Restart ' + name + '?';
  $('replay-confirm').textContent = 'Restart ' + name;
  $('replay-description').textContent =
    'Start this level with a fresh board and its original moves. Your stars, boosters, and other saved levels stay.';
  replayDialog.returnValue = '';
  settingsDialog.close();
  replayDialog.showModal();
}

function confirmProgress(action, title, message, label, destructive = false) {
  progressAction = action;
  $('progress-dialog-title').textContent = title;
  $('progress-description').textContent = message;
  $('progress-confirm').textContent = label;
  progressDialog.classList.toggle('destructive', destructive);
  progressDialog.returnValue = '';
  settingsDialog.close();
  progressDialog.showModal();
}

function progressStatus(message) {
  const status = $('progress-status');
  status.textContent = message;
  status.hidden = !message;
}

function replaceProgress(progress) {
  const next = newSave();
  for (const key of Object.keys(next)) {
    if (progress[key] !== undefined) next[key] = progress[key];
  }
  next.shopMoves = progress.shopMoves ?? 0;
  migrateCoinProgress(next);
  for (const key of ['muted', 'soundEffects', 'music', 'haptics', 'quietMotion']) next[key] = save[key];
  if (!storeSave(next)) {
    progressStatus('Progress couldn’t be saved. Your current game is still here.');
    showSettings();
    return;
  }
  save = next;
  touch = null;
  pendingTap = null;
  checkpointSaved = true;
  renderSoundControls();
  feedback.update(save);
  progressStatus('');
  openLevel(save.current);
}

function setBackupBusy(busy) {
  backupBusy = busy;
  for (const id of ['export-progress', 'restore-progress', 'start-over']) $(id).disabled = busy;
}

function renderSoundControls() {
  const button = $('sound-button');
  button.setAttribute('aria-pressed', String(save.muted));
  button.title = save.muted ? 'Unmute game audio' : 'Mute game audio';
  button.querySelector('use').setAttribute('href', save.muted ? '#i-mute' : '#i-sound');
  $('setting-sound').checked = save.soundEffects;
  $('setting-music').checked = save.music;
  $('settings-unmute').hidden = !save.muted;
}

function applyOptions() {
  renderSoundControls();
  feedback.update(save);
  feedback.unlock();
  writeSave();
}

function toggleMute() {
  save.muted = !save.muted;
  applyOptions();
}

window.CarmenBonusAudio = {
  getSettings: () => ({ muted: save.muted, soundEffects: save.soundEffects }),
  toggleMute() {
    toggleMute();
    return this.getSettings();
  }
};

function canAct() {
  return !locked && state.status === 'active';
}

function beginTurn() {
  clearPress();
  locked = true;
  carmenMotion.activity();
  state.opening = false;
  hideHints();
  renderControls();
}

function endTurn() {
  locked = false;
  renderControls();
  carmenMotion.resumeIdle();
}

function tryPop(at) {
  const plan = engine.popPlan(state.board, at);
  if (!plan) {
    rejectTap(at);
    return;
  }
  beginTurn();
  finishCoach();
  state.moves--;
  renderMoves();
  const plainGroup = !state.board[at].special;
  if (plainGroup) {
    const progress = save.rareCandy ??= { cleared: 0, earned: 0 };
    // Keep earned progress if the last move ends the level.
    progress.cleared += plan.cells.size - plan.creations.size;
  }
  const bonus = plainGroup && !plan.creations.size ? surpriseCandy() : null;
  resolve(plan, bonus, plainGroup);
}

function dropEarnedRareCandy() {
  const progress = save.rareCandy;
  const required = [12, 20][progress.earned] ?? 44;
  if (progress.cleared < required) return;
  const special = progress.earned % 2 ? 'atomic' : 'bounce';
  const plain = [];
  const open = [];
  state.board.forEach((piece, index) => {
    if (piece.special || special === 'atomic' && index < size * 3) return;
    plain.push(index);
    const neighbors = [index - size, index - 1, index + 1, index + size];
    if (!neighbors.some(neighbor => engine.adjacent(index, neighbor) && state.board[neighbor].special)) open.push(index);
  });
  const candidates = open.length ? open : plain;
  if (!candidates.length) return;
  const index = candidates[Math.floor(boardRandom(state)() * candidates.length)];
  state.board[index] = { ...state.board[index], special };
  progress.cleared -= required;
  progress.earned++;
  renderBoard();
  revealSpecial(index, specials[special] + ' earned!');
}

function revealSpecial(index, message) {
  note(message, true);
  feedback.animate(cells[index].firstElementChild, [
    { scale: 1 }, { scale: 1.27, offset: .36 }, { scale: 1 }
  ], 320, 'ease-out');
  feedback.chime([587.33, 783.99, 1046.5], .065);
}

function surpriseCandy() {
  if (--state.groupsUntilSurprise > 0) return null;
  const random = boardRandom(state);
  state.groupsUntilSurprise = firstSurprise(levelIndex) + Math.floor(random() * 3);
  return {
    color: engine.colors[Math.floor(random() * level.colors)],
    special: engine.surpriseSpecial(random())
  };
}

function planCollections(cleared, creations) {
  const remaining = { ...state.goal };
  const goals = new Map();
  const debris = [];
  const add = (goal, index) => {
    remaining[goal]--;
    if (!goals.has(goal)) goals.set(goal, []);
    goals.get(goal).push(index);
  };
  for (const index of cleared) {
    const piece = state.board[index];
    const created = creations.has(index);
    const ordered = !created && piece.special !== 'rainbow' && remaining[piece.color] > 0;
    if (ordered) add(piece.color, index);
    else if (!created) debris.push({ index, color: piece.color });
    if (state.frost.includes(index)) add('frost', index);
  }
  return { remaining, goals, debris };
}

function orderHint() {
  let best;
  for (let index = 0; index < count; index++) {
    const plan = engine.popPlan(state.board, index);
    if (!plan) continue;
    const hits = engine.expand(state.board, plan);
    const { goals, remaining } = planCollections(hits, plan.creations);
    const finishes = Object.values(remaining).every(value => value === 0);
    let value = (finishes ? 1000 : 0) + hits.size * .08 + plan.creations.size * 2;
    for (const [color, indices] of goals) {
      value += indices.length * (color === 'frost' ? 9 : 6);
      if (!remaining[color]) value += 3;
    }
    if (!best || value > best.value) best = { index, plan, goals, value, finishes };
  }
  return best;
}

function describeOrderHint({ goals, finishes, plan }) {
  if (finishes) return 'Fills your order.';
  const frost = goals.get('frost')?.length || 0;
  const candies = [...goals].reduce((total, [color, indices]) => total + (color === 'frost' ? 0 : indices.length), 0);
  const details = [];
  if (candies) details.push('Get ' + candies + (candies === 1 ? ' candy' : ' candies'));
  if (frost) details.push('Crack ' + frost + (frost === 1 ? ' ice layer' : ' ice layers'));
  if (details.length) return details.join(' · ') + '.';
  const reward = plan.creations.values().next().value;
  if (reward) return 'Makes a ' + specials[reward.special] + '.';
  return 'Tap the highlighted tile.';
}

async function clearWave(plan, bonus, wave) {
  const cleared = engine.expand(state.board, plan);
  const special = [...cleared].find(i => !plan.creations.has(i) && state.board[i].special);
  const creation = plan.creations.values().next().value;
  const activation = special === undefined ? '' : {
    row: 'Soda Rocket launch', column: 'Soda Rocket launch', burst: 'Bonbon Bomb blast', rainbow: 'Rainbow rush', bounce: 'Bouncing Bonbon', atomic: 'Atomic Jawbreaker'
  }[state.board[special].special];
  const spectacle = !wave && (cleared.size >= 24 || (Boolean(plan.combo) && cleared.size >= 20));
  const power = Boolean(wave || plan.combo || plan.effect || activation) || cleared.size >= 10;
  const collection = planCollections(cleared, plan.creations);
  const caption = wave ? 'Sugar Cascade ×' + wave
    : plan.combo || (plan.effect && { hammer: 'Hammer smash', star: 'Sugar Star' }[plan.effect])
    || activation || (creation ? specials[creation.special] + ' made!' : '');
  const sound = plan.combo || plan.effect ? 'combo' : special === undefined ? (creation ? 'made' : '')
    : activationSounds[state.board[special].special];
  if (wave) {
    note(caption, true);
    for (const i of cleared) cells[i].classList.add('cascade-ready');
    await delay(60);
    feedback.cascadeSound(wave);
    feedback.haptic(wave > 1 ? 'combo' : 'match');
  } else {
    feedback.clearSound(sound);
    feedback.haptic(sound || 'match');
    note();
  }
  const types = new Set([...cleared].filter(i => !plan.creations.has(i)).map(i => state.board[i].special));
  const rocket = types.has('row') || types.has('column') || Boolean(plan.beams?.length);
  const positions = feedback.collectionPositions(collection, cells, $('targets'));
  const impacts = feedback.clearEffects(cleared, state.board, cells, {
    power, spectacle, effect: plan.effect, origin: plan.origin, creations: plan.creations, beams: plan.beams, rocket, wave
  });
  collectClearCoins(cleared, plan.creations, impacts);
  flyOrder(collection.goals, positions, impacts);
  feedback.dropDebris(collection.debris, positions.origins, impacts, spectacle);
  await feedback.popTiles(cleared, cells, impacts);
  const cheer = Boolean(activation || plan.combo || cleared.size >= 10);
  if (spectacle) feedback.announce(caption || 'Sugar Storm');
  if (caption && !wave) note(caption, true);
  for (const i of cleared) {
    const frostIndex = state.frost.indexOf(i);
    if (frostIndex >= 0) {
      const extra = state.glaze.indexOf(i);
      if (extra >= 0) state.glaze.splice(extra, 1);
      else state.frost.splice(frostIndex, 1);
    }
    state.board[i] = plan.creations.get(i) || null;
  }
  state.goal = collection.remaining;
  if (collection.goals.has('frost') && !save.tutorial.frost) {
    save.tutorial.frost = true;
    if (!caption) note();
  }
  renderHUD();
  const before = state.board.slice();
  const drops = engine.refill(state.board, level.colors, boardRandom(state), bonus);
  await renderBoard(drops);
  if (bonus) {
    revealSpecial(state.board.indexOf(bonus), 'Surprise ' + specials[bonus.special] + '!');
  }
  const complete = Object.values(state.goal).every(n => n === 0);
  const limits = engine.cascadeLimits(levelIndex);
  const next = !complete && wave < limits.waves ? engine.cascadePlan(before, state.board, drops, limits.tiles) : null;
  return { next, complete, spectacle, power, cheer, tiles: cleared.size };
}

async function resolve(plan, bonus = null, plainGroup = false) {
  let result = await clearWave(plan, bonus, 0);
  const initial = result;
  let wave = 0;
  let cascadeTiles = 0;
  let cheer = initial.cheer;
  while (result.next) {
    result = await clearWave(result.next, null, ++wave);
    cascadeTiles += result.tiles;
    cheer ||= result.cheer;
  }
  const celebrateCascade = wave >= 3 || (wave >= 2 && cascadeTiles >= 15);
  const complete = result.complete;
  const bigMove = wave >= 2 || initial.spectacle || (plan.combo && initial.tiles >= 12);
  if (state.moves === 0 || complete) {
    finishAttempt(complete);
  } else {
    if (plainGroup) dropEarnedRareCandy();
    if (!engine.hint(state.board, level.mode)) await reshuffle(false);
  }
  writeSave();
  if (celebrateCascade) feedback.announce('Sugar Cascade ×' + wave);
  if (state.status !== 'active') {
    await Promise.all([...goalFlights, ...coinFlights]);
    const reaction = (complete || cheer || bigMove) && carmenMotion.celebrate(bigMove);
    if (complete) {
      feedback.orderFilled($('order-heading'));
      feedback.animate($('order-progress'), [
        { filter: 'brightness(1)' }, { filter: 'brightness(1.34)', offset: .38 }, { filter: 'brightness(1)' }
      ], 420, 'ease-out');
    }
    await delay(reaction === 'fist' || celebrateCascade || initial.spectacle ? 690 : complete ? 460 : wave || initial.power ? 320 : 180);
    endTurn();
    showResult(true);
  } else {
    if (cheer || bigMove) carmenMotion.celebrate(bigMove);
    endTurn();
  }
}

function flyOrder(collections, positions, impacts) {
  for (const [color, indices] of collections) {
    pendingGoals.set(color, (pendingGoals.get(color) || 0) + indices.length);
  }
  const flight = feedback.collectGoals(collections, positions, impacts, (target, color, count) => {
    if (!target.isConnected) return;
    const pending = pendingGoals.get(color) - count;
    if (pending) pendingGoals.set(color, pending);
    else pendingGoals.delete(color);
    updateGoalCounter(target, color, Math.max(0, Number(target.dataset.amount) - count));
    renderOrderProgress();
  });
  goalFlights.add(flight);
  flight.then(() => goalFlights.delete(flight));
}

function chooseWinMessage(stars) {
  const pool = winMessages[stars - 1];
  const recent = (save.winMessageHistory[stars] ?? []).filter(message => pool.includes(message));
  const unused = pool.filter(message => !recent.includes(message));
  // Once the pool has been seen, pick from its least recent messages.
  const choices = unused.length ? unused : recent.slice(0, 3);
  const chosen = choices[Math.floor(Math.random() * choices.length)];
  save.winMessageHistory[stars] = recent.filter(message => message !== chosen).concat(chosen);
  return chosen;
}

function finishAttempt(won) {
  const previousStars = save.best[levelIndex] || 0;
  state.status = won ? 'won' : 'lost';
  state.districtMilestone = won && !save.best[levelIndex] && levelIndex + 1 === chapters[chapterIndexAt(levelIndex)].end;
  if (won) {
    state.stars = 1 + Number(state.moves >= 4) + Number(state.moves >= 8);
    state.winMessage = chooseWinMessage(state.stars);
    feedback.chime([523.25, 659.25, 783.99, 1046.5], .087, .083);
    feedback.haptic('win');
  }
  if (!save.best[levelIndex]) save.streak = won ? Math.min(3, save.streak + 1) : 0;
  if (won) {
    state.coinWin = Math.max(0, starCoins[state.stars] - starCoins[previousStars]);
    save.coins += state.coinWin;
    if (!previousStars && (levelIndex + 1) % bonusInterval === 0) state.wordSearchBonus = {};
    if (!previousStars && catchRules.isMilestone(levelIndex + 1)) state.candyCatchBonus = {};
    save.best[levelIndex] = Math.max(previousStars, state.stars);
    state.starSupplies = state.stars > previousStars ? awardStarSupplies() : 0;
    const progress = save.boosterRewardProgress + Number(previousStars === 0)
      + Number(state.stars === 3 && previousStars < 3);
    state.boosterRewardDue = progress >= boosterRewardTarget;
    save.boosterRewardProgress = progress % boosterRewardTarget;
  }
}

async function reshuffle(usedBooster) {
  note(usedBooster ? 'Board shuffled.' : 'No moves. Shuffling…');
  const animateShuffle = feedback.motion();
  const positions = new Map(state.board.map((piece, index) => [piece, index]));
  const pitch = animateShuffle ? cells[1].offsetLeft - cells[0].offsetLeft : 0;
  if (animateShuffle) feedback.shuffleEffects();
  state.board = engine.shuffledBoard(state.board, level.colors, boardRandom(state), level.mode);
  await renderBoard();
  if (!animateShuffle) return;
  boardElement.classList.add('tiles-moving');
  const animations = state.board.map((piece, index) => {
    const from = positions.get(piece);
    const node = pieceViews.get(piece);
    if (from === undefined) {
      return feedback.animate(node, [{ opacity: 0, scale: .6 }, { opacity: 1, scale: 1 }], 320);
    }
    const dx = (from % size - index % size) * pitch;
    const dy = (Math.floor(from / size) - Math.floor(index / size)) * pitch;
    const length = Math.max(pitch, Math.hypot(dx, dy));
    const bend = (index % 2 ? 1 : -1) * pitch * .49 / length;
    return feedback.animate(node, [
      { translate: dx + 'px ' + dy + 'px', scale: 1 },
      { translate: (dx * .45 + dy * bend) + 'px ' + (dy * .45 - dx * bend) + 'px', scale: .78, offset: .5 },
      { translate: '0 0', scale: 1 }
    ], 390 + (index % size) * 12, 'cubic-bezier(.27,.52,.22,1)');
  });
  await Promise.all(animations);
  boardElement.classList.remove('tiles-moving');
}

async function useShuffle() {
  feedback.unlock();
  selectBooster(null);
  beginTurn();
  finishCoach();
  spend('shuffle');
  renderHUD();
  feedback.chime([392, 493.88, 587.33], .048);
  await reshuffle(true);
  writeSave();
  endTurn();
}

async function usePaint(index, color) {
  beginTurn();
  selectBooster(null);
  finishCoach();
  spend('paint');
  renderControls();
  const impacts = feedback.clearEffects(new Set([index]), state.board, cells, {
    power: true, effect: 'paint', origin: index, color, creations: new Map()
  });
  await delay(impacts.get(index) || 0);
  state.board[index] = { ...state.board[index], color, special: null };
  renderBoard();
  feedback.clearSound('made');
  feedback.animate(cells[index].firstElementChild, [
    { scale: .8, rotate: '-14deg' }, { scale: 1.23, rotate: '7deg', offset: .46 }, { scale: 1, rotate: '0deg' }
  ], 385, 'ease-out');
  writeSave();
  await delay(180);
  note('Painted! Tap its group.', true);
  endTurn();
}

function boosterTarget(type, index) {
  const piece = state.board[index];
  if (type === 'paint') {
    const color = engine.paintColor(state.board, index);
    if (!color) return null;
    const painted = state.board.slice();
    painted[index] = { color, special: null };
    return { color, affected: engine.popPlan(painted, index).cells };
  }
  if (type === 'star' && piece.special === 'rainbow') return null;
  const affected = new Set([index]);
  if (type === 'star') {
    state.board.forEach((other, i) => {
      if (other.color === piece.color && other.special !== 'rainbow') affected.add(i);
    });
  }
  const plan = { cells: affected, creations: new Map(), effect: type, origin: index };
  return { plan, affected: engine.expand(state.board, plan) };
}

function showBoosterPreview(index = boosterSelection) {
  if (boosterPreview === index) return;
  if (boosterPreview !== null) {
    cells[boosterPreview].classList.remove('power-origin');
    for (const member of boosterTargets.get(boosterPreview).affected) cells[member].classList.remove('power-preview');
  }
  boosterPreview = index;
  if (index === null) return;
  cells[index].classList.add('power-origin');
  for (const member of boosterTargets.get(index).affected) cells[member].classList.add('power-preview');
}

function selectBooster(type) {
  showBoosterPreview(null);
  boosterTargets.clear();
  boosterSelection = null;
  booster = type;
  boardElement.classList.toggle('is-targeting', Boolean(type));
  for (let index = 0; index < count; index++) {
    const target = type && boosterTarget(type, index);
    cells[index].classList.toggle('power-target', Boolean(target));
    if (target) boosterTargets.set(index, target);
  }
}

function useTargetedBooster(index) {
  const type = booster;
  const target = boosterTargets.get(index);
  if (!target) {
    note(type === 'paint' ? 'Pick a candy by another color.' : 'Pick a colored candy.');
    return;
  }
  if (type !== 'hammer' && boosterSelection !== index) {
    boosterSelection = index;
    showBoosterPreview(index);
    const label = type === 'paint' ? labels[target.color] : target.affected.size + ' tiles';
    note(label + ' · Tap again.', true);
    feedback.haptic('tap');
    return;
  }
  if (type === 'paint') return usePaint(index, target.color);
  beginTurn();
  selectBooster(null);
  finishCoach();
  spend(type);
  renderControls();
  resolve(target.plan);
}

function tap(index) {
  if (!canAct()) return;
  feedback.unlock();
  if (booster) {
    useTargetedBooster(index);
    return;
  }
  hideHints();
  tryPop(index);
}

function unlockedLevel() {
  let next = 0;
  while (next < levels.length && save.best[next]) next++;
  return Math.min(next, levels.length - 1);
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

const formatNumber = number => number.toLocaleString('en-US');

function supplyAmount(amount) {
  return formatNumber(amount) + (amount === 1 ? ' supply' : ' supplies');
}

function awardStarSupplies() {
  save.collected ??= {};
  const stars = totalStars(save.best);
  const firstTarget = save.earlyStarChest ? 9 : firstStarChestTarget;
  const targets = [firstTarget, 24, 45, 65, ...campaignStarChests];
  let awarded = 0;
  for (const [index, target] of targets.entries()) {
    if (stars < target) break;
    // Preserve the original claim keys so older saves can never receive a chest twice.
    const key = 'stars:' + (index === 0 ? 9 : target);
    if (save.collected[key]) continue;
    save.collected[key] = true;
    awarded += index < 2 ? 1 : 2;
  }
  save.supplies += awarded;
  return awarded;
}

function boosterRewardDue() {
  return state.status === 'won' && state.boosterRewardDue === true;
}

function renderBoosterReward() {
  const options = $('booster-reward-options');
  for (const [index, type] of boosterTypes.entries()) {
    const button = options.children[index];
    const stock = boosterCount(type);
    button.querySelector('.reward-stock').textContent = formatNumber(stock) + ' saved';
    button.setAttribute('aria-label', 'Add ' + boosterNames[type] + ', ' + formatNumber(stock) + ' saved');
  }
}

function renderResultActions() {
  const won = state.status === 'won';
  const choosing = boosterRewardDue();
  const last = levelIndex + 1 === levels.length;
  resultDialog.classList.toggle('choosing-booster', choosing);
  $('result-booster-reward').hidden = !choosing;
  $('result-moves-card').hidden = !won || choosing;
  $('result-totals').hidden = !won || (choosing && $('result-coins').hidden);
  $('result-title').textContent = choosing ? 'Booster earned!' : won
    ? (last ? 'Campaign complete!' : state.winMessage || 'Order filled!') : 'Out of moves';
  $('result-main').hidden = choosing;
  $('result-main').textContent = state.wordSearchBonus ? 'Word Search bonus' : state.candyCatchBonus ? 'Candy Catch bonus' :
    !won ? 'Try again' : last ? 'Play level again' : 'Next level';
  $('result-shop').hidden = state.status !== 'lost' || save.coins < shopGoods[0][3];
  $('result-bonus-move').hidden = state.status !== 'lost' || !canSpendBonusMove();
  if (choosing) renderBoosterReward();
}

function renderResultDetails(won) {
  const credit = $('result-star-supplies');
  credit.hidden = !won || !state.starSupplies;
  credit.textContent = credit.hidden ? '' : '+' + supplyAmount(state.starSupplies) + ' earned';

  const remaining = won ? [] : Object.entries(state.goal).filter(([, amount]) => amount > 0);
  $('result-order-left').hidden = remaining.length === 0;
  $('result-goals').replaceChildren(...remaining.map(([color, amount]) => {
    const item = element('li', '');
    item.append(goalIcon(color), element('span', '', labels[color]), element('strong', '', formatNumber(amount)));
    return item;
  }));

  const balance = $('result-supply-balance');
  balance.hidden = won;
  balance.textContent = supplyAmount(save.supplies) + ' available' +
    (!state.continued && save.supplies < 2 ? ' · 2 needed for extra moves' : '');
  $('result-continue').hidden = won || state.continued || save.supplies < 2;
}

function showResult(celebrate = false) {
  if (!$('splash').hidden) {
    document.addEventListener('shop-ready', () => showResult(celebrate), { once: true });
    return;
  }
  const won = state.status === 'won';
  const last = levelIndex + 1 === levels.length;
  const stars = won ? state.stars : 0;
  $('receipt-label').textContent = 'Level ' + formatNumber(levelIndex + 1);
  resultDialog.classList.toggle('won', won);
  const animated = won && celebrate && feedback.motion();
  resultDialog.classList.toggle('celebrating', animated);
  const showCarmen = won && celebrate && state.districtMilestone;
  resultDialog.classList.toggle('has-carmen', Boolean(showCarmen));
  resultDialog.dataset.stars = stars;
  $('receipt-mascot').hidden = !showCarmen;
  $('result-moves').textContent = formatNumber(state.moves);
  const award = $('result-stars');
  award.setAttribute('aria-hidden', String(!won));
  if (won) award.setAttribute('aria-label', stars + ' of 3 stars');
  else award.removeAttribute('aria-label');
  const starStarts = [180, 590, 1000].slice(0, stars);
  const slots = won ? Array.from({ length: 3 }, (_, i) => {
    const slot = element('span', 'victory-star');
    if (i < stars) {
      const image = element('img', 'victory-star-art');
      image.src = 'art-win-star.webp';
      image.alt = '';
      slot.style.setProperty('--arrival', starStarts[i] + 'ms');
      slot.append(image);
    }
    return slot;
  }) : [element('span', 'result-retry-mark', '✧')];
  award.replaceChildren(...slots);
  const confetti = $('receipt-confetti');
  confetti.replaceChildren();
  const caption = $('result-summary');
  caption.textContent = won
    ? (showCarmen && !last ? 'Level ' + formatNumber(levelIndex + 2) + ' unlocked' : '')
    : 'Try again to fill the rest of your order.';
  caption.hidden = !caption.textContent;
  clearTimeout(resultCoinTimer);
  const credit = won ? state.coinWin ?? 0 : 0;
  const coinDelay = (starStarts.at(-1) ?? 0) + 710;
  $('result-coins').hidden = !credit;
  resultCoinCount = animated && credit ? 0 : credit;
  resultWallet.refresh();
  renderResultActions();
  renderResultDetails(won);
  boardWallet.refresh();
  resultDialog.showModal();
  if (animated) {
    feedback.celebrate(confetti, slots, starStarts);
    if (showCarmen) feedback.districtFireworks(confetti);
    if (credit) {
      const attempt = state;
      resultCoinTimer = setTimeout(() => {
        if (state !== attempt || !resultDialog.open || bonusDialog.open) return;
        resultCoinCount = credit;
        const source = award.getBoundingClientRect();
        resultWallet.collect(Array.from({ length: 4 }, (_, i) => ({
          left: source.left + source.width * (.32 + i * .12),
          top: source.top + source.height / 2, width: 0, height: 0
        })), { fanfare: true });
      }, coinDelay);
    }
  }
  if ((state.wordSearchBonus || state.candyCatchBonus) && !boosterRewardDue()) {
    if (state.wordSearchBonus?.round || state.candyCatchBonus?.result !== undefined || celebrate && !feedback.motion()) openBonus();
    else if (celebrate) {
      clearTimeout(bonusRevealTimer);
      const attempt = state;
      bonusRevealTimer = setTimeout(() => {
        if (state === attempt && resultDialog.open) openBonus();
      }, credit ? coinDelay + 1300 : coinDelay + 350);
    }
  }
}

const practiceKey = 'carmen-bonus-practice-v1';
const recipeCount = window.CandyCatchCatalog.recipes.length;
const practice = {shown:false, recipe:0, wordIndex:0, words:[]};
const practiceResetDialog = $('practice-reset-dialog');
let practiceMode;
let practiceLoading = false;

try {
  const savedPractice = JSON.parse(localStorage.getItem(practiceKey));
  if (savedPractice) {
    practice.shown = savedPractice.shown === true;
    if (Number.isInteger(savedPractice.recipe) && savedPractice.recipe >= 0 && savedPractice.recipe < recipeCount) {
      practice.recipe = savedPractice.recipe;
    }
    if (Number.isSafeInteger(savedPractice.wordIndex) && savedPractice.wordIndex >= 0) {
      practice.wordIndex = savedPractice.wordIndex;
    }
    if (Array.isArray(savedPractice.words)) {
      practice.words = savedPractice.words.filter(word => typeof word === 'string').slice(-312);
    }
  }
} catch {
  // Practice remains available for the current session when storage is unavailable.
}

function savePractice() {
  try { localStorage.setItem(practiceKey, JSON.stringify(practice)); } catch {}
}

function renderPracticeButtons() {
  $('settings-practice').hidden = !practice.shown;
  $('settings-hold').setAttribute('aria-expanded', String(practice.shown));
}

function togglePracticeButtons() {
  practice.shown = !practice.shown;
  renderPracticeButtons();
  savePractice();
}

const settingsHold = $('settings-hold');
let settingsPress;

function cancelSettingsPress() {
  if (!settingsPress) return;
  clearTimeout(settingsPress.timer);
  settingsPress = undefined;
}

settingsHold.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  cancelSettingsPress();
  settingsHold.setPointerCapture(event.pointerId);
  const {pointerId, clientX, clientY} = event;
  const timer = setTimeout(() => {
    settingsPress = undefined;
    if (settingsDialog.open) togglePracticeButtons();
  }, 650);
  settingsPress = {pointerId, clientX, clientY, timer};
});
settingsHold.addEventListener('pointermove', event => {
  if (settingsPress?.pointerId === event.pointerId &&
      Math.hypot(event.clientX - settingsPress.clientX, event.clientY - settingsPress.clientY) > 10) {
    cancelSettingsPress();
  }
});
for (const event of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) {
  settingsHold.addEventListener(event, cancelSettingsPress);
}
settingsDialog.addEventListener('close', cancelSettingsPress);
settingsHold.addEventListener('contextmenu', event => event.preventDefault());
settingsHold.addEventListener('click', event => {
  if (event.detail === 0 && !event.pointerType) togglePracticeButtons();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) cancelSettingsPress();
});
renderPracticeButtons();

function loadBonus(isCatch, mode) {
  const name = (isCatch ? 'Candy Catch' : 'Word Search') + ' ' + mode;
  bonusDialog.setAttribute('aria-label', name);
  bonusFrame.title = name;
  if (!bonusDialog.open) bonusDialog.showModal();
  bonusFrame.src = isCatch ? 'candy-catch/index.html' : 'bonus.html';
}

function openBonus() {
  clearTimeout(bonusRevealTimer);
  if (bonusDialog.open || settingsDialog.open || state.status !== 'won' || boosterRewardDue() ||
      !(state.wordSearchBonus || state.candyCatchBonus)) return;
  clearTimeout(resultCoinTimer);
  resultCoinCount = state.coinWin ?? 0;
  resultWallet.refresh();
  loadBonus(Boolean(state.candyCatchBonus), 'bonus');
}

function openPractice(mode) {
  if (!settingsDialog.open || !practice.shown || bonusDialog.open) return;
  practiceMode = mode;
  practiceLoading = true;
  loadBonus(mode === 'catch', 'practice');
}

$('practice-word').addEventListener('click', () => openPractice('word'));
$('practice-catch').addEventListener('click', () => openPractice('catch'));

function canChangePractice() {
  return bonusDialog.open && practiceMode && !practiceLoading;
}

function reloadPractice() {
  practiceLoading = true;
  savePractice();
  loadBonus(practiceMode === 'catch', 'practice');
}

window.CarmenBonusPractice = {
  next() {
    if (!canChangePractice()) return;
    if (practiceMode === 'catch') practice.recipe = (practice.recipe + 1) % recipeCount;
    else practice.wordIndex = (practice.wordIndex + 1) % Number.MAX_SAFE_INTEGER;
    reloadPractice();
  },
  reset() {
    if (!canChangePractice() || practiceResetDialog.open) return;
    $('practice-reset-copy').textContent = practiceMode === 'catch'
      ? 'Return to Recipe 1 in Candy Catch practice.'
      : 'Return to Puzzle 1 in Word Search practice.';
    practiceResetDialog.showModal();
  },
  exit() {
    if (bonusDialog.open && practiceMode) closeBonus();
  }
};

$('practice-reset-confirm').addEventListener('click', () => {
  if (!practiceResetDialog.open) return;
  practiceResetDialog.close();
  if (!canChangePractice()) return;
  if (practiceMode === 'catch') practice.recipe = 0;
  else {
    practice.wordIndex = 0;
    practice.words = [];
  }
  reloadPractice();
});

function closeBonus() {
  const lastPractice = practiceMode;
  practiceMode = undefined;
  practiceLoading = false;
  if (practiceResetDialog.open) practiceResetDialog.close();
  bonusDialog.close();
  bonusFrame.removeAttribute('src');
  $(lastPractice ? 'practice-' + lastPractice : 'result-main').focus();
}

function backFromBonus() {
  if (practiceMode) {
    if (!bonusFrame.contentWindow?.bonusPracticeBack?.()) closeBonus();
  } else if (!state.candyCatchBonus || !bonusFrame.contentWindow?.candyCatchBack?.()) closeBonus();
}

function advanceFromBonus(milestone, coinCredit = 0) {
  const bounds = bonusFrame.getBoundingClientRect();
  closeBonus();
  if (milestone < levels.length) {
    resultDialog.close();
    openLevel(milestone, save.attempts[milestone]?.status !== 'active');
  } else renderResultActions();
  if (coinCredit) {
    const origin = {left:bounds.left + bounds.width / 2,top:bounds.top + bounds.height * .64,width:0,height:0};
    if (milestone < levels.length) {
      boardWallet.collect(Array(4).fill(origin), {fanfare:true,fromBalance:save.coins - coinCredit,amount:coinCredit});
    } else {
      const fromBalance = state.coinWin ?? 0;
      resultCoinCount = fromBalance + coinCredit;
      $('result-coins').hidden = false;
      renderResultActions();
      resultWallet.collect(Array(4).fill(origin), {fanfare:true,fromBalance});
    }
  }
}

bonusDialog.addEventListener('cancel', event => {
  event.preventDefault();
  backFromBonus();
});

window.CarmenCoins = {
  balance: () => save.coins,
  openShop: openCoinShop,
  chime: coinSound
};

window.CarmenCatch = {
  pulseCatch() {
    if (bonusDialog.open && (practiceMode === 'catch' || state.candyCatchBonus)) feedback.haptic('tap');
  },
  getRound() {
    if (practiceMode === 'catch' && bonusDialog.open) {
      practiceLoading = false;
      return {practice:true, recipeCount, milestone:10 + practice.recipe * bonusInterval,
        quiet:save.quietMotion};
    }
    const pending = state.candyCatchBonus;
    if (bonusDialog.open && pending) return {milestone: levelIndex + 1,
      result: pending.result, bankedMoves: 0, quiet: save.quietMotion};
  },
  recordResult(mistakes) {
    const pending = state.candyCatchBonus;
    if (!bonusDialog.open || practiceMode || !pending || pending.result !== undefined ||
        !Number.isSafeInteger(mistakes) || mistakes < 0) return;
    pending.result = mistakes;
    writeSave();
  },
  complete(picks, { replayLevel = false } = {}) {
    const pending = state.candyCatchBonus;
    if (!bonusDialog.open || practiceMode || state.status !== 'won' || !pending) return false;
    const milestone = levelIndex + 1;
    const rewards = save.candyCatchRewards ??= {};
    if (picks !== null) {
      if (pending.result === undefined || !Array.isArray(picks) || Object.hasOwn(rewards, milestone)) return false;
      const total = catchRules.picksFor(pending.result);
      if (picks.length !== total || !picks.every((pick, i) => catchRules.canPick(picks.slice(0, i), pick, total, 0))) return false;
      const stock = {};
      for (const pick of picks) stock[pick] = (stock[pick] ?? 0) + 1;
      rewards[milestone] = stock;
      save.coins += 20;
    }
    delete state.candyCatchBonus;
    if (!storeSave(save)) {
      state.candyCatchBonus = pending;
      if (picks !== null) {
        delete rewards[milestone];
        save.coins -= 20;
      }
      return false;
    }
    if (replayLevel && picks === null) {
      closeBonus();
      resultDialog.close();
      openLevel(milestone - 1, true);
    } else advanceFromBonus(milestone, picks === null ? 0 : 20);
    return true;
  }
};

window.CarmenBonus = {
  getRound() {
    if (practiceMode === 'word' && bonusDialog.open) {
      practiceLoading = false;
      return {practice:true, number:bonusInterval, wordIndex:practice.wordIndex, quiet:save.quietMotion,
        history:practice.wordIndex === 0 ? [] : practice.words};
    }
    const round = state.wordSearchBonus?.round;
    return {number:levelIndex+1,totalLevels:levels.length,round:round && JSON.parse(JSON.stringify(round)),quiet:save.quietMotion,
      history:save.wordSearchHistory,greeting:state.winMessage};
  },
  saveRound(round,history) {
    if (!bonusDialog.open) return;
    if (practiceMode === 'word') {
      if (practice.words !== history) {
        practice.words = history;
        savePractice();
      }
      return;
    }
    if (practiceMode || !state.wordSearchBonus) return;
    state.wordSearchBonus.round = round;
    save.wordSearchHistory = history;
    writeSave();
  },
  complete(picks) {
    const pending = state.wordSearchBonus;
    if (!bonusDialog.open || practiceMode || state.status !== 'won' || !pending) return false;
    const milestone = levelIndex + 1;
    if (picks !== null) {
      const round = pending.round;
      if (!round || round.found.length !== round.words.length || !Array.isArray(picks)) return false;
      const count = !round.wordHints && round.misses <= 2 ? 4 : 3;
      if (picks.length !== count || picks.some(index => !Number.isInteger(index) || !boosterTypes[index])) return false;
    }
    const stock = milestone === levels.length ? save.boosterStock : save.milestoneBoosters[milestone];
    const nextStock = { ...stock };
    for (const index of picks ?? []) {
      const type = boosterTypes[index];
      nextStock[type] = (nextStock[type] ?? 0) + 1;
    }
    const owner = milestone === levels.length ? save : save.milestoneBoosters;
    const key = milestone === levels.length ? 'boosterStock' : milestone;
    if (picks !== null) {
      owner[key] = nextStock;
      save.coins += 20;
    }
    delete state.wordSearchBonus;
    if (!storeSave(save)) {
      state.wordSearchBonus = pending;
      if (picks !== null) {
        if (stock) owner[key] = stock;
        else delete owner[key];
        save.coins -= 20;
      }
      return false;
    }
    if (picks !== null) feedback.haptic('win');
    advanceFromBonus(milestone, picks === null ? 0 : 20);
    return true;
  }
};

for (let i = 0; i < count; i++) {
  const tile = document.createElement('button');
  tile.className = 'cell';
  tile.type = 'button';
  tile.tabIndex = i === 0 ? 0 : -1;
  tile.dataset.index = i;
  tile.addEventListener('click', event => {
    const activate = (event.detail === 0 && !event.pointerType) || pendingTap === i;
    pendingTap = null;
    if (activate) tap(i);
  });
  tile.addEventListener('focus', () => {
    updateFocus(i);
    if (tile.matches(':focus-visible') && boosterTargets.has(i)) showBoosterPreview(i);
  });
  cells.push(tile);
  boardElement.append(tile);
}

boardElement.addEventListener('keydown', event => {
  if (event.key === 'Escape' && booster) {
    event.preventDefault();
    selectBooster(null);
    updateCoach();
    renderControls();
    note();
    return;
  }
  const offsets = { ArrowUp: -size, ArrowDown: size, ArrowLeft: -1, ArrowRight: 1 };
  const offset = offsets[event.key];
  if (!offset) return;
  event.preventDefault();
  const next = keyboardCell + offset;
  if (engine.adjacent(keyboardCell, next)) cells[next].focus();
});

boardElement.addEventListener('pointerdown', event => {
  const tile = event.target.closest('.cell');
  if (!tile || touch || !event.isPrimary || event.button !== 0 || !canAct()) return;
  pendingTap = null;
  const index = Number(tile.dataset.index);
  const plan = booster ? null : engine.popPlan(state.board, index);
  const piece = state.board[index];
  const blast = plan && piece.special;
  const group = plan ? [...(blast ? engine.expand(state.board, plan) : plan.cells)] : [];
  const reward = plan?.creations.has(index);
  const gesture = { id: event.pointerId, index, x: event.clientX, y: event.clientY, group, reward, blast };
  touch = gesture;
  if (blast) {
    const name = plan.combo || specials[blast];
    $('blast-preview-note').textContent = name + ' · ' + group.length + ' tiles';
  }
  showPressPreview(gesture, true);
  if (boosterTargets.has(index)) showBoosterPreview(index);
  tile.setPointerCapture(event.pointerId);
  gesture.holdTimer = setTimeout(() => showMatchingCandies(gesture, piece), 310);
});

function showPressPreview(gesture, visible) {
  if (gesture.blast) return showBlastPreview(gesture, visible);
  for (const index of gesture.group) cells[index].classList.toggle('press-group', visible);
  if (gesture.reward) boardElement.classList.toggle('is-previewing-group', visible);
}

function showMatchingCandies(gesture, piece) {
  if (touch !== gesture || !canAct() || state.board[gesture.index] !== piece) return;
  showPressPreview(gesture, false);
  showBoosterPreview(null);
  boardElement.classList.add('is-inspecting-color');
  gesture.matches = [];
  state.board.forEach((candidate, index) => {
    const matches = piece.special ? specials[candidate.special] === specials[piece.special]
      : !candidate.special && candidate.color === piece.color;
    if (!matches) return;
    gesture.matches.push(index);
    cells[index].classList.add('color-match');
  });
}

function showBlastPreview(gesture, visible) {
  if (gesture.previewVisible === visible) return;
  gesture.previewVisible = visible;
  boardElement.classList.toggle('is-previewing-blast', visible);
  $('board-status').classList.toggle('show-blast-preview', visible);
  $('blast-preview-note').hidden = !visible;
  cells[gesture.index].classList.toggle('blast-source', visible);
  for (const i of gesture.group) cells[i].classList.toggle('blast-preview', visible);
}

function isTap(event, gesture) {
  const distance = Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y);
  return distance < Math.max(12, cells[gesture.index].offsetWidth * .4);
}

function clearPress(event) {
  if (!touch || (event && touch.id !== event.pointerId)) return null;
  const gesture = touch;
  touch = null;
  clearTimeout(gesture.holdTimer);
  showPressPreview(gesture, false);
  if (gesture.matches) {
    boardElement.classList.remove('is-inspecting-color');
    for (const index of gesture.matches) cells[index].classList.remove('color-match');
  }
  showBoosterPreview();
  return gesture;
}

boardElement.addEventListener('pointermove', event => {
  if (!touch || touch.id !== event.pointerId || touch.matches) return;
  if (!isTap(event, touch)) {
    clearTimeout(touch.holdTimer);
    touch.dragged = true;
  }
  if (touch.blast) showBlastPreview(touch, !touch.dragged);
});
boardElement.addEventListener('pointerup', event => {
  const gesture = clearPress(event);
  if (!gesture) return;
  // Finish the tap on click so an immediate result dialog cannot receive the same gesture.
  if (!gesture.matches && !gesture.dragged && isTap(event, gesture)) pendingTap = gesture.index;
});

boardElement.addEventListener('pointercancel', clearPress);
boardElement.addEventListener('lostpointercapture', clearPress);
boardElement.addEventListener('contextmenu', event => event.preventDefault());
window.addEventListener('blur', () => clearPress());
document.addEventListener('visibilitychange', () => { if (document.hidden) clearPress(); });
boardElement.addEventListener('pointerover', event => {
  if (event.pointerType === 'touch' || touch || !booster) return;
  const index = Number(event.target.closest('.cell')?.dataset.index);
  showBoosterPreview(boosterTargets.has(index) ? index : boosterSelection);
});
boardElement.addEventListener('pointerleave', () => { if (!touch) showBoosterPreview(); });

$('hint-button').addEventListener('click', () => {
  if (state.status !== 'active') {
    showResult();
    return;
  }
  selectBooster(null);
  hideHints();
  updateCoach();
  renderControls();
  const hint = orderHint();
  if (!hint) {
    note('No matches found.');
    return;
  }
  suggested = state.board[hint.index].special ? [hint.index] : [...hint.plan.cells];
  suggested.forEach(i => cells[i].classList.add('suggest'));
  hintMarker = $('hint-marker-template').content.firstElementChild.cloneNode(true);
  cells[hint.index].append(hintMarker);
  const message = describeOrderHint(hint);
  note(message, true);
  $('board-status').classList.add('show-order-hint');
  const position = 'row ' + (Math.floor(hint.index / size) + 1) + ', column ' + (hint.index % size + 1);
  $('board-note').setAttribute('aria-label', 'Tap ' + position + '. ' + message);
});

for (const type of boosterTypes) {
  const button = $(type);
  button.addEventListener('click', () => {
    if (!canAct() || !canUse(type)) return;
    if (type === 'shuffle') {
      useShuffle();
      return;
    }
    hideHints();
    selectBooster(booster === type ? null : type);
    updateCoach();
    note(booster && !boosterTargets.size ? 'No tiles for this booster.' : booster ? boosterNotes[booster] : undefined);
    renderControls();
  });
  const choice = action(boosterNames[type], 'booster reward-booster', () => {
    if (!resultDialog.open || !boosterRewardDue()) return;
    state.boosterRewardDue = false;
    if (save.boosterPicks > 0) save.boosterPicks--;
    save.boosterStock[type]++;
    writeSave();
    renderControls();
    feedback.chime([523.25, 659.25], .065);
    renderResultActions();
    $('result-main').focus();
  });
  choice.dataset.booster = type;
  const art = element('span', 'booster-icon');
  art.setAttribute('aria-hidden', 'true');
  choice.prepend(art);
  choice.append(element('span', 'reward-stock'));
  $('booster-reward-options').append(choice);
}

welcomeDialog.addEventListener('cancel', event => event.preventDefault());
for (const id of ['welcome-play', 'welcome-tutorial']) {
  $(id).addEventListener('click', () => {
    delete save.tutorial.welcomePending;
    writeSave();
    welcomeDialog.close();
  });
}
$('settings-button').addEventListener('click', showSettings);
$('sound-button').addEventListener('click', toggleMute);
$('settings-unmute').addEventListener('click', () => {
  save.muted = false;
  applyOptions();
  $('setting-sound').focus();
});
$('restart-level').addEventListener('click', confirmReplay);
$('resume-campaign').addEventListener('click', () => {
  settingsDialog.close();
  openLevel(unlockedLevel());
});
replayDialog.addEventListener('close', () => {
  if (replayDialog.returnValue === 'replay') {
    if (levelIndex === 0) save.tutorial.welcomePending = true;
    openLevel(levelIndex, true);
  } else showSettings();
});
progressDialog.addEventListener('close', () => {
  const action = progressAction;
  progressAction = undefined;
  if (progressDialog.returnValue === 'confirm') action?.();
  else showSettings();
});
$('start-over').addEventListener('click', () => {
  confirmProgress(() => replaceProgress(newSave()), 'Start over from Level 1?',
    'This erases your saved levels, stars, boosters, and supplies on this device. Export a backup first if you want to keep them.',
    'Erase Progress and Start Over', true);
});

$('export-progress').addEventListener('click', () => {
  if (!window.CarmenBackup || backupBusy) return;
  setBackupBusy(true);
  progressStatus('Choose where to save your backup.');
  window.CarmenBackup.exportSave(progressBackup.pack(save));
});
$('restore-progress').addEventListener('click', () => {
  if (!window.CarmenBackup || backupBusy) return;
  setBackupBusy(true);
  progressStatus('Choose a Carmen’s Candy Shop backup.');
  window.CarmenBackup.importSave();
});
window.carmenBackupFinished = function (status, data) {
  setBackupBusy(false);
  if (status !== 'imported') {
    const messages = {
      exported: 'Progress backup saved.',
      canceled: '',
      tooLarge: 'This backup is too large to open.',
      error: 'Couldn’t open or save that file. Try another location.'
    };
    progressStatus(messages[status] ?? messages.error);
    return;
  }
  let restored;
  try {
    restored = progressBackup.read(data, { levels, count, colors: engine.colors, boosters: boosterTypes });
  } catch {
    progressStatus('This file isn’t a compatible Carmen’s Candy Shop backup.');
    return;
  }
  if (!settingsDialog.open) {
    progressStatus('Open Settings and choose the backup again.');
    return;
  }
  progressStatus('');
  const name = 'Level ' + formatNumber(restored.current + 1);
  confirmProgress(() => replaceProgress(restored), 'Restore progress?',
    'Resume ' + name + ' from this backup. This replaces the progress currently saved on this device.',
    'Restore ' + name);
};
for (const [id, key] of [['sound', 'soundEffects'], ['music', 'music'], ['haptics', 'haptics'], ['motion', 'quietMotion']]) {
  $('setting-' + id).addEventListener('change', event => {
    save[key] = event.target.checked;
    applyOptions();
    if (id === 'haptics') feedback.haptic('tap');
  });
}
$('coach-skip').addEventListener('click', () => {
  finishCoach();
  writeSave();
});
$('help-button').addEventListener('click', () => {
  $('settings-dialog').close();
  helpDialog.showModal();
});
helpDialog.addEventListener('close', showSettings);
document.querySelectorAll('[data-close]').forEach(button => {
  button.addEventListener('click', () => button.closest('dialog').close());
});
resultDialog.addEventListener('close', () => {
  if (!resultDialog.open) clearTimeout(resultCoinTimer);
});
resultDialog.addEventListener('cancel', event => {
  if (boosterRewardDue() || state.wordSearchBonus || state.candyCatchBonus) event.preventDefault();
});
$('result-main').addEventListener('click', () => {
  if (boosterRewardDue()) return;
  if (state.wordSearchBonus || state.candyCatchBonus) {
    openBonus();
    return;
  }
  resultDialog.close();
  const next = state.status === 'won' && levelIndex < levels.length - 1;
  const target = next ? levelIndex + 1 : levelIndex;
  openLevel(target, !next || save.attempts[target]?.status !== 'active');
});
function ensurePlayableBoard() {
  if (engine.hint(state.board, level.mode)) return;
  state.board = engine.shuffledBoard(state.board, level.colors, boardRandom(state), level.mode);
  renderBoard();
}

$('bonus-move').addEventListener('click', spendBonusMove);
$('result-bonus-move').addEventListener('click', spendBonusMove);
$('result-shop').addEventListener('click', openCoinShop);
$('result-continue').addEventListener('click', () => {
  if (state.status !== 'lost' || state.continued || save.supplies < 2) return;
  save.supplies -= 2;
  state.continued = true;
  state.moves = 3;
  state.status = 'active';
  ensurePlayableBoard();
  resultDialog.close();
  note('3 extra moves!');
  renderHUD();
  writeSave();
});
window.Bonbon = {
  back() {
    const dialog = document.querySelector('dialog[open]');
    if (dialog) {
      if (coinShopDialog.open) coinShopDialog.close();
      else if (practiceResetDialog.open) practiceResetDialog.close();
      else if (bonusDialog.open) backFromBonus();
      else if (dialog !== welcomeDialog && (dialog !== resultDialog || (!boosterRewardDue() && !state.wordSearchBonus && !state.candyCatchBonus))) dialog.close();
      return true;
    }
    if (!locked && booster) {
      selectBooster(null);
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
  const check = $('check-update');
  const install = $('install-update');
  const status = $('update-status');
  const permission = $('update-permission');
  let readyToInstall = false;

  function renderUpdatePhase(phase, message) {
    const checking = phase === 'CHECKING';
    const downloading = phase === 'DOWNLOADING';
    const verifying = phase === 'VERIFYING';
    const busy = checking || downloading || verifying;
    check.disabled = busy;
    permission.disabled = busy;
    check.setAttribute('aria-busy', String(checking));
    check.textContent = checking ? 'Checking…' : 'Check for Update';
    install.disabled = busy;
    install.setAttribute('aria-busy', String(downloading || verifying));
    install.textContent = downloading ? 'Downloading…' : verifying ? 'Preparing install…'
      : readyToInstall ? 'Install Update' : 'Download & Install';
    status.textContent = message;
  }

  window.carmenUpdateStatus = (automatic, available, ready, phase, message, canInstall) => {
    $('auto-update').checked = automatic;
    readyToInstall = ready;
    install.hidden = !available;
    permission.textContent = canInstall ? 'Install permission' : 'Allow installs';
    permission.setAttribute('aria-label', canInstall ? 'Install permission allowed. Open Android settings.' : 'Allow update installs in Android settings');
    renderUpdatePhase(phase, message);
    $('update-dot').hidden = !available;
    $('settings-button').setAttribute('aria-label', available ? 'Settings, update available' : 'Settings');
  };
  $('auto-update').addEventListener('change', event => window.CarmenUpdates.setAutomatic(event.target.checked));
  permission.addEventListener('click', () => window.CarmenUpdates.managePermission());
  check.addEventListener('click', () => {
    renderUpdatePhase('CHECKING', 'Checking for updates…');
    window.CarmenUpdates.check();
  });
  install.addEventListener('click', () => {
    if (readyToInstall) renderUpdatePhase('VERIFYING', 'Preparing the Android installer…');
    else renderUpdatePhase('DOWNLOADING', 'Downloading the update…');
    window.CarmenUpdates.install();
  });
  window.CarmenUpdates.refresh();
}

renderSoundControls();
feedback.update(save);
delete save.activeRound;
delete save.rounds;
delete save.records;
delete save.ribbons;
const recoveredSupplies = awardStarSupplies();
openLevel(levelIndex);
if (recoveredSupplies && state.status === 'active') {
  note(supplyAmount(recoveredSupplies) + ' earned.', true);
}
