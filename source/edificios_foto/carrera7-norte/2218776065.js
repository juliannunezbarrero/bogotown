export const medidas = { ancho: 25.0, fondo: 19.6, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 25, ZF = 0.6, ZB = 19.1, ZR = 9.85, H = 4.6, HR = 7.2;
  const PARED = 0xa9b3b0, JUNTA = 0x87918f, ZOCALO = 0x85857f, TECHO = 0x8b9492;
  const NERVIO = 0x737d7c, MARCO = 0x596264, OSCURO = 0x24282b, VIDRIO = 0x71858c;
  const xi = z => 2.7 * (z - ZF) / (ZB - ZF); // oblique left boundary
  const E0 = 17.8, E1 = 23.6, EH = 3.7, ZE = 2.2; // vehicle entrance

  // Main body, behind the entrance recess
  caja(2.75, W - 0.05, 0, H - 0.05, ZE, ZB - 0.05, 'liso', PARED);

  // Front wall around the entrance
  pano('frente', 0, E0, 0, H, ZF, 'liso', PARED);
  pano('frente', E1, W, 0, H, ZF, 'liso', PARED);
  pano('frente', E0, E1, EH, H, ZF, 'liso', PARED);

  // Side walls with gables
  cuad([0, 0, ZF], [xi(ZR), 0, ZR], [xi(ZR), HR, ZR], [0, H, ZF], 'liso', PARED);
  cuad([xi(ZR), 0, ZR], [2.7, 0, ZB], [2.7, H, ZB], [xi(ZR), HR, ZR], 'liso', PARED);
  cuad([W, 0, ZF], [W, 0, ZR], [W, HR, ZR], [W, H, ZF], 'liso', PARED);
  cuad([W, 0, ZR], [W, 0, ZB], [W, H, ZB], [W, HR, ZR], 'liso', PARED);
  pano('fondo', 2.7, W, 0, H, ZB, 'liso', PARED);

  // Front plinth, pilasters and sheet-metal seams
  caja(0, E0, 0, 0.45, ZF - 0.06, ZF + 0.05, 'concreto', ZOCALO);
  caja(E1, W, 0, 0.45, ZF - 0.06, ZF + 0.05, 'concreto', ZOCALO);
  const n = 5, paso = E0 / n;
  for (let i = 0; i <= n; i++) {
    const x = Math.min(Math.max(i * paso - 0.11, 0), E0 - 0.22);
    caja(x, x + 0.22, 0, H, ZF - 0.12, ZF + 0.05, 'metal', JUNTA);
  }
  for (let x = 0.6; x < E0 - 0.2; x += 0.593) {
    caja(x - 0.02, x + 0.02, 0.45, 3.5, ZF - 0.035, ZF + 0.02, 'metal', JUNTA);
  }
  caja(0, E0, 3.46, 3.56, ZF - 0.08, ZF + 0.03, 'metal', MARCO);

  // Continuous high window strip
  for (let i = 0; i < n; i++) {
    ventana('frente', i * paso + 0.2, (i + 1) * paso - 0.2, 3.6, 4.4, ZF - 0.01,
      {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 5, ny: 1});
  }

  // Recessed entrance
  cuad([E0, 0, ZF], [E0, 0, ZE], [E0, EH, ZE], [E0, EH, ZF], 'liso', 0x5c6464);
  cuad([E1, 0, ZF], [E1, 0, ZE], [E1, EH, ZE], [E1, EH, ZF], 'liso', 0x5c6464);
  cuad([E0, EH, ZF], [E1, EH, ZF], [E1, EH, ZE], [E0, EH, ZE], 'liso', 0x444b4d);
  techo(E0, E1, ZF, ZE, 0.03, 'concreto', 0x77777a);
  pano('frente', E0, E1, 0, EH, ZE - 0.02, 'liso', OSCURO);
  ventana('frente', E0 + 0.12, E1 - 0.12, 0.08, 2.75, ZE - 0.04,
    {vidrio: 0x2d383e, marco: 0x3b4346, nx: 4, ny: 1});
  ventana('frente', E0 + 0.12, E1 - 0.12, 2.82, 3.6, ZE - 0.04,
    {vidrio: 0x3c4a50, marco: 0x3b4346, nx: 4, ny: 1});
  caja(E0 - 0.12, E0 + 0.1, 0, EH, ZF - 0.13, ZF + 0.12, 'metal', MARCO);
  caja(E1 - 0.1, E1 + 0.12, 0, EH, ZF - 0.13, ZF + 0.12, 'metal', MARCO);

  // Sign fascia over the entrance
  caja(E0 - 0.12, E1 + 0.12, EH, 5.05, 0.3, 1.5, 'metal', 0x98a3a5);
  aviso('frente', E0 + 0.8, E1 - 0.8, 3.98, 4.86, 0.28, 'TEKNO', {fondo: 0xa7b1b4, tinta: 0x344f7b});

  // Pitched roof, ridge parallel to the street
  cuad([0, H, ZF], [W, H, ZF], [W, HR, ZR], [xi(ZR), HR, ZR], 'metal', TECHO);
  cuad([xi(ZR), HR, ZR], [W, HR, ZR], [W, H, ZB], [2.7, H, ZB], 'metal', TECHO);

  // Raised ribs of the corrugated sheets
  for (let k = 0; k <= 48; k++) {
    const t = k / 48;
    const a = t * (W - 0.04) + 0.02;
    const b = xi(ZR) + t * (W - xi(ZR) - 0.04) + 0.02;
    const c = 2.7 + t * (W - 2.7 - 0.04) + 0.02;
    cuad([a, H, ZF], [b, HR, ZR], [b, HR + 0.07, ZR], [a, H + 0.07, ZF], 'metal', NERVIO);
    cuad([b, HR, ZR], [c, H, ZB], [c, H + 0.07, ZB], [b, HR + 0.07, ZR], 'metal', NERVIO);
  }

  // Translucent roof sheets
  const yf = z => H + (HR - H) * (z - ZF) / (ZR - ZF) + 0.03;
  const yb = z => H + (HR - H) * (ZB - z) / (ZB - ZR) + 0.03;
  for (let i = 0; i < 4; i++) {
    const x = 4.2 + i * 5.2;
    cuad([x, yf(2.6), 2.6], [x + 0.9, yf(2.6), 2.6], [x + 0.9, yf(8.8), 8.8], [x, yf(8.8), 8.8], 'liso', 0xb4bfbe);
    cuad([x, yb(11), 11], [x + 0.9, yb(11), 11], [x + 0.9, yb(17.2), 17.2], [x, yb(17.2), 17.2], 'liso', 0xb4bfbe);
  }

  // Ridge cap, gutters and downpipes
  caja(xi(ZR), W, HR - 0.08, HR + 0.14, ZR - 0.2, ZR + 0.2, 'metal', 0x7b8584);
  caja(0, E0 - 0.12, H - 0.14, H + 0.1, ZF - 0.16, ZF + 0.08, 'metal', 0x707a7b);
  caja(E1 + 0.12, W, H - 0.14, H + 0.1, ZF - 0.16, ZF + 0.08, 'metal', 0x707a7b);
  caja(2.7, W, H - 0.14, H + 0.08, ZB - 0.08, ZB + 0.02, 'metal', 0x707a7b);
  caja(W - 0.2, W - 0.08, 0, H, ZF - 0.12, ZF + 0.02, 'metal', 0x707a7b);

  // Gable trims
  cuad([0, H - 0.18, ZF], [xi(ZR), HR - 0.18, ZR], [xi(ZR), HR + 0.07, ZR], [0, H + 0.07, ZF], 'metal', NERVIO);
  cuad([xi(ZR), HR - 0.18, ZR], [2.7, H - 0.18, ZB], [2.7, H + 0.07, ZB], [xi(ZR), HR + 0.07, ZR], 'metal', NERVIO);

  // Rear: inferred high windows and service door
  rejilla(3.4, W - 0.6, 3.3, 4.2, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB + 0.01, {vidrio: VIDRIO, marco: MARCO, nx: 4, ny: 1});
  }, {margenX: 0.35, margenY: 0});
  caja(12, 13.1, 0, 2.2, ZB - 0.03, ZB + 0.05, 'metal', MARCO);
}
