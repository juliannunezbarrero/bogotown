export const medidas = { ancho: 19.0, fondo: 33.8, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb3754f, BR2 = 0xa56a48, BANDA = 0x59616b, MARCO = 0xd6d7d3, REJA = 0x25272b;
  const GRIS = 0x8f8f8b, SOF = 0x77716a, REMATE = 0x6f4a38;
  const VID = [0x8e999e, 0x6f7c84, 0xa3aaab, 0x59666f, 0x87939a];
  const PB = 3.4, H = 2.9, F = [0, 1, 2, 3].map(j => PB + j * H);
  const AZ = 15.1, PAR = 15.9, PIL = 16.5;

  // Prism from a plan outline with an even number of points
  const prisma = (pts, y0, y1, mat, col, colTop, colBot) => {
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    for (let i = 1; i + 2 < n; i += 2) {
      const q = [pts[0], pts[i], pts[i + 1], pts[i + 2]];
      const top = q.map(p => [p[0], y1, p[1]]);
      const bot = q.map(p => [p[0], y0, p[1]]);
      cuad(top[0], top[1], top[2], top[3], 'concreto', colTop);
      cuad(bot[0], bot[1], bot[2], bot[3], 'concreto', colBot);
    }
  };

  // ---------- GROUND FLOOR ----------
  caja(0, 18.5, 0, PB, 5, 23.8, 'ladrillo', BR);
  caja(0, 3.6, 0, PB, 2.4, 5, 'ladrillo', BR);
  caja(3.6, 13, 0, PB, 1.6, 5, 'ladrillo', BR);
  caja(13, 17.2, 0, PB, 3.2, 5, 'liso', 0xa5a5a3);
  caja(0, 0.9, 0, PB, 2.02, 2.45, 'ladrillo', BR);
  caja(3.6, 4.35, 0, PB, 0.4, 2.45, 'ladrillo', BR);
  caja(7.9, 10, 0, PB, 0.35, 1.7, 'ladrillo', BR);
  caja(12.9, 13.4, 0, PB, 1.0, 3.3, 'ladrillo', BR2);
  caja(17.7, 18.1, 0, PB, 1.4, 1.8, 'concreto', 0xa3a39e);
  // soffit of the overhang
  cuad([3.5, PB, 0.3], [14.3, PB, 0.3], [14.3, PB, 5], [3.5, PB, 5], 'concreto', SOF);
  cuad([14.3, PB, 4], [18.5, PB, 4], [18.5, PB, 5], [14.3, PB, 5], 'concreto', SOF);

  // garage doors
  const garaje = (a0, a1, z) => {
    pano('frente', a0, a1, 0, 2.95, z - 0.02, 'metal', 0x24272b);
    for (let k = 0; k < 13; k++) {
      const y = 0.12 + k * 0.22;
      caja(a0, a1, y, y + 0.09, z - 0.07, z, 'metal', 0x363a40);
    }
    const n = 4;
    for (let k = 0; k <= n; k++) {
      const x = a0 + (a1 - a0 - 0.08) * k / n;
      caja(x, x + 0.08, 0, 2.95, z - 0.1, z, 'metal', 0x1e2024);
    }
    const m = (a0 + a1) / 2;
    pano('frente', m - 0.3, m + 0.3, 1.25, 1.5, z - 0.12, 'liso', 0xc9cac6);
  };
  garaje(0.9, 3.6, 2.4);
  garaje(4.35, 7.9, 1.6);
  caja(6.7, 7.8, 2.3, 2.95, 1.46, 1.6, 'liso', 0xd8cf2e);

  // entrance
  caja(10, 12.9, 0, 0.3, 0.7, 1.7, 'concreto', 0x9a8c80);
  ventana('frente', 10.1, 12.8, 0.3, 2.9, 1.6, {vidrio: 0x3b444a, marco: 0xc4c6c4, nx: 3, ny: 1});
  aviso('frente', 8.2, 9.7, 2.45, 2.8, 0.33, 'EDIFICIO', {fondo: 0xa56a48, tinta: 0x3a2a22});

  // ---------- MAIN VOLUMES ----------
  caja(3.5, 14.3, PB, AZ, 0.9, 4, 'ladrillo', BR);
  caja(0, 18.5, PB, AZ, 4, 23.8, 'ladrillo', BR);
  caja(6, 18.5, 0, AZ, 23.8, 33.6, 'ladrillo', BR);
  techo(3.5, 14.3, 0.95, 4, AZ + 0.02, 'concreto', GRIS);
  techo(0, 18.5, 4, 23.8, AZ + 0.02, 'concreto', GRIS);
  techo(6, 18.5, 23.8, 33.6, AZ + 0.02, 'concreto', GRIS);

  // left section: oblique wall with small windows
  const L0 = [0, 2.0], L1 = [3.5, 0.4];
  prisma([L0, L1, [3.5, 4], [0, 4]], PB, 15.55, 'ladrillo', BR, GRIS, SOF);
  const LL = Math.hypot(L1[0] - L0[0], L1[1] - L0[1]);
  const ux = (L1[0] - L0[0]) / LL, uz = (L1[1] - L0[1]) / LL;
  const PO = (t, y, o) => [L0[0] + ux * t + uz * o, y, L0[1] + uz * t - ux * o];
  const obl = (t0, t1, y0, y1, o, mat, col) =>
    cuad(PO(t0, y0, o), PO(t1, y0, o), PO(t1, y1, o), PO(t0, y1, o), mat, col);
  F.forEach((f, j) => {
    const y0 = f + 1.0, y1 = f + 2.4;
    obl(1.85, 3.5, y0, y1, 0.03, 'liso', MARCO);
    obl(1.92, 2.3, y0 + 0.07, y1 - 0.07, 0.05, 'vidrio', VID[(j + 1) % 5]);
    obl(2.36, 3.43, y0 + 0.07, y1 - 0.07, 0.05, 'vidrio', VID[(j + 2) % 5]);
    obl(1.8, 3.55, y0 - 0.1, y0, 0.05, 'ladrillo', BR2);
  });
  obl(0.05, LL - 0.02, 15.45, 15.55, 0.03, 'concreto', REMATE);

  // tall brick piers
  [[3.5, 5.3], [12.5, 14.3]].forEach(([a, b]) => {
    caja(a, b, PB, PIL, 0, 2.2, 'ladrillo', BR);
    caja(a, b, PIL, PIL + 0.08, 0, 2.2, 'concreto', REMATE);
  });
  caja(8.5, 9.05, PB, 14.7, 0.2, 0.95, 'ladrillo', BR);

  // front parapet above the bays
  caja(5.3, 12.5, 14.6, PAR, 0.2, 1.0, 'ladrillo', BR);
  caja(5.3, 12.5, PAR, PAR + 0.07, 0.16, 1.0, 'concreto', REMATE);
  cuad([5.3, 14.6, 0.2], [12.5, 14.6, 0.2], [12.5, 14.6, 0.95], [5.3, 14.6, 0.95], 'concreto', SOF);

  // two glazed bays with bands and railings
  F.forEach((f, j) => {
    [[5.3, 8.5], [9.05, 12.5]].forEach(([a, b], i) => {
      caja(a, b, f, f + 0.5, 0.12, 0.95, 'liso', BANDA);
      cuad([a, f, 0.12], [b, f, 0.12], [b, f, 0.95], [a, f, 0.95], 'liso', 0x474d55);
      const top = j === 3 ? 14.6 : f + H;
      ventana('frente', a + 0.04, b - 0.04, f + 0.5, top, 0.9,
        {vidrio: VID[(j * 2 + i * 3) % 5], marco: MARCO, nx: 3, ny: 1});
      baranda('frente', a, b, f + 0.5, 0.2, {alto: 0.85, color: REJA, cada: 0.14});
    });
  });

  // ---------- RIGHT CORNER ----------
  const planta = [[14.3, 0.2], [17.4, 0.2], [18.75, 2.25], [18.75, 4], [16, 4], [14.3, 4]];
  const nucleo = [[14.3, 0.7], [16.1, 0.7], [17.3, 2.0], [17.3, 4], [16, 4], [14.3, 4]];
  const losa = [[14.3, 0.05], [17.5, 0.05], [18.9, 2.2], [18.9, 4.05], [16, 4.05], [14.3, 4.05]];
  prisma(planta, PB, F[1], 'ladrillo', BR, GRIS, SOF);
  prisma(nucleo, F[1], 14.8, 'ladrillo', BR, GRIS, SOF);
  prisma(planta, 14.75, PAR, 'ladrillo', BR, GRIS, 0x55504c);
  // coping line of the corner
  caja(14.3, 17.4, PAR, PAR + 0.07, 0.2, 0.5, 'concreto', REMATE);
  cuad([17.4, PAR - 0.01, 0.17], [18.79, PAR - 0.01, 2.25], [18.79, PAR + 0.07, 2.25], [17.4, PAR + 0.07, 0.17], 'concreto', REMATE);

  ventana('frente', 14.5, 16.1, 4.55, 6.15, 0.2, {vidrio: VID[1], marco: MARCO, nx: 2, ny: 1});
  pano('frente', 16.75, 17.3, 3.6, 3.85, 0.18, 'liso', 0x4d7f9c);

  const D0 = [17.47, 0.14], D1 = [18.83, 2.23];
  for (let j = 1; j < 4; j++) {
    const f = F[j], y = f + 0.5;
    prisma(losa, f - 0.05, y, 'liso', BANDA, 0x85807a, 0x474d55);
    ventana('frente', 14.4, 16.0, y, f + 2.6, 0.7, {vidrio: VID[(j + 1) % 5], marco: MARCO, nx: 2, ny: 1});
    ventana('der', 2.3, 3.8, y, f + 2.6, 17.3, {vidrio: VID[(j + 3) % 5], marco: MARCO, nx: 2, ny: 1});
    baranda('frente', 14.3, 17.47, y, 0.14, {alto: 0.85, color: REJA, cada: 0.14});
    baranda('der', 2.23, 4.0, y, 18.82, {alto: 0.85, color: REJA, cada: 0.14});
    // diagonal railing
    const tramo = (t0, t1, ya, yb) => {
      const x = t => D0[0] + (D1[0] - D0[0]) * t, z = t => D0[1] + (D1[1] - D0[1]) * t;
      cuad([x(t0), ya, z(t0)], [x(t1), ya, z(t1)], [x(t1), yb, z(t1)], [x(t0), yb, z(t0)], 'metal', REJA);
    };
    tramo(0, 1, y + 0.8, y + 0.85);
    tramo(0, 1, y + 0.05, y + 0.09);
    for (let k = 0; k <= 18; k++) {
      const t = k / 18 * 0.99;
      tramo(t, t + 0.01, y, y + 0.82);
    }
  }

  // ---------- RIGHT SIDE ----------
  const X = 18.5;
  const pilares = [[7.5, 8.8], [16.9, 18.2], [22.2, 23.4], [31.4, 32.6]];
  pilares.forEach(([a, b]) => {
    caja(X - 0.8, 18.92, PB, 16.3, a, b, 'ladrillo', BR);
    cuad([X, PB, a], [18.92, PB, a], [18.92, PB, b], [X, PB, b], 'concreto', SOF);
    caja(X - 0.8, 18.92, 16.3, 16.37, a, b, 'concreto', REMATE);
  });
  const vanos = [[8.8, 12.6], [13.1, 16.9], [23.4, 27.1], [27.6, 31.4]];
  [[12.6, 13.1], [27.1, 27.6]].forEach(([a, b]) =>
    caja(X - 0.1, 18.8, PB, AZ, a, b, 'ladrillo', BR));
  F.forEach((f, j) => {
    vanos.forEach(([a, b], i) => {
      caja(X - 0.1, 18.86, f, f + 0.5, a, b, 'liso', BANDA);
      cuad([X, f, a], [18.86, f, a], [18.86, f, b], [X, f, b], 'liso', 0x474d55);
      ventana('der', a + 0.1, b - 0.1, f + 0.5, f + 2.6, X,
        {vidrio: VID[(j + i * 2) % 5], marco: MARCO, nx: 3, ny: 1});
      baranda('der', a, b, f + 0.5, 18.8, {alto: 0.85, color: REJA, cada: 0.2});
    });
    ventana('der', 5.1, 6.3, f + 1.0, f + 2.4, X, {vidrio: VID[j], marco: MARCO, nx: 2, ny: 1});
    ventana('der', 19.4, 21.0, f + 1.0, f + 2.4, X, {vidrio: VID[(j + 2) % 5], marco: MARCO, nx: 2, ny: 1});
  });
  [[9.5, 11.9], [13.8, 16.2], [24.2, 26.4], [28.4, 30.6]].forEach(([a, b]) =>
    ventana('der', a, b, 1.0, 2.6, X, {vidrio: 0x4c575e, marco: MARCO, nx: 3, ny: 1}));

  // ---------- BACK AND REAR LEFT PATIO ----------
  F.forEach((f, j) => {
    rejilla(6.4, 18.1, f + 0.9, f + 2.4, 4, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, 33.6, {vidrio: VID[(i + j) % 5], marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.5, margenY: 0});
    ventana('fondo', 1.6, 4.4, f + 0.9, f + 2.4, 23.8, {vidrio: VID[(j + 1) % 5], marco: MARCO, nx: 3, ny: 1});
    ventana('izq', 25.5, 27.3, f + 0.9, f + 2.4, 6, {vidrio: VID[(j + 2) % 5], marco: MARCO, nx: 2, ny: 1});
    ventana('izq', 29.6, 31.4, f + 0.9, f + 2.4, 6, {vidrio: VID[(j + 4) % 5], marco: MARCO, nx: 2, ny: 1});
    pano('fondo', 6, 18.5, f, f + 0.25, 33.62, 'liso', BANDA);
  });
  ventana('fondo', 8, 11, 0.9, 2.6, 33.6, {vidrio: 0x4c575e, marco: MARCO, nx: 3, ny: 1});
  pano('fondo', 14, 15.2, 0, 2.3, 33.63, 'metal', 0x3a3e43);

  // ---------- ROOF ----------
  const murete = (x0, x1, z0, z1) => {
    caja(x0, x1, AZ, PAR, z0, z1, 'ladrillo', BR);
    caja(x0, x1, PAR, PAR + 0.06, z0, z1, 'concreto', REMATE);
  };
  murete(X - 0.25, X, 4, 33.6);
  murete(0, 0.25, 4, 23.8);
  murete(0.25, 6.25, 23.55, 23.8);
  murete(6, 6.25, 23.8, 33.6);
  murete(6.25, X - 0.25, 33.35, 33.6);
  caja(7.5, 11.5, AZ, 16.45, 11, 16, 'ladrillo', BR2);
  techo(7.5, 11.5, 11, 16, 16.47, 'concreto', 0x7f7f7c);
  pano('frente', 8.2, 9.1, AZ, 16.35, 10.98, 'metal', 0x50555a);
  caja(12.5, 14, AZ, 15.75, 19, 20.5, 'metal', 0x9a9d9e);
  caja(4, 5.4, AZ, 15.6, 15, 16.4, 'metal', 0x9a9d9e);
}
