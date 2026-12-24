export const medidas = { ancho: 32.1, fondo: 19.4, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb07a5e, BR2 = 0x9a6549, BE = 0xc9ab78, BE2 = 0xb99a68;
  const NEG = 0x23242a, VID = 0x46525c, ALU = 0x6a625a, BL = 0xeeeeec, VERDE = 0x6f9a78, GRIS = 0x8d8a84;
  const G = 3.1, H = 2.75, X = 31.5, ZB = 15.6, T = 11.35, C = 14.1, R = 14.5;
  const L = i => G + H * i;
  const mir = x => 34.5 - x;

  // box placed on a wall plane, from depth d0 to d1 outwards, with its underside
  function bx(cara, a0, a1, y0, y1, p, d0, d1, mat, col){
    let x0, x1, z0, z1;
    if (cara === 'frente') { x0 = a0; x1 = a1; z0 = p - d1; z1 = p - d0; }
    else if (cara === 'fondo') { x0 = a0; x1 = a1; z0 = p + d0; z1 = p + d1; }
    else if (cara === 'der') { x0 = p + d0; x1 = p + d1; z0 = a0; z1 = a1; }
    else { x0 = p - d1; x1 = p - d0; z0 = a0; z1 = a1; }
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], mat, col);
  }
  // window with the wide beige surround
  function vent(cara, a0, a1, y0, y1, p, nx, g){
    g = g || 0.26;
    bx(cara, a0, a1, y1 - g, y1, p, 0, 0.1, 'concreto', BE);
    bx(cara, a0, a1, y0, y0 + g, p, 0, 0.12, 'concreto', BE);
    bx(cara, a0, a0 + g, y0 + g, y1 - g, p, 0, 0.1, 'concreto', BE);
    bx(cara, a1 - g, a1, y0 + g, y1 - g, p, 0, 0.1, 'concreto', BE);
    ventana(cara, a0 + g, a1 - g, y0 + g, y1 - g, p, {vidrio: VID, marco: ALU, grosor: 0.06, saliente: 0.04, nx: nx || 1, ny: 1});
  }
  // French doors, slab and iron railing
  function balcon(cara, a0, a1, y, p, vuelo){
    ventana(cara, a0 + 0.5, a1 - 0.5, y + 0.12, y + 2.12, p, {vidrio: 0x3c4650, marco: ALU, grosor: 0.07, saliente: 0.05, nx: 4, ny: 1});
    bx(cara, a0 + 0.2, a1 - 0.2, y - 0.08, y + 0.1, p, 0, vuelo, 'metal', NEG);
    const s = (cara === 'der') ? 1 : -1;
    const e = p + s * (vuelo - 0.05);
    baranda(cara, a0 + 0.24, a1 - 0.24, y + 0.1, e, {alto: 0.92, color: NEG, cada: 0.2});
    const lo = Math.min(p + s * 0.15, e), hi = Math.max(p + s * 0.15, e);
    const c1 = cara === 'der' ? 'frente' : 'izq', c2 = cara === 'der' ? 'fondo' : 'der';
    baranda(c1, lo, hi, y + 0.1, a0 + 0.26, {alto: 0.92, color: NEG, cada: 0.2});
    baranda(c2, lo, hi, y + 0.1, a1 - 0.26, {alto: 0.92, color: NEG, cada: 0.2});
  }
  // beige framed column of balconies
  function columna(cara, a0, a1, i0, n, p, yTop, vuelo){
    const yb = L(i0);
    bx(cara, a0, a0 + 0.5, yb, yTop, p, 0, 0.2, 'concreto', BE);
    bx(cara, a1 - 0.5, a1, yb, yTop, p, 0, 0.2, 'concreto', BE);
    for (let i = i0; i < i0 + n; i++) {
      const top = i === i0 + n - 1 ? yTop : L(i + 1);
      bx(cara, a0 + 0.5, a1 - 0.5, L(i) + 2.12, top, p, 0, 0.2, 'concreto', BE);
      balcon(cara, a0, a1, L(i), p, vuelo);
    }
  }
  function franjas(cara, a0, a1, p){
    for (let k = 0; k < 4; k++) bx(cara, a0, a1, 0.45 + k * 0.7, 0.8 + k * 0.7, p, 0, 0.03, 'concreto', BE);
  }

  // ---------- MASSING ----------
  caja(3, 30.4, 0, G, 1.2, ZB, 'ladrillo', BR);
  caja(30.4, 31.42, 0, G, 10.6, ZB, 'ladrillo', BR);
  caja(3.4, 31.1, G, T, 0, ZB, 'ladrillo', BR);
  caja(3, 3.4, G, T, 0.3, ZB, 'ladrillo', BR);
  caja(31.1, X, G, T, 0.8, ZB, 'ladrillo', BR);
  // soffits of the overhang
  const sof = (x0, x1, z0, z1) => cuad([x0, G - 0.01, z0], [x1, G - 0.01, z0], [x1, G - 0.01, z1], [x0, G - 0.01, z1], 'concreto', BE2);
  sof(3.4, 31.1, 0, 1.2); sof(3, 3.4, 0.3, 1.2); sof(30.4, 31.1, 1.2, 10.6); sof(31.1, X, 0.8, ZB);
  // fifth floor, stepped back at both front corners
  caja(6.7, 27.8, T, C, 0, ZB, 'ladrillo', BR);
  caja(3, 6.7, T, C, 5, ZB, 'ladrillo', BR);
  caja(27.8, X, T, C, 3.6, ZB, 'ladrillo', BR);
  // low side and rear wings
  caja(0.1, 3, 0, 6.2, 2.55, ZB, 'ladrillo', BR);
  caja(0.1, 31.2, 0, 6.2, ZB, 18.7, 'ladrillo', BR);
  techo(0.35, 3, 2.8, ZB, 6.22, 'concreto', GRIS);
  techo(0.35, 30.95, ZB, 18.45, 6.22, 'concreto', GRIS);
  caja(0.1, 3, 6.2, 6.5, 2.55, 2.8, 'ladrillo', BR2);
  caja(0.1, 0.35, 6.2, 6.5, 2.8, 18.7, 'ladrillo', BR2);
  caja(0.35, 31.2, 6.2, 6.5, 18.45, 18.7, 'ladrillo', BR2);
  caja(30.95, 31.2, 6.2, 6.5, ZB, 18.45, 'ladrillo', BR2);

  // soldier course over the ground floor
  bx('frente', 3.4, 7.4, G, G + 0.32, 0, 0, 0.05, 'ladrillo', BR2);
  bx('frente', 10.6, 23.9, G, G + 0.32, 0, 0, 0.05, 'ladrillo', BR2);
  bx('frente', 27.1, 31.1, G, G + 0.32, 0, 0, 0.05, 'ladrillo', BR2);
  bx('der', 0.8, 3.3, G, G + 0.32, X, 0, 0.05, 'ladrillo', BR2);
  bx('der', 6.8, ZB, G, G + 0.32, X, 0, 0.05, 'ladrillo', BR2);

  // ---------- MAIN FACADE ----------
  for (let i = 0; i < 4; i++) {
    const y0 = L(i) + 0.65, y1 = L(i) + 2.35;
    if (i < 3) {
      vent('frente', 4.0, 6.3, y0, y1, 0, 2);
      vent('frente', mir(6.3), mir(4.0), y0, y1, 0, 2);
    }
    const t0 = i === 3 ? y0 + 0.2 : y0;
    vent('frente', 11.8, 14.8, t0, y1, 0, 3);
    vent('frente', 14.95, 16.65, t0, y1, 0, 2);
    vent('frente', mir(16.65), mir(14.95), t0, y1, 0, 2);
    vent('frente', mir(14.8), mir(11.8), t0, y1, 0, 3);
  }
  columna('frente', 7.4, 10.6, 0, 4, 0, R, 0.75);
  columna('frente', mir(10.6), mir(7.4), 0, 4, 0, R, 0.75);

  // ground floor: columns, gate, doors, banded brick
  for (const x of [3.4, 10.4, 16.8, 23.2, 30.2]) caja(x, x + 0.9, 0, G, 0.1, 0.9, 'concreto', BE);
  bx('frente', 5.4, 9.1, 0, 2.85, 1.2, 0, 0.06, 'concreto', BE);
  pano('frente', 5.5, 9.0, 0, 2.75, 1.12, 'metal', 0x17171a);
  for (let k = 0; k <= 14; k++) bx('frente', 5.52 + k * 0.245, 5.55 + k * 0.245, 0.75, 2.7, 1.12, 0, 0.03, 'metal', 0x303036);
  bx('frente', 5.5, 9.0, 0.7, 0.76, 1.12, 0, 0.04, 'metal', 0x303036);
  bx('frente', 12.6, 14.2, 0, 2.6, 1.2, 0, 0.06, 'concreto', BE);
  ventana('frente', 12.72, 14.08, 0.05, 2.48, 1.13, {vidrio: 0x25292e, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 18.4, 22.4, 0.05, 2.7, 1.2, {vidrio: VID, marco: NEG, nx: 4, ny: 1});
  ventana('frente', 24.6, 29.6, 0.5, 2.7, 1.2, {vidrio: VID, marco: ALU, nx: 3, ny: 5});
  franjas('frente', 3.1, 5.4, 1.2);
  franjas('frente', 9.1, 12.6, 1.2);
  franjas('frente', 14.2, 18.3, 1.2);
  franjas('frente', 22.5, 24.5, 1.2);

  // low left wing front
  vent('frente', 0.8, 2.6, 3.75, 5.6, 2.55, 2, 0.2);
  for (let k = 0; k < 8; k++) bx('frente', 1.05 + k * 0.185, 1.075 + k * 0.185, 3.9, 5.45, 2.55, 0.05, 0.12, 'metal', NEG);
  bx('frente', 0.7, 2.8, 0, 2.6, 2.55, 0, 0.06, 'concreto', BE);
  ventana('frente', 0.85, 2.65, 0.1, 2.45, 2.48, {vidrio: 0x25292e, marco: NEG, nx: 6, ny: 3});
  bx('frente', 0.1, 3, 2.95, 3.2, 2.55, 0, 0.05, 'ladrillo', BR2);

  // ---------- RIGHT STREET FACADE ----------
  for (let i = 0; i < 4; i++) {
    const y0 = L(i) + 0.65, y1 = L(i) + 2.35;
    if (i < 3) {
      vent('der', 1.0, 3.0, y0, y1, X, 2);
      vent('der', 7.3, 9.9, y0, y1, X, 3);
    }
    vent('der', 10.7, 12.9, y0, y1, X, 2);
    vent('der', 13.8, 14.8, y0, y1, X, 1, 0.2);
  }
  columna('der', 3.3, 6.8, 0, 3, X, T, 0.5);
  columna('der', 6.7, 9.9, 3, 1, X, C - 0.1, 0.5);
  // ground floor
  caja(30.7, 31.4, 0, G, 6.6, 7.3, 'concreto', BE);
  ventana('der', 1.6, 6.2, 0.4, 2.8, 30.4, {vidrio: 0x39434a, marco: NEG, nx: 2, ny: 7});
  ventana('der', 7.2, 10.3, 0.4, 2.8, 30.4, {vidrio: 0x39434a, marco: NEG, nx: 2, ny: 7});
  ventana('der', 10.9, 12.6, 0.8, 2.8, 31.42, {vidrio: VID, marco: ALU, nx: 1, ny: 6});
  franjas('der', 12.8, 15.4, 31.42);
  // rear low wing
  ventana('der', 16.1, 18.2, 0.5, 2.7, 31.2, {vidrio: VID, marco: ALU, nx: 1, ny: 7});
  vent('der', 16.1, 18.3, 3.75, 5.6, 31.2, 2, 0.2);
  for (let k = 0; k < 10; k++) bx('der', 16.4 + k * 0.175, 16.425 + k * 0.175, 3.9, 5.45, 31.2, 0.05, 0.1, 'metal', NEG);
  bx('der', ZB, 18.7, 2.95, 3.2, 31.2, 0, 0.05, 'ladrillo', BR2);

  // low planter wall under the overhang and name sign
  caja(24.1, 30.2, 0, 0.55, 0.3, 0.55, 'ladrillo', BR2);
  caja(31.1, 31.35, 0, 0.55, 0.3, 6.6, 'ladrillo', BR2);
  caja(31.15, 31.3, 0.55, 1.3, 1.2, 3.0, 'concreto', BE);
  aviso('der', 1.25, 2.95, 0.6, 1.25, 31.32, 'TULIPANES CRA 10 N 93 85', {fondo: 0xc9ab78, tinta: 0x2a2520});

  // ---------- LEFT SIDE ----------
  for (let i = 1; i < 3; i++) {
    const y0 = L(i) + 0.65, y1 = L(i) + 2.4;
    vent('izq', 1.2, 3.6, y0, y1, 3, 2);
    vent('izq', 5.0, 8.4, y0, y1, 3, 3);
    vent('izq', 10.4, 13.4, y0, y1, 3, 3);
  }
  vent('izq', 6.2, 8.4, L(3) + 0.65, L(3) + 2.3, 3, 2);
  vent('izq', 10.4, 13.4, L(3) + 0.65, L(3) + 2.3, 3, 3);

  // ---------- BACK: white rendered wall ----------
  pano('fondo', 3, X, 6.2, C, ZB + 0.02, 'liso', BL);
  for (let i = 1; i < 4; i++) {
    const y0 = L(i) + 0.75, y1 = L(i) + 2.2;
    for (const a of [4.4, 8.2, 12.4, 18.4, 23.6, 27.2])
      ventana('fondo', a, a + 1.9, y0, y1, ZB + 0.02, {vidrio: VID, marco: BE, grosor: 0.16, saliente: 0.08, nx: 2, ny: 1});
    for (const a of [10.9, 25.9])
      ventana('fondo', a, a + 0.8, y0, y1, ZB + 0.02, {vidrio: VID, marco: BE, grosor: 0.14, saliente: 0.08, nx: 1, ny: 1});
  }
  for (let k = 0; k < 6; k++)
    ventana('fondo', 2.5 + k * 4.8, 4.5 + k * 4.8, 3.9, 5.4, 18.7, {vidrio: VID, marco: BE, grosor: 0.16, nx: 2, ny: 1});
  // brick stacks rising from the low rear wing
  for (const x of [15.6, 21.4]) {
    caja(x, x + 1.5, 6.2, 13.2, ZB, 16.5, 'ladrillo', BR);
    caja(x - 0.08, x + 1.58, 13.2, 13.45, ZB, 16.58, 'ladrillo', BR2);
  }

  // ---------- CORNER TERRACES ----------
  techo(3.2, 6.7, 0.2, 5, T + 0.02, 'ladrillo', 0x9b6a55);
  techo(27.8, 31.3, 0.2, 3.6, T + 0.02, 'ladrillo', 0x9b6a55);
  const pt = T + 0.45;
  caja(3.4, 6.7, T, pt, 0, 0.25, 'ladrillo', BR2);
  caja(3.4, 3.65, T, pt, 0.25, 5, 'ladrillo', BR2);
  caja(3, 3.4, T, T + 0.2, 0.3, 5, 'ladrillo', BR2);
  caja(27.8, 31.1, T, pt, 0, 0.25, 'ladrillo', BR2);
  caja(31.1, 31.35, T, pt, 0, 0.8, 'ladrillo', BR2);
  caja(31.25, X, T, pt, 0.8, 3.6, 'ladrillo', BR2);
  baranda('frente', 3.45, 6.7, pt, 0.12, {alto: 0.45, color: NEG, cada: 0.2});
  baranda('izq', 0.15, 5, pt, 3.52, {alto: 0.45, color: NEG, cada: 0.2});
  baranda('frente', 27.8, 31.3, pt, 0.12, {alto: 0.45, color: NEG, cada: 0.2});
  baranda('der', 0.85, 3.6, pt, 31.38, {alto: 0.45, color: NEG, cada: 0.2});
  // beige pergolas
  caja(3.8, 4.2, T, 13.3, 0.6, 1.0, 'concreto', BE);
  bx('frente', 3.8, 6.7, 13.3, 13.75, 1.0, 0, 0.4, 'concreto', BE);
  bx('izq', 1.0, 5, 13.3, 13.75, 4.2, 0, 0.4, 'concreto', BE);
  caja(30.7, 31.1, T, 13.3, 0.5, 0.9, 'concreto', BE);
  bx('frente', 27.8, 31.1, 13.3, 13.75, 0.9, 0, 0.4, 'concreto', BE);
  bx('der', 0.9, 3.6, 13.3, 13.75, 30.7, 0, 0.4, 'concreto', BE);
  // openings onto the terraces
  ventana('frente', 4.4, 6.2, T + 0.05, 13.4, 5, {vidrio: VID, marco: BE, grosor: 0.12, nx: 2, ny: 1});
  ventana('frente', 28.4, 30.4, T + 0.05, 13.2, 3.6, {vidrio: VID, marco: BE, grosor: 0.12, nx: 2, ny: 1});
  ventana('izq', 1.4, 3.4, T + 0.05, 13.2, 6.7, {vidrio: VID, marco: BE, grosor: 0.12, nx: 2, ny: 1});
  ventana('der', 1.2, 3.0, T + 0.05, 13.2, 27.8, {vidrio: VID, marco: BE, grosor: 0.12, nx: 2, ny: 1});

  // ---------- ROOF ----------
  // beige cornice
  bx('frente', 10.6, 23.9, C - 0.15, R, 0, 0, 0.18, 'concreto', BE);
  caja(6.7, 27.8, C, R, 0, ZB, 'concreto', BE);
  caja(2.85, 6.7, C, R, 4.9, ZB, 'concreto', BE);
  caja(27.8, 31.68, C, R, 3.5, ZB, 'concreto', BE);
  cuad([X, C, 3.6], [31.68, C, 3.6], [31.68, C, ZB], [X, C, ZB], 'concreto', BE2);
  techo(6.9, 27.6, 0.2, 15.4, R + 0.02, 'concreto', GRIS);
  // green tiled slopes with brick gables
  const RT = 16.2;
  caja(26.4, 29.3, R, RT, 3.6, ZB, 'ladrillo', BR);
  caja(5.2, 8.1, R, RT, 5, ZB, 'ladrillo', BR);
  techo(26.4, 29.3, 3.6, ZB, RT + 0.02, 'concreto', VERDE);
  techo(5.2, 8.1, 5, ZB, RT + 0.02, 'concreto', VERDE);
  cuad([31.68, R + 0.02, 3.5], [31.68, R + 0.02, ZB], [29.3, RT + 0.02, ZB], [29.3, RT + 0.02, 3.5], 'liso', VERDE);
  cuad([2.85, R + 0.02, 4.9], [2.85, R + 0.02, ZB], [5.2, RT + 0.02, ZB], [5.2, RT + 0.02, 4.9], 'liso', VERDE);
  for (const z of [3.6, ZB - 0.01])
    cuad([31.6, R - 0.05, z], [31.6, R + 0.05, z], [29.3, RT, z], [29.3, R - 0.05, z], 'ladrillo', BR);
  for (const z of [5, ZB - 0.01])
    cuad([2.95, R - 0.05, z], [2.95, R + 0.05, z], [5.2, RT, z], [5.2, R - 0.05, z], 'ladrillo', BR);
  // tile courses
  for (let k = 1; k < 6; k++) {
    const t = k / 6, y = R + 0.05 + (RT - R) * t;
    const xr = 31.68 - 2.38 * t, xl = 2.85 + 2.35 * t;
    cuad([xr, y, 3.5], [xr, y, ZB], [xr - 0.07, y + 0.05, ZB], [xr - 0.07, y + 0.05, 3.5], 'liso', 0x557d60);
    cuad([xl, y, 4.9], [xl, y, ZB], [xl + 0.07, y + 0.05, ZB], [xl + 0.07, y + 0.05, 4.9], 'liso', 0x557d60);
  }
  ventana('frente', 27.0, 28.3, 14.8, 15.8, 3.6, {vidrio: VID, marco: BE, grosor: 0.12, nx: 2, ny: 1});
  ventana('frente', 6.2, 7.4, 14.8, 15.8, 5, {vidrio: VID, marco: BE, grosor: 0.12, nx: 2, ny: 1});

  // brick roof boxes with louvres above the main facade
  for (const a of [12.0, mir(14.6)]) {
    caja(a, a + 2.6, R, 15.45, 0.7, 2.6, 'ladrillo', BR);
    caja(a - 0.1, a + 2.7, 15.45, 15.62, 0.6, 2.7, 'concreto', BE2);
    pano('frente', a + 0.3, a + 2.3, 14.75, 15.3, 0.68, 'metal', NEG);
    for (let k = 0; k < 3; k++) bx('frente', a + 0.3, a + 2.3, 14.85 + k * 0.16, 14.9 + k * 0.16, 0.7, 0, 0.06, 'metal', GRIS);
  }

  // chimneys with flared caps
  function remate(x0, x1, z0, z1, y){
    for (let k = 0; k < 3; k++) {
      const e = 0.07 * (k + 1);
      caja(x0 - e, x1 + e, y + k * 0.15, y + (k + 1) * 0.15, z0 - e, z1 + e, 'ladrillo', k === 2 ? BR2 : BR);
    }
    caja(x0 - 0.21, x1 + 0.21, y + 0.45, y + 0.9, z0 - 0.21, z1 + 0.21, 'ladrillo', BR);
    caja(x0 - 0.25, x1 + 0.25, y + 0.9, y + 1.0, z0 - 0.25, z1 + 0.25, 'concreto', BE2);
    pano('frente', x0 + 0.1, x1 - 0.1, y + 0.55, y + 0.8, z0 - 0.23, 'metal', NEG);
    pano('fondo', x0 + 0.1, x1 - 0.1, y + 0.55, y + 0.8, z1 + 0.23, 'metal', NEG);
    pano('der', z0 + 0.1, z1 - 0.1, y + 0.55, y + 0.8, x1 + 0.23, 'metal', NEG);
    pano('izq', z0 + 0.1, z1 - 0.1, y + 0.55, y + 0.8, x0 - 0.23, 'metal', NEG);
  }
  // tall one corbelled out of the rear corner
  for (let k = 0; k < 5; k++)
    bx('fondo', 29.7, 31.0, 10.6 + k * 0.25, 10.85 + k * 0.25, ZB, 0, 0.2 + k * 0.17, 'ladrillo', BR);
  caja(29.7, 31.0, 11.85, 17.1, ZB, 16.6, 'ladrillo', BR);
  remate(29.7, 31.0, ZB, 16.6, 17.1);
  // one behind the left terrace
  caja(6.8, 7.8, R, 16.7, 3.4, 4.4, 'ladrillo', BR);
  remate(6.8, 7.8, 3.4, 4.4, 16.7);
  // one towards the rear centre
  caja(18.2, 19.4, R, 16.0, 13.6, 14.6, 'ladrillo', BR);
  remate(18.2, 19.4, 13.6, 14.6, 16.0);
}
