export const medidas = { ancho: 15, fondo: 17.4, alto: 22 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const K = 2.6 / 15;
  const Q = (x, d) => x * K + d;            // depth measured from the oblique lot line
  const BR = 0xb8705a, BR2 = 0xa9593f, BRD = 0x98482f, BL = 0x64809f, BLD = 0x557190;
  const FR = 0x3a302a, GL = 0x4a5b68, CU = 0xc6cdd2, FE = 0x4a3f38, CO = 0x9a968e;
  const XL = 0.3, XR = 14.85, ZB = 17.3, H0 = 3.0, HF = 2.6, ROOF = 18.6;
  const fl = k => H0 + HF * k;

  // vertical prism over a quadrilateral plan [x, z]
  function prisma(p, y0, y1, mat, col, topCol){
    for (let i = 0; i < 4; i++){
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]], [b[0], y0, b[1]], mat, col);
    }
    const c = topCol === undefined ? col : topCol;
    const m = topCol === undefined ? mat : 'concreto';
    cuad([p[0][0], y1, p[0][1]], [p[3][0], y1, p[3][1]], [p[2][0], y1, p[2][1]], [p[1][0], y1, p[1][1]], m, c);
    cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], mat, col);
  }
  // box following the oblique facade
  function ob(x0, x1, y0, y1, d0, d1, mat, col){
    prisma([[x0, Q(x0, d0)], [x1, Q(x1, d0)], [x1, Q(x1, d1)], [x0, Q(x0, d1)]], y0, y1, mat, col);
  }
  // same box without its back face, for small parts attached to a wall (back is never visible)
  function obs(x0, x1, y0, y1, d0, d1, mat, col){
    const a0 = Q(x0, d0), b0 = Q(x1, d0), a1 = Q(x0, d1), b1 = Q(x1, d1);
    cuad([x0, y0, a0], [x0, y1, a0], [x1, y1, b0], [x1, y0, b0], mat, col);
    cuad([x1, y0, b0], [x1, y1, b0], [x1, y1, b1], [x1, y0, b1], mat, col);
    cuad([x0, y0, a1], [x0, y1, a1], [x0, y1, a0], [x0, y0, a0], mat, col);
    cuad([x0, y1, a0], [x0, y1, a1], [x1, y1, b1], [x1, y1, b0], mat, col);
    cuad([x0, y0, a0], [x1, y0, b0], [x1, y0, b1], [x0, y0, a1], mat, col);
  }
  // volume with oblique front and straight back
  function vol(x0, x1, y0, y1, d0, zb, mat, col, topCol){
    prisma([[x0, Q(x0, d0)], [x1, Q(x1, d0)], [x1, zb], [x0, zb]], y0, y1, mat, col, topCol);
  }
  function op(x0, x1, y0, y1, d, mat, col){
    cuad([x0, y0, Q(x0, d)], [x0, y1, Q(x0, d)], [x1, y1, Q(x1, d)], [x1, y0, Q(x1, d)], mat, col);
  }
  // window on the oblique facade; vs = vertical mullions, h = transom (fractions)
  function ven(x0, x1, y0, y1, d, vidrio, vs, h){
    const g = 0.06, a = d - 0.07;
    op(x0, x1, y0, y1, d - 0.025, 'vidrio', vidrio);
    obs(x0, x1, y0, y0 + g, a, d, 'metal', FR);
    obs(x0, x1, y1 - g, y1, a, d, 'metal', FR);
    obs(x0, x0 + g, y0 + g, y1 - g, a, d, 'metal', FR);
    obs(x1 - g, x1, y0 + g, y1 - g, a, d, 'metal', FR);
    for (const v of vs){
      const x = x0 + (x1 - x0) * v;
      obs(x - 0.025, x + 0.025, y0 + g, y1 - g, a + 0.01, d, 'metal', FR);
    }
    if (h){
      const y = y0 + (y1 - y0) * h;
      obs(x0 + g, x1 - g, y - 0.025, y + 0.025, a + 0.01, d, 'metal', FR);
    }
  }

  // ---------- MASSING ----------
  ob(XL, XR, 0, 0.06, 0.02, 2.2, 'concreto', CO);
  vol(XL, 14.5, 0, H0, 2.1, ZB, 'ladrillo', BR2);
  vol(3.6, 14.5, H0, ROOF, 1.15, ZB, 'liso', BL, 0x8b8882);
  vol(XL, 3.6, H0, 16.0, 0.9, ZB, 'ladrillo', BR, 0x8f7f74);
  vol(1.7, 3.6, 16.0, ROOF, 3.4, ZB, 'ladrillo', BR, 0x8b8882);
  vol(13.8, XR, H0, 18.8, 0.9, 5.2, 'ladrillo', BR);
  caja(14.4, XR, 0, H0, 4.7, 5.2, 'ladrillo', BR2);

  // terrace parapet over the left brick block
  ob(XL, 3.6, 16.0, 16.9, 0.9, 1.1, 'ladrillo', BR);
  caja(XL, XL + 0.2, 16.0, 16.9, Q(XL, 1.0), ZB, 'ladrillo', BR);
  caja(XL, 1.7, 16.0, 16.9, ZB - 0.2, ZB, 'ladrillo', BR);
  ob(XL - 0.05, 3.6, 16.88, 16.97, 0.86, 1.14, 'concreto', 0x6b4a3d);

  // ---------- MAIN FACADE ----------
  // corner windows of the left block, floors 1 to 5
  for (let k = 0; k < 5; k++){
    const y = fl(k), z0 = Q(XL, 0.9);
    ven(XL, 1.55, y + 0.85, y + 2.3, 0.9, k === 3 ? GL : CU, [0.55], 0);
    ventana('izq', z0, z0 + 1.7, y + 0.85, y + 2.3, XL, {vidrio: k % 2 ? GL : CU, marco: FR, nx: 2, saliente: 0.06});
    ob(XL - 0.1, 1.65, y + 0.71, y + 0.85, 0.77, 0.95, 'ladrillo', BRD);
    caja(XL - 0.1, XL + 0.05, y + 0.71, y + 0.85, z0 - 0.1, z0 + 1.8, 'ladrillo', BRD);
    ob(XL - 0.05, 1.6, y + 2.3, y + 2.4, 0.83, 0.95, 'ladrillo', BR2);
  }
  ven(1.9, 3.3, 16.8, 18.2, 3.4, GL, [0.5], 0);

  // narrow blue strips with small high windows
  for (const [a, b, r] of [[3.6, 4.9, 0], [12.5, 13.8, 1]]){
    for (let k = 0; k < 6; k++){
      const y = fl(k), top = k === 5;
      ven(a + 0.06, b - 0.04, y + (top ? 1.55 : 1.82), y + 2.4, 1.15,
        (k + r) % 3 === 2 ? CU : GL, [0.36, 0.72], 0);
      ob(a, b, y + (top ? 1.48 : 1.75), y + (top ? 1.55 : 1.82), 1.03, 1.15, 'liso', 0x3b4654);
      const c = (a + b) / 2 + 0.05;
      ob(c - 0.09, c + 0.09, y + 0.65, y + 0.86, 1.12, 1.15, 'metal', 0x46515c);
    }
    ob(a, b, ROOF, 18.95, 1.15, 1.35, 'liso', BL);
  }
  // rain pipes beside the strips
  ob(3.62, 3.7, H0, 18.6, 0.98, 1.15, 'metal', 0x4b342c);
  ob(12.51, 12.58, H0, 18.6, 1.02, 1.15, 'metal', 0x4b342c);
  // flues
  ob(3.85, 3.97, fl(1) + 2.05, fl(1) + 2.17, 0.65, 1.15, 'metal', 0xb8b2a4);
  ob(3.85, 3.97, fl(3) + 2.05, fl(3) + 2.17, 0.65, 1.15, 'metal', 0xb8b2a4);
  ob(13.55, 13.67, fl(3) + 1.95, fl(3) + 2.75, 0.95, 1.15, 'metal', 0x8a5a35);

  // brick piers with splayed inner side and toothed edge
  const PT = 20.2;
  prisma([[4.9, Q(4.9, 0.45)], [5.75, Q(5.75, 0.45)], [6.3, Q(6.3, 1.16)], [4.9, Q(4.9, 1.16)]], H0, PT, 'ladrillo', BR);
  prisma([[11.65, Q(11.65, 0.45)], [12.5, Q(12.5, 0.45)], [12.5, Q(12.5, 1.16)], [11.1, Q(11.1, 1.16)]], H0, PT, 'ladrillo', BR);
  ob(4.9, 6.3, ROOF, PT, 1.16, 1.9, 'ladrillo', BR);
  ob(11.1, 12.5, ROOF, PT, 1.16, 1.9, 'ladrillo', BR);
  for (let y = H0 + 0.05; y < PT - 0.12; y += 0.2){
    obs(5.7, 5.83, y, y + 0.1, 0.44, 0.58, 'ladrillo', BRD);
    obs(11.57, 11.7, y, y + 0.1, 0.44, 0.58, 'ladrillo', BRD);
  }

  // central blue bay: two window columns with a blue fin between them
  ob(8.55, 8.85, H0, 18.75, 0.8, 1.15, 'liso', BLD);
  const izqC = [GL, GL, GL, GL, CU, GL], derC = [GL, CU, CU, GL, GL, CU];
  for (let k = 0; k < 6; k++){
    const y0 = fl(k) + 0.8, y1 = fl(k) + 2.42;
    ven(6.36, 8.5, y0, y1, 1.15, izqC[k], [0.24], 0.23);
    ven(8.9, 11.04, y0, y1, 1.15, derC[k], [0.75], 0.23);
    ob(6.3, 8.55, y0 - 0.07, y0, 1.02, 1.15, 'liso', 0x39424e);
    ob(8.85, 11.1, y0 - 0.07, y0, 1.02, 1.15, 'liso', 0x39424e);
  }
  // partly drawn curtains and blinds
  op(6.95, 8.42, fl(1) + 1.98, fl(1) + 2.35, 1.12, 'liso', 0xe2e4e4);
  op(8.97, 9.65, fl(0) + 1.22, fl(0) + 2.35, 1.12, 'liso', 0xd6d8d2);
  op(7.25, 7.95, fl(3) + 1.22, fl(3) + 2.35, 1.12, 'liso', 0xdedfdd);
  op(9.75, 10.05, fl(4) + 1.22, fl(4) + 2.35, 1.12, 'liso', 0xdedfdd);
  // white diamond security grille on the first left window
  {
    const x0 = 6.44, x1 = 8.42, y0 = fl(0) + 0.88, y1 = fl(0) + 2.34, w = x1 - x0, h = y1 - y0, t = 0.018;
    for (let s = 0.2; s < w + h; s += 0.22){
      const a0 = Math.max(0, s - h), a1 = Math.min(w, s);
      const P = (a, b) => [x0 + a, y0 + b, Q(x0 + a, 1.065)];
      const b0 = s - a0, b1 = s - a1;
      cuad(P(a0, b0 - t), P(a0, b0), P(a1, b1 + t), P(a1, b1), 'metal', 0xd9dad8);
      cuad(P(w - a0, b0 - t), P(w - a0, b0), P(w - a1, b1 + t), P(w - a1, b1), 'metal', 0xd9dad8);
    }
  }
  // central brick parapet with corbelled cornice, left half higher
  for (const [a, b, t, d] of [[6.3, 8.85, 19.65, 0.95], [8.85, 11.1, 19.4, 1.1]]){
    ob(a, b, 18.5, t, d, 1.5, 'ladrillo', BR);
    ob(a, b, t - 0.42, t - 0.32, d - 0.06, d, 'ladrillo', BRD);
    for (let x = a + 0.05; x < b - 0.1; x += 0.2)
      obs(x, x + 0.1, t - 0.32, t - 0.22, d - 0.11, d, 'ladrillo', BRD);
    ob(a, b, t - 0.22, t - 0.1, d - 0.14, d, 'ladrillo', BR2);
    ob(a, b, t - 0.1, t, d - 0.2, d, 'ladrillo', BR);
  }

  // address plate on the right brick block
  caja(13.95, 14.5, 4.25, 4.5, 3.29, 3.5, 'metal', 0x20242a);
  aviso('frente', 13.95, 14.5, 4.25, 4.5, 3.28, '147-87', {fondo: 0x20242a, tinta: 0xf2f2f2});

  // ---------- GROUND FLOOR ----------
  ob(XL, 14.5, 2.78, 3.0, 1.95, 2.1, 'concreto', 0x4a3b35);
  ven(0.8, 2.6, 1.0, 2.4, 2.1, GL, [0.33, 0.66], 0);
  ob(3.4, 3.65, 0, H0, 1.2, 2.1, 'ladrillo', BR2);
  ob(11.2, 13.3, 1.35, 2.45, 2.0, 2.1, 'metal', 0x3c302b);
  for (let i = 0; i < 5; i++)
    ob(11.3 + i * 0.4, 11.6 + i * 0.4, 1.5, 2.3, 1.97, 2.0, 'metal', 0x75665c);
  for (const x of [5.2, 7.4, 9.6])
    ob(x, x + 1.5, 0.05, 0.2, 1.65, 1.82, 'concreto', 0xcfc49a);

  // perimeter railing along the lot line
  const D = 0.3;
  for (let i = 0; i <= 72; i++){
    const x = 0.35 + i * 0.2, z = Q(x, D);
    caja(x - 0.016, x + 0.016, 0.05, 2.55, z - 0.016, z + 0.016, 'metal', FE);
    cuad([x - 0.02, 2.55, Q(x, D)], [x + 0.02, 2.55, Q(x, D)], [x + 0.02, 2.95, Q(x, 0.06)], [x - 0.02, 2.95, Q(x, 0.06)], 'metal', FE);
    if (i < 72){
      const u = i % 2 ? 2.52 : 2.32, v = i % 2 ? 2.32 : 2.52;
      cuad([x, u, z], [x, u + 0.03, z], [x + 0.2, v + 0.03, Q(x + 0.2, D)], [x + 0.2, v, Q(x + 0.2, D)], 'metal', FE);
    }
  }
  for (const y of [0.2, 2.1, 2.3, 2.52])
    ob(0.33, 14.8, y, y + 0.045, D - 0.025, D + 0.025, 'metal', FE);
  for (const x of [0.33, 3.2, 4.4, 7.6, 11.0, 14.72])
    ob(x, x + 0.09, 0.05, 2.6, D - 0.045, D + 0.045, 'metal', FE);

  // ---------- RIGHT SIDE (blue bays, brick piers and big arch) ----------
  const XB = 14.5;
  caja(14.4, XR, 0, 19.6, 6.4, 7.2, 'ladrillo', BR);
  caja(14.4, XR, 0, 19.6, 10.8, 11.6, 'ladrillo', BR);
  caja(14.2, 14.92, 0, 19.9, 13.2, 14.1, 'ladrillo', BR);
  caja(14.4, XR, 0, 18.8, 14.1, ZB, 'ladrillo', BR);
  const cz = 9, R = 1.8, ys = 16.6, N = 14;
  for (let i = 0; i < N; i++){
    const a = Math.PI * (1 - i / N), b = Math.PI * (1 - (i + 1) / N);
    const za = cz + R * Math.cos(a), zb = cz + R * Math.cos(b);
    const ya = ys + R * Math.sin(a), yb = ys + R * Math.sin(b);
    cuad([XR, ya, za], [XR, 19.6, za], [XR, 19.6, zb], [XR, yb, zb], 'ladrillo', BR);
    cuad([XB, ya, za], [XR, ya, za], [XR, yb, zb], [XB, yb, zb], 'ladrillo', BR2);
  }
  caja(14.3, 14.52, ROOF, 19.6, 7.2, 10.8, 'ladrillo', BR);
  techo(14.3, XR, 7.2, 10.8, 19.6, 'ladrillo', BR2);
  for (let k = 0; k < 6; k++){
    const y = fl(k);
    ventana('der', 5.3, 6.3, y + 1.0, y + 2.35, XB, {vidrio: k % 2 ? CU : GL, marco: FR, nx: 2});
    if (k < 5){
      ventana('der', 7.3, 8.95, y + 0.9, y + 2.3, XB, {vidrio: k % 3 === 1 ? GL : CU, marco: FR, nx: 2});
      ventana('der', 9.05, 10.7, y + 0.9, y + 2.3, XB, {vidrio: k % 2 ? CU : GL, marco: FR, nx: 2});
    } else {
      ventana('der', 7.9, 10.1, y + 0.55, y + 1.75, XB, {vidrio: CU, marco: FR, nx: 3});
    }
    ventana('der', 11.7, 13.1, y + 0.9, y + 2.3, XB, {vidrio: k % 2 ? GL : CU, marco: FR, nx: 2});
    ventana('der', 14.7, 16.7, y + 0.9, y + 2.3, XR, {vidrio: k % 3 ? GL : CU, marco: FR, nx: 3});
  }
  // side entrance under the arch
  ventana('der', 7.9, 10.1, 0.05, 2.4, XB, {vidrio: GL, marco: FR, nx: 3});
  caja(XB, 14.9, 2.55, 2.75, 7.2, 10.8, 'concreto', 0x4f6c8c);
  ventana('der', 14.7, 16.7, 1.1, 2.3, XR, {vidrio: GL, marco: FR, nx: 3});

  // ---------- LEFT SIDE ----------
  pano('izq', 7.2, 11.4, H0, 16.0, XL - 0.02, 'liso', BL);
  caja(0.17, XL + 0.05, 0, 17.3, 6.4, 7.2, 'ladrillo', BR);
  caja(0.2, XL + 0.05, 0, 17.3, 11.4, 12.2, 'ladrillo', BR);
  for (let k = 0; k < 5; k++){
    const y = fl(k);
    ventana('izq', 7.35, 9.2, y + 0.8, y + 2.4, XL - 0.02, {vidrio: k % 2 ? CU : GL, marco: FR, nx: 2, saliente: 0.05});
    ventana('izq', 9.4, 11.25, y + 0.8, y + 2.4, XL - 0.02, {vidrio: k % 3 ? GL : CU, marco: FR, nx: 2, saliente: 0.05});
    ventana('izq', 13.6, 15.2, y + 0.9, y + 2.3, XL, {vidrio: GL, marco: FR, nx: 2, saliente: 0.05});
  }
  for (const z of [5.0, 8.4, 12.8])
    ventana('izq', z, z + 1.8, 16.9, 18.2, 1.7, {vidrio: GL, marco: FR, nx: 2});

  // ---------- BACK ----------
  pano('fondo', 3.6, 14.5, H0, ROOF, ZB + 0.01, 'ladrillo', BR);
  for (let k = 0; k < 6; k++){
    const y = fl(k);
    for (const x of [1.9, 4.6, 7.5, 9.6, 12.3])
      ventana('fondo', x, x + 1.5, y + 0.9, y + 2.3, ZB + 0.01, {vidrio: (k + Math.floor(x)) % 3 ? GL : CU, marco: FR, nx: 2, saliente: 0.05});
  }

  // ---------- ROOF ----------
  caja(1.7, 14.6, ROOF, 19.0, ZB - 0.2, ZB, 'ladrillo', BR);
  caja(1.7, 1.9, ROOF, 19.0, Q(1.7, 3.4), ZB, 'ladrillo', BR);
  ob(1.7, 3.6, ROOF, 19.0, 3.4, 3.6, 'ladrillo', BR);
  caja(3.6, 3.8, ROOF, 19.0, Q(3.6, 1.2), Q(3.6, 3.6), 'ladrillo', BR);
  caja(14.3, 14.5, ROOF, 19.0, 4.0, ZB, 'ladrillo', BR);
  // ochre water tank and lift tower
  caja(9.4, 12.8, ROOF, 21.85, 8.0, 11.4, 'concreto', 0xb99a58);
  caja(9.3, 12.9, 21.85, 22.0, 7.9, 11.5, 'concreto', 0xa48a55);
  pano('der', 8.7, 10.7, 18.8, 20.9, 12.81, 'ladrillo', 0xb98468);
  caja(5.6, 8.2, ROOF, 20.6, 10.0, 13.2, 'ladrillo', BR2);
  ventana('frente', 6.3, 7.5, 19.2, 20.2, 10.0, {vidrio: GL, marco: FR, nx: 2});
}
