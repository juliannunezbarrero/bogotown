export const medidas = { ancho: 33.5, fondo: 31.6, alto: 50.2 };
export default function edificio({caja, pano, ventana, aviso}){
  const LAD = 0x9f7f5e, LAD2 = 0x6b4f40, GRI = 0x878a89, VID = 0x465660, BAR = 0x74878c, MAR = 0x272727, PIE = 0x7a6455;
  const Y0 = 3.8, H = 3.2, N = 10, M = 4, Y1 = Y0 + N * H, Y2 = Y1 + M * H;
  const S = { frente: -1, fondo: 1, izq: -1, der: 1 };
  // Cuerpo bajo con la esquina oriental abierta, barra posterior, torre alta retrocedida y ala de dos pisos
  caja(4.6, 25, 0, Y1 + 0.5, 0.8, 21, 'ladrillo', LAD);
  caja(0.8, 15.8, 0, Y1 + 0.5, 4.6, 31.4, 'ladrillo', LAD);
  caja(2, 24, Y1, Y2 + 0.7, 2.6, 20.4, 'ladrillo', LAD);
  caja(25, 33.4, 0, 7.4, 0.8, 19.6, 'ladrillo', LAD);
  // Columna de ventanas: cada una en un paño, con marco oscuro detrás
  const col = (c, a, b, p, y0, n, alto = 1.7, ante = 0.9) => {
    for (let i = 0; i < n; i++) {
      pano(c, a, b, y0 + i * H + ante, y0 + i * H + ante + alto, p + S[c] * 0.05, 'metal', MAR);
      pano(c, a + 0.14, b - 0.14, y0 + i * H + ante + 0.14, y0 + i * H + ante + alto - 0.14, p + S[c] * 0.1, 'vidrio', VID);
    }
  };
  // Pila de balcones: muro oscuro y vidrio de alto completo, losa gris por piso y baranda de vidrio
  const bal = (c, a, b, p, y0, n, sale) => {
    const f = d => p + S[c] * d;
    pano(c, a, b, y0, y0 + n * H, f(0.03), 'ladrillo', LAD2);
    pano(c, a + 0.35, b - 0.35, y0, y0 + n * H - 0.4, f(0.09), 'vidrio', VID);
    for (let i = 0; i < n; i++) {
      const y = y0 + i * H, q = [f(0), f(sale)].sort((x, z) => x - z);
      if (S[c] && (c === 'frente' || c === 'fondo')) caja(a, b, y - 0.45, y + 0.2, q[0], q[1], 'liso', GRI);
      else caja(q[0], q[1], y - 0.45, y + 0.2, a, b, 'liso', GRI);
      pano(c, a, b, y + 0.2, y + 1.05, f(sale - 0.03), 'vidrio', BAR);
    }
  };
  // Frente (Calle 110A)
  col('frente', 5.6, 9.1, 0.8, Y0, N, 1.9); col('frente', 10.5, 12.2, 0.8, Y0, N); col('frente', 21.8, 23.7, 0.8, Y0, N);
  bal('frente', 13.2, 20.6, 0.8, Y0, N, 0.8);
  col('frente', 5.6, 9.1, 2.6, Y1, M, 1.9); col('frente', 10.5, 12.2, 2.6, Y1, M); bal('frente', 13.2, 20.6, 2.6, Y1, M, 0.8);
  // Balcones de la esquina abierta
  pano('izq', 1, 4.6, Y0, Y1, 4.55, 'vidrio', VID); pano('frente', 1, 4.6, Y0, Y1, 4.55, 'vidrio', VID);
  for (let i = 0; i <= N; i++) {
    const y = Y0 + i * H;
    caja(0.1, 4.6, y - 0.45, y + 0.2, 0.1, 4.6, 'liso', GRI);
    if (i < N) { pano('frente', 0.1, 4.6, y + 0.2, y + 1.05, 0.13, 'vidrio', BAR); pano('izq', 0.1, 4.6, y + 0.2, y + 1.05, 0.13, 'vidrio', BAR); }
  }
  // Oriente
  col('izq', 6.4, 8.4, 0.8, Y0, N); col('izq', 10.6, 11.4, 0.8, Y0, N, 0.8, 1.6); col('izq', 13.4, 15.4, 0.8, Y0, N);
  bal('izq', 16.6, 20.3, 0.8, Y0, N, 0.7); col('izq', 21, 22.4, 0.8, Y0, N); bal('izq', 23.2, 27.2, 0.8, Y0, N, 0.7); col('izq', 28.6, 30.4, 0.8, Y0, N);
  bal('izq', 3.4, 7.4, 2, Y1, M, 0.8); col('izq', 9.4, 11.2, 2, Y1, M); col('izq', 15.4, 18.8, 2, Y1, M, 1.9);
  // Occidente
  col('der', 5.8, 6.6, 25, Y0, N, 0.8, 1.6); bal('der', 8.6, 11.8, 25, Y0 + H, N - 1, 0.3);
  col('der', 13.8, 15.6, 25, Y0, N); col('der', 17.4, 19.2, 25, Y0, N);
  col('der', 5.8, 6.6, 24, Y1, M, 0.8, 1.6); bal('der', 8.6, 11.8, 24, Y1, M, 0.3); col('der', 13.8, 15.6, 24, Y1, M); col('der', 17.2, 19, 24, Y1, M);
  // Fondo
  col('fondo', 2.4, 4.4, 31.4, Y0, N); col('fondo', 11.6, 13.6, 31.4, Y0, N); bal('fondo', 5.8, 10, 31.4, Y0, N, 0.2);
  col('fondo', 18, 20.4, 21, Y0, N); col('fondo', 5, 7, 20.4, Y1, M); col('fondo', 18, 20.4, 20.4, Y1, M);
  // Baranda de vidrio de las terrazas del retroceso
  pano('frente', 4.6, 25, Y1 + 0.5, Y1 + 1.4, 0.9, 'vidrio', BAR); pano('izq', 4.6, 31.4, Y1 + 0.5, Y1 + 1.4, 0.9, 'vidrio', BAR);
  // Primer piso en piedra y ala baja con garaje
  pano('frente', 4.6, 25, 0, Y0 - 0.5, 0.72, 'concreto', PIE);
  ventana('frente', 11.6, 16.4, 0.4, 3.1, 0.7, { vidrio: VID, marco: MAR, nx: 4 });
  ventana('frente', 19.6, 21.2, 0.05, 2.9, 0.7, { vidrio: VID, marco: MAR });
  pano('frente', 5.4, 9.4, 0.05, 3, 0.68, 'liso', LAD2);
  caja(1, 4.6, 0, Y0 - 0.45, 1, 4.6, 'liso', LAD2);
  pano('frente', 24.8, 25.4, 0, 7.4, 0.74, 'liso', GRI);
  pano('frente', 26, 33.2, 0.05, 2.8, 0.74, 'metal', MAR);
  ventana('frente', 26.4, 29.2, 3.9, 6.4, 0.8, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('frente', 30.4, 32.4, 4.6, 6.4, 0.8, { vidrio: VID, marco: MAR });
  // Cubierta
  caja(9, 17, Y2, 50.2, 9, 15, 'ladrillo', LAD2);
}
