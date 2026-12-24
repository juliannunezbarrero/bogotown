export const medidas = { ancho: 10, fondo: 43, alto: 20.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d2024, NEGRO2 = 0x26292d, NARANJA = 0xe8781c, BLANCO = 0xd9d8d3;
  const TURQ = 0x2f9fa6, TURQ2 = 0x6cc9c6, TURQ3 = 0x17606b, LADR = 0x96603f, GRIS = 0x8b8d8c;
  const W = 8.45, K = 5.2, H = 7.6, D = 15, ZB = 42.6;

  // ---------- drawing helpers for the painted murals (on planes z = const) ----------
  const arco = (cx, cy, r0, r1, a0, a1, n, z, col) => {
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', col);
    }
  };
  const linea = (x0, y0, x1, y1, w, z, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };
  const logoRana = (cx, cy, r, z) => {
    arco(cx, cy, 0.01, r, 0, Math.PI * 2, 14, z, 0x0c0f0d);
    arco(cx, cy, r * 0.86, r * 0.97, 0, Math.PI * 2, 14, z - 0.01, 0x6fae3a);
    arco(cx, cy + r * 0.18, 0.01, r * 0.36, 0, Math.PI * 2, 8, z - 0.01, 0x74b83c);
    arco(cx - r * 0.2, cy + r * 0.5, 0.01, r * 0.14, 0, Math.PI * 2, 6, z - 0.015, 0xd9e8b0);
    arco(cx + r * 0.2, cy + r * 0.5, 0.01, r * 0.14, 0, Math.PI * 2, 6, z - 0.015, 0xd9e8b0);
    aviso('frente', cx - r * 0.6, cx + r * 0.6, cy - r * 0.52, cy - r * 0.2, z - 0.02, 'KIKKER', {fondo: 0x0c0f0d, tinta: 0xf0f0e8});
  };

  // ---------- main volume ----------
  caja(0, W, 0, H, 0.5, D, 'liso', BLANCO);
  caja(0, K, 2.5, H, 0, 0.5, 'liso', NEGRO);
  caja(K, W, 0, H, 0, 0.5, 'liso', NEGRO);
  // ground floor of the bar, with a recessed door and shutter
  caja(0, 0.38, 0, 2.5, 0, 0.5, 'liso', NEGRO);
  caja(1.12, 2.02, 0, 2.5, 0, 0.5, 'liso', NEGRO);
  caja(0.38, 1.12, 2.02, 2.5, 0, 0.5, 'liso', NEGRO);
  caja(4.48, K, 0, 2.5, 0, 0.5, 'liso', NARANJA);
  caja(2.02, 4.48, 2.1, 2.5, 0, 0.5, 'liso', NARANJA);

  // pitched roof behind the parapet: ridge across the lot
  const zr = 9, yr = 8.8;
  inclinado(0, W, H, 0.5, yr, zr, 'metal', GRIS);
  inclinado(0, W, yr, zr, H, D, 'metal', GRIS);
  cuad([W, H, 0.5], [W, H, D], [W, yr, zr + 0.05], [W, yr, zr - 0.05], 'liso', BLANCO);
  cuad([0, H, 0.5], [0, H, D], [0, yr, zr + 0.05], [0, yr, zr - 0.05], 'ladrillo', LADR);
  // dark flashing along the gable
  cuad([W + 0.02, H, 0.5], [W + 0.02, yr, zr], [W + 0.02, yr - 0.1, zr], [W + 0.02, H - 0.1, 0.5], 'liso', 0x55534f);
  cuad([W + 0.02, yr, zr], [W + 0.02, H, D], [W + 0.02, H - 0.1, D], [W + 0.02, yr - 0.1, zr], 'liso', 0x55534f);
  // parapets
  caja(0, K, H, H + 0.12, 0, 0.3, 'liso', 0x2c2f33);
  caja(K, W, H - 0.02, H + 0.04, 0, 0.3, 'liso', 0x34363a);
  caja(K - 0.03, K + 0.03, 0, H, -0.05, 0.05, 'liso', 0x0f1113);

  // ---------- left side: white return and exposed brick ----------
  pano('izq', 0, 1.3, 0, H, -0.01, 'liso', BLANCO);
  pano('izq', 1.3, D, 0, 4.2, -0.01, 'ladrillo', 0xb39c74);
  pano('izq', 1.3, D, 4.2, H, -0.01, 'ladrillo', LADR);
  pano('izq', 1.3, D, 4.12, 4.28, -0.02, 'concreto', 0x9a9488);
  pano('izq', 6.9, 7.15, 4.28, H, -0.02, 'concreto', 0x9a9488);

  // ---------- right side: white party wall with small high windows ----------
  pano('der', 0, 0.5, 0, H, W + 0.01, 'liso', BLANCO);
  ventana('der', 4.2, 5.7, 4.6, 5.05, W, {vidrio: 0x2a3034, marco: 0x5b5a56, grosor: 0.05, nx: 3});
  ventana('der', 9.6, 11.4, 4.6, 5.05, W, {vidrio: 0x2a3034, marco: 0x5b5a56, grosor: 0.05, nx: 4});
  pano('der', 0.5, D, 0, 0.35, W + 0.012, 'concreto', 0xa7a5a0);

  // ---------- bar: ground floor ----------
  pano('frente', 0.38, 1.12, 0, 2.02, 0.48, 'liso', 0x0b0c0d);
  caja(0.38, 0.43, 0, 2.02, 0.1, 0.5, 'metal', 0x2f3032);
  caja(1.07, 1.12, 0, 2.02, 0.1, 0.5, 'metal', 0x2f3032);
  caja(0.43, 1.07, 1.98, 2.02, 0.1, 0.5, 'metal', 0x3c3a37);
  cuad([0.45, 0.03, 0.46], [0.45, 1.95, 0.46], [0.68, 1.95, 0.2], [0.68, 0.03, 0.2], 'metal', 0x37302b);
  pano('frente', 0.44, 1.1, 2.06, 2.33, -0.01, 'liso', 0x5a4a3c);
  linea(0.5, 2.12, 0.72, 2.28, 0.03, -0.02, 0x1a1513);
  linea(0.72, 2.12, 0.9, 2.28, 0.03, -0.02, 0x1a1513);
  linea(0.9, 2.28, 1.05, 2.12, 0.03, -0.02, 0x1a1513);
  ventana('frente', 1.35, 1.7, 2.18, 2.4, 0, {vidrio: 0x15181a, marco: 0x333333, grosor: 0.03, saliente: 0.03});
  // electricity / gas grille
  caja(0.04, 0.3, 0.2, 0.62, -0.04, 0.02, 'metal', 0x4b4d4d);
  for (let i = 0; i < 4; i++) pano('frente', 0.07, 0.27, 0.26 + i * 0.09, 0.29 + i * 0.09, -0.05, 'liso', 0x191a1b);
  // menu poster
  caja(1.2, 1.92, 0.7, 2.05, -0.05, 0.02, 'liso', 0x111614);
  aviso('frente', 1.25, 1.87, 1.78, 1.99, -0.06, 'KIKKER', {fondo: 0x111614, tinta: 0x8fd050});
  aviso('frente', 1.25, 1.87, 1.52, 1.72, -0.06, 'EVENTOS', {fondo: 0x111614, tinta: 0x7ac943});
  aviso('frente', 1.25, 1.87, 1.32, 1.46, -0.06, 'Cumpleaños, Despedidas', {fondo: 0x111614, tinta: 0xe8e8e8});
  aviso('frente', 1.25, 1.87, 1.12, 1.26, -0.06, 'Reservas', {fondo: 0x111614, tinta: 0xe8e8e8});
  pano('frente', 1.24, 1.55, 0.74, 1.02, -0.06, 'liso', 0xa8713f);
  pano('frente', 1.57, 1.88, 0.74, 1.02, -0.06, 'liso', 0x8a4a35);
  // red lamp
  caja(1.8, 1.94, 2.12, 2.42, -0.14, 0, 'liso', 0x8c1f22);

  // roller shutter
  pano('frente', 2.02, 4.48, 0, 2.1, 0.14, 'metal', 0x24272a);
  for (let i = 0; i < 17; i++) pano('frente', 2.08, 4.42, 0.08 + i * 0.12, 0.105 + i * 0.12, 0.125, 'liso', 0x3b3f43);
  caja(2.02, 2.08, 0, 2.1, 0.06, 0.2, 'metal', 0x1b1d1f);
  caja(4.42, 4.48, 0, 2.1, 0.06, 0.2, 'metal', 0x1b1d1f);
  // shutter graffiti
  const G = 0xa7ac3c, zg = 0.11;
  const trazos = [
    [3.1,1.35,3.2,1.9],[3.2,1.9,3.3,1.4],[3.45,1.4,3.55,1.9],[3.55,1.9,3.68,1.35],
    [3.1,1.35,3.68,1.35],[3.05,1.2,3.75,1.2],[3.1,1.05,3.7,1.05],[3.1,1.35,3.05,0.95],[3.68,1.35,3.75,0.95],
    [2.8,1.25,3.05,1.1],[2.75,1.0,3.05,0.95],[2.8,0.7,3.1,0.8],[3.75,1.1,4.05,1.3],[3.75,0.95,4.1,1.0],
    [3.05,0.95,3.2,0.45],[3.75,0.95,3.6,0.45],[3.2,0.45,3.6,0.45],[3.25,0.75,3.35,0.6],[3.45,0.6,3.55,0.75]
  ];
  for (const t of trazos) linea(t[0], t[1], t[2], t[3], 0.035, zg, G);
  arco(4.0, 0.55, 0.29, 0.325, 0, Math.PI * 2, 16, zg, G);
  linea(3.88, 0.62, 4.0, 0.62, 0.03, zg, G);
  linea(3.94, 0.56, 3.94, 0.68, 0.03, zg, G);
  arco(4.02, 0.5, 0.1, 0.13, Math.PI, Math.PI * 2, 6, zg, G);
  const P = 0x9aa0a2;
  for (let i = 0; i < 5; i++) {
    arco(2.32, 0.5 + i * 0.32, 0.09, 0.12, 0, Math.PI * 2, 8, zg, P);
    linea(2.2, 0.38 + i * 0.32, 2.48, 0.6 + i * 0.32, 0.025, zg, P);
  }
  linea(2.62, 1.5, 2.62, 1.85, 0.03, zg, P);
  linea(2.62, 1.85, 2.76, 1.68, 0.03, zg, P);
  linea(2.76, 1.68, 2.62, 1.5, 0.03, zg, P);
  linea(2.84, 1.5, 2.84, 1.85, 0.03, zg, P);
  linea(2.98, 1.5, 2.98, 1.85, 0.03, zg, P);
  linea(2.84, 1.68, 2.98, 1.68, 0.03, zg, P);
  // black tags on the orange pier
  for (const y of [0.75, 1.45]) {
    linea(4.6, y, 4.78, y + 0.22, 0.03, -0.01, 0x17110d);
    linea(4.78, y + 0.22, 4.84, y, 0.03, -0.01, 0x17110d);
    linea(4.84, y, 5.02, y + 0.2, 0.03, -0.01, 0x17110d);
    linea(4.58, y + 0.1, 5.08, y + 0.1, 0.03, -0.01, 0x17110d);
    linea(4.82, y - 0.2, 4.87, y + 0.42, 0.025, -0.01, 0x17110d);
  }

  // projecting sign band
  caja(0, 1.97, 2.5, 3.44, -0.45, 0, 'liso', 0x15171a);
  caja(1.97, K, 2.5, 3.44, -0.45, 0, 'liso', NARANJA);
  caja(0, K, 3.44, 3.52, -0.48, 0, 'metal', 0x3a3a3a);
  logoRana(0.37, 2.98, 0.33, -0.46);
  aviso('frente', 0.85, 1.75, 2.99, 3.27, -0.46, 'BAR', {fondo: 0x15171a, tinta: 0xc9c9c4});
  aviso('frente', 0.73, 1.93, 2.67, 2.96, -0.46, 'BOLIVANA', {fondo: 0x15171a, tinta: 0xc9c9c4});
  linea(1.7, 3.4, 1.93, 3.1, 0.025, -0.465, 0x6fae3a);
  linea(0.04, 2.8, 0.2, 2.54, 0.025, -0.465, 0x6fae3a);
  caja(3.15, 3.35, 2.38, 2.5, -0.25, 0, 'metal', 0x222222);

  // ---------- bar: second floor, projecting window strip ----------
  caja(0.08, 5.1, 3.52, 4.52, -0.22, 0, 'liso', 0x2a2d30);
  const zv = -0.22, y0 = 3.58, y1 = 4.46;
  const vs = [[0.13, 1.18, 3], [1.22, 1.92, 1], [1.96, 2.18, 1], [2.22, 3.18, 2], [3.22, 4.0, 1], [4.04, 5.05, 2]];
  for (const v of vs) ventana('frente', v[0], v[1], y0, y1, zv, {vidrio: 0x2b3438, marco: 0x8e9291, grosor: 0.04, saliente: 0.05, nx: v[2]});
  // posters and boards behind the panes
  pano('frente', 0.36, 0.8, 3.64, 4.4, zv - 0.02, 'liso', 0xb08a35);
  aviso('frente', 0.4, 0.76, 4.16, 4.36, zv - 0.03, 'OPEN', {fondo: 0xd2c9a5, tinta: 0x234a7a});
  logoRana(1.57, 4.03, 0.32, zv - 0.03);
  logoRana(3.61, 4.03, 0.35, zv - 0.03);
  pano('frente', 4.1, 4.75, 3.9, 4.15, zv - 0.02, 'liso', 0x8f7657);
  pano('frente', 4.08, 4.78, 3.62, 3.88, zv - 0.02, 'liso', 0xb9bbb8);
  for (let i = 0; i < 5; i++) linea(2.28, 3.64 + i * 0.08, 3.1, 3.72 + i * 0.16, 0.05, zv - 0.02, i % 2 ? TURQ2 : TURQ);
  // white security bars
  const barras = (a, b, n) => {
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.012, x + 0.012, y0, y1, zv - 0.07, 'metal', 0xc9ccca);
    }
    for (const y of [3.75, 4.28]) pano('frente', a, b, y, y + 0.025, zv - 0.07, 'metal', 0xc9ccca);
  };
  barras(0.15, 1.16, 8);
  barras(1.96, 3.16, 8);
  barras(4.06, 5.03, 6);

  // ---------- bar: painted mural, third-floor wall ----------
  const zm = -0.012;
  // creature body and fins, turquoise on black
  arco(2.75, 4.5, 0.75, 1.0, 0.1, Math.PI - 0.1, 14, zm, TURQ);
  arco(2.75, 4.5, 0.5, 0.75, 0.1, Math.PI - 0.1, 14, zm, TURQ3);
  arco(2.75, 4.5, 1.0, 1.06, 0.1, Math.PI - 0.1, 14, zm, TURQ2);
  arco(2.95, 4.95, 0.01, 0.13, 0, Math.PI * 2, 8, zm - 0.01, 0xd8e6dc);
  arco(2.95, 4.95, 0.01, 0.06, 0, Math.PI * 2, 6, zm - 0.02, 0x101314);
  for (let i = 0; i < 6; i++) {
    linea(4.35 + i * 0.05, 4.62 + i * 0.12, 5.12, 4.75 + i * 0.24, 0.09, zm, i % 2 ? TURQ2 : TURQ);
    linea(0.06, 4.65 + i * 0.1, 0.75 - i * 0.09, 4.7 + i * 0.17, 0.08, zm, i % 2 ? TURQ : TURQ3);
  }
  cuad([0.02, 5.6, zm], [0.02, 6.15, zm], [0.6, 6.15, zm], [0.15, 5.6, zm], 'liso', TURQ);
  cuad([4.6, 5.5, zm], [5.15, 6.1, zm], [5.15, 5.4, zm], [4.9, 5.2, zm], 'liso', TURQ2);
  arco(1.5, 5.2, 0.42, 0.52, 0.4, 2.8, 8, zm, TURQ3);
  arco(3.95, 5.4, 0.3, 0.4, 0.2, 2.6, 8, zm, TURQ);

  // third-floor window strip
  pano('frente', 0.12, 5.08, 6.18, 7.26, -0.01, 'liso', 0x55595a);
  rejilla(0.16, 5.04, 6.22, 7.22, 4, 1, (a0, a1, b0, b1) => {
    ventana('frente', a0, a1, b0, b1, -0.01, {vidrio: 0x7c8788, marco: 0xa3a7a5, grosor: 0.05, nx: 2});
  }, {margenX: 0.04, margenY: 0.02});

  // ---------- right bay: tattoo studio, black with turquoise mural ----------
  ventana('frente', K + 0.18, W - 0.15, 6.22, 7.2, 0, {vidrio: 0x5f696c, marco: 0x82878a, grosor: 0.05, nx: 4});
  pano('frente', K + 0.14, W - 0.1, 6.12, 6.2, -0.02, 'metal', 0x4a4d50);
  pano('frente', K + 0.25, K + 0.75, 7.32, 7.5, -0.01, 'liso', 0x9b8462);
  // corrugated lower cladding
  pano('frente', K + 0.06, W - 0.03, 0.05, 3.62, -0.01, 'metal', 0x1b2427);
  for (let i = 0; i < 20; i++) {
    const x = K + 0.14 + i * 0.158;
    pano('frente', x, x + 0.03, 0.05, 3.62, -0.02, 'liso', 0x2d383b);
  }
  caja(K + 0.03, W, 3.6, 3.68, -0.05, 0, 'metal', 0x303437);
  const cx = K + 1.68, zt = -0.035;
  // crescent and winged emblem
  arco(cx, 6.35, 0.75, 1.02, Math.PI + 0.45, Math.PI * 2 - 0.45, 10, zt, TURQ2);
  arco(cx, 6.35, 0.62, 0.75, Math.PI + 0.7, Math.PI * 2 - 0.7, 8, zt, TURQ3);
  for (const s of [-1, 1]) {
    cuad([cx, 4.72, zt], [cx + s * 0.55, 5.28, zt], [cx + s * 0.3, 4.86, zt], [cx, 4.55, zt], 'liso', 0xd5dedb);
    cuad([cx, 5.0, zt], [cx + s * 0.14, 5.25, zt], [cx + s * 0.1, 4.95, zt], [cx, 4.8, zt], 'liso', 0xd5dedb);
  }
  // SANTS ring logo
  arco(cx, 3.85, 0.56, 0.68, 0, Math.PI * 2, 20, -0.06, TURQ2);
  arco(cx, 3.85, 0.01, 0.56, 0, Math.PI * 2, 16, -0.055, 0x121517);
  aviso('frente', cx - 0.43, cx + 0.43, 3.8, 4.06, -0.065, 'SANTS', {fondo: 0x121517, tinta: 0xf2f2f2});
  aviso('frente', cx - 0.3, cx + 0.3, 3.6, 3.74, -0.065, 'TATTOO', {fondo: 0x121517, tinta: 0xbfd8d6});
  // tentacles
  arco(K + 1.75, 5.3, 1.45, 1.62, Math.PI, Math.PI + 0.95, 9, zt, TURQ);
  arco(K + 1.55, 5.3, 1.45, 1.6, Math.PI * 2 - 0.95, Math.PI * 2, 9, zt, TURQ);
  linea(K + 0.15, 3.5, K + 1.2, 2.5, 0.24, zt, TURQ);
  linea(K + 0.12, 2.75, K + 0.85, 2.2, 0.16, zt, TURQ2);
  linea(W - 0.2, 3.4, K + 2.2, 2.5, 0.22, zt, TURQ);
  for (let i = 0; i < 4; i++) linea(W - 0.75, 2.65, W - 0.3 - i * 0.12, 2.6 + i * 0.13, 0.05, zt - 0.01, TURQ2);
  // skull-like octopus face
  arco(cx, 1.45, 0.75, 1.05, 0, Math.PI * 2, 20, zt, TURQ);
  arco(cx, 1.45, 0.01, 0.75, 0, Math.PI * 2, 16, zt, TURQ3);
  arco(cx, 1.45, 1.05, 1.12, 0.3, Math.PI - 0.3, 12, zt, TURQ2);
  for (const s of [-1, 1]) {
    arco(cx + s * 0.36, 1.72, 0.01, 0.25, 0, Math.PI * 2, 10, zt - 0.01, 0x0d1b2b);
    arco(cx + s * 0.36, 1.72, 0.25, 0.31, 0, Math.PI * 2, 10, zt - 0.01, TURQ2);
    arco(cx + s * 1.18, 0.62, 0.2, 0.34, 0, Math.PI * 1.6, 9, zt - 0.01, TURQ);
  }
  arco(cx, 1.3, 0.4, 0.5, Math.PI + 0.3, Math.PI * 2 - 0.3, 8, zt - 0.01, TURQ2);
  arco(cx, 1.3, 0.22, 0.3, Math.PI + 0.3, Math.PI * 2 - 0.3, 8, zt - 0.01, 0x0d1b2b);
  aviso('frente', cx - 0.45, cx + 0.45, 0.16, 0.38, zt - 0.02, 'SANTS', {fondo: 0x16282c, tinta: 0x8fdad6});

  // ---------- rear wall of the main volume ----------
  ventana('fondo', 1.2, 3.2, 5.7, 6.8, D, {vidrio: 0x4d5a60, marco: 0x777a78, nx: 3});
  ventana('fondo', 5.0, 7.0, 5.7, 6.8, D, {vidrio: 0x4d5a60, marco: 0x777a78, nx: 3});

  // ---------- low rear shed ----------
  const HS = 4.0, RS = 4.9, xm = W / 2;
  caja(0, 8.4, 0, HS, D, ZB, 'concreto', 0xc4c1b8);
  pano('izq', D, ZB, 0, HS, -0.01, 'ladrillo', 0xb39c74);
  pano('izq', D, ZB, HS - 0.2, HS, -0.02, 'concreto', 0x958f84);
  for (let z = D + 4; z < ZB; z += 4.5) pano('izq', z, z + 0.25, 0, HS, -0.02, 'concreto', 0x9d978b);
  cuad([0, HS, D], [0, HS, ZB], [xm, RS, ZB], [xm, RS, D], 'metal', 0x92948f);
  cuad([8.4, HS, D], [8.4, HS, ZB], [xm, RS, ZB], [xm, RS, D], 'metal', 0x9a9c97);
  cuad([0, HS, ZB], [8.4, HS, ZB], [xm + 0.05, RS, ZB], [xm - 0.05, RS, ZB], 'concreto', 0xb5b1a7);
  for (let i = 0; i < 5; i++) {
    const z = D + 2 + i * 5;
    ventana('der', z, z + 2.4, 2.7, 3.5, 8.4, {vidrio: 0x4d5a60, marco: 0x6d706e, grosor: 0.05, nx: 4});
  }
  ventana('fondo', 0.9, 2.7, 2.2, 3.3, ZB, {vidrio: 0x4d5a60, marco: 0x6d706e, nx: 3});
  pano('fondo', 4.2, 7.2, 0, 3.1, ZB + 0.01, 'metal', 0x6a6e70);
  // tall dark flues over the shed
  for (const z of [20, 27]) {
    caja(6.2, 6.42, HS, 10.2, z, z + 0.22, 'metal', 0x34373a);
    caja(6.12, 6.5, 10.2, 10.32, z - 0.08, z + 0.3, 'metal', 0x2b2d30);
  }

  // ---------- rooftop billboard on its steel mast ----------
  const px = 4.9, pz = 10, ACERO = 0x6d7475, zA = 4, zB = 15, xA = 4.0, xB = 7.6;
  const xp = z => xA + (xB - xA) * (z - zA) / (zB - zA);
  caja(px - 0.32, px + 0.32, H, 15.1, pz - 0.32, pz + 0.32, 'metal', ACERO);
  caja(px - 0.55, px + 0.55, H, 9.1, pz - 0.55, pz + 0.55, 'concreto', 0x8f8d87);
  // ladder on the mast
  caja(px + 0.32, px + 0.38, 9.1, 15, pz - 0.25, pz - 0.2, 'metal', 0x4c5152);
  caja(px + 0.32, px + 0.38, 9.1, 15, pz + 0.2, pz + 0.25, 'metal', 0x4c5152);
  for (let i = 0; i < 14; i++) caja(px + 0.32, px + 0.37, 9.4 + i * 0.4, 9.44 + i * 0.4, pz - 0.2, pz + 0.2, 'metal', 0x4c5152);
  // main spine and lower chord
  caja(px - 0.18, px + 0.18, 14.75, 15.1, zA, zB, 'metal', ACERO);
  caja(px - 0.08, px + 0.08, 13.9, 14.05, zA + 2, zB - 1, 'metal', ACERO);
  for (let i = 0; i <= 10; i++) {
    const z = zA + 0.05 + (zB - zA - 0.1) * i / 10, x = xp(z);
    // cross arm, post and brace
    caja(Math.min(px, x) - 0.35, Math.max(px, x) + 0.3, 14.95, 15.05, z - 0.04, z + 0.04, 'metal', ACERO);
    caja(x - 0.2, x - 0.1, 14.95, 20, z - 0.05, z + 0.05, 'metal', ACERO);
    cuad([x - 1.3, 15, z - 0.04], [x - 1.3, 15, z + 0.04], [x - 0.15, 18.6, z + 0.04], [x - 0.15, 18.6, z - 0.04], 'metal', ACERO);
    caja(Math.min(x - 1.35, px), Math.max(x - 0.1, px), 15.0, 15.06, z - 0.03, z + 0.03, 'metal', ACERO);
    if (i < 10 && i > 1) {
      const z2 = zA + 0.05 + (zB - zA - 0.1) * (i + 1) / 10, s = i % 2;
      if (z2 <= zB - 1) cuad([px, s ? 13.95 : 14.9, z], [px, s ? 14.03 : 14.98, z], [px, s ? 14.98 : 14.03, z2], [px, s ? 14.9 : 13.95, z2], 'metal', ACERO);
    }
  }
  // rails joining the posts
  for (const y of [15.2, 16.8, 18.4, 19.8]) {
    cuad([xA - 0.12, y, zA], [xA - 0.12, y + 0.1, zA], [xB - 0.12, y + 0.1, zB], [xB - 0.12, y, zB], 'metal', ACERO);
  }
  // dark advertising panel with edges
  const yb = 15.1, yt = 20.2, e = 0.1;
  cuad([xA, yb, zA], [xB, yb, zB], [xB, yt, zB], [xA, yt, zA], 'liso', 0x35393c);
  cuad([xA - e, yb, zA], [xB - e, yb, zB], [xB - e, yt, zB], [xA - e, yt, zA], 'metal', 0x4b5052);
  cuad([xA - e, yt, zA], [xA, yt, zA], [xB, yt, zB], [xB - e, yt, zB], 'metal', 0x7d8283);
  cuad([xA - e, yb, zA], [xA, yb, zA], [xB, yb, zB], [xB - e, yb, zB], 'metal', 0x7d8283);
  cuad([xA - e, yb, zA], [xA, yb, zA], [xA, yt, zA], [xA - e, yt, zA], 'metal', 0x7d8283);
  cuad([xB - e, yb, zB], [xB, yb, zB], [xB, yt, zB], [xB - e, yt, zB], 'metal', 0x7d8283);
  // floodlight arms
  for (const z of [5, 8, 11, 14]) {
    const x = xp(z);
    caja(x - 0.2, x + 0.95, 15.1, 15.16, z - 0.03, z + 0.03, 'metal', 0x4c5152);
    caja(x + 0.8, x + 1.05, 15.1, 15.3, z - 0.15, z + 0.15, 'metal', 0x2c2f31);
  }
  // cellular antennas at both ends
  for (const x of [2.9, 3.3]) {
    caja(x, x + 0.22, 15, 17.8, zA, zA + 0.16, 'liso', 0xc9ccca);
  }
  caja(2.9, px, 15.0, 15.1, zA + 0.02, zA + 0.14, 'metal', ACERO);
  caja(2.9, xA, 16.9, 17.0, zA + 0.04, zA + 0.14, 'metal', ACERO);
  caja(xB - 0.1, xB + 0.12, 15, 18.2, zB - 0.02, zB + 0.16, 'liso', 0xc9ccca);
}
