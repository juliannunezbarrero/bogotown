export const medidas = { ancho: 13.1, fondo: 22.2, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.1, G = 0x4f9a35, GD = 0x3d7f2b, LIMA = 0xb4d236, NEGRO = 0x1d1f20;
  const CON = 0x77736d, VID = 0x2b3538, CREMA = 0xe9dfd3, ROJO = 0x9c3b3b, OSC = 0x4b2a2e;
  const F = 0.4, ZM = 9;

  // ---------- main volumes ----------
  caja(0, 5.7, 0, 3.0, F, ZM, 'concreto', CON);
  caja(7.65, W, 0, 3.0, F, ZM, 'concreto', CON);
  caja(5.7, 7.65, 0, 3.0, 2.0, ZM, 'liso', 0x34302f);
  caja(0, W, 3.0, 6.5, F, ZM, 'concreto', CON);
  // entrance recess: ceiling, floor and side linings
  cuad([5.7, 2.98, F], [7.65, 2.98, F], [7.65, 2.98, 2.0], [5.7, 2.98, 2.0], 'liso', 0x55534f);
  techo(5.7, 7.65, F, 2.0, 0.03, 'liso', 0x5d5a56);
  pano('der', F, 2.0, 0, 2.98, 5.72, 'vidrio', 0x3a4346);
  pano('izq', F, 2.0, 0, 2.98, 7.63, 'vidrio', 0x3a4346);
  // high volume parapets and roof
  caja(0, 0.2, 6.5, 6.9, 0.5, ZM, 'concreto', CON);
  caja(W - 0.2, W, 6.5, 6.9, 0.5, ZM, 'concreto', CON);
  caja(0.2, W - 0.2, 6.5, 6.9, ZM - 0.2, ZM, 'concreto', CON);
  techo(0.2, W - 0.2, 0.5, ZM - 0.2, 6.53, 'concreto', 0x8f8d88);
  // lower rear volume
  const ZB = 21.8, XB = 13.0, BL = 0xd6d3ca;
  caja(0, XB, 0, 5.3, ZM, ZB, 'liso', BL);
  caja(0, 0.2, 5.3, 5.65, ZM, ZB, 'liso', BL);
  caja(XB - 0.2, XB, 5.3, 5.65, ZM, ZB, 'liso', BL);
  caja(0.2, XB - 0.2, 5.3, 5.65, ZB - 0.2, ZB, 'liso', BL);
  techo(0.2, XB - 0.2, ZM, ZB - 0.2, 5.33, 'concreto', 0x96938c);
  for (let i = 0; i < 3; i++) {
    const z = 11 + i * 3.3;
    caja(4, 9, 5.3, 5.55, z, z + 1.2, 'metal', 0xa9adae);
    techo(4.1, 8.9, z + 0.1, z + 1.1, 5.57, 'vidrio', 0x8fa5ad);
  }
  caja(10.4, 11.6, 5.3, 6.1, 11.2, 12.1, 'metal', 0xb5b7b5);

  // ---------- side faces ----------
  for (let i = 1; i < 4; i++) {
    const z = 0.5 + i * 2.12;
    pano('der', z, z + 0.03, 0, 6.88, W - 0.0 + 0.0, 'liso', 0x5c5853);
  }
  for (let i = 0; i < 6; i++) {
    const z = 10 + i * 1.75;
    ventana('izq', z, z + 1.7, 3.3, 4.7, 0.06, {vidrio: 0x3f7f9c, marco: 0xe2e3e0, saliente: 0.05, nx: 2, ny: 1});
  }
  // back
  rejilla(0.8, 12.2, 3.2, 4.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x47616c, marco: 0xdadbd8, nx: 2});
  }, {margenX: 0.35, margenY: 0});
  caja(5.2, 7.8, 0, 2.6, ZB, ZB + 0.05, 'metal', 0x6d7274);
  for (let i = 1; i < 9; i++) pano('fondo', 5.2, 7.8, i * 0.29, i * 0.29 + 0.03, ZB + 0.065, 'liso', 0x4d5254);

  // ---------- green portal frame ----------
  caja(0, 0.35, 0, 6.5, -0.1, 0.5, 'liso', G);
  caja(W - 0.35, W, 0, 6.5, -0.1, 0.5, 'liso', G);
  caja(0, W, 6.5, 7.0, -0.15, 0.5, 'liso', G);
  pano('frente', 0, W, 6.5, 6.57, -0.165, 'liso', GD);
  for (const x of [3.3, 6.25, 9.65]) caja(x - 0.16, x + 0.16, 6.95, 7.1, -0.3, 0.05, 'metal', 0x2c2c2a);

  // ---------- vertical gardens ----------
  const verdes = [0x1c5238, 0x226044, 0x184a31, 0x2a6b4a, 0x1f5a3a];
  const jardin = (x0, x1) => {
    caja(x0, x1, 3.4, 6.5, 0.1, F, 'liso', 0x1a4d34);
    const nx = 14, ny = 18, dx = (x1 - x0) / nx, dy = 3.1 / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const h = (i * 7 + j * 13 + i * j * 3) % 5, a = x0 + i * dx, y = 3.4 + j * dy;
      const za = 0.05 + 0.012 * (h % 3), zb = 0.12;
      cuad([a, y, h % 2 ? za : zb], [a + dx, y, za], [a + dx, y + dy, h % 2 ? zb : za], [a, y + dy, zb], 'liso', verdes[h]);
    }
  };
  const S0 = 2.75, S1 = 10.2;
  jardin(0.35, S0);
  jardin(S1, W - 0.35);

  // ---------- timber slat screen over dark glazing ----------
  pano('frente', S0, S1, 3.4, 6.5, F - 0.02, 'vidrio', 0x40383a);
  for (let i = 0; i <= 6; i++) {
    const x = S0 + 0.03 + i * (S1 - S0 - 0.1) / 6;
    caja(x, x + 0.05, 3.4, 6.5, 0.3, F, 'metal', 0x25201f);
  }
  for (const y of [3.65, 4.55, 5.45, 6.2]) caja(S0, S1, y, y + 0.06, 0.24, F, 'liso', 0x35231f);
  const NS = 54, paso = (S1 - S0) / NS;
  for (let i = 0; i < NS; i++) {
    const x = S0 + (i + 0.2) * paso, o = 0.04 * Math.sin(i * 0.42);
    caja(x, x + 0.078, 3.4 + 0.03 * (i % 2), 6.44 + 0.03 * ((i * 3) % 2), 0.12 + o, 0.27, 'liso', i % 3 ? 0x583a33 : 0x4a302b);
  }

  // ---------- logo, built from strokes ----------
  const trazo = (pts, w, z, col) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      let [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      const L = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)) || 1;
      const ux = (x1 - x0) / L, uy = (y1 - y0) / L, h = w / 2, e = w * 0.3;
      x0 -= ux * e; y0 -= uy * e; x1 += ux * e; y1 += uy * e;
      cuad([x0 - uy * h, y0 + ux * h, z], [x1 - uy * h, y1 + ux * h, z], [x1 + uy * h, y1 - ux * h, z], [x0 + uy * h, y0 - ux * h, z], 'liso', col);
    }
  };
  // hidden supports tying the letters to the slats
  caja(4.65, 6.75, 5.58, 5.66, 0.045, 0.27, 'liso', 0x4a302b);
  caja(5.6, 7.7, 4.52, 4.6, 0.045, 0.27, 'liso', 0x4a302b);
  caja(6.55, 7.1, 5.3, 5.36, 0.045, 0.27, 'liso', 0x4a302b);
  const letras = [
    [0.55, [[[0, 0], [0, 1], [0.55, 0], [0.55, 1]]]],
    [0.45, [[[0.45, 0.65], [0.1, 0.65], [0, 0.45], [0, 0.15], [0.1, 0], [0.45, 0.15]], [[0.45, 0.65], [0.45, 0]]]],
    [0.32, [[[0.15, 0.95], [0.15, 0.1], [0.3, 0]], [[0, 0.65], [0.35, 0.65]]]],
    [0.42, [[[0, 0.65], [0, 0.12], [0.12, 0], [0.3, 0], [0.42, 0.15]], [[0.42, 0.65], [0.42, 0]]]],
    [0.3, [[[0, 0], [0, 0.65]], [[0, 0.4], [0.15, 0.62], [0.3, 0.62]]]],
    [0.42, [[[0, 0.35], [0.42, 0.35], [0.4, 0.55], [0.25, 0.67], [0.1, 0.62], [0, 0.4], [0, 0.2], [0.12, 0], [0.4, 0.05]]]],
    [0.12, [[[0, 0.8], [0.12, 1.05]]]],
    [0.36, [[[0.36, 0.6], [0.15, 0.67], [0.02, 0.52], [0.1, 0.38], [0.3, 0.3], [0.36, 0.15], [0.22, 0], [0, 0.06]]]]
  ];
  let cx = 4.68;
  const sN = 0.48;
  for (const [w, ls] of letras) {
    for (const l of ls) {
      const p = l.map(q => [cx + q[0] * sN, 5.47 + q[1] * sN]);
      trazo(p, 0.2, 0.04, CREMA);
      trazo(p, 0.085, 0.02, ROJO);
    }
    cx += (w + 0.2) * sN;
  }
  const fresh = [
    [OSC, [[0, 1.12], [0.15, 1.28], [0.8, 1.22], [1.0, 1.3]]],
    [OSC, [[0.5, 1.2], [0.42, 0.6], [0.3, 0.12], [0.15, 0.05]]],
    [OSC, [[0.25, 0.68], [0.7, 0.72]]],
    [0x5c2d31, [[0.7, 0.25], [0.76, 0.7]]],
    [0x5c2d31, [[0.74, 0.5], [0.9, 0.7], [1.02, 0.66]]],
    [0x743235, [[1.05, 0.45], [1.3, 0.55], [1.3, 0.72], [1.15, 0.74], [1.04, 0.5], [1.1, 0.28], [1.3, 0.25], [1.42, 0.38]]],
    [0x883638, [[1.42, 0.38], [1.62, 0.78], [1.72, 0.5], [1.66, 0.28], [1.48, 0.26]]],
    [ROJO, [[1.85, 0.25], [2.0, 0.8], [2.2, 1.3], [2.1, 1.36], [1.98, 1.1], [1.88, 0.25]]],
    [ROJO, [[1.9, 0.5], [2.1, 0.72], [2.2, 0.65], [2.15, 0.3], [2.3, 0.25], [2.45, 0.5]]]
  ];
  for (const [c, l] of fresh) {
    const p = l.map(q => [5.38 + q[0], 4.12 + q[1]]);
    trazo(p, 0.27, 0.04, CREMA);
    trazo(p, 0.125, 0.02, c);
  }
  const hoja = (p, c) => {
    const mx = (p[0][0] + p[2][0]) / 2, my = (p[0][1] + p[2][1]) / 2;
    const g = p.map(q => [mx + (q[0] - mx) * 1.22, my + (q[1] - my) * 1.22, 0.035]);
    cuad(g[0], g[1], g[2], g[3], 'liso', CREMA);
    const h = p.map(q => [q[0], q[1], 0.012]);
    cuad(h[0], h[1], h[2], h[3], 'liso', c);
  };
  hoja([[6.8, 5.12], [6.45, 5.22], [6.4, 5.5], [6.7, 5.4]], 0x3f7d3c);
  hoja([[6.84, 5.12], [6.9, 5.42], [7.28, 5.65], [7.17, 5.3]], 0x55964a);
  caja(6.7, 8.25, 3.82, 4.05, 0.05, 0.27, 'liso', 0x4a302b);
  aviso('frente', 6.7, 8.25, 3.82, 4.05, 0.035, 'Naturalmente Fresco', {fondo: 0x4a302b, tinta: 0xb9d532});

  // delivery sign on the right garden
  const placa = (a0, a1, y0, y1, t, tinta) => {
    caja(a0, a1, y0, y1, 0.035, 0.2, 'liso', 0x1c5238);
    aviso('frente', a0, a1, y0, y1, 0.02, t, {fondo: 0x1c5238, tinta});
  };
  placa(10.65, 12.45, 5.2, 5.58, 'DOMICILIOS', 0xf0c9bd);
  placa(11.2, 12.35, 4.65, 5.1, '323', 0xe0645a);
  placa(10.6, 12.5, 4.2, 4.62, '5094665', 0xe0645a);
  caja(10.8, 11.12, 4.72, 5.04, 0.02, 0.2, 'liso', 0xe8efe9);
  caja(10.84, 11.08, 4.76, 5.0, 0.005, 0.2, 'liso', 0x2fa56b);

  // ---------- ground floor shopfront ----------
  caja(0.35, W - 0.35, 2.9, 3.4, 0.05, F, 'liso', 0x3b4436);
  const vid = (a0, a1, nx) => ventana('frente', a0, a1, 0.08, 2.9, F, {vidrio: VID, marco: NEGRO, grosor: 0.05, nx: nx || 1, ny: 1});
  const esmeril = (a0, a1) => {
    pano('frente', a0 + 0.05, a1 - 0.05, 0.13, 1.88, F - 0.03, 'liso', 0x8b9092);
    for (let k = 1; k < 9; k++) pano('frente', a0 + 0.05, a1 - 0.05, 0.13 + k * 0.195, 0.15 + k * 0.195, F - 0.042, 'liso', 0x5d6365);
  };
  vid(0.35, 1.55); esmeril(0.35, 1.55);
  vid(1.55, 2.6); esmeril(1.62, 2.53);
  vid(2.6, 3.5); esmeril(2.6, 3.5);
  vid(3.5, 4.6); vid(4.6, 5.7);
  vid(7.65, 8.5); vid(8.5, 9.75);
  vid(9.75, 11.25); esmeril(9.75, 11.25);
  vid(11.25, 12.75); esmeril(11.25, 12.75);
  // black framed door at left
  caja(1.55, 1.63, 0, 1.95, 0.3, F, 'metal', NEGRO);
  caja(2.52, 2.6, 0, 1.95, 0.3, F, 'metal', NEGRO);
  caja(1.55, 2.6, 1.87, 1.95, 0.3, F, 'metal', NEGRO);
  caja(2.44, 2.48, 0.8, 1.2, 0.29, F, 'metal', 0xb0b3b3);
  // posters and warning strips
  aviso('frente', 2.72, 3.02, 1.35, 1.8, F - 0.055, 'OFERTA', {fondo: 0xe0a02c, tinta: 0xa62c22});
  aviso('frente', 3.6, 4.5, 1.1, 1.24, F - 0.065, 'PRECAUCIÓN', {fondo: 0xa3a8a8, tinta: 0x1c1c1c});
  aviso('frente', 4.7, 5.6, 1.1, 1.24, F - 0.065, 'PRECAUCIÓN', {fondo: 0xa3a8a8, tinta: 0x1c1c1c});
  pano('frente', 7.72, 8.4, 0.9, 1.9, F - 0.03, 'liso', 0x9ba5a5);
  // price board
  caja(8.55, 9.68, 1.25, 2.68, 0.3, F, 'liso', 0x5fa036);
  caja(8.85, 9.35, 2.36, 2.62, 0.28, F, 'liso', 0x8c3b2c);
  rejilla(8.6, 9.63, 1.3, 2.36, 2, 4, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.285, 'liso', 0xc9c4a4);
  }, {margenX: 0.04, margenY: 0.03});
  // recessed entrance
  ventana('frente', 5.78, 7.57, 0.05, 2.9, 2.0, {vidrio: 0x1d2326, marco: NEGRO, nx: 3, ny: 1});
  aviso('frente', 6.35, 7.35, 1.95, 2.4, 1.9, 'Fresh', {fondo: 0x201d29, tinta: 0x7a6ba8});
  caja(5.95, 6.4, 0, 1.4, 1.3, 2.0, 'liso', 0x65452f);
  caja(6.6, 7.6, 0, 0.95, 1.4, 2.0, 'liso', 0x3b3736);
  caja(5.68, 5.76, 0, 2.95, 0.32, 0.5, 'metal', NEGRO);
  caja(7.59, 7.67, 0, 2.95, 0.32, 0.5, 'metal', NEGRO);

  // ---------- fruit stands against the shopfront ----------
  const puesto = (x0, x1, t, cols) => {
    const z0 = -0.7;
    caja(x0, x1, 0, 0.68, z0, F, 'liso', 0xa8744a);
    for (let k = 1; k < 5; k++) pano('frente', x0, x1, 0.08 + k * 0.11, 0.095 + k * 0.11, z0 - 0.01, 'liso', 0x7b5030);
    caja(x0, x1, 0.64, 0.71, z0 - 0.03, F, 'liso', G);
    caja(x0, x1, 0.03, 0.1, z0 - 0.03, F, 'liso', G);
    caja(x0, x0 + 0.06, 0, 0.7, z0 - 0.03, F, 'liso', G);
    caja(x1 - 0.06, x1, 0, 0.7, z0 - 0.03, F, 'liso', G);
    const n = 9, d = (x1 - x0 - 0.1) / n;
    for (let j = 0; j < 4; j++) for (let i = 0; i < n; i++) {
      const a = x0 + 0.05 + i * d, z = z0 + 0.03 + j * 0.25;
      caja(a + 0.01, a + d - 0.01, 0.7, 0.8 + j * 0.09 + 0.02 * ((i * 3 + j) % 3), z, z + 0.23, 'liso', cols[(i * 2 + j * 3) % cols.length]);
    }
    const m = (x0 + x1) / 2;
    aviso('frente', m - 0.18, m + 0.2, 0.28, 0.56, z0 - 0.045, t, {fondo: 0xe9b9bd, tinta: 0x7a3440});
  };
  puesto(3.42, 4.5, 'PLÁTANO', [0x7f8a4a, 0x9a9a55, 0x5f6f3a]);
  puesto(4.56, 5.64, 'PAPAYA', [0xdc9a2e, 0xe5ae3f, 0xc9822a]);
  puesto(7.85, 9.12, 'PIÑA', [0x9b7a34, 0x5d6b38, 0xb08a3a]);
  puesto(9.18, 10.38, 'MANGO', [0xb5642f, 0x8f8f3c, 0xc98a36, 0xa5452c]);
  puesto(10.44, 11.6, 'NARANJA', [0xe08a22, 0xd99a2c, 0xc9a035]);

  // ---------- scalloped lime awning ----------
  const nodos = [0.02, 1.25, 3.8, 6.35, 8.95, 11.5, 13.08];
  const zT = 0.05, zE = -1.42, yT = 3.42;
  const punto = (x, t, s) => {
    const e = 2.72 + 0.88 * t * (1 - t);
    const k = s === 0 ? 0 : (s === 1 ? 0.36 : 1);
    return [x, yT + (e - yT) * k, zT + (zE - zT) * s / 2];
  };
  for (let n = 0; n + 1 < nodos.length; n++) {
    const a = nodos[n], L = nodos[n + 1] - a, q = 8;
    for (let i = 0; i < q; i++) for (let s = 0; s < 2; s++) {
      const t0 = i / q, t1 = (i + 1) / q;
      cuad(punto(a + L * t0, t0, s), punto(a + L * t1, t1, s), punto(a + L * t1, t1, s + 1), punto(a + L * t0, t0, s + 1), 'liso', s ? LIMA : 0xa9c832);
    }
  }
  for (const x of nodos) {
    const c = Math.min(Math.max(x, 0.05), 13.05);
    cuad([c - 0.03, 2.95, 0.06], [c + 0.03, 2.95, 0.06], [c + 0.03, 2.7, zE], [c - 0.03, 2.7, zE], 'metal', 0xd5d8d0);
    cuad([c, 3.38, 0.06], [c, 2.95, 0.06], [c, 2.7, zE], [c, 3.12, -0.68], 'liso', 0x93b02c);
    caja(c - 0.04, c + 0.04, 2.66, 2.76, zE - 0.03, zE + 0.05, 'metal', 0xc9ccc6);
  }
}
