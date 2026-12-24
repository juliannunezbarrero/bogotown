export const medidas = { ancho: 36.1, fondo: 26.2, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7ea, SOMBRA = 0xcfd2d6, JUNTA = 0xb4b8be;
  const VERDE = 0x2c8a52, VERDE2 = 0x237345, GRIS = 0x8b9096, OSCURO = 0x3d444b;
  const VIDRIO = 0x4d5a63, LETRA = 0xf6f8f6;

  // Oblique main facade: s runs along it, o is the offset outward from the lot line
  const P = (s, o, y) => [s * 0.9315 + o * 0.3637, y, s * 0.3637 - o * 0.9315];
  const p2 = (s, o) => { const q = P(s, o, 0); return [q[0], q[2]]; };

  // Four-sided vertical prism
  const prisma = (pts, y0, y1, mat, col) => {
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad(...pts.map(q => [q[0], y1, q[1]]), mat, col);
    cuad(...pts.map(q => [q[0], y0, q[1]]), mat, col);
  };
  const ob = (s0, s1, y0, y1, o0, o1, mat, col) =>
    prisma([p2(s0, o1), p2(s1, o1), p2(s1, o0), p2(s0, o0)], y0, y1, mat, col);
  const plano = (s0, s1, y0, y1, o, mat, col) =>
    cuad(P(s0, o, y0), P(s1, o, y0), P(s1, o, y1), P(s0, o, y1), mat, col);

  // Window on the oblique facade
  const ventOb = (s0, s1, y0, y1, o, nx, ny, marco) => {
    const g = 0.07;
    plano(s0, s1, y0, y1, o + 0.02, 'vidrio', VIDRIO);
    for (let i = 0; i <= nx; i++) {
      const c = s0 + g / 2 + (s1 - s0 - g) * i / nx;
      ob(c - g / 2, c + g / 2, y0, y1, o, o + 0.07, 'metal', marco);
    }
    for (let j = 0; j <= ny; j++) {
      const c = y0 + g / 2 + (y1 - y0 - g) * j / ny;
      ob(s0, s1, c - g / 2, c + g / 2, o, o + 0.06, 'metal', marco);
    }
  };

  // ---------- MAIN VOLUME ----------
  prisma([[0.13, 1.66], [35.15, 15.33], [35.15, 26.1], [1.16, 26.1]], 0, 7.8, 'liso', BLANCO);

  // Green perimeter band / parapet
  const O = [[0.086, 0.935], [35.56, 14.786], [35.56, 26.16], [1.12, 26.16]];
  const I = [[0.42, 1.4], [35.26, 15.0], [35.26, 25.86], [1.43, 25.86]];
  for (let i = 0; i < 4; i++) {
    const k = (i + 1) % 4;
    prisma([O[i], O[k], I[k], I[i]], 5.6, 8.4, 'liso', VERDE);
  }
  prisma(I, 5.6, 5.7, 'liso', SOMBRA);
  prisma(I, 7.75, 7.9, 'concreto', 0x92938f);

  // ---------- OBLIQUE MAIN FACADE ----------
  const W = -0.9, R = -1.5;
  prisma([p2(33.2, W), [35.5, 14.83], [35.5, 15.5], p2(33.2, R)], 0, 5.6, 'liso', BLANCO);
  prisma([p2(0.47, W), p2(1.25, W), p2(1.25, R), [0.13, 1.66]], 0, 5.6, 'liso', BLANCO);
  ob(24, 29, 0, 5.6, R, W, 'liso', BLANCO);

  // Tall window next to the solid corner
  ob(29, 33.2, 0, 2.8, R, W, 'liso', BLANCO);
  ventOb(29, 33.2, 2.8, 5.6, R, 4, 4, GRIS);

  // Bays with fins and slanted hoods
  for (let i = 0; i < 5; i++) {
    const a = 1.25 + 4.55 * i, b = a + 4.55;
    ob(b - 0.5, b, 0, 5.6, R, W, 'liso', BLANCO);
    const c = b - 0.5;
    ob(a, c, 2.9, 3.45, R, W, 'liso', BLANCO);
    cuad(P(a, W, 5.6), P(c, W, 5.6), P(c, R, 4.7), P(a, R, 4.7), 'liso', SOMBRA);
    ventOb(a, c, 3.45, 4.75, R, 3, 1, GRIS);
    for (let k = 0; k < 6; k++) {
      const y = 3.6 + k * 0.18;
      ob(a, c, y, y + 0.05, R, R + 0.12, 'metal', 0xa9adb1);
    }
    if (i === 0) {
      plano(a, c, 0, 2.9, R + 0.03, 'metal', OSCURO);
      for (let k = 1; k < 9; k++) ob(a, c, k * 0.32, k * 0.32 + 0.04, R, R + 0.07, 'metal', 0x59616a);
    } else if (i === 4) {
      ob(a, c, 0, 2.9, R, W, 'liso', BLANCO);
    } else {
      ventOb(a, c, 0, 2.9, R, i === 2 ? 4 : 3, i === 2 ? 1 : 2, i === 2 ? 0xd5d8da : GRIS);
    }
  }
  // Long entrance canopy
  ob(1, 24, 2.95, 3.4, W - 0.1, -0.1, 'liso', 0xf0f0f0);
  ob(1, 24, 2.9, 2.96, W - 0.1, -0.15, 'liso', JUNTA);

  // Panel joints on the solid parts
  for (const s of [25.6, 27.3, 35, 36.7]) plano(s, s + 0.03, 0, 5.6, W + 0.012, 'liso', JUNTA);
  for (const y of [1.9, 3.8]) {
    plano(24, 29, y, y + 0.03, W + 0.012, 'liso', JUNTA);
    plano(33.2, 38.4, y, y + 0.03, W + 0.012, 'liso', JUNTA);
  }

  // Small white ledge around the corner
  ob(37.3, 38.4, 2.95, 3.3, W - 0.05, -0.35, 'liso', 0xf2f2f2);
  caja(35.4, 35.64, 2.95, 3.3, 14.95, 17, 'liso', 0xf2f2f2);

  // ---------- RIGHT FACADE ----------
  caja(35.1, 35.5, 0, 5.6, 15.4, 20.4, 'liso', BLANCO);
  caja(35.1, 35.5, 0, 5.6, 25.5, 26.1, 'liso', BLANCO);
  for (const z of [16.6, 18.5]) pano('der', z, z + 0.03, 0, 5.6, 35.512, 'liso', JUNTA);
  for (const y of [1.9, 3.8]) pano('der', 14.9, 20.4, y, y + 0.03, 35.512, 'liso', JUNTA);

  ventana('der', 20.4, 25.5, 3.25, 5.6, 35.15, { vidrio: 0x5b6870, marco: 0x9aa0a5, nx: 3, ny: 5 });
  caja(35.1, 35.32, 2.8, 3.25, 20.4, 25.5, 'metal', 0x858b91);
  for (let k = 0; k < 3; k++) pano('der', 20.4, 25.5, 2.88 + k * 0.13, 2.91 + k * 0.13, 35.33, 'metal', 0x656b71);
  ventana('der', 22.1, 25.5, 0, 2.8, 35.15, { vidrio: 0x46535b, marco: 0xb5b9bc, nx: 4, ny: 1 });
  caja(35.1, 35.28, 0.95, 1.05, 23.8, 25.4, 'metal', 0xc4c8ca);

  // Droguería sign
  caja(35.1, 35.36, 3.35, 3.9, 22.1, 24.1, 'liso', 0xf2f2f2);
  aviso('der', 22.12, 24.08, 3.37, 3.88, 35.375, 'DROGUERÍA', { fondo: 0xf4f4f4, tinta: 0x3a4148 });

  // Shop window poster with the bottles
  caja(35.1, 35.24, 0, 2.8, 20.4, 22.1, 'liso', 0x24523a);
  pano('der', 20.45, 22.05, 0.05, 0.6, 35.255, 'liso', 0x5f9a3c);
  pano('der', 20.6, 21.3, 2.0, 2.5, 35.255, 'liso', 0xdfe8dc);
  for (let k = 0; k < 3; k++) {
    const z = 20.58 + k * 0.48;
    caja(35.2, 35.3, 0.6, 1.4, z, z + 0.38, 'liso', 0x7b3c14);
    caja(35.2, 35.31, 0.75, 1.2, z, z + 0.38, 'liso', 0xe2b52c);
    caja(35.2, 35.3, 1.4, 1.58, z + 0.06, z + 0.32, 'liso', 0x20231f);
  }

  // ---------- LETTERING ----------
  const arco = (cx, cy, rx, ry, g0, g1, n) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const t = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      r.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    return r;
  };
  const trazo = (map, pts, w, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
      const ux = dx / l * w / 2, uy = dy / l * w / 2, e = 0.35;
      const ax = a[0] - ux * e, ay = a[1] - uy * e, bx = b[0] + ux * e, by = b[1] + uy * e;
      cuad(map(ax + uy, ay - ux), map(bx + uy, by - ux), map(bx - uy, by + ux), map(ax - uy, ay + ux), 'liso', col);
    }
  };
  const bola = () => arco(0.42, 0.45, 0.36, 0.43, 0, 360, 10);
  const G = {
    L: [0.95, [[[0.1, 1.4], [0.1, 0.05], [0.8, 0.05]]]],
    D: [1.15, [[[0.1, 0.05], [0.1, 1.35], [0.45, 1.35], [0.85, 1.1], [0.95, 0.7], [0.85, 0.3], [0.45, 0.05], [0.1, 0.05]]]],
    o: [0.98, [bola()]],
    c: [0.86, [arco(0.42, 0.45, 0.36, 0.43, 50, 310, 8)]],
    a: [1.0, [bola(), [[0.8, 0.9], [0.8, 0]]]],
    t: [0.7, [[[0.25, 1.25], [0.25, 0.2], [0.38, 0.04], [0.58, 0.04]], [[0.03, 0.88], [0.56, 0.88]]]],
    e: [0.95, [arco(0.42, 0.45, 0.36, 0.43, 0, 310, 9), [[0.06, 0.45], [0.78, 0.45]]]],
    l: [0.35, [[[0.12, 1.4], [0.12, 0]]]],
    r: [0.62, [[[0.12, 0.9], [0.12, 0]], [[0.12, 0.6], [0.3, 0.84], [0.55, 0.86]]]],
    g: [1.0, [bola(), [[0.8, 0.9], [0.8, -0.2], [0.6, -0.4], [0.15, -0.38]]]],
    u: [0.95, [[[0.1, 0.9], [0.1, 0.25], [0.3, 0.04], [0.55, 0.06], [0.78, 0.3]], [[0.78, 0.9], [0.78, 0]]]],
    i: [0.35, [[[0.12, 0.9], [0.12, 0]], [[0.1, 1.1], [0.26, 1.36]]]]
  };
  const texto = (map, str, a0, y0, ancho, alto, w, col) => {
    let total = 0;
    for (const ch of str) total += G[ch][0];
    const kx = ancho / total, ky = alto / 1.4;
    let c = 0;
    for (const ch of str) {
      for (const linea of G[ch][1])
        trazo(map, linea.map(q => [a0 + (c + q[0]) * kx + q[1] * ky * 0.16, y0 + q[1] * ky]), w, col);
      c += G[ch][0];
    }
  };
  const mapF = (a, y) => P(a, -0.815, y);
  const mapD = (a, y) => [35.585, y, a];
  const hoja = (map, cx, cy, k) => {
    const giro = (pts) => pts.map(q => [cx + (q[0] + q[1] * 0.45) * k, cy + q[1] * k]);
    trazo(map, giro(arco(0, 0, 0.95, 0.85, -60, 235, 14)), 0.13 * k, 0xb9c9b4);
    trazo(map, giro(arco(0.1, 0.1, 0.5, 0.55, 20, 250, 9)), 0.2 * k, 0x8fa88b);
    trazo(map, giro([[-0.85, -0.75], [-0.3, -0.35], [0.1, 0.1], [0.35, 0.6]]), 0.12 * k, 0xe3eadf);
  };

  // Right facade: main sign
  hoja(mapD, 18.7, 7.05, 0.95);
  texto(mapD, 'Locatel', 20.0, 6.45, 5.0, 1.4, 0.24, LETRA);
  aviso('der', 21, 25.2, 5.8, 6.22, 35.58, 'Todo en Salud y Bienestar', { fondo: VERDE, tinta: LETRA });

  // Main facade: sign, pharmacy lettering and round image
  hoja(mapF, 14.2, 7.05, 0.85);
  texto(mapF, 'Locatel', 15.6, 6.4, 6.6, 1.45, 0.25, LETRA);
  texto(mapF, 'Drogueria', 25.4, 6.45, 6.4, 1.3, 0.2, LETRA);
  for (let i = 0; i < 6; i++) {
    const h = i * 0.35 - 1.05, m = h + 0.175;
    const r = Math.sqrt(1.1 - m * m);
    plano(34.2 - r, 34.2 + r, 7 + h, 7.35 + h, -0.815, 'liso', i % 2 ? 0xb9cdb9 : 0xd3ddd0);
  }

  // Band panel joints
  for (let s = 5; s < 38; s += 4.7) plano(s, s + 0.03, 5.6, 8.4, -0.828, 'liso', VERDE2);
  for (const z of [17.2, 26]) pano('der', z, z + 0.03, 5.6, 8.4, 35.572, 'liso', VERDE2);

  // ---------- LEFT SIDE ----------
  const izq = (z, y, d) => [0.13 + 0.04214 * (z - 1.66) - d, y, z];
  const qi = (z0, z1, y0, y1, d, mat, col) =>
    cuad(izq(z0, y0, d), izq(z1, y0, d), izq(z1, y1, d), izq(z0, y1, d), mat, col);
  // Vertical louvre near the front corner
  qi(2.5, 3.8, 1.2, 5.6, 0.012, 'metal', 0x6d747b);
  for (let k = 0; k < 22; k++) {
    const y = 1.24 + k * 0.198;
    cuad(izq(2.5, y, 0.045), izq(3.8, y, 0.045), izq(3.8, y + 0.13, 0.012), izq(2.5, y + 0.13, 0.012), 'metal', 0xa8adb2);
  }
  for (let z = 6; z < 26; z += 4) qi(z, z + 0.03, 0, 5.6, 0.012, 'liso', JUNTA);
  qi(1.7, 26, 2.8, 2.83, 0.012, 'liso', JUNTA);

  // ---------- BACK ----------
  for (let x = 5; x < 35; x += 5) pano('fondo', x, x + 0.03, 0, 5.6, 26.112, 'liso', JUNTA);
  pano('fondo', 1.2, 35.1, 2.8, 2.83, 26.112, 'liso', JUNTA);

  // ---------- ROOF ----------
  for (let i = 0; i < 4; i++) {
    const x = 7 + i * 6.5;
    caja(x, x + 3, 7.85, 8.2, 18, 19.4, 'metal', 0xb9bdbf);
    techo(x + 0.1, x + 2.9, 18.1, 19.3, 8.215, 'vidrio', 0x8fa3ad);
  }
  caja(28, 30, 7.85, 8.38, 21.5, 23, 'metal', 0xa9adb0);
  caja(24.5, 26, 7.85, 8.35, 21.5, 23, 'metal', 0xa9adb0);

  // Floodlights on arms above the parapet
  for (const s of [8, 17, 26, 35.5]) {
    ob(s, s + 0.06, 8.3, 8.74, -1.1, -1.04, 'metal', 0x9a9d9f);
    ob(s, s + 0.06, 8.68, 8.74, -1.1, -0.2, 'metal', 0x9a9d9f);
    ob(s - 0.2, s + 0.26, 8.64, 8.79, -0.4, -0.08, 'metal', 0xc3c5c6);
  }
  for (const z of [18, 23]) {
    caja(35.36, 35.42, 8.3, 8.74, z, z + 0.06, 'metal', 0x9a9d9f);
    caja(35.36, 35.62, 8.64, 8.78, z - 0.2, z + 0.26, 'metal', 0xc3c5c6);
  }
}
