export const medidas = { ancho: 6.0, fondo: 11.6, alto: 7.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x96614a, CREMA = 0xd8d2c4, TEJA = 0x87513c, BLANCO = 0xe6e3db;
  const VID = 0x35434a, MARCO = 0xe2e0d8, PUERTA = 0x5a3d2b, PORTON = 0x77716a, GRIS = 0x8d8980;

  // Main volume and projecting upper storey
  caja(0, 6, 0, 5.4, 0, 11.3, 'ladrillo', LAD);
  caja(0, 6, 2.65, 5.4, -0.5, 0, 'ladrillo', LAD);

  // Plinth, slab band and party-wall edges
  caja(0, 6, 0, 0.3, -0.05, 0, 'concreto', GRIS);
  caja(0, 6, 2.55, 2.8, -0.58, 0, 'concreto', CREMA);
  caja(0, 0.16, 2.8, 5.4, -0.56, -0.5, 'liso', CREMA);
  caja(5.84, 6, 2.8, 5.4, -0.56, -0.5, 'liso', CREMA);

  // Ground floor: garage door
  caja(0.35, 3.05, 0, 2.4, -0.07, 0, 'liso', BLANCO);
  pano('frente', 0.45, 2.95, 0.03, 2.3, -0.08, 'metal', PORTON);
  for (let i = 0; i <= 8; i++) {
    const x = 0.45 + i * 0.305;
    caja(x, x + 0.05, 0.03, 2.3, -0.11, -0.07, 'metal', 0x5f5a54);
  }
  caja(0.45, 2.95, 1.12, 1.2, -0.12, -0.07, 'metal', 0x5f5a54);

  // Entrance
  caja(3.3, 4.4, 0, 2.4, -0.07, 0, 'liso', BLANCO);
  pano('frente', 3.4, 4.3, 0.12, 2.05, -0.08, 'liso', PUERTA);
  pano('frente', 3.4, 4.3, 2.08, 2.32, -0.08, 'vidrio', VID);
  caja(3.52, 4.18, 0.3, 0.95, -0.1, -0.07, 'liso', 0x6b4a35);
  caja(3.52, 4.18, 1.1, 1.9, -0.1, -0.07, 'liso', 0x6b4a35);
  caja(4.16, 4.22, 0.98, 1.1, -0.13, -0.07, 'metal', 0xb8b3a5);
  caja(3.25, 4.45, 0, 0.12, -0.35, 0, 'concreto', GRIS);

  // Ground-floor window with security bars
  ventana('frente', 4.65, 5.75, 0.95, 2.3, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(4.58, 5.82, 0.85, 0.95, -0.14, 0, 'concreto', CREMA);
  for (let i = 0; i < 7; i++) {
    const x = 4.7 + i * 0.16;
    caja(x, x + 0.025, 0.95, 2.3, -0.1, -0.02, 'metal', MARCO);
  }

  // Upper-floor windows
  const vs = [[0.5, 2.7], [3.3, 5.5]];
  for (const [a, b] of vs) {
    ventana('frente', a, b, 3.55, 4.95, -0.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    caja(a - 0.08, b + 0.08, 3.43, 3.55, -0.64, -0.5, 'concreto', CREMA);
    caja(a - 0.08, b + 0.08, 4.95, 5.07, -0.58, -0.5, 'concreto', CREMA);
  }

  // Rear facade
  caja(0, 6, 2.6, 2.78, 11.3, 11.38, 'concreto', CREMA);
  for (const [a, b] of vs) {
    ventana('fondo', a + 0.25, b - 0.25, 3.6, 4.9, 11.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    caja(a + 0.17, b - 0.17, 3.5, 3.6, 11.3, 11.42, 'concreto', CREMA);
  }
  ventana('fondo', 0.75, 3.2, 0.2, 2.3, 11.3, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  pano('fondo', 4.0, 4.9, 0.05, 2.15, 11.32, 'metal', PORTON);

  // Eaves slab and pitched clay-tile roof
  const zf = -0.8, zb = 11.55, zr = 5.4, ye = 5.55, yr = 7.05;
  caja(0, 6, 5.4, ye, zf, zb, 'liso', CREMA);
  inclinado(0, 6, ye, zf, yr, zr, 'ladrillo', TEJA);
  inclinado(0, 6, ye, zb, yr, zr, 'ladrillo', TEJA);
  for (const x of [0, 6]) {
    cuad([x, ye, zf], [x, yr, zr - 0.03], [x, yr, zr + 0.03], [x, ye, zb], 'ladrillo', LAD);
  }
  caja(0, 6, 6.95, 7.15, zr - 0.14, zr + 0.14, 'liso', 0x744431);

  // Raised tile courses running down both slopes
  for (let i = 0; i <= 20; i++) {
    const x = 0.03 + i * 0.292, w = 0.09, h = 0.035;
    cuad([x, ye + h, zf], [x + w, ye + h, zf], [x + w, yr + h, zr], [x, yr + h, zr], 'liso', 0x9a6048);
    cuad([x, ye + h, zb], [x + w, ye + h, zb], [x + w, yr + h, zr], [x, yr + h, zr], 'liso', 0x9a6048);
  }

  // Front gutter and downpipe
  caja(0, 6, 5.43, 5.56, -0.9, -0.8, 'metal', GRIS);
  caja(5.87, 5.95, 0, 2.55, -0.1, 0, 'metal', GRIS);
}
