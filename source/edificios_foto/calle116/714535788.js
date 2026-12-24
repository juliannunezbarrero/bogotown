export const medidas = { ancho: 7.8, fondo: 13.0, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The street front is oblique to the lot: it runs from (0,0) to (7.7,3).
  // u = metres along the facade, o = metres outwards from its plane.
  const L = Math.hypot(7.7, 3), dx = 7.7 / L, dz = 3 / L;
  const P = (u, y, o) => [u * dx + o * dz, y, u * dz - o * dx];
  const Q = (u0, u1, y0, y1, o, m, c) =>
    cuad(P(u1, y0, o), P(u0, y0, o), P(u0, y1, o), P(u1, y1, o), m, c);
  const B = (u0, u1, y0, y1, o0, o1, m, c) => {
    Q(u0, u1, y0, y1, o1, m, c);
    cuad(P(u0, y0, o1), P(u0, y0, o0), P(u0, y1, o0), P(u0, y1, o1), m, c);
    cuad(P(u1, y0, o0), P(u1, y0, o1), P(u1, y1, o1), P(u1, y1, o0), m, c);
    cuad(P(u0, y1, o0), P(u1, y1, o0), P(u1, y1, o1), P(u0, y1, o1), m, c);
    cuad(P(u0, y0, o1), P(u1, y0, o1), P(u1, y0, o0), P(u0, y0, o0), m, c);
  };

  const BLANCO = 0xe2e3e1, LADR = 0x7d4b3d, LONA = 0xd6d9dc, MARCO = 0xc9cbc6;
  const NEGRO = 0x1b1b1d, ROJO = 0xcf4430, VERDE = 0x4fae78, VID = 0x46545a;
  const GRIS = 0x8b8984, OSC = 0x25262a;

  // ---------- massing ----------
  caja(0, 7.7, 0, 5.8, 3.6, 12.9, 'concreto', 0xa39d93);
  pano('izq', 0, 3.6, 0, 6.1, 0, 'concreto', 0xa39d93);
  pano('der', 3, 3.6, 0, 6.1, 7.7, 'concreto', 0xa39d93);
  cuad([0, 5.8, 0], [0, 5.8, 3.6], [7.7, 5.8, 3.6], [7.7, 5.8, 3], 'concreto', GRIS);
  // parapets and roof
  caja(0, 0.15, 5.8, 6.1, 0.4, 12.9, 'concreto', 0x9a948a);
  caja(7.55, 7.7, 5.8, 6.1, 3.1, 12.9, 'concreto', 0x9a948a);
  caja(0.15, 7.55, 5.8, 6.1, 12.75, 12.9, 'concreto', 0x9a948a);
  B(0.15, 8.2, 5.8, 6.22, -0.18, 0, 'ladrillo', LADR);
  inclinado(0.15, 7.55, 5.98, 4.2, 5.84, 12.75, 'metal', 0x8d8f8e);
  pano('frente', 0.15, 7.55, 5.8, 5.98, 4.2, 'metal', 0x8d8f8e);

  // ---------- facade walls, with real openings for the two doors ----------
  const dA0 = 0.6, dA1 = 1.6, dB0 = 7.25, dB1 = 7.98, hA = 2.15, hB = 2.12, F1 = 3.5;
  Q(0, dA0, 0, F1, 0, 'liso', BLANCO);
  Q(dA0, dA1, hA, F1, 0, 'liso', BLANCO);
  Q(dA1, dB0, 0, F1, 0, 'liso', BLANCO);
  Q(dB0, dB1, hB, F1, 0, 'liso', BLANCO);
  Q(dB1, L, 0, F1, 0, 'liso', BLANCO);
  Q(0, L, F1, 6.22, 0, 'ladrillo', LADR);
  const hueco = (a, b, h, r) => {
    Q(a, b, 0, h, -r, 'liso', OSC);
    cuad(P(a, 0, 0), P(a, 0, -r), P(a, h, -r), P(a, h, 0), 'liso', 0xb9bab7);
    cuad(P(b, 0, -r), P(b, 0, 0), P(b, h, 0), P(b, h, -r), 'liso', 0xb9bab7);
    cuad(P(a, h, 0), P(b, h, 0), P(b, h, -r), P(a, h, -r), 'liso', 0x9c9d9a);
    cuad(P(a, 0.02, 0), P(b, 0.02, 0), P(b, 0.02, -r), P(a, 0.02, -r), 'concreto', 0x77746e);
  };
  hueco(dA0, dA1, hA, 0.4);
  hueco(dB0, dB1, hB, 0.35);
  // light plinth line
  B(1.65, 4.05, 0, 0.12, 0, 0.03, 'concreto', 0xb5b4af);
  B(5.2, 7.2, 0, 0.12, 0, 0.03, 'concreto', 0xb5b4af);

  // ---------- glazing ----------
  const vent = (u0, u1, y0, y1, xs, ys, g, col) => {
    Q(u0, u1, y0, y1, 0.025, 'vidrio', VID);
    B(u0, u0 + g, y0, y1, 0, 0.08, 'metal', col);
    B(u1 - g, u1, y0, y1, 0, 0.08, 'metal', col);
    B(u0 + g, u1 - g, y0, y0 + g, 0, 0.08, 'metal', col);
    B(u0 + g, u1 - g, y1 - g, y1, 0, 0.08, 'metal', col);
    for (const x of xs) B(x - g / 2, x + g / 2, y0 + g, y1 - g, 0, 0.07, 'metal', col);
    for (const y of ys) B(u0 + g, u1 - g, y - g / 2, y + g / 2, 0, 0.07, 'metal', col);
  };
  const reja = (u0, u1, y0, y1, nx, ny, o, w, col) => {
    for (let i = 0; i <= nx; i++) {
      const u = u0 + (u1 - u0) * i / nx;
      Q(u - w / 2, u + w / 2, y0, y1, o, 'metal', col);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      Q(u0, u1, y - w / 2, y + w / 2, o + 0.004, 'metal', col);
    }
  };
  // posters laid out in a regular grid just in front of the glass
  const afiches = (u0, u1, y0, y1, nx, ny, cols) => {
    const w = (u1 - u0) / nx, h = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const k = (i * 5 + j * 3 + i * j) % (cols.length + 1);
      if (k === cols.length) continue;
      Q(u0 + i * w + 0.03, u0 + (i + 1) * w - 0.03, y0 + j * h + 0.03,
        y0 + (j + 1) * h - 0.03, 0.04, 'liso', cols[k]);
    }
  };

  // upper left window
  vent(0.9, 4.02, 3.55, 5.2, [1.95, 3.0], [4.82], 0.07, MARCO);
  Q(1.3, 2.05, 3.98, 4.55, 0.085, 'liso', 0x9c5a50);
  Q(2.05, 3.6, 3.92, 4.5, 0.085, 'liso', 0xd5d3cf);
  for (let i = 0; i < 9; i++)
    Q(2.12 + i * 0.16, 2.24 + i * 0.16, 4.2, 4.44, 0.09, 'liso', i % 3 === 1 ? 0x4c6c93 : 0xb8463f);
  Q(2.15, 3.5, 4.0, 4.1, 0.09, 'liso', 0xb8463f);
  B(0.85, 4.07, 3.46, 3.55, 0, 0.12, 'concreto', 0xd2d2ce);

  // upper right window, white security bars
  vent(5.3, 7.7, 3.55, 5.12, [6.1, 6.9], [4.8], 0.07, 0xdadbd6);
  afiches(5.42, 7.58, 3.68, 4.7, 6, 1, [0x7fa3a5, 0xb9c4bf, 0x5f8a86, 0xc7b7a8]);
  reja(5.36, 7.64, 3.62, 5.05, 15, 4, 0.1, 0.022, 0xe6e6e0);
  B(5.25, 7.75, 3.46, 3.55, 0, 0.12, 'concreto', 0xd2d2ce);

  // lower left window
  vent(1.99, 3.8, 0.72, 2.25, [], [], 0.06, 0x3a3b3d);
  Q(2.18, 3.62, 1.2, 1.98, 0.04, 'liso', 0xb9c3c6);
  for (let i = 0; i < 6; i++) {
    Q(2.28 + i * 0.22, 2.38 + i * 0.22, 1.35, 1.78, 0.05, 'liso', i % 2 ? 0x8c5f50 : 0x50607a);
  }
  Q(2.25, 3.55, 1.84, 1.92, 0.05, 'liso', 0xa84c44);
  reja(2.05, 3.74, 0.78, 2.19, 12, 3, 0.09, 0.02, 0xd9dad6);
  B(1.94, 3.85, 0.65, 0.72, 0, 0.1, 'concreto', 0xd2d2ce);

  // lower right shop window
  vent(5.45, 6.87, 0.7, 2.25, [], [], 0.06, 0x3a3b3d);
  afiches(5.53, 6.79, 0.78, 2.17, 7, 6,
    [0xd8d6c8, 0x6f9fb8, 0xc9a24e, 0x3f6f8a, 0xe4e2dc, 0xa65a5a, 0x7c9a6a]);
  reja(5.51, 6.81, 0.76, 2.19, 9, 3, 0.09, 0.018, 0xd9dad6);
  B(5.41, 6.91, 0.63, 0.7, 0, 0.1, 'concreto', 0xd2d2ce);
  // poster board beside it
  B(6.92, 7.2, 0.8, 2.2, 0, 0.04, 'liso', 0xd9dde0);
  Q(6.95, 7.17, 1.55, 2.12, 0.046, 'liso', 0x8fb0c4);
  Q(6.95, 7.17, 0.9, 1.4, 0.046, 'liso', 0xc3a9a0);

  // ---------- doors ----------
  // left entrance: dark opening with barred leaf
  B(dA0 - 0.04, dA0 + 0.03, 0, hA, -0.05, 0.03, 'metal', 0x55575a);
  B(dA1 - 0.03, dA1 + 0.04, 0, hA, -0.05, 0.03, 'metal', 0x55575a);
  B(dA0 - 0.04, dA1 + 0.04, hA, hA + 0.06, -0.05, 0.03, 'metal', 0x55575a);
  reja(dA0 + 0.05, dA0 + 0.42, 0.06, hA - 0.05, 5, 4, -0.06, 0.022, 0xc6c8c6);
  Q(dA0 + 0.5, dA1 - 0.06, 0.05, hA - 0.05, -0.38, 'vidrio', 0x30383c);
  Q(0.72, 1.42, 2.22, 2.31, 0.01, 'liso', 0x55555a);
  // white sheet-metal door
  B(4.13, 5.1, 0, 2.15, 0, 0.05, 'metal', 0xc9cac7);
  B(4.2, 5.03, 0.03, 2.08, 0.05, 0.075, 'metal', 0xe6e7e4);
  for (let i = 1; i < 7; i++)
    Q(4.2 + i * 0.118, 4.212 + i * 0.118, 0.06, 2.05, 0.08, 'metal', 0xb4b6b4);
  B(4.9, 4.96, 1.0, 1.12, 0.075, 0.11, 'metal', 0x4a4a4a);
  // accessories shop door
  Q(dB0 + 0.06, dB1 - 0.06, 0.05, hB - 0.05, -0.33, 'vidrio', 0x3b4448);
  B(dB0 - 0.02, dB0 + 0.04, 0, hB, -0.05, 0.03, 'metal', 0x6a6c6e);
  B(dB1 - 0.04, dB1 + 0.02, 0, hB, -0.05, 0.03, 'metal', 0x6a6c6e);
  for (let j = 0; j < 4; j++)
    Q(dB0 + 0.1, dB0 + 0.34, 0.4 + j * 0.4, 0.7 + j * 0.4, -0.32, 'liso', j % 2 ? 0xb9a48c : 0x7d97a5);

  // ---------- white canvas fascias projecting above the windows ----------
  const marquesina = (u0, u1, y0, y1, s, round) => {
    const pts = round
      ? [[u0, -0.1], [u0, s], [u1 - 0.34, s], [u1 - 0.16, s - 0.06], [u1 - 0.04, s - 0.2], [u1, s - 0.36], [u1, -0.1]]
      : [[u0, -0.1], [u0, s], [u1, s], [u1, -0.1]];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      cuad(P(b[0], y0, b[1]), P(a[0], y0, a[1]), P(a[0], y1, a[1]), P(b[0], y1, b[1]), 'liso', LONA);
      if (b[0] - a[0] > 0.001) {
        cuad(P(a[0], y1, -0.1), P(b[0], y1, -0.1), P(b[0], y1, b[1]), P(a[0], y1, a[1]), 'liso', 0xc4c7c9);
        cuad(P(a[0], y0, a[1]), P(b[0], y0, b[1]), P(b[0], y0, -0.1), P(a[0], y0, -0.1), 'liso', 0x6b625c);
      }
    }
    // dark eave below and canvas battens
    B(u0 + 0.05, u1 - 0.12, y0 - 0.1, y0, 0, s - 0.18, 'liso', 0x5b4a42);
    B(u0, u1 - 0.36, y0, y0 + 0.05, s, s + 0.02, 'metal', 0xa9abab);
    B(u0, u1 - 0.36, y1 - 0.05, y1, s, s + 0.02, 'metal', 0xb9bbbb);
    for (let u = u0 + 0.8; u < u1 - 0.5; u += 0.8)
      Q(u, u + 0.015, y0 + 0.05, y1 - 0.05, s + 0.005, 'liso', 0xbfc3c6);
  };
  marquesina(0.06, 4.2, 5.36, 6.4, 0.5, true);
  marquesina(5.1, 8.12, 5.3, 6.36, 0.5, false);
  // ghost lettering left on the right canvas
  for (let i = 0; i < 7; i++)
    Q(6.05 + i * 0.22, 6.2 + i * 0.22, 5.82, 6.05, 0.507, 'liso', 0xc3c7cc);

  // ---------- lettering ----------
  const F = {
    A: 'ehhvhhh', B: 'uhhuhhu', C: 'ehggghe', D: 'uhhhhhu', E: 'vgguggv'.replace(' ', ''),
    I: 'e44444e', L: 'ggggggv', M: 'hrllhhh', O: 'ehhhhhe', Q: 'ehhhlid', R: 'uhhukih',
    S: 'fgge11u', T: 'v444444', U: 'hhhhhhe', Z: 'v1248gv', Y: 'hha4444',
    a: '00e1fhf', e: '00ehvge', r: '00mpggg', t: '88s8896', i: '40c444e',
    q: '00fhf11', u: '00hhhjd', '<': '05aka50', '>': '0ka5ak0', '+': '044v440'
  };
  const texto = (s, u0, u1, y0, y1, o, col) => {
    const w = (u1 - u0) / (s.length * 6 - 1), h = (y1 - y0) / 7;
    for (let k = 0; k < s.length; k++) {
      const g = F[s[k]];
      if (!g) continue;
      for (let r = 0; r < 7; r++) {
        const bits = parseInt(g[r], 32);
        let c = 0;
        while (c < 5) {
          if (bits & (16 >> c)) {
            let e = c;
            while (e < 5 && (bits & (16 >> e))) e++;
            const a = u0 + (k * 6 + c) * w;
            Q(a, a + (e - c) * w, y1 - (r + 1) * h, y1 - r * h, o, 'liso', col);
            c = e;
          } else c++;
        }
      }
    }
  };
  // Boutique Medias: red paint on white, below a small ledge
  B(4.08, 5.32, 3.34, 3.44, 0, 0.42, 'concreto', 0x8f918f);
  Q(4.22, 5.2, 3.2, 3.23, 0.012, 'liso', NEGRO);
  // beauty distributor sign
  B(5.42, 7.95, 2.42, 3.28, 0, 0.09, 'liso', 0x252344);
  cuad(P(6.5, 2.44, 0.096), P(5.95, 2.44, 0.096), P(6.3, 3.26, 0.096), P(6.85, 3.26, 0.096), 'liso', 0x44386e);
  // portrait: red hair and face
  Q(5.55, 6.12, 2.5, 3.08, 0.1, 'liso', 0x8c2b2e);
  Q(5.65, 6.02, 3.08, 3.2, 0.1, 'liso', 0x9c3432);
  Q(5.74, 5.98, 2.6, 2.98, 0.105, 'liso', 0xd3a490);
  Q(5.82, 5.92, 2.67, 2.71, 0.11, 'liso', 0xb02a35);
  texto('DISTRIBUIDORA', 6.72, 7.85, 2.93, 3.08, 0.1, 0xf0f0f2);
  texto('DE BELLEZA', 6.72, 7.6, 2.7, 2.85, 0.1, 0xf0f0f2);
  Q(6.72, 7.7, 2.56, 2.6, 0.1, 'liso', 0xb9669c);

  // vertical "accesorios" sign on the right pier
  B(8.02, 8.22, 0.55, 2.3, 0, 0.05, 'liso', 0x9ba4a8);
  const acc = 'ACCESORIOS';
  for (let i = 0; i < 10; i++)
    texto(acc[i], 8.07, 8.17, 2.12 - i * 0.165, 2.24 - i * 0.165, 0.056, 0x2f3438);

  // small wall lamps and conduit
  B(2.42, 2.54, 3.3, 3.46, 0, 0.16, 'metal', 0x4b4d50);
  B(0.38, 0.5, 3.85, 3.97, 0, 0.18, 'metal', 0xcfd0ce);
  B(4.5, 4.62, 3.95, 4.07, 0, 0.18, 'metal', 0xcfd0ce);
  Q(4.68, 4.71, 3.44, 5.9, 0.012, 'metal', 0x3a3431);

  // ---------- rear facade ----------
  for (let f = 0; f < 2; f++) {
    const y = f * 2.9;
    ventana('fondo', 0.9, 2.5, y + 1.0, y + 2.2, 12.9, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    ventana('fondo', 5.1, 6.7, y + 1.0, y + 2.2, 12.9, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }
  ventana('fondo', 3.4, 4.3, 3.9, 5.1, 12.9, { vidrio: VID, marco: MARCO });
  pano('fondo', 3.35, 4.25, 0, 2.1, 12.92, 'metal', 0x6d6f70);
}
