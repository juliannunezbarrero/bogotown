export const medidas = { ancho: 9.2, fondo: 13.5, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.2, D = 13.5, H = 6.0, B = 4.9;
  const NARANJA = 0xe8693a, BLANCO = 0xeeeeec, AMARILLO = 0xe9a823, AZUL = 0x27408f;
  const GRIS = 0xb4b8ba, OSCURO = 0x2b2e33, MORADO = 0x43305f, ROJO = 0xc23a35;

  // Extruded quadrilateral in the x-y plane
  function prisma(pts, z0, z1, color, lado){
    const f = pts.map(p => [p[0], p[1], z0]);
    const t = pts.map(p => [p[0], p[1], z1]);
    cuad(f[0], f[1], f[2], f[3], 'liso', color);
    cuad(t[0], t[1], t[2], t[3], 'liso', color);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(f[i], f[j], t[j], t[i], 'liso', lado === undefined ? color : lado);
    }
  }

  // ---------- CANOPY ----------
  caja(0.1, W - 0.1, 4.93, 5.72, 0.1, D - 0.1, 'liso', 0xe4e5e3);
  // perimeter fascia, rising above the roof deck
  caja(0.03, W - 0.03, B + 0.02, H, 0.03, 0.17, 'liso', BLANCO);
  caja(0.03, W - 0.03, B + 0.02, H, D - 0.17, D - 0.03, 'liso', BLANCO);
  caja(0.03, 0.17, B + 0.02, H, 0.17, D - 0.17, 'liso', BLANCO);
  caja(W - 0.17, W - 0.03, B + 0.02, H, 0.17, D - 0.17, 'liso', BLANCO);
  // projecting white lower band
  caja(0, W, B, 5.1, 0, 0.14, 'liso', 0xf3f3f1);
  caja(0, W, B, 5.1, D - 0.14, D, 'liso', 0xf3f3f1);
  caja(0, 0.14, B, 5.1, 0.14, D - 0.14, 'liso', 0xf3f3f1);
  caja(W - 0.14, W, B, 5.1, 0.14, D - 0.14, 'liso', 0xf3f3f1);

  // orange field on front and back, with its curved start
  const yb = 5.1, N = 10;
  function campo(z, espejo){
    const X = x => espejo ? W - x : x;
    const x0 = 1.9, x1 = 3.1;
    const alt = t => yb + (H - yb) * Math.sqrt(Math.max(0, 1 - (1 - t) * (1 - t)));
    for (let i = 0; i < N; i++) {
      const t0 = i / N, t1 = (i + 1) / N;
      const a = X(x0 + (x1 - x0) * t0), b = X(x0 + (x1 - x0) * t1);
      cuad([a, yb, z], [b, yb, z], [b, alt(t1), z], [a, alt(t0), z], 'liso', NARANJA);
    }
    cuad([X(x1), yb, z], [X(W - 0.015), yb, z], [X(W - 0.015), H, z], [X(x1), H, z], 'liso', NARANJA);
  }
  campo(0.015, false);
  campo(D - 0.015, true);

  // orange field on the sides, with the curved white end
  function campoLado(x, zIni, zBajo, zAlto){
    const M = 8;
    const borde = t => zBajo + (zAlto - zBajo) * Math.sin(t * Math.PI / 2);
    for (let i = 0; i < M; i++) {
      const t0 = i / M, t1 = (i + 1) / M;
      const y0 = yb + (H - yb) * t0, y1 = yb + (H - yb) * t1;
      cuad([x, y0, zIni], [x, y0, borde(t0)], [x, y1, borde(t1)], [x, y1, zIni], 'liso', NARANJA);
    }
  }
  campoLado(0.015, D - 0.015, 1.5, 0.8);
  campoLado(W - 0.015, 0.015, 12.0, 12.75);

  // soffit panel joints and lights
  for (let z = 0.6; z < D - 0.3; z += 0.45) {
    caja(0.14, W - 0.14, 4.915, 4.935, z, z + 0.03, 'liso', 0xb9bcbb);
  }
  [1.2, 4.6, 8.0].forEach(x => [2.0, 6.75, 11.5].forEach(z => {
    caja(x - 0.3, x + 0.3, 4.89, 4.94, z - 0.3, z + 0.3, 'liso', 0xfdfdf6);
  }));

  // roof deck
  techo(0.17, W - 0.17, 0.17, D - 0.17, 5.735, 'metal', 0xb9bdbd);
  for (let x = 0.7; x < W - 0.4; x += 0.6) {
    caja(x, x + 0.05, 5.71, 5.78, 0.17, D - 0.17, 'metal', 0xa6abac);
  }
  caja(4.45, 4.75, 5.71, 5.83, 0.17, D - 0.17, 'metal', 0x90969a);

  // ---------- PRIMAX RAISED LETTERS ----------
  const L0 = 5.22, L1 = 5.86, s = 0.15, LH = L1 - L0;
  const zf = -0.13, zt = 0.03, LC = 0xf8f8f6, LS = 0xcfcfcc;
  const barra = (a, b, c, d) => caja(a, b, c, d, zf, zt, 'liso', LC);
  const trazo = pts => prisma(pts, zf, zt, LC, LS);
  let x = 3.4;
  // P
  barra(x, x + s, L0, L1);
  barra(x + s, x + 0.4, L1 - 0.13, L1);
  barra(x + s, x + 0.4, L0 + 0.19, L0 + 0.32);
  barra(x + 0.34, x + 0.48, L0 + 0.23, L1 - 0.04);
  x += 0.55;
  // R
  barra(x, x + s, L0, L1);
  barra(x + s, x + 0.4, L1 - 0.13, L1);
  barra(x + s, x + 0.4, L0 + 0.21, L0 + 0.33);
  barra(x + 0.34, x + 0.48, L0 + 0.25, L1 - 0.04);
  trazo([[x + 0.18, L0 + 0.23], [x + 0.35, L0 + 0.23], [x + 0.51, L0], [x + 0.33, L0]]);
  x += 0.58;
  // I
  barra(x, x + 0.16, L0, L1);
  x += 0.23;
  // M
  barra(x, x + s, L0, L1);
  barra(x + 0.51, x + 0.66, L0, L1);
  trazo([[x + 0.1, L1], [x + 0.25, L1], [x + 0.4, L0 + 0.2], [x + 0.26, L0 + 0.2]]);
  trazo([[x + 0.41, L1], [x + 0.56, L1], [x + 0.4, L0 + 0.2], [x + 0.26, L0 + 0.2]]);
  x += 0.71;
  // A
  trazo([[x, L0], [x + 0.16, L0], [x + 0.38, L1], [x + 0.22, L1]]);
  trazo([[x + 0.44, L0], [x + 0.6, L0], [x + 0.38, L1], [x + 0.22, L1]]);
  barra(x + 0.16, x + 0.44, L0 + 0.12, L0 + 0.24);
  x += 0.63;
  // X
  trazo([[x, L0], [x + 0.18, L0], [x + 0.58, L1], [x + 0.4, L1]]);
  trazo([[x + 0.4, L0], [x + 0.58, L0], [x + 0.18, L0 + LH], [x, L1]]);

  // chevron logo at the left end
  prisma([[0.35, 5.52], [1.05, 5.94], [1.45, 5.94], [0.85, 5.52]], -0.1, 0.03, ROJO, 0xdcdcda);
  prisma([[0.35, 5.52], [0.85, 5.52], [1.2, 5.18], [0.8, 5.18]], -0.1, 0.03, NARANJA, 0xdcdcda);

  // ---------- HANGING BANNER ----------
  caja(0.9, 7.0, 4.1, 4.95, 0.4, 0.44, 'liso', MORADO);
  pano('frente', 0.9, 4.75, 4.1, 4.88, 0.39, 'liso', 0x8c82b8);
  aviso('frente', 1.0, 4.65, 4.48, 4.84, 0.38, 'TANQUEA, AHORRA Y PUNTO', {fondo: 0x8c82b8, tinta: 0x35225c});
  aviso('frente', 1.0, 3.9, 4.14, 4.46, 0.38, 'Acumula y redime AQUÍ', {fondo: 0x8c82b8, tinta: 0x35225c});
  aviso('frente', 4.9, 6.9, 4.18, 4.82, 0.38, 'Puntos Colombia', {fondo: MORADO, tinta: 0xffffff});

  // ---------- COLUMNS ----------
  const CX = [2.3, 6.9], CZ = [3.6, 9.9];
  function columna(cx, cz, r, y0, y1, color, n){
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', color);
    }
  }
  CX.forEach(cx => CZ.forEach(cz => {
    columna(cx, cz, 0.22, 0, 4.95, AMARILLO, 14);
    caja(cx - 0.3, cx + 0.3, 0.15, 0.24, cz - 0.3, cz + 0.3, 'concreto', 0xb8b4aa);
    // blue notices fixed to the column
    caja(cx - 0.13, cx + 0.13, 1.25, 2.0, cz - 0.25, cz + 0.25, 'liso', AZUL);
    for (let k = 0; k < 4; k++) {
      pano('frente', cx - 0.09, cx + 0.09, 1.36 + k * 0.15, 1.41 + k * 0.15, cz - 0.258, 'liso', 0xdfe4f2);
      pano('fondo', cx - 0.09, cx + 0.09, 1.36 + k * 0.15, 1.41 + k * 0.15, cz + 0.258, 'liso', 0xdfe4f2);
    }
  }));

  // ---------- ISLANDS ----------
  function isla(x0, x1, cz){
    caja(x0, x1, 0, 0.16, cz - 0.55, cz + 0.55, 'concreto', AMARILLO);
    caja(x0 + 0.12, x1 - 0.12, 0.1, 0.18, cz - 0.43, cz + 0.43, 'concreto', 0xaaa79f);
  }
  isla(0.25, 3.95, CZ[0]);
  isla(5.35, 8.95, CZ[0]);
  isla(0.25, 3.95, CZ[1]);
  isla(4.9, 8.95, CZ[1]);

  // ---------- DISPENSERS ----------
  function surtidor(x0, cz){
    const x1 = x0 + 0.95, z0 = cz - 0.3, z1 = cz + 0.3;
    caja(x0 + 0.08, x1 - 0.08, 0.16, 2.2, z0 + 0.04, z1 - 0.04, 'liso', 0xe3e5e5);
    caja(x0, x0 + 0.12, 0.16, 2.35, z0, z1, 'metal', GRIS);
    caja(x1 - 0.12, x1, 0.16, 2.35, z0, z1, 'metal', GRIS);
    caja(x0, x1, 2.12, 2.4, z0 - 0.03, z1 + 0.03, 'liso', 0xf0f0ee);
    [['frente', z0 + 0.04, -1], ['fondo', z1 - 0.04, 1]].forEach(c => {
      const cara = c[0], p = c[1], d = c[2];
      aviso(cara, x0 + 0.12, x1 - 0.12, 2.16, 2.36, cz + d * 0.34, 'PRIMAX', {fondo: 0xf0f0ee, tinta: 0xd9552b});
      pano(cara, x0 + 0.13, x1 - 0.13, 0.22, 0.8, p + d * 0.01, 'liso', NARANJA);
      pano(cara, x0 + 0.13, x1 - 0.13, 0.82, 1.12, p + d * 0.01, 'liso', OSCURO);
      ventana(cara, x0 + 0.16, x1 - 0.16, 1.2, 1.62, p, {vidrio: 0x31424d, marco: 0xc9cccc, grosor: 0.04, saliente: 0.03});
      pano(cara, x0 + 0.13, x1 - 0.13, 1.68, 2.08, p + d * 0.01, 'liso', AZUL);
      pano(cara, x0 + 0.13, x0 + 0.42, 1.68, 2.08, p + d * 0.015, 'liso', NARANJA);
      // nozzles
      for (let k = 0; k < 3; k++) {
        const nx = x0 + 0.2 + k * 0.21;
        const za = d < 0 ? p - 0.09 : p - 0.01, zb = d < 0 ? p + 0.01 : p + 0.09;
        caja(nx, nx + 0.09, 0.85, 1.1, za, zb, 'liso', k === 1 ? 0x2f7a45 : 0x16181a);
      }
      // hoses at both sides
      [x0 - 0.035, x1 - 0.005].forEach(hx => {
        const hz = cz + d * 0.2;
        caja(hx, hx + 0.04, 0.45, 2.05, hz - 0.02, hz + 0.02, 'liso', 0x17191b);
      });
    });
    [x0 - 0.035, x1 - 0.005].forEach(hx => {
      caja(hx, hx + 0.04, 0.42, 0.47, cz - 0.22, cz + 0.22, 'liso', 0x17191b);
    });
  }
  CZ.forEach(cz => {
    surtidor(0.9, cz);
    surtidor(7.35, cz);
    [0.55, 8.65].forEach(bx => [cz - 0.35, cz + 0.35].forEach(bz => {
      columna(bx, bz, 0.075, 0.1, 1.05, AMARILLO, 8);
      caja(bx - 0.055, bx + 0.055, 1.0, 1.06, bz - 0.055, bz + 0.055, 'liso', AMARILLO);
    }));
  });

  // ---------- NUMBERED FLAG SIGNS ----------
  function bandera(cx, cz, dir, num, texto, color){
    const X = d => cx + dir * d;
    const z0 = cz - 0.09, z1 = cz + 0.09, y0 = 2.78, y1 = 3.52, ym = 3.15;
    // arm brackets
    caja(Math.min(X(0.1), X(0.5)), Math.max(X(0.1), X(0.5)), 2.98, 3.05, cz - 0.04, cz + 0.04, 'metal', AMARILLO);
    caja(Math.min(X(0.1), X(0.5)), Math.max(X(0.1), X(0.5)), 3.28, 3.35, cz - 0.04, cz + 0.04, 'metal', AMARILLO);
    prisma([[X(0.27), y0 + 0.08], [X(0.85), y0], [X(0.62), ym], [X(0.27), ym]], z0, z1, NARANJA);
    prisma([[X(0.27), ym], [X(0.62), ym], [X(0.85), y1], [X(0.27), y1 - 0.08]], z0, z1, NARANJA);
    prisma([[X(0.85), y0], [X(1.8), y0], [X(2.02), ym], [X(0.62), ym]], z0, z1, color);
    prisma([[X(0.62), ym], [X(2.02), ym], [X(2.02), y1], [X(0.85), y1]], z0, z1, color);
    const n0 = Math.min(X(0.3), X(0.58)), n1 = Math.max(X(0.3), X(0.58));
    const t0 = Math.min(X(0.9), X(1.78)), t1 = Math.max(X(0.9), X(1.78));
    [['frente', z0 - 0.01], ['fondo', z1 + 0.01]].forEach(c => {
      aviso(c[0], n0, n1, 2.98, 3.32, c[1], num, {fondo: NARANJA, tinta: 0xffffff});
      aviso(c[0], t0, t1, 2.92, 3.4, c[1], texto, {fondo: color, tinta: 0xffffff});
    });
  }
  bandera(CX[0], CZ[0], -1, '1', 'G-Prix', AZUL);
  bandera(CX[1], CZ[0], 1, '3', 'G-Prix', AZUL);
  bandera(CX[0], CZ[1], -1, '5', 'Max Pro', 0x26272b);
  bandera(CX[1], CZ[1], 1, '7', 'G-Prix', AZUL);

  // ---------- ISLAND EQUIPMENT ----------
  function nevera(x0, x1, cz, color, texto, alto){
    caja(x0, x1, 0.16, alto, cz - 0.32, cz + 0.32, 'liso', color);
    [['frente', cz - 0.32, -1], ['fondo', cz + 0.32, 1]].forEach(c => {
      ventana(c[0], x0 + 0.07, x1 - 0.07, 0.42, alto - 0.36, c[1], {vidrio: 0x6d8791, marco: 0x33363a, grosor: 0.05, saliente: 0.04, nx: 1, ny: 4});
      aviso(c[0], x0 + 0.05, x1 - 0.05, alto - 0.3, alto - 0.05, c[1] + c[2] * 0.015, texto, {fondo: color, tinta: 0xffffff});
    });
  }
  // red coolers on the front islands
  nevera(2.72, 3.7, CZ[0], 0xb3262b, 'Bebidas', 2.05);
  nevera(5.55, 6.5, CZ[0], 0x24386f, 'Lubricantes', 1.95);
  // oil display and orange service cabinet on the back islands
  nevera(5.05, 5.8, CZ[1], 0x3b4148, 'Aceites', 1.8);
  nevera(2.8, 3.6, CZ[1], 0x3b4148, 'Aceites', 1.8);
  caja(5.92, 6.52, 0.16, 1.9, CZ[1] - 0.28, CZ[1] + 0.28, 'liso', 0xdd5a2c);
  [['frente', CZ[1] - 0.29], ['fondo', CZ[1] + 0.29]].forEach(c => {
    pano(c[0], 6.0, 6.44, 0.95, 1.5, c[1], 'liso', 0xf0f0ee);
    pano(c[0], 6.0, 6.44, 0.35, 0.8, c[1], 'liso', OSCURO);
    aviso(c[0], 5.96, 6.48, 1.58, 1.82, c[1], 'Aire', {fondo: 0xdd5a2c, tinta: 0xffffff});
  });
}
