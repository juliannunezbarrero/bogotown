export const medidas = { ancho: 16.4, fondo: 7.6, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0714f, BR2 = 0x9c6145, WH = 0xdcdad3, DK = 0x34373a, GL = 0x56646e, MR = 0x4a4846, RF = 0x77706a;
  const XL = 0.35, XR = 13.4, TOP = 9.6, LOW = 5.9;
  const K = (TOP - LOW) / (XR - XL);
  const H = x => TOP - (x - XL) * K;

  // Brick volume with a single-pitch top falling to the right
  function prisma(x0, x1, z0, z1, h0, h1){
    const b = h1 - 0.3;
    caja(x0, x1, 0, b, z0, z1, 'ladrillo', BR);
    cuad([x0,b,z0],[x1,b,z0],[x1,h1,z0],[x0,h0,z0],'ladrillo',BR);
    cuad([x0,b,z1],[x1,b,z1],[x1,h1,z1],[x0,h0,z1],'ladrillo',BR);
    cuad([x0,b,z0],[x0,b,z1],[x0,h0,z1],[x0,h0,z0],'ladrillo',BR);
    cuad([x1,b,z0],[x1,b,z1],[x1,h1,z1],[x1,h1,z0],'ladrillo',BR);
    cuad([x0,h0,z0],[x1,h1,z0],[x1,h1,z1],[x0,h0,z1],'concreto',RF);
  }
  // Metal coping following the slope
  function remate(x0, x1, z0, z1, h0, h1){
    const t = 0.07, d = 0.1;
    cuad([x0,h0+t,z0],[x1,h1+t,z0],[x1,h1+t,z1],[x0,h0+t,z1],'metal',DK);
    cuad([x0,h0-d,z0],[x1,h1-d,z0],[x1,h1+t,z0],[x0,h0+t,z0],'metal',DK);
    cuad([x0,h0-d,z1],[x1,h1-d,z1],[x1,h1+t,z1],[x0,h0+t,z1],'metal',DK);
  }

  // Main volume and stepped-back rear volume
  prisma(XL, XR, 0, 4.0, TOP, LOW);
  const RX = 1.6, D = 0.75;
  prisma(RX, XR, 3.95, 7.5, H(RX) - D, LOW - D);
  remate(XL, XR, -0.04, 0.22, TOP, LOW);
  remate(XL, XR, 3.8, 4.03, TOP, LOW);
  remate(RX, XR, 7.3, 7.54, H(RX) - D, LOW - D);
  caja(XL - 0.03, XL + 0.2, TOP - 0.1, TOP + 0.07, -0.04, 4.0, 'metal', DK);
  caja(RX - 0.03, RX + 0.2, H(RX) - D - 0.12, H(RX) - D + 0.06, 4.0, 7.54, 'metal', DK);
  caja(XR - 0.2, XR + 0.03, LOW - 0.12, LOW + 0.06, -0.04, 4.0, 'metal', DK);

  // Low single-storey wing on the right
  caja(XR, 16.25, 0, 3.0, 0.5, 7.4, 'ladrillo', BR2);
  caja(XR, 16.36, 3.0, 3.2, 0.2, 7.5, 'metal', DK);
  ventana('frente', 14.1, 15.6, 0.9, 2.4, 0.5, {vidrio: GL, marco: WH, nx: 2});
  ventana('der', 2.2, 3.8, 0.9, 2.4, 16.25, {vidrio: GL, marco: WH, nx: 2});

  // Front: white strip with stacked windows
  caja(3.3, 4.7, 3.1, 7.72, -0.05, 0.05, 'liso', WH);
  for (const [a, b] of [[6.65, 7.6], [4.3, 5.25]]) {
    ventana('frente', 3.36, 4.64, a, b, -0.05, {vidrio: GL, marco: MR});
    // top-hung sash, tilted open
    cuad([3.42,b-0.05,-0.12],[4.58,b-0.05,-0.12],[4.58,a+0.12,-0.42],[3.42,a+0.12,-0.42],'vidrio',GL);
    caja(3.4, 4.6, a + 0.08, a + 0.14, -0.44, -0.05, 'metal', MR);
  }
  // Small square window beside the strip
  ventana('frente', 5.25, 6.2, 6.7, 7.35, 0, {vidrio: GL, marco: WH, nx: 2});

  // Front ground floor
  caja(8.35, 10.05, 0, 2.5, -0.04, 0.05, 'liso', DK);
  ventana('frente', 8.45, 9.2, 0.08, 2.4, -0.04, {vidrio: 0x2c3338, marco: MR});
  ventana('frente', 9.2, 9.95, 0.08, 2.4, -0.04, {vidrio: 0x2c3338, marco: MR});
  caja(8.2, 10.2, 2.5, 2.65, -0.3, 0.05, 'concreto', 0xb9b2a6);
  ventana('frente', 3.36, 4.64, 0.95, 2.3, 0, {vidrio: GL, marco: MR, nx: 2});
  ventana('frente', 11.3, 12.6, 0.95, 2.3, 0, {vidrio: GL, marco: MR, nx: 2});
  caja(XL, XR, 0, 0.3, -0.05, 0.05, 'concreto', 0x8f857a);

  // Left side: slim white strips with windows
  function franja(p, z0, z1, y1){
    caja(p - 0.05, p + 0.05, 3.0, y1, z0, z1, 'liso', WH);
    ventana('izq', z0 + 0.05, z1 - 0.05, y1 - 1.45, y1 - 0.15, p - 0.05, {vidrio: GL, marco: MR});
    ventana('izq', z0 + 0.05, z1 - 0.05, 3.9, 5.1, p - 0.05, {vidrio: GL, marco: MR});
  }
  franja(XL, 2.7, 3.5, 7.9);
  franja(RX, 4.9, 6.1, 7.5);
  // Entrance under a white fascia
  caja(0.13, XL + 0.05, 2.45, 2.95, 1.7, 3.95, 'liso', WH);
  caja(RX - 0.1, RX + 0.05, 2.45, 2.95, 4.05, 7.5, 'liso', WH);
  ventana('izq', 2.2, 3.6, 0.1, 2.35, XL, {vidrio: 0x2c3338, marco: WH, nx: 2});
  caja(RX - 0.04, RX + 0.05, 0, 2.4, 4.5, 5.6, 'liso', DK);
  ventana('izq', 5.9, 7.2, 0.6, 2.3, RX, {vidrio: GL, marco: WH, nx: 2});

  // Right side above the low wing
  ventana('der', 1.4, 2.6, 3.8, 5.0, XR, {vidrio: GL, marco: MR, nx: 2});

  // Back
  for (const x of [3.2, 6.4]) {
    const t = Math.min(7.3, H(x + 1.4) - D - 0.35);
    caja(x, x + 1.4, 3.1, t, 7.45, 7.53, 'liso', WH);
    ventana('fondo', x + 0.06, x + 1.34, t - 1.0, t - 0.1, 7.53, {vidrio: GL, marco: MR, saliente: 0.04});
    ventana('fondo', x + 0.06, x + 1.34, 3.6, 4.7, 7.53, {vidrio: GL, marco: MR, saliente: 0.04});
  }
  ventana('fondo', 10.4, 11.8, 3.4, 4.5, 7.5, {vidrio: GL, marco: MR, nx: 2});
  for (const x of [3.2, 6.4, 10.4])
    ventana('fondo', x, x + 1.4, 0.95, 2.3, 7.5, {vidrio: GL, marco: MR, nx: 2});

  // Glazed attic emerging from the pitched roof
  const A0 = 4.6, A1 = 11.8, Z0 = 0.8, Z1 = 3.7, T0 = 8.9, T1 = 7.75;
  const T = x => T0 + (T1 - T0) * (x - A0) / (A1 - A0);
  for (const z of [Z0, Z1])
    cuad([A0,H(A0)-0.05,z],[A1,H(A1)-0.05,z],[A1,T1,z],[A0,T0,z],'vidrio',0x5b6870);
  cuad([A1,H(A1)-0.05,Z0],[A1,H(A1)-0.05,Z1],[A1,T1,Z1],[A1,T1,Z0],'vidrio',0x3f74a8);
  cuad([A0,H(A0)-0.05,Z0],[A0,H(A0)-0.05,Z1],[A0,T0,Z1],[A0,T0,Z0],'metal',DK);
  cuad([A0,T0,Z0-0.12],[A1+0.12,T1,Z0-0.12],[A1+0.12,T1,Z1+0.1],[A0,T0,Z1+0.1],'metal',0x50565b);
  cuad([A0,T0-0.13,Z0-0.12],[A1+0.12,T1-0.13,Z0-0.12],[A1+0.12,T1,Z0-0.12],[A0,T0,Z0-0.12],'metal',DK);
  for (let i = 0; i <= 6; i++) {
    const x = A0 + 0.04 + (A1 - A0 - 0.08) * i / 6;
    caja(x - 0.035, x + 0.035, H(x) - 0.1, T(x) - 0.02, Z0 - 0.05, Z0 + 0.03, 'metal', DK);
    caja(x - 0.035, x + 0.035, H(x) - 0.1, T(x) - 0.02, Z1 - 0.03, Z1 + 0.05, 'metal', DK);
  }

  // Brick chimney by the attic
  caja(3.6, 4.4, 8.2, 9.3, 1.6, 2.5, 'ladrillo', BR2);
  caja(3.53, 4.47, 9.3, 9.4, 1.53, 2.57, 'concreto', 0x8f857a);
}
