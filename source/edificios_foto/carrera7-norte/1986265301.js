export const medidas = { ancho: 60.7, fondo: 20, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 60.7, D = 20, H = 10.2;
  const BRICK = 0xa39582, BRICK2 = 0x968876, JOINT = 0x2b2c30;
  const SLATE = [0x55575d, 0x4e5056, 0x5b5d62, 0x52545b];
  const GLASS = 0x26313d, FRAME = 0x8b8f92, DARK = 0x1f2023, CONC = 0xb9b8b2;
  const XR = 55.7;      // right end of the recessed slate front
  const ZR = 0.6;       // recess depth
  const yBand = 7.95, yBeam = 8.75;

  // ---- main volume
  caja(0, W - 0.12, 0, 9.8, ZR, D, 'ladrillo', BRICK);
  techo(0.3, W - 0.4, ZR, D - 0.3, 9.82, 'concreto', 0x85837d);

  // ---- brick portal framing the front
  caja(0, 0.85, 0, H, 0, ZR, 'ladrillo', BRICK);
  caja(XR, W, 0, H, 0, ZR, 'ladrillo', BRICK);
  caja(0.85, XR, yBeam, H, 0, ZR, 'ladrillo', BRICK2);
  // dark steel edge under the beam
  caja(0.85, XR, yBeam - 0.07, yBeam, 0.03, ZR, 'metal', DARK);

  // ---- parapets
  caja(0, 0.3, 9.8, H, ZR, D, 'ladrillo', BRICK);
  caja(W - 0.42, W - 0.12, 9.8, H, ZR, D, 'ladrillo', BRICK);
  caja(0.3, W - 0.42, 9.8, H, D - 0.3, D, 'ladrillo', BRICK);
  // coping
  caja(0, W, H, 10.3, 0, 0.62, 'metal', 0x4a4742);
  caja(0, 0.34, H, 10.3, 0.62, D, 'metal', 0x4a4742);
  caja(W - 0.46, W, H, 10.3, 0.62, D, 'metal', 0x4a4742);
  caja(0.34, W - 0.46, H, 10.3, D - 0.34, D, 'metal', 0x4a4742);

  // ---- vertical window slot at the left of the slate wall
  const slot = [0, 2.6, 4.7, 6.7, yBeam - 0.07];
  for (let i = 0; i < 4; i++) {
    ventana('frente', 0.85, 1.38, slot[i], slot[i + 1], ZR - 0.02,
      { vidrio: GLASS, marco: FRAME, grosor: 0.04, saliente: 0.05 });
  }

  // ---- slate cladding of the front
  const xS = 1.38;
  caja(xS, XR, 0, yBand, 0.3, ZR, 'liso', JOINT);
  const dA = 27.35, dB = 31.0;
  rejilla(xS, XR, 0, yBand, 45, 13, (a0, a1, y0, y1, i, j) => {
    if (a1 > dA && a0 < dB && y0 < 2.4) return;
    pano('frente', a0 + 0.012, a1 - 0.012, y0 + 0.012, y1 - 0.012, 0.28,
      'liso', SLATE[(i * 7 + j * 5 + ((i * j) % 3)) % 4]);
  }, { margenX: 0, margenY: 0 });

  // ---- continuous clerestory: glass strip with louvres above
  const n = 32, step = (XR - xS) / n;
  for (let i = 0; i < n; i++) {
    const a = xS + i * step;
    ventana('frente', a, a + step, yBand, 8.45, ZR - 0.05,
      { vidrio: 0x3a4a5a, marco: FRAME, grosor: 0.035, saliente: 0.05 });
  }
  caja(xS, XR, 8.45, yBeam - 0.07, 0.42, ZR, 'metal', 0x2a2726);
  for (let k = 0; k < 3; k++) {
    caja(xS, XR, 8.47 + k * 0.07, 8.5 + k * 0.07, 0.36, 0.42, 'metal', 0x57504a);
  }

  // ---- glazed entrance, flush in the slate wall
  ventana('frente', dA, dB, 0, 2.45, 0.27,
    { vidrio: GLASS, marco: 0x3a3c3f, grosor: 0.07, saliente: 0.06, nx: 4, ny: 1 });
  caja(dA - 0.3, dB + 0.3, 2.45, 2.62, -0.7, 0.3, 'metal', 0x3a3c3f);

  // ---- low pale concrete volume at the left corner
  caja(0, 1.0, 0, 2.45, -0.8, 0, 'concreto', CONC);
  caja(0, 1.15, 2.45, 2.6, -0.95, 0, 'concreto', 0xcac9c3);

  // ---- right side: brick, dark slot, slate panel, brick edge
  const xc = W - 0.12;
  caja(xc, W, 0, H, ZR, 12.8, 'ladrillo', BRICK);
  caja(xc, W, 0, H, 19.1, D, 'ladrillo', BRICK);
  caja(xc, W, 9.6, H, 12.8, 13.8, 'ladrillo', BRICK);
  for (let i = 0; i < 4; i++) {
    ventana('der', 12.8, 13.8, i * 2.4, (i + 1) * 2.4, xc + 0.01,
      { vidrio: GLASS, marco: 0x3a3c3f, grosor: 0.05, saliente: 0.05 });
  }
  caja(xc, W - 0.04, 0, H, 13.8, 19.1, 'liso', JOINT);
  rejilla(13.8, 19.1, 0, H, 4, 17, (a0, a1, y0, y1, i, j) => {
    pano('der', a0 + 0.012, a1 - 0.012, y0 + 0.012, y1 - 0.012, W - 0.02,
      'liso', SLATE[(i * 7 + j * 5 + ((i * j) % 3)) % 4]);
  }, { margenX: 0, margenY: 0 });

  // ---- back: sober brick wall with a high window strip and service doors
  for (let i = 0; i < 12; i++) {
    const a = 3.2 + i * 4.6;
    ventana('fondo', a, a + 3.2, 6.9, 7.9, D - 0.06,
      { vidrio: GLASS, marco: 0x4a4c4f, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1 });
  }
  pano('fondo', 8, 10, 0, 2.4, D - 0.005 + 0.005, 'metal', 0x55575a);
  pano('fondo', 46, 49, 0, 2.8, D, 'metal', 0x55575a);

  // ---- roof equipment, kept below the parapet line
  caja(14, 17, 9.8, 10.25, 9, 11.5, 'metal', 0x9b9d9c);
  caja(38, 41.5, 9.8, 10.25, 10, 12.5, 'metal', 0x9b9d9c);
  for (let i = 0; i < 4; i++) {
    const a = 21 + i * 3.8;
    caja(a, a + 2, 9.8, 10.05, 6, 8, 'vidrio', 0x6f8390);
  }
}
