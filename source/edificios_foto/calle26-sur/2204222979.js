export const medidas = { ancho: 85.4, fondo: 70.6, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe7e8eb, W2 = 0xdadce0, TOP = 0xc9ccd0, ROOF = 0x9a9c9e;
  const G = 0x4f8c8e, GD = 0x2c4548, F = 0xcfd5d6, DK = 0x2b3134, BLUE = 0x1b378c, WH = 0xf4f5f7;

  // roof finish plus parapets on the chosen sides
  const cubierta = (x0, x1, z0, z1, y, h, lados) => {
    const t = 0.25;
    techo(x0, x1, z0, z1, y + 0.02, 'concreto', ROOF);
    if (lados.includes('f')) caja(x0, x1, y, y + h, z0, z0 + t, 'liso', W);
    if (lados.includes('b')) caja(x0, x1, y, y + h, z1 - t, z1, 'liso', W);
    if (lados.includes('i')) caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'liso', W);
    if (lados.includes('d')) caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'liso', W);
  };
  // evenly spaced window groups
  const fila = (cara, a0, a1, y0, y1, p, n, hueco, nx) => {
    const paso = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      ventana(cara, a0 + i * paso + hueco / 2, a0 + (i + 1) * paso - hueco / 2, y0, y1, p, { vidrio: G, marco: F, nx: nx, ny: 1 });
  };

  // ---------- LEFT SINGLE-STOREY BLOCK ----------
  caja(0.3, 9.6, 0, 4.9, 0.2, 19.7, 'liso', W);
  cubierta(0.3, 9.6, 0.2, 19.7, 4.9, 0.3, 'fbid');
  caja(15.3, 25.1, 0, 4.9, 0.2, 19.7, 'liso', W);
  cubierta(15.3, 25.1, 0.2, 19.7, 4.9, 0.3, 'fbid');
  caja(9.6, 15.3, 0, 4.2, 1.2, 19.7, 'liso', W);
  techo(9.6, 15.3, 1.2, 19.7, 4.22, 'concreto', ROOF);
  caja(9.6, 15.3, 3.75, 4.65, 0.8, 1.25, 'liso', W);
  cuad([9.6, 3.74, 0.8], [15.3, 3.74, 0.8], [15.3, 3.74, 1.2], [9.6, 3.74, 1.2], 'liso', W2);
  ventana('frente', 9.75, 12.7, 0.5, 3.7, 1.2, { vidrio: G, marco: F, nx: 3, ny: 2 });
  ventana('frente', 13.05, 15.15, 0.5, 3.7, 1.2, { vidrio: G, marco: F, nx: 2, ny: 2 });
  caja(12.72, 13.03, 0, 3.75, 0.95, 1.25, 'liso', W);
  ventana('der', 1.6, 4.4, 0.4, 3.6, 25.1, { vidrio: G, marco: F, nx: 2, ny: 2 });
  fila('izq', 3, 18, 1.2, 3.4, 0.3, 3, 1.4, 3);
  fila('fondo', 1.2, 15.2, 1.2, 3.4, 19.7, 3, 1.2, 3);

  // ---------- LOW REAR PARTS ----------
  caja(16.7, 25.1, 0, 4.2, 19.7, 27, 'liso', W);
  cubierta(16.7, 25.1, 19.7, 27, 4.2, 0.3, 'i');
  caja(7.4, 25.1, 0, 4.2, 27, 40.6, 'liso', W);
  cubierta(7.4, 25.1, 27, 40.6, 4.2, 0.3, 'ibf');
  caja(25.1, 48.8, 0, 4.2, 24, 40.6, 'liso', W);
  cubierta(25.1, 48.8, 24, 40.6, 4.2, 0.3, 'b');
  fila('fondo', 8.4, 47.8, 1, 3.2, 40.6, 7, 1.0, 3);
  fila('izq', 28, 40, 1, 3.2, 7.4, 2, 1.0, 3);

  // ---------- CENTRAL GROUND FLOOR ----------
  caja(25.1, 55.5, 0, 3.3, 8.6, 24, 'liso', W);
  caja(55.5, 67.1, 0, 3.3, 12, 24, 'liso', W2);
  caja(25.1, 67.1, 3.3, 4.2, 7.9, 24, 'liso', W);
  techo(25.1, 48.8, 7.9, 24, 4.22, 'concreto', ROOF);
  // continuous white band
  caja(25.1, 67.1, 3.15, 4.5, 7.6, 7.9, 'liso', W);
  cuad([25.1, 3.14, 7.6], [67.1, 3.14, 7.6], [67.1, 3.14, 7.9], [25.1, 3.14, 7.9], 'liso', W2);
  cuad([25.1, 3.28, 7.9], [67.1, 3.28, 7.9], [67.1, 3.28, 12], [25.1, 3.28, 12], 'liso', W2);
  // ground-floor windows and piers
  const bajos = [[27, 31.5], [32.7, 37.2], [38.4, 43], [44.2, 48.8], [49.7, 54.7]];
  for (const [a, b] of bajos) {
    ventana('frente', a, b, 0.6, 3.1, 8.6, { vidrio: G, marco: F, nx: 3, ny: 1 });
    caja(b + 0.2, b + 0.6, 0, 3.3, 8.05, 8.65, 'liso', W);
  }
  // recessed main entrance
  caja(61.1, 61.5, 0, 3.3, 8.0, 8.4, 'liso', W);
  caja(55.5, 67.1, 0, 0.15, 8.3, 12.05, 'concreto', 0xa9a59d);
  ventana('frente', 56, 59.6, 0.15, 3.0, 12, { vidrio: GD, marco: DK, nx: 3, ny: 1 });
  ventana('frente', 60, 63.2, 0.15, 3.0, 12, { vidrio: GD, marco: F, nx: 4, ny: 1 });
  ventana('frente', 63.6, 66.8, 0.15, 3.0, 12, { vidrio: GD, marco: DK, nx: 3, ny: 1 });

  // ---------- UPPER FLOOR ----------
  caja(48.8, 67.1, 4.2, 7.4, 8.6, 24, 'liso', W);
  techo(48.8, 67.1, 8.6, 24, 7.42, 'concreto', ROOF);
  // projecting front and left parapets
  caja(48.4, 67.1, 6.25, 7.8, 8.0, 8.8, 'liso', W);
  cuad([48.4, 6.24, 8.0], [67.1, 6.24, 8.0], [67.1, 6.24, 8.6], [48.4, 6.24, 8.6], 'liso', W2);
  caja(48.4, 49.0, 6.25, 7.8, 8.8, 45.1, 'liso', W);
  cuad([48.4, 6.24, 8.6], [48.8, 6.24, 8.6], [48.8, 6.24, 45.1], [48.4, 6.24, 45.1], 'liso', W2);
  const altos = [[50.5, 55.5], [56.1, 61.1], [61.7, 66.7]];
  for (const [a, b] of altos) {
    ventana('frente', a, a + 0.6, 4.55, 6.2, 8.6, { vidrio: GD, marco: DK, nx: 1, ny: 1 });
    ventana('frente', a + 0.65, b - 0.4, 4.55, 6.2, 8.6, { vidrio: G, marco: F, nx: 2, ny: 1 });
    pano('frente', b - 0.35, b, 4.55, 6.2, 8.57, 'liso', DK);
    caja(a - 0.45, a - 0.15, 4.2, 6.3, 8.15, 8.65, 'liso', W);
  }
  caja(48.8, 49.2, 4.2, 6.3, 8.15, 8.65, 'liso', W);
  fila('izq', 9.4, 40, 4.6, 6.15, 48.8, 6, 0.7, 3);

  // ---------- REAR TWO-STOREY BLOCK AND WING ----------
  caja(48.8, 85, 0, 7.4, 24, 45.2, 'liso', W);
  techo(48.8, 85, 24, 45.2, 7.42, 'concreto', ROOF);
  caja(60.2, 85, 7.4, 7.8, 44.95, 45.2, 'liso', W);
  caja(84.75, 85, 7.4, 7.8, 24, 44.95, 'liso', W);
  caja(48.9, 60.2, 0, 7.4, 45.2, 70.3, 'liso', W);
  cubierta(48.9, 60.2, 45.2, 70.3, 7.4, 0.4, 'bid');
  for (const y of [1.0, 4.55]) {
    fila('der', 25, 44.4, y, y + 1.65, 85, 4, 0.8, 3);
    fila('fondo', 61.2, 84.2, y, y + 1.65, 45.2, 4, 0.8, 3);
    fila('izq', 46, 69.6, y, y + 1.65, 48.9, 4, 0.8, 3);
    fila('der', 46, 69.6, y, y + 1.65, 60.2, 4, 0.8, 3);
    fila('fondo', 49.6, 59.6, y, y + 1.65, 70.3, 2, 0.8, 3);
  }

  // ---------- CEA BLOCK, oblique front ----------
  const X0 = 67.1, Z0 = 5.8, X1 = 85, Z1 = 0.3, H = 9.2, ZR = 5.85;
  const L = Math.sqrt((X1 - X0) * (X1 - X0) + (Z1 - Z0) * (Z1 - Z0));
  const dx = (X1 - X0) / L, dz = (Z1 - Z0) / L;
  const P = (u, y, o) => [X0 + dx * u + dz * o, y, Z0 + dz * u - dx * o];
  const Q = (u0, u1, y0, y1, o, mat, col) => cuad(P(u0, y0, o), P(u1, y0, o), P(u1, y1, o), P(u0, y1, o), mat, col);

  caja(X0, X1, 0, 8.8, ZR, 24, 'liso', W);
  techo(X0, X1, ZR, 24, 8.82, 'concreto', ROOF);
  Q(0, L, 0, H, 0, 'liso', W);
  cuad([X1, 0, Z1], [X1, 0, ZR], [X1, H, ZR], [X1, H, Z1], 'liso', W);
  cuad([X0, 0, Z0], [X0, 0, ZR], [X0, H, ZR], [X0, H, Z0], 'liso', W);
  cuad([X0, 8.82, Z0], [X1, 8.82, Z1], [X1, 8.82, ZR], [X0, 8.82, ZR], 'concreto', ROOF);
  // parapets and front coping
  caja(X0, X0 + 0.25, 8.8, H, ZR, 23.75, 'liso', W);
  caja(X1 - 0.25, X1, 8.8, H, ZR, 23.75, 'liso', W);
  caja(X0, X1, 8.8, H, 23.75, 24, 'liso', W);
  cuad([X0, H, Z0], [X1, H, Z1], [X1, H, Z1 + 0.27], [X0, H, Z0 + 0.27], 'liso', TOP);
  cuad([X0, 8.8, Z0 + 0.27], [X1, 8.8, Z1 + 0.27], [X1, H, Z1 + 0.27], [X0, H, Z0 + 0.27], 'liso', W);
  cuad([X1 - 0.25, H, Z1], [X1, H, Z1], [X1, H, ZR], [X1 - 0.25, H, ZR], 'liso', TOP);
  // facade joints
  Q(9.3, 9.33, 0, H, 0.015, 'liso', 0xc3c6cb);
  Q(14.0, 14.03, 0, H, 0.015, 'liso', 0xc3c6cb);
  Q(4.5, L, 0, 0.3, 0.015, 'concreto', 0xb4b6b8);
  // floodlights
  for (const u of [8.2, 9.9]) {
    Q(u - 0.2, u + 0.2, 7.6, 7.9, 0.12, 'metal', 0x4a4d50);
    cuad(P(u - 0.2, 7.9, 0), P(u + 0.2, 7.9, 0), P(u + 0.2, 7.9, 0.12), P(u - 0.2, 7.9, 0.12), 'metal', 0x6a6d70);
    cuad(P(u - 0.2, 7.6, 0), P(u - 0.2, 7.6, 0.12), P(u - 0.2, 7.9, 0.12), P(u - 0.2, 7.9, 0), 'metal', 0x4a4d50);
    cuad(P(u + 0.2, 7.6, 0), P(u + 0.2, 7.6, 0.12), P(u + 0.2, 7.9, 0.12), P(u + 0.2, 7.9, 0), 'metal', 0x4a4d50);
  }

  // ---------- BLUE CEA SIGN ----------
  Q(0, 4.5, 0.2, H, 0.04, 'liso', BLUE);
  const arco = (cu, cy, ru, ry, g0, g1, t) => {
    const n = 14;
    const pt = (i, s) => {
      const g = g0 + (g1 - g0) * i / n;
      const e = s * t * (0.25 + 0.75 * Math.sin(Math.PI * i / n));
      return P(cu + (ru - e) * Math.cos(g), cy + (ry - e) * Math.sin(g), 0.07);
    };
    for (let i = 0; i < n; i++) cuad(pt(i, 0), pt(i + 1, 0), pt(i + 1, 1), pt(i, 1), 'liso', WH);
  };
  arco(2.2, 6.6, 2.1, 2.45, Math.PI, Math.PI / 2, 0.16);
  arco(1.2, 4.1, 3.2, 1.75, -Math.PI / 2, 0, 0.24);
  // white oval
  const ne = 14;
  for (let i = 0; i < ne; i++) {
    const g0 = -Math.PI / 2 + Math.PI * i / ne, g1 = -Math.PI / 2 + Math.PI * (i + 1) / ne;
    const r0 = 1.5 * Math.cos(g0), r1 = 1.5 * Math.cos(g1);
    const y0 = 5.25 + 0.82 * Math.sin(g0), y1 = 5.25 + 0.82 * Math.sin(g1);
    cuad(P(2.1 - r0, y0, 0.07), P(2.1 + r0, y0, 0.07), P(2.1 + r1, y1, 0.07), P(2.1 - r1, y1, 0.07), 'liso', WH);
  }
  // stroke lettering that follows the oblique wall
  const letras = {
    C: [[1, 1, 0, 1], [0, 1, 0, 0], [0, 0, 1, 0]],
    E: [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0.5, 0.8, 0.5], [0, 0, 1, 0]],
    A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.2, 0.35, 0.8, 0.35]],
    N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]],
    T: [[0, 1, 1, 1], [0.5, 0, 0.5, 1]],
    R: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0.5], [1, 0.5, 0, 0.5], [0.4, 0.5, 1, 0]],
    O: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0], [1, 0, 0, 0]],
    D: [[0, 0, 0, 1], [0, 1, 0.7, 1], [0.7, 1, 1, 0.5], [1, 0.5, 0.7, 0], [0.7, 0, 0, 0]],
    S: [[1, 1, 0, 1], [0, 1, 0, 0.5], [0, 0.5, 1, 0.5], [1, 0.5, 1, 0], [1, 0, 0, 0]],
    U: [[0, 1, 0, 0], [0, 0, 1, 0], [1, 0, 1, 1]],
    I: [[0.5, 0, 0.5, 1]]
  };
  const texto = (s, uc, y, w, h, paso, t, col) => {
    const ini = uc - ((s.length - 1) * paso + w) / 2;
    for (let k = 0; k < s.length; k++) {
      const trazos = letras[s[k]];
      if (!trazos) continue;
      const u0 = ini + k * paso;
      for (const [a, b, c, d] of trazos) {
        const ua = u0 + a * w, ya = y + b * h, ub = u0 + c * w, yb = y + d * h;
        const l = Math.sqrt((ub - ua) * (ub - ua) + (yb - ya) * (yb - ya));
        const eu = (ub - ua) / l * t / 2, ey = (yb - ya) / l * t / 2;
        cuad(P(ua - eu - ey, ya - ey + eu, 0.1), P(ub + eu - ey, yb + ey + eu, 0.1),
             P(ub + eu + ey, yb + ey - eu, 0.1), P(ua - eu + ey, ya - ey - eu, 0.1), 'liso', col);
      }
    }
  };
  texto('CEA', 2.1, 4.86, 0.58, 0.78, 0.8, 0.17, BLUE);
  texto('CENTRO DE ESTUDIOS', 2.2, 3.85, 0.15, 0.26, 0.215, 0.045, WH);
  texto('AERONAUTICOS', 2.2, 3.4, 0.15, 0.26, 0.215, 0.045, WH);
  Q(1.6, 4.1, 6.62, 6.7, 0.07, 'liso', 0xc9cfdf);
  Q(3.0, 4.1, 6.42, 6.5, 0.07, 'liso', 0xc9cfdf);

  // ---------- SMALL ROOF ELEMENTS ----------
  const marcoTubo = (x0, x1, y0, y1, z) => {
    caja(x0, x0 + 0.07, y0, y1, z, z + 0.07, 'metal', 0xd5d8da);
    caja(x1 - 0.07, x1, y0, y1, z, z + 0.07, 'metal', 0xd5d8da);
    caja(x0, x1, y1 - 0.07, y1, z, z + 0.07, 'metal', 0xd5d8da);
  };
  marcoTubo(49.2, 50.9, 7.4, 8.7, 10);
  marcoTubo(49.2, 50.9, 7.4, 8.7, 11.6);
  marcoTubo(26.2, 27.2, 4.2, 5.7, 10);
  caja(54, 57, 7.4, 8.4, 28, 31, 'liso', W2);
  caja(70, 72.2, 7.4, 8.5, 32, 34, 'metal', 0xb4b8ba);
  caja(74, 76.2, 7.4, 8.5, 32, 34, 'metal', 0xb4b8ba);
  caja(59.3, 59.6, 7.8, 8.05, 8.2, 8.45, 'metal', 0x4a4d50);
}
