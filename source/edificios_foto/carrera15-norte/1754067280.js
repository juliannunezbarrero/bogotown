export const medidas = { ancho: 17, fondo: 37, alto: 23.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5775a, BR2 = 0xa9634a, ST = 0xcfc3ab, ST2 = 0xbcb199, PAR = 0xc9bb9c;
  const DARK = 0x2f373c, CURT = 0x8d9697, GREEN = 0x1f5a3a, BLUE = 0x2b3d63, W = 17;
  const ZB = 28, REC = 2, H0 = 5.4, HR = 21;

  // ---------- main volumes ----------
  caja(0, W, 0, H0, REC, ZB, 'ladrillo', BR2);
  caja(0, W, H0, HR, 0, ZB, 'ladrillo', BR);
  caja(0, W, 0, H0, ZB, 37, 'ladrillo', BR2);
  techo(0.1, W - 0.1, ZB + 0.05, 36.9, H0 + 0.02, 'concreto', 0x8f8b84);
  // arcade ceiling and end walls
  cuad([0, H0 - 0.01, 0], [W, H0 - 0.01, 0], [W, H0 - 0.01, REC], [0, H0 - 0.01, REC], 'liso', 0xd6d1c6);
  caja(0, 0.2, 0, H0, 0.85, REC, 'concreto', ST);
  caja(16.8, W, 0, H0, 0.85, REC, 'ladrillo', BR2);

  // ---------- arcade beam and broken cornice ----------
  caja(0, W, 5.22, 5.5, -0.08, 0.3, 'concreto', 0xd8d0c0);
  cuad([0, 5.22, -0.08], [W, 5.22, -0.08], [W, 5.22, 0.3], [0, 5.22, 0.3], 'concreto', ST2);
  for (const [a, b] of [[0, 2.3], [3.1, 7.8], [10.3, 13.9], [14.7, 17]]) {
    caja(a, b, 5.42, 5.54, -0.2, 0, 'concreto', ST2);
    caja(a, b, 5.54, 5.66, -0.3, 0, 'concreto', ST);
    cuad([a, 5.42, -0.2], [b, 5.42, -0.2], [b, 5.42, 0], [a, 5.42, 0], 'concreto', ST2);
    cuad([a, 5.54, -0.3], [b, 5.54, -0.3], [b, 5.54, -0.2], [a, 5.54, -0.2], 'concreto', ST2);
  }

  // ---------- piers ----------
  for (const [a, b] of [[0.06, 0.8], [5.1, 5.8], [12.05, 12.75], [16.14, 16.94]]) {
    caja(a, b, 0, 5.22, 0.04, 0.85, 'concreto', ST);
    caja(a - 0.06, b + 0.06, 0, 0.3, -0.04, 0.92, 'concreto', ST2);
    caja(a - 0.03, b + 0.03, 0.3, 0.42, 0, 0.88, 'concreto', ST);
    caja(a - 0.05, b + 0.05, 3.55, 3.67, -0.03, 0.9, 'concreto', ST);
    caja(a - 0.06, b + 0.06, 3.67, 3.8, -0.06, 0.92, 'concreto', ST2);
    caja(a - 0.05, b + 0.05, 5.02, 5.22, -0.03, 0.9, 'concreto', ST);
    for (const [y0, y1] of [[0.62, 3.38], [3.98, 4.86]]) {
      pano('frente', a + 0.16, b - 0.16, y0, y1, 0.025, 'ladrillo', BR2);
      if (a > 1) pano('izq', 0.22, 0.68, y0, y1, a - 0.015, 'ladrillo', BR2);
      if (b < 16) pano('der', 0.22, 0.68, y0, y1, b + 0.015, 'ladrillo', BR2);
    }
  }

  // ---------- recessed ground floor ----------
  const Z = REC;
  for (const [a, b] of [[0.2, 0.55], [5.1, 5.7], [8.35, 9.1], [11.9, 13.4], [16.1, 16.8]])
    caja(a, b, 0, 0.6, Z - 0.08, Z, 'concreto', ST2);

  // green garage gate
  caja(0.3, 0.55, 0, 2.6, Z - 0.14, Z, 'concreto', ST);
  caja(5.05, 5.3, 0, 2.6, Z - 0.14, Z, 'concreto', ST);
  caja(0.3, 5.3, 2.5, 2.72, Z - 0.16, Z, 'concreto', ST);
  pano('frente', 0.55, 5.05, 0, 2.5, Z - 0.015, 'liso', 0x15201b);
  for (let i = 0; i <= 26; i++) {
    const x = 0.55 + i * (4.44 / 26);
    caja(x, x + 0.06, 0.05, 2.5, Z - 0.09, Z - 0.02, 'metal', GREEN);
  }
  for (const y of [0.03, 0.5, 2.05, 2.4]) caja(0.55, 5.05, y, y + 0.09, Z - 0.11, Z - 0.01, 'metal', GREEN);
  for (const x of [2.05, 3.45]) caja(x, x + 0.1, 0, 2.5, Z - 0.12, Z - 0.01, 'metal', GREEN);
  const zx = Z - 0.115;
  cuad([2.1, 0.55, zx], [2.2, 0.5, zx], [3.5, 2.05, zx], [3.4, 2.1, zx], 'metal', GREEN);
  cuad([3.4, 0.5, zx], [3.5, 0.55, zx], [2.2, 2.1, zx], [2.1, 2.05, zx], 'metal', GREEN);
  pano('frente', 2.65, 2.95, 2.12, 2.36, Z - 0.13, 'liso', 0xd9d6c8);

  // main entrance: full-height stone portal
  caja(5.7, 6.1, 0, 5.1, Z - 0.16, Z, 'concreto', ST);
  caja(7.95, 8.35, 0, 5.1, Z - 0.16, Z, 'concreto', ST);
  caja(6.1, 7.95, 4.8, 5.1, Z - 0.16, Z, 'concreto', ST);
  caja(6.1, 7.95, 2.25, 2.95, Z - 0.13, Z, 'concreto', ST);
  pano('frente', 6.1, 7.95, 2.95, 4.8, Z - 0.02, 'liso', 0x2b2725);
  aviso('frente', 6.2, 7.85, 4.15, 4.6, Z - 0.04, 'CENTRO', {fondo: 0x2b2725, tinta: 0x8a7a5e});
  aviso('frente', 6.2, 7.85, 3.65, 4.1, Z - 0.04, 'DE NEGOCIOS', {fondo: 0x2b2725, tinta: 0x8a7a5e});
  aviso('frente', 6.2, 7.85, 3.15, 3.6, Z - 0.04, 'ANDINO', {fondo: 0x2b2725, tinta: 0x8a7a5e});
  ventana('frente', 6.1, 7.95, 0.03, 2.25, Z, {vidrio: 0x23292c, marco: 0x34383a, grosor: 0.06, saliente: 0.05, nx: 2});
  // round wreaths on the doors
  for (const cx of [6.56, 7.49]) for (let k = 0; k < 12; k++) {
    const a = k * Math.PI / 6, b = (k + 1) * Math.PI / 6, z = Z - 0.06;
    const q = (r, t) => [cx + r * Math.cos(t), 1.5 + r * Math.sin(t), z];
    cuad(q(0.14, a), q(0.25, a), q(0.25, b), q(0.14, b), 'liso', 0x9a9c96);
  }
  caja(5.78, 6.02, 0.75, 0.95, Z - 0.19, Z - 0.16, 'metal', 0x4a3328);

  // mezzanine windows
  for (const [a, b, n] of [[1.25, 2.4, 1], [3.45, 4.6, 1], [9.05, 11.4, 1], [14.4, 15.6, 1]]) {
    ventana('frente', a, b, 3.65, 5.05, Z, {vidrio: DARK, marco: ST, grosor: 0.14, saliente: 0.1, nx: n});
    caja(a + 0.14, b - 0.14, 4.6, 4.65, Z - 0.07, Z, 'metal', 0x4b443d);
    caja(a - 0.05, b + 0.05, 3.57, 3.66, Z - 0.15, Z, 'concreto', ST2);
  }
  // shopfronts
  const shop = (a, b, c, d, y0) => {
    caja(a, c, 0, 2.55, Z - 0.13, Z, 'concreto', ST);
    caja(d, b, 0, 2.55, Z - 0.13, Z, 'concreto', ST);
    caja(c, d, 2.3, 2.55, Z - 0.13, Z, 'concreto', ST);
    if (y0 > 0.1) caja(c, d, 0, y0, Z - 0.13, Z, 'concreto', ST);
  };
  shop(9.1, 11.9, 9.38, 11.62, 0.05);
  ventana('frente', 9.38, 11.62, 0.05, 2.3, Z, {vidrio: 0x2a3135, marco: 0x55595a, grosor: 0.06, nx: 3});
  aviso('frente', 10.9, 11.5, 1.3, 1.65, Z - 0.075, '828', {fondo: 0x2a3135, tinta: 0xc9a24a});
  shop(13.4, 16.1, 13.75, 15.75, 0.65);
  ventana('frente', 13.75, 15.75, 0.65, 2.3, Z, {vidrio: 0x59656a, marco: 0xc6c9c8, grosor: 0.09, nx: 2});
  caja(13.75, 15.75, 2.05, 2.3, Z - 0.1, Z, 'metal', 0x8f9493);

  // ---------- arch helpers ----------
  const ring = (xc, hi, ho, y, ri, ro, z0, z1, n, col) => {
    for (let k = 0; k < n; k++) {
      const a = Math.PI * k / n, b = Math.PI * (k + 1) / n;
      const P = (h, r, t, z) => [xc - h * Math.cos(t), y + r * Math.sin(t), z];
      cuad(P(hi, ri, a, z0), P(ho, ro, a, z0), P(ho, ro, b, z0), P(hi, ri, b, z0), 'concreto', col);
      cuad(P(ho, ro, a, z0), P(ho, ro, a, z1), P(ho, ro, b, z1), P(ho, ro, b, z0), 'concreto', col);
      cuad(P(hi, ri, a, z0), P(hi, ri, a, z1), P(hi, ri, b, z1), P(hi, ri, b, z0), 'concreto', col);
    }
  };
  const arched = (xc, hw, y0, ys, rise) => {
    const f = 0.16, hi = hw - f, zg = -0.035, n = 8;
    caja(xc - hw, xc - hi, y0, ys, -0.11, 0, 'concreto', ST);
    caja(xc + hi, xc + hw, y0, ys, -0.11, 0, 'concreto', ST);
    caja(xc - hw - 0.07, xc + hw + 0.07, y0 - 0.12, y0 + 0.06, -0.17, 0, 'concreto', ST2);
    ring(xc, hi, hw, ys, rise, rise + f, -0.11, 0, n, ST);
    pano('frente', xc - hi, xc + hi, y0 + 0.06, ys, zg, 'vidrio', CURT);
    for (let k = 0; k < n; k++) {
      const a = Math.PI * k / n, b = Math.PI * (k + 1) / n;
      const xa = xc - hi * Math.cos(a), xb = xc - hi * Math.cos(b);
      cuad([xa, ys, zg], [xb, ys, zg], [xb, ys + rise * Math.sin(b), zg], [xa, ys + rise * Math.sin(a), zg], 'vidrio', CURT);
    }
    // aluminium sashes
    const m = 0xd8d8d2;
    caja(xc - hi, xc - hi + 0.05, y0 + 0.06, ys, -0.07, 0, 'metal', m);
    caja(xc + hi - 0.05, xc + hi, y0 + 0.06, ys, -0.07, 0, 'metal', m);
    const ym = y0 + (ys - y0) * 0.24;
    caja(xc - hi, xc + hi, ym, ym + 0.05, -0.07, 0, 'metal', m);
    caja(xc - hi, xc + hi, y0 + 0.06, y0 + 0.11, -0.07, 0, 'metal', m);
  };

  // ---------- upper facade: 7 columns x 5 storeys ----------
  // pale stone crown behind the top row
  pano('frente', 0, 5.3, 19.6, HR, -0.02, 'concreto', PAR);
  pano('frente', 11.7, W, 19.6, HR, -0.02, 'concreto', PAR);
  pano('frente', 5.3, 11.7, 20.6, HR, -0.02, 'concreto', PAR);
  for (let i = 0; i < 7; i++) {
    const x = 1.7 + i * 2.267;
    arched(x, 0.65, 6.65, 8.45, 0.26);
    caja(x - 0.02, x + 0.02, 7.1, 8.45, -0.065, 0, 'metal', 0xd8d8d2);
    for (const yc of [10.8, 13.75, 16.65]) {
      ventana('frente', x - 0.65, x + 0.65, yc - 0.78, yc + 0.78, 0, {vidrio: DARK, marco: ST, grosor: 0.15, saliente: 0.1});
      caja(x - 0.5, x + 0.5, yc + 0.24, yc + 0.29, -0.07, 0, 'metal', 0xb9b5aa);
      caja(x - 0.72, x + 0.72, yc - 0.88, yc - 0.76, -0.15, 0, 'concreto', ST2);
      caja(x - 0.11, x + 0.11, yc + 0.62, yc + 0.95, -0.13, 0, 'concreto', ST);
    }
    arched(x, 0.62, 18.75, 19.95, 0.24);
  }

  // ---------- front parapet ----------
  const T = 0.35, YL = 21.45, YC = 22;
  for (const [a, b] of [[0, 1.6], [15.4, W]]) {
    caja(a, b, HR, 22.15, -0.02, T, 'concreto', PAR);
    caja(a, b, 22.15, 22.32, -0.1, T + 0.06, 'concreto', ST2);
  }
  for (const [a, b] of [[1.6, 5.9], [11.1, 15.4]]) {
    caja(a, b, HR, YL, -0.02, T, 'concreto', PAR);
    caja(a, b, YL, YL + 0.1, -0.08, T + 0.04, 'concreto', ST2);
  }
  // concave shoulders with brick coping
  const n = 7, sw = 0.9 / n;
  for (let k = 0; k < n; k++) {
    const u = (k + 0.5) / n, h = YL + 0.05 + (YC - YL) * (1 - Math.sqrt(1 - u * u));
    for (const a of [5.9 + k * sw, 11.1 - (k + 1) * sw]) {
      caja(a, a + sw, HR, h, -0.02, T, 'concreto', PAR);
      caja(a, a + sw, h - 0.02, h + 0.13, -0.09, T + 0.04, 'ladrillo', BR2);
    }
  }
  caja(6.8, 10.2, HR, YC, -0.02, T, 'concreto', PAR);
  caja(6.6, 7.05, YC - 0.12, YC + 0.16, -0.12, T + 0.05, 'ladrillo', BR2);
  caja(9.95, 10.4, YC - 0.12, YC + 0.16, -0.12, T + 0.05, 'ladrillo', BR2);
  caja(7.05, 9.95, YC - 0.08, YC + 0.06, -0.08, T + 0.03, 'concreto', ST2);

  // semicircular crown with fan grille
  const xc = 8.5;
  ring(xc, 1.14, 1.5, YC, 1.14, 1.5, -0.08, T, 20, PAR);
  for (let k = 0; k < 20; k++) {
    const a = Math.PI * k / 20, b = Math.PI * (k + 1) / 20;
    const P = (r, t) => [xc - r * Math.cos(t), YC + r * Math.sin(t), T];
    cuad(P(1.14, a), P(1.5, a), P(1.5, b), P(1.14, b), 'concreto', PAR);
    const Q = (r, t) => [xc - r * Math.cos(t), YC + r * Math.sin(t), 0.12];
    cuad(Q(0.34, a), Q(0.4, a), Q(0.4, b), Q(0.34, b), 'metal', BLUE);
    cuad(Q(1.08, a), Q(1.15, a), Q(1.15, b), Q(1.08, b), 'metal', BLUE);
  }
  for (let k = 1; k < 14; k++) {
    const t = Math.PI * k / 14, c = Math.cos(t), s = Math.sin(t), w = 0.02;
    const R = (r, d) => [xc - r * c + d * s, YC + r * s + d * c, 0.12];
    cuad(R(0.05, -w), R(0.05, w), R(1.15, w), R(1.15, -w), 'metal', BLUE);
  }

  // sagging blue ironwork between corner blocks and centre
  for (const [a, b] of [[1.6, 6.0], [11.0, 15.4]]) {
    const m = 22, d = (b - a) / m, zr = 0.14, base = YL + 0.08;
    const top = t => 21.88 + 0.32 * (2 * t - 1) * (2 * t - 1);
    for (let k = 0; k < m; k++) {
      const x0 = a + k * d, x1 = x0 + d, y0 = top(k / m), y1 = top((k + 1) / m);
      cuad([x0, y0 - 0.05, zr], [x1, y1 - 0.05, zr], [x1, y1, zr], [x0, y0, zr], 'metal', BLUE);
      cuad([x0, y0, zr - 0.03], [x1, y1, zr - 0.03], [x1, y1, zr + 0.03], [x0, y0, zr + 0.03], 'metal', BLUE);
      cuad([x0, base, zr], [x0 + 0.035, base, zr], [x0 + 0.035, y0, zr], [x0, y0, zr], 'metal', BLUE);
      const p = k % 2 ? y0 - 0.03 : base, q = k % 2 ? base : y1 - 0.03;
      cuad([x0, p, zr], [x0 + 0.03, p, zr], [x1, q, zr], [x1 - 0.03, q, zr], 'metal', BLUE);
    }
  }

  // ---------- roof ----------
  techo(0.2, W - 0.2, T, ZB - 0.2, HR + 0.02, 'concreto', 0x8c8780);
  caja(0, 0.22, HR, 21.7, T, ZB, 'ladrillo', BR);
  caja(W - 0.22, W, HR, 21.7, T, ZB, 'ladrillo', BR);
  caja(0.22, W - 0.22, HR, 21.7, ZB - 0.22, ZB, 'ladrillo', BR);
  caja(0, 0.26, 21.7, 21.78, T + 0.06, ZB, 'concreto', ST2);
  caja(W - 0.26, W, 21.7, 21.78, T + 0.06, ZB, 'concreto', ST2);
  caja(0.26, W - 0.26, 21.7, 21.78, ZB - 0.26, ZB, 'concreto', ST2);
  caja(6, 11, HR, 23.3, 14, 19, 'ladrillo', BR);
  caja(5.9, 11.1, 23.3, 23.42, 13.9, 19.1, 'concreto', ST2);
  pano('frente', 8, 8.9, HR + 0.03, 23, 13.98, 'metal', 0x6d7072);
  caja(2.2, 3.6, HR, 21.9, 20, 21.6, 'metal', 0x9a9d9e);
  caja(13, 14.4, HR, 21.9, 20, 21.6, 'metal', 0x9a9d9e);

  // ---------- back (inferred) ----------
  rejilla(0.6, W - 0.6, 6, 20.6, 7, 5, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, ZB, {vidrio: DARK, marco: ST, grosor: 0.12, ny: 2});
  }, {margenX: 0.5, margenY: 0.7});
  for (let i = 0; i < 5; i++)
    ventana('fondo', 1.6 + i * 3, 3.2 + i * 3, 3.4, 4.7, 37, {vidrio: DARK, marco: ST, grosor: 0.1, nx: 2});
  pano('fondo', 7.4, 9.6, 0, 2.5, 37 - 0.0 + 0, 'metal', 0x5c6163);
}
