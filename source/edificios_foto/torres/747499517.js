export const medidas = { ancho: 56.4, fondo: 29, alto: 47.5 };
export default function edificio({caja, pano, cuad, ventana}){
  const LAD = 0x75624f, LOS = 0x858070, VID = 0x65747e, VO = 0x272e33, MAR = 0x2b2e30, BAR = 0x82939c, BLA = 0xa5a197, PIE = 0x35363a;
  const Y0 = 4.4, H = 3.1, N = 12, S = { frente: -1, izq: -1, fondo: 1, der: 1 }, yk = k => Y0 + k * H, YT = yk(N);
  const L = (c, a0, a1, y0, y1, p, d, m, col) => pano(c, a0, a1, y0, y1, p + S[c] * d, m, col);
  // Cortina: vidrio corrido, losa de concreto saliente por piso y parales
  const cortina = (c, a0, a1, p, k0, k1, paso = 1.6) => {
    L(c, a0, a1, yk(k0), yk(k1), p, 0.04, 'vidrio', VID);
    const n = Math.round((a1 - a0) / paso);
    for (let i = 1; i < n; i++) { const a = a0 + (a1 - a0) * i / n; L(c, a - 0.05, a + 0.05, yk(k0), yk(k1), p, 0.12, 'metal', MAR); }
  };
  const losas = (c, a0, a1, p, k0, k1, sale = 0.45) => {
    for (let k = k0; k <= k1; k++) {
      const y = yk(k), q = p + S[c] * sale, z0 = Math.min(p, q), z1 = Math.max(p, q);
      if (c === 'frente' || c === 'fondo') caja(a0, a1, y - 0.42, y, z0, z1, 'concreto', LOS);
      else caja(z0, z1, y - 0.42, y, a0, a1, 'concreto', LOS);
    }
  };
  // Volumenes: ala baja a la izquierda y torre entre dos muros de ladrillo
  const XB = 4.6, KB = 6;
  caja(0.1, XB, 0, yk(KB), 0.6, 28.4, 'concreto', LOS);
  caja(XB + 0.1, 39.95, 0, YT, 0.6, 28.4, 'concreto', LOS);
  caja(0, 0.9, 0, yk(KB) + 1.1, 0, 29, 'ladrillo', LAD);
  caja(XB, XB + 0.9, 0, YT + 1.2, 0, 29, 'ladrillo', LAD);
  caja(39.1, 40, 0, YT + 1.2, 0, 13, 'ladrillo', LAD);

  // Frente
  cortina('frente', 0.9, XB, 0.6, 0, KB); losas('frente', 0.9, XB, 0.6, 0, KB);
  cortina('frente', XB + 0.9, 39.1, 0.6, 0, N); losas('frente', XB + 0.9, 39.1, 0.6, 0, N);
  // Terrazas hundidas: vano oscuro con antepecho de vidrio, en dos columnas y salteadas arriba
  const terraza = (a0, a1, k) => {
    pano('frente', a0, a1, yk(k), yk(k + 1) - 0.42, 0.44, 'liso', VO);
    pano('frente', a0, a1, yk(k), yk(k) + 1.05, 0.3, 'vidrio', BAR);
  };
  for (const k of [1, 2, 3, 4, 5, 7]) terraza(XB + 0.9, 9.6, k);
  for (const k of [0, 1, 2, 3, 4, 5, 6, 8, 9]) terraza(18, 23, k);
  // Espalda: torre de vidrio al norte, nucleo de ladrillo con tiras claras y vidrio al sur
  cortina('fondo', 0.9, XB, 28.4, 0, KB); losas('fondo', 0.9, XB, 28.4, 0, KB);
  cortina('fondo', XB + 0.9, 14, 28.4, 0, N); losas('fondo', XB + 0.9, 14, 28.4, 0, N);
  cortina('fondo', 28, 40, 28.4, 0, N); losas('fondo', 28, 40, 28.4, 0, N);
  caja(14, 28, 0, 47.5, 16, 28.9, 'ladrillo', LAD);
  L('fondo', 17, 26, Y0, 46.2, 28.9, 0.04, 'vidrio', VO);
  for (let i = 0; i <= 6; i++) L('fondo', 17 + i * 1.5 - 0.28, 17 + i * 1.5 + 0.28, Y0, 46.2, 28.9, 0.16, 'concreto', BLA);
  for (let k = 1; yk(k) < 46; k++) L('fondo', 17, 26, yk(k) - 0.5, yk(k) + 0.2, 28.9, 0.1, 'concreto', BLA);

  // Costado norte: muro ciego de ladrillo y balcones triangulares que vuelan hacia la Calle 93
  cortina('der', 13, 28.4, 39.95, 0, N, 2.6);
  for (let k = 0; k <= N; k++) {
    const y = yk(k), A = [40, 13], B = [54.6, 28.4], C = [40, 28.4], P = (q, h) => [q[0], y + h, q[1]];
    cuad(P(A, 0), P(B, 0), P(C, 0), P(C, 0), 'concreto', LOS);
    cuad(P(A, -0.4), P(B, -0.4), P(C, -0.4), P(C, -0.4), 'concreto', LOS);
    cuad(P(A, -0.4), P(B, -0.4), P(B, 0), P(A, 0), 'concreto', LOS);
    cuad(P(C, -0.4), P(B, -0.4), P(B, 0), P(C, 0), 'concreto', LOS);
    if (k < N) {
      const a = [40.2, 13.6], b = [53.8, 27.9];
      cuad(P(a, 0), P(b, 0), P(b, 1.05), P(a, 1.05), 'vidrio', BAR);
      cuad([40, y, 28.1], [b[0], y, 28.1], [b[0], y + 1.05, 28.1], [40, y + 1.05, 28.1], 'vidrio', BAR);
    }
  }
  // Apoyo de los balcones sobre el zocalo
  caja(40, 48, 0, Y0 - 0.4, 22, 28.4, 'concreto', PIE);

  // Remate: cubo de vidrio retirado y antepecho
  caja(28, 38.5, YT, YT + 3.2, 14, 27, 'vidrio', VID);
  caja(27.8, 38.7, YT + 3.2, YT + 3.5, 13.8, 27.2, 'metal', MAR);
  pano('frente', XB + 0.9, 39.1, YT, YT + 1, 0.4, 'vidrio', BAR);
  caja(8, 14, YT, YT + 2.6, 12, 24, 'liso', LOS);

  // Primer piso: vestibulo oscuro con marquesina
  for (const [a, b] of [[0.9, XB], [XB + 0.9, 14], [14.4, 24], [24.4, 31], [35, 39.1]]) ventana('frente', a, b, 0.5, 3.8, 0.55, { vidrio: VO, marco: MAR, nx: Math.round((b - a) / 1.6) });
  L('frente', XB + 0.9, 39.1, 0, 0.5, 0.6, 0.1, 'concreto', PIE);
  ventana('frente', 31.4, 34.6, 0.05, 3.4, 0.55, { vidrio: VO, marco: MAR, nx: 2 });
  caja(30.4, 35.6, 3.3, 3.6, -1.4, 0.6, 'metal', MAR);
  for (const x of [30.5, 35.3]) caja(x, x + 0.2, 0, 3.3, -1.35, -1.15, 'metal', MAR);
}
