export const medidas = { ancho: 16.8, fondo: 26.3, alto: 10.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e9e6, BL2 = 0xdcdcd8, TEJA = 0x8a5a40, TEJA2 = 0xa8714f, TEJA3 = 0x74503d;
  const MAD = 0x3b2620, VID = 0x59636a, CAN = 0xd2d3d0, GRIS = 0x6d7072, BARRA = 0x25211f;
  const mez = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
  const sube = (p, h) => [p[0], p[1] + h, p[2]];

  // Clay tile slope: a-b is the eave, d-c is the ridge (d above a)
  function faldon(a, b, c, d) {
    const g = -0.11;
    cuad(a, b, c, d, 'liso', TEJA);
    const e = [a, b, c, d], f = e.map(p => sube(p, g));
    cuad(f[0], f[1], f[2], f[3], 'liso', MAD);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(e[i], e[j], f[j], f[i], 'liso', TEJA3);
    }
    const largo = Math.hypot(b[0] - a[0], b[2] - a[2]);
    const n = Math.max(2, Math.round(largo / 0.27));
    for (let i = 0; i < n; i++) {
      const t0 = (i + 0.12) / n, t1 = (i + 0.5) / n, t2 = (i + 0.88) / n;
      const m0 = sube(mez(a, b, t1), 0.075), m1 = sube(mez(d, c, t1), 0.075);
      const col = i % 5 === 2 ? TEJA3 : TEJA2;
      cuad(mez(a, b, t0), m0, m1, mez(d, c, t0), 'liso', col);
      cuad(m0, mez(a, b, t2), mez(d, c, t2), m1, 'liso', col);
    }
  }
  const win = (cara, a0, a1, y0, y1, p, nx, ny) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: MAD, grosor: 0.08, saliente: 0.06, nx: nx || 2, ny: ny || 1 });

  // ===== MAIN BODY =====
  const X0 = 2.9, X1 = 14.3, ZF = 0.2, ZG = 1.2, ZB = 11.5, XR = 9.9, YR = 9.3, S = 0.37;
  const yt = x => YR - Math.abs(x - XR) * S;
  caja(X0, X1, 0, 6.2, ZF, ZB, 'liso', BL);
  // attic gables, front (set back) and rear
  for (const z of [ZG, ZB]) {
    cuad([X0, 6.2, z], [XR, 6.2, z], [XR, YR - 0.05, z], [X0, yt(X0) - 0.05, z], 'liso', BL);
    cuad([XR, 6.2, z], [X1, 6.2, z], [X1, yt(X1) - 0.05, z], [XR, YR - 0.05, z], 'liso', BL);
  }
  cuad([X0, 6.2, ZG], [X0, 6.2, ZB], [X0, yt(X0) - 0.05, ZB], [X0, yt(X0) - 0.05, ZG], 'liso', BL);
  cuad([X1, 6.2, ZG], [X1, 6.2, ZB], [X1, yt(X1) - 0.05, ZB], [X1, yt(X1) - 0.05, ZG], 'liso', BL);

  // asymmetric gabled roof
  const XL = 2.4, XD = 14.8, Z0 = 0.85, Z1 = 11.8;
  faldon([XL, yt(XL), Z0], [XL, yt(XL), Z1], [XR, YR, Z1], [XR, YR, Z0]);
  faldon([XD, yt(XD), Z0], [XD, yt(XD), Z1], [XR, YR, Z1], [XR, YR, Z0]);
  caja(XR - 0.13, XR + 0.13, YR - 0.05, YR + 0.12, Z0, Z1, 'liso', TEJA3);
  // timber ends under the gable rake
  for (let x = 3.6; x < 14.4; x += 0.55) {
    const y = Math.min(yt(x), yt(x + 0.1)) - 0.09;
    caja(x, x + 0.1, y - 0.14, y, Z0 + 0.05, ZG, 'liso', MAD);
  }
  // rafters under the right eave
  for (let z = 1.3; z < 11.4; z += 0.6)
    caja(X1, XD - 0.05, yt(XD) - 0.2, yt(XD) - 0.07, z, z + 0.1, 'liso', MAD);
  caja(XD, XD + 0.1, yt(XD) - 0.13, yt(XD), Z0, Z1, 'metal', CAN);

  // attic window
  win('frente', 8.95, 9.5, 7.2, 7.95, ZG, 1, 1);

  // tiled skirt roof along the front
  const EY = 6.05, EZ = -0.75, SX0 = 2.45, SX1 = 14.0;
  faldon([SX0, EY, EZ], [SX1, EY, EZ], [SX1, 6.75, ZG], [SX0, 6.75, ZG]);
  for (const x of [X0, SX1 - 0.02])
    cuad([x, 6.15, ZF], [x, 6.38, ZF], [x, 6.74, ZG], [x, 6.15, ZG], 'liso', BL);
  caja(SX0, SX1, 5.9, 6.03, EZ - 0.1, EZ + 0.03, 'metal', CAN);
  caja(X0, 9.9, 5.93, 6.03, EZ, ZF, 'liso', BL2);
  // exposed rafters at the right corner beside the bay
  for (let z = -0.6; z < 0.15; z += 0.19)
    caja(13.3, SX1, 5.88, 5.98, z, z + 0.08, 'liso', MAD);
  caja(13.88, SX1, 5.84, 6.05, EZ, ZF, 'liso', MAD);

  // ===== PROJECTING BAY =====
  const BX0 = 9.9, BX1 = 13.3, BZ = -0.45;
  caja(BX0, BX1, 2.7, 6.03, BZ, ZF, 'liso', BL);
  win('frente', 10.0, 11.05, 4.15, 5.88, BZ, 2, 2);
  win('frente', 11.05, 12.12, 4.15, 5.88, BZ, 1, 1);
  win('frente', 12.12, 13.22, 4.15, 5.88, BZ, 1, 1);
  win('der', BZ + 0.05, ZF - 0.03, 4.15, 5.8, BX1, 1, 1);
  caja(BX0, BX1 + 0.04, 4.05, 4.15, BZ - 0.08, BZ, 'liso', MAD);
  for (const x of [11.0, 12.07])
    caja(x, x + 0.1, 2.7, 4.05, BZ - 0.04, BZ, 'liso', MAD);
  caja(BX0, BX1, 2.6, 2.72, BZ - 0.03, ZF, 'liso', MAD);
  for (const x of [11.0, 13.17])
    caja(x, x + 0.12, 0, 2.62, BZ, BZ + 0.12, 'liso', MAD);
  // downpipe
  caja(9.78, 9.88, 0, 5.95, ZF - 0.1, ZF, 'metal', CAN);

  // ===== FRONT WINDOWS =====
  win('frente', 4.55, 6.45, 4.5, 5.8, ZF, 4, 2);
  win('frente', 7.05, 7.8, 4.5, 5.8, ZF, 1, 2);
  win('frente', 4.55, 6.7, 0.9, 2.35, ZF, 4, 1);
  win('frente', 7.75, 8.45, 0.9, 2.35, ZF, 1, 2);
  win('frente', 11.3, 12.95, 0.5, 2.35, ZF, 3, 1);
  // security bars
  for (let i = 0; i <= 12; i++) {
    const x = 4.57 + i * 0.173;
    caja(x, x + 0.025, 0.9, 2.35, ZF - 0.1, ZF - 0.05, 'metal', BARRA);
  }
  for (let i = 0; i <= 11; i++) {
    const x = 4.57 + i * 0.168;
    caja(x, x + 0.025, 4.5, 5.8, ZF - 0.1, ZF - 0.05, 'metal', BARRA);
  }
  for (const y of [1.3, 1.95]) caja(4.55, 6.7, y, y + 0.03, ZF - 0.1, ZF - 0.05, 'metal', BARRA);
  caja(X0, X1, 0, 0.25, ZF - 0.04, ZF, 'liso', 0x3a3a3a);

  // ===== SIDES OF THE MAIN BODY =====
  win('izq', 2.0, 3.2, 4.5, 5.7, X0, 2, 1);
  win('izq', 5.2, 6.8, 4.5, 5.7, X0, 3, 1);
  win('izq', 8.8, 9.6, 4.7, 5.7, X0, 1, 1);
  win('izq', 1.7, 3.0, 0.9, 2.3, X0, 2, 1);
  win('der', 1.3, 2.4, 4.5, 5.7, X1, 2, 1);
  win('fondo', 12.0, 13.5, 4.4, 5.7, ZB, 2, 1);

  // ===== RIGHT WING =====
  caja(X1, 16.45, 0, 5.2, 3.4, 11.3, 'liso', BL);
  for (const z of [3.4, 11.3])
    cuad([X1, 5.2, z], [16.45, 5.2, z], [16.45, 5.27, z], [X1, 6.05, z], 'liso', BL);
  faldon([16.72, 5.2, 3.15], [16.72, 5.2, 11.42], [X1, 6.1, 11.42], [X1, 6.1, 3.15]);
  win('frente', 14.9, 15.9, 3.6, 4.7, 3.4, 2, 1);
  caja(14.85, 15.85, 0, 2.25, 3.34, 3.4, 'liso', MAD);
  win('der', 4.6, 6.0, 3.6, 4.7, 16.45, 2, 1);
  win('der', 8.2, 9.6, 3.6, 4.7, 16.45, 2, 1);
  win('der', 4.6, 6.0, 0.9, 2.2, 16.45, 2, 1);
  win('der', 8.2, 9.6, 0.9, 2.2, 16.45, 2, 1);

  // ===== LOW LEFT STRIP =====
  caja(0.35, X0, 0, 2.65, 4.0, 25.7, 'liso', BL2);
  for (const z of [4.0, 25.7])
    cuad([0.35, 2.65, z], [X0, 2.65, z], [X0, 3.4, z], [0.35, 2.72, z], 'liso', BL2);
  faldon([0.08, 2.65, 3.75], [0.08, 2.65, 25.95], [X0, 3.45, 25.95], [X0, 3.45, 3.75]);
  win('frente', 1.0, 2.2, 1.0, 2.2, 4.0, 2, 1);

  // ===== REAR BODY =====
  const rx = 7.0, ry = 7.4, yr = x => ry - Math.abs(x - rx) * S;
  caja(X0, 11.0, 0, 5.8, ZB, 25.6, 'liso', BL);
  cuad([X0, 5.8, 25.6], [rx, 5.8, 25.6], [rx, ry - 0.05, 25.6], [X0, yr(X0) - 0.05, 25.6], 'liso', BL);
  cuad([rx, 5.8, 25.6], [11.0, 5.8, 25.6], [11.0, yr(11) - 0.05, 25.6], [rx, ry - 0.05, 25.6], 'liso', BL);
  faldon([2.5, yr(2.5), ZB], [2.5, yr(2.5), 25.95], [rx, ry, 25.95], [rx, ry, ZB]);
  faldon([11.15, yr(11.15), ZB], [11.15, yr(11.15), 25.95], [rx, ry, 25.95], [rx, ry, ZB]);
  caja(rx - 0.12, rx + 0.12, ry - 0.05, ry + 0.1, ZB, 25.95, 'liso', TEJA3);
  for (const z of [13.2, 17.0, 20.8])
    win('izq', z, z + 1.5, 4.2, 5.3, X0, 2, 1);
  for (const x of [4.0, 8.2]) {
    win('fondo', x, x + 1.7, 3.9, 5.2, 25.6, 3, 1);
    win('fondo', x, x + 1.7, 0.9, 2.2, 25.6, 3, 1);
  }

  // ===== REAR RIGHT WING =====
  caja(11.0, 16.4, 0, 5.6, 15.4, 23.3, 'liso', BL);
  cuad([16.4, 5.6, 15.4], [16.4, 5.6, 19.35], [16.4, 7.02, 19.35], [16.4, 5.68, 15.4], 'liso', BL);
  cuad([16.4, 5.6, 19.35], [16.4, 5.6, 23.3], [16.4, 5.68, 23.3], [16.4, 7.02, 19.35], 'liso', BL);
  faldon([11.0, 5.65, 15.15], [16.7, 5.65, 15.15], [16.7, 7.1, 19.35], [7.8, 7.1, 19.35]);
  faldon([11.0, 5.65, 23.55], [16.7, 5.65, 23.55], [16.7, 7.1, 19.35], [7.8, 7.1, 19.35]);
  for (const z of [16.6, 20.4]) {
    win('der', z, z + 1.6, 3.8, 5.0, 16.4, 2, 1);
    win('der', z, z + 1.6, 0.9, 2.2, 16.4, 2, 1);
  }
  win('fondo', 12.8, 14.6, 3.8, 5.0, 23.3, 3, 1);
  win('frente', 12.6, 14.0, 3.9, 5.1, 15.4, 2, 1);

  // low link between bodies
  caja(11.0, 14.7, 0, 3.0, ZB, 15.4, 'liso', BL2);
  techo(11.0, 14.7, ZB, 15.4, 3.02, 'concreto', 0x8f8c85);
  win('der', 12.5, 14.2, 0.9, 2.2, 14.7, 2, 1);

  // ===== WATER TANKS BEHIND THE RIDGE =====
  caja(8.0, 11.5, 8.2, 9.5, 9.6, 11.2, 'concreto', 0x8d8a84);
  function tanque(cx, cz, r, y0, y1) {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const p = [cx + r * Math.cos(a), y0, cz + r * Math.sin(a)];
      const q = [cx + r * Math.cos(b), y0, cz + r * Math.sin(b)];
      const p1 = [cx + r * 0.92 * Math.cos(a), y1, cz + r * 0.92 * Math.sin(a)];
      const q1 = [cx + r * 0.92 * Math.cos(b), y1, cz + r * 0.92 * Math.sin(b)];
      cuad(p, q, q1, p1, 'liso', GRIS);
      const c = [cx, y1 + 0.1, cz];
      cuad(p1, q1, mez(q1, c, 0.96), mez(p1, c, 0.96), 'liso', 0x55585a);
    }
    caja(cx - 0.2, cx + 0.2, y1, y1 + 0.14, cz - 0.2, cz + 0.2, 'liso', 0x46494b);
  }
  tanque(8.65, 10.4, 0.55, 9.48, 10.5);
  tanque(9.8, 10.4, 0.55, 9.48, 10.5);
  tanque(10.9, 10.4, 0.5, 9.48, 10.35);
}
