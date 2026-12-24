export const medidas = { ancho: 27.5, fondo: 27.2, alto: 21.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x96604d, LAD2 = 0xa56d58, LADO = 0x7d4e40, SILL = 0xb07a66;
  const MARCO = 0x2e2722, VID = 0x8b9aa3, VOSC = 0x3f4a50, ROOF = 0x77726b, NEGRO = 0x1d1c1b;
  const L = Math.sqrt(27.3 * 27.3 + 17.2 * 17.2), c = 27.3 / L, s = 17.2 / L;
  const PISO = 2.7, S0 = 3.85, HV = 1.65, TECHO = 19.2, PRET = 19.9;

  // The street facade is oblique inside the lot: u runs along it, v goes inwards
  const P = (u, v) => [c * u + s * v, 17.2 - s * u + c * v];
  const q3 = (p, y) => [p[0], y, p[1]];

  function prisma(pts, y0, y1, mat, col, tapa) {
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[(i + 1) % 4];
      cuad(q3(a, y0), q3(b, y0), q3(b, y1), q3(a, y1), mat, col);
    }
    cuad(q3(pts[3], y1), q3(pts[2], y1), q3(pts[1], y1), q3(pts[0], y1), tapa ? 'concreto' : mat, tapa || col);
    cuad(q3(pts[0], y0), q3(pts[1], y0), q3(pts[2], y0), q3(pts[3], y0), mat, col);
  }
  function bloque(u0, u1, y0, y1, v0, v1, mat, col, tapa) {
    prisma([P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)], y0, y1, mat, col, tapa);
  }
  function placa(u0, u1, y0, y1, v, mat, col) {
    cuad(q3(P(u0, v), y0), q3(P(u1, v), y0), q3(P(u1, v), y1), q3(P(u0, v), y1), mat, col);
  }
  // oblique window: glass, frame and mullions at the given u positions
  function vent(u0, u1, y0, y1, v, vid, mull) {
    const g = 0.07, f = v - 0.04;
    placa(u0, u1, y0, y1, v, 'vidrio', vid);
    placa(u0, u1, y0, y0 + g, f, 'metal', MARCO);
    placa(u0, u1, y1 - g, y1, f, 'metal', MARCO);
    placa(u0, u0 + g, y0, y1, f, 'metal', MARCO);
    placa(u1 - g, u1, y0, y1, f, 'metal', MARCO);
    (mull || []).forEach(m => placa(m - 0.035, m + 0.035, y0, y1, f, 'metal', MARCO));
  }
  // brick skin 0.3 m thick with real openings; col = [u0, u1, raised sill, mullion?]
  function piel(a, b, v, cols, k0, k1, yb, yt) {
    let prev = yb;
    for (let k = k0; k <= k1; k++) {
      const y0 = S0 + PISO * k, y1 = y0 + HV;
      bloque(a, b, prev, y0, v, v + 0.3, 'ladrillo', LAD);
      let u = a;
      cols.forEach((w, i) => {
        if (w[0] > u + 0.001) bloque(u, w[0], y0, y1, v, v + 0.3, 'ladrillo', LAD);
        const yw = y0 + w[2];
        if (w[2] > 0) bloque(w[0], w[1], y0, yw, v, v + 0.3, 'ladrillo', LAD);
        cuad(q3(P(w[0], v - 0.01), yw + 0.01), q3(P(w[1], v - 0.01), yw + 0.01),
             q3(P(w[1], v + 0.27), yw + 0.13), q3(P(w[0], v + 0.27), yw + 0.13), 'ladrillo', SILL);
        vent(w[0], w[1], yw + 0.1, y1, v + 0.26, (k + i) % 3 === 1 ? 0x74858f : VID, w[3] ? [w[1] - 0.3] : []);
        u = w[1];
      });
      if (b > u + 0.001) bloque(u, b, y0, y1, v, v + 0.3, 'ladrillo', LAD);
      prev = y1;
    }
    if (yt > prev) bloque(a, b, prev, yt, v, v + 0.3, 'ladrillo', LAD);
  }

  // ---------- Main massing ----------
  caja(0.1, 27.4, 0, TECHO, 18.7, 27.1, 'ladrillo', LAD);
  prisma([P(0.2, 1.9), P(25.6, 1.9), [27.4, 5.16], [27.4, 18.7]], 0, TECHO, 'ladrillo', LAD);
  prisma([P(0.2, 1.9), [27.4, 5.16], [27.4, 18.75], [1.18, 18.75]], TECHO - 0.1, TECHO + 0.02, 'concreto', ROOF);
  techo(0.1, 27.4, 18.7, 27.1, TECHO + 0.03, 'concreto', ROOF);

  // ---------- Left wing, projecting ----------
  prisma([P(-0.55, 1.3), P(11.3, 1.3), P(11.5, 2.0), P(-0.55, 3)], 0, 5.75, 'ladrillo', LAD);
  prisma([P(-0.55, 1.3), P(12.3, 1.02), P(12.75, 1.9), P(-0.55, 3)], 5.75, TECHO, 'ladrillo', LAD, ROOF);
  const chicas = [[4.2, 4.85, 0.7, 0], [5.2, 5.95, 0.7, 0], [6.3, 6.95, 0.7, 0]];
  const grande = [7.6, 9.8, 0, 1];
  piel(-0.6, 11.3, 1.0, chicas.concat([grande]), 0, 0, 2.45, 5.75);
  bloque(-0.6, 12.3, 5.75, 6.55, 1.0, 1.3, 'ladrillo', LAD);
  piel(-0.6, 12.3, 1.0, chicas.concat([grande]), 1, 4, 6.5, 16.3);
  piel(-0.6, 12.3, 1.0, [[0.5, 3.0, 0, 1]].concat(chicas, [grande]), 5, 5, 16.3, PRET);
  // stepped brick corbels below the wing corner, and slim piers
  for (let i = 0; i < 8; i++) {
    bloque(11.2, 11.45 + i * 0.12, 3.9 + i * 0.235, 3.9 + (i + 1) * 0.235, 1.02, 1.95, 'ladrillo', i % 2 ? LADO : LAD);
  }
  bloque(10.75, 11.3, 2.45, 5.4, 0.8, 1.05, 'ladrillo', LAD2);
  bloque(11.3, 11.75, 2.45, 4.9, 1.0, 1.95, 'ladrillo', LAD2);
  // wing ground floor
  [[-0.6, 4.3], [4.9, 6.2], [7.4, 8.6], [11.1, 11.3]].forEach(w =>
    bloque(w[0], w[1], 0, 2.45, 1.0, 1.3, 'ladrillo', LAD));
  bloque(4.3, 4.9, 0, 1.4, 1.0, 1.3, 'ladrillo', LAD);
  vent(4.3, 4.9, 1.4, 2.45, 1.26, VOSC, []);
  vent(6.2, 7.4, 0.05, 2.45, 1.26, VOSC, [6.4, 6.6, 6.8, 7.0, 7.2]);
  bloque(8.6, 11.1, 0, 0.35, 1.0, 1.3, 'ladrillo', LAD);
  vent(8.6, 11.1, 0.35, 2.45, 1.26, 0x67747a, [9.4, 10.3]);

  // ---------- Faceted glazed bay at the left end ----------
  const mir = d => [P(0.2 + d, 1.05), P(0.9 + d * 0.6, 0.08 + d), P(2.7 - d * 0.6, 0.08 + d), P(3.3 - d, 1.05)];
  let yb = 2.7;
  for (let k = 0; k < 5; k++) {
    const y0 = S0 + PISO * k - 0.05, y1 = y0 + 1.75;
    prisma(mir(0), yb, y0, 'ladrillo', LAD);
    prisma(mir(0.08), y0, y1, 'vidrio', VID);
    const m = mir(0.04);
    for (let i = 0; i < 3; i++) {
      const a = m[i], b = m[i + 1], n = i === 1 ? 3 : 2;
      for (let j = 0; j <= n; j++) {
        const t = j / n, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t;
        caja(x - 0.03, x + 0.03, y0, y1, z - 0.03, z + 0.03, 'metal', MARCO);
      }
    }
    yb = y1;
  }
  prisma(mir(0), yb, 16.75, 'ladrillo', LAD, ROOF);
  // terrace railing on top of the bay
  const mb = mir(0.08);
  for (let i = 0; i < 3; i++) {
    const a = mb[i], b = mb[i + 1];
    [17.15, 17.6].forEach(y => cuad(q3(a, y), q3(b, y), q3(b, y + 0.05), q3(a, y + 0.05), 'metal', NEGRO));
    for (let j = 0; j <= 8; j++) {
      const t = j / 8, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t;
      caja(x - 0.015, x + 0.015, 16.75, 17.65, z - 0.015, z + 0.015, 'metal', NEGRO);
    }
  }

  // ---------- Central facade ----------
  piel(12.3, 25.6, 1.6, [[13.05, 14.45, 0, 1], [15.5, 17.15, 0, 1], [22.2, 24.0, 0, 1], [25.0, 25.45, 1.1, 0]],
    0, 5, 2.45, PRET);
  // ground floor: long window, entrance, strip window
  bloque(11.3, 15.85, 0, 0.35, 1.6, 1.9, 'ladrillo', LAD);
  vent(11.3, 15.85, 0.35, 2.45, 1.86, 0x67747a, [12.3, 13.7, 15.5]);
  bloque(15.85, 16.4, 0, 2.45, 1.6, 1.9, 'ladrillo', LAD2);
  vent(16.4, 17.45, 0, 2.45, 1.87, 0x23282a, [16.6, 16.8, 17.0, 17.2]);
  placa(16.4, 17.45, 2.0, 2.06, 1.82, 'metal', NEGRO);
  bloque(17.45, 18.5, 0, 2.45, 1.6, 1.9, 'ladrillo', LAD);
  bloque(18.5, 20.4, 0, 2.05, 1.6, 1.9, 'ladrillo', LAD);
  vent(18.5, 20.4, 2.05, 2.45, 1.84, VOSC, [18.95, 19.45, 19.95]);
  bloque(20.4, 25.6, 0, 2.45, 1.6, 1.9, 'ladrillo', LAD);

  // ---------- Projecting bay with the large windows ----------
  prisma([P(17.5, 1.25), P(20.95, 1.25), P(20.95, 2), P(17.3, 2)], 2.72, TECHO, 'ladrillo', LAD);
  piel(17.45, 20.95, 0.95, [[17.8, 20.25, 0, 1]], 0, 5, 2.7, PRET);
  // projecting lintels
  for (let k = 0; k < 6; k++) {
    const y = S0 + PISO * k + HV;
    bloque(17.4, 20.6, y, y + 0.12, 0.89, 0.97, 'ladrillo', LADO);
  }
  // rental sign in the first-floor window
  placa(18.52, 19.5, 4.4, 5.1, 1.15, 'liso', 0x2a2620);
  placa(18.55, 19.47, 4.43, 5.07, 1.14, 'liso', 0xe6d98a);
  for (let i = 0; i < 8; i++) placa(18.6 + i * 0.105, 18.67 + i * 0.105, 4.8, 5.0, 1.13, 'liso', 0xb5302c);
  for (let i = 0; i < 10; i++) {
    if (i !== 3 && i !== 7) placa(18.6 + i * 0.084, 18.655 + i * 0.084, 4.49, 4.74, 1.13, 'liso', 0x24252c);
  }

  // ---------- Large brick pier / chimney with its corbel ----------
  bloque(20.95, 22.2, 5.77, 21.6, 0.5, 2.0, 'ladrillo', LAD2);
  bloque(20.55, 20.95, 7.1, 21.6, 0.72, 2.0, 'ladrillo', LAD);
  bloque(20.5, 22.25, 21.6, 21.75, 0.45, 2.05, 'concreto', 0x8a7a70);
  for (let i = 0; i < 9; i++) {
    bloque(20.95, 22.2, 3.9 + i * 0.208, 3.9 + (i + 1) * 0.208, 1.5 - i * 0.11, 1.7, 'ladrillo', i % 2 ? LADO : LAD);
  }
  bloque(20.5, 20.95, 2.7, 5.4, 0.8, 1.7, 'ladrillo', LAD2);
  bloque(20.95, 21.45, 2.7, 5.0, 1.0, 1.7, 'ladrillo', LAD2);
  // left wing chimney
  bloque(10.7, 12.2, TECHO - 0.1, 21.6, 1.02, 2.2, 'ladrillo', LAD2);
  bloque(10.65, 12.25, 21.6, 21.75, 1.0, 2.25, 'concreto', 0x8a7a70);

  // ---------- Top-floor glazed bay near the right corner ----------
  const top = d => [P(22.25 + d, 1.65), P(22.8 + d, 0.8 + d), P(24.7 - d, 0.8 + d), P(25.4 - d, 1.65)];
  prisma(top(0.25), 16.15, 16.45, 'ladrillo', LADO);
  prisma(top(0), 16.45, 17.2, 'ladrillo', LAD);
  prisma(top(0.06), 17.2, 19.05, 'vidrio', 0x9fb0ba);
  prisma(top(0), 19.05, 19.3, 'ladrillo', LAD, ROOF);
  const tm = top(0.03);
  for (let i = 0; i < 4; i++) {
    caja(tm[i][0] - 0.035, tm[i][0] + 0.035, 17.2, 19.05, tm[i][1] - 0.035, tm[i][1] + 0.035, 'metal', MARCO);
  }

  // ---------- Right section, turned to face the street ----------
  const ZR = 4.86;
  caja(22.5, 27.4, 0, 6.55, ZR, 5.2, 'ladrillo', LAD);
  caja(22.5, 24.0, 6.55, PRET, ZR, 5.2, 'ladrillo', LAD);
  caja(26.2, 27.4, 6.55, PRET, ZR, 5.2, 'ladrillo', LAD);
  for (let k = 1; k < 6; k++) {
    const y0 = S0 + PISO * k, y1 = y0 + HV;
    caja(24.0, 26.2, y1, k === 5 ? PRET : y1 + PISO - HV, ZR, 5.2, 'ladrillo', LAD);
    ventana('frente', 24.0, 26.2, y0 + 0.1, y1, 5.13, {vidrio: k % 2 ? 0xa9b2b4 : VID, marco: MARCO});
    caja(25.82, 25.88, y0 + 0.1, y1, 5.06, 5.14, 'metal', MARCO);
    inclinado(24.0, 26.2, y0 + 0.01, ZR - 0.01, y0 + 0.13, 5.12, 'ladrillo', SILL);
  }
  // conservatory on its brick base
  caja(23.0, 27.0, 0, 3.7, 3.4, 4.9, 'ladrillo', LADO);
  caja(22.95, 27.05, 3.7, 3.82, 3.35, 4.9, 'ladrillo', LAD2);
  caja(23.08, 26.92, 3.82, 5.5, 3.48, 4.9, 'vidrio', VOSC);
  ventana('frente', 23.05, 26.95, 3.82, 5.5, 3.47, {vidrio: 0x59666a, marco: MARCO, nx: 5});
  ventana('izq', 3.47, 4.85, 3.82, 5.5, 23.07, {vidrio: 0x59666a, marco: MARCO, nx: 2});
  ventana('der', 3.47, 4.85, 3.82, 5.5, 26.93, {vidrio: 0x59666a, marco: MARCO, nx: 2});
  caja(22.92, 27.08, 5.5, 5.62, 3.32, 4.9, 'metal', NEGRO);
  inclinado(22.92, 27.08, 5.62, 3.32, 6.0, 4.86, 'metal', 0x35332f);
  [22.92, 27.08].forEach(x =>
    cuad([x, 5.62, 3.32], [x, 5.62, 4.86], [x, 6.0, 4.86], [x, 5.8, 4.05], 'metal', NEGRO));
  ventana('frente', 24.5, 26.2, 2.0, 2.5, 3.4, {vidrio: VOSC, marco: MARCO, nx: 3});
  // black downpipe at the bend
  bloque(25.45, 25.55, 0, 5.9, 1.48, 1.6, 'metal', NEGRO);

  // ---------- Side and rear facades ----------
  for (let k = 0; k < 6; k++) {
    const y0 = S0 + PISO * k, y1 = y0 + HV;
    ventana('izq', 19.6, 21.4, y0, y1, 0.1, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 24.4, 26.2, y0, y1, 0.1, {vidrio: VID, marco: MARCO, nx: 2});
  }
  caja(0.02, 0.6, 0, 21.6, 22.2, 23.6, 'ladrillo', LAD2);
  caja(0.6, 1.1, TECHO, 21.6, 22.2, 23.6, 'ladrillo', LAD2);
  rejilla(0.8, 26.7, 3.3, 19.5, 7, 6, (a0, a1, y0, y1, i, j) => {
    const chica = i === 2 || i === 4;
    ventana('fondo', a0 + (chica ? 1.2 : 0.7), a1 - (chica ? 1.2 : 0.7), y0 + (chica ? 1.2 : 0.55), y0 + 2.2, 27.1,
      {vidrio: (i + j) % 3 ? VID : 0x74858f, marco: MARCO, saliente: 0.05, nx: chica ? 1 : 2});
  });
  ventana('fondo', 12.8, 14.6, 0.05, 2.35, 27.1, {vidrio: VOSC, marco: MARCO, saliente: 0.05, nx: 2});
  [[2, 5], [7, 10], [17, 20], [22, 25]].forEach(w =>
    ventana('fondo', w[0], w[1], 0.9, 2.35, 27.1, {vidrio: VOSC, marco: MARCO, saliente: 0.05, nx: 3}));

  // ---------- Roof: parapets, stair core, penthouse, pergola ----------
  caja(0.1, 0.35, TECHO, PRET, 18.7, 27.1, 'ladrillo', LAD);
  caja(27.15, 27.4, TECHO, PRET, 5.16, 27.1, 'ladrillo', LAD);
  caja(0.35, 27.15, TECHO, PRET, 26.85, 27.1, 'ladrillo', LAD);
  baranda('frente', 22.8, 27.3, PRET, 5.0, {alto: 0.7, color: 0x4a4744, cada: 0.3});
  baranda('der', 5.1, 12, PRET, 27.3, {alto: 0.7, color: 0x4a4744, cada: 0.4});
  caja(12.5, 17.5, TECHO, 21.6, 18.5, 23.5, 'ladrillo', LAD);
  techo(12.45, 17.55, 18.45, 23.55, 21.62, 'concreto', ROOF);
  ventana('frente', 13.2, 14.8, 20.0, 21.2, 18.5, {vidrio: VID, marco: MARCO, nx: 2});
  caja(20, 22, TECHO, 20.6, 20, 22, 'concreto', 0x9a938a);
  // glazed terrace pergola behind the right corner
  const py = 21.3;
  [[22.6, 2.4], [25.4, 2.4], [22.6, 5.0], [25.4, 5.0]].forEach(p =>
    bloque(p[0], p[0] + 0.1, TECHO, py, p[1], p[1] + 0.1, 'metal', 0x6b706e));
  bloque(22.4, 25.7, py + 0.08, py + 0.12, 2.2, 5.3, 'vidrio', 0xa9bcc0);
  for (let i = 0; i < 6; i++) {
    bloque(22.4 + i * 0.64, 22.48 + i * 0.64, py, py + 0.08, 2.2, 5.3, 'metal', 0x6b706e);
  }
  bloque(22.4, 25.7, py - 0.08, py, 2.4, 2.5, 'metal', 0x6b706e);
  bloque(22.4, 25.7, py - 0.08, py, 5.0, 5.1, 'metal', 0x6b706e);
}
