// Torres de la Calle 171 con Carrera 8 (26 pisos): torre completa, dos barras y punto fijo al centro. Mismo diseño en las nueve fichas.
export const medidas = { ancho: 16.9, fondo: 36.3, alto: 69.2 };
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

  const X0 = 0.6, X1 = 16.3, C0 = 7.7, C1 = 9.3;
  caja(X0, C0, 0, H + 1.0, 0.3, 33.5, 'concreto', CRE);
  caja(C1, X1, 0, H + 1.0, 2.4, 36.1, 'concreto', CRE);
  caja(C0, C1, 0, H + 0.6, 2.7, 33.2, 'liso', HUE);
  rendija('frente', C0, C1, 2.7); rendija('fondo', C0, C1, 33.2);
  fachada('izq', 0.3, 33.5, X0, 1);
  fachada('der', 2.4, 36.1, X1, 3);
  pano('frente', X0, X0 + 1.1, 0, H + 1, 0.24, 'liso', CAF); pano('frente', X1 - 1.1, X1, 0, H + 1, 2.34, 'liso', CAF);
  pano('fondo', X0, X0 + 1.1, 0, H + 1, 33.56, 'liso', CAF); pano('fondo', X1 - 1.1, X1, 0, H + 1, 36.16, 'liso', CAF);
  techo(X0 + 0.4, C0, 0.7, 33.1, H + 1.06, 'concreto', PIS); techo(C1, X1 - 0.4, 2.8, 35.7, H + 1.06, 'concreto', PIS);
  caja(5, 12, H, H + 2.6, 14, 22, 'concreto', CRE2);
}
