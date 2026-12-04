'use strict';

const byId = id => document.getElementById(id);
const artUrl = image => image;
const host = window.CarmenBonusPreview ?? window.parent.CarmenBonus;
const milestoneStep = 20;
const completionBoosters = 3;
const cleanSolveBoosters = 4;
let level = milestoneStep;
let campaignEnd = Infinity;
let practice = false;
let practiceWordIndex = 0;
let wordRandom = Math.random;
const formatLevel = number => number.toLocaleString('en-US');

function hasNextLevel() {
  return level < campaignEnd;
}

function nextRange() {
  return formatLevel(level + 1) + '–' + formatLevel(Math.min(level + milestoneStep, campaignEnd));
}

const boosters = [
  ['Hammer','art-hammer.webp'],
  ['Shuffle','art-shuffle.webp'],
  ['Sugar Star','art-sugar.webp'],
  ['Candy Paint','art-candy-paint.webp']
];
const wordBoard = byId('word-board');
const wordList = byId('word-list');
const svgNamespace = 'http://www.w3.org/2000/svg';
const metric = byId('metric');
const trailColors = ['#ffc183','#a9e7ff','#ffafd8','#a2f4d0','#d1b5ff','#ffd98a','#ffa7a7','#b6e8a5'];
const trailLayer = document.createElement('div');
trailLayer.className = 'trail-layer';
trailLayer.setAttribute('aria-hidden','true');
const liveTrail = document.createElement('span');
liveTrail.className = 'trail live-trail';
liveTrail.hidden = true;
const progress = byId('progress');
const statusText = byId('status');
const wordFlightLayer = byId('word-flights');
const wordFlights = new Map();
let results;
const coinHost = window.parent.CarmenCoins;

let selections = [];
let finishTimer;

function button(label, className, index) {
  const element = document.createElement('button');
  element.type = 'button';
  element.className = className;
  if (label) element.textContent = label;
  if (index !== undefined) element.dataset.slot = index;
  return element;
}

function showPanel(name) {
  cancelWordFlights();
  for (const id of ['milestone','round','reward']) byId(id).hidden = id !== name;
  window.scrollTo(0,0);
}

function milestone(selected, focus = false) {
  clearTimeout(finishTimer);
  finishTimer = undefined;
  level = selected;
  byId('milestone-title').textContent = 'Level ' + formatLevel(level) + ' complete';
  byId('milestone-description').textContent = hasNextLevel()
    ? 'Earn boosters for Levels ' + nextRange() + '.'
    : 'Play one final puzzle.';
  showPanel('milestone');
  fireworks();
  if (focus) byId('milestone-title').focus({ preventScroll: true });
}

function play(saved) {
  clearTimeout(finishTimer);
  finishTimer = undefined;
  byId('hint').disabled = false;
  byId('restart').disabled = false;
  byId('round-skip').disabled = false;
  wordBoard.classList.remove('completed');
  byId('round-help').textContent = 'Drag across a word or tap both ends.';
  statusText.textContent = '';
  statusText.classList.remove('found-word');
  showPanel('round');
  resetWords(saved);
  saveRound();
  byId('round-title').focus({ preventScroll: true });
}

// Word search
const letters = 9;
const wordCount = 8;
const banks = [
  // Candy and chocolate
  'CANDY BONBON TAFFY TOFFEE FUDGE CARAMEL CHEW NOUGAT TRUFFLE PRALINE BRITTLE GUMDROP LICORICE LOLLIPOP MARZIPAN CHOCOLATE FONDANT GANACHE HONEYCOMB HOREHOUND SPEARMINT MINT SUGARPLUM HALVA DIVINITY',
  // Ingredients and flavors
  'SUGAR DEMERARA HONEY MOLASSES TREACLE AGAVE GLUCOSE DEXTROSE FRUCTOSE MALT COCOA CACAO VANILLA EXTRACT CINNAMON NUTMEG ALLSPICE ANISE CARDAMOM GINGER CLOVE SAFFRON ROSEWATER LAVENDER MATCHA ESPRESSO COFFEE CHAI PECTIN GELATIN TAPIOCA YEAST FLOUR OATS CORNMEAL BUTTER CREAM MILK RICOTTA YOGURT EGG',
  // Fruits and nuts
  'APPLE APRICOT BANANA BLUEBERRY CHERRY COCONUT CRANBERRY CURRANT DATE FIG GRAPE GUAVA KIWI LEMON LIME LYCHEE MANDARIN MANGO MULBERRY NECTARINE ORANGE PAPAYA PEACH PEAR PERSIMMON PINEAPPLE PLUM PRUNE QUINCE RAISIN RASPBERRY RHUBARB TANGERINE CITRON TAMARIND PLANTAIN SULTANA ALMOND CASHEW HAZELNUT MACADAMIA PEANUT PECAN PISTACHIO WALNUT SESAME CHESTNUT',
  // Cakes cookies and pastries
  'CAKE CUPCAKE FRUITCAKE SHORTCAKE BROWNIE BLONDIE COOKIE BISCOTTI MACARON MACAROON WAFER WAFFLE MADELEINE MERINGUE BISCUIT SCONE MUFFIN CROISSANT DANISH TURNOVER STRUDEL ECLAIR CHOUX BAKLAVA CANNOLI POPOVER BRIOCHE BABKA CRUMPET TART TARTLET PIE GALETTE',
  // Desserts and frozen treats
  'PUDDING CUSTARD FLAN MOUSSE TIRAMISU TRIFLE PARFAIT PAVLOVA SOUFFLE COBBLER CRUMBLE CRISP BETTY SUNDAE SHERBET SORBET GELATO MILKSHAKE SMOOTHIE FRAPPE GRANITA MOCHI TANGHULU CHURRO DONUT CRULLER FRITTER BEIGNET CREPE PANCAKE',
  // Cooking and baking actions
  'BAKE BAKED COOK MELT STIR WHISK SIFT MIX KNEAD FOLD BEAT WHIP BLEND POUR SCOOP SPREAD ROLL SLICE CHOP DICE GRATE ZEST PEEL STRAIN DRIZZLE DUST DIP COAT GLAZE FROST ICE PIPE FILL LAYER SWIRL SPRINKLE DECORATE GARNISH TEMPER BOIL SIMMER REDUCE INFUSE STEEP TOAST ROAST FRY CHILL FREEZE THAW SET COOL REST RISE PREHEAT GREASE SHAPE PINCH MEASURE WEIGH SCRAPE UNMOLD CRIMP CUTOUT PROOF CREAMING PIPING',
  // Kitchen tools and bakery terms
  'APRON OVEN TIMER SCALE SPATULA LADLE TONGS SKEWER SIFTER STRAINER SIEVE FUNNEL BOWL MIXER SAUCEPAN PARCHMENT RAMEKIN BAKERY KITCHEN RECIPE BATCH BATTER DOUGH PASTRY CRUST FILO PHYLLO CUP TEASPOON',
  // Toppings fillings and textures
  'SWEET TARTNESS SOUR TANGY CHEWY GOOEY CREAMY CRUNCHY CRISPY FLAKY FLUFFY VELVETY STICKY GLOSSY SILKY CRUMBLY BUTTERY FUDGY TENDER AIRY TOASTED GOLDEN SUGARED CANDIED FROSTING ICING JAM JELLY MARMALADE PRESERVES COMPOTE COULIS SPRINKLES JIMMIES NONPAREIL STREUSEL CRUMB CRUSTY SMOOTH ZINGY',
].map(bank => bank.split(' '));
const wordBank = banks.flatMap((bank,theme)=>bank.map(word=>({word,theme})));
const bankWords = new Set(wordBank.map(({word})=>word));
const recentWordLimit = wordCount*10;
const lengthMix = [[8,9,2],[6,7,3],[3,5,3]];
const bearings = [[0,1],[1,0],[1,1],[0,-1],[-1,0],[-1,-1],[1,-1],[-1,1]];
const alphabet = 'AABCDEEFGHIIJKLMNOPQRSTUVWXYZ';
let wordHistory = [];
let grid = [];
let words = [];
let letterButtons = [];
let wordChips = [];

function shuffle(items) {
  for (let i=items.length-1;i>0;i--) {
    const j=Math.floor(wordRandom()*(i+1));
    [items[i],items[j]]=[items[j],items[i]];
  }
  return items;
}

function chooseWords() {
  const lastUsed = new Map(wordHistory.map((word,index)=>[word,index]));
  const oldest = word => lastUsed.get(word) ?? -1;
  const candidates = shuffle(wordBank.slice()).sort((a,b)=>oldest(a.word)-oldest(b.word));
  const chosen = [];
  const themes = Array(banks.length).fill(0);
  for (const [min,max,quantity] of lengthMix) {
    for (let count=0;count<quantity;count++) {
      const eligible = candidates.filter(({word})=>word.length>=min && word.length<=max &&
        chosen.every(pick=>!word.includes(pick) && !pick.includes(word)));
      const fresh = eligible.filter(({word})=>oldest(word)<wordHistory.length-recentWordLimit || !lastUsed.has(word));
      const mixed = fresh.filter(({theme})=>themes[theme]<2);
      const choices = mixed.length ? mixed : fresh.length ? fresh : eligible;
      const unseen = choices.find(({word})=>!lastUsed.has(word));
      const selected = unseen ?? choices[Math.floor(wordRandom()*Math.min(12,choices.length))];
      chosen.push(selected.word);
      themes[selected.theme]++;
    }
  }
  return chosen.sort((a,b)=>b.length-a.length);
}

function rememberWords(words) {
  const current = new Set(words.filter(word=>bankWords.has(word)));
  wordHistory = wordHistory.filter(word=>!current.has(word)).concat([...current]);
}

function fillUnused(cells) {
  return cells.map(letter=>letter||alphabet[Math.floor(wordRandom()*alphabet.length)]);
}

function hasSinglePath(cells,word) {
  let matches = 0;
  const palindrome = word===Array.from(word).reverse().join('');
  for (const [index,letter] of cells.entries()) {
    if (letter!==word[0]) continue;
    const y = Math.floor(index/letters), x = index%letters;
    for (const [dy,dx] of bearings) {
      if (palindrome && (dy<0 || (dy===0 && dx<0))) continue;
      const endY = y+(word.length-1)*dy, endX = x+(word.length-1)*dx;
      if (endY<0 || endY>=letters || endX<0 || endX>=letters) continue;
      const step = dy*letters+dx;
      let offset = 1;
      while (offset<word.length && cells[index+offset*step]===word[offset]) offset++;
      if (offset===word.length && ++matches>1) return false;
    }
  }
  return matches===1;
}

function freshWordSearch() {
  for (let batch=0;batch<4;batch++) {
    const chosen = chooseWords();
    const puzzle = placeWords(chosen) ?? placeOnTemplate(chosen);
    if (puzzle) return puzzle;
  }
  // A template always supplies a valid route for every word.
  return makeTemplatePuzzle(chooseWords());
}

function placeWords(chosen) {
  const easy = bearings.slice(0,2);
  const straight = bearings.filter(([dy,dx])=>!dy || !dx);
  const diagonal = bearings.filter(([dy,dx])=>dy && dx);
  for (let attempt=0;attempt<24;attempt++) {
    const cells = Array(letters*letters).fill('');
    const entries = [];
    const preferred = [...shuffle(straight.slice()).slice(0,2),...shuffle(diagonal.slice()),...shuffle(easy.slice())];
    for (const [index,word] of chosen.entries()) {
      // The two shortest words are forward reads. The rest vary across all directions.
      const direction = preferred[index];
      const choices = index>=wordCount-2 ? easy : index<2 ? straight : [...diagonal,...straight];
      const directions = [direction,...choices.filter(axis=>axis!==direction)];
      const routes = [];
      for (const [dy,dx] of directions) {
        for (let y=0;y<letters;y++) {
          for (let x=0;x<letters;x++) {
            const endY = y+(word.length-1)*dy, endX = x+(word.length-1)*dx;
            if (endY<0 || endY>=letters || endX<0 || endX>=letters) continue;
            const slots = Array.from(word,(_,i)=>(y+i*dy)*letters+x+i*dx);
            if (slots.every((slot,i)=>!cells[slot] || cells[slot]===word[i]) &&
                slots.filter(slot=>!cells[slot]).length>=word.length-2) routes.push(slots);
          }
        }
        if (routes.length) break;
      }
      if (!routes.length) break;
      const slots=routes[Math.floor(wordRandom()*routes.length)];
      slots.forEach((slot,i)=>{cells[slot]=word[i];});
      entries.push({word,slots});
    }
    if (entries.length!==wordCount) continue;
    const diagonalWords = entries.filter(({slots})=>{
      const step = Math.abs(slots[1]-slots[0]);
      return step===letters-1 || step===letters+1;
    });
    if (diagonalWords.length<2) continue;
    const filled = fillUnused(cells);
    if (chosen.every(word=>hasSinglePath(filled,word))) return {entries,cells:filled};
  }
  return null;
}

function placeOnTemplate(chosen) {
  for (let attempt=0;attempt<24;attempt++) {
    const puzzle = makeTemplatePuzzle(chosen);
    if (chosen.every(word=>hasSinglePath(puzzle.cells,word))) return puzzle;
  }
  return null;
}

function makeTemplatePuzzle(chosen) {
  // These routes fit the maximum length in each slot with no intersections.
  const routes = [[1,9,9],[0,9,9],[8,8,7],[11,10,7],[74,1,7],[65,1,5],[3,1,5],[26,9,5]];
  const transpose = wordRandom()<.5;
  const cells = Array(letters*letters).fill('');
  const entries = chosen.map((word,index)=>{
    const [start,step,capacity] = routes[index];
    const inset = Math.floor(wordRandom()*(capacity-word.length+1));
    const slots = Array.from(word,(_,i)=>{
      const slot = start+(inset+i)*step;
      return transpose ? slot%letters*letters+Math.floor(slot/letters) : slot;
    });
    if (index<wordCount-2 && wordRandom()<.5) slots.reverse();
    slots.forEach((slot,i)=>{cells[slot]=word[i];});
    return {word,slots};
  });
  return {entries,cells:fillUnused(cells)};
}

function renderWordGrid(saved) {
  if (saved) {
    ({words,grid}=saved);
  } else {
    const {entries,cells}=freshWordSearch();
    words=shuffle(entries);
    grid=cells;
  }
  rememberWords(words.map(({word})=>word));
  letterButtons=grid.map((letter,index)=>{
    const control=button('','letter',index);
    const glyph=document.createElement('span');
    glyph.textContent=letter;
    control.append(glyph);
    control.setAttribute('aria-label',letter+', row '+(Math.floor(index/letters)+1)+', column '+(index%letters+1));
    return control;
  });
  wordBoard.replaceChildren(...letterButtons,trailLayer);
  wordChips=words.map(({word},index)=>{
    const item=document.createElement('li');
    item.append(wordLabel(word));
    item.style.setProperty('--ink',trailColors[index]);
    return item;
  });
  wordList.replaceChildren(...wordChips);
}

function wordLabel(word) {
  // Size the glyphs inside a fixed viewport so WebView text scaling cannot widen the chip.
  const label=document.createElementNS(svgNamespace,'svg');
  label.classList.add('word-name');
  label.setAttribute('viewBox','0 0 100 26');
  label.setAttribute('preserveAspectRatio','none');
  label.setAttribute('aria-hidden','true');
  const text=document.createElementNS(svgNamespace,'text');
  text.setAttribute('x','50');
  text.setAttribute('y','19.5');
  text.setAttribute('text-anchor','middle');
  text.setAttribute('font-size','20');
  text.setAttribute('textLength',Math.min(96,word.length*11.4));
  text.setAttribute('lengthAdjust','spacingAndGlyphs');
  text.textContent=word;
  label.append(text);
  return label;
}

let found = new Map();
const wordWallet = coinHost && makeCoinWallet(byId('word-wallet'), {
  open: () => coinHost.openShop(),
  read: () => ({balance:coinHost.balance(), collecting:found.size === wordCount ? 20 : 2 * found.size}),
  motion: () => !quietMotion(), sound: coinHost.chime
});
window.refreshBonusCoins = () => wordWallet?.refresh();
let wordStart = null;
let wordClue = [];
let misses = 0;
let wordHints = 0;

function trace(a, b) {
  const dr = Math.floor(b/letters) - Math.floor(a/letters);
  const dc = b%letters - a%letters;
  if (dr && dc && Math.abs(dr) !== Math.abs(dc)) return [];
  const step = Math.sign(dr)*letters + Math.sign(dc);
  return Array.from({ length: Math.max(Math.abs(dr),Math.abs(dc)) + 1 }, (_,i) => a+i*step);
}

let selectionPath = [];
function paintSelection(path = wordStart === null ? [] : [wordStart]) {
  for (const index of selectionPath) letterButtons[index].classList.remove('trace');
  for (const index of path) letterButtons[index].classList.add('trace');
  selectionPath = path;
  liveTrail.hidden = path.length < 2;
  if (!liveTrail.hidden) positionTrail(liveTrail,path);
}

function paintWords() {
  const marked = new Set([...found.values()].flat());
  letterButtons.forEach((node,index) => {
    node.classList.toggle('found', marked.has(index));
    const hinted = wordClue[0] === index;
    if (node.classList.contains('hinted') !== hinted) {
      node.classList.toggle('hinted', hinted);
      if (hinted) node.setAttribute('aria-description', 'First letter hint');
      else node.removeAttribute('aria-description');
    }
  });
  wordChips.forEach((node,index) => {
    const isFound=found.has(index);
    node.classList.toggle('found',isFound);
    node.setAttribute('aria-label',words[index].word+(isFound?', found':', to find'));
  });
  metric.textContent = found.size + ' / ' + words.length;
  paintSelection();
}

function tileCenter(index) {
  const tile = letterButtons[index];
  return [tile.offsetLeft + tile.offsetWidth / 2, tile.offsetTop + tile.offsetHeight / 2];
}

function positionTrail(trail,path) {
  const [x,y] = tileCenter(path[0]);
  const [endX,endY] = tileCenter(path.at(-1));
  trail.style.left = x + 'px';
  trail.style.top = y + 'px';
  trail.style.width = Math.hypot(endX-x,endY-y) + 'px';
  trail.style.setProperty('--angle',Math.atan2(endY-y,endX-x) + 'rad');
  const tile = letterButtons[0];
  trail.style.setProperty('--trail-size',Math.round(Math.min(tile.offsetWidth,tile.offsetHeight)*.82) + 'px');
}

function drawTrails(newIndex) {
  if (!letterButtons.length || !wordBoard.clientWidth) return;
  const sparks = newIndex === undefined ? [] : [...trailLayer.querySelectorAll('.find-spark')];
  const trails = [...found].map(([index,path])=>{
    const trail = document.createElement('span');
    trail.className = 'trail' + (index === newIndex ? ' fresh' : '');
    positionTrail(trail,path);
    trail.style.setProperty('--ink',trailColors[index]);
    return trail;
  });
  trailLayer.replaceChildren(...trails,liveTrail,...sparks);
  if (newIndex === undefined || quietMotion()) return;
  const [x,y] = tileCenter(found.get(newIndex).at(-1));
  for (let i=0;i<6;i++) {
    const spark = document.createElement('span');
    spark.className = 'find-spark';
    spark.style.left = x + 'px';
    spark.style.top = y + 'px';
    spark.style.setProperty('--ink',trailColors[newIndex]);
    spark.style.setProperty('--dx',Math.cos(i*Math.PI/3)*24 + 'px');
    spark.style.setProperty('--dy',Math.sin(i*Math.PI/3)*24 + 'px');
    spark.addEventListener('animationend',()=>spark.remove(),{once:true});
    trailLayer.append(spark);
  }
}

new ResizeObserver(()=>{
  drawTrails();
  if (selectionPath.length>=2 && wordBoard.clientWidth) positionTrail(liveTrail,selectionPath);
}).observe(wordBoard);

function cancelWordFlights() {
  for (const animations of wordFlights.values()) {
    for (const animation of animations) animation.cancel();
  }
  wordFlights.clear();
  wordFlightLayer.replaceChildren();
}

window.addEventListener('resize',()=>{
  if (!wordFlights.size) return;
  cancelWordFlights();
  paintWords();
});

function flyFoundWord(index,path) {
  const chip = wordChips[index];
  if (quietMotion() || !chip.animate) return;
  const layerBox = wordFlightLayer.getBoundingClientRect();
  const glyphs = chip.querySelector('.word-name text');
  const glyphTransform = glyphs.getScreenCTM();
  const motions = [];
  for (const [position,slot] of path.entries()) {
    const source = letterButtons[slot].firstElementChild.getBoundingClientRect();
    const letter = glyphs.getExtentOfChar(position);
    const destination = new DOMPoint(letter.x+letter.width/2,letter.y+letter.height/2).matrixTransform(glyphTransform);
    const x = source.left+source.width/2;
    const y = source.top+source.height/2;
    const dx = destination.x-x;
    const dy = destination.y-y;
    const arc = Math.max(13,Math.min(37,Math.abs(dy)*.16));
    const side = Math.sign(dx) || (position%2===0 ? 1 : -1);
    const copy = document.createElement('i');
    copy.className = 'flying-word-letter';
    copy.textContent = glyphs.textContent[position];
    copy.style.left = x-layerBox.left+'px';
    copy.style.top = y-layerBox.top+'px';
    copy.style.fontSize = getComputedStyle(letterButtons[slot]).fontSize;
    copy.style.setProperty('--ink',trailColors[index]);
    wordFlightLayer.append(copy);
    const animation = copy.animate([
      { transform:'translate(0,0) scale(.87)',opacity:0 },
      { transform:`translate(${side*arc*.32}px,-${arc*.48}px) scale(1.14)`,opacity:1,offset:.21 },
      { transform:`translate(${dx*.61+side*arc}px,${dy*.48-arc*.55}px) scale(.96)`,opacity:1,offset:.64 },
      { transform:`translate(${dx}px,${dy}px) scale(.62)`,opacity:.85,offset:.91 },
      { transform:`translate(${dx}px,${dy}px) scale(.55)`,opacity:0 }
    ], {duration:435,delay:125+position*18,fill:'both',easing:'ease-in-out'});
    motions.push(animation);
    animation.finished.catch(()=>{}).then(()=>copy.remove());
  }
  wordFlights.set(index,motions);
  Promise.all(motions.map(animation=>animation.finished.catch(()=>{}))).then(()=>{
    if (wordFlights.get(index)!==motions) return;
    wordFlights.delete(index);
    chip.classList.add('found','just-found');
  });
}

function resetWords(saved) {
  renderWordGrid(saved);
  found = new Map(saved?.found);
  wordWallet?.refresh();
  wordStart = null;
  wordClue = saved?.wordClue?.slice(0, 1) ?? [];
  misses = saved?.misses ?? 0;
  wordHints = saved?.wordHints ?? 0;
  byId('rule-finish').textContent = completionBoosters + ' boosters for finishing';
  byId('rule-clean').textContent = cleanSolveBoosters + ' with no hints and up to 2 misses';
  if (practice) {
    byId('practice-puzzle-number').textContent = 'Find all ' + wordCount + ' words';
    byId('practice-options-title').textContent = 'Puzzle ' + formatLevel(practiceWordIndex + 1);
    byId('practice-replay').textContent = practiceWordIndex === 0 ? 'Start from beginning' : 'Replay this puzzle';
    byId('practice-reset').hidden = practiceWordIndex === 0;
  }
  progress.replaceChildren(...words.map((_,index)=>{
    const pip = document.createElement('span');
    if (index<found.size) pip.className = 'filled';
    return pip;
  }));
  trailLayer.replaceChildren(liveTrail);
  paintWords();
  drawTrails();
}

function saveRound() {
  host.saveRound?.({grid,words,found:[...found],wordClue,misses,wordHints,selections},wordHistory);
}

function isCleanSolve() {
  return wordHints === 0 && misses <= 2;
}

function submitWord(a,b) {
  const path = trace(a,b);
  const attempt = path.map(index => grid[index]).join('');
  const reversed = Array.from(attempt).reverse().join('');
  const foundIndex = words.findIndex(({word})=>word===attempt || word===reversed);
  wordStart = null;
  statusText.classList.toggle('found-word', foundIndex>=0 && !found.has(foundIndex));
  if (foundIndex === -1) {
    misses++;
    statusText.textContent = 'Try another line.';
  } else if (found.has(foundIndex)) {
    statusText.textContent = 'Already found.';
  } else {
    const readingPath = attempt===words[foundIndex].word ? path : path.slice().reverse();
    found.set(foundIndex,readingPath);
    if (!practice) wordWallet?.collect([wordChips[foundIndex].getBoundingClientRect()], {fanfare:found.size === wordCount});
    drawTrails(foundIndex);
    flyFoundWord(foundIndex,readingPath);
    progress.children[found.size-1].className = 'filled just-found';
    wordClue = [];
    statusText.textContent = words[foundIndex].word + ' found!';
  }
  paintWords();
  saveRound();
  if (found.size === words.length) {
    completeRound(isCleanSolve());
  }
}

function tapWord(index) {
  if (wordStart === null) {
    wordStart = index;
    paintWords();
  } else if (wordStart === index) {
    wordStart = null;
    paintWords();
  } else submitWord(wordStart,index);
}

function hintWord() {
  const next = words.find((_,index)=>!found.has(index));
  if (!next) return;
  wordHints++;
  wordStart = null;
  wordClue = [next.slots[0]];
  statusText.classList.remove('found-word');
  statusText.textContent = 'Hint: ' + next.word;
  paintWords();
  saveRound();
}

// Project the gesture onto the eight playable directions in cell units.
function snapWordEnd(start,row,column,previous) {
  const originRow = Math.floor(start/letters);
  const originColumn = start%letters;
  const dy = row-originRow;
  const dx = column-originColumn;
  let best = null;
  let previousDirection = null;
  for (const [dr,dc] of bearings) {
    const maxRowSteps = dr<0 ? originRow : dr>0 ? letters-1-originRow : Infinity;
    const maxColumnSteps = dc<0 ? originColumn : dc>0 ? letters-1-originColumn : Infinity;
    const steps = Math.min(maxRowSteps,maxColumnSteps,Math.round((dy*dr+dx*dc)/(dr*dr+dc*dc)));
    if (steps<1) continue;
    const distance = Math.hypot(dy-steps*dr,dx-steps*dc);
    const candidate = {end:start+steps*(dr*letters+dc),dr,dc,distance};
    if (!best || distance<best.distance) best = candidate;
    if (previous?.dr===dr && previous?.dc===dc) {
      const previousSteps = (previous.end-start)/(dr*letters+dc);
      const previousDistance = Math.hypot(dy-previousSteps*dr,dx-previousSteps*dc);
      previousDirection = previousDistance<=distance+.14
        ? {...previous,distance:previousDistance} : candidate;
    }
  }
  // A small directional preference prevents flickering across neighboring lines.
  if (best && previousDirection && previousDirection.distance<=best.distance+.17) best = previousDirection;
  return best && best.distance<=.92 ? best : null;
}

function wireWordBoard() {
  let gesture = null;
  const slot = node => {
    const tile = node?.closest('[data-slot]');
    return tile && wordBoard.contains(tile) ? Number(tile.dataset.slot) : null;
  };

  function boardPosition(event, geometry) {
    return {
      row: (event.clientY-geometry.y)/geometry.stepY,
      column: (event.clientX-geometry.x)/geometry.stepX
    };
  }

  function nearbyWordEnd(start, row, column) {
    // Help only when the finger finishes close to a real word's final letter.
    // This does not change the live trace or reveal possible words during a drag.
    const rowStart = Math.floor(start/letters);
    const columnStart = start%letters;
    if (Math.hypot(row-rowStart,column-columnStart)<1.5) return null;
    let best = null;
    let bestDistance = .62;
    for (const [i,{slots}] of words.entries()) {
      if (found.has(i)) continue;
      const end = slots[0]===start ? slots.at(-1) : slots.at(-1)===start ? slots[0] : null;
      if (end===null) continue;
      const distance = Math.hypot(row-Math.floor(end/letters),column-end%letters);
      if (distance<bestDistance) {
        best = end;
        bestDistance = distance;
      }
    }
    return best;
  }

  wordBoard.addEventListener('pointerdown',event=>{
    if (gesture || finishTimer!==undefined || !event.isPrimary || event.button!==0) return;
    const first = letterButtons[0].getBoundingClientRect();
    const last = letterButtons.at(-1).getBoundingClientRect();
    const geometry = {
      x:first.x+first.width/2,y:first.y+first.height/2,
      stepX:(last.x-first.x+(last.width-first.width)/2)/(letters-1),
      stepY:(last.y-first.y+(last.height-first.height)/2)/(letters-1)
    };
    const {row,column} = boardPosition(event,geometry);
    const start = slot(event.target) ??
      Math.max(0,Math.min(letters-1,Math.round(row)))*letters+Math.max(0,Math.min(letters-1,Math.round(column)));
    gesture = {id:event.pointerId,start,geometry,x:event.clientX,y:event.clientY,dragging:false,aim:null};
    wordBoard.setPointerCapture(event.pointerId);
    paintSelection([start]);
  });

  function updateAim(event) {
    const {geometry} = gesture;
    const slop = Math.min(geometry.stepX,geometry.stepY)*.28;
    gesture.dragging ||= Math.hypot(event.clientX-gesture.x,event.clientY-gesture.y)>slop;
    if (gesture.dragging) {
      const {row,column} = boardPosition(event,geometry);
      gesture.aim = snapWordEnd(gesture.start,row,column,gesture.aim);
    }
  }

  wordBoard.addEventListener('pointermove',event=>{
    if (gesture?.id!==event.pointerId) return;
    const previousEnd = gesture.aim?.end;
    updateAim(event);
    const {start,aim:current} = gesture;
    if (previousEnd!==current?.end) paintSelection(current ? trace(start,current.end) : [start]);
  });

  wordBoard.addEventListener('pointerup',event=>{
    if (gesture?.id!==event.pointerId) return;
    updateAim(event);
    const {start,dragging,aim:current,geometry} = gesture;
    gesture = null;
    if (!dragging) tapWord(start);
    else {
      const {row,column} = boardPosition(event,geometry);
      const end = nearbyWordEnd(start,row,column) ?? current?.end;
      if (end!==undefined) submitWord(start,end);
      else paintWords();
    }
  });

  function cancel(event) {
    if (gesture?.id!==event.pointerId) return;
    gesture = null;
    paintWords();
  }
  wordBoard.addEventListener('pointercancel',cancel);
  wordBoard.addEventListener('lostpointercapture',cancel);
  window.addEventListener('resize',()=>{
    if (!gesture) return;
    const {id} = gesture;
    cancel({pointerId:id});
    if (wordBoard.hasPointerCapture(id)) wordBoard.releasePointerCapture(id);
  });
  wordBoard.addEventListener('click',event=>{
    const index = slot(event.target);
    if (event.detail===0 && !event.pointerType && index!==null && finishTimer===undefined) tapWord(index);
  });
}

wireWordBoard();

function completeRound(clean) {
  byId('hint').disabled = true;
  byId('restart').disabled = true;
  byId('round-skip').disabled = true;
  wordBoard.classList.add('completed');
  statusText.textContent = 'Every word found!';
  finishTimer = setTimeout(() => {
    finishTimer = undefined;
    finish(clean);
  }, quietMotion() ? 130 : 820);
}

function finish(clean) {
  const earned = clean ? cleanSolveBoosters : completionBoosters;
  results = { earned };
  byId('reward-amount').textContent = earned;
  byId('reward-title').textContent = clean ? 'Sweet sweep!' : 'Word search complete!';
  byId('reward-summary').textContent = clean
    ? 'Clean solve! All eight words found.'
    : 'All eight words found.';
  byId('reward-instruction').textContent = 'Choose ' + earned + ' boosters' + (hasNextLevel() ? ' for Levels ' + nextRange() : '') + '.';
  byId('bank').textContent = 'Claim ' + earned + ' boosters';
  showPanel('reward');
  fireworks('reward-fireworks','reward');
  if (!practice) renderReward();
  byId('reward-title').focus({ preventScroll: true });
}

function renderReward() {
  const choices = byId('booster-choices');
  const full = selections.length>=results.earned;
  boosters.forEach(([name],index)=>{
    const control = choices.children[index];
    const picked = selections.filter(item=>item===index).length;
    control.setAttribute('aria-pressed',String(picked>0));
    control.setAttribute('aria-label',name+(picked?', '+picked+' selected':''));
    control.querySelector('.picked-count').hidden = !picked;
    control.querySelector('.picked-count').textContent = picked;
    control.disabled = Boolean(results.claimed || (full&&!picked));
  });
  byId('bank').disabled = !full || Boolean(results.claimed);
  byId('reward-selection').textContent = results.claimed
    ? selections.map(index=>boosters[index][0]).join(' + ') + ' earned.'
    : selections.length + ' of ' + results.earned + ' selected';
}

for (const [index,[name,image]] of boosters.entries()) {
  const control = button('','reward-booster');
  const art = document.createElement('img');
  art.src = artUrl(image);
  art.alt = '';
  const count = document.createElement('span');
  count.className = 'picked-count';
  control.append(art,name,count);
  function choose() {
    if (!results || results.claimed || control.disabled) return;
    if (selections.length<results.earned) selections.push(index);
    else selections.splice(selections.indexOf(index),1);
    renderReward();
    saveRound();
  }
  let touchStart;
  control.addEventListener('pointerdown',event=>{
    if (event.pointerType==='touch') touchStart={id:event.pointerId,x:event.clientX,y:event.clientY};
  });
  control.addEventListener('pointerup',event=>{
    if (event.pointerType!=='touch' || touchStart?.id!==event.pointerId) return;
    const moved = Math.hypot(event.clientX-touchStart.x,event.clientY-touchStart.y);
    touchStart = null;
    if (moved<9) choose();
  });
  control.addEventListener('pointercancel',()=>{ touchStart=null; });
  control.addEventListener('click',event=>{
    if (event.pointerType!=='touch' && !event.sourceCapabilities?.firesTouchEvents) choose();
  });
  byId('booster-choices').append(control);
}

function quietMotion() {
  return document.documentElement.hasAttribute('data-quiet-motion') ||
    matchMedia('(prefers-reduced-motion: reduce)').matches;
}

let fireFrame;
function fireworks(canvasId = 'fireworks',panelId = 'milestone') {
  cancelAnimationFrame(fireFrame);
  const canvas = byId(canvasId);
  const scene = canvas.getBoundingClientRect();
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const scale = Math.min(devicePixelRatio,2);
  canvas.width = scene.width*scale;
  canvas.height = scene.height*scale;
  ctx.scale(scale,scale);
  const reduced = quietMotion();
  const colors = ['#ffd788','#ff78aa','#b69cff','#7ff0d1','#a0e1ff'];
  const bursts = [
    [.18,.34,0,0],[.81,.27,.24,2],[.37,.22,.55,1],
    [.72,.53,.79,3],[.20,.66,1.03,4],[.86,.58,1.23,0]
  ];
  const sparks = bursts.flatMap(([x,y,wait,color],index)=>
    Array.from({length:26},(_,i)=>({
      x:x*scene.width,y:y*scene.height,wait,angle:i/26*Math.PI*2+index*.21,
      travel:(31+((i*17)%54))*Math.min(scene.width/350,1.35),
      color:i%5===0 ? '#fff5d7' : colors[color],
      life:1+(i%4)*.1
    }))
  );
  const started = performance.now();
  function draw(now) {
    ctx.clearRect(0,0,scene.width,scene.height);
    const elapsed=(now-started)/1000;
    for(const spark of sparks) {
      const t=reduced ? .57 : (elapsed-spark.wait)/spark.life;
      if(t<0||t>1)continue;
      const radius=(1-(1-t)**2)*spark.travel;
      const dx=Math.cos(spark.angle),dy=Math.sin(spark.angle);
      const x=spark.x+dx*radius,y=spark.y+dy*radius+20*t*t;
      ctx.globalAlpha=(1-t)**1.3*(.65+(spark.travel%8)*.06);
      ctx.strokeStyle=spark.color;
      ctx.lineWidth=1.6+spark.travel%2;
      ctx.beginPath();
      ctx.moveTo(x-dx*(4+8*t),y-dy*(4+8*t));
      ctx.lineTo(x,y);
      ctx.stroke();
      ctx.globalAlpha=Math.min(1,ctx.globalAlpha*1.7);
      ctx.fillStyle='#fff2cc';
      ctx.fillRect(x-1,y-1,2,2);
    }
    ctx.globalAlpha=1;
    if(!reduced && elapsed<2.58 && !byId(panelId).hidden) fireFrame=requestAnimationFrame(draw);
  }
  fireFrame=requestAnimationFrame(draw);
}

function openMilestone({number,totalLevels,round,quiet = false,history = [],practice: isPractice = false, wordIndex = 0}) {
  campaignEnd = totalLevels ?? Infinity;
  wordHistory = history.filter(word=>bankWords.has(word));
  document.documentElement.toggleAttribute('data-quiet-motion',quiet);
  selections = round?.selections ?? [];
  results = undefined;
  practice = isPractice;
  byId('word-wallet').hidden = practice || !wordWallet;
  byId('word-coin-credit').hidden = practice || !wordWallet;
  if (practice) {
    practiceWordIndex = wordIndex;
    let seed = Math.imul(wordIndex + 1, 0x9e3779b1) ^ 0x6cf282a9;
    wordRandom = () => ((seed = Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
    for (const id of ['reward-amount-line','reward-instruction','booster-choices','campaign-reward-footer']) byId(id).hidden = true;
    byId('round-skip').hidden = true;
    byId('practice-finish').hidden = false;
    document.documentElement.setAttribute('data-practice','');
    byId('campaign-rules').setAttribute('aria-hidden','true');
    byId('practice-puzzle-number').hidden = false;
    byId('reward-practice-gear').hidden = false;
    byId('restart').setAttribute('aria-label','Practice options');
    play();
    return;
  }
  milestone(number,true);
  if (round) {
    play(round);
    if (found.size===words.length) {
      finish(isCleanSolve());
    }
  }
}

byId('start').addEventListener('click',()=>play());
byId('skip').addEventListener('click',()=>host.complete(null));
const practiceExit = byId('practice-exit-dialog');
const practiceOptions = byId('practice-options-dialog');
const practiceHost = window.parent.CarmenBonusPractice;
byId('round-skip').addEventListener('click',()=>host.complete(null));
byId('reward-practice-gear').addEventListener('click',()=>practiceOptions.showModal());
byId('practice-reset').addEventListener('click',()=>practiceHost.reset());
byId('practice-next').addEventListener('click',()=>practiceHost.next());
byId('practice-exit').addEventListener('click',()=>{
  practiceOptions.close();
  practiceExit.showModal();
});
byId('practice-confirm-exit').addEventListener('click',()=>practiceHost.exit());
window.bonusPracticeBack = () => {
  if (practiceOptions.open) practiceOptions.close();
  else if (practiceExit.open) practiceExit.close();
  else if (!byId('round').hidden) practiceExit.showModal();
  else return false;
  return true;
};
byId('practice-replay').addEventListener('click',()=>{
  practiceOptions.close();
  play({grid,words});
});
byId('restart').addEventListener('click',()=>practice ? practiceOptions.showModal() : play());
bindBonusMute(byId('sound'));
byId('hint').addEventListener('click',hintWord);
byId('bank').addEventListener('click',()=>{
  if (!results || results.claimed || selections.length!==results.earned) return;
  results.claimed = true;
  if (host.complete(selections.slice()) === false) byId('reward-selection').textContent = 'Rewards couldn’t be saved. Try claiming again.';
});
if (host) openMilestone(host.getRound());
