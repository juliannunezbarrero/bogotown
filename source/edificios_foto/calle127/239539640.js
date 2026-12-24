export const medidas = { ancho: 11.3, fondo: 13.7, alto: 9.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2f70c8, AZUL_OSC = 0x1f4f98, AZUL_CLARO = 0x4a8ada;
  const GRIS = 0x8b9096, GRIS_OSC = 0x5d6268, PISO = 0x77777a;
  const ROSA = 0xd8437f, ROSA_OSC = 0xa82a5e, NEGRO = 0x2a1a35, VIDRIO = 0x33424c;
  const F = 1.9;            // front plane of the blue volume
  const BX0 = 3.8, BX1 = 10.95;
  const BY0 = 4.1, BY1 = 6.7;
  const T = 8;              // front plane of the grey rear volume
  const ZB = 13.45;

  // ---------- main volumes ----------
  caja(0.05, BX1, 0, 0.06, 2.75, T, 'concreto', PISO);
  caja(BX0, BX1, 0, 0.06, F, 2.75, 'concreto', PISO);
  caja(0.05, BX1, 0, 6.1, T, ZB, 'concreto', GRIS);
  caja(BX0, BX1, BY0, BY1, F, T + 0.6, 'liso', AZUL);
  caja(0.05, 0.22, 0, 3.0, 2.8, T, 'concreto', 0xb9babb);

  // rear roof: parapet and corrugated sheet
  caja(0.05, BX1, 6.1, 6.3, ZB - 0.15, ZB, 'concreto', GRIS);
  caja(0.05, 0.2, 6.1, 6.3, T, ZB - 0.15, 'concreto', GRIS);
  caja(BX1 - 0.15, BX1, 6.1, 6.3, T + 0.6, ZB - 0.15, 'concreto', GRIS);
  caja(0.2, BX0, 6.1, 6.3, T, T + 0.15, 'concreto', GRIS);
  techo(0.2, BX1 - 0.15, T + 0.6, ZB - 0.15, 6.13, 'metal', 0x9a9c9c);
  for (let x = 0.7; x < 10.7; x += 0.6)
    caja(x, x + 0.07, 6.1, 6.18, T + 0.65, ZB - 0.15, 'metal', 0x888b8c);

  // ---------- blue volume: trims, seams, corrugated left side ----------
  caja(BX0 - 0.04, BX1 + 0.03, BY1 - 0.1, BY1 + 0.05, F - 0.04, F + 0.1, 'metal', AZUL_CLARO);
  caja(BX0 - 0.04, BX1 + 0.03, BY0 - 0.06, BY0 + 0.1, F - 0.04, F + 0.1, 'metal', AZUL_OSC);
  caja(BX1 - 0.05, BX1 + 0.03, BY1 - 0.1, BY1 + 0.05, F + 0.1, T + 0.6, 'metal', AZUL_CLARO);
  caja(BX1 - 0.05, BX1 + 0.03, BY0 - 0.06, BY0 + 0.1, F + 0.1, T + 0.6, 'metal', AZUL_OSC);
  for (let i = 1; i < 6; i++) {
    const x = BX0 + i * (BX1 - BX0) / 6;
    pano('frente', x - 0.01, x + 0.01, BY0 + 0.1, BY1 - 0.1, F - 0.012, 'liso', AZUL_OSC);
  }
  for (let z = F + 0.15; z < 6.6; z += 0.3)
    caja(BX0 - 0.07, BX0, BY0 + 0.1, BY1 - 0.1, z, z + 0.15, 'metal', AZUL_OSC);
  caja(BX0 - 0.09, BX0, BY1 - 0.1, BY1 + 0.05, F + 0.1, T, 'metal', AZUL);
  caja(BX0 - 0.09, BX0, BY0, BY0 + 0.1, F + 0.1, 6.8, 'metal', AZUL);
  for (let z = F + 0.9; z < T + 0.5; z += 0.7)
    caja(BX0 + 0.05, BX1 - 0.1, BY1, BY1 + 0.05, z, z + 0.06, 'metal', AZUL_OSC);
  // door at the head of the stairs
  caja(BX0 - 0.04, BX0, BY0 + 0.02, 6.2, 6.95, 7.85, 'metal', 0x274f86);

  // ---------- open ground floor: columns, beams ----------
  for (const x of [BX0, 7.3, BX1 - 0.22]) {
    caja(x, x + 0.22, 0, BY0, F + 0.05, F + 0.27, 'metal', 0x6f7880);
    caja(x, x + 0.22, 0, BY0, 5.0, 5.22, 'metal', 0x6f7880);
    caja(x + 0.04, x + 0.18, BY0 - 0.25, BY0, F + 0.27, T, 'metal', AZUL_OSC);
  }
  caja(BX0, BX1, BY0 - 0.3, BY0, 5.02, 5.2, 'metal', AZUL_OSC);
  // blue bracket frame hanging under the volume
  caja(5.6, 7.3, 3.55, 3.67, F + 0.1, F + 0.2, 'metal', AZUL_CLARO);
  caja(5.6, 5.72, 3.55, BY0, F + 0.1, F + 0.2, 'metal', AZUL_CLARO);

  // right-hand wall
  caja(BX1 - 0.18, BX1, 0, BY0, 5.22, T, 'concreto', GRIS);
  caja(BX1 - 0.15, BX1, 0, 1.0, F + 0.27, 5.0, 'concreto', GRIS);

  // recessed glazed office and reception
  caja(7.6, BX1 - 0.18, 0, 3.1, 5.6, T, 'liso', 0xa9adb0);
  ventana('frente', 7.75, 9.55, 0.7, 2.7, 5.6, {vidrio: VIDRIO, marco: AZUL_OSC, nx: 3, ny: 2});
  ventana('frente', 9.7, 10.65, 0.08, 2.7, 5.6, {vidrio: VIDRIO, marco: AZUL_OSC, nx: 1, ny: 2});
  ventana('izq', 5.8, 7.8, 0.9, 2.5, 7.6, {vidrio: VIDRIO, marco: AZUL_OSC, nx: 2});
  ventana('frente', 4.1, 5.7, 0.08, 2.7, T, {vidrio: VIDRIO, marco: AZUL_OSC, nx: 2, ny: 2});
  ventana('frente', 5.9, 7.4, 0.7, 2.7, T, {vidrio: VIDRIO, marco: AZUL_OSC, nx: 2, ny: 2});

  // sloping blue awning on posts
  cuad([3.85, 2.95, 3.7], [7.55, 2.95, 3.7], [7.55, 3.65, T], [3.85, 3.65, T], 'metal', AZUL_CLARO);
  caja(3.85, 7.55, 2.85, 2.97, 3.66, 3.74, 'metal', AZUL_OSC);
  for (const x of [3.9, 5.7, 7.42])
    caja(x, x + 0.08, 0, 2.9, 3.66, 3.74, 'metal', 0x9aa3aa);
  for (let x = 4.2; x < 7.5; x += 0.37)
    cuad([x, 2.98, 3.7], [x + 0.05, 2.98, 3.7], [x + 0.05, 3.68, T], [x, 3.68, T], 'metal', AZUL);

  // blue gate on the right bay
  for (let x = 9.2; x < 10.75; x += 0.16)
    caja(x, x + 0.04, 0, 2.2, F + 0.12, F + 0.16, 'metal', AZUL_OSC);
  caja(9.15, BX1 - 0.2, 2.1, 2.2, F + 0.1, F + 0.18, 'metal', AZUL_OSC);
  caja(9.15, BX1 - 0.2, 0.15, 0.25, F + 0.1, F + 0.18, 'metal', AZUL_OSC);

  // water recycling banner between the columns
  caja(BX0, 7.5, 0.85, 1.9, F, F + 0.06, 'liso', 0x233f9c);
  aviso('frente', BX0 + 0.03, 7.47, 1.38, 1.87, F - 0.015, 'RECICLAMOS MÁS DEL 90%', {fondo: 0x233f9c, tinta: 0xf0a3b8});
  aviso('frente', BX0 + 0.03, 7.47, 0.88, 1.38, F - 0.015, 'DEL AGUA', {fondo: 0x233f9c, tinta: 0xffffff});

  // ---------- blue staircase against the grey wall ----------
  const N = 13, SX = 0.3, RUN = 2.7, zs0 = 6.95, zs1 = 7.95;
  const dx = RUN / N, dy = BY0 / N;
  for (let i = 0; i < N; i++)
    caja(SX + i * dx, SX + (i + 1) * dx + 0.03, (i + 1) * dy - 0.06, (i + 1) * dy, zs0, zs1, 'metal', AZUL);
  for (const z of [zs0, zs1])
    cuad([SX, 0, z], [SX + 0.25, 0, z], [SX + RUN + 0.1, BY0 - 0.12, z], [SX + RUN, BY0 + 0.05, z], 'metal', AZUL_OSC);
  caja(SX + RUN, BX0, BY0 - 0.12, BY0, zs0, T, 'metal', AZUL);
  caja(SX + RUN, SX + RUN + 0.08, 0, BY0 - 0.12, zs0, zs0 + 0.08, 'metal', AZUL_OSC);
  baranda('frente', SX + RUN, BX0, BY0, zs0 + 0.03, {alto: 1, color: AZUL, cada: 0.25});
  for (const h of [0.5, 0.95])
    cuad([SX, h + dy, zs0], [SX + RUN, h + BY0, zs0], [SX + RUN, h + BY0 + 0.06, zs0], [SX, h + dy + 0.06, zs0], 'metal', AZUL);
  for (let i = 0; i < N; i += 2) {
    const x = SX + (i + 0.4) * dx;
    caja(x, x + 0.04, (i + 1) * dy - 0.03, (i + 1) * dy + 1.0, zs0, zs0 + 0.04, 'metal', AZUL);
  }
  // small white notice on the grey wall
  aviso('frente', 3.05, 3.7, 2.2, 2.75, T - 0.02, 'LAVAFANTE', {fondo: 0xe8e8e8, tinta: 0xc02a50});
  // joints in the grey wall
  pano('frente', 0.22, BX0, 3.0, 3.03, T - 0.01, 'liso', GRIS_OSC);

  // ---------- LAVAFANTE lettering ----------
  aviso('frente', 6.75, 10.15, 5.9, 6.58, F - 0.025, 'LAVAFANTE', {fondo: AZUL, tinta: 0xe04a80});
  aviso('der', 2.1, 5.5, 5.9, 6.58, BX1 + 0.02, 'LAVAFANTE', {fondo: AZUL, tinta: 0xe04a80});

  // ---------- rooftop elephant sign, one board per street view ----------
  const W = 2.3, H0 = BY1, H1 = 9.65;
  const SX0 = 7.4, SX1 = SX0 + W, SZ = 2.05;
  caja(SX0, SX1, H0, H1, SZ, SZ + 0.14, 'liso', AZUL);
  caja(SX1 - 0.14, SX1, H0, H1, SZ + 0.14, SZ + W, 'liso', AZUL);
  for (const x of [SX0 + 0.2, SX0 + 1.2]) {
    cuad([x, H0, 3.7], [x + 0.08, H0, 3.7], [x + 0.08, 8.9, SZ + 0.14], [x, 8.9, SZ + 0.14], 'metal', GRIS_OSC);
  }
  caja(SX0 + 0.1, SX1 - 0.14, 8.0, 8.08, SZ + 0.14, SZ + 0.2, 'metal', GRIS_OSC);

  function elefante(cara) {
    const P = (u, v, d) => cara === 'frente'
      ? [SX0 + u, H0 + v, SZ - d]
      : [SX1 + d, H0 + v, SZ + u];
    const disco = (cu, cv, ru, rv, d, col) => {
      const n = 20, q = k => {
        const a = k * 2 * Math.PI / n;
        return P(cu + ru * Math.cos(a), cv + rv * Math.sin(a), d);
      };
      for (let k = 0; k < n; k += 2) cuad(P(cu, cv, d), q(k), q(k + 1), q(k + 2), 'liso', col);
    };
    const arco = (cu, cv, r0, r1, g0, g1, d, col) => {
      const n = 16;
      const q = (r, k) => {
        const a = (g0 + (g1 - g0) * k / n) * Math.PI / 180;
        return P(cu + r * Math.cos(a), cv + r * Math.sin(a), d);
      };
      for (let k = 0; k < n; k++) cuad(q(r0, k), q(r1, k), q(r1, k + 1), q(r0, k + 1), 'liso', col);
    };
    const rect = (u0, u1, v0, v1, d, col) =>
      cuad(P(u0, v0, d), P(u1, v0, d), P(u1, v1, d), P(u0, v1, d), 'liso', col);
    // dark outline first, pink figure over it
    for (const [e, d, col] of [[0.06, 0.02, NEGRO], [0, 0.035, ROSA]]) {
      arco(0.98, 1.95, 0.45 - e, 0.8 + e, 15 - e * 60, 285 + e * 60, d, col);
      disco(1.22, 1.38, 0.5 + e, 0.42 + e, d, col);
      disco(1.55, 1.1, 0.55 + e, 0.55 + e, d, col);
      rect(1.0 - e, 1.38 + e, 0.3 - e, 1.1, d, col);
      rect(1.68 - e, 2.08 + e, 0.3 - e, 1.1, d, col);
    }
    disco(1.62, 1.32, 0.33, 0.4, 0.05, NEGRO);
    disco(1.62, 1.32, 0.28, 0.35, 0.06, ROSA_OSC);
    disco(1.12, 1.5, 0.09, 0.11, 0.05, 0xffffff);
    disco(1.1, 1.49, 0.04, 0.06, 0.06, 0x101010);
    arco(0.98, 1.95, 0.6, 0.63, 60, 260, 0.05, ROSA_OSC);
    for (const u of [1.04, 1.17, 1.72, 1.86]) rect(u, u + 0.09, 0.32, 0.42, 0.05, 0xf3b4c8);
  }
  elefante('frente');
  elefante('der');

  // ---------- plain side and rear elevations ----------
  for (const z of [9.2, 11.4])
    ventana('der', z, z + 1.1, 4.3, 5.2, BX1, {vidrio: VIDRIO, marco: 0x59626a, nx: 2, saliente: 0.04});
  rejilla(0.8, 10.2, 3.6, 5.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VIDRIO, marco: 0x59626a, nx: 2, saliente: 0.04});
  }, {margenX: 0.5, margenY: 0.3});
  pano('fondo', 4.8, 5.8, 0, 2.2, ZB + 0.015, 'metal', GRIS_OSC);
}
