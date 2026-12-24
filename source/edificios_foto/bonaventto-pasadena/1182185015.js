export const medidas = { ancho: 12.1, fondo: 19.1, alto: 6.42 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LILA = 0x9d92c4, LILA_OSC = 0x8579ad, LILA_CL = 0xaba1cd;
  const BLANCO = 0xd9d8d6, MARCO = 0xe4e2e6, GRIS = 0x8b8c8e;
  const VINILO = 0x1d1b26, VINO = 0x6b2036, NEGRO = 0x25262a;
  const NARANJA = 0xe59a2c, MORADO = 0x7d4a9c, ROSA = 0xc2477f;
  const X0 = 0.1, X1 = 11.8, ZF = 12.65;

  // ---------- Main volumes ----------
  // Ground floor, slightly recessed below the upper storey
  caja(X0, X1, 0, 2.8, 0.6, ZF, 'liso', BLANCO);
  // Projecting upper storey
  caja(X0, X1, 2.8, 5.7, 0, ZF, 'liso', LILA);
  cuad([X0, 2.8, 0], [X1, 2.8, 0], [X1, 2.8, 0.6], [X0, 2.8, 0.6], 'liso', LILA_OSC);
  // End walls of the ground floor
  caja(X0, X0 + 0.25, 0, 2.8, 0, 0.6, 'liso', LILA);
  caja(X1 - 0.25, X1, 0, 2.8, 0, 0.6, 'liso', LILA);
  // Rear wing on the right-hand side
  caja(8.35, X1, 0, 5.4, ZF, 18.95, 'liso', BLANCO);
  techo(8.35, X1, ZF, 18.95, 5.42, 'concreto', GRIS);
  caja(8.35, X1, 5.4, 5.6, 18.8, 18.95, 'liso', BLANCO);
  caja(8.35, 8.5, 5.4, 5.6, ZF, 18.8, 'liso', BLANCO);
  caja(X1 - 0.15, X1, 5.4, 5.6, ZF, 18.8, 'liso', BLANCO);

  // ---------- Top fascia and coping ----------
  caja(X0, X1, 5.55, 5.94, -0.3, 0.25, 'liso', LILA_CL);
  cuad([X0, 5.55, -0.3], [X1, 5.55, -0.3], [X1, 5.55, 0], [X0, 5.55, 0], 'liso', LILA_OSC);
  caja(X0, X1, 5.94, 6.0, -0.36, 0.3, 'concreto', GRIS);

  // ---------- Low pitched fibre-cement roof ----------
  const ZR = 6.4, YR = 6.38, YA = 5.72;
  inclinado(X0, X1, YA, 0.25, YR, ZR, 'concreto', 0x85837e);
  inclinado(X0, X1, YR, ZR, YA, ZF, 'concreto', 0x85837e);
  for (const x of [X0, X1]) {
    cuad([x, 5.68, 0.25], [x, 5.68, ZF], [x, YR, ZR + 0.02], [x, YR, ZR - 0.02], 'liso', LILA_OSC);
  }
  caja(X0, X1, YR - 0.06, YR + 0.03, ZR - 0.12, ZR + 0.12, 'concreto', 0x74726e);
  caja(X0, X1, 5.55, 5.74, ZF - 0.12, ZF, 'liso', BLANCO);

  // ---------- Upper storey: three wide windows ----------
  const W = [[1.35, 4.15], [4.95, 7.75], [8.55, 11.35]];
  const YB = 3.85, YT = 5.35, ZV = -0.05;
  const franja = (xa, ya, xb, yb, g, col) =>
    cuad([xa, ya, ZV], [xb, yb, ZV], [xb, yb + g, ZV], [xa, ya + g, ZV], 'liso', col);
  for (const [a, b] of W) {
    ventana('frente', a, b, YB, YT, 0, { vidrio: VINILO, marco: MARCO, grosor: 0.08, saliente: 0.07 });
    // Narrow side lights
    caja(a + 0.4, a + 0.47, YB, YT, -0.07, 0, 'metal', MARCO);
    caja(b - 0.47, b - 0.4, YB, YT, -0.07, 0, 'metal', MARCO);
    // Sill
    caja(a - 0.06, b + 0.06, YB - 0.08, YB, -0.11, 0, 'liso', LILA_CL);
  }

  // Left window graphics
  {
    const a = W[0][0];
    franja(a + 0.5, 4.75, a + 0.95, 5.15, 0.1, NARANJA);
    franja(a + 1.35, 3.95, a + 2.3, 4.8, 0.12, NARANJA);
    franja(a + 1.7, 3.95, a + 2.3, 4.48, 0.1, ROSA);
    franja(a + 0.5, 4.0, a + 0.9, 4.36, 0.1, MORADO);
    aviso('frente', a + 0.65, a + 1.95, 4.72, 4.98, -0.06, 'IMPACTO', { fondo: VINILO, tinta: 0xf0eff2 });
    aviso('frente', a + 0.65, a + 1.95, 4.46, 4.7, -0.06, 'SOSTENIBLE', { fondo: VINILO, tinta: 0xf0eff2 });
  }
  // Centre window: logo and name
  {
    const a = W[1][0], c = a + 1.4, L = 0xf4f4f6;
    franja(a + 0.5, 4.8, a + 0.95, 5.15, 0.09, MORADO);
    franja(a + 1.65, 3.95, a + 2.3, 4.5, 0.13, NARANJA);
    franja(a + 1.95, 3.95, a + 2.3, 4.25, 0.09, ROSA);
    // Three-stroke slanted emblem
    cuad([c - 0.2, 4.9, ZV], [c + 0.2, 4.98, ZV], [c + 0.34, 5.12, ZV], [c - 0.06, 5.05, ZV], 'liso', L);
    cuad([c - 0.27, 4.74, ZV], [c + 0.1, 4.81, ZV], [c + 0.21, 4.93, ZV], [c - 0.18, 4.87, ZV], 'liso', L);
    cuad([c - 0.32, 4.58, ZV], [c - 0.12, 4.62, ZV], [c - 0.05, 4.76, ZV], [c - 0.26, 4.71, ZV], 'liso', L);
    aviso('frente', c - 0.62, c + 0.62, 4.26, 4.52, -0.06, 'Emprender', { fondo: VINILO, tinta: L });
    aviso('frente', c - 0.5, c + 0.5, 4.12, 4.23, -0.06, 'Impulsamos Desarrollo', { fondo: VINILO, tinta: 0xc9c8d0 });
  }
  // Right window: slogan and diagonal ribbons
  {
    const a = W[2][0];
    franja(a + 0.5, 4.55, a + 1.2, 5.17, 0.11, NARANJA);
    franja(a + 0.5, 4.3, a + 0.8, 4.56, 0.1, NARANJA);
    franja(a + 0.85, 4.95, a + 1.1, 5.17, 0.08, MORADO);
    franja(a + 1.8, 3.95, a + 2.3, 4.42, 0.11, MORADO);
    franja(a + 2.02, 3.95, a + 2.3, 4.2, 0.09, NARANJA);
    const T = [['IMPACTO', 0.95, 2.25, 4.93, 5.17], ['SOSTENIBLE', 0.85, 2.15, 4.7, 4.91],
               ['RESPUESTA', 0.65, 1.95, 4.4, 4.66], ['ÁGIL', 0.65, 1.4, 4.1, 4.38]];
    for (const [t, p, q, y0, y1] of T) {
      aviso('frente', a + p, a + q, y0, y1, -0.06, t, { fondo: VINILO, tinta: 0xf0eff2 });
    }
  }

  // ---------- Ground floor ----------
  // Maroon canopy band beneath the upper storey
  caja(0.5, 11.4, 2.42, 2.8, -0.15, 0.6, 'liso', VINO);
  cuad([0.5, 2.42, -0.15], [11.4, 2.42, -0.15], [11.4, 2.42, 0.6], [0.5, 2.42, 0.6], 'liso', 0x4c1828);
  ventana('frente', 1.2, 4.3, 0.85, 2.3, 0.6, { vidrio: 0x2a3138, marco: MARCO, nx: 3 });
  ventana('frente', 8.2, 11.1, 0.85, 2.3, 0.6, { vidrio: 0x2a3138, marco: MARCO, nx: 3 });
  caja(1.1, 4.4, 0.77, 0.85, 0.48, 0.6, 'liso', LILA_CL);
  caja(8.1, 11.2, 0.77, 0.85, 0.48, 0.6, 'liso', LILA_CL);
  // Glazed entrance
  ventana('frente', 5.2, 7.3, 0.12, 2.35, 0.6, { vidrio: 0x20262c, marco: NEGRO, nx: 2 });
  caja(6.12, 6.16, 0.95, 1.4, 0.48, 0.6, 'metal', 0xb8babd);
  caja(6.34, 6.38, 0.95, 1.4, 0.48, 0.6, 'metal', 0xb8babd);
  caja(5.0, 7.5, 0, 0.12, 0.1, 0.6, 'concreto', 0x9a9994);
  // Plinths
  caja(0.35, 5.0, 0, 0.3, 0.55, 0.6, 'liso', LILA_OSC);
  caja(7.5, 11.55, 0, 0.3, 0.55, 0.6, 'liso', LILA_OSC);

  // ---------- Rear elevations ----------
  pano('fondo', X0, 8.35, 2.8, 5.55, ZF + 0.01, 'liso', BLANCO);
  for (const [a, b] of [[1.0, 3.2], [4.8, 7.0]]) {
    ventana('fondo', a, b, 3.8, 5.1, ZF + 0.01, { vidrio: 0x2b333a, marco: MARCO, nx: 2 });
  }
  ventana('fondo', 1.0, 3.2, 0.9, 2.2, ZF, { vidrio: 0x2b333a, marco: MARCO, nx: 2 });
  ventana('fondo', 4.8, 7.0, 0.05, 2.25, ZF, { vidrio: 0x2b333a, marco: MARCO, nx: 2 });
  ventana('fondo', 9.1, 11.0, 0.9, 2.2, 18.95, { vidrio: 0x2b333a, marco: MARCO, nx: 2 });
  ventana('fondo', 9.1, 11.0, 3.6, 4.8, 18.95, { vidrio: 0x2b333a, marco: MARCO, nx: 2 });
  for (const y of [0.9, 3.6]) {
    ventana('izq', 14.6, 16.8, y, y + 1.25, 8.35, { vidrio: 0x2b333a, marco: MARCO, nx: 2 });
  }
}
