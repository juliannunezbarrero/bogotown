export const medidas = { ancho: 10.9, fondo: 13.9, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd8ccb2, CREMA2 = 0xcabd9f, BLANCO = 0xe4e4e0, VID = 0x38424a;
  const TEJAS = [0xa9684a, 0x96583e, 0xb67a58, 0x87503a, 0xa06046];
  const BASE = 0x6e4130, MADERA = 0x5a3c2a, ZOCALO = 0xb9ad94;

  // ---------- helpers ----------
  // clay tile ribs over a sloped plane; map(a,t) -> point, tmax(a) -> slope limit
  const falda = (map, a0, a1, tmax, paso, filas) => {
    const n = Math.round((a1 - a0) / paso), w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const a = a0 + i * w, b = a + w, m = (a + b) / 2;
      const tm = Math.min(1, tmax(m));
      if (tm < 0.05) continue;
      const k = Math.max(1, Math.ceil(filas * tm - 0.01));
      for (let j = 0; j < k; j++) {
        const t0 = tm * j / k, t1 = tm * (j + 1) / k;
        const up = (p, h) => [p[0], p[1] + h, p[2]];
        const col = TEJAS[(i * 7 + j * 3 + ((i * i) % 11)) % 5];
        const A = up(map(a, t0), 0.035), B = up(map(a, t1), 0.01);
        const C = up(map(m, t1), 0.075), D = up(map(m, t0), 0.115);
        const E = up(map(b, t0), 0.035), F = up(map(b, t1), 0.01);
        cuad(A, B, C, D, 'liso', col);
        cuad(D, C, F, E, 'liso', col);
      }
    }
  };
  // ridge or hip cap
  const caballete = (p, q, w) => {
    const dx = q[0] - p[0], dz = q[2] - p[2], l = Math.sqrt(dx * dx + dz * dz);
    const nx = -dz / l * w, nz = dx / l * w;
    for (const s of [1, -1]) {
      cuad([p[0], p[1] + 0.15, p[2]], [q[0], q[1] + 0.15, q[2]],
        [q[0] + s * nx, q[1] + 0.02, q[2] + s * nz],
        [p[0] + s * nx, p[1] + 0.02, p[2] + s * nz], 'liso', 0x9a5c42);
    }
  };
  // white security grille with staggered crossbars
  const reja = (cara, a0, a1, y0, y1, p) => {
    const n = Math.round((a1 - a0) / 0.18), w = (a1 - a0) / n;
    for (let i = 1; i < n; i++) pano(cara, a0 + i * w - 0.014, a0 + i * w + 0.014, y0, y1, p, 'liso', BLANCO);
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < 3; j++) {
        const y = y0 + (y1 - y0) * (j + (i % 2 ? 0.7 : 0.25)) / 3;
        pano(cara, a0 + i * w, a0 + (i + 1) * w, y - 0.014, y + 0.014, p, 'liso', BLANCO);
      }
    }
  };
  // diamond lattice clipped to a front pane
  const rombos = (a0, a1, y0, y1, z) => {
    const w = a1 - a0, h = y1 - y0, s = 0.24, g = 0.011;
    for (let c = s / 2; c < w + h; c += s) {
      const u0 = Math.max(0, c - h), u1 = Math.min(w, c);
      if (u1 - u0 < 0.03) continue;
      const v0 = c - u0, v1 = c - u1;
      cuad([a0 + u0, y0 + v0 - g, z], [a0 + u1, y0 + v1 - g, z],
        [a0 + u1, y0 + v1 + g, z], [a0 + u0, y0 + v0 + g, z], 'liso', BLANCO);
      cuad([a1 - u0, y0 + v0 - g, z], [a1 - u1, y0 + v1 - g, z],
        [a1 - u1, y0 + v1 + g, z], [a1 - u0, y0 + v0 + g, z], 'liso', BLANCO);
    }
  };

  // ---------- ground floor ----------
  caja(0, 10.6, 0, 3.1, 0.2, 13.7, 'liso', CREMA);
  // front wall layer, leaving recessed openings
  caja(0, 0.3, 0, 3.1, 0, 0.2, 'liso', CREMA);
  caja(2.65, 2.9, 0, 3.1, 0, 0.2, 'liso', CREMA);
  caja(5.25, 6.8, 0, 3.1, 0, 0.2, 'liso', CREMA);
  caja(9.6, 10.6, 0, 3.1, 0, 0.2, 'liso', CREMA);
  caja(0.3, 2.65, 2.66, 3.1, 0, 0.2, 'liso', CREMA);
  caja(2.9, 5.25, 2.66, 3.1, 0, 0.2, 'liso', CREMA);
  caja(6.8, 9.6, 2.63, 3.1, 0, 0.2, 'liso', CREMA);
  caja(0.3, 2.65, 0, 0.22, 0, 0.2, 'concreto', ZOCALO);
  caja(2.9, 5.25, 0, 0.12, 0, 0.2, 'concreto', ZOCALO);
  caja(6.8, 9.6, 0, 0.55, 0, 0.2, 'liso', CREMA);
  // base course
  caja(5.25, 10.63, 0, 0.1, -0.03, 0, 'concreto', ZOCALO);
  caja(10.6, 10.63, 0, 0.1, 0, 13.7, 'concreto', ZOCALO);

  // left garage opening
  ventana('frente', 0.3, 2.65, 0.22, 2.66, 0.2, {vidrio: 0x2b3032, marco: BLANCO, grosor: 0.06});
  reja('frente', 0.36, 2.59, 0.28, 2.6, 0.12);
  // glazed double entrance door
  ventana('frente', 2.9, 5.25, 0.12, 2.66, 0.2, {vidrio: VID, marco: 0xc9cccb, grosor: 0.07, nx: 2});
  pano('frente', 2.98, 3.13, 0.2, 2.58, 0.125, 'liso', 0x2f5c9c);
  reja('frente', 2.97, 5.18, 0.19, 2.59, 0.12);
  caja(3.98, 4.24, 1.33, 1.5, 0.07, 0.2, 'metal', 0xd5d5d0);
  caja(4.05, 4.1, 0.12, 2.66, 0.1, 0.2, 'metal', 0xc9cccb);
  // large shop window
  ventana('frente', 6.8, 9.6, 0.55, 2.63, 0.2, {vidrio: 0x46525a, marco: BLANCO, grosor: 0.07});
  reja('frente', 6.87, 9.53, 0.62, 2.56, 0.12);
  caja(6.75, 9.65, 0.5, 0.55, -0.04, 0.1, 'liso', BLANCO);

  // meter cabinet
  caja(5.4, 6.45, 1.65, 2.7, -0.07, 0, 'metal', 0xdadad6);
  rejilla(5.45, 6.4, 1.7, 2.65, 4, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, -0.075, 'liso', (i + j) % 2 ? 0xc6c8c5 : 0xeeeeea);
    pano('frente', a0 + 0.05, a1 - 0.05, y0 + 0.09, y1 - 0.06, -0.08, 'liso', (i * 3 + j) % 4 === 0 ? 0xb8bab6 : 0x3d4243);
  }, {margenX: 0.03, margenY: 0.03});

  // pipe above door, number plate
  caja(2.6, 5.55, 2.8, 2.88, -0.1, 0, 'liso', 0xe0d8c6);
  caja(4.0, 4.26, 2.68, 2.77, -0.03, 0, 'liso', 0x26231f);

  // rental signs, ground floor
  aviso('frente', 0.85, 1.63, 1.75, 2.38, 0.1, 'SE ARRIENDA', {fondo: 0xe8e6e0, tinta: 0xb8322e});
  aviso('frente', 7.67, 8.49, 1.65, 2.32, 0.1, 'SE ARRIENDA', {fondo: 0xe8e6e0, tinta: 0xb8322e});

  // side street, ground floor
  for (const [a, b] of [[1.5, 5.1], [5.9, 8.3], [9.1, 12.7]]) {
    ventana('der', a, b, 0.55, 2.6, 10.6, {vidrio: VID, marco: BLANCO, grosor: 0.07});
    reja('der', a + 0.07, b - 0.07, 0.62, 2.53, 10.68);
    caja(10.6, 10.68, 0.49, 0.55, a - 0.05, b + 0.05, 'liso', BLANCO);
  }

  // ---------- lower tiled skirt roof ----------
  caja(0, 10.9, 2.98, 3.1, -0.35, 0, 'liso', 0xd3d1ca);
  caja(10.6, 10.9, 2.98, 3.1, 0, 13.7, 'liso', 0xd3d1ca);
  cuad([0, 3.1, -0.35], [10.9, 3.1, -0.35], [8.4, 3.9, 1.2], [0, 3.9, 1.2], 'liso', BASE);
  cuad([10.9, 3.1, -0.35], [10.9, 3.1, 13.7], [8.4, 3.9, 13.7], [8.4, 3.9, 1.2], 'liso', BASE);
  cuad([0, 3.1, -0.35], [0, 3.1, 1.2], [0, 3.9, 1.2], [0, 3.5, 0.425], 'liso', CREMA2);
  cuad([10.9, 3.1, 13.7], [8.4, 3.1, 13.7], [8.4, 3.9, 13.7], [9.65, 3.5, 13.7], 'liso', CREMA2);
  falda((x, t) => [x, 3.1 + 0.8 * t, -0.35 + 1.55 * t], 0, 10.9,
    x => x <= 8.4 ? 1 : (10.9 - x) / 2.5, 0.24, 3);
  falda((z, t) => [10.9 - 2.5 * t, 3.1 + 0.8 * t, z], -0.35, 13.7,
    z => z >= 1.2 ? 1 : (z + 0.35) / 1.55, 0.26, 3);
  caballete([10.8, 3.13, -0.29], [8.4, 3.9, 1.2], 0.12);

  // ---------- upper floor ----------
  caja(0, 8.4, 3.1, 5.5, 1.2, 13.6, 'liso', CREMA);
  caja(2.92, 3.1, 3.85, 5.48, 1.1, 1.2, 'liso', CREMA2);
  caja(0, 0.16, 3.85, 5.48, 1.1, 1.2, 'liso', CREMA2);

  const Y0 = 4.0, Y1 = 5.1;
  const ancha = (a, b) => {
    ventana('frente', a, b, Y0, Y1, 1.2, {vidrio: 0x2f373c, marco: BLANCO, grosor: 0.05});
    rombos(a + 0.05, b - 0.05, Y0 + 0.05, Y1 - 0.05, 1.12);
  };
  const angosta = (a, b) =>
    ventana('frente', a, b, Y0, Y1, 1.2, {vidrio: 0x2f373c, marco: BLANCO, grosor: 0.05, nx: 2, ny: 5});
  angosta(0.46, 0.88);
  ancha(0.88, 2.4);
  angosta(2.4, 2.77);
  ancha(3.23, 4.04);
  angosta(4.04, 4.41);
  ancha(4.41, 5.17);
  angosta(5.17, 5.55);
  ancha(5.55, 6.48);
  angosta(6.48, 6.82);
  ancha(6.82, 8.1);
  caja(0.4, 2.83, 3.93, 4.0, 1.1, 1.2, 'liso', BLANCO);
  caja(3.17, 8.16, 3.93, 4.0, 1.1, 1.2, 'liso', BLANCO);

  aviso('frente', 1.3, 1.95, 4.38, 4.84, 1.1, 'SE ARRIENDA', {fondo: 0xe8e6e0, tinta: 0xb8322e});
  aviso('frente', 5.58, 6.46, 4.58, 5.06, 1.1, 'ARRIENDO', {fondo: 0xc23a34, tinta: 0xf4f0ea});
  aviso('frente', 5.58, 6.46, 4.06, 4.58, 1.1, 'ARRIENDO', {fondo: 0xf0eee8, tinta: 0x1c1c1c});
  aviso('frente', 7.26, 7.94, 4.42, 4.92, 1.1, 'SE ARRIENDA', {fondo: 0xe8e6e0, tinta: 0xb8322e});
  caja(1.9, 2.22, 3.85, 4.08, 1.02, 1.12, 'liso', 0xd9a520);
  caja(8.02, 8.36, 3.85, 4.08, 1.02, 1.2, 'liso', 0xd9a520);

  // side and back windows
  for (const [a, b] of [[2.0, 3.5], [4.8, 6.4], [7.7, 9.3], [10.6, 12.2]]) {
    ventana('der', a, b, 4.1, 5.1, 8.4, {vidrio: VID, marco: BLANCO, nx: 3});
    caja(8.4, 8.48, 4.03, 4.1, a - 0.05, b + 0.05, 'liso', BLANCO);
  }
  for (const [a, b] of [[1.0, 2.6], [5.4, 7.0]])
    ventana('fondo', a, b, 4.1, 5.1, 13.6, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 1.0, 2.6, 1.0, 2.2, 13.7, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 5.4, 7.6, 1.0, 2.2, 13.7, {vidrio: VID, marco: BLANCO, nx: 3});
  caja(3.6, 4.5, 0, 2.1, 13.7, 13.74, 'metal', 0x8d8f8c);

  // ---------- main hipped roof ----------
  const E = 5.55, R = 6.95, XR = 4.4, X1 = 8.8, Z0 = 0.75, Z1 = 13.9, ZA = 4.9, ZB = 10;
  caja(0, X1, 5.48, E, Z0, Z1, 'liso', CREMA2);
  for (let i = 0; i < 14; i++) {
    const x = 0.12 + i * 0.64;
    caja(x, x + 0.09, 5.37, 5.48, 0.8, 1.2, 'liso', MADERA);
  }
  for (let i = 0; i < 19; i++) {
    const z = 1.4 + i * 0.66;
    caja(8.4, 8.75, 5.37, 5.48, z, z + 0.09, 'liso', MADERA);
  }
  cuad([0, E, Z0], [X1, E, Z0], [XR, R, ZA], [XR - 0.01, R, ZA], 'liso', BASE);
  cuad([0, E, Z1], [X1, E, Z1], [XR, R, ZB], [XR - 0.01, R, ZB], 'liso', BASE);
  cuad([X1, E, Z0], [X1, E, Z1], [XR, R, ZB], [XR, R, ZA], 'liso', BASE);
  cuad([0, E, Z0], [0, E, Z1], [XR, R, ZB], [XR, R, ZA], 'liso', BASE);
  const tx = x => x < XR ? x / XR : (X1 - x) / (X1 - XR);
  const tz = z => z < ZA ? (z - Z0) / (ZA - Z0) : z > ZB ? (Z1 - z) / (Z1 - ZB) : 1;
  const H = R - E;
  falda((x, t) => [x, E + H * t, Z0 + (ZA - Z0) * t], 0, X1, tx, 0.26, 5);
  falda((z, t) => [X1 - (X1 - XR) * t, E + H * t, z], Z0, Z1, tz, 0.28, 4);
  falda((z, t) => [XR * t, E + H * t, z], Z0, Z1, tz, 0.3, 1);
  falda((x, t) => [x, E + H * t, Z1 - (Z1 - ZB) * t], 0, X1, tx, 0.3, 1);
  caballete([XR, R, ZA], [XR, R, ZB], 0.15);
  caballete([0.15, E + 0.05, Z0 + 0.14], [XR, R, ZA], 0.13);
  caballete([X1 - 0.15, E + 0.05, Z0 + 0.14], [XR, R, ZA], 0.13);
  caballete([0.15, E + 0.05, Z1 - 0.14], [XR, R, ZB], 0.13);
  caballete([X1 - 0.15, E + 0.05, Z1 - 0.14], [XR, R, ZB], 0.13);

  // small chimney
  caja(7.3, 7.75, 5.6, 6.3, 4.2, 4.65, 'concreto', 0x8f8579);
  caja(7.24, 7.81, 6.3, 6.36, 4.14, 4.71, 'concreto', 0x77706a);

  // black water tank on its platform
  caja(0.4, 1.7, 5.6, 6.42, 3.9, 5.1, 'concreto', 0x8b8780);
  const cx = 1.05, cz = 4.5, N = 12;
  const anillo = (r0, y0, r1, y1, col) => {
    for (let i = 0; i < N; i++) {
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)],
        [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
        [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)],
        [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'liso', col);
    }
  };
  anillo(0.4, 6.42, 0.47, 7.12, 0x25282b);
  anillo(0.51, 7.12, 0.51, 7.22, 0x33373a);
  anillo(0.47, 7.12, 0.51, 7.12, 0x1e2022);
  anillo(0.51, 7.22, 0.1, 7.36, 0x2c3033);
  techo(cx - 0.1, cx + 0.1, cz - 0.1, cz + 0.1, 7.36, 'liso', 0x2c3033);

  // ---------- electric fence posts and wires ----------
  for (const x of [0.2, 1.6, 3.26, 5.07, 7.57, 9.35, 10.84])
    caja(x, x + 0.04, 2.92, 4.2, -0.39, -0.35, 'metal', BLANCO);
  for (const z of [2.4, 5.1, 7.8, 10.5, 13.4])
    caja(10.86, 10.9, 2.98, 4.2, z, z + 0.04, 'metal', BLANCO);
  for (const y of [3.65, 3.9, 4.15]) {
    caja(0.2, 10.88, y, y + 0.01, -0.375, -0.365, 'metal', 0xb9bab6);
    caja(10.87, 10.88, y, y + 0.01, -0.375, 13.44, 'metal', 0xb9bab6);
  }
  // diagonal braces by the left posts
  cuad([1.62, 4.1, -0.37], [1.66, 4.1, -0.37], [2.25, 3.42, 0.2], [2.21, 3.42, 0.2], 'metal', BLANCO);
  cuad([3.26, 3.75, -0.37], [3.3, 3.75, -0.37], [2.95, 3.3, 0], [2.91, 3.3, 0], 'metal', BLANCO);
}
