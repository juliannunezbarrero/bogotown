// Torrequinta, Avenida Calle 72 con Carrera 5: ladrillo, 16 pisos
export const medidas = { ancho: 34.1, fondo: 25, alto: 48 };
export default function edificio({caja, pano, ventana, aviso}){
  const LAD = 0x9e5a3e, LA2 = 0x874a33, VID = 0x55646c, MAR = 0x3a302b, OSC = 0x4a3027;
  // Muro con columnas de ventanas en trama: tira de vidrio por columna, franja de muro por piso y pilastras entre columnas
  const SAL = { frente: -1, izq: -1, fondo: 1, der: 1 };
  const zona = (c, P, a0, a1, y0, h, n, mat, col, cols, s0 = 0.95, s1 = 2.3) => {
    const f = d => P + SAL[c] * d, yt = y0 + n * h;
    cols.forEach(([m, w]) => pano(c, m - w / 2, m + w / 2, y0, yt, f(0.03), 'vidrio', VID));
    for (let i = 0; i <= n; i++) pano(c, a0, a1, i ? y0 + (i - 1) * h + s1 : y0, i < n ? y0 + i * h + s0 : yt, f(0.09), mat, col);
    let u = a0;
    [...cols].sort((p, q) => p[0] - q[0]).concat([[a1, 0]]).forEach(([m, w]) => {
      if (m - w / 2 - u > 0.05) pano(c, u, m - w / 2, y0, yt, f(0.13), mat, col);
      u = m + w / 2;
    });
  };

  const Y0 = 3.8, H = 2.72, N = 15, YT = Y0 + N * H, YC = YT + 1.2;
  // El frente es oblicuo en planta: se escalona en tres cuerpos
  caja(0.9, 15, 0, YC, 4.2, 24.9, 'ladrillo', LAD);
  caja(15, 21, 0, YC + 0.6, 3.4, 24.9, 'ladrillo', LAD);
  caja(21, 33.4, 0, YC, 0.9, 24.9, 'ladrillo', LAD);
  // Frente, de occidente a oriente: ventanas sueltas, mirador, buitron, mirador de la esquina
  zona('frente', 4.2, 0.9, 9.2, Y0, H, N, 'ladrillo', LAD, [[2.6, 0.6], [5, 1.5], [7.8, 1.5]]);
  zona('frente', 4.2, 9.2, 15, Y0, H, N, 'ladrillo', LAD, [[12.4, 4.2]], 0.8);
  zona('frente', 3.4, 15, 21, Y0, H, N, 'ladrillo', LAD, [[17, 0.6], [19.8, 0.6]]);
  [[15, 15.8], [18, 18.8]].forEach(([a, b]) => caja(a, b, Y0, YC + 1.5, 2.7, 3.4, 'ladrillo', LA2));
  zona('frente', 0.9, 21, 33.4, Y0, H, N, 'ladrillo', LAD, [[27.6, 9.6]], 0.8);
  [24.4, 27.6, 30.8].forEach(x => pano('frente', x - 0.07, x + 0.07, Y0, YT, 0.84, 'metal', MAR));
  // Oriente: remate del mirador, muro con buitrones y dos columnas de ventanas
  zona('der', 33.4, 0.9, 6, Y0, H, N, 'ladrillo', LAD, [[1.9, 1.5]], 0.8);
  zona('der', 33.4, 6, 16.4, Y0, H, N, 'ladrillo', LAD, [[7.4, 0.5], [11, 1.6], [15.4, 0.7]], 1.3);
  [8.6, 13.2].forEach(z => caja(33.4, 34, Y0, YC + 0.8, z, z + 0.7, 'ladrillo', LA2));
  zona('der', 33.4, 16.4, 24.9, Y0, H, N, 'ladrillo', LAD, [[18.6, 1.7], [22.4, 1.7]]);
  // Occidente: ventana mediana junto a la calle y ventanal ancho atras
  zona('izq', 0.9, 4.2, 12, Y0, H, N, 'ladrillo', LAD, [[9, 2]]);
  zona('izq', 0.9, 12, 24.9, Y0, H, N, 'ladrillo', LAD, [[15.6, 4.6], [21.6, 3.4]], 0.8);
  // Fondo
  zona('fondo', 24.9, 0.9, 33.4, Y0, H, N, 'ladrillo', LAD, [[4, 3.4], [9.4, 1.6], [13, 1.6], [17.4, 0.7], [21.4, 1.6], [25, 1.6], [30, 3.4]]);
  // Primer piso: porteria retirada y aviso
  [['frente', 4.2, 0.9, 15], ['frente', 0.9, 21, 33.4], ['izq', 0.9, 4.2, 24.9], ['der', 33.4, 0.9, 24.9]].forEach(([c, P, a, b]) => {
    const f = d => P + SAL[c] * d;
    pano(c, a, b, Y0 - 0.35, Y0, f(0.18), 'ladrillo', LA2);
    const n = Math.round((b - a) / 5);
    for (let i = 0; i < n; i++) ventana(c, a + (b - a) * i / n + 0.8, a + (b - a) * (i + 1) / n - 0.8, i === 1 ? 0.08 : 0.9, 2.7, P, { vidrio: 0x39444a, marco: MAR, nx: 3 });
  });
  pano('frente', 15.9, 20.9, 0, 3.2, 3.3, 'vidrio', 0x39444a);
  caja(15.8, 21, 3.2, 3.6, 1.4, 3.4, 'concreto', OSC);
  aviso('izq', 6, 11, 2.75, 3.4, 0.8, 'TORREQUINTA', { fondo: LAD, tinta: 0xe6ddd0 });
  // Cubierta
  caja(10, 22, YC, 47.6, 10, 19, 'ladrillo', LA2);
}
