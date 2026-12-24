export const medidas = { ancho: 19.2, fondo: 37.9, alto: 70.6 };
export default function edificio({caja, pano, techo, cuad, ventana, baranda, aviso}){
  const W = 19.2, F = 37.9, R = 1.3, SAL = 0.6, HB = 0.65;
  const Y0 = 5, H = 2.75, N = 22, YT = Y0 + N * H, YP = YT + 1;   // zocalo + 22 = 23 pisos
  const LAD = 0xa35d3f, BLA = 0xc4c2bb, BAL = 0xbdb5a5, VID = 0x50667a, MAR = 0x3a3c3f, GRI = 0x8b8780;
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
  const ES = true;   // true: el oriente esta en x = ancho
  const X = (a, b) => ES ? [a, b] : [W - b, W - a];
  const [c0, c1] = X(R, W - 0.5 - R), [f0, f1] = X(0, W - 0.5);
  caja(c0, c1, 0, YP - 0.5, R, F - R, 'ladrillo', LAD);
  // Testeros: franja blanca con dos columnas de ventanas y balconcitos, ventana a cada lado
  const corta = [['M', 3.8, LAD], ['V', 2.4, LAD, 0.45], ['M', 1.2, LAD], ['S', 1, LAD, 0.25], ['C', 3, BLA, 0.45], ['C', 3, BLA, 0.45], ['M', 0.6, LAD], ['V', 2.4, LAD, 0.45], ['M', 1.3, LAD]];
  const tc = ES ? corta : corta.slice().reverse();
  cara('frente', f0, f1, 0, -1, tc);
  cara('fondo', f0, f1, F, 1, tc);
  // Caras largas: pilas de balcones hundidos con antepecho crema
  const larga = [['M', 1.6, LAD], ['B', 3.2, LAD], ['V', 2.2, LAD], ['V', 3.4, LAD], ['B', 4.4, LAD], ['V', 2.6, LAD], ['M', 1.4, LAD],
    ['V', 2.6, LAD], ['B', 4.4, LAD], ['V', 3.4, LAD], ['V', 2.2, LAD], ['B', 3.2, LAD], ['M', 1.6, LAD]];
  cara(ES ? 'izq' : 'der', 0, F, ES ? 0 : W, ES ? -1 : 1, larga);
  cara(ES ? 'der' : 'izq', 0, F, ES ? W - 0.5 : 0.5, ES ? 1 : -1, larga);
  const [e0, e1] = X(W - 0.6, W);
  caja(e0, e1, 0, YP, 12.8, 25, 'ladrillo', LAD);   // cuerpo central, apenas salido
  for (let i = 0; i < N; i++) pano(ES ? 'der' : 'izq', 14.4, 17.2, Y0 + i * H + 0.9, Y0 + i * H + 2.35, ES ? W + 0.04 : -0.04, 'vidrio', VID);
  for (let i = 0; i < N; i++) pano(ES ? 'der' : 'izq', 20.6, 23.4, Y0 + i * H + 0.9, Y0 + i * H + 2.35, ES ? W + 0.04 : -0.04, 'vidrio', VID);
  // Zocalo: porteria
  ventana('fondo', 7, 12, 0.1, 2.9, F + 0.02, { vidrio: VID, marco: MAR, nx: 3 });
  for (let i = 0; i < 6; i++) pano(ES ? 'der' : 'izq', 2.4 + i * 1.7, 3 + i * 1.7, 1.6, 2.2, ES ? W - 0.46 : 0.46, 'vidrio', VID);
  caja(6, 13, YP - 0.6, 70.6, 13, 20, 'ladrillo', LAD);
  caja(7, 12.4, YP - 0.6, 69.8, 23, 27, 'concreto', GRI);
}
