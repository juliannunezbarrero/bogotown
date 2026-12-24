export const medidas = { ancho: 22, fondo: 16.8, alto: 9.6 };
export default function edificio({caja, pano, techo, cuad, ventana, baranda, aviso}){
  const LAD = 0xa1705a, LAD2 = 0x8d4f3a, GRI = 0x8a867f, OSC = 0x35322f, VID = 0x4c6070, MAR = 0x2e3033, PISO = 0x8d8a82;
  // Edificio comunal bajo hacia la calle 147: muros claros y placa de cubierta volada
  const CLA = 0xb3a99c;
  caja(0.2, 17, 0, 6.2, 1.6, 15, 'liso', CLA);
  caja(3, 21.9, 0, 6.2, 9, 16.7, 'liso', CLA);
  caja(17, 21.95, 0, 9, 0, 9, 'ladrillo', LAD);
  caja(6, 17, 6.2, 9, 4.5, 14, 'liso', CLA);
  caja(4.6, 17.6, 9, 9.5, 3, 15.2, 'concreto', GRI);
  pano('frente', 1, 16.5, 3.3, 3.6, 1.55, 'concreto', GRI);
  pano('frente', 6.6, 16.4, 6.6, 8.7, 4.45, 'vidrio', VID);
  pano('izq', 5.2, 13.4, 6.6, 8.7, 5.95, 'vidrio', VID);
  for (let i = 0; i < 4; i++) ventana('frente', 1 + i * 4, 4 + i * 4, i === 2 ? 0.1 : 0.8, 3, 1.55, { vidrio: VID, marco: MAR, nx: 2 });
  pano('frente', 1, 16.4, 4.2, 5.6, 1.55, 'vidrio', VID);
  pano('der', 1.5, 7.5, 5, 7.6, 22, 'vidrio', VID);
  pano('fondo', 5, 20, 4, 5.6, 16.8, 'vidrio', VID);
}
