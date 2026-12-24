export const medidas = { ancho: 9.1, fondo: 23.3, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e1d8, LATERAL = 0xcfcabf, MADERA = 0x35261f, NEGRO = 0x1b1c1e;
  const TEJA = 0x9a6248, TEJA2 = 0xb57d5e, VIDRIO = 0x3d4a52, GRIS = 0x77746d, ZOCALO = 0x8b8379;
  const X0 = 0.1, X1 = 9.1, ZB = 16.3;

  // Massing: recessed ground floor, upper floor, rear wing
  caja(X0, X1, 0, 2.85, 0.6, ZB, 'liso', BLANCO);
  caja(X0, X1, 2.8, 5.7, 0, ZB, 'liso', BLANCO);
  caja(5.7, X1, 0, 5.5, ZB, 23.2, 'liso', LATERAL);

  // Front paving, plinth and floor band
  caja(X0, X1, 0, 0.1, -1.45, 0.65, 'concreto', 0x99938a);
  caja(X0, X1, 2.72, 2.95, -0.1, 0.62, 'liso', 0xf0eee7);

  // White ground-floor piers
  const pil = [[0.1, 0.45], [2.9, 3.35], [5.9, 6.35], [8.7, 9.1]];
  for (const [a, b] of pil) {
    caja(a, b, 0, 2.8, 0, 0.62, 'liso', 0xefede6);
    caja(a, b, 0.1, 0.4, -0.04, 0.05, 'concreto', ZOCALO);
  }

  // Dark timber doors with small gridded panes
  const bahias = [[0.45, 2.9], [3.35, 5.9], [6.35, 8.7]];
  for (const [a, b] of bahias) {
    caja(a, b, 0.1, 2.72, 0.5, 0.62, 'liso', MADERA);
    const n = 4, w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const l = a + i * w + 0.07, r = a + (i + 1) * w - 0.07;
      ventana('frente', l, r, 0.8, 2.22, 0.5, {vidrio: VIDRIO, marco: MADERA, grosor: 0.06, saliente: 0.05, nx: 2, ny: 4});
      ventana('frente', l, r, 2.3, 2.64, 0.5, {vidrio: VIDRIO, marco: MADERA, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
      caja(l + 0.03, r - 0.03, 0.22, 0.7, 0.46, 0.51, 'liso', 0x493429);
    }
    const m = (a + b) / 2;
    caja(m - 0.09, m - 0.06, 1.05, 1.3, 0.42, 0.51, 'metal', 0xa8935e);
  }

  // Upper windows behind dark projecting grilles
  for (const [a, b] of [[0.65, 2.75], [3.55, 5.7], [6.55, 8.6]]) {
    ventana('frente', a, b, 3.65, 5.05, 0, {vidrio: VIDRIO, marco: MADERA, grosor: 0.08, saliente: 0.06, nx: 4, ny: 2});
    caja(a - 0.1, b + 0.1, 3.5, 3.62, -0.24, 0.02, 'liso', 0xf0eee7);
    for (const y of [3.62, 4.3, 5.08]) {
      caja(a - 0.04, b + 0.04, y, y + 0.035, -0.22, -0.18, 'metal', NEGRO);
      caja(a - 0.04, a, y, y + 0.035, -0.22, 0.01, 'metal', NEGRO);
      caja(b, b + 0.04, y, y + 0.035, -0.22, 0.01, 'metal', NEGRO);
    }
    const n = 13;
    for (let i = 0; i <= n; i++) {
      const x = a - 0.03 + (b - a + 0.04) * i / n;
      caja(x, x + 0.02, 3.6, 5.11, -0.21, -0.19, 'metal', NEGRO);
    }
  }

  // Timber eave with exposed rafter ends
  caja(X0, X1, 5.38, 5.46, -0.88, 0.05, 'liso', 0x6d4b36);
  for (let i = 0; i < 16; i++) {
    const x = 0.15 + i * 0.585;
    caja(x, x + 0.1, 5.22, 5.4, -0.76, 0.03, 'liso', MADERA);
  }
  caja(X0, X1, 5.12, 5.24, -0.12, 0.03, 'liso', MADERA);
  caja(X0, X1, 5.4, 5.52, -0.94, -0.86, 'liso', TEJA);

  // Pitched roof: clay tiles in front, grey sheets behind
  inclinado(X0, X1, 5.51, -0.94, 6.7, 4.5, 'liso', TEJA);
  for (let i = 0; i < 36; i++) {
    const x = 0.13 + i * 0.249;
    inclinado(x, x + 0.13, 5.54, -0.95, 6.73, 4.5, 'liso', i % 3 ? TEJA2 : 0xa96f52);
    caja(x, x + 0.13, 5.46, 5.55, -0.97, -0.88, 'liso', i % 3 ? TEJA2 : 0xa96f52);
  }
  inclinado(X0, X1, 6.7, 4.5, 5.8, ZB, 'concreto', GRIS);
  caja(X0, X1, 6.62, 6.78, 4.38, 4.62, 'liso', TEJA);
  for (const x of [X0, X1]) {
    cuad([x, 5.7, 0], [x, 5.7, ZB], [x, 5.8, ZB], [x, 6.7, 4.5], 'liso', LATERAL);
    cuad([x, 5.42, -0.92], [x, 5.7, 0], [x, 6.7, 4.5], [x, 5.52, -0.92], 'liso', LATERAL);
  }
  pano('fondo', X0, X1, 5.68, 5.8, ZB, 'liso', LATERAL);

  // Chimney and vents
  caja(2.1, 2.55, 6.3, 7.1, 5.2, 5.65, 'concreto', 0x8d8579);
  caja(2.02, 2.63, 7.1, 7.2, 5.12, 5.73, 'concreto', 0x5e5a54);
  caja(6.3, 6.5, 6.3, 7.05, 5.6, 5.8, 'metal', 0x6b6a67);
  caja(6.2, 6.6, 7.05, 7.13, 5.5, 5.9, 'metal', 0x55534f);

  // Rear wing roof and parapet
  techo(5.7, X1, ZB, 23.2, 5.51, 'concreto', GRIS);
  caja(5.7, 5.85, 5.45, 5.75, ZB, 23.2, 'liso', LATERAL);
  caja(8.95, X1, 5.45, 5.75, ZB, 23.2, 'liso', LATERAL);
  caja(5.7, X1, 5.45, 5.75, 23.05, 23.2, 'liso', LATERAL);

  // Rear and patio openings
  const op = {vidrio: VIDRIO, marco: 0xe9e7e0, nx: 3, ny: 1};
  ventana('fondo', 0.9, 2.6, 3.7, 5.0, ZB, op);
  ventana('fondo', 3.4, 5.1, 3.7, 5.0, ZB, op);
  ventana('fondo', 0.9, 2.6, 1.0, 2.3, ZB, op);
  ventana('fondo', 3.4, 5.1, 0.1, 2.3, ZB, {vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 2});
  ventana('fondo', 6.5, 8.3, 3.7, 5.0, 23.2, op);
  ventana('fondo', 6.5, 8.3, 1.0, 2.3, 23.2, op);
  for (const z of [17.4, 20.3]) {
    ventana('izq', z, z + 1.6, 3.7, 5.0, 5.7, op);
    ventana('izq', z, z + 1.6, 1.0, 2.3, 5.7, op);
  }

  // Black street railing with posts and gate rails
  baranda('frente', 0.15, 9.05, 0.1, -1.38, {alto: 2.0, color: NEGRO, cada: 0.15});
  for (const x of [0.1, 3.05, 6.05, 8.98]) {
    caja(x, x + 0.12, 0, 2.25, -1.45, -1.33, 'metal', NEGRO);
  }
  for (const y of [0.22, 1.1, 1.85]) {
    caja(0.1, 9.1, y, y + 0.05, -1.41, -1.36, 'metal', NEGRO);
  }
}
