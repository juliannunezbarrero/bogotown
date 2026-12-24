export const medidas = { ancho: 16.3, fondo: 30.0, alto: 14.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd0c298, CREMA2 = 0xc2b488, LADR = 0xa9603f, OSC = 0x3a342e;
  const LOSA = 0xa08a74, GRIS = 0x8b8984, VID = 0x4a545a, MAR = 0x5b5046, BLANCO = 0xd8d5cc;
  const H = 12.4, HB = 13.3, BASE = 0.5, R = 0.28;
  const ys = [1.8, 4.6, 7.3, 9.95], hv = 1.35;
  const op = { vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.05 };
  const v = (c, a0, a1, y0, y1, p, nx, ny) =>
    ventana(c, a0, a1, y0, y1, p, Object.assign({}, op, { nx: nx || 1, ny: ny || 1 }));

  // ---- Dark recessed plinth ----
  caja(3.6, 15.25, 0, BASE, 0.3, 7.5, 'liso', OSC);
  caja(3.6, 13.4, 0, BASE, 7.5, 21.6, 'liso', OSC);
  caja(3.6, 15.4, 0, BASE, 21.6, 29.6, 'liso', OSC);

  // ---- Main volumes ----
  caja(3.4, 15.5, BASE, H, R, 7.6, 'concreto', CREMA);
  caja(3.4, 13.6, BASE, H, 7.6, 21.5, 'concreto', CREMA);
  caja(3.4, 15.6, BASE, H, 21.5, 29.8, 'concreto', CREMA);
  caja(0.1, 3.4, 0, HB, 12.4, 29.8, 'ladrillo', LADR);

  // ---- Front skin with real recesses for the two window columns ----
  const cols = [[5.7, 6.75, 2], [9.0, 10.55, 3]];
  caja(3.4, cols[0][0], BASE, H, 0, R, 'concreto', CREMA);
  caja(cols[0][1], cols[1][0], BASE, H, 0, R, 'concreto', CREMA);
  caja(cols[1][1], 15.5, BASE, H, 0, R, 'concreto', CREMA);
  for (const [a, b, n] of cols) {
    let y = BASE;
    for (let f = 0; f < 4; f++) {
      const r0 = ys[f] - 0.75, r1 = ys[f] + hv + 0.03;
      caja(a, b, y, r0, 0, R, 'concreto', CREMA);
      // recessed panel below the glass, with sill
      pano('frente', a, b, r0, ys[f] - 0.06, R - 0.02, 'liso', CREMA2);
      caja(a, b, ys[f] - 0.08, ys[f], R - 0.14, R, 'liso', BLANCO);
      v('frente', a + 0.02, b - 0.02, ys[f], ys[f] + hv, R - 0.02, n);
      y = r1;
    }
    caja(a, b, y, H, 0, R, 'concreto', CREMA);
  }

  // ---- Corner windows wrapping the right corner ----
  for (let f = 0; f < 4; f++) {
    const y0 = ys[f] - 0.05, y1 = ys[f] + hv;
    v('frente', 13.05, 15.48, y0, y1, -0.01, 3);
    v('der', 0.02, 1.45, y0, y1, 15.51, 2);
    caja(13.0, 15.58, y0 - 0.09, y0, -0.09, 0.02, 'liso', BLANCO);
    caja(15.48, 15.59, y0 - 0.09, y0, 0.02, 1.5, 'liso', BLANCO);
  }

  // ---- Right side ----
  for (let f = 0; f < 4; f++) {
    const y0 = ys[f], y1 = ys[f] + hv;
    v('der', 2.8, 3.6, y0, y1, 15.51, 1);
    v('der', 5.0, 6.9, y0, y1, 15.51, 3);
    v('der', 8.6, 10.2, y0, y1, 13.61, 2);
    v('der', 12.0, 13.0, y0, y1, 13.61, 1);
    v('der', 14.8, 16.4, y0, y1, 13.61, 2);
    v('der', 18.4, 20.0, y0, y1, 13.61, 2);
    v('der', 23.0, 24.8, y0, y1, 15.61, 3);
    v('der', 26.6, 28.2, y0, y1, 15.61, 2);
  }

  // ---- Left side of the cream block, facing the entrance court ----
  for (let f = 0; f < 4; f++) {
    v('izq', 6.4, 7.3, ys[f] + 0.25, ys[f] + hv, 3.39, 1);
    v('izq', 9.6, 10.8, ys[f] + 0.05, ys[f] + hv, 3.39, 2);
  }

  // ---- Brick wing: upper front windows ----
  for (let f = 1; f < 4; f++) {
    v('frente', 0.5, 1.5, ys[f] + 0.35, ys[f] + 1.65, 12.39, 2);
    v('frente', 2.1, 3.1, ys[f] + 0.35, ys[f] + 1.65, 12.39, 2);
    caja(0.1, 3.4, ys[f] - 0.25, ys[f] - 0.1, 12.33, 12.4, 'concreto', 0xb98a70);
  }
  for (let f = 0; f < 4; f++) {
    v('izq', 15.0, 16.4, ys[f] + 0.1, ys[f] + 1.45, 0.09, 2);
    v('izq', 19.6, 21.0, ys[f] + 0.1, ys[f] + 1.45, 0.09, 2);
    v('izq', 24.4, 25.8, ys[f] + 0.1, ys[f] + 1.45, 0.09, 2);
  }

  // ---- Entrance court: steps, landing, side walls ----
  const PL = 1.2, n = 7, z0 = 2.2, paso = 0.3;
  for (let i = 0; i < n; i++) {
    caja(0.9, 3.15, 0, PL * (i + 1) / n, z0 + i * paso, z0 + (i + 1) * paso, 'concreto', i % 2 ? GRIS : 0x969490);
  }
  const zp = z0 + n * paso;
  caja(0.9, 3.15, 0, PL, zp, 12.4, 'concreto', GRIS);
  caja(3.15, 3.4, 0, 1.65, z0 - 0.3, 12.4, 'concreto', BLANCO);
  caja(0.65, 0.9, 0, 1.65, z0 - 0.3, 12.4, 'concreto', BLANCO);
  baranda('izq', zp, 12.3, 1.65, 0.78, { alto: 0.55, color: 0xb08a3c, cada: 0.6 });

  // ---- Wooden door, canopy and street number ----
  caja(1.0, 3.1, PL, 3.55, 12.3, 12.4, 'liso', 0x4b2a1a);
  for (let i = 0; i < 2; i++) {
    const a = 1.08 + i * 1.0;
    for (let j = 0; j < 4; j++) {
      pano('frente', a, a + 0.92, PL + 0.1 + j * 0.56, PL + 0.58 + j * 0.56, 12.28, 'liso', 0x7a4527);
    }
  }
  caja(2.02, 2.06, PL + 0.8, PL + 1.5, 12.22, 12.3, 'metal', 0xc0a050);
  caja(0.65, 3.4, 3.65, 4.2, 11.6, 12.4, 'liso', 0x6a4632);
  aviso('frente', 1.4, 2.8, 3.7, 4.15, 11.58, '-73', { fondo: 0x6a4632, tinta: 0xe0bd62 });

  // ---- Back ----
  for (let f = 0; f < 4; f++) {
    const y0 = ys[f], y1 = ys[f] + hv;
    v('fondo', 1.0, 2.4, y0, y1, 29.81, 2);
    v('fondo', 4.6, 6.4, y0, y1, 29.81, 3);
    v('fondo', 8.2, 9.2, y0, y1, 29.81, 1);
    v('fondo', 11.6, 13.6, y0, y1, 29.81, 3);
  }

  // ---- Roof: set-back fascia and thin projecting slab ----
  caja(3.55, 15.3, H, 12.68, 0.2, 7.45, 'liso', 0xb9a888);
  caja(3.4, 15.6, 12.68, 12.88, -0.3, 7.6, 'concreto', LOSA);
  techo(3.45, 15.55, -0.25, 7.55, 12.9, 'concreto', 0x85807a);
  // rear roof with low parapets
  techo(3.4, 13.4, 7.6, 21.5, H + 0.02, 'concreto', 0x85807a);
  techo(3.4, 15.4, 21.5, 29.6, H + 0.02, 'concreto', 0x85807a);
  caja(13.4, 13.6, H, 12.88, 7.6, 21.5, 'concreto', CREMA2);
  caja(13.6, 15.6, H, 12.88, 21.5, 21.7, 'concreto', CREMA2);
  caja(15.4, 15.6, H, 12.88, 21.7, 29.6, 'concreto', CREMA2);
  caja(3.4, 15.6, H, 12.88, 29.6, 29.8, 'concreto', CREMA2);
  caja(3.4, 3.6, H, 12.88, 7.6, 12.4, 'concreto', CREMA2);
  // brick wing coping
  caja(0.05, 3.45, HB, HB + 0.15, 12.33, 29.85, 'concreto', 0xb9a99a);
  // stair and water tank housing
  caja(5.2, 8.8, H, 14.5, 14.0, 18.2, 'concreto', CREMA2);
  caja(5.05, 8.95, 14.5, 14.65, 13.85, 18.35, 'concreto', LOSA);
  pano('der', 15.4, 16.3, H + 0.05, 14.3, 8.82, 'metal', 0x6d6f70);
}
