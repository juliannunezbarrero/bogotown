export const medidas = { ancho: 9.9, fondo: 23.2, alto: 9.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0705a, LAD2 = 0x9c5f4b, BLANCO = 0xd3d6da, BLANCO2 = 0xc6cace;
  const TEJA = 0xc4603f, TEJA2 = 0xa94e33, CONC = 0xa8a297, OSC = 0x2f2c2b;
  const VID = 0x39444a, F = 1.5;
  const ZR = 11.7, YR = 9.7, YE = 5.7, ZB = 22.1;
  const m = (YR - YE) / (ZR - F);
  const R = z => YE + (z - F) * m;

  // ---------- massing ----------
  caja(0.1, 6.6, 0, YE, 1.7, ZB, 'liso', BLANCO);
  caja(6.6, 9.9, 0, YE, ZR, ZB, 'ladrillo', LAD2);
  caja(6.6, 9.6, 0, 6.0, 2.5, 7.2, 'ladrillo', LAD);
  // brick skin of the main facade, with the higher terrace parapet
  caja(0, 3.8, 0, YE, F, 1.7, 'ladrillo', LAD);
  caja(3.8, 6.8, 0, 6.25, F, 1.7, 'ladrillo', LAD);
  caja(6.6, 6.8, 0, 6.25, 1.7, 2.5, 'ladrillo', LAD);
  caja(3.8, 6.8, 6.25, 6.31, F - 0.03, 1.73, 'concreto', CONC);

  // left party wall: gable, thicker lower wall and coping
  cuad([0.1, YR, ZR], [0.1, YE, F], [0.1, YE, ZR], [0.1, YE, ZB], 'liso', BLANCO);
  caja(0, 0.12, 0, 2.6, 1.7, 14, 'liso', BLANCO2);
  caja(0, 0.14, 2.6, 2.68, 1.7, 14, 'metal', 0x55585c);

  // right gables
  cuad([6.6, YE, 5.5], [6.6, R(5.5), 5.5], [6.6, YR, ZR], [6.6, YE, ZR], 'ladrillo', LAD2);
  cuad([9.9, YE, ZR], [9.9, YR, ZR], [9.9, YE + 0.02, ZB], [9.9, YE, ZB], 'ladrillo', LAD2);
  pano('frente', 6.6, 9.9, YE, YR, ZR, 'ladrillo', LAD2);
  for (const x of [6.6, 9.6])
    cuad([x, 5.95, 2.1], [x, 6.1, 2.1], [x, 8.1, 7.2], [x, 5.95, 7.2], 'ladrillo', LAD2);
  pano('fondo', 6.6, 9.6, 5.95, 8.1, 7.2, 'ladrillo', LAD2);

  // ---------- tiled roofs, overlapping courses and ribs ----------
  const tejado = (x0, x1, z0, y0, z1, y1) => {
    const n = Math.max(1, Math.round(Math.abs(z1 - z0) / 1.7));
    const sube = y1 > y0;
    for (let i = 0; i < n; i++) {
      const za = z0 + (z1 - z0) * i / n, zb = z0 + (z1 - z0) * (i + 1) / n;
      const ya = y0 + (y1 - y0) * i / n, yb = y0 + (y1 - y0) * (i + 1) / n;
      const la = sube ? 0.08 : 0.02, lb = sube ? 0.02 : 0.08;
      inclinado(x0, x1, ya + la, za, yb + lb, zb, 'liso', i % 2 ? TEJA : 0xc96745);
      if (sube) pano('frente', x0, x1, ya - 0.02, ya + la, za, 'liso', TEJA2);
      else pano('fondo', x0, x1, yb - 0.02, yb + lb, zb, 'liso', TEJA2);
      const k = Math.max(1, Math.round((x1 - x0) / 0.42));
      for (let j = 0; j < k; j++) {
        const x = x0 + (j + 0.5) * (x1 - x0) / k;
        inclinado(x - 0.035, x + 0.035, ya + la + 0.02, za, yb + lb + 0.02, zb, 'liso', TEJA2);
      }
    }
  };
  tejado(0.02, 3.8, F, YE, ZR, YR);
  tejado(3.8, 6.66, 5.5, R(5.5), ZR, YR);
  tejado(6.6, 9.6, 2.1, 6.1, 7.2, 8.1);
  tejado(0.02, 9.9, ZR, YR, ZB, YE);
  caja(0.02, 9.9, YR - 0.05, YR + 0.14, ZR - 0.12, ZR + 0.12, 'liso', TEJA2);

  // pale corrugated sheets on the left of the roof
  inclinado(0.25, 3.3, R(5.4) + 0.13, 5.4, R(8.2) + 0.13, 8.2, 'liso', 0xd6d3cb);
  pano('frente', 0.25, 3.3, R(5.4), R(5.4) + 0.13, 5.4, 'liso', 0xaaa79f);
  for (let i = 0; i < 14; i++) {
    const x = 0.36 + i * 0.215;
    inclinado(x, x + 0.05, R(5.4) + 0.15, 5.4, R(8.2) + 0.15, 8.2, 'liso', 0xb5b2aa);
  }

  // ---------- roof terrace with dark metal and glass enclosure ----------
  techo(3.8, 6.6, 1.7, 5.5, YE + 0.02, 'concreto', 0x8f8a82);
  cuad([3.8, 5.65, F], [3.8, YE, F], [3.8, R(5.5), 5.5], [3.8, 5.65, 5.5], 'ladrillo', LAD2);
  caja(3.8, 6.6, YE, 7.5, 5.5, 5.65, 'ladrillo', LAD2);
  ventana('frente', 4.1, 6.3, 5.8, 7.3, 5.5, {vidrio: VID, marco: OSC, nx: 3});
  cuad([3.82, YE + 0.1, 1.6], [3.82, 7.45, 1.6], [3.82, 7.45, 5.5], [3.82, R(5.5), 5.5], 'vidrio', 0x59646a);
  for (const x of [3.8, 4.7, 5.6, 6.5]) {
    caja(x, x + 0.08, 6.25, 7.47, 1.56, 1.64, 'metal', OSC);
    caja(x, x + 0.08, 7.38, 7.47, 1.56, 5.6, 'metal', OSC);
  }
  for (const z of [2.9, 4.2])
    caja(3.8, 3.87, R(z), 7.47, z, z + 0.07, 'metal', OSC);
  caja(3.72, 6.68, 7.47, 7.54, F, 5.7, 'metal', 0x4a3a34);
  ventana('frente', 3.88, 4.7, 6.31, 7.38, 1.62, {vidrio: 0x59646a, marco: OSC});
  baranda('frente', 4.78, 6.5, 6.3, 1.6, {alto: 0.35, color: OSC, cada: 0.2});

  // chimney with small tiled hood
  caja(5.6, 6.3, 7.0, 8.75, 6.2, 6.9, 'ladrillo', 0x8a5140);
  caja(5.5, 6.4, 8.75, 8.85, 6.1, 7.0, 'concreto', CONC);
  for (const x of [5.6, 6.18]) caja(x, x + 0.12, 8.85, 9.05, 6.2, 6.9, 'ladrillo', 0x8a5140);
  caja(5.48, 6.42, 9.05, 9.12, 6.08, 7.02, 'liso', TEJA2);
  inclinado(5.48, 6.42, 9.12, 6.08, 9.36, 6.55, 'liso', TEJA);
  inclinado(5.48, 6.42, 9.36, 6.55, 9.12, 7.02, 'liso', TEJA);
  for (const x of [5.48, 6.42])
    cuad([x, 9.1, 6.08], [x, 9.36, 6.54], [x, 9.36, 6.56], [x, 9.1, 7.02], 'liso', TEJA2);

  // ---------- main facade: left window column with diamond grilles ----------
  const rombos = (a0, a1, y0, y1, p, paso, color) => {
    const w = a1 - a0, h = y1 - y0, s = 1.35, g = 0.022;
    for (let c = -s * w + paso / 2; c < h; c += paso) {
      const xa = Math.max(0, -c / s), xb = Math.min(w, (h - c) / s);
      if (xb - xa < 0.04) continue;
      const ya = y0 + c + s * xa, yb = y0 + c + s * xb;
      cuad([a0 + xa, ya - g, p], [a0 + xb, yb - g, p], [a0 + xb, yb + g, p], [a0 + xa, ya + g, p], 'metal', color);
      cuad([a1 - xa, ya - g, p], [a1 - xb, yb - g, p], [a1 - xb, yb + g, p], [a1 - xa, ya + g, p], 'metal', color);
    }
  };
  caja(1.15, 2.65, 5.15, YE - 0.02, F - 0.04, F, 'concreto', CONC);
  ventana('frente', 1.2, 2.6, 2.66, 5.15, F, {vidrio: 0x6d625f, marco: OSC, nx: 2, ny: 2});
  rombos(1.24, 2.56, 2.72, 5.1, F - 0.08, 0.36, 0x3b3532);
  ventana('frente', 1.2, 2.75, 0.45, 2.35, F, {vidrio: 0x7b8589, marco: 0xd8d5cc, nx: 2});
  pano('frente', 1.35, 2.6, 1.6, 1.95, F - 0.065, 'liso', 0xdadde0);
  rombos(1.24, 2.71, 0.5, 2.3, F - 0.08, 0.36, 0xe0ddd5);
  caja(1.1, 2.85, 0.36, 0.45, F - 0.08, F, 'concreto', CONC);

  // concrete string course between storeys
  caja(0.9, 6.8, 2.42, 2.63, F - 0.1, F, 'concreto', CONC);

  // corner window upstairs, glazed entrance below
  ventana('frente', 4.7, 6.76, 3.4, 4.8, F, {vidrio: 0x2f3a3e, marco: 0x26282a, nx: 2});
  ventana('der', 1.54, 2.06, 3.4, 4.8, 6.8, {vidrio: 0x59676c, marco: 0xd8d8d4});
  caja(4.65, 6.8, 3.3, 3.4, F - 0.06, F, 'ladrillo', LAD2);
  ventana('frente', 5.0, 6.35, 0.08, 2.36, F, {vidrio: 0x54756c, marco: 0xb9bcb8, nx: 2});
  caja(4.9, 6.45, 0, 0.08, F - 0.12, F, 'concreto', CONC);

  // ---------- right bays: deep tall openings ----------
  caja(6.8, 7.1, 0, 6.1, 2.1, 2.5, 'ladrillo', LAD);
  caja(8.15, 8.5, 2.63, 6.1, 2.1, 2.5, 'ladrillo', LAD);
  caja(9.48, 9.6, 0, 6.1, 2.1, 2.5, 'ladrillo', LAD);
  for (const b of [[7.1, 8.15], [8.5, 9.48]]) {
    caja(b[0], b[1], 5.45, 6.08, 2.13, 2.5, 'concreto', CONC);
    ventana('frente', b[0], b[1], 2.65, 5.45, 2.5, {vidrio: 0x343330, marco: 0x4a3b33, ny: 2});
    baranda('frente', b[0], b[1], 2.63, 2.25, {alto: 0.85, color: OSC, cada: 0.14});
  }
  caja(6.8, 9.6, 2.36, 2.63, 1.95, 2.5, 'concreto', CONC);

  // white slatted gate on the ground floor
  caja(7.1, 9.48, 0, 2.36, 2.38, 2.5, 'liso', 0x33363a);
  const n = 11, paso = (9.48 - 7.1) / n;
  for (let i = 0; i < n; i++)
    caja(7.1 + i * paso + 0.04, 7.1 + (i + 1) * paso - 0.04, 0.05, 2.3, 2.3, 2.38, 'liso', 0xe6e6e2);
  caja(7.1, 9.48, 1.12, 1.2, 2.28, 2.38, 'metal', 0xd0d0cc);

  // ---------- back and courtyard (inferred) ----------
  rejilla(0.5, 9.5, 0.4, 5.5, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.5, y1 - 0.1, ZB, {vidrio: VID, marco: 0xd0cec8, nx: 2});
  }, {margenX: 0.4, margenY: 0.2});
  for (const y of [0.9, 3.4]) {
    ventana('fondo', 7.3, 8.9, y, y + 1.4, 7.2, {vidrio: VID, marco: OSC, nx: 2});
    ventana('der', 8.4, 10.4, y, y + 1.4, 6.6, {vidrio: VID, marco: OSC, nx: 2});
    ventana('frente', 7.4, 9.1, y, y + 1.4, ZR, {vidrio: VID, marco: OSC, nx: 2});
  }

  // downpipe at the left end of the facade
  caja(0.12, 0.2, 0, YE, F - 0.07, F, 'metal', 0x4d4a48);
}
