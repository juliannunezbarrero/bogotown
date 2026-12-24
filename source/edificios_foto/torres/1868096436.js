export const medidas = { ancho: 89.8, fondo: 31.8, alto: 58 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const S = c => (c === 'frente' || c === 'izq' ? -1 : 1);
  // volumen pegado a la cara c, que sale d metros del plano p
  const bulto = (c, a0, a1, y0, y1, p, d, m, k) => {
    const q = p + S(c) * d, lo = Math.min(p, q), hi = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, lo, hi, m, k); else caja(lo, hi, y0, y1, a0, a1, m, k);
  };
  const hoja = (c, a0, a1, y0, y1, p, o, m, k) => pano(c, a0, a1, y0, y1, p + S(c) * o, m, k);
  // columna o cinta de ventanas: una lámina de vidrio y una franja de muro entre pisos
  const tira = (c, a0, a1, y0, n, h, p, v0, v1, m, k, vid) => {
    hoja(c, a0, a1, y0, y0 + n * h, p, 0.04, 'vidrio', vid);
    for (let i = 0; i <= n; i++) hoja(c, a0, a1, i ? y0 + (i - 1) * h + v1 : y0, i < n ? y0 + i * h + v0 : y0 + n * h, p, 0.12, m, k);
  };
  // pila de balcones: vidrio detrás y una losa con antepecho por piso
  const balc = (c, a0, a1, y0, n, h, p, d, alto, m, k, vid) => {
    hoja(c, a0, a1, y0, y0 + n * h, p, 0.04, 'vidrio', vid);
    for (let i = 0; i < n; i++) bulto(c, a0, a1, y0 + i * h - 0.2, y0 + i * h + alto, p, d, m, k);
  };
  // Life 72: barra de ladrillo arena, escalonada, sobre plataforma
  const LA = 0x9c876c, CAF = 0x6f5140, BAL = 0x4b4a4b, VID = 0x55646e, PLA = 0x7a5f4c, TE = 0x77736c;
  const h = 2.7, Y = 9, NB = 10, N = 16, T1 = Y + NB * h, T2 = Y + N * h;
  caja(0.6, 89.2, 0, Y, 3.2, 31, 'ladrillo', PLA);
  caja(7, 84, Y, T1 + 1, 3.4, 16, 'ladrillo', LA);
  caja(2, 88, Y, T1 + 1, 16, 28, 'ladrillo', LA);
  caja(8, 80, T1, T2 + 1, 7, 25, 'ladrillo', LA);
  techo(7.4, 83.6, 3.8, 27.6, T1 + 1.03, 'concreto', TE);
  techo(8.4, 79.6, 7.4, 24.6, T2 + 1.03, 'concreto', TE);
  // remate central vidriado y cuarto de máquinas
  caja(35, 53, T2, T2 + 4, 9, 20, 'liso', 0x6e7a76);
  hoja('frente', 35.4, 52.6, T2 + 1.2, T2 + 3.7, 9, 0.05, 'vidrio', 0x6f8580);
  caja(40, 47, T2, 58, 13, 22, 'ladrillo', LA);
  // frente (Calle 71)
  const v = (c, a, b, p, k) => tira(c, a, b, Y, NB, h, p, 0.95, 2.25, 'ladrillo', k || LA, VID);
  const u = (c, a, b, p, k) => tira(c, a, b, T1 + 1, N - NB, h - 1 / (N - NB), p, 0.85, 2.1, 'ladrillo', k || LA, VID);
  [[8, 11], [19.4, 21], [52, 55], [66, 69], [72.2, 75], [80, 83]].forEach(q => v('frente', q[0], q[1], 3.4));
  [[22, 32], [57, 65.4]].forEach(q => { hoja('frente', q[0] - 0.4, q[1] + 0.4, Y, T1 + 1, 3.4, 0.05, 'ladrillo', CAF); v('frente', q[0] + 1, q[1] - 1, 3.34, CAF); });
  [[12.4, 17.8, BAL], [33.4, 40, 0x6c7375], [43.6, 50.6, 0x6c7375], [75.6, 79, BAL]].forEach(q => balc('frente', q[0], q[1], Y, NB, h, 3.4, 1.3, 0.95, 'liso', q[2], 0x3f4a52));
  [[9, 12], [13.6, 17], [18.6, 22], [34, 38], [40, 47], [49, 53], [66, 70], [71.6, 75], [76.4, 79]].forEach(q => u('frente', q[0], q[1], 7));
  [[24, 32.6], [57, 64.6]].forEach(q => hoja('frente', q[0], q[1], T1 + 1, T2 + 1, 7, 0.06, 'ladrillo', CAF));
  // punta occidental: balcones oscuros en toda la altura
  balc('izq', 16.6, 19.6, Y, NB, h, 2, 1.3, 1, 'liso', BAL, 0x3a4248);
  balc('izq', 20.6, 23.4, Y, NB, h, 2, 1.3, 1, 'liso', BAL, 0x3a4248);
  v('izq', 25, 27.2, 2); v('izq', 5, 7.4, 7); v('izq', 10.4, 13.4, 7);
  balc('izq', 15, 23.6, T1 + 1, N - NB, 2.55, 8, 1.4, 1, 'liso', BAL, 0x3a4248);
  u('izq', 9, 12.6, 8);
  // punta oriental
  v('der', 5, 8, 84); v('der', 10.6, 13.6, 84); v('der', 18, 21, 88); v('der', 23.4, 26.4, 88);
  u('der', 9, 13, 80); u('der', 17, 22, 80);
  // fondo (Calle 72)
  for (let i = 0; i < 9; i++) { const a = 5 + i * 9.2; if (i !== 4) v('fondo', a, a + 6, 28); }
  hoja('fondo', 40, 48, Y, T1 + 1, 28, 0.06, 'ladrillo', CAF);
  for (let i = 0; i < 7; i++) { const a = 10 + i * 10; if (i !== 3) u('fondo', a, a + 7, 25); }
  hoja('fondo', 40, 47, T1 + 1, T2 + 1, 25, 0.06, 'ladrillo', CAF);
  // plataforma
  [[2, 20], [22, 38], [50, 68], [70, 88]].forEach(q => ventana('frente', q[0], q[1], 0.4, 4, 3.2, { vidrio: 0x46525a, marco: 0x33302e, nx: 5 }));
  caja(38.5, 49.5, 4, 4.5, 1.4, 3.2, 'concreto', 0x77726a);
  ventana('frente', 40, 48, 0.1, 3.8, 3.2, { vidrio: 0x4d5a62, marco: 0x2f2f30, nx: 4 });
  hoja('frente', 1, 88.8, 5.6, 7.6, 3.2, 0.06, 'liso', 0x54453b);
}
