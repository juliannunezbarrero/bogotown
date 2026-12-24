export const medidas = { ancho: 30.2, fondo: 41.4, alto: 24.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8a6a54, BRICK2 = 0x9c7c66, NEGRO = 0x1b1d20, PANEL = 0x25272b;
  const OXIDO = 0x4c2c24, OXIDO2 = 0x3b2723, CORTEN = 0x5b3224, OSCURO = 0x17181a;
  const X0 = 3.9, X1 = 26.2, ZB = 30, YS = 3.7, YR = 21.9, YP = 22.6;

  // Oblique main facade: u along the wall, d = depth inwards (negative = outwards)
  const L = Math.sqrt(22.3 * 22.3 + 2.5 * 2.5);
  const dx = 22.3 / L, dz = 2.5 / L;
  const P = (u, y, d) => [X0 + u * dx - d * dz, y, u * dz + d * dx];
  const muro = (u0, u1, y0, y1, d, m, c) =>
    cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), m, c);
  const plano = (u0, u1, d0, d1, y, m, c) =>
    cuad(P(u0, y, d0), P(u1, y, d0), P(u1, y, d1), P(u0, y, d1), m, c);
  const lado = (u, d0, d1, y0, y1, m, c) =>
    cuad(P(u, y0, d0), P(u, y0, d1), P(u, y1, d1), P(u, y1, d0), m, c);
  const bloque = (u0, u1, y0, y1, d0, d1, m, c, tapas) => {
    muro(u0, u1, y0, y1, d0, m, c);
    lado(u0, d0, d1, y0, y1, m, c);
    lado(u1, d0, d1, y0, y1, m, c);
    if (tapas) {
      plano(u0, u1, d0, d1, y0, m, c);
      plano(u0, u1, d0, d1, y1, m, c);
    }
  };

  // ---------- Massing ----------
  caja(X0, X1, 0, YS, 4.3, ZB, 'liso', 0x2a2b2d);
  caja(X0, X1, YS, YR, 2.9, ZB, 'ladrillo', BRICK);
  caja(X0, 30.15, 0, YS, ZB, 41.2, 'ladrillo', BRICK);
  caja(X1, 30.15, 0, 3.4, 5.0, ZB, 'ladrillo', BRICK);
  caja(0.25, X0, 0, 4.5, 2.2, 11.8, 'ladrillo', BRICK);

  // Wedge between the oblique facade and the main body
  cuad([X0, YS, 0], [X0, YS, 2.9], [X0, YP, 2.9], [X0, YP, 0], 'ladrillo', BRICK);
  cuad([X1, YS, 2.5], [X1, YS, 2.9], [X1, YP, 2.9], [X1, YP, 2.5], 'ladrillo', BRICK);
  cuad([X0, YS, 0], [X1, YS, 2.5], [X1, YS, 4.3], [X0, YS, 4.3], 'liso', 0x202123);
  cuad([X0, YR, 0], [X1, YR, 2.5], [X1, YR, 2.9], [X0, YR, 2.9], 'concreto', 0x85827c);

  // ---------- Facade grid ----------
  const W = 2.7, PASO = 3.56, U0 = 0.95, H = 2.42, PISO = 2.9, Y0 = 4.42;
  const b0 = U0 + 3 * PASO, b1 = b0 + W;
  muro(0, b0, YS, YP, 0, 'ladrillo', BRICK);
  muro(b1, L, YS, YP, 0, 'ladrillo', BRICK);
  muro(b0, b1, YS, Y0, 0, 'ladrillo', BRICK);
  for (let j = 0; j < 6; j++) {
    const y = Y0 + j * PISO + H;
    muro(b0, b1, y, j < 5 ? y + PISO - H : YP, 0, 'ladrillo', BRICK);
  }
  // Soldier course along the lower edge
  muro(0, L, YS, YS + 0.24, -0.015, 'ladrillo', BRICK2);

  const marco = (a, b, y0, y1) => {
    const g = 0.09, s = -0.16;
    bloque(a, a + g, y0, y1, s, 0, 'metal', NEGRO, true);
    bloque(b - g, b, y0, y1, s, 0, 'metal', NEGRO, true);
    bloque(a + g, b - g, y0, y0 + g, s, 0, 'metal', NEGRO, true);
    bloque(a + g, b - g, y1 - g, y1, s, 0, 'metal', NEGRO, true);
  };

  // g: glazed fraction, v: mullions [position, width], p: opaque panel
  const tipos = [
    { g: [0, 0.66], v: [[0.33, 0.05], [0.66, 0.08]], p: [0.66, 1] },
    { g: [0, 1], v: [[0.13, 0.05], [0.58, 0.15], [0.78, 0.05]] },
    { g: [0, 1], v: [[0.42, 0.05], [0.8, 0.12]] },
    null,
    { g: [0, 1], v: [[0.18, 0.05], [0.37, 0.15], [0.52, 0.05]] },
    { g: [0.33, 1], v: [[0.33, 0.08], [0.46, 0.05]], p: [0, 0.33] }
  ];
  const altos = [0xc2cacb, 0x909ca1, 0xaeb9bb];
  const bajos = [0x9aa5a8, 0x6d7a80, 0xb4bdbe];

  for (let i = 0; i < 6; i++) {
    const a = U0 + i * PASO, b = a + W;
    for (let j = 0; j < 6; j++) {
      const y0 = Y0 + j * PISO, y1 = y0 + H;
      marco(a, b, y0, y1);
      const t = tipos[i];
      if (t) {
        const k = (i * 2 + j * 3 + (i * j) % 2) % 3;
        const g0 = a + t.g[0] * W, g1 = a + t.g[1] * W, ym = y0 + 0.93;
        muro(g0, g1, ym, y1, -0.02, 'vidrio', altos[k]);
        muro(g0, g1, y0, ym, -0.02, 'vidrio', bajos[(k + j) % 3]);
        bloque(g0, g1, ym - 0.03, ym + 0.03, -0.07, -0.02, 'metal', NEGRO, true);
        for (const m of t.v) {
          const c = a + m[0] * W;
          bloque(c - m[1] / 2, c + m[1] / 2, y0 + 0.05, y1 - 0.05, -0.09, -0.02, 'metal', NEGRO, false);
        }
        if (t.p) {
          const p0 = a + t.p[0] * W, p1 = a + t.p[1] * W;
          muro(p0, p1, y0, y1, -0.05, 'metal', PANEL);
          for (let n = 1; n < 6; n++) {
            const c = p0 + (p1 - p0) * n / 6;
            muro(c - 0.012, c + 0.012, y0 + 0.09, y1 - 0.09, -0.06, 'liso', 0x111214);
          }
        }
        if (i === 2) {
          // Narrow ventilation louvre at the right edge
          const r0 = a + 0.89 * W, r1 = b - 0.08;
          muro(r0, r1, y0 + 0.09, ym, -0.05, 'metal', PANEL);
          for (let n = 0; n < 6; n++) {
            const ry = y0 + 0.17 + n * 0.12;
            muro(r0, r1, ry, ry + 0.035, -0.06, 'metal', 0x474a4e);
          }
        }
      } else {
        // Recessed balcony
        const D = 1.25;
        plano(a, b, 0, D, y0, 'concreto', 0x8b8780);
        plano(a, b, 0, D, y1, 'liso', 0xc9c8c4);
        lado(a, 0, D, y0, y1, 'ladrillo', BRICK);
        lado(b, 0, D, y0, y1, 'ladrillo', BRICK);
        muro(a, b, y0, y1, D, 'liso', 0xb9b7b2);
        muro(a + 0.15, b - 0.1, y0, y1 - 0.3, D - 0.03, 'vidrio', 0x59656b);
        muro(a + 0.1, b - 0.05, y1 - 0.38, y1 - 0.28, D - 0.06, 'metal', NEGRO);
        for (const f of [0.05, 0.36, 0.64, 0.96]) {
          const c = a + f * W;
          muro(c - 0.04, c + 0.04, y0, y1 - 0.3, D - 0.06, 'metal', NEGRO);
        }
        bloque(a + 0.09, b - 0.09, y0 + 0.05, y0 + 0.24, 0.0, 0.18, 'ladrillo', BRICK2, true);
        if (j === 0) {
          bloque(a + 0.09, b - 0.09, y0 + 0.24, y0 + 1.0, 0.02, 0.16, 'liso', 0x2c5636, true);
          for (let n = 0; n < 12; n++) {
            const c = a + 0.1 + n * 0.208;
            bloque(c, c + 0.2, y0 + 0.93, y0 + 1.03 + (n % 3) * 0.03, -0.02, 0.18, 'liso', n % 2 ? 0x8fa062 : 0x6f8a4c, true);
          }
        } else {
          muro(a + 0.09, b - 0.09, y0 + 0.24, y0 + 1.02, 0.06, 'vidrio', 0xa9b8bd);
          bloque(a + 0.09, b - 0.09, y0 + 1.02, y0 + 1.06, 0.04, 0.09, 'metal', NEGRO, true);
          for (const f of [0.35, 0.66])
            muro(a + f * W - 0.012, a + f * W + 0.012, y0 + 0.24, y0 + 1.02, 0.05, 'metal', 0x6d787c);
        }
      }
    }
  }

  // ---------- Recessed ground floor ----------
  const G = 1.6, GE = 22.4;
  muro(0.2, GE, 0, YS, G, 'liso', OSCURO);
  cuad(P(0.2, 0, G), [X0, 0, 4.3], [X0, YS, 4.3], P(0.2, YS, G), 'liso', OSCURO);
  cuad(P(GE, 0, G), [X1, 0, 4.3], [X1, YS, 4.3], P(GE, YS, G), 'liso', OSCURO);
  const lamas = (u0, u1, paso, c1, c2) => {
    const n = Math.floor((u1 - u0) / paso);
    for (let k = 0; k < n; k++) {
      const u = u0 + (k + 0.25) * (u1 - u0) / n;
      bloque(u, u + 0.14, 0, YS, G - 0.25, G, 'metal', k % 3 === 1 ? c2 : c1, false);
    }
  };
  // Glazing behind the left screen
  muro(0.6, 5.9, 0.9, 3.2, G - 0.02, 'vidrio', 0x2c3436);
  lamas(0.2, 6.0, 0.29, OXIDO2, 0x2f2220);
  bloque(6.0, 6.9, 0, YS, G - 0.3, G, 'liso', 0x222427, false);
  // Corten panel with the horse-head logo
  bloque(6.9, 9.7, 0, YS, G - 0.2, G, 'metal', CORTEN, false);
  muro(8.29, 8.31, 0, YS, G - 0.21, 'liso', 0x3c2119);
  const caballo = (q) => cuad(
    ...q.map(e => P(7.55 + e[0], 1.15 + e[1], G - 0.24)), 'liso', 0x0c0c0d);
  caballo([[0.0, 0.62], [0.22, 0.48], [0.62, 0.8], [0.5, 1.3]]);
  caballo([[0.5, 1.3], [0.62, 0.8], [1.1, 0.75], [0.95, 1.55]]);
  caballo([[0.62, 1.38], [0.8, 1.45], [0.78, 1.8], [0.66, 1.62]]);
  caballo([[0.86, 1.5], [1.02, 1.5], [1.08, 1.82], [0.92, 1.68]]);
  caballo([[0.62, 0.82], [0.55, 0.3], [1.0, 0.0], [1.1, 0.8]]);
  caballo([[0.95, 1.55], [1.0, 0.0], [1.42, 0.45], [1.35, 1.2]]);
  // Glass entrance
  muro(9.7, 11.3, 0, 3.4, G - 0.05, 'vidrio', 0x46525a);
  for (const u of [9.7, 10.46, 11.22])
    bloque(u, u + 0.08, 0, 3.4, G - 0.14, G, 'metal', NEGRO, false);
  bloque(9.7, 11.3, 2.45, 2.54, G - 0.14, G, 'metal', NEGRO, true);
  bloque(9.7, 11.3, 3.36, YS, G - 0.14, G, 'metal', NEGRO, true);
  muro(9.8, 11.2, 1.0, 1.1, G - 0.07, 'liso', 0xb8c0c2);
  muro(9.8, 11.2, 1.25, 1.3, G - 0.07, 'liso', 0xb8c0c2);
  for (const u of [10.36, 10.6])
    bloque(u, u + 0.04, 0.8, 1.7, G - 0.18, G - 0.05, 'metal', 0xb0b4b6, true);
  bloque(11.3, 12.0, 0, YS, G - 0.3, G, 'liso', 0x222427, false);
  muro(11.5, 11.8, 2.75, 3.05, G - 0.32, 'metal', 0x6f7275);
  // Right screen and garage gate
  lamas(12.0, 17.4, 0.28, OXIDO, OXIDO2);
  bloque(17.36, 17.44, 0, YS, G - 0.28, G, 'metal', NEGRO, false);
  lamas(17.45, 21.4, 0.3, 0x5a3429, OXIDO);
  bloque(17.45, 21.4, 3.45, YS, G - 0.28, G, 'metal', NEGRO, true);
  muro(18.8, 19.15, 1.95, 2.2, G - 0.27, 'liso', 0xc9b93a);
  bloque(21.4, GE, 0, YS, G - 0.3, G, 'liso', 0x25272a, false);
  // Brick planters attached to the ground floor
  for (const q of [[1.0, 2.9], [4.4, 6.5], [12.6, 16.0]]) {
    bloque(q[0], q[1], 0, 0.85, 0.35, G - 0.2, 'ladrillo', BRICK2, true);
    plano(q[0] + 0.1, q[1] - 0.1, 0.45, G - 0.25, 0.87, 'liso', 0x3f5a2c);
    muro(q[0] + 0.25, q[1] - 0.6, 0.2, 0.6, 0.33, 'metal', NEGRO);
    for (let n = 0; n < 3; n++)
      muro(q[0] + 0.28, q[1] - 0.63, 0.27 + n * 0.11, 0.31 + n * 0.11, 0.32, 'metal', 0x4a4d50);
  }

  // ---------- Side screens of rust-coloured slats ----------
  for (let k = 0; k < 12; k++) {
    const x = 0.35 + k * 0.29;
    caja(x, x + 0.14, 0, 5.4, 1.95, 2.2, 'metal', k % 3 ? OXIDO : OXIDO2);
  }
  caja(0.3, 3.85, 4.3, 4.42, 2.1, 2.24, 'metal', OXIDO2);
  for (let k = 0; k < 13; k++) {
    const x = 26.3 + k * 0.29;
    caja(x, x + 0.14, 0, 5.2, 4.78, 5.0, 'metal', k % 3 ? OXIDO : OXIDO2);
  }
  caja(26.25, 30.1, 3.2, 3.32, 4.9, 5.04, 'metal', OXIDO2);

  // ---------- Sides and back ----------
  const op = { vidrio: 0x8e9ba0, marco: NEGRO, grosor: 0.09, saliente: 0.12, nx: 3, ny: 2 };
  const chica = { vidrio: 0x7e8b90, marco: NEGRO, grosor: 0.08, saliente: 0.1, nx: 2, ny: 1 };
  for (let j = 0; j < 6; j++) {
    const y0 = Y0 + j * PISO, y1 = y0 + H;
    for (const z of [8.5, 13.2, 17.9, 22.6]) {
      ventana('der', z, z + 2.4, y0, y1, X1, op);
    }
    ventana('der', 26.8, 28.2, y0 + 0.9, y1, X1, chica);
    for (const z of [13.5, 18.5, 23.5]) {
      ventana('izq', z, z + 1.6, y0 + 0.9, y1, X0, chica);
    }
    for (let i = 0; i < 6; i++) {
      const a = X0 + 0.95 + i * 3.54;
      ventana('fondo', a, a + W, y0, y1, ZB, op);
      if (i === 2 || i === 3)
        baranda('fondo', a, a + W, y0, ZB + 0.14, { alto: 1.0, color: NEGRO, vidrio: 0xa9b8bd });
    }
  }
  for (let i = 0; i < 5; i++)
    ventana('fondo', 5.2 + i * 5, 8.2 + i * 5, 0.9, 3.0, 41.2, { ...op, saliente: 0.08 });

  // ---------- Parapet and roof ----------
  techo(X0 + 0.2, X1 - 0.2, 2.95, ZB - 0.2, YR + 0.02, 'concreto', 0x85827c);
  muro(0.1, L - 0.1, YR, YP, 0.2, 'ladrillo', BRICK);
  bloque(0, L, YP - 0.02, YP + 0.07, -0.04, 0.24, 'metal', NEGRO, true);
  caja(X0, X0 + 0.2, YR, YP, 0.3, ZB, 'ladrillo', BRICK);
  caja(X1 - 0.2, X1, YR, YP, 2.75, ZB, 'ladrillo', BRICK);
  caja(X0 + 0.2, X1 - 0.2, YR, YP, ZB - 0.2, ZB, 'ladrillo', BRICK);
  caja(X0, X0 + 0.24, YP, YP + 0.07, 0.3, ZB, 'metal', NEGRO);
  caja(X1 - 0.24, X1, YP, YP + 0.07, 2.75, ZB, 'metal', NEGRO);
  caja(X0 + 0.24, X1 - 0.24, YP, YP + 0.07, ZB - 0.24, ZB, 'metal', NEGRO);
  // Lift and stair core, set back out of street view
  caja(12.2, 17.6, YR, 24.4, 14, 20, 'ladrillo', BRICK);
  caja(12.1, 17.7, 24.4, 24.5, 13.9, 20.1, 'concreto', 0x77746e);
  pano('frente', 13, 13.95, YR + 0.02, 24.0, 13.98, 'metal', NEGRO);
  ventana('frente', 14.8, 16.8, 22.9, 23.9, 14, chica);
  for (let k = 0; k < 3; k++) {
    caja(7 + k * 1.7, 8.1 + k * 1.7, YR, YR + 0.9, 23, 24.1, 'metal', 0x9a9d9e);
    caja(20 + k * 1.6, 21 + k * 1.6, YR, YR + 0.35, 10, 12, 'metal', 0x5f6568);
    techo(20.08 + k * 1.6, 20.92 + k * 1.6, 10.08, 11.92, YR + 0.37, 'vidrio', 0x8fa0a6);
  }
  // Low roofs
  techo(4.0, 30.05, 30.1, 41.1, YS + 0.02, 'concreto', 0x8d8a83);
  techo(26.3, 30.05, 5.1, 29.9, 3.42, 'concreto', 0x8d8a83);
  techo(0.35, 3.85, 2.3, 11.7, 4.52, 'concreto', 0x8d8a83);
}
