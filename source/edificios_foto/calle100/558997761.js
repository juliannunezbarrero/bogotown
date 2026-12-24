export const medidas = { ancho: 24.1, fondo: 39.0, alto: 21.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xb9b4a6, CON2 = 0xaca797, CREMA = 0xd9cba3, VERDE = 0x2f4b3d;
  const OSC = 0x2c2a28, NICHO = 0x3a3431, MARCO = 0x34322f, VID = 0x5b686d;
  const BLANCO = 0xd6d6d0, SILL = 0xc9c5b9, CAFE = 0x7a6544;
  const X0 = 3.2, X1 = 20.4, ZB = 13.2, ZN = 0.7;

  // ---------- main body ----------
  caja(X0, X1, 0, 15.1, ZN, ZB, 'concreto', CON);

  // projecting concrete bands of the facade
  const bandas = [[2.3, 3.5], [5.0, 6.35], [7.85, 9.2], [10.7, 12.05], [13.55, 15.1]];
  bandas.forEach(([a, b], i) => {
    caja(X0, X1, a, b, 0, ZN, 'concreto', CON);
    if (i < 4) {
      // pale sill with a dark drip line
      caja(X0 - 0.06, X1 + 0.06, b - 0.07, b + 0.03, -0.14, 0.12, 'liso', SILL);
      caja(X0 - 0.04, X1 + 0.04, b - 0.15, b - 0.07, -0.09, 0.1, 'liso', 0x4a4640);
    } else {
      caja(X0 - 0.08, X1 + 0.08, b - 0.06, b + 0.08, -0.14, 0.18, 'liso', 0x504b44);
    }
  });
  // parapet cap returning along the sides
  caja(X0 - 0.08, X0 + 0.1, 15.04, 15.18, 0.1, 1.25, 'liso', 0x504b44);
  caja(X1 - 0.1, X1 + 0.08, 15.04, 15.18, 0.1, 1.25, 'liso', 0x504b44);

  // window floors
  const vanos = [[3.4, 6.75], [7.5, 11.25], [11.7, 15.4], [16.45, 20.0]];
  const vanos1 = [[3.4, 7.6], [7.85, 11.3], [11.75, 15.6], [16.05, 20.05]];
  const tonos = [
    [0x4c575a, 0x474d4e, 0x5f7272, 0x5d6c66],
    [0x68757a, 0x5a6468, 0x566064, 0x545d61],
    [0x566166, 0x4d565a, 0x4f585b, 0x596266],
    [0x7f9196, 0xa3adb0, 0x5f6a72, 0xb9bcba]
  ];
  for (let f = 0; f < 4; f++) {
    const y0 = bandas[f][1], y1 = bandas[f + 1][0];
    const vs = f === 0 ? vanos1 : vanos;
    pano('frente', X0 + 0.2, X1 - 0.35, y0, y1, ZN - 0.02, 'liso', NICHO);
    // end piers
    caja(X0, X0 + 0.18, y0, y1, 0.05, ZN, 'concreto', CON);
    caja(X1 - 0.35, X1, y0, y1, 0.05, ZN, 'concreto', CON);
    vs.forEach(([a, b], i) => {
      caja(a, b, y0, y1, 0.2, ZN, 'liso', OSC);
      ventana('frente', a, b, y0 + 0.04, y1 - 0.02, 0.2,
        { vidrio: tonos[f][i], marco: f === 0 && i === 2 ? 0xa9aaa5 : MARCO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1 });
      // glazed returns beside the dark niches
      if (i % 2 === 0) pano('der', 0.26, ZN - 0.06, y0 + 0.08, y1 - 0.08, b + 0.012, 'vidrio', VID);
      else pano('izq', 0.26, ZN - 0.06, y0 + 0.08, y1 - 0.08, a - 0.012, 'vidrio', VID);
    });
  }
  // white curtains, top floor
  [[11.8, 12.3], [14.65, 15.3]].forEach(([a, b]) =>
    pano('frente', a, b, 12.17, 13.45, 0.17, 'vidrio', 0xd2d2cc));
  // blinds, top floor
  for (let k = 0; k < 7; k++)
    pano('frente', 7.6, 11.15, 12.2 + k * 0.18, 12.25 + k * 0.18, 0.165, 'liso', 0xc3c9c9);
  // diagonal lattice on the last first-floor window
  for (let k = 0; k < 9; k++) {
    const a = 16.15 + k * 0.42;
    cuad([a, 3.6, 0.13], [a + 0.03, 3.6, 0.13], [a + 0.41, 4.92, 0.13], [a + 0.38, 4.92, 0.13], 'metal', 0x9aa39c);
    cuad([a + 0.38, 3.6, 0.12], [a + 0.41, 3.6, 0.12], [a + 0.03, 4.92, 0.12], [a, 4.92, 0.12], 'metal', 0x9aa39c);
  }

  // ---------- recessed semi-basement with grilles ----------
  const bajos = [[3.9, 7.4, BLANCO], [7.8, 11.2, BLANCO], [11.7, 15.9, 0xb9b3a2], [16.3, 20.0, BLANCO]];
  bajos.forEach(([a, b, c], i) => {
    ventana('frente', a, b, 0.65, 2.22, ZN, { vidrio: i < 2 ? 0x8d9696 : 0x3d4444, marco: i < 2 ? BLANCO : MARCO, nx: 3, ny: 1 });
    baranda('frente', a, b, 0.67, 0.62, { alto: 1.5, color: c, cada: 0.17 });
    [1.05, 1.45, 1.85].forEach(y => caja(a, b, y, y + 0.03, 0.6, 0.66, 'metal', c));
  });
  caja(X0, X0 + 0.45, 0, 2.3, 0.1, ZN, 'concreto', CON2);
  caja(X1 - 0.3, X1, 0, 2.3, 0.1, ZN, 'concreto', CON2);

  // ---------- low left wing (set back) ----------
  caja(0, X0, 0, 5.9, 2.4, ZB, 'concreto', CON);
  caja(0, X0, 2.3, 3.5, 1.9, 2.4, 'concreto', CON);
  caja(0, X0, 5.0, 5.9, 1.9, 2.4, 'concreto', CON2);
  caja(0, X0, 3.43, 3.53, 1.9, 2.1, 'liso', SILL);
  caja(0, X0, 5.86, 5.96, 1.9, 2.2, 'liso', 0x5a554d);
  caja(0, 0.2, 0, 5.0, 1.95, 2.4, 'concreto', CON);
  ventana('frente', 0.2, 3.18, 3.53, 5.0, 2.2, { vidrio: 0x4b5254, marco: MARCO, nx: 2, ny: 1 });
  caja(0.2, 3.18, 3.5, 5.0, 2.2, 2.4, 'liso', OSC);
  // service gate below the wing
  pano('frente', 0.35, 2.7, 0, 2.25, 2.38, 'metal', 0x57492f);
  baranda('frente', 0.35, 2.7, 0.02, 2.33, { alto: 2.2, color: CAFE, cada: 0.2 });

  // ---------- side facades ----------
  function lateral(cara, p) {
    const s = cara === 'izq' ? -1 : 1;
    const hueco = (a, b, y0, y1, nx) => {
      ventana(cara, a, b, y0, y1, p, { vidrio: 0x66757a, marco: MARCO, nx: nx, ny: 1 });
      caja(Math.min(p, p + s * 0.12), Math.max(p, p + s * 0.12), y0 - 0.12, y0, a - 0.12, b + 0.12, 'liso', 0x5d574e);
    };
    hueco(3.7, 5.4, 14.75, 15.95, 1);
    hueco(8.6, 10.8, 14.7, 15.9, 2);
    [13.0, 10.15, 7.3].forEach(y => hueco(4.3, 6.6, y, y + 0.62, 2));
  }
  lateral('izq', X0);
  lateral('der', X1);

  // back of the front block, either side of the connecting neck
  for (let f = 0; f < 4; f++) {
    const y = 3.7 + f * 2.85;
    ventana('fondo', 4.2, 8.0, y, y + 1.3, ZB, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    ventana('fondo', 14.4, 19.4, y, y + 1.3, ZB, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
  }

  // ---------- attic and green roof ----------
  const perfil = [[1.2, 15.9], [3.6, 18.3], [7.5, 18.1], [11.0, 16.25], [13.2, 15.1]];
  pano('frente', X0, X1, 15.1, 15.9, 1.2, 'liso', CREMA);
  for (let i = 0; i < 4; i++) {
    const [za, ya] = perfil[i], [zb, yb] = perfil[i + 1];
    cuad([X0, ya, za], [X1, ya, za], [X1, yb, zb], [X0, yb, zb], 'liso', i === 1 ? 0x3a5145 : VERDE);
    [X0, X1].forEach(x =>
      cuad([x, 15.1, za], [x, ya, za], [x, yb, zb], [x, 15.1, zb], 'concreto', CON));
  }
  // eaves gutter, lower moulding, downpipes
  caja(X0, X1, 15.82, 15.95, 1.0, 1.28, 'liso', 0x26352d);
  caja(X0, X1, 15.42, 15.5, 1.1, 1.22, 'liso', 0xb7a67e);
  [7.0, 11.0, 15.2].forEach(x => caja(x, x + 0.1, 15.1, 15.85, 1.08, 1.21, 'metal', 0x4a4032));
  caja(X0, X1, 18.24, 18.36, 3.5, 3.72, 'liso', 0x263c31);

  // dormers
  [[5.5, 7.4], [9.0, 11.1], [13.5, 15.7], [17.15, 19.0]].forEach(([a, b]) => {
    caja(a, b, 16.6, 17.45, 2.0, 2.95, 'liso', 0xa9a797);
    caja(a - 0.08, b + 0.08, 17.43, 17.53, 1.9, 3.0, 'liso', VERDE);
    ventana('frente', a + 0.12, b - 0.12, 16.75, 17.4, 2.0, { vidrio: 0x6e7c80, marco: 0x4a4b48, nx: 2, ny: 1 });
  });

  // chimneys with side flue openings
  [[7.55, 8.25], [16.35, 17.05]].forEach(([a, b]) => {
    caja(a, b, 15.9, 19.6, 1.9, 3.0, 'concreto', 0xc0bbae);
    pano('izq', 2.25, 2.6, 19.05, 19.35, a - 0.01, 'liso', 0x24211f);
    pano('der', 2.25, 2.6, 19.05, 19.35, b + 0.01, 'liso', 0x24211f);
  });
  caja(13.6, 14.15, 17.9, 19.1, 4.4, 5.0, 'concreto', 0xc0bbae);
  pano('frente', 13.75, 14.0, 18.7, 18.95, 4.39, 'liso', 0x24211f);
  caja(10.7, 11.3, 17.9, 18.7, 5.0, 5.6, 'concreto', 0xc0bbae);

  // antennas
  caja(3.4, 3.46, 18.1, 20.95, 3.7, 3.76, 'metal', 0x4c4c4c);
  caja(2.7, 4.5, 20.6, 20.64, 3.71, 3.75, 'metal', 0x4c4c4c);
  caja(3.0, 4.1, 19.9, 19.94, 3.71, 3.75, 'metal', 0x4c4c4c);
  for (let k = 0; k < 6; k++)
    caja(2.75 + k * 0.32, 2.78 + k * 0.32, 20.61, 20.64, 3.3, 4.16, 'metal', 0x5c5c5c);
  caja(15.4, 15.44, 18.1, 19.9, 4.0, 4.04, 'metal', 0x4c4c4c);

  // ---------- entrance portal on the right ----------
  caja(X1, 24.1, 2.15, 3.1, 0.25, 0.8, 'concreto', 0xc2bdae);
  caja(23.25, 24.1, 0, 2.15, 0.3, 0.8, 'concreto', CON);
  aviso('frente', 20.75, 23.8, 2.64, 3.02, 0.235, 'EDIFICIO CHESTAL', { fondo: 0xc2bdae, tinta: 0x2b2824 });
  aviso('frente', 21.5, 23.0, 2.24, 2.62, 0.235, '18-45', { fondo: 0xc2bdae, tinta: 0x2b2824 });
  [20.4, 21.3, 22.2, 23.15].forEach(x => caja(x, x + 0.1, 0, 2.15, 0.46, 0.56, 'metal', CAFE));
  caja(X1, 23.25, 0, 0.4, 0.48, 0.54, 'metal', CAFE);
  caja(X1, 23.25, 1.0, 1.08, 0.47, 0.55, 'metal', CAFE);
  baranda('frente', X1, 23.25, 0.02, 0.51, { alto: 2.13, color: 0x4a3f2c, cada: 0.16 });
  baranda('frente', X1, 24.1, 3.1, 0.5, { alto: 2.2, color: 0x1f2022, cada: 0.17 });

  // ---------- connecting neck ----------
  caja(8.8, 13.5, 0, 12.2, ZB, 18.95, 'concreto', CON2);
  for (let f = 0; f < 4; f++) {
    const y = 1.2 + f * 2.85;
    ventana('izq', 14.6, 17.4, y, y + 1.3, 8.8, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('der', 14.6, 17.4, y, y + 1.3, 13.5, { vidrio: VID, marco: MARCO, nx: 2 });
  }

  // ---------- rear block ----------
  const RX0 = 0.15, RX1 = 24.0, RZ0 = 18.9, RZ1 = 38.6, RH = 14.0;
  caja(RX0, RX1, 0, RH, RZ0, RZ1, 'concreto', CON);
  caja(RX0, RX1, RH, RH + 0.5, RZ0, RZ0 + 0.2, 'concreto', CON);
  caja(RX0, RX1, RH, RH + 0.5, RZ1 - 0.2, RZ1, 'concreto', CON);
  caja(RX0, RX0 + 0.2, RH, RH + 0.5, RZ0 + 0.2, RZ1 - 0.2, 'concreto', CON);
  caja(RX1 - 0.2, RX1, RH, RH + 0.5, RZ0 + 0.2, RZ1 - 0.2, 'concreto', CON);
  techo(RX0 + 0.2, RX1 - 0.2, RZ0 + 0.2, RZ1 - 0.2, RH + 0.02, 'liso', 0x77766f);
  caja(9.5, 14.5, RH, RH + 2.3, 26, 31, 'concreto', CON2);
  const op = { vidrio: VID, marco: MARCO, nx: 2, ny: 1 };
  rejilla(RX0 + 0.4, RX1 - 0.4, 0.4, 13.7, 6, 5, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, RZ1, op);
    if (b < 8.7 || a > 13.6) ventana('frente', a, b, c, d, RZ0, op);
  }, { margenX: 0.3, margenY: 0.6 });
  rejilla(RZ0 + 0.6, RZ1 - 0.6, 0.4, 13.7, 4, 5, (a, b, c, d) => {
    ventana('izq', a, b, c, d, RX0, op);
    ventana('der', a, b, c, d, RX1, op);
  }, { margenX: 0.9, margenY: 0.6 });
}
