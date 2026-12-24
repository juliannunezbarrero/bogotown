export const medidas = { ancho: 15.4, fondo: 31.0, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb9aa82, BEIGE2 = 0xb0a17a, BLANCO = 0xdedbd0, MARCO = 0x2b2623;
  const COPING = 0x5d5546, JUNTA = 0x8a7e60, VID = 0x8b999c, VIDC = 0xa9b0ac, ROOF = 0x8c8578;
  const S = [2.9, 5.65, 8.4, 11.1];      // sills
  const H = [4.65, 7.4, 10.15, 12.85];   // heads
  const T = 13.2, P = 14.0;              // terrace and parapet

  // window with uneven mullions
  const vent = (cara, a0, a1, y0, y1, p, cortes, col) => {
    const c = [0].concat(cortes, [1]);
    for (let i = 0; i < c.length - 1; i++) {
      ventana(cara, a0 + (a1 - a0) * c[i], a0 + (a1 - a0) * c[i + 1], y0, y1, p,
        { vidrio: col, marco: MARCO, grosor: 0.06, saliente: 0.05 });
    }
  };
  // parapet with dark coping
  const muro = (x0, x1, z0, z1) => {
    caja(x0, x1, T, P - 0.08, z0, z1, 'concreto', BEIGE);
    caja(x0 - 0.04, x1 + 0.04, P - 0.08, P, z0 - 0.04, z1 + 0.04, 'liso', COPING);
  };

  // ---------- FRONT BLOCK ----------
  const X0 = 1.7, X1 = 13.7, ZF = 11;
  // half-sunken base with recessed garage
  caja(X0, 5.3, 0, 1.9, 0.35, ZF, 'concreto', BEIGE2);
  caja(10.0, X1, 0, 1.9, 0.35, ZF, 'concreto', BEIGE2);
  caja(5.3, 10.0, 0, 1.9, 1.1, ZF, 'concreto', 0x4a4035);
  pano('frente', 5.35, 9.95, 0.02, 1.88, 1.07, 'liso', 0x3a2e25);
  for (let i = 0; i <= 23; i++) {
    const x = 5.35 + i * 0.196;
    caja(x, x + 0.05, 0.3, 1.88, 1.02, 1.08, 'liso', 0x54443a);
  }
  caja(5.35, 9.95, 0.25, 0.32, 1.0, 1.1, 'liso', 0x251d18);
  caja(5.35, 9.95, 1.0, 1.06, 1.0, 1.1, 'liso', 0x2b221c);
  pano('frente', 10.35, 11.5, 1.25, 1.8, 0.33, 'liso', 0x2a2723);

  // planter walls flanking the garage ramp
  const jardinera = (x0, x1) => {
    caja(x0, x1, 0, 0.85, -1.2, 0.4, 'concreto', BEIGE2);
    caja(x0, x1, 0.85, 0.97, -1.25, -0.95, 'concreto', 0x94866f);
    techo(x0 + 0.05, x1 - 0.05, -0.95, 0.34, 0.88, 'liso', 0x4d6636);
  };
  jardinera(X0, 5.2);
  jardinera(10.1, X1);

  // recessed core, on which the windows sit
  caja(X0 + 0.05, X1 - 0.15, 1.9, T, 0.15, ZF, 'concreto', BEIGE);
  // projecting spandrel bands
  const bandas = [[1.9, S[0]], [H[0], S[1]], [H[1], S[2]], [H[2], S[3]], [H[3], T]];
  for (const b of bandas) caja(X0, X1, b[0], b[1], 0, ZF, 'concreto', BEIGE);
  const pL = 5.95, pR = 9.0;
  for (let f = 0; f < 4; f++) {
    caja(pL, pR, S[f], H[f], 0, 0.3, 'concreto', BEIGE);
    caja(X0, X0 + 0.25, S[f], H[f], 0, ZF, 'concreto', BEIGE);
    caja(X1 - 0.3, X1, S[f], H[f], 1.3, ZF, 'concreto', BEIGE);
  }
  // white bands
  for (const y of [H[2], H[3]]) {
    caja(X0 - 0.02, X1 + 0.02, y + 0.02, y + 0.4, -0.02, ZF - 0.1, 'liso', BLANCO);
  }
  // construction joints
  for (const y of [5.0, 7.75]) {
    pano('frente', X0, X1, y, y + 0.03, -0.01, 'liso', JUNTA);
    pano('izq', 0, 7, y, y + 0.03, X0 - 0.01, 'liso', JUNTA);
    pano('der', 0, ZF, y, y + 0.03, X1 + 0.01, 'liso', JUNTA);
  }
  // parapet
  muro(X0, X1, 0, 0.18);
  muro(X0, X0 + 0.18, 0.18, ZF);
  muro(X1 - 0.18, X1, 0.18, ZF);
  // roof drain spouts
  caja(5.0, 5.1, 13.35, 13.45, -0.4, 0.05, 'metal', 0x4a443a);
  caja(9.6, 9.7, 13.35, 13.45, -0.4, 0.05, 'metal', 0x4a443a);

  // main facade windows
  const cL = [[0.17, 0.35, 0.49, 0.87], [0.37, 0.47, 0.87], [0.4, 0.5, 0.88], [0.3, 0.55, 0.88]];
  const cR = [[0.1, 0.48, 0.6], [0.1, 0.46, 0.57], [0.08, 0.46, 0.57], [0.11, 0.55, 0.68]];
  for (let f = 0; f < 4; f++) {
    const col = f === 0 ? VIDC : VID;
    vent('frente', X0 + 0.25, pL, S[f], H[f], 0.15, cL[f], col);
    vent('frente', pR, X1 - 0.15, S[f], H[f], 0.15, cR[f], col);
    // glass returning around the right corner
    vent('der', 0.15, 1.3, S[f], H[f], X1 - 0.15, [], col);
    // dark sills
    caja(X0 + 0.2, pL + 0.05, S[f] - 0.06, S[f] + 0.02, -0.06, 0.16, 'liso', MARCO);
    caja(pR - 0.05, X1 + 0.04, S[f] - 0.06, S[f] + 0.02, -0.06, 0.16, 'liso', MARCO);
  }
  // first floor security bars
  const rejas = (a0, a1, n) => {
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.012, x + 0.012, S[0], H[0], 0.05, 'metal', 0x3a3633);
    }
    for (const y of [S[0] + 0.35, H[0] - 0.35])
      pano('frente', a0, a1, y, y + 0.025, 0.045, 'metal', 0x3a3633);
  };
  rejas(X0 + 0.25, pL, 24);
  rejas(pR, X1 - 0.15, 27);

  // plates on the facade
  aviso('frente', 7.4, 7.75, 1.96, 2.12, -0.02, '7-95', { fondo: 0xe8e8e4, tinta: 0x1d3c78 });
  pano('frente', 2.9, 3.3, 4.76, 4.96, -0.02, 'liso', 0x1f6b43);
  pano('frente', 3.32, 3.44, 4.76, 4.96, -0.02, 'liso', 0xb8323a);
  pano('frente', 11.65, 12.05, 1.98, 2.6, -0.02, 'liso', 0x2b2927);

  // side windows of the front block
  for (let f = 0; f < 4; f++) {
    ventana('der', 3.4, 5.0, S[f] + 0.1, H[f], X1, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('der', 7.4, 9.4, S[f] + 0.1, H[f], X1, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('izq', 2.6, 4.8, S[f] + 0.1, H[f], X0, { vidrio: VID, marco: MARCO, nx: 2 });
  }

  // ---------- REAR BLOCK ----------
  const B0 = 1.2, B1 = 14.2, ZB = 30.8;
  caja(B0, B1, 0, T, ZF, ZB, 'concreto', BEIGE);
  muro(B0, B0 + 0.18, ZF, ZB);
  muro(B1 - 0.18, B1, ZF, ZB);
  muro(B0 + 0.18, B1 - 0.18, ZB - 0.18, ZB);
  for (const y of [H[2], H[3]])
    caja(B0 - 0.03, B1 + 0.03, y + 0.02, y + 0.4, ZF - 0.03, ZB + 0.03, 'liso', BLANCO);

  // left bays, stepped, with corner windows
  const bahiaIzq = (z0, z1) => {
    caja(0.1, 1.9, 0, T, z0, z1, 'concreto', BEIGE);
    for (const y of [H[2], H[3]])
      caja(0.07, 1.6, y + 0.02, y + 0.4, z0 - 0.03, z1 + 0.03, 'liso', BLANCO);
    muro(0.1, 0.28, z0, z1);
    muro(0.28, 1.7, z0, z0 + 0.18);
    muro(0.28, 1.2, z1 - 0.18, z1);
    for (let f = 0; f < 4; f++) {
      ventana('frente', 0.12, 1.5, S[f], H[f], z0, { vidrio: VID, marco: MARCO, nx: 2 });
      ventana('izq', z0 + 0.02, z0 + 2.4, S[f], H[f], 0.1, { vidrio: VID, marco: MARCO, nx: 3 });
      caja(0.04, 1.55, S[f] - 0.07, S[f], z0 - 0.07, z0 + 2.45, 'liso', MARCO);
    }
  };
  bahiaIzq(7.0, 12.0);
  bahiaIzq(17.5, 22.5);
  // building entrance on the left side
  caja(0.4, 1.3, 2.45, 2.6, 13.6, 16.0, 'concreto', BLANCO);
  ventana('izq', 14.0, 15.6, 0.05, 2.35, B0, { vidrio: 0x59666a, marco: MARCO, nx: 2 });

  // right bay
  caja(14.0, 15.3, 0, T, 14.5, 25.5, 'concreto', BEIGE);
  for (const y of [H[2], H[3]])
    caja(14.1, 15.33, y + 0.02, y + 0.4, 14.47, 25.53, 'liso', BLANCO);
  muro(15.12, 15.3, 14.5, 25.5);
  muro(14.2, 15.12, 14.5, 14.68);
  muro(14.2, 15.12, 25.32, 25.5);

  const op = n => ({ vidrio: VID, marco: MARCO, nx: n });
  for (let f = 0; f < 4; f++) {
    const y0 = S[f] + 0.55, y1 = H[f] - 0.05;
    // right side: ribbon and small windows
    ventana('der', 11.7, 13.7, S[f] + 0.1, H[f], B1, op(2));
    ventana('der', 14.9, 18.3, y0, y1, 15.3, op(4));
    ventana('der', 19.6, 21.0, y0, y1, 15.3, op(2));
    ventana('der', 22.4, 24.6, y0, y1, 15.3, op(3));
    ventana('der', 26.5, 27.8, y0, y1, B1, op(2));
    ventana('der', 28.7, 30.0, y0, y1, B1, op(2));
    // left side
    ventana('izq', 13.0, 14.6, S[f] + 0.1, H[f], B0, op(2));
    ventana('izq', 15.4, 16.8, y0, y1, B0, op(2));
    ventana('izq', 23.6, 25.6, S[f] + 0.1, H[f], B0, op(2));
    ventana('izq', 27.2, 29.6, S[f] + 0.1, H[f], B0, op(3));
    // back
    ventana('fondo', 1.9, 5.6, S[f], H[f], ZB, op(4));
    ventana('fondo', 6.9, 8.5, y0, y1, ZB, op(2));
    ventana('fondo', 9.8, 13.5, S[f], H[f], ZB, op(4));
  }

  // ---------- SET-BACK PENTHOUSE ----------
  const A0 = 2.9, A1 = 12.9, Z0 = 2.4, Z1 = 29.4, TA = 16.4;
  caja(A0, A1, T, TA - 0.12, Z0, Z1, 'concreto', BEIGE);
  caja(A0 - 0.2, A1 + 0.2, TA - 0.12, TA, Z0 - 0.25, Z1 + 0.2, 'liso', COPING);
  techo(A0, A1, Z0, Z1, TA + 0.01, 'concreto', ROOF);
  caja(A0 - 0.03, A1 + 0.03, 15.55, 15.9, Z0 - 0.03, Z1 + 0.03, 'liso', BLANCO);
  ventana('frente', 3.2, 6.4, 13.3, 15.5, Z0, op(4));
  ventana('frente', 8.6, 12.5, 13.3, 15.5, Z0, op(4));
  // awning over the terrace
  inclinado(3.1, 6.5, 15.25, 1.5, 15.55, Z0, 'liso', 0xd2cab5);
  for (const z of [4.2, 9.0, 13.6, 18.4, 23.0, 26.6]) {
    ventana('izq', z, z + 2.0, 14.1, 15.5, A0, op(2));
    ventana('der', z, z + 2.0, 14.1, 15.5, A1, op(2));
  }
  ventana('fondo', 3.6, 6.8, 13.9, 15.5, Z1, op(3));
  ventana('fondo', 9.0, 12.2, 13.9, 15.5, Z1, op(3));

  // chimney rising from the front terrace
  caja(5.6, 6.4, T, 17.1, 0.8, 1.6, 'concreto', BEIGE);
  caja(5.55, 6.45, 17.1, 17.25, 0.75, 1.65, 'concreto', BEIGE2);
  pano('frente', 5.75, 6.25, 16.65, 17.0, 0.79, 'liso', 0x3a342c);

  // lift and stair housing, water tank
  caja(6.0, 10.0, TA, 18.0, 15.0, 19.0, 'concreto', BEIGE);
  caja(5.9, 10.1, 18.0, 18.12, 14.9, 19.1, 'liso', COPING);
  ventana('der', 16.2, 17.6, 17.0, 17.7, 10.0, op(2));
  caja(10.6, 12.2, TA, 17.5, 20.0, 21.6, 'liso', 0xc9c6bb);

  // telecom antennas
  const antena = (x, z) => {
    caja(x - 0.04, x + 0.04, TA, 18.4, z, z + 0.08, 'metal', 0x8d8f8e);
    caja(x - 0.13, x + 0.13, 16.9, 18.6, z - 0.12, z + 0.01, 'liso', 0xd8d6c8);
  };
  antena(8.3, 3.6);
  antena(9.8, 3.6);
  caja(8.3, 9.8, 17.0, 17.07, 3.61, 3.68, 'metal', 0x6d6f6e);
  caja(8.85, 9.2, 16.95, 17.4, 3.55, 3.75, 'metal', 0x55585a);
  antena(5.0, 27.5);
  antena(6.2, 27.5);
  caja(5.0, 6.2, 17.0, 17.07, 27.51, 27.58, 'metal', 0x6d6f6e);
}
