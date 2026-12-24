export const medidas = { ancho: 17.0, fondo: 11.6, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8654a, BRICK2 = 0x8f523c, BAND = 0xb5755a, STONE = 0x8d8472;
  const WOOD = 0x5a3524, GLASS = 0x4a5559, DARK = 0x2b2d30, TILE = 0x4b3a35, IRON = 0x26221f;
  const F = [2.9, 5.8, 8.7], TOP = 11.6;

  // ---------- massing: facade stepping forward bay by bay ----------
  caja(0.35, 5.2, 0, TOP, 3.3, 11.2, 'ladrillo', BRICK);
  caja(5.2, 7.8, 0, TOP, 1.4, 11.2, 'ladrillo', BRICK);
  caja(7.8, 11.3, 0, TOP, 0.5, 11.2, 'ladrillo', BRICK);
  caja(11.3, 16.7, 0, TOP, 4.0, 11.2, 'ladrillo', BRICK);

  // stone plinth
  caja(0.27, 5.2, 0, 0.7, 3.22, 11.28, 'concreto', STONE);
  caja(5.12, 7.8, 0, 0.7, 1.32, 3.4, 'concreto', STONE);
  caja(7.72, 11.38, 0, 0.7, 0.42, 4.05, 'concreto', STONE);
  caja(11.3, 13.0, 0, 0.7, 3.92, 4.1, 'concreto', STONE);
  caja(15.2, 16.78, 0, 0.7, 3.92, 4.1, 'concreto', STONE);
  caja(5.2, 16.78, 0, 0.7, 11.1, 11.28, 'concreto', STONE);
  caja(16.6, 16.78, 0, 0.7, 4.0, 11.28, 'concreto', STONE);

  // stepped projecting cornices
  const cornisa = (x0, x1, z0, z1, e) => {
    caja(x0 - e * 0.5, x1 + e * 0.5, TOP - 0.25, TOP, z0 - e * 0.5, z1, 'ladrillo', BRICK2);
    caja(x0 - e, x1 + e, TOP, TOP + 0.3, z0 - e, z1, 'liso', BAND);
  };
  cornisa(0.35, 5.2, 3.3, 11.4, 0.3);
  cornisa(5.3, 7.8, 1.4, 11.4, 0.3);
  cornisa(7.8, 11.3, 0.5, 11.4, 0.3);
  cornisa(11.3, 16.6, 4.0, 11.4, 0.3);

  // ---------- helpers ----------
  const vent = (cara, a0, a1, y0, y1, p) => {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: GLASS, marco: WOOD, nx: 2, ny: 2, grosor: 0.09});
    if (cara === 'frente') caja(a0 - 0.12, a1 + 0.12, y0 - 0.14, y0, p - 0.12, p + 0.05, 'ladrillo', BRICK2);
    if (cara === 'fondo') caja(a0 - 0.12, a1 + 0.12, y0 - 0.14, y0, p - 0.05, p + 0.12, 'ladrillo', BRICK2);
  };

  // French window with segmental arch
  const arco = (a0, a1, y0, ys, rise, p) => {
    ventana('frente', a0, a1, y0, ys, p, {vidrio: GLASS, marco: WOOD, nx: 4, ny: 3, grosor: 0.1});
    const n = 8, w = a1 - a0;
    const h = t => ys + 0.06 + rise * (1 - (2 * t - 1) * (2 * t - 1));
    for (let k = 0; k < n; k++) {
      const t0 = k / n, t1 = (k + 1) / n;
      const xa = a0 + w * t0, xb = a0 + w * t1;
      const ha = h(t0), hb = h(t1);
      cuad([xa, ys, p - 0.03], [xb, ys, p - 0.03], [xb, hb, p - 0.03], [xa, ha, p - 0.03], 'vidrio', GLASS);
      cuad([xa, ha - 0.06, p - 0.06], [xb, hb - 0.06, p - 0.06], [xb, hb + 0.05, p - 0.06], [xa, ha + 0.05, p - 0.06], 'liso', WOOD);
      cuad([xa, ha + 0.05, p - 0.04], [xb, hb + 0.05, p - 0.04], [xb, hb + 0.27, p - 0.04], [xa, ha + 0.27, p - 0.04], 'ladrillo', BRICK2);
    }
    for (let k = 1; k < 4; k++) {
      const x = a0 + w * k / 4;
      caja(x - 0.03, x + 0.03, ys, h(k / 4) - 0.02, p - 0.06, p, 'liso', WOOD);
    }
  };

  const balcon = (a0, a1, y, p, d) => {
    caja(a0, a1, y - 0.2, y + 0.08, p - d, p + 0.05, 'liso', BAND);
    caja(a0 + 0.15, a1 - 0.15, y - 0.4, y - 0.2, p - d * 0.6, p + 0.05, 'ladrillo', BRICK2);
    baranda('frente', a0 + 0.05, a1 - 0.05, y + 0.08, p - d + 0.06, {alto: 0.95, color: IRON, cada: 0.14});
    baranda('izq', p - d + 0.06, p, y + 0.08, a0 + 0.06, {alto: 0.95, color: IRON, cada: 0.14});
    baranda('der', p - d + 0.06, p, y + 0.08, a1 - 0.06, {alto: 0.95, color: IRON, cada: 0.14});
  };

  // ---------- main facade ----------
  for (const y of F) {
    vent('frente', 1.85, 3.75, y + 0.75, y + 2.3, 3.3);
    vent('frente', 5.7, 7.3, y + 0.75, y + 2.3, 1.4);
    balcon(8.0, 11.1, y, 0.5, 0.8);
    arco(8.45, 10.65, y + 0.1, y + 1.95, 0.4, 0.5);
    balcon(12.3, 15.9, y, 4.0, 0.72);
    arco(12.9, 15.3, y + 0.1, y + 1.95, 0.4, 4.0);
  }

  // ground floor
  vent('frente', 8.7, 10.4, 0.95, 2.25, 0.5);
  vent('frente', 11.75, 12.6, 0.95, 2.25, 4.0);
  caja(13.0, 15.2, 0, 0.12, 3.4, 4.05, 'concreto', STONE);
  ventana('frente', 13.2, 15.0, 0.12, 2.25, 4.0, {vidrio: 0x353d40, marco: WOOD, nx: 4, ny: 3, grosor: 0.12});
  // wall lamp
  caja(12.78, 12.92, 1.8, 2.1, 3.85, 4.02, 'metal', IRON);

  // ---------- sides ----------
  for (const y of F) {
    vent('izq', 5.0, 6.4, y + 0.75, y + 2.3, 0.35);
    vent('izq', 8.3, 9.7, y + 0.75, y + 2.3, 0.35);
    ventana('der', 7.0, 7.9, y + 1.0, y + 2.2, 16.7, {vidrio: GLASS, marco: WOOD, nx: 2});
  }

  // ---------- back ----------
  for (const y of F) {
    rejilla(0.9, 16.2, y + 0.75, y + 2.3, 5, 1, (a0, a1, y0, y1) => {
      vent('fondo', a0, a1, y0, y1, 11.2);
    }, {margenX: 0.75, margenY: 0});
  }
  vent('fondo', 2.0, 3.4, 0.95, 2.25, 11.2);
  vent('fondo', 13.5, 14.9, 0.95, 2.25, 11.2);
  caja(7.9, 9.1, 0, 2.15, 11.15, 11.27, 'liso', WOOD);

  // ---------- roof terrace with dark glazed enclosure, left ----------
  const R = TOP + 0.3;
  techo(0.4, 5.2, 3.4, 11.2, R + 0.01, 'concreto', 0x777069);
  caja(0.5, 5.3, R, R + 2.1, 3.55, 10.9, 'vidrio', 0x34393c);
  caja(0.42, 5.3, R + 2.1, R + 2.22, 3.47, 10.98, 'metal', DARK);
  caja(0.44, 5.3, R, R + 0.12, 3.49, 10.96, 'metal', DARK);
  caja(0.45, 5.3, R + 1.0, R + 1.06, 3.5, 10.95, 'metal', DARK);
  for (let i = 0; i <= 4; i++) {
    const x = 0.45 + i * 1.18;
    caja(x, x + 0.07, R, R + 2.1, 3.49, 3.57, 'metal', DARK);
    caja(x, x + 0.07, R, R + 2.1, 10.88, 10.96, 'metal', DARK);
  }
  for (let i = 1; i < 6; i++) {
    const z = 3.5 + i * 1.23;
    caja(0.44, 0.52, R, R + 2.1, z, z + 0.07, 'metal', DARK);
  }
  // railings along the stepped terraces
  baranda('frente', 0.2, 5.1, R, 3.12, {alto: 0.9, color: IRON, cada: 0.16});
  baranda('frente', 5.15, 7.7, R, 1.22, {alto: 0.9, color: IRON, cada: 0.16});
  baranda('izq', 1.22, 3.2, R, 5.15, {alto: 0.9, color: IRON, cada: 0.16});
  baranda('frente', 7.65, 11.45, R, 0.32, {alto: 0.9, color: IRON, cada: 0.16});
  baranda('der', 0.32, 3.8, R, 11.45, {alto: 0.9, color: IRON, cada: 0.16});
  baranda('frente', 11.5, 16.75, R, 3.82, {alto: 0.9, color: IRON, cada: 0.16});

  // ---------- attic storey ----------
  caja(5.3, 16.5, R, R + 1.9, 5.2, 11.0, 'ladrillo', BRICK);
  const E = R + 1.9;
  caja(5.05, 16.8, E, E + 0.16, 4.85, 11.35, 'liso', WOOD);
  const e = E + 0.16, r = 15.9;
  const A = [5.05, e, 4.85], B = [16.8, e, 4.85], C = [16.8, e, 11.35], D = [5.05, e, 11.35];
  const a = [8.2, r, 7.9], b = [13.8, r, 7.9], c = [13.8, r, 8.3], d = [8.2, r, 8.3];
  cuad(A, B, b, a, 'liso', TILE);
  cuad(B, C, c, b, 'liso', TILE);
  cuad(C, D, d, c, 'liso', TILE);
  cuad(D, A, a, d, 'liso', TILE);
  techo(8.2, 13.8, 7.9, 8.3, r, 'liso', TILE);
  ventana('frente', 5.75, 7.4, R + 0.4, R + 1.7, 5.2, {vidrio: GLASS, marco: WOOD, nx: 3});
  rejilla(5.8, 16.0, R + 0.5, R + 1.65, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 11.0, {vidrio: GLASS, marco: WOOD, nx: 2});
  }, {margenX: 0.6, margenY: 0});

  // gabled dormers above the balcony bays
  const buhardilla = (x0, x1, z0, z1) => {
    const m = (x0 + x1) / 2, y = R + 1.95, t = y + 0.95, o = 0.3;
    caja(x0, x1, R, y, z0, z1, 'ladrillo', BRICK);
    cuad([x0, y, z0], [x1, y, z0], [m + 0.05, t, z0], [m - 0.05, t, z0], 'ladrillo', BRICK);
    ventana('frente', x0 + 0.35, x1 - 0.35, R + 0.15, R + 1.75, z0, {vidrio: GLASS, marco: WOOD, nx: 4, ny: 2, grosor: 0.1});
    const yo = y - o * 0.95 / (m - x0);
    for (const s of [-1, 1]) {
      const xe = s < 0 ? x0 - o : x1 + o;
      cuad([xe, yo + 0.12, z0 - 0.35], [m, t + 0.12, z0 - 0.35], [m, t + 0.12, z1 + 0.6], [xe, yo + 0.12, z1 + 0.6], 'liso', TILE);
      cuad([xe, yo, z0 - 0.33], [m, t, z0 - 0.33], [m, t, z1 + 0.6], [xe, yo, z1 + 0.6], 'liso', WOOD);
      cuad([xe, yo - 0.08, z0 - 0.35], [m, t - 0.08, z0 - 0.35], [m, t + 0.13, z0 - 0.35], [xe, yo + 0.13, z0 - 0.35], 'liso', WOOD);
    }
  };
  buhardilla(8.2, 10.9, 1.7, 6.0);
  buhardilla(12.5, 15.7, 4.4, 6.2);

  // ---------- brick chimney ----------
  caja(11.2, 12.4, R, 16.6, 5.6, 6.6, 'ladrillo', BRICK);
  caja(11.08, 12.52, 16.6, 16.8, 5.48, 6.72, 'ladrillo', BRICK2);
  caja(11.3, 12.3, 16.8, 17.0, 5.7, 6.5, 'ladrillo', BRICK);
  caja(11.15, 12.45, 17.0, 17.15, 5.55, 6.65, 'concreto', 0x7d5546);
}
