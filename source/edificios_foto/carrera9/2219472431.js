export const medidas = { ancho: 15.8, fondo: 22.6, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa2603f, BR2 = 0x8a4d33, CREMA = 0xc9bda3, VID = 0x37424a, MAR = 0x25282a, TEJA = 0x7d4a38, GRIS = 0x8b8983;
  const X0 = 0.2, X1 = 15.6, ZF = 22.4;
  const H0 = 2.7, HP = 2.68, N = 4;
  const TOP = 3.0 + N * HP; // 13.72

  // --- massing ---
  caja(X0, X1, 0, H0, 0.25, ZF, 'ladrillo', BR);          // recessed ground floor
  caja(X0, X1, H0, TOP, 0, ZF, 'ladrillo', BR);           // upper floors
  caja(X0 + 0.02, X1 - 0.02, 0, 0.3, 0.17, 0.3, 'concreto', GRIS); // plinth
  caja(X0 - 0.06, X1 + 0.06, H0 - 0.1, H0 + 0.28, -0.12, 0.3, 'ladrillo', BR2); // brick band

  // projecting bay at the right end
  const BX0 = 12.9, BZ = -0.5;
  caja(BX0, X1, H0, TOP, BZ, 0.05, 'ladrillo', BR);
  caja(BX0 - 0.06, X1 + 0.06, H0 - 0.1, H0 + 0.28, BZ - 0.1, 0.05, 'ladrillo', BR2);

  // --- ground floor: slit windows and dark door ---
  const slits = [2.0, 3.2, 4.9, 6.1, 7.2, 11.4, 14.5];
  for (const s of slits) {
    ventana('frente', s - 0.16, s + 0.16, 1.3, 2.25, 0.25, {vidrio: 0x1d2225, marco: 0x3a2a22, grosor: 0.04, saliente: 0.03});
  }
  caja(9.1, 10.6, 0, 2.45, 0.16, 0.27, 'metal', 0x202524);
  for (let i = 0; i < 5; i++) {
    const a = 9.2 + i * 0.29;
    caja(a, a + 0.05, 0.1, 2.35, 0.12, 0.17, 'metal', 0x343b39);
  }
  caja(9.0, 10.7, 2.42, 2.55, 0.1, 0.27, 'concreto', CREMA);

  // --- upper floors ---
  const vanos = [[1.4, 3.4, 3], [6.3, 7.8, 2], [8.9, 10.9, 3]];
  for (let k = 0; k < N; k++) {
    const y = 3.0 + k * HP, s = y + 0.7, t = y + 2.35;
    // main facade
    for (const [a, b, n] of vanos) {
      ventana('frente', a, b, s, t, 0, {vidrio: VID, marco: MAR, nx: n, ny: 1});
      caja(a - 0.08, b + 0.08, s - 0.14, s, -0.12, 0.02, 'concreto', CREMA);
      caja(a - 0.08, b + 0.08, t, t + 0.18, -0.05, 0.02, 'ladrillo', BR2);
      baranda('frente', a, b, s, -0.1, {alto: 0.55, color: MAR, cada: 0.2});
    }
    // bay with pale slab and railing
    ventana('frente', 13.2, 15.3, y + 0.45, t, BZ, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
    caja(BX0, X1, y + 0.2, y + 0.45, BZ - 0.3, BZ + 0.02, 'concreto', CREMA);
    baranda('frente', BX0 + 0.05, X1 - 0.05, y + 0.45, BZ - 0.26, {alto: 0.85, color: MAR, cada: 0.17});
    baranda('izq', BZ - 0.26, BZ, y + 0.45, BX0 + 0.05, {alto: 0.85, color: MAR, cada: 0.13});
    baranda('der', BZ - 0.26, BZ, y + 0.45, X1 - 0.05, {alto: 0.85, color: MAR, cada: 0.13});

    // right side
    for (const [a, b] of [[1.6, 3.4], [6.0, 7.8], [10.4, 11.6], [14.2, 16.0], [18.8, 20.6]]) {
      ventana('der', a, b, s, t, X1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
      caja(X1 - 0.02, X1 + 0.1, s - 0.14, s, a - 0.08, b + 0.08, 'concreto', CREMA);
    }
    // left side, quieter
    for (const [a, b] of [[3.0, 4.4], [10.6, 11.6], [17.6, 19.0]]) {
      ventana('izq', a, b, s, t, X0, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
      caja(X0 - 0.1, X0 + 0.02, s - 0.14, s, a - 0.08, b + 0.08, 'concreto', CREMA);
    }
    // back
    for (const [a, b, n] of [[1.4, 3.4, 3], [5.0, 6.4, 2], [9.4, 10.8, 2], [12.4, 14.4, 3]]) {
      ventana('fondo', a, b, s, t, ZF, {vidrio: VID, marco: MAR, nx: n, ny: 1});
      caja(a - 0.08, b + 0.08, s - 0.14, s, ZF - 0.02, ZF + 0.1, 'concreto', CREMA);
    }
  }

  // ground floor side and rear openings
  for (const z of [2.5, 6.9, 11, 15.1, 19.7]) {
    ventana('der', z - 0.16, z + 0.16, 1.3, 2.25, X1, {vidrio: 0x1d2225, marco: 0x3a2a22, grosor: 0.04});
  }
  caja(7.2, 8.4, 0, 2.2, ZF - 0.02, ZF + 0.06, 'metal', 0x202524);
  for (const x of [2.4, 5.7, 10.1, 13.4]) {
    ventana('fondo', x - 0.5, x + 0.5, 1.4, 2.2, ZF, {vidrio: VID, marco: MAR});
  }

  // --- parapet and coping ---
  const P = TOP + 0.55;
  caja(X0, X1, TOP, P, 0, 0.2, 'ladrillo', BR);
  caja(BX0, X1, TOP, P, BZ, 0.02, 'ladrillo', BR);
  caja(X0, X1, TOP, P, ZF - 0.2, ZF, 'ladrillo', BR);
  caja(X0, X0 + 0.2, TOP, P, 0.2, ZF - 0.2, 'ladrillo', BR);
  caja(X1 - 0.2, X1, TOP, P, 0.2, ZF - 0.2, 'ladrillo', BR);
  caja(0, BX0, P, P + 0.12, -0.1, 0.28, 'concreto', CREMA);
  caja(BX0 - 0.08, 15.8, P, P + 0.12, BZ - 0.1, 0.28, 'concreto', CREMA);
  caja(0, 15.8, P, P + 0.12, ZF - 0.28, 22.6, 'concreto', CREMA);
  caja(0, 0.48, P, P + 0.12, 0.28, ZF - 0.28, 'concreto', CREMA);
  caja(15.32, 15.8, P, P + 0.12, 0.28, ZF - 0.28, 'concreto', CREMA);
  techo(X0 + 0.2, X1 - 0.2, 0.2, ZF - 0.2, TOP + 0.03, 'concreto', GRIS);

  // --- pitched attic with brick gables ---
  const A0 = 0.6, A1 = 15.2, ZA = 2.6, ZB = 14.6, R0 = 8.2, R1 = 9.0, E = TOP + 0.6, R = 16.1;
  caja(A0, A1, TOP, E, ZA, ZB, 'ladrillo', BR);
  inclinado(A0, A1, E, ZA, R, R0, 'liso', TEJA);
  inclinado(A0, A1, E, ZB, R, R1, 'liso', TEJA);
  techo(A0, A1, R0, R1, R, 'liso', TEJA);
  for (const x of [A0, A1]) {
    cuad([x, E, ZA], [x, E, ZB], [x, R, R1], [x, R, R0], 'ladrillo', BR);
  }
  ventana('izq', 8.1, 9.1, E + 0.3, E + 1.1, A0, {vidrio: VID, marco: MAR});
  ventana('der', 8.1, 9.1, E + 0.3, E + 1.1, A1, {vidrio: VID, marco: MAR});

  // --- chimneys ---
  for (const [x, z] of [[13.7, 4.2], [1.0, 6.4], [13.7, 11.4]]) {
    caja(x, x + 1.1, TOP, 16.45, z, z + 0.8, 'ladrillo', BR);
    caja(x - 0.1, x + 1.2, 16.45, 16.6, z - 0.1, z + 0.9, 'ladrillo', BR2);
    caja(x + 0.15, x + 0.95, 16.6, 16.9, z + 0.15, z + 0.65, 'ladrillo', BR2);
  }

  // stair / lift housing at the back
  caja(6.2, 9.6, TOP, TOP + 2.3, 16.2, 19.6, 'ladrillo', BR);
  caja(6.1, 9.7, TOP + 2.3, TOP + 2.42, 16.1, 19.7, 'concreto', CREMA);
  caja(7.4, 8.3, TOP, TOP + 2.0, 19.58, 19.65, 'metal', 0x2c3130);
}
