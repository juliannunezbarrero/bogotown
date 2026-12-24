export const medidas = { ancho: 7.4, fondo: 14.7, alto: 7.08 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.4, D = 14.7;
  const BL = 0xe6e5e1, BL2 = 0xd2d1cc, NEG = 0x1d1c1e, TOL = 0x303136;
  const LAD = 0x80503f, VID = 0x39434a, GRIS = 0x77756f;

  // ---------- main volume and roof ----------
  caja(0, W, 0, 6.7, 0.25, D, 'concreto', BL);
  techo(0.15, W - 0.15, 0.25, D - 0.15, 6.71, 'concreto', 0x85837d);
  caja(0, 0.15, 6.7, 7.0, 0.25, D, 'concreto', BL2);
  caja(W - 0.15, W, 6.7, 7.0, 0.25, D, 'concreto', BL2);
  caja(0.15, W - 0.15, 6.7, 7.0, D - 0.15, D, 'concreto', BL2);
  for (let z = 1.6; z < D - 0.5; z += 1.6)
    caja(0.15, W - 0.15, 6.7, 6.75, z, z + 0.06, 'concreto', 0x706e69);
  caja(4.7, 5.7, 6.7, 6.95, 6, 7.2, 'metal', 0x9b9d9c);

  // ---------- front wall layer, with real openings ----------
  caja(0, W, 3.3, 5.1, 0, 0.25, 'concreto', BL);
  caja(0, W, 6.2, 7.0, 0, 0.25, 'concreto', BL);
  caja(1.55, 2.65, 5.1, 6.2, 0, 0.25, 'concreto', BL);
  caja(6.9, W, 5.1, 6.2, 0, 0.25, 'concreto', BL);
  caja(0.78, 0.92, 0, 3.3, 0, 0.25, 'concreto', BL);
  caja(7.1, W, 0, 3.3, 0, 0.25, 'concreto', BL);
  // weathered coping and ledge between storeys
  caja(0, W, 6.98, 7.08, -0.1, 0.3, 'concreto', GRIS);
  caja(0, W, 6.88, 6.98, -0.05, 0, 'concreto', BL2);
  caja(0, W, 4.98, 5.08, -0.1, 0, 'concreto', BL2);

  // ---------- upper windows with dark vertical bars ----------
  const alta = (a, b, n) => {
    ventana('frente', a, b, 5.1, 6.2, 0.25, {vidrio: 0x292b2e, marco: 0x4a4038, grosor: 0.05, saliente: 0.06});
    const s = (b - a) / n;
    for (let i = 1; i < n; i++)
      caja(a + i * s - 0.014, a + i * s + 0.014, 5.1, 6.2, 0.13, 0.16, 'metal', 0x65564b);
    caja(a, b, 5.1, 5.14, 0.02, 0.25, 'concreto', BL2);
  };
  alta(0, 1.55, 9);
  alta(2.65, 6.9, 24);

  // ---------- left shopfront (end of STYLE ICON) ----------
  caja(0, 0.78, 0, 0.22, 0.02, 0.25, 'liso', NEG);
  caja(0, 0.78, 3.12, 3.3, 0.02, 0.25, 'liso', NEG);
  ventana('frente', 0, 0.78, 0.22, 3.12, 0.25, {vidrio: VID, marco: NEG, grosor: 0.07, saliente: 0.08});
  aviso('frente', 0.03, 0.8, 4.08, 4.6, -0.015, 'ICON', {fondo: BL, tinta: 0x80622e});
  // floodlight over the sign
  caja(0.98, 1.01, 4.84, 4.88, -0.28, 0, 'metal', NEG);
  caja(0.9, 1.1, 4.76, 4.86, -0.38, -0.24, 'metal', 0x55585a);
  // iron bracket and hanging bar
  caja(1.88, 1.92, 4.3, 5.0, -0.08, 0, 'metal', NEG);
  caja(1.0, 1.04, 4.0, 4.14, -0.3, 0, 'metal', NEG);
  caja(2.35, 2.5, 4.5, 4.58, -0.03, 0, 'liso', BL2);

  // ---------- brick portal ----------
  const zb = -0.12, x0 = 0.92, x1 = 3.0, d0 = 1.4, d1 = 2.6;
  caja(x0, d0, 0, 3.3, zb, 0.25, 'ladrillo', LAD);
  caja(d1, x1, 0, 3.3, zb, 0.25, 'ladrillo', LAD);
  caja(x0, x1, 3.3, 4.0, zb, 0, 'ladrillo', LAD);
  caja(x0, x1, 3.96, 4.03, zb - 0.03, 0, 'ladrillo', 0x63402f);
  caja(d0, d1, 0, 0.3, -0.1, 0.25, 'ladrillo', 0x6b4335);
  caja(d0, d1, 0.3, 0.36, -0.05, 0.25, 'liso', NEG);
  // cream arched panel over the door
  caja(d0, d1, 2.85, 3.3, 0.05, 0.25, 'liso', 0xcfc4b5);
  const cx = 2.0, ys = 2.85, rx = 0.6, ry = 0.45, N = 14;
  const P = (t, e, z) => [cx - (rx + e) * Math.cos(t), ys + (ry + e) * Math.sin(t), z];
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
    const a = P(t0, 0, zb), b = P(t1, 0, zb);
    // brick spandrels
    cuad(a, b, [b[0], 3.3, zb], [a[0], 3.3, zb], 'ladrillo', LAD);
    // underside of the arch
    cuad(a, b, [b[0], b[1], 0.05], [a[0], a[1], 0.05], 'ladrillo', 0x63402f);
    // radial bricks
    cuad(P(t0 + 0.012, 0, zb - 0.015), P(t1 - 0.012, 0, zb - 0.015),
         P(t1 - 0.012, 0.23, zb - 0.015), P(t0 + 0.012, 0.23, zb - 0.015),
         'ladrillo', i % 2 ? 0x945f49 : 0x6d4334);
  }
  aviso('frente', 1.72, 2.28, 2.93, 3.15, 0.035, 'Pipud', {fondo: 0xcfc4b5, tinta: 0x2b2522});
  ventana('frente', d0, d1, 0.36, 2.85, 0.25, {vidrio: VID, marco: NEG, grosor: 0.1, saliente: 0.1});
  caja(2.4, 2.44, 1.2, 1.9, 0.1, 0.25, 'metal', 0x8b8d8f);
  pano('frente', 1.54, 1.86, 1.85, 2.5, 0.14, 'liso', 0xb9aaa0);
  aviso('frente', 1.8, 2.2, 3.58, 3.78, zb - 0.03, '79-52', {fondo: 0x1f7552, tinta: 0xffffff});
  // irregular darker / lighter bricks
  for (let j = 0; j < 22; j++) {
    const y = 0.2 + j * 0.165, k = (j * 7) % 5;
    const c = j % 3 ? 0x5b392f : 0xa06a50;
    pano('frente', x0 + 0.02 + k * 0.045, x0 + 0.22 + k * 0.045, y, y + 0.07, zb - 0.008, 'ladrillo', c);
    if (y < 3.6)
      pano('frente', 2.77 - k * 0.025, 2.96 - k * 0.025, y + 0.08, y + 0.15, zb - 0.008, 'ladrillo', c);
  }

  // ---------- right shopfront ----------
  caja(3.0, 7.1, 0, 0.3, -0.03, 0.25, 'concreto', 0xbdbbb5);
  caja(3.0, 7.1, 0.3, 0.38, 0.02, 0.25, 'liso', NEG);
  caja(6.98, 7.1, 0.38, 3.3, 0, 0.25, 'liso', NEG);
  ventana('frente', 3.0, 3.95, 0.38, 3.3, 0.25, {vidrio: 0x4b5550, marco: 0x292725, grosor: 0.04, saliente: 0.06});
  ventana('frente', 3.95, 5.65, 0.38, 3.3, 0.25, {vidrio: 0x4b5550, marco: 0x292725, grosor: 0.03, saliente: 0.06, nx: 2});
  ventana('frente', 5.65, 6.98, 0.38, 3.3, 0.25, {vidrio: 0x4b5550, marco: 0x292725, grosor: 0.04, saliente: 0.06});
  caja(4.64, 4.69, 1.35, 2.3, 0.12, 0.25, 'metal', NEG);
  caja(4.91, 4.96, 1.35, 2.3, 0.12, 0.25, 'metal', NEG);
  aviso('frente', 4.8, 5.8, 2.15, 2.8, 0.1, 'SE ARRIENDA', {fondo: 0xeeeae5, tinta: 0xb52d2b});
  caja(4.8, 5.8, 2.15, 2.8, 0.11, 0.25, 'liso', 0xeeeae5);

  // ---------- awning ----------
  const t0 = 2.95, t1 = 7.3, zf = -0.9;
  cuad([t0, 4.05, 0], [t1, 4.05, 0], [t1, 3.42, zf], [t0, 3.42, zf], 'liso', TOL);
  caja(t0, t1, 3.12, 3.42, zf, zf + 0.03, 'liso', 0x292a2f);
  for (const x of [t0, t1]) {
    cuad([x, 4.05, 0], [x, 3.42, zf], [x, 3.12, zf], [x, 3.12, 0], 'liso', 0x292a2f);
  }
  caja(t0, t1, 4.03, 4.09, -0.06, 0, 'metal', NEG);
  for (let i = 1; i < 4; i++) {
    const x = t0 + (t1 - t0) * i / 4;
    cuad([x - 0.01, 4.056, 0], [x + 0.01, 4.056, 0], [x + 0.01, 3.426, zf], [x - 0.01, 3.426, zf], 'liso', 0x25262a);
  }
  aviso('frente', 6.02, 7.0, 3.15, 3.39, zf - 0.012, 'Since 2009', {fondo: 0x292a2f, tinta: 0xf4f4f4});
  // apple logo: stacked strips with a bite on the right, plus leaf
  const lx = 5.88, ly = 3.16, za = zf - 0.012;
  const tiras = [[-0.045, 0.045], [-0.07, 0.07], [-0.083, 0.08], [-0.088, 0.055], [-0.083, 0.052], [-0.06, 0.065]];
  tiras.forEach((s, i) =>
    pano('frente', lx + s[0], lx + s[1], ly + i * 0.026, ly + (i + 1) * 0.026, za, 'liso', 0xf4f4f4));
  cuad([lx, ly + 0.165, za], [lx + 0.035, ly + 0.18, za], [lx + 0.045, ly + 0.22, za], [lx + 0.008, ly + 0.2, za], 'liso', 0xf4f4f4);

  // ---------- back facade (inferred) ----------
  rejilla(0.5, 6.9, 4.5, 5.8, 3, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, D, {vidrio: VID, marco: 0x4a4038, nx: 3, saliente: 0});
  }, {margenX: 0.3, margenY: 0.05});
  ventana('fondo', 0.8, 3.0, 1.0, 2.4, D, {vidrio: VID, marco: 0x4a4038, nx: 3, saliente: 0});
  ventana('fondo', 5.2, 6.4, 1.0, 2.4, D, {vidrio: VID, marco: 0x4a4038, nx: 2, saliente: 0});
  pano('fondo', 3.7, 4.7, 0, 2.2, D, 'metal', 0x55585a);
}
