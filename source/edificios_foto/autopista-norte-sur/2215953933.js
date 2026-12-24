export const medidas = { ancho: 13.0, fondo: 60.4, alto: 16.2 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e5e0, JUNTA = 0xbdbcb7, ROJO = 0xcf2030, ROJO2 = 0xb51a29;
  const NAVY = 0x24264a, TINTA = 0xffffff, GRIS = 0xa9abab, GRIS2 = 0x85888a;
  const ZOCALO = 0x9b9c9b, OSCURO = 0x22262a, MURO = 0xc3c0b8, CUB = 0x9ba0a1;

  // ---------- MASSING ----------
  // front body, with the open workshop entrance left as a real recess
  caja(0.03, 4.8, 0, 5, 0.35, 1.6, 'liso', BLANCO);
  caja(8.3, 12.97, 0, 5, 0.35, 1.6, 'liso', BLANCO);
  caja(4.8, 8.3, 3.2, 5, 0.35, 1.6, 'liso', BLANCO);
  // tall parapet block behind the red sign
  caja(0.03, 12.97, 5, 8.8, 0, 1.6, 'concreto', 0xd9d7cf);
  // long workshop hall
  caja(0.06, 12.94, 0, 6.2, 1.6, 60.2, 'concreto', MURO);

  // ---------- HALL ROOF ----------
  const eave = 6.2, ridge = 7.7, zA = 1.6, zB = 60.0;
  cuad([0.06, eave, zA], [6.5, ridge, zA], [6.5, ridge, zB], [0.06, eave, zB], 'metal', CUB);
  cuad([12.94, eave, zA], [6.5, ridge, zA], [6.5, ridge, zB], [12.94, eave, zB], 'metal', CUB);
  const yr = x => eave + (ridge - eave) * (x < 6.5 ? (x - 0.06) / 6.44 : (12.94 - x) / 6.44);
  function faja(xa, xb, z0, z1, mat, col, d){
    cuad([xa, yr(xa) + d, z0], [xb, yr(xb) + d, z0], [xb, yr(xb) + d, z1], [xa, yr(xa) + d, z1], mat, col);
  }
  for (let i = 1; i < 49; i++) {
    const z = zA + i * 1.19;
    faja(0.1, 6.5, z, z + 0.06, 'metal', 0x7f8587, 0.02);
    faja(6.5, 12.9, z, z + 0.06, 'metal', 0x7f8587, 0.02);
  }
  for (let i = 0; i < 7; i++) {
    const z = 6 + i * 7.6;
    faja(1.6, 5.2, z, z + 1.1, 'vidrio', 0xb9c9cc, 0.035);
    faja(7.8, 11.4, z, z + 1.1, 'vidrio', 0xb9c9cc, 0.035);
  }
  caja(6.3, 6.7, 7.62, 7.78, zA, zB, 'metal', 0x8a9092);

  // ---------- SIDE PARTY WALLS ----------
  for (let i = 0; i < 11; i++) {
    const z = 1.7 + i * 5.8;
    caja(0, 0.1, 0, 6.2, z, z + 0.35, 'concreto', 0xb2afa7);
    caja(12.9, 13, 0, 6.2, z, z + 0.35, 'concreto', 0xb2afa7);
  }
  caja(0, 0.2, 6.05, 6.35, 1.6, 60.2, 'concreto', 0xaaa8a1);
  caja(12.8, 13, 6.05, 6.35, 1.6, 60.2, 'concreto', 0xaaa8a1);
  // weathering on the exposed parapet ends
  for (let i = 0; i < 5; i++) {
    const z = 0.12 + i * 0.29, h = 0.6 + ((i * 7) % 4) * 0.35;
    pano('izq', z, z + 0.14, 8.75 - h, 8.75, 0.015, 'concreto', 0xb4b2a9);
    pano('der', z, z + 0.14, 8.75 - h, 8.75, 12.985, 'concreto', 0xb4b2a9);
  }

  // ---------- BACK ----------
  caja(0, 13, 6.1, 7.95, 60.0, 60.25, 'concreto', MURO);
  caja(0, 13, 7.9, 8.02, 59.95, 60.3, 'concreto', 0xa5a39c);
  rejilla(0.8, 12.2, 3.9, 5.2, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 60.2, {vidrio: 0x4d5a60, marco: 0x8b8f90, nx: 3, ny: 2});
  }, {margenX: 0.3, margenY: 0});
  pano('fondo', 4.6, 8.4, 0, 3.3, 60.22, 'metal', GRIS);
  for (let y = 0.15; y < 3.25; y += 0.2) pano('fondo', 4.6, 8.4, y, y + 0.025, 60.235, 'metal', GRIS2);
  caja(10.2, 11.2, 0, 2.2, 60.15, 60.26, 'metal', 0x6d7274);

  // ---------- FACADE FRAME ----------
  const cols = [[0, 0.5], [4.1, 4.8], [8.3, 9.0], [12.3, 13]];
  for (const [a, b] of cols) {
    caja(a, b, 0, 5, 0, 0.4, 'liso', BLANCO);
    for (let y = 0.75; y < 4.9; y += 0.75) pano('frente', a, b, y, y + 0.02, -0.008, 'liso', JUNTA);
  }
  // beam / sill between the ground floor and the louvres
  caja(0.5, 4.1, 3.2, 3.8, 0.04, 0.4, 'liso', BLANCO);
  caja(4.8, 8.3, 3.2, 3.8, 0.04, 0.4, 'liso', BLANCO);
  caja(9.0, 12.3, 0, 3.8, 0.08, 0.4, 'liso', BLANCO);
  caja(0.5, 4.1, 3.74, 3.82, -0.03, 0.3, 'liso', 0xd6d5d0);
  caja(4.8, 8.3, 3.74, 3.82, -0.03, 0.3, 'liso', 0xd6d5d0);
  caja(9.0, 12.3, 3.74, 3.82, 0, 0.3, 'liso', 0xd6d5d0);
  for (let y = 1.5; y < 3.7; y += 0.75) pano('frente', 9.0, 12.3, y, y + 0.02, 0.07, 'liso', JUNTA);

  // louvred clerestory: dark glazing behind sloping metal blades
  function persiana(a, b){
    pano('frente', a, b, 3.82, 5, 0.33, 'vidrio', 0x3a4145);
    for (let i = 0; i < 10; i++) {
      const y = 3.84 + i * 0.115;
      inclinado(a, b, y, 0.17, y + 0.075, 0.31, 'metal', 0x858a8c);
      pano('frente', a, b, y - 0.012, y + 0.018, 0.168, 'metal', 0x9da1a2);
    }
    caja(a, a + 0.05, 3.8, 5, 0.13, 0.35, 'metal', 0x777c7e);
    caja(b - 0.05, b, 3.8, 5, 0.13, 0.35, 'metal', 0x777c7e);
  }
  persiana(0.5, 2.25);
  caja(2.25, 2.35, 3.8, 5, 0.1, 0.36, 'liso', BLANCO);
  persiana(2.35, 4.1);
  persiana(4.8, 8.3);
  persiana(9.0, 10.95);
  caja(10.95, 11.05, 3.8, 5, 0.1, 0.36, 'liso', BLANCO);
  persiana(11.05, 12.3);

  // ---------- GROUND FLOOR ----------
  // line in the facade plane
  function linea(x0, y0, x1, y1, w, z, col){
    const dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / L * w / 2, ny = dx / L * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  }
  function trazo(pts, w, z, col){
    for (let i = 0; i < pts.length - 1; i++) linea(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, z, col);
  }
  // left bay: closed roller shutter
  caja(0.5, 4.1, 0, 3.2, 0.25, 0.4, 'metal', 0xb7b9b8);
  for (let i = 1; i < 25; i++) pano('frente', 0.56, 4.04, i * 0.127, i * 0.127 + 0.025, 0.24, 'metal', 0x8e9192);
  caja(0.5, 0.57, 0, 3.2, 0.18, 0.3, 'metal', GRIS2);
  caja(4.03, 4.1, 0, 3.2, 0.18, 0.3, 'metal', GRIS2);
  caja(0.5, 4.1, 0, 0.1, 0.2, 0.3, 'metal', GRIS2);
  // blue graffiti on the shutter
  const AZ = 0x5f9fc4;
  trazo([[0.8, 1.0], [1.2, 1.5], [1.1, 0.8], [1.6, 1.4], [1.5, 0.7], [2.0, 1.6], [2.3, 1.8], [2.6, 1.6], [2.4, 1.0], [2.0, 0.9]], 0.035, 0.225, AZ);
  trazo([[1.7, 1.5], [2.0, 1.9], [2.5, 2.0], [2.9, 1.6], [2.7, 1.0], [3.2, 1.4], [3.1, 0.8], [3.8, 1.1]], 0.035, 0.225, AZ);
  trazo([[0.7, 0.8], [1.6, 1.0], [2.6, 0.8], [3.6, 0.95]], 0.03, 0.225, AZ);

  // centre bay: open entrance (deep recess, dark back)
  pano('frente', 4.8, 7.7, 0, 3.2, 1.57, 'vidrio', OSCURO);
  techo(4.8, 7.7, 0.35, 1.57, 0.02, 'concreto', 0x55575a);
  pano('der', 0.4, 1.57, 0, 3.2, 4.815, 'liso', 0x6c6e70);
  caja(4.8, 7.7, 2.98, 3.2, 0.2, 0.5, 'metal', GRIS2);
  caja(4.8, 4.87, 0, 3.2, 0.18, 0.4, 'metal', GRIS2);
  // narrow metal leaf beside the entrance
  caja(7.7, 8.3, 0, 3.2, 0.25, 1.6, 'metal', 0xaeb1b1);
  for (let i = 1; i < 25; i++) pano('frente', 7.78, 8.3, i * 0.127, i * 0.127 + 0.025, 0.24, 'metal', 0x8e9192);
  caja(7.68, 7.77, 0, 3.2, 0.17, 0.35, 'metal', 0xc9cbca);

  // address plate
  caja(5.95, 7.55, 3.13, 3.79, -0.02, 0.06, 'liso', TINTA);
  aviso('frente', 5.98, 7.52, 3.53, 3.76, -0.035, 'AUTOPISTA NORTE', {fondo: 0xc92a35, tinta: TINTA});
  aviso('frente', 5.98, 7.52, 3.16, 3.53, -0.035, '128 A-21', {fondo: 0xc92a35, tinta: TINTA});
  // small yellow notice on the column
  pano('frente', 4.3, 4.58, 1.95, 2.25, -0.012, 'liso', 0xe3d47a);

  // right bay: grey dado, poster and graffiti
  caja(9.0, 12.3, 0, 1.3, 0.05, 0.12, 'concreto', ZOCALO);
  pano('frente', 8.3, 9.0, 0, 1.3, -0.012, 'concreto', ZOCALO);
  pano('frente', 12.3, 13, 0, 1.3, -0.012, 'concreto', ZOCALO);
  caja(10.35, 11.7, 1.42, 3.05, 0.02, 0.1, 'metal', 0xa8aaaa);
  pano('frente', 10.41, 11.64, 1.48, 2.99, 0.01, 'liso', 0xb3262f);
  aviso('frente', 10.43, 11.62, 2.55, 2.96, 0.0, 'Detailing', {fondo: 0x3a2024, tinta: TINTA});
  cuad([10.45, 1.75, 0], [11.6, 1.6, 0], [11.6, 2.1, 0], [10.7, 2.35, 0], 'liso', 0xd9544f);
  cuad([10.8, 2.1, -0.008], [11.5, 1.98, -0.008], [11.4, 2.3, -0.008], [10.95, 2.4, -0.008], 'liso', 0x2c2427);
  pano('frente', 10.5, 11.1, 1.53, 1.66, -0.008, 'liso', 0xe9e4df);
  const NG = 0x34363a;
  trazo([[9.1, 0.65], [9.2, 1.15], [9.5, 1.2], [9.6, 0.9], [9.75, 0.65], [9.4, 0.75], [9.1, 0.65]], 0.035, 0.035, NG);
  trazo([[9.3, 1.05], [9.35, 0.8], [9.5, 1.05], [9.55, 0.8]], 0.03, 0.035, NG);
  for (let i = 0; i < 9; i++) {
    const x = 10.05 + i * 0.24, k = (i * 5) % 3;
    trazo([[x, 0.8], [x + 0.02, 1.12], [x + 0.15, 1.05 - k * 0.05], [x + 0.03, 0.96], [x + 0.16, 0.8 + k * 0.03]], 0.03, 0.035, NG);
    if (i < 7) trazo([[x + 0.2, 0.35], [x + 0.22, 0.65], [x + 0.34, 0.5 + k * 0.05], [x + 0.36, 0.35]], 0.03, 0.035, NG);
  }

  // ---------- BIG RED SIGN ----------
  caja(0, 13, 5, 8.95, -0.55, 0, 'liso', ROJO);
  caja(0, 13, 8.9, 8.98, -0.57, 0.08, 'metal', 0xb92431);
  pano('frente', 0, 13, 5, 5.04, -0.558, 'liso', ROJO2);
  for (let i = 1; i < 6; i++) pano('frente', i * 2.167, i * 2.167 + 0.015, 5.04, 8.9, -0.555, 'liso', ROJO2);
  pano('frente', 0, 13, 7.55, 7.565, -0.555, 'liso', ROJO2);

  // lettering
  const zt = -0.565, zl = -0.585;
  aviso('frente', 1.35, 3.15, 5.58, 5.94, zt, 'LAVADO', {fondo: ROJO, tinta: TINTA});
  aviso('frente', 1.35, 3.15, 5.24, 5.58, zt, 'A PRESIÓN', {fondo: ROJO, tinta: TINTA});
  aviso('frente', 4.45, 9.1, 6.08, 7.42, zt, 'MOTOR', {fondo: ROJO, tinta: NAVY});
  aviso('frente', 9.12, 10.5, 6.1, 6.85, zt, 'INC', {fondo: ROJO, tinta: TINTA});
  aviso('frente', 4.45, 6.35, 5.52, 5.95, zt, 'DETAILING,', {fondo: ROJO, tinta: TINTA});
  aviso('frente', 6.38, 10.5, 5.52, 5.95, zt, 'LÁMINA Y PINTURA EXPRESS', {fondo: ROJO, tinta: NAVY});

  // speedometer: arc that thickens to the right, ticks and needle
  const gx = 7.7, gy = 6.98, R = 1.6, N = 26;
  const pt = (t, r) => [gx + Math.cos(t) * r, gy + Math.sin(t) * r, zl];
  const t0 = 2.83, t1 = 0.27;
  for (let i = 0; i < N; i++) {
    const u = i / N, v = (i + 1) / N;
    const a = t0 + (t1 - t0) * u, b = t0 + (t1 - t0) * v;
    cuad(pt(a, R), pt(b, R), pt(b, R - 0.03 - 0.2 * v), pt(a, R - 0.03 - 0.2 * u), 'liso', TINTA);
  }
  for (let i = 0; i < 8; i++) {
    const a = 2.6 - i * 0.29;
    const p = pt(a, 1.28), q = pt(a, 1.1);
    linea(p[0], p[1], q[0], q[1], 0.06, zl, TINTA);
  }
  cuad([7.78, 7.45, zl], [7.92, 7.45, zl], [8.32, 8.0, zl], [8.29, 8.02, zl], 'liso', NAVY);

  // car-wash logo: car outline, drop, foam and bubbles
  function aro(cx, cy, r, w, n){
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const f = (t, s) => [cx + Math.cos(t) * s, cy + Math.sin(t) * s, zl];
      cuad(f(a, r), f(b, r), f(b, r - w), f(a, r - w), 'liso', TINTA);
    }
  }
  trazo([[1.2, 6.62], [1.38, 6.72], [1.55, 7.02], [1.85, 7.08], [2.45, 7.08], [2.72, 7.0], [2.92, 6.72], [3.1, 6.62]], 0.05, zl, TINTA);
  trazo([[1.38, 6.72], [2.15, 6.77], [2.92, 6.72]], 0.04, zl, TINTA);
  trazo([[1.2, 6.62], [1.16, 6.38], [1.3, 6.16], [2.15, 6.1], [2.95, 6.16], [3.12, 6.38], [3.1, 6.62]], 0.05, zl, TINTA);
  trazo([[1.25, 6.55], [1.6, 6.46], [1.55, 6.38], [1.28, 6.42]], 0.035, zl, TINTA);
  trazo([[3.05, 6.55], [2.7, 6.46], [2.75, 6.38], [3.02, 6.42]], 0.035, zl, TINTA);
  trazo([[1.65, 6.28], [2.15, 6.24], [2.65, 6.28]], 0.035, zl, TINTA);
  trazo([[1.5, 7.62], [1.32, 7.28], [1.34, 7.1], [1.5, 7.0], [1.68, 7.12], [1.68, 7.28], [1.5, 7.62]], 0.045, zl, TINTA);
  trazo([[0.95, 6.35], [1.05, 6.45], [1.16, 6.38]], 0.04, zl, TINTA);
  trazo([[0.95, 6.2], [1.1, 6.05], [1.25, 6.1], [1.3, 5.95], [1.22, 5.75]], 0.04, zl, TINTA);
  const burb = [[2.02, 7.72, 0.21], [2.42, 7.98, 0.19], [2.55, 7.62, 0.17], [2.28, 7.42, 0.14], [1.9, 7.3, 0.11],
                [2.62, 7.25, 0.13], [2.85, 7.4, 0.09], [3.02, 7.0, 0.13], [3.27, 6.8, 0.08], [3.25, 6.5, 0.06], [1.75, 7.5, 0.07]];
  for (const [x, y, r] of burb) aro(x, y, r, 0.035, 12);

  // ---------- ROOF OF THE FRONT BLOCK AND MAST ----------
  techo(0.05, 12.95, 0.08, 1.58, 8.815, 'concreto', 0xa7a59e);
  caja(0.03, 12.97, 8.78, 8.92, 1.45, 1.6, 'concreto', 0xcfcdc5);
  const mx = 6.7, mz = 0.8, B = 0xe4e6e6;
  caja(mx - 0.2, mx + 0.2, 8.78, 8.88, mz - 0.2, mz + 0.2, 'metal', GRIS2);
  caja(mx - 0.06, mx + 0.06, 8.8, 12.4, mz - 0.06, mz + 0.06, 'metal', B);
  caja(mx - 0.04, mx + 0.04, 12.4, 16.2, mz - 0.04, mz + 0.04, 'metal', B);
  const patas = [[-0.95, -0.55], [0.95, -0.55], [0, 0.65]];
  for (const [dx, dz] of patas) {
    const x = mx + dx, z = mz + dz, w = 0.035, yb = 8.8, yt = 9.95;
    cuad([x - w, yb, z], [x + w, yb, z], [mx + w, yt, mz], [mx - w, yt, mz], 'metal', 0xb9bdbe);
    cuad([x, yb, z - w], [x, yb, z + w], [mx, yt, mz + w], [mx, yt, mz - w], 'metal', 0xb9bdbe);
    caja(x - 0.09, x + 0.09, 8.78, 8.85, z - 0.09, z + 0.09, 'metal', GRIS2);
  }
  // small floodlight at the left corner of the parapet
  caja(0.1, 0.16, 8.8, 9.12, 0.15, 0.21, 'metal', GRIS2);
  caja(0.04, 0.26, 9.08, 9.24, 0.05, 0.25, 'metal', 0xd5d7d7);
}
