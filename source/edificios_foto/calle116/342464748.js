export const medidas = { ancho: 17.0, fondo: 20.9, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17, D = 20.9, B = 6.2;
  const BLANCO = 0xdfe0dc, AZUL = 0x233c7c, GRIS = 0xa9aaa6, CUB = 0xc3c7c9;
  const OSC = 0x25292b, VID = 0x2c3a42, VERDE = 0x1f3a30, LAD = 0x7a4a38, MET = 0x8d9396;
  // asymmetric curved roof profile
  const h = x => x < 6 ? 8.6 - 0.8 * Math.pow((6 - x) / 6, 2)
                       : 8.6 - 2.3 * Math.pow((x - 6) / 11, 2);

  // ---------- main volumes ----------
  caja(0, W, 0, B, 1.2, D, 'concreto', GRIS);
  caja(0, 9.2, 3.5, B, 0, 1.2, 'liso', AZUL);
  caja(9.2, W, 3.4, B, 0, 1.2, 'liso', BLANCO);
  // ground floor piers
  caja(0, 0.5, 0, 3.5, 0, 1.2, 'liso', BLANCO);
  caja(8.9, 9.4, 0, 3.5, 0, 1.2, 'liso', BLANCO);
  caja(13.9, 15.9, 0, 3.4, 0, 1.2, 'liso', 0x4a6c8c);
  caja(15.9, W, 0, B, -0.15, 1.2, 'ladrillo', LAD);

  // ---------- curved roof, gables and fascia ----------
  const N = 24, zf = -0.6, f = 0.45;
  for (let i = 0; i < N; i++) {
    const a = W * i / N, b = W * (i + 1) / N, ha = h(a), hb = h(b);
    const col = (a + b) / 2 < 9.2 ? AZUL : BLANCO;
    cuad([a, B, 0], [b, B, 0], [b, hb, 0], [a, ha, 0], 'liso', col);
    cuad([a, B, D], [b, B, D], [b, hb, D], [a, ha, D], 'concreto', GRIS);
    cuad([a, ha, zf], [b, hb, zf], [b, hb, D], [a, ha, D], 'metal', CUB);
    cuad([a, ha - f, zf], [b, hb - f, zf], [b, hb, zf], [a, ha, zf], 'liso', 0xd3d6d6);
    cuad([a, ha - f, zf], [b, hb - f, zf], [b, hb - f, 0], [a, ha - f, 0], 'liso', 0xb4b8b9);
  }
  pano('izq', 0, D, B, h(0), 0, 'concreto', GRIS);
  pano('der', 0, D, B, h(W), W, 'concreto', GRIS);
  pano('izq', zf, 0, h(0) - f, h(0), 0, 'liso', 0xd3d6d6);
  pano('der', zf, 0, h(W) - f, h(W), W, 'liso', 0xd3d6d6);

  // ---------- left glazed strip with white frame ----------
  caja(0.5, 0.75, 3.5, 7.2, -0.15, 0, 'liso', BLANCO);
  caja(2.05, 2.3, 3.5, 7.2, -0.15, 0, 'liso', BLANCO);
  ventana('frente', 0.75, 2.05, 3.6, 7.1, 0, {vidrio: 0x54718a, marco: 0xc9cdce, nx: 1, ny: 4});

  // blue cladding joints
  for (const x of [4.0, 5.7, 7.4]) caja(x - 0.02, x + 0.02, 6.25, 7.9, -0.03, 0, 'liso', 0x1a2d60);
  // white panel joints
  for (const y of [4.1, 5.0, 5.9]) caja(9.2, 15.9, y - 0.015, y + 0.015, -0.02, 0, 'liso', 0xb9bbb8);
  for (const x of [10.9, 12.6, 14.3]) caja(x - 0.015, x + 0.015, 3.4, 6.2, -0.02, 0, 'liso', 0xb9bbb8);
  caja(9.1, 9.3, 3.5, 7.7, -0.1, 0, 'liso', BLANCO);

  // ---------- signs ----------
  caja(2.5, 8.9, 4.45, 6.1, -0.18, 0, 'liso', OSC);
  aviso('frente', 2.6, 8.8, 4.55, 6.0, -0.2, 'LA SINFOROSA', {fondo: 0x2b3134, tinta: 0xf2f2ee});
  caja(9.8, 14.7, 4.6, 6.1, -0.14, 0, 'liso', 0xeeeeea);
  aviso('frente', 9.9, 14.6, 4.7, 6.0, -0.16, 'Zanelli', {fondo: 0xeeeeea, tinta: 0x22262a});

  // ---------- restaurant awning ----------
  const ya = 4.35, yb = 3.55, za = -1.35;
  inclinado(2.4, 9.0, yb, za, ya, 0, 'liso', VERDE);
  pano('frente', 2.4, 9.0, 3.2, yb, za, 'liso', 0x18302a);
  aviso('frente', 4.2, 7.2, 3.23, 3.52, za - 0.02, 'LA SINFOROSA', {fondo: 0x18302a, tinta: 0xe6e6dc});
  for (const x of [2.4, 9.0]) {
    cuad([x, 3.2, za], [x, yb, za], [x, ya, 0], [x, 3.5, 0], 'liso', VERDE);
  }
  for (const x of [2.45, 5.7, 8.9]) caja(x - 0.04, x + 0.04, 0, 3.58, za + 0.02, za + 0.1, 'metal', OSC);

  // ---------- restaurant front, recessed ----------
  pano('frente', 0.5, 8.9, 0, 3.5, 1.18, 'liso', OSC);
  rejilla(0.6, 5.4, 0.55, 3.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.17, {vidrio: VID, marco: 0x1c2021, nx: 2, ny: 2});
  }, {margenX: 0.08, margenY: 0.02});
  ventana('frente', 5.6, 7.2, 0.05, 3.0, 1.17, {vidrio: 0x33424a, marco: 0x1c2021, nx: 2});
  ventana('frente', 7.4, 8.8, 0.55, 3.2, 1.17, {vidrio: VID, marco: 0x1c2021, nx: 2, ny: 2});
  // low terrace planter and railing
  caja(0.5, 5.4, 0, 0.55, 0.05, 0.35, 'liso', 0x3a4238);
  baranda('frente', 0.5, 5.4, 0.55, 0.15, {alto: 0.5, color: OSC, cada: 0.3});

  // ---------- Zanelli shopfront ----------
  caja(9.4, 13.9, 0, 0.35, 0.25, 1.2, 'concreto', 0x6d6e6c);
  pano('frente', 9.4, 13.9, 0.35, 3.4, 1.18, 'liso', OSC);
  ventana('frente', 9.45, 11.9, 0.35, 3.35, 0.4, {vidrio: VID, marco: 0x3a4043, nx: 2, ny: 2});
  caja(11.9, 12.05, 0, 3.4, 0.3, 1.2, 'metal', 0x3a4043);
  ventana('frente', 12.1, 13.8, 0.35, 3.35, 0.4, {vidrio: 0x34454e, marco: 0x3a4043, nx: 2, ny: 1});
  caja(9.4, 13.9, 3.2, 3.4, 0.3, 1.2, 'liso', 0x3a4043);

  // ---------- yellow and blue mural beside the brick pillar ----------
  pano('frente', 13.9, 15.9, 2.5, 4.5, -0.03, 'liso', 0xc9a45a);
  cuad([13.9, 1.2, -0.03], [15.9, 0.6, -0.03], [15.9, 2.5, -0.03], [13.9, 2.5, -0.03], 'liso', 0x6d93b3);
  caja(14.4, 15.7, 2.45, 2.95, -0.16, 0, 'liso', 0xe9e6da);
  aviso('frente', 14.45, 15.65, 2.5, 2.9, -0.18, 'KARCHER', {fondo: 0xf0ede0, tinta: 0x24241f});
  // floodlight and downpipe
  caja(16.2, 16.6, 4.0, 4.2, -0.5, -0.15, 'metal', 0xd8d8d4);
  caja(16.85, 16.97, 0, 6.0, -0.27, -0.15, 'metal', MET);

  // ---------- roof: seams, skylights, vents ----------
  for (let i = 1; i < 12; i++) {
    const z = D * i / 12;
    for (let k = 0; k < 8; k++) {
      const a = W * k / 8, b = W * (k + 1) / 8;
      const e = 0.012;
      if (h(a) + e < 8.59 && h(b) + e < 8.59)
        cuad([a, h(a) + e, z], [b, h(b) + e, z], [b, h(b) + e, z + 0.08], [a, h(a) + e, z + 0.08], 'metal', 0x9da2a5);
    }
  }
  for (const z of [4.5, 9.7, 14.9]) {
    const a = W * 15 / N, b = W * 17 / N;
    cuad([a, h(a) + 0.03, z], [b, h(b) + 0.03, z], [b, h(b) + 0.03, z + 2.2], [a, h(a) + 0.03, z + 2.2], 'vidrio', 0x8fa5b0);
  }
  caja(14.0, 15.0, 6.6, 7.95, 16.5, 17.6, 'metal', MET);
  caja(14.6, 15.0, 6.6, 7.8, 7.2, 7.6, 'metal', MET);

  // ---------- back facade ----------
  rejilla(1.2, 15.8, 3.9, 5.5, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: 0x46565f, marco: 0x8b8f90, grosor: 0.08, saliente: 0.07, nx: 2});
    pano('fondo', a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, D, 'vidrio', 0x46565f);
  }, {margenX: 0.6, margenY: 0.1});
  pano('fondo', 2.0, 3.1, 0, 2.2, D, 'metal', 0x5d6366);
  pano('fondo', 10.5, 13.5, 0, 2.8, D, 'metal', 0x7c8284);
}
