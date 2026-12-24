export const medidas = { ancho: 13.0, fondo: 14.9, alto: 13.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc9c7c0, SUCIO = 0xaaa79f, OSCURO = 0x2b2a2c, COPING = 0x4a4341;
  const CONC = 0xa39b8c, VID = 0x2c3438, MARCO = 0x3b3835;
  // main street-facing block
  const XL = 3.07, XR = 9.85, H = 12.2, ZB = 3.4;
  // lower T-shaped body behind it
  const WL = 0.05, WR = 12.95, WF = 3.15, WB = 14.82, HW = 10.8;

  // ---------- Volumes ----------
  caja(XL, XR, 0, 11.9, 0, ZB, 'liso', BLANCO);
  caja(WL, WR, 0, 10.45, WF, WB, 'liso', BLANCO);

  // main block parapets and dark coping
  caja(XL, XR, 11.9, 12.12, 0, 0.2, 'liso', BLANCO);
  caja(XL, XR, 11.9, 12.12, ZB - 0.2, ZB, 'liso', BLANCO);
  caja(XL, XL + 0.2, 11.9, 12.12, 0.2, ZB - 0.2, 'liso', BLANCO);
  caja(XR - 0.2, XR, 11.9, 12.12, 0.2, ZB - 0.2, 'liso', BLANCO);
  caja(XL - 0.03, XR + 0.03, 12.12, H, -0.07, 0.22, 'concreto', COPING);
  caja(XL - 0.03, XL + 0.22, 12.12, H, 0.22, ZB, 'concreto', 0x77736b);
  caja(XR - 0.22, XR + 0.03, 12.12, H, 0.22, ZB, 'concreto', 0x77736b);
  caja(XL + 0.22, XR - 0.22, 12.12, H, ZB - 0.2, ZB, 'concreto', 0x77736b);
  techo(XL + 0.2, XR - 0.2, 0.2, ZB - 0.2, 11.92, 'concreto', 0x77746e);

  // rear body parapets
  for (const [a, b] of [[WL, XL], [XR, WR]]) {
    caja(a, b, 10.45, HW - 0.09, WF, WF + 0.2, 'liso', BLANCO);
    caja(a, b, HW - 0.09, HW, WF - 0.05, WF + 0.22, 'concreto', 0x51433d);
  }
  caja(WL, WR, 10.45, HW, WB - 0.2, WB, 'liso', SUCIO);
  caja(WL, WL + 0.2, 10.45, HW, WF + 0.2, WB - 0.2, 'liso', SUCIO);
  caja(WR - 0.2, WR, 10.45, HW, WF + 0.2, WB - 0.2, 'liso', OSCURO);
  techo(WL + 0.2, WR - 0.2, ZB, WB - 0.2, 10.47, 'concreto', 0x7d7a74);

  // party walls: right one is painted black, left one plain weathered render
  pano('der', WF + 0.02, WB, 0, 10.45, WR + 0.02, 'liso', OSCURO);
  pano('izq', WF + 0.02, WB, 0, 10.45, WL - 0.02, 'concreto', SUCIO);

  // stair head on the hidden rear roof
  caja(5.2, 7.8, 10.45, 12.0, 10.2, 13.2, 'liso', SUCIO);
  caja(5.1, 7.9, 12.0, 12.12, 10.1, 13.3, 'concreto', COPING);
  pano('frente', 6.0, 6.9, 10.47, 11.9, 10.18, 'metal', 0x4c4f50);

  // ---------- Side faces of the main block ----------
  for (const [cara, p] of [['der', XR], ['izq', XL]]) {
    ventana(cara, 1.2, 1.57, 9.15, 10.45, p, {vidrio: 0x525a5b, marco: MARCO, grosor: 0.05, saliente: 0.04, ny: 7});
    ventana(cara, 1.75, 2.95, 9.15, 10.55, p, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.04, nx: 3});
    ventana(cara, 1.2, 1.57, 6.45, 7.85, p, {vidrio: 0x3b4243, marco: MARCO, grosor: 0.05, saliente: 0.04, ny: 3});
    ventana(cara, 1.75, 2.95, 6.45, 7.9, p, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.04, nx: 3});
    const q = cara === 'der' ? p + 0.02 : p - 0.02;
    // meter boxes and weather stains
    pano(cara, 1.75, 1.95, 8.35, 8.75, q, 'metal', 0x85867f);
    pano(cara, 0.02, WF, 11.75, 11.9, q, 'liso', 0x9b978d);
    pano(cara, 1.7, 3.0, 9.0, 9.08, q, 'concreto', 0x89857c);
    pano(cara, 1.7, 3.0, 6.3, 6.38, q, 'concreto', 0x89857c);
  }
  // turquoise vertical stripe, right side only
  caja(XR, XR + 0.05, 0, 11.75, 0.5, 0.86, 'liso', 0x8fc4c2);
  for (let i = 1; i < 9; i++) pano('der', 0.5, 0.86, i * 1.3, i * 1.3 + 0.03, XR + 0.06, 'liso', 0x6fa3a2);

  // ---------- Recessed wings, facing the street ----------
  for (const [a, b] of [[0.72, 2.28], [10.6, 12.2]]) {
    ventana('frente', a, b, 8.9, 10.4, WF, {vidrio: 0x59646a, marco: MARCO, nx: 2});
    ventana('frente', a, b, 6.3, 7.9, WF, {vidrio: VID, marco: MARCO, nx: 3});
    caja(a - 0.08, b + 0.08, 8.8, 8.9, WF - 0.08, WF, 'concreto', 0x8d897f);
    caja(a - 0.08, b + 0.08, 6.2, 6.3, WF - 0.08, WF, 'concreto', 0x8d897f);
    ventana('frente', a, b, 1.4, 3.2, WF, {vidrio: VID, marco: MARCO, nx: 2});
  }
  // downpipes in the inner corner and at the right end
  caja(XR + 0.02, XR + 0.11, 0, 10.7, WF - 0.09, WF, 'metal', 0x9a968d);
  caja(12.78, 12.88, 0, 10.7, WF - 0.05, WF, 'metal', 0x59443c);

  // ---------- Rear facade ----------
  rejilla(0.6, 12.4, 1.0, 10.0, 4, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, WB, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2});
  }, {margenX: 0.65, margenY: 0.75});

  // ---------- Mural: u from left to right, v from top to bottom ----------
  const MB = 4.6, MT = 12.12;
  const X = u => XL + u * (XR - XL);
  const Y = v => MT - v * (MT - MB);
  const Q = (a, b, c, d, col, k) => {
    const z = -0.012 * k;
    cuad([X(a[0]), Y(a[1]), z], [X(b[0]), Y(b[1]), z], [X(c[0]), Y(c[1]), z], [X(d[0]), Y(d[1]), z], 'liso', col);
  };
  const trazo = (u0, v0, u1, v1, w, col, k) => {
    const L = XR - XL, A = MT - MB;
    const dx = (u1 - u0) * L, dy = (v1 - v0) * A, n = Math.sqrt(dx * dx + dy * dy) || 1;
    const ox = -dy / n * w / 2 / L, oy = dx / n * w / 2 / A;
    Q([u0 + ox, v0 + oy], [u1 + ox, v1 + oy], [u1 - ox, v1 - oy], [u0 - ox, v0 - oy], col, k);
  };
  const linea = (pts, w, col, k) => {
    for (let i = 0; i < pts.length - 1; i++) trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, col, k);
  };
  // violet and teal ground
  pano('frente', XL, XR, MB, MT, -0.012, 'liso', 0x4d4a78);
  Q([0, 0], [0.24, 0], [0.42, 0.24], [0, 0.2], 0x45476a, 2);
  Q([0, 0.2], [0.42, 0.24], [0.42, 0.34], [0, 0.42], 0x55517f, 2);
  Q([0.12, 0.27], [0.4, 0.23], [0.42, 0.4], [0.2, 0.38], 0x3f7280, 3);
  Q([0, 0.62], [0.46, 0.58], [0.6, 0.78], [0, 0.82], 0x397080, 2);
  Q([0, 0.82], [0.6, 0.78], [0.85, 1], [0, 1], 0x514a86, 2);
  // dark face, built in horizontal slices following the profile
  const perfil = [[0.23, 0], [0.33, 0.12], [0.42, 0.22], [0.41, 0.4], [0.4, 0.54], [0.42, 0.61], [0.56, 0.65], [0.55, 0.77], [0.68, 0.84], [0.8, 0.92]];
  for (let i = 0; i < perfil.length - 1; i++) {
    const a = perfil[i], b = perfil[i + 1];
    Q(a, [1, a[1]], [1, b[1]], b, 0x28252a, 3);
  }
  // glowing contour of the profile
  linea(perfil.slice(0, 3), 0.62, 0x7d5140, 4);
  linea(perfil.slice(0, 3), 0.34, 0xc79a7c, 5);
  linea(perfil.slice(2, 6), 0.16, 0x8d5a40, 4);
  // brow, cheek and nose highlights
  const brillo = (u0, v0, u1, v1, w) => {
    trazo(u0, v0, u1, v1, w + 0.24, 0x744634, 4);
    trazo(u0, v0, u1, v1, w + 0.1, 0xb87c5a, 5);
    trazo(u0, v0, u1, v1, w, 0xe2cdbb, 6);
  };
  brillo(0.4, 0.13, 0.58, 0.19, 0.16);
  brillo(0.55, 0.36, 0.75, 0.23, 0.3);
  brillo(0.72, 0.36, 0.72, 0.73, 0.46);
  brillo(0.46, 0.41, 0.56, 0.57, 0.36);
  brillo(0.43, 0.61, 0.55, 0.62, 0.12);
  // eye
  Q([0.41, 0.25], [0.5, 0.2], [0.62, 0.23], [0.52, 0.3], 0xb98668, 6);
  Q([0.43, 0.25], [0.5, 0.215], [0.6, 0.235], [0.52, 0.285], 0xe4ddd5, 7);
  Q([0.49, 0.22], [0.55, 0.222], [0.55, 0.275], [0.49, 0.275], 0x5d5149, 8);
  Q([0.507, 0.232], [0.533, 0.232], [0.533, 0.26], [0.507, 0.26], 0x111114, 9);
  linea([[0.4, 0.25], [0.5, 0.208], [0.62, 0.232]], 0.09, 0x121015, 9);
  for (let i = 0; i < 5; i++) trazo(0.41 + i * 0.03, 0.245 - i * 0.009, 0.37 + i * 0.03, 0.215 - i * 0.009, 0.04, 0x121015, 9);
  // nostril, lips and chin
  Q([0.5, 0.58], [0.58, 0.56], [0.6, 0.62], [0.52, 0.63], 0x0d0c0f, 7);
  Q([0.54, 0.78], [0.66, 0.77], [0.86, 0.81], [0.7, 0.86], 0xb87850, 5);
  Q([0.57, 0.79], [0.66, 0.78], [0.78, 0.81], [0.69, 0.84], 0xe0c3a0, 6);
  Q([0.74, 0.84], [0.87, 0.81], [0.82, 0.96], [0.77, 0.94], 0xc99a72, 5);
  // pale clouds, bottom right
  Q([0.82, 0.88], [0.89, 0.81], [1, 0.84], [1, 1], 0xb9b7c2, 4);
  Q([0.74, 0.96], [0.82, 0.88], [1, 0.93], [1, 1], 0xaaa7bd, 5);
  Q([0.74, 0.96], [0.8, 0.94], [1, 1], [0.74, 1], 0xaaa7bd, 4);
  // upper white tag
  Q([0.02, 0.54], [0.44, 0.5], [0.46, 0.64], [0.02, 0.67], 0x222027, 6);
  const letras = (u0, v0, du, dv, n, w, col, k) => {
    for (let i = 0; i < n; i++) {
      const a = u0 + i * du, b = a + du * 0.72, s = i % 2 ? 0.015 : -0.01;
      linea([[a, v0 + s], [a + du * 0.1, v0 + dv + s]], w, col, k);
      if (i % 3 === 0) {
        linea([[b, v0 + s], [a, v0 + dv * 0.5 + s], [b, v0 + dv + s]], w, col, k);
      } else if (i % 3 === 1) {
        linea([[a, v0 + dv + s], [b, v0 + dv + s], [b, v0 + s]], w, col, k);
      } else {
        linea([[a, v0 + s], [b, v0 + dv * 0.4 + s], [b, v0 + dv + s]], w, col, k);
      }
    }
  };
  letras(0.05, 0.54, 0.08, 0.09, 5, 0.17, 0xe3e1e4, 7);
  // lower silver piece
  Q([0.1, 0.8], [0.6, 0.77], [0.68, 0.93], [0.16, 0.95], 0x38364e, 6);
  letras(0.14, 0.8, 0.1, 0.11, 5, 0.2, 0xaaa9b8, 7);
  // small turquoise tag and white signature
  linea([[0.24, 0.36], [0.27, 0.3], [0.3, 0.36], [0.33, 0.3], [0.35, 0.35], [0.4, 0.32]], 0.1, 0x55aa9b, 6);
  linea([[0.84, 0.07], [0.87, 0.05], [0.89, 0.08], [0.92, 0.05], [0.95, 0.07]], 0.04, 0xbab7b8, 6);

  // ---------- Painted street wall and concrete frame ----------
  const F = -0.25;
  caja(XL, XR, 0, 4.1, F, 0, 'concreto', CONC);
  caja(XL, XR, 4.1, 4.5, -0.4, 0, 'concreto', 0xa89f8c);
  caja(XL, XR, 4.5, 4.6, -0.48, 0, 'concreto', 0x6e675c);
  for (const [a, b] of [[5.62, 5.93], [6.03, 6.34], [9.54, XR]]) {
    caja(a, b, 0, 4.75, -0.52, F, 'concreto', 0x9c9484);
    caja(a - 0.02, b, 4.75, 4.85, -0.56, F, 'concreto', 0x625c53);
  }
  const vano = (a, b, l0, l1, pintura, zocalo) => {
    pano('frente', a, b, 0, 4.1, F - 0.015, 'liso', pintura);
    pano('frente', a, b, 0, 1.0, F - 0.025, 'liso', zocalo);
    // lattice screen over a dark opening
    pano('frente', l0, l1, 1.0, 3.5, F - 0.035, 'vidrio', 0x17191c);
    const nx = Math.round((l1 - l0) / 0.2), ny = 12;
    const dx = (l1 - l0) / nx, dy = 2.5 / ny, z = F - 0.05;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const cx = l0 + (i + 0.5) * dx, cy = 1.0 + (j + 0.5) * dy;
      const c = j < 6 ? 0xb5b4b0 : 0x77736c;
      const s = (i + j) % 2 ? 1 : -1;
      cuad([cx - dx / 2, cy - s * dy / 2 - 0.025, z], [cx + dx / 2, cy + s * dy / 2 - 0.025, z],
           [cx + dx / 2, cy + s * dy / 2 + 0.025, z], [cx - dx / 2, cy - s * dy / 2 + 0.025, z], 'liso', c);
    }
  };
  vano(XL, 5.62, 3.3, 5.15, 0xd0b43c, 0xb58d78);
  vano(6.34, 9.54, 6.8, 9.08, 0x2454a8, 0x466a9f);
  // graffiti on the street wall
  const pinta = (pts, w, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      const n = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0));
      const ox = -(y1 - y0) / n * w / 2, oy = (x1 - x0) / n * w / 2, z = F - 0.065;
      cuad([x0 + ox, y0 + oy, z], [x1 + ox, y1 + oy, z], [x1 - ox, y1 - oy, z], [x0 - ox, y0 - oy, z], 'liso', col);
    }
  };
  pinta([[3.2, 1.3], [3.5, 2.1], [3.9, 1.4], [4.3, 2.2], [4.7, 1.4], [5.1, 2.1], [5.5, 1.5]], 0.16, 0x25242a);
  for (let i = 0; i < 5; i++) {
    const a = 3.25 + i * 0.45;
    pinta([[a, 0.2], [a, 0.85], [a + 0.28, 0.8], [a + 0.28, 0.5], [a + 0.05, 0.45]], 0.08, 0xd2a69a);
  }
  pinta([[6.45, 2.4], [6.65, 1.3], [7.2, 1.9], [7.6, 1.2], [8.1, 1.9], [8.6, 1.2], [9.1, 2.2], [9.4, 1.3]], 0.13, 0xd2d6dc);
  pinta([[6.45, 0.25], [7.2, 0.75], [8.0, 0.85], [8.8, 0.7], [9.45, 0.3]], 0.12, 0xc9d3df);
  pinta([[6.5, 0.15], [7.6, 0.4], [8.5, 0.4], [9.4, 0.15]], 0.09, 0x1d2b4c);

  // ---------- Roof equipment ----------
  const tanque = (cx, cz, r, y0, y1, col) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const ax = cx + Math.cos(a) * r, az = cz + Math.sin(a) * r;
      const bx = cx + Math.cos(b) * r, bz = cz + Math.sin(b) * r;
      cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], 'liso', col);
      cuad([ax, y1, az], [bx, y1, bz], [cx, y1 + 0.1, cz], [cx, y1 + 0.1, cz], 'liso', col);
    }
  };
  caja(8.0, 9.5, 11.9, 12.2, 1.5, 2.9, 'concreto', 0x77736b);
  tanque(8.75, 2.2, 0.55, 12.2, 12.95, 0x272729);
  caja(3.4, 5.9, 11.9, 12.15, 1.6, 2.9, 'concreto', 0x77736b);
  tanque(4.05, 2.25, 0.5, 12.15, 12.85, 0x2d5186);
  tanque(5.25, 2.25, 0.5, 12.15, 12.9, 0x29292b);
  baranda('der', 2.0, 3.35, H, XR - 0.08, {alto: 0.7, color: 0x6a6762, cada: 0.45});
  baranda('fondo', 8.3, XR - 0.08, H, ZB - 0.08, {alto: 0.7, color: 0x6a6762, cada: 0.45});
}
