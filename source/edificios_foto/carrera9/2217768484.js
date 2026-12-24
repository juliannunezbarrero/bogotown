export const medidas = { ancho: 12.2, fondo: 7.1, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x34363c, LADR = 0xa9583f, LADR2 = 0x8f4733, ROJO = 0x8e1f2b, TEJA = 0xa9a69c, TEJA2 = 0x7f7d75;
  const BLANCO = 0xe9e8e2, OSC = 0x17181b, VID = 0x59666e, VERDE = 0x3f8f45, NARANJA = 0xe07a2c;

  // ---------- Oblique corner plane: s runs along the chamfer, off = outward ----------
  const L = 2.58, dx = 2.1 / L, dz = 1.5 / L;
  const P = (s, y, off) => [9.4 + dx * s + dz * off, y, 1.7 + dz * s - dx * off];
  const placa = (s0, s1, y0, y1, off, mat, col) =>
    cuad(P(s0, y0, off), P(s1, y0, off), P(s1, y1, off), P(s0, y1, off), mat, col);
  const trazo = (s0, y0, s1, y1, w, off, col) => {
    const a = s1 - s0, b = y1 - y0, l = Math.sqrt(a * a + b * b);
    const u = -b / l * w / 2, v = a / l * w / 2;
    cuad(P(s0 + u, y0 + v, off), P(s0 - u, y0 - v, off), P(s1 - u, y1 - v, off), P(s1 + u, y1 + v, off), 'liso', col);
  };
  const letras = {
    A: [[0, 0, .5, 1], [.5, 1, 1, 0], [.2, .4, .8, .4]],
    C: [[1, 1, 0, 1], [0, 1, 0, 0], [0, 0, 1, 0]],
    E: [[1, 1, 0, 1], [0, 1, 0, 0], [0, 0, 1, 0], [0, .5, .8, .5]],
    G: [[1, 1, 0, 1], [0, 1, 0, 0], [0, 0, 1, 0], [1, 0, 1, .5], [1, .5, .5, .5]],
    L: [[0, 1, 0, 0], [0, 0, 1, 0]],
    N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]],
    O: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0], [1, 0, 0, 0]],
    P: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, .5], [1, .5, 0, .5]],
    R: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, .5], [1, .5, 0, .5], [.4, .5, 1, 0]],
    S: [[1, 1, 0, 1], [0, 1, 0, .5], [0, .5, 1, .5], [1, .5, 1, 0], [1, 0, 0, 0]],
    U: [[0, 1, 0, 0], [0, 0, 1, 0], [1, 0, 1, 1]]
  };
  const texto = (t, s, y, an, al, w, off, col) => {
    for (let i = 0; i < t.length; i++) {
      const g = letras[t[i]];
      if (!g) continue;
      const b = s + i * an * 1.4;
      for (const k of g) trazo(b + k[0] * an, y + k[1] * al, b + k[2] * an, y + k[3] * al, w, off, col);
    }
  };
  const disco = (s, y, r, off, col, n) => {
    for (let i = 0; i < n; i += 2) {
      const f = j => {
        const a = j * Math.PI * 2 / n;
        return P(s + r * Math.cos(a), y + r * Math.sin(a), off);
      };
      cuad(P(s, y, off), f(i), f(i + 1), f(i + 2), 'liso', col);
    }
  };

  // ---------- Volumes ----------
  // low rear wing at the left
  caja(0.25, 3, 0, 3.2, 1.45, 6.9, 'liso', NEGRO);
  cuad([0.05, 3.25, 1.2], [3, 3.75, 1.2], [3, 3.75, 6.9], [0.05, 3.25, 6.9], 'metal', TEJA);
  cuad([0.05, 3.08, 1.2], [3, 3.58, 1.2], [3, 3.76, 1.2], [0.05, 3.26, 1.2], 'liso', ROJO);
  pano('izq', 1.2, 6.9, 3.08, 3.26, 0.05, 'liso', ROJO);
  cuad([0.25, 3.1, 1.45], [3, 3.1, 1.45], [3, 3.72, 1.45], [0.25, 3.27, 1.45], 'liso', NEGRO);
  cuad([0.25, 3.1, 6.88], [3, 3.1, 6.88], [3, 3.72, 6.88], [0.25, 3.27, 6.88], 'liso', NEGRO);
  caja(1.3, 1.55, 3.3, 4.0, 3.2, 3.45, 'metal', 0xa9adb0);
  caja(1.2, 1.65, 4.0, 4.1, 3.1, 3.55, 'metal', 0x8b8f92);

  // dark main volume, left part under the red pitched roof
  caja(3, 7.3, 0, 6.5, 1.45, 6.9, 'liso', NEGRO);
  pano('frente', 3, 7.3, 6.5, 7.27, 1.45, 'liso', NEGRO);
  cuad([3, 6.5, 1.45], [3, 6.5, 6.9], [3, 6.6, 6.9], [3, 7.27, 1.45], 'liso', NEGRO);
  pano('fondo', 3, 7.3, 6.5, 6.6, 6.9, 'liso', NEGRO);
  pano('der', 1.45, 1.7, 0, 7.27, 7.3, 'liso', NEGRO);
  inclinado(2.7, 7.4, 7.36, 1.05, 6.63, 6.9, 'metal', 0x7c2a30);
  inclinado(2.7, 7.4, 7.18, 1.05, 6.5, 6.88, 'liso', 0x5c1a22);
  caja(2.7, 7.4, 7.16, 7.37, 1.0, 1.08, 'liso', ROJO);
  cuad([2.7, 7.16, 1.05], [2.7, 6.45, 6.9], [2.7, 6.64, 6.9], [2.7, 7.37, 1.05], 'liso', ROJO);
  cuad([7.4, 7.16, 1.05], [7.4, 7.08, 1.7], [7.4, 7.28, 1.7], [7.4, 7.37, 1.05], 'liso', ROJO);

  // dark main volume, right part with taller parapet
  caja(7.3, 9.4, 0, 7.65, 1.7, 6.9, 'liso', NEGRO);
  caja(7.3, 9.4, 7.65, 7.71, 1.66, 1.82, 'liso', 0x55565a);
  // brick tower and black box behind it
  caja(9.4, 11.5, 0, 7.65, 3.2, 5.0, 'ladrillo', LADR);
  caja(9.4, 10.3, 0, 7.4, 5.0, 6.9, 'liso', 0x26282d);
  caja(10.3, 11.5, 2.35, 4.7, 5.0, 6.9, 'liso', 0x26282d);
  caja(10.3, 11.5, 0, 2.35, 6.75, 6.9, 'ladrillo', LADR);

  // chamfered corner
  placa(0, L, 2.85, 7.65, 0, 'ladrillo', LADR);
  placa(0, 1.95, 0, 2.85, 0, 'liso', 0x2a2622);
  placa(1.95, L, 0, 2.85, 0, 'ladrillo', LADR);
  cuad(P(0, 7.65, 0), P(L / 2, 7.65, 0), P(L, 7.65, 0), [9.4, 7.65, 3.2], 'concreto', 0x77736c);
  // cap and brick ledge on the tower
  placa(0, L + .03, 7.57, 7.72, .05, 'liso', 0x6d3a30);
  cuad(P(0, 7.72, .05), P(L + .03, 7.72, .05), P(L, 7.72, -.1), P(0, 7.72, -.1), 'liso', 0x6d3a30);
  caja(11.4, 11.55, 7.57, 7.72, 3.18, 5.0, 'liso', 0x6d3a30);
  placa(0, L + .03, 5.62, 5.74, .05, 'ladrillo', LADR2);
  cuad(P(0, 5.74, .05), P(L + .03, 5.74, .05), P(L, 5.74, 0), P(0, 5.74, 0), 'ladrillo', LADR2);
  caja(11.45, 11.55, 5.62, 5.74, 3.18, 5.0, 'ladrillo', LADR2);

  // ---------- Corrugated eave with red fascia ----------
  const E0 = [9.4, 1.02], E1 = [12.1, 2.95], W0 = [9.4, 1.7], W1 = [11.5, 3.2];
  const mez = (a, b, t, y) => [a[0] + (b[0] - a[0]) * t, y, a[1] + (b[1] - a[1]) * t];
  const N1 = 26;
  for (let i = 0; i < N1; i++) {
    const t0 = i / N1, t1 = (i + 1) / N1, h0 = i % 2 ? .05 : 0, h1 = i % 2 ? 0 : .05;
    cuad(mez(E0, E1, t0, 4.72 + h0), mez(E0, E1, t1, 4.72 + h1), mez(W0, W1, t1, 5.1 + h1), mez(W0, W1, t0, 5.1 + h0),
      'concreto', i % 2 ? TEJA : TEJA2);
  }
  const franja = (za, zb, zc, zd, n, xi, yi) => {
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n, h0 = i % 2 ? .05 : 0, h1 = i % 2 ? 0 : .05;
      cuad([12.1, 4.72 + h0, za + (zb - za) * t0], [12.1, 4.72 + h1, za + (zb - za) * t1],
        [xi, yi + h1, zc + (zd - zc) * t1], [xi, yi + h0, zc + (zd - zc) * t0], 'concreto', i % 2 ? TEJA : TEJA2);
    }
  };
  franja(2.95, 5.0, 3.2, 5.0, 18, 11.5, 5.1);
  franja(5.0, 6.88, 5.0, 6.88, 16, 10.3, 5.5);
  cuad([10.3, 4.7, 6.88], [12.1, 4.7, 6.88], [12.1, 4.74, 6.88], [10.3, 5.5, 6.88], 'liso', 0x3a3a3c);
  cuad([11.5, 4.7, 5.0], [12.1, 4.7, 5.0], [11.5, 5.1, 5.0], [10.9, 5.3, 5.0], 'liso', 0x3a3a3c);
  // fascia and soffit
  cuad([E0[0], 4.52, E0[1]], [E1[0], 4.52, E1[1]], [E1[0], 4.75, E1[1]], [E0[0], 4.75, E0[1]], 'liso', ROJO);
  pano('der', 2.95, 6.88, 4.52, 4.75, 12.1, 'liso', ROJO);
  cuad([9.4, 4.52, 1.02], [9.4, 4.52, 1.7], [9.4, 5.1, 1.7], [9.4, 4.75, 1.02], 'liso', ROJO);
  cuad([9.4, 4.55, 1.02], [12.1, 4.55, 2.95], [11.5, 4.55, 3.2], [9.4, 4.55, 1.7], 'liso', 0x5b2a28);
  cuad([12.1, 4.55, 2.95], [12.1, 4.55, 6.88], [11.5, 4.55, 6.88], [11.5, 4.55, 3.2], 'liso', 0x5b2a28);

  // ---------- Dark main facade ----------
  // projecting glazed billboard bay
  caja(5.0, 7.2, 4.68, 6.88, 1.22, 1.45, 'liso', 0xd5d6d4);
  ventana('frente', 5.06, 7.14, 5.55, 6.82, 1.22, {vidrio: 0x77858c, marco: 0xe4e4e0, grosor: .07, saliente: .05});
  aviso('frente', 5.08, 7.12, 5.12, 5.52, 1.2, '@NAGURASUSHI', {fondo: 0x17181b, tinta: 0xffffff});
  aviso('frente', 5.08, 7.12, 4.74, 5.12, 1.2, '18 al 24 Nov.', {fondo: 0xf0efec, tinta: 0x17181b});
  caja(5.1, 7.35, 3.88, 4.6, 1.24, 1.45, 'liso', 0xa91f30);
  aviso('frente', 5.5, 6.95, 4.0, 4.48, 1.22, '304 6835125', {fondo: 0xc22a3c, tinta: 0xffffff});
  // windows
  ventana('frente', 7.95, 8.7, 5.65, 6.8, 1.7, {vidrio: VID, marco: 0xc9cbca, nx: 2});
  ventana('frente', 3.15, 4.75, 2.45, 3.45, 1.45, {vidrio: VID, marco: 0xc9cbca, nx: 3});
  // peeling paint
  const manchas = [[8.95, 7.1, .28, .2], [9.1, 6.75, .16, .25], [8.65, 7.35, .2, .1], [7.6, 7.2, .22, .12],
    [8.2, 5.2, .22, .14], [8.75, 5.35, .14, .1], [7.6, 4.6, .13, .2], [8.4, 4.25, .2, .1], [9.0, 4.0, .12, .18]];
  for (const m of manchas) {
    pano('frente', m[0], m[0] + m[2], m[1], m[1] + m[3], 1.685, 'liso', 0xb9b8b2);
    pano('frente', m[0] + m[2] * .6, m[0] + m[2] * 1.3, m[1] - m[3] * .5, m[1] + m[3] * .4, 1.68, 'liso', 0x9d9d99);
  }

  // ---------- CCS Arepas stand: front and corner ----------
  const zk = 1.02;
  caja(5.4, 9.4, 2.2, 2.85, zk, 1.2, 'liso', BLANCO);
  techo(5.4, 9.4, zk, 1.7, 2.84, 'metal', 0xb9bab6);
  aviso('frente', 6.6, 9.1, 2.26, 2.8, zk - .02, 'ccs arepas', {fondo: BLANCO, tinta: VERDE});
  pano('frente', 6.02, 6.5, 2.29, 2.77, zk - .02, 'liso', 0xd9a441);
  cuad([6.05, 2.5, zk - .035], [6.26, 2.31, zk - .035], [6.47, 2.5, zk - .035], [6.26, 2.74, zk - .035], 'liso', VERDE);
  cuad([6.14, 2.46, zk - .05], [6.26, 2.38, zk - .05], [6.38, 2.46, zk - .05], [6.26, 2.64, zk - .05], 'liso', 0xf2f2ea);
  // base, plastic curtains and posts
  caja(5.4, 9.4, 0, .45, zk + .02, 1.7, 'liso', 0x1f1f20);
  for (let i = 0; i < 2; i++) {
    pano('frente', 5.45 + i * 2, 7.38 + i * 2, .45, 2.2, zk + .06, 'vidrio', 0x6b7073);
    pano('frente', 5.45 + i * 2, 7.38 + i * 2, .45, .53, zk + .04, 'liso', 0x8b8e8e);
  }
  for (const x of [5.4, 7.37, 9.32]) caja(x, x + .07, 0, 2.2, zk, zk + .08, 'metal', 0x2a2a2c);
  pano('izq', zk, 1.45, .45, 2.2, 5.4, 'vidrio', 0x6b7073);
  // oblique part of the stand
  placa(-.39, 2.1, 2.2, 2.85, .55, 'liso', BLANCO);
  cuad(P(-.39, 2.84, .55), P(2.1, 2.84, .55), P(2.1, 2.84, 0), P(0, 2.84, 0), 'metal', 0xb9bab6);
  cuad(P(-.39, 2.21, .55), P(2.1, 2.21, .55), P(2.1, 2.21, 0), P(0, 2.21, 0), 'liso', 0x4a4a48);
  cuad(P(2.1, 2.2, .55), P(2.1, 2.2, 0), P(2.1, 2.85, 0), P(2.1, 2.85, .55), 'liso', BLANCO);
  placa(-.28, -.06, 2.28, 2.5, .565, 'liso', 0xf0a020);
  placa(.2, .64, 2.3, 2.76, .565, 'liso', 0xd9a441);
  disco(.42, 2.53, .2, .575, VERDE, 12);
  trazo(.32, 2.45, .5, 2.62, .05, .585, 0xf2f2ea);
  texto('CCS', .74, 2.6, .1, .14, .035, .57, VERDE);
  texto('AREPAS', .74, 2.31, .145, .2, .042, .57, 0x4b4f49);
  // service hatch, menu and counter
  placa(.15, 1.1, .95, 2.05, .02, 'vidrio', 0x4a4f50);
  placa(1.2, 1.85, 0, 2.1, .02, 'liso', 0x3a2c24);
  placa(1.35, 1.7, 1.3, 1.75, .035, 'liso', 0xdedbd0);
  cuad(P(.1, .92, .4), P(1.1, .92, .4), P(1.1, .92, 0), P(.1, .92, 0), 'liso', 0xb99a6c);
  placa(.1, 1.1, 0, .92, .38, 'liso', 0x3b332c);
  placa(2.1, 2.4, 1.75, 2.15, .03, 'liso', 0xd8d8d2);
  placa(2.12, 2.36, 1.3, 1.62, .03, 'liso', 0xe6e6e0);

  // ---------- Corner: poster and round logo ----------
  placa(.6, 2.3, 3.0, 4.48, .03, 'liso', 0x8b8b88);
  placa(.64, 2.26, 3.04, 4.44, .045, 'liso', 0x1b1a1c);
  texto('PACO', .74, 4.12, .09, .16, .022, .06, 0xe8e6e0);
  texto('ROLL', .86, 3.88, .09, .16, .022, .06, 0xe8e6e0);
  disco(1.85, 4.17, .19, .06, 0xeeeeea, 12);
  disco(1.85, 4.17, .12, .07, 0xb3202c, 12);
  texto('NAGURA', 1.56, 3.84, .07, .1, .022, .06, 0xd02a35);
  for (let i = 0; i < 6; i++) {
    const s = .92 + i * .215, y = 3.52 - i * .035;
    disco(s, y, .18, .06 + i * .006, 0xe9e2cf, 10);
    disco(s, y - .03, .09, .063 + i * .006, i % 2 ? 0x7f9a4a : 0xdc8a3c, 8);
    trazo(s - .08, y + .15, s + .08, y + .19, .07, .065 + i * .006, 0xd9b24c);
  }

  const cs = 1.28, cy = 6.72, R = .68;
  for (let i = 0; i < 20; i++) {
    const a = i * Math.PI / 10, b = (i + 1) * Math.PI / 10;
    const s0 = cs + R * Math.cos(a), s1 = cs + R * Math.cos(b), y0 = cy + R * Math.sin(a), y1 = cy + R * Math.sin(b);
    cuad(P(s0, y0, 0), P(s1, y1, 0), P(s1, y1, .16), P(s0, y0, .16), 'liso', 0x101012);
  }
  disco(cs, cy, R, .16, 0x1a1a1d, 20);
  disco(cs, cy + .24, .31, .175, 0xf0efec, 16);
  disco(cs, cy + .24, .19, .19, 0xb3202c, 14);
  trazo(cs - .1, cy + .3, cs + .1, cy + .3, .03, .2, OSC);
  trazo(cs, cy + .36, cs - .06, cy + .12, .03, .2, OSC);
  trazo(cs - .08, cy + .22, cs + .09, cy + .2, .03, .2, OSC);
  texto('NAGURA', cs - .52, cy - .32, .15, .22, .045, .18, 0xd02a35);
  trazo(cs - .32, cy - .43, cs + .32, cy - .43, .03, .18, 0xd8d8d4);

  // ---------- Right side facade: Nagura entrance ----------
  ventana('der', 3.62, 4.62, 6.0, 7.2, 11.5, {vidrio: VID, marco: 0x3a3a3c, grosor: .06, ny: 2});
  ventana('der', 3.42, 4.68, 3.08, 4.46, 11.5, {vidrio: 0x7a878b, marco: 0xd3d3cd, nx: 2});
  caja(11.5, 11.62, 2.33, 3.0, 3.3, 4.8, 'liso', OSC);
  aviso('der', 3.78, 4.76, 2.68, 2.94, 11.635, 'NAGURA SUSHI', {fondo: OSC, tinta: 0xffffff});
  aviso('der', 3.78, 4.76, 2.42, 2.66, 11.635, 'RESTAURANTE', {fondo: OSC, tinta: 0xd8303a});
  for (let i = 0; i < 12; i += 2) {
    const f = (j, r) => [11.64, 2.67 + r * Math.sin(j * Math.PI / 6), 3.55 + r * Math.cos(j * Math.PI / 6)];
    cuad([11.64, 2.67, 3.55], f(i, .2), f(i + 1, .2), f(i + 2, .2), 'liso', 0xc3222e);
    const g = j => { const q = f(j, .11); q[0] = 11.65; return q; };
    cuad([11.65, 2.67, 3.55], g(i), g(i + 1), g(i + 2), 'liso', 0xf0efec);
  }
  pano('der', 3.4, 4.7, 0, 2.33, 11.51, 'vidrio', 0x24272b);
  for (let i = 0; i <= 10; i++) {
    const z = 3.4 + i * .127;
    caja(11.51, 11.55, 0, 2.33, z, z + .03, 'metal', 0x111214);
  }
  for (const y of [.05, .8, 1.55, 2.24]) caja(11.51, 11.56, y, y + .06, 3.4, 4.7, 'metal', 0x111214);
  caja(11.5, 11.58, 0, 4.5, 4.84, 5.0, 'liso', 0xdcdad2);

  // ---------- Right side facade: liquor store ----------
  caja(11.5, 11.64, 2.33, 3.0, 5.0, 6.86, 'liso', 0xc01f2c);
  aviso('der', 5.1, 6.8, 2.72, 2.96, 11.655, 'MINI MARKET', {fondo: 0xc01f2c, tinta: 0xf5d13c});
  aviso('der', 5.1, 6.8, 2.38, 2.72, 11.655, 'Liquor Store', {fondo: 0xc01f2c, tinta: 0xffffff});
  ventana('der', 5.08, 5.9, 3.08, 4.46, 11.5, {vidrio: 0x3b4246, marco: 0x1d1d1f});
  caja(11.5, 11.53, 3.08, 4.46, 5.98, 6.8, 'liso', 0x19191b);
  aviso('der', 6.02, 6.76, 4.1, 4.4, 11.545, 'Combo', {fondo: 0x19191b, tinta: 0xf0efec});
  pano('der', 6.12, 6.66, 3.45, 3.98, 11.545, 'liso', 0xd9a03c);
  pano('der', 6.22, 6.56, 3.55, 3.88, 11.555, 'liso', 0xe9e2cf);
  aviso('der', 6.02, 6.76, 3.12, 3.34, 11.545, '18 al 24 Nov.', {fondo: 0x19191b, tinta: 0xffffff});
  // recessed shop front with stocked shelves
  pano('der', 5.0, 6.75, 0, 2.35, 10.31, 'liso', 0x4a4038);
  cuad([10.3, 2.34, 5], [11.5, 2.34, 5], [11.5, 2.34, 6.75], [10.3, 2.34, 6.75], 'liso', 0xcfcbc0);
  const prod = [0xd8b13a, 0xb5342e, 0x3f7f4a, 0xe3ddd0, 0x3562a0, 0xc9752c];
  rejilla(5.05, 6.7, .15, 2.2, 8, 5, (a0, a1, y0, y1, i, j) => {
    pano('der', a0, a1, y0, y1, 10.33, 'liso', prod[(i * 2 + j * 3 + (i * j) % 4) % 6]);
  }, {margenX: .03, margenY: .07});
  caja(10.3, 11.35, 0, .95, 6.1, 6.74, 'liso', 0xc8303a);
  techo(10.3, 11.35, 6.1, 6.74, .96, 'liso', 0xe6e4de);
  caja(10.3, 11.4, 0, 1.5, 5.02, 5.35, 'liso', 0xd2a23a);
  pano('der', 5.04, 5.33, .8, 1.4, 11.41, 'liso', 0xb5342e);

  // ---------- Left side and back ----------
  caja(2.88, 3, 3.6, 6.9, 2.3, 2.42, 'liso', ROJO);
  ventana('izq', 3.6, 4.8, 4.7, 5.8, 3, {vidrio: VID, marco: 0xc9cbca, nx: 2});
  ventana('fondo', 4.2, 5.4, 5.1, 6.1, 6.9, {vidrio: VID, marco: 0xc9cbca, nx: 2});
  ventana('fondo', 7.7, 8.7, 5.1, 6.1, 6.9, {vidrio: VID, marco: 0xc9cbca, nx: 2});
  ventana('fondo', 4.2, 5.4, 2.7, 3.6, 6.9, {vidrio: VID, marco: 0xc9cbca, nx: 2});
}
