export const medidas = { ancho: 29.8, fondo: 18.0, alto: 19.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8623f, LAD2 = 0xb06a46, OSC = 0x3b4048, OSC2 = 0x2e3239;
  const GRIS = 0x55585c, VID = 0x34424d, CLARO = 0xaab4b8, MARCO = 0x24272b;
  const X0 = 0.78, X1 = 29.65, Z0 = 0.5, ZN = 13.4, ZB = 17.75;
  const XA = 21.12, XB = 25.48;
  const PB = 3.0, H = 2.85, YT = PB + 4 * H, YR = 17.3, YP = 17.85;

  // --- Volumes: brick body and dark top storey, with the rear light well
  const cuerpo = (y0, y1, e, mat, col) => {
    caja(X0 - e, X1 + e, y0, y1, Z0 - e, ZN, mat, col);
    caja(X0 - e, XA, y0, y1, ZN, ZB + e, mat, col);
    caja(XB, X1 + e, y0, y1, ZN, ZB + e, mat, col);
  };
  cuerpo(0, YT, 0, 'ladrillo', LAD);
  cuerpo(YT, YR, 0.05, 'liso', OSC);

  // Roof surface and parapets
  const yt = YR + 0.02, t = 0.2, a = X0 - 0.05, b = X1 + 0.05, f = Z0 - 0.05, g = ZB + 0.05;
  techo(a + t, b - t, f + t, ZN - t, yt, 'concreto', 0x77787a);
  techo(a + t, XA - t, ZN - t, g - t, yt, 'concreto', 0x77787a);
  techo(XB + t, b - t, ZN - t, g - t, yt, 'concreto', 0x77787a);
  caja(a, b, YR, YP, f, f + t, 'liso', OSC);
  caja(a, a + t, YR, YP, f + t, g, 'liso', OSC);
  caja(b - t, b, YR, YP, f + t, g, 'liso', OSC);
  caja(a + t, XA, YR, YP, g - t, g, 'liso', OSC);
  caja(XB, b - t, YR, YP, g - t, g, 'liso', OSC);
  caja(XA - t, XA, YR, YP, ZN - t, g - t, 'liso', OSC);
  caja(XB, XB + t, YR, YP, ZN - t, g - t, 'liso', OSC);
  caja(XA, XB, YR, YP, ZN - t, ZN, 'liso', OSC);

  // --- Projecting bay on the right of the main facade
  const B0 = 20.15, B1 = 25.0, ZP = -0.1;
  caja(B0, B1, PB, YT, ZP, Z0, 'ladrillo', LAD2);
  caja(B0 - 0.05, B1 + 0.05, YT, YP + 0.15, ZP - 0.05, Z0 + 0.1, 'liso', OSC);

  // --- Main facade: brick storeys
  for (let i = 0; i < 4; i++) {
    const y = PB + i * H, w0 = y + 0.95, w1 = y + 2.4;
    // dark slab lines tying the wide windows together
    caja(7.3, B0, y - 0.1, y + 0.14, Z0 - 0.16, Z0, 'concreto', GRIS);
    caja(B0 - 0.05, B1 + 0.05, y - 0.1, y + 0.14, ZP - 0.1, ZP + 0.1, 'concreto', GRIS);

    ventana('frente', 4.9, 6.9, w0, w1, Z0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 7.5, 12.0, w0, w1, Z0, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('frente', 13.2, 15.7, y + 0.75, w1, Z0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 16.3, 19.8, y + 0.75, w1, Z0, {vidrio: i % 2 ? CLARO : VID, marco: MARCO, nx: 3});
    ventana('frente', B0 + 0.2, B1 - 0.2, w0 + 0.1, w1, ZP, {vidrio: i === 2 ? VID : CLARO, marco: MARCO, nx: 3});
    ventana('frente', 25.3, 25.95, w0, w1, Z0, {vidrio: VID, marco: MARCO});
    ventana('frente', 26.7, 27.4, w0, w1, Z0, {vidrio: VID, marco: MARCO});
    // sills and lintels
    caja(4.8, 7.0, w0 - 0.12, w0, Z0 - 0.1, Z0, 'concreto', GRIS);
    caja(7.4, 12.1, w0 - 0.14, w0, Z0 - 0.14, Z0, 'concreto', GRIS);
    caja(13.1, 19.9, y + 0.61, y + 0.75, Z0 - 0.14, Z0, 'concreto', GRIS);
    caja(13.1, 19.9, w1, w1 + 0.12, Z0 - 0.1, Z0, 'concreto', GRIS);
    // dark pier between the paired windows
    pano('frente', 15.7, 16.3, y + 0.75, w1, Z0 - 0.02, 'liso', OSC2);
  }

  // Main facade: dark top storey
  {
    const p = Z0 - 0.05, y0 = YT + 0.95, y1 = YT + 2.3;
    ventana('frente', 4.9, 6.9, y0, y1, p, {vidrio: CLARO, marco: MARCO, nx: 2});
    ventana('frente', 7.5, 12.0, y0 + 0.3, y1, p, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('frente', 13.2, 15.7, y0, y1, p, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 16.3, 19.8, y0, y1, p, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('frente', B0 + 0.2, B1 - 0.2, y0 + 0.2, y1, ZP - 0.05, {vidrio: CLARO, marco: MARCO, nx: 3});
    ventana('frente', 25.35, 25.95, y0, y1, p, {vidrio: VID, marco: MARCO});
    ventana('frente', 26.7, 27.4, y0, y1, p, {vidrio: VID, marco: MARCO});
    caja(a, B0 - 0.05, YT - 0.08, YT + 0.1, p - 0.07, p, 'liso', OSC2);
    caja(B1 + 0.05, b, YT - 0.08, YT + 0.1, p - 0.07, p, 'liso', OSC2);
  }

  // Main facade: ground floor
  caja(X0, 7.3, PB - 0.15, PB + 0.1, Z0 - 0.12, Z0, 'concreto', GRIS);
  caja(B1 + 0.05, X1, PB - 0.15, PB + 0.1, Z0 - 0.12, Z0, 'concreto', GRIS);
  caja(X0, X1, 0, 0.4, Z0 - 0.06, Z0, 'concreto', 0x6b6b69);
  [[4.9, 6.9, 2], [7.5, 12.0, 3], [13.2, 15.7, 2], [16.3, 19.8, 3], [20.35, 24.8, 3], [26.0, 27.4, 1]].forEach(v => {
    ventana('frente', v[0], v[1], 0.75, 2.55, Z0, {vidrio: VID, marco: MARCO, nx: v[2]});
  });

  // --- Left facade: four window columns and entrance
  const izq = [[1.9, 4.5, 2], [6.0, 8.3, 2], [10.0, 12.1, 2], [14.0, 16.3, 2]];
  for (let i = 0; i < 5; i++) {
    const y = PB + i * H, p = i === 4 ? X0 - 0.05 : X0;
    izq.forEach((v, j) => {
      ventana('izq', v[0], v[1], y + 0.9, y + 2.35, p,
        {vidrio: (i + j) % 3 === 0 ? CLARO : VID, marco: MARCO, nx: v[2], saliente: 0.04});
      if (i < 4) pano('izq', v[0] - 0.1, v[1] + 0.1, y + 0.76, y + 0.9, X0 - 0.02, 'concreto', GRIS);
    });
    if (i < 4) pano('izq', Z0, ZB, y - 0.1, y + 0.1, X0 - 0.015, 'concreto', GRIS);
  }
  pano('izq', Z0, ZB, 0, 0.4, X0 - 0.015, 'concreto', 0x6b6b69);
  ventana('izq', 1.9, 4.5, 0.8, 2.5, X0, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
  ventana('izq', 6.0, 8.3, 0.8, 2.5, X0, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
  pano('izq', 9.4, 12.8, 0, 2.88, X0 - 0.025, 'liso', OSC);
  ventana('izq', 10.0, 12.2, 0.05, 2.4, X0 - 0.03, {vidrio: VID, marco: 0x8b8e90, nx: 2, saliente: 0.04});
  pano('izq', 13.7, 16.8, 0.05, 2.5, X0 - 0.025, 'metal', 0x6a6e72);

  // --- Right side: mostly blank party wall with small service windows
  for (let i = 0; i < 5; i++) {
    const y = PB + i * H, p = i === 4 ? X1 + 0.05 : X1;
    [5.2, 11.2].forEach(z => {
      ventana('der', z, z + 0.9, y + 1.1, y + 2.3, p, {vidrio: VID, marco: MARCO, saliente: 0.04});
    });
    if (i < 4) pano('der', Z0, ZB, y - 0.08, y + 0.08, X1 + 0.015, 'concreto', GRIS);
  }

  // --- Back and light well
  for (let i = 0; i < 6; i++) {
    const y = i === 0 ? 0 : PB + (i - 1) * H, p = i === 5 ? ZB + 0.05 : ZB;
    [[2.2, 4.8], [6.6, 9.8], [11.6, 14.2], [16.2, 19.2]].forEach((v, j) => {
      ventana('fondo', v[0], v[1], y + 0.95, y + 2.35, p,
        {vidrio: (i + j) % 4 === 1 ? CLARO : VID, marco: MARCO, nx: 2, saliente: 0.04});
    });
    ventana('fondo', 26.6, 28.6, y + 0.95, y + 2.35, p, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
    ventana('fondo', 22.4, 24.2, y + 1.0, y + 2.3, ZN, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
    if (i > 0 && i < 5) {
      pano('fondo', X0, XA, y - 0.08, y + 0.08, ZB + 0.015, 'concreto', GRIS);
      pano('fondo', XB, X1, y - 0.08, y + 0.08, ZB + 0.015, 'concreto', GRIS);
    }
  }

  // --- Rooftop: lift and stair housings, vents, aerials
  caja(10.7, 15.4, YR, 19.1, 3.0, 8.0, 'liso', OSC);
  caja(10.55, 15.55, 19.1, 19.25, 2.85, 8.15, 'liso', OSC2);
  ventana('frente', 11.4, 14.7, 18.1, 18.8, 3.0, {vidrio: VID, marco: MARCO, nx: 3});
  caja(5.0, 8.0, YR, 18.5, 3.2, 6.5, 'liso', 0x464b53);
  caja(17.5, 19.3, YR, 18.2, 8.5, 10.5, 'concreto', 0x85868a);
  caja(4.2, 4.32, YR, 19.3, 4.0, 4.12, 'metal', 0x777a7d);
  caja(9.3, 9.65, YR, 18.6, 5.0, 5.35, 'metal', 0x8b8e90);
  caja(22.6, 22.68, YR, 19.2, 5.0, 5.08, 'metal', 0x777a7d);
}
