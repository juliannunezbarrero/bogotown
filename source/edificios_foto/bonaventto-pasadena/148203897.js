export const medidas = { ancho: 9.9, fondo: 24.3, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9c49a, MURO = 0xd2c3a8, VERDE = 0x3f7560, VERDE2 = 0x5d9a84;
  const BLANCO = 0xe6e6e2, TEJA = 0x9a8781, GRIS = 0x8d8a84;
  const CORTINA = 0x4a201c, CLARO = 0x98a3a9, OSCURO = 0x3a4246;
  const F = 2.8; // front plane of the house, behind the street wall

  // ---------- Main two-storey volume ----------
  const X0 = 1.06, X1 = 9.88, ZB = 8.15;
  caja(X0, X1, 0, 5.56, F, ZB, 'concreto', CREMA);
  // green roof edge, overhanging on the front and left
  caja(0.92, 9.89, 5.54, 5.72, F - 0.18, ZB, 'liso', VERDE);
  caja(0.95, X0 + 0.02, 5.3, 5.54, F - 0.12, ZB, 'concreto', CREMA);
  // low-pitched sheet roof
  const ZR = 5.5, YR = 6.15, ZE = F - 0.16;
  inclinado(0.94, 9.88, 5.72, ZE, YR, ZR, 'metal', TEJA);
  cuad([0.94, YR, ZR], [9.88, YR, ZR], [9.88, 5.72, ZB], [0.94, 5.72, ZB], 'metal', TEJA);
  for (const x of [0.94, 9.88]) {
    cuad([x, 5.7, ZE], [x, 5.7, ZB], [x, YR, ZR + 0.04], [x, YR, ZR - 0.04], 'liso', CREMA);
  }
  for (let i = 1; i < 12; i++) {
    const x = 0.94 + i * 8.94 / 12;
    inclinado(x - 0.02, x + 0.02, 5.735, ZE, YR + 0.015, ZR, 'metal', 0x7d6a65);
  }

  // Roof tank on its masonry base, and service mast
  caja(4.3, 5.3, 5.7, 6.4, 5.0, 6.0, 'concreto', 0xc4b595);
  const cxT = 4.8, czT = 5.5, rT = 0.46;
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
    const ax = cxT + rT * Math.cos(a), az = czT + rT * Math.sin(a);
    const bx = cxT + rT * Math.cos(b), bz = czT + rT * Math.sin(b);
    cuad([ax, 6.38, az], [bx, 6.38, bz], [bx, 6.9, bz], [ax, 6.9, az], 'liso', 0x2c2f31);
    cuad([ax, 6.9, az], [bx, 6.9, bz],
      [cxT + 0.1 * Math.cos(b), 7.02, czT + 0.1 * Math.sin(b)],
      [cxT + 0.1 * Math.cos(a), 7.02, czT + 0.1 * Math.sin(a)], 'liso', 0x373a3c);
  }
  techo(cxT - 0.1, cxT + 0.1, czT - 0.1, czT + 0.1, 7.02, 'liso', 0x373a3c);
  caja(3.75, 3.81, 5.68, 6.5, 2.85, 2.91, 'metal', 0x3a3a3a);
  caja(3.7, 3.88, 6.2, 6.42, 2.82, 2.94, 'metal', 0x2e2e2e);

  // ---------- Upper front windows ----------
  const sill = (a, b, y) => caja(a, b, y - 0.17, y, F - 0.16, F + 0.02, 'liso', VERDE);
  // left: large pane with red curtains, narrow casement with transom
  ventana('frente', 1.42, 3.06, 3.7, 5.2, F, {vidrio: CORTINA, marco: BLANCO, grosor: 0.06});
  ventana('frente', 3.06, 3.5, 3.7, 4.93, F, {vidrio: CORTINA, marco: BLANCO, grosor: 0.06});
  ventana('frente', 3.06, 3.5, 4.93, 5.2, F, {vidrio: OSCURO, marco: BLANCO, grosor: 0.05});
  sill(1.36, 3.58, 3.7);
  // centre: small-paned window
  ventana('frente', 5.88, 7.02, 3.7, 5.2, F, {vidrio: 0x7f8b90, marco: BLANCO, grosor: 0.05, nx: 4, ny: 5});
  sill(5.84, 7.08, 3.7);
  // right: wide window with pale curtains
  ventana('frente', 7.28, 8.2, 3.7, 5.2, F, {vidrio: CLARO, marco: BLANCO, grosor: 0.05});
  ventana('frente', 8.2, 8.62, 3.7, 4.93, F, {vidrio: CLARO, marco: BLANCO, grosor: 0.05});
  ventana('frente', 8.2, 8.62, 4.93, 5.2, F, {vidrio: OSCURO, marco: BLANCO, grosor: 0.05});
  ventana('frente', 8.62, 9.54, 3.7, 5.2, F, {vidrio: CLARO, marco: BLANCO, grosor: 0.05});
  sill(7.22, 9.6, 3.7);
  pano('frente', 7.14, 7.165, 0, 5.54, F - 0.01, 'liso', 0xa8946e);

  // ---------- Ground floor behind the street wall ----------
  ventana('frente', 1.7, 4.3, 0.9, 2.3, F, {vidrio: OSCURO, marco: BLANCO, nx: 3});
  sill(1.62, 4.38, 0.9);
  caja(5.2, 6.15, 0, 2.2, F - 0.05, F + 0.02, 'liso', 0x6a4a34);
  pano('frente', 5.3, 6.05, 1.6, 2.05, F - 0.06, 'vidrio', OSCURO);
  ventana('frente', 6.75, 9.3, 0.9, 2.3, F, {vidrio: OSCURO, marco: BLANCO, nx: 5});
  sill(6.68, 9.38, 0.9);
  caja(0.95, 9.87, 0, 0.06, 0.12, F + 0.02, 'ladrillo', 0x8a6458);

  // ---------- Left side facade ----------
  for (const [a, b] of [[3.4, 5.1], [5.8, 7.6]]) {
    ventana('izq', a, b, 3.7, 5.15, X0, {vidrio: CLARO, marco: BLANCO, nx: 3, saliente: 0.05});
    caja(0.92, X0 + 0.02, 3.53, 3.7, a - 0.06, b + 0.06, 'liso', VERDE);
    ventana('izq', a, b, 0.9, 2.3, X0, {vidrio: OSCURO, marco: BLANCO, nx: 3, saliente: 0.05});
    caja(0.92, X0 + 0.02, 0.73, 0.9, a - 0.06, b + 0.06, 'liso', VERDE);
  }

  // ---------- Street wall with arches and gate ----------
  const W0 = 0.12, W1 = 0.32, T = 2.42;
  const muro = (a, b, y0, y1) => caja(a, b, y0, y1, W0, W1, 'concreto', MURO);
  muro(0.92, 2.15, 0, T);
  muro(4.45, 5.3, 0, T);
  muro(7.6, 8.2, 0, T);
  muro(9.64, 9.88, 0, T);
  // green coping: lower band and sloping cap
  caja(0.92, 9.88, T - 0.02, 2.55, 0.03, 0.4, 'liso', VERDE);
  inclinado(0.92, 9.88, 2.55, 0.0, 2.8, 0.3, 'liso', VERDE2);
  cuad([0.92, 2.8, 0.3], [9.88, 2.8, 0.3], [9.88, 2.54, 0.42], [0.92, 2.54, 0.42], 'liso', VERDE2);
  for (const x of [0.92, 9.88]) {
    cuad([x, 2.54, 0.0], [x, 2.54, 0.42], [x, 2.8, 0.31], [x, 2.8, 0.29], 'liso', VERDE);
  }
  for (const x of [2.5, 4.9, 7.6]) caja(x, x + 0.04, 2.4, 2.66, -0.02, 0.1, 'liso', VERDE);

  const barra = (xa, ya, xb, yb, z, w, color) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    if (l < 0.01) return;
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'metal', color);
  };

  const arco = (cx, rx, ry, ys, yb, rayos) => {
    muro(cx - rx, cx + rx, 0, yb);
    const N = 18;
    for (let i = 0; i < N; i++) {
      const a = Math.PI - i * Math.PI / N, b = Math.PI - (i + 1) * Math.PI / N;
      const xa = cx + rx * Math.cos(a), ya = ys + ry * Math.sin(a);
      const xb = cx + rx * Math.cos(b), y2 = ys + ry * Math.sin(b);
      for (const z of [W0, W1]) {
        cuad([xa, ya, z], [xb, y2, z], [xb, T, z], [xa, T, z], 'concreto', MURO);
      }
      cuad([xa, ya, W0], [xb, y2, W0], [xb, y2, W1], [xa, ya, W1], 'concreto', 0xb9a98c);
    }
    // fan-shaped white grille
    const zm = (W0 + W1) / 2;
    for (let i = 0; i <= rayos; i++) {
      const a = Math.PI * i / rayos;
      barra(cx, yb, cx + rx * Math.cos(a), ys + ry * Math.sin(a), zm, 0.025, BLANCO);
    }
    const M = 12, k = 0.36;
    for (let i = 0; i < M; i++) {
      const a = Math.PI * i / M, b = Math.PI * (i + 1) / M;
      barra(cx + rx * k * Math.cos(a), yb + rx * k * Math.sin(a),
        cx + rx * k * Math.cos(b), yb + rx * k * Math.sin(b), zm - 0.01, 0.025, BLANCO);
    }
    barra(cx - rx, yb + 0.02, cx + rx, yb + 0.02, zm, 0.04, BLANCO);
  };
  arco(3.3, 1.15, 1.15, 1.0, 0.45, 16);
  arco(8.92, 0.72, 0.98, 1.15, 0.45, 14);

  // Vehicle gate: white frame, radiating bars and concentric arcs
  const G0 = 5.3, G1 = 7.6, GY0 = 0.08, GY1 = 2.4, gz = 0.2;
  caja(G0, G0 + 0.08, 0, T, 0.13, 0.25, 'metal', BLANCO);
  caja(G1 - 0.08, G1, 0, T, 0.13, 0.25, 'metal', BLANCO);
  caja(G0, G1, GY1 - 0.08, T, 0.13, 0.25, 'metal', BLANCO);
  caja(G0, G1, 0.05, 0.14, 0.13, 0.25, 'metal', BLANCO);
  const gx = 6.65, gy = 0.14;
  const NB = 30;
  for (let i = 1; i < NB; i++) {
    const a = Math.PI * i / NB, c = Math.cos(a), s = Math.sin(a);
    let t = (GY1 - 0.06 - gy) / s;
    if (c > 0.001) t = Math.min(t, (G1 - 0.06 - gx) / c);
    if (c < -0.001) t = Math.min(t, (G0 + 0.06 - gx) / c);
    barra(gx, gy, gx + c * t, gy + s * t, gz, 0.024, BLANCO);
  }
  for (const r of [0.42, 0.86]) {
    for (let i = 0; i < 16; i++) {
      const a = Math.PI * i / 16, b = Math.PI * (i + 1) / 16;
      barra(gx + r * Math.cos(a), gy + r * Math.sin(a), gx + r * Math.cos(b), gy + r * Math.sin(b), gz - 0.012, 0.035, BLANCO);
    }
  }
  // letter box, blue plaque and doorbell
  caja(7.72, 8.02, 1.5, 1.88, 0.07, 0.13, 'metal', BLANCO);
  pano('frente', 7.78, 7.96, 1.58, 1.8, 0.06, 'liso', 0x4a5054);
  caja(4.8, 5.0, 1.33, 1.52, 0.1, 0.13, 'liso', 0x22345c);
  pano('frente', 4.83, 4.97, 1.46, 1.48, 0.095, 'liso', BLANCO);
  pano('frente', 4.83, 4.97, 1.41, 1.43, 0.095, 'liso', BLANCO);
  caja(5.07, 5.15, 1.35, 1.5, 0.1, 0.13, 'liso', 0xc9b893);

  // Side returns of the front garden wall
  caja(0.92, 1.1, 0, 2.45, W1 - 0.02, F + 0.05, 'concreto', MURO);
  caja(0.92, 1.14, 2.43, 2.62, W1, F + 0.05, 'liso', VERDE);
  caja(9.7, 9.88, 0, 2.45, W1 - 0.02, F + 0.05, 'concreto', MURO);
  caja(9.68, 9.88, 2.43, 2.62, W1, F + 0.05, 'liso', VERDE);

  // ---------- Middle link beside the courtyard ----------
  caja(0.06, 6.15, 0, 5.05, 8.12, 11.6, 'concreto', CREMA);
  caja(0.03, 6.18, 5.03, 5.2, 8.1, 11.62, 'liso', VERDE);
  techo(0.1, 6.1, 8.16, 11.58, 5.21, 'concreto', GRIS);
  ventana('izq', 9.1, 10.6, 3.5, 4.7, 0.06, {vidrio: CLARO, marco: BLANCO, nx: 2, saliente: 0.04});
  ventana('der', 9.0, 10.8, 3.5, 4.7, 6.15, {vidrio: CLARO, marco: BLANCO, nx: 3, saliente: 0.04});
  ventana('der', 9.0, 10.8, 0.3, 2.3, 6.15, {vidrio: OSCURO, marco: BLANCO, nx: 3, saliente: 0.04});
  // courtyard paving and boundary wall
  caja(6.1, 9.86, 0, 0.06, 8.1, 11.65, 'ladrillo', 0x8a6458);
  caja(9.7, 9.86, 0, 2.6, 8.1, 11.65, 'concreto', MURO);
  ventana('fondo', 6.9, 9.1, 3.7, 5.0, ZB, {vidrio: CLARO, marco: BLANCO, nx: 3, saliente: 0.04});

  // ---------- Rear volume ----------
  caja(0.98, 9.76, 0, 5.3, 11.58, 21.3, 'concreto', CREMA);
  caja(0.93, 9.79, 5.28, 5.46, 11.62, 21.36, 'liso', VERDE);
  techo(1.02, 9.72, 11.7, 21.28, 5.47, 'concreto', GRIS);
  ventana('frente', 6.8, 9.2, 3.5, 4.8, 11.58, {vidrio: CLARO, marco: BLANCO, nx: 3, saliente: 0.04});
  ventana('frente', 6.8, 9.2, 0.3, 2.3, 11.58, {vidrio: OSCURO, marco: BLANCO, nx: 3, saliente: 0.04});
  for (const z of [12.9, 15.8, 18.7]) {
    ventana('izq', z, z + 1.5, 3.5, 4.8, 0.98, {vidrio: CLARO, marco: BLANCO, nx: 2, saliente: 0.04});
    ventana('izq', z, z + 1.5, 1.0, 2.3, 0.98, {vidrio: OSCURO, marco: BLANCO, nx: 2, saliente: 0.04});
  }
  for (const x of [1.6, 4.8, 7.4]) {
    ventana('fondo', x, x + 1.7, 3.5, 4.8, 21.3, {vidrio: CLARO, marco: BLANCO, nx: 2, saliente: 0.04});
  }
  ventana('fondo', 4.8, 6.5, 0.9, 2.3, 21.3, {vidrio: OSCURO, marco: BLANCO, nx: 2, saliente: 0.04});
  ventana('fondo', 7.4, 9.1, 0.1, 2.3, 21.3, {vidrio: OSCURO, marco: BLANCO, nx: 2, saliente: 0.04});

  // Single-storey rear annex
  caja(0.98, 4.05, 0, 2.7, 21.25, 24.2, 'concreto', CREMA);
  caja(0.94, 4.09, 2.68, 2.84, 21.28, 24.25, 'liso', VERDE);
  techo(1.0, 4.03, 21.36, 24.2, 2.85, 'concreto', GRIS);
  ventana('fondo', 1.7, 3.3, 1.0, 2.2, 24.2, {vidrio: OSCURO, marco: BLANCO, nx: 2, saliente: 0.04});
}
