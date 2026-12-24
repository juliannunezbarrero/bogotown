export const medidas = { ancho: 15, fondo: 22.5, alto: 13.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9e6, W2 = 0xd9d9d5, DK = 0x2b2d30, GL = 0x3d4a52, GL2 = 0x9aa5a8, MR = 0x24262a, GR = 0x8b8d8a;
  const XL = 0.1, XM = 4.2, XR = 14.9, ZB = 18.5;

  // ---------- main front volume (glazing line is 1 m behind the bands) ----------
  caja(XM, XR, 0, 11.1, 1.0, ZB, 'liso', W);
  const bands = [[2.9, 4.1], [5.6, 6.8], [8.3, 9.5]];
  const leftBand = [1.0, 1.8, 2.8];
  bands.forEach(([b, t], i) => {
    // projecting white parapet band, wrapping the left corner
    caja(XM, XR, b, t, 0, 1.0, 'liso', W);
    caja(3.7, XM, b, t, 0, leftBand[i], 'liso', W);
    // dark shadow joint under the band and thin coping
    caja(3.75, XR - 0.02, b - 0.06, b, 0.06, 1.0, 'liso', 0x77787a);
    caja(3.68, XR, t, t + 0.05, -0.03, 0.2, 'liso', W2);
    // small wall lamps
    [6.4, 12.6].forEach(x => caja(x, x + 0.16, b + 0.45, b + 0.65, -0.12, 0, 'metal', DK));
  });

  // ---------- stepped, set-back left volume ----------
  caja(XL, XM, 0, 2.9, 2.5, ZB, 'liso', W2);
  caja(XL, XM, 2.9, 4.1, 1.0, ZB, 'liso', W);
  caja(XL, XM, 4.1, 5.6, 2.2, ZB, 'liso', W);
  caja(XL, XM, 5.6, 6.8, 1.8, ZB, 'liso', W);
  caja(XL, XM, 6.8, 8.3, 3.0, ZB, 'liso', W);
  caja(XL, XM, 8.3, 9.5, 2.8, ZB, 'liso', W);
  caja(XL, XM, 9.5, 11.2, 3.8, ZB, 'liso', W);
  caja(XL, XM, 11.2, 11.5, 3.3, ZB, 'liso', DK);

  ventana('frente', 0.4, 4.0, 4.15, 5.55, 2.2, {vidrio: GL, marco: MR, nx: 3, ny: 1});
  ventana('frente', 0.4, 4.0, 6.85, 8.2, 3.0, {vidrio: GL, marco: MR, nx: 3, ny: 1});
  // dark glazed box on the top floor, turning the corner
  ventana('frente', 0.15, 4.15, 9.52, 11.18, 3.8, {vidrio: 0x2c363c, marco: MR, nx: 4, ny: 1});
  ventana('izq', 3.85, 8.2, 9.52, 11.18, XL, {vidrio: 0x2c363c, marco: MR, nx: 4, ny: 1, saliente: 0.05});

  // ---------- front windows, three bays per floor ----------
  const rows = [[4.17, 5.5], [6.87, 8.2]];
  rows.forEach(([a, b], f) => {
    ventana('frente', 4.4, 6.2, a, b, 1.0, {vidrio: f ? GL2 : GL, marco: MR, nx: 2, ny: 1});
    ventana('frente', 6.25, 7.9, a, b, 1.0, {vidrio: GL, marco: MR, nx: 1, ny: 1});
    ventana('frente', 8.3, 11.1, a, b, 1.0, {vidrio: GL, marco: MR, nx: 3, ny: 1});
    ventana('frente', 11.6, 14.3, a, b, 1.0, {vidrio: GL, marco: MR, nx: 3, ny: 1});
  });
  ventana('frente', 5.0, 7.6, 9.57, 11.0, 1.0, {vidrio: GL, marco: MR, nx: 2, ny: 1});
  ventana('frente', 8.2, 9.2, 9.57, 11.0, 1.0, {vidrio: GL, marco: MR, nx: 1, ny: 1});
  ventana('frente', 9.25, 11.1, 9.57, 11.0, 1.0, {vidrio: GL2, marco: 0xd0d0cc, nx: 2, ny: 1});
  ventana('frente', 11.6, 14.3, 9.57, 11.0, 1.0, {vidrio: GL, marco: MR, nx: 3, ny: 1});

  // projecting partition on the top terrace, bay piers and right end wall
  caja(7.8, 7.98, 9.5, 11.1, 0.12, 1.0, 'liso', W);
  [[4.1, 5.6], [6.8, 8.3], [9.5, 11.1]].forEach(([a, b]) => {
    caja(11.25, 11.45, a, b, 0.65, 1.0, 'liso', W);
    caja(14.6, XR, a, b, 0.25, 1.0, 'liso', W);
  });
  // side windows where the front volume stands ahead of the left one
  ventana('izq', 1.15, 2.1, 4.17, 5.5, XM, {vidrio: GL, marco: MR});
  ventana('izq', 1.15, 2.85, 6.87, 8.2, XM, {vidrio: GL, marco: MR, nx: 2, ny: 1});
  ventana('izq', 1.15, 3.2, 9.57, 11.0, XM, {vidrio: GL, marco: MR, nx: 2, ny: 1});

  // ---------- flat roof with overhang and dark edge ----------
  caja(3.2, XR, 11.1, 11.42, -0.1, 3.3, 'liso', W);
  caja(XM, XR, 11.1, 11.42, 3.3, ZB, 'liso', W);
  caja(3.15, XR, 11.42, 11.56, -0.16, 3.3, 'metal', DK);
  techo(XM, XR, 3.3, ZB, 11.44, 'concreto', GR);
  techo(XL, XM, 3.35, ZB, 11.52, 'concreto', GR);
  // perimeter upstands
  caja(XR - 0.15, XR, 11.42, 11.75, 3.3, ZB, 'liso', W2);
  caja(XM, XR - 0.15, 11.42, 11.75, ZB - 0.15, ZB, 'liso', W2);
  caja(XL, XL + 0.15, 11.5, 11.75, 8.5, ZB, 'liso', W2);
  // stair head and skylight
  caja(5.6, 8.8, 11.42, 13.0, 11.5, 15.5, 'liso', W2);
  caja(5.5, 8.9, 13.0, 13.12, 11.4, 15.6, 'concreto', GR);
  pano('der', 12.6, 13.5, 11.46, 12.9, 8.82, 'metal', 0x55585a);
  caja(10.5, 12.7, 11.42, 11.8, 8.0, 10.5, 'metal', 0x9fa5a6);
  // TV aerials
  [[5.6, 4.6], [9.6, 5.2]].forEach(([x, z]) => {
    caja(x, x + 0.05, 11.42, 13.7, z, z + 0.05, 'metal', 0x808488);
    caja(x - 0.8, x + 0.85, 13.4, 13.44, z, z + 0.05, 'metal', 0x808488);
    for (let k = 0; k < 5; k++) {
      caja(x - 0.7 + k * 0.34, x - 0.67 + k * 0.34, 13.38, 13.46, z - 0.3, z + 0.35, 'metal', 0x808488);
    }
  });

  // ---------- ground floor ----------
  caja(XM, 11.0, 0, 0.35, 0.9, 1.0, 'concreto', 0x55565a);
  ventana('frente', 4.5, 7.4, 0.35, 2.7, 1.0, {vidrio: 0x28343a, marco: MR, nx: 3, ny: 1});
  ventana('frente', 7.5, 8.7, 0.05, 2.7, 1.0, {vidrio: 0x28343a, marco: MR, nx: 2, ny: 1});
  ventana('frente', 8.8, 10.9, 0.35, 2.7, 1.0, {vidrio: 0x28343a, marco: MR, nx: 2, ny: 1});
  ventana('frente', 0.4, 4.0, 0.3, 2.7, 2.5, {vidrio: 0x28343a, marco: MR, nx: 3, ny: 1});
  // piers
  caja(11.0, 11.35, 0, 2.9, 0.1, 1.0, 'liso', W2);
  caja(14.45, XR, 0, 2.9, 0.1, 1.0, 'liso', W2);
  caja(3.8, XM, 0, 2.9, 0.1, 1.0, 'liso', DK);
  caja(XL, 0.35, 0, 2.9, 1.1, 2.5, 'liso', W2);
  // grey-green shutter and entrance door on the right
  caja(11.35, 13.2, 0, 2.6, 0.85, 1.0, 'metal', 0x9aa39c);
  for (let k = 1; k < 9; k++) {
    caja(11.4, 13.15, k * 0.28, k * 0.28 + 0.03, 0.82, 0.85, 'metal', 0x7b847e);
  }
  ventana('frente', 13.35, 14.35, 0.03, 2.5, 1.0, {vidrio: GL, marco: 0x6d7274, nx: 1, ny: 1});

  // black awnings: main one, and one over the set-back left part
  const toldo = (x0, x1, y0, z0, y1, z1) => {
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', 0x1d1e21);
    caja(x0, x1, y1 - 0.25, y1 + 0.01, z1 - 0.03, z1 + 0.02, 'liso', 0x1d1e21);
    [x0, x1].forEach(x => cuad([x, y0, z0], [x, y1, z1], [x, y1 - 0.02, z0], [x, y1 - 0.02, z0], 'liso', 0x1d1e21));
  };
  toldo(3.75, 10.95, 3.0, 0, 2.45, -1.3);
  toldo(0.15, 3.7, 3.0, 1.0, 2.45, -0.4);

  // low terrace slabs, joined to the ground-floor walls, that carry the planters
  caja(3.8, 11.0, 0, 0.05, -0.85, 1.0, 'concreto', 0x77787a);
  caja(XL, 3.8, 0, 0.05, -0.55, 2.5, 'concreto', 0x77787a);
  // terrace planters, standing on the slabs
  caja(0.4, 3.4, 0.05, 0.65, -0.5, -0.05, 'concreto', 0x4a4b4b);
  caja(4.4, 7.2, 0.05, 0.65, -0.8, -0.35, 'concreto', 0x4a4b4b);
  caja(8.8, 10.8, 0.05, 0.65, -0.8, -0.35, 'concreto', 0x4a4b4b);
  [[0.45, 3.35, -0.45, -0.1], [4.45, 7.15, -0.75, -0.4], [8.85, 10.75, -0.75, -0.4]].forEach(([a, b, c, d]) =>
    caja(a, b, 0.65, 1.0, c, d, 'liso', 0x3f5a34));

  // ---------- back facade (inferred, same rhythm) ----------
  [[0.9, 2.4], [4.17, 5.5], [6.87, 8.2], [9.57, 11.0]].forEach(([a, b]) => {
    rejilla(0.5, 14.5, a, b, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.4, a1 - 0.4, y0, y1, ZB, {vidrio: GL, marco: MR, nx: 2, ny: 1});
    }, {margenX: 0, margenY: 0});
  });
}
