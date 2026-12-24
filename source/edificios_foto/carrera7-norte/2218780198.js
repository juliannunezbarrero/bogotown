export const medidas = { ancho: 48.5, fondo: 76.6, alto: 11.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const WHITE = 0xeceef0, PANEL = 0xe4e7ea, JOINT = 0xb4b9be, BLACK = 0x23272b;
  const STONE = 0x9a8d78, GREY = 0x8f979e, ROOF = 0xa9afb3, GLASS = 0x71818c, GLASS2 = 0x414c55;
  const B = 1.6, SOF = 7.5, TOP = 10.8;

  // ---------- TOYOTA SHOWROOM ----------
  const X0 = 35.5, X1 = 48.3, ZB = 14.8;
  const gx0 = 35.85, gx1 = 47.95, gz = 0.35;
  caja(gx0 - 0.1, gx1 + 0.1, 0, B, gz - 0.1, 14.7, 'concreto', STONE);
  caja(gx0, gx1, B, SOF, gz, 14.7, 'liso', BLACK);
  caja(X0, X1, SOF, 10.3, 0, ZB, 'liso', WHITE);
  // parapet
  caja(X0, X1, 10.3, TOP, 0, 0.25, 'liso', WHITE);
  caja(X0, X1, 10.3, TOP, ZB - 0.25, ZB, 'liso', WHITE);
  caja(X0, X0 + 0.25, 10.3, TOP, 0.25, ZB - 0.25, 'liso', WHITE);
  caja(X1 - 0.25, X1, 10.3, TOP, 0.25, ZB - 0.25, 'liso', WHITE);
  techo(X0 + 0.25, X1 - 0.25, 0.25, ZB - 0.25, 10.32, 'concreto', 0x9b9d9e);
  caja(39, 41, 10.3, 10.75, 8, 10, 'metal', 0xb9bec2);
  caja(43, 45, 10.3, 10.75, 8, 10, 'metal', 0xb9bec2);

  // front curtain wall: two groups of six bays, darker lower row
  const mid = (gx0 + gx1) / 2, YM = 4.4;
  const groups = [[gx0 + 0.15, mid - 0.1], [mid + 0.1, gx1 - 0.15]];
  for (const [a, b] of groups) {
    ventana('frente', a, b, YM, SOF - 0.05, gz, {vidrio: GLASS, marco: BLACK, grosor: 0.06, nx: 6, ny: 1});
    ventana('frente', a, b, B + 0.05, YM, gz, {vidrio: GLASS2, marco: BLACK, grosor: 0.06, nx: 6, ny: 2});
  }
  for (const x of [gx0, mid - 0.1, gx1 - 0.2])
    caja(x, x + 0.2, B, SOF, gz - 0.15, gz + 0.05, 'metal', BLACK);
  // side curtain walls
  ventana('izq', gz + 0.15, 12.95, YM, SOF - 0.05, gx0, {vidrio: GLASS, marco: BLACK, grosor: 0.06, nx: 10, ny: 1});
  ventana('izq', gz + 0.15, 12.95, B + 0.05, YM, gx0, {vidrio: GLASS2, marco: BLACK, grosor: 0.06, nx: 10, ny: 2});
  ventana('der', gz + 0.15, 9.5, YM, SOF - 0.05, gx1, {vidrio: GLASS, marco: BLACK, grosor: 0.06, nx: 7, ny: 1});
  ventana('der', gz + 0.15, 9.5, B + 0.05, YM, gx1, {vidrio: GLASS2, marco: BLACK, grosor: 0.06, nx: 7, ny: 2});
  pano('der', 9.6, 14.7, B, SOF, gx1 + 0.02, 'liso', WHITE);
  pano('fondo', 43.4, gx1, B, SOF, 14.72, 'liso', WHITE);

  // cladding joints on the fascia
  const YJ = 9.15;
  for (let i = 1; i < 6; i++) {
    const x = X0 + (X1 - X0) * i / 6;
    pano('frente', x - 0.015, x + 0.015, SOF, TOP, -0.01, 'liso', JOINT);
  }
  for (let i = 1; i < 6; i++) {
    const z = ZB * i / 6;
    pano('izq', z - 0.015, z + 0.015, SOF, TOP, X0 - 0.01, 'liso', JOINT);
    pano('der', z - 0.015, z + 0.015, SOF, TOP, X1 + 0.01, 'liso', JOINT);
  }
  pano('frente', X0, X1, YJ - 0.015, YJ + 0.015, -0.01, 'liso', JOINT);
  pano('izq', 0, ZB, YJ - 0.015, YJ + 0.015, X0 - 0.01, 'liso', JOINT);
  pano('der', 0, ZB, YJ - 0.015, YJ + 0.015, X1 + 0.01, 'liso', JOINT);

  // sign boxes
  for (const [a, b] of [[36.7, 41.9], [43.1, 47.2]]) {
    caja(a, b, 8.15, 10.15, -0.15, 0.02, 'liso', 0xf3f4f5);
    caja(a - 0.07, a, 8.1, 10.15, -0.17, 0.02, 'metal', 0x858c92);
    caja(a - 0.07, b, 8.08, 8.15, -0.17, 0.02, 'metal', 0x858c92);
  }
  aviso('frente', 38.75, 41.75, 8.65, 9.65, -0.17, 'TOYOTA', {fondo: 0xf3f4f5, tinta: 0xc4202b});
  const ring = (cx, cy, rx, ry, t, z) => {
    const n = 24;
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const pt = (q, k) => [cx + (rx - k) * Math.cos(q), cy + (ry - k) * Math.sin(q), z];
      cuad(pt(a, 0), pt(b, 0), pt(b, t), pt(a, t), 'metal', 0x858b91);
    }
  };
  ring(37.75, 9.15, 0.88, 0.62, 0.11, -0.17);
  ring(37.75, 9.36, 0.62, 0.24, 0.08, -0.175);
  ring(37.75, 9.12, 0.27, 0.54, 0.08, -0.18);

  // ---------- WHITE SIDE BLOCK BEHIND THE SHOWROOM ----------
  const RT = 9.6;
  caja(33.6, 43.3, 0, RT, 13, 26.9, 'liso', PANEL);
  caja(33.6, 43.3, RT, RT + 0.12, 14.8, 26.9, 'liso', WHITE);
  techo(33.9, 43, 15, 26.6, RT + 0.14, 'concreto', 0x9b9d9e);
  pano('frente', 33.6, 35.5, 6.4, 6.43, 12.99, 'liso', JOINT);
  pano('izq', 13, 26.9, 6.4, 6.43, 33.59, 'liso', JOINT);
  for (let i = 1; i < 5; i++) {
    const z = 13 + 13.9 * i / 5;
    pano('izq', z - 0.015, z + 0.015, B, RT, 33.59, 'liso', JOINT);
  }
  pano('izq', 13, 26.9, 0, B, 33.58, 'concreto', 0x9da1a3);
  pano('frente', 33.6, 35.75, 0, B, 12.98, 'concreto', 0x9da1a3);
  ventana('izq', 14.2, 16.6, B, 4.9, 33.6, {vidrio: GLASS2, marco: BLACK, nx: 2, ny: 2});
  ventana('izq', 19.5, 24, B + 1, 4.6, 33.6, {vidrio: GLASS2, marco: BLACK, nx: 4, ny: 1});

  // ---------- REAR WORKSHOP WINGS ----------
  const WT = 7.2;
  caja(39.6, 43.35, 0, WT, 26.9, 46.2, 'liso', WHITE);
  caja(31.4, 43.35, 0, WT, 46.2, 55.8, 'liso', WHITE);
  techo(39.6, 43.35, 26.9, 46.2, WT + 0.02, 'metal', ROOF);
  techo(31.4, 43.35, 46.2, 55.8, WT + 0.02, 'metal', ROOF);
  // wedge joining the oblique warehouse
  pano('frente', 29.45, 31.4, 0, WT, 46.2, 'liso', WHITE);
  cuad([29.45, WT, 46.2], [31.4, WT, 46.2], [31.4, WT, 55.8], [31.3, WT, 55.8], 'metal', ROOF);
  for (let i = 0; i < 3; i++) {
    const x = 30.3 + i * 3.05;
    pano('frente', x, x + 2.5, B, 5, 46.17, 'metal', 0x79828a);
    for (let k = 1; k < 7; k++)
      pano('frente', x, x + 2.5, B + k * 0.48, B + k * 0.48 + 0.03, 46.16, 'metal', 0x596168);
  }
  pano('frente', 29.45, 39.6, 0, B, 46.15, 'concreto', 0x9da1a3);
  rejilla(28, 45, 3.6, 5.4, 5, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, 39.6, {vidrio: GLASS2, marco: 0x59636b, nx: 3});
  }, {margenX: 0.5, margenY: 0.1});
  rejilla(32.5, 42.8, 4, 5.4, 3, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 55.8, {vidrio: GLASS2, marco: 0x59636b, nx: 3});
  }, {margenX: 0.5, margenY: 0.1});

  // ---------- GABLED WAREHOUSE (oblique, follows the lot) ----------
  const S = 0.571, EAVE = 9.3, RIDGE = 11.0;
  const L = [[1.0, 15.0], [8.48, 50.17], [14.1, 76.6]];
  const R = [[21.2, 11.0], [29.5, 46.1], [34.7, 72.5]];
  const P = (s, u, y) => {
    const i = s <= S ? 0 : 1;
    const t = i === 0 ? s / S : (s - S) / (1 - S);
    const lx = L[i][0] + (L[i + 1][0] - L[i][0]) * t, lz = L[i][1] + (L[i + 1][1] - L[i][1]) * t;
    const rx = R[i][0] + (R[i + 1][0] - R[i][0]) * t, rz = R[i][1] + (R[i + 1][1] - R[i][1]) * t;
    return [lx + (rx - lx) * u, y, lz + (rz - lz) * u];
  };
  const U0 = 0.02, U1 = 0.98, F = 0.006, K = 0.994, YC = 5.3;
  const h = u => RIDGE - (RIDGE - EAVE) * Math.abs(u - 0.5) / 0.48;
  const across = (s, u0, u1, y0, y1, m, c) =>
    cuad(P(s, u0, y0), P(s, u1, y0), P(s, u1, y1), P(s, u0, y1), m, c);
  const along = (u, s0, s1, y0, y1, m, c) =>
    cuad(P(s0, u, y0), P(s1, u, y0), P(s1, u, y1), P(s0, u, y1), m, c);

  for (const s of [F, K]) {
    across(s, U0, U1, 0, YC, 'liso', WHITE);
    cuad(P(s, U0, YC), P(s, 0.5, YC), P(s, 0.5, RIDGE - 0.02), P(s, U0, EAVE - 0.02), 'metal', 0xdde1e4);
    cuad(P(s, 0.5, YC), P(s, U1, YC), P(s, U1, EAVE - 0.02), P(s, 0.5, RIDGE - 0.02), 'metal', 0xdde1e4);
  }
  for (const u of [U0, U1]) {
    along(u, F, S, 0, EAVE, 'liso', WHITE);
    along(u, S, K, 0, EAVE, 'liso', WHITE);
  }
  // roof planes and standing seams
  for (const [a, b] of [[0, S], [S, 1]]) {
    cuad(P(a, 0, h(0)), P(a, 0.5, RIDGE), P(b, 0.5, RIDGE), P(b, 0, h(0)), 'metal', ROOF);
    cuad(P(a, 0.5, RIDGE), P(a, 1, h(1)), P(b, 1, h(1)), P(b, 0.5, RIDGE), 'metal', ROOF);
  }
  for (let i = 1; i < 40; i++) {
    const s = i / 40, e = 0.0012;
    cuad(P(s - e, 0, h(0) + 0.02), P(s - e, 0.49, h(0.49) + 0.02), P(s + e, 0.49, h(0.49) + 0.02), P(s + e, 0, h(0) + 0.02), 'metal', 0x878e93);
    cuad(P(s - e, 0.51, h(0.51) + 0.02), P(s - e, 1, h(1) + 0.02), P(s + e, 1, h(1) + 0.02), P(s + e, 0.51, h(0.51) + 0.02), 'metal', 0x878e93);
  }
  // corrugated cladding on both gables
  for (let i = 1; i < 56; i++) {
    const u = U0 + (U1 - U0) * i / 56;
    across(F - 0.0004, u - 0.0014, u + 0.0014, YC, h(u) - 0.08, 'metal', 0xaeb5ba);
    across(K + 0.0004, u - 0.0014, u + 0.0014, YC, h(u) - 0.08, 'metal', 0xaeb5ba);
  }
  // gable trim and cladding base
  for (const [a, b] of [[U0, 0.5], [0.5, U1]])
    cuad(P(0.004, a, h(a) - 0.2), P(0.004, b, h(b) - 0.2), P(0.004, b, h(b)), P(0.004, a, h(a)), 'metal', 0x747d84);
  across(F - 0.0008, U0, U1, YC - 0.08, YC + 0.06, 'metal', 0x9ba3a9);
  across(F - 0.0008, U0, U1, 0, B, 'concreto', STONE);

  // campaign banners on the front gable
  across(0.0035, 0.35, 0.65, 7.1, 8.25, 'liso', 0x4b4848);
  across(0.003, 0.37, 0.61, 7.55, 7.72, 'liso', 0xd8d8d6);
  across(0.0035, 0.32, 0.65, 2.5, 5.0, 'liso', 0x4c4036);
  across(0.003, 0.32, 0.65, 4.1, 5.0, 'liso', 0x8d8178);
  across(0.0025, 0.42, 0.56, 3.4, 4.1, 'liso', 0xc79b35);
  across(0.002, 0.44, 0.53, 3.8, 4.3, 'liso', 0x33485f);

  // driveway side: blue-grey dado, eaves gutter, doors and windows
  for (const [a, b] of [[F, S], [S, K]]) {
    along(U1 + 0.002, a, b, 0, 3.2, 'liso', 0x93a0ae);
    along(U1 + 0.003, a, b, 3.2, 3.3, 'liso', 0x6d7b8b);
    along(U1 + 0.005, a, b, EAVE - 0.45, EAVE - 0.3, 'metal', 0xb0674f);
    along(0.998, a, b, h(1) - 0.2, h(1) + 0.02, 'metal', 0x707b82);
    along(0.002, a, b, h(0) - 0.2, h(0) + 0.02, 'metal', 0x707b82);
    along(U0 - 0.002, a, b, 0, B, 'concreto', 0x9da1a3);
  }
  for (const s of [0.27, 0.36, 0.45]) {
    along(U1 + 0.004, s, s + 0.06, B, 5.6, 'metal', 0x4b555d);
    along(U1 + 0.006, s + 0.003, s + 0.057, 4.2, 5.45, 'vidrio', GLASS2);
    for (let k = 1; k < 5; k++)
      along(U1 + 0.007, s, s + 0.06, B + k * 0.5, B + k * 0.5 + 0.04, 'metal', 0x7b858d);
  }
  for (let i = 0; i < 8; i++) {
    const s = 0.08 + i * 0.112;
    if (s < S && s + 0.05 > S) continue;
    along(U0 - 0.003, s, s + 0.05, 5.8, 7.2, 'metal', 0x606a72);
    along(U0 - 0.005, s + 0.002, s + 0.048, 5.9, 7.1, 'vidrio', GLASS2);
  }
  // rear service door
  across(K + 0.001, 0.36, 0.64, 0, 4.8, 'metal', 0x79828a);
  for (let k = 1; k < 9; k++)
    across(K + 0.002, 0.36, 0.64, k * 0.52, k * 0.52 + 0.04, 'metal', 0x596168);
}
