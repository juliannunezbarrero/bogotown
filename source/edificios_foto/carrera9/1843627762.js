export const medidas = { ancho: 13.0, fondo: 25.7, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xd9d5cf, FOIL = 0xd3d7da, FOIL2 = 0xbcc2c6, WHITE = 0xe6e6e3;
  const DARK = 0x35373a, BRICK = 0x5a3a31, PARTY = 0xb5b0a5, GREY = 0x85888a;
  const F = 4.3;      // upper facade plane
  const B = 15;       // back of the two-storey volume

  // ---------- massing ----------
  caja(0, 13, 0, 5.55, F, B, 'liso', PARTY);
  caja(0, 9, 0, 3.0, B, 25.55, 'liso', PARTY);
  caja(9, 13, 0, 2.8, B, 20.65, 'liso', 0xaaa599);

  // ---------- main roof: low gable ----------
  const RZ = 9.6, RY = 6.3;
  inclinado(0, 7.0, 5.75, 3.9, RY, RZ, 'metal', 0x9a9d9e);
  inclinado(7.0, 13, 5.8, 4.0, RY, RZ, 'metal', 0x8f9293);
  inclinado(0, 13, RY, RZ, 5.75, B + 0.2, 'metal', 0x8b8e8f);
  for (const x of [0, 13]) {
    cuad([x, 5.5, F], [x, 5.5, RZ], [x, RY, RZ], [x, 5.78, F], 'liso', PARTY);
    cuad([x, 5.5, RZ], [x, 5.5, B], [x, 5.77, B], [x, RY, RZ], 'liso', PARTY);
  }
  caja(0, 13, RY - 0.06, RY + 0.05, RZ - 0.15, RZ + 0.15, 'metal', FOIL);
  caja(0, 13, 5.5, 5.75, B, B + 0.2, 'metal', GREY);
  // front eaves: two houses, slightly different
  caja(0, 7.0, 5.62, 5.75, 3.88, F, 'metal', FOIL);
  caja(0.1, 6.4, 5.5, 5.62, 3.98, F, 'liso', WHITE);
  caja(6.4, 7.0, 5.5, 5.62, 4.1, F, 'liso', 0x55585a);
  for (let i = 0; i < 12; i++) {
    const a = 7.0 + i * 0.5;
    caja(a, a + 0.5, 5.56 + (i % 3) * 0.015, 5.8 + (i % 2) * 0.025, 3.98 + (i % 2) * 0.03, F, 'metal', i % 2 ? FOIL : 0xc8cdd1);
  }
  // foil flashing on the roof next to the eaves and along the right edge
  inclinado(0, 13, 5.83, 4.0, 5.92, 4.9, 'metal', FOIL2);
  for (let i = 0; i < 6; i++) {
    caja(12.78 + (i % 2) * 0.03, 13, 3.95 + i * 0.27, 4.22 + i * 0.27, 4.16 + (i % 2) * 0.02, F, 'metal', i % 2 ? FOIL : FOIL2);
  }

  // ---------- upper facade: dark lapped shingles ----------
  pano('frente', 0, 12.8, 3.4, 5.55, F - 0.01, 'liso', 0x292b2d);
  const cols = [0x3b3e41, 0x333639, 0x424548, 0x2e3133];
  const shingles = (a0, a1, y0, y1) => {
    const ny = Math.max(1, Math.round((y1 - y0) / 0.15));
    const nx = Math.max(1, Math.round((a1 - a0) / 0.42));
    const h = (y1 - y0) / ny, w = (a1 - a0) / nx;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const x = a0 + i * w, y = y0 + j * h;
      cuad([x, y, F - 0.06], [x + w, y, F - 0.06], [x + w, y + h, F - 0.015], [x, y + h, F - 0.015],
        'liso', cols[(i * 7 + j * 5 + ((i * j) % 3)) % 4]);
    }
  };
  const wins = [[0.6, 2.7], [4.0, 5.95], [7.2, 9.15], [10.4, 12.25]];
  let prev = 0;
  for (const [a, b] of wins) { shingles(prev, a, 4.15, 5.52); prev = b; }
  shingles(12.25, 12.78, 4.15, 5.52);
  shingles(0, 12.78, 3.85, 4.15);

  // left house windows: dark glass, curtain at the left
  ventana('frente', 0.6, 1.3, 4.18, 5.45, F - 0.03, {vidrio: 0xaaa58f, marco: 0xd5d3cc, grosor: 0.05});
  ventana('frente', 1.3, 2.7, 4.18, 5.45, F - 0.03, {vidrio: 0x2b3134, marco: 0x4a4c4d, grosor: 0.05});
  ventana('frente', 4.0, 4.65, 4.2, 5.42, F - 0.03, {vidrio: 0x9a9b86, marco: 0xd5d3cc, grosor: 0.06});
  ventana('frente', 4.65, 5.95, 4.2, 5.42, F - 0.03, {vidrio: 0x4a5355, marco: 0xc9c8c2, grosor: 0.06});
  caja(3.9, 6.05, 4.1, 4.2, 4.18, F, 'liso', 0x4b4d4e);

  // right house windows: white frames, narrow right pane, diamond grille
  const grille = (a0, a1, y0, y1, nx, ny) => {
    const z = F - 0.1, t = 0.011;
    rejilla(a0, a1, y0, y1, nx, ny, (x0, x1, b0, b1) => {
      cuad([x0 - t, b0, z], [x0 + t, b0, z], [x1 + t, b1, z], [x1 - t, b1, z], 'liso', 0xe2ddd0);
      cuad([x1 - t, b0, z], [x1 + t, b0, z], [x0 + t, b1, z], [x0 - t, b1, z], 'liso', 0xe2ddd0);
    });
  };
  for (const [a, b] of [wins[2], wins[3]]) {
    const m = a + (b - a) * 0.72;
    ventana('frente', a, m, 4.2, 5.4, F - 0.03, {vidrio: 0x8f8d83, marco: WHITE, grosor: 0.08, saliente: 0.08});
    ventana('frente', m, b, 4.2, 5.4, F - 0.03, {vidrio: 0x9d9b91, marco: WHITE, grosor: 0.08, saliente: 0.08});
    grille(a + 0.09, m - 0.09, 4.29, 5.31, 8, 4);
    grille(m + 0.09, b - 0.09, 4.29, 5.31, 2, 4);
    caja(a - 0.06, b + 0.06, 5.4, 5.5, 4.08, F, 'liso', WHITE);
    caja(a - 0.08, b + 0.1, 4.09, 4.2, 4.1, F, 'metal', FOIL);
  }

  // ---------- ground floor, left: white front room ----------
  caja(0, 4.7, 0, 3.0, 3.8, F, 'liso', W);
  inclinado(0, 4.7, 2.98, 3.66, 3.75, F, 'metal', FOIL2);
  caja(0, 4.7, 2.88, 3.0, 3.66, 3.8, 'metal', FOIL);
  cuad([0, 3, 3.8], [0, 3, F], [0, 3.75, F], [0, 3.14, 3.8], 'liso', W);
  // whitewashed brick pier at the left edge
  for (let i = 0; i < 18; i++) {
    caja(0, i % 2 ? 0.36 : 0.32, i * 0.16, i * 0.16 + 0.145, 3.74, 3.8, 'liso', i % 2 ? 0xdcdad5 : 0xcfccc6);
  }
  ventana('frente', 0.7, 2.3, 1.05, 2.45, 3.79, {vidrio: 0x23282b, marco: 0x2c2e30, grosor: 0.06, nx: 2});
  for (let i = 0; i <= 12; i++) {
    const x = 0.74 + i * 0.125;
    caja(x, x + 0.025, 1.05, 2.45, 3.68, 3.79, 'metal', 0x2a2b2c);
  }
  caja(2.6, 2.8, 0, 2.9, 3.7, 3.8, 'liso', 0xe0ddd8);
  caja(2.8, 4.7, 0, 0.95, 3.72, 3.8, 'liso', 0xd2cdc8);
  caja(2.8, 4.7, 0.95, 1.02, 3.68, 3.8, 'liso', 0xe4e1dc);

  // ---------- recessed entrance ----------
  caja(4.7, 5.95, 0, 0.06, 2.5, F, 'concreto', 0xb3b2ad);
  caja(5.95, 7.6, 0, 0.18, 2.45, F, 'liso', 0xa4583f);
  for (let i = 0; i < 14; i++) {
    const x = 5.95 + i * 1.65 / 14;
    caja(x, x + 0.105, 0, 0.185, 2.35, 2.45, 'ladrillo', i % 2 ? 0x9a6550 : 0x8a5644);
  }
  pano('frente', 4.7, 7.6, 0, 3.4, F - 0.02, 'liso', 0xddd6d0);
  ventana('frente', 4.8, 5.45, 0.08, 2.65, F - 0.03, {vidrio: 0x1f2527, marco: 0x1d1f20, grosor: 0.06, ny: 2});
  ventana('frente', 5.45, 6.1, 0.08, 2.65, F - 0.03, {vidrio: 0x262d2f, marco: 0x1d1f20, grosor: 0.06});
  caja(5.98, 6.02, 1.0, 1.3, 4.16, F, 'metal', 0xb0b0ac);
  caja(6.1, 6.7, 0.1, 3.3, 4.2, F, 'ladrillo', BRICK);
  caja(6.32, 6.42, 1.35, 1.5, 4.17, 4.2, 'liso', 0xd8d5cc);

  // silver foil canopy, in crinkled strips
  const CN = 8, cx0 = 4.3, cx1 = 7.65;
  for (let i = 0; i < CN; i++) {
    const a = cx0 + (cx1 - cx0) * i / CN, b = cx0 + (cx1 - cx0) * (i + 1) / CN;
    const da = (i % 2) * 0.04, db = ((i + 1) % 2) * 0.04;
    cuad([a, 2.68 + da, 2.3], [b, 2.68 + db, 2.3], [b, 3.35 + db, 3.3], [a, 3.35 + da, 3.3], 'metal', i % 2 ? 0xdfe2e4 : FOIL);
    cuad([a, 3.35 + da, 3.3], [b, 3.35 + db, 3.3], [b, 3.95, F], [a, 3.95, F], 'metal', i % 3 ? 0xd9dddf : FOIL2);
    cuad([a, 2.56, 2.3], [b, 2.56, 2.3], [b, 2.68 + db, 2.3], [a, 2.68 + da, 2.3], 'metal', FOIL2);
  }
  cuad([cx0, 2.56, 2.3], [cx0, 2.68, 2.3], [cx0, 3.95, F], [cx0, 3.75, F], 'metal', FOIL2);
  cuad([cx0, 2.56, 2.3], [cx1, 2.56, 2.3], [cx1, 3.75, F], [cx0, 3.75, F], 'liso', 0xc9c6c0);
  // razor wire coils on the canopy
  for (let k = 0; k < 9; k++) {
    const c = 4.95 + k * 0.28, r = 0.19, zc = 3.3, yc = 3.52, n = 8;
    for (let i = 0; i < n; i++) {
      const t0 = i / n * Math.PI * 2, t1 = (i + 1) / n * Math.PI * 2;
      const xa = c + r * Math.cos(t0) + 0.02 * i, xb = c + r * Math.cos(t1) + 0.02 * (i + 1);
      const ya = yc + r * Math.sin(t0), yb = yc + r * Math.sin(t1);
      cuad([xa, ya, zc], [xb, yb, zc], [xb, yb + 0.014, zc], [xa, ya + 0.014, zc], 'metal', 0x6f7375);
    }
  }

  // ---------- garage, right ----------
  caja(7.65, 13, 0, 2.5, 1.85, F, 'liso', 0x3a302c);
  pano('izq', 1.85, F, 0.18, 2.5, 7.64, 'liso', 0xddd6d0);
  // brick pillar with alternating projecting courses
  caja(7.62, 8.28, 0, 2.5, 1.62, 1.85, 'ladrillo', BRICK);
  for (let i = 0; i < 15; i++) {
    if (i % 2) caja(7.58, 7.82, 0.05 + i * 0.16, 0.13 + i * 0.16, 1.6, 1.85, 'ladrillo', 0x6b463a);
  }
  caja(12.86, 13, 0, 2.5, 1.62, 1.85, 'ladrillo', BRICK);
  caja(8.28, 12.86, 2.28, 2.5, 1.72, 1.85, 'ladrillo', 0x4e342d);
  // house number plate and round yellow alarm sign
  pano('frente', 7.72, 8.14, 2.16, 2.36, 1.59, 'liso', 0x1f2e2b);
  for (let i = 0; i < 4; i++) caja(7.77 + i * 0.09, 7.82 + i * 0.09, 2.21, 2.31, 1.575, 1.6, 'liso', 0xb9c0b8);
  const disc = (x, y, z, r, col) => {
    const n = 12, p = i => [x + r * Math.cos(i / n * Math.PI * 2), y + r * Math.sin(i / n * Math.PI * 2), z];
    for (let i = 0; i < n; i += 2) cuad([x, y, z], p(i), p(i + 1), p(i + 2), 'liso', col);
  };
  disc(7.98, 1.82, 1.59, 0.15, 0xe3c62c);
  pano('frente', 7.89, 8.07, 1.79, 1.84, 1.58, 'liso', 0x4c4520);
  caja(7.96, 8.03, 1.34, 1.42, 1.58, 1.62, 'liso', 0xd9d6cf);
  // white picket gate
  const NP = 27, g0 = 8.32, pw = (12.84 - g0) / NP;
  for (let i = 0; i < NP; i++) {
    const a = g0 + i * pw, b = a + pw - 0.022, top = 2.12 + (i % 3) * 0.008;
    const col = i % 4 === 1 ? 0xd8d3d0 : 0xe3dfdc;
    caja(a, b, 0.05, top, 1.66, 1.71, 'liso', col);
    cuad([a, top, 1.66], [b, top, 1.66], [b - 0.045, top + 0.08, 1.66], [a + 0.045, top + 0.08, 1.66], 'liso', col);
  }
  for (const y of [0.3, 1.1, 1.9]) caja(g0, 12.84, y, y + 0.09, 1.71, 1.85, 'liso', 0xbdb8b4);

  // corrugated roof
  const rz0 = 1.15, ry0 = 2.66, ry1 = 3.92, NR = 60, rx0 = 7.45, rw = (13 - rx0) / NR;
  for (let i = 0; i < NR; i++) {
    const a = rx0 + i * rw, b = Math.min(13, a + rw);
    const ha = i % 2 ? 0.045 : 0, hb = i % 2 ? 0 : 0.045;
    cuad([a, ry0 + ha, rz0], [b, ry0 + hb, rz0], [b, ry1 + hb, F], [a, ry1 + ha, F], 'metal', i % 2 ? 0x74787a : 0x8f9395);
  }
  // underside, gable ends, gutter and top flashing
  cuad([rx0, 2.5, rz0], [13, 2.5, rz0], [13, 2.5, 1.85], [rx0, 2.5, 1.85], 'liso', 0x8b8986);
  cuad([7.65, 2.5, rz0], [7.65, 2.5, F], [7.65, ry1, F], [7.65, ry0, rz0], 'liso', 0xd0ccc6);
  cuad([13, 2.5, rz0], [13, 2.5, F], [13, ry1, F], [13, ry0, rz0], 'liso', PARTY);
  caja(rx0, 13, 2.46, 2.67, rz0 - 0.1, rz0 + 0.04, 'metal', 0xc3c6c8);
  caja(rx0, 13, 2.64, 2.68, rz0 - 0.13, rz0 + 0.02, 'metal', 0xd9dbdc);
  for (let i = 0; i < 10; i++) {
    const a = 7.6 + i * 0.52;
    caja(a, a + 0.52, 3.86, 4.02 + (i % 2) * 0.03, 4.08 + (i % 3) * 0.02, F, 'metal', i % 2 ? FOIL : FOIL2);
  }

  // ---------- rooftop: tanks and antennas ----------
  const tank = (x, z, y0, y1, r0, r1, col) => {
    const n = 12, p = (i, r, y) => [x + r * Math.cos(i / n * Math.PI * 2), y, z + r * Math.sin(i / n * Math.PI * 2)];
    for (let i = 0; i < n; i++) cuad(p(i, r0, y0), p(i + 1, r0, y0), p(i + 1, r1, y1), p(i, r1, y1), 'liso', col);
    for (let i = 0; i < n; i += 2) cuad([x, y1, z], p(i, r1, y1), p(i + 1, r1, y1), p(i + 2, r1, y1), 'liso', 0x2b2d2f);
  };
  tank(3.2, 6.2, 5.8, 6.7, 0.42, 0.45, 0x1d1f21);
  tank(3.2, 6.2, 6.68, 6.76, 0.48, 0.44, 0x26282a);
  caja(11.2, 12.0, 5.8, 6.12, 5.9, 6.7, 'concreto', 0x9a958b);
  tank(11.6, 6.3, 6.12, 6.78, 0.32, 0.4, 0x1d1f21);
  tank(11.6, 6.3, 6.76, 6.86, 0.43, 0.38, 0x26282a);
  caja(12.05, 12.4, 5.8, 6.25, 6.2, 6.6, 'ladrillo', 0x8d7a6c);
  const antenna = (x, z, top, w) => {
    caja(x - 0.02, x + 0.02, 5.8, top, z - 0.02, z + 0.02, 'metal', 0x5d6163);
    caja(x - w, x + w, top - 0.06, top - 0.03, z - 0.015, z + 0.015, 'metal', 0x6b6f71);
    for (let i = 0; i < 6; i++) {
      const a = x - w + i * (2 * w - 0.02) / 5;
      caja(a, a + 0.02, top - 0.06, top - 0.04, z - 0.28 + i * 0.025, z + 0.28 - i * 0.025, 'metal', 0x6b6f71);
    }
  };
  antenna(11.45, 7.2, 8.35, 0.35);
  antenna(5.2, 7.0, 7.4, 0.32);
  antenna(7.05, 6.8, 7.1, 0.2);

  // ---------- back: inferred ----------
  for (const [a, b] of [[1.0, 2.8], [4.2, 5.8], [7.4, 9.0], [10.4, 12.0]]) {
    ventana('fondo', a, b, 3.95, 5.15, B, {vidrio: 0x4b5658, marco: 0xd5d3cc, nx: 2});
    caja(a - 0.05, b + 0.05, 3.85, 3.95, B, B + 0.08, 'concreto', 0xa8a398);
  }
  ventana('fondo', 1.0, 3.0, 1.0, 2.3, 25.55, {vidrio: 0x4b5658, marco: 0xd5d3cc, nx: 3});
  ventana('fondo', 6.0, 7.8, 1.0, 2.3, 25.55, {vidrio: 0x4b5658, marco: 0xd5d3cc, nx: 2});
  pano('fondo', 4.0, 4.95, 0, 2.15, 25.57, 'metal', 0x54585a);
  ventana('fondo', 10.0, 11.4, 1.0, 2.2, 20.65, {vidrio: 0x4b5658, marco: 0xd5d3cc, nx: 2});
  pano('fondo', 11.8, 12.65, 0, 2.1, 20.67, 'metal', 0x54585a);
  techo(0.15, 8.85, B + 0.05, 25.4, 3.02, 'concreto', 0x8d8b86);
  techo(9.05, 12.85, B + 0.05, 20.5, 2.82, 'concreto', 0x86847f);
  caja(0, 9, 3.0, 3.2, 25.4, 25.55, 'liso', PARTY);
  caja(0, 0.15, 3.0, 3.2, B, 25.4, 'liso', PARTY);
  caja(8.85, 9, 3.0, 3.2, B, 25.4, 'liso', PARTY);
  caja(9, 13, 2.8, 3.0, 20.5, 20.65, 'liso', PARTY);
  caja(12.85, 13, 2.8, 3.0, B, 20.5, 'liso', PARTY);
}
