export const medidas = { ancho: 6.0, fondo: 16.1, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdee2, BANDA = 0xe6e7ea, ZOCALO = 0x9a9da3, LOSA = 0x8f9092;
  const MARCO = 0xc4c7ca, VID = 0x2c343c, AMARILLO = 0xf5c21b, AZUL = 0x1f2f6b, OSCURO = 0x24272c;
  const W = 5.5;   // plane of the long right-hand wall (the eave band reaches x = 6)
  const R = 5.2;   // back plane of the ground floor recesses
  const H = 6.5, T = 7.0;

  // ---- Massing, with the side patio at z 6.1 - 8.0 ----
  caja(0, R, 0, H, 0, 6.1, 'liso', BLANCO);
  caja(3, R, 0, H, 6.1, 8.0, 'liso', BLANCO);
  caja(0, R, 0, H, 8.0, 16.0, 'liso', BLANCO);

  // Outer skin of the right wall, open at the shopfront and the door
  caja(R, W, 2.55, H, 0, 16.0, 'liso', BLANCO);
  caja(R, W, 0, 2.55, 0, 0.45, 'liso', BLANCO);
  caja(R, W, 0, 2.55, 4.8, 5.1, 'liso', BLANCO);
  caja(R, W, 0, 2.55, 6.1, 16.0, 'liso', BLANCO);

  // ---- Roof and parapets ----
  techo(0, W, 0, 6.1, H + 0.02, 'concreto', LOSA);
  techo(3, W, 6.1, 8.0, H + 0.02, 'concreto', LOSA);
  techo(0, W, 8.0, 16.0, H + 0.02, 'concreto', LOSA);
  caja(0, W, H, T, 0, 0.18, 'liso', BLANCO);
  caja(0, W, H, T, 15.82, 16.0, 'liso', BLANCO);
  caja(0, 0.18, H, T, 0.18, 6.1, 'liso', BLANCO);
  caja(0, 0.18, H, T, 8.0, 15.82, 'liso', BLANCO);
  caja(0.18, 3.18, H, T, 5.92, 6.1, 'liso', BLANCO);
  caja(0.18, 3.18, H, T, 8.0, 8.18, 'liso', BLANCO);
  caja(3.0, 3.18, H, T, 6.1, 8.0, 'liso', BLANCO);

  // Deep projecting band crowning the long facade
  caja(W - 0.18, 6.0, 5.95, T, 0, 16.0, 'liso', BANDA);
  caja(W - 0.2, 6.0, T, T + 0.05, 0, 16.0, 'metal', 0xb9bcc0);
  caja(0, W - 0.2, T, T + 0.05, 0, 0.2, 'metal', 0xb9bcc0);

  // ---- Grey painted plinth ----
  pano('frente', 0, W, 0, 0.95, -0.015, 'liso', ZOCALO);
  pano('der', 0, 0.45, 0, 0.95, W + 0.015, 'liso', ZOCALO);
  pano('der', 4.8, 5.1, 0, 0.95, W + 0.015, 'liso', ZOCALO);
  pano('der', 6.1, 16.0, 0, 0.95, W + 0.015, 'liso', ZOCALO);

  // ---- Street end: two small awning windows, almost blank wall ----
  for (const x of [1.2, 3.0]) {
    ventana('frente', x, x + 0.95, 4.95, 5.95, 0, {vidrio: VID, marco: 0xf0f1f2, grosor: 0.06});
    // tilted open lower sash
    cuad([x + 0.08, 5.5, -0.07], [x + 0.87, 5.5, -0.07],
         [x + 0.87, 5.03, -0.28], [x + 0.08, 5.03, -0.28], 'vidrio', 0x59656f);
    caja(x - 0.05, x + 1.0, 4.88, 4.95, -0.08, 0.02, 'liso', BANDA);
  }
  // Downpipe and small wall fixture
  caja(0.25, 0.33, 1.7, 4.1, -0.09, 0.01, 'metal', 0xb4b7bb);
  caja(2.35, 2.6, 3.3, 3.45, -0.2, 0.01, 'metal', 0x55585c);

  // ---- Long facade: upper windows ----
  ventana('der', 2.15, 4.6, 3.85, 5.75, W, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('der', 6.15, 6.85, 4.75, 5.65, W, {vidrio: VID, marco: MARCO});
  ventana('der', 8.8, 12.2, 3.85, 5.75, W, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // ---- ENERGITECA shopfront ----
  caja(R, W + 0.03, 0, 0.1, 0.45, 4.8, 'concreto', 0x8c8d8e);
  ventana('der', 0.5, 1.7, 0.1, 2.5, R, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
  ventana('der', 1.7, 3.35, 0.1, 2.5, R, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  // dark counter graphics on the glass
  pano('der', 1.8, 3.25, 0.15, 1.05, R + 0.08, 'liso', OSCURO);
  rejilla(1.95, 3.1, 0.5, 0.75, 4, 1, (a0, a1, y0, y1) => {
    pano('der', a0, a1, y0, y1, R + 0.095, 'liso', 0xd9dce0);
  }, {margenX: 0.05, margenY: 0.02});
  // small stickers
  for (let k = 0; k < 3; k++) {
    pano('der', 1.4, 1.62, 1.25 + k * 0.38, 1.53 + k * 0.38, R + 0.08, 'liso', 0xe8e8e4);
  }
  aviso('der', 0.6, 1.35, 2.0, 2.35, R + 0.08, 'Energiteca', {fondo: AMARILLO, tinta: AZUL});
  // yellow and blue advertising panel
  caja(R, R + 0.1, 0.1, 2.5, 3.4, 4.8, 'liso', AMARILLO);
  cuad([R + 0.115, 0.15, 3.45], [R + 0.115, 0.15, 4.35],
       [R + 0.115, 2.0, 4.72], [R + 0.115, 2.0, 3.85], 'liso', AZUL);
  pano('der', 3.8, 4.5, 0.75, 1.25, R + 0.13, 'liso', 0x30343a);
  pano('der', 3.9, 4.4, 1.4, 1.65, R + 0.13, 'liso', 0xe9e4d0);
  aviso('der', 3.5, 4.7, 2.1, 2.42, R + 0.13, 'ENERGITECA', {fondo: AMARILLO, tinta: AZUL});
  // main sign
  caja(W - 0.02, W + 0.16, 2.55, 3.2, 0.5, 4.85, 'liso', AMARILLO);
  aviso('der', 0.55, 4.8, 2.62, 3.16, W + 0.175, 'ENERGITECA', {fondo: AMARILLO, tinta: 0x1c2340});
  pano('der', 0.5, 4.85, 2.55, 2.61, W + 0.18, 'liso', 0xd99a10);

  // ---- Recessed service door ----
  caja(R, W + 0.03, 0, 0.1, 5.1, 6.1, 'concreto', 0x8c8d8e);
  pano('der', 5.1, 6.1, 0.1, 2.55, R + 0.01, 'liso', 0x4b4f55);
  caja(R, R + 0.06, 0.1, 2.35, 5.2, 6.0, 'metal', 0x747980);
  pano('der', 5.4, 5.8, 1.5, 1.8, R + 0.075, 'liso', 0x2456a0);
  caja(R + 0.05, R + 0.12, 1.1, 1.2, 5.27, 5.37, 'metal', 0xd0d2d4);

  // Small red notice beside the door
  pano('der', 6.75, 7.0, 1.75, 2.0, W + 0.02, 'liso', 0xc8322b);

  // ---- Orange EDS sign and office door ----
  caja(W - 0.02, W + 0.14, 2.6, 3.1, 8.0, 10.25, 'liso', 0xe8622a);
  aviso('der', 8.05, 10.2, 2.64, 3.06, W + 0.155, 'EDS Sistema', {fondo: 0xe8622a, tinta: 0xffffff});
  ventana('der', 10.9, 11.9, 0.05, 2.45, W, {vidrio: 0x3a444c, marco: MARCO, nx: 1, ny: 2});
  pano('der', 11.1, 11.7, 1.45, 2.1, W + 0.08, 'liso', 0xd8dadc);

  // Security camera and wall lamp
  caja(W - 0.02, W + 0.25, 3.5, 3.62, 5.4, 5.52, 'metal', 0xf0f0f0);
  caja(W - 0.02, W + 0.2, 3.5, 3.65, 12.8, 13.1, 'metal', 0x6a6d70);

  // ---- Back wall and patio (inferred) ----
  ventana('fondo', 0.9, 2.1, 4.1, 5.4, 16.0, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});
  ventana('fondo', 3.4, 4.6, 4.1, 5.4, 16.0, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});
  ventana('izq', 6.5, 7.6, 4.1, 5.3, 3.0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 6.5, 7.6, 1.1, 2.3, 3.0, {vidrio: VID, marco: MARCO, nx: 2});

  // ---- Rooftop TV antenna ----
  caja(4.6, 4.64, H, 8.45, 2.2, 2.24, 'metal', 0x8b8e92);
  caja(4.605, 4.635, 8.3, 8.33, 1.6, 2.9, 'metal', 0x8b8e92);
  for (let i = 0; i < 6; i++) {
    const z = 1.65 + i * 0.23, l = 0.2 + i * 0.03;
    caja(4.62 - l, 4.62 + l, 8.305, 8.325, z, z + 0.02, 'metal', 0x8b8e92);
  }
  // Roof access hatch
  caja(1.2, 2.2, H, H + 0.4, 10.5, 11.5, 'concreto', 0xa9abad);
}
