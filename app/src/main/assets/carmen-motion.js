'use strict';

function createCarmenMotion(stage, canIdle) {
  const eyeArt = `<svg class="carmen-layer carmen-lids" viewBox="0 0 384 384" aria-hidden="true">
    <defs><linearGradient id="carmen-skin-l" x2="0" y2="1"><stop stop-color="#f5a361"/><stop offset="1" stop-color="#f6ab71"/></linearGradient><linearGradient id="carmen-skin-r" x2="0" y2="1"><stop stop-color="#f9a96a"/><stop offset="1" stop-color="#ffb275"/></linearGradient></defs>
    <g class="lid" style="transform-origin:174px 117px"><path d="M155 132 Q167 107 193 115 Q199 118 202 128 Q181 130 155 132Z" fill="url(#carmen-skin-l)"/><path d="M155 131 Q179 130 200 126" fill="none" stroke="#502d22" stroke-width="2.3" stroke-linecap="round"/></g>
    <g class="lid" style="transform-origin:241px 111px"><path d="M221 122 Q232 99 253 108 Q260 112 261 118 Q242 119 221 122Z" fill="url(#carmen-skin-r)"/><path d="M221 121 Q242 118 259 116" fill="none" stroke="#502d22" stroke-width="2.3" stroke-linecap="round"/></g>
  </svg>`;
  function sleeve() {
    return `<defs><linearGradient id="carmen-cuff" x1="0" y1="0" x2=".8" y2="1">
        <stop stop-color="#d33152"/><stop offset=".5" stop-color="#c42646"/><stop offset="1" stop-color="#8d1634"/>
      </linearGradient></defs>
      <path class="sleeve" fill="none" stroke="#581a26" stroke-width="19" stroke-linecap="round"/>
      <path class="sleeve" fill="none" stroke="url(#carmen-cuff)" stroke-width="15.6" stroke-linecap="round"/>
      <path class="sleeve-edge" fill="none" stroke="#ee6b75" stroke-width="1.7" stroke-linecap="round" opacity=".5"/>`;
  }
  const sprites = {
    think: {width:43,height:59,cuff:[33,55],wrist:[-11,-25]},
    fist: {width:43,height:76,cuff:[17.2,70.5]}
  };
  const straightSleeve = `<defs>
    <linearGradient id="pump-sleeve-color" x1="0%" x2="100%" y1="0%" y2="0%">
      <stop stop-color="#8b1831"/><stop offset=".42" stop-color="#c12746"/><stop offset=".77" stop-color="#d33250"/><stop offset="1" stop-color="#a71933"/>
    </linearGradient>
  </defs><g class="cuff-extension">
    <path d="M-12 -5 Q0 -8 11 -4 L13 4 L13 35 Q0 38 -13 35 L-13 4Z"
      fill="url(#pump-sleeve-color)" stroke="#631d2c" stroke-width="1.35" stroke-linejoin="round"/>
    <path d="M6 6 V30" fill="none" stroke="#ea5b6d" stroke-width="1.1" opacity=".35" stroke-linecap="round"/>
  </g>`;
  function armArt(sprite) {
    const {width,height,cuff,wrist}=sprites[sprite];
    const image=`<image href="carmen-${sprite}.webp" width="${width}" height="${height}" x="${-cuff[0]}" y="${-cuff[1]}"/>`;
    const parts=wrist ? `<defs>
        <clipPath id="carmen-think-forearm"><path d="M-20 -20 L-3 -32 H12 V8 H-20Z"/></clipPath>
        <clipPath id="carmen-think-hand"><path d="M-36 -58 H10 V-31 L-20 -17 H-36Z"/></clipPath>
      </defs>
      <g clip-path="url(#carmen-think-forearm)">${image}</g>
      <g class="wrist" clip-path="url(#carmen-think-hand)">${image}</g>` : straightSleeve+image;
    const upper=wrist?`<svg class="carmen-layer carmen-arm-back" viewBox="0 0 162 162" aria-hidden="true">${sleeve()}</svg>`:'';
    return upper+`<svg class="carmen-layer carmen-arm-front" viewBox="0 0 162 162" aria-hidden="true"><g class="forearm">${parts}</g></svg>`;
  }

  const base = stage.querySelector('.carmen-base');
  const thumb = stage.querySelector('.carmen-cheer');
  const poses = {
    blink: addPose(eyeArt),
    think: addPose(armArt('think')),
    fist: addPose(armArt('fist'))
  };
  const spritesReady = { think: false, fist: false, thumb: false };
  for (const pose of ['think', 'fist', 'thumb']) {
    const image = pose === 'thumb' ? thumb : new Image();
    if (pose !== 'thumb') image.src = 'carmen-' + pose + '.webp';
    const ready = () => { spritesReady[pose] = image.naturalWidth > 0; };
    if (image.decode) image.decode().then(ready, () => {});
    else if (image.complete) ready();
    else image.addEventListener('load', ready, { once: true });
  }

  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const durations = { blink: 550, think: 2850, fist: 1540 };
  const blinkSway = [[0, 0], [220, -1.2], [450, .95], [680, -.65], [890, .4], [1150, 0]];
  const clamp = value => Math.max(0, Math.min(value, 1));
  const ease = value => { const t = clamp(value); return t * t * (3 - 2 * t); };
  const arc = (t, a, b, c, d) => ease((t - a) / (b - a)) * (1 - ease((t - c) / (d - c)));
  const mix = (a, b, t) => a + (b - a) * t;
  let reaction;
  let animationFrame;
  let thumbTimer;
  let idleTimer;
  const idleCycle = [
    { at: 4000, kind: 'blink' },
    { at: 9000, kind: 'blink', sway: true },
    { at: 14000, kind: 'think' }
  ];
  const activePointers = new Set();
  let idleSince;
  let idleIndex = 0;
  let lastFistAt = -Infinity;

  function addPose(markup) {
    const template = document.createElement('template');
    template.innerHTML = markup;
    const layers = [...template.content.children];
    const find = selector => template.content.querySelector(selector);
    const result = {
      layers, lids: [...template.content.querySelectorAll('.lid')],
      sleeve: [...template.content.querySelectorAll('.sleeve')],
      sleeveEdge: find('.sleeve-edge'), forearm: find('.forearm'),
      wrist: find('.wrist'), extension: find('.cuff-extension')
    };
    for (const layer of layers) layer.setAttribute('hidden', '');
    stage.append(template.content);
    return result;
  }

  function poseArm(pose, { elbowX, elbowY, angle, wristAngle = 0, visible, mirrored = false }) {
    if (pose.sleeve.length) {
      const curve = `M131 116 Q${mix(139, elbowX, .55)} ${mix(121, elbowY, .52) + 3} ${elbowX} ${elbowY}`;
      const edge = `M${mix(139, elbowX, .5)} ${mix(121, elbowY, .5) - 5}
        Q${mix(139, elbowX, .76)} ${mix(121, elbowY, .76) - 5} ${elbowX} ${elbowY - 5}`;
      for (const path of pose.sleeve) path.setAttribute('d', curve);
      pose.sleeveEdge.setAttribute('d', edge);
      pose.layers[0].style.opacity = visible;
    }
    if (pose.extension) {
      pose.extension.style.opacity = ease((52 - Math.abs(angle)) / 38);
      // Counter-rotate the extension in the reflected coordinate system.
      pose.extension.setAttribute('transform', `rotate(${angle})`);
    }
    pose.forearm.setAttribute('transform', `translate(${elbowX} ${elbowY}) rotate(${angle}) scale(${mirrored ? -1 : 1} 1)`);
    pose.wrist?.setAttribute('transform', `rotate(${wristAngle} -11 -25)`);
    pose.forearm.style.opacity = visible;
  }

  function blinkSwayAngle(elapsed) {
    const next = blinkSway.findIndex(([at]) => at >= elapsed);
    if (next <= 0) return 0;
    const [start, from] = blinkSway[next - 1];
    const [end, to] = blinkSway[next];
    return mix(from, to, ease((elapsed - start) / (end - start)));
  }

  function renderPose(kind, elapsed, strength, sway) {
    const pose = poses[kind];
    if (kind === 'blink') {
      const close = arc(elapsed, 320, 410, 440, 540) * strength;
      for (const lid of pose.lids) {
        lid.style.opacity = close > 0 ? '1' : '0';
        lid.style.transform = `scaleY(${close})`;
      }
      if (sway) stage.style.rotate = `${blinkSwayAngle(elapsed) * strength}deg`;
      return;
    }
    if (kind === 'think') {
      const lift = arc(elapsed, 170, 905, 2050, 2810) * strength;
      const tuck = arc(elapsed, 105, 735, 2130, 2780) * strength;
      const curl = arc(elapsed, 570, 970, 2010, 2590) * strength;
      const settle = arc(elapsed, 875, 1040, 1100, 1350) * strength;
      poseArm(pose, {
        elbowX: mix(138, 135.5, tuck), elbowY: mix(173, 149.4, lift),
        angle: mix(-36, -2.2, lift), wristAngle: mix(8, 0, curl) - settle * .8,
        visible: arc(elapsed, 180, 570, 2330, 2780) * strength
      });
      const lean = arc(elapsed, 625, 1030, 2030, 2600) * strength;
      base.style.transform = `translateX(${lean * .495}%) rotate(${lean * 1.65}deg)`;
      stage.style.translate = `0 ${arc(elapsed, 700, 1090, 1970, 2470) * strength * .247}%`;
      return;
    }
    const lift = arc(elapsed, 135, 490, 940, 1410);
    const pump = arc(elapsed, 372, 575, 625, 920);
    const prep = arc(elapsed, 40, 160, 170, 350);
    poseArm(pose, {
      elbowX: mix(139, 155, lift) + pump * 2, elbowY: mix(168, 145, lift) - pump * 7,
      angle: mix(117, 5, lift) - pump * 3, visible: arc(elapsed, 190, 450, 1050, 1400), mirrored: true
    });
    stage.style.translate = `0 ${(1.8 * prep - 2.5 * pump) / 1.62}%`;
  }

  function headerVisible() {
    return !document.hidden && document.getElementById('splash').hidden && !document.querySelector('dialog[open]');
  }

  function stop() {
    cancelAnimationFrame(animationFrame);
    clearTimeout(thumbTimer);
    for (const layer of poses[reaction?.kind]?.layers ?? []) layer.setAttribute('hidden', '');
    base.style.removeProperty('transform');
    stage.style.removeProperty('translate');
    stage.style.removeProperty('rotate');
    delete stage.dataset.reaction;
    reaction = null;
  }

  function finishPose() {
    stop();
    if (idleIndex === idleCycle.length) restartIdle();
    scheduleIdle();
  }

  function play(kind, { sway = false } = {}) {
    stop();
    const pose = reaction = { kind, started: performance.now(), release: null };
    stage.dataset.reaction = kind;
    if (kind === 'thumb') {
      thumbTimer = setTimeout(finishPose, 1350);
      return;
    }
    const duration = sway ? blinkSway.at(-1)[0] : durations[kind];
    renderPose(kind, 0, 1, sway);
    for (const layer of poses[kind].layers) layer.removeAttribute('hidden');
    function step(now) {
      if (reaction !== pose) return;
      if (!headerVisible() || !feedback.motion()) return finishPose();
      const elapsed = pose.release ? pose.release.elapsed : now - pose.started;
      const strength = pose.release ? 1 - ease((now - pose.release.at) / 150) : 1;
      if (elapsed >= duration || strength <= 0) return finishPose();
      renderPose(kind, elapsed, strength, sway);
      animationFrame = requestAnimationFrame(step);
    }
    animationFrame = requestAnimationFrame(step);
  }

  function restartIdle(now = performance.now()) {
    idleSince = now;
    idleIndex = 0;
  }

  function canPlayIdle() {
    return !reaction && !activePointers.size && headerVisible() && feedback.motion() && canIdle();
  }

  function scheduleIdle() {
    clearTimeout(idleTimer);
    if (!canPlayIdle()) return;
    const next = idleCycle[idleIndex];
    idleTimer = setTimeout(() => {
      if (!canPlayIdle()) return;
      idleIndex++;
      if (next.kind === 'think' && !spritesReady.think) finishPose();
      else play(next.kind, next);
    }, Math.max(1, idleSince + next.at - performance.now()));
  }

  function activity() {
    const now = performance.now();
    if ((reaction?.kind === 'blink' || reaction?.kind === 'think') && !reaction.release) {
      reaction.release = { at: now, elapsed: now - reaction.started };
    }
    restartIdle(now);
    scheduleIdle();
  }

  function reset() {
    hearts.cancel();
    stop();
    activity();
  }

  function celebrate(bigMove) {
    if (!headerVisible()) return;
    hearts.cancel();
    const now = performance.now();
    if (bigMove && feedback.motion() && spritesReady.fist && now - lastFistAt >= 8000) {
      lastFistAt = now;
      play('fist');
      return 'fist';
    }
    if (spritesReady.thumb) {
      play('thumb');
      return 'thumb';
    }
  }

  const hearts = createCarmenHearts(stage, () => headerVisible() && canIdle());
  document.addEventListener('pointerdown', event => {
    activePointers.add(event.pointerId);
    activity();
  });
  for (const event of ['pointerup', 'pointercancel']) {
    document.addEventListener(event, pointer => {
      activePointers.delete(pointer.pointerId);
      activity();
    });
  }
  document.addEventListener('keydown', activity);
  document.addEventListener('shop-ready', reset);
  document.addEventListener('visibilitychange', () => {
    activePointers.clear();
    reset();
  });
  window.addEventListener('blur', () => {
    activePointers.clear();
    reset();
  });
  if (motionPreference.addEventListener) motionPreference.addEventListener('change', reset);
  else motionPreference.addListener(reset);
  const observer = new MutationObserver(reset);
  observer.observe(document.documentElement, { attributeFilter: ['data-quiet-motion'] });
  for (const dialog of document.querySelectorAll('dialog')) {
    observer.observe(dialog, { attributeFilter: ['open'] });
  }
  return { reset, activity, resumeIdle: scheduleIdle, celebrate };
}
