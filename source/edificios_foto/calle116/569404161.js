export const medidas = { ancho: 10.5, fondo: 15.1, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1c20, NEGRO2 = 0x26272c, MARCO = 0x111216, TOLDO = 0x2a2c33;
  const VID = 0x3a3431, ORO = 0xb59a55, ORO2 = 0x8a713a, BEIGE = 0xb5ae9c;
  const TEJA = 0xa9654a, TEJA2 = 0x8a4d39, MURO = 0xb9b2a4, GRIS = 0x74767a;

  // ---------- main volume ----------
  caja(0, 10.5, 0, 4.2, 0.15, 15.0, 'concreto', MURO);
  // black facade skin
  pano('frente', 0, 10.5, 0, 4.2, 0.13, 'liso', NEGRO);

  // piers, base and lintel in front of the recessed windows
  caja(0, 0.17, 0, 2.95, 0, 0.15, 'liso', NEGRO);
  caja(3.2, 3.4, 0, 2.95, 0, 0.15, 'liso', NEGRO);
  caja(5.42, 5.6, 0, 2.95, 0, 0.15, 'liso', NEGRO);
  caja(10.02, 10.5, 0, 4.2, 0, 0.15, 'liso', NEGRO);
  caja(0.17, 3.2, 0, 0.7, 0, 0.15, 'liso', NEGRO);
  caja(5.6, 10.02, 0, 0.7, 0, 0.15, 'liso', NEGRO);
  caja(0, 10.02, 2.8, 2.95, 0, 0.15, 'liso', NEGRO);

  // sills
  caja(0.1, 3.25, 0.68, 0.75, -0.05, 0.1, 'metal', MARCO);
  caja(5.55, 10.1, 0.68, 0.75, -0.05, 0.1, 'metal', MARCO);

  // ---------- gridded windows ----------
  rejilla(0.17, 3.2, 0.75, 2.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.12, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 3, ny: 4});
  }, {margenX: 0, margenY: 0});
  rejilla(5.6, 10.02, 0.75, 2.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.12, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 4, ny: 4});
  }, {margenX: 0, margenY: 0});
  // security bars
  for (let i = 1; i < 9; i++) {
    const x = 0.17 + i * 3.03 / 9;
    caja(x - 0.015, x + 0.015, 0.7, 2.85, 0.0, 0.04, 'metal', MARCO);
  }
  for (let i = 1; i < 16; i++) {
    const x = 5.6 + i * 4.42 / 16;
    caja(x - 0.018, x + 0.018, 0.7, 2.85, 0.0, 0.04, 'metal', MARCO);
  }
  for (let j = 1; j < 4; j++) {
    const y = 0.75 + j * 2.05 / 4;
    caja(0.15, 3.22, y - 0.015, y + 0.015, 0.01, 0.05, 'metal', MARCO);
    caja(5.58, 10.04, y - 0.015, y + 0.015, 0.01, 0.05, 'metal', MARCO);
  }

  // ---------- moulded panels ----------
  const panel = (a0, a1, y0, y1, z) => {
    const g = 0.04;
    pano('frente', a0, a1, y0, y1, z - 0.012, 'liso', NEGRO2);
    caja(a0, a1, y1 - g, y1, z - 0.035, z + 0.01, 'liso', MARCO);
    caja(a0, a1, y0, y0 + g, z - 0.035, z + 0.01, 'liso', MARCO);
    caja(a0, a0 + g, y0, y1, z - 0.035, z + 0.01, 'liso', MARCO);
    caja(a1 - g, a1, y0, y1, z - 0.035, z + 0.01, 'liso', MARCO);
  };
  panel(0.5, 1.33, 0.14, 0.6, 0);
  panel(1.41, 2.26, 0.14, 0.6, 0);
  panel(2.34, 3.14, 0.14, 0.6, 0);
  for (let i = 0; i < 4; i++) panel(5.68 + i * 1.09, 6.68 + i * 1.09, 0.14, 0.6, 0);
  // small vent grille at the left end
  for (let k = 0; k < 4; k++) caja(0.1, 0.42, 0.2 + k * 0.09, 0.24 + k * 0.09, -0.03, 0.01, 'metal', 0x3a3b40);

  // ---------- double door ----------
  caja(3.4, 5.42, 0, 0.08, -0.05, 0.15, 'concreto', 0x6d6a66);
  caja(3.4, 4.385, 0.08, 2.8, 0.08, 0.15, 'liso', NEGRO);
  caja(4.415, 5.42, 0.08, 2.8, 0.08, 0.15, 'liso', NEGRO);
  for (let i = 0; i < 2; i++) {
    const a = 3.48 + i * 1.02;
    panel(a, a + 0.83, 0.18, 0.95, 0.08);
    panel(a, a + 0.83, 1.05, 2.0, 0.08);
    panel(a, a + 0.83, 2.1, 2.7, 0.08);
  }
  caja(3.44, 3.48, 1.15, 1.4, 0.0, 0.09, 'metal', 0x8d8a82);

  // ---------- projecting sign band ----------
  const ZS = -0.35, ZP = ZS - 0.02;
  caja(0, 10.05, 2.95, 4.15, ZS, 0.15, 'liso', TOLDO);
  caja(0, 10.05, 2.92, 2.98, ZS - 0.02, 0.1, 'metal', MARCO);
  caja(0, 10.05, 4.12, 4.18, ZS - 0.02, 0.15, 'metal', MARCO);
  for (const x of [2.15, 6.85]) caja(x - 0.012, x + 0.012, 2.98, 4.12, ZS - 0.01, ZS + 0.02, 'liso', MARCO);
  aviso('frente', 3.02, 6.5, 3.22, 4.06, ZP, 'CUATRO CUERVOS', {fondo: TOLDO, tinta: 0xf3eedf});
  caja(3.1, 4.95, 3.08, 3.13, ZP, ZS + 0.01, 'metal', ORO2);
  caja(5.35, 7.3, 3.08, 3.13, ZP, ZS + 0.01, 'metal', ORO2);

  // straw broom at the end of the lettering
  const q = (x0, y0, x1, y1, x2, y2, x3, y3, z, c) =>
    cuad([x0, y0, z], [x1, y1, z], [x2, y2, z], [x3, y3, z], 'liso', c);
  q(6.3, 3.68, 6.46, 3.76, 6.98, 3.2, 6.6, 3.06, ZP - 0.015, 0x8b6a42);
  q(6.36, 3.64, 6.42, 3.68, 6.82, 3.14, 6.72, 3.1, ZP - 0.025, 0xb08d5c);
  q(6.24, 3.6, 6.42, 3.56, 6.52, 3.72, 6.32, 3.78, ZP - 0.03, 0xb5562f);

  // golden crow with top hat; s = 1 beak to the right, -1 mirrored
  const cuervo = (cx, s) => {
    const p = (a, b, c, d, z, col) => q(cx + s * a[0], a[1], cx + s * b[0], b[1], cx + s * c[0], c[1], cx + s * d[0], d[1], z, col);
    p([-0.28, 3.66], [0.18, 3.7], [0.2, 4.03], [-0.36, 3.98], ZP, ORO);
    p([-0.28, 3.66], [0.18, 3.7], [0.18, 3.77], [-0.29, 3.73], ZP - 0.01, ORO2);
    p([-0.52, 3.62], [-0.1, 3.57], [0.45, 3.72], [-0.1, 3.7], ZP - 0.015, ORO);
    p([-0.24, 3.6], [0.14, 3.62], [0.12, 3.38], [-0.12, 3.36], ZP, ORO);
    p([0.08, 3.6], [0.32, 3.52], [0.52, 3.2], [0.06, 3.46], ZP, ORO2);
    p([-0.12, 3.4], [0.1, 3.4], [0.5, 3.18], [-0.02, 3.27], ZP - 0.005, ORO);
    p([-0.12, 3.38], [0.0, 3.38], [0.12, 3.12], [-0.24, 3.1], ZP, ORO);
    p([-0.02, 3.5], [0.06, 3.5], [0.06, 3.57], [-0.02, 3.57], ZP - 0.012, MARCO);
  };
  cuervo(0.62, 1);
  cuervo(9.3, -1);

  // ---------- gutter, fascia and front canopy roof ----------
  caja(0, 10.2, 4.15, 4.34, -0.15, 2.6, 'metal', 0x25272b);
  caja(0, 7.2, 4.34, 4.62, -0.05, 2.6, 'concreto', BEIGE);
  caja(7.2, 10.2, 4.34, 4.44, 0, 2.6, 'metal', 0xa09d95);
  inclinado(0, 7.2, 4.63, -0.05, 4.72, 2.6, 'metal', GRIS);
  cuad([7.2, 4.62, 0], [8.0, 4.45, 0], [8.0, 4.45, 2.6], [7.2, 4.7, 2.6], 'metal', GRIS);
  cuad([7.2, 4.44, 0], [8.0, 4.44, 0], [8.0, 4.45, 0], [7.2, 4.62, 0], 'metal', GRIS);
  for (let i = 1; i < 6; i++) caja(i * 1.2 - 0.015, i * 1.2 + 0.015, 4.6, 4.67, -0.05, 0.6, 'metal', 0x5d5f63);

  // ---------- corrugated clay tile roofs ----------
  const faldon = (a, b, c, d, n) => { // eave a->b, top d->c
    const L = (u, v, t, h) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t + h, u[2] + (v[2] - u[2]) * t];
    for (let i = 0; i < n; i++) {
      const t0 = i / n, tm = (i + 0.5) / n, t1 = (i + 1) / n;
      cuad(L(a, b, t0, 0), L(a, b, tm, 0.07), L(d, c, tm, 0.03), L(d, c, t0, 0), 'ladrillo', i % 3 === 1 ? 0xb8745a : TEJA);
      cuad(L(a, b, tm, 0.07), L(a, b, t1, 0), L(d, c, t1, 0), L(d, c, tm, 0.03), 'ladrillo', TEJA2);
    }
  };
  // hipped roof with its ridge between r0 and r1
  const cuatroAguas = (x0, x1, z0, z1, y0, y1, r0, r1, paso) => {
    const zm = (z0 + z1) / 2;
    const A = [x0, y0, z0], B = [x1, y0, z0], C = [x1, y0, z1], D = [x0, y0, z1];
    const R = [r0, y1, zm], S = [r1, y1, zm];
    const nx = Math.round((x1 - x0) / paso), nz = Math.round((z1 - z0) / paso);
    faldon(A, B, S, R, nx);
    faldon(C, D, R, S, nx);
    faldon(D, A, R, R, nz);
    faldon(B, C, S, S, nz);
  };

  // central hipped roof
  caja(3.3, 9.6, 4.2, 4.4, 2.7, 8.9, 'concreto', 0x8f7f70);
  cuatroAguas(3.15, 9.75, 2.6, 9.0, 4.4, 6.3, 5.0, 7.0, 0.27);
  caja(4.95, 7.05, 6.23, 6.38, 5.72, 5.88, 'ladrillo', TEJA2);

  // left front turret
  caja(0.25, 2.2, 4.2, 5.62, 2.65, 4.7, 'liso', 0xc9c3b8);
  ventana('frente', 0.6, 1.9, 4.95, 5.5, 2.65, {vidrio: 0x25282c, marco: MARCO, grosor: 0.05, nx: 5, ny: 2});
  ventana('der', 3.0, 4.35, 4.95, 5.5, 2.2, {vidrio: 0x25282c, marco: MARCO, grosor: 0.05, nx: 5, ny: 2});
  caja(0.06, 2.39, 5.58, 5.67, 2.46, 4.89, 'liso', 0x6e4433);
  cuatroAguas(0.04, 2.41, 2.44, 4.91, 5.67, 6.3, 1.15, 1.3, 0.24);
  // round steel extractor on top of the turret
  const cilindro = (cx, cz, r, y0, y1, col) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const ax = cx + r * Math.cos(a), az = cz + r * Math.sin(a), bx = cx + r * Math.cos(b), bz = cz + r * Math.sin(b);
      cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], 'metal', col);
      cuad([ax, y1, az], [bx, y1, bz], [cx, y1, cz], [cx, y1, cz - 0.001], 'metal', col);
    }
  };
  cilindro(1.22, 3.68, 0.2, 6.0, 6.62, 0xa9acae);
  cilindro(1.22, 3.68, 0.27, 6.5, 6.78, 0xbfc2c4);

  // black chimney stack beside the turret
  caja(2.45, 3.0, 4.2, 6.35, 2.75, 3.3, 'ladrillo', 0x222327);
  caja(2.4, 3.05, 6.3, 6.42, 2.7, 3.35, 'liso', MARCO);

  // rear turret
  caja(4.7, 7.1, 4.2, 6.42, 9.4, 11.7, 'liso', 0xc2bbae);
  ventana('frente', 5.1, 6.7, 5.85, 6.32, 9.4, {vidrio: 0x25282c, marco: MARCO, grosor: 0.05, nx: 5, ny: 1});
  ventana('fondo', 5.1, 6.7, 5.5, 6.25, 11.7, {vidrio: 0x25282c, marco: MARCO, grosor: 0.05, nx: 4, ny: 1});
  caja(4.5, 7.3, 6.38, 6.47, 9.2, 11.9, 'liso', 0x6e4433);
  cuatroAguas(4.48, 7.32, 9.18, 11.92, 6.47, 7.12, 5.8, 6.0, 0.26);

  // remaining low roof and party-wall copings
  techo(0.15, 10.35, 2.6, 14.85, 4.215, 'concreto', 0x85827b);
  caja(0, 0.15, 4.2, 4.42, 2.6, 15.0, 'concreto', MURO);
  caja(10.35, 10.5, 4.2, 4.42, 0.15, 15.0, 'concreto', MURO);
  caja(0.15, 10.35, 4.2, 4.42, 14.85, 15.0, 'concreto', MURO);

  // ---------- back facade (inferred) ----------
  ventana('fondo', 0.9, 2.7, 1.1, 2.4, 15.0, {vidrio: 0x4a5257, marco: 0x2a2b2e, nx: 3, ny: 2});
  ventana('fondo', 7.6, 9.4, 1.1, 2.4, 15.0, {vidrio: 0x4a5257, marco: 0x2a2b2e, nx: 3, ny: 2});
  caja(4.6, 5.6, 0, 2.2, 14.95, 15.05, 'metal', 0x3a3b3f);
}
