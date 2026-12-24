export const medidas = { ancho: 23.7, fondo: 9.1, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e3de, BLANCO2 = 0xd2d1cb, TEJA = 0x87432f, TEJA2 = 0x65301f;
  const LADR = 0x8f4b35, MARRON = 0x69402f, MARRON2 = 0x49291f, REJA = 0xd9dcdc;
  const VID = 0x35424a, GRIS = 0x8d8b85;
  const ZB = 8.92, ZI = 5.82;      // back planes
  const Y1 = 2.9, Y2 = 6.0;        // mansard base and top
  const Z1 = 1.5, Z2 = 3.0;        // mansard depth
  const zAt = y => Z1 + (y - Y1) * (Z2 - Z1) / (Y2 - Y1);

  // ---------- main volumes ----------
  caja(0, 3.2, 0, Y1, Z1, ZI, 'liso', BLANCO);
  caja(3.2, 23.7, 0, Y1, Z1, ZB, 'liso', BLANCO);
  caja(0, 3.2, Y1, Y2, Z2, ZI, 'liso', BLANCO);
  caja(3.2, 23.7, Y1, Y2, Z2, ZB, 'liso', BLANCO);

  // ---------- roof ----------
  techo(0.2, 3.2, Z2, ZI, Y2 + 0.02, 'concreto', GRIS);
  techo(3.2, 23.5, Z2, ZB, Y2 + 0.02, 'concreto', GRIS);
  caja(0, 23.7, Y2, Y2 + 0.15, Z2 - 0.08, Z2 + 0.15, 'liso', TEJA2);
  caja(0, 3.2, Y2, Y2 + 0.2, ZI - 0.15, ZI, 'liso', BLANCO2);
  caja(3.2, 23.7, Y2, Y2 + 0.2, ZB - 0.15, ZB, 'liso', BLANCO2);
  caja(3.2, 3.35, Y2, Y2 + 0.2, ZI, ZB, 'liso', BLANCO2);
  caja(8.6, 9.4, Y2, Y2 + 0.45, 5.6, 6.4, 'ladrillo', LADR);
  caja(18.2, 19.6, Y2, Y2 + 0.35, 5.4, 6.8, 'metal', 0xa9adad);

  // ---------- white party walls following the mansard profile ----------
  const medianera = (a, b, back) => {
    const zf = 1.25, zt = 2.72, yt = 6.25;
    caja(a, b, 0, Y1, zf, Z1 + 0.1, 'liso', BLANCO);
    caja(a, b, Y1, yt, Z2, back, 'liso', BLANCO);
    for (const x of [a, b])
      cuad([x, Y1, zf], [x, Y1, Z2], [x, yt, Z2], [x, yt, zt], 'liso', BLANCO);
    inclinado(a, b, Y1, zf, yt, zt, 'liso', BLANCO);
    techo(a, b, zt, Z2, yt, 'liso', BLANCO2);
  };
  medianera(0, 0.22, ZI);
  medianera(11.4, 11.65, ZB);
  medianera(23.48, 23.7, ZB);

  // ---------- red tile mansard with dormer windows ----------
  const tramos = [
    [0.22, 11.4, [[1.4, 3.5], [4.8, 6.9], [8.2, 10.3]]],
    [11.65, 23.48, [[12.9, 15.0], [16.5, 18.6], [20.1, 22.2]]]
  ];
  for (const [a, b, vs] of tramos) {
    inclinado(a, b, Y1, Z1, Y2, Z2, 'liso', TEJA);
    // horizontal tile courses
    for (let i = 1; i < 10; i++) {
      const y = Y1 + i * 0.31, z = zAt(y);
      caja(a, b, y - 0.03, y + 0.02, z - 0.05, z + 0.06, 'liso', TEJA2);
    }
    // vertical tile joints
    const n = Math.round((b - a) / 0.42);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      inclinado(x - 0.025, x + 0.025, Y1, Z1 - 0.025, Y2, Z2 - 0.025, 'liso', TEJA2);
    }
    // eaves band
    caja(a, b, Y1 - 0.25, Y1 + 0.04, Z1 - 0.2, Z1 + 0.05, 'liso', BLANCO);
    // dormers
    for (const [v0, v1] of vs) {
      caja(v0 - 0.14, v1 + 0.14, 3.45, 5.1, 1.62, 2.95, 'liso', BLANCO);
      caja(v0 - 0.22, v1 + 0.22, 5.1, 5.2, 1.52, 2.8, 'liso', BLANCO2);
      ventana('frente', v0, v1, 3.62, 4.98, 1.62, {vidrio: VID, marco: 0xf0f0ec, nx: 3, ny: 1});
    }
  }

  // ---------- left unit: front garden, white railing, planter ----------
  // ground floor windows and entrance behind the railing
  for (const [v0, v1] of [[0.9, 3.5], [4.5, 7.0]]) {
    ventana('frente', v0, v1, 0.85, 2.35, Z1, {vidrio: VID, marco: 0xf2f2ee, nx: 5, ny: 3});
    caja(v0 - 0.1, v1 + 0.1, 0.72, 0.82, Z1 - 0.12, Z1 + 0.02, 'liso', BLANCO2);
  }
  caja(8.0, 9.1, 0, 2.25, Z1 - 0.06, Z1 + 0.02, 'liso', MARRON);
  ventana('frente', 9.2, 9.8, 0.1, 2.25, Z1, {vidrio: VID, marco: 0xf2f2ee, ny: 4});
  // brick piers and low wall
  caja(0, 0.35, 0, 2.65, 0, Z1, 'ladrillo', LADR);
  caja(0, 0.4, 2.65, 2.75, 0, Z1, 'liso', BLANCO2);
  caja(0.35, 7.5, 0, 0.6, 0.02, 0.24, 'ladrillo', LADR);
  caja(7.5, 7.8, 0, 2.5, 0, 0.3, 'ladrillo', LADR);
  caja(9.3, 9.6, 0, 2.5, 0, 0.3, 'ladrillo', LADR);
  caja(9.6, 11.4, 0, 0.6, 0.02, 0.24, 'ladrillo', LADR);
  caja(11.4, 11.65, 0, 2.75, 0, 1.3, 'liso', BLANCO);
  techo(0.35, 11.4, 0.2, Z1, 0.04, 'concreto', 0x9b8d80);
  const barras = (a, b, y0, y1) => {
    const n = Math.round((b - a) / 0.16);
    for (let i = 0; i < n; i++) {
      const x = a + (b - a) * (i + 0.5) / n;
      caja(x - 0.035, x + 0.035, y0, y1, 0.1, 0.15, 'metal', REJA);
    }
    for (const y of [y0 + 0.08, (y0 + y1) / 2, y1 - 0.08])
      caja(a, b, y - 0.03, y + 0.03, 0.09, 0.17, 'metal', REJA);
  };
  barras(0.35, 7.5, 0.58, 2.4);
  barras(7.8, 9.3, 0, 2.3);
  barras(9.6, 11.4, 0.58, 2.4);
  // brick planter with white coping
  caja(0.3, 7.3, 0, 0.5, -0.95, 0.05, 'ladrillo', LADR);
  caja(0.25, 7.35, 0.5, 0.58, -1.0, -0.82, 'liso', BLANCO);
  caja(0.25, 0.43, 0.5, 0.58, -0.82, 0.02, 'liso', BLANCO);
  caja(7.17, 7.35, 0.5, 0.58, -0.82, 0.02, 'liso', BLANCO);
  techo(0.43, 7.17, -0.82, 0.02, 0.52, 'liso', 0x42512c);

  // ---------- right unit: brown garage fronts ----------
  caja(11.65, 23.7, 0, 2.6, 0.16, Z1, 'liso', BLANCO);
  caja(11.65, 23.7, 2.6, 2.78, 0, Z1, 'liso', MARRON2);
  for (const [a, b] of [[11.65, 11.95], [15.6, 15.85], [19.5, 19.8], [21.0, 21.25], [23.4, 23.7]])
    caja(a, b, 0, 2.6, 0, 0.2, 'liso', BLANCO);
  const porton = (a, b, hojas) => {
    pano('frente', a, b, 0, 2.6, 0.14, 'liso', MARRON2);
    rejilla(a, b, 0.05, 2.58, hojas, 4, (x0, x1, y0, y1) => {
      caja(x0, x1, y0, y1, 0.09, 0.17, 'liso', MARRON);
    }, {margenX: 0.03, margenY: 0.025});
  };
  porton(11.95, 15.6, 4);
  porton(15.85, 19.5, 4);
  // pedestrian door
  caja(19.8, 21.0, 0, 2.2, 0.1, 0.18, 'liso', MARRON);
  caja(20.8, 20.86, 0.95, 1.25, 0.04, 0.12, 'metal', 0xb8b8b4);
  ventana('frente', 19.88, 20.92, 2.24, 2.55, 0.16, {vidrio: VID, marco: MARRON2});
  // service window beside the door
  ventana('frente', 21.6, 23.05, 1.0, 2.2, 0.16, {vidrio: VID, marco: 0xf2f2ee, nx: 4, ny: 2});
  caja(21.25, 23.4, 0, 0.45, 0.08, 0.2, 'ladrillo', LADR);

  // ---------- back ----------
  ventana('fondo', 0.9, 2.4, 3.8, 5.1, ZI, {vidrio: VID, marco: 0xe8e8e4, nx: 2});
  for (const x of [4.6, 8.2, 12.8, 16.6, 20.4]) {
    ventana('fondo', x, x + 1.9, 3.8, 5.1, ZB, {vidrio: VID, marco: 0xe8e8e4, nx: 2});
    ventana('fondo', x, x + 1.9, 0.9, 2.2, ZB, {vidrio: VID, marco: 0xe8e8e4, nx: 2});
  }
}
