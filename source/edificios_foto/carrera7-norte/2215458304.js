export const medidas = { ancho: 40, fondo: 45.9, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x3f68ad, AZUL2 = 0x385f9f, BLANCO = 0xe4e8ea, GRIS = 0x8b9092;
  const ACERO = 0x8d9294, OSCURO = 0x24282b, LADR = 0x9a5f45, CONC = 0x9b9488;
  const N = 12;
  const arco = (t, e, r) => e + r * (1 - (2 * t - 1) * (2 * t - 1));

  // Vaulted roof. eje 'x' or 'z' is the direction of its axis.
  // a0..a1: across the arch, b0..b1: along the axis
  function boveda(eje, a0, a1, b0, b1, e, r, tiras, blancas, grises) {
    const P = (a, y, b) => eje === 'z' ? [a, y, b] : [b, y, a];
    const db = (b1 - b0) / tiras;
    for (let i = 0; i < N; i++) {
      const t0 = i / N, t1 = (i + 1) / N;
      const p0 = a0 + (a1 - a0) * t0, p1 = a0 + (a1 - a0) * t1;
      const y0 = arco(t0, e, r), y1 = arco(t1, e, r);
      for (let k = 0; k < tiras; k++) {
        const s0 = b0 + db * k, s1 = s0 + db;
        let c = k % 2 ? AZUL : AZUL2;
        if (i < grises) c = k % 2 ? GRIS : 0x7f8587;
        else if (blancas.indexOf(k) >= 0) c = BLANCO;
        cuad(P(p0, y0, s0), P(p1, y1, s0), P(p1, y1, s1), P(p0, y0, s1), 'metal', c);
      }
      // white edge trim at both ends
      for (const s of [b0, b1]) {
        cuad(P(p0, y0 - 0.2, s), P(p1, y1 - 0.2, s), P(p1, y1, s), P(p0, y0, s), 'metal', i < grises ? ACERO : BLANCO);
      }
    }
  }
  // Closed end wall under an arch
  function timpano(eje, a0, a1, b, base, e, r, mat, color) {
    const P = (a, y) => eje === 'z' ? [a, y, b] : [b, y, a];
    for (let i = 0; i < N; i++) {
      const t0 = i / N, t1 = (i + 1) / N;
      const p0 = a0 + (a1 - a0) * t0, p1 = a0 + (a1 - a0) * t1;
      cuad(P(p0, base), P(p1, base), P(p1, arco(t1, e, r)), P(p0, arco(t0, e, r)), mat, color);
    }
  }
  // Curved steel lattice
  function cercha(eje, a0, a1, b, e, r, canto) {
    const P = (a, y) => eje === 'z' ? [a, y, b] : [b, y, a];
    const barra = (a, ya, c, yc, w) =>
      cuad(P(a, ya - w), P(c, yc - w), P(c, yc), P(a, ya), 'metal', ACERO);
    for (let i = 0; i < N; i++) {
      const t0 = i / N, t1 = (i + 1) / N, tm = (t0 + t1) / 2;
      const p0 = a0 + (a1 - a0) * t0, p1 = a0 + (a1 - a0) * t1, pm = (p0 + p1) / 2;
      const y0 = arco(t0, e, r), y1 = arco(t1, e, r), ym = arco(tm, e, r);
      barra(p0, y0 - canto, p1, y1 - canto, 0.1);
      barra(p0, y0 - canto, pm, ym - 0.1, 0.09);
      barra(pm, ym - 0.1, p1, y1 - canto, 0.09);
    }
  }

  // ---------- FRONT VAULT (axis parallel to the street) ----------
  const FE = 1.5, FR = 2.7;
  caja(15.4, 38.8, 0, FE, 0.65, 0.85, 'liso', 0x59626a);
  caja(15.4, 38.8, 0, FE, 14.3, 14.5, 'liso', 0x59626a);
  boveda('x', 0.6, 14.5, 15.3, 38.9, FE, FR, 32, [4, 10, 20, 26, 31], 0);
  timpano('x', 0.6, 14.5, 15.8, 0, FE, FR, 'liso', 0x3a4046);
  timpano('x', 0.6, 14.5, 38.3, 0, FE, FR, 'liso', OSCURO);
  cercha('x', 0.6, 14.5, 38.85, FE, FR, 0.5);
  cercha('x', 0.6, 14.5, 15.35, FE, FR, 0.5);
  for (const z of [0.7, 4, 7.5, 11, 14.2]) {
    const h = arco((z - 0.6) / 13.9, FE, FR) - 0.15;
    caja(38.65, 38.8, 0, h, z, z + 0.15, 'metal', ACERO);
  }

  // ---------- REAR VAULTS (axis perpendicular to the street) ----------
  const E = 3.0, R = 2.8;
  // right
  boveda('z', 20.2, 39.7, 15.2, 45.5, E, R, 36, [0, 7, 14, 21, 28, 35], 0);
  timpano('z', 20.2, 39.7, 15.8, 0, E, R, 'liso', OSCURO);
  pano('frente', 24, 36, 3.1, 4.2, 15.75, 'vidrio', 0x30383e);
  cercha('z', 20.2, 39.7, 15.25, E, R, 0.6);
  timpano('z', 20.2, 39.7, 45.2, 0, E, R, 'ladrillo', LADR);
  caja(39.0, 39.2, 0, E + 0.15, 15.8, 45.2, 'liso', 0x33393d);
  caja(39.45, 39.7, E - 0.3, E, 15.2, 45.5, 'metal', BLANCO);
  for (let i = 0; i <= 8; i++) {
    const z = 15.25 + i * 3.75;
    caja(39.5, 39.68, 0, E - 0.2, z, z + 0.18, 'metal', ACERO);
    caja(39.15, 39.55, E - 0.25, E - 0.1, z, z + 0.15, 'metal', ACERO);
    if (i < 8) {
      cuad([39.6, 1.6, z + 0.1], [39.6, 2.8, z + 1.8], [39.6, 2.9, z + 1.8], [39.6, 1.72, z + 0.1], 'metal', ACERO);
      cuad([39.6, 1.6, z + 3.8], [39.6, 2.8, z + 1.9], [39.6, 2.9, z + 1.9], [39.6, 1.72, z + 3.8], 'metal', ACERO);
    }
  }
  baranda('der', 15.3, 45.4, 0, 39.62, {alto: 1.1, color: 0x59615f, cada: 0.6});
  // blue and yellow access gates
  for (let i = 0; i < 8; i++) {
    pano('der', 27 + i * 0.6, 27.6 + i * 0.6, 0, 2.1, 39.23, 'liso', i % 2 ? 0xe2b632 : 0x294f9c);
  }
  // columns of the open front end
  for (const x of [20.3, 25, 30, 35, 39.45]) {
    const h = arco((x - 20.2) / 19.5, E, R) - 0.15;
    caja(x, x + 0.2, 0, h, 15.25, 15.45, 'metal', ACERO);
  }

  // left
  boveda('z', 0.2, 19.8, 22, 45.5, E, R, 28, [0, 6, 13, 20, 27], 4);
  timpano('z', 0.2, 19.8, 22.5, 0, E, R, 'liso', 0x3b4145);
  pano('frente', 5, 15, 3.1, 4.3, 22.46, 'vidrio', 0x39434a);
  cercha('z', 0.2, 19.8, 22.05, E, R, 0.6);
  timpano('z', 0.2, 19.8, 45.2, 0, E, R, 'ladrillo', LADR);
  caja(0.15, 0.4, 0, E, 22, 45.4, 'ladrillo', LADR);
  for (let i = 0; i < 7; i++) {
    const z = 22.1 + i * 3.8;
    caja(0.06, 0.4, 0, E, z, z + 0.3, 'concreto', CONC);
  }
  // valley gutter between vaults
  caja(19.7, 20.3, 0, E + 0.05, 22, 45.4, 'metal', 0x747b7e);

  // ---------- LOW ANNEX, LEFT ----------
  caja(0.1, 19.9, 0, 2.75, 16.2, 22.1, 'liso', 0xd2cec4);
  techo(0.1, 19.9, 16.2, 22.1, 2.77, 'concreto', 0x6d6861);
  caja(0.1, 19.9, 2.6, 2.9, 16.08, 16.3, 'liso', 0xe6e4de);
  caja(0.1, 19.9, 2.45, 2.6, 16.06, 16.25, 'liso', 0x8c2f2c);
  caja(0.06, 0.2, 2.45, 2.9, 16.1, 22.1, 'liso', 0xe6e4de);
  caja(0.1, 15, 0, 1.15, 16.06, 16.25, 'ladrillo', LADR);
  rejilla(0.5, 12.6, 1.3, 2.35, 7, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 16.18, {vidrio: 0x4b5a63, marco: 0xe0e0dc, nx: 3});
  }, {margenX: 0.12, margenY: 0});
  ventana('frente', 13.2, 14.6, 0.05, 2.35, 16.05, {vidrio: 0x46545c, marco: 0x5a6063, nx: 2, saliente: 0.03});
  // murals on the brick base
  pano('frente', 1.2, 4.6, 0.15, 1.05, 16.04, 'liso', 0x4f8c86);
  pano('frente', 4.9, 7.6, 0.15, 1.05, 16.04, 'liso', 0x7d9a45);
  aviso('frente', 8, 11, 0.15, 1.05, 16.04, 'FUTBOL', {fondo: 0x2f5570, tinta: 0xe9e3c8});
  for (let i = 0; i < 5; i++) {
    caja(0.6 + i * 3, 0.95 + i * 3, 2.9, 3.12, 18 + (i % 2), 18.4 + (i % 2), 'metal', GRIS);
  }

  // ---------- BRICK BOUNDARY WALL AND WIRE FENCE ----------
  caja(15.05, 39.8, 0, 1.3, 0.15, 0.4, 'ladrillo', LADR);
  caja(15.05, 39.8, 1.3, 1.37, 0.13, 0.42, 'concreto', 0x8a7768);
  caja(15.05, 15.3, 0, 1.3, 0.15, 16.2, 'ladrillo', LADR);
  for (let i = 0; i <= 7; i++) {
    const x = 15.05 + i * 3.48;
    caja(x, x + 0.36, 0, 1.55, 0.11, 0.46, 'concreto', CONC);
    caja(x + 0.14, x + 0.21, 1.5, 3.5, 0.25, 0.32, 'metal', 0x5b554f);
    cuad([x + 0.14, 3.45, 0.28], [x + 0.21, 3.45, 0.28], [x + 0.21, 3.8, 0.12], [x + 0.14, 3.8, 0.12], 'metal', 0x5b554f);
  }
  for (const y of [1.75, 2.1, 2.45, 2.8, 3.15, 3.45]) {
    caja(15.2, 39.6, y, y + 0.018, 0.275, 0.293, 'metal', 0x777a78);
  }
  // sparse chain-link diagonals
  for (let i = 0; i < 48; i++) {
    const x = 15.25 + i * 0.5;
    cuad([x, 1.35, 0.285], [x + 0.018, 1.35, 0.285], [x + 0.518, 3.46, 0.285], [x + 0.5, 3.46, 0.285], 'metal', 0x858886);
    cuad([x + 0.5, 1.35, 0.29], [x + 0.518, 1.35, 0.29], [x + 0.018, 3.46, 0.29], [x, 3.46, 0.29], 'metal', 0x858886);
  }
  for (let i = 0; i <= 4; i++) {
    const z = 0.6 + i * 3.7;
    caja(15.13, 15.2, 1.25, 3.4, z, z + 0.07, 'metal', 0x5b554f);
  }
  for (const y of [1.9, 2.6, 3.3]) {
    caja(15.155, 15.173, y, y + 0.018, 0.28, 15.6, 'metal', 0x777a78);
  }
  // graffiti
  aviso('frente', 18.95, 21.7, 0.2, 1.15, 0.12, 'CORNER', {fondo: 0x8a5a48, tinta: 0x2f6fb0});

  // schedule banner on the fence
  caja(34.5, 39.3, 1.37, 3.2, 0.16, 0.26, 'liso', 0x2a2426);
  aviso('frente', 35.8, 39.3, 2.65, 3.2, 0.14, 'HORARIO DE ATENCIÓN', {fondo: 0xd8d2ce, tinta: 0xa32a35});
  aviso('frente', 35.8, 39.3, 2.2, 2.65, 0.14, 'DOMINGO A DOMINGO', {fondo: 0xd8d2ce, tinta: 0x27242a});
  aviso('frente', 35.8, 39.3, 1.5, 2.2, 0.14, '8:00 A.M. a 10', {fondo: 0xd8d2ce, tinta: 0xa32a35});
  aviso('frente', 34.6, 35.7, 1.75, 2.95, 0.14, 'TC', {fondo: 0x3a3638, tinta: 0xd5d0cc});

  // right side fence covered with dry creeper
  caja(39.5, 39.75, 0, 1.3, 0.4, 15.2, 'ladrillo', LADR);
  for (let i = 0; i < 14; i++) {
    const z = 0.5 + i * 1.04;
    const h = 2.35 + 0.22 * Math.sin(i * 2.1);
    caja(39.42 + 0.03 * (i % 2), 39.8 - 0.03 * (i % 3), 0.95 + 0.2 * (i % 3), h, z, z + 1.06, 'concreto', i % 2 ? 0x5e4636 : 0x6b503c);
  }
  for (let i = 0; i < 5; i++) {
    const x = 28.2 + i * 1.15;
    caja(x, x + 0.95, 1.3, 1.65 + 0.12 * (i % 3), 0.18, 0.5, 'concreto', 0x8d6e48);
  }

  // ---------- BILLBOARD, perpendicular to the street ----------
  const bz0 = 1.2, bz1 = 10.6, by0 = 4.6, by1 = 8.6, bx = 39.62;
  caja(39.3, 39.6, by0, by1, bz0, bz1, 'metal', 0x2b2d30);
  for (const z of [1.9, 4.6, 7.3, 9.8]) {
    caja(39.36, 39.54, 0, by0 + 0.1, z, z + 0.18, 'metal', 0x4b4c4c);
  }
  pano('der', bz0, bz1, by0 + 1.5, by1, bx, 'liso', 0xd9582c);
  pano('der', bz0, bz1, by0, by0 + 1.5, bx, 'liso', 0x1d1b1d);
  for (let i = 0; i < 12; i++) {
    const z = bz0 + i * 0.6;
    const h0 = 1.62 + 0.13 * Math.sin(i * 1.9), h1 = 1.62 + 0.13 * Math.sin((i + 1) * 1.9);
    cuad([bx + 0.01, by0 + 1.45, z], [bx + 0.01, by0 + 1.45, z + 0.6], [bx + 0.01, by0 + h1, z + 0.6], [bx + 0.01, by0 + h0, z], 'liso', 0xe9e4df);
  }
  // light orange brush strokes
  cuad([bx + 0.01, 7.1, 3.4], [bx + 0.01, 7.7, 7.2], [bx + 0.01, 7.95, 7.2], [bx + 0.01, 7.3, 3.4], 'liso', 0xe77a3f);
  cuad([bx + 0.01, 7.9, 3.2], [bx + 0.01, 8.2, 6.6], [bx + 0.01, 8.35, 6.6], [bx + 0.01, 8.0, 3.2], 'liso', 0xc3441f);
  aviso('der', 2.7, 7.9, by0 + 0.7, by0 + 1.4, bx + 0.02, 'CLUB THE CORNER', {fondo: 0x1d1b1d, tinta: 0xf2f0ec});
  aviso('der', 1.5, 7.9, by0 + 0.15, by0 + 0.62, bx + 0.02, 'RESERVAS: 322 645 7979', {fondo: 0x1d1b1d, tinta: 0xf2f0ec});
  // club shield
  const ex = bx + 0.02;
  cuad([ex, 7.0, 1.9], [ex, 7.0, 3.0], [ex, 8.2, 3.0], [ex, 8.2, 1.9], 'liso', 0x1c1a1c);
  cuad([ex, 7.0, 1.9], [ex, 6.6, 2.45], [ex, 6.6, 2.45], [ex, 7.0, 3.0], 'liso', 0x1c1a1c);
  aviso('der', 2.05, 2.85, 7.1, 7.75, ex + 0.01, 'TC', {fondo: 0xe9e6e2, tinta: 0x1c1a1c});
  pano('der', 2.0, 2.9, 7.86, 8.08, ex + 0.01, 'liso', 0xb8322c);
  // sports drink bottle
  pano('der', 8.35, 9.75, 4.75, 7.3, ex, 'liso', 0xd5382d);
  cuad([ex, 7.3, 8.35], [ex, 7.3, 9.75], [ex, 7.8, 9.4], [ex, 7.8, 8.7], 'liso', 0xe2563f);
  pano('der', 8.75, 9.35, 7.8, 8.2, ex, 'liso', 0xe8763c);
  aviso('der', 8.5, 9.6, 5.95, 7.05, ex + 0.01, 'G', {fondo: 0x3b3a3e, tinta: 0xf4f2ee});
  aviso('der', 8.4, 9.7, 5.5, 5.85, ex + 0.01, 'GATORADE', {fondo: 0xd5382d, tinta: 0xf4f2ee});
}
