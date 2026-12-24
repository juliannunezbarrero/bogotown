export const medidas = { ancho: 22.2, fondo: 25.2, alto: 17.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe3e3e5, LAT = 0xdcdcdc, NEG = 0x211c1c, JUNTA = 0x3d3533, MARCO = 0x1a1818;
  const VID = 0x2a2a31, GRIS = 0x3a3b41, BEIGE = 0xb9a985;
  const X0 = 2.8, X1 = 18.3, XA = 9.85, XB = 10.8, ZR = 1.3;
  const E0 = 10.2, E1 = 13.6;

  // horizontal face visible from below
  const sofito = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // joints of the stone cladding
  const juntas = (x0, x1, y0, y1, p, dx, dy, c) => {
    const n = Math.max(1, Math.round((y1 - y0) / dy)), h = (y1 - y0) / n;
    for (let j = 0; j < n; j++) {
      const y = y0 + j * h;
      if (j > 0) pano('frente', x0, x1, y - 0.01, y + 0.01, p - 0.012, 'liso', c);
      for (let x = x0 + (j % 2 ? dx / 2 : dx); x < x1 - 0.1; x += dx)
        pano('frente', x - 0.01, x + 0.01, y, y + h, p - 0.012, 'liso', c);
    }
  };

  // ---------- MASSING ----------
  caja(X0, X1, 3.6, 11.4, ZR, 22, 'concreto', LAT);
  caja(X0, X1, 11.4, 12.5, ZR, 2.6, 'concreto', LAT);
  caja(X0, X1, 0, 3.6, 2.8, 12, 'liso', NEG);
  caja(X0, X1, 0, 3.6, 12, 22, 'concreto', LAT);
  caja(X0, E0, 0, 3.6, ZR, 2.8, 'liso', NEG);
  caja(E1, X1, 0, 3.6, ZR, 2.8, 'liso', NEG);

  // set-back top floor and sloping rear roof
  caja(X0, X1, 11.4, 14.1, 2.6, 9, 'concreto', LAT);
  for (const x of [X0, X1])
    cuad([x, 11.4, 9], [x, 11.4, 22], [x, 11.42, 22], [x, 14.1, 9], 'concreto', LAT);
  inclinado(X0, X1, 14.1, 9, 11.42, 22, 'concreto', 0x8d8984);
  techo(X0 + 0.05, X1 - 0.05, 2.65, 9, 14.12, 'concreto', 0x8a8782);

  // low black side wings and rear strip
  caja(0, X0, 0, 4.7, ZR, 12, 'liso', NEG);
  caja(X1, 22.1, 0, 4.8, ZR, 12.5, 'liso', NEG);
  caja(0.05, 22, 0, 3.2, 22, 25.15, 'concreto', 0xd2d0cc);
  juntas(0, X0, 0, 4.7, ZR, 0.9, 0.47, JUNTA);
  juntas(X1, 22.1, 0, 4.8, ZR, 0.9, 0.48, JUNTA);
  juntas(X0, E0, 0, 3.6, ZR, 0.9, 0.45, JUNTA);
  juntas(E1, X1, 0, 3.6, ZR, 0.9, 0.45, JUNTA);
  baranda('frente', 0.05, X0, 4.7, ZR + 0.08, {alto: 0.7, color: 0x222222, cada: 0.25});
  baranda('frente', X1, 22.05, 4.8, ZR + 0.08, {alto: 0.7, color: 0x222222, cada: 0.25});
  baranda('der', ZR + 0.1, 12.4, 4.8, 22.02, {alto: 0.7, color: 0x222222, cada: 0.4});
  ventana('frente', 0.25, 1.25, 2.9, 3.6, ZR, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 1.55, 2.55, 2.9, 3.6, ZR, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 20.8, 21.9, 3.1, 3.8, ZR, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- FRONT BAYS: white bands and ribbon windows ----------
  const bandas = [[3.6, 4.75], [6.15, 7.3], [8.7, 9.85]];
  const cintas = [[4.75, 6.15], [7.3, 8.7], [9.85, 11.25]];
  const tonosIzq = [
    [0x25252b, 0x34302f, 0x3b2f33, 0x2b2b31, 0x2b2b31, 0x36363b],
    [0x37302e, 0x40302f, 0x26262c, 0x29292f, 0x2e2e35, 0x33343a],
    [0x24262e, 0x2c2e36, 0x77736f, 0x68655f, 0x2a2c35, 0x57534f]
  ];
  const tonosDer = [
    [0x35302f, 0x383230, 0x463c3d, 0x37322f, 0x3b3532, 0x35302f],
    [0x2b2c31, 0x303137, 0x34353a, 0x4a4239, 0x2d2e33, 0x2a2a2f],
    [0x292b35, 0x2f2d36, 0x3a3038, 0x3a2e37, 0x322b33, 0x2a2930]
  ];
  const cuerpos = [[X0, XA, tonosIzq], [XB, X1, tonosDer]];
  for (const [a, b, tonos] of cuerpos) {
    for (const [y0, y1] of bandas) {
      caja(a, b, y0, y1, 0, ZR, 'liso', BL);
      sofito(a, b, 0, ZR, y0, 0xc4c4c6);
      caja(a, b, y1 - 0.05, y1 + 0.02, -0.03, 0.1, 'metal', MARCO);
    }
    cintas.forEach(([y0, y1], f) => {
      caja(a + 0.1, b - 0.1, y0, y1, 0.14, ZR, 'liso', MARCO);
      rejilla(a + 0.1, b - 0.1, y0 + 0.02, y1, 6, 1, (c0, c1, d0, d1, i) => {
        ventana('frente', c0, c1, d0, d1, 0.14, {vidrio: tonos[f][i], marco: MARCO, grosor: 0.035, saliente: 0.04});
      }, {margenX: 0, margenY: 0});
      ventana('izq', 0.16, ZR, y0 + 0.02, y1, a + 0.1, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04});
      ventana('der', 0.16, ZR, y0 + 0.02, y1, b - 0.1, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04});
    });
  }
  // blinds on the top left ribbon
  for (const i of [2, 3, 5]) {
    const w = (XA - X0 - 0.2) / 6, x = X0 + 0.1 + i * w;
    for (let k = 0; k < 8; k++)
      pano('frente', x + 0.08, x + w - 0.08, 9.97 + k * 0.15, 10.02 + k * 0.15, 0.115, 'liso', 0x9a958e);
  }

  // continuous top band
  caja(X0, X1, 11.25, 12.5, 0, ZR, 'liso', BL);
  sofito(X0, X1, 0, ZR, 11.25, 0xb9b5ae);
  caja(X0, X1, 12.5, 12.56, 0, 0.12, 'metal', 0x2a2a2a);
  caja(X0, X0 + 0.12, 12.5, 12.56, 0.12, 2.6, 'metal', 0x2a2a2a);
  caja(X1 - 0.12, X1, 12.5, 12.56, 0.12, 2.6, 'metal', 0x2a2a2a);

  // stone-clad vertical recess between the bays
  pano('frente', XA, XB, 3.6, 5.3, ZR - 0.01, 'liso', NEG);
  pano('frente', XA, XB, 5.3, 11.25, ZR - 0.01, 'liso', GRIS);
  juntas(XA, XB, 3.6, 5.3, ZR - 0.01, 0.6, 0.42, JUNTA);
  juntas(XA, XB, 5.3, 11.25, ZR - 0.01, 0.6, 0.42, 0x202126);

  // ---------- GROUND FLOOR ----------
  sofito(E0, E1, ZR, 2.8, 3.6, 0x4a4645);
  const N = 7, HP = 1.2;
  for (let i = 0; i < N; i++) {
    const y = HP * (i + 1) / N, z = -0.9 + i * 0.3;
    caja(E0, E1, 0, y, z, i === N - 1 ? 2.8 : z + 0.3, 'liso', 0x2b2a2d);
    pano('frente', E0, E1, y - 0.035, y, z - 0.01, 'liso', 0x8d8c90);
    // stepped side walls
    if (z < ZR) {
      const z1 = Math.min(z + 0.3, ZR);
      caja(E0 - 0.22, E0, 0, y + 0.3, z, z1, 'liso', 0x3a2c29);
      caja(E1, E1 + 0.22, 0, y + 0.3, z, z1, 'liso', 0x3a2c29);
    }
  }
  // stair handrails
  for (const x of [E0 - 0.11, E1 + 0.11]) {
    for (let i = 0; i < N; i++) {
      const y = HP * (i + 1) / N + 0.28, z = -0.77 + i * 0.3;
      caja(x - 0.02, x + 0.02, y, y + 0.65, z, z + 0.04, 'metal', 0x151515);
    }
    cuad([x, 1.05, -0.8], [x, 2.1, 1.1], [x, 2.17, 1.1], [x, 1.12, -0.8], 'metal', 0x151515);
  }
  // entrance: glazed door behind a grille
  ventana('frente', E0 + 0.15, E1 - 0.15, HP, 3.5, 2.8, {vidrio: 0x28211f, marco: 0x111111, nx: 4, ny: 2});
  for (let x = E0 + 0.3; x < E1 - 0.2; x += 0.2)
    caja(x - 0.012, x + 0.012, HP, 3.55, 2.68, 2.71, 'metal', 0x0f0f0f);
  for (const y of [1.6, 2.35, 3.1])
    caja(E0, E1, y, y + 0.04, 2.67, 2.71, 'metal', 0x0f0f0f);

  // ground-floor windows
  ventana('frente', 3.4, 5.4, 2.2, 3.45, ZR, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 6.0, 9.2, 2.2, 3.45, ZR, {vidrio: VID, marco: MARCO, nx: 3});
  caja(5.9, 9.3, 2.1, 2.18, 1.18, ZR, 'liso', 0x3b3838);
  ventana('frente', 15.0, 18.0, 2.1, 3.45, ZR, {vidrio: VID, marco: MARCO, nx: 3});
  for (let i = 0; i <= 11; i++) {
    const x = 15.1 + i * 0.16;
    caja(x - 0.012, x + 0.012, 2.1, 3.45, 1.2, ZR, 'metal', 0x9a8650);
  }
  for (const y of [2.35, 3.2]) caja(15.05, 16.9, y, y + 0.025, 1.19, ZR, 'metal', 0x9a8650);

  // ---------- SIDE FACADES ----------
  const pisos = [5.35, 7.95, 10.5];
  // projecting shafts with corner strip windows
  caja(X1, X1 + 0.7, 4.7, 11.5, 7.2, 11.2, 'concreto', BL);
  caja(X0 - 0.7, X0, 4.6, 11.5, 7.2, 11.2, 'concreto', BL);
  for (const y of pisos) {
    ventana('der', 7.25, 10.6, y, y + 0.65, X1 + 0.7, {vidrio: VID, marco: MARCO, nx: 4});
    ventana('frente', X1 + 0.03, X1 + 0.67, y, y + 0.65, 7.2, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('izq', 7.25, 10.6, y, y + 0.65, X0 - 0.7, {vidrio: VID, marco: MARCO, nx: 4});
    ventana('frente', X0 - 0.67, X0 - 0.03, y, y + 0.65, 7.2, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('der', 14.5, 16.3, y, y + 0.75, X1, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 14.5, 16.3, y, y + 0.75, X0, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('der', 7.4, 8.7, 12.2, 13.0, X1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 7.4, 8.7, 12.2, 13.0, X0, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- REAR FACADE ----------
  for (const y of [4.7, 7.25, 9.8]) {
    ventana('fondo', 3.6, 6.8, y, y + 1.3, 22, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 7.9, 9.3, y + 0.4, y + 1.3, 22, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 11.7, 13.1, y + 0.4, y + 1.3, 22, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 14.2, 17.4, y, y + 1.3, 22, {vidrio: VID, marco: MARCO, nx: 3});
  }
  ventana('fondo', 3, 7, 1, 2.5, 25.15, {vidrio: VID, marco: MARCO, nx: 4, saliente: 0.03});
  ventana('fondo', 14, 18, 1, 2.5, 25.15, {vidrio: VID, marco: MARCO, nx: 4, saliente: 0.03});
  pano('fondo', 10, 11.1, 0, 2.2, 25.17, 'metal', 0x3a3a3a);

  // ---------- TOP: terrace, glazed pergola, roof ----------
  ventana('frente', 3.3, 9.7, 12.75, 13.8, 2.6, {vidrio: VID, marco: MARCO, nx: 6});
  const P0 = 10.4, P1 = 18.1, PZ = 0.25;
  rejilla(P0, P1, 12.5, 13.6, 6, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, PZ, {vidrio: BEIGE, marco: MARCO, grosor: 0.05, saliente: 0.04});
    pano('fondo', a, b, c, d, PZ + 0.02, 'liso', 0x8f8468);
  }, {margenX: 0, margenY: 0});
  cuad([P0, 13.6, PZ], [P1, 13.6, PZ], [P1, 14.0, 2.6], [P0, 14.0, 2.6], 'liso', 0xcbbd98);
  for (const x of [P0, P1])
    cuad([x, 12.5, PZ], [x, 12.5, 2.6], [x, 14.0, 2.6], [x, 13.6, PZ], 'vidrio', 0x8f8672);
  for (let i = 0; i <= 6; i++) {
    const x = P0 + (P1 - P0) * i / 6;
    cuad([x - 0.03, 13.63, PZ], [x + 0.03, 13.63, PZ], [x + 0.03, 14.03, 2.6], [x - 0.03, 14.03, 2.6], 'metal', MARCO);
  }
  caja(P0 - 0.05, P1 + 0.05, 13.58, 13.68, PZ - 0.08, PZ + 0.06, 'metal', MARCO);

  // roof railing
  baranda('frente', X0 + 0.05, X1 - 0.05, 14.1, 2.7, {alto: 0.9, color: 0x26262a, cada: 0.22});
  baranda('izq', 2.7, 8.9, 14.1, X0 + 0.06, {alto: 0.9, color: 0x26262a, cada: 0.3});
  baranda('der', 2.7, 8.9, 14.1, X1 - 0.06, {alto: 0.9, color: 0x26262a, cada: 0.3});

  // stair / lift tower with cap
  caja(9.1, 11, 14.1, 15.9, 4.6, 7.2, 'concreto', 0xd4d3d1);
  caja(9, 11.1, 15.9, 16.05, 4.5, 7.3, 'liso', 0x55565a);
  pano('frente', 9.4, 10.7, 15.3, 15.75, 4.58, 'metal', 0x3a3b3f);
  // small chimneys
  caja(5.2, 5.8, 14.1, 14.8, 6, 6.6, 'concreto', 0xcfcdca);
  caja(14.8, 15.4, 14.1, 14.8, 6, 6.6, 'concreto', 0xcfcdca);
  // antenna
  caja(11.38, 11.43, 14.1, 17.75, 4.9, 4.95, 'metal', 0x4a4a4e);
  for (let i = 0; i < 5; i++) {
    const w = 0.55 - i * 0.07, y = 16.2 + i * 0.32;
    caja(11.405 - w, 11.405 + w, y, y + 0.025, 4.9, 4.95, 'metal', 0x4a4a4e);
  }
}
