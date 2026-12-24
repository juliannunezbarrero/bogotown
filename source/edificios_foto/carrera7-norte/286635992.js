export const medidas = { ancho: 9.4, fondo: 13.4, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 5.6, TOP = 6.6, ROOF = 6.1, ZOC = 0.9;
  const BLANCO = 0xe9e8e2, NEGRO = 0x17171a, ACERO = 0xa9a8a4;
  const TONOS = [0xb9b8b3, 0x9b9a96, 0xc9c7c1, 0x86837e, 0xaeaca7, 0x75716c, 0xa3a19c];

  // Vertical wall frame: s along the wall, y up, o outwards
  function cara(x0, z0, x1, z1){
    const L = Math.hypot(x1 - x0, z1 - z0);
    const dx = (x1 - x0) / L, dz = (z1 - z0) / L;
    return { L: L, p: (s, y, o) => [x0 + dx * s + dz * o, y, z0 + dz * s - dx * o] };
  }
  function rect(f, s0, s1, y0, y1, o, mat, col){
    cuad(f.p(s0, y0, o), f.p(s1, y0, o), f.p(s1, y1, o), f.p(s0, y1, o), mat, col);
  }
  function poli(f, pts, o, mat, col){
    const q = pts.map(a => f.p(a[0], a[1], o));
    for (let i = 1; i < q.length - 1; i += 2){
      if (i + 2 < q.length) cuad(q[0], q[i], q[i + 1], q[i + 2], mat, col);
      else {
        const a = q[i], b = q[i + 1];
        cuad(q[0], a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], b, mat, col);
      }
    }
  }
  function disco(f, cs, cy, rs, ry, o, mat, col, n){
    const pts = [];
    for (let i = 0; i < n; i++){
      const a = i / n * Math.PI * 2;
      pts.push([cs + Math.cos(a) * rs, cy + Math.sin(a) * ry]);
    }
    poli(f, pts, o, mat, col);
  }
  function linea(f, s0, y0, s1, y1, w, o, mat, col){
    const l = Math.hypot(s1 - s0, y1 - y0);
    const a = -(y1 - y0) / l * w / 2, b = (s1 - s0) / l * w / 2;
    cuad(f.p(s0 + a, y0 + b, o), f.p(s1 + a, y1 + b, o), f.p(s1 - a, y1 - b, o), f.p(s0 - a, y0 - b, o), mat, col);
  }
  function muro(f, y0, y1, huecos, mat, col){
    const orden = (a, b) => a - b;
    const ss = [0, f.L], ys = [y0, y1];
    huecos.forEach(h => { ss.push(h[0], h[1]); ys.push(h[2], h[3]); });
    ss.sort(orden); ys.sort(orden);
    for (let i = 0; i < ss.length - 1; i++) for (let j = 0; j < ys.length - 1; j++){
      if (ss[i + 1] - ss[i] < 0.001 || ys[j + 1] - ys[j] < 0.001) continue;
      const cs = (ss[i] + ss[i + 1]) / 2, cy = (ys[j] + ys[j + 1]) / 2;
      if (huecos.some(h => cs > h[0] && cs < h[1] && cy > h[2] && cy < h[3])) continue;
      rect(f, ss[i], ss[i + 1], ys[j], ys[j + 1], 0, mat, col);
    }
  }
  // Quilted stainless steel diamonds
  function rombos(f, cols, huecos, semilla){
    const filas = 16, hh = (H - ZOC) / filas, hw = f.L / (2 * cols);
    for (let j = 1; j < filas; j++) for (let i = 1; i < 2 * cols; i++){
      if ((i + j) % 2) continue;
      const cs = i * hw, cy = ZOC + j * hh;
      const tapa = huecos.some(h => {
        const ds = Math.max(h[0] - cs, 0, cs - h[1]), dy = Math.max(h[2] - cy, 0, cy - h[3]);
        return ds / hw + dy / hh < 1;
      });
      if (tapa) continue;
      const k = (i * 7 + j * 13 + i * j * 3 + semilla) % 7, t = (i * 5 + j * 3 + semilla) % 3;
      const oT = t === 0 ? 0.005 : 0.03, oB = t === 0 ? 0.055 : 0.03;
      const oL = t === 0 ? 0.03 : (t === 1 ? 0.055 : 0.005), oR = 0.06 - oL;
      cuad(f.p(cs, cy + hh, oT), f.p(cs - hw, cy, oL), f.p(cs, cy - hh, oB), f.p(cs + hw, cy, oR), 'metal', TONOS[k]);
    }
  }
  function damero(f){
    rect(f, 0, f.L, 0, ZOC, 0, 'liso', BLANCO);
    const n = Math.max(1, Math.round(f.L / 0.15)), w = f.L / n, h = ZOC / 6;
    for (let i = 0; i < n; i++) for (let j = 0; j < 6; j++)
      if ((i + j) % 2 === 0) rect(f, i * w, (i + 1) * w, j * h, (j + 1) * h, 0.015, 'liso', NEGRO);
  }
  // Rounded, recessed diner window
  function ojo(f, h){
    const s0 = h[0], s1 = h[1], y0 = h[2], y1 = h[3];
    const r = Math.min(0.34, (s1 - s0) * 0.42), N = 4, D = -0.2, R = 0.07;
    const c = [[s1 - r, y1 - r, s1, y1], [s0 + r, y1 - r, s0, y1], [s0 + r, y0 + r, s0, y0], [s1 - r, y0 + r, s1, y0]];
    const inn = [], out = [];
    for (let k = 0; k < 4; k++){
      const a = [];
      for (let i = 0; i <= N; i++){
        const g = (k + i / N) * Math.PI / 2;
        a.push([c[k][0] + Math.cos(g) * r, c[k][1] + Math.sin(g) * r]);
        out.push([c[k][0] + Math.cos(g) * (r + R), c[k][1] + Math.sin(g) * (r + R)]);
      }
      a.forEach(q => inn.push(q));
      poli(f, [[c[k][2], c[k][3]]].concat(a), 0, 'metal', ACERO);
    }
    for (let i = 0; i < inn.length; i++){
      const a = inn[i], b = inn[(i + 1) % inn.length], A = out[i], B = out[(i + 1) % inn.length];
      cuad(f.p(a[0], a[1], 0.07), f.p(b[0], b[1], 0.07), f.p(b[0], b[1], D), f.p(a[0], a[1], D), 'metal', 0x8b8a87);
      cuad(f.p(a[0], a[1], 0.07), f.p(b[0], b[1], 0.07), f.p(B[0], B[1], 0.07), f.p(A[0], A[1], 0.07), 'metal', 0xc3c2bd);
      cuad(f.p(A[0], A[1], 0.07), f.p(B[0], B[1], 0.07), f.p(B[0], B[1], 0), f.p(A[0], A[1], 0), 'metal', 0x9a9996);
    }
    rect(f, s0, s1, y0, y1, D, 'vidrio', 0x2b3034);
  }

  // Hidden solid core
  caja(0.3, 8.8, 0, 6.05, 2.8, 12.0, 'concreto', 0x8d8a84);

  const frente = cara(0.12, 1.55, 6.734, 0.623);
  const curva1 = cara(6.734, 0.623, 7.311, 0.788);
  const puerta = cara(7.311, 0.788, 8.896, 2.166);
  const curva2 = cara(8.896, 2.166, 9.15, 2.71);
  const lado = cara(9.15, 2.71, 9.15, 12.19);
  const atras = cara(9.15, 12.19, 0.04, 13.35);
  const izq = cara(0.04, 13.35, 0.12, 1.55);

  // Main facade
  const vf = [
    [0.4, 1.55, 0.98, 2.1], [2.15, 2.7, 0.98, 2.1], [3.5, 4.05, 0.98, 2.1], [4.75, 6.25, 0.98, 2.1],
    [0.45, 1.65, 3.95, 5.05], [2.2, 2.7, 3.95, 5.05], [4.68, 6.2, 3.95, 5.05]
  ];
  muro(frente, ZOC, H, vf, 'metal', ACERO);
  rombos(frente, 12, vf, 2);
  damero(frente);
  vf.forEach(h => ojo(frente, h));
  rect(frente, 0, 0.12, 0, H, 0.065, 'metal', 0x55534f);

  // Red neon badge in the large lower window
  disco(frente, 5.5, 1.6, 0.27, 0.27, -0.17, 'liso', 0xb5343a, 14);
  disco(frente, 5.5, 1.6, 0.19, 0.19, -0.155, 'liso', 0xe6c9c2, 14);
  disco(frente, 5.5, 1.6, 0.14, 0.14, -0.14, 'liso', 0xa3262d, 12);

  // Mural: pink figures, blue car, round badge and ribbon
  const ROSA = 0xdcb3c6, ROSA2 = 0xc78fae, CLARO = 0xeed6de, AZUL = 0x4d9bd0;
  poli(frente, [[2.95, 3.1], [3.5, 3.1], [3.42, 3.75], [3.3, 4.2], [3.05, 4.2], [2.92, 3.7]], 0.07, 'liso', ROSA);
  disco(frente, 3.13, 4.36, 0.17, 0.21, 0.075, 'liso', CLARO, 10);
  poli(frente, [[3.38, 3.1], [3.8, 3.1], [3.78, 4.45], [3.62, 4.68], [3.45, 4.5]], 0.075, 'liso', CLARO);
  poli(frente, [[3.75, 3.0], [4.6, 3.05], [4.5, 3.55], [4.25, 3.85], [3.9, 3.85], [3.75, 3.5]], 0.072, 'liso', ROSA2);
  disco(frente, 4.12, 4.05, 0.2, 0.24, 0.078, 'liso', ROSA, 10);
  poli(frente, [[3.7, 2.62], [4.35, 2.78], [4.95, 3.2], [4.85, 3.36], [4.3, 3.0], [3.7, 2.88]], 0.08, 'liso', 0xf0eeec);
  linea(frente, 3.85, 2.77, 4.3, 2.88, 0.05, 0.088, 'liso', 0x54505a);
  linea(frente, 4.36, 2.91, 4.78, 3.2, 0.05, 0.088, 'liso', 0x54505a);
  poli(frente, [[2.55, 3.1], [3.3, 3.1], [3.15, 3.42], [2.72, 3.42]], 0.08, 'liso', 0x9ccbe4);
  poli(frente, [[2.62, 3.12], [3.2, 3.12], [3.09, 3.36], [2.76, 3.36]], 0.086, 'liso', 0x35536a);
  poli(frente, [[2.2, 2.7], [3.45, 2.62], [3.55, 2.95], [3.4, 3.14], [2.4, 3.16], [2.2, 3.0]], 0.084, 'liso', AZUL);
  linea(frente, 2.22, 2.76, 3.3, 2.69, 0.08, 0.09, 'liso', 0xd6dde0);
  linea(frente, 2.36, 2.88, 2.85, 2.85, 0.09, 0.09, 'liso', 0x2c4c63);
  disco(frente, 2.29, 2.96, 0.055, 0.055, 0.092, 'liso', 0xf4f1df, 8);
  disco(frente, 2.94, 2.94, 0.055, 0.055, 0.092, 'liso', 0xf4f1df, 8);
  disco(frente, 2.42, 2.65, 0.11, 0.12, 0.08, 'liso', 0x202227, 10);
  disco(frente, 3.13, 2.62, 0.12, 0.14, 0.092, 'liso', 0x202227, 10);
  disco(frente, 3.5, 2.78, 0.35, 0.4, 0.096, 'liso', 0xb0578d, 18);
  disco(frente, 3.5, 2.78, 0.28, 0.33, 0.102, 'liso', 0x2a2030, 18);
  linea(frente, 3.3, 2.86, 3.7, 2.9, 0.07, 0.108, 'liso', 0xeadde6);
  linea(frente, 3.34, 2.7, 3.68, 2.73, 0.06, 0.108, 'liso', 0xeadde6);

  // Curved transitions
  [curva1, curva2].forEach((f, i) => {
    muro(f, ZOC, H, [], 'metal', ACERO);
    rombos(f, 1, [], i + 3);
    damero(f);
  });

  // Right side
  const vl = [];
  [0.8, 3.1, 5.4, 7.7].forEach(s => {
    vl.push([s, s + 0.65, 3.95, 5.05]);
    vl.push([s, s + 0.75, 0.98, 2.1]);
  });
  muro(lado, ZOC, H, vl, 'metal', ACERO);
  rombos(lado, 17, vl, 5);
  damero(lado);
  vl.forEach(h => ojo(lado, h));

  // Party walls
  rect(atras, 0, atras.L, 0, H, 0, 'concreto', 0x99958d);
  rect(izq, 0, izq.L, 0, H, 0, 'concreto', 0x8f8c86);

  // Corner entrance
  const P = puerta, C = P.L / 2, D0 = C - 0.55, D1 = C + 0.55, HP = 2.35, DP = -0.5;
  muro(P, 0, H, [[D0, D1, 0, HP]], 'metal', 0xaaa6a0);
  cuad(P.p(D0, 0, 0), P.p(D0, HP, 0), P.p(D0, HP, DP), P.p(D0, 0, DP), 'metal', 0x8d929b);
  cuad(P.p(D1, 0, 0), P.p(D1, HP, 0), P.p(D1, HP, DP), P.p(D1, 0, DP), 'metal', 0x6d7078);
  cuad(P.p(D0, HP, 0), P.p(D1, HP, 0), P.p(D1, HP, DP), P.p(D0, HP, DP), 'metal', 0x55565a);
  cuad(P.p(D0, 0.08, 0.02), P.p(D1, 0.08, 0.02), P.p(D1, 0.08, DP), P.p(D0, 0.08, DP), 'concreto', 0xb5b0a6);
  rect(P, D0, D1, 0, 0.08, 0.02, 'concreto', 0xc3beb4);
  rect(P, D0, D1, 0, HP, DP, 'metal', 0x4a4b4e);
  rect(P, D0 + 0.05, D0 + 0.76, 0.1, 2.28, DP + 0.04, 'metal', 0xc9cac8);
  rect(P, D0 + 0.22, D0 + 0.57, 1.3, 2.05, DP + 0.055, 'liso', 0x1c1d20);
  rect(P, D0 + 0.26, D0 + 0.53, 1.34, 2.01, DP + 0.07, 'vidrio', 0x2a2f33);
  rect(P, D0 + 0.66, D0 + 0.7, 0.9, 1.35, DP + 0.08, 'metal', 0x55565a);
  rect(P, D0 + 0.82, D1 - 0.05, 0.1, 2.28, DP + 0.04, 'vidrio', 0x3a4146);

  // Checkered arch
  const RO = 0.93, W = 0.105, RI = RO - 2 * W, SP = 4.1, RY = 0.8;
  const filas = 36, hf = SP / filas;
  [C - RO, C + RI].forEach((s, lad) => {
    rect(P, s, s + 2 * W, 0, SP, 0.05, 'liso', BLANCO);
    for (let j = 0; j < filas; j++){
      const k = (j + lad) % 2;
      rect(P, s + k * W, s + (k + 1) * W, j * hf, (j + 1) * hf, 0.062, 'liso', NEGRO);
    }
  });
  const NA = 22;
  for (let i = 0; i < NA; i++) for (let k = 0; k < 2; k++){
    const a = i / NA * Math.PI, b = (i + 1) / NA * Math.PI;
    const r0 = RO - k * W, r1 = r0 - W, q0 = RY - k * W, q1 = q0 - W;
    const o = 0.055;
    cuad(P.p(C + Math.cos(a) * r0, SP + Math.sin(a) * q0, o), P.p(C + Math.cos(b) * r0, SP + Math.sin(b) * q0, o),
      P.p(C + Math.cos(b) * r1, SP + Math.sin(b) * q1, o), P.p(C + Math.cos(a) * r1, SP + Math.sin(a) * q1, o),
      'liso', (i + k) % 2 ? NEGRO : BLANCO);
  }
  // Blue-grey glass block jambs and lintel
  [[C - RI, D0], [D1, C + RI]].forEach(j => {
    rect(P, j[0], j[1], 0, HP, 0.03, 'metal', 0x727b92);
    for (let i = 0; i < 10; i++)
      rect(P, j[0] + 0.025, j[1] - 0.025, i * 0.235 + 0.02, i * 0.235 + 0.215, 0.042, 'liso', 0x9ba5bc);
  });
  rect(P, C - RI, C + RI, HP, HP + 0.07, 0.045, 'metal', 0x6b6c70);

  // Rock'n Stop sign
  const Y = 3.62;
  poli(P, [[C - 0.52, Y + 0.3], [C + 0.52, Y + 0.3], [C, Y + 0.88]], 0.07, 'liso', 0x2a2a2e);
  poli(P, [[C - 0.44, Y + 0.3], [C + 0.44, Y + 0.3], [C, Y + 0.78]], 0.08, 'liso', 0xb8444a);
  poli(P, [[C - 0.36, Y + 0.3], [C + 0.36, Y + 0.3], [C, Y + 0.67]], 0.09, 'liso', 0x3a3b40);
  poli(P, [[C - 0.52, Y - 0.3], [C, Y - 0.82], [C + 0.52, Y - 0.3]], 0.07, 'liso', 0x2a2a2e);
  poli(P, [[C - 0.44, Y - 0.3], [C, Y - 0.73], [C + 0.44, Y - 0.3]], 0.08, 'liso', 0xc06a70);
  poli(P, [[C - 0.36, Y - 0.3], [C, Y - 0.63], [C + 0.36, Y - 0.3]], 0.09, 'liso', 0x3a3b40);
  const hex = m => [[C - 0.86 * m, Y + 0.24 * m], [C - 0.76 * m, Y - 0.26 * m], [C, Y - 0.5 * m], [C + 0.76 * m, Y - 0.26 * m], [C + 0.86 * m, Y + 0.24 * m], [C, Y + 0.48 * m]];
  poli(P, hex(1), 0.12, 'liso', 0x1d2c4c);
  poli(P, hex(0.95), 0.135, 'liso', 0x2f7fe0);
  const hb = hex(1);
  for (let i = 0; i < 6; i++){
    const a = hb[i], b = hb[(i + 1) % 6];
    cuad(P.p(a[0], a[1], 0), P.p(b[0], b[1], 0), P.p(b[0], b[1], 0.12), P.p(a[0], a[1], 0.12), 'liso', 0x1d2c4c);
  }
  const LET = {
    R: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0.5], [1, 0.5, 0, 0.5], [0.3, 0.5, 1, 0]],
    O: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0], [1, 0, 0, 0]],
    C: [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0, 1, 0]],
    K: [[0, 0, 0, 1], [0, 0.45, 1, 1], [0.2, 0.55, 1, 0]],
    N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]],
    S: [[1, 1, 0, 1], [0, 1, 0, 0.5], [0, 0.5, 1, 0.5], [1, 0.5, 1, 0], [1, 0, 0, 0]],
    T: [[0, 1, 1, 1], [0.5, 0, 0.5, 1]],
    P: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0.5], [1, 0.5, 0, 0.5]]
  };
  // letter, start, width, height
  [['R', -0.72, 0.11, 0.33], ['O', -0.54, 0.09, 0.23], ['C', -0.38, 0.09, 0.23], ['K', -0.22, 0.09, 0.23],
   ['N', -0.04, 0.08, 0.2], ['S', 0.14, 0.11, 0.33], ['T', 0.31, 0.1, 0.23], ['O', 0.46, 0.09, 0.23], ['P', 0.62, 0.09, 0.23]
  ].forEach(l => LET[l[0]].forEach(t =>
    linea(P, C + l[1] + t[0] * l[2], Y - 0.12 + t[1] * l[3], C + l[1] + t[2] * l[2], Y - 0.12 + t[3] * l[3], 0.042, 0.15, 'liso', 0x0f1118)));
  linea(P, C - 0.09, Y + 0.08, C - 0.075, Y + 0.16, 0.035, 0.15, 'liso', 0x0f1118);
  linea(P, C - 0.32, Y - 0.24, C + 0.32, Y - 0.24, 0.04, 0.15, 'liso', 0x0f1118);

  // Curved steel fascia, parapet and roof
  const camino = [];
  const zf = x => 1.33 - 0.1398 * (x - 0.1);
  for (let i = 0; i < 4; i++){
    const x = 0.1 + 5.3 * i / 4;
    camino.push([x, zf(x)]);
  }
  for (let i = 0; i <= 12; i++){
    const t = i / 12, u = 1 - t;
    camino.push([u * u * 5.4 + (1 - u * u) * 9.37, u * u * zf(5.4) + 2 * u * t * zf(9.37) + t * t * 4.1]);
  }
  camino.push([9.37, 6.8], [9.37, 9.5], [9.37, 12.17], [0.02, 13.37]);
  const cx = 4.6, cz = 7;
  const dentro = p => [p[0] + (cx - p[0]) * 0.05, p[1] + (cz - p[1]) * 0.05];
  const n = camino.length;
  const gris = [0xb4b3af, 0xa3a29f, 0xbebdb8, 0xaaa9a5];
  for (let i = 0; i < n; i++){
    const a = camino[i], b = camino[(i + 1) % n], c = dentro(a), d = dentro(b);
    const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
    const medianera = i >= n - 2;
    const mat = medianera ? 'concreto' : 'metal';
    const col = medianera ? 0x99958d : (i > 3 && i < 16 ? gris[Math.floor(i / 3) % 4] : gris[i % 4]);
    cuad([a[0], H, a[1]], [b[0], H, b[1]], [b[0], TOP, b[1]], [a[0], TOP, a[1]], mat, col);
    cuad([a[0], TOP, a[1]], [b[0], TOP, b[1]], [d[0], TOP, d[1]], [c[0], TOP, c[1]], mat, 0x9d9c98);
    cuad([c[0], ROOF, c[1]], [d[0], ROOF, d[1]], [d[0], TOP, d[1]], [c[0], TOP, c[1]], 'concreto', 0x8f8c86);
    cuad([cx, H, cz], [a[0], H, a[1]], [mx, H, mz], [b[0], H, b[1]], 'metal', 0x5d5c5a);
    cuad([cx, ROOF, cz], [a[0], ROOF, a[1]], [mx, ROOF, mz], [b[0], ROOF, b[1]], 'concreto', 0x85827c);
  }

  // Low rooftop equipment, hidden behind the parapet
  caja(2.2, 3.6, 6.05, 6.5, 8.6, 9.8, 'metal', 0xa5a6a4);
  caja(5.8, 6.6, 6.05, 6.45, 9.6, 10.4, 'metal', 0x8f908e);
}
