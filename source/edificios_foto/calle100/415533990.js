export const medidas = { ancho: 15.2, fondo: 32, alto: 10.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaea, W2 = 0xdfe1e2, TEX = 0xd9dadb, GL = 0x3f566b, GD = 0x2a3a47;
  const FR = 0xd5d8da, DK = 0x3b3d40, ROOF = 0x8f9190, BAND = 2.9, H = 10.4, R = 9.75;
  const F = 0.2, XL = 0.1, XR = 15.1;

  // ---------- Main volume: recessed ground floor, two upper storeys ----------
  caja(XL, XR, 0, BAND, 2.0, 7.4, 'liso', W);
  caja(XL, 7.1, 0, BAND, 0.9, 2.0, 'liso', W);
  caja(9.3, XR, 0, BAND, 0.9, 2.0, 'liso', W);
  caja(XL, XR, BAND, R, F, 7.4, 'liso', W);
  caja(3.0, XR, 0, R, 7.4, 14.1, 'liso', W);

  // Parapets
  const t = 0.2;
  caja(XL, XR, R, H - 0.06, F, F + t, 'liso', W);
  caja(XR - t, XR, R, H - 0.06, F + t, 14.1, 'liso', W);
  caja(XL, XL + t, R, H - 0.06, F + t, 7.4, 'liso', W);
  caja(XL + t, 3.0 + t, R, H - 0.06, 7.4 - t, 7.4, 'liso', W);
  caja(3.0, 3.0 + t, R, H - 0.06, 7.4, 14.1, 'liso', W);
  caja(3.0 + t, XR - t, R, H - 0.06, 14.1 - t, 14.1, 'liso', W);
  // Thin dark coping
  caja(XL, XR, H - 0.06, H, F - 0.04, F + t, 'metal', 0x6d7072);
  caja(XR - t, XR + 0.04, H - 0.06, H, F + t, 14.1, 'metal', 0x6d7072);
  caja(XL, XL + t, H - 0.06, H, F + t, 7.4, 'metal', 0x6d7072);
  caja(XL + t, 3.0 + t, H - 0.06, H, 7.4 - t, 7.4, 'metal', 0x6d7072);
  caja(3.0, 3.0 + t, H - 0.06, H, 7.4, 14.1, 'metal', 0x6d7072);
  caja(3.0 + t, XR - t, H - 0.06, H, 14.1 - t, 14.1, 'metal', 0x6d7072);
  // Roof surface
  techo(XL + t, XR - t, F + t, 7.4 - t, R + 0.02, 'concreto', ROOF);
  techo(3.0 + t, XR - t, 7.4 - t, 14.1 - t, R + 0.02, 'concreto', ROOF);

  // ---------- Low rear volumes ----------
  caja(XL, XR, 0, 5.0, 14.1, 21.0, 'liso', W2);
  techo(XL + 0.1, XR - 0.1, 14.2, 20.9, 5.02, 'concreto', ROOF);
  caja(10.95, XR, 0, 4.2, 21.0, 31.95, 'liso', W2);
  techo(11.05, XR - 0.1, 21.1, 31.85, 4.22, 'concreto', ROOF);

  // ---------- Upper windows: wide / narrow / wide / narrow ----------
  const groups = [[0.45, 5.0], [5.3, 9.8], [10.1, 14.6]];
  const parts = [0, 0.39, 0.5, 0.89, 1];
  const floors = [[4.3, 5.6], [6.85, 8.15]];
  const strip = (cara, a, b, y0, y1, p) => {
    for (let k = 0; k < 4; k++) {
      ventana(cara, a + (b - a) * parts[k], a + (b - a) * parts[k + 1], y0, y1, p,
        { vidrio: GL, marco: FR, grosor: 0.05, saliente: 0.05 });
    }
  };
  for (const [y0, y1] of floors) {
    for (const [a, b] of groups) strip('frente', a, b, y0, y1, F);
    // continuous sill and slim head
    caja(XL, XR, y0 - 0.1, y0 - 0.01, F - 0.1, F, 'liso', 0xd2d4d5);
    caja(0.4, 14.65, y1 + 0.01, y1 + 0.06, F - 0.07, F, 'liso', W2);
  }
  // Open casements on the second storey
  for (const x of [9.8, 14.6]) {
    cuad([x, 4.32, F - 0.03], [x - 0.3, 4.32, F - 0.45], [x - 0.3, 5.58, F - 0.45], [x, 5.58, F - 0.03], 'vidrio', GL);
    cuad([x - 0.27, 4.32, F - 0.41], [x - 0.31, 4.32, F - 0.46], [x - 0.31, 5.58, F - 0.46], [x - 0.27, 5.58, F - 0.41], 'metal', FR);
  }
  // Faint panel joints in the tall parapet band
  for (let i = 1; i < 8; i++) {
    const x = XL + i * 1.875;
    pano('frente', x - 0.01, x + 0.01, 8.3, 10.3, F - 0.01, 'liso', 0xd3d5d6);
  }
  pano('frente', XL, XR, 9.24, 9.26, F - 0.01, 'liso', 0xd6d8d9);

  // ---------- Ground floor ----------
  // Piers up to the main facade plane
  for (const [a, b] of [[XL, 0.35], [3.6, 3.8], [5.5, 6.0], [10.0, 10.4], [14.6, XR]]) {
    caja(a, b, 0, BAND, F, 0.9, 'liso', W);
  }
  // Low kerbs under the shop glass
  caja(3.8, 5.5, 0, 0.12, 0.7, 0.9, 'concreto', 0x9b9c9a);
  caja(10.4, 14.6, 0, 0.12, 0.7, 0.9, 'concreto', 0x9b9c9a);
  // Left blank panel, then dark gate with diagonal slats
  pano('frente', 0.35, 2.2, 0, 2.85, 0.88, 'liso', 0xd9dbdc);
  caja(2.2, 3.6, 0, 2.85, 0.82, 0.9, 'metal', 0x4a4744);
  for (let c = 0.2; c < 4.15; c += 0.2) {
    const xa = Math.max(0, c - 2.75), xb = Math.min(1.4, c);
    if (xb - xa < 0.05) continue;
    cuad([2.2 + xa, c - xa, 0.8], [2.2 + xb, c - xb, 0.8],
      [2.2 + xb, c - xb + 0.06, 0.8], [2.2 + xa, c - xa + 0.06, 0.8], 'metal', 0x8b857d);
  }
  // Shop windows
  ventana('frente', 3.8, 5.5, 0.12, 2.85, 0.9, { vidrio: GD, marco: 0x9aa0a4, grosor: 0.06, nx: 2 });
  ventana('frente', 10.4, 14.6, 0.12, 2.85, 0.9, { vidrio: GD, marco: 0x9aa0a4, grosor: 0.06, nx: 3 });
  // Small notice on the large pane
  pano('frente', 12.75, 13.25, 1.45, 1.95, 0.82, 'liso', 0xd9dedf);
  pano('frente', 12.87, 13.13, 1.58, 1.82, 0.81, 'liso', 0x59636a);
  // Entrance: glazed flanks and a deeper doorway
  ventana('frente', 6.0, 7.1, 0.03, 2.85, 0.9, { vidrio: GD, marco: DK, grosor: 0.06 });
  ventana('frente', 9.3, 10.0, 0.03, 2.85, 0.9, { vidrio: GD, marco: DK, grosor: 0.06 });
  ventana('frente', 7.1, 9.3, 0.03, 2.3, 2.0, { vidrio: 0x18222a, marco: DK, grosor: 0.07, nx: 2 });
  caja(7.1, 9.3, 2.35, BAND, 0.85, 2.0, 'metal', 0x4b5054);
  techo(7.1, 9.3, 0.9, 2.0, 0.02, 'concreto', 0x85868a);

  // ---------- Logo ----------
  aviso('frente', 4.3, 9.1, 3.2, 4.15, F - 0.02, 'Salud Total', { fondo: W, tinta: 0x1f4096 });
  aviso('frente', 9.1, 9.75, 3.24, 3.52, F - 0.02, 'EPS', { fondo: W, tinta: 0x1f4096 });
  const zs = F - 0.03;
  cuad([4.2, 3.06, zs], [7.0, 3.09, zs], [7.0, 3.19, zs], [4.2, 3.08, zs], 'liso', 0xf0b23a);
  cuad([7.0, 3.09, zs], [9.9, 3.04, zs], [9.9, 3.06, zs], [7.0, 3.19, zs], 'liso', 0xf0b23a);
  cuad([5.0, 2.97, zs], [7.8, 2.95, zs], [7.8, 3.05, zs], [5.0, 2.99, zs], 'liso', 0xe58a2c);
  cuad([7.8, 2.95, zs], [10.2, 2.96, zs], [10.2, 2.98, zs], [7.8, 3.05, zs], 'liso', 0xe58a2c);
  // Floodlight above the right shop window
  caja(13.4, 13.46, 3.62, 3.7, -0.05, F, 'metal', DK);
  caja(13.28, 13.58, 3.6, 3.78, -0.22, -0.05, 'metal', DK);

  // ---------- Right side: blank rough render, smooth top band ----------
  const xt = XR + 0.02;
  cuad([xt, 0, 0.75], [xt, 0, 14.05], [xt, 9.7, 14.05], [xt, 8.85, 0.75], 'concreto', TEX);
  caja(XR, XR + 0.09, 0, 8.9, 0.95, 1.05, 'metal', 0xd4d6d7);
  for (const y of [1.5, 3.6, 5.7, 7.8]) caja(XR, XR + 0.1, y, y + 0.06, 0.91, 1.09, 'metal', 0xa9acae);
  caja(XR, XR + 0.08, 2.75, 3.0, 0.35, 0.65, 'metal', 0xb5b8ba);

  // ---------- Left side: third-storey strip, light-well windows ----------
  strip('izq', 0.9, 3.8, 6.85, 8.15, XL);
  strip('izq', 4.0, 6.9, 6.85, 8.15, XL);
  caja(XL - 0.07, XL, 6.75, 6.84, 0.8, 7.0, 'liso', 0xd2d4d5);
  for (const [y0, y1] of floors) {
    ventana('izq', 8.2, 10.4, y0, y1, 3.0, { vidrio: GL, marco: FR, nx: 2 });
    ventana('izq', 11.0, 13.2, y0, y1, 3.0, { vidrio: GL, marco: FR, nx: 2 });
  }

  // ---------- Back ----------
  rejilla(3.4, 14.7, 6.85, 8.15, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14.1, { vidrio: GL, marco: FR, nx: 3 });
  }, { margenX: 0.3, margenY: 0 });
  rejilla(0.6, 10.5, 1.1, 2.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 21.0, { vidrio: GL, marco: FR, nx: 2 });
  }, { margenX: 0.4, margenY: 0 });
  ventana('izq', 23, 25, 1.1, 2.4, 10.95, { vidrio: GL, marco: FR, nx: 2 });
  ventana('izq', 27, 29, 1.1, 2.4, 10.95, { vidrio: GL, marco: FR, nx: 2 });
}
