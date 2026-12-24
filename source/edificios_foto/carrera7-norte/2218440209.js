export const medidas = { ancho: 9.7, fondo: 12.1, alto: 5.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Oblique facade: u = metres along it, d = metres outwards from it
  const L = Math.sqrt(9.7 * 9.7 + 4.7 * 4.7), cx = 9.7 / L, cz = 4.7 / L;
  const P = (u, y, d) => [u * cx + d * cz, y, u * cz - d * cx];
  const fq = (u0, u1, y0, y1, d, m, c) =>
    cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), m, c);
  const hq = (u0, u1, d0, d1, y, m, c) =>
    cuad(P(u0, y, d0), P(u1, y, d0), P(u1, y, d1), P(u0, y, d1), m, c);
  const sq = (u, d0, d1, y0, y1, m, c) =>
    cuad(P(u, y0, d0), P(u, y0, d1), P(u, y1, d1), P(u, y1, d0), m, c);
  const ob = (u0, u1, y0, y1, d0, d1, m, c) => {
    fq(u0, u1, y0, y1, d1, m, c); fq(u0, u1, y0, y1, d0, m, c);
    hq(u0, u1, d0, d1, y1, m, c); hq(u0, u1, d0, d1, y0, m, c);
    sq(u0, d0, d1, y0, y1, m, c); sq(u1, d0, d1, y0, y1, m, c);
  };
  const seg = (a, b, w, d, c, w2) => {
    const du = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(du * du + dy * dy);
    if (l < 1e-5) return;
    const e = w * 0.25, tu = du / l, ty = dy / l, h = w / 2, k = (w2 === undefined ? w : w2) / 2;
    const A = [a[0] - tu * e, a[1] - ty * e], B = [b[0] + tu * e, b[1] + ty * e];
    cuad(P(A[0] + ty * h, A[1] - tu * h, d), P(B[0] + ty * k, B[1] - tu * k, d),
         P(B[0] - ty * k, B[1] + tu * k, d), P(A[0] - ty * h, A[1] + tu * h, d), 'liso', c);
  };
  const F = {
    A: '00 26 40|12 32', B: '00 06 36 45 44 33 03|33 42 41 30 00', C: '45 36 16 05 01 10 30 41',
    D: '00 06 26 44 42 20 00', E: '46 06 00 40|03 33', F: '46 06 00|03 33',
    G: '45 36 16 05 01 10 30 41 43 23', H: '00 06|40 46|03 43', I: '20 26', L: '06 00 40',
    M: '00 06 23 46 40', N: '00 06 40 46', O: '10 01 05 16 36 45 41 30 10',
    P: '00 06 36 45 44 33 03', Q: '10 01 05 16 36 45 41 30 10|22 40',
    R: '00 06 36 45 44 33 03|23 40', S: '45 36 16 05 04 13 33 42 41 30 10 01',
    T: '06 46|20 26', U: '06 01 10 30 41 46', V: '06 20 46', X: '00 46|06 40',
    Y: '06 23 46|23 20', Z: '06 46 00 40', '\u00d1': '00 06 40 46|17 37', '.': '20 21',
    '0': '10 01 05 16 36 45 41 30 10', '1': '15 26 20', '2': '05 16 36 45 44 00 40',
    '3': '05 16 36 45 44 33 42 41 30 10 01', '4': '30 36 02 42', '5': '46 06 03 33 42 41 30 00',
    '6': '45 36 16 05 01 10 30 41 42 33 03', '7': '06 46 10', '-': '13 33'
  };
  const texto = (s, u0, u1, y0, y1, d, w, c) => {
    const cw = (u1 - u0) / s.length;
    for (let i = 0; i < s.length; i++) {
      const g = F[s[i]];
      if (!g) continue;
      g.split('|').forEach(t => {
        const q = t.split(' ').map(n => [u0 + cw * (i + 0.12 + 0.19 * Number(n[0])), y0 + (y1 - y0) * Number(n[1]) / 6]);
        for (let k = 1; k < q.length; k++) seg(q[k - 1], q[k], w, d, c);
      });
    }
  };
  const elipse = (u, y, ru, ry, d, c) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + Math.PI * i / n, b = -Math.PI / 2 + Math.PI * (i + 1) / n;
      cuad(P(u - ru * Math.cos(a), y + ry * Math.sin(a), d), P(u + ru * Math.cos(a), y + ry * Math.sin(a), d),
           P(u + ru * Math.cos(b), y + ry * Math.sin(b), d), P(u - ru * Math.cos(b), y + ry * Math.sin(b), d), 'liso', c);
    }
  };
  const hex = (u0, u1, y0, y1, d, nu, ny, c) => {
    const a = (u1 - u0) / nu, h = (y1 - y0) / ny;
    for (let j = 0; j < ny; j++) {
      const y = y0 + h * (j + 0.35), o = j % 2;
      for (let i = 0; i < nu * 2; i++) {
        const up = (i + o) % 2;
        seg([u0 + a * i / 2, y + (up ? h * 0.3 : 0)], [u0 + a * (i + 1) / 2, y + (up ? 0 : h * 0.3)], 0.014, d, c);
        if (up && j < ny - 1) seg([u0 + a * i / 2, y + h * 0.3], [u0 + a * i / 2, y + h], 0.014, d, c);
      }
    }
  };

  const AZUL = 0x4478b4, AZULCL = 0x5b9fd0, NEGRO = 0x17181b, GRAFITO = 0x33363c,
        ROJO = 0xc8322d, BLANCO = 0xe6e5df, MENTA = 0x86cfba, ZINC = 0x8c8b86, MALVA = 0x927b88;

  // ---------- Massing: party walls, back and roof ----------
  const ry = (x, z) => 3.15 + 0.045 * (z - x * 4.7 / 9.7);
  const zb = x => 12.1 - 0.3 * x / 9.7;
  cuad([0, 0, 0], [0, 0, 12.1], [0, ry(0, 12.1), 12.1], [0, 3.15, 0], 'concreto', 0x7d8b96);
  cuad([9.7, 0, 4.7], [9.7, 0, 11.8], [9.7, ry(9.7, 11.8), 11.8], [9.7, 3.15, 4.7], 'concreto', 0x6f8296);
  cuad([0, 0, 12.1], [9.7, 0, 11.8], [9.7, ry(9.7, 11.8), 11.8], [0, ry(0, 12.1), 12.1], 'ladrillo', 0xa06a50);
  cuad([0, 3.15, 0], [9.7, 3.15, 4.7], [9.7, ry(9.7, 11.8), 11.8], [0, ry(0, 12.1), 12.1], 'metal', ZINC);
  for (let i = 0; i < 32; i++) {
    const x = 0.2 + i * 0.3, z0 = x * 4.7 / 9.7 + 0.15, z1 = zb(x) - 0.15;
    const clara = i === 9 || i === 22;
    const w = clara ? 0.24 : 0.07;
    cuad([x, ry(x, z0) + 0.03, z0], [x + w, ry(x, z0) + 0.03, z0 + 0.03], [x + w, ry(x, z1) + 0.03, z1],
         [x, ry(x, z1) + 0.03, z1], 'liso', clara ? 0xc3cbc6 : 0xa6a49d);
  }
  caja(9.55, 9.7, 3.0, 3.62, 4.85, 11.78, 'concreto', 0x99968e);
  caja(0, 0.15, 3.0, 3.82, 0.6, 12.08, 'concreto', 0x99968e);
  caja(0, 9.7, 3.0, 3.82, 11.62, 11.79, 'concreto', 0x99968e);
  ventana('fondo', 1.8, 2.8, 1.2, 2.2, 12.05, {vidrio: 0x5c6b73, marco: 0xd0d0cb, nx: 2, saliente: 0.04});
  ventana('fondo', 6.5, 7.5, 1.2, 2.2, 11.91, {vidrio: 0x5c6b73, marco: 0xd0d0cb, nx: 2, saliente: 0.04});
  pano('fondo', 4.3, 5.2, 0, 2.1, 11.98, 'metal', 0x686c70);

  // ---------- Left shop: Universal de Aceites ----------
  const G0 = 0.85, G1 = 3.0, D0 = 4.3, D1 = 5.3;
  fq(0, G0, 1.2, 3.15, 0, 'concreto', AZUL);
  fq(0, G0, 0, 1.2, 0, 'concreto', GRAFITO);
  fq(0, G0, 1.13, 1.22, 0.008, 'liso', ROJO);
  // brand board
  ob(0.1, 0.7, 1.25, 2.68, 0, 0.04, 'liso', 0xe9e6dc);
  const marcas = [
    ['DE VENTA', 0x25367f, 0xf2d43a], ['SUPREME', ROJO, 0xffffff], ['HAVOLINE', 0xf0cf3c, 0xb7282b],
    ['HELIX', 0xeeeeea, ROJO], ['MOBIL 1', 0xeeeeea, 0x23479a], ['CASTROL', 0xdfe6dc, 0x1b7a45],
    ['MOTORCRAFT', 0x2d4a86, 0xffffff]
  ];
  marcas.forEach((m, i) => {
    const y1 = 2.66 - i * 0.2;
    fq(0.12, 0.68, y1 - 0.185, y1, 0.048, 'liso', m[1]);
    texto(m[0], 0.15, 0.66, y1 - 0.145, y1 - 0.045, 0.056, 0.018, m[2]);
  });
  // open garage bay
  const R = -1.3;
  fq(G0, G1, 0, 2.4, R, 'liso', 0x25282e);
  fq(G0, G1, 0, 0.9, R + 0.01, 'liso', 0x263f66);
  fq(G0, G1, 0.9, 1.0, R + 0.015, 'liso', 0x9c2c2b);
  sq(G0, R, 0, 0, 2.4, 'liso', 0x2c3440);
  sq(G1, R, 0, 0, 2.4, 'liso', 0x35506f);
  hq(G0, G1, R, 0, 2.4, 'liso', 0x24262a);
  hq(G0, G1, R, 0, 0.02, 'concreto', 0x7b7061);
  fq(1.95, 2.4, 0.75, 1.75, R + 0.03, 'liso', 0xc9ccca);
  fq(2.0, 2.35, 0.95, 1.3, R + 0.04, 'liso', 0x3b4550);
  fq(2.5, 2.92, 0.7, 1.85, R + 0.03, 'liso', 0x151a24);
  fq(2.15, 2.6, 1.95, 2.25, R + 0.03, 'liso', 0x9c8a6d);
  // roller shutter and corrugated lintel
  ob(G0 - 0.05, G1, 2.28, 2.58, -0.12, 0.07, 'metal', 0x243f7c);
  for (let i = 1; i < 4; i++) fq(G0 - 0.05, G1, 2.28 + i * 0.075, 2.292 + i * 0.075, 0.076, 'liso', 0x182b58);
  fq(G0, G1, 2.55, 3.15, 0, 'metal', 0x3f78aa);
  for (let i = 0; i < 22; i++) {
    const u = G0 + 0.03 + i * 0.097;
    fq(u, u + 0.035, 2.58, 2.98, 0.015, 'liso', 0x2c5c8a);
  }
  ob(G0 - 0.04, G0 + 0.02, 0, 2.3, -0.05, 0.03, 'metal', 0x2a3c5c);
  ob(1.75, 2.22, 2.58, 2.9, 0, 0.1, 'liso', 0x121214);
  texto('OILTEC', 1.79, 2.18, 2.63, 2.73, 0.108, 0.022, 0xffffff);
  elipse(1.98, 2.81, 0.05, 0.05, 0.108, ROJO);
  // wall with service window
  fq(G1, D0, 1.35, 3.15, 0, 'concreto', AZULCL);
  fq(G1, D0, 0, 1.35, 0, 'concreto', GRAFITO);
  fq(G1, D0, 1.27, 1.39, 0.01, 'liso', ROJO);
  ob(G1 - 0.03, G1 + 0.13, 2.25, 2.58, 0, 0.13, 'liso', 0x2a2426);
  fq(G1, G1 + 0.1, 2.32, 2.5, 0.138, 'liso', 0xd8d3cd);
  // projecting pale blue window cage
  const V0 = 3.06, V1 = 4.18, W0 = 1.42, W1 = 2.24;
  ob(V0, V1, W0, W1, 0, 0.12, 'metal', 0x5aa9d8);
  fq(V0 + 0.07, V1 - 0.07, W0 + 0.07, W1 - 0.07, 0.13, 'vidrio', 0x46545c);
  for (let i = 0; i < 9; i++) {
    const u = V0 + 0.02 + i * (V1 - V0 - 0.08) / 8;
    const g = i % 4 === 0 ? 0.06 : 0.025;
    ob(u, u + g, W0, W1, 0.12, 0.18, 'metal', 0x68b5e2);
  }
  for (let i = 0; i < 4; i++) {
    const y = W0 + i * (W1 - W0 - 0.04) / 3;
    ob(V0, V1, y, y + 0.04, 0.12, 0.175, 'metal', 0x68b5e2);
  }
  // Castrol sign
  ob(3.2, 4.08, 2.46, 2.8, 0, 0.05, 'liso', 0x1f6b3c);
  cuad(P(3.2, 2.46, 0.058), P(3.3, 2.46, 0.058), P(3.4, 2.8, 0.058), P(3.2, 2.8, 0.058), 'liso', ROJO);
  cuad(P(3.3, 2.46, 0.06), P(3.35, 2.46, 0.06), P(3.45, 2.8, 0.06), P(3.4, 2.8, 0.06), 'liso', 0xeeeeea);
  fq(3.47, 4.03, 2.54, 2.72, 0.06, 'liso', 0xe8ece4);
  elipse(3.55, 2.63, 0.055, 0.065, 0.068, ROJO);
  texto('CASTROL', 3.62, 4.02, 2.57, 2.69, 0.068, 0.022, 0xc22f2c);
  // white graffiti arrow and meter cover
  seg([3.6, 0.65], [3.6, 1.12], 0.025, 0.012, 0xc9cbc9);
  seg([3.48, 0.98], [3.6, 1.14], 0.025, 0.012, 0xc9cbc9);
  seg([3.72, 0.98], [3.6, 1.14], 0.025, 0.012, 0xc9cbc9);
  seg([3.45, 0.82], [3.6, 0.72], 0.02, 0.012, 0xc9cbc9);
  seg([3.6, 0.72], [3.78, 0.86], 0.02, 0.012, 0xc9cbc9);
  ob(3.58, 3.9, 0.2, 0.55, 0, 0.03, 'metal', 0x4b4e53);
  fq(3.67, 3.81, 0.32, 0.45, 0.037, 'liso', 0x202226);

  // ---------- White metal door ----------
  fq(D0, D1, 0, 3.15, 0, 'liso', 0xcfcec7);
  ob(D0, D0 + 0.1, 0, 2.92, 0, 0.06, 'metal', BLANCO);
  ob(D1 - 0.1, D1, 0, 2.92, 0, 0.06, 'metal', BLANCO);
  ob(D0 + 0.1, D1 - 0.1, 2.06, 2.17, 0, 0.06, 'metal', BLANCO);
  ob(D0 + 0.1, D1 - 0.1, 2.83, 2.92, 0, 0.06, 'metal', BLANCO);
  fq(D0 + 0.1, D1 - 0.1, 2.17, 2.83, 0.012, 'vidrio', 0x4a4a3e);
  hex(D0 + 0.1, D1 - 0.1, 2.17, 2.83, 0.03, 5, 5, 0xdedcd2);
  fq(D0 + 0.17, D1 - 0.17, 1.17, 1.99, 0.012, 'vidrio', 0x4a4a3e);
  hex(D0 + 0.17, D1 - 0.17, 1.17, 1.99, 0.03, 5, 6, 0xdedcd2);
  ob(D0 + 0.1, D0 + 0.17, 0.03, 2.05, 0, 0.045, 'metal', 0xdcdbd4);
  ob(D1 - 0.17, D1 - 0.1, 0.03, 2.05, 0, 0.045, 'metal', 0xdcdbd4);
  ob(D0 + 0.17, D1 - 0.17, 1.99, 2.05, 0, 0.045, 'metal', 0xdcdbd4);
  ob(D0 + 0.17, D1 - 0.17, 0.03, 1.17, 0, 0.03, 'metal', 0xdedcd5);
  for (let i = 0; i < 7; i++) {
    const u = D0 + 0.2 + i * 0.09;
    fq(u, u + 0.025, 0.1, 1.05, 0.036, 'liso', 0xb3b2ab);
  }
  ob(D1 - 0.17, D1 - 0.12, 0.85, 1.03, 0.045, 0.08, 'metal', 0x8b7447);
  fq(4.68, 4.96, 2.55, 2.65, 0.04, 'liso', 0xe8e8e4);
  ob(4.62, 5.02, 2.86, 2.98, 0.05, 0.08, 'liso', 0x1e5b3a);
  texto('15B-29', 4.66, 4.98, 2.89, 2.95, 0.088, 0.012, 0xe8eee8);

  // eave beam / gutter over left shop and door
  ob(0, 5.42, 2.98, 3.17, 0, 0.2, 'concreto', 0xa29c90);
  ob(0, 5.42, 3.15, 3.2, 0, 0.26, 'metal', 0x77736b);

  // ---------- Left billboard ----------
  const A0 = 0.12, A1 = 4.3, B0 = 3.2, B1 = 4.62, S = 0.22;
  ob(A0, A1, B0, B1, 0.1, S, 'liso', 0x2b292b);
  cuad(P(3.65, B0, S + 0.006), P(A1, B0, S + 0.006), P(A1, B1, S + 0.006), P(4.05, B1, S + 0.006), 'liso', 0x5a4c80);
  cuad(P(4.0, B0, S + 0.01), P(A1, B0, S + 0.01), P(A1, 4.4, S + 0.01), P(4.2, 4.1, S + 0.01), 'liso', 0x8d80b0);
  elipse(3.2, 3.52, 0.68, 0.22, S + 0.014, 0xb53a38);
  elipse(3.05, 3.52, 0.42, 0.13, S + 0.018, 0xdc5a50);
  texto('UNIVERSAL', 1.25, 2.5, 4.25, 4.45, S + 0.012, 0.042, 0xf2f2ef);
  texto('DE ACEITES DR', 1.05, 2.72, 3.97, 4.17, S + 0.012, 0.042, 0xf2f2ef);
  texto('PUNTO DE VENTA AUTORIZADO', 1.25, 2.52, 3.83, 3.89, S + 0.012, 0.013, 0xe8e8e4);
  [[1.03, 2.68, 3.7], [1.15, 2.55, 3.6], [1.32, 2.4, 3.5]].forEach((r, j) => {
    const n = 14, a = (r[1] - r[0]) / n;
    for (let i = 0; i < n; i++)
      fq(r[0] + i * a, r[0] + (i + (((i + j) % 3) ? 0.8 : 0.6)) * a, r[2], r[2] + 0.04, S + 0.012, 'liso', 0xb9b8b5);
  });
  texto('3143561270', 1.62, 2.1, 3.35, 3.42, S + 0.012, 0.013, 0xe8e8e4);
  // "elf" logo
  const e = S + 0.012;
  [[[0.28, 3.86], [0.45, 3.86]], [[0.45, 3.86], [0.44, 3.95]], [[0.44, 3.95], [0.31, 3.95]], [[0.31, 3.95], [0.26, 3.86]],
   [[0.26, 3.86], [0.29, 3.76]], [[0.29, 3.76], [0.44, 3.76]], [[0.52, 3.76], [0.55, 4.06]],
   [[0.62, 3.76], [0.65, 4.02]], [[0.65, 4.02], [0.74, 4.06]], [[0.58, 3.93], [0.73, 3.93]]]
    .forEach(s => seg(s[0], s[1], 0.045, e, 0xf4f4f2));
  elipse(0.89, 3.91, 0.125, 0.14, e, 0xd8393a);
  elipse(0.87, 3.9, 0.06, 0.075, e + 0.005, 0xf4f4f2);
  seg([0.8, 3.8], [0.98, 4.0], 0.03, e + 0.009, 0xd8393a);
  // rally car
  const c = S + 0.024;
  cuad(P(3.12, 3.62, c), P(3.92, 3.66, c), P(3.96, 3.95, c), P(3.14, 3.92, c), 'liso', 0x17181c);
  cuad(P(3.2, 3.92, c), P(3.92, 3.95, c), P(3.8, 4.2, c), P(3.34, 4.18, c), 'liso', 0x202329);
  cuad(P(3.27, 3.95, c + 0.005), P(3.68, 3.96, c + 0.005), P(3.64, 4.12, c + 0.005), P(3.37, 4.11, c + 0.005), 'liso', 0x77828b);
  fq(3.32, 3.86, 4.2, 4.24, c, 'liso', 0x3c3c40);
  fq(3.16, 3.28, 3.82, 3.87, c + 0.005, 'liso', 0xe6e6df);
  fq(3.56, 3.68, 3.82, 3.87, c + 0.005, 'liso', 0xe6e6df);
  fq(3.16, 3.7, 3.62, 3.68, c + 0.005, 'liso', 0xc9c9c5);
  fq(3.34, 3.5, 3.74, 3.79, c + 0.005, 'liso', 0xd8b13a);
  elipse(3.8, 3.68, 0.08, 0.11, c + 0.006, 0x08080a);
  elipse(3.8, 3.68, 0.045, 0.065, c + 0.01, 0xb8b8b6);

  // ---------- Right shop: Ohh lala ----------
  const N0 = D1, T0 = 6.55, T1 = 9.62, TE = 10.76;
  fq(N0, T0, 0, 3.15, 0, 'concreto', 0x476fae);
  fq(T0, T1, 2.62, 3.15, 0, 'liso', 0x1b1b1e);
  fq(T1, L, 0, 3.15, 0, 'concreto', 0x34558a);
  ob(5.42, 5.52, 1.6, 1.76, 0, 0.03, 'liso', 0xe4e4e0);
  ob(6.28, 6.4, 2.0, 2.08, 0, 0.03, 'liso', 0x1c1e22);
  ob(6.2, 6.33, 0.65, 0.75, 0, 0.04, 'liso', 0x24262a);
  ob(5.75, 6.23, 0, 0.55, 0, 0.12, 'metal', 0x25272b);
  fq(5.82, 6.16, 0.3, 0.48, 0.128, 'liso', 0x3d4146);
  seg([5.95, 2.6], [6.45, 1.5], 0.035, 0.008, 0x35568c);
  // glazed shopfront, slightly recessed
  const Q = -0.14;
  fq(T0, T1, 0, 2.62, Q, 'vidrio', 0x39463f);
  sq(T0, Q, 0, 0, 2.62, 'liso', NEGRO);
  sq(T1, Q, 0, 0, 2.62, 'liso', NEGRO);
  hq(T0, T1, Q, 0, 2.62, 'liso', NEGRO);
  const M = [T0, 7.6, 8.55, T1 - 0.1];
  ob(T0, T0 + 0.24, 0, 2.62, Q, 0.02, 'metal', NEGRO);
  ob(M[1], M[1] + 0.08, 0, 2.62, Q, -0.03, 'metal', NEGRO);
  ob(M[2], M[2] + 0.1, 0, 2.62, Q, -0.03, 'metal', NEGRO);
  ob(M[3], T1, 0, 2.62, Q, 0.02, 'metal', NEGRO);
  ob(T0, T1, 0, 0.12, Q, -0.02, 'metal', NEGRO);
  ob(T0, T1, 2.22, 2.31, Q, -0.04, 'metal', NEGRO);
  ob(T0, T1, 2.54, 2.62, Q, -0.02, 'metal', NEGRO);
  ob(T0 + 0.24, M[3], 1.3, 1.37, Q, -0.05, 'metal', NEGRO);
  ob(M[2] + 0.1, M[2] + 0.15, 0.12, 2.22, Q, -0.06, 'metal', 0x2a2a2d);
  ob(M[2] + 0.17, M[2] + 0.2, 0.85, 1.2, Q, 0, 'metal', 0x8d8e90);
  texto('TRADICIONAL SOFT GEL', T0 + 0.27, M[1] - 0.02, 1.19, 1.27, Q + 0.012, 0.016, 0xe4d9ae);
  texto('SEMI ACRILICO PEDI CEJAS', M[1] + 0.1, M[2] - 0.02, 1.19, 1.27, Q + 0.012, 0.014, 0xe4d9ae);
  elipse(8.76, 1.2, 0.07, 0.08, Q + 0.1, 0xc6353d);
  fq(8.7, 8.84, 1.42, 1.62, Q + 0.012, 'liso', 0xd9d9d5);
  [['NAILS.OHHLALA', 0.93], ['316-635-9037', 0.77], ['ESCANEA', 0.6]].forEach((t, i) => {
    elipse(8.92, t[1] + 0.035, 0.04, 0.045, Q + 0.012, 0xe8e8e8);
    texto(t[0], 9.0, i === 2 ? 9.25 : 9.46, t[1], t[1] + 0.065, Q + 0.012, 0.012, 0xe8e8e8);
  });
  // blue elongated tiles with dark joints
  const nt = 6, tw = (TE - T1) / nt;
  for (let i = 0; i <= nt; i++) {
    const u = Math.min(T1 + i * tw, TE - 0.022);
    fq(u, u + 0.02, 0, 2.7, 0.008, 'liso', 0x14181f);
    if (i < nt) for (let j = 0; j < 5; j++) {
      const y = 0.15 + j * 0.56 + ((i * 2) % 5) * 0.1;
      if (y < 2.65) fq(u, u + tw, y, y + 0.02, 0.009, 'liso', 0x14181f);
    }
  }
  ob(9.85, 10.4, 0.35, 0.65, 0, 0.02, 'metal', 0x222a38);
  ['S', 'C', 'H'].forEach((s, i) => texto(s, 10.28, 10.44, 1.86 - i * 0.18, 2.0 - i * 0.18, 0.016, 0.025, 0xc5ccd2));
  seg([9.85, 2.1], [10.1, 2.16], 0.018, 0.014, 0x1a2238);
  seg([9.9, 1.8], [10.05, 1.95], 0.05, 0.014, 0x1a2238);
  seg([9.85, 1.5], [10.12, 1.56], 0.018, 0.014, 0x1a2238);

  // mauve awning
  const Z0 = 5.36, Z1 = 10.42;
  cuad(P(Z0, 2.98, 0), P(Z1 + 0.2, 2.98, 0), P(Z1, 2.74, 0.7), P(Z0, 2.74, 0.7), 'liso', MALVA);
  fq(Z0, Z1, 2.6, 2.74, 0.7, 'liso', 0x65525f);
  hq(Z0, Z1, 0, 0.7, 2.69, 'liso', 0x3a3037);
  [Z0, Z1].forEach(u => cuad(P(u, 2.62, 0), P(u, 2.62, 0.7), P(u, 2.74, 0.7), P(u, 2.98, 0), 'liso', 0x65525f));
  ob(Z0, 10.6, 2.96, 3.12, 0, 0.12, 'metal', 0x1b1b1e);

  // ---------- Right billboard ----------
  const H0 = 5.52, H1 = 10.6, Y0 = 3.08, Y1 = 4.86, K = 0.24;
  ob(H0, H1, Y0, Y1, 0.1, K, 'liso', 0x1c1d21);
  fq(H0, H1, Y0, Y0 + 0.03, K + 0.006, 'liso', 0x3b3c41);
  fq(H0, H1, Y1 - 0.025, Y1, K + 0.006, 'liso', 0x3b3c41);
  const U = q => [H0 + (q[0] - 408) / 507 * (H1 - H0), Y1 - (q[1] - 400) / 190 * (Y1 - Y0)];
  const curva = (pts, w) => {
    const q = pts.map(U), n = 4;
    let prev = q[0];
    for (let i = 0; i < q.length - 1; i++) {
      const a = q[Math.max(0, i - 1)], b = q[i], g = q[i + 1], h = q[Math.min(q.length - 1, i + 2)];
      for (let k = 1; k <= n; k++) {
        const t = k / n, r = [0, 1].map(m => 0.5 * (2 * b[m] + (g[m] - a[m]) * t +
          (2 * a[m] - 5 * b[m] + 4 * g[m] - h[m]) * t * t + (3 * b[m] - a[m] - 3 * g[m] + h[m]) * t * t * t));
        seg(prev, r, w, K + 0.014, MENTA);
        prev = r;
      }
    }
  };
  seg(U([485, 484]), U([448, 541]), 0.055, K + 0.014, MENTA, 0.12);
  const p1 = U([491, 465]), p2 = U([828, 537]);
  elipse(p1[0], p1[1], 0.06, 0.06, K + 0.014, MENTA);
  elipse(p2[0], p2[1], 0.06, 0.06, K + 0.014, MENTA);
  seg(U([865, 459]), U([836, 520]), 0.12, K + 0.014, MENTA, 0.055);
  curva([[548, 460], [520, 478], [503, 508], [512, 528], [536, 518], [558, 490], [567, 464], [553, 449], [546, 464], [572, 468], [600, 460], [636, 460]], 0.1);
  curva([[600, 460], [586, 492], [570, 527]], 0.1);
  curva([[577, 512], [597, 489], [608, 494], [598, 518], [606, 526], [616, 518]], 0.085);
  curva([[640, 459], [627, 492], [612, 527]], 0.1);
  curva([[618, 512], [637, 489], [648, 494], [638, 518], [646, 526], [656, 518]], 0.085);
  curva([[704, 456], [686, 490], [674, 518], [683, 527], [697, 516]], 0.1);
  curva([[729, 494], [712, 491], [697, 511], [702, 526], [718, 515], [733, 490], [722, 518], [730, 527], [744, 514]], 0.085);
  curva([[770, 454], [754, 490], [742, 518], [750, 527], [764, 515]], 0.1);
  curva([[797, 494], [779, 491], [764, 511], [769, 526], [785, 515], [801, 489], [791, 517], [800, 526], [818, 506], [829, 477], [819, 456], [797, 450], [780, 459]], 0.09);
  const x0 = U([579, 0])[0], x1 = U([734, 0])[0], yE = U([0, 561])[1];
  texto('EXPERTOS EN U\u00d1AS', x0, x1, yE, yE + 0.13, K + 0.014, 0.02, 0xf0f0ee);
  // Instagram handle
  const ig = U([453, 434]);
  fq(ig[0] - 0.085, ig[0] + 0.085, ig[1] - 0.085, ig[1] + 0.085, K + 0.01, 'liso', 0xd9774a);
  fq(ig[0] - 0.06, ig[0] + 0.06, ig[1] - 0.06, ig[1] + 0.06, K + 0.015, 'liso', 0x26242c);
  elipse(ig[0], ig[1], 0.035, 0.035, K + 0.02, 0xe9c6d2);
  texto('NAILS.OHHLALA', ig[0] + 0.12, U([524, 0])[0], ig[1] - 0.045, ig[1] + 0.045, K + 0.014, 0.015, 0xf0f0ee);

  // ---------- Billboard posts and rear braces ----------
  const poste = (u, y) => {
    ob(u, u + 0.05, 3.1, y, 0.04, 0.1, 'metal', 0x4a3f38);
    cuad(P(u, 4.4, 0.05), P(u + 0.05, 4.4, 0.05), P(u + 0.05, 3.17, -1), P(u, 3.17, -1), 'metal', 0x4a3f38);
  };
  [[0.5, 4.7], [1.4, 4.78], [2.8, 4.8], [4.23, 5.2], [5.6, 4.98], [6.35, 4.98], [7.9, 5.0], [9.6, 5.0], [10.5, 4.92]]
    .forEach(q => poste(q[0], q[1]));
}
