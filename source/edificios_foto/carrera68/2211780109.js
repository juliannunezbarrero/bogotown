export const medidas = { ancho: 40.7, fondo: 67.2, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa9abaa, GRIS2 = 0x8f9192, NEGRO = 0x2b2d32, MARCO = 0x1d2023;
  const LADR = 0x7a5548, VID = 0x9aa3a8, OSC = 0x24282c;
  const ZB = 18, ZF = 67;

  // ---------- 1. Curved glass block (right) ----------
  const X0 = 13.35, X1 = 40.1, N = 21, W = (X1 - X0) / N;
  const xs = [], zs = [];
  for (let i = 0; i <= N; i++) {
    xs.push(X0 + W * i);
    zs.push(2.2 * Math.pow(1 - i / N, 2));
  }
  // quad on facet i, offset d toward the street
  const F = (i, y0, y1, d, mat, col) => cuad(
    [xs[i], y0, zs[i] - d], [xs[i + 1], y0, zs[i + 1] - d],
    [xs[i + 1], y1, zs[i + 1] - d], [xs[i], y1, zs[i] - d], mat, col);
  // horizontal quad on facet i, between offsets d0 and d1
  const H = (i, y, d0, d1, mat, col) => cuad(
    [xs[i], y, zs[i] - d0], [xs[i + 1], y, zs[i + 1] - d0],
    [xs[i + 1], y, zs[i + 1] - d1], [xs[i], y, zs[i] - d1], mat, col);

  caja(X0, X1, 0, 14.0, 2.6, ZB, 'concreto', 0x777a7b);
  techo(X0, X1, 2.6, ZB, 14.02, 'concreto', 0x6d6f70);
  const filas = [0.25, 2.2, 3.55, 4.95, 6.15, 8.95, 9.95, 11.35, 14.0];
  const tonos = [0x596166, 0x687176, 0x7f898e, 0x929ca1, 0x9ba4a8, 0xa0a8ab, 0xa3abae, 0xa6adaf];
  for (let i = 0; i < N; i++) {
    caja(xs[i], xs[i + 1], 0, 14.0, zs[i] + 0.04, 2.65, 'liso', OSC);
    F(i, 0, 0.25, 0.03, 'concreto', 0x55585a);
    const rejaSup = i < 8;
    for (let j = 0; j < filas.length - 1; j++) {
      const top = (j === 7 && rejaSup) ? 13.5 : filas[j + 1];
      F(i, filas[j], top, 0, 'vidrio', tonos[j]);
      F(i, filas[j] - 0.02, filas[j] + 0.025, 0.02, 'liso', MARCO);
    }
    if (rejaSup) {
      // dark louvred band under the crown
      F(i, 13.5, 14.0, 0.02, 'metal', 0x24262a);
      for (let k = 0; k < 3; k++) F(i, 13.58 + k * 0.14, 13.62 + k * 0.14, 0.05, 'metal', 0x44474c);
    }
    // light blind strip seen in the top row
    if (i >= 10 && i <= 18) F(i, 11.42, 11.58, 0.012, 'liso', 0xc9cecf);
    // crown
    F(i, 14.0, 14.9, 0.2, 'concreto', GRIS);
    F(i, 14.0, 14.9, -0.3, 'concreto', GRIS2);
    H(i, 14.9, 0.2, -0.3, 'concreto', GRIS);
    H(i, 14.0, 0.2, -0.3, 'liso', 0x55585b);
  }
  for (let i = 0; i <= N; i++) {
    const a = Math.max(xs[i] - 0.02, X0), b = Math.min(xs[i] + 0.02, X1);
    caja(a, b, 0.25, 14.0, zs[i] - 0.035, zs[i] + 0.06, 'liso', MARCO);
    if (i > 0 && i < N) caja(xs[i] - 0.01, xs[i] + 0.01, 14.0, 14.9, zs[i] - 0.21, zs[i] - 0.1, 'liso', 0x6f7274);
  }

  // right concrete frame and blank side wall
  caja(X1, 40.7, 0, 14.9, -0.2, ZB, 'concreto', GRIS2);
  for (let k = 1; k < 7; k++) pano('frente', X1, 40.7, k * 2.1, k * 2.1 + 0.025, -0.205, 'liso', 0x5f6264);

  // left dark edge, louvred side
  caja(13.1, X0, 0, 14.0, 2.12, ZB, 'metal', NEGRO);
  caja(13.05, X0, 14.0, 14.9, 2.0, ZB, 'concreto', GRIS);
  for (let k = 0; k < 44; k++) {
    const y = 0.4 + k * 0.305;
    caja(13.03, 13.12, y, y + 0.13, 2.4, y > 10.3 ? 12 : 4.75, 'metal', 0x3a3d43);
  }
  // rear parapet and windows above the hall
  caja(X0, X1, 14.0, 14.9, ZB - 0.3, ZB, 'concreto', GRIS2);
  rejilla(15, 39, 10.6, 13.2, 8, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.3, margenY: 0.1 });
  // rooftop machinery (below parapet level)
  caja(20, 22.4, 14.0, 14.8, 9, 11, 'metal', 0x9b9d9d);
  caja(24, 26.4, 14.0, 14.8, 9, 11, 'metal', 0x9b9d9d);
  caja(33, 36, 14.0, 14.85, 12, 15, 'concreto', 0x8a8c8c);

  // ---------- 2. Recessed entrance section with portal frame ----------
  const ZP = 2.8, ZG = 4.7;
  caja(3.8, 13.1, 0, 10.0, ZG, ZB, 'concreto', 0x74777a);
  // dark pillar on the left
  caja(3.8, 4.8, 0, 10.9, 2.4, ZG + 0.6, 'metal', 0x35373d);
  for (let k = 1; k < 5; k++) pano('frente', 3.8, 4.8, k * 2.2, k * 2.2 + 0.02, 2.395, 'liso', 0x1c1d21);
  // roof slab and top beam
  caja(4.8, 13.1, 10.0, 10.2, ZP + 0.5, ZB, 'concreto', 0x85888a);
  caja(4.8, 13.1, 10.0, 10.6, ZP, ZP + 0.5, 'concreto', GRIS);
  caja(4.8, 13.1, 9.92, 10.0, ZP + 0.06, ZP + 0.5, 'metal', MARCO);
  // dark middle beam
  caja(4.8, 13.1, 8.4, 9.05, ZP + 0.1, ZP + 0.6, 'metal', 0x35373d);
  // lower light beam
  caja(4.8, 13.1, 7.3, 7.92, ZP, ZP + 0.5, 'concreto', GRIS);
  caja(4.8, 13.1, 7.22, 7.3, ZP + 0.06, ZP + 0.5, 'metal', MARCO);
  // light pillar
  caja(8.4, 9.0, 0, 10.62, ZP - 0.12, ZP + 0.55, 'concreto', 0xb7b9b8);
  for (let k = 1; k < 7; k++) pano('frente', 8.4, 9.0, k * 1.5, k * 1.5 + 0.02, ZP - 0.125, 'liso', 0x777a7b);
  // panel joints on the beams
  for (const x of [6.0, 7.2, 10.3, 11.6]) {
    pano('frente', x, x + 0.02, 10.0, 10.6, ZP - 0.005, 'liso', 0x777a7b);
    pano('frente', x, x + 0.02, 7.3, 7.92, ZP - 0.005, 'liso', 0x777a7b);
  }
  // paired dark struts in the upper opening
  for (const x of [8.05, 9.25, 11.5, 11.85]) caja(x, x + 0.07, 9.05, 9.95, ZP + 0.2, ZP + 0.35, 'metal', MARCO);

  // recessed curtain wall
  const hs = [2.7, 4.1, 5.5, 7.1, 8.5, 9.9];
  const tramo = (a, b, n) => {
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < hs.length - 1; j++) {
      ventana('frente', a + i * w, a + (i + 1) * w, hs[j], hs[j + 1], ZG,
        { vidrio: tonos[Math.min(j + 2, 7)], marco: MARCO, grosor: 0.025, saliente: 0.03 });
    }
  };
  tramo(4.8, 8.7, 3);
  tramo(8.7, 13.1, 3);
  ventana('frente', 4.85, 6.1, 0.1, 2.7, ZG, { vidrio: 0x5c656a, marco: MARCO });
  ventana('frente', 6.1, 8.7, 0.05, 2.7, ZG, { vidrio: 0x4c555a, marco: MARCO, grosor: 0.1, nx: 2 });
  ventana('frente', 8.7, 13.1, 0.1, 2.7, ZG, { vidrio: 0x5c656a, marco: MARCO, nx: 3 });
  for (const x of [7.27, 7.47]) caja(x, x + 0.04, 0.9, 1.7, ZG - 0.12, ZG + 0.02, 'metal', 0xb8bbbb);
  // small rooftop frame and floodlight by the dark pillar
  caja(5.0, 6.3, 10.2, 10.95, 4.2, 5.4, 'metal', 0x8d8f8f);
  caja(3.85, 4.2, 10.88, 11.15, 2.42, 2.75, 'metal', 0x2a2b2e);

  // ---------- 3. Sign and red logo ----------
  caja(3.85, 6.7, 3.95, 4.75, 2.2, 2.42, 'metal', 0x202226);
  aviso('frente', 3.85, 6.7, 3.95, 4.75, 2.19, 'filadelfia Jv', { fondo: 0x202226, tinta: 0xffffff });
  caja(5.1, 6.6, 3.62, 3.96, 2.22, 2.4, 'metal', 0x33363c);
  aviso('frente', 5.1, 6.6, 3.62, 3.95, 2.21, 'iglesia cristiana', { fondo: 0x33363c, tinta: 0xffffff });
  caja(2.5, 3.9, 4.25, 4.45, 2.3, 2.5, 'metal', NEGRO);
  const ROJO = 0xc9434b, z = 2.28;
  // lower shield
  cuad([2.3, 4.55, z], [2.95, 4.65, z], [2.95, 3.4, z], [2.45, 3.85, z], 'liso', ROJO);
  cuad([2.95, 4.65, z], [3.55, 4.6, z], [3.4, 3.9, z], [2.95, 3.4, z], 'liso', 0xb93840);
  // upper leaf and dark cross lines
  cuad([2.7, 4.72, z], [3.1, 4.74, z], [3.1, 5.45, z], [2.75, 5.25, z], 'liso', ROJO);
  cuad([3.1, 4.74, z], [3.55, 4.68, z], [3.45, 5.15, z], [3.1, 5.45, z], 'liso', 0x3a3d42);
  cuad([2.3, 4.55, z - 0.01], [3.55, 4.6, z - 0.01], [3.55, 4.7, z - 0.01], [2.3, 4.65, z - 0.01], 'liso', 0x26282c);
  cuad([2.92, 3.42, z - 0.01], [2.98, 3.42, z - 0.01], [3.13, 5.4, z - 0.01], [3.07, 5.4, z - 0.01], 'liso', 0x26282c);

  // ---------- 4. Brick wing (left) ----------
  const HB = 8.2;
  caja(0, 3.8, 0, HB, ZG, ZB, 'ladrillo', LADR);
  caja(0, 3.8, HB, HB + 0.15, ZG - 0.05, ZB, 'liso', 0xc4c6c4);
  ventana('frente', 0.5, 1.35, 5.1, 6.2, ZG, { vidrio: 0x66717a, marco: 0xb5b7b5 });
  ventana('frente', 2.35, 3.2, 5.1, 6.2, ZG, { vidrio: 0x66717a, marco: 0xb5b7b5 });
  caja(0.5, 1.5, 0, 2.2, ZG - 0.05, ZG + 0.05, 'metal', 0xa9aca8);
  for (let k = 0; k < 3; k++)
    ventana('izq', 7 + k * 3.6, 7.9 + k * 3.6, 5.1, 6.2, 0, { vidrio: 0x66717a, marco: 0xb5b7b5, saliente: 0 });

  // ---------- 5. Rear hall ----------
  caja(0, 40.7, 0, HB, ZB, ZF, 'ladrillo', LADR);
  const zm = (ZB + ZF) / 2, yr = 9.8, ye = HB + 0.05;
  inclinado(0, 40.7, ye, ZB, yr, zm, 'metal', 0x9da1a2);
  inclinado(0, 40.7, yr, zm, ye, ZF, 'metal', 0x9da1a2);
  for (const x of [0.02, 40.68])
    cuad([x, HB - 0.02, ZB], [x, HB - 0.02, zm + 1], [x, HB - 0.02, ZF], [x, yr - 0.02, zm], 'ladrillo', LADR);
  // eaves trim at the back
  caja(0, 40.7, HB - 0.12, HB + 0.1, ZF - 0.1, ZF + 0.08, 'liso', 0xc4c6c4);
  // pilasters and high windows at the back
  for (let k = 0; k < 7; k++) {
    const x = 0.2 + k * 6.65;
    caja(x, x + 0.4, 0, HB - 0.12, ZF - 0.05, ZF + 0.1, 'concreto', 0x8f8b85);
  }
  for (let k = 0; k < 6; k++)
    ventana('fondo', 2.4 + k * 6.65, 5.0 + k * 6.65, 5.2, 6.4, ZF, { vidrio: 0x66717a, marco: 0xb5b7b5, nx: 3 });
  caja(15.4, 18.9, 0, 3.4, ZF - 0.05, ZF + 0.06, 'metal', 0x6f7476);
  // left side windows, flush with the lot line
  for (let k = 0; k < 8; k++)
    ventana('izq', 21 + k * 5.6, 22.2 + k * 5.6, 5.1, 6.2, 0, { vidrio: 0x66717a, marco: 0xb5b7b5, saliente: 0 });
}
