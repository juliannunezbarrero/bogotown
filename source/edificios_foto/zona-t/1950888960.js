export const medidas = { ancho: 10, fondo: 16, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9bd84, CREMA2 = 0xcaad74, BORDE = 0xb89c68, OSC = 0x2b2826;
  const REJA = 0xd2cfc2, NEGRO = 0x1f1f20, GRIS = 0x8b8a85, CORTINA = 0xa9aaa2, VID = 0x39434a;
  const X0 = 0.1, X1 = 10, ZF = 0.1, ZB = 0.45, H = 6.35;

  // ---------- main volumes (L-shaped plan) ----------
  caja(X0, 4, 0, H, ZB, 10.95, 'liso', CREMA);
  caja(4, X1, 0, H, ZB, 15.88, 'liso', CREMA);

  // ---------- front skin with real openings ----------
  const muro = (a, b, y0, y1) => caja(a, b, y0, y1, ZF, ZB, 'liso', CREMA);
  // ground floor
  muro(X0, 5.5, 0, 2.85);
  muro(7.05, 7.5, 0, 2.85);
  muro(9.7, X1, 0, 2.85);
  muro(5.5, 7.05, 2.5, 2.85);
  muro(7.5, 9.7, 2.65, 2.85);
  // upper floor
  muro(X0, X1, 2.85, 3.65);
  muro(X0, 1.15, 3.65, 5.6);
  muro(1.15, 4.65, 3.65, 4.15);
  muro(4.65, 5.75, 3.65, 5.6);
  muro(6.9, 8.0, 3.65, 5.6);
  muro(8.0, 9.65, 3.65, 4.15);
  muro(9.65, X1, 3.65, 5.6);
  muro(X0, X1, 5.6, H);

  // projecting ledge between floors, window sills, top band
  caja(X0, X1, 2.8, 2.92, -0.02, ZF, 'liso', CREMA2);
  caja(1.0, 4.85, 4.03, 4.15, -0.06, 0.42, 'liso', CREMA2);
  caja(5.6, 7.15, 3.53, 3.65, -0.06, 0.42, 'liso', CREMA2);
  caja(7.85, 9.85, 4.03, 4.15, -0.06, 0.42, 'liso', CREMA2);
  caja(X0, X1, 6.0, 6.5, -0.15, 0.3, 'liso', CREMA);
  caja(X0, X1, 6.5, 6.6, -0.2, 0.35, 'liso', BORDE);

  // ---------- upper windows ----------
  // wide left window: dark end panes with transoms, curtained centre
  const hoja = (a, b, y0, y1, color, nx) =>
    ventana('frente', a, b, y0, y1, ZB, {vidrio: color, marco: OSC, grosor: 0.06, saliente: 0.06, nx: nx, ny: 1});
  hoja(1.15, 1.9, 5.1, 5.6, NEGRO, 1);
  hoja(1.15, 1.9, 4.15, 5.1, CORTINA, 1);
  hoja(1.9, 3.7, 4.15, 5.6, CORTINA, 2);
  hoja(3.7, 4.65, 5.1, 5.6, NEGRO, 1);
  hoja(3.7, 4.65, 4.15, 5.1, CORTINA, 2);
  // tall narrow window
  hoja(5.75, 6.9, 3.65, 5.6, VID, 2);
  // right window
  hoja(8.0, 8.5, 4.15, 5.6, VID, 1);
  hoja(8.5, 9.2, 4.15, 5.6, CORTINA, 1);
  hoja(9.2, 9.65, 4.15, 5.6, VID, 1);

  // security bars
  const barras = (a, b, y0, y1, n, m, z, color) => {
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.011, x + 0.011, y0, y1, z, z + 0.022, 'metal', color);
    }
    for (let j = 1; j < m; j++) {
      const y = y0 + (y1 - y0) * j / m;
      caja(a, b, y - 0.012, y + 0.012, z, z + 0.022, 'metal', color);
    }
  };
  barras(1.15, 4.65, 4.15, 5.6, 24, 3, 0.33, 0x8f8d84);
  barras(5.75, 6.9, 3.65, 5.6, 9, 7, 0.33, REJA);
  barras(8.0, 9.65, 4.15, 5.6, 13, 5, 0.33, REJA);

  // ---------- ground floor ----------
  // entrance: dark door with glass and grille
  ventana('frente', 5.5, 6.3, 0.1, 2.5, ZB, {vidrio: 0x24282a, marco: OSC, nx: 1, ny: 2});
  ventana('frente', 6.3, 7.05, 0.1, 2.5, ZB, {vidrio: 0x2d3335, marco: OSC, nx: 1, ny: 2});
  caja(5.5, 7.05, 0, 0.1, ZF, ZB, 'concreto', 0x99958c);
  barras(5.5, 7.05, 0.1, 2.5, 12, 4, 0.28, 0xb9b19a);
  // wide grilled opening
  ventana('frente', 7.5, 9.7, 0.05, 2.65, ZB, {vidrio: 0x2a3033, marco: OSC, nx: 3, ny: 2});
  caja(7.5, 9.7, 0, 0.05, ZF, ZB, 'concreto', 0x99958c);
  barras(7.5, 9.7, 0.05, 2.65, 17, 5, 0.28, REJA);
  // loading zone sign
  caja(8.0, 9.2, 1.95, 2.55, 0.22, 0.3, 'metal', 0x1d3f8c);
  aviso('frente', 8.0, 9.2, 1.95, 2.55, 0.21, 'ZONA DE CARGA Y DESCARGA', {fondo: 0x1d3f8c, tinta: 0xffffff});
  // small service window and meter box under the canopy
  ventana('frente', 1.5, 3.0, 1.1, 2.2, ZF, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  caja(4.4, 4.9, 1.4, 2.05, -0.03, ZF, 'metal', 0xb9b7ae);
  // small yellow plate above the openings
  caja(7.55, 7.95, 2.95, 3.12, 0.05, ZF, 'liso', 0xd2a02c);
  // plinth
  caja(X0, 5.5, 0, 0.3, 0.04, ZF, 'concreto', 0xa8946c);

  // grey canopy over the left part and entrance
  inclinado(1.6, 7.1, 2.5, -1.2, 2.78, ZF, 'metal', GRIS);
  cuad([1.6, 2.46, -1.2], [7.1, 2.46, -1.2], [7.1, 2.74, ZF], [1.6, 2.74, ZF], 'metal', 0x6d6b66);
  caja(1.6, 7.1, 2.42, 2.52, -1.23, -1.18, 'metal', 0x6d6b66);
  for (let i = 0; i < 4; i++) {
    const x = 1.65 + i * 1.8;
    cuad([x, 2.4, -1.2], [x, 2.5, -1.2], [x, 2.76, ZF], [x, 2.66, ZF], 'metal', 0x55534f);
  }
  caja(1.62, 1.68, 0, 2.46, -1.2, -1.14, 'metal', 0x4a4744);
  caja(7.02, 7.08, 0, 2.46, -1.2, -1.14, 'metal', 0x4a4744);

  // slanted wing wall at the right end
  const wa = 9.76, wb = 9.98;
  cuad([wa, 0, ZF], [wa, 0, -1.1], [wa, 2.8, -0.15], [wa, 2.8, ZF], 'liso', CREMA);
  cuad([wb, 0, ZF], [wb, 0, -1.1], [wb, 2.8, -0.15], [wb, 2.8, ZF], 'liso', CREMA);
  cuad([wa, 0, -1.1], [wb, 0, -1.1], [wb, 2.8, -0.15], [wa, 2.8, -0.15], 'liso', CREMA2);
  cuad([wa, 2.8, -0.15], [wb, 2.8, -0.15], [wb, 2.8, ZF], [wa, 2.8, ZF], 'liso', CREMA2);

  // rainwater pipe at the left party line
  caja(0.14, 0.22, 0, 6.0, 0.02, ZF, 'metal', 0x9c8a63);

  // ---------- roof ----------
  techo(X0, 4, 0.35, 10.95, H + 0.01, 'concreto', 0x8f8d87);
  techo(4, X1, 0.35, 15.88, H + 0.01, 'concreto', 0x8f8d87);
  // side and rear parapets
  caja(X0, X0 + 0.15, H, 6.6, 0.35, 10.95, 'liso', CREMA2);
  caja(X1 - 0.15, X1, H, 6.6, 0.35, 15.88, 'liso', CREMA2);
  caja(X0, 4.15, H, 6.6, 10.8, 10.95, 'liso', CREMA2);
  caja(4, 4.15, H, 6.6, 10.95, 15.88, 'liso', CREMA2);
  caja(4, X1, H, 6.6, 15.73, 15.88, 'liso', CREMA2);
  // low corrugated roof sheets behind the parapet
  inclinado(0.25, 9.85, 6.37, 1.2, 6.85, 5.8, 'metal', 0xa3a29d);
  cuad([0.25, 6.85, 5.8], [9.85, 6.85, 5.8], [9.85, 6.37, 10.4], [0.25, 6.37, 10.4], 'metal', 0x989791);
  for (const x of [0.25, 9.85]) {
    cuad([x, 6.36, 1.2], [x, 6.85, 5.8], [x, 6.36, 10.4], [x, 6.36, 5.8], 'liso', CREMA2);
  }
  for (let i = 1; i < 16; i++) {
    const x = 0.25 + i * 0.6;
    cuad([x - 0.03, 6.385, 1.2], [x + 0.03, 6.385, 1.2], [x + 0.03, 6.865, 5.8], [x - 0.03, 6.865, 5.8], 'metal', 0x83827d);
  }

  // razor-wire coils along the front parapet
  const R = 0.29, CY = 6.88, N = 12, W = 0.012;
  for (let k = 0; k < 27; k++) {
    const cx = 0.48 + k * 0.348;
    const inc = (k % 2 === 0) ? 0.12 : -0.12;
    for (let s = 0; s < N; s++) {
      const t0 = s * 2 * Math.PI / N, t1 = (s + 1) * 2 * Math.PI / N;
      const q = (t, r) => [cx + Math.cos(t) * r, CY + Math.sin(t) * r, 0.08 + Math.cos(t) * inc];
      cuad(q(t0, R - W), q(t1, R - W), q(t1, R + W), q(t0, R + W), 'metal', 0xb4b6b6);
    }
  }
  for (let i = 0; i < 6; i++) {
    const x = 0.2 + i * 1.92;
    caja(x - 0.015, x + 0.015, 6.58, 7.22, 0.07, 0.1, 'metal', 0x6b6a66);
  }
  caja(0.2, 9.8, 6.87, 6.885, 0.075, 0.09, 'metal', 0x9a9c9c);

  // ---------- rear and courtyard facades ----------
  ventana('fondo', 4.8, 6.4, 4.1, 5.5, 15.88, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  ventana('fondo', 7.6, 9.2, 4.1, 5.5, 15.88, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  ventana('fondo', 4.8, 6.4, 1.1, 2.4, 15.88, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  ventana('fondo', 7.9, 8.9, 0.05, 2.3, 15.88, {vidrio: 0x2d3335, marco: OSC, nx: 1, ny: 2});
  ventana('fondo', 1.2, 2.8, 4.1, 5.5, 10.95, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  ventana('fondo', 1.2, 2.8, 1.1, 2.4, 10.95, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
}
