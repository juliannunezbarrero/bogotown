export const medidas = { ancho: 42.4, fondo: 65.2, alto: 111.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // norte: ladrillo anaranjado; sur: el mismo ladrillo, más rosado
  const LN = 0x8f5a46, LS = 0x825b4e, REN = 0x4f332b, OSC = 0x262a30, VID = 0x7f909c, MAR = 0xd6d3cb, CON = 0xbab4a8;
  const H = 2.7, Y0 = 5, N = 37, T = Y0 + N * H;
  const s = cara => (cara === 'frente' || cara === 'izq' ? -1 : 1);
  const bulto = (cara, a0, a1, y0, y1, p, q, c) => {
    const lo = Math.min(p, q), hi = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, lo, hi, 'ladrillo', c);
    else caja(lo, hi, y0, y1, a0, a1, 'ladrillo', c);
  };
  const pisos = fn => { for (let i = 0; i < N; i++) fn(Y0 + i * H, i); };
  // columna de ventanas sencillas
  const vent = (cara, a, w, p) => pisos(y => {
    pano(cara, a - w / 2, a + w / 2, y + 0.95, y + 2.2, p + s(cara) * 0.04, 'vidrio', VID);
  });
  // ventana corrida con dos parales claros
  const tira = (cara, a0, a1, p) => {
    pisos(y => {
      pano(cara, a0, a1, y + 0.95, y + 2.2, p + s(cara) * 0.04, 'vidrio', OSC);
      pano(cara, a0 + (a1 - a0) * 0.18, a0 + (a1 - a0) * 0.24, y + 0.95, y + 2.2, p + s(cara) * 0.08, 'liso', MAR);
      pano(cara, a0 + (a1 - a0) * 0.78, a0 + (a1 - a0) * 0.84, y + 0.95, y + 2.2, p + s(cara) * 0.08, 'liso', MAR);
    });
  };
  // balcón con antepecho macizo de ladrillo y sombra detrás
  const balcon = (cara, a0, a1, p, d, c) => pisos(y => {
    pano(cara, a0, a1, y + 0.9, y + 2.5, p + s(cara) * 0.04, 'vidrio', OSC);
    bulto(cara, a0, a1, y - 0.1, y + 1.0, p, p + s(cara) * d, c);
  });
  // rendija vertical oscura entre pilares
  const rendija = (cara, a0, a1, p, t) => {
    pano(cara, a0, a1, Y0, t, p + s(cara) * 0.04, 'ladrillo', REN);
    pisos(y => pano(cara, a0 + 0.25, a1 - 0.25, y + 0.7, y + 2.2, p + s(cara) * 0.08, 'vidrio', OSC));
  };

  // ---------- volumen norte (angosto, a la izquierda) ----------
  const TN = T - 1.5;
  caja(2, 21, 0, TN, 12, 55.5, 'ladrillo', LN);
  // frente: pilar ciego, rendija, pilar con ventanas, rendija
  bulto('frente', 1, 8.2, 0, TN + 4.2, 12, 10, LN);
  rendija('frente', 8.2, 10, 12, TN);
  bulto('frente', 10, 15.6, 0, TN + 5.4, 12, 10.6, LN);
  balcon('frente', 10.6, 13, 10.6, 0.5, LN);
  rendija('frente', 15.6, 17.2, 12, TN);
  bulto('frente', 17.2, 21, 0, TN + 2.4, 12, 11, LN);
  vent('frente', 19, 1.4, 11);
  // costado norte: miradores salientes que dibujan el borde dentado
  [[12, 19], [23, 31], [35, 43], [47, 54]].forEach((k, j) => {
    bulto('izq', k[0], k[1], 0, TN + (j % 2 ? 2.2 : 4.2), 2, 1, LN);
    balcon('izq', k[0] + 0.6, k[0] + 3.2, 1, 0.95, LN);
    vent('izq', k[1] - 1.7, 1.8, 1);
  });
  [[19, 23], [31, 35], [43, 47]].forEach(k => rendija('izq', k[0] + 0.6, k[1] - 0.6, 2, TN));
  // fondo hacia la Séptima
  bulto('fondo', 1, 7.5, 0, TN + 4.2, 55.5, 57.2, LN);
  rendija('fondo', 7.5, 9.3, 55.5, TN);
  bulto('fondo', 9.3, 15.5, 0, TN + 5.4, 55.5, 57.2, LN);
  rendija('fondo', 15.5, 17.3, 55.5, TN);
  bulto('fondo', 17.3, 21, 0, TN + 2.4, 55.5, 56.6, LN);
  vent('fondo', 4.2, 1.4, 57.2);
  tira('fondo', 10.4, 14.4, 57.2);

  // ---------- volumen sur (ancho, a la derecha) ----------
  caja(21, 39.4, 0, T, 4.6, 63.6, 'ladrillo', LS);
  // frente
  bulto('frente', 21, 32.4, 0, T + 1.6, 4.6, 3.3, LS);
  balcon('frente', 21.5, 23.3, 3.3, 0.5, LS);
  vent('frente', 25.2, 1.4, 3.3);
  vent('frente', 28.6, 1.6, 3.3);
  balcon('frente', 30.2, 32.8, 3.3, 1.9, LS);
  bulto('frente', 33.2, 39.4, 0, T + 4.6, 4.6, 1.6, LS);
  tira('frente', 34, 37.6, 1.6);
  // costado sur: pilares, rendijas y balcones escalonados
  bulto('der', 1.6, 6.4, 0, T + 4.6, 39.4, 40.6, LS);
  vent('der', 4.8, 0.8, 40.6);
  balcon('der', 6.6, 9.4, 39.4, 2.4, LS);
  bulto('der', 9.4, 15, 0, T + 2.2, 39.4, 40.9, LS);
  tira('der', 10, 13.6, 40.9);
  balcon('der', 15, 17.8, 39.4, 2.7, LS);
  bulto('der', 17.8, 24.8, 0, T + 5, 39.4, 40.9, LS);
  tira('der', 18.4, 21.8, 40.9);
  vent('der', 23.6, 0.7, 40.9);
  rendija('der', 24.8, 26.6, 39.4, T);
  bulto('der', 26.6, 38.6, 0, T + 2.8, 39.4, 40.6, LS);
  [28.4, 31.6, 34.4, 37].forEach(a => vent('der', a, 1.1, 40.6));
  rendija('der', 38.6, 40.4, 39.4, T);
  bulto('der', 40.4, 46.6, 0, T + 5, 39.4, 40.9, LS);
  // columna de balcones vidriados
  pisos(y => {
    pano('der', 46.6, 52, y + 0.15, y + 2.35, 39.44, 'vidrio', 0x5d7587);
    pano('der', 46.6, 52, y + 0.95, y + 1.05, 39.48, 'metal', MAR);
  });
  bulto('der', 52, 57.4, 0, T + 4, 39.4, 40.6, LS);
  vent('der', 54.7, 1.2, 40.6);
  rendija('der', 57.4, 59, 39.4, T);
  bulto('der', 59, 65.2, 0, T + 5, 39.4, 40.6, LS);
  // fondo
  bulto('fondo', 21.4, 26.6, 0, T + 3, 63.6, 64.6, LS);
  vent('fondo', 24, 1.5, 64.6);
  rendija('fondo', 26.6, 28.4, 63.6, T);
  bulto('fondo', 28.4, 34, 0, T + 5, 63.6, 65, LS);
  tira('fondo', 29.4, 33, 65);
  rendija('fondo', 34, 35.6, 63.6, T);
  bulto('fondo', 35.6, 39.4, 0, T + 5, 63.6, 65.2, LS);
  // tramos del costado norte que asoman delante y detrás del otro volumen
  vent('izq', 7, 1.4, 21);
  vent('izq', 60.2, 1.4, 21);

  // ---------- cubiertas ----------
  techo(2.1, 20.9, 12.1, 55.4, TN + 0.04, 'concreto', 0x7d7770);
  techo(21.1, 39.3, 4.7, 63.5, T + 0.04, 'concreto', 0x7d7770);
  caja(8, 16, TN, TN + 5, 28, 38, 'ladrillo', LN);
  caja(26, 35, T, 111.5, 22, 32, 'ladrillo', LS);
  caja(27, 34, T, T + 4.5, 44, 52, 'ladrillo', LS);

  // ---------- primer piso ----------
  const op = { vidrio: 0x55666f, marco: 0x3a3a3c, nx: 3, ny: 2 };
  ventana('frente', 10.6, 15, 0.2, 3.4, 10.6, op);
  ventana('frente', 22, 26.4, 0.2, 3.4, 3.3, op);
  ventana('frente', 27.2, 31.6, 0.2, 3.4, 3.3, op);
  ventana('frente', 34, 38.6, 0.2, 3.4, 1.6, op);
  caja(21.4, 32.2, 3.7, 4.2, 1.6, 3.3, 'concreto', CON);
  caja(33.2, 39.4, 3.7, 4.2, 0.4, 1.6, 'concreto', CON);
  [[10, 14.4], [18.4, 24.2], [40.8, 46.2]].forEach(k => ventana('der', k[0], k[1], 0.2, 3.4, 40.9, op));
  [[27.2, 32], [33, 38], [52.4, 57]].forEach(k => ventana('der', k[0], k[1], 0.2, 3.4, 40.6, op));
  [[12.6, 18.4], [23.6, 30.4], [35.6, 42.4], [47.6, 53.4]].forEach(k => ventana('izq', k[0], k[1], 0.2, 3.4, 1, op));
  ventana('fondo', 9.8, 15, 0.2, 3.4, 57.2, op);
  ventana('fondo', 28.9, 33.5, 0.2, 3.4, 65, op);
}
