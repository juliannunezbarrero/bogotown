export const medidas = { ancho: 52.7, fondo: 21.6, alto: 7.8 };
export default function edificio({caja, pano, techo, cuad, ventana, baranda, aviso}){
  const LAD = 0x9a553d, PIE = 0xb8a684, CON = 0xaaa59b, OSC = 0x2b2a2a, VID = 0x46535c, MAR = 0x25272a, VER = 0x5b6b42, PISO = 0x8d8a82;
  // Acceso y salones del conjunto: piedra clara, alero de concreto con matas y segundo piso de ladrillo
  caja(0, 46, 0, 3.9, 1, 19.3, 'concreto', PIE);
  caja(12.2, 40, 0, 3.9, 19.3, 21.5, 'concreto', PIE);
  caja(0, 52.7, 3.9, 4.8, 0, 19.3, 'concreto', CON);
  caja(1, 45, 4.8, 7.8, 3.4, 18.6, 'ladrillo', LAD);
  caja(46, 52, 0, 3.9, 2.6, 19.2, 'ladrillo', LAD);
  caja(51.9, 52.7, 0, 3.9, 0.2, 2.6, 'concreto', CON);
  pano('frente', 46.2, 51.8, 0, 2.6, 2.55, 'liso', OSC);
  caja(3, 44, 4.8, 5.15, 0.2, 0.7, 'liso', VER);
  baranda('frente', 0.5, 45.5, 4.8, 0.8, { alto: 0.95, color: MAR, cada: 6 });
  pano('frente', 8, 11, 0, 3.4, 0.95, 'liso', OSC);
  [15, 19.5, 24.5, 28, 33, 38, 42.3].forEach(u => pano('frente', u, u + 2.2, 0.5, 3.3, 0.95, 'vidrio', VID));
  [3, 10, 17, 24, 31, 38].forEach(u => pano('frente', u, u + 3.6, 5.1, 6.9, 3.35, 'vidrio', VID));
  [3, 10, 17, 24, 31, 38].forEach(u => pano('fondo', u, u + 3.6, 5.1, 6.9, 18.65, 'vidrio', VID));
  aviso('frente', 3, 7.4, 1.8, 2.6, 0.95, 'PROVENZA', { fondo: PIE, tinta: 0x3a332a });
}
