// Torre de ladrillo de la Calle 100 con Carrera 65: planta en cruz muy recortada, balcones grises y remate escalonado.
export const medidas = { ancho: 28.9, fondo: 30.3, alto: 69.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const N = 24, P = 2.7, B = 0.4, H = B + N * P;
  const LAD = 0xa35d42, LAD2 = 0x8b4a33, GRI = 0x9b9d94, GRI2 = 0x6d6f69, MAR = 0xc9c8c0, OSC = 0x3a3d3e, TEJ = 0x7c7068;
  const VID = [0x5b6b72, 0x46555d, 0xa7adaa, 0x6f7f85, 0xc3c4bd, 0x3b4850, 0x8a9698];
  // Plano propio de la torre: u hacia la derecha visto desde la Calle 100, w hacia el fondo.
  const pt = (u, y, w) => [22 + 0.4226 * u - 0.9063 * w, y, 0.9063 * u + 0.4226 * w];
  const q = (a, b, c, d, m, col) => cuad(pt(...a), pt(...b), pt(...c), pt(...d), m, col);
  // caras del plano: s(ur) y n(orte) recorren u; o(este) y e(ste) recorren w
  const cara = (c, a, b, y0, y1, p, m, col) => c === 's' || c === 'n'
    ? q([a, y0, p], [b, y0, p], [b, y1, p], [a, y1, p], m, col)
    : q([p, y0, a], [p, y0, b], [p, y1, b], [p, y1, a], m, col);
  const fuera = { s: -1, o: -1, n: 1, e: 1 };
  const tapa = (u0, u1, w0, w1, y, m, col) => q([u0, y, w0], [u1, y, w0], [u1, y, w1], [u0, y, w1], m, col);
  const bloque = (u0, u1, w0, w1, y0, y1, m, col, abajo) => {
    cara('s', u0, u1, y0, y1, w0, m, col); cara('n', u0, u1, y0, y1, w1, m, col);
    cara('o', w0, w1, y0, y1, u0, m, col); cara('e', w0, w1, y0, y1, u1, m, col);
    tapa(u0, u1, w0, w1, y1, m === 'ladrillo' ? 'concreto' : m, m === 'ladrillo' ? TEJ : col);
    if (abajo) tapa(u0, u1, w0, w1, y0, m, GRI2);
  };

  // ---------- volúmenes: [u0, u1, w0, w1, pisos que le faltan arriba] ----------
  [
    [1, 18.3, 5.3, 19.2, 0.3],      // núcleo
    [0, 5.8, 0, 6.5, -0.45],        // esquina suroeste, la más alta
    [5.4, 7.4, 1.6, 6, 0.2],        // entrante de las ventanas pequeñas
    [7.3, 11, 0.2, 6.2, 0],         // balcones del sur
    [13.2, 17.4, 2.6, 6.3, 1],      // segundos balcones del sur
    [17.2, 21.8, 3.5, 13, 2],       // ala oriental
    [-3.2, 1.2, 11, 14.9, 3],       // balcones del occidente
    [-2.3, 1.3, 14.8, 20, 2],       // ventanas del occidente
    [-0.3, 5, 18.9, 23.6, 3],       // noroccidente
    [2, 4.9, 23.4, 25.5, 4],
    [4.8, 6.8, 19, 21.1, 1.5],
    [8.4, 11.9, 19, 24.5, 2],       // balcones del norte
    [11.7, 13.9, 19, 22.9, 1.4],
    [13.7, 19.3, 17.9, 24.6, 3]     // nororiente
  ].forEach(v => bloque(v[0], v[1], v[2], v[3], 0, H - v[4] * P + 0.8, 'ladrillo', LAD));

  // ---------- ventanas en columna: cara, plano, centro, ancho, pisos menos, alto ----------
  const col = (c, p, a, l, menos, alto, k) => {
    const s = fuera[c], top = N - menos;
    for (let f = 1; f < top; f++) {
      const y = B + f * P + (alto > 1.2 ? 0.85 : 1.15);
      cara(c, a - l / 2, a + l / 2, y, y + alto, p + s * 0.05, 'vidrio', VID[(f * 3 + k * 5 + (f * k) % 4) % 7]);
      if (l > 1) cara(c, a - 0.04, a + 0.04, y, y + alto, p + s * 0.09, 'metal', MAR);
      cara(c, a - l / 2 - 0.05, a + l / 2 + 0.05, y - 0.12, y, p + s * 0.08, 'liso', LAD2);
    }
  };
  col('o', 0, 1.9, 1.6, 0, 1.35, 1); col('o', 0, 4.6, 1.6, 0, 1.35, 2);
  col('o', 1, 8.6, 1.3, 1, 1.35, 3);
  col('o', -2.3, 16.2, 1.5, 2, 1.35, 4); col('o', -2.3, 18.5, 1.5, 2, 1.35, 5);
  col('o', -0.3, 22, 0.8, 3, 1.1, 6);
  col('s', 1.6, 6.6, 0.8, 1, 1.1, 1);
  col('s', 3.5, 18.3, 1.2, 2, 1.35, 3);
  col('e', 21.8, 6.6, 1.5, 2, 1.35, 5); 
  col('e', 18.3, 15.6, 1.3, 1, 1.35, 6);
  col('e', 19.3, 19.8, 1.5, 3, 1.35, 1); col('e', 19.3, 22.6, 1.5, 3, 1.35, 2);
  col('n', 25.5, 3.4, 0.9, 4, 1.1, 3);
  col('n', 21.1, 5.9, 0.8, 2, 1.1, 4);
  col('n', 22.9, 12.8, 0.8, 2, 1.1, 5);
  col('n', 24.6, 15.2, 1.5, 3, 1.35, 6); col('n', 24.6, 17.8, 1.5, 3, 1.35, 0);

  // ---------- balcones: antepecho gris, pasamanos y puerta de vidrio ----------
  const balcon = (c, p, a0, a1, vuelo, menos, k) => {
    const s = fuera[c], top = N - menos, z = p + s * vuelo, largo = c === 's' || c === 'n';
    const lo = Math.min(p, z), hi = Math.max(p, z);
    for (let f = 0; f < top; f++) {
      const y = B + f * P, cerrado = (f * 7 + k * 3) % 6 === 0;
      cara(c, a0 + 0.15, a1 - 0.15, y + 0.1, y + 2.35, p + s * 0.05, 'vidrio', VID[(f * 5 + k * 2) % 7]);
      for (let i = 1; i < 3; i++) {
        const a = a0 + (a1 - a0) * i / 3;
        cara(c, a - 0.04, a + 0.04, y + 0.1, y + 2.35, p + s * 0.09, 'metal', MAR);
      }
      if (vuelo < 0.3) { cara(c, a0, a1, y - 0.15, y + 0.75, p + s * 0.16, 'concreto', GRI); continue; }
      if (largo) bloque(a0, a1, lo, hi, y - 0.15, y + 0.62, 'concreto', GRI, true);
      else bloque(lo, hi, a0, a1, y - 0.15, y + 0.62, 'concreto', GRI, true);
      if (cerrado) cara(c, a0, a1, y + 0.62, y + 2.5, z - s * 0.1, 'vidrio', 0x93a09f);
      else cara(c, a0, a1, y + 0.95, y + 1.03, z, 'metal', OSC);
    }
    // cubierta del último balcón
    const y = B + top * P;
    if (vuelo > 0.3) {
      if (largo) bloque(a0, a1, lo, hi, y - 0.15, y + 0.15, 'concreto', GRI, true);
      else bloque(lo, hi, a0, a1, y - 0.15, y + 0.15, 'concreto', GRI, true);
    }
  };
  balcon('s', 0.2, 7.5, 10.9, 1.4, 0, 1);
  balcon('s', 2.6, 13.3, 17.3, 1.5, 1, 2);
  balcon('s', 3.5, 19.4, 21, 0.2, 2, 3);       // balcones pequeños del ala oriental
  balcon('o', -3.2, 11.2, 14.6, 1.4, 3, 4);
  balcon('e', 21.8, 8.9, 12.6, 1.3, 2, 5);
  balcon('n', 24.5, 8.5, 11.8, 1.4, 2, 6);

  // ---------- remate escalonado, cuarto de máquinas y chimeneas ----------
  bloque(6, 13, 7, 14, H - 0.5, H + 2.6, 'ladrillo', LAD);
  bloque(7.6, 11.2, 8.4, 12.4, H + 2.4, H + 4.4, 'ladrillo', LAD);
  bloque(2.5, 6.2, 9, 15.5, H - 0.5, H + 1.7, 'ladrillo', LAD);
  bloque(13.4, 17, 8, 13, H - 0.5, H + 1.4, 'ladrillo', LAD);
  bloque(11.2, 12.4, 3.4, 4.6, H - 6, H + 3, 'ladrillo', LAD2);
  bloque(-1.6, -0.2, 18.4, 19.8, H - 6, H + 1.2, 'ladrillo', LAD);
  bloque(18.6, 21, 7, 11, H - 5, H - 3.1, 'ladrillo', LAD);
  // cornisa clara de la esquina alta
  bloque(-0.08, 5.88, -0.08, 6.4, H + 0.45 * P + 0.8, H + 0.45 * P + 0.95, 'concreto', 0xb9ada0);

  // ---------- primer piso ----------
  cara('o', 6.8, 10.8, 0.1, 2.6, 0.94, 'vidrio', 0x46555d);
  for (let i = 0; i <= 4; i++) cara('o', 6.8 + i - 0.04, 6.8 + i + 0.04, 0.1, 2.6, 0.88, 'metal', OSC);
  bloque(-1.4, 1, 6.7, 10.9, 2.7, 2.95, 'concreto', GRI, true);
  bloque(-1.3, -1, 6.8, 7.1, 0, 2.7, 'concreto', GRI);
  bloque(-1.3, -1, 10.5, 10.8, 0, 2.7, 'concreto', GRI);
  // salón comunal bajo al oriente (el lote sigue, la torre no)
  bloque(21.7, 26.8, 5.2, 12.8, 0, 3.4, 'ladrillo', LAD);
  cara('s', 22.6, 26, 0.6, 2.6, 5.15, 'vidrio', VID[0]);
  cara('e', 6.2, 11.8, 0.6, 2.6, 26.85, 'vidrio', VID[3]);
}
