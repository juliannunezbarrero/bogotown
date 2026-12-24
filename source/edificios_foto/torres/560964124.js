// Edificio de la Carrera 13 con calle 77: ladrillo claro, esquina gris de piso a techo y local en el primer piso
export const medidas = { ancho: 32.8, fondo: 24.5, alto: 54.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c7750, GR = 0x4a4a4e, VID = 0x5b6d7a, OSC = 0x2c3136, ROJ = 0xa3282c, MET = 0x35383b;
  const Y0 = 6.4, H = 2.97, N = 15, T = Y0 + N * H + 0.7;
  const s = c => (c === 'frente' || c === 'izq' ? -1 : 1);
  // muro con columnas de ventanas: tiras de vidrio de piso a techo y una franja de muro por piso
  const muro = (cara, a0, a1, p, cols, mat, c, n0 = 0) => {
    const o = s(cara), v0 = Math.min(...cols.map(q => q[0])) - 0.3, v1 = Math.max(...cols.map(q => q[1])) + 0.3;
    cols.forEach(q => pano(cara, q[0], q[1], Y0 + n0 * H + 0.8, Y0 + N * H, p + o * 0.04, 'vidrio', VID));
    for (let i = n0; i <= N; i++) pano(cara, Math.max(a0, v0), Math.min(a1, v1), Y0 + i * H - (i === n0 ? 0 : 0.55), Y0 + i * H + (i === N ? 0.1 : 0.85), p + o * 0.12, mat, c);
  };
  caja(0, 32.8, 0, 6, 0.3, 24.4, 'liso', GR);
  caja(0, 32.8, 6, T, 0, 21, 'ladrillo', LAD);
  caja(0, 32.8, 6, Y0 + 6 * H, 21, 24.4, 'ladrillo', LAD);
  // frente: columnas de ventanas simétricas y dos pilas de balcones
  muro('frente', 0, 32.8, 0, [[1.9, 3.6], [4.7, 6.8], [8.3, 9.8], [13.4, 15.4], [17.4, 19.4], [23, 24.5], [26, 28.1], [29.2, 30.9]], 'ladrillo', LAD);
  for (const x of [10.5, 20.3]) {
    pano('frente', x, x + 2, Y0, T - 0.9, -0.16, 'vidrio', OSC);
    for (let i = 0; i < N; i++) caja(x - 0.1, x + 2.1, Y0 + i * H - 0.2, Y0 + i * H + 0.9, -0.75, 0, 'ladrillo', LAD);
  }
  for (const a of [5.75, 27.05]) pano('frente', a - 0.06, a + 0.06, Y0 + 0.8, T - 0.7, -0.17, 'metal', MET);
  // esquina gris
  caja(31.4, 33, 6, T + 0.5, -0.25, 2.8, 'liso', GR);
  pano('frente', 0, 0.9, 6, T, -0.16, 'liso', GR);
  // calle 77
  muro('der', 2.8, 21, 32.8, [[4.8, 6.6], [8.9, 10.1], [11.7, 12.9], [14.9, 16.6], [17.2, 19]], 'ladrillo', LAD);
  // cuerpo bajo de atrás con balcones
  pano('der', 21.4, 24.1, Y0, Y0 + 6 * H - 0.6, 32.86, 'vidrio', OSC);
  for (let i = 0; i < 6; i++) caja(32.8, 33.6, Y0 + i * H - 0.2, Y0 + i * H + 0.9, 21.2, 24.3, 'ladrillo', LAD);
  // fondo y costado sur
  for (const [a, b] of [[2.5, 4.3], [8, 9.8], [14.5, 18.3], [23, 24.8], [28.5, 30.3]]) pano('fondo', a, b, Y0 + 6 * H + 0.8, T - 0.7, 21.04, 'vidrio', VID);
  for (let i = 6; i <= N; i++) pano('fondo', 2, 30.8, Y0 + i * H - (i > 6 ? 0.55 : 0), Y0 + i * H + (i === N ? 0.1 : 0.85), 21.12, 'ladrillo', LAD);
  for (const [a, b] of [[8, 9.8], [23, 24.8]]) for (let i = 0; i < 6; i++) pano('fondo', a, b, Y0 + i * H + 0.8, Y0 + i * H + 2.4, 24.44, 'vidrio', VID);
  muro('izq', 3, 18, 0, [[8, 9.2], [12, 13.2]], 'ladrillo', LAD);
  // primer piso: vitrinas, franja roja y placa gris
  for (let i = 0; i < 5; i++) ventana('frente', 1 + i * 6.3, 6.3 + i * 6.3, 0.3, 3.5, 0.3, {vidrio: OSC, marco: MET, nx: 3});
  for (let i = 0; i < 3; i++) ventana('der', 1.2 + i * 6.6, 6.8 + i * 6.6, 0.3, 3.5, 32.8, {vidrio: OSC, marco: MET, nx: 3});
  caja(0.3, 33.4, 3.6, 4.1, -0.6, 0.3, 'liso', ROJ);
  caja(32.8, 33.4, 3.6, 4.1, 0.3, 20, 'liso', ROJ);
  caja(0, 33, 5.7, 6.4, -0.25, 0, 'liso', GR);
  caja(32.8, 33, 5.7, 6.4, 0, 21, 'liso', GR);
  // remate
  caja(0, 32.8, T, T + 0.45, 0, 0.3, 'liso', GR);
  caja(32.5, 32.8, T, T + 0.45, 0.3, 21, 'liso', GR);
  caja(18, 27, T, T + 3, 8, 14.5, 'ladrillo', LAD);
}
