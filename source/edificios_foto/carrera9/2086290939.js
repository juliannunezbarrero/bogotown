export const medidas = { ancho: 13.3, fondo: 11.1, alto: 5.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa26c4a, BRICK_D = 0x875539, WHITE = 0xdcdad4, RED = 0xb8343a;
  const BLACK = 0x232326, SHUT = 0x35302f, SHUT_L = 0x463f3d, ALU = 0xb4b6b6;
  const W = 9.9, H = 3.9, R = 0.18;
  const S0 = 1.17, S1 = 3.68, G0 = 6.04, G1 = 8.76, HO = 2.72;

  // ---- main single-storey volume ----
  caja(0.2, W, 0, 3.45, R, 10.95, 'liso', WHITE);
  techo(0.4, W - 0.2, 0.4, 10.75, 3.46, 'concreto', 0x8f8c86);
  // side and rear parapets
  caja(0.2, 0.4, 3.45, 3.7, 0.3, 10.95, 'liso', WHITE);
  caja(W - 0.2, W, 3.45, 3.7, 0.3, 10.95, 'liso', WHITE);
  caja(0.4, W - 0.2, 3.45, 3.7, 10.75, 10.95, 'liso', WHITE);

  // ---- brick street facade, with recessed openings ----
  caja(0, S0, 0, HO, 0, R, 'ladrillo', BRICK);
  caja(S1, G0, 0, HO, 0, R, 'ladrillo', BRICK);
  caja(G1, W, 0, HO, 0, R, 'ladrillo', BRICK);
  caja(0, W, HO, 3.72, 0, R, 'ladrillo', BRICK);
  caja(0, W, 3.45, 3.72, R, 0.3, 'ladrillo', BRICK);
  // projecting brick coping
  caja(0, W, 3.72, H, -0.05, 0.34, 'ladrillo', BRICK_D);
  // soldier course at the base
  const base = [[0, S0], [S1, G0], [G1, W]];
  for (const b of base) caja(b[0], b[1], 0, 0.22, -0.025, 0, 'ladrillo', BRICK_D);

  // ---- glazed shopfront ----
  caja(S0, S1, 0, 0.12, 0.01, R, 'concreto', 0xb9b5ac);
  ventana('frente', S0, S0 + 0.24, 0.12, HO, R, {vidrio: 0x4e5a58, marco: ALU, grosor: 0.04});
  ventana('frente', S0 + 0.24, S1, 0.12, HO, R, {vidrio: 0x4e5a58, marco: ALU, grosor: 0.05, nx: 2});
  const sm = (S0 + 0.24 + S1) / 2;
  caja(sm - 0.12, sm - 0.08, 1.0, 1.4, 0.08, R, 'metal', 0xd5d7d8);
  caja(sm + 0.08, sm + 0.12, 1.0, 1.4, 0.08, R, 'metal', 0xd5d7d8);

  // ---- roller shutter ----
  pano('frente', G0, G1, 0, HO, R - 0.01, 'metal', SHUT);
  const ns = 24, dy = (HO - 0.1) / ns;
  for (let i = 0; i < ns; i++) {
    const y = 0.1 + i * dy;
    caja(G0 + 0.06, G1 - 0.06, y, y + dy * 0.66, R - 0.04, R, 'metal', SHUT_L);
  }
  caja(G0, G0 + 0.06, 0, HO, R - 0.08, R, 'metal', BLACK);
  caja(G1 - 0.06, G1, 0, HO, R - 0.08, R, 'metal', BLACK);
  caja(G0 + 0.06, G1 - 0.06, 0, 0.1, R - 0.06, R, 'metal', BLACK);

  // ---- rental sign ----
  caja(4.17, 5.39, 2.84, 3.46, -0.03, 0, 'liso', 0xf0efec);
  aviso('frente', 4.19, 5.37, 3.15, 3.44, -0.04, 'SE ARRIENDA', {fondo: 0xf2f1ee, tinta: 0xc8262c});
  aviso('frente', 4.19, 5.37, 2.86, 3.15, -0.04, '301 638 61 68', {fondo: 0xf2f1ee, tinta: 0x25252b});

  // ---- meter / intercom boxes and number plate ----
  for (const y of [1.2, 1.56]) {
    caja(9.4, 9.68, y, y + 0.31, -0.04, 0, 'metal', 0xd2d0c8);
    pano('frente', 9.47, 9.61, y + 0.08, y + 0.24, -0.05, 'liso', 0x3a3c3d);
  }
  caja(9.28, 9.6, 2.04, 2.18, -0.02, 0, 'liso', 0x3c6b4a);

  // ---- razor wire coils on the coping ----
  const nc = 30, seg = 8, r = 0.16, cw = (W - 0.4) / nc;
  for (let i = 0; i < nc; i++) {
    const x0 = 0.2 + i * cw;
    for (let k = 0; k < seg; k++) {
      const a = k * 2 * Math.PI / seg, b = (k + 1) * 2 * Math.PI / seg;
      const xa = x0 + cw * k / seg - r * Math.sin(a), xb = x0 + cw * (k + 1) / seg - r * Math.sin(b);
      const ya = H + r - r * Math.cos(a), yb = H + r - r * Math.cos(b);
      const za = 0.15 + 0.08 * Math.sin(a), zb = 0.15 + 0.08 * Math.sin(b);
      cuad([xa, ya, za], [xb, yb, zb], [xb, yb + 0.014, zb], [xa, ya + 0.014, za], 'metal', 0x9a9c9c);
    }
  }

  // ---- satellite dish ----
  const dx = 7.7, dyc = 4.6, dz = 0.02, dr = 0.4;
  caja(dx - 0.12, dx + 0.12, H, H + 0.04, 0.02, 0.26, 'metal', 0x77797a);
  caja(dx - 0.025, dx + 0.025, H, 4.62, 0.12, 0.17, 'metal', 0x77797a);
  const rim = (k) => {
    const a = k * Math.PI / 6;
    const u = dr * Math.cos(a), v = dr * Math.sin(a);
    return [dx + u * 0.95, dyc + v * 0.95, dz + v * 0.25 - u * 0.2];
  };
  const hub = [dx, dyc, 0.13];
  for (let k = 0; k < 12; k += 2) cuad(hub, rim(k), rim(k + 1), rim(k + 2), 'metal', 0x4b4949);
  cuad([dx - 0.015, dyc - 0.36, -0.07], [dx + 0.015, dyc - 0.36, -0.07], [dx + 0.015, dyc, -0.32], [dx - 0.015, dyc, -0.32], 'metal', 0x606264);
  caja(dx - 0.04, dx + 0.04, dyc - 0.04, dyc + 0.04, -0.36, -0.29, 'metal', 0x606264);

  // ---- right side: white party wall, red base, folded black gate ----
  pano('der', 0.3, 10.95, 0, 0.95, W + 0.012, 'liso', RED);
  caja(W, W + 0.05, 0, 3.55, 0.02, 0.12, 'metal', BLACK);
  caja(W, W + 0.05, 0.1, 3.1, 0.12, 2.6, 'metal', BLACK);
  const gs = 10;
  for (let i = 0; i < gs; i++) {
    const y = 0.14 + i * 0.295;
    const red = i === 5 || i === 6;
    caja(W + 0.05, W + 0.085, y, y + 0.255, 0.14, 2.58, 'metal', red ? RED : 0x2d2d30);
  }
  // white service door further along the passage
  caja(W, W + 0.04, 0, 2.2, 4.3, 5.25, 'metal', 0xc9c8c3);
  caja(W + 0.04, W + 0.08, 1.0, 1.12, 4.4, 4.48, 'metal', 0x55575a);

  // ---- low rear lean-to in the yard ----
  caja(W, 13.1, 0, 2.6, 8.6, 10.95, 'liso', WHITE);
  pano('frente', W, 13.1, 0, 0.95, 8.588, 'liso', RED);
  caja(10.5, 12.5, 0, 2.2, 8.55, 8.6, 'metal', 0x5b5653);
  inclinado(W, 13.1, 2.62, 8.3, 3.0, 10.95, 'metal', 0xc4c6c5);
  cuad([13.1, 2.6, 8.6], [13.1, 2.6, 10.95], [13.1, 3.0, 10.95], [13.1, 2.66, 8.6], 'liso', WHITE);
  pano('fondo', W, 13.1, 2.6, 3.0, 10.95, 'liso', WHITE);

  // ---- back facade ----
  ventana('fondo', 1.6, 3.2, 1.1, 2.4, 10.95, {vidrio: 0x46525a, marco: 0x8d8f90, nx: 2});
  ventana('fondo', 6.6, 8.2, 1.1, 2.4, 10.95, {vidrio: 0x46525a, marco: 0x8d8f90, nx: 2});
  caja(4.4, 5.35, 0, 2.15, 10.95, 10.99, 'metal', 0x6a6460);

  // ---- roof: skylight and drain upstand ----
  caja(4.0, 6.0, 3.45, 3.62, 5.0, 6.6, 'concreto', 0xa3a099);
  techo(4.1, 5.9, 5.1, 6.5, 3.635, 'vidrio', 0x7f949b);
  caja(8.6, 8.8, 3.45, 3.8, 8.4, 8.6, 'metal', 0x8b8d8e);
}
