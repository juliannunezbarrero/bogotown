export const medidas = { ancho: 24, fondo: 28.5, alto: 10 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694f, BR2 = 0x8d5743, BR3 = 0x9c6450, VERDE = 0x3f5a42, VERDE2 = 0x33493a;
  const NEGRO = 0x1d1f20, GRIS = 0x8f8a82, VID = 0x51626e, VID2 = 0x46525a;

  // wall with a sloping top edge, running along z
  function muroZ(x0, x1, z0, z1, yb, ya, yc, col){
    cuad([x0,yb,z0],[x0,yb,z1],[x0,yc,z1],[x0,ya,z0],'ladrillo',col);
    cuad([x1,yb,z0],[x1,yb,z1],[x1,yc,z1],[x1,ya,z0],'ladrillo',col);
    cuad([x0,yb,z0],[x1,yb,z0],[x1,ya,z0],[x0,ya,z0],'ladrillo',col);
    cuad([x0,yb,z1],[x1,yb,z1],[x1,yc,z1],[x0,yc,z1],'ladrillo',col);
    cuad([x0,ya,z0],[x1,ya,z0],[x1,yc,z1],[x0,yc,z1],'concreto',GRIS);
  }

  // yard base
  caja(0, 24, 0, 0.1, 0, 28.5, 'concreto', 0x7d8068);

  // ---------- three attached brick houses ----------
  const W = 7.3, ZF = 4.5, ZR = 7.0, ZB = 22;
  for (let m = 0; m < 3; m++){
    const o = 1 + m * W, b = o + 4.9, e = o + W, g = e - 0.25;

    // projecting bay and recessed bay
    caja(o, b, 0, 8.1, ZF, ZB, 'ladrillo', BR);
    caja(b, e, 0, 8.6, ZR, ZB, 'ladrillo', BR3);

    // pitched green roof of the bay
    inclinado(o, b, 8.12, ZF - 0.25, 9.3, 12, 'liso', VERDE);
    inclinado(o, b, 9.3, 12, 8.12, ZB + 0.2, 'liso', VERDE);
    caja(o, b, 7.98, 8.13, ZF - 0.25, ZF, 'liso', VERDE2);
    caja(o, b, 7.98, 8.13, ZB, ZB + 0.2, 'liso', VERDE2);

    // left edge wall, following the roof
    muroZ(o, o + 0.2, ZF, 12, 8.1, 8.25, 9.4, BR);
    muroZ(o, o + 0.2, 12, ZB, 8.1, 9.4, 8.25, BR);
    // tall sloping parapet on the right of the bay
    muroZ(b - 0.25, b, ZF, ZR, 8.1, 8.45, 9.45, BR2);
    muroZ(b - 0.25, b, ZR, 12, 8.1, 9.45, 9.5, BR2);
    muroZ(b - 0.25, b, 12, ZB, 8.1, 9.5, 8.7, BR2);

    // green roof strip over the recessed bay
    inclinado(b, g, 8.62, ZR - 0.2, 9.1, 9, 'liso', VERDE);
    inclinado(b, g, 9.1, 9, 8.62, 12, 'liso', VERDE);
    caja(b, g, 8.48, 8.63, ZR - 0.2, ZR, 'liso', VERDE2);
    techo(b, g, 12, ZB, 8.62, 'concreto', 0x77756f);

    // peaked party wall, stepping down to the back
    caja(g, e, 0, 8.6, ZR - 0.45, ZR, 'ladrillo', BR);
    muroZ(g, e, ZR - 0.45, 7.3, 8.6, 9.2, 9.75, BR);
    muroZ(g, e, 7.3, 10.5, 8.6, 9.75, 9.0, BR);
    muroZ(g, e, 10.5, ZB, 8.6, 9.0, 9.0, BR);

    // low entrance volume with its lean-to roof
    caja(b, g, 0, 5.15, 5.1, ZR, 'ladrillo', BR);
    inclinado(b, g, 5.17, 4.9, 5.7, ZR, 'liso', VERDE);
    caja(b, g, 5.03, 5.18, 4.9, 5.1, 'liso', VERDE2);
    caja(g, e, 0, 5.15, 4.9, ZR - 0.45, 'ladrillo', BR2);
    muroZ(g, e, 4.9, ZR - 0.45, 5.15, 5.3, 6.3, BR2);

    // large bay windows, three storeys
    const w0 = o + 1.05, w1 = o + 3.6;
    ventana('frente', w0, w1, 5.8, 7.65, ZF, {vidrio: VID, marco: NEGRO, nx: 3});
    pano('frente', w0 + 0.1, w1 - 0.1, 7.18, 7.57, ZF - 0.045, 'liso', 0xb9bbb5);
    ventana('frente', w0, w1, 3.25, 4.8, ZF, {vidrio: VID2, marco: NEGRO, nx: 3});
    pano('frente', w0 + 0.1, w1 - 0.1, 4.4, 4.72, ZF - 0.045, 'liso', 0xc9c8bf);
    baranda('frente', w0, w1, 3.25, ZF - 0.09, {alto: 1.5, color: 0x2a2c2d, cada: 0.2});
    ventana('frente', w0, w1, 0.8, 2.2, ZF, {vidrio: VID2, marco: NEGRO, nx: 3});
    for (const y of [5.8, 3.25, 0.8])
      caja(w0 - 0.1, w1 + 0.1, y - 0.14, y, ZF - 0.12, ZF, 'ladrillo', BR2);
    for (const y of [7.65, 4.8, 2.2])
      caja(w0 - 0.1, w1 + 0.1, y, y + 0.16, ZF - 0.04, ZF, 'ladrillo', BR2);

    // narrow windows in the recessed bay
    ventana('frente', b + 0.5, b + 1.3, 7.4, 8.25, ZR, {vidrio: VID2, marco: NEGRO, ny: 2});
    ventana('frente', b + 0.5, b + 1.3, 5.95, 7.1, ZR, {vidrio: VID2, marco: NEGRO, nx: 3});
    caja(b + 0.42, b + 1.38, 5.84, 5.95, ZR - 0.1, ZR, 'ladrillo', BR2);
    ventana('frente', b + 0.55, b + 1.45, 3.45, 4.75, 5.1, {vidrio: VID2, marco: NEGRO, nx: 3});
    caja(b + 0.45, b + 1.55, 3.32, 3.45, 5.0, 5.1, 'ladrillo', BR2);
    // entrance door
    caja(b + 0.5, b + 1.5, 0.1, 2.25, 5.03, 5.1, 'metal', 0x3a2d26);
    caja(b + 0.3, b + 1.7, 2.35, 2.47, 4.6, 5.1, 'concreto', GRIS);
    // downpipe
    caja(g - 0.12, g, 5.6, 8.5, ZR - 0.12, ZR, 'metal', 0x4a4d4e);

    // back windows
    for (const y of [0.8, 3.3, 5.85]){
      ventana('fondo', o + 1.1, o + 3.7, y, y + 1.5, ZB, {vidrio: VID, marco: NEGRO, nx: 3});
      caja(o + 1, o + 3.8, y - 0.12, y, ZB, ZB + 0.1, 'ladrillo', BR2);
      ventana('fondo', b + 0.6, b + 1.6, y + 0.3, y + 1.5, ZB, {vidrio: VID2, marco: NEGRO, nx: 2});
    }

    // chimney
    caja(o + 2.2, o + 2.9, 8.6, 9.85, 13.5, 14.2, 'ladrillo', BR2);
    caja(o + 2.12, o + 2.98, 9.85, 9.95, 13.42, 14.28, 'concreto', GRIS);
  }

  // sparse windows on the end walls
  for (const z of [10.5, 16.5]) for (const y of [3.5, 6.1]){
    ventana('izq', z, z + 1.1, y, y + 1.2, 1, {vidrio: VID2, marco: NEGRO, nx: 2});
    ventana('der', z, z + 1.1, y, y + 1.2, 22.9, {vidrio: VID2, marco: NEGRO, nx: 2});
  }

  // satellite dish on the right-hand party wall
  caja(22.74, 22.82, 8.95, 9.5, 10.96, 11.04, 'metal', 0x3a3c3d);
  const cx = 22.78, cy = 9.5, r = 0.42;
  for (let i = 0; i < 4; i++){
    const a = i * Math.PI / 4, c = a + Math.PI / 4, q = a + Math.PI, s = c + Math.PI;
    const P = t => [cx + r * Math.cos(t), cy + r * Math.sin(t), 10.95 + 0.12 * Math.sin(t)];
    cuad(P(a), P(c), P(q), P(s), 'metal', 0x2c2e30);
  }

  // ---------- street wall ----------
  const T = 0.25;
  // tall left stretch, then a rising stretch
  caja(0, 9, 0, 3.2, 0, T, 'ladrillo', BR);
  caja(9, 14.5, 0, 3.2, 0, T, 'ladrillo', BR);
  cuad([9,3.2,0],[14.5,3.2,0],[14.5,3.8,0],[9,3.2,0],'ladrillo',BR);
  cuad([9,3.2,T],[14.5,3.2,T],[14.5,3.8,T],[9,3.2,T],'ladrillo',BR);
  cuad([14.5,3.2,0],[14.5,3.2,T],[14.5,3.8,T],[14.5,3.8,0],'ladrillo',BR);
  cuad([9,3.21,0],[14.5,3.81,0],[14.5,3.81,T],[9,3.21,T],'ladrillo',BR2);
  caja(0, 9, 3.2, 3.27, -0.04, T + 0.04, 'ladrillo', BR2);
  caja(8.85, 9.1, 0, 3.3, -0.08, 0, 'ladrillo', BR2);
  caja(14.3, 14.5, 0, 3.7, -0.06, 0, 'ladrillo', BR2);
  // lower right stretch with its coping
  caja(14.5, 24, 0, 2.5, 0, T, 'ladrillo', BR3);
  caja(14.5, 24, 2.5, 2.62, -0.06, T + 0.06, 'concreto', 0xa58a78);

  // black fence over the walls
  baranda('frente', 0.1, 9, 3.26, 0.12, {alto: 1.0, color: NEGRO, cada: 0.25});
  for (let i = 0; i <= 20; i++){
    const x = 9.15 + i * 0.26, y = 3.2 + (x - 9) / 5.5 * 0.6;
    caja(x - 0.015, x + 0.015, y - 0.05, y + 1.05, 0.1, 0.13, 'metal', NEGRO);
  }
  for (const h of [0.2, 0.9])
    cuad([9,3.2+h,0.12],[14.5,3.8+h,0.12],[14.5,3.85+h,0.12],[9,3.25+h,0.12],'metal',NEGRO);
  baranda('frente', 14.6, 23.9, 2.6, 0.12, {alto: 1.2, color: NEGRO, cada: 0.22});
  for (const x of [9, 14.5, 19.2, 23.85])
    caja(x - 0.04, x + 0.04, 2.5, 4.9, 0.08, 0.16, 'metal', NEGRO);
  for (const y of [4.2, 4.5, 4.8])
    caja(14.5, 23.85, y, y + 0.015, 0.11, 0.125, 'metal', 0x3a3c3d);

  // graffiti: large yellow letters on pink
  aviso('frente', 14.9, 22.9, 0.35, 2.3, -0.015, 'BIM', {fondo: 0xb77f91, tinta: 0xc9a24e});
  // grey round heads
  const disco = (x, y, rx, ry, col, z) => {
    for (let i = 0; i < 4; i++){
      const a = i * Math.PI / 4, c = a + Math.PI / 4;
      cuad([x+rx*Math.cos(a),y+ry*Math.sin(a),z],[x+rx*Math.cos(c),y+ry*Math.sin(c),z],
           [x-rx*Math.cos(a),y-ry*Math.sin(a),z],[x-rx*Math.cos(c),y-ry*Math.sin(c),z],'liso',col);
    }
  };
  disco(11.7, 2.75, 0.75, 0.42, 0x8d8681, -0.012);
  disco(11.5, 2.05, 0.8, 0.5, 0x9b948e, -0.018);
  // white cube face
  pano('frente', 10.4, 12.5, 0.25, 1.4, -0.015, 'liso', 0xd9d7d0);
  pano('frente', 10.6, 12.3, 0.38, 0.68, -0.022, 'liso', NEGRO);
  for (let i = 0; i < 6; i++)
    pano('frente', 10.68 + i * 0.27, 10.86 + i * 0.27, 0.45, 0.62, -0.028, 'liso', 0xe6e4dd);
  pano('frente', 10.8, 11.25, 0.88, 1.18, -0.022, 'liso', NEGRO);
  pano('frente', 11.65, 12.1, 0.88, 1.18, -0.022, 'liso', NEGRO);
  // purple graffiti
  disco(6.6, 2.55, 0.95, 0.38, 0x65508f, -0.012);
  disco(7.4, 2.6, 0.4, 0.3, 0x8a72b5, -0.018);
  aviso('frente', 5.5, 8.0, 1.6, 2.1, -0.02, 'CUBO', {fondo: 0x3b2c58, tinta: 0x9a83c6});
  disco(2.2, 1.7, 0.9, 0.6, 0xa9c0b4, -0.012);

  // meter cabinet and small register
  caja(5.2, 6.8, 0, 1.15, -0.1, 0, 'ladrillo', BR2);
  caja(5.6, 6.4, 0.2, 0.95, -0.14, -0.1, 'metal', 0x4b4f4c);
  pano('frente', 5.75, 6.25, 0.35, 0.8, -0.146, 'vidrio', 0x2e3638);
  caja(7.3, 7.8, 0.65, 1.0, -0.03, 0, 'metal', 0x6d6f6e);

  // ---------- side and back boundary walls ----------
  caja(0, T, 0, 2.5, T, 28.5, 'ladrillo', BR3);
  caja(24 - T, 24, 0, 2.5, T, 28.5, 'ladrillo', BR3);
  caja(T, 24 - T, 0, 2.5, 28.5 - T, 28.5, 'ladrillo', BR3);
  caja(0, T, 2.5, 2.6, T, 28.5, 'concreto', 0xa58a78);
  caja(24 - T, 24, 2.5, 2.6, T, 28.5, 'concreto', 0xa58a78);
  caja(T, 24 - T, 2.5, 2.6, 28.5 - T, 28.5, 'concreto', 0xa58a78);
  baranda('der', 0.3, 28.3, 2.58, 23.87, {alto: 1.2, color: NEGRO, cada: 0.35});
  baranda('izq', 0.3, 28.3, 2.58, 0.13, {alto: 1.2, color: NEGRO, cada: 0.35});
  // pale graffiti on the right-hand return
  pano('der', 0.8, 3.4, 0.5, 2.0, 23.995, 'liso', 0xa99aa6);
  pano('der', 0.8, 3.4, 0.5, 2.0, 24, 'liso', 0xa99aa6);
}
