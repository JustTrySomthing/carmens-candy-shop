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
  let effectsGain;
  let output;
  const outputVolume = .76;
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
        output.gain.value = outputVolume;
        output.connect(context.destination);
        effectsGain = context.createGain();
        effectsGain.gain.value = settings.soundEffects ? 1 : 0;
        effectsGain.connect(output);
      }
      if (context.state === 'suspended') context.resume().catch(() => {});
      syncMusic();
    } catch {
      // The board remains playable in browsers without audio output.
    }
  }

  function tone(frequency, at, volume, duration, overtone, bend = 1) {
    const end = at + duration;
    for (const [ratio, weight] of [[1, 1], [overtone, .16]]) {
      const wave = context.createOscillator();
      const envelope = context.createGain();
      wave.frequency.setValueAtTime(frequency * ratio, at);
      if (bend !== 1) wave.frequency.exponentialRampToValueAtTime(frequency * ratio * bend, end);
      envelope.gain.setValueAtTime(.0001, at);
      envelope.gain.exponentialRampToValueAtTime(volume * weight, at + .009);
      envelope.gain.exponentialRampToValueAtTime(.0001, end);
      wave.connect(envelope);
      envelope.connect(effectsGain);
      wave.start(at);
      wave.stop(end);
      wave.onended = () => { wave.disconnect(); envelope.disconnect(); };
    }
  }

  function chime(notes, volume = .067, space = .048) {
    if (settings.muted || !settings.soundEffects || document.hidden || context?.state !== 'running') return;
    notes.forEach((frequency, i) => tone(frequency, context.currentTime + .006 + i * space, volume, .23 + i * .012, 2.004));
  }

  function cascadeSound(wave) {
    chime(scales.slice(wave, wave + 3), .064 + wave * .006, .055);
  }

  function clearSound(kind) {
    if (!settings.muted && settings.soundEffects && !document.hidden && context?.state === 'running') {
      const now = context.currentTime + .006;
      if (kind === 'rocket') {
        tone(310, now, .045, .18, 2.41, 2.8);
        tone(164, now + launchWindup / 1000, .073, .28, 2.8, .72);
        tone(490, now + launchWindup / 1000 + .005, .09, .28, 2.07, 1.7);
        return;
      }
      if (kind === 'bounce') {
        [784, 659, 880, 784, 988, 1047].forEach((note, index) => tone(note, now + bounceLanding(index) / 1000, .078, .18, 2.01, .72));
        return;
      }
      if (kind === 'atomic') {
        const strike = now + (motion() ? atomicDetonation / 1000 : .08);
        tone(210, now + .09, .044, .20, 2.13, 2.3);
        tone(96, strike, .145, .43, 2.6, .46);
        tone(346, strike + .025, .071, .32, 2.91, .76);
        tone(780, strike + .065, .041, .25, 2.01, 1.28);
        if (motion()) tone(131, strike + atomicEcho / 1000, .065, .32, 2.02, .64);
        return;
      }
      if (kind === 'bomb') {
        tone(180, now, .052, .13, 1.5, 1.38);
        tone(122, now + bombIgnition / 1000, .15, .36, 2.91, .48);
        tone(635, now + bombIgnition / 1000 + .02, .043, .21, 1.61, .67);
        tone(84, now + bombIgnition / 1000 + .04, .072, .36, 1.77, .52);
        return;
      }
    }
    const notes = {
      rainbow: [392, 493.88, 587.33, 783.99, 987.77],
      combo: [392, 493.88, 587.33, 783.99],
      made: [523.25, 659.25, 783.99]
    }[kind];
    chime(notes || scales.slice(0, 2), notes ? .087 : .071, kind === 'rainbow' ? .065 : .042);
  }

  function update(options) {
    settings = options;
    if (output) {
      output.gain.setValueAtTime(options.muted ? 0 : outputVolume, context.currentTime);
      effectsGain.gain.setValueAtTime(options.soundEffects ? 1 : 0, context.currentTime);
    }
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

  function animate(node, frames, duration, easing = 'ease-out', delay = 0) {
    if (!motion() || !node.animate) return Promise.resolve();
    return node.animate(frames, { duration, easing, delay, fill: delay ? 'backwards' : 'none' }).finished.catch(() => {});
  }

  let effectCanvas;
  let brush;
  let effectFrame = 0;
  let width = 0;
  let height = 0;
  let bursts = [];
  let smokeTexture;
  let boardShake;
  const hitTextures = new Map();
  const sparkCorners = Array.from({ length: 8 }, (_, index) => {
    const angle = index * Math.PI / 4;
    const radius = index % 2 ? .23 : 1;
    return [Math.cos(angle) * radius, Math.sin(angle) * radius];
  });

  function shakeBoard(board, strength, delay, tremble = false) {
    if (!board.animate) return;
    boardShake?.cancel();
    const jolts = tremble
      ? [[0,0,0],[.08,-1,.44],[.16,.92,-.38],[.25,-.71,.32],[.34,.59,-.24],[.43,-.43,.18],
        [.54,.33,-.15],[.64,-.24,.11],[.75,.17,-.08],[.87,-.10,.05],[1,0,0]]
      : [[0,0,0],[.14,-1,.42],[.29,.78,-.38],[.46,-.49,.26],[.65,.3,-.15],[.82,-.11,.08],[1,0,0]];
    boardShake = board.animate(jolts.map(([offset,x,y])=>({
      offset, translate:`${x*strength}px ${y*strength}px`
    })), {delay,duration:tremble ? 515 : strength>5 ? 400 : 275,easing:tremble ? 'linear' : 'ease-out'});
  }

  function clearBoardEffects(layer) {
    if (layer && effectCanvas?.parentElement !== layer) return;
    boardShake?.cancel();
    boardShake = undefined;
    cancelAnimationFrame(effectFrame);
    effectFrame = 0;
    bursts = [];
    brush?.clearRect(0, 0, width, height);
  }

  function resetEffects() {
    clearBoardEffects();
    document.getElementById('order-effects').replaceChildren();
    document.getElementById('board-effects').replaceChildren(...(effectCanvas ? [effectCanvas] : []));
  }

  function prepareCanvas(layer, box) {
    if (!effectCanvas) {
      effectCanvas = document.createElement('canvas');
      brush = effectCanvas.getContext('2d');
    }
    if (effectCanvas.parentElement !== layer) {
      clearBoardEffects();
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
    const stretch = glint ? 1 : .6;
    for (const [dx, dy] of sparkCorners) {
      brush.lineTo(x + size * (c * dx - s * dy * stretch), y + size * (s * dx + c * dy * stretch));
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

  function hitTexture(tint) {
    if (!hitTextures.has(tint)) {
      const sprite = document.createElement('canvas');
      sprite.width = sprite.height = 64;
      const ctx = sprite.getContext('2d');
      const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      glow.addColorStop(0, '#fff4db');
      glow.addColorStop(.29, tint);
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 64, 64);
      hitTextures.set(tint, sprite);
    }
    return hitTextures.get(tint);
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

  const launchWindup = 96;
  const launchTravel = 460;
  const spectacleWindup = 140;
  const bombIgnition = 118;
  const prismIgnition = 145;
  const bounceTravel = 390;
  const bounceRest = 112;
  const bounceCycle = bounceTravel + bounceRest;
  const bounceWindup = 76;
  const bounceLanding = step => bounceWindup + bounceTravel + step * bounceCycle;
  const atomicDetonation = 780;
  const atomicEcho = 290;
  const atomicWaveSpeed = .00402;
  const atomicDuration = 1320;
  const atomicArt = {};
  const atomicClips = new Map();
  for (const color of Object.keys(palette)) {
    const image = new Image();
    image.src = 'art-' + color + '.webp';
    atomicArt[color] = image;
  }
  const bouncingArt = new Image();
  bouncingArt.src = 'art-bouncing-bonbon.webp';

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
    for (const { cx, cy, x, y, delay, tint, bend, vivid } of paths) {
      const start = Math.max(12, delay - (vivid ? 340 : 230));
      const progress = (elapsed - start) / (delay - start);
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
      const span = tip - tail;
      const controlX = sx + span * ((1 - tail) * (mx - cx) + tail * (x - mx));
      const controlY = sy + span * ((1 - tail) * (my - cy) + tail * (y - my));
      brush.beginPath();
      brush.moveTo(sx, sy);
      brush.quadraticCurveTo(controlX, controlY, tx, ty);
      const fade = Math.min(1, progress * 4) * Math.max(0, 1 - Math.max(0, progress - 1) / .22);
      brush.globalAlpha = fade * .53;
      brush.lineWidth = vivid ? 9 : 6;
      brush.strokeStyle = tint;
      brush.stroke();
      brush.globalAlpha = fade;
      brush.lineWidth = vivid ? 2.4 : 1.6;
      brush.strokeStyle = '#fff5cb';
      brush.stroke();
      shimmer(tx, ty, vivid ? 7 : 5.5, tint, fade, tip * 4, true);
    }
  }

  function drawBeam(beam, elapsed, puffs) {
    const { axis, x, y, pitch } = beam;
    const row = axis === 'row';
    const fired = elapsed - launchWindup;
    if (fired < 0) {
      const fizz = elapsed / launchWindup;
      for (let i = 0; i < 12; i++) {
        const angle = i * 2.4 + fizz;
        const radius = pitch * fizz * (.28 + (i % 4) * .14);
        shimmer(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius,
          pitch * (.045 + .065 * fizz), i % 2 ? '#fff0b6' : beam.tint, fizz, angle, i % 3 === 0);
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
    const trailWidth = pitch * (.27 + after * .41);
    const gradient = row
      ? brush.createLinearGradient(0, cross - trailWidth, 0, cross + trailWidth)
      : brush.createLinearGradient(cross - trailWidth, 0, cross + trailWidth, 0);
    gradient.addColorStop(0, 'transparent');
    gradient.addColorStop(.29, beam.tint + 'a0');
    gradient.addColorStop(.5, '#fff3ce');
    gradient.addColorStop(.71, beam.tint + 'a0');
    gradient.addColorStop(1, 'transparent');
    const start = pivot * (1 - front);
    const end = pivot + (span - pivot) * front;
    brush.globalAlpha = opacity * .84;
    brush.fillStyle = gradient;
    if (row) brush.fillRect(start, cross - trailWidth, end - start, 2 * trailWidth);
    else brush.fillRect(cross - trailWidth, start, 2 * trailWidth, end - start);

    const lift = Math.max(0, 1 - fired / 370);
    if (lift) {
      const plume = pitch * (.38 + (1 - lift) * .61);
      smokePuff(x, y, plume, lift * Math.min(1, fired / 38) * .82);
      const flash = plume * .8;
      brush.globalAlpha = lift ** 2 * .62;
      brush.drawImage(hitTexture(beam.tint), x - flash, y - flash, flash * 2, flash * 2);
    }
    for (const head of [start, end]) {
      for (let i = 1; i <= puffs; i++) {
        const behind = i / (puffs + 1);
        const along = head + (pivot - head) * behind;
        const wobble = Math.sin(i * 2.47 + fired * .012) * pitch * (.11 + behind * .19);
        const radius = pitch * (.26 + behind * .54 + after * .34);
        smokePuff(row ? along : cross + wobble, row ? cross + wobble : along,
          radius, opacity * (.82 - behind * .33) * Math.min(1, progress * 4));
        if (i % 2 === 0) {
          smokePuff(row ? along : cross - wobble * 2, row ? cross - wobble * 2 : along,
            radius * .74, opacity * .56 * Math.min(1, progress * 4));
        }
        const bubble = pitch * (.055 + (i % 3) * .029);
        brush.beginPath();
        brush.arc(row ? along : cross - wobble * 2, row ? cross - wobble * 2 : along, bubble, 0, Math.PI * 2);
        brush.lineWidth = Math.max(1, bubble * .22);
        brush.globalAlpha = opacity * Math.min(1, progress * 5);
        brush.strokeStyle = i % 2 ? '#fff4cd' : beam.tint;
        brush.stroke();
        if (i % 2 === 0) shimmer(row ? along : cross - wobble, row ? cross - wobble : along,
          pitch * .083, '#fff0ae', opacity, wobble, true);
      }
      if (progress < .99) {
        const spin = progress * 7 * (head === start ? -1 : 1);
        drawCap(row ? head : cross, row ? cross : head, pitch * .23, spin, 1);
      }
    }
  }

  function bonbonPosition(from, to, progress, pitch) {
    const x = from.x + (to.x - from.x) * progress;
    const y = from.y + (to.y - from.y) * progress;
    const crest = Math.sin(Math.PI * progress);
    const lift = Math.min(pitch * 1.62, pitch * .68 + Math.abs(from.x - to.x) * .2);
    // Leave room for the candy near the top edge while keeping a curved path.
    return { x, y: y - Math.min(lift * crest, Math.max(0, y - pitch * .41) * crest ** .45) };
  }

  function drawBonbonTrail(points, hop, travel, pitch) {
    const linger = 285;
    for (let step = Math.max(0, hop - 1); step <= hop; step++) {
      const time = travel - step * bounceCycle;
      const latest = Math.min(time, bounceTravel);
      const earliest = Math.max(0, time - linger);
      if (latest <= earliest) continue;
      const from = points[step], to = points[step + 1];
      const samples = Array.from({ length: 13 }, (_, i) => {
        const at = earliest + (latest - earliest) * i / 12;
        return { ...bonbonPosition(from, to, at / bounceTravel, pitch),
          glow: (1 - (time - at) / linger) ** 1.35 };
      });
      brush.save();
      brush.lineCap = 'round';
      for (let i = 1; i < samples.length; i++) {
        const prev = samples[i - 1], next = samples[i];
        brush.beginPath();
        brush.moveTo(prev.x, prev.y);
        brush.lineTo(next.x, next.y);
        brush.globalAlpha = next.glow * .42;
        brush.lineWidth = pitch * (.06 + next.glow * .16);
        brush.strokeStyle = '#ff67af';
        brush.stroke();
        brush.globalAlpha = next.glow * .83;
        brush.lineWidth = pitch * (.025 + next.glow * .036);
        brush.strokeStyle = '#fff3c7';
        brush.stroke();
      }
      // Anchor the glitter to positions along the route so it fades in place.
      for (let at = Math.ceil(earliest / 36) * 36; at <= latest; at += 36) {
        const point = bonbonPosition(from, to, at / bounceTravel, pitch);
        const glow = 1 - (time - at) / linger;
        const side = at % 72 ? 1 : -1;
        shimmer(point.x, point.y + side * pitch * .13,
          pitch * (.042 + glow * .075), side > 0 ? '#e7ff9a' : '#fff3c7',
          glow ** 1.4, at * .027, side > 0);
      }
      brush.restore();
    }
  }

  function drawBonbon(points, elapsed, pitch) {
    const travel = elapsed - bounceWindup;
    const hop = Math.min(Math.floor(travel / bounceCycle), points.length - 2);
    const tint = '#ff9bbf';
    if (hop >= 0) drawBonbonTrail(points, hop, travel, pitch);
    for (let i = 1; i < points.length; i++) {
      const age = elapsed - bounceLanding(i - 1);
      const impact = age / 560;
      if (impact < 0 || impact >= 1) continue;
      const { x, y, tint: candyTint } = points[i];
      const spread = 1 - (1 - impact) ** 2.2;
      const alpha = (1 - impact) ** 1.55;
      const burst = pitch * (.43 + .76 * spread);
      brush.globalAlpha = Math.max(0, 1 - age / 235) ** 1.6 * .93;
      brush.drawImage(hitTexture('#ff8e87'), x - burst, y - burst, burst * 2, burst * 2);
      for (let ring = 0; ring < 2; ring++) {
        const ripple = (age - ring * 76) / 460;
        if (ripple < 0 || ripple >= 1) continue;
        const radius = pitch * (.23 + (ring ? 1.05 : 1.35) * (1 - (1 - ripple) ** 2));
        brush.globalAlpha = (1 - ripple) ** 1.65;
        brush.strokeStyle = ring ? '#bcff73' : '#fff3b0';
        brush.lineWidth = pitch * (.10 - ripple * .074);
        brush.beginPath();
        brush.ellipse(x, y + pitch * .13, radius, radius * .52, 0, 0, 2 * Math.PI);
        brush.stroke();
      }
      for (let n = 0; n < 15; n++) {
        const angle = n * Math.PI * 2 / 15 + i;
        const reach = pitch * (.13 + spread * (1.07 + (n % 4) * .22));
        const px = x + Math.cos(angle) * reach;
        const py = y + Math.sin(angle) * reach * .69 - pitch * Math.sin(impact * Math.PI) * .52 + pitch * impact ** 2 * .56;
        if (n % 3 === 0) smokePuff(px, py, pitch * (.22 + spread * .30), alpha * .69);
        const glint = n % 3 === 1;
        shimmer(px, py, pitch * (.22 - impact * .16), glint ? '#e9ff9e' : candyTint, alpha, angle + impact * 3, glint);
      }
    }
    const beat = travel - hop * bounceCycle;
    const contact = Math.max(0, (beat - bounceTravel) / bounceRest);
    const fade = hop === points.length - 2 ? Math.max(0, 1 - Math.max(0, contact - .36) / 1.15) : 1;
    if (hop < 0 || !fade) return;
    const from = points[hop], to = points[hop + 1];
    const progress = Math.min(1, beat / bounceTravel);
    const tip = bonbonPosition(from, to, progress, pitch);
    const radius = pitch * (.32 + .085 * Math.sin(progress * Math.PI));
    const size = radius * 2;
    brush.globalAlpha = fade * .68;
    brush.drawImage(hitTexture(tint), tip.x - size, tip.y - size, size * 2, size * 2);
    if (!bouncingArt.naturalWidth) return;
    brush.save();
    const squash = progress < 1 ? .19 * Math.max(0, 1 - progress * 7)
      : .19 + .16 * Math.sin(Math.PI * Math.min(1, contact));
    const stretch = Math.sin(progress * Math.PI) * .16;
    brush.translate(tip.x, tip.y + radius * (squash - stretch));
    brush.rotate(Math.sign(to.x - from.x) * .36 * Math.sin(2 * Math.PI * progress));
    brush.scale(1 + squash - stretch * .5, 1 - squash + stretch);
    brush.globalAlpha = fade;
    brush.drawImage(bouncingArt, -radius, -radius, size, size);
    brush.restore();
  }

  function chargeJawbreaker(candy, pitch, delay) {
    const frames = Array.from({ length: 57 }, (_, i) => {
      // Retain the full lift and swell while playing the charge a little faster.
      const elapsed = i / 56 * .93;
      const lift = 1 - (1 - Math.max(0, Math.min(1, (elapsed - .07) / .32))) ** 3;
      const tension = Math.max(0, Math.min(1, (elapsed - .24) / .45));
      const swell = Math.max(0, (elapsed - .42) / .51) ** 1.7;
      const tremor = elapsed * (42 + 29 * elapsed);
      return {
        translate: `${Math.sin(tremor) * tension * pitch * .058}px ${pitch * (-.25 * lift + Math.sin(tremor * 1.39) * tension * .04)}px`,
        rotate: `${Math.sin(tremor) * tension * .097}rad`,
        scale: 1 + .37 * swell + Math.sin(tremor * 1.23) * .027 * tension
      };
    });
    animate(candy, frames, atomicDetonation, 'linear', delay);
  }

  function atomicGlow(x, y, radius, tint, alpha) {
    brush.globalAlpha = alpha;
    brush.drawImage(hitTexture(tint), x - radius, y - radius, radius * 2, radius * 2);
  }

  function atomicRing(x, y, radius, tint, alpha, thickness) {
    if (radius <= 0 || alpha <= 0) return;
    brush.beginPath();
    brush.arc(x, y, radius, 0, Math.PI * 2);
    brush.strokeStyle = tint;
    brush.globalAlpha = alpha;
    brush.lineWidth = thickness;
    brush.stroke();
  }

  function drawJawbreaker({ x, y }, elapsed, pitch) {
    const age = elapsed - atomicDetonation;
    brush.save();
    if (age < 0) {
      const charge = elapsed / atomicDetonation;
      const ready = Math.min(1, elapsed / 65);
      atomicGlow(x, y, pitch * (.44 + charge * .82), '#ff7943', ready * .18 + charge * .38);
      atomicRing(x, y, pitch * (.27 + charge ** 2 * .39), '#fff2ce', charge ** 2 * .4, pitch * .035);
      atomicGlow(x, y - pitch * .22, pitch * (.50 + charge * .35), '#b47dff', charge ** 2 * .44);
      brush.restore();
      return;
    }

    const fog = Math.min(1, age / 90) * Math.max(0, 1 - age / 940) ** 1.55;
    if (fog > 0) {
      const spread = 1 - Math.max(0, 1 - age / 940) ** 3;
      for (let i = 0; i < 18; i++) {
        const angle = i * Math.PI / 9 + .16 + spread * .12;
        const distance = pitch * (.23 + 1.12 * spread) * (.78 + (i % 5) * .067);
        const radius = pitch * (.29 + spread * .42) * (.74 + (i % 4) * .15);
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;
        atomicGlow(x + dx, y + dy, radius, '#442047', fog * .46);
        atomicGlow(x + dx * .91, y + dy * .91 - pitch * .04, radius * .92,
          i % 3 ? '#ce7569' : '#ffd5a5', fog * .54);
      }
    }

    brush.globalCompositeOperation = 'lighter';
    const first = Math.max(0, 1 - age / 950) ** 1.35;
    const flash = Math.max(0, 1 - age / 280) ** 2.2;
    const radius = pitch * (.145 + age * atomicWaveSpeed);
    if (first > 0) {
      atomicGlow(x, y, pitch * (1 + Math.min(1, age / 240) * 1.15), '#ff7943', first * .48);
      atomicRing(x, y, radius, '#ff7943', first * .66, pitch * .31);
      atomicRing(x, y, radius, '#ffac65', first * .91, pitch * .10);
      atomicRing(x, y, radius + pitch * .02, '#fff2ce', first * .86, pitch * .028);
    }
    if (flash > 0) {
      const reach = pitch * (1.7 + Math.min(1, age / 220) * 2);
      const rays = brush.createRadialGradient(x, y, 0, x, y, reach);
      rays.addColorStop(0, '#fffadf');
      rays.addColorStop(.43, '#ffbd74b0');
      rays.addColorStop(1, '#ffbd7400');
      brush.fillStyle = rays;
      brush.globalAlpha = flash * .84;
      brush.beginPath();
      for (let i = 0; i < 15; i++) {
        const angle = i * 2 * Math.PI / 15 + .22;
        const length = reach * (.63 + (i % 5) * .10);
        brush.moveTo(x, y);
        brush.lineTo(x + Math.cos(angle - .045) * length, y + Math.sin(angle - .045) * length);
        brush.lineTo(x + Math.cos(angle + .045) * length, y + Math.sin(angle + .045) * length);
        brush.closePath();
      }
      brush.fill();
      atomicGlow(x, y, pitch * .85, '#fff2ce', flash * .88);
    }
    const echo = age - atomicEcho;
    if (echo >= 0 && echo < 1020) {
      const fade = (1 - echo / 1020) ** 1.55;
      const aftershock = pitch * (.104 + echo * .00519);
      atomicGlow(x, y, pitch * (1 + Math.min(1, echo / 350) * 1.25), '#b47dff', fade * .37);
      atomicRing(x, y, aftershock - pitch * .083, '#872ce7', fade * .53, pitch * .50);
      atomicRing(x, y, aftershock, '#b47dff', fade * .83, pitch * .16);
      atomicRing(x, y, aftershock + pitch * .04, '#ffe4ff', fade * .76, pitch * .042);
      atomicRing(x, y, aftershock - pitch * .29, '#f57acb', fade * .42, pitch * .062);
    }
    brush.restore();
  }

  function atomicFragments(color) {
    if (atomicClips.has(color)) return atomicClips.get(color);
    const image = atomicArt[color];
    if (!image?.naturalWidth) return [];
    const cuts = [[16,16,1], [28,14,.68], [33,23,1.12], [23,24,.83],
      [15,27,.76], [21,35,1.05], [30,32,.9], [25,19,.62]];
    const fragments = cuts.map(([x, y, scale], i) => {
      const chip = document.createElement('canvas');
      chip.width = chip.height = 28;
      const ctx = chip.getContext('2d');
      ctx.scale(2, 2);
      ctx.translate(7, 7);
      ctx.rotate(i * .69);
      ctx.scale(scale, scale);
      ctx.beginPath();
      ctx.moveTo(-5, -1);
      ctx.lineTo(-2, -4);
      ctx.lineTo(4.5, -3.3);
      ctx.lineTo(5.4, 1);
      ctx.lineTo(.7, 4.7);
      ctx.lineTo(-3.2, 3.5);
      ctx.closePath();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = palette[color];
      ctx.fill();
      ctx.drawImage(image, -x, -y, 48, 48);
      ctx.restore();
      ctx.lineWidth = .65;
      ctx.strokeStyle = '#210e2cbb';
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-4.7, -1);
      ctx.lineTo(-2, -3.7);
      ctx.lineTo(4.1, -3);
      ctx.lineWidth = 1;
      ctx.strokeStyle = '#fff4d3ac';
      ctx.stroke();
      return chip;
    });
    atomicClips.set(color, fragments);
    return fragments;
  }

  function drawAtomicFragments({ x, y, color, heading }, age, pitch) {
    if (age < 0 || age >= 900) return;
    const seed = (x + y) / pitch * 1.58;
    const pieces = atomicFragments(color);
    for (let i = 0; i < pieces.length; i++) {
      const p = age / (600 + i % 4 * 100);
      if (p >= 1) continue;
      const angle = heading + (i - 3.5) * .34 + Math.sin(seed + i) * .16;
      const travel = (5 + (1 - (1 - p) ** 3) * (32 + i % 5 * 10)) * pitch / 48;
      const arc = Math.sin(p * Math.PI) * (8 + i % 3 * 5) * pitch / 48;
      const size = (20 - i % 3 * 3 - p * 4) * pitch / 48;
      brush.save();
      brush.translate(x + Math.cos(angle) * travel, y + Math.sin(angle) * travel - arc + pitch * .5 * p * p);
      brush.rotate(seed + i * .67 + (i % 2 ? 1 : -1) * p * 5.5);
      brush.globalAlpha = 1 - Math.max(0, (p - .47) / .53);
      brush.drawImage(pieces[i], -size / 2, -size / 2, size, size);
      brush.restore();
    }
  }

  function drawCherryBurst({ x, y }, elapsed, pitch) {
    const age = elapsed - bombIgnition;
    if (age < 0) {
      const charge = elapsed / bombIgnition;
      shimmer(x + pitch * .23, y - pitch * .31, pitch * (.09 + .14 * charge), '#fff0ae', charge, charge * 4, true);
      return;
    }
    if (age > 960) return;
    const t = age / 960;
    const swell = 1 - (1 - t) ** 3;
    const fade = (1 - t) ** 1.56;
    const radius = pitch * (.56 + 3.15 * swell);
    brush.globalAlpha = .89 * fade;
    brush.drawImage(hitTexture('#ff487c'), x - radius, y - radius, radius * 2, radius * 2);
    const core = pitch * (.67 + swell * .68);
    brush.globalAlpha = Math.max(0, 1 - age / 260) * .84;
    brush.drawImage(hitTexture('#ffbe80'), x - core, y - core, core * 2, core * 2);
    for (let i = 0; i < 16; i++) {
      const angle = i * Math.PI / 8 + .15;
      const reach = radius * (.56 + (i % 3) * .13);
      const px = x + Math.cos(angle) * reach;
      const py = y + Math.sin(angle) * reach - pitch * .17 * swell;
      if (i % 2 === 0) smokePuff(px, py, pitch * (.32 + .55 * swell), fade * .8);
      shimmer(px, py, pitch * (.34 - t * .27), i % 2 ? '#ff689b' : '#ffe3a2', fade, angle, true);
    }
    for (let i = 0; i < 3; i++) {
      const ring = (age - i * 86) / 690;
      if (ring < 0 || ring >= 1) continue;
      brush.globalAlpha = (1 - ring) ** 2 * .93;
      brush.strokeStyle = ['#fff1c6', '#ff6d9a', '#ffc780'][i];
      brush.lineWidth = pitch * (.14 - ring * .105);
      brush.beginPath();
      brush.arc(x, y, pitch * (.35 + 2.65 * (1 - (1 - ring) ** 2)), 0, Math.PI * 2);
      brush.stroke();
    }
  }

  const rainbowSpectrum = ['#ff659e', '#ffac60', '#ffeb78', '#a5f68c', '#70eff1', '#789bff', '#d49aff'];
  const rainbowIgnition = 175;
  const rainbowDuration = 1160;
  const rainbowSpeed = .014;

  function drawPrismWave({ x, y }, elapsed, pitch) {
    const age = elapsed - rainbowIgnition;
    if (age > rainbowDuration) return;
    const sector = Math.PI * 2 / rainbowSpectrum.length;
    if (age < 0) {
      const charge = Math.max(0, elapsed / rainbowIgnition);
      for (let i = 0; i < rainbowSpectrum.length; i++) {
        const angle = i * sector - charge * 3.8;
        const radius = pitch * (1.2 - charge * .78);
        shimmer(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius,
          pitch * (.06 + .18 * charge), rainbowSpectrum[i], charge, angle, true);
      }
      return;
    }
    const t = age / rainbowDuration;
    const turn = age * .0048;
    const fade = Math.min(1, (age + 35) / 85) * (1 - Math.max(0, (t - .16) / .84)) ** 1.35;
    const bloom = pitch * (.33 + age * rainbowSpeed);
    brush.globalAlpha = fade * .76;
    const core = pitch * (.9 + t * 1.75);
    brush.drawImage(hitTexture('#d5a4ff'), x - core, y - core, core * 2, core * 2);
    for (let ring = 0; ring < 3; ring++) {
      const radius = bloom * [1, .73, .46][ring];
      const phase = turn * (ring === 1 ? -.75 : 1) + ring * sector / 2;
      for (let i = 0; i < rainbowSpectrum.length; i++) {
        const start = phase + i * sector;
        const tint = rainbowSpectrum[i];
        brush.beginPath();
        brush.arc(x, y, radius, start, start + sector * .89);
        brush.strokeStyle = tint;
        brush.globalAlpha = fade * (ring ? .29 : .49);
        brush.lineWidth = pitch * (ring ? .21 : .46);
        brush.stroke();
        brush.globalAlpha = fade * (ring ? .58 : .92);
        brush.lineWidth = pitch * (ring ? .065 : .115);
        brush.stroke();
        if (!ring) {
          brush.strokeStyle = '#fff7df';
          brush.globalAlpha = fade * .76;
          brush.lineWidth = pitch * .029;
          brush.stroke();
        }
        const angle = start + sector * .89;
        shimmer(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius,
          pitch * (ring ? .13 : .25) * (1 - .66 * t), tint, fade, angle, !ring);
      }
    }
  }

  function drawBurst(burst, elapsed) {
    const { hits, paths, particles, beams, pitch, cx, cy, style, power, rocket, bombs, rainbows, spectacle, rareEffects, atomicDebris } = burst;
    const hitTime = elapsed - (rocket ? launchWindup : power ? 110 : 0);
    if (elapsed < 1080) beams.forEach(beam => drawBeam(beam, elapsed, beams.length > 3 ? 6 : 12));
    for (const bomb of bombs) drawCherryBurst(bomb, elapsed, pitch);
    for (const rainbow of rainbows) drawPrismWave(rainbow, elapsed, pitch);
    drawSugarTrails(paths, elapsed);
    for (const { x, y, texture, delay } of hits) {
      const hit = (elapsed - delay) / 280;
      if (hit < 0 || hit >= 1) continue;
      const radius = pitch * (.22 + hit * .58);
      brush.globalAlpha = .8 * (1 - hit) ** 2;
      brush.drawImage(texture, x - radius, y - radius, 2 * radius, 2 * radius);
    }

    if (spectacle && !rareEffects.some(rare => rare.special === 'atomic') && elapsed > 72 && elapsed < 850) {
      const t = (elapsed - 72) / 778;
      const rayLength = Math.hypot(width, height) * (.15 + t * .85);
      brush.globalAlpha = .48 * (1 - t) ** 1.6;
      brush.lineWidth = 1 + 2 * (1 - t);
      for (let ray = 0; ray < 14; ray++) {
        const angle = ray * Math.PI / 7 + t * .48;
        const x = Math.cos(angle);
        const y = Math.sin(angle);
        const inner = rayLength * .42;
        const outer = rayLength * (.73 + (ray % 3) * .135);
        brush.strokeStyle = ray % 2 ? '#ffb8e5' : '#ffe7a7';
        brush.beginPath();
        brush.moveTo(cx + x * inner, cy + y * inner);
        brush.lineTo(cx + x * outer, cy + y * outer);
        brush.stroke();
      }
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

    const wave = (elapsed - (style?.windup ?? 0)) / 730;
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

    for (const { x, y, vx, vy, size, tint, life, rotation, glint, delay } of particles) {
      const age = (elapsed - delay) / life;
      if (age < 0 || age >= 1) continue;
      const travel = 1 - (1 - age) ** 2;
      const px = x + vx * travel;
      const py = y + vy * travel + pitch * .58 * age ** 2;
      const opacity = Math.min(1, age * 15) * (1 - age ** 2);
      shimmer(px, py, size * (1 - .67 * age), tint, opacity, rotation + age * 2, glint);
    }
    for (const chip of atomicDebris) drawAtomicFragments(chip, elapsed - chip.delay, pitch);
    for (const { special, points, from, start } of rareEffects) {
      if (elapsed < start) continue;
      if (special === 'bounce') drawBonbon(points, elapsed - start, pitch);
      else drawJawbreaker(from, elapsed - start, pitch);
    }
  }

  function paintEffects(now) {
    effectFrame = 0;
    brush.clearRect(0, 0, width, height);
    if (!motion() || document.hidden) {
      bursts = [];
      return;
    }
    for (const burst of bursts) burst.start ??= now;
    bursts = bursts.filter(burst => now - burst.start < burst.lifetime);
    for (const burst of bursts) drawBurst(burst, now - burst.start);
    brush.globalAlpha = 1;
    if (bursts.length) effectFrame = requestAnimationFrame(paintEffects);
  }

  function clearEffects(cleared, pieces, cells, details) {
    if (!motion() || !cleared.size) return new Map();
    const { power, spectacle, effect, origin, creations, rocket, wave = 0,
      layer = document.getElementById('board-effects') } = details;
    layer.querySelector('.mega-banner')?.remove();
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
        { translate: '2px', scale: 1.12 }, { translate: '0', scale: 1 }
      ], launchWindup);
    }
    for (const [axis, index] of details.beams || []) addBeam(axis, index);
    const beams = [...beamMap.values()];
    const bombs = fired.filter(index => pieces[index].special === 'burst').map(position);
    const rainbowOrigins = fired.filter(index => pieces[index].special === 'rainbow').map(position);
    const rainbow = rainbowOrigins.length > 0;
    const prism = rainbow || effect === 'star';
    const rareEffects = [];
    const rareImpact = new Map();
    const atomicStrikes = new Map();
    const atomicSources = new Map();
    let lifetime = rainbow ? rainbowIgnition + rainbowDuration : power ? 1250 : 690;
    for (const index of fired) {
      const special = pieces[index].special;
      if (special === 'bounce' || special === 'atomic') {
        const route = engine.specialRoute(pieces, index, special, gridSize);
        const start = rareImpact.get(index) ?? 0;
        const from = position(index);
        const atomic = special === 'atomic';
        if (atomic) {
          atomicStrikes.set(index, start + atomicDetonation);
          chargeJawbreaker(cells[index].firstElementChild, pitch, start);
        }
        rareImpact.set(index, start + (atomic ? atomicDetonation : bounceWindup));
        route.forEach((hit, step) => {
          const point = position(hit);
          const distance = Math.hypot(point.x - from.x, point.y - from.y) / pitch;
          const landing = start + (atomic ? atomicDetonation + Math.max(0, distance - .145) / atomicWaveSpeed
            : bounceLanding(step));
          if (landing < (rareImpact.get(hit) ?? Infinity)) {
            rareImpact.set(hit, landing);
            if (atomic) atomicSources.set(hit, from);
            else atomicSources.delete(hit);
          }
          if (special === 'bounce') cells[hit].classList.add('bounce-impact');
        });
        const points = special === 'bounce' ? [index, ...route].map(hit => ({
          ...position(hit), tint: palette[pieces[hit].color] || '#ffecc0'
        })) : undefined;
        rareEffects.push({ special, start, points, from });
        const duration = special === 'bounce' ? bounceLanding(Math.max(0, route.length - 1)) + 710
          : atomicDetonation + atomicDuration;
        lifetime = Math.max(lifetime, start + duration);
        continue;
      }
      if (special !== 'burst' && special !== 'rainbow') continue;
      const frames = special === 'burst' ? [
        { scale: 1 }, { scale: .85, offset: .4 }, { scale: 1.13, offset: .76 }, { scale: 1 }
      ] : [
        { scale: 1, rotate: '0deg' }, { scale: .87, rotate: '-18deg', offset: .40 }, { scale: 1.19, rotate: '23deg' }
      ];
      animate(cells[index].firstElementChild, frames, special === 'burst' ? bombIgnition : rainbowIgnition, 'ease-out');
    }
    const impact = new Map();
    for (const index of all) {
      const point = position(index);
      const distance = Math.hypot(point.x - cx, point.y - cy) / pitch;
      const beamTime = Math.min(...beams.map(beam => beamImpact(beam, point)));
      const bombTime = Math.min(...bombs.map(bomb =>
        bombIgnition + Math.hypot(point.x - bomb.x, point.y - bomb.y) / pitch * 59));
      const rainbowDistance = rainbow ? Math.min(...rainbowOrigins.map(source =>
        Math.hypot(point.x - source.x, point.y - source.y) / pitch)) : 0;
      const prismTime = rainbow ? rainbowIgnition + Math.max(0, rainbowDistance - .33) / rainbowSpeed
        : prismIgnition + Math.min(223, distance * 32);
      const burstTime = spectacleWindup + Math.min(255, distance * 39);
      const timing = effect === 'hammer' ? 212 : effect === 'paint' ? 224
        : Math.min(beamTime, bombTime, prism ? prismTime : Infinity,
          rareImpact.get(index) ?? (spectacle && !rainbow ? burstTime : Infinity));
      impact.set(index, Math.round(atomicStrikes.get(index) ?? (Number.isFinite(timing)
        ? timing : Math.min(46, distance * 14))));
    }

    const boardClear = cleared.size>=Math.ceil(cells.length*.62);
    const atomic = rareEffects.find(effect => effect.special === 'atomic');
    if (atomic) {
      const strike = atomic.start + atomicDetonation;
      shakeBoard(layer.parentElement, 8.5, strike, true);
    } else if (!wave && (bombs.length || rainbow || boardClear || spectacle || rocket)) {
      const punch = boardClear ? 7 : bombs.length ? 6.3 : rocket ? 5.25 : 5;
      const strike = rocket ? launchWindup
        : bombs.length ? bombIgnition : Math.min(...impact.values());
      shakeBoard(layer.parentElement, punch, strike);
    }

    if (brush) {
      const hits = [];
      const atomicDebris = [...atomicSources].flatMap(([index, source]) => {
        const delay = impact.get(index);
        if (pieces[index].special || creations.has(index) || delay !== Math.round(rareImpact.get(index))) return [];
        const { x, y } = position(index);
        return [{ x, y, delay, color: pieces[index].color, heading: Math.atan2(y - source.y, x - source.x) }];
      });
      for (const { delay } of atomicDebris) lifetime = Math.max(lifetime, delay + 900);
      const particles = [];
      const paths = [];
      const style = effect === 'hammer' ? { tint: '#ffb4da', reach: 1.25, rays: true }
        : effect === 'paint' ? { tint: '#fbb4df', reach: 1.5, rays: true }
        : prism && !rainbow ? { tint: '#ffe197', reach: 4.45, rays: true, windup: 65 }
        : wave ? { tint: ['#cba6ff', '#ffadc9', '#ffd692', '#fff0bc'][wave - 1], reach: 1.45 + wave * .42, rays: wave >= 2 }
        : power && !beams.length && !atomic ? { tint: '#ffe4b8', reach: 1.65, rays: false } : null;

      // Cap the draw work while sampling across the whole board.
      const visibleHits = Math.min(all.length, spectacle ? 29 : 22);
      for (let i = 0; i < visibleHits; i++) {
        const index = all[Math.floor(i * all.length / visibleHits)];
        const { x, y } = position(index);
        const tint = palette[details.color || pieces[index].color] || '#ffecc0';
        const delay = impact.get(index);
        hits.push({ x, y, texture: hitTexture(tint), delay });
        if ((prism || spectacle) && i % (visibleHits > 16 ? 2 : 1) === 0 && delay >= (spectacle ? 230 : prismIgnition)) {
          const spectrum = ['#ff92b5', '#ffd882', '#91edc3', '#9bddff', '#e2aaff'];
          paths.push({ cx, cy, x, y, delay, tint: rainbow || spectacle ? spectrum[i % spectrum.length] : '#ffd363',
            bend: i % 2 ? .25 : -.25, vivid: rainbow });
        }
        const sparkCount = wave ? 5 : all.length <= 2 && power ? 13 : bombs.length || rainbow ? 6 : power ? 4 : 3;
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
        hits, paths, particles, beams: beams.slice(0, 8),
        pitch, cx, cy, style, power, rocket, spectacle, rareEffects, atomicDebris, lifetime,
        bombs: bombs.slice(0, 3), rainbows: rainbowOrigins.slice(0, 3)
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

  function popTiles(cleared, cells, hits) {
    let last;
    let lastHit = -1;
    for (const index of cleared) {
      const tile = cells[index];
      const hit = hits.get(index) || 0;
      tile.classList.remove('cascade-ready');
      tile.style.setProperty('--hit-delay', hit + 'ms');
      tile.classList.add('pop');
      if (hit > lastHit) {
        lastHit = hit;
        last = tile.firstElementChild;
      }
    }
    if (!motion() || !last) return Promise.resolve();
    const pop = last.getAnimations?.().find(animation => animation.animationName === 'pop');
    return pop ? pop.finished.catch(() => {}) : new Promise(resolve => setTimeout(resolve, lastHit + 142));
  }

  function flightFrames(dx, dy, size, direction) {
    const sweep = direction * Math.min(85, Math.max(size * 1.25, Math.abs(dx) * .37));
    const dip = Math.min(68, size * 1.4);
    return Array.from({ length: 17 }, (_, index) => {
      const t = index / 16;
      const u = 1 - t;
      const x = 3 * u * u * t * sweep + 3 * u * t * t * (dx + sweep * .82) + t ** 3 * dx;
      const y = 3 * u * u * t * dip + 3 * u * t * t * dy * .35 + t ** 3 * dy;
      const landing = Math.max(0, (t - .77) / .23);
      return {
        transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${direction * 20 * Math.sin(Math.PI * t)}deg) scale(${1 + .08 * Math.sin(Math.PI * t) - .48 * landing ** 2})`,
        opacity: Math.min(1, t * 20) * (1 - .2 * landing ** 3)
      };
    });
  }

  // Read all the landing and launch positions before adding effects to the DOM.
  function collectionPositions(collection, cells, targets) {
    const origins = new Map();
    const orders = new Map();
    const moving = motion();
    for (const [goal, indices] of collection.goals) {
      const target = targets.querySelector('[data-goal="' + goal + '"]');
      if (!target) continue;
      orders.set(goal, { target, destination: moving ? target.firstElementChild.getBoundingClientRect() : null });
      if (!moving) continue;
      for (const index of indices) {
        if (!origins.has(index)) origins.set(index, cells[index].getBoundingClientRect());
      }
    }
    if (moving) {
      for (const { index } of collection.debris) {
        if (!origins.has(index)) origins.set(index, cells[index].getBoundingClientRect());
      }
    }
    return { origins, orders };
  }

  function collectGoals(collections, { origins, orders }, hits, onArrival) {
    const layer = document.getElementById('order-effects');
    const flights = [];
    for (const [goal, indices] of collections) {
      const order = orders.get(goal);
      if (!order) continue;
      const { target, destination } = order;
      if (!destination) {
        onArrival(target, goal, indices.length);
        continue;
      }
      const icon = target.firstElementChild;
      const steps = Math.min(4, indices.length);
      const ordered = [...indices].sort((a, b) => (hits.get(a) || 0) - (hits.get(b) || 0));
      for (let step = 0; step < steps; step++) {
        const start = Math.floor(step * ordered.length / steps);
        const end = Math.floor((step + 1) * ordered.length / steps);
        const index = ordered[start];
        const from = origins.get(index);
        const x = from.left + from.width / 2;
        const y = from.top + from.height / 2;
        const dx = destination.left + destination.width / 2 - x;
        const dy = destination.top + destination.height / 2 - y;
        const token = document.createElement('span');
        token.className = 'order-flight';
        token.append(icon.cloneNode(true));
        token.style.left = x + 'px';
        token.style.top = y + 'px';
        const size = Math.max(28, Math.min(58, from.width * .93));
        const direction = x < innerWidth * .26 ? 1 : x > innerWidth * .74 ? -1 : (step % 2 ? -1 : 1);
        token.style.setProperty('--flight-size', size + 'px');
        const frames = flightFrames(dx, dy, size, direction);
        const duration = 415 + Math.min(125, Math.hypot(dx, dy) * .22);
        flights.push({ target, goal, count: end - start, token, frames, duration, wait: (hits.get(index) || 0) + 16 + step * 7 });
      }
    }
    layer.append(...flights.map(({ token }) => token));
    return Promise.all(flights.map(({ target, goal, count, token, frames, duration, wait }) =>
      animate(token, frames, duration, 'cubic-bezier(.24,.25,.5,1)', wait).then(() => {
        token.remove();
        onArrival(target, goal, count);
      })));
  }

  function dropDebris(debris, origins, hits, spectacle) {
    if (!motion() || !debris.length) return;
    const layer = document.getElementById('order-effects');
    const fragments = [];
    // The canvas already supplies the sparks on large blasts. Limit the
    // overlapping DOM animations while the board refills.
    const tiles = Math.min(debris.length, spectacle ? 6 : 12);
    const segments = spectacle ? 8 : 12;
    for (let i = 0; i < tiles; i++) {
      const { index, color } = debris[Math.floor(i * debris.length / tiles)];
      const from = origins.get(index);
      const x = from.left + from.width / 2;
      const y = from.top + from.height / 2;
      for (let side = -1; side <= 1; side += 2) {
        const chip = document.createElement('i');
        chip.className = 'candy-fragment';
        chip.style.left = x + 'px';
        chip.style.top = y + 'px';
        chip.style.setProperty('--shard', palette[color] || '#ffecc0');
        chip.style.width = Math.max(8, from.width * (side === 1 ? .37 : .27)) + 'px';
        chip.classList.toggle('sliver', side < 0);
        const spread = from.width * (.78 + i % 4 * .23);
        const dx = Math.max(14 - x, Math.min(innerWidth - 14 - x, side * spread));
        const dy = Math.max(35, innerHeight - y + 25);
        const lift = Math.min(175, from.width * (side === 1 ? 2.3 : 3.1));
        const spin = side * (265 + i % 6 * 38);
        const duration = 535 + Math.min(270, dy * .43) + (side === 1 ? 0 : 66);
        const frames = Array.from({ length: segments + 1 }, (_, step) => {
          const t = step / segments;
          const drift = dx * (1 - (1 - t) ** 2) + Math.sin(t * Math.PI * 2) * dx * .24;
          const fall = (dy + lift) * t ** 2 - lift * t;
          return {
            transform: `translate3d(${drift}px, ${fall}px, 0) translate(-50%, -50%) rotate(${spin * t}deg) scale(${.94 + Math.sin(t * Math.PI * 3) * .14})`,
            opacity: Math.min(1, t * 14) * (1 - .52 * t ** 3)
          };
        });
        fragments.push({ chip, frames, duration, wait: (hits.get(index) || 0) + 22 });
      }
    }
    // Don't accumulate presentation particles during fast clears.
    const present = [...layer.querySelectorAll('.candy-fragment')];
    for (const old of present.slice(0, Math.max(0, present.length + fragments.length - 32))) old.remove();
    layer.append(...fragments.map(({ chip }) => chip));
    for (const { chip, frames, duration, wait } of fragments) {
      animate(chip, frames, duration, 'linear', wait).then(() => chip.remove());
    }
  }

  function announce(caption) {
    if (!motion()) return;
    const layer = document.getElementById('board-effects');
    layer.querySelector('.mega-banner')?.remove();
    const callout = document.createElement('span');
    callout.className = 'mega-banner';
    const title = document.createElement('span');
    title.className = 'mega-title';
    for (const [index, word] of caption.split(' ').entries()) {
      if (index) title.append(' ');
      const part = document.createElement('span');
      part.style.setProperty('--word-wait', (index * 53) + 'ms');
      part.textContent = word;
      title.append(part);
    }
    callout.append(title);
    layer.append(callout);
    setTimeout(() => callout.remove(), 1440);
  }

  function shuffleEffects() {
    if (!motion()) return;
    const layer = document.getElementById('board-effects');
    layer.querySelector('.mega-banner')?.remove();
    const swirl = document.createElement('i');
    swirl.className = 'shuffle-swish';
    layer.append(swirl);
    setTimeout(() => swirl.remove(), 610);
  }

  function sugarBurst(layer, x, y, colors, count, reach, wait = 0) {
    if (!motion() || document.hidden || !layer.animate) return;
    const burst = document.createElement('span');
    burst.className = 'sugar-burst';
    burst.style.left = x;
    burst.style.top = y;
    const ring = document.createElement('span');
    ring.className = 'sugar-ring';
    ring.style.color = colors[0];
    const sparks = Array.from({ length: count }, (_, index) => {
      const spark = document.createElement('span');
      spark.className = 'sugar-spark';
      spark.style.color = colors[index % colors.length];
      return spark;
    });
    burst.append(ring, ...sparks);
    layer.append(burst);
    const duration = reach > 40 ? 790 : 470;
    const expansion = reach / 12;
    const animations = [animate(ring, [
      { scale: .35, opacity: 0 },
      { scale: expansion * .5, opacity: .86, offset: .24 },
      { scale: expansion * .8, opacity: .48, offset: .56 },
      { scale: expansion, opacity: 0 }
    ], duration * .7, 'ease-out', wait)];
    for (const [index, spark] of sparks.entries()) {
      const angle = index * 360 / count - 90;
      const distance = reach * (index % 3 === 0 ? .78 : 1);
      const ray = 'rotate(' + angle + 'deg) translateX(';
      animations.push(animate(spark, [
        { transform: ray + '3px) scale(.3)', opacity: 0 },
        { transform: ray + distance * .55 + 'px) scale(1)', opacity: 1, offset: .26 },
        { transform: ray + distance * .84 + 'px) scale(.85)', opacity: .86, offset: .64 },
        { transform: ray + distance + 'px) scale(.2)', opacity: 0 }
      ], duration + (index % 3) * 38, 'linear', wait));
    }
    Promise.all(animations).then(() => burst.remove());
  }

  function goalFilled(check, flavor) {
    if (!motion()) return;
    const box = check.getBoundingClientRect();
    const colors = ['#fff1b5', '#baffde', palette[flavor] || '#a6dcff'];
    sugarBurst(document.getElementById('order-effects'), box.left + box.width / 2 + 'px',
      box.top + box.height / 2 + 'px', colors, 6, 19);
    animate(check, [{ scale: .74 }, { scale: 1.28, offset: .34 }, { scale: 1 }], 320);
  }

  function orderFilled(badge) {
    if (!motion()) return;
    const box = badge.getBoundingClientRect();
    const layer = document.getElementById('order-effects');
    const y = box.top + box.height / 2 + 'px';
    sugarBurst(layer, (box.left - 9) + 'px', y, ['#ffe09f', '#fff5d4', '#f69dcc'], 7, 25);
    sugarBurst(layer, (box.right + 9) + 'px', y, ['#ffe09f', '#fff5d4', '#9feecf'], 7, 25, 65);
    animate(badge, [
      { boxShadow: '0 0 0 0 #ffdb9840' },
      { boxShadow: '0 0 15px 2px #ffe6aa90', offset: .3 },
      { boxShadow: '0 0 0 0 #ffdb9800' }
    ], 510);
  }

  function districtFireworks(layer) {
    sugarBurst(layer, '20%', '53%', ['#ffe094', '#ffeef5', '#f7a0d4'], 10, 49, 110);
    sugarBurst(layer, '81%', '63%', ['#fff1ae', '#a8f1d9', '#bea8ff'], 10, 44, 295);
  }

  function celebrate(layer, slots, starStarts) {
    if (!motion()) return;
    const palette = ['#ffb946', '#ffe6a3', '#ef75a8', '#caa4ff', '#79dfbe'];
    const bursts = [8, 12, 21];
    const stars = starStarts.length;
    for (let star = 0; star < stars; star++) {
      const landing = starStarts[star] + 442;
      sugarBurst(slots[star], '50%', '50%', ['#ffe08b', '#fff7df', '#ff9bcd'], 10 + star * 3, 34 + star * 6, landing);
      for (let i = 0; i < bursts[star]; i++) {
        const piece = document.createElement('i');
        const spread = 24 + stars * 9;
        const drift = (Math.random() - .5) * spread * 2.8;
        piece.style.setProperty('--x', (32 + star * 18 + (Math.random() - .5) * 15) + '%');
        piece.style.setProperty('--drift', drift + 'px');
        piece.style.setProperty('--rise', -(26 + Math.random() * (28 + stars * 14)) + 'px');
        piece.style.setProperty('--wait', (landing + Math.random() * 105) + 'ms');
        piece.style.setProperty('--spin', (Math.random() < .5 ? -1 : 1) * (140 + Math.random() * 210) + 'deg');
        piece.style.setProperty('--flavor', palette[(i + star) % palette.length]);
        layer.append(piece);
      }
    }
  }

  document.addEventListener('shop-ready', () => {
    const warmCanvas = () => {
      if (effectCanvas || !motion() || document.hidden) return;
      const layer = document.getElementById('board-effects');
      const box = layer.getBoundingClientRect();
      if (!box.width || !box.height) return;
      prepareCanvas(layer, box);
      for (const tint of Object.values(palette)) hitTexture(tint);
    };
    if (window.requestIdleCallback) window.requestIdleCallback(warmCanvas);
    else setTimeout(warmCanvas, 100);
  }, { once: true });

  document.addEventListener('visibilitychange', () => {
    if (!context) return;
    if (document.hidden) context.suspend().catch(() => {});
    else if (!settings.muted) context.resume().catch(() => {});
    syncMusic();
  });

  return { update, motion, unlock, chime, cascadeSound, clearSound, haptic, animate, resetEffects, clearBoardEffects, announce, collectionPositions, collectGoals, dropDebris, clearEffects, popTiles, shuffleEffects, goalFilled, orderFilled, districtFireworks, celebrate };
})();
