export const medidas = { ancho: 10.9, fondo: 35.3, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb02a30, ROJO2 = 0x98242a, BLANCO = 0xd9d5ca, CREMA = 0xc9c2b0;
  const GRIS = 0xa7a196, NEGRO = 0x1d1d20, MARCO = 0x26262a, VID = 0x5d6f7c;
  const AMAR = 0xe0a820, PERS = 0xd5d3cb, TOP = 11.75;

  // ---------- main volumes ----------
  caja(0, 10.9, 2.8, TOP - 0.25, 0.4, 17.8, 'concreto', GRIS);
  caja(0, 10.9, 2.8, TOP, 0, 0.4, 'liso', ROJO);
  caja(4.9, 10.9, 0, 2.8, 1.0, 17.8, 'liso', BLANCO);
  caja(0, 4.9, 0, 2.8, 6, 17.8, 'concreto', GRIS);
  caja(5.6, 10.9, 0, TOP - 0.25, 17.8, 22.3, 'concreto', GRIS);
  caja(0, 10.9, 0, TOP - 0.25, 22.3, 35.15, 'concreto', GRIS);

  // ---------- projecting facade body ----------
  const X0 = 1.15, X1 = 9.95;
  const bandas = [[2.8, 4.1], [5.45, 6.8], [8.15, 9.5], [10.85, TOP]];
  for (const b of bandas) caja(X0, X1, b[0], b[1], -0.5, 0, 'liso', ROJO);
  // soffits
  cuad([0, 2.79, 0], [10.9, 2.79, 0], [10.9, 2.79, 6], [0, 2.79, 6], 'liso', CREMA);
  cuad([X0, 2.79, -0.5], [X1, 2.79, -0.5], [X1, 2.79, 0], [X0, 2.79, 0], 'liso', ROJO2);

  // window strips: wide+narrow | narrow+wide+narrow | narrow+wide
  const grupos = [
    [[1.25, 3.2, 1], [3.2, 3.8, 0]],
    [[4.1, 4.7, 0], [4.7, 6.65, 1], [6.65, 7.2, 0]],
    [[7.5, 8.05, 0], [8.05, 9.85, 1]]
  ];
  const pisos = [[4.1, 5.45], [6.8, 8.15], [9.5, 10.85]];
  pisos.forEach(function (p, k) {
    const y0 = p[0], y1 = p[1];
    caja(X0, X1, y0, y1, -0.34, 0, 'liso', NEGRO);
    caja(X0 - 0.05, X1 + 0.05, y0 - 0.05, y0 + 0.03, -0.56, 0, 'metal', NEGRO);
    cuad([X0, y1 - 0.01, -0.5], [X1, y1 - 0.01, -0.5], [X1, y1 - 0.01, -0.3], [X0, y1 - 0.01, -0.3], 'liso', ROJO2);
    grupos.forEach(function (g, gi) {
      g.forEach(function (w) {
        let v = w[2] ? VID : 0x46525b;
        if (k === 0) v = w[2] ? PERS : 0x8d9292;
        if (k === 1 && w[2]) v = gi === 1 ? 0x9a9184 : 0x8e9698;
        if (k === 2 && gi === 0 && w[2]) v = 0x4d86a5;
        if (k === 2 && gi === 2 && w[2]) v = 0xa9aca6;
        ventana('frente', w[0], w[1], y0 + 0.05, y1 - 0.04, -0.34, { vidrio: v, marco: MARCO, grosor: 0.055, saliente: 0.06 });
      });
    });
  });
  // blinds, second storey left
  for (let i = 1; i < 9; i++) {
    const y = 4.18 + i * 0.135;
    pano('frente', 1.32, 3.13, y, y + 0.02, -0.39, 'liso', 0xa5a49e);
  }
  // window lettering
  aviso('frente', 4.8, 6.55, 4.75, 5.3, -0.39, 'Mac Solutions', { fondo: 0xd5d3cb, tinta: 0x333338 });
  aviso('frente', 8.15, 9.75, 4.75, 5.3, -0.39, 'Mac Solutions', { fondo: 0xd5d3cb, tinta: 0x333338 });

  // apple logo and red-band sign
  const lx = 6.45, ly = 3.42, lz = -0.52;
  caja(lx - 0.24, lx + 0.24, ly - 0.17, ly + 0.15, -0.56, -0.5, 'liso', NEGRO);
  caja(lx - 0.17, lx + 0.17, ly - 0.25, ly + 0.2, -0.56, -0.5, 'liso', NEGRO);
  cuad([lx - 0.02, ly + 0.2, lz], [lx + 0.05, ly + 0.2, lz], [lx + 0.16, ly + 0.38, lz], [lx + 0.03, ly + 0.33, lz], 'liso', NEGRO);
  aviso('frente', 6.85, 8.4, 3.42, 3.7, -0.52, 'Authentic', { fondo: ROJO, tinta: 0x241416 });
  aviso('frente', 6.85, 8.4, 3.14, 3.42, -0.52, 'Service', { fondo: ROJO, tinta: 0x241416 });

  // ---------- ground floor: garage ramp ----------
  caja(0, 0.2, 0, 2.8, 0.4, 6, 'liso', BLANCO);
  caja(0, 0.55, 0, 2.8, 0, 0.4, 'liso', BLANCO);
  caja(0.1, 0.5, 0, 2.8, -0.04, 0, 'liso', AMAR);
  for (let i = 0; i < 4; i++) {
    const y = 0.08 + i * 0.27;
    cuad([0.1, y, -0.05], [0.5, y + 0.2, -0.05], [0.5, y + 0.33, -0.05], [0.1, y + 0.13, -0.05], 'liso', NEGRO);
  }
  techo(0.2, 3.4, 0.05, 6, 0.03, 'concreto', 0x4a4845);
  techo(3.4, 4.9, 0.05, 6, 0.04, 'concreto', 0x8a7d74);
  pano('frente', 0.2, 3.4, 0, 2.5, 5.98, 'liso', 0x151517);
  pano('der', 0.05, 6, 0, 0.45, 0.57, 'liso', NEGRO);
  ventana('frente', 3.6, 4.6, 0.05, 2.2, 6, { vidrio: 0x30383d, marco: MARCO, nx: 2 });
  // guard wall between ramp and pedestrian access
  caja(3.4, 3.55, 0, 1.0, 0.5, 6, 'liso', BLANCO);
  pano('izq', 0.5, 6, 0, 0.42, 3.39, 'liso', NEGRO);
  pano('izq', 0.5, 6, 0.42, 0.5, 3.385, 'liso', AMAR);
  caja(3.37, 3.58, 0, 0.35, 0.3, 0.5, 'liso', AMAR);
  baranda('izq', 0.6, 5.9, 1.0, 3.47, { alto: 0.35, color: NEGRO, cada: 1.2 });

  // ---------- ground floor: craft shop ----------
  // side display facing the access
  ventana('izq', 1.15, 3.6, 0.45, 2.1, 4.9, { vidrio: 0x54483f, marco: MARCO, nx: 3 });
  aviso('izq', 1.15, 3.6, 2.16, 2.7, 4.88, 'CAFETERIA PAPELERIA', { fondo: 0x1c2440, tinta: 0xe8dc60 });
  // front display
  caja(4.9, 7.0, 0, 0.36, 0.92, 1.0, 'liso', BLANCO);
  ventana('frente', 4.95, 7.0, 0.4, 2.15, 1.0, { vidrio: 0x5b4a40, marco: MARCO, nx: 3, ny: 2 });
  const tonos = [0xa0483c, 0xc28a3c, 0x6d7a4a, 0x8c5a78, 0xb9a27c, 0x47707a];
  rejilla(5.1, 6.9, 0.55, 1.15, 6, 2, function (a0, a1, y0, y1, i, j) {
    pano('frente', a0, a1, y0, y1, 0.95, 'liso', tonos[(i * 2 + j * 3) % 6]);
  }, { margenX: 0.07, margenY: 0.05 });
  aviso('frente', 4.95, 7.95, 2.46, 2.76, 0.94, 'ARTESANIAS', { fondo: 0xb8aa58, tinta: 0x4a3a1c });
  aviso('frente', 4.95, 7.95, 2.18, 2.46, 0.94, 'Lana Lana Cuero Cuero', { fondo: 0xc6b965, tinta: 0x3c2f18 });
  // open door
  pano('frente', 7.08, 7.95, 0, 2.15, 0.97, 'liso', 0x17161a);
  caja(7.02, 7.09, 0, 2.17, 0.92, 1.0, 'metal', MARCO);
  // white pier, barred door and barred window
  caja(7.98, 8.24, 0, 2.8, 0.85, 1.0, 'liso', BLANCO);
  ventana('frente', 8.27, 9.0, 0.03, 2.3, 1.0, { vidrio: 0x3b3a38, marco: MARCO });
  for (let i = 0; i < 6; i++) {
    const x = 8.35 + i * 0.112;
    caja(x, x + 0.025, 0.04, 2.27, 0.89, 1.0, 'metal', 0x3a342f);
  }
  caja(9.0, 10.7, 0, 0.4, 0.88, 1.0, 'liso', BLANCO);
  ventana('frente', 9.05, 10.68, 0.42, 2.3, 1.0, { vidrio: 0x45423e, marco: MARCO, nx: 2 });
  for (let i = 0; i < 12; i++) {
    const x = 9.12 + i * 0.134;
    caja(x, x + 0.025, 0.42, 2.3, 0.86, 1.0, 'metal', 0x3a342f);
  }
  for (let j = 0; j < 7; j++) {
    const y = 0.5 + j * 0.28;
    caja(9.05, 10.68, y, y + 0.03, 0.85, 1.0, 'metal', 0x3a342f);
  }
  caja(10.7, 10.9, 0, 2.8, 0.4, 1.0, 'liso', BLANCO);
  // flag on the pier
  cuad([8.09, 1.55, 0.86], [8.13, 1.55, 0.86], [8.13, 2.6, 0.1], [8.09, 2.6, 0.1], 'metal', 0xc8c8c8);
  cuad([8.11, 2.6, 0.1], [8.11, 2.2, 0.39], [8.42, 1.85, 0.3], [8.42, 2.25, 0.02], 'liso', 0xe8c020);
  cuad([8.11, 2.2, 0.39], [8.11, 2.0, 0.535], [8.42, 1.65, 0.44], [8.42, 1.85, 0.3], 'liso', 0x24459a);
  cuad([8.11, 2.0, 0.535], [8.11, 1.8, 0.68], [8.42, 1.45, 0.58], [8.42, 1.65, 0.44], 'liso', 0xb82630);

  // ---------- roof ----------
  const R = TOP - 0.25;
  techo(0.1, 10.8, 0.4, 17.8, R + 0.02, 'concreto', 0x85807a);
  techo(0.1, 10.8, 22.3, 35.1, R + 0.02, 'concreto', 0x85807a);
  // side and rear parapets
  caja(0, 0.15, R, TOP, 0.4, 17.8, 'concreto', GRIS);
  caja(10.75, 10.9, R, TOP, 0.4, 35.15, 'concreto', GRIS);
  caja(0, 0.15, R, TOP, 22.3, 35.15, 'concreto', GRIS);
  caja(0.15, 10.75, R, TOP, 35.0, 35.15, 'concreto', GRIS);
  caja(0.15, 5.6, R, TOP, 17.65, 17.8, 'concreto', GRIS);
  caja(0.15, 5.6, R, TOP, 22.3, 22.45, 'concreto', GRIS);
  caja(5.6, 5.75, R, TOP, 17.8, 22.3, 'concreto', GRIS);
  // metal coping
  caja(X0, X1, TOP, TOP + 0.05, -0.52, 0, 'metal', 0x8b8886);
  caja(0, 10.9, TOP, TOP + 0.05, 0, 0.4, 'metal', 0x8b8886);
  // terrace railing: glazed on the left, open pipes on the right
  baranda('frente', 0.1, 8.7, TOP + 0.05, 0.15, { alto: 0.75, color: 0x9a9da0, vidrio: 0x74818a });
  baranda('frente', 8.7, 10.8, TOP + 0.05, 0.15, { alto: 0.75, color: 0xa5a8aa, cada: 0.7 });
  baranda('der', 0.15, 5, TOP, 10.82, { alto: 0.8, color: 0xa5a8aa, cada: 0.9 });
  // set-back rooftop room
  caja(0.15, 8.6, R, 13.0, 1.5, 9, 'liso', 0x8d8b88);
  caja(0.05, 8.75, 13.0, 13.12, 1.2, 9.1, 'metal', 0x35363a);
  cuad([0.05, 12.99, 1.2], [8.75, 12.99, 1.2], [8.75, 12.99, 1.5], [0.05, 12.99, 1.5], 'metal', 0x35363a);
  ventana('frente', 0.35, 8.4, R + 0.15, 12.9, 1.5, { vidrio: 0x56646e, marco: 0x55585b, nx: 7 });
  ventana('der', 2.0, 6.0, R + 0.15, 12.8, 8.6, { vidrio: 0x56646e, marco: 0x55585b, nx: 4 });
  // stair and tank housing at the rear
  caja(7.4, 10.4, R, 12.9, 18.2, 21.8, 'concreto', 0x99948b);

  // ---------- courtyard and rear windows ----------
  for (let k = 0; k < 4; k++) {
    const y0 = k === 0 ? 1.0 : 4.1 + (k - 1) * 2.7, y1 = y0 + 1.3;
    const o = { vidrio: VID, marco: MARCO, nx: 2 };
    ventana('fondo', 0.6, 2.5, y0, y1, 17.8, o);
    ventana('fondo', 3.1, 5.0, y0, y1, 17.8, o);
    ventana('frente', 0.6, 2.5, y0, y1, 22.3, o);
    ventana('frente', 3.1, 5.0, y0, y1, 22.3, o);
    ventana('izq', 19.0, 21.1, y0, y1, 5.6, o);
    ventana('fondo', 0.9, 3.5, y0, y1, 35.15, { vidrio: VID, marco: MARCO, nx: 3, saliente: 0.05 });
    ventana('fondo', 4.15, 6.75, y0, y1, 35.15, { vidrio: VID, marco: MARCO, nx: 3, saliente: 0.05 });
    ventana('fondo', 7.4, 10.0, y0, y1, 35.15, { vidrio: VID, marco: MARCO, nx: 3, saliente: 0.05 });
  }
}
