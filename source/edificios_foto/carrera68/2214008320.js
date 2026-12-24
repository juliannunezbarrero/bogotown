export const medidas = { ancho: 39.4, fondo: 15.1, alto: 12.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const XL = 0.1, XR = 39.25, ZF = 0.1, ZR = 1.1, ZB = 11.95;
  const PB = 2.65, AL = 10.15, TOP = 12.9, F = 2.52;
  const BAJO = 0xa9adb1, ALTO = 0x9b9991, VERDE = 0x5f6d55, VERDE_OSC = 0x465240;
  const TEJA = 0x5b6b60, ALERO = 0x35463d, BLANCO = 0xdfe1df, MARCO = 0x5a5148;
  const VID = 0x39424a, CORTINA = 0x98a0a3;

  // ---------- main volumes ----------
  caja(XL, XR, 0, PB, ZR, ZB, 'ladrillo', BAJO);
  caja(XL, XR, PB, AL, ZR, ZB, 'ladrillo', ALTO);
  // front bodies, leaving the two entrance / stair recesses open
  for (const [a, b] of [[XL, 8.5], [11.2, 28.2], [30.9, XR]]) {
    caja(a, b, 0, PB, ZF, ZR, 'ladrillo', BAJO);
    caja(a, b, PB, AL, ZF, ZR, 'ladrillo', ALTO);
    caja(a, b, PB, PB + 0.1, ZF - 0.07, ZF, 'concreto', 0x6f6e69);
    caja(a, b, 0, 0.12, ZF - 0.03, ZF, 'concreto', 0x6a7178);
  }

  // window lying on an oblique wall a -> b
  function oblicua(a, b, t0, t1, y0, y1, s, marco) {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = s * uz, nz = -s * ux;
    const q = (t, y, o) => [a[0] + ux * t + nx * o, y, a[1] + uz * t + nz * o];
    const g = 0.07;
    cuad(q(t0 - g, y0 - g, 0.02), q(t1 + g, y0 - g, 0.02), q(t1 + g, y1 + g, 0.02), q(t0 - g, y1 + g, 0.02), 'liso', marco);
    cuad(q(t0, y0, 0.04), q(t1, y0, 0.04), q(t1, y1, 0.04), q(t0, y1, 0.04), 'vidrio', VID);
  }

  // ---------- shuttered windows of the main facade ----------
  const ejes = [1.65, 4.75, 14.8, 18.05, 21.3, 24.55, 34.65, 37.75];
  function postigo(a0, a1, y0, y1) {
    caja(a0, a1, y0, y1, ZF - 0.06, ZF, 'liso', VERDE);
    for (let i = 0; i < 7; i++) {
      const y = y0 + 0.12 + i * (y1 - y0 - 0.2) / 7;
      pano('frente', a0 + 0.05, a1 - 0.05, y, y + 0.06, ZF - 0.068, 'liso', VERDE_OSC);
    }
  }
  ejes.forEach((c, i) => {
    for (let k = 0; k < 4; k++) {
      const y0 = 0.55 + F * k, y1 = y0 + 1.5;
      const claro = (i * 3 + k * 2) % 5 < 2;
      const reja = k === 0 || (i === 7 && k === 2);
      ventana('frente', c - 0.43, c + 0.43, y0, y1, ZF, {
        vidrio: claro ? CORTINA : VID,
        marco: reja ? 0xc9cac5 : MARCO,
        grosor: reja ? 0.035 : 0.06,
        nx: reja ? 6 : 2, ny: reja ? 3 : 1
      });
      postigo(c - 0.87, c - 0.45, y0 - 0.03, y1 + 0.03);
      postigo(c + 0.45, c + 0.87, y0 - 0.03, y1 + 0.03);
    }
  });

  // ---------- entrances with recessed stair bays ----------
  // esp = false: oblique cheek on the left; true: mirrored
  function acceso(x0, x1, esp) {
    const a = esp ? [x1, ZF] : [x0, ZF];
    const b = esp ? [x1 - 0.6, ZR] : [x0 + 0.6, ZR];
    // slab over the entrance porch
    caja(x0, x1, PB - 0.12, PB + 0.1, ZF - 0.05, ZR, 'concreto', 0x85847e);
    // oblique cheek with its narrow windows
    cuad([a[0], PB, a[1]], [b[0], PB, b[1]], [b[0], AL, b[1]], [a[0], AL, a[1]], 'ladrillo', 0xa8a69e);
    for (let k = 1; k < 4; k++) {
      const y = 0.75 + F * k;
      oblicua(a, b, 0.45, 0.75, y, y + 0.9, esp ? -1 : 1, 0x4b4a46);
      const v0 = esp ? x0 + 0.1 : x0 + 0.72, v1 = esp ? x1 - 0.72 : x1 - 0.1;
      const m = esp ? v0 + 0.66 : v1 - 0.66;
      const w0 = 0.4 + F * k, w1 = w0 + 1.4;
      ventana('frente', v0, m, w0, w1, ZR, { vidrio: esp ? CORTINA : 0x2d3338, marco: 0x6d5a47 });
      ventana('frente', m, v1, w0, w1, ZR, { vidrio: esp ? 0x2d3338 : CORTINA, marco: 0x6d5a47 });
      caja(m - 0.06, m + 0.06, w0, w1, ZR - 0.09, ZR, 'liso', 0x7a654e);
    }
    // glazed door at the back of the porch
    pano('frente', x0, x1, 0, PB - 0.12, ZR - 0.01, 'liso', 0x55585a);
    ventana('frente', x0 + 0.35, x1 - 0.35, 0.05, 2.2, ZR - 0.01, { vidrio: 0x2b3034, marco: 0x8b8d8c, nx: 3, ny: 2 });
    // white security gate, flush with the facade
    const g0 = ZF - 0.05, g1 = ZF + 0.01;
    for (const y of [0.05, 1.55, 2.3]) caja(x0, x1, y, y + 0.08, g0, g1, 'metal', BLANCO);
    const n = 16;
    for (let i = 0; i <= n; i++) {
      const r = i % 4 === 0 ? 0.035 : 0.017;
      const x = x0 + 0.04 + (x1 - x0 - 0.08) * i / n;
      caja(x - r, x + r, 0, PB - 0.1, g0 + 0.01, g1 - 0.01, 'metal', BLANCO);
    }
    // small barred crest above the gate
    for (let i = 0; i <= n; i++) {
      const x = x0 + 0.04 + (x1 - x0 - 0.08) * i / n;
      caja(x - 0.012, x + 0.012, PB + 0.08, PB + 0.28, g0, g0 + 0.03, 'metal', BLANCO);
    }
  }
  acceso(8.5, 11.2, true);
  acceso(28.2, 30.9, false);

  // green conduit with lamp, and the white downpipe
  caja(31.75, 31.8, PB + 0.1, 6.2, ZF - 0.05, ZF, 'metal', 0x3f6b57);
  caja(30.95, 31.8, PB + 0.13, PB + 0.18, ZF - 0.05, ZF, 'metal', 0x3f6b57);
  caja(31.68, 31.88, 6.2, 6.34, ZF - 0.28, ZF, 'metal', 0xc8cac8);
  caja(38.85, 38.92, 0, PB, ZF - 0.07, ZF, 'metal', 0xd2d4d3);

  // ---------- rear sawtooth volumes ----------
  const dientes = [
    [[4.1, ZB], [7.4, 14.9], [9.3, ZB]],
    [[9.6, ZB], [12.85, 14.9], [13.8, ZB]],
    [[25.5, ZB], [28.75, 14.9], [29.7, ZB]],
    [[30.1, ZB], [34.2, 14.8], [35.15, ZB]]
  ];
  for (const [a, b, c] of dientes) {
    for (const [p, q] of [[a, b], [b, c]]) {
      cuad([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], PB, q[1]], [p[0], PB, p[1]], 'ladrillo', BAJO);
      cuad([p[0], PB, p[1]], [q[0], PB, q[1]], [q[0], AL, q[1]], [p[0], AL, p[1]], 'ladrillo', ALTO);
    }
    const mx = (a[0] + c[0]) / 2;
    cuad([a[0], AL, a[1]], [b[0], AL, b[1]], [c[0], AL, c[1]], [mx, AL, ZB], 'concreto', 0x6e736e);
    const L = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1]));
    for (let k = 0; k < 4; k++) {
      const y = 0.6 + F * k;
      oblicua(a, b, L / 2 - 0.65, L / 2 + 0.65, y, y + 1.4, -1, 0xc4c5c0);
      oblicua(b, c, 1.2, 1.8, y + 0.4, y + 1.3, -1, 0xc4c5c0);
    }
  }

  // ---------- plain rear and side windows ----------
  for (let k = 0; k < 4; k++) {
    const y = 0.6 + F * k;
    for (const c of [2.0, 15.6, 18.2, 21.0, 23.6, 37.2]) {
      ventana('fondo', c - 0.6, c + 0.6, y, y + 1.4, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
    }
    for (const [cara, p] of [['izq', XL], ['der', XR]]) {
      ventana(cara, 5.6, 6.4, y + 0.3, y + 1.3, p, { vidrio: VID, marco: MARCO });
    }
  }

  // ---------- eaves and mansard storey ----------
  const ZE = -0.4, ZT = 0.9, ZTB = 10.9, XA = 0.95, XB = 38.4;
  caja(XL, XR, AL - 0.12, AL + 0.1, ZE, ZB, 'liso', ALERO);
  const Y0 = AL + 0.1;
  caja(XA, XB, Y0, TOP, ZT, ZTB, 'liso', TEJA);
  cuad([XL, Y0, ZE], [XR, Y0, ZE], [XB, TOP, ZT], [XA, TOP, ZT], 'liso', TEJA);
  cuad([XR, Y0, ZB], [XL, Y0, ZB], [XA, TOP, ZTB], [XB, TOP, ZTB], 'liso', TEJA);
  cuad([XL, Y0, ZB], [XL, Y0, ZE], [XA, TOP, ZT], [XA, TOP, ZTB], 'liso', 0x55645a);
  cuad([XR, Y0, ZE], [XR, Y0, ZB], [XB, TOP, ZTB], [XB, TOP, ZT], 'liso', 0x55645a);
  techo(XA, XB, ZT, ZTB, TOP + 0.01, 'concreto', 0x74786f);

  // tile courses on the front slope
  for (let i = 1; i < 7; i++) {
    const t = i / 7, y = Y0 + (TOP - Y0) * t, z = ZE + (ZT - ZE) * t;
    const e = (XA - XL) * t;
    caja(XL + e, XR - e, y - 0.02, y + 0.02, z - 0.025, z + 0.05, 'liso', 0x4c5b51);
  }
  // cap along the top edge
  caja(XA - 0.05, XB + 0.05, TOP - 0.1, TOP + 0.03, ZT - 0.1, ZT + 0.1, 'liso', ALERO);

  // dormers, one over each window axis and stair bay
  for (const c of ejes.concat([9.85, 29.55])) {
    caja(c - 0.7, c + 0.7, 11.0, 12.7, -0.08, 1.0, 'liso', 0x64746a);
    caja(c - 0.78, c + 0.78, 12.66, 12.76, -0.16, 1.0, 'liso', ALERO);
    ventana('frente', c - 0.58, c + 0.58, 11.15, 12.55, -0.08, { vidrio: 0x323b42, marco: 0x4a574e, nx: 2 });
  }
  for (const c of [2.4, 6.8, 11.5, 15.6, 19.7, 23.6, 27.6, 32.2, 36.8]) {
    caja(c - 0.65, c + 0.65, 11.0, 12.65, 10.8, 11.75, 'liso', 0x64746a);
    ventana('fondo', c - 0.53, c + 0.53, 11.15, 12.5, 11.75, { vidrio: 0x323b42, marco: 0x4a574e, nx: 2 });
  }
}
