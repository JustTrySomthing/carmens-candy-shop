'use strict';

(() => {
  const dialog = byTutorialId('tutorial-dialog');
  const board = byTutorialId('tutorial-board');
  const next = byTutorialId('tutorial-next');
  const feedbackLine = byTutorialId('tutorial-feedback');
  const names = { berry: 'Berry candy', lemon: 'Lemon candy', mint: 'Mint candy', violet: 'Grape candy' };
  const lessons = [
    {
      title: 'Tap matching candies',
      instruction: 'Tap one of the glowing mint candies. Matching candies that share an edge clear as a group.',
      rows: ['BLVB', 'LMMV', 'VLMV', 'BLBV'],
      targets: [5, 6, 10], cleared: [5, 6, 10],
      success: 'You cleared three mint candies with one tap.'
    },
    {
      title: 'Make a Soda Rocket',
      instruction: 'Tap one of the five glowing berry candies. A group of five or six makes a Soda Rocket.',
      rows: ['MLVL', 'BBBV', 'LBBM', 'VMVL'],
      targets: [4, 5, 6, 9, 10], cleared: [4, 5, 6, 9, 10],
      success: 'Soda Rocket made!'
    },
    {
      title: 'Launch a special',
      instruction: 'Tap the Soda Rocket to clear every candy in its row.',
      rows: ['MLVL', 'LBVM', 'VMLB', 'BLMV'],
      rocket: 6, targets: [6], cleared: [4, 5, 6, 7],
      success: 'You cleared a whole row. You’re ready to play!'
    }
  ];
  const colors = { B: 'berry', L: 'lemon', M: 'mint', V: 'violet' };
  let step = 0;

  function byTutorialId(id) { return document.getElementById(id); }

  function renderLesson() {
    const lesson = lessons[step];
    byTutorialId('tutorial-progress').textContent = 'Lesson ' + (step + 1) + ' of ' + lessons.length;
    byTutorialId('tutorial-lesson-title').textContent = lesson.title;
    byTutorialId('tutorial-instruction').textContent = lesson.instruction;
    feedbackLine.textContent = '';
    next.hidden = true;
    next.textContent = step === lessons.length - 1 ? 'Finish tutorial' : 'Next lesson';
    board.replaceChildren(...Array.from(lesson.rows.join(''), (code, index) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'practice-tile';
      const piece = document.createElement('span');
      const rocket = lesson.rocket === index;
      piece.className = 'candy ' + colors[code] + (rocket ? ' special-row' : '');
      piece.setAttribute('aria-hidden', 'true');
      tile.setAttribute('aria-label', (rocket ? 'Soda Rocket' : names[colors[code]]) +
        ', row ' + (Math.floor(index / 4) + 1) + ', column ' + (index % 4 + 1));
      tile.classList.toggle('practice-target', lesson.targets.includes(index));
      if (lesson.targets.includes(index)) tile.setAttribute('aria-label', tile.getAttribute('aria-label') + ', highlighted');
      tile.append(piece);
      tile.addEventListener('click', () => {
        if (!lesson.targets.includes(index)) {
          feedbackLine.textContent = 'Try one of the glowing tiles.';
          return;
        }
        for (const [position, cell] of Array.from(board.children).entries()) {
          cell.disabled = true;
          cell.classList.remove('practice-target');
          if (!lesson.cleared.includes(position) || (step === 1 && position === index)) continue;
          cell.classList.add('practice-cleared');
          cell.setAttribute('aria-label', 'Cleared tile');
          const candy = cell.firstElementChild;
          if (!feedback.motion()) candy.remove();
          else feedback.animate(candy, [
            { scale: 1, opacity: 1 },
            { scale: 1.18, opacity: 1, offset: .35 },
            { scale: .25, opacity: 0 }
          ], 230).then(() => candy.remove());
        }
        if (step === 1) {
          piece.classList.add('special-row');
          tile.setAttribute('aria-label', 'Soda Rocket made');
        }
        feedbackLine.textContent = lesson.success;
        next.hidden = false;
        next.focus({ preventScroll: true });
      });
      return tile;
    }));
  }

  function openTutorial() {
    step = 0;
    renderLesson();
    dialog.showModal();
  }

  byTutorialId('play-tutorial').addEventListener('click', () => {
    byTutorialId('settings-dialog').close();
    openTutorial();
  });
  byTutorialId('welcome-tutorial').addEventListener('click', openTutorial);
  next.addEventListener('click', () => {
    if (step === lessons.length - 1) dialog.close();
    else {
      step++;
      renderLesson();
      board.querySelector('button').focus({ preventScroll: true });
    }
  });
})();
