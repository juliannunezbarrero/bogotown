export const medidas = { ancho: 12, fondo: 19.8, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8623f, LAD2 = 0x9a5838, OCRE = 0xb08a35, CREMA = 0xcfc6b2;
  const GRIS = 0x4b5056, MARCO = 0x3b302a, MADERA = 0x4a3528, NEGRO = 0x17161a;
  const VID = 0x2b3036, CONC = 0x8f8b84, TEJA = 0x4a4543;
  const PB = 2.6, P = 2.7;

  // ---------- main massing (upper floors) ----------
  caja(0.2, 11.8, PB, 13.9, 3.6, 19.6, 'concreto', CONC);
  // stepped street front: [x0, x1, front z, top]
  const cuerpos = [
    [0, 1.95, 2.85, 14.5],
    [1.95, 4.85, 2.45, 14.5],
    [4.85, 8.45, 1.9, 14.6],
    [8.45, 12, 1.05, 14.85]
  ];
  for (const [x0, x1, z, h] of cuerpos) {
    caja(x0, x1, PB, h, z, 3.85, 'ladrillo', LAD);
    caja(x0, x1, h, h + 0.1, z - 0.04, 3.9, 'concreto', 0x6b4a3a);
    cuad([x0, PB, z], [x1, PB, z], [x1, PB, 8], [x0, PB, 8], 'liso', 0xa39a89);
  }
  // side and rear walls, rising as parapets
  caja(0, 0.2, PB, 14.3, 3.85, 5.2, 'ladrillo', LAD);
  caja(0, 0.2, PB, 14.3, 5.2, 19.8, 'liso', GRIS);
  caja(11.8, 12, PB, 14.3, 3.85, 19.8, 'ladrillo', LAD2);
  caja(0.2, 11.8, PB, 14.3, 19.6, 19.8, 'ladrillo', LAD2);
  caja(0, 0.24, 14.3, 14.38, 3.9, 19.8, 'concreto', TEJA);
  caja(11.76, 12, 14.3, 14.38, 3.9, 19.8, 'concreto', TEJA);
  caja(0.24, 11.76, 14.3, 14.38, 19.56, 19.8, 'concreto', TEJA);

  // ---------- ochre panels ----------
  const zB = 2.45, zC = 1.9, zD = 1.05;
  for (let i = 0; i < 4; i++) {
    const b = PB + i * P;
    caja(2.0, 4.8, b, b + 0.95, zB - 0.03, zB + 0.05, 'liso', OCRE);
    caja(2.0, 4.8, b + 0.9, b + 0.96, zB - 0.07, zB, 'liso', 0x8d6d2c);
  }
  caja(5.5, 7.25, PB, PB + 2 * P + 1.9, zC - 0.03, zC + 0.05, 'liso', OCRE);
  caja(7.25, 8.45, PB, PB + 2 * P + 2.8, zC - 0.03, zC + 0.05, 'liso', OCRE);

  // ---------- front windows ----------
  const izqV = [0x4a4d4c, 0x23222a, 0x4b4a48, 0x3a4046];
  const derV = [0x484b4a, 0x25232b, 0x67625d, 0x85807a];
  const latV = [0x7f8280, 0x2c2d31, 0x8a8077, 0x35343a];
  const altV = [0x5a5d5e, 0x6a655f, 0x8f8a82, 0x77706a];
  for (let i = 0; i < 4; i++) {
    const b = PB + i * P;
    // large two-pane window on the left
    ventana('frente', 2.02, 3.36, b + 0.97, b + 2.7, zB, { vidrio: izqV[i], marco: MARCO, grosor: 0.06 });
    ventana('frente', 3.36, 4.78, b + 0.97, b + 2.7, zB, { vidrio: derV[i], marco: MARCO, grosor: 0.06 });
    // two small bathroom windows
    const s = zC - 0.03;
    ventana('frente', 5.2, 5.78, b + 2.0, b + 2.58, s, { vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2 });
    ventana('frente', 6.28, 6.86, b + 2.0, b + 2.58, s, { vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2 });
    // tall narrow window
    ventana('frente', 7.4, 8.12, b + 1.15, b + 2.74, s, { vidrio: altV[i], marco: MARCO, grosor: 0.05 });
    // right-hand window
    ventana('frente', 9.4, 11.05, b + 1.17, b + 2.72, zD, { vidrio: latV[i], marco: MARCO, grosor: 0.06, nx: 2 });
    caja(9.35, 11.1, b + 1.1, b + 1.17, zD - 0.06, zD + 0.02, 'ladrillo', LAD2);
  }
  // horizontal blinds on the first upper floor
  for (let k = 1; k < 9; k++) {
    const y = PB + 0.97 + k * 0.19;
    pano('frente', 2.1, 3.3, y, y + 0.05, zB - 0.035, 'liso', 0x8b8d89);
    pano('frente', 3.43, 4.7, y, y + 0.05, zB - 0.035, 'liso', 0x8b8d89);
    if (k < 8) pano('frente', 9.48, 10.97, y + 0.2, y + 0.24, zD - 0.035, 'liso', 0x9a9d9a);
  }

  // ---------- ground floor ----------
  caja(0, 12, 0, PB, 8, 19.8, 'concreto', 0x6f6e6c);
  // left garage with timber slats
  caja(0, 4.75, 0, PB, 3.15, 8, 'liso', 0x211a17);
  for (let k = 0; k < 29; k++) {
    const x = 0.04 + k * 0.163;
    caja(x, x + 0.095, 0.06, 2.5, 3.07, 3.16, 'liso', MADERA);
  }
  caja(0, 4.75, 2.42, PB, 3.03, 3.16, 'liso', 0x33251d);
  caja(0, 4.75, 0, 0.1, 3.04, 3.16, 'liso', 0x33251d);
  for (const x of [0, 1.54, 3.1, 4.65]) caja(x, x + 0.1, 0, PB, 3.02, 3.16, 'liso', 0x33251d);

  // cream entrance section
  caja(4.75, 8.45, 0, PB, 2.9, 8, 'liso', CREMA);
  caja(4.75, 5.05, 0, PB, 2.0, 2.9, 'liso', CREMA);
  caja(6.4, 7.0, 0, PB, 2.3, 2.9, 'liso', CREMA);
  caja(8.15, 8.45, 0, PB, 2.0, 2.9, 'liso', CREMA);
  ventana('frente', 5.15, 6.3, 0.95, 2.4, 2.9, { vidrio: 0x3a3632, marco: MARCO, nx: 3 });
  ventana('frente', 7.1, 8.05, 0.1, 2.4, 2.9, { vidrio: 0x2a2d2e, marco: 0x4b4641, nx: 2 });
  caja(7.0, 8.15, 0, 0.1, 2.3, 2.92, 'concreto', 0x9a958c);
  caja(7.54, 7.59, 0.9, 1.5, 2.79, 2.9, 'metal', 0xb0b0ac);
  aviso('frente', 8.18, 8.42, 1.75, 1.95, 1.98, '97', { fondo: 0x2b2b2b, tinta: 0xf0ede4 });
  // brick planter with greenery
  caja(5.05, 6.4, 0, 0.75, 1.85, 2.9, 'ladrillo', 0x9c5140);
  caja(5.3, 6.15, 0, 0.75, 1.68, 1.85, 'ladrillo', 0x9c5140);
  caja(5.0, 6.4, 0.75, 0.83, 1.8, 2.9, 'ladrillo', 0x84402f);
  caja(5.15, 5.75, 0.83, 1.15, 2.05, 2.75, 'liso', 0x45592f);
  caja(5.75, 6.3, 0.83, 1.02, 2.0, 2.7, 'liso', 0x566b38);

  // right garage: deep dark opening
  caja(11.78, 12, 0, PB, 1.1, 8, 'liso', 0x55504a);
  pano('der', 2.95, 8, 0, PB, 8.47, 'liso', 0x2a2726);
  pano('izq', 1.6, 8, 0, PB, 11.76, 'liso', 0x24211f);
  pano('frente', 8.45, 11.78, 0, PB, 7.97, 'liso', NEGRO);
  techo(8.45, 11.78, 1.8, 8, 0.03, 'liso', 0x2c2a29);
  cuad([8.47, 2.57, 1.5], [11.76, 2.57, 1.5], [11.76, 2.57, 7.95], [8.47, 2.57, 7.95], 'liso', 0x1d1b1b);
  caja(8.45, 8.7, 0, 1.05, 1.15, 3.0, 'ladrillo', 0x6d4334);

  // ---------- rear facade ----------
  for (let i = 0; i < 4; i++) {
    const b = PB + i * P;
    ventana('fondo', 1.2, 3.8, b + 0.97, b + 2.5, 19.74, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('fondo', 5.5, 6.3, b + 1.7, b + 2.5, 19.74, { vidrio: VID, marco: MARCO });
    ventana('fondo', 8.2, 10.8, b + 0.97, b + 2.5, 19.74, { vidrio: VID, marco: MARCO, nx: 2 });
    // glass and frame sit just proud of the brick
    pano('fondo', 1.27, 3.73, b + 1.04, b + 2.43, 19.8, 'vidrio', VID);
    pano('fondo', 5.57, 6.23, b + 1.77, b + 2.43, 19.8, 'vidrio', VID);
    pano('fondo', 8.27, 10.73, b + 1.04, b + 2.43, 19.8, 'vidrio', VID);
  }

  // ---------- roof ----------
  techo(0.2, 11.8, 3.85, 19.6, 13.93, 'concreto', 0x77736d);
  // dark sloped roofing behind the left parapet
  inclinado(0.2, 8.4, 14.5, 3.88, 13.95, 6.2, 'liso', TEJA);
  // brick stair / tank tower
  caja(3.9, 6.9, 13.9, 16.5, 5.6, 9.4, 'ladrillo', LAD);
  caja(3.75, 7.05, 16.5, 16.72, 5.45, 9.55, 'concreto', 0x5d3b30);
  ventana('fondo', 4.3, 5.2, 14.0, 16.0, 9.4, { vidrio: 0x33302e, marco: MARCO });
  // small skylight on the right
  caja(9.2, 10.8, 13.9, 14.8, 5.2, 7.2, 'metal', 0x54585a);
  inclinado(9.2, 10.8, 14.8, 5.2, 15.15, 6.2, 'vidrio', 0x3a4448);
  inclinado(9.2, 10.8, 15.15, 6.2, 14.8, 7.2, 'vidrio', 0x3a4448);
  for (const x of [9.2, 10.8])
    cuad([x, 14.8, 5.2], [x, 15.15, 6.2], [x, 14.8, 7.2], [x, 14.8, 6.2], 'metal', 0x54585a);
  // antennas
  const ant = [[3.95, 5.8, 17.7], [4.9, 6.8, 18.3], [6.3, 6.2, 17.8], [6.85, 5.8, 18.2]];
  for (const [x, z, h] of ant) {
    caja(x, x + 0.04, 16.7, h, z, z + 0.04, 'metal', 0x6a6a6a);
    caja(x - 0.18, x + 0.22, h - 0.3, h - 0.26, z, z + 0.04, 'metal', 0x6a6a6a);
  }
}
