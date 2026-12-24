export const medidas = { ancho: 19.0, fondo: 31.2, alto: 18.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa85c43, BR2 = 0x964e38, BR3 = 0xb0654a, MARCO = 0x2b2523, NEGRO = 0x1a1a1c;
  const OSC = 0x2c3136, GRIS = 0x8a8780, CREMA = 0xb9aa94, VERDE = 0x3f5a2a;
  const L = 3.15, R = 15.85;
  const Y0 = 5.7, P = 2.6;

  // ---------- ground floor / podium ----------
  caja(3.02, 15.98, 0, 5.6, 1.3, 31.2, 'ladrillo', BR);
  caja(0, 3.02, 0, 5.6, 4.6, 31.2, 'ladrillo', BR);
  caja(0, 3.02, 4.8, 5.6, 1.6, 4.6, 'ladrillo', BR);
  cuad([0, 4.79, 1.6], [3.02, 4.79, 1.6], [3.02, 4.79, 4.6], [0, 4.79, 4.6], 'liso', CREMA);
  caja(15.98, 19, 0, 5.4, 2.2, 31.2, 'ladrillo', BR);
  caja(15.98, 19, 5.4, 5.5, 2.15, 2.5, 'ladrillo', BR2);
  techo(0.1, 3.1, 1.7, 31.1, 5.62, 'concreto', GRIS);
  techo(15.9, 18.9, 2.6, 31.1, 5.42, 'concreto', GRIS);
  techo(3.1, 15.9, 27, 31.1, 5.62, 'concreto', GRIS);

  // main entrance: pillar, steps, landing, door
  caja(0, 0.4, 0, 4.8, 1.6, 2.1, 'ladrillo', BR);
  caja(0, 0.9, 0, 2.1, 1.6, 4.6, 'ladrillo', BR2);
  caja(0.42, 0.85, 2.1, 2.35, 1.65, 4.5, 'liso', VERDE);
  for (let i = 0; i < 9; i++) {
    caja(0.9, 3.02, 0, 1.6 * (i + 1) / 9, 1.6 + i * 0.2, 1.8 + i * 0.2, 'concreto', 0xa79a88);
  }
  caja(0.9, 3.02, 0, 1.6, 3.4, 4.6, 'concreto', 0xa79a88);
  ventana('frente', 0.95, 2.95, 1.6, 4.6, 4.6, {vidrio: 0x25282b, marco: NEGRO, nx: 6, ny: 2});

  // dark lobby opening
  ventana('frente', 3.85, 5.4, 1.7, 4.6, 1.3, {vidrio: 0x25282b, marco: NEGRO, nx: 3, ny: 1});

  // latticed ground floor windows
  const reja = (a0, a1, y0, y1, z) => {
    const s = 1.6, w = (y1 - y0) / s, t = 0.03;
    for (let c = a0 - w + 0.12; c < a1 - 0.05; c += 0.24) {
      const xa = Math.max(a0, c), xb = Math.min(a1 - t, c + w);
      if (xb - xa < 0.03) continue;
      const ya = y0 + (xa - c) * s, yb = y0 + (xb - c) * s;
      cuad([xa, ya, z], [xa + t, ya, z], [xb + t, yb, z], [xb, yb, z], 'metal', NEGRO);
      const yc = y0 + y1 - ya, yd = y0 + y1 - yb;
      cuad([xa, yc, z], [xa + t, yc, z], [xb + t, yd, z], [xb, yd, z], 'metal', NEGRO);
    }
  };
  for (const [a, b] of [[6.4, 8.3], [10.4, 12.4], [13.2, 15.2]]) {
    ventana('frente', a, b, 2.7, 4.65, 1.3, {vidrio: 0x9aa3a3, marco: NEGRO});
    reja(a + 0.05, b - 0.05, 2.75, 4.6, 1.25);
  }
  caja(13.5, 13.56, 2.7, 4.65, 1.22, 1.3, 'metal', NEGRO);

  // garage door and corbelled brick lintel
  caja(5.45, 8.75, 0, 1.95, 1.2, 1.3, 'liso', 0x8a4a26);
  for (let i = 1; i < 8; i++) caja(5.45, 8.75, i * 0.24, i * 0.24 + 0.03, 1.17, 1.2, 'liso', 0x5c2f18);
  for (let i = 0; i < 5; i++) {
    caja(5.4, 8.75, 1.95 + i * 0.12, 2.07 + i * 0.12, 0.95 - i * 0.07, 1.3, 'ladrillo', i % 2 ? BR2 : BR3);
  }

  // planters
  caja(3.1, 5.4, 0, 2.15, -1.3, 1.3, 'ladrillo', BR);
  caja(3.05, 5.45, 2.15, 2.25, -1.35, 1.3, 'ladrillo', BR2);
  caja(3.2, 5.3, 2.25, 2.45, -1.2, 0.6, 'liso', VERDE);
  caja(9.8, 15.95, 0, 2.3, -0.6, 1.3, 'ladrillo', BR);
  caja(9.75, 15.98, 2.3, 2.4, -0.65, 1.3, 'ladrillo', BR2);
  caja(9.95, 15.8, 2.4, 2.65, -0.45, 0.9, 'liso', VERDE);
  caja(8.8, 15.95, 0, 1.45, -1.0, 1.3, 'ladrillo', BR);
  caja(10.0, 15.95, 0, 0.75, -1.45, -1.0, 'ladrillo', BR);
  caja(10.1, 15.85, 0.75, 0.95, -1.38, -1.0, 'liso', VERDE);
  caja(15.98, 19, 0, 1.5, 1.6, 2.2, 'ladrillo', BR);
  caja(16.1, 18.9, 1.5, 1.8, 1.7, 2.2, 'liso', VERDE);

  // ---------- front tower ----------
  caja(L, R, 4.9, 15.7, 0.35, 14, 'ladrillo', BR);
  cuad([L, 4.88, 0], [R, 4.88, 0], [R, 4.88, 1.3], [L, 4.88, 1.3], 'liso', CREMA);
  caja(L, R, 4.9, Y0, 0, 0.35, 'ladrillo', BR);
  caja(L, R, 15.35, 16.2, 0, 0.35, 'ladrillo', BR);
  caja(L, L + 0.22, 15.7, 16.2, 0.35, 14, 'ladrillo', BR);
  caja(R - 0.22, R, 15.7, 16.2, 0.35, 14, 'ladrillo', BR);
  caja(L + 0.22, R - 0.22, 15.7, 16.2, 13.78, 14, 'ladrillo', BR);
  caja(L - 0.04, R + 0.04, 16.2, 16.26, -0.04, 0.4, 'ladrillo', BR2);
  techo(L + 0.22, R - 0.22, 0.35, 13.78, 15.72, 'concreto', GRIS);
  caja(5.4, 6.2, Y0, 15.35, 0, 0.35, 'ladrillo', BR);
  caja(12.5, 13.3, Y0, 15.35, 0, 0.35, 'ladrillo', BR);

  // corner windows: glass wraps around the corner, brick bands project
  const vIzq = [0xb4babb, 0x6f7f82, 0x8f9a9c, 0x5d6a72];
  const vDer = [0x6c7a84, 0x76848e, 0x9ba4a3, 0x707c84];
  for (let i = 0; i < 4; i++) {
    const a = Y0 + i * P, b = a + 1.85;
    caja(L, 5.4, a, b, 0.02, 0.35, 'vidrio', vIzq[i]);
    caja(13.3, R, a, b, 0.02, 0.35, 'vidrio', vDer[i]);
    ventana('frente', L, 5.4, a, b, 0.02, {vidrio: vIzq[i], marco: MARCO});
    ventana('frente', 13.3, R, a, b, 0.02, {vidrio: vDer[i], marco: MARCO});
    ventana('izq', 0.05, 1.0, a, b, L, {vidrio: vIzq[i], marco: MARCO});
    ventana('der', 0.05, 1.0, a, b, R, {vidrio: vDer[i], marco: MARCO});
    caja(4.95, 5.01, a, b, -0.04, 0.02, 'metal', MARCO);
    caja(13.65, 13.71, a, b, -0.04, 0.02, 'metal', MARCO);
    caja(L, 5.4, a + 0.3, a + 0.35, -0.04, 0.02, 'metal', MARCO);
    caja(13.3, R, a + 0.3, a + 0.35, -0.04, 0.02, 'metal', MARCO);
    // projecting brick bands under each corner window
    const h0 = i === 0 ? a - 0.35 : a - 0.75;
    caja(L - 0.08, 5.45, h0, a - 0.1, -0.12, 1.1, 'ladrillo', BR);
    caja(13.25, R + 0.08, h0, a - 0.1, -0.12, 1.1, 'ladrillo', BR);
    caja(L - 0.12, 5.5, a - 0.1, a, -0.18, 1.12, 'ladrillo', BR2);
    caja(13.2, R + 0.12, a - 0.1, a, -0.18, 1.12, 'ladrillo', BR2);
  }

  // recessed vertical glass strips beside the chimney
  const vA = [0xb0b6b4, 0xa3aaa6, 0x7b888c, 0x5b666e];
  const vB = [0x9aa39f, 0x4a5358, 0xa9b0ae, 0x747f86];
  for (const [a0, a1, cols] of [[6.2, 8.4, vA], [10.0, 12.5, vB]]) {
    for (let i = 0; i < 4; i++) {
      const a = Y0 + i * P;
      const b = i === 3 ? 15.35 : a + 1.75;
      ventana('frente', a0, a1, a, b, 0.33, {vidrio: cols[i], marco: MARCO});
      caja(a0, a1, a + 0.28, a + 0.33, 0.25, 0.33, 'metal', MARCO);
      if (i < 3) ventana('frente', a0, a1, b, a + P, 0.33, {vidrio: OSC, marco: MARCO});
    }
    caja(a0, a1, Y0 - 0.08, Y0 + 0.02, -0.08, 0.3, 'ladrillo', BR2);
  }

  // sale signs on the first upper floor
  aviso('frente', 6.75, 8.25, 6.2, 7.2, 0.2, 'SE VENDE', {fondo: 0xf2f2f0, tinta: 0xb3262b});
  aviso('frente', 4.0, 4.5, 6.55, 6.85, -0.06, 'SE VENDE', {fondo: 0xf0e4e0, tinta: 0xc0393b});

  // ---------- brick chimney shaft with corbelled base ----------
  caja(8.4, 10.0, 4.9, 17.0, -0.7, 1.3, 'ladrillo', BR);
  caja(8.36, 10.04, 17.0, 17.15, -0.74, 1.34, 'ladrillo', BR2);
  caja(8.4, 10.0, 17.15, 18.2, -0.7, 1.3, 'ladrillo', BR);
  caja(8.37, 10.03, 18.2, 18.3, -0.73, 1.33, 'ladrillo', BR2);
  for (let i = 0; i < 10; i++) {
    const y1 = 4.9 - i * 0.14, d = i * 0.035 + (i % 2 ? 0.04 : 0);
    caja(8.4 + d, 10.0 - d * 0.5, y1 - 0.14, y1, -0.7 + d * 1.6, 1.3, 'ladrillo', i % 2 ? BR2 : BR3);
  }
  caja(8.75, 9.82, 0, 3.5, -0.1, 1.3, 'ladrillo', BR);
  // light stone plaque
  pano('frente', 9.4, 9.95, 5.35, 5.7, -0.72, 'liso', 0xc9a593);

  // ---------- rear volume ----------
  const L2 = 3.9, R2 = 15.1;
  caja(L2, R2, 5.6, 15.2, 14, 27, 'ladrillo', BR);
  caja(L2, L2 + 0.2, 15.2, 15.6, 14, 27, 'ladrillo', BR2);
  caja(R2 - 0.2, R2, 15.2, 15.6, 14, 27, 'ladrillo', BR2);
  caja(L2 + 0.2, R2 - 0.2, 15.2, 15.6, 26.8, 27, 'ladrillo', BR2);
  techo(L2 + 0.2, R2 - 0.2, 14, 26.8, 15.22, 'concreto', GRIS);

  // side and rear windows
  for (let i = 0; i < 4; i++) {
    const a = Y0 + i * P;
    for (const [cara, p, p2] of [['izq', L, L2], ['der', R, R2]]) {
      ventana(cara, 4.0, 5.1, a + 0.75, a + 1.6, p, {vidrio: 0x4c575e, marco: MARCO});
      ventana(cara, 7.2, 9.0, a + 0.3, a + 1.75, p, {vidrio: 0x8b979c, marco: MARCO, nx: 2});
      ventana(cara, 9.8, 11.6, a + 0.3, a + 1.75, p, {vidrio: 0x76848b, marco: MARCO, nx: 2});
      ventana(cara, 15.6, 17.6, a + 0.3, a + 1.75, p2, {vidrio: 0x8b979c, marco: MARCO, nx: 2});
      ventana(cara, 18.8, 20.8, a + 0.3, a + 1.75, p2, {vidrio: 0x76848b, marco: MARCO, nx: 2});
      ventana(cara, 23.2, 24.4, a + 0.75, a + 1.6, p2, {vidrio: 0x4c575e, marco: MARCO});
    }
    for (const [a0, a1] of [[4.5, 7.1], [8.4, 10.6], [11.9, 14.5]]) {
      ventana('fondo', a0, a1, a + 0.2, a + 1.8, 27, {vidrio: 0x7c898f, marco: MARCO, nx: 2});
    }
  }
  for (const [a0, a1] of [[2, 4.5], [8.2, 10.8], [14.5, 17]]) {
    ventana('fondo', a0, a1, 2.3, 4.3, 31.14, {vidrio: 0x66737a, marco: MARCO, nx: 2});
  }

  // ---------- roof: stair and lift housing ----------
  caja(7.6, 11.4, 15.7, 17.5, 8, 12, 'ladrillo', BR);
  caja(7.5, 11.5, 17.5, 17.62, 7.9, 12.1, 'concreto', GRIS);
  caja(8.0, 8.9, 15.7, 17.3, 7.95, 8, 'metal', 0x55585a);

  // ---------- black terrace railings ----------
  baranda('frente', 0.05, 3.12, 5.6, 1.72, {alto: 1.15, color: NEGRO, cada: 0.15});
  baranda('izq', 1.72, 14, 5.6, 0.1, {alto: 1.15, color: NEGRO, cada: 0.3});
  baranda('frente', 15.9, 18.95, 5.5, 2.32, {alto: 1.15, color: NEGRO, cada: 0.15});
  baranda('der', 2.6, 14, 5.4, 18.9, {alto: 1.15, color: NEGRO, cada: 0.3});
}
