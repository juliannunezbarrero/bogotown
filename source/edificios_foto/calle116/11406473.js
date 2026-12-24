export const medidas = { ancho: 9.2, fondo: 23.7, alto: 20.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.2, D = 23.7;
  const CON = 0xb8b4a8, CON2 = 0xa7a398, SIDE = 0xb4b5b2, JOINT = 0x85827a;
  const DARK = 0x26282b, SHUT = 0x34373b, GLASS = 0x2b323b, FRAME = 0x1d2023, STEEL = 0x2c3336;
  const yS = 4.1, yG = 4.5, yT = 16.2, yP = 17.3, yR = 16.9;
  const fh = (yT - yG) / 4;

  // ---------- main volumes ----------
  caja(0, W, 0, yS, 1.6, D, 'concreto', CON2);
  caja(0, W, yS, yR, 0.35, D, 'concreto', SIDE);

  // ---------- facade concrete frame ----------
  caja(0, 0.7, yS, yP, 0, 0.35, 'concreto', CON);
  caja(4.9, 5.75, yG, yT, 0, 0.35, 'concreto', CON);
  caja(7.7, W, yS, yP, 0, 0.35, 'concreto', CON);
  caja(0.7, 7.7, yT, yP, 0, 0.35, 'concreto', CON);
  caja(0.7, 7.7, yS, yG, 0, 0.35, 'concreto', CON);
  caja(0, W, yS - 0.08, yS + 0.12, -0.22, 0.02, 'concreto', CON);

  // recessed dark glazing, four storeys
  for (let f = 0; f < 4; f++) {
    const y0 = yG + f * fh, y1 = y0 + fh;
    ventana('frente', 0.7, 4.9, y0, y1, 0.35, {vidrio: GLASS, marco: FRAME, grosor: 0.05, saliente: 0.05, nx: 3, ny: 1});
    ventana('frente', 5.75, 7.7, y0, y1, 0.35, {vidrio: GLASS, marco: FRAME, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
    // dark slab line between storeys
    if (f > 0) {
      caja(0.7, 4.9, y0 - 0.09, y0 + 0.09, 0.27, 0.36, 'metal', FRAME);
      caja(5.75, 7.7, y0 - 0.09, y0 + 0.09, 0.27, 0.36, 'metal', FRAME);
    }
    // concrete panel joints
    const yj = y0 + fh;
    pano('frente', 0, 0.7, yj - 0.02, yj + 0.02, -0.01, 'liso', JOINT);
    pano('frente', 4.9, 5.75, yj - 0.02, yj + 0.02, -0.01, 'liso', JOINT);
    pano('frente', 7.7, W, yj - 0.02, yj + 0.02, -0.01, 'liso', JOINT);
  }
  // small drainage notches in the top beam
  for (let i = 0; i < 9; i++) {
    const x = 0.95 + i * 0.9;
    pano('frente', x, x + 0.12, yP - 0.32, yP - 0.22, -0.01, 'liso', 0x5e5c56);
  }

  // ---------- side walls (party walls) ----------
  // lighter front return with panel joints on both sides
  for (const s of ['izq', 'der']) {
    const p = s === 'der' ? W + 0.0 : 0.0;
    const o = s === 'der' ? p - 0.0 : p;
    pano(s, 0.35, 1.7, yS, yR, s === 'der' ? o + 0.005 : o - 0.005, 'concreto', CON);
    const q = s === 'der' ? o + 0.01 : o - 0.01;
    pano(s, 1.68, 1.73, yS, yR, q, 'liso', JOINT);
    for (let f = 0; f < 5; f++) {
      const y = yG + f * fh;
      pano(s, 0, 1.7, y - 0.02, y + 0.02, q, 'liso', JOINT);
      pano(s, 1.7, D, y - 0.03, y + 0.03, q, 'concreto', 0xa3a4a1);
    }
    // weathered whitewash patches
    for (let i = 0; i < 16; i++) {
      const z = 2.1 + (i * 5.3) % 18.5;
      const y = yG + 0.25 + (i % 4) * fh;
      const w = 1.5 + (i * 7 % 5) * 0.3;
      const h = 1.0 + (i * 3 % 4) * 0.35;
      pano(s, z, z + w, y, y + h, s === 'der' ? o + 0.005 : o - 0.005, 'concreto', i % 3 ? 0xbfc0be : 0xaaaBa8);
    }
  }

  // ---------- recessed ground floor ----------
  caja(0.1, 0.5, 0, yS, 0.25, 0.65, 'concreto', CON);
  caja(8.85, W, 0, yS, 0.2, 1.6, 'concreto', CON2);
  caja(0.5, 8.85, 3.65, yS, 1.3, 1.6, 'liso', DARK);
  ventana('frente', 0.45, 1.85, 0.05, 3.65, 1.6, {vidrio: 0x222930, marco: FRAME, nx: 2, ny: 2});
  caja(1.85, 2.05, 0, 3.65, 1.35, 1.6, 'concreto', CON2);
  caja(5.25, 5.5, 0, 3.65, 1.35, 1.6, 'liso', DARK);
  caja(8.6, 8.85, 0, 3.65, 1.35, 1.6, 'liso', DARK);
  for (const r of [[2.05, 5.25], [5.5, 8.6]]) {
    caja(r[0], r[1], 0, 3.65, 1.5, 1.6, 'metal', 0x1f2124);
    for (let i = 0; i < 17; i++) {
      const y = 0.08 + i * 0.21;
      caja(r[0], r[1], y, y + 0.14, 1.42, 1.51, 'metal', SHUT);
    }
  }
  caja(7.0, 7.07, 0, 3.65, 1.39, 1.5, 'metal', DARK);
  pano('frente', 2.25, 2.6, 2.75, 3.0, 1.41, 'liso', 0xd9b92e);
  pano('frente', 6.55, 6.9, 2.75, 3.0, 1.41, 'liso', 0xd9b92e);

  // ---------- forecourt and fence ----------
  caja(0, W, 0, 0.08, -1.45, 1.6, 'concreto', 0x8d8a82);
  caja(4.6, W, 0.08, 0.38, -1.42, -1.24, 'concreto', 0x6d7060);
  // sliding gate, denser on the left
  caja(0, 4.6, 0.08, 0.3, -1.38, -1.28, 'metal', DARK);
  caja(0, 4.6, 2.1, 2.17, -1.37, -1.29, 'metal', DARK);
  for (let i = 0; i < 36; i++) {
    const x = 0.03 + i * 0.127;
    caja(x, x + 0.06, 0.25, 2.25, -1.36, -1.3, 'metal', 0x2d3035);
  }
  baranda('frente', 4.6, W, 0.38, -1.33, {alto: 1.85, color: DARK, cada: 0.14});
  for (const x of [0, 4.55, 6.85, 9.1]) caja(x, x + 0.1, 0, 2.3, -1.39, -1.27, 'metal', DARK);

  // ---------- roof, parapets, planter ----------
  techo(0, W, 0.35, D, yR + 0.01, 'concreto', 0x8f8d86);
  caja(0, 0.2, yR, yP, 0.35, D, 'concreto', CON);
  caja(W - 0.2, W, yR, yP, 0.35, D, 'concreto', CON);
  caja(0.2, W - 0.2, yR, yP, D - 0.2, D, 'concreto', CON);
  caja(0.2, W - 0.2, yR, yP - 0.08, 0.35, 1.25, 'concreto', 0x55503f);
  caja(0.3, W - 0.3, yP - 0.1, yP + 0.2, 0.4, 1.15, 'liso', 0x5d6b3c);
  const greens = [0x71804a, 0x596b39, 0x8b9358, 0x4c5f35];
  for (let r = 0; r < 3; r++) {
    for (let i = 0; i < 62; i++) {
      const x = 0.4 + i * 0.136 + r * 0.03;
      const h = 0.6 + 0.22 * Math.sin(i * 2.7 + r * 1.9) + 0.12 * Math.sin(i * 0.8);
      const dx = 0.16 * Math.sin(i * 1.9 + r);
      const z = 0.45 + r * 0.27;
      const dz = 0.12 * Math.sin(i * 3.1 + r * 2);
      const y = yP + 0.05;
      cuad([x - 0.045, y, z], [x + 0.045, y, z], [x + dx + 0.012, y + h, z + dz], [x + dx - 0.012, y + h, z + dz], 'liso', greens[(i + r) % 4]);
    }
  }

  // ---------- glazed penthouse ----------
  const yC = 19.65;
  caja(0.9, 9.0, yR, yC, 2.6, 9, 'liso', 0x596269);
  ventana('frente', 0.9, 9.0, yP, yC, 2.6, {vidrio: 0x3a464f, marco: STEEL, nx: 6, ny: 1});
  ventana('der', 2.6, 9, yP, yC, 9.0, {vidrio: 0x7d8b92, marco: STEEL, nx: 4, ny: 1});
  ventana('izq', 2.6, 9, yP, yC, 0.9, {vidrio: 0x7d8b92, marco: STEEL, nx: 4, ny: 1});
  // glazed side screen running forward to the planter
  caja(8.95, 9.03, yP - 0.1, yC, 1.0, 2.6, 'vidrio', 0x7d8b92);
  caja(8.92, 9.06, yP - 0.1, yC, 0.92, 1.04, 'metal', STEEL);
  caja(0.9, 1.02, yR, yC, 1.27, 1.39, 'metal', STEEL);

  // cantilevered dark canopy with exposed ribs
  caja(0.6, 9.15, yC + 0.12, yC + 0.24, 0.05, 9.1, 'metal', STEEL);
  caja(0.6, 9.15, yC, yC + 0.26, 0.02, 0.14, 'metal', 0x252d2e);
  caja(0.6, 9.15, yC - 0.04, yC + 0.13, 1.25, 1.4, 'metal', STEEL);
  for (let i = 0; i < 8; i++) {
    const x = 0.6 + i * 1.207;
    caja(x, x + 0.1, yC - 0.02, yC + 0.13, 0.1, 2.65, 'metal', 0x3b4446);
  }

  // stair / lift head
  caja(5.6, 9.0, yR, 20.5, 9, 12, 'metal', 0x4a5358);
  caja(5.45, 9.12, 20.5, 20.7, 8.9, 12.1, 'metal', STEEL);
  ventana('der', 9.2, 11.8, 18.0, 19.8, 9.0, {vidrio: 0x46525a, marco: STEEL, nx: 2});
  for (let i = 0; i < 3; i++) caja(8.98, 9.06, 19.98 + i * 0.16, 20.06 + i * 0.16, 9.1, 11.9, 'metal', STEEL);

  // rear metal-clad volume
  caja(0.6, 9.0, yR, 19.4, 12, 21.6, 'metal', 0x8c9599);
  caja(0.5, 9.1, 19.4, 19.52, 11.95, 21.7, 'metal', 0x596266);
  caja(0.9, 5.6, yR, 19.4, 9, 12, 'metal', 0x8c9599);
  for (let i = 0; i <= 8; i++) {
    const z = 12.05 + i * 1.18;
    caja(8.98, 9.05, yP, 19.4, z, z + 0.06, 'metal', 0x697277);
    caja(0.55, 0.62, yP, 19.4, z, z + 0.06, 'metal', 0x697277);
  }
  ventana('fondo', 1.5, 8.1, 17.5, 19.1, 21.6, {vidrio: 0x46525a, marco: STEEL, nx: 5});

  // ---------- back facade (inferred) ----------
  for (let f = 0; f < 4; f++) {
    const y0 = yG + f * fh;
    rejilla(0.7, 8.5, y0 + 0.75, y0 + 2.5, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, D, {vidrio: GLASS, marco: FRAME, nx: 2, saliente: 0});
    }, {margenX: 0.2, margenY: 0});
  }
  ventana('fondo', 1.0, 5.6, 0.9, 3.2, D, {vidrio: GLASS, marco: FRAME, nx: 4, saliente: 0});
  pano('fondo', 6.6, 7.7, 0, 2.4, D + 0.005, 'metal', SHUT);
}
