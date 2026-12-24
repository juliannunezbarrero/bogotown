export const medidas = { ancho: 10, fondo: 25.7, alto: 8.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const XR = 9.85, ZB = 25.6;
  const GRIS = 0x8f8d8b, GRISOSC = 0x7c7b7a, CLARO = 0xb4b3af, AZUL = 0x9dadb8;
  const ROJO = 0xcf2f3a, NEGRO = 0x25272a, BLANCO = 0xf2f2f0, VID = 0x39454d;

  // ---------- Main volumes ----------
  caja(0, XR, 0, 3.2, 0.9, ZB, 'concreto', GRIS);
  caja(0, XR, 3.2, 7.95, 0, ZB, 'concreto', GRIS);
  // parapets
  caja(0, XR, 7.95, 8.37, 0, 0.2, 'concreto', GRIS);
  caja(0, XR, 7.95, 8.37, ZB - 0.2, ZB, 'concreto', GRIS);
  caja(0, 0.2, 7.95, 8.37, 0.2, ZB - 0.2, 'concreto', GRIS);
  caja(XR - 0.2, XR, 7.95, 8.37, 0.2, ZB - 0.2, 'concreto', GRIS);
  // metal coping
  caja(0, XR + 0.06, 8.37, 8.45, -0.1, 0.26, 'metal', 0x6d6f6e);
  caja(0, XR + 0.06, 8.37, 8.45, ZB - 0.26, ZB + 0.05, 'metal', 0x6d6f6e);
  caja(0, 0.26, 8.37, 8.45, 0.26, ZB - 0.26, 'metal', 0x6d6f6e);
  caja(XR - 0.26, XR + 0.06, 8.37, 8.45, 0.26, ZB - 0.26, 'metal', 0x6d6f6e);
  // roof
  techo(0.2, XR - 0.2, 0.2, ZB - 0.2, 7.97, 'concreto', 0x85847f);
  for (let i = 0; i < 3; i++) {
    const z = 6 + i * 6;
    caja(3.8, 5.8, 7.95, 8.2, z, z + 1.4, 'metal', 0x9a9c9c);
    techo(3.95, 5.65, z + 0.15, z + 1.25, 8.21, 'vidrio', 0x8fa3ad);
  }

  // ---------- Ground floor piers ----------
  caja(0, 0.95, 0, 3.2, 0, 0.9, 'concreto', GRIS);
  caja(4.2, 4.5, 0, 3.2, 0, 0.9, 'concreto', GRIS);
  caja(4.5, 4.87, 0, 3.2, 0, 0.9, 'liso', AZUL);
  caja(7.03, 7.25, 0, 3.2, 0, 0.9, 'liso', AZUL);
  caja(9.45, XR, 0, 3.2, 0, 0.9, 'liso', AZUL);

  // ---------- Kondor shop (left) ----------
  caja(0.95, 4.2, 2.82, 3.2, 0.06, 0.9, 'metal', 0xc3c6c6);
  for (let i = 0; i < 4; i++) caja(0.95, 4.2, 2.86 + i * 0.085, 2.885 + i * 0.085, 0.035, 0.07, 'metal', 0x9da1a2);
  caja(0.95, 2.4, 0, 0.22, 0.05, 0.9, 'concreto', 0x777675);
  caja(0.95, 2.35, 0.22, 2.82, 0.2, 0.9, 'liso', 0x4b4644);
  ventana('frente', 0.95, 2.35, 0.22, 2.82, 0.19, {vidrio: 0x59605f, marco: NEGRO, grosor: 0.08});
  caja(2.35, 2.47, 0, 2.82, 0.05, 0.9, 'metal', NEGRO);
  caja(2.47, 4.2, 0, 0.08, 0.05, 0.9, 'concreto', 0x8c8a87);
  ventana('frente', 2.47, 4.2, 0.08, 2.82, 0.89, {vidrio: 0x535a5a, marco: NEGRO, nx: 2, ny: 1});
  // sliding leaf standing in the entrance
  caja(2.47, 3.3, 0.08, 2.72, 0.3, 0.34, 'vidrio', 0x66706f);
  caja(3.26, 3.32, 0.08, 2.76, 0.28, 0.36, 'metal', 0x4a4d50);
  caja(2.47, 3.32, 2.7, 2.82, 0.28, 0.36, 'metal', 0x4a4d50);
  aviso('frente', 1.95, 2.35, 2.98, 3.14, 0.02, 'LOCAL 1', {fondo: NEGRO, tinta: BLANCO});
  aviso('frente', 3.65, 4.18, 2.9, 3.14, 0.02, 'N° 137-64', {fondo: NEGRO, tinta: BLANCO});

  // ---------- OXXO shop (right): poster bay ----------
  caja(4.87, 7.03, 0, 0.3, 0.02, 0.9, 'liso', AZUL);
  caja(4.87, 7.03, 0.3, 3.2, 0.12, 0.9, 'metal', 0x3c3f43);
  for (let i = 0; i < 3; i++) caja(4.87, 7.03, 3.0 + i * 0.07, 3.03 + i * 0.07, 0.08, 0.13, 'metal', 0x55585c);
  pano('frente', 4.92, 7.0, 2.68, 2.97, 0.1, 'liso', 0x9a9ea2);
  for (let i = 0; i < 7; i++) {
    const x = 5.0 + i * 0.21;
    caja(x, x + 0.12, 2.75 + (i % 2) * 0.05, 2.86 + (i % 2) * 0.05, 0.085, 0.11, 'liso', 0x4a4d52);
  }
  aviso('frente', 6.6, 7.0, 2.82, 2.98, 0.07, 'LOCAL 2', {fondo: NEGRO, tinta: BLANCO});
  caja(4.89, 7.02, 0.3, 2.68, 0.06, 0.13, 'liso', 0x74c8d2);
  const zp = 0.045;
  cuad([4.92, 0.33, zp], [5.7, 0.33, zp], [6.0, 1.45, zp], [5.1, 1.85, zp], 'liso', 0x2456a8);
  cuad([5.2, 0.6, zp - 0.008], [5.6, 0.6, zp - 0.008], [5.75, 1.3, zp - 0.008], [5.3, 1.5, zp - 0.008], 'liso', 0x3f7fd0);
  [[6.0, 0.7], [6.45, 1.35], [6.0, 1.2], [6.7, 1.0]].forEach(([x, y]) => {
    cuad([x, y, zp], [x + 0.2, y - 0.1, zp], [x + 0.34, y + 0.1, zp], [x + 0.12, y + 0.24, zp], 'liso', 0xf3ead2);
  });
  aviso('frente', 4.95, 5.4, 2.38, 2.62, 0.035, 'NUEVO', {fondo: ROJO, tinta: BLANCO});
  aviso('frente', 5.45, 6.75, 2.02, 2.42, 0.035, 'ma-yo', {fondo: 0x74c8d2, tinta: 0xffffff});
  aviso('frente', 5.7, 6.95, 1.64, 2.02, 0.035, 'ne-sa', {fondo: 0x74c8d2, tinta: 0xffffff});
  aviso('frente', 6.38, 6.95, 0.42, 0.68, 0.035, 'OXXO', {fondo: BLANCO, tinta: 0xd8232f});

  // ---------- OXXO entrance ----------
  caja(7.25, 9.45, 2.78, 3.2, 0.08, 0.9, 'metal', 0x55585b);
  for (let i = 0; i < 5; i++) caja(7.25, 9.45, 2.82 + i * 0.075, 2.845 + i * 0.075, 0.05, 0.09, 'metal', 0x37393c);
  caja(7.25, 9.45, 0, 0.08, 0.05, 0.9, 'concreto', 0x8c8a87);
  ventana('frente', 7.65, 9.1, 0.08, 2.78, 0.89, {vidrio: 0x3c4243, marco: NEGRO, nx: 2});
  // folded door leaves on either side
  caja(7.25, 7.65, 0.08, 2.78, 0.3, 0.9, 'metal', NEGRO);
  ventana('frente', 7.25, 7.65, 0.08, 2.78, 0.3, {vidrio: 0x55606a, marco: NEGRO, grosor: 0.05, nx: 2});
  caja(9.1, 9.45, 0.08, 2.78, 0.3, 0.9, 'metal', NEGRO);
  ventana('frente', 9.1, 9.45, 0.08, 2.78, 0.3, {vidrio: 0x55606a, marco: NEGRO, grosor: 0.05, nx: 2});

  // ---------- Red sign bands ----------
  caja(0, 4.35, 3.2, 4.0, -0.25, 0, 'liso', ROJO);
  aviso('frente', 0.4, 3.85, 3.26, 3.95, -0.265, 'KKONDOR', {fondo: ROJO, tinta: 0xffffff});
  caja(4.72, 9.97, 3.2, 3.95, -0.12, 0, 'liso', ROJO);
  aviso('frente', 4.95, 6.5, 3.36, 3.78, -0.135, '24 HORAS', {fondo: ROJO, tinta: 0xffffff});
  caja(7.92, 9.3, 3.23, 3.93, -0.17, -0.12, 'liso', BLANCO);
  aviso('frente', 8.0, 9.22, 3.34, 3.82, -0.185, 'OXXO', {fondo: BLANCO, tinta: 0xd8232f});
  pano('frente', 7.96, 9.26, 3.84, 3.9, -0.182, 'liso', 0xd8232f);
  pano('frente', 7.96, 9.26, 3.26, 3.32, -0.182, 'liso', 0xe9b32c);
  // band wrapping the right side
  caja(XR, 9.97, 3.2, 3.95, 0, 12, 'liso', ROJO);
  pano('der', 1.1, 3.1, 3.23, 3.92, 9.98, 'liso', BLANCO);
  aviso('der', 1.2, 3.0, 3.3, 3.85, 9.99, 'OXXO', {fondo: BLANCO, tinta: 0xd8232f});

  // caged floodlights
  const jaula = (x) => {
    for (let i = 0; i < 4; i++) caja(x + i * 0.11, x + 0.02 + i * 0.11, 3.78, 4.04, -0.32, -0.3, 'metal', NEGRO);
    for (let i = 0; i < 3; i++) caja(x, x + 0.35, 3.78 + i * 0.12, 3.8 + i * 0.12, -0.32, -0.3, 'metal', NEGRO);
    caja(x, x + 0.02, 3.78, 3.8, -0.32, 0, 'metal', NEGRO);
    caja(x + 0.33, x + 0.35, 3.78, 3.8, -0.32, 0, 'metal', NEGRO);
    caja(x + 0.08, x + 0.27, 3.8, 3.96, -0.28, 0, 'metal', 0x4a4a4a);
  };
  jaula(4.36);
  jaula(9.45);

  // ---------- Upper floor, left: small windows ----------
  const chica = (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VID, marco: 0x55565a, grosor: 0.05, saliente: 0.04});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.06, y0, -0.08, 0, 'concreto', 0xa5a3a0);
  };
  [[0.5, 1.08], [1.38, 1.94], [2.04, 2.55], [2.64, 3.17], [3.52, 4.08]].forEach(([a, b]) => chica(a, b, 5.2, 5.77));
  chica(2.04, 2.54, 4.12, 4.67);

  // ---------- Billboard ----------
  const bx0 = 0.03, bx1 = 4.4, by0 = 6.02, by1 = 8.2;
  caja(bx0, bx1, by0, by1, -0.14, 0, 'metal', 0x4b3a40);
  pano('frente', bx0 + 0.02, bx1 - 0.03, by0 + 0.03, by1 - 0.02, -0.15, 'liso', 0xf0f0f1);
  const W = bx1 - bx0 - 0.05, H = by1 - by0 - 0.05;
  const q = (pts, capa, col) => {
    const P = pts.map(([u, v]) => [bx0 + 0.02 + u * W, by0 + 0.03 + v * H, -0.15 - capa * 0.008]);
    cuad(P[0], P[1], P[2], P[3], 'liso', col);
  };
  q([[0.36, 0.5], [0.58, 0.5], [0.72, 1], [0.48, 1]], 1, 0xdc8a88);
  q([[0.54, 0], [0.76, 0], [0.58, 0.5], [0.36, 0.5]], 1, 0xd0545a);
  q([[0.58, 0.5], [0.8, 0.5], [0.87, 1], [0.72, 1]], 1, 0x8b90a0);
  q([[0.8, 0.5], [1, 0.5], [1, 1], [0.87, 1]], 1, 0xb4b8c3);
  q([[0.76, 0], [0.9, 0], [0.8, 0.5], [0.58, 0.5]], 1, 0x4b5061);
  q([[0.9, 0], [1, 0], [1, 0.5], [0.8, 0.5]], 1, 0x80859a);
  const bota = (u, v, c, cs, suela, capa) => {
    q([[u, v + 0.1], [u + 0.13, v + 0.05], [u + 0.13, v + 0.46], [u + 0.01, v + 0.5]], capa, c);
    q([[u + 0.12, v + 0.05], [u + 0.25, v + 0.03], [u + 0.24, v + 0.17], [u + 0.12, v + 0.36]], capa, c);
    q([[u + 0.09, v + 0.24], [u + 0.17, v + 0.2], [u + 0.13, v + 0.47], [u + 0.07, v + 0.47]], capa + 1, cs);
    q([[u - 0.005, v + 0.05], [u + 0.13, v - 0.03], [u + 0.13, v + 0.05], [u - 0.005, v + 0.13]], capa + 1, suela);
    q([[u + 0.13, v - 0.03], [u + 0.255, v - 0.02], [u + 0.255, v + 0.06], [u + 0.13, v + 0.05]], capa + 1, suela);
  };
  bota(0.45, 0.25, 0xd9c3b0, 0xf0e6da, 0xb9a898, 2);
  bota(0.27, 0.24, 0x8d7770, 0x3c4152, 0x5f6b88, 4);
  bota(0.06, 0.24, 0x5a5250, 0x35333a, 0x5c6f9b, 6);
  aviso('frente', 3.4, 4.1, 7.2, 7.36, -0.17, 'DESDE 1980', {fondo: 0x9ca1b0, tinta: 0xffffff});
  aviso('frente', 3.42, 4.05, 6.72, 7.04, -0.17, 'KD', {fondo: 0x80859a, tinta: 0xffffff});

  // small spotlight between both halves
  caja(4.58, 4.63, 6.35, 6.42, -0.25, 0, 'metal', NEGRO);
  caja(4.5, 4.72, 6.3, 6.46, -0.38, -0.2, 'metal', 0x3a3a38);

  // ---------- Upper floor, right ----------
  ventana('frente', 5.0, 7.05, 4.12, 5.88, 0, {vidrio: 0x44545f, marco: NEGRO, grosor: 0.08, saliente: 0.07});
  caja(4.92, 7.13, 4.04, 4.12, -0.12, 0, 'concreto', 0xa5a3a0);
  // painted-over old lettering
  const viejo = 0xa9a7a4;
  aviso('frente', 7.3, 9.55, 5.45, 5.68, -0.012, 'PISOS PVC LAMINADO', {fondo: GRIS, tinta: viejo});
  aviso('frente', 7.85, 9.05, 5.13, 5.36, -0.012, 'ALFOMBRAS', {fondo: GRIS, tinta: viejo});
  aviso('frente', 7.95, 8.95, 4.81, 5.04, -0.012, 'GYM WALL', {fondo: GRIS, tinta: viejo});
  aviso('frente', 7.3, 9.5, 4.47, 4.7, -0.012, 'PAPEL DE COLGADURA', {fondo: GRIS, tinta: viejo});
  caja(9.6, 9.75, 4.3, 4.5, -0.06, 0, 'liso', 0xc9c9c6);
  // old sign field with ledge
  pano('frente', 4.95, 9.7, 6.22, 8.35, -0.012, 'concreto', CLARO);
  caja(5.1, 9.55, 6.12, 6.2, -0.14, 0, 'metal', 0x3a3634);
  for (let i = 1; i < 8; i++) {
    const x = 4.95 + i * 0.594;
    pano('frente', x, x + 0.015, 6.22, 8.35, -0.018, 'liso', 0xa5a4a0);
  }
  pano('frente', 6.45, 6.52, 6.9, 8.2, -0.022, 'liso', 0x918e88);
  pano('frente', 6.4, 6.6, 7.0, 7.18, -0.026, 'liso', 0xd6d5d1);
  pano('frente', 7.45, 7.56, 7.65, 8.15, -0.022, 'liso', 0xd6d5d1);
  pano('frente', 7.44, 7.54, 6.75, 6.98, -0.022, 'liso', 0xd6d5d1);
  pano('frente', 8.6, 8.64, 7.3, 8.25, -0.022, 'liso', 0x9b9993);

  // ---------- Right side facade ----------
  pano('der', 0, 12, 0, 3.2, XR + 0.012, 'liso', AZUL);
  pano('der', 0, 12, 0, 0.25, XR + 0.02, 'liso', 0x7f8d97);
  [[0.9, 4.0], [6.3, 9.2]].forEach(([a, b]) => {
    ventana('der', a, b, 0.85, 3.05, XR + 0.015, {vidrio: VID, marco: NEGRO, grosor: 0.08, nx: 3});
  });
  [[3.9, 5.1], [5.7, 6.9], [11.5, 12.7], [13.3, 14.5], [18.5, 19.7], [20.3, 21.5]].forEach(([a, b]) => {
    ventana('der', a, b, 4.2, 5.95, XR, {vidrio: VID, marco: 0x45474a, grosor: 0.06, nx: 2});
    caja(XR, XR + 0.08, 4.12, 4.2, a - 0.05, b + 0.05, 'concreto', 0xa5a3a0);
  });
  // service door toward the back
  caja(XR, XR + 0.05, 0, 2.3, 15, 16.1, 'metal', 0x55595c);
  ventana('der', 18.5, 21.5, 1.2, 2.7, XR, {vidrio: VID, marco: 0x45474a, nx: 3});
  // wall lamp
  caja(XR, XR + 0.12, 6.4, 6.55, 2.2, 2.4, 'metal', 0x4a4a48);

  // ---------- Back facade (inferred) ----------
  rejilla(0.8, 9.0, 4.2, 5.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: 0x45474a, grosor: 0.05, saliente: 0.04, nx: 2});
  }, {margenX: 0.35, margenY: 0.1});
  caja(4.2, 5.3, 0, 2.3, ZB, ZB + 0.05, 'metal', 0x55595c);

  // ---------- Left party wall: blank, faint floor joint ----------
  pano('izq', 0.3, ZB - 0.3, 3.18, 3.24, -0.0, 'concreto', GRISOSC);
}
