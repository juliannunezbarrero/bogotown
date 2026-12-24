export const medidas = { ancho: 22.0, fondo: 41.6, alto: 7.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xf1f1ef, GRIS = 0x8f8d88, LONA = 0xd8d6ce, NEGRO = 0x26272b, REJA = 0x34353a;

  // Tensioned-fabric barrel vault: skirt, striped gables, white fascia, ribbed roof
  function carpa(x0, x1, z0, z1, base, arranque, cumbre, bandas, vanos){
    const h = (x1 - x0) / 2, xc = (x0 + x1) / 2, r = cumbre - arranque;
    const R = (h * h + r * r) / (2 * r), yc = cumbre - R;
    const am = Math.asin(Math.min(1, h / R));
    const arco = (x) => yc + Math.sqrt(Math.max(0, R * R - (x - xc) * (x - xc)));
    caja(x0, x1, base, arranque, z0, z1, 'liso', LONA);

    const N = 32;
    for (const z of [z0 - 0.02, z1 + 0.02]) {
      for (let i = 0; i < N; i++) {
        const xa = x0 + (x1 - x0) * i / N, xb = x0 + (x1 - x0) * (i + 1) / N;
        const ta = arco(xa) - 0.01, tb = arco(xb) - 0.01;
        for (const [ya, yb, col] of bandas) {
          if (ta <= ya + 0.01 && tb <= ya + 0.01) continue;
          const ha = Math.max(ya + 0.005, Math.min(yb, ta));
          const hb = Math.max(ya + 0.005, Math.min(yb, tb));
          cuad([xa, ya, z], [xb, ya, z], [xb, hb, z], [xa, ha, z], 'liso', col);
        }
      }
    }
    // white vertical hems of the gable
    caja(x0, x0 + 0.09, base, arranque, z0 - 0.06, z0, 'liso', BLANCO);
    caja(x1 - 0.09, x1, base, arranque, z0 - 0.06, z0, 'liso', BLANCO);

    const S = 24, zf = z0 - 0.14, zb = z1 + 0.14, ri = R - 0.42;
    const P = (a, rad, z) => [xc + rad * Math.sin(a), yc + rad * Math.cos(a), z];
    for (let i = 0; i < S; i++) {
      const a = -am + 2 * am * i / S, b = -am + 2 * am * (i + 1) / S;
      cuad(P(a, ri, zf), P(b, ri, zf), P(b, R, zf), P(a, R, zf), 'liso', BLANCO);
      cuad(P(a, ri, zf), P(b, ri, zf), P(b, ri, z0), P(a, ri, z0), 'liso', 0x77756f);
      cuad(P(a, ri, zb), P(b, ri, zb), P(b, R, zb), P(a, R, zb), 'liso', BLANCO);
      cuad(P(a, ri, zb), P(b, ri, zb), P(b, ri, z1), P(a, ri, z1), 'liso', 0x77756f);
      for (let k = 0; k < vanos; k++) {
        const za = zf + (zb - zf) * k / vanos, zc = zf + (zb - zf) * (k + 1) / vanos;
        const col = k === 0 ? 0xe9e8e3 : (k % 2 ? LONA : 0xd1cfc6);
        cuad(P(a, R, za), P(b, R, za), P(b, R, zc), P(a, R, zc), 'liso', col);
        if (k > 0) cuad(P(a, R + 0.02, za - 0.07), P(b, R + 0.02, za - 0.07),
                        P(b, R + 0.02, za + 0.07), P(a, R + 0.02, za + 0.07), 'liso', 0xb9b7ae);
      }
    }
  }

  // ---------- MAIN HALL ----------
  caja(0.1, 10.8, 0, 0.1, 1.0, 40.5, 'concreto', 0xa9a79f);
  caja(0.18, 10.72, 0.1, 3.95, 3.3, 40.4, 'liso', 0x3b3c41);
  carpa(0.1, 10.8, 1.3, 40.5, 3.95, 4.9, 7.4, [
    [3.95, 4.05, BLANCO],
    [4.05, 4.15, GRIS],
    [4.15, 4.23, BLANCO],
    [4.23, 5.2, GRIS],
    [5.2, 6.4, BLANCO],
    [6.4, 7.4, 0x7f7d78]
  ], 8);

  // recessed open front: grass strip, blue court, glass enclosure
  techo(0.2, 10.7, 1.35, 1.8, 0.115, 'liso', 0x6f8a45);
  techo(4.7, 10.7, 1.8, 3.3, 0.12, 'liso', 0x2f57ae);
  techo(4.9, 10.5, 2.35, 2.42, 0.13, 'liso', 0xe8ecf2);
  rejilla(4.85, 10.6, 0.15, 2.95, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.3, {vidrio: 0x3a4a58, marco: NEGRO, grosor: 0.06, nx: 2, ny: 2});
  }, {margenX: 0.03, margenY: 0});
  rejilla(4.85, 10.6, 3.02, 3.85, 8, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 3.28, 'liso', 0x6b5545);
  }, {margenX: 0.04, margenY: 0.04});

  // front posts and steelwork
  for (const x of [0.2, 4.72, 7.7, 10.56]) caja(x, x + 0.13, 0.1, 3.95, 1.4, 1.53, 'metal', NEGRO);
  caja(4.72, 10.69, 3.55, 3.61, 1.43, 1.49, 'metal', NEGRO);
  caja(4.72, 10.69, 2.6, 2.65, 1.43, 1.49, 'metal', NEGRO);
  for (let i = 0; i < 12; i++) {
    const a = 4.8 + i * 0.48, b = a + 0.48, up = i % 2 === 0;
    const ya = up ? 3.6 : 3.92, yb = up ? 3.92 : 3.6;
    cuad([a, ya - 0.03, 1.46], [b, yb - 0.03, 1.46], [b, yb + 0.02, 1.46], [a, ya + 0.02, 1.46], 'metal', NEGRO);
  }

  // pleated grey curtains on the left
  const pliegues = 30, cx0 = 0.6, cx1 = 4.7;
  for (let i = 0; i < pliegues; i++) {
    const a = cx0 + (cx1 - cx0) * i / pliegues, b = cx0 + (cx1 - cx0) * (i + 1) / pliegues;
    const za = i % 2 ? 1.7 : 1.57, zb = i % 2 ? 1.57 : 1.7;
    cuad([a, 0.1, za], [b, 0.1, zb], [b, 3.95, zb], [a, 3.95, za], 'liso', i % 2 ? 0x8c8996 : 0xa19eab);
  }
  caja(0.2, 0.62, 0.1, 3.95, 1.6, 3.3, 'liso', 0x4a4a50);

  // gutters, rain heads and downpipes
  caja(0.01, 0.1, 4.78, 4.92, 1.3, 40.4, 'metal', NEGRO);
  caja(10.8, 10.89, 4.78, 4.92, 1.3, 17.0, 'metal', NEGRO);
  caja(0.0, 0.16, 4.65, 5.0, 1.17, 1.4, 'metal', NEGRO);
  caja(10.74, 10.9, 4.65, 5.0, 1.17, 1.4, 'metal', NEGRO);
  caja(0.01, 0.1, 0, 4.7, 1.28, 1.38, 'metal', NEGRO);
  caja(10.8, 10.89, 0, 4.7, 1.28, 1.38, 'metal', NEGRO);

  // side bays: dark glazed enclosure on the right, blank party wall on the left
  for (let k = 0; k <= 8; k++) {
    const z = 3.3 + k * 4.6;
    caja(0.08, 0.2, 0, 3.95, z, z + 0.16, 'metal', NEGRO);
    if (z < 17) caja(10.7, 10.82, 0, 3.95, z, z + 0.16, 'metal', NEGRO);
  }
  for (let k = 0; k < 3; k++) {
    const z = 3.3 + k * 4.6;
    ventana('der', z + 0.25, Math.min(z + 4.5, 16.9), 0.3, 3.0, 10.72, {vidrio: 0x35414c, marco: NEGRO, nx: 3, ny: 2});
  }

  // back facade
  caja(4.2, 6.7, 0.1, 2.8, 40.4, 40.46, 'metal', 0x55575c);
  ventana('fondo', 1.0, 3.6, 2.0, 3.2, 40.4, {vidrio: 0x3a4650, marco: NEGRO, nx: 3});
  ventana('fondo', 7.3, 9.9, 2.0, 3.2, 40.4, {vidrio: 0x3a4650, marco: NEGRO, nx: 3});

  // ---------- SECOND HALL, BACK RIGHT ----------
  caja(10.7, 21.8, 0, 0.1, 17.1, 37.7, 'concreto', 0xa9a79f);
  caja(10.7, 21.7, 0.1, 3.95, 17.5, 37.6, 'liso', 0x3f4046);
  carpa(11.1, 21.8, 17.25, 37.7, 3.95, 4.7, 7.1, [
    [3.95, 4.07, BLANCO],
    [4.07, 5.1, 0xa5a39d],
    [5.1, 7.1, 0x55565a]
  ], 4);
  rejilla(11.3, 21.6, 0.2, 3.7, 4, 1, (a0, a1, y0, y1, i) => {
    if (i === 0 || i === 3) pano('frente', a0, a1, y0, y1, 17.48, 'liso', 0x8c8996);
    else ventana('frente', a0, a1, y0, y1, 17.5, {vidrio: 0x35414c, marco: NEGRO, nx: 2, ny: 2});
  }, {margenX: 0.08, margenY: 0});
  for (let k = 0; k <= 4; k++) {
    const x = 11.15 + k * 2.62;
    caja(x, x + 0.12, 0.1, 3.95, 17.3, 17.5, 'metal', NEGRO);
  }
  for (let k = 0; k < 4; k++) {
    ventana('der', 18 + k * 4.9, 22 + k * 4.9, 0.4, 3.0, 21.7, {vidrio: 0x35414c, marco: NEGRO, nx: 3});
  }
  caja(21.8, 21.88, 4.55, 4.7, 17.4, 37.6, 'metal', NEGRO);

  // ---------- STREET FENCE, following the oblique lot line ----------
  const zr = (x) => 0.07 + 0.083 * x;
  // side returns tying the fence to the hall
  caja(0.0, 0.08, 0, 2.3, 0.05, 1.4, 'metal', REJA);
  caja(10.8, 10.88, 0, 2.3, 0.95, 1.4, 'metal', REJA);
  // pickets
  for (let i = 0; i <= 41; i++) {
    const x = 0.03 + i * 0.262, z = zr(x);
    caja(x, x + 0.055, 0, 2.6, z - 0.025, z + 0.025, 'metal', REJA);
  }
  // rails
  for (const [ya, yb] of [[0.2, 0.28], [2.05, 2.17]]) {
    cuad([0, ya, zr(0) - 0.03], [10.85, ya, zr(10.85) - 0.03], [10.85, yb, zr(10.85) - 0.03], [0, yb, zr(0) - 0.03], 'metal', REJA);
    cuad([0, yb, zr(0) - 0.03], [10.85, yb, zr(10.85) - 0.03], [10.85, yb, zr(10.85) + 0.03], [0, yb, zr(0) + 0.03], 'metal', REJA);
  }
  // solid gate leaf on the left and main posts
  cuad([0, 0, zr(0) + 0.03], [2.6, 0, zr(2.6) + 0.03], [2.6, 2.3, zr(2.6) + 0.03], [0, 2.3, zr(0) + 0.03], 'metal', 0x3d3e43);
  for (const x of [2.55, 7.9]) caja(x, x + 0.2, 0, 2.62, zr(x) - 0.06, zr(x) + 0.14, 'metal', 0x2f3035);
  // number plate and warning diamond
  aviso('frente', 1.65, 2.15, 1.35, 1.52, zr(1.65) - 0.04, '147-55', {fondo: 0x4f7f72, tinta: 0xffffff});
  const zd = zr(1.0) - 0.06;
  cuad([1.0, 2.05, zd], [1.22, 2.25, zd], [1.0, 2.45, zd], [0.78, 2.25, zd], 'liso', 0xe3dfae);

  // electric fence: poles, insulators, wires and warning sign
  for (const x of [2.45, 10.7]) {
    const z = zr(x);
    caja(x, x + 0.07, 0, 4.1, z - 0.035, z + 0.035, 'metal', 0x3a3d48);
    for (let k = 0; k < 5; k++) {
      const y = 2.75 + k * 0.3;
      caja(x - 0.03, x + 0.1, y - 0.04, y + 0.04, z - 0.05, z + 0.05, 'liso', 0x2c3f78);
    }
  }
  for (let k = 0; k < 5; k++) {
    const y = 2.75 + k * 0.3;
    cuad([2.48, y, zr(2.48)], [10.74, y, zr(10.74)], [10.74, y + 0.01, zr(10.74)], [2.48, y + 0.01, zr(2.48)], 'metal', 0x8a8c90);
  }
  aviso('frente', 2.5, 3.3, 3.4, 3.8, zr(2.45) - 0.04, 'PELIGRO CERCA ELECTRICA', {fondo: 0xeee6c4, tinta: 0xb3261e});
}
