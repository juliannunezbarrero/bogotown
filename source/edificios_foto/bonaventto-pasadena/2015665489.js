export const medidas = { ancho: 4.7, fondo: 17.7, alto: 11.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 4.7;
  const CREMA = 0xd6cb9c, CREMA2 = 0xc9bd8e, VERDE = 0x2f5a3a, VERDE2 = 0x234a30;
  const BLANCO = 0xdfe0da, CORTINA = 0xa9afaa, MADERA = 0xa8703a, MADERA2 = 0x6e4320;
  const TEJA = 0x9a4f3a, PIEDRA = 0x9b9a90, NEGRO = 0x2b2c2b, LADR = 0x8a5a45, GRIS = 0x8d8b82;
  const Z2 = -0.7;      // projecting second floor
  const ZB = 14.2;      // back of the main volume
  const Z3 = 2.6;       // set-back top floor

  // ---------- massing ----------
  caja(1.15, W, 0, 5.35, 0, ZB, 'liso', CREMA);
  caja(0, 1.15, 0, 5.35, 2.1, ZB, 'liso', CREMA);
  caja(0, W, 5.35, 8.3, Z2, ZB, 'liso', CREMA);
  caja(0, W, 8.3, 11.25, Z3, 12, 'liso', CREMA);
  caja(0, W, 0, 3.1, ZB, 17.7, 'liso', CREMA2);
  techo(0, W, ZB, 17.7, 3.12, 'concreto', GRIS);

  // ---------- roofs and cornices ----------
  caja(0, W, 8.2, 8.42, Z2 - 0.2, Z2 + 0.1, 'liso', CREMA2);
  caja(0, W, 8.14, 8.2, Z2 - 0.1, Z2, 'liso', VERDE);
  inclinado(0, W, 8.43, Z2 - 0.2, 8.9, Z3, 'ladrillo', TEJA);
  for (const x of [0.01, W - 0.01]) {
    cuad([x, 8.3, Z2], [x, 8.3, Z3], [x, 8.9, Z3], [x, 8.45, Z2], 'liso', CREMA2);
  }
  for (let i = 0; i < 16; i++) {
    const x = i * W / 16;
    caja(x + 0.03, x + 0.2, 8.4, 8.49, Z2 - 0.2, Z2 + 0.05, 'liso', TEJA);
  }
  techo(0, W, 12, ZB, 8.32, 'concreto', GRIS);
  caja(0, W, 8.3, 8.65, ZB - 0.15, ZB, 'liso', CREMA2);
  caja(0, W, 11.2, 11.42, Z3 - 0.22, 12, 'liso', CREMA2);
  caja(0, W, 11.12, 11.2, Z3 - 0.1, Z3, 'liso', VERDE);
  techo(0, W, Z3 - 0.2, 12, 11.44, 'concreto', GRIS);

  // ---------- windows with green surrounds and white frames ----------
  function marcoVerde(a0, a1, y0, y1, p, g, s) {
    caja(a0 - g, a0, y0 - g, y1 + g, p - s, p, 'liso', VERDE);
    caja(a1, a1 + g, y0 - g, y1 + g, p - s, p, 'liso', VERDE);
    caja(a0, a1, y1, y1 + g, p - s, p, 'liso', VERDE);
    caja(a0 - g, a1 + g, y0 - g, y0, p - s - 0.05, p, 'liso', VERDE);
  }
  function ventanal(a0, a1, y0, y1, p) {
    const w = a1 - a0, l = w * 0.16;
    const o = { vidrio: CORTINA, marco: BLANCO, grosor: 0.045, saliente: 0.05 };
    ventana('frente', a0, a0 + l, y0, y1, p, o);
    ventana('frente', a0 + l, a1 - l, y0, y1, p, o);
    ventana('frente', a1 - l, a1, y0, y1, p, o);
  }

  // second floor
  marcoVerde(1.9, 4.1, 6.45, 7.88, Z2, 0.1, 0.16);
  ventanal(1.9, 4.1, 6.45, 7.88, Z2);
  marcoVerde(0.45, 0.88, 7.2, 7.9, Z2, 0.06, 0.1);
  ventana('frente', 0.45, 0.88, 7.2, 7.9, Z2, { vidrio: CORTINA, marco: BLANCO, grosor: 0.04 });

  // top floor
  marcoVerde(0.08, 1.6, 9.45, 10.75, Z3, 0.08, 0.12);
  ventana('frente', 0.08, 1.6, 9.45, 10.75, Z3, { vidrio: CORTINA, marco: BLANCO, grosor: 0.045, nx: 3 });
  marcoVerde(3.4, 3.92, 10.05, 10.75, Z3, 0.07, 0.12);
  ventana('frente', 3.4, 3.92, 10.05, 10.75, Z3, { vidrio: 0x4c5a5c, marco: VERDE2, grosor: 0.04 });

  // first living floor, under the overhang
  caja(1.2, 1.72, 3.65, 5.33, -0.1, 0, 'liso', VERDE);
  caja(3.92, 4.3, 3.65, 5.33, -0.1, 0, 'liso', VERDE);
  caja(1.72, 3.92, 5.23, 5.33, -0.1, 0, 'liso', VERDE);
  ventanal(1.72, 3.92, 3.7, 5.23, 0);
  caja(1.2, 4.45, 3.55, 3.67, -0.42, 0, 'liso', VERDE2);
  // planting in the window box
  for (let i = 0; i < 13; i++) {
    const x = 1.85 + i * 0.125;
    const h = 0.2 + 0.07 * ((i * 5) % 4);
    caja(x, x + 0.15, 3.66, 3.68 + h, -0.36 + 0.03 * (i % 3), -0.12, 'liso', i % 2 ? 0x47682f : 0x5c7d3a);
  }
  aviso('frente', 1.27, 1.66, 4.42, 4.66, -0.115, 'CRA 47A', { fondo: 0x28708a, tinta: 0xffffff });
  // lamp and alarm box beneath the soffit
  caja(4.02, 4.2, 5.12, 5.24, -0.24, -0.1, 'liso', BLANCO);
  caja(2.75, 2.93, 5.28, 5.35, -0.42, -0.24, 'liso', NEGRO);

  // ---------- garage ----------
  const g0 = 1.5, g1 = 4.45, gt = 2.6;
  caja(g0, g1, 0, gt, -0.04, 0, 'liso', MADERA2);
  caja(g0, g0 + 0.1, 0, gt, -0.12, 0, 'liso', MADERA);
  caja(g1 - 0.1, g1, 0, gt, -0.12, 0, 'liso', MADERA);
  caja(g0, g1, gt - 0.1, gt, -0.12, 0, 'liso', MADERA);
  rejilla(g0 + 0.12, g1 - 0.12, 0.06, 2.25, 5, 9, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, -0.09, -0.03, 'liso', MADERA);
  }, { margenX: 0.03, margenY: 0.035 });
  rejilla(g0 + 0.12, g1 - 0.12, 2.27, 2.49, 5, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.05, 'vidrio', 0x3a3f3e);
  }, { margenX: 0.04, margenY: 0.02 });

  // checkered driveway
  caja(1.4, 4.5, 0, 0.04, -1.45, 0, 'liso', 0xc4ae8a);
  for (let i = 0; i < 14; i++) for (let j = 0; j < 6; j++) {
    if ((i + j) % 2) continue;
    const dx = 3.1 / 14, dz = 1.32 / 6;
    techo(1.4 + i * dx, 1.4 + (i + 1) * dx, -1.45 + j * dz, -1.45 + (j + 1) * dz, 0.055, 'liso', 0x88503f);
  }
  // stepped retaining walls with brick coping
  for (let i = 0; i < 5; i++) {
    const z0 = -1.45 + i * 0.29, h = 0.45 + i * 0.17;
    caja(1.15, 1.4, 0, h, z0, z0 + 0.29, 'liso', CREMA);
    caja(1.13, 1.42, h, h + 0.07, z0, z0 + 0.29, 'ladrillo', LADR);
    caja(4.5, W, 0, h + 0.1, z0, z0 + 0.29, 'liso', CREMA);
    caja(4.48, W, h + 0.1, h + 0.17, z0, z0 + 0.29, 'ladrillo', LADR);
  }

  // ---------- entrance: stone ramp, stairs and recessed door ----------
  const N = 10, zs = -0.3, run = 0.17, y00 = 0.8, rise = (3.2 - y00) / N;
  inclinado(0, 1.15, 0.05, -1.45, y00, zs, 'concreto', PIEDRA);
  for (const x of [0.01, 1.14]) {
    cuad([x, 0, -1.45], [x, 0, zs], [x, y00, zs], [x, 0.05, -1.45], 'concreto', PIEDRA);
  }
  for (let i = 0; i < 12; i++) {
    // irregular flagstones set in the ramp
    const r = Math.floor(i / 3), c = i % 3;
    const za = -1.4 + r * 0.27, zb = za + 0.2;
    const xa = 0.12 + c * 0.33 + (r % 2) * 0.05, xb = xa + 0.24;
    const yy = z => 0.05 + (z + 1.45) * (y00 - 0.05) / 1.15 + 0.012;
    cuad([xa, yy(za), za], [xb, yy(za), za + 0.0], [xb - 0.04, yy(zb), zb], [xa + 0.03, yy(zb), zb],
      'liso', [0xb9b5a6, 0x77766f, 0xa58f78][(i + r) % 3]);
  }
  for (let i = 0; i < N; i++) {
    const z0 = zs + i * run, y = y00 + (i + 1) * rise;
    caja(0, 1.15, 0, y, z0, z0 + run, 'concreto', i % 2 ? PIEDRA : 0xa6a498);
    caja(0.1, 1.05, y - 0.03, y + 0.015, z0 - 0.02, z0 + run, 'liso', 0xb8b5a8);
    caja(0, 0.1, y - 0.05, y + 0.2, z0, z0 + run, 'liso', NEGRO);
    if (z0 < 0) caja(1.05, 1.15, y - 0.05, y + 0.2, z0, z0 + run, 'liso', NEGRO);
  }
  caja(0, 1.15, 0, 3.2, zs + N * run, 2.1, 'concreto', PIEDRA);
  // door: dark leaf behind a white security grille
  caja(0.1, 1.08, 3.2, 5.3, 2.04, 2.1, 'liso', VERDE2);
  pano('frente', 0.18, 1.0, 3.25, 5.2, 2.03, 'vidrio', 0x39413d);
  for (let i = 0; i <= 7; i++) {
    const x = 0.17 + i * 0.115;
    caja(x, x + 0.025, 3.2, 5.22, 1.98, 2.04, 'metal', BLANCO);
  }
  for (const y of [3.22, 3.75, 4.25, 4.75, 5.18]) {
    caja(0.17, 1.0, y, y + 0.04, 1.98, 2.04, 'metal', BLANCO);
  }

  // ---------- downpipe on the right edge ----------
  caja(4.6, 4.69, 5.3, 8.2, Z2 - 0.08, Z2, 'metal', VERDE2);
  caja(4.6, 4.69, 5.27, 5.35, Z2 - 0.08, 0, 'metal', VERDE2);
  caja(4.6, 4.69, 0, 5.3, -0.08, 0, 'metal', VERDE2);

  // ---------- back (inferred) ----------
  const ob = { vidrio: 0x7d8a8c, marco: BLANCO, grosor: 0.05, nx: 3 };
  ventana('fondo', 0.5, 2.1, 3.9, 5.1, ZB, ob);
  ventana('fondo', 2.7, 4.2, 3.9, 5.1, ZB, ob);
  ventana('fondo', 0.5, 2.1, 6.4, 7.7, ZB, ob);
  ventana('fondo', 2.7, 4.2, 6.4, 7.7, ZB, ob);
  ventana('fondo', 1.2, 3.5, 9.4, 10.7, 12, ob);
  ventana('fondo', 0.6, 2.2, 1.1, 2.4, 17.62, { vidrio: 0x7d8a8c, marco: BLANCO, grosor: 0.05, nx: 2, saliente: 0.08 });
  pano('fondo', 0.6, 2.2, 1.1, 2.4, 17.7, 'vidrio', 0x7d8a8c);
  pano('fondo', 3.0, 3.9, 0, 2.2, 17.7, 'liso', VERDE);
}
