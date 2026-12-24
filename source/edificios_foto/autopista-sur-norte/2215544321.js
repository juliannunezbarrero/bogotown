export const medidas = { ancho: 14.8, fondo: 26.7, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSC = 0x45474f, LUZ = 0xb9bec8, LAMA = 0x9a9fa8, BLANCO = 0xd9dad8;
  const FIN = 0xc6d0d4, REJA = 0xb6babc;
  // oblique street line
  const fz = x => 1.1 * x / 14.8;

  // prism from four plan points
  const prisma = (a, b, c, d, y0, y1, m, col) => {
    const q = (p, r) => cuad([p[0], y0, p[1]], [r[0], y0, r[1]], [r[0], y1, r[1]], [p[0], y1, p[1]], m, col);
    q(a, b); q(b, c); q(c, d); q(d, a);
    cuad([a[0], y1, a[1]], [b[0], y1, b[1]], [c[0], y1, c[1]], [d[0], y1, d[1]], m, col);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y0, c[1]], [d[0], y0, d[1]], m, col);
  };
  // strip parallel to the facade
  const pr = (x0, x1, y0, y1, d0, d1, m, col) =>
    prisma([x0, fz(x0) + d0], [x1, fz(x1) + d0], [x1, fz(x1) + d1], [x0, fz(x0) + d1], y0, y1, m, col);
  // volume with oblique front and straight back
  const pv = (x0, x1, y0, y1, d0, zb, m, col) =>
    prisma([x0, fz(x0) + d0], [x1, fz(x1) + d0], [x1, zb], [x0, zb], y0, y1, m, col);

  // ---------- GROUND FLOOR: parking behind slats ----------
  pv(0.3, 14.2, 0, 2.95, 0.6, 18.5, 'liso', 0x2b2e33);
  caja(0, 0.3, 0, 11.8, 0.1, 18.5, 'liso', BLANCO);
  pr(0.3, 0.8, 0, 2.95, 0.3, 0.65, 'liso', BLANCO);
  const G0 = 4.6, G1 = 8.8;
  pr(0.8, G0, 0, 0.28, 0.3, 0.65, 'concreto', 0xc4c6c8);
  pr(G1, 14.45, 0, 0.28, 0.3, 0.65, 'concreto', 0xc4c6c8);
  caja(14.15, 14.45, 0, 0.28, 1.4, 18.5, 'concreto', 0xc4c6c8);
  for (let x = 0.95; x < 14.4; x += 0.25) {
    if (x > G0 - 0.08 && x < G1 + 0.08) continue;
    caja(x - 0.04, x + 0.04, 0.28, 2.95, fz(x) + 0.36, fz(x) + 0.64, 'metal', LAMA);
  }
  for (let z = 1.6; z < 18.45; z += 0.25)
    caja(14.18, 14.4, 0.28, 2.95, z - 0.04, z + 0.04, 'metal', LAMA);
  // vehicle gate
  for (let x = G0 + 0.2; x < G1 - 0.1; x += 0.2)
    caja(x - 0.025, x + 0.025, 0.12, 2.75, fz(x) + 0.48, fz(x) + 0.64, 'metal', 0x858a92);
  pr(G0, G1, 0.05, 0.15, 0.45, 0.63, 'metal', 0x6b7078);
  pr(G0, G1, 2.7, 2.82, 0.45, 0.63, 'metal', 0x6b7078);
  for (const x of [G0, (G0 + G1) / 2, G1])
    caja(x - 0.06, x + 0.06, 0, 2.95, fz(x) + 0.4, fz(x) + 0.65, 'metal', 0x6b7078);
  for (const x of [G0 - 0.1, G1 + 0.1]) {
    caja(x - 0.08, x + 0.08, 0, 0.35, fz(x) + 0.2, fz(x) + 0.4, 'liso', 0xe0b020);
    caja(x - 0.085, x + 0.085, 0.13, 0.23, fz(x) + 0.19, fz(x) + 0.4, 'liso', 0x222222);
  }
  caja(9.05, 9.7, 1.65, 2.2, fz(9.05) + 0.28, fz(9.7) + 0.6, 'liso', 0x24262a);
  aviso('frente', 9.07, 9.68, 1.67, 2.18, fz(9.05) + 0.27, 'KIA', {fondo: 0x24262a, tinta: 0xffffff});

  // ---------- PROJECTING SLAB EDGE ----------
  pv(0, 14.72, 2.95, 3.4, 0.08, 18.5, 'metal', LUZ);
  pv(0, 14.8, 3.4, 3.65, 0, 18.5, 'liso', 0x34363a);

  // ---------- DOUBLE STOREY GLASS BOX ----------
  pv(0.3, 14.45, 3.65, 7.6, 0.35, 18.5, 'vidrio', 0x71858c);
  pv(0.3, 14.45, 7.6, 11.8, 0.35, 18.5, 'vidrio', 0x9db4c0);
  // intermediate floor edge
  pr(0.3, 14.47, 7.5, 7.85, 0.33, 0.37, 'liso', 0xa3adb2);
  caja(14.43, 14.47, 7.5, 7.85, 1.41, 17.3, 'liso', 0xa3adb2);
  // pale columns read through the glazing
  for (const x of [3.6, 11.7])
    for (const [a, b] of [[3.65, 7.5], [7.85, 11.8]])
      pr(x - 0.2, x + 0.2, a, b, 0.335, 0.36, 'vidrio', 0xd3dee2);
  for (const z of [2.9, 11.3])
    for (const [a, b] of [[3.65, 7.5], [7.85, 11.8]])
      caja(14.44, 14.465, a, b, z - 0.22, z + 0.22, 'vidrio', 0xd3dee2);
  // horizontal glass joints
  for (const y of [5.65, 9.8]) {
    pr(0.3, 14.47, y - 0.015, y + 0.015, 0.325, 0.36, 'metal', FIN);
    caja(14.44, 14.475, y - 0.015, y + 0.015, 1.41, 17.3, 'metal', FIN);
  }
  // vertical fins: 6 bays to the street, 7 on the side
  const bx = (14.45 - 0.3) / 6;
  for (let i = 0; i <= 6; i++) {
    const x = 0.3 + i * bx;
    caja(x - 0.025, x + 0.025, 3.65, 11.8, fz(x) + 0.13, fz(x) + 0.4, 'metal', FIN);
    for (const y of [3.65, 5.6, 9.75, 11.62])
      caja(x - 0.06, x + 0.06, y, y + 0.18, fz(x) + 0.2, fz(x) + 0.4, 'metal', 0x7d858a);
  }
  const bz = (17.3 - 1.43) / 7;
  for (let i = 0; i <= 7; i++) {
    const z = 1.43 + i * bz;
    caja(14.4, 14.67, 3.65, 11.8, z - 0.025, z + 0.025, 'metal', FIN);
    for (const y of [3.65, 5.6, 9.75, 11.62])
      caja(14.4, 14.6, y, y + 0.18, z - 0.06, z + 0.06, 'metal', 0x7d858a);
  }
  // pale pier at the rear end of the side glazing
  caja(14.0, 14.62, 3.65, 11.8, 17.3, 18.5, 'concreto', 0xd0d1cd);

  // ---------- DARK FASCIA ----------
  pv(0, 14.68, 11.8, 14.7, 0.1, 18.5, 'liso', OSC);
  for (let i = 1; i < 6; i++) {
    const x = 0.3 + i * bx;
    pr(x - 0.012, x + 0.012, 11.8, 14.7, 0.088, 0.12, 'liso', 0x5d6068);
  }
  for (let i = 1; i < 8; i++) {
    const z = 1.2 + i * 17.3 / 8;
    caja(14.66, 14.692, 11.8, 14.7, z - 0.012, z + 0.012, 'liso', 0x5d6068);
  }
  for (const y of [12.77, 13.73]) {
    pr(0, 14.69, y - 0.012, y + 0.012, 0.088, 0.12, 'liso', 0x5d6068);
    caja(14.66, 14.692, y - 0.012, y + 0.012, 1.2, 18.5, 'liso', 0x5d6068);
  }
  pr(0, 14.7, 11.76, 11.86, 0.08, 0.3, 'metal', 0x2f3136);
  caja(14.4, 14.7, 11.76, 11.86, 1.2, 18.5, 'metal', 0x2f3136);

  // ---------- KIA LOGOS (extruded strokes) ----------
  const trazos = [
    [[0, 0], [0.27, 0], [0.27, 1], [0, 1]],
    [[0.27, 0.3], [0.27, 0.6], [0.95, 1], [1.4, 1]],
    [[0.72, 0.58], [1.02, 0.77], [1.78, 0], [1.36, 0]],
    [[1.42, 0], [1.78, 0], [2.46, 1], [2.1, 1]],
    [[2.1, 1], [2.46, 1], [3.2, 0], [2.84, 0]],
    [[2.84, 0], [3.2, 0], [3.68, 0.62], [3.68, 1], [3.62, 1]],
    [[3.63, 0], [3.9, 0], [3.9, 1], [3.63, 1]]
  ];
  const logo = (pt) => {
    for (const t of trazos) {
      const n = t.length;
      const f = t.map(p => pt(p[0], p[1], 1));
      const b = t.map(p => pt(p[0], p[1], 0));
      cuad(f[0], f[1], f[2], f[3], 'liso', 0xf2f3f3);
      if (n === 5) cuad(f[0], f[3], f[4], f[0], 'liso', 0xf2f3f3);
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        cuad(b[i], b[j], f[j], f[i], 'liso', 0xc9cbcd);
      }
    }
  };
  logo((u, v, s) => { const x = 5.5 + u; return [x, 12.8 + v, fz(x) + (s ? -0.03 : 0.1)]; });
  logo((u, v, s) => [s ? 14.79 : 14.68, 12.8 + v, 2.4 + u * 0.95]);
  aviso('der', 13.4, 16.2, 12.85, 13.45, 14.7, 'Metrokia', {fondo: OSC, tinta: 0xf2f3f3});

  // ---------- LOUVRED CROWN ----------
  pr(0, 14.66, 14.7, 15.95, 0.14, 0.26, 'metal', REJA);
  caja(14.54, 14.66, 14.7, 15.95, 1.25, 18.5, 'metal', REJA);
  caja(0, 0.12, 14.7, 15.95, 0.15, 18.5, 'metal', REJA);
  caja(0, 14.66, 14.7, 15.95, 18.38, 18.5, 'metal', REJA);
  for (let k = 0; k < 9; k++) {
    const y = 14.74 + k * 0.14;
    pr(0, 14.7, y, y + 0.065, 0.09, 0.16, 'metal', 0xd2d5d6);
    caja(14.64, 14.71, y, y + 0.065, 1.19, 18.5, 'metal', 0xd2d5d6);
  }
  pr(0, 14.72, 15.94, 16.0, 0.08, 0.3, 'metal', 0xc8cbcc);
  caja(14.5, 14.72, 15.94, 16.0, 1.18, 18.5, 'metal', 0xc8cbcc);

  // ---------- ROOF ----------
  techo(0.12, 14.54, 1.4, 18.38, 14.73, 'concreto', 0x9a9b98);
  caja(9.8, 14.2, 14.7, 16.9, 15.3, 18.3, 'liso', 0xa9adaf);
  caja(9.7, 14.3, 16.8, 16.95, 15.2, 18.4, 'metal', 0x8b9093);
  for (let k = 0; k < 5; k++)
    caja(14.18, 14.23, 16.05 + k * 0.14, 16.11 + k * 0.14, 15.4, 18.2, 'metal', 0xd2d5d6);
  caja(3, 5, 14.7, 15.7, 8, 9.4, 'metal', 0xb0b4b6);
  caja(6, 8, 14.7, 15.7, 8, 9.4, 'metal', 0xb0b4b6);
  // satellite dish
  caja(13.57, 13.63, 14.7, 17.2, 14.47, 14.53, 'metal', 0x8b9093);
  caja(13.6, 13.68, 16.8, 17.6, 14.25, 14.75, 'metal', 0xdadcdc);
  caja(13.6, 13.68, 16.95, 17.45, 14.1, 14.9, 'metal', 0xdadcdc);

  // ---------- GLAZED STAIR VOLUME WITH BRACING ----------
  caja(0, 14.0, 0, 13.2, 18.5, 20.8, 'liso', 0x9aa0a4);
  caja(13.98, 14.02, 0.3, 13.1, 18.5, 20.6, 'vidrio', 0x86a0ac);
  caja(13.4, 14.1, 0, 13.6, 20.6, 20.8, 'liso', 0x5a5e62);
  caja(13.4, 14.1, 13.1, 13.3, 18.5, 20.8, 'metal', 0x6b7074);
  caja(13.9, 14.1, 0, 0.3, 18.5, 20.8, 'concreto', 0xb4b6b6);
  const hB = 12.8 / 5;
  for (let k = 0; k < 5; k++) {
    const y0 = 0.3 + k * hB, y1 = y0 + hB;
    caja(13.98, 14.07, y0 - 0.05, y0 + 0.05, 18.5, 20.6, 'metal', 0xe4e7e8);
    const za = k % 2 ? 20.5 : 18.6, zb = k % 2 ? 18.6 : 20.5;
    cuad([14.035, y0, za], [14.035, y0 + 0.17, za], [14.035, y1, zb], [14.035, y1 - 0.17, zb], 'metal', 0xe4e7e8);
  }
  caja(13.98, 14.07, 0.3, 13.1, 19.52, 19.58, 'metal', 0xc3ced2);

  // ---------- REAR VOLUME ----------
  caja(0, 12.5, 0, 12.4, 20.8, 26.6, 'concreto', 0xb9bab6);
  techo(0.2, 12.3, 20.9, 26.4, 12.42, 'concreto', 0x989996);
  caja(0, 12.5, 12.4, 12.9, 26.42, 26.6, 'liso', OSC);
  caja(12.32, 12.5, 12.4, 12.9, 20.8, 26.42, 'liso', OSC);
  caja(0, 0.18, 12.4, 12.9, 20.8, 26.42, 'liso', OSC);
  for (const [y0, y1] of [[4.4, 6.8], [8.6, 11]]) {
    rejilla(0.6, 11.9, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 26.6, {vidrio: 0x7f959f, marco: 0x5a5e62, nx: 2});
    }, {margenX: 0.3, margenY: 0});
    rejilla(21.2, 26.2, y0, y1, 2, 1, (a0, a1, b0, b1) => {
      ventana('der', a0, a1, b0, b1, 12.5, {vidrio: 0x7f959f, marco: 0x5a5e62, nx: 2});
    }, {margenX: 0.3, margenY: 0});
  }
  // service doors at the back
  pano('fondo', 1.2, 4.2, 0, 2.7, 26.62, 'metal', 0x7d8288);
  pano('fondo', 9.6, 10.6, 0, 2.2, 26.62, 'metal', 0x5a5e62);
}
