export const medidas = { ancho: 40.2, fondo: 10.0, alto: 6.16 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Service station: long ACP-clad canopy on three oblique pump islands
  const ACP = 0xb4bdca, ACP2 = 0xc6ccd5, AZUL = 0x2f49a8, OSC = 0x25272b, COL = 0x7d838a;
  const YB = 4.7, YL = 5.85, YR = 6.15, XS = 14.6, XR = 39.8, XL = 0.22, ZF = 0.04, ZB = 9.45;
  const K = 0.46 / 1.2;
  const yl = x => 5.9 - 0.95 * (x - XS) / (XR - XS); // fold line of the right half

  // ---------- roof slab ----------
  caja(XL + 0.1, XR - 0.1, 5.0, 5.3, 0.19, ZB - 0.1, 'metal', 0x4a4d52);
  techo(XL + 0.15, XR - 0.15, 0.72, ZB - 0.15, 5.32, 'metal', 0x9a9fa4);
  for (let x = 1.2; x < 39.4; x += 1.2) caja(x, x + 0.06, 5.3, 5.38, 0.72, ZB - 0.15, 'metal', 0x8b9095);

  // ---------- fascias ----------
  caja(XL, XS, YB, YL, ZF, ZF + 0.16, 'liso', ACP);
  caja(XL, XL + 0.16, YB, YL, ZF, ZB, 'liso', ACP);
  caja(XL, XR, YB, YL, ZB - 0.16, ZB, 'liso', ACP);
  caja(XR - 0.16, XR, YB, YR, 0.5, ZB, 'liso', ACP2);
  // folded right half
  cuad([XS, YB, ZF], [XR, YB, ZF], [XR, 4.95, ZF], [XS, 5.9, ZF], 'liso', ACP);
  const zt = ZF + K * (YR - 5.9);
  cuad([XS, 5.9, ZF], [XR, 4.95, ZF], [XR, YR, 0.5], [XS, YR, zt], 'liso', ACP2);
  cuad([XS, YR, zt], [XR, YR, 0.5], [XR, YR, 0.7], [XS, YR, 0.7], 'liso', ACP2);
  cuad([XS, YB, ZF], [XR, YB, ZF], [XR, YB, 0.7], [XS, YB, 0.7], 'liso', 0x6f757d);
  cuad([XR, YB, ZF], [XR, 4.95, ZF], [XR, YR, 0.5], [XR, YB, 0.5], 'liso', ACP2);
  cuad([XS, YL, ZF], [XS, 5.9, ZF], [XS, YR, zt], [XS, YL, zt], 'liso', ACP);
  caja(XS, XR, YB, YR - 0.02, 0.56, 0.7, 'liso', 0x8f959d);
  caja(XS, XS + 0.12, YL - 0.05, YR - 0.01, zt + 0.02, 0.7, 'liso', ACP);
  // thin shadow along the fold
  cuad([XS, 5.88, ZF - 0.012], [XR, 4.93, ZF - 0.012], [XR, 4.955, ZF - 0.012], [XS, 5.905, ZF - 0.012], 'liso', 0x6d7685);

  // ---------- printed protective film on the panels ----------
  const front = (x, y) => [x, y, ZF - 0.02];
  const lean = (x, y) => [x, y, ZF + K * (y - yl(x)) - 0.022];
  const left = (z, y) => [XL - 0.015, y, z];
  const q = (P, a, b, c, d, col) => cuad(P(a[0], a[1]), P(b[0], b[1]), P(c[0], c[1]), P(d[0], d[1]), 'liso', col);
  const logo = (P, s, y0, h) => {
    const cx = s + 0.13 * h, cy = y0 + 0.7 * h, r1 = 0.14 * h, r0 = 0.065 * h;
    for (let k = 0; k < 5; k++) {
      const a = 0.9 + k * 0.92, b = a + 0.92;
      q(P, [cx + r0 * Math.cos(a), cy + r0 * Math.sin(a)], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a)],
        [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b)], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b)], AZUL);
    }
    for (let k = 0; k < 7; k++) { // slanted lettering
      const x = s - 0.26 * h + k * 0.075 * h, y = y0 + 0.6 * h - k * 0.052 * h, w = 0.045 * h, t = 0.095 * h;
      q(P, [x, y], [x + w, y - 0.03 * h], [x + w + 0.03 * h, y + t - 0.03 * h], [x + 0.03 * h, y + t], 0x4a60ad);
    }
    for (let k = 0; k < 3; k++) {
      const x = s - 0.2 * h + k * 0.08 * h, y = y0 + 0.4 * h - k * 0.052 * h, w = 0.05 * h, t = 0.09 * h;
      q(P, [x, y], [x + w, y - 0.03 * h], [x + w + 0.03 * h, y + t - 0.03 * h], [x + 0.03 * h, y + t], 0x4a60ad);
    }
  };
  const dash = (P, s, y) => q(P, [s, y], [s + 0.2, y], [s + 0.2, y + 0.03], [s, y + 0.03], AZUL);
  for (let x = 0.8; x < 14.3; x += 0.92) logo(front, x, YB, YL - YB);
  for (let z = 0.8; z < 9.2; z += 0.92) logo(left, z, YB, YL - YB);
  for (let x = 15.2; x < 39.4; x += 0.92) {
    const h = yl(x + 0.3) - YB;
    if (h > 0.68) logo(front, x, YB, h);
    else logo(lean, x, yl(x - 0.3), YR - yl(x - 0.3));
  }
  for (let x = 0.5; x < 39.4; x += 0.62) {
    dash(front, x, YB + 0.1);
    if (x < 14.2) dash(front, x, YL - 0.08);
    else if (x > 14.8) dash(lean, x, YR - 0.08);
  }
  for (let z = 0.4; z < 9.1; z += 0.62) { dash(left, z, YB + 0.1); dash(left, z, YL - 0.08); }

  // ---------- right end: old red sign half covered ----------
  const der = d => (z, y) => [XR + d, y, z];
  const D1 = der(0.02), D2 = der(0.035);
  q(D1, [0.7, 5.95], [9.35, 5.75], [9.35, 6.1], [0.62, 6.1], 0xc5303a);
  q(D1, [1.2, 5.4], [7.6, 5.3], [9.35, 5.75], [0.7, 5.95], 0xc5303a);
  for (let k = 0; k < 13; k++) { // torn black remains of the lettering
    const z = 1.2 + k * 0.5, y = 5.36 + 0.1 * Math.sin(k * 2.1), h = 0.26 + 0.12 * Math.cos(k * 1.7);
    q(D2, [z, y], [z + 0.38, y - 0.07], [z + 0.46, y + h], [z + 0.08, y + h + 0.08], 0x17171a);
    q(D2, [z + 0.3, y + 0.05], [z + 0.55, y + 0.02], [z + 0.52, y + 0.15], [z + 0.3, y + 0.18], 0x17171a);
  }
  for (let z = 0.7; z < 9.1; z += 0.62) dash(D1, z, YB + 0.1);
  // vertical panel joints on the back
  for (let x = 2.4; x < 39; x += 2.4) pano('fondo', x, x + 0.03, YB, YL, ZB + 0.01, 'liso', 0x7c8590);

  // ---------- exposed steel trusses below the slab ----------
  for (const z of [1.2, 3.0, 5.0, 7.0, 8.7]) {
    caja(XL + 0.2, XR - 0.2, 4.44, 4.52, z - 0.05, z + 0.05, 'metal', OSC);
    caja(XL + 0.2, XR - 0.2, 4.92, 5.0, z - 0.05, z + 0.05, 'metal', OSC);
    let n = 0;
    for (let x = 0.5; x < 38.8; x += 0.8, n++) {
      const a = n % 2 ? 4.95 : 4.48, b = n % 2 ? 4.48 : 4.95;
      cuad([x, a, z], [x + 0.06, a, z], [x + 0.86, b, z], [x + 0.8, b, z], 'metal', 0x34363b);
    }
  }
  for (let x = 1.5; x < 39.5; x += 3.1) {
    caja(x, x + 0.1, 4.52, 5.0, 0.7, 9.2, 'metal', OSC);
    for (const z of [2.0, 7.8]) caja(x + 1.1, x + 1.7, 4.86, 5.0, z - 0.3, z + 0.3, 'liso', 0xd9dcda);
  }

  // ---------- oblique pump islands ----------
  const L = Math.sqrt(3.7 * 3.7 + 16), ux = -3.7 / L, uz = 4 / L, vx = uz, vz = -ux;
  for (let i = 0; i < 3; i++) {
    const xf = 9.8 + 13 * i, cx = xf - 1.85, cz = 5;
    const pt = (u, v, y) => [cx + ux * u + vx * v, y, cz + uz * u + vz * v];
    const prisma = (u0, u1, v0, v1, y0, y1, m, c) => {
      const s = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
      for (let k = 0; k < 4; k++) {
        const a = s[k], b = s[(k + 1) % 4];
        cuad(pt(a[0], a[1], y0), pt(b[0], b[1], y0), pt(b[0], b[1], y1), pt(a[0], a[1], y1), m, c);
      }
      cuad(pt(u0, v0, y1), pt(u1, v0, y1), pt(u1, v1, y1), pt(u0, v1, y1), m, c);
    };
    prisma(-3.7, 3.7, -0.6, 0.6, 0, 0.16, 'concreto', 0xa3a19b);
    prisma(-3.74, -3.4, -0.62, 0.62, 0, 0.17, 'liso', 0xd9a928);
    prisma(3.4, 3.74, -0.62, 0.62, 0, 0.17, 'liso', 0xd9a928);
    // columns
    for (const c of [[xf, 3], [xf - 3.7, 7]]) {
      const x = c[0], z = c[1];
      caja(x - 0.2, x + 0.2, 0, 5.0, z - 0.2, z - 0.14, 'metal', COL);
      caja(x - 0.2, x + 0.2, 0, 5.0, z + 0.14, z + 0.2, 'metal', COL);
      caja(x - 0.13, x + 0.13, 0, 5.0, z - 0.14, z + 0.14, 'metal', 0x686e75);
      caja(x - 0.28, x + 0.28, 0.1, 0.24, z - 0.28, z + 0.28, 'concreto', 0x8b8a86);
      caja(x - 0.32, x + 0.32, 4.36, 4.46, z - 0.32, z + 0.32, 'metal', OSC);
    }
    // dispensers inside steel frames
    for (const u of [-1.15, 1.15]) {
      prisma(u - 0.55, u + 0.55, -0.3, 0.3, 0.16, 1.0, 'liso', 0x2b2c30);
      prisma(u - 0.55, u + 0.55, -0.27, 0.27, 1.0, 1.85, 'liso', 0x3a3c41);
      prisma(u - 0.57, u + 0.57, -0.3, 0.3, 1.85, 2.05, 'liso', 0xc8ccd0);
      for (const s of [-1, 1]) {
        const v = s * 0.285;
        cuad(pt(u - 0.42, v, 1.15), pt(u + 0.42, v, 1.15), pt(u + 0.42, v, 1.75), pt(u - 0.42, v, 1.75), 'vidrio', 0x6f8796);
        const w = s * 0.31;
        cuad(pt(u - 0.45, w, 0.72), pt(u + 0.45, w, 0.72), pt(u + 0.45, w, 0.92), pt(u - 0.45, w, 0.92), 'liso', 0xb8323a);
        for (const h of [-0.35, 0, 0.35])
          prisma(u + h - 0.04, u + h + 0.04, s > 0 ? 0.27 : -0.38, s > 0 ? 0.38 : -0.27, 0.95, 1.3, 'liso', h ? 0x1c1d20 : 0x2f7a44);
      }
      for (const e of [-0.75, 0.69]) prisma(u + e, u + e + 0.06, -0.06, 0.06, 0.16, 2.45, 'metal', 0x9aa0a5);
      prisma(u - 0.75, u + 0.75, -0.06, 0.06, 2.4, 2.5, 'metal', 0x9aa0a5);
    }
    // red totem and yellow guards at the ends of each island
    prisma(-3.2, -2.95, -0.32, 0.32, 0.16, 1.5, 'liso', 0xc23a30);
    prisma(2.95, 3.2, -0.32, 0.32, 0.16, 1.5, 'liso', 0xc23a30);
    for (const u of [-3.5, 3.5]) for (const v of [-0.4, 0.4])
      prisma(u - 0.07, u + 0.07, v - 0.07, v + 0.07, 0.16, 1.05, 'liso', 0xe0a326);
    prisma(-0.25, 0.25, -0.22, 0.22, 0.16, 1.1, 'liso', 0xd99a2b);
  }

  // ---------- glazed "Autolavado" shopfront at the back, under the canopy ----------
  const bx0 = 14.8, bx1 = 29.2, bz0 = 8.4, bz1 = 9.4;
  caja(bx0, bx1, 0, 3.15, bz0, bz1, 'liso', 0xc9c8c0);
  caja(bx0 - 0.1, bx1 + 0.1, 3.15, 4.15, bz0 - 0.15, bz1, 'liso', 0x6b5a48);
  pano('frente', bx0, bx1, 0, 0.42, bz0 - 0.015, 'liso', 0x7d8087);
  const bay = (bx1 - bx0) / 5;
  for (let i = 0; i < 5; i++) {
    const a = bx0 + i * bay + 0.1, b = bx0 + (i + 1) * bay - 0.1;
    const op = { vidrio: 0x7f98a5, marco: 0x5c6167 };
    if (i === 3) { // entrance: double glass door reaching the floor
      ventana('frente', a, b, 0.05, 3.02, bz0 - 0.02, { ...op, nx: 2 });
    } else {
      ventana('frente', a, b, 0.45, 3.02, bz0, { ...op, nx: 3 });
    }
  }
  ventana('izq', bz0 + 0.12, bz1 - 0.12, 0.6, 2.9, bx0, { vidrio: 0x7f98a5, marco: 0x5c6167 });
  ventana('der', bz0 + 0.12, bz1 - 0.12, 0.6, 2.9, bx1, { vidrio: 0x7f98a5, marco: 0x5c6167 });
  // sign band: teal at the left end, orange-brown behind the lettering
  pano('frente', bx0, bx0 + 2.6, 3.22, 4.08, bz0 - 0.165, 'liso', 0x3f8f86);
  aviso('frente', bx0 + 2.6, bx1, 3.22, 4.08, bz0 - 0.165, 'Autolavado', { fondo: 0xb0713a, tinta: 0x9fd6e2 });

  // ---------- "120" anniversary board by the right-hand island ----------
  caja(37.3, 37.42, 0, 2.0, 3.2, 4.3, 'liso', 0xe9e9e6);
  aviso('der', 3.28, 4.22, 1.05, 1.85, 37.435, '120', { fondo: 0xf0f0ee, tinta: 0xc5303a });
  pano('der', 3.28, 4.22, 0.2, 0.8, 37.435, 'liso', 0xc5303a);
}
