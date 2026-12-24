export const medidas = { ancho: 8.4, fondo: 13.3, alto: 4.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a5f49, WHITE = 0xe6e4dc, ROOF = 0x55534f, RIB = 0x6b6862;
  const GREEN = 0x1f4a38, GLASS = 0x39454a, STONE = 0x82735c;
  const X0 = 0.25, X1 = 8.35, XR = 2.25;
  const ZF = 1.35, ZM = 6.6, ZB = 13.1;
  const BASE = 1.05, WALL = 3.6, EAVE = 3.92, RIDGE = 4.7;

  // Raised garden terrace with its stone retaining wall
  caja(X0, X1, 0, BASE, 0.25, ZM, 'concreto', STONE);
  techo(X0 + 0.3, X1 - 0.05, 0.5, 1.0, BASE + 0.015, 'liso', 0x4c5e33);
  const tones = [0x8c7c63, 0x75684f, 0x978870, 0x6c604c, 0x84765f];
  for (let j = 0; j < 4; j++) {
    const y0 = 0.03 + j * 0.25;
    const off = (j % 2) * 0.22;
    for (let i = 0; i < 17; i++) {
      const a = Math.max(X0, X0 + i * 0.49 - off) + 0.015;
      const b = Math.min(X1, X0 + (i + 1) * 0.49 - off) - 0.015;
      if (b - a > 0.08) {
        caja(a, b, y0, y0 + 0.225, 0.215, 0.27, 'concreto', tones[(i * 3 + j * 2) % 5]);
      }
    }
    for (let i = 0; i < 12; i++) {
      const a = 0.28 + i * 0.52;
      pano('izq', a, a + 0.48, y0, y0 + 0.225, X0 - 0.015, 'concreto', tones[(i * 2 + j * 3) % 5]);
    }
  }
  caja(X0, X1, BASE, BASE + 0.08, 0.25, 0.5, 'concreto', 0x8f816a);

  // Brick volumes
  caja(X0, X1, BASE, EAVE - 0.02, ZF, ZM, 'ladrillo', BRICK);
  caja(XR, X1, 0, EAVE - 0.02, ZM, ZB, 'ladrillo', BRICK);

  // Oblique wall following the lot outline
  const ZD = 8.33;
  const slopeB = (RIDGE - EAVE) / (ZB - ZM);
  const YD = RIDGE - slopeB * (ZD - ZM);
  cuad([X0, 0, ZM], [XR, 0, ZD], [XR, YD, ZD], [X0, RIDGE, ZM], 'ladrillo', BRICK);

  // Gable ends
  const slopeF = (RIDGE - EAVE) / (ZM - 0.25);
  const yF = EAVE + slopeF * (ZF - 0.25);
  for (const x of [X0, X1]) {
    cuad([x, EAVE - 0.05, ZF], [x, EAVE - 0.05, ZM], [x, RIDGE, ZM], [x, yF, ZF], 'ladrillo', BRICK);
    cuad([x, WALL, 0.25], [x, RIDGE - 0.3, ZM], [x, RIDGE, ZM], [x, EAVE, 0.25], 'liso', WHITE);
  }
  for (const x of [XR, X1]) {
    cuad([x, EAVE - 0.05, ZM], [x, EAVE - 0.05, ZB], [x, EAVE, ZB], [x, RIDGE, ZM], 'ladrillo', BRICK);
  }
  // White verge boards, just outside the walls
  cuad([X0 - 0.02, WALL, 0.25], [X0 - 0.02, RIDGE - 0.3, ZM], [X0 - 0.02, RIDGE, ZM], [X0 - 0.02, EAVE, 0.25], 'liso', WHITE);
  cuad([X1 + 0.02, WALL, 0.25], [X1 + 0.02, RIDGE - 0.3, ZM], [X1 + 0.02, RIDGE, ZM], [X1 + 0.02, EAVE, 0.25], 'liso', WHITE);
  cuad([X1 + 0.02, RIDGE - 0.3, ZM], [X1 + 0.02, WALL, ZB], [X1 + 0.02, EAVE, ZB], [X1 + 0.02, RIDGE, ZM], 'liso', WHITE);

  // Deep porch eave and white fascia
  caja(X0, X1, WALL, EAVE - 0.02, 0.27, ZF + 0.02, 'liso', WHITE);
  caja(X0, X1, WALL - 0.06, EAVE - 0.04, 0.23, 0.32, 'liso', 0xf0eee7);
  caja(XR, X1, WALL, EAVE, ZB - 0.02, ZB + 0.08, 'liso', WHITE);

  // Low corrugated roof
  inclinado(X0, X1, EAVE, 0.23, RIDGE, ZM, 'concreto', ROOF);
  inclinado(XR, X1, RIDGE, ZM, EAVE, ZB + 0.08, 'concreto', ROOF);
  cuad([X0, RIDGE, ZM], [XR, RIDGE, ZM], [XR, YD, ZD], [(X0 + XR) / 2, (RIDGE + YD) / 2, (ZM + ZD) / 2], 'concreto', ROOF);
  for (let i = 0; i < 32; i++) {
    const a = X0 + 0.06 + i * 0.253;
    inclinado(a, a + 0.12, EAVE + 0.03, 0.23, RIDGE + 0.03, ZM, 'concreto', RIB);
    caja(a, a + 0.12, EAVE - 0.05, EAVE + 0.03, 0.215, 0.32, 'concreto', 0x3f3d3a);
    if (a > XR) {
      inclinado(a, a + 0.12, RIDGE + 0.03, ZM, EAVE + 0.03, ZB + 0.08, 'concreto', RIB);
    }
  }
  caja(X0, X1, RIDGE - 0.06, RIDGE + 0.06, ZM - 0.12, ZM + 0.1, 'concreto', 0x4a4845);

  // Slender white porch posts
  for (const x of [0.42, 2.85, 3.65, 5.9, 8.05]) {
    caja(x, x + 0.14, BASE, WALL + 0.02, 0.55, 0.69, 'liso', WHITE);
  }

  // Main facade: white-framed windows and green door
  const win = { vidrio: GLASS, marco: WHITE, grosor: 0.08, saliente: 0.06 };
  ventana('frente', 0.75, 2.55, 1.85, 3.35, ZF, { ...win, nx: 3, ny: 2 });
  ventana('frente', 3.0, 4.35, 1.85, 3.35, ZF, { ...win, nx: 2, ny: 2 });
  ventana('frente', 6.35, 7.85, 1.85, 3.35, ZF, { ...win, nx: 3, ny: 2 });
  for (const w of [[0.75, 2.55], [3.0, 4.35], [6.35, 7.85]]) {
    caja(w[0] - 0.08, w[1] + 0.08, 1.76, 1.85, ZF - 0.1, ZF + 0.02, 'concreto', 0xb9b2a4);
  }
  caja(4.8, 5.75, BASE, 3.35, ZF - 0.05, ZF + 0.02, 'liso', WHITE);
  caja(4.87, 5.68, BASE, 3.0, ZF - 0.08, ZF, 'liso', GREEN);
  ventana('frente', 4.87, 5.68, 3.03, 3.3, ZF - 0.05, { vidrio: GLASS, marco: WHITE, grosor: 0.04, saliente: 0.03 });
  for (let k = 0; k < 3; k++) {
    caja(4.99, 5.56, 1.2 + k * 0.6, 1.68 + k * 0.6, ZF - 0.1, ZF - 0.07, 'liso', 0x285a45);
  }
  caja(5.58, 5.62, 1.95, 2.1, ZF - 0.13, ZF - 0.07, 'metal', 0xb8b4a8);

  // Left side
  ventana('izq', 2.3, 3.7, 1.85, 3.3, X0, { ...win, nx: 2, ny: 2 });
  ventana('izq', 4.7, 5.9, 1.85, 3.3, X0, { ...win, nx: 2, ny: 2 });
  ventana('izq', 9.3, 10.6, 1.5, 2.9, XR, { ...win, saliente: 0.04, nx: 2, ny: 2 });
  ventana('izq', 11.4, 12.4, 1.5, 2.9, XR, { ...win, saliente: 0.04, nx: 2, ny: 2 });

  // Right side is a blank brick party wall; plain rear elevation
  ventana('fondo', 2.8, 4.3, 1.3, 2.8, ZB, { ...win, nx: 2, ny: 2 });
  ventana('fondo', 6.3, 7.8, 1.3, 2.8, ZB, { ...win, nx: 2, ny: 2 });
  caja(4.85, 5.75, 0, 2.3, ZB - 0.02, ZB + 0.06, 'liso', GREEN);
}
