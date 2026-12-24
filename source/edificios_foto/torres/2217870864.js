export const medidas = { ancho: 52.0, fondo: 13.4, alto: 73 };
export default function edificio({caja, pano, ventana, baranda, aviso}){
  const X0 = 0.2, X1 = 49.2, F = 13.4, R = 1.4;   // R: retraso de los cuerpos hundidos
  const BEI = 0xc79f84, BEI2 = 0xb48c73, NEG = 0x37332f, GRI = 0xa3a49c, CON = 0x8f8f88;
  const VID = 0x465866, MAR = 0x2a2927, PISO = 0x85827b;
  const Y0 = 3.6, H = 2.6, N = 25, YT = Y0 + N * H, YP = YT + 1.1;
  // Cuerpos de occidente a oriente: [ancho, sale, franjas]; franja: [color, ancho, columnas de ventanas]
  // b beige, n negra, g gris con ventanas, c circulaciones, p beige con pares de ventanas unidos en negro
  const CUERPOS = [
    [2.434, 0, [['g', 2.434, 1]]],
    [6.032, 1, [['n', 1.587, 0], ['b', 4.445, 2]]],
    [8.361, 0, [['b', 5.397, 2], ['c', 2.963, 0]]],
    [15.24, 1, [['n', 2.117, 0], ['b', 6.985, 3], ['n', 1.693, 0], ['p', 4.445, 2]]],
    [8.361, 0, [['n', 1.058, 0], ['b', 3.069, 1], ['n', 1.164, 0], ['b', 3.069, 1]]],
    [6.138, 1, [['n', 3.387, 1], ['b', 2.752, 1]]],
    [2.434, 0, [['b', 2.434, 1]]]
  ];
  // El lote es una cuña: el fondo crece de 8,7 m junto a la calle 22A a 13,4 m.
  const FONDO = [8.7, 8.9, 10.1, 12, 12.6, 13.1, F];
  const COL = { b: BEI, n: NEG, g: GRI, c: GRI, p: BEI };

  let x = X0;
  CUERPOS.forEach(([w, sale, tiras], k) => {
    const a = x, b = x + w, F = FONDO[k]; x = b;
    caja(a, b, 0, YP, R, F - R, 'liso', BEI);
    const alto = sale ? YP + 0.5 : YP;
    if (sale) caja(a, b, 0, alto, 0, F, 'liso', BEI);
    ['frente', 'fondo'].forEach(c => {
      const s = c === 'frente' ? -1 : 1, P = c === 'frente' ? (sale ? 0 : R) : (sale ? F : F - R);
      const f = d => P + s * d;
      let u = a;
      tiras.forEach(([t, an, n]) => {
        const u0 = u, u1 = u + an; u = u1;
        if (t !== 'b' && t !== 'p') pano(c, u0, u1, Y0, alto, f(0.03), 'liso', COL[t]);
        if (t === 'c') {
          // Punto fijo: vano oscuro continuo partido por las losas de cada descanso
          pano(c, u0 + 0.45, u1 - 0.45, Y0 + 0.4, YT - 0.3, f(0.07), 'vidrio', VID);
          for (let i = 1; i < N; i++) pano(c, u0 + 0.45, u1 - 0.45, Y0 + i * H - 0.18, Y0 + i * H + 0.18, f(0.11), 'concreto', GRI);
          pano(c, (u0 + u1) / 2 - 0.05, (u0 + u1) / 2 + 0.05, Y0 + 0.4, YT - 0.3, f(0.15), 'metal', MAR);
          return;
        }
        for (let j = 0; j < n; j++) {
          const m = u0 + an * (j + 0.5) / n;
          for (let i = 0; i < N; i++) {
            const y = Y0 + i * H;
            if (t === 'p' && j === 0 && i % 5 === 1) pano(c, m - 0.95, m + 0.95, y + 0.6, y + H + 2.4, f(0.03), 'liso', NEG);
            pano(c, m - 0.72, m + 0.72, y + 0.83, y + 2.27, f(0.06), 'metal', MAR);
            pano(c, m - 0.64, m + 0.64, y + 0.91, y + 2.19, f(0.1), 'vidrio', VID);
          }
        }
      });
      // Primer piso: zocalo gris y local, porteria o ventana
      pano(c, a, b, 0, Y0, f(0.04), 'concreto', CON);
      pano(c, a, b, Y0 - 0.2, Y0, f(0.09), 'liso', NEG);
      if (w > 3.5) {
        const n = Math.max(1, Math.round(w / 4)), q = w / n;
        for (let j = 0; j < n; j++) {
          const puerta = k === 3 && j === 0;
          ventana(c, a + q * j + 0.5, a + q * (j + 1) - 0.5, puerta ? 0.08 : 0.9, 2.9, f(0.05), { vidrio: VID, marco: MAR, nx: 3 });
          if (puerta) caja(a + q * j + 0.2, a + q * (j + 1) - 0.2, 3.02, 3.22, Math.min(f(0), f(0.9)), Math.max(f(0), f(0.9)), 'liso', NEG);
        }
      }
    });
  });

  // Testeros: beige, con canal gris al centro, linea oscura en las aristas y ventanas pequenas
  [['izq', X0, -1], ['der', X1, 1]].forEach(([c, P, s]) => {
    const F = c === 'izq' ? FONDO[0] : FONDO[6], z0 = R, z1 = F - R, m = F / 2, v = F / 2 - 2.1;
    const f = d => P + s * d;
    pano(c, z0, z1, 0, Y0, f(0.04), 'concreto', CON);
    pano(c, m - 1.3, m + 1.3, Y0, YP, f(0.03), 'concreto', GRI);
    [m - 1.38, m + 1.38].forEach(z => pano(c, z - 0.08, z + 0.08, Y0, YP, f(0.05), 'liso', BEI2));
    [z0 + 0.13, z1 - 0.13].forEach(z => pano(c, z - 0.13, z + 0.13, Y0, YP, f(0.04), 'liso', NEG));
    for (let i = 0; i < N; i++) [m - v * 0.67, m + v * 0.67].forEach(z =>
      pano(c, z - 0.3, z + 0.3, Y0 + i * H + 1.4, Y0 + i * H + 2.1, f(0.05), 'vidrio', VID));
  });

  // Cubierta: placa hundida tras el antepecho, cuartos de maquinas y tanque
  const xc = (X0 + X1) / 2;
  caja(xc - 9.5, xc - 3, YP, 72.6, 3.6, F - 3.6, 'liso', GRI);
  caja(xc - 2.2, xc + 4, YP, 72, 4, F - 4, 'liso', BEI);
  caja(xc + 11, xc + 16, YP, 71.6, 4, F - 4, 'concreto', CON);
}
