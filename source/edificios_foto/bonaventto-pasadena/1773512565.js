export const medidas = { ancho: 13.8, fondo: 24.4, alto: 6.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedbd2, LADRILLO = 0x86563f, LAD_OSC = 0x5c4740, NEGRO = 0x1d1e22;
  const GRIS1 = 0x9b9b98, GRIS2 = 0x7d7e7d, TEJA1 = 0xb2573f, TEJA2 = 0x8c402f;
  const PUERTA = 0x2f2733, VIDRIO = 0x4a5558;
  const yF = z => 2.85 + (z - 0.1) * 0.137;            // front roof slope
  const yB = z => 4.0 - (z - 8.5) * 0.0692;            // rear roof slope

  // corrugated / tiled sheet, ribs running along z
  function onda(x0, x1, y0, z0, y1, z1, paso, amp, c1, c2, mat){
    const n = Math.max(2, Math.round((x1 - x0) / paso)), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * d, b = a + d;
      const ha = i % 2 ? amp : 0, hb = i % 2 ? 0 : amp;
      cuad([a, y0 + ha, z0], [b, y0 + hb, z0], [b, y1 + hb, z1], [a, y1 + ha, z1], mat, i % 2 ? c1 : c2);
    }
  }
  function rejaX(a0, a1, y0, y1, z, cada, color, g){
    const n = Math.round((a1 - a0) / cada);
    for (let i = 0; i <= n; i++){
      const x = a0 + (a1 - a0) * i / n;
      caja(x - g, x + g, y0, y1, z - g, z + g, 'metal', color);
    }
  }
  function rejaZ(a0, a1, y0, y1, x, cada, color, g){
    const n = Math.round((a1 - a0) / cada);
    for (let i = 0; i <= n; i++){
      const z = a0 + (a1 - a0) * i / n;
      caja(x - g, x + g, y0, y1, z - g, z + g, 'metal', color);
    }
  }

  // ---------- main volumes ----------
  caja(0, 6.9, 0, 2.75, 0.25, 5, 'ladrillo', LAD_OSC);
  caja(0.04, 10.3, 0, 2.75, 5, 16, 'liso', BLANCO);
  caja(6.9, 10.3, 0, 3.36, 4.2, 5, 'liso', BLANCO);
  caja(0.04, 10.3, 0, 2.75, 16, 24, 'ladrillo', LADRILLO);
  // side walls up to the sloping roofs
  cuad([0.04, 2.7, 0.25], [0.04, 2.7, 8.5], [0.04, 3.98, 8.5], [0.04, yF(0.25), 0.25], 'liso', BLANCO);
  cuad([10.3, 2.7, 4.2], [10.3, 2.7, 8.5], [10.3, 3.98, 8.5], [10.3, yF(4.2), 4.2], 'liso', BLANCO);
  cuad([6.9, 2.7, 0.25], [6.9, 2.7, 4.3], [6.9, yF(4.3), 4.3], [6.9, yF(0.25), 0.25], 'liso', BLANCO);
  for (const x of [0.04, 10.3])
    cuad([x, 2.7, 8.5], [x, 2.7, 24], [x, yB(24), 24], [x, 3.98, 8.5], 'liso', BLANCO);
  caja(0.04, 10.3, 2.7, 2.9, 23.8, 24, 'liso', BLANCO);

  // ---------- garage front ----------
  caja(0, 6.9, 2.55, 2.86, 0.12, 0.3, 'liso', 0x292930);
  caja(1.55, 1.75, 0, 2.55, 0.12, 0.3, 'liso', 0x453532);
  caja(6.05, 6.25, 0, 2.55, 0.12, 0.3, 'liso', 0x453532);
  caja(1.75, 6.05, 0.04, 2.55, 0.17, 0.3, 'metal', PUERTA);
  for (let k = 1; k < 4; k++){
    const x = 1.75 + 4.3 * k / 4;
    caja(x - 0.02, x + 0.02, 0.04, 2.55, 0.15, 0.2, 'metal', 0x1e1922);
  }
  for (let k = 0; k < 4; k++) for (let r = 0; r < 4; r++){
    const x = 1.75 + 4.3 * k / 4, y = 0.45 + r * 0.55;
    caja(x + 0.14, x + 0.94, y, y + 0.055, 0.145, 0.2, 'metal', 0xa5a2aa);
  }
  for (const y of [0.35, 1.45]){
    ventana('frente', 0.55, 1.1, y, y + 0.7, 0.25, {vidrio: 0x30363a, marco: NEGRO, grosor: 0.05});
    rejaX(0.62, 1.03, y, y + 0.7, 0.19, 0.1, NEGRO, 0.01);
  }

  // ---------- porch ----------
  caja(6.9, 13.78, 0, 0.09, 0.12, 4.76, 'ladrillo', 0x9c4a3c);
  // white front wall: wide barred window above a brick base, and the entrance
  caja(8.0, 10.3, 0.09, 0.75, 4.12, 4.22, 'ladrillo', 0x8a4c3c);
  caja(6.9, 7.95, 0.09, 2.7, 4.14, 4.22, 'ladrillo', 0x74453a);
  caja(7.05, 7.85, 0.09, 2.2, 4.09, 4.18, 'liso', 0x4b2f27);
  ventana('frente', 7.2, 7.7, 1.15, 2.05, 4.09, {vidrio: VIDRIO, marco: 0xe8e6df, grosor: 0.05, nx: 2});
  ventana('frente', 8.15, 10.15, 1.0, 2.25, 4.2, {vidrio: VIDRIO, marco: 0xf0eee8, nx: 4});
  caja(8.08, 10.22, 0.92, 1.0, 4.02, 4.22, 'liso', 0xf0eee8);
  rejaX(8.2, 10.1, 0.98, 2.28, 4.08, 0.16, 0xeceae4, 0.012);
  caja(8.15, 10.15, 1.6, 1.63, 4.07, 4.12, 'metal', 0xeceae4);
  caja(8.15, 10.15, 2.25, 2.28, 4.07, 4.21, 'metal', 0xeceae4);
  // posts and beams carrying the overhanging roof
  for (const z of [1.05, 4.6]) caja(13.1, 13.2, 0.05, yF(z), z - 0.05, z + 0.05, 'metal', 0x2a2a2c);
  caja(10.25, 10.35, 0.05, yF(1.05), 1.0, 1.1, 'metal', 0x2a2a2c);
  caja(6.9, 13.25, yF(1.05) - 0.12, yF(1.05), 1.0, 1.1, 'metal', 0x4a4b4c);
  caja(10.3, 13.25, yF(4.6) - 0.12, yF(4.6), 4.55, 4.65, 'metal', 0x4a4b4c);
  cuad([13.29, yF(0.9) - 0.13, 0.9], [13.29, yF(4.75) - 0.13, 4.75], [13.29, yF(4.75) + 0.03, 4.75], [13.29, yF(0.9) + 0.03, 0.9], 'liso', 0xd0cec6);

  // ---------- corrugated front roof ----------
  onda(0, 6.9, yF(0.1), 0.1, yF(4.75), 4.75, 0.15, 0.045, GRIS1, GRIS2, 'metal');
  onda(6.9, 13.3, yF(0.9), 0.9, yF(4.75), 4.75, 0.15, 0.045, GRIS1, GRIS2, 'metal');
  onda(0, 10.5, yF(4.75), 4.75, 4.0, 8.5, 0.15, 0.045, GRIS1, GRIS2, 'metal');
  caja(6.9, 13.3, yF(0.9) - 0.07, yF(0.9) + 0.01, 0.9, 0.95, 'metal', 0x66676a);

  // ---------- rear roof: light sheet, then clay tiles at the eave ----------
  onda(0, 10.5, 4.0, 8.5, yB(22.6), 22.6, 0.2, 0.045, 0xc4c3bd, 0xa6a6a1, 'metal');
  onda(0, 10.5, yB(22.6) + 0.07, 22.5, 2.78, 24.4, 0.13, 0.08, TEJA1, TEJA2, 'liso');
  caja(0, 10.5, 2.7, 2.79, 24.0, 24.36, 'liso', 0xd8d2c4);
  // side eave in tile
  caja(10.25, 10.5, 2.66, 2.74, 16, 24.3, 'liso', 0xd8d2c4);
  for (let i = 0; i < 40; i++){
    const z = 16 + i * 0.21;
    cuad([10.26, 3.02, z], [10.26, 3.02, z + 0.21], [10.5, 2.74, z + 0.21], [10.5, 2.74, z], 'liso', i % 2 ? TEJA1 : TEJA2);
  }

  // ---------- upper white volume with tiled gable ----------
  const ux0 = 2.8, ux1 = 9.2, uz0 = 8.4, uz1 = 13.8, um = 6;
  caja(ux0, ux1, 2.7, 5.0, uz0, uz1, 'liso', 0xe4e2db);
  for (const z of [uz0, uz1])
    cuad([ux0, 5.0, z], [ux1, 5.0, z], [um, 5.62, z], [um, 5.62, z], 'liso', 0xe4e2db);
  const nt = 26, za = uz0 - 0.3, zb = uz1 + 0.3, dt = (zb - za) / nt;
  for (let i = 0; i < nt; i++){
    const a = za + i * dt, b = a + dt, ha = i % 2 ? 0.06 : 0, hb = i % 2 ? 0 : 0.06, c = i % 2 ? TEJA1 : TEJA2;
    cuad([ux0 - 0.3, 4.95 + ha, a], [ux0 - 0.3, 4.95 + hb, b], [um, 5.64 + hb, b], [um, 5.64 + ha, a], 'liso', c);
    cuad([ux1 + 0.3, 4.95 + ha, a], [ux1 + 0.3, 4.95 + hb, b], [um, 5.64 + hb, b], [um, 5.64 + ha, a], 'liso', c);
  }
  caja(um - 0.1, um + 0.1, 5.6, 5.76, za, zb, 'liso', TEJA2);
  ventana('frente', 3.5, 5.5, 4.2, 4.85, uz0, {vidrio: VIDRIO, marco: 0xf0eee8, nx: 4});
  ventana('frente', 6.5, 8.5, 4.2, 4.85, uz0, {vidrio: VIDRIO, marco: 0xf0eee8, nx: 4});
  rejilla(ux0 + 0.3, ux1 - 0.3, 4.1, 4.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, uz1, {vidrio: VIDRIO, marco: 0x5a4438, nx: 3});
  }, {margenX: 0.12, margenY: 0});
  ventana('der', 9.4, 11.0, 4.15, 4.8, ux1, {vidrio: VIDRIO, marco: 0xf0eee8, nx: 3});
  ventana('izq', 10.6, 12.2, 4.15, 4.8, ux0, {vidrio: VIDRIO, marco: 0xf0eee8, nx: 3});
  // chimney
  caja(1.5, 2.2, 2.7, 5.75, 9.3, 10.0, 'ladrillo', 0x7d6558);
  caja(1.38, 2.32, 5.75, 5.9, 9.18, 10.12, 'concreto', 0x8c857b);
  caja(1.6, 2.1, 5.9, 6.1, 9.4, 9.9, 'ladrillo', 0x6b564b);

  // ---------- back facade: brick piers and white barred windows ----------
  const pil = [0.04, 2.55, 5.1, 7.65, 9.8];
  for (const x of pil) caja(x, x + 0.5, 0, 2.72, 23.95, 24.26, 'ladrillo', 0x7d5138);
  caja(0.04, 10.3, 0, 0.55, 23.95, 24.18, 'ladrillo', 0x7d5138);
  for (let i = 0; i < 4; i++){
    const a = pil[i] + 0.5, b = pil[i + 1];
    caja(a, b, 0.55, 2.7, 23.95, 24.02, 'liso', 0xd9c6c0);
    ventana('fondo', a + 0.08, b - 0.08, 0.7, 2.5, 24.02, {vidrio: 0x8a7f80, marco: 0xf0ece6, nx: 3, ny: 2});
    rejaX(a + 0.06, b - 0.06, 0.53, 2.71, 24.14, 0.17, 0xe9e6e0, 0.012);
    for (const y of [1.0, 2.2]) caja(a, b, y, y + 0.03, 24.12, 24.16, 'metal', 0xe9e6e0);
  }

  // ---------- right side facing the garden ----------
  caja(10.28, 10.42, 0, 2.7, 23.5, 24.0, 'ladrillo', 0x7d5138);
  caja(10.28, 10.42, 0, 2.7, 20.6, 21.0, 'ladrillo', 0x7d5138);
  for (const [a, b] of [[21.3, 23.2], [18.2, 20.2]]){
    ventana('der', a, b, 0.7, 2.4, 10.3, {vidrio: 0x8a7f80, marco: 0xf0ece6, nx: 3, ny: 2});
    rejaZ(a, b, 0.65, 2.45, 10.4, 0.18, 0xe9e6e0, 0.012);
    for (const y of [0.65, 2.42]) caja(10.29, 10.42, y, y + 0.03, a, b, 'metal', 0xe9e6e0);
  }
  for (const [a, b] of [[6.0, 7.6], [9.2, 11.0], [12.8, 14.6]])
    ventana('der', a, b, 0.95, 2.25, 10.3, {vidrio: VIDRIO, marco: 0xf0eee8, nx: 3});
  caja(10.28, 10.36, 0, 2.15, 16.5, 17.4, 'liso', 0x4b2f27);

  // ---------- black iron fence ----------
  const zf = 0.2, xf = 13.68, hf = 2.4;
  rejaX(7.0, 13.6, 0.05, hf + 0.12, zf, 0.14, NEGRO, 0.012);
  for (const y of [0.2, 0.42, 2.0, hf - 0.05]) caja(6.9, 13.7, y, y + 0.045, zf - 0.02, zf + 0.02, 'metal', NEGRO);
  for (const x of [6.98, 9.6, xf]) caja(x - 0.07, x + 0.07, 0, hf + 0.15, zf - 0.07, zf + 0.07, 'metal', NEGRO);
  rejaZ(0.3, 4.65, 0.05, hf + 0.12, xf, 0.12, NEGRO, 0.012);
  for (const y of [0.2, 0.42, 1.25, 2.0, hf - 0.05]) caja(xf - 0.02, xf + 0.02, y, y + 0.045, 0.2, 4.7, 'metal', NEGRO);
  for (const z of [1.7, 3.2, 4.67]) caja(xf - 0.06, xf + 0.06, 0, hf + 0.15, z - 0.06, z + 0.06, 'metal', NEGRO);
  rejaX(10.45, 13.6, 0.05, hf, 4.68, 0.16, NEGRO, 0.012);
  for (const y of [0.3, hf - 0.05]) caja(10.28, 13.7, y, y + 0.045, 4.66, 4.7, 'metal', NEGRO);
  // electric-fence uprights and wires along the side
  for (const z of [0.2, 1.7, 3.2, 4.67]) caja(xf - 0.025, xf + 0.025, hf, 3.3, z - 0.025, z + 0.025, 'metal', 0x2b2b2e);
  for (const y of [2.75, 2.95, 3.15]) caja(xf - 0.008, xf + 0.008, y, y + 0.016, 0.2, 4.67, 'metal', 0x55565a);
}
