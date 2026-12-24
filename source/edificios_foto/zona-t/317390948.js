export const medidas = { ancho: 18.6, fondo: 17.6, alto: 25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xd9dbdf, W2 = 0xc6c9ce, STONE = 0xcdb07c, JOINT = 0xa88d5e;
  const BLK = 0x1d1f22, DARK = 0x2b3036, MID = 0x4a4e54, BEI = 0x918b81, CUR = 0x77706a;
  const ROOF = 0x8d8e8c, STEP = 0xc2b9a6;
  const T = 22.1, R = 21.6, S = 5.1, WING = 6.2, F = 2.7;
  const sill = k => 6.3 + F * k, head = k => 7.85 + F * k;
  const fr = { marco: BLK, grosor: 0.06, saliente: 0.05 };
  const win = (c, a0, a1, y0, y1, p, v, extra) =>
    ventana(c, a0, a1, y0, y1, p, Object.assign({ vidrio: v }, fr, extra || {}));

  // ---------- lower volumes ----------
  caja(0.05, 2.4, 0, WING, 1.5, 16.4, 'liso', W);
  caja(2.4, 5.7, 0, S, 1.5, 15.7, 'liso', W);
  caja(5.7, 8.2, 0, S, 3.6, 15.7, 'liso', W);
  caja(8.2, 11.0, 0, S, 1.5, 15.7, 'liso', W);
  caja(11.0, 14.2, 0, S, 1.3, 15.7, 'liso', W);
  caja(2.75, 11.05, 0, WING, 15.7, 17.3, 'liso', W);
  // right wing, following the oblique boundary
  caja(14.2, 18.05, 0, WING, 1.3, 15.6, 'liso', W);
  pano('frente', 18.05, 18.5, 0, WING, 1.3, 'liso', W);
  cuad([18.5, 0, 1.3], [18.08, 0, 15.6], [18.08, WING, 15.6], [18.5, WING, 1.3], 'liso', W);
  cuad([18.05, WING, 1.3], [18.5, WING, 1.3], [18.08, WING, 15.6], [18.05, WING, 15.6], 'liso', W);
  techo(0.2, 2.35, 1.7, 16.2, WING + 0.02, 'concreto', ROOF);
  techo(14.25, 17.95, 1.5, 15.4, WING + 0.02, 'concreto', ROOF);
  techo(2.9, 10.9, 15.75, 17.15, WING + 0.02, 'concreto', ROOF);

  // ---------- tower ----------
  caja(2.4, 10.85, S, R, 0.4, 15.7, 'liso', W);
  caja(10.85, 14.2, S, R, 1.3, 15.7, 'liso', W);
  caja(2.4, 4.5, S, T, 0.2, 0.4, 'liso', W);
  const band = (y0, y1) => {
    caja(4.5, 11.0, y0, y1, 0.2, 0.4, 'liso', W);
    caja(10.85, 11.0, y0, y1, 0.4, 1.3, 'liso', W);
    cuad([4.5, y0, 0.2], [11.0, y0, 0.2], [11.0, y0, 0.4], [4.5, y0, 0.4], 'liso', W2);
    cuad([10.85, y0, 0.4], [11.0, y0, 0.4], [11.0, y0, 1.3], [10.85, y0, 1.3], 'liso', W2);
  };
  band(S, sill(0));
  for (let k = 0; k < 5; k++) band(head(k), sill(k + 1));
  band(head(5), T);
  // soffit of the overhang and of the entrance recess
  cuad([2.4, S - 0.01, 0.2], [11.0, S - 0.01, 0.2], [11.0, S - 0.01, 1.5], [2.4, S - 0.01, 1.5], 'liso', W2);
  cuad([5.7, S - 0.01, 1.5], [8.2, S - 0.01, 1.5], [8.2, S - 0.01, 3.6], [5.7, S - 0.01, 3.6], 'liso', W2);

  // front block windows: two groups of wide / narrow / wide panes
  const tones = [
    [DARK, DARK, DARK, BEI, BEI, BEI],
    [DARK, MID, DARK, DARK, DARK, MID],
    [DARK, DARK, MID, BEI, BEI, BEI],
    [CUR, DARK, CUR, CUR, DARK, CUR],
    [CUR, MID, CUR, MID, CUR, CUR],
    [MID, DARK, MID, BEI, DARK, MID]
  ];
  const cuts = [0, 0.21, 0.29, 0.5, 0.71, 0.79, 1];
  for (let k = 0; k < 6; k++) {
    const y0 = sill(k), y1 = head(k);
    for (let i = 0; i < 6; i++)
      win('frente', 4.5 + 6.35 * cuts[i], 4.5 + 6.35 * cuts[i + 1], y0, y1, 0.4, tones[k][i]);
    caja(7.62, 7.73, y0, y1, 0.31, 0.4, 'metal', BLK);
    win('der', 0.42, 1.27, y0, y1, 10.85, DARK);
    // recessed right bay
    const v = (k === 4) ? MID : (k === 5 ? DARK : BEI);
    win('frente', 11.05, 12.0, y0, y1, 1.3, v);
    win('frente', 12.0, 12.5, y0, y1, 1.3, k % 2 ? MID : v);
    win('frente', 12.5, 13.8, y0, y1, 1.3, v);
    caja(11.02, 13.85, y0 - 0.06, y0, 1.22, 1.3, 'metal', BLK);
  }
  // open casements
  const leaf = (x, y0, y1, z) => {
    cuad([x, y0, z], [x + 0.12, y0, z - 0.5], [x + 0.12, y1, z - 0.5], [x, y1, z], 'vidrio', MID);
    caja(x + 0.09, x + 0.14, y0, y1, z - 0.52, z - 0.47, 'metal', BLK);
    caja(x, x + 0.12, y0, y0 + 0.05, z - 0.5, z, 'metal', BLK);
  };
  leaf(5.85, sill(3) + 0.08, head(3) - 0.08, 0.38);
  leaf(5.85, sill(5) + 0.08, head(5) - 0.08, 0.38);
  leaf(9.4, sill(5) + 0.08, head(5) - 0.08, 0.38);
  leaf(12.0, sill(5) + 0.08, head(5) - 0.08, 1.28);

  // ---------- roof ----------
  techo(2.6, 10.8, 0.4, 15.5, R + 0.02, 'concreto', ROOF);
  techo(10.8, 14.0, 1.5, 15.5, R + 0.02, 'concreto', ROOF);
  caja(2.4, 2.6, R, T, 0.4, 15.7, 'liso', W);
  caja(11.0, 14.2, R, T, 1.3, 1.5, 'liso', W);
  caja(14.0, 14.2, R, T, 1.5, 15.7, 'liso', W);
  caja(2.6, 14.0, R, T, 15.5, 15.7, 'liso', W);
  caja(6.5, 10.5, R, 23.4, 9, 13, 'liso', W2);
  techo(6.5, 10.5, 9, 13, 23.42, 'concreto', ROOF);
  pano('der', 10.2, 11.1, R, 23.2, 10.52, 'metal', MID);
  // telecom antennas
  caja(5.3, 6.3, R, R + 0.25, 2.6, 3.6, 'metal', MID);
  caja(5.76, 5.84, R, 24.9, 3.06, 3.14, 'metal', 0x8b8f94);
  caja(5.35, 6.25, 23.0, 23.07, 3.07, 3.13, 'metal', 0x8b8f94);
  caja(5.35, 6.25, 24.1, 24.17, 3.07, 3.13, 'metal', 0x8b8f94);
  caja(5.77, 5.83, 23.5, 23.57, 2.7, 3.1, 'metal', 0x8b8f94);
  caja(5.25, 5.42, 22.8, 24.7, 3.0, 3.16, 'liso', 0xdfe1e3);
  caja(6.18, 6.35, 22.8, 24.6, 3.0, 3.16, 'liso', 0xdfe1e3);
  caja(5.71, 5.89, 23.0, 25.0, 2.6, 2.76, 'liso', 0xdfe1e3);

  // ---------- raised first floor ----------
  const g0 = 3.35, g1 = 4.9;
  win('frente', 0.25, 1.05, g0, g1, 1.5, 0x8a8172, { ny: 6 });
  win('frente', 1.05, 1.4, g0, g1, 1.5, 0x5d574e);
  win('frente', 1.4, 2.25, g0, g1, 1.5, 0xc9cbca, { ny: 6 });
  caja(2.32, 3.4, g0 - 0.05, S, 1.44, 1.5, 'liso', STONE);
  for (let j = 1; j < 4; j++) pano('frente', 2.32, 3.4, 3.3 + j * 0.45, 3.32 + j * 0.45, 1.43, 'liso', JOINT);
  win('frente', 3.45, 4.3, g0, g1, 1.5, CUR);
  win('frente', 4.3, 4.7, g0, g1, 1.5, MID);
  win('frente', 4.7, 5.6, g0, g1, 1.5, CUR);
  // stone panel with street number
  caja(8.2, 10.3, 2.3, S - 0.02, 1.25, 1.5, 'liso', STONE);
  for (let j = 1; j < 6; j++) pano('frente', 8.2, 10.3, 2.3 + j * 0.46, 2.32 + j * 0.46, 1.24, 'liso', JOINT);
  for (let j = 0; j < 6; j++) {
    const x = j % 2 ? 8.9 : 9.6;
    pano('frente', x, x + 0.02, 2.3 + j * 0.46, Math.min(2.76 + j * 0.46, 5.06), 1.238, 'liso', JOINT);
  }
  aviso('frente', 8.45, 9.35, 4.17, 4.55, 1.22, '10 32', { fondo: STONE, tinta: 0x1c1a17 });
  caja(8.2, 10.3, 4.98, 5.08, 1.2, 1.25, 'metal', BLK);
  // long dark window to the right
  win('frente', 10.4, 10.98, g0, g1, 1.5, DARK);
  win('frente', 11.05, 12.05, g0, g1, 1.3, DARK, { ny: 3 });
  win('frente', 12.05, 12.55, g0, g1, 1.3, DARK, { ny: 3 });
  win('frente', 12.55, 13.95, g0, g1, 1.3, DARK, { ny: 3 });
  win('frente', 14.7, 15.75, g0, g1, 1.3, MID);
  win('frente', 15.75, 16.3, g0, g1, 1.3, DARK);
  win('frente', 16.3, 17.9, g0, g1, 1.3, CUR);

  // ---------- entrance and stairs ----------
  caja(5.7, 8.2, 0, 2.4, 2.4, 3.6, 'concreto', STEP);
  for (let i = 0; i < 12; i++) {
    const z = -1.2 + i * 0.3, y = (i + 1) * 0.2;
    caja(5.7, 8.2, 0, y, z, z + 0.3, 'concreto', STEP);
    pano('frente', 5.7, 8.2, y - 0.05, y - 0.01, z - 0.005, 'liso', 0x8f8778);
  }
  win('frente', 5.75, 6.75, 2.4, 4.95, 3.6, DARK);
  win('frente', 6.75, 7.45, 2.4, 4.6, 3.6, MID);
  win('frente', 7.45, 8.15, 2.4, 4.6, 3.6, MID);
  win('frente', 6.75, 8.15, 4.6, 4.95, 3.6, DARK);
  caja(7.36, 7.39, 3.1, 3.9, 3.48, 3.6, 'metal', 0xb8bcc0);
  caja(7.51, 7.54, 3.1, 3.9, 3.48, 3.6, 'metal', 0xb8bcc0);
  for (const x of [5.78, 8.12]) {
    for (let i = 0; i < 12; i += 2) {
      const z = -1.07 + i * 0.3, y = (i + 1) * 0.2;
      caja(x - 0.02, x + 0.02, y, y + 0.92, z, z + 0.04, 'metal', BLK);
    }
    for (const h of [0.5, 0.88]) {
      cuad([x, 0.2 + h, -1.1], [x, 2.4 + h, 2.2], [x, 2.46 + h, 2.2], [x, 0.26 + h, -1.1], 'metal', BLK);
      cuad([x - 0.03, 0.26 + h, -1.1], [x + 0.03, 0.26 + h, -1.1], [x + 0.03, 2.46 + h, 2.2], [x - 0.03, 2.46 + h, 2.2], 'metal', BLK);
    }
  }

  // ---------- semi-basement ----------
  caja(0.3, 3.2, 0, 2.2, 1.46, 1.5, 'metal', 0x17181a);
  for (let i = 0; i <= 14; i++) {
    const x = 0.32 + i * 0.2;
    caja(x, x + 0.04, 0, 2.2, 1.43, 1.46, 'metal', 0x2a2c2f);
  }
  caja(3.5, 5.6, 0, 1.9, 1.44, 1.5, 'liso', 0x6e6552);
  for (let i = 0; i < 10; i++) {
    const x = 3.53 + i * 0.21;
    caja(x, x + 0.14, 0, 1.9, 1.4, 1.44, 'liso', 0x877b62);
  }
  win('frente', 8.3, 10.3, 0.1, 2.2, 1.5, DARK, { nx: 3 });
  win('frente', 11.05, 13.95, 0.3, 2.2, 1.3, DARK, { nx: 3 });
  win('frente', 14.6, 17.9, 0.3, 2.2, 1.3, DARK, { nx: 3 });
  // wall lamps
  for (const q of [[1.5, 1.5], [12.6, 1.3], [17.9, 1.3]]) {
    caja(q[0], q[0] + 0.18, 2.72, 2.84, q[1] - 0.25, q[1], 'metal', 0x77797c);
  }

  // ---------- terrace cages over both wings ----------
  const cage = (x0, x1, z0, z1) => {
    const y0 = WING, y1 = WING + 1.65;
    baranda('frente', x0, x1, y0, z0, { alto: 1.65, color: BLK, cada: 0.17 });
    const n = 4;
    for (let i = 0; i <= n; i++) {
      const z = z0 + (z1 - z0) * i / n;
      caja(x0, x0 + 0.06, y0, y1, z, z + 0.06, 'metal', BLK);
      caja(x1 - 0.06, x1, y0, y1, z, z + 0.06, 'metal', BLK);
      caja(x0, x1, y1 - 0.08, y1, z, z + 0.06, 'metal', BLK);
      cuad([x0, y1 - 0.08, z], [x1, y1 - 0.08, z], [x1, y1 - 0.08, z + 0.06], [x0, y1 - 0.08, z + 0.06], 'metal', BLK);
    }
    const m = Math.round((x1 - x0) / 0.5);
    for (let i = 0; i <= m; i++) {
      const x = x0 + (x1 - x0 - 0.05) * i / m;
      caja(x, x + 0.05, y1 - 0.06, y1 + 0.01, z0, z1 + 0.06, 'metal', BLK);
      cuad([x, y1 - 0.06, z0], [x + 0.05, y1 - 0.06, z0], [x + 0.05, y1 - 0.06, z1], [x, y1 - 0.06, z1], 'metal', BLK);
    }
  };
  cage(0.1, 2.38, 1.58, 6.5);
  cage(14.22, 18.0, 1.38, 6.5);
  baranda('izq', 1.6, 6.5, WING, 0.12, { alto: 1.65, color: BLK, cada: 0.25 });
  baranda('der', 1.4, 6.5, WING, 18.0, { alto: 1.65, color: BLK, cada: 0.25 });

  // ---------- inferred rear and sparse side openings ----------
  for (let k = 0; k < 6; k++) {
    const y0 = sill(k), y1 = head(k);
    if (k > 0) {
      win('fondo', 3.2, 5.6, y0, y1, 15.7, MID, { nx: 3 });
      win('fondo', 6.3, 7.3, y0 + 0.5, y1, 15.7, DARK);
      win('fondo', 8.0, 10.4, y0, y1, 15.7, CUR, { nx: 3 });
    }
    win('fondo', 11.3, 13.7, y0, y1, 15.7, MID, { nx: 3 });
    win('der', 13.2, 14.2, y0 + 0.4, y1, 14.2, DARK);
  }
  win('fondo', 3.4, 6.0, g0, g1, 17.3, MID, { nx: 3 });
  win('fondo', 7.4, 10.2, g0, g1, 17.3, MID, { nx: 3 });
  win('fondo', 14.8, 17.4, g0, g1, 15.6, MID, { nx: 3 });
  pano('fondo', 6.3, 7.2, 0, 2.1, 17.32, 'metal', MID);
}
