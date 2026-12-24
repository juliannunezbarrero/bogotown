export const medidas = { ancho: 21.8, fondo: 10, alto: 21.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xc3b69d, CREMA = 0xd2c6aa, LAD = 0xb5694a, LAD2 = 0x9c5640;
  const OSC = 0x2a2a2d, VID = 0x4c5963, MADERA = 0x3b2a22, GRIS = 0x85827b;
  const PB = 4.0, H = 2.9, N = 5, TOP = 19.0;
  const yCorn = PB + H * 4; // top storey starts here (15.6)

  // ---------- Main volumes ----------
  caja(0.1, 21.7, 0, PB, 1.2, 9.8, 'concreto', PIEDRA);
  caja(0.1, 21.7, PB, 18.4, 0.7, 9.8, 'concreto', PIEDRA);
  // ground floor front walls (the lobby stays recessed between them)
  caja(0, 1.5, 0, PB, 0.7, 1.3, 'concreto', PIEDRA);
  caja(9.3, 21.75, 0, PB, 0.7, 1.3, 'concreto', PIEDRA);
  // left projecting body
  caja(1.5, 10.1, PB, yCorn, 0, 0.8, 'ladrillo', LAD);
  caja(1.5, 10.1, yCorn, TOP - 0.1, 0, 0.8, 'concreto', PIEDRA);
  // right projecting body
  caja(12.6, 21.1, PB, yCorn, 0, 0.8, 'ladrillo', LAD);
  caja(12.6, 21.1, yCorn, TOP - 0.1, 0, 0.8, 'concreto', PIEDRA);
  caja(21.1, 21.75, PB, TOP - 0.1, 0.08, 0.8, 'concreto', PIEDRA);

  // ---------- Parapets and roof ----------
  caja(0, 1.5, 18.2, TOP, 0.6, 0.95, 'concreto', PIEDRA);
  caja(10.1, 12.6, 18.2, TOP, 0.6, 0.95, 'concreto', PIEDRA);
  caja(0, 0.25, 18.2, TOP, 0.95, 9.9, 'concreto', PIEDRA);
  caja(21.55, 21.8, 18.2, TOP, 0.8, 9.9, 'concreto', PIEDRA);
  caja(0.25, 21.55, 18.2, TOP, 9.65, 9.9, 'concreto', PIEDRA);
  techo(0.25, 21.55, 0.95, 9.65, 18.43, 'concreto', GRIS);
  // brick rooftop house
  caja(11.8, 17.6, 18.4, 21.3, 3, 8, 'ladrillo', LAD);
  caja(11.7, 17.7, 21.3, 21.45, 2.9, 8.1, 'concreto', LAD2);
  caja(12.6, 13.8, 21.45, 21.65, 4.2, 5.6, 'metal', 0x6d6f70);
  pano('izq', 5, 5.9, 18.43, 20.5, 11.78, 'metal', 0x55504a);
  // small brick shaft and antennas
  caja(5.4, 7.2, 18.4, 20.1, 4.5, 6.3, 'ladrillo', LAD);
  caja(5.3, 7.3, 20.1, 20.22, 4.4, 6.4, 'concreto', PIEDRA);
  caja(2.5, 2.55, 18.4, 21.2, 1.5, 1.55, 'metal', 0x55585a);
  caja(19.2, 19.25, 18.4, 21.2, 1.8, 1.85, 'metal', 0x55585a);

  // ---------- Cornices ----------
  const cornisas = [[1.5, 10.1], [12.6, 21.1]];
  for (const [a, b] of cornisas) {
    // band under the brick body
    caja(a - 0.08, b + 0.08, PB - 0.12, PB + 0.18, -0.14, 0.75, 'concreto', CREMA);
    caja(a - 0.14, b + 0.14, PB + 0.18, PB + 0.36, -0.24, 0.75, 'concreto', CREMA);
    // cornice below the top storey
    caja(a - 0.07, b + 0.07, yCorn - 0.2, yCorn + 0.02, -0.12, 0.75, 'concreto', CREMA);
    caja(a - 0.15, b + 0.15, yCorn + 0.02, yCorn + 0.2, -0.26, 0.75, 'concreto', CREMA);
    // crown
    caja(a - 0.05, b + 0.05, TOP - 0.42, TOP - 0.2, -0.08, 0.85, 'concreto', CREMA);
    caja(a - 0.12, b + 0.12, TOP - 0.2, TOP, -0.2, 0.9, 'concreto', CREMA);
  }

  // ---------- Joints in the recessed stone strips ----------
  for (let y = PB + 0.72; y < 18.2; y += 0.725) {
    pano('frente', 0.1, 1.5, y, y + 0.025, 0.685, 'liso', 0xa09580);
    pano('frente', 10.1, 12.6, y, y + 0.025, 0.685, 'liso', 0xa09580);
  }

  // ---------- Windows with stone surround ----------
  function hueco(a, b, y0, y1, nx, ny) {
    const g = 0.2;
    caja(a - g, a, y0, y1, -0.13, 0.05, 'concreto', CREMA);
    caja(b, b + g, y0, y1, -0.13, 0.05, 'concreto', CREMA);
    caja(a - g, b + g, y1, y1 + g, -0.13, 0.05, 'concreto', CREMA);
    caja(a - g - 0.14, b + g + 0.14, y0 - 0.2, y0, -0.28, 0.05, 'concreto', CREMA);
    ventana('frente', a, b, y0, y1, -0.01, {vidrio: VID, marco: OSC, grosor: 0.07, saliente: 0.05, nx, ny});
  }
  for (let i = 0; i < N; i++) {
    const y = PB + H * i, y0 = y + 0.82, y1 = y + 2.4;
    hueco(2.35, 4.6, y0, y1, 3, 1);
    hueco(6.7, 8.95, y0, y1, 3, 1);
    hueco(13.3, 15.2, y0, y1, 3, 1);
    hueco(16.1, 18.0, y0, y1, 3, 1);
    // narrow high windows at the right end
    hueco(19.1, 20.55, y + 1.65, y + 2.2, 3, 1);
  }

  // ---------- Lobby: recessed glazing, steps, planters ----------
  for (let k = 0; k < 6; k++) {
    caja(1.6, 9.0, 0.15 * k, 0.15 * (k + 1), -1.5 + 0.3 * k, 1.25, 'ladrillo', k % 2 ? 0xa9614a : 0x9d5843);
  }
  ventana('frente', 1.55, 5.3, 0.9, 3.75, 1.18, {vidrio: 0x2b3034, marco: 0x211d1b, grosor: 0.09, nx: 3, ny: 1});
  ventana('frente', 5.6, 9.25, 0.9, 3.75, 1.18, {vidrio: 0x2b3034, marco: 0x211d1b, grosor: 0.09, nx: 4, ny: 1});
  caja(5.3, 5.6, 0.9, PB, 1.02, 1.25, 'liso', 0x2a2421);
  caja(1.5, 9.3, 3.75, PB, 1.0, 1.25, 'liso', 0x3a322c);
  const jard = [[0, 1.6], [9.0, 11.0]];
  for (const [a, b] of jard) {
    caja(a, b, 0, 0.95, -1.3, 0.75, 'ladrillo', LAD2);
    caja(a, b, 0.95, 1.05, -1.38, 0.75, 'ladrillo', 0xb06a52);
    techo(a + 0.18, b - 0.18, -1.15, 0.6, 1.065, 'liso', 0x3f3a28);
  }

  // ---------- Garage door and arched window ----------
  const g0 = 11.3, g1 = 14.9;
  caja(g0, g1, 0, 2.3, 0.62, 0.75, 'liso', MADERA);
  for (let k = 0; k <= 8; k++) {
    const x = g0 + (g1 - g0 - 0.08) * k / 8;
    caja(x, x + 0.08, 0, 2.3, 0.57, 0.63, 'liso', 0x2a1d18);
  }
  for (const y of [0.05, 1.1, 2.2]) caja(g0, g1, y, y + 0.1, 0.56, 0.63, 'liso', 0x2a1d18);
  caja(g0 - 0.15, g1 + 0.15, 2.3, 2.5, 0.52, 0.75, 'concreto', CREMA);
  const arco = t => 3.3 + 0.42 * (1 - (2 * t - 1) * (2 * t - 1));
  const S = 10;
  for (let k = 0; k < S; k++) {
    const t0 = k / S, t1 = (k + 1) / S;
    const xa = g0 + (g1 - g0) * t0, xb = g0 + (g1 - g0) * t1;
    const ya = arco(t0), yb = arco(t1);
    cuad([xa, 2.5, 0.66], [xb, 2.5, 0.66], [xb, yb, 0.66], [xa, ya, 0.66], 'vidrio', 0x94a09f);
    cuad([xa, ya - 0.07, 0.62], [xb, yb - 0.07, 0.62], [xb, yb, 0.62], [xa, ya, 0.62], 'metal', OSC);
    cuad([xa, ya, 0.6], [xb, yb, 0.6], [xb, yb + 0.14, 0.6], [xa, ya + 0.14, 0.6], 'concreto', CREMA);
    cuad([xa, ya, 0.6], [xb, yb, 0.6], [xb, yb, 0.7], [xa, ya, 0.7], 'concreto', CREMA);
  }
  for (let k = 0; k <= 4; k++) {
    const t = k / 4, x = g0 + (g1 - g0 - 0.07) * t;
    caja(x, x + 0.07, 2.5, arco(t) - 0.02, 0.61, 0.7, 'metal', OSC);
  }

  // ---------- Right ground floor ----------
  caja(15.6, 21.4, 3.1, 3.4, 0.5, 0.75, 'liso', 0x3a2c26);
  ventana('frente', 15.9, 18.2, 1.05, 3.05, 0.68, {vidrio: 0x343b40, marco: MADERA, grosor: 0.09, nx: 3, ny: 1});
  caja(15.75, 18.35, 0.88, 1.05, 0.52, 0.75, 'concreto', CREMA);
  ventana('frente', 19.0, 20.8, 0.08, 3.05, 0.68, {vidrio: 0x343b40, marco: MADERA, grosor: 0.1, nx: 2, ny: 1});
  // low plinth of the stone wall
  caja(14.95, 18.95, 0, 0.45, 0.62, 0.75, 'concreto', 0xa3967f);
  caja(20.85, 21.75, 0, 0.45, 0.62, 0.75, 'concreto', 0xa3967f);

  // ---------- Side walls (inferred, blank party walls) ----------
  caja(21.6, 21.78, PB, yCorn, 1.8, 8.8, 'ladrillo', LAD);
  caja(21.6, 21.8, yCorn, yCorn + 0.2, 0.8, 9.85, 'concreto', CREMA);
  caja(0, 0.2, yCorn, yCorn + 0.2, 0.7, 9.85, 'concreto', CREMA);

  // ---------- Back (inferred) ----------
  caja(1.2, 20.6, PB, yCorn, 9.7, 9.86, 'ladrillo', LAD);
  caja(0.1, 21.7, yCorn, yCorn + 0.2, 9.7, 9.95, 'concreto', CREMA);
  for (let i = 0; i < N; i++) {
    const y = PB + H * i, p = i === N - 1 ? 9.8 : 9.86;
    rejilla(1.6, 20.2, y + 0.9, y + 2.35, 5, 1, (a0, a1, y0, y1) => {
      const c = (a0 + a1) / 2;
      ventana('fondo', c - 0.9, c + 0.9, y0, y1, p, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
      caja(c - 1.05, c + 1.05, y0 - 0.14, y0, 9.7, 9.97, 'concreto', CREMA);
    });
  }
  ventana('fondo', 4, 6.5, 1, 2.8, 9.8, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  ventana('fondo', 14, 16.5, 1, 2.8, 9.8, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  pano('fondo', 9.8, 11, 0, 2.3, 9.82, 'metal', 0x4a4038);
}
