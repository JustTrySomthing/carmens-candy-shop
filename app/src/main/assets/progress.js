'use strict';

const progressBackup = (() => {
  const format = 'carmens-candy-shop';
  const version = 1;
  const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const number = (value, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(value) && value >= 0 && value <= max;
  const record = (value, check) => isObject(value) && Object.entries(value).every(([key, entry]) => check(key, entry));
  const index = (key, max) => /^(0|[1-9][0-9]*)$/.test(key) && number(Number(key), max);
  const position = (value, max) => number(value, max - 1);
  const tiles = (value, size) => Array.isArray(value) && value.every(tile => position(tile, size)) &&
    new Set(value).size === value.length;

  function pathMatches(path, word, grid) {
    if (!Array.isArray(path) || path.length !== word.length || !path.every(slot => position(slot, 81))) return false;
    const dr = Math.floor(path[1] / 9) - Math.floor(path[0] / 9);
    const dc = path[1] % 9 - path[0] % 9;
    if (Math.max(Math.abs(dr), Math.abs(dc)) !== 1) return false;
    if (!path.every((slot, offset) => Math.floor(slot / 9) === Math.floor(path[0] / 9) + offset * dr &&
        slot % 9 === path[0] % 9 + offset * dc)) return false;
    const letters = path.map(slot => grid[slot]);
    return letters.join('') === word || letters.reverse().join('') === word;
  }

  function bonus(value) {
    if (!isObject(value)) return false;
    if (value.round === undefined) return true;
    const round = value.round;
    if (!isObject(round) || !Array.isArray(round.grid) || round.grid.length !== 81 ||
        !round.grid.every(letter => typeof letter === 'string' && /^[A-Z]$/.test(letter)) ||
        !Array.isArray(round.words) || round.words.length !== 8 ||
        !round.words.every(entry => isObject(entry) && typeof entry.word === 'string' &&
          /^[A-Z]{3,9}$/.test(entry.word) && pathMatches(entry.slots, entry.word, round.grid)) ||
        new Set(round.words.map(entry => entry.word)).size !== round.words.length ||
        !Array.isArray(round.found) || round.found.length > round.words.length ||
        !round.found.every(pair => Array.isArray(pair) && pair.length === 2 && position(pair[0], round.words.length) &&
          pathMatches(pair[1], round.words[pair[0]].word, round.grid)) ||
        new Set(round.found.map(([word]) => word)).size !== round.found.length) return false;
    return tiles(round.wordClue, 81) && round.wordClue.length <= 2 &&
      number(round.misses) && number(round.wordHints) && Array.isArray(round.selections) &&
      round.selections.length <= 4 && round.selections.every(pick => position(pick, 4));
  }

  function read(text, schema) {
    const file = JSON.parse(text);
    if (!isObject(file) || file.format !== format || file.version !== version || !isObject(file.progress)) {
      throw new Error('Unsupported progress file');
    }
    const value = file.progress;
    const { levels, count, colors, boosters } = schema;
    const levelKey = key => index(key, levels.length - 1);
    const stock = entries => record(entries, (key, amount) => boosters.includes(key) && number(amount));
    const catchMilestone = level => level < levels.length && window.CandyCatch.isMilestone(level);
    const catchReward = stock => record(stock, (key, amount) =>
      (key === 'move' && number(amount, window.CandyCatch.limits.movesPerRound)) ||
      (boosters.includes(key) && number(amount, 1))) &&
      Object.values(stock).reduce((total, amount) => total + amount, 0) <= 3;
    const attempt = (key, entry) => {
      if (!levelKey(key) || !isObject(entry)) return false;
      const {goal, orderMerge} = levels[Number(key)];
      return ['active', 'won', 'lost'].includes(entry.status) && number(entry.moves) &&
        (entry.score === undefined || number(entry.score)) &&
        (entry.status !== 'won' || number(entry.stars, 3) && entry.stars > 0) &&
        (entry.seed === undefined || number(entry.seed, 4294967295)) &&
        (entry.groupsUntilSurprise === undefined || number(entry.groupsUntilSurprise, 30)) &&
        tiles(entry.frost, count) && (entry.glaze === undefined || tiles(entry.glaze, count)) &&
        record(entry.goal, (name, remaining) => (Object.hasOwn(goal, name) || orderMerge?.removed.includes(name)) && number(remaining)) &&
        Object.keys(goal).every(name => Object.keys(entry.goal).includes(name)) &&
        Array.isArray(entry.board) && entry.board.length === count &&
        entry.board.every(piece => isObject(piece) && colors.includes(piece.color) && (piece.coin === undefined || typeof piece.coin === 'boolean') &&
          (piece.special == null || ['row', 'column', 'burst', 'rainbow', 'bounce', 'atomic'].includes(piece.special))) &&
        (entry.coinStamped === undefined || typeof entry.coinStamped === 'boolean') &&
        (entry.coinFinds === undefined || number(entry.coinFinds, 10)) &&
        (entry.coinWin === undefined || entry.status === 'won' && number(entry.coinWin, 20)) &&
        (entry.catchMovesUsed === undefined || number(entry.catchMovesUsed, window.CandyCatch.limits.movesPerLevel)) &&
        (entry.candyCatchBonus === undefined || entry.status === 'won' && catchMilestone(Number(key) + 1) &&
          isObject(entry.candyCatchBonus) && (entry.candyCatchBonus.result === undefined || number(entry.candyCatchBonus.result))) &&
        (entry.wordSearchBonus === undefined || entry.status === 'won' && (Number(key) + 1) % 20 === 0 && bonus(entry.wordSearchBonus));
    };
    if (!position(value.current, levels.length) || !number(value.streak, 3) || !number(value.supplies) ||
        (value.rareCandy !== undefined && (!isObject(value.rareCandy) || !number(value.rareCandy.cleared) || !number(value.rareCandy.earned))) ||
        (value.coins !== undefined && !number(value.coins)) ||
        (value.coinClears !== undefined && !record(value.coinClears, (key, clears) => levelKey(key) && number(clears, 120))) ||
        (value.shopMoves !== undefined && !number(value.shopMoves, window.CandyCatch.limits.movesPerLevel)) ||
        !number(value.boosterRewardProgress, 7) || !number(value.boosterPicks) || typeof value.earlyStarChest !== 'boolean' ||
        !record(value.best, (key, stars) => levelKey(key) && number(stars, 3)) ||
        (value.bestScores !== undefined && !record(value.bestScores, (key, score) => levelKey(key) && number(score))) ||
        (value.winMessageHistory !== undefined && !record(value.winMessageHistory, (key, messages) =>
          /^[123]$/.test(key) && Array.isArray(messages) && messages.length <= 9 &&
            messages.every(message => typeof message === 'string' && message.length <= 24))) ||
        !record(value.attempts, attempt) ||
        !stock(value.boosterStock) || !boosters.every(type => number(value.boosterStock[type])) ||
        !record(value.milestoneBoosters, (key, entries) => index(key, levels.length) && Number(key) > 0 && Number(key) % 20 === 0 && stock(entries)) ||
        (value.candyCatchRewards !== undefined && !record(value.candyCatchRewards,
          (key, entries) => index(key, levels.length - 1) && catchMilestone(Number(key)) && catchReward(entries))) ||
        !record(value.collected, (key, claimed) => /^stars:[1-9][0-9]*$/.test(key) && typeof claimed === 'boolean') ||
        !record(value.tutorial, (key, seen) => /^[A-Za-z][A-Za-z0-9]+$/.test(key) && typeof seen === 'boolean') ||
        !Array.isArray(value.wordSearchHistory) || value.wordSearchHistory.length > 312 ||
        !value.wordSearchHistory.every(word => typeof word === 'string' && /^[A-Z]{3,9}$/.test(word))) {
      throw new Error('Invalid or newer progress data');
    }
    return value;
  }

  return { read, pack: progress => JSON.stringify({ format, version, progress }) };
})();
