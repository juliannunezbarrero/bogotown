// Portería y zona comunal de dos pisos de la torre de la Calle 170 7-65.
export const medidas = { ancho: 29.3, fondo: 12.7, alto: 8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIE = 0xa58a68, OSC = 0x2f3134, VID = 0x3c484f, CAF = 0x6b4a36;
  caja(10.8, 28.4, 0, 7.4, 0.2, 10, 'concreto', PIE); caja(1.2, 10.8, 0, 7.4, 0.2, 12.5, 'concreto', PIE);
  caja(0, 1.2, 0, 7.4, 10.3, 12.5, 'concreto', PIE);
  caja(28.4, 29.2, 0, 8.6, 0.2, 1.8, 'liso', CAF);
  caja(1, 28.6, 7.4, 7.8, 0, 10.2, 'liso', 0x8b7355);
  [0.9, 4.4].forEach(y => {
    for (let i = 0; i < 7; i++) {
      pano('frente', 2.2 + i * 3.7, 5 + i * 3.7, y, y + 2.1, 0.12, 'vidrio', VID);
      pano('frente', 3.5 + i * 3.7, 3.65 + i * 3.7, y, y + 2.1, 0.02, 'metal', OSC);
    }
    pano('der', 2.4, 9.4, y, y + 2.1, 28.5, 'vidrio', VID);
    [4.6, 7].forEach(z => pano('der', z, z + 0.2, y, y + 2.1, 28.6, 'liso', OSC));
    pano('fondo', 12, 27, y, y + 2.1, 10.1, 'vidrio', VID);
    [16, 20, 24].forEach(x => pano('fondo', x, x + 0.4, y, y + 2.1, 10.2, 'concreto', PIE));
  });
}
