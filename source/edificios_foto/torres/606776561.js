export const medidas = { ancho: 36.1, fondo: 29.9, alto: 50.8 };
export default function edificio({caja, pano, ventana, baranda}){
  const LAD = 0x9a7c55, GRI = 0x4d5154, NEG = 0x222325, BEI = 0x98937f, VID = 0x5b6b77, VO = 0x333c43, MAD = 0x5e3d2a;
  const Y0 = 6.7, H = 2.95, N = 14, S = { frente: -1, izq: -1, fondo: 1, der: 1 }, yk = k => Y0 + k * H;
  const L = (c, a0, a1, y0, y1, p, d, m, col) => pano(c, a0, a1, y0, y1, p + S[c] * d, m, col);
  const col = (c, a0, a1, p, k0, k1, muro = LAD, mat = 'ladrillo', ant = 0.9, din = 0.5) => {
    L(c, a0, a1, yk(k0), yk(k1), p, 0.04, 'vidrio', VID);
    for (let k = k0; k <= k1; k++) L(c, a0, a1, k === k0 ? yk(k) : yk(k) - din, k === k1 ? yk(k) : yk(k) + ant, p, 0.12, mat, muro);
  };
  // Escalones: ladrillo ocre a los lados, cada uno mas angosto
  const Z = 1.8, K1 = 6, K2 = 11;
  caja(0, 36.1, 0, 3.3, 3.2, 29.9, 'concreto', GRI);
  caja(0.5, 35.6, 3.3, Y0, 2.6, 29.4, 'concreto', GRI);
  caja(0, 6.1, Y0 - 0.6, yk(K1), Z, 28.4, 'ladrillo', LAD);
  caja(28.4, 36.1, Y0 - 0.6, yk(K1), Z, 28.4, 'ladrillo', LAD);
  caja(6.1, 28.4, Y0 - 0.6, yk(K2), 2.4, 28.4, 'concreto', GRI);
  caja(3, 6.1, yk(K1), yk(K2), Z + 0.3, 26.5, 'ladrillo', LAD);
  caja(28.4, 32, yk(K1), yk(K2), Z + 0.3, 26.5, 'ladrillo', LAD);
  caja(6.1, 28, yk(K2), yk(N), 3, 25, 'ladrillo', LAD);

  // Frente: vidrio corrido detras de los balcones, con machones grises
  pano('frente', 6.1, 28.4, Y0, yk(K2), 2.35, 'vidrio', VO);
  for (const [a, b] of [[6.1, 6.7], [11.6, 12.6], [17.2, 18.2], [22.4, 23.4], [27.8, 28.4]]) pano('frente', a, b, Y0, yk(K2), 2.27, 'concreto', GRI);
  // Primer balcon: antepecho claro de lado a lado
  caja(6.1, 28.4, Y0 - 0.35, Y0 + 0.55, 0.1, 2.4, 'concreto', BEI);
  for (let k = 1; k <= K2; k++) {
    const y = yk(k);
    caja(6.1, 28.4, y - 0.3, y, 0.9, 2.4, 'liso', NEG);
    caja(9, 17.5, y - 0.3, y + 0.62, 0.1, 0.9, 'concreto', BEI);
    if (k < K2) {
      pano('frente', 17.5, 28.4, y + 0.2, y + 1, 0.92, 'metal', NEG);
      pano('frente', 6.1, 9, y + 0.3, y + 1, 0.92, 'metal', NEG);
    }
  }
  // Pisos altos: franjas ocres a la izquierda y negras a la derecha
  L('frente', 6.5, 27.6, yk(K2) + 0.2, yk(N) - 0.3, 3, 0.05, 'vidrio', VO);
  for (let k = K2; k <= N; k++) {
    caja(6.1, 17.5, yk(k) - 0.35, yk(k) + 0.6, 2, 3, 'ladrillo', LAD);
    caja(17.5, 28, yk(k) - 0.35, yk(k) + (k < N ? 0.6 : 0.1), 2.4, 3, 'liso', NEG);
  }

  // Costados: esquina ciega, rendija, ventanas con entrepano oscuro
  for (const [c, p, q, r] of [['izq', 0, 3, 6.1], ['der', 36.1, 32, 28]]) {
    col(c, 4.6, 5.1, p, 0, K1, LAD, 'ladrillo', 0.7, 0.9);
    for (const [a, b] of [[7.5, 10.5], [13.5, 16.5], [19, 22], [24.4, 26.8]]) col(c, a, b, p, 0, K1);
    // Terraza cubierta grande en el segundo cuerpo
    L(c, 6, 13, yk(8), yk(10) - 0.4, q, 0.05, 'liso', NEG);
    L(c, 6, 13, yk(8) + 0.1, yk(8) + 1.1, q, 0.12, 'vidrio', VO);
    L(c, 6, 13, yk(9) - 0.4, yk(9) + 0.9, q, 0.12, 'metal', GRI);
    col(c, 6.5, 12.5, q, 6, 8);
    col(c, 15, 18, q, 6, K2); col(c, 20.5, 24.5, q, 6, K2);
    // Arriba, franjas corridas de vidrio y panel oscuro
    L(c, 5, 24, yk(K2) + 0.3, yk(N) - 0.3, r, 0.04, 'vidrio', VID);
    for (let k = K2; k <= N; k++) L(c, 3, 25, yk(k) - 0.4, k === N ? yk(k) + 0.3 : yk(k) + 0.95, r, 0.13, 'ladrillo', LAD);
    for (const a of [8.5, 14.5, 20]) L(c, a, a + 1.4, yk(K2) + 0.9, yk(N) - 0.3, r, 0.09, 'liso', GRI);
  }
  // Espalda
  for (const [a, b] of [[1.6, 4.4], [31, 34]]) col('fondo', a, b, 28.4, 0, K1);
  L('fondo', 7, 27.5, Y0, yk(K2), 28.4, 0.04, 'vidrio', VO);
  for (let k = 0; k <= K2; k++) L('fondo', 6.1, 28.4, yk(k) - 0.5, yk(k) + 0.8, 28.4, 0.14, 'ladrillo', LAD);
  for (const a of [6.1, 12.4, 16.6, 21, 26.9]) L('fondo', a, a + 1.5, Y0, yk(K2), 28.4, 0.2, 'concreto', GRI);
  L('fondo', 7.5, 26.5, yk(K2) + 0.3, yk(N) - 0.3, 25, 0.04, 'vidrio', VID);
  for (let k = K2; k <= N; k++) L('fondo', 6.1, 28, yk(k) - 0.4, yk(k) + (k < N ? 0.9 : 0.2), 25, 0.13, 'ladrillo', LAD);

  // Terrazas y cubierta
  for (const [a, b, z, k] of [[0.1, 3, Z + 0.1, K1], [32, 36, Z + 0.1, K1]]) pano('frente', a, b, yk(k), yk(k) + 0.6, z, 'metal', NEG);
  caja(12, 22, yk(N), 50.8, 9, 19, 'concreto', GRI);

  // Primer piso: portico gris, entrada alta con madera, balcon de matas y cuerpos bajos de ladrillo
  caja(0, 6.5, 2.9, 5.2, 0.4, 3.2, 'ladrillo', LAD);
  caja(29.4, 36.1, 2.9, 5.2, 0.4, 3.2, 'ladrillo', LAD);
  for (const [a, b] of [[6.7, 7.5], [13.2, 14.2], [20.8, 22], [28.2, 29.2]]) caja(a, b, 0, Y0 - 0.3, 0.8, 2.6, 'concreto', GRI);
  ventana('frente', 14.4, 16.4, 0.1, 6, 2.5, { vidrio: VID, marco: NEG, ny: 3 });
  caja(16.4, 18.4, 0, 6.1, 2, 2.6, 'liso', MAD);
  ventana('frente', 18.4, 20.6, 0.1, 6, 2.5, { vidrio: VID, marco: NEG, ny: 3 });
  for (const [a, b] of [[7.5, 13.2], [22, 28.2]]) {
    ventana('frente', a + 0.2, b - 0.2, 0.3, 2.9, 3.15, { vidrio: VO, marco: NEG, nx: 4 });
    ventana('frente', a + 0.2, b - 0.2, 3.6, 6, 2.55, { vidrio: VID, marco: NEG, nx: 3 });
    caja(a, b, 3, 3.35, 1, 3.2, 'concreto', GRI);
    baranda('frente', a, b, 3.35, 1.05, { color: NEG, cada: 1 });
  }
}
