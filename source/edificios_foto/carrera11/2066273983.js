export const medidas = { ancho: 30, fondo: 13.2, alto: 26.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSC = 0x34363a, PANEL = 0x2a2c2f, JUNTA = 0x44474b, NEGRO = 0x1d1f21;
  const OCRE = 0xc58d25, ALU = 0xb9bfc1, GRIS = 0x8d8f8e;
  const X0 = 0.1, XM = 23.55, X1 = 29.9, ZB = 13.05, ZW = 3.5;
  const PB = 4.0, H = 3.3, N = 6, TOP = PB + H * N, PAR = 24.6;

  // ---------- Main volumes ----------
  caja(X0, XM, PB, TOP, 0.32, ZB, 'liso', OSC);
  caja(X0, XM, 0, PB, 1.3, ZB, 'liso', OSC);
  caja(XM, X1, 0, TOP, ZW, ZB, 'liso', GRIS);

  // ---------- Main facade: dark frame and six glazed storeys ----------
  caja(X0, 0.6, PB, TOP, 0, 0.34, 'liso', OSC);
  caja(23.1, XM, PB, TOP, 0, 0.34, 'liso', OSC);
  const bays = 14, a = 0.6, b = 23.1, w = (b - a) / bays;
  const vidrios = [0x9fb0b4, 0xb4c0c1, 0x8799a0, 0xa9b8ba, 0x93a5aa];
  for (let f = 0; f < N; f++) {
    const y = PB + f * H, g0 = y + 0.45, g1 = y + H;
    caja(a, b, y, g0, 0, 0.34, 'liso', OSC);
    caja(a, b, g0, g0 + 0.07, 0.08, 0.33, 'metal', ALU);
    caja(a, b, g1 - 0.07, g1, 0.12, 0.33, 'metal', ALU);
    caja(a, b, g0 + 0.8, g0 + 0.85, 0.18, 0.33, 'metal', ALU);
    for (let i = 0; i < bays; i++) {
      const x = a + i * w;
      pano('frente', x, x + w, g0, g1, 0.29, 'vidrio', vidrios[(i * 3 + f * 2) % 5]);
      if (i > 0) caja(x - 0.035, x + 0.035, g0, g1, 0.12, 0.33, 'metal', ALU);
      // slim intermediate mullion
      caja(x + w * 0.62, x + w * 0.62 + 0.04, g0, g1, 0.19, 0.33, 'metal', ALU);
      // some top-hung sashes standing open
      if ((i * 5 + f * 3) % 7 < 2) {
        const p0 = x + 0.06, p1 = x + w * 0.6, yt = g1 - 0.1, yb = g0 + 0.95;
        cuad([p0, yb, -0.12], [p1, yb, -0.12], [p1, yt, 0.2], [p0, yt, 0.2], 'vidrio', 0xc3cdce);
        cuad([p0, yb, -0.13], [p1, yb, -0.13], [p1, yb + 0.07, -0.12], [p0, yb + 0.07, -0.12], 'metal', ALU);
      }
    }
  }

  // ---------- Parapet and roof ----------
  caja(X0, XM, TOP, PAR, 0, 0.34, 'liso', OSC);
  caja(X0, 0.4, TOP, PAR, 0.34, ZB, 'liso', OSC);
  caja(X0, X1, TOP, PAR, ZB - 0.3, ZB, 'liso', OSC);
  caja(X1 - 0.3, X1, TOP, PAR, ZW, ZB - 0.3, 'liso', GRIS);
  caja(XM, X1 - 0.3, TOP, PAR, ZW, ZW + 0.3, 'liso', OSC);
  caja(XM - 0.3, XM, TOP, PAR, 0.34, ZW + 0.3, 'liso', OSC);
  caja(0.05, XM, PAR, PAR + 0.08, -0.05, 0.4, 'metal', 0x55585b);
  caja(0.05, 0.45, PAR, PAR + 0.08, 0.4, ZB, 'metal', 0x55585b);
  techo(0.4, XM - 0.3, 0.34, ZB - 0.3, TOP + 0.03, 'concreto', 0x7e7e7a);
  techo(XM - 0.3, X1 - 0.3, ZW + 0.3, ZB - 0.3, TOP + 0.03, 'concreto', 0x7e7e7a);
  caja(17.5, 23, TOP, 26.1, 8, 12.4, 'concreto', 0x77797a);
  caja(17.4, 23.1, 26.1, 26.2, 7.9, 12.5, 'liso', OSC);
  caja(19, 19.95, TOP, TOP + 2.1, 7.94, 8, 'metal', 0x4b4f52);
  caja(8, 10, TOP, TOP + 1.1, 7, 8.4, 'metal', 0x9b9f9f);
  caja(11, 13, TOP, TOP + 1.1, 7, 8.4, 'metal', 0x9b9f9f);

  // ---------- Left side: blank dark wall with large panels ----------
  for (let f = 0; f < N; f++) {
    const y = PB + f * H;
    caja(0.03, X0, y - 0.03, y + 0.03, 0.34, ZB, 'liso', JUNTA);
    caja(0.05, X0, y + 0.45, y + H - 0.4, 2.7, 7.3, 'liso', PANEL);
    caja(0.05, X0, y + 0.45, y + H - 0.4, 7.9, 12.5, 'liso', PANEL);
  }
  for (const z of [2.3, 7.6, 12.8])
    caja(0.03, X0, PB, PAR, z - 0.025, z + 0.025, 'liso', JUNTA);
  caja(0.03, X0, TOP - 0.03, TOP + 0.03, 0.34, ZB, 'liso', JUNTA);

  // ---------- Ground floor ----------
  caja(X0, XM, 3.85, PB, 0.05, 1.3, 'liso', OSC);
  caja(6.6, XM, 3.1, 3.88, 0.02, 0.4, 'liso', OCRE);
  caja(X0, 6.6, 3.1, 3.88, 0.05, 0.4, 'liso', NEGRO);
  for (const x of [6.6, 10.75, 14.9, 19.05, 23.05])
    caja(x, x + 0.5, 0, 3.12, 0.08, 0.58, 'liso', OCRE);
  caja(X0, 0.6, 0, 3.12, 0.08, 1.3, 'liso', OSC);
  caja(XM - 0.25, XM, 0, PB, 0.4, 1.3, 'liso', OCRE);

  // recessed shopfronts
  ventana('frente', 0.75, 3.4, 0.4, 3.0, 1.3, {vidrio: 0x3d484b, marco: NEGRO, nx: 3});
  ventana('frente', 3.6, 6.5, 0.05, 3.0, 1.3, {vidrio: 0x354044, marco: NEGRO, nx: 3});
  ventana('frente', 7.1, 10.7, 0.3, 3.0, 1.3, {vidrio: 0x46545a, marco: NEGRO, nx: 4, ny: 2});
  ventana('frente', 11.3, 14.85, 0.3, 3.0, 1.3, {vidrio: 0x46545a, marco: NEGRO, nx: 4, ny: 2});
  ventana('frente', 15.6, 18.6, 0.05, 2.7, 1.3, {vidrio: 0x53646a, marco: ALU, nx: 4});
  ventana('frente', 19.6, 22.95, 0.3, 3.0, 1.3, {vidrio: 0x46545a, marco: NEGRO, nx: 4, ny: 2});

  // restaurant awning, lettering and hanging boards
  caja(0.2, 6.6, 3.2, 3.6, -1.2, 0.1, 'liso', NEGRO);
  inclinado(0.2, 6.6, 3.6, -1.2, 3.86, 0.05, 'liso', 0x25282a);
  aviso('frente', 0.3, 6.5, 3.23, 3.57, -1.22, 'FRUTAS   CARNES   LICORES', {fondo: 0x17201b, tinta: 0xf0f0e8});
  for (const x of [0.2, 2.98, 6.5])
    caja(x, x + 0.1, 0, 3.2, -1.15, -1.05, 'metal', NEGRO);
  caja(0.3, 2.95, 1.75, 3.2, -1.17, -1.1, 'liso', 0xe4e3dc);
  caja(3.1, 6.5, 1.75, 3.2, -1.17, -1.1, 'liso', 0xe4e3dc);
  aviso('frente', 0.4, 2.85, 2.65, 3.1, -1.19, 'Natural', {fondo: 0xe9e8e1, tinta: 0xc0392b});
  aviso('frente', 3.2, 6.4, 2.4, 3.1, -1.19, 'Natural', {fondo: 0xe9e8e1, tinta: 0xc8322b});
  for (let i = 0; i < 3; i++)
    pano('frente', 0.5 + i * 0.8, 1.1 + i * 0.8, 1.95, 2.45, -1.19, 'liso', [0xc77b3a, 0x8a4b2a, 0xb5563a][i]);
  for (let i = 0; i < 3; i++)
    pano('frente', 3.4 + i, 4.1 + i, 1.9, 2.25, -1.19, 'liso', [0xb9682f, 0x6f9440, 0xc9963f][i]);
  // low terrace front
  caja(0.3, 4.6, 0, 0.6, -1.15, -0.85, 'liso', 0x9c5742);
  // small white sign on the first slab edge
  caja(7.6, 9.6, 4.02, 4.6, -0.06, 0, 'liso', 0xe6e9e6);

  // ---------- Set-back right wing ----------
  for (let f = 0; f < N; f++) {
    const y = PB + f * H;
    ventana('frente', 23.95, 29.5, y + 0.75, y + 3.0, ZW, {vidrio: 0x98a9ad, marco: OSC, nx: 5});
  }
  ventana('frente', 23.95, 26.9, 0.4, 3.1, ZW, {vidrio: 0x46545a, marco: NEGRO, nx: 3});
  ventana('frente', 27.4, 29.4, 0.05, 2.7, ZW, {vidrio: 0x46545a, marco: NEGRO, nx: 2});

  // ---------- Right side: party wall with floor joints ----------
  for (let f = 0; f <= N; f++) {
    const y = PB + f * H;
    caja(X1, X1 + 0.04, y - 0.1, y + 0.1, ZW, ZB, 'concreto', 0x77797a);
  }

  // ---------- Back ----------
  for (let f = 0; f < N; f++) {
    const y = PB + f * H;
    caja(X0, X1, y - 0.08, y + 0.08, ZB, ZB + 0.05, 'liso', JUNTA);
    rejilla(1, 29, y + 1.0, y + 2.8, 8, 1, (c0, c1, d0, d1) => {
      ventana('fondo', c0, c1, d0, d1, ZB, {vidrio: 0x7f9298, marco: 0x8d9395, nx: 3});
    }, {margenX: 0.5, margenY: 0});
  }
  caja(4, 5.2, 0, 2.3, ZB, ZB + 0.05, 'metal', 0x55595c);
  ventana('fondo', 8, 12, 1.2, 2.8, ZB, {vidrio: 0x6f8288, marco: 0x8d9395, nx: 4});
  ventana('fondo', 17, 21, 1.2, 2.8, ZB, {vidrio: 0x6f8288, marco: 0x8d9395, nx: 4});
}
