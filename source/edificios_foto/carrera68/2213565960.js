export const medidas = { ancho: 181.7, fondo: 102.5, alto: 19.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e2, ROJO = 0xb5343a, AZUL = 0x2b4586, GRIS = 0x9a9d9c;
  const CUB = 0xb4b7b6, VOSC = 0x47545a, VTORRE = 0x9fb8ae, MARCO = 0xdfe2e0, JUNTA = 0x71857e;

  // Strip on any vertical plane P->Q ([x,z]), pushed outwards by "off"; t in 0..1
  const franja = (P, Q, off, t0, t1, y0, y1, mat, col) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], l = Math.sqrt(dx * dx + dz * dz);
    const ox = dz / l * off, oz = -dx / l * off;
    const xa = P[0] + dx * t0 + ox, za = P[1] + dz * t0 + oz;
    const xb = P[0] + dx * t1 + ox, zb = P[1] + dz * t1 + oz;
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
  };
  const prisma = (pts, y0, y1, mat, col, colTecho) => {
    for (let i = 0; i < 4; i++) franja(pts[i], pts[(i + 1) % 4], 0, 0, 1, y0, y1, mat, col);
    const h = (y, c) => cuad([pts[0][0], y, pts[0][1]], [pts[1][0], y, pts[1][1]],
      [pts[2][0], y, pts[2][1]], [pts[3][0], y, pts[3][1]], 'liso', c);
    h(y1, colTecho);
    if (y0 > 0) h(y0, col);
  };

  // ---------- 1. LOW STORE (left) ----------
  const HB = 10;
  const O0 = [0.15, 39.6], O1 = [39.2, 0];
  prisma([O0, O1, [85, 0], [85, 39.6]], 0, HB, 'liso', BLANCO, CUB);
  caja(0.15, 85, 0, HB, 39.6, 74, 'liso', BLANCO);
  caja(0.15, 46, 0, HB, 74, 79.3, 'liso', BLANCO);
  caja(46, 62.6, 0, HB, 74, 85.8, 'liso', BLANCO);
  techo(0.15, 85, 39.6, 74, HB + 0.02, 'metal', CUB);

  // red / white / blue bands
  const bandasBajas = [[8.6, 10, ROJO], [7.2, 8.1, AZUL], [0, 0.6, GRIS]];
  for (const [y0, y1, c] of bandasBajas) {
    pano('frente', 39.2, 85, y0, y1, -0.05, 'liso', c);
    franja(O0, O1, 0.05, 0, 1, y0, y1, 'liso', c);
    pano('izq', 39.6, 79.3, y0, y1, 0.1, 'liso', c);
  }
  // panel joints
  for (let i = 1; i < 12; i++) franja(O0, O1, 0.04, i / 12, i / 12 + 0.0015, 0.6, 7.2, 'liso', 0xb9bcba);
  for (let z = 44; z < 79; z += 5) pano('izq', z, z + 0.08, 0.6, 7.2, 0.11, 'liso', 0xb9bcba);

  // Alkosto sign
  caja(63.6, 79.4, 7.1, 10.5, -0.4, 0.3, 'liso', 0xf0f0ee);
  aviso('frente', 63.8, 79.2, 7.9, 10.3, -0.44, 'ALKOSTO', {fondo: ROJO, tinta: 0xffffff});
  pano('frente', 63.8, 79.2, 7.2, 7.8, -0.44, 'liso', 0x26345f);

  // shopfront of the low store
  for (let i = 0; i < 7; i++) {
    const a = 41 + i * 5.2;
    ventana('frente', a, a + 4.6, 0.6, 4.2, 0, {vidrio: VOSC, marco: MARCO, nx: 3, ny: 2});
  }
  // red entrance portal
  caja(78.2, 79, 0, 5.4, -0.8, 0, 'liso', ROJO);
  caja(84, 84.8, 0, 5.4, -0.8, 0, 'liso', ROJO);
  caja(78.2, 84.8, 4.4, 5.4, -0.8, 0, 'liso', ROJO);
  ventana('frente', 79.1, 83.9, 0.05, 4.3, 0, {vidrio: VOSC, marco: MARCO, nx: 4, ny: 2});

  // ---------- 2. CENTRAL BODY ----------
  const HM = 15, ZM = 4;
  caja(85, 140, 0, HM, ZM, 73.7, 'liso', BLANCO);
  techo(85, 140, ZM, 73.7, HM + 0.02, 'metal', CUB);
  // projecting white fascia
  caja(85, 113, 12.7, HM + 0.15, ZM - 1, ZM, 'liso', 0xeceded);
  caja(123, 140, 12.7, HM + 0.15, ZM - 1, ZM, 'liso', 0xeceded);
  // glazed floors
  const pisos = [[0.4, 4.1], [4.7, 8.2], [8.8, 12.5]];
  const tramo = (a0, a1, n, p) => {
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) for (const [y0, y1] of pisos)
      ventana('frente', a0 + i * w + 0.15, a0 + (i + 1) * w - 0.15, y0, y1, p,
        {vidrio: VOSC, marco: MARCO, grosor: 0.1, nx: 3, ny: 2});
    for (let i = 0; i <= n; i++) {
      const x = Math.min(a1 - 0.3, Math.max(a0, a0 + i * w - 0.15));
      caja(x, x + 0.3, 0, 12.7, p - 0.3, p, 'liso', BLANCO);
    }
    for (const y of [4.25, 8.35]) caja(a0, a1, y, y + 0.3, p - 0.25, p, 'liso', BLANCO);
  };
  tramo(85.2, 112.7, 6, ZM);
  tramo(123.1, 139.9, 4, ZM);
  // exposed left side above the low store
  pano('izq', 4, 73.7, 12.7, HM, 84.95, 'liso', 0xeceded);
  for (let z = 7; z < 70; z += 7) ventana('izq', z, z + 4, 10.9, 12.3, 85, {vidrio: VOSC, marco: MARCO, nx: 3});

  // ---------- 3. FACETED GLASS TOWER ----------
  const HT = 19.2, L = [112.8, 4], C = [117, 0], R = [123, 2.5], RB = [123, 12], LB = [112.8, 12];
  caja(112.9, 122.9, 0, HT - 0.1, 4, 11.9, 'liso', 0x8fa79e);
  const caras = [[L, C, 3, 0], [C, R, 4, 0], [R, RB, 4, 0], [RB, LB, 4, 14.95], [LB, L, 4, 0]];
  const filas = 9;
  for (const [P, Q, n, base] of caras) {
    franja(P, Q, 0, 0, 1, base, HT, 'vidrio', VTORRE);
    const l = Math.hypot(Q[0] - P[0], Q[1] - P[1]), e = 0.045 / l;
    for (let i = 0; i <= n; i++)
      franja(P, Q, 0.04, Math.max(0, i / n - e), Math.min(1, i / n + e), base, HT, 'metal', JUNTA);
    for (let j = 0; j <= filas; j++) {
      const y = j * HT / filas;
      if (y < base) continue;
      franja(P, Q, 0.04, 0, 1, Math.max(0, y - 0.045), Math.min(HT, y + 0.045), 'metal', JUNTA);
    }
    franja(P, Q, 0.05, 0, 1, HT - 0.2, HT, 'metal', 0xc3cfca);
  }
  // odd pale pane visible beside the corner
  franja(C, R, 0.03, 0.03, 0.23, 12.9, 14.8, 'liso', 0xc9cbd6);
  cuad([L[0], HT, L[1]], [C[0], HT, C[1]], [R[0], HT, R[1]], [123, HT, 4], 'metal', 0xa9b5b0);
  techo(112.8, 123, 4, 12, HT, 'metal', 0xa9b5b0);

  // ---------- 4. TALL RIGHT BLOCK ----------
  const HD = 19, YB = 12.8, ZF = 101.2;
  const xr = z => 169.9 + 0.1141 * z;
  // recessed lower floors and overhanging upper volume
  prisma([[140, 2.5], [xr(2.5), 2.5], [xr(ZF), ZF], [140, ZF]], 0, YB, 'liso', 0xd9dad7, BLANCO);
  prisma([[140, 0], [xr(0), 0], [xr(ZF), ZF], [140, ZF]], YB, HD, 'liso', BLANCO, CUB);
  tramo(140.2, 169.9, 6, 2.5);
  for (let i = 0; i < 6; i++) {
    const x = 140.1 + i * 5.76;
    caja(x, x + 0.9, 0, YB, 0.2, 1.1, 'liso', 0xeceded);
  }

  // front bands (the left 7 m stay plain white)
  pano('frente', 147, xr(0), 17.2, HD, -0.06, 'liso', ROJO);
  pano('frente', 147, xr(0), 15.7, 16.6, -0.06, 'liso', AZUL);
  ventana('frente', 147.2, 169.7, 14.4, 15.65, 0, {vidrio: 0x36434b, marco: 0xcfd3d3, nx: 16});
  for (let x = 142.3; x < 169; x += 2.8) pano('frente', x, x + 0.05, YB, 14.3, -0.03, 'liso', 0xb7bab9);
  for (const y of [15, 17]) pano('frente', 140, 147, y, y + 0.05, -0.03, 'liso', 0xb7bab9);
  pano('frente', 140, xr(0), HD - 0.12, HD, -0.08, 'metal', 0xd5d8d8);

  // oblique right side
  const D0 = [xr(0), 0], D1 = [xr(ZF), ZF];
  franja(D0, D1, 0.05, 0, 1, 17.2, HD, 'liso', ROJO);
  franja(D0, D1, 0.05, 0, 1, 15.7, 16.6, 'liso', AZUL);
  franja(D0, D1, 0.04, 0.004, 0.996, 14.4, 15.65, 'vidrio', 0x36434b);
  for (let i = 0; i <= 56; i++) {
    const t = 0.004 + i * 0.992 / 56;
    franja(D0, D1, 0.07, t - 0.0005, t + 0.0005, 14.4, 15.65, 'metal', 0xcfd3d3);
  }
  for (let i = 0; i < 16; i++) {
    const t = 0.04 + i * 0.06;
    for (const [y0, y1] of [[1.2, 3.8], [5.3, 7.9], [9.3, 11.8]]) {
      franja(D0, D1, 0.03, t - 0.001, t + 0.041, y0 - 0.1, y1 + 0.1, 'liso', MARCO);
      franja(D0, D1, 0.05, t, t + 0.04, y0, y1, 'vidrio', VOSC);
      franja(D0, D1, 0.07, t + 0.0195, t + 0.0205, y0, y1, 'metal', MARCO);
    }
  }
  franja(D0, D1, 0.04, 0.025, 1, 0, 0.6, 'liso', GRIS);

  // small corner balcony
  caja(166, 169.8, 12.8, 13.05, -1.2, 0, 'liso', BLANCO);
  baranda('frente', 166, 169.8, 13.05, -1.15, {alto: 1.05, color: 0xe6e8e8, cada: 0.4});
  baranda('izq', -1.15, 0, 13.05, 166.05, {alto: 1.05, color: 0xe6e8e8, cada: 0.4});
  baranda('der', -1.15, 0, 13.05, 169.75, {alto: 1.05, color: 0xe6e8e8, cada: 0.4});

  // left side above the central body, and roof edge rail
  pano('izq', 0, 73.7, 17.2, HD, 139.95, 'liso', 0xeceded);
  baranda('frente', 140.2, 169.7, HD, 0.15, {alto: 0.5, color: 0xc4c8c8, cada: 2});

  // ---------- 5. REAR VOLUMES ----------
  caja(113.7, 124.15, 0, HB, 73.7, 87.8, 'liso', 0xd9dad7);
  caja(124.15, 140, 0, HM, 73.7, 100.9, 'liso', 0xd9dad7);
  // rear facades
  pano('fondo', 0.15, 46, 8.6, HB, 79.34, 'liso', ROJO);
  pano('fondo', 46, 62.6, 8.6, HB, 85.84, 'liso', ROJO);
  pano('fondo', 140, xr(ZF) - 0.05, 17.2, HD, ZF + 0.05, 'liso', ROJO);
  pano('fondo', 140, xr(ZF) - 0.05, 15.7, 16.6, ZF + 0.05, 'liso', AZUL);
  ventana('fondo', 141, 180.5, 14.4, 15.6, ZF, {vidrio: 0x36434b, marco: MARCO, nx: 24});
  for (let i = 0; i < 4; i++) {
    const a = 48 + i * 3.6;
    pano('fondo', a, a + 2.8, 0, 4, 85.85, 'metal', 0x858a8c);
  }
  for (let i = 0; i < 6; i++) {
    const a = 143 + i * 6.2;
    pano('fondo', a, a + 4, 0, 4.6, ZF + 0.05, 'metal', 0x858a8c);
    ventana('fondo', a, a + 4, 8.8, 10.8, ZF, {vidrio: VOSC, marco: MARCO, nx: 3});
  }
  for (let i = 0; i < 7; i++) {
    const a = 3 + i * 6;
    ventana('fondo', a, a + 3.5, 5, 6.5, 79.3, {vidrio: VOSC, marco: MARCO, nx: 3});
  }
  for (let i = 0; i < 4; i++) {
    const a = 88 + i * 6.3;
    for (const y of [5, 9.2]) ventana('fondo', a, a + 4, y, y + 2, 73.7, {vidrio: VOSC, marco: MARCO, nx: 3});
  }

  // ---------- 6. ROOFS ----------
  for (let i = 0; i < 9; i++) techo(8 + i * 8.4, 9.6 + i * 8.4, 42, 71, HB + 0.06, 'liso', 0xd6dfe0);
  for (let i = 0; i < 6; i++) techo(89 + i * 8.4, 90.6 + i * 8.4, 18, 68, HM + 0.06, 'liso', 0xd6dfe0);
  for (let i = 0; i < 4; i++) techo(145 + i * 7, 146.5 + i * 7, 12, 92, HD + 0.04, 'liso', 0xd6dfe0);
  for (let i = 0; i < 4; i++) {
    caja(48 + i * 8, 51 + i * 8, HB, HB + 1.5, 22, 25, 'metal', 0xa7abac);
    caja(93 + i * 11, 96.5 + i * 11, HM, HM + 1.6, 40, 43, 'metal', 0xa7abac);
  }
}
