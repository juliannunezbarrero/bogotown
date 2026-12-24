export const medidas = { ancho: 17.9, fondo: 31.6, alto: 25.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xb08a6c, B2 = 0xa67d60, BO = 0x98694d, BR = 0xa8603f;
  const OSC = 0x2a221e, SOF = 0x4a3024, MAD = 0xa8682c, MADO = 0x6b3e1b;
  const MET = 0x33302e, VID = 0x8fa3a8, CON = 0x9b9a93, LOSA = 0x8b8178;
  const V = { vidrio: VID, marco: MET };
  const L = 'ladrillo';

  // ---------- PODIUM ----------
  caja(0, 10.9, 0, 5.6, 3.2, 15, L, B);
  caja(0, 4.2, 0, 2.7, 0, 3.2, L, B);
  caja(8.2, 10.9, 0, 2.7, 0, 3.2, L, B);
  caja(0, 10.9, 2.7, 3.4, 0, 3.2, L, B);
  caja(0, 0.45, 3.4, 4.5, 0.1, 3.2, L, B);
  caja(8, 10.9, 3.4, 4.5, 0, 3.2, L, B);
  caja(0, 10.9, 4.5, 5.6, 0, 3.2, L, B);
  // slanted end of the long horizontal opening
  cuad([7.3, 3.4, 0.02], [8, 3.4, 0.02], [8, 4.5, 0.02], [7.95, 4.5, 0.02], L, B);
  cuad([7.3, 3.4, 0.02], [7.95, 4.5, 0.02], [7.95, 4.5, 3.2], [7.3, 3.4, 3.2], L, B2);
  pano('frente', 0.45, 7.9, 3.4, 4.5, 3.17, 'liso', OSC);
  // soldier courses
  caja(0, 8, 3.28, 3.42, -0.05, 0.3, L, BO);
  caja(0, 10.95, 5.52, 5.68, -0.05, 0.3, L, BO);
  caja(10.7, 10.95, 5.52, 5.68, 0.3, 8.6, L, BO);
  // garage entrance on the street
  pano('frente', 4.2, 8.2, 0, 2.7, 3.17, 'liso', OSC);
  caja(6.9, 8.2, 0, 1.3, 2.6, 3.2, L, B2);
  caja(4.5, 6.6, 0, 2.4, 3.05, 3.2, 'metal', 0x3b322d);
  aviso('frente', 4.5, 7.9, 2.82, 3.2, -0.03, 'PARQUE DEL CHICO', { fondo: B, tinta: 0x3a2c24 });
  caja(9, 9.8, 4.1, 4.6, -0.04, 0.05, 'concreto', 0xc4ab92);
  // service hatches
  caja(0.4, 1.4, 0.2, 1.3, -0.04, 0.05, 'metal', 0x4a4038);
  caja(1.6, 2.1, 0.3, 1.25, -0.04, 0.05, 'metal', 0x3a332d);
  // small lamps
  caja(3, 3.2, 4.9, 5.1, -0.2, 0.05, 'metal', MET);
  caja(10.85, 11.1, 4.6, 4.8, 5, 5.2, 'metal', MET);
  baranda('frente', 0.1, 2.7, 5.6, 0.4, { alto: 1, vidrio: 0x9fb0b0 });
  baranda('izq', 0.4, 14.5, 5.6, 0.1, { alto: 1, vidrio: 0x9fb0b0 });
  baranda('frente', 8.4, 10.8, 5.6, 0.6, { alto: 0.7, color: MET, cada: 0.3 });

  // ---------- RAMP ----------
  inclinado(10.9, 16.7, 0.02, 0, 1.4, 10, 'concreto', CON);
  const ry = z => 0.035 + 0.138 * z;
  for (let i = 0; i < 24; i++) {
    const z = 0.5 + i * 0.36;
    cuad([11.1, ry(z), z], [13.8, ry(z + 0.7), z + 0.7], [13.8, ry(z + 0.75), z + 0.75], [11.1, ry(z + 0.05), z + 0.05], 'concreto', 0x706f69);
    cuad([13.8, ry(z + 0.7), z + 0.7], [16.5, ry(z), z], [16.5, ry(z + 0.05), z + 0.05], [13.8, ry(z + 0.75), z + 0.75], 'concreto', 0x706f69);
  }
  // stepped wall to the right of the ramp
  for (let i = 0; i < 7; i++) {
    const z = 0.2 + i * 1.2, h = 1.05 + i * 0.24;
    caja(16.6, 17.05, 0, h, z, z + 1.2, L, BR);
    caja(16.54, 17.11, h, h + 0.12, z, z + 1.2, L, BO);
  }
  for (let i = 0; i < 6; i++) {
    const z = 0.8 + i * 1.2, h = 0.85 + i * 0.24;
    caja(17.04, 17.14, h, h + 0.06, z, z + 1.25, 'metal', MET);
  }

  // ---------- VEHICLE PORTAL ----------
  caja(10.9, 17.1, 0, 7.5, 11, 13.6, L, B);
  caja(16.45, 17.1, 0, 7.5, 8.6, 11, L, B);
  caja(10.9, 16.45, 6.1, 7.5, 8.6, 9.1, L, B);
  caja(10.9, 16.45, 7.2, 7.5, 9.1, 11, L, B);
  pano('frente', 10.9, 16.45, 6.9, 7.2, 10.97, 'liso', SOF);
  caja(10.9, 16.45, 7.08, 7.2, 9.1, 11, 'liso', MADO);
  caja(10.9, 17.14, 7.42, 7.58, 8.55, 8.9, L, BO);
  caja(10, 10.9, 5.6, 7.5, 8.6, 15, L, B);
  // side wall and band under the upper windows
  caja(10.9, 11.9, 0, 4.7, 9.6, 11, L, B2);
  // timber gate, with diagonal boards
  caja(12.1, 16.3, 1.6, 3.7, 10.9, 11, 'liso', MAD);
  for (let h = 0; h < 2; h++) {
    const a = 12.1 + h * 2.1;
    for (let i = 0; i < 9; i++) {
      const x = a + i * 0.23;
      const w = Math.min(2.1, a + 2.1 - x);
      const x1 = x + w, y0 = 3.65, y1 = y0 - w * 0.95;
      cuad([x, y0, 10.88], [x + 0.04, y0, 10.88], [x1, y1 + 0.04, 10.88], [x1, y1, 10.88], 'liso', MADO);
      if (i > 0) {
        const d = 2.1 - i * 0.23;
        cuad([a, 1.65 + d * 0.95, 10.88], [a, 1.69 + d * 0.95, 10.88], [a + d, 1.69, 10.88], [a + d, 1.65, 10.88], 'liso', MADO);
      }
    }
  }
  caja(14.16, 14.24, 1.6, 3.7, 10.85, 10.95, 'metal', MET);
  ventana('frente', 12.1, 14, 4.8, 6.1, 11, { vidrio: 0x4d5a5e, marco: MET, nx: 2 });
  ventana('frente', 14.6, 16.3, 4.8, 6.1, 11, { vidrio: 0x4d5a5e, marco: MET, nx: 2 });

  // ---------- TOWER ----------
  const F = 2.8, Y0 = 5.9, TOP = Y0 + 5 * F; // 19.9
  caja(3, 10, 5.6, TOP, 5.2, 7.2, L, B);
  caja(3, 12, 5.6, 25.5, 7.2, 15, L, B);
  // corner column and pier between the two stacks of bays
  caja(3, 4.2, 5.6, 21.6, 3.9, 5.6, L, B);
  caja(7.6, 8.3, 5.6, 21, 4.3, 5.4, L, B);
  // toothed brickwork on the column edges
  for (let i = 0; i < 42; i++) {
    const y = 8.9 + i * 0.3;
    caja(2.9, 3.12, y, y + 0.14, 3.8, 4.05, L, BO);
    caja(2.92, 3.05, y, y + 0.14, 5.3, 5.5, L, BO);
  }
  // flared corbel at the foot of the column
  for (let i = 0; i < 15; i++) {
    const y = 5.62 + i * 0.22, e = 0.55 - i * 0.03;
    caja(3 - e, 4.1, y, y + 0.12, 3.9 - e * 0.8, 4.6, L, i % 2 ? B2 : BO);
  }
  // toothed edge on the high slab
  for (let i = 0; i < 56; i++) {
    const y = 8 + i * 0.3;
    caja(11.85, 12.08, y, y + 0.14, 7.12, 7.35, L, BO);
  }

  // Front bay: brick parapet, sloping timber soffit, corner glazing
  const bahia = (x0, x1, zf, zb, y, k, balcon) => {
    const nucleo = Math.min(x1 - 0.35, 10.25);
    if (k === 0) {
      caja(x0, x1 - 0.3, 5.6, y + 1.1, zf + 0.45, zb, L, B);
    } else {
      caja(x0, x1, y, y + 1.1, zf, zb, L, B);
      caja(x0, x1 + 0.03, y + 1.02, y + 1.13, zf - 0.03, zf + 0.25, L, BO);
      cuad([x0, y - 0.01, zf + 0.05], [x1, y - 0.01, zf + 0.05], [x1 - 0.3, y - 0.35, zf + 0.9], [x0, y - 0.35, zf + 0.9], 'liso', SOF);
    }
    const zv = balcon ? zf + 1.25 : zf + 0.5;
    if (zv < zb) caja(x0, nucleo, y + 1.1, y + F, zv, zb, 'liso', SOF);
    const p = Math.min(zv, zb);
    ventana('frente', x0 + 0.1, nucleo - 0.05, y + 1.12, y + F - 0.12, p, { vidrio: balcon ? 0x5d6b70 : VID, marco: MET, nx: 2 });
    if (zb - p > 0.6) ventana('der', p + 0.05, zb - 0.05, y + 1.12, y + F - 0.12, nucleo, V);
  };
  for (let k = 0; k < 5; k++) {
    const y = Y0 + k * F;
    bahia(4.2, 7.6, 3.4, 5.2, y, k, k === 4);
    bahia(8.3, 10.7, 4.2, 7.2, y, k, k === 0 || k >= 2);
    if (k >= 2) baranda('frente', 8.4, 10.6, y + 1.1, 4.35, { alto: 0.25, color: MET, cada: 0.6 });
    // left stack of bays
    const zc = 5.6, zd = 10;
    if (k === 0) {
      caja(2.5, 3, 5.6, y + 1.1, zc, zd, L, B);
    } else {
      caja(2, 3, y, y + 1.1, zc, zd, L, B);
      caja(1.97, 2.2, y + 1.02, y + 1.13, zc - 0.03, zd, L, BO);
      cuad([2.05, y - 0.01, zc], [2.05, y - 0.01, zd], [2.7, y - 0.3, zd], [2.7, y - 0.3, zc], 'liso', SOF);
    }
    caja(2.5, 3, y + 1.1, y + F, zc, zd, 'liso', SOF);
    ventana('izq', zc + 0.1, zd - 0.1, y + 1.12, y + F - 0.12, 2.5, { vidrio: VID, marco: MET, nx: 3 });
    // smaller windows further back on the left side
    caja(2.6, 3, y + 0.1, y + 1.1, 11.6, 14.2, L, B);
    ventana('izq', 11.8, 14, y + 1.15, y + 2.6, 3, { vidrio: VID, marco: MET, nx: 2 });
  }

  // top terrace of the bays
  caja(4.2, 7.6, TOP, TOP + 1, 3.4, 3.7, L, B);
  caja(7.3, 7.6, TOP, TOP + 1, 3.7, 4.4, L, B);
  caja(4.2, 7.6, TOP - 0.2, TOP, 3.4, 5.4, L, B);
  caja(8.3, 10.7, TOP - 0.2, TOP, 4.2, 7.2, L, B);
  caja(8.3, 10.7, TOP, TOP + 1, 4.2, 4.5, L, B);
  caja(10.4, 10.7, TOP, TOP + 1, 4.5, 7.2, L, B);
  caja(2, 3, TOP - 0.2, TOP + 0.8, 5.6, 10, L, B);
  techo(3, 10.4, 4.5, 7.2, TOP + 0.02, 'concreto', LOSA);
  baranda('frente', 4.2, 7.6, TOP + 1, 3.5, { alto: 0.6, vidrio: 0xb4c4c6 });
  baranda('frente', 8.3, 10.7, TOP + 1, 4.3, { alto: 0.6, vidrio: 0xb4c4c6 });
  baranda('der', 4.3, 7.2, TOP + 1, 10.6, { alto: 0.6, vidrio: 0xb4c4c6 });
  baranda('izq', 5.7, 10, TOP + 0.8, 2.1, { alto: 0.5, vidrio: 0xb4c4c6 });
  // glazed pergola over the terrace
  for (const x of [4.3, 5.9, 7.5]) {
    caja(x, x + 0.08, TOP, 22.4, 3.75, 3.83, 'metal', MET);
    caja(x, x + 0.08, 22.32, 22.42, 3.75, 7.2, 'metal', MET);
  }
  caja(4.3, 7.58, 22.32, 22.42, 3.75, 3.85, 'metal', MET);
  caja(4.3, 7.58, 22.32, 22.42, 5.4, 5.5, 'metal', MET);
  techo(4.3, 7.58, 3.8, 7.2, 22.44, 'vidrio', 0x9fb0b4);
  // penthouse on the high slab
  ventana('frente', 3.4, 7.4, TOP + 0.1, 22.2, 7.2, { vidrio: VID, marco: MET, nx: 4 });
  ventana('frente', 8, 10.2, TOP + 0.1, 22, 7.2, { vidrio: VID, marco: MET, nx: 2 });
  caja(8, 11, 22.5, 23.2, 6.7, 7.2, L, B);
  ventana('frente', 8.2, 10.9, 23.25, 24.8, 7.2, { vidrio: VID, marco: MET, nx: 3 });
  ventana('izq', 8, 13.5, 23, 24.6, 3, { vidrio: VID, marco: MET, nx: 4 });
  // slab roof
  techo(3, 12, 7.2, 15, 25.52, 'concreto', LOSA);
  caja(3, 12, 25.5, 25.9, 7.2, 7.45, L, BO);
  caja(3, 12, 25.5, 25.9, 14.75, 15, L, BO);
  caja(3, 3.25, 25.5, 25.9, 7.45, 14.75, L, BO);
  caja(11.75, 12, 25.5, 25.9, 7.45, 14.75, L, BO);

  // ---------- REAR RIGHT VOLUME ----------
  const RT = 22.2;
  caja(3.5, 12, 0, RT, 15, 26, L, B);
  caja(12, 15.6, 0, RT, 13.6, 26, L, B);
  // continuous vertical glass strip in the joint
  ventana('frente', 12.02, 12.65, 7.6, 21.8, 13.6, { vidrio: 0x5e7484, marco: MET, ny: 14 });
  for (let k = 0; k < 5; k++) {
    const y = 7.5 + k * F, alto = k === 4 ? 2.45 : 1.6;
    caja(12.75, 15.6, y, y + 0.95, 13.1, 13.6, L, B);
    cuad([15.6, y, 13.1], [15.95, y, 13.6], [15.95, y + 0.95, 13.6], [15.6, y + 0.95, 13.1], L, B2);
    cuad([15.6, y + 0.95, 13.1], [15.95, y + 0.95, 13.6], [15.6, y + 0.95, 13.6], [15.6, y + 0.95, 13.1], L, BO);
    cuad([15.6, y, 13.1], [15.95, y, 13.6], [15.6, y, 13.6], [15.6, y, 13.1], 'liso', SOF);
    cuad([15.95, y, 13.6], [15.6, y, 14.1], [15.6, y + 0.95, 14.1], [15.95, y + 0.95, 13.6], L, B2);
    ventana('frente', 12.8, 15.5, y + 1, y + 1 + alto, 13.6, { vidrio: k === 4 ? 0xb5c3c6 : VID, marco: MET, nx: k === 4 ? 1 : 2 });
    ventana('der', 13.75, 14.8, y + 1, y + 1 + alto, 15.6, V);
    for (let i = 0; i < 3; i++) {
      const z = 17 + i * 3;
      ventana('der', z, z + 1.3, y + 1, y + 2.4, 15.6, V);
    }
    for (let i = 0; i < 2; i++) {
      const z = 17 + i * 4.2;
      ventana('izq', z, z + 2.2, y + 1, y + 2.4, 3.5, { vidrio: VID, marco: MET, nx: 2 });
    }
  }
  caja(12.7, 15.6, 21.55, RT, 13.1, 13.6, L, B);
  // rear facade
  rejilla(4, 15.2, 7.5, 21.5, 4, 5, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.95, y1 - 0.2, 26, { vidrio: VID, marco: MET, nx: 2 });
    caja(a0 - 0.05, a1 + 0.05, y0 + 0.75, y0 + 0.92, 25.95, 26.12, L, BO);
  }, { margenX: 0.4, margenY: 0 });
  // rear roof
  techo(3.5, 15.6, 15, 26, RT + 0.02, 'concreto', LOSA);
  caja(12, 15.6, RT, RT + 0.4, 13.6, 13.85, L, BO);
  caja(15.35, 15.6, RT, RT + 0.4, 13.85, 26, L, BO);
  caja(3.5, 15.35, RT, RT + 0.4, 25.75, 26, L, BO);
  caja(3.5, 3.75, RT, RT + 0.4, 15, 25.75, L, BO);
  caja(6.5, 10, RT, RT + 2.2, 17, 20.5, L, B2);
  techo(6.5, 10, 17, 20.5, RT + 2.22, 'concreto', LOSA);

  // ---------- LOW SIDE VOLUME, GLAZED CANOPY AND REAR BASE ----------
  caja(15.6, 17.1, 0, 7.5, 13.6, 18.5, L, B2);
  ventana('der', 14.2, 15.6, 5, 6.4, 17.1, V);
  ventana('der', 16.4, 17.8, 5, 6.4, 17.1, V);
  caja(16.98, 17.06, 7.5, 9.3, 11.2, 11.28, 'metal', MET);
  caja(16.98, 17.06, 7.5, 9.3, 17.9, 17.98, 'metal', MET);
  caja(16.98, 17.06, 9.22, 9.32, 11.2, 17.98, 'metal', MET);
  for (let i = 0; i < 4; i++) {
    const z = 13.9 + i * 1.33;
    caja(15.6, 17.06, 9.22, 9.32, z, z + 0.08, 'metal', MET);
  }
  techo(15.6, 17.06, 13.6, 17.98, 9.34, 'vidrio', 0x77868a);
  baranda('der', 9, 18.4, 7.5, 17, { alto: 0.9, color: MET, cada: 0.4 });
  caja(4, 14.5, 0, 3.2, 26, 30, L, B2);
  techo(4, 14.5, 26, 30, 3.22, 'concreto', LOSA);
  ventana('fondo', 5, 8.5, 0.9, 2.5, 30, { vidrio: VID, marco: MET, nx: 3 });
  ventana('fondo', 10, 13.5, 0.9, 2.5, 30, { vidrio: VID, marco: MET, nx: 3 });
}
