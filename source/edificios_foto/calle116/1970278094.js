export const medidas = { ancho: 10.6, fondo: 20.6, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x25262a, NEGRO2 = 0x18191c, ORO = 0xb0914f, OROOSC = 0x7d6431;
  const CREMA = 0xd9d3c4, TEJA = 0x9c5b45, TEJA2 = 0x7c4636, VID = 0x35424c, BLANCO = 0xe4e4e0;
  const XL = 0.2, XR = 10.45, AX = 4.4, AY = 6.7, ZF = 5, ZB = 18.95;
  const ry = x => x < AX ? AY - (AX - x) * 0.95 / 4.28 : AY - (x - AX) * 1.35 / 6.18;

  // ---------- Main gabled house ----------
  caja(XL, XR, 2.7, 5.2, ZF, 12.8, 'liso', NEGRO);
  caja(XL, XR, 0, 2.7, 6.3, 12.8, 'liso', NEGRO);
  caja(4.2, XR, 0, 2.7, ZF, 6.3, 'liso', NEGRO);
  caja(XL, 8.55, 0, 5.2, 12.8, 15, 'liso', CREMA);
  caja(XL, XR, 0, 5.2, 15, ZB, 'liso', CREMA);
  caja(XL, 0.42, 0, 2.7, ZF, 5.22, 'liso', NEGRO2);

  // Gable infill walls
  const hastial = (z, xa, xb, col) => {
    const pts = [xa];
    if (xa < AX && xb > AX) pts.push(AX);
    pts.push(xb);
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      cuad([a, 5.2, z], [b, 5.2, z], [b, ry(b) - 0.02, z], [a, ry(a) - 0.02, z], 'liso', col);
    }
  };
  hastial(ZF, XL, XR, NEGRO);
  hastial(12.8, 8.55, XR, NEGRO);
  hastial(15, 8.55, XR, CREMA);
  hastial(ZB, XL, XR, CREMA);
  pano('izq', ZF, 9.5, 5.2, ry(XL), XL, 'liso', NEGRO);
  pano('izq', 9.5, ZB, 5.2, ry(XL), XL, 'liso', CREMA);
  pano('der', ZF, 12.8, 5.2, ry(XR), XR, 'liso', NEGRO);
  pano('der', 12.8, 15, 5.2, ry(8.55), 8.55, 'liso', CREMA);
  pano('der', 15, ZB, 5.2, ry(XR), XR, 'liso', CREMA);
  pano('izq', 9.5, 12.8, 0, 5.2, XL - 0.02, 'liso', CREMA);

  // Tiled roof, two slopes, following the light-well in the lot
  const XA = 0.12, Z0 = 4.35;
  const falda = (xa, xb, za, zb, dy, col) =>
    cuad([xa, ry(xa) + dy, za], [xb, ry(xb) + dy, za], [xb, ry(xb) + dy, zb], [xa, ry(xa) + dy, zb], 'liso', col);
  falda(XA, AX, Z0, ZB, 0, TEJA);
  const tramos = [[Z0, 12.8, 10.58], [12.8, 15, 8.58], [15, ZB, 10.58]];
  for (const [a, b, x] of tramos) {
    falda(AX, x, a, b, 0, TEJA);
    pano('der', a, b, ry(x) - 0.2, ry(x), x, 'liso', NEGRO2);
  }
  for (let i = 0; i < 36; i++) {
    const z = 4.75 + i * 0.39;
    if (z > ZB - 0.15) break;
    falda(XA, AX, z, z + 0.09, 0.02, TEJA2);
    falda(AX, (z > 12.6 && z < 15.05) ? 8.58 : 10.58, z, z + 0.09, 0.02, TEJA2);
  }
  caja(AX - 0.12, AX + 0.12, AY - 0.08, AY + 0.07, Z0, ZB, 'liso', TEJA2);
  // Black front fascia, soffit and eaves
  for (const [a, b] of [[XA, AX], [AX, 10.58]]) {
    cuad([a, ry(a) - 0.25, Z0], [b, ry(b) - 0.25, Z0], [b, ry(b) + 0.04, Z0], [a, ry(a) + 0.04, Z0], 'liso', NEGRO2);
    falda(a, b, Z0, ZF, -0.2, NEGRO2);
    falda(a, b, Z0, Z0 + 0.25, 0.04, NEGRO2);
  }
  pano('izq', Z0, ZB, ry(XA) - 0.2, ry(XA), XA, 'liso', NEGRO2);

  // Upper floor: main facade
  ventana('frente', 0.35, 2.55, 3.85, 5.2, ZF, {vidrio: VID, marco: NEGRO2, nx: 3});
  ventana('frente', 5.95, 7.85, 3.95, 5.3, ZF, {vidrio: VID, marco: NEGRO2, nx: 2});
  ventana('frente', 8.4, 10.1, 3.85, 5.05, ZF, {vidrio: 0x9c2a5c, marco: NEGRO2, nx: 2});
  caja(XL, XR, 3.68, 3.78, ZF - 0.07, ZF, 'liso', NEGRO2);
  caja(XL, 4.2, 2.62, 2.8, ZF - 0.07, ZF + 0.1, 'liso', NEGRO2);
  aviso('frente', 3.05, 5.15, 5.4, 5.78, ZF - 0.04, 'PELUQUERIA', {fondo: NEGRO, tinta: 0xd0ac5c});
  aviso('frente', 2.75, 5.75, 4.5, 5.35, ZF - 0.04, 'Exclusive', {fondo: NEGRO, tinta: 0xe0cfa4});

  // Recessed ground floor of the salon and tiled patio
  caja(XL, 4.2, 0, 0.08, 0.3, 6.3, 'liso', 0x94503f);
  ventana('frente', 0.35, 1.5, 0.12, 2.5, 6.3, {vidrio: VID, marco: NEGRO2, nx: 2});
  ventana('frente', 1.6, 2.9, 0.08, 2.5, 6.3, {vidrio: 0x2c363e, marco: 0x55585c, nx: 2});
  ventana('frente', 3.0, 4.1, 0.12, 2.5, 6.3, {vidrio: VID, marco: NEGRO2, nx: 2});
  baranda('izq', 0.35, 5, 0.08, 0.22, {alto: 2.2, color: NEGRO2, cada: 0.16});
  baranda('frente', 0.22, 1.2, 0.08, 0.36, {alto: 2.2, color: NEGRO2, cada: 0.16});
  baranda('izq', 2.75, 4.95, 0.08, 4.12, {alto: 2.3, color: NEGRO2, cada: 0.16});

  // Left side facade: black at the front, cream at the rear
  ventana('izq', 5.15, 6.7, 3.85, 5.2, XL, {vidrio: VID, marco: NEGRO2, saliente: 0.05, nx: 2});
  ventana('izq', 7.4, 8.8, 3.85, 5.1, XL, {vidrio: VID, marco: BLANCO, saliente: 0.05, nx: 2});
  ventana('izq', 7.0, 8.8, 0.9, 2.4, XL, {vidrio: VID, marco: NEGRO2, saliente: 0.05, nx: 3});
  ventana('izq', 10.3, 12.3, 3.6, 4.9, XL - 0.02, {vidrio: VID, marco: BLANCO, saliente: 0.04, nx: 3});
  ventana('izq', 13.4, 14.9, 3.6, 4.9, XL, {vidrio: VID, marco: BLANCO, saliente: 0.05, nx: 2});
  ventana('izq', 16.2, 18.0, 3.6, 4.9, XL, {vidrio: VID, marco: BLANCO, saliente: 0.05, nx: 3});
  ventana('izq', 10.4, 12.1, 1.0, 2.3, XL - 0.02, {vidrio: VID, marco: BLANCO, saliente: 0.04, nx: 2});
  pano('izq', 13.5, 14.5, 0, 2.2, XL - 0.03, 'metal', 0x4a4038);
  ventana('izq', 16.2, 18.0, 1.0, 2.3, XL, {vidrio: VID, marco: BLANCO, saliente: 0.05, nx: 3});

  // Light-well and back
  ventana('der', 13.2, 14.6, 3.5, 4.8, 8.55, {vidrio: VID, marco: BLANCO, saliente: 0.04, nx: 2});
  ventana('fondo', 1.2, 2.9, 3.6, 4.8, ZB, {vidrio: VID, marco: BLANCO, saliente: 0.04, nx: 2});
  ventana('fondo', 5.2, 6.9, 3.6, 4.8, ZB, {vidrio: VID, marco: BLANCO, saliente: 0.04, nx: 2});
  ventana('fondo', 8.3, 9.8, 3.6, 4.8, ZB, {vidrio: VID, marco: BLANCO, saliente: 0.04, nx: 2});
  caja(1.45, 7.35, 0, 2.9, ZB, 20.4, 'liso', CREMA);
  techo(1.45, 7.35, ZB, 20.4, 2.92, 'concreto', 0x85817a);
  ventana('fondo', 4.4, 6.4, 1.0, 2.2, 20.4, {vidrio: VID, marco: BLANCO, saliente: 0.05, nx: 2});
  pano('fondo', 2.2, 3.1, 0, 2.1, 20.43, 'metal', 0x4a4038);

  // Rooftop water tanks
  const tanque = (cx, cz, r, y0, y1) => {
    const p = [];
    for (let i = 0; i < 8; i++) {
      const t = Math.PI * 2 * (i + 0.5) / 8;
      p.push([cx + r * Math.cos(t), cz + r * Math.sin(t)]);
    }
    const v = (i, y) => [p[i % 8][0], y, p[i % 8][1]];
    for (let i = 0; i < 8; i++) cuad(v(i, y0), v(i + 1, y0), v(i + 1, y1), v(i, y1), 'liso', NEGRO2);
    cuad(v(0, y1), v(1, y1), v(2, y1), v(3, y1), 'liso', NEGRO);
    cuad(v(0, y1), v(3, y1), v(4, y1), v(7, y1), 'liso', NEGRO);
    cuad(v(4, y1), v(5, y1), v(6, y1), v(7, y1), 'liso', NEGRO);
  };
  tanque(7.9, 9.2, 0.55, 5.6, 7.1);
  tanque(9.4, 9.4, 0.5, 5.3, 6.75);

  // ---------- Projecting liquor store: The Lord ----------
  const SL = 4.2, SR = 10.45, H = 3.75, ZS = 1.2;
  caja(SL, SR, 0, H, ZS, ZF, 'liso', NEGRO);
  techo(SL + 0.12, SR - 0.12, ZS + 0.12, ZF, H + 0.01, 'concreto', 0x55565a);
  caja(SL, SR, 2.75, H, 1.08, ZS, 'liso', NEGRO2);
  ventana('frente', 4.4, 6.5, 0.38, 2.7, ZS, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('frente', 8.2, 10.25, 0.38, 2.7, ZS, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('frente', 6.6, 8.1, 0.03, 2.7, ZS, {vidrio: 0x2a343c, marco: NEGRO2, nx: 2, grosor: 0.1});
  for (let i = 0; i < 9; i++) {
    const x = 6.74 + i * 0.15;
    pano('frente', x, x + 0.025, 0.1, 2.6, ZS - 0.07, 'metal', i === 4 ? BLANCO : 0x0f1012);
  }
  for (const y of [0.9, 1.75]) pano('frente', 6.7, 8.0, y, y + 0.04, ZS - 0.075, 'metal', 0x0f1012);
  // Timber plinth benches
  for (const [a, b] of [[4.65, 6.4], [8.3, 10.0]]) {
    caja(a, b, 0, 0.36, 0.8, ZS, 'liso', ORO);
    for (let k = 1; k < 4; k++) pano('frente', a, b, k * 0.09, k * 0.09 + 0.018, 0.79, 'liso', OROOSC);
  }

  // Leaning perforated golden triangles
  const zT = h => 0.1 + 0.95 * h / H;
  const celosia = (xo, s) => {
    const W = 1.8, w0 = 0.14;
    const P = (a, h, d) => [xo + s * a, h, zT(h) - d];
    cuad(P(0, 0, 0), P(w0, 0, 0), P(W, H, 0), P(0, H, 0), 'liso', 0x2e2616);
    const sl = (W - w0) / H;
    // half planes: n.a*a + n.h*h <= c
    const hp = [[-1, 0, 0], [0, -1, 0], [0, 1, H], [1, -sl, w0]];
    const barra = (pa, ph, da, dh) => {
      let t0 = -20, t1 = 20;
      for (const [na, nh, c] of hp) {
        const den = na * da + nh * dh, num = c - na * pa - nh * ph;
        if (Math.abs(den) < 1e-6) { if (num < 0) return; continue; }
        if (den > 0) t1 = Math.min(t1, num / den); else t0 = Math.max(t0, num / den);
      }
      if (t1 - t0 < 0.06) return;
      const g = 0.024, qa = -dh * g, qh = da * g;
      const pt = (t, k) => P(
        Math.max(0, pa + da * t + k * qa),
        Math.min(H, Math.max(0, ph + dh * t + k * qh)), 0.02);
      cuad(pt(t0, -1), pt(t1, -1), pt(t1, 1), pt(t0, 1), 'liso', ORO);
    };
    const c60 = 0.5, s60 = Math.sqrt(3) / 2;
    for (let i = -10; i < 32; i++) {
      barra(0, i * 0.24, c60, s60);
      barra(0, i * 0.24, c60, -s60);
    }
    for (let i = 1; i < 31; i++) barra(0, i * 0.12, 1, 0);
    // golden border
    cuad(P(0, 0, 0.03), P(0.06, 0, 0.03), P(0.06, H, 0.03), P(0, H, 0.03), 'liso', ORO);
    cuad(P(w0 - 0.07, 0, 0.03), P(w0, 0, 0.03), P(W, H, 0.03), P(W - 0.07, H, 0.03), 'liso', ORO);
    cuad(P(0, H - 0.07, 0.03), P(W - 0.03, H - 0.07, 0.03), P(W, H, 0.03), P(0, H, 0.03), 'liso', ORO);
  };
  celosia(SL - 0.02, 1);
  celosia(SR + 0.02, -1);

  // Golden slatted returns on both sides of the shop
  for (const [x, o] of [[SL - 0.02, -0.015], [SR + 0.02, 0.015]]) {
    cuad([x, 0, 0.1], [x, 0, 2.6], [x, H, 2.6], [x, H, 1.05], 'liso', ORO);
    for (let i = 0; i < 16; i++) {
      const z = 0.22 + i * 0.15;
      const top = z < 1.05 ? (z - 0.1) / 0.95 * H : H;
      cuad([x + o, 0, z], [x + o, 0, z + 0.03], [x + o, top, z + 0.03], [x + o, top, z], 'liso', OROOSC);
    }
  }

  // Shop sign
  caja(6.1, 8.5, 3.2, 3.95, 1.0, 1.1, 'liso', NEGRO2);
  aviso('frente', 6.1, 8.5, 3.22, 3.95, 0.98, 'THE LORD', {fondo: NEGRO2, tinta: 0xf0f0ec});
  caja(6.45, 8.15, 2.78, 3.2, 1.0, 1.1, 'liso', NEGRO2);
  aviso('frente', 6.45, 8.15, 2.78, 3.2, 0.98, 'LICORES', {fondo: NEGRO2, tinta: 0xf0f0ec});
  // Walking gentleman logo: hat, head, coat, legs, arm and cane
  const fig = (a, b, c, d) => {
    const q = p => [5.3 + p[0], 2.7 + p[1], 1.0];
    cuad(q(a), q(b), q(c), q(d), 'liso', BLANCO);
  };
  caja(5.55, 5.8, 3.1, 3.7, 1.0, 1.1, 'liso', BLANCO);
  fig([0.24, 1.32], [0.5, 1.32], [0.48, 1.52], [0.26, 1.52]);
  fig([0.16, 1.28], [0.58, 1.28], [0.58, 1.33], [0.16, 1.33]);
  fig([0.28, 1.08], [0.46, 1.08], [0.47, 1.28], [0.27, 1.28]);
  fig([0.18, 0.5], [0.55, 0.5], [0.53, 1.1], [0.2, 1.1]);
  fig([0.2, 0.52], [0.36, 0.52], [0.14, 0.0], [0.0, 0.0]);
  fig([0.36, 0.52], [0.53, 0.52], [0.68, 0.0], [0.53, 0.0]);
  fig([0.5, 0.95], [0.53, 1.08], [0.74, 0.8], [0.68, 0.72]);
  fig([0.2, 1.08], [0.22, 0.92], [0.05, 0.6], [0.0, 0.68]);
  fig([0.0, 0.66], [0.04, 0.66], [-0.1, 0.05], [-0.14, 0.05]);
}
