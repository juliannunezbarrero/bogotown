export const medidas = { ancho: 63, fondo: 47.2, alto: 70 };
export default function edificio({caja, pano, techo, cuad, ventana}){
  const PIE = 0x99948a, PI2 = 0x7f7b73, AZU = 0x2b5373, AZ2 = 0x35647f, OSC = 0x1f2c36, LIN = 0x93a3ad, NEG = 0x35353a, LET = 0x5a5d60, MET = 0x8b9196;
  const Y0 = 8.6, H = 3.8, N = 15, YT = Y0 + N * H, YP = YT + 1.8;
  // Tramo de muro entre dos puntos de la planta (recorrida con el exterior a la izquierda del avance), separado o metros
  const muro = (A, B, o, y0, y1, mat, col, t0 = 0, t1 = 1) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], l = Math.hypot(dx, dz), nx = dz / l * o, nz = -dx / l * o;
    const a = [A[0] + dx * t0 + nx, A[1] + dz * t0 + nz], b = [A[0] + dx * t1 + nx, A[1] + dz * t1 + nz];
    cuad([a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]], [b[0], y0, b[1]], mat, col);
  };
  const tapa = (P, c, y, mat, col) => { for (let i = 0; i < P.length; i += 2) {
    const a = P[i], b = P[(i + 1) % P.length], d = P[(i + 2) % P.length];
    if (i + 1 < P.length) cuad([c[0], y, c[1]], [a[0], y, a[1]], [b[0], y, b[1]], [d[0], y, d[1]], mat, col);
    else cuad([c[0], y, c[1]], [a[0], y, a[1]], [b[0], y, b[1]], [b[0], y, b[1]], mat, col);
  } };
  const P = [[11.8, 0.3], [19.5, 0.5], [38, 18.3], [57.9, 18.3], [61.3, 21], [61.3, 43.5], [47.5, 43.5], [47.1, 47], [16.1, 47], [15.2, 44], [11.7, 44], [11.7, 30.7], [0.7, 19.6], [0.3, 12.2]];
  const seg = k => [P[k], P[(k + 1) % P.length]];
  const linea = (k, o, col, t0, t1, alto = 0.28, mat = 'metal') => { for (let i = 1; i <= N; i++) muro(...seg(k), o, Y0 + i * H - alto, Y0 + i * H, mat, col, t0, t1); };
  const media = (k, t0, t1) => { for (let i = 0; i < N; i++) muro(...seg(k), 0.06, Y0 + i * H + 1, Y0 + i * H + 1.25, 'metal', LIN, t0, t1); };
  const franjas = (k, t0, t1) => { for (let i = 0; i < N; i++) muro(...seg(k), 0.2, Y0 + i * H - 0.3, Y0 + i * H + 1.35, 'liso', PIE, t0, t1); };
  const PIEDRA = { 0: 1, 4: 0, 6: 1, 8: 1, 9: 1, 12: 1 };
  P.forEach((_, k) => {
    const piedra = PIEDRA[k] === 1;
    muro(...seg(k), 0, Y0 - 0.2, YP, piedra ? 'liso' : 'vidrio', piedra ? PIE : (k === 2 ? AZU : AZ2));
    // Corona de piedra y base: zócalo oscuro, vidrio y viga
    if (!piedra) muro(...seg(k), 0.12, YT, YP, 'liso', PIE);
    muro(...seg(k), 0.14, Y0 - 1.4, Y0 + 0.1, 'liso', PIE);
    muro(...seg(k), -0.5, 1.6, Y0 - 1.2, 'vidrio', OSC);
    muro(...seg(k), 0.05, 0, 1.7, 'concreto', NEG);
  });
  // Muros cortina: líneas claras en la losa y en el antepecho
  [1, 2, 5, 10, 11].forEach(k => { linea(k, 0.08, LIN, 0, 1); media(k, 0, k === 1 ? 0.5 : 1); });
  // Terrazas de la fachada nororiental: fondo oscuro y losas de piedra largas y cortas
  muro(...seg(1), 0.05, Y0 + 2 * H, YT - H, 'vidrio', OSC, 0.55, 0.97);
  for (let i = 2; i < N - 1; i++) {
    const t0 = i % 2 ? 0.55 : 0.42, y = Y0 + i * H;
    muro(...seg(1), 0.9, y - 0.5, y + 0.95, 'liso', PIE, t0, 0.96);
    const [A, B] = seg(1), l = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / l * 0.9, -(B[0] - A[0]) / l * 0.9];
    const q = t => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t], a = q(t0), b = q(0.96);
    cuad([a[0], y - 0.5, a[1]], [b[0], y - 0.5, b[1]], [b[0] + n[0], y - 0.5, b[1] + n[1]], [a[0] + n[0], y - 0.5, a[1] + n[1]], 'liso', PI2);
  }
  // Pilares de piedra con ranura oscura de alto completo
  [[0, 0.42, 0.58], [12, 0.38, 0.62], [3, 0.4, 0.6]].forEach(([k, a, b]) => {
    if (k === 3) muro(...seg(k), 0.1, Y0, YP, 'liso', PIE);
    muro(...seg(k), 0.16, Y0, YP, 'vidrio', OSC, a, b);
  });
  // Costado suroriental: antepechos de piedra; norte: antepechos y pilar
  franjas(13, 0.06, 0.94);
  franjas(4, 0.16, 0.84);
  [[0, 0.15], [0.85, 1]].forEach(([a, b]) => muro(...seg(4), 0.3, 0, YP, 'liso', PIE, a, b));
  // Fondo (Carrera 9): dos pilares de piedra, vidrio y terrazas
  [[0, 0.12], [0.88, 1]].forEach(([a, b]) => muro(...seg(7), 0.2, 0, YP, 'liso', PIE, a, b));
  linea(7, 0.08, LIN, 0.12, 0.88); media(7, 0.12, 0.88);
  for (let i = 1; i < N; i++) muro(...seg(7), 0.5, Y0 + i * H - 0.4, Y0 + i * H + 0.9, 'liso', PIE, 0.14, i % 2 ? 0.4 : 0.5);
  // Alero bajo la torre, cubierta y cuarto técnico
  tapa(P, [30, 30], Y0 - 1.2, 'liso', PI2);
  tapa(P, [30, 30], YT + 0.9, 'concreto', PI2);
  caja(27, 45, YT + 0.8, 70, 24, 38, 'metal', MET);
  // Columnas de la base
  [[12.4, 1.2], [18, 1.2], [26.6, 8.8], [37.2, 18.5], [48.8, 18.5], [56.4, 18.5], [1, 12.4], [1.4, 18], [12, 30.4], [12, 42.2], [59.4, 31]].forEach(([x, z]) => caja(x, x + 1.5, 0, Y0 - 1.3, z, z + 1.5, 'liso', PIE));
  // Rincones de la planta cerrados detrás del vidrio de la base
  [[37.2, 18.7], [46.7, 42.1], [12.3, 30.1], [15, 42.6]].forEach(([x, z]) => caja(x, x + 1.2, 0, Y0 - 1.2, z, z + 1.2, 'vidrio', OSC));
  // Entrada y escalinata sobre la Séptima
  ventana('frente', 40.5, 47, 1.7, 6.6, 18.6, { vidrio: 0x3a4a54, marco: NEG, nx: 5, ny: 2 });
  [0, 1, 2, 3].forEach(j => caja(39, 48.6, 0, 1.7 - j * 0.42, 17 - j * 0.6, 18.4, 'concreto', PI2));
  // Letrero SAMSUNG en la corona, trazo a trazo sobre el muro oblicuo
  const [A, B] = seg(1), l = Math.hypot(B[0] - A[0], B[1] - A[1]), w = 1.05, y = YT + 0.12, h = 1.5, g = 0.26;
  const tr = (u, a, b, c, d) => muro(A, B, 0.2, y + c, y + d, 'liso', LET, (u + a) / l, (u + b) / l);
  const izq = u => tr(u, 0, g, 0, h), der = u => tr(u, w - g, w, 0, h), sup = u => tr(u, 0, w, h - g, h), inf = u => tr(u, 0, w, 0, g), med = (u, a = 0) => tr(u, a, w, h / 2 - g / 2, h / 2 + g / 2);
  const LETRA = {
    S: u => { sup(u); med(u); inf(u); tr(u, 0, g, h / 2, h); tr(u, w - g, w, 0, h / 2); },
    A: u => { izq(u); der(u); sup(u); med(u); },
    M: u => { izq(u); der(u); sup(u); tr(u, w / 2 - g / 2, w / 2 + g / 2, h * 0.3, h); },
    U: u => { izq(u); der(u); inf(u); },
    N: u => { izq(u); der(u); sup(u); },
    G: u => { izq(u); sup(u); inf(u); med(u, w / 2); tr(u, w - g, w, 0, h / 2); }
  };
  'SAMSUNG'.split('').forEach((c, i) => LETRA[c](1.6 + i * 1.5));
}
