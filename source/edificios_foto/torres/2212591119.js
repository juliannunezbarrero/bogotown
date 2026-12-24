export const medidas = { ancho: 42, fondo: 37.5, alto: 17.4 };
export default function edificio({caja, pano, techo, cuad, ventana, baranda, aviso}){
  const LAD = 0xa35d3f, LAD2 = 0x874c35, BLA = 0xc9c7c0, OSC = 0x2f2c2a, VID = 0x50667a, MAR = 0x3a3c3f, PISO = 0x8d8a82, VER = 0x4d7068;
  // Parqueadero de ladrillo con ventanillas y, adelante, la entrada blanca del conjunto
  const HT = 16.2;
  caja(0.2, 41.7, 0, HT, 16.9, 37.4, 'ladrillo', LAD);
  caja(24, 41.7, 0, HT, 13, 16.9, 'ladrillo', LAD);
  caja(2, 40, HT, 17.4, 19, 35.5, 'vidrio', VER);
  // ventanillas: cintas oscuras partidas por muros de ladrillo
  [['izq', 17.5, 36.9, 0.2, -1], ['fondo', 1, 41, 37.4, 1], ['der', 13.6, 36.9, 41.7, 1], ['frente', 0.8, 23.6, 16.9, -1]].forEach(([c, a, b, p, s]) => {
    const n = Math.round((b - a) / 3.4), q = (b - a) / n;
    for (let j = 0; j < 5; j++) pano(c, a, b, 2 + j * 2.8, 3.4 + j * 2.8, p + s * 0.04, 'liso', OSC);
    for (let i = 0; i <= n; i++) pano(c, Math.max(a - 0.1, a + i * q - 1.15), Math.min(b + 0.1, a + i * q + 1.15), 1.9, HT - 1.4, p + s * 0.1, 'ladrillo', LAD);
  });
  // Entrada
  caja(30.5, 38, 0, 7, 0.4, 13, 'liso', BLA);
  caja(38, 40.7, 0, 8.4, 0.2, 13, 'ladrillo', LAD);
  pano('frente', 30.8, 37.7, 0, 1.4, 0.36, 'liso', OSC);
  pano('frente', 31.2, 37.4, 2.7, 4.9, 0.36, 'vidrio', VID);
  pano('izq', 1.2, 9, 2.7, 4.9, 30.46, 'vidrio', VID);
  baranda('frente', 30.6, 38, 7, 0.5, { alto: 1, color: MAR, vidrio: VID });
  ventana('frente', 38.5, 40.3, 1.6, 4, 0.18, { vidrio: VID, marco: MAR });
  aviso('frente', 38.3, 40.5, 5, 5.8, 0.15, 'ARGENTA', { fondo: LAD2, tinta: 0xe0ddd5 });
  // Escaleras y pergola
  for (let i = 0; i < 5; i++) caja(25, 30.4, 0, 0.3 * (i + 1), 8 + i, 13, 'concreto', PISO);
  caja(24.4, 30.4, 3.7, 3.95, 9, 13, 'metal', MAR);
  caja(24.4, 24.6, 0, 3.7, 9, 9.2, 'metal', MAR);
}
