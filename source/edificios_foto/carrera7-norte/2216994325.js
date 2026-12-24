export const medidas = { ancho: 3.4, fondo: 8.6, alto: 4.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 3.4, D = 8.6;
  const ZW = 1.2;            // recessed door wall / parapet plane
  const BLANCO = 0xc9c7c1, PUERTA = 0xd0cdc8, SUCIO = 0x8f8a80, GRIS = 0x96959a;
  const LADR = 0xa8694f, NEGRO = 0x24242a;

  // ---------- massing ----------
  caja(0, W, 0, 3.6, ZW + 0.2, D, 'ladrillo', LADR);
  caja(0, W, 0, 3.6, ZW, ZW + 0.2, 'concreto', BLANCO);

  // porch floor and worn step
  caja(0, W, 0, 0.3, 0, ZW, 'concreto', 0x85807a);
  caja(0, W, 0.24, 0.31, -0.04, 0.12, 'concreto', 0xa39e96);
  caja(0, W, 0, 0.13, -0.28, 0, 'concreto', 0x7d625a);

  // left porch side wall and low masonry counter
  caja(0, 0.12, 0.3, 2.92, 0.05, ZW, 'concreto', GRIS);
  caja(0.12, 0.55, 0.3, 1.15, 0.65, ZW, 'concreto', 0xaaa8a5);
  caja(0.12, 0.58, 1.15, 1.21, 0.61, ZW, 'concreto', 0xbdbab4);
  for (let i = 0; i < 3; i++) {
    caja(0.2 + i * 0.1, 0.26 + i * 0.1, 1.21, 1.4, 0.85, 0.91, 'liso', i === 1 ? 0x5a3028 : 0x2f3130);
  }
  // meter box on the side wall
  caja(0.12, 0.18, 1.6, 2.05, 0.5, 0.8, 'metal', 0xb9b8b4);

  // stained base of the door wall
  caja(0.55, 0.72, 0.3, 0.55, ZW - 0.02, ZW, 'concreto', SUCIO);

  // ---------- folding metal doors ----------
  const dx0 = 0.74, dx1 = 3.32, dy0 = 0.32, dy1 = 2.76, n = 3;
  caja(dx0 - 0.06, dx1 + 0.06, dy1, dy1 + 0.07, ZW - 0.1, ZW, 'metal', 0xb8b5b0);
  caja(dx0 - 0.06, dx0, 0.3, dy1, ZW - 0.1, ZW, 'metal', 0xb8b5b0);
  caja(dx1, dx1 + 0.06, 0.3, dy1, ZW - 0.1, ZW, 'metal', 0xb8b5b0);
  const lw = (dx1 - dx0) / n;
  for (let k = 0; k < n; k++) {
    const a = dx0 + k * lw + 0.012, b = dx0 + (k + 1) * lw - 0.012;
    const zp = ZW - 0.06;
    caja(a, b, dy0, dy1, zp, ZW, 'metal', PUERTA);
    // stiles and rails
    caja(a, a + 0.05, dy0, dy1, zp - 0.025, zp, 'metal', 0xdad7d2);
    caja(b - 0.05, b, dy0, dy1, zp - 0.025, zp, 'metal', 0xdad7d2);
    caja(a + 0.05, b - 0.05, 1.42, 1.48, zp - 0.025, zp, 'metal', 0xdad7d2);
    caja(a + 0.05, b - 0.05, dy0, dy0 + 0.08, zp - 0.025, zp, 'metal', 0xc0bdb8);
    // glazed upper panel behind the diamond lattice
    const ga = a + 0.08, gb = b - 0.08, g0 = 1.66, g1 = 2.66;
    ventana('frente', ga, gb, g0, g1, zp, {vidrio: 0x9c9da0, marco: 0xdad7d2, grosor: 0.045, saliente: 0.04});
    const zl = zp - 0.04, t = 0.013;
    rejilla(ga + 0.03, gb - 0.03, g0 + 0.03, g1 - 0.03, 3, 4, (u0, u1, v0, v1) => {
      cuad([u0 - t, v0, zl], [u0 + t, v0, zl], [u1 + t, v1, zl], [u1 - t, v1, zl], 'metal', 0xe0ddd8);
      cuad([u1 - t, v0, zl], [u1 + t, v0, zl], [u0 + t, v1, zl], [u0 - t, v1, zl], 'metal', 0xe0ddd8);
    }, {margenX: 0, margenY: 0});
    // vertical ribs in the lower panel
    for (let i = 0; i < 8; i++) {
      const c = a + 0.12 + i * (b - a - 0.24) / 7;
      caja(c - 0.017, c + 0.017, dy0 + 0.12, 1.38, zp - 0.02, zp, 'metal', 0xe0ddd8);
      pano('frente', c + 0.019, c + 0.034, dy0 + 0.12, 1.38, zp - 0.004, 'metal', 0x8f8d8b);
    }
    if (k > 0) caja(a + 0.01, a + 0.045, 1.5, 1.62, zp - 0.05, zp - 0.02, 'metal', 0x55534f);
  }

  // ---------- parapet with weathered mouldings ----------
  caja(0, W, 3.6, 4.05, ZW, ZW + 0.2, 'concreto', BLANCO);
  caja(0, W, 3.46, 3.56, ZW - 0.12, ZW, 'concreto', SUCIO);
  caja(0, W, 3.56, 3.62, ZW - 0.08, ZW, 'concreto', 0xb3aea3);
  caja(0.35, W, 4.02, 4.1, ZW - 0.06, ZW + 0.22, 'concreto', 0xb9b6ae);
  // damp streaks
  for (let i = 0; i < 7; i++) {
    const c = 0.55 + i * 0.41;
    pano('frente', c, c + 0.07 + (i % 3) * 0.05, 3.62, 3.74 + (i % 4) * 0.05, ZW - 0.006, 'concreto', 0xa5a097);
  }
  // beginning of the curved pediment at the right end
  const px0 = 2.55, r = W - px0, m = 12;
  const h = x => 4.08 + 0.6 * Math.sqrt(Math.max(0, 1 - Math.pow((W - x) / r, 2)));
  for (let i = 0; i < m; i++) {
    // finer spacing where the arc is steep
    const xa = px0 + r * Math.pow(i / m, 2), xb = px0 + r * Math.pow((i + 1) / m, 2);
    const ya = h(xa), yb = h(xb), zf = ZW, zb = ZW + 0.2;
    cuad([xa, 4.05, zf], [xb, 4.05, zf], [xb, yb, zf], [xa, ya, zf], 'concreto', 0xd0cec8);
    cuad([xa, 4.05, zb], [xb, 4.05, zb], [xb, yb, zb], [xa, ya, zb], 'concreto', BLANCO);
    cuad([xa, ya, zf], [xb, yb, zf], [xb, yb, zb], [xa, ya, zb], 'concreto', 0xa8a49b);
    // raised rim following the curve
    const q = 0.07, zr = ZW - 0.035;
    const la = Math.max(4.08, ya - q), lb = Math.max(4.08, yb - q);
    cuad([xa, la, zr], [xb, lb, zr], [xb, yb, zr], [xa, ya, zr], 'concreto', 0xbab7af);
    cuad([xa, ya, zr], [xb, yb, zr], [xb, yb, zf], [xa, ya, zf], 'concreto', 0xa8a49b);
    cuad([xa, la, zr], [xb, lb, zr], [xb, lb, zf], [xa, la, zf], 'concreto', 0x99958c);
  }
  pano('der', ZW, ZW + 0.2, 4.05, 4.68, W, 'concreto', BLANCO);

  // bluish metal flashing at the left end of the parapet
  cuad([0, 3.5, ZW - 0.14], [0.36, 3.56, ZW - 0.14], [0.42, 4.1, ZW - 0.02], [0.04, 4.02, ZW - 0.02], 'metal', 0x8fa6c4);
  cuad([0.04, 4.02, ZW - 0.02], [0.42, 4.1, ZW - 0.02], [0.42, 4.1, ZW + 0.22], [0.04, 4.02, ZW + 0.22], 'metal', 0x9db2cc);

  // ---------- corrugated awning ----------
  const zA = -0.5, yA = 2.84, yB = 3.3, waves = 34, s = W / waves;
  const tonos = [0xc3c4c3, 0xb0b0ac, 0xcccdcd, 0xa7a49d, 0xbfc1c3];
  for (let i = 0; i < waves; i++) {
    const a = i * s, c = a + s / 2, b = a + s, k = Math.floor(i / 7);
    const col = tonos[k % 5];
    cuad([a, yA, zA], [c, yA + 0.04, zA], [c, yB + 0.04, ZW], [a, yB, ZW], 'metal', col);
    cuad([c, yA + 0.04, zA], [b, yA, zA], [b, yB, ZW], [c, yB + 0.04, ZW], 'metal', col - 0x101010);
  }
  // loose overlapping sheets on top
  cuad([1.95, 3.02, -0.05], [3.36, 3.03, -0.08], [3.34, 3.36, 1.05], [2.05, 3.35, 1.05], 'metal', 0xb9bdc3);
  cuad([0.7, 3.16, 0.45], [1.6, 3.15, 0.42], [1.65, 3.36, ZW], [0.75, 3.36, ZW], 'metal', 0x77736d);

  // awning frame: purlins, rafters and light truss
  caja(0, W, 2.8, 2.85, zA + 0.03, zA + 0.07, 'metal', 0x6f6d6a);
  caja(0, W, 2.9, 2.96, 0.02, 0.07, 'metal', 0x6f6d6a);
  caja(0.1, W, 2.66, 2.69, 0.03, 0.06, 'metal', 0x6f6d6a);
  for (let i = 0; i < 5; i++) {
    const x = 0.14 + i * 0.79;
    cuad([x, yA - 0.03, zA + 0.03], [x, yA + 0.01, zA + 0.03], [x, yB, ZW], [x, yB - 0.05, ZW], 'metal', 0x5f5d5a);
  }
  for (let i = 0; i < 12; i++) {
    const a = 0.12 + i * 0.27, b = a + 0.27, up = i % 2 === 0;
    const ya = up ? 2.68 : 2.91, yb = up ? 2.91 : 2.68;
    cuad([a - 0.009, ya, 0.045], [a + 0.009, ya, 0.045], [b + 0.009, yb, 0.045], [b - 0.009, yb, 0.045], 'metal', 0x77757a);
  }
  // posts: pale on the left, black on the right
  caja(0.2, 0.27, 0.3, 2.93, 0.02, 0.09, 'metal', 0xaaa9a8);
  caja(3.27, 3.34, 0.3, 2.93, 0.02, 0.09, 'metal', NEGRO);
  caja(3.23, 3.38, 0.3, 0.36, 0.01, 0.13, 'metal', NEGRO);

  // small floodlight over the awning
  caja(2.93, 2.97, 3.4, 3.46, ZW - 0.2, ZW, 'metal', NEGRO);
  caja(2.84, 3.06, 3.38, 3.56, ZW - 0.26, ZW - 0.18, 'metal', NEGRO);
  pano('frente', 2.87, 3.03, 3.41, 3.53, ZW - 0.265, 'vidrio', 0xb8c4cc);

  // ---------- main roof, rising to the right behind the parapet ----------
  const zR = ZW + 0.2, yL = 3.72, yR = 4.52;
  cuad([0, 3.6, zR + 0.01], [W, 3.6, zR + 0.01], [W, yR, zR + 0.01], [0, yL, zR + 0.01], 'concreto', 0x6b6660);
  cuad([0, 3.6, D], [W, 3.6, D], [W, yR, D], [0, yL, D], 'ladrillo', LADR);
  pano('izq', zR, D, 3.6, yL, 0, 'ladrillo', LADR);
  pano('der', zR, D, 3.6, yR, W, 'ladrillo', LADR);
  const nr = 40, sr = (D - zR) / nr;
  for (let i = 0; i < nr; i++) {
    const a = zR + i * sr, c = a + sr / 2, b = a + sr;
    const col = i % 11 < 5 ? 0x8d877b : (i % 11 < 8 ? 0x7b766d : 0x99938a);
    cuad([0, yL, a], [W, yR, a], [W, yR + 0.05, c], [0, yL + 0.05, c], 'concreto', col);
    cuad([0, yL + 0.05, c], [W, yR + 0.05, c], [W, yR, b], [0, yL, b], 'concreto', col - 0x0c0c0c);
  }

  // ---------- back (inferred) ----------
  caja(0.4, 1.3, 0, 2.1, D - 0.03, D, 'metal', 0x8a8884);
  caja(0.35, 1.35, 2.1, 2.22, D - 0.05, D, 'concreto', 0xa39e96);
  // glass set flush so that nothing leaves the lot
  pano('fondo', 1.9, 2.9, 1.1, 2.1, D, 'vidrio', 0x7d8a92);
}
