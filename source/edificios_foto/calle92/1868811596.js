export const medidas = { ancho: 13.6, fondo: 27.0, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d4d9, GRIS = 0x5f5e58, LADR = 0xa9583a, MARCO = 0x35332f;
  const MADERA = 0x5b3f36, OSC = 0x2a2b2c, LOSA = 0x8f8e88;
  const CLARO = 0xb9c1c2, OSCURO = 0x4a5558, MEDIO = 0x8b9694, BEIGE = 0xb5b3a2;
  const X0 = 0.25, X1 = 13.35, ZF = 0.9, ZB = 20.0;
  const B0 = 0.45, B1 = 12.75;

  // horizontal soffit, visible from below
  const sofito = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- main volumes ----------
  caja(X0 + 0.08, X1 - 0.08, 0, 3.7, ZF, ZB - 0.05, 'ladrillo', LADR);
  caja(X0, X1, 3.7, 13.5, ZF, ZB, 'concreto', BLANCO);
  sofito(X0, X1, ZF, ZB, 3.695, 0xa9a9a8);
  // lower and narrower rear volume
  caja(2.0, 11.6, 0, 3.7, ZB - 0.1, 25.5, 'ladrillo', LADR);
  caja(2.0, 11.6, 3.7, 10.9, ZB - 0.1, 25.5, 'concreto', BLANCO);
  caja(1.9, 11.7, 10.9, 11.1, ZB - 0.05, 25.6, 'concreto', LOSA);

  // ---------- roof slab with side eaves ----------
  caja(0, 13.6, 13.5, 13.8, 1.6, ZB + 0.25, 'concreto', LOSA);
  sofito(0, X0, 1.6, ZB + 0.25, 13.495, 0xb5b5b2);
  sofito(X1, 13.6, 1.6, ZB + 0.25, 13.495, 0xb5b5b2);
  sofito(0, 13.6, ZB, ZB + 0.25, 13.495, 0xb5b5b2);

  // ---------- wide front parapet ----------
  caja(0, 13.6, 12.2, 13.8, 0, 1.75, 'concreto', BLANCO);
  sofito(0, 13.6, 0, ZF, 12.195, 0xaaaaab);
  sofito(0, X0, ZF, 1.75, 12.195, 0xaaaaab);
  sofito(X1, 13.6, ZF, 1.75, 12.195, 0xaaaaab);
  caja(0, 13.6, 13.8, 13.9, -0.06, 1.8, 'concreto', GRIS);
  baranda('frente', 0.15, 13.45, 13.9, 0.12, {alto: 0.24, color: OSC, cada: 0.9});

  // ---------- projecting white bands ----------
  const bandas = [[3.7, 5.3], [6.7, 8.1], [9.5, 10.9]];
  for (const [a, b] of bandas) {
    caja(B0, B1, a, b - 0.15, 0, ZF + 0.05, 'concreto', BLANCO);
    caja(B0 - 0.08, B1 + 0.08, b - 0.15, b, -0.1, ZF + 0.05, 'concreto', GRIS);
    sofito(B0 - 0.08, B1 + 0.08, -0.1, ZF, b - 0.155, GRIS);
    sofito(B0, B1, 0, ZF, a - 0.005, 0xa5a5a4);
  }

  // ---------- strip windows of the three upper floors ----------
  const G0 = 0.6, G1 = 12.6, ZG = 0.17;
  const gx = f => G0 + (G1 - G0) * f;
  // [start, end, glass colour (null = timber panel), nx, ny]
  const pisos = [
    { y0: 5.3, y1: 6.7, v: [
      [0, 0.305, CLARO, 2, 1], [0.305, 0.59, BEIGE, 2, 1], [0.59, 1, MEDIO, 2, 1]] },
    { y0: 8.1, y1: 9.5, v: [
      [0, 0.297, CLARO, 2, 3], [0.297, 0.438, OSCURO, 1, 1], [0.438, 0.578, CLARO, 1, 3],
      [0.578, 0.72, 0x687780, 2, 1], [0.72, 1, CLARO, 2, 3]] },
    { y0: 10.9, y1: 12.2, v: [
      [0, 0.30, CLARO, 2, 1], [0.30, 0.35, null], [0.35, 0.575, 0x59676d, 2, 1],
      [0.575, 0.592, null], [0.592, 0.795, CLARO, 1, 1], [0.795, 1, OSCURO, 1, 1]] }
  ];
  for (const p of pisos) {
    caja(G0, G1, p.y0, p.y1, ZG, ZF + 0.05, 'liso', MARCO);
    for (const [a, b, col, nx, ny] of p.v) {
      if (col === null) {
        caja(gx(a), gx(b), p.y0, p.y1, ZG - 0.04, ZG + 0.05, 'liso', 0x7a5a48);
      } else {
        ventana('frente', gx(a), gx(b), p.y0 + 0.02, p.y1 - 0.08, ZG,
          {vidrio: col, marco: MARCO, grosor: 0.045, saliente: 0.04, nx: nx, ny: ny});
      }
    }
    // dark window head
    caja(G0 - 0.05, G1 + 0.05, p.y1 - 0.09, p.y1, 0.06, ZF, 'metal', MARCO);
    // glazed returns of the bay
    ventana('izq', ZG, ZF, p.y0 + 0.02, p.y1 - 0.08, G0,
      {vidrio: MEDIO, marco: MARCO, grosor: 0.05, saliente: 0.03});
    ventana('der', ZG, ZF, p.y0 + 0.02, p.y1 - 0.08, G1,
      {vidrio: MEDIO, marco: MARCO, grosor: 0.05, saliente: 0.03});
  }

  // ---------- brick ground floor ----------
  const S = 2.25, H = 3.62;
  ventana('frente', 0.85, 4.85, S, H, ZF, {vidrio: CLARO, marco: MARCO, nx: 2, ny: 1});
  caja(4.85, 5.45, S, H, ZF - 0.05, ZF + 0.05, 'liso', MADERA);
  for (let i = 0; i < 5; i++) {
    const y = S + 0.12 + i * 0.25;
    pano('frente', 5.02, 5.3, y, y + 0.17, ZF - 0.06, 'vidrio', 0x6f7472);
  }
  ventana('frente', 5.45, 7.8, S, H, ZF, {vidrio: 0xaeb7b2, marco: MARCO, nx: 3, ny: 1});
  caja(7.8, 8.7, S, H, ZF - 0.05, ZF + 0.05, 'liso', MADERA);
  for (let i = 1; i < 6; i++) {
    caja(7.8 + i * 0.15 - 0.01, 7.8 + i * 0.15 + 0.01, S, H, ZF - 0.065, ZF, 'liso', 0x442e28);
  }
  ventana('frente', 8.7, 12.95, S, H, ZF, {vidrio: 0x89908a, marco: MARCO, nx: 2, ny: 1});
  caja(0.8, 13.0, S - 0.08, S, ZF - 0.1, ZF + 0.02, 'concreto', GRIS);

  // security grilles
  const reja = (a, b, n, col) => {
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.012, x + 0.012, S, H, ZF - 0.1, ZF - 0.075, 'metal', col);
    }
    for (const y of [S + 0.3, S + 0.68, S + 1.06]) {
      caja(a, b, y - 0.012, y + 0.012, ZF - 0.095, ZF + 0.01, 'metal', col);
    }
  };
  reja(0.9, 4.8, 15, 0xb5b3aa);
  reja(8.75, 12.9, 20, 0xaaa79b);

  // basement ventilation strip
  caja(0.45, 13.0, 0.25, 0.58, ZF - 0.02, ZF + 0.05, 'liso', 0x171717);
  for (let i = 0; i < 3; i++) {
    const y = 0.27 + i * 0.12;
    caja(0.45, 13.0, y, y + 0.035, ZF - 0.05, ZF, 'metal', 0x363636);
  }
  caja(X0 + 0.04, X1 - 0.04, 0, 0.12, ZF - 0.04, ZF + 0.1, 'concreto', 0x7b706a);

  // floodlights on the lowest band
  for (const x of [2.25, 10.75]) {
    caja(x - 0.03, x + 0.03, 3.86, 3.98, -0.12, 0.01, 'metal', OSC);
    caja(x - 0.11, x + 0.11, 3.94, 4.1, -0.2, -0.08, 'metal', OSC);
  }

  // downpipe and electrical box at the left corner
  caja(0.27, 0.36, 0, 3.7, ZF - 0.08, ZF + 0.02, 'metal', 0x4a4a48);
  caja(0.13, X0 + 0.01, 4.3, 5.0, 1.15, 1.5, 'metal', 0x3a3b3b);
  caja(0.2, X0 + 0.01, 5.0, 12.2, 1.28, 1.32, 'metal', 0x6b6b6b);
  caja(X1 - 0.01, X1 + 0.1, 4.1, 4.5, 1.15, 1.35, 'metal', OSC);

  // ---------- side facades ----------
  const lados = [['izq', X0, -1], ['der', X1, 1]];
  for (const [cara, p, s] of lados) {
    const alf = (z0, z1, y) => caja(
      s < 0 ? p - 0.1 : p - 0.02, s < 0 ? p + 0.02 : p + 0.1,
      y - 0.12, y, z0 - 0.05, z1 + 0.05, 'concreto', GRIS);
    // large top-floor windows directly beneath the eave
    for (const [a, b] of [[2.6, 5.7], [6.2, 9.2], [10.0, 13.0], [13.6, 16.6]]) {
      ventana(cara, a, b, 11.3, 13.42, p, {vidrio: 0x7d8b91, marco: MARCO, nx: 2, ny: 1});
      alf(a, b, 11.3);
    }
    // small high strips on the intermediate floors
    for (const y of [8.75, 5.95]) {
      for (const [a, b, n] of [[7.6, 10.4, 3], [10.9, 13.7, 3], [15.4, 17.6, 2]]) {
        ventana(cara, a, b, y, y + 0.75, p, {vidrio: 0x66737a, marco: MARCO, grosor: 0.05, nx: n, ny: 1});
        alf(a, b, y);
      }
    }
    // ground-floor side windows
    const pg = s < 0 ? p + 0.08 : p - 0.08;
    for (const a of [9.0, 12.5, 16.0]) {
      ventana(cara, a, a + 1.8, 2.3, 3.4, pg, {vidrio: 0x66737a, marco: MARCO, nx: 2, ny: 1});
    }
  }
  // side entrance, reached through the right-hand passage
  ventana('der', 5.0, 6.8, 0.12, 2.6, X1 - 0.08, {vidrio: 0x5d6769, marco: MADERA, grosor: 0.1, nx: 2, ny: 1});
  caja(X1 - 0.1, 13.6, 2.7, 2.85, 4.7, 7.1, 'concreto', GRIS);
  sofito(X1 - 0.1, 13.6, 4.7, 7.1, 2.695, GRIS);

  // ---------- back facade ----------
  for (const y of [1.2, 4.9, 7.7]) {
    rejilla(2.5, 11.1, y, y + 1.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 25.5, {vidrio: 0x74838a, marco: MARCO, nx: 2, ny: 1});
      caja(a0 - 0.05, a1 + 0.05, y0 - 0.12, y0, 25.48, 25.6, 'concreto', GRIS);
    }, {margenX: 0.3, margenY: 0});
  }
  rejilla(1.0, 12.6, 11.6, 13.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x74838a, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0});
  baranda('fondo', 2.0, 11.6, 11.1, 25.45, {alto: 0.9, color: OSC, cada: 0.3});
  baranda('izq', ZB + 0.1, 25.45, 11.1, 2.0, {alto: 0.9, color: OSC, cada: 0.3});
  baranda('der', ZB + 0.1, 25.45, 11.1, 11.6, {alto: 0.9, color: OSC, cada: 0.3});

  // ---------- roof details ----------
  techo(0.3, 13.3, 2.0, ZB, 13.815, 'concreto', 0x7f7d78);
  caja(5.2, 8.6, 13.8, 14.9, 11.0, 14.5, 'concreto', 0xc4c5c8);
  caja(5.1, 8.7, 14.9, 15.0, 10.9, 14.6, 'concreto', LOSA);
  caja(2.2, 2.8, 13.8, 14.2, 7.0, 7.6, 'concreto', LOSA);
  caja(2.2, 2.8, 13.8, 14.2, 12.0, 12.6, 'concreto', LOSA);
  // television aerial
  caja(10.48, 10.52, 13.8, 15.5, 5.0, 5.04, 'metal', 0x55585a);
  caja(10.0, 11.0, 15.35, 15.38, 5.0, 5.03, 'metal', 0x55585a);
  caja(10.15, 10.85, 15.1, 15.13, 5.0, 5.03, 'metal', 0x55585a);

  // planter and spiky plants along the front roof edge
  caja(8.0, 13.4, 13.9, 14.02, 0.35, 1.0, 'concreto', 0x55524a);
  const matas = [[8.5, 0.35], [9.2, 0.45], [9.9, 0.55], [10.6, 0.75], [11.2, 1.1], [11.8, 0.85], [12.5, 0.7], [13.0, 0.95]];
  matas.forEach(([x, h], k) => {
    for (let i = 0; i < 9; i++) {
      const t = (i - 4) / 4;
      const xt = Math.max(0.05, Math.min(13.5, x + t * h * 0.65));
      const yt = 14.0 + h * (1 - 0.5 * t * t);
      const zt = 0.65 + (((i * 3 + k) % 5) - 2) * 0.13;
      cuad([x - 0.035, 13.98, 0.65], [x + 0.035, 13.98, 0.65],
        [xt + 0.008, yt, zt], [xt - 0.008, yt, zt],
        'liso', i % 2 ? 0x4f5d3c : 0x65714c);
    }
  });
}
