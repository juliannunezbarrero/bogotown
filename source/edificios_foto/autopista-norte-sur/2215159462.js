export const medidas = { ancho: 12.1, fondo: 19.5, alto: 8.0 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeeeeec, W2 = 0xe2e2e2, SIDE = 0xdcd8cc, BRICK = 0xe4e4e6;
  const BLACK = 0x25262a, ORANGE = 0xe8683a, OR2 = 0xc9552a;
  const GL = 0x7d8a90, GD = 0x3a4344, FR = 0xf2f2f2, ALU = 0xb4b8ba, STEP = 0x9a8c7c, ROOF = 0x8d8c88;
  const XD = 3.3, XR = 11.95, ZM = 11.5, ZB = 19.4;

  // ---------- MASSING ----------
  // narrow left bay (body set back, facade frame in front)
  caja(0, XD, 0, 6.5, 0.35, ZM, 'liso', W);
  // corner volume: upper floor, and ground floor set back behind the piers
  caja(XD, XR, 2.95, 7.5, 0, ZM, 'liso', W);
  caja(XD, XR, 0, 2.95, 0.8, ZM, 'liso', W);
  // lower rear volume
  caja(0, XR, 0, 6.0, ZM, ZB, 'concreto', 0xb9b8b2);

  // roofs and parapets
  techo(0.2, XD, 0.2, ZM, 6.52, 'concreto', ROOF);
  caja(0, XD, 6.5, 6.9, 0, 0.35, 'liso', W);
  caja(0, 0.2, 6.5, 6.9, 0.35, ZM, 'liso', W2);
  caja(0.2, XD, 6.5, 6.9, ZM - 0.2, ZM, 'liso', W2);
  techo(XD + 0.2, XR - 0.2, 0.2, ZM - 0.2, 7.52, 'concreto', ROOF);
  caja(XD, XR, 7.5, 8.0, 0, 0.2, 'liso', W);
  caja(XD, XR, 7.5, 8.0, ZM - 0.2, ZM, 'liso', SIDE);
  caja(XD, XD + 0.2, 7.5, 8.0, 0.2, ZM - 0.2, 'liso', W);
  caja(XR - 0.2, XR, 7.5, 8.0, 0.2, ZM - 0.2, 'liso', SIDE);
  techo(0.2, XR - 0.2, ZM, ZB - 0.2, 6.02, 'concreto', ROOF);
  caja(0, 0.2, 6.0, 6.3, ZM, ZB, 'concreto', 0xb0afa9);
  caja(XR - 0.2, XR, 6.0, 6.3, ZM, ZB, 'concreto', 0xb0afa9);
  caja(0.2, XR - 0.2, 6.0, 6.3, ZB - 0.2, ZB, 'concreto', 0xb0afa9);
  // small rooftop equipment
  caja(7.6, 8.8, 7.5, 7.95, 7, 8, 'metal', 0xa9acad);
  caja(4.5, 6.0, 6.0, 6.7, 14.5, 15.7, 'metal', 0xa9acad);

  // ---------- NARROW BAY ----------
  caja(0, 0.28, 0, 6.5, 0, 0.35, 'liso', W);
  caja(0.28, 0.55, 0, 6.05, 0.1, 0.35, 'liso', W2);
  caja(0.28, XD, 6.05, 6.5, 0, 0.35, 'liso', W);
  caja(0.5, 3.1, 5.98, 6.06, -0.08, 0.35, 'concreto', 0x9b9994);
  caja(0.55, 3.1, 3.08, 3.38, 0.15, 0.35, 'liso', W2);
  caja(0.5, 3.15, 0, 0.25, -0.2, 0.35, 'concreto', STEP);
  // large upper window: 2 columns, 3 rows
  ventana('frente', 0.57, 3.08, 3.4, 5.97, 0.34, {vidrio: 0x687270, marco: FR, grosor: 0.09, saliente: 0.08, nx: 2, ny: 3});
  // security bars across the lower panes
  for (let i = 0; i < 4; i++) {
    const y = 3.62 + i * 0.2;
    caja(0.6, 3.05, y, y + 0.02, 0.29, 0.34, 'metal', 0xd4d6d6);
  }
  // glazed entrance
  ventana('frente', 0.57, 3.08, 0.25, 3.07, 0.34, {vidrio: GD, marco: ALU, grosor: 0.07, saliente: 0.06});
  for (const x of [1.35, 1.83, 2.35]) caja(x - 0.01, x + 0.01, 0.3, 2.8, 0.31, 0.34, 'metal', 0x8b9292);
  for (const x of [1.67, 1.97]) caja(x, x + 0.04, 0.75, 2.05, 0.24, 0.34, 'metal', 0xd5d8d8);
  caja(1.0, 2.7, 2.78, 2.84, 0.28, 0.34, 'metal', 0x2b2e2f);
  // number plate
  caja(1.72, 1.96, 3.15, 3.29, 0.12, 0.15, 'liso', 0x9ca69e);
  // rental sign
  pano('frente', 1.05, 2.6, 6.74, 6.84, -0.015, 'liso', 0xc98c80);
  aviso('frente', 1.05, 2.65, 6.4, 6.74, -0.02, '3143590235', {fondo: 0xe9e9ea, tinta: 0x303038});
  pano('frente', 1.05, 2.6, 6.3, 6.4, -0.015, 'liso', 0x8fa3c4);
  cuad([0.8, 6.62, -0.02], [1.0, 6.62, -0.02], [0.9, 6.44, -0.02], [0.8, 6.6, -0.02], 'liso', 0x4a67a8);

  // painted brick pier between both parts
  caja(3.1, 3.92, 0, 5.75, -0.05, 0.8, 'ladrillo', BRICK);
  caja(3.1, XD, 5.75, 6.05, 0, 0.35, 'liso', W);
  // floodlight on the pier
  caja(3.68, 3.74, 4.55, 4.85, -0.16, -0.05, 'metal', 0x2a2b2d);
  caja(3.52, 3.72, 4.5, 4.68, -0.3, -0.14, 'metal', 0x2a2b2d);

  // ---------- CORNER VOLUME: UPPER FRONT ----------
  ventana('frente', 4.05, 6.55, 4.0, 5.65, 0, {vidrio: GL, marco: FR, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1});
  ventana('frente', 9.75, 11.35, 4.0, 5.65, 0, {vidrio: GL, marco: FR, grosor: 0.06, saliente: 0.06});
  caja(10.05, 10.1, 4.05, 5.6, -0.05, 0, 'liso', FR);
  caja(4.0, 6.6, 3.92, 4.0, -0.1, 0, 'liso', W2);
  caja(9.7, 11.4, 3.92, 4.0, -0.1, 0, 'liso', W2);
  // thin joint line under the parapet
  caja(XD, XR, 7.02, 7.05, -0.015, 0, 'liso', 0xd0d0ce);

  // arched window with deep projecting surround
  const cx = 8.2, r = 1.05, ro = 1.3, ys = 4.85, yb = 3.95, zf = -0.22, zg = -0.02, N = 16;
  pano('frente', cx - r, cx + r, yb, ys, zg, 'vidrio', GL);
  caja(cx - ro, cx - r, yb, ys, zf, 0, 'liso', W);
  caja(cx + r, cx + ro, yb, ys, zf, 0, 'liso', W);
  caja(cx - ro, cx + ro, 3.85, yb, -0.26, 0, 'liso', W2);
  caja(cx - r, cx - r + 0.06, yb, ys, -0.07, 0, 'liso', FR);
  caja(cx + r - 0.06, cx + r, yb, ys, -0.07, 0, 'liso', FR);
  caja(cx - r, cx + r, yb, yb + 0.06, -0.07, 0, 'liso', FR);
  for (let i = 0; i < N; i++) {
    const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
    const P = (t, q, z) => [cx + q * Math.cos(t), ys + q * Math.sin(t), z];
    // glass slice down to the spring line
    cuad([cx + r * Math.cos(a), ys, zg], P(a, r, zg), P(b, r, zg), [cx + r * Math.cos(b), ys, zg], 'vidrio', GL);
    cuad(P(a, r - 0.06, -0.07), P(a, r, -0.07), P(b, r, -0.07), P(b, r - 0.06, -0.07), 'liso', FR);
    cuad(P(a, r, zf), P(a, ro, zf), P(b, ro, zf), P(b, r, zf), 'liso', W);
    cuad(P(a, ro, zf), P(a, ro, 0), P(b, ro, 0), P(b, ro, zf), 'liso', W2);
    cuad(P(a, r, zf), P(a, r, 0), P(b, r, 0), P(b, r, zf), 'liso', 0xc9c7c0);
  }

  // ---------- SIGN BAND (wraps the corner) ----------
  caja(3.92, 12.08, 3.06, 3.85, -0.15, 0, 'liso', BLACK);
  caja(3.92, 12.1, 2.95, 3.06, -0.17, 0, 'liso', ORANGE);
  caja(XR, 12.08, 3.06, 3.85, 0, ZM, 'liso', BLACK);
  caja(XR, 12.1, 2.95, 3.06, 0, ZM, 'liso', ORANGE);
  aviso('frente', 6.2, 10.3, 3.09, 3.83, -0.17, "DUNKIN'", {fondo: BLACK, tinta: 0xff6b45});
  aviso('der', 2.6, 6.2, 3.09, 3.83, 12.09, "DUNKIN'", {fondo: BLACK, tinta: 0xff6b45});

  // ---------- GROUND FLOOR FRONT ----------
  caja(6.6, 7.05, 0, 2.95, 0, 0.8, 'liso', W);
  caja(9.05, 9.65, 0, 2.95, 0, 0.8, 'liso', W);
  caja(11.6, XR, 0, 2.95, 0, 0.8, 'liso', W);
  // plinth and entrance step
  caja(3.92, 6.6, 0, 0.18, -0.12, 0.2, 'concreto', STEP);
  caja(7.05, 9.05, 0, 0.18, -0.25, 0.8, 'concreto', 0xb0a698);
  caja(9.65, 11.6, 0, 0.18, -0.12, 0.2, 'concreto', STEP);
  // shop windows
  caja(3.92, 6.6, 0, 2.95, 0.15, 0.8, 'liso', 0x35302e);
  ventana('frente', 3.95, 6.58, 0.18, 2.93, 0.15, {vidrio: GD, marco: 0xd8dada, grosor: 0.06, saliente: 0.06});
  caja(6.22, 6.52, 0.24, 2.87, 0.1, 0.15, 'liso', OR2);
  caja(9.65, 11.6, 0, 2.95, 0.15, 0.8, 'liso', 0x35302e);
  ventana('frente', 9.67, 11.58, 0.18, 2.93, 0.15, {vidrio: GD, marco: 0xd8dada, grosor: 0.06, saliente: 0.06, nx: 2, ny: 1});
  for (const [a, b] of [[4.01, 6.22], [9.73, 11.52]]) {
    pano('frente', a, b, 0.5, 0.6, 0.12, 'liso', 0xb9bfc0);
    pano('frente', a, b, 0.9, 1.02, 0.12, 'liso', 0xb9bfc0);
  }
  aviso('frente', 5.2, 5.65, 1.3, 1.58, 0.12, 'DD', {fondo: 0x33393b, tinta: 0xe5488f});
  // recessed entrance with orange door leaf folded open
  ventana('frente', 7.07, 9.03, 0.18, 2.93, 0.79, {vidrio: 0x4a4e4c, marco: 0xe0e0de, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1});
  caja(8.9, 8.97, 0.18, 2.75, 0.05, 0.73, 'liso', OR2);
  caja(8.86, 8.9, 0.9, 1.7, 0.12, 0.16, 'metal', 0xd5d8d8);

  // ---------- RIGHT SIDE (visible corner) ----------
  pano('der', 0, 8.3, 3.85, 7.5, XR + 0.005, 'liso', SIDE);
  ventana('der', 0.35, 8.0, 4.0, 5.7, XR + 0.01, {vidrio: 0x9aa39f, marco: FR, grosor: 0.07, saliente: 0.06, nx: 5, ny: 1});
  caja(XR, 12.03, 3.85, 6.7, 8.3, ZM, 'ladrillo', 0xd6d0c0);
  pano('der', 8.3, ZM, 6.7, 7.5, XR + 0.005, 'liso', SIDE);
  ventana('der', 0.6, 4.2, 0.2, 2.9, XR, {vidrio: GD, marco: 0xd8dada, nx: 3, ny: 1});
  caja(XR, 12.03, 0, 2.95, 4.35, 4.75, 'liso', OR2);
  ventana('der', 4.9, 8.0, 0.2, 2.9, XR, {vidrio: GD, marco: 0xd8dada, nx: 2, ny: 1});
  caja(XR, 12.02, 0, 0.18, 0, 4.35, 'concreto', STEP);
  // service door
  caja(XR, 12.0, 0, 2.2, 9.2, 10.2, 'metal', 0x6d7072);

  // rear volume, right side
  ventana('der', 12.2, 18.7, 3.9, 5.3, XR, {vidrio: 0x66747a, marco: 0x9a9d9e, nx: 6, ny: 2});
  ventana('der', 12.2, 15.2, 0.9, 2.5, XR, {vidrio: 0x56646a, marco: 0x9a9d9e, nx: 3, ny: 1});
  caja(XR, 12.0, 0, 2.7, 16, 18.6, 'metal', 0x7c8082);
  caja(XR, 12.02, 3.1, 3.3, ZM, ZB, 'concreto', 0xa5a49f);

  // ---------- BACK ----------
  rejilla(0.8, 11.2, 3.7, 5.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x66747a, marco: 0xc4c6c6, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0.1});
  ventana('fondo', 1.2, 3.2, 1.0, 2.4, ZB, {vidrio: 0x66747a, marco: 0xc4c6c6, nx: 2, ny: 1});
  ventana('fondo', 8.8, 10.8, 1.0, 2.4, ZB, {vidrio: 0x66747a, marco: 0xc4c6c6, nx: 2, ny: 1});
  caja(5.4, 6.5, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x6d7072);
}
