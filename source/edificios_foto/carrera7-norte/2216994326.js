export const medidas = { ancho: 13.7, fondo: 16.7, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OR = 0xd58f45, OR2 = 0xc9803c, GR = 0x7fa04c, GR2 = 0x6d9450, RED = 0x8e3f3b;
  const WH = 0xdad8d2, BR = 0x4a332d, MAR = 0x70474a, MAR2 = 0x5f3a3e, TEJA = 0xa3968a, TEJA2 = 0x897a70;
  const BLUE = 0x2f4a9a, GRIS = 0x8d8a85, SH = 0xa3968a, SH2 = 0x85796f;
  const F = 1.4, XF = 10.5, XR = 13.62, ZB = 13.3;

  // ---------- main volumes ----------
  caja(0, XF, 0, 4.8, 1.95, ZB, 'liso', OR);
  caja(0, 1.9, 0, 3.6, ZB, 16.6, 'ladrillo', 0xa8674a);
  caja(7.45, XR, 0, 3.6, ZB, 16.6, 'ladrillo', 0xa8674a);
  caja(0, 1.9, 3.6, 3.7, ZB, 16.6, 'concreto', GRIS);
  caja(7.45, XR, 3.6, 3.7, ZB, 16.6, 'concreto', GRIS);
  techo(0, XF, 1.95, ZB, 4.82, 'concreto', 0x8f8a82);
  // front layer above the openings and parapet
  caja(0, XF, 2.85, 5.0, F, 1.95, 'liso', OR);
  caja(0, XF, 4.86, 5.04, F - 0.05, 2.0, 'liso', GR2);
  caja(0, 0.15, 4.8, 5.0, 1.95, ZB, 'liso', OR2);
  caja(0, XF, 4.8, 5.0, ZB - 0.15, ZB, 'liso', OR2);

  // ---------- raised platform, white wall, steps ----------
  caja(0, 7.6, 0, 0.45, -0.3, F + 0.1, 'concreto', 0x77716b);
  caja(7.6, XF, 0, 0.25, -0.1, F + 0.1, 'concreto', 0x77716b);
  caja(0, 5.0, 0, 0.62, -0.5, -0.3, 'liso', WH);
  caja(5.0, 7.6, 0, 0.26, -0.6, -0.3, 'liso', WH);
  for (let i = 0; i < 13; i++) {
    const a = 5.02 + i * 0.198;
    pano('frente', a, a + 0.18, 0.27, 0.44, -0.31, 'concreto', [0x9b6048, 0xb59272, 0x7d4c3c][i % 3]);
  }
  baranda('frente', 0.1, 4.15, 0.62, -0.4, {alto: 0.9, color: 0x8c8580, cada: 0.17});

  // ---------- ground floor of the drugstore ----------
  caja(0, 0.25, 0, 2.85, F, 1.95, 'liso', OR);
  // roller shutter
  caja(0.25, 2.3, 0.4, 2.85, 1.55, 1.95, 'metal', SH);
  for (let i = 0; i < 20; i++) {
    const y = 0.47 + i * 0.118;
    caja(0.25, 2.3, y, y + 0.055, 1.52, 1.56, 'metal', i % 2 ? SH : SH2);
  }
  caja(2.3, 2.92, 0, 2.85, F, 1.95, 'liso', OR);
  caja(2.5, 2.72, 2.0, 2.4, F - 0.06, F, 'liso', 0x3d2d2b);
  // green bay with white metal gate
  caja(2.92, 4.3, 0, 2.85, F + 0.05, 1.95, 'liso', GR);
  caja(3.05, 3.9, 0.45, 2.3, F - 0.01, F + 0.06, 'metal', 0xc9c8c4);
  rejilla(3.08, 3.87, 0.5, 2.27, 3, 6, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, F - 0.02, 'metal', 0x9fa09f);
  }, {margenX: 0.03, margenY: 0.03});
  for (let i = 0; i < 5; i++) caja(3.93 + i * 0.075, 3.955 + i * 0.075, 0.45, 2.75, F - 0.03, F + 0.06, 'metal', 0x6e4a35);

  // glazed shopfront
  caja(4.3, 7.3, 0, 2.85, 1.62, 1.95, 'liso', 0x55504c);
  ventana('frente', 4.32, 5.3, 0.5, 2.7, 1.62, {vidrio: 0x3c5d78, marco: 0xb9bab8, grosor: 0.06});
  ventana('frente', 5.3, 6.25, 0.5, 2.7, 1.62, {vidrio: 0x44505a, marco: 0xc4c5c3, grosor: 0.06});
  ventana('frente', 6.25, 7.28, 0.5, 2.7, 1.62, {vidrio: 0x44505a, marco: 0xc4c5c3, grosor: 0.06});
  aviso('frente', 4.42, 5.2, 1.45, 2.45, 1.55, 'DROGUERIA', {fondo: 0x3a6c9c, tinta: 0xe8f0f5});
  aviso('frente', 5.5, 6.0, 2.2, 2.45, 1.55, 'ABIERTO', {fondo: 0x2f4a9a, tinta: 0xffffff});
  caja(6.13, 6.17, 1.2, 1.75, 1.5, 1.6, 'metal', 0xdddddd);
  caja(6.33, 6.37, 1.2, 1.75, 1.5, 1.6, 'metal', 0xdddddd);
  caja(6.92, 7.22, 0.45, 1.6, 1.35, 1.6, 'liso', 0x2848a0);

  // orange slatted bay
  caja(7.3, 7.85, 0, 2.85, F, 1.95, 'liso', OR);
  for (let i = 0; i < 17; i++) caja(7.36, 7.8, 0.5 + i * 0.135, 0.56 + i * 0.135, F - 0.03, F, 'liso', 0xb06a32);
  caja(7.85, 8.25, 0, 2.85, F, 1.95, 'liso', GR);
  // recessed entrance
  pano('frente', 8.25, 9.2, 0.25, 2.4, 1.93, 'metal', 0x4f3431);
  caja(8.25, 9.2, 0, 0.3, F, 1.95, 'concreto', 0x6d6761);
  caja(8.7, 8.74, 0.3, 2.4, 1.89, 1.95, 'metal', 0x382422);
  caja(8.25, 9.2, 2.4, 2.46, 1.85, 1.95, 'metal', 0xa8a29a);
  ventana('frente', 8.3, 9.15, 2.47, 2.8, 1.95, {vidrio: 0x2f3a40, marco: 0x5b4a40, grosor: 0.04});
  caja(9.2, 9.45, 0, 2.85, F, 1.95, 'liso', GR);
  caja(9.45, 10.25, 0, 2.85, F, 1.95, 'liso', OR);
  caja(10.25, XF, 0, 2.85, F, 1.95, 'liso', GR);
  ventana('frente', 9.55, 10.15, 0.65, 1.15, F, {vidrio: 0x39393a, marco: 0x6b5a4c, grosor: 0.04, nx: 5, ny: 1});

  // ---------- long awning ----------
  const EY = 2.75, EZ = -0.5, TY = 3.65;
  // left: shingles in staggered courses
  for (let r = 0; r < 6; r++) {
    const t0 = r / 6, t1 = (r + 1) / 6;
    const y0 = EY + (TY - EY) * t0, y1 = EY + (TY - EY) * t1;
    const z0 = EZ + (F - EZ) * t0, z1 = EZ + (F - EZ) * t1;
    for (let i = 0; i < 14; i++) {
      inclinado(i * 0.3, (i + 1) * 0.3, y0, z0, y1, z1, 'liso', (i + r) % 2 ? 0x6d5058 : 0x634750);
    }
  }
  for (let i = 0; i < 14; i++) {
    const a = i * 0.3;
    cuad([a, EY + 0.02, EZ], [a + 0.3, EY + 0.02, EZ], [a + 0.22, EY - 0.12, EZ], [a + 0.08, EY - 0.12, EZ], 'liso', 0x5a3f48);
  }
  // right: corrugated sheet
  for (let i = 0; i < 42; i++) {
    const a = 4.2 + i * 0.15;
    inclinado(a, a + 0.15, EY, EZ, TY, F, 'metal', i % 2 ? MAR : MAR2);
  }
  for (let i = 0; i < 3; i++) {
    inclinado(XF + i * 0.15, XF + (i + 1) * 0.15, EY, EZ, 2.987, 0, 'metal', i % 2 ? MAR2 : MAR);
  }
  cuad([0, EY - 0.03, EZ], [XF, EY - 0.03, EZ], [XF, TY - 0.03, F], [0, TY - 0.03, F], 'liso', 0x4b3634);
  caja(0, XF + 0.45, EY - 0.07, EY, EZ, EZ + 0.05, 'metal', 0x54343a);
  // posts
  caja(0.02, 0.12, 0.4, 2.75, -0.42, -0.32, 'metal', BR);
  caja(4.15, 4.27, 0.4, 2.75, -0.42, -0.3, 'metal', BR);

  // ---------- parapet signs and panels ----------
  pano('frente', 0.25, 1.25, 3.82, 4.55, F - 0.012, 'liso', GR);
  pano('frente', 1.7, 3.2, 3.82, 4.55, F - 0.012, 'liso', GR);
  caja(3.52, 3.58, 3.6, 5.3, F - 0.08, F, 'metal', 0x8d8a85);
  caja(3.95, 7.55, 3.68, 4.75, F - 0.1, F, 'metal', 0x26397a);
  aviso('frente', 4.7, 7.5, 3.72, 4.71, F - 0.115, 'Hiperdroguería Ramírez', {fondo: BLUE, tinta: 0xe9edf7});
  pano('frente', 3.99, 4.7, 3.72, 4.71, F - 0.115, 'liso', BLUE);
  // round logo
  const disco = (cx, cy, r, z, col) => {
    const p = [];
    for (let k = 0; k < 12; k++) p.push([cx + r * Math.cos(k * Math.PI / 6), cy + r * Math.sin(k * Math.PI / 6), z]);
    for (let k = 1; k < 11; k += 2) cuad(p[0], p[k], p[k + 1], p[Math.min(k + 2, 11)], 'liso', col);
  };
  disco(4.35, 4.25, 0.31, F - 0.125, 0xe8e4e2);
  disco(4.35, 4.25, 0.24, F - 0.135, 0xc4473f);
  aviso('frente', 4.22, 4.48, 4.14, 4.36, F - 0.145, 'R', {fondo: 0xc4473f, tinta: 0xffffff});
  caja(7.65, 10.3, 3.72, 4.7, F - 0.08, F, 'metal', 0x6e665f);
  aviso('frente', 7.7, 10.25, 3.77, 4.65, F - 0.095, 'LA CASONA', {fondo: 0xb9aaa0, tinta: 0x6b4a48});
  // meter box
  caja(4.05, 4.25, 4.65, 5.05, F - 0.3, F - 0.05, 'metal', 0x9a9792);

  // projecting drugstore sign on its pole
  caja(5.32, 5.38, 0, 3.2, -0.66, -0.6, 'metal', 0x8b8883);
  caja(4.85, 6.05, 3.0, 3.85, -0.7, -0.58, 'metal', 0x27346b);
  aviso('frente', 4.88, 6.02, 3.42, 3.82, -0.712, 'DROGUERIA', {fondo: 0x2c3b7c, tinta: 0xf0f0f0});
  aviso('frente', 4.88, 6.02, 3.03, 3.42, -0.712, 'DOMICILIOS 655 2187', {fondo: 0x2c3b7c, tinta: 0xf0f0f0});
  aviso('fondo', 4.88, 6.02, 3.03, 3.82, -0.568, 'DROGUERIA', {fondo: 0x2c3b7c, tinta: 0xf0f0f0});

  // ---------- razor-wire coil on the parapet ----------
  const N = 300, R = 0.23;
  let q = null;
  for (let i = 0; i <= N; i++) {
    const t = i * Math.PI * 2 / 9;
    const p = [0.3 + i * 9.8 / N, 5.25 + R * Math.sin(t), 1.68 + R * Math.cos(t)];
    if (q) cuad(q, p, [p[0] + 0.02, p[1], p[2]], [q[0] + 0.02, q[1], q[2]], 'metal', 0x8b8987);
    q = p;
  }
  for (let i = 0; i < 6; i++) caja(0.3 + i * 1.95, 0.33 + i * 1.95, 5.0, 5.5, 1.67, 1.7, 'metal', 0x77736f);
  // satellite dish
  caja(8.78, 8.83, 5.0, 5.5, 1.75, 1.8, 'metal', 0x55524f);
  disco(8.8, 5.6, 0.32, 1.74, 0x5b5a5c);
  caja(8.79, 8.82, 5.35, 5.39, 1.4, 1.76, 'metal', 0x55524f);

  // ---------- set-back red upper storey ----------
  caja(0, 5.2, 4.8, 6.8, 4.0, 13.0, 'liso', RED);
  caja(0, 5.3, 6.8, 6.92, 3.8, 13.1, 'metal', 0x8b9187);
  caja(5.08, 5.24, 4.8, 6.8, 3.94, 4.1, 'liso', 0xbcb4ae);
  ventana('frente', 0.15, 0.95, 5.2, 6.5, 4.0, {vidrio: 0x8b8791, marco: 0xe6e4e2, grosor: 0.1, nx: 2, ny: 1});
  ventana('frente', 1.95, 4.4, 5.2, 6.5, 4.0, {vidrio: 0x8b7f8b, marco: 0xe6e4e2, grosor: 0.1, nx: 4, ny: 1});
  ventana('der', 7.0, 8.4, 5.3, 6.4, 5.2, {vidrio: 0x77808a, marco: 0xe6e4e2, nx: 2});
  ventana('fondo', 1.0, 2.4, 5.3, 6.4, 13.0, {vidrio: 0x77808a, marco: 0xe6e4e2, nx: 2});
  ventana('fondo', 3.1, 4.5, 5.3, 6.4, 13.0, {vidrio: 0x77808a, marco: 0xe6e4e2, nx: 2});
  caja(5.2, 6.2, 4.8, 6.0, 5.5, 8.0, 'liso', 0xcfcac2);
  techo(5.2, 6.2, 5.5, 8.0, 6.01, 'metal', 0x9b9994);

  // ---------- hardware store: two storeys ----------
  caja(XF, XR, 0, 2.95, 0.8, ZB, 'ladrillo', 0xa5684a);
  caja(XF, XR, 2.95, 6.1, 1.0, ZB, 'ladrillo', 0xa5684a);
  caja(XF, XR, 2.95, 6.1, 0.1, 1.0, 'liso', OR);
  pano('izq', 1.0, 6.0, 4.85, 6.1, XF - 0.01, 'liso', 0xb65a3c);
  // ground floor piers and recess
  caja(XF, 10.85, 0, 2.95, 0.1, 0.8, 'liso', GR);
  caja(13.4, XR, 0, 2.95, 0.1, 0.8, 'liso', GR);
  caja(10.85, 13.4, 2.65, 2.95, 0.1, 0.8, 'liso', OR2);
  caja(10.85, 13.4, 0, 0.22, 0.0, 0.8, 'concreto', 0x807a70);
  caja(11.3, XR, 0, 0.14, -0.35, 0.1, 'liso', 0x8c9b62);
  ventana('frente', 10.9, 12.55, 0.24, 2.6, 0.8, {vidrio: 0x2e3032, marco: 0x5c4a40, grosor: 0.06, nx: 2, ny: 1});
  caja(12.6, 13.4, 0.2, 2.65, 0.45, 0.8, 'metal', 0x9b8a6d);
  caja(12.98, 13.01, 0.22, 2.65, 0.43, 0.46, 'metal', 0x6f624e);
  // merchandise displayed at the entrance
  const mer = [0x4f7fa3, 0xb7b2a5, 0xa84a3a, 0x5e8f7b, 0xc6a548, 0x5a5a66];
  caja(10.9, 11.3, 0.2, 2.3, 0.35, 0.6, 'metal', 0x4c4a48);
  rejilla(10.92, 11.28, 0.3, 2.25, 2, 7, (a0, a1, y0, y1, i, j) => {
    caja(a0, a1, y0, y1, 0.28, 0.36, 'liso', mer[(i * 2 + j) % 6]);
  }, {margenX: 0.02, margenY: 0.03});
  caja(11.95, 12.4, 0.2, 0.85, 0.45, 0.72, 'liso', 0x4b8b96);
  // blue corrugated canopy
  for (let i = 0; i < 18; i++) {
    const a = 10.95 + i * 0.148;
    inclinado(a, a + 0.148, 2.72, -0.8, 3.05, 0.1, 'metal', i % 2 ? 0x5a6c94 : 0x475a84);
  }
  cuad([10.95, 2.69, -0.8], [13.61, 2.69, -0.8], [13.61, 3.02, 0.1], [10.95, 3.02, 0.1], 'metal', 0x46506a);
  caja(11.05, 12.45, 2.38, 2.68, 0.02, 0.1, 'liso', 0xd8d0b8);
  aviso('frente', 11.07, 12.43, 2.4, 2.66, 0.008, 'FERRELECTRICOS', {fondo: 0xe2dcc6, tinta: 0x2b2725});
  // vertical yellow sign on a side-facing leaf
  caja(13.44, 13.5, 0, 2.7, -0.42, 0.12, 'liso', 0xe0c62c);
  const letras = 'FERRETERIA';
  for (let i = 0; i < 10; i++) {
    const y = 2.6 - i * 0.235;
    aviso('der', -0.38, 0.06, y - 0.23, y, 13.512, letras[i], {fondo: 0xe6cc2e, tinta: 0x25231d});
  }
  // upper facade
  caja(10.62, 10.9, 3.1, 6.0, 0.07, 0.1, 'liso', GR);
  caja(13.2, 13.46, 3.1, 6.0, 0.07, 0.1, 'liso', GR);
  ventana('frente', 11.45, 12.75, 4.45, 5.65, 0.1, {vidrio: 0x4c5862, marco: 0x5a4a3c, grosor: 0.08, nx: 2, ny: 1});
  caja(11.0, 13.1, 3.5, 4.15, 0.0, 0.1, 'metal', 0x6a6050);
  aviso('frente', 11.04, 13.06, 3.76, 4.11, -0.012, 'FERRETERIA', {fondo: 0xe3dcc0, tinta: 0x2a2524});
  aviso('frente', 11.04, 12.05, 3.54, 3.76, -0.012, '6722982', {fondo: 0xe3dcc0, tinta: 0x3a3432});
  aviso('frente', 12.05, 13.06, 3.54, 3.76, -0.012, 'JAPON', {fondo: 0xe3dcc0, tinta: 0xb8332c});
  // drain pipe
  caja(10.53, 10.6, 2.9, 6.1, 0.02, 0.1, 'metal', 0x8ea05a);
  // side and back openings
  ventana('der', 2.2, 4.0, 4.4, 5.5, XR, {vidrio: 0x65727c, marco: 0x6f7377, grosor: 0.06, nx: 4, ny: 2});
  ventana('der', 7.5, 9.0, 4.4, 5.5, XR, {vidrio: 0x65727c, marco: 0x6f7377, grosor: 0.06, nx: 3, ny: 2});
  ventana('fondo', 11.2, 12.8, 4.5, 5.6, ZB, {vidrio: 0x5b6872, marco: 0x8a8884, nx: 2});
  ventana('fondo', 8.5, 9.8, 1.2, 2.4, 16.6, {vidrio: 0x5b6872, marco: 0x8a8884, nx: 2});
  ventana('fondo', 11.3, 12.6, 1.2, 2.4, 16.6, {vidrio: 0x5b6872, marco: 0x8a8884, nx: 2});
  ventana('fondo', 2.8, 4.1, 1.2, 2.5, ZB, {vidrio: 0x5b6872, marco: 0x8a8884, nx: 2});
  caja(5.2, 6.1, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x5e4a42);

  // ---------- tiled hip roof ----------
  const xl = 10.1, xr = 13.68, xm = 11.9, zf = -0.5, zb = 13.6, ye = 6.13, yr = 7.15, z1 = 1.5, z2 = 11.6;
  caja(xl, xr, 6.04, ye, zf, zb, 'liso', 0x6b5548);
  for (let i = 0; i < 48; i++) {
    const a = zf + (zb - zf) * i / 48, b = zf + (zb - zf) * (i + 1) / 48;
    const c = z1 + (z2 - z1) * i / 48, d = z1 + (z2 - z1) * (i + 1) / 48;
    const col = i % 2 ? TEJA : TEJA2;
    cuad([xl, ye, a], [xl, ye, b], [xm, yr, d], [xm, yr, c], 'concreto', col);
    cuad([xr, ye, a], [xr, ye, b], [xm, yr, d], [xm, yr, c], 'concreto', col);
  }
  for (let i = 0; i < 16; i++) {
    const a = xl + (xr - xl) * i / 16, b = xl + (xr - xl) * (i + 1) / 16;
    const a2 = xm - 0.03 + 0.06 * i / 16, b2 = xm - 0.03 + 0.06 * (i + 1) / 16;
    const col = i % 2 ? TEJA : TEJA2;
    cuad([a, ye, zf], [b, ye, zf], [b2, yr, z1], [a2, yr, z1], 'concreto', col);
    cuad([a, ye, zb], [b, ye, zb], [b2, yr, z2], [a2, yr, z2], 'concreto', col);
  }
  caja(xm - 0.09, xm + 0.09, yr - 0.08, yr + 0.06, z1, z2, 'concreto', 0xb0a498);
  // rafter ends under the front eave
  for (let i = 0; i < 8; i++) caja(10.55 + i * 0.42, 10.63 + i * 0.42, 5.93, 6.05, -0.42, 0.12, 'liso', 0x4f3a2e);
}
