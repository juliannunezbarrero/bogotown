export const medidas = { ancho: 12.6, fondo: 24.8, alto: 15.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb09a66, BEIGE2 = 0xc2ad7b, BRICK = 0xa35f45, BRICKD = 0x8f4f39;
  const OLIVE = 0x76735e, WHITE = 0xe4e4de, ROOF = 0x5d5a55, GUT = 0xb9beba;
  const GLASS = 0x8fa0a8, DARK = 0x4a555b;
  const H = 2.6, N = 5, TOP = 13.0, ZB = 18.45, XL = 1.9, XR = 10.4;

  // ---------- main volumes ----------
  caja(XL, XR, 0, TOP, 0, ZB, 'liso', BEIGE);
  caja(1.6, XL + 0.05, 0, TOP, 6.2, 10.2, 'ladrillo', BRICK);

  // ---------- gutter / fascia and low hipped roof ----------
  caja(1.8, 10.6, TOP, TOP + 0.2, -0.2, 18.6, 'metal', GUT);
  caja(1.5, 1.85, TOP, TOP + 0.2, 6.15, 10.2, 'metal', GUT);
  const e = TOP + 0.2, r = 14.3;
  const A = [1.8, e, -0.2], B = [10.6, e, -0.2], C = [10.6, e, 18.6], D = [1.8, e, 18.6];
  const a = [6.1, r, 4.2], b = [6.3, r, 4.2], c = [6.3, r, 14.2], d = [6.1, r, 14.2];
  cuad(A, B, b, a, 'liso', ROOF);
  cuad(B, C, c, b, 'liso', ROOF);
  cuad(C, D, d, c, 'liso', ROOF);
  cuad(D, A, a, d, 'liso', ROOF);
  caja(6.05, 6.35, r - 0.12, r + 0.06, 4.1, 14.3, 'liso', 0x6b6660);

  // ---------- gable strips: brick jambs, olive panels, narrow windows ----------
  const strip = (cara, x0, first) => {
    const front = cara === 'frente';
    const y0 = first === 0 ? 0 : first * H + 0.55;
    const z = front ? [-0.06, 0.02] : [ZB - 0.02, ZB + 0.06];
    const p = front ? -0.03 : ZB + 0.03;
    caja(x0, x0 + 0.28, y0, 12.92, z[0], z[1], 'ladrillo', BRICK);
    caja(x0 + 0.8, x0 + 1.08, y0, 12.92, z[0], z[1], 'ladrillo', BRICK);
    caja(x0 + 0.28, x0 + 0.8, 12.66, 12.92, z[0], z[1], 'ladrillo', BRICK);
    pano(cara, x0 + 0.28, x0 + 0.8, y0, 12.66, p, 'liso', OLIVE);
    for (let i = first; i < N; i++) {
      ventana(cara, x0 + 0.29, x0 + 0.79, i * H + 0.75, i * H + 2.24, p,
        { vidrio: i === 1 ? DARK : (i === 3 ? 0x84987f : 0xa9b4b8), marco: WHITE, grosor: 0.05, saliente: 0.04 });
    }
  };
  strip('frente', 4.55, 0);
  strip('frente', 6.95, 0);
  strip('fondo', 4.3, 1);
  strip('fondo', 6.7, 1);

  // ---------- right (long) facade ----------
  const brickR = (z0, z1) => caja(XR - 0.05, 10.46, 0, TOP, z0, z1, 'ladrillo', BRICK);
  brickR(2.2, 6.2);
  brickR(8.85, 9.15);
  brickR(11.7, 11.95);
  brickR(14.5, 17.0);

  // projecting brick bay with small windows
  caja(10.4, 10.78, 0, TOP, 3.8, 5.9, 'ladrillo', BRICKD);
  caja(10.4, 10.8, TOP, TOP + 0.2, 3.72, 5.98, 'metal', GUT);

  // corner bays
  const cornerBay = (z0, z1, x) => {
    caja(10.35, x - 0.08, 0, TOP, z0, z1, 'liso', BEIGE);
    caja(10.4, x + 0.02, TOP, TOP + 0.2, z0, z1, 'metal', GUT);
    for (let i = 0; i < N; i++) {
      caja(10.35, x, i * H - (i ? 0.15 : 0), i * H + 0.85, z0, z1, 'liso', BEIGE2);
      ventana('der', z0 + 0.06, z1 - 0.06, i * H + 0.87, i * H + 2.43, x - 0.08,
        { vidrio: i === 1 ? DARK : GLASS, marco: WHITE, grosor: 0.07, nx: 2, ny: 1 });
    }
  };
  cornerBay(0.12, 2.2, 10.62);
  cornerBay(17.0, 18.4, 10.76);

  for (let i = 0; i < N; i++) {
    const y = i * H;
    // small windows of the brick bay, with sill rail
    ventana('der', 4.35, 5.45, y + 1.1, y + 2.25, 10.78,
      { vidrio: GLASS, marco: 0xb8bab4, grosor: 0.05, saliente: 0.02, nx: 2, ny: 1 });
    // paired wide windows either side of the stairs
    for (const [z0, z1] of [[6.2, 8.85], [11.95, 14.5]]) {
      caja(10.35, 10.49, y - (i ? 0.2 : 0), y + 1.1, z0, z1, 'liso', BEIGE2);
      ventana('der', z0 + 0.05, z1 - 0.05, y + 1.12, y + 2.36, 10.41,
        { vidrio: DARK, marco: WHITE, grosor: 0.06, nx: 4, ny: 1 });
      // tilted open top lights
      for (let k = 0; k < 2; k++) {
        const s = z0 + 0.25 + k * (z1 - z0) / 2;
        const t = s + 0.85;
        cuad([10.46, y + 2.3, s], [10.46, y + 2.3, t], [10.68, y + 1.98, t], [10.68, y + 1.98, s], 'liso', 0xcbd2d2);
      }
    }
    // narrow window in the far brick section
    ventana('der', 15.45, 16.15, y + 1.1, y + 2.25, 10.46,
      { vidrio: GLASS, marco: WHITE, grosor: 0.05 });
  }

  // ---------- stair tower ----------
  const TX = 10.66;
  caja(9.2, TX, 0, 13.85, 9.15, 11.7, 'concreto', OLIVE);
  caja(9.12, TX + 0.08, 13.85, 14.05, 9.07, 11.78, 'ladrillo', BRICK);
  const arch = (z0, z1, y0, ys, rise, x, mat, col) => {
    const n = 8, m = (z0 + z1) / 2, h = (z1 - z0) / 2;
    const f = z => ys + 0.01 + rise * Math.sqrt(Math.max(0, 1 - ((z - m) / h) * ((z - m) / h)));
    pano('der', z0, z1, y0, ys, x, mat, col);
    for (let k = 0; k < n; k++) {
      const s = z0 + (z1 - z0) * k / n, t = z0 + (z1 - z0) * (k + 1) / n;
      cuad([x, ys, s], [x, ys, t], [x, f(t), t], [x, f(s), s], mat, col);
    }
  };
  for (let i = 0; i < 4; i++) {
    const y = 2.55 + i * H;
    arch(9.98, 11.12, y - 0.06, y + 1.2, 0.56, TX + 0.015, 'ladrillo', BRICKD);
    arch(10.07, 11.03, y, y + 1.2, 0.47, TX + 0.03, 'vidrio', DARK);
    caja(TX - 0.02, TX + 0.07, y + 0.4, y + 0.45, 10.07, 11.03, 'metal', WHITE);
    caja(TX - 0.02, TX + 0.07, y, y + 1.62, 10.53, 10.57, 'metal', WHITE);
    caja(TX - 0.02, TX + 0.12, y - 0.1, y, 9.95, 11.15, 'concreto', 0xa9a391);
  }
  // brick entrance portal
  caja(10.6, 10.8, 0, 2.1, 9.2, 9.75, 'ladrillo', BRICK);
  caja(10.6, 10.8, 0, 2.1, 11.15, 11.7, 'ladrillo', BRICK);
  caja(10.6, 10.8, 2.1, 2.38, 9.2, 11.7, 'ladrillo', BRICKD);
  ventana('der', 9.75, 11.15, 0, 2.1, TX + 0.01, { vidrio: 0x30302d, marco: 0x5b3a2a, nx: 2, ny: 1 });

  // downpipes
  caja(10.38, 10.5, 0, TOP, -0.06, 0.1, 'metal', WHITE);
  caja(10.42, 10.58, 0, TOP, 9.0, 9.13, 'metal', WHITE);
  caja(1.82, 1.94, 0, TOP, 6.05, 6.18, 'metal', WHITE);

  // ---------- left facade ----------
  caja(1.84, 1.95, 0, TOP, 4.7, 6.05, 'ladrillo', BRICK);
  caja(1.86, 1.95, 0, TOP, 10.2, 12.0, 'ladrillo', BRICK);
  caja(1.86, 1.95, 0, TOP, 14.8, 17.0, 'ladrillo', BRICK);
  for (let i = 0; i < N; i++) {
    const y = i * H, lo = y - (i ? 0.15 : 0);
    caja(1.82, 1.95, lo, y + 0.85, 1.7, 4.7, 'liso', BEIGE2);
    ventana('izq', 1.76, 4.64, y + 0.87, y + 2.43, 1.9, { vidrio: GLASS, marco: WHITE, nx: 3, ny: 1 });
    caja(1.54, 1.65, lo, y + 0.85, 6.9, 9.5, 'liso', BEIGE2);
    ventana('izq', 6.96, 9.44, y + 0.87, y + 2.43, 1.6, { vidrio: GLASS, marco: WHITE, saliente: 0.04, nx: 3, ny: 1 });
    caja(1.85, 1.95, lo, y + 1.1, 12.0, 14.8, 'liso', BEIGE2);
    ventana('izq', 12.06, 14.74, y + 1.12, y + 2.36, 1.9, { vidrio: DARK, marco: WHITE, saliente: 0.03, nx: 4, ny: 1 });
    ventana('izq', 15.5, 16.2, y + 1.1, y + 2.25, 1.88, { vidrio: GLASS, marco: WHITE, grosor: 0.05, saliente: 0.02 });
  }

  // ---------- roof elements ----------
  for (const z of [5.4, 14.6]) {
    caja(9.3, 9.65, 13.1, 14.25, z, z + 0.35, 'ladrillo', BRICK);
    caja(9.24, 9.71, 14.25, 14.33, z - 0.06, z + 0.41, 'concreto', 0x8a8178);
    caja(9.37, 9.58, 14.33, 14.55, z + 0.07, z + 0.28, 'ladrillo', BRICKD);
  }
  const dish = (z, y) => {
    const x = 10.2, R = 0.4, q = 0.166;
    caja(x - 0.04, x + 0.04, 14.0, y, z - 0.04, z + 0.04, 'metal', 0x55585a);
    const P = (dy, dz) => [x + 0.05 - dy * 0.3, y + dy, z + dz];
    cuad(P(-R, -q), P(-R, q), P(-q, R), P(-q, -R), 'metal', 0x3c4043);
    cuad(P(-q, -R), P(-q, R), P(q, R), P(q, -R), 'metal', 0x3c4043);
    cuad(P(q, -R), P(q, R), P(R, q), P(R, -q), 'metal', 0x3c4043);
  };
  dish(9.6, 14.75);
  dish(11.1, 14.6);

  // ---------- low brick annex at the back ----------
  caja(2.0, 9.65, 0, 3.1, 18.4, 21.2, 'ladrillo', BRICK);
  caja(2.0, 9.68, 3.1, 3.2, 18.4, 21.2, 'concreto', 0x8d877c);
  caja(1.4, 12.4, 0, 3.85, 21.15, 24.7, 'ladrillo', BRICK);
  caja(1.35, 12.46, 3.85, 4.0, 21.12, 24.76, 'concreto', 0x9a7667);
  ventana('der', 22.4, 23.3, 0.1, 3.1, 12.4, { vidrio: GLASS, marco: WHITE, nx: 1, ny: 3 });
  ventana('frente', 10.5, 11.7, 1.1, 2.4, 21.15, { vidrio: DARK, marco: WHITE, nx: 2, ny: 1 });
  ventana('der', 19.2, 20.5, 1.0, 2.3, 9.65, { vidrio: DARK, marco: WHITE, saliente: 0.04, nx: 2, ny: 1 });
  for (let k = 0; k < 4; k++) {
    const x = 2.3 + k * 2.6;
    ventana('fondo', x, x + 1.5, 1.2, 2.6, 24.7, { vidrio: DARK, marco: WHITE, nx: 2, ny: 1 });
  }
}
