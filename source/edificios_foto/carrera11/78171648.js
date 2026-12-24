export const medidas = { ancho: 27.9, fondo: 13.4, alto: 27.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PLATA = 0xa9a8a8, PLATA2 = 0x8f8e90, ALETA = 0x55545a, OSCURO = 0x26272c;
  const LADR = 0x9a5f45, NEGRO = 0x17181c, PIEDRA = 0xb89f7c, VERDE = 0x7f9a35;
  const VID = [0x3a3e4a, 0x343843, 0x414552, 0x373b48];
  const X0 = 0.5, X1 = 27.2, ZF = 13.2;
  const P = 1.7, S = 5.2, B = 6.2, T = 25.4, NF = 24, H = 0.8;

  // ---------- raised brick platform ----------
  caja(0, 14.4, 0, P, -0.4, 13.4, 'ladrillo', LADR);
  caja(14.4, 26.2, 0, P, -0.9, 13.4, 'ladrillo', LADR);
  caja(26.2, 27.9, 0, P, -0.9, 3.5, 'ladrillo', LADR);
  caja(26.2, 27.9, 0, P, 7, 13.4, 'ladrillo', LADR);
  for (let i = 0; i < 6; i++) {
    caja(26.2 + i * 0.28, 26.48 + i * 0.28, 0, P * (6 - i) / 7, 3.5, 7, 'ladrillo', 0xa56a4e);
  }
  // paving and coping
  techo(0, 14.4, -0.35, 1.3, P + 0.012, 'concreto', 0x9b9690);
  techo(14.4, 26.2, -0.85, 1.3, P + 0.012, 'concreto', 0x9b9690);
  techo(25.4, 26.2, 1.3, 13.35, P + 0.012, 'concreto', 0x9b9690);
  techo(26.2, 27.85, -0.85, 3.5, P + 0.012, 'concreto', 0x9b9690);
  techo(26.2, 27.85, 7, 13.35, P + 0.012, 'concreto', 0x9b9690);
  caja(16, 27.9, P - 0.09, P + 0.03, -0.95, -0.7, 'ladrillo', 0x84503c);

  // brick pier with planter
  caja(14.4, 16, 0, 0.45, -1.47, -0.3, 'concreto', 0x8d857b);
  caja(14.45, 15.95, 0.45, 2.4, -1.43, -0.3, 'ladrillo', 0xa3694d);
  caja(14.6, 15.8, 2.4, 2.8, -1.3, -0.45, 'liso', 0x5f7a38);

  // low planters and hedges
  caja(0, 14.4, 0, 0.35, -1.0, -0.4, 'ladrillo', 0x8e543d);
  caja(0.1, 14.3, 0.35, 0.75, -0.93, -0.4, 'liso', VERDE);
  caja(16, 21.5, 0, 0.35, -1.45, -0.9, 'ladrillo', 0x8e543d);
  caja(16.1, 21.4, 0.35, 0.8, -1.38, -0.9, 'liso', VERDE);
  caja(21.5, 26, 0, 0.95, -1.42, -0.9, 'ladrillo', 0xa3694d);
  caja(26, 27.9, 0, 0.35, -1.45, -0.9, 'ladrillo', 0x8e543d);
  caja(26.1, 27.8, 0.35, 0.75, -1.38, -0.9, 'liso', VERDE);

  // basement vents
  const rejas = (a, b, y0, y1) => {
    pano('frente', a, b, y0, y1, -0.915, 'liso', 0x1d1c1b);
    caja(a, b, y1, y1 + 0.06, -1.0, -0.9, 'metal', 0x55504a);
    caja(a - 0.06, a, y0, y1 + 0.06, -1.0, -0.9, 'metal', 0x55504a);
    caja(b, b + 0.06, y0, y1 + 0.06, -1.0, -0.9, 'metal', 0x55504a);
    const n = 4, d = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      inclinado(a, b, y0 + i * d, -0.98, y0 + i * d + d * 0.6, -0.91, 'metal', 0xa7a295);
    }
  };
  rejas(21.7, 25.2, 0.97, 1.45);
  rejas(26.3, 27.7, 0.8, 1.45);

  // glass balustrade on the left terrace
  baranda('frente', 0.1, 14.35, P, -0.32, { alto: 0.75, color: 0x8b9090, vidrio: 0x9fb0b0 });

  // ---------- recessed ground floor ----------
  const G = 1.3, SX = 25.4;
  caja(X0, SX, P, S, G, ZF, 'liso', NEGRO);
  // brick sill under the shopfronts
  caja(15.4, SX + 0.05, P, P + 0.16, G - 0.08, G, 'ladrillo', LADR);
  caja(SX, SX + 0.08, P, P + 0.16, G - 0.08, 9.3, 'ladrillo', LADR);

  // bike shop, main front
  const y0 = P + 0.16, y1 = 4.4;
  ventana('frente', 16.7, 18.7, y0, y1, G, { vidrio: 0x5b6468, marco: 0x9da0a2, grosor: 0.05 });
  ventana('frente', 18.7, 20.6, y0, y1, G, { vidrio: 0x4b5358, marco: 0x2a2b2e, grosor: 0.06, nx: 2 });
  ventana('frente', 20.6, 23.8, y0, y1, G, { vidrio: 0x4f585d, marco: 0x9da0a2, grosor: 0.05, nx: 2 });
  ventana('frente', 23.8, 25.36, y0, y1, G, { vidrio: 0x707a7c, marco: 0x9da0a2, grosor: 0.05 });
  caja(18.75, 20.55, P, P + 0.1, G - 0.35, G, 'concreto', 0x8a8782);
  pano('frente', 15.5, 16.45, 2.5, 4.15, G - 0.02, 'liso', 0x77786a);
  pano('frente', 15.6, 16.35, 2.95, 3.6, G - 0.03, 'liso', 0x6d5a86);
  aviso('frente', 21.9, 23.1, 3.75, 4.1, G - 0.09, 'NUEVA', { fondo: 0x20242c, tinta: 0xe4f1ff });
  // black sign fascia
  caja(15.4, 25.5, 4.4, 5.1, G - 0.14, G, 'liso', NEGRO);
  aviso('frente', 16.3, 18.3, 4.5, 5.0, G - 0.16, 'cervélo', { fondo: NEGRO, tinta: 0xffffff });
  aviso('frente', 18.9, 22.0, 4.45, 5.05, G - 0.16, '☺ mobok Store', { fondo: NEGRO, tinta: 0xffffff });
  aviso('frente', 22.8, 24.7, 4.45, 5.05, G - 0.16, 'FOCUS', { fondo: NEGRO, tinta: 0xffffff });

  // Hornitos bakery
  ventana('frente', 9.3, 11.6, P + 0.05, 4.35, G, { vidrio: 0x5c6a66, marco: 0x4a3a30, nx: 2 });
  ventana('frente', 11.6, 13.2, P + 0.05, 4.35, G, { vidrio: 0x5e5340, marco: 0x3b2c24, nx: 2 });
  ventana('frente', 13.2, 15.3, P + 0.05, 4.35, G, { vidrio: 0x676660, marco: 0x4a3a30 });
  pano('frente', 13.35, 15.15, 3.2, 4.25, G - 0.09, 'liso', 0xa99c8a);
  pano('frente', 14.5, 15.1, 3.3, 4.15, G - 0.1, 'liso', 0x5b211c);
  pano('frente', 9.45, 11.45, 3.5, 4.25, G - 0.09, 'liso', 0xa08f7b);
  caja(9.3, 15.35, 4.4, 5.1, G - 0.12, G, 'liso', 0x33201c);
  aviso('frente', 11.0, 13.5, 4.48, 5.02, G - 0.14, 'HORNITOS', { fondo: 0x33201c, tinta: 0xf1e6d2 });
  aviso('frente', 13.6, 15.1, 4.6, 4.92, G - 0.14, 'Desde 1980', { fondo: 0x33201c, tinta: 0xd9b26a });

  // left-hand shops
  for (let i = 0; i < 4; i++) {
    const a = 0.7 + i * 2.12;
    ventana('frente', a, a + 2.05, P + 0.05, 4.35, G, { vidrio: 0x3d4548, marco: 0x26272a, nx: 2 });
  }
  caja(0.5, 9.2, 4.4, 5.1, G - 0.12, G, 'liso', 0x1b1d22);
  aviso('frente', 7.6, 8.4, 4.45, 5.05, G - 0.14, 'ϟ', { fondo: 0x1b1d22, tinta: 0xffffff });

  // right side shopfront
  caja(SX, SX + 0.14, 4.4, 5.1, G - 0.14, 9.3, 'liso', NEGRO);
  ventana('der', 1.35, 2.7, y0, y1, SX, { vidrio: 0x8b9192, marco: 0x202124 });
  pano('der', 1.5, 2.55, 2.2, 4.2, SX + 0.09, 'liso', 0xd9d8d2);
  ventana('der', 2.7, 5.0, y0, y1, SX, { vidrio: 0x5a6469, marco: 0x9da0a2, grosor: 0.05 });
  aviso('der', 3.0, 4.7, 2.0, 4.2, SX + 0.09, 'R', { fondo: 0x596267, tinta: 0xe8e8e6 });
  ventana('der', 5.0, 7.2, y0, y1, SX, { vidrio: 0x4d565b, marco: 0x2a2b2e, nx: 2 });
  ventana('der', 7.2, 9.25, y0, y1, SX, { vidrio: 0x5a6469, marco: 0x9da0a2, grosor: 0.05 });
  pano('der', 7.4, 8.0, 2.0, 4.2, SX + 0.09, 'liso', 0x9c2430);
  aviso('der', 1.9, 3.8, 4.5, 5.0, SX + 0.16, 'cervélo', { fondo: NEGRO, tinta: 0xffffff });
  aviso('der', 4.4, 6.8, 4.45, 5.05, SX + 0.16, '☺ mobok', { fondo: NEGRO, tinta: 0xffffff });
  aviso('der', 7.4, 9.0, 4.45, 5.05, SX + 0.16, 'FOCUS', { fondo: NEGRO, tinta: 0xffffff });

  // stone-clad side entrance
  caja(SX, X1, P, S, 9.3, 10.0, 'concreto', PIEDRA);
  caja(SX, X1, P, S, 12.6, ZF, 'concreto', PIEDRA);
  caja(SX, SX + 0.1, 4.3, S, 10.0, 12.6, 'concreto', PIEDRA);
  ventana('der', 10.05, 12.55, P + 0.02, 4.3, SX, { vidrio: 0x4a4d4c, marco: 0x2b2a29, nx: 4 });

  // left side and back of the ground floor
  for (let i = 0; i < 4; i++) {
    ventana('izq', 2 + i * 2.8, 4.2 + i * 2.8, 2.7, 4.4, X0, { vidrio: 0x3d4548, marco: 0x3a3a3d, nx: 2 });
  }
  pano('fondo', X0, SX, P, S, ZF + 0.01, 'concreto', 0x8f8a83);
  for (let i = 0; i < 6; i++) {
    ventana('fondo', 2 + i * 4, 4 + i * 4, 3.2, 4.4, ZF + 0.01, { vidrio: 0x3d4548, marco: 0x4a4a4d, nx: 2 });
  }

  // ---------- silver band and soffit ----------
  caja(0.15, 27.5, S, B, -0.35, ZF, 'metal', PLATA);
  caja(0.2, 27.45, S - 0.1, S, -0.3, ZF - 0.02, 'liso', 0x6d6b70);
  for (let i = 1; i < 14; i++) {
    const x = 0.15 + i * 1.95;
    pano('frente', x - 0.012, x + 0.012, S, B, -0.36, 'liso', 0x6c6b6d);
  }
  for (let i = 1; i < 7; i++) {
    const z = -0.35 + i * 1.94;
    pano('der', z - 0.012, z + 0.012, S, B, 27.51, 'liso', 0x6c6b6d);
  }
  for (let i = 0; i < 11; i++) {
    caja(1.6 + i * 2.35, 1.8 + i * 2.35, S - 0.13, S - 0.09, 0.4, 0.6, 'liso', 0xfff3d6);
  }
  for (let i = 0; i < 4; i++) {
    caja(26.3, 26.5, S - 0.13, S - 0.09, 2 + i * 2, 2.2 + i * 2, 'liso', 0xfff3d6);
  }

  // ---------- glass tower ----------
  caja(X0, X1, B, T, 0, ZF, 'liso', OSCURO);
  const NC = 23, ND = 11;
  const cw = (X1 - X0) / NC, dw = ZF / ND;
  const tono = (i, j) => (j % 4 === 3 ? 0x2b2e37 : VID[(i * 7 + j * 5 + ((i * j) % 3)) % 4]);
  for (let j = 0; j < NF; j++) {
    const a = B + j * H, b = a + H;
    for (let i = 0; i < NC; i++) {
      pano('frente', X0 + i * cw, X0 + (i + 1) * cw, a, b, -0.02, 'vidrio', tono(i, j));
    }
    for (let i = 0; i < ND; i++) {
      pano('der', i * dw, (i + 1) * dw, a, b, X1 + 0.02, 'vidrio', tono(i + 3, j));
    }
    pano('izq', 0, ZF, a, b, X0 - 0.02, 'vidrio', tono(1, j));
  }
  // slim mullions
  for (let i = 0; i <= NC; i++) {
    const x = Math.min(X1 - 0.02, Math.max(X0 + 0.02, X0 + i * cw));
    caja(x - 0.02, x + 0.02, B, T, -0.05, 0, 'metal', 0x202126);
  }
  for (let i = 0; i <= ND; i++) {
    const z = Math.min(ZF - 0.02, Math.max(0.02, i * dw));
    caja(X1, X1 + 0.05, B, T, z - 0.02, z + 0.02, 'metal', 0x202126);
    caja(X0 - 0.05, X0, B, T, z - 0.02, z + 0.02, 'metal', 0x202126);
  }
  // horizontal fins
  for (let j = 1; j <= NF; j++) {
    const y = B + j * H;
    caja(0.15, 27.5, y - 0.06, y + 0.05, -0.35, 0, 'metal', ALETA);
    caja(X1, 27.5, y - 0.06, y + 0.05, 0, ZF, 'metal', ALETA);
    caja(0.15, X0, y - 0.06, y + 0.05, 0, ZF, 'metal', ALETA);
  }

  // open awning windows
  const abF = [[3, 1], [6, 1], [9, 1], [12, 1], [15, 1], [18, 1], [21, 9], [13, 5], [19, 10], [8, 13], [16, 17]];
  for (const [i, j] of abF) {
    const a = X0 + i * cw + 0.04, b = a + cw - 0.08, lo = B + j * H + 0.12, hi = B + (j + 1) * H - 0.06;
    pano('frente', a, b, lo - 0.05, hi, -0.03, 'liso', 0x111216);
    cuad([a, hi, -0.03], [b, hi, -0.03], [b, lo, -0.42], [a, lo, -0.42], 'vidrio', 0x8d959b);
  }
  const abD = [[2, 1], [5, 1], [7, 1], [9, 5], [5, 18], [7, 13], [9, 13]];
  for (const [i, j] of abD) {
    const a = i * dw + 0.04, b = a + dw - 0.08, lo = B + j * H + 0.12, hi = B + (j + 1) * H - 0.06;
    pano('der', a, b, lo - 0.05, hi, X1 + 0.03, 'liso', 0x111216);
    cuad([X1 + 0.03, hi, a], [X1 + 0.03, hi, b], [X1 + 0.42, lo, b], [X1 + 0.42, lo, a], 'vidrio', 0x8d959b);
  }

  // ---------- big diagonal braces ----------
  // pt(s, y, q): s along the facade, q = 0 inner side, 1 outer side
  const viga = (pt, s0, ya, s1, yb, ancho) => {
    const L = Math.hypot(s1 - s0, yb - ya);
    const v = ancho / 2 * L / Math.abs(s1 - s0);
    cuad(pt(s0, ya - v, 1), pt(s1, yb - v, 1), pt(s1, yb + v, 1), pt(s0, ya + v, 1), 'metal', PLATA);
    cuad(pt(s0, ya + v, 0), pt(s1, yb + v, 0), pt(s1, yb + v, 1), pt(s0, ya + v, 1), 'metal', 0xb8b7b6);
    cuad(pt(s0, ya - v, 0), pt(s1, yb - v, 0), pt(s1, yb - v, 1), pt(s0, ya - v, 1), 'metal', 0x6f6e71);
    cuad(pt(s0, ya - v, 0), pt(s0, ya + v, 0), pt(s0, ya + v, 1), pt(s0, ya - v, 1), 'metal', PLATA2);
    cuad(pt(s1, yb - v, 0), pt(s1, yb + v, 0), pt(s1, yb + v, 1), pt(s1, yb - v, 1), 'metal', PLATA2);
  };
  const pF = (s, y, q) => [s, y, q ? -0.75 : -0.3];
  const pD = (s, y, q) => [q ? 27.85 : 27.45, y, s];
  const pI = (s, y, q) => [q ? 0.0 : 0.2, y, s];
  // main facade: one X from corner to corner
  viga(pF, 0.6, 6.5, 26.9, 25.0, 0.6);
  viga(pF, 0.6, 25.0, 26.9, 6.5, 0.6);
  caja(13.1, 14.4, 15.25, 16.25, -0.79, -0.02, 'metal', PLATA);
  // right side: braces meeting at the mid-height node
  viga(pD, 0.4, 25.0, 10.6, 15.8, 0.6);
  viga(pD, 0.4, 6.5, 10.6, 15.8, 0.6);
  viga(pD, 10.6, 15.8, 13.3, 18.2, 0.6);
  viga(pD, 10.6, 15.8, 13.3, 13.4, 0.6);
  caja(X1, 27.9, 15.0, 16.6, 9.8, 11.4, 'metal', PLATA);
  // left side
  viga(pI, 0.3, 6.5, 13.0, 25.0, 0.55);
  viga(pI, 0.3, 25.0, 13.0, 6.5, 0.55);

  // corner nodes
  caja(26.1, 27.9, 5.45, 7.3, -1.0, 1.2, 'metal', PLATA);
  caja(26.4, 27.9, 24.5, 26.2, -0.85, 1.0, 'metal', PLATA);
  // security camera under the lower node
  caja(25.95, 26.1, 5.55, 5.75, -0.6, -0.35, 'liso', 0xd8d8d6);

  // side entrance portal frame
  caja(X1, 27.9, P, 10.6, 9.3, 9.75, 'metal', PLATA);
  caja(X1, 27.9, 10.15, 10.6, 9.75, 13.4, 'metal', PLATA);
  caja(X1, 27.9, P, 10.15, 13.0, 13.4, 'metal', PLATA2);

  // ---------- back facade ----------
  pano('fondo', X0, X1, B, T, ZF + 0.01, 'concreto', 0x8a8783);
  rejilla(X0 + 0.6, X1 - 0.6, B, T, 8, 6, (a0, a1, b0, b1) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, b0 + 1.0, b1 - 0.5, ZF + 0.01, { vidrio: 0x3a3e4a, marco: 0x55545a, nx: 2 });
  });

  // ---------- roof ----------
  techo(X0, X1, 0, ZF, T + 0.06, 'concreto', 0x85827d);
  caja(0.3, 27.4, T, T + 0.3, -0.2, 0.1, 'metal', PLATA2);
  caja(0.3, 27.4, T, T + 0.3, ZF - 0.2, ZF, 'metal', PLATA2);
  caja(0.3, 0.6, T, T + 0.3, 0.1, ZF - 0.2, 'metal', PLATA2);
  caja(27.1, 27.4, T, T + 0.3, 0.1, ZF - 0.2, 'metal', PLATA2);
  baranda('der', 1.1, 13.0, T + 0.3, 27.2, { alto: 0.7, color: 0xa9a8a8, vidrio: 0x9fb0b8 });
  // lift and stair core, set back from the street
  caja(9.5, 16.5, T, 27.5, 7.2, 12.2, 'concreto', 0x8f8c88);
  caja(9.4, 16.6, 27.5, 27.6, 7.1, 12.3, 'metal', 0x77767a);
  pano('frente', 10.2, 11.1, T + 0.06, 27.3, 7.18, 'metal', 0x55555a);
  for (let i = 0; i < 3; i++) {
    caja(18.5 + i * 2.2, 20 + i * 2.2, T, T + 1.1, 8.5, 10, 'metal', 0xa3a3a1);
  }
}
