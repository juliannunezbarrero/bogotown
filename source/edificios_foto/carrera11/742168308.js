export const medidas = { ancho: 38.1, fondo: 34.6, alto: 28 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9e6, W2 = 0xd9dad7, DG = 0x2c3b40, SG = 0x40525a, CG = 0x55758a;
  const MU = 0x14191b, ST = 0x4a4540, RF = 0x8d8d88, GREEN = 0x1f8f45;
  const Y0 = 5.5, FH = 3.067, YT = Y0 + FH * 6, YR = 24.3, YP = 25;
  const zb = 34.5;

  // ---------- main volumes ----------
  caja(5.1, 15.8, 0, YR, 1.6, zb, 'liso', W);
  caja(22.4, 33.2, 0, YR, 1.6, zb, 'liso', W);
  caja(15.8, 22.4, 0, 8, 5.5, zb, 'liso', W);
  caja(15.8, 22.4, 8, YR, 4.9, zb, 'liso', W);

  // roof surface and parapets
  techo(5.4, 32.9, 5, zb - 0.3, YR + 0.03, 'concreto', RF);
  techo(5.4, 15.5, 1.9, 5, YR + 0.03, 'concreto', RF);
  techo(22.7, 32.9, 1.9, 5, YR + 0.03, 'concreto', RF);
  caja(5.1, 15.8, YR, YP, 1.6, 1.9, 'liso', W);
  caja(22.4, 33.2, YR, YP, 1.6, 1.9, 'liso', W);
  caja(5.1, 5.4, YR, YP, 1.9, zb, 'liso', W);
  caja(32.9, 33.2, YR, YP, 1.9, zb, 'liso', W);
  caja(5.4, 32.9, YR, YP, zb - 0.3, zb, 'liso', W);
  caja(15.5, 15.8, YR, YP, 1.9, 5, 'liso', W);
  caja(22.4, 22.7, YR, YP, 1.9, 5, 'liso', W);
  // lift core and plant
  caja(16.2, 22, YR, 27, 10, 16, 'liso', W2);
  techo(16.3, 21.9, 10.1, 15.9, 27.02, 'concreto', RF);
  ventana('fondo', 18.4, 19.6, YR + 0.1, 26.4, 16, {vidrio: SG, marco: MU});
  caja(8.5, 11.5, YR, 25.7, 20, 23, 'metal', 0xa9adad);
  caja(26.5, 29.5, YR, 25.7, 20, 23, 'metal', 0xa9adad);

  // ---------- two projecting curtain wall bays ----------
  const bays = [[6.3, 14.7], [23.5, 31.9]];
  for (const [a, b] of bays) {
    caja(a, b, Y0, YT, 0.1, 1.6, 'vidrio', DG);
    caja(a, b, 4.5, Y0, 0, 1.6, 'liso', W);
    caja(a, b, YT, YP - 0.05, 0, 1.6, 'liso', W);
    for (let j = 0; j <= 12; j++) {
      const y = Y0 + j * FH / 2;
      const lo = Math.max(Y0, y - 0.035), hi = Math.min(YT, y + 0.035);
      caja(a, b, lo, hi, 0.04, 0.12, 'metal', MU);
      pano('izq', 0.1, 1.6, lo, hi, a - 0.02, 'metal', MU);
      pano('der', 0.1, 1.6, lo, hi, b + 0.02, 'metal', MU);
    }
    for (let i = 0; i <= 6; i++) {
      const x = a + (b - a) * i / 6;
      caja(Math.max(a, x - 0.03), Math.min(b, x + 0.03), Y0, YT, 0.05, 0.12, 'metal', MU);
    }
  }

  // ---------- central glass cylinder ----------
  const cx = 19.1, cz = 4.9, R = 3.3, N = 12;
  const pt = (t, r, y) => [cx - r * Math.cos(t), y, cz - r * Math.sin(t)];
  const band = (t0, t1, r, y0, y1, m, c) =>
    cuad(pt(t0, r, y0), pt(t1, r, y0), pt(t1, r, y1), pt(t0, r, y1), m, c);
  const slab = (y, r, full, m, c) => {
    // horizontal slices between symmetric points
    for (let i = 0; i < N / 2; i++) {
      const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
      cuad(pt(t0, r, y), pt(Math.PI - t0, r, y), pt(Math.PI - t1, r, y), pt(t1, r, y), m, c);
      if (full) cuad(pt(-t0, r, y), pt(Math.PI + t0, r, y), pt(Math.PI + t1, r, y), pt(-t1, r, y), m, c);
    }
  };
  const CB = 8.55, CT = 27.6;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
    band(t0, t1, R - 0.05, CB, CT, 'vidrio', CG);
    band(t0, t1, R, 7.7, CB, 'liso', W);
    band(t0, t1, R, CT, 28, 'liso', W2);
    for (let y = CB + FH / 2; y < CT - 0.3; y += FH / 2)
      band(t0, t1, R - 0.02, y - 0.035, y + 0.035, 'metal', MU);
    band(t0 - 0.009, t0 + 0.009, R - 0.015, CB, CT, 'metal', MU);
    // rear half, only above the roof
    band(t0 + Math.PI, t1 + Math.PI, R - 0.05, YR, CT, 'vidrio', CG);
    band(t0 + Math.PI, t1 + Math.PI, R, CT, 28, 'liso', W2);
    for (let y = 25.4; y < CT; y += FH / 2)
      band(t0 + Math.PI, t1 + Math.PI, R - 0.02, y - 0.035, y + 0.035, 'metal', MU);
  }
  slab(7.7, R, false, 'liso', W2);
  slab(CB, R, false, 'liso', W);
  slab(27.95, R, true, 'concreto', RF);

  // ---------- entrance, recessed double height ----------
  ventana('frente', 15.9, 22.3, 1.2, 7.7, 5.5, {vidrio: 0x4b5b50, marco: 0x59645a, nx: 5, ny: 4});
  ventana('frente', 18, 20.2, 1.2, 3.6, 5.42, {vidrio: 0x34433d, marco: 0x9aa09a, nx: 2, ny: 1});
  // round white column
  for (let i = 0; i < 12; i++) {
    const a = Math.PI * 2 * i / 12, b = Math.PI * 2 * (i + 1) / 12, r = 0.42, px = 21.3, pz = 3.4;
    cuad([px + r * Math.cos(a), 1.2, pz + r * Math.sin(a)], [px + r * Math.cos(b), 1.2, pz + r * Math.sin(b)],
         [px + r * Math.cos(b), 7.72, pz + r * Math.sin(b)], [px + r * Math.cos(a), 7.72, pz + r * Math.sin(a)], 'liso', W);
  }

  // ---------- plinth, stairs, planters ----------
  caja(5.1, 38, 0, 1.2, 0, 1.6, 'concreto', 0xb5b2aa);
  caja(15.8, 22.4, 0, 1.2, 1.6, 5.5, 'concreto', 0xb5b2aa);
  for (let k = 1; k <= 5; k++) {
    const z = -1.5 + (k - 1) * 0.3, h = 0.2 * k;
    caja(13.4, 32.9, 0, h - 0.05, z + 0.03, 0, 'liso', 0x25272a);
    caja(13.4, 32.9, h - 0.05, h, z, 0, 'concreto', 0xc9c7c0);
  }
  caja(32.9, 38, 0, 1.3, -1.4, 0, 'concreto', ST);
  caja(33.1, 37.8, 1.3, 1.6, -1.2, -0.2, 'liso', 0x4d6b35);
  caja(5.1, 13.4, 0, 1.2, -1.4, 0, 'concreto', ST);
  caja(5.2, 6.6, 1.2, 1.45, -1.3, -0.3, 'liso', 0x4d6b35);
  baranda('frente', 6.8, 13.3, 1.2, -1.3, {alto: 0.95, color: 0xa8acad, cada: 0.9});

  // ---------- shopfronts ----------
  const disco = (x, y, r, z, c) => {
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + Math.PI * i / 10, b = a + Math.PI / 10;
      const ya = y + r * Math.sin(a), yb = y + r * Math.sin(b);
      const ra = r * Math.cos(a), rb = r * Math.cos(b);
      cuad([x - ra, ya, z], [x + ra, ya, z], [x + rb, yb, z], [x - rb, yb, z], 'liso', c);
    }
  };
  const zs = 0.8;
  caja(6.3, 14.7, 1.2, 4.5, zs, 1.6, 'liso', W);
  caja(23.5, 31.9, 1.2, 4.5, zs, 1.6, 'liso', W);

  // Banco Popular
  caja(6.6, 14.6, 3.6, 4.45, zs - 0.15, zs, 'liso', GREEN);
  caja(6.85, 7.4, 3.75, 4.3, zs - 0.2, zs - 0.15, 'liso', 0xf4f6f2);
  caja(7.02, 7.23, 3.95, 4.14, zs - 0.22, zs - 0.2, 'liso', GREEN);
  aviso('frente', 7.5, 10.7, 3.68, 4.38, zs - 0.18, 'banco popular', {fondo: GREEN, tinta: 0xffffff});
  aviso('frente', 11.5, 13.2, 3.75, 4.3, zs - 0.18, 'AVAL', {fondo: GREEN, tinta: 0xffffff});
  ventana('frente', 6.7, 8.7, 1.35, 3.5, zs, {vidrio: 0x53666a, marco: 0xc4c8c8, nx: 2, ny: 1});
  ventana('frente', 8.8, 11.9, 1.25, 3.5, zs, {vidrio: 0x5d7474, marco: 0xc4c8c8, nx: 3, ny: 1});
  ventana('frente', 12.5, 14.4, 1.35, 3.5, zs, {vidrio: 0x5d7474, marco: 0xc4c8c8, nx: 2, ny: 1});

  // address on the white pier
  aviso('frente', 22.45, 23.45, 3.2, 3.8, 1.55, 'Carrera 11 93-53', {fondo: W, tinta: 0x33363a});

  // right hand shops
  ventana('frente', 23.8, 25.8, 1.4, 3.6, zs, {vidrio: 0x53605f, marco: 0xd5d7d5, nx: 2, ny: 1});
  ventana('frente', 26.6, 28.6, 1.4, 3.6, zs, {vidrio: 0x5b5148, marco: 0xd5d7d5, nx: 2, ny: 1});
  disco(26.9, 2.8, 0.75, zs - 0.12, 0xf3f1ee);
  aviso('frente', 26.4, 27.4, 2.6, 3.0, zs - 0.14, 'UETIS', {fondo: 0xf3f1ee, tinta: 0xc02a3a});
  caja(28.8, 31.8, 1.2, 3.75, zs - 0.06, zs, 'liso', 0x8a6a45);
  ventana('frente', 28.95, 30.2, 1.25, 3.6, zs - 0.06, {vidrio: 0x46382b, marco: 0x5c4229, nx: 2, ny: 1});
  ventana('frente', 30.35, 31.65, 1.25, 3.6, zs - 0.06, {vidrio: 0x7a6748, marco: 0x5c4229, nx: 2, ny: 1});

  // ---------- low right annex (Malú) ----------
  caja(33.2, 38, 0, 4.9, 1.6, 14, 'liso', W);
  techo(33.4, 37.8, 1.8, 13.8, 4.92, 'concreto', RF);
  caja(31.9, 38, 3.75, 5.15, 1.1, 1.65, 'liso', W);
  caja(37.8, 38, 4.9, 5.15, 1.65, 14, 'liso', W);
  caja(33.2, 37.8, 4.9, 5.15, 13.8, 14, 'liso', W);
  ventana('frente', 33.4, 37.8, 1.3, 3.7, 1.6, {vidrio: 0x3a3029, marco: 0x24211f, nx: 5, ny: 1});
  disco(35.6, 4.45, 0.62, 1.05, 0xe8eaf0);
  disco(35.6, 4.45, 0.56, 1.02, 0x1d2f78);
  aviso('frente', 35.17, 36.03, 4.28, 4.62, 1.0, 'MALÚ', {fondo: 0x1d2f78, tinta: 0xffffff});
  for (const x of [32.5, 37.4]) {
    caja(x - 0.25, x + 0.25, 1.2, 2.6, 0.2, 0.7, 'liso', 0x2c4384);
    caja(x - 0.2, x + 0.2, 2.6, 3.0, 0.25, 0.65, 'liso', 0x6d8546);
  }

  // ---------- low left garage wing, set back ----------
  caja(0.15, 5.1, 0, 4.4, 16.6, zb, 'liso', W);
  techo(0.35, 5.1, 16.8, zb - 0.2, 4.42, 'concreto', RF);
  caja(0.15, 5.1, 4.4, 4.7, 16.6, 16.8, 'liso', W);
  caja(0.15, 0.35, 4.4, 4.7, 16.8, zb, 'liso', W);
  caja(0.35, 5.1, 4.4, 4.7, zb - 0.2, zb, 'liso', W);
  pano('frente', 0.6, 3.2, 0, 2.8, 16.56, 'metal', 0x4b4f50);
  for (let k = 1; k < 7; k++) pano('frente', 0.6, 3.2, k * 0.4 - 0.02, k * 0.4 + 0.02, 16.54, 'metal', 0x2f3233);
  ventana('frente', 3.5, 4.8, 1.2, 2.8, 16.6, {vidrio: SG, marco: MU, nx: 2, ny: 1});

  // ---------- side facades: stepped glass panels and ribbons ----------
  const op = (nx, ny) => ({vidrio: SG, marco: 0x23292b, nx, ny, grosor: 0.06});
  for (const [cara, p] of [['izq', 5.1], ['der', 33.2]]) {
    const fy = i => Y0 + FH * i;
    ventana(cara, 4, 11.4, fy(0), fy(5) - 0.45, p, op(4, 10));
    ventana(cara, 13.2, 21, fy(0), fy(3) - 0.45, p, op(4, 6));
    for (let i = 0; i < 6; i++) {
      const z0 = i === 5 ? 4 : i >= 3 ? 13.2 : 22.8;
      ventana(cara, z0, 32.4, fy(i) + 0.85, fy(i) + 2.62, p, op(Math.round((32.4 - z0) / 1.85), 1));
    }
  }

  // ---------- back facade ----------
  for (let i = 0; i < 6; i++) {
    const y = Y0 + FH * i;
    ventana('fondo', 6.6, 14.6, y + 0.85, y + 2.62, zb, op(5, 1));
    ventana('fondo', 23.7, 31.7, y + 0.85, y + 2.62, zb, op(5, 1));
    ventana('fondo', 17.6, 20.6, y + 0.85, y + 2.62, zb, op(2, 1));
  }
  ventana('fondo', 7, 10, 1.4, 3.4, zb, op(2, 1));
  ventana('fondo', 28, 31, 1.4, 3.4, zb, op(2, 1));
  pano('fondo', 18.1, 20.1, 0, 2.6, zb + 0.03, 'metal', 0x55595a);
}
