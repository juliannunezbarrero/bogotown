// Torre de la Carrera 69 con Calle 79A (Las Ferias): parqueadero de cuatro niveles y torre de tableros oscuros con marco de ladrillo
export const medidas = { ancho: 42.1, fondo: 34.6, alto: 65.5 };
export default function edificio({caja, pano, ventana}){
  const LAD = 0x94593f, TAB = 0x393a3e, CON = 0x99958a, COR = 0x55524d, HUE = 0x24252a, VID = 0x6a7880, MAR = 0x2a2b2d;
  const SAL = { frente: -1, izq: -1, fondo: 1, der: 1 };
  const X0 = 9.4, X1 = 34, Z0 = 0.6, Z1 = 26, Y0 = 13.5, H = 2.7, N = 18, YT = Y0 + N * H;
  caja(X0, X1, Y0, YT + 0.6, Z0, Z1, 'ladrillo', LAD);
  // Cada cara: esquinas de ladrillo, lamina de tablero oscuro, tiras de vidrio y losa clara por piso
  const cara = (c, P, a0, a1, m0, m1, cols) => {
    const f = d => P + SAL[c] * d, a = a0 + m0, b = a1 - m1;
    pano(c, a, b, Y0, YT, f(0.04), 'liso', TAB);
    cols.forEach(([t, w]) => { const m = a + (b - a) * t; pano(c, m - w / 2, m + w / 2, Y0, YT, f(0.09), 'vidrio', VID); });
    for (let i = 0; i < N; i++) {
      const y = Y0 + i * H;
      if (c === 'izq') caja(f(0.5), P, y - 0.05, y + 0.5, a, b, 'liso', CON);
      else pano(c, a0, a1, y, y + 0.5, f(0.16), 'liso', CON);
    }
  };
  cara('frente', Z0, X0, X1, 0.5, 2.6, [[0.04, 1.3], [0.26, 1.4], [0.45, 1.2], [0.54, 1.2], [0.73, 1.5], [0.96, 1.5]]);
  cara('fondo', Z1, X0, X1, 1.2, 2.8, [[0.05, 1.3], [0.27, 1.4], [0.45, 1.2], [0.54, 1.2], [0.74, 1.4], [0.95, 1.4]]);
  cara('izq', X0, Z0, Z1, 3, 3, [[0.1, 2.4], [0.3, 2.4], [0.5, 2.4], [0.7, 2.4], [0.9, 2.4]]);
  cara('der', X1, Z0, Z1, 3, 1.6, [[0.08, 1.8], [0.25, 1.8], [0.42, 1.8], [0.58, 1.8], [0.75, 1.8], [0.92, 1.8]]);
  // Remate: dos cornisas oscuras que encierran el ultimo piso
  [YT - H - 0.1, YT + 0.1].forEach(y => caja(X0 - 0.5, X1 + 0.5, y, y + 0.5, Z0 - 0.5, Z1 + 0.5, 'concreto', COR));
  caja(16, 27, YT + 0.6, YT + 3, 8, 18, 'concreto', COR);

  // Plataforma de parqueaderos: caja oscura con vigas y columnas de concreto
  caja(8.9, 42, 0, Y0, 0.1, 34.5, 'concreto', CON);
  caja(0.1, 8.9, 0, Y0, 26.3, 34.5, 'concreto', CON);
  [['frente', 0.1, 8.9, 42], ['der', 42, 0.1, 34.5], ['fondo', 34.5, 0.1, 42], ['izq', 8.9, 0.1, 26.3]].forEach(([c, P, a, b]) => {
    const f = d => P + SAL[c] * d, n = Math.round((b - a) / 5.5);
    [[4.6, 6.2], [7.8, 9.6], [11, 12.4]].forEach(([y0, y1]) => pano(c, a + 0.5, b - 0.5, y0, y1, f(0.04), 'liso', HUE));
    for (let i = 0; i <= n; i++) { const m = a + 0.4 + (b - a - 0.8) * i / n; pano(c, m - 0.35, m + 0.35, 0, Y0, f(0.09), 'concreto', CON); }
  });
  // Primer piso: locales y acceso vehicular amarillo
  for (let i = 0; i < 6; i++) {
    const a = 10 + i * 5.4;
    if (i === 4) pano('frente', a, a + 4, 0.05, 3.4, 0.04, 'metal', 0xb08a22);
    else ventana('frente', a, a + 4, i === 2 ? 0.08 : 0.4, 3.4, 0.1, { vidrio: 0x39444a, marco: MAR, nx: 3 });
  }
}
