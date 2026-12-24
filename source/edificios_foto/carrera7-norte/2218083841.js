export const medidas = { ancho: 66.7, fondo: 3.1, alto: 31.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x95533c, BRICK2 = 0x8a4a35, BRICKW = 0xa04c34;
  const CONC = 0x9a9484, CONCL = 0xb3aea0, DARK = 0x35332f;
  const GL = 0x8fa3ad, GD = 0x37434a, GM = 0x56666a;
  const WHITE = 0xc9ccca, BRONZE = 0x5d4c3a;
  const X0 = 0.3, BAY = 7.1, N = 7, X1 = X0 + BAY * N;
  const ZB = 2.35;
  const Y0 = 4.2, YB = 23.8, YS = 25.3, YR = 26.6, YP = 27.0;

  // ---------- main block massing ----------
  caja(X0 + 0.2, X1 - 0.2, 0, 3.0, 0.6, ZB - 0.1, 'ladrillo', BRICK2);
  caja(X0 + 0.15, X1 - 0.15, 3.0, 4.0, 0.55, ZB - 0.05, 'concreto', CONCL);
  caja(X0 - 0.05, X1 + 0.05, 4.0, Y0, -0.06, ZB + 0.06, 'concreto', CONC);
  caja(X0, X1, Y0, YB, 0, ZB, 'ladrillo', BRICK);
  // recessed top storey
  caja(X0 + 0.3, X1 - 0.3, YB, YS, 0.35, ZB - 0.35, 'liso', DARK);
  // brick frieze, roof and parapet
  caja(X0 - 0.15, X1 + 0.15, YS, YR, -0.15, ZB + 0.12, 'ladrillo', BRICK);
  caja(X0 - 0.15, X1 + 0.15, YR, YP, -0.15, 0.08, 'ladrillo', BRICK);
  caja(X0 - 0.15, X1 + 0.15, YR, YP, ZB - 0.1, ZB + 0.12, 'ladrillo', BRICK);
  caja(X0 - 0.15, X0 + 0.08, YR, YP, 0.08, ZB - 0.1, 'ladrillo', BRICK);
  caja(X1 - 0.08, X1 + 0.15, YR, YP, 0.08, ZB - 0.1, 'ladrillo', BRICK);
  techo(X0 + 0.08, X1 - 0.08, 0.08, ZB - 0.1, YR + 0.02, 'concreto', 0x77736a);

  // ---------- concrete pilasters, full height ----------
  for (let i = 0; i <= N; i++) {
    const c = X0 + i * BAY;
    const a = i === 0 ? X0 : (i === N ? X1 - 0.38 : c - 0.29);
    const b = i === 0 ? X0 + 0.38 : (i === N ? X1 : c + 0.29);
    caja(a, b, Y0, YS, -0.14, 0.36, 'concreto', CONC);
    caja(a, b, Y0, YS, ZB - 0.36, ZB + 0.1, 'concreto', CONC);
    if (i > 0 && i < N) {
      pano('frente', c - 0.07, c + 0.07, Y0, YS, -0.15, 'liso', 0x4b473e);
      pano('fondo', c - 0.07, c + 0.07, Y0, YS, ZB + 0.11, 'liso', 0x4b473e);
    }
    // supports in the recessed ground floor
    caja(a, b, 0, 4.0, 0.3, 0.62, 'concreto', CONC);
  }

  // ---------- windows of the five brick storeys ----------
  const rows = [
    [GD, BRONZE, 0x766650],
    [GL, WHITE, 0xd8dad7],
    [GM, BRONZE, 0x7a6248],
    [GD, BRONZE, 0x7a6248],
    [GL, WHITE, 0xd8dad7]
  ];
  for (let i = 0; i < N; i++) {
    const c = X0 + (i + 0.5) * BAY;
    for (let f = 0; f < 5; f++) {
      const y = Y0 + 2.0 + f * 3.5, h = 1.7, r = rows[f];
      ventana('frente', c - 1.95, c + 1.95, y, y + h, 0, {vidrio: r[0], marco: r[1], grosor: 0.08, saliente: 0.06, nx: 2});
      caja(c - 0.17, c + 0.17, y + 0.06, y + h - 0.06, -0.075, 0, 'liso', r[2]);
      caja(c - 2.05, c + 2.05, y - 0.12, y, -0.09, 0, 'ladrillo', BRICK2);
      ventana('fondo', c - 1.95, c + 1.95, y, y + h, ZB, {vidrio: r[0], marco: r[1], grosor: 0.08, saliente: 0.06, nx: 2});
    }
    // recessed clerestory: two panes per bay
    for (let k = 0; k < 2; k++) {
      const a = k === 0 ? c - BAY / 2 + 0.38 : c + 0.16;
      const b = k === 0 ? c - 0.16 : c + BAY / 2 - 0.38;
      ventana('frente', a, b, YB + 0.05, YS - 0.03, 0.35, {vidrio: (i + k) % 3 === 0 ? 0x9aa7aa : 0x5d717d, marco: 0x6d685d, grosor: 0.07});
      ventana('fondo', a, b, YB + 0.05, YS - 0.03, ZB - 0.35, {vidrio: 0x5d717d, marco: 0x6d685d, grosor: 0.07});
    }
    caja(c - 0.16, c + 0.16, YB, YS, 0.1, 0.36, 'concreto', CONC);
    caja(c - 0.16, c + 0.16, YB, YS, ZB - 0.36, ZB - 0.1, 'concreto', CONC);

    // ground floor
    if (i === 3) {
      ventana('frente', c - 2.6, c + 2.6, 0.05, 2.75, 0.6, {vidrio: 0x4d5f66, marco: 0x8b8d88, nx: 4});
    } else {
      ventana('frente', c - 3.0, c - 0.2, 1.4, 2.8, 0.6, {vidrio: 0x53656b, marco: 0x8b8d88, nx: 3});
      ventana('frente', c + 0.2, c + 3.0, 1.4, 2.8, 0.6, {vidrio: 0x53656b, marco: 0x8b8d88, nx: 3});
    }
    ventana('fondo', c - 2.6, c + 2.6, 1.4, 2.8, ZB - 0.1, {vidrio: 0x53656b, marco: 0x8b8d88, nx: 4});
    // long dark vents in the concrete band
    pano('frente', c - 2.8, c + 2.8, 3.5, 3.8, 0.54, 'vidrio', 0x3a4448);
  }

  // clerestory on the blind brick side walls
  ventana('izq', 0.42, ZB - 0.42, YB + 0.05, YS - 0.03, X0 + 0.3, {vidrio: 0x5d717d, marco: 0x6d685d, nx: 2});
  ventana('der', 0.42, ZB - 0.42, YB + 0.05, YS - 0.03, X1 - 0.3, {vidrio: 0x5d717d, marco: 0x6d685d, nx: 2});

  // ---------- lettering on the frieze ----------
  const letras = {fondo: BRICK, tinta: 0x263f78};
  aviso('frente', 14.7, 21.6, 25.55, 26.8, -0.17, 'Hospital', letras);
  aviso('frente', 23.4, 28.5, 25.55, 26.8, -0.17, 'Simon', letras);
  aviso('frente', 30.4, 36.5, 25.55, 26.8, -0.17, 'Bolivar', letras);

  // ---------- rooftop plant room with vertical louvres ----------
  const PT = 28.9;
  caja(14.3, 18.0, YR, PT, 1.0, 2.2, 'ladrillo', BRICK);
  caja(30.6, 32.3, YR, PT, 1.0, 2.2, 'ladrillo', BRICK);
  caja(18.0, 30.6, YR, PT - 0.25, 1.35, 2.2, 'liso', 0x3b3d39);
  for (let i = 0; i < 36; i++) {
    const x = 18.08 + i * 0.35;
    caja(x, x + 0.12, YR, PT - 0.05, 1.08, 1.36, 'concreto', 0x716f64);
  }
  // antenna
  caja(17.4, 17.48, PT, 31.6, 1.5, 1.58, 'metal', 0x77797a);
  caja(17.1, 17.78, 30.7, 30.76, 1.51, 1.57, 'metal', 0x77797a);
  caja(17.2, 17.68, 31.1, 31.16, 1.51, 1.57, 'metal', 0x77797a);

  // ---------- low canopies in front of the ground floor ----------
  caja(14.5, 43, 2.95, 3.25, -1.4, 0.6, 'concreto', 0x8d887b);
  for (let i = 0; i < 6; i++) {
    const x = 15 + i * 5.45;
    caja(x, x + 0.3, 0, 2.95, -1.25, -0.95, 'concreto', 0x817c70);
  }
  inclinado(1, 14.5, 2.95, -1.4, 3.6, 0.55, 'metal', 0xb9bdbd);
  caja(1, 14.5, 2.75, 2.95, -1.4, -1.25, 'metal', 0x8f9392);
  for (let i = 0; i < 4; i++) {
    const x = 1.1 + i * 4.35;
    caja(x, x + 0.15, 0, 2.8, -1.39, -1.25, 'metal', 0x6d7071);
    cuad([x, 2.75, -1.3], [x, 2.95, -1.3], [x, 3.58, 0.55], [x, 3.38, 0.55], 'metal', 0x8f9392);
  }

  // ---------- set-back stair/balcony stack on the right ----------
  const S1 = X1 + 2.1;
  caja(X1 - 0.2, S1 - 0.25, 0, 20.9, 1.15, 2.4, 'liso', 0x45423c);
  caja(X1 - 0.1, S1, 0, 4.4, 0.95, 2.6, 'concreto', CONC);
  for (let f = 0; f < 5; f++) {
    const y = 5.9 + f * 3.5;
    caja(X1 - 0.1, S1, y - 0.1, y + 1.6, 0.95, 2.6, 'ladrillo', BRICK);
    const w0 = f === 0 ? 4.45 : y - 2.0;
    ventana('frente', X1 + 0.12, S1 - 0.3, w0, y - 0.15, 1.15, {vidrio: 0x3f4b50, marco: 0x6d685d, nx: 2});
    ventana('der', 1.25, 2.3, w0, y - 0.15, S1 - 0.25, {vidrio: 0x3f4b50, marco: 0x6d685d});
  }
  techo(X1 + 0.16, S1, 0.95, 2.6, 21.52, 'concreto', 0x77736a);

  // ---------- low brick wing on the right ----------
  const W0 = S1 - 0.05, W1 = 66.4;
  caja(W0, W1, 0, 4.5, 0.6, 2.8, 'ladrillo', BRICKW);
  caja(W0, W1 + 0.1, 4.5, 4.75, 0.5, 2.88, 'concreto', 0x8f6a58);
  techo(W0, W1, 0.6, 2.8, 4.77, 'liso', 0x9b5a45);
  rejilla(W0 + 0.4, W1 - 0.3, 2.95, 4.05, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.6, {vidrio: 0x46545a, marco: 0xa7a59c, nx: 2});
    ventana('fondo', a0, a1, y0, y1, 2.8, {vidrio: 0x46545a, marco: 0xa7a59c, nx: 2});
  }, {margenX: 0.3, margenY: 0.05});
  // light sheet-metal awning along the wing
  inclinado(W0 + 0.2, W1, 2.3, -0.7, 2.75, 0.6, 'metal', 0xb4b6b3);
  caja(W0 + 0.2, W1, 2.15, 2.3, -0.7, -0.58, 'metal', 0x8f9392);
  for (let i = 0; i < 4; i++) {
    const x = W0 + 0.3 + i * 4.55;
    caja(x, x + 0.14, 0, 2.2, -0.69, -0.57, 'metal', 0x6d7071);
  }
  rejilla(W0 + 0.4, W1 - 0.3, 0.05, 2.15, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, i === 1 ? y0 : 0.9, y1, 0.6, {vidrio: 0x46545a, marco: 0x8b8d88, nx: 3});
  }, {margenX: 0.35, margenY: 0});
}
