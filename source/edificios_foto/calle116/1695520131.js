export const medidas = { ancho: 32.2, fondo: 20.4, alto: 21.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb58a69, BR2 = 0xa97b5c, BRD = 0x7d5540, BRL = 0xc09a7c, DK = 0x2b2422;
  const MAR = 0x2a2624, COP = 0x4a3a36, ROOF = 0x8a8680;
  const XL = 0.15, XR = 31.8, ZB = 16.6, ZBL = 19.7, ZBR = 20.0;
  const Y1 = 2.8, YR = 18.8, YP = 19.3, YLOW = 13.7;
  const SILL = 4.1, H = 1.45, PISO = 2.6;
  const VID = [0xb9c0c0, 0x7f8b90, 0xa7b0b2, 0x566268, 0xc6cac6, 0x8f9a9e, 0x6b777c];
  const vid = s => VID[((s * 5 + 3) % 7 + 7) % 7];

  // box attached to a face, projecting outwards by d
  const pieza = (c, a0, a1, y0, y1, p, d, mat, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, mat, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + d, mat, col);
    else if (c === 'izq') caja(p - d, p + 0.02, y0, y1, a0, a1, mat, col);
    else caja(p - 0.02, p + d, y0, y1, a0, a1, mat, col);
  };
  const fuera = (c, p, d) => (c === 'frente' || c === 'izq') ? p - d : p + d;

  // ---------- MASSING ----------
  caja(0.4, 31.2, 0, Y1, 0.9, ZB, 'ladrillo', BR2);
  caja(0.4, 13.1, 0, Y1, ZB, ZBL, 'ladrillo', BR2);
  caja(21.9, 31.0, 0, Y1, ZB, ZBR, 'ladrillo', BR2);
  caja(XL, 3.4, Y1, YR, 0.8, ZBL, 'ladrillo', BR);
  caja(3.4, 28.5, Y1, YR, 0, ZB, 'ladrillo', BR);
  caja(28.5, XR, Y1, YR, 0.35, ZB, 'ladrillo', BR);
  caja(3.4, 13.1, Y1, YR, ZB, ZBL, 'ladrillo', BR);
  caja(21.9, 31.0, Y1, YLOW, ZB, ZBR, 'ladrillo', BR);

  // soffits of the overhang
  const sof = (x0, x1, z0, z1) =>
    cuad([x0, Y1, z0], [x1, Y1, z0], [x1, Y1, z1], [x0, Y1, z1], 'concreto', 0x8d7a6c);
  sof(3.4, 28.5, 0, 0.92);
  sof(28.5, XR, 0.35, 0.92);
  sof(XL, 3.4, 0.8, 0.92);
  sof(XL, 0.42, 0.92, ZBL);
  sof(31.18, XR, 0.92, ZB);

  // roof surfaces
  techo(XL, 3.4, 0.8, ZBL, YR + 0.02, 'concreto', ROOF);
  techo(3.4, 28.5, 0, ZB, YR + 0.02, 'concreto', ROOF);
  techo(28.5, XR, 0.35, ZB, YR + 0.02, 'concreto', ROOF);
  techo(3.4, 13.1, ZB, ZBL, YR + 0.02, 'concreto', ROOF);
  techo(21.9, 31.0, ZB, ZBR, YLOW + 0.02, 'concreto', ROOF);

  // parapets with dark coping
  const para = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.06, x1 + 0.06, y1, y1 + 0.12, z0 - 0.06, z1 + 0.06, 'liso', COP);
  };
  para(XL, 3.4, 0.8, 1.02, YR, YP);
  para(3.4, 28.5, 0, 0.22, YR, YP);
  para(28.5, XR, 0.35, 0.57, YR, YP);
  para(XR - 0.22, XR, 0.57, ZB, YR, YP);
  para(XL, XL + 0.22, 1.02, ZBL, YR, YP);
  para(XL + 0.22, 13.1, ZBL - 0.22, ZBL, YR, YP);
  para(12.88, 13.1, ZB, ZBL - 0.22, YR, YP);
  para(13.1, XR - 0.22, ZB - 0.22, ZB, YR, YP);
  para(21.9, 31.0, ZBR - 0.22, ZBR, YLOW, YLOW + 0.4);
  para(30.78, 31.0, ZB, ZBR - 0.22, YLOW, YLOW + 0.4);
  para(21.9, 22.12, ZB, ZBR - 0.22, YLOW, YLOW + 0.4);

  // stair and lift housing, set back on the roof
  caja(14, 18.6, YR, 20.7, 9.5, 14, 'ladrillo', BR2);
  caja(13.9, 18.7, 20.7, 20.85, 9.4, 14.1, 'concreto', 0x77706a);
  pano('frente', 15, 15.9, YR + 0.02, 20.6, 9.48, 'metal', 0x4a4a48);

  // ---------- CHAMFERED BRICK PILASTERS ----------
  const pilastra = (c, a, b, d) => {
    const pt = (u, v, y) => c === 'frente' ? [u, y, -v] : [XR + v, y, u];
    const ch = 0.42;
    const poli = e => [
      [a - e, -1 - e], [a - e, e * 0.5], [a + ch - e * 0.5, d + e],
      [b - ch + e * 0.5, d + e], [b + e, e * 0.5], [b + e, -1 - e]
    ];
    const prisma = (e, y0, y1, mat, col) => {
      const q = poli(e);
      for (let i = 0; i < 6; i++) {
        const m = q[i], n = q[(i + 1) % 6];
        cuad(pt(m[0], m[1], y0), pt(n[0], n[1], y0), pt(n[0], n[1], y1), pt(m[0], m[1], y1), mat, col);
      }
      for (const y of [y0, y1]) {
        cuad(pt(q[0][0], q[0][1], y), pt(q[1][0], q[1][1], y), pt(q[4][0], q[4][1], y), pt(q[5][0], q[5][1], y), mat, col);
        cuad(pt(q[1][0], q[1][1], y), pt(q[2][0], q[2][1], y), pt(q[3][0], q[3][1], y), pt(q[4][0], q[4][1], y), mat, col);
      }
    };
    prisma(0, Y1, 20.0, 'ladrillo', BRL);
    prisma(0.05, 19.9, 20.02, 'ladrillo', BRD);
    prisma(0.03, 20.02, 20.5, 'ladrillo', BRL);
    prisma(0.09, 20.5, 20.74, 'liso', COP);
    // perforated brick courses on both chamfers
    for (let k = 0; k < 54; k++) {
      const y = 3.2 + k * 0.305;
      const s = (t, side) => side < 0
        ? [a + ch * t - 0.02, d * t + 0.02]
        : [b - ch * t + 0.02, d * t + 0.02];
      for (const side of [-1, 1]) {
        const m = s(0.38, side), n = s(0.78, side);
        cuad(pt(m[0], m[1], y), pt(n[0], n[1], y), pt(n[0], n[1], y + 0.13), pt(m[0], m[1], y + 0.13), 'liso', 0x4a3026);
      }
    }
    // capital slots
    const w = (b - a - 2 * ch) / 5;
    for (let k = 0; k < 5; k++) {
      const u = a + ch + (k + 0.32) * w, u2 = u + w * 0.36, v = d + 0.045;
      cuad(pt(u, v, 20.12), pt(u2, v, 20.12), pt(u2, v, 20.38), pt(u, v, 20.38), 'liso', DK);
    }
  };
  pilastra('frente', 2.6, 4.55, 0.45);
  pilastra('frente', 12.7, 14.55, 0.45);
  pilastra('frente', 17.65, 19.5, 0.45);
  pilastra('frente', 27.65, 29.6, 0.45);
  pilastra('der', 5.3, 7.0, 0.25);
  pilastra('der', 14.8, 16.45, 0.25);

  // ---------- WINDOWS ----------
  const repisa = (c, a0, a1, y, p) => {
    pieza(c, a0 - 0.1, a1 + 0.1, y - 0.14, y, p, 0.11, 'ladrillo', BRD);
    pano(c, a0 - 0.08, a1 + 0.08, y + H, y + H + 0.22, fuera(c, p, 0.015), 'ladrillo', BR2);
  };
  const V = (c, a0, a1, y, p, nx, s) =>
    ventana(c, a0, a1, y, y + H, p, {vidrio: vid(s), marco: MAR, nx: nx, ny: 1});
  const simple = (c, a0, a1, y, p, nx, s) => { V(c, a0, a1, y, p, nx, s); repisa(c, a0, a1, y, p); };
  const doble = (c, a0, a1, y, p, f, n1, n2, s) => {
    const m = a0 + (a1 - a0) * f;
    V(c, a0, m - 0.05, y, p, n1, s);
    V(c, m + 0.05, a1, y, p, n2, s + 2);
    pieza(c, m - 0.06, m + 0.06, y, y + H, p, 0.07, 'metal', MAR);
    repisa(c, a0, a1, y, p);
  };

  for (let j = 0; j < 6; j++) {
    const y = SILL + j * PISO;
    // main facade
    doble('frente', 4.85, 9.85, y, 0, 0.42, 1, 2, j + 1);
    simple('frente', 10.6, 12.35, y, 0, 2, j * 3 + 2);
    doble('frente', 14.75, 17.5, y, 0, 0.23, 1, 2, j * 2 + 3);
    simple('frente', 19.8, 21.6, y, 0, 2, j * 2);
    doble('frente', 22.35, 27.35, y, 0, 0.52, 2, 2, j * 4 + 1);
    // left glazed corner
    V('frente', XL + 0.02, 2.35, y, 0.8, 2, j + 4);
    V('izq', 0.82, 1.6, y, XL, 1, j + 4);
    pieza('frente', XL - 0.1, 2.45, y - 0.14, y, 0.8, 0.11, 'ladrillo', BRD);
    pieza('izq', 0.7, 1.7, y - 0.14, y, XL, 0.1, 'ladrillo', BRD);
    // right glazed corner
    V('frente', 29.75, XR - 0.02, y, 0.35, 2, j * 3 + 1);
    V('der', 0.37, 1.3, y, XR, 1, j * 3 + 1);
    pieza('frente', 29.65, XR + 0.11, y - 0.14, y, 0.35, 0.11, 'ladrillo', BRD);
    pieza('der', 0.25, 1.4, y - 0.14, y, XR, 0.11, 'ladrillo', BRD);
    // right street facade
    simple('der', 3.0, 4.8, y, XR, 2, j * 2 + 5);
    simple('der', 7.6, 8.6, y, XR, 1, j + 3);
    doble('der', 10.0, 13.8, y, XR, 0.5, 1, 2, j * 3 + 4);
    // left side
    simple('izq', 6.0, 7.0, y, XL, 1, j + 1);
    simple('izq', 13.5, 14.5, y, XL, 1, j + 5);
    // back
    simple('fondo', 1.6, 4.4, y, ZBL, 3, j + 2);
    simple('fondo', 7.6, 10.6, y, ZBL, 3, j * 2 + 1);
    simple('fondo', 14.6, 16.4, y, ZB, 2, j + 6);
    simple('fondo', 18.4, 20.4, y, ZB, 2, j * 3);
    const zr = j < 4 ? ZBR : ZB;
    simple('fondo', 23.0, 25.8, y, zr, 3, j + 3);
    simple('fondo', 27.4, 30.0, y, zr, 3, j * 2 + 4);
    if (j < 4) simple('der', 17.6, 19.0, y, 31.0, 2, j + 2);
  }

  // corbelled brick band over the ground floor
  const banda = (c, a0, a1, p) => {
    pieza(c, a0, a1, Y1, 3.02, p, 0.09, 'ladrillo', BR2);
    pieza(c, a0, a1, 3.34, 3.42, p, 0.06, 'ladrillo', BRD);
  };
  banda('frente', XL, 2.6, 0.8);
  banda('frente', 4.55, 12.7, 0);
  banda('frente', 14.55, 17.65, 0);
  banda('frente', 19.5, 27.65, 0);
  banda('frente', 29.6, XR, 0.35);
  banda('der', 0.35, 5.3, XR);
  banda('der', 7.0, 14.8, XR);

  // downpipes
  caja(4.62, 4.69, 3.42, YP, -0.07, 0.01, 'metal', 0xc9c0b6);
  caja(19.56, 19.63, 3.42, YP, -0.07, 0.01, 'metal', 0xc9c0b6);
  caja(27.52, 27.59, 3.42, YP, -0.07, 0.01, 'metal', 0xc9c0b6);
  caja(14.58, 14.67, Y1, 8.6, -0.09, 0.01, 'metal', 0x3a3230);

  // ---------- GROUND FLOOR, MAIN STREET ----------
  const G = 0.9;
  // papered-over shop with ornate door
  ventana('frente', 0.7, 2.7, 0.35, 2.6, G, {vidrio: 0xc9b896, marco: 0x3a2c22, nx: 1, ny: 1});
  ventana('frente', 2.75, 4.65, 0.02, 2.6, G, {vidrio: 0x5a4c3a, marco: 0x33261d, nx: 4, ny: 3, grosor: 0.09});
  ventana('frente', 4.7, 6.35, 0.35, 2.6, G, {vidrio: 0xc9b896, marco: 0x3a2c22, nx: 1, ny: 1});
  // louvred shutters
  const persiana = (a0, a1) => {
    caja(a0, a1, 0, 2.5, G - 0.08, G + 0.02, 'metal', 0x2c2826);
    for (let k = 0; k < 11; k++)
      pano('frente', a0 + 0.06, a1 - 0.06, 0.18 + k * 0.2, 0.26 + k * 0.2, G - 0.095, 'metal', 0x55504c);
  };
  persiana(6.4, 6.95);
  persiana(13.3, 13.9);
  // El farma
  ventana('frente', 7.05, 10.2, 0.45, 2.3, G, {vidrio: 0x4f5c66, marco: 0x1d1d20, nx: 3, ny: 1});
  ventana('frente', 10.25, 11.35, 0.02, 2.3, G, {vidrio: 0x3c464c, marco: 0x1d1d20, nx: 2, ny: 1});
  ventana('frente', 11.4, 13.2, 0.45, 2.3, G, {vidrio: 0x5a6870, marco: 0x1d1d20, nx: 2, ny: 1});
  pano('frente', 12.65, 13.1, 0.6, 1.95, G - 0.07, 'liso', 0xf0cf20);
  pano('frente', 8.3, 9.4, 0.5, 1.0, G - 0.07, 'liso', 0xd9d4d2);
  caja(7.0, 13.25, 2.3, Y1, G - 0.2, G + 0.02, 'liso', 0x1b2150);
  aviso('frente', 7.1, 10.5, 2.33, 2.77, G - 0.22, 'El farma', {fondo: 0x1b2150, tinta: 0xf2e02a});
  aviso('frente', 10.5, 13.2, 2.33, 2.77, G - 0.22, 'DROGUERIAS', {fondo: 0x1b2150, tinta: 0xffffff});
  // pharmacy cross
  caja(6.28, 6.46, 2.85, 3.45, -0.6, -0.42, 'liso', 0x2f7a48);
  caja(6.08, 6.66, 3.06, 3.24, -0.61, -0.41, 'liso', 0x2f7a48);
  caja(6.34, 6.4, 3.12, 3.18, -0.45, 0.02, 'metal', 0x333333);
  // red shop band
  caja(13.95, 27.9, 2.3, Y1, G - 0.2, G + 0.02, 'liso', 0xb3262b);
  // Coca-Cola display windows
  ventana('frente', 14.05, 16.9, 0.45, 2.28, G, {vidrio: 0x3f7f86, marco: 0x2a2624, nx: 1, ny: 1});
  ventana('frente', 16.95, 19.05, 0.45, 2.28, G, {vidrio: 0x8b9a9b, marco: 0x2a2624, nx: 2, ny: 1});
  aviso('frente', 14.2, 15.8, 1.75, 2.15, G - 0.08, 'LA SED!', {fondo: 0x2a6f86, tinta: 0xffffff});
  pano('frente', 15.4, 15.95, 0.65, 1.3, G - 0.08, 'liso', 0xc4212a);
  pano('frente', 15.95, 16.7, 0.5, 2.1, G - 0.08, 'liso', 0x5b8fb8);
  pano('frente', 17.2, 18.1, 0.9, 1.9, G - 0.08, 'liso', 0xd8c98a);
  // Celebrar poster
  ventana('frente', 19.8, 21.8, 0.5, 2.25, G, {vidrio: 0x45323a, marco: 0x2a2624, nx: 1, ny: 1});
  aviso('frente', 20.0, 21.6, 1.7, 2.12, G - 0.08, 'Celebrar', {fondo: 0x4a2c35, tinta: 0xffffff});
  for (let k = 0; k < 5; k++)
    pano('frente', 20.1 + k * 0.3, 20.3 + k * 0.3, 0.65, 1.25 + (k % 2) * 0.2, G - 0.08, 'liso', k % 2 ? 0xa8252c : 0xb8a0a0);
  // OXXO
  ventana('frente', 22.4, 24.15, 0.02, 2.28, G, {vidrio: 0x2a2826, marco: 0x1c1a1a, nx: 2, ny: 1});
  ventana('frente', 24.2, 25.95, 0.35, 2.28, G, {vidrio: 0x4b5358, marco: 0x1c1a1a, nx: 2, ny: 2});
  pano('frente', 24.35, 25.8, 0.42, 0.75, G - 0.08, 'liso', 0x7050a0);
  caja(22.65, 23.85, 2.27, 2.79, G - 0.28, G - 0.18, 'liso', 0xe8b52c);
  aviso('frente', 22.7, 23.8, 2.33, 2.73, G - 0.3, 'OXXO', {fondo: 0xd0202a, tinta: 0xffffff});
  // yellow offers poster
  caja(26.0, 27.85, 0.2, 2.28, G - 0.06, G + 0.02, 'liso', 0xe9d27a);
  aviso('frente', 26.35, 27.5, 1.95, 2.22, G - 0.08, '$8.900', {fondo: 0xe9d27a, tinta: 0xc8202a});
  for (let k = 0; k < 3; k++) {
    aviso('frente', 26.08, 26.4, 1.45 - k * 0.52, 1.8 - k * 0.52, G - 0.08, String(k + 1), {fondo: 0xe9d27a, tinta: 0x1c1a1a});
    pano('frente', 26.6, 27.6, 1.45 - k * 0.52, 1.78 - k * 0.52, G - 0.08, 'liso', k === 1 ? 0xc8602a : 0x4a3020);
  }
  pano('frente', 28.3, 30.3, 2.35, 2.75, G - 0.02, 'metal', DK);

  // ---------- GROUND FLOOR, RIGHT SIDE STREET ----------
  const X = 31.2;
  aviso('der', 3.1, 4.9, 2.1, 2.5, X + 0.02, 'PLAZA', {fondo: BR2, tinta: 0x2a201c});
  ventana('der', 5.8, 7.5, 0.02, 2.5, X, {vidrio: 0x22262a, marco: 0x1c1a1a, nx: 2, ny: 1});
  caja(X - 0.02, 31.75, 2.5, 2.8, 5.5, 7.8, 'concreto', 0x6d5a4e);
  ventana('der', 8.4, 13.2, 0.8, 2.6, X, {vidrio: 0x2a3034, marco: 0x1c1a1a, nx: 3, ny: 1});
  pieza('der', 8.3, 13.3, 0.66, 0.8, X, 0.12, 'ladrillo', BRD);

  // ---------- GROUND FLOOR, BACK ----------
  ventana('fondo', 2.0, 4.0, 1.0, 2.3, ZBL, {vidrio: 0x59656a, marco: MAR, nx: 2, ny: 1});
  ventana('fondo', 8.0, 10.0, 1.0, 2.3, ZBL, {vidrio: 0x59656a, marco: MAR, nx: 2, ny: 1});
  pano('fondo', 16.8, 17.9, 0.02, 2.2, ZB + 0.02, 'metal', 0x4a4440);
  pano('fondo', 23.5, 28.5, 0.02, 2.4, ZBR + 0.02, 'metal', 0x5a5450);
}
