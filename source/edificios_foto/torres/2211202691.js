// Portería de Allegro sobre la Avenida Boyacá: muro de ladrillo, vestíbulo vidriado y machón alto
export const medidas = { ancho: 47.3, fondo: 8.7, alto: 10 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LA = 0x8a4a30, OS = 0x34373a, VI = 0x2c3940, GR = 0x77746e;
  caja(0, 15.3, 0, 3.6, 0.2, 3.5, 'ladrillo', LA);
  caja(15.3, 35.5, 0, 4.2, 0.2, 7, 'ladrillo', LA);
  caja(0, 35.5, 3.2, 3.6, 0.05, 0.2, 'concreto', GR);
  for (let i = 0; i < 5; i++) pano('frente', 2 + i * 5.6, 5.6 + i * 5.6, 1, 2.8, 0.12, 'vidrio', VI);
  aviso('frente', 30.6, 34.8, 0.8, 2.9, 0.1, 'Allegro', {fondo: 0xa39a8a, tinta: 0x5a3a26});
  // vestíbulo de doble altura
  caja(35.5, 43.2, 0, 6.8, 0.6, 8.4, 'liso', OS);
  caja(35.5, 43.2, 6, 6.8, 0, 0.6, 'liso', OS); caja(35.5, 36, 0, 6, 0, 0.6, 'liso', OS);
  pano('frente', 36, 43.2, 0.1, 6, 0.5, 'vidrio', VI);
  pano('frente', 36, 43.2, 3.2, 4.6, 0.4, 'liso', GR);
  for (const x of [37.8, 39.6, 41.4]) pano('frente', x - 0.08, x + 0.08, 0.1, 6, 0.34, 'metal', OS);
  pano('fondo', 37, 42.4, 0.4, 5.6, 8.46, 'vidrio', VI);
  pano('fondo', 17, 34, 1, 3, 7.06, 'vidrio', VI);
  caja(43.2, 47.2, 0, 10, 0.1, 8.5, 'ladrillo', LA);
}
