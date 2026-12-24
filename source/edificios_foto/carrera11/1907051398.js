export const medidas = { ancho: 12.9, fondo: 21.3, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e7e9, BL2 = 0xd6d6d2, LAD = 0x9a6955, PIE = 0xa99a7d, PIE2 = 0x8f8168;
  const TEJA = 0x8c6d5f, TEJA2 = 0x6f5449, VID = 0x2c363b, GRIS = 0x85868a, OSC = 0x4b4d50;
  const XR = 9.95, XE = 10.2, YF = 4.55, YC = 6.3, YE = 6.75, YR = 8.7, ZR = 4.5, XH = 6.0;

  // ---------- main volumes ----------
  caja(0, XR, 0, YF, 0, 9.5, 'liso', BL);
  caja(0.06, XR, YF, YC, 0, 9.5, 'ladrillo', LAD);
  caja(0, 0.06, YF, YC, 0, 9.5, 'liso', BL);
  caja(3.9, XR, 0, YF, 9.5, 13.5, 'liso', BL);
  caja(3.9, XR, YF, YC, 9.5, 13.5, 'ladrillo', LAD);

  // rear volumes
  caja(3.9, 10.0, 0, 6.2, 13.5, 20.0, 'liso', BL2);
  caja(0.15, 3.9, 0, 6.2, 14.0, 20.0, 'liso', BL2);
  techo(3.9, 10.0, 13.5, 20.0, 6.21, 'concreto', 0x8f8d88);
  techo(0.15, 3.9, 14.0, 20.0, 6.21, 'concreto', 0x8f8d88);
  caja(0.15, 1.75, 0, 3.0, 20.0, 21.1, 'liso', BL2);
  caja(10.0, 12.7, 0, 3.3, 13.6, 20.0, 'liso', BL);
  caja(10.0, 12.75, 3.3, 3.5, 13.52, 20.05, 'liso', BL2);
  baranda('frente', 10.05, 12.7, 3.5, 13.6, {alto: 1.0, color: 0x6b5046, cada: 0.16});
  baranda('der', 13.6, 20.0, 3.5, 12.68, {alto: 1.0, color: 0x6b5046, cada: 0.2});
  pano('frente', 10.35, 12.4, 0.05, 2.7, 13.57, 'metal', 0xd2d4d6);
  for (let i = 1; i < 11; i++) pano('frente', 10.35, 12.4, 0.05 + i * 0.24, 0.075 + i * 0.24, 13.56, 'metal', 0x9b9ea1);

  // base line and floor moulding
  caja(0, 6.2, 0, 0.12, -0.03, 0, 'concreto', 0xb4b3ae);
  caja(XR, XR + 0.03, 0, 0.12, 0, 13.4, 'concreto', 0xb4b3ae);
  caja(0, XR + 0.07, 4.45, 4.6, -0.1, 0, 'liso', BL2);
  caja(XR, XR + 0.07, 4.45, 4.6, 0, 13.5, 'liso', BL2);

  // ---------- eaves and cornice ----------
  caja(0, XR + 0.12, 6.2, 6.46, -0.22, 9.5, 'liso', 0xd9d8d2);
  caja(0, XE, 6.46, YE, -0.45, 9.5, 'liso', BL);
  caja(3.9, XR + 0.12, 6.2, 6.46, 9.5, 13.5, 'liso', 0xd9d8d2);
  caja(3.9, XE, 6.46, YE, 9.5, 13.5, 'liso', BL);
  for (let i = 0; i < 17; i++) {
    const x = 0.25 + i * 0.59;
    caja(x, x + 0.2, 6.34, 6.46, -0.4, -0.22, 'liso', 0xc9c7bf);
  }
  caja(0, XE, 6.64, 6.78, -0.54, -0.45, 'metal', 0xdcdddd);

  // ---------- tiled hip roof ----------
  const z0 = -0.47, z1 = 9.5;
  cuad([0, YE, z0], [XE, YE, z0], [XH, YR, ZR], [0, YR, ZR], 'liso', TEJA);
  cuad([0, YE, z1], [XE, YE, z1], [XH, YR, ZR], [0, YR, ZR], 'liso', TEJA);
  cuad([XE, YE, z0], [XE, YE, ZR], [XE, YE, z1], [XH, YR, ZR], 'liso', TEJA);
  cuad([0, YE, z0], [0, YE, ZR], [0, YE, z1], [0, YR, ZR], 'liso', BL);
  // tile ribs
  const L = 0.03;
  for (let i = 0; i < 40; i++) {
    const x = 0.08 + i * 0.25, w = 0.09;
    const t = x + w <= XH ? 1 : (XE - x - w) / (XE - XH);
    if (t > 0.03) {
      const y = YE + (YR - YE) * t + L;
      const zf = z0 + (ZR - z0) * t, zb = z1 + (ZR - z1) * t;
      cuad([x, YE + L, z0], [x + w, YE + L, z0], [x + w, y, zf], [x, y, zf], 'liso', TEJA2);
      cuad([x, YE + L, z1], [x + w, YE + L, z1], [x + w, y, zb], [x, y, zb], 'liso', TEJA2);
    }
  }
  for (let i = 0; i < 38; i++) {
    const z = z0 + 0.12 + i * 0.26, w = 0.09;
    const t = z < ZR ? (z - z0) / (ZR - z0) : (z1 - z - w) / (z1 - ZR);
    if (t > 0.03 && z + w < z1) {
      const x = XE - (XE - XH) * t, y = YE + (YR - YE) * t + L;
      cuad([XE, YE + L, z], [XE, YE + L, z + w], [x, y, z + w], [x, y, z], 'liso', TEJA2);
    }
  }
  caja(0, XH, YR - 0.08, YR + 0.07, ZR - 0.1, ZR + 0.1, 'liso', TEJA2);
  // rear wing gable roof
  const xm = 7.05, ym = 7.95;
  cuad([3.9, YE, 5.5], [3.9, YE, 13.5], [xm, ym, 13.5], [xm, ym, 5.5], 'liso', TEJA);
  cuad([XE, YE, 5.5], [XE, YE, 13.5], [xm, ym, 13.5], [xm, ym, 5.5], 'liso', TEJA);
  cuad([3.9, YE, 13.5], [xm, YE, 13.5], [XE, YE, 13.5], [xm, ym, 13.5], 'liso', BL2);
  for (let i = 0; i < 15; i++) {
    const z = 9.6 + i * 0.26;
    cuad([XE, YE + L, z], [XE, YE + L, z + 0.09], [xm, ym + L, z + 0.09], [xm, ym + L, z], 'liso', TEJA2);
    cuad([3.9, YE + L, z], [3.9, YE + L, z + 0.09], [xm, ym + L, z + 0.09], [xm, ym + L, z], 'liso', TEJA2);
  }

  // ---------- chimney ----------
  caja(0.05, 0.55, 6.5, 8.3, 0.4, 1.1, 'ladrillo', 0x9c6850);
  caja(0.0, 0.6, 8.05, 8.13, 0.35, 1.15, 'ladrillo', 0x84543f);
  caja(0.0, 0.6, 8.3, 8.42, 0.35, 1.15, 'ladrillo', 0x84543f);
  caja(0.1, 0.5, 8.42, 8.58, 0.45, 1.05, 'liso', 0x3c302b);
  caja(0.0, 0.6, 8.58, 8.66, 0.35, 1.15, 'liso', TEJA2);
  caja(0.13, 0.47, 8.66, 8.75, 0.5, 1.0, 'liso', TEJA2);

  // ---------- front windows ----------
  function marcoPiedra(a0, a1, y0, y1, g) {
    caja(a0 - g, a0, y0, y1 + g, -0.1, 0, 'concreto', PIE);
    caja(a1, a1 + g, y0, y1 + g, -0.1, 0, 'concreto', PIE);
    caja(a0, a1, y1, y1 + g, -0.1, 0, 'concreto', PIE);
  }
  marcoPiedra(1.85, 4.25, 1.25, 2.9, 0.14);
  caja(1.62, 4.48, 1.1, 1.25, -0.18, 0, 'concreto', PIE2);
  ventana('frente', 1.85, 4.25, 1.25, 2.9, 0, {vidrio: VID, marco: 0x2b2c2d, grosor: 0.05, saliente: 0.04});
  marcoPiedra(1.65, 4.15, 4.6, 6.05, 0.12);
  ventana('frente', 1.65, 4.15, 4.6, 6.05, 0, {vidrio: 0x3a4549, marco: 0x9b917c, grosor: 0.05, saliente: 0.04, nx: 2});
  marcoPiedra(6.5, 8.6, 4.6, 6.05, 0.12);
  ventana('frente', 6.5, 8.6, 4.6, 6.05, 0, {vidrio: 0x3a4549, marco: 0x9b917c, grosor: 0.05, saliente: 0.04, nx: 2});

  // ---------- sign ----------
  caja(0.12, 6.0, 3.68, 4.42, -0.16, 0, 'liso', 0xf1f3f4);
  aviso('frente', 0.2, 2.85, 3.74, 4.36, -0.175, 'Financiera', {fondo: 0x2878a6, tinta: 0xffffff});
  cuad([2.85, 3.74, -0.175], [2.92, 3.74, -0.175], [3.15, 4.36, -0.175], [2.85, 4.36, -0.175], 'liso', 0x2878a6);
  aviso('frente', 3.22, 5.92, 3.86, 4.24, -0.175, 'COMULTRASAN', {fondo: 0xf1f3f4, tinta: 0x26343a});
  cuad([3.75, 4.25, -0.175], [5.65, 4.25, -0.175], [5.72, 4.32, -0.175], [3.85, 4.32, -0.175], 'liso', 0x3b8f95);
  cuad([3.4, 3.77, -0.175], [5.35, 3.77, -0.175], [5.45, 3.85, -0.175], [3.45, 3.85, -0.175], 'liso', 0x7dbb78);

  // ---------- downpipes and small fittings ----------
  caja(0.2, 0.32, 0.1, 3.68, -0.1, 0, 'metal', 0xdfe0e1);
  caja(0.12, 0.27, 4.6, 6.46, -0.13, 0, 'metal', 0xe6e7e8);
  caja(6.04, 6.17, 0.1, 6.3, -0.13, 0, 'metal', 0xe1e2e3);
  caja(XR, XR + 0.12, 0.1, 6.3, 0.15, 0.28, 'metal', 0xe1e2e3);
  caja(0.36, 0.52, 5.1, 5.28, -0.16, 0, 'liso', 0xe9e9e9);
  caja(0.5, 0.62, 1.9, 2.05, -0.03, 0, 'liso', OSC);
  caja(0.45, 1.1, 1.42, 1.47, -0.03, 0, 'liso', 0x77797a);
  for (const x of [1.9, 4.4, 5.75]) caja(x, x + 0.14, 0.13, 0.23, -0.03, 0, 'liso', 0x333436);

  // ---------- stone entrance bay with chamfered side ----------
  const ax = 6.25, bx = 7.05, zb = -0.65, yp = 3.3;
  cuad([ax, 0, 0], [bx, 0, zb], [bx, yp, zb], [ax, yp, 0], 'concreto', PIE);
  const n = Math.hypot(bx - ax, zb), nx = zb / n, nz = -(bx - ax) / n;
  const P = (t, y, d) => [ax + (bx - ax) * t + nx * d, y, zb * t + nz * d];
  const obl = (t0, t1, y0, y1, d, m, c) => cuad(P(t0, y0, d), P(t1, y0, d), P(t1, y1, d), P(t0, y1, d), m, c);
  obl(0.14, 0.86, 1.05, 2.85, 0.015, 'concreto', PIE2);
  obl(0.2, 0.8, 1.15, 2.78, 0.03, 'vidrio', VID);
  obl(0.05, 0.95, 0.98, 1.1, 0.05, 'concreto', 0xb9ab8d);
  caja(bx, 7.4, 0, yp, zb, 0, 'concreto', PIE);
  caja(9.65, XR, 0, yp, zb, 0, 'concreto', PIE);
  caja(7.4, 9.65, 2.85, yp, zb, 0, 'concreto', PIE);
  caja(7.4, 7.47, 0.3, 2.85, zb - 0.04, zb, 'concreto', PIE2);
  caja(9.58, 9.65, 0.3, 2.85, zb - 0.04, zb, 'concreto', PIE2);
  // recessed glass door
  ventana('frente', 7.4, 9.65, 0.3, 2.85, -0.4, {vidrio: 0x43565b, marco: 0x55585a, grosor: 0.06, saliente: 0.04});
  caja(8.0, 8.04, 0.3, 2.85, -0.44, -0.4, 'metal', 0x9da1a3);
  caja(9.0, 9.04, 0.3, 2.85, -0.44, -0.4, 'metal', 0x9da1a3);
  caja(8.86, 8.9, 1.0, 1.8, -0.47, -0.4, 'metal', 0xc4c7c9);
  pano('frente', 9.08, 9.55, 2.05, 2.65, -0.45, 'liso', 0xcfe0d6);
  pano('frente', 9.08, 9.55, 1.3, 1.9, -0.45, 'liso', 0xe4e9ea);
  // entrance cornice and curved cap
  const cx = 7.0, cz = -0.77, xl = 6.18;
  caja(cx, 10.05, yp, 3.48, cz, 0, 'concreto', 0xb5a789);
  cuad([xl, yp, 0], [cx, yp, cz], [cx, 3.48, cz], [xl, 3.48, 0], 'concreto', 0xb5a789);
  cuad([xl, yp, 0], [cx, yp, cz], [cx, yp, cz / 2], [cx, yp, 0], 'concreto', PIE2);
  cuad([cx, 3.48, cz], [10.05, 3.48, cz], [9.85, 3.66, -0.45], [7.0, 3.66, -0.45], 'concreto', PIE);
  cuad([7.0, 3.66, -0.45], [9.85, 3.66, -0.45], [9.7, 3.76, 0], [6.7, 3.76, 0], 'concreto', PIE);
  cuad([xl, 3.48, 0], [cx, 3.48, cz], [7.0, 3.66, -0.45], [6.7, 3.76, 0], 'concreto', PIE);
  cuad([10.05, 3.48, cz], [10.05, 3.48, 0], [9.7, 3.76, 0], [9.85, 3.66, -0.45], 'concreto', PIE);

  // ---------- entrance platform, step and ramp ----------
  caja(7.05, 10.15, 0, 0.3, -1.2, 0, 'concreto', GRIS);
  caja(8.3, 10.15, 0, 0.15, -1.5, -1.2, 'concreto', GRIS);
  caja(7.05, 8.3, 0, 0.3, -1.5, -1.2, 'concreto', GRIS);
  techo(7.05, 10.12, -1.18, -0.42, 0.31, 'concreto', 0xa9aaac);
  cuad([4.3, 0.02, -1.5], [7.05, 0.3, -1.5], [7.05, 0.3, -0.7], [4.3, 0.02, -0.7], 'concreto', 0xa9aaac);
  cuad([4.3, 0, -1.5], [7.05, 0, -1.5], [7.05, 0.3, -1.5], [4.3, 0.02, -1.5], 'concreto', OSC);
  cuad([4.3, 0, -0.7], [7.05, 0, -0.7], [7.05, 0.3, -0.7], [4.3, 0.02, -0.7], 'concreto', OSC);

  // ---------- right side facade ----------
  function ladoDer(a0, a1, y0, y1) {
    const g = 0.12, q = XR + 0.08;
    caja(XR, q, y0, y1 + g, a0 - g, a0, 'concreto', PIE);
    caja(XR, q, y0, y1 + g, a1, a1 + g, 'concreto', PIE);
    caja(XR, q, y1, y1 + g, a0, a1, 'concreto', PIE);
    caja(XR, XR + 0.13, y0 - 0.1, y0, a0 - 0.18, a1 + 0.18, 'concreto', PIE2);
    ventana('der', a0, a1, y0, y1, XR, {vidrio: VID, marco: 0x6f6858, grosor: 0.05, saliente: 0.04, nx: 2});
  }
  ladoDer(1.9, 4.5, 1.25, 2.9);
  ladoDer(7.6, 9.9, 1.25, 2.9);
  ladoDer(1.9, 4.4, 4.7, 6.05);
  ladoDer(7.6, 9.7, 4.7, 6.05);
  caja(XR, XR + 0.16, 3.55, 3.7, 5.9, 6.15, 'liso', OSC);

  // ---------- patio, left and rear openings (inferred) ----------
  const op = {vidrio: 0x3a4549, marco: 0xc9c9c4, nx: 2};
  ventana('fondo', 0.8, 3.0, 1.0, 2.7, 9.5, op);
  ventana('fondo', 0.8, 3.0, 4.75, 6.0, 9.5, op);
  ventana('izq', 10.4, 12.8, 1.0, 2.7, 3.9, op);
  ventana('izq', 10.4, 12.8, 4.75, 6.0, 3.9, op);
  for (const x of [2.2, 5.0, 7.7]) {
    ventana('fondo', x, x + 1.6, 4.0, 5.4, 20.0, op);
    ventana('fondo', x, x + 1.6, 1.0, 2.5, 20.0, op);
  }
  ventana('der', 15.2, 17.2, 4.0, 5.4, 10.0, op);
}
