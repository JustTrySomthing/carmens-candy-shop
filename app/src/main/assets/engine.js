(function (root) {
  'use strict';

  const size = 7;
  const count = size * size;
  const colors = ['berry', 'lemon', 'mint', 'violet', 'orange', 'blue'];
  const levels = [
    {
      name: 'Market Morning', moves: 18, goal: { berry: 14, mint: 12 }, colors: 5,
      opening: [[15, 'berry'], [16, 'berry'], [22, 'berry'], [23, 'berry'], [24, 'berry'],
        [8, 'lemon'], [9, 'mint'], [14, 'violet'], [17, 'mint'], [21, 'lemon'], [25, 'orange'], [29, 'mint'], [30, 'orange'], [31, 'violet']],
      lesson: 'Match 5 to make a Soda Rocket.'
    },
    {
      name: 'Lemon Lane', moves: 21, goal: { lemon: 23, violet: 16 }, colors: 5,
      opening: [[21, 'lemon'], [22, 'violet'], [23, 'lemon'], [24, 'lemon', 'row'], [25, 'violet'], [26, 'lemon']],
      lesson: 'Tap the rocket to clear its row.'
    },
    {
      name: 'Mint Terrace', moves: 19, goal: { mint: 21, frost: 9 }, colors: 5,
      frost: [16, 17, 18, 23, 24, 25, 30, 31, 32],
      opening: [[16, 'mint'], [17, 'mint'], [23, 'mint'], [24, 'mint']],
      lesson: 'Clear the mint candies on ice.'
    },
    {
      name: 'Taffy Corner', moves: 24, goal: { blue: 20, orange: 18 }, colors: 6,
      opening: [[16, 'blue'], [17, 'orange'], [18, 'blue'], [23, 'orange'], [24, 'orange', 'burst'], [25, 'blue'], [31, 'orange']],
      lesson: 'Tap the bomb to clear nearby candy.'
    },
    {
      name: 'Sugar Glass', moves: 24, goal: { frost: 15, berry: 20 }, colors: 6,
      frost: [3, 9, 10, 11, 16, 17, 18, 23, 24, 25, 30, 31], glaze: [10, 17, 24],
      opening: [[10, 'berry'], [17, 'berry'], [24, 'berry'], [31, 'berry'], [38, 'berry', 'column']],
      lesson: 'Thick ice takes 2 hits. Use the rocket.'
    },
    {
      name: 'Lollipop Lookout', moves: 27, goal: { violet: 19, mint: 19, lemon: 16 }, colors: 6,
      opening: [[9, 'violet'], [16, 'violet'], [24, 'violet', 'rainbow'], [34, 'violet'], [41, 'violet']],
      lesson: 'Tap the drop to collect its color.'
    },
    {
      name: 'Frosted Steps', moves: 24, goal: { frost: 20, blue: 20 }, colors: 6,
      frost: [0, 1, 5, 6, 7, 8, 12, 13, 15, 17, 19, 22, 23, 25, 26, 31, 37, 39, 45, 46],
      opening: [[17, 'blue'], [23, 'blue', 'row'], [24, 'blue', 'burst'], [25, 'blue'], [31, 'blue']],
      lesson: 'Tap either special to combine them.'
    },
    {
      name: 'The Bonbon Ball', moves: 29, goal: { frost: 21, berry: 21, orange: 21 }, colors: 6,
      frost: [2, 3, 4, 8, 9, 10, 11, 12, 15, 19, 22, 24, 26, 29, 33, 37, 38, 39, 44, 45, 46],
      opening: [[8, 'berry'], [9, 'berry', 'burst'], [10, 'berry'], [33, 'orange'], [38, 'orange', 'column'], [39, 'orange'], [42, 'berry', 'bounce']],
      lesson: 'Tap the Bonbon for four bounces.'
    }
  ];

  const openingOrderIncrease = [3, 1, 3, 1, 3, 1];
  levels.forEach((level, index) => {
    level.mode = 'pop';
    const extra = openingOrderIncrease[index];
    if (!extra) return;
    level.legacyGoal = level.goal;
    level.goal = Object.fromEntries(Object.entries(level.legacyGoal).map(([color, amount]) =>
      [color, color === 'frost' ? amount : amount + extra]));
  });

  const chapters = [
    { name: 'The Market', theme: 'market', story: 'Open the first stall and make a name for your sweets.' },
    { name: 'Peppermint Pier', theme: 'pier', story: 'Fill orders for the boardwalk with candy rockets and bonbon bombs.' },
    { name: 'Starlight Square', theme: 'square', story: 'Supply the night festival and win the confectioners’ showcase.' }
  ];
  function mergeOrderGoal(goal, merge) {
    if (!merge || !merge.removed.some(color => Object.hasOwn(goal, color))) return goal;
    const result = { ...goal };
    const remaining = merge.removed.reduce((total, color) => total + (result[color] ?? 0), 0);
    for (const color of merge.removed) delete result[color];
    merge.recipients.forEach((color, index) => {
      result[color] += Math.floor((remaining + merge.recipients.length - 1 - index) / merge.recipients.length);
    });
    return result;
  }

  function districtLevel(name, moves, goal, colors, design = '') {
    const frost = [], glaze = [];
    design.replace(/\s/g, '').split('').forEach((tile, i) => {
      if (tile === 'f' || tile === 'g') frost.push(i);
      if (tile === 'g') glaze.push(i);
    });
    if (frost.length) goal = { ...goal, frost: frost.length + glaze.length };
    const level = { name, moves, goal, colors, mode: 'pop', frost, glaze };
    const candyTargets = Object.keys(goal).filter(color => color !== 'frost');
    if (Object.keys(goal).length > 3) {
      // Keep the obstacle target and transfer the smallest candy quota evenly.
      const removed = candyTargets.slice().sort((a, b) => goal[a] - goal[b]).slice(0, Object.keys(goal).length - 3);
      level.orderMerge = { removed, recipients: candyTargets.filter(color => !removed.includes(color)) };
      level.goal = mergeOrderGoal(goal, level.orderMerge);
    }
    return level;
  }
  levels.push(
    districtLevel('Boardwalk Opening', 13, { mint: 20, berry: 17 }, 4),
    districtLevel('Saltwater Sweets', 23, { lemon: 22 }, 5, '.ff.ff. ....... ....... ..fff.. ....... ....... .ff.ff.'),
    districtLevel('The Citrus Cart', 26, { orange: 21, blue: 18 }, 6),
    districtLevel('The Glass Buoy', 20, { violet: 18 }, 5, '...f... ..fff.. .ffgff. .fgggf. .ffgff. ..fff.. ...f...'),
    districtLevel('Sundae Sails', 23, { lemon: 20, mint: 20 }, 5, '.f...f. .f...f. .ff.ff. .ff.ff. .ff.ff. .fffff. .......'),
    districtLevel('Marshmallow Marina', 25, { mint: 20, berry: 22, orange: 16 }, 5),
    districtLevel('Jelly Tide', 33, { blue: 20 }, 6, '....... .f...f. ..f.f.. ...g... ..f.f.. .f...f. ffffffg'),
    districtLevel('Firework Float', 27, { berry: 24, mint: 20 }, 5, '..f.f.. .f...f. f..g..f f.ggg.f f..g..f .f...f. ..f.f..'),
    districtLevel('Lantern Lighting', 29, { lemon: 21, violet: 21 }, 6),
    districtLevel('Sugar Moon', 23, { orange: 25, mint: 22 }, 5),
    districtLevel('Midnight Macarons', 32, { berry: 21, violet: 18 }, 6, '...f... ..fgf.. .fgfgf. fgfgfgf .fgfgf. ..fgf.. ...f...'),
    districtLevel('The Caramel Clock', 26, { lemon: 26, orange: 20 }, 5, '..fff.. .f...f. f..g..f f..g..f f...g.f .f...f. ..fff..'),
    districtLevel('Nougat Nocturne', 31, { violet: 21, blue: 21, mint: 19 }, 6),
    districtLevel('Star Lanterns', 31, { lemon: 23, berry: 17 }, 5, 'g..f..g .f...f. ..f.f.. f..g..f ..f.f.. .f...f. g..f..g'),
    districtLevel('Festival Tasting', 35, { orange: 20, berry: 18 }, 6, '.f.g.f. f.....f .f.f.f. g.fgf.g .f.f.f. f.....f .f.g.f.'),
    districtLevel('The Grand Showcase', 33, { violet: 22, orange: 20 }, 5, 'g..f..g .ff.ff. .f...f. f..g..f .f...f. .ff.ff. g..f..g')
  );
  levels[11].opening = [[45, 'violet', 'atomic']];
  levels[11].lesson = 'Tap the Jawbreaker to blast upward.';

  chapters.forEach((chapter, index) => {
    chapter.start = index * 8;
    chapter.end = chapter.start + 8;
  });

  const additionalDistricts = typeof module !== 'undefined' && module.exports
    ? [...require('./campaign.js'), ...require('./campaign-expansion.js')]
    : [...root.BonbonDistricts, ...root.BonbonExpansion];
  for (const [name, theme, story, stops] of additionalDistricts) {
    const start = levels.length;
    for (const [shortName, moves, goal, palette, design, opening] of stops) {
      const level = districtLevel(name + ' · ' + shortName, moves, goal, palette, design);
      // Keep more breathing room on low-budget orders and boards with heavy icing.
      if (moves <= 20) level.moves -= 1;
      else if (level.goal.frost >= 20) level.moves -= moves >= 36 ? 3 : 2;
      else level.moves -= moves >= 28 ? 4 : 3;
      level.shortName = shortName;
      if (opening.length) level.opening = opening;
      levels.push(level);
    }
    chapters.push({ name, theme, story, start, end: levels.length });
  }

  function chapterIndexAt(index) {
    return chapters.findIndex(chapter => index >= chapter.start && index < chapter.end);
  }

  function randomPiece(palette, random) {
    return { color: colors[Math.floor(random() * palette)], special: null };
  }

  function groupedPiece(palette, random, neighbors, chance) {
    const plain = neighbors.filter(piece => piece && !piece.special);
    if (plain.length && random() < chance) {
      return { color: plain[Math.floor(random() * plain.length)].color, special: null };
    }
    return randomPiece(palette, random);
  }

  function adjacent(a, b, gridSize = size) {
    return a >= 0 && b >= 0 && a < gridSize ** 2 && b < gridSize ** 2 &&
      Math.abs(Math.floor(a / gridSize) - Math.floor(b / gridSize)) + Math.abs(a % gridSize - b % gridSize) === 1;
  }

  function swap(board, a, b) {
    [board[a], board[b]] = [board[b], board[a]];
  }

  function runs(board) {
    const found = [];
    for (const [axis, step] of [['row', 1], ['column', size]]) {
      for (let line = 0; line < size; line++) {
        const first = axis === 'row' ? line * size : line;
        let start = 0;
        while (start < size) {
          const tile = board[first + start * step];
          let end = start + 1;
          if (tile && tile.special !== 'rainbow') {
            while (end < size) {
              const next = board[first + end * step];
              if (!next || next.special === 'rainbow' || next.color !== tile.color) break;
              end++;
            }
            if (end - start >= 3) {
              const cells = Array.from({ length: end - start }, (_, i) => first + (start + i) * step);
              found.push({ axis, cells });
            }
          }
          start = end;
        }
      }
    }
    return found;
  }

  function isSpecialSwap(a, b) {
    return a.special === 'rainbow' || b.special === 'rainbow' || Boolean(a.special && b.special);
  }

  function groupAt(board, at, gridSize = size) {
    const piece = board[at];
    const group = new Set([at]);
    for (const i of group) {
      for (const next of [i - gridSize, i - 1, i + 1, i + gridSize]) {
        if (adjacent(i, next, gridSize) && board[next] && !board[next].special && board[next].color === piece.color) {
          group.add(next);
        }
      }
    }
    return group;
  }

  function cascadeLimits(levelIndex) {
    if (levelIndex < 4) return { waves: 1, tiles: 5 };
    if (levelIndex < 8) return { waves: 2, tiles: 6 };
    return { waves: 3, tiles: 7 };
  }

  function cascadePlan(before, board, drops, maxTiles = 7) {
    const origins = new Map(before.map((piece, index) => [piece, index]));
    for (const index of drops.keys()) {
      const piece = board[index];
      const origin = origins.get(piece);
      if (piece.special || origin === undefined) continue;
      // A group that falls together keeps its old links. Look for a candy that lands among two new neighbors.
      const joined = [index - size, index - 1, index + 1, index + size].filter(next => {
        if (!adjacent(index, next)) return false;
        const neighbor = board[next];
        const previous = origins.get(neighbor);
        return previous !== undefined && !neighbor.special && neighbor.color === piece.color && !adjacent(origin, previous);
      });
      if (joined.length < 2) continue;
      // Clear around the landing candy so other groups stay available for the next tap.
      const cells = new Set([index, ...joined.slice(0, 2)]);
      for (const member of groupAt(board, index)) {
        if (cells.size === maxTiles) break;
        cells.add(member);
      }
      return { cells, creations: new Map() };
    }
    return null;
  }

  function popPlan(board, at) {
    const piece = board[at];
    if (!piece) return null;
    if (piece.special) {
      const other = [at - size, at - 1, at + 1, at + size].find(i => adjacent(at, i) && board[i].special);
      const plan = other === undefined ? { cells: new Set([at]), creations: new Map() } : swapPlan(board, at, other);
      return { ...plan, origin: at };
    }
    return groupPlan(board, at);
  }

  function groupPlan(board, at, gridSize = size) {
    const cells = groupAt(board, at, gridSize);
    if (cells.size < 2) return null;
    const creations = new Map();
    let special = null;
    if (cells.size >= 14) special = 'atomic';
    else if (cells.size >= 12) special = 'bounce';
    else if (cells.size >= 9) special = 'rainbow';
    else if (cells.size >= 7) special = 'burst';
    else if (cells.size >= 5) {
      const width = new Set([...cells].map(i => i % gridSize)).size;
      const height = new Set([...cells].map(i => Math.floor(i / gridSize))).size;
      special = width >= height ? 'row' : 'column';
    }
    if (special) creations.set(at, { color: board[at].color, special });
    return { cells, creations, origin: at };
  }

  function paintColor(board, index) {
    const candy = board[index];
    if (candy.special) return null;
    const colors = new Set();
    for (const i of [index - size, index - 1, index + 1, index + size]) {
      if (adjacent(index, i) && !board[i].special && board[i].color !== candy.color) colors.add(board[i].color);
    }
    const trial = board.slice();
    let best = null;
    let largest = 0;
    for (const color of colors) {
      trial[index] = { color, special: null };
      const count = groupAt(trial, index).size;
      if (count > largest) {
        largest = count;
        best = color;
      }
    }
    return best;
  }

  function hint(board, mode) {
    if (mode === 'pop') {
      let suggestion = null;
      let best = 0;
      for (let i = 0; i < count; i++) {
        const plan = popPlan(board, i);
        if (!plan) continue;
        const special = Boolean(board[i].special);
        const affected = special ? expand(board, plan).size : plan.cells.size;
        if (affected > best) {
          best = affected;
          suggestion = special ? [i] : [...plan.cells];
        }
      }
      return suggestion;
    }
    for (let a = 0; a < count; a++) {
      for (const b of [a + 1, a + size]) {
        if (!adjacent(a, b)) continue;
        if (isSpecialSwap(board[a], board[b])) return [a, b];
        swap(board, a, b);
        const valid = runs(board).length > 0;
        swap(board, a, b);
        if (valid) return [a, b];
      }
    }
    return null;
  }

  function createBoard(palette, random = Math.random, mode, opening = []) {
    let board;
    do {
      board = [];
      for (let i = 0; i < count; i++) {
        if (mode === 'pop') {
          board.push(groupedPiece(palette, random, [i % size ? board[i - 1] : null, board[i - size]], .18));
          continue;
        }
        const forbidden = new Set();
        if (i % size > 1 && board[i - 1].color === board[i - 2].color) forbidden.add(board[i - 1].color);
        if (i >= size * 2 && board[i - size].color === board[i - size * 2].color) forbidden.add(board[i - size].color);
        const available = colors.slice(0, palette).filter(color => !forbidden.has(color));
        board.push({ color: available[Math.floor(random() * available.length)], special: null });
      }
    } while (!hint(board, mode));
    for (const [index, color, special = null] of opening) {
      board[index] = { color, special };
    }
    return board;
  }

  function shuffledBoard(board, palette, random = Math.random, mode) {
    for (let attempt = 0; attempt < 40; attempt++) {
      const shuffled = board.slice();
      for (let i = count - 1; i > 0; i--) swap(shuffled, i, Math.floor(random() * (i + 1)));
      if ((mode === 'pop' || !runs(shuffled).length) && hint(shuffled, mode)) return shuffled;
    }
    return createBoard(palette, random, mode);
  }

  function matchPlan(board, matches, preferred = []) {
    const cells = new Set();
    const groups = [];
    for (const run of matches) {
      run.cells.forEach(cell => cells.add(cell));
      const set = new Set(run.cells);
      const related = groups.filter(group => run.cells.some(cell => group.cells.has(cell)));
      const group = { cells: set, lines: [run] };
      for (const other of related) {
        other.cells.forEach(cell => set.add(cell));
        group.lines.push(...other.lines);
        groups.splice(groups.indexOf(other), 1);
      }
      groups.push(group);
    }

    const creations = new Map();
    for (const group of groups) {
      const longest = group.lines.reduce((a, b) => a.cells.length >= b.cells.length ? a : b);
      const crossing = group.lines.length > 1;
      let candidates;
      let special;
      if (longest.cells.length >= 5) {
        special = 'rainbow';
        candidates = longest.cells;
      } else if (crossing) {
        special = 'burst';
        candidates = [...group.cells].filter(cell => group.lines.filter(line => line.cells.includes(cell)).length > 1);
      } else if (longest.cells.length === 4) {
        special = longest.axis;
        candidates = longest.cells;
      } else {
        continue;
      }
      const choices = [...preferred, candidates[Math.floor(candidates.length / 2)], ...candidates];
      const at = choices.find(cell => group.cells.has(cell) && !board[cell].special);
      if (at !== undefined) creations.set(at, { color: board[at].color, special });
    }
    return { cells, creations };
  }

  function swapPlan(board, a, b) {
    if (!adjacent(a, b)) return null;
    if (isSpecialSwap(board[a], board[b])) {
      const cells = new Set([a, b]);
      const rainbowColors = new Map();
      const beams = [];
      const first = board[a].special;
      const second = board[b].special;
      let combo;
      if ([first, second].some(special => special === 'bounce' || special === 'atomic')) {
        if (first === 'rainbow') rainbowColors.set(a, board[b].color);
        if (second === 'rainbow') rainbowColors.set(b, board[a].color);
        combo = 'Special duet';
      } else if (first === 'rainbow' && second === 'rainbow') {
        board.forEach((_, i) => cells.add(i));
        combo = 'Prism fireworks';
      } else if (first === 'rainbow' || second === 'rainbow') {
        const prism = first === 'rainbow' ? a : b;
        const partner = prism === a ? b : a;
        rainbowColors.set(prism, board[partner].color);
        if (board[partner].special) {
          const effect = board[partner].special;
          board.forEach((tile, i) => {
            if (tile.color === board[partner].color && tile.special !== 'rainbow') {
              addBlast(cells, i, effect);
            }
          });
          combo = 'Color parade';
        }
      } else if (first === 'burst' && second === 'burst') {
        addBlast(cells, a, 'burst', 2);
        addBlast(cells, b, 'burst', 2);
        combo = 'Double bomb';
      } else if (first === 'burst' || second === 'burst') {
        const center = first === 'burst' ? a : b;
        const row = Math.floor(center / size);
        const col = center % size;
        for (let n = -1; n <= 1; n++) {
          if (row + n >= 0 && row + n < size) beams.push(['row', (row + n) * size + col]);
          if (col + n >= 0 && col + n < size) beams.push(['column', row * size + col + n]);
        }
        combo = 'Rocket barrage';
      } else {
        beams.push(['row', b], ['column', b]);
        combo = 'Crossfire';
      }
      for (const [axis, index] of beams) addBlast(cells, index, axis);
      return { cells, creations: new Map(), rainbowColors, combo, beams };
    }
    const matches = runs(board);
    return matches.length ? matchPlan(board, matches, [b, a]) : null;
  }

  function addBlast(cells, i, special, radius = 1, gridSize = size) {
    const row = Math.floor(i / gridSize);
    const col = i % gridSize;
    if (special === 'row' || special === 'column') {
      for (let n = 0; n < gridSize; n++) cells.add(special === 'row' ? row * gridSize + n : n * gridSize + col);
    } else if (special === 'burst') {
      for (let y = Math.max(0, row - radius); y <= Math.min(gridSize - 1, row + radius); y++) {
        for (let x = Math.max(0, col - radius); x <= Math.min(gridSize - 1, col + radius); x++) cells.add(y * gridSize + x);
      }
    }
  }

  function surpriseSpecial(roll) {
    if (roll < .09) return 'atomic';
    if (roll < .22) return 'bounce';
    if (roll < .52) return 'rainbow';
    if (roll < .74) return 'burst';
    return roll < .87 ? 'row' : 'column';
  }

  const atomicRadius = 2.25;
  const atomicCenter = (origin, gridSize = size) => origin >= gridSize ? origin - gridSize : origin;

  function specialRoute(board, origin, special, gridSize = size) {
    if (special === 'atomic') {
      const center = atomicCenter(origin, gridSize);
      const row = Math.floor(center / gridSize);
      const col = center % gridSize;
      return board.flatMap((piece, index) => piece && index !== origin &&
        Math.hypot(index % gridSize - col, Math.floor(index / gridSize) - row) <= atomicRadius ? [index] : []);
    }
    // Seed the route from this board so the preview and the actual bounce agree.
    let seed = origin + 101;
    for (const piece of board) seed = Math.imul(seed ^ (colors.indexOf(piece?.color) + 1), 16777619);
    const remaining = board.flatMap((piece, index) => piece && index !== origin ? [index] : []);
    const route = [];
    let current = origin;
    while (remaining.length && route.length < 4) {
      const col = current % gridSize;
      const side = col < gridSize / 2 ? 1 : -1;
      const across = remaining.filter(index => (index % gridSize - col) * side >= 2);
      const candidates = across.length ? across : remaining;
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      current = candidates[seed % candidates.length];
      route.push(current);
      remaining.splice(remaining.indexOf(current), 1);
    }
    return route;
  }

  function expand(board, { cells, creations, rainbowColors }, gridSize = size) {
    const all = new Set(cells);
    for (const i of all) {
      const tile = board[i];
      if (!tile || creations.has(i)) continue;
      if (tile.special === 'rainbow') {
        const color = rainbowColors?.get(i) || tile.color;
        board.forEach((piece, n) => { if (piece && piece.color === color) all.add(n); });
      } else if (tile.special === 'bounce' || tile.special === 'atomic') {
        for (const hit of specialRoute(board, i, tile.special, gridSize)) all.add(hit);
      } else if (tile.special) {
        addBlast(all, i, tile.special, 1, gridSize);
      }
    }
    return all;
  }

  function refill(board, palette, random = Math.random, bonus = null) {
    const drops = new Map();
    const fresh = [];
    for (let col = 0; col < size; col++) {
      let bottom = size - 1;
      for (let row = size - 1; row >= 0; row--) {
        const piece = board[row * size + col];
        if (!piece) continue;
        board[bottom * size + col] = piece;
        if (bottom > row) drops.set(bottom * size + col, bottom - row);
        bottom--;
      }
      for (let row = bottom; row >= 0; row--) {
        const at = row * size + col;
        const left = col > 0 ? board[at - 1] : null;
        const below = row + 1 < size ? board[at + size] : null;
        board[at] = groupedPiece(palette, random, [left, below], .30);
        if (bonus) fresh.push(at);
        drops.set(at, bottom + 1);
      }
    }
    if (fresh.length) board[fresh[Math.floor(random() * fresh.length)]] = bonus;
    return drops;
  }

  const engine = { size, count, colors, levels, chapters, chapterIndexAt, adjacent, swap, runs, hint, createBoard, shuffledBoard, matchPlan, swapPlan, popPlan, groupPlan, paintColor, expand, refill, cascadeLimits, cascadePlan, specialRoute, surpriseSpecial, atomicCenter, atomicRadius, mergeOrderGoal };
  if (typeof module !== 'undefined' && module.exports) module.exports = engine;
  else root.BonbonEngine = engine;
})(globalThis);
