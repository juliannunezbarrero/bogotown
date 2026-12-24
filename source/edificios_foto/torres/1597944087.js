export const medidas = { ancho: 32.4, fondo: 22.2, alto: 50.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEG = 0x37383a, CR = 0xb7a48c, TAN = 0x94785d, VID = 0x9aa6ad, OSC = 0x454f56, LAM = 0x3f322b, ALU = 0x26282a;
  const W = 32.4, F = 22.2, H = 3.1, G = 4, y = k => (k ? G + (k - 1) * H : 0); // k: 0 = primer piso
  const T = y(13);
  // planta en H: dos barras y un centro
  caja(0, W, 0, T, 0.3, 6.6, 'liso', NEG);
  caja(11.2, 21.2, 0, T, 6.6, 11.3, 'ladrillo', TAN);
  caja(0, W, 0, T, 11.3, F - 0.3, 'liso', NEG);
  const vid = (c, a0, a1, k, p, puerta) => {
    const o = c === 'frente' || c === 'izq' ? -1 : 1, y0 = y(k) + (puerta ? 0.15 : 0.7), y1 = y(k) + 2.6;
    pano(c, a0, a1, y0, y1, p + o * 0.04, 'vidrio', puerta ? OSC : VID);
    const m = Math.max(2, Math.round((a1 - a0) / 1.3));
    for (let i = 1; i < m; i++) { const a = a0 + (a1 - a0) * i / m; pano(c, a - 0.05, a + 0.05, y0, y1, p + o * 0.08, 'metal', ALU); }
  };
  // marcos claros que agrupan apartamentos: viga (h) y parales (v)
  const h = (x0, x1, k) => caja(x0, x1, y(k) - 0.2, y(k) + 0.2, 0, 0.3, 'liso', CR);
  const v = (x, k0, k1) => caja(x - 0.18, x + 0.18, y(k0), y(k1), 0, 0.3, 'liso', CR);
  const R = 32.22, L = 0.18;
  for (const k of [2, 4, 5, 7, 11, 12, 13]) h(0, W, k);
  v(L, 2, 13); v(R, 2, 13);
  h(17.5, W, 3); v(17.5, 2, 4); v(21, 4, 5);
  v(6.6, 5, 7); v(19.4, 5, 7); v(26.4, 5, 7); h(26.4, W, 6);
  v(8.4, 7, 11); v(25.2, 7, 11); for (const k of [8, 9, 10]) h(8.4, 25.2, k);
  v(19.2, 11, 12); v(20.2, 12, 13);
  // ventanas del frente, piso por piso
  const fila = (k, L1) => L1.forEach(([a, b, t]) => vid('frente', a, b, k, 0.3, t));
  const lamas = (a, b, k) => pano('frente', a, b, y(k) + 0.2, y(k + 1) - 0.2, 0.26, 'liso', LAM);
  fila(2, [[2, 6, 1], [9.5, 15.5, 1], [19, 21.4], [25, 31, 1]]); fila(3, [[2, 6, 1], [9.5, 15.5, 1], [19, 21.4], [25, 31, 1]]);
  fila(4, [[2, 6], [11, 17.5, 1], [22.5, 31, 1]]);
  fila(5, [[1.2, 5.4], [8.4, 15, 1], [22.5, 25], [27.2, 31.4, 1]]); fila(6, [[1.2, 5.4], [14.5, 17], [22.5, 25], [27.2, 31.4, 1]]);
  for (const k of [7, 8, 9, 10]) { fila(k, [[1.8, 6.4], [9.6, 12], [14.4, 16.8], [22, 24], [26.2, 31.2]]); pano('frente', 18.6, 19.2, y(k) + 0.6, y(k) + 2.6, 0.26, 'vidrio', OSC); }
  fila(11, [[1.8, 6.4], [9.6, 12], [14, 16.4], [20.8, 23], [25.8, 30.8]]);
  fila(12, [[2.6, 5.2], [9.6, 11.6], [15.2, 17.2], [23.6, 30.4]]);
  for (const k of [2, 3, 4]) lamas(7, 8.6, k);
  for (const k of [5, 6]) { lamas(17.4, 18.8, k); lamas(20, 21.8, k); }
  for (const k of [7, 8, 9, 10]) lamas(6.8, 8, k);
  // piso 2 en ladrillo claro y primer piso con vitrinas
  pano('frente', 0, W, 0, G + H - 0.2, 0.25, 'ladrillo', TAN);
  for (const [a, b] of [[1.5, 7], [9.5, 15], [17.5, 23], [25.5, 31]]) {
    ventana('frente', a, b, G + 0.6, G + 2.6, 0.25, { vidrio: OSC, marco: ALU, nx: 3 });
    ventana('frente', a, b, 0.2, 3.1, 0.25, { vidrio: OSC, marco: ALU, nx: 3 });
  }
  caja(0, W, 3.5, 3.9, -0.7, 0.3, 'liso', CR);
  // fondo: retícula clara con ventanas parejas
  for (let k = 1; k <= 13; k++) caja(0, W, y(k) - 0.2, y(k) + 0.2, F - 0.3, F, 'liso', CR);
  for (let i = 0; i <= 6; i++) { const x = 0.18 + (W - 0.36) * i / 6; caja(x - 0.18, x + 0.18, 0, T, F - 0.3, F, 'liso', CR); }
  for (let i = 0; i < 6; i++) {
    const a = 0.36 + (W - 0.36) * i / 6;
    pano('fondo', a + 0.9, a + 3.4, 0.3, T - 0.3, F - 0.26, 'vidrio', i % 2 ? VID : OSC);
    pano('fondo', a + 3.9, a + 4.8, 0.3, T - 0.3, F - 0.26, 'liso', LAM);
  }
  for (let k = 0; k < 13; k++) pano('fondo', 0.4, W - 0.4, y(k) + 0.2, y(k) + 0.8, F - 0.2, 'liso', NEG);
  // costados: muro de ladrillo claro hacia la calle, losas claras y una columna de ventanas por barra
  for (const c of ['izq', 'der']) {
    const p = c === 'izq' ? 0 : W, o = c === 'izq' ? -1 : 1;
    for (const [a, b, m] of [[0.3, 6.6, TAN], [11.3, F - 0.3, NEG]]) {
      const mat = m === TAN ? 'ladrillo' : 'liso';
      pano(c, a, b, 0, T, p + o * 0.03, mat, m);
      const w0 = a + (b - a) * 0.3, w1 = a + (b - a) * 0.72;
      pano(c, w0, w1, 0.4, T - 0.3, p + o * 0.08, 'vidrio', VID);
      pano(c, (w0 + w1) / 2 - 0.06, (w0 + w1) / 2 + 0.06, 0.4, T - 0.3, p + o * 0.12, 'metal', ALU);
      for (let k = 0; k <= 13; k++) {
        pano(c, w0, w1, y(k), k < 13 ? y(k) + 0.8 : T + 0.2, p + o * 0.14, mat, m);
        if (k) pano(c, a, b, y(k) - 0.35, y(k), p + o * 0.18, 'liso', CR);
      }
    }
  }
  // dos pisos retirados con terraza, y remate de ladrillo claro
  const T1 = T + H, T2 = T1 + H;
  caja(1.8, W - 1.8, T, T1, 1.8, F - 1.8, 'liso', NEG);
  caja(3.6, W - 3.6, T1, T2, 3.4, F - 3.4, 'liso', NEG);
  baranda('frente', 0.2, W - 0.2, T + 0.2, 0.3, { alto: 1, color: 0x6d7274, vidrio: 0x7f949c });
  baranda('frente', 1.9, W - 1.9, T1, 1.9, { alto: 1, color: 0x6d7274, vidrio: 0x7f949c });
  for (const c of ['frente', 'fondo']) {
    const p = c === 'frente' ? 1.8 : F - 1.8, q = c === 'frente' ? 3.4 : F - 3.4;
    for (const [a, b] of [[3, 6], [8, 13], [16.5, 19], [22, 29]]) vid(c, a, b, 13, p, true);
    for (const [a, b] of [[5, 10], [12, 14], [18, 27]]) vid(c, a, b, 14, q, true);
  }
  for (const [x0, x1, a, b, z] of [[1.8, W - 1.8, T, T1, 1.5], [3.6, W - 3.6, T1, T2, 3.1]]) {
    caja(x0, x1, b - 0.35, b, z, z + 0.3, 'liso', CR);
    for (const x of [x0, W / 2, x1 - 0.35]) caja(x, x + 0.35, a, b, z, z + 0.3, 'liso', CR);
  }
  caja(5, 24, T2, T2 + 2, 5, F - 5, 'ladrillo', TAN);
  caja(11, 19, T2 + 2, 50.6, 6, F - 7, 'ladrillo', TAN);
}
