export const medidas = { ancho: 21.4, fondo: 7.1, alto: 11.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0714c, BR2 = 0x9a5f40, DK = 0x43352f, WH = 0xdcdcd6, CO = 0x9c968c;
  const GL = 0x3d4a50, MK = 0x35302c, BROWN = 0x5e4035, TEJA = 0x6b5146;
  const X = 20.1, XR = 18.6, XI = 19.8, XG = 12, Z = 6.9, M = 3.45, YE = 9.7, YA = 10.7;

  // ---------- volumes ----------
  caja(0, XG, 0, 9.1, 0, Z, 'ladrillo', BR);
  caja(XG, XR, 0, YE, 0, Z, 'ladrillo', BR);
  // clock end: ground floor, recessed second floor, projecting third floor
  caja(XR, X, 0, 2.75, 0, Z, 'ladrillo', BR2);
  caja(XR, X, 2.75, 4.75, 0, 0.6, 'ladrillo', BR);
  caja(XR, X, 2.75, 4.75, 6.1, Z, 'ladrillo', BR);
  caja(XR, XI, 4.75, YE, 0, Z, 'ladrillo', BR);
  caja(XI, X, 4.75, 6.0, 0, Z, 'ladrillo', BR);
  caja(XI, X, 7.85, YE, 0, Z, 'ladrillo', BR);
  caja(XI, X, 6.0, 7.85, 0, 0.6, 'ladrillo', BR);
  caja(XI, X, 6.0, 7.85, 2.8, 4.1, 'ladrillo', BR);
  caja(XI, X, 6.0, 7.85, 6.3, Z, 'ladrillo', BR);

  // ---------- gable and pitched roof ----------
  for (const x of [XG, X]) {
    cuad([x, YE, M], [x, YE, Z], [x, YA, M], [x, YE, 0], 'ladrillo', BR);
  }
  const k = (YA - YE) / M, ye = YE - 0.2 * k;
  inclinado(XG, X, ye + 0.04, -0.2, YA + 0.04, M, 'liso', TEJA);
  inclinado(XG, X, YA + 0.04, M, ye + 0.04, 7.1, 'liso', TEJA);
  // raking cornice
  const x0 = X - 0.05, x1 = X + 0.28;
  for (const ze of [-0.2, 7.1]) {
    const t = 0.13, b = -0.2;
    cuad([x1, ye + b, ze], [x1, YA + b, M], [x1, YA + t, M], [x1, ye + t, ze], 'liso', DK);
    cuad([x0, ye + t, ze], [x1, ye + t, ze], [x1, YA + t, M], [x0, YA + t, M], 'liso', TEJA);
    cuad([x0, ye + b, ze], [x1, ye + b, ze], [x1, YA + b, M], [x0, YA + b, M], 'liso', DK);
    cuad([x0, ye + b, ze], [x1, ye + b, ze], [x1, ye + t, ze], [x0, ye + t, ze], 'liso', DK);
  }
  // eaves
  caja(XG, X, ye - 0.18, ye + 0.03, -0.2, 0, 'liso', DK);
  caja(XG, X, ye - 0.18, ye + 0.03, Z, 7.1, 'liso', DK);
  // flat rear roof with parapet
  techo(0.2, XG, 0.2, Z - 0.2, 9.12, 'concreto', 0x85807a);
  caja(0, XG, 9.1, 9.4, 0, 0.2, 'ladrillo', BR);
  caja(0, XG, 9.1, 9.4, Z - 0.2, Z, 'ladrillo', BR);
  caja(0, 0.2, 9.1, 9.4, 0.2, Z - 0.2, 'ladrillo', BR);
  caja(0, XG, 9.4, 9.5, -0.08, 0.25, 'liso', DK);
  caja(0, XG, 9.4, 9.5, Z - 0.25, Z + 0.08, 'liso', DK);
  caja(0, 0.25, 9.4, 9.5, 0.25, Z - 0.25, 'liso', DK);
  // antenna
  caja(10.5, 10.56, 9.1, 11.7, 3, 3.06, 'metal', 0x77777a);
  caja(10.2, 10.86, 11.3, 11.34, 3.01, 3.05, 'metal', 0x77777a);
  caja(10.3, 10.76, 11.05, 11.09, 3.01, 3.05, 'metal', 0x77777a);

  // ---------- clock ----------
  const disco = (x, r, col) => {
    const n = 24, cy = 9.2, p = i => {
      const a = i * 2 * Math.PI / n;
      return [x, cy + r * Math.sin(a), M + r * Math.cos(a)];
    };
    for (let i = 0; i < n; i += 2) cuad([x, cy, M], p(i), p(i + 1), p(i + 2), 'liso', col);
  };
  caja(X, X + 0.05, 8.8, 9.6, M - 0.4, M + 0.4, 'liso', DK);
  disco(X + 0.06, 0.72, 0x54452f);
  disco(X + 0.08, 0.61, 0xc9ad5c);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, y = 9.2 + 0.5 * Math.sin(a), z = M + 0.5 * Math.cos(a);
    caja(X + 0.07, X + 0.1, y - 0.03, y + 0.03, z - 0.03, z + 0.03, 'liso', 0x4a3c28);
  }
  cuad([X + 0.1, 9.17, M - 0.03], [X + 0.1, 9.2, M + 0.03], [X + 0.1, 9.58, M + 0.2], [X + 0.1, 9.58, M + 0.15], 'liso', 0x33291d);
  cuad([X + 0.1, 9.23, M], [X + 0.1, 9.17, M], [X + 0.1, 8.98, M + 0.27], [X + 0.1, 9.03, M + 0.3], 'liso', 0x33291d);

  // ---------- third floor, clock end ----------
  caja(X, X + 0.12, 8.18, 8.32, 0, Z, 'ladrillo', 0x7d4b34);
  caja(X, X + 0.06, 7.85, 7.98, 0.45, 2.95, 'ladrillo', BR2);
  caja(X, X + 0.06, 7.85, 7.98, 3.95, 6.45, 'ladrillo', BR2);
  ventana('der', 0.6, 2.8, 6.0, 7.85, XI, {vidrio: GL, marco: MK, nx: 3, ny: 2});
  ventana('der', 4.1, 6.3, 6.0, 7.85, XI, {vidrio: GL, marco: MK, nx: 3, ny: 2});
  // white panelled band
  caja(X, X + 0.14, 4.7, 6.0, 0.55, Z, 'liso', WH);
  for (let i = 1; i < 6; i++) {
    const z = 0.55 + i * 6.35 / 6;
    pano('der', z - 0.012, z + 0.012, 4.7, 6.0, X + 0.15, 'liso', 0xb4b5b1);
  }
  pano('der', 0.55, Z, 5.34, 5.36, X + 0.15, 'liso', 0xb4b5b1);

  // ---------- recessed second floor ----------
  ventana('der', 0.8, 3.2, 2.95, 4.6, XR, {vidrio: 0x2c3438, marco: MK, nx: 3});
  ventana('der', 3.6, 5.9, 2.95, 4.6, XR, {vidrio: 0x2c3438, marco: MK, nx: 3});
  techo(XR, X, 0.6, 6.1, 2.77, 'concreto', CO);
  const cx = 19.75, cz = 3.5, cr = 0.21;
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
    const ax = cx + cr * Math.cos(a), az = cz + cr * Math.sin(a);
    const bx = cx + cr * Math.cos(b), bz = cz + cr * Math.sin(b);
    cuad([ax, 2.75, az], [bx, 2.75, bz], [bx, 4.75, bz], [ax, 4.75, az], 'concreto', CO);
  }

  // ---------- ground floor, clock end ----------
  caja(X, X + 0.06, 0, 2.45, 0.5, 3.5, 'metal', BROWN);
  for (let i = 0; i <= 12; i++) {
    const z = 0.5 + i * 2.95 / 12;
    caja(X + 0.06, X + 0.1, 0, 2.45, z, z + 0.05, 'metal', 0x4a3129);
  }
  ventana('der', 3.9, 4.9, 0.05, 2.4, X, {vidrio: GL, marco: 0xd0d0ca, ny: 2});
  ventana('der', 5.0, 6.5, 0.6, 2.4, X, {vidrio: GL, marco: 0xd0d0ca, nx: 2});
  // corrugated awning
  const nA = 23;
  for (let i = 0; i < nA; i++) {
    const a = 0.1 + i * 6.8 / nA, b = 0.1 + (i + 1) * 6.8 / nA;
    cuad([X, 2.95, a], [X, 2.95, b], [21.35, 2.6, b], [21.35, 2.6, a], 'metal', i % 2 ? 0xb9ab93 : 0x9c8e78);
  }
  caja(21.3, 21.38, 2.52, 2.61, 0.1, 6.9, 'metal', 0x6a5a4c);
  for (const z of [0.15, 3.6, 6.78]) {
    caja(21.3, 21.37, 0, 2.55, z, z + 0.07, 'metal', BROWN);
    caja(X, 21.35, 2.5, 2.56, z, z + 0.05, 'metal', BROWN);
  }

  // ---------- long main facade ----------
  caja(0, X, 0, 0.35, -0.05, 0, 'concreto', 0x7d746b);
  for (const y of [2.8, 5.75]) caja(0, X, y, y + 0.15, -0.06, 0, 'ladrillo', 0x7d4b34);
  rejilla(0.4, 14.4, 3.0, 5.7, 5, 1, (a, b) => {
    const m = (a + b) / 2;
    ventana('frente', m - 0.95, m + 0.95, 3.65, 5.25, 0, {vidrio: GL, marco: MK, nx: 3});
    caja(m - 1.05, m + 1.05, 3.52, 3.65, -0.1, 0, 'ladrillo', BR2);
    ventana('frente', m - 0.95, m + 0.95, 6.5, 8.1, 0, {vidrio: GL, marco: MK, nx: 3});
    caja(m - 1.05, m + 1.05, 6.37, 6.5, -0.1, 0, 'ladrillo', BR2);
  });
  rejilla(0.4, 19.8, 0, 2.7, 7, 1, (a, b, c, d, i) => {
    const m = (a + b) / 2;
    if (i === 3) {
      caja(m - 0.6, m + 0.6, 0, 2.3, -0.06, 0, 'metal', BROWN);
      caja(m - 0.8, m + 0.8, 2.4, 2.5, -0.6, 0, 'concreto', CO);
    } else {
      ventana('frente', m - 0.95, m + 0.95, 0.95, 2.35, 0, {vidrio: GL, marco: MK, nx: 3});
    }
  });
  // satellite dish on the brick wall
  caja(16.47, 16.53, 7.6, 7.66, -0.42, 0, 'metal', 0x55555a);
  for (let i = 0; i < 12; i += 2) {
    const q = j => {
      const a = j * Math.PI / 6;
      return [16.5 + 0.5 * Math.cos(a), 7.63 + 0.5 * Math.sin(a), -0.5 + 0.12 * Math.sin(a)];
    };
    cuad([16.5, 7.63, -0.41], q(i), q(i + 1), q(i + 2), 'metal', 0x5b5653);
  }

  // ---------- back ----------
  for (const y of [2.8, 5.75]) caja(0, X, y, y + 0.15, Z, Z + 0.06, 'ladrillo', 0x7d4b34);
  rejilla(0.6, 19.5, 0, 9, 6, 3, (a, b, c, d, i, j) => {
    const m = (a + b) / 2, y = [1.1, 3.8, 6.6][j];
    ventana('fondo', m - 0.7, m + 0.7, y, y + 1.25, Z, {vidrio: GL, marco: MK, nx: 2});
  });
}
