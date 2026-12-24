export const medidas = { ancho: 12.1, fondo: 39.9, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.6, X1 = 12.05, ZF = 0.1, ZM = 20.2, ZB = 39.7;
  const TEAL = 0x459fa6, TEALD = 0x226673, ORANGE = 0xd97a42, SAND = 0xe0b48c;
  const DARK = 0x25292e, RUST = 0xa84f2c, WHITE = 0xe3e4e0, PLASTER = 0xc9cac6;
  const GLASS = 0x34424b, FRAME = 0x1f2326, ROOF = 0x8b8f90;
  const HB = 10.8, HL = 12.5, HR = 11.0;
  const top = x => HL - (x - X0) * (HL - HR) / (X1 - X0);

  // ---------- Front volume, roof falling from left to right ----------
  caja(X0, X1, 0, HB, ZF, ZM, 'liso', PLASTER);
  cuad([X0, HB, ZF], [X1, HB, ZF], [X1, HR, ZF], [X0, HL, ZF], 'liso', TEAL);
  cuad([X0, HB, ZM], [X1, HB, ZM], [X1, HR, ZM], [X0, HL, ZM], 'liso', PLASTER);
  cuad([X0, HB, ZF], [X0, HB, ZM], [X0, HL, ZM], [X0, HL, ZF], 'liso', PLASTER);
  cuad([X1, HB, ZF], [X1, HB, ZM], [X1, HR, ZM], [X1, HR, ZF], 'liso', PLASTER);
  cuad([X0, HL, ZF], [X1, HR, ZF], [X1, HR, ZM], [X0, HL, ZM], 'metal', ROOF);
  // corrugated roof ribs
  for (let i = 1; i < 20; i++) {
    const z = ZF + i * (ZM - ZF) / 20;
    cuad([X0, HL + 0.01, z], [X1, HR + 0.01, z], [X1, HR + 0.07, z], [X0, HL + 0.07, z], 'metal', 0x747879);
  }

  // ---------- Mural on the main facade ----------
  const quad = (a, b, c, d, z, col) =>
    cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  const L1 = 0.085, L2 = 0.07, L3 = 0.055;
  pano('frente', X0, X1, 0, HB, 0.095, 'liso', TEAL);

  // orange and sand diagonal fields
  quad([X0, 5.0], [X1, 5.0], [X1, 7.7], [X0, 7.7], L1, ORANGE);
  quad([X0, 7.7], [9.6, 7.7], [7.8, 8.6], [3.6, 8.9], L1, ORANGE);
  quad([4.6, 5.0], [X1, 5.0], [X1, 6.8], [8.4, 7.5], L2, SAND);
  quad([X0, 5.0], [3.4, 5.0], [2.2, 7.0], [X0, 7.5], L2, RUST);
  quad([X0, 3.2], [X1, 3.2], [X1, 5.0], [X0, 5.0], L1, TEALD);
  quad([X0, 3.2], [4.2, 3.2], [6.6, 5.0], [X0, 5.0], L2, TEAL);

  // dark panel behind the lettering
  quad([X0, 8.0], [2.2, 8.0], [2.2, 10.45], [X0, 10.45], L2, DARK);
  // dark ribs between the first and second windows
  for (let i = 0; i < 5; i++) {
    const x = 4.0 + i * 0.42;
    quad([x, 8.75 - i * 0.06], [x + 0.2, 8.72 - i * 0.06], [x + 0.2, 10.2 - i * 0.12], [x, 10.3 - i * 0.12], L2, TEALD);
  }
  // reclining dark figure at the right
  quad([8.3, 6.5], [11.9, 6.3], [11.5, 7.6], [9.2, 7.7], L3, DARK);
  quad([9.4, 7.6], [11.3, 7.5], [10.9, 8.3], [9.8, 8.4], L3, DARK);
  quad([7.5, 6.5], [9.0, 6.5], [9.3, 7.3], [8.6, 7.4], L3, RUST);
  quad([11.2, 6.5], [X1, 6.4], [X1, 8.0], [11.5, 7.6], L3, TEALD);

  // thin white mural lines
  const line = (x0, y0, x1, y1) =>
    quad([x0, y0], [x1, y1], [x1, y1 + 0.06], [x0, y0 + 0.06], 0.05, WHITE);
  line(0.8, 11.3, 6.2, 10.55);
  line(3.9, 8.5, 6.2, 11.3);
  line(7.9, 8.5, 9.6, 10.9);
  line(5.0, 7.5, 8.0, 8.3);
  line(7.9, 10.6, 11.9, 8.4);
  line(4.6, 6.8, 7.0, 8.4);

  // lettering
  aviso('frente', 0.75, 2.1, 9.65, 10.3, 0.045, 'SAN', { fondo: DARK, tinta: 0xe58045 });
  aviso('frente', 0.75, 2.1, 8.95, 9.6, 0.045, 'DUN', { fondo: DARK, tinta: 0xe58045 });
  aviso('frente', 0.75, 2.1, 8.25, 8.9, 0.045, 'GUEO', { fondo: DARK, tinta: 0xe58045 });
  aviso('frente', 2.15, 3.85, 8.0, 8.5, 0.045, 'FEROZ', { fondo: DARK, tinta: 0xf2f2ee });
  aviso('frente', 7.4, 11.6, 5.2, 6.2, 0.045, 'TRASU', { fondo: DARK, tinta: 0xf2f2ee });

  // three large upper windows
  for (const x of [2.3, 6.2, 9.7]) {
    ventana('frente', x, x + 1.55, 8.65, 10.3, 0.045,
      { vidrio: GLASS, marco: FRAME, grosor: 0.09, saliente: 0.08, nx: 2, ny: 2 });
    caja(x - 0.08, x + 1.63, 8.55, 8.65, -0.06, ZF, 'concreto', 0x73807f);
  }
  // small windows of the storey below
  for (const x of [2.3, 4.0]) {
    ventana('frente', x, x + 0.85, 6.75, 7.75, 0.045,
      { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
  }
  // lower storeys, hidden behind the street hoarding
  for (const x of [2.3, 6.2, 9.7]) {
    ventana('frente', x, x + 1.55, 3.55, 4.75, 0.045,
      { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
  }
  pano('frente', X0, X1, 0, 0.5, 0.08, 'concreto', 0x777a78);
  caja(5.9, 7.9, 0, 2.5, 0.02, ZF, 'metal', 0x353b3f);
  pano('frente', 6.88, 6.92, 0.05, 2.45, 0.01, 'liso', 0x15181a);
  ventana('frente', 1.7, 4.4, 0.95, 2.5, 0.06, { vidrio: GLASS, marco: FRAME, nx: 3, ny: 1 });
  ventana('frente', 9.0, 11.3, 0.95, 2.5, 0.06, { vidrio: GLASS, marco: FRAME, nx: 3, ny: 1 });

  // pale metal flashing following the sloping top edge
  cuad([X0, HL - 0.2, 0.03], [X1, HR - 0.2, 0.03], [X1, HR + 0.08, 0.03], [X0, HL + 0.08, 0.03], 'metal', 0xc3c9c8);
  cuad([X0, HL + 0.08, 0.03], [X1, HR + 0.08, 0.03], [X1, HR + 0.08, 0.3], [X0, HL + 0.08, 0.3], 'metal', 0xc3c9c8);
  cuad([X0, HL, 0.3], [X1, HR, 0.3], [X1, HR + 0.08, 0.3], [X0, HL + 0.08, 0.3], 'metal', 0xc3c9c8);
  // downpipe
  caja(11.88, 11.98, 0, top(11.98) - 0.2, -0.02, ZF, 'metal', 0x59777a);

  // ---------- Rear volume, three storeys with flat roof ----------
  const HR2 = 9.3;
  caja(X0, X1, 0, HR2, ZM, ZB, 'liso', PLASTER);
  techo(X0, X1, ZM, ZB, HR2 + 0.02, 'concreto', 0x85857f);
  caja(X0, X0 + 0.18, HR2, HR2 + 0.6, ZM, ZB, 'liso', PLASTER);
  caja(X1 - 0.18, X1, HR2, HR2 + 0.6, ZM, ZB, 'liso', PLASTER);
  caja(X0, X1, HR2, HR2 + 0.6, ZB - 0.18, ZB, 'ladrillo', 0x965f48);
  // rear brick facade
  pano('fondo', X0, X1, 0, HR2, ZB + 0.02, 'ladrillo', 0x965f48);
  for (let f = 1; f < 3; f++) {
    const y = f * 3.1;
    caja(X0, X1, y - 0.12, y + 0.12, ZB, ZB + 0.08, 'concreto', 0xb5b2a8);
    rejilla(X0 + 0.5, X1 - 0.5, y + 0.85, y + 2.55, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB + 0.03, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
    }, { margenX: 0.4, margenY: 0 });
  }
  ventana('fondo', 1.2, 4.6, 0.6, 2.6, ZB + 0.03, { vidrio: GLASS, marco: FRAME, nx: 3, ny: 1 });
  ventana('fondo', 5.4, 7.2, 0.05, 2.6, ZB + 0.03, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
  ventana('fondo', 8.0, 11.4, 0.6, 2.6, ZB + 0.03, { vidrio: GLASS, marco: FRAME, nx: 3, ny: 1 });

  // rooftop stair head, tank and skylights
  caja(1.2, 4.2, HR2, HR2 + 2.4, ZM, ZM + 3.6, 'liso', 0xb9bab5);
  caja(1.1, 4.3, HR2 + 2.4, HR2 + 2.52, ZM, ZM + 3.7, 'concreto', 0x8a8b86);
  pano('der', ZM + 1.2, ZM + 2.2, HR2 + 0.02, HR2 + 2.05, 4.22, 'metal', 0x4b5255);
  caja(8.4, 10.2, HR2, HR2 + 1.4, 24.0, 25.8, 'concreto', 0x9b9c97);
  for (const z of [29, 33]) {
    caja(5.0, 7.6, HR2, HR2 + 0.3, z, z + 1.8, 'metal', 0x777d80);
    techo(5.1, 7.5, z + 0.1, z + 1.7, HR2 + 0.32, 'vidrio', 0x60737c);
  }

  // weathered concrete base and storey joints on the blank party walls
  for (const z of [6.8, 13.5, 26.7, 33.2]) {
    pano('izq', z, z + 0.08, 0, HR2, X0 - 0.01, 'concreto', 0xa5a6a1);
    pano('der', z, z + 0.08, 0, HR2, X1 + 0.01, 'concreto', 0xa5a6a1);
  }
  pano('izq', ZF, ZB, 0, 0.6, X0 - 0.02, 'concreto', 0x858680);
  pano('der', ZF, ZB, 0, 0.6, X1 + 0.02, 'concreto', 0x858680);
}
