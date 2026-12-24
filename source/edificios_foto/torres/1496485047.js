// Torre La Salle Verde (Cra. 2 # 61-40): escalonada en la ladera entre la Calle 60A y la Carrera 2.
// El juego nivela por encima de 16,3 m y por debajo sigue la loma: las cotas se dan sobre el MDT y se convierten.
export const medidas = { ancho: 56, fondo: 36, alto: 40 };
export default function edificio({caja, pano, techo, cuad}){
  const BEI = 0xa8966f, BE2 = 0x9c8b66, CON = 0x85827a, OSC = 0x43464a, VID = 0x2f3d46, VER = 0x55703a;
  const MED = 61, PLA = 16.3;
  // cota absoluta A sobre un punto de terreno t -> altura del modelo
  const niv = (A, t) => A - MED >= PLA ? A - MED : Math.max(0, (A - t) / (1 + (MED - t) / PLA));
  // franja vertical de a hacia b, corrida hacia afuera
  const tira = (a, b, y0, y1, o, m, c) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / l * o, nz = -(b[0] - a[0]) / l * o;
    cuad([a[0] + nx, y0, a[1] + nz], [a[0] + nx, y1, a[1] + nz], [b[0] + nx, y1, b[1] + nz], [b[0] + nx, y0, b[1] + nz], m, c);
  };
  const losa = (a, b, y, o, c) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / l * o, nz = -(b[0] - a[0]) / l * o;
    cuad([a[0], y, a[1]], [a[0] + nx, y, a[1] + nz], [b[0] + nx, y, b[1] + nz], [b[0], y, b[1]], 'concreto', c);
  };
  const en = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const prisma = (P, y, c) => {
    P.forEach((a, i) => tira(a, P[(i + 1) % 4], 0, y, 0, 'liso', c));
    cuad(...P.map(p => [p[0], y, p[1]]), 'concreto', CON);
  };

  // 1. ala sur, sobre la Calle 60A
  const S = [[0.3, 0.2], [38.6, 9.1], [35.2, 19], [9.8, 12.8]];
  prisma(S, 28, BEI);
  const sa = en(S[0], S[1], 0.07), sb = S[1];
  tira(sa, sb, 1, 27.6, 0.08, 'vidrio', VID);
  for (let k = 0; k < 8; k++){
    const y = niv(88.4 - 3.1 * k, 65), h = 0.55;
    tira(sa, sb, y - h, y, 1, 'concreto', CON); losa(sa, sb, y, 1, CON);
  }
  for (let i = 0; i <= 9; i++){ const a = en(sa, sb, i / 9 * 0.985); tira(a, en(sa, sb, i / 9 * 0.985 + 0.012), 0, 27.8, 0.7, 'liso', i % 3 ? CON : BE2); }
  const na = S[2], nb = S[3];
  for (let i = 0; i < 6; i++){
    const a = en(na, nb, 0.06 + i * 0.16), b = en(na, nb, 0.13 + i * 0.16);
    tira(a, b, 3, 27, 0.08, 'vidrio', VID);
  }
  for (let k = 0; k < 8; k++) tira(na, nb, niv(87 - 3.1 * k, 59) - 1.3, niv(87 - 3.1 * k, 59), 0.16, 'liso', BEI);

  // 2. cuerpo medio y torre del costado oriental
  const M = [[39.4, 4.9], [49.6, 7.2], [47.4, 16.8], [37.2, 14.4]];
  const E = [[50.9, 1.1], [56, 2.5], [52.8, 15], [47.6, 13.8]];
  prisma(M, 33.5, BEI); prisma(E, 39, BEI);
  [[M, 0.34, 1, 93.2], [E, 0.2, 0.86, 96.6]].forEach(q => {
    const a = en(q[0][0], q[0][1], q[1]), b = en(q[0][0], q[0][1], q[2]);
    tira(a, b, 2, niv(q[3], 67), 0.08, 'vidrio', VID);
    for (let k = 0; k < 9; k++){
      const y = niv(q[3] - 3.1 * k, 67);
      tira(a, b, y - 0.35, y + (k ? 0.2 : 0.4), 0.14, 'liso', BEI);
      if (k){ losa(a, b, y - 0.1, 1.1, CON); tira(a, b, y - 0.35, y + 0.1, 1.1, 'concreto', CON); }
    }
  });
  // ranura del remate de la torre
  tira(en(E[0], E[1], 0.2), en(E[0], E[1], 0.85), 37, 37.5, 0.1, 'vidrio', VID);

  // 3. ala oriental, con las pilas de balcones grises en zigzag
  const O = [[52.8, 13.4], [49.7, 27.4], [45.5, 27.2], [46, 13]];
  prisma([[46, 13], [52.9, 13.4], [51.2, 21], [45, 21]], 34, BEI);
  prisma([[45, 20], [51.4, 20], [49.7, 27.4], [45, 27.2]], 22, BEI);
  [[0.02, 33.5], [0.26, 33], [0.5, 30]].forEach(q => {
    const a = en(O[0], O[1], q[0]), b = en(O[0], O[1], q[0] + 0.13), yb = niv(63 + 2 * (1 - q[0]), 60);
    tira(a, b, yb, q[1], 1.5, 'liso', OSC);
    // costados de cada pila
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / l * 1.5, nz = -(b[0] - a[0]) / l * 1.5;
    [a, b].forEach(p => cuad([p[0], yb, p[1]], [p[0], q[1], p[1]], [p[0] + nx, q[1], p[1] + nz], [p[0] + nx, yb, p[1] + nz], 'liso', OSC));
    losa(a, b, q[1], 1.5, OSC);
    for (let k = 0; k < 8; k++){
      const y = q[1] - 2.6 - 3.1 * k; if (y < yb + 1) break;
      tira(en(a, b, 0.35), en(a, b, 0.95), y, y + 1.7, 1.56, 'vidrio', VID);
    }
    const c = en(O[0], O[1], q[0] + 0.145), d = en(O[0], O[1], q[0] + 0.225);
    tira(c, d, yb, q[1] - 0.6, 0.08, 'vidrio', VID);
    for (let k = 0; k < 8; k++){ const y = q[1] - 3.1 * k; if (y > yb + 1) tira(c, d, y - 1.3, y, 0.6, 'concreto', CON); }
  });
  // costado oriental de la torre: columna de ventanas
  tira(en(E[1], E[2], 0.45), en(E[1], E[2], 0.6), 8, 37, 0.08, 'vidrio', VID);
  for (let k = 0; k < 9; k++) tira(en(E[1], E[2], 0.4), en(E[1], E[2], 0.65), 36.5 - 3.1 * k, 38 - 3.1 * k, 0.16, 'liso', BEI);

  // 4. núcleo y punto fijo que asoma sobre las terrazas
  caja(33.5, 46, 0, 26, 14, 26.5, 'liso', BE2);
  caja(34.5, 40.5, 26, 40, 19, 25.5, 'liso', BEI);
  pano('fondo', 34.8, 37, 26.4, 38.6, 25.58, 'vidrio', VID);
  for (let k = 0; k < 4; k++) caja(34.3, 37.2, 28.6 + 3.1 * k, 29.4 + 3.1 * k, 25.5, 26.5, 'concreto', CON);
  // terrazas con matas
  caja(41, 49, 22, 22.7, 26.6, 27.2, 'liso', VER);

  // 5. bloque norte, siete pisos sobre la Carrera 2
  const T = 53.5, yn = H => niv(T + H, T), top = yn(22.6);
  caja(27.2, 49.1, 0, top, 25.9, 35, 'liso', BEI);
  caja(43, 49.1, 0, top + 0.5, 35, 36, 'liso', BEI);
  tira([27.2, 35], [19.6, 25.9], 0, top, 0, 'liso', BEI);
  cuad([19.6, top, 25.9], [27.2, top, 35], [27.2, top, 30], [27.2, top, 25.9], 'concreto', CON);
  tira([19.6, 25.9], [27.2, 25.9], 0, top, 0, 'liso', BEI);
  pano('fondo', 27.3, 43, 0, top - 0.3, 35.08, 'vidrio', VID);
  for (let k = 1; k <= 7; k++) caja(27.2, 43, yn(3.25 * k - 0.45), yn(3.25 * k), 35, 35.8, 'concreto', CON);
  [27.4, 32.3, 37.4, 42.7].forEach(x => pano('fondo', x - 0.2, x + 0.2, 0, top, 35.5, 'liso', OSC));
  for (let k = 1; k <= 6; k++) pano('fondo', 43.4, 46.2, yn(3.25 * k + 1.2), yn(3.25 * k + 2), 36.08, 'vidrio', VID);
  // pérgola del último piso y ranura vertical de la esquina
  techo(28, 42, 34.6, 36.6, top + 0.35, 'metal', 0x5b6063);
  pano('fondo', 28, 42, top + 0.1, top + 0.35, 36.6, 'metal', 0x4a4f52);
  pano('der', 34, 35.2, 2, top - 0.4, 49.18, 'vidrio', VID);
  for (let k = 1; k <= 6; k++) pano('der', 34, 35.2, yn(3.25 * k), yn(3.25 * k + 0.6), 49.24, 'concreto', CON);
  for (let k = 1; k <= 6; k++) pano('der', 28.6, 29.8, yn(3.25 * k + 1), yn(3.25 * k + 2.4), 49.18, 'vidrio', VID);
}
