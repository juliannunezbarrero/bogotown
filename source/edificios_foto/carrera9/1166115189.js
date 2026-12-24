export const medidas = { ancho: 13.5, fondo: 20.4, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e4, BLANCO2 = 0xdcdad4, TEJA = 0xb06a48, TEJA2 = 0xc07b56, TEJA3 = 0x9c5c40;
  const OSCURO = 0x2e221c, MADERA = 0x7d3b22, MADERA2 = 0x5e2b1a, BAHIA = 0x4a2f22, VID = 0x3c4850, NEGRO = 0x1c1c1e;

  // Clay-tile slope: eave A-B, top D-C (D above A side, C above B side), with barrel ribs
  function faldon(A, B, C, D, paso) {
    cuad(A, B, C, D, 'liso', TEJA3);
    const L = Math.hypot(B[0] - A[0], B[2] - A[2]);
    const u = [(B[0] - A[0]) / L, 0, (B[2] - A[2]) / L];
    const s0 = (D[0] - A[0]) * u[0] + (D[2] - A[2]) * u[2];
    const s1 = (C[0] - A[0]) * u[0] + (C[2] - A[2]) * u[2];
    const up = [D[0] - A[0] - u[0] * s0, D[1] - A[1], D[2] - A[2] - u[2] * s0];
    const n = Math.max(1, Math.floor(L / paso)), w = L / n;
    const P = (t, f, h) => [A[0] + u[0] * t + up[0] * f, A[1] + up[1] * f + h, A[2] + u[2] * t + up[2] * f];
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) * w;
      let f = 1;
      if (s0 > 0.01 && t < s0) f = Math.min(f, t / s0);
      if (L - s1 > 0.01 && t > s1) f = Math.min(f, (L - t) / (L - s1));
      if (f < 0.03) continue;
      const c = i % 3 === 0 ? TEJA2 : TEJA;
      const a = t - w * 0.4, b = t + w * 0.4;
      cuad(P(a, 0, 0.01), P(t, 0, 0.09), P(t, f, 0.09), P(a, f, 0.01), 'liso', c);
      cuad(P(t, 0, 0.09), P(b, 0, 0.01), P(b, f, 0.01), P(t, f, 0.09), 'liso', c);
    }
  }

  // ---------- VOLUMES ----------
  // Front body, ground floor, with recessed doors
  caja(8.1, 13.5, 0, 3.0, 0.2, 8.4, 'liso', BLANCO);
  caja(8.1, 8.25, 0, 3.0, 0, 0.2, 'liso', BLANCO);
  caja(9.1, 9.3, 0, 3.0, 0, 0.2, 'liso', BLANCO);
  caja(11.2, 11.4, 0, 3.0, 0, 0.2, 'liso', BLANCO);
  caja(13.3, 13.5, 0, 3.0, 0, 0.2, 'liso', BLANCO);
  caja(8.25, 9.1, 2.4, 3.0, 0, 0.2, 'liso', BLANCO);
  caja(9.3, 11.2, 2.4, 3.0, 0, 0.2, 'liso', BLANCO);
  caja(11.4, 13.3, 2.4, 3.0, 0, 0.2, 'liso', BLANCO);
  // Front body, upper floor
  caja(8.5, 13.5, 3.0, 5.9, 0, 8.4, 'liso', BLANCO);
  // Rear two-storey wing
  caja(0.5, 13.5, 0, 5.9, 8.3, 18.3, 'liso', BLANCO);
  // Low gallery facing the front garden, and rear annex
  caja(0.15, 8.1, 0, 2.9, 7.0, 8.3, 'liso', BLANCO);
  caja(0.2, 4.4, 0, 2.85, 18.3, 20.2, 'liso', BLANCO2);

  // ---------- MAIN ROOFS ----------
  const e = 5.9;
  faldon([7.72, e, -0.9], [13.48, e, -0.9], [10.62, 7.3, 2.0], [10.58, 7.3, 2.0], 0.24);
  faldon([7.72, e, -0.9], [7.72, e, 11.6], [10.6, 7.3, 11.6], [10.6, 7.3, 2.0], 0.26);
  faldon([13.48, e, -0.9], [13.48, e, 11.6], [10.6, 7.3, 11.6], [10.6, 7.3, 2.0], 0.3);
  faldon([0.05, e, 7.7], [13.48, e, 7.7], [9.5, 7.9, 13.2], [4.0, 7.9, 13.2], 0.27);
  faldon([0.05, e, 18.72], [13.48, e, 18.72], [9.5, 7.9, 13.2], [4.0, 7.9, 13.2], 0.34);
  faldon([0.05, e, 7.7], [0.05, e, 18.72], [4.0, 7.9, 13.22], [4.0, 7.9, 13.18], 0.3);
  faldon([13.48, e, 7.7], [13.48, e, 18.72], [9.5, 7.9, 13.22], [9.5, 7.9, 13.18], 0.34);
  // Ridge caps
  caja(10.5, 10.7, 7.22, 7.42, 2.0, 11.6, 'liso', TEJA2);
  caja(4.0, 9.5, 7.82, 8.02, 13.1, 13.3, 'liso', TEJA2);

  // Dark timber soffits and rafter tails
  caja(7.76, 13.48, 5.8, 5.89, -0.86, 0, 'liso', OSCURO);
  caja(7.76, 8.5, 5.8, 5.89, 0, 8.3, 'liso', OSCURO);
  caja(0.1, 7.76, 5.8, 5.89, 7.74, 8.3, 'liso', OSCURO);
  caja(0.1, 0.5, 5.8, 5.89, 8.3, 18.68, 'liso', OSCURO);
  caja(0.5, 13.48, 5.8, 5.89, 18.3, 18.68, 'liso', OSCURO);
  for (let i = 0; i < 14; i++) {
    const x = 7.95 + i * 0.41;
    caja(x, x + 0.1, 5.66, 5.81, -0.82, 0, 'liso', OSCURO);
  }
  for (let i = 0; i < 18; i++) {
    const z = 0.15 + i * 0.43;
    caja(7.8, 8.5, 5.66, 5.81, z, z + 0.1, 'liso', OSCURO);
  }
  for (let i = 0; i < 17; i++) {
    const x = 0.55 + i * 0.43;
    caja(x, x + 0.1, 5.66, 5.81, 7.78, 8.3, 'liso', OSCURO);
  }

  // ---------- LOWER TILE ROOFS ----------
  faldon([7.72, 2.85, -0.6], [7.72, 2.85, 6.7], [8.5, 3.3, 6.7], [8.5, 3.3, 0], 0.25);
  faldon([7.72, 2.85, -0.6], [9.35, 2.85, -0.6], [9.35, 3.3, 0], [8.5, 3.3, 0], 0.23);
  cuad([9.35, 2.85, -0.6], [9.35, 2.85, 0], [9.35, 3.3, 0], [9.35, 3.29, 0], 'liso', BLANCO2);
  caja(7.78, 9.33, 2.76, 2.84, -0.56, 0, 'liso', OSCURO);
  caja(7.78, 8.1, 2.76, 2.84, 0, 7.0, 'liso', OSCURO);
  faldon([0.12, 2.9, 6.73], [8.5, 2.9, 6.73], [8.5, 3.6, 8.3], [0.12, 3.6, 8.3], 0.25);
  caja(0.15, 8.1, 2.8, 2.89, 6.77, 7.0, 'liso', OSCURO);
  cuad([0.15, 2.9, 7.0], [0.15, 2.9, 8.3], [0.15, 3.58, 8.3], [0.15, 3.02, 7.0], 'liso', BLANCO);
  // Rear annex lean-to
  faldon([0.2, 2.88, 20.34], [4.4, 2.88, 20.34], [4.4, 3.6, 18.3], [0.2, 3.6, 18.3], 0.35);
  cuad([0.2, 2.85, 18.3], [0.2, 2.85, 20.2], [0.2, 2.92, 20.2], [0.2, 3.59, 18.3], 'liso', BLANCO2);
  cuad([4.4, 2.85, 18.3], [4.4, 2.85, 20.2], [4.4, 2.92, 20.2], [4.4, 3.59, 18.3], 'liso', BLANCO2);

  // ---------- GROUND FLOOR, FRONT ----------
  function porton(a0, a1, y1, n) {
    pano('frente', a0, a1, 0, y1, 0.19, 'liso', MADERA2);
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      caja(a0 + i * w + 0.012, a0 + (i + 1) * w - 0.012, 0.04, y1 - 0.05, 0.15, 0.2, 'liso', i % 2 ? MADERA : 0x87422a);
  }
  porton(9.3, 11.2, 2.4, 14);
  porton(11.4, 13.3, 2.4, 14);
  caja(10.235, 10.265, 0.04, 2.35, 0.13, 0.2, 'liso', OSCURO);
  caja(12.335, 12.365, 0.04, 2.35, 0.13, 0.2, 'liso', OSCURO);
  porton(8.25, 9.1, 2.4, 6);
  ventana('frente', 8.52, 8.83, 1.45, 2.0, 0.15, {vidrio: VID, marco: OSCURO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 2});
  caja(8.95, 9.0, 1.0, 1.15, 0.09, 0.15, 'metal', 0xb09a60);
  // Arched corners of the entrance
  for (let i = 0; i < 5; i++) {
    const r = 0.425, cx = 8.675, cy = 1.975;
    const a = Math.PI * i / 10, b = Math.PI * (i + 1) / 10;
    for (const s of [-1, 1])
      cuad([cx + s * r * Math.cos(a), cy + r * Math.sin(a), 0.01], [cx + s * r * Math.cos(b), cy + r * Math.sin(b), 0.01],
        [cx + s * r * Math.cos(b), 2.4, 0.01], [cx + s * r * Math.cos(a), 2.4, 0.01], 'liso', BLANCO);
  }

  // ---------- SIDE WALL BY THE ENTRANCE: number and arched window ----------
  aviso('izq', 0.35, 1.2, 2.2, 2.52, 8.08, '9621', {fondo: BLANCO, tinta: 0x1a1a1a});
  caja(8.03, 8.1, 1.3, 1.62, 0.5, 0.72, 'metal', 0x4b4d50);
  function arcoIzq(z0, z1, y0, y1, p) {
    const c = (z0 + z1) / 2, r = (z1 - z0) / 2;
    pano('izq', z0, z1, y0, y1, p - 0.02, 'vidrio', VID);
    for (let i = 0; i < 8; i++) {
      const a = Math.PI * i / 8, b = Math.PI * (i + 1) / 8;
      const q = (k, t, d) => [p - d, y1 + k * Math.sin(t), c + k * Math.cos(t)];
      cuad(q(0, a, 0.02), q(r, a, 0.02), q(r, b, 0.02), q(0, b, 0.02), 'vidrio', VID);
      cuad(q(r - 0.03, a, 0.05), q(r + 0.07, a, 0.05), q(r + 0.07, b, 0.05), q(r - 0.03, b, 0.05), 'liso', NEGRO);
    }
    caja(p - 0.06, p, y0, y1, z0 - 0.07, z0, 'liso', NEGRO);
    caja(p - 0.06, p, y0, y1, z1, z1 + 0.07, 'liso', NEGRO);
    for (let i = 1; i < 6; i++) {
      const z = z0 + (z1 - z0) * i / 6;
      const h = Math.sqrt(Math.max(0, r * r - (z - c) * (z - c)));
      caja(p - 0.06, p, y0, y1 + h, z - 0.012, z + 0.012, 'metal', NEGRO);
    }
    for (let k = 0; k < 4; k++) {
      const y = y0 + (y1 - y0) * k / 3;
      caja(p - 0.065, p, y, y + 0.03, z0, z1, 'metal', NEGRO);
    }
  }
  arcoIzq(1.65, 2.55, 0.25, 1.65, 8.1);
  // Wall lantern
  caja(7.92, 8.1, 2.15, 2.2, 4.6, 4.65, 'metal', NEGRO);
  caja(7.88, 8.02, 1.92, 2.18, 4.55, 4.7, 'metal', NEGRO);

  // ---------- TIMBER BAY WINDOW ----------
  const V = [[9.75, 0], [10.35, -0.7], [12.35, -0.7], [12.95, 0]];
  const yb = 2.72, ym = 3.72, yt = 5.8;
  cuad([V[0][0], yb, 0], [V[1][0], yb, -0.7], [V[2][0], yb, -0.7], [V[3][0], yb, 0], 'liso', OSCURO);
  for (let k = 0; k < 3; k++) {
    const A = V[k], B = V[k + 1];
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dx, dz);
    const nx = dz / L, nz = -dx / L; // outward normal
    const Q = (t, y, d) => [A[0] + dx * t / L + nx * d, y, A[1] + dz * t / L + nz * d];
    const rect = (t0, t1, y0, y1, d, m, c) => cuad(Q(t0, y0, d), Q(t1, y0, d), Q(t1, y1, d), Q(t0, y1, d), m, c);
    rect(0, L, yb, ym, 0, 'liso', BLANCO);
    rect(0, L, ym, yt, 0, 'liso', BAHIA);
    rect(0, L, yb, yb + 0.07, 0.02, 'liso', OSCURO);
    rect(0, L, ym - 0.05, ym + 0.08, 0.03, 'liso', OSCURO);
    rect(0, 0.06, yb, yt, 0.03, 'liso', OSCURO);
    rect(L - 0.06, L, yb, yt, 0.03, 'liso', OSCURO);
    // Decorated panels under the glazing
    const np = k === 1 ? 2 : 1, pw = L / np;
    for (let j = 0; j < np; j++) {
      const a = j * pw + 0.13, b = (j + 1) * pw - 0.13, c = (a + b) / 2;
      rect(a, b, yb + 0.17, ym - 0.14, 0.015, 'liso', 0x8d8a82);
      rect(a + 0.03, b - 0.03, yb + 0.2, ym - 0.17, 0.025, 'liso', 0xf0eee8);
      const col = k === 1 ? 0xb99a4c : 0x7c5a48;
      cuad(Q(c, 3.0, 0.035), Q(c + 0.13, 3.23, 0.035), Q(c, 3.46, 0.035), Q(c - 0.13, 3.23, 0.035), 'liso', col);
      if (k === 1) rect(c - 0.17, c + 0.17, 3.13, 3.34, 0.03, 'liso', 0xcbb47a);
    }
    // Leaded glass with diamond lattice
    const nw = k === 1 ? 3 : 1, ww = L / nw;
    for (let j = 0; j < nw; j++) {
      const a = j * ww + 0.1, b = (j + 1) * ww - 0.1;
      if (k === 1) ventana('frente', A[0] + a, A[0] + b, 4.2, 5.45, -0.7, {vidrio: VID, marco: MADERA2, grosor: 0.06, saliente: 0.05});
      else {
        rect(a - 0.04, b + 0.04, 4.16, 5.49, 0.012, 'liso', MADERA2);
        rect(a + 0.02, b - 0.02, 4.22, 5.43, 0.022, 'vidrio', VID);
      }
      rect(a, b, 3.86, 4.1, 0.015, 'liso', 0x654331);
      const g0 = a + 0.06, g1 = b - 0.06, h = (5.38 - 4.27) / 3, q = 0.012;
      for (let r = 0; r < 3; r++) {
        const y0 = 4.27 + r * h, y1 = y0 + h;
        cuad(Q(g0, y0 - q, 0.045), Q(g1, y1 - q, 0.045), Q(g1, y1 + q, 0.045), Q(g0, y0 + q, 0.045), 'liso', 0xa59a86);
        cuad(Q(g0, y1 - q, 0.045), Q(g1, y0 - q, 0.045), Q(g1, y0 + q, 0.045), Q(g0, y1 + q, 0.045), 'liso', 0xa59a86);
      }
    }
  }
  // Timber posts and downpipes on the white front
  caja(9.62, 9.75, 3.0, 5.8, -0.06, 0, 'liso', OSCURO);
  caja(12.95, 13.08, 3.0, 5.8, -0.06, 0, 'liso', OSCURO);
  caja(9.17, 9.24, 0, 5.8, -0.07, 0, 'metal', NEGRO);
  caja(13.38, 13.45, 0, 5.8, -0.07, 0, 'metal', NEGRO);
  // Small tiled canopy at the right end
  faldon([13.0, 2.75, -0.5], [13.48, 2.75, -0.5], [13.48, 3.05, 0], [13.0, 3.05, 0], 0.24);

  // ---------- REAR WING, STREET SIDE ----------
  caja(0.9, 7.5, 3.6, 5.6, 8.22, 8.3, 'liso', BAHIA);
  rejilla(1.0, 7.4, 4.3, 5.5, 8, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 8.22, {vidrio: VID, marco: MADERA2, grosor: 0.06, nx: 2, ny: 3});
    caja(a0 + 0.04, a1 - 0.04, 3.75, 4.2, 8.19, 8.22, 'liso', 0x654331);
  }, {margenX: 0.08, margenY: 0.02});
  // Upper side window beside the front body
  ventana('izq', 6.9, 7.8, 3.9, 5.3, 8.5, {vidrio: VID, marco: OSCURO, nx: 3, ny: 4});
  // Garden gallery
  for (const x of [0.8, 2.7, 6.1]) {
    ventana('frente', x, x + 1.35, 0.85, 2.3, 7.0, {vidrio: VID, marco: MADERA2, nx: 3, ny: 3});
    caja(x - 0.1, x + 1.45, 0.75, 0.84, 6.9, 7.0, 'liso', TEJA);
  }
  caja(4.7, 5.55, 0, 2.3, 6.95, 7.0, 'liso', MADERA);
  ventana('frente', 4.85, 5.4, 1.2, 2.1, 6.95, {vidrio: VID, marco: MADERA2, nx: 2, ny: 2});

  // ---------- ARCHED DORMER ----------
  {
    const cx = 5.0, cy = 6.5, r = 0.72, z0 = 8.75, z1 = 11.5, n = 8;
    caja(cx - r, cx + r, 5.95, cy, z0 + 0.05, 10.2, 'liso', BLANCO);
    ventana('frente', cx - 0.52, cx + 0.52, 6.32, cy, z0 + 0.05, {vidrio: VID, marco: MADERA2, grosor: 0.04, nx: 3});
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      const q = (k, t, z) => [cx + k * Math.cos(t), cy + k * Math.sin(t), z];
      cuad(q(0, a, z0 + 0.04), q(r, a, z0 + 0.04), q(r, b, z0 + 0.04), q(0, b, z0 + 0.04), 'vidrio', VID);
      cuad(q(0.54, a, z0), q(r + 0.06, a, z0), q(r + 0.06, b, z0), q(0.54, b, z0), 'liso', BLANCO);
      cuad(q(r + 0.06, a, z0), q(r + 0.06, a, z1), q(r + 0.06, b, z1), q(r + 0.06, b, z0), 'liso', i % 2 ? TEJA : TEJA2);
    }
    caja(cx - r - 0.06, cx - 0.54, 5.95, cy, z0, z0 + 0.1, 'liso', BLANCO);
    caja(cx + 0.54, cx + r + 0.06, 5.95, cy, z0, z0 + 0.1, 'liso', BLANCO);
    caja(cx - 0.02, cx + 0.02, cy, cy + 0.56, z0 + 0.01, z0 + 0.05, 'liso', MADERA2);
  }
  // White chimney with tiled cap
  caja(2.7, 3.4, 6.2, 8.1, 11.6, 12.3, 'liso', BLANCO);
  caja(2.85, 3.25, 7.65, 7.95, 11.58, 11.6, 'liso', NEGRO);
  caja(2.6, 3.5, 8.1, 8.2, 11.5, 12.4, 'liso', TEJA);
  caja(2.8, 3.3, 8.2, 8.4, 11.7, 12.2, 'liso', TEJA2);

  // ---------- LEFT SIDE ----------
  for (const z of [9.6, 12.4, 15.4]) {
    ventana('izq', z, z + 1.2, 3.9, 5.2, 0.5, {vidrio: VID, marco: MADERA2, nx: 2, ny: 3});
    ventana('izq', z, z + 1.2, 1.0, 2.3, 0.5, {vidrio: VID, marco: MADERA2, nx: 2, ny: 3});
  }
  // ---------- BACK ----------
  for (const x of [1.3, 4.9, 7.8, 10.9])
    ventana('fondo', x, x + 1.5, 4.0, 5.3, 18.3, {vidrio: VID, marco: MADERA2, nx: 3, ny: 2});
  ventana('fondo', 5.2, 7.4, 0.1, 2.35, 18.3, {vidrio: VID, marco: MADERA2, nx: 4, ny: 3});
  ventana('fondo', 8.6, 10.0, 1.0, 2.3, 18.3, {vidrio: VID, marco: MADERA2, nx: 3, ny: 2});
  caja(11.2, 12.1, 0, 2.2, 18.3, 18.35, 'liso', MADERA);
  ventana('fondo', 1.4, 3.1, 1.0, 2.2, 20.2, {vidrio: VID, marco: MADERA2, nx: 3, ny: 2});
}
