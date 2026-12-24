export const medidas = { ancho: 10.1, fondo: 30.8, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9eae8, BL2 = 0xd9dbda, GRIS = 0x8d9092, OSC = 0x24282b;
  const VID = 0x4a565c, VOSC = 0x2b3438, MARCO = 0xc9cdce, VERDE = 0x2f6b4c, VERDE2 = 0x24553c;
  const AMAR = 0xf0cf2e, ROJO = 0xc32a2c, ACERO = 0xb4b8ba;
  const X0 = 0.03, X1 = 10.07, F = 8.0, P = 7.68;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 6.6, F, 20, 'liso', BL);
  caja(X0, X1, 0, 5.9, 20, 28.95, 'liso', BL2);
  caja(X0, 3.75, 0, 5.9, 28.95, 30.72, 'liso', BL2);
  caja(6.15, X1, 0, 5.9, 28.95, 30.65, 'liso', BL2);

  // ---------- roofs and parapets ----------
  inclinado(X0 + 0.15, X1 - 0.15, 6.85, 8.2, 6.63, 19.85, 'metal', 0x9a9d9c);
  techo(X0 + 0.15, X1 - 0.15, 20.05, 28.9, 5.93, 'concreto', 0x8f908c);
  caja(X0, X0 + 0.15, 6.6, 6.95, F, 20, 'liso', BL2);
  caja(X1 - 0.15, X1, 6.6, 6.95, F, 20, 'liso', BL2);
  caja(X0, X1, 6.6, 6.8, 19.85, 20, 'liso', BL2);
  caja(X0, X0 + 0.15, 5.9, 6.15, 20, 30.72, 'liso', BL2);
  caja(X1 - 0.15, X1, 5.9, 6.15, 20, 30.65, 'liso', BL2);
  caja(X0, 3.75, 5.9, 6.15, 30.57, 30.72, 'liso', BL2);
  caja(6.15, X1, 5.9, 6.15, 30.5, 30.65, 'liso', BL2);
  caja(3.75, 6.15, 5.9, 6.15, 28.8, 28.95, 'liso', BL2);
  caja(2, 3.2, 5.9, 6.7, 23, 24.2, 'concreto', 0xa3a5a3);

  // ---------- upper fascia, in two stepped sections ----------
  caja(X0, 5.05, 5.6, 6.95, 7.62, F + 0.2, 'liso', BL);
  caja(5.05, X1, 5.72, 7.0, 7.66, F + 0.2, 'liso', BL);
  caja(X0, 5.05, 6.95, 7.02, 7.6, F + 0.25, 'metal', GRIS);
  caja(5.05, X1, 7.0, 7.07, 7.62, F + 0.25, 'metal', GRIS);
  caja(X0, 5.05, 5.52, 5.6, 7.7, F, 'liso', 0xb9bcbb);
  caja(5.05, X1, 5.5, 5.72, 7.78, F, 'liso', BL2);
  // slab band between storeys
  caja(X0, X1, 2.75, 3.28, P, F, 'liso', BL);
  caja(X0, X1, 3.28, 3.34, 7.63, F, 'liso', BL2);
  caja(X0, X1, 2.66, 2.75, 7.8, F, 'liso', 0xa9acab);

  // ---------- pilasters ----------
  caja(X0, 0.3, 0, 5.6, P, F, 'liso', BL);
  caja(4.65, 5.0, 0, 5.6, P, F, 'liso', BL);
  caja(5.12, 5.5, 0, 5.72, P, F, 'liso', BL);
  caja(5.0, 5.12, 0, 5.6, 7.85, F, 'liso', 0xb4b7b7);
  caja(9.02, 9.3, 2.75, 5.72, P, F, 'liso', BL);
  caja(9.93, X1, 0, 5.72, P, F, 'liso', BL);
  caja(7.5, 7.6, 3.3, 5.6, 7.8, F, 'liso', BL2);

  // ---------- upper windows: large panes with hopper transoms ----------
  function vano(a, b, nAbajo, nArriba){
    ventana('frente', a, b, 3.34, 4.98, F, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: nAbajo, ny: 1});
    ventana('frente', a, b, 4.98, 5.5, F, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: nArriba, ny: 1});
  }
  vano(0.3, 4.65, 2, 4);
  vano(5.5, 7.5, 2, 2);
  vano(7.6, 9.02, 2, 2);
  vano(9.3, 9.93, 1, 1);
  // hopper sashes standing slightly open
  function abatible(a, b){
    cuad([a, 5.44, 7.93], [b, 5.44, 7.93], [b, 5.06, 7.74], [a, 5.06, 7.74], 'vidrio', 0x6b787e);
    caja(a, b, 5.03, 5.08, 7.72, F, 'metal', MARCO);
  }
  abatible(0.38, 1.32);
  abatible(3.62, 4.57);
  abatible(5.56, 6.42);
  abatible(8.38, 8.96);

  // "for rent" signs
  function arrienda(a, b, y0, y1){
    const h = y1 - y0;
    caja(a, b, y0, y1, 7.93, F, 'liso', 0xf2f2f2);
    aviso('frente', a, b, y1 - h * 0.34, y1, 7.92, 'ARRIENDA', {fondo: ROJO, tinta: 0xffffff});
    aviso('frente', a, b, y0 + h * 0.33, y1 - h * 0.34, 7.92, '6376226', {fondo: 0xf4f4f4, tinta: 0x222222});
    aviso('frente', a, b, y0, y0 + h * 0.33, 7.92, '3103010621', {fondo: 0xf4f4f4, tinta: 0x222222});
  }
  arrienda(0.85, 2.15, 4.35, 5.02);
  arrienda(5.65, 6.5, 4.45, 5.02);
  arrienda(7.95, 8.75, 4.45, 5.0);

  // ---------- GN sign box on the parapet ----------
  caja(6.75, 10.05, 5.75, 7.15, 7.4, 7.75, 'liso', 0xf0f1f1);
  aviso('frente', 6.8, 7.7, 6.15, 7.08, 7.38, 'G/N', {fondo: 0xf3f4f4, tinta: 0x2b2b2b});
  aviso('frente', 6.8, 7.7, 5.85, 6.12, 7.38, 'CONDUCTORES', {fondo: 0xf3f4f4, tinta: 0x3f7a45});
  aviso('frente', 7.75, 10.0, 6.68, 7.08, 7.38, 'CENTRO DE RECONOCIMIENTO', {fondo: 0xe6e9ee, tinta: 0x2f3f94});
  aviso('frente', 7.75, 10.0, 6.28, 6.66, 7.38, 'DE CONDUCTORES', {fondo: 0xe6e9ee, tinta: 0x2f3f94});
  aviso('frente', 7.75, 10.0, 5.85, 6.2, 7.38, 'EXAMEN MEDICO Y PSICOTECNICO', {fondo: 0xf3f4f4, tinta: 0x303030});

  // ---------- ground floor, left: dark glass shopfront ----------
  caja(0.3, 4.65, 0, 0.16, 7.75, F, 'concreto', 0x85878a);
  ventana('frente', 0.3, 1.25, 0.16, 2.62, F, {vidrio: VOSC, marco: 0x3b4144, grosor: 0.05});
  ventana('frente', 1.25, 4.65, 0.16, 2.62, F, {vidrio: VOSC, marco: 0x3b4144, grosor: 0.05, nx: 2});
  caja(1.12, 1.16, 0.9, 1.6, 7.88, F, 'metal', ACERO);
  aviso('frente', 2.35, 3.05, 1.65, 2.4, 7.92, 'JB', {fondo: VOSC, tinta: 0x0c0d0e});
  aviso('frente', 1.75, 3.65, 1.15, 1.55, 7.92, 'TOP B', {fondo: VOSC, tinta: 0x8a9396});

  // ---------- ground floor, right: open shop below the canopy ----------
  ventana('frente', 5.5, 7.1, 0.1, 2.62, F, {vidrio: VOSC, marco: 0x55595b, nx: 2});
  ventana('frente', 7.1, 8.2, 0.05, 2.62, F, {vidrio: 0x1f2629, marco: 0x55595b});
  ventana('frente', 8.2, 9.93, 0.9, 2.62, F, {vidrio: VOSC, marco: 0x55595b, nx: 2});
  caja(8.2, 9.93, 0, 0.9, 7.88, F, 'liso', AMAR);

  // ---------- green barrel canopy ----------
  const cx0 = 5.9, cx1 = 10.05, zA = 0.2, yS = 2.5, R = 0.72, N = 12;
  const arco = [];
  for (let i = 0; i <= N; i++){
    const t = i / N;
    arco.push([cx0 + (cx1 - cx0) * t, yS + R * Math.sin(Math.PI * t)]);
  }
  for (let i = 0; i < N; i++){
    const a = arco[i], b = arco[i + 1];
    cuad([a[0], a[1], zA], [b[0], b[1], zA], [b[0], b[1], F], [a[0], a[1], F], 'liso', i % 2 ? VERDE : 0x33724f);
    // curved front valance
    cuad([a[0], a[1], zA], [b[0], b[1], zA], [b[0], b[1] - 0.2, zA], [a[0], a[1] - 0.2, zA], 'liso', VERDE2);
  }
  caja(cx0, cx0 + 0.06, 2.28, 2.52, zA, F, 'liso', VERDE2);
  caja(cx1 - 0.06, cx1, 2.28, 2.52, zA, F, 'liso', VERDE2);
  // steel frame
  for (const z of [0.22, 2.75, 5.3]){
    caja(cx0, cx0 + 0.09, 0, 2.5, z, z + 0.09, 'metal', OSC);
    caja(cx1 - 0.09, cx1, 0, 2.5, z, z + 0.09, 'metal', OSC);
    caja(cx0, cx1, 2.3, 2.37, z, z + 0.07, 'metal', OSC);
    caja(7.94, 8.01, 2.35, yS + R, z, z + 0.07, 'metal', OSC);
  }
  // black bar fence along the forecourt side
  baranda('izq', 0.25, 7.68, 0, 5.94, {alto: 2.3, color: OSC, cada: 0.16});
  caja(5.92, 5.97, 1.15, 1.2, 0.25, 7.68, 'metal', OSC);
  caja(5.92, 5.97, 0.12, 0.18, 0.25, 7.68, 'metal', OSC);

  // yellow banners hanging from the front beam
  caja(6.75, 9.95, 1.9, 2.32, 0.3, 0.34, 'liso', AMAR);
  aviso('frente', 6.75, 7.6, 1.9, 2.32, 0.28, 'G/N', {fondo: AMAR, tinta: 0x222222});
  aviso('frente', 7.6, 9.95, 2.1, 2.32, 0.28, 'CENTRO DE RECONOCIMIENTO', {fondo: AMAR, tinta: 0x222222});
  aviso('frente', 7.6, 9.95, 1.9, 2.1, 0.28, 'LICENCIA DE CONDUCCION', {fondo: 0x26315f, tinta: 0xffffff});

  // right side panel with GN advertising
  caja(9.95, 10.04, 0, 2.4, 2.8, F, 'liso', AMAR);
  aviso('der', 3.0, 5.2, 1.6, 2.25, 10.06, 'G/N', {fondo: AMAR, tinta: 0x222222});
  aviso('der', 3.0, 5.2, 0.9, 1.5, 10.06, 'EXAMEN MEDICO', {fondo: AMAR, tinta: ROJO});
  aviso('der', 5.5, 7.4, 0.5, 2.2, 10.06, 'SU LICENCIA', {fondo: 0xf4f1e4, tinta: ROJO});

  // food stall: oven, glass display and steel counters
  caja(6.15, 7.2, 0, 1.0, 0.7, 1.5, 'metal', 0x6c7173);
  pano('frente', 6.25, 7.1, 0.12, 0.45, 0.69, 'vidrio', 0x1d2224);
  pano('frente', 6.25, 7.1, 0.55, 0.88, 0.69, 'vidrio', 0x1d2224);
  caja(6.15, 7.2, 1.0, 1.06, 0.68, 1.5, 'metal', ACERO);
  caja(6.2, 7.15, 1.06, 1.35, 0.8, 1.45, 'liso', 0xc58a45);
  caja(6.15, 7.2, 1.35, 1.4, 0.7, 1.5, 'metal', ACERO);
  caja(6.2, 7.15, 1.4, 1.7, 0.8, 1.45, 'vidrio', 0x9a8361);
  caja(6.15, 7.2, 1.7, 1.75, 0.7, 1.5, 'metal', ACERO);
  caja(7.75, 8.35, 0, 1.0, 0.75, 1.4, 'liso', 0xdfe5ea);
  aviso('frente', 7.8, 8.3, 0.25, 0.8, 0.73, 'JUGOS', {fondo: 0x3a78b5, tinta: 0xffffff});
  caja(8.4, 9.9, 0, 0.95, 0.75, 1.5, 'metal', ACERO);
  caja(8.4, 9.9, 0.95, 1.0, 0.7, 1.55, 'metal', 0xd2d5d6);
  pano('frente', 8.45, 8.7, 0.15, 0.85, 0.73, 'liso', ROJO);
  caja(8.6, 9.8, 1.0, 1.35, 0.95, 1.4, 'vidrio', 0x9fb0b5);

  // cafeteria sign on its pole
  caja(5.98, 6.05, 0, 4.45, 0.24, 0.31, 'metal', 0xa8acac);
  caja(5.9, 6.95, 3.65, 4.4, 0.2, 0.36, 'liso', 0xd9dcd8);
  aviso('frente', 5.93, 6.92, 4.12, 4.37, 0.18, 'ORION', {fondo: VERDE2, tinta: 0xf0dc6a});
  aviso('frente', 5.93, 6.92, 3.68, 4.12, 0.18, 'CAFETERIA FRUTERIA', {fondo: 0x2f7550, tinta: 0xffffff});
  aviso('fondo', 5.93, 6.92, 3.68, 4.37, 0.38, 'CAFETERIA', {fondo: 0x2f7550, tinta: 0xffffff});

  // ---------- party walls: plain, with joints and plinth ----------
  pano('izq', F, 30.7, 0, 0.4, X0 - 0.01, 'concreto', 0x9a9c9b);
  pano('der', F, 30.6, 0, 0.4, X1 + 0.01, 'concreto', 0x9a9c9b);
  pano('izq', F, 30.7, 2.85, 2.95, X0 - 0.01, 'liso', 0xc2c5c4);
  pano('der', F, 30.6, 2.85, 2.95, X1 + 0.01, 'liso', 0xc2c5c4);

  // ---------- back ----------
  const op = {vidrio: VID, marco: MARCO, nx: 2};
  ventana('fondo', 0.7, 3.1, 3.7, 5.1, 30.72, op);
  ventana('fondo', 0.7, 3.1, 1.0, 2.3, 30.72, op);
  ventana('fondo', 6.9, 9.3, 3.7, 5.1, 30.65, op);
  ventana('fondo', 6.9, 9.3, 1.0, 2.3, 30.65, op);
  ventana('fondo', 4.3, 5.6, 3.7, 5.1, 28.95, op);
  pano('fondo', 4.45, 5.45, 0, 2.15, 28.97, 'metal', 0x6d7274);
}
