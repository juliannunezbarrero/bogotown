export const medidas = { ancho: 13.8, fondo: 19.1, alto: 10.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xbdb098, W2 = 0xa99c85, TRIM = 0xcabfa9, BR = 0x6b4038;
  const TJ = 0x70443a, TJ2 = 0x83564a, TJD = 0x40262a, MAR = 0x5a5142, GL = 0x3b454b;
  const CUR = 0xb4b8b4, REJ = 0xc9c5b8, NEG = 0x1f1f21, V1 = 0x4c6034, V2 = 0x5f7440, V3 = 0x3a4c2a;
  const X0 = 0.1, X1 = 13.55, F = 0.2, B = 0.9, ZB = 12.95;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, 6.1, B, ZB, 'liso', W);
  caja(6.1, X1, 0, 7, F, B, 'liso', W);
  caja(X0, 6.1, 5.85, 7, F, B, 'liso', W);
  caja(X0, 0.5, 0, 5.85, F, B, 'liso', W);
  caja(0.5, 3.4, 0, 2.95, F, B, 'liso', W);
  caja(0.5, 5.7, 2.95, 4.3, F, B, 'ladrillo', BR);
  caja(5.7, 6.1, 2.95, 4.3, F, B, 'liso', W);
  caja(6.1, X1, 6.1, 7, B, 1.75, 'liso', W);
  // attic storey, set back behind the terrace
  caja(1.3, X1, 6.1, 8.4, 1.7, 11.4, 'liso', W);
  caja(1.3, X1, 6.1, 7, 11.4, ZB, 'liso', W);
  // side terrace parapet
  caja(X0, 0.3, 6.1, 7, B, ZB, 'liso', W);
  caja(0.3, 1.3, 6.1, 7, 12.75, ZB, 'liso', W);
  techo(0.3, 1.3, B, 12.75, 6.12, 'concreto', 0x8c8478);
  techo(1.3, 6.1, B, 1.7, 6.12, 'concreto', 0x8c8478);
  // lower rear wing
  caja(X0, 10.05, 0, 5.7, ZB, 18.9, 'liso', W);
  caja(X0, 10.05, 5.7, 6, 18.7, 18.9, 'liso', W2);
  caja(X0, 0.3, 5.7, 6, ZB, 18.7, 'liso', W2);
  caja(9.85, 10.05, 5.7, 6, ZB, 18.7, 'liso', W2);
  techo(0.3, 9.85, ZB, 18.7, 5.72, 'concreto', 0x85807a);

  // ---------- Tiled roof ----------
  const YT = 9.95, ZR = 3.2, ZR2 = 9.95, S = (YT - 7) / (ZR - F);
  const ye = 7 + (1.6 - F) * S;
  cuad([6.3, 7, F], [X1, 7, F], [X1, YT, ZR], [6.3, YT, ZR], 'liso', TJ);
  cuad([1.2, ye, 1.6], [6.3, ye, 1.6], [6.3, YT, ZR], [2.6, YT, ZR], 'liso', TJ);
  cuad([1.2, ye, 1.6], [2.6, YT, ZR], [2.6, YT, ZR2], [1.2, ye, 11.55], 'liso', TJ);
  cuad([1.2, ye, 11.55], [X1, ye, 11.55], [X1, YT, ZR2], [2.6, YT, ZR2], 'liso', TJ);
  cuad([1.2, 7, ZB], [X1, 7, ZB], [X1, ye, 11.55], [1.2, ye, 11.55], 'liso', TJ);
  techo(2.6, X1, ZR, ZR2, YT, 'concreto', 0x7a5248);
  // gable and step closures
  cuad([X1, 7, F], [X1, YT, ZR], [X1, YT, ZR2], [X1, 7, ZB], 'liso', W);
  cuad([6.3, 7, F], [6.3, 7 + 0.75 * S, F + 0.75], [6.3, 7 + 1.5 * S, F + 1.5], [6.3, 7, F + 1.5], 'liso', W);
  cuad([1.3, 7, ZB], [1.3, 7 + 0.75 * S, ZB - 0.75], [1.3, 7 + 1.5 * S, ZB - 1.5], [1.3, 7, ZB - 1.5], 'liso', W);
  // terrace eave
  caja(1.2, 6.3, ye - 0.12, ye, 1.58, 1.72, 'liso', TRIM);
  caja(1.18, 1.32, ye - 0.12, ye, 1.6, 11.5, 'liso', TRIM);

  // barrel tile ribs, front slope
  const rib = 0.29, h = 0.06;
  for (let i = 0; i < 42; i++) {
    const x = 1.4 + i * rib;
    if (x + 0.09 > X1) break;
    const z0 = x > 6.3 ? 0.25 : 1.6;
    const z1 = x < 2.6 ? 1.6 + (x - 1.2) / 1.4 * 1.6 : ZR;
    const y0 = 7 + (z0 - F) * S, y1 = 7 + (z1 - F) * S;
    const c = i % 3 === 1 ? TJ2 : 0x7a4b40;
    cuad([x - 0.09, y0, z0], [x, y0 + h, z0 - h], [x, y1 + h, z1 - h], [x - 0.09, y1, z1], 'liso', c);
    cuad([x + 0.09, y0, z0], [x, y0 + h, z0 - h], [x, y1 + h, z1 - h], [x + 0.09, y1, z1], 'liso', TJ2);
  }
  // tile courses
  for (let k = 0; k < 12; k++) {
    const z = 0.42 + k * 0.235, y = 7 + (z - F) * S, o = 0.03;
    const xa = z > 1.65 ? 1.25 + (z - 1.6) / 1.6 * 1.4 : 6.3;
    cuad([xa, y + o, z - o], [X1, y + o, z - o], [X1, y + o + 0.035, z - o + 0.035], [xa, y + o + 0.035, z - o + 0.035], 'liso', TJD);
  }
  // ribs on the left hip
  for (let i = 0; i < 33; i++) {
    const z = 1.85 + i * 0.29;
    let t = 1;
    if (z < ZR) t = (z - 1.6) / 1.6;
    if (z > ZR2) t = (11.55 - z) / 1.6;
    if (t < 0.08) continue;
    const xt = 1.2 + 1.4 * t, yt = ye + (YT - ye) * t;
    cuad([1.2, ye, z - 0.09], [1.14, ye + h, z], [xt - h, yt + h, z], [xt, yt, z - 0.09], 'liso', TJ2);
    cuad([1.2, ye, z + 0.09], [1.14, ye + h, z], [xt - h, yt + h, z], [xt, yt, z + 0.09], 'liso', 0x7a4b40);
  }
  // ridge caps
  caja(2.55, X1, YT - 0.04, YT + 0.09, ZR - 0.09, ZR + 0.1, 'liso', TJ2);
  caja(2.5, 2.7, YT - 0.04, YT + 0.09, ZR, ZR2, 'liso', TJ2);
  cuad([1.12, ye + 0.05, 1.6], [1.28, ye + 0.07, 1.5], [2.7, YT + 0.09, ZR - 0.08], [2.5, YT + 0.09, ZR + 0.08], 'liso', TJ2);

  // ---------- Dormers ----------
  const buhardilla = (a, b, wa, wb) => {
    const m = (a + b) / 2, yb = 8.18, ya = 8.85, l = a - 0.2, r = b + 0.2, zf = 0.02, zb = 2.1;
    const yl = yb - 0.1;
    caja(a, b, 7, yb, F, 1.5, 'liso', W);
    cuad([a, yb, F], [m, yb, F], [b, yb, F], [m, ya, F], 'liso', W);
    cuad([l, yl, zf], [m, ya + 0.08, zf], [m, ya + 0.08, zb], [l, yl, zb], 'liso', TJ);
    cuad([r, yl, zf], [m, ya + 0.08, zf], [m, ya + 0.08, zb], [r, yl, zb], 'liso', TJ);
    cuad([l, yl - 0.13, zf], [m, ya - 0.06, zf], [m, ya - 0.06, 1.6], [l, yl - 0.13, 1.6], 'liso', TRIM);
    cuad([r, yl - 0.13, zf], [m, ya - 0.06, zf], [m, ya - 0.06, 1.6], [r, yl - 0.13, 1.6], 'liso', TRIM);
    cuad([l, yl - 0.13, zf], [l, yl, zf], [m, ya + 0.08, zf], [m, ya - 0.06, zf], 'liso', TRIM);
    cuad([r, yl - 0.13, zf], [r, yl, zf], [m, ya + 0.08, zf], [m, ya - 0.06, zf], 'liso', TRIM);
    cuad([l, yl - 0.13, zf], [l, yl, zf], [l, yl, 1.6], [l, yl - 0.13, 1.6], 'liso', TRIM);
    cuad([r, yl - 0.13, zf], [r, yl, zf], [r, yl, 1.6], [r, yl - 0.13, 1.6], 'liso', TRIM);
    caja(m - 0.08, m + 0.08, ya + 0.02, ya + 0.14, zf, zb, 'liso', TJ2);
    ventana('frente', wa, wb, 7.06, 8.1, F, {vidrio: GL, marco: MAR, grosor: 0.06});
    const q = (wb - wa) / 4;
    for (const x of [wa + q * 0.9, wb - q * 0.9]) caja(x - 0.03, x + 0.03, 7.08, 8.08, F - 0.05, F, 'metal', MAR);
    caja(wa, wb, 7.76, 7.8, F - 0.045, F, 'metal', MAR);
  };
  buhardilla(7.25, 9.35, 7.45, 9.12);
  buhardilla(10.32, 12.55, 10.5, 12.36);

  // ---------- Right-hand bays ----------
  const bahia = (a, b, ga, gb) => {
    ventana('frente', a, b, 4.33, 5.88, F, {vidrio: GL, marco: MAR, grosor: 0.07});
    const w = b - a;
    pano('frente', a + w * 0.27, a + w * 0.73, 4.42, 5.8, F - 0.025, 'vidrio', CUR);
    for (const x of [a + w * 0.25, a + w * 0.75]) caja(x - 0.03, x + 0.03, 4.36, 5.85, F - 0.055, F, 'metal', MAR);
    for (const s of [[a, a + w * 0.25], [a + w * 0.75, b]]) caja(s[0], s[1], 5.36, 5.41, F - 0.05, F, 'metal', MAR);
    caja(a - 0.05, b + 0.05, 4.25, 4.33, F - 0.1, F, 'liso', TRIM);
    caja(a, b, 2.95, 4.25, F - 0.03, F, 'ladrillo', BR);
    ventana('frente', ga, gb, 1.05, 2.92, F, {vidrio: 0x9aa09c, marco: REJ, grosor: 0.07, nx: 4, ny: 2});
    for (let i = 1; i < 12; i++) {
      const x = ga + (gb - ga) * i / 12;
      caja(x - 0.01, x + 0.01, 1.08, 2.9, F - 0.07, F - 0.045, 'metal', REJ);
    }
    for (let j = 1; j < 6; j++) {
      const y = 1.05 + 1.87 * j / 6;
      caja(ga, gb, y - 0.01, y + 0.01, F - 0.07, F, 'metal', REJ);
    }
    caja(ga - 0.05, gb + 0.05, 0.97, 1.05, F - 0.1, F, 'liso', TRIM);
  };
  bahia(6.97, 9.0, 6.9, 8.95);
  bahia(10.37, 12.45, 10.35, 12.45);

  // ---------- Left loggia (second floor) ----------
  const logia = [[0.7, 2.0], [3.6, 4.75], [5.0, 6.05]];
  for (const v of logia) {
    ventana('frente', v[0], v[1], 4.36, 5.8, B, {vidrio: GL, marco: MAR, grosor: 0.07, nx: 2});
    caja(v[0], v[1], 5.35, 5.4, B - 0.05, B, 'metal', MAR);
  }
  caja(2.2, 2.5, 4.3, 5.85, 0.6, B, 'liso', W);
  caja(3.3, 3.55, 4.3, 5.85, 0.6, B, 'liso', W);
  caja(4.77, 4.97, 4.3, 5.85, 0.45, B, 'liso', W);
  caja(0.5, 5.75, 4.3, 4.36, F - 0.05, 0.5, 'liso', TRIM);
  for (let i = 0; i < 17; i++) {
    const x = 0.6 + i * 0.3, g = (i * 7 % 5) * 0.035;
    caja(x, x + 0.3, 4.36, 4.42 + g, F, 0.45, 'liso', [V1, V2, V3][i % 3]);
  }
  aviso('frente', 0.85, 2.75, 3.38, 3.72, F - 0.02, 'MAGUNCIA', {fondo: 0x6b4038, tinta: 0x17120f});

  // terrace planting and hanging vines
  for (let i = 0; i < 22; i++) {
    const x = 0.12 + i * 0.255, g = (i * 11 % 7) * 0.022;
    caja(x, x + 0.255, 7, 7.07 + g, F - 0.04, 0.6, 'liso', [V2, V1, V3][i % 3]);
  }
  const vides = [[0.35, 0.9], [0.8, 0.4], [1.15, 1.7], [1.6, 0.7], [2.05, 1.9], [2.2, 1.3], [2.9, 1.5], [3.05, 2.1], [3.45, 0.6], [3.8, 1.4], [4.1, 1.75], [4.3, 1.0], [4.8, 0.8], [5.15, 2.3], [5.35, 1.5]];
  vides.forEach((v, i) => {
    const n = 4;
    for (let k = 0; k < n; k++) {
      const w = 0.09 - k * 0.014, d = (k % 2) * 0.03;
      caja(v[0] - w + d, v[0] + w + d, 7 - v[1] * (k + 1) / n, 7 - v[1] * k / n, F - 0.05, F, 'liso', [V1, V3, V2][(i + k) % 3]);
    }
  });
  for (let k = 0; k < 5; k++) caja(5.1 + (k % 2) * 0.05, 5.32 + (k % 2) * 0.05, 3.0 + k * 0.27, 3.27 + k * 0.27, F - 0.07, F, 'liso', k % 2 ? V1 : V2);

  // attic front window, potted plant and lamp on the terrace
  ventana('frente', 3.75, 6.1, 6.5, 8.0, 1.7, {vidrio: GL, marco: MAR, nx: 3});
  caja(5.6, 6.0, 7, 7.22, 0.35, 0.75, 'liso', 0x7a4a38);
  caja(5.45, 6.15, 7.22, 7.5, 0.25, 0.85, 'liso', V3);
  caja(5.6, 6.05, 7.5, 7.65, 0.35, 0.75, 'liso', V1);
  caja(2.95, 3.07, 7.7, 7.98, 1.55, 1.7, 'metal', NEG);

  // ---------- Left ground floor and entrance ----------
  for (const v of [[0.8, 1.9], [2.05, 3.2]]) {
    ventana('frente', v[0], v[1], 1.5, 2.6, F, {vidrio: 0x7f8785, marco: REJ, grosor: 0.05, nx: 5, ny: 4});
  }
  pano('frente', 3.4, 6.1, 0, 2.95, B - 0.01, 'ladrillo', 0x5a3831);
  ventana('frente', 3.5, 4.6, 0.05, 2.5, B - 0.02, {vidrio: 0x23282b, marco: NEG, nx: 2, ny: 3});
  for (let i = 1; i < 8; i++) caja(3.5 + i * 0.1375 - 0.012, 3.5 + i * 0.1375 + 0.012, 0.08, 2.45, B - 0.1, B - 0.03, 'metal', NEG);
  ventana('frente', 4.85, 5.95, 1.1, 2.5, B - 0.02, {vidrio: 0x2d3336, marco: MAR, nx: 2});
  caja(4.7, 6.2, 0, 0.95, -0.4, 0.45, 'liso', TRIM);
  caja(4.65, 6.25, 0.95, 1.02, -0.45, 0.5, 'liso', W);
  caja(3.4, 4.7, 0, 0.05, F, B, 'ladrillo', 0x7c5148);
  // entrance slab with the address
  caja(3.3, 6.25, 2.58, 2.98, -0.5, F, 'liso', W2);
  caja(3.25, 6.3, 2.98, 3.04, -0.55, F, 'liso', TRIM);
  caja(3.4, 6.1, 2.58, 2.95, F, B, 'liso', W2);
  aviso('frente', 3.45, 6.15, 2.65, 2.93, -0.52, 'CALLE 106 Nº 47-07', {fondo: 0xb0a48e, tinta: 0x1c1a18});
  // start of the curved canopy leading to the gate
  const N = 8, ca = 3.1, cb = 4.9;
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N;
    const xa = ca + (cb - ca) * t0, xb = ca + (cb - ca) * t1;
    const y0 = 2.22 + 0.36 * Math.sin(Math.PI * t0), y1 = 2.22 + 0.36 * Math.sin(Math.PI * t1);
    cuad([xa, y0, -1.45], [xb, y1, -1.45], [xb, y1, F], [xa, y0, F], 'liso', 0xb9b2a2);
    cuad([xa, y0 - 0.06, -1.45], [xb, y1 - 0.06, -1.45], [xb, y1, -1.45], [xa, y0, -1.45], 'metal', 0x4a4742);
  }
  for (const x of [ca, cb - 0.05]) {
    caja(x, x + 0.05, 2.16, 2.23, -1.45, F, 'metal', 0x4a4742);
    caja(x, x + 0.05, 0, 2.2, -1.45, -1.4, 'metal', 0x4a4742);
  }

  // front planters
  const jardin = (a, b) => {
    caja(a, b, 0, 0.42, -0.5, F, 'liso', W2);
    const n = Math.floor((b - a) / 0.2);
    for (let i = 0; i < n; i++) {
      const x = a + 0.06 + i * (b - a - 0.1) / n, g = 0.3 + (i * 5 % 7) * 0.045;
      caja(x, x + 0.13, 0.42, 0.42 + g, -0.38 + (i % 3) * 0.1, -0.05 + (i % 2) * 0.12, 'liso', [V3, V1, 0x465a35][i % 3]);
    }
  };
  jardin(0.3, 3.05);
  jardin(6.4, 12.5);

  // side door with its little tiled roof
  ventana('frente', 12.68, 13.48, 0.03, 2.55, F, {vidrio: 0x25292b, marco: NEG, nx: 2, ny: 4});
  for (let i = 1; i < 6; i++) caja(12.68 + i * 0.133 - 0.01, 12.68 + i * 0.133 + 0.01, 0.05, 2.5, F - 0.08, F, 'metal', NEG);
  caja(12.58, X1, 2.68, 2.76, -0.28, F, 'liso', TRIM);
  cuad([12.55, 2.76, -0.32], [X1, 2.76, -0.32], [X1, 3.08, F], [12.55, 3.08, F], 'liso', TJ);
  for (let i = 0; i < 5; i++) {
    const x = 12.66 + i * 0.19;
    cuad([x - 0.07, 2.76, -0.32], [x, 2.83, -0.34], [x, 3.15, F], [x - 0.07, 3.08, F], 'liso', TJ2);
    cuad([x + 0.07, 2.76, -0.32], [x, 2.83, -0.34], [x, 3.15, F], [x + 0.07, 3.08, F], 'liso', TJ2);
  }

  // wall lanterns, warning sign, meter box
  for (const x of [9.65, 0.3]) {
    caja(x - 0.03, x + 0.03, 2.35, 2.75, F - 0.06, F, 'metal', NEG);
    caja(x - 0.08, x + 0.08, 2.5, 2.78, F - 0.24, F - 0.06, 'metal', 0x34383a);
    caja(x - 0.11, x + 0.11, 2.78, 2.83, F - 0.27, F - 0.03, 'metal', NEG);
  }
  aviso('frente', 10.2, 10.85, 3.0, 3.4, F - 0.06, 'PELIGRO', {fondo: 0xe8bd1c, tinta: 0x1a1a1a});
  caja(10.2, 10.85, 3.0, 3.4, F - 0.05, F, 'metal', 0xd0a818);
  caja(6.4, 6.52, 3.85, 4.05, F - 0.04, F, 'liso', 0xd0ccc0);

  // ---------- Left side facade ----------
  caja(0.04, X0, 6.88, 7, F, ZB, 'liso', TRIM);
  for (const v of [[0.9, 2.7], [3.3, 5.1]]) {
    ventana('izq', v[0], v[1], 1.65, 2.6, X0, {vidrio: 0x4b5355, marco: MAR, grosor: 0.05, nx: 6, ny: 3});
  }
  ventana('izq', 7.2, 8.8, 1.3, 2.6, X0, {vidrio: GL, marco: MAR, nx: 4, ny: 2});
  ventana('izq', 10.4, 12.0, 1.0, 2.6, X0, {vidrio: 0x9aa09c, marco: REJ, nx: 5, ny: 4});
  ventana('izq', 7.2, 8.8, 4.2, 5.6, X0, {vidrio: GL, marco: MAR, nx: 3});
  ventana('izq', 10.4, 12.0, 4.2, 5.6, X0, {vidrio: GL, marco: MAR, nx: 3});
  ventana('izq', 4.0, 5.4, 6.6, 8.0, 1.3, {vidrio: GL, marco: MAR, nx: 2});
  ventana('izq', 7.6, 9.0, 6.6, 8.0, 1.3, {vidrio: GL, marco: MAR, nx: 2});
  for (const v of [[13.8, 15.4], [16.5, 18.1]]) {
    ventana('izq', v[0], v[1], 1.1, 2.6, X0, {vidrio: GL, marco: MAR, nx: 4, ny: 3});
    ventana('izq', v[0], v[1], 3.9, 5.3, X0, {vidrio: GL, marco: MAR, nx: 4, ny: 2});
  }
  // flue pipe at the front-left corner
  caja(1.0, 1.17, 6.1, 9.75, 1.95, 2.12, 'metal', 0xa89f8e);
  caja(0.96, 1.21, 9.75, 9.85, 1.91, 2.16, 'metal', 0x8d8577);
  caja(1.15, 1.3, 8.0, 8.06, 2.0, 2.07, 'metal', 0x8d8577);

  // ---------- Rear facades (inferred) ----------
  rejilla(0.8, 9.4, 0.9, 5.5, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 18.9, {vidrio: GL, marco: MAR, nx: 3});
  }, {margenX: 0.5, margenY: 0.4});
  for (const y of [1.1, 4.2]) ventana('fondo', 10.8, 12.8, y, y + 1.4, ZB, {vidrio: GL, marco: MAR, nx: 3});
}
