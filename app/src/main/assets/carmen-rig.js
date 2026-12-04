'use strict';

function createCarmenRig(portrait, onReady) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 288;
  canvas.className = 'carmen-rig';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.hidden = true;
  const base = portrait.querySelector('.carmen-base');
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return null;

  const vertex = `
    attribute vec2 aArt;
    varying vec2 vArt;
    uniform vec3 uPose;
    uniform vec4 uDetail;
    float weight(vec2 p, vec2 center, vec2 radius) {
      vec2 d = (p - center) / radius;
      return 1.0 - smoothstep(0.0, 1.0, dot(d, d));
    }
    void main() {
      vec2 p = aArt;
      // Rotate the face around the collar and pin the vertical axis at the neck.
      vec2 center = vec2(105., 124.);
      vec2 head = p - center;
      float c = cos(uPose.x), s = sin(uPose.x);
      vec2 turn = mat2(c, s, -s, c) * head - head;
      float headWeight = 1.0 - smoothstep(109., 139., p.y);
      float stance = 1.0 - smoothstep(130., 178., p.y);
      vec2 offset = turn * headWeight + vec2(uPose.y * headWeight + uPose.z * stance, 0.);
      float awayFromNeck = smoothstep(15., 37., abs(p.x - center.x));
      offset += vec2(-.20 * uDetail.x, -uDetail.x) * awayFromNeck * weight(p, vec2(49., 151.), vec2(40., 30.));
      offset += vec2(.20 * uDetail.y, -uDetail.y) * awayFromNeck * weight(p, vec2(151., 150.), vec2(40., 31.));
      float leftCurl = weight(p, vec2(37., 118.), vec2(32., 40.));
      float rightCurl = weight(p, vec2(157., 116.), vec2(33., 43.));
      offset += vec2(uDetail.z, -.27 * uDetail.z) * leftCurl;
      offset += vec2(-uDetail.z * .73, .39 * uDetail.z) * rightCurl;
      float leftEye = weight(p, vec2(89., 61.), vec2(12., 9.));
      float rightEye = weight(p, vec2(121., 58.), vec2(11., 8.));
      offset += vec2(uDetail.w, abs(uDetail.w) * .38) * (leftEye + rightEye);
      vec2 project = (p + offset) / 96.0 - 1.0;
      gl_Position = vec4(project.x, -project.y, 0., 1.);
      vArt = p / 192.;
    }
  `;
  const fragment = `
    precision mediump float;
    varying vec2 vArt;
    uniform sampler2D uTexture;
    void main() { gl_FragColor = texture2D(uTexture, vArt); }
  `;

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    return shader;
  }
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);

  const divisions = 32;
  const points = [];
  for (let y = 0; y <= divisions; y++) for (let x = 0; x <= divisions; x++) {
    points.push(x * 192 / divisions, y * 192 / divisions);
  }
  const indices = [];
  for (let y = 0; y < divisions; y++) for (let x = 0; x < divisions; x++) {
    const top = y * (divisions + 1) + x;
    const bottom = top + divisions + 1;
    indices.push(top, top+1, bottom, top+1, bottom+1, bottom);
  }
  const mesh = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, mesh);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'aArt');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const triangles = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, triangles);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
  const pose = gl.getUniformLocation(program, 'uPose');
  const detail = gl.getUniformLocation(program, 'uDetail');
  base.after(canvas);
  gl.clearColor(0, 0, 0, 0);
  gl.viewport(0, 0, canvas.width, canvas.height);

  let ready = false;
  base.decode().then(() => {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, base);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    ready = true;
    onReady();
  }).catch(() => {});

  const clamp = t => Math.min(1, Math.max(0, t));
  // Head, torso, and shoulders arrive on separate beats. The curls follow with a delay.
  // Entries are seconds, head tilt, head x, torso x, left/right shoulder lift, and gaze x.
  const keys = [
    [0,     0,  0,  0, 0, 0,  0],
    [.60,  -3, -1, -1, 3, 0, -2],
    [1.38, -5, -2, -2, 5, 0, -3],
    [2.04, -3, -1, -2, 3, 1, -2],
    [3.05,  0,  0,  0, 0, 0,  0],
    [3.63,  2,  1,  1, 0, 3,  1],
    [4.47,  4,  2,  3, 1, 5,  2],
    [5.21,  3,  1,  2, 1, 3,  0],
    [6.46,  0,  0,  0, 0, 0,  0]
  ];
  const period = keys.at(-1)[0];
  function slope(key, channel) {
    if (key === 0 || key === keys.length - 1 || key === 4) return 0;
    const [prior, now, next] = keys.slice(key - 1, key + 2);
    const incoming = (now[channel] - prior[channel]) / (now[0] - prior[0]);
    const outgoing = (next[channel] - now[channel]) / (next[0] - now[0]);
    return incoming * outgoing > 0 ? 2 * incoming * outgoing / (incoming + outgoing) : 0;
  }
  function sample(time) {
    const elapsed = ((time % period) + period) % period;
    const end = keys.findIndex(([at]) => at > elapsed);
    const [from, to] = [keys[end - 1], keys[end]];
    const span = to[0] - from[0];
    const t = clamp((elapsed - from[0]) / span);
    const t2 = t * t, t3 = t2 * t;
    return from.slice(1).map((value, i) => {
      const channel = i + 1;
      return (2 * t3 - 3 * t2 + 1) * value + (t3 - 2 * t2 + t) * span * slope(end - 1, channel)
        + (3 * t2 - 2 * t3) * to[channel] + (t3 - t2) * span * slope(end, channel);
    });
  }
  function draw(time, amount, active = true, breath = 0) {
    // Keep the same image surface through the handoff so the face never swaps rasterizers.
    const visible = ready && active && !gl.isContextLost();
    canvas.hidden = !visible;
    portrait.toggleAttribute('data-rig', visible);
    if (!visible) return;
    const [turn, dx, body, left, right, eyes] = sample(time);
    const curl = (sample(time - .23)[0] * .58 - turn * .21) * Math.min(1, Math.abs(turn) / 1.3);
    gl.uniform3f(pose, turn * Math.PI / 180 * amount, dx * amount, body * amount * .84);
    gl.uniform4f(detail, left * amount * .76 + breath, right * amount * .76 + breath * .92, curl * amount, eyes * amount);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
  }
  canvas.addEventListener('webglcontextlost', () => {
    ready = false;
    draw(0, 0, false);
    onReady();
  });
  return { draw, ready: () => ready };
}
