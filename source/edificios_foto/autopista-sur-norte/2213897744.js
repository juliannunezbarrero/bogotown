export const medidas = { ancho: 20.1, fondo: 42.7, alto: 7.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const WHITE = 0xd6d8db, RED = 0xc9303a, GREY = 0x6d757e, GLASS = 0x2a3235;
  const SIDE = 0xc4c5c4, LETTER = 0xeeeeee, ROOF = 0x8d9092;
  const K = 1.7 / 19.9; // the front is oblique: z grows with x
  const P = (x, y, d) => [x, y, K * x - d]; // d = offset towards the street

  const quad = (x0, x1, y0, y1, d, m, c) =>
    cuad(P(x0, y0, d), P(x1, y0, d), P(x1, y1, d), P(x0, y1, d), m, c);
  const obox = (x0, x1, y0, y1, d0, d1, m, c) => {
    quad(x0, x1, y0, y1, d1, m, c);
    quad(x0, x1, y0, y1, d0, m, c);
    cuad(P(x0, y1, d1), P(x1, y1, d1), P(x1, y1, d0), P(x0, y1, d0), m, c);
    cuad(P(x0, y0, d1), P(x1, y0, d1), P(x1, y0, d0), P(x0, y0, d0), m, c);
    cuad(P(x0, y0, d1), P(x0, y0, d0), P(x0, y1, d0), P(x0, y1, d1), m, c);
    cuad(P(x1, y0, d1), P(x1, y0, d0), P(x1, y1, d0), P(x1, y1, d1), m, c);
  };

  // ---------- main volumes ----------
  caja(0, 19.9, 0, 6.2, 2.5, 36.6, 'liso', SIDE);
  caja(17.2, 19.9, 0, 5.2, 36.6, 42.5, 'liso', SIDE);
  // sides and roof of the oblique front strip
  cuad([0, 0, 0], [0, 0, 2.5], [0, 6.6, 2.5], [0, 6.6, 0], 'liso', WHITE);
  cuad([19.9, 0, 1.7], [19.9, 0, 2.5], [19.9, 6.6, 2.5], [19.9, 6.6, 1.7], 'liso', WHITE);
  cuad([0, 6.2, 0.2], [19.9, 6.2, 1.9], [19.9, 6.2, 2.5], [0, 6.2, 2.5], 'concreto', ROOF);

  // ---------- roof ----------
  techo(0.2, 19.7, 2.5, 36.4, 6.22, 'concreto', ROOF);
  techo(17.4, 19.7, 36.6, 42.3, 5.22, 'concreto', ROOF);
  caja(0, 0.2, 6.2, 6.6, 2.5, 36.6, 'liso', SIDE);
  caja(19.7, 19.9, 6.2, 6.6, 2.5, 36.6, 'liso', SIDE);
  caja(0.2, 19.7, 6.2, 6.6, 36.4, 36.6, 'liso', SIDE);
  for (let i = 0; i < 4; i++) {
    const z = 8 + i * 7;
    caja(3.5, 7.5, 6.2, 6.34, z, z + 1.1, 'metal', 0xb9c0c2);
    caja(12.5, 16.5, 6.2, 6.34, z, z + 1.1, 'metal', 0xb9c0c2);
  }
  caja(8.8, 10.4, 6.2, 6.8, 24, 25.4, 'metal', 0xa7abad);
  caja(8.8, 10.4, 6.2, 6.8, 27, 28.4, 'metal', 0xa7abad);

  // ---------- front walls ----------
  obox(0, 4.53, 0, 3.95, -0.3, 0, 'liso', WHITE);
  obox(18.9, 19.9, 0, 3.95, -0.3, 0, 'liso', WHITE);
  obox(0, 19.9, 3.95, 6.8, -0.3, 0, 'liso', WHITE);
  obox(0, 19.9, 6.8, 6.87, -0.32, 0.04, 'liso', 0xb9bcbf);
  obox(0, 4.53, 0, 0.12, 0, 0.02, 'liso', 0x9b9d9e);
  obox(18.9, 19.9, 0, 0.12, 0, 0.02, 'liso', 0x9b9d9e);

  // ---------- red sign band ----------
  obox(0, 19.88, 4.07, 5.45, 0, 0.2, 'liso', RED);
  obox(0, 19.88, 3.95, 4.07, 0, 0.22, 'liso', 0xe2e3e4);
  for (let i = 1; i < 8; i++) {
    const x = i * 2.48;
    if (i !== 4) quad(x - 0.01, x + 0.01, 4.07, 5.45, 0.206, 'liso', 0xa8262f);
  }

  // ---------- structural frames ----------
  obox(4.53, 4.83, 0, 3.95, -0.5, 0.05, 'metal', GREY);
  obox(10.28, 10.5, 0, 3.95, -0.5, 0.05, 'metal', GREY);
  obox(12.35, 12.62, 0, 3.95, -0.5, 0.05, 'metal', GREY);
  obox(18.6, 18.9, 0, 3.95, -0.5, 0.05, 'metal', GREY);

  // ---------- shop windows ----------
  const shop = (x0, x1, xm) => {
    quad(x0, x1, 0.15, 2.4, -0.2, 'vidrio', GLASS);
    quad(x0, x1, 2.4, 3.95, -0.2, 'vidrio', GLASS);
    obox(x0, x1, 0, 0.17, -0.25, -0.05, 'metal', GREY);
    obox(x0, x1, 0.92, 1.02, -0.2, -0.13, 'metal', GREY);
    obox(x0, x1, 2.36, 2.45, -0.2, -0.07, 'metal', 0xd9dcde);
    obox(x0, x1, 3.87, 3.95, -0.2, -0.1, 'metal', GREY);
    obox(xm - 0.025, xm + 0.025, 0.17, 3.87, -0.2, -0.14, 'metal', 0x59616a);
  };
  shop(4.83, 10.28, 7.4);
  shop(12.62, 18.6, 15.45);

  // ---------- entrance (recessed) ----------
  quad(10.5, 12.35, 2.4, 3.95, -0.2, 'vidrio', GLASS);
  obox(10.5, 12.35, 2.34, 2.45, -0.5, -0.07, 'metal', 0xd9dcde);
  obox(10.5, 12.35, 3.87, 3.95, -0.2, -0.1, 'metal', GREY);
  quad(10.5, 12.35, 0, 2.36, -0.45, 'vidrio', 0x1d2326);
  obox(10.5, 12.35, 0, 0.06, -0.47, -0.05, 'concreto', 0x85868a);
  obox(11.4, 11.46, 0.06, 2.34, -0.45, -0.39, 'metal', GREY);
  obox(12.0, 12.04, 0.06, 2.34, -0.45, -0.39, 'metal', GREY);
  obox(11.33, 11.36, 0.85, 1.4, -0.45, -0.37, 'metal', 0xc5c9cc);
  obox(11.5, 11.53, 0.85, 1.4, -0.45, -0.37, 'metal', 0xc5c9cc);
  quad(11.25, 11.6, 2.5, 2.66, -0.19, 'liso', 0x2f7d5b);

  // ---------- lettering, drawn as strokes parallel to the oblique front ----------
  const arc = (cx, cy, r, a0, a1, n) => {
    const out = [];
    for (let i = 0; i <= n; i++) {
      const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
      out.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    return out;
  };
  const stroke = (pts, w, d0, d1, c, deep) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy);
      const e = pts.length > 2 ? w * 0.12 : 0;
      const ux = dx / l, uy = dy / l, nx = -uy * w / 2, ny = ux * w / 2;
      const ax = a[0] - ux * e, ay = a[1] - uy * e;
      const bx = b[0] + ux * e, by = b[1] + uy * e;
      const q = [[ax + nx, ay + ny], [bx + nx, by + ny], [bx - nx, by - ny], [ax - nx, ay - ny]];
      cuad(P(q[0][0], q[0][1], d1), P(q[1][0], q[1][1], d1),
           P(q[2][0], q[2][1], d1), P(q[3][0], q[3][1], d1), 'liso', c);
      if (deep) {
        for (let k = 0; k < 4; k++) {
          const s = q[k], t = q[(k + 1) % 4];
          cuad(P(s[0], s[1], d0), P(t[0], t[1], d0),
               P(t[0], t[1], d1), P(s[0], s[1], d1), 'liso', 0xc9c9cb);
        }
      }
    }
  };

  // Main "Claro" logo with its three rays
  const logo = (pts, w) => stroke(pts, w, 0.2, 0.3, LETTER, true);
  logo(arc(9.08, 4.65, 0.25, 48, 312, 12), 0.095);
  logo([[9.47, 4.36], [9.47, 5.0]], 0.09);
  logo(arc(9.77, 4.56, 0.165, 0, 360, 12), 0.085);
  logo([[9.96, 4.36], [9.96, 4.77]], 0.085);
  logo([[10.15, 4.36], [10.15, 4.77]], 0.085);
  logo(arc(10.32, 4.57, 0.165, 165, 75, 4), 0.085);
  logo(arc(10.72, 4.57, 0.195, 0, 360, 14), 0.095);
  logo([[10.68, 4.93], [10.66, 5.22]], 0.075);
  logo([[10.9, 4.87], [11.16, 5.14]], 0.075);
  logo([[11.03, 4.67], [11.33, 4.67]], 0.075);

  // Small stroke font (x-height = 1): [advance, strokes]
  const S = [[0.8, 0.85], [0.55, 0.95], [0.25, 0.9], [0.15, 0.72], [0.35, 0.55],
             [0.65, 0.45], [0.82, 0.27], [0.7, 0.08], [0.4, 0.04], [0.12, 0.14]];
  const F = {
    c: [1.05, [arc(0.5, 0.5, 0.42, 48, 312, 8)]],
    o: [1.15, [arc(0.5, 0.5, 0.42, 0, 360, 10)]],
    a: [1.2, [arc(0.5, 0.5, 0.42, 0, 360, 10), [[0.93, 0], [0.93, 1]]]],
    l: [0.45, [[[0.15, 0], [0.15, 1.5]]]],
    r: [0.8, [[[0.15, 0], [0.15, 1]], arc(0.53, 0.54, 0.38, 170, 75, 4)]],
    m: [1.6, [[[0.12, 0], [0.12, 1]],
              arc(0.42, 0.62, 0.3, 180, 0, 5).concat([[0.72, 0]]),
              arc(1.02, 0.62, 0.3, 180, 0, 5).concat([[1.32, 0]])]],
    n: [1.1, [[[0.12, 0], [0.12, 1]],
              arc(0.47, 0.58, 0.35, 180, 0, 5).concat([[0.82, 0]]),
              [[0.2, 1.3], [0.75, 1.3]]]],
    s: [0.95, [S]],
    '.': [0.45, [[[0.15, 0], [0.15, 0.2]]]],
    '3': [0.85, [arc(0.38, 0.74, 0.25, 140, -90, 7), arc(0.38, 0.26, 0.27, 90, -140, 7)]],
    '0': [1, [arc(0.5, 0.5, 0.45, 0, 360, 12)]],
    '5': [0.95, [[[0.8, 1], [0.22, 1], [0.17, 0.57]], arc(0.42, 0.32, 0.31, 130, -140, 8)]],
    G: [1.1, [arc(0.5, 0.5, 0.45, 45, 345, 10), [[0.94, 0.42], [0.55, 0.42]]]]
  };
  const text = (str, x, y, sx, sy, w, d, c) => {
    let cx = x;
    for (let i = 0; i < str.length; i++) {
      const g = F[str[i]];
      for (const s of g[1]) {
        stroke(s.map(p => [cx + p[0] * sx, y + p[1] * sy]), w, d, d, c, false);
      }
      cx += g[0] * sx;
    }
  };
  text('claro.com.co', 16.27, 4.38, 0.215, 0.235, 0.045, 0.215, LETTER);
  text('3', 3.08, 4.22, 0.32, 0.5, 0.08, 0.215, LETTER);
  text('0', 3.29, 4.26, 0.32, 0.46, 0.06, 0.215, LETTER);
  text('anos', 3.65, 4.4, 0.095, 0.12, 0.022, 0.215, LETTER);

  // Red 5G display and posters on the shop glass
  quad(12.72, 13.65, 0.2, 0.9, -0.185, 'liso', 0xb52a33);
  text('5G', 12.9, 0.36, 0.28, 0.36, 0.06, -0.175, LETTER);
  quad(13.75, 15.35, 0.2, 0.9, -0.185, 'liso', 0x96252d);
  text('5G', 13.95, 0.28, 0.56, 0.52, 0.12, -0.175, 0xc93a42);
  quad(9.25, 9.6, 1.1, 1.8, -0.185, 'liso', 0x8f2930);

  // Small fittings
  obox(3.75, 4.05, 3.62, 3.82, 0, 0.16, 'metal', 0x8e8c84);
  obox(19.3, 19.55, 0.45, 0.65, 0, 0.03, 'metal', 0x5e5a4c);
  obox(9.32, 9.35, 6.8, 7.42, -0.15, -0.12, 'metal', 0x55585a);

  // ---------- rear facade ----------
  for (let i = 0; i < 4; i++) {
    const x = 1.6 + i * 3.8;
    ventana('fondo', x, x + 2.2, 3.6, 4.8, 36.6, {vidrio: 0x36413f, marco: GREY, nx: 3});
  }
  caja(7, 9.4, 0, 2.7, 36.55, 36.66, 'metal', 0x7b8084);
  ventana('fondo', 17.8, 19.3, 2.9, 3.9, 42.5, {vidrio: 0x36413f, marco: GREY, nx: 2});
}
