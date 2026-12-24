export const medidas = { ancho: 10, fondo: 27, alto: 9.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24262a, GRIS = 0x8f959a, BLANCO = 0xd5d9da, MADERA = 0x7a4128;
  const VID = 0x35444d, CREMA = 0xd8d0c0, MURO = 0x77777a;

  // ---------- MAIN VOLUMES ----------
  caja(0, 10, 0, 3.3, 0.6, 26.8, 'concreto', MURO);
  caja(0, 10, 3.1, 3.5, 0, 5.5, 'liso', 0x3a3532);
  caja(0, 7.2, 3.5, 6.0, 0, 5.5, 'liso', 0x2c3a20);
  caja(7.2, 10, 3.5, 5.2, 0, 5.5, 'liso', MADERA);
  caja(0.4, 9.8, 3.3, 6.4, 5.5, 20, 'liso', 0xa9aeb0);
  caja(0.2, 9.8, 3.3, 5.7, 20, 26.8, 'concreto', 0x9a9894);
  // side piers framing the recessed ground floor
  caja(0, 0.25, 0, 3.1, 0, 0.6, 'liso', NEGRO);
  caja(7.1, 7.35, 0, 3.1, 0, 0.6, 'liso', NEGRO);
  caja(9.75, 10, 0, 3.1, 0, 0.6, 'liso', NEGRO);

  // ---------- JUAN VALDEZ GROUND FLOOR: mural and glass ----------
  pano('frente', 0.25, 7.1, 0, 3.1, 0.58, 'liso', 0xc4472c);
  ventana('frente', 0.4, 2.3, 0.35, 2.75, 0.56, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  ventana('frente', 5.15, 6.45, 0.05, 2.5, 0.56, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  const mural = (pts, c, z) => cuad(
    [pts[0], pts[1], z], [pts[2], pts[3], z], [pts[4], pts[5], z], [pts[6], pts[7], z], 'liso', c);
  mural([2.45, 0, 3.2, 0, 3.4, 3.0, 2.45, 3.0], 0x4b9db5, 0.565);
  mural([3.0, 0, 5.05, 0, 5.05, 1.5, 3.3, 2.1], 0xe58a2f, 0.555);
  mural([3.3, 2.1, 5.05, 1.5, 5.05, 2.4, 3.9, 2.95], 0xd9622d, 0.55);
  mural([3.4, 0, 4.7, 0, 4.25, 1.35, 3.95, 1.45], 0x8d3b4a, 0.545);
  mural([3.8, 1.0, 4.4, 0.9, 4.2, 1.4, 4.0, 1.5], 0xe9d9c0, 0.54);
  mural([2.5, 2.2, 3.1, 2.0, 3.3, 2.5, 2.7, 2.85], 0xb52a2a, 0.55);
  mural([2.9, 2.6, 3.4, 2.45, 3.7, 2.7, 3.2, 2.95], 0x4f8b45, 0.54);
  mural([6.55, 0, 7.05, 0, 7.05, 1.4, 6.55, 1.7], 0x3b86a6, 0.555);
  mural([6.55, 1.7, 7.05, 1.4, 7.05, 2.5, 6.55, 2.7], 0xe2a43a, 0.555);

  // ---------- FRITES ARTOIS GROUND FLOOR ----------
  pano('frente', 7.35, 9.75, 0, 3.1, 0.58, 'liso', 0x4a2b1e);
  ventana('frente', 7.5, 8.5, 0.05, 2.5, 0.56, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 8.6, 9.65, 0.7, 2.5, 0.56, {vidrio: VID, marco: NEGRO, nx: 2, ny: 2});

  // ---------- CANOPIES ----------
  inclinado(0, 7.2, 3.15, -1.4, 3.5, 0, 'vidrio', 0x7c6a66);
  caja(0, 7.2, 2.88, 3.15, -1.45, -1.35, 'liso', CREMA);
  caja(0, 7.2, 3.13, 3.19, -1.47, -1.33, 'metal', NEGRO);
  techo(0, 7.2, -1.35, 0, 3.1, 'liso', 0xb8aea0);
  for (let i = 0; i <= 6; i++) {
    const x = 0.02 + i * 1.19;
    cuad([x, 3.17, -1.4], [x + 0.05, 3.17, -1.4], [x + 0.05, 3.53, 0], [x, 3.53, 0], 'metal', NEGRO);
    caja(x, x + 0.05, 3.02, 3.1, -1.35, 0, 'metal', NEGRO);
  }
  for (const x of [0.05, 3.55, 7.08])
    caja(x, x + 0.08, 0, 2.95, -1.44, -1.36, 'metal', NEGRO);
  // grey fabric awning on the right-hand premises
  cuad([7.35, 2.6, -1.4], [9.95, 2.6, -1.4], [9.95, 3.3, 0], [7.35, 3.3, 0], 'liso', 0x8c8e8f);
  caja(7.35, 9.95, 2.42, 2.62, -1.43, -1.37, 'liso', 0x77797b);
  for (const x of [7.38, 9.87])
    caja(x, x + 0.06, 0, 2.5, -1.42, -1.36, 'metal', NEGRO);

  // ---------- GREEN WALL ----------
  const verdes = [0x3f6424, 0x557c2c, 0x6c9236, 0x2f4d1d, 0x4b7029, 0x7da045, 0x38571f];
  const NX = 34, NY = 12, dx = 7.1 / NX, dy = 2.5 / NY;
  for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) {
    const h = (i * 37 + j * 61 + i * j * 13 + ((i * i) % 11) * 5) % 97;
    const x0 = i * dx, y0 = 3.55 + j * dy;
    if (x0 > 2.3 && x0 + dx < 5.6 && y0 > 4.35 && y0 + dy < 5.4) continue;
    caja(x0, x0 + dx, y0, y0 + dy, -0.05 - (h % 5) * 0.03, 0.01, 'liso', verdes[h % 7]);
  }
  caja(2.35, 5.55, 4.4, 5.35, -0.2, 0.01, 'liso', 0x1d2719);
  aviso('frente', 2.4, 5.5, 4.45, 5.3, -0.22, 'Juan Valdez', {fondo: 0x1d2719, tinta: 0xf4f4f0});
  caja(7.1, 7.22, 3.5, 6.1, -0.2, 0.05, 'metal', NEGRO);

  // ---------- WOOD PANEL ----------
  const maderas = [0x7a4128, 0x86492d, 0x6c3822, 0x8f5133];
  for (let i = 0; i < 18; i++) {
    const x = 7.22 + i * 0.1544;
    caja(x, x + 0.14, 3.5, 5.2, -0.05, 0.01, 'liso', maderas[(i * 7 + (i % 3)) % 4]);
  }
  caja(7.85, 9.35, 3.8, 4.95, -0.09, 0, 'liso', 0x4e2a1b);
  aviso('frente', 7.9, 9.3, 4.45, 4.9, -0.1, 'FRITES', {fondo: 0x5c311f, tinta: 0xe6ddcc});
  aviso('frente', 7.9, 9.3, 3.85, 4.3, -0.1, 'ARTOIS', {fondo: 0x5c311f, tinta: 0xe6ddcc});
  caja(8.2, 9.0, 4.35, 4.39, -0.12, -0.08, 'liso', 0xe6ddcc);
  for (const x of [7.5, 9.6]) {
    caja(x, x + 0.05, 3.6, 3.66, -0.25, 0, 'metal', NEGRO);
    caja(x - 0.05, x + 0.1, 3.64, 3.82, -0.28, -0.12, 'liso', 0xf3ead2);
  }

  // ---------- UPPER TERRACE, clear plastic curtains ----------
  caja(7.3, 9.9, 5.2, 7.15, 0.15, 5.5, 'liso', 0x4b5158);
  ventana('frente', 7.35, 9.85, 5.3, 7.05, 0.14, {vidrio: 0x77838b, marco: NEGRO, nx: 3, ny: 1});
  pano('der', 0.4, 5.3, 5.3, 7.05, 9.92, 'vidrio', 0x77838b);
  pano('izq', 0.4, 5.3, 6.05, 7.05, 7.28, 'vidrio', 0x77838b);
  caja(7.2, 10, 7.15, 7.32, -0.1, 5.5, 'metal', NEGRO);
  for (const x of [7.2, 9.9]) for (const z of [0, 2.6, 5.2])
    caja(x, x + 0.1, 5.2, 7.15, z, z + 0.1, 'metal', NEGRO);
  baranda('frente', 7.25, 9.95, 5.2, 0.05, {alto: 0.95, color: NEGRO, cada: 0.2});

  // sloping corrugated awning behind the green wall
  const XA = 3.7, XB = 7.2, YA = 6.12, YB = 7.2;
  for (let k = 0; k < 16; k++) {
    const a = XA + (XB - XA) * k / 16, b = XA + (XB - XA) * (k + 1) / 16;
    const ya = YA + (YB - YA) * k / 16, yb = YA + (YB - YA) * (k + 1) / 16;
    const c = k % 2 ? 0xe1e3e2 : 0x9ea4a7;
    cuad([a, ya, 0.3], [b, yb, 0.3], [b, yb, 5.5], [a, ya, 5.5], 'metal', c);
    cuad([a, ya - 0.13, 0.3], [b, yb - 0.13, 0.3], [b, yb, 0.3], [a, ya, 0.3], 'liso', c);
  }
  cuad([XA, 5.98, 0.4], [XB, 5.98, 0.4], [XB, 7.1, 0.4], [XA, 6.05, 0.4], 'vidrio', 0x68737b);
  cuad([XA, 5.98, 0.36], [XA + 0.1, 5.98, 0.36], [XB, 7.0, 0.36], [XB, 7.1, 0.36], 'metal', NEGRO);

  // dark mesh enclosure at the back left of the terrace
  caja(0.3, 4.4, 6.0, 7.0, 3.2, 5.5, 'liso', 0x44494e);
  baranda('frente', 0.3, 4.4, 7.0, 3.25, {alto: 0.65, color: 0x3a3e42, cada: 0.14});
  baranda('izq', 3.25, 5.45, 7.0, 0.35, {alto: 0.65, color: 0x3a3e42, cada: 0.2});
  for (let i = 0; i <= 4; i++)
    caja(0.3 + i, 0.36 + i, 6.0, 7.65, 3.15, 3.22, 'metal', NEGRO);

  // ---------- GABLED GLASS-FRONTED HOUSE ----------
  const L = 0.4, R = 9.8, RX = 5.6, E = 6.4, T = 9.75;
  const xi = t => L + (RX - L) * t, xd = t => R - (R - RX) * t, yy = t => E + (T - E) * t;
  for (const [zg, s] of [[5.5, -1], [20, 1]]) {
    for (let k = 0; k < 6; k++) {
      const a = k / 6, b = Math.min((k + 1) / 6, 0.99);
      cuad([xi(a), yy(a), zg], [xd(a), yy(a), zg], [xd(b), yy(b), zg], [xi(b), yy(b), zg],
        'vidrio', k % 2 ? 0x71838d : 0x7d9099);
      const y = yy(a), z = zg + s * 0.03;
      cuad([xi(a), y, z], [xd(a), y, z], [xd(a), y + 0.07, z], [xi(a), y + 0.07, z], 'metal', BLANCO);
    }
    for (let i = 1; i < 9; i++) {
      const x = L + (R - L) * i / 9;
      const top = x < RX ? E + (T - E) * (x - L) / (RX - L) : E + (T - E) * (R - x) / (R - RX);
      caja(x - 0.03, x + 0.03, E, top - 0.02, zg - 0.05, zg + 0.05, 'metal', BLANCO);
    }
    const zz = zg + s * 0.3;
    cuad([0.2, 6.1, zz], [0.2, 6.35, zz], [RX, T + 0.05, zz], [RX, T - 0.22, zz], 'metal', BLANCO);
    cuad([10, 6.1, zz], [10, 6.35, zz], [RX, T + 0.05, zz], [RX, T - 0.22, zz], 'metal', BLANCO);
  }
  // roof slopes: metal bands alternating with skylights
  const Z0 = 5.2, Z1 = 20.3, NB = 14;
  const pi = t => [0.2 + (RX - 0.2) * t, 6.3 + (T - 6.3) * t];
  const pd = t => [10 - (10 - RX) * t, 6.3 + (T - 6.3) * t];
  for (const f of [pi, pd]) {
    for (let k = 0; k < NB; k++) {
      const a = Z0 + (Z1 - Z0) * k / NB, b = Z0 + (Z1 - Z0) * (k + 1) / NB;
      const cortes = [0, 0.3, 0.8, 1];
      for (let m = 0; m < 3; m++) {
        const p = f(cortes[m]), q = f(cortes[m + 1]);
        const luz = m === 1 && k % 3 !== 2;
        cuad([p[0], p[1], a], [p[0], p[1], b], [q[0], q[1], b], [q[0], q[1], a],
          luz ? 'vidrio' : 'metal', luz ? 0x6d808b : GRIS);
      }
      const p = f(0), q = f(1);
      cuad([p[0], p[1] + 0.04, a], [p[0], p[1] + 0.04, a + 0.08],
        [q[0], q[1] + 0.04, a + 0.08], [q[0], q[1] + 0.04, a], 'metal', BLANCO);
    }
  }
  caja(RX - 0.12, RX + 0.12, T - 0.1, 9.9, Z0, Z1, 'metal', BLANCO);
  caja(0.2, 0.42, 6.15, 6.32, Z0, Z1, 'metal', GRIS);
  caja(9.78, 10, 6.15, 6.32, Z0, Z1, 'metal', GRIS);

  // right side: tall narrow windows between pale vertical fins
  for (let i = 0; i < 12; i++) {
    const z = 5.75 + i * 1.18;
    ventana('der', z + 0.14, z + 1.04, 3.6, 6.0, 9.8, {vidrio: VID, marco: GRIS, nx: 1, ny: 3});
    caja(9.8, 9.98, 3.3, 6.2, z - 0.07, z + 0.07, 'liso', BLANCO);
  }
  caja(9.8, 9.98, 3.3, 6.2, 19.85, 20, 'liso', BLANCO);
  // left side: quieter rhythm
  for (let i = 0; i < 6; i++) {
    const z = 6.2 + i * 2.3;
    ventana('izq', z, z + 1.4, 4.1, 5.8, 0.4, {vidrio: VID, marco: GRIS, nx: 2, ny: 1});
  }

  // ---------- BACK WING ----------
  techo(0.2, 9.8, 20, 26.8, 5.72, 'concreto', 0x7e7d7a);
  caja(0.2, 9.8, 5.7, 6.05, 26.62, 26.8, 'concreto', 0x9a9894);
  caja(0.2, 0.38, 5.7, 6.05, 20, 26.62, 'concreto', 0x9a9894);
  caja(9.62, 9.8, 5.7, 6.05, 20, 26.62, 'concreto', 0x9a9894);
  rejilla(0.6, 9.4, 3.8, 5.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 26.8, {vidrio: VID, marco: GRIS, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0.05});
  ventana('fondo', 1.0, 3.2, 0.9, 2.5, 26.8, {vidrio: VID, marco: GRIS, nx: 3, ny: 1});
  ventana('fondo', 6.8, 9.0, 0.9, 2.5, 26.8, {vidrio: VID, marco: GRIS, nx: 3, ny: 1});
  caja(4.4, 5.6, 0, 2.3, 26.78, 26.86, 'metal', 0x4a4e52);
  caja(6.8, 8.2, 5.7, 6.5, 22.5, 23.8, 'metal', GRIS);
  caja(2.2, 3.0, 5.7, 6.7, 23.5, 24.3, 'metal', 0x9da2a5);
}
