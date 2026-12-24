export const medidas = { ancho: 15.8, fondo: 14.0, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15.8, D = 14.0, H = 14.9;
  const LAD = 0x7a4336, CON = 0x8f8b80, CON2 = 0x85837c, MURO = 0x8b8d80, MARCO = 0x2e2c2b;
  const Y0 = 3.4;                 // top of the semi-basement podium
  const S0 = 4.0, PASO = 2.7, HV = 1.5;
  const ZL = 0.6, ZA = 0.9, ZB = 2.1, ZC = 3.5; // stepped facade planes

  // ---------- podium and street wall ----------
  caja(0, W, 0, Y0, 0, D, 'concreto', MURO);
  caja(0, W, Y0, 3.62, 0.04, 0.24, 'concreto', CON2);
  caja(0, W, 3.62, 3.7, 0.02, 0.26, 'ladrillo', LAD);
  baranda('frente', 0.05, W - 0.05, 3.7, 0.14, {alto: 0.35, color: 0x3a3634, cada: 0.3});
  pano('frente', 0, W, 2.72, Y0, -0.008, 'concreto', 0x77776f);
  pano('frente', 1.4, 3.9, 0.55, 2.72, -0.008, 'liso', 0x979a8c);
  caja(0, W, 2.68, 2.74, -0.03, 0, 'concreto', 0x9a9b90);
  // basement vents
  for (const [a, b] of [[8.4, 10.7], [12.0, 14.2]]) {
    pano('frente', a, b, 0.12, 0.36, -0.012, 'liso', 0x171717);
    caja(a, b, 0.36, 0.41, -0.05, 0, 'concreto', 0x9a9b90);
  }

  // ---------- graffiti ----------
  const mancha = (cx, cy, rx, ry, p, col) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const t0 = -Math.PI / 2 + Math.PI * (i + 0.02) / n;
      const t1 = -Math.PI / 2 + Math.PI * (i + 0.98) / n;
      const ya = i === 0 ? t0 : -Math.PI / 2 + Math.PI * i / n;
      const yb = i === n - 1 ? t1 : -Math.PI / 2 + Math.PI * (i + 1) / n;
      const wa = Math.cos(ya) * rx, wb = Math.cos(yb) * rx;
      const h0 = cy + Math.sin(ya) * ry, h1 = cy + Math.sin(yb) * ry;
      cuad([cx - wa, h0, p], [cx + wa, h0, p], [cx + wb, h1, p], [cx - wb, h1, p], 'liso', col);
    }
  };
  const NEG = 0x222226, PLA = 0x8f9095, PLA2 = 0xa8a4aa;
  // blue figure
  mancha(0.75, 1.1, 0.75, 1.0, -0.014, 0x8a5a4c);
  mancha(0.75, 1.1, 0.69, 0.94, -0.022, 0x2f5c96);
  pano('frente', 0.2, 1.4, 1.65, 2.3, -0.026, 'liso', 0x3566a3);
  // little box character
  pano('frente', 1.95, 3.25, 1.1, 2.4, -0.016, 'liso', NEG);
  pano('frente', 2.03, 3.17, 1.18, 2.32, -0.022, 'liso', 0x85877f);
  for (const cx of [2.42, 2.86]) {
    mancha(cx, 1.78, 0.23, 0.3, -0.028, NEG);
    mancha(cx, 1.78, 0.15, 0.21, -0.034, 0xb5b6b0);
    mancha(cx, 1.75, 0.07, 0.1, -0.04, NEG);
  }
  pano('frente', 2.25, 3.0, 1.26, 1.4, -0.028, 'liso', 0xd0d0c8);
  pano('frente', 2.35, 2.5, 0.8, 1.1, -0.016, 'liso', NEG);
  pano('frente', 2.75, 2.9, 0.8, 1.1, -0.016, 'liso', NEG);
  // big silver "ART"
  const art = [[5.75, 1.68, 1.05, 0.9], [7.25, 1.7, 0.95, 0.92], [8.75, 2.2, 1.0, 0.42], [8.7, 1.55, 0.55, 0.78]];
  for (const [x, y, a, b] of art) mancha(x - 0.1, y, a + 0.12, b + 0.08, -0.014, NEG);
  for (const [x, y, a, b] of art) mancha(x, y, a - 0.02, b - 0.02, -0.022, PLA);
  for (const x of [5.95, 7.25]) {
    mancha(x, 1.95, 0.14, 0.2, -0.03, NEG);
    pano('frente', x - 0.03, x + 0.03, 0.82, 1.35, -0.03, 'liso', NEG);
  }
  pano('frente', 6.52, 6.57, 1.0, 2.25, -0.03, 'liso', NEG);
  pano('frente', 8.05, 8.1, 0.95, 1.9, -0.03, 'liso', NEG);
  for (const x of [9.95, 10.75]) {
    mancha(x, 1.15, 0.37, 0.36, -0.014, NEG);
    mancha(x, 1.15, 0.31, 0.3, -0.022, PLA);
    mancha(x + 0.05, 1.12, 0.07, 0.07, -0.03, NEG);
  }
  // second silver piece at the right
  const pieza = [[12.35, 1.6, 0.72, 0.95], [13.3, 1.5, 0.7, 0.9], [14.2, 1.55, 0.7, 0.95]];
  for (const [x, y, a, b] of pieza) mancha(x, y, a + 0.07, b + 0.07, -0.014, NEG);
  for (const [x, y, a, b] of pieza) mancha(x, y, a, b, -0.022, PLA2);
  for (const x of [12.83, 13.75]) pano('frente', x, x + 0.05, 0.9, 2.1, -0.03, 'liso', NEG);
  for (const x of [12.4, 13.3, 14.25]) mancha(x, 1.7, 0.1, 0.22, -0.03, NEG);

  // ---------- main volumes ----------
  caja(0, W, Y0, 14.1, ZC, D, 'ladrillo', LAD);
  caja(0, 1.6, Y0, H, ZL, ZC, 'ladrillo', LAD);
  caja(1.6, 5.6, Y0, H, ZA, ZC, 'concreto', CON);
  caja(5.6, 9.5, Y0, H, ZB, ZC, 'concreto', CON);

  // chamfered right ends of both bays
  const faceta = (x0, z0, x1, z1, t0, t1, y0, y1, off, mat, col) => {
    const dx = x1 - x0, dz = z1 - z0, L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * off, nz = -dx / L * off;
    const ax = x0 + dx * t0 + nx, az = z0 + dz * t0 + nz;
    const bx = x0 + dx * t1 + nx, bz = z0 + dz * t1 + nz;
    cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], mat, col);
  };
  const chaflanes = [[5.6, ZA, 6.1, ZB], [9.5, ZB, 10.0, ZC]];
  for (const [x0, z0, x1, z1] of chaflanes) {
    faceta(x0, z0, x1, z1, 0, 1, Y0, H, 0, 'concreto', CON);
    cuad([x0, H, (z0 + z1) / 2], [x0, H, z0], [x1, H, z1], [x0, H, z1], 'concreto', CON2);
  }
  // back of the right chamfer above the core roof
  pano('fondo', 1.6, 10.0, 14.1, H, ZC + 0.01, 'concreto', CON2);

  // ---------- bay windows ----------
  const vidA = [0x3b4548, 0xaeb5bd, 0xc3c7ca, 0x465068];
  const vidB = [0xb9bfc2, 0xb4b8b6, 0xbcc1c0, 0xc4cacd];
  for (let i = 0; i < 4; i++) {
    const y0 = S0 + PASO * i, y1 = y0 + HV;
    ventana('frente', 1.68, 2.15, y0, y1, ZA, {vidrio: vidA[i], marco: MARCO, grosor: 0.05});
    ventana('frente', 2.15, 5.58, y0, y1, ZA, {vidrio: vidA[i], marco: MARCO, grosor: 0.05, nx: 2});
    ventana('frente', 6.12, 6.55, y0, y1, ZB, {vidrio: vidB[i], marco: MARCO, grosor: 0.05});
    ventana('frente', 6.55, 9.48, y0, y1, ZB, {vidrio: i === 0 ? 0x9aa1a4 : vidB[i], marco: MARCO, grosor: 0.05, nx: i === 0 ? 3 : 2});
    chaflanes.forEach(([a, b, c, d], k) => {
      faceta(a, b, c, d, 0.01, 0.97, y0, y1, 0.015, 'metal', MARCO);
      const g = k === 0 ? (i === 3 ? 0x59637a : 0xa9b0b6) : 0x99a1a6;
      faceta(a, b, c, d, 0.05, 0.48, y0 + 0.06, y1 - 0.06, 0.03, 'vidrio', g);
      faceta(a, b, c, d, 0.52, 0.93, y0 + 0.06, y1 - 0.06, 0.03, 'vidrio', g);
    });
    // thin shadow line / sill under each glazed band
    caja(1.62, 5.6, y0 - 0.06, y0, ZA - 0.07, ZA, 'metal', 0x4a4643);
    caja(6.12, 9.5, y0 - 0.06, y0, ZB - 0.07, ZB, 'metal', 0x4a4643);
  }

  // white diamond security grille, ground floor of the right bay
  {
    const gx = 6.6, gw = 0.95, gy = S0 + 0.05, gh = 1.4, p = ZB - 0.07, e = 0.018;
    for (let k = 0.2; k < gw + gh - 0.05; k += 0.235) {
      const u0 = Math.max(0, k - gh), u1 = Math.min(gw, k);
      if (u1 - u0 < 0.05) continue;
      const v0 = k - u0, v1 = k - u1;
      cuad([gx + u0, gy + v0 - e, p], [gx + u1, gy + v1 - e, p], [gx + u1, gy + v1 + e, p], [gx + u0, gy + v0 + e, p], 'metal', 0xe2e2dc);
      cuad([gx + u0, gy + gh - v0 - e, p], [gx + u1, gy + gh - v1 - e, p], [gx + u1, gy + gh - v1 + e, p], [gx + u0, gy + gh - v0 + e, p], 'metal', 0xe2e2dc);
    }
  }

  // ---------- brick parts: window columns with concrete spandrels ----------
  const columna = (a0, a1, p, colores) => {
    pano('frente', a0, a1, Y0, S0 + PASO * 3 + HV, p - 0.012, 'concreto', CON);
    for (let i = 0; i < 4; i++) {
      const y0 = S0 + PASO * i, y1 = y0 + HV - 0.05;
      const m = a0 + (a1 - a0) * 0.24;
      ventana('frente', a0, m, y0, y1, p - 0.012, {vidrio: colores[i], marco: MARCO, grosor: 0.045});
      ventana('frente', m, a1, y0, y1, p - 0.012, {vidrio: colores[i], marco: MARCO, grosor: 0.045});
    }
  };
  columna(0.06, 0.9, ZL, [0x7d8789, 0x9fa6a8, 0xb9bfc0, 0x3f7a62]);
  columna(10.85, 12.25, ZC, [0x7f888b, 0x9aa2a5, 0x7c868b, 0xbac1c3]);
  columna(13.6, 15.0, ZC, [0x8b9396, 0xaab0b2, 0x8f989b, 0xb4bbbd]);
  // downpipe
  caja(15.36, 15.44, Y0, 14.5, ZC - 0.08, ZC, 'metal', 0x9a6a50);

  // ---------- roof and parapets ----------
  techo(0.2, W - 0.2, ZC + 0.2, D - 0.2, 14.12, 'concreto', 0x77746d);
  caja(10.0, W, 14.1, 14.76, ZC, ZC + 0.2, 'ladrillo', LAD);
  caja(10.0, W, 14.76, 14.84, ZC - 0.05, ZC + 0.24, 'concreto', 0x4d4541);
  caja(W - 0.2, W, 14.1, 14.76, ZC + 0.2, D, 'ladrillo', LAD);
  caja(W - 0.24, W, 14.76, 14.84, ZC + 0.24, D, 'concreto', 0x4d4541);
  caja(0, 0.2, 14.1, 14.76, ZC, D, 'ladrillo', LAD);
  caja(0, 0.24, 14.76, 14.84, ZC, D, 'concreto', 0x4d4541);
  caja(0.2, W - 0.2, 14.1, 14.76, D - 0.2, D, 'ladrillo', LAD);
  caja(0.24, W - 0.24, 14.76, 14.84, D - 0.24, D, 'concreto', 0x4d4541);
  caja(0, 1.6, H - 0.09, H - 0.01, ZL - 0.04, ZL, 'concreto', 0x4d4541);
  // low rooftop access and skylight, hidden behind the parapets
  caja(6.0, 8.6, 14.1, 14.85, 8.0, 10.6, 'concreto', CON2);
  caja(11.0, 12.4, 14.1, 14.4, 7.5, 8.9, 'vidrio', 0x8c9a9e);

  // ---------- right side: brick with concrete slab bands ----------
  const TAN = 0xa89478;
  for (const y of [5.7, 8.4, 11.1]) pano('der', ZC + 0.2, 11.6, y, y + 0.36, W + 0, 'concreto', TAN);
  caja(W - 0.05, W, 0, 0.1, 0.1, D, 'concreto', 0x74746c);
  pano('der', 9.9, 10.8, 11.46, 13.7, W, 'concreto', TAN);

  // ---------- back facade ----------
  for (let i = 0; i < 4; i++) {
    const y0 = S0 + PASO * i;
    pano('fondo', 0, W, y0 - 0.55, y0 - 0.25, D, 'concreto', CON);
    rejilla(0.8, W - 0.8, y0, y0 + 1.4, 5, 1, (a0, a1, b0, b1, c) => {
      ventana('fondo', a0, a1, b0, b1, D - 0.06, {vidrio: (c + i) % 2 ? 0x8d979b : 0xaab1b3, marco: MARCO, nx: 2, saliente: 0.06});
    }, {margenX: 0.5, margenY: 0});
  }
}
