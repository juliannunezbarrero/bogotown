export const medidas = { ancho: 12, fondo: 31.3, alto: 6.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x17171a, JUNTA = 0x303035, OSCURO = 0x0c0c0e, MURO = 0xb9b5aa;
  const VID = 0x2a3238, PLATA = 0xb9bbbd, H = 6.45, R = 0.9;

  // ---------- Main volume ----------
  caja(0, 12, 0, 5.95, R, 31.1, 'concreto', MURO);
  techo(0.2, 11.8, R + 0.02, 30.9, 5.97, 'concreto', 0x85847f);
  // side and rear parapets
  caja(0, 0.2, 5.95, 6.25, R, 31.1, 'concreto', MURO);
  caja(11.8, 12, 5.95, 6.25, R, 31.1, 'concreto', MURO);
  caja(0.2, 11.8, 5.95, 6.25, 30.9, 31.1, 'concreto', MURO);

  // ---------- Black tiled front: upper body ----------
  caja(0, 12, 2.75, 5.95, 0, R, 'liso', NEGRO);
  caja(0, 12, 5.95, H - 0.05, 0, 0.3, 'liso', NEGRO);
  caja(0, 12, H - 0.05, H, -0.04, 0.34, 'metal', 0x25252a);

  // ---------- Ground floor piers and plinths ----------
  const pilares = [[0, 0.4], [3.82, 3.95], [5.1, 5.7], [6.5, 7.3], [8.35, 8.75], [10.85, 11.0], [11.8, 12]];
  for (const [a, b] of pilares) caja(a, b, 0, 2.75, 0, R, 'liso', NEGRO);
  caja(0.4, 3.82, 0, 0.5, 0, R, 'liso', NEGRO);
  caja(8.75, 10.85, 0, 0.45, 0, R, 'liso', NEGRO);
  caja(5.7, 6.5, 0, 0.12, 0, R, 'liso', NEGRO);
  caja(7.3, 8.35, 0, 0.06, 0, R, 'liso', 0x3a3a3c);
  caja(3.95, 5.1, 0, 0.05, 0, R, 'liso', 0x4a4a4a);
  caja(11.0, 11.8, 0, 0.05, 0, R, 'liso', 0xa8873a);

  // ---------- Tile joints ----------
  const vert = (x, y0, y1) => pano('frente', x - 0.008, x + 0.008, y0, y1, -0.012, 'liso', JUNTA);
  const horiz = (a, b, y) => pano('frente', a, b, y - 0.008, y + 0.008, -0.012, 'liso', JUNTA);
  for (let i = 1; i < 20; i++) {
    const x = i * 0.6;
    vert(x, 5.5, H - 0.05);
    vert(x, 2.75, 3.55);
  }
  horiz(0, 12, 5.93);
  horiz(0, 12, 5.5);
  horiz(0, 12, 3.52);
  horiz(0, 12, 2.95);
  for (const x of [5.4, 6.0]) vert(x, 3.52, 5.5);
  for (const y of [4.0, 4.5, 5.0]) {
    horiz(0, 0.38, y);
    horiz(4.92, 6.53, y);
    horiz(11.67, 12, y);
  }
  for (const y of [0.55, 1.1, 1.65, 2.2]) {
    horiz(0, 0.4, y);
    horiz(5.1, 5.7, y);
    horiz(6.5, 7.3, y);
    horiz(8.35, 8.75, y);
  }
  for (const x of [1.0, 1.6, 2.2, 2.8, 3.4]) vert(x, 0, 0.48);
  for (const x of [9.3, 9.85, 10.4]) vert(x, 0, 0.43);
  vert(6.9, 0, 2.75);

  // ---------- Upper display windows ----------
  ventana('frente', 0.4, 4.9, 3.68, 5.42, 0, {vidrio: 0x4b4c4b, marco: PLATA, grosor: 0.07, saliente: 0.09});
  ventana('frente', 6.55, 11.65, 3.62, 5.42, 0, {vidrio: 0x4b4c4b, marco: PLATA, grosor: 0.07, saliente: 0.09});

  // Clearance banners
  const banner = (a, b, y0, y1) => {
    const m = y0 + (y1 - y0) * 0.55, q = y0 + (y1 - y0) * 0.27;
    caja(a, b, y0, y1, -0.06, 0, 'liso', 0xeeecec);
    aviso('frente', a + 0.03, b - 0.03, m, y1 - 0.02, -0.075, 'LIQUIDACIÓN DE INVENTARIO', {fondo: 0xc4447c, tinta: 0xffffff});
    aviso('frente', a + 0.03, b - 0.03, q, m, -0.075, 'NOS TRASLADAMOS', {fondo: 0xeeecec, tinta: 0x26262a});
    aviso('frente', a + 0.03, b - 0.03, y0 + 0.02, q, -0.075, 'CALLE 79B # 7-98', {fondo: 0xeeecec, tinta: 0x26262a});
  };
  banner(1.6, 3.7, 4.08, 5.03);
  banner(8.0, 10.25, 4.0, 5.0);

  // ---------- Signs ----------
  aviso('frente', 3.25, 8.35, 5.54, 5.9, -0.03, 'MANUELA GIRALDO', {fondo: NEGRO, tinta: 0xdedee0});
  aviso('frente', 0.3, 1.05, 2.98, 3.48, -0.03, 'G', {fondo: NEGRO, tinta: 0xe2e2e2});
  aviso('frente', 2.15, 2.95, 2.98, 3.48, -0.03, 'O', {fondo: NEGRO, tinta: 0xe2e2e2});
  aviso('frente', 4.05, 4.9, 2.98, 3.48, -0.03, 'A', {fondo: NEGRO, tinta: 0xe2e2e2});
  aviso('frente', 8.55, 11.85, 2.88, 3.46, -0.03, 'The Tea House', {fondo: NEGRO, tinta: 0xc79a62});

  // ---------- Ground floor: GOA shop window ----------
  ventana('frente', 0.4, 3.82, 0.5, 2.75, 0.12, {vidrio: VID, marco: 0x2b2b2e, grosor: 0.05, nx: 2});

  // Recessed GOA entrance with light panel and blue neon
  pano('frente', 3.95, 5.1, 0.05, 2.75, R - 0.01, 'liso', OSCURO);
  ventana('frente', 3.97, 4.6, 0.05, 2.6, R - 0.02, {vidrio: 0x1b2024, marco: 0x2b2b2e, grosor: 0.05});
  caja(4.6, 5.1, 0.05, 2.75, 0.45, R, 'liso', 0x8f9096);
  aviso('frente', 4.72, 4.98, 2.2, 2.45, 0.43, 'GOA', {fondo: 0x8f9096, tinta: 0x9c3038});
  for (let i = 0; i < 7; i++) {
    const y = 0.8 + i * 0.19;
    pano('frente', 4.9, 5.02, y, y + 0.13, 0.43, 'liso', 0x3142e0);
  }

  // Narrow window between piers
  ventana('frente', 5.7, 6.5, 0.12, 2.75, 0.12, {vidrio: VID, marco: 0x35353a, grosor: 0.05});

  // Central glass door with transom, handle and notice
  ventana('frente', 7.3, 8.35, 0.06, 2.2, 0.3, {vidrio: VID, marco: 0x4a4a4e, grosor: 0.06});
  ventana('frente', 7.3, 8.35, 2.2, 2.75, 0.3, {vidrio: VID, marco: 0x4a4a4e, grosor: 0.05});
  caja(7.42, 7.46, 0.75, 1.65, 0.2, 0.3, 'metal', 0xc4c6c8);
  caja(7.3, 8.35, 0.06, 2.75, 0.31, R, 'liso', OSCURO);
  pano('frente', 7.68, 7.98, 1.2, 1.5, 0.28, 'liso', 0xe6e6e2);

  // Solid backing behind the shop windows
  caja(0.4, 3.82, 0.5, 2.75, 0.13, R, 'liso', OSCURO);
  caja(5.7, 6.5, 0.12, 2.75, 0.13, R, 'liso', OSCURO);
  caja(8.75, 10.85, 0.45, 2.75, 0.13, R, 'liso', OSCURO);

  // Tea House shop window
  ventana('frente', 8.75, 10.85, 0.45, 2.7, 0.12, {vidrio: 0x46302f, marco: 0x55504c, grosor: 0.06});

  // Tea House recessed doorway
  pano('frente', 11.0, 11.8, 0.05, 2.75, R - 0.01, 'liso', 0x1d0f0e);
  caja(11.0, 11.08, 0.05, 2.6, 0.5, R, 'liso', 0x3a1b16);
  caja(11.72, 11.8, 0.05, 2.6, 0.5, R, 'liso', 0x3a1b16);
  caja(11.0, 11.8, 2.5, 2.75, 0.5, R, 'liso', 0x3a1b16);
  ventana('frente', 11.1, 11.7, 0.9, 2.4, R - 0.02, {vidrio: 0x3a2220, marco: 0x4a241c, grosor: 0.07});

  // ---------- Back facade (inferred) ----------
  rejilla(0.6, 11.4, 3.5, 5.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 31.1, {vidrio: 0x3a444a, marco: 0xd2d0ca, nx: 2});
  }, {margenX: 0.45, margenY: 0.1});
  ventana('fondo', 1.2, 4.2, 1.0, 2.4, 31.1, {vidrio: 0x3a444a, marco: 0xd2d0ca, nx: 3});
  ventana('fondo', 7.8, 10.8, 1.0, 2.4, 31.1, {vidrio: 0x3a444a, marco: 0xd2d0ca, nx: 3});
  caja(5.4, 6.5, 0, 2.2, 31.05, 31.16, 'metal', 0x55585a);
  pano('fondo', 0, 12, 2.92, 3.02, 31.115, 'concreto', 0x98948a);

  // ---------- Roof: low skylights and joints (inferred) ----------
  for (const z of [8, 15, 22]) {
    caja(4.6, 7.4, 5.95, 6.15, z, z + 1.8, 'metal', 0x9a9c9c);
    techo(4.7, 7.3, z + 0.1, z + 1.7, 6.17, 'vidrio', 0x7d8d94);
  }
  for (let z = 4; z < 30; z += 4) {
    techo(0.2, 11.8, z - 0.03, z + 0.03, 5.985, 'liso', 0x6c6b67);
  }
}
