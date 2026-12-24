export const medidas = { ancho: 18.2, fondo: 36.2, alto: 23.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa15f46, BD = 0x7f4736, ST = 0xb5a995, COL = 0xa09686, ROOF = 0x77736c;
  const GL = 0x3d4a55, GB = 0x74858f, MK = 0x211d1b, DK = 0x1b1a19, WOOD = 0x4a352b;
  const X0 = 0.2, XR = 10.2, B = 4.3, H = 2.8, T = 21.1, P = 21.9, ZB = 28;
  const fy = i => B + H * i;
  const SILL = 0.95, HEAD = 2.35;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Ground floor and podium ----------
  caja(X0, 18.1, 0, 3.7, 6, 36, 'concreto', ST);
  caja(X0 + 0.03, 18.1, 3.7, 4.9, 6, 36, 'ladrillo', BR);
  techo(14.25, 18.05, 6.3, 35.9, 4.92, 'concreto', ROOF);
  techo(X0 + 0.2, 14.2, ZB + 0.05, 35.9, 4.92, 'concreto', ROOF);
  // raised platform and left wall
  caja(X0, XR, 0, 1.4, 0, 6, 'concreto', ST);
  caja(X0, 0.5, 1.4, B, 1.1, 6, 'concreto', ST);
  // front planter wall, vents and hedge
  caja(X0, XR, 0, 1.5, -0.95, 0, 'concreto', ST);
  caja(X0, XR, 1.5, 1.58, -1.0, 0, 'concreto', 0xa89c88);
  for (let k = 0; k < 20; k++) {
    const a = X0 + 0.05 + k * 0.495;
    const h = 0.42 + 0.07 * ((k * 7) % 4) / 3;
    caja(a, a + 0.495, 1.56, 1.56 + h, -0.98 + 0.03 * (k % 3), -0.12, 'liso', k % 2 ? 0x5c3f45 : 0x67484a);
  }
  [[0.7, 4.3], [5.0, 7.4], [8.0, 9.95]].forEach(v => {
    pano('frente', v[0], v[1], 0.72, 1.16, -0.965, 'liso', DK);
    for (let k = 0; k < 4; k++)
      caja(v[0], v[1], 0.76 + k * 0.1, 0.79 + k * 0.1, -0.99, -0.95, 'metal', 0x34312e);
  });
  // columns
  [[6.6, 1.3, 0.36], [9.7, 1.3, 0.36], [8.3, 4.6, 0.28]].forEach(c => {
    const n = 12;
    for (let k = 0; k < n; k++) {
      const a = k * 2 * Math.PI / n, b = (k + 1) * 2 * Math.PI / n;
      const xa = c[0] + c[2] * Math.cos(a), za = c[1] + c[2] * Math.sin(a);
      const xb = c[0] + c[2] * Math.cos(b), zb = c[1] + c[2] * Math.sin(b);
      cuad([xa, 1.4, za], [xb, 1.4, zb], [xb, B, zb], [xa, B, za], 'concreto', COL);
    }
  });
  // recessed lobby and garage
  pano('frente', 2.6, 4.9, 1.4, 3.6, 5.97, 'liso', 0x2a2522);
  for (let k = 0; k < 5; k++)
    caja(2.6 + k * 0.56, 2.66 + k * 0.56, 1.4, 3.6, 5.92, 6, 'metal', 0x3a332e);
  ventana('frente', 5.5, 7.4, 1.4, 3.6, 6, {vidrio: 0x2f3a40, marco: MK, nx: 3, ny: 1});
  ventana('frente', 7.6, 9.5, 1.4, 3.6, 6, {vidrio: 0x2f3a40, marco: MK, nx: 3, ny: 1});
  // address on the stone wall, service window
  aviso('frente', 11.2, 12.7, 3.3, 3.52, 5.97, 'EDIFICIO', {fondo: ST, tinta: 0x2a2420});
  aviso('frente', 10.9, 13.0, 3.0, 3.28, 5.97, 'CALLE 94 N 11 A 65', {fondo: ST, tinta: 0x2a2420});
  ventana('frente', 13.9, 15.3, 2.0, 3.35, 6, {vidrio: 0x4b3f3a, marco: MK, nx: 2});
  // stone joints
  [1.0, 2.0, 2.9].forEach(y => pano('frente', 10.3, 13.8, y, y + 0.02, 5.985, 'liso', 0x9a8f7d));
  // podium garden: fence and spiky plants
  baranda('frente', 14.3, 18.0, 4.9, 6.12, {alto: 1.2, color: DK, cada: 0.16});
  baranda('der', 6.12, 20, 4.9, 18.0, {alto: 1.2, color: DK, cada: 0.3});
  caja(14.3, 17.9, 4.9, 5.2, 6.35, 7.2, 'liso', 0x4d5a35);
  for (let k = 0; k < 44; k++) {
    const x = 14.45 + (k % 22) * 0.155, z = 6.5 + (k >= 22 ? 0.4 : 0);
    const h = 0.9 + 0.13 * ((k * 5) % 7), d = (((k * 3) % 5) - 2) * 0.09;
    cuad([x - 0.05, 5.15, z], [x + 0.05, 5.15, z], [x + d + 0.012, 5.15 + h, z + 0.05], [x + d - 0.012, 5.15 + h, z + 0.05],
      'liso', k % 3 ? 0x71803f : 0x96985a);
  }

  // ---------- Main brick volume ----------
  caja(X0, XR, B, T, 1.9, ZB, 'ladrillo', BR);
  caja(6.2, XR, B, T, 0, 1.9, 'ladrillo', BR);
  caja(X0, 1.4, B, T, 1.1, 1.9, 'ladrillo', BR);
  soffit(X0, 6.2, 1.1, 6, B - 0.01, 0x7d5645);
  soffit(6.2, XR, 0, 6, B - 0.01, 0x7d5645);

  // left part: continuous bands with deep-set windows between them
  for (let i = 0; i <= 6; i++) {
    const y0 = i === 0 ? B : fy(i - 1) + HEAD;
    const y1 = i === 6 ? T : fy(i) + SILL;
    caja(1.4, 6.2, y0, y1, 1.1, 1.9, 'ladrillo', BR);
    soffit(1.4, 6.2, 1.1, 1.9, y0 - 0.005, BD);
    pano('frente', 1.4, 6.2, y0, y0 + 0.22, 1.085, 'ladrillo', BD);
    if (i < 6) pano('frente', 1.4, 6.2, y1 - 0.12, y1, 1.085, 'ladrillo', BD);
  }
  for (let i = 0; i < 6; i++) {
    const s = fy(i) + SILL, h = fy(i) + HEAD;
    caja(3.8, 4.35, s, h, 1.5, 1.9, 'ladrillo', BR);
    ventana('frente', 1.65, 3.75, s + 0.02, h - 0.04, 1.9, {vidrio: i === 1 ? 0x59645f : GL, marco: MK, nx: 2});
    ventana('frente', 4.4, 6.15, s + 0.02, h - 0.04, 1.9, {vidrio: i === 1 ? 0x59645f : GL, marco: MK, nx: 2});
    // projecting bay
    ventana('frente', 6.45, 8.85, s, h + 0.05, 0, {vidrio: i % 2 ? GB : 0x586a78, marco: MK, nx: 2, grosor: 0.08});
    ventana('izq', 0.12, 0.95, s, h + 0.05, 6.2, {vidrio: GB, marco: MK, saliente: 0.04});
    pano('frente', 6.2, XR, s - 0.2, s - 0.06, -0.015, 'ladrillo', BD);
    pano('frente', 6.2, 9.0, h + 0.13, h + 0.33, -0.015, 'ladrillo', BD);
  }
  pano('frente', 6.2, XR, B, B + 0.22, -0.015, 'ladrillo', BD);
  pano('frente', X0, 1.4, B, B + 0.22, 1.085, 'ladrillo', BD);

  // plants in the window boxes
  [0, 2, 3].forEach(i => {
    const y = fy(i) + SILL;
    for (let k = 0; k < 16; k++) {
      const x = 1.45 + k * 0.295, h = 0.14 + 0.06 * ((k * 5) % 4);
      if (i === 2 && k % 5 > 2) continue;
      caja(x, x + 0.27, y - 0.04 * (k % 3), y + h, 1.03 + 0.03 * (k % 2), 1.4, 'liso',
        i === 0 ? (k % 3 === 0 ? 0x4c5a35 : (k % 3 === 1 ? 0x9a3b40 : 0x7c3a3c)) : (k % 2 ? 0x46562f : 0x596a3c));
    }
  });

  // fifth-floor balcony with chamfered corner, glass rail and pergola
  {
    const y0 = 14.95, y1 = 16.1;
    const a = [1.4, 1.1], b = [2.4, 0.1], c = [6.2, 0.1], d = [6.2, 1.1];
    const v = (p, y) => [p[0], y, p[1]];
    cuad(v(a, y0), v(b, y0), v(b, y1), v(a, y1), 'ladrillo', BR);
    cuad(v(b, y0), v(c, y0), v(c, y1), v(b, y1), 'ladrillo', BR);
    cuad(v(a, y0), v(b, y0), v(c, y0), v(d, y0), 'ladrillo', BD);
    cuad(v(a, y1), v(b, y1), v(c, y1), v(d, y1), 'concreto', ST);
    baranda('frente', 2.4, 6.2, y1, 0.16, {alto: 0.6, color: 0x55585a, vidrio: 0x9fb0b8});
    cuad([1.45, y1, 1.1], [2.4, y1, 0.16], [2.4, y1 + 0.6, 0.16], [1.45, y1 + 0.6, 1.1], 'vidrio', 0x9fb0b8);
    caja(2.4, 2.48, y1, 17.85, 0.14, 0.22, 'metal', WOOD);
    caja(4.3, 4.38, y1, 17.85, 0.14, 0.22, 'metal', WOOD);
    caja(2.3, 6.2, 17.85, 17.99, 0.12, 0.24, 'metal', WOOD);
    caja(1.8, 6.2, 17.85, 17.99, 0.62, 0.72, 'metal', WOOD);
    for (let k = 0; k < 10; k++)
      caja(2.4 + k * 0.4, 2.47 + k * 0.4, 17.97, 18.12, 0.02, 1.12, 'metal', WOOD);
  }

  // right side of the front volume: blank wall with a slit window
  ventana('der', 3.0, 3.5, fy(5) + SILL, fy(5) + HEAD, XR, {vidrio: GL, marco: MK});

  // ---------- Right-hand bay tower ----------
  caja(XR, 12.2, B, 21.3, 4, 10, 'ladrillo', BR);
  soffit(XR, 12.2, 4, 6, B - 0.01, 0x7d5645);
  techo(XR + 0.02, 12.15, 4.05, 9.95, 21.32, 'concreto', ROOF);
  for (let i = 0; i < 6; i++) {
    const s = fy(i) + SILL - 0.05, h = fy(i) + HEAD;
    ventana('frente', 10.65, 12.14, s, h, 4, {vidrio: i % 2 ? 0x8c9a9d : 0x56636b, marco: MK, grosor: 0.08});
    ventana('der', 4.06, 4.9, s, h, 12.2, {vidrio: GL, marco: MK});
    pano('frente', XR, 12.2, s - 0.22, s - 0.08, 3.985, 'ladrillo', BD);
    pano('frente', XR, 12.2, h + 0.08, h + 0.26, 3.985, 'ladrillo', BD);
  }

  // ---------- Set-back right volume with small windows and top terrace ----------
  caja(XR, 14.2, 4.9, 15.5, 6, 26, 'ladrillo', BR);
  caja(XR, 14.2, 15.5, 18.9, 9, 26, 'ladrillo', BR);
  caja(12.2, 14.2, 15.5, 16.0, 6, 6.2, 'ladrillo', BR);
  caja(14.0, 14.2, 15.5, 16.0, 6.2, 9, 'ladrillo', BR);
  caja(13.95, 14.2, 16.0, 18.1, 6, 6.25, 'ladrillo', BR);
  caja(12.2, 14.2, 18.1, 18.9, 6, 9, 'ladrillo', BR);
  soffit(12.2, 14.2, 6, 9, 18.09, BD);
  techo(12.25, 14.15, 6.05, 25.95, 18.92, 'concreto', ROOF);
  techo(XR + 0.05, 12.25, 10.05, 25.95, 18.92, 'concreto', ROOF);
  baranda('frente', 12.2, 13.95, 16.0, 6.1, {alto: 0.6, color: 0x4a4c4d, vidrio: 0x9fb0b8});
  baranda('der', 6.25, 9, 16.0, 14.1, {alto: 0.6, color: 0x4a4c4d, vidrio: 0x9fb0b8});
  for (let k = 0; k < 5; k++)
    caja(12.35 + k * 0.33, 12.41 + k * 0.33, 17.95, 18.1, 5.6, 6.3, 'metal', WOOD);
  ventana('frente', 12.4, 13.9, 15.6, 17.8, 9, {vidrio: GL, marco: MK, nx: 2});
  for (let i = 0; i < 4; i++) {
    ventana('frente', 12.85, 13.5, fy(i) + 1.25, fy(i) + 2.05, 6, {vidrio: GL, marco: MK, nx: 2, grosor: 0.05});
  }
  for (let i = 0; i < 5; i++) {
    [9.8, 14.0, 18.2, 22.4].forEach(z =>
      ventana('der', z, z + 2.2, fy(i) + SILL, fy(i) + HEAD, 14.2, {vidrio: GL, marco: MK, nx: 2}));
  }
  [12, 16.5, 21].forEach(z =>
    ventana('der', z, z + 2.2, fy(5) + SILL, fy(5) + HEAD, XR, {vidrio: GL, marco: MK, nx: 2}));

  // ---------- Back ----------
  for (let i = 0; i < 6; i++) {
    [0.9, 3.3, 5.7, 8.0].forEach(x =>
      ventana('fondo', x, x + 1.75, fy(i) + SILL, fy(i) + HEAD, ZB, {vidrio: GL, marco: MK, nx: 2}));
    pano('fondo', X0, XR, fy(i) + 0.7, fy(i) + 0.84, ZB + 0.015, 'ladrillo', BD);
    if (i < 5)
      ventana('fondo', 11.4, 13.0, fy(i) + SILL, fy(i) + HEAD, 26, {vidrio: GL, marco: MK, nx: 2});
  }
  ventana('fondo', 2, 5, 1.0, 3.2, 36, {vidrio: GL, marco: MK, nx: 3});
  ventana('fondo', 9, 12, 1.0, 3.2, 36, {vidrio: GL, marco: MK, nx: 3});

  // ---------- Roof: parapets, slab, lift housing ----------
  techo(X0 + 0.2, XR - 0.2, 1.3, ZB - 0.2, T + 0.02, 'concreto', ROOF);
  techo(6.4, XR - 0.2, 0.2, 1.3, T + 0.02, 'concreto', ROOF);
  caja(X0, 6.2, T, P, 1.1, 1.35, 'ladrillo', BR);
  caja(6.2, XR, T, P, 0, 0.25, 'ladrillo', BR);
  caja(6.2, 6.45, T, P, 0.25, 1.35, 'ladrillo', BR);
  caja(XR - 0.25, XR, T, P, 0.25, ZB, 'ladrillo', BR);
  caja(X0, X0 + 0.25, T, P, 1.35, ZB, 'ladrillo', BR);
  caja(X0 + 0.25, XR - 0.25, T, P, ZB - 0.25, ZB, 'ladrillo', BR);
  pano('frente', X0, 6.2, P - 0.16, P, 1.085, 'ladrillo', BD);
  pano('frente', 6.2, XR, P - 0.16, P, -0.015, 'ladrillo', BD);
  caja(4, 8, T, 23.2, 13, 18, 'ladrillo', BR);
  techo(3.95, 8.05, 12.95, 18.05, 23.22, 'concreto', ROOF);
  ventana('der', 14, 15, T + 0.1, 23.0, 8, {vidrio: 0x3a3a3a, marco: MK});
}
