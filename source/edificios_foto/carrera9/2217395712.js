export const medidas = { ancho: 85.4, fondo: 8.0, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OCRE = 0xb98235, OCRE2 = 0xa8742f, LAD = 0xa5603f, CREMA = 0xcfc3a6;
  const CONC = 0xa39c8e, TEJA = 0x8b8880, VID = 0x3f4a52, MARCO = 0xd8d5cb, OSC = 0x4a4038;
  const N = 6, X0 = 0.3, X1 = 85.1, W = (X1 - X0) / N;
  const HP = 2.6, PISOS = 5, HT = HP * PISOS, HPAR = 13.5, ZB = 7.9;

  for (let i = 0; i < N; i++) {
    const x = X0 + i * W, xe = x + W, c = x + W / 2;
    const d = i % 2 ? 0.7 : 0;

    // main volume and roof
    caja(x, xe, 0, HT, d, ZB, 'liso', OCRE);
    techo(x + 0.2, xe - 0.2, d + 0.2, ZB - 0.2, HT + 0.03, 'concreto', TEJA);
    // parapets
    caja(x, xe, HT, HPAR, d, d + 0.2, 'liso', OCRE);
    caja(x, xe, HT, HPAR, ZB - 0.2, ZB, 'liso', OCRE);
    caja(x, x + 0.2, HT, HPAR, d + 0.2, ZB - 0.2, 'liso', CREMA);
    caja(xe - 0.2, xe, HT, HPAR, d + 0.2, ZB - 0.2, 'liso', CREMA);
    caja(x, xe, HPAR, HPAR + 0.08, d - 0.06, d + 0.24, 'concreto', CONC);
    caja(x, xe, HPAR, HPAR + 0.08, ZB - 0.24, ZB, 'concreto', CONC);

    // plinth
    caja(x, c - 1.0, 0, 0.35, d - 0.06, d, 'concreto', CONC);
    caja(c + 1.0, xe, 0, 0.35, d - 0.06, d, 'concreto', CONC);

    // projecting brick strips, mirrored about the staircase
    const br = [[c - 4.1, c - 1.6], [c + 1.6, c + 4.1]];
    for (const [a, b] of br) {
      caja(a, b, 0.35, HPAR, d - 0.14, d, 'ladrillo', LAD);
      caja(a, b, 0.35, HT, ZB, ZB + 0.03, 'ladrillo', LAD);
    }

    // slab lines on the ochre bays
    for (let f = 1; f < PISOS; f++) {
      const y = f * HP;
      caja(x, c - 4.1, y - 0.06, y + 0.06, d - 0.03, d, 'liso', OCRE2);
      caja(c + 4.1, xe, y - 0.06, y + 0.06, d - 0.03, d, 'liso', OCRE2);
    }

    // apartment windows
    for (let f = 0; f < PISOS; f++) {
      const y0 = f * HP + 1.0, y1 = f * HP + 2.3;
      ventana('frente', c - 6.3, c - 4.7, y0, y1, d, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('frente', c + 4.7, c + 6.3, y0, y1, d, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('frente', c - 3.5, c - 2.2, y0, y1, d - 0.14, {vidrio: VID, marco: MARCO});
      ventana('frente', c + 2.2, c + 3.5, y0, y1, d - 0.14, {vidrio: VID, marco: MARCO});
      // rear facade
      ventana('fondo', c - 6.2, c - 4.8, y0, y1, ZB, {vidrio: VID, marco: MARCO});
      ventana('fondo', c + 4.8, c + 6.2, y0, y1, ZB, {vidrio: VID, marco: MARCO});
      ventana('fondo', c - 0.9, c + 0.9, y0 + 0.2, y1, ZB, {vidrio: VID, marco: MARCO});
    }

    // staircase windows on the half landings
    for (let f = 1; f < PISOS; f++) {
      const y = f * HP + 0.1;
      ventana('frente', c - 0.6, c + 0.6, y, y + 1.2, d, {vidrio: VID, marco: MARCO});
    }

    // entrance with canopy
    ventana('frente', c - 0.9, c + 0.9, 0.05, 2.15, d, {vidrio: 0x30363a, marco: OSC, nx: 2});
    caja(c - 1.4, c + 1.4, 2.3, 2.45, d - 0.9, d, 'concreto', CONC);

    // rooftop stair and water tank volume
    const rz0 = d + 0.6, rz1 = d + 5.6;
    caja(c - 3.8, c + 3.8, HT, 15.9, rz0, rz1, 'liso', OCRE);
    caja(c - 4.0, c + 4.0, 15.9, 16.1, rz0 - 0.2, rz1 + 0.2, 'liso', OCRE2);
    ventana('frente', c - 0.6, c + 0.6, 14.4, 15.3, rz0, {vidrio: VID, marco: OSC});
    pano('fondo', c - 0.45, c + 0.45, HT + 0.05, 15.1, rz1 + 0.02, 'metal', OSC);
  }

  // cream gable walls
  const dR = (N - 1) % 2 ? 0.7 : 0;
  caja(0.1, X0, 0, HPAR + 0.08, 0, ZB, 'liso', CREMA);
  caja(X1, 85.3, 0, HPAR + 0.08, dR, ZB, 'liso', CREMA);

  // left gable: brick strip with one window column
  caja(0.06, 0.1, 0.35, HPAR, 1.0, 2.9, 'ladrillo', LAD);
  for (let f = 0; f < PISOS; f++) {
    const y0 = f * HP + 1.0;
    ventana('izq', 1.35, 2.55, y0, y0 + 1.3, 0.06, {vidrio: VID, marco: MARCO, saliente: 0.04});
  }

  // subtle floor lines and plinths on both gables
  for (let f = 1; f < PISOS; f++) {
    const y = f * HP;
    pano('izq', 2.9, ZB, y - 0.04, y + 0.04, 0.08, 'liso', 0xb9ad91);
    pano('der', dR, ZB, y - 0.04, y + 0.04, 85.32, 'liso', 0xb9ad91);
  }
  caja(0.04, 0.1, 0, 0.35, 0, ZB, 'concreto', CONC);
  caja(85.3, 85.36, 0, 0.35, dR, ZB, 'concreto', CONC);
}
