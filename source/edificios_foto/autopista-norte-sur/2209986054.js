export const medidas = { ancho: 8.8, fondo: 4.3, alto: 3.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLOQUE = 0x9a9184, JUNTA = 0x7d766b, CONC = 0x8b867c, OSC = 0x5f5a52;
  const MARCO = 0xc9cac6, VID = 0x2b343b, LAMINA = 0xa9aeb0;
  const X0 = 0.1, X1 = 8.7, Z0 = 0, Z1 = 4.2, H = 2.7;

  // main volume: single-storey bare block gatehouse
  caja(X0, X1, 0, H, Z0, Z1, 'concreto', BLOQUE);

  // flat, weathered roof slab with a low kerb
  caja(0, 8.8, H, 2.88, -0.1, 4.3, 'concreto', OSC);
  caja(0, 8.8, 2.88, 3.05, -0.1, 0.06, 'concreto', 0x6e675d);
  caja(0, 8.8, 2.88, 3.05, 4.14, 4.3, 'concreto', 0x6e675d);
  caja(0, 0.16, 2.88, 3.05, 0.06, 4.14, 'concreto', 0x6e675d);
  caja(8.64, 8.8, 2.88, 3.05, 0.06, 4.14, 'concreto', 0x6e675d);
  techo(0.16, 8.64, 0.06, 4.14, 2.89, 'concreto', 0x77736b);

  // openings per face: [a0, a1, y0, y1]
  const hF = [[6.3, 8.1, 0.95, 2.25], [0.85, 1.55, 1.75, 2.3], [3.35, 4.05, 1.75, 2.3]];
  const hI = [[1.5, 2.4, 0, 2.1]];
  const hD = [[1.4, 2.8, 0.95, 2.25]];
  const hB = [[1.2, 2.2, 1.2, 2.2], [5.8, 7.2, 1.0, 2.2]];

  // block joints, skipping the openings
  function bloques(cara, a0, a1, p, huecos){
    const hy = 0.2, paso = 0.4, g = 0.012, base = 0.3;
    const n = Math.round((H - base) / hy);
    for (let j = 0; j < n; j++){
      const y = base + j * hy;
      if (j > 0){
        const cortes = huecos
          .filter(h => y > h[2] - 0.02 && y < h[3] + 0.02)
          .sort((a, b) => a[0] - b[0]);
        let c = a0;
        for (const h of cortes){
          if (h[0] > c + 0.02) pano(cara, c, h[0], y - g / 2, y + g / 2, p, 'liso', JUNTA);
          c = h[1];
        }
        if (a1 > c + 0.02) pano(cara, c, a1, y - g / 2, y + g / 2, p, 'liso', JUNTA);
      }
      for (let a = a0 + (j % 2 ? paso / 2 : paso); a < a1 - 0.05; a += paso){
        const tapa = huecos.some(h => a > h[0] - 0.02 && a < h[1] + 0.02 && y + hy > h[2] && y < h[3]);
        if (!tapa) pano(cara, a - g / 2, a + g / 2, y, y + hy, p, 'liso', JUNTA);
      }
    }
  }
  bloques('frente', X0, X1, Z0 - 0.008, hF);
  bloques('fondo', X0, X1, Z1 + 0.008, hB);
  bloques('izq', Z0, Z1, X0 - 0.008, hI);
  bloques('der', Z0, Z1, X1 + 0.008, hD);

  // concrete plinth
  caja(X0, X1, 0, 0.3, -0.04, 0, 'concreto', CONC);
  caja(X0, X1, 0, 0.3, Z1, Z1 + 0.04, 'concreto', CONC);
  caja(X1, X1 + 0.04, 0, 0.3, Z0, Z1, 'concreto', CONC);
  caja(X0 - 0.04, X0, 0, 0.3, Z0, 1.45, 'concreto', CONC);
  caja(X0 - 0.04, X0, 0, 0.3, 2.45, Z1, 'concreto', CONC);

  // tie columns and top beam on the main facade
  for (const x of [X0, 2.4, 5.2, 8.48])
    caja(x, x + 0.22, 0.3, H, -0.03, 0, 'concreto', CONC);
  caja(X0, X1, 2.52, H, -0.035, 0, 'concreto', CONC);

  // main facade: large window at the right, small high windows at the left
  ventana('frente', 6.3, 8.1, 0.95, 2.25, Z0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.07});
  caja(6.2, 8.2, 0.86, 0.95, -0.09, 0, 'concreto', 0xa39d92);
  for (const a of [0.85, 3.35]){
    ventana('frente', a, a + 0.7, 1.75, 2.3, Z0, {vidrio: 0x59636a, marco: MARCO, nx: 2, ny: 1, grosor: 0.05});
    caja(a - 0.06, a + 0.76, 1.68, 1.75, -0.07, 0, 'concreto', 0xa39d92);
  }

  // left side: metal service door
  caja(X0 - 0.05, X0, 0, 2.1, 1.5, 2.4, 'metal', 0x777d80);
  pano('izq', 1.57, 2.33, 0.06, 2.03, X0 - 0.06, 'metal', LAMINA);
  caja(X0 - 0.09, X0 - 0.05, 1.0, 1.12, 2.2, 2.28, 'metal', 0x44484a);

  // right side window
  ventana('der', 1.4, 2.8, 0.95, 2.25, X1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // back windows
  ventana('fondo', 1.2, 2.2, 1.2, 2.2, Z1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 5.8, 7.2, 1.0, 2.2, Z1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
}
