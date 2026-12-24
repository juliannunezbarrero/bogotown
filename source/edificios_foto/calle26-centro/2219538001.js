export const medidas = { ancho: 16.4, fondo: 18.1, alto: 14 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 13.2, L = 11.3, P = 11.9;
  const BLANCO = 0xe9e9e5, GRIS = 0xc3c3bf, OSCURO = 0x5c6371, VERDE = 0x5f8c7a;
  const TECHO = 0x8b8780, NEGRO = 0x22242a, VID = 0x5b6b78, MARCO = 0x4a4d50;

  // ---------- MASSING ----------
  caja(2.2, 12.12, 0, H, 8.638, 13.6, 'liso', BLANCO);
  caja(0.65, 5.8, 0, H, 13.6, 17.2, 'liso', BLANCO);
  caja(8.1, 12.12, 0, H, 13.6, 17.6, 'liso', GRIS);
  caja(12.12, 15.2, 0, L, 5, 17.6, 'liso', GRIS);
  // right-hand bay: recessed ground floor, projecting upper floors
  caja(15.2, 15.9, 0, 2.9, 5.1, 17.6, 'concreto', 0x9b9b97);
  caja(15.2, 16.3, 2.9, 11.6, 5.1, 13, 'liso', OSCURO);
  caja(15.2, 16.3, 2.9, 11.6, 13, 17.6, 'liso', GRIS);
  // set-back penthouse behind the terrace
  caja(12.12, 14.6, L, 13, 5, 17, 'liso', GRIS);
  caja(12.12, 14.8, 13, 13.12, 4.8, 17.2, 'concreto', TECHO);

  // front wedge: projecting left wall, green return, long oblique mural wall
  const A = [2.2, 8.638], B = [5.2, 6.645], C = [5.59, 7.23], M = [12.12, 2.317], D = [15.2, 0];
  const muro = (p, q, y0, y1, col) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], 'liso', col);
  muro(A, B, 0, H, BLANCO);
  muro(B, C, 0, H, VERDE);
  muro(C, M, 0, H, BLANCO);
  muro(M, D, 0, P, BLANCO);
  muro(M, [12.12, 5], L, H, BLANCO);
  pano('der', 0, 5.1, 0, L, 15.2, 'liso', 0xd3d2cd);
  caja(15.03, 15.2, L, P, 0.2, 5.1, 'liso', 0xd3d2cd);
  cuad([2.2, H, 8.638], [5.2, H, 6.645], [5.59, H, 7.23], [5.59, H, 8.638], 'concreto', TECHO);
  cuad([5.59, H, 8.638], [5.59, H, 7.23], [12.12, H, 2.317], [12.12, H, 8.638], 'concreto', TECHO);
  cuad([12.12, L, 5], [12.12, L, 2.317], [15.2, L, 0], [15.2, L, 5], 'concreto', TECHO);
  techo(2.2, 12.12, 8.638, 13.6, H + 0.02, 'concreto', TECHO);
  techo(0.65, 5.8, 13.6, 17.2, H + 0.02, 'concreto', TECHO);
  techo(8.1, 12.12, 13.6, 17.6, H + 0.02, 'concreto', TECHO);

  // ---------- PAINTING ON OBLIQUE WALLS ----------
  const lienzo = (p, q) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], len = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / len, uz = dz / len;
    const pt = (u, v, o) => [p[0] + ux * u + uz * o, v, p[1] + uz * u - ux * o];
    const poli = (a, b, c, d, col, o, mat) =>
      cuad(pt(a[0], a[1], o), pt(b[0], b[1], o), pt(c[0], c[1], o), pt(d[0], d[1], o), mat || 'liso', col);
    const rect = (u0, u1, v0, v1, col, o, mat) => poli([u0, v0], [u1, v0], [u1, v1], [u0, v1], col, o, mat);
    const trazo = (u0, v0, u1, v1, w, col, o) => {
      const a = u1 - u0, b = v1 - v0, l = Math.sqrt(a * a + b * b);
      const nx = -b / l * w / 2, ny = a / l * w / 2, ex = a / l * w * 0.3, ey = b / l * w * 0.3;
      poli([u0 - ex + nx, v0 - ey + ny], [u1 + ex + nx, v1 + ey + ny],
           [u1 + ex - nx, v1 + ey - ny], [u0 - ex - nx, v0 - ey - ny], col, o);
    };
    const disco = (u, v, ru, rv, col, o) => {
      const k = 0.42;
      rect(u - ru, u + ru, v - rv * k, v + rv * k, col, o);
      poli([u - ru, v + rv * k], [u + ru, v + rv * k], [u + ru * k, v + rv], [u - ru * k, v + rv], col, o);
      poli([u - ru, v - rv * k], [u + ru, v - rv * k], [u + ru * k, v - rv], [u - ru * k, v - rv], col, o);
    };
    return { poli, rect, trazo, disco };
  };

  const m = lienzo(C, D);
  // worn eaves and weathered paint
  m.rect(0, 8.17, 13.02, H, 0x77716a, 0.02);
  m.rect(8.17, 12, 11.78, P, 0x77716a, 0.02);
  m.rect(3.0, 4.6, 12.5, 12.75, 0xd2d3cd, 0.015);
  m.disco(9.4, 10.1, 0.9, 0.3, 0xd9e2d5, 0.015);
  m.disco(10.9, 10.5, 0.7, 0.35, 0xd5dfd1, 0.015);
  // lower graffiti backdrop
  m.rect(0, 11.95, 0, 0.45, 0x6d7f86, 0.012);
  m.rect(0, 11.6, 0.45, 2.9, 0xb9c6cc, 0.012);
  m.rect(0, 7, 2.9, 4.8, 0xa7a3b4, 0.012);
  // dark hill
  m.poli([1.75, 7.1], [6.35, 7.1], [5.6, 8.2], [2.0, 8.1], 0x555660, 0.018);
  m.poli([2.0, 8.1], [5.6, 8.2], [4.6, 8.75], [2.9, 8.75], 0x555660, 0.018);
  // skull with hat
  m.disco(1.15, 5.8, 0.85, 0.9, 0x3c4452, 0.022);
  m.disco(1.15, 5.8, 0.75, 0.8, 0xdde3e8, 0.03);
  m.disco(0.85, 5.75, 0.18, 0.2, 0x3c4452, 0.038);
  m.disco(1.45, 5.75, 0.18, 0.2, 0x3c4452, 0.038);
  m.rect(0.75, 1.55, 5.15, 5.3, 0x3c4452, 0.038);
  m.trazo(0.25, 6.45, 2.05, 6.6, 0.3, 0x8e99a8, 0.038);
  m.poli([0.6, 6.6], [1.75, 6.7], [1.5, 7.45], [0.8, 7.4], 0xcdd5dd, 0.038);

  // block letters: dark outline first, then fill
  const LET = {
    K: [[0.1,0,0.1,1],[0.15,0.45,0.85,1],[0.35,0.6,0.9,0]],
    A: [[0.05,0,0.45,1],[0.45,1,0.9,0],[0.25,0.35,0.7,0.35]],
    V: [[0.05,1,0.45,0],[0.45,0,0.9,1]],
    I: [[0.45,0,0.45,1]],
    G: [[0.9,0.9,0.2,0.9],[0.15,0.9,0.15,0.1],[0.2,0.05,0.85,0.05],[0.85,0.05,0.85,0.45],[0.85,0.45,0.5,0.45]],
    E: [[0.1,0,0.1,1],[0.1,1,0.85,1],[0.1,0.5,0.7,0.5],[0.1,0,0.85,0]],
    P: [[0.1,0,0.1,1],[0.1,1,0.8,0.95],[0.8,0.95,0.8,0.5],[0.8,0.5,0.1,0.45]],
    R: [[0.1,0,0.1,1],[0.1,1,0.8,0.9],[0.8,0.9,0.75,0.5],[0.75,0.5,0.1,0.45],[0.35,0.45,0.9,0]],
    U: [[0.1,1,0.15,0],[0.15,0,0.85,0],[0.85,0,0.85,1]]
  };
  const palabra = (txt, u0, paso, v0, alto, w, borde, relleno, o) => {
    for (let pasada = 0; pasada < 2; pasada++)
      for (let i = 0; i < txt.length; i++) {
        const s = LET[txt[i]];
        for (let k = 0; k < s.length; k++) {
          const t = s[k], a = u0 + i * paso, g = paso * 0.92;
          m.trazo(a + t[0] * g, v0 + t[1] * alto, a + t[2] * g, v0 + t[3] * alto,
            pasada ? w : w + 0.2, pasada ? relleno : borde, o + pasada * 0.01);
        }
      }
  };
  // purple bubble pieces
  for (let i = 0; i < 4; i++) {
    m.disco(0.55 + i * 0.6, 4.35, 0.36, 0.42, 0x4b4463, 0.018);
    m.disco(0.55 + i * 0.6, 4.35, 0.27, 0.32, 0x9a8fb8, 0.026);
    m.disco(0.55 + i * 0.6, 3.35, 0.36, 0.42, 0x6b6880, 0.018);
    m.disco(0.55 + i * 0.6, 3.35, 0.27, 0.32, 0xc9c6d8, 0.026);
  }
  for (let i = 0; i < 5; i++) {
    m.disco(3.6 + i * 0.6, 3.9, 0.36, 0.5, 0x3f3e50, 0.018);
    m.disco(3.6 + i * 0.6, 3.9, 0.27, 0.4, 0x8d8aa3, 0.026);
  }
  m.rect(2.1, 6.2, 5.0, 7.0, 0x6e93c4, 0.02);
  palabra('EPA', 2.3, 1.32, 5.25, 1.55, 0.36, 0x27344c, 0xb4d2ea, 0.026);
  palabra('RIU', 6.9, 1.55, 3.35, 1.75, 0.42, NEGRO, 0xb6cbc6, 0.022);
  m.trazo(6.5, 5.5, 7.2, 4.9, 0.25, NEGRO, 0.024);
  m.trazo(11.0, 4.9, 11.6, 3.6, 0.25, NEGRO, 0.024);
  palabra('KAVIVAG', 0.55, 1.58, 0.5, 1.85, 0.42, NEGRO, 0xf3f4f3, 0.022);
  // red creature
  m.trazo(5.3, 3.1, 7.0, 3.15, 0.3, 0xb8433c, 0.045);
  m.trazo(5.8, 3.0, 5.6, 2.5, 0.12, 0xb8433c, 0.045);
  m.trazo(6.9, 3.1, 7.6, 2.4, 0.14, 0xb8433c, 0.045);
  m.trazo(6.5, 3.0, 7.0, 2.4, 0.12, 0xb8433c, 0.045);
  // plant
  for (let i = 0; i < 5; i++) m.trazo(6.65, 7.2, 6.25 + i * 0.2, 7.85 - Math.abs(i - 2) * 0.12, 0.08, 0x6f8b4c, 0.02);
  m.rect(6.6, 6.7, 6.2, 7.2, 0x76704e, 0.02);
  m.poli([6.6, 5.6], [7.5, 5.6], [7.35, 7.1], [7.0, 6.4], 0x7d858c, 0.016);
  // man with hat and pole
  m.poli([8.4, 5.6], [9.9, 5.6], [9.75, 7.1], [8.7, 7.2], 0x9a9150, 0.02);
  m.trazo(8.75, 7.0, 8.4, 7.9, 0.2, 0x9a9150, 0.02);
  m.trazo(8.0, 9.1, 8.9, 6.6, 0.07, 0x8a6f35, 0.028);
  m.disco(9.4, 7.5, 0.25, 0.35, 0x7c6a3c, 0.028);
  m.rect(8.95, 9.85, 7.75, 7.87, 0x8c8446, 0.036);
  m.rect(9.15, 9.65, 7.87, 8.2, 0x9a9150, 0.036);
  // child
  m.poli([9.85, 5.6], [10.6, 5.6], [10.5, 6.8], [9.95, 6.8], 0x8fb3b5, 0.03);
  m.disco(10.2, 7.1, 0.27, 0.35, 0x8a5a42, 0.036);
  m.disco(10.2, 7.38, 0.27, 0.16, 0x2d2422, 0.042);
  // woman
  m.poli([10.5, 5.6], [11.9, 5.6], [11.75, 6.5], [10.75, 6.6], 0x8f5c45, 0.028);
  m.rect(10.8, 11.65, 5.6, 6.2, 0xe6dcd8, 0.034);
  m.disco(11.15, 7.7, 0.52, 0.6, 0x2f2220, 0.03);
  m.disco(11.15, 7.4, 0.32, 0.5, 0x96604a, 0.036);
  // purple vertical tag at the corner
  m.rect(11.65, 11.98, 1.3, 4.3, 0x9a6cb4, 0.03);
  for (let i = 0; i < 5; i++) m.rect(11.71, 11.92, 1.5 + i * 0.55, 1.8 + i * 0.55, 0x3f2c55, 0.036);

  // small slot windows of the mural wall
  const ranuras = [[2.4,12.2],[0.4,9.6],[2.38,9.8],[4.6,10],[0.48,7.1],[2.5,7.25],[4.8,7.4],[2.9,4.75],[5.1,4.8]];
  for (const r of ranuras) {
    m.rect(r[0] - 0.36, r[0] + 0.36, r[1] - 0.23, r[1] + 0.23, 0x77736c, 0.046);
    m.rect(r[0] - 0.31, r[0] + 0.31, r[1] - 0.18, r[1] + 0.18, VID, 0.054, 'vidrio');
  }
  m.rect(0.42, 0.65, 7.9, 8.15, 0x3a3c3e, 0.03);

  // projecting left wall: cartoon mouse skull and graffiti base
  const k = lienzo(A, B);
  k.rect(0, 3.6, 13.0, H, 0x5e5a56, 0.02);
  k.disco(1.3, 10.1, 0.8, 0.25, 0xb9cfc3, 0.015);
  k.disco(1.9, 9.0, 0.9, 0.45, 0xb9cfc3, 0.015);
  k.disco(0.8, 7.85, 0.66, 0.68, NEGRO, 0.02);
  k.disco(2.8, 7.85, 0.66, 0.68, NEGRO, 0.02);
  k.disco(1.8, 6.4, 1.32, 1.4, NEGRO, 0.024);
  k.disco(0.8, 7.85, 0.52, 0.54, 0xf1f1ef, 0.03);
  k.disco(2.8, 7.85, 0.52, 0.54, 0xf1f1ef, 0.03);
  k.disco(1.8, 6.4, 1.18, 1.26, 0xf1f1ef, 0.034);
  k.disco(1.15, 6.15, 0.36, 0.4, NEGRO, 0.042);
  k.disco(2.05, 6.15, 0.36, 0.4, NEGRO, 0.042);
  k.disco(1.6, 5.65, 0.14, 0.16, NEGRO, 0.042);
  k.rect(1.2, 2.0, 5.25, 5.33, NEGRO, 0.042);
  k.rect(0, 3.6, 0, 4.8, 0x55736f, 0.015);
  k.rect(0, 3.6, 0.2, 1.5, 0x3d3f73, 0.022);
  for (let i = 0; i < 5; i++) {
    k.disco(0.4 + i * 0.7, 2.5, 0.33, 0.75, 0x26324a, 0.022);
    k.disco(0.4 + i * 0.7, 2.5, 0.24, 0.62, 0x6d9cc4, 0.03);
    k.disco(0.4 + i * 0.7, 0.85, 0.28, 0.45, i < 3 ? 0x7a78bd : 0xb5a94a, 0.03);
    k.disco(0.4 + i * 0.7, 4.0, 0.3, 0.35, 0xa5b7a2, 0.022);
  }

  // ---------- WINDOWS ----------
  const pisos = [3.75, 6.35, 8.95];
  for (const y of pisos) {
    // left side: wide + narrow window, blank return, one window in the rear volume
    const yi = y + 0.9;
    ventana('izq', 9.1, 11.1, yi, yi + 1.6, 2.2, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 11.9, 12.9, yi, yi + 1.4, 2.2, {vidrio: VID, marco: MARCO});
    ventana('izq', 14.3, 16.3, yi, yi + 1.5, 0.65, {vidrio: VID, marco: MARCO, nx: 2});
    // right facade, pale section by the mural corner
    ventana('der', 0.9, 2.6, y, y + 1.45, 15.2, {vidrio: VID, marco: 0x3c3f43, nx: 2, ny: 2});
    ventana('der', 3.0, 4.7, y, y + 1.45, 15.2, {vidrio: VID, marco: 0x3c3f43, nx: 2, ny: 2});
    // dark projecting bay, including its street-facing return
    ventana('frente', 15.26, 16.26, y - 0.45, y + 1.65, 5.1, {vidrio: VID, marco: 0x3c3f43, grosor: 0.05, ny: 2});
    ventana('der', 5.5, 8.8, y - 0.1, y + 1.5, 16.3, {vidrio: VID, marco: 0x3c3f43, nx: 4});
    ventana('der', 9.3, 12.6, y - 0.1, y + 1.5, 16.3, {vidrio: VID, marco: 0x3c3f43, nx: 4});
    ventana('der', 13.7, 16.9, y, y + 1.45, 16.3, {vidrio: VID, marco: MARCO, nx: 3});
    // inferred rear windows
    for (let i = 0; i < 3; i++)
      ventana('fondo', 8.9 + i * 2.5, 10.6 + i * 2.5, y, y + 1.4, 17.6, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 1.3, 2.8, y, y + 1.4, 17.2, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 3.6, 5.1, y, y + 1.4, 17.2, {vidrio: VID, marco: MARCO, nx: 2});
  }
  // floor lines on the bay
  for (const y of [2.9, 5.55, 8.15, 10.75])
    pano('der', 5.1, 13, y, y + 0.12, 16.32, 'liso', 0x747b88);

  // glazed penthouse
  ventana('frente', 12.2, 14.52, L + 0.12, 12.92, 5, {vidrio: VID, marco: MARCO, nx: 3});
  for (let i = 0; i < 5; i++)
    ventana('der', 5.2 + i * 2.35, 7.35 + i * 2.35, L + 0.35, 12.85, 14.6, {vidrio: VID, marco: MARCO, nx: 2});
  baranda('der', 0.4, 5, P, 15.12, {alto: 0.45, color: 0x55585c, cada: 0.6});
  baranda('der', 5.2, 17.4, 11.6, 16.2, {alto: 0.6, color: 0x55585c, cada: 0.6});

  // ---------- RIGHT GROUND FLOOR: slatted garage gates and entrance ----------
  const porton = (z0, z1, p) => {
    pano('der', z0, z1, 0.1, 2.45, p + 0.02, 'metal', 0x3f4144);
    for (let i = 0; i < 9; i++)
      pano('der', z0 + 0.05, z1 - 0.05, 0.2 + i * 0.25, 0.32 + i * 0.25, p + 0.035, 'metal', 0x8b8d8d);
  };
  porton(0.7, 2.6, 15.2);
  porton(2.9, 4.8, 15.2);
  porton(5.6, 8.6, 15.9);
  porton(11, 14, 15.9);
  ventana('der', 9.2, 10.4, 0.05, 2.4, 15.9, {vidrio: VID, marco: 0x3c3f43, nx: 2});
  ventana('der', 14.6, 16.9, 1.0, 2.3, 15.9, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- ROOF DETAILS ----------
  caja(8.6, 11, H, 13.75, 10, 12.6, 'concreto', 0xa5a39d);
  caja(11.75, 11.81, H, 13.8, 3.6, 3.66, 'metal', 0x77797b);
  cuad([11.45, 13.6, 3.55], [12.05, 13.6, 3.55], [12.05, 13.95, 3.8], [11.45, 13.95, 3.8], 'metal', 0xc4c6c6);
}
