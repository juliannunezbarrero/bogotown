// Centro Comercial Plaza 80: la fachada principal mira a la Calle 80 (cara 'fondo').
export const medidas = { ancho: 25.5, fondo: 23, alto: 7.8 };
export default function edificio({caja, pano, ventana, aviso}){
  const GRI = 0x83858a, ROJ = 0x9c1f26, LAD = 0x8a4e3a, AMA = 0xc49a2c, NEG = 0x25282b, VID = 0x33424a, CLA = 0xa9a9a6;
  caja(0, 13, 0, 7.4, 0.6, 22, 'liso', GRI);
  caja(13, 25.4, 0, 6.8, 0.6, 19.4, 'liso', GRI);
  // antepechos escalonados
  caja(0.2, 8.5, 7.4, 7.8, 21.4, 22, 'liso', GRI);
  // marco rojo del ala occidental y machón de ladrillo
  caja(13, 23.6, 5, 5.7, 19.4, 20.3, 'liso', ROJ);
  caja(13, 13.9, 0, 5, 19.4, 20.3, 'liso', ROJ);
  caja(22.6, 25.4, 0, 5, 19.4, 19.8, 'ladrillo', LAD);
  pano('fondo', 23.4, 24.6, 0.6, 4.2, 19.86, 'vidrio', VID);
  aviso('fondo', 13.6, 24.8, 5.8, 6.7, 19.46, 'CENTRO COMERCIAL', {fondo: GRI, tinta: 0x2b2d30});
  // ventanas altas con toldos de colores
  [[14.6, 16.6], [17, 21.8]].forEach(a => ventana('fondo', a[0], a[1], 3.5, 4.8, 19.4, {vidrio: VID, marco: NEG}));
  [[14.4, 16.2, AMA], [17, 18.6, ROJ], [18.6, 20.2, AMA], [20.2, 21.8, ROJ]].forEach(a => caja(a[0], a[1], 3, 3.5, 19.4, 19.9, 'liso', a[2]));
  // ala oriental: nombre, bolsa del logo, franja y vanos oscuros
  aviso('fondo', 3.2, 8.4, 3.9, 4.8, 22.05, 'PLAZA 80', {fondo: GRI, tinta: 0x2b2d30});
  pano('fondo', 4, 7, 4.9, 7.3, 22.05, 'liso', AMA);
  pano('fondo', 4.4, 6.2, 5, 6.2, 22.1, 'liso', ROJ);
  pano('fondo', 10, 11.8, 3.8, 6.6, 22.05, 'liso', 0x5f7f55);
  pano('fondo', 0, 13, 3.2, 3.6, 22.08, 'liso', AMA);
  [1, 3.6, 6.4].forEach(x => pano('fondo', x, x + 1.4, 0.3, 3, 22.05, 'vidrio', NEG));
  ventana('fondo', 9, 11.8, 0.05, 3, 22, {vidrio: 0x1d2326, marco: NEG, nx: 2});
  // costados claros y frente hacia el parqueadero
  pano('izq', 0.6, 21.9, 0, 3.4, -0.05, 'liso', CLA);
  pano('der', 0.6, 19.3, 3.1, 3.5, 25.45, 'liso', AMA);
  ventana('der', 3, 9, 0.4, 2.8, 25.4, {vidrio: VID, marco: NEG, nx: 3});
  pano('frente', 0, 25.4, 3.2, 3.6, 0.54, 'liso', AMA);
  [4, 16].forEach(x => ventana('frente', x, x + 4.4, 0.1, 2.9, 0.6, {vidrio: VID, marco: NEG, nx: 3}));
}
