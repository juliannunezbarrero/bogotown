export const medidas = { ancho: 6.0, fondo: 15.1, alto: 11.4 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe3d9b8, CREMA2 = 0xd3c8a6, VERDE = 0x2c6b45, BLANCO = 0xe4e5e0;
  const OSCURO = 0x3b4248, OLIVA = 0x7b6b45, OLIVA2 = 0x5f5235, AZUL = 0x1f3f82;
  const GRIS = 0x9a968c, LADR = 0x9c6248, POLI = 0xb9c4c4;
  const B = 14.9;                    // back wall
  const Z2 = -0.35, Z3 = -0.65;      // stepped overhangs of floors 2 and 3
  const Y2 = 2.95, Y3 = 5.9, YP = 9.4, YT = 10.75;

  // ---------- volumes ----------
  // ground floor, built around the recessed glass entrance
  caja(0.02, 1.3, 0, Y2, 0, 1, 'liso', CREMA);
  caja(3.15, 5.98, 0, Y2, 0, 1, 'liso', CREMA);
  caja(1.3, 3.15, 2.4, Y2, 0, 1, 'liso', CREMA);
  caja(0.02, 5.98, 0, Y2, 1, B, 'concreto', CREMA2);
  // upper floors
  caja(0.02, 5.98, Y2, Y3, Z2, B, 'liso', CREMA);
  caja(0.02, 5.98, Y3, 8.6, Z3, B, 'liso', CREMA);
  // thin shadow lines under each overhang
  caja(0.02, 5.98, Y3, Y3 + 0.07, Z3 - 0.03, Z3, 'liso', CREMA2);
  caja(0.02, 5.98, Y2, Y2 + 0.07, Z2 - 0.03, Z2, 'liso', CREMA2);

  // terrace parapets
  caja(0.02, 5.98, 8.6, YP, Z3, Z3 + 0.18, 'liso', CREMA);
  caja(0.02, 0.2, 8.6, YP, Z3 + 0.18, B, 'ladrillo', LADR);
  caja(5.8, 5.98, 8.6, YP, Z3 + 0.18, B, 'concreto', CREMA2);
  caja(0.2, 5.8, 8.6, YP, B - 0.18, B, 'concreto', CREMA2);
  caja(0.02, 5.98, YP, YP + 0.07, Z3 - 0.04, Z3 + 0.2, 'liso', CREMA2);
  techo(0.2, 5.8, Z3 + 0.18, B - 0.18, 8.62, 'concreto', GRIS);

  // green vertical bands on both edges, following the steps
  for (const [a, b] of [[0, 0.3], [5.7, 6]]) {
    caja(a, b, 0, Y2, -0.05, 0.3, 'liso', VERDE);
    caja(a, b, Y2, Y3, Z2 - 0.05, 0.1, 'liso', VERDE);
    caja(a, b, Y3, YT + 0.05, Z3 - 0.06, Z3 + 0.3, 'liso', VERDE);
  }

  // ---------- glazed terrace enclosure ----------
  const zg = Z3 + 0.08, zf = 5.6, yb = YP + 0.07, yf = 11.1;
  pano('frente', 0.3, 5.7, yb, YT, zg, 'vidrio', 0x9fb0b4);
  for (let i = 0; i <= 8; i++) {
    const x = 0.3 + i * (5.4 - 0.05) / 8;
    caja(x, x + 0.05, yb, YT, zg - 0.05, zg + 0.03, 'metal', BLANCO);
  }
  for (const y of [yb, yb + 0.62, YT - 0.07]) {
    caja(0.3, 5.7, y, y + 0.06, zg - 0.06, zg + 0.04, 'metal', BLANCO);
  }
  // translucent roof, rising gently to the back
  inclinado(0.05, 5.95, YT, zg - 0.05, yf, zf, 'vidrio', POLI);
  for (let i = 0; i <= 6; i++) {
    const x = 0.06 + i * 5.82 / 6;
    inclinado(x, x + 0.06, YT + 0.025, zg - 0.05, yf + 0.025, zf, 'metal', BLANCO);
  }
  // enclosure sides
  for (const x of [0.1, 5.9]) {
    cuad([x, YP, zg], [x, YP, zf], [x, yf, zf], [x, YT, zg], 'vidrio', 0xa9b6b6);
    for (let k = 1; k <= 5; k++) {
      const z = zg + k * (zf - zg) / 5;
      const y = YT + (yf - YT) * k / 5;
      caja(x - 0.04, x + 0.04, YP, y, z - 0.06, z, 'metal', BLANCO);
    }
    caja(x - 0.04, x + 0.04, YP + 0.65, YP + 0.7, zg, zf, 'metal', BLANCO);
  }
  // rear wall of the enclosure, with a terrace door and window
  caja(0.1, 5.9, 8.6, yf, zf, zf + 0.15, 'liso', CREMA2);
  ventana('fondo', 0.8, 1.7, 8.65, 10.7, zf + 0.15, {vidrio: OSCURO, marco: BLANCO});
  ventana('fondo', 2.6, 5.0, 9.5, 10.7, zf + 0.15, {vidrio: OSCURO, marco: BLANCO, nx: 3});

  // metal flue near the left party wall
  caja(0.4, 0.56, 8.6, 11.25, 6.4, 6.56, 'metal', 0x8b8d8c);
  caja(0.33, 0.63, 11.25, 11.38, 6.33, 6.63, 'metal', 0x6f7170);

  // ---------- upper windows ----------
  const huecos = [[0.6, 2.4], [3.35, 5.1]];
  huecos.forEach(([a, b], i) => {
    // third floor
    ventana('frente', a, b, 6.85, 8.35, Z3, {
      vidrio: i ? 0x51443f : 0x555c61, marco: 0xc9c8c0, grosor: 0.05, nx: 4
    });
    caja(a - 0.05, b + 0.05, 6.77, 6.85, Z3 - 0.09, Z3, 'liso', CREMA2);
    // second floor
    ventana('frente', a, b, 3.95, 5.4, Z2, {
      vidrio: 0x565d60, marco: BLANCO, grosor: 0.05, nx: 4
    });
    caja(a - 0.05, b + 0.05, 3.87, 3.95, Z2 - 0.09, Z2, 'liso', CREMA2);
    // light security bars on the second floor
    for (let k = 1; k < 12; k++) {
      if (k % 3 === 0) continue;
      const x = a + (b - a) * k / 12;
      caja(x - 0.01, x + 0.01, 3.95, 5.4, Z2 - 0.07, Z2, 'metal', 0xc4c4bb);
    }
    for (const y of [4.42, 4.92]) {
      caja(a, b, y - 0.01, y + 0.01, Z2 - 0.075, Z2, 'metal', 0xc4c4bb);
    }
  });

  // ---------- sign ----------
  const zs = Z2 - 0.2;
  caja(0.5, 4.95, 2.8, 3.8, zs, Z2 + 0.02, 'metal', 0xd9dce0);
  aviso('frente', 0.55, 4.9, 3.13, 3.76, zs - 0.015, 'CONSULTORIO ODONTOLÓGICO', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 0.55, 4.9, 2.84, 3.12, zs - 0.015, 'Odontología General - Estética Dental', {fondo: 0xe6ebf2, tinta: 0x35518f});

  // ---------- ground floor ----------
  // recessed glass entrance with white frames
  ventana('frente', 1.3, 3.15, 0.08, 2.4, 0.3, {vidrio: 0x4d5a5e, marco: BLANCO, grosor: 0.07, nx: 3});
  caja(1.3, 3.15, 0, 0.08, 0.02, 1, 'concreto', GRIS);
  pano('frente', 1.3, 3.15, 0.08, 2.4, 0.95, 'liso', OSCURO);
  caja(1.3, 3.15, 2.05, 2.11, 0.22, 0.32, 'metal', BLANCO);
  // posters on the glass
  pano('frente', 2.68, 2.98, 1.35, 1.75, 0.22, 'liso', 0xe9e6dc);
  pano('frente', 2.68, 2.98, 0.85, 1.22, 0.22, 'liso', 0xc9d6de);
  pano('frente', 1.5, 1.8, 1.4, 1.7, 0.22, 'liso', 0xdfe5e8);

  // olive folding metal leaves, opened against the wall
  for (const [a, b] of [[0.38, 1.27], [3.18, 4.07]]) {
    caja(a, b, 0.05, 2.4, -0.08, 0.01, 'metal', OLIVA);
    rejilla(a + 0.03, b - 0.03, 0.1, 2.36, 2, 3, (x0, x1, y0, y1, i, j) => {
      pano('frente', x0, x1, y0, y1, -0.09, 'metal', OLIVA2);
      caja(x0 + 0.06, x1 - 0.06, y0 + 0.07, y1 - 0.07, -0.11, -0.07, 'metal', OLIVA);
    }, {margenX: 0.03, margenY: 0.04});
    caja((a + b) / 2 - 0.015, (a + b) / 2 + 0.015, 0.05, 2.4, -0.12, -0.07, 'metal', OLIVA2);
  }
  // utility meter box
  caja(5.1, 5.6, 1.75, 2.35, -0.06, 0.02, 'metal', 0xa9a99f);
  pano('frente', 5.16, 5.33, 1.85, 2.25, -0.07, 'metal', 0x65675f);
  pano('frente', 5.37, 5.54, 1.85, 2.25, -0.07, 'metal', 0x65675f);
  caja(5.2, 5.4, 0.4, 0.62, -0.03, 0.02, 'metal', 0xb8b8ae);
  // plinth
  caja(4.1, 5.7, 0, 0.18, -0.03, 0.02, 'concreto', 0xb5ab90);

  // ---------- back facade ----------
  for (const y of [Y2, Y3]) {
    caja(0.02, 5.98, y - 0.08, y + 0.08, B, B + 0.06, 'concreto', GRIS);
    for (const [a, b] of huecos) {
      ventana('fondo', a, b, y + 1.0, y + 2.3, B, {vidrio: OSCURO, marco: BLANCO, nx: 3});
    }
  }
  ventana('fondo', 3.35, 5.1, 1.0, 2.3, B, {vidrio: OSCURO, marco: BLANCO, nx: 3});
  caja(0.9, 1.85, 0, 2.15, B, B + 0.05, 'metal', OLIVA2);
}
