export const medidas = { ancho: 6.7, fondo: 7.3, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const SALMON = 0xb56a58, BLANCO = 0xb8bbc2, BEIGE = 0x9d927f, BEIGE2 = 0xa89d8a;
  const MARCO = 0x35302f, CAFE = 0x4a3029, VID = 0x5d6b7a, CORT = 0xa9b3bd, LAD = 0xa8765c;
  const F = -0.45, B = 7.2, L = 0.2, R = 6.55;

  // ---------- volumes ----------
  caja(0.4, R, 0, 2.8, 0, B, 'liso', SALMON);
  caja(0.37, R + 0.01, 0, 0.18, -0.03, B, 'concreto', 0x85695f);
  caja(L, R, 2.75, 5.2, F, B, 'liso', BLANCO);
  caja(L - 0.03, R + 0.01, 2.72, 2.92, F - 0.03, B + 0.01, 'liso', 0xa8493c);
  caja(L - 0.02, R, 5.2, 7.15, F - 0.02, B, 'concreto', BEIGE);
  caja(L - 0.1, R, 7.1, 8.32, F - 0.13, B, 'concreto', BEIGE2);
  caja(L - 0.13, R, 8.28, 8.36, F - 0.17, B, 'concreto', 0x8a8071);
  caja(L, R, 8.36, 9.5, F, B, 'liso', 0x9a978f);

  // ---------- roof: single slope rising to the right ----------
  const z0 = F - 0.22, z1 = 7.3, yl = 9.55, yr = 10.15, g = 0.1;
  for (const z of [F, B])
    cuad([L, 9.45, z], [R, 9.45, z], [R, yr, z], [L, yl + 0.02, z], 'liso', 0xaaa79e);
  pano('der', F, B, 9.45, yr, R, 'ladrillo', LAD);
  pano('izq', F, B, 9.45, yl + 0.02, L, 'liso', 0x8f8c84);
  cuad([0, yl, z0], [6.7, yr, z0], [6.7, yr, z1], [0, yl, z1], 'metal', 0x5d5650);
  cuad([0, yl + g, z0], [6.7, yr + g, z0], [6.7, yr + g, z1], [0, yl + g, z1], 'metal', 0x8b857c);
  for (const z of [z0, z1])
    cuad([0, yl, z], [6.7, yr, z], [6.7, yr + g, z], [0, yl + g, z], 'metal', 0x4b4540);
  pano('izq', z0, z1, yl, yl + g, 0, 'metal', 0x4b4540);
  pano('der', z0, z1, yr, yr + g, 6.7, 'metal', 0x4b4540);
  // corrugation ribs
  for (let i = 0; i < 24; i++) {
    const z = z0 + 0.12 + i * 0.32;
    cuad([0, yl + g + 0.02, z], [6.7, yr + g + 0.02, z], [6.7, yr + g + 0.02, z + 0.1], [0, yl + g + 0.02, z + 0.1], 'metal', 0x716a61);
  }

  // ---------- fourth floor: ribbon glazing ----------
  const cintaF = [[0.3, 1.25, 1], [1.25, 1.6, 0], [1.6, 2.35, 1], [2.35, 2.7, 0], [2.7, 3.35, 0], [3.35, 3.9, 1], [3.9, 4.25, 0], [4.25, 5.9, 1], [5.9, 6.42, 0]];
  for (const [a, b, c] of cintaF)
    ventana('frente', a, b, 8.4, 9.42, F, { vidrio: c ? CORT : VID, marco: MARCO, grosor: 0.05, nx: b - a > 1.2 ? 2 : 1 });
  const nL = 9, aL = F + 0.1, wL = (7.05 - aL) / nL;
  for (let i = 0; i < nL; i++)
    ventana('izq', aL + i * wL, aL + (i + 1) * wL, 8.4, 9.42, L, { vidrio: [1, 3, 6].includes(i) ? VID : CORT, marco: MARCO, grosor: 0.05 });
  caja(L - 0.05, L + 0.09, 8.36, 9.5, F - 0.05, F + 0.09, 'metal', MARCO);

  // ---------- windows, second and third floors ----------
  const vf = (a, b, y0, y1, p, m, nx) => {
    ventana('frente', a, b, y0, y1, p, { vidrio: VID, marco: m, grosor: 0.08, nx });
    caja(a - 0.06, b + 0.06, y0 - 0.08, y0, p - 0.09, p + 0.02, 'concreto', 0x8d877d);
  };
  vf(0.9, 2.85, 3.5, 4.72, F, CAFE, 3);
  vf(3.8, 5.85, 3.5, 4.72, F, CAFE, 3);
  vf(0.95, 2.8, 5.65, 6.85, F - 0.02, MARCO, 3);
  vf(3.75, 5.85, 5.65, 6.85, F - 0.02, MARCO, 3);

  const vi = (a, b, y0, y1, p, m, c, nx) => {
    ventana('izq', a, b, y0, y1, p, { vidrio: c, marco: m, grosor: 0.08, nx });
    caja(p - 0.09, p + 0.02, y0 - 0.08, y0, a - 0.06, b + 0.06, 'concreto', 0x8d877d);
  };
  vi(0.6, 2.75, 3.5, 4.7, L, CAFE, 0x6b5a48, 4);
  vi(4.4, 6.4, 3.5, 4.7, L, CAFE, 0x94694e, 3);
  vi(1.15, 2.85, 5.65, 6.8, L - 0.02, CAFE, 0x75818d, 2);
  vi(4.6, 6.5, 5.65, 6.8, L - 0.02, MARCO, VID, 3);

  // downpipe and conduits on the main facade
  caja(3.28, 3.35, 2.92, 7.1, F - 0.09, F, 'metal', 0x6d6a66);
  caja(6.38, 6.44, 2.92, 7.1, F - 0.08, F, 'metal', 0x77736c);
  caja(6.0, 6.3, 3.1, 3.35, F - 0.04, F, 'metal', 0x55585c);

  // ---------- sign ----------
  caja(0.75, 3.15, 2.62, 3.32, F - 0.17, F, 'metal', 0x3c4a3e);
  aviso('frente', 0.79, 3.11, 2.66, 3.28, F - 0.18, 'EL MONO JOSE', { fondo: 0x3f7a58, tinta: 0xf0e8d0 });

  // ---------- ground floor, main facade ----------
  // roller shutter
  caja(0.85, 0.95, 0, 2.6, -0.07, 0, 'metal', 0x6b5550);
  caja(3.05, 3.15, 0, 2.6, -0.07, 0, 'metal', 0x6b5550);
  caja(0.85, 3.15, 2.45, 2.62, -0.1, 0, 'metal', 0x77797c);
  pano('frente', 0.95, 3.05, 0.03, 2.45, -0.035, 'metal', 0x8b8e92);
  for (let i = 0; i < 17; i++)
    pano('frente', 0.95, 3.05, 0.1 + i * 0.14, 0.135 + i * 0.14, -0.042, 'metal', 0x65686d);
  // graffiti strokes
  const trazo = (x0, y0, x1, y1, w, z, c) => {
    const dx = x1 - x0, dy = y1 - y0, d = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / d * w / 2, ny = dx / d * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', c);
  };
  const linea = (pts, w, z, c) => {
    for (let i = 0; i + 1 < pts.length; i++) trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, z, c);
  };
  cuad([1.0, 0.3, -0.047], [3.0, 0.25, -0.047], [2.95, 1.65, -0.047], [1.05, 1.75, -0.047], 'liso', 0x303238);
  const GR = 0xc4c8cc;
  linea([[1.05, 1.65], [1.2, 0.6], [1.45, 0.4], [1.6, 1.0], [1.4, 1.6]], 0.06, -0.052, GR);
  linea([[1.65, 1.7], [1.75, 0.6], [2.0, 0.4], [2.2, 0.9], [2.0, 1.55], [1.8, 1.2]], 0.06, -0.052, GR);
  linea([[2.25, 1.65], [2.35, 0.5], [2.6, 0.35], [2.85, 0.8], [2.65, 1.2], [2.9, 1.55]], 0.06, -0.052, GR);

  // utility meter boxes
  caja(3.45, 4.05, 1.15, 2.3, -0.07, 0, 'metal', 0x9b9288);
  rejilla(3.47, 4.03, 1.18, 2.27, 2, 3, (a, b, c, d) => {
    pano('frente', a, b, c, d, -0.075, 'metal', 0xb0a79b);
    pano('frente', a + 0.06, b - 0.06, c + 0.12, d - 0.05, -0.08, 'vidrio', 0x4c5257);
  }, { margenX: 0.03, margenY: 0.03 });
  // dark low cabinet
  caja(4.12, 4.98, 0.15, 1.45, -0.06, 0, 'metal', 0x2b3640);
  rejilla(4.14, 4.96, 0.18, 1.42, 3, 4, (a, b, c, d) =>
    pano('frente', a, b, c, d, -0.066, 'metal', 0x46545f), { margenX: 0.03, margenY: 0.03 });
  // white vents
  for (const x of [3.5, 5.05]) {
    caja(x, x + 0.4, 0.2, 0.65, -0.04, 0, 'liso', 0xc9c6c0);
    for (let i = 0; i < 4; i++)
      pano('frente', x + 0.05, x + 0.35, 0.26 + i * 0.09, 0.3 + i * 0.09, -0.045, 'liso', 0x6d6a68);
  }
  // graffiti tag on the salmon wall
  const NG = 0x2d2528;
  linea([[4.65, 1.75], [4.9, 2.2], [5.0, 1.7], [5.2, 2.1], [5.3, 1.6]], 0.035, -0.008, NG);
  linea([[4.75, 2.05], [5.35, 1.85]], 0.03, -0.008, NG);
  linea([[5.15, 1.5], [5.35, 1.2], [5.1, 1.0], [5.4, 0.8]], 0.035, -0.008, NG);
  // entrance door at the right end
  caja(5.55, 5.63, 0, 2.4, -0.07, 0, 'metal', 0x3a2e2b);
  caja(6.27, 6.35, 0, 2.4, -0.07, 0, 'metal', 0x3a2e2b);
  caja(5.55, 6.35, 2.32, 2.4, -0.07, 0, 'metal', 0x3a2e2b);
  pano('frente', 5.63, 6.27, 0.03, 2.32, -0.02, 'metal', 0x2a2627);
  pano('frente', 5.7, 6.2, 0.2, 1.0, -0.03, 'metal', 0x40393a);
  ventana('frente', 5.7, 6.2, 1.15, 2.2, -0.02, { vidrio: 0x3d464e, marco: 0x3a2e2b, grosor: 0.04, saliente: 0.03, nx: 2, ny: 3 });

  // ---------- ground floor, left side ----------
  const P = 0.4;
  ventana('izq', 1.5, 3.3, 0.95, 2.2, P, { vidrio: 0x59636b, marco: 0x6f6d6b, grosor: 0.07, nx: 6, ny: 2 });
  pano('izq', 0.35, 1.15, 1.1, 2.15, P - 0.01, 'liso', 0xa9aeb5);
  rejilla(0.38, 1.12, 1.13, 2.12, 2, 3, (a, b, c, d, i, j) =>
    pano('izq', a, b, c, d, P - 0.016, 'liso', (i + j) % 2 ? 0x59687a : 0xc3c5c6), { margenX: 0.04, margenY: 0.04 });
  caja(P - 0.05, P, 0, 2.2, 4.3, 5.2, 'metal', 0x4a4443);
  pano('izq', 4.38, 5.12, 0.05, 2.1, P - 0.056, 'metal', 0x655d5a);
  ventana('izq', 5.7, 6.8, 1.0, 2.1, P, { vidrio: VID, marco: 0x6f6d6b, nx: 3 });
  const tagIzq = [[1.3, 0.3], [1.7, 0.85], [2.0, 0.3], [2.4, 0.85], [2.7, 0.3], [3.1, 0.85], [3.5, 0.3], [3.9, 0.85]];
  for (let i = 0; i + 1 < tagIzq.length; i++) {
    const a = tagIzq[i], b = tagIzq[i + 1];
    cuad([P - 0.01, a[1], a[0]], [P - 0.01, b[1], b[0]], [P - 0.01, b[1], b[0] + 0.12], [P - 0.01, a[1], a[0] + 0.12], 'liso', i % 2 ? 0xb99a3f : 0x353037);
  }

  // ---------- right party wall: exposed brick with slab lines ----------
  pano('der', F, B, 2.95, 9.5, R + 0.012, 'ladrillo', LAD);
  for (const y of [5.1, 7.1, 8.3])
    pano('der', F, B, y, y + 0.2, R + 0.02, 'concreto', 0x968d80);

  // ---------- back (inferred): plain rendered wall with small windows ----------
  for (const y of [3.7, 5.8, 8.45]) {
    ventana('fondo', 1.1, 2.5, y, y + 0.95, B, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('fondo', 4.5, 5.4, y + 0.2, y + 0.95, B, { vidrio: VID, marco: MARCO });
  }
}
