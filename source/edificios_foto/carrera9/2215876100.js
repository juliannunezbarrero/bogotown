export const medidas = { ancho: 8.9, fondo: 44.7, alto: 5.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8a4f3e, WHITE = 0xdcdcd8, ROOF = 0x8b8984, GLASS = 0x33424c;
  const FRAME = 0xe4e4e0, GREY = 0x8d8d89, CREAM = 0xd6d5c6;
  const X0 = 1.1, X1 = 8.6, Z0 = 1.5, Z1 = 44.2, H = 2.75;
  const R0 = 0.65, R1 = 8.86, RB = 0.95, ZF = 0.66, ZM = 40.2, ZB = 44.5;
  const FT = 3.4, XM = 4.9, RIDGE = 4.45;

  // Long single-storey volume and concrete plinth
  caja(X0, X1, 0, H, Z0, Z1, 'ladrillo', BRICK);
  caja(X0 - 0.06, X1 + 0.06, 0, 0.22, Z0 - 0.06, Z1 + 0.06, 'concreto', GREY);

  // Deep white fascia / overhanging eaves, following the step at the back
  caja(R0, R1, H - 0.05, FT, ZF, ZM, 'liso', WHITE);
  caja(RB, R1, H - 0.05, FT, ZM, ZB, 'liso', WHITE);
  // Dark metal flashing on top of the fascia
  caja(R0, R1, FT, FT + 0.07, ZF, ZM, 'metal', 0x77797a);
  caja(RB, R1, FT, FT + 0.07, ZM, ZB, 'metal', 0x77797a);

  // Low gabled roof, ridge running front to back
  const E = FT + 0.07, L = R0 + 0.35, R = R1 - 0.3, G0 = ZF + 0.3, G1 = ZB - 0.25;
  cuad([L, E, G0], [L, E, G1], [XM, RIDGE, G1], [XM, RIDGE, G0], 'concreto', ROOF);
  cuad([R, E, G0], [XM, RIDGE, G0], [XM, RIDGE, G1], [R, E, G1], 'concreto', ROOF);
  for (const z of [G0, G1]) {
    cuad([XM, E, z], [R, E, z], [XM, RIDGE, z], [L, E, z], 'liso', 0xa39c92);
  }
  caja(XM - 0.12, XM + 0.12, RIDGE - 0.08, RIDGE + 0.06, G0, G1, 'metal', 0x747570);

  // Roof sheet seams
  for (let i = 1; i < 21; i++) {
    const z = G0 + (G1 - G0) * i / 21;
    cuad([L, E + 0.02, z - 0.04], [L, E + 0.02, z + 0.04], [XM, RIDGE + 0.02, z + 0.04], [XM, RIDGE + 0.02, z - 0.04], 'metal', 0x767570);
    cuad([R, E + 0.02, z - 0.04], [XM, RIDGE + 0.02, z - 0.04], [XM, RIDGE + 0.02, z + 0.04], [R, E + 0.02, z + 0.04], 'metal', 0x767570);
  }

  // Pale pyramidal lantern above the roof
  const a = 2.0, b = 4.6, c = 7.0, d = 9.6, yb = 4.55, yt = 5.68;
  const mx = (a + b) / 2, mz = (c + d) / 2, top = [mx, yt, mz];
  caja(a + 0.15, b - 0.15, FT, yb, c + 0.15, d - 0.15, 'liso', CREAM);
  caja(a, b, yb - 0.1, yb, c, d, 'liso', WHITE);
  cuad([mx, yb, c], [b, yb, c], top, [a, yb, c], 'liso', CREAM);
  cuad([mx, yb, d], [b, yb, d], top, [a, yb, d], 'liso', CREAM);
  cuad([a, yb, mz], [a, yb, d], top, [a, yb, c], 'liso', 0xc9c8ba);
  cuad([b, yb, mz], [b, yb, d], top, [b, yb, c], 'liso', 0xc9c8ba);

  // Front facade: glazed bays with a central entrance under the eaves
  ventana('frente', 1.35, 3.75, 0.85, 2.55, Z0, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 2});
  ventana('frente', 4.05, 5.65, 0.22, 2.55, Z0, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 2});
  ventana('frente', 5.95, 8.35, 0.85, 2.55, Z0, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 2});
  caja(1.3, 3.8, 0.75, 0.85, Z0 - 0.1, Z0, 'concreto', WHITE);
  caja(5.9, 8.4, 0.75, 0.85, Z0 - 0.1, Z0, 'concreto', WHITE);
  caja(3.9, 5.8, 0, 0.14, 0.8, Z0, 'concreto', GREY);

  // Slim white posts carrying the front overhang
  for (const x of [1.1, 3.8, 5.75, 8.45]) {
    caja(x, x + 0.15, 0, H, 0.8, 0.95, 'liso', WHITE);
  }

  // Side facades: repeated window bays separated by white pilasters
  const n = 14, step = (Z1 - Z0) / n;
  for (let i = 0; i < n; i++) {
    const s = Z0 + i * step, w0 = s + 0.35, w1 = s + step - 0.35;
    ventana('izq', w0, w1, 0.95, 2.55, X0, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 2});
    caja(X0 - 0.09, X0, 0.86, 0.95, w0 - 0.05, w1 + 0.05, 'concreto', WHITE);
    if (i === 4 || i === 10) {
      ventana('der', w0 + 0.4, w1 - 0.4, 0.22, 2.55, X1, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 2});
    } else {
      ventana('der', w0, w1, 0.95, 2.55, X1, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 2});
      caja(X1, X1 + 0.09, 0.86, 0.95, w0 - 0.05, w1 + 0.05, 'concreto', WHITE);
    }
  }
  for (let i = 0; i <= n; i++) {
    const z = Math.min(Z1 - 0.2, Math.max(Z0, Z0 + i * step - 0.1));
    caja(X0 - 0.1, X0, 0, H, z, z + 0.2, 'liso', WHITE);
    caja(X1, X1 + 0.1, 0, H, z, z + 0.2, 'liso', WHITE);
  }

  // Back facade: two windows and a service door
  ventana('fondo', 1.5, 3.7, 1.0, 2.5, Z1, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 2});
  ventana('fondo', 6.0, 8.2, 1.0, 2.5, Z1, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 2});
  caja(4.35, 5.35, 0, 2.3, Z1, Z1 + 0.07, 'metal', 0x37589a);
}
