export const medidas = { ancho: 19.0, fondo: 34.1, alto: 19.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe3e4e4, W2 = 0xd6d8d8, G = 0xb9bcbc, DK = 0x55595b;
  const FR = 0xc3c8c8, VG = 0x5c7d72, VR = 0x4a3533, VB = 0x4b5a66, VD = 0x35403f;
  const M = 'concreto';
  // row of panes between consecutive split positions
  const fila = (cara, s, y0, y1, p, vidrio, marco = FR) => {
    for (let i = 0; i < s.length - 1; i++)
      ventana(cara, s[i], s[i + 1], y0, y1, p, { vidrio, marco, grosor: 0.05, saliente: 0.05 });
  };

  // ---------- window storeys (recessed bodies) ----------
  caja(3.5, 15.5, 0, 14, 1.8, 30.7, M, W2);
  caja(3.5, 12.0, 4.6, 12.0, 0.4, 1.9, M, W2);
  caja(12.0, 15.85, 4.5, 12.0, 1.4, 5.2, M, W2);
  caja(12.0, 15.85, 12.0, 14, 1.8, 5.2, M, W2);
  caja(15.4, 15.9, 4.5, 14, 21, 30.7, M, W2);

  // ---------- projecting white bands ----------
  const bandas = [[4.5, 5.7], [7.6, 8.7], [10.9, 12.1], [13.6, 15.1]];
  bandas.forEach(([a, b], k) => {
    const top = k === 3;
    caja(3.2, 12.5, a, b, 0, 31, M, W);
    caja(12.5, 16.2, a, b, top ? 0 : 0.9, 5.2, M, W);
    caja(12.5, 15.75, a, b, 5.2, 21, M, W);
    caja(12.5, 16.2, a, b, 21, 31, M, W);
  });
  // vertical front pier, flush with the left bands
  caja(11.6, 12.5, 5.7, 7.6, 0, 1.6, M, W);
  caja(11.6, 12.5, 8.7, 10.9, 0, 1.6, M, W);

  // ---------- front windows, left section ----------
  fila('frente', [3.5, 5.6, 5.95], 5.7, 7.6, 0.4, VG);
  caja(5.95, 6.3, 5.7, 7.6, 0.25, 0.5, M, W);
  fila('frente', [6.3, 6.65, 8.75, 10.95, 11.28, 11.6], 5.7, 7.6, 0.4, VG);
  fila('frente', [3.5, 5.7, 6.0, 6.35, 6.7, 8.85, 11.0, 11.3, 11.6], 8.7, 10.9, 0.4, VR);
  // ---------- front windows, right section and glazed corner ----------
  fila('frente', [12.5, 12.8, 13.15, 15.85], 5.7, 7.6, 1.4, VG);
  fila('frente', [12.5, 12.95, 13.3, 15.85], 8.7, 10.9, 1.4, VB);
  fila('der', [1.4, 3.3, 4.6, 5.0], 5.7, 7.6, 15.85, VG);
  fila('der', [1.4, 3.3, 4.6, 5.0], 8.7, 10.9, 15.85, VR);
  // ---------- top main storey, deeply recessed behind planters ----------
  fila('frente', [3.6, 5.9, 6.3, 8.6, 10.7, 11.1, 13.0, 13.4, 15.85], 12.1, 13.6, 1.8, 0x5d716c);
  fila('der', [1.8, 3.4, 4.7, 5.0], 12.1, 13.6, 15.85, VB);
  [[5.4, 6.4], [7.2, 8.0], [9.0, 10.3], [11.2, 12.0], [14.6, 15.7]].forEach(([a, b], i) => {
    caja(a, b, 12.05, 12.3 + (i % 2) * 0.12, 1.0, 1.35, 'liso', i % 2 ? 0x7d8a3a : 0x5d7038);
  });

  // ---------- ground floor: glazing and entrance under the overhang ----------
  fila('frente', [3.6, 6.3, 6.75, 7.2, 8.35], 1.6, 4.35, 1.8, 0x5a2f24);
  fila('frente', [8.45, 9.6, 10.75, 11.65], 1.05, 4.35, 1.8, VD);
  ventana('frente', 9.6, 10.75, 1.05, 3.5, 1.76, { vidrio: 0x2d3837, marco: FR, grosor: 0.05, nx: 2 });
  caja(10.55, 10.6, 1.9, 2.8, 1.62, 1.72, 'metal', 0xd0d3d3);
  // address wall
  caja(11.7, 12.9, 0, 4.5, 0.7, 1.9, M, W);
  aviso('frente', 11.9, 12.7, 3.8, 4.15, 0.68, '1936', { fondo: W, tinta: 0x34383a });
  aviso('frente', 11.8, 12.85, 3.4, 3.75, 0.68, 'Porlamar', { fondo: W, tinta: 0x34383a });
  // right ground-floor bay
  caja(12.9, 16.2, 0, 4.5, 1.1, 5.2, M, W);
  fila('frente', [12.98, 13.7, 15.2, 16.15], 2.7, 4.45, 1.1, 0x5f7475);
  for (let i = 0; i < 7; i++)
    pano('frente', 13.78, 15.12, 2.87 + i * 0.22, 2.95 + i * 0.22, 1.04, 'liso', 0x91a3a2);
  fila('der', [1.15, 1.75, 2.12], 2.7, 4.45, 16.2, 0x5f7475);

  // ---------- steps, handrails, planters ----------
  caja(8.4, 11.7, 0, 1.05, 0.1, 1.85, M, 0xb8b8b2);
  for (let i = 0; i < 5; i++)
    caja(8.4, 11.7, 0, 0.175 * (i + 1), -1.5 + i * 0.32, -1.5 + (i + 1) * 0.32, M, i % 2 ? 0xb4b4ae : 0xc2c2bc);
  [8.5, 11.6].forEach(x => {
    caja(x - 0.025, x + 0.025, 0.1, 1.05, -1.42, -1.37, 'metal', 0x222426);
    caja(x - 0.025, x + 0.025, 0.4, 1.5, -0.7, -0.65, 'metal', 0x222426);
    caja(x - 0.025, x + 0.025, 1.0, 1.98, 0.2, 0.25, 'metal', 0x222426);
    cuad([x, 1.0, -1.42], [x, 1.07, -1.42], [x, 2.0, 0.25], [x, 1.93, 0.25], 'metal', 0x222426);
  });
  caja(3.2, 8.4, 0, 0.7, -0.9, 1.8, M, W2);
  caja(3.35, 8.25, 0.65, 1.1, -0.7, -0.1, 'liso', 0x8f9238);
  caja(3.35, 8.25, 0.65, 1.5, 0.6, 1.3, 'liso', 0xa3a03c);
  caja(12.9, 16.2, 0, 1.2, -0.2, 1.1, M, W2);
  caja(13.05, 16.05, 1.15, 1.5, 0.0, 0.7, 'liso', 0x5f7038);

  // ---------- low left annex ----------
  caja(0, 3.5, 0, 5.0, 1.2, 14.6, M, W);
  techo(0.1, 3.2, 1.3, 14.5, 5.02, M, 0x9a9c9a);
  ventana('frente', 1.2, 1.75, 2.0, 4.1, 1.2, { vidrio: 0x6b7678, marco: G, ny: 2 });
  pano('frente', 1.22, 1.73, 4.18, 4.98, 1.18, M, 0xc9cccc);
  caja(1.1, 1.85, 1.88, 1.98, 1.08, 1.25, M, G);

  // ---------- low right wing with garage below ----------
  caja(16.2, 19, 1.9, 5.0, 2.2, 3.4, M, W);
  caja(16.2, 16.5, 0, 1.9, 2.2, 3.4, M, W);
  caja(18.75, 19, 0, 1.9, 2.2, 3.4, M, W);
  caja(16.2, 19, 0, 5.0, 3.4, 34.1, M, W2);
  pano('frente', 16.5, 18.75, 0, 1.9, 3.37, 'metal', 0x565e66);
  for (let i = 1; i < 6; i++)
    pano('frente', 16.5, 18.75, i * 0.32, i * 0.32 + 0.03, 3.35, 'metal', 0x3c4349);
  fila('frente', [16.6, 18.1, 18.45], 2.8, 4.5, 2.2, 0x5f7a78);
  techo(16.3, 18.9, 2.3, 34.0, 5.02, M, 0x9a9c9a);
  ventana('fondo', 16.9, 18.3, 2.4, 3.8, 34.04, { vidrio: VB, marco: FR, nx: 2 });

  // ---------- right side, behind the corner bay ----------
  const pisos = [[5.7, 7.6], [8.7, 10.9], [12.1, 13.6]];
  pisos.forEach(([a, b], k) => {
    const v = k === 1 ? VR : VB;
    caja(15.4, 15.75, a, b, 5.2, 6.8, M, W);
    caja(15.4, 15.75, a, b, 11.4, 12.0, M, W);
    caja(15.4, 15.75, a, b, 16.6, 17.0, M, W);
    fila('der', [6.8, 7.9, 9.1, 10.3, 11.4], a + 0.1, b, 15.5, v);
    fila('der', [12.0, 13.1, 14.3, 15.5, 16.6], a + 0.1, b, 15.5, v);
    fila('der', [21.3, 22.8, 24.3, 25.8], a + 0.1, b, 15.9, v);
    fila('der', [26.2, 27.7, 29.2, 30.5], a + 0.1, b, 15.9, v);
  });
  // stair core
  caja(15.4, 15.95, 4.5, 15.1, 17.0, 20.6, M, W2);
  [6.6, 9.7, 12.7].forEach(y => {
    ventana('der', 17.5, 18.3, y, y + 1.7, 15.95, { vidrio: 0x7d95a3, marco: FR, ny: 2 });
    ventana('der', 19.2, 20.0, y, y + 1.7, 15.95, { vidrio: 0x7d95a3, marco: FR, ny: 2 });
  });

  // ---------- left side ----------
  pisos.forEach(([a, b], k) => {
    const v = k === 1 ? VR : VG;
    fila('izq', k === 2 ? [1.9, 3.6] : [0.45, 1.9, 3.6], a, b, 3.5, v);
    caja(3.25, 3.6, a, b, 3.6, 8.0, M, W);
    caja(3.25, 3.6, a, b, 13.0, 15.5, M, W);
    caja(3.25, 3.6, a, b, 20.5, 23.0, M, W);
    fila('izq', [8.0, 9.7, 11.4, 13.0], a + 0.1, b, 3.5, v);
    fila('izq', [15.5, 17.2, 18.9, 20.5], a + 0.1, b, 3.5, v);
    fila('izq', [23.0, 25.0, 27.0, 29.0], a + 0.1, b, 3.5, v);
    caja(3.25, 3.6, a, b, 29.0, 30.7, M, W);
  });

  // ---------- back ----------
  pisos.forEach(([y0, y1]) => {
    rejilla(3.9, 15.5, y0 + 0.1, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 30.7, { vidrio: VB, marco: FR, nx: 3 });
    }, { margenX: 0.2, margenY: 0 });
  });
  rejilla(3.9, 15.2, 1.6, 3.9, 4, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 30.7, { vidrio: VG, marco: FR, nx: 2 });
  }, { margenX: 0.3, margenY: 0 });

  // ---------- terrace ----------
  caja(3.2, 16.2, 15.1, 15.18, 0, 5.2, M, DK);
  techo(3.35, 16.05, 0.15, 5.2, 15.2, M, 0xa09c94);
  techo(3.3, 15.7, 5.2, 30.9, 15.12, M, 0x9a9c9a);
  baranda('frente', 3.3, 16.1, 15.18, 0.1, { alto: 0.95, color: 0xb4babd, cada: 0.2 });
  baranda('izq', 0.1, 5.1, 15.18, 3.3, { alto: 0.95, color: 0xb4babd, cada: 0.2 });
  baranda('der', 0.1, 5.1, 15.18, 16.1, { alto: 0.95, color: 0xb4babd, cada: 0.2 });

  // ---------- set-back top storey ----------
  caja(4.2, 15.5, 15.0, 17.0, 5.5, 30.5, M, W2);
  caja(4.0, 15.75, 17.0, 17.9, 5.2, 30.7, M, W);
  techo(4.2, 15.55, 5.4, 30.5, 17.92, M, 0x8f9190);
  fila('frente', [4.6, 6.6, 8.6, 10.6, 12.6, 14.8], 15.3, 16.95, 5.5, VB);
  [[6.6, 11.2], [12.0, 16.6], [17.6, 20.2], [21.3, 25.6], [26.2, 30.2]].forEach(([a, b]) => {
    ventana('der', a, b, 15.75, 16.95, 15.5, { vidrio: VB, marco: FR, nx: 4 });
    ventana('izq', a, b, 15.75, 16.95, 4.2, { vidrio: VB, marco: FR, nx: 4 });
  });
  rejilla(4.4, 15.3, 15.75, 16.95, 4, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 30.5, { vidrio: VB, marco: FR, nx: 2 });
  }, { margenX: 0.2, margenY: 0 });

  // ---------- lift / tank housing ----------
  caja(11.6, 15.0, 17.8, 19.3, 15.5, 19.0, M, W2);
  caja(11.5, 15.1, 19.3, 19.4, 15.4, 19.1, M, G);
  pano('frente', 12.2, 13.0, 17.93, 19.1, 15.47, 'metal', 0x7b8182);
}
