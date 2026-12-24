export const medidas = { ancho: 21.8, fondo: 39.4, alto: 24 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8805f, LAD2 = 0x8c6549, BEI = 0xc9bfa6, BEI2 = 0xaea48d;
  const MAR = 0x3f352c, OSC = 0x56636d, CLA = 0xbcc4c6, NEG = 0x231f1d, ROOF = 0x8b8780, VER = 0x4f6b35;
  const HR = 21.1, HP = 21.7, S0 = 3.75, P = 3.0, HV = 1.55;

  // ---------- main masses ----------
  caja(0.6, 16.4, 0, HR, 0.65, 10, 'ladrillo', LAD);
  caja(4.0, 16.4, 0, HR, 10, 14, 'ladrillo', LAD);
  caja(0.45, 16.4, 0, HR, 14, 25.4, 'ladrillo', LAD);
  caja(3.8, 16.4, 0, HR, 25.4, 29.5, 'ladrillo', LAD);
  caja(0.25, 16.4, 0, HR, 29.5, 38.4, 'ladrillo', LAD);
  // right flank, stepping outwards
  caja(16.4, 17.0, 0, 22.1, 9, 13, 'ladrillo', LAD);
  caja(16.4, 17.0, 0, HR, 13, 38.4, 'ladrillo', LAD);

  // front layer (left part in brick, entrance left open)
  caja(1.7, 6.35, 0, 2.55, 0, 0.65, 'ladrillo', LAD);
  caja(8.75, 11.95, 0, 2.55, 0, 0.65, 'ladrillo', LAD);
  caja(1.7, 12.2, 2.55, 20.35, 0, 0.65, 'ladrillo', LAD);
  cuad([6.35, 2.55, 0], [8.75, 2.55, 0], [8.75, 2.55, 0.65], [6.35, 2.55, 0.65], 'liso', BEI2);
  // right bay in pale stone
  caja(12.2, 15.05, 2.45, 20.35, 0, 0.65, 'liso', BEI);
  cuad([11.95, 2.45, 0], [15.05, 2.45, 0], [15.05, 2.45, 0.65], [11.95, 2.45, 0.65], 'liso', BEI2);
  cuad([15.05, 2.45, 0], [15.4, 2.45, 0.325], [15.75, 2.45, 0.65], [15.05, 2.45, 0.65], 'liso', BEI2);
  pano('frente', 11.95, 12.2, 2.45, 2.55, 0, 'ladrillo', LAD);
  // pale crown
  caja(1.7, 15.05, 20.35, HR, 0, 0.65, 'liso', BEI);
  caja(1.7, 15.05, HR, HP, 0, 0.2, 'liso', BEI);

  // ---------- chamfered corners ----------
  const cha = (lado, t0, t1, y0, y1, off, mat, col) => {
    const q = (t) => lado === 0
      ? [1.15 + 0.55 * t - 0.763 * off, 0.65 - 0.65 * t - 0.646 * off]
      : [15.75 - 0.7 * t + 0.68 * off, 0.65 - 0.65 * t - 0.733 * off];
    const a = q(t0), b = q(t1);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  };
  cha(0, 0, 1, 0, 20.35, 0, 'ladrillo', LAD);
  cha(0, 0, 1, 20.35, HP, 0, 'liso', BEI);
  cha(1, 0, 1, 2.45, HP, 0, 'liso', BEI);
  cuad([1.7, HR, 0], [1.425, HR, 0.325], [1.15, HR, 0.65], [1.7, HR, 0.65], 'concreto', ROOF);
  cuad([15.05, HR, 0], [15.4, HR, 0.325], [15.75, HR, 0.65], [15.05, HR, 0.65], 'concreto', ROOF);

  const chaVent = (lado, y0, y1) => {
    cha(lado, 0.04, 1, y0, y1, 0.015, 'metal', MAR);
    cha(lado, 0.12, 0.6, y0 + 0.07, y1 - 0.07, 0.035, 'vidrio', CLA);
    cha(lado, 0.67, 0.93, y0 + 0.07, y1 - 0.07, 0.035, 'vidrio', OSC);
  };

  // ---------- windows with uneven pane rhythm ----------
  const banda = (a0, a1, y0, y1, cortes, tonos, dintel) => {
    const w = a1 - a0;
    ventana('frente', a0, a1, y0, y1, 0, { vidrio: OSC, marco: MAR, grosor: 0.07, saliente: 0.07 });
    const c = [0].concat(cortes, [1]);
    for (let i = 0; i < c.length - 1; i++) {
      const x0 = a0 + w * c[i], x1 = a0 + w * c[i + 1];
      const t = tonos[i % tonos.length];
      if (t === 1) pano('frente', x0 + 0.05, x1 - 0.05, y0 + 0.07, y1 - 0.07, -0.035, 'vidrio', CLA);
      if (t === 2) pano('frente', x0 + 0.05, x1 - 0.05, y0 + (y1 - y0) * 0.62, y1 - 0.07, -0.035, 'vidrio', CLA);
      if (i > 0) caja(x0 - 0.03, x0 + 0.03, y0 + 0.04, y1 - 0.04, -0.065, 0, 'metal', MAR);
    }
    if (dintel) pano('frente', a0 - 0.1, a1 + 0.1, y1, y1 + 0.24, -0.012, 'ladrillo', LAD2);
    caja(a0, a1, y0 - 0.06, y0, -0.07, 0, 'metal', MAR);
  };
  const largo = [0.03, 0.21, 0.245, 0.285, 0.465, 0.5, 0.695, 0.73, 0.77];
  const tonosL = [
    [1, 0, 0, 1, 2, 0, 2, 0, 1, 1],
    [1, 1, 0, 1, 1, 0, 1, 1, 0, 1],
    [0, 0, 1, 0, 0, 1, 1, 0, 1, 0]
  ];
  for (let f = 0; f < 6; f++) {
    const y0 = S0 + f * P, y1 = y0 + HV;
    chaVent(0, y0, y1);
    cha(0, 0, 1, y1, y1 + 0.24, 0.012, f === 5 ? 'liso' : 'ladrillo', f === 5 ? BEI : LAD2);
    chaVent(1, y0, y1);
    if (f < 2) {
      banda(1.7, 5.65, y0, y1, [0.4, 0.48, 0.9], f === 0 ? [1, 1, 1, 0] : [1, 1, 2, 0], true);
      banda(6.35, 8.55, y0, y1, [0.42, 0.59], f === 0 ? [1, 1, 1] : [0, 0, 0], true);
      banda(9.6, 11.85, y0, y1, [0.38, 0.55], f === 0 ? [0, 0, 0] : [2, 2, 2], true);
      if (f === 0) {
        // wooden slatted blinds of the first-floor window
        for (let k = 0; k < 9; k++) {
          const yy = y0 + 0.13 + k * 0.15;
          pano('frente', 9.7, 10.42, yy, yy + 0.09, -0.045, 'liso', 0x9b8259);
          pano('frente', 10.5, 10.8, yy, yy + 0.09, -0.045, 'liso', 0x9b8259);
          pano('frente', 10.88, 11.76, yy, yy + 0.09, -0.045, 'liso', 0x9b8259);
        }
      }
    } else if (f < 5) {
      banda(1.7, 11.75, y0, y1, largo, tonosL[f - 2], true);
    } else {
      // top floor: glazing runs on into the bay
      banda(1.7, 12.2, y0, y1, largo, [1, 1, 0, 1, 1, 0, 1, 1, 0, 1], false);
    }
    banda(f === 5 ? 12.2 : 12.35, 15.05, y0, y1, [0.07, 0.86], f % 2 ? [0, 2, 0] : [1, 1, 1], false);
    // stone panel joints under each bay window
    const b0 = f === 0 ? 2.45 : y0 - P + HV;
    for (let k = 1; k < 5; k++) {
      const x = 12.2 + k * 0.57;
      pano('frente', x - 0.012, x + 0.012, b0 + 0.02, y0 - 0.07, -0.008, 'liso', BEI2);
    }
    cha(1, 0.49, 0.52, b0 + 0.02, y0 - 0.02, 0.008, 'liso', BEI2);
  }
  for (let k = 1; k < 19; k++) {
    const x = 1.7 + k * 0.7026;
    pano('frente', x - 0.012, x + 0.012, 20.4, HP - 0.1, -0.008, 'liso', BEI2);
  }
  caja(1.7, 15.05, HP, HP + 0.06, -0.04, 0.22, 'metal', 0x6d6559);

  // ---------- ground floor ----------
  // entrance: steps and glazed doors in the recess
  caja(6.35, 8.75, 0, 0.15, -1.35, -0.7, 'ladrillo', 0x9c7361);
  caja(6.35, 8.75, 0, 0.3, -0.7, 0.65, 'ladrillo', 0x9c7361);
  caja(6.35, 8.75, 0.3, 0.33, -0.74, -0.6, 'concreto', 0x8d877c);
  ventana('frente', 6.4, 8.7, 0.3, 2.5, 0.64, { vidrio: 0x4b4f4b, marco: MAR, nx: 3, ny: 1, grosor: 0.08 });
  caja(8.35, 8.4, 1.0, 1.6, 0.5, 0.64, 'metal', 0xb09a62);
  // name and number
  aviso('frente', 9.15, 11.65, 1.85, 2.3, -0.02, 'Alcazar del Nogal', { fondo: LAD, tinta: 0x2a211c });
  aviso('frente', 9.95, 10.85, 1.42, 1.8, -0.02, '9-67', { fondo: LAD, tinta: 0x2a211c });
  aviso('frente', 11.7, 11.98, 2.72, 2.88, -0.02, '9-67', { fondo: 0x20242c, tinta: 0xffffff });

  // barred gates
  const porton = (a0, a1, y1, z) => {
    pano('frente', a0, a1, 0.02, y1, z - 0.01, 'metal', NEG);
    const n = Math.round((a1 - a0) / 0.17);
    for (let i = 0; i <= n; i++) {
      const x = a0 + 0.03 + (a1 - a0 - 0.06) * i / n;
      caja(x - 0.025, x + 0.025, 0.04, y1, z - 0.08, z, 'metal', 0x3a332f);
    }
    const m = (a0 + a1) / 2;
    caja(m - 0.06, m + 0.06, 0, y1, z - 0.11, z, 'metal', 0x2b2522);
    caja(a0, a1, 0.05, 0.15, z - 0.1, z, 'metal', 0x2b2522);
    caja(a0, a1, y1 - 0.1, y1, z - 0.1, z, 'metal', 0x2b2522);
  };
  porton(11.97, 15.78, 2.44, 0.65);

  // low brick wing on the right: second garage with planted terrace
  caja(16.4, 20.9, 0, 3.7, 0.8, 38.4, 'ladrillo', LAD);
  caja(16.4, 16.75, 0, 2.5, 0.3, 0.8, 'ladrillo', LAD);
  caja(20.55, 20.9, 0, 2.5, 0.3, 0.8, 'ladrillo', LAD);
  caja(16.4, 20.9, 2.5, 3.7, 0.3, 0.8, 'ladrillo', LAD);
  cuad([16.75, 2.5, 0.3], [20.55, 2.5, 0.3], [20.55, 2.5, 0.8], [16.75, 2.5, 0.8], 'liso', LAD2);
  porton(16.75, 20.55, 2.5, 0.8);
  pano('frente', 16.4, 20.9, 3.46, 3.7, 0.288, 'ladrillo', LAD2);
  baranda('frente', 16.45, 20.85, 3.7, 0.42, { alto: 1.1, color: NEG, cada: 0.16 });
  baranda('der', 0.45, 9, 3.7, 20.8, { alto: 1.1, color: NEG, cada: 0.25 });
  caja(16.6, 20.65, 3.7, 4.4, 0.6, 1.5, 'liso', VER);
  techo(17.0, 20.88, 1.5, 38.38, 3.715, 'concreto', ROOF);

  // front garden wall on the left with its railing
  caja(0.6, 6.2, 0, 2.3, -1.4, -1.15, 'ladrillo', LAD);
  caja(0.6, 0.85, 0, 2.3, -1.15, 0.65, 'ladrillo', LAD);
  caja(5.95, 6.2, 0, 2.3, -1.15, 0, 'ladrillo', LAD);
  pano('frente', 0.6, 6.2, 2.08, 2.3, -1.412, 'ladrillo', LAD2);
  baranda('frente', 0.65, 6.15, 2.3, -1.28, { alto: 0.4, color: 0xaaa9a3, cada: 0.14 });
  // planter in front of the name wall
  caja(8.9, 11.7, 0, 0.7, -1.4, 0, 'ladrillo', LAD);
  caja(9.05, 11.55, 0.7, 1.05, -1.25, -0.1, 'liso', VER);
  caja(9.5, 10.9, 1.05, 1.28, -0.95, -0.25, 'liso', 0x6f8a3c);

  // ---------- right side: blank brick, slim windows to the rear ----------
  for (let f = 0; f < 6; f++) {
    const y0 = S0 + f * P + 0.25;
    ventana('der', 15.2, 16.2, y0 + 0.2, y0 + 1.1, 17.0, { vidrio: OSC, marco: MAR });
    ventana('der', 20.5, 21.5, y0 + 0.2, y0 + 1.1, 17.0, { vidrio: OSC, marco: MAR });
    ventana('der', 27, 29.2, y0, y0 + 1.3, 17.0, { vidrio: OSC, marco: MAR, nx: 2 });
    ventana('der', 33, 35.2, y0, y0 + 1.3, 17.0, { vidrio: OSC, marco: MAR, nx: 2 });
    // light wells on the left side
    ventana('izq', 10.7, 13.3, y0 - 0.2, y0 + 1.3, 4.0, { vidrio: OSC, marco: MAR, nx: 3 });
    ventana('izq', 26.2, 28.8, y0 - 0.2, y0 + 1.3, 3.8, { vidrio: OSC, marco: MAR, nx: 3 });
  }

  // ---------- back ----------
  rejilla(0.8, 16.5, S0 - 0.75, S0 - 0.75 + 6 * P, 4, 6, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.55, a1 - 0.55, y0 + 0.75, y0 + 0.75 + HV, 38.4, { vidrio: OSC, marco: MAR, nx: 3 });
  });
  ventana('fondo', 6.5, 8.3, 0.05, 2.3, 38.4, { vidrio: 0x4b4f4b, marco: MAR, nx: 2 });

  // ---------- roof ----------
  techo(0.8, 16.2, 0.85, 9.98, HR + 0.015, 'concreto', ROOF);
  techo(4.2, 16.8, 10, 14, HR + 0.015, 'concreto', ROOF);
  techo(0.65, 16.8, 14.2, 25.2, HR + 0.015, 'concreto', ROOF);
  techo(4.0, 16.8, 25.2, 29.7, HR + 0.015, 'concreto', ROOF);
  techo(0.45, 16.8, 29.7, 38.2, HR + 0.015, 'concreto', ROOF);
  const pret = (x0, x1, z0, z1) => caja(x0, x1, HR, HP, z0, z1, 'ladrillo', LAD);
  pret(0.6, 1.15, 0.65, 0.85);
  pret(15.75, 16.4, 0.65, 0.85);
  pret(0.6, 0.8, 0.85, 10);
  pret(0.8, 4.2, 9.8, 10);
  pret(4.0, 4.2, 10, 14);
  pret(0.45, 4.2, 14, 14.2);
  pret(0.45, 0.65, 14.2, 25.4);
  pret(0.65, 4.0, 25.2, 25.4);
  pret(3.8, 4.0, 25.4, 29.5);
  pret(0.25, 4.0, 29.5, 29.7);
  pret(0.25, 0.45, 29.7, 38.4);
  pret(0.45, 17.0, 38.2, 38.4);
  pret(16.2, 16.4, 0.85, 9);
  pret(16.8, 17.0, 13, 38.2);
  // stair and lift head
  caja(7, 12, HR, 23.8, 16, 21, 'ladrillo', LAD);
  caja(6.9, 12.1, 23.8, 23.95, 15.9, 21.1, 'concreto', ROOF);
  ventana('izq', 17.5, 19.5, 22.3, 23.2, 7, { vidrio: OSC, marco: MAR, nx: 2 });
  pano('fondo', 8.8, 9.8, HR + 0.02, 23.1, 21.02, 'metal', 0x5a5650);
}
