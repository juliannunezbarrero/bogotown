// Torre de ladrillo de la Avenida Calle 72 con Carrera 4: 15 pisos con ventanales corridos
export const medidas = { ancho: 35, fondo: 34.1, alto: 49.5 };
export default function edificio({caja, pano, techo, cuad, ventana}){
  const LAD = 0x80543f, LA2 = 0x6b4434, VID = 0x5a686f, MAR = 0x25211f, OSC = 0x332a26, PIE = 0x7a7468;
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

  const Y0 = 3.6, H = 2.95, N = 14, YT = Y0 + N * H, YC = YT + 1.1;
  caja(1.9, 27.8, 0, YC, 4.6, 23, 'ladrillo', LAD);
  caja(0.2, 1.9, 0, YC - H, 8.2, 17, 'ladrillo', LAD);
  caja(5.6, 10.7, 0, YC, 0.5, 4.6, 'ladrillo', LAD);
  // Calle 72: ventanales corridos en dos planos, ranura oscura y cuerpo de la esquina
  zona('izq', 0.2, 8.2, 17, Y0, H, N - 1, 'ladrillo', LAD, [[12.7, 7.6]], 0.8, 2.4);
  zona('izq', 1.9, 17, 23, Y0, H, N, 'ladrillo', LAD, [[19.8, 4.8]], 0.8, 2.4);
  pano('izq', 8.2, 17, YT - H + 0.8, YT - 0.55, 1.86, 'vidrio', VID);
  [10.6, 12.7, 14.8].forEach(z => pano('izq', z - 0.08, z + 0.08, Y0, YT - H, 0.03, 'metal', MAR));
  pano('izq', 6.6, 7.4, Y0, YT, 1.84, 'vidrio', OSC);
  zona('izq', 5.6, 0.5, 4.6, Y0, H, N, 'ladrillo', LAD, [[2.5, 3.2]], 0.7, 2.4);
  // Carrera 4: cuerpo saliente, muro y columna de ventanas junto a la esquina
  zona('frente', 0.5, 5.6, 10.7, Y0, H, N, 'ladrillo', LAD, [[8.1, 3.2]], 0.7, 2.4);
  zona('frente', 4.6, 10.7, 27.8, Y0, H, N, 'ladrillo', LAD, [[14, 3], [19.4, 0.9], [24.6, 1.5]]);
  // Costado norte: ventanales retirados entre dos muros
  zona('der', 27.8, 4.6, 6, Y0, H, N, 'ladrillo', LAD, []);
  zona('der', 27.8, 6, 14, Y0, H, N, 'ladrillo', LA2, [[10, 7]], 0.95, 2.45);
  [7.8, 12.2].forEach(z => pano('der', z - 0.08, z + 0.08, Y0, YT, 28, 'metal', MAR));
  caja(27.8, 28.6, Y0, YC + 0.9, 14, 23, 'ladrillo', LAD);
  zona('der', 28.6, 14, 23, Y0, H, N, 'ladrillo', LAD, [[17.6, 1.4]]);
  // Fondo
  zona('fondo', 23, 1.9, 27.8, Y0, H, N, 'ladrillo', LAD, [[5.4, 4], [11, 1.4], [15, 0.8], [19, 1.4], [24.2, 4]]);
  // Remate: antepechos escalonados y cuarto de maquinas
  caja(10, 20, YC, YC + 2.6, 9, 18, 'ladrillo', LA2);
  // Primer piso y plataforma baja de atras, en cuna
  pano('izq', 8.6, 16.6, 0.9, 3, 0.15, 'vidrio', 0x39444a);
  ventana('frente', 12, 17, 0.08, 2.8, 4.6, { vidrio: 0x39444a, marco: MAR, nx: 4 });
  ventana('frente', 19, 26, 0.9, 2.8, 4.6, { vidrio: 0x39444a, marco: MAR, nx: 5 });
  ventana('frente', 6.2, 10.1, 0.9, 2.8, 0.5, { vidrio: 0x39444a, marco: MAR, nx: 3 });
  caja(11.8, 17.2, 2.95, 3.25, 3, 4.6, 'concreto', PIE);
  caja(15.4, 28, 0, 3, 23, 34, 'ladrillo', LA2);
  cuad([27.9, 0, 14], [35, 0, 34], [35, 3, 34], [27.9, 3, 14], 'ladrillo', LA2);
  cuad([28, 0, 34], [35, 0, 34], [35, 3, 34], [28, 3, 34], 'ladrillo', LA2);
  cuad([27.8, 3, 14], [35, 3, 34], [28, 3, 34], [27.8, 3, 23], 'ladrillo', LA2);
}
