export const medidas = { ancho: 23.6, fondo: 9.0, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e4, BLANCO2 = 0xd6d5d0, BEIGE = 0xcbc1ae, BEIGE2 = 0xb3a893;
  const ZOCALO = 0x8d8880, TEJA = 0x77756f, TEJA2 = 0x67655f, OSCURO = 0x2f2d2b;
  const VID = 0x2b3338, MADERA = 0x6b4630, MARCO = 0x3a3835, PIEDRA = 0x9b9284;

  // ---------- LEFT WHITE HOUSE: massing ----------
  caja(0.12, 9.6, 0, 2.8, 0.8, 4.5, 'liso', BLANCO);
  caja(0.12, 9.6, 2.8, 6.0, 0, 4.5, 'liso', BLANCO);
  caja(1.12, 9.6, 0, 6.0, 4.5, 8.85, 'liso', BLANCO);
  // side walls framing the recessed ground floor
  caja(0.12, 0.37, 0, 2.8, 0, 0.8, 'liso', BLANCO);
  caja(9.3, 9.6, 0, 2.8, 0, 0.8, 'liso', BLANCO);
  // slab edge, sill and eave
  caja(0.12, 9.6, 2.72, 2.95, -0.1, 0.02, 'liso', BLANCO2);
  caja(0.7, 6.9, 3.68, 3.8, -0.14, 0.02, 'liso', BLANCO2);
  caja(0.12, 9.6, 5.84, 6.04, -0.4, 0.05, 'liso', BLANCO2);
  caja(0.12, 9.6, 5.96, 6.08, -0.48, -0.36, 'metal', 0x6d6d6b);
  // projecting blank wall at the right of the windows
  caja(7.3, 9.6, 2.95, 5.84, -0.22, 0.02, 'liso', 0xf0efeb);

  // upper strip of dark windows
  ventana('frente', 0.8, 2.6, 3.8, 5.35, 0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 2.75, 4.75, 3.8, 5.35, 0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 4.9, 6.8, 3.8, 5.35, 0, {vidrio: VID, marco: MARCO, nx: 2});

  // ground floor: entrance, windows, white railing
  caja(0.95, 2.15, 0, 2.35, 0.72, 0.82, 'liso', 0xf4f3f0);
  ventana('frente', 1.08, 2.02, 0.15, 2.25, 0.72, {vidrio: VID, marco: 0xf4f3f0, nx: 3, ny: 2, saliente: 0.04});
  caja(0.8, 2.3, 0, 0.12, 0.3, 0.8, 'concreto', ZOCALO);
  ventana('frente', 2.8, 4.4, 0.9, 2.3, 0.8, {vidrio: VID, marco: 0xf4f3f0, nx: 4});
  ventana('frente', 5.1, 8.5, 0.7, 2.3, 0.8, {vidrio: VID, marco: 0xf4f3f0, nx: 5});
  baranda('frente', 2.6, 9.3, 0, 0.12, {alto: 1.15, color: 0xf2f2f0, cada: 0.22});

  // ---------- RIGHT BEIGE HOUSE: massing ----------
  caja(9.6, 11.8, 0, 2.7, 1.1, 8.85, 'liso', BEIGE);
  caja(9.6, 11.8, 2.7, 5.7, 0.4, 8.85, 'liso', BEIGE);
  caja(11.8, 16.8, 0, 2.7, 1.1, 4.7, 'liso', BEIGE);
  caja(11.8, 16.8, 2.7, 5.7, 0.4, 4.7, 'liso', BEIGE);
  caja(16.8, 23.58, 0, 2.7, 1.1, 8.85, 'liso', BEIGE);
  caja(16.8, 23.58, 2.7, 5.7, 0.4, 8.85, 'liso', BEIGE);
  // side piers and slab edge
  caja(9.6, 10.0, 0, 2.7, 0.4, 1.1, 'liso', BEIGE);
  caja(16.6, 17.0, 0, 2.7, 0.4, 1.1, 'liso', BEIGE);
  caja(23.18, 23.58, 0, 2.7, 0.4, 1.1, 'liso', BEIGE);
  caja(9.6, 23.58, 2.6, 2.85, 0.28, 0.42, 'liso', BEIGE2);
  // deep fascia below the roof
  caja(9.6, 23.58, 5.2, 5.74, -0.2, 0.42, 'liso', BEIGE2);
  caja(9.6, 23.58, 5.68, 5.8, -0.28, -0.16, 'metal', 0x5c5a56);
  // vertical ribs dividing the upper facade
  for (const x of [9.75, 11.0, 15.0, 16.7, 20.7, 22.2, 23.43]) {
    caja(x - 0.07, x + 0.07, 2.85, 5.2, 0.3, 0.42, 'liso', BEIGE2);
  }
  // upper windows, three panes each
  for (const [a, b] of [[11.6, 14.5], [17.3, 20.2]]) {
    ventana('frente', a, b, 3.6, 5.05, 0.4, {vidrio: VID, marco: MARCO, nx: 3});
    caja(a - 0.1, b + 0.1, 3.48, 3.6, 0.26, 0.42, 'liso', BEIGE2);
  }

  // ground floor: door, window, barred garage
  caja(10.3, 11.4, 0, 2.3, 1.02, 1.12, 'liso', MADERA);
  for (let i = 1; i < 4; i++) {
    pano('frente', 10.38, 11.32, i * 0.57 - 0.02, i * 0.57 + 0.02, 1.01, 'liso', 0x4d3121);
  }
  ventana('frente', 11.55, 12.05, 0.2, 2.3, 1.1, {vidrio: VID, marco: MARCO, ny: 3});
  ventana('frente', 12.6, 16.1, 0.75, 2.3, 1.1, {vidrio: VID, marco: MARCO, nx: 4});
  caja(12.45, 16.25, 0, 0.6, 0.98, 1.12, 'concreto', PIEDRA);
  pano('frente', 17.0, 23.18, 0, 2.55, 1.08, 'liso', OSCURO);
  for (let x = 17.1; x < 23.15; x += 0.24) {
    caja(x, x + 0.05, 0, 2.6, 0.56, 0.61, 'metal', 0x292826);
  }
  for (const y of [0.12, 1.25, 2.4]) {
    caja(17.0, 23.18, y, y + 0.07, 0.54, 0.63, 'metal', 0x292826);
  }

  // ---------- ROOFS: low-pitch corrugated sheets ----------
  function faldon(x0, x1, y0, z0, y1, z1) {
    const n = Math.max(1, Math.round((x1 - x0) / 0.5)), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      inclinado(x0 + i * d, x0 + (i + 1) * d, y0, z0, y1, z1, 'liso', i % 2 ? TEJA : TEJA2);
    }
  }
  // left house
  faldon(0.12, 9.6, 6.04, -0.4, 6.85, 4.5);
  faldon(1.12, 9.6, 6.02, 8.85, 6.85, 4.5);
  cuad([0.12, 6.0, -0.4], [0.12, 6.0, 4.5], [0.12, 6.85, 4.5], [0.12, 6.04, -0.4], 'liso', BLANCO);
  cuad([1.12, 6.0, 4.5], [1.12, 6.0, 8.85], [1.12, 6.02, 8.85], [1.12, 6.85, 4.5], 'liso', BLANCO);
  cuad([9.6, 6.0, -0.4], [9.6, 6.0, 4.5], [9.6, 6.85, 4.5], [9.6, 6.04, -0.4], 'liso', BLANCO);
  cuad([9.6, 6.0, 4.5], [9.6, 6.0, 8.85], [9.6, 6.02, 8.85], [9.6, 6.85, 4.5], 'liso', BLANCO);
  pano('fondo', 0.12, 1.12, 6.0, 6.85, 4.5, 'liso', BLANCO);
  caja(1.12, 9.6, 6.8, 6.9, 4.38, 4.62, 'metal', 0x5f5d59);
  // right house
  faldon(9.6, 23.58, 5.74, -0.2, 6.5, 4.7);
  faldon(9.6, 11.8, 5.72, 8.85, 6.5, 4.7);
  faldon(16.8, 23.58, 5.72, 8.85, 6.5, 4.7);
  pano('fondo', 11.8, 16.8, 5.7, 6.5, 4.7, 'liso', BEIGE);
  cuad([23.58, 5.7, -0.2], [23.58, 5.7, 4.7], [23.58, 6.5, 4.7], [23.58, 5.74, -0.2], 'liso', BEIGE);
  for (const x of [11.8, 16.8, 23.58]) {
    cuad([x, 5.7, 4.7], [x, 5.7, 8.85], [x, 5.72, 8.85], [x, 6.5, 4.7], 'liso', BEIGE);
  }
  caja(9.6, 23.58, 6.45, 6.55, 4.55, 4.69, 'metal', 0x5f5d59);
  // skylight and chimney
  caja(5.2, 7.6, 6.2, 7.0, 3.0, 4.2, 'metal', 0x8b8d8d);
  ventana('frente', 5.3, 7.5, 6.65, 6.95, 3.0, {vidrio: 0x7d8b92, marco: 0x9a9c9c, nx: 4, grosor: 0.04, saliente: 0.03});
  caja(18.6, 19.3, 6.0, 7.1, 5.0, 5.6, 'liso', BEIGE2);
  caja(18.5, 19.4, 7.1, 7.2, 4.9, 5.7, 'concreto', ZOCALO);

  // ---------- REAR (inferred) ----------
  for (const [a, b] of [[1.8, 3.8], [5.4, 7.8]]) {
    ventana('fondo', a, b, 3.8, 5.2, 8.85, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', a, b, 0.9, 2.3, 8.85, {vidrio: VID, marco: MARCO, nx: 2});
  }
  for (const [a, b] of [[17.5, 19.3], [20.7, 22.7]]) {
    ventana('fondo', a, b, 3.7, 5.0, 8.85, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', a, b, 0.9, 2.2, 8.85, {vidrio: VID, marco: MARCO, nx: 2});
  }
  // rear courtyard
  ventana('fondo', 12.7, 15.9, 3.6, 5.0, 4.7, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 12.7, 15.9, 0.1, 2.3, 4.7, {vidrio: VID, marco: MARCO, nx: 4});

  // base course on the visible fronts
  caja(2.4, 9.3, 0, 0.3, 0.74, 0.82, 'concreto', ZOCALO);
}
