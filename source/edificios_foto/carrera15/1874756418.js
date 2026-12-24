export const medidas = { ancho: 12.0, fondo: 24.4, alto: 12.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdcdddd, BL2 = 0xcfd0d0, PANEL = 0xc3c5c7, GRIS = 0x8f8d86, BEIGE = 0x8a8373;
  const NEGRO = 0x1b1c1f, MARCO = 0x77797a, CORT = 0xa9b2b5, AZUL = 0x4a5c70, OSC = 0x23282c;
  const X0 = 0.03, X1 = 11.97, ZB = 16;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, 3.3, 1.8, ZB, 'liso', BL2);
  caja(X0, X1, 3.3, 11.75, 1.4, ZB, 'liso', BL);
  techo(X0 + 0.2, X1 - 0.2, 1.4, ZB - 0.2, 11.77, 'concreto', 0x85837d);
  // rear single-storey parts following the L-shaped lot
  caja(0.15, 11.9, 0, 3.3, ZB, 19.3, 'liso', BL2);
  caja(0.15, 3.85, 0, 3.3, 19.3, 24.2, 'liso', BL2);
  techo(0.2, 11.85, ZB, 19.25, 3.32, 'concreto', 0x85837d);
  techo(0.2, 3.8, 19.25, 24.15, 3.32, 'concreto', 0x85837d);

  // ---------- Upper left volume, with recessed window strips ----------
  caja(X0, 6.05, 3.3, 11.75, 0.15, 1.4, 'liso', BL);
  const bandas = [[3.3, 4.25], [6.0, 7.05], [8.75, 9.85], [11.4, 11.8]];
  for (const b of bandas) caja(X0, 6.05, b[0], b[1], 0, 0.15, 'liso', BL);
  const huecos = [[4.25, 6.0], [7.05, 8.75], [9.85, 11.4]];
  for (const h of huecos) {
    caja(X0, 0.45, h[0], h[1], 0, 0.15, 'liso', BL);
    caja(5.55, 6.05, h[0], h[1], 0, 0.15, 'liso', BL);
  }
  for (let i = 0; i < 2; i++) {
    const y0 = huecos[i][0], y1 = huecos[i][1];
    ventana('frente', 0.45, 2.5, y0, y1, 0.15, {vidrio: CORT, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
    caja(2.5, 3.55, y0, y1, 0.08, 0.15, 'liso', PANEL);
    ventana('frente', 3.55, 5.55, y0, y1, 0.15, {vidrio: CORT, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
    caja(0.42, 5.58, y0 - 0.05, y0, -0.04, 0.12, 'liso', 0x96958f);
  }
  // dark lower panes in second floor left window
  pano('frente', 0.51, 1.45, 4.31, 4.65, 0.09, 'vidrio', OSC);
  pano('frente', 1.5, 2.44, 4.31, 4.65, 0.09, 'vidrio', OSC);
  // top floor
  ventana('frente', 0.45, 2.88, 9.85, 11.4, 0.15, {vidrio: AZUL, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
  caja(2.88, 3.1, 9.85, 11.4, 0.02, 0.15, 'liso', BL);
  ventana('frente', 3.1, 5.55, 9.85, 11.4, 0.15, {vidrio: AZUL, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
  caja(0.42, 5.58, 9.8, 9.85, -0.04, 0.12, 'liso', 0x96958f);
  caja(0.35, 5.65, 10.25, 10.29, -0.08, -0.04, 'metal', 0x55585a);
  for (const x of [0.38, 2.97, 5.6]) caja(x, x + 0.04, 10.25, 10.29, -0.05, 0.05, 'metal', 0x55585a);

  // Taller weathered parapet of the left volume
  const PZ = 5;
  caja(X0, 6.1, 11.75, 12.55, -0.08, 0.17, 'concreto', 0xd0d0cc);
  caja(X0, 0.25, 11.75, 12.55, 0.17, PZ, 'concreto', 0xc6c6c1);
  caja(5.88, 6.1, 11.75, 12.55, 0.17, PZ, 'concreto', 0xc6c6c1);
  caja(0.25, 5.88, 11.75, 12.55, PZ - 0.2, PZ, 'concreto', 0xc6c6c1);
  for (let i = 0; i < 24; i++) {
    const a = 0.06 + i * 0.25;
    const d = 0.16 + 0.12 * Math.abs(Math.sin(i * 2.3)) + 0.12 * Math.abs(Math.sin(i * 0.9 + 1));
    pano('frente', a, a + 0.25, 12.55 - d, 12.54, -0.09, 'concreto', i % 3 ? 0x9b9b96 : 0x858680);
  }
  pano('frente', 2.2, 2.65, 11.82, 12.1, -0.09, 'concreto', 0x9a9682);
  pano('frente', 3.7, 3.95, 11.8, 12.0, -0.09, 'concreto', 0xa8a698);

  // ---------- Upper right volume ----------
  caja(9.15, X1, 3.3, 11.7, 0, 1.4, 'liso', BL);
  for (let i = 0; i < 2; i++) {
    const y0 = huecos[i][0], y1 = huecos[i][1];
    ventana('frente', 9.7, 11.75, y0, y1, 0, {vidrio: CORT, marco: 0x6d6a66, grosor: 0.05, nx: 2, ny: 1});
    caja(9.66, 11.79, y0 - 0.06, y0, -0.08, 0.02, 'liso', 0x96958f);
  }
  pano('frente', 9.76, 10.7, 4.31, 4.6, -0.065, 'vidrio', OSC);
  pano('frente', 10.75, 11.69, 4.31, 4.6, -0.065, 'vidrio', OSC);
  ventana('frente', 9.17, 11.87, 9.9, 11.55, 0, {vidrio: 0x5d6b74, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
  ventana('izq', 0.08, 1.3, 9.9, 11.5, 9.15, {vidrio: 0x5d6b74, marco: MARCO, grosor: 0.05, saliente: 0.03});
  caja(9.1, 11.95, 10.25, 10.29, -0.11, -0.07, 'metal', 0x55585a);
  for (const x of [9.16, 10.5, 11.88]) caja(x, x + 0.04, 10.25, 10.29, -0.08, 0.02, 'metal', 0x55585a);

  // Roof edge of the right half
  caja(6.05, X1, 11.65, 12.0, -0.06, 1.4, 'liso', BL);
  caja(6.1, X1, 11.94, 12.02, -0.1, 0.25, 'concreto', 0xa9a9a4);

  // Perimeter parapets
  caja(X1 - 0.2, X1, 11.75, 12.0, 1.4, ZB, 'liso', BL2);
  caja(X0, X0 + 0.2, 11.75, 12.0, PZ, ZB, 'liso', BL2);
  caja(X0, X1, 11.75, 12.0, ZB - 0.2, ZB, 'liso', BL2);
  // low skylight
  caja(5, 7, 11.75, 12.15, 8, 10, 'liso', BL2);
  techo(5.1, 6.9, 8.1, 9.9, 12.17, 'vidrio', 0x6f8088);

  // ---------- Recessed balconies ----------
  const balc = [[3.3, 3.95, 6.3], [6.3, 6.8, 9.05], [9.05, 9.6, 11.65]];
  balc.forEach((b, i) => {
    caja(6.05, 9.2, b[0], b[1], -0.1, 1.4, 'liso', BL);
    techo(6.06, 9.14, 0.0, 1.39, b[1] + 0.01, 'liso', 0x8c8780);
    const v = i === 2 ? AZUL : CORT, yt = b[2] - 0.22;
    ventana('frente', 6.1, 6.85, b[1] + 0.05, yt, 1.4, {vidrio: v, marco: MARCO, grosor: 0.05});
    ventana('frente', 7.15, 9.05, b[1] + 0.05, yt, 1.4, {vidrio: v, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
    baranda('frente', 6.07, 9.13, b[1], -0.03, {alto: 0.98, color: 0x5f6365, cada: 0.75});
    for (const dy of [0.32, 0.64]) caja(6.0, 9.18, b[1] + dy, b[1] + dy + 0.025, -0.045, -0.015, 'metal', 0x6a6e70);
    // wall lamp and planter
    caja(9.03, 9.16, b[2] - 0.55, b[2] - 0.33, 0.45, 0.58, 'metal', 0x2b2b2b);
    caja(8.65, 8.95, b[1], b[1] + 0.28, 0.25, 0.55, 'liso', 0x5a4538);
    caja(8.7, 8.9, b[1] + 0.28, b[1] + 0.7, 0.3, 0.5, 'liso', 0x4d6340);
  });
  // stains on the pier beside the balconies
  pano('frente', 5.72, 6.0, 6.45, 6.95, -0.01, 'concreto', 0xb4b3ad);
  pano('frente', 5.85, 6.03, 5.8, 6.45, -0.01, 'concreto', 0xc2c1bb);

  // ---------- Ground floor ----------
  // soffit joining all bays
  caja(X0, X1, 3.2, 3.32, 0, 1.8, 'liso', BL2);
  // left shop
  caja(X0, 0.55, 0, 3.2, 0.25, 1.8, 'concreto', GRIS);
  for (let k = 1; k < 5; k++) pano('frente', 0.04, 0.55, k * 0.5, k * 0.5 + 0.02, 0.24, 'liso', 0x6b6963);
  caja(X0, 3.25, 2.4, 3.3, -0.08, 0.35, 'liso', BL);
  caja(3.2, 3.5, 0, 3.2, 0.25, 1.8, 'concreto', BEIGE);
  ventana('frente', 0.55, 3.2, 0.05, 2.75, 1.8, {vidrio: OSC, marco: 0x4a4c4e, nx: 3, ny: 1});
  // snack display
  caja(2.1, 3.15, 0, 1.6, 0.75, 1.25, 'liso', 0xd6d6d2);
  const cols = [0xc23a2c, 0xe0b32e, 0x3a6fa8, 0xd9772b, 0x4f8a45];
  rejilla(2.14, 3.11, 0.12, 1.42, 6, 4, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0 + 0.015, a1 - 0.015, y0 + 0.03, y1 - 0.06, 0.74, 'liso', cols[(i * 2 + j * 3) % 5]);
  });
  // left sign
  caja(0.2, 2.75, 2.48, 3.12, -0.14, -0.06, 'metal', 0x1f1f22);
  aviso('frente', 0.23, 1.15, 2.6, 3.0, -0.15, 'Budweiser', {fondo: 0xb3202a, tinta: 0xffffff});
  aviso('frente', 1.18, 2.72, 2.83, 3.09, -0.15, 'CIGARRERIA BAR', {fondo: 0x242428, tinta: 0xe8e8e8});
  aviso('frente', 1.18, 2.72, 2.62, 2.82, -0.15, "CHARCUTERIA HENRY'S", {fondo: 0x242428, tinta: 0xd8453f});

  // garage
  caja(3.5, 6.98, 2.5, 3.2, 0.7, 1.8, 'concreto', BEIGE);
  caja(3.5, 6.98, 0, 2.5, 1.0, 1.8, 'metal', NEGRO);
  for (let k = 0; k < 11; k++) {
    const y = 0.08 + k * 0.215;
    caja(3.6, 5.2, y, y + 0.17, 0.96, 1.01, 'metal', 0x2a2b2e);
    caja(5.26, 6.9, y, y + 0.17, 0.96, 1.01, 'metal', 0x2a2b2e);
  }
  caja(5.19, 5.27, 0.02, 2.48, 0.93, 1.01, 'metal', 0x111214);
  caja(5.08, 5.13, 0.9, 1.9, 0.92, 0.98, 'metal', 0x111214);
  pano('frente', 5.4, 5.68, 1.4, 1.68, 0.94, 'liso', 0xe6e6e2);
  pano('frente', 5.0, 5.42, 2.72, 2.84, 0.69, 'liso', 0x3b3832);

  // right shop
  caja(6.98, 7.4, 0, 3.2, 0.2, 1.8, 'liso', BL);
  caja(11.3, X1, 0, 3.2, 0.2, 1.8, 'liso', BL);
  ventana('frente', 7.4, 11.3, 0.08, 2.7, 1.8, {vidrio: OSC, marco: 0x5a5c5e, nx: 4, ny: 1});
  caja(7.4, 11.3, 0, 0.08, 0.6, 1.8, 'concreto', 0x7d7972);
  caja(7.38, X1, 2.58, 3.35, -0.14, 0.35, 'liso', 0xe9ebe9);
  aviso('frente', 7.5, 8.2, 2.68, 3.28, -0.15, 'QR', {fondo: 0xe9ebe9, tinta: 0x3f9b3c});
  aviso('frente', 8.2, 9.95, 2.87, 3.31, -0.15, 'USADOS', {fondo: 0xe9ebe9, tinta: 0x3f9b3c});
  aviso('frente', 9.98, 11.4, 2.89, 3.24, -0.15, 'CON GARANTÍA', {fondo: 0xe9ebe9, tinta: 0x2a2d2f});
  aviso('frente', 8.45, 9.95, 2.63, 2.84, -0.15, 'SERVICIO TECNICO', {fondo: 0xe9ebe9, tinta: 0x2a2d2f});
  aviso('frente', 10.0, 11.4, 2.63, 2.84, -0.15, 'COMPRA - VENTA', {fondo: 0xe9ebe9, tinta: 0x3f9b3c});
  // QR code
  rejilla(11.48, 11.88, 2.76, 3.16, 6, 6, (a0, a1, y0, y1, i, j) => {
    if ((i * 5 + j * 3 + i * j) % 4 < 2) pano('frente', a0, a1, y0, y1, -0.15, 'liso', 0x202020);
  });

  // ---------- Back (inferred) ----------
  for (const h of huecos) {
    for (const x of [0.9, 3.7, 6.5, 9.3]) {
      ventana('fondo', x, x + 1.8, h[0], h[1] - 0.15, ZB, {vidrio: CORT, marco: MARCO, nx: 2, ny: 1});
    }
  }
  ventana('fondo', 5.2, 7.4, 0.9, 2.4, 19.3, {vidrio: CORT, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 8.4, 10.6, 0.9, 2.4, 19.3, {vidrio: CORT, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 1.1, 2.9, 0.9, 2.4, 24.2, {vidrio: CORT, marco: MARCO, nx: 2, ny: 1});
  ventana('der', 20.6, 22.6, 0.9, 2.4, 3.85, {vidrio: CORT, marco: MARCO, nx: 2, ny: 1});
}
