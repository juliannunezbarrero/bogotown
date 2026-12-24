export const medidas = { ancho: 13.0, fondo: 23.2, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9d5c4, CREMA2 = 0xe4e1d4, JUNTA = 0xb9b5a5, MURO = 0xbfbbb0;
  const NEGRO = 0x1d1e20, VID = 0x27303a, PIEDRA = 0x686b6b, BLANCO = 0xe6e6e2;
  const X0 = 0.1, X1 = 12.97, F = 6.0, C = 6.25, B = 17.05;
  const TECHO = 6.85, TOP = 7.2;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, TECHO, C, B, 'liso', CREMA);
  caja(X0, 3.65, 0, TECHO, B, 23.05, 'liso', CREMA);
  caja(3.65, 6.45, 0, TECHO, 19.95, 23.05, 'liso', CREMA);
  techo(X0 + 0.15, X1 - 0.15, C, B - 0.15, TECHO + 0.02, 'concreto', 0x8d8b85);
  techo(X0 + 0.15, 3.5, B - 0.15, 22.9, TECHO + 0.02, 'concreto', 0x8d8b85);
  techo(3.5, 6.3, 20.1, 22.9, TECHO + 0.02, 'concreto', 0x8d8b85);

  // Parapets
  caja(X0, X0 + 0.15, TECHO, TOP, C, 23.05, 'liso', CREMA);
  caja(X1 - 0.15, X1, TECHO, TOP, C, B, 'liso', CREMA);
  caja(3.65, X1, TECHO, TOP, B - 0.15, B, 'liso', CREMA);
  caja(3.5, 3.65, TECHO, TOP, B - 0.15, 20.1, 'liso', CREMA);
  caja(3.65, 6.45, TECHO, TOP, 19.95, 20.1, 'liso', CREMA);
  caja(6.3, 6.45, TECHO, TOP, 20.1, 23.05, 'liso', CREMA);
  caja(X0 + 0.15, 6.3, TECHO, TOP, 22.9, 23.05, 'liso', CREMA);

  // ---------- Front skin, with the window band truly recessed ----------
  const W0 = 4.3, W1 = 5.7;
  caja(X0, X1, 0, W0, F, C, 'liso', CREMA);
  caja(X0, X1, W1, TOP, F, C, 'liso', CREMA);
  caja(X0, 1.5, W0, W1, F, C, 'liso', CREMA);
  caja(5.7, 5.98, W0, W1, F, C, 'liso', CREMA2);
  caja(10.4, 10.72, W0, W1, F, C, 'liso', CREMA2);
  caja(12.7, X1, W0, W1, F, C, 'liso', CREMA);
  caja(X0, X1, TOP, TOP + 0.08, F - 0.06, C + 0.05, 'liso', 0xefede4);

  ventana('frente', 1.5, 3.05, W0, W1, C, {vidrio: VID, marco: 0x34373a, grosor: 0.05});
  ventana('frente', 3.05, 5.7, W0, W1, C, {vidrio: VID, marco: 0x34373a, grosor: 0.05, nx: 2});
  caja(6.22, 6.36, W0, W1, F + 0.08, C, 'liso', CREMA2);
  ventana('frente', 5.98, 6.22, W0, W1, C, {vidrio: VID, marco: 0x34373a, grosor: 0.03});
  ventana('frente', 6.36, 10.4, W0, W1, C, {vidrio: VID, marco: 0x34373a, grosor: 0.05, nx: 2});
  ventana('frente', 10.72, 12.7, W0, W1, C, {vidrio: VID, marco: 0x34373a, grosor: 0.05});
  pano('frente', 9.55, 10.1, 4.55, 4.85, C - 0.075, 'liso', 0xe0a02c);

  // Facade joints
  for (const y of [6.52, 6.86]) pano('frente', X0, X1, y, y + 0.015, F - 0.01, 'liso', JUNTA);
  for (const y of [3.35, 3.8]) pano('frente', 7.1, 10.1, y, y + 0.015, F - 0.01, 'liso', JUNTA);
  pano('frente', 7.6, 7.62, W1, TOP, F - 0.012, 'liso', JUNTA);

  // ---------- Slate cladding ----------
  const tonos = [0x5b6064, 0x74777a, 0x686a66, 0x83827b, 0x4d5357, 0x7b7061, 0x8a7258, 0x636b70, 0x92908a, 0x575a58];
  function losas(cara, a0, a1, y0, y1, p, s) {
    const nx = Math.max(1, Math.round((a1 - a0) / 0.36));
    const ny = Math.max(1, Math.round((y1 - y0) / 0.2));
    const w = (a1 - a0) / nx, h = (y1 - y0) / ny;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = (i * 7 + j * 13 + i * j * 3 + ((i * i + s) % 5)) % tonos.length;
      const d = 0.012;
      pano(cara, a0 + i * w + d, a0 + (i + 1) * w - d, y0 + j * h + d, y0 + (j + 1) * h - d, p, 'concreto', tonos[k]);
    }
  }
  const S = F - 0.07;
  caja(0.4, 7.6, W1, 6.35, S, F, 'concreto', PIEDRA);
  losas('frente', 0.4, 7.6, W1, 6.35, S - 0.01, 1);
  caja(0.4, 7.1, 3.5, W0, S, F, 'concreto', PIEDRA);
  losas('frente', 0.4, 7.1, 3.5, W0, S - 0.01, 2);
  caja(0.4, 1.5, W0, W1, S, F, 'concreto', PIEDRA);
  losas('frente', 0.4, 1.5, W0, W1, S - 0.01, 3);
  // Projecting stone planter on the right
  caja(10.1, X1, 2.85, 4.32, 5.45, F, 'concreto', PIEDRA);
  losas('frente', 10.1, X1, 2.85, 4.32, 5.44, 4);
  losas('izq', 5.45, F, 2.85, 4.32, 10.09, 0);
  techo(10.2, X1 - 0.1, 5.55, F, 4.33, 'concreto', 0x4b5138);

  // ---------- Ground floor of the house ----------
  ventana('frente', 0.8, 2.7, 0.9, 2.5, F, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('frente', 3.3, 5.1, 0.05, 2.5, F, {vidrio: 0x20262c, marco: NEGRO, nx: 2});
  ventana('frente', 5.9, 9.5, 0.5, 2.5, F, {vidrio: VID, marco: NEGRO, nx: 4});
  ventana('frente', 10.3, 12.5, 0.05, 2.7, F, {vidrio: 0x20262c, marco: NEGRO, nx: 3});

  // ---------- Forecourt ----------
  caja(X0, X1, 0, 0.04, 0.12, F, 'concreto', 0xa98f80);
  techo(7.0, 12.7, 0.4, 3.6, 0.055, 'liso', 0x5f7d3c);
  techo(6.75, 7.0, 0.4, 3.6, 0.06, 'liso', 0x2f7a5c);
  techo(6.75, 12.7, 3.6, 3.85, 0.06, 'liso', 0x2f7a5c);

  // ---------- Street wall with barred openings ----------
  const H = 2.6, Z0 = 0.12, Z1 = 0.38, ZM = 0.25;
  const huecos = [
    [1.0, 4.6, 0.04, 2.25], [5.3, 6.2, 0.1, 2.25],
    [6.85, 8.5, 0.3, 2.25], [9.5, 11.6, 0.35, 2.25]
  ];
  let a = X0;
  for (const [h0, h1, y0, y1] of huecos) {
    caja(a, h0, 0, H, Z0, Z1, 'concreto', MURO);
    caja(h0, h1, y1, H, Z0, Z1, 'concreto', MURO);
    if (y0 > 0.05) caja(h0, h1, 0, y0, Z0, Z1, 'concreto', MURO);
    caja(h0, h0 + 0.06, y0, y1, ZM - 0.04, ZM + 0.04, 'metal', NEGRO);
    caja(h1 - 0.06, h1, y0, y1, ZM - 0.04, ZM + 0.04, 'metal', NEGRO);
    caja(h0, h1, y1 - 0.07, y1, ZM - 0.04, ZM + 0.04, 'metal', NEGRO);
    caja(h0, h1, y0, y0 + 0.07, ZM - 0.04, ZM + 0.04, 'metal', NEGRO);
    baranda('frente', h0, h1, y0, ZM, {alto: y1 - y0, color: NEGRO, cada: 0.14});
    a = h1;
  }
  caja(a, X1, 0, H, Z0, Z1, 'concreto', MURO);
  // Gate centre post, lock, meter box
  caja(3.45, 3.6, 0.04, 2.25, ZM - 0.06, ZM + 0.06, 'metal', NEGRO);
  caja(5.32, 5.46, 1.1, 1.3, ZM - 0.08, ZM + 0.05, 'metal', NEGRO);
  caja(0.4, 0.78, 1.25, 1.9, Z0 - 0.05, Z0, 'metal', 0xcfccc0);
  for (let i = 0; i < 5; i++) pano('frente', 0.45 + i * 0.065, 0.475 + i * 0.065, 1.3, 1.85, Z0 - 0.06, 'metal', 0x77766f);

  // Right side wall
  const R0 = 12.72;
  let z = Z1;
  for (const [h0, h1] of [[1.0, 2.2], [2.9, 4.0], [4.6, 5.6]]) {
    caja(R0, X1, 0, H, z, h0, 'concreto', MURO);
    caja(R0, X1, 0, 0.55, h0, h1, 'concreto', MURO);
    caja(R0, X1, 2.25, H, h0, h1, 'concreto', MURO);
    caja(12.81, 12.89, 0.55, 2.25, h0, h0 + 0.06, 'metal', NEGRO);
    caja(12.81, 12.89, 0.55, 2.25, h1 - 0.06, h1, 'metal', NEGRO);
    caja(12.81, 12.89, 2.18, 2.25, h0, h1, 'metal', NEGRO);
    caja(12.81, 12.89, 0.55, 0.62, h0, h1, 'metal', NEGRO);
    baranda('der', h0, h1, 0.55, 12.85, {alto: 1.7, color: NEGRO, cada: 0.14});
    z = h1;
  }
  caja(R0, X1, 0, H, z, F, 'concreto', MURO);

  // Left boundary: kerb and white metal fence
  caja(X0, 0.3, 0, 0.4, Z1, F, 'concreto', 0xa9a59a);
  baranda('izq', Z1, F, 0.4, 0.2, {alto: 1.9, color: BLANCO, cada: 0.16});

  // ---------- Electric fence ----------
  const G = 0x55585a;
  caja(0.22, 0.28, H, 4.6, 0.22, 0.28, 'metal', 0xb9bcbc);
  caja(12.82, 12.88, H, 4.2, 0.22, 0.28, 'metal', G);
  cuad([12.82, 3.7, 0.25], [12.87, 3.7, 0.25], [12.17, H, 0.25], [12.12, H, 0.25], 'metal', G);
  cuad([12.85, 3.7, 0.23], [12.85, 3.7, 0.28], [12.85, H, 0.98], [12.85, H, 0.93], 'metal', G);
  caja(6.5, 6.54, H, 3.75, 0.23, 0.27, 'metal', G);
  for (let i = 0; i < 5; i++) {
    const y = 2.85 + i * 0.2;
    caja(0.25, 12.85, y, y + 0.012, 0.244, 0.256, 'metal', G);
    caja(12.844, 12.856, y, y + 0.012, 0.25, F, 'metal', G);
  }

  // ---------- Satellite dish ----------
  caja(0.68, 0.74, TECHO, 7.65, 6.58, 6.64, 'metal', 0x8a8c8c);
  const P = [];
  for (let i = 0; i < 8; i++) {
    const t = Math.PI * (i + 0.5) / 4;
    P.push([0.71 + 0.38 * Math.cos(t), 7.65 + 0.36 * Math.sin(t), 6.57 + 0.14 * Math.sin(t)]);
  }
  cuad(P[0], P[1], P[2], P[3], 'metal', 0x84888a);
  cuad(P[0], P[3], P[4], P[7], 'metal', 0x84888a);
  cuad(P[4], P[5], P[6], P[7], 'metal', 0x84888a);
  caja(0.69, 0.73, 7.6, 7.64, 6.25, 6.6, 'metal', 0x606466);

  // ---------- Rear elevations (inferred) ----------
  for (const y of [0.9, 4.2]) {
    ventana('fondo', 0.8, 2.6, y, y + 1.4, 23.05, {vidrio: VID, marco: 0x34373a, nx: 2});
    ventana('fondo', 3.8, 5.6, y, y + 1.4, 23.05, {vidrio: VID, marco: 0x34373a, nx: 2});
    ventana('fondo', 4.6, 6.8, y, y + 1.4, B, {vidrio: VID, marco: 0x34373a, nx: 2});
    ventana('fondo', 7.7, 9.9, y, y + 1.4, B, {vidrio: VID, marco: 0x34373a, nx: 2});
    ventana('fondo', 10.7, 12.3, y, y + 1.4, B, {vidrio: VID, marco: 0x34373a, nx: 2});
    ventana('der', 20.7, 22.3, y, y + 1.4, 6.45, {vidrio: VID, marco: 0x34373a, nx: 2});
  }
}
