export const medidas = { ancho: 22.7, fondo: 20.1, alto: 53.5 };
export default function edificio({caja, pano, ventana}){
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  // Losa o antepecho que sale de la cara, una por piso
  const sale = (c, a0, a1, y0, y1, p, d, col) => {
    const q = p + S[c] * d, u = Math.min(p, q), v = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, u, v, 'liso', col); else caja(u, v, y0, y1, a0, a1, 'liso', col);
  };
  // Columnas de ventanas sueltas: [centro, ancho]
  const vent = (c, p, L, y0, h, n, v, bajo = 0.85, alto = 2.2) => L.forEach(([m, w]) => {
    for (let i = 0; i < n; i++) pano(c, m - w / 2, m + w / 2, y0 + i * h + bajo, y0 + i * h + alto, p + S[c] * 0.08, 'vidrio', v);
  });
  // Pila de balcones: tira de vidrio al fondo y losa con antepecho por piso
  const balcon = (c, a0, a1, p, y0, h, n, d, v, col, ap = 0.75) => {
    pano(c, a0, a1, y0, y0 + h * n, p + S[c] * 0.06, 'vidrio', v);
    for (let i = 0; i < n; i++) sale(c, a0, a1, y0 + i * h - 0.12, y0 + i * h + ap, p, d, col);
  };
  // Gemela de 1177924763 (reflejada de adelante hacia atras)
  const Z = z => 20.1 - z, R = { frente: 'fondo', fondo: 'frente', izq: 'izq', der: 'der' };
  const LAD = 0x9a5b3c, GRI = 0x7f8072, LOS = 0x85837a, VID = 0x5d6b76, OSC = 0x353b41, Y0 = 0.6, H = 2.72, N = 18, YT = Y0 + H * N;
  const vol = (a, b, y, c, d, m, col) => caja(a, b, 0, y, Math.min(Z(c), Z(d)), Math.max(Z(c), Z(d)), m, col);
  // En las caras laterales el tramo tambien se refleja
  const lado = c => c === 'izq' || c === 'der';
  const V = (c, p, L) => vent(R[c], lado(c) ? p : Z(p), L.map(([m, w]) => [lado(c) ? Z(m) : m, w]), Y0, H, N, VID, 0.75, 2.2);
  const G = (c, a, b, p, col = GRI, y = YT) => { const u = lado(c) ? Z(a) : a, v = lado(c) ? Z(b) : b; pano(R[c], Math.min(u, v), Math.max(u, v), 0, y, (lado(c) ? p : Z(p)) + S[R[c]] * 0.05, 'concreto', col); };
  const B = (c, a, b, p, d) => { const u = lado(c) ? Z(a) : a, v = lado(c) ? Z(b) : b; balcon(R[c], Math.min(u, v), Math.max(u, v), lado(c) ? p : Z(p), Y0 + H, H, N - 1, d, OSC, LOS, 0.6); };
  vol(1, 7.8, YT + 1, 1, 8.4, 'ladrillo', LAD);        // ala suroccidental
  vol(0.2, 6.6, YT + 1, 8.4, 19.6, 'ladrillo', LAD);   // ala noroccidental
  vol(6.6, 14, YT + 0.4, 4, 16.4, 'ladrillo', LAD);    // nucleo
  vol(12, 18.7, YT + 1, 0.4, 13, 'ladrillo', LAD);     // ala suroriental
  vol(13.7, 22.5, YT + 3.2, 13.2, 19.8, 'ladrillo', LAD); // ala nororiental, un piso mas alta
  // Norte: tres columnas de ventanas, balcones al centro y machon gris
  V('fondo', 19.8, [[15.2, 1.5], [17.9, 1.5], [20.7, 1.7]]);
  B('fondo', 8.2, 13.6, 16.4, 1.7);
  V('fondo', 19.6, [[5.4, 1.0]]); G('fondo', 2.6, 4.1, 19.6);
  // Oriente: franja gris con ventana angosta, balcones en el entrante y dos columnas
  G('der', 14.6, 16.8, 22.5, GRI, YT + 3.2); V('der', 22.5, [[15.7, 0.8]]);
  B('der', 9.4, 12.8, 18.7, 1.3);
  V('der', 18.7, [[3, 1.4], [6.4, 1.4]]);
  // Sur: dos alas con ventanas, balcones entre ellas y franja gris
  V('frente', 0.4, [[13.6, 1.5], [17, 1.5]]); G('frente', 14.7, 15.8, 0.4);
  B('frente', 8, 11.9, 4, 1.4);
  V('frente', 1, [[3, 1.5], [6.2, 1.2]]);
  // Occidente: columnas de ventanas y franja gris
  V('izq', 0.2, [[10.4, 1.4], [17.4, 1.4]]); G('izq', 12.6, 15.2, 0.2); V('izq', 0.2, [[13.9, 0.8]]);
  V('izq', 1, [[4.6, 1.4]]);
  // Entrada y remate
  { const c = R.fondo, p = Z(16.4);
    ventana(c, 8.6, 11.4, 0.1, 2.7, p, { vidrio: OSC, marco: 0x3a3a38, nx: 3 }); }
  vol(7.6, 13, 53.4, 7, 14, 'concreto', GRI);
}
