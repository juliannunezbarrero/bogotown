export const medidas = { ancho: 32.7, fondo: 26, alto: 52 };
export default function edificio({caja, pano, ventana, baranda}){
  const LAD = 0x9b583c, LAD2 = 0x7d4630, VID = 0x40505a, CLA = 0x7c8a8f, MAR = 0x2a2725;
  const Y0 = 3.4, H = 3.2, NA = 13, NB = 14, YA = Y0 + NA * H, YB = Y0 + NB * H;
  // Trama: una lámina de vidrio, una franja de muro por piso y pilastras de alto completo.
  const S = { frente: -1, fondo: 1, izq: -1, der: 1 };
  const trama = (c, a0, a1, p, y0, n, h, ante, dintel, col, pil = [], mat = 'ladrillo', vid = VID, colP = col) => {
    const f = d => p + S[c] * d, yt = y0 + n * h;
    pano(c, a0, a1, y0, yt, f(0.03), 'vidrio', vid);
    for (let i = 0; i <= n; i++) pano(c, a0, a1, Math.max(y0, y0 + i * h - dintel), i < n ? y0 + i * h + ante : yt, f(0.11), mat, col);
    pil.forEach(([a, b]) => pano(c, a, b, y0, yt, f(0.17), mat, colP));
  };
  // Dos cuerpos corridos entre sí: el del norte un piso más bajo
  caja(0.2, 10, 0, YA + 0.9, 1, 20, 'ladrillo', LAD);
  caja(10, 31.9, 0, YB + 0.9, 7, 25.8, 'ladrillo', LAD);
  // Balcones corridos: vidrio de piso a techo y antepecho macizo de ladrillo
  const balF = (a, b, p, n) => {
    pano('frente', a, b, Y0, Y0 + n * H, p - 0.03, 'vidrio', VID);
    for (let i = 0; i <= n; i++) caja(a - 0.2, b + 0.2, Y0 + i * H - 0.45, Y0 + i * H + (i < n ? 0.75 : 0.3), p - 1, p, 'ladrillo', LAD);
  };
  balF(3.2, 9.4, 1, NA);
  pano('frente', 5.9, 6.3, Y0, YA, 0.9, 'ladrillo', LAD); pano('frente', 6.3, 8.6, Y0, YA, 0.93, 'vidrio', CLA);
  balF(11.6, 24, 7, NB);
  pano('frente', 15.2, 15.7, Y0, YB, 6.9, 'ladrillo', LAD); pano('frente', 15.7, 20.6, Y0, YB, 6.93, 'vidrio', CLA); pano('frente', 20.6, 21.1, Y0, YB, 6.9, 'ladrillo', LAD);
  trama('frente', 25.6, 27.4, 7, Y0, NB, H, 0.9, 0.5, LAD);
  // Quiebre entre los dos cuerpos y ventana de esquina
  trama('der', 2, 4.8, 10, Y0, NA, H, 0.9, 0.5, LAD, [[4.8, 5.6]]);
  trama('frente', 10.1, 11.2, 7, Y0, NB, H, 0.9, 0.5, LAD2);
  // Costado de la Calle 77: vidriera en la esquina, pila de balcones y columna de ventanas
  trama('frente', 29, 31.9, 7, Y0, NB, H, 0.8, 0.45, LAD);
  trama('der', 7, 10.4, 31.9, Y0, NB, H, 0.8, 0.45, LAD);
  pano('der', 12.8, 15.8, Y0, YB, 31.93, 'vidrio', VID);
  for (let i = 0; i <= NB; i++) caja(31.9, 32.7, Y0 + i * H - 0.45, Y0 + i * H + (i < NB ? 0.75 : 0.3), 12.6, 16, 'ladrillo', LAD);
  trama('der', 18, 20.4, 31.9, Y0, NB, H, 0.9, 0.5, LAD);
  // Norte y fondo
  trama('izq', 3, 5, 0.2, Y0, NA, H, 0.9, 0.5, LAD); trama('izq', 9, 11, 0.2, Y0, NA, H, 0.9, 0.5, LAD); trama('izq', 14.6, 17, 0.2, Y0, NA, H, 0.9, 0.5, LAD);
  trama('fondo', 12.5, 30.5, 25.8, Y0, NB, H, 0.9, 0.5, LAD, [[14.8, 16.4], [18.6, 20.2], [22.6, 24.2], [26.6, 28.2]]);
  trama('fondo', 2.4, 7.6, 20, Y0, NA, H, 0.9, 0.5, LAD, [[4.2, 5.8]]);
  // Primer piso
  [[3.4, 8.8, 1], [12, 16.4, 7], [21.4, 25, 7]].forEach(([a, b, p]) => ventana('frente', a, b, 0.7, 2.8, p, { vidrio: VID, marco: MAR, nx: 3 }));
  ventana('frente', 17.2, 20.6, 0.05, 2.8, 7, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('der', 12.8, 15.8, 0.3, 2.8, 31.9, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('der', 18, 20.4, 0.7, 2.8, 31.9, { vidrio: VID, marco: MAR });
  // Remate: machones y cuartos de ladrillo, terraza con baranda clara
  caja(1, 3.6, YA, YA + 3.4, 2, 7, 'ladrillo', LAD); caja(8, 10.6, YA, YB + 2.4, 8, 13, 'ladrillo', LAD);
  caja(11.2, 13.6, YB, 52, 8, 12, 'ladrillo', LAD); caja(16, 24, YB, YB + 3, 13, 20, 'ladrillo', LAD2);
  pano('frente', 13.6, 31.8, YB + 0.9, YB + 1.7, 7.1, 'vidrio', CLA); pano('der', 7.1, 25.7, YB + 0.9, YB + 1.7, 31.8, 'vidrio', CLA);
}
