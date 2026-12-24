export const medidas = { ancho: 24.1, fondo: 18.9, alto: 21.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e7e8, W2 = 0xd8dadc, MOL = 0xf0f0f0, SH = 0xc4c6c7, BE = 0xb9afa2;
  const FR = 0x6a6152, GD = 0x3f544e, GL = 0x8fa8a0, GE = 0x1f4a3b, DK = 0x2b2d30, GR = 0x85898c;
  const XL = 0.04, XR = 24.0, ZF = 1.4, ZR = 1.65, ZB = 18.8;

  // ---------- helpers ----------
  const marco = (x0, x1, y0, y1, w, z0, z1, c) => {
    caja(x0, x1, y0, y0 + w, z0, z1, 'liso', c);
    caja(x0, x1, y1 - w, y1, z0, z1, 'liso', c);
    caja(x0, x0 + w, y0 + w, y1 - w, z0, z1, 'liso', c);
    caja(x1 - w, x1, y0 + w, y1 - w, z0, z1, 'liso', c);
  };
  // slice of a disc on a plane z, between angles a and b
  const disco = (cx, cy, r, z, c, a, b, n) => {
    const s = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const t0 = a + s * i, t1 = t0 + s / 2, t2 = t0 + s;
      cuad([cx, cy, z],
        [cx + r * Math.cos(t0), cy + r * Math.sin(t0), z],
        [cx + r * Math.cos(t1), cy + r * Math.sin(t1), z],
        [cx + r * Math.cos(t2), cy + r * Math.sin(t2), z], 'liso', c);
    }
  };
  // box with its two front corners chamfered
  const prisma = (x0, x1, z0, z1, ch, y0, y1, mat, c) => {
    const q = (ax, az, bx, bz) => cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], mat, c);
    q(x0 + ch, z0, x1 - ch, z0);
    q(x0, z0 + ch, x0 + ch, z0);
    q(x1 - ch, z0, x1, z0 + ch);
    q(x0, z1, x0, z0 + ch);
    q(x1, z0 + ch, x1, z1);
    for (const y of [y0, y1]) {
      cuad([x0 + ch, y, z0], [x1 - ch, y, z0], [x1, y, z0 + ch], [x0, y, z0 + ch], mat, c);
      cuad([x0, y, z0 + ch], [x1, y, z0 + ch], [x1, y, z1], [x0, y, z1], mat, c);
    }
  };
  // sloping stair wall with dark coping
  const murete = (x0, x1, zt, zb, yt, yb) => {
    for (const x of [x0, x1])
      cuad([x, 0, zt], [x, 0, zb], [x, yb, zb], [x, yt, zt], 'liso', W);
    cuad([x0, yt, zt], [x1, yt, zt], [x1, yb, zb], [x0, yb, zb], 'liso', DK);
    cuad([x0, 0, zb], [x1, 0, zb], [x1, yb, zb], [x0, yb, zb], 'liso', W);
    caja(x0 - 0.04, x1 + 0.04, 0, 0.16, zb - 0.06, zt, 'liso', W2);
  };

  // ---------- main mass ----------
  caja(XL, XR, 0, 13.6, ZR, ZB, 'liso', W);
  techo(XL + 0.2, XR - 0.2, ZR + 0.2, ZB - 0.2, 13.62, 'concreto', 0x9b9a96);
  caja(XL, XL + 0.2, 13.6, 14.1, ZR, ZB, 'liso', W);
  caja(XR - 0.2, XR, 13.6, 14.1, ZR, ZB, 'liso', W);
  caja(XL + 0.2, XR - 0.2, 13.6, 14.1, ZB - 0.2, ZB, 'liso', W);

  // ---------- facade skin: piers and spandrels ----------
  const bays = [[0.35, 3.65], [5.2, 8.5], [10.35, 13.75], [15.6, 18.9], [20.4, 23.7]];
  let prev = XL;
  for (const b of bays) {
    caja(prev, b[0], 0, 13.6, ZF, ZR, 'liso', W);
    prev = b[1];
  }
  caja(prev, XR, 0, 13.6, ZF, ZR, 'liso', W);

  bays.forEach((b, i) => {
    const a0 = b[0], a1 = b[1], ala = i === 0 || i === 4;
    // beige band between ground and second floor
    caja(a0, a1, 4.0, 4.55, ZR - 0.13, ZR, 'liso', BE);
    // second floor: side lights, frosted strip, shutter box above
    ventana('frente', a0, a1, 4.55, 6.6, ZR, {vidrio: GD, marco: FR, grosor: 0.08});
    caja(a0 + 0.38, a0 + 0.45, 4.6, 6.55, ZR - 0.07, ZR, 'metal', FR);
    caja(a1 - 0.45, a1 - 0.38, 4.6, 6.55, ZR - 0.07, ZR, 'metal', FR);
    pano('frente', a0 + 0.46, a1 - 0.46, 4.63, 5.08, ZR - 0.05, 'liso', 0x9fb5ae);
    const persiana = (y) => {
      caja(a0, a1, y, y + 0.55, ZR - 0.1, ZR, 'liso', SH);
      for (let k = 0; k < 4; k++)
        caja(a0, a1, y + 0.03 + k * 0.13, y + 0.1 + k * 0.13, ZR - 0.15, ZR - 0.1, 'liso', W2);
      caja(a0 - 0.1, a1 + 0.1, y + 0.55, y + 0.63, ZF - 0.05, ZF, 'liso', MOL);
    };
    persiana(6.6);
    // spandrel
    caja(a0, a1, 7.15, 8.3, ZF, ZR, 'liso', W);
    // third floor
    if (ala) {
      ventana('frente', a0, a1, 8.3, 10.0, ZR, {vidrio: GL, marco: FR, nx: 3});
      caja(a0, a1, 10.0, 10.7, ZR - 0.12, ZR, 'liso', 0xc9c5be);
      ventana('frente', a0, a1, 10.7, 12.35, ZR, {vidrio: 0x86a39b, marco: FR, nx: 3});
      persiana(12.35);
      caja(a0, a1, 12.9, 13.6, ZF, ZR, 'liso', W);
    } else {
      caja(a0, a0 + 0.2, 8.3, 10.0, ZF, ZR, 'liso', W);
      caja(a1 - 0.2, a1, 8.3, 10.0, ZF, ZR, 'liso', W);
      ventana('frente', a0 + 0.2, a1 - 0.2, 8.3, 10.0, ZR, {vidrio: 0x5f7d74, marco: FR});
      caja(a0 + 0.5, a0 + 0.56, 8.35, 9.95, ZR - 0.07, ZR, 'metal', FR);
      caja(a1 - 0.56, a1 - 0.5, 8.35, 9.95, ZR - 0.07, ZR, 'metal', FR);
      caja(a0, a1, 10.0, 13.6, ZF, ZR, 'liso', W);
    }
  });

  // ---------- pilaster panels with lamps ----------
  for (const c of [4.42, 9.42, 14.68, 19.65]) {
    const h = c > 19 ? 0.5 : 0.56;
    marco(c - h, c + h, 2.55, 6.65, 0.08, ZF - 0.07, ZF, MOL);
    marco(c - h + 0.14, c + h - 0.14, 2.72, 6.48, 0.06, ZF - 0.045, ZF, W2);
    caja(c - h - 0.05, c + h + 0.05, 6.65, 6.75, ZF - 0.1, ZF, 'liso', MOL);
    caja(c - 0.07, c + 0.07, 4.4, 4.8, ZF - 0.16, ZF, 'metal', 0x1c1d1f);
  }

  // ---------- ground floor, bay 1: garage and window ----------
  {
    const a0 = 0.35, a1 = 3.65;
    caja(a0, a1, 0, 1.9, ZR - 0.05, ZR, 'metal', 0x3d3026);
    for (let k = 0; k <= 13; k++) {
      const x = a0 + k * (a1 - a0 - 0.07) / 13;
      caja(x, x + 0.07, 0, 1.9, ZR - 0.1, ZR - 0.05, 'metal', 0x5b4938);
    }
    caja(a0, a1, 1.9, 2.45, ZF, ZR, 'liso', W);
    caja(XL, 3.75, 2.3, 2.42, ZF - 0.08, ZF, 'liso', MOL);
    ventana('frente', a0, a1, 2.45, 4.0, ZR, {vidrio: GD, marco: FR});
    caja(a0 + 0.38, a0 + 0.44, 2.5, 3.95, ZR - 0.07, ZR, 'metal', FR);
    caja(a1 - 0.44, a1 - 0.38, 2.5, 3.95, ZR - 0.07, ZR, 'metal', FR);
  }

  // ---------- ground floor, bays 2 and 4: sign shopfronts ----------
  const PB = 0xc6cdd2;
  for (const b of [bays[1], bays[3]]) {
    const a0 = b[0], a1 = b[1];
    caja(a0, a1, 0, 1.65, ZF, ZR, 'liso', W);
    caja(a0, a1, 1.65, 4.0, ZR - 0.05, ZR, 'liso', PB);
    marco(a0, a1, 1.65, 4.0, 0.05, ZR - 0.09, ZR - 0.05, 0x9da2a4);
    // stepped plinth
    caja(a0 - 0.05, a1 + 0.1, 0, 0.45, ZF - 0.45, ZF, 'liso', W2);
    caja(a0 - 0.05, a1 + 0.1, 0.45, 0.85, ZF - 0.34, ZF, 'liso', W);
    caja(a0 - 0.05, a1 + 0.1, 0.85, 0.95, ZF - 0.4, ZF, 'liso', MOL);
    caja(a0 - 0.05, a1 + 0.1, 0.95, 1.4, ZF - 0.22, ZF, 'liso', W);
    caja(a0 - 0.05, a1 + 0.1, 1.4, 1.52, ZF - 0.28, ZF, 'liso', MOL);
  }
  const zs = ZR - 0.07, zl = ZR - 0.09;
  // Viajes Colmundo
  disco(6.85, 3.2, 0.58, zl, 0xd9b92e, -0.35, Math.PI - 0.35, 8);
  disco(6.85, 3.2, 0.58, zl, 0x3f78b5, Math.PI - 0.35, 2 * Math.PI - 0.35, 8);
  cuad([6.4, 3.0, zl - 0.02], [6.5, 2.93, zl - 0.02], [7.3, 3.36, zl - 0.02], [7.22, 3.42, zl - 0.02], 'liso', 0xf4f6f7);
  cuad([6.72, 3.42, zl - 0.02], [6.8, 3.12, zl - 0.02], [6.95, 3.2, zl - 0.02], [6.82, 3.42, zl - 0.02], 'liso', 0xf4f6f7);
  cuad([6.82, 3.1, zl - 0.02], [7.08, 2.84, zl - 0.02], [7.15, 2.88, zl - 0.02], [7.0, 3.2, zl - 0.02], 'liso', 0xf4f6f7);
  aviso('frente', 7.35, 8.1, 2.5, 2.74, zs, 'Viajes', {fondo: PB, tinta: 0x23262b});
  aviso('frente', 5.55, 8.15, 2.04, 2.5, zs, 'COLMUNDO', {fondo: PB, tinta: 0x23262b});
  aviso('frente', 6.1, 7.6, 1.82, 2.0, zs, 'colmundoviajes.com', {fondo: PB, tinta: 0x4a4e52});
  // Publimundo
  disco(17.25, 3.3, 0.46, zl, 0xb5ab84, 0, 2 * Math.PI, 8);
  disco(17.25, 3.3, 0.28, zl - 0.02, PB, 0, 2 * Math.PI, 4);
  aviso('frente', 15.85, 18.65, 2.3, 2.78, zs, 'PUBLIMUNDO', {fondo: PB, tinta: 0x6d6a55});
  aviso('frente', 16.4, 18.1, 2.05, 2.25, zs, 'Fundación editorial', {fondo: PB, tinta: 0x85805f});

  // ---------- entrances with stairs ----------
  const entrada = (a0, a1, zl0, paso, w0, w1, w2, w3) => {
    caja(a0, a1, 0, 1.3, zl0, ZR, 'concreto', 0xa7a49c);
    for (let k = 1; k <= 6; k++) {
      const y = 1.3 * (7 - k) / 7;
      caja(a0, a1, 0, y, zl0 - paso * k, zl0 - paso * (k - 1), 'concreto', 0x8f8c84);
      caja(a0, a1, y - 0.05, y + 0.01, zl0 - paso * k - 0.02, zl0 - paso * k + 0.05, 'liso', 0xc3beb1);
    }
    ventana('frente', a0, a1, 1.3, 4.0, ZR, {vidrio: GE, marco: FR, grosor: 0.08});
    for (const f of [0.18, 0.5, 0.82]) {
      const x = a0 + (a1 - a0) * f;
      caja(x - 0.025, x + 0.025, 1.3, 3.95, ZR - 0.07, ZR, 'metal', f === 0.5 ? 0x9fb0a8 : FR);
    }
    caja((a0 + a1) / 2 - 0.16, (a0 + a1) / 2 - 0.12, 2.1, 2.9, ZR - 0.12, ZR, 'metal', 0xc5c8c8);
    caja((a0 + a1) / 2 + 0.12, (a0 + a1) / 2 + 0.16, 2.1, 2.9, ZR - 0.12, ZR, 'metal', 0xc5c8c8);
    const zb = zl0 - paso * 6;
    murete(w0, w1, ZF, zb, 2.1, 0.65);
    murete(w2, w3, ZF, zb, 2.1, 0.65);
  };
  entrada(10.35, 13.75, 0.9, 0.27, 10.02, 10.35, 13.75, 14.08);
  entrada(20.4, 23.7, 1.25, 0.19, 20.08, 20.4, 23.7, 23.95);
  // slim awning frame over the right entrance
  caja(19.9, 23.9, 4.18, 4.26, 0.75, 0.82, 'metal', 0xb8bbbc);
  for (const x of [20.0, 21.9, 23.8]) caja(x, x + 0.06, 4.18, 4.26, 0.8, ZR, 'metal', 0xb8bbbc);

  // ---------- planters ----------
  for (const [a0, a1] of [[3.7, 5.15], [8.6, 9.98], [14.12, 15.55], [18.95, 20.04]]) {
    caja(a0, a1, 0, 1.4, 0.5, ZF, 'liso', W);
    caja(a0 - 0.04, a1 + 0.04, 0, 0.2, 0.45, ZF, 'liso', W2);
    caja(a0 - 0.04, a1 + 0.04, 1.4, 1.52, 0.45, ZF, 'liso', MOL);
    const n = 5, s = (a1 - a0 - 0.1) / n;
    for (let k = 0; k < n; k++)
      caja(a0 + 0.05 + k * s, a0 + 0.05 + (k + 1) * s, 1.5, 1.82 + 0.08 * ((k * 2) % 3), 0.55 + 0.05 * (k % 2), 1.28, 'liso', k % 2 ? 0x5f7a2c : 0x71893a);
  }

  // ---------- projecting fourth floor bay ----------
  prisma(4.95, 18.85, 0.35, ZF, 0.35, 10.05, 10.2, 'liso', W2);
  prisma(4.75, 19.05, 0.15, ZF, 0.38, 10.2, 10.4, 'liso', W);
  prisma(4.65, 19.15, 0.06, ZF, 0.4, 10.4, 10.92, 'liso', W);
  prisma(4.6, 19.2, 0.0, ZF, 0.4, 10.92, 11.1, 'liso', MOL);
  prisma(4.85, 18.95, 0.25, ZF, 0.4, 11.1, 12.7, 'vidrio', 0x8b9ca6);
  const rib = [0x8397a6, 0x9fb0bb, 0x7f93a3, 0xc4ced3, 0x74899b, 0x96a8b4, 0xb7c3c9, 0x8295a4, 0xa3b2ba, 0xc8d0d2];
  rejilla(5.27, 18.53, 11.1, 12.7, 10, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.25, {vidrio: rib[i], marco: 0x5d666d, grosor: 0.04, saliente: 0.04});
  }, {margenX: 0, margenY: 0});
  ventana('izq', 0.68, ZF - 0.02, 11.1, 12.7, 4.85, {vidrio: 0x8b9ca6, marco: 0x5d666d, grosor: 0.04, saliente: 0.04});
  ventana('der', 0.68, ZF - 0.02, 11.1, 12.7, 18.95, {vidrio: 0x8b9ca6, marco: 0x5d666d, grosor: 0.04, saliente: 0.04});
  prisma(4.68, 19.12, 0.08, ZF, 0.4, 12.7, 12.88, 'liso', MOL);
  prisma(4.76, 19.04, 0.16, ZF, 0.4, 12.88, 13.85, 'liso', W);
  prisma(4.68, 19.12, 0.08, ZF, 0.4, 13.85, 14.0, 'liso', W2);
  prisma(4.6, 19.2, 0.0, ZR, 0.4, 14.0, 14.3, 'liso', MOL);
  caja(4.76, 19.04, 13.6, 14.0, ZF, ZR, 'liso', W);

  // ---------- wing cornices ----------
  for (const [a0, a1] of [[XL, 4.76], [19.04, XR]]) {
    caja(a0, a1, 13.5, 13.62, ZF - 0.08, ZF, 'liso', MOL);
    caja(a0, a1, 13.6, 13.95, ZF, ZR, 'liso', W);
    caja(a0, a1, 13.95, 14.1, ZF - 0.14, ZR, 'liso', SH);
  }

  // ---------- terrace level ----------
  caja(0.6, 4.6, 13.6, 15.75, 4.6, 16, 'liso', W2);
  caja(4.6, 19.2, 13.6, 16.1, 4.6, 16, 'liso', W2);
  caja(19.2, 23.4, 13.6, 15.75, 4.6, 16, 'liso', W2);
  techo(0.7, 4.6, 4.7, 15.9, 15.77, 'concreto', 0x9a9a97);
  techo(4.7, 19.1, 4.7, 15.9, 16.12, 'concreto', 0x9a9a97);
  techo(19.2, 23.3, 4.7, 15.9, 15.77, 'concreto', 0x9a9a97);
  ventana('frente', 0.8, 4.4, 13.7, 15.5, 4.6, {vidrio: 0x7d9594, marco: GR, nx: 3});
  ventana('frente', 5.0, 18.8, 13.7, 15.8, 4.6, {vidrio: 0x7d9594, marco: GR, nx: 10});
  ventana('frente', 19.4, 23.2, 13.7, 15.5, 4.6, {vidrio: 0x7d9594, marco: GR, nx: 3});

  // translucent canopies: panels, beams and edge fascia
  const pergola = (x0, x1, z0, y, n, yb) => {
    const z1 = 4.6;
    caja(x0, x1, y, y + 0.05, z0, z1, 'liso', 0xd6d0b9);
    caja(x0, x1, y - 0.08, y + 0.1, z0 - 0.06, z0, 'metal', 0x74787b);
    for (let k = 0; k <= n; k++) {
      const x = x0 + (x1 - x0 - 0.07) * k / n;
      caja(x, x + 0.07, y - 0.1, y, z0, z1, 'metal', GR);
      caja(x + 0.01, x + 0.06, y + 0.05, y + 0.08, z0, z1, 'metal', GR);
    }
    caja(x0, x1, y - 0.1, y - 0.02, (z0 + z1) / 2, (z0 + z1) / 2 + 0.06, 'metal', GR);
    const m = Math.max(1, Math.round(n / 3));
    for (let k = 0; k <= m; k++) {
      const x = x0 + 0.15 + (x1 - x0 - 0.36) * k / m;
      caja(x, x + 0.06, yb, y - 0.02, z0 + 0.12, z0 + 0.18, 'metal', 0xa9adaf);
    }
  };
  pergola(0.06, 4.6, 1.42, 15.65, 4, 14.1);
  pergola(4.6, 19.2, 0.12, 16.0, 13, 14.3);
  pergola(19.2, 23.98, 1.42, 15.65, 4, 14.1);

  const VB = {alto: 0.95, color: 0xa9adaf, vidrio: 0xb4c6c8};
  baranda('frente', 0.12, 4.6, 14.1, 1.5, VB);
  baranda('frente', 4.95, 18.85, 14.3, 0.4, VB);
  baranda('frente', 19.2, 23.9, 14.1, 1.5, VB);
  baranda('izq', 0.4, 1.6, 14.3, 4.95, VB);
  baranda('der', 0.4, 1.6, 14.3, 18.85, VB);
  baranda('izq', 1.65, 4.6, 14.1, 0.14, VB);
  baranda('der', 1.65, 4.6, 14.1, 23.9, VB);

  // ---------- roof tower with round logo ----------
  caja(16.3, 19.1, 16.1, 18.1, 5.0, 8.0, 'liso', W);
  caja(16.2, 19.2, 18.1, 18.25, 4.9, 8.1, 'liso', MOL);
  caja(16.12, 19.28, 18.25, 18.38, 4.82, 8.18, 'liso', W2);
  marco(16.45, 18.95, 16.25, 17.98, 0.06, 4.96, 5.0, W2);
  disco(17.7, 17.12, 0.72, 4.97, 0x2f7fc6, 0, 2 * Math.PI, 10);
  [0.4, 0.65, 0.9, 0.7, 0.45].forEach((h, k) => {
    const x = 17.33 + k * 0.155;
    pano('frente', x, x + 0.1, 16.8, 16.8 + h * 0.75, 4.94, 'liso', 0xf3f6f8);
  });

  // antenna mast
  caja(14.9, 15.3, 16.1, 16.25, 6.8, 7.2, 'concreto', 0x9a9a97);
  caja(15.07, 15.13, 16.2, 21.1, 6.97, 7.03, 'metal', 0x7e8284);
  for (let k = 0; k < 5; k++) {
    const y = 19.0 + k * 0.4;
    caja(14.5, 15.7, y, y + 0.035, 6.98, 7.02, 'metal', 0x7e8284);
  }
  for (const x of [14.5, 14.8, 15.37, 15.66])
    caja(x, x + 0.035, 18.9, 20.75, 6.98, 7.02, 'metal', 0x7e8284);

  // ---------- left party wall: peeled paint ----------
  const manchas = [
    [1.9, 3.4, 11.6, 13.3], [2.1, 4.3, 9.4, 11.4], [3.7, 4.9, 12.0, 13.7], [4.6, 5.6, 9.0, 11.0],
    [5.2, 6.0, 11.5, 12.7], [1.8, 2.8, 8.2, 9.1], [6.4, 7.0, 10.2, 11.0], [6.3, 7.2, 12.6, 13.2],
    [7.8, 8.2, 11.4, 12.2], [3.3, 4.2, 8.3, 9.1], [8.8, 9.5, 12.8, 13.1]
  ];
  manchas.forEach((m, k) => pano('izq', m[0], m[1], m[2], m[3], 0.015, 'concreto', k % 3 ? 0x4b4744 : 0x5a5450));

  // ---------- rear facade (inferred) ----------
  for (let f = 0; f < 4; f++) {
    const y = [1.7, 4.8, 8.2, 11.0][f];
    for (const b of bays)
      ventana('fondo', b[0] + 0.4, b[1] - 0.4, y, y + 1.6, ZB, {vidrio: 0x6f8983, marco: FR, nx: 3});
    caja(XL, XR, y - 0.3, y - 0.2, ZB, ZB + 0.06, 'liso', W2);
  }
  ventana('fondo', 6, 18, 14.3, 15.5, 16, {vidrio: 0x7d9594, marco: GR, nx: 8});
}
