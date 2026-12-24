export const medidas = { ancho: 32.3, fondo: 15.1, alto: 23.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9593f, BR2 = 0x9c5039, BRD = 0x7d4030, BL = 0xcdc8ba, CO = 0xb9b5aa;
  const GL = 0x2b343a, GL2 = 0x3c474e, MA = 0x1d1d1e, COR = 0x8b877c;
  const F0 = 3.4, H = 2.85, N = 6, ZW = 0.45, XL = 3.9, XR = 32.2, ZB = 10.9;
  const TOP = 20.5, CY = 21.2, RY = 21.55;

  // box with a visible underside
  function cb(x0, x1, y0, y1, z0, z1, m, c){
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  }

  // ---------- MASSING ----------
  // low podium / terrace on the left
  caja(0.1, XL, 0, 3.6, 1.0, 15.0, 'ladrillo', BR);
  caja(0.1, 3.6, 3.6, 3.85, 1.0, 1.3, 'ladrillo', BRD);
  caja(0.1, 0.35, 3.6, 3.85, 1.3, 15.0, 'ladrillo', BRD);
  caja(0.35, 3.6, 3.6, 3.85, 14.75, 15.0, 'ladrillo', BRD);
  baranda('frente', 0.15, 3.55, 3.85, 1.15, {alto: 1.0, color: MA, cada: 0.2});
  baranda('izq', 1.15, 6, 3.85, 0.2, {alto: 1.0, color: MA, cada: 0.2});
  baranda('izq', 6, 14.9, 3.85, 0.2, {alto: 1.8, color: 0x4a2f27, cada: 0.25});
  // enclosed ground floor
  caja(XL, 16.9, 0, F0, ZW, ZB, 'ladrillo', BR);
  // recessed ground floor core behind the covered drive
  caja(16.9, 26.4, 0, 3.0, 5.5, ZB, 'ladrillo', BR2);
  caja(26.4, 30.2, 0, 3.0, 6.0, ZB, 'ladrillo', BR);
  // slab over the open ground floor
  cb(16.9, XR, 3.0, F0, 0.1, ZB, 'ladrillo', BRD);
  // upper storeys
  caja(XL, XR, F0, CY, ZW, ZB, 'ladrillo', BR);

  // ---------- GROUND FLOOR ----------
  cb(XL, 16.9, 3.0, F0, 0.1, ZW, 'ladrillo', BRD);
  const gw = [[4.6, 7.8], [8.3, 11.35], [12.15, 16.1]];
  for (const [a, b] of gw) {
    ventana('frente', a, b, 0.4, 2.95, ZW, {vidrio: GL, marco: MA, nx: 2, ny: 1});
    // frosted band on the lower panes
    for (let k = 0; k < 5; k++)
      pano('frente', a + 0.1, b - 0.1, 0.75 + k * 0.24, 0.85 + k * 0.24, ZW - 0.045, 'liso', 0x7d8583);
  }
  caja(XL, 16.9, 0, 0.32, 0.33, ZW, 'ladrillo', BR2);
  // pillars of the porte-cochere
  caja(19.6, 20.9, 0, 3.0, 0.1, 1.6, 'ladrillo', BR);
  caja(23.8, 26.4, 0, 3.0, 0.1, 1.5, 'ladrillo', BR);
  caja(30.1, XR, 0, 3.0, 0.1, 1.6, 'ladrillo', BR);
  caja(30.9, XR, 0, 3.0, 5.2, 6.6, 'ladrillo', BR);
  caja(30.2, XR, 0, 3.0, 9.4, ZB, 'ladrillo', BR);
  ventana('frente', 17.3, 19.6, 0, 2.7, 5.5, {vidrio: GL, marco: MA, nx: 2});
  ventana('frente', 20.6, 23.6, 0, 2.7, 5.5, {vidrio: GL, marco: MA, nx: 3});
  caja(26.9, 29.8, 0, 0.7, 5.9, 6.0, 'concreto', BL);
  aviso('frente', 24.3, 25.9, 2.25, 2.7, 0.07, 'Iroka', {fondo: BR, tinta: 0xd8c48c});
  aviso('frente', 24.7, 25.5, 1.8, 2.18, 0.07, '94', {fondo: BR, tinta: 0xd8c48c});
  aviso('frente', 24.6, 25.6, 1.42, 1.74, 0.07, '9-81', {fondo: BR, tinta: 0xd8c48c});

  // ---------- MAIN FACADE: PILASTERS ----------
  caja(11.4, 12.1, 0, TOP, 0, ZW, 'ladrillo', BR);
  caja(16.15, 16.9, 0, TOP, 0, ZW, 'ladrillo', BR);
  cb(19.5, 20.2, F0 - 0.4, TOP, 0, ZW, 'ladrillo', BR);
  cb(20.2, 20.9, F0 - 0.4, TOP, 0.08, ZW, 'ladrillo', BR);
  cb(29.9, 30.7, F0 - 0.4, TOP, 0, ZW, 'ladrillo', BR);
  // pale concrete strip at the right corner
  caja(30.7, XR, F0, TOP, 0.3, ZW, 'concreto', CO);
  for (let i = 0; i < N * 2; i++)
    pano('frente', 30.72, XR, F0 + i * H / 2, F0 + i * H / 2 + 0.03, 0.29, 'liso', 0x8f8c84);

  // ---------- MAIN FACADE: STOREYS ----------
  const bays = [[12.1, 16.15], [16.9, 19.5]];
  const RZ = 0.18;
  for (let i = 0; i < N; i++) {
    const f = F0 + i * H, w0 = f + 0.6, w1 = f + 2.7, r0 = f + 1.2;
    const prev = i === 0 ? f : f - 0.15;

    // glazed corner balcony with pale stone band
    const b0 = f - 0.1;
    cb(3.6, 11.4, b0, w0, -0.45, ZW, 'concreto', BL);
    cb(3.6, XL, b0, w0, ZW, 1.6, 'concreto', BL);
    ventana('frente', XL + 0.02, 11.38, w0, w1, ZW, {vidrio: GL, marco: MA, nx: 6, ny: 1});
    ventana('izq', ZW + 0.02, 1.58, w0, w1, XL, {vidrio: GL, marco: MA, nx: 1, ny: 1});
    baranda('frente', 3.7, 11.38, w0, -0.3, {alto: 0.85, color: MA, cada: 0.17});
    baranda('izq', -0.3, 1.58, w0, 3.7, {alto: 0.85, color: MA, cada: 0.17});

    // two framed bays between pilasters
    for (const [a, b] of bays) {
      cb(a, b, prev, w0, 0.14, ZW, 'ladrillo', BR2);
      ventana('frente', a + 0.02, b - 0.02, w0, w1, ZW, {vidrio: i > 3 ? GL2 : GL, marco: MA});
      caja(a + 0.05, b - 0.05, w0 + 0.5, w0 + 0.56, ZW - 0.08, ZW, 'metal', MA);
      const m = a < 14 ? a + 0.35 : b - 0.4;
      caja(m, m + 0.05, w0, w1, ZW - 0.08, ZW, 'metal', MA);
    }

    // right-hand brick wall: large, slot, large
    cb(20.9, 29.9, prev, r0, RZ, ZW, 'ladrillo', BR);
    caja(23.9, 24.9, r0, w1, RZ, ZW, 'ladrillo', BR);
    caja(25.5, 26.5, r0, w1, RZ, ZW, 'ladrillo', BR);
    caja(29.5, 29.9, r0, w1, RZ, ZW, 'ladrillo', BR);
    ventana('frente', 20.92, 23.88, r0, w1, ZW, {vidrio: i > 1 ? GL2 : GL, marco: MA});
    ventana('frente', 24.92, 25.48, r0, w1, ZW, {vidrio: GL, marco: MA});
    ventana('frente', 26.52, 29.48, r0, w1, ZW, {vidrio: i > 1 ? GL2 : GL, marco: MA});
    caja(21.25, 21.3, r0, w1, ZW - 0.08, ZW, 'metal', MA);
    caja(23.5, 23.55, r0, w1, ZW - 0.08, ZW, 'metal', MA);
    caja(29.1, 29.15, r0, w1, ZW - 0.08, ZW, 'metal', MA);

    // ---------- LEFT SIDE ----------
    ventana('izq', 4.2, 5.1, r0, w1, XL, {vidrio: GL, marco: MA});
    ventana('izq', 8.1, 8.5, r0, w1, XL, {vidrio: GL, marco: MA});
    // rear corner balcony
    cb(3.6, XL, b0, w0, 9.2, 11.15, 'concreto', BL);
    cb(XL, 10.5, b0, w0, ZB, 11.15, 'concreto', BL);
    ventana('izq', 9.25, ZB - 0.05, w0, w1, XL, {vidrio: GL, marco: MA, nx: 2});
    baranda('izq', 9.25, 11.1, w0, 3.68, {alto: 0.85, color: MA, cada: 0.25});

    // ---------- BACK ----------
    ventana('fondo', XL + 0.1, 10.4, w0, w1, ZB, {vidrio: GL, marco: MA, nx: 5});
    baranda('fondo', 3.7, 10.45, w0, 11.08, {alto: 0.85, color: MA, cada: 0.3});
    ventana('fondo', 11.9, 15.4, w0, w1, ZB, {vidrio: GL, marco: MA, nx: 2});
    ventana('fondo', 16.9, 19.4, w0, w1, ZB, {vidrio: GL, marco: MA, nx: 2});
    ventana('fondo', 21, 24, r0, w1, ZB, {vidrio: GL, marco: MA, nx: 2});
    ventana('fondo', 25, 25.6, r0, w1, ZB, {vidrio: GL, marco: MA});
    ventana('fondo', 26.6, 29.6, r0, w1, ZB, {vidrio: GL, marco: MA, nx: 2});

    // ---------- RIGHT SIDE ----------
    ventana('der', 3.2, 4.8, r0, w1, XR, {vidrio: GL, marco: MA, nx: 2});
    ventana('der', 6.0, 6.6, r0, w1, XR, {vidrio: GL, marco: MA});
    ventana('der', 7.8, 9.6, r0, w1, XR, {vidrio: GL, marco: MA, nx: 2});
  }
  // concrete return on the right side
  caja(XR, 32.26, F0, TOP, 0.3, 1.9, 'concreto', CO);
  // back pilasters and ground windows
  for (const x of [10.6, 15.8, 19.9, 30.1])
    caja(x, x + 0.8, 0, CY, ZB, 11.1, 'ladrillo', BR);
  for (const [a, b] of [[4.8, 9.8], [12, 15.4], [17, 19.4], [21.5, 24], [26.8, 29.4]])
    ventana('fondo', a, b, 0.9, 2.7, ZB, {vidrio: GL, marco: MA, nx: 2});

  // ---------- CROWN AND CORNICE ----------
  cb(3.7, XR, TOP - 0.15, TOP + 0.15, -0.02, ZW, 'ladrillo', BRD);
  cb(3.65, 32.25, TOP + 0.15, CY, -0.14, ZW, 'ladrillo', BR);
  cb(3.65, XL, TOP + 0.15, CY, ZW, 11.1, 'ladrillo', BR);
  cb(3.62, 32.28, CY, CY + 0.15, -0.26, 11.15, 'concreto', COR);
  cb(3.6, 32.3, CY + 0.15, RY, -0.4, 11.2, 'concreto', 0x9b978b);
  techo(3.9, 32.0, 0.2, 10.9, RY + 0.01, 'concreto', 0x8a8780);

  // ---------- LEFT SIDE CHIMNEY PILASTERS ----------
  for (const [a, b] of [[1.6, 3.2], [6.1, 7.4]]) {
    caja(3.62, 4.9, 3.6, 23.2, a, b, 'ladrillo', BR);
    cb(3.6, 5.0, 23.2, 23.35, a - 0.1, b + 0.1, 'ladrillo', BRD);
    cb(3.6, 5.08, 23.35, 23.55, a - 0.18, b + 0.18, 'concreto', COR);
  }
  // chimney at the end of the glazed parapet
  caja(19.3, 20.5, RY, 23.05, 0.2, 1.4, 'ladrillo', BR);
  cb(19.2, 20.6, 23.05, 23.2, 0.1, 1.5, 'ladrillo', BRD);
  cb(19.1, 20.7, 23.2, 23.4, 0.0, 1.6, 'concreto', COR);

  // ---------- GLAZED ROOF PARAPET ----------
  const GY = 22.9, GR = 0x9fb0b6;
  // front
  caja(3.75, 19.3, RY, RY + 0.1, 0, 0.1, 'metal', MA);
  caja(3.75, 19.3, GY - 0.1, GY, 0, 0.1, 'metal', MA);
  pano('frente', 3.8, 19.3, RY + 0.1, GY - 0.1, 0.05, 'vidrio', GR);
  pano('fondo', 3.8, 19.3, RY + 0.1, GY - 0.1, 0.06, 'vidrio', GR);
  for (let i = 0; i <= 13; i++) {
    const x = 3.75 + i * 1.19;
    caja(x, x + 0.07, RY, GY, 0, 0.1, 'metal', MA);
  }
  // left side, between the chimneys
  for (const [a, b] of [[0.1, 1.6], [3.2, 6.1], [7.4, 11.0]]) {
    caja(3.75, 3.85, RY, RY + 0.1, a, b, 'metal', MA);
    caja(3.75, 3.85, GY - 0.1, GY, a, b, 'metal', MA);
    pano('izq', a, b, RY + 0.1, GY - 0.1, 3.8, 'vidrio', GR);
    pano('der', a, b, RY + 0.1, GY - 0.1, 3.81, 'vidrio', GR);
    const n = Math.max(1, Math.round((b - a) / 1.2));
    for (let i = 0; i <= n; i++) {
      const z = a + (b - a - 0.07) * i / n;
      caja(3.75, 3.85, RY, GY, z, z + 0.07, 'metal', MA);
    }
  }
  // rear and right edges of the roof
  baranda('fondo', 3.85, 32.0, RY, 11.0, {alto: 1.0, color: MA, vidrio: GR});
  // set-back stair and lift housing
  caja(21.5, 26.5, RY, 23.1, 5.2, 9.2, 'ladrillo', BR2);
  cb(21.4, 26.6, 23.1, 23.25, 5.1, 9.3, 'concreto', COR);
  ventana('izq', 6.4, 7.4, RY + 0.02, 22.95, 21.5, {vidrio: GL, marco: MA});
}
