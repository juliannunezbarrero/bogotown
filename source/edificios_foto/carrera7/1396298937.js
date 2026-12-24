export const medidas = { ancho: 18, fondo: 30, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0694a, BR2 = 0xa86245, BRD = 0x7d4633, CON = 0xb3aca0, MARCO = 0x22262a;
  const GL = 0xa3adb0, GLD = 0x2a3238, REJA = 0xd6d8d4, GRIS = 0x8b9196, ROOF = 0x86807a;
  const PISO = 2.78, S0 = 2.35, HV = 1.32, TOP = 15.9;
  const X0 = 4.2, X1 = 13.6;      // main body
  const B0 = 5.2, B1 = 11.75;     // front bay
  const ZB = 1.02;                // recessed front wall
  const ZG = 0.45;                // ground floor plane, under the overhang
  const sill = i => S0 + PISO * i;

  // ---------- MASSING ----------
  caja(X0, X1, 0, TOP, ZB, 13.85, 'ladrillo', BR);
  caja(B0, B1, 3.85, TOP, 0, ZB, 'ladrillo', BR);
  caja(B0, B1, 0, 3.85, ZG, ZB, 'ladrillo', BR);
  cuad([B0, 3.84, 0], [B1, 3.84, 0], [B1, 3.84, ZG], [B0, 3.84, ZG], 'concreto', CON);
  // right side bay
  const SZ0 = 4.4, SZ1 = 9.2, SX = 14.2;
  caja(X1, SX, 0, 15.4, SZ0, SZ1, 'ladrillo', BR2);
  // connector and rear block
  caja(X0, 11.6, 0, 15.5, 13.85, 18.05, 'ladrillo', BR2);
  caja(2.6, 16, 0, 15.5, 18.05, 29, 'ladrillo', BR2);
  caja(16, 17.8, 0, 14.9, 20.2, 29, 'ladrillo', BR);
  caja(0.1, 2.6, 0, 3, 18.05, 28.9, 'ladrillo', BR);

  // ---------- ROOFS AND PARAPET COPINGS ----------
  techo(X0 + 0.2, X1 - 0.2, ZB + 0.2, 13.7, TOP + 0.02, 'concreto', ROOF);
  techo(X0 + 0.2, 11.4, 14.1, 18, 15.52, 'concreto', ROOF);
  techo(2.8, 15.8, 18.3, 28.8, 15.52, 'concreto', ROOF);
  techo(16.1, 17.6, 20.4, 28.8, 14.92, 'concreto', ROOF);
  techo(0.3, 2.5, 18.3, 28.7, 3.02, 'concreto', ROOF);
  caja(B0, B1, TOP, TOP + 0.12, 0, 0.2, 'ladrillo', BRD);
  caja(B0, B0 + 0.2, TOP, TOP + 0.12, 0.2, ZB, 'ladrillo', BRD);
  caja(B1 - 0.2, B1, TOP, TOP + 0.12, 0.2, ZB, 'ladrillo', BRD);
  caja(X0, B0 + 0.2, TOP, TOP + 0.12, ZB, ZB + 0.2, 'ladrillo', BRD);
  caja(B1 - 0.2, X1, TOP, TOP + 0.12, ZB, ZB + 0.2, 'ladrillo', BRD);
  caja(X0, X0 + 0.2, TOP, TOP + 0.12, ZB + 0.2, 13.85, 'ladrillo', BRD);
  caja(X1 - 0.2, X1, TOP, TOP + 0.12, ZB + 0.2, 13.85, 'ladrillo', BRD);
  caja(X0, X1, TOP, TOP + 0.12, 13.65, 13.85, 'ladrillo', BRD);
  caja(X1, SX, 15.4, 15.5, SZ0, SZ1, 'ladrillo', BRD);

  // stair head on the roof
  caja(7.2, 10.4, TOP, 17.4, 9.6, 13.2, 'ladrillo', BR2);
  techo(7.2, 10.4, 9.6, 13.2, 17.42, 'concreto', ROOF);

  // roof railings
  baranda('frente', B0 + 0.1, B1 - 0.1, TOP + 0.12, 0.1, {alto: 0.6, color: 0x33363a, cada: 0.9});
  baranda('der', SZ0 + 0.1, SZ1 - 0.1, 15.5, SX - 0.1, {alto: 0.75, color: 0x2b2e31, cada: 0.5});
  baranda('izq', ZB + 0.2, 8, TOP + 0.12, X0 + 0.1, {alto: 0.6, color: 0x33363a, cada: 0.9});

  // light metal pergola frame
  const PX = [5.0, 6.6, 8.2, 9.8, 11.4];
  for (const x of PX) {
    caja(x, x + 0.06, TOP, 17.3, 1.4, 1.46, 'metal', 0x4a4643);
    caja(x, x + 0.06, TOP, 17.3, 4.0, 4.06, 'metal', 0x4a4643);
    caja(x, x + 0.06, 17.3, 17.36, 1.4, 4.06, 'metal', 0x4a4643);
  }
  for (const z of [1.4, 2.27, 3.13, 4.0])
    caja(5.0, 11.46, 17.36, 17.42, z, z + 0.06, 'metal', 0x4a4643);

  // ---------- FRONT RIBBON WINDOWS: small / large / small / large / small ----------
  const pes = [1, 2.4, 1, 2.45, 1.05];
  const suma = pes.reduce((a, b) => a + b, 0);
  function tira(a0, a1, y0, y1, p, vid) {
    let a = a0;
    for (const w of pes) {
      const b = a + (a1 - a0) * w / suma;
      ventana('frente', a, b, y0, y1, p, {vidrio: vid, marco: MARCO, grosor: 0.075, saliente: 0.06});
      a = b;
    }
  }
  // white security lattice of the two lower floors
  function celosia(a0, a1, y0, y1, p) {
    const n = 32, d = (a1 - a0) / n, h = y1 - y0;
    for (let k = 0; k < n; k++) {
      const x = a0 + k * d;
      if (k > 0) pano('frente', x - 0.009, x + 0.009, y0, y1, p, 'liso', REJA);
      const off = k % 2 ? 0.18 : 0.38;
      for (let m = 0; m < 2; m++) {
        const y = y0 + h * (off + m * 0.42);
        pano('frente', x, x + d, y, y + 0.018, p, 'liso', REJA);
      }
    }
  }
  for (let i = 0; i < 5; i++) {
    const y0 = sill(i), y1 = y0 + HV, p = i === 0 ? ZG : 0;
    const vid = i < 2 ? 0x8d989b : (i === 2 ? 0x9da7a9 : 0xb4bec2);
    tira(B0 + 0.02, B1 - 0.02, y0, y1, p, vid);
    if (i < 2) celosia(B0 + 0.1, B1 - 0.1, y0 + 0.08, y1 - 0.08, p - 0.035);
    // glazed corner returns
    ventana('der', p + 0.02, ZB - 0.04, y0, y1, B1, {vidrio: vid, marco: MARCO});
    ventana('izq', p + 0.02, ZB - 0.04, y0, y1, B0, {vidrio: vid, marco: MARCO});
    // projecting sill and lintel courses
    caja(B0 - 0.07, B1 + 0.07, y0 - 0.1, y0, p - 0.09, ZB, i === 0 ? 'concreto' : 'ladrillo', i === 0 ? CON : BRD);
    if (i > 0) caja(B0 - 0.03, B1 + 0.03, y1, y1 + 0.06, p - 0.05, ZB, 'metal', 0x3a3633);
  }
  caja(B0 - 0.04, B1 + 0.04, 3.82, 3.92, -0.05, ZB, 'concreto', 0x8c7a6c);

  // ---------- COAT OF ARMS, PLAQUE, LAMPS ----------
  const ex = 8.4, ey = 7.28;
  caja(ex - 0.29, ex + 0.29, ey - 0.2, ey + 0.38, -0.06, 0, 'liso', 0x1f4fa3);
  cuad([ex - 0.29, ey - 0.2, -0.06], [ex + 0.29, ey - 0.2, -0.06], [ex + 0.05, ey - 0.36, -0.06], [ex - 0.05, ey - 0.36, -0.06], 'liso', 0x1f4fa3);
  cuad([ex - 0.24, ey + 0.26, -0.075], [ex - 0.07, ey + 0.1, -0.075], [ex - 0.07, ey - 0.14, -0.075], [ex - 0.2, ey - 0.1, -0.075], 'liso', 0xe0b52c);
  cuad([ex + 0.24, ey + 0.26, -0.075], [ex + 0.07, ey + 0.1, -0.075], [ex + 0.07, ey - 0.14, -0.075], [ex + 0.2, ey - 0.1, -0.075], 'liso', 0xe0b52c);
  pano('frente', ex - 0.08, ex + 0.08, ey - 0.25, ey + 0.3, -0.08, 'liso', 0xe0b52c);
  pano('frente', ex - 0.07, ex + 0.07, ey - 0.1, ey + 0.1, -0.09, 'liso', 0xb3282d);
  caja(8.6, 9.55, 4.2, 4.72, -0.04, 0, 'liso', 0x8f5a44);
  pano('frente', 8.65, 9.5, 4.25, 4.67, -0.05, 'liso', 0xa06a50);
  for (const x of [5.7, 9.1]) caja(x, x + 0.32, 4.8, 4.86, -0.28, 0, 'metal', 0x2a2422);
  caja(4.5, 4.8, 4.8, 4.86, 0.76, ZB, 'metal', 0x2a2422);
  for (const x of [6.5, 10.4]) caja(x, x + 0.28, 15.5, 15.62, -0.2, 0, 'metal', 0x3a302b);
  caja(12.5, 12.8, 15.4, 15.52, 0.82, ZB, 'metal', 0x3a302b);

  // ---------- GATEHOUSE AT THE LEFT, HOUSE NUMBER ----------
  caja(X0, B0, 0, 2.75, 0.08, ZB, 'ladrillo', BR);
  caja(X0 - 0.03, B0 + 0.03, 2.75, 2.87, 0.03, ZB, 'concreto', CON);
  ventana('frente', X0 + 0.1, B0 - 0.1, 1.5, 2.6, 0.08, {vidrio: 0x11161b, marco: 0x15181b, grosor: 0.06});
  caja(X0 + 0.32, B0 - 0.32, 1.38, 1.46, -0.02, 0.08, 'metal', 0x1c1f22);
  aviso('frente', 4.55, 5.1, 2.98, 3.28, ZB - 0.02, '92 - 58', {fondo: 0x15171a, tinta: 0xf2f2f2});
  // entrance on the left passage
  caja(X0 - 0.02, X0 + 0.1, 0, 2.5, 2.5, 4.1, 'metal', 0x2b2e31);
  ventana('izq', 2.6, 4.0, 0.1, 2.4, X0 - 0.02, {vidrio: GLD, marco: MARCO, nx: 2, saliente: 0.04});

  // ---------- GARAGE GATES ----------
  const G0 = 7.35, G1 = 10.15;
  caja(G0 - 0.12, G1 + 0.12, 1.98, 2.12, ZG - 0.1, ZG, 'concreto', CON);
  for (let k = 0; k < 2; k++) {
    const a = G0 + k * (G1 - G0) / 2, b = a + (G1 - G0) / 2;
    pano('frente', a, b, 0, 1.98, ZG - 0.02, 'metal', 0x51575c);
    const n = 13, d = (b - a - 0.12) / n;
    for (let s = 0; s < n; s++)
      pano('frente', a + 0.06 + s * d + 0.015, a + 0.06 + (s + 1) * d - 0.025, 0.05, 1.93, ZG - 0.045, 'metal', 0xa9afb3);
    for (const y of [0.05, 0.95, 1.87])
      caja(a, b, y, y + 0.07, ZG - 0.07, ZG, 'metal', GRIS);
    caja(a, a + 0.07, 0, 1.98, ZG - 0.08, ZG, 'metal', GRIS);
    caja(b - 0.07, b, 0, 1.98, ZG - 0.08, ZG, 'metal', GRIS);
  }

  // ---------- BRICK PLANTERS WITH HEDGES ----------
  function jardinera(a0, a1, h) {
    caja(a0, a1, 0, h, -1.35, ZG, 'ladrillo', BR);
    caja(a0 - 0.02, a1 + 0.02, h, h + 0.07, -1.38, ZG, 'ladrillo', BRD);
    const n = Math.max(3, Math.round((a1 - a0) / 0.45)), d = (a1 - a0 - 0.2) / n;
    for (let k = 0; k < n; k++) {
      const x = a0 + 0.1 + k * d;
      caja(x, x + d, h + 0.05, h + 0.34 + 0.07 * (k % 3), -1.22 + 0.05 * (k % 2), 0.2, 'liso', k % 2 ? 0x55803a : 0x648f42);
    }
  }
  jardinera(5.2, 7.2, 1.15);
  jardinera(10.3, 11.8, 1.15);

  // ---------- FLAGS ----------
  function mastil(x, z) {
    caja(x - 0.03, x + 0.03, 1.1, 6.6, z - 0.03, z + 0.03, 'metal', 0xdcdcda);
  }
  mastil(10.55, -0.95);
  mastil(11.55, -0.95);
  cuad([10.55, 6.5, -0.95], [10.55, 5.0, -0.95], [10.83, 4.6, -1.05], [10.76, 5.7, -1.05], 'liso', 0x2b4595);
  cuad([10.55, 5.0, -0.95], [10.55, 4.4, -0.95], [10.88, 4.1, -1.05], [10.83, 4.6, -1.05], 'liso', 0xe2bd3a);
  cuad([10.55, 4.4, -0.95], [10.55, 3.3, -0.95], [10.92, 3.1, -1.05], [10.88, 4.1, -1.05], 'liso', 0xb7323a);
  cuad([11.55, 6.5, -0.95], [11.55, 3.5, -0.95], [11.93, 3.2, -1.05], [11.78, 5.6, -1.05], 'liso', 0x2c2f7c);
  for (let k = 0; k < 5; k++) {
    const y = 4.1 + k * 0.28, x = 11.65 + 0.05 * (k % 2);
    pano('frente', x, x + 0.06, y, y + 0.06, -1.07, 'liso', 0xe8c83c);
  }

  // ---------- RIGHT SIDE: PROJECTING WINDOW BAY ----------
  for (let i = 0; i < 5; i++) {
    const y0 = sill(i) - 0.05, y1 = y0 + 1.35;
    ventana('frente', X1 + 0.03, SX - 0.02, y0, y1, SZ0, {vidrio: 0x5f7974, marco: MARCO, saliente: 0.05});
    const zs = [SZ0 + 0.02, SZ0 + 0.95, SZ0 + 2.75, SZ0 + 3.8];
    for (let k = 0; k < 3; k++)
      ventana('der', zs[k], zs[k + 1], y0, y1, SX, {vidrio: GL, marco: MARCO, saliente: 0.05});
    caja(X1, SX + 0.06, y0 - 0.09, y0, SZ0 - 0.06, SZ0 + 3.9, 'ladrillo', BRD);
    // small service window further back
    ventana('der', 11, 11.9, y0 + 0.3, y1, X1, {vidrio: GLD, marco: MARCO});
  }

  // ---------- LEFT SIDE: MOSTLY BLANK BRICK, SMALL DARK WINDOWS ----------
  caja(X0 - 0.08, X0, 0, TOP, 6.4, 7.2, 'ladrillo', BR2);
  for (let i = 0; i < 5; i++) {
    const y0 = sill(i) + 0.2;
    ventana('izq', 9.4, 10.3, y0, y0 + 0.95, X0, {vidrio: GLD, marco: MARCO});
    ventana('izq', 15.2, 16.4, y0, y0 + 0.95, X0, {vidrio: GLD, marco: MARCO, nx: 2});
    ventana('frente', 2.95, 3.85, y0, y0 + 0.95, 18.05, {vidrio: GLD, marco: MARCO});
  }
  // rain pipe
  caja(X0 - 0.09, X0, 0, TOP, 4.9, 4.99, 'metal', 0x5b4036);

  // ---------- LIGHT WELL AND REAR BLOCK ----------
  for (let i = 0; i < 5; i++) {
    const y0 = sill(i) - 0.15, y1 = y0 + 1.25;
    ventana('der', 15, 17, y0, y1, 11.6, {vidrio: 0x5d6a70, marco: MARCO, nx: 2});
    ventana('frente', 12.2, 13.5, y0, y1, 18.05, {vidrio: 0x5d6a70, marco: MARCO, nx: 2});
    ventana('frente', 14.5, 15.97, y0, y1, 18.05, {vidrio: GLD, marco: MARCO, nx: 2});
    ventana('der', 18.08, 18.9, y0, y1, 16, {vidrio: GLD, marco: MARCO});
    caja(14.4, 16.06, y0 - 0.08, y0, 17.98, 18.9, 'ladrillo', BRD);
    // white bars on the upper corner window
    if (i === 4) for (let k = 1; k < 8; k++)
      pano('frente', 14.5 + k * 0.183, 14.53 + k * 0.183, y0, y1, 17.97, 'liso', REJA);
    ventana('der', 21.4, 23.2, y0, y1, 17.8, {vidrio: 0x7f8f98, marco: MARCO, nx: 2});
    ventana('der', 25.2, 27, y0, y1, 17.8, {vidrio: 0x7f8f98, marco: MARCO, nx: 2});
    if (i > 0) {
      ventana('izq', 20.5, 21.9, y0, y1, 2.6, {vidrio: GLD, marco: MARCO, nx: 2});
      ventana('izq', 25, 26.4, y0, y1, 2.6, {vidrio: GLD, marco: MARCO, nx: 2});
    }
    // back facade
    for (const x of [3.4, 6.7, 10, 13.3])
      ventana('fondo', x, x + 2.1, y0, y1, 29, {vidrio: GL, marco: MARCO, nx: 2});
    caja(3.2, 15.6, y0 - 0.08, y0, 29, 29.06, 'ladrillo', BRD);
  }
  // back door
  ventana('fondo', 8.9, 9.8, 0.05, 2.1, 29, {vidrio: GLD, marco: MARCO});
}
