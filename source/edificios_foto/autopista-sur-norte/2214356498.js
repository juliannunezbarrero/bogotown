export const medidas = { ancho: 13.6, fondo: 35.5, alto: 8.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.6, D = 35.5;
  const NEGRO = 0x222326, NEGRO2 = 0x2c2d31, JUNTA = 0x141517, BLANCO = 0xd6d5d0;
  const MURO = 0xb4b2ab, VID = 0x1d2529, MARCO = 0x17181a, AMAR = 0xe0a320;
  const G = 0.35; // plane of the shopfront glass

  // ---------- main volumes ----------
  caja(0.05, W - 0.05, 0, 7.2, 1.3, D - 0.05, 'concreto', MURO);
  // front strip behind the shopfront (entrance left recessed)
  caja(1.75, W, 0, 5.15, G, 1.3, 'liso', NEGRO);
  caja(0, 1.75, 2.55, 5.15, G, 1.3, 'liso', NEGRO);
  caja(0, 0.15, 0, 2.55, G, 1.3, 'liso', NEGRO);
  // dark mesh-clad fascia
  caja(0, W, 5.15, 7.62, 0, 1.3, 'metal', NEGRO);
  // set-back top strip and its light flashing
  caja(0, W, 7.62, 7.86, 0.3, 1.3, 'metal', NEGRO2);
  caja(0, W, 7.86, 7.92, 0.26, 1.3, 'metal', 0x6d716f);
  caja(0, W, 7.6, 7.65, -0.04, 0.3, 'metal', 0x4a4c4f);

  // ---------- fascia texture and joints ----------
  for (let i = 0; i < 20; i++) {
    const y = 5.24 + i * 0.12;
    pano('frente', 0, W, y, y + 0.045, -0.012, 'metal', NEGRO2);
  }
  for (const x of [2.0, 4.46, 7.0, 9.6, 12.2]) {
    caja(x - 0.025, x + 0.025, 5.15, 7.6, -0.025, 0.02, 'metal', JUNTA);
  }
  caja(0, W, 6.35, 6.39, -0.025, 0.02, 'metal', JUNTA);
  caja(0, W, 5.1, 5.18, -0.03, G, 'metal', JUNTA);

  // small posts along the roof edge
  for (let i = 0; i < 7; i++) {
    const x = 0.5 + i * 2.08;
    caja(x - 0.025, x + 0.025, 7.9, 8.22, 0.45, 0.5, 'metal', 0x5c5e60);
  }

  // ---------- columns ----------
  caja(4.0, 4.42, 0, 5.15, 0.12, G + 0.05, 'liso', BLANCO);
  caja(12.92, 13.17, 0, 5.15, 0.12, G + 0.05, 'liso', BLANCO);
  caja(13.17, W, 0, 5.15, 0.02, G + 0.05, 'liso', 0x2b2e35);
  // masonry joints on the white column
  for (let i = 1; i < 13; i++) {
    pano('frente', 4.0, 4.42, i * 0.39, i * 0.39 + 0.012, 0.112, 'liso', 0xaeada8);
  }

  // ---------- shopfront ----------
  const op = { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05 };
  // glazing over the entrance
  ventana('frente', 0.05, 1.75, 2.62, 5.08, G, op);
  // left bay
  const izqs = [[1.75, 2.5], [2.5, 4.0]];
  for (const [a, b] of izqs) {
    ventana('frente', a, b, 0.14, 2.52, G, op);
    ventana('frente', a, b, 2.58, 5.08, G, op);
  }
  // right bay
  const ders = [[4.42, 7.5], [7.5, 10.7], [10.7, 12.92]];
  for (const [a, b] of ders) {
    ventana('frente', a, b, 0.14, 2.52, G, op);
    ventana('frente', a, b, 2.58, 5.08, G, op);
  }
  // transom
  caja(0, 4.0, 2.5, 2.6, G - 0.09, G + 0.02, 'metal', MARCO);
  caja(4.42, 12.92, 2.5, 2.6, G - 0.09, G + 0.02, 'metal', MARCO);
  // pale sill
  caja(1.75, 13.17, 0, 0.14, 0.08, G + 0.02, 'concreto', 0xb9b6ad);
  caja(0, 1.75, 0, 0.05, 0.08, 1.3, 'concreto', 0xa9a69e);

  // recessed glass entrance
  ventana('frente', 0.15, 0.95, 0.05, 2.5, 1.3, op);
  ventana('frente', 0.95, 1.75, 0.05, 2.5, 1.3, op);
  caja(0.84, 0.87, 0.85, 1.55, 1.18, 1.3, 'metal', 0xa8abad);
  caja(1.03, 1.06, 0.85, 1.55, 1.18, 1.3, 'metal', 0xa8abad);
  // portal frame
  caja(1.68, 1.78, 0, 2.55, 0.2, G + 0.03, 'metal', MARCO);
  caja(0, 0.12, 0, 2.55, 0.2, G + 0.03, 'metal', MARCO);

  // stickers on the glass
  pano('frente', 4.68, 5.2, 2.0, 2.4, G - 0.03, 'liso', 0xc3cc3a);
  pano('frente', 5.62, 5.84, 1.0, 1.95, G - 0.03, 'liso', 0xc9ccca);
  pano('frente', 12.2, 12.8, 0.2, 2.45, G - 0.03, 'liso', 0x8d9a2c);

  // ---------- yellow brand panel ----------
  caja(0.06, 1.95, 2.5, 6.95, -0.28, 0, 'liso', AMAR);
  pano('frente', 0.99, 1.01, 2.5, 6.95, -0.286, 'liso', 0xc98f1a);

  // ---------- Autogalias sign ----------
  caja(9.98, 10.05, 6.17, 6.86, -0.09, 0, 'metal', 0xe6ebe8);
  aviso('frente', 10.2, 12.85, 6.22, 6.8, -0.035, 'Autogalias', { fondo: NEGRO, tinta: 0xe9eeeb });

  // ---------- pennant bunting ----------
  const banderines = (a0, a1, y, z, zs0, zs1, fase) => {
    caja(a0, a1, y - 0.012, y + 0.012, zs0, zs1, 'liso', 0x55504f);
    const n = Math.floor((a1 - a0) / 0.3);
    const paso = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const x = a0 + (i + 0.5) * paso;
      const c = (i + fase) % 2 === 0 ? 0xd9d765 : 0x51434a;
      cuad([x - 0.125, y, z], [x + 0.125, y, z], [x + 0.008, y - 0.32, z], [x - 0.008, y - 0.32, z], 'liso', c);
    }
  };
  banderines(1.97, W, 5.22, -0.05, -0.055, 0.01, 0);
  banderines(0, W, 4.86, 0.06, 0.055, 0.13, 1);
  banderines(0, 4.42, 4.52, 0.08, 0.075, 0.13, 0);

  // ---------- side party walls ----------
  for (let i = 0; i < 8; i++) {
    const z = 1.3 + i * 4.8;
    const z1 = Math.min(z + 0.35, D);
    caja(0, 0.06, 0, 7.2, z, z1, 'concreto', 0xa19f98);
    caja(W - 0.06, W, 0, 7.2, z, z1, 'concreto', 0xa19f98);
  }
  // side and rear parapets
  caja(0, 0.2, 7.2, 7.5, 1.3, D, 'concreto', 0xa8a69f);
  caja(W - 0.2, W, 7.2, 7.5, 1.3, D, 'concreto', 0xa8a69f);
  caja(0, W, 7.2, 7.65, D - 0.2, D, 'concreto', 0xa8a69f);

  // ---------- low-pitch metal roof ----------
  const xm = W / 2, zr0 = 1.3, zr1 = D - 0.2;
  cuad([0.2, 7.21, zr0], [xm, 7.6, zr0], [xm, 7.6, zr1], [0.2, 7.21, zr1], 'metal', 0x8f9496);
  cuad([xm, 7.6, zr0], [W - 0.2, 7.21, zr0], [W - 0.2, 7.21, zr1], [xm, 7.6, zr1], 'metal', 0x8f9496);
  caja(xm - 0.15, xm + 0.15, 7.55, 7.64, zr0, zr1, 'metal', 0x7b8082);
  const yt = (x) => 7.21 + 0.39 * (1 - Math.abs(x - xm) / (xm - 0.2));
  // translucent roof sheets
  for (let i = 0; i < 5; i++) {
    const z = 5 + i * 6;
    for (const [a, b] of [[1.6, 5.4], [8.2, 12.0]]) {
      cuad([a, yt(a) + 0.02, z], [b, yt(b) + 0.02, z], [b, yt(b) + 0.02, z + 0.9], [a, yt(a) + 0.02, z + 0.9], 'liso', 0xc9d2d2);
    }
  }
  // rooftop equipment
  caja(9.0, 10.4, 7.2, 8.05, 26.4, 27.6, 'metal', 0xa9adae);
  caja(3.2, 4.4, 7.2, 8.0, 26.4, 27.4, 'metal', 0xa9adae);

  // ---------- rear facade ----------
  const zb = D - 0.05;
  const opb = { vidrio: 0x36424a, marco: 0x4a4d50, nx: 3 };
  rejilla(0.8, 12.8, 4.6, 5.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, zb, opb);
  }, { margenX: 0.35, margenY: 0.05 });
  pano('fondo', 1.2, 4.8, 0, 3.4, zb + 0.02, 'metal', 0x6a6e71);
  for (let i = 1; i < 11; i++) {
    pano('fondo', 1.2, 4.8, i * 0.31, i * 0.31 + 0.03, zb + 0.03, 'metal', 0x54585b);
  }
  pano('fondo', 10.6, 11.6, 0, 2.2, zb + 0.02, 'metal', 0x4a4d50);
}
