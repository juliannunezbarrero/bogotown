export const medidas = { ancho: 60.5, fondo: 34.1, alto: 59.4 };
export default function edificio({caja, pano, techo, cuad, ventana, baranda, aviso}){
  const W = 60.5, Z0 = 1.4, Z1 = 25, R = 1.6, SAL = 1.2, HB = 0.75;
  const Y0 = 4.6, H = 2.95, N = 17, YT = Y0 + N * H, YP = YT + 1.3;
  const LAD = 0x7d614c, BEI = 0xb09a7c, GRI = 0x6d6c69, BAL = 0x8d908e, VID = 0x5a6f7c, MAR = 0x2e3134, PISO = 0x88857d;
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
  caja(0.3 + R, W - 0.3 - R, 0, YP - 0.5, Z0 + R, Z1 - R, 'concreto', BEI);
  // Cara larga, simetrica: balcon de esquina, beige, cafe con ventanas, dos pilas de balcones al centro
  const media = [['B', 4.6, BEI], ['S', 2.7, BEI, 0.5], ['S', 2.7, BEI, 0.5], ['V', 6, LAD, 0.6], ['V', 4, LAD, 0.5], ['M', 1, GRI], ['J', 6.6, GRI, 0.2]];
  const larga = [...media, ['V', 4, GRI, 0.4], ...media.slice().reverse()];
  cara('frente', 0.3, W - 0.3, Z0, -1, larga);
  cara('fondo', 0.3, W - 0.3, Z1, 1, larga);
  const corta = [['B', 4.4, BEI], ['V', 3.2, LAD, 0.6], ['V', 6.4, BEI, 0.4], ['M', 2.6, BEI], ['V', 3, LAD, 0.6], ['B', 4, BEI]];
  cara('izq', Z0, Z1, 0.3, -1, corta);
  cara('der', Z0, Z1, W - 0.3, 1, corta);
  // Remate: marco gris sobre el centro y puntos fijos
  caja(22, 38.5, YP - 0.6, YP + 0.7, Z0 + 0.2, Z0 + 5, 'concreto', GRI);
  caja(18, 25, YP - 0.6, 59.4, 10, 17, 'concreto', GRI);
  caja(36, 43, YP - 0.6, 59.4, 10, 17, 'concreto', GRI);
  // Plataforma cafe: porteria sobre la 128B y terraza atras
  caja(0, W - 0.06, 0, 4.3, 0.4, 34, 'ladrillo', LAD);
  techo(0.3, W - 0.3, Z1, 33.8, 4.33, 'concreto', PISO);
  ventana('izq', 5, 13, 0.6, 3.1, -0.02, { vidrio: VID, marco: MAR, nx: 4 });
  ventana('izq', 15, 18, 0.1, 3.1, -0.02, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('izq', 20, 27, 0.6, 3.1, -0.02, { vidrio: VID, marco: MAR, nx: 4 });
  for (let i = 0; i < 6; i++) ventana('frente', 3 + i * 9.6, 9 + i * 9.6, 0.9, 3.1, 0.38, { vidrio: VID, marco: MAR, nx: 3 });
  pano('der', 4, 28, 1.2, 3, W, 'vidrio', VID);
  pano('fondo', 4, 56, 1.2, 3, 34.02, 'vidrio', VID);
}
