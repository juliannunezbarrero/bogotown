export const medidas = { ancho: 14.0, fondo: 21.6, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a6b48, LAD2 = 0x7d5238, BLANCO = 0xdfe1e4, GRIS = 0xb4b8bd,
        NAR = 0xc4472a, BEIGE = 0xb8a68a, OSC = 0x1c1e21, VID = 0x2a3238,
        MARCO = 0x8f8468, ROJO = 0xc8281e, LOSA = 0x8a8a87;
  const X0 = 0.1, XM = 5.2, XB = 6.2, X1 = 13.9, ZF = 21.5;

  // ---------- Ground floor, brick corner ----------
  caja(X0, XM, 0, 3.3, 0.3, ZF, 'ladrillo', LAD);
  caja(XM, XB, 0, 2.9, 0.3, ZF, 'ladrillo', LAD);
  // front brick layer with real openings
  caja(X0, 2.3, 0, 3.3, 0, 0.3, 'ladrillo', LAD);
  caja(2.3, 3.2, 2.5, 3.3, 0, 0.3, 'ladrillo', LAD);
  caja(3.2, 3.6, 0, 3.3, 0, 0.3, 'ladrillo', LAD);
  caja(3.6, XM, 0, 0.45, 0, 0.3, 'ladrillo', LAD);
  caja(3.6, XM, 2.6, 3.3, 0, 0.3, 'ladrillo', LAD);
  caja(XM, XB, 0, 2.9, 0, 0.3, 'ladrillo', LAD);
  // dark door
  pano('frente', 2.3, 3.2, 0, 2.5, 0.28, 'metal', OSC);
  caja(2.72, 2.78, 0, 2.5, 0.2, 0.3, 'metal', 0x303236);
  // window with menu pictures
  ventana('frente', 3.6, XM, 0.45, 2.6, 0.2, {vidrio: 0x20262a, marco: OSC, nx: 2, ny: 1});
  rejilla(3.75, 5.05, 0.7, 2.0, 2, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.13, 'liso', 0x35241c);
    const cx = (a0 + a1) / 2, cy = (y0 + y1) / 2;
    cuad([cx - 0.18, cy, 0.115], [cx, cy - 0.1, 0.115], [cx + 0.18, cy, 0.115], [cx, cy + 0.1, 0.115], 'liso', 0xc9a877);
  }, {margenX: 0.06, margenY: 0.05});
  aviso('frente', 3.75, 5.05, 2.1, 2.45, 0.12, 'MENÚ', {fondo: 0x241a16, tinta: 0xe8dcc0});
  // poster beside the entrance
  caja(5.42, 6.02, 0.25, 1.95, -0.06, 0, 'liso', 0x1d1816);
  aviso('frente', 5.47, 5.97, 1.5, 1.88, -0.07, 'Cali Mío', {fondo: 0x1d1816, tinta: 0xe0662a});
  pano('frente', 5.5, 5.94, 0.95, 1.4, -0.07, 'liso', 0xb9793f);
  pano('frente', 5.5, 5.94, 0.38, 0.85, -0.07, 'liso', 0xa8452a);

  // projecting beige cornice over the brick
  caja(0, XM, 3.0, 3.35, -0.25, 0, 'concreto', BEIGE);
  caja(0, X0, 3.0, 3.35, 0, 9.0, 'concreto', BEIGE);

  // ---------- Ground floor, white shop part ----------
  caja(XB, X1, 0, 2.9, 1.1, ZF, 'liso', BLANCO);
  caja(8.6, 8.95, 0, 2.9, 0, 1.1, 'liso', GRIS);
  caja(13.55, X1, 0, 2.9, 0, 1.1, 'liso', BLANCO);
  // recessed restaurant entrance
  ventana('frente', XB + 0.05, 7.2, 0, 2.6, 1.1, {vidrio: VID, marco: OSC, nx: 1, ny: 1});
  pano('frente', 7.2, 8.2, 0, 2.35, 1.08, 'vidrio', 0x15181a);
  ventana('frente', 8.2, 8.6, 0, 2.6, 1.1, {vidrio: VID, marco: 0xa8acae});
  caja(7.2, 8.2, 2.35, 2.6, 1.02, 1.1, 'liso', ROJO);
  // open glass leaf
  caja(7.17, 7.22, 0, 2.35, 0.3, 1.1, 'vidrio', 0x6f8580);
  // right-hand shop glazing
  caja(8.95, 13.55, 0, 0.2, 0.3, 1.1, 'concreto', 0x55565a);
  caja(8.95, 13.55, 2.65, 2.9, 0.3, 1.1, 'metal', OSC);
  caja(8.95, 13.55, 0.2, 2.65, 0.42, 1.1, 'liso', OSC);
  ventana('frente', 8.95, 10.3, 0.2, 2.65, 0.4, {vidrio: VID, marco: OSC, nx: 2});
  ventana('frente', 10.3, 11.2, 0.05, 2.65, 0.4, {vidrio: 0x20282a, marco: 0x3a3d40});
  ventana('frente', 11.2, 12.25, 0.2, 2.65, 0.4, {vidrio: VID, marco: OSC});
  // green panel with round yellow logo
  caja(12.25, 13.55, 0.2, 2.65, 0.25, 0.42, 'liso', 0x3f7455);
  for (let i = 0; i < 6; i++) {
    const a = 12.3 + i * 0.21;
    pano('frente', a, a + 0.07, 0.2, 2.65, 0.24, 'liso', i % 2 ? 0x8a9a68 : 0x2c5a42);
  }
  const disco = (cx, cy, r, z, col) => {
    const n = 16, P = k => [cx + r * Math.cos(2 * Math.PI * k / n), cy + r * Math.sin(2 * Math.PI * k / n), z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], P(k), P(k + 1), P(k + 2), 'liso', col);
  };
  disco(12.9, 1.85, 0.62, 0.21, 0xd9a92e);
  disco(12.9, 1.85, 0.50, 0.19, 0x5a3a1c);
  disco(12.9, 1.85, 0.46, 0.17, 0xd9a92e);
  // heart emblem
  cuad([12.9, 1.55, 0.15], [13.18, 1.88, 0.15], [13.05, 2.08, 0.15], [12.9, 1.95, 0.15], 'liso', 0x5a3a1c);
  cuad([12.9, 1.55, 0.15], [12.62, 1.88, 0.15], [12.75, 2.08, 0.15], [12.9, 1.95, 0.15], 'liso', 0x5a3a1c);

  // ---------- Upper floor, orange-framed volume ----------
  caja(X0, XM, 3.3, 6.0, 0.3, ZF, 'liso', 0xcfc8bb);
  caja(X0, 1.3, 3.3, 6.5, 0, 0.3, 'liso', NAR);
  caja(4.8, XM, 3.3, 6.5, 0, 0.3, 'liso', NAR);
  caja(1.3, 4.8, 3.3, 3.75, 0, 0.3, 'liso', NAR);
  caja(1.3, 4.8, 5.45, 6.5, 0, 0.3, 'liso', NAR);
  ventana('frente', 1.3, 4.8, 3.75, 5.45, 0.25, {vidrio: VID, marco: 0x2b2b2d, nx: 4});
  caja(X0, XM, 6.5, 6.58, -0.06, 0.34, 'metal', 0x8c3a26);
  // orange return on the left side
  pano('izq', 0.3, 4.0, 3.35, 6.0, X0 - 0.02, 'liso', NAR);
  caja(X0, 0.3, 6.0, 6.5, 0.3, ZF, 'liso', 0xb9b2a6);
  caja(0.3, XM, 6.0, 6.5, ZF - 0.2, ZF, 'liso', 0xb9b2a6);
  techo(0.3, XM, 0.3, ZF - 0.2, 6.02, 'concreto', LOSA);

  // ---------- Upper floor, white volume ----------
  caja(XM, X1, 2.9, 6.7, 0, ZF, 'liso', BLANCO);
  caja(XM, X1, 6.7, 7.2, 0, 0.2, 'liso', BLANCO);
  caja(XM, XM + 0.2, 6.7, 7.2, 0.2, ZF, 'liso', BLANCO);
  caja(X1 - 0.2, X1, 6.7, 7.2, 0.2, ZF, 'liso', BLANCO);
  caja(XM + 0.2, X1 - 0.2, 6.7, 7.2, ZF - 0.2, ZF, 'liso', BLANCO);
  techo(XM + 0.2, X1 - 0.2, 0.2, ZF - 0.2, 6.72, 'concreto', LOSA);
  // facade moulding and coping
  caja(XM, X1, 6.2, 6.3, -0.1, 0, 'liso', GRIS);
  caja(XM, 14.0, 7.2, 7.27, -0.08, 0.24, 'metal', 0x85898e);
  caja(XM, X1, 2.9, 3.0, -0.06, 0, 'liso', GRIS);
  // three-pane window with projecting ochre surround
  const wa = 8.8, wb = 12.6, wy0 = 3.65, wy1 = 5.4;
  caja(wa - 0.12, wb + 0.12, wy0 - 0.12, wy0, -0.14, 0, 'liso', MARCO);
  caja(wa - 0.12, wb + 0.12, wy1, wy1 + 0.12, -0.14, 0, 'liso', MARCO);
  caja(wa - 0.12, wa, wy0, wy1, -0.14, 0, 'liso', MARCO);
  caja(wb, wb + 0.12, wy0, wy1, -0.14, 0, 'liso', MARCO);
  rejilla(wa, wb, wy0, wy1, 3, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, -0.02, {vidrio: VID, marco: 0x4a4436, grosor: 0.05, nx: i === 1 ? 1 : 2});
    if (i > 0) caja(a0 - 0.05, a0 + 0.05, y0, y1, -0.13, 0, 'liso', MARCO);
  }, {margenX: 0, margenY: 0});

  // restaurant sign
  caja(5.35, 8.6, 3.02, 3.6, -0.12, 0, 'liso', 0xe6e2dc);
  aviso('frente', 5.4, 8.55, 3.05, 3.57, -0.14, 'Cali Mío', {fondo: 0xe6e2dc, tinta: ROJO});

  // ---------- Left side ----------
  for (const z of [1.2, 3.2]) {
    caja(0.04, X0, 2.3, 2.65, z, z + 0.8, 'metal', 0x3a3532);
    for (let k = 0; k < 3; k++)
      caja(0.01, 0.04, 2.36 + k * 0.1, 2.4 + k * 0.1, z, z + 0.8, 'metal', 0x6a625a);
  }
  caja(0.04, X0, 0, 0.3, 0, ZF, 'ladrillo', LAD2);
  for (const z of [5.6, 9.2, 12.8, 16.4])
    ventana('izq', z, z + 1.8, 3.9, 5.3, X0, {vidrio: VID, marco: 0x4a4a4a, nx: 2});

  // ---------- Back ----------
  for (const x of [1.4, 6.4, 10.6])
    ventana('fondo', x, x + 2.0, 3.9, 5.3, ZF, {vidrio: VID, marco: 0x4a4a4a, nx: 2});
  pano('fondo', 7.0, 8.0, 0, 2.2, ZF + 0.02, 'metal', 0x4b4e52);
  ventana('fondo', 10.6, 12.6, 1.0, 2.3, ZF, {vidrio: VID, marco: 0x4a4a4a, nx: 2});

  // ---------- Roof details ----------
  caja(7.2, 9.4, 6.7, 7.35, 9.0, 11.5, 'metal', 0x9aa0a4);
  inclinado(7.2, 9.4, 7.35, 9.0, 7.6, 10.25, 'vidrio', 0x7d8d94);
  inclinado(7.2, 9.4, 7.6, 10.25, 7.35, 11.5, 'vidrio', 0x7d8d94);
  for (const x of [7.2, 9.4])
    cuad([x, 7.35, 9.0], [x, 7.35, 10.25], [x, 7.35, 11.5], [x, 7.6, 10.25], 'metal', 0x9aa0a4);
  caja(11.4, 12.4, 6.7, 7.5, 15.0, 16.0, 'metal', 0xa8acae);
  caja(2.2, 2.6, 6.0, 7.7, 13.0, 13.4, 'metal', 0x8d9194);
  caja(2.1, 2.7, 7.7, 7.9, 12.9, 13.5, 'metal', 0x75797c);
}
