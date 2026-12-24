export const medidas = { ancho: 24.9, fondo: 20, alto: 9.26 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The main facade follows the oblique front edge of the lot
  const LEN = Math.sqrt(24.6 * 24.6 + 4.2 * 4.2);
  const c = 24.6 / LEN, s = 4.2 / LEN;
  const OX = 0.15, OZ = 0.3;
  const P = (u, y, d) => [OX + u * c + d * s, y, OZ + u * s - d * c];
  const XR = 23.4;                    // right wall plane
  const UC = (XR - OX) / c;           // facade length up to the corner
  const ZC = OZ + UC * s;             // depth of the corner

  const MURO = 0x424548, MURO2 = 0x4c5054, JUNTA = 0x292b2d, PANEL = 0x35373b;
  const COL = 0x2b2d30, VIGA = 0x34363a, BLANCO = 0xeeeeec;
  const VID_B = 0x222b2d, VID_A = 0x3d4b51, CHAPA = 0x71675f, CHAPA2 = 0x675d56;

  const face = (u0, u1, y0, y1, d, m, col) =>
    cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), m, col);
  const obox = (u0, u1, y0, y1, d0, d1, m, col) => {
    face(u0, u1, y0, y1, d1, m, col);
    cuad(P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0), m, col);
    cuad(P(u1, y0, d1), P(u1, y0, d0), P(u1, y1, d0), P(u1, y1, d1), m, col);
    cuad(P(u0, y1, d1), P(u1, y1, d1), P(u1, y1, d0), P(u0, y1, d0), m, col);
    cuad(P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1), m, col);
  };
  const cil = (x, z, r, y0, y1, col) => {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const xa = x + r * Math.cos(a), za = z + r * Math.sin(a);
      const xb = x + r * Math.cos(b), zb = z + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'metal', col);
    }
  };

  // ---------- Massing ----------
  caja(0.15, 23.2, 0, 8.7, 4.9, 19.9, 'liso', MURO);
  caja(0.1, 0.4, 0, 9.2, 0.45, 19.95, 'liso', MURO);
  caja(0.1, XR, 0, 9.2, 19.7, 19.95, 'liso', MURO);
  // roof
  techo(0.4, 23.15, 4.9, 19.7, 8.72, 'concreto', 0x77787a);
  cuad([0.2, 8.72, 0.5], [23.2, 8.72, 4.42], [23.2, 8.72, 4.9], [0.2, 8.72, 4.9], 'concreto', 0x77787a);
  // front solids
  obox(0, 2.3, 0, 7.2, -0.4, 0, 'liso', MURO);
  obox(2.3, UC, 3.12, 4.0, -0.4, 0, 'liso', MURO);
  obox(2.3, UC, 6.7, 7.2, -0.4, 0, 'liso', VIGA);
  obox(0, UC, 7.2, 9.2, -0.25, 0, 'liso', MURO);
  // right side solids
  caja(23.1, XR, 7.2, 9.2, ZC, 19.95, 'liso', MURO);
  caja(23.1, XR, 6.7, 7.2, ZC, 19.95, 'liso', VIGA);
  caja(23.1, XR, 3.12, 4.0, ZC, 19.95, 'liso', MURO);
  caja(23.1, XR, 0, 7.2, 18.9, 19.95, 'liso', MURO);
  // parapet copings
  obox(0, UC, 9.2, 9.26, -0.3, 0.05, 'metal', JUNTA);
  caja(23.05, 23.45, 9.2, 9.26, ZC, 19.98, 'metal', JUNTA);
  caja(0.08, 0.45, 9.2, 9.26, 0.5, 19.98, 'metal', JUNTA);
  caja(0.1, 23.4, 9.2, 9.26, 19.65, 19.98, 'metal', JUNTA);
  // parapet joints
  face(0, UC, 8.48, 8.505, 0.012, 'liso', JUNTA);
  face(0, UC, 7.78, 7.805, 0.012, 'liso', JUNTA);
  pano('der', ZC, 19.95, 8.48, 8.505, XR + 0.012, 'liso', JUNTA);
  pano('der', ZC, 19.95, 7.78, 7.805, XR + 0.012, 'liso', JUNTA);

  // ---------- Left panelled wall ----------
  face(0.02, 2.28, 1.3, 1.95, 0.008, 'liso', MURO2);
  for (let y = 0.65; y < 7.2; y += 0.65) face(0, 2.3, y - 0.012, y + 0.012, 0.014, 'liso', JUNTA);
  face(2.02, 2.045, 0, 7.2, 0.014, 'liso', JUNTA);
  obox(0.75, 0.93, 7.0, 7.2, 0, 0.18, 'metal', 0x1c1d1f);

  // ---------- Front glazing ----------
  const vitrina = (u0, u1, y0, y1, n, col) => {
    face(u0, u1, y0, y1, -0.14, 'vidrio', col);
    for (let i = 1; i < n; i++) {
      const u = u0 + (u1 - u0) * i / n;
      face(u - 0.014, u + 0.014, y0, y1, -0.125, 'metal', 0x7c8688);
    }
  };
  const vanos = [[2.3, 10.0, 6], [10.0, 14.7, 4], [14.7, UC, 8]];
  vanos.forEach((v, k) => {
    vitrina(v[0], v[1], 0.06, 3.12, v[2], VID_B);
    obox(v[0], v[1], 0, 0.09, -0.4, 0.02, 'liso', BLANCO);
    obox(v[0], v[1], 3.05, 3.12, -0.2, 0.02, 'liso', BLANCO);
    obox(v[0], v[1], 4.0, 4.07, -0.2, 0.03, 'liso', BLANCO);
    if (k < 2) vitrina(v[0], v[1], 4.0, 6.7, v[2], VID_A);
  });
  // opaque sign bay on the upper floor
  face(14.7, UC, 4.0, 6.7, -0.08, 'liso', PANEL);
  for (let i = 1; i < 9; i++) {
    const u = 14.7 + (UC - 14.7) * i / 9;
    face(u - 0.012, u + 0.012, 4.07, 6.64, -0.07, 'liso', 0x222427);
  }
  obox(14.7, UC, 6.63, 6.7, -0.1, 0.02, 'liso', BLANCO);

  // glass doors
  const puerta = (u, w) => {
    [u - w, u, u + w].forEach(q => face(q - 0.025, q + 0.025, 0.09, 2.5, -0.115, 'metal', 0x4b5052));
    face(u - w, u + w, 2.47, 2.53, -0.11, 'metal', 0x4b5052);
    [u - 0.12, u + 0.12].forEach(q => obox(q - 0.02, q + 0.02, 0.75, 1.85, -0.14, -0.06, 'metal', 0xc9cccd));
  };
  puerta(12.35, 0.95);
  puerta(6.8, 0.9);
  puerta(19.1, 0.9);

  // ---------- Lettering made of strokes, on the oblique plane ----------
  const trazo = (a, b, w, d, col) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
    const ex = dx / l * w * 0.3, ey = dy / l * w * 0.3;
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad(P(a[0] - ex - nx, a[1] - ey - ny, d), P(b[0] + ex - nx, b[1] + ey - ny, d),
      P(b[0] + ex + nx, b[1] + ey + ny, d), P(a[0] - ex + nx, a[1] - ey + ny, d), 'liso', col);
  };
  const S = [[1, 0.9], [0.8, 1], [0.2, 1], [0, 0.8], [0.15, 0.56], [0.85, 0.44], [1, 0.2], [0.8, 0], [0.2, 0], [0, 0.1]];
  const F = {
    A: [[[0, 0], [0.5, 1], [1, 0]], [[0.2, 0.35], [0.8, 0.35]]],
    V: [[[0, 0], [0.5, 1], [1, 0]]],
    K: [[[0, 0], [0, 1]], [[1, 1], [0, 0.45], [1, 0]]],
    R: [[[0, 0], [0, 1], [0.8, 1], [1, 0.75], [0.8, 0.45], [0, 0.45]], [[0.5, 0.45], [1, 0]]],
    P: [[[0, 0], [0, 1], [0.8, 1], [1, 0.75], [0.8, 0.45], [0, 0.45]]],
    B: [[[0, 0], [0, 1], [0.8, 1], [0.9, 0.55], [0, 0.55]], [[0.9, 0.55], [1, 0.25], [0.8, 0], [0, 0]]],
    I: [[[0.5, 0], [0.5, 1]]],
    S: [S],
    T: [[[0, 1], [1, 1]], [[0.5, 1], [0.5, 0]]],
    U: [[[0, 1], [0, 0.2], [0.25, 0], [0.75, 0], [1, 0.2], [1, 1]]],
    N: [[[0, 0], [0, 1], [1, 0], [1, 1]]],
    M: [[[0, 0], [0, 1], [0.5, 0.3], [1, 1], [1, 0]]],
    D: [[[0, 0], [0, 1], [0.6, 1], [1, 0.7], [1, 0.3], [0.6, 0], [0, 0]]],
    O: [[[0.25, 0], [0, 0.3], [0, 0.7], [0.25, 1], [0.75, 1], [1, 0.7], [1, 0.3], [0.75, 0], [0.25, 0]]],
    E: [[[1, 1], [0, 1], [0, 0], [1, 0]], [[0, 0.5], [0.8, 0.5]]],
    L: [[[0, 1], [0, 0], [1, 0]]],
    '1': [[[0.2, 0.75], [0.6, 1], [0.6, 0]]],
    '3': [[[0, 1], [1, 1], [0.45, 0.58], [1, 0.35], [0.8, 0], [0, 0]]],
    '4': [[[0.75, 0], [0.75, 1], [0, 0.3], [1, 0.3]]],
    '5': [[[1, 1], [0.1, 1], [0, 0.55], [0.8, 0.55], [1, 0.3], [0.8, 0], [0, 0]]],
    '-': [[[0.1, 0.5], [0.9, 0.5]]]
  };
  const letra = (ch, u, y, w, h, g, d, col) => {
    (F[ch] || []).forEach(pl => {
      for (let i = 0; i + 1 < pl.length; i++)
        trazo([u + pl[i][0] * w, y + pl[i][1] * h], [u + pl[i + 1][0] * w, y + pl[i + 1][1] * h], g, d, col);
    });
  };
  const texto = (t, uc, y, h, d, col, g) => {
    const w = h * 0.62, paso = h * 0.92;
    const u0 = uc - (t.length * paso - (paso - w)) / 2;
    for (let i = 0; i < t.length; i++) letra(t[i], u0 + i * paso, y, w, h, g, d, col);
  };
  // ARISTAS logo: shadow layer and white face
  [[0.035, -0.035, -0.055, 0x17181a], [0, 0, -0.03, 0xf6f6f4]].forEach(q => {
    const ux = 16.0 + q[0], yb = 4.93 + q[1], d = q[2], k = q[3], g = 0.115;
    trazo([ux, yb - 0.36], [ux + 0.62, yb + 0.82], g, d, k);
    trazo([ux + 0.62, yb + 0.82], [ux + 0.98, yb], g, d, k);
    letra('R', ux + 1.2, yb, 0.42, 0.64, g, d, k);
    letra('I', ux + 1.68, yb, 0.3, 0.5, g, d, k);
    face(ux + 1.77, ux + 1.89, yb + 0.66, yb + 0.78, d, 'liso', k);
    letra('S', ux + 2.06, yb, 0.42, 0.64, g, d, k);
    letra('T', ux + 2.6, yb, 0.46, 0.64, g, d, k);
    letra('V', ux + 3.1, yb, 0.56, 0.64, g, d, k);
    letra('S', ux + 3.8, yb, 0.42, 0.64, g, d, k);
  });
  // street number over the entrance
  texto('AK 45', 12.35, 3.75, 0.15, 0.02, BLANCO, 0.032);
  texto('135-51', 12.35, 3.34, 0.31, 0.02, BLANCO, 0.065);
  // vinyl on the shop window
  texto('UN MUNDO DE POSIBILIDADES', 19.1, 2.2, 0.12, -0.11, BLANCO, 0.022);
  texto('DE ALTO DISENO', 19.1, 2.0, 0.12, -0.11, BLANCO, 0.022);

  // ---------- Columns ----------
  [10.0, 14.7, UC - 0.16].forEach((u, i) => {
    const q = P(u, 0, i === 2 ? -0.1 : 0.03);
    cil(q[0], q[2], 0.25, 0, 7.2, COL);
  });
  const zs = [ZC, 9.4, 14.4, 18.9];
  [zs[1], zs[2]].forEach(z => cil(XR - 0.04, z, 0.22, 0, 7.2, COL));

  // ---------- Right side ----------
  const xv = 23.27;
  // ground floor
  ventana('der', ZC + 0.25, 9.15, 0.08, 3.1, xv, {vidrio: VID_B, marco: 0x55595b, grosor: 0.05, nx: 4});
  caja(23.1, 23.38, 0, 0.09, ZC + 0.2, 9.4, 'liso', BLANCO);
  caja(23.1, 23.33, 0, 3.12, 9.4, 14.4, 'liso', PANEL);
  for (let i = 1; i < 5; i++) pano('der', 9.6, 14.2, i * 0.62 - 0.012, i * 0.62 + 0.012, 23.342, 'liso', 0x222427);
  caja(23.1, 23.33, 0, 3.12, 16.6, 18.9, 'liso', PANEL);
  ventana('der', 14.65, 16.6, 0.08, 3.1, xv, {vidrio: VID_B, marco: 0x55595b, grosor: 0.05, nx: 2});
  pano('der', 17.2, 18.3, 0.02, 2.3, 23.345, 'metal', 0x26282b);
  // upper floor: poster and two windows
  caja(23.1, 23.31, 4.0, 6.7, ZC + 0.2, 9.4, 'liso', PANEL);
  pano('der', ZC + 0.3, 9.12, 4.08, 6.62, 23.325, 'liso', 0xb3a7a4);
  pano('der', ZC + 0.3, 9.12, 4.08, 4.6, 23.33, 'liso', 0x94827e);
  aviso('der', 5.4, 8.1, 5.8, 6.4, 23.335, 'ARISTAS', {fondo: 0xb3a7a4, tinta: 0xffffff});
  pano('der', 6.1, 8.8, 4.45, 4.95, 23.34, 'liso', 0xe3dcd8);
  pano('der', 6.3, 8.6, 4.95, 5.4, 23.34, 'liso', 0xd5ccc8);
  pano('der', 4.9, 5.8, 4.4, 4.72, 23.34, 'liso', 0x6d5650);
  ventana('der', 9.65, 14.15, 4.05, 6.65, xv, {vidrio: VID_A, marco: 0x5c6062, grosor: 0.05, nx: 4});
  ventana('der', 14.65, 18.85, 4.05, 6.65, xv, {vidrio: VID_A, marco: 0x5c6062, grosor: 0.05, nx: 4});
  aviso('der', 11.2, 12.6, 3.36, 3.74, XR + 0.015, '45-19', {fondo: MURO, tinta: 0xf2f2f0});
  for (let y = 0.65; y < 7.2; y += 0.65) pano('der', 18.9, 19.95, y - 0.012, y + 0.012, XR + 0.012, 'liso', JUNTA);

  // ---------- Upturned metal canopy, wrapping the corner ----------
  const VO = 1.3, XO = 24.65, YI = 7.2, YO = 7.6, ZF = 18.9;
  const UO = (XO - OX - VO * s) / c;   // mitred outer corner
  const ZO = P(UO, 0, VO)[2];
  const U0 = 2.2, NF = 20, NL = 14;
  for (let i = 0; i < NF; i++) {
    const a = i / NF, b = (i + 1) / NF;
    const ia = U0 + (UC - U0) * a, ib = U0 + (UC - U0) * b;
    const oa = U0 + (UO - U0) * a, ob = U0 + (UO - U0) * b;
    cuad(P(ia, YI, 0), P(ib, YI, 0), P(ob, YO, VO), P(oa, YO, VO), 'metal', i % 2 ? CHAPA : CHAPA2);
  }
  for (let i = 0; i < NL; i++) {
    const a = i / NL, b = (i + 1) / NL;
    const ia = ZC + (ZF - ZC) * a, ib = ZC + (ZF - ZC) * b;
    const oa = ZO + (ZF - ZO) * a, ob = ZO + (ZF - ZO) * b;
    cuad([XR, YI, ia], [XR, YI, ib], [XO, YO, ib === ZF ? ZF : ob], [XO, YO, oa], 'metal', i % 2 ? CHAPA : CHAPA2);
  }
  // thin light edge
  cuad(P(U0, YO - 0.05, VO), P(UO, YO - 0.05, VO), P(UO, YO + 0.03, VO), P(U0, YO + 0.03, VO), 'metal', 0x9a9b9a);
  cuad([XO, YO - 0.05, ZO], [XO, YO - 0.05, ZF], [XO, YO + 0.03, ZF], [XO, YO + 0.03, ZO], 'metal', 0x9a9b9a);
  // tapered brackets: Q(t, y) gives a point at projection t
  const mensula = (Q) => {
    cuad(Q(0, 6.62), Q(0, 7.19), Q(0.5, 7.39), Q(0.5, 7.08), 'metal', COL);
    cuad(Q(0.5, 7.08), Q(0.5, 7.39), Q(1, 7.59), Q(1, 7.5), 'metal', COL);
  };
  for (let i = 0; i <= 10; i++) {
    const u = U0 + 0.03 + (UC - 0.4 - U0) * i / 10;
    [-0.03, 0.03].forEach(e => mensula((t, y) => P(u + e, y, t * VO)));
  }
  for (let i = 0; i <= 6; i++) {
    const z = ZC + 0.4 + (ZF - ZC - 0.45) * i / 6;
    [-0.03, 0.03].forEach(e => mensula((t, y) => [XR + t * (XO - XR), y, z + e]));
  }
  // diagonal corner bracket
  const eo = P(UO, 0, VO);
  mensula((t, y) => [XR + t * (eo[0] - XR), y, ZC + t * (eo[2] - ZC)]);

  // ---------- Back (inferred) ----------
  for (let i = 0; i < 4; i++) {
    const x = 3 + i * 5.2;
    ventana('fondo', x, x + 2.2, 4.9, 6.2, 19.95, {vidrio: VID_A, marco: 0x55595b, grosor: 0.05, saliente: 0.03, nx: 2});
  }
  pano('fondo', 10.6, 12.6, 0, 2.5, 19.965, 'metal', 0x2a2c2f);
  pano('fondo', 0.1, XR, 3.5, 3.53, 19.962, 'liso', JUNTA);
  pano('fondo', 0.1, XR, 7.2, 7.23, 19.962, 'liso', JUNTA);

  // ---------- Low rooftop equipment, hidden by the parapet ----------
  caja(5, 6.4, 8.7, 9.15, 14, 15.2, 'metal', 0x9b9d9e);
  caja(7.2, 8.6, 8.7, 9.15, 14, 15.2, 'metal', 0x9b9d9e);
  for (let i = 0; i < 3; i++) caja(12 + i * 3.2, 13.4 + i * 3.2, 8.7, 8.88, 8.5, 12.5, 'liso', 0xb9c0c2);
}
