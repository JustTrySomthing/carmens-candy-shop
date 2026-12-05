'use strict';

(() => {
  const dialog = $('tutorial-dialog');
  const shell = $('tutorial-board-shell');
  const board = $('tutorial-board');
  const effects = $('tutorial-effects');
  const next = $('tutorial-next');
  const feedbackLine = $('tutorial-feedback');
  const boosters = $('tutorial-boosters');
  const references = $('booster-guide').cloneNode(true);
  references.removeAttribute('id');
  boosters.append(references);
  const gridSize = 4;
  const colors = { B: 'berry', L: 'lemon', M: 'mint', V: 'violet' };
  const lessons = [
    {
      title: 'Tap matching candies',
      instruction: 'Tap one of the glowing mint candies. Matching candies that share an edge clear as a group.',
      rows: ['BLVB', 'LMMV', 'VLMV', 'BLBV'],
      target: 5,
      success: 'You cleared three mint candies with one tap.'
    },
    {
      title: 'Make a Soda Rocket',
      instruction: 'Tap a berry candy with a bottle outline. A group of five or six makes a Soda Rocket.',
      rows: ['MLVL', 'BBBV', 'LBBM', 'VMVL'],
      target: 4,
      success: 'Soda Rocket made!'
    },
    {
      title: 'Launch a Soda Rocket',
      instruction: 'Tap the Soda Rocket to clear every candy in its row.',
      rows: ['MLVL', 'LBVM', 'VMLB', 'BLMV'],
      target: 6, special: 'row',
      success: 'You cleared a whole row. A vertical rocket clears a column.'
    },
    {
      title: 'Make a Bonbon Bomb',
      instruction: 'Tap a berry candy with a bomb outline. A group of seven or eight makes a Bonbon Bomb.',
      rows: ['MLVL', 'BBBV', 'LBBM', 'BBVL'],
      target: 5,
      success: 'Bonbon Bomb made!'
    },
    {
      title: 'Burst a Bonbon Bomb',
      instruction: 'Tap the bomb to clear the 3 × 3 area around it.',
      rows: ['MLVL', 'LBVM', 'VMLB', 'BLMV'],
      target: 5, special: 'burst',
      success: 'You cleared the bomb and the eight tiles around it.'
    },
    {
      title: 'Make a Rainbow Drop',
      instruction: 'Tap a berry candy with a round outline. A group of nine to eleven makes a Rainbow Drop.',
      rows: ['BBBL', 'BBBV', 'BBBM', 'LBBL'],
      target: 5,
      success: 'Rainbow Drop made!'
    },
    {
      title: 'Use a Rainbow Drop',
      instruction: 'Tap the Rainbow Drop to clear every berry candy. The pink badge shows which color it will clear.',
      rows: ['BLVB', 'LMBV', 'VLMB', 'BLBV'],
      target: 6, special: 'rainbow',
      success: 'You cleared every berry candy on the board.'
    },
    {
      title: 'Bounce a Bouncing Bonbon',
      instruction: 'Earn one by clearing regular candies over several moves, or pop a group of 12 or 13. Tap it to bounce.',
      rows: ['MLVL', 'LBVM', 'VMLB', 'BLMV'],
      target: 9, special: 'bounce',
      success: 'Six bounces cleared six candies.'
    },
    {
      title: 'Launch an Atomic Jawbreaker',
      instruction: 'Keep clearing regular candies to earn one, or pop a group of 14 or more. Tap it to launch a circular blast.',
      rows: ['MLVL', 'LBVM', 'VMLB', 'BLMV'],
      target: 14, special: 'atomic',
      success: 'The shockwave cleared nearby candies as it spread outward.'
    },
    {
      title: 'Meet the Boosters',
      instruction: 'Watch the Progress bar as you fill your order. Tap the pink cookie below the board to add a move. A win reveals your stars and any coins earned.'
    }
  ];
  let step = 0;

  function renderLesson() {
    feedback.clearBoardEffects(effects);
    const lesson = lessons[step];
    $('tutorial-progress').textContent = 'Lesson ' + (step + 1) + ' of ' + lessons.length;
    $('tutorial-lesson-title').textContent = lesson.title;
    $('tutorial-instruction').textContent = lesson.instruction;
    feedbackLine.textContent = '';
    const isReference = !lesson.rows;
    shell.hidden = isReference;
    boosters.hidden = !isReference;
    feedbackLine.hidden = isReference;
    next.hidden = !isReference;
    next.textContent = isReference ? 'Finish tutorial' : 'Next lesson';
    if (isReference) {
      board.replaceChildren();
      return;
    }
    const pieces = Array.from(lesson.rows.join(''), (code, index) => ({
      color: colors[code], special: index === lesson.target ? lesson.special : undefined
    }));
    const preview = !lesson.special && engine.groupPlan(pieces, lesson.target, gridSize);
    const targets = preview ? preview.cells : new Set([lesson.target]);
    const reward = preview ? preview.creations.get(lesson.target)?.special : null;
    const tiles = pieces.map((piece, index) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'practice-tile';
      const marked = targets.has(index);
      const name = specials[piece.special] || labels[piece.color];
      const position = ', row ' + (Math.floor(index / gridSize) + 1) + ', column ' + (index % gridSize + 1);
      tile.setAttribute('aria-label', name + position + (marked ? ', highlighted' : ''));
      tile.classList.toggle('practice-target', marked);
      if (marked && reward) tile.dataset.creates = reward;
      tile.append(candy(piece));
      tile.addEventListener('click', () => {
        if (marked) playLesson(lesson, pieces, tiles, index);
        else feedbackLine.textContent = 'Try one of the glowing tiles.';
      });
      return tile;
    });
    board.replaceChildren(...tiles);
  }

  async function playLesson(lesson, pieces, tiles, index) {
    const plan = lesson.special
      ? { cells: new Set([index]), creations: new Map(), origin: index }
      : engine.groupPlan(pieces, index, gridSize);
    const cleared = engine.expand(pieces, plan, gridSize);
    const sound = activationSounds[lesson.special] || (plan.creations.size ? 'made' : '');
    feedback.unlock();
    feedback.clearSound(sound);
    feedback.haptic(sound || 'match');
    const hits = feedback.clearEffects(cleared, pieces, tiles, {
      layer: effects, origin: index, creations: plan.creations,
      power: Boolean(lesson.special), rocket: sound === 'rocket'
    });
    for (const tile of tiles) {
      tile.disabled = true;
      tile.classList.remove('practice-target');
      delete tile.dataset.creates;
    }
    await feedback.popTiles(cleared, tiles, hits);
    if (!dialog.open || !board.contains(tiles[index])) return;
    for (const position of cleared) {
      const tile = tiles[position];
      const made = plan.creations.get(position);
      tile.replaceChildren(...(made ? [candy(made)] : []));
      tile.classList.remove('pop', 'bounce-impact');
      if (made) playSpecialArrival(tile.firstElementChild);
      tile.setAttribute('aria-label', made ? specials[made.special] + ' made' : 'Cleared tile');
    }
    feedbackLine.textContent = lesson.success;
    next.hidden = false;
    next.focus({ preventScroll: true });
  }

  function openTutorial() {
    step = 0;
    renderLesson();
    dialog.showModal();
  }

  $('play-tutorial').addEventListener('click', () => {
    $('settings-dialog').close();
    openTutorial();
  });
  $('welcome-tutorial').addEventListener('click', openTutorial);
  dialog.addEventListener('close', () => {
    if (!dialog.open) feedback.clearBoardEffects(effects);
  });
  next.addEventListener('click', () => {
    if (step === lessons.length - 1) dialog.close();
    else {
      step++;
      renderLesson();
      (board.querySelector('button') || next).focus({ preventScroll: true });
    }
  });
})();
