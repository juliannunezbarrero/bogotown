export const medidas = { ancho: 10.0, fondo: 14.2, alto: 11.66 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2a2e, NEGRO2 = 0x1d1c20, MORADO = 0x7d4089, MORADO2 = 0x643070;
  const LINEA = 0x70407c, VIDRIO = 0x2a3442, MARCO = 0x6a5c4e, GRIS = 0x8b8780;
  const ACERO = 0x26262a, LETRA = 0xc4c6ca;

  // ---------- main volumes ----------
  caja(0, 10, 2.75, 8.55, 0.4, 14.1, 'concreto', GRIS);
  caja(0, 10, 2.75, 8.8, 0, 0.4, 'liso', NEGRO);
  caja(0, 2.85, 0, 2.75, 1.6, 14.1, 'concreto', GRIS);
  caja(2.85, 10, 0, 2.75, 0.5, 14.1, 'concreto', GRIS);
  // ground floor piers
  caja(0, 0.4, 0, 2.75, 0, 1.6, 'liso', NEGRO);
  caja(2.85, 3.0, 0, 2.75, 0.05, 0.5, 'liso', NEGRO2);
  caja(8.3, 8.45, 0, 2.75, 0.1, 0.5, 'liso', NEGRO2);
  caja(9.72, 10, 0, 2.75, 0, 0.5, 'liso', NEGRO);

  // ---------- roof ----------
  techo(0.15, 9.85, 0.4, 13.95, 8.57, 'concreto', 0x77736c);
  caja(0, 0.15, 8.55, 8.8, 0.4, 14.1, 'concreto', GRIS);
  caja(9.85, 10, 8.55, 8.8, 0.4, 14.1, 'concreto', GRIS);
  caja(0.15, 9.85, 8.55, 8.8, 13.95, 14.1, 'concreto', GRIS);
  caja(6.2, 9.0, 8.55, 10.7, 9.4, 12.6, 'concreto', 0x9a958c);
  caja(6.1, 9.1, 10.7, 10.82, 9.3, 12.7, 'concreto', 0x74706a);
  pano('izq', 10.3, 11.2, 8.58, 10.5, 6.18, 'metal', 0x55565a);
  caja(1.6, 3.8, 8.55, 8.85, 6.5, 8.7, 'metal', 0x66686c);
  techo(1.7, 3.7, 6.6, 8.6, 8.87, 'vidrio', 0x53646e);

  // ---------- projecting window bays ----------
  // moulding with chamfered corners
  function moldura(x0, x1, y0, y1, d, ch, color){
    const p = [[x0, 0], [x0 + ch, -d], [x1 - ch, -d], [x1, 0]];
    for (let i = 0; i < 3; i++) {
      const a = p[i], b = p[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'liso', color);
    }
    for (const y of [y0, y1])
      cuad([p[0][0], y, p[0][1]], [p[1][0], y, p[1][1]], [p[2][0], y, p[2][1]], [p[3][0], y, p[3][1]], 'liso', color);
  }
  const bahias = [[0.4, 3.05], [3.7, 6.35], [7.0, 9.65]];
  for (const [a, b] of bahias) {
    caja(a, b, 3.8, 8.02, -0.4, 0, 'liso', NEGRO2);
    ventana('frente', a + 0.02, b - 0.02, 3.86, 8.0, -0.4, {vidrio: VIDRIO, marco: MARCO, grosor: 0.07, saliente: 0.05, nx: 2, ny: 4});
    ventana('izq', -0.37, -0.03, 3.86, 8.0, a, {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.03, nx: 1, ny: 4});
    ventana('der', -0.37, -0.03, 3.86, 8.0, b, {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.03, nx: 1, ny: 4});
    // crown
    moldura(a - 0.05, b + 0.05, 8.0, 8.13, 0.54, 0.16, MORADO2);
    moldura(a - 0.1, b + 0.1, 8.13, 8.27, 0.6, 0.18, MORADO);
    // stepped sill
    moldura(a - 0.17, b + 0.17, 3.68, 3.84, 0.7, 0.2, MORADO);
    moldura(a - 0.1, b + 0.1, 3.54, 3.68, 0.58, 0.2, MORADO2);
    moldura(a - 0.02, b + 0.02, 3.4, 3.54, 0.46, 0.2, MORADO);
  }
  // dark louvred boxes between the bays
  for (const x of [3.13, 6.43]) {
    caja(x, x + 0.4, 6.0, 7.9, -0.25, 0, 'metal', NEGRO2);
    for (let k = 0; k < 9; k++)
      caja(x + 0.03, x + 0.37, 6.1 + k * 0.2, 6.15 + k * 0.2, -0.29, -0.25, 'metal', 0x48423e);
  }

  // ---------- purple line decoration ----------
  function linea(x0, y0, x1, y1){
    const L = Math.hypot(x1 - x0, y1 - y0), g = 0.022;
    const nx = -(y1 - y0) / L * g, ny = (x1 - x0) / L * g, z = -0.012;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', LINEA);
  }
  for (const l of [
    [0.1, 8.3, 0.55, 8.74], [1.6, 8.3, 2.1, 8.74], [2.1, 8.74, 2.75, 8.3],
    [3.05, 8.3, 3.4, 8.74], [3.4, 8.74, 3.75, 8.3], [4.6, 8.3, 5.05, 8.74],
    [5.05, 8.74, 5.7, 8.3], [6.35, 8.3, 6.75, 8.74], [6.75, 8.74, 7.1, 8.3],
    [8.0, 8.3, 8.5, 8.74], [8.5, 8.74, 9.3, 8.3], [9.6, 8.3, 9.9, 8.7],
    [3.12, 5.8, 3.6, 5.2], [3.6, 5.2, 3.15, 4.5], [3.15, 4.5, 3.6, 4.0],
    [6.42, 5.0, 6.9, 5.8], [6.42, 5.0, 6.9, 4.4], [6.9, 4.4, 6.5, 3.95],
    [0.06, 4.2, 0.34, 5.0], [0.34, 5.0, 0.06, 5.8], [0.06, 6.6, 0.34, 7.4],
    [9.72, 4.1, 9.95, 4.9], [9.95, 4.9, 9.72, 5.7], [9.72, 6.6, 9.95, 7.3],
    [0.2, 2.85, 0.75, 3.35], [3.1, 3.3, 3.5, 3.75], [6.45, 3.75, 6.85, 3.3],
    [8.95, 2.85, 9.4, 3.35], [9.4, 3.35, 9.9, 2.85]
  ]) linea(l[0], l[1], l[2], l[3]);

  // ---------- signs on the fascia ----------
  caja(0, 10, 2.72, 2.78, -0.05, 0.1, 'metal', NEGRO2);
  aviso('frente', 1.15, 8.85, 2.83, 3.33, -0.025, 'WWW.TAURETCOMPUTADORES.COM', {fondo: NEGRO, tinta: 0xf2f2f2});
  caja(0.4, 2.85, 2.42, 2.75, 0.06, 0.16, 'liso', NEGRO2);
  aviso('frente', 0.45, 2.8, 2.45, 2.7, 0.045, 'ATENCIÓN A CLIENTES', {fondo: NEGRO2, tinta: 0xd8d8d8});

  // ---------- ground floor ----------
  // recessed customer entrance
  pano('der', 0.16, 1.58, 0, 2.72, 0.41, 'liso', NEGRO2);
  pano('izq', 0.5, 1.58, 0, 2.72, 2.84, 'liso', NEGRO2);
  ventana('frente', 0.42, 2.83, 0.05, 2.6, 1.6, {vidrio: 0x1c2026, marco: 0x232326, grosor: 0.08, nx: 3, ny: 1});
  caja(2.3, 2.8, 0, 0.8, 0.9, 1.35, 'liso', 0xc9c7c2);
  // glazed shopfront
  caja(3.0, 8.3, 0, 0.16, 0.4, 0.5, 'liso', NEGRO2);
  ventana('frente', 3.0, 8.3, 0.16, 2.68, 0.5, {vidrio: 0x222930, marco: 0x202024, grosor: 0.07, nx: 4, ny: 1});
  // purple door
  pano('frente', 8.45, 9.72, 0, 2.75, 0.485, 'liso', NEGRO2);
  caja(8.52, 9.66, 0, 2.38, 0.42, 0.5, 'metal', 0x6f2f80);
  caja(8.6, 9.58, 0.08, 2.3, 0.395, 0.42, 'metal', 0x803b92);
  caja(8.66, 8.72, 0.95, 1.25, 0.34, 0.4, 'metal', 0x2a2a2c);
  caja(8.92, 9.24, 2.48, 2.64, 0.42, 0.5, 'liso', 0x3f9a4c);

  // ---------- rooftop sign structure ----------
  const X0 = 0.2, X1 = 9.1, N = 8, paso = (X1 - X0 - 0.07) / N;
  for (let i = 0; i <= N; i++) {
    const x = X0 + i * paso;
    caja(x, x + 0.07, 8.8, 11.6, 0.1, 0.17, 'metal', ACERO);
    if (i % 2 === 0) {
      cuad([x, 11.5, 0.15], [x + 0.07, 11.5, 0.15], [x + 0.07, 8.56, 2.1], [x, 8.56, 2.1], 'metal', ACERO);
      caja(x, x + 0.06, 10.1, 10.16, 0.15, 1.1, 'metal', ACERO);
    }
  }
  for (const y of [8.95, 9.9, 10.35, 10.85, 11.54])
    caja(X0, X1, y, y + 0.06, 0.1, 0.16, 'metal', ACERO);
  // diagonal bracing in the frame plane
  for (const i of [0, 5, 7]) {
    const x = X0 + i * paso;
    cuad([x, 8.95, 0.13], [x + 0.06, 8.95, 0.13], [x + paso + 0.06, 9.95, 0.13], [x + paso, 9.95, 0.13], 'metal', ACERO);
  }
  // small floodlights
  for (const x of [4.0, 8.1]) caja(x, x + 0.22, 9.0, 9.12, -0.05, 0.1, 'metal', 0xb58a3c);
  caja(3.98, 4.2, 11.42, 11.56, -0.06, 0.1, 'metal', 0x1c1c1e);

  // faceted animal-head shield
  const P = [[1.25, 10.65], [2.25, 11.25], [2.75, 10.95], [3.45, 10.95], [3.3, 10.1], [2.25, 9.0], [1.4, 9.7], [2.5, 9.975]];
  function escudo(s, z, c1, c2, c3){
    const q = i => [2.3 + (P[i][0] - 2.3) * s, 10.15 + (P[i][1] - 10.15) * s, z];
    cuad(q(6), q(0), q(1), q(2), 'liso', c1);
    cuad(q(2), q(3), q(4), q(5), 'liso', c2);
    cuad(q(6), q(2), q(7), q(5), 'liso', c3);
  }
  escudo(1, 0.085, 0x5a3a72, 0x5a3a72, 0x5a3a72);
  escudo(0.9, 0.06, 0x4b4a55, 0x3a3942, 0x55545f);
  function trazo(x0, y0, x1, y1, g, color){
    cuad([x0, y0, 0.04], [x1, y1, 0.04], [x1, y1 + g, 0.04], [x0, y0 + g, 0.04], 'liso', color);
  }
  for (let k = 0; k < 3; k++) {
    trazo(1.52, 10.35 - k * 0.27, 2.2, 10.1 - k * 0.27, 0.06, 0x7b4c96);
    trazo(2.2, 10.1 - k * 0.27, 2.95 - k * 0.12, 10.45 - k * 0.27, 0.06, 0x7b4c96);
  }
  trazo(2.65, 10.68, 3.05, 10.75, 0.06, 0xa9a8b2);

  // raised block letters fixed to the rails
  const F = {
    T: ['111', '010', '010', '010', '010'],
    A: ['111', '101', '111', '101', '101'],
    U: ['101', '101', '101', '101', '111'],
    R: ['111', '101', '111', '110', '101'],
    E: ['111', '100', '111', '100', '111'],
    C: ['111', '100', '100', '100', '111'],
    O: ['111', '101', '101', '101', '111'],
    M: ['11111', '10101', '10101', '10101', '10101'],
    P: ['111', '101', '111', '100', '100'],
    D: ['110', '101', '101', '101', '110'],
    S: ['111', '100', '111', '001', '111']
  };
  function letras(txt, x, y, pw, ph, z0, z1, color){
    const e = 0.006;
    for (const ch of txt) {
      const f = F[ch], w = f[0].length;
      for (let r = 0; r < 5; r++) {
        let c = 0;
        while (c < w) {
          if (f[r][c] !== '1') { c++; continue; }
          let d = c;
          while (d < w && f[r][d] === '1') d++;
          caja(x + c * pw - e, x + d * pw + e, y + (4 - r) * ph - e, y + (5 - r) * ph + e, z0, z1, 'metal', color);
          c = d;
        }
      }
      x += (w + 1) * pw;
    }
  }
  letras('TAURET', 3.65, 10.13, 0.198, 0.112, -0.02, 0.105, LETRA);
  letras('COMPUTADORES', 4.2, 9.79, 0.0745, 0.052, 0.02, 0.105, 0xa9abb0);

  // ---------- rear facade ----------
  for (const y of [3.7, 6.3])
    rejilla(0.6, 9.4, y, y + 1.5, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 14.1, {vidrio: 0x46525a, marco: 0x77777a, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
    }, {margenX: 0.4, margenY: 0});
  pano('fondo', 1.0, 2.0, 0, 2.2, 14.12, 'metal', 0x4c4d52);
  ventana('fondo', 4.0, 6.4, 1.1, 2.3, 14.1, {vidrio: 0x46525a, marco: 0x77777a, saliente: 0.05, nx: 3, ny: 1});
}
