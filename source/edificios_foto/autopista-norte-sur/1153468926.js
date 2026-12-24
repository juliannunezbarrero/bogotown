export const medidas = { ancho: 10.9, fondo: 25.2, alto: 20.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 'ladrillo', BR = 0xb8744f, BO = 0x9a5b3e, MC = 0x2b2523, VI = 0x46535f, CO = 0xb9ada0, NG = 0x1c1c1e;
  const sal = { frente: -1, izq: -1, der: 1, fondo: 1 };

  // box expressed relative to a facade
  const bx = (c, a0, a1, y0, y1, pa, pb, m, col) => {
    const p0 = Math.min(pa, pb), p1 = Math.max(pa, pb);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, p0, p1, m, col);
    else caja(p0, p1, y0, y1, a0, a1, m, col);
  };
  // wall skin with real openings
  const muro = (c, a0, a1, y0, y1, pe, pi, cols, rows) => {
    let a = a0;
    for (const [c0, c1] of cols) {
      if (c0 > a) bx(c, a, c0, y0, y1, pe, pi, L, BR);
      let y = y0;
      for (const [r0, r1] of rows) {
        if (r0 > y) bx(c, c0, c1, y, r0, pe, pi, L, BR);
        y = r1;
      }
      if (y1 > y) bx(c, c0, c1, y, y1, pe, pi, L, BR);
      a = c1;
    }
    if (a1 > a) bx(c, a, a1, y0, y1, pe, pi, L, BR);
  };
  // window with asymmetric mullions and brick sill
  const vent = (c, a0, a1, y0, y1, p, inv) => {
    const s = sal[c], h = y1 - y0, w = a1 - a0;
    bx(c, a0, a1, y0, y0 + 0.09, p, p + s * 0.2, L, BO);
    ventana(c, a0, a1, y0 + 0.09, y1, p, { vidrio: VI, marco: MC, grosor: 0.06, saliente: 0.06 });
    const m = a0 + w * (inv ? 0.34 : 0.66), yh = y0 + 0.09 + h * 0.27;
    bx(c, m - 0.025, m + 0.025, y0 + 0.12, y1 - 0.03, p, p + s * 0.05, 'metal', MC);
    bx(c, a0 + 0.03, a1 - 0.03, yh - 0.025, yh + 0.025, p, p + s * 0.045, 'metal', MC);
  };
  const fila = k => [1.38 + 2.7 * k, 2.88 + 2.7 * k];
  const altas = [2, 3, 4, 5].map(fila);
  const cinco = [1, 2, 3, 4, 5].map(fila);
  const todas = [0, 1, 2, 3, 4, 5].map(fila);
  const sofito = (x0, x1, z0, z1, y, col) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', col);

  // ---------- FRONT RIGHT BAY, UPPER FOUR FLOORS ----------
  caja(3.2, 10.6, 6.1, 17.0, 0.25, 6.0, L, BR);
  const cF = [[5.65, 7.2], [8.2, 9.8]];
  muro('frente', 3.2, 10.85, 6.1, 17.6, 0, 0.25, cF, altas);
  for (const [a, b] of cF) for (const [r, t] of altas) vent('frente', a, b, r, t, 0.25);
  const cA = [[1.3, 2.9]];
  muro('der', 0.25, 6.0, 6.1, 17.6, 10.85, 10.6, cA, altas);
  for (const [r, t] of altas) vent('der', 1.3, 2.9, r, t, 10.6);
  caja(3.2, 3.42, 17.0, 17.6, 0.25, 6.0, L, BR);
  caja(3.42, 10.6, 17.0, 17.6, 5.78, 6.0, L, BR);
  techo(3.42, 10.6, 0.25, 5.78, 17.02, 'concreto', 0x8d8983);

  // ---------- FRONT LEFT BAY ----------
  const cL = [[0.9, 2.4]];
  caja(0, 3.2, 6.1, 16.6, 0.95, 6.0, L, BR);
  muro('frente', 0, 3.2, 6.1, 17.1, 0.7, 0.95, cL, altas);
  for (const [r, t] of altas) vent('frente', 0.9, 2.4, r, t, 0.95);
  caja(0, 3.2, 3.35, 6.1, 1.55, 6.0, L, BR);
  muro('frente', 0, 3.2, 3.35, 6.1, 1.3, 1.55, cL, [fila(1)]);
  vent('frente', 0.9, 2.4, 4.08, 5.58, 1.55);
  caja(0, 3.2, 0, 3.35, 2.15, 6.0, L, BR);
  muro('frente', 0, 3.2, 0, 3.35, 1.9, 2.15, cL, [fila(0)]);
  vent('frente', 0.9, 2.4, 1.38, 2.88, 2.15);
  sofito(0, 3.2, 0.7, 1.55, 6.09, CO);
  sofito(0, 3.2, 1.3, 2.15, 3.34, CO);
  techo(0.22, 3.2, 0.95, 6.0, 16.62, 'concreto', 0x8d8983);
  // window signs
  aviso('frente', 1.0, 1.82, 7.35, 8.15, 0.18, 'SE VENDE', { fondo: 0xe9e3d3, tinta: 0x3a3028 });
  aviso('frente', 1.0, 1.82, 7.02, 7.26, 0.18, 'OFICINA', { fondo: 0xe6d98f, tinta: 0x222222 });
  aviso('frente', 0.98, 1.86, 4.72, 5.1, 1.48, 'Plenitud', { fondo: 0x8d979d, tinta: 0x25303a });
  // garage grille and low walls of the ramp
  caja(0.3, 3.15, 0, 1.12, 1.84, 1.9, 'metal', 0x241c19);
  for (let i = 0; i < 15; i++) caja(0.38 + i * 0.19, 0.42 + i * 0.19, 0, 1.1, 1.8, 1.84, 'metal', 0x4a3a32);
  caja(0, 0.28, 0, 1.15, -1.0, 1.9, L, BR);
  caja(0, 0.3, 1.15, 1.23, -1.02, 1.9, L, BO);
  caja(3.2, 3.5, 0, 1.2, -1.4, 0.15, L, BR);
  caja(3.18, 3.52, 1.2, 1.28, -1.42, 0.15, L, BO);

  // ---------- FRONT RIGHT BAY, LOWER TWO FLOORS ----------
  caja(3.2, 8.7, 0, 6.1, 0.4, 6.0, L, BR);
  caja(8.7, 10.55, 0, 6.1, 2.4, 6.0, L, BR);
  caja(3.2, 3.7, 0, 6.1, 0.15, 0.4, L, BR);
  caja(5.2, 5.9, 0, 6.1, 0.15, 0.4, L, BR);
  caja(8.1, 8.7, 0, 6.1, 0.15, 0.4, L, BR);
  caja(3.7, 5.2, 0, 0.6, 0.15, 0.4, L, BR);
  caja(3.7, 5.2, 3.0, 6.1, 0.15, 0.4, L, BR);
  caja(5.9, 8.1, 0, 1.0, 0.15, 0.4, L, BR);
  caja(5.9, 8.1, 3.1, 3.6, 0.15, 0.4, L, BR);
  caja(5.9, 8.1, 5.6, 6.1, 0.15, 0.4, L, BR);
  caja(5.9, 8.1, 1.0, 3.1, 0.27, 0.4, L, BR);
  caja(5.9, 8.1, 3.6, 5.6, 0.27, 0.4, L, BR);
  muro('der', 2.4, 6.0, 0, 6.1, 10.75, 10.55, [[3.3, 5.3]], [[1.0, 3.1], [3.6, 5.6]]);
  // gridded entrance door
  ventana('frente', 3.7, 5.2, 0.6, 3.0, 0.38, { vidrio: 0x4b4a44, marco: 0x2a211c, grosor: 0.07, saliente: 0.08, nx: 5, ny: 6 });
  caja(4.42, 4.48, 0.6, 2.6, 0.27, 0.38, 'metal', 0x2a211c);
  aviso('frente', 5.35, 5.72, 2.78, 2.98, 0.13, '126A', { fondo: 0x5a4636, tinta: 0xe0d6c0 });
  // brick moulding between lower and upper body
  caja(3.2, 10.8, 5.86, 6.1, 0.07, 0.4, L, BO);
  caja(10.4, 10.8, 5.86, 6.1, 0.4, 6.0, L, BO);
  caja(3.2, 10.88, 6.1, 6.28, -0.06, 0, L, BO);
  caja(10.85, 10.89, 6.1, 6.28, 0, 6.0, L, BO);
  sofito(3.2, 10.85, 0, 2.4, 6.09, CO);
  sofito(8.7, 10.8, 0.07, 2.4, 5.85, CO);
  sofito(10.55, 10.85, 2.4, 6.0, 6.09, CO);

  // TAJBODY sign and its leaf emblem
  const VO = 0xc3bb52, VT = 0x4a4a1c;
  caja(6.0, 8.0, 1.62, 2.2, 0.17, 0.27, 'liso', VO);
  caja(6.25, 7.75, 1.5, 2.34, 0.18, 0.27, 'liso', VO);
  aviso('frente', 6.08, 7.92, 1.78, 2.18, 0.16, 'TAJBODY', { fondo: VO, tinta: VT });
  aviso('frente', 6.9, 7.85, 1.62, 1.77, 0.16, 'Medical Center', { fondo: VO, tinta: VT });
  for (let i = 0; i < 7; i++) {
    const t = Math.PI * (0.1 + 0.8 * i / 6), r = 0.52, w = 0.17;
    const q = (rr, tt) => [7.0 + Math.cos(tt) * rr, 2.28 + Math.sin(tt) * rr, 0.2 - 0.004 * (i % 2)];
    cuad(q(0, t), q(r * 0.7, t - w), q(r, t), q(r * 0.7, t + w), 'liso', i % 2 ? VO : 0xa9a13f);
  }

  // ---------- CHAMFERED CORNER ENTRANCE ----------
  const ch = (t, y, o) => [8.7 + 2.05 * t + 0.74 * o, y, 0.15 + 2.25 * t - 0.674 * o];
  const chq = (t0, t1, y0, y1, o, m, c) => cuad(ch(t0, y0, o), ch(t1, y0, o), ch(t1, y1, o), ch(t0, y1, o), m, c);
  chq(0, 1, 0, 6.1, 0, 'vidrio', 0x55606a);
  chq(0, 1, 2.95, 3.5, 0.05, 'liso', 0x9c9a3c);
  chq(0.36, 0.64, 3.1, 3.35, 0.06, 'liso', 0xd8d27a);
  for (let i = 0; i <= 10; i++) {
    const t = 0.01 + i * 0.097;
    chq(t, t + 0.01, 3.5, 5.86, 0.03, 'metal', 0x33302e);
  }
  for (const t of [0, 0.27, 0.49, 0.71, 0.975]) chq(t, t + 0.025, 0.6, 2.95, 0.03, 'metal', 0x2b2725);
  for (const y of [0.6, 2.88, 4.7]) chq(0, 1, y, y + 0.07, 0.035, 'metal', 0x2b2725);
  chq(0.035, 0.26, 0.9, 2.75, 0.03, 'liso', 0xb9a596);
  chq(0.09, 0.2, 1.7, 2.35, 0.04, 'liso', 0xd6ab90);
  // steps
  for (let i = 0; i < 4; i++) caja(8.9, 10.88 - i * 0.02, i * 0.15, (i + 1) * 0.15, -0.95 + i * 0.3, 2.42, L, i % 2 ? 0xa9644a : 0xb56f52);
  caja(8.7, 8.9, 0, 0.6, -0.05, 2.42, L, BR);
  // round brick column
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6, r = 0.27, x = 10.45, z = 0.42;
    cuad([x + r * Math.cos(a), 0.55, z + r * Math.sin(a)], [x + r * Math.cos(b), 0.55, z + r * Math.sin(b)],
         [x + r * Math.cos(b), 6.1, z + r * Math.sin(b)], [x + r * Math.cos(a), 6.1, z + r * Math.sin(a)], L, 0xa9694a);
  }

  // ---------- ACCESS RAMP ----------
  caja(3.5, 5.6, 0, 0.6, -1.2, 0.15, 'concreto', 0x55524f);
  techo(3.5, 5.6, -1.2, 0.15, 0.61, L, 0xa9644a);
  cuad([5.6, 0.6, -1.2], [8.7, 0.03, -1.2], [8.7, 0.03, 0.15], [5.6, 0.6, 0.15], 'concreto', 0x77736e);
  cuad([5.6, 0, -1.2], [8.7, 0, -1.2], [8.7, 0.03, -1.2], [5.6, 0.6, -1.2], 'liso', 0x2a2a2c);
  baranda('frente', 3.55, 5.6, 0.6, -1.15, { alto: 0.95, color: NG, cada: 1.0 });
  for (let i = 0; i <= 3; i++) {
    const x = 5.62 + i * 1.01, y = 0.6 - (x - 5.6) * 0.184;
    caja(x - 0.025, x + 0.025, 0, y + 0.95, -1.17, -1.12, 'metal', NG);
  }
  for (const h of [0.5, 0.92]) cuad([5.6, 0.6 + h, -1.145], [8.68, 0.03 + h, -1.145], [8.68, 0.08 + h, -1.145], [5.6, 0.65 + h, -1.145], 'metal', NG);

  // ---------- MIDDLE BODY ----------
  caja(0, 10.2, 0, 16.6, 6.0, 9.6, L, BR);
  muro('der', 6.0, 9.6, 0, 17.1, 10.45, 10.2, [[6.6, 8.15]], todas);
  todas.forEach(([r, t], k) => {
    vent('der', 6.6, 8.15, r, t, 10.2);
    if (k === 0) pano('der', 6.7, 7.55, r + 0.55, t - 0.1, 10.27, 'liso', 0xd9dce0);
  });
  aviso('der', 8.55, 9.3, 3.3, 3.65, 10.47, 'EDIFICIO', { fondo: 0x4a3a2c, tinta: 0xd8c9a0 });
  techo(0.22, 10.2, 6.0, 9.6, 16.62, 'concreto', 0x8d8983);

  // ---------- STAIR TOWER WITH BALCONIES ----------
  caja(0, 5.5, 0, 16.6, 9.6, 14.6, L, BR);
  techo(0.22, 5.5, 9.6, 14.6, 16.62, 'concreto', 0x8d8983);
  caja(5.5, 9.7, 0, 19.8, 9.6, 14.6, L, BR);
  caja(9.7, 10.45, 0, 19.8, 9.6, 10.1, L, BR);
  caja(9.7, 10.45, 0, 19.8, 13.4, 14.6, L, BR);
  caja(9.7, 10.45, 16.75, 19.8, 10.1, 13.4, L, BR);
  caja(5.44, 10.51, 19.55, 19.85, 9.54, 14.66, L, BO);
  techo(5.6, 10.35, 9.7, 14.5, 19.87, 'concreto', 0x8d8983);
  caja(7.0, 7.05, 19.8, 20.18, 11, 11.05, 'metal', 0x777777);
  // projecting block above the top balcony
  caja(9.7, 10.85, 16.6, 17.35, 9.9, 13.6, L, BR);
  caja(9.7, 10.89, 17.35, 17.55, 9.85, 13.65, L, BO);
  sofito(9.7, 10.85, 9.9, 13.6, 16.59, CO);
  const zb0 = 9.95, zb1 = 13.55;
  const diag = (x, za, ya, zc, yc) => cuad([x, ya - 0.03, za], [x, yc - 0.03, zc], [x, yc + 0.03, zc], [x, ya + 0.03, za], 'metal', NG);
  for (let k = 1; k <= 5; k++) {
    const f = 0.85 + 2.7 * k;
    ventana('der', 10.3, 12.5, f + 0.05, f + 2.3, 9.7, { vidrio: VI, marco: MC, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1 });
    caja(9.7, 10.85, f - 0.32, f + 0.3, zb0, zb1, L, BR);
    caja(9.7, 10.88, f + 0.3, f + 0.37, zb0 - 0.03, zb1 + 0.03, L, BO);
    sofito(9.7, 10.85, zb0, zb1, f - 0.33, CO);
    const y0 = f + 0.42, y1 = f + 1.0;
    caja(10.79, 10.85, y1, y1 + 0.06, zb0, zb1, 'metal', NG);
    caja(10.8, 10.84, y0, y0 + 0.04, zb0, zb1, 'metal', NG);
    const n = 4, d = (zb1 - zb0 - 0.05) / n;
    for (let i = 0; i <= n; i++) caja(10.79, 10.84, f + 0.36, y1, zb0 + i * d, zb0 + i * d + 0.05, 'metal', NG);
    for (let i = 0; i < n; i++) {
      const a = zb0 + i * d + 0.02, b = a + d;
      diag(10.815, a, y0, b, y1);
      diag(10.82, a, y1, b, y0);
    }
    for (const z of [zb0, zb1 - 0.04]) {
      caja(10.45, 10.8, y1, y1 + 0.06, z, z + 0.04, 'metal', NG);
      cuad([10.45, y0, z + 0.02], [10.8, y1 - 0.05, z + 0.02], [10.8, y1, z + 0.02], [10.45, y0 + 0.05, z + 0.02], 'metal', NG);
    }
  }
  // side entrance under the balconies
  caja(9.7, 10.85, 0, 0.15, 10.0, 13.5, L, 0xa9644a);
  caja(9.7, 10.55, 0.15, 0.3, 10.1, 13.4, L, 0xb56f52);
  ventana('der', 10.4, 12.7, 0.3, 2.75, 9.7, { vidrio: 0x3c4146, marco: 0x3a2a20, grosor: 0.09, saliente: 0.07, nx: 3, ny: 1 });

  // ---------- REAR BODY ----------
  caja(0, 10.2, 0, 16.6, 14.6, 24.95, L, BR);
  techo(0.22, 10.2, 14.6, 24.95, 16.62, 'concreto', 0x8d8983);
  const cB = [[17.5, 19.0], [20.1, 21.6], [22.7, 24.2]];
  muro('der', 14.6, 24.95, 3.4, 17.1, 10.45, 10.2, cB, cinco);
  for (const [a, b] of cB) for (const [r, t] of cinco) vent('der', a, b, r, t, 10.2);
  // two shopfronts
  muro('der', 14.6, 24.95, 0, 3.4, 10.45, 10.2, [[17.0, 20.3], [20.9, 24.3]], [[0.12, 2.6]]);
  ventana('der', 17.0, 20.3, 0.12, 2.6, 10.2, { vidrio: 0x39424a, marco: NG, grosor: 0.08, saliente: 0.07, nx: 4, ny: 2 });
  ventana('der', 20.9, 24.3, 0.12, 2.6, 10.2, { vidrio: 0x4a5258, marco: NG, grosor: 0.08, saliente: 0.07, nx: 3, ny: 1 });
  caja(10.45, 10.55, 2.6, 3.3, 16.9, 20.4, 'liso', 0x17171a);
  caja(10.45, 10.55, 2.6, 3.3, 20.8, 24.4, 'liso', 0x17171a);
  aviso('der', 17.1, 20.2, 2.68, 3.22, 10.56, 'El Paraíso', { fondo: 0x17171a, tinta: 0xe8e4da });
  pano('der', 21.8, 23.4, 2.84, 3.06, 10.56, 'liso', 0xc9a24a);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++)
    pano('der', 17.18 + i * 0.82, 17.68 + i * 0.82, 0.3 + j * 0.42, 0.6 + j * 0.42, 10.275, 'liso', [0xb8473a, 0xd9cfb8, 0x4f7a8c, 0xc99a3c][(i + j) % 4]);

  // ---------- REAR FACADE ----------
  const cT = [[1.4, 2.9], [4.5, 6.0], [7.6, 9.1]];
  muro('fondo', 0, 10.45, 0, 17.1, 25.17, 24.95, cT, cinco);
  for (const [a, b] of cT) for (const [r, t] of cinco) vent('fondo', a, b, r, t, 24.95);

  // ---------- PARAPETS, DENTILS AND COPINGS ----------
  caja(0, 0.22, 16.6, 17.1, 0.95, 24.95, L, BR);
  caja(0, 0.26, 17.1, 17.2, 0.95, 25.18, L, BO);
  caja(0, 3.2, 16.95, 17.2, 0.64, 0.98, L, BO);
  caja(3.14, 10.89, 17.42, 17.68, -0.07, 0.28, L, BO);
  caja(10.57, 10.89, 17.42, 17.68, 0.28, 6.03, L, BO);
  caja(3.16, 3.45, 17.6, 17.68, 0.28, 6.03, L, BO);
  caja(3.45, 10.57, 17.6, 17.68, 5.75, 6.03, L, BO);
  caja(10.17, 10.5, 16.95, 17.2, 6.03, 9.54, L, BO);
  caja(10.17, 10.5, 16.95, 17.2, 14.66, 25.18, L, BO);
  caja(0.26, 10.17, 17.1, 17.2, 24.92, 25.18, L, BO);
  for (let i = 0; i < 38; i++) caja(3.24 + i * 0.2, 3.34 + i * 0.2, 17.3, 17.42, -0.045, 0, L, 0x7d4932);
  for (let i = 0; i < 16; i++) caja(0.05 + i * 0.2, 0.15 + i * 0.2, 16.83, 16.95, 0.66, 0.7, L, 0x7d4932);
  for (let i = 0; i < 29; i++) caja(10.85, 10.88, 17.3, 17.42, 0.1 + i * 0.2, 0.2 + i * 0.2, L, 0x7d4932);
}
