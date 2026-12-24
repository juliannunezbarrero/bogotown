export const medidas = { ancho: 7.5, fondo: 24.4, alto: 10.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OCRE = 0xb89d5a, OCRE2 = 0xa98a45, GRIS = 0x85878c, MADERA = 0x3a2820, CREMA = 0xc9c39a;
  const VID = 0x4c565c, HIERRO = 0x25262a, PORTON = 0x4a4f58, SOFITO = 0xa39c8a;
  const TEJ = [0xa9674a, 0x96573d, 0xb87a5a, 0x8a5240, 0xa56f52];
  const TB = 0x7d4a37;

  // ---------- helpers ----------
  // raised clay tile rib from p to q, half width vector (wx, wz)
  function teja(p, q, wx, wz, h, i){
    const c = TEJ[(i * 7 + (i % 3)) % 5];
    cuad([p[0]-wx, p[1], p[2]-wz], [p[0], p[1]+h, p[2]], [q[0], q[1]+h, q[2]], [q[0]-wx, q[1], q[2]-wz], 'liso', c);
    cuad([p[0], p[1]+h, p[2]], [p[0]+wx, p[1], p[2]+wz], [q[0]+wx, q[1], q[2]+wz], [q[0], q[1]+h, q[2]], 'liso', c);
  }
  // filled arched panel on a front plane
  function arcoLleno(a0, a1, y0, ys, yt, z, mat, col){
    pano('frente', a0, a1, y0, ys, z, mat, col);
    const n = 8, c = (a0 + a1) / 2, r = (a1 - a0) / 2;
    const f = x => ys + (yt - ys) * Math.sqrt(Math.max(0, 1 - ((x - c) / r) * ((x - c) / r)));
    for (let i = 0; i < n; i++){
      const u = a0 + (a1 - a0) * i / n, v = a0 + (a1 - a0) * (i + 1) / n;
      cuad([u, ys - 0.01, z], [v, ys - 0.01, z], [v, f(v), z], [u, f(u), z], mat, col);
    }
  }
  // wall portion above an arched opening; P(a, y, d) maps to a point
  function enjuta(a0, a1, ys, yt, ytop, P, col){
    const n = 10, c = (a0 + a1) / 2, r = (a1 - a0) / 2;
    const f = x => ys + (yt - ys) * Math.sqrt(Math.max(0, 1 - ((x - c) / r) * ((x - c) / r)));
    for (let i = 0; i < n; i++){
      const u = a0 + (a1 - a0) * i / n, v = a0 + (a1 - a0) * (i + 1) / n;
      for (let d = 0; d < 2; d++)
        cuad(P(u, f(u), d), P(v, f(v), d), P(v, ytop, d), P(u, ytop, d), 'concreto', col);
      cuad(P(u, f(u), 0), P(v, f(v), 0), P(v, f(v), 1), P(u, f(u), 1), 'concreto', col);
    }
  }
  // wooden window: central narrow strip, transom and cream panels
  function ventMadera(a0, a1, y0, y1, p){
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID, marco: MADERA, grosor: 0.09, saliente: 0.08});
    const c = (a0 + a1) / 2, h = y1 - y0, z0 = p - 0.07, z1 = p;
    const yb = y0 + h * 0.24, yt = y0 + h * 0.74;
    for (const x of [c - 0.15, c + 0.15]) caja(x - 0.035, x + 0.035, y0, y1, z0, z1, 'liso', MADERA);
    const q = (a1 - a0) / 4;
    for (const x of [a0 + q * 0.95, a1 - q * 0.95]) caja(x - 0.025, x + 0.025, y0, y1, z0, z1, 'liso', MADERA);
    for (const y of [yb, yt]) caja(a0 + 0.05, a1 - 0.05, y - 0.025, y + 0.025, z0, z1, 'liso', MADERA);
    pano('frente', c - 0.09, c + 0.09, yb + 0.08, yt - 0.08, p - 0.05, 'liso', CREMA);
    pano('frente', c - 0.08, c + 0.08, y0 + 0.11, yb - 0.06, p - 0.05, 'liso', CREMA);
    pano('frente', a0 + q + 0.06, c - 0.24, y0 + 0.12, yb - 0.06, p - 0.05, 'liso', CREMA);
    pano('frente', c + 0.24, a1 - q - 0.06, y0 + 0.12, yb - 0.06, p - 0.05, 'liso', CREMA);
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.07, y0, p - 0.12, p, 'liso', MADERA);
  }

  // ---------- main volumes ----------
  caja(0, 7.5, 0, 0.06, 0.12, 4.7, 'concreto', 0x8d8a84);
  caja(0.04, 7.5, 0, 4.5, 4.7, 15.5, 'concreto', OCRE);
  caja(0, 0.04, 0, 4.5, 4.7, 15.5, 'concreto', GRIS);
  caja(0.04, 7.5, 4.5, 7.15, 3.5, 15.5, 'concreto', OCRE);
  caja(0, 0.04, 4.5, 7.15, 3.5, 15.5, 'concreto', GRIS);
  caja(0.04, 7.48, 4.46, 4.5, 3.52, 4.7, 'liso', SOFITO);
  // half-basement and raised terrace
  caja(2.3, 7.5, 0, 2.0, 3.6, 4.7, 'concreto', OCRE2);
  caja(0.18, 2.3, 0, 2.0, 3.6, 4.7, 'concreto', OCRE2);
  for (let i = 0; i < 9; i++)
    caja(0.18, 2.1, 0, 0.2 * (i + 1), 1.3 + i * 0.256, 3.6, 'concreto', i % 2 ? 0x8a5a45 : 0x94634c);
  caja(2.1, 2.3, 0, 2.0, 2.6, 3.6, 'concreto', OCRE2);
  ventana('frente', 2.9, 4.6, 0.1, 1.8, 3.6, {vidrio: 0x7c8078, marco: MADERA, nx: 4, ny: 1});
  ventana('frente', 5.2, 6.9, 0.1, 1.8, 3.6, {vidrio: 0x3c4644, marco: MADERA, nx: 4, ny: 2});
  // supports at both ends of the porch
  caja(0, 0.18, 2.0, 4.5, 4.35, 4.7, 'concreto', OCRE);
  caja(7.3, 7.5, 2.0, 4.5, 4.35, 4.7, 'concreto', OCRE);

  // ---------- main floor (recessed) ----------
  arcoLleno(1.35, 2.95, 2.0, 3.45, 4.12, 4.685, 'liso', 0x8f743c);
  arcoLleno(1.45, 2.85, 2.0, 3.45, 4.03, 4.67, 'liso', 0x2a1d18);
  ventana('frente', 1.75, 2.55, 2.05, 3.75, 4.67, {vidrio: 0x3b4245, marco: MADERA, nx: 3, ny: 5});
  ventana('frente', 3.7, 7.25, 2.35, 4.38, 4.7, {vidrio: 0x7d7f7b, marco: MADERA, grosor: 0.1, saliente: 0.08});
  for (const x of [4.12, 5.3, 5.62, 6.85]) caja(x - 0.04, x + 0.04, 2.35, 4.38, 4.62, 4.7, 'liso', MADERA);
  caja(3.75, 7.2, 3.95, 4.01, 4.62, 4.7, 'liso', MADERA);
  for (let i = 0; i < 3; i++){
    pano('frente', 5.38, 5.54, 2.5 + i * 0.48, 2.9 + i * 0.48, 4.64, 'liso', 0xa9ad85);
    caja(3.75, 4.12, 2.8 + i * 0.4, 2.84 + i * 0.4, 4.63, 4.7, 'liso', MADERA);
  }
  pano('frente', 6.3, 6.55, 3.1, 3.4, 4.63, 'liso', 0xe0a51c);

  // ---------- upper floor ----------
  ventMadera(0.35, 2.8, 5.45, 6.78, 3.5);
  ventMadera(3.85, 6.5, 5.45, 6.78, 3.5);
  // wall lantern
  caja(3.29, 3.33, 6.5, 6.55, 3.2, 3.5, 'metal', HIERRO);
  caja(3.22, 3.4, 6.18, 6.45, 3.17, 3.35, 'metal', HIERRO);
  caja(3.26, 3.36, 6.1, 6.52, 3.21, 3.31, 'metal', 0x3a3a3c);
  caja(4.0, 4.22, 6.92, 6.99, 3.3, 3.5, 'liso', 0xd8d8d2);

  // ---------- roof ----------
  const E = 7.15, R = 8.0, ZF = 3.0, ZR = 6.5, ZB = 15.5;
  cuad([0, E, ZF], [1.5, R, ZF], [1.5, R, ZR], [0, E, ZB], 'liso', TB);
  cuad([1.5, R, ZF], [3.0, E, ZF], [2.99, E, ZF + 0.02], [1.5, R, ZR], 'liso', TB);
  cuad([1.5, R, ZR], [7.5, R, ZR], [7.5, E, ZF], [3.0, E, ZF], 'liso', TB);
  cuad([1.5, R, ZR], [7.5, R, ZR], [7.5, E, ZB], [0, E, ZB], 'liso', TB);
  // front gable wall and party-wall gable
  cuad([0, E - 0.02, 3.5], [3.0, E - 0.02, 3.5], [1.52, R - 0.01, 3.5], [1.48, R - 0.01, 3.5], 'concreto', OCRE);
  cuad([7.49, E - 0.02, ZF + 0.02], [7.49, E - 0.02, ZB], [7.49, R - 0.01, ZR + 0.02], [7.49, R - 0.01, ZR - 0.02], 'concreto', OCRE2);
  // gable bargeboards
  cuad([0, E - 0.14, ZF], [1.5, R - 0.14, ZF], [1.5, R, ZF], [0, E, ZF], 'liso', 0x8a6a45);
  cuad([1.5, R - 0.14, ZF], [3.0, E - 0.14, ZF], [3.0, E, ZF], [1.5, R, ZF], 'liso', 0x8a6a45);
  cuad([0, E - 0.14, ZF], [1.5, R - 0.14, ZF], [1.5, R - 0.14, 3.5], [0, E - 0.14, 3.5], 'liso', MADERA);
  cuad([1.5, R - 0.14, ZF], [3.0, E - 0.14, ZF], [3.0, E - 0.14, 3.5], [1.5, R - 0.14, 3.5], 'liso', MADERA);
  // eave and exposed rafters
  caja(3.0, 7.5, E - 0.06, E, ZF + 0.02, 3.5, 'liso', 0x5a4030);
  for (let x = 3.2; x < 7.4; x += 0.42) caja(x, x + 0.09, E - 0.17, E - 0.06, ZF + 0.1, 3.5, 'liso', MADERA);
  // tile ribs
  let k = 0;
  for (let x = 1.72; x < 7.42; x += 0.22){
    const z = x >= 3 ? ZF - 0.05 : ZF + 3.5 * (3 - x) / 1.5;
    const y = x >= 3 ? E : E + 0.85 * (z - ZF) / 3.5;
    teja([x, y, z], [x, R, ZR], 0.1, 0, 0.09, k++);
  }
  for (let x = 0.3; x < 7.42; x += 0.3){
    const z = x < 1.5 ? ZB - 9 * x / 1.5 : ZR;
    teja([x, E, ZB], [x, E + 0.85 * (ZB - z) / 9, z], 0.13, 0, 0.08, k++);
  }
  for (let z = ZF + 0.11; z < ZB - 0.3; z += 0.24){
    const x = z < ZR ? 1.5 : 1.5 * (ZB - z) / 9;
    teja([0, E, z], [x, E + 0.85 * x / 1.5, z], 0, 0.11, 0.09, k++);
  }
  for (let z = ZF + 0.11; z < ZR - 0.2; z += 0.24){
    const x = 3 - 1.5 * (z - ZF) / 3.5;
    teja([x, E + 0.85 * (3 - x) / 1.5, z], [1.5, R, z], 0, 0.11, 0.09, k++);
  }
  teja([1.5, R, ZF - 0.03], [1.5, R, ZR], 0.13, 0, 0.13, 2);
  teja([1.5, R, ZR], [7.5, R, ZR], 0, 0.13, 0.13, 4);
  // brick chimney
  caja(1.4, 2.1, 7.2, 10.1, 9.0, 9.7, 'ladrillo', 0x9a5540);
  caja(1.32, 2.18, 10.1, 10.22, 8.92, 9.78, 'ladrillo', 0x86493a);
  caja(1.5, 2.0, 10.22, 10.38, 9.1, 9.6, 'concreto', 0x6d4a40);

  // ---------- street wall ----------
  const F0 = 0.12, F1 = 0.42;
  caja(0, 0.5, 0, 2.5, F0, F1, 'concreto', OCRE);
  caja(1.75, 2.35, 0, 2.5, F0, F1, 'concreto', OCRE);
  caja(7.08, 7.5, 0, 2.5, F0, F1, 'concreto', OCRE);
  caja(2.35, 7.08, 2.3, 2.5, F0, F1, 'concreto', OCRE);
  enjuta(0.5, 1.75, 1.75, 2.3, 2.5, (a, y, d) => [a, y, d ? F1 : F0], OCRE);
  // arched pedestrian door
  caja(0.5, 1.75, 0.06, 0.6, 0.24, 0.29, 'metal', PORTON);
  for (let i = 0; i <= 10; i++){
    const x = 0.53 + i * 0.119, t = (x - 1.125) / 0.625;
    const yt = 1.76 + 0.55 * Math.sqrt(Math.max(0, 1 - t * t));
    caja(x - 0.012, x + 0.012, 0.55, yt, 0.25, 0.28, 'metal', HIERRO);
  }
  for (const y of [1.0, 1.4, 1.75]) caja(0.5, 1.75, y, y + 0.035, 0.25, 0.28, 'metal', HIERRO);
  // wide two-leaf gate with wrought-iron pattern
  caja(2.35, 7.08, 0, 0.08, F0, F1, 'concreto', 0x8c5a48);
  for (const g of [[2.35, 4.7], [4.73, 7.08]]){
    const a = g[0], b = g[1];
    caja(a, b, 0.08, 0.66, 0.24, 0.29, 'metal', PORTON);
    caja(a, a + 0.05, 0.08, 2.3, 0.23, 0.3, 'metal', HIERRO);
    caja(b - 0.05, b, 0.08, 2.3, 0.23, 0.3, 'metal', HIERRO);
    for (const y of [1.18, 1.72, 2.25]) caja(a, b, y, y + 0.03, 0.245, 0.285, 'metal', HIERRO);
    const n = 14, w = (b - a) / n;
    for (let i = 0; i < n; i++){
      const x = a + i * w;
      if (i) caja(x - 0.01, x + 0.01, 0.66, 2.3, 0.255, 0.28, 'metal', HIERRO);
      for (let j = 0; j < 3; j++){
        const y0 = 0.66 + j * 0.54, y1 = y0 + 0.54, t = 0.018;
        const u = (i + j) % 2 ? x : x + w, v = (i + j) % 2 ? x + w : x;
        cuad([u - t, y0, 0.265], [u + t, y0, 0.265], [v + t, y1, 0.265], [v - t, y1, 0.265], 'metal', HIERRO);
        cuad([v - t, y0, 0.27], [v + t, y0, 0.27], [u + t, y1, 0.27], [u - t, y1, 0.27], 'metal', HIERRO);
      }
    }
  }
  aviso('frente', 1.82, 2.28, 2.12, 2.28, F0 - 0.01, '130-58', {fondo: OCRE, tinta: 0x2a2420});
  caja(1.97, 2.12, 1.5, 1.8, F0 - 0.05, F0, 'metal', 0x2b2b2d);
  caja(0.14, 0.36, 1.35, 1.7, F0 - 0.03, F0, 'metal', 0x8b8c88);

  // grey side wall with arched grille
  const S = 0.18;
  caja(0, S, 0, 2.5, F1, 1.25, 'concreto', GRIS);
  caja(0, S, 0, 2.5, 2.95, 4.7, 'concreto', GRIS);
  caja(0, S, 0, 0.8, 1.25, 2.95, 'concreto', GRIS);
  enjuta(1.25, 2.95, 1.75, 2.25, 2.5, (a, y, d) => [d ? S : 0, y, a], GRIS);
  for (let i = 1; i < 12; i++){
    const z = 1.25 + i * 1.7 / 12, t = (z - 2.1) / 0.85;
    caja(0.07, 0.1, 0.78, 1.77 + 0.5 * Math.sqrt(1 - t * t), z - 0.012, z + 0.012, 'metal', HIERRO);
  }
  for (const y of [1.15, 1.5, 1.75]) caja(0.07, 0.1, y, y + 0.03, 1.25, 2.95, 'metal', HIERRO);

  // tiled coping on the street wall
  inclinado(0, 7.5, 2.48, -0.12, 2.7, 0.27, 'liso', TB);
  inclinado(0, 7.5, 2.48, 0.66, 2.7, 0.27, 'liso', TB);
  caja(0, 7.5, 2.44, 2.5, -0.06, 0.6, 'liso', 0x8a6a45);
  for (let i = 0; i < 34; i++){
    const x = 0.12 + i * 0.22;
    teja([x, 2.49, -0.15], [x, 2.71, 0.27], 0.1, 0, 0.09, i);
    teja([x, 2.49, 0.68], [x, 2.71, 0.27], 0.1, 0, 0.09, i + 2);
  }
  teja([0, 2.72, 0.27], [7.5, 2.72, 0.27], 0, 0.1, 0.1, 1);
  // coping on the side wall
  cuad([0, 2.49, 0.6], [0.4, 2.68, 0.6], [0.4, 2.68, 4.7], [0, 2.49, 4.7], 'liso', TB);
  caja(0.1, 0.4, 2.42, 2.5, 0.6, 4.7, 'liso', 0x8a6a45);
  cuad([0.4, 2.45, 0.6], [0.4, 2.68, 0.6], [0.4, 2.68, 4.7], [0.4, 2.45, 4.7], 'liso', TB);
  for (let i = 0; i < 18; i++) teja([0, 2.49, 0.75 + i * 0.22], [0.4, 2.68, 0.75 + i * 0.22], 0, 0.1, 0.09, i + 1);
  // electric fence
  for (const x of [0.25, 3.7, 7.2]) caja(x - 0.025, x + 0.025, 2.6, 3.55, 0.25, 0.3, 'metal', HIERRO);
  for (let i = 0; i < 5; i++) caja(0.25, 7.2, 2.92 + i * 0.14, 2.928 + i * 0.14, 0.27, 0.278, 'metal', 0x55565a);

  // ---------- rear ----------
  caja(0, 4.0, 0, 4.5, 15.5, 20.0, 'concreto', 0xb0a078);
  techo(0, 4.0, 15.5, 20.0, 4.52, 'concreto', 0x8c8378);
  caja(0, 4.0, 4.5, 4.75, 19.85, 20.0, 'concreto', 0xa39570);
  caja(0, 0.15, 4.5, 4.75, 15.5, 19.85, 'concreto', GRIS);
  caja(3.85, 4.0, 4.5, 4.75, 15.5, 19.85, 'concreto', 0xa39570);
  ventana('fondo', 0.7, 3.2, 2.9, 4.0, 20.0, {vidrio: VID, marco: MADERA, nx: 3, ny: 1});
  ventana('fondo', 0.7, 3.2, 0.1, 2.2, 20.0, {vidrio: VID, marco: MADERA, nx: 4, ny: 1});
  ventana('der', 16.4, 18.6, 2.9, 4.0, 4.0, {vidrio: VID, marco: MADERA, nx: 3, ny: 1});
  ventana('fondo', 4.6, 6.9, 5.4, 6.7, 15.5, {vidrio: VID, marco: MADERA, nx: 3, ny: 1});
  ventana('fondo', 0.8, 3.0, 5.4, 6.7, 15.5, {vidrio: VID, marco: MADERA, nx: 3, ny: 1});
  ventana('fondo', 4.6, 6.9, 2.4, 4.0, 15.5, {vidrio: VID, marco: MADERA, nx: 3, ny: 1});
  // backyard walls
  caja(0, 0.15, 0, 2.5, 20.0, 24.2, 'ladrillo', 0x94604c);
  caja(3.9, 4.05, 0, 2.5, 20.0, 24.2, 'ladrillo', 0x94604c);
  caja(0, 4.05, 0, 2.5, 24.05, 24.2, 'ladrillo', 0x94604c);
}
