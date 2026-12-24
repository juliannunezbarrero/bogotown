export const medidas = { ancho: 6.5, fondo: 18.0, alto: 8.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.5, ZF = 5.7, ZB = 15;
  const LONA = 0xd3d3d6, LONA2 = 0xc5c6ca, LONA3 = 0xdededf;
  const NEGRO = 0x1b1c20, NEGRO2 = 0x292a2f, MALLA = 0x101114;
  const MURO = 0xc9c3b8, GRIS = 0x9a9b9c, TUBO = 0x8d9095;

  // ---------- MAIN VOLUME ----------
  caja(0, W, 0, 3.45, ZF, ZB, 'concreto', MURO);
  caja(0, W, 3.45, 7.45, ZF, ZB, 'liso', LONA);
  // wedge between the volume and the sloping roof
  const yr = z => 8.1 - (z - 5.35) * (0.6 / 9.65);
  pano('frente', 0, W, 7.45, yr(ZF), ZF, 'liso', LONA);
  for (const x of [0, W]) {
    cuad([x, 7.45, ZF], [x, 7.45, ZB], [x, yr(ZB), ZB], [x, yr(ZF), ZF], 'liso', LONA);
  }
  pano('fondo', 0, W, 7.45, yr(ZB), ZB, 'liso', MURO);

  // ---------- METAL ROOF ----------
  cuad([0, 8.1, 5.35], [W, 8.1, 5.35], [W, 7.5, ZB], [0, 7.5, ZB], 'metal', 0xa7a9aa);
  for (let i = 0; i < 26; i++) {
    const x = 0.03 + i * 0.25;
    inclinado(x, x + 0.1, 8.135, 5.35, 7.535, ZB, 'metal', 0xbcbebf);
    caja(x, x + 0.1, 8.04, 8.135, 5.35, 5.42, 'metal', 0xb4b6b7);
  }
  caja(0, W, 8.0, 8.08, 5.37, 5.45, 'metal', 0x77797c);
  for (const x of [0.02, 2.2, 4.3, 6.4]) {
    caja(x, x + 0.06, 7.98, 8.06, 5.4, ZF, 'metal', 0x77797c);
  }

  // ---------- WHITE CONSTRUCTION SHEETING ----------
  const zt = ZF - 0.06;
  caja(0, W, 3.5, 8.0, zt, ZF, 'liso', LONA);
  // sheet lengths with slightly different whites
  pano('frente', 0, 2.2, 5.45, 7.98, zt - 0.008, 'liso', LONA3);
  pano('frente', 2.24, 6.4, 3.52, 5.4, zt - 0.008, 'liso', 0xcdced2);
  // horizontal creases
  for (let j = 0; j < 13; j++) {
    const y = 3.75 + j * 0.32;
    const d = ((j * 7) % 5) * 0.025 - 0.05;
    const c = j % 3 === 0 ? LONA3 : LONA2;
    const s = 0.035 + (j % 4) * 0.012;
    cuad([0.05, y, zt - 0.014], [2.2, y - 0.08 + d, zt - 0.014],
         [2.2, y - 0.08 + d + s, zt - 0.014], [0.05, y + s * 0.4, zt - 0.014], 'liso', c);
    cuad([2.25, y - 0.08 + d, zt - 0.014], [4.3, y - 0.12 - d, zt - 0.014],
         [4.3, y - 0.12 - d + s, zt - 0.014], [2.25, y - 0.06 + d, zt - 0.014], 'liso', c);
    cuad([4.3, y - 0.12 - d, zt - 0.014], [6.4, y + d, zt - 0.014],
         [6.4, y + d + 0.015, zt - 0.014], [4.3, y - 0.12 - d + s, zt - 0.014], 'liso', c);
  }
  // middle seam and lower hem
  caja(0, W, 5.4, 5.435, zt - 0.03, zt, 'liso', 0xb0b2b6);
  caja(0, W, 3.48, 3.54, zt - 0.03, zt, 'liso', 0xb5b6b9);
  // steel tubes holding the sheeting
  for (const x of [0, 2.2, 6.4]) {
    caja(x, x + 0.055, 3.4, 8.02, zt - 0.06, zt, 'metal', TUBO);
  }
  // small yellow label
  pano('frente', 5.75, 6.05, 3.85, 4.0, zt - 0.02, 'liso', 0xd0a52c);

  // sheeting wrapping the sides
  for (const s of ['izq', 'der']) {
    const p = s === 'izq' ? 0 : W;
    for (let j = 0; j < 6; j++) {
      const e = s === 'izq' ? 0.004 : -0.004;
      caja(s === 'izq' ? 0 : W - 0.03, s === 'izq' ? 0.03 : W,
           3.44, 7.45, ZF + 0.02 + j * 1.8, ZF + 0.06 + j * 1.8, 'metal', TUBO);
      if (e === 0) pano(s, ZF, ZB, 3.5, 3.6, p, 'liso', LONA2);
    }
  }

  // ---------- GROUND FLOOR BEHIND THE FENCE ----------
  caja(0, W, 3.05, 3.3, ZF - 0.12, ZF, 'concreto', 0x8f8778);
  caja(3.45, 3.7, 0, 3.05, ZF - 0.1, ZF, 'concreto', 0xb5aea2);
  ventana('frente', 3.85, 5.1, 0.9, 2.8, ZF, {vidrio: 0x35434b, marco: 0x4a4a4a, nx: 2, ny: 2});
  ventana('frente', 5.3, 6.25, 0.08, 2.8, ZF, {vidrio: 0x35434b, marco: 0x4a4a4a, nx: 2, ny: 3});

  // low front-left wing, hidden behind the fence
  caja(0, 3.4, 0, 2.6, 1.6, ZF, 'concreto', MURO);
  inclinado(0, 3.4, 2.66, 1.45, 2.85, ZF, 'metal', GRIS);
  caja(0, 3.4, 2.58, 2.66, 1.45, 1.6, 'metal', 0x77797c);
  ventana('frente', 0.3, 1.9, 0.8, 2.3, 1.6, {vidrio: 0x35434b, marco: 0x4a4a4a, nx: 3, ny: 2});
  ventana('frente', 2.15, 3.15, 0.08, 2.3, 1.6, {vidrio: 0x2d383e, marco: 0x3d3d3d, nx: 2, ny: 1});
  ventana('der', 2.6, 4.6, 0.9, 2.2, 3.4, {vidrio: 0x35434b, marco: 0x4a4a4a, nx: 3, ny: 1});

  // yard floor and party walls
  caja(0, W, 0, 0.04, 0.02, ZF, 'concreto', 0x8c8a84);
  caja(0, 0.12, 0, 2.85, 0.1, ZF, 'concreto', 0xd2cec4);
  caja(W - 0.12, W, 0, 2.85, 0.1, ZF, 'concreto', 0xc5c0b5);

  // ---------- BLACK METAL FENCE / GATE ----------
  // dark mesh backing, leaving the characteristic row of gaps at the top
  caja(0.05, W - 0.05, 0.08, 2.5, 0.07, 0.1, 'liso', MALLA);
  // posts
  for (const x of [0, 5.55, W - 0.1]) {
    caja(x, x + 0.1, 0, 3.0, -0.03, 0.12, 'metal', NEGRO);
  }
  // rails
  caja(0, W, 2.9, 3.04, -0.05, 0.14, 'metal', NEGRO);
  caja(0, W, 2.72, 2.79, -0.03, 0.1, 'metal', NEGRO2);
  caja(0, W, 2.46, 2.52, -0.02, 0.1, 'metal', NEGRO);
  caja(0, W, 1.28, 1.33, 0.03, 0.08, 'metal', NEGRO);
  caja(0, W, 0.07, 0.19, -0.03, 0.1, 'metal', NEGRO);
  // vertical slats
  const n = 42, paso = (W - 0.2) / n;
  for (let i = 0; i < n; i++) {
    const x = 0.1 + i * paso + 0.03;
    caja(x, x + 0.075, 0.12, 2.76, 0.0, 0.05, 'metal', i % 3 === 1 ? NEGRO2 : 0x222328);
  }
  // sliding gate: lock box and wheels
  caja(5.38, 5.55, 1.1, 1.38, -0.05, 0.05, 'metal', 0x303238);
  for (const x of [0.6, 2.8, 4.9]) {
    caja(x, x + 0.14, 0, 0.1, 0.0, 0.06, 'metal', 0x3a3a3c);
  }
  // scraps where the mesh is torn near the joint
  pano('frente', 5.36, 5.44, 0.5, 0.85, -0.005, 'liso', 0xaaa9a5);
  pano('frente', 5.4, 5.46, 1.6, 1.72, -0.005, 'liso', 0xaaa9a5);

  // electric-fence mast at the left end
  caja(0.03, 0.07, 2.9, 4.5, 0.03, 0.07, 'metal', NEGRO);
  for (let i = 0; i < 5; i++) {
    caja(0.0, 0.13, 3.2 + i * 0.27, 3.25 + i * 0.27, 0.02, 0.08, 'metal', 0x2a2a2a);
  }

  // ---------- REAR WING ----------
  caja(0, 3.3, 0, 5.2, ZB, 17.9, 'concreto', MURO);
  caja(0, 3.3, 5.2, 5.32, ZB, 17.9, 'concreto', 0x9d978c);
  techo(0.08, 3.22, ZB + 0.02, 17.82, 5.33, 'concreto', 0x85827c);
  for (const y of [0.95, 3.5]) {
    ventana('fondo', 0.8, 2.5, y, y + 1.25, 17.9, {vidrio: 0x3b4a52, marco: 0x6a6a68, nx: 2});
    ventana('fondo', 4.0, 5.8, y, y + 1.25, ZB, {vidrio: 0x3b4a52, marco: 0x6a6a68, nx: 2});
  }
  ventana('fondo', 4.0, 5.8, 5.8, 6.9, ZB, {vidrio: 0x3b4a52, marco: 0x6a6a68, nx: 2});
  ventana('der', 15.8, 17.1, 3.5, 4.7, 3.3, {vidrio: 0x3b4a52, marco: 0x6a6a68, nx: 2});
}
