export const medidas = { ancho: 27.9, fondo: 29.6, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The main facade is oblique to the lot: t = metres along it, d = depth inward from the lot line
  const C = 0.93258, S = 0.36100;
  const P = (t, d, y) => [C * t - S * d, y, S * t + C * d];
  const tAt = (x, d) => (x + S * d) / C;
  const BLANCO = 0xf1f2f2, ROJO = 0xb5292e, PANEL = 0xd6dadd, JUNTA = 0x969ca1;
  const CONC = 0xc6c7c5, GRIS = 0x8b9094, VID = 0x71847f, OSC = 0x34393b;
  const ZB = 29.5, XR = 27.65, XU = 24.15, XL = 0.18;

  const fq = (t0, t1, y0, y1, d, m, c) =>
    cuad(P(t0, d, y0), P(t1, d, y0), P(t1, d, y1), P(t0, d, y1), m, c);
  const obox = (t0, t1, y0, y1, d0, d1, m, c) => {
    fq(t0, t1, y0, y1, d0, m, c);
    cuad(P(t0, d1, y0), P(t0, d0, y0), P(t0, d0, y1), P(t0, d1, y1), m, c);
    cuad(P(t1, d0, y0), P(t1, d1, y0), P(t1, d1, y1), P(t1, d0, y1), m, c);
    cuad(P(t0, d0, y1), P(t1, d0, y1), P(t1, d1, y1), P(t0, d1, y1), m, c);
    cuad(P(t0, d1, y0), P(t1, d1, y0), P(t1, d0, y0), P(t0, d0, y0), m, c);
  };
  const forma = (pts, d, m, c) =>
    cuad(P(pts[0][0], d, pts[0][1]), P(pts[1][0], d, pts[1][1]), P(pts[2][0], d, pts[2][1]), P(pts[3][0], d, pts[3][1]), m, c);
  const disco = (t, y, r, d, c) => {
    const n = 16, q = [];
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n;
      q.push([t + r * Math.cos(a), y + r * Math.sin(a)]);
    }
    for (let i = 1; i + 2 < n; i += 2) forma([q[0], q[i], q[i + 1], q[i + 2]], d, 'liso', c);
  };
  // Plan outlines, [x, z]
  const curva = (x, d, L) => {
    const tq = tAt(x, d), q = P(tq, d, 0), r = [];
    const a = [x, q[2] + L], b = [q[0] + L * C, q[2] + L * S];
    for (let i = 0; i <= 8; i++) {
      const k = i / 8, u = 1 - k;
      r.push([u * u * a[0] + 2 * u * k * q[0] + k * k * b[0], u * u * a[1] + 2 * u * k * q[2] + k * k * b[1]]);
    }
    return r;
  };
  const prisma = (pts, y0, y1, m, col) => {
    for (let i = 0; i < pts.length; i++) {
      const c = col(i);
      if (c === null) continue;
      const a = pts[i], b = pts[(i + 1) % pts.length];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
  };
  const tapa = (pts, y, m, c) => {
    const v = i => [pts[i][0], y, pts[i][1]];
    for (let i = 1; i + 2 < pts.length; i += 2) cuad(v(0), v(i), v(i + 1), v(i + 2), m, c);
  };
  const esq = (x, d) => { const p = P(tAt(x, d), d, 0); return [p[0], p[2]]; };

  // ---------- GROUND FLOOR ----------
  const XG = 0.55, H1 = 2.65, H2 = 3.6;
  const baja = [esq(XG, 0.9), esq(XR, 0.9), [XR, ZB], [XG, ZB]];
  prisma(baja, 0, H1, 'liso', i => [OSC, CONC, CONC, BLANCO][i]);
  const tFin = tAt(XR, 0.6);
  obox(tAt(XG, 0.6), 1.4, 0, H1, 0.6, 0.95, 'liso', ROJO);
  obox(1.4, 1.65, 0, H1, 0.6, 0.95, 'liso', BLANCO);
  obox(6.1, 6.7, 0, H1, 0.6, 0.95, 'liso', BLANCO);
  obox(10.5, 10.7, 0, H1, 0.66, 0.95, 'metal', GRIS);
  obox(14.2, 14.7, 0, H1, 0.6, 0.95, 'liso', BLANCO);
  obox(18.9, 19.1, 0, H1, 0.66, 0.95, 'metal', GRIS);
  obox(23.2, 28.6, 0, H1, 0.6, 0.95, 'liso', BLANCO);
  obox(28.6, tFin, 0, H1, 0.6, 0.95, 'liso', ROJO);

  // Roller shutters
  const reja = (t0, t1) => {
    fq(t0, t1, 0, H1, 0.84, 'metal', 0x9da2a3);
    for (let i = 0; i < 24; i++) {
      const y = 0.32 + i * 0.096;
      fq(t0, t1, y, y + 0.035, 0.825, 'liso', 0x5d6365);
    }
    obox(t0, t1, 0, 0.24, 0.79, 0.86, 'metal', GRIS);
    obox(t0, t0 + 0.09, 0, H1, 0.72, 0.86, 'metal', GRIS);
    obox(t1 - 0.09, t1, 0, H1, 0.72, 0.86, 'metal', GRIS);
  };
  reja(6.7, 10.5); reja(10.7, 14.2); reja(14.7, 18.9); reja(19.1, 23.2);

  // Glazed entrance with half-rolled shutter
  fq(1.65, 6.1, 0, 2.25, 0.86, 'vidrio', 0x4d5a59);
  obox(1.65, 6.1, 2.2, H1, 0.7, 0.9, 'metal', 0x82868a);
  for (let i = 0; i < 5; i++) fq(1.65, 6.1, 2.24 + i * 0.08, 2.265 + i * 0.08, 0.685, 'liso', 0x4b4f53);
  obox(1.65, 1.77, 0, 2.2, 0.72, 0.88, 'metal', GRIS);
  obox(5.98, 6.1, 0, 2.2, 0.72, 0.88, 'metal', GRIS);
  obox(1.77, 5.98, 0, 0.1, 0.78, 0.88, 'liso', BLANCO);
  obox(1.77, 5.98, 2.12, 2.2, 0.78, 0.88, 'liso', BLANCO);
  const marcos = [2.6, 3.72, 3.84, 4.98];
  for (const t of marcos) obox(t, t + 0.09, 0.1, 2.12, 0.78, 0.88, 'liso', BLANCO);
  fq(1.77, 2.6, 0.1, 1.05, 0.85, 'liso', 0x939b9c);
  fq(5.07, 5.98, 0.1, 1.05, 0.85, 'liso', 0x939b9c);
  for (const t of [3.2, 4.45]) {
    disco(t, 1.52, 0.29, 0.845, 0x9bc52b);
    forma([[t - 0.13, 1.56], [t + 0.13, 1.56], [t + 0.03, 1.74], [t - 0.03, 1.74]], 0.835, 'liso', 0xd9a925);
    fq(t - 0.22, t + 0.22, 1.43, 1.5, 0.835, 'liso', 0xf4f7e6);
    fq(t - 0.42, t + 0.42, 1.04, 1.2, 0.845, 'liso', 0xcf3a3c);
    fq(t - 0.2, t + 0.2, 1.1, 1.14, 0.835, 'liso', BLANCO);
  }
  fq(4.12, 4.82, 0.24, 0.88, 0.845, 'liso', 0xf5f5f5);
  fq(4.2, 4.74, 0.74, 0.8, 0.835, 'liso', 0x33383b);
  fq(4.2, 4.44, 0.3, 0.5, 0.835, 'liso', 0x24282a);
  fq(4.5, 4.74, 0.3, 0.5, 0.835, 'liso', 0x24282a);

  // Graffiti on the white wall
  const G1 = 0.585, G2 = 0.57, G3 = 0.555;
  const cafe = 0xc98f68, negro = 0x2b2c33, azul = 0x35639b, verde = 0x9aaf43;
  forma([[23.38, 0.1], [24.98, 0.1], [24.85, 1.25], [23.45, 1.25]], G1, 'liso', negro);
  forma([[23.44, 0.15], [24.9, 0.15], [24.79, 1.2], [23.51, 1.2]], G2, 'liso', cafe);
  forma([[23.45, 1.2], [24.75, 1.2], [24.45, 2.0], [23.75, 2.0]], G1, 'liso', negro);
  forma([[23.54, 1.24], [24.66, 1.24], [24.4, 1.94], [23.8, 1.94]], G2, 'liso', cafe);
  fq(23.75, 24.5, 1.42, 1.48, G3, 'liso', negro);
  fq(23.7, 24.6, 0.65, 0.7, G3, 'liso', negro);
  forma([[25.1, 0.85], [26.0, 0.2], [27.45, 0.35], [26.9, 1.6]], G1, 'liso', azul);
  forma([[25.15, 1.1], [26.3, 0.9], [26.6, 1.75], [25.3, 1.65]], G1, 'liso', azul);
  const letras = [
    [[25.25, 1.05], [25.7, 0.9], [25.95, 1.5], [25.4, 1.55]],
    [[25.65, 0.6], [26.15, 0.35], [26.4, 1.0], [25.85, 1.15]],
    [[26.2, 0.4], [26.75, 0.4], [26.7, 0.85], [26.4, 0.95]],
    [[26.1, 1.15], [26.75, 0.95], [26.8, 1.45], [26.25, 1.6]]
  ];
  for (const l of letras) forma(l, G2, 'liso', 0xe9eddf);
  forma([[25.85, 1.55], [26.3, 1.5], [26.12, 1.95], [26.04, 1.95]], G2, 'liso', verde);
  forma([[26.85, 1.3], [27.0, 1.15], [27.65, 1.75], [27.5, 1.9]], G1, 'liso', negro);
  forma([[27.25, 1.95], [27.75, 1.45], [27.98, 2.12], [27.9, 2.2]], G2, 'liso', verde);
  disco(28.1, 2.28, 0.14, G2, azul);
  disco(25.3, 1.85, 0.12, G2, azul);

  // ---------- RED FASCIA ----------
  const rojo = curva(0.32, 0.3, 1.2);
  rojo.push(esq(XR, 0.3), [XR, ZB], [0.32, ZB]);
  prisma(rojo, H1, H2, 'liso', i => i === 9 ? CONC : (i === 10 ? CONC : ROJO));
  tapa(rojo, H1, 'liso', 0xa52a2e);
  for (let t = 3.4; t < 29; t += 2.45) fq(t, t + 0.02, H1, H2, 0.29, 'liso', 0x8d2025);
  for (const t of [7.4, 19.4, 27.6]) {
    obox(t, t + 0.45, 3.42, 3.5, 0.08, 0.32, 'metal', 0x33363a);
    fq(t + 0.05, t + 0.4, 3.39, 3.42, 0.12, 'liso', 0xfff0c8);
    cuad(P(t, 0.08, 3.415), P(t + 0.45, 0.08, 3.415), P(t + 0.45, 0.3, 3.415), P(t, 0.3, 3.415), 'liso', 0xfff0c8);
  }

  // D1 sign
  obox(12.75, 13.95, 2.42, 3.53, 0.06, 0.32, 'liso', 0xf3f3f3);
  fq(12.81, 13.89, 2.48, 3.47, 0.05, 'liso', 0xd3262d);
  forma([[12.95, 3.28], [13.12, 3.32], [13.22, 2.72], [13.08, 2.6]], 0.04, 'liso', 0xffffff);
  forma([[13.08, 2.6], [13.2, 2.76], [13.52, 2.92], [13.62, 2.8]], 0.04, 'liso', 0xffffff);
  forma([[13.62, 2.8], [13.48, 2.88], [13.44, 3.1], [13.62, 3.1]], 0.04, 'liso', 0xffffff);
  forma([[12.95, 3.28], [13.1, 3.16], [13.34, 3.2], [13.34, 3.36]], 0.04, 'liso', 0xffffff);
  disco(13.6, 3.22, 0.2, 0.035, 0xf0b72c);
  forma([[13.6, 3.08], [13.67, 3.08], [13.67, 3.37], [13.6, 3.37]], 0.025, 'liso', 0x2a5ca8);
  forma([[13.52, 3.27], [13.6, 3.29], [13.6, 3.37], [13.57, 3.35]], 0.025, 'liso', 0x2a5ca8);

  // ---------- UPPER FLOOR ----------
  const YT = 8.2, YR = 7.7, DU = 0.15;
  const alta = curva(XL, DU, 1.6);
  alta.push(esq(XU, DU), [XU, ZB], [XL, ZB]);
  prisma(alta, H2, YT, 'liso', i => i === 8 ? null : (i === 9 || i === 10 ? CONC : BLANCO));
  tapa(alta, H2, 'liso', 0xdfe0e0);
  tapa(alta, YR, 'concreto', 0x9b9c9a);
  // Parapet thickness
  const cx = 12.5, cz = 18;
  const dentro = alta.map(p => [p[0] + (cx - p[0]) * 0.02, p[1] + (cz - p[1]) * 0.02]);
  prisma(dentro, YR, YT, 'liso', () => 0xd4d5d4);
  for (let i = 0; i < alta.length; i++) {
    const j = (i + 1) % alta.length, a = alta[i], b = alta[j], c = dentro[j], e = dentro[i];
    cuad([a[0], YT, a[1]], [b[0], YT, b[1]], [c[0], YT, c[1]], [e[0], YT, e[1]], 'liso', 0xe4e5e5);
  }

  // White front with the long recessed display window
  const T2 = tAt(XL, DU) + 1.6, TE = tAt(XU, DU);
  const V0 = 1.92, V1 = 12.22, W0 = 4.4, W1 = 6.9, DV = 0.36;
  fq(T2, 12.45, H2, W0, DU, 'liso', BLANCO);
  fq(T2, 12.45, W1, YT, DU, 'liso', BLANCO);
  fq(T2, V0, W0, W1, DU, 'liso', BLANCO);
  fq(V1, 12.45, W0, W1, DU, 'liso', BLANCO);
  fq(12.45, TE, H2, YT, DU, 'liso', PANEL);
  cuad(P(V0, DU, W0), P(V1, DU, W0), P(V1, DV, W0), P(V0, DV, W0), 'liso', 0xc9cccc);
  cuad(P(V0, DU, W1), P(V1, DU, W1), P(V1, DV, W1), P(V0, DV, W1), 'liso', 0xb9bdbd);
  cuad(P(V0, DU, W0), P(V0, DV, W0), P(V0, DV, W1), P(V0, DU, W1), 'liso', 0xd5d8d8);
  cuad(P(V1, DU, W0), P(V1, DV, W0), P(V1, DV, W1), P(V1, DU, W1), 'liso', 0xd5d8d8);
  const np = 9, wp = (V1 - V0) / np;
  for (let i = 0; i < np; i++) {
    const a = V0 + i * wp;
    fq(a, a + wp, W0, W1, DV, 'vidrio', VID);
    if (i > 0) {
      fq(a - 0.012, a + 0.012, W0, W1, DV - 0.015, 'liso', 0x4c5b57);
      for (const y of [W0 + 0.3, W1 - 0.35]) {
        fq(a - 0.09, a - 0.04, y, y + 0.05, DV - 0.02, 'metal', 0xc8cccc);
        fq(a + 0.04, a + 0.09, y, y + 0.05, DV - 0.02, 'metal', 0xc8cccc);
      }
    }
  }
  obox(V0 - 0.03, V1 + 0.03, W0 - 0.07, W0, 0.08, DV, 'metal', 0xb4b8b9);
  obox(V0 - 0.03, V1 + 0.03, W1, W1 + 0.06, 0.1, DV, 'metal', 0x8d9395);

  // Banner on the glass
  fq(5.9, 9.7, 5.2, 6.02, 0.31, 'liso', 0xf3f5f4);
  forma([[6.1, 5.35], [7.3, 5.3], [7.2, 5.66], [6.2, 5.7]], 0.3, 'liso', 0xdfeae5);
  const texto = 'USO COMERCIO ZONAL';
  for (let i = 0; i < texto.length; i++) {
    if (texto[i] === ' ') continue;
    const p = P(5.98 + i * 0.135, 0.29, 0);
    aviso('frente', p[0], p[0] + 0.122, 5.76, 5.97, p[2], texto[i], { fondo: 0xf3f5f4, tinta: 0x2c3a4a });
  }

  // Projecting metal-panel volume: 10 x 4 modules
  const M0 = 12.45, M1 = TE, N0 = 3.55, N1 = 8.26;
  obox(M0, M1, N0, N1, 0.06, 0.4, 'liso', PANEL);
  for (let i = 1; i < 10; i++) {
    const t = M0 + (M1 - M0) * i / 10;
    fq(t - 0.014, t + 0.014, N0, N1, 0.045, 'liso', JUNTA);
  }
  for (let j = 1; j < 4; j++) {
    const y = N0 + (N1 - N0) * j / 4;
    fq(M0, M1, y - 0.018, y + 0.018, 0.04, 'liso', JUNTA);
  }

  // ---------- LOWER EXTENSION, RIGHT ----------
  const YE = 4.95;
  const ext = [esq(XU, DU), esq(XR, DU), [XR, ZB], [XU, ZB]];
  prisma(ext, H2, YE, 'liso', i => [BLANCO, CONC, CONC, null][i]);
  tapa(ext, H2, 'liso', 0xdfe0e0);
  tapa(ext, YE - 0.2, 'concreto', 0xa3a4a1);
  caja(XR - 0.2, XR, YE - 0.2, YE + 0.03, ext[1][1] + 0.1, ZB, 'liso', 0xd8d9d8);

  // ---------- RIGHT SIDE: blank wall with louvred window ----------
  ventana('der', 15.6, 17.2, 5.5, 6.5, XU, { vidrio: 0x8a8573, marco: 0xd0d1cf, nx: 2, ny: 1 });
  for (const z of [14.9, 17.2]) {
    pano('der', z, z + 0.7, 5.5, 6.5, XU + 0.03, 'metal', 0xb9bdbd);
    for (let i = 0; i < 7; i++) pano('der', z + 0.04, z + 0.66, 5.55 + i * 0.135, 5.6 + i * 0.135, XU + 0.045, 'liso', 0x62686a);
  }
  caja(XU - 0.02, XU + 0.12, 7.0, 7.12, 11.4, 12.3, 'metal', 0x8b9092);
  caja(XU - 0.02, XU + 0.1, YE - 0.2, 7.5, 24.5, 24.6, 'liso', 0xa9abaa);

  // ---------- LEFT SIDE (side street, inferred) ----------
  const zg = baja[0][1];
  pano('izq', zg, zg + 1.6, 0, H1, XG - 0.02, 'liso', ROJO);
  ventana('izq', 9, 17, W0 + 0.1, W1 - 0.1, XL, { vidrio: VID, marco: 0xb4b8b9, saliente: 0.04, nx: 7, ny: 1 });
  for (const z of [6, 11, 16]) {
    pano('izq', z, z + 3.4, 0, 2.5, XG - 0.03, 'metal', 0x9da2a3);
    for (let i = 0; i < 16; i++) pano('izq', z, z + 3.4, 0.15 + i * 0.145, 0.19 + i * 0.145, XG - 0.04, 'liso', 0x626869);
  }
  pano('izq', 24, 25.2, 0, 2.2, XG - 0.03, 'metal', 0x71777a);

  // ---------- BACK (inferred) ----------
  for (const x of [4, 10, 16]) {
    ventana('fondo', x, x + 2, 5.3, 6.4, ZB, { vidrio: 0x66736f, marco: 0xb4b8b9, saliente: 0.05, nx: 2, ny: 1 });
  }
  pano('fondo', 19, 20.2, 0, 2.2, ZB + 0.03, 'metal', 0x71777a);

  // ---------- ROOF ----------
  caja(15, 17.2, YR, 8.15, 20, 21.6, 'metal', 0xa7abac);
  caja(7, 8.6, YR, 8.1, 22, 23.4, 'metal', 0xa7abac);
  for (const z of [13, 17, 25]) techo(XL + 0.5, XU - 0.5, z, z + 0.06, YR + 0.02, 'liso', 0x7f8180);
}
