export const medidas = { ancho: 10.2, fondo: 14.0, alto: 8.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.2, ZB = 13.85;
  const AZUL = 0x1d3390, AZUL2 = 0x1a2c7c, AZULOSC = 0x14225c;
  const BLANCO = 0xd9dadb, GRIS = 0xb4b5b0, CONC = 0xa39f96;
  const VID = 0x1f2a33, NEGRO = 0x1b1d21, TINTA = 0xf0f0ee;

  // ---------- Massing ----------
  caja(0, W - 0.05, 0, 2.7, 0.7, ZB, 'liso', AZUL2);          // recessed ground floor
  caja(0, W - 0.05, 2.7, 7.7, 0, ZB, 'liso', AZUL);           // upper floors
  caja(W - 0.05, W, 0, 7.7, 0.7, ZB, 'concreto', CONC);       // right party wall
  caja(W - 0.05, W, 2.7, 7.7, 0, 0.7, 'liso', AZUL);
  caja(0, W, 0, 7.7, ZB, ZB + 0.05, 'concreto', CONC);        // back wall skin

  // ---------- Parapets and roof ----------
  caja(0, 0.18, 7.7, 8.15, 0, ZB, 'liso', AZUL);
  caja(W - 0.18, W, 7.7, 8.15, 0, ZB, 'concreto', CONC);
  caja(0.18, W - 0.18, 7.7, 7.95, ZB - 0.18, ZB, 'concreto', CONC);
  caja(0.18, W - 0.18, 7.7, 8.15, 0, 0.2, 'concreto', CONC);
  inclinado(0.18, W - 0.18, 8.08, 0.2, 7.74, ZB - 0.18, 'metal', 0x9a9d9c);
  for (let i = 1; i < 14; i++) {
    const x = 0.18 + i * (W - 0.36) / 14;
    inclinado(x - 0.03, x + 0.03, 8.11, 0.2, 7.77, ZB - 0.18, 'metal', 0x808483);
  }
  caja(0, 0.22, 8.15, 8.21, 0, ZB, 'metal', GRIS);
  caja(W - 0.22, W, 8.15, 8.21, 0, ZB, 'metal', GRIS);

  // ---------- Third storey, projecting ----------
  const zT = -0.3, zS = -0.42;
  caja(0, W, 6.7, 8.15, zT, 0, 'liso', AZUL);
  caja(0, W, 8.15, 8.45, -0.42, 0.25, 'metal', GRIS);
  caja(0, W, 8.11, 8.15, -0.36, 0, 'metal', 0x83867f);

  const sup = [
    [0.26, 3.25, 0xa8202a, 0xe3d42c, 'CRÉDITO FÁCIL', 'Y RÁPIDO'],
    [3.53, 6.50, 0x8d5564, 0xd3d5d8, 'APROBACIÓN', 'INMEDIATA'],
    [6.77, 9.92, 0x8d5564, 0xd3d5d8, 'FINANCIACIÓN HASTA', '72 MESES']
  ];
  for (const [a, b, col, tinta, t1, t2] of sup) {
    ventana('frente', a, b, 6.8, 8.06, zT, {vidrio: col, marco: 0x4a3040, grosor: 0.05, saliente: 0.05});
    const c = (a + b) / 2 + 0.12, z = zT - 0.025;
    // slanted dark poster
    cuad([c - 0.92, 6.95, z], [c + 0.82, 7.04, z], [c + 0.92, 7.94, z], [c - 0.82, 7.82, z], 'liso', 0x222b38);
    aviso('frente', c - 0.77, c + 0.77, 7.46, 7.78, z - 0.012, t1, {fondo: 0x222b38, tinta: TINTA});
    aviso('frente', c - 0.77, c + 0.77, 7.07, 7.46, z - 0.012, t2, {fondo: 0x222b38, tinta: tinta});
    // thin graphic outline on the vinyl
    pano('frente', a + 0.3, a + 0.32, 6.98, 7.9, z, 'liso', 0xc98a90);
    pano('frente', a + 0.3, c - 0.95, 7.88, 7.9, z, 'liso', 0xc98a90);
    pano('frente', a + 0.3, c - 0.95, 6.98, 7.0, z, 'liso', 0xc98a90);
  }

  // ---------- Sign band ----------
  caja(0, W, 5.5, 6.72, zS, 0, 'liso', AZUL2);
  caja(0, W, 6.72, 6.75, zS, zT, 'metal', 0x34457f);
  pano('frente', 5.06, 5.08, 5.5, 6.72, zS - 0.008, 'liso', AZULOSC);
  // white line with the small brand names
  pano('frente', 0.05, W - 0.05, 5.655, 5.685, zS - 0.01, 'liso', 0xdfe3ee);
  const chicas = [
    [0.45, 1.55, 'DOMINAR'], [2.5, 3.4, 'pulsar'], [4.55, 5.45, 'Discover'],
    [6.72, 7.7, 'PLATINO'], [9.15, 10.05, 'BOXER']
  ];
  for (const [a, b, t] of chicas)
    aviso('frente', a, b, 5.56, 5.78, zS - 0.02, t, {fondo: AZUL2, tinta: TINTA});

  // UMA
  aviso('frente', 0.55, 1.2, 6.44, 6.54, zS - 0.02, 'GRUPO', {fondo: AZUL2, tinta: 0xc9cde0});
  aviso('frente', 0.25, 1.6, 5.95, 6.43, zS - 0.02, 'UMA', {fondo: AZUL2, tinta: 0xd8262f});

  // BAJAJ and its emblem
  aviso('frente', 7.5, 10.12, 5.88, 6.6, zS - 0.02, 'BAJAJ', {fondo: AZUL2, tinta: 0xf0efe8});
  const lz = zS - 0.03, LG = 0xe8e6dc;
  const q = (a, b, c, d) => cuad([a[0], a[1], lz], [b[0], b[1], lz], [c[0], c[1], lz], [d[0], d[1], lz], 'liso', LG);
  q([6.72, 6.62], [7.02, 6.62], [7.42, 6.29], [7.12, 6.29]);
  q([7.12, 6.23], [7.42, 6.23], [7.02, 5.88], [6.72, 5.88]);
  q([6.55, 6.42], [6.78, 6.42], [7.02, 6.26], [6.79, 6.26]);
  q([6.79, 6.24], [7.02, 6.24], [6.78, 6.08], [6.55, 6.08]);
  q([7.1, 6.62], [7.42, 6.62], [7.28, 6.47], [7.1, 6.5]);
  q([7.1, 6.02], [7.28, 6.05], [7.42, 5.88], [7.1, 5.88]);

  // white ledge under the band
  caja(0, W, 5.3, 5.5, -0.5, 0, 'liso', BLANCO);
  caja(0, W, 5.25, 5.3, -0.4, 0, 'liso', 0xa9abad);

  // ---------- Second storey ----------
  const med = [[0.92, 3.04], [4.32, 6.53], [7.55, 9.9]];
  for (const [a, b] of med)
    ventana('frente', a, b, 3.9, 5.23, 0, {vidrio: VID, marco: 0x15171c, grosor: 0.06, saliente: 0.06});
  const zp = -0.025;

  // poster 1: buy online
  pano('frente', 1.0, 2.98, 3.97, 5.17, zp, 'vidrio', 0x24517c);
  pano('frente', 1.06, 1.46, 4.72, 5.12, zp - 0.012, 'liso', 0xc9d0d4);
  rejilla(1.08, 1.44, 4.74, 5.1, 5, 5, (a, b, y0, y1, i, j) => {
    if ((i * 3 + j * 2 + i * j) % 3 !== 1) pano('frente', a, b, y0, y1, zp - 0.02, 'liso', 0x1e2b38);
  }, {margenX: 0.01, margenY: 0.01});
  aviso('frente', 1.5, 2.25, 4.9, 5.14, zp - 0.012, 'COTIZA', {fondo: 0x24517c, tinta: TINTA});
  aviso('frente', 1.5, 2.25, 4.7, 4.89, zp - 0.012, 'TU MOTO', {fondo: 0x24517c, tinta: TINTA});
  aviso('frente', 1.06, 2.1, 4.43, 4.67, zp - 0.012, 'EN LÍNEA', {fondo: 0x24517c, tinta: 0x7fd04a});
  aviso('frente', 1.06, 2.25, 4.15, 4.41, zp - 0.012, '310 438 2507', {fondo: 0x24517c, tinta: TINTA});

  // poster 2: trade in your motorcycle
  pano('frente', 4.4, 6.46, 3.97, 5.17, zp, 'vidrio', 0x57564f);
  aviso('frente', 4.45, 5.6, 4.87, 5.1, zp - 0.012, 'TRAE TU MOTO', {fondo: 0x57564f, tinta: 0xe6d94a});
  aviso('frente', 4.45, 5.6, 4.66, 4.86, zp - 0.012, 'USADA Y LLÉVATE', {fondo: 0x57564f, tinta: TINTA});
  aviso('frente', 4.45, 5.4, 4.44, 4.65, zp - 0.012, 'UNA NUEVA', {fondo: 0x57564f, tinta: TINTA});
  aviso('frente', 4.8, 5.4, 4.08, 4.28, zp - 0.012, 'CRÉDITO FÁCIL', {fondo: 0x1f3a80, tinta: 0xe6d94a});

  // poster 3: first motorcycle with your ID only
  pano('frente', 7.63, 9.83, 3.97, 5.17, zp, 'vidrio', 0x22363f);
  aviso('frente', 8.95, 9.78, 4.93, 5.11, zp - 0.012, 'ESTRENA', {fondo: 0x22363f, tinta: TINTA});
  aviso('frente', 8.85, 9.78, 4.74, 4.92, zp - 0.012, 'MOTO SOLO', {fondo: 0x22363f, tinta: TINTA});
  aviso('frente', 8.8, 9.78, 4.55, 4.73, zp - 0.012, 'CON LA CÉDULA', {fondo: 0x22363f, tinta: TINTA});

  // motorcycle silhouettes on the posters
  const moto = (cx, cy, s, col) => {
    const z = zp - 0.016;
    for (const dx of [-0.38, 0.38]) {
      const r = 0.2 * s, x = cx + dx * s;
      cuad([x - r, cy, z], [x, cy - r, z], [x + r, cy, z], [x, cy + r, z], 'liso', col);
      cuad([x - r * 0.72, cy - r * 0.72, z], [x + r * 0.72, cy - r * 0.72, z],
           [x + r * 0.72, cy + r * 0.72, z], [x - r * 0.72, cy + r * 0.72, z], 'liso', col);
    }
    cuad([cx - 0.3 * s, cy, z], [cx + 0.25 * s, cy, z], [cx + 0.3 * s, cy + 0.48 * s, z], [cx - 0.45 * s, cy + 0.36 * s, z], 'liso', col);
    cuad([cx + 0.22 * s, cy + 0.4 * s, z], [cx + 0.42 * s, cy + 0.02, z], [cx + 0.48 * s, cy + 0.02, z], [cx + 0.3 * s, cy + 0.62 * s, z], 'liso', col);
  };
  moto(2.6, 4.4, 0.58, 0x111a26);
  moto(5.95, 4.35, 0.75, 0x17191b);
  moto(8.3, 4.3, 0.9, 0x0e161a);

  // large white brand names on the wall
  aviso('frente', 0.9, 3.1, 3.14, 3.56, -0.015, 'DOMINAR', {fondo: AZUL, tinta: TINTA});
  aviso('frente', 4.4, 6.45, 3.1, 3.62, -0.015, 'pulsar', {fondo: AZUL, tinta: TINTA});
  aviso('frente', 7.8, 9.95, 3.12, 3.6, -0.015, 'BOXER', {fondo: AZUL, tinta: TINTA});

  // ---------- Ground floor ----------
  caja(0, W, 2.6, 2.85, -0.08, 0.7, 'liso', BLANCO);           // white lintel
  caja(0, W, 2.55, 2.6, -0.02, 0.7, 'liso', 0x9b9da0);
  caja(0, 0.42, 0, 2.6, 0, 0.7, 'liso', BLANCO);               // white piers
  caja(3.8, 4.08, 0, 2.6, 0, 0.7, 'liso', BLANCO);
  caja(9.76, W, 0, 2.6, 0, 0.7, 'liso', BLANCO);
  caja(0.42, 0.54, 0, 2.55, 0.1, 0.7, 'liso', AZUL);           // blue jambs
  caja(3.7, 3.8, 0, 2.55, 0.1, 0.7, 'liso', AZUL);
  caja(4.08, 4.16, 0, 2.55, 0.1, 0.7, 'liso', AZUL);
  caja(9.66, 9.76, 0, 2.55, 0.1, 0.7, 'liso', AZUL);
  caja(0.54, 3.7, 2.33, 2.55, 0.2, 0.7, 'liso', AZUL);         // shutter boxes
  caja(4.16, 9.66, 2.33, 2.55, 0.2, 0.7, 'liso', AZUL);

  // left bay: white-framed glazing and wide entrance
  ventana('frente', 0.56, 1.42, 0.04, 2.3, 0.7, {vidrio: 0x59666c, marco: 0xd2d5d6, grosor: 0.08, saliente: 0.08});
  ventana('frente', 1.46, 3.68, 0.04, 2.3, 0.7, {vidrio: 0x161b20, marco: 0xc6c9ca, grosor: 0.06, saliente: 0.06, nx: 2});
  caja(2.48, 2.52, 0.95, 1.35, 0.6, 0.7, 'metal', 0xb8bcbe);

  // right bay: poster and showroom glazing
  ventana('frente', 4.18, 4.82, 0.04, 2.3, 0.7, {vidrio: 0x2c4a4c, marco: 0xc6c9ca, grosor: 0.05, saliente: 0.06});
  aviso('frente', 4.26, 4.74, 1.75, 2.1, 0.67, 'UMA', {fondo: 0x2c4a4c, tinta: TINTA});
  ventana('frente', 4.86, 7.2, 0.04, 2.3, 0.7, {vidrio: 0x1a2127, marco: 0xc6c9ca, grosor: 0.06, saliente: 0.06, nx: 2});
  ventana('frente', 7.24, 9.64, 0.04, 2.3, 0.7, {vidrio: 0x1a2127, marco: 0xc6c9ca, grosor: 0.06, saliente: 0.06, nx: 2});

  // ---------- Terracotta downpipe at the left corner ----------
  const TUBO = 0xa5553d;
  caja(0.0, 0.1, 5.4, 8.15, -0.54, -0.42, 'liso', TUBO);
  caja(0.0, 0.1, 5.16, 5.4, -0.54, -0.02, 'liso', TUBO);
  caja(0.0, 0.1, 0, 5.2, -0.13, -0.02, 'liso', TUBO);
  for (const y of [0.9, 2.2, 3.6, 4.8])
    caja(0, 0.14, y, y + 0.05, -0.15, 0, 'metal', 0x7d4030);

  // ---------- Back facade (inferred) ----------
  const pF = ZB + 0.05;
  for (const [y0, y1] of [[3.7, 4.9], [6.2, 7.3]])
    rejilla(0.5, W - 0.5, y0, y1, 3, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, pF, {vidrio: 0x34434b, marco: 0x6f7476, nx: 2});
      caja(a - 0.05, b + 0.05, c - 0.08, c, pF - 0.02, pF + 0.08, 'concreto', 0x8d8a83);
    }, {margenX: 0.6, margenY: 0});
  pano('fondo', 1.2, 2.2, 0, 2.15, pF + 0.02, 'metal', 0x555b60);
  ventana('fondo', 4.2, 6.0, 1.2, 2.2, pF, {vidrio: 0x34434b, marco: 0x6f7476, nx: 2});
}
