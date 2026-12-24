export const medidas = { ancho: 9.6, fondo: 17.4, alto: 10.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdbd6, ROJO = 0x6e2a28, TEJA = 0x9a5f48, TEJA2 = 0xb27858, TEJA3 = 0x85503e;
  const MADERA = 0x4a2a24, VIDRIO = 0x3a4348;
  const AMA = 0xe3ae2c, NAR = 0xc9603a, VER = 0x3f7a3c, VERO = 0x24523a, AZU = 0x3565ad, AZO = 0x18234f, RJ = 0xb02f2c;

  // ---------- helpers ----------
  // tiled slope from the eave (ye, ze) up to the ridge (yr, zr)
  const faldon = (x0, x1, ye, ze, yr, zr) => {
    inclinado(x0, x1, ye, ze, yr, zr, 'liso', TEJA3);
    cuad([x0, ye - 0.1, ze], [x1, ye - 0.1, ze], [x1, yr - 0.1, zr], [x0, yr - 0.1, zr], 'liso', MADERA);
    cuad([x0, ye - 0.1, ze], [x1, ye - 0.1, ze], [x1, ye, ze], [x0, ye, ze], 'liso', TEJA3);
    cuad([x0, ye - 0.1, ze], [x0, ye, ze], [x0, yr, zr], [x0, yr - 0.1, zr], 'liso', TEJA);
    cuad([x1, ye - 0.1, ze], [x1, ye, ze], [x1, yr, zr], [x1, yr - 0.1, zr], 'liso', TEJA);
    const n = Math.max(2, Math.round((x1 - x0) / 0.24));
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + 0.02, b = a + w - 0.04, m = (a + b) / 2, h = 0.07;
      const c = [TEJA, TEJA2, TEJA, 0xa66a50, TEJA2][(i * 3) % 5];
      cuad([a, ye, ze], [m, ye + h, ze], [m, yr + h, zr], [a, yr, zr], 'liso', c);
      cuad([m, ye + h, ze], [b, ye, ze], [b, yr, zr], [m, yr + h, zr], 'liso', c);
    }
  };
  const hastial = (x, yb, z0, z1, yr) => {
    const zm = (z0 + z1) / 2;
    cuad([x, yb, z0], [x, yr, zm], [x, yb, z1], [x, yb, zm], 'liso', BLANCO);
  };
  // red timber window with carved head and sill
  const ventanaRoja = (a0, a1, y0, y1, p, nx) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VIDRIO, marco: ROJO, grosor: 0.13, saliente: 0.09, nx: nx, ny: 3});
    caja(a0 - 0.22, a1 + 0.22, y1, y1 + 0.12, p - 0.24, p, 'liso', ROJO);
    caja(a0 - 0.15, a1 + 0.15, y0 - 0.1, y0, p - 0.18, p, 'liso', ROJO);
    caja(a0 - 0.13, a0, y1 - 0.28, y1, p - 0.15, p, 'liso', ROJO);
    caja(a1, a1 + 0.13, y1 - 0.28, y1, p - 0.15, p, 'liso', ROJO);
  };

  // ---------- ground floor ----------
  caja(0, 9.6, 0, 3.8, 0, 0.25, 'liso', AMA);
  caja(2.6, 9.6, 0, 3.8, 0.25, 16.1, 'liso', BLANCO);
  caja(0, 2.6, 0, 3.8, 3.3, 16.1, 'liso', BLANCO);
  caja(0, 7.2, 0, 3.8, 16.1, 17.25, 'liso', BLANCO);

  // tiled coping above the painted wall
  faldon(0, 2.6, 3.86, -0.12, 4.0, 0.3);
  cuad([0, 3.8, 0.25], [2.6, 3.8, 0.25], [2.6, 4.0, 0.3], [0, 4.0, 0.3], 'liso', TEJA3);
  faldon(2.6, 9.6, 3.86, -0.12, 4.15, 1.2);

  // ---------- upper front block ----------
  caja(2.6, 9.6, 3.8, 5.9, 1.2, 6.4, 'liso', BLANCO);
  hastial(2.6, 5.9, 1.2, 6.4, 7.0);
  hastial(9.58, 5.9, 1.2, 6.4, 7.0);
  faldon(2.2, 9.6, 5.72, 0.7, 7.1, 3.8);
  faldon(2.2, 9.6, 5.72, 6.9, 7.1, 3.8);
  caja(2.2, 9.6, 7.04, 7.2, 3.7, 3.9, 'liso', TEJA2);
  ventanaRoja(3.9, 5.85, 4.4, 5.48, 1.2, 4);
  ventanaRoja(6.85, 8.8, 4.4, 5.48, 1.2, 4);
  for (let x = 2.8; x < 9.5; x += 0.55) caja(x, x + 0.08, 5.64, 5.74, 0.78, 1.2, 'liso', MADERA);

  // timber oriel on the left side of the block
  caja(1.95, 2.6, 4.2, 5.4, 2.3, 4.0, 'liso', ROJO);
  ventana('frente', 2.0, 2.56, 4.42, 5.3, 2.3, {vidrio: VIDRIO, marco: ROJO, nx: 2, ny: 3});
  ventana('izq', 2.36, 3.94, 4.42, 5.3, 1.95, {vidrio: VIDRIO, marco: ROJO, nx: 4, ny: 3});
  cuad([1.75, 5.4, 2.1], [1.75, 5.4, 4.2], [2.6, 5.75, 4.2], [2.6, 5.75, 2.1], 'liso', TEJA);
  cuad([1.75, 5.4, 2.1], [2.6, 5.4, 2.1], [2.6, 5.75, 2.1], [2.6, 5.58, 2.1], 'liso', MADERA);
  for (let i = 0; i < 8; i++) {
    const z = 2.12 + i * 0.26;
    cuad([1.75, 5.43, z], [1.75, 5.43, z + 0.14], [2.6, 5.78, z + 0.14], [2.6, 5.78, z], 'liso', TEJA2);
  }

  // ---------- recessed left wing ----------
  caja(0, 2.6, 3.8, 5.45, 4.4, 9.0, 'liso', BLANCO);
  hastial(0.02, 5.45, 4.4, 9.0, 6.3);
  hastial(2.58, 5.45, 4.4, 9.0, 6.3);
  faldon(0, 2.6, 5.3, 3.95, 6.4, 6.7);
  faldon(0, 2.6, 5.3, 9.45, 6.4, 6.7);
  caja(0, 2.6, 6.34, 6.48, 6.6, 6.8, 'liso', TEJA2);
  ventanaRoja(0.45, 1.75, 4.2, 5.15, 4.4, 3);
  ventana('fondo', 0.6, 1.9, 4.4, 5.2, 9.0, {vidrio: VIDRIO, marco: ROJO, nx: 3, ny: 2});

  // ---------- taller rear block ----------
  caja(4.6, 9.6, 3.8, 8.1, 7.5, 13.5, 'liso', BLANCO);
  hastial(4.6, 8.1, 7.5, 13.5, 9.1);
  hastial(9.58, 8.1, 7.5, 13.5, 9.1);
  faldon(4.4, 9.6, 7.97, 7.15, 9.2, 10.5);
  faldon(4.4, 9.6, 7.97, 13.85, 9.2, 10.5);
  caja(4.4, 9.6, 9.14, 9.3, 10.4, 10.6, 'liso', TEJA2);
  ventana('frente', 7.2, 9.1, 6.9, 7.8, 7.5, {vidrio: VIDRIO, marco: 0x3a3532, nx: 4, ny: 2});
  ventana('izq', 9.6, 11.2, 6.2, 7.4, 4.6, {vidrio: VIDRIO, marco: ROJO, nx: 3, ny: 2});
  rejilla(5.0, 9.2, 6.6, 7.7, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 13.5, {vidrio: VIDRIO, marco: ROJO, nx: 3, ny: 2});
  }, {margenX: 0.3, margenY: 0});

  // plain back volume, inferred
  caja(0, 7.2, 3.8, 6.1, 13.5, 17.25, 'liso', BLANCO);
  caja(0, 7.2, 6.1, 6.25, 13.5, 17.3, 'concreto', 0x9b958c);
  for (let i = 0; i < 2; i++) {
    const a = 1.0 + i * 3.2;
    ventana('fondo', a, a + 1.9, 4.5, 5.6, 17.25, {vidrio: VIDRIO, marco: ROJO, nx: 3, ny: 2});
    ventana('fondo', a, a + 1.9, 1.2, 2.5, 17.25, {vidrio: VIDRIO, marco: ROJO, nx: 3, ny: 2});
  }
  pano('fondo', 7.8, 8.8, 0, 2.2, 16.12, 'metal', ROJO);

  // ---------- water tanks and sheet canopy ----------
  caja(5.7, 8.7, 8.4, 9.35, 9.4, 11.6, 'concreto', 0x77736c);
  const tanque = (cx, cz, r) => {
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a), xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, 9.35, za], [xb, 9.35, zb], [xb, 10.2, zb], [xa, 10.2, za], 'liso', 0x202225);
      cuad([xa, 10.2, za], [xb, 10.2, zb], [cx, 10.32, cz], [cx, 10.32, cz], 'liso', 0x2b2d30);
    }
  };
  tanque(6.5, 10.5, 0.6);
  tanque(7.9, 10.5, 0.6);
  for (const x of [5.4, 8.9]) {
    caja(x, x + 0.08, 8.3, 10.38, 9.0, 9.08, 'metal', 0x55565a);
    caja(x, x + 0.08, 8.3, 10.66, 11.9, 11.98, 'metal', 0x55565a);
    cuad([x, 9.7, 9.0], [x, 9.8, 9.0], [x, 10.3, 8.3], [x, 10.2, 8.3], 'metal', 0x55565a);
  }
  inclinado(4.5, 9.55, 10.36, 8.2, 10.74, 12.4, 'metal', 0x85827c);
  cuad([4.5, 10.28, 8.2], [9.55, 10.28, 8.2], [9.55, 10.66, 12.4], [4.5, 10.66, 12.4], 'metal', 0x4b4845);
  cuad([4.5, 10.28, 8.2], [9.55, 10.28, 8.2], [9.55, 10.36, 8.2], [4.5, 10.36, 8.2], 'metal', 0x6a6762);
  cuad([4.5, 10.28, 8.2], [4.5, 10.36, 8.2], [4.5, 10.74, 12.4], [4.5, 10.66, 12.4], 'metal', 0x6a6762);
  cuad([9.55, 10.28, 8.2], [9.55, 10.36, 8.2], [9.55, 10.74, 12.4], [9.55, 10.66, 12.4], 'metal', 0x6a6762);
  for (let x = 4.9; x < 9.4; x += 0.75) {
    cuad([x, 10.27, 8.2], [x + 0.07, 10.27, 8.2], [x + 0.07, 10.65, 12.4], [x, 10.65, 12.4], 'metal', 0x2f2d2c);
  }

  // ---------- mural ----------
  const P1 = -0.012, P2 = -0.024, P3 = -0.036, P4 = -0.048, P5 = -0.06;
  const rect = (a0, a1, y0, y1, p, c) => pano('frente', a0, a1, y0, y1, p, 'liso', c);
  const elipse = (cx, cy, rx, ry, p, c, n = 16) => {
    const pt = i => [cx + rx * Math.cos(i * 2 * Math.PI / n), cy + ry * Math.sin(i * 2 * Math.PI / n), p];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, p], pt(i), pt(i + 1), pt(i + 2), 'liso', c);
  };
  const trazo = (xa, ya, xb, yb, wa, wb, p, c) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy), nx = -dy / l, ny = dx / l;
    cuad([xa + nx * wa, ya + ny * wa, p], [xb + nx * wb, yb + ny * wb, p],
         [xb - nx * wb, yb - ny * wb, p], [xa - nx * wa, ya - ny * wa, p], 'liso', c);
  };
  // jigsaw patches: x0, x1, y0, y1, colour
  const piezas = [
    [0, 1.1, 2.3, 3.12, VERO], [0, 1.0, 0, 1.0, NAR], [1.1, 2.7, 1.5, 2.6, AZU], [1.1, 2.7, 2.6, 3.12, NAR],
    [1.3, 3.0, 0, 0.75, VERO], [2.7, 4.2, 2.2, 3.12, AMA], [2.7, 3.2, 0.9, 2.2, VER], [4.2, 5.9, 1.9, 3.05, RJ],
    [3.0, 4.6, 0, 0.7, NAR], [4.6, 5.9, 0, 0.9, RJ], [5.9, 6.7, 1.9, 2.6, VER], [5.9, 6.4, 0, 1.1, AZU],
    [7.35, 8.3, 0, 1.4, AZU], [7.0, 7.7, 1.9, 2.55, NAR], [7.7, 8.3, 1.4, 2.7, RJ],
    [8.3, 9.6, 0, 1.0, AZU], [8.3, 9.6, 2.5, 3.2, VER], [8.3, 9.0, 3.2, 3.8, AMA], [9.0, 9.6, 3.2, 3.8, AZU],
    [7.45, 8.3, 2.7, 3.8, AZU], [8.9, 9.6, 1.0, 1.7, NAR]
  ];
  for (const q of piezas) rect(q[0], q[1], q[2], q[3], P1, q[4]);
  // jigsaw knobs
  const botones = [
    [0.55, 2.25, VERO], [0.45, 1.05, NAR], [1.05, 2.0, AZU], [1.9, 2.65, AZU], [2.15, 0.8, VERO], [3.4, 2.15, AMA],
    [6.3, 1.85, VER], [6.45, 0.55, AZU], [7.85, 1.45, AZU], [8.3, 2.05, RJ], [8.9, 2.45, VER], [8.95, 3.5, AMA],
    [8.3, 0.5, AMA], [9.1, 1.0, AZU], [7.9, 2.7, AZU]
  ];
  for (const b of botones) elipse(b[0], b[1], 0.2, 0.2, P2, b[2], 12);

  // red gate frame and door joints
  rect(5.25, 7.55, 2.95, 3.12, P3, 0x8f2422);
  rect(5.25, 5.35, 0, 2.95, P2, 0x8f2422);
  rect(7.45, 7.55, 2.2, 2.95, P3, 0x8f2422);
  for (const x of [0.04, 2.98, 5.85, 8.28]) rect(x, x + 0.03, 0, 3.1, P2, 0x3b2a22);
  // corrugation of the metal gates
  for (let x = 0.3; x < 8.2; x += 0.3) rect(x, x + 0.015, 0, 3.1, P2, 0x5a4a30);

  // sitting dog
  const PER = 0xc98a2b, PERO = 0xa86d20;
  elipse(1.85, 1.05, 0.5, 0.75, P3, PER);
  elipse(1.3, 0.62, 0.42, 0.3, P4, PERO);
  elipse(2.45, 0.62, 0.42, 0.3, P4, PERO);
  trazo(1.65, 1.3, 1.55, 0.4, 0.12, 0.11, P5, PER);
  trazo(2.05, 1.3, 2.15, 0.4, 0.12, 0.11, P5, PER);
  elipse(1.5, 0.36, 0.25, 0.12, P5, PER, 12);
  elipse(2.2, 0.36, 0.25, 0.12, P5, PER, 12);
  rect(1.6, 2.1, 1.68, 1.78, P5, 0x2f7a3a);
  elipse(1.85, 2.35, 0.32, 0.5, P4, PER);
  elipse(1.85, 2.08, 0.3, 0.2, P5, PER, 12);
  elipse(1.76, 2.5, 0.08, 0.15, P5, 0xf0eee6, 10);
  elipse(1.94, 2.5, 0.08, 0.15, P5, 0xf0eee6, 10);
  elipse(1.85, 2.26, 0.13, 0.08, -0.07, 0x17171a, 10);
  elipse(1.85, 2.0, 0.13, 0.1, -0.07, 0x9c2b2b, 10);
  trazo(1.55, 2.75, 1.35, 2.95, 0.08, 0.12, P5, 0x1c1c20);
  trazo(2.12, 2.7, 2.35, 2.0, 0.07, 0.14, P5, 0x1c1c20);

  // paint palette and brush
  elipse(4.45, 1.45, 1.55, 1.2, P3, AZO, 24);
  elipse(3.65, 0.85, 0.32, 0.28, P4, 0xc8452e, 12);
  elipse(5.05, 1.55, 0.36, 0.24, P4, 0x4f9ad6, 12);
  elipse(4.9, 2.25, 0.25, 0.2, P4, 0x2d6a45, 12);
  elipse(4.3, 2.3, 0.2, 0.16, P4, 0x3a55a0, 12);
  elipse(5.55, 1.0, 0.2, 0.2, P4, 0x2f7a6a, 12);
  trazo(4.15, 1.55, 5.6, 0.08, 0.2, 0.15, P5, 0x4b8fcb);
  trazo(4.22, 1.6, 5.65, 0.13, 0.05, 0.04, -0.07, 0xa9d0ea);
  trazo(3.35, 2.35, 4.15, 1.55, 0.2, 0.21, P5, 0xa9adb0);
  trazo(3.42, 2.4, 4.2, 1.62, 0.05, 0.05, -0.07, 0xe0e2e2);
  elipse(3.1, 2.62, 0.32, 0.28, P5, 0xb5852f, 12);
  trazo(3.1, 2.6, 2.75, 2.95, 0.22, 0.03, P5, 0xc99a3e);

  // smiling pencil
  rect(6.7, 7.35, 0, 2.5, P2, AMA);
  rect(6.8, 7.3, 0.55, 1.75, P3, 0xc23a2c);
  rect(6.96, 7.05, 0.55, 1.75, P4, 0xe0604a);
  rect(6.8, 7.3, 0.42, 0.55, P3, 0xb9b9b4);
  rect(6.8, 7.3, 0.22, 0.42, P3, 0xd87a86);
  cuad([6.8, 1.75, P3], [7.3, 1.75, P3], [7.1, 2.15, P3], [7.0, 2.15, P3], 'liso', 0xe2bd86);
  cuad([7.0, 2.15, P3], [7.1, 2.15, P3], [7.06, 2.27, P3], [7.04, 2.27, P3], 'liso', 0x6a1d1a);
  elipse(6.95, 1.62, 0.07, 0.1, P5, 0xf4f2ec, 10);
  elipse(7.15, 1.62, 0.07, 0.1, P5, 0xf4f2ec, 10);
  elipse(6.96, 1.6, 0.03, 0.05, -0.07, 0x111111, 8);
  elipse(7.14, 1.6, 0.03, 0.05, -0.07, 0x111111, 8);
  elipse(7.05, 1.36, 0.12, 0.07, P5, 0x5a1512, 10);
  trazo(6.8, 1.35, 6.5, 1.15, 0.025, 0.025, P4, 0x1b1b1b);
  trazo(7.3, 1.4, 7.42, 1.95, 0.025, 0.025, P4, 0x1b1b1b);
  elipse(6.47, 1.15, 0.08, 0.08, P5, 0xf4f2ec, 8);
  elipse(7.42, 2.02, 0.08, 0.08, P5, 0xf4f2ec, 8);

  // painted brick courses on the fixed wall at the right
  for (let y = 0.2; y < 3.75; y += 0.2) rect(8.32, 9.58, y, y + 0.012, -0.03, 0x4c4a4c);

  // arched window with yellow bars
  const vx0 = 8.42, vx1 = 9.48, vm = (vx0 + vx1) / 2, vr = (vx1 - vx0) / 2;
  elipse(vm, 2.1, vr + 0.06, 0.56, P4, 0xd9b04a, 20);
  ventana('frente', vx0, vx1, 1.3, 2.1, -0.02, {vidrio: VIDRIO, marco: 0xd9b04a, grosor: 0.06});
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 8, b = (i + 1) * Math.PI / 8;
    cuad([vm, 2.1, P5], [vm + (vr - 0.06) * Math.cos(a), 2.1 + 0.44 * Math.sin(a), P5],
         [vm + (vr - 0.06) * Math.cos(b), 2.1 + 0.44 * Math.sin(b), P5], [vm, 2.1, P5], 'vidrio', VIDRIO);
  }
  for (let i = 1; i < 8; i++) {
    const x = vx0 + i * (vx1 - vx0) / 8, u = (x - vm) / vr;
    caja(x - 0.015, x + 0.015, 1.3, 2.1 + 0.46 * Math.sqrt(1 - u * u), -0.11, -0.05, 'metal', 0xe2c25c);
  }
  caja(vx0, vx1, 1.68, 1.72, -0.12, -0.05, 'metal', 0xe2c25c);
  caja(vx0, vx1, 2.08, 2.12, -0.12, -0.05, 'metal', 0xe2c25c);

  // ---------- school sign ----------
  caja(0.05, 7.4, 3.12, 3.76, -0.08, 0, 'liso', 0x2c3a2a);
  rect(0.09, 7.36, 3.15, 3.73, -0.09, 0xe0bd3a);
  aviso('frente', 0.12, 4.0, 3.44, 3.72, -0.1, 'GIMNASIO', {fondo: 0xe0bd3a, tinta: 0x1d1a14});
  aviso('frente', 0.12, 4.0, 3.16, 3.44, -0.1, 'LOMAS DEL VALLE', {fondo: 0xe0bd3a, tinta: 0x1d1a14});
  elipse(4.38, 3.44, 0.33, 0.27, -0.1, 0x1f3f7a, 20);
  elipse(4.38, 3.44, 0.24, 0.19, -0.11, 0xd9d6b8, 16);
  elipse(4.38, 3.41, 0.15, 0.11, -0.12, 0x3f7a3c, 12);
  aviso('frente', 4.85, 7.32, 3.54, 3.72, -0.1, 'FUNDADO EN 1982', {fondo: 0xe0bd3a, tinta: 0x3a3218});
  aviso('frente', 4.85, 7.32, 3.35, 3.54, -0.1, 'PREESCOLAR-PRIMARIA', {fondo: 0xe0bd3a, tinta: 0x3a3218});
  aviso('frente', 4.85, 7.32, 3.16, 3.35, -0.1, 'MIXTO', {fondo: 0xe0bd3a, tinta: 0x3a3218});
}
