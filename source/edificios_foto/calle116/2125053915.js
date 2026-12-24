export const medidas = { ancho: 20.1, fondo: 37.7, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 20.1, F = 37.7, ZF = 15, BX0 = 3.3, BX1 = 16.8;
  const CREMA = 0xd3c9b0, CREMA2 = 0xc2b89f, LADR = 0x9c553c, LADR2 = 0x864731;
  const LAMA = 0x8d8b7a, LAMA2 = 0x67665a, MARCO = 0x3b3a37, VID = 0x74828a;
  const OSC = 0x34332f, GRIS = 0x9a968b, TEJ = 0x77736a;
  const R = 14.7, P = 15.4, PISO = 2.7, S0 = 1.9, HV = 1.65;

  // ---------- main volumes, with the entrance recessed ----------
  caja(0, W, 3.2, R, 0, ZF, 'liso', CREMA);
  caja(0, 11.5, 0, 3.2, 0, ZF, 'liso', CREMA);
  caja(13.8, W, 0, 3.2, 0, ZF, 'liso', CREMA);
  caja(11.5, 13.8, 0, 3.2, 1.8, ZF, 'liso', CREMA2);
  caja(BX0, BX1, 0, R, ZF, F - 0.15, 'liso', CREMA);
  techo(0, W, 0, ZF, R + 0.02, 'concreto', TEJ);
  techo(BX0, BX1, ZF, F - 0.15, R + 0.02, 'concreto', TEJ);

  // parapets
  caja(0, W, R, P, 0, 0.2, 'liso', CREMA);
  caja(0, 0.2, R, P, 0.2, ZF, 'liso', CREMA);
  caja(W - 0.2, W, R, P, 0.2, ZF, 'liso', CREMA);
  caja(0, BX0, R, P, ZF - 0.2, ZF, 'liso', CREMA);
  caja(BX1, W, R, P, ZF - 0.2, ZF, 'liso', CREMA);
  caja(BX0, BX0 + 0.2, R, P, ZF, F - 0.15, 'liso', CREMA);
  caja(BX1 - 0.2, BX1, R, P, ZF, F - 0.15, 'liso', CREMA);
  caja(BX0, BX1, R, P, F - 0.35, F - 0.15, 'liso', CREMA);
  // coping
  caja(0, W, P, P + 0.08, -0.08, 0.25, 'concreto', GRIS);

  // ---------- brick piers ----------
  caja(0, 1.8, 0, 15.8, -0.35, 0.4, 'ladrillo', LADR);
  caja(10, 12, 3.2, 16.4, -0.35, 0.9, 'ladrillo', LADR);
  caja(10, 11.5, 0, 3.2, -0.35, 0.4, 'ladrillo', LADR);
  caja(18.9, W, 0, 15.8, -0.35, 0.4, 'ladrillo', LADR);
  caja(0, 1.85, 15.8, 15.92, -0.4, 0.45, 'concreto', LADR2);
  caja(9.95, 12.05, 16.4, 16.55, -0.4, 0.95, 'concreto', OSC);
  caja(18.85, W, 15.8, 15.92, -0.4, 0.45, 'concreto', LADR2);

  // brick base
  caja(1.8, 10, 0, 0.9, -0.1, 0, 'ladrillo', LADR2);
  caja(13.8, 18.9, 0, 0.9, -0.1, 0, 'ladrillo', LADR2);

  // ---------- main facade windows ----------
  const cols = [
    [1.95, 3.85, 2], [7.75, 9.8, 2], [12.15, 14.05, 2], [15.3, 16.45, 1], [16.95, 18.75, 2]
  ];
  for (let i = 0; i < 5; i++) {
    const y = S0 + i * PISO;
    for (let c = 0; c < cols.length; c++) {
      if (i === 0 && c === 2) continue;
      const a = cols[c][0], b = cols[c][1];
      ventana('frente', a, b, y, y + HV, 0, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: cols[c][2], ny: 1});
      // light curtains seen as a pale strip in one of the panes
      caja(a - 0.05, b + 0.05, y - 0.12, y, -0.14, 0, 'concreto', GRIS);
    }
  }

  // ---------- full-height vertical louvre panel ----------
  caja(4.15, 7.4, 2.0, 14.75, -0.06, 0, 'liso', LAMA2);
  const nl = 17;
  for (let k = 0; k < nl; k++) {
    const x = 4.15 + k * (3.25 - 0.1) / (nl - 1);
    caja(x, x + 0.1, 2.0, 14.75, -0.2, -0.06, 'metal', LAMA);
  }
  for (let i = 1; i < 5; i++) {
    const y = 1.55 + i * PISO;
    caja(4.15, 7.4, y, y + 0.07, -0.22, -0.06, 'metal', LAMA2);
  }

  // ---------- entrance ----------
  for (let s = 0; s < 5; s++) {
    caja(11.5, 13.8, s * 0.18, (s + 1) * 0.18, -1.3 + s * 0.3, 1.8, 'ladrillo', s % 2 ? LADR : LADR2);
  }
  caja(11.3, 11.5, 0, 1.1, -1.3, 0, 'ladrillo', LADR);
  caja(13.8, 14.0, 0, 1.1, -1.3, 0, 'ladrillo', LADR);
  pano('frente', 11.5, 13.8, 0.9, 3.2, 1.79, 'liso', 0x3a2a22);
  ventana('frente', 11.7, 13.6, 0.9, 3.05, 1.78, {vidrio: 0x2c3236, marco: 0x2b2622, grosor: 0.09, nx: 3, ny: 1});
  caja(10.1, 14.3, 3.2, 3.8, -0.85, 0, 'concreto', 0xcfc6b0);
  aviso('frente', 10.2, 14.2, 3.51, 3.78, -0.87, 'EDIFICIO SICARARE', {fondo: 0xcfc6b0, tinta: 0x2a2622});
  aviso('frente', 10.2, 14.2, 3.22, 3.5, -0.87, 'CALLE 118 54-45', {fondo: 0xcfc6b0, tinta: 0x2a2622});

  // ---------- roof terrace: penthouse set back + dark pergola ----------
  caja(0.4, 19.7, R, 17.4, 3.2, 11, 'liso', CREMA2);
  caja(0.3, 19.8, 17.4, 17.55, 3.1, 11.1, 'concreto', 0x5d5a53);
  rejilla(0.6, 19.5, 14.95, 17.2, 8, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.2, {vidrio: 0x59666c, marco: OSC, nx: 2, ny: 1});
  }, {margenX: 0.12, margenY: 0});
  const tramos = [[1.9, 9.9], [12.1, 18.8]];
  for (const t of tramos) {
    const n = Math.round((t[1] - t[0]) / 1.35);
    caja(t[0], t[1], 16.72, 16.84, 0.5, 0.62, 'metal', OSC);
    for (let k = 0; k <= n; k++) {
      const x = t[0] + k * (t[1] - t[0] - 0.08) / n;
      caja(x, x + 0.08, R, 16.72, 0.5, 0.6, 'metal', OSC);
      cuad([x, 16.84, 0.5], [x + 0.08, 16.84, 0.5], [x + 0.08, 17.42, 3.2], [x, 17.42, 3.2], 'metal', OSC);
      cuad([x, 16.72, 0.5], [x, 16.86, 0.5], [x, 17.42, 3.2], [x, 17.28, 3.2], 'metal', OSC);
    }
    inclinado(t[0], t[1], 16.8, 0.5, 17.38, 3.2, 'vidrio', 0x7d8686);
    baranda('frente', t[0], t[1], P + 0.08, 0.1, {alto: 0.6, color: OSC, cada: 0.3});
  }
  // stair / lift core and vents
  caja(8.2, 12.2, R, 18.05, 11, 15.5, 'ladrillo', LADR);
  caja(8.1, 12.3, 18.05, 18.2, 10.9, 15.6, 'concreto', GRIS);
  caja(5, 6.2, R, 15.9, 21, 22.2, 'concreto', GRIS);
  caja(13.5, 14.7, R, 15.9, 27, 28.2, 'concreto', GRIS);

  // ---------- rear wing and courtyards ----------
  for (let i = 0; i < 5; i++) {
    const y = S0 + i * PISO;
    rejilla(BX0 + 0.5, BX1 - 0.5, y, y + HV, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, F - 0.15, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      caja(a0, a1, y0 - 0.1, y0, F - 0.15, F - 0.03, 'concreto', GRIS);
    }, {margenX: 0.5, margenY: 0});
    ventana('fondo', 0.8, 2.5, y, y + HV, ZF, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 17.6, 19.3, y, y + HV, ZF, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    for (let k = 0; k < 5; k++) {
      const z = 16.6 + k * 4.2;
      ventana('izq', z, z + 1.8, y, y + HV, BX0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      ventana('der', z, z + 1.8, y, y + HV, BX1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
  }
  // rear service door
  pano('fondo', 9.6, 10.5, 0, 2.1, F - 0.13, 'metal', 0x4a4a46);

  // party walls: exposed slab lines on the blank sides
  for (let i = 1; i <= 5; i++) {
    const y = 0.9 + i * PISO;
    pano('izq', 0.45, ZF, y - 0.12, y + 0.12, -0.01, 'concreto', CREMA2);
    pano('der', 0.45, ZF, y - 0.12, y + 0.12, W + 0.01, 'concreto', CREMA2);
  }
}
