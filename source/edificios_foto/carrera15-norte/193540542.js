export const medidas = { ancho: 16.3, fondo: 19.3, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdcdcdf, BL2 = 0xcfd0d4, GR = 0x74777f, GR2 = 0x8b8e95, OSC = 0x24262a;
  const VID = 0x56636b, VOS = 0x2b3337, ALU = 0xb9bdc0, TEJ = 0x8d8f8f, AM = 0xe0b02c, LIMA = 0xd3d25a;

  // ---------- LEFT GREY VOLUME ----------
  const zg = 1.2;
  caja(0.1, 5.2, 0, 8.5, zg, 11.6, 'concreto', GR);
  caja(0.1, 5.2, 8.5, 9.0, zg, zg + 0.25, 'concreto', GR);
  cuad([0.1, 9.0, zg], [4.6, 9.0, zg], [4.6, 9.3, zg], [0.1, 9.02, zg], 'concreto', GR);
  cuad([0.1, 9.0, zg + 0.25], [4.6, 9.0, zg + 0.25], [4.6, 9.3, zg + 0.25], [0.1, 9.02, zg + 0.25], 'concreto', GR);
  cuad([0.1, 9.02, zg], [4.6, 9.3, zg], [4.6, 9.3, zg + 0.25], [0.1, 9.02, zg + 0.25], 'liso', GR2);
  caja(0.1, 0.3, 8.5, 9.0, zg + 0.25, 11.6, 'concreto', GR);
  caja(0.3, 5.2, 8.5, 8.8, 11.4, 11.6, 'concreto', GR);
  inclinado(0.3, 5.2, 8.85, zg + 0.25, 8.55, 11.4, 'metal', TEJ);
  // left pilaster
  caja(0.1, 0.45, 0, 9.0, zg - 0.14, zg, 'concreto', GR2);
  // stepped white fins beside the central volume
  caja(4.55, 4.9, 3.3, 9.4, zg - 0.3, zg + 0.25, 'liso', BL2);
  caja(4.9, 5.2, 3.3, 9.25, zg - 0.55, zg + 0.25, 'liso', BL);
  caja(4.8, 5.2, 6.2, 6.4, zg - 0.65, zg, 'liso', BL);
  // TABRIZ shop, left
  ventana('frente', 0.5, 3.1, 0.25, 2.65, zg, {vidrio: VOS, marco: ALU, nx: 2, ny: 1});
  caja(0.45, 3.1, 0, 0.22, zg - 0.08, zg, 'concreto', 0x5a5c60);
  ventana('frente', 3.15, 4.0, 0.03, 2.65, zg, {vidrio: 0x1d2022, marco: ALU});
  caja(0.2, 4.05, 2.72, 3.38, zg - 0.22, zg, 'metal', 0x9a9c4a);
  aviso('frente', 0.22, 4.03, 2.74, 3.36, zg - 0.23, 'TABRIZ', {fondo: LIMA, tinta: 0x1c1c18});
  caja(4.02, 4.28, 0, 2.7, zg - 0.08, zg, 'ladrillo', GR2);
  // service door with grille
  caja(4.3, 5.2, 2.5, 3.3, zg - 0.08, zg, 'concreto', 0xb0b0ae);
  pano('frente', 4.3, 5.2, 0, 2.5, zg - 0.02, 'metal', 0x3c4044);
  for (let i = 0; i <= 5; i++) {
    const x = 4.32 + i * 0.165;
    caja(x, x + 0.03, 0, 2.5, zg - 0.06, zg - 0.01, 'metal', 0x85898c);
  }
  for (let j = 0; j < 4; j++) caja(4.3, 5.2, 0.3 + j * 0.65, 0.34 + j * 0.65, zg - 0.07, zg - 0.01, 'metal', 0x85898c);

  // ---------- CENTRAL WHITE VOLUME ----------
  const zc = 0.1, zs = 0.6;
  caja(5.2, 12.6, 0, 2.9, zs, 11.6, 'liso', BL2);
  caja(5.2, 12.6, 2.9, 8.6, zc, 11.6, 'liso', BL);
  caja(5.2, 12.6, 8.6, 9.5, zc, zc + 0.25, 'liso', BL);
  // slightly rising parapet
  cuad([5.2, 9.5, zc], [12.6, 9.5, zc], [12.6, 9.75, zc], [5.2, 9.52, zc], 'liso', BL);
  cuad([5.2, 9.5, zc + 0.25], [12.6, 9.5, zc + 0.25], [12.6, 9.75, zc + 0.25], [5.2, 9.52, zc + 0.25], 'liso', BL);
  cuad([12.6, 9.5, zc], [12.6, 9.5, zc + 0.25], [12.6, 9.75, zc + 0.25], [12.6, 9.75, zc], 'liso', BL);
  cuad([5.2, 9.52, zc], [12.6, 9.75, zc], [12.6, 9.75, zc + 0.25], [5.2, 9.52, zc + 0.25], 'metal', 0x9b9da0);
  cuad([5.2, 9.45, zc - 0.02], [12.6, 9.68, zc - 0.02], [12.6, 9.75, zc - 0.02], [5.2, 9.52, zc - 0.02], 'metal', 0xa9abae);
  caja(5.2, 5.4, 8.6, 9.35, zc + 0.25, 11.6, 'liso', BL2);
  caja(12.4, 12.6, 8.6, 9.35, zc + 0.25, 11.6, 'liso', BL2);
  caja(5.4, 12.4, 8.6, 8.9, 11.4, 11.6, 'liso', BL2);
  inclinado(5.4, 12.4, 8.65, zc + 0.25, 9.2, 5.8, 'metal', TEJ);
  inclinado(5.4, 12.4, 9.2, 5.8, 8.65, 11.4, 'metal', TEJ);

  // attic window with chamfered corners
  const zv = zc - 0.02, zf = zc - 0.05;
  const xa = 7.1, xb = 8.25, xc = 9.4, xd = 10.5, yb = 6.5, ym = 7.6, yt = 8.4;
  cuad([xa, yb, zv], [xb, yb, zv], [xb, yt, zv], [xa, ym, zv], 'vidrio', VID);
  pano('frente', xb, xc, yb, yt, zv, 'vidrio', VID);
  cuad([xc, yb, zv], [xd, yb, zv], [xd, ym, zv], [xc, yt, zv], 'vidrio', VID);
  const MF = 0x777c80;
  caja(xa, xd, yb - 0.06, yb, zf, zc, 'metal', MF);
  caja(xb, xc, yt, yt + 0.05, zf, zc, 'metal', MF);
  caja(xa - 0.05, xa, yb - 0.06, ym, zf, zc, 'metal', MF);
  caja(xd, xd + 0.05, yb - 0.06, ym, zf, zc, 'metal', MF);
  caja(xb - 0.02, xb + 0.02, yb, yt, zf, zc, 'metal', MF);
  caja(xc - 0.02, xc + 0.02, yb, yt, zf, zc, 'metal', MF);
  cuad([xa - 0.05, ym, zf], [xb, yt, zf], [xb, yt + 0.06, zf], [xa - 0.05, ym + 0.06, zf], 'metal', MF);
  cuad([xc, yt, zf], [xd + 0.05, ym, zf], [xd + 0.05, ym + 0.06, zf], [xc, yt + 0.06, zf], 'metal', MF);
  aviso('frente', 8.5, 9.36, 7.75, 8.0, zc - 0.04, '321 247 7190', {fondo: 0xe8eaec, tinta: 0x2a3a5a});

  // large first-floor window: wide left pane pair, narrower right pane
  ventana('frente', 6.0, 9.5, 3.5, 5.7, zc, {vidrio: VID, marco: ALU, grosor: 0.05, nx: 1, ny: 1});
  ventana('frente', 9.5, 11.8, 3.5, 5.7, zc, {vidrio: VID, marco: ALU, grosor: 0.05, nx: 1, ny: 1});
  caja(8.73, 8.76, 3.55, 5.65, zc - 0.04, zc, 'metal', 0x7f868a);

  // recessed ground-floor shopfront
  caja(5.2, 12.6, 0, 0.16, zc + 0.1, zs, 'concreto', 0x55575a);
  caja(5.2, 5.38, 0.16, 2.9, zc + 0.1, zs, 'liso', OSC);
  caja(12.25, 12.6, 0, 2.9, zc, zs, 'liso', BL);
  pano('frente', 5.38, 12.25, 2.6, 2.9, zs - 0.02, 'liso', OSC);
  ventana('frente', 5.45, 7.55, 0.2, 2.6, zs, {vidrio: VOS, marco: 0x4a4e52, nx: 2, ny: 1});
  ventana('frente', 7.55, 8.8, 0.2, 2.6, zs, {vidrio: VOS, marco: 0x4a4e52});
  ventana('frente', 8.8, 9.75, 0.17, 2.6, zs, {vidrio: 0x17191a, marco: 0x4a4e52, nx: 2});
  ventana('frente', 9.75, 12.2, 0.2, 2.6, zs, {vidrio: VOS, marco: 0x4a4e52, nx: 2, ny: 1});
  aviso('frente', 6.1, 7.0, 1.5, 1.8, zs - 0.08, 'TABRIZ', {fondo: VOS, tinta: 0xe6e6e0});
  aviso('frente', 10.9, 11.9, 1.4, 1.7, zs - 0.08, 'TABRIZ', {fondo: VOS, tinta: 0xe6e6e0});

  // yellow clearance banner
  caja(7.62, 8.74, 0.4, 2.45, zs - 0.12, zs, 'liso', 0xe6d62e);
  const zb = zs - 0.13;
  aviso('frente', 7.66, 8.7, 2.0, 2.4, zb, 'GRAN', {fondo: 0xe6d62e, tinta: 0x15150f});
  aviso('frente', 7.66, 8.7, 1.6, 1.98, zb, 'REMATE', {fondo: 0x15150f, tinta: 0xe6d62e});
  aviso('frente', 7.66, 8.7, 1.16, 1.48, zb, 'TAPETES', {fondo: 0xe6d62e, tinta: 0x15150f});
  aviso('frente', 7.66, 8.7, 0.82, 1.14, zb, 'Y KILIMS', {fondo: 0xe6d62e, tinta: 0x15150f});
  aviso('frente', 7.66, 8.7, 0.48, 0.8, zb, 'PERSAS', {fondo: 0xe6d62e, tinta: 0x15150f});

  // main sign and black banner
  caja(7.15, 10.65, 2.68, 3.4, zc - 0.16, zc, 'metal', 0x8a6d1e);
  aviso('frente', 7.17, 10.63, 2.7, 3.38, zc - 0.17, 'TABRIZ', {fondo: AM, tinta: 0x1b1812});
  caja(9.7, 12.55, 2.15, 2.92, zc - 0.06, zc + 0.02, 'liso', 0x14170f);
  aviso('frente', 9.72, 12.53, 2.42, 2.67, zc - 0.07, 'RESTAURACIÓN Y LAVADO DE TAPETES Y KILIMS', {fondo: 0x14170f, tinta: 0xd8dc4a});
  aviso('frente', 9.72, 12.53, 2.17, 2.41, zc - 0.07, '601 610 59 37 / 310 873 91 02', {fondo: 0x14170f, tinta: 0xe8e8dc});

  // ---------- RIGHT WHITE VOLUME ----------
  const zr = 1.15, xr = 16.25;
  caja(12.6, xr, 0, 8.6, zr, 12.0, 'liso', BL);
  caja(12.6, xr, 8.6, 9.5, zr, zr + 0.25, 'liso', BL);
  caja(12.6, xr, 9.5, 9.56, zr - 0.02, zr + 0.27, 'metal', 0xa9abae);
  caja(xr - 0.2, xr, 8.6, 9.3, zr + 0.25, 12.0, 'liso', BL2);
  caja(12.6, xr - 0.2, 8.6, 8.8, 11.8, 12.0, 'liso', BL2);
  inclinado(12.6, xr - 0.2, 9.05, zr + 0.25, 8.65, 11.8, 'metal', TEJ);
  // ledge, side pier and slab framing the window
  caja(12.6, xr, 5.95, 6.15, zr - 0.18, zr, 'liso', 0xe6e6e8);
  caja(15.9, xr, 3.2, 5.95, zr - 0.12, zr, 'liso', BL);
  caja(12.6, xr, 3.2, 3.42, zr - 0.18, zr, 'liso', 0xe6e6e8);
  ventana('frente', 12.68, 15.85, 3.5, 5.75, zr, {vidrio: VID, marco: ALU, grosor: 0.05, nx: 2, ny: 1});
  // Ferretería
  caja(12.95, 16.2, 2.6, 3.18, zr - 0.2, zr, 'metal', 0x8e2a2c);
  aviso('frente', 12.97, 16.18, 2.62, 3.16, zr - 0.21, 'Ferretería', {fondo: 0xc9403f, tinta: 0x1d1212});
  ventana('frente', 12.7, 13.85, 0.03, 2.55, zr, {vidrio: 0x17191a, marco: 0x55595c});
  ventana('frente', 13.95, 16.1, 0.25, 2.55, zr, {vidrio: VOS, marco: ALU, nx: 2, ny: 1});
  caja(13.9, xr, 0, 0.22, zr - 0.06, zr, 'concreto', 0x77797a);
  aviso('frente', 14.2, 15.85, 2.1, 2.45, zr - 0.08, 'Ferretería J&R', {fondo: VOS, tinta: 0xeeeeee});
  // red house logo
  const zl = zr - 0.09;
  cuad([14.4, 1.45, zl], [15.03, 2.0, zl], [15.03, 1.84, zl], [14.5, 1.38, zl], 'liso', 0xc8322f);
  cuad([15.03, 2.0, zl], [15.66, 1.45, zl], [15.56, 1.38, zl], [15.03, 1.84, zl], 'liso', 0xc8322f);
  pano('frente', 14.65, 14.77, 0.95, 1.5, zl, 'liso', 0xc8322f);
  pano('frente', 14.65, 15.4, 0.9, 1.02, zl, 'liso', 0xc8322f);
  aviso('frente', 14.2, 15.85, 0.5, 0.78, zr - 0.08, 'Cerrajería', {fondo: VOS, tinta: 0xeeeeee});
  // floodlight on the parapet
  caja(14.4, 14.46, 9.5, 10.15, zr + 0.05, zr + 0.11, 'metal', 0x55585a);
  caja(14.4, 14.95, 10.1, 10.15, zr + 0.05, zr + 0.11, 'metal', 0x55585a);
  caja(14.85, 15.25, 10.05, 10.22, zr - 0.05, zr + 0.2, 'metal', 0x3c3f42);

  // ---------- REAR WING ----------
  caja(11.05, xr, 0, 6.3, 11.6, 19.15, 'concreto', 0xb9b9b6);
  caja(11.05, 11.25, 6.3, 6.7, 12.0, 19.15, 'concreto', 0xb0b0ad);
  caja(xr - 0.2, xr, 6.3, 6.7, 12.0, 19.15, 'concreto', 0xb0b0ad);
  caja(11.25, xr - 0.2, 6.3, 6.7, 18.95, 19.15, 'concreto', 0xb0b0ad);
  inclinado(11.25, xr - 0.2, 6.65, 12.0, 6.35, 18.95, 'metal', TEJ);
  rejilla(11.4, 15.9, 0.5, 6.1, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.5, y1, 19.15, {vidrio: VID, marco: ALU, nx: 2});
  }, {margenX: 0.25, margenY: 0.35});
  rejilla(13.0, 18.6, 3.4, 6.1, 2, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0 + 0.4, y1, 11.05, {vidrio: VID, marco: ALU, nx: 2});
  }, {margenX: 0.4, margenY: 0.3});

  // back windows of the grey and central volumes
  ventana('fondo', 1.2, 3.8, 4.4, 5.9, 11.6, {vidrio: VID, marco: ALU, nx: 3});
  ventana('fondo', 1.8, 3.0, 0.03, 2.3, 11.6, {vidrio: VOS, marco: 0x55595c});
  rejilla(5.6, 10.8, 0.6, 8.3, 2, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1, 11.6, {vidrio: VID, marco: ALU, nx: 2});
  }, {margenX: 0.4, margenY: 0.35});
}
