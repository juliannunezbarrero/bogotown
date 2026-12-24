export const medidas = { ancho: 10.2, fondo: 30.6, alto: 15.72 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.08;
  const AZUL = 0x4f6b90, AZUL2 = 0x456082, CLARO = 0x8f9fb6, LADO = 0x9dafc6;
  const BORDE = 0x2b3d63, BLANCO = 0xdfe3e6, VID = 0x4b5661, CORT = 0x8e938f;
  const GRIS = 0x9a9a96, TERRA = 0xb0603e, ACERO = 0xa9adb0;
  const Z1 = 1.6;   // ground floor recess
  const Z2 = 2.0;   // upper floors setback
  const ZF = 12.5;  // back of the front block
  const ZT = 18;    // start of the rear block
  const ZB = 30.5;

  // ---------- Main volumes ----------
  caja(0, W, 0, 3.4, Z1, ZF, 'liso', LADO);
  caja(0, W, 3.4, 7.6, 0, 0.25, 'liso', AZUL);
  caja(0, W, 3.4, 6.6, 0.25, ZF, 'liso', LADO);
  caja(0, W, 6.6, 15.2, Z2, ZF, 'liso', LADO);
  pano('frente', 0, W, 6.6, 15.62, Z2 - 0.012, 'liso', CLARO);
  // soffit of the cantilevered second floor
  cuad([0, 3.39, 0], [W, 3.39, 0], [W, 3.39, Z1], [0, 3.39, Z1], 'liso', 0x8b857e);
  // terrace floor behind the front parapet
  techo(0.2, W - 0.2, 0.25, Z2, 6.62, 'concreto', 0x8d8a86);
  caja(0, W, 7.6, 7.67, -0.04, 0.29, 'liso', BORDE);

  // side walls of the terrace, sloping up to the set-back facade
  for (const s of [0, W - 0.2]) {
    caja(s, s + 0.2, 6.6, 7.6, 0.25, Z2, 'liso', LADO);
    for (const x of [s, s + 0.2]) {
      cuad([x, 7.6, 0.1], [x, 7.6, Z2], [x, 10.2, Z2], [x, 7.68, 0.1], 'liso', LADO);
    }
    cuad([s, 7.68, 0.1], [s + 0.2, 7.68, 0.1], [s + 0.2, 10.2, Z2], [s, 10.2, Z2], 'liso', LADO);
  }

  // roof parapet and dark blue coping
  function pretil(z0, z1, y0, y1, col) {
    caja(0, W, y0, y1, z0, z0 + 0.2, 'liso', col);
    caja(0, W, y0, y1, z1 - 0.2, z1, 'liso', col);
    caja(0, 0.2, y0, y1, z0 + 0.2, z1 - 0.2, 'liso', col);
    caja(W - 0.2, W, y0, y1, z0 + 0.2, z1 - 0.2, 'liso', col);
    caja(0, W + 0.05, y1, y1 + 0.08, z0 - 0.05, z0 + 0.22, 'liso', BORDE);
    caja(0, W + 0.05, y1, y1 + 0.08, z1 - 0.22, z1 + 0.04, 'liso', BORDE);
    caja(0, 0.22, y1, y1 + 0.08, z0 + 0.22, z1 - 0.22, 'liso', BORDE);
    caja(W - 0.22, W + 0.05, y1, y1 + 0.08, z0 + 0.22, z1 - 0.22, 'liso', BORDE);
  }
  pretil(Z2, ZF, 15.2, 15.62, LADO);
  techo(0.2, W - 0.2, Z2 + 0.2, ZF - 0.2, 15.22, 'concreto', 0x85837f);

  // ---------- Front windows: narrow / wide / wide / narrow ----------
  function vent4(a0, a1, y0, y1, p, vidrio) {
    ventana('frente', a0, a1, y0, y1, p, {vidrio, marco: BLANCO, grosor: 0.06, saliente: 0.05});
    const w = a1 - a0;
    for (const f of [0.13, 0.5, 0.87]) {
      const c = a0 + w * f;
      caja(c - 0.03, c + 0.03, y0 + 0.05, y1 - 0.05, p - 0.045, p, 'metal', BLANCO);
    }
    caja(a0 - 0.04, a1 + 0.04, y0 - 0.08, y0, p - 0.1, p, 'liso', 0xb9c0c8);
  }
  const bajos = [[0.28, 3.42], [3.66, 6.72], [6.96, 9.86]];
  const altos = [[0.28, 3.2], [3.52, 6.48], [6.8, 9.72]];
  bajos.forEach((v, i) => vent4(v[0], v[1], 4.7, 6.35, 0, i === 2 ? 0x929995 : 0x6d7a80));
  altos.forEach(v => {
    vent4(v[0], v[1], 7.45, 9.05, Z2 - 0.012, VID);
    vent4(v[0], v[1], 10.2, 11.8, Z2 - 0.012, CORT);
    vent4(v[0], v[1], 12.9, 14.45, Z2 - 0.012, VID);
  });

  // ---------- Recessed ground floor ----------
  pano('frente', 0, W, 0.7, 3.4, Z1 - 0.012, 'liso', 0x46566c);
  const DV = 0x3d4c55, DM = 0x56636f;
  ventana('frente', 1.35, 4.2, 1.15, 3.25, Z1 - 0.012, {vidrio: DV, marco: DM, nx: 2, ny: 1});
  ventana('frente', 4.5, 7.1, 1.15, 3.25, Z1 - 0.012, {vidrio: DV, marco: DM, nx: 2, ny: 1});
  caja(4.24, 4.46, 1.1, 3.39, Z1 - 0.2, Z1, 'liso', 0x3c4a5e);
  caja(7.14, 7.36, 0.75, 3.39, Z1 - 0.2, Z1, 'liso', 0x3c4a5e);

  // entrance: glazed double door with light metal grille
  ventana('frente', 7.45, 9.5, 0.75, 3.05, Z1 - 0.012, {vidrio: 0x59636a, marco: 0xa7adb2, nx: 4, ny: 1});
  for (const y of [1.2, 1.75, 2.45]) {
    caja(7.5, 9.45, y, y + 0.05, Z1 - 0.06, Z1 - 0.012, 'metal', 0xa7adb2);
  }
  caja(8.44, 8.52, 0.75, 2.5, Z1 - 0.08, Z1 - 0.012, 'metal', 0xc0c5c9);
  pano('frente', 7.17, 7.33, 2.2, 2.6, Z1 - 0.215, 'liso', 0xcfd2d2);

  // blue plinth, entrance landing and right-hand planter
  caja(0, 6.9, 0, 1.15, 0, Z1, 'liso', AZUL2);
  caja(6.9, 9.05, 0, 0.75, 0, Z1, 'concreto', GRIS);
  caja(9.05, W, 0, 1.5, -0.35, Z1, 'liso', AZUL2);
  pano('frente', 1.55, 1.95, 0.75, 1.02, -0.012, 'liso', 0xe4e6e6);

  // steps
  for (let i = 0; i < 4; i++) {
    caja(6.95, 9.05, 0, 0.15 * (i + 1), -1.2 + i * 0.3, 0, 'concreto', i % 2 ? 0x96958f : 0xa3a29c);
  }

  // access ramp
  const RX0 = 2.3, RX1 = 6.1, RZ = -1.3, RH = 0.72;
  cuad([RX0, 0.02, RZ], [RX1, RH, RZ], [RX1, RH, 0], [RX0, 0.02, 0], 'concreto', 0xb0afa9);
  cuad([RX0, 0, RZ], [RX1, 0, RZ], [RX1, RH, RZ], [RX0, 0.02, RZ], 'liso', AZUL2);
  caja(RX1, 6.95, 0, RH, RZ, 0, 'liso', AZUL2);
  techo(RX1, 6.95, RZ, 0, RH + 0.01, 'concreto', 0xb0afa9);
  cuad([RX0, 0.02, RZ - 0.012], [RX1, RH - 0.09, RZ - 0.012], [RX1, RH, RZ - 0.012], [RX0, 0.09, RZ - 0.012], 'concreto', 0xb9b8b2);

  // stainless handrail following the ramp
  const rz = RZ + 0.06;
  for (let i = 0; i <= 5; i++) {
    const x = RX0 + 0.05 + (RX1 - RX0 - 0.05) * i / 5;
    const y = RH * (x - RX0) / (RX1 - RX0);
    caja(x - 0.02, x + 0.02, Math.max(0, y - 0.03), y + 0.93, rz - 0.02, rz + 0.02, 'metal', ACERO);
  }
  caja(6.88, 6.92, RH - 0.02, RH + 0.93, rz - 0.02, rz + 0.02, 'metal', ACERO);
  for (const h of [0.35, 0.62, 0.9]) {
    const g = h > 0.8 ? 0.055 : 0.03;
    cuad([RX0, h, rz], [RX1, RH + h, rz], [RX1, RH + h + g, rz], [RX0, h + g, rz], 'metal', ACERO);
    caja(RX1, 6.92, RH + h, RH + h + g, rz - 0.015, rz + 0.015, 'metal', ACERO);
  }
  cuad([RX0, 0.95, rz - 0.025], [RX1, RH + 0.95, rz - 0.025], [RX1, RH + 0.95, rz + 0.025], [RX0, 0.95, rz + 0.025], 'metal', ACERO);
  // stair handrail on the right
  caja(8.96, 9.0, 0.1, 1.05, -1.12, -1.08, 'metal', ACERO);
  caja(8.96, 9.0, 0.7, 1.65, 0.06, 0.1, 'metal', ACERO);
  cuad([8.98, 1.0, -1.1], [8.98, 1.6, 0.08], [8.98, 1.65, 0.08], [8.98, 1.05, -1.1], 'metal', ACERO);

  // terracotta planters with sansevierias
  function matera(x0, x1, y, z0, z1) {
    caja(x0, x1, y, y + 0.27, z0, z1, 'liso', TERRA);
    const n = 11, zc = (z0 + z1) / 2;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const xb = x0 + (x1 - x0) * (0.08 + 0.84 * t);
      const lean = (t - 0.5) * 0.3 + (i % 3 - 1) * 0.05;
      const h = 0.65 + 0.13 * ((i * 5) % 4);
      const z = zc + (i % 3 - 1) * 0.09;
      const xt = Math.min(W, Math.max(0.03, xb + lean));
      cuad([xb - 0.05, y + 0.25, z], [xb + 0.05, y + 0.25, z], [xt + 0.02, y + 0.25 + h, z - 0.05], [xt - 0.02, y + 0.25 + h, z - 0.05], 'liso', i % 2 ? 0x5e7440 : 0x81904f);
    }
  }
  matera(0.1, 1.25, 1.15, 0.15, 0.6);
  matera(5.65, 6.75, 1.15, 0.15, 0.6);
  matera(9.2, 9.98, 1.5, -0.15, 0.35);

  // ---------- Right side of the front block ----------
  ventana('der', 6.3, 7.0, 4.7, 5.5, W, {vidrio: VID, marco: 0x59687c, grosor: 0.05});
  for (let i = 0; i < 4; i++) {
    const z = 4.6 + i * 2;
    ventana('der', z, z + 1.5, 1.7, 2.95, W, {vidrio: VID, marco: BLANCO, grosor: 0.05, nx: 3, ny: 1});
  }

  // ---------- Low linking volume ----------
  caja(0, W, 0, 5.6, ZF, ZT, 'liso', LADO);
  techo(0, W, ZF, ZT, 5.62, 'concreto', 0x85837f);
  caja(W - 0.2, W, 5.6, 6.3, ZF, ZT, 'liso', LADO);
  caja(W - 0.22, W + 0.04, 6.3, 6.37, ZF, ZT, 'liso', BORDE);
  caja(0, 0.2, 5.6, 6.3, ZF, ZT, 'liso', LADO);
  for (let i = 0; i < 2; i++) {
    const z = ZF + 0.5 + i * 2.6;
    ventana('der', z, z + 2, 1.5, 2.95, W, {vidrio: VID, marco: BLANCO, grosor: 0.05, nx: 3, ny: 1});
    ventana('der', z, z + 2, 3.9, 5.1, W, {vidrio: VID, marco: BLANCO, grosor: 0.05, nx: 3, ny: 1});
  }
  // rear face of the front block, over the link
  rejilla(0.5, W - 0.5, 6.6, 14.8, 3, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.6, y1 - 0.5, ZF, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  }, {margenX: 0.25, margenY: 0});

  // ---------- Rear block ----------
  caja(0, W, 0, 14, ZT, ZB, 'liso', LADO);
  pretil(ZT, ZB, 14, 14.4, LADO);
  techo(0.2, W - 0.2, ZT + 0.2, ZB - 0.2, 14.02, 'concreto', 0x85837f);
  for (let j = 0; j < 5; j++) {
    const y = 1.2 + j * 2.72;
    for (let i = 0; i < 4; i++) {
      const z = ZT + 0.7 + i * 3;
      ventana('der', z, z + 2.1, y, y + 1.45, W, {vidrio: j % 2 ? CORT : VID, marco: BLANCO, grosor: 0.05, nx: 3, ny: 1});
    }
    for (let i = 0; i < 3; i++) {
      const v = altos[i];
      ventana('fondo', v[0], v[1], y, y + 1.45, ZB, {vidrio: VID, marco: BLANCO, nx: 4, ny: 1});
      if (j >= 2) ventana('frente', v[0], v[1], y, y + 1.45, ZT, {vidrio: VID, marco: BLANCO, nx: 4, ny: 1});
    }
  }
}
