export const medidas = { ancho: 42, fondo: 27.6, alto: 10.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xeeeeec, BL2 = 0xe4e5e4, JUNTA = 0xc4c6c6, AZUL = 0x3f7fce, AZULJ = 0x3269b0;
  const GRIS = 0xa9abb0, OSC = 0x1d1f23, VID = 0x8fa3ab, MARCO = 0xd5d8d9, CUB = 0x9b9c9a, DUCTO = 0xa7b0b6;
  const ZB = 27.4;

  // ---------- Main massing ----------
  caja(4.02, 6.3, 0, 9.3, 0.35, ZB, 'liso', BL);            // left pylon
  caja(6.3, 10.2, 0, 9.3, 8, ZB, 'liso', BL);               // behind the entrance recess
  caja(6.3, 10.2, 9.12, 9.3, 0.35, 8, 'liso', BL2);         // recess ceiling
  caja(10.2, 10.7, 0, 2.9, 1.0, ZB, 'liso', BL);            // pier, stepped
  caja(10.2, 10.7, 2.9, 6.2, 0.75, ZB, 'liso', BL);
  caja(10.2, 10.7, 6.2, 9.3, 0.35, ZB, 'liso', BL);
  caja(10.7, 36.7, 2.9, 9.3, 0.75, ZB, 'liso', BL);         // upper body
  caja(10.7, 12.8, 0, 2.9, 1.0, ZB, 'liso', BL);            // ticket booth
  caja(12.8, 18.1, 0, 2.9, 9, ZB, 'liso', 0x55575a);        // back of garage
  caja(18.1, 34.1, 0, 2.9, 1.35, ZB, 'liso', BL);           // behind louvres
  caja(34.1, 36.7, 0, 2.9, 1.0, ZB, 'liso', BL);
  caja(36.7, 41.95, 0, 4.3, 1.0, ZB, 'liso', BL);           // low right wing
  caja(0.12, 4.02, 0, 4.2, 15.5, ZB, 'liso', BL2);          // low rear left wing

  // ---------- Upper facade frame ----------
  caja(4.02, 36.7, 9.3, 9.7, 0.27, 0.8, 'liso', 0xf4f4f2);
  caja(36.2, 36.7, 4.8, 9.3, 0.35, 0.75, 'liso', BL);
  caja(10.7, 36.2, 6.2, 6.45, 0.3, 0.75, 'liso', 0xf2f2f0);
  caja(10.7, 36.2, 6.45, 9.3, 0.6, 0.75, 'liso', BL);
  const paso = 25.5 / 10;
  for (let i = 1; i < 10; i++) {
    const x = 10.7 + i * paso;
    pano('frente', x - 0.015, x + 0.015, 6.45, 9.3, 0.585, 'liso', JUNTA);
  }

  // Ribbon windows: 5 groups of 2 panes with double mullions
  const g = 25.8 / 5;
  for (let i = 0; i < 5; i++) {
    const a = 10.4 + i * g;
    ventana('frente', a + 0.13, a + g - 0.13, 4.82, 6.18, 0.74, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.07, nx: 2, ny: 1});
    if (i > 0) pano('frente', a - 0.13, a + 0.13, 4.82, 6.18, 0.735, 'metal', 0x7f898d);
  }
  ventana('izq', 0.85, 1.9, 4.85, 6.15, 10.19, {vidrio: VID, marco: MARCO});

  // ---------- Blue band ----------
  caja(10.0, 36.95, 2.9, 4.8, 0.14, 0.76, 'liso', AZUL);
  for (let i = 1; i < 11; i++) {
    const x = 10.0 + i * 26.95 / 11;
    pano('frente', x - 0.015, x + 0.015, 2.9, 4.8, 0.13, 'liso', AZULJ);
  }

  // Leaf-shaped wing of the butterfly logo
  const ala = (hx, hy, ang, largo, ancho, z, col) => {
    const c = Math.cos(ang), s = Math.sin(ang), n = 8;
    const w = t => ancho * 0.5 * Math.pow(Math.sin(Math.PI * Math.pow(t, 1.35)), 0.7);
    const P = (t, k) => {
      const u = t * largo, v = k * (t <= 0 || t >= 1 ? 0.01 : w(t));
      return [hx + u * c - v * s, hy + u * s + v * c, z];
    };
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      cuad(P(t0, -1), P(t1, -1), P(t1, 1), P(t0, 1), 'liso', col);
    }
  };
  // Large blue-teal butterfly on the pylon
  ala(4.72, 7.72, 2.05, 0.85, 0.5, 0.325, 0x3f7f9c);
  ala(4.72, 7.72, -1.25, 0.88, 0.46, 0.32, 0x6fa9ae);
  ala(4.72, 7.72, 1.0, 1.42, 0.85, 0.315, 0x23639a);
  ala(4.72, 7.72, -0.28, 1.35, 0.82, 0.31, 0x2f7d9f);
  // White butterflies on the blue band
  const mariposa = (x, y, e, z) => {
    ala(x, y, 2.2, 0.55 * e, 0.3 * e, z, 0xf7f8fa);
    ala(x, y, -1.2, 0.55 * e, 0.28 * e, z - 0.004, 0xe6ebf2);
    ala(x, y, 1.1, 0.9 * e, 0.5 * e, z - 0.008, 0xffffff);
    ala(x, y, -0.35, 0.88 * e, 0.48 * e, z - 0.012, 0xf4f6f9);
  };
  mariposa(11.42, 3.72, 0.95, 0.12);
  mariposa(28.3, 3.55, 0.55, 0.12);
  aviso('frente', 12.5, 18.9, 3.86, 4.46, 0.115, 'Centro Odontológico y de', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 12.5, 20.7, 3.18, 3.8, 0.115, 'Diagnóstico Especializado Norte', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 28.85, 32.1, 3.2, 3.82, 0.115, 'Odontosanitas', {fondo: AZUL, tinta: 0xffffff});

  // ---------- Pylon details ----------
  for (const y of [3.35, 6.1]) pano('frente', 4.02, 6.3, y - 0.012, y + 0.012, 0.34, 'liso', JUNTA);
  aviso('frente', 4.62, 5.72, 2.72, 3.04, 0.33, 'Autopista Norte # 122-78', {fondo: 0xdfe6ee, tinta: 0x24406e});

  // ---------- Entrance recess: stairs, doors, beam ----------
  const N = 17, H = 3.1;
  for (let i = 0; i < N; i++) {
    const z0 = 2.0 + i * 0.27;
    caja(6.3, 10.2, 0, (i + 1) * H / N, z0, i === N - 1 ? 8 : z0 + 0.27, 'liso', i % 2 ? 0x2b2c2f : 0x343538);
  }
  techo(6.3, 10.2, 0.35, 2.0, 0.02, 'concreto', 0x8d8b87);
  pano('der', 0.4, 8, 0, 3.2, 6.315, 'liso', 0x3c3e42);      // dark stone cladding
  cuad([6.36, 0.95, 2.0], [6.36, 4.05, 6.6], [6.36, 4.11, 6.6], [6.36, 1.01, 2.0], 'metal', 0xb8bcc0);
  cuad([10.16, 0.95, 2.0], [10.16, 4.05, 6.6], [10.16, 4.11, 6.6], [10.16, 1.01, 2.0], 'metal', 0xb8bcc0);
  ventana('frente', 6.6, 9.9, 3.12, 5.35, 7.99, {vidrio: 0x7d8b90, marco: 0xc9cccd, nx: 4, ny: 1});
  pano('frente', 6.4, 10.1, 5.5, 7.0, 7.98, 'liso', 0x6d5a55);
  pano('frente', 7.4, 8.9, 5.5, 6.8, 7.97, 'liso', 0xa58a80);
  pano('frente', 6.4, 10.1, 7.0, 8.3, 7.98, 'liso', 0x77726f);
  pano('frente', 7.7, 8.7, 7.0, 8.0, 7.97, 'liso', 0x3f302c);
  caja(6.3, 10.2, 6.0, 6.85, 4.0, 4.5, 'liso', 0xf2f2f0);

  // ---------- Ticket booth ----------
  pano('frente', 10.25, 10.8, 1.2, 2.35, 0.985, 'liso', 0x2467a8);
  for (let i = 0; i < 4; i++) pano('frente', 10.32, 10.68, 1.38 + i * 0.23, 1.46 + i * 0.23, 0.975, 'liso', 0xdce8f4);
  ventana('frente', 10.95, 12.45, 1.1, 2.4, 0.99, {vidrio: 0x5f6f72, marco: 0xc4c7c8, nx: 2, ny: 1});
  pano('frente', 11.2, 11.55, 1.65, 2.2, 0.92, 'liso', 0xf0f0ee);

  // ---------- Garage opening ----------
  techo(12.8, 18.1, 1.0, 9, 0.02, 'concreto', 0x5c5b59);
  pano('frente', 12.8, 18.1, 0, 2.9, 8.98, 'liso', OSC);
  pano('der', 1.3, 9, 0, 2.9, 12.815, 'liso', 0x6a6b6d);
  pano('izq', 1.4, 9, 0, 2.9, 18.085, 'liso', 0x3a3b3e);
  caja(17.2, 17.8, 0, 2.9, 5, 5.6, 'liso', 0x6d6e70);
  caja(17.17, 17.83, 0.3, 0.75, 4.97, 5.63, 'liso', 0xe0ac25);
  caja(17.17, 17.83, 1.0, 1.4, 4.97, 5.63, 'liso', 0xe0ac25);
  caja(15.7, 18.1, 2.6, 2.9, 0.9, 1.0, 'liso', 0x3c86cf);
  for (let i = 0; i < 3; i++) {
    const x = 16.05 + i * 0.75;
    pano('frente', x, x + 0.24, 2.64, 2.86, 0.89, 'liso', 0xf3f6fa);
  }

  // ---------- Louvred parking front ----------
  pano('frente', 18.1, 34.1, 0, 2.9, 1.335, 'liso', OSC);
  for (let i = 0; i < 10; i++) {
    const y = 0.12 + i * 0.28;
    caja(18.1, 34.1, y, y + 0.16, 1.04, 1.34, 'metal', GRIS);
  }
  for (const x of [18.1, 19.75, 23.3, 26.9, 30.5, 33.98]) caja(x, x + 0.12, 0, 2.9, 1.0, 1.34, 'metal', 0x8d9096);
  aviso('frente', 18.35, 18.8, 1.5, 2.05, 0.99, 'P', {fondo: 0x2467a8, tinta: 0xffffff});

  // ---------- Low right wing ----------
  caja(36.7, 41.95, 4.3, 4.45, 0.93, 1.25, 'liso', 0xf4f4f2);
  caja(41.7, 41.95, 4.3, 4.45, 1.25, ZB, 'liso', BL2);
  caja(36.7, 41.95, 4.3, 4.45, ZB - 0.25, ZB, 'liso', BL2);
  techo(36.7, 41.7, 1.25, ZB - 0.25, 4.315, 'concreto', CUB);
  caja(37.6, 39.4, 4.3, 5.1, 9, 12, 'liso', BL2);
  pano('frente', 39.6, 41.7, 0, 2.85, 0.985, 'metal', 0x7f858b);
  for (let h = 0; h < 2; h++) {
    const a = 39.66 + h * 1.02;
    for (let i = 0; i < 16; i++) {
      const y = 0.15 + i * 0.165;
      inclinado(a + 0.06, a + 0.92, y, 0.94, y + 0.11, 0.98, 'metal', 0xc0c4c9);
    }
  }
  for (const x of [39.6, 40.61, 41.62]) caja(x, x + 0.08, 0, 2.85, 0.92, 1.0, 'metal', 0xa4a9af);
  caja(39.6, 41.7, 2.77, 2.85, 0.92, 1.0, 'metal', 0xa4a9af);
  caja(41.55, 41.62, 3.0, 4.3, 0.92, 1.0, 'metal', 0xc9cbcc);

  // ---------- Low rear left wing ----------
  techo(0.12, 4.02, 15.5, ZB, 4.215, 'concreto', CUB);
  caja(0.12, 4.02, 4.2, 4.4, 15.5, 15.7, 'liso', BL);
  caja(0.12, 0.32, 4.2, 4.4, 15.7, ZB, 'liso', BL);
  ventana('frente', 1.0, 3.2, 1.2, 2.6, 15.49, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- Main roof ----------
  techo(4.02, 36.7, 0.8, ZB, 9.315, 'concreto', CUB);
  caja(4.02, 4.27, 9.3, 9.7, 0.8, ZB, 'liso', BL);
  caja(36.45, 36.7, 9.3, 9.7, 0.8, ZB, 'liso', BL);
  caja(4.27, 36.45, 9.3, 9.7, ZB - 0.25, ZB, 'liso', BL);
  for (let i = 0; i < 3; i++) {
    const x = 14 + i * 5;
    caja(x, x + 2, 9.3, 10.4, 17, 18.6, 'metal', 0xb4b8ba);
    pano('frente', x + 0.2, x + 1.8, 9.5, 10.2, 16.98, 'metal', 0x6b7074);
  }
  caja(7, 10, 9.3, 10.5, 20, 23.5, 'liso', BL2);

  // ---------- Galvanised duct: over the roof and down the right side ----------
  caja(34.2, 34.85, 9.3, 9.98, 3.0, 3.7, 'metal', DUCTO);
  caja(34.2, 36.95, 9.98, 10.6, 3.0, 3.7, 'metal', DUCTO);
  caja(36.7, 37.35, 6.3, 10.3, 3.0, 3.7, 'metal', DUCTO);
  cuad([36.95, 10.6, 3.0], [37.35, 10.3, 3.0], [37.35, 10.3, 3.7], [36.95, 10.6, 3.7], 'metal', DUCTO);
  for (const z of [3.0, 3.7]) cuad([36.95, 10.6, z], [37.35, 10.3, z], [36.95, 10.3, z], [36.95, 10.6, z], 'metal', DUCTO);
  cuad([36.7, 5.85, 3.0], [37.35, 6.3, 3.0], [37.35, 6.3, 3.7], [36.7, 5.85, 3.7], 'metal', 0x8d969c);
  for (const z of [3.0, 3.7]) cuad([36.7, 5.85, z], [37.35, 6.3, z], [36.7, 6.3, z], [36.7, 5.85, z], 'metal', DUCTO);
  for (let i = 0; i < 6; i++) {
    const y = 6.35 + i * 0.75;
    caja(36.7, 37.39, y, y + 0.05, 2.96, 3.74, 'metal', 0x858e94);
  }
  for (let i = 0; i < 4; i++) {
    const x = 34.4 + i * 0.75;
    caja(x, x + 0.05, 9.94, 10.64, 2.96, 3.74, 'metal', 0x858e94);
  }

  // ---------- Sides and back ----------
  for (let z = 4; z < 27; z += 4) {
    pano('der', z - 0.015, z + 0.015, 4.5, 9.3, 36.71, 'liso', JUNTA);
    pano('izq', z - 0.015, z + 0.015, z > 15 ? 4.45 : 0, 9.3, 4.01, 'liso', JUNTA);
  }
  for (const y of [3.35, 6.1]) pano('izq', 0.35, 15.4, y - 0.012, y + 0.012, 4.01, 'liso', JUNTA);
  rejilla(10.7, 36.2, 4.8, 6.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB + 0.01, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.05});
  pano('fondo', 20, 22.4, 0, 2.5, ZB + 0.01, 'metal', 0x858a90);
}
