export const medidas = { ancho: 17.4, fondo: 22.1, alto: 17.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e9e5, BL2 = 0xdcdbd5, LAD = 0x9c5b42, LADC = 0xb09a80, COL = 0xc9c3b4;
  const MAR = 0x3a2c26, VID = 0x59636a, VCL = 0xb9bab2, VBE = 0x9a9484, PIE = 0xb5a184;
  const ROJO = 0xb3262e, AZUL = 0x1f3380, GRIS = 0x8b8a86, OSC = 0x2b2a2a;
  const XI = 0.4, XD = 17.3, SOF = 4.2, TOP = 12.15, PAR = 13.35, PL = 1.5, H = 2.65;

  // ---------- Upper massing, with the light well on the right ----------
  caja(XI, XD, SOF, TOP, 0.2, 8.6, 'concreto', BL);
  caja(XI, 14.6, 0, TOP, 8.6, 13.3, 'concreto', BL);
  caja(XI, XD, 0, TOP, 13.3, 21.7, 'concreto', BL);
  // white stucco wall, slightly in front of the brick bay
  caja(4.6, XD, SOF, TOP, 0, 0.2, 'concreto', BL);

  // ---------- Ground floor: plinth, recessed shop, columns ----------
  caja(XI, XD, 0, SOF, 2.0, 8.6, 'concreto', BL2);
  caja(XI, XD, 0, PL, 0, 2.0, 'ladrillo', LADC);
  techo(XI, XD, 0, 2.0, PL + 0.01, 'concreto', 0xa49c8e);
  const cols = [0.4, 4.45, 8.45, 12.45, 16.8];
  for (const c of cols) caja(c, c + 0.5, PL, SOF, 0.05, 0.55, 'concreto', COL);

  // shopfronts
  caja(0.9, 8.45, PL, PL + 0.4, 1.85, 2.0, 'ladrillo', LADC);
  caja(10.6, 16.8, PL, PL + 0.4, 1.85, 2.0, 'ladrillo', LADC);
  ventana('frente', 0.9, 4.45, PL + 0.4, 3.6, 2.0, {vidrio: VID, marco: OSC, nx: 3});
  ventana('frente', 4.95, 7.4, PL + 0.4, 3.6, 2.0, {vidrio: VID, marco: OSC, nx: 2});
  ventana('frente', 7.45, 8.45, PL + 0.4, 3.6, 2.0, {vidrio: VID, marco: OSC});
  caja(7.5, 8.15, PL, 3.1, 1.72, 1.8, 'liso', 0xeeeeee);
  caja(7.5, 8.15, PL, 1.9, 1.8, 1.9, 'liso', 0xeeeeee);
  pano('frente', 7.58, 8.07, 2.55, 3.0, 1.7, 'liso', ROJO);
  pano('frente', 7.58, 8.07, 1.7, 2.1, 1.7, 'liso', ROJO);
  ventana('frente', 8.95, 10.55, PL, 3.6, 2.0, {vidrio: 0x2a3036, marco: OSC, nx: 2});
  ventana('frente', 10.6, 12.45, PL + 0.4, 3.6, 2.0, {vidrio: VCL, marco: OSC, nx: 2});
  ventana('frente', 12.95, 16.8, PL + 0.4, 3.6, 2.0, {vidrio: VID, marco: OSC, nx: 3});

  // sign fascias behind the columns
  caja(0.9, 8.45, 3.6, SOF, 0.6, 0.72, 'liso', ROJO);
  caja(8.45, 16.9, 3.6, SOF, 0.6, 0.72, 'liso', AZUL);
  aviso('frente', 1.0, 4.4, 3.65, 4.15, 0.58, 'SUPERMERCADO', {fondo: ROJO, tinta: 0xf2e9e6});
  aviso('frente', 5.0, 8.4, 3.65, 4.15, 0.58, 'DROGUERÍA', {fondo: ROJO, tinta: 0xf2e9e6});
  aviso('frente', 9.0, 12.4, 3.62, 4.18, 0.58, 'OLIMPICA', {fondo: AZUL, tinta: 0xffffff});

  // railings on the raised terrace and basement openings
  baranda('frente', 0.9, 4.45, PL, 0.15, {alto: 0.8, color: MAR, cada: 0.2});
  baranda('frente', 13.0, 16.8, PL, 0.15, {alto: 0.8, color: MAR, cada: 0.2});
  ventana('frente', 14.6, 16.4, 0.55, 1.2, 0, {vidrio: 0x33383a, marco: OSC, nx: 6});
  ventana('frente', 1.4, 3.6, 0.55, 1.2, 0, {vidrio: 0x33383a, marco: OSC, nx: 6});

  // ---------- Stone stairs with sloping white side walls ----------
  for (let i = 0; i < 8; i++) {
    const y = PL * (i + 1) / 8, z = -1.5 + i * 0.1875;
    caja(5.0, 12.75, 0, y, z, 0, 'concreto', i % 2 ? PIE : 0xa89478);
  }
  for (const x of [4.75, 12.75]) {
    const x2 = x + 0.25;
    for (const q of [x, x2])
      cuad([q, 0, 0], [q, 0, -1.5], [q, 0.8, -1.5], [q, 2.3, 0], 'concreto', BL2);
    cuad([x, 0.8, -1.5], [x2, 0.8, -1.5], [x2, 2.3, 0], [x, 2.3, 0], 'concreto', BL);
    pano('frente', x, x2, 0, 0.8, -1.5, 'concreto', BL2);
    pano('fondo', x, x2, 0, 2.3, 0, 'concreto', BL2);
  }
  // central handrail
  caja(8.7, 8.75, 0.1, 1.1, -1.45, -1.4, 'metal', OSC);
  caja(8.7, 8.75, 1.4, 2.4, -0.08, -0.03, 'metal', OSC);
  cuad([8.72, 1.03, -1.45], [8.72, 1.1, -1.45], [8.72, 2.4, -0.03], [8.72, 2.33, -0.03], 'metal', OSC);

  // ---------- Left bay: brick bands and ribbon windows ----------
  const bay = [[0.45, 1.7], [1.7, 2.05], [2.05, 3.2], [3.2, 3.52], [3.52, 4.58]];
  const bayV = [0xc3c4bf, 0xa39c8a, 0x6d767b];
  for (let f = 0; f < 3; f++) {
    const y = SOF + f * H;
    caja(XI, 4.6, y, y + 1.1, 0.04, 0.2, 'ladrillo', LAD);
    caja(XI, 4.6, y + 1.1, y + 1.15, 0.02, 0.2, 'concreto', 0x7d4a37);
    bay.forEach((b, i) => {
      ventana('frente', b[0], b[1], y + 1.15, y + H - 0.03, 0.2,
        {vidrio: (i === 1 || i === 3) ? VID : bayV[f], marco: MAR, grosor: 0.05});
    });
  }

  // ---------- White wall: three columns of three-part windows ----------
  const wx = [5.85, 9.5, 13.2];
  const wv = [
    [VCL, 0xa9ada9, 0xa9ada9],
    [VCL, VID, VBE],
    [VID, VID, 0x4b555c]
  ];
  for (let f = 0; f < 3; f++) {
    const y0 = SOF + f * H + 1.2, y1 = y0 + 1.35;
    for (let c = 0; c < 3; c++) {
      const a = wx[c], b = a + 2.45;
      ventana('frente', a, a + 0.38, y0, y1, 0, {vidrio: VID, marco: MAR, grosor: 0.05});
      ventana('frente', a + 0.38, b - 0.38, y0, y1, 0, {vidrio: wv[f][c], marco: MAR, grosor: 0.05});
      ventana('frente', b - 0.38, b, y0, y1, 0, {vidrio: VID, marco: MAR, grosor: 0.05});
      caja(a - 0.04, b + 0.04, y0 - 0.07, y0, -0.12, 0, 'concreto', 0x5a453a);
      if (f === 0 && c > 0)
        baranda('frente', a + 0.38, b - 0.1, y0, -0.08, {alto: 0.45, color: 0xe4e4e0, cada: 0.4});
    }
  }
  // dark drip edge under the white wall
  caja(4.6, XD, SOF - 0.05, SOF, 0, 0.12, 'liso', 0x55594f);

  // ---------- Left side ----------
  for (let f = 0; f < 3; f++) {
    const y0 = SOF + f * H + 1.15;
    for (let i = 0; i < 6; i++) {
      const z = 1.3 + i * 3.4;
      ventana('izq', z, z + 1.7, y0, y0 + 1.4, XI, {vidrio: (i + f) % 3 ? VID : VCL, marco: MAR, nx: 2});
      caja(XI - 0.08, XI, y0 - 0.07, y0, z - 0.04, z + 1.74, 'concreto', 0x5a453a);
    }
  }
  caja(XI - 0.06, XI, 0, 1.5, 0, 21.7, 'ladrillo', LADC);
  for (let i = 0; i < 5; i++) {
    const z = 2.8 + i * 3.75;
    ventana('izq', z, z + 2.2, 2.0, 3.5, XI, {vidrio: VID, marco: OSC, nx: 3});
  }

  // ---------- Back ----------
  rejilla(0.8, 16.9, SOF, TOP, 4, 3, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0, a1, y0 + 1.1, y0 + 2.45, 21.7, {vidrio: (i + j) % 3 ? VID : VCL, marco: MAR, nx: 3});
  }, {margenX: 0.75, margenY: 0});
  ventana('fondo', 2, 5, 1.2, 3.2, 21.7, {vidrio: VID, marco: OSC, nx: 3});
  ventana('fondo', 12, 15, 1.2, 3.2, 21.7, {vidrio: VID, marco: OSC, nx: 3});
  caja(8, 9.2, 0, 2.3, 21.7, 21.76, 'metal', 0x4a4038);

  // light well windows
  for (let f = 0; f < 3; f++)
    ventana('der', 9.8, 12.1, SOF + f * H + 1.1, SOF + f * H + 2.4, 14.6, {vidrio: VID, marco: MAR, nx: 2});

  // ---------- Overhanging eave slab and brick parapet ----------
  caja(0, XD, TOP, 12.3, -0.7, 8.6, 'concreto', BL);
  caja(0, 14.6, TOP, 12.3, 8.6, 13.3, 'concreto', BL);
  caja(0, XD, TOP, 12.3, 13.3, 21.88, 'concreto', BL);
  techo(0.3, 17, -0.4, 8.6, 12.32, 'concreto', GRIS);
  techo(0.3, 14.4, 8.6, 13.3, 12.32, 'concreto', GRIS);
  techo(0.3, 17, 13.3, 21.6, 12.32, 'concreto', GRIS);
  const muro = (x0, x1, z0, z1) => {
    caja(x0, x1, 12.3, PAR - 0.07, z0, z1, 'ladrillo', LAD);
    caja(x0, x1, PAR - 0.07, PAR, z0, z1, 'concreto', 0x6b5a50);
  };
  muro(0, XD, -0.7, -0.42);
  muro(0, 0.28, -0.42, 21.6);
  muro(0, XD, 21.6, 21.88);
  muro(17.02, XD, -0.42, 8.6);
  muro(17.02, XD, 13.3, 21.6);
  muro(14.6, 17.02, 8.35, 8.6);
  muro(14.6, 17.02, 13.3, 13.55);
  muro(14.35, 14.6, 8.35, 13.55);

  // ---------- Set-back attic with a low gable roof ----------
  const L = 2.0, R = 14.3, M = 8.3, E = 14.3, C = 15.75, ZF = 2.6, ZB = 18.5;
  caja(L, R, 12.3, E, ZF, ZB, 'concreto', BL);
  for (const z of [ZF, ZB]) {
    cuad([L, 13.5, z], [M, 13.5, z], [M, C, z], [L, E, z], 'concreto', BL);
    cuad([M, 13.5, z], [R, 13.5, z], [R, E, z], [M, C, z], 'concreto', BL);
  }
  const L2 = L - 0.5, R2 = 14.55, e2 = E - 0.1, z0 = ZF - 0.45, z1 = ZB + 0.3, g = 0.28;
  cuad([L2, e2 + g, z0], [M, C + g, z0], [M, C + g, z1], [L2, e2 + g, z1], 'concreto', 0x9a958c);
  cuad([M, C + g, z0], [R2, e2 + g, z0], [R2, e2 + g, z1], [M, C + g, z1], 'concreto', 0x9a958c);
  cuad([L2, e2, z0], [M, C, z0], [M, C, z1], [L2, e2, z1], 'liso', BL2);
  cuad([M, C, z0], [R2, e2, z0], [R2, e2, z1], [M, C, z1], 'liso', BL2);
  for (const z of [z0, z1]) {
    cuad([L2, e2, z], [M, C, z], [M, C + g, z], [L2, e2 + g, z], 'liso', BL);
    cuad([M, C, z], [R2, e2, z], [R2, e2 + g, z], [M, C + g, z], 'liso', BL);
  }
  pano('izq', z0, z1, e2, e2 + g, L2, 'liso', BL);
  pano('der', z0, z1, e2, e2 + g, R2, 'liso', BL);
  for (const a of [2.7, 6.9, 11.0])
    ventana('frente', a, a + 2.6, 13.0, 14.15, ZF, {vidrio: VID, marco: MAR, nx: 3});
  for (let i = 0; i < 4; i++)
    ventana('izq', 4 + i * 3.6, 6 + i * 3.6, 13.0, 14.0, L, {vidrio: VID, marco: MAR, nx: 2});

  // rooftop machine room, tank, chimney and brick remnants
  caja(6.4, 9.8, 13.5, 17.2, 8, 11.5, 'concreto', BL2);
  caja(6.25, 9.95, 17.2, 17.32, 7.85, 11.65, 'concreto', BL);
  caja(7.4, 8.7, 17.32, 17.7, 9, 10.3, 'liso', 0x33383a);
  caja(15.8, 16.7, 12.3, 15.9, 5.2, 6.1, 'concreto', BL2);
  caja(15.7, 16.8, 15.9, 16.05, 5.1, 6.2, 'concreto', GRIS);
  caja(15.5, 17.0, 12.3, 14.3, 3.4, 3.8, 'ladrillo', 0x80503e);
  caja(15.75, 16.8, 14.3, 14.6, 3.4, 3.8, 'ladrillo', 0x80503e);
  caja(0.3, 0.8, 12.3, 14.0, 2.6, 3.4, 'ladrillo', LAD);
  // TV antenna
  caja(13.0, 13.05, 14.3, 17.0, 6, 6.05, 'metal', 0x77797a);
  caja(12.5, 13.55, 16.8, 16.84, 6, 6.05, 'metal', 0x77797a);
  caja(12.7, 13.35, 16.5, 16.54, 6, 6.05, 'metal', 0x77797a);
}
