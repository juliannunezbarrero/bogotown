export const medidas = { ancho: 10.6, fondo: 16.0, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedcd6, CREMA = 0xd9b878, MADERA = 0x49281c, NEGRO = 0x1d1d20;
  const AMARILLO = 0xe3d83a, VIDRIO = 0x2a3138, TEJA = [0xa9674a, 0x965540, 0xb87a58, 0x87503f, 0xa05f48];

  // ---------- helpers ----------
  const mez = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const sube = (p, h) => [p[0], p[1] + h, p[2]];
  // clay tile roof: a-b is the eave, d-c the ridge
  function tejas(a, b, c, d, n, m) {
    cuad(a, b, c, d, 'liso', 0x7d4a38);
    for (let i = 0; i < n; i++) {
      const u0 = i / n, u1 = (i + 1) / n, um = (u0 + u1) / 2;
      for (let j = 0; j < m; j++) {
        const v0 = j / m, v1 = (j + 1) / m;
        const P = (u, v, h) => sube(mez(mez(a, b, u), mez(d, c, u), v), h);
        const col = TEJA[(i * 7 + j * 3 + ((i * j) % 4)) % 5];
        cuad(P(u0, v0, 0.03), P(um, v0, 0.12), P(um, v1, 0.07), P(u0, v1, 0.0), 'liso', col);
        cuad(P(um, v0, 0.12), P(u1, v0, 0.03), P(u1, v1, 0.0), P(um, v1, 0.07), 'liso', col);
      }
    }
  }
  // oblique beam parallel to the facade
  function viga(x0, y0, x1, y1, w, z0, z1, color) {
    const L = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0));
    const nx = -(y1 - y0) / L * w / 2, ny = (x1 - x0) / L * w / 2;
    cuad([x0 - nx, y0 - ny, z0], [x1 - nx, y1 - ny, z0], [x1 + nx, y1 + ny, z0], [x0 + nx, y0 + ny, z0], 'liso', color);
    cuad([x0 + nx, y0 + ny, z0], [x1 + nx, y1 + ny, z0], [x1 + nx, y1 + ny, z1], [x0 + nx, y0 + ny, z1], 'liso', color);
    cuad([x0 - nx, y0 - ny, z0], [x1 - nx, y1 - ny, z0], [x1 - nx, y1 - ny, z1], [x0 - nx, y0 - ny, z1], 'liso', color);
  }
  function disco(cx, cy, r, z, color) {
    const n = 16;
    const q = (i) => [cx + r * Math.cos(i * 2 * Math.PI / n), cy + r * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'liso', color);
  }
  function corazon(cx, cy, s, z, color) {
    cuad([cx, cy - s, z], [cx + s, cy + 0.25 * s, z], [cx + 0.55 * s, cy + 0.85 * s, z], [cx, cy + 0.5 * s, z], 'liso', color);
    cuad([cx, cy - s, z], [cx - s, cy + 0.25 * s, z], [cx - 0.55 * s, cy + 0.85 * s, z], [cx, cy + 0.5 * s, z], 'liso', color);
  }

  // ---------- main volumes ----------
  caja(1.4, 10.55, 0, 3.4, 0.25, 10, 'concreto', BLANCO);
  caja(1.4, 6.7, 3.4, 5.5, 0, 10, 'liso', CREMA);
  caja(6.7, 10.55, 3.4, 5.5, 1.2, 10, 'liso', CREMA);
  caja(0, 10.55, 0, 5.1, 10, 15.95, 'concreto', 0xcfcabf);

  // ---------- ground floor: white wall with recessed shopfronts ----------
  caja(1.4, 10.55, 2.5, 3.4, 0, 0.25, 'concreto', BLANCO);
  const pilares = [[1.4, 1.55], [3.2, 3.5], [4.8, 5.15], [7.2, 7.55], [9.95, 10.55]];
  for (const q of pilares) caja(q[0], q[1], 0, 2.5, 0, 0.25, 'concreto', BLANCO);
  caja(1.55, 3.2, 0, 0.35, 0.03, 0.25, 'concreto', 0x55534f);
  caja(5.15, 7.2, 0, 0.35, 0.03, 0.25, 'concreto', 0x55534f);
  // black and white tiled step
  for (let i = 0; i < 9; i++) caja(1.5 + i * 0.58, 1.5 + (i + 1) * 0.58, 0, 0.1, -0.55, 0.05, 'liso', i % 2 ? 0xd8d6d0 : 0x2b2b2d);

  // karaoke left window
  ventana('frente', 1.55, 3.2, 0.35, 2.5, 0.25, {vidrio: 0x2b3036, marco: NEGRO, grosor: 0.06});
  aviso('frente', 1.8, 2.95, 1.72, 2.08, 0.2, 'Karaoke', {fondo: 0x2b3036, tinta: 0xe8e8e4});
  aviso('frente', 1.9, 3.0, 1.32, 1.62, 0.2, 'Crossover', {fondo: 0x2b3036, tinta: 0xd8d8d4});
  aviso('frente', 2.0, 2.9, 0.94, 1.24, 0.2, 'Bogotá', {fondo: 0x2b3036, tinta: 0xe8e8e4});
  // rolling lattice door
  pano('frente', 3.5, 4.8, 0.1, 2.5, 0.22, 'metal', 0x25201f);
  for (let i = 0; i < 14; i++) caja(3.5, 4.8, 0.2 + i * 0.165, 0.235 + i * 0.165, 0.17, 0.25, 'metal', 0x40383a);
  for (let i = 0; i < 9; i++) caja(3.55 + i * 0.147, 3.575 + i * 0.147, 0.1, 2.5, 0.18, 0.25, 'metal', 0x3a3335);
  // karaoke right window
  ventana('frente', 5.15, 7.2, 0.35, 2.5, 0.25, {vidrio: 0x242a35, marco: NEGRO, grosor: 0.06, nx: 2});
  aviso('frente', 5.32, 6.05, 2.08, 2.3, 0.18, 'SELFIE', {fondo: 0x8f2f2c, tinta: 0xf0eeea});
  aviso('frente', 5.36, 6.1, 1.76, 2.06, 0.18, 'time', {fondo: 0xd9dcda, tinta: 0xa43632});
  // karaoke sign
  caja(3.1, 5.2, 2.55, 3.4, -0.1, 0, 'liso', 0x17171b);
  aviso('frente', 3.75, 4.6, 2.98, 3.33, -0.12, 'JAUS', {fondo: 0x29376a, tinta: 0xf08a3c});
  aviso('frente', 3.7, 4.65, 2.75, 2.97, -0.12, 'KARAOKE', {fondo: 0x17171b, tinta: 0xf4f1ea});
  aviso('frente', 3.85, 4.5, 2.58, 2.74, -0.12, 'Bogotá', {fondo: 0x17171b, tinta: 0xd84a78});
  aviso('frente', 3.14, 3.64, 2.72, 2.88, -0.12, 'Alquimia', {fondo: 0x17171b, tinta: 0xdadada});
  disco(4.93, 2.98, 0.17, -0.12, 0x4c62a8);
  disco(4.93, 2.98, 0.1, -0.13, 0xd9dce4);
  // little black meter box on the wall
  caja(5.88, 6.06, 2.85, 3.08, -0.07, 0, 'metal', NEGRO);

  // barber / beauty shop
  caja(7.55, 9.95, 0, 0.12, -0.12, 0.25, 'concreto', 0xb9b5ac);
  ventana('frente', 7.55, 8.4, 0.12, 2.5, 0.25, {vidrio: 0x1b2124, marco: 0x2c2c2c, grosor: 0.05});
  ventana('frente', 8.4, 9.95, 0.12, 2.5, 0.25, {vidrio: 0x3b474a, marco: 0xe4e4e0, grosor: 0.06});
  for (let i = 0; i <= 4; i++) caja(9.2 + i * 0.18, 9.225 + i * 0.18, 0.15, 2.47, 0.14, 0.25, 'metal', 0xeeeeea);
  for (let j = 0; j <= 8; j++) caja(9.2, 9.945, 0.2 + j * 0.275, 0.225 + j * 0.275, 0.14, 0.25, 'metal', 0xeeeeea);
  cuad([8.6, 1.55, 0.18], [9.15, 1.35, 0.18], [9.15, 1.75, 0.18], [8.75, 1.95, 0.18], 'liso', 0xc84a80);
  // barber pole
  for (let i = 0; i < 6; i++) caja(8.5, 8.58, 1.8 + i * 0.07, 1.87 + i * 0.07, 0.1, 0.25, 'liso', [0xc23a3a, 0xf2f2f2, 0x3a5fae][i % 3]);
  // shop sign
  caja(7.8, 9.8, 2.62, 3.36, -0.08, 0, 'liso', 0x161616);
  aviso('frente', 8.85, 9.76, 3.14, 3.32, -0.1, 'Calle 116 # 17-30', {fondo: 0x161616, tinta: 0xf0f0ea});
  aviso('frente', 8.85, 9.76, 2.98, 3.13, -0.1, 'Lunes a Viernes', {fondo: 0x161616, tinta: 0xf0f0ea});
  aviso('frente', 8.85, 9.76, 2.82, 2.97, -0.1, '6:30 am a 7:00 pm', {fondo: 0x161616, tinta: 0xf0f0ea});
  aviso('frente', 8.85, 9.76, 2.66, 2.81, -0.1, 'Sabados 8:00 am a 7:00 pm', {fondo: 0x161616, tinta: 0xf0f0ea});
  aviso('frente', 7.84, 8.8, 2.65, 2.82, -0.1, '301 543 3699', {fondo: 0x161616, tinta: 0xe8dc3c});
  disco(8.42, 3.08, 0.19, -0.1, 0xd9cf3a);
  cuad([7.95, 3.02, -0.1], [8.3, 2.92, -0.1], [8.3, 3.12, -0.1], [7.9, 3.25, -0.1], 'liso', 0xd9cf3a);
  cuad([8.5, 2.95, -0.1], [8.72, 3.05, -0.1], [8.78, 3.28, -0.1], [8.5, 3.2, -0.1], 'liso', 0xd9cf3a);

  // white rough stub wall projecting between both shops
  caja(6.85, 7.3, 0, 0.7, -1.2, 0.02, 'concreto', 0xe4e2dc);
  caja(6.85, 7.3, 0.7, 1.05, -0.75, 0.02, 'concreto', 0xe4e2dc);
  inclinado(6.85, 7.3, 0.7, -1.2, 1.05, -0.75, 'concreto', 0xe4e2dc);

  // ---------- left strip: stair wall and curved canopy ----------
  caja(0, 1.4, 0, 3.4, 0.35, 10, 'liso', 0x6a4030);
  cuad([0, 0, 0], [1.4, 0, 0], [1.4, 3.3, 0], [0, 1.2, 0], 'concreto', BLANCO);
  cuad([0, 1.2, 0], [1.4, 3.3, 0], [1.4, 3.3, 0.35], [0, 1.2, 0.35], 'concreto', 0xe8e6e0);
  pano('izq', 0, 0.35, 0, 1.2, 0, 'concreto', BLANCO);
  pano('frente', 0.72, 1.16, 0.7, 2.1, -0.015, 'metal', 0x4c4c4a);
  for (let i = 0; i < 5; i++) caja(0.72 + i * 0.104, 0.745 + i * 0.104, 0.7, 2.1, -0.05, 0, 'metal', 0xd2d2cc);
  for (let i = 0; i < 8; i++) caja(0.72, 1.16, 0.7 + i * 0.197, 0.722 + i * 0.197, -0.05, 0, 'metal', 0xd2d2cc);
  for (let i = 0; i < 8; i++) {
    const y = 1.55 + i * 0.23;
    caja(0, Math.min(1.4, 1.4), y, y + 0.04, 0.3, 0.36, 'liso', 0x42271d);
  }
  const arco = [[0, 3.6], [0.3, 4.12], [0.8, 4.58], [1.4, 4.85]];
  for (let i = 0; i < 3; i++) {
    const a = arco[i], b = arco[i + 1];
    cuad([a[0], a[1], -0.3], [b[0], b[1], -0.3], [b[0], b[1], 4], [a[0], a[1], 4], 'metal', 0x8b8a86);
    cuad([a[0], a[1] - 0.12, -0.3], [b[0], b[1] - 0.12, -0.3], [b[0], b[1], -0.3], [a[0], a[1], -0.3], 'metal', 0x5d5c5a);
    for (const z of [0.35, 4]) cuad([a[0], 3.4, z], [b[0], 3.4, z], [b[0], b[1], z], [a[0], a[1], z], 'liso', 0x6a4030);
  }
  pano('izq', 0.35, 10, 3.4, 3.6, 0, 'liso', 0x6a4030);
  tejas([0, 3.6, 10], [0, 3.6, 4], [1.4, 4.65, 4], [1.4, 4.65, 10], 18, 3);
  cuad([0, 3.4, 10], [1.4, 3.4, 10], [1.4, 4.65, 10], [0, 3.6, 10], 'liso', CREMA);

  // ---------- gabled house: roof ----------
  const PX = 4.1, PY = 7.1, EIx = 1.0, EIy = 5.45, EDx = 6.75, EDy = 5.52;
  const yIzq = (x) => EIy + (PY - EIy) * (x - EIx) / (PX - EIx);
  const yDer = (x) => EDy + (PY - EDy) * (EDx - x) / (EDx - PX);
  for (const z of [0, 10]) {
    cuad([1.4, 5.5, z], [PX, 5.5, z], [PX, PY - 0.02, z], [1.4, yIzq(1.4) - 0.02, z], 'liso', CREMA);
    cuad([PX, 5.5, z], [6.7, 5.5, z], [6.7, yDer(6.7), z], [PX, PY - 0.02, z], 'liso', CREMA);
  }
  pano('izq', 0, 10, 5.5, yIzq(1.4), 1.4, 'liso', CREMA);
  tejas([EIx, EIy, 10.2], [EIx, EIy, -0.5], [PX, PY, -0.5], [PX, PY, 10.2], 34, 5);
  tejas([EDx, EDy, -0.5], [EDx, EDy, 10.2], [PX, PY, 10.2], [PX, PY, -0.5], 34, 5);
  // ridge cap
  for (let i = 0; i < 20; i++) {
    const z = -0.5 + i * 0.535;
    caja(PX - 0.11, PX + 0.11, PY - 0.03, PY + 0.14, z, z + 0.5, 'liso', TEJA[i % 5]);
  }
  // verge boards
  viga(EIx + 0.06, EIy - 0.07, PX, PY - 0.09, 0.17, -0.5, -0.4, 0x5a3323);
  viga(PX, PY - 0.09, EDx - 0.06, EDy - 0.07, 0.17, -0.5, -0.4, 0x5a3323);

  // ---------- gabled house: timber framing ----------
  const Z0 = -0.07;
  caja(1.36, 6.74, 3.36, 3.52, -0.1, 0, 'liso', MADERA);
  caja(1.4, 6.7, 5.38, 5.52, Z0, 0, 'liso', MADERA);
  caja(1.4, 6.7, 4.94, 5.06, Z0, 0, 'liso', MADERA);
  for (const x of [1.4, 2.22, 5.02, 5.5, 6.56]) caja(x, x + 0.14, 3.5, 5.4, Z0, 0, 'liso', MADERA);
  for (const x of [2.9, 3.6, 4.4, 5.1]) caja(x, x + 0.1, 5.05, 5.4, Z0, 0, 'liso', MADERA);
  caja(1.5, 2.25, 4.15, 4.26, Z0, 0, 'liso', MADERA);
  caja(5.1, 6.6, 4.15, 4.26, Z0, 0, 'liso', MADERA);
  viga(1.75, 5.5, PX, 6.72, 0.12, Z0, 0, MADERA);
  viga(PX, 6.72, 6.2, 5.5, 0.12, Z0, 0, MADERA);
  viga(2.7, 5.5, 3.3, 6.2, 0.11, Z0, 0, MADERA);
  viga(5.45, 5.5, 4.85, 6.2, 0.11, Z0, 0, MADERA);
  caja(PX - 0.06, PX + 0.06, 5.5, 6.95, Z0, 0, 'liso', MADERA);
  // purlin ends carrying the overhang
  for (const x of [1.5, 2.4, 3.25]) caja(x, x + 0.12, yIzq(x) - 0.17, yIzq(x) - 0.02, -0.42, 0, 'liso', MADERA);
  for (const x of [4.85, 5.65, 6.4]) caja(x, x + 0.12, yDer(x + 0.12) - 0.17, yDer(x + 0.12) - 0.02, -0.42, 0, 'liso', MADERA);
  // round crest with stag
  caja(3.75, 4.25, 5.6, 6.05, -0.12, 0, 'liso', 0x191512);
  disco(4.0, 5.83, 0.47, -0.13, 0x8a7434);
  disco(4.0, 5.83, 0.42, -0.14, 0x191512);
  viga(3.98, 5.85, 3.8, 6.12, 0.05, -0.16, -0.13, 0xcbb765);
  viga(4.02, 5.85, 4.2, 6.12, 0.05, -0.16, -0.13, 0xcbb765);
  cuad([4.0, 5.68, -0.16], [4.1, 5.86, -0.16], [4.0, 5.95, -0.16], [3.9, 5.86, -0.16], 'liso', 0xcbb765);
  aviso('frente', 3.7, 4.3, 5.52, 5.65, -0.16, 'GOLDENER HIRSCH', {fondo: 0x191512, tinta: 0xcbb765});

  // window with yellow lattice
  ventana('frente', 2.38, 5.0, 3.64, 4.92, 0, {vidrio: VIDRIO, marco: 0x33211a, grosor: 0.06, saliente: 0.08});
  for (const x of [2.45, 3.6, 4.76]) caja(x, x + 0.17, 3.7, 4.87, -0.09, 0, 'liso', AMARILLO);
  for (const x of [3.08, 4.24]) caja(x, x + 0.05, 4.05, 4.87, -0.08, 0, 'liso', 0x33211a);
  // curtains drawn aside
  for (const x of [2.64, 3.79]) {
    cuad([x, 4.87, -0.03], [x + 0.42, 4.87, -0.03], [x + 0.13, 4.35, -0.03], [x, 4.2, -0.03], 'liso', 0x7888a0);
    cuad([x + 0.52, 4.87, -0.03], [x + 0.95, 4.87, -0.03], [x + 0.95, 4.2, -0.03], [x + 0.82, 4.35, -0.03], 'liso', 0x7888a0);
  }
  for (const s of [2.62, 3.77]) {
    caja(s, s + 0.99, 3.7, 3.75, -0.08, 0, 'liso', AMARILLO);
    caja(s, s + 0.99, 4.0, 4.05, -0.08, 0, 'liso', AMARILLO);
    for (let i = 0; i < 3; i++) {
      const x = s + i * 0.33;
      viga(x + 0.02, 3.73, x + 0.31, 4.02, 0.09, -0.08, 0, AMARILLO);
      viga(x + 0.02, 4.02, x + 0.31, 3.73, 0.09, -0.085, 0, AMARILLO);
    }
  }
  // lanterns and small box
  for (const x of [1.88, 5.82]) {
    caja(x, x + 0.12, 4.62, 4.85, -0.2, -0.06, 'metal', NEGRO);
    caja(x + 0.03, x + 0.09, 4.8, 4.88, -0.1, 0, 'metal', NEGRO);
  }
  caja(1.7, 2.1, 4.0, 4.3, -0.12, 0, 'liso', 0x2a211d);

  // ---------- right wing: recessed terrace ----------
  caja(6.7, 9.65, 3.4, 4.38, 0, 0.12, 'liso', 0x2b2f22);
  for (let i = 0; i < 24; i++) {
    const x = 6.72 + i * 0.158;
    caja(x, x + 0.14, 3.45, 4.36, -0.06, 0, 'liso', [0x2c3122, 0x3b4429, 0x22251d, 0x4d5630][(i * 5 + (i % 3)) % 4]);
    if (i % 2 === 0) pano('frente', x + 0.01, x + 0.13, 4.05 - (i % 5) * 0.06, 4.35, -0.068, 'liso', 0x748048);
  }
  caja(6.7, 10.55, 4.36, 4.45, -0.09, 0.14, 'liso', 0x2f1d16);
  caja(6.7, 10.55, 3.36, 3.46, -0.09, 0.02, 'liso', 0x2a1d17);
  caja(9.6, 10.55, 3.4, 5.5, 0, 1.2, 'liso', CREMA);
  caja(6.7, 9.6, 5.08, 5.5, 0, 1.2, 'liso', CREMA);
  caja(6.7, 6.92, 4.4, 5.1, 0, 0.15, 'liso', CREMA);
  // terrace back wall and glazing
  ventana('frente', 6.85, 8.15, 3.55, 5.0, 1.2, {vidrio: 0x23282b, marco: MADERA, nx: 2});
  ventana('frente', 8.25, 9.5, 3.55, 5.0, 1.2, {vidrio: 0x23282b, marco: MADERA, nx: 2});
  for (let i = 0; i < 18; i++) caja(6.98 + i * 0.148, 7.01 + i * 0.148, 4.4, 5.1, 0.04, 0.07, 'metal', 0x2b1c17);
  // timber on the wing
  caja(6.7, 10.55, 5.02, 5.12, Z0, 0.02, 'liso', MADERA);
  caja(6.7, 10.55, 5.4, 5.52, Z0, 0, 'liso', MADERA);
  for (const x of [6.72, 9.55, 10.41]) caja(x, x + 0.14, 4.4, 5.45, Z0, 0, 'liso', MADERA);
  for (const x of [7.55, 8.95]) {
    viga(x, 5.1, x - 0.32, 5.42, 0.09, Z0, 0, MADERA);
    viga(x, 5.1, x + 0.32, 5.42, 0.09, Z0, 0, MADERA);
  }
  viga(9.68, 4.5, 10.1, 5.05, 0.1, Z0, 0, MADERA);
  // heart shaped plaques
  for (const x of [6.8, 8.25, 9.72]) {
    caja(x - 0.05, x + 0.05, 5.0, 5.12, -0.1, 0, 'liso', 0x9fb6c6);
    corazon(x, 5.05, 0.24, -0.11, 0xb9cfdc);
    corazon(x, 5.05, 0.18, -0.12, 0xe6e6e4);
    pano('frente', x - 0.1, x + 0.1, 5.02, 5.1, -0.13, 'liso', 0xa83a44);
  }

  // wing roof, meeting the gable in a valley
  tejas([6.7, 5.55, -0.45], [10.6, 5.55, -0.45], [10.6, 6.95, 3.5], [4.35, 6.95, 3.5], 17, 7);
  tejas([10.6, 5.55, 10], [6.7, 5.55, 10], [4.35, 6.95, 3.5], [10.6, 6.95, 3.5], 17, 6);
  for (let i = 0; i < 12; i++) caja(4.4 + i * 0.516, 4.4 + i * 0.516 + 0.49, 6.9, 7.07, 3.39, 3.61, 'liso', TEJA[(i * 2) % 5]);
  caja(6.75, 10.6, 5.42, 5.57, -0.53, -0.4, 'metal', 0x25282c);
  inclinado(6.7, 10.55, 5.45, -0.42, 5.52, 0, 'liso', 0x3a251c);
  for (let i = 0; i < 9; i++) caja(6.95 + i * 0.43, 7.03 + i * 0.43, 5.4, 5.5, -0.42, 0, 'liso', MADERA);
  // gable of the right party wall
  cuad([10.55, 5.5, 0], [10.55, 5.5, 3.5], [10.55, 6.93, 3.5], [10.55, 5.69, 0], 'concreto', 0xd2cec4);
  cuad([10.55, 5.5, 3.5], [10.55, 5.5, 10], [10.55, 5.55, 10], [10.55, 6.93, 3.5], 'concreto', 0xd2cec4);
  pano('der', 0.25, 10, 0, 5.5, 10.56, 'concreto', 0xd2cec4);
  // downpipe
  caja(10.45, 10.55, 0, 5.45, -0.1, 0, 'metal', 0x2c2d2f);

  // ---------- chimney and dish ----------
  caja(5.92, 6.62, 5.4, 7.35, 0.9, 1.6, 'concreto', 0xe3ddd0);
  caja(5.87, 6.67, 7.28, 7.42, 0.85, 1.65, 'ladrillo', 0x9a5a45);
  caja(6.02, 6.52, 7.42, 7.62, 1.0, 1.5, 'ladrillo', 0x7f4a3a);
  caja(5.62, 5.95, 7.0, 7.04, 1.1, 1.14, 'metal', 0x55585a);
  caja(5.6, 5.64, 7.0, 7.3, 1.1, 1.14, 'metal', 0x55585a);
  disco(5.62, 7.3, 0.28, 1.09, 0x4b4e52);

  // ---------- rear volume ----------
  techo(0.15, 10.4, 10.15, 15.8, 5.12, 'concreto', 0x8f8b84);
  caja(0, 10.55, 5.1, 5.35, 15.8, 15.95, 'concreto', 0xc4bfb4);
  caja(0, 0.15, 5.1, 5.35, 10, 15.8, 'concreto', 0xc4bfb4);
  caja(10.4, 10.55, 5.1, 5.35, 10, 15.8, 'concreto', 0xc4bfb4);
  rejilla(0.6, 10.0, 3.3, 4.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 15.95, {vidrio: VIDRIO, marco: 0x5a3323, nx: 2, saliente: 0.04});
  }, {margenX: 0.45, margenY: 0.05});
  ventana('fondo', 1.2, 3.4, 0.9, 2.3, 15.95, {vidrio: VIDRIO, marco: 0x5a3323, nx: 2, saliente: 0.04});
  ventana('fondo', 7.0, 9.2, 0.9, 2.3, 15.95, {vidrio: VIDRIO, marco: 0x5a3323, nx: 2, saliente: 0.04});
  pano('fondo', 4.7, 5.7, 0, 2.2, 15.97, 'metal', 0x4a3a32);
}
