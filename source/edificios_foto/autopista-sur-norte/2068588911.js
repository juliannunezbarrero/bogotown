export const medidas = { ancho: 17.6, fondo: 30.0, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e2dc, VERDE = 0x2d504c, MARCO = 0x4b2a22, VID = 0x2b3338;
  const OSCURO = 0x2a2a2b, REJA = 0xf0f0ec, GRIS = 0x77756f, PORTON = 0x5c3028;

  // Vertical prism on a 4-point plan: front left, front right, back right, back left
  const prisma = (q, y0, y1, mat, col, colTop) => {
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]], 'concreto', colTop === undefined ? GRIS : colTop);
    if (y0 > 0.01) cuad([q[0][0], y0, q[0][1]], [q[1][0], y0, q[1][1]], [q[2][0], y0, q[2][1]], [q[3][0], y0, q[3][1]], mat, col);
  };

  // Window on an oblique wall p->q (outward normal = (dz, -dx)), s in metres
  const vent = (p, q, s0, s1, y0, y1, n) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const rect = (a, b, c, d, o, mat, col) => {
      const P = (s, y) => [p[0] + ux * s + nx * o, y, p[1] + uz * s + nz * o];
      cuad(P(a, c), P(b, c), P(b, d), P(a, d), mat, col);
    };
    rect(s0, s1, y0, y1, 0.025, 'liso', MARCO);
    const w = (s1 - s0 - 0.07) / n;
    for (let i = 0; i < n; i++) {
      rect(s0 + 0.07 + i * w, s0 + (i + 1) * w, y0 + 0.07, y1 - 0.07, 0.045, 'vidrio', VID);
    }
  };

  // ---------- GROUND FLOOR (recessed under the upper floor) ----------
  prisma([[0.9, 3.5], [5.6, 3.5], [5.6, 13.5], [1.6, 13.5]], 0, 2.6, 'liso', BLANCO);
  prisma([[5.6, 4.6], [8.3, 4.6], [8.3, 13.5], [5.6, 13.5]], 0, 2.6, 'liso', 0xd5d2ca);
  prisma([[8.3, 1.5], [11.1, 1.5], [11.1, 13.5], [8.3, 13.5]], 0, 2.6, 'liso', BLANCO);
  prisma([[11.1, 1.7], [15.32, 1.7], [13.2, 7.2], [11.1, 7.2]], 0, 2.6, 'liso', BLANCO);
  prisma([[11.1, 7.2], [13.2, 7.2], [15.2, 13.5], [11.1, 13.5]], 0, 2.6, 'liso', BLANCO);
  prisma([[15.05, 1.1], [15.55, 1.1], [15.32, 1.7], [15.05, 1.7]], 0, 2.6, 'liso', BLANCO);
  caja(10.9, 11.1, 0, 2.6, 0.6, 1.7, 'liso', BLANCO);

  // ---------- UPPER FLOOR and green parapet, three stepped bodies ----------
  const cuerpos = [
    [[0, 2.6], [6.9, 2.6], [6.9, 13.5], [1.6, 13.5]],
    [[6.9, 0.6], [11.1, 0.6], [11.1, 13.5], [6.9, 13.5]],
    [[11.1, 1.1], [15.55, 1.1], [13.2, 7.2], [11.1, 7.2]],
    [[11.1, 7.2], [13.2, 7.2], [15.2, 13.5], [11.1, 13.5]]
  ];
  for (const q of cuerpos) {
    prisma(q, 2.6, 5.45, 'liso', BLANCO);
    prisma(q, 5.45, 6.1, 'liso', VERDE);
  }
  // projecting green fascias
  caja(0, 6.9, 5.42, 6.12, 2.38, 2.65, 'liso', VERDE);
  caja(6.68, 11.32, 5.42, 6.14, 0.35, 2.6, 'liso', VERDE);
  caja(11.1, 15.6, 5.35, 6.05, 0.85, 1.15, 'liso', VERDE);
  // thin metal flashing on top
  caja(0, 6.7, 6.12, 6.16, 2.36, 2.68, 'metal', 0x3b5653);
  caja(6.66, 11.34, 6.14, 6.18, 0.33, 0.65, 'metal', 0x3b5653);
  caja(11.3, 15.6, 6.05, 6.1, 0.83, 1.17, 'metal', 0x3b5653);

  // ---------- REAR BODIES ----------
  const traseros = [
    [[1.6, 13.5], [15.2, 13.5], [16.2, 16.6], [5.8, 16.2]],
    [[0.1, 18.3], [5.8, 16.2], [8.2, 24.7], [2.12, 24.7]],
    [[5.8, 16.2], [16.2, 16.6], [16.98, 24.2], [8.2, 24.7]],
    [[2.12, 24.7], [8.2, 24.7], [9.0, 29.3], [3.8, 30.0]],
    [[12.4, 24.46], [16.98, 24.2], [17.4, 28.3], [13.0, 28.8]]
  ];
  for (const q of traseros) {
    prisma(q, 0, 5.5, 'liso', 0xd9d6ce);
    prisma(q, 5.5, 5.85, 'liso', VERDE, 0x6b6964);
  }

  // ---------- UPPER WINDOWS, MAIN FACADE ----------
  const m = { marco: MARCO, vidrio: VID, grosor: 0.08 };
  ventana('frente', 0.12, 1.55, 3.75, 5.08, 2.6, { ...m, nx: 1, ny: 1 });
  ventana('frente', 3.85, 6.1, 3.75, 5.08, 2.6, m);
  ventana('frente', 6.1, 6.62, 3.75, 5.08, 2.6, m);
  ventana('frente', 7.62, 8.3, 3.85, 5.2, 0.6, m);
  ventana('frente', 8.3, 10.05, 3.85, 5.2, 0.6, m);
  ventana('frente', 10.05, 10.78, 3.85, 5.2, 0.6, m);
  const cort = { marco: MARCO, vidrio: 0x8b8b78, grosor: 0.07 };
  ventana('frente', 11.85, 12.35, 3.8, 5.05, 1.1, cort);
  ventana('frente', 12.35, 13.4, 3.8, 5.05, 1.1, cort);
  ventana('frente', 13.4, 14.45, 3.8, 5.05, 1.1, cort);
  ventana('frente', 14.45, 14.95, 3.8, 5.05, 1.1, cort);

  // ---------- SIGNS ----------
  aviso('frente', 7.4, 10.85, 2.95, 3.55, 0.57, 'fedepapa', { fondo: BLANCO, tinta: 0x24433c });
  pano('frente', 0.25, 0.85, 3.2, 3.48, 2.57, 'liso', 0x1f3b33);
  pano('frente', 0.32, 0.78, 3.36, 3.41, 2.56, 'liso', 0xd8ddd8);
  pano('frente', 0.32, 0.65, 3.26, 3.31, 2.56, 'liso', 0xd8ddd8);

  // ---------- ENTRANCE ----------
  caja(5.3, 6.9, 2.6, 3.3, 1.7, 2.6, 'liso', 0xecebe6);
  caja(5.25, 6.9, 3.3, 3.36, 1.65, 2.6, 'liso', 0xd2d0ca);
  caja(5.6, 8.3, 0, 0.12, 2.7, 4.6, 'liso', 0x8a5a4a);
  pano('frente', 5.75, 7.45, 0.12, 2.4, 4.57, 'liso', 0x38231e);
  ventana('frente', 5.85, 6.55, 0.2, 2.3, 4.55, { marco: MARCO, vidrio: 0x20262a });
  ventana('frente', 6.6, 7.35, 0.2, 2.3, 4.55, { marco: MARCO, vidrio: 0x20262a });
  caja(7.75, 7.95, 1.3, 1.65, 4.52, 4.6, 'metal', 0x55585a);
  // full-height white grilles beside the entrance
  for (let i = 0; i < 6; i++) {
    const x = 5.3 + i * 0.13;
    caja(x, x + 0.035, 0, 2.6, 2.7, 2.735, 'metal', REJA);
  }
  for (const y of [0.15, 1.3, 2.45]) caja(5.3, 5.985, y, y + 0.04, 2.7, 2.74, 'metal', REJA);
  for (let i = 0; i < 8; i++) {
    const x = 7.4 + i * 0.125;
    caja(x, x + 0.035, 0, 2.6, 1.42, 1.455, 'metal', REJA);
  }
  for (const y of [0.15, 1.3, 2.45]) caja(7.4, 8.32, y, y + 0.04, 1.42, 1.46, 'metal', REJA);

  // ---------- GROUND FLOOR WINDOWS ----------
  ventana('frente', 1.1, 2.65, 0.7, 2.3, 3.5, { marco: MARCO, vidrio: 0x9a9c92, grosor: 0.1, nx: 2, ny: 1 });
  for (let i = 1; i < 11; i++) {
    const x = 1.1 + i * 0.141;
    caja(x - 0.01, x + 0.01, 0.72, 2.28, 3.4, 3.5, 'metal', REJA);
  }
  ventana('frente', 8.85, 10.7, 1.05, 2.3, 1.5, { marco: MARCO, vidrio: 0x39413f, grosor: 0.09, nx: 3, ny: 1 });
  for (let i = 1; i < 13; i++) {
    const x = 8.85 + i * 0.1423;
    caja(x - 0.01, x + 0.01, 1.07, 2.28, 1.4, 1.5, 'metal', REJA);
  }

  // ---------- GARAGE DOOR ----------
  caja(11.3, 15.05, 0, 2.5, 1.63, 1.72, 'liso', PORTON);
  for (let i = 1; i < 12; i++) {
    pano('frente', 11.36, 14.99, i * 0.205, i * 0.205 + 0.025, 1.62, 'liso', 0x3b1d18);
  }
  for (const x of [12.5, 13.75]) pano('frente', x, x + 0.04, 0, 2.5, 1.615, 'liso', 0x43221c);
  caja(11.1, 11.3, 0, 2.6, 1.55, 1.72, 'liso', BLANCO);

  // downpipe, meter box and lamp at the right end
  caja(15.38, 15.46, 0, 5.35, 1.03, 1.1, 'metal', 0xc4c3bd);
  caja(15.1, 15.36, 4.35, 4.7, 1.0, 1.1, 'metal', 0x9c9c98);
  caja(15.0, 15.2, 5.55, 5.67, 0.68, 0.85, 'metal', 0xe0e0dc);

  // ---------- SIDE AND REAR WINDOWS ----------
  const iA = [1.6, 13.5], iB = [0, 2.6]; // left wall, from back to front
  vent(iA, iB, 1.2, 3.0, 3.75, 5.05, 2);
  vent(iA, iB, 4.6, 6.4, 3.75, 5.05, 2);
  vent(iA, iB, 8.0, 9.6, 3.75, 5.05, 2);
  const gA = [1.6, 13.5], gB = [0.9, 3.5];
  vent(gA, gB, 1.2, 3.0, 0.8, 2.25, 2);
  vent(gA, gB, 4.6, 6.4, 0.8, 2.25, 2);
  const tA = [3.8, 30.0], tB = [0.1, 18.3];
  const fA = [9.0, 29.3], fB = [3.8, 30.0];
  const hA = [17.4, 28.3], hB = [13.0, 28.8];
  const pA = [12.4, 24.46], pB = [8.2, 24.7];
  for (const y of [0.9, 3.7]) {
    vent(tA, tB, 1.5, 3.3, y, y + 1.35, 2);
    vent(tA, tB, 5.2, 7.0, y, y + 1.35, 2);
    vent(tA, tB, 8.9, 10.7, y, y + 1.35, 2);
    vent(fA, fB, 0.6, 2.1, y, y + 1.35, 2);
    vent(fA, fB, 2.9, 4.4, y, y + 1.35, 2);
    vent(hA, hB, 0.5, 1.9, y, y + 1.35, 2);
    vent(hA, hB, 2.5, 3.9, y, y + 1.35, 2);
    vent(pA, pB, 1.0, 3.2, y, y + 1.35, 3);
  }

  // ---------- LOW DARK ROOF OVER THE LEFT BODY ----------
  cuad([0.35, 6.25, 2.75], [6.75, 6.25, 2.75], [6.75, 6.85, 8], [1.0, 6.85, 8], 'metal', OSCURO);
  cuad([1.0, 6.85, 8], [6.75, 6.85, 8], [6.75, 6.3, 13.2], [1.75, 6.3, 13.2], 'metal', OSCURO);
  cuad([0.35, 6.1, 2.75], [6.75, 6.1, 2.75], [6.75, 6.25, 2.75], [0.35, 6.25, 2.75], 'metal', 0x1f1f20);
  cuad([0.35, 6.1, 2.75], [0.35, 6.25, 2.75], [1.0, 6.85, 8], [1.0, 6.1, 8], 'metal', 0x353536);
  cuad([1.0, 6.1, 8], [1.0, 6.85, 8], [1.75, 6.3, 13.2], [1.75, 6.1, 13.2], 'metal', 0x353536);
  cuad([1.75, 6.1, 13.2], [6.75, 6.1, 13.2], [6.75, 6.3, 13.2], [1.75, 6.3, 13.2], 'metal', 0x353536);

  // ---------- RAISED TERRACE ROOF ON POSTS (centre and right) ----------
  const yT = x => 6.85 + 0.07 * (x - 6.6);
  const P = (x, z, d) => [x, yT(x) - d, z];
  cuad(P(6.6, 0.95, 0), P(15.5, 0.95, 0), P(13.2, 7.1, 0), P(6.6, 7.1, 0), 'metal', OSCURO);
  cuad(P(6.6, 7.1, 0), P(13.2, 7.1, 0), P(15.0, 13.1, 0), P(6.6, 13.1, 0), 'metal', OSCURO);
  // roof edges
  cuad(P(6.6, 0.95, 0.12), P(15.5, 0.95, 0.12), P(15.5, 0.95, 0), P(6.6, 0.95, 0), 'metal', 0x1d1d1e);
  cuad(P(15.5, 0.95, 0.12), P(13.2, 7.1, 0.12), P(13.2, 7.1, 0), P(15.5, 0.95, 0), 'metal', 0x1d1d1e);
  cuad(P(13.2, 7.1, 0.12), P(15.0, 13.1, 0.12), P(15.0, 13.1, 0), P(13.2, 7.1, 0), 'metal', 0x1d1d1e);
  cuad(P(6.6, 0.95, 0.12), P(6.6, 13.1, 0.12), P(6.6, 13.1, 0), P(6.6, 0.95, 0), 'metal', 0x1d1d1e);
  // beams under the sheeting
  for (const [z, xf] of [[1.4, 15.3], [3.2, 14.6], [5.0, 13.9], [6.8, 13.2]]) {
    cuad(P(6.6, z, 0.16), P(xf, z, 0.16), P(xf, z, 0), P(6.6, z, 0), 'metal', 0x4a4540);
  }
  // corrugation lines on the sheeting
  for (let i = 1; i < 14; i++) {
    const x = 6.6 + i * 0.47;
    cuad([x, yT(x) + 0.02, 0.97], [x + 0.05, yT(x) + 0.02, 0.97], [x + 0.05, yT(x) + 0.02, 13.0], [x, yT(x) + 0.02, 13.0], 'metal', 0x3a3a3b);
  }
  // posts
  for (const x of [6.95, 9.0, 11.2, 13.2, 15.15]) {
    caja(x, x + 0.08, 6.05, yT(x), 1.36, 1.44, 'metal', 0x4a4540);
  }
  for (const x of [6.95, 9.0, 11.0, 12.95]) {
    caja(x, x + 0.08, 6.05, yT(x), 6.76, 6.84, 'metal', 0x4a4540);
  }
  // low wall closing the terrace at the back
  caja(6.75, 14.85, 6.05, 6.86, 12.95, 13.1, 'liso', 0xb9b6ae);
  for (const x of [8.5, 11.0, 14.6]) caja(x, x + 0.08, 6.05, yT(x), 12.9, 12.98, 'metal', 0x4a4540);
}
