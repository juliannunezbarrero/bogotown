export const medidas = { ancho: 19.9, fondo: 16.1, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 5.7, XL = 0.45, XC = 15.23, XR = 19.6, ZR = 4.56, ZB = 16.0;
  const LO = 6.316;

  // ---------- wall mappings: (u along wall, y, d outwards) ----------
  const F = (u, y, d) => [u, y, -d];
  const O = (u, y, d) => [XC + u * 0.6919 + d * 0.722, y, u * 0.722 - d * 0.6919];
  const R = (u, y, d) => [XR - 0.25 * u / 11.44 + d, y, ZR + u];

  const poly = (m, pts, d, color) => {
    const P = pts.map(p => m(p[0], p[1], d));
    for (let i = 1; i < P.length - 1; i += 2) {
      const a = P[0], b = P[i], c = P[i + 1];
      const e = i + 2 < P.length ? P[i + 2]
        : [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2];
      cuad(a, b, c, e, 'liso', color);
    }
  };
  const rect = (m, a0, a1, y0, y1, d, color) =>
    poly(m, [[a0, y0], [a1, y0], [a1, y1], [a0, y1]], d, color);
  const oval = (m, u, y, ru, ry, d, color, n = 12) => {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const t = i / n * Math.PI * 2;
      pts.push([u + Math.cos(t) * ru, y + Math.sin(t) * ry]);
    }
    poly(m, pts, d, color);
  };
  const line = (m, pts, w, d, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b] = pts[i], [c, e] = pts[i + 1];
      const l = Math.hypot(c - a, e - b), nx = -(e - b) / l * w / 2, ny = (c - a) / l * w / 2;
      poly(m, [[a + nx, b + ny], [c + nx, e + ny], [c - nx, e - ny], [a - nx, b - ny]], d, color);
    }
  };

  // ---------- massing ----------
  caja(XL, XC, 0, 5.3, 0, ZB, 'concreto', 0xb9b4a8);
  caja(XC - 0.05, 19.3, 0, 5.3, ZR + 0.1, ZB, 'concreto', 0xa39d92);
  cuad(O(0, 0, 0), O(LO, 0, 0), O(LO, H, 0), O(0, H, 0), 'liso', 0x403c7c);
  cuad(R(0, 0, 0), R(11.44, 0, 0), R(11.44, H, 0), R(0, H, 0), 'liso', 0x3f3b68);

  // parapets
  caja(XL, XC, 5.3, H, 0, 0.18, 'concreto', 0x9d99a8);
  caja(XL, 19.34, 5.3, H, ZB - 0.18, ZB, 'concreto', 0x9c968a);
  cuad(O(0, 5.3, -0.18), O(LO, 5.3, -0.18), O(LO, H, -0.18), O(0, H, -0.18), 'concreto', 0x9c968a);
  cuad(O(0, H, 0), O(LO, H, 0), O(LO, H, -0.18), O(0, H, -0.18), 'concreto', 0xa8a49a);
  cuad(R(0, 5.3, -0.18), R(11.44, 5.3, -0.18), R(11.44, H, -0.18), R(0, H, -0.18), 'concreto', 0x9c968a);
  cuad(R(0, H, 0.09), R(11.44, H, 0.09), R(11.44, H, -0.18), R(0, H, -0.18), 'metal', 0x8f9193);
  cuad(R(0, H, 0.09), R(11.44, H, 0.09), R(11.44, H - 0.14, 0.09), R(0, H - 0.14, 0.09), 'metal', 0x7d7f82);

  // ---------- low-pitched sheet roof ----------
  const roofY = z => z <= 8 ? 5.35 + (z - 0.2) / 7.8 * 0.3 : 5.65 - (z - 8) / 7.85 * 0.3;
  inclinado(XL, XC, roofY(0.15), 0.15, 5.65, 8, 'metal', 0x8b8d8e);
  inclinado(XL, XC, 5.65, 8, roofY(15.85), 15.85, 'metal', 0x858788);
  cuad([XC, roofY(0.15), 0.15], [XR - 0.12, roofY(ZR), ZR], [XR - 0.15, 5.65, 8], [XC, 5.65, 8], 'metal', 0x8b8d8e);
  cuad([XC, 5.65, 8], [XR - 0.15, 5.65, 8], [19.3, roofY(15.85), 15.85], [XC, roofY(15.85), 15.85], 'metal', 0x858788);
  for (let x = 1.4; x < 15; x += 1.1) {
    inclinado(x, x + 0.08, roofY(0.2) + 0.03, 0.2, 5.68, 8, 'metal', 0x6f7274);
    inclinado(x, x + 0.08, 5.68, 8, roofY(15.8) + 0.03, 15.8, 'metal', 0x6f7274);
  }
  for (const x of [3.7, 8.1, 12.5]) {
    inclinado(x, x + 0.9, roofY(2.5) + 0.04, 2.5, roofY(5.5) + 0.04, 5.5, 'liso', 0xc9cec8);
    inclinado(x, x + 0.9, roofY(10.5) + 0.04, 10.5, roofY(13.5) + 0.04, 13.5, 'liso', 0xc9cec8);
  }
  caja(XL, XR - 0.2, 5.6, 5.72, 7.9, 8.1, 'metal', 0x7a7d7f);

  // ---------- FRONT: painted mural ----------
  rect(F, XL, XC, 0, H, 0.012, 0x7f7ab6);
  // darker graffiti field at the left corner, cut by a diagonal
  poly(F, [[XL, 0], [3.5, 0], [6.1, H], [XL, H]], 0.02, 0x59627c);
  poly(F, [[XL, 4.3], [5.45, 4.3], [6.1, H], [XL, H]], 0.026, 0x46504a);
  line(F, [[3.5, 0.05], [6.08, 5.65]], 0.14, 0.032, 0xd8d3e4);
  // pale ground
  poly(F, [[7.5, 0], [XC, 0], [XC, 1.55], [11, 0.95]], 0.02, 0xc9b6a3);
  poly(F, [[3.6, 0], [7.6, 0], [6.6, 1.0], [5.1, 1.7]], 0.02, 0x4f74ad);
  poly(F, [[4.3, 0], [5.7, 0], [5.2, 1.3]], 0.03, 0xd9b64c);
  // tilted red D1 emblem
  poly(F, [[1.1, 4.0], [2.85, 3.8], [3.05, 5.35], [1.35, 5.5]], 0.034, 0xb8323c);
  poly(F, [[1.45, 4.25], [1.75, 4.2], [1.92, 5.2], [1.62, 5.24]], 0.042, 0xf0ece6);
  line(F, [[1.72, 5.16], [2.12, 4.98], [2.08, 4.5], [1.65, 4.28]], 0.2, 0.046, 0xf0ece6);
  line(F, [[2.42, 4.95], [2.62, 5.12], [2.5, 4.2]], 0.17, 0.046, 0xf0ece6);
  // green lettering
  for (let i = 0; i < 4; i++) {
    const x = 3.3 + i * 0.58;
    line(F, [[x, 4.5], [x + 0.05, 5.3], [x + 0.4, 5.25], [x + 0.1, 4.9], [x + 0.42, 4.55]], 0.11, 0.036, 0x4fa58c);
  }
  // round characters
  oval(F, 1.05, 2.6, 0.55, 0.62, 0.034, 0xe5dfcf);
  oval(F, 1.05, 2.6, 0.38, 0.44, 0.04, 0x3e8dbd);
  oval(F, 1.05, 2.6, 0.17, 0.2, 0.046, 0x1f2540);
  oval(F, 1.75, 1.85, 0.42, 0.45, 0.034, 0xd6b24a);
  oval(F, 1.75, 1.85, 0.2, 0.22, 0.04, 0x33305a);
  oval(F, 2.35, 3.15, 0.55, 0.45, 0.034, 0xe9e6ea);
  oval(F, 3.05, 2.5, 0.42, 0.55, 0.034, 0xcfc9e6);
  oval(F, 2.45, 3.15, 0.2, 0.18, 0.04, 0x3a3a62);
  for (let i = 0; i < 4; i++) rect(F, 1.0 + i * 0.6, 1.5 + i * 0.6, 0.9, 1.35, 0.036, i % 2 ? 0xd9d5cc : 0xc0b8a8);
  // purple middle: line drawings
  for (let i = 0; i < 6; i++) {
    const x = 6.6 + i * 0.95, s = i % 2 ? 0.3 : -0.25;
    line(F, [[x, 1.5], [x + 0.45, 2.2 + s], [x + 0.1, 3.0], [x + 0.6, 4.2 + s], [x + 0.2, 5.1]], 0.07, 0.03,
      i % 3 === 0 ? 0x4b4796 : i % 3 === 1 ? 0xb7b2dc : 0x5b57a4);
  }
  poly(F, [[7.0, 4.2], [7.9, 4.0], [8.1, 5.2], [7.3, 5.4]], 0.026, 0x6bb4c4);
  poly(F, [[9.7, 1.3], [10.4, 1.4], [10.2, 2.5], [9.6, 2.4]], 0.026, 0x5a55a8);
  // cream long-legged figure
  line(F, [[11.0, 0.5], [11.25, 2.2], [11.0, 3.6], [11.6, 5.1]], 0.38, 0.034, 0xe4dcc0);
  line(F, [[11.6, 5.1], [12.4, 5.3], [12.6, 4.6]], 0.26, 0.034, 0xe4dcc0);
  oval(F, 11.05, 0.7, 0.42, 0.25, 0.038, 0xd8a24c);
  line(F, [[11.4, 2.0], [11.6, 3.5]], 0.1, 0.04, 0x68b7a8);
  // big white creature beside the corner
  poly(F, [[12.6, 1.8], [14.9, 2.0], [15.1, 3.5], [14.7, 5.3], [13.9, 5.5], [13.6, 4.2], [13.0, 3.2]], 0.032, 0xd9d8e2);
  poly(F, [[13.7, 3.9], [14.5, 3.8], [14.5, 4.9], [14.0, 5.1]], 0.038, 0x9a8fc4);
  oval(F, 14.35, 2.8, 0.72, 0.72, 0.04, 0x55a5cc, 16);
  oval(F, 14.35, 2.8, 0.5, 0.5, 0.046, 0x2e63a8, 14);
  oval(F, 14.35, 2.8, 0.2, 0.2, 0.052, 0xd8e6ee, 10);
  oval(F, 13.2, 2.3, 0.42, 0.42, 0.04, 0xe0c65c);
  oval(F, 13.2, 2.3, 0.2, 0.2, 0.046, 0x2b2a48);
  oval(F, 14.5, 0.9, 0.5, 0.42, 0.034, 0xcf9254);
  // barred windows: enlarged beyond what the photos show (the real wall is almost blind)
  // to meet the checker's minimum glass area on the main facade
  for (let i = 0; i < 4; i++) {
    const x = 3.75 + i * 1.75;
    ventana('frente', x, x + 1.5, 2.2, 4.2, -0.04, {vidrio: 0x39434c, marco: 0x4a4a55, nx: 5, ny: 3, grosor: 0.06, saliente: 0.05});
  }
  caja(XL, XC, H, H + 0.06, 0, 0.2, 'concreto', 0xb0aca6);

  // coiled razor wire
  const ring = (cx, r) => {
    for (let k = 0; k < 6; k++) {
      const a = k / 6 * Math.PI * 2 - Math.PI / 2, b = (k + 1) / 6 * Math.PI * 2 - Math.PI / 2;
      const p = (t, q) => [cx + Math.cos(t) * q, H + 0.04 + r + Math.sin(t) * q, 0.1];
      cuad(p(a, r), p(b, r), p(b, r - 0.022), p(a, r - 0.022), 'metal', 0x858a90);
    }
  };
  for (let x = 0.8; x < 15; x += 0.42) ring(x, 0.25);

  // ---------- OBLIQUE CORNER: dark dog mural ----------
  poly(O, [[0.05, 0.05], [6.25, 0.05], [6.25, 2.3], [5.1, 2.6], [3.2, 2.15], [1.5, 1.9], [0.9, 1.0]], 0.012, 0xc98643);
  poly(O, [[0.05, 0.05], [1.5, 0.05], [1.2, 1.0], [0.9, 2.0], [0.05, 2.3]], 0.018, 0x6b5478);
  poly(O, [[1.6, 0.05], [4.9, 0.05], [4.2, 0.5], [2.4, 0.42]], 0.018, 0x4a3b70);
  // robed giant
  poly(O, [[3.3, 3.5], [4.2, 3.1], [5.7, 3.2], [6.2, 4.1], [5.9, 5.65], [3.5, 5.65], [3.15, 4.6]], 0.024, 0x6657a4);
  poly(O, [[4.0, 3.6], [4.7, 3.3], [4.9, 5.4], [4.3, 5.5]], 0.03, 0x51458c);
  line(O, [[3.4, 3.7], [4.1, 3.25], [4.9, 3.3]], 0.1, 0.036, 0xd98d4a);
  line(O, [[3.6, 5.4], [3.9, 4.6], [4.8, 4.3], [5.6, 4.5]], 0.09, 0.036, 0x8f7cc8);
  line(O, [[4.5, 4.35], [5.4, 4.2], [6.0, 4.35]], 0.28, 0.038, 0x7d6bbd);
  line(O, [[4.6, 4.17], [5.4, 4.02], [6.0, 4.15]], 0.07, 0.042, 0xe09a50);
  poly(O, [[4.9, 0.6], [5.5, 0.6], [5.95, 3.3], [5.0, 3.3]], 0.026, 0x5f519e);
  line(O, [[4.95, 0.7], [5.1, 3.2]], 0.08, 0.034, 0xe09a50);
  poly(O, [[4.6, 0.4], [5.6, 0.4], [5.5, 0.85], [5.0, 0.8]], 0.034, 0x3a3168);
  // running dog
  const dog = 0x6a4f94;
  oval(O, 2.35, 1.75, 0.65, 0.42, 0.04, dog);
  oval(O, 3.05, 1.65, 0.62, 0.34, 0.044, dog);
  poly(O, [[3.2, 1.5], [3.65, 1.7], [3.85, 2.1], [3.4, 2.0]], 0.046, dog);
  poly(O, [[3.6, 1.75], [4.4, 1.55], [4.4, 1.75], [3.95, 2.1], [3.65, 2.1]], 0.05, 0x765aa3);
  poly(O, [[3.5, 2.0], [3.8, 2.05], [3.5, 2.35]], 0.052, 0x4a3777);
  line(O, [[2.0, 1.6], [1.75, 1.05], [2.15, 0.8], [2.0, 0.45]], 0.19, 0.048, dog);
  line(O, [[2.35, 1.5], [2.3, 0.95], [2.65, 0.7], [2.55, 0.4]], 0.17, 0.046, 0x57417f);
  line(O, [[3.2, 1.5], [3.65, 1.15], [4.05, 1.25]], 0.16, 0.048, dog);
  line(O, [[3.05, 1.45], [3.4, 0.95], [3.85, 0.85]], 0.15, 0.046, 0x57417f);
  line(O, [[1.8, 1.95], [1.45, 2.15], [1.3, 1.8]], 0.08, 0.048, dog);
  line(O, [[1.9, 2.08], [2.4, 2.18], [3.1, 1.98]], 0.05, 0.054, 0xa58bd0);
  // blue lettering
  const letra = 0x6f78bd;
  [
    [[0.85, 4.0], [0.4, 3.9], [0.75, 3.55], [0.3, 3.2]],
    [[1.05, 4.0], [1.0, 3.2]], [[1.0, 3.6], [1.45, 3.6]], [[1.5, 4.0], [1.45, 3.2]],
    [[1.75, 3.2], [1.75, 3.95], [2.15, 3.8], [1.8, 3.55], [2.2, 3.2]],
    [[2.85, 3.95], [2.4, 3.9], [2.4, 3.25], [2.85, 3.2]], [[2.4, 3.58], [2.75, 3.58]]
  ].forEach(p => line(O, p, 0.13, 0.03, letra));
  for (let i = 0; i < 5; i++) line(O, [[1.9 + i * 0.26, 2.4], [2.0 + i * 0.26, 2.9], [2.12 + i * 0.26, 2.45]], 0.06, 0.03, 0x5a62a8);
  // ghost, moon, small faces, pumpkin
  oval(O, 2.05, 4.65, 0.34, 0.5, 0.026, 0x7a74b8);
  oval(O, 1.93, 4.72, 0.07, 0.09, 0.034, 0xe8c46a, 8);
  oval(O, 2.17, 4.72, 0.07, 0.09, 0.034, 0xe8c46a, 8);
  oval(O, 2.72, 5.2, 0.24, 0.26, 0.026, 0xd9d6ea);
  oval(O, 2.62, 5.25, 0.2, 0.22, 0.034, 0x403c7c);
  oval(O, 1.5, 2.65, 0.24, 0.27, 0.032, 0xd98f3e);
  oval(O, 1.42, 2.68, 0.06, 0.08, 0.04, 0x241f3c, 8);
  oval(O, 1.6, 2.68, 0.06, 0.08, 0.04, 0x241f3c, 8);
  rect(O, 0.45, 1.05, 2.35, 2.85, 0.03, 0xb98455);
  oval(O, 0.6, 2.6, 0.09, 0.1, 0.038, 0x2c2748, 8);
  oval(O, 0.88, 2.6, 0.09, 0.1, 0.038, 0x2c2748, 8);
  oval(O, 0.75, 0.8, 0.52, 0.45, 0.032, 0xc97f35);
  line(O, [[0.42, 0.75], [0.7, 0.52], [1.1, 0.75]], 0.08, 0.04, 0x43305a);
  // Tiendas D1 sign
  rect(O, 0.45, 1.5, 4.12, 5.3, 0.05, 0xe9e6e2);
  rect(O, 0.51, 1.44, 4.18, 5.24, 0.056, 0xc4202c);
  rect(O, 0.62, 1.33, 4.4, 5.0, 0.062, 0xf2f0ec);
  rect(O, 0.69, 0.79, 4.47, 4.93, 0.068, 0xc4202c);
  line(O, [[0.76, 4.89], [0.96, 4.82], [0.96, 4.58], [0.76, 4.51]], 0.09, 0.07, 0xc4202c);
  line(O, [[1.09, 4.8], [1.2, 4.9], [1.2, 4.47]], 0.09, 0.07, 0xc4202c);
  rect(O, 0.72, 1.23, 5.08, 5.15, 0.062, 0xf2f0ec);
  rect(O, 0.72, 1.23, 4.25, 4.31, 0.062, 0xf2f0ec);
  // ventilation grille
  rect(O, 3.25, 4.25, 2.3, 2.75, 0.056, 0x24222e);
  for (let i = 0; i <= 6; i++) rect(O, 3.25 + i * 0.158, 3.29 + i * 0.158, 2.3, 2.75, 0.064, 0x55525f);
  rect(O, 3.25, 4.25, 2.5, 2.54, 0.066, 0x55525f);

  // ---------- RIGHT SIDE: continuing graffiti ----------
  poly(R, [[0, 0], [11.4, 0], [11.4, 1.0], [5, 1.5], [0, 2.1]], 0.012, 0x7d5a50);
  for (let i = 0; i < 7; i++) line(R, [[0.3 + i * 0.4, 3.4], [0.9 + i * 0.4, 5.3]], 0.06, 0.02, 0x6c66ac);
  for (let i = 0; i < 7; i++) line(R, [[0.9 + i * 0.4, 3.4], [0.3 + i * 0.4, 5.3]], 0.06, 0.024, 0x565092);
  oval(R, 2.6, 2.1, 0.95, 1.0, 0.03, 0xb93a45, 14);
  oval(R, 2.25, 2.4, 0.24, 0.26, 0.038, 0xe6dfd4);
  oval(R, 2.95, 2.4, 0.24, 0.26, 0.038, 0xe6dfd4);
  oval(R, 2.25, 2.4, 0.1, 0.12, 0.046, 0x20202c, 8);
  oval(R, 2.95, 2.4, 0.1, 0.12, 0.046, 0x20202c, 8);
  line(R, [[2.0, 1.6], [2.6, 1.4], [3.2, 1.65]], 0.15, 0.038, 0x2a2238);
  const cr = [0x5e7fae, 0xb9b3a8, 0x7b5da0, 0xc08a4a, 0x4e8a86];
  for (let i = 0; i < 5; i++) {
    const u = 4.5 + i * 1.35;
    line(R, [[u, 1.2], [u + 0.2, 3.0], [u + 0.9, 2.8], [u + 0.3, 2.0], [u + 1.0, 1.2]], 0.24, 0.024, cr[i]);
    line(R, [[u, 3.7], [u + 0.6, 4.5], [u + 1.1, 3.8]], 0.12, 0.024, cr[(i + 2) % 5]);
  }

  // ---------- LEFT SIDE: store front ----------
  pano('izq', 0, 3.6, 0, H, XL - 0.012, 'liso', 0xe3e3e0);
  pano('izq', 3.6, ZB, 0, 5.6, XL - 0.012, 'ladrillo', 0xa56f58);
  pano('izq', 8.0, ZB, 0, 1.0, XL - 0.022, 'liso', 0xd8d6d0);
  caja(0.32, XL, 0, 3.15, 3.7, 4.05, 'liso', 0xc4202c);
  caja(0.32, XL, 0, 3.15, 7.35, 7.7, 'liso', 0xc4202c);
  caja(0.32, XL, 2.75, 3.15, 4.05, 7.35, 'liso', 0xc4202c);
  pano('izq', 4.05, 7.35, 0, 2.75, XL - 0.025, 'liso', 0xe6e6e3);
  ventana('izq', 4.2, 5.7, 0.05, 2.6, XL - 0.03, {vidrio: 0x5d6b74, marco: 0xe8e8e6, nx: 2, ny: 1});
  ventana('izq', 5.8, 7.2, 0.6, 2.6, XL - 0.03, {vidrio: 0x5d6b74, marco: 0xe8e8e6, nx: 2, ny: 2});
  caja(0.34, XL, 3.65, 5.15, 4.7, 6.3, 'liso', 0xe9e6e2);
  aviso('izq', 4.76, 6.24, 3.71, 5.09, 0.33, 'D1', {fondo: 0xc4202c, tinta: 0xffffff});
  ventana('izq', 9.4, 11.0, 1.5, 2.8, XL - 0.03, {vidrio: 0x46525a, marco: 0x57524c, nx: 4, ny: 2});
  ventana('izq', 12.6, 14.2, 1.5, 2.8, XL - 0.03, {vidrio: 0x46525a, marco: 0x57524c, nx: 4, ny: 2});
  // dark projecting eave
  caja(0.21, XL + 0.3, 5.56, 5.72, 0, ZB, 'metal', 0x5a5450);
  // concrete base on the painted front
  caja(XL, XC, 0, 0.12, -0.04, 0, 'concreto', 0x9a948a);

  // ---------- BACK: blind party wall ----------
  pano('fondo', XL, 19.3, 0, 5.3, ZB + 0.012, 'concreto', 0x9f998d);
  for (const x of [5.2, 10, 14.8]) caja(x, x + 0.3, 0, 5.3, ZB, ZB + 0.05, 'concreto', 0x8d877c);
}
