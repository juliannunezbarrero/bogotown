export const medidas = { ancho: 40, fondo: 21.2, alto: 53.5 };
export default function edificio({caja, pano, ventana}){
  const LAD = 0x8f6547, GRI = 0x7c7c77, VID = 0x687781, VO = 0x343c42, NEG = 0x2c2d2e, OSC = 0x55575a;
  const Y0 = 3.8, H = 2.95, N = 16, S = { frente: -1, izq: -1, fondo: 1, der: 1 }, yk = k => Y0 + k * H;
  const L = (c, a0, a1, y0, y1, p, d, m, col) => pano(c, a0, a1, y0, y1, p + S[c] * d, m, col);
  const KG = 11;                       // desde aqui los antepechos son grises
  // Franjas corridas: vidrio, antepecho por piso con filo gris, y parales
  const franjas = (c, a0, a1, p, k0, k1, gris = KG, paso = 3) => {
    L(c, a0, a1, yk(k0), yk(k1), p, 0.04, 'vidrio', VID);
    const n = Math.max(1, Math.round((a1 - a0) / paso));
    for (let i = 1; i < n; i++) { const a = a0 + (a1 - a0) * i / n; L(c, a - 0.07, a + 0.07, yk(k0), yk(k1), p, 0.09, 'metal', NEG); }
    for (let k = k0; k < k1; k++) {
      const g = k >= gris;
      L(c, a0, a1, yk(k) - 0.12, yk(k) + 1.02, p, 0.16, g ? 'concreto' : 'ladrillo', g ? GRI : LAD);
      L(c, a0, a1, yk(k) - 0.38, yk(k) - 0.12, p, 0.2, 'concreto', GRI);
    }
  };
  const col = (c, a0, a1, p, k0, k1, ant = 1, din = 0.5) => {
    L(c, a0, a1, yk(k0), yk(k1), p, 0.04, 'vidrio', VID);
    for (let k = k0; k <= k1; k++) L(c, a0, a1, k === k0 ? yk(k) : yk(k) - din, k === k1 ? yk(k) : yk(k) + ant, p, 0.12, 'ladrillo', LAD);
  };
  const X0 = 3.5, X1 = 36.8, KI = 9, KD = 7;
  // Alas laterales mas bajas
  caja(0.1, X0, 0, yk(KI), 2.6, 21.1, 'ladrillo', LAD);
  caja(X1, 40, 0, yk(KD), 2.3, 21.1, 'ladrillo', LAD);
  // Torre en dos mitades, con la izquierda escalonada arriba
  caja(X0, X1, 0, yk(14), 0.5, 21.1, 'ladrillo', LAD);
  caja(8, X1 - 1.2, yk(14), yk(N), 2, 19.5, 'concreto', GRI);
  // Frente: antepechos con vuelo, partidos por la junta del centro
  const M0 = 21.4, M1 = 22.2;
  for (const [a, b, z] of [[X0, M0, 0.5], [M1, X1 - 0.5, 0.5]]) {
    L('frente', a, b, yk(0), yk(14), z, 0.04, 'vidrio', VID);
    const n = Math.round((b - a) / 2.9);
    for (let i = 1; i < n; i++) { const x = a + (b - a) * i / n; L('frente', x - 0.08, x + 0.08, yk(0), yk(14), z, 0.1, 'metal', NEG); }
    for (let k = 0; k < 14; k++) {
      const g = k >= KG;
      caja(a, b, yk(k) - 0.12, yk(k) + 1, 0, z, g ? 'concreto' : 'ladrillo', g ? GRI : LAD);
      pano('frente', a, b, yk(k) - 0.4, yk(k) - 0.12, 0.06, 'concreto', GRI);
    }
  }
  // Terrazas abiertas salteadas en los primeros pisos
  for (const [a, b, k] of [[9.5, 15, 1], [9.5, 15, 2], [23, 27, 1], [23, 27, 3], [15, 21, 0]]) pano('frente', a, b, yk(k) + 1, yk(k + 1) - 0.4, 0.36, 'liso', VO);
  caja(M0, M1, 0, yk(14), 0.2, 0.5, 'concreto', OSC);
  caja(X1 - 0.5, X1, 0, yk(14) + 0.4, 0, 0.5, 'ladrillo', LAD);
  caja(X0 - 0.1, X0 + 0.7, 0, yk(11), -0.1, 0.5, 'ladrillo', LAD);
  franjas('frente', 0.4, X0 - 0.1, 2.6, 0, KI, 7);
  franjas('frente', X1 + 0.1, 39.7, 2.3, 0, KD, 5);

  // Costados
  col('der', 4.6, 7.2, 40, 0, KD); franjas('der', 9, 14.5, 40, 0, KD, 5); col('der', 16.4, 19, 40, 0, KD);
  col('der', 3, 3.9, X1, KD, 14, 1.4); col('der', 7.6, 8.4, X1, KD, 14, 1.4);
  franjas('der', 12, 19.6, X1, KD, 14, KG, 2.5);
  col('izq', 5, 7.4, 0.1, 0, KI); franjas('izq', 9.5, 15, 0.1, 0, KI, 7); col('izq', 17, 19.4, 0.1, 0, KI);
  franjas('izq', 1.4, 7, X0, KI, 14, KG); col('izq', 10, 11, X0, KI, 14, 1.4); franjas('izq', 13, 19.5, X0, KI, 14, KG);
  // Espalda: franjas con punto fijo ciego al centro
  franjas('fondo', X0 + 0.6, 16.6, 21.1, 0, 14); franjas('fondo', 23.6, X1 - 0.6, 21.1, 0, 14);
  col('fondo', 19.4, 20.8, 21.1, 0, 14, 1.3);
  col('fondo', 1, 2.8, 21.1, 0, KI); col('fondo', 37.6, 39.2, 21.1, 0, KD);

  // Ultimos pisos grises retirados, alero y cuarto de maquinas
  for (const [c, a, b, p] of [['frente', 8.4, 35.2, 2], ['fondo', 8.4, 35.2, 19.5], ['izq', 2.4, 19, 8], ['der', 2.4, 19, X1 - 1.2]]) {
    L(c, a, b, yk(14) + 0.2, yk(N) - 0.4, p, 0.05, 'vidrio', VID);
    L(c, a, b, yk(15) - 0.45, yk(15) + 0.7, p, 0.15, 'concreto', GRI);
  }
  caja(7.4, X1 - 0.7, yk(N) - 0.35, yk(N), 1.2, 20, 'concreto', OSC);
  caja(17, 27, yk(N), 53.5, 7, 15, 'concreto', GRI);
  pano('der', 2.4, 21, yk(KD), yk(KD) + 0.9, 39.9, 'metal', NEG);

  // Primer piso: ladrillo, porteria honda a la izquierda y vanos oscuros
  L('frente', M1, X1, 0, Y0 - 0.4, 0.5, 0.05, 'concreto', OSC);
  caja(4.2, 8.4, 0, Y0 - 0.4, 0, 0.5, 'ladrillo', LAD);
  ventana('frente', 8.8, 14.6, 0.08, 3.3, 0.45, { vidrio: VO, marco: NEG, nx: 4 });
  caja(14.9, 16.6, 0, Y0 - 0.3, -0.2, 0.5, 'concreto', GRI);
  for (const [a, b] of [[17, 21], [23, 28.5], [29.5, 35.5]]) ventana('frente', a, b, 0.7, 3.1, 0.44, { vidrio: VO, marco: NEG, nx: 3 });
  ventana('frente', 37.2, 39.6, 0.05, 2.6, 2.3, { vidrio: VO, marco: NEG, nx: 5 });
}
