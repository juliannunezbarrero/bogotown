export const medidas = { ancho: 14.6, fondo: 6.0, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5f49, LAD2 = 0x875040, AMA = 0xd9c04a, OSC = 0x2b2726;
  const TEJA = 0x8b8680, CONC = 0xa39b90, BLA = 0xd8d6cc, VID = 0x39434a;
  const X0 = 0.5, X1 = 10.7, X2 = 14.35;
  const F = 0.1, B = 5.95, W = 3.25, G = 4.1; // front, back, wing front, recessed entrance
  const H0 = 6.85, H1 = 5.7, H2 = 5.35;
  const yr = x => H0 + (H1 - H0) * (x - X0) / (X1 - X0);

  // ---------- main two-storey volume with roof falling to the right ----------
  caja(X0, X1, 0, H1, F, B, 'ladrillo', LAD);
  cuad([X0, H1, F], [X1, H1, F], [X1, H1 + 0.01, F], [X0, H0, F], 'ladrillo', LAD);
  cuad([X0, H1, B], [X1, H1, B], [X1, H1 + 0.01, B], [X0, H0, B], 'ladrillo', LAD);
  pano('izq', F, B, H1, H0, X0, 'ladrillo', LAD);

  // roof sheet, soffit and fascias
  const zf = -0.15, t = 0.14;
  cuad([X0, H0 + t, zf], [X1, H1 + t, zf], [X1, H1 + t, B], [X0, H0 + t, B], 'liso', TEJA);
  cuad([X0, H0, zf], [X1, H1, zf], [X1, H1, F], [X0, H0, F], 'liso', CONC);
  cuad([X0, H0, zf], [X1, H1, zf], [X1, H1 + t, zf], [X0, H0 + t, zf], 'liso', 0x4a423e);
  cuad([X0, H0, B], [X1, H1, B], [X1, H1 + t, B], [X0, H0 + t, B], 'liso', 0x4a423e);
  pano('izq', zf, B, H0, H0 + t, X0, 'liso', 0x4a423e);
  pano('der', zf, B, H1, H1 + t, X1, 'liso', OSC);
  // corrugation ribs on the roof
  for (let i = 1; i < 12; i++) {
    const z = zf + (B - zf) * i / 12;
    cuad([X0, H0 + t, z], [X1, H1 + t, z], [X1, H1 + t + 0.01, z + 0.07], [X0, H0 + t + 0.01, z + 0.07], 'liso', 0x77726c);
  }

  // ---------- right wing, set back, upper floor over a recessed entrance ----------
  caja(X1, X2, 0, 2.75, G, B, 'ladrillo', LAD2);
  caja(X1, X2, 2.75, H2, W, B, 'ladrillo', LAD);
  cuad([X1, H2, W], [X2, H2, W], [X2, H2 + 0.01, W], [X1, H1, W], 'ladrillo', LAD);
  cuad([X1, H2, B], [X2, H2, B], [X2, H2 + 0.01, B], [X1, H1, B], 'ladrillo', LAD);
  cuad([X1, H1 + t, W - 0.03], [X2, H2 + t, W - 0.03], [X2, H2 + t, B], [X1, H1 + t, B], 'liso', TEJA);
  cuad([X1, H1 - 0.08, W - 0.03], [X2, H2 - 0.08, W - 0.03], [X2, H2 + t, W - 0.03], [X1, H1 + t, W - 0.03], 'liso', OSC);
  cuad([X1, H1, B], [X2, H2, B], [X2, H2 + t, B], [X1, H1 + t, B], 'liso', OSC);
  pano('der', W - 0.03, B, H2 - 0.08, H2 + t, X2 + 0.02, 'liso', OSC);
  // dark canopy slab over the entrance and its corner pier
  caja(X1, X2 + 0.02, 2.55, 2.8, W - 0.04, G, 'liso', OSC);
  caja(X2 - 0.35, X2, 0, 2.55, W, W + 0.35, 'ladrillo', LAD);

  // ---------- main facade: plinth and slab line ----------
  caja(X0, X1, 0, 0.25, F - 0.04, F, 'concreto', CONC);
  caja(X0, 3.9, 2.62, 2.74, F - 0.03, F, 'concreto', 0x8a6a5a);

  // left bay: gridded window, yellow strip beside it
  ventana('frente', 2.1, 3.8, 3.65, 5.15, F, {vidrio: VID, marco: BLA, nx: 5, ny: 4, grosor: 0.05});
  caja(2.0, 3.9, 3.53, 3.65, F - 0.09, F, 'concreto', CONC);
  ventana('frente', 2.1, 3.8, 0.95, 2.35, F, {vidrio: VID, marco: BLA, nx: 4, ny: 3, grosor: 0.05});
  caja(4.35, 5.2, 0.25, 5.3, F - 0.03, F, 'liso', AMA);

  // balcony bay: dark door, slab and black railing
  pano('frente', 5.75, 7.25, 2.8, 5.2, F - 0.015, 'liso', OSC);
  ventana('frente', 5.85, 6.45, 2.85, 5.0, F - 0.015, {vidrio: VID, marco: 0x3a2a24, ny: 3});
  caja(6.52, 7.15, 2.83, 5.0, F - 0.06, F, 'liso', 0x3d2a23);
  caja(5.55, 7.45, 2.62, 2.8, -0.85, F, 'concreto', 0x6d564b);
  baranda('frente', 5.58, 7.42, 2.8, -0.82, {alto: 0.95, color: 0x1f1d1d, cada: 0.14});
  baranda('izq', -0.82, F, 2.8, 5.58, {alto: 0.95, color: 0x1f1d1d, cada: 0.14});
  baranda('der', -0.82, F, 2.8, 7.42, {alto: 0.95, color: 0x1f1d1d, cada: 0.14});
  // ground floor below the balcony
  caja(5.9, 6.9, 0.05, 2.2, F - 0.06, F, 'liso', 0x35251f);
  caja(5.8, 7.0, 2.2, 2.32, F - 0.09, F, 'concreto', CONC);

  // right bay: latticed window, yellow spandrel, ground window
  ventana('frente', 7.9, 9.45, 3.65, 5.05, F, {vidrio: 0x59636a, marco: BLA, nx: 6, ny: 5, grosor: 0.05});
  caja(7.8, 9.55, 2.45, 3.62, F - 0.04, F, 'liso', AMA);
  ventana('frente', 7.9, 9.45, 0.95, 2.4, F, {vidrio: VID, marco: BLA, nx: 5, ny: 4, grosor: 0.05});
  caja(7.8, 9.55, 0.83, 0.95, F - 0.09, F, 'concreto', CONC);
  // yellow corner strip at ground floor
  caja(10.1, X1, 0.25, 2.6, F - 0.03, F, 'liso', AMA);

  // ---------- right side of the main volume ----------
  ventana('der', 0.4, 1.7, 3.6, 5.1, X1, {vidrio: VID, marco: 0x2f2c2b, nx: 2, ny: 2});
  pano('der', 1.85, 3.0, 2.7, 3.7, X1 + 0.02, 'liso', AMA);
  ventana('der', 0.4, 1.5, 0.9, 2.4, X1, {vidrio: VID, marco: BLA, nx: 3, ny: 4, grosor: 0.05});
  pano('der', 1.6, 2.5, 0.25, 2.55, X1 + 0.02, 'liso', AMA);

  // ---------- wing openings ----------
  ventana('frente', 12.7, 13.95, 3.6, 5.0, W, {vidrio: VID, marco: BLA, nx: 2, ny: 2});
  pano('frente', 11.0, 11.7, 2.82, 3.9, W - 0.02, 'liso', AMA);
  caja(11.7, 12.9, 0.03, 2.3, G - 0.06, G, 'liso', 0x241c1a);
  caja(11.6, 13.0, 2.3, 2.4, G - 0.08, G, 'liso', 0x4a3830);
  ventana('frente', 13.1, 13.9, 1.0, 2.3, G, {vidrio: VID, marco: BLA, nx: 3, ny: 4, grosor: 0.05});
  caja(11.15, 11.45, 1.4, 1.7, G - 0.06, G, 'metal', 0x25282a);
  ventana('der', 4.2, 5.4, 3.6, 5.0, X2, {vidrio: VID, marco: BLA, nx: 2, ny: 2});
  ventana('der', 4.5, 5.5, 1.0, 2.3, X2, {vidrio: VID, marco: BLA, nx: 3, ny: 4, grosor: 0.05});

  // ---------- left side: mostly blank brick ----------
  pano('izq', 4.6, 5.4, 0.25, 5.3, X0 - 0.02, 'liso', AMA);
  ventana('izq', 2.4, 3.3, 3.8, 4.9, X0, {vidrio: VID, marco: BLA, nx: 2, ny: 2});

  // ---------- back: inferred simple rhythm ----------
  rejilla(1.2, 10.2, 0.4, 5.6, 3, 2, (a0, a1, y0, y1) => {
    const c = (a0 + a1) / 2;
    ventana('fondo', c - 0.7, c + 0.7, y0 + 0.65, y0 + 1.9, B, {vidrio: VID, marco: BLA, nx: 2, saliente: 0.04});
  });
}
