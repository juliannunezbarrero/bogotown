export const medidas = { ancho: 30.1, fondo: 19.1, alto: 24.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 30.1, ZB = 19.0;
  const GRIS = 0xb4b6b9, GRIS2 = 0x9c9fa3, JUNTA = 0x55585c, CREMA = 0xc8c3b4;
  const NEGRO = 0x1d1d20, PERFIL = 0x2c2f34, ALERO = 0x98958a, ANTE = 0x2f2b2e;
  const VID = [0x8799a6, 0x75878f, 0x93a5b1, 0x687a88, 0x7f919e];
  const X0 = 1.4, X1 = 28.7, B = 1.68, H = 3.0, L0 = 6.3;
  const RX0 = 8.4, RX1 = X0 + 7 * B; // central recess
  const YB0 = 3.3, YB1 = 4.7, YC0 = 21.9, YC1 = 23.1;
  const ZP = -0.25, ZG = 0.7, ZL = 2.2;

  // vertical grid: 15 regular bays + 2 narrow ones
  const xs = [];
  for (let i = 0; i <= 15; i++) xs.push(X0 + i * B);
  xs.push(X0 + 15 * B + 1.05);
  xs.push(X1);

  // ---------- massing ----------
  caja(0.05, 30.05, 6.3, 22.2, 0, ZB, 'liso', CREMA);
  caja(0.05, RX0, YB0, 6.3, 0, ZB, 'liso', CREMA);
  caja(RX0, RX1, YB0, 6.3, 1.6, ZB, 'liso', GRIS2);
  caja(RX1, 30.05, YB0, 6.3, 0, ZB, 'liso', CREMA);
  caja(0.05, 5.5, 0, YB0, 5, ZB, 'liso', CREMA);
  caja(0.05, 0.35, 0, YB0, ZG, 5, 'liso', CREMA);
  caja(5.5, RX0, 0, YB0, ZG, ZB, 'liso', GRIS2);
  caja(RX0, RX1, 0, YB0, ZL, ZB, 'liso', GRIS2);
  caja(RX1, 30.05, 0, YB0, ZG, ZB, 'liso', GRIS2);

  // soffits
  const sof = (a, b, y, z0, z1, c) => cuad([a, y, z0], [b, y, z0], [b, y, z1], [a, y, z1], 'liso', c);
  sof(0, 5.5, YB0, ZP, 5, 0x77797b);
  sof(5.5, RX0, YB0, ZP, ZG, 0x6b6d70);
  sof(RX0, RX1, YB0, 1.3, ZL, 0x3a3a3d);
  sof(RX1, W, YB0, ZP, ZG, 0x6b6d70);
  sof(RX0, RX1, 6.29, 0, 1.6, 0x3a3634);

  // ---------- grey panelled frame ----------
  caja(0, X0, YB1, YC1, ZP, 1.1, 'metal', GRIS);
  caja(X1, W, YB1, YC1, ZP, 1.1, 'metal', GRIS);
  caja(0, RX0, YB0, YB1, ZP, 0.02, 'metal', GRIS);
  caja(RX1, W, YB0, YB1, ZP, 0.02, 'metal', GRIS);
  caja(W - 0.05, W, YB0, YB1, 0.02, 1.1, 'metal', GRIS);
  caja(RX0, RX1, YB0, YB1, 1.3, 1.62, 'metal', GRIS2);
  caja(X0, X1, YC0, YC1, ZP, 0.2, 'metal', GRIS);

  const jv = (x, y0, y1, z) => pano('frente', x - 0.015, x + 0.015, y0, y1, z, 'liso', JUNTA);
  const jh = (a, b, y, z) => pano('frente', a, b, y - 0.015, y + 0.015, z, 'liso', JUNTA);
  for (let i = 0; i < 5; i++) jv(X0 + i * 1.5, YB0, YB1, ZP - 0.01);
  for (let x = X1; x > RX1 + 0.4; x -= 1.51) jv(x, YB0, YB1, ZP - 0.01);
  for (let i = 1; i < 3; i++) jv(RX0 + i * (RX1 - RX0) / 3, YB0, YB1, 1.29);
  for (let i = 0; i <= 19; i++) jv(X0 + i * (X1 - X0) / 19, YC0, YC1, ZP - 0.01);
  jh(0, X0, YB1, ZP - 0.01);
  jh(X1, W, YB1, ZP - 0.01);
  for (let f = 0; f < 6; f++) {
    const y = 7.3 + f * H;
    jh(0, X0, y, ZP - 0.01);
    jh(X1, W, y, ZP - 0.01);
  }

  // ---------- curtain wall ----------
  const vid = (i, f) => VID[(i * 7 + f * 11 + ((i * i + f * 3) % 4)) % VID.length];
  // second storey: short band of glass, interrupted by the recess
  for (let i = 0; i < 17; i++) {
    if (i >= 4 && i < 7) continue;
    const a = xs[i], b = xs[i + 1];
    const c = i < 4 ? 0x8b959d : vid(i, 0);
    pano('frente', a, b, YB1, 5.02, -0.02, 'vidrio', 0x6c7a85);
    pano('frente', a, b, 5.02, 6.12, -0.02, 'vidrio', c);
    pano('frente', a, b, 6.12, 6.3, -0.02, 'vidrio', 0x25282d);
    // blinds in the left-hand office
    if (i < 4) for (let k = 0; k < 6; k++)
      pano('frente', a + 0.05, b - 0.05, 5.1 + k * 0.17, 5.17 + k * 0.17, -0.03, 'vidrio', 0xb4bbc0);
  }
  pano('frente', xs[4], RX0, YB1, 6.3, -0.02, 'vidrio', 0x7f8d98);
  caja(X0, RX0, 5.0, 5.04, -0.06, 0, 'metal', PERFIL);
  caja(RX1, X1, 5.0, 5.04, -0.06, 0, 'metal', PERFIL);
  for (let i = 0; i <= 17; i++) {
    if (i > 4 && i < 7) continue;
    caja(xs[i] - 0.025, xs[i] + 0.025, YB1, 6.3, -0.07, 0, 'metal', PERFIL);
  }

  // storeys 3 to 7
  for (let f = 0; f < 5; f++) {
    const y = L0 + f * H;
    for (let i = 0; i < 17; i++) {
      const a = xs[i], b = xs[i + 1], c = vid(i, f + 1);
      pano('frente', a, b, y, y + 0.27, -0.02, 'vidrio', 0x84919b);
      pano('frente', a, b, y + 0.27, y + 1.02, -0.02, 'vidrio', ANTE);
      pano('frente', a, b, y + 1.02, y + 1.65, -0.02, 'vidrio', c);
      pano('frente', a, b, y + 1.65, y + 2.76, -0.02, 'vidrio', c);
      pano('frente', a, b, y + 2.76, y + H, -0.02, 'vidrio', 0x25282d);
    }
    caja(X0, X1, y + 1.0, y + 1.04, -0.06, 0, 'metal', PERFIL);
    caja(X0, X1, y + 1.63, y + 1.67, -0.06, 0, 'metal', PERFIL);
    caja(X0, X1, y + 0.255, y + 0.285, -0.05, 0, 'metal', PERFIL);
  }
  pano('frente', X0, X1, L0 + 5 * H, YC0, -0.02, 'vidrio', ANTE);
  for (let i = 0; i <= 17; i++)
    caja(xs[i] - 0.025, xs[i] + 0.025, 6.3, YC0, -0.07, 0, 'metal', PERFIL);

  // projecting ledges
  caja(X0, xs[4], L0 - 0.06, L0 + 0.07, -0.6, 0, 'metal', ALERO);
  caja(RX1 + 0.2, X1, L0 - 0.06, L0 + 0.07, -0.6, 0, 'metal', ALERO);
  sof(X0, xs[4], L0 - 0.06, -0.6, 0, 0x5d5b55);
  sof(RX1 + 0.2, X1, L0 - 0.06, -0.6, 0, 0x5d5b55);
  for (let f = 1; f <= 5; f++) {
    const y = L0 + f * H;
    caja(X0, X1, y - 0.06, y + 0.07, -0.6, 0, 'metal', ALERO);
    sof(X0, X1, y - 0.06, -0.6, 0, 0x5d5b55);
  }

  // open awning sashes
  const abierta = (i, f) => {
    const y = L0 + f * H + 1.67, a = xs[i] + 0.04, b = xs[i + 1] - 0.04;
    pano('frente', a, b, y, y + 0.35, -0.035, 'liso', 0x121316);
    cuad([a, y + 0.75, -0.05], [b, y + 0.75, -0.05], [b, y + 0.12, -0.32], [a, y + 0.12, -0.32], 'vidrio', 0x5b6b78);
    cuad([a, y + 0.17, -0.31], [b, y + 0.17, -0.31], [b, y + 0.11, -0.335], [a, y + 0.11, -0.335], 'metal', PERFIL);
  };
  abierta(9, 3); abierta(11, 3); abierta(13, 3); abierta(15, 3);
  abierta(15, 2); abierta(7, 3); abierta(8, 2);

  // rental notices behind the glass
  const nota = (i, f, t, tinta) => aviso('frente', xs[i] + 0.1, xs[i + 1] - 0.1, L0 + f * H + 1.95, L0 + f * H + 2.6, -0.04, t, {fondo: 0xc3ccd2, tinta});
  nota(16, 1, 'ARRIENDO', 0x59646e);
  nota(10, 1, 'VENDO', 0xb0463c);
  nota(4, 1, 'VENDO', 0xc07a2a);
  nota(8, 3, 'ARRIENDO', 0x35558c);

  // ---------- central recess, second storey ----------
  for (let i = 0; i < 3; i++) {
    const w = (RX1 - RX0) / 3;
    ventana('frente', RX0 + i * w, RX0 + (i + 1) * w, YB1, 6.25, 1.6, {vidrio: 0x3b444c, marco: NEGRO, grosor: 0.05});
  }
  pano('der', 0.1, 1.5, YB1, 6.25, RX0 + 0.02, 'vidrio', 0x4a545d);
  pano('izq', 0.1, 1.5, YB1, 6.25, RX1 - 0.02, 'vidrio', 0x3f4850);
  caja(RX1, RX1 + 0.2, YB1, 6.3, -0.12, 0, 'metal', GRIS);

  // ---------- signs on the panels ----------
  aviso('frente', 1.7, 11.8, 22.15, 22.85, ZP - 0.02, 'MEDICAL CENTER SIGLO XXI', {fondo: GRIS, tinta: 0x3b3d41});
  aviso('frente', 13.4, 16.1, 3.42, 3.84, ZP - 0.02, 'Cra 9 # 127b-16', {fondo: GRIS, tinta: 0x26282b});
  aviso('frente', 17.3, 21.3, 3.9, 4.35, ZP - 0.02, 'SALA DE NEGOCIOS', {fondo: GRIS, tinta: 0xa3a6aa});

  // ---------- ground floor: garage ----------
  pano('frente', 0.35, 5.5, 0, YB0, 4.98, 'liso', 0x4a4a4b);
  pano('izq', ZG, 5, 0, YB0, 5.48, 'liso', 0xbdbcb6);
  pano('izq', ZG, 5, 1.0, 1.18, 5.46, 'liso', 0xd6a321);
  pano('izq', ZG, 5, 1.18, 1.4, 5.46, 'liso', NEGRO);
  pano('der', ZG, 5, 0, YB0, 0.37, 'liso', 0xbdbcb6);
  caja(0.05, 5.5, 3.05, YB0, 0.6, 0.85, 'metal', NEGRO);
  caja(0.35, 0.45, 0, 3.05, 0.8, 0.92, 'metal', NEGRO);
  caja(3.05, 3.17, 0, 3.05, 0.8, 0.92, 'metal', NEGRO);
  caja(1.7, 1.78, 0, 3.05, 0.8, 0.92, 'metal', NEGRO);
  for (let k = 0; k < 17; k++)
    caja(0.4, 3.1, 0.1 + k * 0.175, 0.18 + k * 0.175, 0.82, 0.9, 'metal', 0x232326);
  aviso('frente', 1.85, 3.0, 0.75, 1.25, 0.78, 'PARQUEADERO', {fondo: 0xc9a93a, tinta: 0x2a2a22});
  aviso('frente', 1.4, 1.68, 1.4, 1.8, 0.78, 'P', {fondo: 0xd8d8d2, tinta: 0x222222});
  caja(5.42, 5.75, 0, YB0, 0.55, 0.8, 'metal', 0x303236);

  // glazed office beside the garage
  ventana('frente', 5.8, 7.9, 0.08, 2.65, ZG, {vidrio: 0x5f6c74, marco: 0x4a4d52, nx: 2, ny: 1});
  ventana('frente', 5.8, 7.9, 2.68, 3.25, ZG, {vidrio: 0x47525a, marco: 0x4a4d52, nx: 2});
  caja(7.95, RX0, 0, YB0, 0.45, 0.75, 'metal', GRIS);

  // main lobby, set back
  ventana('frente', 8.5, 13.05, 0.05, 2.55, ZL, {vidrio: 0x4d5a62, marco: PERFIL, nx: 4});
  caja(RX0, RX1, 2.6, YB0, ZL - 0.12, ZL, 'metal', NEGRO);
  for (let k = 0; k < 2; k++)
    caja(10.72 + k * 0.16, 10.76 + k * 0.16, 0.8, 1.7, ZL - 0.14, ZL, 'metal', 0xb9bbbd);

  // cafe
  caja(RX1, 16.7, 2.85, YB0, ZG - 0.08, ZG, 'metal', 0x2b2c2f);
  ventana('frente', RX1 + 0.1, 15.3, 0.05, 2.82, ZG, {vidrio: 0x556068, marco: PERFIL, nx: 2});
  ventana('frente', 15.4, 16.65, 0.05, 2.82, ZG, {vidrio: 0x87918f, marco: 0xa4a6a8, nx: 1});
  aviso('frente', 15.75, 16.5, 1.1, 1.95, ZG - 0.05, 'MENU', {fondo: 0x222a3a, tinta: 0xd8dde6});

  // grey panelled wall joints
  jh(16.7, 17.9, 1.1, ZG - 0.01); jh(16.7, 17.9, 2.2, ZG - 0.01);
  jh(22.9, 24.3, 1.1, ZG - 0.01); jh(22.9, 24.3, 2.2, ZG - 0.01);
  jh(28.7, 30.05, 1.1, ZG - 0.01); jh(28.7, 30.05, 2.2, ZG - 0.01);

  // Cruz Verde pharmacy
  const VERDE = 0x0c6b40;
  caja(17.9, 22.9, 2.6, 3.27, 0.5, ZG, 'liso', VERDE);
  aviso('frente', 18.0, 19.2, 2.68, 2.95, 0.48, 'DROGUERÍA', {fondo: VERDE, tinta: 0xe8efe6});
  aviso('frente', 20.0, 21.6, 2.72, 3.18, 0.48, 'CruzVerde', {fondo: VERDE, tinta: 0xffffff});
  cuad([21.65, 2.6, 0.485], [21.95, 2.6, 0.485], [22.4, 3.27, 0.485], [22.1, 3.27, 0.485], 'liso', 0x4d9c4a);
  cuad([22.55, 2.6, 0.485], [22.9, 2.6, 0.485], [22.9, 3.1, 0.485], [22.9, 3.1, 0.485], 'liso', 0xdfe9dd);
  pano('frente', 22.14, 22.28, 2.66, 3.2, 0.475, 'liso', 0xf4f7f2);
  pano('frente', 21.94, 22.48, 2.86, 3.0, 0.475, 'liso', 0xf4f7f2);
  ventana('frente', 17.95, 19.6, 0.05, 2.57, ZG, {vidrio: 0x6b777a, marco: 0x3c4043, nx: 2});
  ventana('frente', 19.65, 21.3, 0.05, 2.57, ZG, {vidrio: 0x8b9594, marco: 0x3c4043, nx: 2});
  ventana('frente', 21.35, 22.85, 0.05, 2.57, ZG, {vidrio: 0x6b777a, marco: 0x3c4043, nx: 2});
  aviso('frente', 18.85, 19.5, 1.0, 2.2, 0.62, '30%', {fondo: 0x3f9b45, tinta: 0xffffff});
  aviso('frente', 21.95, 22.7, 1.45, 2.25, 0.62, 'ASEO PERSONAL', {fondo: 0x1c6fae, tinta: 0xffffff});

  // CSD diagnostic centre
  caja(24.3, 28.7, 2.62, 3.29, 0.55, ZG, 'metal', 0x18181b);
  aviso('frente', 25.6, 26.6, 2.72, 3.18, 0.53, 'CSD', {fondo: 0x18181b, tinta: 0xc9ccd0});
  aviso('frente', 26.68, 27.7, 2.78, 3.12, 0.53, 'CENTRO DE IMÁGENES DIAGNÓSTICAS', {fondo: 0x18181b, tinta: 0xa9acb0});
  for (let i = 0; i < 4; i++)
    ventana('frente', 24.35 + i * 1.08, 25.41 + i * 1.08, 0.08, 2.6, ZG, {vidrio: 0x6d7a82, marco: 0x33363a, grosor: 0.04});
  caja(26.4, 26.44, 0.8, 1.7, 0.58, ZG, 'metal', 0xc4c6c8);
  caja(26.58, 26.62, 0.8, 1.7, 0.58, ZG, 'metal', 0xc4c6c8);

  // ---------- party walls: subtle slab lines ----------
  for (let f = 0; f < 6; f++) {
    const y = L0 + f * H;
    pano('der', 1.1, ZB, y - 0.03, y + 0.03, 30.07, 'liso', 0xb3ae9f);
    pano('izq', 1.1, ZB, y - 0.03, y + 0.03, 0.03, 'liso', 0xb3ae9f);
  }

  // ---------- back facade ----------
  for (let f = 0; f < 6; f++) {
    const y = (f === 0 ? 4.2 : L0 + (f - 1) * H + 1.0);
    rejilla(1.2, 28.9, y, y + 1.6, 8, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0 + 0.35, a1 - 0.35, y0, y1, ZB, {vidrio: 0x6d7d88, marco: 0x4a4e53, nx: 2});
    });
  }
  ventana('fondo', 4, 7, 0.9, 2.4, ZB, {vidrio: 0x5d6a73, marco: 0x4a4e53, nx: 3});
  ventana('fondo', 22, 25, 0.9, 2.4, ZB, {vidrio: 0x5d6a73, marco: 0x4a4e53, nx: 3});
  pano('fondo', 14, 15.4, 0, 2.3, ZB + 0.02, 'metal', 0x55585c);

  // ---------- roof ----------
  techo(0.3, 29.8, 0.2, ZB - 0.2, 22.22, 'concreto', 0x8b8a85);
  caja(0.05, 0.27, 22.2, YC1, 1.1, ZB, 'liso', CREMA);
  caja(29.83, 30.05, 22.2, YC1, 1.1, ZB, 'liso', CREMA);
  caja(0.27, 29.83, 22.2, YC1, ZB - 0.22, ZB, 'liso', CREMA);
  caja(11, 17, 22.2, 24.5, 10.5, 15.5, 'liso', 0xbdb9ac);
  caja(10.9, 17.1, 24.5, 24.6, 10.4, 15.6, 'concreto', 0x8f8d86);
  pano('frente', 12, 13, 22.22, 24.2, 10.48, 'metal', 0x5a5d61);
  for (let i = 0; i < 4; i++)
    caja(20 + i * 1.8, 21.1 + i * 1.8, 22.2, 23.05, 12, 12.9, 'metal', 0xb9bbba);
}
