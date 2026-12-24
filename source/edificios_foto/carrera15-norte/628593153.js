export const medidas = { ancho: 41.9, fondo: 30.7, alto: 31.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9653f, BR2 = 0x96563a, WH = 0xcbc9bc, DK = 0x17191c, FR = 0x202225;
  const GL = 0x46525c, GL2 = 0x5d6a73, PAN = 0x1d2126, ROOF = 0x77746d;

  // The real building is slightly rotated in its lot:
  // u = along the facade, v = depth behind the white fascia.
  const X = (u, v) => u - 0.11 * v;
  const Z = (u, v) => 5.1 - 0.106 * (u - 5) + v;
  const P = (u, y, v) => [X(u, v), y, Z(u, v)];

  function B(u0, u1, y0, y1, v0, v1, m, c) {
    cuad(P(u0, y0, v0), P(u1, y0, v0), P(u1, y1, v0), P(u0, y1, v0), m, c);
    cuad(P(u1, y0, v1), P(u0, y0, v1), P(u0, y1, v1), P(u1, y1, v1), m, c);
    cuad(P(u0, y0, v1), P(u0, y0, v0), P(u0, y1, v0), P(u0, y1, v1), m, c);
    cuad(P(u1, y0, v0), P(u1, y0, v1), P(u1, y1, v1), P(u1, y1, v0), m, c);
    cuad(P(u0, y1, v0), P(u1, y1, v0), P(u1, y1, v1), P(u0, y1, v1), m, c);
    cuad(P(u0, y0, v1), P(u1, y0, v1), P(u1, y0, v0), P(u0, y0, v0), m, c);
  }
  // Rectangle on the wall A->B (left to right seen from outside), offset o outwards
  function q(A, D, s0, s1, y0, y1, o, m, c) {
    const du = D[0] - A[0], dv = D[1] - A[1], L = Math.sqrt(du * du + dv * dv);
    const a = du / L, b = dv / L;
    const pt = (s, y) => P(A[0] + a * s + b * o, y, A[1] + b * s - a * o);
    cuad(pt(s0, y0), pt(s1, y0), pt(s1, y1), pt(s0, y1), m, c);
  }
  function len(A, D) {
    return Math.sqrt((D[0] - A[0]) * (D[0] - A[0]) + (D[1] - A[1]) * (D[1] - A[1]));
  }
  // Window; when striped, dark spandrel panels alternate with glass
  function win(A, D, y0, y1, nx, ny, striped, col) {
    const L = len(A, D), h = (y1 - y0) / ny, t = 0.07;
    if (striped) {
      for (let j = 0; j < ny; j++) {
        q(A, D, 0, L, y0 + j * h, y0 + (j + 1) * h, 0.04, 'vidrio', j % 2 ? PAN : (j % 4 ? GL2 : GL));
      }
    } else {
      q(A, D, 0, L, y0, y1, 0.04, 'vidrio', col || GL);
    }
    for (let i = 0; i <= nx; i++) {
      const s = Math.min(L - t, Math.max(0, i * L / nx - t / 2));
      q(A, D, s, s + t, y0, y1, 0.08, 'metal', FR);
    }
    for (let j = 0; j <= ny; j++) {
      const y = Math.min(y1 - t, Math.max(y0, y0 + j * h - t / 2));
      q(A, D, 0, L, y, y + t, 0.08, 'metal', FR);
    }
  }
  // ---------- MASSING ----------
  B(4.3, 41.6, 0, 6, 7, 25, 'ladrillo', BR2);          // ground floor and mezzanine
  B(4.3, 6.1, 0, 6, 2.5, 7, 'ladrillo', BR);           // left corner pier
  B(41, 41.6, 0, 5.8, 0.3, 7, 'ladrillo', BR);         // right end wall
  B(3.5, 37.2, 6, 23.3, 2.1, 25, 'ladrillo', BR);      // upper floors
  B(37.2, 41.6, 5.8, 23.3, 2.6, 25, 'ladrillo', BR);
  B(5, 41.8, 5.65, 8.1, 0.45, 2.6, 'ladrillo', BR2);   // deck behind the fascia
  B(5, 41.8, 5.85, 8.4, 0, 0.45, 'concreto', WH);      // white fascia
  B(5, 41.8, 8.4, 8.47, -0.03, 0.5, 'liso', 0xa9a89d);

  // ---------- BANDED MAIN FACADE ----------
  B(8.6, 37, 10, 23.3, 1.9, 2.2, 'ladrillo', BR);
  B(35.2, 37, 10, 23.3, 1.4, 1.9, 'ladrillo', BR);
  for (let k = 0; k < 5; k++) {
    B(8.6, 35.2, 10 + 3 * k, 11.3 + 3 * k, 1.4, 1.9, 'ladrillo', BR);
    B(8.6, 35.2, 10 + 3 * k, 10.1 + 3 * k, 1.36, 1.5, 'ladrillo', 0x74432e);
  }
  const MOD = 26.6 / 7.5;
  for (let r = 0; r < 5; r++) {
    const y0 = r === 0 ? 8.15 : 8.3 + 3 * r;
    const y1 = 10 + 3 * r;
    const v = r === 0 ? 2.1 : 1.9;
    q([8.6, v], [35.2, v], 0, 26.6, y0, y1, 0.015, 'metal', DK);
    for (let m = 0; m < 8; m++) {
      const a = 8.6 + m * MOD;
      for (let i = 0; i < 2; i++) {
        const u0 = a + i * 1.45 + 0.02, u1 = u0 + 1.42;
        if (u1 > 35.25) continue;
        const light = (m * 5 + r * 3 + i) % 7 === 0;
        ventana('frente', X(u0, v), X(u1, v), y0, y1, Z(u1, v) - 0.03,
          { vidrio: light ? 0x7d8a92 : GL, marco: FR, grosor: 0.06, saliente: 0.05 });
      }
      if (m < 7) {
        // narrow ventilation pane between pairs of mullions
        q([a + 2.98, v], [a + 3.48, v], 0, 0.5, y0 + 0.08, y1 - 0.08, 0.06, 'vidrio', 0x24292e);
        B(a + 2.92, a + 3.0, y0, y1, v - 0.14, v, 'metal', FR);
        B(a + 3.46, a + 3.54, y0, y1, v - 0.14, v, 'metal', FR);
      }
    }
  }

  // ---------- LEFT GLASS CORNER ----------
  win([3.5, 2.1], [6.1, 2.1], 8.6, 22.3, 2, 10, true);
  win([3.5, 6.6], [3.5, 2.1], 8.6, 22.3, 3, 10, true);
  B(3.42, 3.56, 8.6, 22.3, 2.02, 2.16, 'metal', FR);

  // ---------- RIGHT TOWER, OBLIQUE FACE ----------
  const TA = [37, 2.3], TB = [41.6, 0.9], yt0 = 8, yt1 = 23.9;
  const TL = len(TA, TB);
  q(TA, TB, 0, TL, yt0, yt1, 0, 'ladrillo', BR);
  cuad(P(41.6, yt0, 0.9), P(41.6, yt0, 9), P(41.6, yt1, 9), P(41.6, yt1, 0.9), 'ladrillo', BR);
  cuad(P(37, yt0, 9), P(37, yt0, 2.3), P(37, yt1, 2.3), P(37, yt1, 9), 'ladrillo', BR);
  cuad(P(41.6, yt0, 9), P(37, yt0, 9), P(37, yt1, 9), P(41.6, yt1, 9), 'ladrillo', BR);
  cuad(P(37, yt1, 2.3), P(41.6, yt1, 0.9), P(41.6, yt1, 9), P(37, yt1, 9), 'concreto', ROOF);
  const tp = f => [TA[0] + (TB[0] - TA[0]) * f, TA[1] + (TB[1] - TA[1]) * f];
  win(tp(0.13), tp(0.8), 21, 22.5, 2, 1, false);
  win(tp(0.13), tp(0.8), 8.5, 19.6, 2, 8, true);
  // thin roof railing on the tower
  q(TA, TB, 0, TL, 24.2, 24.25, 0, 'metal', 0x55585a);
  for (let i = 0; i <= 4; i++) {
    const s = i * (TL - 0.05) / 4;
    q(TA, TB, s, s + 0.05, 23.9, 24.25, 0, 'metal', 0x55585a);
  }

  // ---------- LEFT SIDE ----------
  B(3.0, 3.5, 6.6, 22.9, 9, 17.5, 'ladrillo', BR);
  win([3.0, 14], [3.0, 12.6], 7.7, 21.8, 1, 10, true);
  for (let r = 0; r < 5; r++) {
    const y0 = 8.3 + 3 * r;
    win([3.5, 24.8], [3.5, 20.8], y0, y0 + 1.7, 3, 1, false);
    B(3.15, 3.5, y0 - 1.3, y0, 20.5, 25, 'ladrillo', BR);
  }
  B(3.15, 3.5, 22, 23.3, 20.5, 25, 'ladrillo', BR);
  // shops and mezzanine below the overhang
  win([4.3, 13], [4.3, 6.2], 3.5, 5.5, 5, 1, false);
  win([4.3, 13], [4.3, 6.2], 0.25, 2.8, 4, 1, false, 0x39424a);
  q([4.3, 13], [4.3, 6.2], 0, 6.8, 2.85, 3.4, 0.06, 'liso', 0x25282c);
  q([4.3, 19], [4.3, 14], 0, 5, 3.6, 5.8, 0.03, 'liso', DK);
  for (let i = 0; i <= 14; i++) {
    B(4.2, 4.26, 3.6, 5.8, 14 + i * 0.35, 14.06 + i * 0.35, 'metal', 0x3a3029);
  }
  win([4.3, 19], [4.3, 14], 0.2, 2.7, 3, 1, false, 0x39424a);
  aviso('izq', Z(3.5, 6.8), Z(3.5, 9.6), 6.05, 6.58, X(3.5, 9.6) - 0.03, 'PELUQUERIA', { fondo: BR, tinta: 0xe6e0d2 });

  // ---------- BACK AND RIGHT SIDES ----------
  for (let r = 0; r < 5; r++) {
    const y0 = 8.3 + 3 * r;
    for (let i = 0; i < 6; i++) {
      const u1 = 40.4 - i * 6.2;
      win([u1, 25], [u1 - 4.4, 25], y0, y0 + 1.6, 3, 1, false);
    }
    for (let i = 0; i < 2; i++) {
      win([41.6, 12 + i * 6.5], [41.6, 14.6 + i * 6.5], y0, y0 + 1.5, 2, 1, false);
    }
  }
  for (let i = 0; i < 5; i++) {
    win([39.5 - i * 7, 25], [36.5 - i * 7, 25], 3.6, 5.2, 2, 1, false);
  }
  q([24, 25], [20, 25], 0, 4, 0, 2.9, 0.05, 'metal', 0x4a4d50);

  // ---------- STREET LEVEL ----------
  // brick and white columns
  B(13.1, 14.2, 0, 5.7, 0.3, 1.4, 'ladrillo', BR);
  B(26.6, 27.7, 0, 5.7, 0.3, 1.4, 'ladrillo', BR);
  B(10.7, 11.4, 0, 6, 2.3, 3.1, 'liso', 0xd3d0c5);
  // entrance stair
  q([6.1, 7], [12.8, 7], 0, 6.7, 2.2, 5.6, 0.03, 'liso', DK);
  for (let i = 0; i < 10; i++) {
    B(6.3, 10.6, i * 0.22, (i + 1) * 0.22, 3.2 + i * 0.36, 7, 'concreto', i % 2 ? 0x77716a : 0x857f77);
  }
  win([6.6, 7], [10.4, 7], 2.25, 4.9, 4, 1, false, 0x2c343a);
  for (let i = 0; i < 6; i++) {
    B(10.6, 10.66, 0, 1 + i * 0.4, 3.3 + i * 0.7, 3.36 + i * 0.7, 'metal', FR);
  }
  // shopfronts and mezzanine ribbon
  const signs = [0x2c6b3a, 0x202326, 0x5b8f3c, 0xd8d6cc, 0x3f8a4a, 0x2f6fa0];
  for (let i = 0; i < 6; i++) {
    const u = 12.9 + i * 3.9;
    win([u, 7], [u + 3.6, 7], 0.1, 2.8, 4, 1, false, i % 2 ? 0x4b565d : 0x3a444b);
    B(u, u + 3.6, 2.85, 3.5, 6.8, 7, 'liso', signs[i]);
    win([u, 7], [u + 3.8, 7], 4.3, 5.5, 3, 1, false, 0x353e45);
  }
  B(12.8, 36.4, 3.6, 4.25, 6.7, 7, 'liso', 0x9a6a4d);
  // passage at the right end
  q([37, 7], [40.6, 7], 0, 3.6, 0, 3.3, 0.03, 'liso', DK);
  B(37, 40.6, 3.4, 4, 6.8, 7, 'liso', 0x2f79ad);

  // entrance canopy with horizontal slats
  B(14.4, 21.6, 3.9, 4.75, -0.4, 7, 'metal', 0x2b333a);
  for (let i = 0; i < 4; i++) {
    B(14.3, 21.7, 3.93 + i * 0.22, 4.02 + i * 0.22, -0.48, -0.4, 'metal', 0x657480);
  }
  for (let i = 0; i < 2; i++) {
    const u = 15 + i * 5.6;
    cuad(P(u, 4.75, -0.4), P(u + 0.06, 4.75, -0.4), P(u + 0.06, 6.9, 0), P(u, 6.9, 0), 'metal', 0x4c5358);
  }

  // ---------- ROOF ----------
  cuad(P(3.5, 23.33, 2.1), P(41.6, 23.33, 2.7), P(41.6, 23.33, 25), P(3.5, 23.33, 25), 'concreto', ROOF);
  B(3.5, 3.75, 23.3, 23.6, 6.5, 25, 'ladrillo', BR);
  B(3.5, 41.6, 23.3, 23.6, 24.75, 25, 'ladrillo', BR);
  B(41.35, 41.6, 23.3, 23.6, 9, 25, 'ladrillo', BR);
  // dark glazed penthouse
  B(3.9, 8.7, 23.3, 24.6, 2.6, 6.6, 'metal', PAN);
  B(8.6, 28.6, 23.3, 24.6, 1.8, 9, 'metal', PAN);
  win([3.9, 2.6], [8.6, 2.6], 23.45, 24.5, 4, 1, false, 0x30373d);
  win([3.9, 6.6], [3.9, 2.6], 23.45, 24.5, 3, 1, false, 0x30373d);
  win([8.6, 1.8], [28.6, 1.8], 23.45, 24.5, 15, 1, false, 0x30373d);
  B(3.65, 8.7, 24.6, 24.74, 2.35, 6.8, 'metal', DK);
  B(8.4, 28.7, 24.6, 24.74, 1.5, 9.2, 'metal', DK);
  // stepped brick attic
  B(28.6, 33.4, 23.3, 24.4, 1.9, 9, 'ladrillo', BR);
  B(33.4, 35.8, 23.3, 23.8, 1.9, 9, 'ladrillo', BR);
  // lift and stair core
  B(17, 23, 23.3, 25.6, 14, 19, 'ladrillo', BR2);
  B(16.9, 23.1, 25.6, 25.72, 13.9, 19.1, 'concreto', ROOF);

  // lattice mast
  for (let i = 0; i < 2; i++) {
    B(24 + i * 0.3, 24.06 + i * 0.3, 24.7, 31.1, 5, 5.06, 'metal', 0x8d8f91);
  }
  for (let i = 0; i < 12; i++) {
    B(24, 24.36, 24.95 + i * 0.52, 25 + i * 0.52, 5, 5.06, 'metal', 0x8d8f91);
  }
  // mobile phone antennas
  const ant = [[13.2, 24.7], [30.8, 24.4]];
  for (let k = 0; k < 2; k++) {
    const u = ant[k][0], y = ant[k][1];
    B(u, u + 0.1, y, y + 2.8, 4, 4.1, 'metal', 0x8d8f91);
    B(u - 0.6, u + 0.7, y + 1.1, y + 1.18, 4, 4.08, 'metal', 0x8d8f91);
    B(u - 0.6, u + 0.7, y + 2, y + 2.08, 4, 4.08, 'metal', 0x8d8f91);
    B(u - 0.7, u - 0.45, y + 0.9, y + 2.5, 3.9, 4.08, 'liso', 0xb9bcbd);
    B(u + 0.5, u + 0.75, y + 0.9, y + 2.7, 3.9, 4.08, 'liso', 0xb9bcbd);
  }
}
