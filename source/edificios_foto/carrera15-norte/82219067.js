export const medidas = { ancho: 17.1, fondo: 28.3, alto: 21 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.1, H = 21, F = 28.3;
  const BLANCO = 0xd8d9dc, JUNTA = 0xa4a6aa, NEGRO = 0x23262c, MURO = 0xb9b6b0;
  const VID = 0x1d2733, MARCO = 0x15181d, LAD = 0x8a5238, CLARO = 0xc9c8c4;
  const yB = 5.4, yL = 6.5, yT = 19.8, zG = 1.2, zS = 2.5, zU = 25.5;
  const piso = (yT - yL) / 5;

  // ---------- main volumes ----------
  caja(0, 13, 0, yB, zS, F, 'liso', CLARO);
  caja(13, W, 0, yB, 5, F, 'liso', 0x4a4644);
  caja(0, W, yB, 20.2, zG, zU, 'concreto', MURO);
  techo(0, W, zG, zU, 20.21, 'concreto', 0x85847f);
  techo(0, W, zU, F, yB + 0.01, 'concreto', 0x8b8984);

  // ---------- white portal frame ----------
  caja(0, W, yB, yL, 0, zG, 'liso', BLANCO);
  caja(0, W, yT, H, 0, zG, 'liso', BLANCO);
  caja(0, 0.4, yL, yT, 0, zG, 'liso', BLANCO);
  caja(15.5, W, yL, yT, 0, zG, 'liso', BLANCO);
  // soffits
  cuad([0, yB - 0.01, 0], [W, yB - 0.01, 0], [W, yB - 0.01, 5], [0, yB - 0.01, 5], 'liso', 0xaeada9);
  cuad([0.4, yT - 0.01, 0], [15.5, yT - 0.01, 0], [15.5, yT - 0.01, zG], [0.4, yT - 0.01, zG], 'liso', 0xb4b6ba);
  // cladding joints
  for (let i = 1; i < 7; i++) {
    const x = i * W / 7;
    pano('frente', x - 0.01, x + 0.01, yB, yL, -0.006, 'liso', JUNTA);
    pano('frente', x - 0.01, x + 0.01, yT, H, -0.006, 'liso', JUNTA);
  }
  for (let i = 0; i <= 9; i++) {
    const y = yL + i * (yT - yL) / 9;
    pano('frente', 15.5, W, y - 0.01, y + 0.01, -0.006, 'liso', JUNTA);
    pano('izq', 0, zG, y - 0.01, y + 0.01, 15.494, 'liso', JUNTA);
  }
  caja(0, W, H - 0.07, H, -0.04, 0, 'metal', 0xb9bbc0);

  // ---------- glazing behind the screen ----------
  pano('frente', 0.4, 15.5, yL, yT, zG - 0.01, 'liso', NEGRO);
  for (let k = 0; k < 5; k++) {
    const y0 = yL + k * piso;
    ventana('frente', 0.9, 12.35, y0 + 0.3, y0 + piso - 0.08, zG - 0.02, {vidrio: VID, marco: MARCO, nx: 8, ny: 1});
  }
  // dark side strip and dark fin next to the stair glazing
  caja(0.4, 0.85, yL, yT, 0.12, zG, 'liso', 0x2b2f37);
  caja(12.42, 12.9, yL, yT, 0.3, zG, 'liso', NEGRO);

  // ---------- horizontal louvre screen ----------
  for (let i = 0; i < 5; i++) {
    const x = 0.88 + i * 2.86;
    caja(x, x + 0.07, yL, yT, 0.24, 0.36, 'metal', 0x2a2d33);
  }
  const nL = 60, y0L = 6.88, paso = (yT - 0.04 - y0L) / nL;
  for (let i = 0; i < nL; i++) {
    const y = y0L + i * paso;
    caja(0.85, 12.42, y, y + 0.092, 0.1, 0.25, 'metal', 0xd3d6da);
  }
  // lower support brackets
  for (let i = 0; i < 8; i++) {
    const x = 1.5 + i * 1.4;
    caja(x, x + 0.3, yL, yL + 0.12, 0.25, 0.5, 'metal', 0x17191d);
  }

  // ---------- stair glazing slot, right ----------
  for (let k = 0; k < 5; k++) {
    const y0 = yL + k * piso;
    const top = k === 4 ? y0 + piso - 0.5 : y0 + piso;
    ventana('frente', 12.9, 15.5, y0, top, zG - 0.02, {vidrio: 0x26323f, marco: MARCO, grosor: 0.05, nx: 3, ny: 2});
    // projecting awning vents
    const yv = y0 + 1.0;
    for (const x of [12.95, 14.65]) {
      const sal = k === 1 || k === 2 ? 0.38 : 0.2;
      cuad([x, yv + 0.42, zG - 0.09], [x + 0.8, yv + 0.42, zG - 0.09],
           [x + 0.8, yv, zG - 0.09 - sal], [x, yv, zG - 0.09 - sal], 'vidrio', 0x141a22);
    }
  }

  // ---------- arcade columns ----------
  caja(0, 1.0, 0, yB, 0, 1.2, 'liso', BLANCO);
  for (const y of [1.35, 2.7, 4.05]) {
    pano('frente', 0, 1.0, y - 0.01, y + 0.01, -0.006, 'liso', JUNTA);
    pano('der', 0, 1.2, y - 0.01, y + 0.01, 1.006, 'liso', JUNTA);
  }
  caja(4.65, 5.27, 0, yB, 0.02, 0.75, 'liso', NEGRO);
  caja(11.85, 12.47, 0, yB, 0.02, 0.75, 'liso', NEGRO);
  caja(16.5, W, 0, yB, 0.02, 0.75, 'liso', NEGRO);
  // right side wall of the arcade
  caja(16.9, W, 0, yB, 0.75, 5, 'liso', 0x77787a);
  pano('izq', 0.75, 5, 0, 1.9, 16.89, 'liso', 0x44474c);

  // ---------- shopfronts ----------
  for (const [a, b] of [[1.0, 1.3], [5.55, 5.9], [9.6, 9.95], [12.65, 13.0]])
    caja(a, b, 0, 4.6, zS - 0.16, zS + 0.05, 'ladrillo', LAD);
  const zF = zS - 0.01;
  const AL = 0xc4c6c6;

  // shop 1: bridal boutique
  ventana('frente', 1.3, 3.9, 0.05, 2.3, zF, {vidrio: 0x3a4042, marco: AL, nx: 2, ny: 1});
  ventana('frente', 3.9, 5.55, 0.02, 2.3, zF, {vidrio: 0x1b1d20, marco: AL, nx: 2, ny: 1});
  pano('frente', 1.3, 5.55, 2.3, 2.9, zF - 0.01, 'liso', 0xa3764a);
  ventana('frente', 1.3, 5.55, 2.9, 4.5, zF, {vidrio: 0x39434a, marco: AL, nx: 3, ny: 1});

  // shop 2: snack counter
  ventana('frente', 5.9, 6.9, 0.02, 2.1, zF, {vidrio: 0x24282c, marco: AL, nx: 1, ny: 1});
  caja(6.9, 9.1, 0, 1.0, zS - 0.25, zS, 'liso', 0x25327e);
  for (let i = 1; i < 8; i++)
    pano('frente', 6.9 + i * 0.275 - 0.008, 6.9 + i * 0.275 + 0.008, 0, 1.0, zS - 0.256, 'liso', 0x6a76b8);
  for (let j = 1; j < 4; j++)
    pano('frente', 6.9, 9.1, j * 0.25 - 0.008, j * 0.25 + 0.008, zS - 0.256, 'liso', 0x6a76b8);
  caja(6.85, 9.15, 1.0, 1.07, zS - 0.3, zS, 'metal', 0xc8c9ca);
  ventana('frente', 6.9, 9.1, 1.07, 2.1, zF, {vidrio: 0x4a3a34, marco: 0xb03028, nx: 3, ny: 1});
  ventana('frente', 9.1, 9.6, 0.02, 2.1, zF, {vidrio: 0x24282c, marco: AL});
  caja(5.9, 9.6, 2.1, 2.85, zS - 0.18, zS, 'liso', 0xb8292b);
  aviso('frente', 5.9, 7.9, 2.1, 2.85, zS - 0.19, 'TODO', {fondo: 0xc22a2c, tinta: 0xffffff});
  pano('frente', 7.9, 9.6, 2.1, 2.85, zS - 0.19, 'liso', 0x2a3f9c);
  pano('frente', 8.3, 9.2, 2.38, 2.57, zS - 0.2, 'liso', 0xe4e6ee);
  ventana('frente', 5.9, 9.6, 2.9, 4.5, zF, {vidrio: 0x343c42, marco: 0x8d8f90, nx: 4, ny: 1});

  // shop 3: Coffe 127
  ventana('frente', 10.35, 12.25, 0.02, 2.2, zF, {vidrio: 0x2b3033, marco: AL, nx: 2, ny: 1});
  for (const a of [9.95, 12.25]) {
    pano('frente', a, a + 0.4, 0, 2.2, zF - 0.01, 'metal', 0x6d7072);
    for (let i = 0; i < 4; i++)
      caja(a + 0.02 + i * 0.1, a + 0.07 + i * 0.1, 0, 2.2, zS - 0.1, zS, 'metal', 0xd5d6d6);
  }
  caja(9.95, 12.65, 2.2, 2.85, zS - 0.18, zS, 'liso', 0x6d9fc0);
  aviso('frente', 9.95, 11.7, 2.2, 2.85, zS - 0.19, 'COFFE 127', {fondo: 0x5d93b8, tinta: 0xffffff});
  pano('frente', 11.7, 12.65, 2.2, 2.85, zS - 0.19, 'liso', 0xc9d3cd);
  ventana('frente', 9.95, 12.65, 2.9, 4.5, zF, {vidrio: 0x343c42, marco: 0x8d8f90, nx: 3, ny: 1});

  // ---------- building entrance: gate and sign ----------
  const REJ = 0xdcdddd;
  caja(13, 16.9, 2.3, 2.38, zS, zS + 0.1, 'metal', REJ);
  caja(13, 16.9, 2.38, 2.98, zS + 0.02, zS + 0.08, 'metal', REJ);
  aviso('frente', 13.05, 16.85, 2.4, 2.96, zS + 0.01, 'EDIFICIO ENTRECENTROS', {fondo: 0xd6d7d6, tinta: 0x2a2c2e});
  // glazed pedestrian door
  caja(13, 14.2, 0, 2.3, zS + 0.03, zS + 0.08, 'metal', REJ);
  ventana('frente', 13.08, 14.05, 0.1, 2.22, zS + 0.02, {vidrio: 0x2a3034, marco: REJ, nx: 1, ny: 1});
  // intercom post
  caja(14.2, 14.5, 0, 2.3, zS, zS + 0.1, 'liso', REJ);
  pano('frente', 14.27, 14.43, 1.35, 1.7, zS - 0.01, 'liso', 0x2a2c2e);
  // vertical bar vehicle gate
  caja(14.5, 16.9, 0.05, 0.15, zS, zS + 0.1, 'metal', REJ);
  caja(14.5, 16.9, 1.15, 1.22, zS + 0.03, zS + 0.09, 'metal', REJ);
  for (let i = 0; i < 17; i++) {
    const x = 14.52 + i * 0.141;
    caja(x, x + 0.08, 0, 2.3, zS + 0.02, zS + 0.08, 'metal', REJ);
  }
  // passage interior faces
  pano('der', zS, 5, 0, yB, 13.01, 'ladrillo', LAD);
  ventana('frente', 13.4, 16.5, 2.95, 4.7, 4.99, {vidrio: 0x1b1f24, marco: 0x3a3432, nx: 4, ny: 1});
  ventana('frente', 13.6, 15.2, 0.02, 2.4, 4.99, {vidrio: 0x20262b, marco: 0x55585a, nx: 2, ny: 1});

  // ---------- back facade ----------
  for (let k = 0; k < 5; k++) {
    const y0 = yL + k * piso;
    rejilla(0.8, 16.3, y0 + 0.6, y0 + 2.1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, zU + 0.01, {vidrio: 0x2c3843, marco: 0x55595e, nx: 3, ny: 1});
    }, {margenX: 0.35, margenY: 0});
    pano('fondo', 0, W, y0 - 0.03, y0 + 0.03, zU + 0.01, 'liso', 0x97948e);
  }
  rejilla(0.8, 16.3, 2.4, 3.8, 4, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, F - 0.07, {vidrio: 0x2c3843, marco: 0x55595e, saliente: 0.05, nx: 3, ny: 1});
  }, {margenX: 0.5, margenY: 0});

  // ---------- party walls: slab lines ----------
  for (let k = 0; k <= 5; k++) {
    const y = yL + k * piso;
    pano('izq', zG, zU, y - 0.02, y + 0.02, 0, 'liso', 0x9b9892);
    pano('der', zG, zU, y - 0.02, y + 0.02, W, 'liso', 0x9b9892);
  }

  // ---------- roof: parapets and low plant ----------
  caja(0, 0.2, 20.2, 20.9, zG, zU, 'concreto', MURO);
  caja(W - 0.2, W, 20.2, 20.9, zG, zU, 'concreto', MURO);
  caja(0.2, W - 0.2, 20.2, 20.9, zU - 0.2, zU, 'concreto', MURO);
  caja(12.6, 15.6, 20.2, 20.95, 8, 12.5, 'concreto', 0xa8a5a0);
  for (let i = 0; i < 3; i++)
    caja(3 + i * 2.2, 4.3 + i * 2.2, 20.2, 20.9, 15, 16, 'metal', 0xb4b7b9);
  caja(5, 8, 20.2, 20.55, 6, 9, 'metal', 0x8f9498);
  techo(5.15, 7.85, 6.15, 8.85, 20.57, 'vidrio', 0x50606c);
}
