export const medidas = { ancho: 12.1, fondo: 23.9, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb5765a, LAD2 = 0xa4664c, MARCO = 0xd9dcdd, VID = 0x46515a, OSC = 0x24282b;
  const CREMA = 0xd8d0bd, REJA = 0xa6a9b2, VINO = 0x54302c, LOSA = 0x8d8a84, COP = 0x57494a;
  const X0 = 0.05, X1 = 12.1, S = 4.35, P = 2.65, TB = 15.05, TR = 15.2, TP = 15.9, G = 0.6;

  // horizontal face seen from below
  const sofito = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // white-framed window: low transom and two side casements
  const vent = (a0, a1, y0, y1, p) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06});
    const t = y0 + 0.34, w = 0.42;
    caja(a0 + 0.05, a1 - 0.05, t - 0.03, t + 0.03, p - 0.06, p, 'metal', MARCO);
    caja(a0 + w - 0.03, a0 + w + 0.03, t, y1 - 0.05, p - 0.06, p, 'metal', MARCO);
    caja(a1 - w - 0.03, a1 - w + 0.03, t, y1 - 0.05, p - 0.06, p, 'metal', MARCO);
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, p - 0.05, p, 'ladrillo', LAD2);
  };

  // ---------- MAIN VOLUMES ----------
  caja(X0, X1, 0, S, 3.4, 8.7, 'ladrillo', LAD);
  caja(X0, X1, S, TR, 1.4, 8.7, 'ladrillo', LAD);
  caja(3.5, 8.7, 0, TR, 8.7, 12.6, 'ladrillo', LAD);
  caja(0.1, 12.0, 0, TR, 12.6, 23.85, 'ladrillo', LAD);

  // ---------- UPPER FRONT SKIN ----------
  caja(X0, 3.3, S, TB, 0, 1.4, 'ladrillo', LAD);
  caja(4.6, 8.45, S, TB, 0, 1.4, 'ladrillo', LAD);
  caja(8.45, 11.25, S, TB, 0.2, 1.4, 'liso', VINO);
  caja(11.25, X1, S, TB, 0, 1.4, 'ladrillo', LAD);
  caja(X0, X1, TB, TR, 0.25, 1.4, 'ladrillo', LAD);
  caja(X0, X1, TB, TP, 0, 0.25, 'ladrillo', LAD);
  sofito(X0, X1, 0, 3.4, S, 'liso', 0xb9a898);
  sofito(8.45, 11.25, 0, 0.2, TB, 'ladrillo', LAD2);

  // slim projecting brick course at the base of the overhang
  caja(X0, 8.45, S, S + 0.14, -0.04, 0, 'ladrillo', LAD2);
  caja(11.25, X1, S, S + 0.14, -0.04, 0, 'ladrillo', LAD2);

  // ---------- BALCONIES AND WINDOWS, 4 UPPER FLOORS ----------
  caja(3.3, 4.6, S, 4.95, 0, 1.4, 'ladrillo', LAD);
  for (let k = 0; k < 4; k++) {
    const d = k * P;
    vent(0.5, 2.9, 5.4 + d, 7.0 + d, 0);
    vent(5.25, 7.9, 5.4 + d, 7.0 + d, 0);

    const b0 = 4.95 + d, b1 = k < 3 ? 7.1 + d : TB;
    if (k < 3) caja(3.3, 4.6, b1, b0 + P, 0, 1.4, 'ladrillo', LAD);
    sofito(3.3, 4.6, 0, 1.4, b1, 'liso', 0xcfc6ba);
    techo(3.3, 4.6, 0, 1.4, b0 + 0.01, 'concreto', LOSA);
    ventana('frente', 3.5, 4.4, b0 + 0.02, b1 - 0.2, 1.4, {vidrio: OSC, marco: MARCO, grosor: 0.06, nx: 2});
    baranda('frente', 3.33, 4.57, b0, 0.06, {alto: 0.9, color: MARCO, vidrio: 0x9aa6ab});
    caja(3.3, 4.6, b0 + 0.86, b0 + 0.93, 0.0, 0.07, 'metal', MARCO);

    // glazed vertical bay
    const y = S + d;
    pano('frente', 8.45, 11.25, y, y + 0.6, 0.19, 'liso', k === 0 ? VINO : 0x514b4e);
    pano('frente', 8.5, 11.2, y + 0.6, y + 1.22, 0.18, 'vidrio', 0x59646b);
    for (let r = 0; r < 4; r++) {
      const yr = y + 0.58 + r * 0.2;
      caja(8.45, 11.25, yr, yr + 0.045, 0.08, 0.2, 'metal', MARCO);
    }
    ventana('frente', 8.5, 11.2, y + 1.22, y + 2.65, 0.2, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.08});
    caja(8.89, 8.96, y + 1.25, y + 2.6, 0.11, 0.2, 'metal', MARCO);
    caja(10.74, 10.81, y + 1.25, y + 2.6, 0.11, 0.2, 'metal', MARCO);
  }
  caja(8.45, 8.52, S, TB, 0.05, 0.2, 'metal', MARCO);
  caja(11.18, 11.25, S, TB, 0.05, 0.2, 'metal', MARCO);
  caja(8.45, 11.25, S, S + 0.06, 0.05, 0.2, 'metal', MARCO);
  // open casements on the third level of the bay
  {
    const y0 = S + 2 * P - P + 1.27, y1 = y0 + 1.3;
    cuad([8.53, y0, 0.12], [8.72, y0, -0.25], [8.72, y1, -0.25], [8.53, y1, 0.12], 'vidrio', VID);
    cuad([11.17, y0, 0.12], [10.98, y0, -0.25], [10.98, y1, -0.25], [11.17, y1, 0.12], 'vidrio', VID);
  }

  // ---------- LETTERING ----------
  aviso('frente', 5.6, 7.3, 4.94, 5.24, -0.012, 'Edificio', {fondo: LAD, tinta: 0x3a3230});
  aviso('frente', 5.6, 7.3, 4.68, 4.9, -0.012, 'Cra 50 N° 104B-69', {fondo: LAD, tinta: 0xe6e0d6});

  // ---------- GROUND FLOOR, LEFT: RAISED FLOOR OVER SEMI-BASEMENT ----------
  caja(X0, 6.0, 1.6, S, G, 3.4, 'ladrillo', LAD);
  caja(X0, 6.0, 0, 1.6, 1.0, 3.4, 'ladrillo', LAD2);
  caja(X0, 6.9, 1.55, 2.05, 0.45, G, 'ladrillo', LAD);
  sofito(X0, 6.0, 0.45, 1.0, 1.55, 'concreto', LOSA);
  vent(0.6, 2.95, 2.62, 4.25, G);
  vent(3.7, 5.75, 2.62, 4.25, G);
  // semi-basement grille and low window
  pano('frente', 0.35, 2.8, 0, 1.5, 0.98, 'liso', OSC);
  for (let i = 0; i <= 12; i++) {
    const x = 0.35 + i * 0.2;
    caja(x, x + 0.045, 0, 1.5, 0.92, 1.0, 'metal', 0xd2d2cc);
  }
  caja(0.35, 2.8, 0.7, 0.76, 0.91, 1.0, 'metal', 0xd2d2cc);
  caja(0.35, 2.8, 1.44, 1.5, 0.91, 1.0, 'metal', 0xd2d2cc);
  ventana('frente', 3.6, 5.9, 0.7, 1.45, 1.0, {vidrio: OSC, marco: MARCO, nx: 3});
  // brick planter
  caja(4.2, 6.85, 0, 0.55, 0.05, 1.0, 'ladrillo', LAD2);
  techo(4.3, 6.75, 0.13, 0.95, 0.56, 'liso', 0x4d5b2c);
  // house number plate
  aviso('frente', 5.82, 5.98, 3.75, 3.9, G - 0.012, '69', {fondo: 0x2d4f73, tinta: 0xffffff});

  // ---------- RECESSED ENTRANCE WITH STAIR ----------
  caja(6.0, 6.88, 0, 1.95, G, 3.4, 'ladrillo', LAD);
  techo(6.0, 6.88, G, 3.4, 1.96, 'concreto', CREMA);
  for (let i = 0; i < 10; i++) {
    caja(7.02, 8.35, i * 0.17, (i + 1) * 0.17, 0.2 + i * 0.26, 3.4, 'concreto', i % 2 ? CREMA : 0xcbc3af);
  }
  // sloped cream side wall
  const m0 = 0.15, m1 = 2.8, h0 = 0.55, h1 = 2.3;
  cuad([6.88, 0, m0], [6.88, 0, m1], [6.88, h1, m1], [6.88, h0, m0], 'liso', 0xe2ddd0);
  cuad([7.02, 0, m0], [7.02, 0, m1], [7.02, h1, m1], [7.02, h0, m0], 'liso', 0xe2ddd0);
  pano('frente', 6.88, 7.02, 0, h0, m0, 'liso', 0xe2ddd0);
  inclinado(6.88, 7.02, h0, m0, h1, m1, 'liso', 0xeeeae0);
  // handrail
  for (let i = 0; i < 4; i++) {
    const z = 0.45 + i * 0.7, y = h0 + (z - m0) * (h1 - h0) / (m1 - m0);
    caja(6.93, 6.97, y - 0.05, y + 0.4, z, z + 0.04, 'metal', 0x4a4a4a);
  }
  {
    const f = z => h0 + (z - m0) * (h1 - h0) / (m1 - m0) + 0.37;
    inclinado(6.92, 6.98, f(0.45), 0.45, f(2.6), 2.6, 'metal', 0x4a4a4a);
  }
  // entrance door
  ventana('frente', 7.05, 8.3, 1.72, 4.1, 3.4, {vidrio: 0x1d2022, marco: 0x4c4a48, nx: 2, ny: 2});

  // ---------- GARAGE ----------
  caja(8.35, 8.75, 0, S, G, 3.4, 'ladrillo', LAD);
  caja(11.75, X1, 0, S, G, 3.4, 'ladrillo', LAD);
  caja(8.75, 11.75, 0, S, 0.85, 3.4, 'liso', 0x34383c);
  // upper ventilation grille
  for (let r = 0; r < 6; r++) {
    const y = 3.22 + r * 0.2;
    caja(8.75, 11.75, y, y + 0.05, 0.76, 0.85, 'metal', REJA);
  }
  caja(10.21, 10.29, 3.2, S, 0.74, 0.85, 'metal', REJA);
  caja(8.75, 8.85, 0, S, 0.7, 0.85, 'metal', REJA);
  caja(11.65, 11.75, 0, S, 0.7, 0.85, 'metal', REJA);
  caja(8.75, 11.75, 3.08, 3.22, 0.7, 0.85, 'metal', REJA);
  // gate: solid lower panels and glazed grid
  caja(8.85, 11.65, 0.04, 0.62, 0.74, 0.85, 'metal', REJA);
  rejilla(8.88, 11.62, 0.08, 0.58, 4, 1, (a0, a1, y0, y1) => {
    caja(a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, 0.715, 0.74, 'metal', 0xb6b9c1);
  });
  pano('frente', 8.85, 11.65, 0.62, 3.08, 0.83, 'vidrio', 0x4d565c);
  for (let i = 1; i < 8; i++) {
    const x = 8.85 + i * 0.35;
    caja(x - 0.03, x + 0.03, 0.62, 3.08, 0.75, 0.85, 'metal', REJA);
  }
  for (let j = 1; j < 6; j++) {
    const y = 0.62 + j * 0.41;
    caja(8.85, 11.65, y - 0.03, y + 0.03, 0.75, 0.85, 'metal', REJA);
  }
  // welcome banner
  caja(9.75, 10.95, 1.66, 2.12, 0.72, 0.76, 'liso', 0xe6cf72);
  aviso('frente', 9.75, 10.95, 1.98, 2.12, 0.708, 'BIENVENIDOS', {fondo: 0xc23b2a, tinta: 0xf7e7b0});
  aviso('frente', 9.75, 10.95, 1.66, 1.79, 0.708, 'VELOCIDAD MAXIMA 5KM/H', {fondo: 0xc23b2a, tinta: 0xf7e7b0});
  for (let i = 0; i < 5; i++) {
    const x = 9.82 + i * 0.225;
    pano('frente', x, x + 0.15, 1.82, 1.95, 0.71, 'liso', 0x3b3426);
  }
  // utility box beside the gate
  caja(11.82, 12.04, 0.08, 0.75, 0.52, G, 'metal', 0xb9bbb8);

  // ---------- CORNICE ----------
  for (let i = 0; i < 48; i++) {
    const x = 0.1 + i * 0.25;
    caja(x, x + 0.12, TP - 0.24, TP - 0.12, -0.07, 0, 'ladrillo', LAD2);
  }
  caja(X0, X1, TP - 0.12, TP, -0.12, 0.27, 'liso', COP);

  // ---------- PARAPETS AND ROOF ----------
  const pret = (x0, x1, z0, z1) => {
    caja(x0, x1, TR, TP - 0.1, z0, z1, 'ladrillo', LAD);
    caja(x0, x1, TP - 0.1, TP - 0.04, z0, z1, 'concreto', LOSA);
  };
  pret(X0, 0.25, 0.27, 8.7);
  pret(11.9, X1, 0.27, 8.7);
  pret(0.25, 3.5, 8.5, 8.7);
  pret(8.7, 11.9, 8.5, 8.7);
  pret(3.5, 3.7, 8.5, 12.8);
  pret(8.5, 8.7, 8.5, 12.8);
  pret(0.1, 3.5, 12.6, 12.8);
  pret(8.7, 12.0, 12.6, 12.8);
  pret(0.1, 0.3, 12.8, 23.85);
  pret(11.8, 12.0, 12.8, 23.85);
  pret(0.3, 11.8, 23.65, 23.85);
  techo(0.25, 11.9, 0.27, 8.5, TR + 0.015, 'concreto', LOSA);
  techo(3.7, 8.5, 8.5, 12.8, TR + 0.015, 'concreto', LOSA);
  techo(0.3, 11.8, 12.8, 23.65, TR + 0.015, 'concreto', LOSA);
  // stair and lift head, set back out of street view
  caja(4.4, 7.8, TR, 17.1, 9.0, 12.2, 'ladrillo', LAD);
  caja(4.3, 7.9, 17.1, 17.2, 8.9, 12.3, 'concreto', LOSA);
  ventana('fondo', 5.6, 6.5, TR + 0.05, 17.0, 12.2, {vidrio: OSC, marco: 0x777777});

  // ---------- LIGHT WELLS AND BACK FACADE ----------
  for (let k = 0; k < 5; k++) {
    const y0 = 2.7 + k * P, y1 = y0 + 1.45;
    const o = {vidrio: VID, marco: MARCO, nx: 2};
    ventana('izq', 9.6, 11.6, y0, y1, 3.5, o);
    ventana('der', 9.6, 11.6, y0, y1, 8.7, o);
    ventana('fondo', 1.0, 2.6, y0, y1, 8.7, o);
    ventana('fondo', 9.6, 11.2, y0, y1, 8.7, o);
    ventana('frente', 1.0, 2.6, y0, y1, 12.6, o);
    ventana('frente', 9.6, 11.2, y0, y1, 12.6, o);
    const q = {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.04};
    ventana('fondo', 0.8, 3.2, y0, y1, 23.85, q);
    ventana('fondo', 4.2, 5.6, y0, y1, 23.85, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
    ventana('fondo', 6.5, 7.9, y0, y1, 23.85, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
    ventana('fondo', 8.9, 11.3, y0, y1, 23.85, q);
  }
  ventana('fondo', 5.5, 6.6, 0.02, 2.2, 23.85, {vidrio: OSC, marco: 0x8a8a8a, saliente: 0.04});
}
