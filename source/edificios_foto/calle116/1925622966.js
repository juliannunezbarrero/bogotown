export const medidas = { ancho: 10.8, fondo: 24.1, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.8;
  const blanco = 0xe4e4df, sombra = 0xcfd0cb, reja = 0xf0f0ec;
  const azul = 0x2b55a5, celeste = 0x8fb9d6, brick = 0x9a573f, tapa = 0xc9c2b6;
  const oscuro = 0x1c232b, zc = 0.8;

  // ---------- Massing ----------
  caja(0, W, 0, 2.6, zc, 16, 'liso', sombra);          // recessed ground floor
  caja(0, W, 2.6, 5.2, 0, 16, 'liso', blanco);         // upper storey over the recess
  caja(0, 0.3, 0, 2.6, 0, zc, 'liso', blanco);         // side piers
  caja(10.5, W, 0, 2.6, 0, zc, 'liso', blanco);
  caja(9.0, 9.15, 0, 2.6, 0, zc, 'liso', blanco);
  caja(0, W, 0, 3.0, 16, 24, 'liso', 0xc4c2ba);        // low rear wing

  // ---------- Parapets and roofs ----------
  caja(0, W, 5.2, 5.8, 0, 0.2, 'liso', blanco);
  caja(0, 0.18, 5.2, 5.8, 0.2, 16, 'liso', sombra);
  caja(W - 0.18, W, 5.2, 5.8, 0.2, 16, 'liso', sombra);
  caja(0.18, W - 0.18, 5.2, 5.35, 15.8, 16, 'liso', sombra);
  inclinado(0.18, W - 0.18, 5.65, 0.2, 5.27, 15.9, 'concreto', 0x8c8d8a);
  for (let i = 1; i < 14; i++) {
    const x = 0.18 + i * 0.745;
    inclinado(x - 0.05, x + 0.05, 5.68, 0.2, 5.3, 15.9, 'concreto', 0x757773);
  }
  caja(0, W, 5.76, 5.8, -0.05, 0.22, 'metal', 0xb9bbb9);
  techo(0, W, 16, 24, 3.02, 'concreto', 0x8a8780);
  caja(0, W, 3.0, 3.3, 23.82, 24, 'liso', 0xc4c2ba);
  caja(0, 0.18, 3.0, 3.3, 16, 23.82, 'liso', 0xc4c2ba);
  caja(W - 0.18, W, 3.0, 3.3, 16, 23.82, 'liso', 0xc4c2ba);
  caja(3.5, 6.5, 3.0, 3.25, 18.5, 21.5, 'liso', 0xb3b2ac);
  techo(3.6, 6.4, 18.6, 21.4, 3.27, 'vidrio', 0x8fa3ab);

  // ---------- Upper storey windows with security bars ----------
  const altas = [
    [0.7, 2.7, 0x8c9498, 3],
    [3.6, 6.4, 0xa87a58, 4],
    [7.2, 9.6, 0x99a3a6, 3]
  ];
  for (const [a, b, v, n] of altas) {
    ventana('frente', a, b, 4.15, 5.45, 0, {vidrio: v, marco: reja, grosor: 0.07, saliente: 0.06, nx: n, ny: 1});
    caja(a - 0.08, b + 0.08, 4.07, 4.15, -0.17, 0, 'liso', 0xd8d8d2);
    baranda('frente', a, b, 4.15, -0.12, {alto: 1.28, color: reja, cada: 0.2});
    caja(a, b, 4.78, 4.81, -0.14, 0, 'metal', reja);
    caja(a, b, 5.42, 5.46, -0.14, 0, 'metal', reja);
  }

  // Light blue band and lower edge of the overhang
  pano('frente', 2.95, W, 3.3, 3.65, -0.015, 'liso', celeste);
  caja(2.95, W, 3.66, 3.7, -0.04, 0, 'liso', 0xd5d8d6);
  caja(0, W, 2.6, 2.68, -0.03, 0, 'liso', 0xbfc0bb);
  // Joint between the narrow left bay and the main bay, downpipe, lamp
  caja(2.9, 2.96, 2.68, 5.76, -0.04, 0, 'liso', 0xc2c3be);
  caja(10.6, 10.68, 2.68, 5.7, -0.08, 0, 'metal', 0xc9cac6);
  caja(10.1, 10.16, 4.1, 4.16, -0.35, 0, 'metal', 0x55585a);
  caja(10.02, 10.24, 4.02, 4.14, -0.5, -0.3, 'metal', 0x2f3234);

  // ---------- Rooftop sign ----------
  caja(3.5, 8.65, 5.8, 7.1, -0.08, 0.08, 'metal', 0xcdd1d5);
  caja(8.65, 10.7, 5.8, 7.1, -0.08, 0.08, 'metal', 0xcdd1d5);
  pano('frente', 8.65, 10.7, 6.02, 7.1, -0.1, 'liso', azul);
  aviso('frente', 8.8, 10.55, 6.56, 7.02, -0.12, 'Ceviche', {fondo: azul, tinta: 0xffffff});
  aviso('frente', 8.8, 10.55, 6.1, 6.56, -0.12, 'Sushi', {fondo: azul, tinta: 0xffffff});
  aviso('frente', 8.75, 10.6, 5.82, 6.0, -0.1, 'DOMICILIOS', {fondo: 0xcdd1d5, tinta: 0x3b4a66});
  aviso('frente', 5.0, 6.8, 6.8, 7.06, -0.1, 'Pesquera', {fondo: 0xcdd1d5, tinta: 0xd0573f});
  aviso('frente', 4.7, 8.4, 6.12, 6.8, -0.1, 'Bedoya', {fondo: 0xcdd1d5, tinta: azul});
  aviso('frente', 5.3, 7.4, 5.86, 6.1, -0.1, 'Mix Market', {fondo: 0xcdd1d5, tinta: azul});
  // Yellow and green fish/flower logo
  const zl = -0.1;
  cuad([3.75, 6.95, zl], [4.15, 6.8, zl], [4.5, 6.95, zl], [4.35, 6.45, zl], 'liso', 0xf0cf2e);
  cuad([3.75, 6.95, zl], [4.35, 6.45, zl], [4.1, 6.3, zl], [3.75, 6.5, zl], 'liso', 0xf0cf2e);
  cuad([3.65, 6.0, zl], [3.85, 6.25, zl], [4.65, 6.45, zl], [4.2, 6.15, zl], 'liso', 0x3f8f62);
  cuad([3.65, 5.92, zl], [4.2, 6.1, zl], [4.65, 6.4, zl], [4.4, 6.0, zl], 'liso', azul);
  // Sign braces resting on the roof
  for (const x of [3.8, 5.5, 7.2, 8.9, 10.4]) {
    caja(x - 0.03, x + 0.03, 5.6, 6.95, 0.08, 0.14, 'metal', 0x777a7c);
    cuad([x - 0.03, 6.8, 0.12], [x + 0.03, 6.8, 0.12], [x + 0.03, 5.55, 1.3], [x - 0.03, 5.55, 1.3], 'metal', 0x777a7c);
  }

  // ---------- Ground floor ----------
  // Dark glazed entrance on the left
  ventana('frente', 1.15, 3.9, 0.05, 2.45, zc, {vidrio: oscuro, marco: 0x24282c, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1});
  caja(2.0, 2.04, 0.9, 1.4, zc - 0.12, zc, 'metal', 0xb8bbbd);
  // White grille at the far left
  pano('frente', 0.35, 1.05, 0.05, 2.4, zc - 0.01, 'vidrio', 0x3a4146);
  baranda('frente', 0.35, 1.05, 0, zc - 0.05, {alto: 2.4, color: reja, cada: 0.14});
  // Green sign over the entrance
  caja(0.6, 2.8, 2.55, 3.2, -0.1, 0, 'metal', 0x55602c);
  aviso('frente', 0.65, 2.75, 2.6, 3.15, -0.12, 'RESTAURANTE', {fondo: 0x6f7d2c, tinta: 0xf0e9a0});
  // Shopfront behind the fence
  caja(4.1, 8.95, 0, 0.45, zc - 0.06, zc, 'liso', blanco);
  ventana('frente', 4.15, 8.9, 0.45, 2.5, zc, {vidrio: oscuro, marco: 0xd9dbd9, grosor: 0.07, saliente: 0.05, nx: 4, ny: 1});
  aviso('frente', 5.4, 7.65, 1.55, 2.15, zc - 0.07, 'Bedoya', {fondo: oscuro, tinta: 0x4a74c4});
  // White wrought-iron door on the right
  ventana('frente', 9.3, 10.35, 0.05, 2.35, zc, {vidrio: 0x4a5052, marco: reja, grosor: 0.08, saliente: 0.05, nx: 2, ny: 3});
  baranda('frente', 9.38, 10.27, 0.05, zc - 0.08, {alto: 2.2, color: reja, cada: 0.13});

  // ---------- Striped awning ----------
  const t0 = 3.0, t1 = 8.95, n = 25, d = (t1 - t0) / n;
  for (let i = 0; i < n; i++) {
    const a = t0 + i * d, c = i % 2 ? 0xf1f2f0 : azul;
    inclinado(a, a + d, 2.5, -1.05, 3.2, 0, 'liso', c);
    pano('frente', a, a + d, 2.28, 2.5, -1.05, 'liso', c);
  }
  cuad([t0, 2.5, -1.05], [t1, 2.5, -1.05], [t1, 3.17, 0], [t0, 3.17, 0], 'liso', 0xb9c2cf);
  for (const x of [t0, t1]) {
    cuad([x, 2.28, -1.05], [x, 2.5, -1.05], [x, 3.2, 0], [x, 2.9, 0], 'liso', azul);
  }

  // ---------- Brick fence with white ironwork ----------
  const zf = -1.45, zb = -1.05;
  for (const [a, b] of [[4.0, 4.4], [8.0, 8.5], [10.3, 10.8]]) {
    caja(a, b, 0, 2.0, zf, zb, 'ladrillo', brick);
    caja(a, b, 2.0, 2.08, zf - 0.03, zb + 0.03, 'concreto', tapa);
  }
  // Brick returns to the facade
  caja(4.0, 4.2, 0, 1.3, zb, zc, 'ladrillo', brick);
  caja(4.0, 4.2, 1.3, 1.36, zb, zc, 'concreto', tapa);
  caja(10.6, W, 0, 1.6, zb, 0, 'ladrillo', brick);
  // Entrance steps next to the return
  caja(3.3, 4.0, 0, 0.16, -0.5, zc, 'ladrillo', 0x8d5442);
  const zr = -1.25;
  for (const [a, b, hojas] of [[4.4, 8.0, 2], [8.5, 10.3, 1]]) {
    caja(a, b, 0, 0.85, zr - 0.025, zr + 0.025, 'metal', 0xe6e6e1);
    baranda('frente', a, b, 0.85, zr, {alto: 1.05, color: reja, cada: 0.15});
    caja(a, b, 1.6, 1.64, zr - 0.03, zr + 0.03, 'metal', reja);
    caja(a, b, 0.83, 0.89, zr - 0.04, zr + 0.04, 'metal', reja);
    for (let h = 0; h <= hojas; h++) {
      const x = Math.min(b - 0.06, Math.max(a, a + (b - a) * h / hojas - 0.03));
      caja(x, x + 0.06, 0, 1.95, zr - 0.04, zr + 0.04, 'metal', reja);
    }
    // Scroll finials
    const m = Math.round((b - a) / 0.3);
    for (let i = 0; i < m; i++) {
      const x = a + (i + 0.5) * (b - a) / m;
      caja(x - 0.05, x + 0.05, 1.86, 1.97, zr - 0.02, zr + 0.02, 'metal', reja);
    }
  }

  // ---------- Rear facades (inferred) ----------
  rejilla(0.6, W - 0.6, 3.75, 4.85, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16, {vidrio: 0x7d8a90, marco: reja, nx: 2, ny: 1});
  }, {margenX: 0.6, margenY: 0});
  ventana('fondo', 1.2, 3.4, 1.0, 2.3, 24, {vidrio: 0x7d8a90, marco: reja, nx: 2, ny: 1});
  ventana('fondo', 7.4, 9.6, 1.0, 2.3, 24, {vidrio: 0x7d8a90, marco: reja, nx: 2, ny: 1});
  pano('fondo', 4.9, 5.9, 0, 2.2, 24.02, 'metal', 0x8b8f90);
}
