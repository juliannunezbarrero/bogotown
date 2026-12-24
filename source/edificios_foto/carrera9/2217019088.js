export const medidas = { ancho: 9.3, fondo: 16.7, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 9.257, H = 6.2, HS = 6.0, HR = 5.7, OV = 3.0, G = -0.55;
  const BEIGE = 0xb9a377, BEIGE2 = 0xad966a, CLARO = 0xc4b189, OSC = 0x4d4b48;
  const NEGRO = 0x1c1c1e, BLANCO = 0xeeeeea, MARCO = 0x35332f, VID = 0x2c3338;

  // Oblique wall planes: s = metres along the wall, o = distance outwards
  const plano = (x0, z0, x1, z1, len, dz) => (s, y, o) =>
    [x0 + (x1 - x0) * s / len, y, z0 + (z1 - z0) * s / len + dz * o];
  const F = plano(0, 0, 9.1, 1.7, L, -1);
  const LB = 9.35;
  const B = plano(0, 15.6, 9.298, 16.6, LB, 1);

  const pan = (P, s0, s1, y0, y1, o, m, c) =>
    cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), m, c);
  const bx = (P, s0, s1, y0, y1, o0, o1, m, c) => {
    pan(P, s0, s1, y0, y1, o1, m, c);
    cuad(P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0), m, c);
    cuad(P(s1, y0, o1), P(s1, y0, o0), P(s1, y1, o0), P(s1, y1, o1), m, c);
    cuad(P(s0, y1, o1), P(s1, y1, o1), P(s1, y1, o0), P(s0, y1, o0), m, c);
    cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1), m, c);
  };
  const linea = (P, a, b, c, d, o, w, col) => {
    const dx = c - a, dy = d - b, l = Math.sqrt(dx * dx + dy * dy);
    if (l < 0.001) return;
    const ux = dx / l, uy = dy / l, e = w * 0.3, h = w / 2;
    const p = (x, y, k, q) => P(x + ux * e * k - uy * h * q, y + uy * e * k + ux * h * q, o);
    cuad(p(a, b, -1, -1), p(c, d, 1, -1), p(c, d, 1, 1), p(a, b, -1, 1), 'liso', col);
  };
  const poli = (P, pts, o, w, col) => {
    for (let i = 0; i + 1 < pts.length; i++)
      linea(P, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], o, w, col);
  };
  const anillo = (P, cx, cy, rx, ry, n, o, w, col) => {
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n * Math.PI * 2;
      pts.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]);
    }
    poli(P, pts, o, w, col);
  };

  // Stroke lettering that follows the oblique facade
  const LET = {
    A: '002640|1232', B: '00063645443303|3342413000', C: '4536160501103041',
    D: '00062644422000', E: '46060040|0333', F: '460600|0333', G: '45361605011030414323',
    H: '0006|4046|0343', I: '2026', L: '060040', M: '0006234640', N: '00064046',
    O: '100105163645413010', P: '00063645443303', R: '00063645443303|2340',
    S: '453616050413334241301001', T: '0646|2620', U: '060110304146', V: '062046',
    W: '0610233046', Z: '06460040', 0: '100105163645413010', 1: '152620',
    2: '05163645440040', 3: '064623334241301001', 4: '30360242',
    5: '460603334241301001', 7: '064610',
    8: '13040516364544331302011030414233', 9: '10304145361605041343'
  };
  const texto = (P, s0, s1, y0, y1, o, str, col, w, sl) => {
    const adv = c => c === ' ' ? 0.6 : (c === 'I' || c === '1') ? 0.55 : 1;
    let tot = 0;
    for (const c of str) tot += adv(c);
    const u = (s1 - s0) / tot;
    let x = s0;
    for (const c of str) {
      const a = adv(c), g = LET[c];
      if (g) {
        const lw = u * 0.74, x0 = x + (a * u - lw) / 2;
        for (const t of g.split('|')) {
          const pts = [];
          for (let i = 0; i < t.length; i += 2) {
            const v = Number(t[i + 1]) / 6;
            pts.push([x0 + Number(t[i]) / 4 * lw + (sl || 0) * (v - 0.5) * (y1 - y0), y0 + v * (y1 - y0)]);
          }
          poli(P, pts, o, w, col);
        }
      }
      x += a * u;
    }
  };
  const vertical = (P, s0, s1, y0, y1, o, str, col, w) => {
    const h = (y1 - y0) / str.length;
    for (let i = 0; i < str.length; i++)
      texto(P, s0, s1, y1 - (i + 0.85) * h, y1 - (i + 0.1) * h, o, str[i], col, w, 0);
  };
  const vent = (P, s0, s1, y0, y1, o, divs, marco) => {
    const g = 0.055;
    pan(P, s0, s1, y0, y1, o + 0.015, 'vidrio', VID);
    bx(P, s0, s1, y0, y0 + g, o, o + 0.06, 'metal', marco);
    bx(P, s0, s1, y1 - g, y1, o, o + 0.06, 'metal', marco);
    bx(P, s0, s0 + g, y0, y1, o, o + 0.06, 'metal', marco);
    bx(P, s1 - g, s1, y0, y1, o, o + 0.06, 'metal', marco);
    for (const d of divs) {
      const m = s0 + (s1 - s0) * d;
      bx(P, m - 0.02, m + 0.02, y0, y1, o, o + 0.05, 'metal', marco);
    }
  };

  // ---------- MASSING ----------
  pan(F, 0, L, OV, HR, 0, 'concreto', BEIGE);
  cuad(F(0, OV, 0), F(L, OV, 0), F(L, OV, G), F(0, OV, G), 'concreto', BEIGE2);
  // left party wall
  cuad([0, 0, 0.55], [0, 0, 15.6], [0, OV, 15.6], [0, OV, 0.55], 'concreto', 0xa39474);
  cuad([0, OV, 0], [0, OV, 15.6], [0, HS, 15.6], [0, HS, 0], 'concreto', 0xa39474);
  // right party wall, with its dark weathered front stretch
  const xr = z => 9.1 + 0.2 * (z - 1.7) / 15;
  const der = (z0, z1, y0, y1, c) =>
    cuad([xr(z0), y0, z0], [xr(z1), y0, z1], [xr(z1), y1, z1], [xr(z0), y1, z0], 'concreto', c);
  der(2.25, 4.5, 0, OV, OSC);
  der(1.7, 4.5, OV, HS, OSC);
  der(4.5, 16.6, 0, HS, 0x9b8d70);
  // back wall
  pan(B, 0, LB, 0, HS, 0, 'concreto', 0xa89878);
  // roof
  cuad([0, HR, 0], [9.1, HR, 1.7], [9.298, HR, 16.6], [0, HR, 15.6], 'concreto', 0x85807a);
  // parapets
  bx(F, 0, L, HR, H, -0.15, 0.08, 'concreto', CLARO);
  pan(F, 0, L, HR, H, -0.15, 'concreto', BEIGE2);
  bx(F, 0, L, HR - 0.06, HR, 0, 0.12, 'concreto', 0x94825f);
  caja(0, 0.14, HR, HS, 0.1, 15.6, 'concreto', 0xa39474);
  cuad([8.96, HR, 1.8], [9.14, HR, 16.55], [9.14, HS, 16.55], [8.96, HS, 1.8], 'concreto', 0x9b8d70);
  cuad([8.96, HS, 1.8], [9.1, HS, 1.7], [9.298, HS, 16.6], [9.14, HS, 16.55], 'concreto', 0x9b8d70);
  pan(B, 0, LB, HR, HS, -0.14, 'concreto', 0xa89878);
  cuad(B(0, HS, 0), B(LB, HS, 0), B(LB, HS, -0.14), B(0, HS, -0.14), 'concreto', 0xa89878);
  // inferred low skylight
  caja(3.6, 5.4, HR, 5.95, 8.6, 10.6, 'concreto', 0x8f8674);
  techo(3.7, 5.3, 8.7, 10.5, 5.965, 'vidrio', 0x7f9098);

  // ---------- GROUND FLOOR WALLS ----------
  const A0 = 1.45, A1 = 3.85, AH = 2.72;
  pan(F, 0, A0, 0, OV, G, 'concreto', BEIGE);
  pan(F, A1, L, 0, OV, G, 'concreto', BEIGE);
  pan(F, A0, A1, AH, OV, G, 'concreto', BEIGE2);
  // open shop recess
  const D = -2.6;
  pan(F, A0, A1, 0, AH, D, 'liso', 0x1d1b1b);
  for (const s of [A0, A1])
    cuad(F(s, 0, G), F(s, 0, D), F(s, AH, D), F(s, AH, G), 'liso', s === A0 ? 0x2b2725 : 0x5a2d26);
  cuad(F(A0, AH, G), F(A1, AH, G), F(A1, AH, D), F(A0, AH, D), 'liso', 0x242222);
  bx(F, A0, A1, 0, 0.12, D, G + 0.12, 'concreto', 0x7b4a3c);
  for (let i = 0; i < 3; i++)
    bx(F, A0 + 0.1, A0 + 1.25, 0.7 + i * 0.55, 0.75 + i * 0.55, D, D + 0.3, 'liso', 0x55483c);
  anillo(F, 3.3, 2.1, 0.32, 0.32, 14, D + 0.03, 0.05, 0x62c22e);
  anillo(F, 3.3, 0.75, 0.32, 0.32, 14, D + 0.03, 0.05, 0x62c22e);
  linea(F, 3.3, 0.75, 3.05, 1.45, D + 0.04, 0.05, 0x77787a);
  linea(F, 3.05, 1.45, 3.3, 2.1, D + 0.04, 0.05, 0x77787a);
  // LED sign
  bx(F, 2.2, 3.1, 2.45, AH, G - 0.3, G - 0.24, 'liso', 0x111111);
  texto(F, 2.23, 2.65, 2.51, 2.66, G - 0.23, 'REPU', 0x35e07a, 0.022, 0);
  texto(F, 2.65, 3.07, 2.51, 2.66, G - 0.23, 'ESTO', 0xf04438, 0.022, 0);

  // white lattice window
  pan(F, 0.35, 1.15, 1.5, 2.45, G + 0.012, 'vidrio', 0x3b3f40);
  const reja = (s0, s1, y0, y1, nx, ny, o, c) => {
    const dx = (s1 - s0) / nx, dy = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const a = s0 + i * dx, b = y0 + j * dy;
      linea(F, a, b, a + dx, b + dy, o, 0.017, c);
      linea(F, a, b + dy, a + dx, b, o, 0.017, c);
    }
    bx(F, s0, s1, y0 - 0.03, y0 + 0.02, G, o + 0.01, 'metal', c);
    bx(F, s0, s1, y1 - 0.02, y1 + 0.03, G, o + 0.01, 'metal', c);
    bx(F, s0 - 0.03, s0 + 0.02, y0, y1, G, o + 0.01, 'metal', c);
    bx(F, s1 - 0.02, s1 + 0.03, y0, y1, G, o + 0.01, 'metal', c);
  };
  reja(0.35, 1.15, 1.5, 2.45, 4, 4, G + 0.04, 0xd9d8d0);
  pan(F, 0.42, 0.72, 2.28, 2.44, G + 0.055, 'liso', 0xe6e3da);
  pan(F, 0.8, 1.1, 2.24, 2.42, G + 0.055, 'liso', 0xd8cfc8);

  // painted pillars
  pan(F, 1.2, A0, 0.25, 2.75, G + 0.01, 'liso', 0xc0a06a);
  vertical(F, 1.22, 1.43, 0.95, 2.7, G + 0.022, 'PINTURA', 0x8c4335, 0.035);
  pan(F, A1, 4.17, 0.1, 2.75, G + 0.01, 'liso', 0xc0a06a);
  vertical(F, 3.9, 4.12, 0.5, 2.75, G + 0.022, 'MANTENIMIENTO', 0x8c4335, 0.026);
  // dark plinth
  pan(F, 0, A0, 0, 0.25, G + 0.016, 'concreto', 0x81705a);
  pan(F, 5.28, 6.56, 0, 0.22, G + 0.016, 'concreto', 0x81705a);
  pan(F, 8.42, L, 0, 0.22, G + 0.016, 'concreto', 0x81705a);

  // white metal door
  bx(F, 4.24, 5.25, 0, 2.65, G, G + 0.04, 'metal', 0xb9b7ae);
  pan(F, 4.31, 5.18, 0.08, 1.72, G + 0.05, 'liso', 0xd9d7cd);
  pan(F, 4.31, 5.18, 1.82, 2.58, G + 0.05, 'vidrio', 0x4a4f50);
  reja(4.34, 5.15, 1.85, 2.55, 4, 4, G + 0.065, 0xdddbd2);
  linea(F, 4.745, 0.08, 4.745, 1.72, G + 0.058, 0.02, 0x9b9990);
  poli(F, [[4.4, 1.55], [4.75, 1.45], [4.6, 1.1], [5.05, 1.25]], G + 0.066, 0.035, NEGRO);
  poli(F, [[4.45, 0.9], [4.9, 1.0], [4.65, 0.55], [5.1, 0.7], [4.95, 0.3]], G + 0.066, 0.035, NEGRO);
  poli(F, [[4.5, 1.3], [4.5, 0.4]], G + 0.066, 0.03, NEGRO);

  // vent
  bx(F, 5.76, 5.98, 0.5, 0.95, G, G + 0.03, 'metal', 0x5e5448);
  for (let i = 0; i < 4; i++) pan(F, 5.79, 5.95, 0.55 + i * 0.1, 0.61 + i * 0.1, G + 0.04, 'liso', 0x211f1d);

  // wall graffiti
  const gw = G + 0.022;
  texto(F, 5.45, 6.4, 1.98, 2.4, gw, 'DESVO', 0x222022, 0.045, 0.25);
  poli(F, [[5.5, 2.45], [5.75, 2.6], [6.05, 2.45], [6.35, 2.62]], gw, 0.035, 0x222022);
  texto(F, 5.33, 5.85, 1.5, 1.78, gw, 'DBW', 0x2c292a, 0.03, 0.2);
  texto(F, 5.95, 6.55, 1.62, 1.86, gw, 'VESSO', 0x2c292a, 0.03, 0.2);
  texto(F, 5.75, 6.5, 1.08, 1.42, gw, '1113', 0x5d9a78, 0.045, 0.1);

  // roller shutter
  bx(F, 6.58, 6.66, 0, 2.62, G, G + 0.07, 'metal', 0x8d8b85);
  bx(F, 8.33, 8.41, 0, 2.62, G, G + 0.07, 'metal', 0x8d8b85);
  bx(F, 6.58, 8.41, 2.55, 2.68, G, G + 0.09, 'metal', 0x9d9a92);
  bx(F, 6.5, 8.48, 0, 0.12, G, G + 0.25, 'concreto', 0x8f8a80);
  pan(F, 6.66, 8.33, 0.12, 2.55, G + 0.02, 'metal', 0xc9cac8);
  for (let i = 1; i < 20; i++)
    pan(F, 6.66, 8.33, 0.12 + i * 0.1215, 0.142 + i * 0.1215, G + 0.03, 'liso', 0x94979a);
  const gs = G + 0.042;
  for (let i = 0; i < 3; i++) {
    const c = 6.98 + i * 0.5;
    anillo(F, c, 1.98, 0.22, 0.3, 10, gs, 0.09, 0x4b7fae);
    anillo(F, c, 1.98, 0.29, 0.38, 10, gs + 0.008, 0.028, 0x1f2c42);
    linea(F, c - 0.12, 1.88, c + 0.14, 2.08, gs + 0.008, 0.04, 0x1f2c42);
  }
  poli(F, [[6.78, 1.4], [7.35, 1.48], [7.5, 1.35], [7.65, 1.48], [8.22, 1.4], [8.12, 0.45], [6.9, 0.45], [6.78, 1.4]], gs, 0.05, NEGRO);
  for (const c of [7.15, 7.85]) {
    pan(F, c - 0.2, c + 0.2, 0.88, 1.15, gs + 0.004, 'liso', 0x29313a);
    pan(F, c - 0.1, c + 0.02, 0.98, 1.1, gs + 0.012, 'liso', 0xdfe5e8);
  }
  poli(F, [[7.0, 0.68], [7.3, 0.58], [7.5, 0.7], [7.75, 0.58], [8.02, 0.7]], gs, 0.05, 0x4b7fae);

  // ---------- UPPER FLOOR WINDOWS ----------
  const V0 = 4.31, V1 = 5.52;
  const cortina = (s0, s1, y0, y1, n, c1, c2) => {
    const d = (s1 - s0) / n;
    for (let i = 0; i < n; i++)
      pan(F, s0 + i * d, s0 + (i + 1) * d, y0, y1, 0.024, 'liso', i % 2 ? c1 : c2);
  };
  vent(F, 0.77, 2.73, V0, V1, 0, [0.18, 0.5, 0.76], MARCO);
  cortina(1.27, 1.7, V0 + 0.06, V1 - 0.06, 6, 0x9a8255, 0x7f6a44);
  cortina(1.78, 1.98, V0 + 0.06, V1 - 0.06, 3, 0x9a8255, 0x7f6a44);
  for (let i = 1; i < 4; i++) linea(F, 0.83, V0 + i * 0.3, 2.67, V0 + i * 0.3, 0.032, 0.014, 0x4a4742);
  for (let i = 1; i < 9; i++) linea(F, 0.77 + i * 0.218, V0 + 0.05, 0.77 + i * 0.218, V1 - 0.05, 0.032, 0.012, 0x4a4742);

  vent(F, 3.98, 5.89, V0, V1, 0, [0.22, 0.5, 0.77], MARCO);
  cortina(4.06, 4.36, V0 + 0.06, V1 - 0.06, 4, 0x5a5b62, 0x4b4c54);
  cortina(4.97, 5.4, V0 + 0.06, V1 - 0.06, 6, 0x64656c, 0x50515a);
  // casement left open
  cuad(F(5.87, V0 + 0.04, 0.03), F(6.12, V0 + 0.04, 0.38), F(6.12, V1 - 0.04, 0.38), F(5.87, V1 - 0.04, 0.03), 'vidrio', 0x596066);
  bx(F, 6.1, 6.14, V0 + 0.04, V1 - 0.04, 0.35, 0.39, 'metal', MARCO);

  vent(F, 6.82, 8.67, V0, V1, 0, [0.25, 0.75], MARCO);
  cortina(7.08, 7.88, V0 + 0.35, V1 - 0.06, 8, 0xa9a08a, 0x8d8573);
  cortina(7.32, 7.78, V0 + 0.06, V0 + 0.35, 4, 0x9a917c, 0x7d7666);
  for (let i = 1; i < 4; i++) linea(F, 6.88, V0 + i * 0.3, 8.61, V0 + i * 0.3, 0.032, 0.014, 0x4a4742);
  for (const w of [[0.72, 2.78], [3.93, 5.94], [6.77, 8.72]])
    bx(F, w[0], w[1], V0 - 0.05, V0, 0, 0.08, 'concreto', 0x9b8860);
  pan(F, 5.1, L, OV, OV + 0.07, 0.012, 'concreto', 0x8f7d5b);

  // ---------- MAIN SIGN ----------
  bx(F, 0.08, 5.12, 3.15, 4.28, 0, 0.12, 'liso', 0x4b4843);
  texto(F, 1.0, 5.0, 3.54, 4.11, 0.13, 'BICICLETERIA', 0x8d8b87, 0.12, 0.15);
  texto(F, 0.96, 4.96, 3.58, 4.15, 0.142, 'BICICLETERIA', 0xf4f4f2, 0.095, 0.15);
  texto(F, 1.14, 2.0, 3.27, 3.42, 0.135, 'SHIMANO', BLANCO, 0.032, 0);
  poli(F, [[2.12, 3.39], [2.32, 3.37], [2.4, 3.45], [2.5, 3.37], [2.7, 3.39], [2.55, 3.3], [2.4, 3.23], [2.25, 3.3], [2.12, 3.39]], 0.135, 0.016, BLANCO);
  texto(F, 2.24, 2.58, 3.3, 3.37, 0.135, 'VARZO', BLANCO, 0.014, 0);
  anillo(F, 3.08, 3.345, 0.31, 0.085, 14, 0.135, 0.018, BLANCO);
  texto(F, 2.84, 3.32, 3.31, 3.385, 0.135, 'SCHWALBE', BLANCO, 0.015, 0);
  texto(F, 3.6, 4.02, 3.27, 3.42, 0.135, 'GW', BLANCO, 0.04, 0.4);
  texto(F, 4.2, 5.06, 3.27, 3.42, 0.135, 'SHIMANO', BLANCO, 0.032, 0);
  // cyclist logo
  const ci = 0.135;
  anillo(F, 0.52, 4.06, 0.07, 0.06, 8, ci, 0.05, BLANCO);
  poli(F, [[0.46, 3.96], [0.32, 3.88], [0.28, 3.7], [0.4, 3.62]], ci, 0.045, BLANCO);
  poli(F, [[0.56, 3.96], [0.72, 3.88], [0.77, 3.7], [0.64, 3.62]], ci, 0.045, BLANCO);
  poli(F, [[0.36, 3.63], [0.68, 3.63]], ci, 0.03, BLANCO);
  poli(F, [[0.42, 3.9], [0.52, 3.78], [0.63, 3.9]], ci, 0.035, BLANCO);
  poli(F, [[0.42, 3.72], [0.38, 3.52], [0.43, 3.34]], ci, 0.045, BLANCO);
  poli(F, [[0.62, 3.72], [0.66, 3.5], [0.62, 3.38]], ci, 0.045, BLANCO);
  anillo(F, 0.52, 3.42, 0.045, 0.19, 10, ci, 0.022, BLANCO);

  // ---------- BLACK FASCIA / AWNING ----------
  bx(F, 0.02, 5.5, 2.8, 3.15, G, 0.4, 'liso', 0x1f1f22);
  texto(F, 0.5, 4.5, 2.865, 3.085, 0.412, 'BICICLETERIA AVATAR', 0xf2f2f0, 0.042, 0.12);

  // ---------- FOR SALE BANNER ----------
  pan(F, 0.45, 4.95, 5.75, 6.18, 0.092, 'liso', 0xcfcfcd);
  pan(F, 5.0, 7.3, 5.73, 6.17, 0.095, 'liso', 0xd8d8d5);
  texto(F, 0.55, 4.88, 5.81, 6.12, 0.105, 'SE VENDE ESTA PROPIEDAD', 0x77777a, 0.036, 0);
  vertical(F, 5.05, 5.25, 5.76, 6.15, 0.107, 'INF', 0x66666a, 0.02);
  texto(F, 5.35, 7.2, 5.98, 6.13, 0.107, '321 440 3951', 0x66666a, 0.026, 0);
  texto(F, 5.35, 7.2, 5.77, 5.92, 0.107, '313 895 8578', 0x66666a, 0.026, 0);

  // ---------- SATELLITE DISH ----------
  bx(F, 8.48, 8.53, H - 0.1, 6.6, -0.12, -0.07, 'metal', 0x55585a);
  const oc = [];
  for (let i = 0; i < 8; i++) {
    const t = (i + 0.5) * Math.PI / 4;
    oc.push(F(8.5 + Math.cos(t) * 0.3, 6.58 + Math.sin(t) * 0.3, -0.06));
  }
  cuad(oc[0], oc[1], oc[2], oc[3], 'metal', 0x2c343c);
  cuad(oc[0], oc[3], oc[4], oc[7], 'metal', 0x2c343c);
  cuad(oc[4], oc[5], oc[6], oc[7], 'metal', 0x2c343c);
  linea(F, 8.5, 6.4, 8.62, 6.62, -0.045, 0.025, 0x80858a);

  // ---------- BACK FACADE (inferred) ----------
  for (const s of [0.9, 3.8, 6.7]) {
    vent(B, s, s + 1.7, 4.2, 5.35, 0, [0.5], MARCO);
    if (s !== 3.8) vent(B, s, s + 1.7, 1.2, 2.3, 0, [0.5], MARCO);
  }
  bx(B, 4.1, 5.1, 0, 2.2, 0, 0.05, 'metal', 0x6d6a63);
  pan(B, 0, LB, 2.95, 3.07, 0.015, 'concreto', 0x8f8064);
}
