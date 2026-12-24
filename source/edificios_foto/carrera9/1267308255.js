export const medidas = { ancho: 27.3, fondo: 20.4, alto: 20.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 27.3;
  const BRICK = 0x94644f, BRICK_L = 0xa98270, STONE = 0xcfc4aa, CREAM = 0xcbc3b0;
  const CONC = 0xc4bfb2, DARK = 0x2b2826, METAL = 0x2e3032, WHITE = 0xd9d9d4;
  const WOOD = 0x9a6240, WOOD_D = 0x7d4c30, BEAM = 0x8d7a68, ORANGE = 0xb87848;
  const GLASS = 0x8fa5a3, GLASS_D = 0x46504f;
  const G = 3.0, P = 2.9, B = 1.1, N = 5;
  const TOP = G + P * N; // 17.5

  // vertical round column
  const columna = (cx, cz, r, y0, y1, color) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'concreto', color);
    }
  };

  // wide timber handrail with thin steel rails below
  const pasamanos = (a0, a1, y, h, color) => {
    caja(a0 - 0.04, a1 + 0.04, y + h, y + h + 0.13, 0.03, 0.15, 'liso', color);
    caja(a0 - 0.04, a1 + 0.04, y + h * 0.35, y + h * 0.35 + 0.03, 0.08, 0.11, 'metal', METAL);
    caja(a0 - 0.04, a1 + 0.04, y + h * 0.7, y + h * 0.7 + 0.03, 0.08, 0.11, 'metal', METAL);
    const n = Math.max(2, Math.round((a1 - a0) / 1.2));
    for (let i = 0; i <= n; i++) {
      const x = a0 + 0.03 + (a1 - a0 - 0.06) * i / n;
      caja(x - 0.02, x + 0.02, y - 0.02, y + h + 0.02, 0.075, 0.115, 'metal', METAL);
    }
  };

  // ---------- main volumes ----------
  caja(0.06, W - 0.06, 0, G, 0.8, 20.2, 'liso', 0x8c857a);
  caja(0.06, W - 0.06, G, TOP, 2.0, 20.2, 'liso', CREAM);

  // facade bays
  const piers = [[0.06, 0.4], [7.5, 9.1], [13.7, 15.4], [20.0, 21.3], [26.7, W - 0.06]];
  const winBays = [[9.1, 13.7], [15.4, 20.0]];
  const LB = [0.4, 7.5], RB = [21.3, 26.7];
  const tones = [0xd3c8ae, 0xc8bb9c, 0xd9d0ba, 0xcabfa6, 0xc2b18e, 0xd6ccb5, 0xcdc2aa];

  for (const [a, b] of piers) caja(a, b, G, TOP, 0.12, 2.0, 'concreto', STONE);
  for (const [a, b] of winBays) caja(a, b, G, TOP, 0.32, 2.0, 'liso', CREAM);

  for (let k = 0; k < N; k++) {
    const b = G + P * k, y0 = b + B, y1 = b + P;

    // brick band and slab
    caja(0, W, b, y0, 0, 0.2, 'ladrillo', BRICK);
    caja(0.06, W - 0.06, b, b + 0.3, 0.2, 2.0, 'liso', 0xbdb9b0);
    for (let j = 1; j < 5; j++) {
      const y = b + B * j / 5;
      caja(0, W, y - 0.008, y + 0.008, -0.012, 0.02, 'liso', BRICK_L);
    }
    caja(0, W, y0, y0 + 0.03, -0.02, 0.2, 'liso', 0x7c5545);

    // bands along sides and back
    caja(0, 0.08, b, y0, 0.2, 20.2, 'ladrillo', BRICK);
    caja(W - 0.08, W, b, y0, 0.2, 20.2, 'ladrillo', BRICK);
    caja(0, W, b, y0, 20.18, 20.35, 'ladrillo', BRICK);

    // stone cladding on the piers
    piers.forEach(([a, c], pi) => {
      const nx = c - a > 1 ? 3 : 1;
      rejilla(a, c, y0 + 0.03, y1, nx, 5, (p0, p1, q0, q1, i, j) => {
        pano('frente', p0, p1, q0, q1, 0.11, 'concreto', tones[(i * 3 + j * 5 + k * 2 + pi * 4 + i * j) % 7]);
      }, { margenX: 0.008, margenY: 0.008 });
    });

    // window bays
    for (const [a, c] of winBays) {
      ventana('frente', a + 0.05, c - 0.05, y0 + 0.03, y1 - 0.03, 0.32,
        { vidrio: k % 2 ? 0x86a09a : GLASS, marco: WHITE, nx: 4, ny: 1, grosor: 0.07 });
      pasamanos(a, c, y0 + 0.03, 0.42, BEAM);
    }

    // left balcony
    ventana('frente', LB[0] + 0.9, LB[1] - 0.1, b + 0.32, y1 - 0.25, 2.0,
      { vidrio: GLASS_D, marco: 0xb9b8b2, nx: 5, ny: 1 });
    pano('frente', LB[0], LB[1], y1 - 0.2, y1, 1.98, 'ladrillo', 0x7c5140);
    columna(5.7, 1.0, 0.27, b + 0.3, y1, CONC);
    pasamanos(LB[0], LB[1], y0 + 0.03, 0.42, BEAM);

    // right balcony (glazed at the top floor)
    if (k < N - 1) {
      ventana('frente', RB[0] + 0.1, RB[1] - 0.5, b + 0.32, y1 - 0.25, 2.0,
        { vidrio: GLASS_D, marco: 0xb9b8b2, nx: 4, ny: 1 });
      pano('frente', RB[0], RB[1], y1 - 0.2, y1, 1.98, 'ladrillo', 0x7c5140);
      pasamanos(RB[0], RB[1], y0 + 0.03, 0.42, k < 2 ? ORANGE : BEAM);
    } else {
      caja(RB[0], RB[1], b + 0.3, y1, 0.5, 2.0, 'liso', CREAM);
      ventana('frente', RB[0] + 0.05, RB[1] - 0.05, y0 + 0.03, y1 - 0.03, 0.5,
        { vidrio: GLASS, marco: WHITE, nx: 5, ny: 1 });
      pasamanos(RB[0], RB[1], y0 + 0.03, 0.42, BEAM);
    }

    // side windows
    for (const z of [5.2, 10.2, 15.2]) {
      ventana('izq', z, z + 1.5, y0 + 0.05, y1 - 0.15, 0.06, { vidrio: GLASS, marco: WHITE, nx: 2, ny: 1, saliente: 0.04 });
      ventana('der', z, z + 1.5, y0 + 0.05, y1 - 0.15, W - 0.06, { vidrio: GLASS, marco: WHITE, nx: 2, ny: 1, saliente: 0.04 });
    }
    // rear windows
    rejilla(0.8, W - 0.8, y0 + 0.03, y1 - 0.05, 5, 1, (a0, a1, q0, q1) => {
      ventana('fondo', a0, a1, q0, q1, 20.2, { vidrio: GLASS, marco: WHITE, nx: 4, ny: 1 });
    }, { margenX: 0.6, margenY: 0 });
  }

  // ---------- ground floor ----------
  caja(0.06, 0.4, 0, G, 0.12, 0.8, 'concreto', CONC);
  caja(W - 0.2, W - 0.06, 0, G, 0.12, 0.8, 'concreto', STONE);
  pano('frente', 0.4, 19.9, 0, G, 0.79, 'liso', DARK);
  // brick base and pale sill
  caja(0.4, 13.2, 0, 0.18, 0.45, 0.8, 'ladrillo', BRICK);
  caja(0.4, 13.2, 0.18, 0.26, 0.6, 0.8, 'liso', WHITE);
  caja(15.35, 19.4, 0, 0.12, 0.45, 0.8, 'ladrillo', BRICK);
  caja(15.35, 19.4, 0.12, 0.2, 0.6, 0.8, 'liso', WHITE);
  // large shopfront-style panes
  ventana('frente', 0.45, 5.6, 0.26, 2.92, 0.78, { vidrio: 0x39403f, marco: 0x8f8f8a, nx: 2, ny: 1, grosor: 0.05 });
  ventana('frente', 5.8, 13.1, 0.26, 2.92, 0.78, { vidrio: 0x39403f, marco: 0x8f8f8a, nx: 2, ny: 1, grosor: 0.05 });
  ventana('frente', 15.4, 19.4, 0.2, 2.92, 0.78, { vidrio: 0x39403f, marco: 0x55524e, nx: 2, ny: 1, grosor: 0.05 });
  // round columns
  for (const x of [5.7, 13.15, 19.6]) columna(x, 0.42, 0.28, 0, G, CONC);

  // glass-block entrance door
  caja(13.45, 15.35, 0, 2.95, 0.6, 0.8, 'metal', 0x35302b);
  rejilla(13.55, 14.98, 0.15, 2.8, 6, 11, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.585, 'vidrio', 0x7f8a88);
  }, { margenX: 0.025, margenY: 0.025 });
  caja(15.12, 15.17, 0.65, 1.95, 0.5, 0.62, 'metal', 0xd2d2cf);

  // building number
  aviso('frente', 13.8, 16.7, G + 0.32, G + 0.84, -0.03, 'No. 96-49', { fondo: BRICK, tinta: 0x33251f });

  // timber garage gates
  pano('frente', 19.9, W - 0.2, 0, G, 0.785, 'liso', 0x241b16);
  caja(19.9, W - 0.2, 2.82, G, 0.5, 0.8, 'liso', WOOD_D);
  for (const [a, c] of [[19.95, 23.48], [23.56, 27.08]]) {
    caja(a, c, 0.06, 0.42, 0.55, 0.7, 'liso', WOOD);
    caja(a, c, 2.55, 2.82, 0.55, 0.7, 'liso', WOOD);
    caja(a, a + 0.07, 0.06, 2.82, 0.53, 0.8, 'metal', 0x4a3a30);
    caja(c - 0.07, c, 0.06, 2.82, 0.53, 0.8, 'metal', 0x4a3a30);
    const n = 16;
    for (let i = 0; i < n; i++) {
      const y = 0.48 + i * (2.07 / n);
      caja(a + 0.05, c - 0.05, y, y + 0.07, 0.57, 0.64, 'liso', i % 3 ? WOOD : 0xa66d48);
    }
    for (const t of [0.3, 0.68]) {
      const x = a + (c - a) * t;
      caja(x - 0.17, x + 0.17, 0.4, 2.57, 0.6, 0.7, 'liso', 0x8d573a);
    }
  }

  // ground-floor side and rear openings
  for (const z of [6, 12]) {
    ventana('izq', z, z + 1.6, 1.4, 2.6, 0.06, { vidrio: GLASS_D, marco: WHITE, nx: 2, ny: 1, saliente: 0.04 });
  }
  rejilla(0.8, W - 0.8, 0.3, 2.7, 5, 1, (a0, a1, q0, q1) => {
    ventana('fondo', a0, a1, q0, q1, 20.2, { vidrio: GLASS_D, marco: WHITE, nx: 3, ny: 1 });
  }, { margenX: 0.7, margenY: 0 });

  // ---------- roof ----------
  caja(0, W, TOP, TOP + 0.35, 0, 20.4, 'concreto', 0xc9c4b7);
  techo(0.25, W - 0.25, 0.25, 20.15, TOP + 0.37, 'concreto', 0x8f8b83);
  const R = TOP + 0.35, H = TOP + 0.85;
  caja(0, W, R, H, 0, 0.25, 'concreto', 0xc9c4b7);
  caja(0, W, R, H, 20.15, 20.4, 'concreto', 0xc9c4b7);
  caja(0, 0.25, R, H, 0.25, 20.15, 'concreto', 0xc9c4b7);
  caja(W - 0.25, W, R, H, 0.25, 20.15, 'concreto', 0xc9c4b7);
  caja(0, W, H, H + 0.05, 0, 0.3, 'liso', 0xa9a59b);

  // stone chimneys with square vents
  for (const x of [8.3, 14.55, 20.65]) {
    caja(x - 0.55, x + 0.55, R, 19.3, 0.9, 2.1, 'concreto', 0xbfb298);
    caja(x - 0.72, x + 0.72, 19.3, 19.42, 0.73, 2.27, 'concreto', 0xa89d86);
    caja(x - 0.63, x + 0.63, 19.42, 20.6, 0.82, 2.18, 'concreto', 0xc7bba1);
    caja(x - 0.68, x + 0.68, 20.6, 20.7, 0.77, 2.23, 'concreto', 0xaea38c);
    pano('frente', x - 0.2, x + 0.2, 19.85, 20.25, 0.805, 'liso', DARK);
    pano('fondo', x - 0.2, x + 0.2, 19.85, 20.25, 2.195, 'liso', DARK);
    pano('izq', 1.3, 1.7, 19.85, 20.25, x - 0.645, 'liso', DARK);
    pano('der', 1.3, 1.7, 19.85, 20.25, x + 0.645, 'liso', DARK);
  }

  // stair and lift housing, set well back
  caja(11.2, 16.2, R, 20.2, 10.5, 15.0, 'liso', 0xbdb5a3);
  caja(11.05, 16.35, 20.2, 20.35, 10.35, 15.15, 'concreto', 0xa7a196);
  caja(12.0, 12.95, R, 19.95, 10.45, 10.55, 'metal', 0x5a5a58);
  ventana('frente', 13.7, 15.4, 18.9, 19.7, 10.5, { vidrio: GLASS, marco: WHITE, nx: 2, ny: 1 });
}
