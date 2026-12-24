export const medidas = { ancho: 12.7, fondo: 20.5, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 0.5;            // main facade plane
  const R = 12.65;          // right end
  const NAR = 0xc8743a, NAR2 = 0xbd6832, OCRE = 0xd2945a, VINO = 0x6b2228, VINO2 = 0x4c181d;
  const TEJA = 0x8a6f60, TEJA2 = 0x9c8070, TROJA = 0x7d3a38, TROJA2 = 0x8f4744;
  const VID = 0x2b1a22, VERDE = 0x4c7a35, VERDE2 = 0x2f5527, NEGRO = 0x1d1a1e;

  const P = (cara, a, y, p) => cara === 'frente' || cara === 'fondo' ? [a, y, p] : [p, y, a];

  // painted / wooden strip lying on a wall plane
  function linea(cara, a0, y0, a1, y1, w, p, color){
    const dx = a1 - a0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    if (L < 0.03) return;
    const ox = -dy / L * w / 2, oy = dx / L * w / 2;
    cuad(P(cara, a0 + ox, y0 + oy, p), P(cara, a1 + ox, y1 + oy, p),
         P(cara, a1 - ox, y1 - oy, p), P(cara, a0 - ox, y0 - oy, p), 'liso', color);
  }
  // diagonal lattice clipped to a rectangle
  function celosia(cara, a0, a1, y0, y1, p, s, w, color){
    const W = a1 - a0, H = y1 - y0;
    for (let c = -H + s / 2; c < W; c += s){
      const u0 = Math.max(0, c), u1 = Math.min(W, c + H);
      if (u1 - u0 < 0.05) continue;
      linea(cara, a0 + u0, y0 + u0 - c, a0 + u1, y0 + u1 - c, w, p, color);
      linea(cara, a1 - u0, y0 + u0 - c, a1 - u1, y0 + u1 - c, w, p, color);
    }
  }
  function disco(cx, cy, rx, ry, p, color){
    const n = 8;
    for (let i = 0; i < n; i++){
      const q = k => { const t = (i * 2 + k) * Math.PI / n; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t), p]; };
      cuad([cx, cy, p], q(0), q(1), q(2), 'liso', color);
    }
  }
  function arco(cx, cy, r, t0, t1, w, p, color){
    const n = 9;
    for (let i = 0; i < n; i++){
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      const q = (t, k) => [cx + k * Math.cos(t), cy + k * Math.sin(t), p];
      cuad(q(a, r), q(b, r), q(b, r + w), q(a, r + w), 'liso', color);
    }
  }
  function bambu(cara, a0, y0, a1, y1, w, p){
    linea(cara, a0, y0, a1, y1, w, p, VERDE);
    const n = 5;
    for (let i = 1; i < n; i++){
      const t = i / n, a = a0 + (a1 - a0) * t, y = y0 + (y1 - y0) * t;
      const dx = a1 - a0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
      linea(cara, a + dy / L * w * 0.6, y - dx / L * w * 0.6, a - dy / L * w * 0.6, y + dx / L * w * 0.6, 0.035, p - 0.004, VERDE2);
    }
  }
  function hojas(cara, a, y, r, p){
    for (let i = 0; i < 7; i++){
      const t = 0.2 + i * 0.46 + (i % 2) * 0.12, k = r * (i % 2 ? 0.8 : 1);
      const ex = a + Math.cos(t) * k, ey = y + Math.sin(t) * k * 0.7;
      const nx = -Math.sin(t) * 0.045, ny = Math.cos(t) * 0.045;
      const mx = (a + ex) / 2, my = (y + ey) / 2;
      cuad(P(cara, a, y, p), P(cara, mx + nx, my + ny, p), P(cara, ex, ey, p), P(cara, mx - nx, my - ny, p),
           'liso', i % 2 ? VERDE : VERDE2);
    }
  }

  // ---------- MASSING ----------
  caja(1.5, R, 0, 2.7, F, 4.7, 'liso', NAR);
  caja(3.02, R, 0, 2.7, 4.7, 17.55, 'liso', NAR);
  caja(2.0, R, 2.7, 3.1, F, 4.7, 'liso', NAR);
  caja(3.9, R, 2.7, 3.1, 4.7, 17.55, 'liso', NAR2);
  caja(0.08, 12.6, 0, 2.85, 17.55, 20.0, 'liso', NAR2);
  // upper floor: recessed balcony on the left, flush wall on the right
  caja(2.0, 8.5, 3.1, 5.45, 2.0, 4.7, 'liso', NAR2);
  caja(8.5, R, 3.1, 5.45, F, 4.7, 'liso', NAR);
  caja(3.9, R, 3.1, 5.45, 4.7, 11.7, 'liso', NAR2);
  // eave slabs
  caja(1.5, R, 5.45, 5.6, -0.3, 4.7, 'liso', 0xb5622f);
  caja(3.6, R, 5.45, 5.6, 4.7, 12.0, 'liso', 0xb5622f);
  // rear flat roofs
  techo(3.9, R, 11.7, 17.55, 3.115, 'concreto', 0x8d8780);
  techo(0.08, 12.6, 17.55, 20.0, 2.865, 'concreto', 0x8d8780);
  caja(3.9, 4.05, 3.1, 3.4, 11.7, 17.5, 'liso', NAR2);
  caja(12.5, R, 3.1, 3.4, 11.7, 17.5, 'liso', NAR2);

  // ---------- MAIN TILE ROOF ----------
  const yE = 5.6, yC = 6.8, zE = -0.3, zC = 4.7, zB = 12.0, xE = 1.5, xH = 3.9;
  cuad([xE, yE, zE], [R, yE, zE], [R, yC, zC], [xH, yC, zC], 'liso', TEJA);
  cuad([xE, yE, zE], [xH, yC, zC], [(xE + xH) / 2, (yE + yC) / 2, zC], [xE, yE, zC], 'liso', TEJA);
  cuad([xE, yE, zC], [(xE + xH) / 2, (yE + yC) / 2, zC], [xH, yC, zC], [xH, yE, zC], 'liso', NAR2);
  cuad([3.6, yC, zC], [R, yC, zC], [R, yE, zB], [3.6, yE, zB], 'liso', TEJA);
  cuad([xH, yE, zC], [xH, yC, zC], [xH, (yE + yC) / 2, (zC + zB) / 2], [xH, yE, zB], 'liso', NAR2);
  cuad([R, yE, zE], [R, yC, zC], [R, (yE + yC) / 2, (zC + zB) / 2], [R, yE, zB], 'liso', NAR2);
  const nT = 46, wT = (R - xE) / nT;
  for (let i = 0; i < nT; i++){
    const a = xE + i * wT, b = a + wT * 0.62, m = (a + b) / 2;
    const t = Math.min(1, Math.max(0.03, (m - xE) / (xH - xE)));
    const y1 = yE + (yC - yE) * t, z1 = zE + (zC - zE) * t;
    const c = i % 3 === 0 ? TEJA2 : (i % 3 === 1 ? 0x857063 : 0x93796a);
    cuad([a, yE, zE], [m, yE + 0.08, zE], [m, y1 + 0.08, z1], [a, y1, z1], 'liso', c);
    cuad([m, yE + 0.08, zE], [b, yE, zE], [b, y1, z1], [m, y1 + 0.08, z1], 'liso', c);
    caja(a, b, yE - 0.07, yE + 0.05, zE - 0.05, zE + 0.03, 'liso', i % 2 ? 0x76604f : 0x8d7666);
    if (a > 3.65){
      cuad([a, yC, zC], [m, yC + 0.08, zC], [m, yE + 0.08, zB], [a, yE, zB], 'liso', c);
      cuad([m, yC + 0.08, zC], [b, yC, zC], [b, yE, zB], [m, yE + 0.08, zB], 'liso', c);
    }
  }
  for (let i = 0; i < 18; i++){
    const z0 = zE + 0.12 + i * 0.27, z1 = z0 + 0.17, m = (z0 + z1) / 2, t = (m - zE) / (zC - zE);
    const x1 = xE + (xH - xE) * t, y1 = yE + (yC - yE) * t;
    cuad([xE, yE, z0], [xE, yE + 0.07, m], [x1, y1 + 0.07, m], [x1, y1, z0], 'liso', TEJA2);
    cuad([xE, yE + 0.07, m], [xE, yE, z1], [x1, y1, z1], [x1, y1 + 0.07, m], 'liso', TEJA2);
  }
  caja(xH - 0.1, R, yC - 0.06, yC + 0.13, zC - 0.12, zC + 0.12, 'liso', 0x7c6457);

  // ---------- RED TILE SKIRT ROOF (front) ----------
  const s0 = 1.45, s1 = 8.6;
  cuad([s0, 2.72, -0.25], [s1, 2.72, -0.25], [s1, 3.12, F], [s0, 3.12, F], 'liso', TROJA);
  caja(s0, s1, 2.62, 2.72, -0.22, F, 'liso', VINO);
  cuad([s1, 2.7, -0.25], [s1, 2.9, 0.12], [s1, 3.12, F], [s1, 2.7, F], 'liso', NAR2);
  const nS = 34, wS = (s1 - s0) / nS;
  for (let i = 0; i < nS; i++){
    const a = s0 + i * wS, b = a + wS * 0.65, m = (a + b) / 2, c = i % 2 ? TROJA2 : 0x86403e;
    cuad([a, 2.72, -0.25], [m, 2.8, -0.25], [m, 3.18, F], [a, 3.12, F], 'liso', c);
    cuad([m, 2.8, -0.25], [b, 2.72, -0.25], [b, 3.12, F], [m, 3.18, F], 'liso', c);
    caja(a, b, 2.66, 2.77, -0.3, -0.22, 'liso', i % 2 ? 0x6d2f2f : TROJA2);
  }
  caja(3.5, 8.0, 2.46, 2.6, F - 0.08, F, 'liso', VINO);

  // ---------- LEFT SIDE LEAN-TO ROOFS ----------
  function faldon(x0, x1, z0, z1, n){
    cuad([x0, 2.7, z0], [x0, 2.7, z1], [x1, 3.12, z1], [x1, 3.12, z0], 'liso', TROJA);
    const w = (z1 - z0) / n;
    for (let i = 0; i < n; i++){
      const a = z0 + i * w, b = a + w * 0.65, m = (a + b) / 2, c = i % 2 ? TROJA2 : 0x86403e;
      cuad([x0, 2.7, a], [x0, 2.78, m], [x1, 3.18, m], [x1, 3.12, a], 'liso', c);
      cuad([x0, 2.78, m], [x0, 2.7, b], [x1, 3.12, b], [x1, 3.18, m], 'liso', c);
    }
    for (const z of [z0, z1])
      cuad([x0, 2.7, z], [(x0 + x1) / 2, 2.91, z], [x1, 3.12, z], [x1, 2.7, z], 'liso', NAR2);
  }
  faldon(1.46, 2.0, F, 4.68, 20);
  faldon(3.0, 3.9, 4.8, 17.35, 52);

  // ---------- LEFT SIDE GRILLES ----------
  function reja(z0, z1, y0, y1, x){
    pano('izq', z0, z1, y0, y1, x - 0.012, 'vidrio', 0x241a1c);
    caja(x - 0.05, x, y0 - 0.06, y0, z0, z1, 'liso', VINO);
    caja(x - 0.05, x, y1, y1 + 0.08, z0, z1, 'liso', VINO);
    const n = Math.round((z1 - z0) / 0.2);
    for (let i = 0; i <= n; i++){
      const z = z0 + (z1 - z0 - 0.03) * i / n;
      caja(x - 0.045, x, y0, y1, z, z + 0.03, 'metal', VINO2);
    }
    for (let j = 1; j < 5; j++){
      const y = y0 + (y1 - y0) * j / 5;
      caja(x - 0.05, x - 0.01, y, y + 0.03, z0, z1, 'metal', VINO2);
    }
  }
  reja(0.85, 4.5, 0.8, 2.45, 1.5);
  reja(5.1, 8.0, 0.8, 2.45, 3.02);
  reja(8.3, 11.2, 0.8, 2.45, 3.02);
  reja(11.5, 12.7, 0.08, 2.45, 3.02);
  reja(13.0, 17.0, 0.8, 2.45, 3.02);
  for (let i = 0; i < 7; i++) bambu('izq', 0.8 + i * 0.52, 0.06, 1.0 + i * 0.52 + (i % 2 ? 0.2 : -0.2), 0.68, 0.09, 1.485);
  for (let i = 0; i < 11; i++) bambu('izq', 5.2 + i * 0.55, 0.06, 5.35 + i * 0.55 + (i % 2 ? 0.2 : -0.15), 0.68, 0.09, 3.005);

  // ---------- GROUND FLOOR WINDOWS ----------
  function ventanaReja(a0, a1, y0, y1, nx){
    ventana('frente', a0, a1, y0, y1, F, {vidrio: VID, marco: VINO, grosor: 0.09, saliente: 0.08, nx: nx, ny: 1});
    celosia('frente', a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, F - 0.07, 0.24, 0.022, 0x7d2a33);
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, F - 0.1, F, 'liso', VINO);
  }
  ventanaReja(3.6, 4.8, 1.25, 2.42, 2);
  ventanaReja(5.0, 6.2, 1.25, 2.42, 2);
  ventanaReja(6.4, 7.6, 1.25, 2.42, 2);
  ventanaReja(8.9, 11.3, 1.05, 2.4, 4);
  pano('frente', 4.28, 4.5, 1.6, 1.88, F - 0.09, 'liso', 0xe4e0da);
  pano('frente', 9.9, 10.15, 1.6, 1.85, F - 0.09, 'liso', 0xe4e0da);

  // ---------- MURAL ----------
  const m1 = F - 0.012, m2 = F - 0.02, m3 = F - 0.028, m4 = F - 0.036;
  // mauve brush strokes
  linea('frente', 7.9, 0.75, 8.8, 2.2, 0.35, F - 0.006, 0xb0565a);
  linea('frente', 11.4, 0.7, 12.3, 2.0, 0.3, F - 0.006, 0xb0565a);
  linea('frente', 9.0, 0.7, 11.2, 0.85, 0.2, F - 0.006, 0xcf8a62);
  // woman's portrait
  disco(2.55, 1.75, 0.78, 0.86, m1, NEGRO);
  disco(2.55, 0.5, 0.62, 0.3, m1, 0x4b9aa0);
  disco(2.55, 0.58, 0.42, 0.2, m2, 0xd9c9a0);
  cuad([2.38, 0.6, m3], [2.72, 0.6, m3], [2.72, 1.0, m3], [2.38, 1.0, m3], 'liso', 0xa8693f);
  disco(2.55, 1.32, 0.44, 0.6, m3, 0xc88a5c);
  for (const s of [-1, 1]){
    disco(2.55 + s * 0.18, 1.42, 0.1, 0.045, m4, 0xf0ebe2);
    disco(2.55 + s * 0.18, 1.42, 0.04, 0.045, F - 0.042, NEGRO);
    linea('frente', 2.55 + s * 0.07, 1.54, 2.55 + s * 0.3, 1.57, 0.035, m4, NEGRO);
    disco(2.55 + s * 0.27, 1.18, 0.09, 0.07, m4, 0xd98068);
    disco(2.55 + s * 0.5, 1.0, 0.07, 0.12, m4, 0xe0b040);
  }
  linea('frente', 2.55, 1.42, 2.52, 1.2, 0.03, m4, 0x99603a);
  disco(2.55, 1.0, 0.13, 0.05, m4, 0xb0283a);
  const flores = [0x3f86b5, 0xd9627c, 0xe8c04a, 0x62a9b8, 0xd8d0c4, 0x3f86b5, 0xcf4b50];
  for (let i = 0; i < 7; i++){
    const t = 0.35 + i * 0.407, x = 2.55 + Math.cos(t) * 0.5, y = 1.68 + Math.sin(t) * 0.36;
    disco(x, y, 0.15, 0.14, m4, flores[i]);
    disco(x, y, 0.05, 0.05, F - 0.042, 0xf0dc80);
  }
  // bamboo
  bambu('frente', 3.45, 0.1, 3.5, 2.4, 0.1, m1);
  const xs = [3.7, 4.9, 6.1, 7.3];
  for (let i = 0; i < xs.length; i++){
    bambu('frente', xs[i], 0.08, xs[i] + 0.95, 1.12, 0.15, m1);
    bambu('frente', xs[i] + 1.0, 0.08, xs[i] + 0.1, 1.12, 0.15, m2);
    hojas('frente', xs[i] + 0.5, 0.72, 0.42, m3);
  }
  bambu('frente', 4.9, 0.9, 4.9, 2.4, 0.1, m1);
  bambu('frente', 6.3, 0.9, 6.3, 2.4, 0.1, m1);
  bambu('frente', 7.75, 0.3, 8.6, 2.6, 0.16, m1);
  bambu('frente', 8.45, 0.95, 9.6, 0.1, 0.15, m2);
  bambu('frente', 11.55, 1.0, 12.45, 0.1, 0.15, m1);
  hojas('frente', 8.45, 2.25, 0.55, m2);
  hojas('frente', 8.2, 1.5, 0.45, m2);
  hojas('frente', 4.9, 2.3, 0.3, m2);
  hojas('frente', 6.3, 2.3, 0.3, m2);
  hojas('frente', 11.8, 0.9, 0.45, m2);
  // black scrollwork over the large window
  arco(9.5, 2.95, 0.24, 0.3, 5.3, 0.09, m1, NEGRO);
  arco(10.15, 3.05, 0.3, 2.2, 7.6, 0.1, m1, NEGRO);
  arco(10.15, 3.05, 0.1, 0, 4.6, 0.07, m1, NEGRO);
  arco(10.85, 2.9, 0.23, -2.4, 2.6, 0.09, m1, NEGRO);
  arco(11.35, 3.15, 0.18, 0.8, 5.6, 0.08, m1, NEGRO);
  linea('frente', 9.2, 2.6, 11.5, 2.68, 0.07, m1, NEGRO);
  linea('frente', 9.7, 3.2, 9.3, 3.5, 0.08, m1, NEGRO);
  linea('frente', 11.0, 3.1, 11.5, 3.5, 0.08, m1, NEGRO);

  // ---------- BALCONY ----------
  techo(2.0, 8.5, F, 2.0, 3.112, 'liso', 0x8c4a35);
  function antepecho(a0, a1){
    caja(a0, a1, 3.1, 3.24, F, F + 0.12, 'liso', OCRE);
    caja(a0, a1, 3.86, 3.98, F - 0.03, F + 0.15, 'liso', OCRE);
    celosia('frente', a0, a1, 3.24, 3.86, F + 0.03, 0.29, 0.085, 0xdda066);
    celosia('frente', a0, a1, 3.24, 3.86, F + 0.09, 0.29, 0.085, 0xb87842);
  }
  antepecho(2.12, 4.0);
  antepecho(6.9, 8.5);
  caja(4.0, 6.9, 3.1, 3.98, F, F + 0.12, 'liso', OCRE);
  caja(3.98, 6.92, 3.16, 4.02, F - 0.08, F, 'liso', 0x5c2a34);
  aviso('frente', 4.03, 6.87, 3.2, 3.98, F - 0.095, 'Patacitos', {fondo: 0xa8486a, tinta: 0xf4ece4});
  // side of the balcony
  caja(2.0, 2.12, 3.1, 3.24, F, 2.0, 'liso', OCRE);
  caja(1.98, 2.15, 3.86, 3.98, F, 2.0, 'liso', OCRE);
  celosia('izq', F + 0.1, 2.0, 3.24, 3.86, 2.04, 0.29, 0.085, 0xdda066);
  // timber posts and beams
  for (const x of [2.02, 3.75, 6.0, 8.32]){
    caja(x, x + 0.13, 3.1, 5.3, F + 0.02, F + 0.15, 'liso', VINO);
    caja(x - 0.04, x + 0.17, 3.98, 4.1, F - 0.02, F + 0.19, 'liso', VINO);
    caja(x - 0.03, x + 0.16, 4.75, 4.83, F - 0.01, F + 0.18, 'liso', VINO);
    caja(x - 0.12, x + 0.25, 5.16, 5.28, F + 0.01, F + 0.16, 'liso', VINO);
  }
  caja(2.0, 8.5, 5.28, 5.45, F, F + 0.17, 'liso', VINO);
  caja(2.0, 2.17, 5.28, 5.45, F, 2.0, 'liso', VINO);
  // recessed wall: openings, painting, pots
  ventana('frente', 2.55, 3.2, 3.12, 4.85, 2.0, {vidrio: 0x2a2022, marco: VINO, grosor: 0.08});
  ventana('frente', 4.05, 5.8, 3.12, 4.95, 2.0, {vidrio: 0x1e2226, marco: VINO2, grosor: 0.08, nx: 2});
  caja(6.35, 7.35, 4.2, 4.95, 1.94, 2.0, 'liso', 0x5a3524);
  pano('frente', 6.43, 7.27, 4.28, 4.87, 1.93, 'liso', 0xb59a62);
  pano('frente', 6.5, 6.82, 4.32, 4.7, 1.922, 'liso', 0x6d7a48);
  pano('frente', 6.9, 7.2, 4.32, 4.62, 1.922, 'liso', 0x9c4a32);
  for (const x of [6.1, 7.85]){
    caja(x, x + 0.2, 4.25, 4.42, 1.82, 2.0, 'liso', 0xc89038);
    caja(x - 0.06, x + 0.26, 4.42, 4.6, 1.78, 2.0, 'liso', VERDE);
  }

  // ---------- UPPER RIGHT WINDOW ----------
  ventana('frente', 10.0, 11.25, 3.75, 4.9, F, {vidrio: VID, marco: VINO, grosor: 0.09, saliente: 0.08, nx: 2, ny: 2});
  caja(9.94, 11.31, 3.67, 3.75, F - 0.1, F, 'liso', VINO);

  // ---------- LEFT SIDE, UPPER FLOOR ----------
  pano('izq', 2.0, 4.7, 3.13, 5.45, 1.99, 'liso', 0x9a8478);
  ventana('izq', 2.85, 3.85, 3.7, 4.65, 1.99, {vidrio: 0x2c2a30, marco: VINO, nx: 2});
  for (let i = 0; i < 6; i++){
    const q = k => { const t = (i + k) * Math.PI / 6; return [1.95, 4.65 + 0.4 * Math.sin(t), 3.35 + 0.5 * Math.cos(t)]; };
    cuad([1.95, 4.65, 3.35], q(0), q(0.5), q(1), 'vidrio', 0x2c2a30);
    const a = q(0), b = q(1);
    linea('izq', a[2], a[1], b[2], b[1], 0.07, 1.94, VINO);
  }
  for (const z of [5.7, 7.9, 10.0])
    ventana('izq', z, z + 1.1, 3.75, 4.9, 3.9, {vidrio: 0x2c2a30, marco: VINO, nx: 2});

  // ---------- BACK ----------
  for (const x of [5.0, 7.6, 10.2])
    ventana('fondo', x, x + 1.2, 3.8, 4.9, 11.7, {vidrio: 0x2c2a30, marco: VINO, nx: 2});
  for (const x of [1.6, 7.2, 9.8])
    ventana('fondo', x, x + 1.3, 1.2, 2.3, 20.0, {vidrio: 0x2c2a30, marco: VINO, nx: 2});
  caja(4.6, 5.6, 0, 2.2, 20.0, 20.05, 'metal', VINO2);
}
