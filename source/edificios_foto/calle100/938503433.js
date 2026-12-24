export const medidas = { ancho: 12.4, fondo: 10.4, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xc9c0ab, CREMA = 0xd6cfba, BLANCO = 0xd9d8d2;
  const ROJO = 0x7d2b2c, MADERA = 0x55281f, HIERRO = 0x552a24;
  const VID = 0x4a5558;
  const TEJ = [0xb0694c, 0xa35c42, 0xbb7859, 0x98573f];
  const XL = 3.1, XR = 9.1, XC = 6.5, YA = 5.3, YP = 7.1;
  const ZF = 1.3, ZB = 10.2, RZ0 = 0.55, RZ1 = 10.38;
  // top surface of the main roof
  const T = x => x <= XC ? YA + (YP - YA) * (x - XL) / (XC - XL) : YA + (YP - YA) * (XR - x) / (XR - XC);
  // top surface of the left wing, continuing the slope
  const W = x => YA - (XL - x) * 0.4;
  // oblique left boundary of the lot
  const borde = z => 0.07 + 0.0959 * (z - 3.1);

  const costilla = (xa, ya, xb, yb, z, c) => {
    const w = 0.075, h = 0.065;
    cuad([xa, ya, z - w], [xb, yb, z - w], [xb, yb + h, z], [xa, ya + h, z], 'liso', c);
    cuad([xa, ya, z + w], [xb, yb, z + w], [xb, yb + h, z], [xa, ya + h, z], 'liso', c);
  };

  // ---------- main body ----------
  caja(3.6, 8.8, 0, 5.3, ZF, ZB, 'concreto', MURO);
  for (const z of [ZF, ZB]) {
    cuad([3.6, 5.3, z], [XC, 5.3, z], [XC, 6.92, z], [3.6, T(3.6) - 0.18, z], 'concreto', MURO);
    cuad([XC, 5.3, z], [8.8, 5.3, z], [8.8, T(8.8) - 0.18, z], [XC, 6.92, z], 'concreto', MURO);
  }

  // main roof: tiles, soffits, bargeboards, fascias
  for (const [xa, xb] of [[XL, XC], [XR, XC]]) {
    const ya = T(xa), yb = T(xb);
    cuad([xa, ya, RZ0], [xb, yb, RZ0], [xb, yb, RZ1], [xa, ya, RZ1], 'liso', 0x9c5a42);
    cuad([xa, ya - 0.2, RZ0], [xb, yb - 0.2, RZ0], [xb, yb - 0.2, RZ1], [xa, ya - 0.2, RZ1], 'liso', CREMA);
    for (const z of [RZ0, RZ0 + 0.08, RZ1]) {
      cuad([xa, ya - 0.3, z], [xb, yb - 0.3, z], [xb, yb, z], [xa, ya, z], 'liso', CREMA);
    }
    cuad([xa, ya - 0.3, RZ0], [xb, yb - 0.3, RZ0], [xb, yb - 0.3, RZ0 + 0.08], [xa, ya - 0.3, RZ0 + 0.08], 'liso', CREMA);
    cuad([xa, ya - 0.25, RZ0], [xa, ya - 0.25, RZ1], [xa, ya, RZ1], [xa, ya, RZ0], 'liso', CREMA);
    let k = 0;
    for (let z = RZ0 + 0.08; z < RZ1 - 0.07; z += 0.215) {
      costilla(xa, ya, xb, yb, z, TEJ[(k * 7 + (k >> 2)) % 4]);
      k++;
    }
  }
  caja(XC - 0.09, XC + 0.09, 7.04, 7.2, RZ0, RZ1, 'liso', 0xa5634a);
  caja(XC - 0.13, XC + 0.13, 7.0, 7.24, RZ0, RZ0 + 0.22, 'liso', 0x8b7a68);

  // timber outlookers beneath the front verge
  for (const x of [3.8, 4.17, 4.54, 4.91, 5.28, 5.65, 6.02, 6.33, 6.75, 7.1, 7.45, 7.8, 8.15, 8.5]) {
    const y = Math.min(T(x - 0.05), T(x + 0.05)) - 0.19;
    caja(x - 0.05, x + 0.05, y - 0.15, y, 0.74, ZF + 0.02, 'liso', MADERA);
  }
  // rafters beneath the side eaves
  for (let z = 0.8; z < 3.5; z += 0.34) caja(3.17, 3.62, 4.98, 5.14, z, z + 0.1, 'liso', MADERA);
  for (let z = 0.8; z < 10.2; z += 0.5) caja(8.78, 9.04, 4.98, 5.14, z, z + 0.1, 'liso', MADERA);

  // antenna on the ridge
  caja(6.3, 6.34, 6.9, 7.72, 1.6, 1.64, 'metal', 0x55565a);
  caja(5.95, 6.7, 7.55, 7.58, 1.605, 1.635, 'metal', 0x55565a);
  for (let i = 0; i < 5; i++) caja(5.98 + i * 0.16, 6.0 + i * 0.16, 7.555, 7.575, 1.4, 1.84, 'metal', 0x55565a);

  // ---------- red bay window ----------
  caja(7.65, 8.72, 2.95, 3.1, 0.82, ZF, 'liso', CREMA);
  caja(7.54, 8.8, 3.08, 3.17, 0.68, ZF, 'liso', ROJO);
  caja(7.6, 8.75, 3.15, 5.0, 0.75, ZF, 'liso', ROJO);
  ventana('frente', 7.7, 8.65, 3.98, 4.95, 0.75, {vidrio: VID, marco: ROJO, grosor: 0.06, saliente: 0.04, nx: 4, ny: 4});
  ventana('izq', 0.84, 1.24, 3.98, 4.95, 7.6, {vidrio: VID, marco: ROJO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 4});
  ventana('der', 0.84, 1.24, 3.98, 4.95, 8.75, {vidrio: VID, marco: ROJO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 4});
  caja(7.8, 8.55, 3.28, 3.84, 0.725, 0.76, 'liso', 0x8b3132);
  caja(7.54, 8.81, 4.98, 5.2, 0.69, ZF, 'liso', CREMA);
  {
    const a = 7.42, b = 8.96, c = 7.7, d = 8.5, y0 = 5.17, y1 = 5.55, z0 = 0.64;
    cuad([a, y0, z0], [b, y0, z0], [d, y1, ZF], [c, y1, ZF], 'liso', 0xa35c42);
    cuad([a, y0, z0], [a, y0, ZF], [c, y1, ZF], [c, y1, ZF], 'liso', 0xa35c42);
    cuad([b, y0, z0], [b, y0, ZF], [d, y1, ZF], [d, y1, ZF], 'liso', 0xa35c42);
    cuad([a, y0, z0], [b, y0, z0], [b, y0, ZF], [a, y0, ZF], 'liso', CREMA);
    for (let i = 0; i < 8; i++) {
      const xa = a + 0.1 + i * (b - a - 0.2) / 7, xb = c + 0.05 + i * (d - c - 0.1) / 7;
      const col = TEJ[(i * 3) % 4];
      cuad([xa - 0.07, y0, z0], [xa, y0 + 0.07, z0], [xb, y1 + 0.05, ZF], [xb - 0.04, y1, ZF], 'liso', col);
      cuad([xa + 0.07, y0, z0], [xa, y0 + 0.07, z0], [xb, y1 + 0.05, ZF], [xb + 0.04, y1, ZF], 'liso', col);
    }
  }

  // street name plate
  aviso('frente', 3.8, 4.36, 3.3, 3.6, ZF - 0.02, 'CALLE 100 CARRERA 69', {fondo: 0x1f4a42, tinta: 0xe4e8e2});

  // ground floor openings behind the arcade
  ventana('frente', 4.0, 5.3, 0.9, 2.2, ZF, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  caja(5.95, 6.9, 0, 2.2, ZF - 0.05, ZF + 0.02, 'liso', MADERA);
  ventana('frente', 7.4, 8.55, 0.9, 2.6, ZF, {vidrio: VID, marco: ROJO, nx: 3, ny: 2});

  // left side wall window
  ventana('izq', 2.2, 3.15, 4.0, 4.85, 3.6, {vidrio: VID, marco: MADERA, nx: 2, ny: 1});
  caja(3.5, 3.62, 3.9, 3.98, 2.1, 3.25, 'liso', CREMA);

  // ---------- left wing ----------
  {
    const z0 = 4.0, z1 = ZB, a = borde(z0) + 0.08, b = borde(z1) + 0.08;
    caja(0.9, 3.7, 0, 4.2, z0 + 0.03, z1 - 0.03, 'concreto', MURO);
    cuad([a, 0, z0], [3.6, 0, z0], [3.6, W(3.6) - 0.15, z0], [a, W(a) - 0.15, z0], 'concreto', MURO);
    cuad([b, 0, z1], [3.6, 0, z1], [3.6, W(3.6) - 0.15, z1], [b, W(b) - 0.15, z1], 'concreto', MURO);
    cuad([a, 0, z0], [b, 0, z1], [b, W(b) - 0.15, z1], [a, W(a) - 0.15, z0], 'concreto', MURO);
    const r0 = 3.6, r1 = RZ1, ra = borde(r0), rb = borde(r1);
    cuad([ra, W(ra), r0], [XL, YA, r0], [XL, YA, r1], [rb, W(rb), r1], 'liso', 0x9c5a42);
    cuad([ra, W(ra) - 0.17, r0], [XL, YA - 0.17, r0], [XL, YA - 0.17, r1], [rb, W(rb) - 0.17, r1], 'liso', CREMA);
    cuad([ra, W(ra) - 0.27, r0], [XL + 0.05, YA - 0.27, r0], [XL + 0.05, YA, r0], [ra, W(ra), r0], 'liso', CREMA);
    cuad([rb, W(rb) - 0.27, r1], [XL + 0.05, YA - 0.27, r1], [XL + 0.05, YA, r1], [rb, W(rb), r1], 'liso', CREMA);
    cuad([ra, W(ra) - 0.2, r0], [rb, W(rb) - 0.2, r1], [rb, W(rb), r1], [ra, W(ra), r0], 'liso', CREMA);
    let k = 0;
    for (let z = r0 + 0.08; z < r1 - 0.07; z += 0.215) {
      const x = borde(z) + 0.01;
      costilla(x, W(x), XL, YA, z, TEJ[(k * 5 + (k >> 1)) % 4]);
      k++;
    }
    for (let x = 0.5; x < 3.0; x += 0.45) {
      const y = W(x) - 0.17;
      caja(x, x + 0.1, y - 0.14, y + 0.01, 3.68, z0 + 0.04, 'liso', MADERA);
    }
    ventana('frente', 0.8, 2.4, 0.9, 2.2, z0, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
    caja(3.0, 3.05, 0, 4.95, z0 - 0.05, z0 + 0.01, 'metal', 0x8d887c);
  }

  // chimney with its little gabled cap
  caja(2.45, 3.0, 4.6, 6.6, 4.3, 4.9, 'concreto', MURO);
  for (const z of [4.3, 4.9]) cuad([3.0, 5.1, z], [3.5, 5.4, z], [3.05, 6.35, z], [3.0, 6.35, z], 'concreto', MURO);
  cuad([3.5, 5.4, 4.3], [3.5, 5.4, 4.9], [3.05, 6.35, 4.9], [3.05, 6.35, 4.3], 'concreto', MURO);
  caja(2.38, 3.07, 6.5, 6.58, 4.23, 4.97, 'concreto', CREMA);
  pano('frente', 2.64, 2.82, 6.2, 6.44, 4.285, 'liso', 0x24211f);
  for (const z of [4.3, 4.9]) cuad([2.45, 6.58, z], [3.0, 6.58, z], [2.725, 6.88, z], [2.725, 6.88, z], 'concreto', MURO);
  cuad([2.35, 6.55, 4.22], [2.725, 6.94, 4.22], [2.725, 6.94, 4.98], [2.35, 6.55, 4.98], 'liso', 0x8f5f4a);
  cuad([3.1, 6.55, 4.22], [2.725, 6.94, 4.22], [2.725, 6.94, 4.98], [3.1, 6.55, 4.98], 'liso', 0x8f5f4a);

  // satellite dish
  {
    const cx = 2.4, cy = 5.85, r = 0.36, q = 0.15, z = 3.74, c = 0x24465c;
    const P = (dx, dy) => [cx + dx, cy + dy, z + dy * 0.25];
    caja(cx - 0.025, cx + 0.025, 4.9, cy, 3.74, 3.79, 'metal', 0x30383e);
    cuad(P(-q, r), P(q, r), P(r, q), P(-r, q), 'metal', c);
    cuad(P(-r, q), P(r, q), P(r, -q), P(-r, -q), 'metal', c);
    cuad(P(-r, -q), P(r, -q), P(q, -r), P(-q, -r), 'metal', c);
    caja(cx - 0.015, cx + 0.015, cy - 0.05, cy - 0.02, 3.5, 3.76, 'metal', 0x30383e);
  }

  // ---------- low rear right volume ----------
  {
    const xa = 8.8, xb = 12.26, ya = 3.5, yb = 2.75, z0 = 7.54, z1 = RZ1;
    const L = x => ya + (yb - ya) * (x - xa) / (xb - xa);
    caja(8.75, 12.1, 0, 2.6, 7.65, ZB, 'concreto', BLANCO);
    for (const z of [7.65, ZB]) cuad([8.8, 2.6, z], [12.1, 2.6, z], [12.1, L(12.1), z], [8.8, ya, z], 'concreto', BLANCO);
    pano('der', 7.65, ZB, 2.55, L(12.1), 12.1, 'concreto', BLANCO);
    cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'liso', 0x9c5a42);
    cuad([xa, ya - 0.12, z0], [xb, yb - 0.12, z0], [xb, yb, z0], [xa, ya, z0], 'liso', CREMA);
    cuad([xb, yb - 0.12, z0], [xb, yb - 0.12, z1], [xb, yb, z1], [xb, yb, z0], 'liso', CREMA);
    let k = 0;
    for (let z = z0 + 0.08; z < z1 - 0.07; z += 0.215) {
      costilla(xb, yb, xa, ya, z, TEJ[(k * 3 + 1) % 4]);
      k++;
    }
    ventana('frente', 9.3, 9.9, 1.3, 2.1, 7.65, {vidrio: VID, marco: 0x2b2a29, nx: 3, ny: 3});
    caja(10.3, 11.8, 0, 2.2, 7.6, 7.67, 'metal', 0x6d5a37);
    ventana('frente', 10.35, 11.03, 1.4, 2.12, 7.6, {vidrio: 0x8f978f, marco: 0x6d5a37, grosor: 0.05, saliente: 0.03, nx: 3, ny: 2});
    ventana('frente', 11.07, 11.75, 1.4, 2.12, 7.6, {vidrio: 0x8f978f, marco: 0x6d5a37, grosor: 0.05, saliente: 0.03, nx: 3, ny: 2});
  }

  // inferred openings on the right side and the back
  ventana('der', 3.0, 4.3, 3.7, 4.8, 8.8, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  ventana('der', 5.6, 6.9, 3.7, 4.8, 8.8, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  ventana('der', 2.6, 4.4, 0.8, 2.2, 8.8, {vidrio: VID, marco: MADERA, nx: 4, ny: 2});
  caja(8.78, 8.85, 0, 2.2, 5.7, 6.6, 'liso', MADERA);
  ventana('fondo', 4.2, 5.5, 3.7, 4.8, ZB, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  ventana('fondo', 6.9, 8.2, 3.7, 4.8, ZB, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  ventana('fondo', 4.2, 5.5, 0.9, 2.2, ZB, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  ventana('fondo', 1.4, 2.6, 0.9, 2.1, ZB, {vidrio: VID, marco: MADERA, nx: 2, ny: 2});

  // ---------- arcaded front wall with tile coping ----------
  const arcada = (x0, x1, z0, z1, centros, r) => {
    const yb = 0.35, ys = 1.38, alt = 0.5, yt = 2.15, n = 12;
    const arco = d => ys + alt * Math.sqrt(Math.max(0, 1 - (d / r) * (d / r)));
    caja(x0, x1, 0, yb, z0, z1, 'concreto', MURO);
    let x = x0;
    for (const c of centros) {
      caja(x, c - r, yb, yt, z0, z1, 'concreto', MURO);
      x = c + r;
      for (let i = 0; i < n; i++) {
        const d0 = -r * Math.cos(Math.PI * i / n), d1 = -r * Math.cos(Math.PI * (i + 1) / n);
        const y0 = arco(d0), y1 = arco(d1);
        for (const z of [z0, z1]) cuad([c + d0, y0, z], [c + d1, y1, z], [c + d1, yt, z], [c + d0, yt, z], 'concreto', MURO);
        cuad([c + d0, y0, z0], [c + d1, y1, z0], [c + d1, y1, z1], [c + d0, y0, z1], 'liso', CREMA);
        // smooth raised trim around the arch
        const e = 1 + 0.07 / r;
        cuad([c + d0, y0, z0 - 0.015], [c + d1, y1, z0 - 0.015],
          [c + d1 * e, ys + (y1 - ys) * 1.14, z0 - 0.015], [c + d0 * e, ys + (y0 - ys) * 1.14, z0 - 0.015], 'liso', CREMA);
      }
      const zm = (z0 + z1) / 2;
      const nb = 8;
      for (let i = 1; i < nb; i++) {
        const d = -r + 2 * r * i / nb;
        caja(c + d - 0.011, c + d + 0.011, yb - 0.02, arco(d) - 0.1, zm - 0.011, zm + 0.011, 'metal', HIERRO);
      }
      for (const y of [0.5, 0.95, 1.36]) caja(c - r - 0.01, c + r + 0.01, y, y + 0.025, zm - 0.015, zm + 0.015, 'metal', HIERRO);
    }
    caja(x, x1, yb, yt, z0, z1, 'concreto', MURO);
    // barrel tiles laid across the wall
    const a = z0 - 0.09, b = z1 + 0.08, ya = 2.15, yc = 2.29;
    cuad([x0, ya, a], [x1, ya, a], [x1, yc, b], [x0, yc, b], 'liso', 0x7c4a38);
    cuad([x0, ya, a], [x1, ya, a], [x1, ya, b], [x0, ya, b], 'liso', 0x7c4a38);
    cuad([x0, ya, b], [x1, ya, b], [x1, yc, b], [x0, yc, b], 'liso', 0x7c4a38);
    const m = Math.round((x1 - x0) / 0.225), w = (x1 - x0) / m;
    for (let i = 0; i < m; i++) {
      const p = x0 + i * w + 0.015, q = p + w - 0.03, g = w * 0.24, h = 0.1;
      const col = TEJ[(i * 7 + (i >> 1)) % 4];
      cuad([p, ya, a], [p + g, ya + h, a], [p + g, yc + h, b], [p, yc, b], 'liso', col);
      cuad([p + g, ya + h, a], [q - g, ya + h, a], [q - g, yc + h, b], [p + g, yc + h, b], 'liso', col);
      cuad([q, ya, a], [q - g, ya + h, a], [q - g, yc + h, b], [q, yc, b], 'liso', col);
      cuad([p, ya, a], [q, ya, a], [q - g, ya + h, a], [p + g, ya + h, a], 'liso', 0x6e4030);
      cuad([p, yc, b], [q, yc, b], [q - g, yc + h, b], [p + g, yc + h, b], 'liso', col);
    }
  };
  arcada(3.22, 8.98, 0.12, 0.36, [4.2, 6.1, 8.0], 0.66);
  arcada(0.14, 3.6, 3.24, 3.46, [1.6], 0.72);
  // return walls tying the arcade to the house
  caja(8.74, 8.98, 0, 2.15, 0.34, ZF + 0.1, 'concreto', MURO);
  caja(8.7, 9.0, 2.15, 2.24, 0.34, ZF + 0.1, 'liso', 0xa35c42);
  caja(3.22, 3.44, 0, 2.15, 0.34, 3.3, 'concreto', MURO);
  caja(3.2, 3.48, 2.15, 2.24, 0.34, 3.2, 'liso', 0xa35c42);
  caja(0.2, 0.4, 0, 2.15, 3.44, 4.03, 'concreto', MURO);
}
