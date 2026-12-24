export const medidas = { ancho: 17.2, fondo: 27.1, alto: 23.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xa9745a, B2 = 0x8d5743, B3 = 0x9b664e;
  const MARCO = 0x2e2723, VISION = 0x66797a, OSCURO = 0x3d342d, CLARO = 0x8b99a1;
  const SOF = 0xcdc8be, ROOF = 0x77736c, AZUL = 0x17459c;
  const Y0 = 4.2, S = 5.4, P = 1.4;

  // ---------- Plinth and entrance steps ----------
  caja(5.3, 17, 0, 1, 2.3, 13.6, 'ladrillo', B2);
  caja(5.3, 12.8, 0, 1, 1.5, 2.3, 'ladrillo', B2);
  caja(8.4, 12.8, 0, 1, 0.15, 1.5, 'ladrillo', B2);
  for (let i = 0; i < 5; i++) {
    caja(8.4, 12.8, 0, (i + 1) / 6, -1.35 + i * 0.3, 0.15, 'ladrillo', i % 2 ? B2 : B3);
  }

  // ---------- Recessed ground floor ----------
  caja(5.3, 8.4, 1, Y0, 2.1, 13.6, 'ladrillo', B);
  caja(8.4, 12.8, 1, Y0, 2.9, 13.6, 'ladrillo', B);
  caja(12.8, 17, 1, Y0, 5.2, 13.6, 'ladrillo', B);
  // columns
  caja(5.3, 5.75, 1, Y0, 1.5, 2.1, 'ladrillo', B);
  caja(7.98, 8.4, 1, Y0, 1.5, 2.1, 'ladrillo', B);
  caja(8.4, 8.6, 1, Y0, 1.6, 2.9, 'ladrillo', B);
  caja(12.45, 12.95, 1, Y0, 2.3, 5.2, 'ladrillo', B);
  caja(16.35, 17, 1, Y0, 2.3, 3.2, 'ladrillo', B);
  // soffits
  const sofito = (x0, x1, z0, z1, c) =>
    cuad([x0, Y0 - 0.01, z0], [x1, Y0 - 0.01, z0], [x1, Y0 - 0.01, z1], [x0, Y0 - 0.01, z1], 'liso', c);
  sofito(5.3, 8.4, 1.5, 2.1, SOF);
  sofito(8.4, 12.8, 0.15, 2.9, SOF);
  sofito(12.8, 17, 2.3, 5.2, SOF);

  // ---------- Upper volumes ----------
  caja(5.3, 17, Y0, 21.3, 2.55, 13.6, 'ladrillo', B);
  caja(5.3, 8.4, Y0, 21.3, 1.75, 2.55, 'ladrillo', B);
  caja(8.4, 12.8, Y0, 22.9, 0.4, 6, 'ladrillo', B);

  // Brick skin with recessed vertical glass strip
  const cuerpo = (x0, x1, w0, w1, zf, n, top) => {
    const zg = zf + 0.25, yt = S + n * P;
    caja(x0, x1, Y0, S, zf, zg, 'ladrillo', B);
    caja(x0, w0, S, top, zf, zg, 'ladrillo', B);
    caja(w1, x1, S, top, zf, zg, 'ladrillo', B);
    caja(w0, w1, yt, top, zf, zg, 'ladrillo', B);
    // raised brick ribs beside the glass, and coping
    caja(w0 - 0.2, w0, S, top, zf - 0.08, zg, 'ladrillo', B3);
    caja(w1, w1 + 0.2, S, top, zf - 0.08, zg, 'ladrillo', B3);
    caja(x0, x1, top - 0.14, top, zf - 0.05, zg, 'ladrillo', B2);
    // projecting sill
    caja(w0 - 0.35, w1 + 0.35, S - 0.24, S, zf - 0.22, zg, 'ladrillo', B2);
    // soldier course at the bottom edge
    caja(x0, x1, Y0, Y0 + 0.2, zf - 0.02, zg, 'ladrillo', B3);
    const l = 0.27;
    for (let j = 0; j < n; j++) {
      const a = S + j * P, b = a + P;
      const v = j % 2 ? (j > 5 ? 0x5d5d61 : OSCURO) : (j > 5 ? CLARO : VISION);
      const o = { vidrio: v, marco: MARCO, grosor: 0.045, saliente: 0.06 };
      ventana('frente', w0, w0 + l, a, b, zg, o);
      ventana('frente', w0 + l, w1 - l, a, b, zg, o);
      ventana('frente', w1 - l, w1, a, b, zg, o);
    }
  };
  cuerpo(5.3, 8.4, 5.92, 7.78, 1.5, 11, 22);
  cuerpo(8.4, 12.8, 9.1, 12.1, 0.15, 12, 23.4);
  cuerpo(12.8, 17, 13.65, 16.0, 2.3, 11, 22);

  // ---------- AUROS shop (left) ----------
  ventana('frente', 5.75, 7.98, 1.05, 3.5, 2.1, { vidrio: 0x33434c, marco: 0x24282c, nx: 3, ny: 1 });
  caja(5.3, 8.4, 3.5, 4.17, 1.4, 2.1, 'liso', AZUL);
  aviso('frente', 6.25, 8.25, 3.55, 4.12, 1.38, 'AUROS', { fondo: AZUL, tinta: 0xffffff });
  const lx = 5.98, ly = 3.835, lz = 1.38, r = 0.22, q = 0.16;
  cuad([lx - q, ly - q, lz], [lx + q, ly - q, lz], [lx + q, ly + q, lz], [lx - q, ly + q, lz], 'liso', 0xffffff);
  cuad([lx, ly - r, lz], [lx + r, ly, lz], [lx, ly + r, lz], [lx - r, ly, lz], 'liso', 0xffffff);
  cuad([lx, ly - 0.09, lz - 0.01], [lx + 0.09, ly, lz - 0.01], [lx, ly + 0.09, lz - 0.01], [lx - 0.09, ly, lz - 0.01], 'liso', AZUL);
  // coloured poster in the shop window
  caja(7.18, 7.88, 1.15, 3.4, 2.02, 2.1, 'liso', 0x24508f);
  aviso('frente', 7.22, 7.84, 3.08, 3.32, 2.005, 'AUROS', { fondo: 0x24508f, tinta: 0xffffff });
  const franjas = [0x2f6fb5, 0xb0457f, 0xc9793a, 0x6d4a94, 0x3f9a6b];
  for (let i = 0; i < 5; i++) {
    pano('frente', 7.18, 7.88, 1.85 + i * 0.23, 2.05 + i * 0.23, 2.005, 'liso', franjas[i]);
  }
  pano('frente', 7.38, 7.68, 1.4, 1.7, 2.005, 'liso', 0xe8e8e8);

  // ---------- Central entrance: trece grados ----------
  caja(8.6, 12.45, 3.5, 4.18, 2.72, 2.9, 'liso', 0x4a2e20);
  ventana('frente', 8.6, 9.6, 1.02, 3.5, 2.9, { vidrio: 0x35454e, marco: 0x24282c, nx: 2 });
  caja(9.6, 9.72, 1, 3.5, 2.75, 2.9, 'metal', 0x2a211c);
  ventana('frente', 9.72, 11.3, 1.02, 3.5, 2.9, { vidrio: 0x3a2b22, marco: 0x1f1815, nx: 2 });
  ventana('frente', 11.3, 12.45, 1.02, 3.5, 2.9, { vidrio: 0x4d3522, marco: 0x1f1815, nx: 2 });
  caja(10.42, 10.46, 1.7, 2.6, 2.78, 2.9, 'metal', 0xb9b4aa);
  caja(10.56, 10.6, 1.7, 2.6, 2.78, 2.9, 'metal', 0xb9b4aa);
  aviso('frente', 9.9, 12.2, 3.6, 4.05, 2.7, 'trece grados', { fondo: 0x4a2e20, tinta: 0xf4ead8 });

  // ---------- Right portico: wine shop ----------
  caja(12.95, 16.4, 1, 1.45, 5.0, 5.2, 'ladrillo', B2);
  ventana('frente', 13.0, 16.4, 1.45, 3.6, 5.2, { vidrio: 0x6b4a26, marco: 0x1f1815, nx: 4 });
  caja(12.95, 17, 3.6, 4.18, 5.05, 5.2, 'liso', 0x2a1d17);
  aviso('frente', 13.4, 15.6, 3.68, 4.06, 5.03, 'vino de casa', { fondo: 0x2a1d17, tinta: 0xffe9bd });
  // building name on the brick lintel
  aviso('frente', 15.05, 16.25, 4.86, 5.13, 2.28, 'Edificio', { fondo: B, tinta: 0x2a211d });
  aviso('frente', 14.75, 16.55, 4.42, 4.84, 2.28, '86-32', { fondo: B, tinta: 0x1f1a18 });

  // ---------- Rear volumes, around the light well ----------
  caja(0.15, 13.7, 0, 19.3, 13, 17.45, 'ladrillo', B);
  caja(0.15, 17, 0, 19.3, 17.45, 27, 'ladrillo', B);
  const wo = { vidrio: VISION, marco: MARCO, grosor: 0.06, saliente: 0.05 };
  rejilla(0.8, 16.4, 4.4, 18.6, 5, 5, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 27, { vidrio: VISION, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 3 });
    caja(a0 - 0.1, a1 + 0.1, y0 - 0.15, y0, 26.9, 27.07, 'ladrillo', B2);
  }, { margenX: 0.45, margenY: 0.6 });
  ventana('fondo', 2, 5, 0.9, 3, 27, wo);
  ventana('fondo', 11, 14, 0.9, 3, 27, wo);
  pano('fondo', 7.6, 8.8, 0, 2.4, 27.03, 'metal', 0x4a4541);
  for (let i = 0; i < 5; i++) {
    const y = 5.4 + i * 2.8;
    // front of the rear wing, light well, and rear end of the side walls
    ventana('frente', 1.2, 4.2, y, y + 1.4, 13, wo);
    ventana('der', 14.4, 16.6, y, y + 1.4, 13.7, wo);
    ventana('der', 10.6, 12.2, y, y + 1.4, 17, wo);
    ventana('izq', 9.2, 10.8, y, y + 1.4, 5.3, wo);
    ventana('der', 20.5, 23.5, y, y + 1.4, 17, wo);
  }

  // ---------- Roofs and parapets ----------
  techo(5.3, 17, 2.55, 13.6, 21.32, 'concreto', ROOF);
  techo(5.3, 8.4, 1.75, 2.55, 21.32, 'concreto', ROOF);
  caja(5.3, 5.52, 21.3, 22, 1.75, 13.6, 'ladrillo', B);
  caja(16.78, 17, 21.3, 22, 2.55, 13.6, 'ladrillo', B);
  caja(5.52, 16.78, 21.3, 22, 13.38, 13.6, 'ladrillo', B);
  // taller central crown
  techo(8.4, 12.8, 0.4, 6, 22.92, 'concreto', ROOF);
  caja(8.4, 8.62, 22.9, 23.4, 0.4, 6, 'ladrillo', B);
  caja(12.58, 12.8, 22.9, 23.4, 0.4, 6, 'ladrillo', B);
  caja(8.62, 12.58, 22.9, 23.4, 5.78, 6, 'ladrillo', B);
  // stair and lift housing
  caja(8.9, 12.3, 21.3, 23.3, 8, 11.6, 'ladrillo', B3);
  techo(8.9, 12.3, 8, 11.6, 23.32, 'concreto', ROOF);
  pano('frente', 9.4, 10.3, 21.35, 23.1, 7.98, 'metal', 0x55504a);
  // rear roofs
  techo(0.15, 13.7, 13.6, 17.45, 19.32, 'concreto', ROOF);
  techo(0.15, 5.3, 13, 13.6, 19.32, 'concreto', ROOF);
  techo(0.15, 17, 17.45, 27, 19.32, 'concreto', ROOF);
  caja(0.15, 0.37, 19.3, 19.9, 13, 27, 'ladrillo', B);
  caja(0.37, 5.3, 19.3, 19.9, 13, 13.22, 'ladrillo', B);
  caja(13.48, 13.7, 19.3, 19.9, 13.6, 17.45, 'ladrillo', B);
  caja(13.48, 17, 19.3, 19.9, 17.45, 17.67, 'ladrillo', B);
  caja(16.78, 17, 19.3, 19.9, 17.67, 27, 'ladrillo', B);
  caja(0.37, 16.78, 19.3, 19.9, 26.78, 27, 'ladrillo', B);
  caja(3, 5, 19.3, 20.5, 20, 22, 'metal', 0x9a9a96);
  caja(10, 11.6, 19.3, 20.3, 21, 22.6, 'metal', 0x9a9a96);
}
