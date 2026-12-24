export const medidas = { ancho: 9.9, fondo: 23.6, alto: 7.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.9, B = 23.5;
  const blanco = 0xd9d6ce, lateral = 0xc6c1b6, rojo = 0xc4202b, beige = 0xb3a583;
  const oscuro = 0x25272a, vid = 0x35424a, zocalo = 0x8f8b83, alum = 0xa9abab;

  // ---------- Main volumes ----------
  caja(0, W, 0, 2.75, 0.6, B, 'liso', lateral);
  caja(0, W, 2.75, 5.9, 0.2, B, 'liso', lateral);

  // Ground floor front piers (openings are truly recessed)
  const muros = [[0, 0.18], [1.28, 1.95], [2.98, 3.4], [4.75, 6.05], [7.35, W]];
  for (const [a, b] of muros) {
    caja(a, b, 0, 2.75, 0, 0.6, 'liso', blanco);
    caja(a, b, 0, 0.22, -0.03, 0, 'concreto', zocalo);
  }
  // Lintel over the openings
  for (const [a, b] of [[0.18, 1.28], [1.95, 2.98], [3.4, 4.75], [6.05, 7.35]])
    caja(a, b, 2.35, 2.75, 0, 0.6, 'liso', blanco);

  // Upper front wall around the window strip
  caja(0, W, 2.75, 3.9, 0, 0.2, 'liso', blanco);
  caja(0, W, 5.3, 5.9, 0, 0.2, 'liso', blanco);
  caja(0, 1.4, 3.9, 5.3, 0, 0.2, 'liso', blanco);
  caja(8.5, W, 3.9, 5.3, 0, 0.2, 'liso', blanco);
  caja(3.62, 3.78, 3.9, 5.3, 0, 0.2, 'liso', blanco);
  caja(6.02, 6.12, 3.9, 5.3, 0, 0.2, 'liso', blanco);

  // ---------- Upper windows with security bars ----------
  const vanos = [[1.4, 3.62], [3.78, 6.02], [6.12, 8.5]];
  for (const [a, b] of vanos) {
    ventana('frente', a, b, 3.9, 5.3, 0.2, {vidrio: vid, marco: oscuro, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1});
    const n = Math.round((b - a) / 0.15);
    for (let i = 0; i <= n; i++) {
      const x = a + 0.015 + (b - a - 0.03) * i / n;
      caja(x - 0.011, x + 0.011, 3.9, 5.3, 0.03, 0.052, 'metal', oscuro);
    }
    for (const y of [3.92, 4.38, 4.84, 5.25])
      caja(a, b, y, y + 0.03, 0.025, 0.057, 'metal', oscuro);
  }
  // Dark outline and sill of the strip
  caja(1.33, 8.57, 5.3, 5.36, -0.04, 0, 'metal', oscuro);
  caja(1.33, 8.57, 3.83, 3.9, -0.06, 0, 'liso', 0xbdb9b0);
  caja(1.33, 1.4, 3.9, 5.3, -0.04, 0, 'metal', oscuro);
  caja(8.5, 8.57, 3.9, 5.3, -0.04, 0, 'metal', oscuro);

  // "For rent" notices hung on the bars
  aviso('frente', 3.86, 4.6, 4.35, 4.9, 0.012, 'ARRIENDO', {fondo: 0xe8e4dc, tinta: 0xc0282d});
  aviso('frente', 6.2, 6.95, 4.35, 4.95, 0.012, 'ARRIENDO', {fondo: 0xc93036, tinta: 0xffffff});
  aviso('frente', 7.1, 7.9, 4.35, 4.95, 0.012, 'ARRIENDO', {fondo: 0xe8e4dc, tinta: 0xc0282d});

  // ---------- OXXO fascia ----------
  caja(1.4, W, 2.65, 3.65, -0.25, 0, 'liso', rojo);
  caja(1.4, W, 3.65, 3.69, -0.27, 0, 'metal', 0x9c1a22);
  aviso('frente', 3.5, 5.4, 2.74, 3.56, -0.265, 'OXXO', {fondo: rojo, tinta: 0xffffff});
  caja(3.5, 5.4, 3.57, 3.62, -0.265, -0.25, 'liso', 0xf0a51e);
  caja(3.5, 5.4, 2.68, 2.73, -0.265, -0.25, 'liso', 0xf0a51e);
  aviso('frente', 8.55, 9.7, 3.12, 3.6, -0.265, '24', {fondo: rojo, tinta: 0xffffff});
  aviso('frente', 8.55, 9.7, 2.74, 3.1, -0.265, 'HORAS', {fondo: rojo, tinta: 0xffffff});

  // Beige corrugated strip below the fascia
  caja(0, W, 2.35, 2.65, -0.08, 0, 'metal', beige);
  for (let i = 0; i < 66; i++) {
    const x = 0.04 + i * 0.15;
    caja(x, x + 0.06, 2.35, 2.65, -0.105, -0.08, 'metal', 0xc3b692);
  }

  // ---------- Ground floor openings ----------
  // Beige metal service door at the left
  caja(0.18, 1.28, 0, 2.35, 0.12, 0.6, 'metal', 0xa39a78);
  caja(0.71, 0.75, 0.05, 2.3, 0.095, 0.12, 'metal', 0x7d765b);
  for (const [a, b] of [[0.27, 0.66], [0.8, 1.19]]) {
    caja(a, b, 0.2, 1.05, 0.095, 0.12, 'metal', 0xb0a784);
    caja(a, b, 1.2, 2.2, 0.095, 0.12, 'metal', 0xb0a784);
  }
  caja(0.78, 0.82, 1.05, 1.18, 0.06, 0.12, 'metal', oscuro);

  // Left shop window
  caja(1.95, 2.98, 0, 0.25, 0.1, 0.6, 'concreto', zocalo);
  ventana('frente', 1.95, 2.98, 0.25, 2.35, 0.3, {vidrio: 0x3a5560, marco: alum, nx: 1, ny: 1});
  caja(1.95, 2.98, 0.25, 2.35, 0.31, 0.6, 'liso', oscuro);
  aviso('frente', 2.12, 2.81, 1.2, 2.1, 0.275, 'OFERTA', {fondo: 0x2f83b5, tinta: 0xffffff});

  // Recessed glazed entrance, double door and transom
  caja(3.4, 4.75, 0, 0.06, 0, 0.6, 'concreto', 0x9b978e);
  ventana('frente', 3.4, 4.75, 0.06, 2.0, 0.6, {vidrio: 0x2e3b41, marco: alum, nx: 2, ny: 1});
  ventana('frente', 3.4, 4.75, 2.0, 2.35, 0.6, {vidrio: 0x2e3b41, marco: alum, nx: 1, ny: 1});
  caja(3.98, 4.01, 0.85, 1.35, 0.5, 0.6, 'metal', 0xd0d0d0);
  caja(4.14, 4.17, 0.85, 1.35, 0.5, 0.6, 'metal', 0xd0d0d0);

  // Right shop window
  caja(6.05, 7.35, 0, 0.25, 0.1, 0.6, 'concreto', zocalo);
  caja(6.05, 7.35, 0.25, 2.35, 0.31, 0.6, 'liso', oscuro);
  ventana('frente', 6.05, 7.35, 0.25, 2.35, 0.3, {vidrio: 0x2f3c42, marco: alum, nx: 2, ny: 1});

  // Blue beer advert
  caja(7.6, 9.62, 0.3, 2.28, -0.05, 0, 'liso', 0x1d4f9e);
  aviso('frente', 7.68, 9.54, 1.86, 2.22, -0.065, 'LLEVA', {fondo: 0x1d4f9e, tinta: 0xffffff});
  aviso('frente', 7.68, 9.54, 1.52, 1.86, -0.065, 'TU CERVEZA', {fondo: 0x1d4f9e, tinta: 0xffffff});
  aviso('frente', 7.9, 9.32, 1.28, 1.5, -0.065, 'SIEMPRE FRÍA', {fondo: 0xc4202b, tinta: 0xffffff});
  const latas = [[7.85, 0xd9b04a], [8.42, 0xe3c56c], [8.99, 0xe0b93c]];
  for (const [x, c] of latas) {
    caja(x, x + 0.42, 0.42, 1.18, -0.07, -0.05, 'liso', c);
    caja(x + 0.04, x + 0.38, 1.18, 1.23, -0.07, -0.05, 'metal', 0xd5d8da);
    caja(x, x + 0.42, 0.66, 0.92, -0.08, -0.07, 'liso', 0x1b3f86);
  }

  // Alarm box and vent at the upper left
  caja(0.88, 1.18, 2.95, 3.4, -0.12, 0, 'liso', 0xc93a3c);
  caja(0.92, 1.14, 3.12, 3.24, -0.13, -0.12, 'liso', 0xe8e4dc);
  caja(0.75, 1.0, 3.6, 3.8, -0.04, 0, 'metal', oscuro);

  // ---------- Parapets and roof ----------
  caja(0, W, 5.9, 6.4, 0, 0.2, 'liso', blanco);
  caja(0, 0.18, 5.9, 6.4, 0.2, B, 'liso', lateral);
  caja(W - 0.18, W, 5.9, 6.4, 0.2, B, 'liso', lateral);
  caja(0.18, W - 0.18, 5.9, 6.4, B - 0.18, B, 'liso', lateral);
  caja(0, W, 6.4, 6.46, -0.05, 0.24, 'concreto', 0xb9b5ab);
  caja(0, 0.22, 6.4, 6.45, 0.24, B, 'concreto', 0xaaa69c);
  caja(W - 0.22, W, 6.4, 6.45, 0.24, B, 'concreto', 0xaaa69c);
  caja(0.22, W - 0.22, 6.4, 6.45, B - 0.22, B, 'concreto', 0xaaa69c);
  techo(0.18, W - 0.18, 0.2, B - 0.18, 5.92, 'concreto', 0x8d8a83);

  // Water tanks near the front-left corner
  for (const cx of [0.62, 1.32]) {
    const cz = 0.95;
    caja(cx - 0.3, cx + 0.3, 5.9, 6.3, cz - 0.3, cz + 0.3, 'concreto', 0x9a968d);
    const N = 10;
    for (let i = 0; i < N; i++) {
      const t0 = i * 2 * Math.PI / N, t1 = (i + 1) * 2 * Math.PI / N;
      const p = (r, t, y) => [cx + r * Math.cos(t), y, cz + r * Math.sin(t)];
      cuad(p(0.25, t0, 6.3), p(0.25, t1, 6.3), p(0.31, t1, 6.98), p(0.31, t0, 6.98), 'liso', 0x4b4e50);
      cuad(p(0.33, t0, 6.98), p(0.33, t1, 6.98), p(0.33, t1, 7.05), p(0.33, t0, 7.05), 'liso', 0x36393b);
      cuad(p(0.33, t0, 7.05), p(0.33, t1, 7.05), [cx, 7.12, cz], [cx, 7.12, cz], 'liso', 0x55585a);
    }
  }

  // Low rooflights further back
  for (const z of [8, 14]) {
    caja(3.6, 6.3, 5.9, 6.15, z, z + 1.8, 'concreto', 0xa19d94);
    inclinado(3.6, 6.3, 6.16, z, 6.4, z + 0.9, 'vidrio', 0x71858c);
    inclinado(3.6, 6.3, 6.4, z + 0.9, 6.16, z + 1.8, 'vidrio', 0x71858c);
    for (const x of [3.6, 6.3])
      cuad([x, 6.15, z], [x, 6.15, z + 1.8], [x, 6.4, z + 0.9], [x, 6.4, z + 0.9], 'metal', alum);
  }

  // ---------- Back facade (inferred) ----------
  rejilla(0.8, 9.1, 3.8, 5.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: vid, marco: 0x55585a, nx: 3, ny: 1});
    caja(a0, a1, y0 - 0.08, y0, B, B + 0.08, 'concreto', 0xaaa69c);
  }, {margenX: 0.35, margenY: 0});
  ventana('fondo', 1.2, 3.2, 1.0, 2.2, B, {vidrio: vid, marco: 0x55585a, nx: 2, ny: 1});
  ventana('fondo', 6.7, 8.7, 1.0, 2.2, B, {vidrio: vid, marco: 0x55585a, nx: 2, ny: 1});
  caja(4.4, 5.4, 0, 2.15, B, B + 0.05, 'metal', 0x7d765b);
}
