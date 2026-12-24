export const medidas = { ancho: 19.1, fondo: 35.4, alto: 17.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8623f, LAD2 = 0x9a5838, LADOSC = 0x84492f;
  const VID = 0x39434c, VID2 = 0x2c3338, MARCO = 0x24211f;
  const GRIS = 0x8b8b87, OSC = 0x1f1e1d, LOSA = 0x77736c;
  const VERDE = 0x4c6a2c, VERDE2 = 0x7d8f3a;
  const Y0 = 4.9, PISO = 2.7, YB = 4.2;

  // ---------- main volumes ----------
  caja(0.05, 19.05, 0, YB, 2.0, 24, 'ladrillo', LAD2);
  caja(0.05, 19.05, YB, 15.7, 0.9, 24, 'ladrillo', LAD);
  caja(1.2, 17.9, 0, 13.0, 24, 31, 'ladrillo', LAD2);
  techo(0.35, 18.75, 1.3, 23.7, 15.73, 'concreto', LOSA);
  techo(1.5, 17.6, 24.1, 30.7, 13.03, 'concreto', LOSA);

  // raised ground floor platform
  caja(4.6, 19.05, 0, 1.19, 0.9, 2.0, 'ladrillo', LAD2);
  techo(4.6, 19.05, 0.9, 2.0, 1.21, 'concreto', 0x8a7468);

  // parapets, side and back
  caja(0.05, 0.3, 15.7, 16.0, 1.3, 24, 'ladrillo', LAD2);
  caja(18.8, 19.05, 15.7, 16.0, 1.3, 24, 'ladrillo', LAD2);
  caja(0.3, 18.8, 15.7, 16.0, 23.75, 24, 'ladrillo', LAD2);
  caja(1.2, 17.9, 13.0, 13.4, 30.75, 31, 'ladrillo', LAD2);
  caja(1.2, 1.45, 13.0, 13.4, 24, 30.75, 'ladrillo', LAD2);
  caja(17.65, 17.9, 13.0, 13.4, 24, 30.75, 'ladrillo', LAD2);

  // ---------- main facade: projecting piers ----------
  // [x0, x1, top]
  const pilares = [
    [0, 0.6, 15.9], [3.4, 3.95, 16.4], [6.1, 6.65, 16.6], [9.5, 10.1, 16.6],
    [12.6, 13.15, 16.4], [15.9, 16.7, 16.4], [18.55, 19.1, 15.8]
  ];
  for (const [a, b, t] of pilares) {
    caja(a, b, YB, t, 0, 1.3, 'ladrillo', LAD);
    caja(a, b, 0, YB, 0.5, 2.0, 'ladrillo', LAD2);
  }

  // brick band above the ground floor
  caja(0.6, 18.55, YB, Y0, 0.3, 0.9, 'ladrillo', LAD);
  pano('frente', 0.6, 18.55, YB, YB + 0.1, 0.29, 'concreto', LADOSC);

  // ---------- three tall recessed glazed bays ----------
  const bahias = [[0.6, 3.4, 15.9], [6.65, 9.5, 16.15], [13.15, 15.9, 16.05]];
  const yTop = 15.4;
  for (const [a, b, t] of bahias) {
    caja(a, b, yTop, t, 0.35, 1.3, 'ladrillo', LAD);
    const h = (yTop - Y0) / 8;
    for (let r = 0; r < 8; r++) {
      ventana('frente', a, b, Y0 + r * h, Y0 + (r + 1) * h, 0.88,
        { vidrio: r % 2 ? VID : 0x46515a, marco: MARCO, grosor: 0.07, saliente: 0.08, nx: 3, ny: 1 });
    }
  }

  // ---------- window columns ----------
  const columnas = [[3.95, 6.1, 16.1], [10.1, 12.6, 16.2], [16.7, 18.55, 15.7]];
  columnas.forEach(([a, b, t], c) => {
    caja(a, b, Y0, t, 0.4, 1.3, 'ladrillo', LAD);
    for (let f = 0; f < 4; f++) {
      const y = Y0 + 0.02 + f * PISO, y1 = y + 1.45;
      const w0 = a + 0.1, w1 = b - 0.12, s = w0 + (w1 - w0) * 0.76;
      ventana('frente', w0, s, y, y1, 0.39, { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06 });
      ventana('frente', s, w1, y, y1, 0.39, { vidrio: VID2, marco: MARCO, grosor: 0.07, saliente: 0.06 });
      // soldier course over the window
      pano('frente', a, b, y1 + 0.04, y1 + 0.24, 0.385, 'ladrillo', LADOSC);
    }
    // small attic opening
    if (c < 2) {
      ventana('frente', a + 0.2, a + (c ? 1.7 : 0.8), 15.15, 15.55, 0.39,
        { vidrio: VID2, marco: MARCO, grosor: 0.05, saliente: 0.04 });
    }
  });

  // building name under the central bay
  aviso('frente', 6.9, 9.4, 4.38, 4.82, 0.27, 'ed. mercurio', { fondo: LAD, tinta: 0x2a1b14 });

  // ---------- ground floor ----------
  // garage gate, lower left
  pano('frente', 0.6, 3.4, 0, 2.35, 1.97, 'metal', OSC);
  pano('frente', 3.95, 4.6, 0, 2.35, 1.97, 'metal', OSC);
  for (let i = 0; i < 14; i++) {
    const x = 0.68 + i * 0.2;
    caja(x, x + 0.05, 0, 2.35, 1.9, 1.98, 'metal', 0x35322f);
  }
  caja(0.6, 6.1, 2.35, 2.6, 1.6, 2.0, 'concreto', LADOSC);
  ventana('frente', 0.7, 3.3, 2.75, 4.05, 1.98, { vidrio: VID2, marco: MARCO, nx: 3 });
  ventana('frente', 4.1, 6.0, 2.7, 4.05, 1.98, { vidrio: VID2, marco: MARCO, nx: 2 });

  // main entrance below the sign
  ventana('frente', 6.75, 7.5, 1.25, 4.0, 1.98, { vidrio: VID2, marco: MARCO });
  ventana('frente', 7.5, 9.4, 1.25, 3.4, 1.98, { vidrio: 0x262b2f, marco: MARCO, nx: 2 });
  ventana('frente', 7.5, 9.4, 3.4, 4.0, 1.98, { vidrio: VID2, marco: MARCO, nx: 2 });
  caja(8.35, 8.39, 1.9, 2.7, 1.86, 1.98, 'metal', 0xb5b5b0);
  caja(8.51, 8.55, 1.9, 2.7, 1.86, 1.98, 'metal', 0xb5b5b0);

  // shop window with poster
  ventana('frente', 10.2, 12.5, 1.3, 4.0, 1.98, { vidrio: VID, marco: MARCO });
  pano('frente', 10.3, 12.4, 1.75, 3.6, 1.9, 'liso', 0xc9c8c4);
  caja(10.3, 12.4, 3.6, 3.9, 1.88, 2.0, 'liso', 0x3a3836);
  cuad([11.2, 1.75, 1.88], [12.2, 1.75, 1.88], [11.8, 3.3, 1.88], [11.35, 3.2, 1.88], 'liso', 0x3b302c);
  cuad([11.32, 2.5, 1.87], [11.62, 2.45, 1.87], [11.65, 3.05, 1.87], [11.38, 3.1, 1.87], 'liso', 0xc79f88);

  // right-hand shops
  ventana('frente', 13.25, 15.8, 1.3, 4.0, 1.98, { vidrio: VID2, marco: MARCO, nx: 3 });
  ventana('frente', 16.8, 18.45, 1.3, 4.0, 1.98, { vidrio: VID2, marco: MARCO, nx: 2 });

  // ---------- entrance steps ----------
  for (let i = 0; i < 7; i++) {
    caja(10.1, 12.6, i * 0.17, (i + 1) * 0.17, -1.5 + i * 0.34, 0.92, 'concreto', i % 2 ? 0x5f5b57 : 0x6a6661);
  }
  // handrails
  for (const x of [10.2, 11.35, 12.46]) {
    for (const i of [0, 3, 6]) {
      const z = -1.4 + i * 0.34, y = (i + 1) * 0.17;
      caja(x, x + 0.04, y - 0.05, y + 0.9, z, z + 0.04, 'metal', OSC);
    }
    inclinado(x - 0.01, x + 0.05, 1.07, -1.4, 2.09, 0.68, 'metal', OSC);
    cuad([x + 0.02, 1.0, -1.4], [x + 0.02, 1.07, -1.4], [x + 0.02, 2.09, 0.68], [x + 0.02, 2.02, 0.68], 'metal', OSC);
  }

  // ---------- brick planters ----------
  for (const [a, b] of [[4.6, 10.1], [12.6, 19.05]]) {
    caja(a, b, 0, 1.15, -1.4, 0.9, 'ladrillo', LAD);
    caja(a, b, 1.15, 1.25, -1.45, -1.15, 'ladrillo', LADOSC);
    techo(a + 0.1, b - 0.1, -1.15, 0.45, 1.18, 'liso', VERDE);
    const n = Math.floor((b - a - 0.4) / 0.75);
    for (let i = 0; i < n; i++) {
      const x = a + 0.25 + i * 0.75;
      const h = 0.25 + 0.12 * ((i * 3) % 4);
      caja(x, x + 0.68, 1.1, 1.15 + h, -0.95 + 0.12 * (i % 3), 0.2, 'liso', i % 2 ? VERDE : VERDE2);
    }
  }

  // ---------- roof: brick chimneys and stair head ----------
  caja(15.2, 16.5, 15.7, 17.4, 0.5, 1.9, 'ladrillo', LAD);
  caja(15.13, 16.57, 17.32, 17.5, 0.43, 1.97, 'ladrillo', LADOSC);
  for (let i = 0; i < 4; i++) {
    const x = 15.3 + i * 0.29;
    pano('frente', x, x + 0.18, 16.95, 17.22, 0.48, 'liso', OSC);
    pano('der', 0.62 + i * 0.32, 0.8 + i * 0.32, 16.95, 17.22, 16.52, 'liso', OSC);
    pano('izq', 0.62 + i * 0.32, 0.8 + i * 0.32, 16.95, 17.22, 15.18, 'liso', OSC);
  }
  for (const x of [5.5, 9.1]) {
    caja(x, x + 0.95, 15.7, 16.75, 1.0, 1.9, 'ladrillo', LAD2);
    caja(x - 0.05, x + 1.0, 16.75, 16.87, 0.95, 1.95, 'ladrillo', LADOSC);
    // satellite dish
    caja(x + 0.45, x + 0.5, 16.85, 17.15, 1.4, 1.45, 'metal', GRIS);
    cuad([x + 0.15, 16.95, 1.3], [x + 0.75, 16.95, 1.3], [x + 0.75, 17.4, 1.55], [x + 0.15, 17.4, 1.55], 'metal', 0xc9cac8);
  }
  caja(11.5, 16.5, 15.7, 17.3, 8, 13, 'ladrillo', LAD2);
  techo(11.5, 16.5, 8, 13, 17.32, 'concreto', LOSA);
  pano('izq', 9.2, 10.1, 15.75, 17.1, 11.48, 'metal', 0x55524e);
  caja(3, 6, 15.7, 16.8, 12, 15, 'concreto', GRIS);

  // ---------- side party walls ----------
  pano('der', 3.2, 23.9, 0.1, 15.6, 19.07, 'concreto', 0x74767a);
  pano('izq', 3.2, 23.9, 0.1, 15.6, 0.03, 'concreto', 0x99836f);
  for (let f = 1; f <= 5; f++) {
    const y = Y0 - 0.15 + (f - 1) * PISO;
    if (y < 15.4) {
      pano('der', 1.4, 23.9, y - 0.12, y, 19.08, 'concreto', LADOSC);
      pano('izq', 1.4, 23.9, y - 0.12, y, 0.02, 'concreto', LADOSC);
    }
  }

  // ---------- back ----------
  for (let f = 0; f < 3; f++) {
    const y = Y0 + f * PISO;
    rejilla(1.6, 17.5, y, y + 1.45, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 31.01, { vidrio: VID, marco: MARCO, nx: 2 });
    }, { margenX: 0.45, margenY: 0 });
  }
  rejilla(1.6, 17.5, 1.0, 3.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 31.01, { vidrio: VID2, marco: MARCO, nx: 2 });
  }, { margenX: 0.45, margenY: 0 });
  // upper storey visible above the lower back volume
  rejilla(1.6, 17.5, 13.65, 15.0, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24.01, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.45, margenY: 0 });
}
