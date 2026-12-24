export const medidas = { ancho: 13.0, fondo: 23.8, alto: 12.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0714f, BR2 = 0x8f553b, BRD = 0x5e3425, BRC = 0xbd7a55;
  const ROJO = 0x97463d, MARCO = 0x30261f, BLANCO = 0xdedcd6;
  const VID = 0x59656b, CORT = 0xaeb5b2, OSC = 0x3a4448;
  const ZG = 0.7, ZB = 17, H = 11.25;

  // ---------- Ground floor volumes ----------
  caja(0, 3.9, 0, 2.95, ZG, ZB, 'ladrillo', BR);
  caja(3.9, 6.6, 0, 2.95, 3.2, ZB, 'ladrillo', BR);
  caja(6.6, 13, 0, 2.95, ZG, ZB, 'ladrillo', BR);
  // white slab edge and soffit
  caja(0, 13, 2.75, 2.95, -0.16, ZG + 0.1, 'liso', BLANCO);
  cuad([0, 2.74, -0.15], [13, 2.74, -0.15], [13, 2.74, ZG], [0, 2.74, ZG], 'liso', 0xc9c5bc);
  cuad([3.9, 2.74, ZG], [6.6, 2.74, ZG], [6.6, 2.74, 3.2], [3.9, 2.74, 3.2], 'liso', 0xb5b0a6);

  // ---------- Upper volume ----------
  caja(0, 13, 2.95, 10.9, 0, 0.2, 'ladrillo', BR);
  caja(0.06, 13, 2.95, 10.9, 0.2, ZB, 'ladrillo', BR);
  caja(0, 0.06, 0, 10.9, ZG + 0.05, ZB, 'liso', ROJO);
  techo(0.1, 12.9, 0.2, ZB - 0.1, 10.92, 'concreto', 0x8b8780);
  // projecting brick band over the slab
  caja(0, 13, 2.95, 3.3, -0.13, 0.05, 'ladrillo', BRC);
  // parapets
  caja(0, 13, 10.9, H - 0.1, 0, 0.2, 'ladrillo', BR);
  caja(0, 11.9, H - 0.1, H, -0.06, 0.24, 'ladrillo', BR2);
  caja(0, 0.2, 10.9, H, 0.2, 6, 'liso', ROJO);
  caja(0, 0.2, 10.9, H - 0.12, 6, 11, 'liso', ROJO);
  caja(0, 0.2, 10.9, H - 0.22, 11, ZB, 'liso', ROJO);
  caja(12.8, 13, 10.9, H, 0.2, ZB, 'ladrillo', BR);
  caja(0.2, 12.8, 10.9, H - 0.1, ZB - 0.2, ZB, 'ladrillo', BR);

  // ---------- Taller brick tower, right end ----------
  caja(11.95, 13, 2.95, 12.35, -0.05, 6.5, 'ladrillo', BR);
  caja(11.89, 13, 12.35, 12.5, -0.11, 6.56, 'ladrillo', BR2);

  // ---------- Upper windows ----------
  const pisos = [3.95, 6.55, 9.15];
  const vA = [CORT, 0xc3ccca, VID];
  const vC = [CORT, OSC, VID];
  const vD = [OSC, 0x77827f, CORT];
  const vE = [VID, 0x8f9a98, CORT];
  function hueco(a0, a1, y0, y1, vidrio, fr, trans){
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: vidrio, marco: MARCO, grosor: 0.06, saliente: 0.05});
    const m = a0 + (a1 - a0) * fr;
    caja(m - 0.03, m + 0.03, y0, y1, -0.05, 0.02, 'metal', MARCO);
    if (trans) caja(a0, a1, y0 + 0.4, y0 + 0.45, -0.045, 0.02, 'metal', MARCO);
    // brick sill and soldier-course lintel
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.12, y0, -0.08, 0.02, 'ladrillo', BR2);
    caja(a0 - 0.06, a1 + 0.06, y1, y1 + 0.16, -0.02, 0.02, 'ladrillo', BR2);
  }
  for (let i = 0; i < 3; i++){
    const s = pisos[i], h = s + 1.5;
    hueco(0.4, 2.3, s, h, vA[i], 0.76, false);
    hueco(2.75, 3.45, s + 0.45, h, OSC, 0.5, false);
    hueco(4.95, 6.4, s - 0.4, h, vC[i], 0.64, true);
    hueco(7.4, 8.85, s - 0.4, h, vD[i], 0.64, true);
    hueco(10.3, 11.75, s, h, vE[i], 0.36, false);
    // small green vents
    pano('frente', 3.0, 3.22, s - 0.45, s - 0.23, -0.015, 'liso', 0x4f5a35);
  }
  // window bars on the first upper floor
  for (let k = 0; k < 3; k++){
    const b = 2.86 + k * 0.22;
    caja(b, b + 0.025, 4.42, 5.43, -0.07, 0.01, 'metal', 0xc8c8c4);
  }
  // downpipe
  caja(3.66, 3.72, 2.95, 8.2, -0.07, 0.02, 'metal', 0xd2cec6);

  // ---------- Toothed brick piers ----------
  function pilar(x0, x1, top, f, alta){
    const w = (x1 - x0) * 0.3;
    caja(x0 + w, x1 - w, 3.2, top, f, 0.5, 'ladrillo', BRC);
    caja(x0 + 0.06, x0 + w, 3.2, top, f + 0.14, 0.5, 'ladrillo', BRD);
    caja(x1 - w, x1 - 0.06, 3.2, top, f + 0.14, 0.5, 'ladrillo', BRD);
    for (let y = 3.3; y < top - 0.12; y += 0.2){
      caja(x0, x0 + w, y, y + 0.1, f - 0.02, 0.02, 'ladrillo', BR);
      caja(x1 - w, x1, y, y + 0.1, f - 0.02, 0.02, 'ladrillo', BR);
    }
    if (alta){
      caja(x0 - 0.02, x1 + 0.02, top, top + 0.28, f - 0.04, 0.6, 'ladrillo', BR);
      pano('frente', x0 + 0.3, x1 - 0.3, top + 0.06, top + 0.22, f - 0.05, 'liso', 0x1d1512);
      caja(x0 - 0.08, x1 + 0.08, top + 0.28, top + 0.42, f - 0.1, 0.66, 'ladrillo', BR2);
    } else {
      caja(x0 - 0.05, x1 + 0.05, top, top + 0.12, f - 0.06, 0.55, 'ladrillo', BR2);
    }
  }
  pilar(3.85, 4.8, 11.55, -0.35, true);
  pilar(6.6, 7.25, 11.3, -0.27, false);
  pilar(9.1, 10.05, 11.55, -0.35, true);

  // ---------- Garage gate ----------
  pano('frente', 0.12, 2.7, 0.03, 2.72, ZG - 0.01, 'liso', 0x1e1512);
  for (let i = 0; i < 15; i++){
    const a = 0.14 + i * 0.171;
    caja(a, a + 0.115, 0.05, 2.7, ZG - 0.09, ZG + 0.01, 'liso', i % 2 ? 0x55301f : 0x4a291b);
  }
  for (const y of [0.2, 1.35, 2.5]) caja(0.12, 2.7, y, y + 0.09, ZG - 0.11, ZG, 'liso', 0x3f2217);

  // ---------- Recessed entrance ----------
  ventana('frente', 4.05, 6.45, 0.05, 2.5, 3.2, {vidrio: 0x4b5554, marco: 0x8a8d8a, nx: 3, ny: 1});
  for (let i = 0; i < 9; i++){
    const y = 0.3 + i * 0.24;
    caja(4.1, 5.6, y, y + 0.05, 3.12, 3.21, 'metal', 0x9da19d);
  }
  for (let i = 0; i < 6; i++){
    const a = 5.72 + i * 0.12;
    caja(a, a + 0.025, 0.05, 2.45, 3.12, 3.21, 'metal', 0xa8aba7);
  }
  // brick planter beside the entrance
  caja(3.9, 4.35, 0, 0.5, 1.5, 2.7, 'ladrillo', BR2);
  caja(3.95, 4.3, 0.5, 0.72, 1.55, 2.65, 'liso', 0x4b6134);

  // ---------- Pink shop ----------
  const ROSA = 0xd99bb0, ROSA2 = 0xc9839c;
  caja(6.6, 10.6, 0, 2.75, ZG - 0.06, ZG + 0.02, 'liso', ROSA);
  const zs = ZG - 0.06;
  pano('frente', 6.7, 7.15, 1.0, 2.2, zs - 0.012, 'liso', 0xe3ddd5);
  pano('frente', 6.76, 7.09, 1.65, 2.1, zs - 0.02, 'liso', 0xb9a9a2);
  ventana('frente', 7.25, 8.25, 0.65, 2.2, zs, {vidrio: 0x3b3032, marco: 0x4a2c30});
  ventana('frente', 8.42, 9.12, 0.04, 2.2, zs, {vidrio: 0x2a2022, marco: 0x351d20, grosor: 0.09});
  ventana('frente', 9.25, 9.95, 0.3, 2.2, zs, {vidrio: 0x4a3f3e, marco: 0x6b4634});
  ventana('frente', 10.07, 10.52, 0.3, 2.2, zs, {vidrio: 0x4a3f3e, marco: 0x6b4634});
  // quilted pink dado
  rejilla(6.65, 8.35, 0.05, 0.6, 5, 2, (a0, a1, y0, y1) => {
    const mx = (a0 + a1) / 2, my = (y0 + y1) / 2, z = zs - 0.012;
    cuad([a0, my, z], [mx, y0, z], [a1, my, z], [mx, y1, z], 'liso', ROSA2);
  }, {margenX: 0.02, margenY: 0.02});
  aviso('frente', 7.3, 10.5, 2.28, 2.68, zs - 0.02, 'Pestañas Lindas', {fondo: 0x7b3558, tinta: 0xf3d9e4});

  // ---------- Right end: white and blue glazed doors ----------
  for (let i = 0; i < 2; i++){
    const a = 10.8 + i * 1.12;
    ventana('frente', a, a + 0.95, 0.1, 2.45, ZG, {vidrio: 0x6f93a8, marco: 0xe2e6e6, nx: 2, ny: 4});
  }

  // ---------- Rear: lower volume and back facade ----------
  const ZF = 23.25;
  caja(0, 13, 0, 5.6, ZB, ZF, 'ladrillo', BR);
  caja(0, 13, 5.6, 5.75, ZF - 0.2, ZF, 'ladrillo', BR2);
  caja(0, 0.2, 5.6, 5.75, ZB, ZF - 0.2, 'ladrillo', BR2);
  caja(12.8, 13, 5.6, 5.75, ZB, ZF - 0.2, 'ladrillo', BR2);
  techo(0.2, 12.8, ZB, ZF - 0.2, 5.62, 'concreto', 0x8b8780);
  const cols = [[0.8, 2.6], [3.9, 5.5], [7.3, 8.9], [10.3, 12.1]];
  for (const c of cols){
    for (const y of [6.55, 9.15])
      ventana('fondo', c[0], c[1], y, y + 1.5, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    for (const y of [1.0, 3.75])
      ventana('fondo', c[0], c[1], y, y + 1.4, ZF, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- Rooftop: stair head and blue water tanks ----------
  caja(4.2, 7.2, 10.9, 12.3, 10.5, 14, 'ladrillo', BR);
  techo(4.2, 7.2, 10.5, 14, 12.32, 'concreto', 0x8b8780);
  for (const x of [7.6, 8.8]){
    caja(x, x + 0.95, 10.9, 11.85, 4.5, 5.45, 'liso', 0x2c55a0);
    caja(x + 0.2, x + 0.75, 11.85, 11.97, 4.7, 5.25, 'liso', 0x24478a);
  }
}
