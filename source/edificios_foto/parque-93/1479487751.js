export const medidas = { ancho: 19, fondo: 27.7, alto: 14.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb9b7b1, MURO2 = 0xc3c0b9, JUNTA = 0x94928c, BASE = 0xd0c9ba;
  const VID = 0x4c5254, OSC = 0x24282a, MARCO = 0x2b2724, LOSA = 0x85837d;
  const filas = [[4.1, 6.0], [7.1, 9.0], [10.0, 11.8]];

  // ---------- main volumes ----------
  caja(3.2, 19, 3.2, 12.35, 0.5, 22, 'concreto', MURO);
  techo(3.2, 19, 0.5, 22, 12.37, 'concreto', LOSA);

  // wall skin with real window openings
  const bloque = (cara, a, b, y0, y1, p, g, col) => {
    if (cara === 'frente') caja(a, b, y0, y1, p, p + g, 'concreto', col);
    else caja(p, p + g, y0, y1, a, b, 'concreto', col);
  };
  const muro = (cara, a0, a1, y0, y1, p, g, cols) => {
    let y = y0;
    for (const f of filas) {
      bloque(cara, a0, a1, y, f[0], p, g, MURO);
      let a = a0;
      for (const c of cols) {
        bloque(cara, a, c[0], f[0], f[1], p, g, MURO);
        ventana(cara, c[0], c[1], f[0], f[1], p + g, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.07, nx: 2, ny: 1});
        // thin projecting sill
        if (cara === 'frente') caja(c[0] - 0.06, c[1] + 0.06, f[0] - 0.07, f[0], p - 0.05, p + g, 'concreto', MURO2);
        else caja(p - 0.05, p + g, f[0] - 0.07, f[0], c[0] - 0.06, c[1] + 0.06, 'concreto', MURO2);
        a = c[1];
      }
      bloque(cara, a, a1, f[0], f[1], p, g, MURO);
      y = f[1];
    }
    bloque(cara, a0, a1, y, y1, p, g, MURO);
  };

  // left wing, right wing, left side
  const colsIzq = [[3.65, 5.35], [6.1, 7.8]];
  const colsDer = [[14.1, 15.8], [16.5, 18.2]];
  muro('frente', 3.2, 8.2, 3.2, 12.8, 0.25, 0.25, colsIzq);
  muro('frente', 13.4, 19, 3.2, 12.8, 0.25, 0.25, colsDer);
  muro('izq', 0.25, 22, 3.2, 12.8, 3, 0.2,
    [[2.2, 3.8], [4.9, 6.5], [8.6, 10.2], [11.3, 12.9], [15, 16.6], [17.7, 19.3]]);

  // panel joints
  for (const y of [3.7, 6.55, 9.5, 12.25]) {
    pano('frente', 3.02, 8.2, y, y + 0.025, 0.238, 'liso', JUNTA);
    pano('frente', 13.4, 18.98, y, y + 0.025, 0.238, 'liso', JUNTA);
    pano('izq', 0.27, 21.98, y, y + 0.025, 2.988, 'liso', JUNTA);
  }
  for (const x of [5.72, 13.75, 16.15, 18.6]) pano('frente', x, x + 0.02, 3.2, 12.8, 0.238, 'liso', JUNTA);
  for (const z of [1.3, 4.35, 7.55, 10.75, 13.95, 17.15, 20.4]) pano('izq', z, z + 0.02, 3.2, 12.8, 2.988, 'liso', JUNTA);

  // remaining parapets
  caja(18.8, 19, 12.35, 12.8, 0.5, 22, 'concreto', MURO);
  caja(3.2, 18.8, 12.35, 12.8, 21.8, 22, 'concreto', MURO);
  // dark metal copings
  caja(3, 8.2, 12.8, 12.85, 0.22, 0.52, 'metal', 0x6d6b67);
  caja(13.4, 19, 12.8, 12.85, 0.22, 0.52, 'metal', 0x6d6b67);
  caja(3, 3.22, 12.8, 12.85, 0.52, 22, 'metal', 0x6d6b67);
  caja(18.8, 19, 12.8, 12.85, 0.52, 22, 'metal', 0x6d6b67);

  // ---------- raised central body with curtain wall ----------
  caja(8.2, 13.4, 12.35, 13.5, 0.5, 8, 'concreto', MURO);
  techo(8.2, 13.4, 0.5, 8, 13.51, 'concreto', LOSA);
  caja(8.2, 9.0, 3.2, 13.5, 0.05, 0.5, 'concreto', MURO2);
  caja(12.6, 13.4, 3.2, 13.5, 0.05, 0.5, 'concreto', MURO2);
  caja(9.0, 12.6, 12.4, 13.5, 0.05, 0.5, 'concreto', MURO2);
  caja(9.0, 12.6, 3.2, 4.0, 0.05, 0.5, 'concreto', MURO2);
  caja(8.6, 13.0, 3.72, 3.82, -0.07, 0.05, 'concreto', MURO2);
  caja(8.2, 13.4, 13.5, 13.55, 0.02, 0.5, 'metal', 0x6d6b67);
  for (const x of [8.6, 13.0]) pano('frente', x, x + 0.02, 3.85, 13.5, 0.038, 'liso', JUNTA);
  for (const y of [6.55, 9.5]) {
    pano('frente', 8.2, 9.0, y, y + 0.025, 0.038, 'liso', JUNTA);
    pano('frente', 12.6, 13.4, y, y + 0.025, 0.038, 'liso', JUNTA);
  }
  const franjas = [
    [4.0, 6.0, VID, 4], [6.0, 7.1, OSC, 2], [7.1, 9.0, VID, 4],
    [9.0, 10.0, 0x5b6366, 2], [10.0, 11.8, VID, 4], [11.8, 12.4, 0x3b4144, 2]
  ];
  for (const f of franjas)
    ventana('frente', 9.0, 12.6, f[0], f[1], 0.5, {vidrio: f[2], marco: MARCO, grosor: 0.06, saliente: 0.08, nx: f[3], ny: 1});

  // ---------- ground floor ----------
  caja(0, 3.2, 0, 3.3, 1.1, 27.4, 'concreto', BASE);
  caja(3.2, 10.4, 0, 3.2, 1.1, 22, 'concreto', BASE);
  caja(10.4, 12.8, 0, 3.2, 2.4, 22, 'concreto', 0x77736b);
  caja(12.8, 13.5, 0, 3.2, 0.6, 22, 'concreto', BASE);
  caja(13.5, 18.5, 0, 3.2, 7, 22, 'concreto', 0xa5a29a);
  caja(18.5, 19, 0, 3.2, 0.5, 22, 'concreto', BASE);
  caja(3.2, 19, 0, 3.3, 22, 27.4, 'concreto', BASE);
  techo(0, 3, 1.2, 27.4, 3.32, 'concreto', LOSA);
  techo(3, 19, 22, 27.4, 3.32, 'concreto', LOSA);

  // red tile step
  caja(3, 12.8, 0, 0.16, 0.35, 1.1, 'ladrillo', 0x9a5a48);
  caja(10.4, 12.8, 0, 0.16, 1.1, 2.4, 'ladrillo', 0x9a5a48);

  // display window 1: Panamericana screen
  ventana('frente', 0.4, 3.0, 0.5, 2.85, 1.1, {vidrio: 0x25304a, marco: MARCO, grosor: 0.07, saliente: 0.09, nx: 1, ny: 1});
  pano('frente', 0.48, 2.92, 0.58, 2.77, 1.04, 'liso', 0x1f2c55);
  aviso('frente', 1.2, 2.85, 2.42, 2.73, 1.025, 'Panamericana de Viajes', {fondo: 0x1f2c55, tinta: 0xffffff});
  pano('frente', 0.55, 2.85, 1.02, 2.36, 1.03, 'liso', 0xf0f0ee);
  cuad([0.55, 1.05, 1.02], [1.5, 1.05, 1.02], [1.3, 1.75, 1.02], [0.55, 2.1, 1.02], 'liso', 0xc98f76);
  cuad([0.55, 2.1, 1.015], [1.6, 1.72, 1.015], [1.6, 1.8, 1.015], [0.55, 2.3, 1.015], 'liso', 0xd8322f);
  aviso('frente', 1.7, 2.8, 1.75, 2.05, 1.02, 'Universal Epic Universe', {fondo: 0xf0f0ee, tinta: 0x1f2c55});
  aviso('frente', 1.7, 2.8, 1.35, 1.72, 1.02, 'USD $1.078', {fondo: 0xf0f0ee, tinta: 0x1f2c55});
  aviso('frente', 0.55, 2.85, 0.66, 0.96, 1.025, 'panamericanadeviajes.com', {fondo: 0x1f2c55, tinta: 0xffffff});

  // glass door
  ventana('frente', 3.45, 4.75, 0.16, 2.85, 1.1, {vidrio: 0x1e2224, marco: 0x1d1b1a, grosor: 0.08, saliente: 0.07, nx: 2, ny: 1});
  pano('frente', 4.02, 4.06, 1.0, 1.6, 1.025, 'metal', 0xb8b8b8);

  // display window 2: Peru poster
  ventana('frente', 5.05, 8.35, 0.5, 2.85, 1.1, {vidrio: 0x25506a, marco: MARCO, grosor: 0.07, saliente: 0.09, nx: 1, ny: 1});
  pano('frente', 5.13, 8.27, 0.58, 2.77, 1.04, 'liso', 0x2b6688);
  pano('frente', 5.13, 8.27, 2.2, 2.77, 1.035, 'liso', 0x477f9d);
  cuad([5.13, 0.6, 1.03], [7.0, 0.6, 1.03], [6.1, 1.65, 1.03], [5.13, 2.3, 1.03], 'liso', 0x7c8350);
  cuad([5.13, 1.5, 1.025], [5.9, 1.3, 1.025], [5.7, 1.85, 1.025], [5.13, 2.2, 1.025], 'liso', 0xb09a72);
  cuad([6.05, 2.1, 1.02], [6.35, 2.28, 1.02], [6.4, 2.48, 1.02], [6.1, 2.3, 1.02], 'liso', 0xc93a48);
  cuad([6.35, 2.28, 1.02], [6.8, 2.24, 1.02], [6.78, 2.45, 1.02], [6.4, 2.48, 1.02], 'liso', 0xd9505a);
  cuad([6.8, 2.24, 1.02], [7.05, 2.0, 1.02], [7.03, 2.2, 1.02], [6.78, 2.45, 1.02], 'liso', 0xc93a48);
  aviso('frente', 7.25, 8.0, 2.25, 2.6, 1.02, 'Perú', {fondo: 0xc92f3c, tinta: 0xffffff});
  aviso('frente', 5.3, 7.5, 0.75, 1.12, 1.015, 'Perú desde USD 121,00', {fondo: 0x3d6b62, tinta: 0xffffff});
  pano('frente', 7.75, 8.15, 0.75, 1.15, 1.02, 'liso', 0xf2f2f2);
  rejilla(7.79, 8.11, 0.79, 1.11, 4, 4, (a0, a1, y0, y1, i, j) => {
    if ((i * 3 + j * 5 + i * j) % 3 !== 1) pano('frente', a0, a1, y0, y1, 1.01, 'liso', 0x222222);
  }, {margenX: 0.01, margenY: 0.01});

  // street number
  aviso('frente', 8.85, 10.0, 2.2, 2.55, 1.08, '93 A-80', {fondo: BASE, tinta: 0x4a4138});

  // main entrance, recessed
  ventana('frente', 10.45, 12.75, 0.16, 2.9, 2.4, {vidrio: 0x24282a, marco: MARCO, grosor: 0.08, saliente: 0.07, nx: 3, ny: 1});

  // covered passage on the right
  caja(13.5, 18.5, 0, 0.06, 0.5, 7, 'concreto', 0x8d8a84);
  ventana('frente', 14.0, 15.3, 0.06, 2.4, 7, {vidrio: OSC, marco: MARCO, nx: 1, ny: 1});
  caja(15.8, 18.2, 0.06, 2.6, 6.93, 7, 'metal', 0x67686a);
  for (let i = 1; i < 8; i++) pano('frente', 15.8, 18.2, 0.06 + i * 0.31, 0.09 + i * 0.31, 6.918, 'metal', 0x47484a);

  // ---------- left low wing: sign wall, terrace, railings ----------
  caja(0, 3, 3.15, 4.8, 1.0, 1.2, 'concreto', MURO2);
  caja(0, 0.18, 3.3, 4.8, 1.2, 10, 'concreto', MURO2);
  caja(0, 0.18, 3.3, 4.2, 10, 27.4, 'concreto', MURO2);
  aviso('frente', 0.3, 2.0, 4.1, 4.42, 0.985, 'Panamericana', {fondo: MURO2, tinta: 0x8a6a28});
  aviso('frente', 0.6, 1.7, 3.8, 4.09, 0.985, 'de Viajes', {fondo: MURO2, tinta: 0x8a6a28});
  pano('frente', 0.5, 1.8, 3.72, 3.75, 0.985, 'metal', 0x8a6a28);
  baranda('frente', 0.05, 2.95, 4.8, 1.1, {alto: 1.7, color: 0x26262a, cada: 0.2});
  baranda('izq', 1.15, 9.9, 4.8, 0.1, {alto: 1.7, color: 0x26262a, cada: 0.25});
  // floodlight on the sign wall
  caja(1.75, 2.05, 4.8, 4.95, 1.02, 1.18, 'metal', 0x222222);
  // security camera on the corner
  caja(2.72, 3, 6.85, 6.92, 0.5, 0.57, 'metal', 0x666666);
  caja(2.62, 2.78, 6.8, 6.97, 0.35, 0.65, 'metal', 0x55575a);

  // ---------- back facade ----------
  for (const f of filas)
    rejilla(3.8, 18.2, f[0], f[1], 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 22, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.55, margenY: 0});
  rejilla(1, 18, 1.0, 2.7, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 27.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.7, margenY: 0});
  caja(3, 19, 3.3, 3.8, 27.2, 27.4, 'concreto', MURO);
  caja(18.8, 19, 3.3, 3.8, 22, 27.2, 'concreto', MURO);

  // ---------- rooftop ----------
  caja(9.2, 12.6, 12.35, 14.3, 11, 15, 'concreto', 0xaaa8a2);
  caja(9.1, 12.7, 14.3, 14.4, 10.9, 15.1, 'concreto', LOSA);
  pano('izq', 12.4, 13.3, 12.4, 14.2, 9.185, 'metal', 0x5a5c5e);
  caja(14.6, 16.0, 12.35, 13.1, 13, 14.4, 'metal', 0x9a9c9c);
  caja(5.4, 6.6, 12.35, 12.75, 9, 10.2, 'metal', 0x8b8d8e);
}
