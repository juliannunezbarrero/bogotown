export const medidas = { ancho: 20, fondo: 33.8, alto: 21.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xb4734f, B2 = 0xa06243, B3 = 0xc08460, N = 0x25262a, V = 0x5d6f7a, VO = 0x343d44;
  const G = 0x8c8a85, C = 0xb0aaa0, VE = 0x4c6632, FL = 0xa8485a;
  const L = 0.15, R = 19.85, Z = 33.65;
  const pisos = [4.8, 7.4, 10.0, 12.6, 15.2];
  const mu = (x0, x1, y0, y1, z0, z1, c) => caja(x0, x1, y0, y1, z0, z1, 'ladrillo', c || B);
  const w = (cara, a0, a1, y0, y1, p, nx, ny, vid) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: vid || V, marco: N, nx: nx || 1, ny: ny || 1 });

  // ===== MASSING =====
  mu(1.6, R, 0, 18, 1.8, 32.4);
  // front left block, flying over the entrance
  mu(L, 7.6, 4.8, 18, 0, 3.5);
  mu(L, 1.2, 0, 4.8, 0, 3.5);
  mu(1.2, 1.6, 0, 4.8, 1.8, 3.5);
  // slightly recessed strip beside the flue
  mu(7.6, 9.7, 4.8, 19.2, 0.4, 1.8);
  mu(8.9, 9.7, 0, 4.8, 0.4, 1.8);
  // front right block
  mu(15.5, R, 0, 18, 0, 1.8);
  // left side blocks
  mu(L, 1.6, 4.8, 18, 8, 15.9);
  mu(0.45, 1.6, 0, 18.6, 15.9, 21);
  mu(L, 1.6, 0, 18, 27, Z);
  mu(L, 0.6, 1.6, 4.8, 8, 8.5);
  mu(L, 0.6, 1.6, 4.8, 11.9, 12.4);
  mu(L, 1.6, 0, 1.6, 3.5, 15.9);
  mu(L, 1.6, 0, 1.6, 21, 27);
  // back blocks
  mu(1.6, 7, 0, 18, 32.4, Z);
  mu(13, R, 0, 18, 32.4, Z);

  // ===== PARAPETS AND ROOF =====
  techo(1.8, 19.6, 2, 32.3, 18.03, 'concreto', G);
  mu(L, 7.6, 18, 19, 0, 0.22);
  mu(L, 0.37, 18, 19, 0.22, 3.5);
  mu(L, 1.8, 18, 19, 3.3, 3.5);
  mu(7.4, 7.6, 18, 19, 0.22, 1.8);
  mu(15.5, R, 18, 19.7, 0, 0.22);
  mu(15.5, 15.72, 18, 19.7, 0.22, 4);
  mu(R - 0.22, R, 18, 19.7, 0.22, 4);
  mu(R - 0.22, R, 18, 18.9, 4, Z);
  mu(1.6, 1.8, 18, 18.7, 3.5, 8);
  mu(1.6, 1.8, 18, 18.7, 21, 27);
  mu(L, 0.37, 18, 19, 27, Z);
  mu(L, 1.8, 18, 19, 27, 27.2);
  mu(0.37, 7, 18, 19, Z - 0.22, Z);
  mu(13, R - 0.22, 18, 19, Z - 0.22, Z);
  mu(7, 13, 18, 18.9, 32.2, 32.4);
  mu(13.4, 15.5, 18, 18.6, 1.8, 2);
  // copings
  caja(L, 7.6, 19, 19.06, 0, 0.24, 'concreto', B2);
  caja(15.5, R, 19.7, 19.76, 0, 0.24, 'concreto', B2);
  // roof railings
  baranda('frente', 0.2, 7.55, 19.06, 0.1, { alto: 0.65, color: N, cada: 0.9 });
  baranda('izq', 0.1, 3.4, 19, 0.25, { alto: 0.7, color: N, cada: 0.9 });
  baranda('frente', 15.6, 19.75, 19.76, 0.1, { alto: 0.75, color: N, cada: 0.35 });
  baranda('izq', 0.1, 3.9, 19.7, 15.6, { alto: 0.8, color: N, cada: 0.35 });
  baranda('izq', 27.1, 33.5, 19, 0.25, { alto: 0.6, color: N, cada: 0.9 });

  // penthouse
  mu(3.6, 16, 18, 20.6, 8, 24, B);
  caja(3.45, 16.15, 20.6, 20.75, 7.85, 24.15, 'concreto', 0x55565a);
  mu(9.9, 13.2, 18, 19.9, 3.4, 8);
  caja(9.8, 13.3, 19.9, 20, 3.3, 8, 'metal', N);
  rejilla(4.2, 9.4, 18.6, 20.3, 2, 1, (a, b, c, d) => w('frente', a, b, c, d, 8, 3, 1), { margenX: 0.2, margenY: 0 });
  w('frente', 13.6, 15.7, 18.2, 20.3, 8, 2, 1);
  rejilla(17, 23.5, 18.7, 20.2, 2, 1, (a, b, c, d) => w('izq', a, b, c, d, 3.6, 2, 1), { margenX: 0.4, margenY: 0 });
  rejilla(4.2, 15.4, 18.7, 20.2, 4, 1, (a, b, c, d) => w('fondo', a, b, c, d, 24, 2, 1), { margenX: 0.4, margenY: 0 });

  // sloped greenhouse on the main facade
  inclinado(9.9, 13.2, 18, 1.8, 19.9, 3.4, 'vidrio', 0x9fb0b4);
  for (const x of [9.9, 13.2])
    cuad([x, 18, 1.8], [x, 19.9, 3.4], [x, 19.88, 3.42], [x, 18, 3.42], 'vidrio', 0x7f9298);
  for (let i = 0; i <= 5; i++) {
    const x = 9.9 + i * 0.648;
    inclinado(x, x + 0.06, 18.02, 1.75, 19.95, 3.36, 'metal', N);
  }
  caja(9.8, 13.3, 17.88, 18.03, 1.7, 1.9, 'metal', N);
  // dark terrace canopy beside it
  cuad([13.2, 19.5, 2.4], [15.5, 19.2, 2.4], [15.5, 19.6, 6], [13.2, 19.9, 6], 'metal', 0x3b3632);
  caja(15.42, 15.5, 18, 19.25, 2.4, 2.5, 'metal', N);
  caja(15.42, 15.5, 18, 19.6, 5.9, 6, 'metal', N);

  // sloped glass on the left side
  cuad([0.4, 18, 8.4], [0.4, 18, 15.6], [3.6, 20.6, 15.6], [3.6, 20.6, 8.4], 'vidrio', 0x8d9da3);
  for (const z of [8.4, 15.6])
    cuad([0.4, 18, z], [3.6, 20.6, z], [3.6, 18.01, z], [3.5, 18, z], 'ladrillo', B2);
  for (let i = 0; i <= 6; i++) {
    const z = 8.4 + i * 1.18;
    cuad([0.37, 18.05, z], [0.37, 18.05, z + 0.1], [3.57, 20.65, z + 0.1], [3.57, 20.65, z], 'metal', N);
  }
  mu(L, 0.4, 18, 18.3, 8, 15.9);

  // flues and duct
  caja(9.7, 10, 2, 20.7, 0.85, 1.15, 'metal', N);
  caja(9.64, 10.06, 20.7, 20.8, 0.79, 1.21, 'metal', N);
  caja(12.95, 13.4, 15.2, 19.7, 1.45, 1.8, 'metal', N);
  caja(0.17, 0.45, 1, 20.6, 16.2, 16.48, 'metal', N);
  mu(16.6, 17.8, 18, 21.1, 14, 15.4, B2);

  // ===== MAIN FACADE, UPPER FLOORS =====
  caja(L, 7.6, 4.8, 5.08, -0.04, 0, 'ladrillo', B3);
  pisos.forEach((y, k) => {
    // left block: pair of small windows and one large
    w('frente', 3.65, 4.15, y + 1.75, y + 2.3, 0);
    w('frente', 4.35, 4.85, y + 1.75, y + 2.3, 0);
    w('frente', 5.5, 7.0, y + 0.9, y + 2.3, 0, 2, 2);
    // recessed strip
    w('frente', 8.0, 8.45, y + 1.75, y + 2.3, 0.4);
    w('frente', 8.75, 9.2, y + 1.75, y + 2.3, 0.4);
    // right block
    w('frente', 17.0, 18.6, y + 0.9, y + 2.3, 0, 2, 2);
    // recess behind the balcony
    w('frente', 10.3, 12.8, y + 0.05, y + 2.3, 1.8, 3, 1, VO);
    w('frente', 13.9, 15.1, y + 0.9, y + 2.2, 1.8, 2, 1);
    // projecting balcony with chamfered left end
    const a = y - 0.3, b = y + 0.75;
    caja(9.72, 15.5, a, y, 0.4, 1.8, 'concreto', C);
    caja(10.5, 15.5, a, y, -0.6, 0.4, 'concreto', C);
    mu(10.5, 15.5, a, b, -0.75, -0.58);
    cuad([9.72, a, 0.4], [10.5, a, -0.75], [10.5, b, -0.75], [9.72, b, 0.4], 'ladrillo', B2);
    cuad([9.72, a, 0.4], [10.5, a, -0.75], [10.52, a, -0.6], [10.52, a, 0.4], 'concreto', C);
    cuad([9.72, y, 0.4], [10.5, y, -0.75], [10.52, y, -0.6], [10.52, y, 0.4], 'concreto', C);
    mu(15.35, 15.5, a, b, -0.6, 0);
    baranda('frente', 10.5, 15.45, b, -0.67, { alto: 0.3, color: N, cada: 1.2 });
  });

  // ===== GROUND FLOOR =====
  // stairs and brick planters
  for (let i = 0; i < 10; i++)
    caja(0.95, 2.95, i * 0.2, (i + 1) * 0.2, -1.5 + i * 0.3, 1.8, 'concreto', 0xa58a76);
  mu(L, 0.95, 0, 1.3, -1.35, -0.7);
  mu(L, 0.95, 0, 2.1, -0.7, 0);
  mu(2.95, 5.4, 0, 1.1, -1.35, -0.6);
  mu(2.95, 5.4, 0, 2, -0.6, 1.8);
  mu(2.95, 5.4, 2, 2.6, -0.6, -0.4);
  caja(0.25, 0.85, 1.3, 1.55, -1.25, -0.75, 'liso', VE);
  caja(3.05, 5.3, 1.1, 1.4, -1.25, -0.7, 'liso', VE);
  caja(3.3, 4.6, 1.4, 1.48, -1.15, -0.8, 'liso', FL);
  baranda('der', -0.55, 1.5, 2, 3.0, { alto: 0.85, color: N, cada: 0.5 });
  // glazed lobby, pillar and side door
  w('frente', 1.3, 3.65, 2.02, 4.65, 1.8, 3, 1, VO);
  mu(3.75, 4.1, 2, 4.8, 0.1, 0.5);
  w('frente', 4.15, 5.35, 2.02, 4.6, 1.8, 2, 1, 0x23292d);
  mu(5.4, 5.65, 0, 4.8, 0.1, 1.8);
  aviso('frente', 0.27, 1.1, 3.95, 4.4, -0.03, '84-90', { fondo: B, tinta: 0x3a2a22 });
  pano('frente', 0.27, 1.1, 3.93, 4.42, -0.01, 'ladrillo', B2);
  // garage entrance below
  pano('frente', 5.75, 8.8, 0, 2.4, 1.77, 'metal', 0x2b2c2e);
  for (let i = 0; i < 7; i++)
    caja(5.75, 8.8, 0.3 + i * 0.3, 0.34 + i * 0.3, 1.72, 1.8, 'metal', 0x44464a);
  caja(5.65, 8.9, 2.4, 2.65, 1.3, 1.8, 'concreto', C);
  w('frente', 6.2, 8.3, 3.1, 4.4, 1.8, 3, 1, VO);
  // raised terrace with long planter
  mu(8.9, R, 0, 1.9, -1.3, 0.4);
  mu(9.7, 15.5, 0, 1.9, 0.4, 1.8);
  mu(8.9, R, 1.9, 2.25, -1.3, -1.12);
  caja(8.86, R, 2.25, 2.32, -1.34, -1.08, 'concreto', B2);
  caja(9.1, 19.6, 1.9, 2.4, -1.05, -0.8, 'liso', VE);
  for (let i = 0; i < 9; i++)
    caja(9.3 + i * 1.15, 9.8 + i * 1.15, 2.4, 2.52, -1.03, -0.84, 'liso', i % 3 ? FL : 0x6b7d3a);
  w('frente', 10.4, 12.9, 2, 4.2, 1.8, 3, 1, VO);
  w('frente', 13.8, 15.1, 2.8, 4.2, 1.8, 2, 1);
  w('frente', 16.8, 18.7, 2.7, 4.2, 0, 3, 1);
  for (let i = 0; i < 9; i++)
    caja(16.9 + i * 0.21, 16.93 + i * 0.21, 2.7, 4.2, -0.1, 0, 'metal', 0xd0d0cc);

  // ===== LEFT SIDE (park) =====
  w('izq', 0.4, 1.5, 2.6, 4.3, L, 2, 1, VO);
  w('izq', 1.9, 3.1, 2.6, 4.3, L, 2, 1, VO);
  pisos.forEach((y) => {
    w('izq', 8.9, 15.1, y + 0.8, y + 2.25, L, 5, 1, VO);
    w('izq', 17.3, 17.85, y + 1.5, y + 2.2, 0.45);
    w('izq', 18.3, 18.85, y + 1.5, y + 2.2, 0.45);
    w('izq', 29.6, 31.4, y + 0.8, y + 2.25, L, 2, 2);
    for (const [a, b] of [[3.5, 8], [21, 27]]) {
      caja(0.3, 1.6, y - 0.3, y, a, b, 'concreto', C);
      mu(L, 0.32, y - 0.3, y + 0.75, a, b);
      baranda('izq', a + 0.05, b - 0.05, y + 0.75, 0.23, { alto: 0.3, color: N, cada: 1.2 });
      w('izq', a + 0.6, b - 0.8, y + 0.05, y + 2.2, 1.6, 3, 1, VO);
    }
  });
  w('izq', 4.1, 7.4, 1.75, 4.2, 1.6, 3, 1, VO);
  w('izq', 8.7, 11.7, 1.75, 4.4, 1.6, 3, 1, VO);
  w('izq', 12.6, 15.6, 1.75, 4.4, 1.6, 3, 1, VO);
  w('izq', 21.6, 26.2, 1.75, 4.2, 1.6, 4, 1, VO);
  w('izq', 29.6, 31.4, 2.4, 4, L, 2, 2);

  // ===== BACK =====
  [2.0].concat(pisos).forEach((y, k) => {
    w('fondo', 1.6, 3.2, y + 0.8, y + 2.2, Z, 2, 2);
    w('fondo', 4.6, 6.2, y + 0.8, y + 2.2, Z, 2, 2);
    w('fondo', 14, 15.6, y + 0.8, y + 2.2, Z, 2, 2);
    w('fondo', 17.2, 18.8, y + 0.8, y + 2.2, Z, 2, 2);
    w('fondo', 7.6, 12.4, y + 0.05, y + 2.2, 32.4, 4, 1, VO);
    if (k) {
      caja(7, 13, y - 0.3, y, 32.4, 33.5, 'concreto', C);
      mu(7, 13, y - 0.3, y + 0.8, 33.35, 33.52);
    }
  });

  // ===== RIGHT SIDE (mostly blank party wall) =====
  pisos.forEach((y) => {
    w('der', 11, 11.6, y + 1.5, y + 2.2, R);
    w('der', 12.1, 12.7, y + 1.5, y + 2.2, R);
    w('der', 22, 23.5, y + 0.9, y + 2.2, R, 2, 1);
  });
}
