export const medidas = { ancho: 10, fondo: 20.8, alto: 36 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe3e2e5, W2 = 0xd2d1d5, F = 0x25282c, G = 0x8d9ba5, GD = 0x66727a, AZ = 0x2f86c4;
  const Y0 = 4.3, H = 3.2, B = 0.7, N = 9;      // ground floor + 9 upper storeys
  const ZF = 0.3, ZV = 0.65, ZB = 15.3;         // facade plane, glass plane, back plane
  const TX = 2.5, TV = 2.85;                    // left edge of the tower, glass plane of its side
  const yTop = Y0 + H * N;

  // ---------- helpers ----------
  const vent = (cara, a0, a1, y0, y1, p, n) => {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: G, marco: F, grosor: 0.08, saliente: 0.07, nx: n, ny: 1});
    for (const f of [0.24, 0.42]) {
      const y = y0 + (y1 - y0) * f;
      if (cara === 'frente') caja(a0, a1, y - 0.035, y + 0.035, p - 0.09, p, 'metal', F);
      else if (cara === 'izq') caja(p - 0.09, p, y - 0.035, y + 0.035, a0, a1, 'metal', F);
      else if (cara === 'fondo') caja(a0, a1, y - 0.035, y + 0.035, p, p + 0.09, 'metal', F);
    }
  };
  const huecos = (lista, a, b, fn) => {
    let c = a;
    for (const w of lista) {
      if (w[0] - c > 0.02) fn(c, w[0]);
      c = w[1];
    }
    if (b - c > 0.02) fn(c, b);
  };
  const soffit = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- ground floor volumes ----------
  caja(0.02, 5.1, 0, Y0, 1.0, ZB - 0.02, 'liso', W);
  caja(5.1, 9.98, 0, Y0, 6.5, ZB - 0.02, 'liso', W);
  caja(9.6, 10, 0, Y0, 0.6, 6.5, 'liso', W);
  caja(0, 0.45, 0, Y0, ZF, 1.0, 'liso', W);
  caja(4.5, 5.1, 0, Y0, 0.82, 1.05, 'liso', W);
  // low rear volume (two storeys)
  caja(0.02, 4.48, 0, Y0 + H, ZB - 0.05, 20.58, 'liso', W);
  soffit(0, 10, ZF, 6.5, Y0 - 0.01, W2);

  // shopfront
  ventana('frente', 0.45, 4.5, 0.08, 4.25, 1.0, {vidrio: GD, marco: F, grosor: 0.08, saliente: 0.07, nx: 4, ny: 1});
  caja(0.45, 4.5, 3.0, 3.06, 0.92, 1.0, 'metal', F);
  caja(0.45, 4.5, 0, 0.1, 0.88, 1.0, 'metal', F);
  caja(2.42, 2.46, 0.9, 1.5, 0.87, 1.0, 'metal', 0xb9bcc0);
  caja(2.52, 2.56, 0.9, 1.5, 0.87, 1.0, 'metal', 0xb9bcc0);

  // freestanding "zela" letters on their plinth
  const K = 0x141416, z0 = 0.42, z1 = 0.54;
  caja(1.0, 3.3, 0, 0.1, 0.36, 0.93, 'metal', K);
  const L = (a, b, c, d) => caja(a, b, c, d, z0, z1, 'liso', K);
  L(1.12, 1.56, 0.1, 0.2); L(1.12, 1.56, 0.6, 0.7);
  cuad([1.12, 0.18, 0.46], [1.28, 0.18, 0.46], [1.56, 0.62, 0.46], [1.40, 0.62, 0.46], 'liso', K);
  L(1.68, 1.82, 0.1, 0.7); L(1.82, 2.12, 0.1, 0.2); L(1.82, 2.12, 0.36, 0.44); L(1.82, 2.12, 0.6, 0.7); L(2.04, 2.12, 0.44, 0.6);
  L(2.26, 2.41, 0.1, 1.02); L(2.41, 2.52, 0.1, 0.18);
  L(2.66, 3.06, 0.6, 0.7); L(2.94, 3.08, 0.1, 0.6); L(2.64, 2.74, 0.1, 0.44); L(2.74, 2.94, 0.36, 0.44); L(2.74, 2.94, 0.1, 0.19); L(3.08, 3.2, 0.1, 0.17);

  // parking entrance
  const NE = 0x202228;
  pano('frente', 5.1, 9.6, 0, Y0 - 0.02, 6.48, 'liso', NE);
  pano('der', 1.5, 6.5, 0, Y0 - 0.02, 5.12, 'liso', NE);
  for (let i = 0; i < 18; i++) {
    const x = 5.25 + i * 0.245;
    caja(x, x + 0.08, 0, 3.9, 6.4, 6.5, 'liso', 0x31343b);
  }
  for (let i = 0; i < 16; i++) {
    const z = 1.65 + i * 0.3;
    caja(5.1, 5.18, 0, 3.9, z, z + 0.09, 'liso', 0x31343b);
  }
  techo(5.1, 9.6, 0.8, 6.5, 0.02, 'concreto', 0x9b9994);
  // tariff panel
  caja(5.1, 5.62, 0, 3.2, 1.15, 1.35, 'liso', W);
  aviso('frente', 5.13, 5.59, 0.7, 2.7, 1.13, 'P', {fondo: AZ, tinta: 0xffffff});
  // signs
  caja(5.1, 9.6, 3.15, Y0, 0.95, 1.15, 'liso', W2);
  soffit(5.1, 9.6, 0.86, 1.15, 3.14, W2);
  caja(5.45, 9.35, 3.52, 4.08, 0.8, 0.95, 'liso', AZ);
  aviso('frente', 6.15, 9.3, 3.54, 4.06, 0.785, 'CITY PARKING', {fondo: AZ, tinta: 0xffffff});
  aviso('frente', 5.55, 6.0, 3.58, 4.02, 0.78, 'P', {fondo: 0xf2f4f6, tinta: AZ});
  caja(5.1, 9.6, 3.2, 3.48, 0.86, 0.95, 'liso', 0x3b93cf);
  aviso('frente', 5.2, 7.3, 3.22, 3.46, 0.845, '↑ ENTRADA', {fondo: 0x3b93cf, tinta: 0xffffff});
  aviso('frente', 7.4, 9.5, 3.22, 3.46, 0.845, 'SALIDA', {fondo: 0x3b93cf, tinta: 0xffffff});
  // barrier
  caja(9.2, 9.6, 0, 1.15, 1.5, 1.85, 'metal', 0xc9c9c9);
  caja(9.22, 9.5, 0.88, 1.14, 1.44, 1.5, 'liso', 0xd2412f);
  caja(5.9, 9.22, 0.96, 1.06, 1.55, 1.62, 'liso', 0xf0f0f0);
  for (let i = 0; i < 3; i++) caja(6.3 + i, 6.7 + i, 0.955, 1.065, 1.54, 1.63, 'liso', 0xd2412f);
  // soffit lights
  for (const x of [1.3, 3.5, 6.2, 8.4]) {
    caja(x, x + 0.3, 4.23, 4.3, 0.45, 0.65, 'metal', F);
    soffit(x, x + 0.3, 0.45, 0.65, 4.225, 0x3a3a3a);
  }

  // ---------- second storey (podium, full width) ----------
  caja(0.02, 9.98, Y0, Y0 + H, ZV, ZB - 0.02, 'liso', W);
  caja(0, 10, Y0, Y0 + B, ZF, ZB, 'liso', W);
  caja(0, 4.5, Y0, Y0 + B, ZB, 20.6, 'liso', W);
  // terrace slab
  caja(0, 4.5, Y0 + H, Y0 + H + B, ZF, 20.6, 'liso', W);
  soffit(0, TX, ZF, ZV, Y0 + H - 0.005, W2);
  const yT = Y0 + H + B;
  techo(0.1, TX, 0.5, 15.3, yT + 0.015, 'concreto', 0xa7a39c);
  techo(0.1, 4.4, 15.3, 20.5, yT + 0.015, 'concreto', 0xa7a39c);
  const bar = {alto: 1.05, color: 0x4a4e52, vidrio: 0xa9b9c0};
  baranda('frente', 0.06, TX, yT, 0.4, bar);
  baranda('izq', 0.4, 20.5, yT, 0.08, bar);
  baranda('fondo', 0.08, 4.42, yT, 20.5, bar);
  baranda('der', 15.3, 20.5, yT, 4.42, bar);

  // ---------- tower core ----------
  caja(TV, 9.98, Y0 + H, yTop, ZV, ZB - 0.02, 'liso', W);

  // ---------- storeys: bands, piers and windows ----------
  for (let i = 0; i < N; i++) {
    const y = Y0 + H * i, a = y + B, b = y + H;
    const par = i % 2 === 0;
    if (i > 0) caja(TX, 10, y, a, ZF, ZB, 'liso', W);
    // underside of the band above
    soffit(TX, 10, ZF, ZV, b - 0.005, W2);
    if (i > 0) soffit(TX, TV, ZV, ZB, b - 0.005, W2);

    // main facade
    let fr;
    if (i === 0) fr = [[0.9, 4.6, 5], [5.5, 6.25, 1], [7.1, 9.96, 3]];
    else if (par) fr = [[TV, 4.5, 2], [5.4, 6.2, 1], [7.1, 9.96, 3]];
    else fr = [[3.55, 8.15, 5], [9.0, 9.85, 1]];
    for (const w of fr) vent('frente', w[0], w[1], a, b, ZV, w[2]);
    const ini = i === 0 ? 0 : (par ? TV : TX);
    huecos(fr, ini, 10, (p, q) => caja(p, q, a, b, ZF, ZV, 'liso', W));

    // left side of the tower
    if (i > 0) {
      const iz = par
        ? [[ZV, 2.7, 2], [3.6, 4.4, 1], [5.3, 9.9, 5], [10.8, 11.6, 1], [12.5, 14.4, 2]]
        : [[1.5, 6.1, 5], [7.0, 7.8, 1], [8.7, 13.3, 5]];
      for (const w of iz) vent('izq', w[0], w[1], a, b, TV, w[2]);
      huecos(iz, par ? ZV : ZF, ZB, (p, q) => caja(TX, TV, a, b, p, q, 'liso', W));
      if (par) caja(TV - 0.09, TV + 0.03, a, b, ZV - 0.09, ZV + 0.03, 'metal', F);
    }

    // back facade
    const fo = i === 0 ? [[5.3, 9.2, 4]]
      : par ? [[3.3, 5.1, 2], [6.0, 6.8, 1], [7.6, 9.4, 2]]
      : [[3.3, 7.2, 4], [8.2, 9.2, 1]];
    for (const w of fo) vent('fondo', w[0], w[1], a, b - 0.05, ZB - 0.02, w[2]);
  }

  // some open awning sashes, as in the photos
  const abre = (x0, x1, i) => {
    const y = Y0 + H * i + B;
    inclinado(x0, x1, y + 0.82, 0.18, y + 1.05, 0.6, 'vidrio', G);
    caja(x0, x1, y + 0.79, y + 0.84, 0.16, 0.2, 'metal', F);
  };
  abre(3.16, 3.82, 0);
  abre(7.18, 8.0, 0);
  abre(3.75, 4.45, 2);
  abre(5.45, 6.25, 3);
  abre(8.1, 8.95, 4);
  abre(4.55, 5.3, 5);

  // rear low volume openings
  vent('fondo', 0.8, 3.7, Y0 + B, Y0 + H - 0.1, 20.58, 3);
  ventana('fondo', 0.8, 2.4, 1.0, 3.2, 20.58, {vidrio: GD, marco: F, nx: 2});
  pano('fondo', 2.9, 3.8, 0, 2.2, 20.6, 'metal', 0x55595d);
  ventana('der', 16.4, 19.2, Y0 + B + 0.3, Y0 + H - 0.2, 4.48, {vidrio: G, marco: F, nx: 3});
  pano('fondo', 6.0, 8.6, 0, 2.6, ZB, 'metal', 0x6a6e72);

  // ---------- roof ----------
  caja(TX, 10, yTop, yTop + B, ZF, ZB, 'liso', W);
  const r0 = yTop + B, r1 = r0 + 0.35;
  techo(TX + 0.2, 9.8, ZF + 0.2, ZB - 0.2, r0 + 0.02, 'concreto', 0x9a9892);
  caja(TX, 10, r0, r1, ZF, ZF + 0.2, 'liso', W);
  caja(TX, 10, r0, r1, ZB - 0.2, ZB, 'liso', W);
  caja(TX, TX + 0.2, r0, r1, ZF + 0.2, ZB - 0.2, 'liso', W);
  caja(9.8, 10, r0, r1, ZF + 0.2, ZB - 0.2, 'liso', W);
  baranda('frente', TX + 0.1, 9.9, r1, ZF + 0.1, {alto: 0.5, color: 0x6b6f73, cada: 1.2});
  baranda('izq', ZF + 0.1, ZB - 0.1, r1, TX + 0.1, {alto: 0.5, color: 0x6b6f73, cada: 1.2});
  // lift and plant room, set back from the street
  caja(5.2, 9.2, r0, 35.9, 6.5, 11.5, 'liso', W2);
  caja(5.1, 9.3, 35.85, 36, 6.4, 11.6, 'concreto', 0xb5b3ae);
  pano('frente', 5.8, 6.7, r0 + 0.02, r0 + 2.0, 6.48, 'metal', 0x5c6064);
  caja(3.6, 4.6, r0, r0 + 0.9, 8, 9.4, 'metal', 0xa9adb0);
  caja(3.6, 4.6, r0, r0 + 0.9, 10, 11.4, 'metal', 0xa9adb0);
}
