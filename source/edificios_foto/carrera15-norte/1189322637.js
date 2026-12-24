export const medidas = { ancho: 23.6, fondo: 14.8, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 23.6, H = 7.5, ZB = 14.7;
  const blanco = 0xe9eaeb, lateral = 0xd3d4d3, gris = 0xa9acae;
  const negro = 0x17181b, marco = 0x2a2d31, vidrio = 0x4a5a64;

  // Main volume, set behind the front skin
  caja(0, W, 0, 6.9, 0.6, ZB, 'liso', lateral);

  // White front skin with two recessed shopfront openings
  const top = 2.85;
  const L0 = 1.0, L1 = 8.6, R0 = 11.8, R1 = 19.4;
  caja(0, W, top, H, 0, 0.6, 'liso', blanco);
  caja(0, L0, 0, top, 0, 0.6, 'liso', blanco);
  caja(L1, R0, 0, top, 0, 0.6, 'liso', blanco);
  caja(R1, W, 0, top, 0, 0.6, 'liso', blanco);

  // Parapets on the sides and back
  caja(0, 0.25, 6.9, H, 0.6, ZB, 'liso', lateral);
  caja(W - 0.25, W, 6.9, H, 0.6, ZB, 'liso', lateral);
  caja(0.25, W - 0.25, 6.9, H, ZB - 0.25, ZB, 'liso', lateral);

  // Thin metal coping along the front edge
  caja(0, W, 7.4, H, -0.05, 0, 'metal', gris);

  // Low metal roof behind the parapets, with skylights
  techo(0.25, W - 0.25, 0.6, ZB - 0.25, 6.91, 'metal', 0x92979a);
  inclinado(0.25, W - 0.25, 6.93, 0.6, 7.25, 7.5, 'metal', 0x9da2a5);
  inclinado(0.25, W - 0.25, 7.25, 7.5, 6.93, ZB - 0.25, 'metal', 0x9da2a5);
  for (let i = 0; i < 4; i++) {
    const x = 3 + i * 5.2;
    caja(x, x + 1.6, 6.9, 7.38, 4.2, 6.4, 'metal', 0xc4cacc);
    techo(x + 0.1, x + 1.5, 4.3, 6.3, 7.4, 'vidrio', 0x9db0b8);
  }

  // Left shopfront: dark plinth and four large panes
  caja(L0, L1, 0, 0.22, 0.4, 0.6, 'liso', 0x3a3c3f);
  rejilla(L0, L1, 0.22, top, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.59, {vidrio, marco, grosor: 0.06, saliente: 0.08});
  }, {margenX: 0, margenY: 0});

  // Right shopfront: display panes with a double glass entrance
  const D0 = 14.6, D1 = 16.6;
  caja(R0, D0, 0, 0.22, 0.4, 0.6, 'liso', 0x3a3c3f);
  caja(D1, R1, 0, 0.22, 0.4, 0.6, 'liso', 0x3a3c3f);
  ventana('frente', R0, D0, 0.22, top, 0.59, {vidrio, marco, nx: 2, ny: 1, saliente: 0.08});
  ventana('frente', D1, R1, 0.22, top, 0.59, {vidrio, marco, nx: 2, ny: 1, saliente: 0.08});
  ventana('frente', D0, D1, 0.03, 2.3, 0.59, {vidrio: 0x3d4c55, marco, nx: 2, ny: 1, grosor: 0.09, saliente: 0.1});
  ventana('frente', D0, D1, 2.3, top, 0.59, {vidrio, marco, saliente: 0.08});
  caja(15.44, 15.48, 0.9, 1.5, 0.42, 0.6, 'metal', 0xc9ccce);
  caja(15.72, 15.76, 0.9, 1.5, 0.42, 0.6, 'metal', 0xc9ccce);
  caja(D0, D1, 0, 0.04, 0.05, 0.6, 'concreto', 0x8c8c88);

  // Slim dark trim over the openings
  caja(L0, L1, top - 0.06, top + 0.06, -0.04, 0.05, 'metal', marco);
  caja(R0, R1, top - 0.06, top + 0.06, -0.04, 0.05, 'metal', marco);

  // Main black sign box with its three brands
  const S0 = 6.2, S1 = 17.4, SY0 = 3.4, SY1 = 5.15;
  caja(S0, S1, SY0, SY1, -0.2, 0, 'liso', negro);
  aviso('frente', S0 + 0.25, 9.5, 3.75, 4.8, -0.215, 'FXRO', {fondo: negro, tinta: 0xf2f2f2});
  aviso('frente', 9.7, 13.5, 3.55, 5.0, -0.215, 'Spring', {fondo: negro, tinta: 0xe0282e});
  aviso('frente', 13.8, S1 - 0.2, 4.35, 4.95, -0.215, 'SET', {fondo: negro, tinta: 0xf2f2f2});
  aviso('frente', 13.8, S1 - 0.2, 3.6, 4.3, -0.215, 'TEMPUR', {fondo: negro, tinta: 0xf2f2f2});

  // Tall black vertical panel at the left end
  caja(0.25, 1.35, 3.7, 7.25, -0.25, 0, 'liso', negro);
  pano('frente', 0.72, 0.88, 4.2, 6.75, -0.265, 'liso', 0xb9bbbd);

  // Fine facade joints
  for (const x of [5.9, 11.8, 17.7]) {
    pano('frente', x - 0.015, x + 0.015, 5.15, 7.4, -0.01, 'liso', 0xcfd1d2);
  }

  // Base strip on the white piers
  caja(0, L0, 0, 0.18, -0.03, 0, 'concreto', 0x8f9192);
  caja(L1, R0, 0, 0.18, -0.03, 0, 'concreto', 0x8f9192);
  caja(R1, W, 0, 0.18, -0.03, 0, 'concreto', 0x8f9192);

  // Back: high windows and a service door (inferred)
  rejilla(1.5, 17.5, 3.9, 5.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio, marco, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0});
  caja(19, 21.4, 0, 2.5, ZB, ZB + 0.06, 'metal', 0x6c7175);
  pano('fondo', 20.18, 20.22, 0.05, 2.45, ZB + 0.07, 'metal', 0x3a3d40);
}
