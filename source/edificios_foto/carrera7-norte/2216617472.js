export const medidas = { ancho: 47.1, fondo: 18.4, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5b40, LAD2 = 0x8a4f38, AZUL = 0x22327f, NEGRO = 0x262627;
  const MARCO = 0x2c2c2d, OSC = 0x343c3c, GRIS = 0x7f8a88, CLARO = 0xb9c4c0, PUERTA = 0xa9c0bb;
  const P = 0.4;            // recessed glazing plane, pilasters reach z = 0
  const X0 = 7.4, B = 3.5;  // start and width of the 11 shop bays
  const XI = 0.9, XD = 46.4; // side walls, under the eaves

  // ---------- main volumes ----------
  caja(XI, XD, 0, 5.75, P, 18, 'ladrillo', LAD);
  caja(XI, X0, 0, 5.75, 0, P, 'ladrillo', LAD);
  caja(0, 47.1, 5.75, 6.2, -0.85, 18.4, 'liso', AZUL);
  techo(0.15, 46.95, 0.3, 18.25, 6.22, 'concreto', 0x77766f);

  // blue fascia, in slightly stepped stretches
  const tr = [[0, 7.4, 6.24, -1.0], [7.4, 21.4, 6.3, -1.12], [21.4, 35.4, 6.24, -1.0], [35.4, 47.1, 6.34, -1.15]];
  for (const [a, b, h, z] of tr) caja(a, b, 5.7, h, z, 0.3, 'liso', AZUL);

  // ---------- left end wall with the big 7 ----------
  ventana('frente', 1.5, 4.0, 0.1, 2.55, 0, {vidrio: OSC, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 4.5, 5.8, 0.05, 2.55, 0, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
  caja(3.1, 4.7, 4.85, 5.25, -0.08, 0, 'liso', 0x2449a0);
  cuad([4.25, 4.9, -0.04], [4.7, 4.9, -0.04], [3.95, 2.95, -0.04], [3.45, 2.95, -0.04], 'liso', 0x2449a0);

  // ---------- pilasters ----------
  for (let i = 0; i <= 11; i++) {
    const x = X0 + i * B, w = i % 2 ? 0.45 : 0.27;
    caja(x - w, x + w, 0, 5.75, 0, P + 0.05, 'ladrillo', i % 2 ? LAD : LAD2);
    if (i % 2) {
      aviso('frente', x - 0.36, x + 0.36, 2.35, 2.85, -0.02, '7', {fondo: 0x2a55b0, tinta: 0xffffff});
      aviso('frente', x - 0.36, x + 0.36, 2.0, 2.35, -0.02, '5-129', {fondo: 0x2a55b0, tinta: 0xdfe8ff});
    }
  }

  // ---------- shop bays ----------
  const alto1 = [OSC, 0x2d3333, 0x59615f, OSC, 0x4a5250, 0x737e7a, 0x68716d, 0x87938f, 0x5b5a48, CLARO, 0x465050];
  for (let i = 0; i < 11; i++) {
    const a = X0 + i * B + (i % 2 ? 0.45 : 0.27);
    const b = X0 + (i + 1) * B - (i % 2 ? 0.27 : 0.45);
    const m = (a + b) / 2, L = b - a;
    // dark spandrel between floors
    caja(a, b, 2.85, 3.3, P - 0.12, P, 'liso', NEGRO);
    // upper floor
    if (i === 9) {
      ventana('frente', a, b, 3.95, 5.7, P, {vidrio: CLARO, marco: MARCO, nx: 2, ny: 1});
      ventana('frente', a, b, 3.3, 3.95, P, {vidrio: 0x93a19e, marco: MARCO, nx: 2, ny: 1});
    } else if (i === 6) {
      ventana('frente', a, m, 3.3, 5.7, P, {vidrio: 0x7d8783, marco: MARCO, nx: 1, ny: 2});
      ventana('frente', m, b, 3.3, 5.7, P, {vidrio: 0x4b5350, marco: MARCO, nx: 1, ny: 2});
    } else {
      ventana('frente', a, b, 3.3, 5.7, P, {vidrio: alto1[i], marco: MARCO, nx: 2, ny: 1});
    }
    // ground floor
    const v = (f0, f1, y0, y1, vidrio, nx, ny, marco) =>
      ventana('frente', a + L * f0, a + L * f1, y0, y1, P, {vidrio, marco: marco || MARCO, nx, ny});
    const hoja = (f0, f1, y0, y1, c) => caja(a + L * f0, a + L * f1, y0, y1, P - 0.05, P, 'metal', c);
    if (i === 0) {
      v(0, 1, 2.1, 2.85, OSC, 2, 1);
      v(0, 0.55, 0, 2.1, GRIS, 1, 1);
      v(0.55, 1, 0, 2.1, 0x59625f, 1, 1);
    } else if (i === 1) {
      v(0, 1, 2.1, 2.85, OSC, 3, 1);
      v(0, 0.35, 0, 2.1, 0x20262a, 1, 1);
      v(0.35, 0.7, 0, 2.1, CLARO, 1, 1);
      v(0.7, 1, 0, 2.1, 0x252b2d, 1, 1);
    } else if (i === 2) {
      v(0, 1, 2.1, 2.85, OSC, 2, 1);
      v(0, 0.55, 0, 2.1, CLARO, 1, 1);
      v(0.55, 1, 0, 2.1, GRIS, 1, 1);
    } else if (i === 3) {
      v(0, 1, 2.2, 2.85, OSC, 3, 1);
      v(0, 0.45, 0, 2.2, 0x1f2324, 1, 1);
      v(0.45, 1, 0, 2.2, OSC, 2, 1);
      aviso('frente', a + L * 0.56, a + L * 0.96, 1.7, 2.3, P - 0.08, 'VENDO', {fondo: 0xe6e2da, tinta: 0xb03a30});
    } else if (i === 4) {
      v(0, 0.55, 0, 2.85, 0x3b4242, 2, 1);
      hoja(0.55, 1, 0, 2.85, 0x2b2928);
      baranda('frente', a + L * 0.57, b - 0.04, 0.05, P - 0.08, {alto: 2.6, color: 0x4a4644, cada: 0.2});
    } else if (i === 5) {
      v(0, 1, 2.2, 2.85, OSC, 4, 1);
      hoja(0, 0.33, 0, 2.2, 0x4a5253);
      hoja(0.35, 1, 0, 2.2, 0x596163);
    } else if (i === 6) {
      v(0, 0.55, 2.1, 2.85, 0x66706e, 1, 1);
      v(0, 0.55, 0.65, 2.1, 0x7b8584, 1, 1);
      v(0, 0.55, 0, 0.65, 0x3c4343, 2, 1);
      v(0.55, 1, 0, 2.3, PUERTA, 1, 1);
      v(0.55, 1, 2.3, 2.85, OSC, 2, 1);
    } else if (i === 7) {
      v(0, 1, 2.2, 2.85, 0x59635f, 3, 1);
      hoja(0, 0.36, 0, 2.2, 0xaebbb5);
      v(0.36, 0.76, 0, 2.2, 0x1d2020, 1, 1);
      v(0.76, 1, 0, 2.2, CLARO, 1, 1);
      caja(a, b, 0, 0.18, 0.02, P, 'ladrillo', LAD2);
      baranda('frente', a, b, 0.18, 0.12, {alto: 0.42, color: 0xd6d8d5, cada: 0.2});
    } else if (i === 8) {
      v(0, 1, 2.25, 2.85, 0x59625f, 3, 1, 0x777c7b);
      v(0, 0.62, 0, 2.25, 0x4d5756, 3, 2, 0x8b908f);
      v(0.62, 1, 0, 2.25, 0x626d6a, 1, 1, 0x8b908f);
    } else if (i === 9) {
      hoja(0, 1, 0, 2.85, 0x272426);
      baranda('frente', a + 0.04, b - 0.04, 0.05, P - 0.1, {alto: 2.65, color: 0x3b3638, cada: 0.25});
      caja(m - 0.04, m + 0.04, 0, 2.85, P - 0.12, P, 'metal', 0x444043);
    } else {
      v(0, 1, 2.2, 2.85, 0x47514f, 3, 1);
      v(0, 0.5, 0, 2.2, 0x89948f, 2, 1);
      v(0.5, 1, 0, 2.2, 0xa5afa9, 2, 1);
      aviso('frente', a + L * 0.36, a + L * 0.62, 1.55, 2.15, P - 0.08, 'ARRIENDO', {fondo: 0xd7e4ea, tinta: 0x3a7ba8});
    }
  }
  // tenant banner over the upper window of bay 4
  caja(21.7, 24.4, 3.55, 5.0, P - 0.14, P, 'liso', 0xb7aabd);
  aviso('frente', 21.7, 24.4, 4.5, 5.0, P - 0.16, 'UNIFORMES Y DOTACIONES', {fondo: 0xcfc6d2, tinta: 0x33283c});
  aviso('frente', 21.7, 24.4, 3.55, 4.5, P - 0.16, 'Modas', {fondo: 0xa795b5, tinta: 0x3a2350});

  // ---------- left side: same rhythm of shops ----------
  const Z0 = 1.3, BZ = 4.1;
  for (let i = 0; i <= 4; i++) {
    const z = Z0 + i * BZ, w = i % 2 ? 0.45 : 0.28;
    caja(XI - 0.35, XI, 0, 5.75, z - w, Math.min(z + w, 18), 'ladrillo', LAD2);
    if (i % 2) aviso('izq', z - 0.36, z + 0.36, 2.0, 2.8, XI - 0.37, '7', {fondo: 0x2a55b0, tinta: 0xffffff});
    if (i === 4) continue;
    const a = z + w, b = z + BZ - (i % 2 ? 0.28 : 0.45);
    caja(XI - 0.12, XI, 2.85, 3.3, a, b, 'liso', NEGRO);
    ventana('izq', a, b, 3.3, 5.7, XI, {vidrio: i % 2 ? GRIS : OSC, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', a, b, 2.2, 2.85, XI, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});
    ventana('izq', a, b, 0, 2.2, XI, {vidrio: i % 2 ? 0x3a4242 : 0x68736f, marco: MARCO, nx: 3, ny: 1});
  }

  // ---------- right side: mostly brick ----------
  ventana('der', 1.4, 3.0, 0, 2.5, XD, {vidrio: 0x24292a, marco: MARCO, nx: 2, ny: 1});
  for (let i = 0; i < 3; i++) {
    const z = 5 + i * 4.2;
    ventana('der', z, z + 2.2, 3.6, 5.2, XD, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
  }

  // ---------- back ----------
  for (let i = 0; i <= 11; i++) {
    const x = X0 + i * B;
    caja(x - 0.25, x + 0.25, 0, 5.75, 18, 18.25, 'ladrillo', LAD2);
    if (i === 11) continue;
    ventana('fondo', x + 0.45, x + B - 0.45, 3.5, 5.3, 18, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
    if (i % 2) ventana('fondo', x + 0.45, x + B - 0.45, 1.2, 2.7, 18, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});
    else caja(x + 0.8, x + B - 0.8, 0, 2.5, 18, 18.06, 'metal', 0x565b5d);
  }
  ventana('fondo', 2.2, 5.8, 3.5, 5.3, 18, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});

  // ---------- stepped brick volume with the supermarket sign ----------
  caja(18.3, 33.3, 6.1, 7.95, 8, 17.6, 'ladrillo', LAD);
  caja(21.5, 29.4, 7.9, 8.55, 8, 17.6, 'ladrillo', LAD);
  techo(18.5, 33.1, 8.2, 17.4, 7.97, 'concreto', 0x777770);
  caja(21.5, 29.4, 8.55, 8.6, 8, 17.6, 'concreto', 0x7a6a5e);
  aviso('frente', 23.4, 27.1, 7.75, 8.3, 7.97, 'Supermercado', {fondo: LAD, tinta: 0x3a2a26});
  aviso('frente', 24.75, 25.75, 6.85, 7.7, 7.97, '5', {fondo: LAD, tinta: 0x2f2624});

  // ---------- low metal sheet roofs with ridge vents ----------
  for (const [a, b] of [[1.6, 17.6], [34, 45.8]]) {
    const y0 = 6.22, y1 = 7.1, z0 = 4.5, z1 = 17.6, c0 = 10.7, c1 = 11.4;
    inclinado(a, b, y0, z0, y1, c0, 'metal', 0x9a9f9f);
    inclinado(a, b, y0, z1, y1, c1, 'metal', 0x9a9f9f);
    techo(a, b, c0, c1, y1, 'metal', 0x8c9191);
    for (const x of [a, b]) cuad([x, y0, z0], [x, y0, z1], [x, y1, c1], [x, y1, c0], 'ladrillo', LAD2);
    caja(a + 0.6, b - 0.6, 7.05, 7.3, 10.8, 11.3, 'metal', 0x7f8585);
    for (let x = a + 2; x < b - 1; x += 3)
      cuad([x, 6.29, z0 + 0.3], [x + 0.9, 6.29, z0 + 0.3], [x + 0.9, 7.08, c0 - 0.3], [x, 7.08, c0 - 0.3], 'liso', 0xc3cbc8);
  }

  // water tank and TV antennas
  caja(15.2, 16.4, 6.2, 7.3, 2.2, 3.4, 'liso', 0xb5b5ae);
  caja(15.5, 16.1, 7.3, 7.5, 2.5, 3.1, 'liso', 0xa5a59e);
  for (const x of [32.6, 44.2]) {
    caja(x - 0.03, x + 0.03, 6.2, 8.3, 3, 3.06, 'metal', 0x6d7070);
    caja(x - 0.5, x + 0.5, 8.18, 8.22, 3, 3.06, 'metal', 0x6d7070);
    caja(x - 0.3, x + 0.3, 7.96, 8.0, 3, 3.06, 'metal', 0x6d7070);
  }
}
