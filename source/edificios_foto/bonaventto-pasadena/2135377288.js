export const medidas = { ancho: 12.3, fondo: 23.3, alto: 6.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeeeeec, W2 = 0xe0e1e0, LIN = 0xcdcfd0, DK = 0x24272a, GL = 0x3b4a50, FR = 0x8d9a9c, ROOF = 0x9b9c9a;
  const L = 0.06, R = 12.24, F = 0.3, G = 0.55, B = 14.7;

  // ---------- Massing: main block, narrow link, rear block ----------
  caja(L, R, 0, 3.15, G, B, 'liso', W);
  caja(L, R, 3.15, 6.0, F, B, 'liso', W);
  caja(L, 5.4, 0, 5.7, B, 19.8, 'liso', W);
  caja(L, 8.9, 0, 5.7, 19.8, 23.1, 'liso', W);

  // ---------- Roofs and parapets ----------
  techo(L, R, F, B, 6.02, 'concreto', ROOF);
  techo(L, 5.4, B, 19.8, 5.72, 'concreto', ROOF);
  techo(L, 8.9, 19.8, 23.1, 5.72, 'concreto', ROOF);
  caja(L, R, 6.0, 6.2, F, F + 0.2, 'liso', W);
  caja(L, L + 0.18, 6.0, 6.3, F, B, 'liso', W);
  caja(R - 0.18, R, 6.0, 6.3, F, B, 'liso', W);
  caja(L, R, 6.0, 6.3, B - 0.18, B, 'liso', W);
  caja(L, L + 0.15, 5.7, 5.95, B, 23.1, 'liso', W);
  caja(L, 8.9, 5.7, 5.95, 22.95, 23.1, 'liso', W);
  caja(8.75, 8.9, 5.7, 5.95, 19.8, 23.1, 'liso', W);
  caja(5.4, 8.9, 5.7, 5.95, 19.8, 19.95, 'liso', W);
  caja(5.25, 5.4, 5.7, 5.95, B, 19.8, 'liso', W);
  // front cornice, stepped
  caja(0, 12.3, 6.14, 6.32, 0.08, 0.6, 'liso', W);
  caja(0.03, 12.27, 6.02, 6.14, 0.18, 0.5, 'liso', W2);
  // low skylights on the roof
  for (const x of [2.2, 5.0]) {
    caja(x, x + 1.1, 6.0, 6.3, 3.0, 4.4, 'liso', W2);
    inclinado(x, x + 1.1, 6.3, 3.0, 6.44, 4.4, 'vidrio', GL);
    cuad([x, 6.3, 4.4], [x + 1.1, 6.3, 4.4], [x + 1.1, 6.44, 4.4], [x, 6.44, 4.4], 'liso', W2);
    cuad([x, 6.3, 3.0], [x, 6.3, 4.4], [x, 6.44, 4.4], [x, 6.3, 3.0], 'liso', W2);
    cuad([x + 1.1, 6.3, 3.0], [x + 1.1, 6.3, 4.4], [x + 1.1, 6.44, 4.4], [x + 1.1, 6.3, 3.0], 'liso', W2);
  }

  // ---------- Upper storey: three wide windows ----------
  const y0 = 3.92, y1 = 5.72;
  const upper = [
    [0.4, 3.5, [0.72]],
    [4.8, 8.1, [5.2, 7.8]],
    [9.0, 11.7, [11.3]]
  ];
  for (const [a, b, mull] of upper) {
    ventana('frente', a, b, y0, y1, F, {vidrio: GL, marco: DK, grosor: 0.08, saliente: 0.07});
    // frosted privacy band, split by the mullions
    const edges = [a + 0.08, ...mull, b - 0.08];
    for (let i = 0; i < edges.length - 1; i++) {
      if (edges[i + 1] - edges[i] > 0.6)
        pano('frente', edges[i] + 0.05, edges[i + 1] - 0.05, y0 + 0.12, y0 + 0.72, F - 0.045, 'vidrio', FR);
    }
    for (const m of mull) caja(m - 0.06, m + 0.06, y0, y1, F - 0.08, F + 0.02, 'metal', DK);
    caja(a - 0.06, b + 0.06, y0 - 0.08, y0, F - 0.1, F + 0.02, 'liso', W2);
  }
  // cladding joints
  for (const y of [3.42, 3.68]) pano('frente', L, R, y, y + 0.018, F - 0.006, 'liso', LIN);
  for (const [a, b] of [[L, 0.33], [3.58, 4.72], [8.18, 8.92], [11.78, R]])
    for (let y = 4.1; y < 5.9; y += 0.3) pano('frente', a, b, y, y + 0.014, F - 0.006, 'liso', LIN);
  // lower edge of the upper volume
  caja(L, R, 3.12, 3.22, F - 0.05, G, 'liso', W2);
  // small wall lights between windows
  for (const x of [4.15, 8.55]) caja(x - 0.08, x + 0.08, 3.95, 4.12, F - 0.12, F, 'liso', 0xa98c74);

  // ---------- Ground floor: recessed glazing between white piers ----------
  for (const [a, b] of [[L, 0.4], [3.2, 3.6], [6.9, 7.3], [8.6, 9.0], [11.7, R]])
    caja(a, b, 0, 3.13, F, G + 0.02, 'liso', W);
  ventana('frente', 0.4, 3.2, 0.2, 2.95, G, {vidrio: GL, marco: DK, nx: 2, ny: 1});
  ventana('frente', 7.3, 8.6, 0.2, 2.95, G, {vidrio: GL, marco: DK});
  ventana('frente', 9.0, 11.7, 0.2, 2.95, G, {vidrio: GL, marco: DK, nx: 2, ny: 1});
  for (const [a, b] of [[0.4, 3.2], [7.3, 8.6], [9.0, 11.7]])
    caja(a, b, 0, 0.2, F + 0.08, G, 'liso', W2);
  // entrance: side lights and double glass door
  ventana('frente', 3.6, 4.4, 0.1, 2.95, G, {vidrio: GL, marco: DK});
  ventana('frente', 6.1, 6.9, 0.1, 2.95, G, {vidrio: GL, marco: DK});
  ventana('frente', 4.4, 6.1, 0.06, 2.35, G, {vidrio: 0x34434a, marco: DK, grosor: 0.09, nx: 2, ny: 1});
  ventana('frente', 4.4, 6.1, 2.35, 2.95, G, {vidrio: GL, marco: DK});
  caja(5.13, 5.16, 0.9, 1.5, G - 0.12, G, 'metal', 0xb5b8ba);
  caja(5.34, 5.37, 0.9, 1.5, G - 0.12, G, 'metal', 0xb5b8ba);
  caja(3.6, 6.9, 0, 0.06, 0.0, G, 'concreto', 0xa9a9a5);

  // dark entrance canopy
  caja(3.3, 7.3, 3.12, 3.3, -0.95, F + 0.02, 'metal', 0x303438);
  caja(3.26, 7.34, 3.26, 3.33, -1.0, F + 0.02, 'metal', DK);
  caja(5.0, 5.3, 3.15, 3.25, -1.02, -0.94, 'liso', 0x8c9695);

  // ---------- Downpipes at the front corners ----------
  caja(0.1, 0.19, 0, 6.05, F - 0.08, F + 0.02, 'liso', W2);
  caja(12.1, 12.19, 0, 6.05, F - 0.08, F + 0.02, 'liso', W2);

  // ---------- Side party walls: joints and pilasters ----------
  for (const y of [3.15, 5.85]) {
    pano('izq', F, B, y, y + 0.03, L - 0.01, 'liso', LIN);
    pano('der', F, B, y, y + 0.03, R + 0.01, 'liso', LIN);
  }
  for (const z of [G, 5.2, 9.9, 14.35]) {
    caja(0.01, L + 0.02, 0, 6.0, z, z + 0.3, 'liso', W2);
    caja(R - 0.02, 12.29, 0, 6.0, z, z + 0.3, 'liso', W2);
  }

  // ---------- Rear faces (inferred) ----------
  const v = {vidrio: GL, marco: DK, nx: 2, ny: 1};
  ventana('fondo', 6.0, 8.5, 3.9, 5.4, B, v);
  ventana('fondo', 9.3, 11.7, 3.9, 5.4, B, v);
  ventana('fondo', 6.0, 8.5, 0.1, 2.5, B, v);
  ventana('fondo', 9.3, 11.7, 0.9, 2.5, B, v);
  ventana('der', 15.5, 19.0, 3.9, 5.2, 5.4, {vidrio: GL, marco: DK, nx: 3, ny: 1});
  ventana('der', 15.5, 19.0, 0.9, 2.5, 5.4, {vidrio: GL, marco: DK, nx: 3, ny: 1});
  rejilla(0.4, 8.6, 0.9, 5.3, 3, 2, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 23.1, v);
  }, {margenX: 0.4, margenY: 0.35});
}
