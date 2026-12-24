// The photos show almost only vegetation: the house itself is hidden behind the trees, and the
// tower in photos 1 and 2 is a distant neighbour. The volume follows the cadastral outline;
// storeys, openings, roof and colours are an inferred, plausible two-storey Bogota house.
export const medidas = { ancho: 10.3, fondo: 21.4, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.3, F = 0.9, B = 18.1;
  const LAD = 0xa8694a, CON = 0xbdb5a6, TEJA = 0x8e4f38, MARCO = 0xe6e2d8;
  const VID = 0x4a5a64, MAD = 0x5b3d2a, MET = 0x3b3d3e;
  const EAVE = 5.5, RIDGE = 7.7, ZM = 9.45;

  // Main volume and rear annex
  caja(0, W, 0, 5.55, F, B, 'ladrillo', LAD);
  caja(3.1, 5.7, 0, 2.8, B, 21.3, 'ladrillo', LAD);
  caja(3.1, 5.7, 2.8, 2.95, B, 21.3, 'concreto', CON);

  // Gable ends
  for (const x of [0, W]) {
    cuad([x, RIDGE - 0.02, ZM], [x, 5.55, F], [x, 5.55, ZM], [x, 5.55, B], 'ladrillo', LAD);
  }

  // Clay tile roof, eaves, ridge
  inclinado(0, W, EAVE, 0.5, RIDGE, ZM, 'ladrillo', TEJA);
  inclinado(0, W, EAVE, 18.4, RIDGE, ZM, 'ladrillo', TEJA);
  caja(0, W, 5.3, 5.5, 0.5, F, 'liso', MARCO);
  caja(0, W, 5.3, 5.5, B, 18.4, 'liso', MARCO);
  caja(0, W, RIDGE - 0.12, RIDGE + 0.07, ZM - 0.14, ZM + 0.14, 'ladrillo', TEJA);

  // Raised tile courses
  for (let i = 1; i < 26; i++) {
    const x = i * W / 26;
    for (const s of [[0.5, ZM], [18.4, ZM]]) {
      cuad([x - 0.05, EAVE + 0.04, s[0]], [x + 0.05, EAVE + 0.04, s[0]],
           [x + 0.05, RIDGE + 0.04, s[1]], [x - 0.05, RIDGE + 0.04, s[1]], 'ladrillo', 0x7b4230);
    }
  }

  // Chimney
  caja(8.3, 9.1, 6.4, 8.15, 11.5, 12.2, 'ladrillo', LAD);
  caja(8.2, 9.2, 8.15, 8.3, 11.4, 12.3, 'concreto', CON);

  // Main facade: plinth and floor band
  caja(0, 3.5, 0, 0.45, F - 0.08, F, 'concreto', CON);
  caja(5.1, 6.0, 0, 0.45, F - 0.08, F, 'concreto', CON);
  caja(9.6, W, 0, 0.45, F - 0.08, F, 'concreto', CON);
  caja(0, W, 2.7, 2.92, F - 0.12, F, 'concreto', CON);

  // Ground floor: window, entrance, garage
  ventana('frente', 0.7, 3.1, 0.9, 2.35, F, {vidrio: VID, marco: MARCO, nx: 3});
  caja(0.6, 3.2, 0.78, 0.9, F - 0.16, F, 'concreto', CON);
  caja(3.8, 4.8, 0, 2.25, F - 0.05, F, 'liso', MAD);
  caja(4.62, 4.68, 0.95, 1.2, F - 0.1, F - 0.05, 'metal', 0xc0b48c);
  ventana('frente', 3.8, 4.8, 2.28, 2.62, F, {vidrio: VID, marco: MARCO});
  caja(3.5, 5.1, 0, 0.12, 0.5, F, 'concreto', CON);
  caja(6.2, 9.4, 0, 2.4, F - 0.05, F, 'metal', MET);
  for (let i = 1; i < 6; i++) {
    caja(6.2, 9.4, i * 0.4 - 0.02, i * 0.4 + 0.02, F - 0.08, F - 0.05, 'metal', 0x55585a);
  }

  // Upper floor: two windows and a shallow balcony
  for (const a of [[0.7, 3.1], [3.8, 5.0]]) {
    ventana('frente', a[0], a[1], 3.75, 5.05, F, {vidrio: VID, marco: MARCO, nx: a[1] - a[0] > 2 ? 3 : 2});
    caja(a[0] - 0.1, a[1] + 0.1, 3.63, 3.75, F - 0.16, F, 'concreto', CON);
  }
  ventana('frente', 6.5, 9.1, 3.0, 5.05, F, {vidrio: VID, marco: MARCO, nx: 4});
  caja(6.1, 9.5, 2.78, 2.95, 0.45, F, 'concreto', CON);
  baranda('frente', 6.1, 9.5, 2.95, 0.5, {alto: 0.95, color: MET, cada: 0.14});
  baranda('izq', 0.5, F, 2.95, 6.13, {alto: 0.95, color: MET, cada: 0.14});
  baranda('der', 0.5, F, 2.95, 9.47, {alto: 0.95, color: MET, cada: 0.14});

  // Side walls: mostly blank, with a floor line and small upper windows
  pano('izq', F, B, 2.7, 2.9, -0.0, 'concreto', CON);
  pano('der', F, B, 2.7, 2.9, W, 'concreto', CON);

  // Back facade
  rejilla(0.5, 9.8, 3.6, 5.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.5, margenY: 0.05});
  ventana('fondo', 0.6, 2.5, 0.9, 2.3, B, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 6.5, 9.5, 0.1, 2.35, B, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('fondo', 3.7, 5.1, 1.0, 2.2, 21.3, {vidrio: VID, marco: MARCO, nx: 2});
  caja(5.7, 5.74, 0, 2.1, 18.5, 18.51, 'liso', MAD);
}
