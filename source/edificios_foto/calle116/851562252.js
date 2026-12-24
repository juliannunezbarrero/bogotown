export const medidas = { ancho: 13.3, fondo: 25.6, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x6b3d40, ALERO = 0x5c2a32, ONDA = 0x4c2429, BANDA = 0x9c5e43, BANDA2 = 0x7c4833;
  const CERCA = 0x5e4c4a, NEGRO = 0x1c1c20, MARCO = 0x2b2626, LOSA = 0x77736d;
  const V1 = 0x8a9ba0, V2 = 0x64757c, V3 = 0xa3adac;
  const X0 = 0.9, XD = 13.15, ZF = 1.0, T = 12.5;

  // ---------- main volumes ----------
  caja(X0, XD, 0, T, ZF, 10.3, 'concreto', MURO);
  caja(X0, 11.05, 0, T, 10.3, 14.85, 'concreto', MURO);
  caja(X0, XD, 0, T, 14.85, 22.1, 'concreto', MURO);
  caja(9.55, XD, 0, T, 22.1, 25.4, 'concreto', MURO);
  techo(X0, XD, ZF, 10.3, T + 0.03, 'concreto', LOSA);
  techo(X0, 11.05, 10.3, 14.85, T + 0.03, 'concreto', LOSA);
  techo(X0, XD, 14.85, 22.1, T + 0.03, 'concreto', LOSA);
  techo(9.55, XD, 22.1, 25.4, T + 0.03, 'concreto', LOSA);

  // ---------- eaves and parapets ----------
  caja(0.1, XD, 11.75, 13, -0.4, -0.15, 'concreto', ALERO);
  caja(0.1, 0.35, 11.75, 13, -0.15, 22.1, 'concreto', ALERO);
  caja(0.35, XD, 11.75, T, -0.15, ZF, 'concreto', ALERO);
  caja(0.35, X0, 11.75, T, ZF, 22.1, 'concreto', ALERO);
  caja(12.95, XD, T, 13, -0.15, 10.3, 'concreto', ALERO);
  caja(11.05, 12.95, T, 13, 10.1, 10.3, 'concreto', ALERO);
  caja(10.85, 11.05, T, 13, 10.1, 15.05, 'concreto', ALERO);
  caja(11.05, 12.95, T, 13, 14.85, 15.05, 'concreto', ALERO);
  caja(12.95, XD, T, 13, 14.85, 25.4, 'concreto', ALERO);
  caja(9.55, 12.95, T, 13, 25.2, 25.4, 'concreto', ALERO);
  caja(9.55, 9.75, T, 13, 22.1, 25.2, 'concreto', ALERO);
  caja(0.35, 9.75, T, 13, 21.9, 22.1, 'concreto', ALERO);

  // corrugated, scalloped underside of the eaves
  const yA = 11.77, yB = 11.36;
  const nf = 24, pf = (XD - 0.1) / nf;
  for (let i = 0; i < nf; i++) {
    const a = 0.1 + i * pf, b = a + pf * 0.24, c = a + pf * 0.7, d = a + pf * 0.94;
    const z0 = -0.41, z1 = ZF;
    cuad([a, yA, z0], [b, yB, z0], [c, yB, z0], [d, yA, z0], 'concreto', ALERO);
    cuad([a, yA, z0], [a, yA, z1], [b, yB, z1], [b, yB, z0], 'concreto', ONDA);
    cuad([b, yB, z0], [b, yB, z1], [c, yB, z1], [c, yB, z0], 'concreto', ONDA);
    cuad([c, yB, z0], [c, yB, z1], [d, yA, z1], [d, yA, z0], 'concreto', ONDA);
  }
  const ns = 41, ps = 22.4 / ns;
  for (let i = 0; i < ns; i++) {
    const a = -0.35 + i * ps, b = a + ps * 0.24, c = a + ps * 0.7, d = a + ps * 0.94;
    const x0 = 0.09, x1 = X0;
    cuad([x0, yA, a], [x0, yB, b], [x0, yB, c], [x0, yA, d], 'concreto', ALERO);
    cuad([x0, yA, a], [x1, yA, a], [x1, yB, b], [x0, yB, b], 'concreto', ONDA);
    cuad([x0, yB, b], [x1, yB, b], [x1, yB, c], [x0, yB, c], 'concreto', ONDA);
    cuad([x0, yB, c], [x1, yB, c], [x1, yA, d], [x0, yA, d], 'concreto', ONDA);
  }

  // rooftop stair / tank block
  caja(2.4, 5.0, T, 14.4, 9, 12.4, 'concreto', 0x9a9284);
  caja(2.3, 5.1, 14.4, 14.6, 8.9, 12.5, 'concreto', 0x858075);
  ventana('izq', 10, 11.2, 13.2, 14, 2.4, { vidrio: V2, marco: MARCO });

  // ---------- projecting bays ----------
  const bandas = [[3.5, 4.35], [6.1, 7.05], [8.8, 9.75]];
  const vanos = [[4.35, 6.1], [7.05, 8.8], [9.75, 11.45]];

  function banda(ext, int, y0, y1) {
    const ym = y0 + 0.25;
    for (let i = 0; i < ext.length - 1; i++) {
      const a = ext[i], b = ext[i + 1], c = int[i], d = int[i + 1];
      cuad([a[0], ym, a[1]], [b[0], ym, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'concreto', BANDA);
      cuad([c[0], y0, c[1]], [d[0], y0, d[1]], [b[0], ym, b[1]], [a[0], ym, a[1]], 'concreto', BANDA2);
      cuad([a[0], y1, a[1]], [b[0], y1, b[1]], [d[0], y1, d[1]], [c[0], y1, c[1]], 'concreto', BANDA);
    }
  }
  function vidrioOblicuo(p, q, y0, y1, col) {
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], 'vidrio', col);
  }
  function dintel(p, q) {
    cuad([p[0], 11.45, p[1]], [q[0], 11.45, q[1]], [q[0], 11.77, q[1]], [p[0], 11.77, p[1]], 'concreto', BANDA2);
  }

  // front bay, wrapping the left corner with a chamfer
  const fi = [[0.9, 1.6], [1.4, 0.45], [12.95, 0.45]];
  const fe = [[0.5, 1.75], [1.15, 0.1], [12.95, 0.1]];
  caja(1.4, 12.95, 3.5, 11.75, 0.47, ZF, 'concreto', BANDA2);
  caja(12.95, XD, 0, 11.75, 0.25, ZF, 'concreto', MURO);
  for (const b of bandas) {
    banda(fe, fi, b[0], b[1]);
    cuad([0.5, b[0] + 0.25, 1.75], [0.5, b[1], 1.75], [0.9, b[1], 1.95], [0.9, b[0], 1.95], 'concreto', BANDA);
    cuad([0.5, b[1], 1.75], [0.9, b[1], 1.6], [0.9, b[1], 1.95], [0.5, b[1], 1.75], 'concreto', BANDA);
    caja(12.93, 12.97, b[0] + 0.2, b[1], 0.1, 0.45, 'concreto', BANDA);
  }
  dintel(fi[0], fi[1]);
  dintel(fi[1], fi[2]);
  const tonos = [[V2, V2, V2, V1], [V3, V1, V2, V1], [V1, V3, V3, V1]];
  const paso = (12.95 - 1.4) / 4;
  for (let j = 0; j < 3; j++) {
    const y0 = vanos[j][0], y1 = vanos[j][1];
    vidrioOblicuo(fi[0], fi[1], y0, y1, V3);
    for (let i = 0; i < 4; i++) {
      const a = 1.4 + i * paso;
      ventana('frente', a + 0.03, a + paso - 0.03, y0, y1, 0.45, { vidrio: tonos[j][i], marco: MARCO, grosor: 0.08 });
      if (i > 0) caja(a - 0.07, a + 0.07, y0, y1, 0.36, 0.47, 'metal', MARCO);
    }
    // aluminium sill rail and the narrow sliding leaf at the end of some panes
    caja(1.45, 12.9, y0, y0 + 0.12, 0.37, 0.46, 'metal', 0x9a9c9c);
    caja(4.0, 4.05, y0, y1, 0.38, 0.46, 'metal', MARCO);
    caja(9.7, 9.75, y0, y1, 0.38, 0.46, 'metal', MARCO);
    caja(1.37, 1.44, y0, y1, 0.41, 0.48, 'metal', 0x8d9090);
  }
  // white guard rails seen in the third pane
  baranda('frente', 7.3, 9.95, 7.05, 0.36, { alto: 0.5, color: 0xd8d8d4, cada: 0.2 });

  // side bays on the left street
  const bahias = [[6.8, 10.4], [15.2, 20.2]];
  for (const h of bahias) {
    const z0 = h[0], z1 = h[1];
    const si = [[X0, z0], [0.45, z0 + 0.5], [0.45, z1 - 0.5], [X0, z1]];
    const se = [[X0, z0 - 0.3], [0.15, z0 + 0.35], [0.15, z1 - 0.35], [X0, z1 + 0.3]];
    caja(0.47, X0, 3.5, 11.75, z0 + 0.5, z1 - 0.5, 'concreto', BANDA2);
    for (const b of bandas) banda(se, si, b[0], b[1]);
    for (let i = 0; i < 3; i++) dintel(si[i], si[i + 1]);
    const n = z1 - z0 > 4 ? 3 : 2;
    const w = (z1 - z0 - 1) / n;
    for (let j = 0; j < 3; j++) {
      const y0 = vanos[j][0], y1 = vanos[j][1];
      vidrioOblicuo(si[0], si[1], y0, y1, V3);
      vidrioOblicuo(si[2], si[3], y0, y1, V3);
      for (let k = 0; k < n; k++) {
        const a = z0 + 0.5 + k * w;
        ventana('izq', a + 0.02, a + w - 0.02, y0, y1, 0.45, { vidrio: (j + k) % 2 ? V1 : V3, marco: MARCO });
      }
    }
    ventana('izq', z0 + 0.2, z1 - 0.2, 1.3, 3.3, X0, { vidrio: V1, marco: MARCO, nx: n });
  }
  // small plaque on the blank corner wall
  caja(0.86, X0, 5.5, 6.3, 4.1, 4.8, 'liso', 0xa58a80);

  // ---------- ground floor, front ----------
  ventana('frente', 1.5, 2.8, 0.9, 3.35, ZF, { vidrio: 0xb4bcba, marco: MARCO });
  ventana('frente', 2.85, 4.6, 0.75, 3.35, ZF, { vidrio: 0x3d484d, marco: MARCO, nx: 2 });
  ventana('frente', 4.65, 5.7, 0.9, 3.35, ZF, { vidrio: 0xb4bcba, marco: MARCO });
  ventana('frente', 6.2, 8.9, 1.2, 3.3, ZF, { vidrio: V3, marco: MARCO, nx: 2 });
  ventana('frente', 9.5, 12.5, 0.9, 3.3, ZF, { vidrio: 0x4a565b, marco: MARCO, nx: 3 });

  // side entrance
  pano('izq', 12, 13.4, 0.1, 2.6, 0.87, 'metal', 0x2a2220);
  ventana('izq', 12.1, 13.3, 0.15, 2.5, 0.88, { vidrio: 0x46545a, marco: NEGRO, nx: 2 });
  caja(0.2, X0, 2.75, 3.0, 11.6, 13.8, 'concreto', 0x45282a);

  // ---------- front terrace, perimeter wall and iron fence ----------
  caja(1.5, XD, 0, 0.7, -1.2, ZF, 'concreto', 0x6d625d);
  caja(0.45, 1.5, 0, 0.7, -0.45, 1.6, 'concreto', 0x6d625d);
  const muescas = [2.7, 5.6, 8.7, 11.5], mw = 0.72;
  caja(1.5, XD, 0, 0.8, -1.4, -1.2, 'concreto', CERCA);
  let x = 1.5;
  for (const m of muescas) {
    caja(x, m - mw, 0.8, 2.1, -1.4, -1.2, 'concreto', CERCA);
    x = m + mw;
    // terracotta planter with greenery behind the grille
    caja(m - mw, m + mw, 1.45, 1.85, -1.33, -1.1, 'ladrillo', 0x9a5238);
    caja(m - mw + 0.1, m + mw - 0.1, 1.85, 2.08, -1.28, -1.14, 'liso', 0x4a5f38);
    for (let k = 0; k <= 9; k++) {
      const bx = m - mw + 0.02 + k * (2 * mw - 0.07) / 9;
      caja(bx, bx + 0.035, 0.55, 2.15, -1.45, -1.39, 'metal', NEGRO);
    }
    caja(m - mw, m + mw, 0.72, 0.77, -1.46, -1.39, 'metal', NEGRO);
    caja(m - mw, m + mw, 2.08, 2.13, -1.46, -1.3, 'metal', NEGRO);
  }
  caja(x, XD, 0.8, 2.1, -1.4, -1.2, 'concreto', CERCA);
  caja(12.97, XD, 0.7, 2.1, -1.2, 0.25, 'concreto', CERCA);
  baranda('frente', 1.5, XD - 0.02, 2.1, -1.3, { alto: 1.55, color: NEGRO, cada: 0.16 });
  caja(1.5, XD, 2.75, 2.8, -1.33, -1.27, 'metal', NEGRO);
  for (let i = 0; i < 5; i++) {
    const px = 1.5 + i * 2.88;
    caja(px, px + 0.06, 2.05, 4.0, -1.33, -1.27, 'metal', NEGRO);
  }

  // rounded street corner of the wall
  const curva = [[0.15, 1.6], [0.2, 0.5], [0.45, -0.45], [0.9, -1.1], [1.5, -1.4]];
  for (let i = 0; i < curva.length - 1; i++) {
    const a = curva[i], b = curva[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 2.1, b[1]], [a[0], 2.1, a[1]], 'concreto', CERCA);
    cuad([a[0], 2.1, a[1]], [b[0], 2.1, b[1]], [b[0] + 0.15, 2.1, b[1] + 0.2], [a[0] + 0.18, 2.1, a[1] + 0.05], 'concreto', CERCA);
    cuad([a[0], 3.58, a[1]], [b[0], 3.58, b[1]], [b[0], 3.65, b[1]], [a[0], 3.65, a[1]], 'metal', NEGRO);
    cuad([a[0], 2.75, a[1]], [b[0], 2.75, b[1]], [b[0], 2.8, b[1]], [a[0], 2.8, a[1]], 'metal', NEGRO);
    const y0 = i === 1 || i === 2 ? 0.6 : 2.05;
    for (let k = 0; k < 6; k++) {
      const t = k / 6, u = t + 0.045;
      const dx = b[0] - a[0], dz = b[1] - a[1];
      const o = 0.02;
      cuad([a[0] + dx * t - o, y0, a[1] + dz * t - o], [a[0] + dx * u - o, y0, a[1] + dz * u - o],
           [a[0] + dx * u - o, 3.65, a[1] + dz * u - o], [a[0] + dx * t - o, 3.65, a[1] + dz * t - o], 'metal', NEGRO);
    }
  }

  // wall along the side street, with a gap at the entrance
  caja(0.15, X0, 0, 0.12, 1.6, 22.0, 'concreto', 0x6d625d);
  for (const s of [[1.6, 11.9], [13.5, 22.0]]) {
    caja(0.15, 0.33, 0, 1.7, s[0], s[1], 'concreto', CERCA);
    baranda('izq', s[0], s[1], 1.7, 0.24, { alto: 1.3, color: NEGRO, cada: 0.2 });
    caja(0.33, 0.55, 0.1, 1.85, s[0] + 0.3, s[1] - 0.3, 'liso', 0x6b5a34);
  }

  // ---------- rear and light-well windows ----------
  for (let j = 0; j < 4; j++) {
    const y0 = j === 0 ? 1.3 : vanos[j - 1][0] + 0.2;
    const y1 = y0 + 1.4;
    for (let i = 0; i < 3; i++) {
      const a = 1.6 + i * 2.6;
      ventana('fondo', a, a + 1.8, y0, y1, 22.1, { vidrio: V1, marco: MARCO, nx: 2 });
    }
    ventana('fondo', 10.4, 12.3, y0, y1, 25.4, { vidrio: V1, marco: MARCO, nx: 2 });
    ventana('der', 11.4, 13.7, y0, y1, 11.05, { vidrio: V2, marco: MARCO, nx: 2 });
  }
}
