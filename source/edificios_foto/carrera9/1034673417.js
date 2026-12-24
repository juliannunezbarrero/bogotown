export const medidas = { ancho: 8.0, fondo: 18.1, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdcdcd8, BL2 = 0xc9c9c4, GR = 0x8f8f8a, OSC = 0x2b2c2b;
  const XD = 4.7, XF = 7.85, ZB = 1.9, ZG = 2.3, ZV = 0.5, ZT = 15.6;

  // ---------- main volumes ----------
  caja(0.02, XD, 0, 5.6, ZB, ZT, 'ladrillo', BL);
  caja(XD, XF, 0, 5.3, ZG, ZT, 'ladrillo', BL2);
  caja(XD, XF, 2.5, 5.3, ZV, ZG, 'liso', BL);
  caja(0.02, 2.45, 0, 3.0, ZT, 17.9, 'ladrillo', BL2);

  // parapets and copings of the white wall
  caja(0.02, XD, 5.6, 5.95, ZB, ZB + 0.18, 'ladrillo', BL);
  caja(0.02, 0.2, 5.6, 5.95, ZB + 0.18, ZT, 'ladrillo', BL2);
  caja(XD - 0.18, XD, 5.6, 5.95, ZB + 0.18, ZT, 'ladrillo', BL2);
  caja(0.2, XD - 0.18, 5.6, 5.95, ZT - 0.18, ZT, 'ladrillo', BL2);
  caja(0.02, XD, 5.95, 6.0, ZB, ZB + 0.22, 'concreto', GR);

  // roofs
  techo(0.2, XD - 0.18, ZB + 0.18, ZT - 0.18, 5.62, 'concreto', 0x85847f);
  techo(XD, XF, 2.6, ZT, 5.32, 'metal', 0x9a9b98);
  for (let i = 0; i < 12; i++) {
    const z = 3.4 + i * 1.0;
    caja(XD, XF, 5.3, 5.36, z, z + 0.06, 'metal', 0x858683);
  }
  techo(0.02, 2.45, ZT, 17.9, 3.02, 'concreto', 0x85847f);
  caja(1.4, 3.0, 5.6, 5.85, 6.5, 8.5, 'concreto', 0xa5a49e);
  techo(1.5, 2.9, 6.6, 8.4, 5.87, 'vidrio', 0x7f9299);

  // ---------- white painted wall: stains, lamp, conduits ----------
  pano('frente', 0.02, XD, 0, 0.14, ZB - 0.01, 'concreto', 0x8b8a84);
  const manchas = [[0.5, 0.25, 0.7], [1.5, 0.12, 1.1], [2.35, 0.3, 0.45], [3.4, 0.14, 0.9], [4.1, 0.3, 0.6]];
  for (const m of manchas) pano('frente', m[0], m[0] + m[1], 5.95 - m[2], 5.94, ZB - 0.008, 'liso', 0xc6c6c0);
  const parches = [[0.7, 4.6], [1.9, 3.5], [2.7, 4.9], [3.7, 2.9], [0.4, 3.1], [4.2, 4.2]];
  for (const m of parches) pano('frente', m[0], m[0] + 0.22, m[1], m[1] + 0.1, ZB - 0.008, 'liso', 0xa9a49b);
  caja(3.0, 3.22, 3.85, 4.02, ZB - 0.17, ZB, 'metal', OSC);
  caja(3.09, 3.12, 4.02, 5.95, ZB - 0.03, ZB, 'metal', 0x6d6d69);
  caja(2.2, 2.25, 5.7, 6.45, ZB - 0.05, ZB, 'metal', 0x4a4a48);
  caja(2.05, 2.4, 6.25, 6.29, ZB - 0.05, ZB, 'metal', 0x4a4a48);
  // sagging cable
  const cable = [[3.12, 5.5], [3.3, 4.4], [3.65, 3.5], [4.1, 3.0], [4.68, 2.85]];
  for (let i = 0; i < cable.length - 1; i++) {
    const a = cable[i], b = cable[i + 1];
    cuad([a[0], a[1], ZB - 0.02], [b[0], b[1], ZB - 0.02], [b[0] + 0.02, b[1] + 0.03, ZB - 0.02], [a[0] + 0.02, a[1] + 0.03, ZB - 0.02], 'liso', 0x3a3a38);
  }

  // ---------- graffiti ----------
  const q = (pts, d, c) => cuad(
    [pts[0][0], pts[0][1], ZB - d], [pts[1][0], pts[1][1], ZB - d],
    [pts[2][0], pts[2][1], ZB - d], [pts[3][0], pts[3][1], ZB - d], 'liso', c);
  const ROSA = 0xd88591, NEG = 0x3a2a30, AZ = 0x8fb0c4, ROJO = 0xb5434c;
  // blue haze behind
  q([[0.9, 0.95], [3.9, 0.9], [4.2, 1.4], [1.4, 1.45]], 0.012, AZ);
  // upper pink character
  q([[0.72, 1.75], [1.3, 1.12], [1.7, 2.42], [0.85, 2.44]], 0.018, NEG);
  q([[1.25, 1.12], [3.1, 1.18], [3.68, 1.8], [1.6, 2.44]], 0.018, NEG);
  q([[0.82, 1.77], [1.32, 1.22], [1.66, 2.33], [0.92, 2.35]], 0.026, ROSA);
  q([[1.3, 1.2], [3.05, 1.26], [3.54, 1.79], [1.62, 2.33]], 0.026, ROSA);
  q([[1.2, 1.55], [3.1, 1.48], [3.4, 1.7], [1.3, 1.68]], 0.034, NEG);
  for (let i = 0; i < 6; i++) {
    const x = 1.4 + i * 0.29;
    q([[x, 1.53], [x + 0.18, 1.53], [x + 0.16, 1.64], [x + 0.03, 1.64]], 0.042, 0xe8e2df);
  }
  q([[1.5, 1.95], [2.5, 1.85], [2.6, 1.9], [1.55, 2.02]], 0.034, ROJO);
  // lower lettering: red outlines with white / pink fill
  const letras = [[0.45, 1.45, 0.95], [1.5, 2.35, 0.85], [2.4, 3.4, 1.05], [3.45, 4.5, 0.9]];
  letras.forEach((l, i) => {
    const a = l[0], b = l[1], h = l[2];
    q([[a, 0.18], [b, 0.12], [b - 0.08, h], [a + 0.12, h - 0.05]], 0.018, ROJO);
    q([[a + 0.09, 0.25], [b - 0.09, 0.2], [b - 0.17, h - 0.08], [a + 0.19, h - 0.13]], 0.026, i % 2 ? 0xe3a9ae : 0xe6dcda);
    q([[a + 0.3, 0.42], [b - 0.3, 0.38], [b - 0.36, 0.56], [a + 0.36, 0.6]], 0.034, ROJO);
  });
  q([[2.5, 0.98], [2.75, 0.98], [2.68, 1.25], [2.6, 1.25]], 0.022, ROJO);
  q([[3.1, 0.98], [3.35, 0.98], [3.25, 1.25], [3.17, 1.25]], 0.022, ROJO);

  // ---------- projecting upper shop volume ----------
  caja(4.55, 7.88, 5.3, 5.52, 0.1, 2.6, 'concreto', 0xd2d1cb);
  caja(XD - 0.08, 7.87, 2.42, 2.62, ZV - 0.12, ZG, 'concreto', 0xd6d6d1);
  ventana('frente', XD + 0.12, XF - 0.1, 4.84, 5.24, ZV, {vidrio: 0x59666a, marco: 0xc8c8c4, grosor: 0.05, nx: 5, ny: 1});
  ventana('der', 0.75, 2.1, 4.84, 5.24, XF, {vidrio: 0x59666a, marco: 0xc8c8c4, grosor: 0.03, saliente: 0.03, nx: 2, ny: 1});

  // tomato billboard
  const z0 = ZV - 0.06;
  caja(XD + 0.08, XF - 0.03, 2.66, 4.78, z0, ZV, 'metal', 0x4c5a3a);
  pano('frente', XD + 0.12, XF - 0.07, 3.28, 4.74, z0 - 0.01, 'liso', 0x6f8a3e);
  pano('frente', XD + 0.12, XD + 0.62, 3.28, 4.74, z0 - 0.015, 'liso', 0x8fa257);
  const hex = (x, y, r, z, c) => {
    const w = r * 0.5, h = r * 0.87;
    cuad([x - r, y, z], [x + r, y, z], [x + w, y + h, z], [x - w, y + h, z], 'liso', c);
    cuad([x - w, y - h, z], [x + w, y - h, z], [x + r, y, z], [x - r, y, z], 'liso', c);
  };
  const rojos = [0xc4422d, 0xb43524, 0xd0553a];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) {
    const x = 5.32 + i * 0.4 + (j % 2) * 0.16, y = 3.62 + j * 0.27;
    hex(x, y, 0.19, z0 - 0.02 - 0.003 * ((i + j) % 2), rojos[(i * 2 + j) % 3]);
    hex(x - 0.04, y + 0.07, 0.045, z0 - 0.03, 0x5f7a35);
  }
  // vegetable strip and lettering
  pano('frente', XD + 0.12, XF - 0.07, 2.7, 3.24, z0 - 0.01, 'liso', 0x3f6b2c);
  const verdes = [0x7da23c, 0xc9a93a, 0x567f30, 0xd07a32];
  for (let i = 0; i < 10; i++) {
    const x = 6.2 + i * 0.145;
    cuad([x, 2.74, z0 - 0.02], [x + 0.1, 2.74, z0 - 0.02], [x + 0.2, 3.18, z0 - 0.02], [x + 0.08, 3.18, z0 - 0.02], 'liso', verdes[i % 4]);
  }
  aviso('frente', XD + 0.16, 6.15, 2.76, 3.2, z0 - 0.025, 'Casa Real', {fondo: 0x3f7a35, tinta: 0xf2f2e8});
  // side sign, seen from the right
  aviso('der', 0.6, 2.2, 2.75, 3.4, XF + 0.012, 'Casa Real', {fondo: 0x3f7a35, tinta: 0xf2f2e8});

  // ---------- ground floor: gate under the overhang ----------
  caja(7.5, XF, 0, 2.42, 0.7, ZG, 'liso', BL);
  caja(XD, XD + 0.12, 0, 2.42, ZB, ZG, 'liso', BL2);
  const g0 = XD + 0.12, g1 = 7.5;
  pano('frente', g0, g1, 0, 2.42, ZG - 0.01, 'metal', 0xb9bab6);
  ventana('frente', g0 + 0.08, g1 - 0.08, 1.62, 2.24, ZG - 0.02, {vidrio: 0x39423f, marco: 0xd2d2ce, grosor: 0.06, nx: 4, ny: 1});
  rejilla(g0, g1, 0.06, 1.56, 4, 1, (a0, a1, y0, y1, i) => {
    caja(a0, a1, y0, y1, ZG - 0.08, ZG, 'metal', 0xd4d5d1);
    for (let k = 0; k < 7; k++) {
      const y = 0.72 + k * 0.1;
      pano('frente', a0 + 0.1, a1 - 0.1, y, y + 0.035, ZG - 0.09, 'metal', 0x8e908d);
    }
    pano('frente', a0 + 0.1, a1 - 0.1, 0.16, 0.6, ZG - 0.09, 'metal', 0xc4c5c1);
    if (i > 0) pano('frente', a0 - 0.015, a0 + 0.015, y0, y1, ZG - 0.095, 'metal', 0x6e706d);
  }, {margenX: 0.03, margenY: 0});
  caja(6.0, 6.05, 0.85, 1.1, ZG - 0.14, ZG - 0.08, 'metal', OSC);
  caja(7.6, 7.76, 1.3, 1.65, 0.62, 0.7, 'metal', 0x8b8d8a);

  // ---------- black water tank ----------
  const cx = 6.0, cz = 3.7, n = 12, yb = 5.3, yt = 6.25;
  const pt = (i, r, y) => {
    const t = (i % n) * Math.PI * 2 / n;
    return [cx + r * Math.cos(t), y, cz + r * Math.sin(t)];
  };
  for (let i = 0; i < n; i++) {
    cuad(pt(i, 0.5, yb), pt(i + 1, 0.5, yb), pt(i + 1, 0.62, yt), pt(i, 0.62, yt), 'liso', 0x1e1f20);
    cuad(pt(i, 0.67, yt - 0.1), pt(i + 1, 0.67, yt - 0.1), pt(i + 1, 0.67, yt), pt(i, 0.67, yt), 'liso', 0x2a2b2c);
    cuad(pt(i, 0.67, yt), pt(i + 1, 0.67, yt), pt(i + 1, 0.22, yt + 0.15), pt(i, 0.22, yt + 0.15), 'liso', 0x262728);
  }
  for (let i = 0; i < n; i += 2)
    cuad([cx, yt + 0.15, cz], pt(i, 0.22, yt + 0.15), pt(i + 1, 0.22, yt + 0.15), pt(i + 2, 0.22, yt + 0.15), 'liso', 0x303132);

  // ---------- back and party walls ----------
  ventana('fondo', 3.1, 4.3, 3.6, 4.8, ZT, {vidrio: 0x55646a, marco: 0xb5b5b0, nx: 2, ny: 1, saliente: 0.04});
  ventana('fondo', 5.3, 6.9, 3.6, 4.8, ZT, {vidrio: 0x55646a, marco: 0xb5b5b0, nx: 3, ny: 1, saliente: 0.04});
  ventana('fondo', 5.3, 6.9, 1.0, 2.1, ZT, {vidrio: 0x55646a, marco: 0xb5b5b0, nx: 3, ny: 1, saliente: 0.04});
  caja(3.3, 4.2, 0, 2.1, ZT, ZT + 0.04, 'metal', 0x777a78);
  ventana('fondo', 0.7, 1.8, 1.1, 2.1, 17.9, {vidrio: 0x55646a, marco: 0xb5b5b0, nx: 2, ny: 1, saliente: 0.04});
  pano('der', ZG, ZT, 2.5, 2.7, XF + 0.01, 'concreto', 0xb0afa9);
  pano('der', ZG, ZT, 0, 0.3, XF + 0.01, 'concreto', 0x96958f);
  pano('izq', ZB, ZT, 2.6, 2.8, 0.01, 'concreto', 0xb0afa9);
}
