// Carrera 1 Bis A: conjunto gris y ladrillo escalonado, con culata gris y ochave al oriente, 30 pisos
export const medidas = { ancho: 71.4, fondo: 33.2, alto: 82.8 };
export default function edificio({caja, pano, techo, cuad, ventana, aviso}){
  const VID = 0x3f4d58;
  // Trama: una lamina de vidrio, un antepecho por piso y machones de piso a techo entre los vanos
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  const trama = (c, p, y0, n, h, vanos, muro, { banda = muro, ant = 1.1, mat = 'ladrillo', matB = mat, vid = VID } = {}) => {
    const s = S[c], a = vanos[0][0], b = vanos[vanos.length - 1][1], y1 = y0 + n * h;
    pano(c, a, b, y0, y1, p + s * 0.03, 'vidrio', vid);
    for (let i = 0; i < n; i++) pano(c, a, b, y0 + i * h, y0 + i * h + ant, p + s * 0.11, matB, banda);
    for (let i = 1; i < vanos.length; i++) pano(c, vanos[i - 1][1], vanos[i][0], y0, y1, p + s * 0.17, mat, muro);
  };
  // Pila de balcones: vidrio al fondo y una losa con antepecho por piso
  const balcones = (c, a, b, p, y0, n, h, sale, color, alto = 0.95) => {
    const s = S[c], q0 = Math.min(p, p + s * sale), q1 = Math.max(p, p + s * sale);
    pano(c, a, b, y0, y0 + n * h, p + s * 0.03, 'vidrio', VID);
    for (let i = 0; i < n; i++) c === 'frente' || c === 'fondo'
      ? caja(a, b, y0 + i * h - 0.2, y0 + i * h + alto, q0, q1, 'liso', color)
      : caja(q0, q1, y0 + i * h - 0.2, y0 + i * h + alto, a, b, 'liso', color);
  };
  // n vanos iguales de ancho w repartidos entre a y b
  const reparte = (a, b, n, w) => Array.from({ length: n }, (_, i) => { const m = a + (b - a) * (i + 0.5) / n; return [m - w / 2, m + w / 2]; });

  const LAD = 0x9b553c, LAD2 = 0x87482f, GRI = 0x72706c, G = 4, YG = G * 2.8, H = 2.6, N = 26, YT = YG + N * H, NB = 16, YB = YG + NB * H;
  // Torre oriental: cuerpo recto y punta en ochave
  caja(18, 36, 0, YT + 1, 1.2, 22.8, 'ladrillo', LAD);
  caja(36, 48.2, 0, YT + 1 - H, 13, 22.8, 'liso', GRI);
  const P = [[18, 1.2], [3.3, 1.2], [0.2, 6.5], [18, 19.6]], TOP = YT + 3.4;
  const lado = (a, b, y0, y1, m, k, d = 0, t0 = 0, t1 = 1) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L;
    const q = t => [a[0] + ux * L * t - uz * d, a[1] + uz * L * t + ux * d], u = q(t0), v = q(t1);
    cuad([u[0], y0, u[1]], [v[0], y0, v[1]], [v[0], y1, v[1]], [u[0], y1, u[1]], m, k);
  };
  lado(P[0], P[1], 0, TOP, 'ladrillo', LAD); lado(P[1], P[2], 0, TOP, 'liso', GRI);
  lado(P[2], P[3], 0, TOP, 'ladrillo', LAD); lado(P[3], P[0], YT, TOP, 'ladrillo', LAD);
  cuad([P[0][0], TOP, P[0][1]], [P[1][0], TOP, P[1][1]], [P[2][0], TOP, P[2][1]], [P[3][0], TOP, P[3][1]], 'concreto', GRI);
  // Ochave: ladrillo con una columna de ventanas y el gran panel gris ciego
  lado(P[2], P[3], 0, TOP, 'liso', GRI, 0.08, 0.42, 0.8);
  lado(P[2], P[3], YG, YT, 'vidrio', VID, 0.06, 0.12, 0.26);
  for (let i = 0; i < N; i++) lado(P[2], P[3], YG + i * H, YG + i * H + 1.1, 'ladrillo', LAD, 0.14, 0.12, 0.26);
  // Torre occidental: cuerpo alto y dos escalones que bajan hacia el occidente
  caja(40.5, 62, 0, YT + 1, 1.2, 8.45, 'liso', GRI);
  caja(52.6, 62, 0, YT + 1, 8.5, 29, 'liso', GRI);
  caja(41.1, 52.6, 0, YT + 1 - 2 * H, 23.6, 28.4, 'liso', GRI);
  caja(35.2, 41.1, 0, YT + 1 - 2 * H, 22.8, 27, 'liso', GRI);
  caja(62, 66, 0, YT + 1 - 4 * H, 0.4, 32.6, 'liso', GRI);
  caja(66, 71.2, 0, YB + 1, 0.4, 32.6, 'ladrillo', LAD);
  // Trama gris: machones de piso a techo, antepecho de ladrillo abajo y gris arriba
  const reja = (c, a, b, p, n, k) => {
    const m = 6, v = reparte(a, b, k, (b - a) / k - 0.9), o = { mat: 'liso', ant: 0.95 };
    trama(c, p, YG, Math.min(m, n), H, v, GRI, { ...o, banda: LAD, matB: 'ladrillo' });
    if (n > m) trama(c, p, YG + m * H, n - m, H, v, GRI, { ...o, banda: 0x85827c, matB: 'liso' });
  };
  reja('frente', 18.4, 35.8, 1.2, N, 5); reja('frente', 40.8, 61.8, 1.2, N, 6);
  reja('frente', 62.2, 65.9, 0.4, N - 4, 1); reja('frente', 66.2, 71, 0.4, NB, 1);
  trama('frente', 1.2, YG, N, H, [[5.2, 7.4], [9.4, 11.6], [13.6, 15.8]], LAD);
  reja('fondo', 24, 35.8, 22.8, N, 3); reja('fondo', 41.4, 52.4, 28.4, N - 2, 3);
  reja('fondo', 53, 61.8, 29, N, 2); reja('fondo', 62.2, 65.9, 32.6, N - 4, 1); reja('fondo', 66.2, 71, 32.6, NB, 1);
  // Culata occidental: ladrillo ciego con machones grises
  [3, 16, 29].forEach(z => pano('der', z - 1, z + 1, 0, YB + 1, 71.28, 'liso', GRI));
  trama('der', 66, YB + H, N - 5 - NB, H, reparte(2, 31, 6, 3.4), GRI, { mat: 'liso', banda: 0x85827c, matB: 'liso' });
  // Parqueaderos: ranuras oscuras; porteria
  [[18.8, 35.6, 1.2], [41.2, 61.4, 1.2]].forEach(([a, b, p]) => {
    pano('frente', a, b, 0, YG, p - 0.05, 'ladrillo', LAD);
    for (let i = 1; i < G; i++) pano('frente', a + 0.4, b - 0.4, i * 2.8 + 1.4, i * 2.8 + 2.3, p - 0.12, 'liso', 0x2a2928);
  });
  ventana('frente', 24, 30, 0.08, 2.5, 1.15, { vidrio: VID, marco: 0x2f2d2b, nx: 4 });
  ventana('frente', 48, 53, 0.6, 2.4, 1.15, { vidrio: VID, marco: 0x2f2d2b, nx: 4 });
  caja(22, 31, YT + 1, YT + 4, 6, 17, 'ladrillo', LAD2);
  caja(53.5, 61, YT + 1, YT + 3.6, 5, 16, 'ladrillo', LAD2);
}
