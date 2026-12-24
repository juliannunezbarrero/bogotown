export const medidas = { ancho: 24.4, fondo: 30.2, alto: 24.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const C = 0x806a50, C2 = 0x75614a, OSC = 0x57493a, VID = 0x232a31, MAR = 0x2b2621, CREMA = 0xd6c9a0;
  const XL = 1.9, XR = 23.8, X0 = 0.3, ZC = 4.5, ZB = 29.9, YT = 19.4;
  const zk = k => 1.5 + 0.75 * k;
  const sill = k => k === 0 ? 4.1 : 4.45 + 3 * k;
  const head = k => 6.3 + 3 * k;

  // ---------- main volumes ----------
  caja(X0, XR, 0, YT, ZC, ZB, 'concreto', C);
  caja(XL, XR, 0, 3.6, 2.5, ZC, 'concreto', C2);
  for (let k = 0; k < 4; k++) {
    caja(XL, XR, k === 0 ? 3.3 : head(k - 1), head(k), zk(k), ZC, 'concreto', C);
  }
  techo(X0 + 0.2, XR - 0.2, ZC + 0.2, ZB - 0.2, YT + 0.02, 'concreto', 0x77736b);

  // slab / canopy over the ground floor
  caja(1.5, 24.4, 3.3, 3.95, -0.8, 2.6, 'concreto', C2);
  // underside of the canopy, resting on the columns
  cuad([1.5, 3.3, -0.8], [24.4, 3.3, -0.8], [24.4, 3.3, 2.6], [1.5, 3.3, 2.6], 'concreto', OSC);
  caja(XR, 24.35, 3.3, 3.95, 2.6, ZB, 'concreto', C2);
  caja(0.02, X0, 3.3, 3.95, ZC, ZB, 'concreto', C2);

  // ---------- wedge-shaped ledges, stepping back upwards ----------
  const xl = 1.5, xr = 24.38, ZE = 9.5;
  for (let k = 1; k <= 4; k++) {
    const ys = sill(k), yh = head(k - 1), yt = ys - 0.75;
    const zu = zk(k), zl = zk(k - 1), zt = zl - 0.5, ym = (ys + yh) / 2;
    // front
    cuad([XL, ys, zu], [XR, ys, zu], [xr, yt, zt], [xl, yt, zt], 'concreto', C);
    cuad([xl, yt, zt], [xr, yt, zt], [XR, yh, zl], [XL, yh, zl], 'concreto', OSC);
    // right return
    cuad([XR, ys, zu], [XR, ys, ZE], [xr, yt, ZE], [xr, yt, zt], 'concreto', C);
    cuad([xr, yt, zt], [xr, yt, ZE], [XR, yh, ZE], [XR, yh, zl], 'concreto', OSC);
    cuad([XR, ys, ZE], [xr, yt, ZE], [XR, yh, ZE], [XR, ym, ZE], 'concreto', C2);
    // left return, dying into the side wing
    cuad([XL, ys, zu], [XL, ys, ZC], [xl, yt, ZC], [xl, yt, zt], 'concreto', C);
    cuad([xl, yt, zt], [xl, yt, ZC], [XL, yh, ZC], [XL, yh, zl], 'concreto', OSC);
  }

  // ---------- two great raking pylons ----------
  const zp = y => 0.75 + 0.25 * (y - 6.7);
  const pilon = (a, b) => {
    const y0 = 3.9, y1 = 19.95, zf = 4.9;
    cuad([a, y0, zp(y0)], [b, y0, zp(y0)], [b, y1, zp(y1)], [a, y1, zp(y1)], 'concreto', C2);
    cuad([a, y0, zp(y0)], [a, y1, zp(y1)], [a, y1, zf], [a, y0, zf], 'concreto', C);
    cuad([b, y0, zp(y0)], [b, y1, zp(y1)], [b, y1, zf], [b, y0, zf], 'concreto', C);
    cuad([a, y1, zp(y1)], [b, y1, zp(y1)], [b, y1, zf], [a, y1, zf], 'concreto', C);
    cuad([a, YT - 0.1, zf], [b, YT - 0.1, zf], [b, y1, zf], [a, y1, zf], 'concreto', C);
  };
  pilon(3.9, 6.85);
  pilon(16.15, 19.45);
  // dark panel at the foot of the left pylon
  cuad([4.0, 4.05, zp(4.05) - 0.03], [6.1, 4.05, zp(4.05) - 0.03],
       [6.1, 4.85, zp(4.85) - 0.03], [4.0, 4.85, zp(4.85) - 0.03], 'liso', 0x30343a);

  // ---------- main facade windows ----------
  const o = { vidrio: VID, marco: MAR, grosor: 0.06 };
  const tira = (x, y0, y1, z) => caja(x, x + 0.09, y0, y1, z - 0.09, z + 0.02, 'metal', CREMA);
  for (let k = 0; k <= 4; k++) {
    const z = zk(k), a = sill(k) + 0.05, b = head(k) - 0.05;
    ventana('frente', 2.0, 3.88, a, b, z, { ...o, nx: k === 0 ? 3 : 2 });
    tira(3.72, a, b, z);
    if (k === 0) {
      ventana('frente', 6.95, 10.6, a, b, z, { vidrio: 0x4b5150, marco: 0x8d897c, grosor: 0.05, nx: 10, ny: 5 });
      ventana('frente', 10.65, 13.1, a, b, z, { ...o, nx: 2 });
      tira(13.15, a, b, z);
    } else {
      ventana('frente', 7.0, 9.2, a, b, z, { ...o, nx: 2 });
      tira(7.12, a, b, z);
      tira(9.1, a, b, z);
      ventana('frente', 9.42, 12.5, a, b, z, { ...o, nx: 2 });
      tira(12.12, a, b, z);
      tira(12.4, a, b, z);
    }
    ventana('frente', 13.6, 16.1, a, b, z, { ...o, nx: 2 });
    tira(13.62, a, b, z);
    tira(13.9, a, b, z);
    ventana('frente', 19.5, 23.7, a, b, z, { ...o, nx: 3 });
    tira(19.55, a, b, z);
    tira(19.85, a, b, z);
    // windows wrapping the corners
    if (k < 4) ventana('izq', z + 0.08, ZC - 0.06, a, b, XL, { ...o });
    ventana('der', z + 0.1, 9.2, a, b, XR, { ...o, nx: 3 });
  }

  // ---------- ground floor, front ----------
  // columns run up through the canopy to just under its top face
  for (const x of [1.9, 7.2, 12.8, 17.6, 23.3]) {
    caja(x, x + 0.45, 0, 3.93, 0.4, 0.85, 'concreto', 0xb9ae98);
  }
  caja(XL, XR, 0, 0.3, 2.42, 2.55, 'concreto', 0x6d665b);
  caja(XL, 8.6, 2.6, 3.3, 2.3, 2.55, 'liso', 0x1d1c1b);
  aviso('frente', 2.3, 6.6, 2.7, 3.2, 2.28, 'Banco Agrario de Colombia', { fondo: 0x1d1c1b, tinta: 0xe6e2d6 });
  ventana('frente', 2.0, 6.9, 0.3, 2.6, 2.42, { vidrio: 0x2d3331, marco: 0x9a9789, grosor: 0.05, nx: 12, ny: 4 });
  ventana('frente', 7.1, 8.6, 0.05, 2.6, 2.42, { vidrio: 0x59636a, marco: 0x8c8c88, nx: 2 });
  ventana('frente', 9.0, 12.4, 0.3, 3.1, 2.42, { ...o, nx: 4 });
  ventana('frente', 12.8, 15.4, 0.05, 3.1, 2.42, { vidrio: 0x37424a, marco: 0x8c8c88, nx: 2, ny: 2 });
  ventana('frente', 15.8, 19.4, 0.3, 3.1, 2.42, { ...o, nx: 4 });
  ventana('frente', 19.8, 23.6, 0.3, 3.1, 2.42, { ...o, nx: 4 });

  // ---------- left side ----------
  for (let k = 0; k <= 4; k++) {
    const a = sill(k) + 0.05, b = head(k) - 0.05;
    if (k === 0) {
      ventana('izq', 5.2, 13.8, a, b, X0, { ...o, nx: 7 });
      ventana('izq', 15.5, 27.5, a, b, X0, { ...o, nx: 9 });
    } else {
      ventana('izq', 10.8, 11.9, a, b, X0, { ...o });
      ventana('izq', 12.3, 13.4, a, b, X0, { ...o });
      ventana('izq', 17.8, 25.6, a, b, X0, { ...o, nx: 5 });
      caja(0.04, X0, a - 0.65, a - 0.05, 17.4, 26, 'concreto', C2);
      caja(0.04, X0, b + 0.03, b + 0.28, 17.4, 26, 'concreto', OSC);
      ventana('izq', 27.6, 29.5, a, b, X0, { ...o });
    }
  }
  rejilla(5.2, 29.2, 0.4, 3.0, 6, 1, (a, b, y0, y1) => {
    ventana('izq', a, b, y0, y1, X0, { ...o, nx: 3 });
  }, { margenX: 0.35, margenY: 0 });

  // ---------- right side ----------
  for (let k = 0; k <= 4; k++) {
    const a = sill(k) + 0.05, b = head(k) - 0.05;
    ventana('der', 13.4, 14.6, a, b, XR, { ...o });
    ventana('der', 15.0, 16.2, a, b, XR, { ...o });
    ventana('der', 20.6, 28.9, a, b, XR, { ...o, nx: 5 });
    if (k > 0) {
      caja(XR, 24.25, a - 0.85, a - 0.05, 20.2, 29.3, 'concreto', C2);
    }
  }
  rejilla(3.2, 29.2, 0.4, 3.0, 6, 1, (a, b, y0, y1) => {
    ventana('der', a, b, y0, y1, XR, { ...o, nx: 3 });
  }, { margenX: 0.35, margenY: 0 });

  // ---------- back ----------
  for (let k = 0; k <= 4; k++) {
    const a = sill(k) + 0.05, b = head(k) - 0.05;
    for (const [x0, x1, n] of [[1.4, 6.2, 3], [8.0, 11.2, 2], [12.8, 16.0, 2], [17.8, 22.8, 3]]) {
      ventana('fondo', x0, x1, a, b, ZB, { ...o, nx: n });
    }
    if (k > 0) caja(X0, XR, a - 0.65, a - 0.1, ZB - 0.05, 30.08, 'concreto', C2);
  }
  ventana('fondo', 2, 7, 0.4, 3.0, ZB, { ...o, nx: 4 });
  pano('fondo', 9.5, 13.5, 0, 3.0, ZB + 0.03, 'metal', 0x4a4a48);
  ventana('fondo', 16, 22, 0.4, 3.0, ZB, { ...o, nx: 4 });

  // ---------- set-back penthouse ----------
  const PX0 = 3.8, PX1 = 21.2, PZ0 = 7, PZ1 = 27.5;
  caja(PX0, PX1, YT, 21.35, PZ0, PZ1, 'concreto', C);
  caja(3.2, 22.4, 21.3, 22.1, 5.8, 28.1, 'concreto', C2);
  techo(3.5, 22.1, 6.1, 27.8, 22.12, 'concreto', 0x77736b);
  caja(22.0, 22.3, YT, 21.35, 5.95, 6.25, 'concreto', C);
  caja(3.3, 3.6, YT, 21.35, 5.95, 6.25, 'concreto', C);
  const op = { vidrio: 0x56636c, marco: 0xa9a498, grosor: 0.06 };
  ventana('frente', 4.0, 8.0, 19.5, 21.25, PZ0, { ...op, nx: 3 });
  ventana('frente', 8.3, 15.6, 19.5, 21.25, PZ0, { ...op, nx: 5 });
  ventana('frente', 15.9, 21.0, 19.5, 21.25, PZ0, { ...op, nx: 3 });
  for (const [c, p] of [['izq', PX0], ['der', PX1]]) {
    ventana(c, 7.4, 12.6, 19.9, 21.2, p, { ...op, nx: 4 });
    ventana(c, 14.2, 19.4, 19.9, 21.2, p, { ...op, nx: 4 });
    ventana(c, 21, 26.8, 19.9, 21.2, p, { ...op, nx: 4 });
  }
  ventana('fondo', 5.5, 11.5, 19.9, 21.2, PZ1, { ...op, nx: 4 });
  ventana('fondo', 13.5, 19.5, 19.9, 21.2, PZ1, { ...op, nx: 4 });

  // terrace glass balustrades and rental banner
  const gb = { alto: 0.75, color: 0x9da3a3, vidrio: 0xa9b8bd };
  baranda('frente', 0.5, 3.9, YT, 4.65, gb);
  baranda('frente', 6.85, 16.15, YT, 4.65, gb);
  baranda('frente', 19.45, 23.6, YT, 4.65, gb);
  baranda('der', 4.65, 29.6, YT, 23.65, gb);
  baranda('izq', 4.65, 29.6, YT, 0.45, gb);
  aviso('frente', 9.4, 13.7, 19.3, 19.95, 4.46, 'SE ARRIENDA 3102317651', { fondo: 0xe9e6e2, tinta: 0xb3262a });

  // ---------- roof tower and antennas ----------
  caja(11.8, 14.3, 22.05, 23.9, 9, 15, 'concreto', C2);
  caja(11.65, 14.45, 23.7, 23.95, 8.85, 15.15, 'concreto', C);
  pano('der', 11, 12, 22.12, 23.6, 14.33, 'metal', 0x4b4742);
  caja(11.2, 11.26, 22.05, 24.88, 9, 9.06, 'metal', 0x55585a);
  caja(11.5, 11.55, 22.05, 24.2, 9, 9.05, 'metal', 0x55585a);
  caja(10.6, 12.4, 24.6, 24.64, 9, 9.05, 'metal', 0x55585a);
  for (let i = 0; i < 6; i++) {
    const x = 10.65 + i * 0.33;
    caja(x, x + 0.03, 24.59, 24.65, 8.7, 9.35, 'metal', 0x55585a);
  }
  for (let i = 0; i < 4; i++) {
    caja(11.2, 11.55, 22.5 + i * 0.4, 22.54 + i * 0.4, 9, 9.05, 'metal', 0x55585a);
  }
}
