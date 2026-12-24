export const medidas = { ancho: 15.3, fondo: 23.7, alto: 36 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a6148, LAD2 = 0x8d5842, GRIS = 0x596069, GRIS2 = 0x4b525b, GRISB = 0x646a74;
  const MARCO = 0x1d1e21, VID = 0x3a4046, VCLARO = 0x85857f, LOSA = 0x77756f;
  const W = 15.1, B = 23.5, ZF = 1.1, ZB = 1.6;
  const TX0 = 3.6, TX1 = 11.5, TZ = 17, Y0 = 6.9, H = 2.8, HB = 1.1;
  const soffit = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', col);

  // ---------- Base: ground floor and mezzanine ----------
  caja(0, 4.1, 0, 3.1, ZB, B, 'concreto', GRIS);
  caja(6.1, W, 0, 3.1, ZB, B, 'concreto', GRIS);
  caja(4.1, 6.1, 0, 3.1, 4.4, B, 'concreto', GRIS2);
  caja(0, W, 3.1, 6.0, ZB, B, 'concreto', GRIS);
  soffit(4.1, 6.1, ZB, 4.4, 3.09, GRIS2);

  // ---------- Low brick block (three floors) ----------
  caja(0, W, 6.0, 15.9, ZF, B, 'ladrillo', LAD);
  soffit(0, W, ZF, ZB, 5.99, GRIS2);
  techo(0.2, W - 0.2, ZF + 0.2, B - 0.2, 15.93, 'concreto', LOSA);
  caja(0, TX0 + 0.1, 15.9, 16.4, ZF, ZF + 0.2, 'ladrillo', LAD);
  caja(TX1 - 0.1, W, 15.9, 16.4, ZF, ZF + 0.2, 'ladrillo', LAD);
  caja(0, 0.2, 15.9, 16.4, ZF + 0.2, B, 'ladrillo', LAD);
  caja(W - 0.2, W, 15.9, 16.4, ZF + 0.2, B, 'ladrillo', LAD);
  caja(0.2, W - 0.2, 15.9, 16.4, B - 0.2, B, 'ladrillo', LAD);

  // ---------- Brick tower ----------
  caja(3.7, 11.4, 15.8, 32.8, 1.2, TZ, 'ladrillo', LAD);
  techo(3.9, 11.2, 1.4, TZ - 0.2, 32.84, 'concreto', LOSA);
  caja(3.7, 3.9, 32.8, 33.2, 1.2, TZ, 'ladrillo', LAD);
  caja(11.2, 11.4, 32.8, 33.2, 1.2, TZ, 'ladrillo', LAD);
  caja(3.9, 11.2, 32.8, 33.2, TZ - 0.2, TZ, 'ladrillo', LAD);
  // Stair and lift core, rising above the roof
  caja(6.4, 11.58, 15.9, 35.4, 7.4, 12.2, 'ladrillo', LAD2);
  techo(6.5, 11.48, 7.5, 12.1, 35.43, 'concreto', LOSA);

  // ---------- Projecting glazed front with grey bands ----------
  caja(3.75, 11.35, Y0 + 0.5, 32.4, 0.25, 1.25, 'liso', MARCO);
  const cortes = [0, 0.21, 0.42, 0.49, 0.565, 0.78, 1];
  for (let i = 0; i < 10; i++) {
    const y = Y0 + i * H;
    caja(TX0, TX1, y, y + HB, 0, 1.25, 'concreto', i % 2 ? GRIS : GRISB);
    soffit(TX0, TX1, 0, 1.25, y - 0.005, GRIS2);
    // Fine horizontal joint in the band
    pano('frente', TX0, TX1, y + 0.36, y + 0.39, -0.012, 'liso', 0x3d434b);
    pano('der', 0, 1.2, y + 0.36, y + 0.39, TX1 + 0.012, 'liso', 0x3d434b);
    pano('izq', 0, 1.2, y + 0.36, y + 0.39, TX0 - 0.012, 'liso', 0x3d434b);
    if (i === 9) continue;
    const g0 = y + HB, g1 = y + H;
    for (let k = 0; k < 6; k++) {
      const a = 3.75 + 7.6 * cortes[k], b = 3.75 + 7.6 * cortes[k + 1];
      let v = VID;
      if (i === 3 && k !== 1) v = VCLARO;
      if (i === 5 && k === 4) v = 0xa9b4bb;
      if (i >= 6 && (k + i) % 3 !== 0) v = VCLARO;
      ventana('frente', a, b, g0, g1, 0.25, { vidrio: v, marco: MARCO, grosor: 0.05, saliente: 0.05 });
    }
    const lado = i >= 6 || i === 3 ? VCLARO : VID;
    ventana('der', 0.3, 1.08, g0, g1, 11.35, { vidrio: lado, marco: MARCO, grosor: 0.05, saliente: 0.05 });
    ventana('izq', 0.3, 1.08, g0, g1, 3.75, { vidrio: lado, marco: MARCO, grosor: 0.05, saliente: 0.05 });
  }
  // Small downlights under the first band
  for (let k = 0; k < 4; k++) {
    const x = 4.7 + k * 1.9;
    caja(x, x + 0.14, 6.76, 6.92, 0.6, 0.74, 'metal', 0x1c1c1e);
  }

  // ---------- Wing windows ----------
  for (let i = 0; i < 3; i++) {
    const y0 = Y0 + i * H + 1.15, y1 = y0 + 1.55;
    const o = { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.05 };
    ventana('frente', 0.85, 1.25, y0, y1, ZF, o);
    ventana('frente', 1.25, 3.72, y0, y1, ZF, { ...o, nx: 3 });
    ventana('frente', 11.38, 11.8, y0, y1, ZF, o);
    ventana('frente', 11.8, 14.0, y0, y1, ZF, { ...o, nx: 2 });
    ventana('frente', 14.0, 14.4, y0, y1, ZF, o);
  }

  // ---------- Vertical slits on the tower sides ----------
  for (const z of [6.95, 12.25]) {
    pano('der', z, z + 0.4, 16.4, 32.6, 11.415, 'liso', 0x55382c);
    pano('izq', z, z + 0.4, 16.4, 32.6, 3.685, 'liso', 0x55382c);
    for (let i = 0; i < 6; i++) {
      const y = 17.0 + i * H - (i === 5 ? 0.2 : 0);
      const o = { vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.04 };
      ventana('der', z + 0.03, z + 0.37, y, y + 1.2, 11.42, o);
      ventana('izq', z + 0.03, z + 0.37, y, y + 1.2, 3.68, o);
    }
  }

  // ---------- Rear ----------
  for (let i = 0; i < 6; i++) {
    const y = 16.9 + i * H;
    rejilla(4.3, 10.8, y, y + 1.4, 3, 1, (a0, a1, b0, b1) =>
      ventana('fondo', a0, a1, b0, b1, TZ, { vidrio: VID, marco: MARCO, nx: 2 }), { margenX: 0.2, margenY: 0 });
  }
  for (let i = 0; i < 4; i++) {
    const y = i === 0 ? 4.1 : Y0 + (i - 1) * H + 1.15;
    rejilla(0.8, 14.3, y, y + 1.5, 4, 1, (a0, a1, b0, b1) =>
      ventana('fondo', a0, a1, b0, b1, B, { vidrio: VID, marco: MARCO, nx: 3 }), { margenX: 0.3, margenY: 0 });
  }
  pano('fondo', 6.5, 8.6, 0, 2.4, B + 0.02, 'metal', 0x4a4d50);

  // ---------- Mezzanine window strip ----------
  const om = { vidrio: 0x30363c, marco: MARCO, grosor: 0.06, saliente: 0.05 };
  const Mz0 = 4.5, Mz1 = 5.8;
  ventana('frente', 0.35, 2.9, Mz0, Mz1, ZB, { ...om, nx: 2 });
  ventana('frente', 2.9, 3.7, Mz0, Mz1, ZB, om);
  ventana('frente', 4.12, 4.5, Mz0, Mz1, ZB, om);
  ventana('frente', 4.5, 10.4, Mz0, Mz1, ZB, { ...om, nx: 3 });
  ventana('frente', 10.4, 10.86, Mz0, Mz1, ZB, om);
  ventana('frente', 11.24, 11.7, Mz0, Mz1, ZB, om);
  ventana('frente', 11.7, 14.75, Mz0, Mz1, ZB, { ...om, nx: 3 });
  // Columns
  caja(3.72, 4.1, 0, 6.0, 1.35, ZB + 0.1, 'concreto', GRISB);
  caja(10.88, 11.22, 0, 6.0, 1.35, ZB + 0.1, 'concreto', GRISB);
  caja(14.8, W, 0, 6.0, 1.45, ZB + 0.1, 'concreto', GRIS);

  // ---------- Ground floor: garage ----------
  pano('frente', 0.02, 3.7, 0, 3.05, ZB - 0.02, 'concreto', 0x7d6850);
  for (let k = 0; k < 6; k++) {
    const x = 1.15 + k * 0.4;
    caja(x, x + 0.07, 2.5, 3.05, ZB - 0.07, ZB, 'liso', 0x4e3e2e);
  }
  pano('frente', 1.0, 3.45, 0, 2.4, ZB - 0.035, 'liso', 0x4a2917);
  for (let k = 0; k < 12; k++) {
    caja(1.05, 3.4, 0.04 + k * 0.196, 0.19 + k * 0.196, ZB - 0.08, ZB, 'liso', 0x9a5630);
  }
  pano('frente', 0.35, 0.65, 1.3, 1.6, ZB - 0.04, 'liso', 0xd6b52c);

  // ---------- Recessed entrance ----------
  ventana('frente', 4.2, 6.0, 0.05, 2.6, 4.4, { vidrio: 0x2b3238, marco: 0x55595d, nx: 3 });
  caja(4.55, 6.1, 0, 1.15, 3.0, 3.3, 'concreto', 0x8b8e92);
  caja(4.7, 6.1, 1.15, 2.05, 3.05, 3.25, 'concreto', 0x777b81);
  aviso('frente', 4.8, 6.0, 1.3, 1.9, 3.03, 'EDIFICIO', { fondo: 0x777b81, tinta: 0xe4e4e2 });

  // ---------- Electrolux shop ----------
  const os = { vidrio: 0x2c3338, marco: 0x202225, grosor: 0.07, saliente: 0.05 };
  ventana('frente', 6.3, 9.3, 0.15, 2.5, ZB, { ...os, nx: 3, ny: 2 });
  ventana('frente', 9.3, 10.8, 0.05, 2.5, ZB, { ...os, nx: 2 });
  caja(6.2, 10.8, 2.55, 3.45, 1.38, ZB + 0.05, 'liso', 0x15203a);
  soffit(6.2, 10.8, 1.38, ZB, 2.545, 0x15203a);
  aviso('frente', 7.15, 10.75, 2.6, 3.4, 1.36, 'Electrolux', { fondo: 0x15203a, tinta: 0xffffff });
  // Logo: white square with a dark geometric mark
  pano('frente', 6.3, 7.1, 2.62, 3.38, 1.36, 'liso', 0xf2f2f2);
  cuad([6.42, 3.28, 1.345], [6.98, 3.28, 1.345], [6.7, 3.0, 1.345], [6.7, 3.0, 1.345], 'liso', 0x15203a);
  cuad([6.42, 2.72, 1.345], [6.98, 2.72, 1.345], [6.7, 3.0, 1.345], [6.7, 3.0, 1.345], 'liso', 0x15203a);

  // ---------- Estacion 85 shop ----------
  ventana('frente', 11.3, 13.0, 0.15, 2.5, ZB, { ...os, nx: 2, ny: 2 });
  ventana('frente', 13.0, 14.7, 0.05, 2.5, ZB, { ...os, nx: 2 });
  caja(11.25, 14.75, 2.55, 3.4, 1.33, ZB + 0.05, 'liso', 0x20251c);
  soffit(11.25, 14.75, 1.33, ZB, 2.545, 0x20251c);
  aviso('frente', 11.7, 14.3, 2.6, 3.35, 1.31, 'Estación 85', { fondo: 0x20251c, tinta: 0xd3dc3a });
  for (let k = 0; k < 4; k++) {
    const y = 2.68 + k * 0.17;
    pano('frente', 11.3, 11.66, y, y + 0.07, 1.31, 'liso', 0xc5d035);
    pano('frente', 14.34, 14.7, y, y + 0.07, 1.31, 'liso', 0xc5d035);
  }
  pano('frente', 11.4, 12.9, 2.1, 2.4, ZB - 0.07, 'liso', 0x3f8a3c);

  // ---------- Roof equipment ----------
  const antena = (x, z) => {
    caja(x, x + 0.08, 32.8, 35.3, z, z + 0.08, 'metal', 0x8a8d90);
    caja(x - 0.08, x + 0.16, 33.9, 35.5, z - 0.1, z + 0.02, 'metal', 0xa7aaad);
  };
  antena(10.2, 1.7);
  antena(11.0, 1.7);
  antena(10.6, 2.9);
  caja(10.2, 11.08, 34.0, 34.07, 1.7, 1.77, 'metal', 0x8a8d90);
  caja(10.9, 10.95, 32.8, 35.95, 5.5, 5.55, 'metal', 0x9a9da0);
  baranda('der', 12.3, 16.7, 33.2, 11.3, { alto: 0.8, color: 0x55585b, cada: 0.9 });
  caja(5.0, 6.4, 32.8, 34.0, 13, 14.6, 'metal', 0x8f9294);
}
