export const medidas = { ancho: 10.6, fondo: 21.5, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x65463a, LADC = 0x8a5138, ACERO = 0x34363a, NEGRO = 0x222326;
  const MURO = 0x77726a, OSC = 0x3a3633, TOLDO = 0x5c4039, VID = 0x2c3638, BLANCO = 0xe6e4dc;
  const X0 = 0.2, X1 = 10.6, F = 0.3, B = 7.4;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, 3.9, 1.2, B, 'concreto', MURO);
  caja(X0, 2.8, 0, 3.9, F, 1.2, 'liso', OSC);
  caja(4.7, X1, 0, 3.9, F, 1.2, 'liso', OSC);
  caja(2.8, 4.7, 2.75, 3.9, F, 1.2, 'liso', OSC);
  caja(X0, X1, 3.9, 8.7, F, B, 'concreto', MURO);
  // parapets
  caja(X0, X1, 8.7, 9.0, F, F + 0.2, 'concreto', 0x8b887e);
  caja(X0, X1, 8.7, 9.0, B - 0.2, B, 'concreto', MURO);
  caja(X0, X0 + 0.2, 8.7, 9.0, F + 0.2, B - 0.2, 'concreto', MURO);
  caja(X1 - 0.2, X1, 8.7, 9.0, F + 0.2, B - 0.2, 'concreto', MURO);
  techo(X0 + 0.2, X1 - 0.2, F + 0.2, B - 0.2, 8.72, 'concreto', 0x8a8780);

  // rear wing
  const W = 7.9, Z1 = 21.2, HW = 7.0;
  caja(W, X1, 0, HW, B, Z1, 'concreto', MURO);
  caja(W, W + 0.18, HW, HW + 0.3, B, Z1, 'concreto', 0x858178);
  caja(X1 - 0.18, X1, HW, HW + 0.3, B, Z1, 'concreto', 0x858178);
  caja(W + 0.18, X1 - 0.18, HW, HW + 0.3, Z1 - 0.18, Z1, 'concreto', 0x858178);
  techo(W + 0.18, X1 - 0.18, B, Z1 - 0.18, HW + 0.02, 'concreto', 0x8a8780);

  // ---------- Upper facade: brick screen ----------
  caja(X0, X1, 6.2, 8.85, 0.2, F, 'ladrillo', LAD);
  caja(X0, X1, 8.85, 9.0, 0.12, F, 'metal', 0x77786f);
  caja(X0, X1, 6.05, 6.25, 0.08, F, 'metal', ACERO);
  // brick joints in horizontal courses
  for (let k = 1; k < 4; k++) pano('frente', X0, X1, 6.25 + k * 0.65, 6.265 + k * 0.65, 0.19, 'liso', 0x40302a);
  // vertical steel fins rising over the parapet
  const N = 17, paso = (X1 - X0 - 0.07) / (N - 1);
  for (let i = 0; i < N; i++) {
    const x = X0 + i * paso;
    caja(x, x + 0.07, 6.1, 9.3, 0.02, 0.2, 'metal', ACERO);
  }
  // floodlights under the screen
  for (const x of [1.3, 4.0, 5.6, 7.2, 9.2]) caja(x, x + 0.22, 5.93, 6.06, 0.0, 0.2, 'metal', NEGRO);

  // ---------- Second floor windows ----------
  caja(X0, X0 + 0.12, 3.9, 6.1, 0.12, F, 'metal', ACERO);
  // brick pier flanked by steel columns
  caja(2.32, 3.0, 3.9, 6.1, 0.2, F, 'ladrillo', LAD);
  caja(2.26, 2.38, 3.9, 6.1, 0.1, F, 'metal', ACERO);
  caja(2.94, 3.06, 3.9, 6.1, 0.1, F, 'metal', ACERO);
  // brick at the right end
  caja(7.75, X1, 3.9, 6.1, 0.2, F, 'ladrillo', LAD);
  caja(7.7, 7.82, 3.9, 6.1, 0.1, F, 'metal', ACERO);
  caja(X1 - 0.12, X1, 3.9, 6.1, 0.1, F, 'metal', ACERO);
  // sill and lintel
  caja(X0, X1, 3.98, 4.16, 0.12, F, 'metal', ACERO);

  const bahia = (a, b, n) => {
    const w = (b - a) / n;
    ventana('frente', a, b, 5.58, 6.05, F, {vidrio: 0x30302f, marco: ACERO, grosor: 0.05, nx: n, ny: 1});
    ventana('frente', a, b, 4.16, 5.58, F, {vidrio: VID, marco: ACERO, grosor: 0.06, nx: n, ny: 3});
    for (let i = 0; i < n; i++) {
      const x0 = a + i * w + 0.05, x1 = a + (i + 1) * w - 0.05;
      // tilted open sashes
      cuad([x0, 5.55, 0.23], [x1, 5.55, 0.23], [x1, 5.2, -0.02], [x0, 5.2, -0.02], 'vidrio', 0xb9c5c9);
      cuad([x0, 5.23, 0.0], [x1, 5.23, 0.0], [x1, 5.19, -0.03], [x0, 5.19, -0.03], 'metal', ACERO);
      // plants behind the sill
      pano('frente', x0 + 0.06, x1 - 0.06, 4.24, 4.5, 0.27, 'liso', i % 2 ? 0x3d4a2d : 0x4a5535);
    }
  };
  bahia(0.32, 2.26, 3);
  bahia(3.06, 7.7, 7);

  // ---------- BBC block letters ----------
  caja(4.4, 6.6, 6.93, 6.98, 0.0, 0.05, 'metal', ACERO);
  caja(4.4, 6.6, 7.3, 7.35, 0.0, 0.05, 'metal', ACERO);
  const ly = 6.88, lh = 0.54, lw = 0.56, t = 0.12, za = -0.12, zb = 0.0;
  for (let i = 0; i < 3; i++) {
    const x = 4.6 + i * 0.64;
    caja(x, x + 0.16, ly, ly + lh, za, zb, 'liso', BLANCO);
    caja(x + 0.16, x + lw, ly, ly + t, za, zb, 'liso', BLANCO);
    caja(x + 0.16, x + lw, ly + lh - t, ly + lh, za, zb, 'liso', BLANCO);
    if (i < 2) {
      caja(x + 0.16, x + lw - 0.05, ly + 0.22, ly + 0.32, za, zb, 'liso', BLANCO);
      caja(x + lw - 0.15, x + lw, ly + t, ly + 0.22, za, zb, 'liso', BLANCO);
      caja(x + lw - 0.15, x + lw, ly + 0.32, ly + lh - t, za, zb, 'liso', BLANCO);
    } else {
      caja(x + lw - 0.15, x + lw, ly + t, ly + 0.18, za, zb, 'liso', BLANCO);
      caja(x + lw - 0.15, x + lw, ly + 0.36, ly + lh - t, za, zb, 'liso', BLANCO);
    }
  }
  caja(5.05, 6.1, 6.6, 6.8, -0.06, 0.03, 'liso', BLANCO);
  aviso('frente', 5.07, 6.08, 6.61, 6.79, -0.07, 'PUB', {fondo: 0xe6e4dc, tinta: 0x2a2623});

  // ---------- Ground floor ----------
  // left: brick plinth, dark glazing
  caja(X0, 2.8, 0, 0.95, 0.2, F, 'ladrillo', LADC);
  ventana('frente', 0.3, 2.7, 0.95, 2.75, F, {vidrio: 0x232a2b, marco: NEGRO, nx: 4, ny: 2});
  aviso('frente', 1.0, 1.5, 1.75, 2.45, 0.22, 'BBC', {fondo: 0xc85a35, tinta: 0x9fd0d8});
  // timber host counter beside the door
  caja(2.05, 2.75, 0, 1.15, -0.1, 0.2, 'liso', 0x6b452c);
  caja(2.0, 2.8, 1.15, 1.21, -0.15, 0.2, 'liso', 0x8a6040);
  // recessed entrance
  ventana('frente', 2.85, 4.65, 0.03, 2.7, 1.2, {vidrio: 0x1c2021, marco: NEGRO, grosor: 0.09, nx: 2, ny: 1});
  caja(2.8, 2.9, 0, 2.75, 0.18, F, 'metal', NEGRO);
  caja(4.6, 4.7, 0, 2.75, 0.18, F, 'metal', NEGRO);
  caja(3.68, 3.71, 0.95, 1.5, 1.06, 1.2, 'metal', 0xa8a9a6);
  // right: brick plinth, brick panel and glazing
  caja(4.7, X1, 0, 1.0, 0.2, F, 'ladrillo', LADC);
  caja(4.7, 5.15, 1.0, 2.75, 0.2, F, 'liso', NEGRO);
  aviso('frente', 4.78, 5.07, 1.95, 2.35, 0.19, 'BBC', {fondo: 0x191919, tinta: 0xe8e4da});
  ventana('frente', 5.15, 7.75, 1.0, 2.75, F, {vidrio: 0x232a2b, marco: NEGRO, nx: 4, ny: 2});
  aviso('frente', 5.95, 6.6, 1.45, 2.15, 0.22, 'BBC', {fondo: 0xc85a35, tinta: 0x9fd0d8});
  caja(7.75, 8.05, 1.0, 2.75, 0.2, F, 'ladrillo', LADC);
  ventana('frente', 8.05, 10.45, 1.0, 2.75, F, {vidrio: 0x232a2b, marco: NEGRO, nx: 4, ny: 2});
  aviso('frente', 9.2, 9.7, 1.6, 2.25, 0.22, 'BBC', {fondo: 0x2f6f8d, tinta: 0xf0b050});
  caja(X0, X1, 2.75, 2.92, 0.15, F, 'metal', NEGRO);

  // ---------- Terrace cover: translucent strip + brown awning ----------
  const zm = -0.35, zf = -1.42;
  cuad([X0, 4.0, 0.3], [X1, 4.0, 0.3], [X1, 3.72, zm], [X0, 3.72, zm], 'vidrio', 0xaab0ab);
  caja(X0, X1, 3.62, 3.72, zm - 0.05, zm + 0.05, 'metal', 0x8d8f8b);
  cuad([X0, 3.66, zm], [X1, 3.66, zm], [X1, 3.02, zf], [X0, 3.02, zf], 'liso', TOLDO);
  caja(X0, X1, 2.96, 3.03, zf - 0.05, zf + 0.03, 'metal', 0xd9d6cf);
  caja(X0, X1, 2.66, 2.96, zf - 0.02, zf + 0.01, 'liso', 0x3b2a27);
  aviso('frente', 0.5, 2.7, 2.69, 2.94, zf - 0.03, 'BBC CERVECERÍA', {fondo: 0x3b2a27, tinta: 0xf0ece2});
  aviso('frente', 7.6, 9.8, 2.69, 2.94, zf - 0.03, 'BBC CERVECERÍA', {fondo: 0x3b2a27, tinta: 0xf0ece2});
  for (let i = 0; i <= 8; i++) {
    const x = X0 + i * (X1 - X0 - 0.05) / 8;
    // rafters of the translucent strip
    cuad([x, 4.02, 0.3], [x + 0.05, 4.02, 0.3], [x + 0.05, 3.74, zm], [x, 3.74, zm], 'metal', 0x6d706e);
    if (i % 2 === 0) {
      // brackets and folding arms
      caja(x, x + 0.05, 3.56, 3.64, zm - 0.05, F, 'metal', ACERO);
      cuad([x, 3.62, zm], [x + 0.05, 3.62, zm], [x + 0.05, 2.98, zf], [x, 2.98, zf], 'metal', ACERO);
    }
  }
  // slim steel posts carrying the terrace cover
  for (const x of [X0, 7.8, X1 - 0.08]) caja(x, x + 0.08, 0, 3.64, zm - 0.04, zm + 0.04, 'metal', ACERO);

  // ---------- Rear and courtyard faces ----------
  rejilla(0.8, 7.4, 4.3, 6.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: ACERO, nx: 3, ny: 2});
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 0.9, 3.0, 1.0, 2.6, B, {vidrio: VID, marco: ACERO, nx: 3, ny: 1});
  ventana('fondo', 4.2, 6.2, 0.03, 2.6, B, {vidrio: VID, marco: ACERO, nx: 2, ny: 1});
  for (let f = 0; f < 2; f++) {
    const y = 1.1 + f * 3.3;
    for (let i = 0; i < 4; i++) {
      const z = 8.7 + i * 3.1;
      ventana('izq', z, z + 1.7, y, y + 1.5, W, {vidrio: VID, marco: ACERO, nx: 2, ny: 1});
    }
    ventana('fondo', 8.5, 10.0, y, y + 1.5, Z1, {vidrio: VID, marco: ACERO, nx: 2, ny: 1});
  }

  // ---------- Roof equipment ----------
  caja(6.8, 8.3, 8.7, 9.2, 4.6, 5.7, 'metal', 0x9a9c9a);
  caja(2.0, 3.1, 8.7, 9.15, 5.0, 5.9, 'metal', 0xa6a8a5);
  caja(3.9, 5.7, 8.7, 8.9, 3.0, 5.2, 'metal', ACERO);
  techo(4.0, 5.6, 3.1, 5.1, 8.92, 'vidrio', 0x7f9299);
  caja(8.8, 9.7, HW, HW + 0.7, 12.0, 13.2, 'metal', 0x9a9c9a);
}
