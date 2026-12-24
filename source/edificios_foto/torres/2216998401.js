// Edificio comunal y de parqueaderos del conjunto de la Carrera 7: tres pisos, gris oscuro y ladrillo
export const medidas = { ancho: 14.6, fondo: 40.0, alto: 11 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GR = 0x4c4a4b, GC = 0x6b6764, NA = 0x9a4a2e, VI = 0x26323a;
  caja(3.6, 14.4, 0, 9.6, 14, 39.5, 'liso', GR);          // cuerpo gris hacia la Séptima
  caja(3.4, 14.4, 0, 10.4, 1.8, 14, 'concreto', GC);      // cuerpo hacia la Carrera 7A
  caja(0.2, 3.4, 0, 11, 7.8, 16.2, 'ladrillo', NA);       // torre de escalera
  caja(12.8, 14.6, 0, 10.8, 0.6, 5, 'ladrillo', NA);
  // frente: vanos abiertos entre losas grises
  pano('frente', 4.2, 12.2, 0.5, 9.4, 1.74, 'vidrio', VI);
  for (const y of [3.1, 6.3]) pano('frente', 3.4, 12.8, y, y + 1.1, 1.66, 'concreto', GC);
  for (const x of [3.4, 7.8, 12.2]) caja(x, x + 0.6, 0, 9.6, 1.5, 1.8, 'concreto', GC);
  caja(3.4, 12.8, 9.4, 10.4, 1.3, 1.8, 'concreto', GC);
  pano('izq', 9.2, 10.6, 1, 10, 0.14, 'vidrio', VI);
  // fondo: ventanal alto sobre muro oscuro
  pano('fondo', 6, 12, 4.6, 8, 39.56, 'vidrio', VI);
  for (const x of [7.5, 9, 10.5]) pano('fondo', x - 0.08, x + 0.08, 4.6, 8, 39.62, 'metal', GR);
  for (const [c, p] of [['izq', 3.6], ['der', 14.4]]) for (let i = 0; i < 4; i++) {
    const s = c === 'izq' ? -1 : 1;
    pano(c, 18 + i * 5.2, 21.6 + i * 5.2, 5, 8, p + 0.06 * s, 'vidrio', VI);
    pano(c, 18 + i * 5.2, 21.6 + i * 5.2, 1.2, 3, p + 0.06 * s, 'vidrio', VI);
  }
  for (const [a, b] of [[3.6, 3.9], [14.1, 14.4]]) caja(a, b, 9.6, 10.2, 14, 39.5, 'liso', GR);
}
