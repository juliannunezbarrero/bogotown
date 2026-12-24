export const medidas = { ancho: 17.0, fondo: 25.8, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e4e1, W2 = 0xd2d2ce, DK = 0x17171a, GL = 0x2b2c30, CUR = 0x5a4b42, SP = 0x1f1f23;
  const F = -0.35, G = 0.1;

  // ---------- main volumes ----------
  caja(0, 17, 5.1, 13.0, G, 12.5, 'liso', W);
  caja(3.0, 17, 0, 5.1, 1.4, 12.5, 'liso', W);
  caja(0, 3.0, 0, 5.1, 4.0, 12.5, 'liso', W2);
  caja(2.5, 14.2, 0, 13.0, 12.5, 17.3, 'liso', W2);
  caja(0.2, 17, 0, 13.0, 17.3, 25.7, 'liso', W);
  techo(0.2, 16.8, 0.2, 12.4, 13.02, 'concreto', 0x9a8f86);
  techo(2.6, 14.1, 12.5, 17.3, 13.02, 'concreto', 0x8f8f8c);
  techo(0.4, 16.8, 17.5, 25.5, 13.02, 'concreto', 0x8f8f8c);

  // ---------- main facade: glazing ----------
  const rows = [[5.2, 6.9], [8.05, 9.7], [10.85, 12.5]];
  const panes = [
    [0, 1.55, 0], [1.55, 2.3, 0],
    [2.3, 5.6, 1], [5.6, 6.15, 0], [6.15, 6.7, 0], [6.7, 7.15, 0], [7.15, 10.4, 1], [10.4, 11.0, 0],
    [11.0, 13.2, 1], [13.2, 13.9, 0], [13.9, 16.0, 1]
  ];
  rows.forEach((r, j) => {
    panes.forEach((q, i) => {
      let c = q[2] ? CUR : GL;
      if (j === 2 && i === 2) c = 0x6b6159;
      if (j === 0 && i >= 8) c = 0x6a5748;
      if (j === 2 && i >= 6) c = 0x38343a;
      ventana('frente', q[0], q[1], r[0], r[1], G, { vidrio: c, marco: DK, grosor: 0.06, saliente: 0.06 });
    });
  });
  // dark glazed spandrels of the central bay
  [[6.9, 8.05], [9.7, 10.85]].forEach(r => {
    rejilla(2.3, 11.0, r[0], r[1], 5, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, G, { vidrio: SP, marco: DK, grosor: 0.04, saliente: 0.04 });
    }, { margenX: 0, margenY: 0 });
    // projecting white balcony bands
    caja(0, 2.3, r[0], r[1], F, G, 'liso', W);
    caja(11.0, 16.0, r[0], r[1], F, G, 'liso', W);
  });
  // right-hand white strip
  caja(16.0, 17, 5.2, 12.5, F, G, 'liso', W);

  // ---------- roof parapet with slots ----------
  caja(0, 17, 12.5, 13.65, F, 0.2, 'liso', W);
  rejilla(0, 17, 13.27, 13.47, 7, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, F - 0.015, 'liso', 0x3a3a3a);
  }, { margenX: 0.18, margenY: 0 });
  caja(0, 17, 13.55, 13.67, F - 0.06, 0.24, 'liso', W);
  caja(0, 0.2, 13.0, 13.65, 0.2, 12.5, 'liso', W);
  caja(16.8, 17, 13.0, 13.65, 0.2, 12.5, 'liso', W);
  baranda('frente', 6.4, 16.95, 13.67, -0.1, { alto: 0.8, color: 0x26241f, cada: 0.22 });
  baranda('der', 0.0, 4.4, 13.65, 16.9, { alto: 0.8, color: 0x26241f, cada: 0.3 });

  // terrace planting along the parapet
  [[6.6, 8.3, 14.15], [9.6, 10.6, 14.2], [11.0, 12.6, 14.0], [15.7, 16.9, 14.45]].forEach((p, i) => {
    caja(p[0], p[1], 13.0, p[2], 0.2, 0.75, 'liso', i % 2 ? 0x55623a : 0x465530);
    caja(p[0] + 0.25, p[1] - 0.3, p[2] - 0.1, p[2] + 0.2, 0.28, 0.65, 'liso', 0x64703f);
  });
  caja(16.0, 16.85, 13.67, 14.2, -0.34, 0.2, 'liso', 0x4b5a33);

  // ---------- glazed conservatory on the terrace ----------
  caja(0.05, 6.2, 13.0, 15.2, 0.6, 4.5, 'vidrio', 0x596066);
  rejilla(0.05, 6.2, 13.65, 15.2, 6, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.6, { vidrio: i % 3 === 1 ? 0x7b8388 : 0x596066, marco: DK, grosor: 0.06, saliente: 0.05, nx: i > 3 ? 2 : 1, ny: 1 });
  }, { margenX: 0, margenY: 0 });
  rejilla(0.6, 4.5, 13.1, 15.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 6.2, { vidrio: 0x596066, marco: DK, grosor: 0.06, saliente: 0.05 });
  }, { margenX: 0, margenY: 0 });
  inclinado(0.05, 6.25, 15.22, 0.52, 15.75, 4.5, 'vidrio', 0x7d868b);
  cuad([6.2, 15.2, 0.6], [6.2, 15.2, 4.5], [6.2, 15.73, 4.5], [6.2, 15.21, 0.6], 'vidrio', 0x596066);
  cuad([0.05, 15.2, 0.6], [0.05, 15.2, 4.5], [0.05, 15.73, 4.5], [0.05, 15.21, 0.6], 'vidrio', 0x596066);
  for (let i = 0; i <= 6; i++) {
    const x = 0.06 + i * 1.02;
    inclinado(x, x + 0.07, 15.25, 0.52, 15.78, 4.5, 'metal', DK);
  }
  caja(0.05, 6.25, 15.14, 15.26, 0.5, 0.62, 'metal', DK);

  // ---------- set-back penthouse, roof and chimney ----------
  caja(0, 17, 13.0, 15.85, 4.5, 12.5, 'liso', W2);
  caja(0, 17, 15.85, 16.05, 4.25, 12.5, 'liso', W);
  techo(0.15, 16.85, 4.4, 12.35, 16.07, 'concreto', 0x9b9b97);
  [[6.7, 9.6], [10.1, 13.0], [13.5, 16.4]].forEach(p => {
    ventana('frente', p[0], p[1], 13.1, 15.4, 4.5, { vidrio: 0x3c4044, marco: DK, nx: 3, ny: 1 });
  });
  [[1.0, 2.4], [3.6, 6.4], [7.6, 10.4], [14.6, 16.0]].forEach(p => {
    ventana('fondo', p[0], p[1], 13.9, 15.3, 12.5, { vidrio: GL, marco: DK, nx: 2, ny: 1 });
  });
  caja(6.45, 7.25, 13.0, 17.15, 3.8, 4.6, 'liso', W);
  caja(6.33, 7.37, 17.15, 17.35, 3.68, 4.72, 'metal', 0x33382f);
  caja(11.5, 14.0, 16.05, 16.9, 8.5, 11.5, 'liso', W2);

  // ---------- ground floor ----------
  caja(3.0, 17, 0, 0.9, F, 1.4, 'concreto', 0x77685f);
  // entrance steps
  for (let i = 0; i < 4; i++) {
    caja(3.2, 16.9, 0, 0.72 - i * 0.18, F - 0.27 * (i + 1), F - 0.27 * i, 'concreto', i % 2 ? 0x6c5a50 : 0x7a675c);
  }
  // fascia carrying the signs, also the shop soffit
  caja(0, 17, 3.85, 5.2, F, 1.4, 'liso', W);
  caja(0, 3.0, 3.85, 5.1, 1.4, 4.0, 'liso', W2);
  // columns
  [[3.0, 3.35], [6.3, 6.65], [11.3, 11.7], [16.55, 17]].forEach(c => {
    caja(c[0], c[1], 0.9, 3.85, F + 0.05, 1.4, 'liso', W);
  });
  caja(0, 0.4, 0, 3.85, F + 0.05, 0.4, 'liso', W);

  // garage bay on the left
  caja(2.85, 3.0, 0, 3.85, 0.1, 4.0, 'liso', W2);
  caja(0, 0.12, 0, 3.85, 0.4, 4.0, 'liso', W2);
  pano('frente', 0.12, 2.85, 0, 2.2, 3.98, 'metal', 0x18181a);
  ventana('frente', 0.12, 2.85, 2.4, 3.8, 4.0, { vidrio: GL, marco: DK, nx: 3, ny: 1 });
  // white ramp wall with sloping top
  caja(1.3, 3.0, 0, 0.8, F, -0.15, 'liso', W);
  cuad([1.3, 0.8, F], [3.0, 0.8, F], [3.0, 1.0, F], [1.3, 1.35, F], 'liso', W);
  cuad([1.3, 0.8, -0.15], [3.0, 0.8, -0.15], [3.0, 1.0, -0.15], [1.3, 1.35, -0.15], 'liso', W);
  cuad([1.3, 1.35, F], [3.0, 1.0, F], [3.0, 1.0, -0.15], [1.3, 1.35, -0.15], 'liso', W);
  cuad([1.3, 0.8, F], [1.3, 0.8, -0.15], [1.3, 1.35, -0.15], [1.3, 1.35, F], 'liso', W);

  // shop 1: Italia Atelier
  pano('frente', 3.35, 4.1, 0.9, 3.85, 1.38, 'liso', 0xc9cbc9);
  pano('frente', 3.48, 3.97, 1.5, 3.2, 1.36, 'liso', 0x6d7674);
  ventana('frente', 4.1, 5.35, 0.95, 3.8, 1.4, { vidrio: 0x4b443c, marco: DK, nx: 1, ny: 1 });
  ventana('frente', 5.35, 6.3, 0.95, 3.8, 1.4, { vidrio: 0x24221f, marco: DK, nx: 2, ny: 1 });
  // shop 2: Tipicas
  ventana('frente', 6.65, 8.1, 0.95, 3.8, 1.4, { vidrio: 0x33272e, marco: DK, nx: 2, ny: 1 });
  ventana('frente', 8.1, 9.9, 0.95, 3.8, 1.4, { vidrio: 0x6a4a3a, marco: DK });
  ventana('frente', 9.9, 11.3, 0.95, 3.8, 1.4, { vidrio: 0x43305c, marco: DK });
  pano('frente', 8.3, 9.7, 2.9, 3.5, 1.32, 'liso', 0xd98a2c);
  // shop 3: T-Shirt Lab
  ventana('frente', 11.7, 12.9, 0.95, 3.8, 1.4, { vidrio: 0x1e1e21, marco: DK, nx: 2, ny: 1 });
  ventana('frente', 12.9, 13.8, 0.95, 3.8, 1.4, { vidrio: 0x8fb4bd, marco: 0xcfcfcc });
  ventana('frente', 13.8, 16.55, 0.95, 3.8, 1.4, { vidrio: 0x2c3b4d, marco: DK, nx: 3, ny: 1 });
  aviso('frente', 13.0, 13.7, 3.0, 3.5, 1.31, 'T-SHIRT', { fondo: 0xe07a35, tinta: 0xffffff });
  pano('frente', 13.0, 13.7, 2.2, 2.9, 1.31, 'liso', 0xe6c65a);
  pano('frente', 13.0, 13.7, 1.3, 2.1, 1.31, 'liso', 0xd8653e);
  rejilla(13.9, 16.45, 2.5, 3.6, 5, 2, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 1.31, 'liso', [0x3f6fa8, 0xd9d4c4, 0xc9a43c, 0x4b86a0][(i + j * 2) % 4]);
  }, { margenX: 0.08, margenY: 0.07 });

  // ---------- signs ----------
  const S = F - 0.05;
  aviso('frente', 0.25, 2.8, 4.4, 4.75, F - 0.02, 'PLUSCENTRO 2', { fondo: W, tinta: 0x85858a });
  // Italia Atelier with crown
  caja(3.25, 6.25, 3.95, 5.1, S, F, 'liso', 0x1b1c20);
  aviso('frente', 3.4, 6.1, 4.05, 4.55, S - 0.01, 'Italia Atelier', { fondo: 0x1b1c20, tinta: 0xf2f2f2 });
  const cz = S - 0.015;
  pano('frente', 4.45, 5.05, 4.62, 4.67, cz, 'liso', 0xf2f2f2);
  [[4.45, 4.38], [4.65, 4.75], [4.85, 5.12]].forEach((t, i) => {
    const top = i === 1 ? 5.0 : 4.92;
    cuad([t[0], 4.7, cz], [t[0] + 0.2, 4.7, cz], [t[1] + 0.02, top, cz], [t[1] - 0.02, top, cz], 'liso', 0xf2f2f2);
  });
  // Tipicas Empanadas
  caja(6.7, 11.2, 3.95, 5.18, S, F, 'liso', 0xe9bd2f);
  cuad([7.9, 3.95, cz], [11.2, 3.95, cz], [11.2, 4.5, cz], [9.4, 4.48, cz], 'liso', 0x5b3d8c);
  cuad([10.3, 4.48, cz], [11.2, 4.45, cz], [11.2, 5.18, cz], [10.85, 5.18, cz], 'liso', 0x5b3d8c);
  aviso('frente', 6.9, 8.95, 4.5, 5.1, S - 0.02, 'Típicas', { fondo: 0xe9bd2f, tinta: 0x4a2f7d });
  aviso('frente', 8.7, 11.05, 4.03, 4.4, S - 0.025, 'EMPANADAS', { fondo: 0x5b3d8c, tinta: 0xf4d03f });
  // T-Shirt Lab on yellow splash
  cuad([13.1, 4.35, F - 0.02], [15.6, 4.45, F - 0.02], [15.3, 5.0, F - 0.02], [12.9, 4.85, F - 0.02], 'liso', 0xeab92c);
  cuad([13.4, 3.92, F - 0.025], [15.2, 4.0, F - 0.025], [15.45, 4.6, F - 0.025], [13.2, 4.6, F - 0.025], 'liso', 0xeab92c);
  aviso('frente', 13.0, 15.4, 4.62, 5.08, F - 0.035, 'T-SHIRT', { fondo: 0xc93a2b, tinta: 0xf7d648 });
  aviso('frente', 13.6, 15.0, 4.05, 4.56, F - 0.035, 'Lab', { fondo: 0xeab92c, tinta: 0x1a1a1a });

  // ---------- rear and courtyard faces ----------
  const lev = [[2.0, 3.6], [5.4, 6.9], [8.2, 9.7], [11.0, 12.4]];
  lev.forEach((r, j) => {
    rejilla(0.6, 16.6, r[0], r[1], 5, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, 25.7, { vidrio: (i + j) % 2 ? GL : CUR, marco: DK, nx: 3, ny: 1 });
    }, { margenX: 0.4, margenY: 0 });
    ventana('izq', 13.4, 16.2, r[0], r[1], 2.5, { vidrio: GL, marco: DK, nx: 2, ny: 1 });
    ventana('der', 13.4, 16.2, r[0], r[1], 14.2, { vidrio: GL, marco: DK, nx: 2, ny: 1 });
  });
  ventana('fondo', 7.8, 9.2, 0.05, 1.95, 25.7, { vidrio: 0x26262a, marco: DK, nx: 2, ny: 1 });

  // rear block parapet
  caja(0.2, 17, 13.0, 13.6, 25.5, 25.7, 'liso', W);
  caja(0.2, 17, 13.0, 13.6, 17.3, 17.5, 'liso', W);
  caja(0.2, 0.4, 13.0, 13.6, 17.5, 25.5, 'liso', W);
  caja(16.8, 17, 13.0, 13.6, 17.5, 25.5, 'liso', W);
  // stair head on the rear roof
  caja(7.0, 10.0, 13.0, 15.3, 18.2, 21.2, 'liso', W2);
  techo(7.0, 10.0, 18.2, 21.2, 15.32, 'concreto', 0x9b9b97);
  ventana('fondo', 7.9, 9.1, 13.1, 15.0, 21.2, { vidrio: GL, marco: DK });
}
