export const medidas = { ancho: 14.3, fondo: 27.2, alto: 28.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x9b988f, CON2 = 0x8a877e, PIEDRA = 0x827d72, JUNTA = 0x65625a;
  const VID = 0x35535a, VID2 = 0x27434b, MARCO = 0x4a5558, ALU = 0xa9afb0;
  const W = 14.3, ZF = 1.2, ZB = 26.9;
  const Y1 = 7.7, H = 3.0, N = 6, YT = Y1 + H * N, YP = 27.0;
  const GX0 = 1.05, GX1 = 13.15, GZ = 0.15;

  // ---------- main volumes ----------
  caja(0, W, 0, 7.4, 1.7, ZB, 'concreto', CON);
  caja(0, W, 7.4, 26.2, ZF, ZB, 'concreto', CON);
  // projecting curtain wall volume and concrete crown
  caja(GX0, GX1, 7.4, YT, GZ, ZF + 0.05, 'vidrio', VID2);
  caja(GX0, GX1, YT, YP, 0.1, ZF + 0.05, 'concreto', CON);

  // ---------- ground floor ----------
  // left stone pier
  caja(0, 1.3, 0, 7.4, ZF, 1.75, 'concreto', PIEDRA);
  // right stone pier (stepped back) and outer concrete pier
  caja(11.7, 12.6, 0, 7.4, 1.4, 1.75, 'concreto', PIEDRA);
  caja(12.6, W, 0, 7.4, ZF, 1.75, 'concreto', CON);
  // horizontal stone joints
  for (let i = 1; i < 18; i++) {
    const y = i * 0.41;
    pano('frente', 0, 1.3, y, y + 0.035, ZF - 0.012, 'liso', JUNTA);
    pano('frente', 11.7, 12.6, y, y + 0.035, 1.388, 'liso', JUNTA);
  }
  for (let i = 1; i < 6; i++) {
    pano('frente', 12.6, W, i * 1.23, i * 1.23 + 0.025, ZF - 0.012, 'liso', CON2);
  }
  // entrance steps
  caja(1.3, 11.7, 0, 0.17, 0.75, 1.75, 'concreto', 0x625f59);
  caja(1.3, 11.7, 0.17, 0.34, 1.05, 1.75, 'concreto', 0x6b6861);
  caja(1.3, 11.7, 0.34, 0.5, 1.35, 1.75, 'concreto', 0x625f59);
  // grey hoarding closing the shopfront
  caja(1.3, 11.7, 0.5, 4.0, 1.5, 1.75, 'liso', 0x777e8a);
  for (let i = 1; i < 6; i++) {
    const x = 1.3 + i * 10.4 / 6;
    pano('frente', x, x + 0.015, 0.5, 4.0, 1.49, 'liso', 0x6d747f);
  }
  // small dark plaque
  caja(6.85, 7.95, 3.15, 3.5, 1.45, 1.52, 'liso', 0x24272a);
  pano('frente', 6.95, 7.85, 3.29, 3.35, 1.44, 'liso', 0xa7aaa8);
  // tall glazing above the hoarding, central pillar
  ventana('frente', 1.3, 5.75, 4.0, 7.4, 1.68, {vidrio: 0x40504f, marco: 0x7c8683, nx: 3, ny: 1, grosor: 0.05});
  ventana('frente', 6.65, 11.7, 4.0, 7.4, 1.68, {vidrio: 0x40504f, marco: 0x7c8683, nx: 3, ny: 1, grosor: 0.05});
  caja(5.75, 6.65, 4.0, 7.4, 1.52, 1.75, 'concreto', 0xa5aaa5);
  // pale translucent strip at the base of the glass
  pano('frente', 1.3, 5.75, 4.0, 4.32, 1.58, 'vidrio', 0x93a5a2);
  pano('frente', 6.65, 11.7, 4.0, 4.32, 1.58, 'vidrio', 0x93a5a2);

  // ---------- canopy / soffit below the glass volume ----------
  cuad([GX0, 7.4, -0.55], [GX1, 7.4, -0.55], [GX1, 7.38, 1.72], [GX0, 7.38, 1.72], 'liso', 0xa6a9a5);
  caja(GX0, GX1, 7.4, 7.62, -0.55, GZ + 0.02, 'metal', 0x969c9b);
  for (let i = 1; i < 7; i++) {
    const x = GX0 + i * (GX1 - GX0) / 7;
    cuad([x - 0.025, 7.37, -0.53], [x + 0.025, 7.37, -0.53],
         [x + 0.025, 7.36, 1.65], [x - 0.025, 7.36, 1.65], 'metal', 0x71797a);
  }

  // ---------- curtain wall: 6 storeys ----------
  const COL = 9, cw = (GX1 - GX0) / COL;
  for (let f = 0; f < N; f++) {
    const y = Y1 + f * H;
    for (let c = 0; c < COL; c++) {
      const a = GX0 + c * cw;
      const v = (c + f * 2) % 4 === 0 ? 0x3d6068 : VID;
      ventana('frente', a, a + cw, y + 1.2, y + H - 0.08, GZ,
        {vidrio: v, marco: MARCO, grosor: 0.035, saliente: 0.04});
      ventana('frente', a, a + cw, y + 0.08, y + 1.12, GZ,
        {vidrio: VID2, marco: MARCO, grosor: 0.035, saliente: 0.04});
    }
    // projecting aluminium ledges: slab and sill lines
    if (f > 0) caja(GX0 - 0.03, GX1 + 0.03, y - 0.09, y + 0.09, -0.2, GZ + 0.02, 'metal', ALU);
    caja(GX0, GX1, y + 1.11, y + 1.21, -0.05, GZ + 0.02, 'metal', 0x89979a);
    // glazed returns
    ventana('izq', GZ, ZF, y + 0.09, y + H - 0.09, GX0,
      {vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.03, ny: 2});
    ventana('der', GZ, ZF, y + 0.09, y + H - 0.09, GX1,
      {vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.03, ny: 2});
    // concrete joints on the strips beside the glass
    pano('frente', 0, GX0, y, y + 0.03, ZF - 0.012, 'liso', CON2);
    pano('frente', GX1, W, y, y + 0.03, ZF - 0.012, 'liso', CON2);
  }
  caja(GX0, GX1, YT - 0.06, YT + 0.06, 0.02, GZ + 0.02, 'metal', 0x7f898a);

  // ---------- side walls: blank concrete with slab joints ----------
  for (let f = 0; f <= N; f++) {
    const y = Y1 + f * H;
    pano('izq', ZF, ZB, y, y + 0.04, -0.01, 'liso', CON2);
    pano('der', ZF, ZB, y, y + 0.04, W + 0.01 - 0.005, 'liso', CON2);
  }
  // small service windows on the right side
  for (let f = 0; f < N; f++) {
    const y = Y1 + f * H;
    for (let k = 0; k < 2; k++) {
      const z = 11.5 + k * 4;
      pano('der', z, z + 1.4, y + 1.2, y + 2.3, W + 0.005, 'vidrio', VID);
    }
  }

  // ---------- back facade ----------
  rejilla(0.8, 13.5, Y1, YT, 5, N, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.15, a1 - 0.15, y0 + 0.95, y1 - 0.35, ZB,
      {vidrio: VID, marco: MARCO, nx: 2});
  });
  for (let f = 0; f <= N; f++) {
    const y = Y1 + f * H;
    pano('fondo', 0, W, y, y + 0.05, ZB + 0.012, 'liso', CON2);
  }
  rejilla(0.8, 13.5, 3.8, 7.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.15, a1 - 0.15, y0 + 0.8, y1 - 0.4, ZB,
      {vidrio: VID, marco: MARCO, nx: 2});
  });
  ventana('fondo', 1.0, 4.6, 0.1, 2.9, ZB, {vidrio: 0x4b5254, marco: MARCO, nx: 3});
  caja(9.0, 10.1, 0, 2.2, ZB - 0.02, ZB + 0.05, 'metal', 0x5d6263);

  // ---------- roof ----------
  techo(0.25, W - 0.25, ZF + 0.25, ZB - 0.25, 26.22, 'concreto', 0x77756f);
  caja(0, W, 26.2, YP, ZF, ZF + 0.25, 'concreto', CON);
  caja(0, W, 26.2, YP, ZB - 0.25, ZB, 'concreto', CON);
  caja(0, 0.25, 26.2, YP, ZF + 0.25, ZB - 0.25, 'concreto', CON);
  caja(W - 0.25, W, 26.2, YP, ZF + 0.25, ZB - 0.25, 'concreto', CON);
  // lift and stair housing, set back from the street
  caja(4.6, 9.6, 26.2, 28.5, 14.5, 19.5, 'concreto', CON2);
  caja(4.5, 9.7, 28.5, 28.6, 14.4, 19.6, 'concreto', CON);
  caja(5.2, 6.1, 26.2, 28.2, 14.45, 14.52, 'metal', 0x5d6263);
  // rooftop equipment
  caja(10.6, 12.4, 26.2, 27.3, 16, 17.6, 'metal', 0x9da2a2);
  caja(10.6, 12.4, 26.2, 27.3, 18.4, 20, 'metal', 0x9da2a2);
}
