export const medidas = { ancho: 30.8, fondo: 39.9, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e5e8, C = 0xe0d2a6, BR = 0x51382f, LAD = 0x96402f;
  const MARCO = 0x3a322c, VID = 0x8f9a9e, ROOF = 0x8b8a86, BAR = 0xd4d5d4;
  const R = 14.3, T = 15.2, PISO = 2.7, S0 = 1.7, H = 1.45, V = 3.4;
  const sill = i => S0 + PISO * i;

  // ---------- massing ----------
  caja(0, 23.2, 0, R, 0.6, 18.5, 'liso', W);        // front block
  caja(20, 24.7, 0, R, 6.6, 18.5, 'liso', W);       // stepped side block
  caja(0, 20.5, 0, R, 18.5, 25, 'liso', W);         // link behind the entrance court
  caja(8, 30.7, 0, R, 25, 39.8, 'liso', W);         // rear wing
  caja(0, 20.5, V, T, 0, 0.6, 'liso', W);           // upper floors overhanging the ground floor
  cuad([0, V, 0], [20.5, V, 0], [20.5, V, 0.6], [0, V, 0.6], 'liso', 0xc9c3b0);
  caja(21.9, 23.5, 0, T + 0.15, 0.3, 3.6, 'liso', W); // corner bay

  // roof surfaces
  techo(0.1, 23.1, 0.7, 18.5, R + 0.02, 'concreto', ROOF);
  techo(23.1, 24.6, 6.7, 18.4, R + 0.02, 'concreto', ROOF);
  techo(0.1, 20.4, 18.5, 25, R + 0.02, 'concreto', ROOF);
  techo(8.1, 30.6, 25, 39.7, R + 0.02, 'concreto', ROOF);

  // parapets
  const P = (x0, x1, z0, z1, c) => caja(x0, x1, R, T, z0, z1, 'liso', c === undefined ? W : c);
  P(20.5, 21.9, 0.6, 0.8, C);
  P(23.0, 23.2, 3.6, 6.6, C);
  P(23.0, 24.7, 6.6, 6.8);
  P(24.5, 24.7, 6.8, 18.5);
  P(20.3, 24.5, 18.3, 18.5);
  P(20.3, 20.5, 18.5, 25);
  P(20.3, 30.7, 25, 25.2);
  P(30.5, 30.7, 25.2, 39.8);
  P(8, 30.5, 39.6, 39.8);
  P(8, 8.2, 25, 39.6);
  P(0, 8, 24.8, 25);
  P(0, 0.2, 0.6, 24.8);

  // ---------- main facade: coloured vertical strips ----------
  const strip = (a0, a1, c) => {
    pano('frente', a0, a1, V, T, -0.02, 'liso', c);
    pano('frente', a0, a1, 0.45, V, 0.58, 'liso', c);
  };
  strip(0, 1.0, BR);
  strip(2.75, 3.8, C);
  strip(7.4, 8.3, C);
  strip(11.9, 12.8, C);
  pano('frente', 19.2, 20.5, V, T, -0.02, 'liso', C);
  pano('der', 0, 0.6, V, T, 20.52, 'liso', C);
  pano('frente', 19.2, 21.9, 0.45, V, 0.58, 'liso', C);
  pano('frente', 20.5, 21.9, V, T, 0.58, 'liso', C);
  // sloping foot of the cream pier
  inclinado(20.3, 21.85, 0.45, 0.32, 0.8, 0.58, 'liso', C);
  caja(20.3, 21.85, 0, 0.45, 0.32, 0.6, 'liso', C);

  // ---------- main facade: windows ----------
  const win = (cara, a0, a1, i, p, nx) => {
    if (i === 0) {
      ventana(cara, a0, a1, S0, S0 + H, p, {
        vidrio: 0x70777b, marco: MARCO, nx: Math.max(2, Math.round((a1 - a0) / 0.4)), ny: 2, grosor: 0.05
      });
    } else {
      ventana(cara, a0, a1, sill(i), sill(i) + H, p, { vidrio: VID, marco: MARCO, nx: nx || 1, ny: 1 });
    }
  };
  const bays = [
    [1.3, 2.5, 1], [4.0, 5.45, 2], [5.75, 7.2, 2],
    [8.5, 9.95, 2], [10.25, 11.7, 2], [13.05, 15.85, 2], [16.15, 18.95, 2]
  ];
  for (let i = 0; i < 5; i++) {
    for (const b of bays) win('frente', b[0], b[1], i, i === 0 ? 0.6 : 0, b[2]);
    // wrap-around corner window
    win('frente', 22.15, 23.5, i, 0.3, 1);
    win('der', 0.3, 3.1, i, 23.5, 2);
    caja(23.43, 23.57, sill(i), sill(i) + H, 0.23, 0.37, 'metal', MARCO);
  }
  // fine construction joints between paired bays
  for (const x of [5.6, 10.1, 16.0]) pano('frente', x - 0.015, x + 0.015, V, T, -0.01, 'liso', 0xb9babc);

  // small green address plate
  pano('der', 1.3, 1.85, 3.75, 4.0, 23.52, 'liso', 0x2f6b4c);

  // ---------- right side, front block ----------
  pano('der', 3.6, 6.6, 0.45, T, 23.22, 'liso', C);
  for (let i = 0; i < 5; i++) {
    ventana('der', 5.75, 6.3, sill(i) + 0.3, sill(i) + 1.15, 23.22, { vidrio: 0x5d666b, marco: MARCO });
    win('der', 7.3, 9.95, i, 24.7, 2);
    win('der', 10.35, 13.0, i, 24.7, 2);
    win('der', 15.0, 17.7, i, 24.7, 2);
    win('fondo', 21.4, 23.8, i, 18.5, 2);
  }
  pano('der', 13.35, 14.6, 0.45, T, 24.72, 'liso', C);

  // ---------- entrance court ----------
  for (let i = 0; i < 6; i++) {
    caja(20.5, 25.6 - i * 0.4, i * 0.17, (i + 1) * 0.17, 19.8, 23.8, 'concreto', 0xb59f84);
  }
  caja(20.5, 25.8, 0, 1.25, 19.5, 19.8, 'ladrillo', LAD);
  caja(20.5, 25.8, 0, 1.25, 23.8, 24.1, 'ladrillo', LAD);
  ventana('der', 20.5, 23.1, 1.02, 3.2, 20.5, { vidrio: 0x5d686d, marco: MARCO, nx: 4, ny: 1 });
  caja(20.5, 22.3, 3.4, 3.65, 19.8, 23.8, 'liso', C);
  cuad([20.5, 3.4, 19.8], [22.3, 3.4, 19.8], [22.3, 3.4, 23.8], [20.5, 3.4, 23.8], 'liso', C);
  pano('der', 18.5, 19.7, 0.45, T, 20.52, 'liso', C);
  for (let i = 1; i < 5; i++) {
    win('der', 20.1, 21.7, i, 20.5, 2);
    win('der', 22.1, 23.7, i, 20.5, 2);
  }

  // ---------- rear wing, face towards the main street ----------
  pano('frente', 26.3, 28.3, 0.45, T, 24.98, 'liso', C);
  for (let i = 0; i < 5; i++) {
    win('frente', 28.7, 30.7, i, 25, 2);
    if (i > 0) win('frente', 22.0, 25.2, i, 25, 2);
    win('der', 25, 27.5, i, 30.7, 2);
    caja(30.63, 30.77, sill(i), sill(i) + H, 24.93, 25.07, 'metal', MARCO);
    // right face of the wing
    win('der', 29.5, 31.5, i, 30.7, 2);
    win('der', 31.9, 33.9, i, 30.7, 2);
    win('der', 35.3, 37.1, i, 30.7, 2);
    win('der', 37.5, 39.3, i, 30.7, 2);
  }
  pano('der', 27.8, 29.2, 0.45, T, 30.72, 'liso', C);
  pano('der', 34.15, 35.05, 0.45, T, 30.72, 'liso', C);

  // ---------- back ----------
  for (const x of [12.9, 18.3, 23.7]) pano('fondo', x, x + 0.9, 0.45, T, 39.82, 'liso', C);
  const back = [[8.6, 10.4], [10.8, 12.6], [14.1, 15.9], [16.3, 18.0], [19.5, 21.2], [21.6, 23.4], [24.9, 27.2], [27.7, 30.0]];
  for (let i = 0; i < 5; i++) {
    for (const b of back) {
      ventana('fondo', b[0], b[1], sill(i), sill(i) + H, 39.8, { vidrio: VID, marco: MARCO, nx: 2 });
    }
    ventana('fondo', 1.2, 3.6, sill(i), sill(i) + H, 25, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('fondo', 4.4, 6.8, sill(i), sill(i) + H, 25, { vidrio: VID, marco: MARCO, nx: 2 });
    for (const z of [27, 31, 35]) {
      ventana('izq', z, z + 2.2, sill(i), sill(i) + H, 8, { vidrio: VID, marco: MARCO, nx: 2 });
    }
  }

  // ---------- brick plinth ----------
  const B = 0.45;
  caja(0, 20.3, 0, B, 0.5, 0.6, 'ladrillo', LAD);
  caja(21.85, 23.58, 0, B, 0.22, 0.3, 'ladrillo', LAD);
  caja(23.5, 23.58, 0, B, 0.3, 3.6, 'ladrillo', LAD);
  caja(23.2, 23.28, 0, B, 3.6, 6.6, 'ladrillo', LAD);
  caja(23.2, 24.78, 0, B, 6.52, 6.6, 'ladrillo', LAD);
  caja(24.7, 24.78, 0, B, 6.6, 18.5, 'ladrillo', LAD);
  caja(20.5, 30.76, 0, B, 24.92, 25, 'ladrillo', LAD);
  caja(30.7, 30.77, 0, B, 25, 39.8, 'ladrillo', LAD);

  // ---------- rooftop ----------
  // dark glazed attic over the left part of the main facade
  caja(0.2, 9.2, R, 16.45, 1.0, 9.5, 'liso', 0x55514d);
  ventana('frente', 0.4, 9.0, 15.0, 16.35, 1.0, { vidrio: 0x5a666d, marco: 0x35322f, nx: 9, ny: 1 });
  ventana('der', 1.2, 9.3, 14.6, 16.35, 9.2, { vidrio: 0x5a666d, marco: 0x35322f, nx: 7, ny: 1 });
  caja(0.05, 9.5, 16.45, 16.6, 0.6, 9.8, 'metal', 0x3e3b39);
  // lift and stair housings
  caja(13.5, 17.5, R, 17, 11.5, 16, 'liso', C);
  caja(13.4, 17.6, 17, 17.15, 11.4, 16.1, 'concreto', ROOF);
  caja(23.5, 27.5, R, 16.8, 32, 36.5, 'liso', C);
  // terrace room and pergola on the rear wing
  caja(21.5, 26.5, R, 16.4, 26.2, 30, 'liso', 0x5a5550);
  ventana('frente', 21.7, 26.3, 14.6, 16.25, 26.2, { vidrio: 0x5a666d, marco: 0x35322f, nx: 5 });
  ventana('der', 26.4, 29.8, 14.6, 16.25, 26.5, { vidrio: 0x5a666d, marco: 0x35322f, nx: 4 });
  caja(21.3, 26.8, 16.4, 16.52, 25.9, 30.2, 'metal', 0x3e3b39);
  for (const z of [26.4, 29.8]) caja(29.4, 29.5, R, 16.3, z, z + 0.1, 'metal', 0x3e3b39);
  for (let k = 0; k < 8; k++) {
    const z = 26.4 + k * 0.486;
    caja(26.5, 29.6, 16.3, 16.4, z, z + 0.1, 'metal', 0x3e3b39);
  }
  caja(29.4, 29.5, 16.2, 16.3, 26.4, 29.9, 'metal', 0x3e3b39);
  // terrace railing on the stepped side block
  baranda('der', 9, 18.3, T, 24.6, { alto: 0.45, color: 0x45413d, cada: 0.6 });
  // thin posts at the corner
  caja(19.3, 19.37, T, 16.1, 0.2, 0.27, 'metal', 0x2e2c2b);
  caja(21.2, 21.27, T, 16.1, 0.66, 0.73, 'metal', 0x2e2c2b);
  caja(23.3, 23.37, T + 0.15, 16.2, 0.45, 0.52, 'metal', 0x2e2c2b);
}
