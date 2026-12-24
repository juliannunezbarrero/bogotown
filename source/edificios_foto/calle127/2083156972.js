export const medidas = { ancho: 35.2, fondo: 11.1, alto: 8.15 };

export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaea, BLANCO2 = 0xd8dadb, GRIS = 0x5d6167, GRIS2 = 0x787c80;
  const HIERRO = 0x1b1c1f, VIDRIO = 0x2a3238, TEJA = 0x8b8c88, SOMBRA = 0x4b4e52;
  const ZF = 10.85;

  // ---------- MASSING ----------
  // Street block: long blank grey party wall, white facade on the right end
  caja(19, 34, 0, 7.3, 0, ZF, 'concreto', GRIS);
  // Rear wing around the patio notch
  caja(0.2, 19, 0, 6.2, 0, 8.4, 'concreto', GRIS2);
  caja(0.2, 5.5, 0, 6.2, 8.4, ZF, 'concreto', GRIS2);
  caja(11.7, 19, 0, 6.2, 8.4, ZF, 'concreto', GRIS2);

  // ---------- ROOFS AND PARAPETS ----------
  techo(19.2, 33.8, 0.2, ZF - 0.2, 7.32, 'concreto', TEJA);
  caja(19, 34, 7.3, 7.95, 0, 0.2, 'concreto', GRIS);
  caja(19, 34, 7.3, 7.95, ZF - 0.2, ZF, 'concreto', GRIS);
  caja(19, 19.2, 7.3, 7.95, 0.2, ZF - 0.2, 'concreto', GRIS);
  caja(18.95, 34, 7.95, 8.02, 0, 0.26, 'liso', BLANCO2);

  techo(0.4, 19, 0.2, 8.2, 6.22, 'concreto', TEJA);
  caja(0.2, 19, 6.2, 6.65, 0, 0.2, 'concreto', GRIS2);
  caja(0.2, 0.4, 6.2, 6.65, 0.2, ZF, 'concreto', GRIS2);
  caja(0.4, 5.5, 6.2, 6.65, ZF - 0.2, ZF, 'concreto', GRIS2);
  caja(5.3, 5.5, 6.2, 6.65, 8.2, ZF - 0.2, 'concreto', GRIS2);
  caja(5.5, 11.7, 6.2, 6.65, 8.2, 8.4, 'concreto', GRIS2);
  caja(11.7, 11.9, 6.2, 6.65, 8.2, ZF - 0.2, 'concreto', GRIS2);
  caja(11.9, 19, 6.2, 6.65, ZF - 0.2, ZF, 'concreto', GRIS2);

  // Skylight and water tank
  caja(24, 27, 7.3, 7.6, 4, 6.5, 'liso', BLANCO2);
  techo(24.1, 26.9, 4.1, 6.4, 7.62, 'vidrio', 0x6f8790);
  caja(14, 15.6, 6.2, 7.5, 5, 6.6, 'liso', 0x3c4146);

  // ---------- WHITE STREET FACADE (right end) ----------
  // Ground floor, projecting under the balcony
  caja(34, 34.7, 0, 2.85, 0, ZF, 'liso', BLANCO);
  pano('der', 0, ZF, 0, 0.3, 34.715, 'liso', 0xb9bbbb);
  // Balcony slab with mouldings
  caja(34, 35, 2.85, 3.0, 0, ZF, 'liso', BLANCO);
  caja(34, 34.85, 2.7, 2.85, 0, ZF, 'liso', BLANCO2);
  // Recessed upper floor
  pano('der', 0, ZF, 3.0, 5.2, 34.015, 'liso', BLANCO);
  // Pilaster dividing the two balconies, and far end wall
  caja(34, 34.7, 3.0, 5.2, 7.45, 8.25, 'liso', BLANCO);
  caja(34, 34.7, 3.0, 5.2, 10.55, ZF, 'liso', BLANCO);

  // Tall white parapet with horizontal mouldings
  caja(33.8, 34.6, 5.2, 8.0, 0, ZF, 'liso', BLANCO);
  const bandas = [[5.2, 5.38, 34.85], [5.38, 5.5, 34.74], [6.1, 6.2, 34.7],
                  [6.85, 6.93, 34.68], [7.05, 7.15, 34.74], [7.86, 8.0, 34.72]];
  for (const b of bandas) caja(34.6, b[2], b[0], b[1], 0, ZF, 'liso', BLANCO2);
  caja(33.72, 34.78, 8.0, 8.12, 0, ZF, 'liso', BLANCO);

  // Balcony French doors
  const puertas = [[0.75, 1.65], [3.7, 4.65], [5.6, 6.55], [8.75, 9.75]];
  for (const q of puertas) {
    ventana('der', q[0], q[1], 3.02, 4.95, 34.02,
      {vidrio: VIDRIO, marco: HIERRO, grosor: 0.08, saliente: 0.06, nx: 2, ny: 3});
    caja(34, 34.12, 4.98, 5.08, q[0] - 0.12, q[1] + 0.12, 'liso', BLANCO2);
  }
  // Wall lanterns
  for (const z of [2.7, 5.12, 7.0]) caja(34, 34.18, 4.2, 4.5, z - 0.07, z + 0.07, 'metal', HIERRO);

  // Black wrought iron railings with crossed panels
  function reja(z0, z1, n) {
    const p = 34.92, y0 = 3.0, h = 0.95, d = (z1 - z0) / n, t = 0.035;
    baranda('der', z0, z1, y0, p, {alto: h, color: HIERRO, cada: 0.2});
    for (let i = 0; i < n; i++) {
      const a = z0 + i * d, b = a + d, x = p + 0.035;
      cuad([x, y0 + 0.08, a], [x, y0 + 0.08 + t * 2, a],
           [x, y0 + h - 0.05, b], [x, y0 + h - 0.05 - t * 2, b], 'metal', HIERRO);
      cuad([x, y0 + h - 0.05, a], [x, y0 + h - 0.05 - t * 2, a],
           [x, y0 + 0.08, b], [x, y0 + 0.08 + t * 2, b], 'metal', HIERRO);
      caja(p - 0.03, p + 0.03, y0, y0 + h, a - 0.03, a + 0.03, 'metal', HIERRO);
    }
    caja(p - 0.03, p + 0.03, y0, y0 + h, z1 - 0.03, z1 + 0.03, 'metal', HIERRO);
  }
  reja(0.1, 7.4, 8);
  reja(8.3, 10.5, 3);
  // Railing return on the exposed left corner
  baranda('frente', 34.05, 34.92, 3.0, 0.06, {alto: 0.95, color: HIERRO, cada: 0.2});

  // Arched panels on the ground floor
  function arco(zc, r, yBase, ySpring, x, color) {
    pano('der', zc - r, zc + r, yBase, ySpring, x, 'liso', color);
    const n = 5;
    for (let i = 0; i < n; i++) {
      const a = Math.PI / 2 * i / n, b = Math.PI / 2 * (i + 1) / n;
      const ya = ySpring + r * Math.sin(a), yb = ySpring + r * Math.sin(b);
      const ca = r * Math.cos(a), cb = r * Math.cos(b);
      cuad([x, ya, zc - ca], [x, ya, zc + ca], [x, yb, zc + cb], [x, yb, zc - cb], 'liso', color);
    }
  }
  // Main arched entrance
  arco(2.3, 0.82, 0, 1.6, 34.715, BLANCO2);
  arco(2.3, 0.68, 0, 1.6, 34.73, SOMBRA);
  pano('der', 1.74, 2.86, 0.05, 1.6, 34.745, 'liso', 0xc9cbcb);
  caja(34.7, 34.77, 0.05, 1.62, 2.28, 2.32, 'liso', GRIS2);
  caja(34.7, 34.79, 0.8, 1.0, 2.38, 2.42, 'metal', HIERRO);
  caja(34.7, 34.84, 1.7, 1.95, 3.35, 3.47, 'metal', HIERRO);

  // Wide white garage door
  caja(34.7, 34.78, 0, 1.85, 4.0, 4.1, 'liso', BLANCO2);
  caja(34.7, 34.78, 0, 1.85, 8.2, 8.3, 'liso', BLANCO2);
  caja(34.7, 34.78, 1.75, 1.87, 4.0, 8.3, 'liso', BLANCO2);
  pano('der', 4.1, 8.2, 0.02, 1.75, 34.73, 'liso', 0xdfe1e1);
  for (let i = 1; i < 7; i++) pano('der', 4.1, 8.2, i * 0.25, i * 0.25 + 0.025, 34.74, 'liso', 0xa9acad);
  for (let i = 1; i < 4; i++) pano('der', 4.1 + i * 1.025 - 0.015, 4.1 + i * 1.025 + 0.015, 0.02, 1.75, 34.745, 'liso', 0xa9acad);
  // Row of small arched grilles over it
  for (let i = 0; i < 7; i++) {
    const zc = 4.4 + i * 0.58;
    arco(zc, 0.2, 2.02, 2.28, 34.72, SOMBRA);
    pano('der', zc - 0.02, zc + 0.02, 2.02, 2.46, 34.735, 'liso', BLANCO);
    pano('der', zc - 0.2, zc + 0.2, 2.2, 2.235, 34.735, 'liso', BLANCO);
  }

  // Small service door at the far end
  caja(34.7, 34.76, 0, 2.2, 9.0, 10.1, 'liso', BLANCO2);
  pano('der', 9.1, 10.0, 0.03, 2.1, 34.775, 'metal', 0x6a6e72);
  ventana('der', 9.25, 9.85, 1.35, 1.95, 34.78, {vidrio: VIDRIO, marco: HIERRO, grosor: 0.05, saliente: 0.04});

  // ---------- LONG LEFT SIDE (z = 0) ----------
  // Pale unpainted patch beside the street corner
  pano('frente', 32.1, 33.75, 6.0, 7.6, -0.015, 'liso', 0xa2a7aa);
  // Subtle floor joint and base on the blank grey wall
  pano('frente', 19, 34, 2.86, 2.9, -0.012, 'liso', 0x50545a);
  pano('frente', 0.2, 34, 0, 0.3, -0.012, 'concreto', 0x4e5257);
  // Rear wing windows (hidden from the street, inferred)
  rejilla(0.6, 18.6, 0.3, 6.0, 6, 2, (a0, a1, y0, y1, i, j) => {
    const c = (a0 + a1) / 2, y = j === 0 ? 0.95 : 3.85;
    ventana('frente', c - 1.0, c + 1.0, y, y + 1.6, 0,
      {vidrio: 0x3a4a52, marco: BLANCO2, nx: 2, ny: 1});
    caja(c - 1.1, c + 1.1, y - 0.1, y, -0.1, 0, 'concreto', 0x9a9d9e);
  });

  // ---------- BACK, PATIO AND REAR END (inferred) ----------
  for (const y of [0.95, 3.85]) {
    ventana('fondo', 1.8, 3.8, y, y + 1.5, ZF, {vidrio: VIDRIO, marco: BLANCO2, nx: 2});
    ventana('fondo', 7.4, 9.8, y, y + 1.5, 8.4, {vidrio: VIDRIO, marco: BLANCO2, nx: 3});
    ventana('fondo', 14.2, 16.2, y, y + 1.5, ZF, {vidrio: VIDRIO, marco: BLANCO2, nx: 2});
    ventana('izq', 1.6, 3.4, y, y + 1.5, 0.2, {vidrio: VIDRIO, marco: BLANCO2, nx: 2});
    ventana('izq', 6.4, 8.2, y, y + 1.5, 0.2, {vidrio: VIDRIO, marco: BLANCO2, nx: 2});
  }
}
