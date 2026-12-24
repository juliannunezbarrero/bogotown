export const medidas = { ancho: 9.2, fondo: 27.1, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.2, D = 27.1, B = 20.5;
  const blanco = 0xe4e5e6, blanco2 = 0xd6d8da, amarillo = 0xd9a62c, negro = 0x1f2023;
  const cafe = 0x43332c, vid = 0x3c444b, gris = 0x8d8d89, teja = 0xa5483c;

  // ---------- Main volumes ----------
  caja(0, W, 0, 0.06, 0, D, 'concreto', 0x8f8d87);
  caja(0.15, W - 0.15, 0.06, 2.8, 2.8, B, 'liso', 0xcfcfcb);
  caja(0, 0.15, 0.06, 2.8, 0, B, 'liso', blanco2);
  caja(W - 0.15, W, 0.06, 2.8, 0, B, 'liso', blanco2);
  caja(0, W, 2.8, 5.55, 0.5, B, 'liso', blanco);

  // Thick front skin, leaving two deep window recesses
  const y0 = 3.85, y1 = 5.3;
  const wins = [[1.1, 4.45], [4.85, 8.1]];
  caja(0, W, 2.8, y0, 0, 0.5, 'liso', blanco);
  caja(0, W, y1, 5.55, 0, 0.5, 'liso', blanco);
  caja(0, 1.1, y0, y1, 0, 0.5, 'liso', blanco);
  caja(4.45, 4.85, y0, y1, 0, 0.5, 'liso', blanco);
  caja(8.1, W, y0, y1, 0, 0.5, 'liso', blanco);

  // ---------- Upper windows with white diamond grilles ----------
  for (const [a, b] of wins) {
    caja(a - 0.04, b + 0.04, y0 - 0.06, y0 + 0.02, -0.06, 0.5, 'liso', 0xf0f0ee);
    const split = b - 0.72;
    ventana('frente', a, split, y0 + 0.02, y1, 0.5, {vidrio: vid, marco: cafe, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1});
    ventana('frente', split, b, y0 + 0.02, y1, 0.5, {vidrio: 0x353a3e, marco: cafe, grosor: 0.08, saliente: 0.1, nx: 2, ny: 1});
    const l = a + 0.04, r = split, lo = y0 + 0.05, hi = y1 - 0.03, h = hi - lo;
    const run = h * 0.65, z = 0.425, t = 0.011;
    for (let s = l - run + 0.12; s < r; s += 0.235) {
      const f0 = Math.max(0, (l - s) / run), f1 = Math.min(1, (r - s) / run);
      if (f1 - f0 < 0.04) continue;
      const xa = s + run * f0, xb = s + run * f1;
      const ya = lo + h * f0, yb = lo + h * f1;
      cuad([xa - t, ya, z], [xa + t, ya, z], [xb + t, yb, z], [xb - t, yb, z], 'liso', 0xc9c8c2);
      const yc = hi - h * f0, yd = hi - h * f1;
      cuad([xa - t, yc, z], [xa + t, yc, z], [xb + t, yd, z], [xb - t, yd, z], 'liso', 0xc9c8c2);
    }
    caja(l, r, lo - 0.02, lo + 0.02, 0.41, 0.5, 'metal', 0xc9c8c2);
    caja(l, r, hi - 0.02, hi + 0.02, 0.41, 0.5, 'metal', 0xc9c8c2);
    caja(r - 0.02, r + 0.02, lo, hi, 0.4, 0.5, 'metal', cafe);
  }

  // ---------- Yellow eave and roof ----------
  caja(0, W, 5.55, 5.87, -0.4, 0.25, 'liso', amarillo);
  caja(0, W, 5.87, 5.92, -0.43, 0.25, 'liso', 0xb98a22);
  caja(0, W, 5.55, 5.72, 0.25, B, 'concreto', gris);
  techo(0.15, W - 0.15, 0.25, B - 0.15, 5.74, 'concreto', 0x85837d);
  caja(0, 0.15, 5.72, 5.95, 0.25, B, 'liso', blanco2);
  caja(W - 0.15, W, 5.72, 5.95, 0.25, B, 'liso', blanco2);
  caja(0, W, 5.72, 5.95, B - 0.15, B, 'liso', blanco2);
  // Skylight and water tank housing
  caja(3.4, 5.8, 5.72, 6.05, 9, 11.6, 'liso', blanco2);
  techo(3.5, 5.7, 9.1, 11.5, 6.07, 'vidrio', 0x71848c);
  caja(6.6, 8.3, 5.72, 6.9, 14.5, 16.4, 'liso', blanco2);
  caja(6.5, 8.4, 6.9, 7.0, 14.4, 16.5, 'concreto', gris);
  // TV antenna
  caja(3.48, 3.52, 5.7, 8.3, 1.6, 1.64, 'metal', 0x77797b);
  caja(3.05, 3.95, 8.1, 8.13, 1.6, 1.64, 'metal', 0x77797b);
  for (let i = 0; i < 5; i++) {
    const x = 3.1 + i * 0.19;
    caja(x, x + 0.02, 8.1, 8.13, 1.35, 1.89, 'metal', 0x77797b);
  }

  // ---------- Recessed ground floor behind the fence ----------
  caja(0.15, W - 0.15, 2.68, 2.8, 0.05, 2.8, 'liso', 0x55534f);
  ventana('frente', 5.0, 7.3, 0.95, 2.3, 2.8, {vidrio: vid, marco: cafe, nx: 3, ny: 1});
  caja(7.75, 8.7, 0.06, 2.25, 2.72, 2.8, 'liso', 0x5b3b29);
  ventana('frente', 7.75, 8.7, 2.27, 2.6, 2.8, {vidrio: vid, marco: cafe});
  caja(0.5, 3.9, 0.06, 2.3, 2.73, 2.8, 'metal', 0xb9bab8);
  for (let i = 1; i < 8; i++) {
    caja(0.5, 3.9, 0.06 + i * 0.28, 0.085 + i * 0.28, 2.71, 2.75, 'metal', 0x94969a);
  }

  // ---------- Black street fence ----------
  caja(0, W, 2.6, 2.8, -0.03, 0.14, 'metal', negro);
  caja(2.6, W, 2.2, 2.27, 0.03, 0.12, 'metal', negro);
  caja(4.3, W, 1.15, 1.22, 0.04, 0.12, 'metal', negro);
  caja(4.3, W, 0.06, 0.2, 0.03, 0.12, 'metal', negro);
  for (let x = 4.38; x < W - 0.05; x += 0.145) {
    caja(x, x + 0.055, 0.06, 2.62, 0.02, 0.07, 'metal', negro);
  }
  for (let x = 2.68; x < 4.3; x += 0.145) {
    caja(x, x + 0.055, 1.8, 2.62, 0.02, 0.07, 'metal', negro);
  }
  for (let x = 0.15; x < 2.6; x += 0.16) {
    caja(x, x + 0.05, 2.2, 2.62, 0.05, 0.1, 'metal', negro);
  }
  for (const x of [2.56, 4.26, 6.7, 9.08]) {
    caja(x, x + 0.1, 0.06, 2.65, 0, 0.13, 'metal', negro);
  }
  caja(6.52, 6.68, 1.0, 1.25, -0.01, 0.06, 'metal', 0x34363a);

  // White solid panel beside the gate
  caja(2.62, 4.28, 0, 1.85, -0.04, 0.1, 'liso', 0xe3e5ea);
  caja(2.6, 4.3, 1.85, 1.9, -0.06, 0.12, 'liso', 0xf0f1f3);

  // ---------- Left bay: grey sheet gate and red tile canopy ----------
  caja(0.1, 2.58, 0, 2.05, 0.02, 0.12, 'metal', 0xa3a8a6);
  for (let i = 0; i < 16; i++) {
    const x = 0.14 + i * 0.152;
    caja(x, x + 0.035, 0.05, 2.0, -0.005, 0.03, 'metal', 0x8b918f);
  }
  caja(0, 2.7, 2.03, 2.28, 0, 0.14, 'liso', 0xd4d2cc);
  const zf = -0.75, zb = 0.05, yf = 1.98, yb = 2.32;
  inclinado(0, 2.7, yf, zf, yb, zb, 'liso', 0x7d342c);
  caja(0, 2.7, 1.9, 1.98, zf, zf + 0.06, 'liso', 0xd4d2cc);
  for (const x of [0.02, 1.32, 2.6]) {
    caja(x, x + 0.07, 1.91, 1.98, zf, 0.05, 'liso', 0xc9c7c1);
  }
  const n = 15, p = 2.7 / n;
  for (let i = 0; i < n; i++) {
    const a = i * p, m = a + p / 2, b = a + p;
    cuad([a, yf, zf], [m, yf + 0.07, zf], [m, yb + 0.07, zb], [a, yb, zb], 'liso', teja);
    cuad([m, yf + 0.07, zf], [b, yf, zf], [b, yb, zb], [m, yb + 0.07, zb], 'liso', 0xb65546);
    cuad([a, yf, zf], [b, yf, zf], [m, yf + 0.07, zf], [m, yf + 0.07, zf], 'liso', 0x8c3b31);
  }

  // Floodlight below the upper storey
  caja(2.75, 3.0, 2.63, 2.77, -0.2, 0, 'liso', 0xd9d9d4);

  // ---------- Back facade and rear patio ----------
  for (const [a, b] of [[1.0, 3.8], [5.3, 8.1]]) {
    ventana('fondo', a, b, 3.85, 5.2, B, {vidrio: vid, marco: cafe, nx: 3, ny: 1});
  }
  ventana('fondo', 1.0, 4.2, 0.1, 2.3, B, {vidrio: vid, marco: cafe, nx: 3, ny: 1});
  ventana('fondo', 5.8, 7.8, 1.0, 2.3, B, {vidrio: vid, marco: cafe, nx: 2, ny: 1});
  caja(0, W, 2.78, 2.92, B, B + 0.12, 'concreto', gris);
  caja(0, 0.15, 0, 2.5, B, D, 'ladrillo', 0x9c6a52);
  caja(W - 0.15, W, 0, 2.5, B, D, 'ladrillo', 0x9c6a52);
  caja(0.15, W - 0.15, 0, 2.5, D - 0.15, D, 'ladrillo', 0x9c6a52);
}
