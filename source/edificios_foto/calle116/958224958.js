export const medidas = { ancho: 27.4, fondo: 15.4, alto: 19.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa86f50, LAD2 = 0x9a6247, PARDO = 0x46342d, ALERO = 0x4b2d27;
  const MARCO = 0x4a3c34, GRIS = 0x8b8580;
  const VID = [0x55636a, 0xc3c7c4, 0x68767b, 0xaeb5b4];

  // Footprint pieces (outer brick skin): x0, x1, z0, z1
  const vol = [
    [0.35, 1.2, 1.2, 14.5],
    [1.2, 14.3, 0.1, 15.3],
    [14.3, 16.9, 2.6, 15.3],
    [16.9, 23.6, 0.85, 15.3],
    [23.6, 24.25, 6.9, 15.3],
    [24.25, 27.2, 4.6, 15.3]
  ];
  // Recessed dark core, seen as the piers between windows
  const nucleo = [
    [0.65, 1.5, 1.5, 14.2],
    [1.5, 14.0, 0.4, 15.0],
    [14.0, 17.2, 2.9, 15.0],
    [17.2, 23.3, 1.15, 15.0],
    [23.3, 24.5, 7.2, 15.0],
    [24.5, 26.9, 4.9, 15.0]
  ];
  for (const n of nucleo) caja(n[0], n[1], 0, 14.3, n[2], n[3], 'liso', PARDO);

  // Continuous brick bands
  const bandas = [[0, 3.0], [4.5, 6.05], [7.5, 8.9], [10.4, 11.8], [13.2, 14.4]];
  for (const b of bandas)
    for (const v of vol) caja(v[0], v[1], b[0], b[1], v[2], v[3], 'ladrillo', LAD);

  // Window storeys 2 to 5
  const niveles = [[3.0, 4.5], [6.05, 7.5], [8.9, 10.4], [11.8, 13.2]];
  niveles.forEach((n, f) => {
    const y0 = n[0], y1 = n[1];
    const L = (x0, x1, z0, z1) => caja(x0, x1, y0, y1, z0, z1, 'ladrillo', LAD);
    const V = (cara, a0, a1, p, k, nx) =>
      ventana(cara, a0, a1, y0 + 0.02, y1 - 0.02, p, {
        vidrio: VID[(k + f * 3) % 4], marco: MARCO, nx: nx || 2, ny: 1, grosor: 0.06
      });

    // Main front, left block: blank brick corner and three wide windows
    const ini = f === 0 ? 4.3 : 3.2;
    L(1.2, ini, 0.1, 1.5);
    L(14.0, 14.3, 0.1, 2.9);
    V('frente', ini + 0.05, 6.8, 0.4, 1, 2);
    V('frente', 7.1, 10.45, 0.4, f === 3 ? 1 : 0, 3);
    V('frente', 10.75, 13.95, 0.4, f === 3 ? 3 : 2, 2);
    // Narrow window on the set back left strip
    V('frente', 0.7, 1.18, 1.5, 3, 1);

    // Recess
    V('frente', 14.4, 16.8, 2.9, 0, 2);
    // Right block
    L(16.9, 17.2, 0.85, 2.9);
    V('frente', 17.25, 19.4, 1.15, 2, 2);
    if (f === 3) {
      L(19.45, 23.3, 0.85, 1.15);
    } else {
      L(19.45, 20.6, 0.85, 1.15);
      V('frente', 20.65, 23.15, 1.15, 1, 2);
    }
    L(23.3, 23.6, 0.85, 7.2);
    // Set back right wing
    L(23.6, 24.25, 6.9, 7.2);
    L(24.25, 24.5, 4.6, 7.2);
    V('frente', 24.55, 26.85, 4.9, 0, 2);

    // Left side
    V('izq', 1.55, 4.4, 0.65, 2, 2);
    L(0.35, 0.65, 4.45, 5.55);
    V('izq', 5.6, 8.4, 0.65, 1, 2);
    V('izq', 8.7, 11.4, 0.65, 0, 2);
    V('izq', 11.7, 14.15, 0.65, 3, 2);

    // Right side
    V('der', 5.0, 7.6, 26.9, 1, 2);
    L(26.9, 27.2, 7.65, 9.2);
    V('der', 9.25, 11.6, 26.9, 2, 2);
    V('der', 11.9, 14.3, 26.9, 0, 2);
    L(26.9, 27.2, 14.35, 15.3);

    // Back
    L(1.2, 2.6, 14.2, 15.3);
    V('fondo', 2.7, 5.9, 15.0, 0, 2);
    V('fondo', 6.2, 9.4, 15.0, 1, 2);
    L(9.45, 11.2, 15.0, 15.3);
    V('fondo', 11.25, 13.6, 15.0, 2, 2);
    L(13.65, 16.4, 15.0, 15.3);
    V('fondo', 16.45, 19.6, 15.0, 3, 2);
    V('fondo', 19.9, 23.1, 15.0, 0, 2);
    L(23.15, 24.4, 15.0, 15.3);
    V('fondo', 24.45, 26.8, 15.0, 1, 2);
  });

  // Projecting brick box near the top of the right block
  caja(19.5, 22.6, 12.5, 14.65, 0.7, 1.2, 'ladrillo', LAD2);
  for (let i = 0; i < 4; i++)
    pano('frente', 19.9, 22.2, 13.65 + i * 0.18, 13.73 + i * 0.18, 0.68, 'liso', PARDO);

  // Ground floor
  caja(7.6, 9.0, 0, 2.35, 0.03, 0.12, 'metal', 0x2d2926);
  pano('frente', 7.7, 8.27, 0.05, 2.25, 0.02, 'liso', 0x3b332e);
  pano('frente', 8.33, 8.9, 0.05, 2.25, 0.02, 'liso', 0x3b332e);
  ventana('frente', 2.6, 4.4, 1.3, 2.3, 0.1, {vidrio: 0x4b575c, marco: MARCO, nx: 2});
  ventana('frente', 10.8, 13.4, 1.2, 2.3, 0.1, {vidrio: 0x4b575c, marco: MARCO, nx: 3});
  // Entrance in the recess
  ventana('frente', 14.7, 16.5, 0.05, 2.4, 2.6, {vidrio: 0x4d5a5f, marco: 0x2f2a27, nx: 2});
  caja(14.3, 16.9, 2.55, 2.8, 2.52, 2.7, 'concreto', 0xa39a8c);
  // Garage door in the right block
  caja(17.6, 21.0, 0, 2.4, 0.78, 0.9, 'metal', 0x3a3430);
  for (let i = 1; i < 8; i++)
    pano('frente', 17.7, 20.9, i * 0.29, i * 0.29 + 0.04, 0.77, 'metal', 0x6a625b);
  ventana('frente', 21.7, 23.1, 1.2, 2.3, 0.85, {vidrio: 0x4b575c, marco: MARCO, nx: 2});
  ventana('frente', 24.8, 26.6, 1.0, 2.3, 4.6, {vidrio: 0x4b575c, marco: MARCO, nx: 2});
  for (let i = 0; i < 3; i++)
    ventana('izq', 2.4 + i * 4.2, 4.2 + i * 4.2, 1.4, 2.3, 0.35, {vidrio: 0x4b575c, marco: MARCO, nx: 2});
  ventana('fondo', 4, 7, 1, 2.4, 15.3, {vidrio: 0x4b575c, marco: MARCO, nx: 3});
  caja(12, 13.1, 0, 2.2, 15.28, 15.36, 'metal', 0x4a433d);
  ventana('fondo', 17, 20, 1, 2.4, 15.3, {vidrio: 0x4b575c, marco: MARCO, nx: 3});

  // Penthouse, set back behind the parapet
  const Y0 = 14.4, Y1 = 15.35;
  caja(3.4, 6.6, Y0, Y1, 2.4, 14.6, 'ladrillo', LAD2);
  caja(6.6, 14.0, Y0, Y1, 0.7, 14.6, 'ladrillo', LAD2);
  caja(14.0, 17.2, Y0, Y1, 3.1, 14.6, 'ladrillo', LAD2);
  caja(17.2, 23.2, Y0, Y1, 1.3, 14.6, 'ladrillo', LAD2);
  caja(23.2, 26.8, Y0, Y1, 7.3, 14.6, 'ladrillo', LAD2);
  caja(24.6, 26.8, Y0, Y1, 5.0, 7.3, 'ladrillo', LAD2);
  const P = (cara, a0, a1, p, nx) =>
    ventana(cara, a0, a1, Y0 + 0.02, Y1 - 0.03, p, {vidrio: 0x5d6c74, marco: 0x3a2c27, nx: nx, grosor: 0.05});
  P('frente', 3.6, 6.4, 2.4, 3);
  P('frente', 6.8, 10.2, 0.7, 3);
  P('frente', 10.4, 13.8, 0.7, 3);
  P('frente', 14.4, 16.8, 3.1, 2);
  P('frente', 17.4, 19.3, 1.3, 2);
  P('frente', 24.7, 26.7, 5.0, 2);
  P('izq', 2.7, 6.2, 3.4, 3);
  P('izq', 6.6, 10.2, 3.4, 3);
  P('izq', 10.8, 14.2, 3.4, 3);
  P('der', 5.4, 9.4, 26.8, 3);
  P('der', 10.2, 14.2, 26.8, 3);
  P('fondo', 4, 9, 14.6, 4);
  P('fondo', 10.5, 15.5, 14.6, 4);
  P('fondo', 18, 25, 14.6, 5);

  // Left terrace: posts and railings
  caja(2.7, 2.95, Y0, Y1, 0.25, 0.5, 'ladrillo', LAD2);
  caja(6.35, 6.6, Y0, Y1, 0.25, 0.75, 'ladrillo', LAD2);
  caja(2.7, 2.95, Y0, Y1, 7.4, 7.65, 'ladrillo', LAD2);
  caja(2.7, 2.95, Y0, Y1, 14.4, 14.65, 'ladrillo', LAD2);
  baranda('frente', 2.95, 6.35, Y0, 0.3, {alto: 0.6, color: 0x4c4a46, cada: 0.25});
  baranda('izq', 1.6, 14.1, Y0, 0.6, {alto: 0.55, color: 0x4c4a46, cada: 0.4});

  // Flat roof with deep dark brown fascia, slightly higher at the left
  caja(2.4, 9.4, Y1, 16.2, 0.05, 15.2, 'liso', ALERO);
  caja(9.4, 14.3, Y1, 16.0, 0.12, 15.2, 'liso', ALERO);
  caja(14.3, 16.9, Y1, 16.0, 2.55, 15.2, 'liso', ALERO);
  caja(16.9, 23.6, Y1, 16.0, 0.82, 15.2, 'liso', ALERO);
  caja(23.6, 24.25, Y1, 16.0, 6.85, 15.2, 'liso', ALERO);
  caja(24.25, 27.25, Y1, 16.0, 4.55, 15.2, 'liso', ALERO);
  techo(2.6, 9.2, 0.3, 15.0, 16.22, 'concreto', GRIS);
  techo(9.5, 14.2, 0.4, 15.0, 16.02, 'concreto', GRIS);
  techo(14.2, 17.0, 2.8, 15.0, 16.02, 'concreto', GRIS);
  techo(17.0, 23.4, 1.1, 15.0, 16.02, 'concreto', GRIS);
  techo(23.4, 27.0, 7.1, 15.0, 16.02, 'concreto', GRIS);

  // Brick lift and water tank tower
  caja(17.3, 21.0, 15.9, 19.2, 3.8, 9.0, 'ladrillo', LAD);
  caja(17.25, 21.05, 19.15, 19.3, 3.75, 9.05, 'ladrillo', LAD2);
  caja(18.6, 19.5, 16.0, 18.0, 8.95, 9.08, 'metal', 0x5a534d);
  // Small rooftop elements
  caja(10.6, 12.4, 15.95, 16.45, 7.0, 9.0, 'concreto', 0x9b948a);
  techo(10.75, 12.25, 7.15, 8.85, 16.47, 'vidrio', 0x7c8f98);
  caja(5.2, 6.0, 16.1, 16.9, 10.5, 11.3, 'ladrillo', LAD2);
}
