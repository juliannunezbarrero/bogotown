export const medidas = { ancho: 9.0, fondo: 24.3, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d8d2, CREMA = 0xc9c4b8, PIEDRA = 0xb8935c, JUNTA = 0x97764a;
  const NEGRO = 0x1b1d22, PUERTA = 0x20252e, VIDRIO = 0x74828a, LADR = 0xb3a892;
  const CUB = 0xa9adad, TEJA = 0x8d8378;

  // ---------- Main volumes ----------
  caja(0, 9, 0, 5.2, 1.2, 17, 'liso', BLANCO);
  caja(0, 9, 0, 3.0, 17, 24.3, 'liso', CREMA);
  caja(0, 5.2, 2.45, 5.2, 0, 1.2, 'liso', BLANCO);        // projecting upper floor
  caja(0, 0.55, 0, 2.45, 0.2, 1.2, 'ladrillo', LADR);     // left pier
  caja(4.98, 5.3, 0, 5.2, 0, 1.2, 'liso', BLANCO);        // middle pier
  caja(8.7, 9, 0, 5.2, 0, 1.2, 'liso', BLANCO);           // right pier

  // ---------- Roof slab and fascia ----------
  caja(0, 9, 5.2, 5.55, -0.35, 17, 'liso', 0xe2e1dc);
  caja(0, 9, 5.5, 5.6, -0.42, -0.3, 'metal', 0x9b9fa0);

  // ---------- Stone-clad band ----------
  caja(0.2, 5.2, 2.38, 3.75, -0.28, 0, 'liso', PIEDRA);
  for (let i = 1; i < 6; i++) {
    const x = 0.2 + i * 5 / 6;
    pano('frente', x - 0.012, x + 0.012, 2.38, 3.75, -0.287, 'liso', JUNTA);
  }
  pano('frente', 0.2, 5.2, 3.7, 3.75, -0.288, 'liso', 0xcdb084);

  // ---------- Upper ribbon window: three wide panes ----------
  ventana('frente', 0.45, 4.95, 3.82, 5.08, 0, {vidrio: VIDRIO, marco: NEGRO, grosor: 0.13, saliente: 0.12, nx: 1, ny: 1});
  for (const x of [1.88, 3.42]) caja(x - 0.11, x + 0.11, 3.85, 5.05, -0.11, 0, 'metal', NEGRO);
  for (const x of [1.15, 2.65, 4.2]) caja(x - 0.025, x + 0.025, 3.9, 5.0, -0.07, 0, 'metal', NEGRO);

  // ---------- Garage: four dark leaves with curved ironwork ----------
  caja(0.55, 4.98, 0, 2.45, 1.06, 1.2, 'metal', PUERTA);
  const gw = (4.98 - 0.55) / 4;
  for (let i = 0; i < 4; i++) {
    const a = 0.55 + i * gw + 0.1, b = 0.55 + (i + 1) * gw - 0.1;
    pano('frente', a, b, 0.92, 2.32, 1.05, 'vidrio', 0x8b8b86);
    caja(a, b, 0.12, 0.8, 1.02, 1.06, 'metal', 0x2a303a);
    const dir = i % 2 === 0 ? 1 : -1;
    for (let k = 0; k < 5; k++) {
      const yb = 0.98 + k * 0.25;
      for (let s = 0; s < 5; s++) {
        const t0 = s / 5, t1 = (s + 1) / 5;
        const u0 = dir > 0 ? t0 : 1 - t0, u1 = dir > 0 ? t1 : 1 - t1;
        const xa = a + (b - a) * u0, xb = a + (b - a) * u1;
        const ya = yb + 0.27 * Math.sin(t0 * Math.PI / 2), yc = yb + 0.27 * Math.sin(t1 * Math.PI / 2);
        cuad([xa, ya, 1.035], [xb, yc, 1.035], [xb, yc + 0.035, 1.035], [xa, ya + 0.035, 1.035], 'metal', NEGRO);
      }
    }
    if (i > 0) caja(a - 0.13, a - 0.07, 0, 2.45, 1.0, 1.06, 'metal', NEGRO);
  }
  caja(2.85, 2.9, 0.95, 1.25, 0.96, 1.06, 'metal', 0x8c8f92);

  // ---------- Recessed right bay, upper floor ----------
  ventana('frente', 5.38, 6.72, 3.68, 5.08, 1.2, {vidrio: VIDRIO, marco: NEGRO, grosor: 0.1, saliente: 0.1, nx: 1, ny: 1});
  ventana('frente', 7.28, 8.62, 3.68, 5.08, 1.2, {vidrio: VIDRIO, marco: NEGRO, grosor: 0.1, saliente: 0.1, nx: 2, ny: 1});
  caja(6.72, 7.28, 3.68, 5.08, 1.12, 1.2, 'metal', NEGRO);
  rejilla(6.76, 7.24, 3.74, 5.02, 2, 5, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 1.11, 'liso', 0xb9b7ae);
  }, {margenX: 0.04, margenY: 0.05});
  caja(5.3, 8.7, 3.32, 3.6, 0.95, 1.2, 'metal', NEGRO);

  // ---------- Lower slanted glazed bay with black bars ----------
  const bx0 = 5.38, bx1 = 7.5;
  caja(bx0, bx1, 0, 0.9, 0.5, 1.2, 'ladrillo', 0xcfcabf);
  caja(bx0, bx1, 0.86, 0.96, 0.44, 1.2, 'metal', NEGRO);
  inclinado(bx0, bx1, 0.95, 0.5, 3.33, 1.12, 'vidrio', VIDRIO);
  for (const x of [bx0, bx1])
    cuad([x, 0.95, 0.5], [x, 0.95, 1.2], [x, 3.33, 1.2], [x, 3.33, 1.12], 'vidrio', VIDRIO);
  for (let i = 0; i <= 14; i++) {
    const w = i % 7 === 0 ? 0.045 : 0.016;
    const x = bx0 + 0.05 + i * (bx1 - bx0 - 0.1) / 14;
    cuad([x - w, 0.95, 0.46], [x + w, 0.95, 0.46], [x + w, 3.33, 1.08], [x - w, 3.33, 1.08], 'metal', NEGRO);
  }
  for (const y of [1.7, 2.5]) {
    const z = 0.5 + (y - 0.95) * 0.62 / 2.38;
    caja(bx0, bx1, y - 0.03, y + 0.03, z - 0.05, z + 0.03, 'metal', NEGRO);
  }

  // ---------- Entrance door ----------
  caja(7.56, 8.7, 0, 0.12, 0.7, 1.2, 'concreto', 0x9a5444);
  caja(7.6, 8.66, 0.12, 3.32, 1.1, 1.2, 'metal', NEGRO);
  pano('frente', 7.7, 8.56, 2.45, 3.2, 1.09, 'vidrio', VIDRIO);
  pano('frente', 7.7, 8.0, 0.3, 2.3, 1.09, 'vidrio', VIDRIO);
  caja(8.08, 8.56, 0.2, 2.32, 1.06, 1.1, 'metal', 0x2b2d32);
  caja(8.12, 8.16, 1.0, 1.35, 1.01, 1.06, 'metal', 0xa0a2a4);

  // ---------- Low-pitched sheet roof ----------
  const z0 = 0.9, zr = 9, z1 = 17, yb = 5.55, yr = 6.2;
  inclinado(0.1, 8.9, yb, z0, yr, zr, 'metal', CUB);
  inclinado(0.1, 8.9, yr, zr, yb, z1, 'metal', CUB);
  for (const x of [0.1, 8.9])
    cuad([x, yb, z0], [x, (yb + yr) / 2, (z0 + zr) / 2], [x, yr, zr], [x, yb, z1], 'liso', BLANCO);
  for (let i = 0; i <= 22; i++) {
    const x = 0.15 + i * 8.7 / 22;
    inclinado(x - 0.035, x + 0.035, yb + 0.025, z0, yr + 0.025, zr, 'metal', 0xc3c6c4);
    inclinado(x - 0.035, x + 0.035, yr + 0.025, zr, yb + 0.025, z1, 'metal', 0xc3c6c4);
  }
  caja(0.1, 8.9, yr - 0.06, yr + 0.06, zr - 0.15, zr + 0.15, 'metal', 0x8e9292);

  // ---------- Tank housing, tiled cap and black water tank ----------
  caja(1.3, 3.3, 5.5, 6.35, 4.6, 6.8, 'concreto', 0xb5b0a5);
  inclinado(1.15, 3.45, 6.3, 4.4, 6.62, 5.7, 'liso', TEJA);
  inclinado(1.15, 3.45, 6.62, 5.7, 6.3, 7.0, 'liso', TEJA);
  for (const x of [1.15, 3.45])
    cuad([x, 6.3, 4.4], [x, 6.46, 5.05], [x, 6.62, 5.7], [x, 6.3, 7.0], 'liso', TEJA);
  for (let i = 0; i < 9; i++) {
    const x = 1.25 + i * 0.2625;
    inclinado(x - 0.05, x + 0.05, 6.33, 4.4, 6.65, 5.7, 'liso', 0xa39a8e);
  }
  const cx = 2.3, cz = 5.7, N = 12;
  for (let i = 0; i < N; i++) {
    const p = i * 2 * Math.PI / N, q = (i + 1) * 2 * Math.PI / N, m = (p + q) / 2;
    const P = (r, t, y) => [cx + r * Math.cos(t), y, cz + r * Math.sin(t)];
    cuad(P(0.56, p, 6.35), P(0.56, q, 6.35), P(0.62, q, 7.35), P(0.62, p, 7.35), 'liso', 0x25272a);
    cuad(P(0.62, p, 7.35), P(0.62, q, 7.35), P(0.25, q, 7.52), P(0.25, p, 7.52), 'liso', 0x303236);
    cuad(P(0.25, p, 7.52), P(0.25, m, 7.52), P(0.25, q, 7.52), [cx, 7.52, cz], 'liso', 0x303236);
  }
  caja(cx - 0.17, cx + 0.17, 7.45, 7.6, cz - 0.17, cz + 0.17, 'liso', 0x25272a);

  // ---------- Rear ----------
  caja(0, 9, 3.0, 3.15, 17, 24.3, 'concreto', 0xa7a49c);
  caja(0, 9, 3.15, 3.4, 24.15, 24.3, 'liso', CREMA);
  caja(0, 0.15, 3.15, 3.4, 17, 24.15, 'liso', CREMA);
  caja(8.85, 9, 3.15, 3.4, 17, 24.15, 'liso', CREMA);
  for (const x of [0.8, 3.6, 6.4])
    ventana('fondo', x, x + 1.8, 3.75, 4.95, 17, {vidrio: VIDRIO, marco: NEGRO, nx: 2, ny: 1});
  ventana('fondo', 0.8, 3.2, 0.95, 2.3, 24.22, {vidrio: VIDRIO, marco: NEGRO, nx: 3, ny: 1, saliente: 0.06});
  ventana('fondo', 5.8, 8.2, 0.95, 2.3, 24.22, {vidrio: VIDRIO, marco: NEGRO, nx: 3, ny: 1, saliente: 0.06});
  pano('fondo', 0.87, 3.13, 1.02, 2.23, 24.295, 'vidrio', VIDRIO);
  pano('fondo', 5.87, 8.13, 1.02, 2.23, 24.295, 'vidrio', VIDRIO);
  pano('fondo', 4.0, 4.95, 0, 2.2, 24.3, 'metal', PUERTA);
}
