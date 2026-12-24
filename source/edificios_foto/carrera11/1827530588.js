export const medidas = { ancho: 16.0, fondo: 29.1, alto: 16.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e4e6, BL2 = 0xd3d3d5, GR = 0x77747b, GR2 = 0x66636a, OSC = 0x2b2d30;
  const VID = 0x3c464e, MAR = 0x3a3c3f, ALU = 0xb9bbbd, CORT = 0xb4b8b8, TECHO = 0x8b8a86;
  const X0 = 0.05, X1 = 15.95, F = 0.3, P = -0.4, H = 14.4;

  // ---------- Massing ----------
  caja(X0, X1, 0, 2.2, 0.8, 10.9, 'liso', BL2);        // recessed ground floor
  caja(X0, X1, 2.2, H, F, 10.9, 'liso', BL);           // front block
  caja(3.95, 10.85, 0, H, 10.9, 15.8, 'liso', BL2);    // link between courtyards
  caja(0.15, 15.85, 0, H, 15.8, 28.95, 'liso', BL2);   // rear block

  // ---------- Ground floor: piers and plinth ----------
  const pilares = [[X0,0.3],[2.35,2.65],[3.45,3.8],[7.4,7.8],[10.3,10.7],[12.4,12.8],[15.6,X1]];
  for (const [a, b] of pilares) caja(a, b, 0, 2.2, F, 0.8, 'liso', BL);

  ventana('frente', 0.3, 2.35, 0.25, 2.15, 0.78, {vidrio: 0x30363a, marco: OSC, nx: 2, ny: 1});
  caja(0.3, 2.35, 0, 0.25, 0.6, 0.8, 'liso', 0x8f8f90);
  ventana('frente', 2.65, 3.45, 0, 2.15, 0.78, {vidrio: 0x24282b, marco: OSC});
  // Large shopfront: glazed panes flanking a dark door
  ventana('frente', 3.8, 5.0, 0.1, 2.15, 0.78, {vidrio: 0x48605f, marco: ALU, nx: 3, ny: 3});
  ventana('frente', 5.0, 6.0, 0, 2.15, 0.78, {vidrio: 0x1f2326, marco: OSC, nx: 2});
  ventana('frente', 6.0, 7.4, 0.1, 2.15, 0.78, {vidrio: 0x48605f, marco: ALU, nx: 3, ny: 3});
  // Second shop with posters
  ventana('frente', 7.8, 8.7, 0, 2.15, 0.78, {vidrio: 0x25292c, marco: OSC});
  ventana('frente', 8.7, 10.3, 0.1, 2.15, 0.78, {vidrio: 0x342d2e, marco: OSC, nx: 2});
  pano('frente', 7.95, 8.5, 0.7, 1.8, 0.69, 'liso', 0xe6e6e2);
  pano('frente', 8.85, 9.4, 0.8, 1.7, 0.69, 'liso', 0xd9c9c4);
  // Building entrance
  ventana('frente', 10.7, 12.4, 0, 2.15, 0.78, {vidrio: 0x1d2022, marco: OSC, nx: 2});
  // Louvred garage gate
  pano('frente', 12.8, 15.6, 0, 2.2, 0.77, 'liso', 0x222426);
  for (let i = 0; i < 8; i++) {
    const y = 0.08 + i * 0.265;
    caja(12.8, 15.6, y, y + 0.15, 0.62, 0.8, 'metal', 0xc3c4c4);
  }
  caja(14.15, 14.25, 0, 2.2, 0.58, 0.8, 'metal', 0x8c8e90);

  // ---------- White sign fascia ----------
  caja(X0, X1, 2.15, 3.5, 0.05, F, 'liso', 0xebebed);
  caja(X0, X1, 3.44, 3.52, -0.02, F, 'liso', BL2);
  aviso('frente', 10.0, 12.9, 2.86, 3.28, 0.03, 'SURCHÉ', {fondo: 0xebebed, tinta: 0x202124});
  aviso('frente', 10.0, 12.9, 2.42, 2.84, 0.03, 'Cra. 11 No 87-59', {fondo: 0xebebed, tinta: 0x202124});
  pano('frente', 9.78, 9.9, 2.5, 2.95, 0.03, 'liso', 0x202124);
  aviso('frente', 4.7, 6.7, 2.65, 2.98, 0.03, 'LA TIENDA', {fondo: 0xebebed, tinta: 0x33484c});
  pano('frente', 7.9, 8.3, 2.6, 3.05, 0.03, 'liso', 0x26282b);

  // ---------- Second storey: louvred windows ----------
  function persiana(a, b, y0, y1, n) {
    ventana('frente', a, b, y0, y1, F, {vidrio: 0x3b3f40, marco: 0x8d8f90, nx: n});
    const m = 7, h = (y1 - y0 - 0.16) / m;
    for (let i = 0; i < m; i++) {
      const y = y0 + 0.08 + i * h;
      caja(a + 0.08, b - 0.08, y + 0.02, y + h * 0.66, F - 0.05, F, 'metal', 0xc9cac6);
    }
  }
  persiana(2.0, 7.1, 3.6, 4.82, 3);
  persiana(8.45, 11.6, 3.6, 4.82, 2);
  persiana(11.95, 13.45, 3.6, 4.82, 1);
  aviso('frente', 3.7, 4.9, 3.95, 4.7, F - 0.09, 'SE VENDE', {fondo: 0x3f8f86, tinta: 0xffffff});

  // ---------- Projecting grey bands ----------
  function banda(a, b, y0, y1) {
    caja(a, b, y0, y1, P, F, 'liso', GR);
    caja(a - 0.03, b + 0.03, y1, y1 + 0.07, P - 0.05, F, 'liso', GR2);
  }
  banda(0.1, 12.0, 4.95, 6.13);
  caja(12.03, 13.5, 4.95, 6.2, 0.0, F, 'liso', GR);
  banda(1.45, 7.4, 7.72, 8.93);
  banda(8.25, 13.45, 7.72, 8.93);
  banda(1.7, 7.4, 10.5, 11.63);
  banda(8.25, 13.45, 10.5, 11.63);

  // Grey wall right of the fourth-storey window
  caja(11.35, 13.5, 9.0, 10.5, -0.1, F, 'liso', GR);
  // Grey panel at the upper left
  caja(X0, 1.7, 10.5, H, 0.1, F, 'liso', GR);
  // Grey tower at the right end
  caja(13.5, X1, 4.95, H, P, F, 'liso', GR);
  for (const y of [7.75, 10.55, 11.7]) pano('frente', 13.5, X1, y, y + 0.03, P - 0.01, 'liso', GR2);
  pano('frente', 14.7, 14.73, 4.95, 8.95, P - 0.01, 'liso', GR2);
  ventana('frente', 13.75, 15.4, 9.0, 10.42, P, {vidrio: 0x9da5a7, marco: 0xe2e2e2, nx: 3});
  caja(13.65, 15.5, 8.92, 9.0, P - 0.08, P, 'liso', GR2);

  // ---------- Third storey ----------
  ventana('frente', 1.5, 3.0, 6.2, 7.62, F, {vidrio: CORT, marco: ALU});
  ventana('frente', 3.0, 7.2, 6.2, 7.62, F, {vidrio: VID, marco: MAR, nx: 3});
  pano('frente', 3.1, 7.1, 7.22, 7.54, F - 0.08, 'liso', 0xd6d8d8); // half-raised blinds
  ventana('frente', 8.4, 11.75, 6.2, 7.62, F, {vidrio: 0xd5d8d9, marco: ALU, nx: 2});
  pano('frente', 8.5, 10.02, 6.29, 7.53, F - 0.03, 'liso', 0xe3e4e4);
  pano('frente', 10.13, 11.65, 6.29, 7.53, F - 0.03, 'liso', 0xe3e4e4);
  ventana('frente', 12.0, 13.45, 6.24, 7.62, F, {vidrio: VID, marco: MAR, nx: 2});

  // ---------- Fourth storey: vertical blinds ----------
  function cortina(a, b, y0, y1, n, k) {
    ventana('frente', a, b, y0, y1, F, {vidrio: 0x7f8789, marco: ALU, nx: n});
    const w = (b - a - 0.2) / k;
    for (let i = 0; i < k; i++) {
      const x = a + 0.1 + i * w;
      pano('frente', x, x + w * 0.58, y0 + 0.09, y1 - 0.09, F - 0.03, 'liso', 0xc6c9c8);
    }
  }
  ventana('frente', 1.6, 2.6, 9.0, 10.42, F, {vidrio: VID, marco: MAR, nx: 2});
  cortina(2.6, 7.2, 9.0, 10.42, 3, 26);
  cortina(8.4, 11.3, 9.0, 10.42, 2, 17);

  // ---------- Fifth storey ----------
  ventana('frente', 1.85, 7.2, 11.7, 13.1, F, {vidrio: 0x4a525a, marco: MAR, nx: 4});
  ventana('frente', 8.4, 11.2, 11.7, 13.1, F, {vidrio: 0x5a646b, marco: MAR, nx: 2});
  ventana('frente', 11.6, 13.4, 11.7, 13.1, F, {vidrio: 0x5a646b, marco: MAR, nx: 2});
  caja(1.7, 13.5, 13.2, 13.3, 0.1, F, 'liso', BL2);

  // Panel joints on the white piers
  for (const y of [7.7, 9.0, 10.45, 11.7]) pano('frente', 7.45, 8.2, y, y + 0.025, F - 0.01, 'liso', 0xb7b7ba);
  for (const y of [7.7, 9.0]) pano('frente', X0, 1.4, y, y + 0.025, F - 0.01, 'liso', 0xb7b7ba);

  // ---------- Roofs and parapets ----------
  techo(X0, X1, F, 10.9, H + 0.02, 'concreto', TECHO);
  techo(3.95, 10.85, 10.9, 15.8, H + 0.02, 'concreto', TECHO);
  techo(0.15, 15.85, 15.8, 28.95, H + 0.02, 'concreto', TECHO);
  const T = H + 0.4;
  caja(X0, 13.5, H, T, F, 0.5, 'liso', BL);
  caja(13.5, X1, H, T, P, 0.5, 'liso', GR);
  caja(X0, 0.25, H, T, 0.5, 10.9, 'liso', BL2);
  caja(15.75, X1, H, T, 0.5, 10.9, 'liso', BL2);
  caja(0.25, 3.95, H, T, 10.7, 10.9, 'liso', BL2);
  caja(10.85, 15.75, H, T, 10.7, 10.9, 'liso', BL2);
  caja(3.95, 4.15, H, T, 10.9, 15.8, 'liso', BL2);
  caja(10.65, 10.85, H, T, 10.9, 15.8, 'liso', BL2);
  caja(0.15, 3.95, H, T, 15.8, 16.0, 'liso', BL2);
  caja(10.85, 15.85, H, T, 15.8, 16.0, 'liso', BL2);
  caja(0.15, 0.35, H, T, 16.0, 28.95, 'liso', BL2);
  caja(15.65, 15.85, H, T, 16.0, 28.95, 'liso', BL2);
  caja(0.35, 15.65, H, T, 28.75, 28.95, 'liso', BL2);
  // Set-back stair head, skylight and chimney
  caja(5.0, 9.8, H, 15.6, 7.5, 13.5, 'liso', BL2);
  caja(4.9, 9.9, 15.6, 15.72, 7.4, 13.6, 'concreto', TECHO);
  ventana('fondo', 6.6, 7.6, H + 0.05, 15.5, 13.5, {vidrio: OSC, marco: ALU});
  caja(7.4, 8.1, H, 15.95, 4.0, 4.7, 'concreto', 0x55534f);
  caja(5.5, 10.5, H, 14.65, 19.5, 23.0, 'liso', BL2);
  techo(5.65, 10.35, 19.65, 22.85, 14.67, 'vidrio', 0x7d8c92);

  // ---------- Rear facade and courtyards ----------
  const niveles = [[0.9, 2.2], [3.6, 4.85], [6.2, 7.6], [9.0, 10.4], [11.7, 13.1]];
  for (let j = 0; j < niveles.length; j++) {
    const [y0, y1] = niveles[j];
    for (const [a, b] of [[1.0, 4.0], [4.9, 7.3], [8.7, 11.1], [12.0, 15.0]]) {
      ventana('fondo', a, b, y0, y1, 28.95, {vidrio: VID, marco: ALU, nx: 3});
    }
    if (j > 0) pano('fondo', 0.15, 15.85, y0 - 0.75, y0 - 0.63, 28.97, 'liso', GR);
    ventana('fondo', 1.0, 3.0, y0, y1, 10.9, {vidrio: VID, marco: ALU, nx: 2});
    ventana('fondo', 12.2, 14.8, y0, y1, 10.9, {vidrio: VID, marco: ALU, nx: 2});
    ventana('frente', 1.0, 3.0, y0, y1, 15.8, {vidrio: VID, marco: ALU, nx: 2});
    ventana('frente', 12.2, 14.8, y0, y1, 15.8, {vidrio: VID, marco: ALU, nx: 2});
    ventana('izq', 12.4, 14.2, y0, y1, 3.95, {vidrio: VID, marco: ALU, nx: 2});
    ventana('der', 12.4, 14.2, y0, y1, 10.85, {vidrio: VID, marco: ALU, nx: 2});
  }

  // Blank party walls with slab lines
  for (const y of [3.4, 6.0, 8.8, 11.5]) {
    pano('izq', F, 10.9, y, y + 0.06, X0 - 0.01, 'liso', 0xbcbcbd);
    pano('der', F, 10.9, y, y + 0.06, X1 + 0.01, 'liso', 0xbcbcbd);
    pano('izq', 15.8, 28.95, y, y + 0.06, 0.14, 'liso', 0xbcbcbd);
    pano('der', 15.8, 28.95, y, y + 0.06, 15.86, 'liso', 0xbcbcbd);
  }
}
