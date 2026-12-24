export const medidas = { ancho: 12.8, fondo: 23.2, alto: 6.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xeceded, ESTUCO = 0xe2e4e5, GRIS = 0xb4b6ae, RAYA = 0x85887f;
  const MARRON = 0x4a2f28, MADERA = 0x5b3a2e, OSCURO = 0x39403f, CORTINA = 0xa9b0b0;
  const TEJA = 0x8b8d86, REMATE = 0x92958c, LAT = 0xc9c7bf;
  const X0 = 0.1, X1 = 12.8, ZB = 16.1, XR = 9.1;
  const YE = 5.35, YA = 5.55, YR = 6.35;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, YE, 0.9, ZB, 'concreto', LAT);
  caja(X0, X1, 2.65, YE, 0, 0.9, 'liso', BLANCO);
  caja(X0, 6.35, 0, 2.65, 0, 0.9, 'liso', BLANCO);
  caja(7.35, X1, 0, 2.65, 0, 0.9, 'liso', BLANCO);
  // rear wing, on the right half of the lot
  caja(7.4, X1, 0, 5.1, ZB, 23.1, 'concreto', LAT);
  caja(7.4, X1, 5.1, 5.3, ZB, 23.2, 'concreto', REMATE);
  techo(7.55, 12.65, ZB, 23.05, 5.31, 'concreto', TEJA);

  // ---------- Projecting central bay ----------
  caja(5.2, 9.1, 3.8, 4.98, -0.3, 0, 'liso', BLANCO);
  caja(4.95, 8.95, 2.93, 3.8, -0.6, 0, 'concreto', ESTUCO);
  caja(4.9, 9.0, 3.76, 3.84, -0.64, 0, 'liso', BLANCO);

  // ---------- Ribbed grey eaves ----------
  caja(X0, X1, 4.98, YE, -0.75, 0, 'concreto', GRIS);
  caja(X0, X1, 2.63, 2.93, -0.7, 0, 'concreto', GRIS);
  caja(X0, X1, 5.29, 5.36, -0.8, 0, 'liso', REMATE);
  caja(X0, X1, 2.89, 2.96, -0.75, 0, 'liso', REMATE);
  for (let i = 0; i < 70; i++) {
    const x = X0 + 0.08 + i * 0.18;
    pano('frente', x, x + 0.035, 5.0, 5.28, -0.756, 'liso', RAYA);
    pano('frente', x, x + 0.035, 2.65, 2.88, -0.706, 'liso', RAYA);
  }

  // ---------- Asymmetric gables ----------
  const gable = (z, col) => {
    cuad([X0, YE, z], [XR, YE, z], [XR, YR, z], [X0, YA, z], 'concreto', col);
    cuad([XR, YE, z], [X1, YE, z], [X1, YA, z], [XR, YR, z], 'concreto', col);
  };
  gable(-0.5, BLANCO);
  gable(ZB, LAT);
  // side walls below the slopes
  pano('izq', -0.5, ZB, YE, YA, X0, 'concreto', LAT);
  pano('der', -0.5, ZB, YE, YA, X1, 'concreto', LAT);

  // ---------- Two-slope roof with edge trim ----------
  const ZF = -0.8, T = 0.1;
  const falda = (xa, ya, xb, yb) => {
    cuad([xa, ya + T, ZF], [xb, yb + T, ZF], [xb, yb + T, ZB], [xa, ya + T, ZB], 'concreto', TEJA);
    cuad([xa, ya, ZF], [xb, yb, ZF], [xb, yb, -0.5], [xa, ya, -0.5], 'liso', REMATE);
    cuad([xa, ya - 0.02, ZF], [xb, yb - 0.02, ZF], [xb, yb + T, ZF], [xa, ya + T, ZF], 'concreto', REMATE);
    cuad([xa, ya, ZB], [xb, yb, ZB], [xb, yb + T, ZB], [xa, ya + T, ZB], 'concreto', REMATE);
    // overlaps between roofing sheets
    for (let k = 1; k < 9; k++) {
      const z = ZF + k * 1.85;
      cuad([xa, ya + T + 0.012, z], [xb, yb + T + 0.012, z],
           [xb, yb + T + 0.012, z + 0.07], [xa, ya + T + 0.012, z + 0.07], 'liso', 0x74766f);
    }
  };
  falda(X0, YA, XR, YR);
  falda(XR, YR, X1, YA);
  pano('izq', ZF, ZB, YA - 0.02, YA + T, X0, 'concreto', REMATE);
  pano('der', ZF, ZB, YA - 0.02, YA + T, X1, 'concreto', REMATE);

  // ---------- Upper floor windows ----------
  const vano = (a0, a1, y0, y1, p, cortes, vidrios) => {
    for (let i = 0; i < cortes.length - 1; i++) {
      ventana('frente', a0 + (a1 - a0) * cortes[i], a0 + (a1 - a0) * cortes[i + 1],
        y0, y1, p, { vidrio: vidrios[i], marco: MARRON, grosor: 0.06, saliente: 0.06 });
    }
  };
  // left: dark band
  vano(0.25, 5.15, 3.84, 4.95, 0, [0, 0.12, 0.34, 0.62, 0.9, 1],
    [OSCURO, OSCURO, OSCURO, OSCURO, OSCURO]);
  // centre: curtains either side of a narrow opening pane
  vano(5.25, 9.05, 3.86, 4.95, -0.3, [0, 0.43, 0.57, 1], [CORTINA, OSCURO, CORTINA]);
  // right: four panes
  vano(9.2, 12.7, 3.84, 4.95, 0, [0, 0.17, 0.52, 0.87, 1],
    [CORTINA, CORTINA, CORTINA, CORTINA]);
  // sills
  caja(0.15, 4.95, 3.77, 3.84, -0.1, 0, 'liso', MARRON);
  caja(9.1, 12.75, 3.77, 3.84, -0.1, 0, 'liso', MARRON);

  // ---------- Ground floor ----------
  // large living-room window
  vano(0.3, 4.85, 0.6, 2.58, 0, [0, 0.2, 0.4, 0.6, 0.8, 1],
    [CORTINA, CORTINA, CORTINA, CORTINA, CORTINA]);
  caja(0.25, 4.9, 0.52, 0.6, -0.1, 0, 'liso', MARRON);
  caja(X0, 6.35, 0, 0.18, -0.04, 0, 'concreto', 0x9b9a92);

  // recessed entrance
  caja(6.35, 7.35, 0, 0.12, 0.1, 0.9, 'concreto', 0x9a8f86);
  caja(6.4, 7.05, 0.12, 2.35, 0.82, 0.9, 'liso', MADERA);
  caja(6.92, 6.97, 1.0, 1.3, 0.77, 0.82, 'metal', 0xb9b09a);
  ventana('frente', 7.05, 7.33, 0.12, 2.35, 0.9, { vidrio: OSCURO, marco: MARRON, grosor: 0.04 });
  ventana('frente', 6.4, 7.33, 2.35, 2.63, 0.9, { vidrio: OSCURO, marco: MARRON, grosor: 0.04 });

  // wooden garage doors with a row of small lights
  caja(7.6, 12.6, 0, 2.58, -0.06, 0, 'liso', MARRON);
  rejilla(7.68, 12.52, 0.06, 2.5, 4, 1, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, -0.1, -0.06, 'liso', MADERA);
    const n = 6, w = (a1 - a0) / n;
    for (let i = 1; i < n; i++) {
      pano('frente', a0 + i * w - 0.012, a0 + i * w + 0.012, y0, 1.9, -0.106, 'liso', 0x35211c);
    }
    rejilla(a0 + 0.05, a1 - 0.05, 2.02, 2.32, 4, 1, (b0, b1, c0, c1) => {
      pano('frente', b0, b1, c0, c1, -0.107, 'vidrio', 0x9aa4a5);
    }, { margenX: 0.05, margenY: 0 });
  }, { margenX: 0.03, margenY: 0 });

  // downpipe at the right-hand end
  caja(12.68, 12.77, 0, 4.98, -0.1, 0, 'metal', 0xc4c5c0);

  // ---------- Rear (inferred) ----------
  for (let f = 0; f < 2; f++) {
    const y = f * 2.7;
    ventana('fondo', 0.9, 3.3, y + 0.95, y + 2.25, ZB, { vidrio: OSCURO, marco: MARRON, nx: 3 });
    ventana('fondo', 4.2, 6.6, y + (f ? 0.95 : 0.1), y + 2.25, ZB, { vidrio: OSCURO, marco: MARRON, nx: 3 });
    ventana('fondo', 8.1, 9.8, y + 0.95, y + 2.2, 23.1, { vidrio: OSCURO, marco: MARRON, nx: 2 });
    ventana('fondo', 10.5, 12.2, y + 0.95, y + 2.2, 23.1, { vidrio: OSCURO, marco: MARRON, nx: 2 });
    ventana('izq', 18.2, 20.6, y + 0.95, y + 2.2, 7.4, { vidrio: OSCURO, marco: MARRON, nx: 3 });
  }
  caja(X0, 7.4, 2.65, 2.85, ZB - 0.05, ZB + 0.08, 'concreto', GRIS);
}
