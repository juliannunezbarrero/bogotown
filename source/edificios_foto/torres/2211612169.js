export const medidas = { ancho: 32.6, fondo: 13.2, alto: 8.2 };
export default function edificio({caja, pano, techo, cuad, ventana, baranda, aviso}){
  const LAD = 0xa85f45, LAD2 = 0x8d4f3a, GRI = 0x8a867f, OSC = 0x35322f, VID = 0x4c6070, MAR = 0x2e3033, PISO = 0x8d8a82;
  // Porteria y servicios del conjunto: ladrillo de dos pisos, con paso de carros
  caja(5.2, 32.5, 0, 7.4, 0.1, 6, 'ladrillo', LAD);
  caja(1.4, 9, 0, 6.4, 6, 13.2, 'ladrillo', LAD);
  cuad([0.2, 0, 13.1], [5.3, 0, 0.2], [5.3, 6.4, 0.2], [0.2, 6.4, 13.1], 'ladrillo', LAD);
  cuad([0.2, 6.44, 13.1], [5.3, 6.44, 0.2], [5.3, 6.44, 6], [1.4, 6.44, 13.1], 'concreto', PISO);
  pano('fondo', 0.2, 1.5, 0, 6.4, 13.15, 'ladrillo', LAD);
  caja(12, 19, 7.4, 8.2, 1.2, 5, 'ladrillo', LAD2);
  pano('frente', 5.4, 32.3, 3.5, 3.75, 0.05, 'concreto', GRI);
  pano('frente', 20.5, 26.5, 0, 3.3, 0.05, 'liso', OSC);
  pano('fondo', 20.5, 26.5, 0, 3.3, 6.05, 'liso', OSC);
  [[7, 11], [13, 17]].forEach(([a, b]) => ventana('frente', a, b, 0.6, 3, 0.08, { vidrio: VID, marco: MAR, nx: 3 }));
  for (let i = 0; i < 4; i++) ventana('frente', 7.5 + i * 6.3, 11 + i * 6.3, 4.6, 6.2, 0.08, { vidrio: VID, marco: MAR, nx: 2 });
  pano('der', 1.6, 4.6, 4.6, 6.2, 32.55, 'vidrio', VID);
}
