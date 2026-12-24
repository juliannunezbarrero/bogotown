export const medidas = { ancho: 15.3, fondo: 14.5, alto: 10.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15.3, ZB = 14.4;
  const PIEDRA = 0xc8c0bc, JUNTA = 0x6f6968, NEGRO = 0x1d1e22, MARCO = 0x26272b;
  const LATERAL = 0x77757a, VID = 0x2a343c, GRADA = 0x8d8b8a;
  const Y0 = 6.1, Y1 = 9.3;

  // ---------- Main volumes ----------
  caja(0, W, 0, 8.7, 0.5, ZB, 'concreto', LATERAL);
  caja(0, 1.3, 0, Y0, 0, 0.5, 'liso', PIEDRA);
  caja(7.3, W, 0, Y0, 0, 0.5, 'liso', PIEDRA);
  caja(1.3, 7.3, 4.9, Y0, 0, 0.5, 'liso', PIEDRA);
  caja(1.3, 7.3, 0, 0.4, 0, 0.5, 'concreto', GRADA);
  caja(0, W, Y0, Y1, -0.1, 0.5, 'liso', 0x25272c);

  // Parapets and roof
  caja(0, 0.25, 8.7, Y1, 0.5, ZB, 'concreto', 0x55555a);
  caja(W - 0.25, W, 8.7, Y1, 0.5, ZB, 'concreto', 0x55555a);
  caja(0.25, W - 0.25, 8.7, Y1, ZB - 0.25, ZB, 'concreto', 0x55555a);
  techo(0.25, W - 0.25, 0.5, ZB - 0.25, 8.72, 'concreto', 0x6c6b6a);

  // Rooftop equipment
  caja(6.6, 8.8, 8.7, 9.9, 2.6, 4.2, 'metal', 0x9a9c9c);
  caja(6.8, 8.6, 9.9, 10.05, 2.8, 4.0, 'metal', 0x6d7072);
  for (const x of [6.4, 7.65, 8.9]) {
    caja(x, x + 0.07, 8.7, 10.5, 2.4, 2.47, 'metal', 0xa8914e);
    caja(x, x + 0.07, 8.7, 10.5, 4.35, 4.42, 'metal', 0xa8914e);
    caja(x, x + 0.07, 10.43, 10.5, 2.47, 4.35, 'metal', 0xa8914e);
  }
  caja(6.4, 8.97, 10.36, 10.43, 2.4, 2.47, 'metal', 0xa8914e);
  caja(6.4, 8.97, 10.36, 10.43, 4.35, 4.42, 'metal', 0xa8914e);
  caja(3, 4.6, 8.7, 9.5, 8.5, 10, 'metal', 0x8f9294);
  caja(10.5, 12.4, 8.7, 9.6, 9, 10.6, 'metal', 0x8f9294);

  // ---------- Stone cladding joints ----------
  const juntas = [1.25, 2.5, 3.72, 4.9];
  for (const y of juntas) {
    pano('frente', 0, y > 4.8 ? W : 1.3, y - 0.018, y + 0.018, -0.012, 'liso', JUNTA);
    if (y < 4.8) {
      pano('frente', 7.3, 9.0, y - 0.018, y + 0.018, -0.012, 'liso', JUNTA);
      pano('frente', 13.6, W, y - 0.018, y + 0.018, -0.012, 'liso', JUNTA);
    }
  }
  caja(0, W, 5.78, 5.84, -0.04, 0, 'liso', 0xaaa29f);
  caja(0, W, 6.02, Y0, -0.06, 0, 'liso', 0x4a484a);
  pano('frente', 0, 1.3, 0, 0.18, -0.014, 'liso', 0x77716f);
  pano('frente', 13.6, W, 0, 0.18, -0.014, 'liso', 0x77716f);

  // ---------- Faceted hexagon band ----------
  const PX = W / 13, R = (Y1 - Y0) / 4.5;
  const clip = (pts, k, lim, s) => {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const da = (a[k] - lim) * s, db = (b[k] - lim) * s;
      if (da >= 0) out.push(a);
      if ((da > 1e-9 && db < -1e-9) || (da < -1e-9 && db > 1e-9)) {
        const t = da / (da - db);
        const q = [0, 1, 2].map(n => a[n] + (b[n] - a[n]) * t);
        q[k] = lim;
        out.push(q);
      }
    }
    return out;
  };
  const area = p => {
    let s = 0;
    for (let i = 0; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length];
      s += a[0] * b[1] - b[0] * a[1];
    }
    return Math.abs(s) / 2;
  };
  const med = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
  const faceta = (pts, col) => {
    let p = clip(pts, 0, 0, 1);
    if (p.length > 2) p = clip(p, 0, W, -1);
    if (p.length > 2) p = clip(p, 1, Y0, 1);
    if (p.length > 2) p = clip(p, 1, Y1, -1);
    if (p.length < 3 || area(p) < 0.003) return;
    if (p.length === 4) cuad(p[0], p[1], p[2], p[3], 'liso', col);
    else for (let i = 1; i < p.length - 1; i++)
      cuad(p[0], p[i], med(p[i], p[i + 1]), p[i + 1], 'liso', col);
    // close the relief along the band perimeter
    for (let i = 0; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length];
      const enBorde = (k, l) => Math.abs(a[k] - l) < 1e-6 && Math.abs(b[k] - l) < 1e-6;
      const largo = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
      if (largo > 0.02 && (enBorde(0, 0) || enBorde(0, W) || enBorde(1, Y0) || enBorde(1, Y1)))
        cuad(a, b, [b[0], b[1], -0.1], [a[0], a[1], -0.1], 'liso', 0x1f2126);
    }
  };
  const zB = -0.12, zM = -0.26, zC = -0.4;
  for (let j = -1; j <= 4; j++) {
    for (let i = -1; i <= 14; i++) {
      const cx = (i + (Math.abs(j) % 2 ? 0.5 : 0)) * PX;
      const cy = Y0 + 0.25 * R + j * 1.5 * R;
      const h = PX / 2;
      const c = [cx, cy, zC];
      const n = [cx, cy + R, zB], s = [cx, cy - R, zM];
      const ne = [cx + h, cy + R / 2, zM], no = [cx - h, cy + R / 2, zM];
      const se = [cx + h, cy - R / 2, zB], so = [cx - h, cy - R / 2, zB];
      const k = (i + 2) * 7 + (j + 2) * 5;
      faceta([c, ne, n, no], k % 9 === 0 ? 0x34558c : (k % 2 ? 0x3a3c42 : 0x34363c));
      faceta([c, no, so, s], k % 8 === 3 ? 0x2b4a80 : 0x2b2d33);
      faceta([c, s, se, ne], k % 11 === 5 ? 0x263f6e : 0x222429);
    }
  }

  // ---------- SKECHERS raised italic letters ----------
  const r = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]];
  const L = {
    S: [r(0, 0.78, 1, 1), r(0, 0.61, 0.32, 0.78), r(0, 0.39, 1, 0.61), r(0.68, 0.22, 1, 0.39), r(0, 0, 1, 0.22)],
    K: [r(0, 0, 0.32, 1), [[0.3, 0.5], [0.64, 0.5], [1.03, 1], [0.66, 1]], [[0.66, 0], [1.03, 0], [0.64, 0.5], [0.3, 0.5]]],
    E: [r(0, 0, 0.32, 1), r(0.32, 0.78, 1, 1), r(0.32, 0.39, 0.92, 0.61), r(0.32, 0, 1, 0.22)],
    C: [r(0, 0, 0.32, 1), r(0.32, 0.78, 1, 1), r(0.32, 0, 1, 0.22), r(0.7, 0.66, 1, 0.78), r(0.7, 0.22, 1, 0.34)],
    H: [r(0, 0, 0.32, 1), r(0.68, 0, 1, 1), r(0.32, 0.39, 0.68, 0.61)],
    R: [r(0, 0, 0.32, 1), r(0.32, 0.78, 1, 1), r(0.68, 0.58, 1, 0.78), r(0.32, 0.36, 1, 0.58), [[0.66, 0], [1.03, 0], [0.76, 0.36], [0.4, 0.36]]]
  };
  const palabra = 'SKECHERS';
  for (let i = 0; i < palabra.length; i++) {
    for (const t of L[palabra[i]]) {
      const q = t.map(([u, v]) => [2.9 + i * 1.14 + u * 1.03 + v * 0.25, 7.45 + v * 0.88]);
      const f = q.map(a => [a[0], a[1], -0.62]);
      const m = q.map(a => [a[0], a[1], -0.52]);
      const b = q.map(a => [a[0], a[1], -0.11]);
      cuad(f[0], f[1], f[2], f[3], 'liso', 0xf0f0ee);
      for (let e = 0; e < 4; e++) {
        const g = (e + 1) % 4;
        cuad(f[e], f[g], m[g], m[e], 'liso', 0xc9ccd0);
        cuad(m[e], m[g], b[g], b[e], 'liso', 0x1c2f55);
      }
    }
  }

  // ---------- Recessed entrance ----------
  caja(1.3, 1.5, 0.4, 4.9, 0.02, 0.5, 'liso', NEGRO);
  caja(7.0, 7.3, 0.4, 4.9, 0.02, 0.5, 'liso', NEGRO);
  caja(1.2, 7.65, 4.6, 5.12, -0.75, 0.5, 'liso', NEGRO);
  caja(1.2, 7.65, 5.08, 5.14, -0.79, 0, 'metal', 0x34353a);
  // Upper glazing
  ventana('frente', 1.5, 7.0, 2.92, 4.6, 0.42, {vidrio: VID, marco: MARCO, nx: 6, ny: 1, grosor: 0.06});
  caja(1.5, 7.0, 2.78, 2.92, 0.3, 0.5, 'metal', 0x9b9fa1);
  // Lower glazing and doors
  ventana('frente', 1.5, 3.1, 0.4, 2.78, 0.42, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.05});
  ventana('frente', 5.5, 7.0, 0.4, 2.78, 0.42, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.05});
  ventana('frente', 3.1, 5.5, 0.4, 2.78, 0.46, {vidrio: 0x171b20, marco: 0x55585b, nx: 2, ny: 1, grosor: 0.06});
  caja(4.22, 4.26, 1.2, 1.9, 0.32, 0.46, 'metal', 0xc4c7c8);
  caja(4.34, 4.38, 1.2, 1.9, 0.32, 0.46, 'metal', 0xc4c7c8);
  // Security gates
  for (const x of [3.3, 5.15]) {
    caja(x, x + 0.24, 0.4, 2.0, 0.24, 0.32, 'liso', 0xd9dcdb);
    pano('frente', x + 0.06, x + 0.18, 0.6, 1.85, 0.23, 'liso', 0x596067);
  }
  // Round pink sticker on the glass
  for (const [a, b] of [[0.22, 0.1], [0.17, 0.17], [0.1, 0.22]])
    pano('frente', 2.55 - a, 2.55 + a, 1.95 - b, 1.95 + b, 0.35 - a * 0.02, 'liso', 0xc06aa5);
  aviso('frente', 1.75, 2.9, 0.66, 0.84, 0.34, 'SKECHERS', {fondo: 0x2a343c, tinta: 0xb9c6cc});
  aviso('frente', 5.7, 6.8, 0.66, 0.84, 0.34, 'SKECHERS', {fondo: 0x2a343c, tinta: 0xb9c6cc});

  // ---------- Large advertising panel ----------
  const PA = 9.0, PM = 11.6, PB = 13.6, PY0 = 0.55, PY1 = 4.86;
  caja(PA, PB, PY0, PY1, -0.04, 0, 'liso', 0x3b2340);
  const tonos = [0xdb91b7, 0xd27cab, 0xc4689e, 0xb25491, 0x9d4384, 0x873778, 0x702e6a, 0x5b285c, 0x49234e, 0x3b2042];
  const dy = (PY1 - PY0) / tonos.length;
  tonos.forEach((c, i) => pano('frente', PA, PM, PY0 + i * dy, PY0 + (i + 1) * dy, -0.05, 'liso', c));
  aviso('frente', 9.05, 11.5, 3.14, 3.72, -0.065, 'SKECHERS', {fondo: 0x702e6a, tinta: 0xffffff});
  aviso('frente', 9.7, 11.3, 2.8, 3.1, -0.065, 'BRILLA con estilo', {fondo: 0x873778, tinta: 0xffffff});
  // Shoe
  const z1 = -0.062, z2 = -0.07;
  const P = (x, y, z) => [x, y, z];
  cuad(P(9.5, 1.72, z1), P(11.3, 1.5, z1), P(11.35, 1.66, z1), P(9.5, 1.9, z1), 'liso', 0xffffff);
  cuad(P(9.5, 1.88, z2), P(11.32, 1.64, z2), P(10.95, 1.95, z2), P(10.3, 2.2, z2), 'liso', 0xe9e4ea);
  cuad(P(9.5, 1.88, z2), P(10.3, 2.18, z2), P(10.15, 2.5, z2), P(9.6, 2.42, z2), 'liso', 0xf6f2f5);
  // Silver curtain and couple
  rejilla(PM, PB, PY0, PY1, 10, 1, (a0, a1, y0, y1, i) =>
    pano('frente', a0, a1, y0, y1, -0.05, 'liso', i % 2 ? 0x8d8794 : 0x77717f));
  const fig = (a, b, c, d, y0, y1, z, col) => cuad(P(a, y0, z), P(b, y0, z), P(c, y1, z), P(d, y1, z), 'liso', col);
  fig(11.95, 12.25, 12.35, 12.05, 0.6, 2.3, z1, 0x55565c);
  fig(12.35, 12.65, 12.6, 12.3, 0.6, 2.3, z1, 0x4c4d53);
  fig(11.95, 12.7, 12.72, 11.9, 2.1, 3.75, z2, 0x62636a);
  fig(12.27, 12.4, 12.47, 12.2, 2.9, 3.75, -0.078, 0xe8e4e2);
  fig(12.18, 12.48, 12.5, 12.16, 3.78, 4.2, z2, 0x6b4636);
  fig(12.16, 12.5, 12.46, 12.2, 4.18, 4.34, z2, 0x1c1718);
  fig(12.85, 13.0, 13.05, 12.88, 0.65, 1.9, z1, 0x9a6850);
  fig(13.12, 13.27, 13.3, 13.1, 0.65, 1.9, z1, 0x9a6850);
  fig(12.75, 13.4, 13.25, 12.85, 1.75, 2.8, z2, 0x74303a);
  fig(12.85, 13.25, 13.4, 12.74, 2.8, 3.7, z2, 0x8a3a41);
  fig(12.78, 13.28, 13.2, 12.84, 3.6, 4.25, z1, 0x2a1b1a);
  fig(12.86, 13.12, 13.12, 12.88, 3.72, 4.1, z2, 0xa87258);
  // Panel frame
  caja(PA - 0.05, PA, PY0, PY1 + 0.05, -0.08, 0, 'metal', 0x2c2730);
  caja(PB, PB + 0.05, PY0, PY1 + 0.05, -0.08, 0, 'metal', 0x2c2730);
  caja(PA, PB, PY1, PY1 + 0.05, -0.08, 0, 'metal', 0x2c2730);
  caja(PA, PB, PY0 - 0.05, PY0, -0.08, 0, 'metal', 0x2c2730);

  // Small fittings on the piers
  caja(7.55, 7.7, 2.95, 3.15, -0.07, 0, 'liso', 0xb8432f);
  caja(14.3, 14.6, 1.2, 1.6, -0.06, 0, 'liso', 0x2b2b2d);

  // ---------- Steps and ramp ----------
  caja(3.9, 13.6, 0, 0.2, -1.2, 0, 'concreto', GRADA);
  caja(3.9, 13.6, 0.2, 0.4, -0.8, 0, 'concreto', 0x9a9896);
  const xa = 0.3, xb = 3.9, zr = -1.2;
  cuad(P(xa, 0.01, zr), P(xb, 0.4, zr), P(xb, 0.4, 0), P(xa, 0.01, 0), 'concreto', 0x9a9896);
  cuad(P(xa, 0, zr), P(xb, 0, zr), P(xb, 0.4, zr), P((xa + xb) / 2, 0.205, zr), 'concreto', 0x858382);
  cuad(P(xb, 0, zr), P(xb, 0, 0), P(xb, 0.4, 0), P(xb, 0.4, zr), 'concreto', 0x858382);
  // Ramp handrail
  const alt = x => 0.4 * (x - xa) / (xb - xa);
  const HR = 0x202226;
  for (const x of [0.4, 2.1, 3.82])
    caja(x, x + 0.05, 0, alt(x) + 1.0, -1.2, -1.15, 'metal', HR);
  for (const h of [0.5, 0.95]) {
    const a = 0.4, b = 3.87, ya = alt(a) + h, yb = alt(b) + h, g = 0.05;
    cuad(P(a, ya, -1.2), P(b, yb, -1.2), P(b, yb + g, -1.2), P(a, ya + g, -1.2), 'metal', HR);
    cuad(P(a, ya, -1.15), P(b, yb, -1.15), P(b, yb + g, -1.15), P(a, ya + g, -1.15), 'metal', HR);
    cuad(P(a, ya + g, -1.2), P(b, yb + g, -1.2), P(b, yb + g, -1.15), P(a, ya + g, -1.15), 'metal', HR);
    caja(3.82, 3.87, yb, yb + g, -1.15, -0.4, 'metal', HR);
  }
  caja(3.82, 3.87, 0.35, 1.39, -0.45, -0.4, 'metal', HR);

  // ---------- Rear facade (inferred) ----------
  rejilla(0.8, W - 0.8, 5.4, 7.0, 5, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x34414a, marco: 0x3a3c40, nx: 3, ny: 1}), {margenX: 0.4, margenY: 0.1});
  pano('fondo', 2, 5, 0, 3, ZB + 0.02, 'metal', 0x5b5e62);
  for (let y = 0.3; y < 3; y += 0.3)
    pano('fondo', 2, 5, y, y + 0.03, ZB + 0.03, 'metal', 0x3f4246);
  pano('fondo', 11.5, 12.5, 0, 2.2, ZB + 0.02, 'metal', 0x44474b);
  pano('fondo', 0, W, 4.2, 4.3, ZB + 0.02, 'concreto', 0x5f5d61);
}
