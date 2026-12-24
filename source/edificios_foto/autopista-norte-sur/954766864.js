export const medidas = { ancho: 14.7, fondo: 23.7, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x4a6196, BLANCO = 0xd9dcdf, NEGRO = 0x17181b, PISO = 0x9b9992;
  const AMAR = 0xd9a03a, GRIS = 0x85898c, MURO = 0xd0d1cf, JUNTA = 0xb2b4b3;
  const W = 14.7, H = 4.2, ZF = 0.35, ZV = 11;

  // ---------- paved yard ----------
  caja(0, W, 0, 0.1, 0.1, 18, 'concreto', PISO);
  caja(9, 11.6, 0.1, 0.115, 5.2, 5.5, 'metal', 0x3c3e40);
  for (let i = 0; i < 6; i++) {
    const z = 3 + i * 2.6;
    caja(10.6, 14.5, 0.1, 0.112, z, z + 0.1, 'liso', AMAR);
    if (i < 5) caja(13.6, 13.85, 0.1, 0.25, z + 0.5, z + 2.1, 'concreto', AMAR);
  }
  for (let i = 0; i < 4; i++) {
    const x = 5.3 + i * 2.4;
    if (i < 3) caja(x + 0.4, x + 1.9, 0.1, 0.25, 16.9, 17.12, 'concreto', AMAR);
  }

  // ---------- blue perimeter walls with white band ----------
  caja(2.4, W, 0, 2.9, 17.8, 18, 'liso', AZUL);
  pano('frente', 4.8, 14.5, 1.15, 1.85, 17.78, 'liso', BLANCO);
  pano('fondo', 2.4, W, 0, 2.9, 18.01, 'concreto', 0xa9a8a2);
  caja(14.5, W, 0, 2.9, 0.45, 18, 'liso', AZUL);
  pano('izq', 0.5, 17.8, 1.15, 1.85, 14.48, 'liso', BLANCO);
  caja(14.44, W, 2.9, 3, 0.45, 18, 'liso', 0x7f8c62);
  caja(4.8, 14.44, 2.9, 2.97, 17.76, 18, 'liso', 0x6c7ea8);
  for (let i = 0; i < 12; i++) {
    const z = 1.6 + i * 1.35;
    caja(14.43, 14.5, 0.1, 1.5, z, z + 0.08, 'metal', AMAR);
  }

  // ---------- two-storey rear-left volume ----------
  caja(0, 4.8, 0, 6.2, ZV, 17.1, 'liso', MURO);
  caja(0, 2.3, 0, 3.2, 17.1, 23.6, 'concreto', 0xc4c4c0);
  techo(0.05, 2.25, 17.15, 23.55, 3.22, 'concreto', 0x8d8c88);
  techo(0.1, 4.7, ZV + 0.1, 17, 6.22, 'concreto', 0x8d8c88);
  // parapet
  caja(0, 4.8, 6.2, 6.5, ZV, ZV + 0.15, 'liso', MURO);
  caja(0, 4.8, 6.2, 6.5, 16.95, 17.1, 'liso', MURO);
  caja(0, 0.15, 6.2, 6.5, ZV + 0.15, 16.95, 'liso', MURO);
  caja(4.65, 4.8, 6.2, 6.5, ZV + 0.15, 16.95, 'liso', MURO);
  caja(0, 4.83, 6.5, 6.55, ZV - 0.03, ZV + 0.18, 'metal', GRIS);
  caja(4.62, 4.83, 6.5, 6.55, ZV + 0.18, 17.1, 'metal', GRIS);
  // painted ground floor
  pano('frente', 0, 4.8, 0, 3.2, ZV - 0.015, 'liso', AZUL);
  pano('frente', 0, 4.8, 1.3, 2, ZV - 0.03, 'liso', BLANCO);
  pano('der', ZV, 17.1, 0, 3.2, 4.815, 'liso', AZUL);
  pano('der', ZV, 17.1, 1.15, 1.85, 4.83, 'liso', BLANCO);
  // panel joints
  pano('frente', 0, 4.8, 5.55, 5.58, ZV - 0.015, 'liso', JUNTA);
  pano('der', ZV, 17.1, 4.3, 4.33, 4.815, 'liso', JUNTA);
  pano('der', ZV, 17.1, 5.4, 5.43, 4.815, 'liso', JUNTA);
  pano('izq', ZV, 17.1, 4.3, 4.33, -0.0, 'liso', JUNTA);
  // upper window strip, door, side and rear windows
  ventana('frente', 0.3, 3.7, 3.75, 5.15, ZV, {vidrio: 0x30373c, marco: 0x2a2c2e, nx: 6, ny: 2});
  caja(1.85, 2.15, 5.3, 5.45, ZV - 0.25, ZV, 'metal', 0x333538);
  ventana('frente', 0.5, 1.45, 0.1, 2.3, ZV - 0.03, {vidrio: 0x39424a, marco: NEGRO, nx: 1, ny: 2});
  ventana('der', 12.6, 14.2, 3.9, 5, 4.8, {vidrio: 0x3a444b, marco: 0x2a2c2e, nx: 2});
  ventana('fondo', 3, 4.3, 3.9, 5, 17.1, {vidrio: 0x3a444b, marco: 0x2a2c2e, nx: 2});
  // black water tanks
  for (let i = 0; i < 2; i++) {
    const x = 2.7 + i * 1.05;
    caja(x, x + 0.85, 6.2, 7.1, 12.6, 13.45, 'liso', 0x25272a);
    caja(x + 0.12, x + 0.73, 7.1, 7.3, 12.72, 13.33, 'liso', 0x25272a);
  }

  // ---------- guard booth ----------
  caja(3.4, 5.7, 0, 1.05, 8.6, ZV, 'ladrillo', 0xa06a52);
  caja(3.45, 5.65, 1.05, 2.6, 8.65, ZV, 'liso', 0x292c30);
  ventana('frente', 3.5, 4.75, 1.1, 2.45, 8.65, {vidrio: 0x4a565e, marco: NEGRO, nx: 3, ny: 2});
  ventana('frente', 4.8, 5.6, 0.12, 2.45, 8.6, {vidrio: 0x424d55, marco: NEGRO, nx: 2, ny: 3});
  ventana('der', 8.75, 10.8, 1.1, 2.45, 5.65, {vidrio: 0x4a565e, marco: NEGRO, nx: 4, ny: 2});
  ventana('izq', 8.75, 10.8, 1.1, 2.45, 3.45, {vidrio: 0x4a565e, marco: NEGRO, nx: 4, ny: 2});
  caja(3.1, 6.1, 2.6, 2.76, 8.1, ZV, 'metal', 0x34373b);

  // ---------- chain-link mesh ----------
  function malla(eje, a0, a1, y0, y1, p, s) {
    const h = y1 - y0, g = 0.014;
    const P = (a, y) => eje === 'x' ? [a, y, p] : [p, y, a];
    for (let c = a0 - h + s; c < a1 - 0.02; c += s) {
      const t0 = Math.max(0, a0 - c), t1 = Math.min(h, a1 - c);
      if (t1 - t0 < 0.06) continue;
      const u0 = c + t0, u1 = c + t1;
      cuad(P(u0, y0 + t0), P(u1, y0 + t1), P(u1, y0 + t1 - g), P(u0, y0 + t0 - g), 'metal', 0x8b8f92);
      cuad(P(u0, y1 - t0), P(u1, y1 - t1), P(u1, y1 - t1 - g), P(u0, y1 - t0 - g), 'metal', 0x8b8f92);
    }
  }

  // ---------- front fence ----------
  const Z0 = ZF - 0.08, Z1 = ZF + 0.08;
  caja(0, W, 0, 0.12, 0.1, 0.55, 'concreto', 0x8f8d86);
  const postes = [0, 7, 11.2, 14.5];
  for (const x of postes) caja(x, x + 0.2, 0, H, Z0 - 0.02, Z1 + 0.02, 'metal', NEGRO);
  caja(0, W, H - 0.02, H + 0.12, Z0, Z1, 'metal', NEGRO);
  caja(0, W, H - 0.32, H - 0.2, Z0, Z1, 'metal', NEGRO);
  for (let x = 1.2; x < 14; x += 1.6) caja(x, x + 0.1, H - 0.2, H, Z0 + 0.03, Z1 - 0.03, 'metal', NEGRO);

  // left sliding gate
  caja(0.2, 7, 0.16, 0.3, Z0, Z1, 'metal', NEGRO);
  caja(0.2, 7, 2.68, 2.84, Z0, Z1, 'metal', NEGRO);
  caja(0.2, 0.32, 0.12, 3.9, Z0, Z1, 'metal', NEGRO);
  caja(1.75, 1.95, 0.12, 3.9, Z0 - 0.01, Z1 + 0.01, 'metal', NEGRO);
  caja(3.4, 3.6, 0.12, 3.9, Z0 - 0.01, Z1 + 0.01, 'metal', NEGRO);
  caja(0.3, 7, 2.02, 2.08, ZF - 0.03, ZF + 0.03, 'metal', GRIS);
  for (let i = 1; i < 30; i++) {
    const x = 0.3 + i * 0.223;
    if ((x > 1.7 && x < 1.95) || (x > 3.35 && x < 3.6)) continue;
    caja(x, x + 0.03, 0.28, 2.16, ZF - 0.015, ZF + 0.015, 'metal', GRIS);
  }
  malla('x', 0.32, 1.75, 0.3, 3.88, ZF + 0.03, 0.24);
  malla('x', 1.95, 3.4, 0.3, 3.88, ZF + 0.03, 0.24);
  malla('x', 3.6, 7, 0.3, 3.88, ZF + 0.03, 0.24);

  // right picket gates with spear heads
  const tramos = [[7.2, 9.25], [9.4, 11.2], [11.4, 14.5]];
  for (const [a, b] of tramos) {
    caja(a, b, 0.2, 0.28, ZF - 0.03, ZF + 0.03, 'metal', NEGRO);
    caja(a, b, 1.95, 2.04, ZF - 0.03, ZF + 0.03, 'metal', NEGRO);
    const n = Math.round((b - a) / 0.27);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.018, x + 0.018, 0.12, 2.12, ZF - 0.018, ZF + 0.018, 'metal', NEGRO);
      cuad([x - 0.045, 2.12, ZF], [x, 2.07, ZF], [x + 0.045, 2.12, ZF], [x, 2.24, ZF], 'metal', NEGRO);
    }
  }
  caja(9.22, 9.32, 0.12, 2.12, Z0, Z1, 'metal', NEGRO);
  caja(9.34, 9.44, 0.12, 2.12, Z0, Z1, 'metal', NEGRO);
  caja(9.3, 9.36, 1, 1.1, Z0, Z1, 'metal', NEGRO);
  caja(10.95, 11.22, 1.05, 1.27, Z0 - 0.02, Z1, 'metal', NEGRO);
  malla('x', 7.2, 11.2, 2.04, 3.88, ZF + 0.03, 0.24);
  malla('x', 11.4, 14.5, 2.04, 3.88, ZF + 0.03, 0.24);
  // lattice column beside the right post
  caja(14.12, 14.17, 0.12, 3.9, Z0, Z1, 'metal', NEGRO);
  for (let i = 0; i < 12; i++) {
    const y = 0.25 + i * 0.3;
    cuad([14.15, y, ZF], [14.5, y + 0.3, ZF], [14.5, y + 0.26, ZF], [14.15, y - 0.04, ZF], 'metal', NEGRO);
  }

  // ---------- left side fence on low wall ----------
  caja(0.03, 0.2, 0, 0.9, 0.45, ZV, 'liso', AZUL);
  pano('izq', 0.45, ZV, 0, 0.9, 0.02, 'concreto', 0x858a8e);
  baranda('izq', 0.5, ZV, 0.9, 0.1, {alto: 1.15, color: 0x2a2c2f, cada: 0.25});
  for (const z of [3.8, 7.3, 10.85]) caja(0.04, 0.17, 0.85, H, z, z + 0.13, 'metal', NEGRO);
  caja(0.04, 0.17, H - 0.02, H + 0.1, 0.4, ZV, 'metal', NEGRO);
  malla('z', 0.45, ZV, 0.9, H, 0.12, 0.3);

  // ---------- razor wire ----------
  for (const x of [0.04, 2.9, 5.8, 8.8, 11.9, 14.55]) caja(x, x + 0.05, H + 0.1, 5.05, ZF - 0.025, ZF + 0.025, 'metal', NEGRO);
  function alambre(eje, a0, a1, fijo, vueltas) {
    const N = 9, r = 0.3, yc = H + 0.4, g = 0.012;
    const pt = k => {
      const t = k / N * Math.PI * 2;
      const a = a0 + 0.2 + (a1 - a0 - 0.4) * k / (N * vueltas) + 0.17 * Math.sin(t);
      const y = yc - r * Math.cos(t), q = fijo + 0.1 * Math.sin(t);
      return eje === 'x' ? [a, y, q] : [q, y, a];
    };
    for (let k = 0; k < N * vueltas; k++) {
      const A = pt(k), B = pt(k + 1);
      const dx = eje === 'x' ? g : 0, dz = eje === 'x' ? 0 : g;
      cuad([A[0] - dx, A[1] - g, A[2] - dz], [B[0] - dx, B[1] - g, B[2] - dz],
           [B[0] + dx, B[1] + g, B[2] + dz], [A[0] + dx, A[1] + g, A[2] + dz], 'metal', 0xa4a8aa);
    }
  }
  alambre('x', 0.05, 14.65, ZF, 40);
  alambre('z', 0.5, 10.9, 0.13, 26);
  caja(0, W, 4.84, 4.855, ZF - 0.008, ZF + 0.008, 'metal', 0x8f9395);
}
