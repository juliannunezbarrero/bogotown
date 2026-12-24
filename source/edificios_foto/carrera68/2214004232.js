export const medidas = { ancho: 13.9, fondo: 18.6, alto: 12.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x86867f, OCRE = 0xb08b4c, BLANCO = 0xdcdcd6, TEJA = 0x4a6354, TEJA2 = 0x3a5045;
  const OSC = 0x2e2f2d, VID = 0x39434a, MARCO = 0x2f3032, POSTIGO = 0xd9d9d2, CONC = 0xa9a9a2;
  const H = 2.5, EJE = 9.7;

  // ---------- main body ----------
  caja(0.35, 10.9, 0, 10, 0, 18.3, 'ladrillo', GRIS);
  pano('der', 0.03, 18.27, 0, 9.95, 10.92, 'ladrillo', BLANCO);
  pano('izq', 0.03, 18.27, 0, 9.95, 0.33, 'ladrillo', BLANCO);
  caja(0.38, 0.47, 0, 9.75, -0.08, 0.02, 'metal', 0xc9c9c4); // downpipe

  // ---------- front: ochre projecting bay ----------
  const F = -0.8;
  caja(4.6, 8.9, 2.55, 9.9, F, 0.05, 'ladrillo', OCRE);
  caja(4.75, 8.75, 2.3, 2.55, -0.6, 0.05, 'liso', 0x4b3a28);
  caja(4.58, 8.92, 2.52, 2.64, F - 0.03, 0.02, 'liso', 0x7c6238);
  const pisos = [[3.65, 5.0], [6.15, 7.55], [8.55, 9.68]];
  for (const [a, b] of pisos) {
    ventana('frente', 7.45, 8.15, a, b, F, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.05});
    for (const s of [7.03, 8.17]) {
      caja(s, s + 0.4, a - 0.18, b, F - 0.06, F + 0.01, 'liso', POSTIGO);
      for (let k = 1; k < 7; k++) {
        const y = a - 0.18 + (b - a + 0.18) * k / 7;
        pano('frente', s + 0.05, s + 0.35, y - 0.012, y + 0.012, F - 0.07, 'liso', 0xa9aaa4);
      }
    }
    ventana('frente', 5.45, 5.9, b - 0.95, b - 0.05, F, {vidrio: VID, marco: MARCO, nx: 1, ny: 5, grosor: 0.04});
  }

  // ---------- front: small windows in the grey brick ----------
  const chicas = [[3.95, 4.85], [6.45, 7.35], [8.8, 9.62]];
  for (const [a, b] of chicas) {
    ventana('frente', 3.22, 3.7, a, b, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.05});
    ventana('frente', 9.42, 9.94, a, b, 0, {vidrio: VID, marco: MARCO, nx: 1, ny: 6, grosor: 0.05});
    caja(3.17, 3.75, a - 0.08, a, -0.07, 0.01, 'concreto', CONC);
    caja(9.37, 9.99, a - 0.08, a, -0.07, 0.01, 'concreto', CONC);
  }
  ventana('frente', 9.8, 10.45, 1.2, 2.3, 0, {vidrio: VID, marco: 0xc4c5c0, nx: 5, ny: 2, grosor: 0.05});
  pano('frente', 10.05, 10.3, 0.22, 0.44, -0.02, 'metal', 0x4a4643);

  // ---------- oblique helpers (right side) ----------
  function muro(a, b, y0, y1, mat, col) {
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  }
  function hueco(a, b, t0, t1, y0, y1, nx, ny) {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const n = [dz / L, -dx / L];
    const P = (t, o) => [a[0] + dx * t + n[0] * o, a[1] + dz * t + n[1] * o];
    const g = 0.06 / L;
    muro(P(t0 - g, 0.02), P(t1 + g, 0.02), y0 - 0.06, y1 + 0.06, 'metal', MARCO);
    muro(P(t0, 0.035), P(t1, 0.035), y0, y1, 'vidrio', VID);
    for (let i = 1; i < nx; i++) {
      const t = t0 + (t1 - t0) * i / nx;
      muro(P(t - g / 2, 0.05), P(t + g / 2, 0.05), y0, y1, 'metal', MARCO);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      muro(P(t0, 0.05), P(t1, 0.05), y - 0.03, y + 0.03, 'metal', MARCO);
    }
  }

  // ---------- right side: two bays and the stair between them ----------
  const X = 13.5;
  const A = [10.9, 4.6], B = [X, 5.64], C = [X, 8.17], D = [12.3, 8.1], E = [10.9, 10.1];
  const G = [X, 11.09], I = [X, 13.8], J = [10.9, 14.67];
  for (const [p, q] of [[A, B], [B, C], [C, D], [D, E], [E, G], [G, I], [I, J]]) {
    muro(p, q, 0, 10, 'ladrillo', BLANCO);
    muro(p, q, 0, 0.02, 'concreto', CONC);
  }
  // flat lids closing the prisms
  cuad([10.9, 10, 4.6], [X, 10, 5.64], [X, 10, 8.17], [10.9, 10, 8.17], 'concreto', CONC);
  cuad([10.9, 10, 8.1], [12.3, 10, 8.1], [10.9, 10, 10.1], [10.9, 10, 10.1], 'concreto', CONC);
  cuad([10.9, 10, 10.1], [X, 10, 11.09], [X, 10, 13.8], [10.9, 10, 14.67], 'concreto', CONC);

  for (const [z0, z1] of [[5.8, 8.1], [11.25, 13.65]]) {
    ventana('der', z0 + 0.2, z1 - 0.2, 0.75, 2.05, X, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    for (let f = 1; f < 4; f++) {
      const y = f * H;
      caja(X - 0.1, 13.82, y + 0.1, y + 2.12, z0, z1, 'ladrillo', BLANCO);
      caja(X - 0.1, 13.85, y + 2.08, y + 2.2, z0 - 0.03, z1 + 0.03, 'liso', 0xc6c6bf);
      ventana('der', z0 + 0.08, z1 - 0.08, y + 0.72, y + 2.0, 13.82, {vidrio: VID, marco: MARCO, nx: 3, ny: 1, saliente: 0.05});
      ventana('frente', X + 0.03, 13.78, y + 0.72, y + 2.0, z0, {vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.03});
      ventana('fondo', X + 0.03, 13.78, y + 0.72, y + 2.0, z1, {vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.03});
    }
  }
  for (let f = 0; f < 4; f++) {
    const y = f * H;
    hueco(A, B, 0.3, 0.7, y + 0.95, y + 2.0, 2, 1);
    hueco(I, J, 0.35, 0.65, y + 0.95, y + 2.0, 2, 1);
  }
  // tall stair window with the entrance below
  hueco(D, E, 0.18, 0.82, 2.75, 9.6, 2, 7);
  hueco(D, E, 0.22, 0.78, 0.08, 2.2, 2, 1);
  cuad([12.3, 2.45, 8.15], [12.95, 2.45, 8.6], [11.55, 2.45, 10.3], [10.9, 2.45, 10.1], 'concreto', CONC);

  // plain stretches of the right side
  for (let f = 0; f < 4; f++) {
    const y = f * H;
    ventana('der', 0.9, 1.5, y + 1.15, y + 2.0, 10.92, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
    ventana('der', 2.5, 4.0, y + 0.85, y + 2.05, 10.92, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('der', 15.1, 15.7, y + 1.15, y + 2.0, 10.92, {vidrio: VID, marco: MARCO});
    ventana('der', 16.4, 17.5, y + 0.8, y + 2.05, 10.92, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }

  // ---------- left side (inferred) ----------
  for (let f = 0; f < 4; f++) {
    const y = f * H;
    for (const [z0, z1, n] of [[1.6, 3.1, 3], [4.6, 5.2, 1], [6.6, 8.3, 3], [10.0, 11.7, 3], [13.1, 13.7, 1], [15.2, 16.7, 3]]) {
      const bajo = n === 1 ? 1.15 : 0.85;
      ventana('izq', z0, z1, y + bajo, y + 2.05, 0.33, {vidrio: VID, marco: MARCO, nx: n, ny: 1});
    }
  }

  // ---------- back (inferred) ----------
  for (let f = 0; f < 4; f++) {
    const y = f * H;
    ventana('fondo', 2.6, 3.2, y + 1.1, y + 2.0, 18.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 7.8, 8.4, y + 1.1, y + 2.0, 18.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }

  // ---------- green shingle mansards ----------
  // lo / up: four [x, z] corners of the eave and of the upper edge
  function mansarda(lo, up, y0, y1, filas) {
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      const a = lo[i], b = lo[j], c = up[j], d = up[i];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y1, c[1]], [d[0], y1, d[1]], 'liso', TEJA);
      const ex = b[0] - a[0], ez = b[1] - a[1], L = Math.sqrt(ex * ex + ez * ez);
      const nx = ez / L * 0.015, nz = -ex / L * 0.015;
      const P = (p, q, t) => [p[0] + (q[0] - p[0]) * t + nx, y0 + (y1 - y0) * t, p[1] + (q[1] - p[1]) * t + nz];
      for (let k = 1; k < filas; k++) {
        const t = k / filas, u = t + 0.012;
        cuad(P(a, d, t), P(b, c, t), P(b, c, u), P(a, d, u), 'liso', TEJA2);
      }
    }
    cuad([up[0][0], y1, up[0][1]], [up[1][0], y1, up[1][1]], [up[2][0], y1, up[2][1]], [up[3][0], y1, up[3][1]], 'concreto', 0x7d807a);
    cuad([lo[0][0], y0, lo[0][1]], [lo[1][0], y0, lo[1][1]], [lo[2][0], y0, lo[2][1]], [lo[3][0], y0, lo[3][1]], 'liso', OSC);
  }
  // large left volume, brought forward over the ochre bay
  mansarda([[0, -1.1], [9.2, -1.1], [9.2, 18.6], [0, 18.6]],
           [[0.8, 0.1], [8.9, 0.1], [8.9, 17.9], [0.8, 17.9]], EJE, 12.5, 12);
  // right volume, set back
  mansarda([[8.2, -0.4], [11.2, -0.4], [11.2, 18.55], [8.2, 18.55]],
           [[8.2, 0.6], [10.4, 0.6], [10.4, 17.8], [8.2, 17.8]], EJE - 0.05, 12.3, 12);
  // roofs over the two side bays
  mansarda([[10.9, 4.4], [13.9, 5.6], [13.9, 8.3], [10.9, 8.3]],
           [[10.2, 4.9], [13.2, 6.1], [13.2, 8.0], [10.2, 8.0]], EJE + 0.02, 12.4, 12);
  mansarda([[10.9, 9.9], [13.9, 11.04], [13.9, 13.8], [10.9, 14.9]],
           [[10.2, 10.4], [13.2, 11.54], [13.2, 13.3], [10.2, 14.4]], EJE + 0.02, 12.4, 12);

  // dark eave edges
  caja(0.02, 9.18, EJE - 0.07, EJE + 0.03, -1.08, -0.98, 'liso', OSC);
  caja(9.1, 11.18, EJE - 0.12, EJE - 0.02, -0.38, -0.28, 'liso', OSC);

  // attic dormers on the side bays
  for (const [z0, z1] of [[6.2, 7.85], [11.65, 13.2]]) {
    caja(12.6, 13.68, 10.3, 11.95, z0, z1, 'liso', BLANCO);
    caja(12.6, 13.75, 11.95, 12.05, z0 - 0.06, z1 + 0.06, 'liso', TEJA2);
    ventana('der', z0 + 0.1, z1 - 0.1, 10.45, 11.85, 13.68, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  // attic dormers on the plain stretches and on the left side
  for (const [z0, z1] of [[2.5, 3.9], [16.0, 17.2]]) {
    caja(10.2, 11.05, 10.35, 11.8, z0, z1, 'liso', BLANCO);
    ventana('der', z0 + 0.1, z1 - 0.1, 10.5, 11.7, 11.05, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  for (const [z0, z1] of [[1.7, 3.1], [6.8, 8.2], [10.2, 11.6], [15.2, 16.6]]) {
    caja(0.15, 1.0, 10.35, 11.8, z0, z1, 'liso', BLANCO);
    ventana('izq', z0 + 0.1, z1 - 0.1, 10.5, 11.7, 0.15, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
}
