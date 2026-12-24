// Conjunto de la Carrera 57 (Lagos de Cordoba): tres torres iguales de ladrillo sobre zocalo
export const medidas = { ancho: 25.8, fondo: 110.1, alto: 64 };
export default function edificio({caja, pano, techo, ventana}){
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

  [0.9, 42.2, 83.4].forEach((z0, k) => {
    const z1 = z0 + 25.8, a = 1.1, b = 24.9, n0 = 12.4, n1 = 16.6;
    // Planta en H: el punto fijo queda hundido entre dos alas
    caja(a, n0, 0, YC, z0, z1, 'ladrillo', LAD);
    caja(n1, b, 0, YC, z0, z1, 'ladrillo', LAD);
    caja(n0, n1, 0, YC + 2.4, z0 + 5.8, z1 - 5.8, 'ladrillo', LAD);
    balcones('izq', a, z0, z1);
    balcones('der', b, z0, z1);
    [['frente', z0], ['fondo', z1]].forEach(([c, P]) => {
      const s = SAL[c], f = d => P + s * d, Q = P - s * 5.8;
      zona(c, P, a, 8, Y0, H, N, 'ladrillo', LAD, [[3, 1.4], [6, 1.4]]);
      zona(c, P, 21, b, Y0, H, N, 'ladrillo', LAD, [[23, 1.4]]);
      // Dos columnas de balcones salientes a los lados del hueco
      [[8, n0], [n1, 21]].forEach(([u, v]) => {
        pano(c, u, v, Y0, YC, f(0.04), 'concreto', CON);
        pano(c, u + 0.7, v - 0.7, Y0, YT - 0.4, f(0.08), 'vidrio', HUE);
        for (let i = 0; i < N; i++) balcon(c, P, u + 0.4, v - 0.4, Y0 + i * H - 0.15, Y0 + i * H + 0.8, 0.85, BAL);
      });
      zona(c, Q, n0, n1, Y0, H, N, 'concreto', CON, [[(n0 + n1) / 2, 1.8]]);
      if (k === 0 && c === 'frente') for (let i = 0; i < 2; i++) ventana(c, 2.2 + i * 15.6, 6.6 + i * 15.6, 1.2, 3.2, P, { vidrio: VID, marco: MAR, nx: 4 });
    });
    pano('izq', z0 + 2, z1 - 2, 1.6, 3, a - 0.06, 'vidrio', VID);
    pano('der', z0 + 2, z1 - 2, 1.6, 3, b + 0.06, 'vidrio', VID);
  });
  // Zocalo de ladrillo entre torres
  [[26.7, 42.2], [68, 83.4]].forEach(([p, q]) => {
    caja(1.1, 8.1, 0, Y0, p, q, 'ladrillo', LAD);
    pano('izq', p + 1.5, q - 1.5, 1.4, 3.2, 1.04, 'vidrio', VID);
    pano('izq', p, q, Y0 - 0.3, Y0, 1.02, 'concreto', CON);
  });
}
