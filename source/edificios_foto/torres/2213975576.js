export const medidas = { ancho: 23, fondo: 52.8, alto: 51.8 };
export default function edificio({caja, pano, techo, cuad, ventana, baranda, aviso}){
  const W = 23, F = 52.8, R = 0.6, SAL = 1.45, HB = 0.5;
  const Y0 = 4, H = 2.75, N = 16, YT = Y0 + N * H, YP = YT + 1;   // zocalo + 16 = 17 pisos
  const LAD = 0xa2583f, GRI = 0x74736b, BLA = 0xbdbcb5, BAL = 0xb8ab93, VID = 0x46535c, MAR = 0x25272a, PIE = 0xb3a283;
  // Cara por tiras verticales, en orden creciente de x o de z: [tipo, ancho, color, margen]
  // M muro; V columna de ventanas; S ventana pequena; B balcon hundido; J balcon en cajon saliente; C ventana con balconcito
  const cara = (c, a0, a1, P, s, tiras) => {
    const lado = c === 'izq' || c === 'der', D = P - s * R, f = d => P + s * d;
    const bloque = (a, b, y0, y1, p, q, mat, col) => {
      const u = Math.min(p, q), v = Math.max(p, q);
      if (lado) caja(u, v, y0, y1, a, b, mat, col); else caja(a, b, y0, y1, u, v, mat, col);
    };
    const losa = (a, b, y, p, q) => lado
      ? cuad([p, y, a], [q, y, a], [q, y, b], [p, y, b], 'concreto', BAL) : cuad([a, y, p], [a, y, q], [b, y, q], [b, y, p], 'concreto', BAL);
    const k = (a1 - a0) / tiras.reduce((t, q) => t + q[1], 0);
    let x = a0;
    tiras.forEach(([t, w, col, m = 0.4]) => {
      const a = x, b = x + w * k, mat = col === LAD ? 'ladrillo' : 'concreto'; x = b;
      if (t === 'B') {
        bloque(a, b, 0, Y0, P, D, mat, col);
        bloque(a, b, YT - 0.35, YP, P, D, mat, col);
        pano(c, a, b, Y0, YT - 0.35, D + s * 0.05, 'vidrio', VID);
        for (let i = 0; i < N; i++) {
          const y = Y0 + i * H;
          pano(c, a, b, y - 0.25, y + HB, f(-0.02), 'liso', BAL);
          if (i) losa(a, b, y - 0.2, D, f(-0.02));
        }
        return;
      }
      bloque(a, b, 0, YP, P, D, mat, col);
      if (t === 'M') return;
      const alto = t === 'S' ? 1.7 : 1, techo = t === 'J' || t === 'C' ? 0.3 : 0.45;
      pano(c, a + m, b - m, Y0, YT - techo, f(0.04), 'vidrio', VID);
      for (let i = 0; i < N; i++) {
        const y = Y0 + i * H;
        if (t === 'V' || t === 'S') pano(c, a + m, b - m, y - (i ? techo : 0), y + alto, f(0.12), mat, col);
        else bloque(a + (t === 'C' ? m - 0.25 : 0.1), b - (t === 'C' ? m - 0.25 : 0.1), y - 0.3, y + (t === 'C' ? 0.3 : HB), P, f(t === 'C' ? 0.5 : SAL), 'liso', BAL);
      }
    });
  };
  // Las pilas de balcones salen del muro en las dos caras largas
  const larga = [['M', 0.8, GRI], ['V', 6.4, LAD, 0.6], ['J', 10, GRI, 0.3], ['M', 0.5, BLA], ['V', 7.6, LAD, 0.6], ['M', 1.9, GRI],
    ['V', 7.6, LAD, 0.6], ['M', 0.5, BLA], ['J', 10, GRI, 0.3], ['V', 6.4, LAD, 0.6], ['M', 0.8, GRI]];
  // Testero, desde la cara de la calle: gris ancho, ladrillo con balconcitos, gris, ladrillo con ventanas
  const corta = [['M', 4.6, GRI], ['C', 4.6, LAD, 0.9], ['M', 2.6, GRI], ['V', 3.4, LAD, 0.5], ['M', 2.6, GRI]];
  const L = F, P0 = 1.5, P1 = W - 1.5;   // aqui el lado largo corre por z y el testero da a la carrera
  caja(P0 + R, P1 - R, 0, YP - 0.5, R + 0.5, L - R - 0.5, 'concreto', GRI);
  cara('der', 0.5, L - 0.5, P1, 1, larga);
  cara('izq', 0.5, L - 0.5, P0, -1, larga);
  cara('frente', P0, P1, 0.5, -1, corta.slice().reverse());
  cara('fondo', P0, P1, L - 0.5, 1, corta.slice().reverse());
  [12.9, 39.9].forEach(u => { caja(0.5, P0, 0, YP, u - 0.45, u + 0.45, 'concreto', GRI); caja(P1, W - 0.5, 0, YP, u - 0.45, u + 0.45, 'concreto', GRI); });
  caja(P0 - 0.5, P1 + 0.5, 0, 3.4, 0, L, 'concreto', PIE);
  caja(P0 - 0.5, P1 + 0.5, 3.4, 3.9, 0, L, 'ladrillo', LAD);
  [4, 10, 16].forEach(u => ventana('frente', u, u + 3, 0.9, 2.7, -0.02, { vidrio: VID, marco: MAR, nx: 2 }));
  ventana('izq', L / 2 - 3, L / 2 + 3, 0.1, 2.8, P0 - 0.52, { vidrio: VID, marco: MAR, nx: 4 });
  caja(8, W - 8, YP - 0.6, 51.4, 15, 20, 'concreto', BLA);
  caja(8, W - 8, YP - 0.6, 51.8, 33, 38, 'concreto', BLA);
}
