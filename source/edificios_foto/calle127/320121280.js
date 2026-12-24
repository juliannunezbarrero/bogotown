export const medidas = { ancho: 50.5, fondo: 25.6, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 50.5, D = 25.6;
  const LADR = 0xa4694c, LADR2 = 0x965d43, TEJA = 0xa5493f, BLANCO = 0xd9d3c6;
  const MURO = 0x8b8375, BARRO = 0xa8694a, BARRO2 = 0x8f5640, CANA = 0x81776a;
  const VID = 0x39464c, MARCO = 0xe4e0d6, OSC = 0x3b332c;

  // ---------- plot base and perimeter walls ----------
  caja(0.1, W - 0.1, 0, 0.1, 0.2, D - 0.1, 'concreto', 0x7d7a6c);
  caja(0.1, W - 0.1, 0, 1.25, 0.15, 0.45, 'concreto', MURO);
  caja(0.1, W - 0.1, 0, 0.22, 0.09, 0.16, 'concreto', 0x6d675c);
  caja(0.1, 0.4, 0, 2.7, 0.45, D - 0.1, 'ladrillo', LADR2);
  caja(W - 0.4, W - 0.1, 0, 2.7, 0.45, D - 0.1, 'ladrillo', LADR2);
  caja(0.4, W - 0.4, 0, 2.7, D - 0.4, D - 0.1, 'ladrillo', LADR2);
  caja(0.05, 0.45, 2.7, 2.8, 0.45, D - 0.05, 'concreto', MURO);
  caja(W - 0.45, W - 0.05, 2.7, 2.8, 0.45, D - 0.05, 'concreto', MURO);
  caja(0.45, W - 0.45, 2.7, 2.8, D - 0.45, D - 0.05, 'concreto', MURO);

  // clay tile coping on the front wall
  caja(0.05, W - 0.05, 1.25, 1.33, 0.02, 0.5, 'liso', BARRO2);
  const nT = 168, pT = (W - 0.2) / nT;
  for (let i = 0; i < nT; i++) {
    const x = 0.1 + i * pT;
    const c = i % 5 === 2 ? 0xb87d5c : (i % 3 === 0 ? BARRO2 : BARRO);
    caja(x + 0.04, x + pT - 0.04, 1.3, 1.46, -0.06, 0.32, 'liso', c);
  }

  // woven cane fence above the coping
  caja(0.1, W - 0.1, 1.33, 2.85, 0.32, 0.42, 'liso', 0x5b5348);
  const nC = 12, hC = 1.38 / nC;
  for (let j = 0; j < nC; j++) {
    const y = 1.47 + j * hC;
    const c = [CANA, 0x6d6458, 0x92877a, 0x766b5d][j % 4];
    caja(0.1, W - 0.1, y + 0.012, y + hC - 0.012, 0.265 + (j % 2) * 0.015, 0.33, 'liso', c);
  }
  for (let i = 0; i <= 20; i++) {
    const x = 0.1 + i * (W - 0.28) / 20;
    caja(x, x + 0.08, 1.33, 2.95, 0.22, 0.4, 'liso', 0x4b4137);
  }

  // ---------- row of brick houses with pitched red roofs ----------
  const N = 5, X0 = 2.5, U = 9.1;
  const frentes = [9, 8, 7.4, 8, 8.8];
  const EAVE = 4.5, RIDGE = 6.8, F = 0.25;

  for (let i = 0; i < N; i++) {
    const a = X0 + i * U, b = a + U;
    const zf = frentes[i], zb = zf + 12, zr = zf + 6;
    const zA = zf - 0.4, zB = zb + 0.4;
    const m = i % 2 === 1;
    const px = (u, w) => m ? [b - u - w, b - u] : [a + u, a + u + w];
    const yR = z => EAVE + (z - zA) / (zr - zA) * (RIDGE - EAVE);

    caja(a + F, b - F, 0, 4.6, zf, zb, 'ladrillo', LADR);

    // roof planes and tile ribs
    cuad([a + F, EAVE, zA], [b - F, EAVE, zA], [b - F, RIDGE, zr], [a + F, RIDGE, zr], 'liso', TEJA);
    cuad([a + F, RIDGE, zr], [b - F, RIDGE, zr], [b - F, EAVE, zB], [a + F, EAVE, zB], 'liso', TEJA);
    for (let k = 1; k < 18; k++) {
      const x = a + F + k * (U - 2 * F) / 18;
      cuad([x - 0.05, EAVE + 0.03, zA], [x + 0.05, EAVE + 0.03, zA],
           [x + 0.05, RIDGE + 0.03, zr], [x - 0.05, RIDGE + 0.03, zr], 'liso', 0x8d3c35);
    }
    caja(a + F, b - F, RIDGE - 0.08, RIDGE + 0.1, zr - 0.14, zr + 0.14, 'liso', 0x8d3c35);
    caja(a + F, b - F, EAVE - 0.16, EAVE + 0.02, zA - 0.08, zf + 0.02, 'liso', BLANCO);
    caja(a + F, b - F, EAVE - 0.16, EAVE + 0.02, zb - 0.02, zB + 0.08, 'liso', BLANCO);

    // sloping party walls with pale coping, rising above the roof
    const e = EAVE + 0.35, r = RIDGE + 0.35, z0 = zf - 0.6, z1 = zb + 0.6;
    for (const [p, q] of [[a, a + F], [b - F, b]]) {
      for (const x of [p, q]) {
        cuad([x, 0, z0], [x, 0, zr], [x, r, zr], [x, e, z0], 'ladrillo', LADR2);
        cuad([x, 0, zr], [x, 0, z1], [x, e, z1], [x, r, zr], 'ladrillo', LADR2);
        cuad([x, e - 0.2, z0], [x, r - 0.2, zr], [x, r + 0.03, zr], [x, e + 0.03, z0], 'liso', BLANCO);
        cuad([x, r - 0.2, zr], [x, e - 0.2, z1], [x, e + 0.03, z1], [x, r + 0.03, zr], 'liso', BLANCO);
      }
      pano('frente', p, q, 0, e, z0, 'ladrillo', LADR2);
      pano('fondo', p, q, 0, e, z1, 'ladrillo', LADR2);
      cuad([p, e + 0.03, z0], [q, e + 0.03, z0], [q, r + 0.03, zr], [p, r + 0.03, zr], 'liso', BLANCO);
      cuad([p, r + 0.03, zr], [q, r + 0.03, zr], [q, e + 0.03, z1], [p, e + 0.03, z1], 'liso', BLANCO);
    }

    // dormer with a dark window
    const [d0, d1] = px(1.1, 2.9);
    caja(d0, d1, 4.6, 6.25, zf + 1.5, zf + 4.8, 'liso', 0xb0564a);
    caja(d0 - 0.12, d1 + 0.12, 6.25, 6.37, zf + 1.3, zf + 4.95, 'liso', BLANCO);
    ventana('frente', d0 + 0.2, d1 - 0.2, 5.25, 6.12, zf + 1.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

    // skylight lying on the slope
    const [s0, s1] = px(5.3, 1.9);
    const zs0 = zf + 1.8, zs1 = zf + 4.1;
    cuad([s0 - 0.1, yR(zs0 - 0.1) + 0.05, zs0 - 0.1], [s1 + 0.1, yR(zs0 - 0.1) + 0.05, zs0 - 0.1],
         [s1 + 0.1, yR(zs1 + 0.1) + 0.05, zs1 + 0.1], [s0 - 0.1, yR(zs1 + 0.1) + 0.05, zs1 + 0.1], 'metal', BLANCO);
    for (let k = 0; k < 2; k++) {
      const w = (s1 - s0) / 2, g0 = s0 + k * w + 0.04, g1 = s0 + (k + 1) * w - 0.04;
      cuad([g0, yR(zs0) + 0.09, zs0], [g1, yR(zs0) + 0.09, zs0],
           [g1, yR(zs1) + 0.09, zs1], [g0, yR(zs1) + 0.09, zs1], 'vidrio', VID);
    }

    // brick chimney
    const [c0, c1] = px(7.5, 0.9);
    caja(c0, c1, 4.6, 7.7, zr + 0.4, zr + 1.2, 'ladrillo', LADR);
    caja(c0 - 0.08, c1 + 0.08, 7.7, 7.85, zr + 0.32, zr + 1.28, 'concreto', 0xa9a294);

    // projecting brick bay, glazed on the upper floor
    const [q0, q1] = px(0.7, 3.5);
    caja(q0, q1, 0, 4.1, zf - 1.3, zf, 'ladrillo', LADR);
    caja(q0 - 0.1, q1 + 0.1, 4.1, 4.28, zf - 1.42, zf, 'liso', BLANCO);
    ventana('frente', q0 + 0.35, q1 - 0.35, 2.75, 3.95, zf - 1.3, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('frente', q0 + 0.35, q1 - 0.35, 0.5, 2.2, zf - 1.3, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('izq', zf - 1.1, zf - 0.2, 2.75, 3.95, q0, {vidrio: VID, marco: MARCO});
    ventana('der', zf - 1.1, zf - 0.2, 2.75, 3.95, q1, {vidrio: VID, marco: MARCO});

    // upper windows and entrance
    const [w0, w1] = px(4.7, 1.7), [v0, v1] = px(6.8, 1.6);
    ventana('frente', w0, w1, 2.85, 4.1, zf, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', v0, v1, 2.85, 4.1, zf, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', v0, v1, 0.9, 2.2, zf, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    caja(w0 + 0.3, w1 - 0.3, 0.1, 2.25, zf - 0.06, zf + 0.02, 'liso', 0x6a432d);
    caja(w0, w1, 2.35, 2.5, zf - 0.8, zf + 0.02, 'concreto', 0xa9a294);
    caja(a + F, b - F, 2.55, 2.68, zf - 0.05, zf + 0.02, 'concreto', 0xb3aa9a);

    // rear facade
    rejilla(a + 0.7, b - 0.7, 2.8, 4.15, 3, 1, (r0, r1, y0, y1) => {
      ventana('fondo', r0, r1, y0, y1, zb, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.4, margenY: 0.05});
    ventana('fondo', a + 1.1, a + 4.3, 0.2, 2.3, zb, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', a + 5.6, a + 7.6, 0.9, 2.2, zb, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    caja(a + F, b - F, 2.5, 2.63, zb - 0.02, zb + 0.05, 'concreto', 0xb3aa9a);
  }

  // small windows in the two exposed end walls
  const xi = X0, xd = X0 + N * U;
  for (const dz of [2.5, 8]) {
    ventana('izq', frentes[0] + dz, frentes[0] + dz + 1.2, 2.9, 4.0, xi, {vidrio: VID, marco: MARCO});
    ventana('der', frentes[N - 1] + dz, frentes[N - 1] + dz + 1.2, 2.9, 4.0, xd, {vidrio: VID, marco: MARCO});
  }

  // paved paths from the wall to each entrance
  for (let i = 0; i < N; i++) {
    const c = X0 + i * U + (i % 2 === 1 ? U - 5.55 : 5.55);
    caja(c - 0.7, c + 0.7, 0.08, 0.15, 0.45, frentes[i], 'concreto', 0xa39b8c);
    caja(c - 0.7, c + 0.7, 0.1, 0.22, frentes[i] - 0.9, frentes[i], 'concreto', OSC + 0x303030);
  }
}
