export const medidas = { ancho: 12.4, fondo: 18.6, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3583f, BAND = 0xb0613f, MARCO = 0x2e2a28, DARK = 0x1d1b1c;
  const XL = 0.03, XR = 12.32, ZB = 18.48;
  const Y0 = 2.7, YR = 13.5, YT = 14.2;
  const SILL = [4.05, 6.7, 9.35, 12.0], HV = 1.45;
  const GL = [0xb4c6cb, 0x8797a0, 0x71818c, 0x5d6f7e];

  // ---------- main volumes ----------
  caja(XL, XR, 0, Y0, 2.3, ZB, 'ladrillo', BR);
  caja(XL, XR, Y0, YR, 1.5, ZB, 'ladrillo', BR);
  // stepped front bays
  caja(4.95, 11.68, Y0, YT, 0.9, 1.5, 'ladrillo', BR);
  caja(8.5, 11.68, Y0, YT, 0.42, 0.9, 'ladrillo', BR);
  caja(10.7, 11.68, Y0, YT, 0.14, 0.42, 'ladrillo', BR);
  // parapets
  caja(XL, XR, YR, YT, 1.5, 1.7, 'ladrillo', BR);
  caja(XL, XL + 0.2, YR, YT, 1.7, ZB, 'ladrillo', BR);
  caja(XR - 0.2, XR, YR, YT, 1.7, ZB, 'ladrillo', BR);
  caja(XL + 0.2, XR - 0.2, YR, YT, ZB - 0.2, ZB, 'ladrillo', BR);
  techo(XL + 0.2, XR - 0.2, 1.7, ZB - 0.2, YR + 0.02, 'concreto', 0x85817a);
  // stair head and water tank
  caja(1.2, 4.2, YR, 15.6, 9.5, 13, 'ladrillo', 0x96533e);
  caja(1.1, 4.3, 15.55, 15.7, 9.4, 13.1, 'concreto', 0x8d8a83);
  caja(6.5, 8, YR, 14.9, 12, 13.5, 'concreto', 0x9a9890);

  // ---------- folded front outline ----------
  const P = [[XL, 1.5], [4.3, 1.5], [4.95, 0.9], [7.9, 0.9], [8.5, 0.42], [10.3, 0.42], [10.7, 0.14], [11.68, 0.14], [XR, 1.2]];
  const largo = (s) => Math.hypot(P[s + 1][0] - P[s][0], P[s + 1][1] - P[s][1]);
  function q(s, t0, t1, y0, y1, off, mat, col){
    const L = largo(s), ux = (P[s + 1][0] - P[s][0]) / L, uz = (P[s + 1][1] - P[s][1]) / L;
    const ox = P[s][0] + uz * off, oz = P[s][1] - ux * off;
    cuad([ox + ux * t0, y0, oz + uz * t0], [ox + ux * t1, y0, oz + uz * t1],
         [ox + ux * t1, y1, oz + uz * t1], [ox + ux * t0, y1, oz + uz * t0], mat, col);
  }
  for (const s of [1, 3, 5]) {
    const a = P[s], b = P[s + 1], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    q(s, 0, largo(s), Y0, YT, 0, 'ladrillo', BR);
    for (const y of [Y0, YT]) {
      cuad([a[0], y, a[1]], [m[0], y, m[1]], [b[0], y, b[1]], [b[0], y, a[1]], 'concreto', 0x8f8579);
    }
  }
  q(7, 0, largo(7), Y0, YT, 0, 'ladrillo', BR);
  pano('der', 1.2, 1.5, Y0, YT, XR, 'ladrillo', BR);
  for (const y of [Y0, YT]) {
    cuad([11.68, y, 0.14], [XR, y, 1.2], [XR, y, 1.5], [11.68, y, 1.5], 'concreto', 0x8f8579);
  }

  // upright-brick courses
  const bandas = [[Y0, 2.95], [YT - 0.2, YT]];
  for (const y of SILL) { bandas.push([y + HV + 0.02, y + HV + 0.24]); bandas.push([y - 0.14, y - 0.01]); }
  for (const b of bandas) {
    for (let s = 0; s < 8; s++) q(s, 0, largo(s), b[0], b[1], 0.015, 'ladrillo', BAND);
    pano('der', 1.2, ZB, b[0], b[1], XR + 0.015, 'ladrillo', BAND);
  }

  // ---------- windows ----------
  function vent(cara, a0, a1, y, p, n, col, h){
    const H = h || HV, ym = y + H * 0.7;
    ventana(cara, a0, a1, y, ym, p, {vidrio: col, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: n, ny: 1});
    ventana(cara, a0, a1, ym, y + H, p, {vidrio: col, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: n, ny: 1});
  }
  function ventOb(s, t0, t1, y, n, col){
    q(s, t0, t1, y, y + HV, 0.025, 'metal', MARCO);
    const w = (t1 - t0) / n, ym = y + HV * 0.7;
    for (let i = 0; i < n; i++) {
      const a = t0 + i * w + 0.035, b = t0 + (i + 1) * w - 0.035;
      q(s, a, b, y + 0.05, ym - 0.025, 0.045, 'vidrio', col);
      q(s, a, b, ym + 0.025, y + HV - 0.05, 0.045, 'vidrio', col);
    }
  }
  function cortina(a0, a1, y, p, col){
    pano('frente', a0, a1, y + 0.07, y + HV * 0.7 - 0.05, p - 0.035, 'liso', col);
  }
  for (let f = 0; f < 4; f++) {
    const y = SILL[f], g = GL[f];
    if (f < 3) {
      vent('frente', 1.7, 4.28, y, 1.5, f === 0 ? 2 : 3, g);
      ventOb(1, 0.02, largo(1) - 0.02, y, 1, g);
      vent('frente', 4.97, 7.88, y, 0.9, 3, g);
      ventOb(3, 0.02, largo(3) - 0.02, y, 1, f === 2 ? 0xa89d78 : g);
      vent('frente', 8.52, 10.28, y, 0.42, 2, g);
      ventOb(5, 0.02, largo(5) - 0.02, y, 1, g);
      vent('frente', 10.72, 11.66, y, 0.14, 1, g);
    } else {
      vent('frente', 2.3, 3.8, y, 1.5, 2, g);
      ventOb(1, 0.02, largo(1) - 0.02, y, 1, g);
      vent('frente', 4.97, 6.4, y, 0.9, 2, g);
      vent('frente', 6.8, 7.88, y, 0.9, 1, g);
      ventOb(3, 0.02, largo(3) - 0.02, y, 1, 0x3f5488);
      vent('frente', 8.52, 9.8, y, 0.42, 1, g);
      vent('frente', 10.76, 11.66, y, 0.14, 1, g);
    }
    ventOb(7, 0.03, 1.02, y, 2, f === 1 ? 0x76545c : f === 0 ? g : 0x566a90);
    // vent grille near the left end
    const v = y + 1.2;
    caja(0.55, 1.05, v, v + 0.25, 1.46, 1.5, 'metal', DARK);
    for (let k = 0; k < 3; k++) caja(0.55, 1.05, v + 0.03 + k * 0.08, v + 0.06 + k * 0.08, 1.43, 1.46, 'metal', 0x6b5145);
  }
  // pale curtains seen in the 3rd and 4th floors
  cortina(1.8, 2.5, SILL[1], 1.5, 0xb9bcc0);
  cortina(2.65, 3.35, SILL[1], 1.5, 0xaaaeb5);
  cortina(5.05, 5.85, SILL[1], 0.9, 0xb3b6bb);
  cortina(1.8, 2.5, SILL[2], 1.5, 0x9ba1a8);
  cortina(8.6, 9.33, SILL[2], 0.42, 0xb5a985);

  // right side facade (side street)
  for (let f = 0; f < 4; f++) {
    const y = SILL[f], g = GL[f];
    vent('der', f === 0 ? 1.9 : 2.5, 4.7, y, XR, f === 0 ? 3 : 2, g);
    vent('der', 5.5, 6.4, y + 0.25, XR, 1, g, 1.2);
    vent('der', 7.8, 9.7, y, XR, 2, g);
    vent('der', 11.0, 12.9, y, XR, 2, g);
    vent('der', 14.6, 16.7, y, XR, 2, g);
  }
  // left party wall: weathered grey render
  pano('izq', 1.5, ZB, Y0, YT, XL - 0.02, 'concreto', 0x74726e);
  pano('izq', 2.3, ZB, 0, Y0, XL - 0.02, 'concreto', 0x74726e);
  // back
  for (let f = 0; f < 4; f++) {
    for (const x of [1.6, 5.2, 8.9]) vent('fondo', x, x + 1.8, SILL[f], ZB, 2, GL[f]);
  }
  caja(5.6, 6.6, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x54565a);

  // ---------- ground floor, main street ----------
  const pilar = (a, b, c, m) => caja(a, b, 0, Y0, 1.5, 2.3, m || 'ladrillo', c || BR);
  pilar(XL, 0.15);
  pilar(1.45, 2.0);
  pilar(5.3, 5.6, 0x40325f, 'liso');
  pilar(8.6, 9.0);
  pilar(11.85, XR);
  // residential entrance: grille, dark hall, stairs, folded gate
  pano('frente', 0.15, 1.45, 0, Y0, 2.28, 'liso', 0x262220);
  caja(0.15, 1.45, 1.95, 2.02, 1.52, 1.6, 'metal', 0x6a6046);
  pano('frente', 0.15, 1.45, 2.02, Y0, 1.6, 'liso', 0x3b3a30);
  for (let i = 0; i <= 6; i++) caja(0.15 + i * 0.21, 0.19 + i * 0.21, 2.02, Y0, 1.55, 1.6, 'metal', 0x776c4e);
  for (let j = 1; j < 3; j++) caja(0.15, 1.45, 2.02 + j * 0.22, 2.05 + j * 0.22, 1.55, 1.6, 'metal', 0x776c4e);
  for (let i = 0; i < 4; i++) caja(0.15, 0.85, 0, 0.18 * (i + 1), 1.75 + i * 0.13, 2.28, 'concreto', 0x5a4038);
  pano('frente', 0.85, 1.2, 0, 1.95, 2.25, 'liso', 0xa8a49c);
  for (let i = 0; i < 4; i++) caja(1.2 + i * 0.06, 1.24 + i * 0.06, 0, 1.95, 1.56, 1.85, 'metal', 0x6d5a2e);
  // notices on the brick pier
  pano('frente', 1.55, 1.9, 1.35, 1.65, 1.48, 'liso', 0xc9c8c4);
  pano('frente', 1.52, 1.66, 2.2, 2.6, 1.48, 'liso', 0x2d3a78);

  // open shops
  function local(a, b){
    pano('frente', a, b, 0, Y0, 2.27, 'liso', DARK);
    caja(a, b, 0, 0.1, 1.5, 2.3, 'concreto', 0x7d4a3a);
    caja(a, b, 2.4, Y0, 1.55, 1.85, 'metal', 0x4a4541);
    caja(a, b, 2.34, 2.4, 1.52, 1.6, 'metal', 0x2c2a29);
  }
  local(2.0, 5.3);
  local(5.6, 8.6);
  const C = [0xb23a3a, 0x3f8f96, 0xd0a23c, 0x7a4f96, 0xc9c5bc, 0x3e7d46, 0xc76a8c, 0x38568f];
  for (let j = 0; j < 5; j++) {
    const y = 0.3 + j * 0.36;
    caja(2.5, 5.2, y, y + 0.04, 1.98, 2.28, 'metal', 0x8c8f90);
    for (let i = 0; i < 12; i++) {
      const x = 2.55 + i * 0.22;
      caja(x, x + 0.16, y + 0.04, y + 0.16 + ((i * 3 + j) % 4) * 0.035, 2.05, 2.28, 'liso', C[(i * 5 + j * 3) % 8]);
    }
  }
  for (let i = 0; i < 6; i++) {
    const x = 3.3 + i * 0.3, h = 0.4 + (i % 3) * 0.12;
    caja(x, x + 0.2, 2.36 - h, 2.36, 1.62, 1.68, 'liso', [0xc4c6cc, 0x56617c, 0xc7bfae, 0xb92e33, 0x4a9a4e, 0x33343c][i]);
  }
  for (let i = 0; i < 9; i++) {
    const x = 5.7 + i * 0.31, h = 0.6 + (i % 3) * 0.14;
    caja(x, x + 0.24, 2.36 - h, 2.36, 1.62, 1.7, 'liso', [0xa93038, 0x37343a, 0x9a8868, 0x5b4a45, 0xc18493, 0x3b4a68, 0x8a8378, 0x742d35, 0x44474a][i]);
    caja(x, x + 0.24, 0.75, 0.75 + h, 2.1, 2.28, 'liso', C[(i * 3 + 2) % 8]);
  }
  aviso('frente', 5.33, 5.57, 1.5, 2.3, 1.48, 'MODA', {fondo: 0x3a2f75, tinta: 0xf0e8f0});
  aviso('frente', 5.33, 5.57, 0.5, 1.2, 1.48, 'RECARGAS', {fondo: 0xc5792d, tinta: 0xffffff});

  // glazed corner shop
  pano('frente', 9.0, 11.85, 0, Y0, 2.27, 'liso', 0x4c3a30);
  caja(9.0, 11.85, 0, 0.12, 1.6, 2.3, 'concreto', 0x7c746b);
  caja(9.0, 11.85, 2.3, Y0, 1.6, 2.3, 'liso', 0x6b4030);
  caja(9.0, 11.85, 0.12, 2.3, 1.75, 2.3, 'liso', 0x695a4c);
  ventana('frente', 9.05, 10.5, 0.12, 2.3, 1.75, {vidrio: 0x93a5a8, marco: 0xe4e4e0, nx: 2, ny: 2});
  ventana('frente', 10.6, 11.8, 0.12, 2.3, 1.75, {vidrio: 0x7f8f92, marco: 0xe4e4e0, nx: 2, ny: 1});
  aviso('frente', 9.05, 11.8, 2.32, 2.67, 1.58, 'PANADERIA CAFETERIA', {fondo: 0x7a4427, tinta: 0xf0d79a});

  // projecting signs
  caja(XL, 1.7, 2.75, 3.62, 1.28, 1.5, 'metal', 0x8b8b88);
  aviso('frente', 0.06, 1.05, 2.79, 3.58, 1.265, 'CLUB MIXTO BILLARES TRIANGULO', {fondo: 0xd5d3d0, tinta: 0xb4486a});
  aviso('frente', 1.05, 1.67, 2.79, 3.58, 1.265, 'POKER', {fondo: 0xd8cdd0, tinta: 0xa65b70});
  caja(5.9, 7.4, 2.8, 3.5, 0.76, 0.9, 'metal', 0x8a7a30);
  aviso('frente', 5.93, 7.37, 2.83, 3.47, 0.745, 'EL BAUL DE LA MODA', {fondo: 0xd9c545, tinta: 0xb52f2c});
  caja(3.5, 3.75, 2.76, 2.88, 1.47, 1.5, 'metal', 0x2f5a50);

  // ---------- ground floor, side street ----------
  const S = XR;
  pano('der', 2.5, 5.9, 0.1, 2.35, S + 0.01, 'liso', 0x40332c);
  ventana('der', 2.6, 4.2, 0.12, 2.3, S + 0.01, {vidrio: 0x8b9a9c, marco: 0xd8d8d4, saliente: 0.04, nx: 2, ny: 2});
  ventana('der', 4.3, 5.8, 0.12, 2.3, S + 0.01, {vidrio: 0x7b8a8c, marco: 0xd8d8d4, saliente: 0.04, nx: 2, ny: 1});
  aviso('der', 2.5, 5.9, 2.36, 2.72, S + 0.03, 'PANADERIA CAFETERIA', {fondo: 0x7a4427, tinta: 0xf0d79a});
  // painted wall with graffiti
  pano('der', 6.8, 10.0, 0, 2.4, S + 0.01, 'ladrillo', 0x80505a);
  aviso('der', 7.3, 9.6, 0.9, 2.1, S + 0.03, 'GEO', {fondo: 0x80606c, tinta: 0xd5d0d8});
  aviso('der', 7.4, 9.9, 2.98, 3.6, S + 0.04, 'BILLARES', {fondo: 0xcfccc8, tinta: 0xa54860});
  // side shop and roller shutter
  pano('der', 10.7, 13.4, 0, 2.3, S + 0.01, 'liso', DARK);
  ventana('der', 10.8, 12.3, 0.4, 2.2, S + 0.01, {vidrio: 0x5f6c70, marco: 0x4a4a4a, saliente: 0.04, nx: 2, ny: 1});
  aviso('der', 10.7, 13.4, 2.32, 2.7, S + 0.03, 'RESTAURANTE', {fondo: 0xc79a35, tinta: 0x4a1f1a});
  pano('der', 14.2, 17.2, 0, 2.4, S + 0.01, 'metal', 0x6c6e70);
  for (let k = 1; k < 10; k++) caja(S, S + 0.03, k * 0.24, k * 0.24 + 0.03, 14.2, 17.2, 'metal', 0x55575a);
}
