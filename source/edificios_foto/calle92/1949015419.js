export const medidas = { ancho: 17.9, fondo: 28.2, alto: 17 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x96664e, LAD2 = 0x855743, BLANCO = 0xd3d0c4, BEIGE = 0xbfb8a6;
  const MARCO = 0x302b27, VID = 0x6c7a7d, NEGRO = 0x1d1e20, LOSA = 0x8d877c;
  const PB = 3.4, H = 2.65, N = 4, TOP = PB + H * N, PAR = 14.8;
  const win = (cara, a0, a1, y0, y1, p, nx, ny) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: nx || 1, ny: ny || 1 });
  const soffit = (x0, x1, z0, z1) =>
    cuad([x0, PB, z0], [x1, PB, z0], [x1, PB, z1], [x0, PB, z1], 'concreto', 0xa8a294);

  // ---------- Ground floor volumes ----------
  caja(2.6, 17.0, 0, PB, 0.7, 10.3, 'ladrillo', LAD);
  caja(2.6, 14.9, 0, PB, 10.3, 17.6, 'ladrillo', LAD);
  caja(2.6, 17.6, 0, PB, 17.6, 23.3, 'ladrillo', LAD);
  caja(0.1, 17.7, 0, PB, 23.3, 28.0, 'ladrillo', LAD);

  // ---------- Upper volumes ----------
  caja(2.7, 17.5, PB, TOP, 0.25, 10.3, 'liso', BLANCO);
  caja(2.7, 14.9, PB, TOP, 10.3, 17.6, 'liso', BEIGE);
  caja(2.7, 17.6, PB, TOP, 17.6, 23.3, 'liso', BEIGE);
  caja(0.1, 17.7, PB, TOP, 23.3, 28.0, 'ladrillo', LAD);

  // Projecting brick towers
  caja(2.6, 5.6, PB, PAR + 0.15, 0, 5.2, 'ladrillo', LAD);
  caja(10.4, 13.4, PB, PAR + 0.15, 0, 3.2, 'ladrillo', LAD);
  caja(14.6, 17.8, PB, PAR + 0.15, 4.2, 7.6, 'ladrillo', LAD);

  // Undersides of the overhangs
  soffit(2.6, 5.6, 0, 0.7);
  soffit(5.6, 10.4, 0.15, 0.7);
  soffit(10.4, 13.4, 0, 0.7);
  soffit(13.4, 17.6, 0.15, 0.7);
  soffit(17.0, 17.6, 0.7, 4.2);
  soffit(17.0, 17.8, 4.2, 7.6);
  soffit(17.0, 17.5, 7.6, 10.3);

  // ---------- Main facade: ground floor windows ----------
  const pz = 0.7;
  win('frente', 3.4, 3.85, 2.0, 3.32, pz);
  win('frente', 3.85, 5.65, 2.0, 3.32, pz);
  win('frente', 5.65, 6.05, 2.0, 3.32, pz);
  win('frente', 6.1, 8.0, 2.0, 3.32, pz, 4);
  win('frente', 8.3, 9.4, 2.0, 3.32, pz, 2);
  win('frente', 9.4, 11.0, 2.0, 3.32, pz, 3);
  win('frente', 11.4, 13.55, 2.0, 3.32, pz, 3);
  win('frente', 13.6, 14.1, 2.0, 3.32, pz);
  win('frente', 14.1, 16.35, 2.0, 3.32, pz);
  win('frente', 16.35, 16.85, 2.0, 3.32, pz);
  // Sills
  caja(3.35, 8.05, 1.92, 2.0, 0.62, 0.7, 'ladrillo', LAD2);
  caja(8.25, 11.05, 1.92, 2.0, 0.62, 0.7, 'ladrillo', LAD2);
  caja(11.35, 16.9, 1.92, 2.0, 0.62, 0.7, 'ladrillo', LAD2);

  // Semi-basement openings with bars
  const sotano = [[4.4, 5.6], [6.8, 8.25], [8.7, 10.9], [11.5, 16.7]];
  for (const [a, b] of sotano) {
    pano('frente', a, b, 0.4, 0.98, 0.685, 'liso', 0x151515);
    const n = Math.round((b - a) / 0.2);
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.03) * i / n;
      pano('frente', x, x + 0.03, 0.4, 0.98, 0.66, 'metal', 0x3a3835);
    }
    caja(a - 0.05, b + 0.05, 0.98, 1.05, 0.64, 0.7, 'ladrillo', LAD2);
    caja(a - 0.05, b + 0.05, 0.33, 0.4, 0.64, 0.7, 'concreto', LOSA);
  }
  caja(2.6, 17.05, 0, 0.18, 0.62, 0.7, 'concreto', LOSA);

  // ---------- Upper floors ----------
  for (let f = 0; f < N; f++) {
    const y = PB + H * f, a = y + 1.08, b = y + 2.5;

    // White spandrels, the right one wrapping the corner
    caja(5.6, 10.4, y, y + 1.05, 0.15, 0.25, 'liso', BLANCO);
    caja(13.4, 17.6, y, y + 1.05, 0.15, 0.25, 'liso', BLANCO);
    caja(17.5, 17.6, y, y + 1.05, 0.25, 4.2, 'liso', BLANCO);

    // Front ribbon windows
    win('frente', 5.65, 7.2, a, b, 0.25, 2);
    win('frente', 7.2, 8.8, a, b, 0.25);
    win('frente', 8.8, 10.35, a, b, 0.25, 2);
    win('frente', 13.45, 14.2, a, b, 0.25);
    win('frente', 14.2, 16.7, a, b, 0.25, 2);
    win('frente', 16.7, 17.45, a, b, 0.25);

    // Right side: corner window, narrow slot in the brick, rear window
    win('der', 0.3, 1.1, a, b, 17.5);
    win('der', 1.1, 4.1, a, b, 17.5, 3);
    win('der', 5.6, 6.2, y + 1.1, y + 2.3, 17.8);
    win('der', 8.0, 9.9, a, b, 17.5, 2);

    // Entrance court
    win('der', 11.0, 13.2, a, b, 14.9, 2);
    win('der', 14.4, 16.8, a, b, 14.9, 2);
    win('fondo', 15.5, 17.0, a, b, 10.3, 2);
    win('frente', 15.5, 17.0, a, b, 17.6, 2);

    // Rear right wing
    caja(17.6, 17.7, y, y + 1.05, 18.0, 22.9, 'liso', BLANCO);
    win('der', 18.1, 22.8, a, b, 17.6, 4);
    win('der', 24.6, 26.6, a, b, 17.7, 2);

    // Left side: small windows in brick, then strips in render
    win('izq', 2.3, 3.6, y + 1.55, y + 2.2, 2.6, 2);
    caja(2.62, 2.7, y, y + 0.95, 5.2, 23.3, 'liso', BLANCO);
    win('izq', 5.7, 8.5, a, b, 2.7, 3);
    win('izq', 9.6, 12.2, a, b, 2.7, 3);
    win('izq', 13.6, 16.4, a, b, 2.7, 3);
    win('izq', 17.8, 20.6, a, b, 2.7, 3);
    win('izq', 21.5, 22.7, a, b, 2.7);
    win('frente', 0.7, 2.1, a, b, 23.3, 2);
    win('izq', 25.0, 26.3, a, b, 0.1, 2);

    // Back
    rejilla(0.8, 17.0, a, b, 5, 1, (x0, x1, y0, y1) => {
      win('fondo', x0, x1, y0, y1, 28.0, 3);
    }, { margenX: 0.45, margenY: 0 });
    caja(0.1, 17.7, y - 0.06, y + 0.08, 28.0, 28.07, 'concreto', LOSA);
  }

  // ---------- Ground floor: sides and back ----------
  win('der', 2.0, 3.3, 0.45, 0.95, 17.0, 3);
  win('der', 5.2, 6.8, 0.45, 0.95, 17.0, 3);
  win('der', 4.7, 5.3, 1.8, 3.2, 17.0);
  win('der', 7.7, 9.6, 1.8, 3.2, 17.0, 2);
  win('der', 18.6, 22.4, 1.6, 3.1, 17.6, 4);
  win('der', 24.6, 26.6, 1.6, 3.1, 17.7, 2);
  for (const z of [6, 10, 14, 18]) win('izq', z, z + 2.2, 1.7, 3.1, 2.6, 2);
  rejilla(0.8, 17.0, 1.2, 2.9, 5, 1, (x0, x1, y0, y1) => {
    win('fondo', x0, x1, y0, y1, 28.0, 3);
  }, { margenX: 0.45, margenY: 0 });

  // Pedestrian entrance in the side court: landing, steps, planters, canopy
  caja(14.9, 16.6, 0, 0.6, 12.0, 15.6, 'ladrillo', LAD2);
  caja(16.6, 16.95, 0, 0.4, 12.6, 15.0, 'ladrillo', LAD2);
  caja(16.95, 17.3, 0, 0.2, 12.6, 15.0, 'ladrillo', LAD2);
  caja(14.9, 17.4, 0, 1.1, 10.7, 12.0, 'ladrillo', LAD);
  caja(14.9, 17.4, 0, 1.1, 15.6, 16.9, 'ladrillo', LAD);
  techo(15.05, 17.25, 10.85, 11.85, 1.12, 'liso', 0x7f8f35);
  techo(15.05, 17.25, 15.75, 16.75, 1.12, 'liso', 0x7f8f35);
  win('der', 12.6, 15.0, 0.6, 2.9, 14.9, 3);
  caja(14.9, 16.7, 3.05, 3.25, 12.1, 15.5, 'concreto', LOSA);
  cuad([14.9, 3.05, 12.1], [16.7, 3.05, 12.1], [16.7, 3.05, 15.5], [14.9, 3.05, 15.5], 'concreto', LOSA);

  // ---------- Black vehicle gate, left ----------
  caja(0, 0.16, 0, 3.4, 0.8, 1.1, 'liso', BLANCO);
  caja(0.16, 2.6, 0, 3.2, 0.92, 1.0, 'metal', NEGRO);
  for (let i = 0; i <= 20; i++) {
    const x = 0.18 + i * 0.118;
    caja(x, x + 0.04, 0.08, 3.14, 0.89, 0.92, 'metal', 0x292a2d);
  }
  caja(0.16, 2.6, 3.14, 3.24, 0.87, 1.02, 'metal', NEGRO);
  caja(1.34, 1.42, 0, 3.2, 0.86, 0.92, 'metal', 0x111214);

  // ---------- Roof ----------
  const G = 0.18;
  techo(2.75, 17.45, 0.3, 10.3, TOP + 0.02, 'concreto', 0x9a958a);
  techo(2.75, 14.85, 10.3, 17.6, TOP + 0.02, 'concreto', 0x9a958a);
  techo(2.75, 17.55, 17.6, 23.3, TOP + 0.02, 'concreto', 0x9a958a);
  techo(0.15, 17.65, 23.3, 27.95, TOP + 0.02, 'concreto', 0x9a958a);
  // Parapets
  caja(5.6, 10.4, TOP, PAR, 0.15, 0.4, 'liso', BLANCO);
  caja(13.4, 17.6, TOP, PAR, 0.15, 0.4, 'liso', BLANCO);
  caja(17.35, 17.6, TOP, PAR, 0.4, 4.2, 'liso', BLANCO);
  caja(17.5 - G, 17.5, TOP, PAR, 7.6, 10.3, 'liso', BLANCO);
  caja(14.9, 17.5 - G, TOP, PAR, 10.3 - G, 10.3, 'liso', BLANCO);
  caja(14.9 - G, 14.9, TOP, PAR, 10.3 - G, 17.6 + G, 'liso', BEIGE);
  caja(14.9, 17.6, TOP, PAR, 17.6, 17.6 + G, 'liso', BEIGE);
  caja(17.6 - G, 17.6, TOP, PAR, 17.6 + G, 23.3, 'liso', BEIGE);
  caja(17.7 - G, 17.7, TOP, PAR, 23.3, 28.0, 'ladrillo', LAD);
  caja(0.1, 17.7 - G, TOP, PAR, 28.0 - G, 28.0, 'ladrillo', LAD);
  caja(0.1, 0.1 + G, TOP, PAR, 23.3, 28.0 - G, 'ladrillo', LAD);
  caja(0.1 + G, 2.7, TOP, PAR, 23.3, 23.3 + G, 'ladrillo', LAD);
  caja(2.7, 2.7 + G, TOP, PAR, 5.2, 23.3, 'liso', BEIGE);
  // Brick tower copings
  caja(2.6, 5.6, PAR + 0.15, PAR + 0.22, 0, 5.2, 'concreto', LOSA);
  caja(10.4, 13.4, PAR + 0.15, PAR + 0.22, 0, 3.2, 'concreto', LOSA);
  caja(14.6, 17.8, PAR + 0.15, PAR + 0.22, 4.2, 7.6, 'concreto', LOSA);

  // Set-back rooftop volume (stairs, lift and terrace room)
  caja(3.0, 8.6, TOP, 16.8, 8.6, 15.0, 'liso', BLANCO);
  caja(2.9, 8.7, 16.8, 16.95, 8.5, 15.1, 'concreto', LOSA);
  win('frente', 4.6, 8.0, TOP + 0.15, 16.4, 8.6, 4);
  win('der', 10.0, 12.0, 15.0, 16.3, 8.6, 2);
  win('izq', 11.0, 12.6, 15.2, 16.2, 3.0, 2);

  // Dark metal pergola over the front terrace
  for (const x of [5.9, 10.0]) {
    for (const z of [0.7, 4.4]) caja(x, x + 0.1, TOP, 15.6, z, z + 0.1, 'metal', MARCO);
  }
  caja(5.8, 10.2, 15.6, 15.72, 0.7, 0.8, 'metal', MARCO);
  caja(5.8, 10.2, 15.6, 15.72, 4.4, 4.5, 'metal', MARCO);
  for (let i = 0; i < 12; i++) {
    const x = 5.8 + i * 0.39;
    caja(x, x + 0.07, 15.72, 15.82, 0.5, 4.7, 'metal', MARCO);
  }
}
