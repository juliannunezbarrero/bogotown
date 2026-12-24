export const medidas = { ancho: 30.1, fondo: 13.9, alto: 21 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 30.1, LAD = 0xa66b4c, LAD2 = 0x9a6044, OSC = 0x7d4a35, CLARO = 0xb98058;
  const VID = 0x5d7078, VOSC = 0x26323c, MARCO = 0x25211f, VERDE = 0x3f6b58, CREMA = 0xc9b48e;
  const Y0 = 3.5, H = 2.8, N = 5, YR = 17.5;
  // box and its mirror image about the facade axis
  const M = (x0, x1, y0, y1, z0, z1, mat, col) => {
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    caja(W - x1, W - x0, y0, y1, z0, z1, mat, col);
  };
  const V = (a0, a1, y0, y1, p, o) => {
    ventana('frente', a0, a1, y0, y1, p, o);
    ventana('frente', W - a1, W - a0, y0, y1, p, o);
  };

  // ---------- main volumes ----------
  caja(0.9, 7.6, 0, Y0, 1.4, 11.4, 'ladrillo', LAD2);
  caja(7.6, 29.2, 0, Y0, 1.4, 13.15, 'ladrillo', LAD2);
  caja(0.3, 7.6, Y0, YR, 1.8, 11.4, 'ladrillo', LAD);
  caja(7.6, 29.8, Y0, YR, 1.8, 13.15, 'ladrillo', LAD);
  techo(0.3, 7.6, 1.8, 11.4, YR + 0.02, 'concreto', 0x8d8a84);
  techo(7.6, 29.8, 1.8, 13.15, YR + 0.02, 'concreto', 0x8d8a84);

  // facade relief
  M(1.8, 5.8, Y0, 18, 0.3, 1.8, 'ladrillo', LAD);        // wings
  M(5.7, 7.2, Y0, 18.15, -0.2, 1.8, 'ladrillo', LAD);    // large piers
  M(7.2, 7.6, Y0, 17.8, 1.2, 1.8, 'ladrillo', OSC);      // shadow slot
  M(7.6, 9.8, Y0, 17.95, 0.6, 1.85, 'ladrillo', LAD);    // small window bays
  M(9.8, 12.7, Y0, 18.05, 0.25, 1.85, 'ladrillo', LAD);  // balcony bays
  M(12.7, 13.1, Y0, 17.95, 0.6, 1.85, 'ladrillo', LAD2); // stepped folds
  M(13.1, 13.45, Y0, 17.95, 0.95, 1.85, 'ladrillo', LAD);
  caja(13.7, 16.4, Y0, 19.5, 1.5, 2.8, 'ladrillo', LAD); // central tower
  M(13.4, 13.9, Y0, 20.1, 1.1, 2.9, 'ladrillo', LAD);    // tower fins
  M(13.35, 13.95, 20.1, 20.22, 1.05, 2.95, 'ladrillo', OSC);

  // side and back parapets
  caja(0.3, 0.55, YR, 18, 1.8, 11.4, 'ladrillo', LAD);
  caja(29.55, 29.8, YR, 18, 1.8, 13.15, 'ladrillo', LAD);
  caja(0.55, 7.6, YR, 18, 11.15, 11.4, 'ladrillo', LAD);
  caja(7.6, 7.85, YR, 18, 11.15, 13.15, 'ladrillo', LAD);
  caja(7.85, 29.55, YR, 18, 12.9, 13.15, 'ladrillo', LAD);

  // ---------- chamfered corners ----------
  for (const s of [0, 1]) {
    const X = x => s ? W - x : x;
    const pt = (t, y, o) => [X(1.8 - 1.5 * t - 0.707 * o), y, 0.3 + 1.5 * t - 0.707 * o];
    const ch = (t0, t1, y0, y1, o, mat, col) =>
      cuad(pt(t0, y0, o), pt(t1, y0, o), pt(t1, y1, o), pt(t0, y1, o), mat, col);
    ch(0, 1, Y0, 18, 0, 'ladrillo', LAD);
    cuad(pt(0, 18, 0), pt(0.5, 18, 0), pt(1, 18, 0), [X(1.8), 18, 1.8], 'ladrillo', LAD2);
    cuad(pt(0, Y0, 0), pt(0.5, Y0, 0), pt(1, Y0, 0), [X(1.8), Y0, 1.8], 'concreto', CREMA);
    ch(0.01, 0.99, 17.62, 17.76, 0.03, 'ladrillo', OSC);
    for (let k = 0; k < N; k++) {
      const y = Y0 + k * H;
      ch(0.12, 0.88, y + 0.8, y + 2.3, 0.02, 'liso', MARCO);
      ch(0.155, 0.48, y + 0.87, y + 2.23, 0.05, 'vidrio', 0x82949a);
      ch(0.52, 0.845, y + 0.87, y + 2.23, 0.05, 'vidrio', 0x82949a);
      ch(0.05, 0.95, y + 0.66, y + 0.8, 0.1, 'ladrillo', OSC);
      cuad(pt(0.05, y + 0.8, 0), pt(0.95, y + 0.8, 0), pt(0.95, y + 0.8, 0.1), pt(0.05, y + 0.8, 0.1), 'ladrillo', OSC);
    }
  }

  // ---------- windows of the main facade ----------
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H;
    // wings: two windows per floor, only the outer one on the top floor
    const cols = k === N - 1 ? [[2.3, 3.75]] : [[2.3, 3.75], [4.2, 5.5]];
    for (const [a, b] of cols) {
      V(a, b, y + 0.8, y + 2.3, 0.3, {vidrio: VID, marco: MARCO, nx: 2});
      M(a - 0.08, b + 0.08, y + 0.66, y + 0.8, 0.18, 0.32, 'ladrillo', OSC);
      M(a - 0.05, b + 0.05, y + 2.3, y + 2.45, 0.25, 0.32, 'ladrillo', LAD2);
    }
    // small windows inside projecting brick surrounds
    const a = 8.2, b = 9.2, s0 = y + 1.05, s1 = y + 1.85;
    V(a, b, s0, s1, 0.6, {vidrio: VOSC, marco: MARCO, saliente: 0.04});
    M(a - 0.17, b + 0.17, s0 - 0.17, s0, 0.4, 0.62, 'ladrillo', CLARO);
    M(a - 0.17, b + 0.17, s1, s1 + 0.17, 0.4, 0.62, 'ladrillo', CLARO);
    M(a - 0.17, a, s0, s1, 0.4, 0.62, 'ladrillo', CLARO);
    M(b, b + 0.17, s0, s1, 0.4, 0.62, 'ladrillo', CLARO);
    // large windows with bar railings
    V(10.25, 12.25, y + 0.55, y + 2.3, 0.25, {vidrio: VID, marco: MARCO, nx: 2});
    M(10.1, 12.4, y + 0.4, y + 0.55, -0.05, 0.27, 'ladrillo', OSC);
    M(10.2, 12.3, y + 2.3, y + 2.45, 0.19, 0.27, 'ladrillo', LAD2);
    baranda('frente', 10.15, 12.35, y + 0.55, 0, {alto: 0.75, color: 0x1c1c1c, cada: 0.16});
    baranda('frente', W - 12.35, W - 10.15, y + 0.55, 0, {alto: 0.75, color: 0x1c1c1c, cada: 0.16});
  }
  // planted balcony
  caja(10.25, 12.25, Y0 + 3 * H + 0.55, Y0 + 3 * H + 0.95, 0.03, 0.17, 'liso', 0x40552b);

  // central strip of dark glass and medallion
  ventana('frente', 14.6, 15.5, 4.1, 16.7, 1.5, {vidrio: 0x18222e, marco: 0x2a2523, ny: 9});
  caja(14.72, 15.38, 17.45, 18.11, 1.42, 1.52, 'ladrillo', 0x77706a);
  cuad([15.05, 17.28, 1.41], [15.55, 17.78, 1.41], [15.05, 18.28, 1.41], [14.55, 17.78, 1.41], 'ladrillo', 0x8a6a55);
  caja(14.9, 15.2, 17.63, 17.93, 1.36, 1.43, 'liso', 0x59636b);

  // light downpipes beside the piers
  M(7.22, 7.32, Y0, 17.9, 1.05, 1.22, 'metal', 0xc9c2b8);
  M(5.6, 5.69, Y0, 17.6, 0.2, 0.32, 'metal', 0xc0b5a8);

  // ---------- cornices with brick dentils ----------
  const cornisa = (a0, a1, z, y) => {
    M(a0, a1, y - 0.12, y + 0.03, z - 0.1, z + 0.25, 'ladrillo', OSC);
    const n = Math.max(2, Math.round((a1 - a0) / 0.32)), p = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      M(a0 + (i + 0.25) * p, a0 + (i + 0.75) * p, y - 0.25, y - 0.12, z - 0.08, z + 0.02, 'ladrillo', OSC);
  };
  cornisa(1.8, 5.69, 0.3, 18);
  cornisa(5.7, 7.2, -0.2, 18.15);
  cornisa(7.6, 9.79, 0.6, 17.95);
  cornisa(9.8, 12.7, 0.25, 18.05);
  cornisa(13.9, 15.05, 1.5, 19.5);

  // ---------- setback penthouse and roof ----------
  caja(2.6, 27.5, YR, 19.2, 3.2, 10.5, 'ladrillo', LAD2);
  techo(2.6, 27.5, 3.2, 10.5, 19.22, 'metal', VERDE);
  for (const [a, b] of [[2.6, 4.6], [7.2, 13.4], [16.7, 22.9], [25.5, 27.5]]) {
    caja(a, b, YR, 17.95, 2.2, 3.2, 'liso', 0x35564a);
    inclinado(a, b, 17.95, 2.2, 19.22, 3.2, 'metal', VERDE);
    for (const x of [a, b])
      cuad([x, 17.95, 2.2], [x, 17.95, 3.2], [x, 19.22, 3.2], [x, 18.585, 2.7], 'metal', 0x35564a);
  }
  M(4.6, 7.2, YR, 19.3, 1.1, 3.6, 'ladrillo', LAD);
  cornisa(4.6, 7.2, 1.1, 19.35);
  V(4.95, 6.85, 18.2, 18.95, 1.1, {vidrio: VOSC, marco: MARCO, nx: 2});
  M(7.9, 9.6, YR, 18.95, 1.95, 3.2, 'metal', 0x2f4c41);
  V(8.0, 9.5, 18.05, 18.8, 1.95, {vidrio: VID, marco: 0x2f4c41, nx: 2});
  M(10.2, 12.4, YR, 18.9, 2.0, 3.2, 'metal', 0x2f4c41);
  V(10.3, 12.3, 17.9, 18.75, 2.0, {vidrio: VID, marco: 0x2f4c41, nx: 3});
  baranda('frente', 10, 12.5, 18.05, 0.45, {alto: 0.8, color: 0x222222, cada: 0.25});
  baranda('frente', W - 12.5, W - 10, 18.05, 0.45, {alto: 0.8, color: 0x222222, cada: 0.25});
  baranda('izq', 2.2, 11.1, 18, 0.42, {alto: 0.7, color: 0x2b3431, cada: 0.4});
  baranda('der', 2.2, 12.8, 18, 29.68, {alto: 0.7, color: 0x2b3431, cada: 0.4});
  // flues
  M(7.4, 7.62, YR, 20.7, 1.75, 1.97, 'metal', 0x9a7763);
  M(7.34, 7.68, 20.7, 20.9, 1.69, 2.03, 'metal', 0x4b4542);
  // rooftop stair and tank housing
  caja(13, 17.1, 19.2, 20.3, 6, 9.5, 'ladrillo', LAD2);
  techo(13, 17.1, 6, 9.5, 20.32, 'concreto', 0x8d8a84);

  // ---------- ground floor ----------
  caja(1.8, 28.3, 3.36, Y0, 0.3, 1.5, 'concreto', CREMA);
  cuad([1.8, 3.35, 0.3], [28.3, 3.35, 0.3], [28.3, 3.35, 1.4], [1.8, 3.35, 1.4], 'concreto', CREMA);
  for (const x of [5.7, W - 7.2])
    cuad([x, Y0, -0.2], [x + 1.5, Y0, -0.2], [x + 1.5, Y0, 0.3], [x, Y0, 0.3], 'concreto', CREMA);
  // brick steps
  caja(1.8, 28.3, 0, 0.15, -0.9, 1.4, 'ladrillo', 0x8f5a45);
  caja(1.8, 28.3, 0.15, 0.3, -0.5, 1.4, 'ladrillo', 0x9a624b);
  caja(1.8, 28.3, 0.3, 0.45, -0.1, 1.4, 'ladrillo', 0x8f5a45);
  // pillars with patterned tile strips
  for (const [a, b] of [[1.8, 2.6], [7.2, 8.1], [13.2, 13.9], [16.2, 16.9], [22.0, 22.9], [27.5, 28.3]]) {
    caja(a, b, 0.45, 3.36, 0.6, 1.4, 'ladrillo', LAD);
    const c = (a + b) / 2;
    pano('frente', c - 0.12, c + 0.12, 0.6, 2.85, 0.585, 'liso', 0x8d9aa8);
    for (let i = 0; i < 9; i++)
      pano('frente', c - 0.07, c + 0.07, 0.67 + i * 0.25, 0.8 + i * 0.25, 0.575, 'liso', 0x3d536f);
  }
  // shopfronts
  const local = (a, b, marco, nx, puerta) => {
    ventana('frente', a, b, 0.5, 2.8, 1.4, {vidrio: 0x34434a, marco, nx});
    ventana('frente', puerta, puerta + 1.5, 0.46, 2.65, 1.33, {vidrio: 0x161c20, marco, nx: 2});
  };
  local(2.6, 7.2, 0xb8b8b4, 4, 5.4);
  local(8.1, 13.2, 0xb8b8b4, 4, 8.6);
  local(16.9, 22.0, 0xc4c6c4, 4, 19.6);
  local(22.9, 27.5, 0x25232c, 4, 23.3);
  // residents' entrance
  ventana('frente', 13.95, 16.15, 0.46, 2.8, 1.4, {vidrio: 0x222b30, marco: 0x3a2a22, nx: 3});
  caja(13.9, 16.2, 2.85, 3.36, 1.1, 1.42, 'ladrillo', LAD2);
  // sign boxes
  const letrero = (a, b, col) => caja(a, b, 2.8, 3.36, 0.75, 1.42, 'liso', col);
  letrero(2.6, 7.2, 0xb3262a);
  letrero(8.1, 13.2, 0xb3262a);
  letrero(16.9, 22.0, 0xe2e6de);
  letrero(22.9, 27.5, 0x211d2e);
  aviso('frente', 2.75, 4.5, 2.85, 3.31, 0.73, 'MINIMARKET', {fondo: 0xc9372c, tinta: 0xfff2d8});
  aviso('frente', 4.7, 7.1, 2.85, 3.31, 0.73, 'BEBIDAS - LICORES', {fondo: 0xb3262a, tinta: 0xf0dcd2});
  aviso('frente', 8.2, 10.1, 2.85, 3.31, 0.73, 'MINIMARKET', {fondo: 0xc9372c, tinta: 0xfff2d8});
  aviso('frente', 10.4, 13.1, 2.85, 3.31, 0.73, 'LICORES', {fondo: 0xb3262a, tinta: 0xf0dcd2});
  aviso('frente', 17.1, 21.2, 2.85, 3.31, 0.73, 'DROGUERIA SG', {fondo: 0xe2e6de, tinta: 0x27382f});
  pano('frente', 21.35, 21.83, 3.0, 3.16, 0.73, 'liso', 0x2f9a48);
  pano('frente', 21.51, 21.67, 2.84, 3.32, 0.725, 'liso', 0x2f9a48);
  aviso('frente', 23.1, 27.3, 2.85, 3.31, 0.73, 'Natural Market', {fondo: 0x211d2e, tinta: 0xf0eee6});

  // ---------- side facades ----------
  // underside of the side overhangs
  cuad([0.3, Y0, 1.8], [0.9, Y0, 1.8], [0.9, Y0, 11.4], [0.3, Y0, 11.4], 'concreto', CREMA);
  cuad([29.2, Y0, 1.8], [29.8, Y0, 1.8], [29.8, Y0, 13.15], [29.2, Y0, 13.15], 'concreto', CREMA);
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H;
    ventana('izq', 6.2, 7.2, y + 1.0, y + 1.9, 0.3, {vidrio: VOSC, marco: MARCO});
    caja(0.2, 0.32, y + 0.85, y + 1.0, 6.05, 7.35, 'ladrillo', CLARO);
    caja(0.2, 0.32, y + 1.9, y + 2.05, 6.05, 7.35, 'ladrillo', CLARO);
    caja(0.2, 0.32, y + 1.0, y + 1.9, 6.05, 6.2, 'ladrillo', CLARO);
    caja(0.2, 0.32, y + 1.0, y + 1.9, 7.2, 7.35, 'ladrillo', CLARO);
    ventana('der', 6.2, 7.2, y + 1.0, y + 1.9, 29.8, {vidrio: VOSC, marco: MARCO});
    caja(29.78, 29.88, y + 0.85, y + 1.0, 6.05, 7.35, 'ladrillo', CLARO);
    caja(29.78, 29.88, y + 1.9, y + 2.05, 6.05, 7.35, 'ladrillo', CLARO);
  }
  ventana('izq', 2.4, 4.6, 0.5, 2.8, 0.9, {vidrio: 0x34434a, marco: 0xb8b8b4, nx: 2});

  // ---------- rear facade (inferred) ----------
  rejilla(8.2, 29.2, Y0, YR, 7, N, (a0, a1, y0) => {
    const c = (a0 + a1) / 2;
    ventana('fondo', c - 0.8, c + 0.8, y0 + 0.8, y0 + 2.25, 13.15, {vidrio: VID, marco: MARCO, nx: 2});
  });
  rejilla(0.9, 7.2, Y0, YR, 2, N, (a0, a1, y0) => {
    const c = (a0 + a1) / 2;
    ventana('fondo', c - 0.7, c + 0.7, y0 + 0.8, y0 + 2.25, 11.4, {vidrio: VID, marco: MARCO, nx: 2});
  });
  pano('fondo', 14, 15.2, 0, 2.3, 13.17, 'metal', 0x55504a);
}
