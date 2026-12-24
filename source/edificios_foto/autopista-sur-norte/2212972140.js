export const medidas = { ancho: 6.0, fondo: 12.5, alto: 6.78 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd9d5ca, MURO2 = 0xcbc6ba, ZOCALO = 0x8d8880;
  const TEJA = 0xb0603f, TEJA2 = 0x8f4a31, CUMBRE = 0x9c5238;
  const BLANCO = 0xe8e6df, GRIS = 0x9aa1a5, GRIS2 = 0x7f878c;
  const VID = 0x54636c, MADERA = 0x5d4030;

  // Main volumes: front-left body and set-back right body
  caja(0, 3.6, 0, 4.9, 0, 9.15, 'liso', MURO);
  caja(3.6, 6.0, 0, 4.6, 3.3, 12.25, 'liso', MURO);

  // Two-pitched clay tile roof with eaves, gables, tile ribs and ridge
  function tejado(x0, x1, yb, ye, yr, z0, z1) {
    const zm = (z0 + z1) / 2;
    caja(x0, x1, yb, ye, z0, z1, 'liso', BLANCO);
    cuad([x0, ye, z0], [x1, ye, z0], [x1, yr, zm], [x0, yr, zm], 'ladrillo', TEJA);
    cuad([x0, yr, zm], [x1, yr, zm], [x1, ye, z1], [x0, ye, z1], 'ladrillo', TEJA);
    for (const x of [x0, x1]) {
      cuad([x, yr, zm], [x, ye, z1], [x, ye, zm], [x, ye, z0], 'liso', MURO);
    }
    const n = Math.round((x1 - x0) / 0.24);
    const paso = (x1 - x0) / n;
    const h = 0.035;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * paso + paso * 0.3;
      const b = a + paso * 0.4;
      cuad([a, ye + h, z0], [b, ye + h, z0], [b, yr + h, zm], [a, yr + h, zm], 'liso', TEJA2);
      cuad([a, yr + h, zm], [b, yr + h, zm], [b, ye + h, z1], [a, ye + h, z1], 'liso', TEJA2);
    }
    caja(x0, x1, yr - 0.1, yr + 0.08, zm - 0.12, zm + 0.12, 'ladrillo', CUMBRE);
    // Front gutter
    caja(x0, x1, ye - 0.09, ye + 0.03, z0, z0 + 0.1, 'metal', GRIS2);
  }
  tejado(0, 3.6, 4.88, 5.0, 6.7, -0.3, 9.4);
  tejado(3.6, 6.0, 4.58, 4.7, 6.35, 3.0, 12.5);

  // Front-left body: base, floor band and side pilasters
  caja(0, 0.3, 0, 0.4, -0.04, 0, 'concreto', ZOCALO);
  caja(3.3, 3.6, 0, 0.4, -0.04, 0, 'concreto', ZOCALO);
  caja(0, 3.6, 2.55, 2.72, -0.08, 0, 'liso', BLANCO);
  caja(0, 0.14, 0.4, 4.88, -0.06, 0, 'liso', BLANCO);
  caja(3.46, 3.6, 0.4, 4.88, -0.06, 0, 'liso', BLANCO);

  // Panelled garage door
  caja(0.3, 3.3, 0, 2.35, -0.04, 0, 'metal', GRIS);
  for (let i = 1; i < 6; i++) {
    caja(0.3, 3.3, i * 0.39 - 0.015, i * 0.39 + 0.015, -0.055, -0.04, 'metal', GRIS2);
  }
  caja(0.2, 0.3, 0, 2.45, -0.08, 0, 'metal', BLANCO);
  caja(3.3, 3.4, 0, 2.45, -0.08, 0, 'metal', BLANCO);
  caja(0.3, 3.3, 2.35, 2.45, -0.08, 0, 'metal', BLANCO);

  // Wide upper window
  ventana('frente', 0.5, 3.1, 3.15, 4.5, 0, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  caja(0.4, 3.2, 3.04, 3.15, -0.12, 0, 'concreto', MURO2);

  // Side return beside the entrance court
  ventana('der', 0.8, 2.1, 3.2, 4.45, 3.6, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('der', 0.9, 2.0, 1.1, 2.15, 3.6, {vidrio: VID, marco: BLANCO, nx: 2});

  // Set-back right body: entrance, window, canopy
  caja(3.8, 4.75, 0, 0.12, 3.02, 3.3, 'concreto', ZOCALO);
  caja(3.82, 4.72, 0.12, 2.25, 3.24, 3.3, 'liso', MADERA);
  caja(4.58, 4.63, 1.0, 1.3, 3.2, 3.24, 'metal', GRIS);
  ventana('frente', 4.95, 5.8, 0.9, 2.2, 3.3, {vidrio: VID, marco: BLANCO, nx: 2});
  caja(4.88, 5.87, 0.8, 0.9, 3.2, 3.3, 'concreto', MURO2);
  caja(3.6, 6.0, 2.42, 2.56, 3.02, 3.3, 'liso', BLANCO);
  ventana('frente', 4.0, 5.6, 3.0, 4.25, 3.3, {vidrio: VID, marco: BLANCO, nx: 2});
  caja(3.92, 5.68, 2.9, 3.0, 3.2, 3.3, 'concreto', MURO2);
  caja(4.75, 6.0, 0, 0.35, 3.26, 3.3, 'concreto', ZOCALO);

  // Rear facades
  ventana('fondo', 0.6, 3.0, 3.1, 4.4, 9.15, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 0.6, 2.6, 0.1, 2.2, 9.15, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 4.0, 5.6, 2.95, 4.2, 12.25, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 4.0, 5.6, 0.1, 2.2, 12.25, {vidrio: VID, marco: BLANCO, nx: 2});
  // Rear inner side facing the patio
  ventana('izq', 10.1, 11.5, 2.95, 4.2, 3.6, {vidrio: VID, marco: BLANCO, nx: 2});
}
