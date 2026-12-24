export const medidas = { ancho: 7.0, fondo: 19.5, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdedfdd, BL2 = 0xcdcecb, ROJO = 0xa83a40, TEJA = 0xa5785f, TEJA2 = 0x865a47;
  const VID = 0x2b2d31, MARCO = 0xc9c9c6, REJA = 0xe6e6e3, AZUL = 0x1f2f66;
  const XR = 6.8, ZF = 0.8, ZG = 1.4, ZB = 10.0, YE = 5.05, YR = 6.55, ZE = -0.25, ZR = 5.1, ZK = 10.3, XH = 2.6;

  // ---- Volumes ----
  caja(0, XR, 0, 2.5, ZG, ZB, 'concreto', BL);            // recessed ground floor
  caja(0, XR, 2.5, 5.0, ZF, ZB, 'concreto', BL);          // upper floor
  caja(5.4, XR, 0, 5.0, 0.1, ZG + 0.1, 'concreto', BL);   // projecting right bay
  caja(0, 0.16, 0, 2.5, ZF, ZG + 0.05, 'liso', ROJO);     // left pier under the overhang
  caja(0, 5.4, 2.46, 2.64, ZF - 0.08, ZF + 0.1, 'concreto', BL2); // slab edge
  caja(0, 5.4, 3.36, 3.45, ZF - 0.08, ZF + 0.05, 'liso', BL2);    // continuous sill
  caja(0, XR, 0, 0.18, ZG - 0.03, ZG + 0.1, 'concreto', 0xa3a19b);
  caja(5.38, XR, 0, 0.2, 0.07, 0.3, 'concreto', 0xa3a19b);

  // ---- Upper windows with red posts ----
  const vs = [[0.17, 1.32], [1.5, 2.8], [2.98, 4.06], [4.24, 5.24]];
  const y0 = 3.47, y1 = 4.8;
  for (let i = 0; i < vs.length; i++) {
    const a = vs[i][0], b = vs[i][1];
    ventana('frente', a, b, y0, y1, ZF, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
    const n = Math.round((b - a) / 0.13);
    for (let k = 1; k < n; k++) {
      const x = a + (b - a) * k / n;
      caja(x - 0.008, x + 0.008, y0, y1, ZF - 0.075, ZF - 0.04, 'metal', i === 1 ? 0xb9b9b6 : 0x55565a);
    }
    for (let k = 1; k < 4; k++) {
      const y = y0 + (y1 - y0) * k / 4;
      caja(a, b, y - 0.008, y + 0.008, ZF - 0.08, ZF - 0.04, 'metal', i === 1 ? 0xb9b9b6 : 0x55565a);
    }
  }
  const postes = [[0.0, 0.15], [1.34, 1.48], [2.82, 2.96], [4.08, 4.22], [5.26, 5.4]];
  for (const q of postes) caja(q[0], q[1], 3.45, 4.98, ZF - 0.12, ZF + 0.05, 'liso', ROJO);

  // ---- Ground floor, main part ----
  // blue door
  caja(0.2, 1.15, 0, 2.3, ZG - 0.05, ZG + 0.05, 'liso', AZUL);
  caja(0.66, 0.69, 0.05, 2.25, ZG - 0.07, ZG, 'liso', 0x16234f);
  caja(1.0, 1.05, 1.0, 1.15, ZG - 0.1, ZG, 'metal', 0xb8b8b8);
  caja(1.22, 1.38, 0, 2.5, ZG - 0.12, ZG + 0.05, 'liso', ROJO);
  // white panelled and glazed garage door
  caja(1.42, 2.78, 0, 2.4, ZG - 0.05, ZG + 0.05, 'liso', 0xd5d8da);
  rejilla(1.44, 2.76, 1.0, 2.36, 2, 3, (a, b, c, d) => {
    ventana('frente', a, b, c, d, ZG - 0.05, {vidrio: 0x8b98a3, marco: REJA, grosor: 0.05, saliente: 0.03});
  }, {margenX: 0.03, margenY: 0.03});
  for (let k = 1; k < 4; k++) caja(1.44, 2.76, k * 0.25, k * 0.25 + 0.02, ZG - 0.07, ZG, 'liso', 0xb4b8ba);
  caja(2.08, 2.12, 0, 2.4, ZG - 0.08, ZG, 'liso', 0xb4b8ba);
  caja(2.82, 2.98, 0, 2.5, ZG - 0.12, ZG + 0.05, 'liso', ROJO);
  // second white opening
  ventana('frente', 3.15, 4.75, 1.0, 2.3, ZG, {vidrio: 0x7d8890, marco: REJA, grosor: 0.06, saliente: 0.05, nx: 4, ny: 2});
  caja(3.1, 4.8, 0.92, 1.0, ZG - 0.1, ZG + 0.02, 'liso', BL2);
  caja(5.28, 5.4, 0, 2.5, ZG - 0.1, ZG + 0.05, 'liso', ROJO);

  // ---- Right bay: blank wall above, barred window below ----
  ventana('frente', 5.62, 6.66, 1.5, 2.38, 0.1, {vidrio: VID, marco: REJA, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
  for (let k = 0; k <= 9; k++) {
    const x = 5.6 + k * 0.12;
    caja(x - 0.01, x + 0.01, 1.44, 2.44, -0.08, -0.06, 'metal', REJA);
  }
  for (const y of [1.44, 1.76, 2.1, 2.42]) {
    caja(5.58, 6.7, y, y + 0.025, -0.085, -0.055, 'metal', REJA);
    caja(5.58, 5.61, y, y + 0.025, -0.06, 0.12, 'metal', REJA);
    caja(6.67, 6.7, y, y + 0.025, -0.06, 0.12, 'metal', REJA);
  }
  // electrical box and cable under the eave
  caja(5.48, 5.72, 4.62, 4.8, -0.02, 0.12, 'metal', 0x4a4a4a);
  caja(5.58, 5.61, 2.6, 4.65, 0.07, 0.12, 'liso', 0x6a6a68);

  // ---- Eave and hipped tile roof ----
  caja(0, XR, 4.95, YE, ZE, ZK, 'liso', 0xc4beb6);
  cuad([0, YE, ZE], [XR, YE, ZE], [XR, YR, ZR], [XH, YR, ZR], 'liso', TEJA);
  cuad([0, YE, ZK], [XR, YE, ZK], [XR, YR, ZR], [XH, YR, ZR], 'liso', TEJA);
  cuad([0, YE, ZE], [0, YE, ZK], [XH, YR, ZR + 0.01], [XH, YR, ZR - 0.01], 'liso', TEJA);
  cuad([XR, YE, ZE], [XR, YE, ZK], [XR, YR, ZR + 0.01], [XR, YR, ZR - 0.01], 'concreto', BL);

  // rows of barrel tiles
  const w = 0.075, h = 0.065;
  const nx = 30;
  for (let i = 0; i < nx; i++) {
    const x = 0.12 + i * (XR - 0.24) / (nx - 1);
    const t = Math.min(1, x / XH);
    const yt = YE + (YR - YE) * t;
    for (const ze of [ZE, ZK]) {
      const zt = ze + (ZR - ze) * t;
      cuad([x - w, YE, ze], [x, YE + h, ze], [x, yt + h, zt], [x - w, yt, zt], 'liso', TEJA2);
      cuad([x, YE + h, ze], [x + w, YE, ze], [x + w, yt, zt], [x, yt + h, zt], 'liso', 0xb88a70);
    }
    caja(x - 0.06, x + 0.06, YE - 0.05, YE + 0.04, ZE - 0.04, ZE + 0.06, 'liso', i % 3 ? 0xb58568 : 0x94664f);
  }
  const nz = 38;
  for (let i = 0; i < nz; i++) {
    const z = ZE + 0.15 + i * (ZK - ZE - 0.3) / (nz - 1);
    const t = z < ZR ? (z - ZE) / (ZR - ZE) : (ZK - z) / (ZK - ZR);
    const xt = XH * t, yt = YE + (YR - YE) * t;
    cuad([0, YE, z - w], [0, YE + h, z], [xt, yt + h, z], [xt, yt, z - w], 'liso', TEJA2);
    cuad([0, YE + h, z], [0, YE, z + w], [xt, yt, z + w], [xt, yt + h, z], 'liso', 0xb88a70);
  }
  // ridge and antenna
  caja(XH - 0.05, XR, YR - 0.06, YR + 0.1, ZR - 0.1, ZR + 0.1, 'liso', TEJA2);
  caja(3.88, 3.91, YR, 7.1, ZR - 0.015, ZR + 0.015, 'metal', 0x4c4c4c);

  // ---- Left side ----
  ventana('izq', 3.2, 4.3, 3.5, 4.6, 0, {vidrio: VID, marco: MARCO, saliente: 0, nx: 2});
  ventana('izq', 6.8, 7.9, 3.5, 4.6, 0, {vidrio: VID, marco: MARCO, saliente: 0, nx: 2});

  // ---- Rear volumes following the lot ----
  caja(3.55, 6.55, 0, 2.7, ZB - 0.05, 19.2, 'concreto', BL2);
  caja(3.55, 6.55, 2.7, 2.9, ZB - 0.05, 19.2, 'concreto', BL);
  techo(3.65, 6.45, ZB + 0.35, 19.1, 2.91, 'concreto', 0x8f8b85);
  caja(0.05, 3.56, 0, 2.6, ZB - 0.05, 13.2, 'concreto', BL2);
  techo(0.15, 3.5, ZB + 0.35, 13.1, 2.61, 'concreto', 0x8f8b85);

  // rear windows and doors
  ventana('fondo', 0.7, 2.3, 3.4, 4.6, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 4.2, 5.8, 3.4, 4.6, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 0.5, 1.7, 1.0, 2.1, 13.2, {vidrio: VID, marco: MARCO, nx: 2});
  caja(2.2, 3.05, 0, 2.1, 13.15, 13.24, 'liso', 0x8d9092);
  ventana('fondo', 4.3, 5.8, 1.0, 2.2, 19.2, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 14.6, 16.0, 1.0, 2.2, 3.55, {vidrio: VID, marco: MARCO, nx: 2});
  caja(3.51, 3.6, 0, 2.1, 17.0, 17.9, 'liso', 0x8d9092);
}
