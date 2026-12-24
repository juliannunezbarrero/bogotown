export const medidas = { ancho: 21.3, fondo: 27.2, alto: 17.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa97b5a, BR2 = 0x9c6f50, CON = 0xa9a294, GRIS = 0x85877e, BLANCO = 0xd9d8d2;
  const VID = 0x4b555a, VID2 = 0x7d8785, MAR = 0x23272a, TEJA = 0x8f4f38, OSC = 0x25272a;
  const X0 = 0.12, Z0 = 0.1, XB = 6.2, ZB = 6.4, XF = 17.28, XR = 21.15, ZF = 26.85, ZR = 4.3;
  const Y1 = 2.6, H = 2.75, YT = Y1 + 4 * H, YR = 14.2;

  // ---------- ground floor, set back under the brick volume ----------
  caja(1.2, XF, 0, Y1, 1.3, ZF, 'concreto', GRIS);
  caja(XF, XR - 0.3, 0, Y1, 5.3, ZF, 'concreto', GRIS);
  caja(16.4, 17.25, 0, Y1, 0.3, 1.3, 'liso', BLANCO);
  caja(20.4, XR, 0, Y1, ZR, 5.3, 'liso', BLANCO);

  // ---------- brick massing ----------
  caja(XB, XF, Y1, YR, Z0, ZF, 'ladrillo', BR);
  caja(X0, XB, Y1, YR, ZB, ZF, 'ladrillo', BR);
  caja(XF, XR, Y1, YR, ZR, ZF, 'ladrillo', BR);

  // ---------- chamfered corner bay ----------
  // point on the 45 degree chamfer of size k, t from 0 (left side) to 1 (front)
  const pt = (k, t, y, off) => [X0 + k * t - off * 0.7071, y, Z0 + k * (1 - t) - off * 0.7071];
  const chaf = (k, t0, t1, y0, y1, off, mat, col) =>
    cuad(pt(k, t0, y0, off), pt(k, t1, y0, off), pt(k, t1, y1, off), pt(k, t0, y1, off), mat, col);
  const planta = (k, y, mat, col) => {
    cuad([X0, y, Z0 + k], [X0 + k, y, Z0], [XB, y, Z0], [XB, y, Z0 + k], mat, col);
    cuad([X0, y, Z0 + k], [XB, y, Z0 + k], [XB, y, ZB], [X0, y, ZB], mat, col);
  };
  const prisma = (k, y0, y1, yTapa, mat, col, colTapa) => {
    cuad([X0, y0, ZB], [X0, y0, Z0 + k], [X0, y1, Z0 + k], [X0, y1, ZB], mat, col);
    chaf(k, 0, 1, y0, y1, 0, mat, col);
    cuad([X0 + k, y0, Z0], [XB, y0, Z0], [XB, y1, Z0], [X0 + k, y1, Z0], mat, col);
    planta(k, y0, 'concreto', CON);
    planta(k, yTapa, 'concreto', colTapa);
  };
  const KO = 2.9, KG = 4.2;
  for (let f = 0; f < 4; f++) {
    const y = Y1 + f * H, ys = y + 0.55, yt = y + H;
    prisma(KO, y, ys, ys, 'concreto', CON, 0x8e887c);
    // recessed glazing on the chamfer
    chaf(KG, 0, 1, ys, yt, 0, 'vidrio', VID);
    for (let i = 0; i <= 4; i++) {
      const c = i / 4, w = 0.007;
      chaf(KG, Math.max(0, c - w), Math.min(1, c + w), ys, yt, 0.03, 'metal', MAR);
    }
    chaf(KG, 0, 1, ys, ys + 0.08, 0.03, 'metal', MAR);
    chaf(KG, 0, 1, ys + 0.72, ys + 0.77, 0.03, 'metal', MAR);
    chaf(KG, 0, 1, yt - 0.08, yt, 0.03, 'metal', MAR);
    // flush glazing on both sides of the balcony
    ventana('frente', X0 + KG, XB, ys, yt, Z0, {vidrio: VID2, marco: MAR, nx: 1, ny: 3});
    ventana('izq', Z0 + KG, ZB, ys, yt, X0, {vidrio: VID2, marco: MAR, nx: 2, ny: 3});
    // railing along the chamfer and its short returns
    const KB = KO + 0.08;
    for (let r = 0; r < 4; r++) {
      const yr = ys + 0.2 + r * 0.25;
      chaf(KB, 0, 1, yr, yr + (r === 3 ? 0.06 : 0.03), 0, 'metal', MAR);
    }
    for (let i = 0; i <= 6; i++) {
      const c = 0.006 + (i / 6) * 0.988;
      chaf(KB, c - 0.006, c + 0.006, ys, ys + 1.0, 0, 'metal', MAR);
    }
    baranda('frente', X0 + KB, X0 + KG, ys, Z0 + 0.06, {alto: 1.0, color: MAR, cada: 0.4});
    baranda('izq', Z0 + KB, Z0 + KG, ys, X0 + 0.06, {alto: 1.0, color: MAR, cada: 0.4});
  }
  // high brick parapet above the bay
  prisma(KO, YT, 15.3, YR, 'ladrillo', BR, 0x8b8a84);
  chaf(KO, 0, 1, 15.22, 15.3, 0.02, 'concreto', 0xb39a80);

  // ---------- parapets ----------
  caja(XB, XF, YR, 14.8, Z0, Z0 + 0.25, 'ladrillo', BR);
  caja(X0, X0 + 0.25, YR, 15.3, ZB, ZF, 'ladrillo', BR);
  caja(X0 + 0.25, XR, YR, 14.8, ZF - 0.25, ZF, 'ladrillo', BR);
  caja(XR - 0.25, XR, YR, 14.8, ZR, ZF - 0.25, 'ladrillo', BR);
  caja(XF, XR - 0.25, YR, 14.8, ZR, ZR + 0.25, 'ladrillo', BR);
  caja(XF - 0.25, XF, YR, 14.8, Z0 + 0.25, ZR + 0.25, 'ladrillo', BR);
  techo(X0 + 0.25, XR - 0.25, ZB, ZF - 0.25, YR + 0.02, 'concreto', 0x85847e);

  // ---------- chimneys ----------
  const chimenea = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', BR2);
    const m = (x0 + x1) / 2, n = (z0 + z1) / 2;
    pano('frente', x0 + 0.15, m - 0.08, y1 - 0.5, y1 - 0.18, z0 - 0.01, 'liso', OSC);
    pano('frente', m + 0.08, x1 - 0.15, y1 - 0.5, y1 - 0.18, z0 - 0.01, 'liso', OSC);
    pano('izq', z0 + 0.15, n - 0.08, y1 - 0.5, y1 - 0.18, x0 - 0.01, 'liso', OSC);
    pano('izq', n + 0.08, z1 - 0.15, y1 - 0.5, y1 - 0.18, x0 - 0.01, 'liso', OSC);
  };
  chimenea(XB, 7.45, -0.12, 1.0, Y1, 16.7);
  chimenea(16.42, XF, -0.12, 1.0, Y1, 16.4);
  chimenea(0.03, 0.95, 13.0, 14.3, Y1, 16.4);
  chimenea(12.3, 13.0, 3.0, 3.7, YR, 16.5);

  // ---------- main facade windows ----------
  const cols = [[7.6, 10.0], [10.8, 13.0], [13.7, 16.35]];
  for (let f = 0; f < 4; f++) {
    const y = Y1 + f * H;
    for (let i = 0; i < 3; i++) {
      ventana('frente', cols[i][0], cols[i][1], y + 0.85, y + 2.6, Z0,
        {vidrio: (i + f) % 3 === 0 ? VID2 : VID, marco: MAR, nx: i === 2 ? 2 : 1, ny: 3});
    }
    // set-back wing on the right
    ventana('frente', 18.0, 20.4, y + 0.85, y + 2.6, ZR, {vidrio: VID, marco: MAR, nx: 2, ny: 3});
    // left side
    const izq = [[8.3, 10.2], [10.8, 12.5], [15.2, 17.5], [18.6, 20.9], [22.2, 24.8]];
    for (let i = 0; i < izq.length; i++) {
      ventana('izq', izq[i][0], izq[i][1], y + 0.85, y + 2.6, X0,
        {vidrio: (i + f) % 2 ? VID2 : VID, marco: MAR, nx: 2, ny: 3});
    }
    // right side
    const der = [[6.2, 8.4], [11.0, 13.2], [16.2, 18.4], [21.6, 23.8]];
    for (let i = 0; i < der.length; i++) {
      ventana('der', der[i][0], der[i][1], y + 0.85, y + 2.6, XR, {vidrio: VID, marco: MAR, nx: 2, ny: 3});
    }
  }
  // back
  rejilla(1.2, 20.2, Y1, YT, 5, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.85, y0 + 2.6, ZF, {vidrio: VID, marco: MAR, nx: 2, ny: 3});
  }, {margenX: 0.7, margenY: 0});

  // ---------- ground floor details ----------
  const G = 1.3;
  for (const yy of [0.85, 1.7]) pano('frente', 1.2, 6.2, yy, yy + 0.04, G - 0.01, 'liso', 0x65675f);
  caja(1.2, 16.4, 0, 0.18, G - 0.05, G, 'concreto', 0x6d6c66);
  ventana('frente', 6.3, 8.9, 0.25, 2.3, G, {vidrio: 0x6f7b76, marco: 0x4c524e, nx: 1, ny: 6});
  ventana('frente', 9.6, 12.2, 0.25, 2.3, G, {vidrio: 0x6f7b76, marco: 0x4c524e, nx: 2, ny: 6});
  ventana('frente', 12.5, 13.5, 0.05, 2.4, G, {vidrio: 0x1c2022, marco: OSC, nx: 1, ny: 1});
  ventana('frente', 14.0, 16.0, 0.6, 2.3, G, {vidrio: 0x6f7b76, marco: 0x4c524e, nx: 2, ny: 3});
  // entrance in the set-back wing
  ventana('frente', 17.7, 20.1, 0.05, 2.4, 5.3, {vidrio: 0x2c3336, marco: OSC, nx: 3, ny: 1});
  caja(XF, XR, Y1 - 0.25, Y1 + 0.3, ZR - 0.08, ZR, 'liso', BLANCO);
  // left side: dark entrance and high windows
  ventana('izq', 2.6, 5.2, 0.05, 2.4, 1.2, {vidrio: 0x1c2022, marco: OSC, nx: 3, ny: 1});
  for (let i = 0; i < 4; i++) {
    const z = 7.5 + i * 4.7;
    ventana('izq', z, z + 2.6, 0.9, 2.2, 1.2, {vidrio: 0x5c6664, marco: MAR, nx: 2, ny: 2});
  }
  ventana('fondo', 3.0, 6.0, 0.05, 2.3, ZF, {vidrio: 0x3b4243, marco: MAR, nx: 3, ny: 1});
  ventana('fondo', 9.0, 12.0, 0.9, 2.2, ZF, {vidrio: VID, marco: MAR, nx: 2, ny: 2});

  // ---------- roof: attic with clay tiles and sloping skylights ----------
  const ax0 = 7.6, ax1 = 16.6;
  caja(ax0, ax1, YR, 15.55, 2.5, 11.5, 'ladrillo', BR2);
  inclinado(ax0 - 0.2, ax1 + 0.2, 15.5, 2.3, 16.55, 6.9, 'ladrillo', TEJA);
  inclinado(ax0 - 0.2, ax1 + 0.2, 16.55, 7.1, 15.5, 11.7, 'ladrillo', TEJA);
  techo(ax0 - 0.2, ax1 + 0.2, 6.9, 7.1, 16.55, 'ladrillo', TEJA);
  for (const x of [ax0, ax1]) {
    cuad([x, 15.5, 2.4], [x, 16.52, 6.9], [x, 16.52, 7.1], [x, 15.5, 11.6], 'ladrillo', BR2);
  }
  // tile ribs seen along the front eave
  for (let i = 0; i < 24; i++) {
    const x = ax0 - 0.1 + i * 0.39;
    caja(x, x + 0.16, 15.42, 15.6, 2.26, 2.55, 'ladrillo', 0x7d4330);
  }
  for (const [a, b] of [[8.4, 11.9], [13.1, 16.2]]) {
    inclinado(a, b, 14.82, 0.3, 15.45, 2.5, 'vidrio', 0x8d9a9c);
    caja(a, b, 14.74, 14.86, 0.2, 0.36, 'metal', 0xb5b8b6);
    cuad([a, YR, 0.35], [a, 14.82, 0.35], [a, 15.45, 2.5], [a, YR, 2.5], 'liso', BLANCO);
    cuad([b, YR, 0.35], [b, 14.82, 0.35], [b, 15.45, 2.5], [b, YR, 2.5], 'liso', BLANCO);
  }
  // light penthouse volume behind the corner parapet
  caja(3.2, 7.6, YR, 15.85, 4.2, 9.5, 'liso', 0xc4c5c1);
  ventana('frente', 3.6, 7.0, 14.5, 15.7, 4.2, {vidrio: VID2, marco: 0x9a9d9b, nx: 4, ny: 1});
  ventana('izq', 4.8, 8.9, 14.5, 15.7, 3.2, {vidrio: VID2, marco: 0x9a9d9b, nx: 4, ny: 1});
  // stair and lift head at the back
  caja(8.5, 12.5, YR, 16.3, 15.5, 20.0, 'ladrillo', BR2);
  caja(8.35, 12.65, 16.3, 16.45, 15.35, 20.15, 'concreto', CON);
}
