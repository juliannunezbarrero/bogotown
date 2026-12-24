// Conjunto de la Calle 119A con Carrera 57 (Lagos de Cordoba): dos torres de ladrillo y pabellon de acceso
export const medidas = { ancho: 89.2, fondo: 31.5, alto: 64 };
export default function edificio({caja, pano, techo, ventana, baranda}){
  const LAD = 0x9c5a40, CON = 0x85837b, BAL = 0xa89d86, OSC = 0x3a2e29, VID = 0x4d5b62, HUE = 0x35424a, MAR = 0x2b2c2c, BLA = 0xb5b5b0;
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

  // Balcon sin cara trasera: va pegado al muro
  const balcon = (c, P, a0, a1, y0, y1, d, col) => {
    const q = P + SAL[c] * d, lados = c === 'frente' || c === 'fondo' ? ['izq', 'der'] : ['frente', 'fondo'], u = Math.min(P, q), v = Math.max(P, q);
    pano(c, a0, a1, y0, y1, q, 'liso', col);
    pano(lados[0], u, v, y0, y1, a0, 'liso', col);
    pano(lados[1], u, v, y0, y1, a1, 'liso', col);
    lados[0] === 'izq' ? techo(a0, a1, u, v, y1, 'liso', col) : techo(u, v, a0, a1, y1, 'liso', col);
  };
  const Y0 = 4.5, H = 2.75, N = 20, YT = Y0 + N * H, YC = YT + 1.2;
  const pilastra = (c, P, m, w = 0.8) => pano(c, m - w / 2, m + w / 2, Y0, YC, P + SAL[c] * 0.2, 'concreto', CON);
  // Cara de balcones corridos: dos crujias con antepecho claro y aleta de concreto al centro
  const balcones = (c, P, a0, a1) => {
    const w = a1 - a0, b0 = a0 + w * 0.29, b1 = a1 - w * 0.27, m = (b0 + b1) / 2, s = SAL[c], en = (u, v, y0, y1, d0, d1, mat, col) => {
      const p = P + s * d0, q = P + s * d1;
      c === 'frente' || c === 'fondo' ? caja(u, v, y0, y1, p, q, mat, col) : caja(p, q, y0, y1, u, v, mat, col);
    };
    zona(c, P, a0, b0, Y0, H, N, 'ladrillo', LAD, [[a0 + w * 0.09, 1.4], [a0 + w * 0.2, 1.4]]);
    pano(c, b0, b1, Y0, YT, P + s * 0.04, 'vidrio', HUE);
    for (let i = 0; i < N; i++) balcon(c, P, b0, b1, Y0 + i * H - 0.15, Y0 + i * H + 0.85, 0.75, BAL);
    en(b0, b1, YT - 0.15, YT + 0.3, 0, 0.75, 'concreto', CON);
    [b0, m, b1].forEach(u => en(u - 0.25, u + 0.25, Y0, YT + 0.3, 0, 0.85, 'concreto', CON));
    zona(c, P, b1, a1, Y0, H, N, 'ladrillo', LAD, [[a1 - w * 0.18, 1.4], [a1 - w * 0.07, 1.4]]);
  };

  [[13.4, 41.1, 1.8, 29.8], [61.5, 89, 1.8, 30.5]].forEach(([a, b, z0, z1]) => {
    caja(a, b, 0, YC, z0, z1, 'ladrillo', LAD);
    balcones('frente', z0, a, b);
    balcones('fondo', z1, a, b);
    // Costados: aristas de concreto y punto fijo abierto con sus losas al centro
    [['izq', a], ['der', b]].forEach(([c, P]) => {
      const f = d => P + SAL[c] * d, w = z1 - z0, q0 = z0 + w * 0.42, q1 = z0 + w * 0.58;
      zona(c, P, z0, q0, Y0, H, N, 'ladrillo', LAD, [[z0 + 4.5, 0.7], [z0 + 8, 1.6]], 1.05);
      pano(c, q0, q1, Y0, YC, f(0.04), 'liso', OSC);
      for (let i = 1; i <= N; i++) pano(c, q0, q1, Y0 + i * H - 0.3, Y0 + i * H + 0.1, f(0.12), 'concreto', CON);
      zona(c, P, q1, z1, Y0, H, N, 'ladrillo', LAD, [[z1 - 7.6, 3], [z1 - 3.4, 0.7]], 1.05);
      [z0 + 0.4, q0, q1, z1 - 0.4].forEach(m => pilastra(c, P, m));
    });
    caja(a + 8, b - 8, YC, YC + 2.6, z0 + 9, z1 - 9, 'ladrillo', LAD);
    // Primer piso: ventanas altas del semisotano
    for (let i = 0; i < 4; i++) ventana('frente', a + 2 + i * 6.4, a + 6 + i * 6.4, 1.4, 3, z0, { vidrio: VID, marco: MAR, nx: 4 });
  });
  // Cuerpo bajo entre torres
  caja(41.1, 61.5, 0, Y0, 1.8, 5.6, 'ladrillo', LAD);
  for (let i = 0; i < 4; i++) ventana('frente', 42.5 + i * 4.8, 45.9 + i * 4.8, 1.2, 3.4, 1.8, { vidrio: VID, marco: MAR, nx: 3 });
  // Pabellon de acceso: zocalo, caja de vidrio y placa blanca volada
  caja(0.6, 13.4, 0, 1.6, 5.5, 15.8, 'ladrillo', LAD);
  caja(1.4, 13.4, 1.6, 6.6, 6.4, 15, 'vidrio', 0x3d4a52);
  for (let i = 0; i < 6; i++) {
    pano('frente', 1.4 + i * 2.3, 1.55 + i * 2.3, 1.6, 6.6, 6.32, 'metal', MAR);
    if (i < 5) pano('izq', 6.4 + i * 2.1, 6.55 + i * 2.1, 1.6, 6.6, 1.32, 'metal', MAR);
  }
  [3.2, 4.9].forEach(y => { pano('frente', 1.4, 13.4, y, y + 0.12, 6.3, 'metal', MAR); pano('izq', 6.4, 15, y, y + 0.12, 1.3, 'metal', MAR); });
  caja(0.1, 13.4, 6.6, 7.7, 4.4, 15.9, 'liso', BLA);
  for (let i = 0; i < 4; i++) caja(0.6, 7, 0, 1.6 - 0.4 * (i + 1) + 0.4, 5.5 - 0.35 * (i + 1), 5.5 - 0.35 * i, 'concreto', CON);
}
