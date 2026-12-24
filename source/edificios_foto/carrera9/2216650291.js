export const medidas = { ancho: 8.6, fondo: 6.6, alto: 5.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedcd5, SUCIO = 0xc4c0b6, LADR = 0xa8694c, ROJO = 0x9c2f2a;
  const GRIS = 0x77777a, OSC = 0x2b2523, ZOC = 0x8b8780, TEJA = 0x8e8c86;
  const L = 0.05, R = 8.2, H = 5.8, yT = 5.35, zR = 0.9, yG = 2.85;

  // ---------- Massing (L-shaped lot) ----------
  caja(L, R, yG, yT, 0, 3.1, 'liso', BLANCO);          // upper floor, front
  caja(L, R, 0, yG, zR, 3.1, 'liso', SUCIO);           // ground floor behind the shopfront
  caja(2.2, R, 0, yT, 3.1, 6.6, 'ladrillo', LADR);     // rear volume

  // Oblique right party wall
  cuad([8.2, 0, 0], [8.6, 0, 6.6], [8.6, H, 6.6], [8.2, H, 0], 'ladrillo', LADR);
  cuad([8.2, 0, 6.6], [8.6, 0, 6.6], [8.6, H, 6.6], [8.2, H, 6.6], 'ladrillo', LADR);
  cuad([8.2, yT, 0], [8.2, yT, 6.6], [8.6, yT, 6.6], [8.3, yT, 1.65], 'concreto', TEJA);

  // ---------- Ground floor piers and lintel ----------
  caja(L, 0.35, 0, yG, 0, zR, 'liso', BLANCO);
  caja(1.75, 1.97, 0, yG, 0, zR, 'liso', BLANCO);
  caja(7.8, R, 0, yG, 0, zR, 'liso', BLANCO);
  caja(L, 0.36, 0, 0.45, -0.03, 0.05, 'concreto', ZOC);
  caja(1.74, 1.98, 0, 0.45, -0.03, 0.05, 'concreto', ZOC);
  caja(7.79, R, 0, 0.45, -0.03, 0.05, 'concreto', ZOC);
  caja(0.35, 7.8, 0, 0.1, 0.02, zR, 'concreto', ZOC);

  // Red fascia, small canopy and shutter housing
  caja(0.35, 7.8, 2.5, 2.87, -0.06, 0.25, 'metal', ROJO);
  inclinado(1.9, 7.85, 2.48, -0.6, 2.82, 0, 'metal', ROJO);
  caja(1.9, 7.85, 2.42, 2.5, -0.62, -0.57, 'metal', 0x7f2522);
  for (const x of [1.92, 4.85, 7.79]) caja(x, x + 0.05, 2.44, 2.5, -0.6, 0, 'metal', 0x7f2522);
  caja(0.35, 1.75, 2.2, 2.5, 0.1, 0.4, 'metal', GRIS);
  caja(1.97, 7.8, 2.25, 2.5, 0.1, 0.4, 'metal', GRIS);

  // ---------- Recessed shopfront ----------
  pano('frente', 0.35, 7.8, 0.1, yG, zR - 0.01, 'liso', OSC);
  caja(0.45, 0.52, 0.1, 2.25, zR - 0.08, zR, 'metal', ROJO);
  caja(1.58, 1.65, 0.1, 2.25, zR - 0.08, zR, 'metal', ROJO);
  ventana('frente', 0.52, 1.58, 0.15, 2.2, zR - 0.02, {vidrio: 0x2f3436, marco: 0x5b3a30, nx: 2, ny: 2});
  ventana('frente', 2.05, 4.0, 0.45, 2.25, zR - 0.02, {vidrio: 0x34393b, marco: GRIS, nx: 2});
  ventana('frente', 4.1, 5.2, 0.12, 2.25, zR - 0.02, {vidrio: 0x252a2c, marco: GRIS, nx: 2});
  ventana('frente', 5.3, 7.7, 0.45, 2.25, zR - 0.02, {vidrio: 0x34393b, marco: GRIS, nx: 3});

  // Clothes hanging in the opening
  const ropa = [0x8c2f35, 0x2f3b55, 0xb9a27f, 0x3a3a3c, 0x5f7360, 0xc9c4ba, 0x6d3f4a, 0x40618a];
  const colgar = (x0, x1, y0, y1, z, n, d) => {
    caja(x0, x1, y1, y1 + 0.04, z - 0.02, z + 0.02, 'metal', 0x9a9a98);
    caja(x0, x0 + 0.04, 0.1, y1 + 0.04, z - 0.02, z + 0.02, 'metal', 0x9a9a98);
    caja(x1 - 0.04, x1, 0.1, y1 + 0.04, z - 0.02, z + 0.02, 'metal', 0x9a9a98);
    const w = (x1 - x0 - 0.12) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + 0.06 + i * w;
      caja(a, a + w * 0.82, y0 + (i % 3) * 0.08, y1 + 0.01, z - 0.13, z + 0.13, 'liso', ropa[(i * 3 + d) % 8]);
    }
  };
  colgar(0.42, 1.0, 0.55, 1.35, 0.4, 4, 0);
  colgar(2.05, 3.9, 0.5, 1.4, 0.4, 11, 2);
  colgar(5.4, 7.6, 0.5, 1.4, 0.4, 13, 5);
  // Garments displayed high on the glazing
  for (let i = 0; i < 4; i++) {
    const a = 2.15 + i * 0.45;
    caja(a, a + 0.36, 1.5, 2.26, 0.7, 0.88, 'liso', ropa[(i * 5 + 1) % 8]);
  }
  for (let i = 0; i < 5; i++) {
    const a = 5.42 + i * 0.45;
    caja(a, a + 0.36, 1.5, 2.26, 0.7, 0.88, 'liso', ropa[(i * 3 + 2) % 8]);
  }

  // ---------- Upper floor ----------
  // Wide window with reddish-brown curtains behind the glass
  ventana('frente', 0.75, 4.0, 3.85, 5.2, 0, {vidrio: 0x6b4640, marco: 0x5a4038, grosor: 0.08, nx: 4});
  caja(0.65, 4.1, 3.75, 3.84, -0.12, 0.02, 'concreto', SUCIO);

  // Shop sign
  caja(2.9, 5.7, 2.98, 3.68, -0.09, 0.01, 'metal', 0xe9e5df);
  aviso('frente', 2.96, 5.64, 3.03, 3.63, -0.1, 'ROPA Y CONFECCIONES', {fondo: 0xc0483f, tinta: 0xffffff});

  // Weathering line and downpipe
  caja(L, R, 2.87, 2.93, -0.03, 0.02, 'concreto', SUCIO);
  caja(8.02, 8.1, 0.45, 5.5, -0.08, 0.01, 'metal', 0xb9b7b0);

  // ---------- Parapets ----------
  caja(L, R, yT, H, 0, 0.15, 'liso', BLANCO);
  caja(L, R, H, 5.88, -0.06, 0.19, 'concreto', GRIS);
  caja(L, 0.2, yT, H, 0.15, 3.1, 'ladrillo', LADR);
  caja(L, 2.2, yT, H, 2.95, 3.1, 'ladrillo', LADR);
  caja(2.2, 2.35, yT, H, 3.1, 6.6, 'ladrillo', LADR);
  caja(2.2, R, yT, H, 6.45, 6.6, 'ladrillo', LADR);
  caja(8.05, R, yT, H, 0.15, 6.45, 'ladrillo', LADR);
  cuad([8.2, H, 0], [8.2, H, 6.6], [8.6, H, 6.6], [8.3, H, 1.65], 'concreto', TEJA);

  // ---------- Corrugated roof sloping to the back ----------
  const yr = z => 5.72 - (z - 0.15) * 0.05;
  inclinado(0.2, 2.35, yr(0.15), 0.15, yr(2.95), 2.95, 'metal', TEJA);
  inclinado(2.35, 8.05, yr(0.15), 0.15, yr(6.45), 6.45, 'metal', TEJA);
  for (let x = 0.5; x < 8; x += 0.4) {
    const z1 = x < 2.35 ? 2.95 : 6.45;
    inclinado(x, x + 0.1, yr(0.15) + 0.025, 0.15, yr(z1) + 0.025, z1, 'metal', 0xa5a39c);
  }
  // Translucent skylight sheet
  inclinado(5.0, 5.75, yr(2) + 0.035, 2, yr(4.2) + 0.035, 4.2, 'vidrio', 0xb5c0bd);

  // ---------- Left side and back ----------
  pano('izq', 0, 3.1, yG, yT, L - 0.01, 'ladrillo', LADR);
  pano('izq', zR, 3.1, 0, yG, L - 0.01, 'ladrillo', LADR);
  ventana('fondo', 3.0, 4.4, 3.8, 5.0, 6.52, {vidrio: 0x4a5558, marco: 0xb9b7b0, saliente: 0.07, nx: 2});
  ventana('fondo', 5.8, 7.2, 3.8, 5.0, 6.52, {vidrio: 0x4a5558, marco: 0xb9b7b0, saliente: 0.07, nx: 2});
}
