export const medidas = { ancho: 46.8, fondo: 70.1, alto: 13.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcfc3a0, CREMA2 = 0xc6ba97, JUNTA = 0xaa9f80, AZUL = 0x23418f, ROJO = 0xb5302b;
  const NEGRO = 0x24262a, GRIS = 0x6d7174, CUB = 0x9a9d9b, MARCO = 0xd5d8d6, VID = 0x71828a, VID2 = 0x8fa5a8;
  const OSC = 0x20252a, CELESTE = 0xb9c8c8;

  // ---------- Office block with gable front ----------
  const L = 1.5, R = 15.5, M = 8.5, F = 0.35, B = 39.4, EAVE = 9.7, RID = 11.7;
  caja(L, R, 0, 9.5, F, B, 'liso', CREMA);
  for (const z of [F, B]) {
    cuad([L, 9.5, z], [M, 9.5, z], [M, RID, z], [L, EAVE, z], 'liso', CREMA);
    cuad([M, 9.5, z], [R, 9.5, z], [R, EAVE, z], [M, RID, z], 'liso', CREMA);
  }
  pano('izq', F, B, 9.5, EAVE, L, 'liso', CREMA);
  pano('der', F, B, 9.5, EAVE, R, 'liso', CREMA);

  // Pitched metal roof with side overhangs
  const v = 0.8, drop = v * 2 / 7, z0 = 0.15, z1 = 39.55, t = 0.05;
  cuad([L - v, EAVE - drop + t, z0], [M, RID + t, z0], [M, RID + t, z1], [L - v, EAVE - drop + t, z1], 'metal', CUB);
  cuad([M, RID + t, z0], [R + v, EAVE - drop + t, z0], [R + v, EAVE - drop + t, z1], [M, RID + t, z1], 'metal', CUB);
  for (const z of [z0, z1]) {
    cuad([L - v, EAVE - drop - 0.1, z], [M, RID - 0.1, z], [M, RID + t, z], [L - v, EAVE - drop + t, z], 'liso', 0xa89f86);
    cuad([M, RID - 0.1, z], [R + v, EAVE - drop - 0.1, z], [R + v, EAVE - drop + t, z], [M, RID + t, z], 'liso', 0xa89f86);
  }
  caja(M - 0.18, M + 0.18, RID - 0.02, RID + 0.12, z0, z1, 'metal', 0x85898a);
  // Boxed eaves and gutters
  caja(L - v, L, 9.2, 9.46, z0, z1, 'metal', GRIS);
  caja(R, R + v, 9.2, 9.46, z0, z1, 'metal', GRIS);
  caja(L - v - 0.06, L - v + 0.1, 9.26, 9.52, z0, z1, 'metal', 0x4b5054);
  caja(R + v - 0.1, R + v + 0.06, 9.26, 9.52, z0, z1, 'metal', 0x4b5054);

  // Window: narrow side lights and two wide central panes
  function ventanal(cara, a0, a1, y0, y1, p, vid) {
    const s = 0.55;
    ventana(cara, a0, a0 + s, y0, y1, p, { vidrio: VID2, marco: MARCO, grosor: 0.06 });
    ventana(cara, a0 + s, a1 - s, y0, y1, p, { vidrio: vid, marco: MARCO, grosor: 0.06, nx: 2, ny: 1 });
    ventana(cara, a1 - s, a1, y0, y1, p, { vidrio: VID2, marco: MARCO, grosor: 0.06 });
  }
  const pisos = [[1.0, 2.6], [4.3, 5.85], [7.55, 9.1]];
  const vanos = [[1.8, 6.1], [6.5, 10.65], [11.05, 14.75]];

  // Cladding joints
  const jf = F - 0.015;
  for (const y of [3.4, 4.1, 6.1, 7.3]) pano('frente', L, R, y, y + 0.03, jf, 'liso', JUNTA);
  for (let i = 1; i < 9; i++) {
    const x = L + i * 14 / 9;
    pano('frente', x, x + 0.03, 6.13, 7.3, jf, 'liso', JUNTA);
    pano('frente', x, x + 0.03, 2.85, 4.1, jf, 'liso', JUNTA);
  }
  pano('frente', L, R, 0, 0.8, jf, 'liso', AZUL);

  vanos.forEach((q, i) => pisos.forEach((h, j) => {
    ventanal('frente', q[0], q[1], h[0], h[1], F, (i + j) % 2 ? VID : 0x64747c);
    caja(q[0] - 0.05, q[1] + 0.05, h[0] - 0.08, h[0], F - 0.1, F, 'liso', CREMA2);
  }));

  // Gable vent, cable and floodlights
  caja(10.0, 10.55, 9.95, 10.5, F - 0.06, F, 'liso', 0xe4e2d8);
  for (let i = 0; i < 4; i++) pano('frente', 10.07, 10.48, 10.02 + i * 0.115, 10.08 + i * 0.115, F - 0.07, 'liso', 0x62666a);
  caja(L, R, 9.32, 9.36, F - 0.04, F, 'liso', NEGRO);
  caja(1.65, 1.95, 9.42, 9.66, F - 0.25, F, 'metal', NEGRO);
  caja(2.05, 2.3, 9.65, 9.85, F - 0.25, F, 'metal', NEGRO);

  // Black downpipes at the junction with the warehouse
  caja(14.95, 15.08, 0, 9.4, F - 0.14, F, 'metal', NEGRO);
  caja(15.28, 15.38, 0, 9.3, F - 0.14, F, 'metal', NEGRO);
  caja(14.0, 15.45, 6.2, 6.28, F - 0.2, F, 'metal', NEGRO);
  caja(13.8, 14.15, 6.18, 6.34, F - 0.32, F, 'liso', 0xe2e2de);

  // ---------- Left side ----------
  const n = 8, paso = (B - F) / n;
  const pi = L - 0.015;
  pano('izq', F, B, 0, 3.35, pi, 'liso', CELESTE);
  pano('izq', F, B, 0, 0.6, L - 0.03, 'liso', AZUL);
  for (const y of [4.1, 6.1, 7.3]) pano('izq', F, B, y, y + 0.03, pi, 'liso', JUNTA);
  for (let i = 0; i < n; i++) {
    const a = F + i * paso + 0.35, b = F + (i + 1) * paso - 0.25;
    ventanal('izq', a, b, 7.55, 9.1, L, i % 2 ? VID : 0x64747c);
    ventanal('izq', a, b, 4.3, 5.85, L, i % 2 ? 0x64747c : VID);
    pano('izq', b + 0.28, b + 0.31, 6.13, 7.3, pi, 'liso', JUNTA);
    pano('izq', (a + b) / 2, (a + b) / 2 + 0.03, 6.13, 7.3, pi, 'liso', JUNTA);
    if (i % 2) {
      caja(L - 0.08, L, 0, 2.4, a + 0.4, a + 1.6, 'metal', AZUL);
      ventana('izq', a + 2.1, b, 1.1, 2.6, L - 0.03, { vidrio: VID, marco: AZUL, nx: 2 });
    } else {
      ventana('izq', a + 0.2, b - 0.2, 1.1, 2.6, L - 0.03, { vidrio: VID, marco: AZUL, nx: 3 });
    }
  }
  // Blue downpipe near the street corner
  caja(L - 0.16, L, 0, 9.1, 0.42, 0.56, 'metal', AZUL);
  caja(L - 0.7, L, 9.06, 9.2, 0.42, 0.56, 'metal', AZUL);
  // Entrance canopy on slim blue posts
  cuad([0.72, 3.3, 8], [L, 3.62, 8], [L, 3.62, 39], [0.72, 3.3, 39], 'metal', 0x8b979c);
  caja(0.72, 0.84, 3.16, 3.32, 8, 39, 'metal', AZUL);
  for (let i = 0; i <= 7; i++) {
    const z = 8.05 + i * 4.4;
    caja(0.73, 0.83, 0, 3.2, z, z + 0.1, 'metal', AZUL);
    caja(0.75, L, 3.2, 3.28, z, z + 0.08, 'metal', AZUL);
  }

  // ---------- Warehouse ----------
  const W = 1.0, H = 8.9, X1 = 46.65;
  caja(R, 31, 0, 8.3, W, B, 'liso', CREMA);
  caja(31, 40.05, 0, 8.3, W, 54.9, 'liso', CREMA);
  caja(40.05, X1, 0, 8.3, W, 69.5, 'liso', CREMA);
  // Parapets
  const e = 0.25;
  caja(R, X1, 8.3, H, W, W + e, 'liso', CREMA);
  caja(X1 - e, X1, 8.3, H, W + e, 69.5, 'liso', CREMA);
  caja(R, 31 + e, 8.3, H, B - e, B, 'liso', CREMA);
  caja(31, 31 + e, 8.3, H, B, 54.9, 'liso', CREMA);
  caja(31 + e, 40.05 + e, 8.3, H, 54.9 - e, 54.9, 'liso', CREMA);
  caja(40.05, 40.05 + e, 8.3, H, 54.9, 69.5, 'liso', CREMA);
  caja(40.05 + e, X1 - e, 8.3, H, 69.5 - e, 69.5, 'liso', CREMA);
  // Low metal roofs behind the parapets, with skylight strips
  [[W + e, 20.2, R], [20.2, B - e, R], [B - e, 54.9 - e, 31 + e], [54.9 - e, 69.5 - e, 40.05 + e]].forEach(s => {
    const m = (s[0] + s[1]) / 2, xf = X1 - e;
    inclinado(s[2], xf, 8.34, s[0], 8.8, m, 'metal', CUB);
    inclinado(s[2], xf, 8.8, m, 8.34, s[1], 'metal', CUB);
    for (let x = s[2] + 2.5; x < xf - 1.2; x += 5) {
      inclinado(x, x + 0.9, 8.37, s[0], 8.83, m, 'liso', 0xc9d2d0);
      inclinado(x, x + 0.9, 8.83, m, 8.37, s[1], 'liso', 0xc9d2d0);
    }
  });

  // Facade panels and blue plinth
  const jw = W - 0.015;
  for (const y of [2.95, 5.9, 7.5]) pano('frente', R, X1, y, y + 0.03, jw, 'liso', JUNTA);
  for (let x = R + 1.64; x < X1 - 0.5; x += 1.64) pano('frente', x, x + 0.03, 2.95, H, jw, 'liso', JUNTA);
  caja(R, X1, 0, 0.8, W - 0.04, W, 'liso', AZUL);

  // Warehouse openings
  ventana('frente', 18.2, 19.15, 0.05, 2.65, W - 0.05, { vidrio: 0x3f4c50, marco: 0x59605f, ny: 2 });
  caja(18.05, 19.55, 2.75, 2.85, W - 0.3, W, 'metal', 0xb5b2a2);
  ventana('frente', 23.6, 28.6, 1.15, 2.7, W, { vidrio: OSC, marco: 0xdedbd0, grosor: 0.1, nx: 2 });
  ventana('frente', 33.6, 34.8, 0.05, 2.7, W - 0.05, { vidrio: 0x53686c, marco: 0x4d6470, grosor: 0.1 });
  aviso('frente', 33.8, 34.6, 1.65, 2.45, W - 0.13, '3', { fondo: 0x3c9a68, tinta: 0xffffff });
  pano('frente', 33.8, 34.6, 1.3, 1.6, W - 0.13, 'liso', 0xe6e9e5);
  aviso('frente', 31.2, 31.55, 1.85, 2.3, W - 0.03, '↑', { fondo: 0x3c9a68, tinta: 0xffffff });
  // Round extractor
  for (let i = 0; i < 4; i++) {
    const h = 0.25 * Math.cos((i + 0.5) * Math.PI / 8), k = 0.25 * Math.sin((i + 0.5) * Math.PI / 8);
    caja(19.2 - h, 19.2 + h, 4.8 - k, 4.8 + k, W - 0.12 - i * 0.01, W, 'metal', 0x6b6a62);
  }

  // ---------- Fire and service pipes with brackets ----------
  function soporteF(x, y, zp, zw, c) {
    caja(x, x + 0.06, y - 0.55, y, zw - 0.05, zw, 'metal', c);
    cuad([x + 0.03, y, zp], [x + 0.03, y - 0.1, zp], [x + 0.03, y - 0.55, zw], [x + 0.03, y - 0.42, zw], 'metal', c);
    caja(x, x + 0.06, y - 0.05, y + 0.01, zp, zw, 'metal', c);
  }
  // Gable front
  caja(L - 0.35, 16.0, 6.72, 6.9, 0.0, 0.18, 'metal', ROJO);
  for (let i = 0; i < 5; i++) soporteF(2.1 + i * 2.9, 6.72, 0.03, F, ROJO);
  // Left side
  caja(L - 0.35, L - 0.17, 6.72, 6.9, 0.18, B, 'metal', ROJO);
  for (let i = 0; i < 16; i++) {
    const z = 1.2 + i * 2.5;
    caja(L - 0.33, L, 6.67, 6.73, z, z + 0.06, 'metal', ROJO);
    cuad([L - 0.32, 6.72, z + 0.03], [L - 0.32, 6.6, z + 0.03], [L, 6.17, z + 0.03], [L, 6.3, z + 0.03], 'metal', ROJO);
  }
  // Step up to the warehouse parapet
  caja(15.82, 16.0, 6.72, 6.9, 0.18, 0.82, 'metal', ROJO);
  caja(15.82, 16.0, 6.9, 8.86, 0.64, 0.82, 'metal', ROJO);
  caja(15.6, 15.74, 0, 6.8, W - 0.16, W, 'metal', ROJO);
  caja(15.6, 16.0, 6.72, 6.86, W - 0.36, W, 'metal', ROJO);
  caja(15.82, X1, 8.7, 8.88, 0.64, 0.82, 'metal', ROJO);
  for (let x = 16.6; x < X1 - 0.3; x += 2.05) soporteF(x, 8.7, 0.67, W, ROJO);
  // Lower blue pipe
  caja(15.9, X1, 4.05, 4.2, 0.68, 0.83, 'metal', AZUL);
  for (let x = 16.9; x < X1 - 0.3; x += 2.5) soporteF(x, 4.05, 0.7, W, AZUL);

  // ---------- Right side: blank panelled party wall ----------
  const pr = X1 + 0.015;
  pano('der', W, 69.5, 0, 0.8, pr, 'liso', AZUL);
  for (const y of [2.95, 5.9, 7.5]) pano('der', W, 69.5, y, y + 0.03, pr, 'liso', JUNTA);
  for (let z = W + 3.4; z < 69; z += 3.4) pano('der', z, z + 0.03, 0.8, H, pr, 'liso', JUNTA);

  // ---------- Back ----------
  vanos.forEach(q => pisos.forEach(h =>
    ventana('fondo', q[0], q[1], h[0], h[1], B, { vidrio: VID, marco: MARCO, nx: 3 })));
  function porton(a0, a1, p) {
    caja(a0, a1, 0, 4.2, p, p + 0.08, 'metal', AZUL);
    for (let i = 1; i < 8; i++) pano('fondo', a0, a1, i * 0.52, i * 0.52 + 0.04, p + 0.09, 'metal', 0x182f6c);
  }
  porton(18, 22.5, B);
  porton(33, 37.5, 54.9);
  porton(41.3, 45.3, 69.5);
  ventana('fondo', 24.5, 29.5, 5.2, 6.6, B, { vidrio: VID, marco: MARCO, nx: 4 });
  [[R, 31, B], [31, 40.05, 54.9], [40.05, X1, 69.5]].forEach(s => {
    for (const y of [5.0, 7.5]) pano('fondo', s[0], s[1], y, y + 0.03, s[2] + 0.012, 'liso', JUNTA);
  });
  // Set-back left walls at the rear of the warehouse
  for (let i = 0; i < 3; i++) {
    ventana('izq', 41 + i * 4.6, 44 + i * 4.6, 5.2, 6.6, 31, { vidrio: VID, marco: MARCO, nx: 3 });
    ventana('izq', 56 + i * 4.4, 58.8 + i * 4.4, 5.2, 6.6, 40.05, { vidrio: VID, marco: MARCO, nx: 3 });
  }

  // ---------- Rooftop ----------
  caja(5.2, 9.2, 10.4, 12.5, 28, 32, 'liso', 0xd9d1b7);
  caja(5.1, 9.3, 12.5, 12.6, 27.9, 32.1, 'liso', 0xbdb59c);
  // Corner camera mast and antenna
  caja(1.62, 1.7, 9.3, 12.0, 0.27, 0.35, 'metal', GRIS);
  caja(1.1, 1.7, 11.93, 12.0, 0.27, 0.35, 'metal', GRIS);
  caja(1.04, 1.24, 11.65, 11.95, 0.21, 0.41, 'metal', 0x3a3d40);
  caja(2.1, 2.14, 9.6, 12.95, 0.4, 0.44, 'metal', 0x8a8d8e);
  caja(1.9, 2.34, 11.6, 11.63, 0.4, 0.43, 'metal', 0x8a8d8e);
  // Small ridge terminal at the gable apex
  caja(M - 0.06, M + 0.06, RID, RID + 0.3, 0.3, 0.42, 'metal', NEGRO);
}
