export const medidas = { ancho: 17.0, fondo: 22.6, alto: 13.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb5b0a5, PIEDRA2 = 0x9b968b, JUNTA = 0x928d83;
  const BEIGE = 0xa89f88, BEIGE2 = 0xbdb59e, BLANCO = 0xcfcdc4, CREMA = 0xc2beb2;
  const OSCURO = 0x2b2d2e, VID = 0x46525a, VID2 = 0x2c3438, ALU = 0xa7a496;
  const pisos = [3.3, 6.2, 9.1];

  // Box with a closed underside, for ledges seen from the street
  const losa = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };

  // ---------- Ground floor volumes (recessed) ----------
  caja(0, 4.2, 0, 3.3, 1.5, 15.5, 'liso', CREMA);
  caja(4.2, 11.8, 0, 3.3, 1.3, 15.5, 'concreto', CREMA);
  caja(11.8, 16.2, 0, 3.3, 1.7, 13.4, 'liso', BLANCO);
  caja(5.45, 14.05, 0, 3.3, 13.3, 22.5, 'concreto', 0x8f8b82);
  caja(14.0, 16.5, 0, 3.3, 18.9, 19.2, 'concreto', 0x8f8b82);

  // ---------- Upper volumes ----------
  caja(0, 4.2, 3.3, 11.6, 1.25, 15.5, 'liso', BLANCO);
  caja(4.2, 11.8, 3.3, 12.0, 0.2, 15.5, 'concreto', BEIGE);
  caja(11.8, 16.6, 3.3, 12.15, 1.15, 19.2, 'concreto', PIEDRA);
  caja(5.45, 14.05, 3.3, 11.8, 15.4, 22.5, 'concreto', BEIGE);

  // Raised parapet with dark cap over the stone front
  caja(11.8, 15.9, 12.15, 12.7, 1.15, 3.7, 'concreto', PIEDRA);
  losa(11.6, 16.0, 12.7, 12.82, 0.95, 3.85, 'metal', OSCURO);

  // Soffits
  const sof = (x0, x1, z0, z1, c) =>
    cuad([x0, 3.29, z0], [x1, 3.29, z0], [x1, 3.29, z1], [x0, 3.29, z1], 'liso', c);
  sof(0, 4.2, 1.25, 1.5, CREMA);
  sof(4.2, 11.8, 0.2, 1.3, CREMA);
  sof(11.8, 16.6, 1.15, 1.7, BLANCO);
  sof(16.2, 16.6, 1.7, 13.4, BLANCO);
  sof(14.05, 16.6, 13.4, 19.2, 0x6a6862);

  // ---------- White left section ----------
  ventana('frente', 0.4, 3.4, 9.75, 11.2, 1.25, {vidrio: VID, marco: 0x55534c, nx: 3});
  losa(0.3, 3.5, 9.62, 9.75, 1.1, 1.25, 'liso', CREMA);
  ventana('frente', 0.4, 2.0, 7.0, 8.4, 1.25, {vidrio: VID, marco: 0x55534c, nx: 2});
  ventana('frente', 2.5, 3.4, 7.2, 8.4, 1.25, {vidrio: VID, marco: 0x55534c});
  ventana('frente', 0.3, 2.4, 4.1, 5.7, 1.25, {vidrio: VID, marco: 0x55534c, nx: 2});
  for (let i = 0; i < 9; i++) {
    const x = 0.38 + i * 0.235;
    caja(x, x + 0.03, 4.1, 5.7, 1.14, 1.2, 'metal', 0x77756e);
  }
  losa(0.3, 2.4, 4.02, 4.1, 1.12, 1.25, 'metal', 0x77756e);
  losa(0.3, 2.4, 5.7, 5.78, 1.12, 1.25, 'metal', 0x77756e);
  ventana('frente', 2.8, 3.7, 4.3, 5.7, 1.25, {vidrio: VID, marco: 0x55534c});
  losa(0, 4.2, 11.6, 11.72, 1.2, 1.5, 'liso', 0x8c8a83);

  // ---------- Projecting beige section: two window groups per floor ----------
  for (const f of pisos) {
    const y0 = f + 1.0, y1 = f + 2.5;
    losa(4.2, 11.8, y0 - 0.14, y0, 0.03, 0.2, 'concreto', BEIGE2);
    losa(4.2, 11.8, y1, y1 + 0.14, 0.03, 0.2, 'concreto', BEIGE2);
    pano('frente', 4.2, 11.8, f + 0.02, f + 0.08, 0.185, 'liso', 0x7c7565);
    for (const g of [[4.42, 7.86], [8.14, 11.58]]) {
      ventana('frente', g[0], g[1], y0, y1, 0.2, {vidrio: VID, marco: ALU, grosor: 0.06});
      const w = g[1] - g[0];
      // narrow opening lights at the left, wide fixed panes at the right
      for (const t of [0.14, 0.3, 0.65])
        caja(g[0] + w * t - 0.03, g[0] + w * t + 0.03, y0, y1, 0.13, 0.2, 'metal', ALU);
      caja(g[0], g[0] + w * 0.3, y1 - 0.45, y1 - 0.4, 0.13, 0.2, 'metal', ALU);
    }
    for (const c of [[4.2, 4.42], [7.86, 8.14], [11.58, 11.8]])
      caja(c[0], c[1], y0, y1, 0.05, 0.2, 'concreto', BEIGE2);
    // slab line on the return wall
    pano('der', 0.2, 1.15, f + 0.02, f + 0.1, 11.815, 'liso', BEIGE2);
  }
  losa(4.2, 11.85, 12.0, 12.12, 0.03, 0.35, 'metal', 0x3b3a36);
  caja(11.6, 11.8, 12.0, 12.12, 0.35, 1.15, 'metal', 0x3b3a36);

  // ---------- Travertine front, right ----------
  for (const f of pisos) {
    ventana('frente', 12.1, 13.2, f + 0.95, f + 2.45, 1.15, {vidrio: VID, marco: 0x6e6a60, grosor: 0.08, saliente: 0.08});
    losa(12.0, 13.3, f + 0.85, f + 0.95, 1.0, 1.15, 'concreto', PIEDRA2);
  }
  // vertical slab joints and rain streaks
  for (let i = 0; i < 9; i++) {
    const x = 13.5 + i * 0.36;
    pano('frente', x, x + 0.018, 3.35, x < 15.85 ? 12.65 : 12.1, 1.138, 'liso', JUNTA);
  }
  for (let j = 1; j < 8; j++)
    pano('frente', 13.35, 16.6, 3.3 + j * 1.1, 3.312 + j * 1.1, 1.137, 'liso', 0xa09b90);
  for (let i = 0; i < 13; i++) {
    const x = 13.45 + i * 0.235, h = 0.6 + ((i * 7) % 5) * 0.38;
    const top = x < 15.75 ? 12.68 : 12.12;
    pano('frente', x, x + 0.07, top - h, top, 1.141, 'concreto', 0x99948a);
  }
  // edge of the stone front at the corner
  caja(16.6, 16.8, 3.3, 12.15, 1.15, 1.45, 'concreto', PIEDRA);
  cuad([16.6, 3.3, 1.15], [16.8, 3.3, 1.15], [16.8, 3.3, 1.45], [16.6, 3.3, 1.45], 'concreto', PIEDRA);

  // ---------- Long right facade: three continuous window bands ----------
  const zA = 1.6, paso = 1.27, nV = 11;
  for (const f of pisos) {
    const y0 = f + 0.95, y1 = f + 2.5;
    losa(16.6, 16.8, y0 - 0.13, y0, 1.45, 19.15, 'concreto', 0xc3beb2);
    losa(16.6, 16.8, y1, y1 + 0.13, 1.45, 19.15, 'concreto', 0xc3beb2);
    pano('der', 1.45, 19.15, y0 - 0.23, y0 - 0.13, 16.612, 'liso', 0x6f6b62);
    pano('der', 1.45, 19.15, f + 0.0, f + 0.06, 16.612, 'liso', 0x5c5952);
    for (let i = 0; i < nV; i++) {
      const a = zA + i * paso;
      ventana('der', a + 0.1, a + paso - 0.1, y0, y1, 16.6, {vidrio: i % 4 === 2 ? 0x6b7477 : VID, marco: 0x77736a, grosor: 0.06});
    }
    for (let i = 0; i <= nV; i++) {
      const a = zA + i * paso;
      caja(16.6, 16.77, y0, y1, a - 0.09, a + 0.09, 'concreto', 0xbcb7ab);
    }
    // wider bay at the rear end
    ventana('der', 15.85, 18.85, y0 - 0.0, y1, 16.6, {vidrio: VID2, marco: 0x55524b, nx: 3});
    caja(16.6, 16.77, y0, y1, 18.95, 19.15, 'concreto', 0xbcb7ab);
    // panel joints and stains on the spandrel
    for (let i = 0; i < 14; i++) {
      const a = 1.9 + i * 1.23;
      pano('der', a, a + 0.02, f + 0.07, y0 - 0.24, 16.611, 'liso', JUNTA);
      if (i % 3 !== 1) pano('der', a + 0.3, a + 0.75, f + 0.25, y0 - 0.24, 16.608, 'concreto', 0x9d988d);
    }
  }
  losa(16.4, 16.8, 12.02, 12.24, 1.45, 19.2, 'concreto', 0x8a867c);
  losa(16.6, 16.8, 3.18, 3.32, 1.45, 19.15, 'concreto', 0x7f7b72);

  // ---------- Ground floor: main street ----------
  ventana('frente', 0.3, 2.5, 0.15, 2.7, 1.5, {vidrio: VID2, marco: 0x44464a, nx: 2});
  ventana('frente', 2.75, 3.85, 0.05, 2.7, 1.5, {vidrio: VID2, marco: 0x44464a});
  losa(0.1, 4.1, 2.8, 3.25, 1.35, 1.5, 'liso', 0xd9d8d2);

  for (const x of [4.2, 6.65, 9.1, 11.5])
    caja(x, x + 0.3, 0, 3.3, 0.85, 1.3, 'liso', 0xc9c6bb);
  ventana('frente', 4.6, 6.55, 0.35, 2.65, 1.3, {vidrio: VID2, marco: 0x3a3c3e, nx: 2});
  ventana('frente', 7.05, 9.0, 0.05, 2.65, 1.3, {vidrio: VID2, marco: 0x3a3c3e, nx: 2});
  ventana('frente', 9.5, 11.4, 0.35, 2.65, 1.3, {vidrio: VID2, marco: 0x3a3c3e, nx: 2});
  losa(4.5, 11.5, 2.75, 3.29, 1.0, 1.3, 'liso', 0xdedcd6);
  // sign lettering is not legible in the photos: plain logo marks only
  pano('frente', 7.4, 8.7, 2.92, 3.12, 0.985, 'liso', 0x25282b);

  // Corner shop
  losa(11.85, 16.75, 2.72, 3.3, 1.1, 1.7, 'liso', 0xe0dfda);
  pano('frente', 14.0, 14.9, 2.95, 3.08, 1.085, 'liso', 0x3e5878);
  pano('frente', 16.15, 16.4, 2.93, 3.15, 1.085, 'liso', 0xb03a3a);
  ventana('frente', 12.0, 13.9, 0.1, 2.7, 1.7, {vidrio: VID2, marco: 0x3a3c3e, nx: 2});
  ventana('frente', 13.95, 15.65, 0.05, 2.7, 1.7, {vidrio: VID2, marco: 0x3a3c3e, nx: 2});

  // ---------- Ground floor: right side ----------
  losa(16.2, 16.7, 2.95, 3.3, 1.7, 7.9, 'liso', 0xd6d4cd);
  ventana('der', 2.1, 7.5, 0.65, 2.9, 16.2, {vidrio: VID2, marco: 0x4a4b48, nx: 5, ny: 2});
  caja(16.2, 16.6, 0, 0.5, 2.0, 7.6, 'liso', 0xd2d0c9);
  caja(16.25, 16.55, 0.5, 0.66, 2.1, 7.5, 'liso', 0x3f5a33);
  for (let i = 0; i < 12; i++)
    caja(16.32, 16.5, 0.64, 0.75, 2.2 + i * 0.44, 2.38 + i * 0.44, 'liso', i % 3 ? 0xa8323a : 0x5c7d45);
  ventana('der', 8.5, 9.6, 0.95, 2.7, 16.2, {vidrio: VID, marco: 0x77736a, ny: 2});
  ventana('der', 10.2, 11.3, 0.95, 2.7, 16.2, {vidrio: VID, marco: 0x77736a, ny: 2});
  pano('der', 11.9, 12.9, 0.02, 2.3, 16.215, 'metal', 0x4b4a46);

  // Covered passage at the rear
  pano('der', 13.45, 18.85, 0.02, 3.25, 14.07, 'liso', 0x37352f);
  for (let i = 0; i < 12; i++)
    caja(14.07, 14.12, 0.05, 2.7, 13.7 + i * 0.42, 13.75 + i * 0.42, 'metal', 0x1f2020);
  caja(16.15, 16.5, 0, 3.3, 15.9, 16.25, 'concreto', 0xa39f95);
  caja(16.15, 16.55, 0, 3.3, 18.6, 18.95, 'concreto', 0xa39f95);

  // ---------- Back (inferred) ----------
  for (const f of pisos) {
    rejilla(5.9, 13.6, f + 0.9, f + 2.4, 4, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, 22.5, {vidrio: VID, marco: 0x77736a, nx: 2}), {margenX: 0.25, margenY: 0});
    ventana('fondo', 1.0, 2.5, f + 0.9, f + 2.3, 15.5, {vidrio: VID, marco: 0x77736a, nx: 2});
    ventana('fondo', 3.2, 4.7, f + 0.9, f + 2.3, 15.5, {vidrio: VID, marco: 0x77736a, nx: 2});
    ventana('fondo', 14.7, 16.0, f + 0.9, f + 2.4, 19.2, {vidrio: VID, marco: 0x77736a, nx: 2});
    ventana('izq', 17.2, 18.6, f + 0.9, f + 2.3, 5.45, {vidrio: VID, marco: 0x77736a, nx: 2});
    ventana('izq', 19.8, 21.2, f + 0.9, f + 2.3, 5.45, {vidrio: VID, marco: 0x77736a, nx: 2});
  }
  ventana('fondo', 6.5, 9.0, 0.9, 2.5, 22.5, {vidrio: VID2, marco: 0x55524b, nx: 3});
  pano('fondo', 10.6, 11.7, 0.02, 2.3, 22.515, 'metal', 0x4b4a46);

  // ---------- Roof ----------
  const ROOF = 0x6d6b66;
  techo(0.15, 4.2, 1.5, 15.35, 11.62, 'concreto', ROOF);
  techo(4.2, 11.8, 0.35, 15.4, 12.02, 'concreto', ROOF);
  techo(11.8, 16.4, 3.7, 19.05, 12.17, 'concreto', ROOF);
  techo(5.6, 13.9, 15.5, 22.35, 11.82, 'concreto', ROOF);
  caja(0, 0.15, 11.6, 11.85, 1.5, 15.5, 'liso', CREMA);
  caja(0.15, 4.2, 11.6, 11.85, 15.35, 15.5, 'liso', CREMA);
  caja(5.45, 14.05, 11.8, 12.1, 22.35, 22.5, 'concreto', BEIGE2);
  caja(5.45, 5.6, 11.8, 12.1, 15.5, 22.35, 'concreto', BEIGE2);
  caja(14.05, 16.4, 12.15, 12.24, 19.05, 19.2, 'concreto', 0x8a867c);

  // Small satellite dish on the parapet cap
  caja(12.28, 12.34, 12.8, 13.3, 1.9, 1.96, 'metal', 0x4a4c4e);
  cuad([12.0, 13.1, 1.9], [12.4, 12.95, 1.85], [12.6, 13.3, 1.98], [12.2, 13.48, 2.02], 'metal', 0x5a5d60);
}
