export const medidas = { ancho: 12, fondo: 21.2, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7e6, AZUL = 0x1f3f9e, AZULOSC = 0x1b3278, GRIS = 0xa9acaf;
  const CORTINA = 0x979da3, LINEA = 0x6f757c, MARCO = 0x3a4048, VIDRIO = 0x35506b;
  const LOGO = 0x1c3a86, CULATA = 0xc9c8c3;

  // box with a visible underside, for projecting volumes
  const vuelo = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };

  // ---------- main volume ----------
  caja(0, 12, 0, 5.9, 0.2, 21.1, 'concreto', CULATA);

  // front skin: the ground floor openings stay recessed
  vuelo(0, 12, 2.6, 5.9, 0, 0.2, 'liso', BLANCO);
  caja(1.9, 2.4, 0, 2.6, 0, 0.2, 'liso', BLANCO);
  caja(6.35, 6.7, 0, 2.6, 0, 0.2, 'liso', BLANCO);
  caja(9.1, 9.45, 0, 2.6, 0, 0.2, 'liso', BLANCO);

  // ---------- roll-up shutters ----------
  const cortina = (a0, a1) => {
    pano('frente', a0, a1, 0, 2.6, 0.18, 'metal', CORTINA);
    for (let y = 0.12; y < 2.5; y += 0.115) {
      pano('frente', a0, a1, y, y + 0.025, 0.165, 'liso', LINEA);
    }
    caja(a0, a1, 0, 0.09, 0.12, 0.2, 'metal', 0x70767c);
    caja(a0, a1, 2.42, 2.6, 0.06, 0.2, 'metal', 0x868c92);
  };
  cortina(0, 1.9);
  cortina(2.4, 6.35);
  cortina(9.45, 12);
  const guias = [1.84, 2.4, 6.29, 9.45];
  for (const g of guias) caja(g, g + 0.06, 0, 2.6, 0.08, 0.2, 'metal', 0x7d8389);
  // grey header above the right shutter
  vuelo(9.4, 12, 2.6, 2.86, -0.06, 0, 'metal', 0x8b9095);

  // ---------- grey sign fascia ----------
  vuelo(0, 6.6, 2.75, 4.35, -0.3, 0, 'liso', GRIS);
  pano('frente', 1.29, 1.315, 2.75, 4.35, -0.31, 'liso', 0x74787c);
  pano('frente', 0, 6.6, 2.75, 2.8, -0.31, 'liso', 0x8a8e92);
  pano('frente', 0, 6.6, 4.31, 4.35, -0.31, 'liso', 0xc0c3c5);

  aviso('frente', 1.85, 4.55, 3.55, 4.03, -0.32, 'VIRREY SOLIS', { fondo: GRIS, tinta: LOGO });
  pano('frente', 1.88, 3.9, 3.42, 3.5, -0.32, 'liso', LOGO);
  aviso('frente', 3.95, 4.52, 3.33, 3.54, -0.32, 'I.P.S.', { fondo: GRIS, tinta: LOGO });

  // logo: round head over an open V
  const zl = -0.325, cx = 5.17;
  const q = (a, b, c, d, col) => cuad(
    [a[0], a[1], zl], [b[0], b[1], zl], [c[0], c[1], zl], [d[0], d[1], zl], 'liso', col);
  q([cx - 0.5, 3.68], [cx - 0.24, 3.84], [cx, 3.5], [cx, 3.18], LOGO);
  q([cx + 0.5, 3.68], [cx + 0.24, 3.84], [cx, 3.5], [cx, 3.18], 0x2c55b0);
  const r = 0.21, s = 0.087, cy = 3.93;
  q([cx - s, cy + r], [cx + s, cy + r], [cx + r, cy + s], [cx - r, cy + s], LOGO);
  q([cx - r, cy + s], [cx + r, cy + s], [cx + r, cy - s], [cx - r, cy - s], LOGO);
  q([cx - r, cy - s], [cx + r, cy - s], [cx + s, cy - r], [cx - s, cy - r], LOGO);

  // ---------- second floor windows ----------
  const op = { vidrio: VIDRIO, marco: MARCO, grosor: 0.06, saliente: 0.05 };
  const alta = (a0, a1) => {
    ventana('frente', a0, a1, 4.5, 5.4, 0, op);
    pano('frente', a0 + 0.06, a1 - 0.06, 5.08, 5.12, -0.045, 'metal', MARCO);
  };
  alta(2.6, 3.45);
  alta(5.4, 6.25);
  ventana('frente', 9.95, 11.6, 4.0, 5.48, 0, op);
  pano('frente', 10.01, 11.54, 5.08, 5.13, -0.045, 'metal', MARCO);
  pano('frente', 10.38, 10.43, 4.06, 5.08, -0.045, 'metal', MARCO);
  vuelo(9.9, 11.65, 3.93, 4.0, -0.08, 0, 'liso', 0xd2d3d2);

  // ---------- projecting white parapet with blue coping ----------
  vuelo(0, 6.45, 5.5, 6.5, -0.45, 0.25, 'liso', BLANCO);
  vuelo(9.25, 12, 5.5, 6.5, -0.45, 0.25, 'liso', BLANCO);
  vuelo(0, 6.45, 6.5, 6.62, -0.5, 0.3, 'liso', AZULOSC);
  vuelo(9.25, 12, 6.5, 6.62, -0.5, 0.3, 'liso', AZULOSC);

  // ---------- blue entrance tower ----------
  // shaft, built around two recessed louvred doors
  const zt = -0.25;
  vuelo(6.6, 9.2, 2.6, 5.5, zt, 0.2, 'liso', AZUL);
  caja(6.6, 6.98, 0, 2.6, zt, 0.2, 'liso', AZUL);
  caja(7.76, 8.07, 0, 2.6, zt, 0.2, 'liso', AZUL);
  caja(8.85, 9.2, 0, 2.6, zt, 0.2, 'liso', AZUL);
  const puerta = (a0, a1) => {
    caja(a0, a1, 0, 2.6, -0.14, 0.2, 'metal', 0x858b91);
    caja(a0, a0 + 0.07, 0, 2.6, -0.2, -0.14, 'metal', 0xb0b5b9);
    caja(a1 - 0.07, a1, 0, 2.6, -0.2, -0.14, 'metal', 0xb0b5b9);
    caja(a0, a1, 2.52, 2.6, -0.2, -0.14, 'metal', 0xb0b5b9);
    caja(a0, a1, 0, 0.12, -0.2, -0.14, 'metal', 0xb0b5b9);
    caja(a0, a1, 1.26, 1.33, -0.2, -0.14, 'metal', 0xb0b5b9);
    for (let i = 0; i < 25; i++) {
      const y = 0.15 + i * 0.095;
      inclinado(a0 + 0.07, a1 - 0.07, y, -0.19, y + 0.065, -0.14, 'metal', 0xb3b8bc);
    }
  };
  puerta(6.98, 7.76);
  puerta(8.07, 8.85);

  // tower head, wider and further forward than the shaft
  vuelo(6.4, 9.3, 5.45, 7.08, -0.75, 1.8, 'liso', AZUL);
  vuelo(6.35, 9.35, 7.08, 7.2, -0.8, 1.85, 'liso', AZULOSC);

  // small security cameras
  caja(6.45, 6.55, 4.55, 4.65, -0.22, 0, 'metal', 0xd8d8d8);
  caja(9.45, 9.55, 5.2, 5.3, -0.22, 0, 'metal', 0xd8d8d8);

  // ---------- roof: low metal slope behind parapets ----------
  caja(0, 0.2, 5.9, 6.5, 0.25, 21.1, 'concreto', CULATA);
  caja(11.8, 12, 5.9, 6.5, 0.25, 21.1, 'concreto', CULATA);
  caja(0.2, 11.8, 5.9, 6.3, 20.9, 21.1, 'concreto', CULATA);
  inclinado(0.2, 11.8, 6.35, 0.25, 5.95, 20.9, 'metal', 0x9a9d9e);
  const yr = z => 6.35 - 0.4 * (z - 0.25) / 20.65;
  for (let i = 1; i < 20; i++) {
    const x = 0.2 + i * 0.58;
    inclinado(x - 0.025, x + 0.025, yr(1.9) + 0.02, 1.9, yr(20.9) + 0.02, 20.9, 'metal', 0x7f8384);
  }
  // translucent roof sheets
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 2; i++) {
      const x = 2.55 + i * 5.8, z = 4 + j * 5.4;
      inclinado(x, x + 1.1, yr(z) + 0.035, z, yr(z + 2.4) + 0.035, z + 2.4, 'vidrio', 0xb9c6cb);
    }
  }

  // ---------- back facade (inferred) ----------
  rejilla(0.8, 11.2, 3.7, 5.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 21.1, { vidrio: VIDRIO, marco: MARCO, nx: 2, saliente: 0.05 });
  }, { margenX: 0.5, margenY: 0.05 });
  ventana('fondo', 1.3, 2.9, 1.1, 2.3, 21.1, { vidrio: VIDRIO, marco: MARCO, nx: 2, saliente: 0.05 });
  ventana('fondo', 9.1, 10.7, 1.1, 2.3, 21.1, { vidrio: VIDRIO, marco: MARCO, nx: 2, saliente: 0.05 });
  caja(5.4, 6.6, 0, 2.3, 21.1, 21.16, 'metal', 0x7d8388);
}
