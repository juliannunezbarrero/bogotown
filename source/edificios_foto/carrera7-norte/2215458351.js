export const medidas = { ancho: 9.0, fondo: 6.3, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5714f, BR2 = 0xa5644a, BR3 = 0xc07f5c;
  const CON = 0x9c9184, BEI = 0xb3a78f, PLA = 0xc2beb2, MAN = 0x77736a;
  const TEAL = 0x6fa797, TEAL2 = 0x5c9183, ZINC = 0x8d9194;
  const MAR = 0xd6d4cc, VID = 0x77808c;
  const X1 = 1.9, X2 = 3.2, XR = 8.9, ZB = 6.25;
  const HL = 6.2, HA = 6.55, HB = 5.7;
  const yr = x => HA + (HB - HA) * (x - X2) / (XR - X2);

  // Main volumes
  caja(0, X1, 0, HL, 0, ZB, 'ladrillo', BR);
  caja(X1, X2, 0, 3.0, 0, ZB, 'ladrillo', BR2);
  caja(X1, X2, 3.0, HL - 0.1, 0.6, ZB, 'ladrillo', BR2);
  caja(X2, XR, 0, HB, 0, ZB, 'ladrillo', BR);

  // Sloping top of the right-hand volume
  cuad([X2, HB, 0], [XR, HB, 0], [XR, HB + 0.01, 0], [X2, HA, 0], 'ladrillo', BR);
  cuad([X2, HB, ZB], [XR, HB, ZB], [XR, HB + 0.01, ZB], [X2, HA, ZB], 'ladrillo', BR2);
  cuad([X2, HB, 0], [X2, HB, ZB], [X2, HA, ZB], [X2, HA, 0], 'ladrillo', BR2);

  // Green metal roof, falling to the right, with fascia and ribs
  const RX = 8.99, zf = -0.18, zb = 6.29, e = 0.03, t = 0.13;
  const A = yr(X2), B = yr(RX);
  cuad([X2, A + t, zf], [RX, B + t, zf], [RX, B + t, zb], [X2, A + t, zb], 'metal', TEAL);
  cuad([X2, A + e, zf], [RX, B + e, zf], [RX, B + e, zb], [X2, A + e, zb], 'metal', TEAL2);
  cuad([X2, A + e, zf], [RX, B + e, zf], [RX, B + t, zf], [X2, A + t, zf], 'metal', TEAL2);
  cuad([X2, A + e, zb], [RX, B + e, zb], [RX, B + t, zb], [X2, A + t, zb], 'metal', TEAL2);
  cuad([X2, A, zf], [X2, A, zb], [X2, A + t, zb], [X2, A + t, zf], 'metal', TEAL2);
  cuad([RX, B + e, zf], [RX, B + e, zb], [RX, B + t, zb], [RX, B + t, zf], 'metal', TEAL2);
  for (let i = 1; i < 14; i++) {
    const z = zf + (zb - zf) * i / 14;
    cuad([X2, A + t + 0.015, z - 0.03], [RX, B + t + 0.015, z - 0.03],
         [RX, B + t + 0.015, z + 0.03], [X2, A + t + 0.015, z + 0.03], 'metal', TEAL2);
  }

  // Grey sheet roof on the left
  caja(0, X2 - 0.01, HL, HL + 0.09, -0.12, 6.29, 'metal', ZINC);
  caja(X1, X2 - 0.01, HL - 0.1, HL, 0.6, ZB, 'concreto', CON);
  for (let i = 0; i < 8; i++) {
    caja(0.15 + i * 0.4, 0.21 + i * 0.4, HL + 0.09, HL + 0.12, -0.12, 6.29, 'metal', 0x7b7f82);
  }

  // Exposed concrete frame
  const col = (a, b, y0, y1) => caja(a, b, y0, y1, -0.04, 0.05, 'concreto', CON);
  col(0, 0.22, 0, HL);
  col(X1 - 0.22, X1, 0, HL);
  col(X2, X2 + 0.24, 0, HA - 0.05);
  col(5.7, 5.9, 0, 3.0);
  col(XR - 0.2, XR, 0, HB);
  caja(0.22, X1 - 0.22, 2.9, 3.1, -0.03, 0.05, 'concreto', CON);
  caja(X1, X2, 2.88, 3.03, -0.03, 0.6, 'concreto', CON);
  caja(X2 + 0.24, XR - 0.2, 2.95, 3.12, -0.03, 0.05, 'concreto', CON);

  // Lower wall: block base, beige render and stained white plaster
  pano('frente', 0.22, X1 - 0.22, 0, 1.3, -0.015, 'concreto', 0xa39883);
  pano('frente', 5.9, 7.0, 0, 2.95, -0.015, 'concreto', BEI);
  pano('frente', 7.0, XR - 0.2, 0, 2.95, -0.015, 'concreto', PLA);
  pano('frente', 6.5, XR - 0.2, 3.12, 3.55, -0.015, 'concreto', BEI);
  const st = [[7.1, 0.35, 1.5], [7.6, 0.25, 1.1], [8.0, 0.4, 1.9], [8.45, 0.2, 1.3]];
  for (const s of st) pano('frente', s[0], s[0] + s[1], 2.95 - s[2], 2.95, -0.022, 'concreto', 0x99958a);
  pano('frente', 5.9, XR - 0.2, 0, 0.35, -0.026, 'concreto', MAN);

  // Irregular brick patches
  const pt = [[0.4, 3.6, 0.8, 0.5], [0.8, 4.9, 0.7, 0.6], [3.7, 0.6, 1.1, 0.6], [4.5, 1.8, 0.9, 0.5],
              [3.6, 3.7, 0.9, 0.7], [4.8, 4.5, 1.1, 0.6], [5.4, 3.4, 0.8, 0.5], [2.2, 1.2, 0.7, 0.8]];
  pt.forEach((p, i) => pano('frente', p[0], p[0] + p[2], p[1], p[1] + p[3], -0.01, 'ladrillo', i % 2 ? BR3 : BR2));
  pano('frente', 5.5, 5.75, 4.75, 5.35, -0.018, 'concreto', 0xcfc8ba);

  // Front windows
  ventana('frente', 6.65, 8.4, 3.65, 4.9, 0, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  caja(6.55, 8.5, 3.55, 3.65, -0.1, 0.05, 'concreto', CON);
  caja(6.55, 8.5, 4.93, 5.05, -0.05, 0.05, 'concreto', CON);
  ventana('frente', 2.15, 2.95, 4.0, 5.2, 0.6, {vidrio: 0x3b4147, marco: 0x6b5a4c, nx: 2, ny: 1});

  // Right side: rendered wall with windows on both storeys
  pano('der', 0, ZB, 0, HB, XR + 0.01, 'concreto', BEI);
  pano('der', 0, ZB, 2.95, 3.12, XR + 0.02, 'concreto', CON);
  for (const z of [0.8, 3.7]) {
    ventana('der', z, z + 1.7, 3.65, 4.9, XR + 0.01, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
    ventana('der', z, z + 1.7, 1.0, 2.35, XR + 0.01, {vidrio: 0x5b6c80, marco: MAR, nx: 3, ny: 1});
  }
  // Downpipe at the front right corner
  caja(XR - 0.13, XR - 0.04, 0, HB + 0.02, -0.12, -0.03, 'metal', 0xd0cbbd);

  // Left party wall: concrete frame
  for (const z of [0, 3.0, 6.03]) pano('izq', z, z + 0.22, 0, HL, 0, 'concreto', CON);

  // Back: party wall with frame and two small windows
  for (const x of [0, X1, X2, 6.0, XR - 0.22]) {
    caja(x, x + 0.22, 0, x < X2 ? HL - 0.1 : HB, ZB - 0.02, ZB + 0.03, 'concreto', CON);
  }
  caja(0, XR, 2.95, 3.12, ZB - 0.02, ZB + 0.03, 'concreto', CON);
  ventana('fondo', 4.1, 5.2, 3.9, 4.9, ZB, {vidrio: VID, marco: MAR, saliente: 0.04, nx: 2, ny: 1});
  ventana('fondo', 6.9, 8.0, 3.9, 4.9, ZB, {vidrio: VID, marco: MAR, saliente: 0.04, nx: 2, ny: 1});
}
