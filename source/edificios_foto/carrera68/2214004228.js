export const medidas = { ancho: 15.1, fondo: 39.7, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8f8e89, OCRE = 0xc18c38, VERDE = 0x4c6a5a, VERDE2 = 0x3f5a4c;
  const BLANCO = 0xe4e4de, VID = 0x46525a, LOSA = 0xa9a79f, ZOC = 0x6f6e6a;
  const X0 = 0.3, X1 = 11.7, Z0 = 0.45, Z1 = 39.2;
  const H = 2.55, N = 4, HE = 10.3, HM = 12.8, HR = 13.5;
  const op = { vidrio: VID, marco: BLANCO, nx: 2, ny: 1 };
  const op1 = { vidrio: VID, marco: BLANCO, nx: 1, ny: 2 };

  // Main volume, plinth and floor bands
  caja(X0, X1, 0, HE, Z0, Z1, 'ladrillo', GRIS);
  caja(X0 - 0.05, X1 + 0.05, 0, 0.4, Z0 - 0.05, Z1 + 0.05, 'concreto', ZOC);
  for (let f = 1; f < N; f++) {
    caja(X0 - 0.04, X1 + 0.04, f * H - 0.08, f * H + 0.08, Z0 - 0.04, Z1 + 0.04, 'concreto', LOSA);
  }

  // Ochre brick panels on both ends
  caja(X0, 5.3, 0.4, HE, 0.33, Z0 + 0.1, 'ladrillo', OCRE);
  caja(6.4, X1, 0.4, HE, Z1 - 0.1, Z1 + 0.12, 'ladrillo', OCRE);

  // Front and back windows
  for (let f = 0; f < N; f++) {
    const y = f * H + 0.95, t = y + 1.25;
    ventana('frente', 0.9, 1.65, y, t, 0.33, op1);
    ventana('frente', 2.8, 4.5, y, t, 0.33, op);
    ventana('frente', 6.2, 7.9, y, t, Z0, op);
    ventana('frente', 9.5, 11.0, y, t, Z0, op);
    ventana('fondo', 1.0, 2.5, y, t, Z1, op);
    ventana('fondo', 4.1, 5.7, y, t, Z1, op);
    ventana('fondo', 7.3, 9.0, y, t, Z1 + 0.12, op);
    ventana('fondo', 10.2, 10.95, y, t, Z1 + 0.12, op1);
  }

  // Left long facade: ochre stair strips with entrances, grey bays between
  const stairs = [9.9, 29.7];
  for (const c of stairs) {
    caja(0.2, X0 + 0.1, 0, HE, c - 1.6, c + 1.6, 'ladrillo', OCRE);
    caja(0.13, 0.25, 0, 2.2, c - 0.85, c + 0.85, 'metal', BLANCO);
    pano('izq', c - 0.72, c - 0.05, 0.12, 2.08, 0.12, 'vidrio', VID);
    pano('izq', c + 0.05, c + 0.72, 0.12, 2.08, 0.12, 'vidrio', VID);
    caja(0.03, 0.3, 2.35, 2.5, c - 1.3, c + 1.3, 'concreto', LOSA);
    for (let f = 1; f < N; f++) {
      ventana('izq', c - 0.6, c + 0.6, f * H + 0.6, f * H + 1.9, 0.2, op);
    }
  }
  const zl = [1.5, 4.0, 6.4, 12.1, 14.6, 17.1, 20.8, 23.3, 25.8, 31.9, 34.4, 36.8];
  for (let f = 0; f < N; f++) {
    const y = f * H + 0.95;
    for (let i = 0; i < zl.length; i++) {
      const w = i % 3 === 1 ? 0.8 : 1.5;
      ventana('izq', zl[i], zl[i] + w, y, y + 1.25, X0, w < 1 ? op1 : op);
    }
  }

  // Right long facade: flat stretches between the angled bays
  const zr = [1.6, 15.2, 17.8, 20.6, 23.4, 36.8];
  for (let f = 0; f < N; f++) {
    const y = f * H + 0.95;
    for (const z of zr) ventana('der', z, z + 1.5, y, y + 1.25, X1, op);
  }

  // Triangle drawn as a quad with a midpoint on one edge
  function tri(a, b, c, mat, col) {
    const m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2];
    cuad(a, b, c, m, mat, col);
  }

  // Rectangle applied to an oblique wall p -> q, displaced outward
  function placa(p, q, s0, s1, y0, y1, d, mat, col) {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    const nx = uz, nz = -ux;
    const ax = p[0] + ux * s0 + nx * d, az = p[1] + uz * s0 + nz * d;
    const bx = p[0] + ux * s1 + nx * d, bz = p[1] + uz * s1 + nz * d;
    cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], mat, col);
  }

  // Angled bays following the sawtooth outline
  const bays = [
    [[X1, 4.4], [14.8, 5.5], [X1, 9.7]],
    [[X1, 9.95], [14.8, 11.0], [X1, 14.2]],
    [[X1, 25.9], [14.7, 29.15], [X1, 30.1]],
    [[X1, 30.35], [14.7, 32.3], [X1, 35.7]]
  ];
  for (const b of bays) {
    const pares = [[b[0], b[1]], [b[1], b[2]]];
    for (const [p, q] of pares) {
      const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
      const corta = L < 3.6;
      placa(p, q, 0, L, 0, HE, 0, 'ladrillo', corta ? OCRE : GRIS);
      placa(p, q, 0.02, L - 0.02, 0, 0.4, 0.02, 'concreto', ZOC);
      const w = corta ? 0.9 : 1.7, s = (L - w) / 2;
      for (let f = 0; f < N; f++) {
        const y = f * H + 0.95;
        if (f > 0) placa(p, q, 0.02, L - 0.02, f * H - 0.08, f * H + 0.08, 0.02, 'concreto', LOSA);
        placa(p, q, s, s + w, y, y + 1.25, 0.03, 'liso', BLANCO);
        const n = corta ? 1 : 2, cw = (w - 0.07) / n;
        for (let i = 0; i < n; i++) {
          placa(p, q, s + 0.07 + i * cw, s + (i + 1) * cw, y + 0.07, y + 1.18, 0.05, 'vidrio', VID);
        }
      }
    }
    // Green roof of the bay, rising into the mansard
    const A = [b[0][0], HE, b[0][1]], B = [b[1][0], HE, b[1][1]], C = [b[2][0], HE, b[2][1]];
    const M = [10.4, HM, b[1][1]];
    tri(A, B, M, 'liso', VERDE);
    tri(B, C, M, 'liso', VERDE);
  }

  // Eaves and green mansard
  const ex0 = 0.08, ex1 = 11.92, ez0 = 0.22, ez1 = 39.42;
  const tx0 = 1.55, tx1 = 10.45, tz0 = 1.75, tz1 = 37.9;
  caja(ex0, ex1, HE - 0.16, HE + 0.04, ez0, ez1, 'liso', VERDE2);
  const ye = HE + 0.04;
  inclinado(ex0, ex1, ye, ez0, ye, ez0 + 0.01, 'liso', VERDE);
  cuad([ex0, ye, ez0], [ex1, ye, ez0], [tx1, HM, tz0], [tx0, HM, tz0], 'liso', VERDE);
  cuad([ex1, ye, ez1], [ex0, ye, ez1], [tx0, HM, tz1], [tx1, HM, tz1], 'liso', VERDE);
  cuad([ex0, ye, ez1], [ex0, ye, ez0], [tx0, HM, tz0], [tx0, HM, tz1], 'liso', VERDE);
  cuad([ex1, ye, ez0], [ex1, ye, ez1], [tx1, HM, tz1], [tx1, HM, tz0], 'liso', VERDE);

  // Low hipped top
  const r0 = [6, HR, 6.2], r1 = [6, HR, 33.4];
  const a = [tx0, HM, tz0], b = [tx1, HM, tz0], c = [tx1, HM, tz1], d = [tx0, HM, tz1];
  tri(a, r0, b, 'liso', VERDE2);
  tri(c, r1, d, 'liso', VERDE2);
  cuad(a, r0, r1, d, 'liso', VERDE2);
  cuad(b, c, r1, r0, 'liso', VERDE2);

  // Attic dormers
  const y0 = HE + 0.02, y1 = 12.3, v0 = 10.75, v1 = 12.05;
  for (const x of [2.7, 7.3]) {
    caja(x, x + 2.0, y0, y1, 0.5, 2.0, 'liso', GRIS);
    caja(x - 0.12, x + 2.12, y1, y1 + 0.12, 0.38, 2.0, 'liso', VERDE2);
    ventana('frente', x + 0.25, x + 1.75, v0, v1, 0.5, op);
    caja(x, x + 2.0, y0, y1, 37.6, 39.1, 'liso', GRIS);
    caja(x - 0.12, x + 2.12, y1, y1 + 0.12, 37.6, 39.22, 'liso', VERDE2);
    ventana('fondo', x + 0.25, x + 1.75, v0, v1, 39.1, op);
  }
  for (const z of [3.8, 8.9, 14.4, 20.6, 25.6, 28.7, 34.2]) {
    caja(0.36, 1.8, y0, y1, z, z + 2.0, 'liso', GRIS);
    caja(0.24, 1.8, y1, y1 + 0.12, z - 0.12, z + 2.12, 'liso', VERDE2);
    ventana('izq', z + 0.25, z + 1.75, v0, v1, 0.36, op);
  }
  for (const z of [1.9, 15.0, 19.0, 23.0, 36.0]) {
    caja(10.2, 11.64, y0, y1, z, z + 2.0, 'liso', GRIS);
    caja(10.2, 11.76, y1, y1 + 0.12, z - 0.12, z + 2.12, 'liso', VERDE2);
    ventana('der', z + 0.25, z + 1.75, v0, v1, 11.64, op);
  }

  // Ridge vents above the stair cores
  for (const z of stairs) {
    caja(5.5, 6.5, HM, 13.6, z - 0.5, z + 0.5, 'concreto', LOSA);
  }
}
