export const medidas = { ancho: 16.4, fondo: 12.7, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const STONE = 0xc6b391, JOINT = 0x9c8a6b, CREAM = 0xcfc3a4, YELLOW = 0xd3bd84, WHITE = 0xdedbd2;
  const DARK = 0x2b2a2b, FRAME = 0x77736a, GLASS = 0x56636b, BLACK = 0x1b1b1d, GATE = 0xd8d0ba, EAVE = 0x8d8069;
  const H = 8.9, ZF = 1.35, F2 = 3.4;

  // ---------- Volumes ----------
  caja(0.1, 7.1, 0, H, ZF, 12.4, 'liso', CREAM);
  caja(7.1, 7.6, 0, H, ZF, 9.7, 'liso', CREAM);
  caja(7.6, 14.0, 0, F2, ZF, 9.7, 'liso', WHITE);
  caja(7.6, 14.0, F2, H, 0.1, 9.7, 'liso', STONE);
  caja(14.0, 16.1, 0, H, 2.05, 12.4, 'liso', STONE);
  caja(11.45, 14.0, 0, H, 9.7, 12.4, 'liso', CREAM);
  // underside of the projecting upper floors
  cuad([7.6, F2, 0.1], [14.0, F2, 0.1], [14.0, F2, ZF], [7.6, F2, ZF], 'liso', 0xb9b3a4);

  // ---------- Eaves and roof ----------
  caja(0.02, 7.1, H, H + 0.14, 1.12, 12.45, 'concreto', EAVE);
  caja(7.1, 7.6, H, H + 0.14, 1.12, 9.75, 'concreto', EAVE);
  caja(7.6, 14.0, H, H + 0.14, -0.1, 9.75, 'concreto', EAVE);
  caja(14.0, 16.1, H, H + 0.14, 1.95, 12.45, 'concreto', EAVE);
  caja(11.42, 14.0, H, H + 0.14, 9.75, 12.45, 'concreto', EAVE);
  techo(0.3, 7.0, 1.5, 12.2, H + 0.17, 'concreto', 0x85827a);
  techo(7.0, 13.9, 0.3, 9.5, H + 0.17, 'concreto', 0x85827a);
  techo(14.1, 15.9, 2.3, 12.2, H + 0.17, 'concreto', 0x85827a);
  caja(2.6, 3.3, H + 0.1, H + 0.42, 3.0, 3.5, 'metal', 0xb5b5b0);
  caja(8.6, 10.4, H + 0.1, 9.6, 6.6, 8.6, 'concreto', 0xa59d8e);
  caja(15.0, 15.5, H + 0.1, 9.5, 8.0, 8.5, 'ladrillo', 0x8d5b45);

  // ---------- Stone-clad blind wall (left of main facade) ----------
  pano('frente', 0.1, 5.55, F2, H, ZF - 0.012, 'concreto', STONE);
  for (let i = 1; i < 7; i++) {
    const x = 0.1 + i * 5.45 / 7;
    pano('frente', x - 0.012, x + 0.012, F2, H, ZF - 0.022, 'liso', JOINT);
  }
  for (let j = 1; j < 7; j++) {
    const y = F2 + j * (H - F2) / 7;
    pano('frente', 0.1, 5.55, y - 0.012, y + 0.012, ZF - 0.024, 'liso', JOINT);
  }
  // street plate and house number
  aviso('frente', 0.25, 0.8, 4.0, 4.28, ZF - 0.04, 'CALLE', {fondo: 0x2f7a4c, tinta: 0xffffff});
  pano('frente', 5.12, 5.48, 3.6, 4.0, ZF - 0.04, 'liso', BLACK);
  pano('frente', 5.2, 5.4, 3.7, 3.76, ZF - 0.05, 'liso', 0xe8e8e8);
  pano('frente', 5.2, 5.4, 3.84, 3.9, ZF - 0.05, 'liso', 0xe8e8e8);

  // graffiti stroke on a front plane
  const stroke = (x0, y0, x1, y1, w, z, c) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', c);
  };
  const path = (pts, w, z, c) => {
    for (let i = 0; i + 1 < pts.length; i++) stroke(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, z, c);
  };
  const zg = ZF - 0.035;
  path([[4.05, 4.95], [3.75, 5.05], [3.5, 4.75], [3.45, 4.3], [3.65, 4.05], [3.95, 4.2], [4.0, 4.5], [3.75, 4.5]], 0.07, zg, BLACK);
  path([[4.15, 4.95], [4.1, 4.3], [4.35, 4.2], [4.5, 4.5], [4.3, 4.65], [4.5, 4.9], [4.2, 5.0]], 0.07, zg, BLACK);
  path([[4.6, 4.9], [4.65, 4.25], [4.95, 4.3]], 0.07, zg, BLACK);
  path([[4.6, 4.6], [4.9, 4.65]], 0.06, zg, BLACK);
  path([[4.05, 5.15], [4.25, 5.4], [4.4, 5.15], [4.6, 5.4], [4.75, 5.15], [4.95, 5.35]], 0.05, zg, BLACK);

  // ---------- Stairwell glazing above the entrance ----------
  ventana('frente', 5.62, 7.55, 6.55, 8.5, ZF, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 2});
  pano('frente', 6.2, 7.0, 7.25, 8.05, ZF - 0.075, 'liso', 0xd7dad8);
  ventana('frente', 5.62, 7.55, 3.75, 6.5, ZF, {vidrio: 0x5d5d59, marco: FRAME, nx: 3, ny: 2});
  const zp = ZF - 0.08;
  pano('frente', 5.82, 7.42, 4.15, 5.95, zp, 'liso', 0xb9bab6);
  const zs = zp - 0.012;
  path([[6.3, 5.9], [5.95, 5.8], [5.82, 5.3], [6.15, 5.05], [6.1, 4.6], [5.8, 4.4], [5.9, 4.15], [6.35, 4.25], [6.4, 4.9], [6.2, 5.3], [6.3, 5.9]], 0.08, zs, BLACK);
  path([[6.5, 5.9], [6.5, 4.3], [6.8, 4.25], [6.78, 4.6], [6.72, 5.8], [6.5, 5.9]], 0.08, zs, BLACK);
  path([[6.9, 5.7], [6.9, 4.3], [7.2, 4.25], [7.4, 4.6], [7.15, 5.0], [7.4, 5.4], [7.25, 5.85], [6.9, 5.7]], 0.08, zs, BLACK);
  path([[6.4, 6.15], [6.7, 6.35], [7.1, 6.3], [7.2, 6.1], [6.8, 6.0], [6.4, 6.15]], 0.06, zs, BLACK);
  caja(5.55, 7.6, 3.5, 3.68, ZF - 0.1, ZF, 'concreto', 0xb4a88e);

  // ---------- Projecting window volume ----------
  ventana('frente', 7.8, 13.75, 6.75, 8.5, 0.1, {vidrio: GLASS, marco: FRAME, nx: 9, ny: 2});
  ventana('frente', 7.8, 13.75, 3.8, 5.75, 0.1, {vidrio: GLASS, marco: FRAME, nx: 9, ny: 2});
  baranda('frente', 7.8, 13.75, 3.75, 0.0, {alto: 1.05, color: 0x3c3a38, cada: 0.17});
  caja(7.6, 14.0, 3.58, 3.76, -0.06, 0.1, 'concreto', 0xa89c84);
  caja(7.6, 14.0, 5.85, 5.95, 0.02, 0.1, 'concreto', 0xb3a78e);
  // for-rent banner
  caja(10.0, 12.95, 5.9, 7.05, -0.02, 0.1, 'liso', 0xe6e2de);
  aviso('frente', 10.05, 12.9, 6.65, 7.03, -0.035, 'SE ARRIENDA', {fondo: 0xe6e2de, tinta: 0xc22a2a});
  aviso('frente', 10.05, 12.9, 6.28, 6.65, -0.035, '316 449 3522', {fondo: 0xe6e2de, tinta: 0xc22a2a});
  aviso('frente', 10.05, 12.9, 5.92, 6.28, -0.035, '301 624 2063', {fondo: 0xe6e2de, tinta: 0xc22a2a});
  // white fascia / canopy
  caja(7.6, 14.05, 2.95, 3.45, -0.35, 0.1, 'liso', 0xe4e1da);
  cuad([7.6, 2.95, -0.35], [14.05, 2.95, -0.35], [14.05, 2.95, 0.1], [7.6, 2.95, 0.1], 'liso', 0xbcb8ae);

  // ---------- Recessed right bay ----------
  ventana('frente', 14.3, 15.85, 6.6, 8.4, 2.05, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 2});
  baranda('frente', 14.3, 15.85, 6.6, 1.95, {alto: 1.75, color: 0x55524d, cada: 0.2});
  caja(14.2, 15.95, 6.46, 6.6, 1.9, 2.05, 'concreto', 0xa89c84);
  ventana('frente', 14.3, 15.85, 3.9, 5.7, 2.05, {vidrio: 0x3f4544, marco: FRAME, nx: 3, ny: 2});
  caja(14.2, 15.95, 3.76, 3.9, 1.9, 2.05, 'concreto', 0xa89c84);
  path([[14.5, 4.2], [14.6, 5.2], [14.9, 5.3], [14.8, 4.7], [15.05, 4.2]], 0.07, 1.96, 0xc9cbc7);
  path([[15.2, 5.3], [15.15, 4.3], [15.5, 4.2], [15.65, 4.8], [15.4, 5.3], [15.2, 5.3]], 0.07, 1.96, 0xc9cbc7);
  caja(14.05, 16.1, 2.95, 3.3, 1.0, 2.05, 'liso', 0xe4e1da);
  cuad([14.05, 2.95, 1.0], [16.1, 2.95, 1.0], [16.1, 2.95, 2.05], [14.05, 2.95, 2.05], 'liso', 0xaaa69c);
  // roller shutter
  pano('frente', 14.2, 15.95, 0, 2.8, 2.03, 'metal', 0x55585a);
  for (let k = 1; k < 14; k++) pano('frente', 14.2, 15.95, k * 0.2 - 0.02, k * 0.2 + 0.02, 2.015, 'metal', 0x303335);
  caja(14.1, 14.2, 0, 2.9, 1.97, 2.05, 'metal', 0x8b8b86);
  caja(15.95, 16.05, 0, 2.9, 1.97, 2.05, 'metal', 0x8b8b86);

  // ---------- Ground floor: bakery on the left ----------
  pano('frente', 0.1, 5.55, 0, F2, ZF - 0.012, 'liso', 0x3a3531);
  ventana('frente', 0.3, 2.0, 0.15, 2.7, ZF - 0.012, {vidrio: 0x33302e, marco: DARK, nx: 1, ny: 1});
  aviso('frente', 0.5, 1.8, 1.75, 2.3, ZF - 0.09, 'COMBO EXPRESS', {fondo: 0x2a1c16, tinta: 0xe9c9a0});
  pano('frente', 0.5, 1.8, 0.6, 1.75, ZF - 0.09, 'liso', 0x55301d);
  pano('frente', 0.75, 1.55, 0.85, 1.2, ZF - 0.1, 'liso', 0xc98645);
  pano('frente', 0.75, 1.55, 1.3, 1.6, ZF - 0.1, 'liso', 0xb87338);
  ventana('frente', 2.1, 3.2, 0.05, 2.7, ZF - 0.012, {vidrio: 0x242324, marco: DARK, nx: 1, ny: 1});
  ventana('frente', 3.3, 5.4, 0.95, 2.7, ZF - 0.012, {vidrio: 0x3b3a38, marco: DARK, nx: 3, ny: 1});
  caja(3.3, 5.4, 0, 0.95, ZF - 0.12, ZF, 'liso', 0x6b5646);
  // dark awning
  inclinado(0.1, 5.65, 2.85, 0.15, 3.5, ZF, 'liso', 0x2f3032);
  caja(0.1, 5.65, 2.68, 2.87, 0.12, 0.17, 'liso', 0x252628);
  cuad([0.1, 2.85, 0.17], [0.1, 3.5, ZF], [0.1, 2.85, ZF], [0.1, 2.85, 0.17], 'liso', 0x252628);
  cuad([5.65, 2.85, 0.17], [5.65, 3.5, ZF], [5.65, 2.85, ZF], [5.65, 2.85, 0.17], 'liso', 0x252628);

  // ---------- Entrance: raised gate, ramp and railings ----------
  const RY = 0.9, RZ = -1.4, rampY = z => RY * (z - RZ) / (ZF - RZ);
  inclinado(5.75, 8.15, 0.02, RZ, RY, ZF, 'concreto', 0x9b968c);
  for (const x of [5.75, 8.15])
    cuad([x, 0, RZ], [x, 0, ZF], [x, RY, ZF], [x, 0.02, RZ], 'concreto', x < 6 ? 0x8f9196 : 0xa9a49a);
  pano('frente', 5.8, 8.1, RY, 3.38, ZF - 0.015, 'liso', 0x5a544b);
  for (let i = 0; i <= 20; i++) {
    const x = 5.88 + i * 0.107;
    caja(x - 0.022, x + 0.022, RY, 3.3, ZF - 0.06, ZF, 'metal', GATE);
  }
  for (const x of [5.82, 6.95, 8.08]) caja(x - 0.05, x + 0.05, RY, 3.38, ZF - 0.09, ZF, 'metal', GATE);
  for (const y of [RY + 0.03, 2.0, 3.28]) caja(5.8, 8.1, y, y + 0.1, ZF - 0.08, ZF, 'metal', GATE);
  for (const x of [5.8, 8.1]) {
    for (let i = 0; i < 5; i++) {
      const z = RZ + 0.05 + i * 0.65;
      caja(x - 0.025, x + 0.025, 0, rampY(z) + 1.0, z - 0.025, z + 0.025, 'metal', BLACK);
    }
    for (const h of [0.35, 0.66, 0.97]) {
      const a = rampY(RZ) + h, b = rampY(ZF) + h;
      cuad([x, a, RZ], [x, b, ZF], [x, b + 0.06, ZF], [x, a + 0.06, RZ], 'metal', BLACK);
      cuad([x - 0.03, a + 0.06, RZ], [x + 0.03, a + 0.06, RZ], [x + 0.03, b + 0.06, ZF], [x - 0.03, b + 0.06, ZF], 'metal', BLACK);
    }
  }

  // ---------- White ground floor under the projection ----------
  caja(8.16, 14.0, 0, 0.14, 0.1, ZF, 'ladrillo', 0x98654c);
  ventana('frente', 8.6, 10.4, 0.8, 2.75, ZF, {vidrio: 0x4b5355, marco: 0xe8e5de, nx: 3, ny: 2});
  baranda('frente', 8.6, 10.4, 0.8, ZF - 0.09, {alto: 1.9, color: 0xe8e5de, cada: 0.18});
  caja(8.55, 10.45, 0.7, 0.81, ZF - 0.14, ZF, 'liso', 0xe8e5de);
  pano('frente', 11.95, 11.98, 0.14, 3.3, ZF - 0.012, 'liso', 0xb1ada4);

  // ---------- Left side facade ----------
  const XL = 0.1;
  pano('izq', 6.95, 9.7, F2, H, XL - 0.012, 'liso', YELLOW);
  pano('izq', ZF, 1.6, F2, H, XL - 0.012, 'concreto', STONE);
  pano('izq', 1.75, 4.9, 3.75, H, XL - 0.012, 'liso', 0xd9d1bc);
  pano('izq', 9.85, 12.3, 3.75, H, XL - 0.012, 'liso', 0xd9d1bc);
  pano('izq', ZF, 12.4, 6.05, 6.15, XL - 0.022, 'concreto', 0xb0a388);
  for (const f of [[4.15, 5.65], [6.75, 8.45]]) {
    ventana('izq', 1.9, 4.75, f[0], f[1], XL - 0.012, {vidrio: GLASS, marco: 0x65625c, saliente: 0.05, nx: 5, ny: 2});
    ventana('izq', 10.0, 12.15, f[0], f[1], XL - 0.012, {vidrio: GLASS, marco: 0x65625c, saliente: 0.05, nx: 4, ny: 2});
  }
  ventana('izq', 5.6, 6.6, 7.2, 8.4, XL - 0.012, {vidrio: GLASS, marco: 0x65625c, saliente: 0.05, nx: 2, ny: 1});
  // bakery side: dark glazing, band and yellow signs
  pano('izq', ZF, 12.4, 0, 3.0, XL - 0.012, 'liso', 0x353330);
  rejilla(1.6, 12.1, 0.55, 2.55, 6, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, XL - 0.012, {vidrio: 0x46504c, marco: DARK, saliente: 0.05, nx: 2, ny: 1});
  }, {margenX: 0.08, margenY: 0});
  aviso('izq', 1.5, 5.1, 2.98, 3.72, 0.05, 'San Martius', {fondo: 0xe0a02c, tinta: 0x2a1a12});
  aviso('izq', 5.3, 8.9, 2.98, 3.72, 0.05, 'San Martius', {fondo: 0xe0a02c, tinta: 0x2a1a12});

  // ---------- Back facade and rear courtyard ----------
  for (const y of [1.0, 4.2, 6.9]) {
    ventana('fondo', 1.0, 2.8, y, y + 1.4, 12.4, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
    ventana('fondo', 4.2, 6.0, y, y + 1.4, 12.4, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
    ventana('fondo', 12.4, 14.6, y, y + 1.4, 12.4, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
    if (y > 2) ventana('fondo', 8.2, 10.4, y, y + 1.4, 9.7, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  }
  pano('fondo', 8.7, 9.7, 0, 2.2, 9.72, 'metal', 0x6d6a63);

  // ---------- Right side: blank party wall with slab lines ----------
  for (const y of [3.35, 6.1]) pano('der', 2.05, 12.4, y, y + 0.12, 16.112, 'concreto', 0xa59a82);
}
