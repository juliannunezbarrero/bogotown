export const medidas = { ancho: 16.9, fondo: 42.4, alto: 18.3 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9704f, BR2 = 0x98614a, BRD = 0x7d4e3b, RED = 0x6e2620, MARCO = 0x33291f;
  const DARK = 0x23262a, SOF = 0x8d857a, ROOF = 0x7c7a75, WHITE = 0xe6e6e2;
  const ZC = 1.1, ZS = 2.1, ZG = 2.5;      // centre bay, side bays, ground floor wall
  const X0 = 0.14, X1 = 16.76;
  const PB = 2.6, SILL = 3.8, WH = 1.45, FL = 2.5, RY = 15.9;

  // ---------- MASSING ----------
  caja(X0, X1, 0, PB, ZG, 14, 'ladrillo', BR2);
  caja(X0, X1, PB, RY, ZS, 14, 'ladrillo', BR);
  caja(3, 14, PB, RY, ZC, ZS, 'ladrillo', BR);
  caja(0.27, 13.5, 0, RY, 14, 28, 'ladrillo', BR);
  caja(13.5, 16.62, 0, PB, 14, 28, 'ladrillo', BR2);
  caja(0.4, 16.5, 0, RY, 28, 42.2, 'ladrillo', BR);

  // soffit of the projecting upper floors
  caja(3, 14, PB - 0.06, PB, ZC + 0.05, ZG, 'concreto', SOF);
  caja(X0, 3, PB - 0.06, PB, ZS + 0.03, ZG, 'concreto', SOF);
  caja(14, X1, PB - 0.06, PB, ZS + 0.03, ZG, 'concreto', SOF);

  // darker brick course at the foot of the upper floors
  caja(2.97, 14.03, PB, PB + 0.2, ZC - 0.03, ZC, 'ladrillo', BRD);
  caja(X0, 3, PB, PB + 0.2, ZS - 0.03, ZS, 'ladrillo', BRD);
  caja(14, X1, PB, PB + 0.2, ZS - 0.03, ZS, 'ladrillo', BRD);

  // ---------- STEPPED PARAPET ----------
  const cap = (a, b, c, d, y) => caja(a, b, y, y + 0.05, c, d, 'concreto', 0x7f5f50);
  const steps = [16.8, 17.15, 17.5, 17.15, 16.8];
  for (let i = 0; i < 5; i++) {
    const a = 3 + i * 2.2, b = a + 2.2;
    caja(a, b, RY, steps[i], ZC, ZC + 0.3, 'ladrillo', BR);
    cap(a, b, ZC, ZC + 0.3, steps[i]);
  }
  caja(3, 3.2, RY, 16.8, ZC + 0.3, ZS + 0.2, 'ladrillo', BR);
  caja(13.8, 14, RY, 16.8, ZC + 0.3, ZS + 0.2, 'ladrillo', BR);
  caja(X0, 3, RY, 16.4, ZS, ZS + 0.2, 'ladrillo', BR);
  cap(X0, 3, ZS, ZS + 0.2, 16.4);
  caja(14, X1, RY, 16.4, ZS, ZS + 0.2, 'ladrillo', BR);
  cap(14, X1, ZS, ZS + 0.2, 16.4);

  // side parapets, stepped on the left street side
  const lat = [[2.3, 6, 16.4], [6, 10, 16.75], [10, 14, 17.1]];
  for (const [a, b, h] of lat) {
    caja(X0, X0 + 0.2, RY, h, a, b, 'ladrillo', BR);
    cap(X0, X0 + 0.2, a, b, h);
  }
  caja(0.27, 0.47, RY, 17.1, 14, 21, 'ladrillo', BR);
  cap(0.27, 0.47, 14, 21, 17.1);
  caja(0.27, 0.47, RY, 16.75, 21, 28, 'ladrillo', BR);
  cap(0.27, 0.47, 21, 28, 16.75);
  caja(0.4, 0.6, RY, 16.4, 28, 42.2, 'ladrillo', BR);
  cap(0.4, 0.6, 28, 42.2, 16.4);
  caja(X1 - 0.2, X1, RY, 16.4, 2.3, 14, 'ladrillo', BR);
  caja(13.5, X1 - 0.2, RY, 16.4, 13.8, 14, 'ladrillo', BR);
  caja(13.3, 13.5, RY, 16.4, 14, 28, 'ladrillo', BR);
  caja(13.5, 16.5, RY, 16.4, 28, 28.2, 'ladrillo', BR);
  caja(16.3, 16.5, RY, 16.4, 28.2, 42.2, 'ladrillo', BR);
  caja(0.6, 16.3, RY, 16.4, 42, 42.2, 'ladrillo', BR);

  // ---------- ROOF ----------
  techo(0.34, 16.56, 2.3, 13.8, RY + 0.02, 'concreto', ROOF);
  techo(3.2, 13.8, 1.4, 2.3, RY + 0.02, 'concreto', ROOF);
  techo(0.47, 13.3, 13.8, 28, RY + 0.02, 'concreto', ROOF);
  techo(0.6, 16.3, 28.2, 42, RY + 0.02, 'concreto', ROOF);
  techo(13.5, 16.62, 14, 28, PB + 0.02, 'concreto', ROOF);
  caja(6.5, 10.5, RY, 17.7, 17, 22, 'ladrillo', BR2);
  caja(6.4, 10.6, 17.7, 17.82, 16.9, 22.1, 'concreto', 0x8a8780);
  pano('frente', 7, 7.9, RY + 0.02, 17.6, 16.98, 'metal', 0x5a5d5f);
  caja(5, 6.4, RY, 17.2, 31, 32.4, 'liso', 0x3b4248);
  caja(7, 8.4, RY, 17.2, 31, 32.4, 'liso', 0x3b4248);
  caja(10.0, 10.05, RY, 18.3, 1.42, 1.47, 'metal', 0x55585a);
  caja(9.8, 10.25, 17.8, 17.84, 1.43, 1.46, 'metal', 0x55585a);

  // ---------- MAIN FACADE WINDOWS ----------
  // fixed pane + narrow casement with a small transom, as in the photos
  const win = (cara, a0, a1, y0, y1, p, side, vid) => {
    const c = 0.31, o = { vidrio: vid, marco: MARCO, grosor: 0.045, saliente: 0.04 };
    if (side < 0) {
      ventana(cara, a0 + c, a1, y0, y1, p, o);
      ventana(cara, a0, a0 + c, y0, y1 - 0.3, p, o);
      ventana(cara, a0, a0 + c, y1 - 0.3, y1, p, o);
    } else {
      ventana(cara, a0, a1 - c, y0, y1, p, o);
      ventana(cara, a1 - c, a1, y0, y1 - 0.3, p, o);
      ventana(cara, a1 - c, a1, y1 - 0.3, y1, p, o);
    }
  };
  const D = 0x46505c, G = 0x8f949a, L = 0xb4b2ac, B = 0x7c8494;
  const cols = [
    // a0, a1, wall plane, casement side, glass/curtain tint per storey (2nd to 6th)
    [1.40, 2.50, ZS, 1, [G, B, L, D, D]],
    [3.45, 4.70, ZC, -1, [0x858b8b, D, B, G, B]],
    [6.75, 7.90, ZC, 1, [0x353c3a, L, L, D, B]],
    [8.80, 9.95, ZC, -1, [G, B, D, G, L]],
    [12.35, 13.60, ZC, 1, [0x8a2230, D, D, L, L]],
    [14.45, 15.50, ZS, -1, [0x2c6b7a, D, D, G, L]]
  ];
  for (const [a0, a1, p, s, tint] of cols) {
    for (let f = 0; f < 5; f++) {
      const y0 = SILL + f * FL;
      win('frente', a0, a1, y0, y0 + WH, p, s, tint[f]);
      caja(a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, p - 0.06, p, 'ladrillo', BRD);
      caja(a0 - 0.03, a1 + 0.03, y0 + WH, y0 + WH + 0.05, p - 0.03, p, 'liso', 0x4a3429);
    }
    // security bars on the second storey
    const n = 8;
    for (let k = 0; k <= n; k++) {
      const x = a0 + 0.03 + (a1 - a0 - 0.06) * k / n;
      caja(x - 0.009, x + 0.009, SILL, SILL + WH, p - 0.09, p - 0.07, 'metal', 0x3c3a36);
    }
    for (const h of [0.03, 0.62, 0.8, WH - 0.05])
      caja(a0, a1, SILL + h, SILL + h + 0.02, p - 0.09, p, 'metal', 0x3c3a36);
  }

  // open white casements
  const abierta = (x, dir, f) => {
    const y0 = SILL + f * FL + 0.08, y1 = y0 + 1.05, dx = 0.24 * dir, dz = -0.26, t = 0.13;
    const P = (u, y) => [x + dx * u, y, ZC + dz * u];
    const q = (u0, u1, a, b, m, c) => cuad(P(u0, a), P(u1, a), P(u1, b), P(u0, b), m, c);
    q(0, t, y0, y1, 'liso', WHITE);
    q(1 - t, 1, y0, y1, 'liso', WHITE);
    q(t, 1 - t, y0, y0 + 0.05, 'liso', WHITE);
    q(t, 1 - t, y1 - 0.05, y1, 'liso', WHITE);
    q(t, 1 - t, y0 + 0.05, y1 - 0.05, 'vidrio', 0x9aa0a4);
  };
  abierta(8.80, -1, 1);
  abierta(13.60, 1, 1);
  abierta(3.45, -1, 3);
  abierta(7.90, 1, 3);

  // ---------- GROUND FLOOR ----------
  caja(X0, X1, 0, 0.12, ZG - 0.15, ZG, 'concreto', 0x77736c);
  caja(X0, 0.8, 0, PB, ZS, ZG, 'ladrillo', BR);
  caja(16.2, X1, 0, PB, ZS, ZG, 'ladrillo', BR2);
  caja(2.85, 3.5, 0, PB, ZC + 0.15, ZG, 'liso', RED);
  caja(5.3, 5.8, 0, PB, ZC + 0.4, ZG, 'liso', RED);
  caja(10.7, 11.25, 0, PB, ZC + 0.4, ZG, 'liso', RED);
  caja(14.5, 14.66, 0, PB, ZS + 0.1, ZG, 'liso', RED);

  const reja = (a0, a1, y0, y1, n) => {
    for (let k = 0; k <= n; k++) {
      const x = a0 + 0.02 + (a1 - a0 - 0.04) * k / n;
      caja(x - 0.009, x + 0.009, y0, y1, ZG - 0.1, ZG - 0.08, 'metal', 0xa09c92);
    }
    for (let k = 0; k < 4; k++) {
      const y = y0 + (y1 - y0 - 0.02) * k / 3;
      caja(a0, a1, y, y + 0.02, ZG - 0.1, ZG, 'metal', 0xa09c92);
    }
  };
  const shop = { vidrio: 0x3d4547, marco: 0x2b2723, grosor: 0.06, saliente: 0.05 };
  // corner window and veterinary shop windows, above a low brick wall
  ventana('frente', 0.85, 2.8, 0.55, 2.48, ZG, { ...shop, nx: 3 });
  reja(0.85, 2.8, 0.55, 2.48, 12);
  ventana('frente', 3.55, 5.05, 0.55, 2.48, ZG, { ...shop, nx: 2 });
  reja(3.55, 5.05, 0.55, 2.48, 9);
  ventana('frente', 5.85, 8.0, 0.55, 2.48, ZG, { ...shop, nx: 3, ny: 2 });
  // glazed entrance with white gate
  ventana('frente', 8.05, 8.75, 0.12, 2.48, ZG, { ...shop, ny: 2 });
  ventana('frente', 8.75, 9.88, 0.12, 2.48, ZG, { ...shop, vidrio: 0x2f3334 });
  baranda('frente', 8.1, 9.8, 0.12, ZG - 0.1, { alto: 1.15, color: 0xc9c6bd, cada: 0.12 });
  caja(8.95, 9.8, 2.3, 2.44, ZG - 0.09, ZG, 'liso', 0xd8d4c8);
  // Kie poster
  caja(9.93, 10.68, 0.35, 2.5, ZG - 0.12, ZG, 'liso', 0x2a1c3c);
  aviso('frente', 9.96, 10.65, 2.05, 2.45, ZG - 0.135, 'Kie', { fondo: 0x2a1c3c, tinta: 0xffffff });
  pano('frente', 9.99, 10.62, 1.5, 2.0, ZG - 0.135, 'liso', 0x4b2d72);
  pano('frente', 9.99, 10.62, 1.36, 1.46, ZG - 0.135, 'liso', 0xd0356b);
  pano('frente', 9.99, 10.62, 0.45, 1.3, ZG - 0.135, 'liso', 0x3a2450);
  // yellow notice and residential entrance
  aviso('frente', 11.28, 11.58, 1.5, 2.1, ZG - 0.02, 'AQUÍ', { fondo: 0xe8c81e, tinta: 0x1c1c1c });
  pano('frente', 11.65, 12.75, 0.12, 2.4, ZG - 0.02, 'liso', 0x2a2522);
  ventana('frente', 11.65, 12.2, 0.12, 2.4, ZG - 0.02, { vidrio: 0x6d675c, marco: 0x4b4036 });
  pano('frente', 12.27, 12.7, 0.12, 2.3, ZG - 0.03, 'liso', 0x3a1f1a);
  caja(11.75, 12.2, 2.32, 2.54, ZG - 0.35, ZG - 0.3, 'liso', 0x1d1d1d);
  aviso('frente', 11.77, 12.18, 2.35, 2.5, ZG - 0.36, 'ENTRADA', { fondo: 0x1d1d1d, tinta: 0xe8c81e });
  // Servientrega shop
  caja(12.8, 12.95, 0, PB, ZG - 0.25, ZG, 'liso', RED);
  ventana('frente', 13.0, 14.48, 0.12, 2.3, ZG, { vidrio: 0x22272b, marco: 0x2a2a2a, nx: 2 });
  caja(12.9, 14.0, 2.2, PB, 1.7, 1.82, 'liso', 0x101216);
  aviso('frente', 12.92, 13.98, 2.24, 2.54, 1.685, 'DOS Y SI', { fondo: 0x101226, tinta: 0x9fb4ff });
  ventana('frente', 14.72, 16.15, 0.55, 2.48, ZG, { ...shop, nx: 2 });
  reja(14.72, 16.15, 0.55, 2.48, 8);

  // ---------- SIGNS ON THE UPPER WALL ----------
  aviso('frente', 3.45, 4.5, 3.43, 3.67, ZC - 0.02, 'CLINICA', { fondo: BR, tinta: 0xf2f2ee });
  caja(3.4, 7.85, 2.82, 3.38, ZC - 0.1, ZC, 'liso', 0x5b4034);
  aviso('frente', 3.43, 7.82, 2.85, 3.35, ZC - 0.115, 'VETERINARIA', { fondo: 0x875641, tinta: 0xf4f4f0 });
  aviso('frente', 8.5, 10.25, 2.9, 3.08, ZC - 0.02, 'CRA. 7 N°183-06', { fondo: BR, tinta: 0x2b2420 });
  caja(11.65, 14.3, 2.62, 3.12, ZC - 0.2, ZC, 'liso', 0xd5dbd5);
  aviso('frente', 11.69, 14.26, 2.66, 3.08, ZC - 0.215, 'SERVIENTREGA', { fondo: 0x168a45, tinta: 0xffffff });
  caja(14.15, X1, 2.62, 3.4, ZS - 0.4, ZS, 'liso', 0x17182a);
  aviso('frente', 14.18, 15.3, 2.95, 3.37, ZS - 0.415, 'Kie', { fondo: 0x17182a, tinta: 0xffffff });
  aviso('frente', 14.18, 15.6, 2.66, 2.93, ZS - 0.415, 'TU TIENDA DE TECNOLOGÍA', { fondo: 0x17182a, tinta: 0xe58a3a });
  pano('frente', 15.65, X1 - 0.04, 2.68, 3.34, ZS - 0.415, 'liso', 0x4a2f78);
  pano('frente', 15.85, 16.5, 2.85, 3.2, ZS - 0.425, 'liso', 0x2a7fb0);
  caja(15.0, X1, 3.4, 3.71, ZS - 0.4, ZS, 'liso', 0xd8d8d4);
  aviso('frente', 15.03, X1 - 0.03, 3.43, 3.68, ZS - 0.415, 'Bancolombia', { fondo: 0x1c1d20, tinta: 0xffffff });
  caja(X0 + 0.03, 0.75, 2.84, 3.06, ZS - 0.04, ZS, 'metal', 0x2f6b4f);

  // round "Dra Pet" logo
  const cx = 1.55, cy = 3.17;
  const disco = (r, z, c, x = cx, y = cy) => {
    const n = 24;
    for (let i = 0; i < n; i += 2) {
      const P = k => [x + r * Math.cos(2 * Math.PI * k / n), y + r * Math.sin(2 * Math.PI * k / n), z];
      cuad([x, y, z], P(i), P(i + 1), P(i + 2), 'liso', c);
    }
  };
  for (let i = 0; i < 24; i++) {
    const a = 2 * Math.PI * i / 24, b = 2 * Math.PI * (i + 1) / 24, r = 0.57;
    const xa = cx + r * Math.cos(a), ya = cy + r * Math.sin(a), xb = cx + r * Math.cos(b), yb = cy + r * Math.sin(b);
    cuad([xa, ya, ZS], [xb, yb, ZS], [xb, yb, ZS - 0.1], [xa, ya, ZS - 0.1], 'liso', 0x3a7fb4);
  }
  disco(0.57, ZS - 0.1, 0x5aa9dc);
  disco(0.37, ZS - 0.11, 0x17202a);
  disco(0.32, ZS - 0.12, 0x5aa9dc);
  aviso('frente', cx - 0.36, cx + 0.36, cy + 0.36, cy + 0.48, ZS - 0.125, 'VETERINARIA', { fondo: 0x5aa9dc, tinta: 0x17202a });
  caja(cx - 0.72, cx + 0.72, cy - 0.12, cy + 0.12, ZS - 0.14, ZS, 'liso', 0x17202a);
  aviso('frente', cx - 0.7, cx - 0.24, cy - 0.1, cy + 0.1, ZS - 0.15, 'DRA', { fondo: 0x17202a, tinta: 0xffffff });
  aviso('frente', cx + 0.24, cx + 0.7, cy - 0.1, cy + 0.1, ZS - 0.15, 'PET', { fondo: 0x17202a, tinta: 0xffffff });
  disco(0.21, ZS - 0.155, 0x5aa9dc);
  disco(0.11, ZS - 0.165, 0xe9eef0);
  disco(0.05, ZS - 0.17, 0x17202a, cx - 0.12, cy + 0.06);
  disco(0.05, ZS - 0.17, 0x17202a, cx + 0.12, cy + 0.06);

  // ---------- LEFT SIDE (secondary street, inferred) ----------
  const izq = [[5.2, X0], [8.6, X0], [11.8, X0], [16, 0.27], [19.5, 0.27], [23, 0.27], [26, 0.27], [30, 0.4], [33.5, 0.4], [37, 0.4], [40, 0.4]];
  const tl = [G, D, B, L, D];
  izq.forEach(([z, p], i) => {
    for (let f = 0; f < 5; f++) {
      const y0 = SILL + f * FL, vid = tl[(i * 2 + f) % 5];
      // full casement detail near the main street, one simple window per opening at the far back
      if (i < 7) win('izq', z - 0.6, z + 0.6, y0, y0 + WH, p, i % 2 ? 1 : -1, vid);
      else ventana('izq', z - 0.6, z + 0.6, y0, y0 + WH, p, { vidrio: vid, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 2 });
      caja(p - 0.05, p, y0 - 0.08, y0, z - 0.65, z + 0.65, 'ladrillo', BRD);
    }
  });
  ventana('izq', 3.0, 5.4, 0.55, 2.45, X0, { ...shop, nx: 3 });
  ventana('izq', 7.6, 9.6, 1.2, 2.4, X0, { ...shop, nx: 2 });
  pano('izq', 16, 19, 0, 2.4, 0.25, 'metal', 0x6a6d6e);
  for (let k = 1; k < 8; k++) caja(0.23, 0.27, k * 0.3, k * 0.3 + 0.03, 16, 19, 'metal', 0x4c4f50);
  pano('izq', 22, 23, 0, 2.2, 0.25, 'metal', 0x4a3a30);
  ventana('izq', 30, 32, 1.2, 2.4, 0.4, { ...shop, nx: 2 });
  ventana('izq', 35, 37, 1.2, 2.4, 0.4, { ...shop, nx: 2 });

  // ---------- RIGHT SIDE: party wall, windows only in the light well ----------
  for (let i = 0; i < 4; i++) for (let f = 0; f < 5; f++) {
    const z = 16 + i * 3.3, y0 = SILL + f * FL;
    ventana('der', z - 0.6, z + 0.6, y0, y0 + WH, 13.5, { vidrio: tl[(i + f) % 5], marco: MARCO, grosor: 0.05 });
  }

  // ---------- BACK ----------
  [2.4, 5.4, 8.45, 11.5, 14.5].forEach((x, i) => {
    for (let f = 0; f < 5; f++) {
      const y0 = SILL + f * FL;
      ventana('fondo', x - 0.62, x + 0.62, y0, y0 + WH, 42.2, { vidrio: tl[(i + f) % 5], marco: MARCO, grosor: 0.05, nx: 2 });
      caja(x - 0.67, x + 0.67, y0 - 0.08, y0, 42.2, 42.25, 'ladrillo', BRD);
    }
  });
  pano('fondo', 7.9, 9.0, 0, 2.2, 42.22, 'metal', 0x4a3a30);
  ventana('fondo', 3, 5, 1.1, 2.3, 42.2, { ...shop, nx: 2 });
  ventana('fondo', 12, 14, 1.1, 2.3, 42.2, { ...shop, nx: 2 });
}
