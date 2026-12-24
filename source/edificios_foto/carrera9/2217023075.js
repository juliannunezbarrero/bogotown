export const medidas = { ancho: 11.7, fondo: 17.1, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d8d2, LADR = 0xa9674a, BEIGE = 0xb9ab94, CEM = 0x98938a;
  const OSC = 0x24262a, TEJA = 0x85827b, VID = 0x35434d;
  const K = 0.3505, NX = 0.3307, NZ = 0.9437;

  // four-point prism, one top height per corner
  const prisma = (p, y0, t, mat, col, colTop) => {
    const h = Array.isArray(t) ? t : [t, t, t, t];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad([p[i][0], y0, p[i][1]], [p[j][0], y0, p[j][1]],
           [p[j][0], h[j], p[j][1]], [p[i][0], h[i], p[i][1]], mat, col);
    }
    cuad([p[0][0], h[0], p[0][1]], [p[1][0], h[1], p[1][1]],
         [p[2][0], h[2], p[2][1]], [p[3][0], h[3], p[3][1]], 'concreto', colTop);
  };
  // point on the oblique street facade; d = outward distance
  const zf = x => 0.04 + K * x;
  const P = (x, y, d) => [x + d * NX, y, zf(x) - d * NZ];
  const F = (x0, x1, y0, y1, d, mat, col) =>
    cuad(P(x0, y0, d), P(x1, y0, d), P(x1, y1, d), P(x0, y1, d), mat, col);
  const bloque = (x0, x1, y0, y1, d0, d1, mat, col) => {
    const q = [P(x0, 0, d1), P(x1, 0, d1), P(x1, 0, d0), P(x0, 0, d0)].map(v => [v[0], v[2]]);
    prisma(q, y0, y1, mat, col, col);
    cuad(P(x0, y0, d0), P(x1, y0, d0), P(x1, y0, d1), P(x0, y0, d1), mat, col);
  };
  const vent = (x0, x1, y0, y1, n, marco, rejas) => {
    bloque(x0 - 0.07, x1 + 0.07, y0 - 0.07, y1 + 0.07, 0, 0.05, 'metal', marco);
    F(x0, x1, y0, y1, 0.065, 'vidrio', VID);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      F(x - 0.025, x + 0.025, y0, y1, 0.08, 'metal', marco);
    }
    if (rejas) {
      const m = Math.round((x1 - x0) / 0.15);
      for (let i = 0; i <= m; i++) {
        const x = x0 + (x1 - x0) * i / m;
        F(x - 0.012, x + 0.012, y0 - 0.05, y1 + 0.05, 0.11, 'metal', rejas);
      }
      for (let j = 0; j < 3; j++) {
        const y = y0 + (y1 - y0) * j / 2;
        bloque(x0 - 0.05, x1 + 0.05, y - 0.015, y + 0.015, 0.04, 0.115, 'metal', rejas);
      }
    }
  };

  // ---------- main volumes ----------
  prisma([[0, zf(0)], [3.9, zf(3.9)], [3.6, 11], [0, 11]], 0, 5.2, 'liso', BLANCO, CEM);
  prisma([[6.4, zf(6.4)], [11.4, zf(11.4)], [11.2, 11], [6.1, 11]], 0, 5.2, 'liso', BEIGE, CEM);
  F(6.4, 11.4, 0, 5.2, 0.01, 'liso', BLANCO);
  prisma([[3.9, zf(3.9)], [6.4, zf(6.4)], [6.4, zf(6.4) + 0.2], [3.9, zf(3.9) + 0.2]], 0, 5.2, 'liso', BLANCO, CEM);
  prisma([[0, 11], [11.2, 11], [11.0, 16.8], [0, 17.08]], 0, [4.95, 4.95, 4.3, 4.3], 'ladrillo', LADR, TEJA);
  // lower wall facing the plaza, with its ledge
  prisma([[11.2, zf(11.2)], [11.62, zf(11.62)], [11.24, 16.78], [10.9, 16.78]], 0, 2.7, 'liso', 0xcfc8b8, 0xa06a50);

  // ---------- street facade, left section ----------
  bloque(0.02, 3.88, 0, 0.35, 0, 0.03, 'concreto', 0x8b8880);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 5; j++) {
    const c = [0xb8ab92, 0x77736b, 0xd0c8b5, 0x5f5e5b][(i * 3 + j * 2 + (j >> 1)) % 4];
    F(0.05 + i * 0.4, 0.43 + i * 0.4, 0.05 + j * 0.45, 0.48 + j * 0.45, 0.045, 'liso', c);
  }
  bloque(1.0, 1.85, 0, 2.3, 0, 0.04, 'metal', 0x55504a);
  F(1.07, 1.78, 0, 2.23, 0.055, 'liso', OSC);
  bloque(2.2, 3.3, 0, 2.35, 0, 0.04, 'metal', 0xc9c8c2);
  F(2.27, 3.23, 0.04, 2.28, 0.055, 'metal', 0x1f2124);
  for (let i = 0; i < 5; i++) {
    const x = 2.36 + i * 0.19;
    F(x, x + 0.025, 0.1, 2.2, 0.07, 'metal', 0xb9b9b5);
  }
  for (let j = 0; j < 4; j++) F(2.3, 3.2, 0.3 + j * 0.55, 0.33 + j * 0.55, 0.075, 'metal', 0xb9b9b5);
  bloque(2.45, 3.6, 2.5, 3.0, 0, 0.05, 'liso', 0xeae6de);
  for (let j = 0; j < 3; j++) F(2.55, 3.45 - j * 0.12, 2.58 + j * 0.13, 2.64 + j * 0.13, 0.065, 'liso', 0xb33a35);
  vent(1.0, 2.6, 3.35, 4.55, 3, 0x33312f, 0x24262a);
  // small canopy over the workshop
  cuad(P(0.05, 2.95, 0), P(2.35, 2.95, 0), P(2.35, 2.68, 0.85), P(0.05, 2.68, 0.85), 'metal', 0x8f8d86);
  for (let i = 0; i < 12; i++) {
    const x = 0.1 + i * 0.19;
    cuad(P(x, 2.965, 0), P(x + 0.07, 2.965, 0), P(x + 0.07, 2.695, 0.85), P(x, 2.695, 0.85), 'metal', 0x6d6b66);
  }

  // ---------- street facade, right section ----------
  F(3.87, 3.93, 0, 5.1, 0.02, 'liso', 0xa9a8a2);
  bloque(3.95, 11.3, 0, 0.3, 0, 0.03, 'concreto', 0x85827b);
  bloque(4.25, 5.2, 0, 2.3, 0, 0.045, 'metal', 0x4a3230);
  F(4.33, 5.12, 0, 2.22, 0.06, 'liso', 0x241c1c);
  bloque(5.5, 8.7, 0, 2.4, 0, 0.045, 'metal', 0x8d8c88);
  F(5.58, 8.62, 0.03, 2.33, 0.06, 'metal', 0xdcdbd6);
  for (let j = 1; j < 15; j++) F(5.58, 8.62, j * 0.153, j * 0.153 + 0.025, 0.07, 'metal', 0xaeada8);
  for (let i = 1; i < 3; i++) F(5.55 + i * 1.03, 5.63 + i * 1.03, 0, 2.35, 0.08, 'metal', 0x3a3a3a);
  bloque(9.2, 10.5, 0, 2.35, 0, 0.045, 'metal', 0x34302f);
  F(9.28, 10.42, 0, 1.75, 0.06, 'liso', 0x1d1e20);
  F(9.28, 10.42, 1.8, 2.28, 0.06, 'vidrio', VID);
  F(9.82, 9.88, 0, 2.3, 0.075, 'metal', 0x4c4a48);
  // yellow sign
  bloque(4.15, 7.2, 2.5, 2.88, 0, 0.09, 'liso', 0xc9ab45);
  F(4.4, 6.9, 2.63, 2.75, 0.1, 'liso', 0x5b4425);
  // upper windows
  vent(4.35, 6.05, 3.35, 4.75, 4, 0xf0efea, 0x2b2c2e);
  vent(8.0, 9.9, 3.0, 3.65, 3, 0xe4e3de, 0x3a3b3d);
  vent(8.5, 9.4, 4.25, 4.8, 2, 0xe4e3de, null);
  // blue awning
  cuad(P(7.7, 4.12, 0), P(10.2, 4.12, 0), P(10.2, 3.75, 0.7), P(7.7, 3.75, 0.7), 'liso', 0x2c3d6e);
  F(7.7, 10.2, 3.57, 3.75, 0.7, 'liso', 0x22305a);
  for (let i = 0; i < 5; i++) F(8.0 + i * 0.4, 8.25 + i * 0.4, 3.62, 3.7, 0.71, 'liso', 0xd8c96a);
  cuad(P(7.7, 4.12, 0), P(7.7, 3.75, 0.7), P(7.7, 3.57, 0.7), P(7.7, 3.57, 0), 'liso', 0x26355f);
  cuad(P(10.2, 4.12, 0), P(10.2, 3.75, 0.7), P(10.2, 3.57, 0.7), P(10.2, 3.57, 0), 'liso', 0x26355f);
  // corrugated eave along the facade
  cuad(P(0.12, 5.27, -0.2), P(11.4, 5.27, -0.2), P(11.4, 5.03, 0.4), P(0.12, 5.03, 0.4), 'metal', 0x9b9890);
  F(0.12, 11.4, 4.97, 5.03, 0.4, 'metal', 0x5f5d58);
  for (let i = 0; i < 46; i++) {
    const x = 0.16 + i * 0.245;
    cuad(P(x, 5.285, -0.2), P(x + 0.09, 5.285, -0.2), P(x + 0.09, 5.045, 0.4), P(x, 5.045, 0.4), 'metal', 0x73716b);
  }

  // ---------- brick terrace walls ----------
  const muro = (a, b, c, d) => prisma([a, b, c, d], 5.15, 6.6, 'ladrillo', LADR, 0x8f8a80);
  prisma([[0.1, zf(0.1) + 0.03], [11.1, zf(11.1) + 0.03], [11.1, zf(11.1) + 0.24], [0.1, zf(0.1) + 0.24]],
    5.15, 6.6, 'ladrillo', LADR, 0x8f8a80);
  muro([0.02, 0.15], [0.2, 0.2], [0.2, 11], [0.02, 11]);
  muro([3.68, 1.45], [3.86, 1.5], [3.58, 11], [3.4, 11]);
  muro([6.4, 2.4], [6.58, 2.45], [6.3, 11], [6.12, 11]);
  muro([10.95, 4.0], [11.15, 4.05], [11.05, 11], [10.85, 11]);
  muro([0.02, 10.82], [3.58, 10.82], [3.58, 11], [0.02, 11]);
  muro([6.12, 10.82], [11.05, 10.82], [11.05, 11], [6.12, 11]);
  for (const x of [0.12, 3.7, 6.5, 10.85]) bloque(x, x + 0.24, 5.15, 6.65, -0.3, 0, 'concreto', CEM);
  for (const z of [6.4, 8.6]) caja(10.85, 11.16, 5.15, 6.63, z, z + 0.24, 'concreto', CEM);

  // ---------- rooftop rooms ----------
  caja(0.2, 3.45, 5.15, 7.4, 6.6, 10.85, 'liso', 0xcfcdc6);
  ventana('frente', 0.8, 2.6, 6.2, 7.05, 6.6, { vidrio: VID, marco: 0x2f3032, nx: 6, ny: 2 });
  inclinado(0.02, 3.75, 7.42, 6.1, 7.75, 11.1, 'metal', 0x77766f);
  inclinado(0.02, 3.75, 7.36, 6.1, 7.69, 11.1, 'metal', 0x4e4d49);
  cuad([0.2, 7.4, 6.6], [0.2, 7.4, 10.85], [0.2, 7.7, 10.85], [0.2, 7.42, 6.6], 'liso', 0xcfcdc6);
  cuad([3.45, 7.4, 6.6], [3.45, 7.4, 10.85], [3.45, 7.7, 10.85], [3.45, 7.42, 6.6], 'liso', 0xcfcdc6);
  pano('fondo', 0.2, 3.45, 7.4, 7.7, 10.85, 'liso', 0xcfcdc6);

  caja(6.6, 10.8, 5.15, 7.45, 6.2, 10.8, 'liso', 0xcfcdc6);
  caja(6.6, 10.84, 5.15, 7.45, 9.7, 10.84, 'ladrillo', LADR);
  ventana('frente', 7.3, 8.9, 6.1, 7.0, 6.2, { vidrio: VID, marco: 0x3a3a3a, nx: 3 });
  caja(9.5, 10.3, 5.2, 7.15, 6.14, 6.24, 'metal', 0x5a5550);
  ventana('der', 8.7, 9.4, 6.65, 7.2, 10.8, { vidrio: VID, marco: 0x3a3a3a });
  inclinado(6.35, 11.15, 7.82, 5.75, 7.5, 11.05, 'metal', 0x77766f);
  inclinado(6.35, 11.15, 7.75, 5.75, 7.43, 11.05, 'metal', 0x4e4d49);
  pano('frente', 6.6, 10.8, 7.45, 7.78, 6.2, 'liso', 0xcfcdc6);
  cuad([10.8, 7.45, 6.2], [10.8, 7.45, 10.8], [10.8, 7.5, 10.8], [10.8, 7.77, 6.2], 'liso', 0xcfcdc6);
  cuad([6.6, 7.45, 6.2], [6.6, 7.45, 10.8], [6.6, 7.5, 10.8], [6.6, 7.77, 6.2], 'liso', 0xcfcdc6);

  // ---------- rear corrugated roof ----------
  cuad([0.02, 5.02, 11], [11.42, 5.02, 11], [11.22, 4.38, 16.78], [0.02, 4.38, 17.07], 'metal', TEJA);
  cuad([11.42, 5.02, 11], [11.22, 4.38, 16.78], [11.22, 4.3, 16.78], [11.42, 4.94, 11], 'metal', 0x55534e);
  for (let i = 0; i < 28; i++) {
    const x = 0.15 + i * 0.4;
    cuad([x, 5.035, 11], [x + 0.12, 5.035, 11], [x + 0.12, 4.42, 16.76], [x, 4.42, 16.76], 'metal', i % 5 === 2 ? 0x9a6e55 : 0x6c6a64);
  }

  // ---------- plaza side: upper floor ----------
  const xs = z => 11.4 - (z - 4.036) * 0.0288;
  const xb = z => 11.62 - (z - 4.11) * 0.03;
  const S = (z0, z1, y0, y1, d, mat, col, bajo) => {
    const f = bajo ? xb : xs;
    cuad([f(z0) + d, y0, z0], [f(z1) + d, y0, z1], [f(z1) + d, y1, z1], [f(z0) + d, y1, z0], mat, col);
  };
  S(9.3, 11, 2.7, 5.2, 0.015, 'ladrillo', LADR, false);
  for (const z of [4.1, 9.15, 11.0, 13.6]) S(z, z + 0.22, 2.7, z > 13 ? 4.6 : 4.9, 0.05, 'concreto', CEM, false);
  S(4.1, 11, 5.0, 5.2, 0.06, 'concreto', 0x8c877d, false);
  // barred window at the rear of the brick floor
  S(14.45, 15.85, 3.05, 4.2, 0.07, 'metal', 0x4b4038, false);
  S(14.53, 15.77, 3.13, 4.12, 0.085, 'vidrio', VID, false);
  for (let i = 0; i < 9; i++) S(14.58 + i * 0.14, 14.605 + i * 0.14, 3.1, 4.15, 0.1, 'metal', 0x27282a, false);
  S(11.7, 12.7, 3.3, 4.2, 0.07, 'metal', 0x4b4038, false);
  S(11.78, 12.62, 3.38, 4.12, 0.085, 'vidrio', VID, false);
  S(12.18, 12.22, 3.38, 4.12, 0.1, 'metal', 0x4b4038, false);
  // clay ledge pieces on top of the lower wall
  for (let i = 0; i < 24; i++) {
    const z = 4.25 + i * 0.52;
    S(z, z + 0.44, 2.6, 2.72, 0.03, 'ladrillo', i % 3 ? 0x9b5f48 : 0x7e6a5c, true);
  }

  // ---------- graffiti ----------
  const mancha = (z, y, rz, ry, d, col, bajo) => {
    const f = bajo ? xb : xs, v = [];
    for (let i = 0; i < 8; i++) {
      const a = Math.PI * (i / 4 + 0.125);
      const w = z + Math.cos(a) * rz;
      v.push([f(w) + d, y + Math.sin(a) * ry, w]);
    }
    cuad(v[0], v[1], v[2], v[3], 'liso', col);
    cuad(v[0], v[3], v[4], v[7], 'liso', col);
    cuad(v[4], v[5], v[6], v[7], 'liso', col);
  };
  const trazo = (z0, y0, z1, y1, g, d, col, bajo) => {
    const f = bajo ? xb : xs;
    const l = Math.sqrt((z1 - z0) * (z1 - z0) + (y1 - y0) * (y1 - y0));
    const a = -(y1 - y0) / l * g / 2, b = (z1 - z0) / l * g / 2;
    cuad([f(z0 + a) + d, y0 + b, z0 + a], [f(z1 + a) + d, y1 + b, z1 + a],
         [f(z1 - a) + d, y1 - b, z1 - a], [f(z0 - a) + d, y0 - b, z0 - a], 'liso', col);
  };
  // bubble lettering, letters A R T O
  const letras = (z, y, w, h, bajo, relleno) => {
    const N = 0x25262a;
    for (let i = 0; i < 4; i++) mancha(z + (i + 0.5) * w, y, w * 0.58, h * 0.56, 0.02, N, bajo);
    for (let i = 0; i < 4; i++) {
      const c = z + (i + 0.5) * w;
      mancha(c, y, w * 0.49, h * 0.48, 0.032, relleno, bajo);
      const t = (a, b, e, g) => trazo(c + a * w, y + b * h, c + e * w, y + g * h, 0.075, 0.045, N, bajo);
      if (i === 0) { t(-0.25, -0.3, 0, 0.3); t(0, 0.3, 0.25, -0.3); t(-0.14, -0.05, 0.14, -0.05); }
      if (i === 1) { t(-0.2, -0.3, -0.2, 0.3); t(-0.2, 0.3, 0.2, 0.2); t(0.2, 0.2, -0.2, 0); t(-0.2, 0, 0.24, -0.3); }
      if (i === 2) { t(-0.27, 0.25, 0.27, 0.25); t(0, 0.25, 0, -0.32); }
      if (i === 3) mancha(c, y, w * 0.16, h * 0.2, 0.045, N, bajo);
    }
  };
  S(4.4, 9.1, 2.8, 4.7, 0.01, 'liso', 0xaaa08f, false);
  letras(4.6, 3.75, 1.02, 1.45, false, 0xc9c8c3);
  // murals along the lower wall
  S(4.2, 8.4, 0.25, 2.5, 0.01, 'liso', 0xd9d5cb, true);
  S(8.4, 12.9, 0.25, 2.5, 0.01, 'liso', 0xc4a58e, true);
  S(12.9, 16.7, 0.25, 2.5, 0.01, 'liso', 0xc9b98f, true);
  S(4.15, 16.72, 0, 0.25, 0.015, 'concreto', 0x8a857b, true);
  for (let i = 0; i < 8; i++) {
    const z = 4.75 + i * 0.45, y = 1.1 + (i * 5 % 4) * 0.27;
    mancha(z, y, 0.36, 0.45, 0.02 + i * 0.002, i % 2 ? 0x7fa3b3 : 0xb98a72, true);
    mancha(z, y, 0.26, 0.34, 0.04 + i * 0.002, 0xdedbd2, true);
    trazo(z - 0.25, y - 0.4, z + 0.25, y + 0.45, 0.06, 0.06, 0x526f7c, true);
  }
  letras(8.65, 1.4, 1.02, 1.65, true, 0xd4d2cc);
  for (let i = 0; i < 8; i++) {
    const z = 13.3 + i * 0.42, y = 1.05 + (i * 3 % 4) * 0.25;
    mancha(z, y, 0.32, 0.48, 0.02 + i * 0.002, [0x8a4038, 0x3f6f86, 0xc79a45, 0x4c4a50][i % 4], true);
    trazo(z - 0.2, y + 0.4, z + 0.2, y - 0.35, 0.06, 0.045, 0xe2ddd0, true);
  }

  // ---------- hidden sides: patio openings, back wall ----------
  ventana('frente', 4.1, 5.6, 3.2, 4.3, 11, { vidrio: VID, marco: 0x6a6560, nx: 3 });
  ventana('frente', 5.0, 5.8, 1.1, 2.1, 11, { vidrio: VID, marco: 0x6a6560 });
  caja(3.95, 4.75, 0, 2.1, 10.95, 11.02, 'metal', 0x5b4a40);
  for (const x of [0.02, 3.7, 7.4, 10.75]) {
    const z = 17.08 - x * 0.02545;
    caja(x, x + 0.22, 0, 4.28, z - 0.2, z + 0.012, 'concreto', CEM);
  }
}
