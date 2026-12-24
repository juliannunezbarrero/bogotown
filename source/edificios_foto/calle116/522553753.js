export const medidas = { ancho: 7.1, fondo: 21.8, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.0, F = 1.1, G = 1.6;
  const BLANCO = 0xe9eaec, BLANCO2 = 0xdcdee1, GRIS = 0x9a9c9e, OSCURO = 0x4a4d50;
  const AZUL = 0x1558b8, VIDRIO = 0x34434d, MARCO = 0xc9cdd0;

  // ---- Main volume (single tall storey) and narrow rear wing ----
  caja(0, W, 0, 6.0, G, 13.8, 'liso', BLANCO2);
  caja(0, 3.05, 0, 4.6, 13.8, 21.65, 'liso', BLANCO2);

  // ---- Front: fascia, piers and set-back upper parapet ----
  caja(0, W, 2.85, 5.8, F, G + 0.05, 'liso', BLANCO);
  caja(0, 0.35, 0, 2.85, F, G + 0.05, 'liso', BLANCO);
  caja(2.8, 3.3, 0, 2.85, F, G + 0.05, 'liso', BLANCO);
  caja(6.15, W, 0, 2.85, F, G + 0.05, 'liso', BLANCO);
  caja(0, W, 5.75, 6.8, F + 0.22, G + 0.1, 'liso', BLANCO);
  caja(0, W, 5.76, 5.84, F - 0.05, F + 0.25, 'liso', BLANCO2);
  caja(0, W, 6.78, 6.86, F + 0.17, G + 0.15, 'liso', BLANCO2);
  caja(0, 0.3, 5.8, 6.8, F, F + 0.25, 'liso', BLANCO);

  // Blue floor and grey plinths in the shopfront recess
  caja(0.35, 2.8, 0, 0.05, F, G, 'liso', 0x2f62b5);
  caja(3.3, 6.15, 0, 0.05, F, G, 'liso', 0x2f62b5);
  caja(0, 0.35, 0, 0.15, F - 0.02, F + 0.02, 'liso', GRIS);
  caja(2.8, 3.3, 0, 0.15, F - 0.02, F + 0.02, 'liso', GRIS);
  caja(6.15, W, 0, 0.15, F - 0.02, F + 0.02, 'liso', GRIS);

  // Left display window
  caja(0.35, 2.8, 0.05, 0.35, G - 0.12, G + 0.02, 'liso', BLANCO);
  ventana('frente', 0.35, 2.8, 0.35, 2.3, G, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 0.35, 2.8, 2.3, 2.85, G, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1});
  pano('frente', 1.98, 2.65, 1.25, 2.15, G - 0.07, 'liso', 0x2a6fc4);
  pano('frente', 2.06, 2.57, 1.6, 1.8, G - 0.08, 'liso', 0xf1f3f5);

  // Entrance: side panes, double glass door and transom
  ventana('frente', 3.3, 4.0, 0.05, 2.3, G, {vidrio: VIDRIO, marco: MARCO});
  ventana('frente', 4.0, 5.45, 0.05, 2.3, G, {vidrio: 0x26323a, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 5.45, 6.15, 0.05, 2.3, G, {vidrio: VIDRIO, marco: MARCO});
  ventana('frente', 3.3, 6.15, 2.3, 2.85, G, {vidrio: VIDRIO, marco: MARCO, nx: 4, ny: 1});
  caja(4.6, 4.64, 0.85, 1.45, G - 0.12, G, 'metal', 0xd8dadc);
  caja(4.81, 4.85, 0.85, 1.45, G - 0.12, G, 'metal', 0xd8dadc);
  pano('frente', 3.4, 3.9, 1.0, 1.7, G - 0.07, 'liso', 0xe8edf2);

  // ---- Large "futuro" sign ----
  caja(2.35, 6.95, 3.7, 5.15, F - 0.12, F + 0.02, 'liso', AZUL);
  const S = F - 0.14;
  aviso('frente', 4.05, 6.85, 3.78, 4.72, S, 'futuro', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 4.05, 6.85, 4.76, 5.06, S, 'ortopédicos y droguerías', {fondo: AZUL, tinta: 0xe6effa});
  // Coloured block emblem
  const bloque = (x0, x1, y0, y1, d, c) =>
    cuad([x0, y0, S], [x1, y0 + d, S], [x1, y1 + d, S], [x0, y1, S], 'liso', c);
  bloque(2.5, 3.0, 3.98, 4.38, -0.04, 0x3fa65a);
  bloque(3.03, 3.85, 3.94, 4.38, 0.04, 0xe2582f);
  bloque(2.65, 3.3, 4.42, 4.82, 0.04, 0xf08a2c);
  bloque(3.33, 3.8, 4.46, 4.82, -0.03, 0x67b84a);

  // ---- Round emblem on the left ----
  const disco = (cx, cy, r, z, color, desde, hasta) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const t0 = desde + (hasta - desde) * i / n;
      const t1 = desde + (hasta - desde) * (i + 1) / n;
      const w0 = Math.max(0.02, r * Math.cos(t0)), w1 = Math.max(0.02, r * Math.cos(t1));
      const y0 = cy + r * Math.sin(t0), y1 = cy + r * Math.sin(t1);
      cuad([cx - w0, y0, z], [cx + w0, y0, z], [cx + w1, y1, z], [cx - w1, y1, z], 'liso', color);
    }
  };
  const H = Math.PI / 2;
  caja(1.2, 2.0, 4.2, 5.0, F - 0.05, F + 0.02, 'liso', 0xc5d2e2);
  disco(1.6, 4.6, 0.68, F - 0.06, 0x7f9fc6, -H, H);
  disco(1.6, 4.6, 0.62, F - 0.075, 0xeef2f7, -H, H);
  disco(1.6, 4.6, 0.62, F - 0.09, 0x173f8c, -H, -0.05);
  aviso('frente', 1.1, 2.1, 4.42, 4.68, F - 0.105, 'Dermatek', {fondo: 0x173f8c, tinta: 0xffffff});
  pano('frente', 1.28, 1.92, 4.86, 4.93, F - 0.09, 'liso', 0x3c6fb5);
  pano('frente', 1.3, 1.9, 4.2, 4.26, F - 0.105, 'liso', 0x6fb4e8);

  // Street number and small wall lamp
  aviso('frente', 2.88, 3.22, 2.45, 2.62, F - 0.02, '116', {fondo: BLANCO, tinta: 0x333333});
  caja(6.5, 6.65, 2.5, 2.7, F - 0.1, F + 0.02, 'metal', OSCURO);

  // ---- Main roof and perimeter parapets ----
  techo(0.15, W - 0.15, G + 0.1, 13.65, 6.03, 'concreto', 0x85878a);
  caja(0, 0.15, 5.95, 6.4, G, 13.8, 'liso', BLANCO2);
  caja(W - 0.15, W, 5.95, 6.4, G, 13.8, 'liso', BLANCO2);
  caja(0.15, W - 0.15, 5.95, 6.4, 13.65, 13.8, 'liso', BLANCO2);
  // Skylights
  for (let i = 0; i < 2; i++) {
    const z = 3.6 + i * 2.8;
    caja(2.6, 4.4, 6.0, 6.22, z, z + 1.4, 'metal', 0xb4b8ba);
    techo(2.7, 4.3, z + 0.1, z + 1.3, 6.24, 'vidrio', 0x71858f);
  }

  // Dark set-back rooftop structure
  caja(1.0, 5.6, 6.0, 7.4, 9.6, 13.2, 'liso', OSCURO);
  caja(0.9, 5.7, 7.4, 7.5, 9.5, 13.3, 'metal', 0x6d7175);
  ventana('frente', 2.9, 5.2, 6.55, 7.2, 9.6, {vidrio: 0x3b4a54, marco: 0x777b7e, nx: 3});
  // Blue water tank on its base
  caja(1.2, 2.3, 6.0, 6.9, 8.2, 9.3, 'concreto', 0x74777a);
  const tx = 1.75, tz = 8.75, tr = 0.5;
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
    const xa = tx + tr * Math.cos(a), za = tz + tr * Math.sin(a);
    const xb = tx + tr * Math.cos(b), zb = tz + tr * Math.sin(b);
    cuad([xa, 6.9, za], [xb, 6.9, zb], [xb, 7.85, zb], [xa, 7.85, za], 'liso', 0x24588f);
    cuad([xa, 7.85, za], [xb, 7.85, zb], [tx + (xb - tx) * 0.3, 8.05, tz + (zb - tz) * 0.3],
      [tx + (xa - tx) * 0.3, 8.05, tz + (za - tz) * 0.3], 'liso', 0x2d669f);
  }
  caja(tx - 0.16, tx + 0.16, 7.95, 8.1, tz - 0.16, tz + 0.16, 'liso', 0x1d4a7a);

  // ---- Rear wing roof, parapet and openings ----
  techo(0.12, 2.93, 13.8, 21.53, 4.63, 'concreto', 0x85878a);
  caja(0, 0.12, 4.55, 4.9, 13.8, 21.65, 'liso', BLANCO2);
  caja(2.93, 3.05, 4.55, 4.9, 13.8, 21.65, 'liso', BLANCO2);
  caja(0.12, 2.93, 4.55, 4.9, 21.53, 21.65, 'liso', BLANCO2);
  for (let i = 0; i < 3; i++) {
    const z = 14.8 + i * 2.2;
    ventana('der', z, z + 1.4, 1.2, 2.6, 3.05, {vidrio: VIDRIO, marco: MARCO, saliente: 0.03, nx: 2});
  }
  ventana('fondo', 0.7, 2.3, 1.2, 2.6, 21.65, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  // Main body's rear wall facing the yard
  ventana('fondo', 4.7, 6.4, 1.1, 2.6, 13.8, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  pano('fondo', 3.45, 4.35, 0, 2.2, 13.83, 'metal', 0x7d8285);
}
