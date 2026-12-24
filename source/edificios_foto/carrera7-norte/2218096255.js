export const medidas = { ancho: 10.5, fondo: 39.3, alto: 7.46 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xa8afb4, MURO2 = 0xa2aaaf, JUNTA = 0x7f878c, CHAPA = 0xb4babd, CHAPA2 = 0x8f979b;
  const MARCO = 0xd3d7d8, PUERTA = 0xc2c8ce, OSCURO = 0x3c464b, LATERAL = 0x9b9d9b;
  const L = Math.sqrt(10.3 * 10.3 + 3.1 * 3.1);
  const ux = 10.3 / L, uz = -3.1 / L;
  const H = 7.4, HR = 6.5;

  // Oblique facade: s = distance along it, d = depth inward from the lot line
  const P = (s, y, d) => [Math.min(10.5, 0.2 + ux * s - uz * d), y, Math.max(0, 3.1 + uz * s + ux * d)];
  const plano = (s0, s1, y0, y1, d, m, c) =>
    cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c);
  const barra = (s0, s1, y0, y1, d0, d1, m, c, atras) => {
    plano(s0, s1, y0, y1, d0, m, c);
    cuad(P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), m, c);
    cuad(P(s1, y0, d0), P(s1, y0, d1), P(s1, y1, d1), P(s1, y1, d0), m, c);
    cuad(P(s0, y1, d0), P(s1, y1, d0), P(s1, y1, d1), P(s0, y1, d1), m, c);
    cuad(P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), m, c);
    if (atras) plano(s0, s1, y0, y1, d1, m, c);
  };
  const corrugado = (s0, s1, y0, y1, n) => {
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      const a = y0 + i * h, b = a + h / 2, c = a + h;
      cuad(P(s0, a, 0.2), P(s1, a, 0.2), P(s1, b, 0.12), P(s0, b, 0.12), 'metal', CHAPA2);
      cuad(P(s0, b, 0.12), P(s1, b, 0.12), P(s1, c, 0.2), P(s0, c, 0.2), 'metal', CHAPA);
    }
  };

  // ---------- Main facade masses ----------
  const A = 0.55, B = 10.0;
  plano(0, L, 0, HR, 0.3, 'liso', MURO2);
  barra(0, A, 0, 5.5, 0.05, 0.3, 'liso', MURO);
  barra(B, L, 0, 5.5, 0.05, 0.3, 'liso', MURO);
  barra(0, L, 5.5, H, 0.05, 0.3, 'liso', MURO, true);
  barra(0, L, H, H + 0.05, 0.02, 0.33, 'metal', 0x969da1, true);
  // recessed upper panel and its shadow groove
  barra(A, B, 4.15, 5.5, 0.18, 0.3, 'liso', MURO2);
  plano(A, B, 5.43, 5.5, 0.17, 'liso', 0x555d62);
  plano(A, A + 0.05, 4.15, 5.43, 0.17, 'liso', 0x687075);
  // panel joints
  for (let i = 1; i <= 6; i++) {
    const s = i * 1.65;
    plano(s - 0.015, s + 0.015, 5.5, H, 0.04, 'liso', JUNTA);
  }
  plano(5 * 1.65, L, 6.42, 6.44, 0.04, 'liso', 0x8f969a);
  plano(B, L, 4.14, 4.16, 0.04, 'liso', JUNTA);
  plano(B, L, 1.7, 1.72, 0.04, 'liso', JUNTA);

  // ---------- Corrugated cladding ----------
  corrugado(A, B, 3.2, 4.15, 10);
  corrugado(5.1, 6.2, 0, 3.2, 32);
  barra(A, B, 4.13, 4.18, 0.1, 0.3, 'metal', CHAPA);
  barra(A, B, 3.17, 3.22, 0.1, 0.3, 'metal', MARCO);
  barra(5.07, 5.13, 0, 3.17, 0.1, 0.3, 'metal', CHAPA);
  barra(6.17, 6.23, 0, 3.17, 0.1, 0.3, 'metal', CHAPA);

  // ---------- Left: metal gates with high windows, and door ----------
  plano(A, 5.1, 0, 3.2, 0.26, 'metal', PUERTA);
  const w = (3.65 - 0.62) / 4;
  for (let i = 0; i < 4; i++) {
    const a = 0.62 + i * w;
    plano(a, a + w, 2.32, 3.1, 0.24, 'vidrio', OSCURO);
    barra(a - 0.03, a + 0.03, 2.3, 3.17, 0.18, 0.26, 'metal', MARCO);
  }
  barra(A, 3.7, 2.27, 2.34, 0.18, 0.26, 'metal', MARCO);
  barra(A, 5.1, 3.08, 3.17, 0.18, 0.26, 'metal', MARCO);
  barra(3.64, 3.72, 0, 3.08, 0.17, 0.26, 'metal', MARCO);
  plano(2.12, 2.15, 0.05, 2.27, 0.25, 'metal', 0x858c92);
  plano(A, 5.1, 0, 0.08, 0.25, 'metal', 0x81888d);
  plano(4.42, 5.05, 2.25, 3.08, 0.24, 'vidrio', OSCURO);
  plano(4.6, 4.9, 2.29, 2.42, 0.23, 'liso', 0xd8dcda);
  barra(4.37, 4.43, 0, 3.08, 0.19, 0.26, 'metal', MARCO);
  barra(4.4, 5.1, 2.2, 2.26, 0.19, 0.26, 'metal', MARCO);
  barra(4.5, 4.54, 1.0, 1.2, 0.17, 0.26, 'metal', 0x60676b);

  // No-parking sign
  barra(3.74, 4.35, 2.2, 3.07, 0.14, 0.26, 'liso', 0xe4dcc5);
  const cs = 4.045, cy = 2.74, N = 16;
  const Q = (r, t) => P(cs + r * Math.cos(t), cy + r * Math.sin(t), 0.13);
  for (let i = 0; i < N; i++) {
    const t0 = i * 2 * Math.PI / N, t1 = (i + 1) * 2 * Math.PI / N;
    cuad(Q(0.19, t0), Q(0.25, t0), Q(0.25, t1), Q(0.19, t1), 'liso', 0xb3322b);
  }
  plano(cs - 0.08, cs - 0.04, cy - 0.13, cy + 0.13, 0.13, 'liso', 0x222222);
  plano(cs - 0.04, cs + 0.08, cy + 0.09, cy + 0.13, 0.13, 'liso', 0x222222);
  plano(cs - 0.04, cs + 0.08, cy - 0.02, cy + 0.02, 0.13, 'liso', 0x222222);
  plano(cs + 0.04, cs + 0.08, cy + 0.02, cy + 0.09, 0.13, 'liso', 0x222222);
  cuad(P(cs - 0.16, cy + 0.12, 0.12), P(cs - 0.12, cy + 0.16, 0.12),
       P(cs + 0.16, cy - 0.12, 0.12), P(cs + 0.12, cy - 0.16, 0.12), 'liso', 0xb3322b);
  plano(3.8, 4.29, 2.25, 2.42, 0.13, 'liso', 0x6b3a2c);

  // ---------- Right: large gridded window, 6 x 3 ----------
  const g0 = 6.23, g1 = 10.0, cw = (g1 - g0) / 6;
  const ys = [0.1, 1.12, 2.16, 3.17];
  plano(g0, g1, 0, 0.1, 0.2, 'concreto', 0x92938f);
  for (let i = 0; i < 6; i++) {
    const a = g0 + i * cw, b = a + cw;
    for (let j = 0; j < 3; j++) {
      let c = (i + j) % 2 ? 0xc6bc9d : 0xcdc4a8;
      if (i === 3 && j === 1) c = 0xaeb4a3;
      if (i === 3 && j === 0) c = 0x8b8172;
      if (i === 0 && j === 1) c = 0x57545e;
      if (j === 2) {
        plano(a, b, ys[2], 2.52, 0.25, 'vidrio', c);
        plano(a, b, 2.52, ys[3], 0.25, 'vidrio', 0x39443f);
      } else {
        plano(a, b, ys[j], ys[j + 1], 0.25, 'vidrio', c);
      }
      // security bars
      if (!(i === 0 && j === 1)) {
        for (let k = 1; k < 5; k++) {
          const s = a + k * cw / 5;
          plano(s - 0.008, s + 0.008, ys[j], ys[j + 1], 0.22, 'metal', 0xbcbba9);
        }
        const ym = j === 2 ? 2.52 : ys[j] + 0.3;
        plano(a, b, ym - 0.012, ym + 0.012, 0.215, 'metal', 0xc9c8b8);
      }
    }
  }
  for (let i = 0; i <= 6; i++) {
    const s = Math.min(g1 - 0.035, Math.max(g0 + 0.035, g0 + i * cw));
    barra(s - 0.03, s + 0.03, 0.08, 3.17, 0.15, 0.27, 'metal', MARCO);
  }
  for (let j = 0; j < 4; j++) {
    const y = Math.min(3.14, ys[j]);
    barra(g0, g1, y - 0.03, y + 0.03, 0.16, 0.27, 'metal', MARCO);
  }
  // blue stickers and small number plate
  plano(8.92, 9.18, 1.78, 1.94, 0.205, 'liso', 0x6d93ac);
  plano(8.72, 8.95, 1.32, 1.5, 0.205, 'liso', 0x8db4c8);
  plano(6.42, 6.62, 2.62, 2.77, 0.205, 'liso', 0x5a2d25);
  // small box at the right pilaster
  barra(9.82, 10.12, 2.98, 3.18, 0.02, 0.2, 'metal', 0xd5d9da);

  // ---------- Side walls (party walls) ----------
  const muro = (x0, z0, x1, z1, h0, h1, c) =>
    cuad([x0, 0, z0], [x1, 0, z1], [x1, h1, z1], [x0, h0, z0], 'concreto', c);
  const ZB = 39.2, HE = 6.2, HC = 7.2, XC = 7.3;
  muro(0.2, 3.1, 0, 11.6, HR, HR, MURO2);
  muro(0, 11.6, 4.5, 11.3, HR, HR, LATERAL);
  muro(4.5, 11.3, 3.6, ZB, HE, HE, LATERAL);
  muro(10.5, 0.3, 10.5, 10.9, HR, HR, MURO2);
  muro(10.5, 10.9, 10.5, ZB, HE, HE, LATERAL);
  // structural joints along the visible sides
  for (let i = 1; i < 7; i++) {
    const z = 10.9 + i * 4.04;
    pano('der', z - 0.03, z + 0.03, 0, HE, 10.5, 'liso', 0x7f8280);
  }

  // ---------- Back wall ----------
  muro(3.6, ZB, XC, ZB, HE, HC, LATERAL);
  muro(XC, ZB, 10.5, ZB, HC, HE, LATERAL);
  pano('fondo', 5.6, 8.8, 0, 3.3, ZB + 0.02, 'metal', 0x8c9499);
  for (let i = 1; i < 11; i++)
    pano('fondo', 5.6, 8.8, i * 0.3 - 0.015, i * 0.3 + 0.015, ZB + 0.03, 'metal', 0x70787d);
  for (let i = 0; i < 3; i++)
    ventana('fondo', 4.3 + i * 2, 5.8 + i * 2, 4.3, 5.2, ZB, { vidrio: 0x4b575c, marco: MARCO, nx: 3, ny: 1 });

  // ---------- Roofs ----------
  // front block: flat roof behind the parapet
  cuad(P(0, HR, 0.3), P(L, HR, 0.3), [10.5, HR, 10.9], [0, HR, 11.6], 'concreto', 0x8b8d8b);
  // rear nave: low gabled metal roof
  cuad([4.5, HE, 11.3], [XC, HC, 11.11], [XC, HC, ZB], [3.6, HE, ZB], 'metal', 0x9aa0a2);
  cuad([10.5, HE, 10.9], [XC, HC, 11.11], [XC, HC, ZB], [10.5, HE, ZB], 'metal', 0x9aa0a2);
  cuad([4.5, HE, 11.3], [XC, HE, 11.11], [XC, HC, 11.11], [4.5, HE + 0.01, 11.3], 'liso', LATERAL);
  cuad([XC, HE, 11.11], [10.5, HE, 10.9], [10.5, HE + 0.01, 10.9], [XC, HC, 11.11], 'liso', LATERAL);
  // ridge cap
  caja(XC - 0.15, XC + 0.15, HC - 0.06, HC + 0.04, 11.15, ZB, 'metal', 0x858c8f);
  // translucent roof sheets
  const yd = x => HE + (HC - HE) * (10.5 - x) / (10.5 - XC) + 0.02;
  const yi = x => HE + (HC - HE) * (x - 4.5) / (XC - 4.5) + 0.02;
  for (let i = 0; i < 5; i++) {
    const z = 14 + i * 5;
    cuad([7.8, yd(7.8), z], [10.0, yd(10.0), z], [10.0, yd(10.0), z + 0.9], [7.8, yd(7.8), z + 0.9], 'liso', 0xc9d0cc);
    // follow the slightly skewed left slope
    const xe = 4.5 - 0.9 * (z - 11.3) / (ZB - 11.3);
    const yl = x => HE + (HC - HE) * (x - xe) / (XC - xe) + 0.04;
    cuad([5.0, yl(5.0), z], [6.8, yl(6.8), z], [6.8, yl(6.8), z + 0.9], [5.0, yl(5.0), z + 0.9], 'liso', 0xc9d0cc);
  }
}
