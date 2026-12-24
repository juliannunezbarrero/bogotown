export const medidas = { ancho: 24.7, fondo: 7.3, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa35a40, LAD2 = 0x8d4a36, NAR = 0xb8653f, BLA = 0xdcdee2, CRE = 0xd9d5c8;
  const OSC = 0x25262a, VID = 0x4a565c, VER = 0x2c594a, NEG = 0x17171a;

  // ---------- lot slab ----------
  caja(0, 24.7, 0, 0.08, 0.02, 7.3, 'concreto', 0x9a958a);

  // ---------- white street hoarding ----------
  const H = 2.7;
  caja(0, 14, 0, H, 0.03, 0.11, 'liso', BLA);
  caja(14, 24.7, 0.2, H - 0.05, 0.03, 0.11, 'liso', BLA);
  caja(14, 24.7, H - 0.13, H - 0.03, 0.01, 0.13, 'liso', 0xe6e8ea);
  caja(14, 24.7, 0.2, 0.28, 0.01, 0.13, 'liso', 0xc6c8cc);
  for (const x of [1.15, 6.55, 10.95, 13.95, 23.85]) {
    caja(x, x + 0.13, 0, H + 0.12, -0.02, 0.16, 'liso', 0xe8eaec);
  }
  for (const x of [3.95, 9.0, 12.5, 16, 18, 20, 22]) {
    pano('frente', x, x + 0.025, 0.28, H - 0.13, 0.02, 'liso', 0xb4b7bc);
  }
  // pedestrian gate at the left end
  caja(0.02, 0.08, 0, H - 0.2, 0.0, 0.05, 'liso', 0xc2c5c9);
  caja(0.02, 1.15, H - 0.26, H - 0.2, 0.0, 0.05, 'liso', 0xc2c5c9);
  caja(1.32, 1.44, 1.72, 1.88, -0.02, 0.04, 'metal', OSC);
  aviso('frente', 1.5, 2.1, 2.15, 2.31, 0.005, '108B-23', {fondo: 0x22303a, tinta: 0xf2f2f2});
  // side and rear lot walls
  caja(0, 0.1, 0, H, 0.11, 7.3, 'liso', BLA);
  caja(24.6, 24.7, 0, H, 0.11, 7.3, 'liso', BLA);
  caja(19.5, 24.6, 0, H, 7.18, 7.3, 'ladrillo', LAD2);
  caja(4.4, 5.5, 0, H, 7.18, 7.3, 'ladrillo', LAD2);

  // ---------- graffiti ----------
  const trazo = (pts, w, color, z) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy) || 1;
      const ux = dx / l, uy = dy / l, h = w / 2, e = w * 0.3;
      const nx = -uy * h, ny = ux * h;
      const ax = a[0] - ux * e, ay = a[1] - uy * e, bx = b[0] + ux * e, by = b[1] + uy * e;
      cuad([ax + nx, ay + ny, z], [bx + nx, by + ny, z], [bx - nx, by - ny, z], [ax - nx, ay - ny, z], 'liso', color);
    }
  };
  const arco = (cx, cy, rx, ry, g0, g1, n) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const g = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      r.push([cx + rx * Math.cos(g), cy + ry * Math.sin(g)]);
    }
    return r;
  };
  const Z1 = 0.012, Z2 = 0.004, Z3 = -0.004;
  const corazon = (x, y, s, w) => trazo([[x, y - s], [x - s * 0.85, y + s * 0.2], [x - s * 0.6, y + s * 0.8],
    [x - s * 0.2, y + s * 0.75], [x, y + s * 0.35], [x + s * 0.3, y + s * 0.85], [x + s * 0.7, y + s * 0.75],
    [x + s * 0.8, y + s * 0.1], [x, y - s]], w, VER, Z1);

  // green lettering
  trazo([[0.15, 1.8], [0.45, 1.65], [0.65, 1.15]], 0.15, VER, Z1);
  trazo([[0.75, 1.1], [0.85, 1.5], [1.3, 1.6], [1.7, 1.25]], 0.13, VER, Z1);
  corazon(2.25, 1.8, 0.33, 0.11);
  trazo(arco(2.3, 0.72, 0.85, 0.6, 0, 360, 16), 0.15, VER, Z1);
  corazon(2.3, 0.75, 0.13, 0.06);
  trazo([[2.95, 1.2], [3.0, 1.75], [4.0, 1.75], [4.02, 1.25]], 0.15, VER, Z1);
  trazo([[4.35, 1.95], [4.5, 1.65], [4.7, 2.0], [4.85, 1.65]], 0.08, VER, Z1);
  trazo([[4.1, 1.2], [4.5, 1.5], [5.0, 1.45], [5.3, 1.1], [5.3, 0.3]], 0.15, VER, Z1);
  trazo([[4.5, 0.3], [4.6, 0.65], [4.85, 0.65], [4.95, 0.3]], 0.12, VER, Z1);
  for (let i = 0; i < 5; i++) trazo([[4.2, 0.95 - i * 0.12], [6.2, 1.0 - i * 0.12]], 0.02, 0xe0b4c4, 0.018);
  trazo([[5.3, 1.95], [6.0, 1.9], [6.45, 1.6], [6.5, 1.0], [6.2, 0.5], [5.55, 0.3], [5.5, 1.85]], 0.15, VER, Z1);
  trazo([[5.8, 0.85], [5.85, 1.4], [6.1, 1.3], [6.12, 1.0], [5.8, 0.85]], 0.08, VER, Z1);
  trazo([[6.85, 1.8], [7.35, 1.85], [7.4, 1.3], [7.65, 1.25], [7.8, 1.8], [8.5, 1.95], [8.15, 0.8], [7.7, 0.35], [6.9, 0.35], [6.85, 0.75], [7.3, 0.8], [6.9, 1.2], [6.85, 1.8]], 0.14, VER, Z1);
  corazon(8.7, 1.5, 0.27, 0.07);

  // small tags
  aviso('frente', 9.15, 10.85, 1.93, 2.25, 0.008, '#FUERA PETRO', {fondo: BLA, tinta: 0xb32a2c});
  const LEA = 0x4c8a35;
  trazo([[9.35, 1.75], [9.2, 1.3], [8.95, 1.05], [9.45, 1.12]], 0.05, LEA, Z1);
  trazo([[9.5, 1.28], [9.75, 1.42], [9.6, 1.48], [9.52, 1.2], [9.8, 1.15]], 0.05, LEA, Z1);
  trazo([[10.15, 1.4], [9.95, 1.35], [9.95, 1.18], [10.2, 1.4], [10.2, 1.18], [10.5, 1.2]], 0.05, LEA, Z1);
  aviso('frente', 9.65, 10.7, 0.65, 0.95, 0.008, 'HATE', {fondo: BLA, tinta: NEG});
  aviso('frente', 9.75, 10.75, 0.3, 0.6, 0.008, 'LOVE', {fondo: BLA, tinta: NEG});

  // MOP: black outline, purple below, pale above
  const PUR = 0x6a2560, PAL = 0xc9dcdc;
  const M = [[11.35, 0.95], [11.6, 2.05], [11.85, 1.45], [12.2, 2.05], [12.1, 0.98]];
  const O = arco(12.72, 1.55, 0.27, 0.46, 0, 360, 12);
  const P1 = [[13.2, 1.1], [13.25, 2.08]];
  const P2 = [[13.25, 2.08], [13.6, 2.0], [13.65, 1.65], [13.25, 1.5]];
  for (const t of [M, O, P1, P2]) trazo(t, 0.38, NEG, Z1);
  for (const t of [M, O, P1, P2]) trazo(t, 0.25, PAL, Z2);
  trazo([[11.35, 0.95], [11.48, 1.5]], 0.25, PUR, Z3);
  trazo([[12.1, 0.98], [12.15, 1.5]], 0.25, PUR, Z3);
  trazo(arco(12.72, 1.55, 0.27, 0.46, 185, 355, 7), 0.25, PUR, Z3);
  trazo([[13.2, 1.1], [13.22, 1.5]], 0.25, PUR, Z3);
  const ROS = 0xd79abb;
  trazo([[11.4, 0.35], [11.5, 0.75], [11.7, 0.45], [11.85, 0.78], [11.9, 0.35]], 0.06, ROS, Z1);
  trazo(arco(12.15, 0.56, 0.14, 0.2, 0, 360, 8), 0.06, ROS, Z1);
  trazo([[12.45, 0.35], [12.45, 0.78], [12.7, 0.7], [12.48, 0.55]], 0.06, ROS, Z1);
  trazo(arco(13.55, 0.75, 0.24, 0.2, 0, 360, 10), 0.03, NEG, Z1);
  trazo([[13.35, 0.6], [13.45, 0.9], [13.55, 0.6], [13.65, 0.95], [13.75, 0.6]], 0.03, NEG, Z1);

  // blue piece on the sliding gate
  const AZ = 0x3565c4, AZ2 = 0x1d347e;
  const azul = [
    [[14.7, 2.1], [15.7, 2.2], [15.3, 1.6], [14.8, 0.9]],
    [[15.5, 2.15], [16.0, 1.5], [16.1, 0.8]],
    [[15.1, 1.35], [16.1, 1.4]],
    [[17.4, 2.15], [16.6, 2.1], [16.6, 0.9], [17.5, 0.95]],
    [[16.6, 1.5], [17.3, 1.55]],
    [[17.9, 0.9], [18.0, 2.2], [18.8, 1.0], [18.9, 2.25]],
    [[19.4, 2.2], [19.5, 0.95]],
    [[20.5, 2.2], [19.6, 1.55], [20.7, 0.9]]
  ];
  for (const t of azul) trazo(t, 0.46, AZ2, Z1);
  for (const t of azul) trazo(t, 0.33, AZ, Z2);
  for (const t of azul) trazo([[t[0][0], t[0][1] + 0.07], [t[1][0], t[1][1] + 0.07]], 0.05, 0x8fb4ea, Z3);
  trazo([[17.0, 0.6], [17.4, 0.45], [17.8, 0.62], [18.2, 0.42]], 0.07, 0x5f8fd8, Z1);
  // orange piece
  const NJ = 0xe09a62;
  const nar = [
    [[22.2, 2.1], [21.6, 2.0], [21.7, 1.55], [22.2, 1.35], [22.0, 0.9], [21.5, 0.95]],
    [[22.6, 2.15], [22.65, 0.95]], [[23.2, 2.1], [22.7, 1.5], [23.3, 0.9]],
    [[24.2, 2.1], [23.65, 2.0], [23.7, 1.55], [24.2, 1.35], [24.1, 0.9], [23.6, 0.95]]
  ];
  for (const t of nar) trazo(t, 0.38, NEG, -0.024);
  for (const t of nar) trazo(t, 0.25, NJ, -0.032);

  // ---------- left: pale annex and three-storey brick block ----------
  caja(0.1, 1.4, 0, 5.7, 4.2, 7.3, 'liso', CRE);
  caja(0.1, 1.4, 5.7, 5.85, 4.05, 7.3, 'concreto', 0xb5b0a5);
  ventana('frente', 0.45, 1.05, 3.5, 4.8, 4.2, {vidrio: VID, marco: 0x6d6a64});
  caja(1.4, 4.4, 0, 7.2, 3.2, 7.3, 'ladrillo', NAR);
  pano('izq', 3.2, 4.2, 0, 7.2, 1.39, 'liso', CRE);
  pano('izq', 4.2, 7.3, 5.85, 7.2, 1.39, 'liso', CRE);
  caja(1.4, 4.4, 7.2, 7.4, 3.2, 3.4, 'ladrillo', NAR);
  caja(4.2, 4.4, 7.2, 7.4, 3.4, 7.3, 'ladrillo', NAR);
  inclinado(1.4, 4.2, 7.36, 3.4, 7.22, 7.3, 'metal', 0x8b8a86);
  for (let i = 0; i < 9; i++) caja(1.4, 1.5, 7.18, 7.32, 3.45 + i * 0.42, 3.63 + i * 0.42, 'concreto', 0x77736b);
  for (const y of [0.9, 3.15, 5.35]) {
    ventana('frente', 2.15, 3.7, y, y + 1.4, 3.2, {vidrio: 0x30383d, marco: OSC, nx: 3, ny: 2});
    caja(2.05, 3.8, y - 0.1, y, 3.12, 3.22, 'concreto', 0x8a5440);
    ventana('fondo', 2.3, 3.5, y, y + 1.3, 7.24, {vidrio: 0x30383d, marco: OSC, nx: 2, saliente: 0.05});
  }

  // ---------- main two-storey brick house ----------
  caja(5.5, 12.85, 0, 5.05, 3.5, 7.3, 'ladrillo', LAD);
  caja(12.85, 15, 0, 4.7, 3.5, 7.3, 'ladrillo', LAD);
  techo(5.5, 12.85, 3.5, 7.3, 5.06, 'concreto', 0x8f8b83);
  techo(12.85, 15, 3.5, 7.3, 4.71, 'concreto', 0x8f8b83);
  // white fascias
  caja(5.7, 6.55, 4.85, 5.2, 3.2, 3.6, 'liso', 0xd8d6cf);
  caja(7.5, 9.3, 4.85, 5.3, 3.1, 3.7, 'liso', 0xd8d6cf);
  caja(11.15, 11.6, 4.75, 5.15, 3.2, 3.6, 'liso', 0xd8d6cf);
  caja(12.85, 15, 4.45, 4.9, 3.1, 3.7, 'liso', 0xd8d6cf);
  // projecting brick piers
  caja(5.5, 5.7, 0, 5.55, 2.95, 4.5, 'ladrillo', LAD2);
  caja(6.55, 7.5, 0, 5.75, 2.85, 4.6, 'ladrillo', LAD);
  caja(9.3, 9.95, 0, 5.5, 2.55, 4.4, 'ladrillo', LAD);
  caja(11.6, 12.85, 0, 5.4, 2.8, 4.8, 'ladrillo', LAD);
  for (let i = 0; i < 17; i++) caja(12.77, 12.91, 2.65 + i * 0.16, 2.73 + i * 0.16, 2.76, 2.9, 'ladrillo', LAD2);
  // central tower with splayed crown
  const tz0 = 2.75, tz1 = 5.6;
  caja(9.2, 11.15, 0, 5.9, tz0, tz1, 'ladrillo', LAD);
  const perfil = [[9.2, 5.9], [9.95, 6.42], [10.95, 6.42], [11.15, 6.2]];
  for (let i = 0; i < 3; i++) {
    const a = perfil[i], b = perfil[i + 1];
    for (const z of [tz0, tz1]) cuad([a[0], 5.9, z], [b[0], 5.9, z], [b[0], b[1], z], [a[0], a[1], z], 'ladrillo', LAD);
    cuad([a[0], a[1], tz0], [b[0], b[1], tz0], [b[0], b[1], tz1], [a[0], a[1], tz1], 'ladrillo', LAD2);
  }
  cuad([11.15, 5.9, tz0], [11.15, 5.9, tz1], [11.15, 6.2, tz1], [11.15, 6.2, tz0], 'ladrillo', LAD);
  // oval window in the tower
  const ov = arco(10.75, 3.65, 0.13, 0.42, 0, 360, 12);
  for (let i = 0; i < 12; i += 2) {
    cuad([10.75, 3.65, 2.735], [ov[i][0], ov[i][1], 2.735], [ov[i + 1][0], ov[i + 1][1], 2.735], [ov[i + 2][0], ov[i + 2][1], 2.735], 'vidrio', 0x20262a);
  }
  trazo(ov, 0.05, OSC, 2.725);
  // upper-floor glazing
  ventana('frente', 5.74, 6.52, 3.0, 4.82, 3.5, {vidrio: 0x7d8784, marco: 0xc9c5bb});
  ventana('frente', 7.55, 8.4, 2.9, 4.83, 3.5, {vidrio: 0x77807c, marco: 0x4a453f});
  ventana('frente', 8.4, 9.25, 2.9, 4.83, 3.5, {vidrio: 0x353d41, marco: OSC, ny: 2});
  ventana('frente', 11.17, 11.58, 2.9, 4.72, 3.5, {vidrio: VID, marco: 0x4a453f, ny: 2});
  // ground floor
  ventana('frente', 5.74, 6.52, 0.5, 2.3, 3.5, {vidrio: VID, marco: OSC});
  ventana('frente', 7.55, 9.25, 0.1, 2.3, 3.5, {vidrio: 0x3a4347, marco: OSC, nx: 3});
  ventana('frente', 11.17, 11.58, 0.5, 2.3, 3.5, {vidrio: VID, marco: OSC});
  ventana('frente', 13.1, 14.8, 0.1, 2.2, 3.5, {vidrio: 0x3a4347, marco: OSC, nx: 3});
  // red awning
  inclinado(7.5, 9.3, 2.38, 2.4, 2.75, 3.5, 'liso', 0xb3262b);
  pano('frente', 7.5, 9.3, 2.2, 2.38, 2.4, 'liso', 0xa32026);
  // dark panel with round yellow emblem
  caja(12.93, 14.75, 2.5, 4.45, 3.38, 3.52, 'liso', 0x22252a);
  ventana('frente', 14.77, 14.98, 2.6, 4.43, 3.5, {vidrio: VID, marco: OSC, grosor: 0.04});
  const AM = 0xd3b13f, ex = 13.75, ey = 3.6;
  trazo(arco(ex, ey, 0.7, 0.7, 0, 360, 20), 0.07, AM, 3.365);
  trazo(arco(ex, ey, 0.5, 0.5, 0, 360, 16), 0.04, AM, 3.365);
  for (let i = 0; i < 12; i++) {
    const g = i * Math.PI / 6, c = Math.cos(g), s = Math.sin(g);
    trazo([[ex + 0.55 * c, ey + 0.55 * s], [ex + 0.63 * c, ey + 0.63 * s]], 0.06, 0xb8453a, 3.36);
  }
  trazo([[ex, ey - 0.4], [ex, ey + 0.38]], 0.07, AM, 3.36);
  trazo([[ex - 0.28, ey + 0.3], [ex - 0.24, ey], [ex + 0.24, ey], [ex + 0.28, ey + 0.3]], 0.06, AM, 3.36);
  trazo([[ex - 0.25, ey - 0.25], [ex + 0.25, ey - 0.25]], 0.06, AM, 3.36);
  // cameras, wall lamp, dish
  caja(6.62, 6.9, 5.75, 5.84, 2.8, 2.95, 'liso', 0xe8e8e8);
  caja(12.2, 12.36, 4.6, 4.75, 2.72, 2.82, 'liso', 0xe4dfd0);
  caja(12.05, 12.1, 5.4, 5.75, 3.5, 3.55, 'metal', 0x8a8c8e);
  const pl = arco(12.05, 5.82, 0.25, 0.22, 0, 360, 8);
  for (let i = 0; i < 8; i += 2) {
    cuad([12.05, 5.8, 3.52], [pl[i][0], pl[i][1], 3.45], [pl[i + 1][0], pl[i + 1][1], 3.45], [pl[i + 2][0], pl[i + 2][1], 3.45], 'metal', 0xd5d7d8);
  }
  // left flank and back of the house
  ventana('izq', 5.2, 6.4, 3.1, 4.4, 5.5, {vidrio: VID, marco: OSC, nx: 2});
  for (const y of [0.9, 3.2]) {
    for (const x of [6.1, 8.3, 10.5, 12.9]) {
      ventana('fondo', x, x + 1.3, y, y + 1.2, 7.24, {vidrio: VID, marco: OSC, nx: 2, saliente: 0.05});
    }
  }

  // ---------- right rear wing with dark tiled roof ----------
  caja(15, 19.5, 0, 4.2, 4.6, 7.3, 'ladrillo', LAD);
  inclinado(15, 19.5, 4.2, 4.5, 5.1, 6.6, 'liso', 0x3c4658);
  inclinado(15, 19.5, 5.1, 6.6, 4.2, 7.3, 'liso', 0x3c4658);
  for (const x of [15, 19.5]) cuad([x, 4.2, 4.6], [x, 4.2, 7.3], [x, 5.1, 6.6], [x, 4.24, 4.6], 'ladrillo', LAD);
  for (let i = 0; i < 18; i++) {
    const x = 15.05 + i * 0.25;
    inclinado(x, x + 0.08, 4.23, 4.5, 5.13, 6.6, 'liso', i % 2 ? 0x7f8ca0 : 0x66738a);
  }
  caja(15, 19.5, 5.04, 5.15, 6.52, 6.68, 'ladrillo', 0x8a4a3a);
  for (let i = 0; i < 4; i++) caja(15.4 + i * 1.2, 15.48 + i * 1.2, 5.1, 5.42, 6.56, 6.64, 'metal', OSC);
  for (const x of [15.5, 17.5]) {
    ventana('frente', x, x + 1.4, 2.7, 3.8, 4.6, {vidrio: VID, marco: OSC, nx: 2});
    ventana('frente', x, x + 1.4, 0.4, 2.1, 4.6, {vidrio: VID, marco: OSC, nx: 2});
    ventana('fondo', x, x + 1.3, 2.6, 3.7, 7.24, {vidrio: VID, marco: OSC, nx: 2, saliente: 0.05});
  }
}
