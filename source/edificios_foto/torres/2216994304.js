// Pabellón de acceso del conjunto de la Carrera 7: salón de doble altura vidriado y cuerpo gris sobre ladrillo
export const medidas = { ancho: 38.2, fondo: 19.2, alto: 8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GR = 0x5a5654, NA = 0x9a4a2e, VI = 0x26323a, OS = 0x2e2f31;
  // salón vidriado hacia el norte
  caja(2.8, 12, 0, 6.3, 0.6, 11.6, 'ladrillo', NA);
  caja(1.6, 12, 6.3, 7.4, 0.3, 11.8, 'concreto', GR);
  caja(1.8, 2.8, 0, 6.3, 0.4, 1, 'ladrillo', NA); caja(2.2, 2.8, 0, 6.3, 11, 11.7, 'ladrillo', NA);
  pano('izq', 1, 11, 0.2, 6.3, 2.7, 'vidrio', VI);
  for (let i = 1; i < 6; i++) pano('izq', 1 + i * 10 / 6 - 0.08, 1 + i * 10 / 6 + 0.08, 0.2, 6.3, 2.6, 'metal', OS);
  pano('izq', 1, 11, 4.4, 4.6, 2.58, 'metal', OS);
  caja(6.7, 10, 0, 6.6, 11.6, 19.1, 'concreto', GR);
  pano('izq', 13.5, 17.5, 0.8, 5.4, 6.64, 'vidrio', VI);
  // cuerpo largo hacia la Carrera 7A: base de ladrillo y caja gris arriba
  caja(12, 37.6, 0, 3.4, 0.7, 8.5, 'ladrillo', NA);
  caja(12, 37.6, 3.4, 7.2, 0.7, 8.5, 'concreto', GR);
  caja(8, 24, 3.4, 7.6, 0.1, 0.7, 'concreto', GR);
  for (let i = 0; i < 3; i++) ventana('frente', 9 + i * 5, 12.6 + i * 5, 4.3, 6.6, 0.1, {vidrio: VI, marco: OS, nx: 2});
  pano('frente', 25.5, 36.5, 4.4, 6.4, 0.62, 'vidrio', VI);
  for (const x of [28, 30.8, 33.6]) pano('frente', x, x + 0.4, 4.4, 6.4, 0.54, 'concreto', GR);
  pano('frente', 13.5, 20, 0.1, 2.9, 0.62, 'vidrio', OS);
  pano('fondo', 14, 36, 4.4, 6.4, 8.58, 'vidrio', VI);
  pano('fondo', 14, 36, 1, 2.7, 8.58, 'vidrio', VI);
  for (let i = 0; i < 6; i++) pano('fondo', 14 + i * 4.3, 14.6 + i * 4.3, 0, 7.2, 8.66, 'concreto', GR);
  pano('der', 2.5, 6.8, 4.4, 6.4, 37.66, 'vidrio', VI);
}
