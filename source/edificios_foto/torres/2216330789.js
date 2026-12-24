// Torre de ladrillo ocre de la Calle 128D con Carrera 21: esquinas de vidrio, balcones y pilastras cafés.
export const medidas = { ancho: 27.3, fondo: 30.5, alto: 58.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Trama de una cara: lámina de vidrio, franja por piso (a 8 cm) y muro entre columnas de ventanas (a 14 cm).
  // vs = columnas de ventana [desde, hasta]; f0/f1 = cuánto baja y sube la franja respecto al piso.
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  const trama = (c, a0, a1, p, y0, n, P, vs, o) => {
    const s = S[c], y1 = y0 + n * P, { v, m = 'ladrillo', k, kp = k, f0 = 0.35, f1 = 0.95, cor = 0 } = o;
    pano(c, vs[0][0], vs[vs.length - 1][1], y0, y1, p + s * 0.04, 'vidrio', v);
    for (let f = 0; f <= n; f++) pano(c, a0, a1, Math.max(y0, y0 + f * P - f0), f === n ? y1 : y0 + f * P + f1, p + s * 0.12, m, k);
    let u = a0;
    for (const q of [...vs, [a1, a1]]) { if (q[0] - u > 0.05) pano(c, u, q[0], y0, y1, p + s * 0.18, m, kp); u = q[1]; }
    // cortinas claras sueltas para romper la lámina
    if (cor) for (let f = 0; f < n; f++) for (let i = 0; i < vs.length; i++) if ((f * 7 + i * 5 + (f * i) % 3) % cor === 0)
      pano(c, vs[i][0], vs[i][0] + (vs[i][1] - vs[i][0]) * ((f + i) % 2 ? 1 : 0.5), y0 + f * P + f1, y0 + (f + 1) * P - f0, p + s * 0.07, 'vidrio', 0x9fa8a8);
  };

  const LAD = 0x9a6d49, LAD2 = 0x65493a, V = 0x5f6e76, VE = 0x8a989d, OSC = 0x2b2a28, B = 5.6, N = 16, P = 3.1, H = B + N * P;
  const X0 = 1.15, X1 = 26.25, Z0 = 0.2, Z1 = 30.3, C = 3;
  // base remetida, dos cuerpos y núcleo hundido
  caja(X0 + 1.3, X1 - 1.3, 0, B - 0.6, Z0 + 1.3, Z1 - 1.3, 'ladrillo', LAD2);
  caja(X0, X1, B - 0.6, H + 1, Z0, 14, 'ladrillo', LAD);
  caja(X0 + 2.6, X1 - 2.6, 0, H + 2.4, 14, 18.6, 'ladrillo', LAD2);
  caja(X0, X1, B - 0.6, H + 1, 18.6, Z1, 'ladrillo', LAD);
  // frente y fondo: esquina de vidrio, ventana, balcones hundidos entre pilastras cafés
  const vs = [[X0, X0 + C], [4.7, 5.9], [7.9, 8.8], [9.3, 11.7], [15.7, 18.1], [18.6, 19.5], [21.5, 22.7], [X1 - C, X1]];
  for (const [c, z, s] of [['frente', Z0, -1], ['fondo', Z1, 1]]) {
    trama(c, X0, X1, z, B, N, P, vs, { v: V, k: LAD, f0: 0.4, f1: 0.85, cor: 4 });
    for (const [a, b] of [[6.3, 7.6], [12, 13.2], [14.2, 15.4], [19.8, 21.1]]) pano(c, a, b, B, H + 1, z + s * 0.32, 'ladrillo', LAD2);
    for (const [a, b] of [[9.2, 11.8], [15.6, 18.2]]) for (let f = 0; f < N; f++) {
      pano(c, a, b, B + f * P + 0.85, B + (f + 1) * P - 0.4, z + s * 0.11, 'vidrio', 0x2c3335);
      caja(a, b, B + f * P - 0.25, B + f * P + 0.8, z, z + s * 0.55, 'ladrillo', LAD);
    }
  }
  // costados: esquina de vidrio, balcón corrido con antepecho y ventana junto al tajo
  for (const [c, x, s] of [['izq', X0, -1], ['der', X1, 1]]) for (const m of [0, 1]) {
    const z = q => m ? Z1 - q : Z0 + q, I = (a, b) => m ? [z(b), z(a)] : [z(a), z(b)], [a, b] = m ? [18.6, Z1] : [Z0, 14];
    const w = [I(0, C), I(3.4, 7.6), I(8.9, 10.2)]; if (m) w.reverse();
    trama(c, a, b, x, B, N, P, w, { v: V, k: LAD, f0: 0.4, f1: 0.85, cor: 4 });
    const [p, q] = I(3.3, 8), [e, g] = I(0, C);
    for (let f = 0; f < N; f++) {
      caja(x, x + s * 1.05, B + f * P - 0.3, B + f * P + 0.6, p, q, 'ladrillo', LAD);
      if (f % 3 !== 1) pano(c, e, g, B + f * P + 0.85, B + (f + 1) * P - 0.4, x + s * 0.11, 'vidrio', VE);
    }
    const [i, j] = I(10.8, 12.2); pano(c, i, j, B, H + 1, x + s * 0.3, 'ladrillo', LAD2);
  }
  // cornisa sobre la base
  cuad([X0 - 0.35, B - 0.9, Z0 - 0.35], [X1 + 0.35, B - 0.9, Z0 - 0.35], [X1 + 0.35, B - 0.9, Z1 + 0.35], [X0 - 0.35, B - 0.9, Z1 + 0.35], 'concreto', 0x7d6f5e);
  caja(X0 - 0.35, X1 + 0.35, B - 0.9, B - 0.3, Z0 - 0.35, Z1 + 0.35, 'ladrillo', LAD);
  // primer piso: machones cafés, ventanas y entrada por la Carrera 21
  for (const z of [Z0 + 0.2, Z1 - 1.6]) for (const x of [X0 + 0.2, 6.2, 12.9, 19.7, X1 - 1.6]) caja(x, x + 1.4, 0, B - 0.6, z, z + 1.4, 'ladrillo', LAD2);
  for (const x of [X0 + 0.2, X1 - 1.6]) for (const z of [7, 13, 18.6, 23.5]) caja(x, x + 1.4, 0, B - 0.6, z, z + 1.4, 'ladrillo', LAD2);
  for (const x of [8.2, 15]) { ventana('frente', x, x + 4, 1.2, 3.6, Z0 + 1.3, { vidrio: V, marco: OSC, nx: 4 }); ventana('fondo', x, x + 4, 1.2, 3.6, Z1 - 1.3, { vidrio: V, marco: OSC, nx: 4 }); }
  ventana('izq', 14.7, 18, 0.1, 3.4, X0 + 1.3, { vidrio: 0x323a3e, marco: OSC, nx: 3 });
  caja(0.2, X0 + 2, 3.7, 4.2, 13.6, 19.2, 'concreto', 0x9a8d78);
  // azotea: remates sobre las esquinas y tanque
  caja(8, 19.4, H + 1, H + 2.8, 8, 22.6, 'ladrillo', LAD);
}
