export const medidas = { ancho: 10.1, fondo: 26.2, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e6e3, BL2 = 0xd2d3d1, NE = 0x1d1e21, AM = 0xe9b90f, ROJ = 0xb3202f;
  const GR = 0x8d8f90, LAD = 0x9a5a42, VID = 0x55626b, OSC = 0x23282c;
  const R = 9.95, ZB = 16;

  // ---------- LEFT UNIT (white, "envia") ----------
  caja(0.03, 4.1, 0, 3.0, 1.7, ZB, 'liso', BL);
  caja(0.03, 4.1, 3.0, 6.3, 0.2, ZB, 'liso', BL);
  caja(0.03, 0.4, 0, 3.0, 0.2, 1.7, 'liso', BL);
  caja(3.75, 4.1, 0, 3.0, 0.2, 1.7, 'liso', BL);
  // brick party wall on the left
  pano('izq', 1.3, ZB, 0, 6.3, 0.01, 'ladrillo', LAD);
  // parapet and mouldings
  caja(0.03, 4.1, 6.3, 6.92, 0.2, 0.42, 'liso', BL);
  caja(0.03, 0.23, 6.3, 6.7, 0.42, ZB, 'liso', BL);
  caja(3.95, 4.15, 6.3, 6.95, 0.42, ZB, 'liso', BL2);
  caja(0.03, 4.1, 6.3, 6.7, ZB - 0.2, ZB, 'liso', BL);
  caja(0.0, 4.12, 6.9, 7.05, 0.08, 0.46, 'liso', BL2);
  caja(0.0, 4.1, 6.02, 6.14, 0.1, 0.22, 'liso', BL2);
  caja(0.0, 4.1, 5.92, 6.02, 0.15, 0.22, 'liso', BL);
  techo(0.23, 3.95, 0.42, ZB - 0.2, 6.32, 'concreto', GR);
  // upper window
  ventana('frente', 0.45, 3.1, 3.93, 5.3, 0.2, {vidrio: 0x7d868b, marco: 0xc9cbca, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});
  // red sign
  caja(0.05, 4.08, 2.98, 3.88, 0.02, 0.22, 'liso', ROJ);
  aviso('frente', 1.35, 3.85, 3.3, 3.84, 0.005, 'envia', {fondo: ROJ, tinta: 0xffffff});
  aviso('frente', 1.35, 3.85, 3.05, 3.28, 0.005, 'Mensajería y Mercancías', {fondo: ROJ, tinta: 0xffffff});
  // round "e" logo
  const cx = 0.78, cy = 3.44, n = 16;
  for (let i = 0; i < n; i++) {
    const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
    if (i === n - 1) continue; // opening of the "e"
    const q = (t, rx, ry) => [cx + Math.cos(t) * rx, cy + Math.sin(t) * ry, 0.005];
    cuad(q(a, 0.46, 0.34), q(b, 0.46, 0.34), q(b, 0.24, 0.17), q(a, 0.24, 0.17), 'liso', 0xffffff);
  }
  pano('frente', cx - 0.26, cx + 0.44, cy - 0.04, cy + 0.05, 0.004, 'liso', 0xffffff);
  // recessed shopfront
  caja(0.4, 3.75, 2.65, 3.0, 0.25, 0.6, 'metal', 0xbfc1c0);
  techo(0.4, 3.75, 0.2, 1.7, 0.03, 'concreto', 0xa9a39b);
  pano('der', 0.2, 1.7, 0, 0.9, 0.41, 'liso', BL2);
  ventana('frente', 0.45, 2.35, 0.1, 2.6, 1.7, {vidrio: VID, marco: 0xd8d9d8, nx: 2, ny: 1});
  ventana('frente', 2.45, 3.7, 0.1, 2.6, 1.7, {vidrio: OSC, marco: 0xe0e0de, nx: 2, ny: 2});
  // folding grille gathered at the right
  for (let i = 0; i < 9; i++) {
    const x = 2.65 + i * 0.13;
    caja(x, x + 0.025, 0, 2.7, 0.4, 0.43, 'metal', 0x6a6d6f);
  }
  for (const y of [0.15, 0.95, 1.75, 2.5]) caja(2.6, 3.76, y, y + 0.04, 0.39, 0.44, 'metal', 0x6a6d6f);

  // ---------- RIGHT UNIT (black and yellow) ----------
  caja(4.1, 7.6, 0, 6.35, 1.15, ZB, 'liso', NE);
  caja(7.6, R, 0, 6.35, 0.5, ZB, 'liso', AM);
  // exposed side of the left unit: yellow above, black below
  pano('der', 0.22, 1.15, 2.7, 6.3, 4.115, 'liso', AM);
  pano('der', 0.22, 1.15, 0, 2.7, 4.115, 'liso', NE);
  // white rendered party wall on the right
  pano('der', 0.9, ZB, 0, 6.35, R + 0.01, 'liso', BL2);
  // black section parapet with yellow lines
  caja(4.12, 7.6, 6.35, 6.92, 1.1, 1.35, 'liso', NE);
  caja(4.12, 7.6, 6.24, 6.38, 0.98, 1.2, 'liso', AM);
  caja(4.12, 7.6, 6.9, 7.0, 1.0, 1.4, 'liso', AM);
  // yellow section parapet, projecting
  caja(7.55, R, 6.35, 6.95, 0.42, 0.75, 'liso', NE);
  caja(7.55, 7.8, 6.35, 6.95, 0.75, 1.35, 'liso', NE);
  caja(7.5, R + 0.01, 6.24, 6.38, 0.32, 0.55, 'liso', AM);
  caja(7.5, 7.62, 6.24, 6.38, 0.55, 1.2, 'liso', AM);
  caja(7.5, R + 0.01, 6.95, 7.06, 0.34, 0.8, 'liso', AM);
  caja(7.5, 7.82, 6.95, 7.06, 0.8, 1.4, 'liso', AM);
  // side and back parapets, roof
  caja(R - 0.2, R, 6.35, 6.8, 0.75, ZB, 'liso', BL2);
  caja(4.15, R - 0.2, 6.35, 6.8, ZB - 0.2, ZB, 'liso', BL2);
  techo(4.15, 7.8, 1.35, ZB - 0.2, 6.37, 'concreto', 0x858483);
  techo(7.8, R - 0.2, 0.75, ZB - 0.2, 6.37, 'concreto', 0x858483);

  // black section: large window with lettering
  ventana('frente', 4.35, 7.5, 3.4, 5.25, 1.15, {vidrio: 0x30383c, marco: 0xa98f2a, grosor: 0.07, saliente: 0.07, nx: 4, ny: 1});
  aviso('frente', 4.45, 7.4, 4.86, 5.16, 1.06, 'MUEBLES NUEVOS Y USADOS', {fondo: 0x25282a, tinta: 0xe6cf3a});
  aviso('frente', 4.45, 7.4, 3.88, 4.1, 1.06, 'COMPRAMOS Y VENDEMOS', {fondo: 0x25282a, tinta: 0xe6cf3a});
  aviso('frente', 4.45, 7.4, 3.68, 3.87, 1.06, 'JUGUETES - COCHES - CORRALES', {fondo: 0x25282a, tinta: 0xe6cf3a});
  aviso('frente', 4.45, 7.4, 3.48, 3.67, 1.06, 'CUNAS - MUEBLES - BICICLETAS - TRICICLOS', {fondo: 0x25282a, tinta: 0xe6cf3a});
  // solar floodlight
  caja(5.95, 6.05, 5.85, 5.95, 0.9, 1.15, 'metal', 0x333333);
  caja(5.75, 6.25, 5.82, 6.06, 0.82, 0.92, 'metal', 0xb9bec2);
  // banners above the door
  caja(4.75, 7.45, 2.72, 3.3, 1.06, 1.16, 'liso', 0xe8e8ea);
  aviso('frente', 4.78, 7.42, 3.03, 3.28, 1.045, 'ROPA AMERICANA DESDE', {fondo: 0xdfe3ee, tinta: 0x26346f});
  aviso('frente', 4.78, 7.42, 2.74, 3.02, 1.045, '$5.000', {fondo: 0xf0eeee, tinta: 0xc4202c});
  // white panelled doors
  caja(4.75, 7.45, 0, 2.62, 1.09, 1.16, 'metal', 0xdedfe0);
  rejilla(4.78, 7.42, 0.08, 2.58, 6, 8, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 1.06, 1.1, 'liso', 0xeeefef);
  }, {margenX: 0.05, margenY: 0.05});
  for (const x of [5.65, 6.55]) caja(x - 0.015, x + 0.015, 0.03, 2.6, 1.05, 1.1, 'metal', 0x8f9294);
  caja(6.62, 6.67, 1.0, 1.25, 1.0, 1.07, 'metal', 0x444444);
  // framed picture on the black pier
  caja(4.2, 4.65, 1.65, 2.2, 1.1, 1.16, 'liso', 0xe4e4e2);
  pano('frente', 4.27, 4.58, 1.73, 2.12, 1.09, 'liso', 0x4b5362);

  // yellow section: window with shop sign
  ventana('frente', 7.8, 9.75, 3.3, 5.3, 0.5, {vidrio: 0x9aa5ab, marco: 0x2a2b2d, grosor: 0.07, saliente: 0.07, nx: 1, ny: 1});
  aviso('frente', 8.4, 9.15, 4.5, 5.1, 0.41, 'T', {fondo: 0xb4bcc0, tinta: 0x1d1e21});
  aviso('frente', 7.9, 9.65, 3.95, 4.3, 0.41, 'trastos.com', {fondo: 0xb4bcc0, tinta: 0x1d1e21});
  aviso('frente', 7.88, 9.67, 3.38, 3.65, 0.41, 'COMPRA - VENTA', {fondo: 0x1d1e21, tinta: 0xe9c81a});
  // sill band
  caja(7.55, R, 2.95, 3.08, 0.4, 0.52, 'liso', NE);
  // ground-floor yellow poster and side door
  caja(7.72, 8.75, 0.2, 2.65, 0.44, 0.52, 'liso', NE);
  pano('frente', 7.78, 8.69, 0.26, 2.59, 0.43, 'liso', 0xf0c51a);
  aviso('frente', 7.8, 8.67, 2.15, 2.5, 0.42, 'CONSIGNA', {fondo: 0xf0c51a, tinta: 0x17181a});
  aviso('frente', 7.9, 8.57, 1.83, 2.12, 0.42, 'AQUÍ', {fondo: 0xf0c51a, tinta: 0x17181a});
  // small truck pictogram
  pano('frente', 7.95, 8.35, 1.25, 1.62, 0.42, 'liso', NE);
  pano('frente', 8.37, 8.55, 1.25, 1.5, 0.42, 'liso', NE);
  pano('frente', 8.02, 8.14, 1.15, 1.25, 0.42, 'liso', NE);
  pano('frente', 8.36, 8.48, 1.15, 1.25, 0.42, 'liso', NE);
  aviso('frente', 7.85, 8.62, 0.8, 1.05, 0.42, 'TRASTEOS', {fondo: 0xf0c51a, tinta: 0x17181a});
  aviso('frente', 7.85, 8.62, 0.45, 0.7, 0.42, 'Y ACARREOS', {fondo: 0xf0c51a, tinta: 0x17181a});
  caja(8.92, 9.8, 0, 2.6, 0.45, 0.52, 'metal', NE);
  ventana('frente', 9.0, 9.72, 1.5, 2.5, 0.45, {vidrio: OSC, marco: 0x3a3c3f, grosor: 0.05, saliente: 0.03, nx: 2, ny: 1});
  // plinth
  caja(4.12, 4.74, 0, 0.18, 1.1, 1.16, 'concreto', 0x55565a);

  // small flags along the parapet
  const flags = [[4.4, 1.2, 0xb9bcc0], [6.0, 1.2, 0x3a3a35], [7.65, 0.6, 0xd8bd25], [8.8, 0.6, 0x8c3a40], [9.7, 0.6, 0x3a3a35]];
  for (const [x, z, c] of flags) {
    caja(x - 0.015, x + 0.015, 6.9, 7.7, z - 0.015, z + 0.015, 'metal', 0x77797b);
    cuad([x, 7.68, z], [x + 0.2, 7.45, z - 0.05], [x + 0.16, 7.15, z - 0.05], [x, 7.25, z], 'liso', c);
  }

  // ---------- REAR ----------
  const X1 = 9.88, ZF = 26.1;
  caja(0.03, X1, 0, 3.1, ZB, ZF, 'liso', 0xcfcdc7);
  caja(0.03, 0.2, 3.1, 3.5, ZB, ZF, 'ladrillo', LAD);
  caja(X1 - 0.17, X1, 3.1, 3.5, ZB, ZF, 'ladrillo', LAD);
  caja(0.2, X1 - 0.17, 3.1, 3.5, ZF - 0.17, ZF, 'liso', 0xcfcdc7);
  techo(0.2, X1 - 0.17, ZB, ZF - 0.17, 3.12, 'concreto', 0x8a8783);
  // roof lights over the rear storage area
  for (const x of [1.4, 6.2]) {
    caja(x, x + 2, 3.1, 3.4, 19, 22, 'metal', 0x9b9ea0);
    techo(x + 0.1, x + 1.9, 19.1, 21.9, 3.42, 'vidrio', 0x7f8d94);
  }
  // rear upper windows
  for (const [a, b] of [[0.6, 1.9], [2.4, 3.6], [4.8, 6.4], [7.6, 9.2]])
    ventana('fondo', a, b, 4.1, 5.4, ZB, {vidrio: VID, marco: 0xc9cbca, nx: 2, ny: 1});
  // rear ground floor
  ventana('fondo', 0.8, 2.6, 1.1, 2.4, ZF, {vidrio: VID, marco: 0xc9cbca, nx: 2, ny: 1});
  ventana('fondo', 6.6, 8.8, 1.1, 2.4, ZF, {vidrio: VID, marco: 0xc9cbca, nx: 3, ny: 1});
  caja(4.2, 5.2, 0, 2.2, ZF - 0.02, ZF + 0.05, 'metal', 0x6b6e70);
  // rooftop water tank and stair box
  caja(5.6, 8.0, 6.35, 7.4, 11.5, 14.2, 'liso', BL2);
  caja(1.2, 2.4, 6.3, 7.3, 12, 13.2, 'liso', 0x3d4a55);
}
