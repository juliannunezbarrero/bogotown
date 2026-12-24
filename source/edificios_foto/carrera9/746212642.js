export const medidas = { ancho: 10.4, fondo: 21.4, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a5a40, BR2 = 0x6e3f30, OSC = 0x25211f, OLIVA = 0x6b6040, NAR = 0xd9622b;
  const BLANCO = 0xdcdad2, MARCO = 0x3a3632, CORT = 0xaeb8b8, LOSA = 0x85807a, PARDO = 0x5a4c3e;

  // vertical wall following a polyline [x, z]; "out" shifts it outwards
  const muro = (pts, y0, y1, out, mat, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
      const nx = dz / l * out, nz = -dx / l * out;
      cuad([a[0] + nx, y0, a[1] + nz], [b[0] + nx, y0, b[1] + nz],
           [b[0] + nx, y1, b[1] + nz], [a[0] + nx, y1, a[1] + nz], mat, col);
    }
  };
  // flat ring strip along the polyline
  const borde = (pts, y, out, inn, mat, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
      const nx = dz / l, nz = -dx / l;
      cuad([a[0] + nx * out, y, a[1] + nz * out], [b[0] + nx * out, y, b[1] + nz * out],
           [b[0] - nx * inn, y, b[1] - nz * inn], [a[0] - nx * inn, y, a[1] - nz * inn], mat, col);
    }
  };
  const arco = (cx, cz, r, g0, g1, n) => {
    const p = [];
    for (let i = 0; i <= n; i++) {
      const t = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      p.push([cx + r * Math.sin(t), cz - r * Math.cos(t)]);
    }
    return p;
  };
  const abanico = (cx, cz, pts, y, mat, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      cuad([cx, y, cz], [a[0], y, a[1]], [(a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2], [b[0], y, b[1]], mat, col);
    }
  };

  // ---------- MAIN VOLUMES ----------
  caja(0, 6.5, 0, 7.0, 4.6, 13, 'ladrillo', BR);
  caja(0, 4.3, 0, 7.0, 2.4, 4.6, 'ladrillo', BR);
  techo(0.6, 6.3, 4.6, 12.8, 7.02, 'concreto', LOSA);
  techo(0.6, 4.3, 2.4, 4.6, 7.02, 'concreto', LOSA);
  // parapets
  caja(0, 0.4, 7.0, 7.1, 2.4, 13, 'ladrillo', BR2);
  caja(0.4, 0.6, 7.0, 7.4, 1.65, 13, 'ladrillo', BR);
  caja(6.3, 6.5, 7.0, 7.4, 4.6, 13, 'ladrillo', BR);
  caja(0.6, 6.3, 7.0, 7.4, 12.8, 13, 'ladrillo', BR);

  // ---------- UPPER FLOOR, FRONT ----------
  caja(0, 0.4, 3.9, 7.1, 1.6, 2.4, 'ladrillo', BR);
  const frente = [[0.4, 1.6], [3.6, 1.6], [4.3, 2.4]];
  muro(frente, 3.9, 7.4, 0, 'ladrillo', BR);
  cuad([0.4, 3.9, 1.6], [3.6, 3.9, 1.6], [4.3, 3.9, 2.4], [0.4, 3.9, 2.4], 'concreto', PARDO);
  cuad([0.4, 7.02, 1.6], [3.6, 7.02, 1.6], [4.3, 7.02, 2.4], [0.4, 7.02, 2.4], 'concreto', LOSA);

  // curved brick volume
  const curva = arco(4.3, 4.6, 2.2, 0, 90, 15);
  muro(curva.slice(0, 9), 3.9, 7.4, 0, 'ladrillo', BR);
  muro(curva.slice(8, 15), 3.9, 4.6, 0, 'ladrillo', BR);
  muro(curva.slice(8, 15), 6.35, 7.4, 0, 'ladrillo', BR);
  muro(curva.slice(14, 16), 3.9, 7.4, 0, 'ladrillo', BR);
  abanico(4.3, 4.6, curva, 3.9, 'concreto', PARDO);
  abanico(4.3, 4.6, curva, 7.02, 'concreto', LOSA);
  // curved window, recessed
  const vc = curva.slice(8, 15);
  muro(vc, 4.6, 6.35, -0.14, 'vidrio', CORT);
  borde(vc, 4.6, 0.03, 0.16, 'concreto', 0x8a7a68);
  borde(vc, 6.35, 0, 0.16, 'liso', 0x6f7560);
  muro(vc, 4.6, 4.68, -0.1, 'metal', MARCO);
  muro(vc, 6.27, 6.35, -0.1, 'metal', MARCO);
  muro(vc, 5.2, 5.25, -0.1, 'metal', MARCO);
  const radial = (g, r0, r1, col, mat) => {
    const s = Math.sin(g * Math.PI / 180), c = Math.cos(g * Math.PI / 180);
    cuad([4.3 + r0 * s, 4.6, 4.6 - r0 * c], [4.3 + r1 * s, 4.6, 4.6 - r1 * c],
         [4.3 + r1 * s, 6.35, 4.6 - r1 * c], [4.3 + r0 * s, 6.35, 4.6 - r0 * c], mat, col);
  };
  radial(48, 2.04, 2.2, BR2, 'ladrillo');
  radial(84, 2.04, 2.2, BR2, 'ladrillo');
  muro(arco(4.3, 4.6, 2.2, 48, 50, 1), 4.6, 6.35, -0.09, 'metal', MARCO);
  muro(arco(4.3, 4.6, 2.2, 59, 61.5, 1), 4.6, 6.35, -0.09, 'metal', MARCO);
  muro(arco(4.3, 4.6, 2.2, 82, 84, 1), 4.6, 6.35, -0.09, 'metal', MARCO);

  // dark brick coping course
  const corona = frente.concat(curva.slice(1));
  muro(corona, 7.24, 7.4, 0.04, 'ladrillo', BR2);
  borde(corona, 7.4, 0.04, 0.18, 'ladrillo', BR2);
  borde(corona, 7.24, 0.04, 0, 'ladrillo', BR2);

  // big corner window with curtains
  ventana('frente', 1.75, 3.58, 4.5, 6.55, 1.6, {vidrio: CORT, marco: MARCO, grosor: 0.06});
  for (let i = 1; i < 12; i++) {
    const x = 1.8 + i * 0.146;
    pano('frente', x, x + 0.025, 4.58, 6.48, 1.575, 'liso', i % 2 ? 0x98a3a3 : 0xc6cccb);
  }
  const diag = [[3.6, 1.6], [4.3, 2.4]];
  muro(diag, 4.5, 6.55, 0.03, 'vidrio', CORT);
  muro(diag, 4.5, 4.57, 0.06, 'metal', MARCO);
  muro(diag, 6.48, 6.55, 0.06, 'metal', MARCO);
  muro([[3.6, 1.6], [3.65, 1.657]], 4.5, 6.55, 0.06, 'metal', MARCO);
  muro([[4.24, 2.331], [4.3, 2.4]], 4.5, 6.55, 0.06, 'metal', MARCO);
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    muro([[3.6 + 0.7 * t, 1.6 + 0.8 * t], [3.615 + 0.7 * t, 1.617 + 0.8 * t]], 4.57, 6.48, 0.045, 'liso', 0x98a3a3);
  }

  // round window
  const disco = (r, z, mat, col) => {
    const p = i => [1.15 + r * Math.cos(i * Math.PI / 8), 5.9 + r * Math.sin(i * Math.PI / 8), z];
    for (let i = 0; i < 16; i += 2) cuad([1.15, 5.9, z], p(i), p(i + 1), p(i + 2), mat, col);
  };
  disco(0.27, 1.585, 'ladrillo', BR2);
  disco(0.21, 1.57, 'vidrio', 0xa9b6ba);

  // SANTANDER sign box, projecting and rising above the parapet
  caja(1.75, 3.6, 6.72, 7.7, 1.3, 1.6, 'metal', 0x4b463c);
  pano('frente', 1.79, 3.56, 6.76, 7.66, 1.285, 'liso', 0xb5b184);
  const sello = (r, z, col) => {
    const p = i => [2.27 + r * Math.cos(i * Math.PI / 8), 7.21 + r * Math.sin(i * Math.PI / 8), z];
    for (let i = 0; i < 16; i += 2) cuad([2.27, 7.21, z], p(i), p(i + 1), p(i + 2), 'liso', col);
  };
  sello(0.41, 1.275, 0x8b8b6c);
  sello(0.36, 1.268, 0xa6a47c);
  aviso('frente', 1.84, 2.72, 7.08, 7.36, 1.258, 'SANTANDER', {fondo: 0x55564a, tinta: 0xd8d5b4});
  aviso('frente', 2.08, 2.46, 6.9, 7.03, 1.258, 'CAFÉ', {fondo: 0xa6a47c, tinta: 0x5c5d4e});

  // ---------- GROUND FLOOR: TERRACE WITH ORANGE MESH ----------
  caja(0, 0.08, 0, 4.2, 0.15, 2.4, 'ladrillo', BR2);
  pano('frente', 0.08, 4.28, 0, 3.9, 2.38, 'liso', OSC);
  techo(0.08, 3.75, 0.15, 2.38, 3.0, 'liso', OSC);
  pano('frente', 0.02, 3.72, 0, 3.0, 0.14, 'vidrio', 0x30312e);
  aviso('frente', 0.3, 3.5, 1.38, 1.6, 0.125, 'CAFE     RESTAURANTE', {fondo: 0x35342f, tinta: 0x8d8c84});
  for (let i = 1; i < 37; i++) pano('frente', i * 0.1, i * 0.1 + 0.012, 0.1, 3.0, 0.1, 'metal', 0x8d8b82);
  for (let j = 1; j < 30; j++) pano('frente', 0.05, 3.7, j * 0.1, j * 0.1 + 0.012, 0.098, 'metal', 0x8d8b82);
  const marcoNar = (a, b) => {
    caja(a, a + 0.08, 0, 3.05, 0.04, 0.14, 'metal', NAR);
    caja(b - 0.08, b, 0, 3.05, 0.04, 0.14, 'metal', NAR);
    caja(a, b, 2.97, 3.05, 0.04, 0.14, 'metal', NAR);
    caja(a, b, 1.1, 1.17, 0.04, 0.14, 'metal', NAR);
    caja(a, b, 0.05, 0.13, 0.04, 0.14, 'metal', NAR);
  };
  marcoNar(0.02, 1.79);
  marcoNar(1.8, 3.72);
  [0.08, 1.85, 3.62].forEach(x => caja(x, x + 0.1, 0, 4.15, 0.14, 0.24, 'metal', PARDO));
  [3.25, 3.45, 3.65, 3.85].forEach(y => caja(0.08, 3.72, y, y + 0.015, 0.17, 0.185, 'metal', 0x171717));

  // ---------- WHITE OBLIQUE WALL "AutoVitrina.co" ----------
  const W0 = [3.9, 0.3], D = [0.5026, 0.8645], N = [0.8645, -0.5026];
  cuad([3.9, 0, 0.3], [6.4, 0, 4.6], [6.4, 3.95, 4.6], [3.9, 3.95, 0.3], 'liso', BLANCO);
  cuad([3.9, 3.95, 0.3], [6.4, 3.95, 4.6], [4.3, 3.95, 4.6], [3.75, 3.95, 0.3], 'concreto', PARDO);
  caja(3.74, 3.9, 0, 4.15, 0.1, 0.3, 'metal', OLIVA);
  const P = (s, y) => [W0[0] + D[0] * s + N[0] * 0.03, y, W0[1] + D[1] * s + N[1] * 0.03];
  const trazo = (s0, y0, s1, y1) => {
    const ds = s1 - s0, dy = y1 - y0, l = Math.sqrt(ds * ds + dy * dy), h = 0.034;
    const a = -dy / l * h, b = ds / l * h;
    cuad(P(s0 + a, y0 + b), P(s1 + a, y1 + b), P(s1 - a, y1 - b), P(s0 - a, y0 - b), 'liso', 0x1d1d1f);
  };
  const O = [[0, 0, 0, 0.4], [0, 0.4, 0.24, 0.4], [0.24, 0.4, 0.24, 0], [0.24, 0, 0, 0]];
  const T = [[0.08, 0.56, 0.08, 0], [0, 0.4, 0.2, 0.4], [0.08, 0, 0.2, 0]];
  const I = [[0, 0, 0, 0.4], [0, 0.5, 0, 0.57]];
  const letras = [
    [0.42, [[0, 0, 0.2, 0.62], [0.2, 0.62, 0.4, 0]]],
    [0.24, [[0, 0.4, 0, 0], [0, 0, 0.24, 0], [0.24, 0, 0.24, 0.4]]],
    [0.2, T],
    [0.24, O],
    [0.4, [[0, 0.62, 0.2, 0], [0.2, 0, 0.4, 0.62]]],
    [0.02, I],
    [0.2, T],
    [0.16, [[0, 0, 0, 0.4], [0, 0.4, 0.16, 0.4]]],
    [0.02, I],
    [0.24, [[0, 0, 0, 0.4], [0, 0.4, 0.24, 0.4], [0.24, 0.4, 0.24, 0]]],
    [0.24, [[0, 0.4, 0.24, 0.4], [0.24, 0.4, 0.24, 0], [0.24, 0, 0, 0], [0, 0, 0, 0.22], [0, 0.22, 0.24, 0.22]]],
    [0.03, [[0, 0, 0, 0.07]]],
    [0.22, [[0.22, 0.4, 0, 0.4], [0, 0.4, 0, 0], [0, 0, 0.22, 0]]],
    [0.24, O]
  ];
  let s = 1.12;
  letras.forEach(L => {
    L[1].forEach(q => trazo(s + q[0], 3.13 + q[1], s + q[2], 3.13 + q[3]));
    s += L[0] + 0.105;
  });

  // ---------- GATE ----------
  caja(3.9, 4.02, 0, 3.1, 0.02, 0.16, 'metal', OLIVA);
  caja(7.58, 7.7, 0, 3.1, 0.02, 0.16, 'metal', OLIVA);
  caja(7.77, 7.93, 0, 4.15, 0.02, 0.18, 'metal', PARDO);
  [0.22, 1.02, 1.8, 2.6].forEach(y => caja(4.0, 7.8, y, y + 0.09, 0.09, 0.14, 'metal', OLIVA));
  for (let i = 0; i < 21; i++) {
    const x = 4.09 + i * 0.167;
    caja(x, x + 0.07, 0.08, 2.95, 0.05, 0.09, 'metal', 0x7a6e4b);
    cuad([x - 0.012, 2.95, 0.06], [x + 0.035, 3.09, 0.06], [x + 0.082, 2.95, 0.06], [x + 0.035, 2.88, 0.06], 'metal', 0x7a6e4b);
  }
  caja(5.76, 6.3, 2.18, 2.5, 0.025, 0.055, 'metal', 0x1f6b48);
  aviso('frente', 5.78, 6.28, 2.39, 2.48, 0.015, 'AVENIDA 9', {fondo: 0x1f6b48, tinta: 0xf0f0e8});
  aviso('frente', 5.78, 6.28, 2.27, 2.39, 0.015, '126A - 08', {fondo: 0x1f6b48, tinta: 0xf0f0e8});
  aviso('frente', 5.78, 6.28, 2.2, 2.27, 0.015, 'LOCAL 2', {fondo: 0x1f6b48, tinta: 0xf0f0e8});
  caja(4.09, 4.58, 1.6, 1.85, 0.025, 0.055, 'liso', 0xc8654c);
  for (let j = 0; j < 4; j++) pano('frente', 4.14, 4.53, 1.64 + j * 0.05, 1.655 + j * 0.05, 0.015, 'liso', 0xe3b7a4);

  // ---------- CANOPY ----------
  cuad([0, 4.3, -0.25], [7.95, 4.3, -0.25], [7.95, 4.46, 1.6], [0, 4.46, 1.6], 'metal', 0x99938a);
  cuad([4.0, 4.46, 1.6], [7.95, 4.46, 1.6], [7.95, 4.5, 2.4], [4.0, 4.5, 2.4], 'metal', 0xc3c9c8);
  cuad([6.0, 4.5, 2.4], [7.95, 4.5, 2.4], [7.95, 4.6, 4.6], [6.0, 4.6, 4.6], 'metal', 0xc3c9c8);
  for (let i = 0; i < 53; i++) {
    const x = i * 0.15;
    cuad([x, 4.32, -0.25], [x + 0.07, 4.32, -0.25], [x + 0.07, 4.48, 1.59], [x, 4.48, 1.59], 'metal', 0xb5afa5);
    pano('frente', x, x + 0.07, 4.27, 4.33, -0.25, 'metal', 0xb5afa5);
  }
  caja(0, 7.95, 4.08, 4.31, -0.12, 0.02, 'metal', PARDO);
  caja(0, 7.95, 4.1, 4.2, 0.02, 0.24, 'metal', PARDO);
  for (let i = 0; i < 6; i++) {
    const x = 0.1 + i * 1.55;
    caja(x, x + 0.08, 4.2, 4.33, 0.02, 1.6, 'metal', PARDO);
  }
  [6.6, 7.2, 7.85].forEach(x => caja(x, x + 0.07, 4.33, 4.47, 1.5, 4.6, 'metal', PARDO));
  caja(6.5, 7.95, 4.38, 4.5, 4.5, 4.6, 'metal', PARDO);
  caja(4.2, 7.95, 4.33, 4.45, 1.5, 1.6, 'metal', PARDO);
  caja(7.82, 7.92, 0, 4.4, 4.5, 4.6, 'metal', PARDO);

  // ---------- RIGHT REAR WING (lower, rounded corner) ----------
  caja(6.5, 8.3, 0, 6.0, 8.8, 13, 'ladrillo', BR);
  const c2 = arco(6.5, 8.8, 1.8, 0, 90, 10);
  muro(c2, 3.2, 6.25, 0, 'ladrillo', BR);
  muro(c2, 6.1, 6.25, 0.04, 'ladrillo', BR2);
  borde(c2, 6.25, 0.04, 0.18, 'ladrillo', BR2);
  abanico(6.5, 8.8, c2, 3.2, 'concreto', PARDO);
  abanico(6.5, 8.8, c2, 6.02, 'concreto', LOSA);
  const c3 = arco(6.5, 8.8, 1.45, 0, 90, 8);
  muro(c3, 0, 0.7, 0, 'ladrillo', BR2);
  muro(c3, 0.7, 2.5, 0, 'vidrio', 0x4a5558);
  muro(c3, 2.5, 3.2, 0, 'ladrillo', BR2);
  muro(c3, 0.7, 0.77, 0.03, 'metal', MARCO);
  muro(c3, 2.43, 2.5, 0.03, 'metal', MARCO);
  caja(8.12, 8.3, 6.0, 6.25, 8.8, 13, 'ladrillo', BR);
  caja(6.5, 8.12, 6.0, 6.25, 12.82, 13, 'ladrillo', BR);
  techo(6.5, 8.12, 8.8, 12.82, 6.02, 'concreto', LOSA);
  ventana('der', 9.4, 10.8, 4.2, 5.5, 8.3, {vidrio: 0x6f7f84, marco: MARCO, nx: 2});
  ventana('der', 11.3, 12.6, 4.2, 5.5, 8.3, {vidrio: 0x6f7f84, marco: MARCO, nx: 2});
  ventana('der', 9.4, 10.8, 1.0, 2.4, 8.3, {vidrio: 0x4a5558, marco: MARCO, nx: 2});
  ventana('der', 11.3, 12.6, 1.0, 2.4, 8.3, {vidrio: 0x4a5558, marco: MARCO, nx: 2});
  // main body, side facing the driveway
  ventana('der', 5.1, 6.5, 4.75, 6.3, 6.5, {vidrio: 0x8b989a, marco: MARCO, nx: 2});
  ventana('der', 5.1, 6.3, 0.9, 2.4, 6.5, {vidrio: 0x4a5558, marco: MARCO, nx: 2});

  // ---------- SINGLE-STOREY REAR ----------
  caja(0, 8.3, 0, 3.5, 13, 20.6, 'ladrillo', BR);
  techo(0.18, 8.12, 13, 20.42, 3.52, 'concreto', LOSA);
  caja(0, 0.18, 3.5, 3.8, 13, 20.6, 'ladrillo', BR2);
  caja(8.12, 8.3, 3.5, 3.8, 13, 20.6, 'ladrillo', BR2);
  caja(0.18, 8.12, 3.5, 3.8, 20.42, 20.6, 'ladrillo', BR2);
  ventana('fondo', 0.9, 2.5, 1.0, 2.5, 20.6, {vidrio: 0x5a676b, marco: MARCO, nx: 2});
  ventana('fondo', 5.6, 7.2, 1.0, 2.5, 20.6, {vidrio: 0x5a676b, marco: MARCO, nx: 2});
  caja(3.6, 4.6, 0, 2.3, 20.6, 20.65, 'metal', PARDO);
  ventana('der', 14.2, 15.8, 1.0, 2.5, 8.3, {vidrio: 0x5a676b, marco: MARCO, nx: 2});
  ventana('der', 17.4, 19.0, 1.0, 2.5, 8.3, {vidrio: 0x5a676b, marco: MARCO, nx: 2});
  ventana('fondo', 0.9, 2.5, 4.6, 6.1, 13, {vidrio: 0x7d8a8d, marco: MARCO, nx: 2});
  ventana('fondo', 3.9, 5.5, 4.6, 6.1, 13, {vidrio: 0x7d8a8d, marco: MARCO, nx: 2});

  // ---------- ROOFTOP ----------
  const tanque = arco(4.8, 6.2, 0.5, 0, 360, 12);
  muro(tanque, 7.0, 7.75, 0, 'liso', 0xc9c8c0);
  abanico(4.8, 6.2, tanque, 7.75, 'liso', 0xd6d5cd);
  caja(1.6, 2.8, 7.0, 7.35, 8.5, 9.7, 'concreto', 0x9a958c);
}
