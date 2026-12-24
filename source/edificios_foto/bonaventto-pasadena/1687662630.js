export const medidas = { ancho: 8.8, fondo: 27.1, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9ec, W2 = 0xd9dadd, K = 0x1b1b20, F = 0x2a2733, G = 0x3a444c, BAR = 0xc9c9c6;
  const XL = 0.15, XR = 8.8, ZF = 1.0, ZM = 13, ZB = 27.0;

  // ---------- main volumes ----------
  caja(XL, XR, 0, 5.95, ZF, ZM, 'liso', W);
  caja(XL, XR, 0, 3.3, ZM, ZB, 'liso', W);

  // low gable roof over the two-storey volume
  const zr = 7, yr = 6.45;
  inclinado(XL, XR, 5.96, ZF, yr, zr, 'metal', 0x8d9092);
  inclinado(XL, XR, yr, zr, 5.96, ZM, 'metal', 0x8d9092);
  for (const x of [XL, XR]) {
    cuad([x, 5.95, zr], [x, 5.95, ZF], [x, yr, zr], [x, 5.95, ZM], 'liso', W);
  }
  // dark edge following the roof slope on the left side
  cuad([XL - 0.03, 5.85, ZF], [XL - 0.03, 6.0, ZF], [XL - 0.03, yr + 0.05, zr], [XL - 0.03, yr - 0.1, zr], 'liso', K);
  cuad([XL - 0.03, yr - 0.1, zr], [XL - 0.03, yr + 0.05, zr], [XL - 0.03, 6.0, ZM], [XL - 0.03, 5.85, ZM], 'liso', K);
  // roof box
  caja(4.4, 7.4, 5.9, 7.45, 7.2, 10.2, 'concreto', 0xc3c7cb);
  caja(4.35, 7.45, 7.4, 7.5, 7.15, 10.25, 'concreto', 0xaeb2b6);

  // ---------- main facade, upper floor ----------
  caja(XL, XR, 5.42, 6.0, 0.88, 1.05, 'liso', W);
  caja(XL - 0.05, XR, 5.98, 6.08, 0.82, 1.1, 'liso', K);
  caja(0.3, 8.55, 5.38, 5.48, 0.86, 1.02, 'liso', K);
  caja(0.3, 8.55, 3.86, 3.98, 0.86, 1.02, 'liso', K);
  caja(0.3, 0.42, 3.86, 5.48, 0.88, 1.02, 'liso', K);
  caja(8.4, 8.55, 3.86, 5.48, 0.88, 1.02, 'liso', K);

  function reja(a0, a1, y0, y1, n) {
    const s = (a1 - a0) / n;
    for (let i = 1; i < n; i++) {
      const x = a0 + i * s;
      caja(x - 0.012, x + 0.012, y0, y1, 0.92, 1.0, 'metal', BAR);
    }
    for (let i = 0; i < n; i++) {
      const y = y0 + (y1 - y0) * (i % 2 ? 0.35 : 0.68);
      caja(a0 + i * s, a0 + (i + 1) * s, y - 0.012, y + 0.012, 0.92, 1.0, 'metal', BAR);
    }
  }
  ventana('frente', 0.42, 3.9, 3.98, 5.38, ZF, {vidrio: G, marco: K, nx: 4, ny: 1});
  reja(0.5, 3.83, 4.05, 5.31, 18);
  ventana('frente', 6.3, 8.4, 3.98, 5.38, ZF, {vidrio: G, marco: K, nx: 3, ny: 1});
  reja(6.37, 8.33, 4.05, 5.31, 11);
  // ribbed white panel between the windows
  caja(3.9, 6.3, 3.98, 5.38, 0.95, 1.0, 'liso', W2);
  for (let i = 0; i < 20; i++) {
    const x = 3.93 + i * 0.12;
    caja(x, x + 0.07, 3.98, 5.38, 0.925, 0.96, 'liso', W);
  }
  // yellow notice in the left window
  caja(3.1, 3.8, 4.5, 5.12, 0.9, 0.98, 'liso', 0xd6cf2e);
  aviso('frente', 3.1, 3.8, 4.5, 5.12, 0.89, 'SE ARRIENDA', {fondo: 0xd6cf2e, tinta: 0x55551a});

  // ---------- main facade, ground floor behind the fence ----------
  ventana('frente', 0.6, 3.6, 0.8, 2.5, ZF, {vidrio: G, marco: K, nx: 4, ny: 1});
  ventana('frente', 4.1, 5.9, 0.05, 2.5, ZF, {vidrio: G, marco: K, nx: 2, ny: 2});
  ventana('frente', 6.4, 8.3, 0.8, 2.5, ZF, {vidrio: G, marco: K, nx: 3, ny: 1});

  // ---------- fenced front yard ----------
  const zf = -1.2, g0 = 3.9, g1 = 6.1;
  techo(XL, 8.75, zf, ZF, 0.03, 'concreto', 0x8b8883);
  caja(XL, g0, 0, 0.45, zf - 0.08, zf + 0.1, 'concreto', 0xd3d5d8);
  caja(g1, 8.75, 0, 0.45, zf - 0.08, zf + 0.1, 'concreto', 0xd3d5d8);
  caja(XL, XL + 0.15, 0, 0.45, zf, ZF, 'concreto', 0xd3d5d8);
  caja(8.6, 8.75, 0, 0.45, zf, ZF, 'concreto', 0xd3d5d8);
  for (let i = 0; i < 54; i++) {
    const x = 0.18 + i * 0.158;
    const gate = x > g0 - 0.05 && x < g1;
    caja(x, x + 0.105, gate ? 0.06 : 0.42, 2.62, zf - 0.02, zf + 0.02, 'metal', F);
  }
  for (let i = 0; i < 14; i++) {
    const z = zf + 0.06 + i * 0.155;
    caja(XL + 0.05, XL + 0.09, 0.42, 2.68, z, z + 0.1, 'metal', F);
    caja(8.66, 8.7, 0.42, 2.68, z, z + 0.1, 'metal', F);
  }
  for (const y of [0.55, 1.5, 2.5]) {
    caja(XL, 8.75, y, y + 0.05, zf + 0.01, zf + 0.06, 'metal', K);
    caja(XL + 0.08, XL + 0.13, y, y + 0.05, zf, ZF, 'metal', K);
    caja(8.62, 8.67, y, y + 0.05, zf, ZF, 'metal', K);
  }
  for (const x of [XL, g0 - 0.04, 5.0, g1 - 0.04, 8.67]) {
    caja(x, x + 0.08, 0, 2.76, zf - 0.04, zf + 0.05, 'metal', K);
  }
  caja(g0, g1, 0.04, 0.12, zf - 0.02, zf + 0.04, 'metal', K);
  caja(4.78, 4.96, 1.15, 1.33, zf - 0.05, zf, 'metal', 0x9a9aa0);

  // corrugated white canopy
  const n = 44, cx0 = 0.05, cs = (8.75 - cx0) / n;
  for (let i = 0; i < n; i++) {
    const a = cx0 + i * cs, b = a + cs;
    const ha = i % 2 ? 0.05 : 0, hb = i % 2 ? 0 : 0.05;
    cuad([a, 2.76 + ha, -1.45], [b, 2.76 + hb, -1.45], [b, 3.08 + hb, ZF], [a, 3.08 + ha, ZF], 'metal', i % 2 ? 0xe6e6e2 : 0xcfd0cd);
  }
  caja(XL, 8.75, 2.68, 2.77, zf - 0.03, zf + 0.04, 'metal', K);
  caja(XL, 8.75, 3.0, 3.07, 0.94, 1.0, 'metal', 0x77787a);

  // ---------- left side (side street), two-storey part ----------
  ventana('izq', 6.6, 12.2, 4.0, 5.4, XL, {vidrio: G, marco: K, nx: 7, ny: 1});
  caja(0.05, XL, 3.88, 3.98, 6.4, 12.4, 'liso', K);
  aviso('izq', 3.6, 7.2, 2.85, 3.4, XL - 0.03, 'OLATTO', {fondo: W, tinta: 0x222226});
  ventana('izq', 1.8, 3.2, 1.0, 2.4, XL, {vidrio: G, marco: K, nx: 2});
  caja(0.08, XL, 0, 2.5, 4.6, 5.8, 'metal', K);
  ventana('izq', 4.7, 5.7, 0.1, 2.4, XL - 0.05, {vidrio: 0x2b3238, marco: K, nx: 2, saliente: 0.04});
  ventana('izq', 7.4, 8.6, 1.0, 2.3, XL, {vidrio: G, marco: K, nx: 2});
  ventana('izq', 10.2, 11.8, 1.0, 2.3, XL, {vidrio: G, marco: K, nx: 2});

  // ---------- left side, one-storey veterinary shop ----------
  techo(XL, XR, ZM, ZB, 3.31, 'concreto', 0x85878a);
  caja(0.03, 0.3, 3.25, 3.42, ZM, ZB + 0.08, 'liso', K);
  caja(XL, XR, 3.25, 3.42, ZB - 0.15, ZB + 0.08, 'liso', K);
  caja(8.65, XR, 3.25, 3.42, ZM, ZB, 'liso', K);
  caja(0.09, XL, 2.12, 2.2, 18.6, 26.9, 'liso', W2);
  aviso('izq', 20.6, 25.8, 2.32, 2.95, XL - 0.03, 'Veterinaria', {fondo: W, tinta: 0x1d2f63});

  const cols = [[25.72, 26.8], [24.6, 25.64], [24.08, 24.52], [21.2, 22.24], [20.08, 21.12], [18.96, 20.0]];
  const alto = [0xa3a58f, 0x2f6fc0, 0x4d4a4c, 0x55707d, 0x4b5c62, 0x55707d];
  const bajo = [0x5d7a45, 0x4f6b3c, 0x3f8cc4, 0x4b5c62, 0x55707d, 0x4b5c62];
  for (let i = 0; i < cols.length; i++) {
    const c = cols[i];
    ventana('izq', c[0], c[1], 1.36, 2.08, XL, {vidrio: alto[i], marco: 0xf0f0f0, grosor: 0.05});
    ventana('izq', c[0], c[1], 0.54, 1.3, XL, {vidrio: bajo[i], marco: 0xf0f0f0, grosor: 0.05});
  }
  // simplified pet posters: cat, chihuahua, two small dogs
  caja(0.1, XL, 1.45, 1.88, 26.1, 26.38, 'liso', 0xd8cfbd);
  caja(0.1, XL, 1.42, 1.62, 24.88, 25.32, 'liso', 0xd9bd3a);
  caja(0.1, XL, 1.62, 1.95, 24.96, 25.24, 'liso', 0xb98f6c);
  caja(0.1, XL, 0.62, 0.98, 26.3, 26.56, 'liso', 0xc84a38);
  caja(0.1, XL, 0.62, 1.12, 25.88, 26.2, 'liso', 0xdedbd6);
  // glazed shop door
  ventana('izq', 22.32, 24.0, 0.04, 2.08, XL, {vidrio: 0x39434a, marco: 0xe4e4e4, nx: 2});
  // small projecting sign at the back corner
  caja(0.02, 0.2, 2.8, 3.24, 26.55, 26.95, 'liso', 0xf2f2f2);
  // remaining side windows towards the front
  ventana('izq', 14.2, 15.6, 1.0, 2.2, XL, {vidrio: G, marco: K, nx: 2});
  ventana('izq', 16.6, 17.7, 0.05, 2.2, XL, {vidrio: G, marco: K, nx: 2});

  // ---------- back ----------
  caja(XL, XR, 2.45, 2.52, ZB, ZB + 0.05, 'liso', W2);
  ventana('fondo', 0.75, 1.4, 1.4, 2.1, ZB, {vidrio: G, marco: K, nx: 4, ny: 2});
  ventana('fondo', 5.9, 6.9, 1.6, 2.2, ZB, {vidrio: G, marco: K, nx: 2, ny: 2});
  caja(7.8, 8.6, 0, 2.2, ZB, ZB + 0.05, 'liso', 0x8a5a33);
  // back of the upper storey, above the shop roof
  ventana('fondo', 1.2, 3.4, 4.1, 5.3, ZM, {vidrio: G, marco: K, nx: 3});
  ventana('fondo', 5.4, 7.6, 4.1, 5.3, ZM, {vidrio: G, marco: K, nx: 3});
  caja(XL, XR, 5.85, 6.0, ZM - 0.05, ZM + 0.08, 'liso', K);
}
