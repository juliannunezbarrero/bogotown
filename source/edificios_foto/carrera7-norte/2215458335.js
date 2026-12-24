export const medidas = { ancho: 14.3, fondo: 13.3, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5a42, LAD2 = 0x874c38, TEJA = 0x8b6352, ROJO = 0x8e2a28;
  const BLANCO = 0xdedbd2, GRIS = 0x9b958b, VID = 0x3a444a, MAD = 0x4e3325;
  const tonos = [0x94695a, 0x7d5546, 0xa0705c, 0x74564b, 0x8d5f4d];

  const mez = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
  const sube = (p, h) => [p[0], p[1] + h, p[2]];
  // Clay tile slope: a-b is the eave, d-c is the ridge
  const teja = (a, b, c, d, n) => {
    cuad(a, b, c, d, 'concreto', TEJA);
    for (let i = 0; i < n; i++) {
      const t0 = (i + 0.12) / n, t1 = (i + 0.5) / n, t2 = (i + 0.88) / n;
      const col = tonos[(i * 7 + (i % 3)) % 5];
      const e = sube(mez(a, b, t1), 0.08), r = sube(mez(d, c, t1), 0.08);
      cuad(mez(a, b, t0), e, r, mez(d, c, t0), 'concreto', col);
      cuad(e, mez(a, b, t2), mez(d, c, t2), r, 'concreto', col);
    }
  };
  const muro = (x0, z0, x1, z1, h0, h1, col) =>
    cuad([x0, 0, z0], [x1, 0, z1], [x1, h1, z1], [x0, h0, z0], 'ladrillo', col);

  // ---------- Low left wing, tiled roof parallel to the street ----------
  caja(0.1, 5.3, 0, 2.75, 3.6, 11.3, 'ladrillo', LAD);
  caja(0.1, 3.95, 0, 2.65, 11.3, 12.6, 'ladrillo', LAD);
  caja(5.2, 6.4, 0, 3.15, 9.7, 11.3, 'ladrillo', LAD);
  cuad([0.1, 2.65, 3.6], [0.1, 2.65, 8], [0.1, 2.65, 12.6], [0.1, 4.48, 8], 'ladrillo', LAD);
  pano('fondo', 3.9, 6.4, 2.7, 3.2, 11.3, 'ladrillo', LAD);
  cuad([3.95, 2.6, 11.3], [3.95, 2.6, 12.6], [3.95, 2.72, 12.6], [3.95, 3.22, 11.3], 'ladrillo', LAD);
  teja([0, 2.7, 3.3], [6.4, 2.7, 3.3], [6.4, 4.5, 8], [0, 4.5, 8], 20);
  teja([4, 3.2, 11.4], [6.4, 3.2, 11.4], [6.4, 4.5, 8], [4, 4.5, 8], 8);
  teja([0, 2.66, 12.8], [4, 2.66, 12.8], [4, 4.5, 8], [0, 4.5, 8], 12);
  caja(0, 6.4, 4.44, 4.62, 7.88, 8.12, 'concreto', 0x7d5546);
  caja(0, 5.0, 2.58, 2.7, 3.3, 3.42, 'liso', MAD);
  // Brick volume emerging behind the ridge
  caja(2.0, 4.6, 2.6, 5.0, 8.6, 11.0, 'ladrillo', LAD2);
  caja(1.95, 4.65, 5.0, 5.1, 8.55, 11.05, 'concreto', GRIS);

  // ---------- Gabled volume facing the street ----------
  caja(5.2, 9.2, 0, 3.2, 0.4, 9.8, 'ladrillo', LAD);
  for (const z of [0.4, 9.8])
    cuad([5.1, 3.2, z], [7.1, 3.2, z], [9.2, 3.2, z], [7.1, 5.26, z], 'ladrillo', LAD);
  teja([5.0, 3.2, 0], [5.0, 3.2, 9.9], [7.1, 5.3, 9.9], [7.1, 5.3, 0], 30);
  teja([9.2, 3.2, 0], [9.2, 3.2, 9.9], [7.1, 5.3, 9.9], [7.1, 5.3, 0], 30);
  caja(6.98, 7.22, 5.22, 5.42, 0, 9.9, 'concreto', 0x7d5546);
  // Timber bargeboards on the gable
  cuad([5.0, 3.02, 0], [7.1, 5.12, 0], [7.1, 5.32, 0], [5.0, 3.22, 0], 'liso', MAD);
  cuad([9.2, 3.02, 0], [7.1, 5.12, 0], [7.1, 5.32, 0], [9.2, 3.22, 0], 'liso', MAD);

  // ---------- Taller brick block on the right, oblique side wall ----------
  const H = 6.05;
  muro(9.2, 0.9, 12.2, 0.9, H, H, LAD);
  muro(12.2, 0.9, 14.22, 9.4, H, H, LAD2);
  muro(14.22, 9.4, 9.2, 9.4, H, H, LAD);
  muro(9.2, 9.4, 9.2, 0.9, H, H, LAD);
  cuad([9.2, 5.8, 0.9], [12.2, 5.8, 0.9], [14.22, 5.8, 9.4], [9.2, 5.8, 9.4], 'concreto', 0x85807a);
  // Coping
  caja(9.15, 12.2, H, H + 0.12, 0.82, 1.05, 'concreto', GRIS);
  caja(9.15, 9.35, H, H + 0.12, 1.05, 9.4, 'concreto', GRIS);
  caja(9.15, 14.2, H, H + 0.12, 9.25, 9.45, 'concreto', GRIS);
  cuad([12.0, H + 0.12, 0.9], [12.2, H + 0.12, 0.9], [14.22, H + 0.12, 9.4], [14.02, H + 0.12, 9.4], 'concreto', GRIS);
  cuad([12.2, H, 0.9], [14.22, H, 9.4], [14.22, H + 0.12, 9.4], [12.2, H + 0.12, 0.9], 'concreto', GRIS);
  cuad([12.0, 5.8, 0.9], [14.02, 5.8, 9.4], [14.02, H + 0.12, 9.4], [12.0, H + 0.12, 0.9], 'ladrillo', LAD2);

  // ---------- Rear wing with tiled lean-to roof ----------
  muro(8.3, 9.4, 9.2, 9.4, 5.15, 5.15, LAD);
  muro(14.22, 9.4, 13.75, 13.15, 5.15, 4.0, LAD2);
  muro(13.75, 13.15, 8.3, 13.15, 4.0, 4.0, LAD);
  muro(8.3, 13.15, 8.3, 9.4, 4.0, 5.15, LAD);
  teja([8.25, 4.0, 13.25], [13.78, 4.0, 13.25], [14.22, 5.2, 9.4], [8.25, 5.2, 9.4], 17);

  // ---------- Street openings ----------
  // Window in the gable
  ventana('frente', 6.2, 8.0, 3.0, 4.1, 0.4, {vidrio: VID, marco: BLANCO, nx: 4, ny: 2});
  caja(6.1, 8.1, 2.88, 2.98, 0.28, 0.42, 'concreto', GRIS);
  // Gable ground floor: entrance door and window
  caja(5.6, 6.6, 0, 2.2, 0.32, 0.42, 'liso', MAD);
  ventana('frente', 5.75, 6.45, 1.4, 2.05, 0.32, {vidrio: VID, marco: MAD, grosor: 0.05});
  ventana('frente', 7.1, 8.8, 0.9, 2.2, 0.4, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
  caja(7.0, 8.9, 0.78, 0.88, 0.28, 0.42, 'concreto', GRIS);
  // Right block
  ventana('frente', 9.8, 11.6, 3.7, 4.9, 0.9, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
  caja(9.7, 11.7, 3.58, 3.68, 0.78, 0.92, 'concreto', GRIS);
  ventana('frente', 9.8, 11.6, 0.9, 2.2, 0.9, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
  caja(9.7, 11.7, 0.78, 0.88, 0.78, 0.92, 'concreto', GRIS);
  caja(9.2, 12.2, 2.8, 2.95, 0.83, 0.93, 'concreto', GRIS);
  // White downpipe
  caja(9.25, 9.35, 0, H, 0.8, 0.9, 'liso', BLANCO);
  // Left wing
  ventana('frente', 0.6, 2.2, 0.9, 2.1, 3.6, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
  caja(2.7, 3.6, 0, 2.15, 3.52, 3.62, 'liso', MAD);
  ventana('frente', 3.95, 4.85, 0.9, 2.1, 3.6, {vidrio: VID, marco: BLANCO, nx: 2, ny: 2});

  // ---------- Red metal enclosure ----------
  baranda('frente', 5.1, 11.9, 0, 0.06, {alto: 1.9, color: ROJO, cada: 0.16});
  for (let i = 0; i <= 5; i++) {
    const x = 5.1 + i * 1.34;
    caja(x, x + 0.1, 0, 2.05, 0.01, 0.11, 'metal', ROJO);
  }
  caja(5.1, 11.9, 0.95, 1.02, 0.03, 0.09, 'metal', ROJO);
  caja(5.1, 11.9, 0, 0.2, 0.02, 0.12, 'ladrillo', LAD2);
  for (const y of [0.1, 0.95, 1.85]) {
    caja(5.2, 5.26, y, y + 0.07, 0.06, 0.42, 'metal', ROJO);
    caja(11.84, 11.9, y, y + 0.07, 0.06, 0.92, 'metal', ROJO);
  }
  baranda('frente', 0.1, 5.0, 0, 3.36, {alto: 1.9, color: ROJO, cada: 0.16});
  for (let i = 0; i <= 4; i++) {
    const x = 0.1 + i * 1.2;
    caja(x, x + 0.1, 0, 2.6, 3.31, 3.41, 'metal', ROJO);
  }
  for (const x of [0.1, 4.9])
    caja(x, x + 0.08, 1.83, 1.9, 3.36, 3.62, 'metal', ROJO);

  // ---------- Rear openings ----------
  ventana('fondo', 9.2, 10.6, 1.0, 2.2, 13.15, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 11.6, 13.0, 1.0, 2.2, 13.15, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 1.2, 2.6, 1.0, 2.1, 12.6, {vidrio: VID, marco: BLANCO, nx: 2});
  caja(4.5, 5.4, 0, 2.1, 11.28, 11.36, 'liso', MAD);
}
