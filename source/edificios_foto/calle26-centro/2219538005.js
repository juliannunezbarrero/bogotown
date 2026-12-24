export const medidas = { ancho: 16.1, fondo: 15.1, alto: 16.3 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8623f, DARK = 0x34363d, GREY = 0x85857a, GREY2 = 0x77776d;
  const WHITE = 0xd6d6d0, BLACK = 0x1d1e21, GLASS = 0x8fa5b3, GLASSD = 0x39434b;
  const ROOF = 0x77736c, SIDE = 0x6f6e69;
  const ZB = 15.0;
  const ZD = 1.5, ZG = 2.0, ZS = 1.4;      // brick walls: dark block, grey block, stair strip
  const FD = 0.42, FG = 0.8;               // balcony fronts
  const XC = 7.93, XM = 9.47, XS = 10.8;   // dark column, party line, end of stair strip
  const HD = 13.0, HG = 15.7;

  // ---------- MASSING: dark block (left) ----------
  caja(3.0, XM, 0, HD, ZD, ZB, 'liso', SIDE);
  // oblique left party wall wedge
  cuad([2.63, 0, ZD], [0.04, 0, ZB], [0.04, HD, ZB], [2.63, HD, ZD], 'concreto', SIDE);
  cuad([2.63, HD, ZD], [3.0, HD, ZD], [3.0, HD, ZB], [0.04, HD, ZB], 'concreto', ROOF);
  pano('fondo', 0.04, 3.0, 0, HD, ZB, 'liso', SIDE);
  pano('frente', 2.63, XC, 0, HD, ZD - 0.01, 'ladrillo', BRICK);
  // projecting dark column
  caja(XC, XM, 0, 13.45, FD, ZD + 0.3, 'liso', DARK);

  // ---------- MASSING: grey block (right) ----------
  caja(XM, 15.2, 0, HG, ZG, ZB, 'concreto', GREY);
  cuad([15.35, 0, ZG], [16.02, 0, ZB], [16.02, HG, ZB], [15.35, HG, ZG], 'concreto', GREY);
  cuad([15.2, HG, ZG], [15.35, HG, ZG], [16.02, HG, ZB], [15.2, HG, ZB], 'concreto', ROOF);
  pano('fondo', 15.2, 16.02, 0, HG, ZB, 'concreto', GREY);
  pano('frente', XS, 15.35, 0, HG, ZG - 0.01, 'ladrillo', BRICK);
  // brick stair strip, up to the attic
  caja(XM, XS, 0, 15.55, ZS, ZG + 0.2, 'ladrillo', BRICK);
  caja(XM, XS + 0.05, 15.55, 15.72, ZS - 0.08, ZG + 0.2, 'concreto', GREY2);

  // slightly pitched attic roof, rising to the right
  const zr = ZG - 0.3;
  cuad([XS, 15.8, zr], [15.35, 16.2, zr], [16.02, 16.2, ZB], [XS, 15.8, ZB], 'concreto', ROOF);
  cuad([XS, 15.55, zr], [15.35, 15.55, zr], [15.35, 16.2, zr], [XS, 15.8, zr], 'ladrillo', BRICK);
  cuad([XS, 15.55, zr], [15.35, 15.55, zr], [15.35, 15.55, ZG], [XS, 15.55, ZG], 'liso', WHITE);
  cuad([15.35, 15.55, zr], [16.02, 15.55, ZB], [16.02, 16.2, ZB], [15.35, 16.2, zr], 'concreto', GREY);
  cuad([XS, 15.55, ZB], [16.02, 15.55, ZB], [16.02, 16.2, ZB], [XS, 15.8, ZB], 'concreto', GREY);
  pano('izq', zr, ZB, 15.55, 15.8, XS, 'concreto', GREY);

  // ---------- helpers ----------
  function balcon(x0, x1, y0, y1, zf, zw, color, mat) {
    caja(x0, x1, y0, y1, zf, zw, mat, color);
    cuad([x0, y0, zf], [x1, y0, zf], [x1, y0, zw], [x0, y0, zw], 'liso', WHITE);
    caja(x0 + 0.05, x1 - 0.05, y0 - 0.06, y0 + 0.01, zf + 0.12, zf + 0.2, 'liso', WHITE);
  }
  function reja(x0, x1, y, zf, zw, h, izq, der) {
    const p = zf + 0.07;
    baranda('frente', x0, x1, y, p, { alto: h, color: BLACK, cada: 0.9 });
    for (let k = 1; k < 4; k++) {
      caja(x0, x1, y + h * k / 4 - 0.012, y + h * k / 4 + 0.012, p - 0.012, p + 0.012, 'metal', BLACK);
    }
    if (izq) baranda('izq', p, zw, y, x0 + 0.05, { alto: h, color: BLACK, cada: 0.3 });
    if (der) baranda('der', p, zw, y, x1 - 0.05, { alto: h, color: BLACK, cada: 0.3 });
  }

  // ---------- DARK BLOCK: four balcony floors ----------
  const fd = [2.8, 5.35, 7.9, 10.45];
  for (let i = 0; i < 4; i++) {
    const y = fd[i];
    balcon(2.87, XC, y - 0.3, y + 0.42, FD, ZD, DARK, 'liso');
    reja(2.87, XC, y + 0.42, FD, ZD, 0.65, true, false);
    ventana('frente', 4.35, 5.5, y + 0.42, y + 2.1, ZD - 0.01, { vidrio: GLASS, marco: WHITE, nx: 2, grosor: 0.06 });
    ventana('frente', 6.75, 7.87, y + 0.42, y + 2.1, ZD - 0.01, { vidrio: GLASS, marco: BLACK, nx: 2, grosor: 0.06 });
    // small framed window on the dark column
    ventana('frente', 8.2, 9.0, y + 1.15, y + 1.65, FD, { vidrio: GLASS, marco: WHITE, nx: 2, grosor: 0.07, saliente: 0.08 });
    caja(8.12, 9.08, y + 1.06, y + 1.14, FD - 0.12, FD + 0.02, 'liso', WHITE);
  }
  // roof slab, brick parapet and terrace railing
  balcon(2.87, XC, HD - 0.3, HD + 0.2, FD, ZD + 0.1, DARK, 'liso');
  caja(2.87, XC, HD + 0.2, HD + 0.45, FD + 0.05, FD + 0.25, 'ladrillo', BRICK);
  reja(2.87, XM, HD + 0.45, FD, ZD, 0.75, false, false);
  caja(2.87, 3.05, HD, HD + 0.8, FD + 0.1, ZD + 0.6, 'ladrillo', BRICK);
  cuad([2.6, HD, ZD + 0.1], [0.06, HD, ZB], [0.06, HD + 0.9, ZB], [2.6, HD + 0.9, ZD + 0.1], 'ladrillo', BRICK);
  caja(0.06, XM, HD, HD + 0.9, ZB - 0.15, ZB, 'ladrillo', BRICK);
  // terrace pergola and stair head
  const px = [5.3, 8.6], pz = [2.6, 5.4];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    caja(px[i], px[i] + 0.1, HD, HD + 1.75, pz[j], pz[j] + 0.1, 'metal', BLACK);
  }
  caja(5.2, 8.8, HD + 1.72, HD + 1.82, 2.5, 5.6, 'metal', 0x4a5a50);
  for (let k = 0; k < 7; k++) {
    const x = 5.3 + k * 0.55;
    caja(x, x + 0.08, HD + 1.8, HD + 1.9, 2.4, 5.6, 'metal', BLACK);
  }
  caja(5.6, 9.4, HD, HD + 2.1, 7.5, 11, 'ladrillo', BRICK);
  techo(5.6, 9.4, 7.5, 11, HD + 2.11, 'concreto', ROOF);
  ventana('frente', 6.4, 7.4, HD + 0.02, HD + 1.95, 7.5, { vidrio: GLASSD, marco: BLACK });

  // ---------- GREY BLOCK: balcony floors + attic ----------
  const fg = [3.0, 5.55, 8.1, 10.65];
  for (let i = 0; i < 4; i++) {
    const y = fg[i];
    balcon(XS, 15.2, y - 0.35, y + 0.4, FG, ZG, GREY, 'concreto');
    reja(XS, 15.2, y + 0.4, FG, ZG, 0.68, true, true);
    ventana('frente', 12.0, 14.1, y + 0.4, y + 2.12, ZG - 0.01, { vidrio: GLASS, marco: WHITE, nx: 3, grosor: 0.06 });
    ventana('frente', 9.72, 10.5, y + 0.55, y + 2.05, ZS, { vidrio: GLASS, marco: WHITE, ny: 2, grosor: 0.07 });
  }
  aviso('frente', 12.5, 13.3, 8.6, 9.05, FG - 0.02 + 0.04, 'SE ARRIENDA', { fondo: 0xf0eeea, tinta: 0xb02a2a });
  // attic
  balcon(XS, 15.2, 12.85, 13.45, FG, ZG, GREY, 'concreto');
  reja(XS, 15.2, 13.45, FG, ZG, 0.75, true, true);
  ventana('frente', 12.6, 14.9, 13.75, 15.4, ZG - 0.01, { vidrio: GLASS, marco: BLACK, nx: 3, grosor: 0.06 });
  ventana('frente', 11.2, 12.1, 13.45, 15.3, ZG - 0.01, { vidrio: GLASSD, marco: BLACK });
  ventana('frente', 9.7, 10.55, 13.75, 15.25, ZS, { vidrio: GLASS, marco: WHITE, grosor: 0.07 });

  // ---------- GROUND FLOOR ----------
  caja(2.65, XC, 0, 0.3, ZD - 0.08, ZD, 'concreto', 0x5a5852);
  ventana('frente', 3.1, 4.1, 0.75, 2.15, ZD - 0.01, { vidrio: GLASSD, marco: WHITE, nx: 3, ny: 2, grosor: 0.05 });
  ventana('frente', 4.5, 5.4, 0.75, 2.15, ZD - 0.01, { vidrio: GLASSD, marco: WHITE, nx: 3, ny: 2, grosor: 0.05 });
  // dark garage door
  caja(5.75, 7.88, 0, 2.25, ZD - 0.07, ZD, 'metal', 0x292b30);
  for (let k = 1; k < 7; k++) {
    caja(5.78, 7.85, k * 0.32, k * 0.32 + 0.03, ZD - 0.09, ZD - 0.06, 'metal', 0x45484e);
  }
  // service door on the column
  caja(8.2, 9.15, 0, 2.15, FD - 0.03, FD + 0.02, 'metal', 0x24262b);
  // main entrance and sign
  ventana('frente', 9.65, 10.6, 0.02, 2.1, ZS, { vidrio: GLASSD, marco: BLACK, nx: 2, ny: 2 });
  caja(9.5, 10.78, 2.2, 2.92, ZS - 0.1, ZS, 'liso', WHITE);
  aviso('frente', 9.52, 10.76, 2.22, 2.9, ZS - 0.12, 'EDIFICIO PEDRAZA', { fondo: 0xf1f1ec, tinta: 0x1c1c1c });
  // grey block garage / glazed front
  ventana('frente', 11.0, 12.3, 0.02, 2.4, ZG - 0.01, { vidrio: GLASSD, marco: BLACK, nx: 2, ny: 2 });
  caja(12.5, 15.0, 0, 2.45, ZG - 0.07, ZG, 'metal', 0x3b3d40);
  rejilla(12.6, 14.9, 1.1, 2.35, 4, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, ZG - 0.08, 'vidrio', GLASSD);
  }, { margenX: 0.05, margenY: 0.05 });
  caja(15.05, 15.3, 0, 2.65, 1.1, ZG, 'concreto', GREY);

  // ---------- RIGHT PARTY WALL: faint slab lines and patched panels ----------
  const xw = (z) => 15.35 + (z - ZG) * 0.67 / 13 + 0.012;
  function parche(z0, z1, y0, y1, c) {
    cuad([xw(z0), y0, z0], [xw(z1), y0, z1], [xw(z1), y1, z1], [xw(z0), y1, z0], 'concreto', c);
  }
  for (let i = 1; i < 4; i++) parche(ZG + 0.1, 14.9, fg[i] - 0.05, fg[i] + 0.02, 0x6c6c63);
  parche(ZG + 0.1, 14.9, 13.15, 13.22, 0x6c6c63);
  parche(5.2, 9.2, 8.5, 10.2, 0x7d7d72);
  parche(9.6, 13.6, 11.0, 12.7, 0x8d8d82);

  // ---------- BACK FACADE ----------
  for (let i = 0; i < 5; i++) {
    const y = i === 0 ? 0 : fd[i - 1];
    rejilla(0.8, 9.0, y + 0.9, y + 2.2, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: GLASS, marco: WHITE, nx: 2 });
    }, { margenX: 0.6, margenY: 0 });
    const w = i === 0 ? 0 : fg[i - 1];
    rejilla(9.9, 15.7, w + 0.9, w + 2.2, 2, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: GLASS, marco: WHITE, nx: 2 });
    }, { margenX: 0.6, margenY: 0 });
  }
  ventana('fondo', 11.2, 14.6, 13.9, 15.2, ZB, { vidrio: GLASS, marco: WHITE, nx: 4 });
}
