export const medidas = { ancho: 9.8, fondo: 16.5, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.8, ROJO = 0x8a3b34, ROJO_OSC = 0x6f2d29, MARCO = 0x4a3a2e;
  const VID = 0x39424a, LAD = 0x95593f, GRIS = 0x8b867c, NEGRO = 0x1f2023;

  // ---------- main volumes ----------
  caja(0, W, 0, 3.0, 1.6, 16.4, 'concreto', GRIS);        // ground floor, behind the recesses
  caja(0, W, 3.0, 6.0, 0, 16.4, 'liso', 0x8f8778);        // upper storey
  caja(0, 0.15, 0, 3.0, 0, 1.6, 'concreto', GRIS);
  caja(9.6, W, 0, 3.0, 0, 1.6, 'concreto', GRIS);
  caja(0.15, 2.6, 0, 3.0, 0.12, 1.6, 'liso', NEGRO);      // closed left shop
  caja(2.6, 2.9, 0, 3.0, -0.04, 1.6, 'liso', 0xd2d0c8);   // white pilaster
  caja(6.3, 6.6, 0, 3.0, -0.04, 1.6, 'liso', 0x27488c);   // blue and red pilaster
  pano('frente', 6.47, 6.6, 0, 3.0, -0.05, 'liso', 0xb52f2b);
  caja(9.6, W, 0, 3.0, -0.04, 0, 'liso', 0xd9d5cc);
  pano('frente', 9.6, 9.7, 0, 3.0, -0.05, 'liso', 0xb52f2b);

  // ---------- left shop: black roller shutters ----------
  for (let i = 0; i < 17; i++) {
    const y = 0.1 + i * 0.16;
    caja(0.15, 1.32, y, y + 0.1, 0.07, 0.12, 'metal', 0x2b2c30);
    caja(1.42, 2.6, y, y + 0.1, 0.07, 0.12, 'metal', 0x2b2c30);
  }
  caja(1.32, 1.42, 0, 2.85, 0.02, 0.12, 'metal', 0x3d2f2a);
  caja(0.15, 2.6, 2.8, 3.0, 0, 0.12, 'metal', 0x35302d);
  // graffiti: silver letters with pale strokes
  const plata = [[0.2, 0.7, 0.65, 1.95], [0.65, 1.2, 0.5, 1.75], [1.45, 1.95, 0.7, 1.6], [1.85, 2.4, 0.85, 1.5]];
  for (const g of plata) {
    const s = 0.12;
    cuad([g[0], g[2], 0.06], [g[1] - s, g[2] + 0.08, 0.06], [g[1], g[3], 0.06], [g[0] + s, g[3] - 0.08, 0.06], 'liso', 0x9b9da2);
    cuad([g[0] + 0.12, g[2] + 0.2, 0.05], [g[1] - 0.2, g[2] + 0.25, 0.05], [g[1] - 0.12, g[3] - 0.25, 0.05], [g[0] + 0.2, g[3] - 0.3, 0.05], 'liso', 0xb9a5a2);
  }
  for (let i = 0; i < 6; i++) {
    const x = 1.5 + i * 0.17, d = i % 2 ? 0.14 : -0.02;
    cuad([x, 1.75, 0.055], [x + 0.03, 1.75, 0.055], [x + d + 0.03, 2.45, 0.055], [x + d, 2.45, 0.055], 'liso', 0xd6d6d6);
    cuad([x, 2.1 + d, 0.05], [x + 0.17, 2.2, 0.05], [x + 0.17, 2.23, 0.05], [x, 2.13 + d, 0.05], 'liso', 0xd6d6d6);
  }

  // ---------- cafeteria: open recessed shop ----------
  pano('frente', 2.9, 6.3, 0, 3.0, 1.58, 'liso', 0x3b3632);
  pano('der', 0.02, 1.58, 0, 2.7, 2.91, 'liso', 0x2c2927);
  pano('izq', 0.02, 1.58, 0, 2.7, 6.29, 'liso', 0xc9c5ba);
  techo(2.9, 6.3, 0, 1.58, 0.03, 'liso', 0x7c5a4c);
  caja(2.9, 6.3, 2.65, 3.0, 0, 0.35, 'metal', 0x6d675c);  // rolled-up shutter
  for (let i = 0; i < 3; i++) caja(2.9, 6.3, 2.7 + i * 0.1, 2.74 + i * 0.1, -0.02, 0, 'metal', 0x4f4a42);
  caja(4.3, 5.6, 0, 0.95, 0.6, 1.2, 'metal', 0x8d9092);   // steel counter
  caja(4.35, 5.55, 0.95, 1.4, 0.7, 1.2, 'vidrio', 0x59656b);
  pano('frente', 4.4, 5.5, 0.2, 0.75, 0.59, 'metal', 0x4a4c4e);
  caja(3.0, 3.8, 0, 1.9, 1.0, 1.58, 'liso', 0x33302e);
  pano('frente', 3.1, 3.7, 0.3, 1.75, 0.99, 'vidrio', 0x4c5a60);

  // ---------- hardware store: open recessed shop ----------
  pano('frente', 6.6, 9.6, 0, 3.0, 1.58, 'liso', 0x40362e);
  pano('der', 0.02, 1.58, 0, 2.7, 6.61, 'liso', 0x4a3f35);
  pano('izq', 0.02, 1.58, 0, 2.7, 9.59, 'liso', 0x5b5047);
  techo(6.6, 9.6, 0, 1.58, 0.03, 'liso', 0x7c5a4c);
  caja(6.6, 9.6, 2.65, 3.0, 0, 0.35, 'metal', 0x5f594f);
  for (let i = 0; i < 3; i++) caja(6.6, 9.6, 2.7 + i * 0.1, 2.74 + i * 0.1, -0.02, 0, 'metal', 0x45413a);
  for (let j = 0; j < 4; j++) {                           // shelves with goods
    const y = 0.5 + j * 0.5;
    caja(7.5, 9.5, y, y + 0.05, 1.2, 1.58, 'liso', 0x8a6a48);
    for (let i = 0; i < 7; i++) {
      const c = [0xc58a3a, 0xb7b2a5, 0x9c3a2e, 0x3f5f86][(i + j) % 4];
      caja(7.55 + i * 0.28, 7.75 + i * 0.28, y + 0.05, y + 0.25 + 0.06 * ((i + j) % 3), 1.28, 1.58, 'liso', c);
    }
  }
  caja(7.0, 7.3, 0, 1.15, 0.2, 0.5, 'liso', 0xa88f68);    // rolls at the entrance
  caja(8.0, 8.55, 0, 1.3, 0.15, 0.65, 'liso', 0xc3ab84);
  caja(8.65, 8.9, 0, 1.3, 0.25, 0.55, 'liso', 0xb59c76);
  caja(9.1, 9.5, 0, 1.15, 0.15, 0.55, 'liso', 0xdad8d2);
  for (let i = 0; i < 5; i++) {
    caja(6.64 + i * 0.12, 6.69 + i * 0.12, 0, 2.2 - (i % 3) * 0.2, 0.7, 0.75, 'liso', [0xb8a27c, 0xb43b30, 0xcfcac0][i % 3]);
  }

  // ---------- fascia and signs ----------
  caja(0, 2.75, 3.0, 3.3, -0.12, 0, 'concreto', 0x858077);
  caja(0, 2.75, 3.3, 3.95, -0.03, 0, 'ladrillo', LAD);
  caja(2.85, 6.42, 2.95, 3.85, -0.2, 0, 'liso', 0xcfdbe3);
  aviso('frente', 2.88, 6.39, 2.98, 3.82, -0.22, 'CAFETERÍA LOS ANGELES 142', {fondo: 0xcfdbe3, tinta: 0x3f6fa8});
  caja(6.6, 9.7, 2.95, 3.8, -0.2, 0, 'liso', 0xd9cf3a);
  aviso('frente', 6.63, 9.35, 3.17, 3.77, -0.22, 'FERRETERIA', {fondo: 0xe0d53c, tinta: 0x1d2a20});
  pano('frente', 6.63, 9.35, 2.98, 3.17, -0.22, 'liso', 0x2f6b45);
  cuad([9.35, 2.98, -0.22], [9.67, 2.98, -0.22], [9.67, 3.77, -0.22], [9.5, 3.77, -0.22], 'liso', 0x2f6b45);

  // ---------- upper storey ----------
  caja(2.75, W, 3.85, 3.98, -0.06, 0, 'concreto', 0x7b7266);
  caja(0, 0.12, 3.95, 5.9, -0.05, 0, 'ladrillo', LAD);
  caja(2.62, 2.92, 3.95, 5.9, -0.05, 0, 'ladrillo', LAD);
  caja(6.3, 6.6, 3.8, 5.9, -0.05, 0, 'ladrillo', LAD);
  caja(9.62, W, 3.8, 5.9, -0.05, 0, 'ladrillo', LAD);
  // left bay: glazing covered by pale panels, plus a narrow barred window
  ventana('frente', 0.12, 1.0, 4.0, 5.85, 0, {vidrio: 0x9d9788, marco: MARCO, ny: 1});
  ventana('frente', 1.0, 1.88, 4.0, 5.85, 0, {vidrio: 0x9d9788, marco: MARCO, ny: 1});
  ventana('frente', 1.88, 2.62, 4.0, 5.85, 0, {vidrio: VID, marco: MARCO, nx: 4, ny: 5, grosor: 0.05});
  pano('frente', 0.25, 0.9, 4.45, 5.3, -0.03, 'liso', 0xc2bcae);
  // wide dark windows with brown frames and transoms
  rejilla(2.92, 6.3, 4.0, 5.88, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  });
  rejilla(6.6, 9.62, 4.0, 5.88, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  });

  // ---------- roof: red front skirt, low slope to the back ----------
  caja(0, W, 5.9, 6.02, -0.45, 0.05, 'liso', ROJO_OSC);
  inclinado(0, W, 6.02, -0.45, 7.1, 1.6, 'liso', ROJO);
  inclinado(0, W, 7.1, 1.6, 6.3, 16.5, 'metal', 0x85807a);
  for (const x of [0, W]) {
    cuad([x, 6.0, -0.45], [x, 7.1, 1.6], [x, 6.3, 16.5], [x, 6.0, 16.5], 'concreto', 0x89837a);
  }
  caja(0, W, 5.95, 6.3, 16.38, 16.5, 'concreto', 0x89837a);
  for (let i = 0; i <= 28; i++) {
    const x = 0.02 + i * 0.347;
    inclinado(x, x + 0.045, 6.045, -0.45, 7.125, 1.6, 'liso', ROJO_OSC);
  }
  for (let i = 0; i <= 14; i++) {
    const x = 0.02 + i * 0.69;
    inclinado(x, x + 0.06, 7.125, 1.6, 6.325, 16.5, 'metal', 0x6f6b66);
  }
  caja(0, W, 7.02, 7.2, 1.5, 1.72, 'liso', ROJO_OSC);

  // ---------- back facade ----------
  caja(0, W, 2.95, 3.1, 16.4, 16.45, 'concreto', 0x77726a);
  rejilla(0.6, 9.2, 4.1, 5.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16.4, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.35, margenY: 0});
  ventana('fondo', 1.0, 2.6, 1.2, 2.3, 16.4, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 7.0, 8.6, 1.2, 2.3, 16.4, {vidrio: VID, marco: MARCO, nx: 2});
  caja(4.3, 5.3, 0, 2.2, 16.4, 16.45, 'metal', 0x4b4a48);
}
