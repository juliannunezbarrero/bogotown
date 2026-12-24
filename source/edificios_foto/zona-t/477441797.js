export const medidas = { ancho: 9.1, fondo: 15.1, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.1, D = 15.1;
  const MURO = 0xa39d90, MURO2 = 0x918b80, NEGRO = 0x1d1e20, GRIS = 0x35373a;
  const VID = 0x67747a, VIDOSC = 0x242b30, CUB = 0x6f7272, CLARO = 0xb9b8b2;

  // ---------- Massing ----------
  caja(0, W, 2.75, 5.55, 0, D, 'concreto', MURO);
  caja(0, W, 0, 2.75, 0.7, D, 'concreto', MURO2);
  // ground floor front, leaving two recessed doorways
  caja(0, 3.2, 0, 2.75, 0, 0.7, 'concreto', MURO2);
  caja(4.35, 4.7, 0, 2.75, 0, 0.7, 'concreto', MURO2);
  caja(5.6, W, 0, 2.75, 0, 0.7, 'concreto', MURO2);

  // ---------- Low-pitched roof ----------
  const yb = 5.72, yr = 6.3, zr = 7.5;
  caja(0, W, 5.55, yb, 0, D, 'concreto', MURO2);
  inclinado(0, W, yb, 0, yr, zr, 'metal', CUB);
  inclinado(0, W, yr, zr, yb, D, 'metal', CUB);
  for (const x of [0, W]) {
    cuad([x, yb, 0], [x, yr, zr], [x, yb, D], [x, yb, zr], 'concreto', MURO2);
  }
  for (let i = 1; i < 15; i++) {
    const x = i * W / 15;
    cuad([x - 0.025, yb + 0.02, 0], [x + 0.025, yb + 0.02, 0],
         [x + 0.025, yr + 0.02, zr], [x - 0.025, yr + 0.02, zr], 'metal', 0x5b5e5f);
  }
  caja(0, W, yr - 0.04, yr + 0.05, zr - 0.15, zr + 0.15, 'metal', 0x5b5e5f);
  // dark front eave and gutter
  caja(0, W, 5.52, 5.78, -0.28, 0.06, 'metal', NEGRO);
  caja(0, W, 5.44, 5.52, -0.14, 0, 'metal', GRIS);
  caja(0, W, 5.5, 5.74, D - 0.06, D, 'metal', NEGRO);
  // TV antenna
  caja(7.75, 7.79, 5.7, 7.7, 2.5, 2.54, 'metal', 0x777a7c);
  caja(7.45, 8.09, 7.5, 7.53, 2.5, 2.53, 'metal', 0x777a7c);
  caja(7.57, 7.97, 7.28, 7.31, 2.5, 2.53, 'metal', 0x777a7c);

  // ---------- Upper floor windows ----------
  // left window: pale curtain and security bars
  ventana('frente', 0.45, 3.1, 3.45, 4.88, 0, {vidrio: 0x7d8584, marco: NEGRO, grosor: 0.06, nx: 1, ny: 1});
  for (let i = 1; i < 15; i++) {
    const x = 0.5 + i * 2.0 / 15;
    caja(x - 0.01, x + 0.01, 3.5, 4.83, -0.035, 0, 'metal', 0xb5b8b5);
  }
  caja(0.5, 2.5, 4.13, 4.16, -0.035, 0, 'metal', 0xb5b8b5);
  caja(2.5, 2.57, 3.47, 4.86, -0.07, 0, 'metal', NEGRO);
  // casement standing ajar at its right end
  cuad([3.06, 3.5, -0.04], [2.62, 3.5, -0.32], [2.62, 4.83, -0.32], [3.06, 4.83, -0.04], 'vidrio', VID);
  caja(2.6, 2.65, 3.48, 4.85, -0.34, -0.29, 'metal', NEGRO);
  for (const y of [3.48, 4.81]) {
    cuad([3.08, y, -0.03], [2.62, y, -0.33], [2.62, y + 0.05, -0.33], [3.08, y + 0.05, -0.03], 'metal', NEGRO);
  }
  // right window
  ventana('frente', 5.9, 9.0, 3.45, 4.9, 0, {vidrio: VID, marco: NEGRO, grosor: 0.06});
  caja(6.27, 6.34, 3.47, 4.88, -0.07, 0, 'metal', NEGRO);
  caja(7.42, 7.49, 3.47, 4.88, -0.07, 0, 'metal', CLARO);
  cuad([5.94, 3.5, -0.04], [6.2, 3.5, -0.34], [6.2, 4.85, -0.34], [5.94, 4.85, -0.04], 'vidrio', VIDOSC);
  caja(6.17, 6.22, 3.48, 4.87, -0.36, -0.31, 'metal', NEGRO);
  for (const y of [3.48, 4.82]) {
    cuad([5.92, y, -0.03], [6.2, y, -0.35], [6.2, y + 0.05, -0.35], [5.92, y + 0.05, -0.03], 'metal', NEGRO);
  }
  pano('frente', 6.45, 6.75, 3.88, 4.02, -0.03, 'liso', 0xd8d8d2);
  pano('frente', 7.15, 7.5, 3.52, 3.62, -0.08, 'liso', 0xd8d8d2);
  pano('frente', 8.7, 8.86, 3.54, 3.7, -0.03, 'liso', 0x3d64a8);
  // sills
  caja(0.4, 3.15, 3.38, 3.45, -0.07, 0, 'concreto', MURO2);
  caja(5.85, 9.05, 3.38, 3.45, -0.07, 0, 'concreto', MURO2);

  // ---------- Ground floor ----------
  ventana('frente', 0.65, 2.6, 0.35, 2.4, 0, {vidrio: 0x59636a, marco: NEGRO, nx: 2, ny: 1});
  caja(2.8, 3.2, 0, 2.75, -0.08, 0, 'liso', GRIS);
  // main glazed entrance, recessed
  ventana('frente', 3.24, 4.31, 0.1, 2.3, 0.7, {vidrio: VIDOSC, marco: NEGRO, nx: 2, ny: 1});
  caja(3.72, 3.75, 0.9, 1.4, 0.58, 0.7, 'metal', CLARO);
  // second dark doorway
  pano('frente', 4.7, 5.6, 0.1, 2.35, 0.68, 'liso', 0x17181a);
  ventana('frente', 4.8, 5.5, 0.15, 2.25, 0.68, {vidrio: 0x14181b, marco: NEGRO});
  // barred right window
  ventana('frente', 5.95, 8.55, 0.8, 2.35, 0, {vidrio: VIDOSC, marco: NEGRO, nx: 3, ny: 1});
  for (let i = 1; i < 18; i++) {
    const x = 6.0 + i * 2.5 / 18;
    caja(x - 0.01, x + 0.01, 0.85, 2.3, -0.04, 0, 'metal', 0x8b8d8b);
  }
  // sign above the entrance
  caja(3.0, 4.5, 2.32, 2.62, -0.14, 0, 'liso', 0x4a2b20);
  aviso('frente', 3.03, 4.47, 2.34, 2.6, -0.15, 'RESTAURANTE', {fondo: 0x6b3524, tinta: 0xe9d9b8});

  // ---------- Terrace and canopy ----------
  caja(0, W, 0, 0.08, -1.45, 0.7, 'concreto', 0x8c8b86);
  caja(0, W, 2.7, 2.8, -1.45, 0, 'metal', GRIS);
  caja(0, W, 2.55, 2.82, -1.5, -1.4, 'metal', NEGRO);
  caja(0, W, 2.82, 2.86, -1.5, -1.36, 'metal', CLARO);
  caja(0, 0.08, 2.58, 2.8, -1.4, 0, 'metal', NEGRO);
  caja(W - 0.08, W, 2.58, 2.8, -1.4, 0, 'metal', NEGRO);
  for (const x of [1.5, 2.95, 4.5, 6.0, 7.5]) caja(x, x + 0.06, 2.6, 2.7, -1.4, 0, 'metal', NEGRO);
  // posts
  caja(0, 0.38, 0, 2.6, -1.48, -1.3, 'metal', NEGRO);
  caja(W - 0.28, W, 0, 2.6, -1.48, -1.3, 'metal', NEGRO);
  caja(2.75, 2.83, 0, 2.6, -1.46, -1.38, 'metal', NEGRO);
  // vertical street number 59
  aviso('frente', 0.05, 0.33, 1.98, 2.33, -1.49, '5', {fondo: NEGRO, tinta: 0xf2f2ee});
  aviso('frente', 0.05, 0.33, 1.62, 1.97, -1.49, '9', {fondo: NEGRO, tinta: 0xf2f2ee});
  // left bay railing and side railings
  baranda('frente', 0.38, 2.75, 0.08, -1.4, {alto: 1.0, color: NEGRO, cada: 0.14});
  baranda('izq', -1.3, 0, 0.08, 0.05, {alto: 1.0, color: NEGRO, cada: 0.14});
  baranda('der', -1.3, 0, 0.08, W - 0.05, {alto: 1.0, color: NEGRO, cada: 0.14});

  // ---------- Built-in planters with their hedge ----------
  const verdes = [0x3f5a2b, 0x4f6d31, 0x2f4724, 0x64803a];
  const jardinera = (x0, x1, z0, z1, h) => {
    caja(x0, x1, 0.14, h, z0, z1, 'metal', 0x2a2726);
    caja(x0 + 0.05, x0 + 0.13, 0.05, 0.14, z0 + 0.05, z1 - 0.05, 'metal', NEGRO);
    caja(x1 - 0.13, x1 - 0.05, 0.05, 0.14, z0 + 0.05, z1 - 0.05, 'metal', NEGRO);
    caja(x0, x1, h - 0.04, h + 0.015, z0 - 0.01, z1, 'metal', NEGRO);
  };
  const hojas = (x0, x1, z0, z1, y, alto, n) => {
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n;
      const cx = x0 + 0.12 + (x1 - x0 - 0.24) * u;
      const cz = z0 + (z1 - z0) * (0.3 + 0.4 * ((i * 7 % 5) / 4));
      const h = alto * (0.6 + 0.4 * ((i * 5 % 7) / 6));
      const r = 0.11;
      const c = verdes[i % 4], c2 = verdes[(i + 1) % 4];
      cuad([cx - r, y, cz - 0.05], [cx + r, y, cz + 0.05], [cx + r * 1.5, y + h * 0.7, cz + 0.1], [cx - r * 0.4, y + h, cz - 0.06], 'liso', c);
      cuad([cx + r, y, cz - 0.05], [cx - r, y, cz + 0.05], [cx - r * 1.5, y + h * 0.75, cz + 0.08], [cx + r * 0.5, y + h * 0.95, cz - 0.08], 'liso', c2);
    }
  };
  jardinera(4.2, 6.45, -1.46, -0.98, 0.78);
  jardinera(6.49, 8.78, -1.46, -0.98, 0.78);
  jardinera(2.3, 2.72, -1.34, -0.3, 0.78);
  jardinera(0.45, 2.2, -0.6, -0.2, 0.6);
  hojas(4.2, 6.45, -1.46, -0.98, 0.76, 0.85, 26);
  hojas(6.49, 8.78, -1.46, -0.98, 0.76, 0.8, 26);
  hojas(2.3, 2.72, -1.2, -0.45, 0.76, 1.1, 8);
  hojas(0.45, 2.2, -0.6, -0.2, 0.58, 0.8, 18);
  // sword-shaped leaves
  for (const cx of [5.1, 6.55, 7.35]) {
    for (let k = -4; k <= 4; k++) {
      const dx = k * 0.085, h = 1.4 - Math.abs(k) * 0.12;
      const b = cx + k * 0.02;
      cuad([b - 0.03, 0.76, -1.22], [b + 0.03, 0.76, -1.22],
           [b + dx + 0.008, 0.76 + h, -1.22 + (k % 2) * 0.1], [b + dx - 0.008, 0.76 + h, -1.22 + (k % 2) * 0.1],
           'liso', k % 2 ? 0x71824a : 0x566b38);
    }
  }

  // ---------- Party walls: blank, with a floor joint ----------
  pano('izq', 0, D, 2.72, 2.8, -0.0, 'concreto', MURO2);
  pano('der', 0, D, 2.72, 2.8, W, 'concreto', MURO2);

  // ---------- Back facade ----------
  const zf = D - 0.07;
  // shallow frames stay within the lot depth
  for (const [a, b] of [[0.9, 3.3], [5.6, 8.2]]) {
    pano('fondo', a, b, 3.5, 4.85, D, 'vidrio', VID);
    pano('fondo', a, b, 4.85, 4.92, D, 'metal', NEGRO);
    pano('fondo', a, b, 3.43, 3.5, D, 'metal', NEGRO);
    pano('fondo', a - 0.07, a, 3.43, 4.92, D, 'metal', NEGRO);
    pano('fondo', b, b + 0.07, 3.43, 4.92, D, 'metal', NEGRO);
  }
  pano('fondo', 1.0, 3.2, 0.9, 2.2, D, 'vidrio', VIDOSC);
  pano('fondo', 5.8, 6.8, 0, 2.2, D, 'metal', GRIS);
}
