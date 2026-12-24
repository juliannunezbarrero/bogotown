export const medidas = { ancho: 8.1, fondo: 12.7, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e8, ZOCALO = 0xd2d2d4, GRIS = 0x8f959b, GRISOSC = 0x6f757b;
  const VID = 0x39424a, MADERA = 0x8a7558, LADR = 0x94694f, OSC = 0x4a4038, CUB = 0x8b7f70;
  const XL = 0.1, XR = 8.1, ZB = 7.8;
  // oblique facade line: z = 1.4 at the left end, 0 at the right end
  const zf = x => 1.4 * (XR - x) / (XR - XL);
  const P = (x, y, o) => [x, y, zf(x) + o];

  // six-sided solid from two 4-point rings (bottom, top)
  function solido(b, t, mat, col){
    cuad(b[0], b[1], b[2], b[3], mat, col);
    cuad(t[0], t[1], t[2], t[3], mat, col);
    for (let i = 0; i < 4; i++){
      const j = (i + 1) % 4;
      cuad(b[i], b[j], t[j], t[i], mat, col);
    }
  }
  // box parallel to the oblique facade
  function obox(x0, x1, y0, y1, o0, o1, mat, col){
    const r = y => [P(x0, y, o0), P(x1, y, o0), P(x1, y, o1), P(x0, y, o1)];
    solido(r(y0), r(y1), mat, col);
  }
  // volume with oblique front and straight back
  function cuerpo(x0, x1, y0, yF, yB, o, zb, mat, col){
    solido(
      [P(x0, y0, o), P(x1, y0, o), [x1, y0, zb], [x0, y0, zb]],
      [P(x0, yF, o), P(x1, yF, o), [x1, yB, zb], [x0, yB, zb]], mat, col);
  }
  function plano(x0, x1, y0, y1, o, mat, col){
    cuad(P(x0, y0, o), P(x1, y0, o), P(x1, y1, o), P(x0, y1, o), mat, col);
  }
  function marco(x0, x1, y0, y1, o, g, s, col){
    obox(x0, x1, y0, y0 + g, o - s, o, 'metal', col);
    obox(x0, x1, y1 - g, y1, o - s, o, 'metal', col);
    obox(x0, x0 + g, y0 + g, y1 - g, o - s, o, 'metal', col);
    obox(x1 - g, x1, y0 + g, y1 - g, o - s, o, 'metal', col);
  }
  // diagonal lattice of flat strips
  function rombos(x0, x1, y0, y1, o, n, m, col){
    const w = 0.02, dx = (x1 - x0) / n, dy = (y1 - y0) / m;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++){
      const a = x0 + i * dx, b = a + dx, c = y0 + j * dy, d = c + dy;
      cuad(P(a, c, o), P(a + w, c, o), P(b, d, o), P(b - w, d, o), 'metal', col);
      cuad(P(b - w, c, o), P(b, c, o), P(a + w, d, o), P(a, d, o), 'metal', col);
    }
  }

  // ---------- Volumes ----------
  const OG = 0.5;                                   // recessed ground floor
  cuerpo(XL, XR, 0, 2.62, 2.62, OG, ZB, 'liso', BLANCO);
  cuerpo(XL, XR, 2.6, 5.4, 5.4, 0, ZB, 'liso', BLANCO);
  caja(XL, 2.4, 0, 5.4, ZB - 0.05, 12.6, 'liso', BLANCO);
  techo(XL, 2.4, ZB, 12.6, 5.41, 'concreto', 0x9a968e);
  obox(XL, XR, 0, 0.18, OG - 0.03, OG, 'concreto', ZOCALO);

  // enclosed back part of the third level, behind the open terrace
  cuerpo(XL, XR, 5.38, 8.1, 8.38, 3, ZB, 'ladrillo', LADR);
  plano(0.5, 3.0, 5.42, 7.7, 2.98, 'liso', OSC);
  plano(3.5, 7.7, 5.42, 7.7, 2.98, 'liso', OSC);
  plano(4.3, 5.9, 6.2, 7.4, 2.96, 'vidrio', VID);
  marco(4.3, 5.9, 6.2, 7.4, 2.97, 0.06, 0.04, GRISOSC);

  // solid terrace parapet, slightly proud of the second floor
  obox(XL, XR, 5.36, 6.8, -0.07, 0.12, 'liso', BLANCO);
  obox(XL, XR, 6.8, 6.85, -0.09, 0.14, 'concreto', 0xcfcfcf);
  obox(XL, 0.24, 5.38, 6.8, 0.1, 3.02, 'liso', BLANCO);
  obox(7.96, XR, 5.38, 7.3, 0.1, 3.02, 'ladrillo', LADR);

  // ---------- Shed roof on timber posts ----------
  solido(
    [P(XL, 7.95, -0.12), P(XR, 7.95, -0.12), [XR, 8.36, ZB], [XL, 8.36, ZB]],
    [P(XL, 8.05, -0.12), P(XR, 8.05, -0.12), [XR, 8.48, ZB], [XL, 8.48, ZB]], 'metal', CUB);
  obox(XL, XR, 7.82, 7.97, -0.05, 0.08, 'liso', MADERA);
  for (const x of [0.14, 2.2, 4.0, 6.0, 7.92])
    obox(x, x + 0.12, 6.8, 7.9, -0.03, 0.09, 'liso', MADERA);
  for (let i = 0; i < 9; i++){
    const x = 0.2 + i * 0.95;
    cuad(P(x, 7.86, 0), P(x + 0.08, 7.86, 0), P(x + 0.08, 8.04, 3), P(x, 8.04, 3), 'liso', MADERA);
  }
  obox(0.26, 3.2, 7.02, 7.12, 0.0, 0.08, 'liso', 0xd8d8d6);

  // ---------- White downpipe ----------
  obox(3.21, 3.31, 2.6, 7.9, -0.17, -0.06, 'liso', 0xdadadc);
  obox(3.18, 3.34, 7.75, 7.95, -0.18, -0.04, 'liso', 0xdadadc);
  for (const y of [3.4, 5.0, 6.3])
    obox(3.17, 3.35, y, y + 0.05, -0.18, 0, 'liso', 0xc4c4c6);

  // ---------- Second-floor windows ----------
  function ventanaPiso(x0, x1, y0, y1, n){
    plano(x0, x1, y0, y1, -0.015, 'vidrio', VID);
    marco(x0, x1, y0, y1, 0, 0.06, 0.07, GRIS);
    for (let i = 1; i < n; i++){
      const x = x0 + (x1 - x0) * i / n;
      obox(x - 0.025, x + 0.025, y0 + 0.06, y1 - 0.06, -0.05, -0.01, 'metal', GRIS);
    }
    const yt = y1 - 0.38;
    obox(x0 + 0.06, x1 - 0.06, yt, yt + 0.04, -0.05, -0.01, 'metal', GRIS);
    const nb = 12;
    for (let i = 1; i < nb; i++){
      const x = x0 + (x1 - x0) * i / nb;
      plano(x - 0.008, x + 0.008, y0 + 0.06, y1 - 0.06, -0.06, 'metal', 0xa9adb1);
    }
    for (const f of [0.25, 0.5])
      plano(x0, x1, y0 + (y1 - y0) * f, y0 + (y1 - y0) * f + 0.018, -0.062, 'metal', 0xa9adb1);
    obox(x0 - 0.06, x1 + 0.06, y0 - 0.07, y0, -0.09, 0, 'concreto', 0xcacaca);
  }
  ventanaPiso(1.4, 2.88, 3.8, 5.18, 3);
  ventanaPiso(4.78, 6.6, 3.8, 5.18, 4);

  // ---------- Ground floor ----------
  // double metal door with lattice
  plano(0.79, 2.33, 0, 2.4, OG - 0.015, 'metal', GRIS);
  marco(0.79, 2.33, 0, 2.4, OG, 0.07, 0.08, GRISOSC);
  obox(1.52, 1.6, 0.07, 2.33, OG - 0.08, OG, 'metal', GRISOSC);
  for (const a of [0.9, 1.64]){
    plano(a, a + 0.58, 1.1, 2.24, OG - 0.025, 'vidrio', VID);
    rombos(a, a + 0.58, 1.1, 2.24, OG - 0.045, 4, 6, 0xb4b8bc);
    for (let i = 0; i < 4; i++)
      obox(a + 0.03 + i * 0.145, a + 0.11 + i * 0.145, 0.16, 0.98, OG - 0.04, OG - 0.01, 'metal', 0xa0a5aa);
  }
  // barred window
  plano(4.09, 5.26, 1.0, 2.35, OG - 0.015, 'vidrio', 0x2d3338);
  marco(4.09, 5.26, 1.0, 2.35, OG, 0.06, 0.07, GRISOSC);
  obox(4.65, 4.7, 1.06, 2.29, OG - 0.05, OG - 0.01, 'metal', GRISOSC);
  rombos(4.15, 5.2, 1.06, 2.29, OG - 0.06, 6, 7, 0x8a8078);
  // single metal door
  plano(6.1, 6.95, 0, 2.35, OG - 0.015, 'metal', GRIS);
  marco(6.1, 6.95, 0, 2.35, OG, 0.07, 0.07, GRISOSC);
  plano(6.2, 6.85, 0.95, 2.22, OG - 0.025, 'vidrio', 0x59626a);
  rombos(6.2, 6.85, 0.95, 2.22, OG - 0.045, 4, 7, 0xc0c4c8);
  obox(6.2, 6.85, 0.16, 0.85, OG - 0.04, OG - 0.01, 'metal', 0xa0a5aa);
  // electricity meter and entrance steps
  obox(5.55, 5.8, 1.5, 1.85, OG - 0.1, OG, 'metal', 0x9a9c9c);
  obox(6.0, 7.05, 0, 0.1, OG - 0.3, OG, 'concreto', 0xa8a49c);
  obox(0.7, 2.42, 0, 0.06, OG - 0.25, OG, 'concreto', 0xa8a49c);

  // ---------- Back ----------
  const op = { vidrio: VID, marco: GRIS, nx: 2, ny: 1 };
  ventana('fondo', 3.2, 4.6, 1.0, 2.2, ZB, op);
  ventana('fondo', 5.6, 7.0, 1.0, 2.2, ZB, op);
  ventana('fondo', 3.2, 4.6, 3.7, 5.0, ZB, op);
  ventana('fondo', 5.6, 7.0, 3.7, 5.0, ZB, op);
  ventana('fondo', 4.4, 5.8, 6.3, 7.5, ZB, op);
  ventana('fondo', 0.7, 1.8, 1.0, 2.2, 12.6, op);
  ventana('fondo', 0.7, 1.8, 3.7, 5.0, 12.6, op);
  // low parapet around the rear wing
  caja(XL, 2.4, 5.38, 5.75, 12.48, 12.6, 'liso', BLANCO);
  caja(XL, 0.22, 5.38, 5.75, ZB, 12.5, 'liso', BLANCO);
  caja(2.28, 2.4, 5.38, 5.75, ZB, 12.5, 'liso', BLANCO);
}
