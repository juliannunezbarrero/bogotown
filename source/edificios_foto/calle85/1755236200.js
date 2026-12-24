export const medidas = { ancho: 22.2, fondo: 33.4, alto: 12.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd6d1bd, MURO2 = 0xcbc6b2, LOSA = 0xc2bdaa, JUNTA = 0xb3ae9b;
  const MARCO = 0x3b342e, GRIS = 0x8d8c86, OSCURO = 0x2a2927;
  const L = 3.85, R = 22.0, W = R - L;
  const X = f => L + W * f;
  const PB = 2.7, P4 = 9.0, TECHO = 10.9;

  // ---------- Main volumes ----------
  caja(L, R, PB, P4, 0, 8.8, 'liso', MURO);
  caja(L + 0.08, R - 0.08, P4, TECHO, 0.15, 8.8, 'liso', MURO);
  // projecting ledge below the top floor
  caja(L - 0.04, R + 0.04, P4 - 0.1, P4, -0.07, 8.8, 'liso', MURO2);
  // projecting roof slab
  caja(3.6, 22.2, TECHO, 11.3, -0.45, 8.85, 'concreto', LOSA);
  cuad([3.6, TECHO, -0.45], [22.2, TECHO, -0.45], [22.2, TECHO, 0.16], [3.6, TECHO, 0.16], 'liso', MURO2);
  techo(3.8, 22.0, -0.25, 8.65, 11.31, 'concreto', 0x9b988e);

  // middle volume
  caja(4.05, 19.45, 0, 10.4, 8.8, 25.6, 'liso', MURO2);
  techo(4.25, 19.25, 9, 25.4, 10.41, 'concreto', 0x96938a);
  caja(4.05, 4.25, 10.4, 10.8, 8.8, 25.6, 'liso', MURO2);
  caja(19.25, 19.45, 10.4, 10.8, 8.8, 25.6, 'liso', MURO2);
  caja(4.25, 19.25, 10.4, 10.8, 25.4, 25.6, 'liso', MURO2);

  // rear volume
  caja(0.1, 21.9, 0, 5.8, 25.6, 32.7, 'liso', MURO2);
  techo(0.3, 21.7, 25.8, 32.5, 5.81, 'concreto', 0x96938a);
  caja(0.1, 21.9, 5.8, 6.15, 32.5, 32.7, 'liso', MURO2);
  caja(0.1, 0.3, 5.8, 6.15, 25.6, 32.5, 'liso', MURO2);
  caja(21.7, 21.9, 5.8, 6.15, 25.6, 32.5, 'liso', MURO2);

  // ---------- Ground floor: recessed core, columns, passage ----------
  const G = 1.0;
  caja(L, 18.45, 0, PB, G, 8.8, 'liso', MURO2);
  caja(18.45, 21.4, 0, PB, 7, 8.8, 'liso', 0x77736a);
  caja(21.4, R, 0, PB, 0.35, 8.8, 'liso', MURO);
  caja(L, 4.5, 0, PB, 0.35, G, 'liso', MURO);
  caja(9.4, 9.95, 0, PB, 0.45, G, 'liso', MURO);
  caja(12.38, 12.72, 0, PB, 0.45, G, 'liso', MURO);
  caja(17.15, 17.5, 0, PB, 0.45, G, 'liso', MURO);
  // soffits
  cuad([L, 2.69, 0], [R, 2.69, 0], [R, 2.69, G], [L, 2.69, G], 'liso', 0xb5b09f);
  cuad([18.45, 2.69, G], [21.4, 2.69, G], [21.4, 2.69, 7], [18.45, 2.69, 7], 'liso', 0x8d897c);
  // low plinth
  caja(4.5, 9.4, 0, 0.1, 0.9, G, 'concreto', GRIS);
  caja(12.72, 17.15, 0, 0.1, 0.9, G, 'concreto', GRIS);

  // left shop
  const vShop = 0x3c4547;
  ventana('frente', 4.5, 6.5, 0.1, 2.62, G, {vidrio: vShop, marco: 0x55534e, grosor: 0.05, nx: 2});
  ventana('frente', 6.5, 7.8, 0.02, 2.62, G, {vidrio: 0x272a2b, marco: 0x55534e, grosor: 0.05, nx: 2});
  ventana('frente', 7.8, 9.4, 0.1, 2.62, G, {vidrio: vShop, marco: 0x55534e, grosor: 0.05, nx: 2});
  pano('frente', 4.75, 5.55, 1.65, 2.3, G - 0.05, 'liso', 0x3f5a48);
  // brick planters
  const jardin = (a, b, n) => {
    const w = (b - a) / n;
    for (let i = 0; i < n; i++)
      caja(a + i * w + 0.01, a + (i + 1) * w - 0.01, 0, 0.3, 0.5, 0.92, 'ladrillo', 0xa3583f);
    caja(a, b, 0.28, 0.34, 0.54, 0.9, 'liso', 0x5a4634);
    for (let i = 0; i < 3; i++) {
      const c = a + (b - a) * (0.18 + 0.32 * i);
      caja(c - 0.13, c + 0.13, 0.32, 0.5 + 0.07 * (i % 2), 0.6, 0.84, 'liso', 0x5f8038);
      caja(c - 0.06, c + 0.07, 0.48, 0.66 + 0.05 * (i % 2), 0.66, 0.78, 'liso', 0x79984a);
    }
  };
  jardin(4.1, 5.8, 5);
  jardin(7.85, 9.35, 4);

  // central glass entrance
  ventana('frente', 9.95, 12.38, 2.15, 2.65, G, {vidrio: 0x59645f, marco: 0x8b8d8a, grosor: 0.05, nx: 2});
  ventana('frente', 9.95, 10.75, 0.03, 2.15, G, {vidrio: 0x66716d, marco: 0x8b8d8a, grosor: 0.04});
  ventana('frente', 10.75, 11.6, 0.03, 2.15, G, {vidrio: 0x5b6663, marco: 0x8b8d8a, grosor: 0.04});
  ventana('frente', 11.6, 12.38, 0.03, 2.15, G, {vidrio: 0x66716d, marco: 0x8b8d8a, grosor: 0.04});
  pano('frente', 10.0, 12.33, 1.0, 1.1, G - 0.05, 'liso', 0xa9b0ad);
  caja(11.48, 11.53, 0.7, 1.5, 0.88, G, 'metal', 0xd2d4d4);
  caja(12.48, 12.62, 1.35, 1.65, 0.41, 0.46, 'metal', 0x54565a);

  // stationery shop
  const MAD = 0x4a3728;
  ventana('frente', 12.72, 13.75, 0.1, 2.33, G, {vidrio: 0x4d4a42, marco: MAD, grosor: 0.08, ny: 4});
  ventana('frente', 13.75, 14.95, 0.1, 2.33, G, {vidrio: 0x3b3d3b, marco: MAD, grosor: 0.08, ny: 2});
  ventana('frente', 14.95, 15.95, 0.02, 2.33, G, {vidrio: 0x1f1d1b, marco: MAD, grosor: 0.08});
  ventana('frente', 15.95, 17.15, 0.1, 2.33, G, {vidrio: 0x4d4a42, marco: MAD, grosor: 0.08, ny: 4});
  const papel = [0xe8e6dc, 0xf0efe8, 0xdfe5e8, 0xece4e0];
  for (let i = 0; i < 4; i++) {
    const a = 12.86 + (i % 2) * 0.42, y = i < 2 ? 0.75 : 1.29;
    pano('frente', a, a + 0.32, y, y + 0.36, G - 0.055, 'liso', papel[i]);
  }
  const rot = {fondo: 0xc3c8b8, tinta: 0x26372e};
  const letrero = (a, b, t) => {
    caja(a, b, 2.34, 2.66, 0.86, G, 'liso', 0x8d9285);
    aviso('frente', a + 0.02, b - 0.02, 2.36, 2.64, 0.85, t, rot);
  };
  letrero(12.74, 13.72, 'Papelería');
  letrero(13.76, 15.93, 'Ediciones El Grillo');
  letrero(15.97, 17.13, 'Impresiones');
  letrero(17.52, 18.45, 'Fotocopias');
  // photocopy unit
  ventana('frente', 17.5, 18.0, 0.05, 2.33, G, {vidrio: 0x2c4a3a, marco: MAD, grosor: 0.06, ny: 6});
  pano('frente', 18.0, 18.45, 0.02, 2.33, G - 0.02, 'liso', 0x7a5d40);
  caja(18.4, 18.5, 0, PB, 0.9, G + 0.05, 'metal', 0x4a453e);

  // white driveway gate
  const BL = 0xe9e9e4;
  caja(18.5, 21.4, 0.06, 0.13, 1.0, 1.06, 'metal', BL);
  caja(18.5, 21.4, 2.38, 2.45, 1.0, 1.06, 'metal', BL);
  caja(18.5, 21.4, 1.2, 1.25, 1.0, 1.06, 'metal', BL);
  for (let i = 0; i <= 20; i++) {
    const a = 18.5 + i * 0.143;
    caja(a, a + 0.04, 0, 2.42, 1.01, 1.05, 'metal', BL);
  }
  aviso('frente', 19.35, 19.65, 1.45, 1.85, 0.99, 'P', {fondo: 0xf2f2ee, tinta: 0xb52a2a});

  // ---------- Facade: joints and windows ----------
  caja(X(0.216), X(0.216) + 0.03, PB, P4 - 0.1, -0.012, 0.01, 'liso', JUNTA);
  caja(X(0.735), X(0.735) + 0.03, PB, P4 - 0.1, -0.012, 0.01, 'liso', JUNTA);
  caja(L, R, PB, PB + 0.05, -0.02, 0.01, 'liso', MURO2);

  const vent = (a0, a1, y0, y1, p, vidrio, cortes, g) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio, marco: MARCO, grosor: g || 0.08, saliente: 0.07});
    for (const f of cortes) {
      const c = a0 + (a1 - a0) * f;
      caja(c - 0.035, c + 0.035, y0 + 0.04, y1 - 0.04, p - 0.06, p + 0.01, 'metal', MARCO);
    }
  };
  const alfeizar = (a0, a1, y) => caja(a0 - 0.08, a1 + 0.08, y - 0.08, y, -0.12, 0.01, 'liso', 0xded9c7);

  // small side windows
  const chicas = [
    [0.065, 0.165, 3.7, 5.2, 0xa9b3b8], [0.793, 0.93, 3.75, 5.35, 0x3d474d],
    [0.062, 0.164, 6.75, 8.2, 0x949b9b], [0.789, 0.917, 6.75, 8.25, 0x6b7a84]
  ];
  for (const [f0, f1, y0, y1, v] of chicas) {
    vent(X(f0), X(f1), y0, y1, 0, v, [0.14], 0.09);
    alfeizar(X(f0), X(f1), y0);
  }
  // pale plaque between the left windows
  caja(X(0.092), X(0.136), 5.72, 6.2, -0.04, 0.01, 'liso', 0xeeeeea);

  // large central windows
  const A0 = X(0.227), A1 = X(0.46), B0 = X(0.47), B1 = X(0.724);
  vent(A0, A1, 3.35, 5.55, 0, 0x3a3d3d, [0.06, 0.37, 0.87], 0.1);
  vent(B0, B1, 3.35, 5.55, 0, 0xa39a86, [0.12, 0.8], 0.1);
  vent(A0, A1, 6.2, 8.3, 0, 0xb4c0c8, [0.05, 0.36, 0.66, 0.94], 0.1);
  vent(B0, B1, 6.2, 8.3, 0, 0x4d5a63, [0.2, 0.54], 0.1);
  for (const [a, b] of [[A0, A1], [B0, B1]]) {
    alfeizar(a, b, 3.35);
    alfeizar(a, b, 6.2);
  }
  // blind panels in the third-storey window
  caja(A0 + 1.55, A1 - 0.3, 7.23, 7.26, -0.045, 0.01, 'metal', 0x77808a);
  pano('frente', A1 - 0.24, A1 - 0.12, 6.4, 8.1, -0.05, 'liso', 0x3f62ad);

  // window graphics
  aviso('frente', A0 + 0.95, A0 + 2.15, 4.85, 5.35, -0.075, 'AMORETTA', {fondo: 0xd8d6cc, tinta: 0x6b6250});
  const reb = 'REBAJAS';
  for (let i = 0; i < 7; i++) {
    const y = 5.12 - i * 0.19;
    aviso('frente', A1 - 0.44, A1 - 0.2, y - 0.19, y, -0.065, reb[i], {fondo: 0xf3f2ee, tinta: 0x1d1d1d});
  }
  aviso('frente', A1 - 0.95, A1 - 0.13, 3.47, 3.64, -0.065, 'ENTRADA', {fondo: 0x2c2c2c, tinta: 0xffffff});
  aviso('frente', A0 + 0.32, A0 + 1.2, 3.55, 3.75, -0.05, '@amorettashop', {fondo: 0x4a4744, tinta: 0xffffff});
  aviso('frente', B0 + 0.12, B1 - 0.12, 5.08, 5.44, -0.065, 'SARA PEREZ', {fondo: 0x7b3442, tinta: 0xe8cfc8});
  aviso('frente', B0 + 1.65, B0 + 2.3, 4.15, 4.95, -0.05, 'S', {fondo: 0xb3aa98, tinta: 0xf3f0fa});
  aviso('frente', B0 + 0.75, B1 - 0.15, 3.46, 3.6, -0.065, '@saraperezdesign   www.saraperez.co', {fondo: 0x8a7f74, tinta: 0xffffff});
  aviso('frente', B0 + 0.14, B0 + 0.84, 6.75, 7.75, -0.05, 'D', {fondo: 0x66727a, tinta: 0x15181b});
  aviso('frente', B0 + 3.3, B1 - 0.14, 7.42, 7.68, -0.05, 'ALQUILER', {fondo: 0x3b4854, tinta: 0xffffff});
  aviso('frente', B0 + 3.3, B1 - 0.14, 7.14, 7.4, -0.05, 'SMOKING', {fondo: 0x3b4854, tinta: 0xffffff});
  aviso('frente', B0 + 3.3, B1 - 0.14, 6.42, 6.62, -0.05, '210 9036', {fondo: 0x3b4854, tinta: 0xffffff});
  const s0 = X(0.789) + 0.5;
  aviso('frente', s0, s0 + 1.1, 7.35, 7.68, -0.05, 'ARRIENDA', {fondo: 0xf4f2ee, tinta: 0xc9302c});
  aviso('frente', s0, s0 + 1.1, 7.02, 7.35, -0.05, '310 586 3113', {fondo: 0xf4f2ee, tinta: 0x2b3f7d});

  // building number
  aviso('frente', 10.6, 11.4, 2.86, 3.16, -0.03, '12-10', {fondo: MURO, tinta: 0x222222});

  // top floor: almost continuous glazing
  const Z4 = 0.15, y40 = 9.06, y41 = 10.82;
  const C = [[0.012, 0.214], [0.228, 0.465], [0.474, 0.717], [0.73, 0.982]].map(c => [X(c[0]), X(c[1])]);
  vent(C[0][0], C[0][1], y40, y41, Z4, 0x9fb4c0, [0.87], 0.08);
  vent(C[1][0], C[1][1], y40, y41, Z4, 0xa3b7c2, [0.1, 0.43, 0.53], 0.08);
  vent(C[2][0], C[2][1], y40, y41, Z4, 0x7f8f9a, [0.48], 0.08);
  vent(C[3][0], C[3][1], y40, y41, Z4, 0x60788f, [], 0.08);
  // frosted strip along the lower glass
  pano('frente', C[0][0] + 0.1, C[0][0] + 3.1, 9.15, 9.4, Z4 - 0.04, 'liso', 0x8ea4b1);
  pano('frente', C[1][0] + 2.4, C[1][1] - 0.1, 9.15, 9.35, Z4 - 0.04, 'liso', 0x8ea4b1);
  // open casement
  const hx = C[1][0] + (C[1][1] - C[1][0]) * 0.53;
  cuad([hx, 9.2, Z4 - 0.03], [hx - 0.25, 9.2, -0.32], [hx - 0.25, 10.7, -0.32], [hx, 10.7, Z4 - 0.03], 'vidrio', 0x65747d);
  cuad([hx, 9.12, Z4 - 0.03], [hx - 0.25, 9.12, -0.32], [hx - 0.25, 9.2, -0.32], [hx, 9.2, Z4 - 0.03], 'metal', MARCO);
  cuad([hx, 10.7, Z4 - 0.03], [hx - 0.25, 10.7, -0.32], [hx - 0.25, 10.78, -0.32], [hx, 10.78, Z4 - 0.03], 'metal', MARCO);
  // dental clinic lettering
  const azul = {fondo: 0xa3b7c2, tinta: 0x2c4788};
  aviso('frente', C[0][0] + 1.5, C[0][0] + 2.1, 10.15, 10.6, Z4 - 0.05, 'ORAL', azul);
  aviso('frente', C[0][0] + 0.25, C[0][0] + 1.5, 9.45, 9.6, Z4 - 0.05, 'REHABILITACION ORAL', azul);
  aviso('frente', C[0][0] + 2.3, C[0][0] + 3.0, 9.45, 9.6, Z4 - 0.05, 'PERIODONCIA', azul);
  aviso('frente', C[1][0] + 0.6, C[1][0] + 1.65, 9.5, 9.65, Z4 - 0.05, 'CIRUGIA MAXILO', azul);
  aviso('frente', C[1][0] + 2.95, C[1][0] + 3.55, 10.15, 10.6, Z4 - 0.05, 'ORAL', azul);
  aviso('frente', C[1][0] + 2.7, C[1][0] + 4.05, 9.5, 9.66, Z4 - 0.05, 'ODONTOLOGIA PEDIATRICA', azul);
  aviso('frente', C[2][0] + 0.45, C[2][0] + 1.45, 9.95, 10.2, Z4 - 0.05, 'ARRIENDA', {fondo: 0xf4f2ee, tinta: 0xc9302c});
  aviso('frente', C[2][0] + 0.45, C[2][0] + 1.45, 9.75, 9.95, Z4 - 0.05, '317 501 5957', {fondo: 0xf4f2ee, tinta: 0x2b3f7d});
  // vertical blinds seen in the right-hand glazing
  for (let i = 1; i < 14; i++) {
    const a = C[3][0] + 0.08 + i * 0.31;
    pano('frente', a, a + 0.025, 9.15, 10.74, Z4 - 0.035, 'liso', 0x8397a8);
  }

  // ---------- Sides (right front section is a blank party wall) ----------
  const opt = {vidrio: 0x7d8b92, marco: MARCO, nx: 2};
  for (const y of [3.75, 6.75, 9.3]) {
    ventana('izq', 3.6, 5.2, y, y + 1.3, y > 9 ? L + 0.08 : L, opt);
    for (let i = 0; i < 4; i++) {
      const z = 10.2 + i * 3.8;
      const h = y > 9 ? 0.9 : 1.3;
      ventana('izq', z, z + 1.8, y, y + h, 4.05, opt);
      ventana('der', z, z + 1.8, y, y + h, 19.45, opt);
    }
  }
  for (let i = 0; i < 4; i++) {
    const z = 10.2 + i * 3.8;
    ventana('izq', z, z + 1.8, 1.0, 2.2, 4.05, opt);
  }
  caja(R - 0.01, R + 0.02, 5.85, 5.89, 0.05, 8.75, 'liso', JUNTA);

  // ---------- Rear ----------
  rejilla(5, 18.5, 6.3, 10.2, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 25.6, opt);
  }, {margenX: 0.7, margenY: 0.35});
  rejilla(0.8, 21.2, 3.1, 5.6, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 32.7, opt);
  }, {margenX: 0.7, margenY: 0.5});
  rejilla(0.8, 21.2, 0.3, 2.8, 6, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) {
      pano('fondo', a0, a0 + 1.1, 0, 2.2, 32.72, 'metal', 0x5b5a55);
    } else {
      ventana('fondo', a0, a1, y0, y1, 32.7, opt);
    }
  }, {margenX: 0.7, margenY: 0.5});
  ventana('frente', 1.0, 3.0, 3.7, 5.0, 25.6, opt);
  pano('frente', 0.9, 3.3, 0, 2.4, 25.58, 'metal', 0x77766f);

  // ---------- Roof elements ----------
  caja(7.5, 10.3, 10.4, 12.3, 13, 16.5, 'liso', MURO2);
  caja(7.4, 10.4, 12.3, 12.42, 12.9, 16.6, 'concreto', LOSA);
  pano('der', 14, 14.9, 10.42, 12.2, 10.32, 'metal', 0x65645f);
  caja(13, 16, 10.4, 10.7, 15, 19, 'concreto', LOSA);
  techo(13.15, 15.85, 15.15, 18.85, 10.72, 'vidrio', 0x8fa4ad);
  // television antenna
  caja(18.98, 19.02, 11.3, 12.5, 2.48, 2.52, 'metal', OSCURO);
  caja(18.5, 19.5, 12.2, 12.23, 2.48, 2.52, 'metal', OSCURO);
  caja(18.65, 19.35, 11.95, 11.98, 2.48, 2.52, 'metal', OSCURO);
  for (let i = 0; i < 5; i++) {
    const a = 18.54 + i * 0.22;
    caja(a, a + 0.02, 12.2, 12.22, 2.25, 2.75, 'metal', OSCURO);
  }
}
