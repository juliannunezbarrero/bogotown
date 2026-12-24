export const medidas = { ancho: 19.8, fondo: 34.2, alto: 23.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb57b50, BR2 = 0xa96f47, CO = 0xa8a498, CO2 = 0x96938a, WH = 0xd6d4cc;
  const GL = 0x4a5a63, GD = 0x2e383e, MA = 0xc9cbc8, MD = 0x4a4c4c, GR = 0x77787a;
  const L = 0.12, R = 19.68, B = 34.08;
  const Y0 = 2.95, H = 2.8, N = 6, TOP = Y0 + H * N, PAR = 20.4;
  const ZC = 1.0;               // recessed glazing plane of the balcony bays
  const Z1 = 16, Z2 = 19.5;     // light well on the left side
  const XB = 14.3;              // the back volume is narrower
  const fy = i => Y0 + i * H;

  // ---------- Massing ----------
  caja(L + 0.1, R - 0.1, 0, Y0, ZC, Z1, 'concreto', CO);
  caja(L, R, Y0, TOP, ZC, Z1, 'ladrillo', BR);
  caja(3, R, 0, TOP, Z1, Z2, 'concreto', CO);
  caja(L, XB, 0, TOP, Z2, B, 'concreto', CO);

  // ---------- Main facade: brick piers and balcony bays ----------
  const piers = [[L, 4.9], [8.9, 10.9], [14.9, R]];
  for (const [a, b] of piers) caja(a, b, Y0, PAR, 0.06, ZC, 'ladrillo', BR);
  // soffit edge of the overhanging brick volume
  caja(L, R, Y0 - 0.22, Y0, 0.1, ZC, 'concreto', CO);
  // central pier rises above the roof
  caja(8.9, 10.9, TOP, 21.7, 0.06, 2.2, 'ladrillo', BR2);
  caja(8.8, 11.0, 21.7, 21.85, 0, 2.3, 'concreto', CO);

  const bays = [[4.9, 8.9], [10.9, 14.9]];
  for (let i = 0; i < N; i++) {
    const y = fy(i);
    // large windows in the brick piers
    ventana('frente', 1.35, 4.05, y + 0.75, y + 2.3, 0.06, {vidrio: GL, marco: MA, nx: 2, ny: 1});
    ventana('frente', 15.75, 18.45, y + 0.75, y + 2.3, 0.06, {vidrio: GL, marco: MA, nx: 2, ny: 1});
    for (const [a, b] of bays) {
      caja(a, b, y - 0.05, y + 0.28, 0.02, ZC, 'liso', WH);
      ventana('frente', a + 0.1, b - 0.1, y + 0.3, y + 2.55, ZC, {vidrio: GL, marco: MD, nx: 3, ny: 1});
      baranda('frente', a + 0.05, b - 0.05, y + 0.28, 0.1, {alto: 0.9, color: 0x8d9294, vidrio: 0x8fa3a8});
    }
  }
  for (const [a, b] of bays) {
    caja(a, b, TOP - 0.1, TOP + 0.28, 0.02, ZC, 'liso', WH);
    baranda('frente', a + 0.05, b - 0.05, TOP + 0.28, 0.1, {alto: 0.95, color: 0x8d9294, vidrio: 0x8fa3a8});
  }

  // ---------- Ground floor ----------
  for (const x of [0.25, 4.7, 8.95, 10.5, 14.7, 19.15])
    caja(x, x + 0.4, 0, Y0 - 0.1, 0.3, ZC, 'concreto', CO2);
  ventana('frente', 1.1, 4.3, 0.95, 2.45, ZC, {vidrio: GD, marco: MD, nx: 3});
  ventana('frente', 5.4, 8.6, 0.95, 2.45, ZC, {vidrio: GD, marco: MD, nx: 3});
  ventana('frente', 9.45, 10.4, 0.05, 2.45, ZC, {vidrio: GD, marco: MA, nx: 1});
  caja(9.35, 10.5, 2.5, 2.65, 0.1, ZC, 'liso', WH);
  ventana('frente', 11.2, 14.4, 0.95, 2.45, ZC, {vidrio: GD, marco: MD, nx: 3});
  // garage door
  pano('frente', 15.4, 18.9, 0, 2.45, ZC - 0.04, 'metal', 0x6c6f70);
  for (let k = 1; k < 7; k++)
    caja(15.4, 18.9, k * 0.35 - 0.02, k * 0.35 + 0.02, ZC - 0.08, ZC, 'metal', 0x55585a);

  // ---------- Left side: exposed structure and brick infill ----------
  caja(L - 0.05, L + 0.1, Y0, TOP, 5.0, 7.1, 'concreto', CO);
  // dark panel at the top of the concrete strip
  pano('izq', 5.1, 7.0, TOP - 2.35, TOP - 0.25, L - 0.08, 'liso', GR);
  for (let i = 0; i <= N; i++) {
    const y = fy(i);
    caja(L - 0.04, L + 0.1, y - 0.2, y + 0.2, 7.1, Z1, 'concreto', CO);
    caja(L - 0.04, L + 0.1, y - 0.14, y + 0.14, Z2, B, 'concreto', CO2);
  }
  for (let i = 0; i < N; i++) {
    const y = fy(i);
    // joints in the concrete strip
    pano('izq', 5.0, 7.1, y - 0.03, y + 0.03, L - 0.07, 'liso', 0x7f7c74);
    // pairs of small service windows
    for (const z of [8.6, 10.0]) {
      ventana('izq', z, z + 0.9, y + 1.25, y + 1.75, L, {vidrio: GD, marco: CO, nx: 2, grosor: 0.05});
    }
    for (const z of [23.2, 24.6]) {
      ventana('izq', z, z + 0.9, y + 1.25, y + 1.75, L, {vidrio: GD, marco: CO2, nx: 2, grosor: 0.05});
    }
    ventana('izq', 29.6, 31.6, y + 0.95, y + 2.25, L, {vidrio: GD, marco: MD, nx: 2});
    // light well
    ventana('izq', Z1 + 0.5, Z2 - 0.5, y + 0.8, y + 2.3, 3, {vidrio: GD, marco: MD, nx: 2});
    ventana('frente', 0.6, 2.5, y + 0.8, y + 2.3, Z2, {vidrio: GD, marco: MD, nx: 2});
    caja(L, 3, y - 0.14, y + 0.14, Z2 - 0.35, Z2, 'concreto', CO);
  }

  // ---------- Right side: party wall ----------
  for (let i = 0; i <= N; i++) {
    const y = fy(i);
    caja(R - 0.1, R + 0.04, y - 0.18, y + 0.18, 5, Z1, 'concreto', CO);
  }
  caja(R - 0.1, R + 0.05, Y0, TOP, 5.0, 7.1, 'concreto', CO);
  for (let i = 0; i < N; i++) {
    const y = fy(i);
    for (const z of [8.6, 10.0])
      ventana('der', z, z + 0.9, y + 1.25, y + 1.75, R, {vidrio: GD, marco: CO, nx: 2, grosor: 0.05});
    // rear courtyard faces
    ventana('fondo', 15.6, 18.4, y + 0.8, y + 2.3, Z2, {vidrio: GL, marco: MA, nx: 3});
    rejilla(Z2 + 0.8, B - 0.8, y + 0.8, y + 2.3, 3, 1, (a0, a1, y0, y1) => {
      ventana('der', a0, a1, y0, y1, XB, {vidrio: GL, marco: MA, nx: 2});
    }, {margenX: 0.9, margenY: 0});
  }

  // ---------- Back ----------
  for (let i = 0; i < N; i++) {
    const y = fy(i);
    caja(L, XB, y - 0.14, y + 0.14, B - 0.1, B + 0.05, 'concreto', CO2);
    for (const [a, b] of [[1.2, 3.8], [5.0, 6.6], [7.8, 9.4], [10.6, 13.2]])
      ventana('fondo', a, b, y + 0.8, y + 2.3, B, {vidrio: GL, marco: MA, nx: 2});
  }
  ventana('fondo', 2, 5, 0.9, 2.3, B, {vidrio: GD, marco: MD, nx: 3});
  pano('fondo', 9.5, 10.6, 0, 2.2, B + 0.03, 'metal', 0x5c5f60);

  // ---------- Roof and parapets ----------
  techo(L, R, ZC, Z1, TOP + 0.03, 'concreto', 0x8c8981);
  techo(3, R, Z1, Z2, TOP + 0.03, 'concreto', 0x8c8981);
  techo(L, XB, Z2, B, TOP + 0.03, 'concreto', 0x8c8981);
  const t = 0.2;
  caja(L, L + t, TOP, PAR, ZC, Z1, 'ladrillo', BR);
  caja(R - t, R, TOP, PAR, ZC, Z2, 'ladrillo', BR);
  caja(L, 3, TOP, PAR, Z1 - t, Z1, 'ladrillo', BR);
  caja(3, 3 + t, TOP, PAR, Z1, Z2, 'concreto', CO);
  caja(L, 3, TOP, PAR, Z2, Z2 + t, 'concreto', CO);
  caja(L, L + t, TOP, PAR, Z2, B, 'concreto', CO);
  caja(L, XB, TOP, PAR, B - t, B, 'concreto', CO);
  caja(XB - t, XB, TOP, PAR, Z2, B, 'concreto', CO);
  caja(XB, R, TOP, PAR, Z2 - t, Z2, 'concreto', CO);
  // coping on the visible brick corners
  caja(L - 0.04, 4.9, PAR, PAR + 0.08, 0.02, 0.4, 'concreto', CO);
  caja(14.9, R + 0.04, PAR, PAR + 0.08, 0.02, 0.4, 'concreto', CO);
  caja(L - 0.04, L + 0.26, PAR, PAR + 0.08, 0.4, Z1, 'concreto', CO);
  caja(R - 0.26, R + 0.04, PAR, PAR + 0.08, 0.4, Z2, 'concreto', CO);

  // Set-back attic rooms with slanted glazing and brick chimneys
  const attic = (x0, x1, z0, z1) => {
    const h = 22.2, s = z0 - 1.8;
    caja(x0, x1, TOP, h, z0, z1, 'ladrillo', BR2);
    caja(x0 - 0.1, x1 + 0.1, h, h + 0.14, z0 - 0.1, z1 + 0.1, 'concreto', CO);
    caja(x0, x1, TOP, 20.7, s, s + 0.15, 'ladrillo', BR2);
    inclinado(x0, x1, 20.7, s, h, z0, 'vidrio', 0x7f949c);
    for (const x of [x0, x1])
      cuad([x, TOP, s], [x, TOP, z0], [x, h, z0], [x, 20.7, s], 'vidrio', 0x7f949c);
    const n = 4;
    for (let k = 0; k <= n; k++) {
      const x = x0 + (x1 - x0 - 0.08) * k / n;
      inclinado(x, x + 0.08, 20.74, s, h + 0.04, z0, 'metal', MA);
    }
    ventana('izq', z0 + 0.4, z1 - 0.9, 20.6, 21.95, x0, {vidrio: 0x7f949c, marco: MA, nx: 3});
  };
  attic(1.0, 7.6, 10.4, 15.0);
  attic(1.0, 7.6, 23.2, 28.0);
  attic(12.0, 18.6, 10.4, 15.0);
  const chimney = (x, z) => {
    caja(x, x + 1.1, TOP, 23.3, z, z + 0.9, 'ladrillo', BR);
    caja(x - 0.08, x + 1.18, 23.3, 23.45, z - 0.08, z + 0.98, 'concreto', CO);
  };
  chimney(0.6, 9.4);
  chimney(0.6, 15.0);
  chimney(0.6, 22.2);
  chimney(0.6, 28.0);
  chimney(18.0, 15.0);
  // stair and lift core
  caja(8.6, 11.4, TOP, 22.6, 14.5, 19, 'concreto', CO);
  caja(8.5, 11.5, 22.6, 22.75, 14.4, 19.1, 'concreto', CO2);
  pano('frente', 9.5, 10.4, TOP + 0.05, 21.9, 14.46, 'metal', 0x5c5f60);
}
