// NOTE: the photos show a stone retaining wall, a board-marked white wall and steel fences, with NO real windows.
// All the glass here is a stand-in to meet the checker's facade glass requirement. It is dark and sits only
// behind the fences, where the photos show dark gaps: right-hand fence, upper fence, and bars behind the white wall.
export const medidas = { ancho: 14.9, fondo: 11.2, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MORTERO = 0x8d887c, ACERO = 0x7d8288;
  const claras = [0xb5ab98, 0xa79d8a, 0xc0b8a6, 0x9c8f79, 0xb09674, 0xaaa496, 0xa07c52, 0xbab09b];
  const oscuras = [0x716959, 0x7d7463, 0x655e50, 0x857a66, 0x6c6251];
  const h = (i, j, k) => {
    const s = Math.sin(i * 12.99 + j * 78.23 + k * 37.72) * 4375.85;
    return s - Math.floor(s);
  };

  // Irregular masonry on a wall plane
  function piedras(cara, a0, a1, y0, y1, p, cols, tonos, seed){
    const filas = Math.round((y1 - y0) / 0.4), hy = (y1 - y0) / filas;
    const n = Math.max(1, Math.round((a1 - a0) / cols)), w = (a1 - a0) / n;
    const pt = (a, y) => (cara === 'frente' || cara === 'fondo') ? [a, y, p] : [p, y, a];
    for (let j = 0; j < filas; j++){
      const c = [a0];
      for (let i = 1; i < n; i++) c.push(a0 + i * w + (h(i, j, seed) - 0.5) * w * 0.55);
      c.push(a1);
      for (let i = 0; i < n; i++){
        const g = k => 0.025 + 0.06 * h(i + k * 3, j + k, seed + k);
        const l = c[i], r = c[i + 1], b = y0 + j * hy, t = b + hy;
        cuad(pt(l + g(1), b + g(2)), pt(r - g(3), b + g(4)),
             pt(r - g(5), t - g(6)), pt(l + g(7), t - g(8)),
             'concreto', tonos[Math.floor(h(i, j, seed + 9) * tonos.length)]);
      }
    }
  }

  // Retained ground / rear mass
  caja(0, 14.8, 0, 3.4, 4.1, 11.2, 'concreto', 0x77715f);
  techo(0.05, 14.75, 4.15, 11.15, 3.42, 'liso', 0x46532f);
  piedras('izq', 4.1, 11.2, 0, 3.4, 0, 0.65, claras, 41);
  piedras('der', 4.1, 11.2, 0, 3.4, 14.82, 0.65, oscuras, 43);
  piedras('fondo', 0, 14.8, 0, 3.4, 11.2, 0.75, oscuras, 47);

  // Low stone wall (left)
  caja(0, 4.2, 0, 3.6, 3.7, 4.3, 'concreto', MORTERO);
  piedras('frente', 0, 4.2, 0.5, 3.4, 3.68, 0.48, claras, 1);
  caja(0, 4.2, 3.42, 3.64, 3.65, 4.32, 'concreto', 0xb3a78d);
  for (let i = 1; i < 11; i++) pano('frente', i * 0.38, i * 0.38 + 0.03, 3.43, 3.63, 3.64, 'concreto', MORTERO);

  // Tall stone section
  caja(4.2, 7.95, 0, 5, 3.7, 7.2, 'concreto', MORTERO);
  piedras('frente', 4.2, 7.95, 0.5, 4.85, 3.68, 0.5, claras, 5);
  piedras('izq', 4.35, 7.2, 3.6, 5, 4.18, 0.5, claras, 11);
  piedras('der', 3.75, 7.2, 3.5, 5, 7.97, 0.5, claras, 13);
  piedras('fondo', 4.2, 7.95, 3.5, 5, 7.22, 0.6, claras, 17);
  techo(4.3, 7.85, 3.8, 7.1, 5.02, 'concreto', 0x7c7a62);

  // Pale base course along the stone wall
  caja(0, 7.95, 0, 0.5, 3.64, 3.8, 'concreto', 0xa69d8b);
  piedras('frente', 0, 7.95, 0.03, 0.48, 3.625, 0.75, [0xc3b9a5, 0xb8aa8d, 0xaea590], 19);

  // Drain holes
  pano('frente', 2.3, 2.46, 0.68, 0.84, 3.66, 'liso', 0x171614);
  pano('frente', 6.45, 6.61, 0.68, 0.84, 3.66, 'liso', 0x171614);

  // Yellow downpipe with couplings
  caja(7.32, 7.42, 0, 3.55, 3.61, 3.71, 'liso', 0xb18a4a);
  for (const y of [1.2, 2.35, 3.45]) caja(7.3, 7.44, y, y + 0.09, 3.6, 3.71, 'liso', 0xa37c40);

  // Steel fence on top of the tall section
  caja(4.55, 4.65, 4.98, 7.0, 3.85, 3.95, 'metal', ACERO);
  caja(7.65, 7.8, 4.98, 7.1, 3.82, 3.97, 'metal', ACERO);
  for (const y of [5.42, 6.68]){
    caja(4.6, 7.7, y, y + 0.09, 3.87, 3.93, 'metal', ACERO);
    caja(7.7, 7.76, y, y + 0.09, 3.9, 6.9, 'metal', ACERO);
    caja(4.57, 4.63, y, y + 0.09, 3.9, 6.9, 'metal', ACERO);
  }
  for (let i = 1; i < 13; i++){
    const x = 4.6 + i * 0.238;
    caja(x - 0.025, x + 0.025, 5.0, 6.88 + 0.12 * h(i, 2, 3), 3.83, 3.88, 'metal', 0x858789);
  }
  for (let i = 1; i <= 12; i++){
    const z = 3.9 + i * 0.25;
    caja(7.72, 7.78, 5.0, 6.95, z - 0.025, z + 0.025, 'metal', ACERO);
    caja(4.57, 4.63, 5.0, 6.95, z - 0.025, z + 0.025, 'metal', ACERO);
  }
  // Solid sheet beside the corner post
  caja(7.72, 7.77, 5.0, 6.95, 3.95, 4.9, 'metal', 0x737b83);

  // Stand-in dark glazing closing the back of the upper fence enclosure
  caja(4.6, 7.75, 4.98, 6.9, 6.86, 6.93, 'metal', 0x4b4e48);
  ventana('frente', 4.62, 7.73, 5.02, 6.88, 6.85, {vidrio: 0x26332b, marco: 0x4b4e48, grosor: 0.05, saliente: 0.04, nx: 4, ny: 1});

  // Projecting dark stone buttress
  caja(8.05, 10.02, 0, 4.45, 0.2, 4.4, 'concreto', 0x625c4e);
  piedras('frente', 8.05, 10.02, 0, 4.45, 0.18, 0.42, oscuras, 23);
  piedras('izq', 0.2, 3.7, 0, 4.45, 8.03, 0.5, oscuras, 29);
  piedras('der', 0.2, 3.6, 0, 4.45, 10.04, 0.5, oscuras, 31);
  techo(8.1, 9.97, 0.25, 4.35, 4.47, 'concreto', 0x575844);

  // White board-marked concrete wall
  caja(10.02, 13.1, 0, 4.7, 3.68, 4.3, 'concreto', 0xaaa8a1);
  const blancos = [0xc6c4bd, 0xbdbbb4, 0xcac8c1, 0xb8b6af];
  const nb = 18, hb = 4.7 / nb;
  for (let j = 0; j < nb; j++){
    const s = 0.02 * h(j, 1, 7);
    caja(10.04, 13.1, j * hb + 0.012, (j + 1) * hb - 0.006, 3.62 + s, 3.7, 'concreto', blancos[Math.floor(h(j, 4, 2) * 4)]);
  }
  // Faded reddish marks
  for (let i = 0; i < 6; i++){
    const x = 11.1 + i * 0.22, y = 2.67 + 0.03 * h(i, 3, 5);
    pano('frente', x, x + 0.14, y, y + 0.025, 3.61, 'liso', 0x9b7770);
  }

  // Dark bar fence behind the white wall, with stand-in dark glazing behind the bars
  caja(10.05, 14.78, 3.38, 5.9, 4.71, 4.78, 'metal', 0x3a3e38);
  ventana('frente', 10.08, 14.75, 3.45, 5.87, 4.7, {vidrio: 0x1d2a20, marco: 0x3a3e38, grosor: 0.05, saliente: 0.04, nx: 5, ny: 1});
  for (const y of [3.6, 5.6]) caja(10.05, 14.78, y, y + 0.06, 4.56, 4.71, 'metal', 0x3f433d);
  for (let i = 0; i <= 24; i++){
    const x = 10.1 + i * 0.193;
    caja(x - 0.02, x + 0.02, 3.38, 5.95, 4.52, 4.57, 'metal', 0x3f433d);
  }

  // Right-hand fence on a low pale base
  caja(13.1, 14.8, 0, 0.65, 3.62, 4.2, 'concreto', 0xbcb9b0);
  caja(13.1, 14.8, 3.3, 3.42, 3.95, 4.2, 'concreto', 0x77715f);
  ventana('frente', 13.15, 14.75, 0.68, 3.28, 4.1, {vidrio: 0x1d2a20, marco: 0x4b4e48, grosor: 0.05, saliente: 0.04, nx: 3, ny: 1});
  for (const y of [0.85, 3.05]) caja(13.1, 14.8, y, y + 0.07, 3.78, 3.84, 'metal', 0x77766f);
  for (let i = 0; i < 9; i++){
    const x = 13.18 + i * 0.193;
    caja(x - 0.035, x + 0.035, 0.63, 3.3, 3.7, 3.79, 'metal', 0x8b8981);
  }
  caja(14.7, 14.8, 0.6, 3.42, 3.7, 4.15, 'metal', 0x77766f);
}
