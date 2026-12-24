export const medidas = { ancho: 23.4, fondo: 16.9, alto: 15.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8734f, BR2 = 0x9c6847, MARCO = 0x5d5542, BANDA = 0x8d7d62, OSC = 0x343b3f;
  const GRIS = 0x7b766d, CORT = 0xb4b8b4, MED = 0x68727a;

  // ---------- helpers for oblique walls ----------
  // point on edge A->B: d metres along, height y, o metres outwards
  const pt = (A, B, d, y, o) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dx, dz);
    return [A[0] + dx / L * d + dz / L * o, y, A[1] + dz / L * d - dx / L * o];
  };
  const largo = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const muro = (A, B, y0, y1, mat, col) =>
    cuad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], mat, col);
  const barra = (A, B, d0, d1, y0, y1, o, mat, col) => {
    const q = (d, y, k) => pt(A, B, d, y, k);
    cuad(q(d0, y0, o), q(d1, y0, o), q(d1, y1, o), q(d0, y1, o), mat, col);
    if (d1 - d0 > y1 - y0) {
      cuad(q(d0, y1, 0), q(d0, y1, o), q(d1, y1, o), q(d1, y1, 0), mat, col);
      cuad(q(d0, y0, 0), q(d0, y0, o), q(d1, y0, o), q(d1, y0, 0), mat, col);
    } else {
      cuad(q(d0, y0, 0), q(d0, y0, o), q(d0, y1, o), q(d0, y1, 0), mat, col);
      cuad(q(d1, y0, 0), q(d1, y0, o), q(d1, y1, o), q(d1, y1, 0), mat, col);
    }
  };
  // window on an oblique wall; cols = one glass colour per pane
  const vent = (A, B, d0, d1, y0, y1, cols, transom) => {
    const n = cols.length, w = (d1 - d0) / n;
    for (let i = 0; i < n; i++) {
      const a = d0 + i * w, b = a + w;
      cuad(pt(A, B, a, y0, 0.02), pt(A, B, b, y0, 0.02), pt(A, B, b, y1, 0.02), pt(A, B, a, y1, 0.02), 'vidrio', cols[i]);
      if (i > 0) barra(A, B, a - 0.025, a + 0.025, y0, y1, 0.05, 'metal', MARCO);
    }
    barra(A, B, d0, d1, y0 - 0.06, y0 + 0.04, 0.07, 'metal', BANDA);
    barra(A, B, d0, d1, y1 - 0.04, y1 + 0.06, 0.07, 'metal', BANDA);
    barra(A, B, d0, d0 + 0.06, y0, y1, 0.06, 'metal', MARCO);
    barra(A, B, d1 - 0.06, d1, y0, y1, 0.06, 'metal', MARCO);
    if (transom) {
      const ym = y0 + (y1 - y0) * 0.66;
      barra(A, B, d0, d1, ym - 0.025, ym + 0.025, 0.05, 'metal', MARCO);
    }
  };
  // horizontal polygon as a fan around an interior point
  const tapa = (P, c, y, mat, col) => {
    for (let i = 0; i < P.length; i++) {
      const A = P[i], B = P[(i + 1) % P.length];
      cuad([c[0], y, c[1]], [A[0], y, A[1]], [(A[0] + B[0]) / 2, y, (A[1] + B[1]) / 2], [B[0], y, B[1]], mat, col);
    }
  };
  const C = [11, 8];

  // ---------- upper body (overhanging, with bays) ----------
  const U = [
    [0.7, 15.7], [0.1, 12.8], [0.65, 5.8], [2.7, 3.6], [5.7, 3.15], [6.6, 2.4],
    [10.7, 1.9], [10.8, 2.6], [12.5, 2.4], [12.8, 1.75], [13.9, 1.6], [17.9, 1.12],
    [18.4, 0.65], [21.6, 0.08], [21.8, 0.75], [23.4, 0.92],
    [23.4, 12.3], [19.1, 12.3], [19.0, 14.6], [15.8, 14.7], [15.8, 16.8], [8.2, 16.7]
  ];
  const Y0 = 2.75, YP = 12.0;
  for (let i = 0; i < U.length; i++) {
    const A = U[i], B = U[(i + 1) % U.length];
    muro(A, B, Y0, YP, 'ladrillo', BR);
    if (i < 15) {
      const L = largo(A, B);
      barra(A, B, 0, L, YP - 0.1, YP + 0.03, 0.05, 'concreto', BANDA);
      barra(A, B, 0, L, Y0, Y0 + 0.09, 0.03, 'concreto', 0xb09a7c);
      muro(A, B, 0, 0.45, 'ladrillo', BR2); // low brick terrace
    }
  }
  tapa(U, C, Y0, 'concreto', 0xa99b86);
  tapa(U, C, YP, 'concreto', GRIS);
  tapa(U, C, 0.45, 'concreto', 0x9a8f80);
  caja(15.1, 17.2, 0, 0.23, 0.98, 1.6, 'ladrillo', BR2);

  // ---------- windows of the three typical floors ----------
  for (let f = 0; f < 3; f++) {
    const a = 4.15 + f * 2.65, b = a + 1.35;
    const c1 = f === 2 ? CORT : MED, c2 = f === 1 ? OSC : MED;
    const e = (i, d0, d1, cols, tr) => vent(U[i], U[i + 1], d0, d1, a, b, cols, tr);
    e(0, 0.6, 2.1, [OSC, c1]);
    e(1, 1.1, 6.1, [c1, c1, c2, OSC, c1]);
    e(2, 0.25, 2.75, [c1, CORT, c2]);
    e(4, 0.08, 1.12, [f === 1 ? CORT : MED]);
    e(5, 0.06, 4.07, [c1, c1, OSC, c1]);
    e(7, 0.05, 1.66, [MED, OSC, MED], true);
    e(8, 0.06, 0.68, [OSC]);
    e(9, 0.04, 0.85, [f === 1 ? CORT : MED]);
    e(10, 1.7, 2.45, [c1]);
    e(10, 2.5, 3.98, [OSC, MED], true);
    e(11, 0.05, 0.66, [MED]);
    e(12, 0.04, 3.22, [c1, MED, f === 0 ? 0x3a2c2c : c1]);
    e(13, 0.05, 0.68, [OSC]);
    e(14, 0.08, 1.22, [MED, c1]);
    // rear
    e(16, 0.8, 3.4, [MED, OSC, MED]);
    e(18, 0.7, 2.4, [OSC, MED]);
    e(20, 0.8, 3.2, [MED, CORT, OSC]);
    e(20, 4.4, 6.8, [OSC, MED, MED]);
  }

  // downpipes on the plain wall by the corner
  barra(U[3], U[4], 0.55, 0.65, Y0, YP, 0.1, 'metal', 0x7d5a43);
  barra(U[3], U[4], 1.75, 1.85, Y0, YP - 0.5, 0.1, 'metal', 0x86694f);
  barra(U[3], U[4], 1.75, 3.0, YP - 0.58, YP - 0.48, 0.1, 'metal', 0x86694f);

  // ---------- recessed ground floor ----------
  const G = [
    [0.9, 15.6], [0.6, 12.8], [1.2, 6.3], [3.1, 4.6], [14.9, 3.1], [14.9, 4.7],
    [17.4, 4.4], [17.4, 2.7], [23.4, 1.95],
    [23.4, 12.3], [19.1, 12.3], [19.0, 14.6], [15.8, 14.7], [15.8, 16.8], [8.2, 16.7]
  ];
  for (let i = 0; i < G.length; i++) {
    muro(G[i], G[(i + 1) % G.length], 0, Y0, 'ladrillo', BR2);
  }
  const AZ = 0x29303f;
  vent(G[1], G[2], 0.9, 5.6, 1.15, 2.5, [OSC, MED, OSC, OSC]);
  vent(G[2], G[3], 0.7, 1.9, 1.15, 2.55, [CORT, CORT, CORT, CORT, CORT]);
  vent(G[3], G[4], 2.5, 7.5, 1.05, 2.6, [AZ, AZ, OSC, AZ, AZ]);
  vent(G[3], G[4], 8.2, 10.6, 1.4, 2.6, [OSC, AZ, OSC], true);
  vent(G[5], G[6], 0.25, 2.3, 0.5, 2.55, [0x1f2224, 0x2a2e30, 0x1f2224], true);
  vent(G[7], G[8], 0.6, 5.3, 0.95, 2.55, [CORT, MED, CORT, CORT, MED]);
  vent(G[13], G[14], 2.5, 5.0, 1.1, 2.4, [OSC, MED]);
  caja(9.4, 10.4, 0.4, 2.3, 16.6, 16.8, 'metal', 0x4a4036);

  // signs
  caja(9.35, 10.4, 4.3, 5.2, 1.935, 2.1, 'liso', 0xe6e6e6);
  aviso('frente', 9.35, 10.4, 4.3, 5.2, 1.925, 'SE VENDE APARTAMENTO', {fondo: 0xe9e9ee, tinta: 0xb02a3a});
  caja(15.9, 17.6, 2.95, 3.22, 1.13, 1.4, 'ladrillo', BR);
  aviso('frente', 15.9, 17.6, 2.95, 3.22, 1.12, 'EDIFICIO ALBERT', {fondo: 0xa8734f, tinta: 0x3a2a20});

  // party-wall pier at the right end
  caja(23.05, 23.4, 0, 13.3, 0.75, 12.2, 'ladrillo', BR2);

  // ---------- penthouse with curved glazed crown ----------
  // [x, z, crown?]
  const H = [
    [1.1, 15.35, 0], [1.0, 15.2, 1], [0.35, 12.8, 1], [0.95, 5.95, 1], [2.85, 3.95, 1],
    [5.9, 3.5, 1], [12.6, 2.75, 1], [12.7, 2.7, 0], [14.2, 2.3, 0], [18.0, 1.75, 0],
    [18.0, 4.0, 0], [23.2, 3.6, 0], [23.2, 12.1, 0], [18.9, 12.1, 0], [18.8, 14.4, 0],
    [15.6, 14.5, 0], [15.6, 16.5, 0], [8.2, 16.4, 0]
  ];
  const perfil = [[0, 12.0], [0, 12.5], [0.22, 12.86], [0.75, 13.1]];
  const hp = (h, k) => {
    const t = h[2] ? perfil[k][0] : 0, dx = C[0] - h[0], dz = C[1] - h[1], L = Math.hypot(dx, dz);
    return [h[0] + dx / L * t, perfil[k][1], h[1] + dz / L * t];
  };
  for (let i = 0; i < H.length; i++) {
    const A = H[i], B = H[(i + 1) % H.length];
    if (A[2] && B[2]) {
      for (let k = 0; k < 3; k++) {
        cuad(hp(A, k), hp(B, k), hp(B, k + 1), hp(A, k + 1), 'vidrio', k === 0 ? 0x2c3234 : (k === 1 ? 0x4b4a45 : 0x6a675f));
      }
      const L = largo(A, B), n = Math.max(2, Math.round(L / 1.1));
      const nx = (B[1] - A[1]) / L * 0.03, nz = -(B[0] - A[0]) / L * 0.03;
      for (let j = 0; j <= n; j++) {
        const s0 = Math.max(0, j / n - 0.03 / L), s1 = Math.min(1, j / n + 0.03 / L);
        const m = (k, s) => {
          const p = hp(A, k), q = hp(B, k);
          return [p[0] + (q[0] - p[0]) * s + nx, p[1] + (k > 1 ? 0.02 : 0), p[2] + (q[2] - p[2]) * s + nz];
        };
        for (let k = 0; k < 3; k++) cuad(m(k, s0), m(k, s1), m(k + 1, s1), m(k + 1, s0), 'metal', 0x3a3630);
      }
      barra(A, B, 0, L, 12.46, 12.54, 0.05, 'metal', 0x3a3630);
    } else {
      muro(A, B, 12.0, 13.1, 'ladrillo', BR);
    }
  }
  tapa(H.map(h => { const p = hp(h, 3); return [p[0], p[2]]; }), C, 13.1, 'concreto', GRIS);

  // right-hand penthouse windows
  vent(H[8], H[9], 0.1, 3.75, 12.12, 12.98, [MED, MED, OSC, MED, OSC]);
  barra(H[8], H[9], 0, largo(H[8], H[9]), 13.0, 13.14, 0.12, 'concreto', BANDA);
  vent(H[10], H[11], 0.2, 3.6, 12.1, 12.98, [OSC, MED, OSC]);
  caja(21.75, 23.1, 12.0, 13.1, 1.3, 4.2, 'ladrillo', BR);
  ventana('frente', 21.85, 23.0, 12.12, 12.95, 1.3, {vidrio: MED, marco: MARCO, nx: 2});
  ventana('fondo', 9.5, 12.5, 12.2, 12.9, 16.5, {vidrio: OSC, marco: MARCO, nx: 3});

  // brick piers and chimney rising through the crown
  caja(5.3, 6.1, 12.0, 13.65, 3.4, 4.4, 'ladrillo', BR2);
  caja(5.05, 6.35, 13.65, 13.8, 3.15, 4.65, 'metal', 0x3d3934);
  caja(12.45, 12.87, 12.0, 13.45, 2.45, 4.0, 'ladrillo', BR);
  caja(13.95, 14.25, 12.0, 13.2, 1.8, 2.8, 'ladrillo', BR);
  caja(0.82, 1.3, 12.0, 13.25, 5.75, 6.35, 'ladrillo', BR);
  caja(0.4, 0.95, 12.0, 13.2, 12.5, 13.0, 'ladrillo', BR);

  // covered terrace over the right bay
  baranda('frente', 18.5, 21.5, 12.0, 0.78, {alto: 0.55, color: 0x5a5a56, cada: 0.3});
  for (const px of [18.2, 19.9, 21.5]) {
    caja(px, px + 0.09, 12.0, 13.53, 0.95, 1.04, 'metal', 0x6b6a66);
    caja(px, px + 0.09, 12.0, 13.82, 3.75, 3.84, 'metal', 0x6b6a66);
  }
  inclinado(17.8, 22.0, 13.5, 0.35, 13.9, 4.3, 'metal', 0x6f6a62);
  cuad([17.8, 13.42, 0.35], [22.0, 13.42, 0.35], [22.0, 13.82, 4.3], [17.8, 13.82, 4.3], 'metal', 0x57524b);
  cuad([17.8, 13.42, 0.35], [22.0, 13.42, 0.35], [22.0, 13.5, 0.35], [17.8, 13.5, 0.35], 'metal', 0x4a463f);
  cuad([17.8, 13.42, 0.35], [17.8, 13.82, 4.3], [17.8, 13.9, 4.3], [17.8, 13.5, 0.35], 'metal', 0x4a463f);
  cuad([22.0, 13.42, 0.35], [22.0, 13.82, 4.3], [22.0, 13.9, 4.3], [22.0, 13.5, 0.35], 'metal', 0x4a463f);

  // roof: stair head, vents, aerials
  caja(12.0, 15.0, 13.1, 14.4, 9.0, 12.0, 'ladrillo', BR2);
  caja(11.85, 15.15, 14.4, 14.52, 8.85, 12.15, 'concreto', GRIS);
  caja(5.0, 6.2, 13.1, 13.7, 10.0, 11.4, 'concreto', 0x8a857b);
  caja(11.6, 11.7, 13.0, 14.0, 4.0, 4.1, 'metal', 0x3c3a37);
  caja(12.0, 12.1, 13.0, 14.3, 4.3, 4.4, 'metal', 0x3c3a37);
  for (const [ax, az] of [[9.3, 5.0], [16.8, 6.0]]) {
    caja(ax, ax + 0.05, 13.1, 15.25, az, az + 0.05, 'metal', 0x77777a);
    caja(ax - 0.8, ax + 0.8, 15.05, 15.09, az, az + 0.05, 'metal', 0x77777a);
    for (let k = 0; k < 5; k++) {
      const bx = ax - 0.75 + k * 0.36;
      caja(bx, bx + 0.03, 15.05, 15.09, az - 0.3, az + 0.35, 'metal', 0x77777a);
    }
  }
}
