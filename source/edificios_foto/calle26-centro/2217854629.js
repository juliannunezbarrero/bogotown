export const medidas = { ancho: 9.0, fondo: 20.2, alto: 8.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.0, F = 20.2;
  const AZUL = 0x21458f, AZUL_OSC = 0x18336f, AZUL_CLARO = 0x7f9cd8;
  const GRIS = 0xb4b8ba, NEGRO = 0x25262b, BLANCO = 0xdedfe2, LADR = 0xa8644a;
  const zF = -0.85;

  // ---------- main volumes ----------
  caja(0, W, 0, 5.9, 1.2, 13, 'liso', AZUL_CLARO);
  caja(0, W, 0, 5.2, 13, 17, 'liso', AZUL_CLARO);
  caja(0, W, 0, 4.3, 17, F, 'liso', AZUL_CLARO);
  // ground floor front, leaving the doorway recessed
  caja(0, 2.2, 0, 2.7, 0.2, 1.2, 'concreto', 0x9b9384);
  caja(3.0, W, 0, 2.7, 0.2, 1.2, 'concreto', 0x9b9384);
  // projecting upper storey
  caja(0, W, 2.6, 5.9, zF, 1.2, 'liso', AZUL);
  // fascia / parapet
  caja(0, W, 5.65, 6.4, zF - 0.1, zF + 0.15, 'liso', AZUL_OSC);
  caja(0, W, 5.58, 5.65, zF - 0.16, zF, 'liso', 0x3b61ad);
  caja(0, W, 6.36, 6.42, zF - 0.13, zF + 0.18, 'liso', 0x3b61ad);
  caja(0, 0.18, 5.9, 6.4, zF + 0.15, 0.6, 'liso', AZUL_OSC);
  caja(W - 0.18, W, 5.9, 6.4, zF + 0.15, 0.6, 'liso', AZUL_OSC);
  techo(0.18, W - 0.18, zF + 0.15, 0.6, 5.93, 'concreto', 0x77756f);

  // ---------- roofs rising toward the right party wall ----------
  function cubierta(z0, z1, yb, yi, yd) {
    cuad([0, yi, z0], [W, yd, z0], [W, yd, z1], [0, yi, z1], 'metal', 0x85837d);
    cuad([0, yb, z0], [W, yb, z0], [W, yd, z0], [0, yi, z0], 'ladrillo', LADR);
    cuad([0, yb, z1], [W, yb, z1], [W, yd, z1], [0, yi, z1], 'ladrillo', LADR);
    cuad([W, yb, z0], [W, yb, z1], [W, yd, z1], [W, yd, z0], 'liso', AZUL_CLARO);
    cuad([0, yb, z0], [0, yb, z1], [0, yi, z1], [0, yi, z0], 'ladrillo', LADR);
    caja(W - 0.24, W, yd - 0.04, yd + 0.07, z0, z1, 'liso', 0x5b4a44);
    for (let i = 1; i < 12; i++) {
      const z = z0 + (z1 - z0) * i / 12;
      cuad([0, yi + 0.02, z - 0.03], [W - 0.24, yd - 0.004, z - 0.03],
           [W - 0.24, yd - 0.004, z + 0.03], [0, yi + 0.02, z + 0.03], 'metal', 0x66645f);
    }
  }
  cubierta(0.6, 13, 5.85, 6.0, 6.9);
  cubierta(13, 17, 5.15, 5.3, 6.0);
  techo(0, W, 17, F, 4.33, 'concreto', 0x7b7872);
  caja(W - 0.2, W, 4.3, 4.8, 17, F, 'liso', AZUL_CLARO);
  caja(0, 0.2, 4.3, 4.6, 17, F, 'ladrillo', LADR);
  caja(0.2, W - 0.2, 4.3, 4.6, F - 0.2, F, 'liso', AZUL_CLARO);

  // brown pier and downpipe at the right corner
  caja(W - 0.2, W, 0, 7.0, 0.15, 0.62, 'concreto', 0x94785c);
  caja(W - 0.28, W - 0.2, 5.9, 6.95, 0.3, 0.4, 'metal', 0x6b5a4d);

  // water tank
  const tx = 7.8, tz = 8.5, r = 0.65, N = 14;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const xa = tx + r * Math.cos(a), za = tz + r * Math.sin(a);
    const xb = tx + r * Math.cos(b), zb = tz + r * Math.sin(b);
    cuad([xa, 6.5, za], [xb, 6.5, zb], [xb, 7.85, zb], [xa, 7.85, za], 'liso', 0x3d3e40);
    cuad([xa, 7.85, za], [xb, 7.85, zb], [tx, 8.0, tz], [tx, 8.0, tz + 0.01], 'liso', 0x4a4b4d);
  }

  // ---------- steel billboard frame on the roof ----------
  const yT = 7.85, t = 0.045;
  const zA = zF - 0.08, zB = 0.35;
  for (let i = 0; i <= 9; i++) {
    const x = 0.05 + i * (W - 0.1 - t) / 9;
    caja(x, x + t, 5.75, yT, zA - 0.06, zA - 0.06 + t, 'metal', GRIS);
    caja(x, x + t, yT - t, yT, zA - 0.06, zB, 'metal', GRIS);
    caja(x, x + t, 5.9, yT, zB - t, zB, 'metal', GRIS);
    cuad([x, 6.4, zA], [x + t, 6.4, zA], [x + t, yT, zB], [x, yT, zB], 'metal', GRIS);
  }
  [6.5, 7.15, yT - t].forEach(function (y) {
    caja(0.05, W - 0.05, y, y + t, zA - 0.06, zA - 0.06 + t, 'metal', GRIS);
  });
  caja(0.05, W - 0.05, yT - t, yT, zB - t, zB, 'metal', GRIS);
  // small floodlight at the right corner
  caja(W - 0.4, W - 0.34, 6.4, 6.75, zF - 0.05, zF + 0.01, 'metal', 0x55585c);
  caja(W - 0.5, W - 0.24, 6.7, 6.85, zF - 0.2, zF + 0.01, 'metal', 0x3a3c40);

  // ---------- upper window strip ----------
  const w0 = 1.4, w1 = 7.6, wy0 = 3.85, wy1 = 5.42, yh = 4.93;
  caja(w0 - 0.08, w1 + 0.08, wy0 - 0.08, wy0, zF - 0.1, zF, 'metal', 0x8c9299);
  caja(w0 - 0.08, w1 + 0.08, wy1, wy1 + 0.07, zF - 0.1, zF, 'metal', 0x4c5565);
  caja(w0, w1, yh, wy1, zF - 0.06, zF, 'liso', NEGRO);
  const textos = ['SABER 11', 'PRE U', 'PREINGENIERO', 'PREMÉDICO'];
  const fondos = [0x2b2c31, 0x3b3d42, 0x2b2c31, 0x43303a];
  const cw = (w1 - w0) / 4;
  for (let i = 0; i < 4; i++) {
    aviso('frente', w0 + i * cw + 0.04, w0 + (i + 1) * cw - 0.04, yh + 0.05, wy1 - 0.04,
          zF - 0.075, textos[i], { fondo: fondos[i], tinta: 0xe8e8ea });
  }
  // lower panes: narrow ATYS strips alternating with greyscale posters
  const tramos = [[0, 0.42, 1], [0.42, 1.5, 0], [1.5, 2.62, 0], [2.62, 3.1, 1],
                  [3.1, 4.35, 0], [4.35, 5.65, 0], [5.65, 6.2, 1]];
  tramos.forEach(function (q, k) {
    const a = w0 + q[0], b = w0 + q[1];
    if (q[2]) {
      caja(a, b, wy0, yh, zF - 0.05, zF, 'liso', 0xa9adb3);
      aviso('frente', a + 0.05, b - 0.05, 4.25, 4.5, zF - 0.065, 'ATYS', { fondo: 0xa9adb3, tinta: 0x33363c });
    } else {
      ventana('frente', a, b, wy0, yh, zF, { vidrio: 0x8f969e, marco: 0xb9bec4, grosor: 0.05 });
      const m = (a + b) / 2, z = zF - 0.05, s = k % 2 ? 0.12 : -0.12;
      cuad([a + 0.12, 3.95, z], [b - 0.12, 3.95, z], [b - 0.3, 4.25, z], [a + 0.2, 4.38, z], 'liso', 0x54585e);
      cuad([m - 0.2 + s, 4.3, z - 0.01], [m + 0.2 + s, 4.27, z - 0.01],
           [m + 0.15 + s, 4.68, z - 0.01], [m - 0.13 + s, 4.72, z - 0.01], 'liso', 0xd0d2d4);
    }
  });
  // peeling paint near the right end
  [[7.85, 5.1, 0.3, 0.16], [8.25, 5.3, 0.35, 0.12], [8.05, 4.85, 0.14, 0.1], [8.55, 5.05, 0.2, 0.18], [8.4, 4.5, 0.1, 0.13]]
    .forEach(function (q) {
      cuad([q[0], q[1], zF - 0.012], [q[0] + q[2], q[1] + 0.04, zF - 0.012],
           [q[0] + q[2] * 0.8, q[1] + q[3], zF - 0.012], [q[0] + q[2] * 0.15, q[1] + q[3] * 0.8, zF - 0.012],
           'liso', 0xa9b5cc);
    });

  // ---------- empty blue sign frame, lower left ----------
  caja(0, 2.9, 3.62, 3.7, zF - 0.25, zF, 'metal', 0x31569f);
  caja(0, 2.9, 2.6, 2.7, zF - 0.25, zF, 'metal', 0x31569f);
  [0, 1.42, 2.82].forEach(function (x) {
    caja(x, x + 0.07, 2.7, 3.62, zF - 0.25, zF - 0.18, 'metal', 0x31569f);
  });

  // ---------- FERRETERIA sign ----------
  const s0 = 2.9, s1 = 8.8, sy0 = 2.52, sy1 = 3.74, sz = zF - 0.28;
  caja(s0, s1, sy0, sy1, sz, zF, 'liso', BLANCO);
  function franja(x) {
    cuad([x, sy0 + 0.02, sz - 0.012], [x + 0.25, sy0 + 0.02, sz - 0.012],
         [x + 0.7, sy1 - 0.02, sz - 0.012], [x + 0.45, sy1 - 0.02, sz - 0.012], 'liso', NEGRO);
  }
  [2.92, 3.42].forEach(franja);
  [7.1, 7.58, 8.06].forEach(franja);
  cuad([s0 + 0.01, 3.1, sz - 0.012], [s0 + 0.01, 3.72, sz - 0.012],
       [s0 + 0.24, 3.72, sz - 0.012], [s0 + 0.24, 3.71, sz - 0.012], 'liso', NEGRO);
  cuad([8.52, sy0 + 0.02, sz - 0.012], [8.78, sy0 + 0.02, sz - 0.012],
       [8.78, 3.2, sz - 0.012], [8.77, 3.2, sz - 0.012], 'liso', NEGRO);
  aviso('frente', 4.15, 7.08, 3.03, 3.68, sz - 0.025, 'FERRETERÍA', { fondo: BLANCO, tinta: 0x2b2c31 });
  aviso('frente', 4.6, 6.8, 2.6, 2.98, sz - 0.025, 'ELÉCTRICOS', { fondo: BLANCO, tinta: 0x2b2c31 });

  // ---------- ground floor: piers, doorway ----------
  caja(0, 0.35, 0, 2.6, 0, 0.2, 'concreto', 0xa79d8c);
  caja(2.05, 2.2, 0, 2.6, 0, 0.2, 'liso', 0x7d4c86);
  caja(3.0, 3.12, 0, 2.6, 0, 0.2, 'liso', 0x4c8f6c);
  caja(6.15, 6.3, 0, 2.6, 0.02, 0.2, 'liso', 0x8c4a4e);
  caja(8.82, W, 0, 2.6, 0, 0.2, 'liso', 0x5a80b4);
  caja(0.35, 2.05, 2.42, 2.6, 0.02, 0.2, 'liso', 0x55413f);
  caja(3.12, 8.82, 2.42, 2.6, 0.02, 0.2, 'liso', 0x55413f);
  pano('frente', 2.2, 3.0, 0, 2.6, 1.18, 'liso', 0x1b1a1d);
  caja(2.2, 2.26, 0, 2.6, 0.25, 0.32, 'metal', 0x3b3a3f);
  ventana('frente', 2.32, 2.95, 2.0, 2.5, 1.17, { vidrio: 0x2c333a, marco: 0x3b3a3f, grosor: 0.04 });

  // ---------- murals ----------
  const L = function (n) { return 0.185 - n * 0.013; };
  function poli(p, color, n) {
    const z = L(n);
    cuad([p[0], p[1], z], [p[2], p[3], z], [p[4], p[5], z], [p[6], p[7], z], 'liso', color);
  }
  function elipse(cx, cy, rx, ry, color, n) {
    const K = 8;
    for (let i = 0; i < K; i++) {
      const a = -Math.PI / 2 + Math.PI * i / K, b = -Math.PI / 2 + Math.PI * (i + 1) / K;
      const ca = Math.max(0.02, Math.cos(a)) * rx, cb = Math.max(0.02, Math.cos(b)) * rx;
      const ya = cy + ry * Math.sin(a), yb = cy + ry * Math.sin(b);
      poli([cx - ca, ya, cx + ca, ya, cx + cb, yb, cx - cb, yb], color, n);
    }
  }
  // left shutter
  pano('frente', 0.35, 2.05, 0, 2.42, L(0), 'liso', 0xc65a72);
  poli([0.35, 0.9, 1.1, 1.5, 1.7, 2.42, 0.35, 2.42], 0x3f9a72, 1);
  poli([0.35, 0, 1.0, 0, 1.5, 1.2, 0.35, 0.7], 0x4fa58a, 1);
  poli([1.1, 0, 2.05, 0, 2.05, 0.8, 1.5, 0.9], 0x6d4a94, 1);
  poli([1.45, 1.1, 2.05, 1.3, 2.05, 2.1, 1.8, 2.2], 0xe08a45, 1);
  poli([0.5, 1.4, 0.95, 1.2, 1.35, 1.75, 0.75, 2.0], 0xd8c24e, 2);
  poli([0.6, 0.5, 1.6, 1.15, 1.6, 1.35, 0.6, 0.75], 0xe2577f, 2);

  // centre shutter: the woman's face
  pano('frente', 3.12, 6.15, 0, 2.42, L(0), 'liso', 0xd77c86);
  poli([3.12, 0, 3.75, 0, 3.85, 2.42, 3.12, 2.42], 0x4c9b77, 1);
  poli([3.12, 1.3, 3.7, 1.8, 3.8, 2.3, 3.12, 1.7], 0xd95384, 2);
  poli([3.12, 0.2, 3.7, 0.7, 3.75, 1.1, 3.12, 0.7], 0xe0bc52, 2);
  elipse(4.65, 1.35, 0.98, 1.05, 0xdb9a55, 2);
  poli([4.65, 0.5, 5.4, 0.8, 5.55, 1.7, 4.8, 2.2], 0xe58a86, 3);
  poli([3.8, 1.5, 4.5, 2.05, 5.0, 2.4, 3.8, 2.4], 0x7a3e34, 3);
  poli([4.9, 2.1, 5.6, 1.7, 5.8, 2.4, 4.6, 2.4], 0x9a4a56, 3);
  [[4.22, 1], [5.08, -1]].forEach(function (e) {
    const x = e[0], s = e[1];
    elipse(x, 1.62, 0.29, 0.13, 0xf0e6da, 4);
    elipse(x, 1.63, 0.115, 0.12, 0x2f3a44, 5);
    elipse(x + 0.04, 1.67, 0.03, 0.03, 0xffffff, 6);
    poli([x - 0.32, 1.7 , x + 0.32, 1.7, x + 0.22, 1.79, x - 0.22, 1.79], 0x33211f, 5);
    poli([x - 0.32, 1.9 - s * 0.03, x + 0.32, 1.9 + s * -0.06, x + 0.28, 1.99, x - 0.28, 1.99], 0x40251f, 5);
  });
  poli([4.6, 1.0, 4.72, 1.0, 4.7, 1.6, 4.65, 1.6], 0xb56a45, 4);
  elipse(4.65, 0.98, 0.16, 0.06, 0x8d4636, 4);
  elipse(4.65, 0.6, 0.3, 0.13, 0xb3233e, 4);
  poli([4.38, 0.59, 4.92, 0.59, 4.92, 0.615, 4.38, 0.615], 0x4c1622, 5);
  elipse(5.75, 0.6, 0.27, 0.35, 0xc93d74, 2);
  elipse(5.8, 1.35, 0.2, 0.25, 0xe9b25a, 2);
  elipse(5.75, 0.6, 0.13, 0.18, 0xf0a0b0, 3);

  // right shutter: second face with swirls
  pano('frente', 6.3, 8.82, 0, 2.42, L(0), 'liso', 0xb84f7c);
  poli([6.3, 0, 6.8, 0, 6.7, 2.42, 6.3, 2.42], 0x7e3a4a, 1);
  elipse(7.1, 1.35, 0.6, 0.95, 0xd98a72, 2);
  elipse(6.9, 1.6, 0.24, 0.12, 0xece2d6, 3);
  elipse(6.9, 1.6, 0.1, 0.11, 0x274d45, 4);
  poli([6.62, 1.72, 7.2, 1.76, 7.12, 1.88, 6.7, 1.86], 0x33211f, 4);
  elipse(7.05, 0.75, 0.2, 0.1, 0xa82340, 3);
  poli([7.3, 0.2, 7.55, 0.2, 8.3, 2.4, 7.7, 2.4], 0x347f66, 3);
  poli([7.7, 0.3, 7.95, 0.25, 8.8, 1.8, 8.75, 2.3], 0xe07fa8, 2);
  poli([8.0, 0, 8.82, 0, 8.82, 1.1, 8.5, 0.9], 0x4b9a7b, 2);
  poli([7.5, 0, 8.0, 0, 8.7, 0.8, 8.4, 0.85], 0xd9c06a, 3);
  poli([8.25, 1.9, 8.8, 1.5, 8.8, 2.4, 8.4, 2.4], 0x71509b, 3);
  elipse(7.5, 1.25, 0.17, 0.3, 0x2a3840, 4);
  elipse(7.5, 1.25, 0.09, 0.19, 0xd8567e, 5);
  // small dark vent at the base
  caja(8.15, 8.65, 0.08, 0.5, 0.06, 0.2, 'metal', 0x3a3130);

  // roller shutter slat joints
  for (let i = 1; i < 12; i++) {
    const y = i * 0.2;
    [[0.35, 2.05], [3.12, 6.15], [6.3, 8.82]].forEach(function (q) {
      pano('frente', q[0], q[1], y, y + 0.012, 0.085, 'liso', 0x74505a);
    });
  }
  [[0.35, 2.05], [3.12, 6.15], [6.3, 8.82]].forEach(function (q) {
    caja(q[0], q[1], 0, 0.07, 0.06, 0.2, 'metal', 0x4b4648);
  });

  // ---------- inferred rear facade ----------
  ventana('fondo', 1.0, 3.0, 2.9, 3.9, F - 0.07, { vidrio: 0x55646f, marco: 0xa9adb0, nx: 3 });
  ventana('fondo', 5.8, 7.8, 2.9, 3.9, F - 0.07, { vidrio: 0x55646f, marco: 0xa9adb0, nx: 3 });
  ventana('fondo', 5.8, 7.8, 1.0, 2.1, F - 0.07, { vidrio: 0x55646f, marco: 0xa9adb0, nx: 3 });
  pano('fondo', 1.5, 2.5, 0, 2.1, F - 0.001 + 0.001, 'metal', 0x4c5157);
}
