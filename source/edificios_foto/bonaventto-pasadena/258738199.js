export const medidas = { ancho: 13.4, fondo: 19.6, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd9d1be, BLANCO = 0xe9e6dc, MADERA = 0x3e2520, TEJA = 0xa8654a, TEJA2 = 0x8c4f3a;
  const VID = 0x4a565c, CORT = 0xa9b3b5, CREMA = 0xd9cda6, ZOC = 0xb9ad98, PISO = 0x9a6a55, REJA = 0xe6e2d6;

  // ---------- helpers ----------
  const pt = (cara, a, y, p) => (cara === 'frente' || cara === 'fondo') ? [a, y, p] : [p, y, a];
  // diamond security grille
  function rombos(cara, a0, a1, y0, y1, p, paso, color) {
    const w = 0.028;
    for (let c = a0 - y1 + paso; c < a1 - y0; c += paso) {
      const s = Math.max(a0, c + y0), e = Math.min(a1, c + y1);
      if (e - s > 0.05) cuad(pt(cara, s, s - c, p), pt(cara, e, e - c, p), pt(cara, e, e - c - w, p), pt(cara, s, s - c - w, p), 'liso', color);
    }
    for (let c = a0 + y0 + paso; c < a1 + y1; c += paso) {
      const s = Math.max(a0, c - y1), e = Math.min(a1, c - y0);
      if (e - s > 0.05) cuad(pt(cara, s, c - s, p), pt(cara, e, c - e, p), pt(cara, e, c - e - w, p), pt(cara, s, c - s - w, p), 'liso', color);
    }
  }
  // tiled roof slope running in x, constant along z
  function faldon(x0, y0, x1, y1, z0, z1) {
    const t = 0.14;
    cuad([x0, y0, z0], [x1, y1, z0], [x1, y1, z1], [x0, y0, z1], 'liso', TEJA);
    cuad([x0, y0 - t, z0], [x1, y1 - t, z0], [x1, y1 - t, z1], [x0, y0 - t, z1], 'liso', BLANCO);
    cuad([x0, y0 - t, z0], [x1, y1 - t, z0], [x1, y1, z0], [x0, y0, z0], 'liso', BLANCO);
    cuad([x0, y0 - t, z1], [x1, y1 - t, z1], [x1, y1, z1], [x0, y0, z1], 'liso', BLANCO);
    cuad([x0, y0 - t, z0], [x0, y0 - t, z1], [x0, y0, z1], [x0, y0, z0], 'liso', TEJA2);
    cuad([x1, y1 - t, z0], [x1, y1 - t, z1], [x1, y1, z1], [x1, y1, z0], 'liso', TEJA2);
    const n = Math.floor((z1 - z0) / 0.3), d = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const a = z0 + i * d + 0.03, m = a + 0.09, b = a + 0.18, h = 0.06;
      cuad([x0, y0, a], [x1, y1, a], [x1, y1 + h, m], [x0, y0 + h, m], 'liso', TEJA);
      cuad([x0, y0 + h, m], [x1, y1 + h, m], [x1, y1, b], [x0, y0, b], 'liso', TEJA2);
    }
  }
  function hastial(x0, x1, y, xc, yc, z) {
    cuad([x0, y, z], [x1, y, z], [xc, yc, z], [(x0 + xc) / 2, (y + yc) / 2, z], 'concreto', MURO);
  }
  function columna(cx, cz, r, y0, y1) {
    caja(cx - r - 0.07, cx + r + 0.07, y0, y0 + 0.18, cz - r - 0.07, cz + r + 0.07, 'liso', BLANCO);
    caja(cx - r - 0.07, cx + r + 0.07, y1 - 0.16, y1, cz - r - 0.07, cz + r + 0.07, 'liso', BLANCO);
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a), xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0 + 0.18, za], [xb, y0 + 0.18, zb], [xb, y1 - 0.16, zb], [xa, y1 - 0.16, za], 'liso', BLANCO);
    }
  }

  // ---------- main two-storey volume ----------
  caja(0.5, 5.0, 0, 3.1, 2.2, 14.2, 'concreto', MURO);
  caja(5.0, 7.8, 0, 3.1, 0, 14.2, 'concreto', MURO);
  caja(0.5, 7.8, 3.1, 5.9, 0, 14.2, 'concreto', MURO);
  hastial(0.5, 7.8, 5.9, 4.15, 7.06, 0);
  hastial(0.5, 7.8, 5.9, 4.15, 7.06, 14.2);
  faldon(0, 5.9, 4.15, 7.2, -0.6, 14.5);
  faldon(8.1, 5.9, 4.15, 7.2, -0.6, 14.5);
  caja(4.03, 4.27, 7.12, 7.29, -0.6, 14.5, 'liso', TEJA2);
  // exposed rafters: left eave and front rake
  for (let z = 0.1; z < 14.1; z += 0.7) caja(0.05, 0.5, 5.66, 5.79, z, z + 0.12, 'liso', MADERA);
  for (let i = 0; i < 11; i++) {
    const x = 0.6 + i * 0.68;
    const y = x < 4.15 ? 5.9 + 1.3 * x / 4.15 : 5.9 + 1.3 * (8.1 - x) / 3.95;
    caja(x, x + 0.11, y - 0.3, y - 0.12, -0.52, 0, 'liso', MADERA);
  }

  // ---------- porch ----------
  caja(0.3, 5.0, 0, 0.6, 0, 2.2, 'ladrillo', PISO);
  caja(0.1, 5.5, 0, 0.15, -1.45, 0, 'ladrillo', PISO);
  caja(0.1, 5.5, 0.15, 0.3, -1.1, 0, 'ladrillo', PISO);
  caja(0.1, 5.5, 0.3, 0.45, -0.75, 0, 'ladrillo', PISO);
  caja(0.1, 5.3, 0.45, 0.6, -0.4, 0, 'ladrillo', PISO);
  caja(0.5, 5.0, 2.95, 3.1, -0.04, 0.3, 'liso', BLANCO);
  columna(0.75, 0.25, 0.19, 0.6, 2.95);
  columna(2.8, 0.25, 0.19, 0.6, 2.95);
  caja(4.8, 5.02, 0.6, 2.95, -0.05, 0.25, 'liso', BLANCO);
  // terracotta planters
  for (let i = 0; i < 2; i++) {
    caja(1.05 + i * 0.75, 1.72 + i * 0.75, 0.6, 0.95, 0.02, 0.36, 'liso', 0x9c4f35);
    caja(1.09 + i * 0.75, 1.68 + i * 0.75, 0.95, 1.12, 0.06, 0.32, 'liso', 0x3f5a2c);
  }
  // porch window and entrance gate
  ventana('frente', 0.6, 2.35, 1.05, 2.85, 2.2, {vidrio: CORT, marco: MADERA});
  ventana('frente', 2.35, 3.05, 1.05, 2.85, 2.2, {vidrio: VID, marco: MADERA, nx: 3, ny: 5});
  pano('frente', 3.45, 4.8, 0.6, 2.75, 2.18, 'liso', 0xb8aa82);
  caja(3.4, 3.5, 0.6, 2.8, 2.08, 2.2, 'metal', CREMA);
  caja(4.75, 4.85, 0.6, 2.8, 2.08, 2.2, 'metal', CREMA);
  for (let i = 0; i < 4; i++) caja(3.5, 4.75, 0.65 + i * 0.69, 0.73 + i * 0.69, 2.09, 2.2, 'metal', CREMA);
  for (let i = 0; i < 11; i++) caja(3.57 + i * 0.105, 3.61 + i * 0.105, 0.65, 2.75, 2.11, 2.2, 'metal', CREMA);
  // house number plate
  pano('frente', 5.2, 5.55, 2.72, 2.9, -0.02, 'liso', 0x1d2740);

  // ---------- dark timber corner bay, upper floor ----------
  caja(0.1, 2.9, 3.15, 5.58, -0.35, 3.3, 'liso', MADERA);
  caja(0.05, 2.95, 4.08, 4.18, -0.4, 3.35, 'liso', 0x2f1b17);
  caja(0.05, 2.95, 3.12, 3.22, -0.4, 3.35, 'liso', 0x2f1b17);
  for (let i = 0; i < 5; i++) {
    pano('frente', 0.2 + i * 0.54, 0.64 + i * 0.54, 3.32, 3.98, -0.365, 'liso', 0x52332b);
    pano('izq', -0.22 + i * 0.7, 0.36 + i * 0.7, 3.32, 3.98, 0.085, 'liso', 0x52332b);
  }
  ventana('frente', 0.3, 2.0, 4.22, 5.45, -0.35, {vidrio: CORT, marco: MADERA, nx: 2});
  ventana('frente', 2.05, 2.8, 4.22, 5.45, -0.35, {vidrio: VID, marco: MADERA, nx: 3, ny: 4});
  ventana('izq', 0.05, 2.25, 4.22, 5.45, 0.1, {vidrio: CORT, marco: MADERA, nx: 2, saliente: 0.05});
  ventana('izq', 2.3, 3.2, 4.22, 5.45, 0.1, {vidrio: VID, marco: MADERA, nx: 3, ny: 4, saliente: 0.05});

  // ---------- front wall, middle ----------
  ventana('frente', 4.3, 5.3, 4.2, 5.2, 0, {vidrio: VID, marco: MADERA, nx: 2});
  rombos('frente', 4.37, 5.23, 4.27, 5.13, -0.07, 0.25, REJA);
  // ground corner window
  caja(6.3, 8.0, 1.72, 3.05, -0.2, 1.1, 'liso', MADERA);
  ventana('frente', 6.36, 7.94, 1.82, 2.97, -0.2, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('der', -0.14, 1.0, 1.82, 2.97, 8.0, {vidrio: VID, marco: MADERA});
  rombos('frente', 6.43, 7.87, 1.89, 2.9, -0.275, 0.28, REJA);
  rombos('der', -0.07, 0.93, 1.89, 2.9, 8.075, 0.28, REJA);
  // white moulded box and corner window above
  caja(6.85, 8.15, 3.18, 3.92, -0.4, 1.1, 'liso', BLANCO);
  caja(6.95, 8.05, 3.05, 3.18, -0.3, 1.1, 'liso', BLANCO);
  caja(6.8, 8.2, 3.92, 4.0, -0.45, 1.1, 'liso', BLANCO);
  ventana('frente', 6.9, 7.76, 4.02, 5.35, 0, {vidrio: VID, marco: MADERA, nx: 2, ny: 3});
  ventana('der', 0.04, 0.56, 4.02, 5.35, 7.8, {vidrio: VID, marco: MADERA, ny: 3});

  // ---------- right single-storey wing ----------
  caja(7.8, 13.3, 0, 3.46, 1.1, 9.45, 'concreto', MURO);
  cuad([7.8, 3.46, 1.1], [13.3, 3.46, 1.1], [13.3, 3.49, 1.1], [7.8, 4.57, 1.1], 'concreto', MURO);
  cuad([7.8, 3.46, 9.45], [13.3, 3.46, 9.45], [13.3, 3.49, 9.45], [7.8, 4.57, 9.45], 'concreto', MURO);
  faldon(13.4, 3.6, 7.8, 4.7, 0.6, 9.5);
  for (let i = 0; i < 8; i++) {
    const x = 8.3 + i * 0.66, y = 4.7 - 1.1 * (x - 7.8) / 5.6;
    caja(x, x + 0.1, y - 0.3, y - 0.13, 0.68, 1.1, 'liso', BLANCO);
  }
  ventana('frente', 9.4, 11.1, 1.9, 3.05, 1.1, {vidrio: VID, marco: MADERA, grosor: 0.09, nx: 2});
  rombos('frente', 9.49, 11.01, 1.99, 2.96, 1.02, 0.28, REJA);
  caja(9.3, 11.2, 1.8, 1.9, 0.98, 1.1, 'liso', BLANCO);
  caja(7.8, 13.3, 0, 0.55, 1.05, 1.1, 'concreto', ZOC);
  caja(5.0, 7.8, 0, 0.6, -0.04, 0, 'concreto', ZOC);

  // ---------- left side facade ----------
  ventana('izq', 2.4, 3.3, 1.0, 2.88, 0.5, {vidrio: VID, marco: MADERA, nx: 3, ny: 5});
  ventana('izq', 3.3, 7.8, 1.0, 2.88, 0.5, {vidrio: CORT, marco: MADERA, nx: 3});
  rombos('izq', 3.38, 7.72, 1.08, 2.8, 0.42, 0.32, REJA);
  caja(0.38, 0.5, 0.88, 1.0, 2.3, 7.9, 'liso', BLANCO);
  caja(0.46, 0.5, 0, 0.5, 2.2, 14.2, 'concreto', ZOC);
  ventana('izq', 6.6, 8.6, 4.05, 5.4, 0.5, {vidrio: VID, marco: MADERA, nx: 3});
  ventana('izq', 10.6, 12.2, 4.05, 5.4, 0.5, {vidrio: VID, marco: MADERA, nx: 2});
  rombos('izq', 10.67, 12.13, 4.12, 5.33, 0.42, 0.28, REJA);
  // white louvred service door
  pano('izq', 11.0, 11.9, 0.5, 2.5, 0.48, 'liso', BLANCO);
  for (let i = 0; i < 12; i++) caja(0.44, 0.5, 0.58 + i * 0.16, 0.65 + i * 0.16, 11.05, 11.85, 'liso', 0xcfcabb);

  // ---------- rear two-storey wing ----------
  caja(7.1, 12.0, 0, 5.9, 9.45, 19.2, 'concreto', MURO);
  hastial(7.1, 12.0, 5.9, 9.45, 6.78, 9.62);
  hastial(7.1, 12.0, 5.9, 9.45, 6.78, 19.2);
  faldon(6.72, 5.9, 9.45, 6.9, 9.62, 19.48);
  faldon(12.18, 5.9, 9.45, 6.9, 9.62, 19.48);
  caja(9.33, 9.57, 6.82, 6.99, 9.62, 19.48, 'liso', TEJA2);
  for (let z = 14.7; z < 19.1; z += 0.6) caja(6.76, 7.1, 5.66, 5.79, z, z + 0.12, 'liso', MADERA);
  ventana('izq', 15.9, 18.2, 4.0, 5.35, 7.1, {vidrio: VID, marco: MADERA, nx: 3});
  rombos('izq', 15.97, 18.13, 4.07, 5.28, 7.02, 0.28, REJA);
  ventana('izq', 15.9, 18.2, 1.1, 2.5, 7.1, {vidrio: VID, marco: MADERA, nx: 3});
  // back faces
  ventana('fondo', 7.8, 9.2, 4.0, 5.3, 19.2, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('fondo', 10.0, 11.4, 4.0, 5.3, 19.2, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('fondo', 7.8, 9.2, 1.1, 2.4, 19.2, {vidrio: VID, marco: MADERA, nx: 2});
  pano('fondo', 10.2, 11.1, 0, 2.2, 19.22, 'liso', MADERA);
  ventana('fondo', 1.5, 3.1, 4.0, 5.3, 14.2, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('fondo', 4.4, 6.0, 4.0, 5.3, 14.2, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('fondo', 1.5, 3.1, 1.1, 2.4, 14.2, {vidrio: VID, marco: MADERA, nx: 2});
  // right side of the rear wing
  ventana('der', 11.5, 12.9, 4.0, 5.2, 12.0, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('der', 15.5, 16.9, 4.0, 5.2, 12.0, {vidrio: VID, marco: MADERA, nx: 2});
}
