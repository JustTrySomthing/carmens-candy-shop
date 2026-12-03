'use strict';

function createCarmenHearts(portrait, canPlay) {
  const header = portrait.closest('.stage');
  const canvas = header.querySelector('.carmen-heart-field');
  const reflection = portrait.querySelector('.carmen-heart-shine');
  const ctx = canvas.getContext('2d');
  if (!ctx || typeof Path2D === 'undefined') return { cancel() {} };

  const holdTime = 600;
  const releaseDelay = 1000;
  const duration = 2000;
  const shades = [
    ['#ffd9e1', '#f889a4', '#a52e68'],
    ['#ffe2dc', '#f2a8a4', '#ae5775'],
    ['#ffeec7', '#f9ce9e', '#b47383'],
    ['#fbd5ee', '#c889bf', '#7b3f86']
  ];
  // Each heart has a side, launch and drift distances, rise, size, delay, life and palette.
  const hearts = [
    [-1, 33, 106, 91, 18, 0, 1440, 0], [1, 36, 106, 77, 16, 45, 1470, 0],
    [-1, 45, 128, 61, 11, 95, 1320, 2], [1, 39, 96, 98, 22, 145, 1500, 1],
    [-1, 35, 86, 85, 14, 180, 1470, 3], [1, 37, 130, 39, 12, 210, 1390, 3],
    [-1, 26, 65, 105, 21, 225, 1530, 1], [1, 24, 70, 107, 13, 250, 1510, 2],
    [-1, 40, 117, 34, 11, 310, 1290, 1], [1, 44, 132, 62, 12, 325, 1390, 2],
    [1, 30, 80, 72, 18, 375, 1430, 0], [-1, 40, 112, 76, 16, 410, 1460, 0],
    [-1, 30, 99, 53, 10, 460, 1250, 3], [1, 28, 59, 84, 9, 495, 1250, 1],
    [1, 34, 94, 44, 14, 520, 1390, 1], [-1, 36, 78, 100, 10, 540, 1390, 2]
  ];
  const glints = [
    [-1, 88, 79, 260, 6], [1, 78, 113, 355, 6], [-1, 66, 129, 470, 4], [1, 98, 65, 530, 5],
    [-1, 109, 59, 625, 5], [1, 116, 84, 740, 4], [-1, 80, 103, 910, 5], [1, 60, 134, 1010, 4]
  ];
  const shape = new Path2D();
  shape.moveTo(0, .44);
  shape.bezierCurveTo(-.13, .35, -.54, .09, -.51, -.19);
  shape.bezierCurveTo(-.5, -.46, -.2, -.55, 0, -.28);
  shape.bezierCurveTo(.2, -.55, .5, -.46, .51, -.19);
  shape.bezierCurveTo(.54, .09, .13, .35, 0, .44);
  shape.closePath();

  let gesture;
  let timer;
  let frame;
  let shine;
  let view;

  function smooth(value) {
    const n = Math.min(1, Math.max(0, value));
    return n * n * (3 - 2 * n);
  }

  function prepareCanvas() {
    const bounds = header.getBoundingClientRect();
    const face = portrait.getBoundingClientRect();
    const density = Math.min(devicePixelRatio || 1, 2);
    const width = header.clientWidth;
    const height = header.clientHeight;
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    ctx.setTransform(density, 0, 0, density, 0, 0);
    const center = face.left + face.width / 2 - bounds.left;
    const scale = Math.min(width / 390, height / 154, face.width / 128);
    const halo = ctx.createRadialGradient(center, height - 76 * scale, 12 * scale,
      center, height - 76 * scale, 119 * scale);
    halo.addColorStop(0, '#f6b6d86b');
    halo.addColorStop(.53, '#f69db534');
    halo.addColorStop(1, '#f69db500');
    view = { width, height, center, scale, halo };
  }

  function paintHeart(x, y, size, angle, alpha, colors) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(size, size);
    ctx.globalAlpha = alpha;
    const glaze = ctx.createLinearGradient(-.32, -.43, .22, .46);
    colors.forEach((shade, index) => glaze.addColorStop(index / 2, shade));
    ctx.fillStyle = glaze;
    ctx.shadowColor = '#ffd0c35c';
    ctx.shadowBlur = 5;
    ctx.fill(shape);
    ctx.shadowBlur = 0;
    ctx.lineWidth = .035;
    ctx.strokeStyle = '#ffdecda6';
    ctx.stroke(shape);
    ctx.beginPath();
    ctx.moveTo(-.4, -.16);
    ctx.quadraticCurveTo(-.38, -.34, -.22, -.33);
    ctx.lineCap = 'round';
    ctx.lineWidth = .055;
    ctx.strokeStyle = '#fff2e4ae';
    ctx.stroke();
    ctx.restore();
  }

  function draw(elapsed) {
    const { width, height, center, scale, halo } = view;
    ctx.clearRect(0, 0, width, height);
    ctx.globalAlpha = smooth(elapsed / 350) * (1 - smooth((elapsed - 850) / 980));
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, width, height);
    ctx.globalAlpha = 1;
    for (const [index, [side, from, to, rise, size, delay, life, tint]] of hearts.entries()) {
      const t = (elapsed - delay) / life;
      if (t <= 0 || t >= 1) continue;
      const drift = 1 - (1 - t) ** 2;
      const sway = Math.sin(t * 5.3 + index * .7) * 6 * t;
      const reach = side > 0 ? .82 : 1;
      const x = center + side * (from + (to * reach - from) * drift + sway) * scale;
      const y = height - (34 + rise * t + Math.sin(t * Math.PI) * 34) * scale;
      const alpha = smooth(t / .15) * (1 - smooth((t - .64) / .36));
      paintHeart(x, y, size * scale * (.63 + .37 * smooth(t / .38)),
        side * (.26 + .25 * t) * Math.cos(t * 1.8 + index * .5), alpha, shades[tint]);
    }
    for (const [side, x, raised, delay, size] of glints) {
      const t = (elapsed - delay) / 630;
      if (t <= 0 || t >= 1) continue;
      const glow = Math.sin(t * Math.PI);
      const radius = size * scale * glow;
      ctx.save();
      ctx.translate(center + side * (x + 5 * t) * scale * (side > 0 ? .82 : 1), height - (raised + 9 * t) * scale);
      ctx.globalAlpha = glow * .75;
      ctx.fillStyle = '#ffe6bd';
      ctx.beginPath();
      ctx.moveTo(0, -radius);
      ctx.quadraticCurveTo(radius * .15, -radius * .16, radius * .7, 0);
      ctx.quadraticCurveTo(radius * .15, radius * .16, 0, radius);
      ctx.quadraticCurveTo(-radius * .15, radius * .16, -radius * .7, 0);
      ctx.quadraticCurveTo(-radius * .15, -radius * .16, 0, -radius);
      ctx.fill();
      ctx.restore();
    }
  }

  function cancel() {
    gesture = undefined;
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    shine?.cancel();
    timer = frame = shine = undefined;
    canvas.hidden = true;
  }

  function start() {
    timer = undefined;
    if (!canPlay()) return;
    prepareCanvas();
    canvas.hidden = false;
    if (!feedback.motion()) {
      draw(830);
      timer = setTimeout(cancel, duration);
      return;
    }
    shine = reflection.animate?.([
      { backgroundPosition: 'right', opacity: 0 },
      { offset: .22, opacity: .25 },
      { offset: .66, opacity: .28 },
      { backgroundPosition: 'left', opacity: 0 }
    ], { delay: 505, duration: 880, easing: 'ease-in-out' });
    const started = performance.now();
    function step(now) {
      const elapsed = now - started;
      if (elapsed >= duration || !canPlay()) return cancel();
      draw(elapsed);
      frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
  }

  function queue() {
    if (timer === undefined && canvas.hidden && canPlay()) timer = setTimeout(start, releaseDelay);
  }

  portrait.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || timer !== undefined || !canvas.hidden || !canPlay()) return;
    gesture = { id: event.pointerId, time: performance.now(), x: event.clientX, y: event.clientY };
    portrait.setPointerCapture(event.pointerId);
  });
  portrait.addEventListener('pointermove', event => {
    if (gesture?.id === event.pointerId && Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 16) {
      gesture = undefined;
    }
  });
  portrait.addEventListener('pointerup', event => {
    if (gesture?.id !== event.pointerId) return;
    const held = performance.now() - gesture.time >= holdTime;
    gesture = undefined;
    if (held) queue();
  });
  for (const eventName of ['pointercancel', 'lostpointercapture']) {
    portrait.addEventListener(eventName, event => {
      if (gesture?.id === event.pointerId) gesture = undefined;
    });
  }
  portrait.addEventListener('contextmenu', event => event.preventDefault());
  portrait.addEventListener('click', event => {
    if (event.detail === 0) queue();
  });
  document.addEventListener('pointerdown', event => {
    if (!portrait.contains(event.target)) cancel();
  });
  window.addEventListener('resize', cancel);
  return { cancel };
}
