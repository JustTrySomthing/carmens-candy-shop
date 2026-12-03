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
  let smokeTexture;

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

  function smokePuff(x, y, radius, opacity) {
    if (!smokeTexture) {
      smokeTexture = document.createElement('canvas');
      smokeTexture.width = smokeTexture.height = 56;
      const ctx = smokeTexture.getContext('2d');
      const fog = ctx.createRadialGradient(24, 22, 1, 28, 28, 27);
      fog.addColorStop(0, '#fffaf0');
      fog.addColorStop(.35, '#e9d9f8ac');
      fog.addColorStop(.72, '#aedaf566');
      fog.addColorStop(1, 'transparent');
      ctx.fillStyle = fog;
      ctx.fillRect(0, 0, 56, 56);
    }
    brush.globalAlpha = opacity;
    brush.drawImage(smokeTexture, x - radius, y - radius, radius * 2, radius * 2);
  }

  function drawCap(x, y, size, angle, opacity) {
    brush.save();
    brush.translate(x, y);
    brush.rotate(angle);
    brush.globalAlpha = opacity;
    const shine = brush.createLinearGradient(0, -size, 0, size);
    shine.addColorStop(0, '#fff7c5');
    shine.addColorStop(.45, '#ffc44f');
    shine.addColorStop(1, '#ae4e19');
    brush.fillStyle = shine;
    brush.beginPath();
    brush.ellipse(0, 0, size * .73, size, 0, 0, Math.PI * 2);
    brush.fill();
    brush.strokeStyle = '#fff3bd';
    brush.lineWidth = Math.max(1, size * .19);
    brush.stroke();
    brush.restore();
  }

  const launchWindup = 140;
  const launchTravel = 460;

  function beamImpact(beam, point) {
    const row = beam.axis === 'row';
    const lane = row ? point.y - beam.y : point.x - beam.x;
    if (Math.abs(lane) > beam.pitch * .38) return Infinity;
    const pivot = row ? beam.x : beam.y;
    const delta = (row ? point.x : point.y) - pivot;
    const distance = delta < 0 ? pivot : (row ? width : height) - pivot;
    const travel = Math.min(1, Math.abs(delta) / Math.max(1, distance));
    return launchWindup + launchTravel * (1 - (1 - travel) ** (2 / 3));
  }

  function drawSugarTrails(paths, elapsed) {
    for (const { cx, cy, x, y, delay, tint, bend } of paths) {
      const progress = (elapsed - (delay - 230)) / 230;
      if (progress <= 0 || progress > 1.22) continue;
      const tip = Math.min(1, progress);
      const tail = Math.max(0, tip - .42);
      const mx = (cx + x) / 2 + (y - cy) * bend;
      const my = (cy + y) / 2 - (x - cx) * bend;
      const point = t => {
        const u = 1 - t;
        return [u * u * cx + 2 * u * t * mx + t * t * x, u * u * cy + 2 * u * t * my + t * t * y];
      };
      const [tx, ty] = point(tip);
      const [sx, sy] = point(tail);
      brush.beginPath();
      brush.moveTo(sx, sy);
      for (let i = 1; i <= 5; i++) brush.lineTo(...point(tail + (tip - tail) * i / 5));
      const fade = Math.min(1, progress * 4) * Math.max(0, 1 - Math.max(0, progress - 1) / .22);
      brush.globalAlpha = fade * .53;
      brush.lineWidth = 6;
      brush.strokeStyle = tint;
      brush.stroke();
      brush.globalAlpha = fade;
      brush.lineWidth = 1.6;
      brush.strokeStyle = '#fff5cb';
      brush.stroke();
      shimmer(tx, ty, 5.5, tint, fade, tip * 4, true);
    }
  }

  function drawBeam(beam, elapsed, puffs) {
    const { axis, x, y, pitch } = beam;
    const row = axis === 'row';
    const fired = elapsed - launchWindup;
    if (fired < 0) {
      const fizz = elapsed / launchWindup;
      for (let i = 0; i < 5; i++) {
        const angle = i * 1.26 + fizz;
        shimmer(x + Math.cos(angle) * pitch * fizz * .48, y + Math.sin(angle) * pitch * fizz * .48,
          pitch * (.06 + .055 * fizz), '#fff0b6', fizz, angle, true);
      }
      return;
    }
    const progress = Math.min(1, fired / launchTravel);
    const front = 1 - (1 - progress) ** 1.5;
    const after = Math.max(0, (fired - launchTravel) / 440);
    const opacity = Math.max(0, 1 - after) ** 1.6;
    if (!opacity) return;
    const span = row ? width : height;
    const pivot = row ? x : y;
    const cross = row ? y : x;
    const trailWidth = pitch * (.12 + after * .34);
    const gradient = row
      ? brush.createLinearGradient(0, cross - trailWidth, 0, cross + trailWidth)
      : brush.createLinearGradient(cross - trailWidth, 0, cross + trailWidth, 0);
    gradient.addColorStop(0, 'transparent');
    gradient.addColorStop(.35, beam.tint + '80');
    gradient.addColorStop(.5, '#fff3ce');
    gradient.addColorStop(.65, beam.tint + '80');
    gradient.addColorStop(1, 'transparent');
    const start = pivot * (1 - front);
    const end = pivot + (span - pivot) * front;
    brush.globalAlpha = opacity * .74;
    brush.fillStyle = gradient;
    if (row) brush.fillRect(start, cross - trailWidth, end - start, 2 * trailWidth);
    else brush.fillRect(cross - trailWidth, start, 2 * trailWidth, end - start);

    for (const head of [start, end]) {
      for (let i = 1; i <= puffs; i++) {
        const behind = i / (puffs + 1);
        const along = head + (pivot - head) * behind;
        const wobble = Math.sin(i * 2.47 + fired * .012) * pitch * (.09 + behind * .15);
        const radius = pitch * (.12 + behind * .31 + after * .25);
        smokePuff(row ? along : cross + wobble, row ? cross + wobble : along,
          radius, opacity * (.55 - behind * .25) * Math.min(1, progress * 4));
        if (i % 2 === 0) shimmer(row ? along : cross - wobble, row ? cross - wobble : along,
          pitch * .075, '#fff0ae', opacity, wobble, true);
      }
      if (progress < .99) {
        const spin = progress * 7 * (head === start ? -1 : 1);
        drawCap(row ? head : cross, row ? cross : head, pitch * .19, spin, 1);
      }
    }
  }

  function drawBurst(burst, elapsed) {
    const { hits, paths, particles, beams, pitch, cx, cy, style, power, rocket, secondary } = burst;
    const hitTime = elapsed - (rocket ? launchWindup : power ? 145 : 0);
    if (elapsed < 1040) beams.forEach(beam => drawBeam(beam, elapsed, beams.length > 3 ? 4 : 8));
    drawSugarTrails(paths, elapsed);
    for (const { x, y, tint, delay } of hits) {
      const hit = (elapsed - delay) / 280;
      if (hit < 0 || hit >= 1) continue;
      const radius = pitch * (.22 + hit * .58);
      const glow = brush.createRadialGradient(x, y, 0, x, y, radius);
      glow.addColorStop(0, '#fff4db');
      glow.addColorStop(.29, tint);
      glow.addColorStop(1, 'transparent');
      brush.globalAlpha = .8 * (1 - hit) ** 2;
      brush.fillStyle = glow;
      brush.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
    }

    if (power && hitTime >= 0 && hitTime < 510) {
      const gloss = brush.createLinearGradient(0, 0, width, height);
      gloss.addColorStop(0, '#ffdf9e');
      gloss.addColorStop(.48, '#efb5ed26');
      gloss.addColorStop(1, '#ffdbaf');
      const inset = pitch * .065;
      brush.strokeStyle = gloss;
      brush.globalAlpha = .8 * (1 - hitTime / 510) ** 2;
      brush.lineWidth = inset * .9;
      brush.strokeRect(inset, inset, width - inset * 2, height - inset * 2);
    }

    const wave = (elapsed - (power ? 135 : 0)) / 730;
    if (style && wave >= 0 && wave < 1) {
      const { tint, reach, rays } = style;
      const pulse = Math.min(1, wave * 12) * (1 - wave) ** 2;
      const radius = pitch * (.35 + wave * reach);
      const radiance = brush.createRadialGradient(cx, cy, 0, cx, cy, radius);
      radiance.addColorStop(0, '#fff2c7');
      radiance.addColorStop(.34, tint + '99');
      radiance.addColorStop(1, 'transparent');
      brush.globalAlpha = pulse * .72;
      brush.fillStyle = radiance;
      brush.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
      for (let i = 0; i < 3; i++) {
        const ring = Math.max(0, (wave - i * .17) / (1 - i * .17));
        if (!ring) continue;
        const radius = pitch * (.23 + reach * (1 - (1 - ring) ** 2));
        brush.globalAlpha = (1 - ring) ** 2 * (.85 - i * .24);
        brush.lineWidth = Math.max(1, pitch * .074 * (1 - ring));
        brush.strokeStyle = i === 1 ? '#fff0ad' : tint;
        brush.beginPath();
        brush.arc(cx, cy, radius, 0, Math.PI * 2);
        brush.stroke();
        if (rays && i === 0) {
          for (let ray = 0; ray < 8; ray++) {
            const angle = ray * Math.PI / 4 + wave * .52;
            const x = cx + Math.cos(angle) * radius;
            const y = cy + Math.sin(angle) * radius;
            if (ray % 2 === 0) smokePuff(x, y, pitch * (.2 + wave * .26), pulse * .55);
            shimmer(x, y, pitch * (1 - wave) * .23, ray % 2 ? tint : '#fff1a8', 1 - wave, angle, true);
          }
        }
      }
    }

    for (const { x, y } of secondary) {
      const ripple = (elapsed - 175) / 495;
      if (ripple < 0 || ripple >= 1) continue;
      const radius = pitch * (.25 + 1.85 * (1 - (1 - ripple) ** 2));
      brush.globalAlpha = (1 - ripple) ** 2;
      brush.strokeStyle = '#ffadd4';
      brush.lineWidth = pitch * .065;
      brush.beginPath();
      brush.arc(x, y, radius, 0, Math.PI * 2);
      brush.stroke();
      shimmer(x, y, pitch * .39 * (1 - ripple), '#ffe7aa', 1 - ripple, ripple, true);
    }

    for (const { x, y, vx, vy, size, tint, life, rotation, glint, delay } of particles) {
      const age = (elapsed - delay) / life;
      if (age < 0 || age >= 1) continue;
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
    bursts = bursts.filter(burst => now - burst.start < (burst.power ? 1250 : 690));
    for (const burst of bursts) drawBurst(burst, Math.max(0, now - burst.start));
    brush.globalAlpha = 1;
    if (bursts.length) effectFrame = requestAnimationFrame(paintEffects);
  }

  function clearEffects(cleared, pieces, cells, details) {
    if (!motion() || !cleared.size) return new Map();
    const { power, effect, origin, creations, rocket } = details;
    const layer = document.getElementById('board-effects');
    layer.querySelector('.combo-caption')?.remove();
    const box = layer.getBoundingClientRect();
    if (!box.width || !box.height) return new Map();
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
    const beamMap = new Map();
    const fired = all.filter(index => !creations.has(index) && pieces[index].special);
    const addBeam = (axis, index) => {
      const line = axis === 'row' ? Math.floor(index / gridSize) : index % gridSize;
      beamMap.set(axis + line, { axis, ...position(index), pitch, tint: axis === 'column' ? '#8de7ff' : '#ffa6dd' });
    };
    for (const index of fired) {
      const special = pieces[index].special;
      if (special !== 'row' && special !== 'column') continue;
      addBeam(special, index);
      animate(cells[index].firstElementChild, [
        { translate: '0', scale: 1 }, { translate: '-2px', scale: .95 },
        { translate: '2px', scale: 1.16 }, { translate: '0', scale: 1 }
      ], 180);
    }
    for (const [axis, index] of details.beams || []) addBeam(axis, index);
    const beams = [...beamMap.values()];
    const bombs = fired.filter(index => pieces[index].special === 'burst').map(position);
    const rainbow = fired.some(index => pieces[index].special === 'rainbow');
    const prism = rainbow || effect === 'star';
    const impact = new Map();
    for (const index of all) {
      const point = position(index);
      const distance = Math.hypot(point.x - cx, point.y - cy) / pitch;
      const beamTime = Math.min(...beams.map(beam => beamImpact(beam, point)));
      const bombTime = Math.min(...bombs.map(bomb =>
        172 + Math.hypot(point.x - bomb.x, point.y - bomb.y) / pitch * 68));
      const prismTime = 300 + Math.min(223, distance * 32);
      const timing = effect === 'hammer' ? 212 : effect === 'paint' ? 224
        : Math.min(beamTime, bombTime, prism ? prismTime : Infinity);
      impact.set(index, Math.round(Number.isFinite(timing)
        ? timing : (power ? 115 : 0) + Math.min(78, distance * 25)));
    }

    if (brush) {
      const hits = [];
      const particles = [];
      const paths = [];
      const style = effect === 'hammer' ? { tint: '#ffb4da', reach: 1.25, rays: true }
        : effect === 'paint' ? { tint: '#fbb4df', reach: 1.5, rays: true }
        : prism ? { tint: '#ffe197', reach: 4.45, rays: true }
        : bombs.length ? { tint: '#ff9cc8', reach: 2.85, rays: true }
        : power && !beams.length ? { tint: '#ffe4b8', reach: 1.65, rays: false } : null;

      // Cap the draw work while sampling across the whole board.
      const visibleHits = Math.min(all.length, 22);
      for (let i = 0; i < visibleHits; i++) {
        const index = all[Math.floor(i * all.length / visibleHits)];
        const { x, y } = position(index);
        const tint = palette[details.color || pieces[index].color] || '#ffecc0';
        const delay = impact.get(index);
        hits.push({ x, y, tint, delay });
        if (prism && i % (visibleHits > 12 ? 2 : 1) === 0 && delay >= 300) {
          const spectrum = ['#ff92b5', '#ffd882', '#91edc3', '#9bddff', '#e2aaff'];
          paths.push({ cx, cy, x, y, delay, tint: rainbow ? spectrum[i % spectrum.length] : '#ffd363',
            bend: i % 2 ? .25 : -.25 });
        }
        const sparkCount = all.length <= 2 && power ? 13 : power ? 4 : 3;
        for (let n = 0; n < sparkCount; n++) {
          const angle = n * (Math.PI * 2 / sparkCount) + index * .89;
          const reach = pitch * (.55 + (n % 4) * .2) * (power ? 1.48 : 1);
          const glint = n % 3 === 1;
          particles.push({
            x, y, vx: Math.cos(angle) * reach, vy: Math.sin(angle) * reach, delay,
            size: pitch * (glint ? .14 : .095), tint: glint ? '#fff1bf' : tint,
            life: (power ? 415 : 315) + (n * 57 + index * 17) % 235, rotation: angle, glint
          });
        }
      }
      bursts = [...bursts.slice(-1), {
        start: performance.now(), hits, paths, particles, beams: beams.slice(0, 8),
        pitch, cx, cy, style, power, rocket,
        secondary: bombs.filter(bomb => bomb.x !== cx || bomb.y !== cy).slice(0, 2)
      }];
      if (!effectFrame) effectFrame = requestAnimationFrame(paintEffects);
    }

    if (effect === 'hammer' || effect === 'star' || effect === 'paint') {
      const strike = at('booster-strike ' + effect, cx, cy);
      layer.append(strike);
      setTimeout(() => strike.remove(), 790);
    }
    return impact;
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

  function announce(caption, points = 0) {
    if (motion()) showCaption(document.getElementById('board-effects'), caption, points);
  }

  function showCaption(layer, caption, points = 0) {
    layer.querySelector('.combo-caption')?.remove();
    const callout = document.createElement('span');
    callout.className = 'combo-caption' + (caption ? '' : ' score-only');
    if (caption) {
      const title = document.createElement('span');
      title.textContent = caption;
      callout.append(title);
    }
    if (points) {
      const score = document.createElement('strong');
      score.className = 'score-float';
      score.textContent = '+' + points.toLocaleString('en-US');
      callout.append(score);
    }
    layer.append(callout);
    setTimeout(() => callout.remove(), 1480);
  }

  function shuffleEffects() {
    if (!motion()) return;
    const layer = document.getElementById('board-effects');
    layer.querySelector('.combo-caption')?.remove();
    const swirl = document.createElement('i');
    swirl.className = 'shuffle-swish';
    layer.append(swirl);
    setTimeout(() => swirl.remove(), 610);
  }

  function celebrate(layer, count = 18) {
    if (!motion()) return;
    const colors = ['#f67aad', '#f9bd5e', '#b99aff', '#72dfbd', '#ffefb2'];
    for (let i = 0; i < count; i++) {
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
