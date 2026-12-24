export const medidas = { ancho: 16.4, fondo: 19.3, alto: 11.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8765c, BR2 = 0x9a6a52, W = 0xe9e8e2, W2 = 0xc4c5c2, CREMA = 0xd8cdb6;
  const SLATE = 0x555b66, SLATE2 = 0x464c57, GL = 0x5d6b72, DARK = 0x2c3036;
  const X0 = 0.5, X1 = 15.75, ZB = 9.8;

  // ---------- main volume ----------
  caja(X0, X1, 0, 7.3, 0, ZB, 'ladrillo', BR);
  caja(X0 - 0.03, X1 + 0.03, 0, 0.25, -0.04, ZB + 0.03, 'concreto', 0x9b938a);

  // ---------- rear volumes ----------
  caja(11.55, 15.95, 0, 3.6, ZB - 0.05, 15.3, 'ladrillo', BR2);
  caja(11.5, 16.0, 3.6, 3.8, ZB, 15.3, 'concreto', 0xb9b4a9);
  caja(5.15, 16.0, 0, 5.9, 15.25, 18.55, 'ladrillo', BR2);
  caja(5.1, 16.05, 5.9, 6.1, 15.22, 18.6, 'concreto', 0xb9b4a9);
  techo(5.3, 15.85, 15.4, 18.4, 6.12, 'concreto', 0x85837e);

  // ---------- white frieze and cornice ----------
  caja(X0 - 0.05, X1 + 0.05, 6.82, 7.25, -0.08, ZB + 0.05, 'liso', W);
  caja(X0 - 0.08, X1 + 0.08, 6.78, 6.86, -0.13, ZB + 0.08, 'liso', W2);
  caja(0.35, 15.9, 7.22, 7.46, -0.5, 10.0, 'liso', W);
  caja(0.38, 15.87, 7.16, 7.23, -0.42, 9.97, 'liso', W2);
  for (let i = 0; i < 32; i++) {
    const x = 0.6 + i * 0.483;
    caja(x, x + 0.14, 7.02, 7.17, -0.36, -0.07, 'liso', W);
  }

  // ---------- hipped slate roof ----------
  const ex0 = 0.35, ex1 = 15.9, ez0 = -0.5, ez1 = 10.0, ey = 7.46;
  const rx0 = 2.6, rx1 = 13.5, rz = 4.75, ry = 10.6;
  cuad([ex0, ey, ez0], [ex1, ey, ez0], [rx1, ry, rz], [rx0, ry, rz], 'liso', SLATE);
  cuad([ex1, ey, ez1], [ex0, ey, ez1], [rx0, ry, rz], [rx1, ry, rz], 'liso', SLATE);
  cuad([ex0, ey, rz], [ex0, ey, ez0], [rx0, ry, rz], [ex0, ey, ez1], 'liso', SLATE2);
  cuad([ex1, ey, rz], [ex1, ey, ez1], [rx1, ry, rz], [ex1, ey, ez0], 'liso', SLATE2);
  for (let i = 1; i < 18; i++) {
    const t = i / 18, u = t + 0.009;
    const y0 = ey + (ry - ey) * t + 0.015, y1 = ey + (ry - ey) * u + 0.015;
    const z0 = ez0 + (rz - ez0) * t, z1 = ez0 + (rz - ez0) * u;
    inclinado(ex0 + (rx0 - ex0) * u, ex1 + (rx1 - ex1) * u, y0, z0, y1, z1, 'liso', SLATE2);
  }
  caja(rx0, rx1, ry - 0.08, ry + 0.06, rz - 0.1, rz + 0.1, 'liso', SLATE2);

  // ---------- dormers ----------
  function buhardilla(a, b, n) {
    caja(a, b, 8.0, 9.5, 1.0, 3.1, 'ladrillo', BR);
    pano('frente', a, b, 8.3, 9.5, 0.98, 'liso', W);
    caja(a - 0.12, b + 0.12, 9.48, 9.64, 0.82, 3.2, 'liso', W);
    techo(a - 0.1, b + 0.1, 0.84, 3.15, 9.655, 'liso', SLATE);
    caja(a - 0.05, b + 0.05, 8.3, 8.42, 0.9, 1.1, 'liso', W);
    const w = (b - a - 0.2) / n;
    for (let i = 0; i < n; i++) {
      ventana('frente', a + 0.1 + i * w + 0.03, a + 0.1 + (i + 1) * w - 0.03, 8.46, 9.42, 0.97,
        { vidrio: GL, marco: W, nx: 4, ny: 2, grosor: 0.06 });
    }
  }
  buhardilla(4.95, 9.15, 3);
  buhardilla(11.4, 12.95, 1);
  buhardilla(1.95, 3.5, 1);

  // ---------- chimney ----------
  caja(13.7, 14.9, 7.4, 11.3, 4.2, 5.3, 'ladrillo', BR);
  caja(13.62, 14.98, 10.95, 11.1, 4.12, 5.38, 'ladrillo', BR2);
  caja(13.55, 15.05, 11.3, 11.5, 4.05, 5.45, 'ladrillo', BR2);
  caja(13.8, 14.25, 11.5, 11.83, 4.4, 5.1, 'ladrillo', 0xa8644a);
  caja(14.4, 14.85, 11.5, 11.83, 4.4, 5.1, 'ladrillo', 0xa8644a);

  // ---------- upper-floor windows with shutters ----------
  function postigo(a, b) {
    caja(a, b, 4.95, 6.68, -0.09, 0, 'liso', W);
    for (let k = 0; k < 15; k++) {
      if (k === 7) continue;
      const y = 5.06 + k * 0.103;
      pano('frente', a + 0.07, b - 0.07, y, y + 0.04, -0.097, 'liso', 0xa9adae);
    }
  }
  function ventanaAlta(a, b, partes, nx) {
    caja(a - 0.08, b + 0.08, 6.65, 6.8, -0.06, 0, 'concreto', CREMA);
    const c = (a + b) / 2;
    caja(c - 0.13, c + 0.13, 6.62, 6.82, -0.11, 0, 'concreto', CREMA);
    caja(a - 0.06, b + 0.06, 4.86, 4.97, -0.14, 0, 'concreto', CREMA);
    const w = (b - a) / partes;
    for (let i = 0; i < partes; i++)
      ventana('frente', a + i * w, a + (i + 1) * w, 4.97, 6.64, -0.01,
        { vidrio: GL, marco: W, nx: nx, ny: 4, grosor: 0.06 });
    postigo(a - 0.6, a - 0.02);
    postigo(b + 0.02, b + 0.6);
  }
  ventanaAlta(2.6, 3.8, 1, 4);
  ventanaAlta(6.15, 8.4, 3, 3);
  ventanaAlta(10.6, 11.8, 1, 4);
  ventanaAlta(13.75, 14.95, 1, 4);

  // ---------- ground-floor projecting glass bays ----------
  function vitrina(a, b) {
    const z = -0.5;
    caja(a, b, 0, 0.15, z, 0, 'concreto', 0x8d8881);
    caja(a + 0.03, b - 0.03, 0.15, 3.1, z + 0.03, 0, 'vidrio', 0x6f7f82);
    for (const x of [a, b - 0.06]) caja(x, x + 0.06, 0.15, 3.1, z, z + 0.06, 'metal', 0x9a9f9f);
    caja((a + b) / 2 - 0.02, (a + b) / 2 + 0.02, 0.15, 3.1, z + 0.005, z + 0.04, 'metal', 0x9a9f9f);
    caja(a - 0.05, b + 0.05, 3.08, 3.18, z - 0.08, 0, 'metal', DARK);
    inclinado(a - 0.05, b + 0.05, 3.18, z - 0.08, 3.38, 0, 'metal', DARK);
    caja(a - 0.05, b + 0.05, 3.38, 3.5, -0.05, 0, 'concreto', CREMA);
  }
  vitrina(2.1, 3.8);
  vitrina(11.1, 12.75);
  vitrina(14.05, 15.6);

  // ---------- entrance portico ----------
  const px0 = 5.6, px1 = 9.65, pz = -1.35;
  caja(px0, px1, 0, 0.1, pz, 0, 'concreto', 0xb5a892);
  for (const x of [px0 + 0.08, px1 - 0.3]) {
    caja(x, x + 0.22, 0.1, 3.4, pz + 0.08, pz + 0.3, 'liso', W);
    caja(x - 0.05, x + 0.27, 0.1, 0.32, pz + 0.03, pz + 0.35, 'liso', W);
    caja(x - 0.05, x + 0.27, 3.25, 3.42, pz + 0.03, pz + 0.35, 'liso', W);
    caja(x + 0.03, x + 0.19, 0.1, 3.4, -0.1, 0, 'liso', W);
  }
  caja(px0, px1, 3.4, 3.84, pz, 0, 'liso', W);
  caja(px0 - 0.1, px1 + 0.1, 3.84, 3.98, pz - 0.1, 0, 'liso', W);
  caja(px0 - 0.03, px1 + 0.03, 3.4, 3.47, pz - 0.04, 0, 'liso', W2);
  for (let i = 0; i < 20; i++) {
    const x = px0 + 0.1 + i * 0.2;
    pano('frente', x, x + 0.06, 3.52, 3.8, pz - 0.008, 'liso', 0xa2a5a5);
  }
  for (let i = 0; i < 6; i++) {
    const z = pz + 0.12 + i * 0.2;
    pano('izq', z, z + 0.06, 3.52, 3.8, px0 - 0.008, 'liso', 0xa2a5a5);
    pano('der', z, z + 0.06, 3.52, 3.8, px1 + 0.008, 'liso', 0xa2a5a5);
  }

  // entrance doors
  caja(6.0, 6.75, 0.1, 2.6, -0.07, 0, 'liso', W);
  ventana('frente', 6.13, 6.62, 1.0, 2.45, -0.08, { vidrio: GL, marco: W, nx: 2, ny: 4, grosor: 0.05, saliente: 0.03 });
  pano('frente', 6.16, 6.59, 0.25, 0.85, -0.078, 'liso', W2);
  caja(6.75, 7.98, 0.1, 2.5, -0.1, 0, 'liso', W);
  ventana('frente', 6.87, 7.86, 0.15, 2.4, -0.11, { vidrio: 0x3d474a, marco: 0x4a3b30, nx: 2, ny: 3, grosor: 0.07, saliente: 0.03 });
  caja(7.98, 9.2, 0.1, 2.6, -0.07, 0, 'liso', W);
  for (const x of [8.1, 8.65]) {
    pano('frente', x, x + 0.43, 0.3, 1.15, -0.078, 'liso', 0xd6d7d3);
    pano('frente', x, x + 0.43, 1.3, 2.45, -0.078, 'liso', 0xd6d7d3);
  }
  // semicircular fanlight
  const cx = 7.365, cy = 2.5, N = 10;
  for (let i = 0; i < N; i++) {
    const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
    const P = (r, t, z) => [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
    cuad(P(0.08, a, -0.06), P(0.48, a, -0.06), P(0.48, b, -0.06), P(0.08, b, -0.06), 'vidrio', GL);
    cuad(P(0.47, a, -0.09), P(0.62, a, -0.09), P(0.62, b, -0.09), P(0.47, b, -0.09), 'liso', W);
    cuad(P(0.62, a, -0.09), P(0.62, a, 0), P(0.62, b, 0), P(0.62, b, -0.09), 'liso', W);
    if (i > 0 && i % 2 === 0)
      cuad(P(0.08, a - 0.03, -0.07), P(0.48, a - 0.03, -0.07), P(0.48, a + 0.03, -0.07), P(0.08, a + 0.03, -0.07), 'liso', W);
  }
  caja(cx - 0.1, cx + 0.1, 2.48, 2.6, -0.1, 0, 'liso', W);

  // ---------- climbing ivy on the facade ----------
  const zonas = [
    [3.9, 5.55, 0.1, 4.9], [4.45, 5.5, 4.8, 6.0], [0.6, 2.0, 2.6, 4.7],
    [2.0, 5.6, 3.6, 4.8], [5.5, 9.8, 4.2, 4.8], [9.05, 9.95, 4.0, 6.4],
    [9.8, 11.0, 0.1, 4.8], [11.0, 15.6, 3.6, 4.8], [12.9, 13.95, 0.1, 4.8],
    [12.45, 13.1, 4.8, 6.5]
  ];
  const verdes = [0x3f5f2b, 0x4c6f32, 0x35522a, 0x587c3a, 0x2f4926];
  const s = 0.31;
  for (let i = 0; i < 49; i++) for (let j = 0; j < 21; j++) {
    const x = 0.55 + i * s, y = 0.08 + j * s, mx = x + s / 2, my = y + s / 2;
    let dentro = false;
    for (const q of zonas) if (mx > q[0] && mx < q[1] && my > q[2] && my < q[3]) dentro = true;
    if (!dentro) continue;
    const h = (i * 37 + j * 61 + i * j * 13) % 29;
    if (h === 3 || h === 17) continue;
    const e = (h % 5) * 0.02;
    caja(x - 0.01, Math.min(x + s + 0.01, 15.7), y - e * 0.5, y + s + e * 0.3, -0.05 - e, 0, 'liso', verdes[(h + j) % 5]);
  }

  // white downpipe at the right corner
  caja(15.64, 15.73, 0, 7.2, -0.1, 0, 'metal', W);

  // ---------- side facades ----------
  const op = { vidrio: GL, marco: W, nx: 3, ny: 4 };
  for (const z of [1.6, 4.4, 7.2]) {
    ventana('izq', z, z + 1.2, 4.97, 6.6, X0, op);
    ventana('izq', z, z + 1.2, 1.0, 2.8, X0, op);
    caja(X0 - 0.07, X0, 4.86, 4.96, z - 0.05, z + 1.25, 'concreto', CREMA);
    caja(X0 - 0.07, X0, 0.89, 0.99, z - 0.05, z + 1.25, 'concreto', CREMA);
  }
  for (const z of [1.8, 7.0]) {
    ventana('der', z, z + 1.1, 4.97, 6.6, X1, op);
    caja(X1, X1 + 0.07, 4.86, 4.96, z - 0.05, z + 1.15, 'concreto', CREMA);
  }

  // ---------- back facades ----------
  for (const x of [1.6, 4.4, 7.2, 9.8, 13.0]) {
    ventana('fondo', x, x + 1.3, 4.97, 6.6, ZB, op);
    if (x < 9) ventana('fondo', x, x + 1.3, x === 4.4 ? 0.28 : 1.0, 2.8, ZB, op);
  }
  for (const x of [6.0, 8.6, 11.2, 13.8]) {
    ventana('fondo', x, x + 1.3, 3.8, 5.2, 18.55, op);
    ventana('fondo', x, x + 1.3, 1.0, 2.5, 18.55, op);
  }
  for (const x of [6.0, 8.6]) {
    ventana('frente', x, x + 1.3, 3.8, 5.2, 15.25, op);
    ventana('frente', x, x + 1.3, 1.0, 2.5, 15.25, op);
  }
  ventana('izq', 11.2, 13.8, 0.4, 2.7, 11.55, { vidrio: GL, marco: W, nx: 4, ny: 2 });
}
