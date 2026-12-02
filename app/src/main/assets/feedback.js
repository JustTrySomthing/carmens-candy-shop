'use strict';

const feedback = (() => {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const palette = {
    berry: '#ed568c', mint: '#42b894', orange: '#fb973d',
    blue: '#55a9eb', lemon: '#f2bc32', violet: '#a270eb'
  };
  const scales = [392, 440, 493.88, 523.25, 587.33, 659.25, 783.99, 880];
  let settings = {};
  let context;
  let tune;
  let tunePromise;
  let musicGain;
  let output;
  let recentPulse = -Infinity;

  function motion() {
    return !preference.matches && !settings.quietMotion;
  }

  function syncMusic() {
    if (!context) return;
    const playing = !settings.muted && settings.music && !document.hidden;
    if (musicGain) musicGain.gain.setTargetAtTime(playing ? .21 : 0, context.currentTime, .07);
    if (!playing || tunePromise) return;
    tunePromise = fetch('shop-loop.ogg')
      .then(response => {
        if (!response.ok) throw Error('Soundtrack unavailable');
        return response.arrayBuffer();
      })
      .then(data => context.decodeAudioData(data))
      .then(buffer => {
        tune = context.createBufferSource();
        tune.buffer = buffer;
        tune.loop = true;
        musicGain = context.createGain();
        musicGain.gain.value = 0;
        tune.connect(musicGain);
        musicGain.connect(output);
        tune.start();
        syncMusic();
      })
      .catch(() => {});
  }

  function unlock() {
    if (settings.muted) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      if (!context) {
        context = new Audio();
        output = context.createGain();
        output.gain.value = .76;
        output.connect(context.destination);
      }
      if (context.state === 'suspended') context.resume().catch(() => {});
      syncMusic();
    } catch {
      // The board remains playable in browsers without audio output.
    }
  }

  function tone(frequency, at, volume, duration, overtone) {
    const end = at + duration;
    for (const [ratio, weight] of [[1, 1], [overtone, .16]]) {
      const wave = context.createOscillator();
      const envelope = context.createGain();
      wave.frequency.value = frequency * ratio;
      envelope.gain.setValueAtTime(.0001, at);
      envelope.gain.exponentialRampToValueAtTime(volume * weight, at + .009);
      envelope.gain.exponentialRampToValueAtTime(.0001, end);
      wave.connect(envelope);
      envelope.connect(output);
      wave.start(at);
      wave.stop(end);
      wave.onended = () => { wave.disconnect(); envelope.disconnect(); };
    }
  }

  function chime(notes, volume = .067, space = .048) {
    if (settings.muted || document.hidden || context?.state !== 'running') return;
    notes.forEach((frequency, i) => tone(frequency, context.currentTime + .006 + i * space, volume, .23 + i * .012, 2.004));
  }

  function clearSound(chain, combo) {
    const root = Math.min(chain - 1, 3);
    chime(combo ? [392, 493.88, 587.33, 783.99] : scales.slice(root, root + (chain > 1 ? 3 : 2)), combo ? .092 : .071);
  }

  function update(options) {
    settings = options;
    document.documentElement.toggleAttribute('data-quiet-motion', options.quietMotion);
    syncMusic();
  }

  function haptic(kind) {
    if (!settings.haptics || !window.CarmenTouch) return;
    const now = performance.now();
    if (now - recentPulse < 42 && kind !== 'win') return;
    recentPulse = now;
    window.CarmenTouch.pulse(kind);
  }

  function animate(node, frames, duration, easing = 'ease-out') {
    if (!motion() || !node.animate) return Promise.resolve();
    return node.animate(frames, { duration, easing }).finished.catch(() => {});
  }

  function clearEffects(cleared, pieces, cells, details) {
    if (!motion()) return;
    const { caption, power, points, effect, origin, creations } = details;
    const layer = document.getElementById('board-effects');
    const box = layer.getBoundingClientRect();
    const gridSize = Math.round(Math.sqrt(cells.length));
    const pitch = box.width / gridSize;
    const position = index => {
      const tile = cells[index].getBoundingClientRect();
      return [tile.left + tile.width / 2 - box.left, tile.top + tile.height / 2 - box.top];
    };
    const at = (className, x, y) => {
      const sprite = document.createElement('i');
      sprite.className = className;
      sprite.style.setProperty('--x', x + 'px');
      sprite.style.setProperty('--y', y + 'px');
      return sprite;
    };
    const all = [...cleared];
    const added = [];
    const [cx, cy] = origin === undefined ? all.reduce(([x, y], i) => {
      const [px, py] = position(i);
      return [x + px / all.length, y + py / all.length];
    }, [0, 0]) : position(origin);
    const beams = new Set();
    for (const index of all.slice(0, 20)) {
      const [x, y] = position(index);
      const piece = pieces[index];
      const color = palette[piece.color];
      const hit = at('hit-halo', x, y);
      hit.style.setProperty('--flavor', color);
      added.push(hit);
      for (let n = 0; n < (power ? 4 : 3); n++) {
        const angle = (n * 104 + index * 39) * Math.PI / 180;
        const reach = pitch * (.46 + n * .19);
        const spark = at('board-spark' + (n === 1 ? ' star-spark' : ''), x, y);
        spark.style.setProperty('--dx', (Math.cos(angle) * reach) + 'px');
        spark.style.setProperty('--dy', (Math.sin(angle) * reach) + 'px');
        spark.style.setProperty('--flavor', color);
        added.push(spark);
      }
    }
    for (const index of all) {
      if (creations.has(index)) continue;
      const type = pieces[index].special;
      if (type === 'row') beams.add('row:' + Math.floor(index / gridSize));
      else if (type === 'column') beams.add('column:' + index % gridSize);
    }
    if (effect === 'sweep') beams.add('row:' + Math.floor(origin / gridSize));
    for (const name of [...beams].slice(0, 6)) {
      const [axis, line] = name.split(':');
      const [x, y] = position(axis === 'row' ? Number(line) * gridSize : Number(line));
      added.push(at('blast-beam ' + axis, x, y));
    }
    if (power) added.push(at('power-ring' + (effect ? ' ' + effect : ''), cx, cy));
    if (effect === 'hammer' || effect === 'star') added.push(at('booster-strike ' + effect, cx, cy));
    layer.append(...added);
    setTimeout(() => added.forEach(sprite => sprite.remove()), 620);

    layer.querySelector('.score-float')?.remove();
    const score = at('score-float' + (power ? ' power' : ''), Math.max(46, Math.min(box.width - 46, cx)), Math.max(56, cy));
    score.textContent = '+' + points.toLocaleString('en-US');
    layer.append(score);
    setTimeout(() => score.remove(), 900);
    if (caption) showCaption(layer, caption);
  }

  function showCaption(layer, caption) {
    layer.querySelector('.combo-caption')?.remove();
    const word = document.createElement('span');
    word.className = 'combo-caption';
    word.textContent = caption;
    layer.append(word);
    setTimeout(() => word.remove(), 860);
  }

  function shuffleEffects() {
    if (!motion()) return;
    const layer = document.getElementById('board-effects');
    showCaption(layer, 'Board shuffle');
    const swirl = document.createElement('i');
    swirl.className = 'shuffle-swish';
    layer.append(swirl);
    setTimeout(() => swirl.remove(), 550);
  }

  function celebrate(layer) {
    if (!motion()) return;
    const colors = ['#f67aad', '#f9bd5e', '#b99aff', '#72dfbd', '#ffefb2'];
    for (let i = 0; i < 18; i++) {
      const piece = document.createElement('i');
      piece.style.setProperty('--x', (9 + (i * 43) % 82) + '%');
      piece.style.setProperty('--drift', ((i * 17) % 54 - 27) + 'px');
      piece.style.setProperty('--wait', ((i * 59) % 470) + 'ms');
      piece.style.setProperty('--flavor', colors[i % colors.length]);
      layer.append(piece);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (!context) return;
    if (document.hidden) context.suspend().catch(() => {});
    else if (!settings.muted) context.resume().catch(() => {});
    syncMusic();
  });

  return { update, motion, unlock, chime, clearSound, haptic, animate, clearEffects, shuffleEffects, celebrate };
})();
