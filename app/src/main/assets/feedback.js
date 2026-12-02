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

  function clearSound(kind) {
    const notes = {
      rocket: [392, 587.33, 880],
      bomb: [196, 293.66, 493.88],
      rainbow: [392, 493.88, 587.33, 783.99, 987.77],
      combo: [392, 493.88, 587.33, 783.99],
      made: [523.25, 659.25, 783.99]
    }[kind];
    chime(notes || scales.slice(0, 2), notes ? .087 : .071, .042);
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

  let effectCanvas;
  let brush;
  let effectFrame = 0;
  let width = 0;
  let height = 0;
  let bursts = [];

  function resetEffects() {
    cancelAnimationFrame(effectFrame);
    effectFrame = 0;
    bursts = [];
    document.getElementById('order-effects').replaceChildren();
    brush?.clearRect(0, 0, width, height);
    document.getElementById('board-effects').replaceChildren(...(effectCanvas ? [effectCanvas] : []));
  }

  function prepareCanvas(layer, box) {
    if (!effectCanvas) {
      effectCanvas = document.createElement('canvas');
      brush = effectCanvas.getContext('2d');
      layer.prepend(effectCanvas);
    }
    const scale = Math.min(devicePixelRatio || 1, 1.5, 820 / Math.max(box.width, box.height));
    const pixelWidth = Math.max(1, Math.round(box.width * scale));
    const pixelHeight = Math.max(1, Math.round(box.height * scale));
    if (effectCanvas.width !== pixelWidth || effectCanvas.height !== pixelHeight) {
      effectCanvas.width = pixelWidth;
      effectCanvas.height = pixelHeight;
      bursts = [];
    }
    width = box.width;
    height = box.height;
    brush?.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
  }

  function shimmer(x, y, size, color, opacity, rotation, glint) {
    const c = Math.cos(rotation);
    const s = Math.sin(rotation);
    brush.globalAlpha = opacity;
    brush.fillStyle = color;
    brush.beginPath();
    for (let i = 0; i < 8; i++) {
      const angle = i * Math.PI / 4;
      const radius = size * (i % 2 ? .23 : 1);
      const dx = Math.cos(angle) * radius;
      const dy = Math.sin(angle) * radius * (glint ? 1 : .6);
      brush.lineTo(x + c * dx - s * dy, y + s * dx + c * dy);
    }
    brush.fill();
    if (glint) {
      brush.fillStyle = '#fff9da';
      brush.fillRect(x - size * .15, y - size * .15, size * .3, size * .3);
    }
  }

  function drawBeam(beam, progress) {
    const { axis, x, y, pitch } = beam;
    const row = axis === 'row';
    const fade = (1 - progress) ** 2;
    const span = row ? width : height;
    const radius = pitch * (.18 + progress * .38);
    const center = row ? y : x;
    const gradient = row
      ? brush.createLinearGradient(0, center - radius, 0, center + radius)
      : brush.createLinearGradient(center - radius, 0, center + radius, 0);
    gradient.addColorStop(0, 'transparent');
    gradient.addColorStop(.37, beam.tint);
    gradient.addColorStop(.5, '#fff5cf');
    gradient.addColorStop(.63, beam.tint);
    gradient.addColorStop(1, 'transparent');
    brush.globalAlpha = fade * .73;
    brush.fillStyle = gradient;
    const reach = span * Math.min(1, .2 + progress * 5);
    const start = Math.max(0, (row ? x : y) - reach);
    const end = Math.min(span, (row ? x : y) + reach);
    if (row) brush.fillRect(start, center - radius, end - start, 2 * radius);
    else brush.fillRect(center - radius, start, 2 * radius, end - start);

    for (const head of [start, end]) {
      shimmer(row ? head : center, row ? center : head, pitch * .24, '#fff2b7', fade, row ? 0 : Math.PI / 2, true);
    }

    for (let i = 0; i < 7; i++) {
      const along = start + (end - start) * ((i * .167 + progress) % 1);
      const offset = Math.sin(i * 19 + progress * 9) * radius;
      shimmer(row ? along : center + offset, row ? center + offset : along,
        pitch * (.045 + i % 3 * .018), '#fff7e1', fade, .25, true);
    }
  }

  function drawBurst(burst, elapsed) {
    const { hits, particles, beams, pitch, cx, cy, style, power } = burst;
    const hit = Math.min(1, elapsed / 255);
    if (hit < 1) {
      for (const { x, y, tint } of hits) {
        const radius = pitch * (.19 + hit * .59);
        const glow = brush.createRadialGradient(x, y, 0, x, y, radius);
        glow.addColorStop(0, '#fff4db');
        glow.addColorStop(.28, tint);
        glow.addColorStop(1, 'transparent');
        brush.globalAlpha = .69 * (1 - hit) ** 2;
        brush.fillStyle = glow;
        brush.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
      }
    }
    if (elapsed < 440) beams.forEach(beam => drawBeam(beam, elapsed / 440));

    if (power && elapsed < 365) {
      const gloss = brush.createLinearGradient(0, 0, width, height);
      gloss.addColorStop(0, '#ffdf9e');
      gloss.addColorStop(.48, '#efb5ed26');
      gloss.addColorStop(1, '#ffdbaf');
      const inset = pitch * .065;
      brush.strokeStyle = gloss;
      brush.globalAlpha = .8 * (1 - elapsed / 365) ** 2;
      brush.lineWidth = inset * .9;
      brush.strokeRect(inset, inset, width - inset * 2, height - inset * 2);
    }

    const wave = elapsed / 500;
    if (style && wave < 1) {
      const { tint, reach, rays } = style;
      for (let i = 0; i < 2; i++) {
        const ring = Math.max(0, (wave - i * .17) / (1 - i * .17));
        if (!ring) continue;
        const radius = pitch * (.23 + reach * (1 - (1 - ring) ** 2));
        brush.globalAlpha = (1 - ring) ** 2 * (.85 - i * .24);
        brush.lineWidth = Math.max(1, pitch * .049 * (1 - ring));
        brush.strokeStyle = tint;
        brush.beginPath();
        brush.arc(cx, cy, radius, 0, Math.PI * 2);
        brush.stroke();
        if (rays && i === 0) {
          for (let ray = 0; ray < 8; ray++) {
            const angle = ray * Math.PI / 4 + wave * .52;
            const x = cx + Math.cos(angle) * radius;
            const y = cy + Math.sin(angle) * radius;
            shimmer(x, y, pitch * (1 - wave) * .22, ray % 2 ? tint : '#fff1a8', 1 - wave, angle, true);
          }
        }
      }
    }

    for (const { x, y, vx, vy, size, tint, life, rotation, glint } of particles) {
      const age = elapsed / life;
      if (age >= 1) continue;
      const travel = 1 - (1 - age) ** 2;
      const px = x + vx * travel;
      const py = y + vy * travel + pitch * .58 * age ** 2;
      const opacity = Math.min(1, age * 15) * (1 - age ** 2);
      shimmer(px, py, size * (1 - .67 * age), tint, opacity, rotation + age * 2, glint);
    }
  }

  function paintEffects(now) {
    effectFrame = 0;
    brush.clearRect(0, 0, width, height);
    if (!motion() || document.hidden) {
      bursts = [];
      return;
    }
    bursts = bursts.filter(burst => now - burst.start < 620);
    for (const burst of bursts) drawBurst(burst, Math.max(0, now - burst.start));
    brush.globalAlpha = 1;
    if (bursts.length) effectFrame = requestAnimationFrame(paintEffects);
  }

  function clearEffects(cleared, pieces, cells, details) {
    if (!motion() || !cleared.size) return;
    const { caption, power, points, effect, origin, creations } = details;
    const layer = document.getElementById('board-effects');
    const box = layer.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const first = cells[0].getBoundingClientRect();
    const next = cells[1].getBoundingClientRect();
    const gridSize = Math.round(Math.sqrt(cells.length));
    const pitch = next.left - first.left;
    const x0 = first.left + first.width / 2 - box.left;
    const y0 = first.top + first.height / 2 - box.top;
    const position = index => ({
      x: x0 + (index % gridSize) * pitch,
      y: y0 + Math.floor(index / gridSize) * pitch
    });
    const all = [...cleared];
    const center = origin === undefined ? all.reduce((sum, index) => {
      const { x, y } = position(index);
      sum.x += x / all.length;
      sum.y += y / all.length;
      return sum;
    }, { x: 0, y: 0 }) : position(origin);
    const { x: cx, y: cy } = center;
    const at = (className, x, y) => {
      const sprite = document.createElement('i');
      sprite.className = className;
      sprite.style.setProperty('--x', x + 'px');
      sprite.style.setProperty('--y', y + 'px');
      return sprite;
    };

    prepareCanvas(layer, box);
    if (brush) {
      const hits = [];
      const particles = [];
      const beams = new Map();
      const addBeam = (axis, index) => {
        const line = axis === 'row' ? Math.floor(index / gridSize) : index % gridSize;
        const pos = position(index);
        beams.set(axis + line, { axis, ...pos, pitch, tint: axis === 'column' ? '#8de7ff' : '#ffa6dd' });
      };

      for (const index of all) {
        if (creations.has(index)) continue;
        const special = pieces[index].special;
        if (special === 'row' || special === 'column') addBeam(special, index);
      }
      if (effect === 'sweep') addBeam('row', origin);
      for (const [axis, index] of details.beams || []) addBeam(axis, index);

      const activated = all.map(index => creations.has(index) ? null : pieces[index].special);
      const style = effect === 'hammer' ? { tint: '#ffb4da', reach: 1.2, rays: true }
        : effect === 'star' || activated.includes('rainbow') ? { tint: '#ffe197', reach: 3.95, rays: true }
        : activated.includes('burst') ? { tint: '#ffc8f1', reach: 2.1, rays: true }
        : power && !beams.size ? { tint: '#ffe4b8', reach: 1.65, rays: false } : null;

      // Spread the budget across the entire clear, including the far end of long sweeps.
      const visibleHits = Math.min(all.length, 22);
      for (let i = 0; i < visibleHits; i++) {
        const index = all[Math.floor(i * all.length / visibleHits)];
        const { x, y } = position(index);
        const tint = palette[pieces[index].color] || '#ffecc0';
        hits.push({ x, y, tint });
        const sparkCount = effect === 'hammer' ? 11 : power ? 4 : 3;
        for (let n = 0; n < sparkCount; n++) {
          const angle = n * (Math.PI * 2 / sparkCount) + index * .89;
          const reach = pitch * (.55 + (n % 4) * .2) * (power ? 1.48 : 1);
          const glint = n % 3 === 1;
          particles.push({
            x, y, vx: Math.cos(angle) * reach, vy: Math.sin(angle) * reach,
            size: pitch * (glint ? .14 : .095), tint: glint ? '#fff1bf' : tint,
            life: 335 + (n * 57 + index * 17) % 255, rotation: angle, glint
          });
        }
      }
      bursts = [...bursts.slice(-1), {
        start: performance.now(), hits, particles, beams: [...beams.values()].slice(0, 6),
        pitch, cx, cy, style, power
      }];
      if (!effectFrame) effectFrame = requestAnimationFrame(paintEffects);
    }

    if (effect === 'hammer' || effect === 'star') {
      const strike = at('booster-strike ' + effect, cx, cy);
      layer.append(strike);
      setTimeout(() => strike.remove(), 550);
    }

    layer.querySelector('.score-float')?.remove();
    const score = at('score-float' + (power ? ' power' : ''), Math.max(46, Math.min(box.width - 46, cx)), Math.max(62, cy));
    score.textContent = '+' + points.toLocaleString('en-US');
    layer.append(score);
    setTimeout(() => score.remove(), 870);
    if (caption) showCaption(layer, caption);
  }

  function collectGoals(collections, targets) {
    if (!motion() || !collections.size) return;
    const layer = document.getElementById('order-effects');
    const tokens = [];
    for (const [goal, tile] of collections) {
      const target = targets.querySelector('[data-goal="' + goal + '"]')?.firstElementChild;
      if (!target) continue;
      const from = tile.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      const x = from.left + from.width / 2;
      const y = from.top + from.height / 2;
      const dx = to.left + to.width / 2 - x;
      const dy = to.top + to.height / 2 - y;
      const token = document.createElement('span');
      token.className = 'order-flight';
      token.append(target.cloneNode(true));
      token.style.left = x + 'px';
      token.style.top = y + 'px';
      tokens.push({ token, dx, dy });
    }
    layer.append(...tokens.map(({ token }) => token));
    for (const { token, dx, dy } of tokens) {
      animate(token, [
        { transform: 'translate(-50%, -50%) scale(.67)', opacity: .92 },
        { transform: 'translate(calc(-50% + ' + (dx * .32 + 13) + 'px), calc(-50% + ' + (dy * .31 - 12) + 'px)) scale(1.12)', offset: .36 },
        { transform: 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + dy + 'px)) scale(.55)', opacity: .16 }
      ], 345, 'cubic-bezier(.37,.36,.24,1)').then(() => token.remove());
    }
  }

  function announce(caption) {
    if (motion()) showCaption(document.getElementById('board-effects'), caption);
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

  return { update, motion, unlock, chime, clearSound, haptic, animate, resetEffects, announce, collectGoals, clearEffects, shuffleEffects, celebrate };
})();
