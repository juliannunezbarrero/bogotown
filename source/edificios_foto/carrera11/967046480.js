export const medidas = { ancho: 16.0, fondo: 29.6, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8623f, WHITE = 0xd9dcdf, CREAM = 0xcfc8b8, GREY = 0x8d9093;
  const DARK = 0x2b3238, BLIND = 0xc9ccc9, CURTAIN = 0x9a9c94, FRAME = 0xe2e3e0;
  const BLUEG = 0x9aa6b4, STEP = 0x7d4a3c, HEDGE = 0x8f9a3a, METAL = 0x4a4d50;

  // ---------- MASSING ----------
  // podium and recessed ground floor
  caja(0, 16, 0, 1.1, 0.6, 1.6, 'concreto', 0xa9a7a1);
  caja(0, 16, 0, 3.7, 1.6, 10.7, 'liso', CREAM);
  caja(0, 0.35, 1.1, 3.7, 0.6, 1.6, 'liso', CREAM);
  caja(15.65, 16, 1.1, 3.7, 0.6, 1.6, 'liso', CREAM);
  caja(3.6, 3.95, 1.1, 3.7, 0.65, 1.6, 'liso', CREAM);
  caja(12.2, 12.5, 1.1, 3.7, 0.65, 1.6, 'liso', CREAM);
  // upper floors: two brick bays and a recessed centre
  caja(0, 3.7, 3.7, 12.6, 0.6, 10.7, 'ladrillo', BRICK);
  caja(12.2, 16, 3.7, 12.6, 0.6, 10.7, 'ladrillo', BRICK);
  caja(3.7, 12.2, 3.7, 12.6, 1.0, 10.7, 'ladrillo', BRICK);
  // brick parapets
  caja(0, 3.7, 12.6, 13.0, 0.6, 0.85, 'ladrillo', BRICK);
  caja(12.2, 16, 12.6, 13.0, 0.6, 0.85, 'ladrillo', BRICK);
  caja(0, 3.7, 13.0, 13.08, 0.56, 0.9, 'liso', 0x77736c);
  caja(12.2, 16, 13.0, 13.08, 0.56, 0.9, 'liso', 0x77736c);
  // fascia under the brick
  caja(0, 3.7, 3.55, 3.78, 0.54, 1.6, 'liso', 0xb5aa94);
  caja(12.2, 16, 3.55, 3.78, 0.54, 1.6, 'liso', 0xb5aa94);
  // connector between light wells and rear block
  caja(4.7, 10.1, 0, 12.6, 10.7, 15.1, 'liso', 0xc4c1b8);
  caja(0.1, 16, 0, 12.6, 15.1, 29.5, 'ladrillo', BRICK);

  // ---------- WHITE BALCONY BANDS ----------
  const bands = [[3.6, 4.7], [6.5, 7.4], [9.25, 10.15], [12.0, 12.9]];
  for (const [b0, b1] of bands) {
    caja(3.7, 12.2, b0, b1, -0.1, 1.05, 'liso', WHITE);
    caja(3.68, 12.22, b1, b1 + 0.05, -0.13, 0.12, 'liso', 0xc3c6c9);
  }

  // ---------- UPPER WINDOWS ----------
  const triple = (a0, a1, y0, y1, p, glass, s) => {
    ventana('frente', a0, a0 + s, y0, y1, p, {vidrio: glass, marco: FRAME, grosor: 0.05});
    ventana('frente', a0 + s, a1 - s, y0, y1, p, {vidrio: glass, marco: FRAME, grosor: 0.05});
    ventana('frente', a1 - s, a1, y0, y1, p, {vidrio: glass, marco: FRAME, grosor: 0.05});
  };
  const left = [DARK, CURTAIN, BLIND];
  const c1 = [DARK, CURTAIN, DARK];
  const c2 = [BLIND, DARK, CURTAIN];
  const right = [BLIND, DARK, BLIND];
  for (let f = 0; f < 3; f++) {
    const y = 5.0 + f * 2.75;
    triple(0.4, 3.4, y, y + 1.45, 0.6, left[f], 0.45);
    triple(12.5, 15.7, y, y + 1.45, 0.6, right[f], 0.45);
    caja(0.35, 3.45, y - 0.09, y, 0.5, 0.62, 'liso', 0xc9c5bb);
    caja(12.45, 15.75, y - 0.09, y, 0.5, 0.62, 'liso', 0xc9c5bb);
    const w0 = bands[f][1] + 0.05, w1 = bands[f + 1][0] - 0.03;
    triple(3.95, 7.2, w0, w1, 1.0, c1[f], 0.55);
    triple(8.2, 11.95, w0, w1, 1.0, c2[f], 0.55);
  }

  // ---------- GROUND FLOOR ----------
  // left shop
  ventana('frente', 0.45, 1.5, 1.15, 3.0, 1.6, {vidrio: 0x5a3a2c, marco: 0xb3261e, nx: 1, ny: 2});
  ventana('frente', 1.55, 3.5, 1.12, 3.0, 1.6, {vidrio: 0x4a3526, marco: 0x55504a, nx: 3, ny: 1});
  aviso('frente', 0.45, 3.5, 3.05, 3.5, 1.52, 'COPIAS', {fondo: 0x2a1a18, tinta: 0xe5402c});
  caja(0.45, 3.5, 3.05, 3.5, 1.53, 1.62, 'liso', 0x2a1a18);
  caja(0.37, 0.75, 1.1, 2.7, 1.3, 1.62, 'liso', 0xb8322a);
  // main dark glazed entrance
  ventana('frente', 4.1, 7.4, 1.12, 3.4, 1.6, {vidrio: 0x1d2328, marco: 0x33363a, nx: 4, ny: 1});
  caja(5.72, 5.78, 1.7, 2.5, 1.48, 1.62, 'metal', 0xb9bcbf);
  caja(7.55, 7.95, 1.1, 3.6, 0.7, 1.6, 'liso', CREAM);
  // gallery / shop window
  ventana('frente', 8.1, 11.35, 1.65, 3.2, 1.6, {vidrio: 0x3a3a36, marco: 0x6b665d, nx: 3, ny: 1});
  caja(11.45, 12.15, 1.95, 2.95, 1.53, 1.62, 'liso', 0x151515);
  aviso('frente', 11.45, 12.15, 1.95, 2.95, 1.52, 'RC', {fondo: 0x151515, tinta: 0xf2f2f2});
  // right entrance
  ventana('frente', 12.75, 15.3, 1.12, 3.15, 1.6, {vidrio: 0x2b2823, marco: 0x3a332b, nx: 4, ny: 1});
  aviso('frente', 13.3, 14.7, 3.22, 3.48, 1.58, '8076', {fondo: CREAM, tinta: 0x3b3833});
  // semi-basement garage opening
  pano('frente', 7.7, 10.2, 0, 0.98, 0.58, 'liso', 0x17191b);
  for (let i = 0; i <= 8; i++) {
    const x = 7.72 + i * 0.3;
    caja(x, x + 0.04, 0, 0.98, 0.53, 0.6, 'metal', 0x3a3d40);
  }
  baranda('frente', 7.7, 10.2, 1.1, 0.68, {alto: 0.75, color: 0x9ea6ae, cada: 0.25});

  // ---------- STEPS AND PLANTERS ----------
  const steps = (x0, x1, col) => {
    for (let k = 1; k <= 5; k++) {
      caja(x0, x1, (k - 1) * 1.1 / 6, k * 1.1 / 6, -1.3 + (k - 1) * 0.38, 0.6, 'concreto', col);
    }
  };
  steps(1.6, 6.6, 0x8b8781);
  steps(10.9, 15.2, STEP);
  const sideWall = (x0, x1, hedge) => {
    // sloped blue-grey cheek wall following the steps
    for (const x of [x0, x1]) {
      cuad([x, 0, -1.4], [x, 0, 0.6], [x, 1.55, 0.6], [x, 0.5, -1.4], 'liso', BLUEG);
    }
    pano('frente', x0, x1, 0, 0.5, -1.4, 'liso', BLUEG);
    inclinado(x0, x1, 0.5, -1.4, 1.55, 0.6, 'liso', BLUEG);
    pano('fondo', x0, x1, 1.0, 1.55, 0.6, 'liso', BLUEG);
    if (hedge) {
      for (let i = 0; i < 5; i++) {
        const z = -1.35 + i * 0.38;
        caja(x0 + 0.05, x1 - 0.05, 0.3 + i * 0.2, 0.83 + i * 0.2, z, z + 0.39, 'concreto', HEDGE);
      }
    }
  };
  sideWall(1.3, 1.6, false);
  sideWall(6.6, 7.0, false);
  sideWall(10.3, 10.9, true);
  sideWall(15.2, 15.8, true);
  caja(0.1, 1.25, 0, 0.75, -0.3, 0.6, 'liso', BLUEG);
  caja(0.18, 1.17, 0.7, 1.15, -0.22, 0.6, 'concreto', 0x52683a);

  // ---------- GLAZED PENTHOUSE ----------
  caja(0.15, 15.85, 12.6, 14.75, 1.6, 10.7, 'liso', GREY);
  rejilla(0.2, 15.8, 12.75, 14.65, 10, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 1.6,
      {vidrio: i % 3 === 1 ? 0x7c878d : 0x4b565d, marco: 0x6a6e70, grosor: 0.05, nx: 2, ny: 2});
  }, {margenX: 0.02, margenY: 0});
  caja(0, 16, 14.75, 14.9, 1.3, 10.7, 'metal', METAL);
  // light pergola over the terrace of the centre bay
  for (let i = 0; i <= 10; i++) {
    const x = 3.75 + i * 0.835;
    caja(x, x + 0.06, 14.62, 14.74, 0.4, 1.62, 'metal', 0x777b7d);
  }
  caja(3.75, 12.16, 14.6, 14.72, 0.36, 0.44, 'metal', 0x777b7d);
  for (const x of [3.75, 6.53, 9.32, 12.1]) {
    caja(x, x + 0.06, 12.9, 14.62, 0.37, 0.43, 'metal', 0x777b7d);
  }
  baranda('frente', 0.05, 3.65, 13.08, 0.72, {alto: 0.5, color: METAL, cada: 0.4});
  baranda('frente', 12.25, 15.95, 13.08, 0.72, {alto: 0.5, color: METAL, cada: 0.4});
  // chimneys and roof equipment
  caja(5.9, 6.7, 14.9, 15.6, 3.0, 3.8, 'ladrillo', BRICK);
  caja(5.82, 6.78, 15.6, 15.7, 2.92, 3.88, 'concreto', 0x8f8a82);
  caja(8.8, 9.9, 14.9, 15.4, 3.6, 4.6, 'ladrillo', BRICK);
  techo(6.2, 9.2, 6.2, 8.8, 14.93, 'vidrio', 0x65737b);

  // ---------- REAR BLOCK ROOF ----------
  techo(0.1, 16, 15.1, 29.5, 12.62, 'concreto', 0x8a8780);
  techo(4.7, 10.1, 10.7, 15.1, 12.62, 'concreto', 0x8a8780);
  caja(0.1, 16, 12.6, 13.0, 29.3, 29.5, 'ladrillo', BRICK);
  caja(0.1, 0.3, 12.6, 13.0, 15.1, 29.3, 'ladrillo', BRICK);
  caja(15.8, 16, 12.6, 13.0, 15.1, 29.3, 'ladrillo', BRICK);
  caja(0.3, 4.7, 12.6, 13.0, 15.1, 15.3, 'ladrillo', BRICK);
  caja(10.1, 15.8, 12.6, 13.0, 15.1, 15.3, 'ladrillo', BRICK);
  caja(6.2, 8.8, 12.6, 14.6, 16.5, 19.5, 'liso', 0xb9b6ad);

  // ---------- BACK FACADE AND LIGHT WELLS ----------
  for (let f = 0; f < 4; f++) {
    const y = f === 0 ? 1.5 : 5.0 + (f - 1) * 2.75;
    const g = f % 2 ? 0x4a555c : DARK;
    rejilla(0.5, 15.6, y, y + 1.45, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 29.5, {vidrio: g, marco: FRAME, nx: 3, ny: 1});
    }, {margenX: 0.45, margenY: 0});
    if (f > 0) caja(0.1, 16, y - 1.2, y - 1.0, 29.45, 29.56, 'liso', WHITE);
    ventana('izq', 11.8, 14.0, y, y + 1.4, 4.7, {vidrio: g, marco: FRAME, nx: 2, ny: 1});
    ventana('der', 11.8, 14.0, y, y + 1.4, 10.1, {vidrio: g, marco: FRAME, nx: 2, ny: 1});
    ventana('fondo', 1.2, 3.4, y, y + 1.4, 10.7, {vidrio: g, marco: FRAME, nx: 2, ny: 1});
    ventana('fondo', 11.8, 14.4, y, y + 1.4, 10.7, {vidrio: g, marco: FRAME, nx: 2, ny: 1});
    ventana('frente', 1.2, 3.4, y, y + 1.4, 15.1, {vidrio: g, marco: FRAME, nx: 2, ny: 1});
    ventana('frente', 11.8, 14.4, y, y + 1.4, 15.1, {vidrio: g, marco: FRAME, nx: 2, ny: 1});
  }
}
