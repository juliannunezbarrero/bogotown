export const medidas = { ancho: 18.0, fondo: 34.1, alto: 16.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 18, F = 14, H0 = 3.7, P = 2.9;
  const crema = 0xcfc6b0, crema2 = 0xc4baa2, lateral = 0xb9b09c;
  const brick = 0x8e5442, negro = 0x25272a, gris = 0x85837d;
  const claro = 0xb4bcba, oscuro = 0x39434a, persiana = 0xa3aca9;

  // ---------- main volumes ----------
  caja(0, W, 0, H0, 2.2, F, 'liso', 0xa79d89);            // recessed ground floor
  caja(0, W, H0, 15.5, 0.2, F, 'liso', crema2);           // four upper storeys
  cuad([0, H0, 0], [W, H0, 0], [W, H0, 2.2], [0, H0, 2.2], 'liso', 0x9d9584); // soffit
  caja(5.5, 11, 0, H0, F, 34.1, 'concreto', lateral);     // low rear wing
  techo(5.6, 10.9, F, 34.0, H0 + 0.02, 'concreto', 0x77756f);

  // ---------- front wall: solid strips framing two window bays ----------
  const bahias = [[1.4, 7.0], [9.9, 15.5]];
  caja(0, W, H0, 4.6, 0, 0.2, 'liso', crema);
  caja(0, 1.4, 4.6, 15.3, 0, 0.2, 'liso', crema);
  caja(7.0, 9.9, 4.6, 15.3, 0, 0.2, 'liso', crema);
  caja(15.5, W, 4.6, 15.3, 0, 0.2, 'liso', crema);
  pano('frente', 0.05, 0.12, H0, 15.3, -0.012, 'liso', 0x4a4740); // building joint

  // glass tones [bay][storey from bottom][left, right]
  const tonos = [
    [[claro, persiana], [claro, oscuro], [claro, claro], [oscuro, 0x4a545a]],
    [[persiana, persiana], [oscuro, oscuro], [oscuro, claro], [claro, claro]]
  ];
  bahias.forEach((b, k) => {
    const a = b[0], c = b[1], m = (a + c) / 2;
    // dark vertical lines running the full height of the bay
    caja(a, a + 0.07, 4.6, 15.3, 0.1, 0.2, 'metal', negro);
    caja(c - 0.07, c, 4.6, 15.3, 0.1, 0.2, 'metal', negro);
    caja(m - 0.04, m + 0.04, 4.6, 15.3, 0.1, 0.2, 'metal', negro);
    for (let i = 0; i < 4; i++) {
      const y0 = 4.65 + P * i, y1 = y0 + 1.65;
      const o = { marco: negro, grosor: 0.07, saliente: 0.08 };
      ventana('frente', a + 0.05, m, y0, y1, 0.2, { ...o, vidrio: tonos[k][i][0] });
      ventana('frente', m, c - 0.05, y0, y1, 0.2, { ...o, vidrio: tonos[k][i][1] });
      // narrow side casements
      caja(a + 0.55, a + 0.61, y0, y1, 0.12, 0.2, 'metal', negro);
      caja(c - 0.61, c - 0.55, y0, y1, 0.12, 0.2, 'metal', negro);
      // sill
      caja(a, c, y0 - 0.07, y0, 0.05, 0.2, 'metal', 0x3a3935);
    }
  });

  // ---------- top: projecting fascia, parapets, roof ----------
  caja(0, W, 15.3, 16.1, -0.4, 0.45, 'liso', 0xd3cbb7);
  cuad([0, 15.3, -0.4], [W, 15.3, -0.4], [W, 15.3, 0], [0, 15.3, 0], 'liso', 0xa8a08d);
  caja(0, W, 16.1, 16.17, -0.45, 0.5, 'concreto', 0x9b9585);
  caja(0, 0.25, 15.5, 16.0, 0.45, F, 'liso', lateral);
  caja(W - 0.25, W, 15.5, 16.0, 0.45, F, 'liso', lateral);
  caja(0.25, W - 0.25, 15.5, 16.0, F - 0.25, F, 'liso', lateral);
  techo(0.25, W - 0.25, 0.45, F - 0.25, 15.53, 'concreto', 0x7b7973);
  caja(7.2, 10.2, 15.5, 16.45, 7.5, 11, 'concreto', 0xaaa28f);

  // ---------- brick piers ----------
  caja(16.6, W, 0, 16.5, -0.9, 0.5, 'ladrillo', brick);
  caja(16.6, W, 0, H0, 0.5, 2.2, 'ladrillo', brick);
  caja(0.1, 1.0, 0, H0, 0, 0.9, 'ladrillo', brick);

  // ---------- ground floor ----------
  caja(0, W, 0, 0.15, -0.5, 2.2, 'concreto', 0x8d8a83);
  caja(0, W, 0.15, 0.3, -0.1, 2.2, 'concreto', 0x99958c);

  // left shop, with its red "for sale" sign
  ventana('frente', 1.1, 4.1, 0.75, 3.35, 2.2, { vidrio: 0x3d4548, marco: negro, nx: 3, ny: 2 });
  pano('frente', 0.1, 4.2, 0.3, 0.72, 2.185, 'ladrillo', brick);
  aviso('frente', 1.35, 3.95, 2.2, 3.2, 2.1, 'SE VENDE', { fondo: 0xa8322e, tinta: 0xf0e6dc });
  caja(1.3, 4.0, 2.15, 3.25, 2.11, 2.2, 'liso', 0x8f2b28);

  // stair rising to the right towards the raised entrance
  const n = 7, sx = 4.4, dx = 0.36, dy = 0.17;
  for (let i = 0; i < n; i++) {
    caja(sx + i * dx, sx + (i + 1) * dx, 0.3, 0.3 + (i + 1) * dy, 0.95, 2.2, 'concreto', gris);
  }
  const lx = sx + n * dx, ly = 0.3 + n * dy;
  caja(lx, 9.3, 0.3, ly, 0.95, 2.2, 'concreto', gris);
  baranda('frente', lx, 9.3, ly, 1.0, { alto: 0.9, color: negro, cada: 0.3 });
  for (let i = 0; i < n; i++) {
    const x = sx + (i + 0.5) * dx, y = 0.3 + (i + 1) * dy;
    caja(x - 0.02, x + 0.02, y, y + 0.9, 0.98, 1.02, 'metal', negro);
  }
  const ry = 0.3 + dy + 0.86, ry2 = ly + 0.86;
  cuad([sx + dx / 2, ry, 1.0], [lx, ry2, 1.0], [lx, ry2 + 0.07, 1.0], [sx + dx / 2, ry + 0.07, 1.0], 'metal', negro);
  pano('frente', 4.4, 9.4, 0.3, 3.6, 2.18, 'liso', 0x4b443d);
  ventana('frente', 7.1, 9.1, ly, 3.5, 2.16, { vidrio: 0x23292c, marco: negro, nx: 2 });
  ventana('frente', 4.8, 6.7, 2.2, 3.4, 2.16, { vidrio: 0x30383b, marco: negro, nx: 2 });

  // right shop: gym
  caja(9.4, 9.75, 0.3, H0, 1.6, 2.2, 'liso', crema);
  ventana('frente', 9.85, 12.9, 0.45, 3.3, 2.2, { vidrio: 0x2b3438, marco: negro, nx: 3, ny: 2 });
  ventana('frente', 13.0, 14.7, 0.3, 3.3, 2.2, { vidrio: 0x20282c, marco: 0x4b4e50, nx: 2 });
  ventana('frente', 14.8, 16.5, 0.45, 3.3, 2.2, { vidrio: 0x2b3438, marco: negro, nx: 2, ny: 2 });

  // blue hanging sign below the overhang
  caja(9.7, 16.6, 2.65, H0, 0.03, 0.16, 'liso', 0x202d78);
  cuad([9.7, 2.65, 0.03], [16.6, 2.65, 0.03], [16.6, 2.65, 0.16], [9.7, 2.65, 0.16], 'liso', 0x18225c);
  aviso('frente', 9.75, 16.55, 3.02, 3.68, 0.015, 'WORK IT', { fondo: 0x202d78, tinta: 0xf4f4f4 });
  aviso('frente', 9.75, 16.55, 2.67, 3.02, 0.015, 'FUNCTIONAL TRAINING', { fondo: 0x202d78, tinta: 0xf4f4f4 });

  // poster panel standing at the gym entrance
  caja(11.2, 12.6, 0.3, 2.45, 0.7, 0.78, 'liso', 0xd5d8dc);
  aviso('frente', 11.25, 12.55, 1.95, 2.4, 0.685, 'WORK IT', { fondo: 0x2a3a80, tinta: 0xffffff });
  rejilla(11.28, 12.52, 0.45, 1.9, 2, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.05, 0.685, 'liso', (i + j) % 2 ? 0x596780 : 0x7d8795);
  });

  // ---------- back facade (inferred) ----------
  for (let i = 0; i < 4; i++) {
    const y0 = 4.75 + P * i;
    [[1.4, 4.4], [5.2, 7.2], [10.8, 12.8], [13.6, 16.6]].forEach((v, k) => {
      ventana('fondo', v[0], v[1], y0, y0 + 1.45, F, {
        vidrio: (i + k) % 3 ? 0x56636a : claro, marco: negro, nx: 2
      });
    });
    pano('fondo', 0, W, H0 + P * i, H0 + P * i + 0.18, F + 0.015, 'concreto', 0x9f9786);
  }
  ventana('fondo', 1.5, 4.3, 1.0, 2.8, F, { vidrio: 0x4b585e, marco: negro, nx: 2 });
  ventana('fondo', 12.6, 15.8, 1.0, 2.8, F, { vidrio: 0x4b585e, marco: negro, nx: 2 });

  // rear wing openings
  ventana('fondo', 6.3, 8.0, 1.0, 2.7, 34.0 + 0.02, { vidrio: 0x4b585e, marco: negro, nx: 2, saliente: 0.05 });
  for (let i = 0; i < 4; i++) {
    const z = 16 + i * 4.4;
    ventana('izq', z, z + 2, 1.1, 2.6, 5.5, { vidrio: 0x56636a, marco: negro, nx: 2 });
    ventana('der', z, z + 2, 1.1, 2.6, 11, { vidrio: 0x56636a, marco: negro, nx: 2 });
  }
}
