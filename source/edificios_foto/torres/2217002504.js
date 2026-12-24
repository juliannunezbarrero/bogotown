// Torres de la Calle 171 con Carrera 8 (26 pisos): media barra oriental, con el punto fijo que la une a su hermana. Mismo diseño en las nueve fichas.
export const medidas = { ancho: 33.9, fondo: 9.1, alto: 69.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const N = 26, B = 2.8, P = 2.55, H = B + (N - 1) * P;      // 66,55 m a la placa de cubierta
  const CRE = 0xa1967f, CRE2 = 0x968b76, CAF = 0x4a3a35, LAD = 0x8f5a47, HUE = 0x332c2a, PIS = 0x77736a;
  const VID = [0x55646c, 0x7f8b8f, 0x46545d, 0x6b7a81];
  const signo = { frente: -1, izq: -1, fondo: 1, der: 1 };
  // parches crema de cada módulo: [módulo, piso inicial, piso final]
  const PAR = [[11, 16], [3, 8], [16, 21], [6, 12]];

  // cara de apartamentos: cuatro módulos con antepechos de ladrillo entre franjas cafés
  function fachada(cara, a0, a1, p, k) {
    const s = signo[cara], q = d => p + s * d, e = 1.3, caf = 0.9;
    const w = (a1 - a0 - 2 * e - 5 * caf) / 4;
    for (let m = 0; m < 5; m++) {                              // franjas cafés de piso a techo
      const x = a0 + e + m * (w + caf);
      pano(cara, x, x + caf, 0, H + (m % 2 ? 0.6 : 1.1), q(0.3), 'liso', CAF);
      if (m % 2 === 0) for (const [c, u] of cara === 'frente' || cara === 'fondo' ? [['izq', x], ['der', x + caf]] : [['frente', x], ['fondo', x + caf]])
        pano(c, Math.min(p, q(0.3)), Math.max(p, q(0.3)), 0, H + 1.1, u, 'liso', CAF);
    }
    for (let m = 0; m < 4; m++) {
      const x = a0 + e + caf + m * (w + caf), x1 = x + w, n = 3, pi = 0.65, v = (w - (n + 1) * pi) / n;
      const [f0, f1] = PAR[(m + k) % 4];
      pano(cara, x, x1, 1, H - 0.3, q(0.05), 'vidrio', VID[(m + k) % 4]);
      for (let f = 0; f <= N; f++) {                           // antepecho de lado a lado
        const y0 = f ? B + (f - 1) * P - 0.45 : 0, y1 = f === N ? H + 0.6 : f ? y0 + 1.35 : 1;
        const crema = f >= f0 && f < f1;
        pano(cara, x, x1, y0, y1, q(0.13), crema ? 'concreto' : 'ladrillo', crema ? CRE : LAD);
      }
      const ya = B + (f0 - 1) * P - 0.45, yb = B + (f1 - 1) * P - 0.45;
      for (let i = 0; i <= n; i++) {                           // machones entre ventanas
        const u = x + i * (v + pi);
        pano(cara, u, u + pi, 0, ya, q(0.2), 'ladrillo', LAD);
        pano(cara, u, u + pi, ya, yb, q(0.2), 'concreto', CRE);
        pano(cara, u, u + pi, yb, H + 0.6, q(0.2), 'ladrillo', LAD);
      }
      // marco café saliente que remata el parche
      const h = cara === 'frente' || cara === 'fondo';
      const z0 = Math.min(p, q(0.5)), z1 = Math.max(p, q(0.5));
      if (h) caja(x - 0.3, x1 + 0.3, yb, yb + 1.1, z0, z1, 'liso', CAF); else caja(z0, z1, yb, yb + 1.1, x - 0.3, x1 + 0.3, 'liso', CAF);
    }
  }
  // culata ciega con la rendija de los puntos fijos: hueco oscuro y un antepecho café por piso
  function rendija(cara, a0, a1, p) {
    const s = signo[cara];
    pano(cara, a0, a1, 0, H, p + s * 0.05, 'vidrio', HUE);
    for (let f = 0; f < N; f++) { const y = f ? B + (f - 1) * P : 0; pano(cara, a0, a1, y, y + 1.15, p + s * 0.14, 'liso', 0x5b4a43); }
  }
  // cara interior de la media torre: muro crema con pocas columnas de ventanas
  function interior(cara, cols, p) {
    const s = signo[cara];
    cols.forEach(([a0, a1], i) => {
      pano(cara, a0, a1, 1, H - 0.4, p + s * 0.05, 'vidrio', VID[i % 4]);
      for (let f = 0; f < N; f++) { const y = B + (f - 1) * P - 0.45; pano(cara, a0, a1, f ? y : 0.9, f ? y + 1.35 : 1.05, p + s * 0.13, 'concreto', CRE2); }
    });
  }
  caja(0.2, 33.7, 0, H + 1.0, 4.2, 8.2, 'concreto', CRE);
  caja(0.2, 5, 0, H + 1.0, 0.46, 4.2, 'concreto', CRE);
  caja(29, 33.7, 0, H + 1.0, 1.14, 4.2, 'concreto', CRE);
  // punto fijo entre las dos medias torres, hundido, con la rendija a la vista en cada culata
  caja(3.7, 5, 0, H + 0.6, -0.74, 0.46, 'liso', HUE);
  caja(29, 33.3, 0, H + 0.6, -0.06, 1.14, 'liso', HUE);
  rendija('izq', -0.74, 0.46, 3.7); rendija('der', -0.06, 1.14, 33.3);
  fachada('fondo', 0.2, 33.7, 8.2, 1);
  interior('frente', [[6.5, 7.9], [10.5, 11.9], [15, 19], [22, 23.4], [26, 27.4]], 4.2);
  techo(0.60, 33.30, 4.60, 7.80, H + 1.06, 'concreto', PIS);
  caja(14, 20, H, H + 2.6, 5.0, 7.4, 'concreto', CRE2);
}
