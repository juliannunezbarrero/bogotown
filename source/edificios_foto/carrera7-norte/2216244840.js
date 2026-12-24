export const medidas = { ancho: 41, fondo: 86.3, alto: 13.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa0593f, BR2 = 0x8a4a35, BR3 = 0x7a4130, CON = 0xa89f93, DK = 0x2b2d2f;
  const GL = 0x2c363b, MET = 0x8b9a90, MET2 = 0x74837a, WH = 0xd9d9d4;
  const F = x => x * 6.9 / 41;                         // oblique street front
  const L = z => z * 4.1 / 78.9;                       // slanted left lot line
  const B = x => 78.9 + (x - 4.1) * 7.4 / 36.9 - 0.3;  // oblique back wall
  const XL = 0.45, XR = 40.95;

  // prism following the oblique front; d = depth behind the facade line
  const ob = (x0, x1, y0, y1, d0, d1, m, c) => {
    const p = (x, y, d) => [x, y, F(x) + d];
    cuad(p(x0,y0,d0), p(x1,y0,d0), p(x1,y1,d0), p(x0,y1,d0), m, c);
    cuad(p(x1,y0,d1), p(x0,y0,d1), p(x0,y1,d1), p(x1,y1,d1), m, c);
    cuad(p(x0,y0,d1), p(x0,y0,d0), p(x0,y1,d0), p(x0,y1,d1), m, c);
    cuad(p(x1,y0,d0), p(x1,y0,d1), p(x1,y1,d1), p(x1,y1,d0), m, c);
    cuad(p(x0,y1,d0), p(x1,y1,d0), p(x1,y1,d1), p(x0,y1,d1), m, c);
    cuad(p(x0,y0,d1), p(x1,y0,d1), p(x1,y0,d0), p(x0,y0,d0), m, c);
  };
  const of = (x0, x1, y0, y1, d, m, c) =>
    cuad([x0,y0,F(x0)+d], [x1,y0,F(x1)+d], [x1,y1,F(x1)+d], [x0,y1,F(x0)+d], m, c);

  // ---------- solid core of the hall ----------
  caja(5, 40.7, 0, 9, 10, 78, 'ladrillo', BR);

  // ---------- front block with stepped parapet ----------
  ob(XL, XR, 0, 5, 0.9, 8, 'ladrillo', BR3);
  const tr = [[XL, 18, 10.7], [18, 29.3, 12], [29.3, XR, 13.4]];
  for (const [a, b, h] of tr) {
    ob(a, b, 5, h - 0.7, 0, 8, 'ladrillo', BR);
    ob(a, b, h - 0.7, h, 0, 0.35, 'ladrillo', BR);
    ob(a, b, h - 0.7, h, 7.65, 8, 'ladrillo', BR);
    ob(a, a + 0.35, h - 0.7, h, 0.35, 7.65, 'ladrillo', BR);
    ob(b - 0.35, b, h - 0.7, h, 0.35, 7.65, 'ladrillo', BR);
    of(a + 0.35, b - 0.35, h - 0.7, h - 0.6, 0.37, 'concreto', CON);
    ob(a, b, h, h + 0.14, -0.06, 0.41, 'concreto', 0x8d6a5a);
    ob(a, b, h, h + 0.14, 7.6, 8, 'concreto', 0x8d6a5a);
    // subtle brick courses
    for (let y = 7.6; y < h - 0.5; y += 1.25) of(a, b, y, y + 0.06, -0.015, 'ladrillo', BR2);
  }

  // sloping brick skirt and concrete fascia above the shops
  cuad([XL,5.35,F(XL)-0.7], [XR,5.35,F(XR)-0.7], [XR,6.4,F(XR)-0.03], [XL,6.4,F(XL)-0.03], 'ladrillo', BR2);
  for (const x of [XL, XR])
    cuad([x,5.35,F(x)-0.7], [x,5.35,F(x)], [x,6.4,F(x)], [x,6.4,F(x)-0.03], 'ladrillo', BR2);
  ob(XL, XR, 5, 5.35, -0.75, 0, 'concreto', CON);
  ob(XL, XR, 6.4, 6.55, -0.12, 0, 'concreto', 0xb48a75);

  // ---------- shopfronts ----------
  const n = 8, w = (XR - XL) / n;
  for (let i = 0; i <= n; i++) {
    const c = XL + i * w;
    const a = i === 0 ? XL : c - 0.4, b = i === n ? XR : c + 0.4;
    ob(a, b, 0, 5, 0, 0.9, 'ladrillo', BR);
    ob(a, b, 0, 0.35, -0.05, 0, 'concreto', 0x77706a);
    if (i > 0 && i < n) of(c - 0.04, c + 0.04, 6.55, 10.6, -0.02, 'ladrillo', BR2);
  }
  const signs = ['', 'LOCAL', 'CAFETERIA', 'JO.KO', 'DROGUERIA', 'SUPER', 'ENTRADA', 'KAMANA'];
  const cols = [0x6d6d69, 0x55595a, 0x8a3b30, WH, 0x3d5548, WH, 0xcfcac0, 0x2447a8];
  for (let i = 0; i < n; i++) {
    const a = XL + i * w + 0.4, b = XL + (i + 1) * w - 0.4, W = b - a;
    ob(a, b, 3.85, 5, 0.6, 0.9, 'liso', i === 7 ? 0x2447a8 : 0x4a4644);
    if (i === 0) {
      of(a, b, 0, 3.85, 0.86, 'metal', 0x6f7476);
      for (let y = 0.3; y < 3.8; y += 0.35) of(a, b, y, y + 0.05, 0.84, 'metal', 0x53585a);
    } else {
      of(a, b, 0.15, 3.85, 0.84, 'vidrio', GL);
      ob(a, b, 0, 0.18, 0.76, 0.9, 'concreto', 0x6a6561);
      const k = 4;
      for (let j = 0; j <= k; j++) {
        const x = a + (W - 0.08) * j / k;
        ob(x, x + 0.08, 0.15, 3.85, 0.77, 0.86, 'metal', i % 2 ? DK : 0xa3a6a5);
      }
      ob(a, b, 2.6, 2.7, 0.77, 0.86, 'metal', i % 2 ? DK : 0xa3a6a5);
      // door leaf pull rails and window posters
      const dx = a + W / 2;
      ob(dx - 0.12, dx - 0.06, 0.9, 1.6, 0.7, 0.8, 'metal', 0xc5c8c8);
      ob(dx + 0.14, dx + 0.2, 0.9, 1.6, 0.7, 0.8, 'metal', 0xc5c8c8);
      if (i === 3 || i === 5) of(a + 0.15, a + W / 4 - 0.08, 0.6, 2.3, 0.8, 'liso', i === 3 ? 0xc9c4b4 : 0xb8453a);
      // sign box, axis-aligned so its lettering sits flat
      const s0 = a + 0.5, s1 = b - 0.5, z0 = F(s0) + 0.12;
      caja(s0, s1, 4.02, 4.82, z0, F(s1) + 0.7, 'liso', cols[i]);
      const claro = cols[i] === WH || cols[i] === 0xcfcac0;
      aviso('frente', s0, s1, 4.02, 4.82, z0 - 0.02, signs[i], {fondo: cols[i], tinta: claro ? 0x7a2a24 : 0xffffff});
    }
  }

  // dark lettering high on the right-hand parapet
  const t = 'Super';
  for (let i = 0; i < t.length; i++) {
    const a = 35.7 + i * 0.92;
    aviso('frente', a, a + 0.9, 11.35, 12.5, F(a) - 0.03, t[i], {fondo: BR, tinta: 0x1d3328});
  }

  // ---------- hall walls ----------
  const xw = z => L(z) + 0.45;
  const zf = 7.9, zb = B(4.5);
  cuad([xw(zf),0,zf], [xw(zb),0,zb], [xw(zb),9.32,zb], [xw(zf),9.32,zf], 'ladrillo', BR);
  cuad([XR,0,F(XR)+7.9], [XR,0,B(XR)], [XR,10.1,B(XR)], [XR,10.1,F(XR)+7.9], 'ladrillo', BR);
  const xb = xw(zb);
  cuad([xb,0,B(xb)], [XR,0,B(XR)], [XR,10.9,B(XR)], [xb,10.9,B(xb)], 'ladrillo', BR);
  cuad([xb,10.9,B(xb)-0.3], [XR,10.9,B(XR)-0.3], [XR,10.9,B(XR)+0.05], [xb,10.9,B(xb)+0.05], 'concreto', CON);
  cuad([xb,9,B(xb)-0.3], [XR,9,B(XR)-0.3], [XR,10.9,B(XR)-0.3], [xb,10.9,B(xb)-0.3], 'ladrillo', BR2);
  for (const x of [xb, XR])
    cuad([x,9,B(x)-0.3], [x,9,B(x)], [x,10.9,B(x)], [x,10.9,B(x)-0.3], 'ladrillo', BR);

  // left side: base, band, pilasters, openings
  const lado = (z0, z1, y0, y1, o, m, c) =>
    cuad([xw(z0)-o,y0,z0], [xw(z1)-o,y0,z1], [xw(z1)-o,y1,z1], [xw(z0)-o,y1,z0], m, c);
  lado(zf + 0.2, zb, 0, 0.6, 0.03, 'concreto', 0x7d766f);
  lado(zf + 0.2, zb, 8.1, 8.9, 0.03, 'concreto', 0xa39b90);
  lado(zf + 0.2, zb, 5.1, 5.25, 0.03, 'ladrillo', BR3);
  const m = 12, zs = 8.6, pw = (zb - 0.6 - zs) / m;
  for (let i = 0; i <= m; i++) {
    const z = zs + i * pw;
    caja(L(z) + 0.24, L(z) + 0.75, 0, 8.95, z, z + 0.45, 'ladrillo', BR2);
    if (i === m) break;
    const c = z + 0.22 + pw / 2;
    if (i % 4 === 1) {
      const a = c - 1.6, b = c + 1.6;
      lado(a - 0.12, b + 0.12, 0, 4.1, 0.05, 'metal', WH);
      lado(a, b, 0, 4, 0.08, 'metal', 0x46688c);
      for (let y = 0.5; y < 3.9; y += 0.5) lado(a, b, y, y + 0.05, 0.1, 'metal', 0x35506e);
    } else if (i < 2 || i % 4 === 3) {
      ventana('izq', c - 1, c + 1, 1.3, 2.9, xw(c - 1) - 0.03, {vidrio: GL, marco: WH, nx: 2, ny: 1});
    }
    if (i % 2 === 0)
      ventana('izq', c - 1.2, c + 1.2, 6.2, 7.3, xw(c - 1.2) - 0.03, {vidrio: GL, marco: 0x5b5f60, nx: 3, ny: 1});
  }
  // windows on the return of the front block
  ventana('izq', 2.4, 4, 1.2, 2.9, XL - 0.01, {vidrio: GL, marco: WH, nx: 2, ny: 1});
  ventana('izq', 5, 6.6, 6.4, 7.8, XL - 0.01, {vidrio: GL, marco: WH, nx: 2, ny: 1});

  // back: loading doors, high windows, piers
  const atras = (x0, x1, y0, y1, o, mt, c) =>
    cuad([x0,y0,B(x0)+o], [x1,y0,B(x1)+o], [x1,y1,B(x1)+o], [x0,y1,B(x0)+o], mt, c);
  atras(xb, XR, 0, 0.6, 0.03, 'concreto', 0x7d766f);
  const nb = 6, bw = (XR - xb) / nb;
  for (let i = 0; i < nb; i++) {
    const a = xb + i * bw, c = a + bw / 2;
    if (i > 0) atras(a - 0.25, a + 0.25, 0, 10.9, 0.05, 'ladrillo', BR2);
    if (i % 2 === 1) {
      atras(c - 1.9, c + 1.9, 0, 4.3, 0.06, 'metal', 0x5d6263);
      atras(c - 1.75, c + 1.75, 0, 4.15, 0.09, 'metal', 0x9a9f9f);
      for (let y = 0.5; y < 4; y += 0.5) atras(c - 1.75, c + 1.75, y, y + 0.05, 0.11, 'metal', 0x6e7374);
    }
    atras(c - 1.6, c + 1.6, 6.4, 7.6, 0.05, 'metal', 0x5b5f60);
    atras(c - 1.5, c + 1.5, 6.5, 7.5, 0.08, 'vidrio', GL);
  }

  // ---------- low-pitched metal roof ----------
  const Y0 = 9.35, YR = 10.65;
  // v: 0 behind the front block, 1 at the back wall; u: 0 eave, 1 ridge
  const E = [[0.44, F(0.44) + 7.95], [4.12, B(4.12)]];
  const R = [[20.7, F(20.7) + 7.95], [22.5, B(22.5)]];
  const D = [[XR, F(XR) + 7.95], [XR, B(XR)]];
  const at = (e, v, y) => [e[0][0] + (e[1][0] - e[0][0]) * v, y, e[0][1] + (e[1][1] - e[0][1]) * v];
  const franja = (e, v0, v1, dy, mt, c) =>
    cuad(at(e, v0, Y0 + dy), at(R, v0, YR + dy), at(R, v1, YR + dy), at(e, v1, Y0 + dy), mt, c);
  for (const e of [E, D]) {
    franja(e, 0, 1, 0, 'metal', MET);
    for (let i = 1; i < 36; i++) franja(e, i / 36, i / 36 + 0.0012, 0.03, 'metal', MET2);
    for (let i = 0; i < 6; i++) franja(e, (i * 6 + 3.2) / 36, (i * 6 + 3.8) / 36, 0.05, 'liso', 0xc3cdc8);
  }
  // ridge cap
  for (const s of [-0.35, 0.35]) {
    const p = at(R, 0, YR + 0.1), q = at(R, 1, YR + 0.1);
    cuad(p, q, [q[0] + s, YR + 0.03, q[2]], [p[0] + s, YR + 0.03, p[2]], 'metal', MET2);
  }
  // left eave: fascia gutter and soffit
  const e0 = at(E, 0, Y0), e1 = at(E, 1, Y0);
  cuad([e0[0],8.95,e0[2]], [e1[0],8.95,e1[2]], e1, e0, 'metal', 0x66756c);
  cuad([e0[0],8.95,e0[2]], [e1[0],8.95,e1[2]], [xw(e1[2]),8.95,e1[2]], [xw(e0[2]),8.95,e0[2]], 'metal', MET2);
  cuad([e1[0],8.95,e1[2]], [xb,8.95,B(xb)], [xb,9.38,B(xb)], e1, 'metal', 0x66756c);

  // rooftop equipment on the front block
  caja(22, 24.2, 11.25, 12.3, F(22) + 3.2, F(22) + 5, 'metal', 0xa9adab);
  caja(33, 35.4, 12.65, 13.5, F(33) + 3.4, F(33) + 5.4, 'metal', 0xa9adab);
}
