export const medidas = { ancho: 10.2, fondo: 24.3, alto: 9.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe8eaed, W2 = 0xdcdfe3, NEG = 0x24211f, GRIS = 0x9da1a5, ALU = 0xd5d9dc;
  const L = 0.1, R = 10.2;

  // ---------- Main volumes ----------
  caja(L, R, 0, 2.95, 1.5, 15.3, 'liso', W);
  // ground floor front wall, leaving the entrance and right bay recessed
  caja(L, 5.6, 0, 2.95, 1.1, 1.5, 'liso', W);
  caja(6.9, 8.5, 0, 2.95, 1.1, 1.5, 'liso', W);
  caja(10.0, R, 0, 2.95, 1.1, 1.5, 'liso', W);
  // overhanging upper storey
  caja(L, R, 2.95, 5.8, 0.2, 15.3, 'liso', W);
  // projecting parapet band and cap
  caja(L, R, 5.42, 6.05, 0, 0.45, 'liso', W);
  caja(L, R, 6.05, 6.12, 0, 0.5, 'liso', W2);
  // side and rear parapets
  caja(L, L + 0.18, 5.8, 6.05, 0.45, 15.3, 'liso', W2);
  caja(R - 0.18, R, 5.8, 6.05, 0.45, 15.3, 'liso', W2);
  caja(L, R, 5.8, 6.05, 15.12, 15.3, 'liso', W2);
  techo(L + 0.18, R - 0.18, 0.5, 15.12, 5.82, 'concreto', 0xb9bbba);
  // rear wings
  caja(4.95, R, 0, 5.6, 15.3, 21.0, 'liso', W2);
  techo(4.95, R, 15.3, 21.0, 5.62, 'concreto', 0xa9aaa8);
  caja(6.95, R, 0, 2.95, 21.0, 24.15, 'liso', W2);
  techo(6.95, R, 21.0, 24.15, 2.97, 'concreto', 0xa9aaa8);

  // ---------- Upper storey, front ----------
  const vanos = (a, b, c, d, y0, y1, vid) => {
    ventana('frente', a, b, y0, y1, 0.2, {vidrio: vid, marco: ALU, grosor: 0.05});
    ventana('frente', b, c, y0, y1, 0.2, {vidrio: vid, marco: ALU, grosor: 0.05});
    ventana('frente', c, d, y0, y1, 0.2, {vidrio: vid, marco: ALU, grosor: 0.05});
  };
  vanos(0.3, 1.33, 2.45, 3.4, 4.3, 5.36, 0x4a5a5c);
  vanos(5.5, 6.95, 8.4, 9.95, 4.38, 5.4, 0x3e5472);
  caja(0.32, 3.42, 4.22, 4.29, 0.12, 0.2, 'liso', W2);
  caja(5.48, 9.97, 4.3, 4.37, 0.12, 0.2, 'liso', W2);
  // downpipe on the left edge
  caja(0.12, 0.21, 2.95, 5.42, 0.11, 0.2, 'liso', W2);
  // address plate and small lamps
  aviso('frente', 5.78, 6.1, 3.03, 3.17, 0.18, '104-58', {fondo: 0x27383c, tinta: 0xffffff});
  caja(2.6, 2.7, 3.08, 3.18, 0.08, 0.2, 'metal', 0x333333);
  caja(8.4, 8.5, 3.08, 3.18, 0.08, 0.2, 'metal', 0x333333);

  // ---------- Ground floor ----------
  ventana('frente', 0.35, 3.4, 0.4, 2.85, 1.1, {vidrio: 0x59636a, marco: 0x8d9296, nx: 4, ny: 1});
  baranda('frente', 0.35, 3.4, 0.4, 1.03, {alto: 2.4, color: 0x54575a, cada: 0.15});
  // entrance, recessed
  pano('frente', 5.6, 6.9, 0, 2.95, 1.48, 'metal', 0x3a3836);
  ventana('frente', 5.68, 6.15, 0.12, 2.3, 1.47, {vidrio: 0x30363a, marco: NEG, nx: 2, ny: 3});
  ventana('frente', 6.18, 6.82, 0.12, 2.3, 1.47, {vidrio: 0x1b1f22, marco: NEG});
  ventana('frente', 5.68, 6.82, 2.36, 2.85, 1.47, {vidrio: 0x59636a, marco: NEG, nx: 5});
  caja(6.68, 6.73, 1.0, 1.3, 1.36, 1.47, 'metal', 0xb8b8b8);
  aviso('frente', 6.95, 7.12, 2.62, 2.8, 1.08, '$', {fondo: 0xe2bd2c, tinta: 0x222222});
  // high window beside the door
  ventana('frente', 7.2, 8.35, 1.75, 2.8, 1.1, {vidrio: 0x58645f, marco: 0x6c7073, nx: 2});
  baranda('frente', 7.2, 8.35, 1.75, 1.03, {alto: 1.02, color: 0x44474a, cada: 0.15});
  // grey right bay
  pano('frente', 8.5, 10.0, 0, 2.95, 1.48, 'liso', GRIS);
  caja(9.22, 9.27, 0, 2.95, 1.43, 1.5, 'metal', 0x808488);
  caja(8.5, 10.0, 2.3, 2.36, 1.43, 1.5, 'metal', 0x808488);

  // ---------- Tiled forecourt (shortened to the allowed depth) ----------
  caja(L, R, 0, 0.06, -1.42, 1.5, 'liso', 0xc9bfb6);
  for (let i = 0; i < 25; i++) for (let j = 0; j < 6; j++) {
    if ((i + j) % 2) continue;
    const x = L + i * 0.4, z = -1.34 + j * 0.4;
    techo(x, x + 0.4, z, z + 0.4, 0.072, 'liso', (i * 3 + j) % 4 ? 0xb0705f : 0xa66052);
  }
  // white boundary wall on the right
  caja(10.04, R, 0, 2.3, -1.3, 1.1, 'liso', W);

  // ---------- Black street fence ----------
  const zf = -1.38;
  for (const y of [0.1, 1.15, 2.1])
    caja(L, R, y, y + 0.07, zf - 0.03, zf + 0.03, 'metal', NEG);
  for (let i = 0; i < 62; i++) {
    const x = 0.2 + i * 0.16;
    caja(x, x + 0.03, 0.06, 2.38, zf - 0.015, zf + 0.015, 'metal', NEG);
    caja(x - 0.012, x + 0.042, 2.3, 2.36, zf - 0.027, zf + 0.027, 'metal', NEG);
  }
  for (const x of [L, 4.85, 8.8, 10.06])
    caja(x, x + 0.13, 0, 2.25, zf - 0.065, zf + 0.065, 'metal', NEG);
  // return fence on the left
  for (const y of [0.1, 1.15, 2.1])
    caja(L, L + 0.05, y, y + 0.06, zf, 1.1, 'metal', NEG);
  for (let i = 1; i < 15; i++) {
    const z = zf + i * 0.165;
    caja(L + 0.01, L + 0.04, 0.06, 2.36, z, z + 0.03, 'metal', NEG);
  }

  // ---------- Rooftop equipment with corrugated canopy ----------
  const c0 = 3.4, c1 = 6.2, d0 = 3.0, d1 = 5.4;
  caja(3.95, 5.75, 5.8, 7.2, 3.5, 5.2, 'metal', 0x35373a);
  caja(3.55, 5.95, 7.2, 7.36, 3.2, 5.3, 'metal', NEG);
  caja(3.95, 5.45, 7.36, 8.3, 3.45, 4.7, 'metal', 0xa9b0b5);
  ventana('frente', 4.0, 5.4, 7.45, 8.22, 3.45, {vidrio: 0x7f929e, marco: 0xc3c8ca, nx: 6});
  ventana('izq', 3.55, 4.6, 7.45, 8.22, 3.95, {vidrio: 0x3f79bd, marco: 0xc3c8ca, nx: 4});
  baranda('der', 3.3, 5.2, 7.36, 5.88, {alto: 0.75, color: NEG, cada: 0.25});
  for (const x of [3.65, 5.8]) for (const z of [3.25, 5.15])
    caja(x, x + 0.1, 5.8, 9.25, z, z + 0.1, 'metal', NEG);
  for (const z of [3.25, 4.2, 5.15])
    caja(c0, c1, 9.2, 9.3, z, z + 0.1, 'metal', NEG);
  for (const x of [c0, 4.75, c1 - 0.08])
    caja(x, x + 0.08, 9.22, 9.31, d0, d1, 'metal', NEG);
  const n = 28, dx = (c1 - c0) / n;
  for (let i = 0; i < n; i++) {
    const a = c0 + i * dx, b = a + dx;
    const ya = i % 2 ? 9.4 : 9.31, yb = i % 2 ? 9.31 : 9.4;
    cuad([a, ya, d0], [b, yb, d0], [b, yb, d1], [a, ya, d1], 'liso', i % 2 ? 0xd9d8c8 : 0xc4c4b5);
  }

  // skylight dome
  caja(6.25, 7.0, 5.8, 6.6, 1.3, 2.1, 'liso', 0x8c9092);
  caja(6.2, 7.05, 6.6, 6.7, 1.25, 2.15, 'metal', 0x3b4043);
  caja(6.35, 6.9, 6.7, 6.82, 1.4, 2.0, 'vidrio', 0x4a5558);

  // black water tank, octagonal, on a plinth
  caja(8.75, 9.85, 5.8, 6.7, 3.4, 4.5, 'liso', W2);
  const tx = 9.3, tz = 3.95;
  const anillo = (r0, y0, r1, y1, col) => {
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
      cuad([tx + r0 * Math.cos(a), y0, tz + r0 * Math.sin(a)],
           [tx + r0 * Math.cos(b), y0, tz + r0 * Math.sin(b)],
           [tx + r1 * Math.cos(b), y1, tz + r1 * Math.sin(b)],
           [tx + r1 * Math.cos(a), y1, tz + r1 * Math.sin(a)], 'liso', col);
    }
  };
  anillo(0.46, 6.7, 0.52, 7.65, 0x25282a);
  anillo(0.52, 7.65, 0.2, 7.9, 0x303436);
  caja(tx - 0.2, tx + 0.2, 7.82, 7.95, tz - 0.2, tz + 0.2, 'liso', 0x25282a);
  // TV antenna
  caja(9.55, 9.59, 5.8, 9.1, 2.5, 2.54, 'metal', 0x777777);
  caja(9.1, 10.0, 9.0, 9.03, 2.5, 2.53, 'metal', 0x777777);
  caja(9.25, 9.9, 8.8, 8.83, 2.5, 2.53, 'metal', 0x777777);

  // ---------- Rear and patio faces (inferred) ----------
  const vt = {vidrio: 0x4a5a62, marco: ALU, nx: 3};
  ventana('fondo', 0.9, 3.9, 3.9, 5.1, 15.3, vt);
  ventana('fondo', 0.9, 3.9, 0.3, 2.4, 15.3, vt);
  ventana('izq', 16.3, 18.0, 3.9, 5.1, 4.95, vt);
  ventana('izq', 18.8, 20.4, 3.9, 5.1, 4.95, vt);
  ventana('izq', 16.3, 18.0, 0.9, 2.3, 4.95, vt);
  ventana('izq', 18.8, 20.4, 0.9, 2.3, 4.95, vt);
  ventana('fondo', 7.4, 9.7, 3.9, 5.1, 21.0, vt);
  ventana('fondo', 7.5, 9.6, 0.9, 2.3, 24.15, vt);
  ventana('izq', 21.8, 23.3, 0.9, 2.3, 6.95, vt);
}
