// Casa comunal y gimnasio del conjunto Solarium de Pontevedra: dos pisos vidriados hacia el jardín (cara 'fondo').
export const medidas = { ancho: 20.5, fondo: 14.7, alto: 8.3 };
export default function edificio({caja, pano, ventana, baranda}){
  const CON = 0x8b8982, LAD = 0x94573f, VID = 0x33434b, MAR = 0x8f9599, NEG = 0x2c3033;
  caja(0.8, 13.8, 0, 8.3, 0, 13.8, 'concreto', CON);
  caja(13.8, 20.2, 0, 8, 5.5, 12.6, 'ladrillo', LAD);
  // remate
  caja(0.6, 14, 8, 8.35, 13.4, 14.1, 'concreto', 0x6f6d67);
  // terraza sobre muro de contención
  caja(0.2, 20.4, 0, 1.2, 12.6, 15.4, 'concreto', 0x7b7972);
  caja(0.2, 20.4, 1.2, 1.55, 15.1, 15.45, 'ladrillo', LAD);
  baranda('fondo', 0.2, 20.4, 1.55, 15.3, {alto: 0.95, color: MAR, cada: 1.7});
  // ventanales del gimnasio
  [1.6, 5].forEach(y => {
    ventana('fondo', 1.7, 8.4, y, y + 2.7, 13.8, {vidrio: VID, marco: MAR, nx: 4, ny: 2});
    ventana('fondo', 8.7, 12.8, y, y + 2.7, 13.8, {vidrio: VID, marco: MAR, nx: 3, ny: 2});
    pano('fondo', 14.4, 17.4, y + 1.2, y + 1.9, 12.68, 'vidrio', NEG);
  });
  // frente hacia el conjunto
  ventana('frente', 5.6, 9, 0.05, 2.7, 0, {vidrio: VID, marco: NEG, nx: 2});
  caja(5, 9.6, 2.9, 3.15, -0.9, 0, 'concreto', CON);
  [[1.6, 4.6], [10, 13]].forEach(a => [1, 4.8].forEach(y => pano('frente', a[0], a[1], y, y + 1.5, -0.04, 'vidrio', VID)));
  pano('frente', 5.6, 9, 4.8, 6.3, -0.04, 'vidrio', VID);
  [1.2, 4.8].forEach(y => { pano('der', 7, 10, y, y + 1.3, 20.24, 'vidrio', VID); pano('izq', 8.6, 12.6, y + 0.4, y + 2.4, 0.76, 'vidrio', VID); });
}
