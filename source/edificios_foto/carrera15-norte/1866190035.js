export const medidas = { ancho: 21.5, fondo: 25.8, alto: 17.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8d9599, GRIS2 = 0x7d8589, LAD = 0xa9593b, LAD2 = 0x9c5136;
  const NEGRO = 0x17181a, OSC = 0x3f484f, CLARO = 0xa9b2b3, CORT = 0xb9b9b0, TECHO = 0x2c2f38;
  const X0 = 0.35, X1 = 17.2, ZF = 0.1, ZB = 20.4;
  const YS = 5.0, YP = 15.6;
  const filas = [6.45, 9.45, 12.45], HV = 1.7;

  // ---------- main massing ----------
  caja(0.9, X1, 0, YS, 0.65, 20.2, 'ladrillo', LAD);        // recessed ground floor and semi-basement
  caja(X0, X1, YS, YP, ZF, ZB, 'ladrillo', LAD);            // overhanging upper floors
  caja(0.27, 17.28, 4.93, 5.05, 0.02, 20.48, 'concreto', GRIS2); // soffit slab edge

  // ---------- front concrete panels ----------
  const panelF = (a, b) => caja(a, b, YS, YP, 0, 0.3, 'concreto', GRIS);
  panelF(1.85, 5.6);
  panelF(8.0, 9.5);
  panelF(16.9, 17.28);
  // top concrete band and parapet
  caja(0.27, 17.28, 15.25, 15.7, 0, 0.3, 'concreto', GRIS);
  caja(0.27, 0.5, 15.25, 15.7, 0.3, 20.48, 'concreto', GRIS);
  caja(17.05, 17.28, 15.25, 15.7, 0.3, 20.48, 'concreto', GRIS);
  caja(0.5, 17.05, 15.25, 15.7, 20.25, 20.48, 'concreto', GRIS);
  techo(0.5, 17.05, 0.3, 20.25, 15.62, 'concreto', 0x86827a);

  // tall projecting pier
  caja(12.0, 14.0, 4.82, 17.7, -0.42, 1.1, 'concreto', GRIS);
  caja(11.93, 14.07, 17.7, 17.82, -0.49, 1.17, 'metal', 0x44484c);

  // ---------- window with narrow left pane ----------
  const venF = (a, b, y0, y1, p, vid, f) => {
    ventana('frente', a, b, y0, y1, p, {vidrio: vid, marco: NEGRO, grosor: 0.08});
    const m = a + (b - a) * f;
    caja(m - 0.035, m + 0.035, y0 + 0.04, y1 - 0.04, p - 0.055, p + 0.02, 'metal', NEGRO);
  };
  const vid2 = [CLARO, CLARO, 0x858c8e];
  const vid3 = [OSC, 0x6f7c85, OSC];
  const vid4 = [OSC, 0x75828b, 0x46515a];
  for (let i = 0; i < 3; i++) {
    const y = filas[i], t = y + HV;
    // corner glazing wrapping onto the left side
    ventana('frente', 0.37, 1.83, y, t, ZF, {vidrio: CLARO, marco: 0x4a4f52, grosor: 0.04, saliente: 0.03});
    ventana('izq', 0.12, 1.58, y, t, X0, {vidrio: CLARO, marco: 0x4a4f52, grosor: 0.04, saliente: 0.03});
    venF(5.63, 7.97, y, t, ZF, vid2[i], 0.2);
    venF(9.53, 11.98, y, t, ZF, vid3[i], 0.2);
    venF(14.02, 16.87, y, t, ZF, vid4[i], 0.18);
  }
  // open sash on the top floor
  cuad([5.68, 12.5, 0.05], [5.86, 12.5, -0.4], [5.86, 14.1, -0.4], [5.68, 14.1, 0.05], 'vidrio', 0x2c3236);

  // ---------- ground floor, front ----------
  const G = 0.65;
  ventana('frente', 0.93, 1.72, 3.15, 4.9, G, {vidrio: CORT, marco: NEGRO});
  ventana('izq', 0.7, 2.6, 3.15, 4.9, 0.9, {vidrio: CORT, marco: NEGRO, nx: 2});
  venF(6.1, 7.95, 3.15, 4.92, G, 0x33302e, 0.27);
  for (let k = 0; k < 9; k++) {                              // security bars
    const x = 6.7 + k * 0.14;
    caja(x, x + 0.02, 3.2, 4.87, G - 0.05, G + 0.01, 'metal', 0x6b5a50);
  }
  venF(9.5, 12.0, 3.15, 4.92, G, CORT, 0.2);
  venF(14.0, 16.75, 3.15, 4.92, G, CORT, 0.18);
  // semi-basement windows and vent
  ventana('frente', 9.6, 12.0, 0.5, 1.6, G, {vidrio: 0x6d7678, marco: NEGRO, nx: 3});
  ventana('frente', 14.0, 16.8, 0.5, 1.6, G, {vidrio: 0x8b9494, marco: NEGRO, nx: 3});
  caja(2.15, 3.95, 1.1, 1.72, G - 0.03, G + 0.05, 'metal', 0x0f1011);
  for (let k = 0; k < 4; k++) {
    const y = 1.2 + k * 0.14;
    caja(2.18, 3.92, y, y + 0.03, G - 0.06, G, 'metal', 0x303234);
  }
  // concrete columns under the overhang
  const cols = [[1.76, 2.1], [8.0, 8.4], [12.55, 12.98], [16.86, 17.28]];
  for (const c of cols) caja(c[0], c[1], 0, YS, 0.25, 0.85, 'concreto', GRIS);
  // small soffit lamps
  for (const x of [3.6, 13.3]) caja(x, x + 0.18, 4.8, 4.94, 0.35, 0.5, 'metal', 0x222222);
  // street plate on the corner
  pano('frente', 0.75, 1.3, 5.32, 5.56, 0.07, 'liso', 0x1f5a4c);
  caja(0.75, 1.3, 5.32, 5.56, 0.075, 0.12, 'liso', 0x1f5a4c);

  // ---------- left side ----------
  const panelI = (a, b) => caja(0.27, 0.5, YS, 15.3, a, b, 'concreto', GRIS);
  panelI(1.6, 5.0); panelI(8.0, 10.5); panelI(13.5, 17.0);
  const colI = [[5.0, 8.0], [10.5, 13.5], [17.0, 20.3]];
  colI.forEach((c, j) => {
    for (let i = 0; i < 3; i++)
      ventana('izq', c[0] + 0.04, c[1] - 0.04, filas[i], filas[i] + HV, X0,
        {vidrio: (i + j) % 2 ? OSC : CLARO, marco: NEGRO, nx: 2});
    ventana('izq', c[0] + 0.3, c[1] - 0.4, 3.15, 4.9, 0.9, {vidrio: CORT, marco: NEGRO, nx: 2});
  });
  for (const z of [4.6, 9.2, 15.0, 19.85]) caja(0.6, 1.1, 0, YS, z, z + 0.35, 'concreto', GRIS);

  // ---------- right side ----------
  const panelD = (a, b) => caja(17.05, 17.28, YS, 15.3, a, b, 'concreto', GRIS);
  panelD(0.3, 6.0); panelD(8.8, 11.2); panelD(14.0, 20.48);
  const colD = [[6.0, 8.8], [11.2, 14.0]];
  colD.forEach((c, j) => {
    for (let i = 0; i < 3; i++)
      ventana('der', c[0] + 0.04, c[1] - 0.04, filas[i], filas[i] + HV, X1,
        {vidrio: (i + j) % 2 ? 0x6f7c85 : OSC, marco: NEGRO, nx: 2});
  });
  ventana('der', 11.3, 13.9, 3.1, 4.8, X1, {vidrio: OSC, marco: NEGRO, nx: 2});
  ventana('der', 15.5, 18.0, 3.1, 4.8, X1, {vidrio: OSC, marco: NEGRO, nx: 2});

  // ---------- back ----------
  const colB = [[1.6, 4.6], [6.0, 8.4], [9.6, 12.0], [13.2, 16.2]];
  const conB = [[0.27, 1.4], [4.8, 5.8], [8.55, 9.45], [12.15, 13.05], [16.35, 17.28]];
  for (const c of conB) caja(c[0], c[1], YS, 15.3, 20.2, 20.48, 'concreto', GRIS);
  colB.forEach((c, j) => {
    for (let i = 0; i < 3; i++)
      ventana('fondo', c[0], c[1], filas[i], filas[i] + HV, ZB,
        {vidrio: (i + j) % 3 ? OSC : CLARO, marco: NEGRO, nx: 2});
    ventana('fondo', c[0], c[1], 3.1, 4.8, 20.2, {vidrio: OSC, marco: NEGRO, nx: 2});
  });
  caja(8.4, 9.5, 0, 2.2, 20.15, 20.26, 'metal', 0x2a2c2e);

  // ---------- penthouse: dark glazed band with corrugated roof ----------
  caja(0.5, 12.0, YP, 16.85, 0.3, 19.0, 'liso', 0x35373a);
  rejilla(0.5, 12.0, 15.72, 16.83, 10, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.3, {vidrio: i % 3 === 1 ? 0x4a4543 : 0x2b2d31, marco: 0x25272a, grosor: 0.05, saliente: 0.04});
  }, {margenX: 0, margenY: 0});
  rejilla(0.4, 18.9, 15.72, 16.83, 12, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.5, {vidrio: 0x2f3236, marco: 0x25272a, grosor: 0.05, saliente: 0.04});
  }, {margenX: 0, margenY: 0});
  rejilla(0.8, 11.8, 15.75, 16.8, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19.0, {vidrio: 0x3a4045, marco: 0x25272a});
  }, {margenX: 0.1, margenY: 0});
  caja(0.22, 12.0, 16.85, 16.95, -0.08, 19.2, 'metal', TECHO);
  for (let k = 0; k < 42; k++) {                             // corrugation at the eaves
    const x = 0.26 + k * 0.28;
    caja(x, x + 0.14, 16.94, 17.02, -0.1, 19.2, 'metal', TECHO);
  }
  // setback right part with its terrace
  caja(12.0, 15.6, YP, 16.7, 3.4, 18.0, 'liso', 0x55585a);
  ventana('frente', 12.2, 15.4, 15.75, 16.6, 3.4, {vidrio: OSC, marco: NEGRO, nx: 4});
  rejilla(3.6, 17.8, 15.75, 16.6, 8, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 15.6, {vidrio: OSC, marco: NEGRO});
  }, {margenX: 0.08, margenY: 0});
  caja(12.0, 16.5, 16.7, 16.82, 2.6, 18.3, 'metal', 0x4a4c50);
  for (const z of [2.7, 7.8, 12.9, 18.1]) caja(16.38, 16.46, YP, 16.72, z, z + 0.08, 'metal', NEGRO);
  baranda('der', 0.6, 20.2, 15.68, 17.16, {alto: 0.75, color: 0x2b2d30, cada: 0.4});
  // rooftop vents
  caja(3.4, 4.0, 16.9, 17.5, 8.0, 8.6, 'concreto', 0x77756f);
  caja(9.6, 10.6, 16.9, 17.6, 10.0, 11.0, 'concreto', 0x8a8780);
  caja(13.3, 14.2, 16.8, 17.5, 9.0, 9.9, 'metal', 0x8d9194);

  // for-sale signs
  caja(9.0, 10.2, 15.78, 16.62, 0.2, 0.32, 'liso', 0xe8e8e4);
  aviso('frente', 9.0, 10.2, 16.34, 16.62, 0.18, 'SE VENDE', {fondo: 0xc4453a, tinta: 0xffffff});
  aviso('frente', 9.0, 10.2, 15.78, 16.34, 0.18, 'RE/MAX', {fondo: 0xe8e8e4, tinta: 0x24407c});
  aviso('frente', 4.85, 5.8, 15.85, 16.55, 0.23, 'SE VENDE', {fondo: 0x71504d, tinta: 0xb98f88});
  aviso('frente', 0.6, 1.5, 15.85, 16.5, 0.23, 'SE VENDE', {fondo: 0x5d4544, tinta: 0xa27c76});

  // ---------- right annex over the garage entrance ----------
  caja(X1, 21.4, 2.2, 5.8, 1.45, 9.0, 'ladrillo', LAD2);
  caja(X1, 21.44, 5.8, 5.95, 1.38, 9.06, 'concreto', 0xa3a5a2);
  caja(X1, 21.1, 0, 2.2, 2.6, 9.0, 'liso', 0x191a1c);
  caja(21.1, 21.4, 0, 2.2, 1.45, 9.0, 'ladrillo', LAD2);
  baranda('frente', X1 + 0.08, 21.1, 0, 2.45, {alto: 2.18, color: 0x0c0d0e, cada: 0.16});
  caja(X1, 21.1, 1.05, 1.13, 2.4, 2.62, 'metal', 0x0c0d0e);
  caja(19.1, 19.2, 0, 2.2, 2.38, 2.62, 'metal', 0x0c0d0e);
  ventana('frente', 19.25, 20.25, 3.2, 5.1, 1.45, {vidrio: OSC, marco: NEGRO, nx: 2});
  for (let k = 0; k < 5; k++) {
    const x = 19.38 + k * 0.17;
    caja(x, x + 0.02, 3.25, 5.05, 1.39, 1.46, 'metal', 0x2a2a2a);
  }
  ventana('fondo', 18.2, 20.4, 3.3, 4.9, 9.0, {vidrio: OSC, marco: NEGRO, nx: 2});

  // ---------- rear yard: slab and boundary walls ----------
  caja(X1, 21.4, 0, 0.12, 9.0, 25.7, 'concreto', 0x85827b);
  caja(1.1, X1, 0, 0.12, 20.2, 25.7, 'concreto', 0x85827b);
  caja(21.2, 21.4, 0, 2.6, 9.0, 25.7, 'ladrillo', LAD2);
  caja(1.1, 21.2, 0, 2.6, 25.5, 25.7, 'ladrillo', LAD2);
  caja(1.1, 1.3, 0, 2.6, 20.2, 25.5, 'ladrillo', LAD2);
}
