export const medidas = { ancho: 20.6, fondo: 45.6, alto: 74.6 };
export default function edificio({caja, pano, techo, cuad, ventana, baranda, aviso}){
  const W = 20.6, F = 45.6, R = 1.3, SAL = 0.6, HB = 0.7;
  const Y0 = 3.8, H = 2.7, N = 25, YT = Y0 + N * H, YP = YT + 0.9;   // base + 25 = 26 pisos
  const LAD = 0xa85f45, GRI = 0x807c76, CLA = 0xb9b7b0, BAL = 0x99958d, VID = 0x4c6070, MAR = 0x34363a;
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
  caja(R, W - R, 0, YP - 0.5, R, F - R, 'concreto', GRI);
  // Caras largas: balcones en las esquinas, tres pilas hundidas y una franja clara
  const larga = [['B', 2.1, LAD], ['V', 3.4, LAD], ['B', 5.3, GRI], ['M', 1.9, GRI], ['B', 5.5, LAD], ['V', 5, LAD, 0.7], ['M', 0.8, LAD],
    ['B', 4.2, LAD], ['M', 0.8, LAD], ['V', 6.2, LAD, 0.7], ['S', 2.7, CLA, 0.3], ['V', 3.6, LAD], ['B', 2.1, LAD]];
  const corta = [['B', 2, LAD], ['V', 3.4, LAD], ['B', 3.7, LAD], ['M', 1.9, GRI], ['B', 3.7, LAD], ['V', 3.4, LAD], ['B', 2, LAD]];
  cara('der', 0, F, W, 1, larga);
  cara('izq', 0, F, 0, -1, larga.slice().reverse());
  cara('frente', 0, W, 0, -1, corta);
  cara('fondo', 0, W, F, 1, corta);
  // Primer piso: porteria y ventanas
  ventana('frente', W / 2 - 2.2, W / 2 + 2.2, 0.1, 2.9, -0.02, { vidrio: VID, marco: MAR, nx: 3 });
  for (let i = 0; i < 5; i++) ventana('der', 4 + i * 8.4, 7 + i * 8.4, 0.9, 2.7, W + 0.02, { vidrio: VID, marco: MAR, nx: 2 });
  // Cubierta: puntos fijos
  caja(5, W - 5, YP - 0.6, 74.6, 14, 21, 'ladrillo', LAD);
  caja(6, W - 6, YP - 0.6, 73.8, 29, 34, 'concreto', GRI);
}
