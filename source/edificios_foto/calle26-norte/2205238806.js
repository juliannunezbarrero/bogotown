export const medidas = { ancho: 65.1, fondo: 45.0, alto: 30.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.75, X1 = 64.45, Z1 = 42.85, ZB = 44.85, XB0 = 0.95, XB1 = 22.45;
  const PB = 3.9, H = 3.5, N = 7, YT = PB + H * N, TOP = 29.0;
  const NEGRO = 0x15171a, LINEA = 0x121417, REJ = 0x0c0d0f, LAMA = 0x4a4f55, BLANCO = 0xdfe3e1;
  const COL = (X1 - X0) / 40;
  const cx = c => X0 + c * COL;

  // box attached to a wall plane, projecting outwards
  const sale = (cara, a0, a1, y0, y1, p, out, mat, color) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const q0 = Math.min(p, p + s * out), q1 = Math.max(p, p + s * out);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, q0, q1, mat, color);
    else caja(q0, q1, y0, y1, a0, a1, mat, color);
  };
  const fuera = (cara, p, d) => p + ((cara === 'frente' || cara === 'izq') ? -d : d);

  // curtain wall: per storey two narrow bands plus a tall pane with louvres on top
  const muro = (cara, a0, a1, p, n, vents, tonos, banda, porPano) => {
    const w = (a1 - a0) / n, g = fuera(cara, p, 0.02);
    for (let j = 0; j < N; j++) {
      const y = PB + j * H;
      pano(cara, a0, a1, y, y + 1.68, g, 'vidrio', banda);
      if (porPano) {
        for (let i = 0; i < n; i++) {
          const k = (i * 7 + j * 5 + ((i * j) % 3)) % tonos.length;
          pano(cara, a0 + i * w, a0 + (i + 1) * w, y + 1.68, y + H, g, 'vidrio', tonos[k]);
        }
      } else pano(cara, a0, a1, y + 1.68, y + H, g, 'vidrio', tonos[j % tonos.length]);
      for (const d of [0, 0.84, 1.68]) sale(cara, a0, a1, y + d - 0.025, y + d + 0.025, p, 0.055, 'metal', LINEA);
      for (const v of vents) {
        const b0 = a0 + v[0] * w, b1 = a0 + (v[0] + v[1]) * w;
        sale(cara, b0, b1, y + H - 0.32, y + H - 0.02, p, 0.07, 'metal', REJ);
        for (const d of [0.27, 0.17, 0.07])
          sale(cara, b0 + 0.04, b1 - 0.04, y + H - d - 0.015, y + H - d + 0.015, p, 0.1, 'metal', LAMA);
      }
    }
    pano(cara, a0, a1, YT, TOP, g, 'vidrio', banda);
    sale(cara, a0, a1, YT - 0.025, YT + 0.025, p, 0.055, 'metal', LINEA);
    sale(cara, a0, a1, TOP - 0.06, TOP, p, 0.06, 'metal', 0x24272b);
    for (let i = 0; i <= n; i++) {
      const c = Math.min(a1 - 0.02, Math.max(a0 + 0.02, a0 + i * w));
      sale(cara, c - 0.02, c + 0.02, PB, TOP, p, 0.05, 'metal', LINEA);
    }
  };

  // ---------- massing ----------
  const ROOF = 28.55;
  caja(X0, X1, PB, ROOF, 0, Z1, 'liso', NEGRO);
  caja(XB0, XB1, 0, ROOF, Z1 - 0.1, ZB, 'liso', NEGRO);
  // parapets
  caja(X0, X1, ROOF, TOP, 0, 0.3, 'liso', NEGRO);
  caja(X0, X0 + 0.3, ROOF, TOP, 0.3, Z1, 'liso', NEGRO);
  caja(X1 - 0.3, X1, ROOF, TOP, 0.3, Z1, 'liso', NEGRO);
  caja(XB1, X1, ROOF, TOP, Z1 - 0.3, Z1, 'liso', NEGRO);
  caja(XB0, XB1, ROOF, TOP, ZB - 0.3, ZB, 'liso', NEGRO);
  caja(XB0, XB0 + 0.3, ROOF, TOP, Z1, ZB, 'liso', NEGRO);
  caja(XB1 - 0.3, XB1, ROOF, TOP, Z1, ZB, 'liso', NEGRO);
  // soffit over the recessed ground floor
  cuad([X0, PB - 0.01, 0], [X1, PB - 0.01, 0], [X1, PB - 0.01, Z1], [X0, PB - 0.01, Z1], 'liso', 0x1d1f22);

  // ground floor, split by the open entrance passage
  const ZF = 0.6, XS = 62.0, P0 = cx(23.2), P1 = cx(24.8), ZG = Z1 - 0.3;
  caja(X0 + 0.2, P0, 0, PB, ZF, ZG, 'liso', 0x1b1d20);
  caja(P1, XS, 0, PB, ZF, ZG, 'liso', 0x1b1d20);
  caja(XS, X1 - 0.1, 0, PB, ZF, 1.7, 'liso', 0x1b1d20);
  caja(P0, P1, 3.15, PB, ZF, 0.9, 'liso', NEGRO);
  aviso('frente', P0 + 0.75, P1 - 0.75, 3.3, 3.6, ZF - 0.03, 'OPTIMUS', {fondo: 0x2f5a48, tinta: 0xe8efe9});

  // ---------- curtain walls ----------
  const ventF = [[1, 1], [6, 2], [13, 2], [16, 2], [19, 2], [22, 2], [25, 2], [32, 2], [38, 1]];
  muro('frente', X0, X1, 0, 40, ventF, [0x3a4149, 0x363d45, 0x3e454d, 0x343a42, 0x3b424b], 0x30363d, true);
  const ventL = [[8, 1], [13, 2], [20, 1]];
  muro('der', 0, Z1, X1, 27, ventL, [0x23282e, 0x20252b, 0x272c33, 0x1f2329], 0x1d2126, true);
  muro('izq', 0, Z1, X0, 27, ventL, [0x2b3037, 0x282d34], 0x24292f, false);
  muro('fondo', XB1, X1, Z1, 26, [[4, 2], [10, 2], [16, 2], [24, 1]], [0x2b3037, 0x282d34], 0x24292f, false);
  muro('fondo', XB0, XB1, ZB, 13, [[1, 1], [6, 2]], [0x2b3037, 0x282d34], 0x24292f, false);
  pano('der', Z1, ZB, PB, TOP, XB1 + 0.02, 'vidrio', 0x24292f);
  pano('izq', Z1, ZB, PB, TOP, XB0 - 0.02, 'vidrio', 0x24292f);

  // ---------- shopfronts ----------
  // [col0, col1, type, header colour, text, ink, mullions]
  const locales = [
    [0.3, 2.2, 'v', 0x24272a, '', 0, 2],
    [2.2, 5.0, 'v', 0x2f8a57, 'fox', 0xffffff, 3],
    [5.0, 5.5, 'r'],
    [5.5, 8.4, 'v', 0x24272a, '', 0, 3],
    [8.4, 10.4, 'v', 0x4a3a86, 'cabify', 0xffffff, 2],
    [10.4, 11.4, 'b', 0x4a3a86],
    [11.4, 12.5, 'm', 0x4a3a86],
    [12.5, 13.0, 'r'],
    [13.0, 15.0, 'v', 0x1d3f94, 'Budget', 0xffffff, 2],
    [15.0, 16.1, 'v', 0x2a2d30, 'CAFE', 0xd8d8d8, 1],
    [16.1, 17.3, 'v', 0xd9e2ea, 'Alliance Trade', 0x1f4f9c, 2],
    [17.3, 17.7, 'r'],
    [17.7, 18.8, 'v', 0xc9d0c4, 'TOSTAO', 0x1c1c1c, 2],
    [18.8, 20.2, 'b', 0xdfe3e1],
    [20.2, 20.8, 'v', 0xcfd5d3, '', 0, 1],
    [20.8, 23.2, 'v', 0x111315, 'Executive', 0xffffff, 2],
    [24.8, 25.7, 'v', 0x8b9291, 'Disponible', 0x202325, 1],
    [25.7, 26.2, 'b', 0xdfe3e1],
    [26.2, 28.2, 'v', 0x3b4144, '', 0, 2],
    [28.2, 28.7, 'r'],
    [28.7, 30.2, 'v', 0xd5dbd8, '', 0, 1],
    [30.2, 38.2, 'v', 0x59674a, 'porvenir', 0xffffff, 7],
    [38.2, 39.85, 'b', 0xdfe3e1]
  ];
  for (const l of locales) {
    const a = cx(l[0]), b = cx(l[1]);
    if (l[2] === 'r') {
      pano('frente', a, b, 0, 3.65, ZF - 0.02, 'metal', 0x0f1012);
      for (let y = 0.3; y < 3.5; y += 0.4) caja(a + 0.05, b - 0.05, y, y + 0.06, ZF - 0.07, ZF, 'metal', 0x34383c);
      continue;
    }
    if (l[2] === 'v') {
      ventana('frente', a + 0.05, b - 0.05, 0.12, 2.95, ZF, {vidrio: 0x46525a, marco: 0x1a1c1e, nx: l[6], ny: 1});
    } else {
      pano('frente', a + 0.03, b - 0.03, 0.1, 2.97, ZF - 0.03, 'liso', l[2] === 'm' ? 0x4fb0a5 : BLANCO);
      if (l[2] === 'm') {
        pano('frente', a + 0.25, a + 1.0, 0.4, 1.7, ZF - 0.05, 'liso', 0xd9573f);
        pano('frente', a + 0.8, b - 0.2, 1.5, 2.6, ZF - 0.05, 'liso', 0xe7c25a);
      }
    }
    caja(a + 0.03, b - 0.03, 3.0, 3.65, ZF - 0.12, ZF, 'liso', l[3]);
    if (l[4] && l[4] !== 'porvenir')
      aviso('frente', a + 0.1, b - 0.1, 3.05, 3.6, ZF - 0.14, l[4], {fondo: l[3], tinta: l[5]});
  }
  // Porvenir sign
  aviso('frente', cx(30.4), cx(33.2), 3.03, 3.62, ZF - 0.14, 'porvenir', {fondo: 0x59674a, tinta: 0xffffff});
  aviso('frente', cx(35.2), cx(37.6), 3.12, 3.52, ZF - 0.14, 'Pensiones y Cesantías', {fondo: 0x59674a, tinta: 0xe6e9df});
  caja(cx(30.2) + 0.03, cx(38.2) - 0.03, 2.96, 3.02, ZF - 0.15, ZF, 'liso', 0xd9793a);
  pano('frente', cx(37.7), cx(38.15), 3.03, 3.62, ZF - 0.14, 'liso', 0xc9432f);
  // Executive green stripe and window lettering
  caja(cx(20.8) + 0.03, cx(23.2) - 0.03, 2.95, 3.01, ZF - 0.14, ZF, 'liso', 0x8fbf45);
  pano('frente', cx(20.9), cx(23.1), 0.75, 0.9, ZF - 0.08, 'liso', 0x8fbf45);
  aviso('frente', cx(21.1), cx(22.9), 1.15, 1.45, ZF - 0.08, 'Executive', {fondo: 0xc9d0cf, tinta: 0x2a2d30});
  // continuous dark fascia below the curtain wall
  caja(X0 + 0.05, X1 - 0.05, 3.66, PB, 0.25, ZF, 'liso', 0x101214);
  // passage jambs
  caja(P0 - 0.12, P0 + 0.06, 0, 3.66, ZF - 0.12, ZF + 0.1, 'metal', 0x111214);
  caja(P1 - 0.06, P1 + 0.12, 0, 3.66, ZF - 0.12, ZF + 0.1, 'metal', 0x111214);

  // ---------- right side ground floor: recessed gallery ----------
  ventana('der', 2.0, 4.4, 0.05, 2.9, XS, {vidrio: 0x3c474e, marco: 0x141618, nx: 2, ny: 1});
  rejilla(4.8, ZG - 0.4, 0.1, 3.3, 9, 1, (a0, a1, y0, y1, i) => {
    ventana('der', a0, a1, y0, y1, XS, {vidrio: i < 5 ? 0x9caeb0 : 0x55636a, marco: 0x17191b, nx: 3, ny: 1});
  }, {margenX: 0.12, margenY: 0});
  for (let i = 0; i < 6; i++) {
    const z = 8 + i * 6.8;
    caja(X1 - 0.75, X1 - 0.2, 0, PB, z, z + 0.55, 'liso', 0x17191b);
  }

  // ---------- left side and back ground floor ----------
  rejilla(1.2, ZG - 0.6, 0.6, 3.2, 8, 1, (a0, a1, y0, y1, i) => {
    if (i < 3) ventana('izq', a0, a1, 0.12, y1, X0 + 0.2, {vidrio: 0x46525a, marco: 0x1a1c1e, nx: 3, ny: 1});
    else pano('izq', a0, a1, y0, y1, X0 + 0.18, 'metal', 0x2a2d31);
  }, {margenX: 0.25, margenY: 0});
  rejilla(XB1 + 0.4, P0 - 0.3, 0.15, 3.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZG, {vidrio: 0x46525a, marco: 0x1a1c1e, nx: 3, ny: 1});
  }, {margenX: 0.2, margenY: 0});
  rejilla(P1 + 0.3, XS - 0.3, 0.15, 3.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZG, {vidrio: 0x46525a, marco: 0x1a1c1e, nx: 3, ny: 1});
  }, {margenX: 0.2, margenY: 0});
  rejilla(XB0 + 0.4, XB1 - 0.4, 0.2, 3.2, 4, 1, (a0, a1, y0, y1) => {
    pano('fondo', a0, a1, y0, y1, ZB + 0.02, 'metal', 0x33373b);
  }, {margenX: 0.3, margenY: 0});

  // ---------- entrance canopy ----------
  const M0 = cx(21.5), M1 = cx(26.2), YM = 4.55;
  caja(M0, M1, YM, 5.3, -1.42, 0, 'liso', 0x111315);
  caja(M0 - 0.03, M1 + 0.03, YM - 0.14, YM, -1.45, 0, 'liso', 0xe4e6e3);
  cuad([M0, YM - 0.15, -1.44], [M1, YM - 0.15, -1.44], [M1, YM - 0.15, 0], [M0, YM - 0.15, 0], 'liso', 0xd6d9d6);
  aviso('frente', M0 + 0.1, M0 + 2.95, YM + 0.05, 5.25, -1.45, 'OPTIMUS', {fondo: 0x111315, tinta: 0xffffff});
  aviso('frente', M0 + 3.05, M1 - 0.1, YM + 0.08, 5.15, -1.45, 'Av. Calle 26 Nº 96J 66', {fondo: 0x111315, tinta: 0xffffff});
  for (const c of [22.65, 25.25]) {
    const x = cx(c);
    cuad([x - 0.025, 5.28, -1.3], [x + 0.025, 5.28, -1.3], [x + 0.025, 7.5, -0.02], [x - 0.025, 7.5, -0.02], 'metal', 0x2a2d30);
    caja(x - 0.08, x + 0.08, 7.42, 7.58, -0.14, 0, 'metal', 0x1a1c1e);
  }

  // ---------- rooftop OPTIMUS sign at the right end of the front ----------
  const R0 = cx(34.1), R1 = cx(37.8), S0 = 27.95, S1 = 29.4, GR = 0x858d89;
  caja(R0 + 0.4, R1 - 0.4, S0, S1, -0.4, 0.05, 'metal', GR);
  caja(R0 + 0.17, R0 + 0.4, S0 + 0.15, S1 - 0.15, -0.4, 0.05, 'metal', GR);
  caja(R1 - 0.4, R1 - 0.17, S0 + 0.15, S1 - 0.15, -0.4, 0.05, 'metal', GR);
  caja(R0, R0 + 0.17, S0 + 0.4, S1 - 0.4, -0.4, 0.05, 'metal', GR);
  caja(R1 - 0.17, R1, S0 + 0.4, S1 - 0.4, -0.4, 0.05, 'metal', GR);
  aviso('frente', R0 + 0.4, R1 - 0.4, S0 + 0.12, S1 - 0.12, -0.43, 'OPTIMUS', {fondo: GR, tinta: 0xf4f6f4});

  // ---------- roof ----------
  techo(X0 + 0.3, X1 - 0.3, 0.3, Z1 - 0.3, ROOF + 0.03, 'concreto', 0x74777a);
  techo(XB0 + 0.3, XB1 - 0.3, Z1 - 0.3, ZB - 0.3, ROOF + 0.03, 'concreto', 0x74777a);
  caja(24, 40, ROOF, 30.9, 19, 27, 'concreto', 0x5d6165);
  techo(24.2, 39.8, 19.2, 26.8, 30.89, 'concreto', 0x7b7e80);
  pano('frente', 30.5, 31.5, ROOF + 0.05, 30.7, 18.97, 'metal', 0x3a3e42);
  for (let i = 0; i < 4; i++) {
    const x = 44 + i * 3.4;
    caja(x, x + 2.2, ROOF, 29.9, 21, 24.5, 'metal', 0x9a9fa2);
    caja(x + 0.4, x + 1.8, 29.9, 30.1, 21.6, 23.9, 'metal', 0x4b5054);
  }
  for (let i = 0; i < 3; i++) {
    const x = 9 + i * 4.2;
    caja(x, x + 2.6, ROOF, 29.7, 21, 25, 'metal', 0x9a9fa2);
  }
}
