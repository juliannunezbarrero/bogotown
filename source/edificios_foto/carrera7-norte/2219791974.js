export const medidas = { ancho: 25.3, fondo: 21.4, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 6.0, HR = 5.7;
  const AZUL = 0x7d8a9b, CLARO = 0x929fad, PALIDO = 0xa3adb5, MED = 0x808890;
  const OSC = 0x59636f, NEGRO = 0x1d2126, BLANCO = 0xe6e9ea, VERDE = 0x8cc152, VID = 0x2c353e;

  // Footprint: two oblique arms around the forecourt
  const A = [21.8, 0], B = [25.3, 0], C = [15.8, 21.4], D = [17.55, 10.75];
  const E = [11.5, 11.45], F = [0, 0], G = [3.8, 0];

  // Oblique wall frame: s along the wall, y up, d outwards
  function eje(P, Q){
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L: L, p: (s, y, d) => [P[0] + ux * s - uz * d, y, P[1] + uz * s + ux * d] };
  }
  function plano(w, s0, s1, y0, y1, d, mat, col){
    cuad(w.p(s0, y0, d), w.p(s1, y0, d), w.p(s1, y1, d), w.p(s0, y1, d), mat, col);
  }
  function barra(w, s0, s1, y0, y1, d0, d1, mat, col){
    plano(w, s0, s1, y0, y1, d1, mat, col);
    cuad(w.p(s0, y1, d0), w.p(s1, y1, d0), w.p(s1, y1, d1), w.p(s0, y1, d1), mat, col);
    cuad(w.p(s0, y0, d0), w.p(s1, y0, d0), w.p(s1, y0, d1), w.p(s0, y0, d1), mat, col);
    cuad(w.p(s0, y0, d0), w.p(s0, y0, d1), w.p(s0, y1, d1), w.p(s0, y1, d0), mat, col);
    cuad(w.p(s1, y0, d0), w.p(s1, y0, d1), w.p(s1, y1, d1), w.p(s1, y1, d0), mat, col);
  }
  // Wall with real openings: each opening is [s0, s1, y0, y1, depth]
  function muro(w, huecos, mat, col){
    const orden = (a) => a.sort((m, n) => m - n).filter((v, i) => i === 0 || v - a[i - 1] > 0.001);
    let ss = [0, w.L], ys = [0, H];
    huecos.forEach(h => { ss.push(h[0], h[1]); ys.push(h[2], h[3]); });
    ss = orden(ss); ys = orden(ys);
    for (let i = 0; i < ss.length - 1; i++) for (let j = 0; j < ys.length - 1; j++){
      const sm = (ss[i] + ss[i + 1]) / 2, ym = (ys[j] + ys[j + 1]) / 2;
      if (huecos.some(h => sm > h[0] && sm < h[1] && ym > h[2] && ym < h[3])) continue;
      plano(w, ss[i], ss[i + 1], ys[j], ys[j + 1], 0, mat, col);
    }
    huecos.forEach(h => {
      const s0 = h[0], s1 = h[1], y0 = h[2], y1 = h[3], r = -h[4];
      cuad(w.p(s0, y0, 0), w.p(s0, y0, r), w.p(s0, y1, r), w.p(s0, y1, 0), mat, col);
      cuad(w.p(s1, y0, 0), w.p(s1, y0, r), w.p(s1, y1, r), w.p(s1, y1, 0), mat, col);
      cuad(w.p(s0, y0, 0), w.p(s1, y0, 0), w.p(s1, y0, r), w.p(s0, y0, r), mat, col);
      cuad(w.p(s0, y1, 0), w.p(s1, y1, 0), w.p(s1, y1, r), w.p(s0, y1, r), mat, col);
    });
  }
  function vidriera(w, h, nx, ny, marco, vidrio){
    const s0 = h[0], s1 = h[1], y0 = h[2], y1 = h[3], r = -h[4], g = 0.06;
    plano(w, s0, s1, y0, y1, r, 'vidrio', vidrio);
    barra(w, s0, s1, y0, y0 + g, r, r + 0.06, 'metal', marco);
    barra(w, s0, s1, y1 - g, y1, r, r + 0.06, 'metal', marco);
    for (let i = 0; i <= nx; i++){
      const c = s0 + g / 2 + (s1 - s0 - g) * i / nx;
      barra(w, c - g / 2, c + g / 2, y0, y1, r, r + 0.06, 'metal', marco);
    }
    for (let j = 1; j < ny; j++){
      const c = y0 + (y1 - y0) * j / ny;
      barra(w, s0, s1, c - g / 2, c + g / 2, r, r + 0.05, 'metal', marco);
    }
  }
  function remate(w, col){ barra(w, 0, w.L, H - 0.1, H + 0.03, -0.14, 0.03, 'concreto', col); }

  const wBA = eje(B, A), wAD = eje(A, D), wDE = eje(D, E), wEG = eje(E, G);
  const wGF = eje(G, F), wFC = eje(F, C), wCB = eje(C, B);

  // ---------- Roof slabs ----------
  const t = (P) => [P[0], HR, P[1]];
  const M = [(D[0] + E[0]) / 2, (D[1] + E[1]) / 2];
  cuad(t(A), t(B), t(C), t(D), 'concreto', MED);
  cuad(t(M), t(D), t(C), t(E), 'concreto', MED);
  cuad(t(F), t(G), t(E), t(C), 'concreto', MED);

  // ---------- Party walls ----------
  muro(wFC, [], 'concreto', 0x8b9298);
  muro(wCB, [], 'concreto', 0x858d96);

  // ---------- Right arm: street end ----------
  muro(wBA, [[0.85, 2.4, 3.55, 5.1, 0.2], [0.85, 2.4, 0.05, 2.65, 0.14]], 'concreto', AZUL);
  ventana('frente', 22.9, 24.45, 3.55, 5.1, 0.2, {vidrio: 0x211f20, marco: 0x343a42, nx: 2, ny: 1});
  // double door
  pano('frente', 22.9, 24.45, 0.05, 2.65, 0.14, 'metal', 0x66727f);
  for (let i = 0; i < 2; i++){
    const x0 = 22.94 + i * 0.75;
    ventana('frente', x0, x0 + 0.72, 0.1, 1.14, 0.13, {vidrio: 0xaebac6, marco: 0x758290, saliente: 0.04});
    ventana('frente', x0, x0 + 0.72, 1.18, 2.6, 0.13, {vidrio: 0xaebac6, marco: 0x758290, saliente: 0.04});
  }
  caja(23.6, 23.63, 0.95, 1.4, 0.03, 0.13, 'metal', 0xd0d4d8);
  caja(23.71, 23.74, 0.95, 1.4, 0.03, 0.13, 'metal', 0xd0d4d8);
  aviso('frente', 23.04, 23.55, 1.75, 2.05, 0.08, 'ATM', {fondo: 0x2b86d1, tinta: 0xffffff});
  // food poster on the right leaf
  pano('frente', 23.77, 24.33, 1.27, 2.52, 0.09, 'liso', 0x4a3a33);
  cuad([23.8, 1.5, 0.08], [24.25, 1.3, 0.08], [24.31, 1.58, 0.08], [23.86, 1.8, 0.08], 'liso', 0xd18a3c);
  cuad([23.84, 1.6, 0.07], [24.26, 1.42, 0.07], [24.28, 1.5, 0.07], [23.86, 1.69, 0.07], 'liso', 0x7da23e);
  cuad([23.8, 2.0, 0.08], [24.3, 1.85, 0.08], [24.3, 2.4, 0.08], [23.95, 2.45, 0.08], 'liso', 0xd9c3a2);
  // facade joints
  pano('frente', 21.82, 25.1, 3.42, 3.46, -0.012, 'liso', OSC);
  pano('frente', 21.82, 25.1, 2.76, 2.79, -0.012, 'liso', OSC);
  pano('frente', 22.8, 22.83, 0, 3.42, -0.012, 'liso', OSC);
  pano('frente', 24.54, 24.57, 0, 3.42, -0.012, 'liso', OSC);
  caja(22.84, 24.51, 3.47, 3.55, -0.06, 0.02, 'concreto', 0x8f9baa);
  // small signs, tilted white plate, drainpipe, cables
  aviso('frente', 24.62, 25.04, 0.78, 1.32, -0.02, 'CAFE', {fondo: 0x2f8f45, tinta: 0xffffff});
  aviso('frente', 24.7, 25.02, 1.68, 1.82, -0.02, 'CAJERO', {fondo: 0x2a3038, tinta: 0xffffff});
  cuad([22.02, 4.95, -0.02], [22.34, 5.1, -0.1], [22.36, 5.75, -0.1], [22.06, 5.55, -0.02], 'liso', 0xc3cbd1);
  caja(25.14, 25.23, 0, H, -0.09, 0, 'metal', 0xa9b2ba);
  caja(24.3, 24.33, 2.65, H, -0.03, 0, 'liso', 0x30353b);
  caja(24.44, 24.46, 3.3, H, -0.03, 0, 'liso', 0x30353b);
  caja(21.8, 25.3, 0, 0.12, -0.03, 0, 'concreto', 0x666f7a);
  // floodlight on the parapet
  caja(23.18, 23.23, 5.95, 6.4, 0.05, 0.1, 'metal', 0x4a4f55);
  caja(23.02, 23.4, 6.3, 6.65, 0.02, 0.14, 'metal', 0x3a3e43);

  // ---------- Right arm: cafe side facing the forecourt ----------
  const adAlto = [[1.15, 2.6, 3.65, 4.95, 0.14], [4.0, 8.0, 3.65, 4.95, 0.14]];
  const adBajo = [[2.2, 4.6, 0.05, 2.45, 0.2], [5.2, 7.4, 0.05, 2.45, 0.2], [8.1, 10.4, 0.05, 2.45, 0.2]];
  muro(wAD, adAlto.concat(adBajo), 'concreto', CLARO);
  vidriera(wAD, adAlto[0], 2, 1, 0x4c5661, VID);
  vidriera(wAD, adAlto[1], 4, 1, 0x4c5661, VID);
  adBajo.forEach((h, i) => vidriera(wAD, h, i === 1 ? 2 : 3, i === 1 ? 1 : 2, BLANCO, 0x46525c));
  plano(wAD, 1.75, 2.15, 0.1, 2.5, 0.015, 'liso', BLANCO);
  plano(wAD, 4.65, 5.15, 0.1, 2.5, 0.015, 'liso', BLANCO);
  plano(wAD, 7.45, 8.05, 0.1, 2.5, 0.015, 'liso', BLANCO);
  plano(wAD, 7.55, 7.95, 0.9, 1.9, 0.03, 'liso', 0xb5483a);
  plano(wAD, 0.02, 11.4, 3.42, 3.46, 0.012, 'liso', 0x6d7986);
  // green awning
  const s0 = 1.9, s1 = 10.8, sal = 0.42;
  cuad(wAD.p(s0, 2.92, 0), wAD.p(s1, 2.92, 0), wAD.p(s1, 2.65, sal), wAD.p(s0, 2.65, sal), 'liso', VERDE);
  plano(wAD, s0, s1, 2.47, 2.65, sal, 'liso', 0x7ab03f);
  [s0, s1].forEach(s => cuad(wAD.p(s, 2.5, 0), wAD.p(s, 2.47, sal), wAD.p(s, 2.65, sal), wAD.p(s, 2.92, 0), 'liso', 0x7ab03f));
  // CAFE lettering; from outside, text runs towards decreasing s
  const letras = ['ltb', 'lrtm', 'ltm', 'ltmb'];
  letras.forEach((q, i) => {
    const a = 3.15 - i * 0.4, an = 0.28, y0 = 2.99, y1 = 3.38, g = 0.07, c = 0x20252b;
    const pon = (u0, u1, v0, v1) => plano(wAD, a - u1, a - u0, v0, v1, 0.03, 'liso', c);
    if (q.indexOf('l') >= 0) pon(0, g, y0, y1);
    if (q.indexOf('r') >= 0) pon(an - g, an, y0, y1);
    if (q.indexOf('t') >= 0) pon(0, an, y1 - g, y1);
    if (q.indexOf('m') >= 0) pon(0, an, 3.15, 3.15 + g);
    if (q.indexOf('b') >= 0) pon(0, an, y0, y0 + g);
  });

  // ---------- Rear block: 24H workshop ----------
  const garaje = [0.5, 4.9, 0, 2.45, 1.5];
  const deV = [1.75, 5.6, 3.5, 4.95, 0.14], deP = [0.2, 1.55, 3.3, 4.95, 0.14];
  muro(wDE, [garaje, deV, deP], 'concreto', CLARO);
  plano(wDE, 0.5, 4.9, 0, 2.45, -1.49, 'liso', NEGRO);
  barra(wDE, 0.5, 4.9, 2.2, 2.45, -0.3, -0.1, 'metal', 0x4d565f);
  plano(wDE, 3.7, 4.7, 0.1, 1.7, -1.46, 'liso', 0x8a5a3c);
  plano(wDE, 3.75, 4.65, 0.8, 0.88, -1.44, 'liso', 0xd6cf66);
  vidriera(wDE, deV, 5, 1, 0x59636e, VID);
  vidriera(wDE, deP, 2, 1, 0x59636e, VID);
  barra(wDE, 0.05, 6.0, 2.52, 2.6, 0, 0.05, 'concreto', 0x74808d);
  caja(13.35, 14.95, 2.65, 3.22, 11.01, 11.26, 'liso', 0x8a96a4);
  aviso('frente', 13.35, 14.95, 2.65, 3.22, 11.0, '24H', {fondo: 0x8a96a4, tinta: 0xffffff});
  plano(wDE, 4.4, 5.8, 2.68, 3.2, 0.02, 'liso', 0x5d6772);
  for (let i = 0; i < 4; i++) plano(wDE, 4.5, 5.7, 2.74 + i * 0.115, 2.79 + i * 0.115, 0.03, 'liso', BLANCO);
  plano(wDE, 5.1, 5.7, 1.2, 2.0, 0.02, 'liso', 0x2f78bd);
  // landing and rail beside the upper door
  barra(wDE, 0.1, 1.75, 3.18, 3.3, 0, 0.45, 'metal', 0x3b4148);
  barra(wDE, 0.1, 1.75, 4.16, 4.21, 0.4, 0.45, 'metal', 0x2f343a);
  barra(wDE, 0.1, 1.75, 3.72, 3.75, 0.41, 0.44, 'metal', 0x2f343a);
  for (let i = 0; i <= 6; i++){
    const s = 0.1 + i * 0.268;
    barra(wDE, s, s + 0.035, 3.3, 4.18, 0.41, 0.44, 'metal', 0x2f343a);
  }

  // ---------- Left arm: shop side facing the forecourt ----------
  const egAlto = [[1.0, 4.0, 3.6, 4.95, 0.14], [5.0, 8.0, 3.6, 4.95, 0.14]];
  const egBajo = [[1.6, 5.2, 0.05, 2.4, 0.3], [6.0, 7.7, 0.05, 2.4, 0.2], [8.2, 10.4, 0.05, 2.4, 0.2], [10.9, 13.3, 0.05, 2.4, 0.2]];
  muro(wEG, egAlto.concat(egBajo), 'concreto', PALIDO);
  egAlto.forEach(h => vidriera(wEG, h, 4, 1, 0x59636e, VID));
  egBajo.forEach((h, i) => vidriera(wEG, h, i === 0 ? 4 : 3, 2, i === 0 ? 0x59636e : BLANCO, 0x3d4a55));
  // blue billboards upstairs
  for (let i = 0; i < 2; i++){
    const a = 9.0 + i * 2.25;
    barra(wEG, a, a + 2.1, 3.5, 5.05, 0, 0.06, 'liso', 0x2a6db0);
    plano(wEG, a + 0.2, a + 1.9, 4.45, 4.75, 0.075, 'liso', BLANCO);
    plano(wEG, a + 0.2, a + 1.3, 4.1, 4.28, 0.075, 'liso', 0x9fd0ee);
    plano(wEG, a + 1.0, a + 1.85, 3.62, 3.98, 0.075, 'liso', 0xd8b23c);
  }
  // fascia sign
  barra(wEG, 6.2, 13.6, 2.52, 3.28, 0, 0.08, 'liso', 0xdfe5e2);
  plano(wEG, 6.3, 13.5, 2.56, 2.68, 0.095, 'liso', 0x5d9d59);
  for (let i = 0; i < 9; i++) plano(wEG, 6.7 + i * 0.75, 7.2 + i * 0.75, 2.83, 3.12, 0.095, 'liso', i % 3 === 2 ? 0xc23a33 : 0x3f5a70);
  plano(wEG, 11.1, 11.75, 0.7, 1.9, -0.12, 'liso', 0xe0e6ea);
  plano(wEG, 8.4, 8.85, 0.8, 1.8, -0.12, 'liso', 0x2c74b8);

  // ---------- Left arm: BOSCH street end ----------
  muro(wGF, [[1.05, 2.75, 3.6, 5.15, 0.2], [0.35, 1.6, 0.05, 2.45, 0.15], [1.8, 3.4, 0.05, 2.45, 0.15]], 'concreto', PALIDO);
  ventana('frente', 1.05, 2.75, 3.6, 5.15, 0.2, {vidrio: 0x24282c, marco: 0x424a52, nx: 2, ny: 1});
  ventana('frente', 0.4, 2.0, 0.05, 2.45, 0.15, {vidrio: 0x3b4c5c, marco: 0xc9d0d5, nx: 2, ny: 2});
  ventana('frente', 2.2, 3.45, 0.05, 2.45, 0.15, {vidrio: 0x3b4c5c, marco: 0xc9d0d5, nx: 2, ny: 1});
  caja(0.05, 3.78, 2.58, 3.45, -0.16, 0, 'liso', 0x1f5fae);
  caja(0.05, 3.78, 2.58, 2.66, -0.19, -0.15, 'liso', 0xc9d6df);
  aviso('frente', 0.75, 3.05, 2.76, 3.36, -0.18, 'BOSCH', {fondo: 0xf2f3f3, tinta: 0xd3222b});
  // shop-window posters
  pano('frente', 0.5, 1.1, 1.4, 2.3, 0.08, 'liso', 0x2f7fc4);
  pano('frente', 0.56, 1.04, 1.95, 2.18, 0.07, 'liso', BLANCO);
  pano('frente', 1.3, 1.88, 0.35, 1.1, 0.08, 'liso', 0xd9e2e8);
  pano('frente', 1.36, 1.82, 0.75, 1.0, 0.07, 'liso', 0x2f7fc4);
  pano('frente', 2.32, 2.74, 1.3, 2.1, 0.08, 'liso', 0xd9e2e8);
  pano('frente', 2.92, 3.34, 1.5, 2.2, 0.08, 'liso', 0x3f8fce);
  caja(0, 3.8, 0, 0.12, -0.03, 0, 'concreto', 0x6d757d);

  // ---------- Parapet copings ----------
  remate(wBA, 0x8a96a5);
  remate(wAD, 0xa5afb9);
  remate(wDE, 0xa5afb9);
  remate(wEG, 0xb0b8be);
  remate(wGF, 0xb0b8be);
  barra(wFC, 0.15, wFC.L - 0.15, H - 0.1, H + 0.03, -0.14, 0, 'concreto', 0x8b9298);
  barra(wCB, 0.15, wCB.L - 0.15, H - 0.1, H + 0.03, -0.14, 0, 'concreto', 0x858d96);
}
