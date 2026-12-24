export const medidas = { ancho: 37.1, fondo: 24.2, alto: 21.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x4b4f54, GRIS2 = 0x5d6165, BEIGE = 0xb9b6a6, BEIGE2 = 0xc6c3b6;
  const MAD = 0x7c4a34, MAD2 = 0x5a3325, VID = 0x55626b, MARCO = 0x25282b, BAL = 0xa9b4b8;
  const PB = 3.4, H = 2.9, N = 5, TOP = PB + N * H; // 17.9
  const XG = 25;

  // ---------- main volumes ----------
  caja(0.1, 37.0, 0, 3.1, 3.0, 24.1, 'liso', 0x55534f);
  caja(0.1, XG, 3.1, TOP, 1.2, 24.1, 'concreto', BEIGE);
  caja(XG, 37.0, 3.1, TOP - 0.1, 1.5, 24.1, 'concreto', BEIGE2);
  techo(0.4, XG - 0.3, 1.5, 23.8, TOP + 0.02, 'concreto', 0x85837e);
  techo(XG + 0.3, 36.7, 1.8, 23.8, TOP - 0.07, 'concreto', 0x8d8b85);

  // ---------- grey section: frame and floor bands ----------
  for (let i = 0; i <= N; i++) {
    const f = PB + i * H;
    caja(0, XG, f - 0.55, f + 0.15, 0, 1.3, 'liso', GRIS);
  }
  caja(0, 0.8, 3.0, TOP, 0.03, 1.3, 'liso', GRIS);
  caja(24.1, XG, 3.0, TOP, 0.03, 1.3, 'liso', GRIS);

  for (let i = 0; i < N; i++) {
    const f = PB + i * H, y0 = f + 0.15, y1 = f + H - 0.55;
    // light panels
    caja(0.8, 4.2, y0, y1, 0.12, 1.3, 'concreto', BEIGE);
    caja(19.0, 24.1, y0, y1, 0.12, 1.3, 'concreto', BEIGE);
    pano('frente', 21.5, 21.56, y0, y1, 0.1, 'liso', 0x8f8d82);
    // left recessed balconies
    pano('frente', 4.2, 9.7, y0, y1, 1.18, 'liso', GRIS2);
    ventana('frente', 4.4, 9.5, y0 + 0.02, y1 - 0.05, 1.16, {vidrio: VID, marco: MARCO, nx: 3});
    baranda('frente', 4.2, 9.7, y0, 0.1, {alto: 0.95, color: 0x777c80, vidrio: BAL});
    // right bays beside the timber screen
    pano('frente', 14.3, 19.0, y0, y1, 1.18, 'liso', GRIS2);
    ventana('frente', 14.5, 18.8, y0 + 0.02, y1 - 0.05, 1.16, {vidrio: VID, marco: MARCO, nx: 3});
    baranda('frente', 14.3, 19.0, y0, 0.1, {alto: 0.95, color: 0x777c80, vidrio: BAL});
  }

  // ---------- timber slat screen ----------
  caja(9.7, 14.3, 2.85, TOP + 0.5, -0.2, 1.3, 'liso', MAD2);
  for (let y = 2.9; y < TOP + 0.3; y += 0.29) {
    caja(9.65, 14.35, y, y + 0.19, -0.32, -0.15, 'liso', MAD);
  }

  // ---------- light section on the right ----------
  for (let i = 0; i <= N; i++) {
    const f = PB + i * H - (i === N ? 0.1 : 0);
    caja(XG, 37.0, f - 0.4, f + 0.1, 0.5, 1.6, 'liso', i === 0 || i === N ? 0x8b8d8c : 0xa6a69f);
  }
  caja(30.6, 31.4, 3.0, TOP - 0.1, 0.4, 1.6, 'liso', 0x8b8d8c);
  for (let i = 0; i < N; i++) {
    const f = PB + i * H, y0 = f + 0.1, y1 = f + H - 0.5;
    caja(XG, 26.2, y0, y1, 0.6, 1.6, 'concreto', BEIGE2);
    ventana('frente', 26.4, 30.4, y0 + 0.03, y1 - 0.05, 1.48, {vidrio: VID, marco: 0x3a3d40, nx: 3});
    baranda('frente', 26.2, 30.6, y0, 0.58, {alto: 0.95, color: 0xb5b8b8, vidrio: 0xc3cacb});
    caja(31.4, 37.0, y0, y1, 0.6, 1.6, 'concreto', BEIGE2);
    ventana('frente', 32.6, 35.4, y0 + 0.45, y1 - 0.1, 0.6, {vidrio: VID, marco: 0x3a3d40, nx: 2});
  }

  // ---------- recessed ground floor ----------
  for (const x of [0.1, 4.3, 9.7, 13.8, 18.9, 24.3]) {
    caja(x, x + 0.6, 0, 2.95, 0.3, 1.0, 'liso', GRIS);
  }
  for (const x of [30.7, 36.4]) caja(x, x + 0.6, 0, 3.1, 0.6, 1.3, 'concreto', BEIGE2);
  // dark garage gates
  for (const [a, b] of [[0.9, 4.6], [5.0, 9.4]]) {
    pano('frente', a, b, 0.05, 2.7, 2.97, 'metal', 0x2b2d2f);
    for (let x = a + 0.2; x < b; x += 0.4) {
      caja(x, x + 0.06, 0.05, 2.7, 2.9, 3.02, 'metal', 0x44474a);
    }
  }
  // glazed lobby and entrance
  ventana('frente', 10.3, 13.7, 0.1, 2.75, 3.0, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('frente', 14.4, 18.8, 0.1, 2.75, 3.0, {vidrio: 0x6f8587, marco: 0x8c9294, nx: 4});
  ventana('frente', 19.4, 24.2, 0.1, 2.75, 3.0, {vidrio: 0x6f8587, marco: 0x8c9294, nx: 4});
  ventana('frente', 25.4, 30.4, 0.1, 2.75, 3.0, {vidrio: VID, marco: MARCO, nx: 4});
  caja(31.3, 36.4, 0, 3.05, 0.8, 3.05, 'concreto', BEIGE2);
  ventana('frente', 34.4, 36.0, 0.05, 2.3, 0.8, {vidrio: VID, marco: MARCO, nx: 2});
  aviso('frente', 31.6, 34.1, 1.75, 2.35, 0.77, 'CEDAL', {fondo: 0xc6c3b6, tinta: 0x33363a});

  // ---------- side facades: party walls with floor bands ----------
  for (let i = 0; i <= N; i++) {
    const f = PB + i * H;
    const top = i === N ? f - 0.1 : f + 0.1;
    pano('izq', 1.3, 24.1, f - 0.35, top, 0.07, 'liso', GRIS2);
    pano('der', 1.6, 24.1, f - 0.35, top, 37.03, 'liso', 0xa6a69f);
  }
  for (let i = 0; i < N; i++) {
    const f = PB + i * H;
    for (const z of [10.5, 14.5]) {
      ventana('izq', z, z + 1.4, f + 0.9, f + 2.2, 0.1, {vidrio: VID, marco: MARCO, saliente: 0.05});
      ventana('der', z, z + 1.4, f + 0.9, f + 2.2, 37.0, {vidrio: VID, marco: MARCO, saliente: 0.05});
    }
  }

  // ---------- back ----------
  for (let i = 0; i <= N; i++) {
    const f = PB + i * H;
    pano('fondo', 0.1, 37.0, f - 0.35, i === N ? f - 0.1 : f + 0.1, 24.13, 'liso', GRIS2);
  }
  rejilla(0.6, 36.5, PB, TOP, 8, N, (a0, a1, y0, y1, i) => {
    const m = i % 2 ? 1.1 : 0.7;
    ventana('fondo', a0 + m, a1 - m, y0 + 0.75, y1 - 0.55, 24.1, {vidrio: VID, marco: MARCO, nx: 2});
  });
  rejilla(0.6, 36.5, 0.2, 3.0, 6, 1, (a0, a1) => {
    ventana('fondo', a0 + 1.2, a1 - 1.2, 0.5, 2.5, 24.1, {vidrio: VID, marco: MARCO, nx: 3});
  });

  // ---------- parapets, roof railing ----------
  const P = TOP + 0.5;
  caja(0, 9.7, TOP + 0.1, P, 0, 0.3, 'liso', GRIS);
  caja(14.3, XG, TOP + 0.1, P, 0, 0.3, 'liso', GRIS);
  techo(0, XG, 0.3, 1.5, TOP + 0.17, 'concreto', 0x85837e);
  caja(0.1, 0.4, TOP - 0.05, P, 0.3, 24.1, 'liso', GRIS);
  caja(XG - 0.3, XG, TOP - 0.15, P, 0.3, 24.1, 'liso', GRIS);
  caja(0.4, XG - 0.3, TOP - 0.05, P, 23.8, 24.1, 'liso', GRIS);
  caja(XG, 37.0, TOP - 0.15, P - 0.15, 0.5, 0.8, 'liso', 0x8b8d8c);
  caja(36.7, 37.0, TOP - 0.15, P - 0.15, 0.8, 24.1, 'liso', 0x8b8d8c);
  caja(XG, 36.7, TOP - 0.15, P - 0.15, 23.8, 24.1, 'liso', 0x8b8d8c);
  baranda('frente', 0.1, 9.7, P, 0.15, {alto: 0.9, color: 0x55595c, cada: 0.6});
  baranda('frente', 14.3, XG - 0.1, P, 0.15, {alto: 0.9, color: 0x55595c, cada: 0.6});
  baranda('izq', 0.2, 23.9, P, 0.25, {alto: 0.9, color: 0x55595c, cada: 0.9});
  baranda('frente', XG + 0.1, 36.9, P - 0.15, 0.65, {alto: 0.9, color: 0x55595c, cada: 0.6});
  baranda('der', 0.7, 23.9, P - 0.15, 36.85, {alto: 0.9, color: 0x55595c, cada: 0.9});

  // ---------- stair / lift housing and roof equipment ----------
  caja(10.2, 16.8, TOP - 0.05, 21.0, 3.2, 9.5, 'ladrillo', 0xa98563);
  caja(10.0, 17.0, 21.0, 21.2, 3.0, 9.7, 'concreto', 0x8f8778);
  ventana('frente', 14.4, 16.2, TOP + 1.2, TOP + 2.4, 3.2, {vidrio: VID, marco: MARCO, nx: 2});
  pano('der', 5.5, 6.5, TOP + 0.05, TOP + 2.15, 16.83, 'metal', 0x55585a);
  caja(28.0, 32.5, TOP - 0.15, TOP + 2.2, 8.0, 13.0, 'concreto', BEIGE2);
  caja(27.9, 32.6, TOP + 2.2, TOP + 2.35, 7.9, 13.1, 'concreto', 0x8f8d85);
  caja(5.0, 7.0, TOP - 0.05, TOP + 1.0, 14.0, 16.0, 'metal', 0x9a9d9e);
  caja(19.5, 21.5, TOP - 0.05, TOP + 1.0, 15.0, 17.0, 'metal', 0x9a9d9e);
}
