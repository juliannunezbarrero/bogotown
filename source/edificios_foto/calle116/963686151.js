export const medidas = { ancho: 10.0, fondo: 14.9, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe2e2de, W2 = 0xd3d3ce, BEIGE = 0xb9ab95, DARK = 0x2b2e31, GL = 0x39444b;
  const FR = 0x44474a, ZOC = 0x8d8d89, INK = 0xd9dad8, ROOF = 0x85847f;
  const H = 7.2, R = 6.7, F = 0.12, B = 0.42, X1 = 9.93, Z1 = 14.82;

  // ---- Main volumes ----
  caja(3.1, X1, 0, R, B, Z1, 'liso', W);
  caja(0.1, 3.1, 0, R, 3.6, Z1, 'liso', W);
  techo(3.1, X1, B, Z1, R + 0.01, 'concreto', ROOF);
  techo(0.1, 3.1, 3.6, Z1, R + 0.01, 'concreto', ROOF);

  // ---- Chamfered corner: a runs from the main facade toward the left side ----
  const L = Math.hypot(3.0, 3.48);
  const dx = -3.0 / L, dz = 3.48 / L;
  const C = (a, y, o) => [3.1 + dx * a - dz * o, y, 0.12 + dz * a + dx * o];
  const quadC = (a0, a1, y0, y1, o, mat, col) =>
    cuad(C(a0, y0, o), C(a1, y0, o), C(a1, y1, o), C(a0, y1, o), mat, col);
  quadC(0, L, 0, H, 0, 'liso', W);
  cuad([3.1, R + 0.01, 0.12], [1.6, R + 0.01, 1.86], [0.1, R + 0.01, 3.6], [3.1, R + 0.01, 3.6], 'concreto', ROOF);
  // chamfer parapet: inner face and coping
  cuad(C(0, R, -0.18), C(L, R, -0.18), C(L, H, -0.18), C(0, H, -0.18), 'liso', W2);
  cuad(C(0, H, 0), C(L, H, 0), C(L, H, -0.18), C(0, H, -0.18), 'concreto', W2);
  quadC(0, L, 0, 0.25, 0.015, 'liso', ZOC);

  // ---- Main facade: piers and bands around recessed bays ----
  const piers = [[3.1, 3.65], [6.55, 7.25], [8.35, X1]];
  for (const p of piers) caja(p[0], p[1], 0, H, F, B + 0.02, 'liso', W);
  for (const b of [[3.65, 6.55], [7.25, 8.35]]) {
    caja(b[0], b[1], 2.65, 3.65, F + 0.06, B + 0.02, 'liso', W);
    caja(b[0], b[1], 5.25, H, F + 0.06, B + 0.02, 'liso', W);
    caja(b[0], b[1], 3.58, 3.66, F, B, 'concreto', W2);
  }
  for (const p of piers) pano('frente', p[0], p[1], 0, 0.25, F - 0.01, 'liso', ZOC);

  // upper windows
  ventana('frente', 3.7, 6.5, 3.68, 5.22, B, {vidrio: GL, marco: FR, nx: 4, ny: 2});
  ventana('frente', 7.3, 8.3, 3.68, 5.22, B, {vidrio: GL, marco: FR, nx: 2, ny: 2});

  // ground floor: graffitied shopfront and glazed door
  ventana('frente', 3.7, 6.5, 2.15, 2.62, B, {vidrio: GL, marco: FR, nx: 4, ny: 1});
  pano('frente', 3.7, 6.5, 0.08, 2.15, B - 0.02, 'metal', DARK);
  for (let i = 1; i < 4; i++) {
    const x = 3.7 + i * 0.7;
    caja(x - 0.025, x + 0.025, 0.08, 2.15, B - 0.05, B, 'metal', FR);
  }
  ventana('frente', 7.3, 8.3, 0.05, 2.62, B, {vidrio: GL, marco: FR, nx: 2, ny: 3});
  caja(3.65, 6.55, 0, 0.08, F + 0.02, B, 'concreto', ZOC);
  caja(7.25, 8.35, 0, 0.05, F + 0.02, B, 'concreto', ZOC);

  // ---- Chamfer openings ----
  const ventC = (a0, a1, y0, y1, nx, ny, mat, col) => {
    quadC(a0, a1, y0, y1, 0.015, mat, col);
    const g = 0.035, o = 0.045;
    for (let i = 0; i <= nx; i++) {
      const a = a0 + (a1 - a0) * i / nx;
      quadC(a - g, a + g, y0 - g, y1 + g, o, 'metal', FR);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      quadC(a0 - g, a1 + g, y - g, y + g, o, 'metal', FR);
    }
  };
  ventC(0.65, 3.95, 3.7, 5.22, 5, 2, 'vidrio', GL);
  ventC(0.65, 3.95, 2.15, 2.6, 4, 1, 'vidrio', GL);
  ventC(0.65, 3.95, 0.12, 2.1, 4, 1, 'metal', DARK);

  // ---- Graffiti, drawn as rounded outlines ----
  const Fm = (a, y, o) => [a, y, B - o];
  const ring = (M, o, cx, cy, rx, ry, t, from, to, col) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const u = from + (to - from) * i / n, v = from + (to - from) * (i + 1) / n;
      cuad(
        M(cx + rx * Math.cos(u), cy + ry * Math.sin(u), o),
        M(cx + rx * Math.cos(v), cy + ry * Math.sin(v), o),
        M(cx + (rx - t) * Math.cos(v), cy + (ry - t) * Math.sin(v), o),
        M(cx + (rx - t) * Math.cos(u), cy + (ry - t) * Math.sin(u), o),
        'liso', col);
    }
  };
  const T = Math.PI * 2;
  ring(Fm, 0.06, 4.3, 1.1, 0.48, 0.72, 0.12, 0.6, 5.7, INK);
  ring(Fm, 0.062, 4.95, 1.3, 0.38, 0.45, 0.11, 0, T, INK);
  ring(Fm, 0.064, 5.15, 0.75, 0.42, 0.42, 0.11, 0, T, INK);
  ring(Fm, 0.066, 5.85, 1.1, 0.45, 0.68, 0.12, -2.4, 2.4, INK);
  ring(C, 0.055, 1.25, 1.0, 0.45, 0.6, 0.12, 0, T, INK);
  ring(C, 0.058, 2.05, 1.2, 0.5, 0.5, 0.12, 0.5, 5.5, INK);
  ring(C, 0.061, 2.7, 0.85, 0.42, 0.55, 0.12, 0, T, INK);
  ring(C, 0.064, 3.35, 1.15, 0.42, 0.6, 0.12, -2.5, 2.2, INK);
  // small tags and posters on the corner pier
  aviso('frente', 3.2, 3.55, 1.95, 2.3, F - 0.02, 'AVISO', {fondo: 0xf0f0ec, tinta: 0x333333});
  ring((a, y, o) => [a, y, F - o], 0.015, 3.37, 1.3, 0.17, 0.25, 0.04, 0.5, 5.6, 0x3a3a3c);
  ring((a, y, o) => [a, y, F - o], 0.015, 8.85, 1.3, 0.22, 0.32, 0.04, 0.4, 5.2, 0x3a3a3c);
  ring((a, y, o) => [a, y, F - o], 0.015, 9.3, 1.25, 0.2, 0.28, 0.04, -2.2, 2.6, 0x3a3a3c);

  // ---- Left side facade ----
  const xl = 0.1;
  ventana('izq', 4.6, 7.4, 3.7, 5.22, xl, {vidrio: GL, marco: FR, nx: 4, ny: 2});
  ventana('izq', 9.4, 13.4, 3.5, 5.4, xl, {vidrio: GL, marco: FR, nx: 5, ny: 2});
  ventana('izq', 4.6, 7.4, 0.9, 2.6, xl, {vidrio: GL, marco: FR, nx: 4, ny: 2});
  pano('izq', 10.0, 12.6, 0.02, 2.6, xl - 0.02, 'metal', 0x8f9496);
  for (let i = 1; i < 9; i++) {
    const y = 0.02 + i * 0.28;
    pano('izq', 10.0, 12.6, y, y + 0.03, xl - 0.03, 'metal', 0x6d7274);
  }
  pano('izq', 3.6, 10.0, 0, 0.25, xl - 0.01, 'liso', ZOC);
  pano('izq', 12.6, Z1, 0, 0.25, xl - 0.01, 'liso', ZOC);

  // ---- Right side: blank beige party wall behind the white facade return ----
  caja(X1 - 0.03, 9.97, 0, H - 0.12, 0.85, Z1, 'concreto', BEIGE);
  pano('der', 0.85, Z1, 0, 0.3, 9.98, 'concreto', 0x91877a);

  // ---- Parapets and coping ----
  const t = 0.18;
  caja(3.1, X1, R, H, B, B + 0.02, 'liso', W2);
  caja(X1 - t, X1, R, H, B, Z1, 'liso', W);
  caja(0.1, 0.1 + t, R, H, 3.6, Z1, 'liso', W);
  caja(0.1, X1, R, H, Z1 - t, Z1, 'liso', W);
  caja(3.1, X1, H, H + 0.05, F, B + 0.04, 'concreto', W2);
  caja(X1 - t, 9.97, H, H + 0.05, B + 0.04, Z1, 'concreto', W2);
  caja(0.1, 0.1 + t, H, H + 0.05, 3.6, Z1, 'concreto', W2);
  caja(0.1 + t, X1 - t, H, H + 0.05, Z1 - t, Z1, 'concreto', W2);

  // ---- Back ----
  ventana('fondo', 1.2, 3.2, 3.9, 5.2, Z1, {vidrio: GL, marco: FR, nx: 3, ny: 1, saliente: 0.05});
  ventana('fondo', 6.2, 8.2, 3.9, 5.2, Z1, {vidrio: GL, marco: FR, nx: 3, ny: 1, saliente: 0.05});
  pano('fondo', 4.3, 5.3, 0.02, 2.2, Z1 + 0.02, 'metal', 0x6d7274);

  // ---- Roof details ----
  caja(6.6, 8.6, R, R + 0.3, 9.5, 11.5, 'concreto', 0x9a9994);
  techo(6.75, 8.45, 9.65, 11.35, R + 0.32, 'vidrio', 0x6f7f86);
}
