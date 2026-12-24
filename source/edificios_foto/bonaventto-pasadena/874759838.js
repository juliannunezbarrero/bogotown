export const medidas = { ancho: 12, fondo: 23.1, alto: 16 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8623f, BR2 = 0x94533a, BR3 = 0xb56f4a, BRD = 0x7a4431;
  const NEG = 0x25221f, MARCO = 0x35291f, VID = 0xaeb6b8, CON = 0xb5aea2, GRIS = 0x8b8880;
  const Y1 = 3.4, H = 2.7, YT = 14.2, YP = 14.8;
  const ZA = 0.9, ZB = 0.3, ZP = 0.02;
  const S = Math.SQRT1_2;

  // ---------- Upper volumes (with light well on the left side) ----------
  caja(0.1, 12, Y1, YT, ZA, 8.0, 'ladrillo', BR);
  caja(2.2, 12, 0, YT, 8.0, 12.0, 'ladrillo', BR);
  caja(0.1, 12, 0, YT, 12.0, 23.0, 'ladrillo', BR);
  caja(3.0, 9.0, Y1, YT, ZB, ZA, 'ladrillo', BR);
  caja(5.2, 6.9, Y1, YP, ZP, ZB, 'ladrillo', BR3);

  // Chamfered sides of the two bays: s = 0 left bay, s = 1 right bay
  function pt(s, t, off, y){
    return s === 0
      ? [2.4 + 0.6 * t - S * off, y, 0.9 - 0.6 * t - S * off]
      : [9.0 + 0.6 * t + S * off, y, 0.3 + 0.6 * t - S * off];
  }
  function chaf(s, t0, t1, y0, y1, off, mat, col){
    cuad(pt(s, t0, off, y0), pt(s, t1, off, y0), pt(s, t1, off, y1), pt(s, t0, off, y1), mat, col);
  }
  for (let s = 0; s < 2; s++) chaf(s, 0, 1, Y1, YT, 0, 'ladrillo', BR2);

  // Horizontal brick course following the stepped facade
  function banda(y0, y1, o, mat, col){
    caja(0.1, 2.4, y0, y1, ZA - o, ZA, mat, col);
    caja(3.0, 5.2, y0, y1, ZB - o, ZB, mat, col);
    caja(5.2 - o, 6.9 + o, y0, y1, ZP - o, ZB, mat, col);
    caja(6.9, 9.0, y0, y1, ZB - o, ZB, mat, col);
    caja(9.6, 12, y0, y1, ZA - o, ZA, mat, col);
    chaf(0, 0, 1, y0, y1, o, mat, col);
    chaf(1, 0, 1, y0, y1, o, mat, col);
  }
  banda(Y1, Y1 + 0.24, 0.05, 'ladrillo', BR2);

  // ---------- Soffit of the overhang ----------
  const ys = Y1 - 0.01;
  function sof(x0, x1, z0, z1){
    cuad([x0, ys, z0], [x1, ys, z0], [x1, ys, z1], [x0, ys, z1], 'liso', 0xc9c3b8);
  }
  sof(0.1, 12, ZA, 4.5);
  sof(3.0, 9.0, ZB, ZA);
  sof(5.2, 6.9, ZP, ZB);
  cuad([3.0, ys, 0.9], [2.4, ys, 0.9], [2.7, ys, 0.6], [3.0, ys, 0.3], 'liso', 0xc9c3b8);
  cuad([9.0, ys, 0.9], [9.6, ys, 0.9], [9.3, ys, 0.6], [9.0, ys, 0.3], 'liso', 0xc9c3b8);

  // ---------- Railing with X pattern, between two plan points ----------
  function equis(ax, az, bx, bz, y, h, n){
    const q = (t, yy) => [ax + (bx - ax) * t, yy, az + (bz - az) * t];
    const barra = (t0, y0, t1, y1, g) =>
      cuad(q(t0, y0), q(t1, y1), q(t1, y1 + g), q(t0, y0 + g), 'metal', NEG);
    barra(0, y, 1, y, 0.05);
    barra(0, y + h, 1, y + h, 0.05);
    for (let i = 0; i < n; i++){
      const a = i / n, b = (i + 1) / n;
      barra(a, y, b, y + h, 0.045);
      barra(a, y + h, b, y, 0.045);
    }
  }

  // Flat window with brick surround
  function plana(a0, a1, y0, y1, p, corte){
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.05});
    const m = a0 + (a1 - a0) * corte;
    caja(m - 0.03, m + 0.03, y0, y1, p - 0.05, p, 'metal', MARCO);
    caja(a0 - 0.2, a0, y0 - 0.2, y1 + 0.2, p - 0.07, p, 'ladrillo', BR3);
    caja(a1, a1 + 0.2, y0 - 0.2, y1 + 0.2, p - 0.07, p, 'ladrillo', BR3);
    caja(a0, a1, y1, y1 + 0.2, p - 0.07, p, 'ladrillo', BR3);
    caja(a0 - 0.2, a1 + 0.2, y0 - 0.2, y0, p - 0.12, p, 'ladrillo', BR2);
    techo(a0 - 0.2, a1 + 0.2, p - 0.12, p, y0 + 0.004, 'ladrillo', BR2);
    equis(a0 + 0.03, p - 0.08, a1 - 0.03, p - 0.08, y0 + 0.06, 0.38, 5);
  }

  // Bay window: front pane plus glazed chamfer
  function mirador(s, y0, y1){
    const a0 = s === 0 ? 3.0 : 7.1, a1 = s === 0 ? 4.9 : 9.0;
    ventana('frente', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.05});
    const m = a0 + (a1 - a0) * 0.27;
    caja(m - 0.03, m + 0.03, y0, y1, ZB - 0.05, ZB, 'metal', MARCO);
    // chamfer glass and frame
    chaf(s, 0.04, 0.96, y0, y1, 0.02, 'vidrio', VID);
    chaf(s, 0, 0.09, y0, y1, 0.045, 'metal', MARCO);
    chaf(s, 0.91, 1, y0, y1, 0.045, 'metal', MARCO);
    chaf(s, 0, 1, y1 - 0.07, y1, 0.045, 'metal', MARCO);
    chaf(s, 0, 1, y0, y0 + 0.07, 0.045, 'metal', MARCO);
    // surround
    const b0 = s === 0 ? a1 : a0 - 0.2;
    caja(b0, b0 + 0.2, y0 - 0.2, y1 + 0.2, ZB - 0.07, ZB, 'ladrillo', BR3);
    caja(a0, a1, y1, y1 + 0.2, ZB - 0.07, ZB, 'ladrillo', BR3);
    chaf(s, 0, 1, y1, y1 + 0.2, 0.07, 'ladrillo', BR3);
    const c0 = s === 0 ? a0 : a0 - 0.2, c1 = s === 0 ? a1 + 0.2 : a1;
    caja(c0, c1, y0 - 0.2, y0, ZB - 0.12, ZB, 'ladrillo', BR2);
    chaf(s, 0, 1, y0 - 0.2, y0, 0.12, 'ladrillo', BR2);
    cuad(pt(s, 0, 0, y0), pt(s, 1, 0, y0), pt(s, 1, 0.12, y0), pt(s, 0, 0.12, y0), 'ladrillo', BR2);
    // railing
    equis(a0 + 0.02, ZB - 0.08, a1 - 0.02, ZB - 0.08, y0 + 0.06, 0.38, 5);
    const p = pt(s, 0.02, 0.08, 0), q = pt(s, 0.98, 0.08, 0);
    equis(p[0], p[2], q[0], q[2], y0 + 0.06, 0.38, 2);
  }

  for (let i = 0; i < 4; i++){
    const y0 = Y1 + H * i + 0.6, y1 = y0 + 1.65;
    plana(0.5, 1.95, y0, y1, ZA, 0.3);
    mirador(0, y0, y1);
    mirador(1, y0, y1);
    plana(9.98, 11.55, y0, y1, ZA, 0.27);
  }

  // ---------- Parapet, cornice and roof ----------
  caja(0.1, 2.4, YT, YP, ZA, ZA + 0.2, 'ladrillo', BR);
  caja(9.6, 12, YT, YP, ZA, ZA + 0.2, 'ladrillo', BR);
  caja(2.4, 9.6, YT, YP, ZB, ZA + 0.2, 'ladrillo', BR);
  // dark soffits where the straight cornice flies over the chamfers
  cuad([2.4, YT, 0.3], [3.0, YT, 0.3], [2.7, YT, 0.6], [2.4, YT, 0.9], 'liso', 0x4a3027);
  cuad([9.6, YT, 0.3], [9.0, YT, 0.3], [9.3, YT, 0.6], [9.6, YT, 0.9], 'liso', 0x4a3027);
  function cornisa(y0, y1, o, mat, col){
    caja(0.1, 2.4, y0, y1, ZA - o, ZA + 0.2, mat, col);
    caja(9.6, 12, y0, y1, ZA - o, ZA + 0.2, mat, col);
    caja(2.4 - o, 9.6 + o, y0, y1, ZB - o, ZA + 0.2, mat, col);
    caja(5.2 - o, 6.9 + o, y0, y1, ZP - o, ZB, mat, col);
  }
  cornisa(14.36, 14.46, 0.05, 'ladrillo', BR2);
  cornisa(14.56, 14.7, 0.09, 'ladrillo', BR2);
  cornisa(YP - 0.02, YP + 0.05, 0.13, 'metal', 0x4d3a36);

  // perimeter parapets
  caja(0.1, 0.3, YT, YP, 1.1, 8.0, 'ladrillo', BR);
  caja(0.1, 2.2, YT, YP, 7.8, 8.0, 'ladrillo', BR);
  caja(2.2, 2.4, YT, YP, 7.8, 12.2, 'ladrillo', BR);
  caja(0.1, 2.2, YT, YP, 12.0, 12.2, 'ladrillo', BR);
  caja(0.1, 0.3, YT, YP, 12.2, 23.0, 'ladrillo', BR);
  caja(11.8, 12, YT, YP, 1.1, 23.0, 'ladrillo', BR);
  caja(0.3, 11.8, YT, YP, 22.8, 23.0, 'ladrillo', BR);
  // roof finish
  techo(0.3, 11.8, 1.1, 7.8, YT + 0.02, 'concreto', 0x8d857b);
  techo(2.4, 11.8, 7.8, 12.2, YT + 0.02, 'concreto', 0x8d857b);
  techo(0.3, 11.8, 12.2, 22.8, YT + 0.02, 'concreto', 0x8d857b);
  // stair core
  caja(4.6, 7.4, YT, 15.8, 9.0, 12.6, 'ladrillo', BR2);
  techo(4.6, 7.4, 9.0, 12.6, 15.82, 'concreto', 0x7d766d);
  pano('frente', 5.5, 6.4, YT + 0.02, 15.5, 8.98, 'metal', 0x4a4a48);

  // Brick chimney over the central pier
  caja(5.65, 6.75, YP, 15.75, 0.06, 1.0, 'ladrillo', BR3);
  caja(5.57, 6.83, 15.55, 15.65, -0.02, 1.08, 'ladrillo', BR2);
  caja(5.52, 6.88, 15.75, 15.95, -0.07, 1.13, 'ladrillo', BR2);
  pano('frente', 6.0, 6.4, 15.08, 15.42, 0.045, 'liso', 0x1c1816);
  pano('der', 0.35, 0.7, 15.08, 15.42, 6.765, 'liso', 0x1c1816);

  // ---------- Ground floor ----------
  caja(0.1, 12, 0, Y1, 4.5, 8.0, 'ladrillo', BRD);
  caja(0.1, 2.6, 0, Y1, ZA, 4.5, 'ladrillo', BR);
  caja(2.6, 4.6, 0, Y1, 1.9, 4.5, 'ladrillo', BR2);
  caja(4.6, 5.2, 0, Y1, 0.45, 4.5, 'ladrillo', BR);
  caja(8.1, 9.0, 0, Y1, 0.4, 4.5, 'ladrillo', BR);
  caja(11.4, 12, 0, Y1, ZA, 4.5, 'ladrillo', BR);

  // left window with security bars
  ventana('frente', 0.45, 2.15, 1.15, 2.95, ZA, {vidrio: 0x5d6668, marco: NEG, nx: 2, ny: 1});
  for (let i = 0; i < 9; i++){
    const x = 0.55 + i * 0.1875;
    pano('frente', x - 0.015, x + 0.015, 1.15, 2.95, ZA - 0.07, 'metal', NEG);
  }
  equis(0.48, ZA - 0.08, 2.12, ZA - 0.08, 1.2, 0.4, 5);
  caja(0.3, 2.3, 0.97, 1.15, ZA - 0.12, ZA, 'ladrillo', BR2);

  // pedestrian entrance, raised, with grey surround
  caja(2.6, 4.6, 0, 0.6, 0.6, 1.9, 'concreto', CON);
  caja(2.65, 4.55, 0, 0.45, 0.3, 0.6, 'concreto', CON);
  caja(2.65, 4.55, 0, 0.3, 0.0, 0.3, 'concreto', CON);
  caja(2.65, 4.55, 0, 0.15, -0.3, 0.0, 'concreto', CON);
  caja(2.7, 2.95, 0.6, 3.2, 1.8, 1.9, 'concreto', GRIS);
  caja(4.25, 4.5, 0.6, 3.2, 1.8, 1.9, 'concreto', GRIS);
  caja(2.95, 4.25, 2.95, 3.2, 1.8, 1.9, 'concreto', GRIS);
  ventana('frente', 2.95, 4.25, 0.6, 2.95, 1.9, {vidrio: 0x6f7a7a, marco: 0x3a3732, nx: 2, ny: 2});

  // recessed garage bay
  pano('frente', 5.2, 8.1, 0, Y1, 4.48, 'liso', 0x2b2220);
  ventana('frente', 5.5, 7.8, 1.5, 2.9, 4.47, {vidrio: 0x30383a, marco: NEG, nx: 4});
  pano('der', 1.4, 3.9, 1.5, 2.9, 5.22, 'vidrio', 0x3a4244);
  for (let i = 0; i < 6; i++) pano('der', 1.4 + i * 0.49, 1.45 + i * 0.49, 1.5, 2.9, 5.24, 'metal', NEG);
  caja(5.2, 8.1, 3.12, Y1, 0.42, 0.62, 'ladrillo', BR2);

  // metal gate with herringbone bars
  const zg = 1.3;
  caja(9.0, 11.4, 0, Y1, zg, zg + 0.1, 'metal', 0x25231d);
  const OR = 0x5b5440;
  rejilla(9.05, 11.35, 0.05, 3.3, 4, 5, (a0, a1, y0, y1, i, j) => {
    const w = a1 - a0, h = y1 - y0, sube = i % 2 === 0;
    for (let k = 0; k < 4; k++){
      const b = y0 + h * k / 4, d = h * 0.22;
      const l = sube ? b + d : b, r = sube ? b : b + d;
      cuad([a0, l, zg - 0.03], [a0 + w, r, zg - 0.03], [a0 + w, r + 0.035, zg - 0.03], [a0, l + 0.035, zg - 0.03], 'metal', OR);
    }
  }, {margenX: 0, margenY: 0});
  for (let i = 0; i <= 4; i++){
    const x = 9.03 + i * 0.585;
    caja(x - 0.03, x + 0.03, 0, 3.36, zg - 0.06, zg, 'metal', 0x37332a);
  }
  for (let j = 0; j <= 5; j++){
    const y = 0.05 + j * 0.65;
    caja(9.0, 11.4, y - 0.03, y + 0.05, zg - 0.07, zg, 'metal', 0x37332a);
  }
  pano('frente', 10.1, 10.42, 1.45, 1.7, zg - 0.08, 'liso', 0xe4e2dc);

  // building number on the central wall
  aviso('frente', 5.35, 6.35, 3.72, 3.95, ZP - 0.01, '121-41', {fondo: BR3, tinta: 0x1e1a18});

  // low brick walls: planter, ramp sides and gate side
  function murete(x0, x1, z0, z1, h){
    caja(x0, x1, 0, h, z0, z1, 'ladrillo', BR);
    caja(x0, x1, h, h + 0.08, z0, z1, 'ladrillo', BR3);
  }
  murete(0.2, 2.5, -1.3, -1.1, 0.6);
  murete(0.2, 0.4, -1.1, ZA, 0.6);
  murete(2.3, 2.5, -1.1, ZA, 0.6);
  caja(0.4, 2.3, 0, 0.5, -1.1, ZA, 'liso', 0x4d3e2d);
  murete(4.7, 4.95, -1.3, 0.45, 0.75);
  murete(8.4, 8.65, -1.0, 0.4, 0.4);
  murete(11.5, 11.95, -1.2, ZA, 1.1);

  // ---------- Sides, light well and back ----------
  for (let i = 0; i < 4; i++){
    const y0 = Y1 + H * i + 0.8, y1 = y0 + 1.3;
    ventana('izq', 9.0, 11.0, y0, y1, 2.2, {vidrio: 0x8f999b, marco: MARCO, nx: 2});
    for (let k = 0; k < 4; k++){
      const x = 0.9 + k * 2.85, w = k === 1 || k === 2 ? 1.4 : 1.9;
      ventana('fondo', x, x + w, y0 - 0.1, y1 + 0.1, 23.0, {vidrio: VID, marco: MARCO, nx: 2});
      caja(x - 0.1, x + w + 0.1, y0 - 0.25, y0 - 0.1, 23.0, 23.08, 'ladrillo', BR2);
    }
    caja(0.1, 12, Y1 + H * i - 0.1, Y1 + H * i + 0.1, 23.0, 23.04, 'ladrillo', BR2);
  }
  ventana('fondo', 1.2, 4.2, 0.1, 2.5, 23.0, {vidrio: 0x8f999b, marco: MARCO, nx: 3});
  ventana('fondo', 7.6, 10.6, 0.1, 2.5, 23.0, {vidrio: 0x8f999b, marco: MARCO, nx: 3});
}
