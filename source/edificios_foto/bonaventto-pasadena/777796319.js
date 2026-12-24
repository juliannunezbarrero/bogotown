export const medidas = { ancho: 8.9, fondo: 22.0, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xf1f1ee, W2 = 0xe6e6e2, COP = 0x9a9a96, ROOF = 0x8f8d88;
  const DOOR = 0xe9e8e2, LINE = 0xc9c8c1, MARCO = 0xdfe1dd;
  const GL = 0x8f9c99, DARK = 0x59625f, BLIND = 0xb4bdb9, MET = 0x4a4c4e;

  // horizontal soffit under overhangs
  const sofito = (x0, x1, z0, z1, y) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', W2);

  // ---------- MASSING ----------
  // main two-storey body
  caja(0, 8.9, 0, 5.3, 1.15, 16.4, 'liso', W);
  techo(0.15, 8.75, 1.4, 16.25, 5.32, 'concreto', ROOF);

  // single-storey rear wings, stepped like the lot
  caja(3.05, 6.0, 0, 2.9, 16.4, 19.8, 'liso', W);
  techo(3.15, 6.0, 16.45, 19.7, 2.92, 'concreto', ROOF);
  caja(6.0, 8.9, 0, 2.9, 16.4, 21.75, 'liso', W);
  techo(6.05, 8.8, 16.45, 21.65, 2.92, 'concreto', ROOF);
  caja(3.05, 6.0, 2.9, 3.0, 19.65, 19.8, 'liso', COP);
  caja(6.0, 8.9, 2.9, 3.0, 21.6, 21.75, 'liso', COP);

  // left bay: body and projecting fascia box
  caja(0, 3.0, 0, 5.0, 0.87, 1.15, 'liso', W);
  caja(0, 3.05, 5.0, 5.55, 0.62, 1.4, 'liso', W);
  sofito(0, 3.05, 0.62, 1.15, 4.995);
  caja(0, 3.05, 5.55, 5.61, 0.61, 1.42, 'liso', COP);

  // recessed central wall parapet
  caja(3.05, 4.2, 5.3, 5.78, 1.15, 1.4, 'liso', W);
  caja(3.05, 4.2, 5.78, 5.84, 1.12, 1.42, 'liso', COP);

  // ground floor behind door and garage
  caja(4.3, 8.9, 0, 2.55, 0.75, 1.15, 'liso', W);

  // right-hand window bay, upper floor
  caja(4.3, 6.65, 2.5, 5.0, 0.55, 1.15, 'liso', W);
  sofito(4.3, 6.65, 0.55, 0.75, 2.495);
  caja(4.18, 6.65, 5.0, 5.8, 0.33, 1.4, 'liso', W);
  sofito(4.18, 6.65, 0.33, 1.15, 4.995);
  caja(4.16, 6.65, 5.8, 5.86, 0.31, 1.42, 'liso', COP);

  // tall blank wall on the right
  caja(6.65, 8.9, 2.5, 6.03, 0.4, 1.4, 'liso', W);
  sofito(6.65, 8.9, 0.4, 0.75, 2.495);
  caja(6.63, 8.9, 6.03, 6.09, 0.38, 1.42, 'liso', COP);
  caja(8.72, 8.9, 0, 2.5, 0.4, 0.75, 'liso', W);

  // perimeter parapets
  caja(0, 0.15, 5.3, 5.55, 1.4, 16.4, 'liso', W);
  caja(0, 0.17, 5.55, 5.6, 1.42, 16.4, 'liso', COP);
  caja(8.75, 8.9, 5.3, 5.55, 1.4, 16.4, 'liso', W);
  caja(8.73, 8.9, 5.55, 5.6, 1.42, 16.4, 'liso', COP);
  caja(0.15, 8.75, 5.3, 5.55, 16.25, 16.4, 'liso', W);
  caja(0.17, 8.73, 5.55, 5.6, 16.23, 16.4, 'liso', COP);

  // ---------- LEFT UPPER WINDOW ----------
  const fl = 0.87;
  ventana('frente', 0.1, 2.92, 3.2, 4.68, fl, {vidrio: GL, marco: MARCO, grosor: 0.06});
  ventana('frente', 0.1, 0.52, 4.68, 4.97, fl, {vidrio: GL, marco: MARCO, grosor: 0.05});
  ventana('frente', 0.52, 2.55, 4.68, 4.97, fl, {vidrio: DARK, marco: MARCO, grosor: 0.04});
  ventana('frente', 2.55, 2.92, 4.68, 4.97, fl, {vidrio: GL, marco: MARCO, grosor: 0.05});
  for (let i = 1; i < 12; i++) {
    const y = 3.24 + i * 0.118;
    caja(0.17, 2.85, y, y + 0.014, fl - 0.035, fl + 0.01, 'liso', BLIND);
  }
  caja(0.02, 3.0, 3.12, 3.2, 0.78, 0.9, 'liso', W2);

  // ---------- RIGHT UPPER WINDOW ----------
  const fr = 0.55;
  ventana('frente', 4.34, 6.08, 3.2, 4.96, fr, {vidrio: GL, marco: MARCO, grosor: 0.06});
  ventana('frente', 6.08, 6.6, 3.2, 4.58, fr, {vidrio: GL, marco: MARCO, grosor: 0.08});
  ventana('frente', 6.08, 6.6, 4.58, 4.96, fr, {vidrio: GL, marco: MARCO, grosor: 0.06});
  ventana('izq', 0.58, 1.12, 3.2, 4.96, 4.3, {vidrio: GL, marco: MARCO, grosor: 0.04, saliente: 0.04});
  for (let i = 1; i < 21; i++) {
    const y = 3.24 + i * 0.08;
    caja(4.41, 6.01, y, y + 0.014, fr - 0.035, fr + 0.01, 'liso', BLIND);
    if (y < 4.48) caja(6.17, 6.51, y, y + 0.014, fr - 0.035, fr + 0.01, 'liso', BLIND);
  }
  caja(4.28, 6.65, 3.12, 3.2, 0.46, 0.58, 'liso', W2);

  // ---------- GROUND FLOOR ----------
  // living-room window behind the hedge
  ventana('frente', 0.4, 2.65, 0.8, 2.3, fl, {vidrio: GL, marco: MARCO, nx: 3});
  caja(0.35, 2.7, 0.72, 0.8, 0.79, 0.9, 'liso', W2);

  const g = 0.75;
  // entrance door
  caja(4.5, 5.42, 0, 2.42, g - 0.05, g, 'liso', LINE);
  caja(4.57, 5.35, 0.06, 2.36, g - 0.08, g, 'liso', DOOR);
  caja(4.72, 4.8, 1.62, 1.74, g - 0.11, g - 0.05, 'metal', 0x6b6455);
  caja(5.24, 5.29, 0.98, 1.16, g - 0.13, g - 0.05, 'metal', 0x8b8b86);
  caja(4.4, 5.5, 0, 0.06, g - 0.3, g, 'concreto', 0xb9b4a8);

  // garage: folding panelled leaves with vertical glazed slots
  caja(5.5, 8.7, 0, 2.42, g - 0.03, g, 'liso', LINE);
  const leaves = [[5.54, 5.98], [6.02, 7.0], [7.04, 7.84], [7.88, 8.66]];
  const slots = [2, 5, 4, 4];
  for (let k = 0; k < leaves.length; k++) {
    const a = leaves[k][0], b = leaves[k][1], n = slots[k];
    caja(a, b, 0.05, 2.38, g - 0.07, g, 'liso', DOOR);
    const m = 0.09, step = (b - a - 2 * m) / n;
    for (let i = 0; i < n; i++) {
      const s = a + m + i * step;
      pano('frente', s + 0.02, s + step - 0.02, 1.25, 2.18, g - 0.08, 'vidrio', DARK);
      caja(s - 0.008, s + 0.008, 0.15, 1.18, g - 0.08, g - 0.05, 'liso', LINE);
    }
    caja(a + 0.05, b - 0.05, 1.19, 1.23, g - 0.09, g - 0.05, 'liso', W2);
  }
  caja(5.92, 5.97, 0.95, 1.13, g - 0.11, g - 0.05, 'metal', 0x6d6e6c);

  // house number above the door
  aviso('frente', 4.42, 5.2, 2.62, 2.84, fr - 0.015, '47A10', {fondo: W, tinta: 0x55524a});

  // ---------- BACK ----------
  ventana('fondo', 0.6, 2.5, 3.5, 4.9, 16.4, {vidrio: GL, marco: MARCO, nx: 2});
  ventana('fondo', 3.6, 5.3, 3.5, 4.9, 16.4, {vidrio: GL, marco: MARCO, nx: 2});
  ventana('fondo', 6.5, 8.3, 3.5, 4.9, 16.4, {vidrio: GL, marco: MARCO, nx: 2});
  ventana('fondo', 0.5, 2.6, 0.1, 2.3, 16.4, {vidrio: GL, marco: MARCO, nx: 3});
  ventana('fondo', 3.6, 5.4, 0.9, 2.3, 19.8, {vidrio: GL, marco: MARCO, nx: 2});
  ventana('fondo', 6.6, 8.3, 0.9, 2.3, 21.75, {vidrio: GL, marco: MARCO, nx: 2});

  // ---------- ROOFTOP ----------
  // small service box with satellite dish
  caja(4.55, 5.4, 5.3, 6.4, 2.6, 3.6, 'liso', W);
  caja(4.51, 5.44, 6.4, 6.46, 2.56, 3.64, 'liso', COP);
  caja(4.98, 5.02, 6.46, 6.78, 3.0, 3.04, 'metal', MET);
  cuad([4.8, 6.55, 2.88], [5.2, 6.6, 2.88], [5.25, 6.9, 3.12], [4.85, 6.85, 3.12], 'metal', 0x777a7c);
  caja(4.72, 5.0, 6.62, 6.65, 3.0, 3.03, 'metal', MET);
  caja(4.7, 4.73, 6.62, 6.82, 3.0, 3.03, 'metal', MET);

  // skylight and tank housing further back
  caja(3.7, 5.2, 5.3, 5.65, 7.5, 9.0, 'liso', W2);
  techo(3.8, 5.1, 7.6, 8.9, 5.67, 'vidrio', GL);
  caja(6.6, 8.0, 5.3, 6.4, 11.5, 13.0, 'liso', W);
  caja(6.56, 8.04, 6.4, 6.46, 11.46, 13.04, 'liso', COP);

  // left mast
  caja(1.3, 1.34, 5.3, 7.0, 1.7, 1.74, 'metal', MET);

  // yagi aerials
  const yagi = (x0, x1, y, z) => {
    const c = (x0 + x1) / 2;
    caja(c - 0.02, c + 0.02, 5.3, y + 0.02, z, z + 0.04, 'metal', MET);
    caja(x0, x1, y, y + 0.025, z, z + 0.025, 'metal', MET);
    for (let i = 0; i < 6; i++) {
      const x = x0 + (x1 - x0 - 0.02) * i / 5;
      caja(x, x + 0.02, y, y + 0.02, z - 0.2, z + 0.22, 'metal', MET);
    }
  };
  yagi(3.3, 4.4, 6.2, 2.4);
  yagi(6.8, 7.8, 6.45, 2.2);

  // service-cable bracket on the right corner
  caja(8.8, 8.84, 6.09, 6.65, 0.6, 0.64, 'metal', MET);
  for (let i = 0; i < 4; i++) {
    caja(8.76, 8.88, 6.18 + i * 0.12, 6.22 + i * 0.12, 0.58, 0.66, 'metal', MET);
  }
}
