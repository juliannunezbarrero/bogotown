export const medidas = { ancho: 12.4, fondo: 29.8, alto: 20.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xb8734f, L2 = 0xa3603f, L3 = 0xc07d59;
  const G = 0x8b8f80, G2 = 0xa3a698, V = 0x6f8287, MB = 0xc9cbc6;
  const LOSA = 0x9a9488, CUB = 0x8d8a83, VERDE = 0x4c6b34;
  const H = 2.8, Y0 = 3.9; // upper storey height, first upper floor level

  // parapet ring around a flat roof
  function pretil(x0, x1, z0, z1, y0, y1) {
    const t = 0.2;
    caja(x0, x1, y0, y1, z0, z0 + t, 'ladrillo', L);
    caja(x0, x1, y0, y1, z1 - t, z1, 'ladrillo', L);
    caja(x0, x0 + t, y0, y1, z0 + t, z1 - t, 'ladrillo', L);
    caja(x1 - t, x1, y0, y1, z0 + t, z1 - t, 'ladrillo', L);
  }

  // ---------- GROUND FLOOR ----------
  caja(0, 3.15, 0, 3.55, 0.8, 4, 'ladrillo', L);
  caja(3.15, 4.95, 0, 3.55, 3.2, 4, 'ladrillo', L);
  caja(4.95, 7.35, 0, 3.55, 1.7, 4, 'ladrillo', L);
  caja(7.35, 12.3, 0, 3.55, 0.8, 4, 'ladrillo', L);
  caja(0, 12.3, 0, 3.55, 4, 29.6, 'ladrillo', L);
  techo(0.05, 2.1, 0.9, 5, 3.57, 'concreto', LOSA);
  techo(8.3, 12.25, 0.9, 5, 3.57, 'concreto', LOSA);
  techo(0.05, 12.25, 26, 29.5, 3.57, 'concreto', LOSA);
  pretil(0, 12.3, 0.8, 29.6, 3.55, 4.0);
  // soldier-course copings
  caja(0, 2.1, 3.84, 4.04, 0.76, 1.02, 'ladrillo', L2);
  caja(8.3, 12.3, 3.84, 4.04, 0.76, 1.02, 'ladrillo', L2);
  // terrace balustrades
  baranda('frente', 8.4, 12.2, 4.04, 0.92, {alto: 0.75, vidrio: 0xa9c4bf, color: G2});
  baranda('frente', 0.1, 2.05, 4.04, 0.92, {alto: 0.6, color: MB, cada: 0.4});

  // ground-floor windows
  ventana('frente', 0.35, 1.8, 0.95, 2.6, 0.8, {vidrio: V, marco: G2, nx: 1, ny: 4});
  ventana('frente', 8.5, 9.95, 0.95, 2.6, 0.8, {vidrio: V, marco: G2, nx: 1, ny: 4});
  caja(0.3, 1.85, 0.85, 0.94, 0.72, 0.82, 'ladrillo', L2);
  caja(8.45, 10.0, 0.85, 0.94, 0.72, 0.82, 'ladrillo', L2);

  // garage door
  caja(10.15, 12.15, 0, 2.6, 0.76, 0.82, 'metal', 0x70757a);
  for (let i = 0; i < 8; i++) {
    caja(10.2, 12.1, 0.05 + i * 0.317, 0.33 + i * 0.317, 0.72, 0.77, 'metal', 0x959a9f);
  }
  aviso('frente', 10.8, 11.65, 0.98, 1.28, 0.7, 'GARAJE', {fondo: 0xe8c21c, tinta: 0xb02a1c});
  caja(11.1, 11.3, 1.32, 1.5, 0.69, 0.74, 'liso', 0xe8c21c);
  // wall lamp and intercom box
  caja(11.05, 11.25, 2.85, 2.98, 0.62, 0.82, 'metal', 0x3a3a3a);
  caja(7.7, 7.92, 2.4, 2.62, 0.73, 0.82, 'liso', 0xd8d5cc);

  // planter in front of the right wing
  caja(7.5, 10.05, 0, 0.6, 0.1, 0.8, 'ladrillo', L2);
  for (let i = 0; i < 6; i++) {
    const a = 7.6 + i * 0.4;
    caja(a, a + 0.34, 0.6, 0.72 + (i % 3) * 0.07, 0.2, 0.68, 'liso', i % 2 ? VERDE : 0x5d7c40);
  }

  // entrance: steps, glazed door, sign wall
  for (let i = 0; i < 4; i++) {
    caja(3.17, 7.33, 0, 0.15 * (i + 1), 0.5 + 0.3 * i, 3.19, 'ladrillo', i % 2 ? L2 : 0xa9674a);
  }
  ventana('frente', 3.3, 4.85, 0.6, 2.75, 3.2, {vidrio: 0x5f6b62, marco: G2, nx: 2, ny: 1});
  // toothed brick edges of the entrance
  for (let i = 0; i < 10; i++) {
    const y = 0.72 + i * 0.22;
    caja(3.0, 3.24, y, y + 0.1, 0.74, 0.9, 'ladrillo', L2);
    caja(7.26, 7.48, y, y + 0.1, 0.74, 0.9, 'ladrillo', L2);
  }
  aviso('frente', 5.1, 6.1, 2.22, 2.47, 1.68, 'Edificio', {fondo: L, tinta: 0xe6e0d6});
  aviso('frente', 5.1, 6.7, 1.88, 2.21, 1.68, 'SOHO 93', {fondo: L, tinta: 0xf2eee6});
  aviso('frente', 5.1, 7.1, 1.64, 1.87, 1.68, 'Calle 93 A Nº 9-88', {fondo: L, tinta: 0xe6e0d6});

  // ---------- FRONT TOWER ----------
  const TX0 = 2.1, TX1 = 8.3, TOP = 18.3;
  caja(TX0, TX1, 2.95, TOP, 0, 6, 'ladrillo', L);
  cuad([TX0, 2.94, 0], [TX1, 2.94, 0], [TX1, 2.94, 3.3], [TX0, 2.94, 3.3], 'ladrillo', L2);
  caja(TX0, TX1, 2.95, 3.17, -0.04, 0.02, 'ladrillo', L2);
  techo(TX0 + 0.2, TX1 - 0.2, 0.2, 5.8, TOP + 0.02, 'concreto', CUB);
  pretil(TX0, TX1, 0, 6, TOP, 18.9);
  caja(TX0, TX1, 18.8, 18.95, -0.03, 0.23, 'ladrillo', L2);

  // central glazed strip with metal louvres
  for (let f = 0; f < 5; f++) {
    const y = Y0 + f * H;
    const a = f === 0 ? 3.45 : 3.75, b = f === 0 ? 6.8 : 6.5;
    const top = f === 4 ? y + 2.4 : y + H;
    caja(a, b, y, top, -0.06, 0.02, 'metal', G);
    // narrow side lights and wide central panes
    const w = b - a, m = a + w * 0.36;
    ventana('frente', a + 0.06, m, y + 0.12, y + 2.1, -0.06, {vidrio: V, marco: G2, grosor: 0.05, nx: 2, ny: 1});
    ventana('frente', m + 0.03, b - 0.06, y + 0.12, y + 2.1, -0.06, {vidrio: 0x7d9196, marco: G2, grosor: 0.05, nx: 1, ny: 1});
    for (let k = 0; k < 5; k++) {
      const ys = y + 0.03 + k * 0.51;
      caja(a - 0.06, b + 0.06, ys, ys + 0.08, -0.22, 0.01, 'metal', G2);
    }
    // spandrel panel
    if (f < 4) caja(a + 0.05, b - 0.05, y + 2.3, y + 2.72, -0.1, -0.05, 'metal', 0x9b9f90);
  }

  // tower side windows
  for (let f = 0; f < 5; f++) {
    const y = Y0 + f * H;
    if (f > 0) {
      ventana('izq', 1.6, 2.5, y + 0.9, y + 2.2, TX0, {vidrio: V, marco: MB, nx: 1, ny: 2});
      ventana('der', 1.6, 2.5, y + 0.9, y + 2.2, TX1, {vidrio: V, marco: MB, nx: 1, ny: 2});
    }
  }

  // ---------- REAR BODY ----------
  const RX0 = 0.3, RX1 = 11.6, RZ0 = 5, RZ1 = 26, RT = 17.9;
  caja(RX0, RX1, 3.5, RT, RZ0, RZ1, 'ladrillo', L);
  techo(RX0 + 0.2, RX1 - 0.2, 6, RZ1 - 0.2, RT + 0.02, 'concreto', CUB);
  techo(RX0 + 0.2, TX0, 5.2, 6, RT + 0.02, 'concreto', CUB);
  techo(TX1, RX1 - 0.2, 5.2, 6, RT + 0.02, 'concreto', CUB);
  // parapets
  caja(RX0, TX0, RT, 18.5, RZ0, RZ0 + 0.2, 'ladrillo', L);
  caja(TX1, RX1, RT, 18.5, RZ0, RZ0 + 0.2, 'ladrillo', L);
  caja(RX0, RX0 + 0.2, RT, 18.5, RZ0 + 0.2, RZ1 - 0.2, 'ladrillo', L);
  caja(RX1 - 0.2, RX1, RT, 18.5, RZ0 + 0.2, RZ1 - 0.2, 'ladrillo', L);
  caja(RX0, RX1, RT, 18.5, RZ1 - 0.2, RZ1, 'ladrillo', L);

  // corner balcony with tapered brick underside
  function balcon(x0, x1, y, lado, plantas) {
    const z0 = 3.4, z1 = RZ0;
    caja(x0, x1, y - 0.18, y, z0, z1, 'concreto', 0xa9a397);
    cuad([x0, y - 0.18, z0], [x1, y - 0.18, z0], [x1, y - 1.0, z1], [x0, y - 1.0, z1], 'ladrillo', L2);
    const xe = lado === 'izq' ? x0 : x1;
    cuad([xe, y - 0.18, z0], [xe, y - 0.18, z1], [xe, y - 1.0, z1], [xe, y - 0.22, z0], 'ladrillo', L3);
    baranda('frente', x0, x1, y, z0 + 0.05, {alto: 0.95, color: MB, cada: 0.2});
    baranda(lado, z0 + 0.05, z1, y, lado === 'izq' ? x0 + 0.05 : x1 - 0.05, {alto: 0.95, color: MB, cada: 0.2});
    if (plantas) {
      caja(x0 + 0.1, x1 - 0.1, y, y + 0.45, z0 + 0.12, z0 + 0.45, 'concreto', 0x77756c);
      caja(x0 + 0.08, x1 - 0.08, y + 0.45, y + 1.1, z0 + 0.1, z0 + 0.52, 'liso', VERDE);
    }
  }

  for (let f = 0; f < 5; f++) {
    const y = Y0 + f * H;
    // glazing facing the street on both sides of the tower
    ventana('frente', 0.5, 2.0, y + 0.08, y + 2.25, RZ0, {vidrio: V, marco: MB, nx: 2, ny: 2});
    ventana('frente', 8.45, 10.0, y + 0.08, y + 2.25, RZ0, {vidrio: V, marco: MB, nx: 2, ny: 2});
    ventana('frente', 10.4, 11.3, y + 0.8, y + 2.25, RZ0, {vidrio: V, marco: MB, nx: 1, ny: 2});
    if (f > 0) {
      balcon(0.6, TX0, y, 'izq', false);
      balcon(TX1, 9.8, y, 'der', f === 1 || f === 3);
    }
    // long strip windows on the side facades
    for (let s = 0; s < 3; s++) {
      const a = 6 + s * 6.6;
      ventana('izq', a, a + 5.2, y + 0.75, y + 2.25, RX0, {vidrio: V, marco: MB, nx: 5, ny: 1});
      ventana('der', a, a + 5.2, y + 0.75, y + 2.25, RX1, {vidrio: V, marco: MB, nx: 5, ny: 1});
    }
    // back facade
    rejilla(0.8, 11.1, y + 0.6, y + 2.3, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, RZ1, {vidrio: V, marco: MB, nx: 2, ny: 1});
    }, {margenX: 0.3, margenY: 0.05});
  }

  // ground-floor back openings
  ventana('fondo', 1.2, 4.2, 0.9, 2.6, 29.6, {vidrio: V, marco: G2, nx: 3, ny: 1});
  ventana('fondo', 7.8, 10.8, 0.9, 2.6, 29.6, {vidrio: V, marco: G2, nx: 3, ny: 1});
  ventana('fondo', 5.4, 6.6, 0.05, 2.5, 29.6, {vidrio: V, marco: G2, nx: 2, ny: 1});

  // ---------- ROOFTOP ----------
  caja(3.6, 6.6, RT, 20.5, 8, 11.5, 'ladrillo', L);
  caja(3.52, 6.68, 20.45, 20.6, 7.92, 11.58, 'concreto', LOSA);
  pano('frente', 4.6, 5.5, 18.0, 20.0, 7.97, 'metal', 0x6d706c);
  caja(1.4, 2.4, RT, 19.6, 9, 10.6, 'ladrillo', L2);
  caja(1.34, 2.46, 19.55, 19.7, 8.94, 10.66, 'concreto', LOSA);
  caja(8.2, 9.6, RT, 18.7, 15, 16.8, 'metal', 0xa4a7a6);
}
