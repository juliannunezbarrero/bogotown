// Parqueadero a cielo abierto del lote de un proyecto de vivienda, Carrera 15 con Calle 63A (foto de febrero de 2025).
export const medidas = { ancho: 19.8, fondo: 47.2, alto: 6.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GR = 0x77756f, OSC = 0x26282a, AZ = 0x1f5f9e, AM = 0xc9a92e;
  // piso en L
  caja(0, 19.8, -0.3, 0.1, 0, 33, 'concreto', GR); caja(4.7, 11.9, -0.3, 0.1, 33, 47.2, 'concreto', GR);
  for (let i = 0; i < 8; i++) techo(13.4, 18.8, 6 + i * 2.7, 6.12 + i * 2.7, 0.16, 'liso', 0xb9b6aa);
  // caseta acristalada a la izquierda de la entrada
  caja(0.8, 7, 2.3, 2.7, 0.6, 3.6, 'metal', OSC); caja(0.8, 7, 0.1, 0.5, 0.6, 3.6, 'metal', OSC);
  caja(1, 6.8, 0.5, 2.3, 0.8, 3.4, 'vidrio', 0x4b585e);
  [0.8, 2.8, 4.8, 6.8].forEach(x => pano('frente', x, x + 0.15, 0.5, 2.3, 0.65, 'metal', OSC));
  // portón de malla y valla azul
  baranda('frente', 7.2, 11.6, 0.1, 0.3, { alto: 2, color: 0x6d7072, cada: 0.45 });
  [7.1, 9.4, 11.6].forEach(x => caja(x, x + 0.12, 0.1, 2.3, 0.24, 0.36, 'metal', 0x6d7072));
  caja(11.8, 19.6, 0.1, 2.3, 0.2, 0.35, 'liso', AZ);
  aviso('frente', 12.2, 19.2, 0.5, 1.7, 0.1, 'PARQUEADEROS', { fondo: AZ, tinta: 0xe0c545 });
  // valla publicitaria sobre torre metálica
  [11.9, 12.9].forEach(x => [3, 4].forEach(z => caja(x, x + 0.1, 0.1, 9, z, z + 0.1, 'metal', OSC)));
  [2, 4, 6, 8].forEach(y => caja(11.9, 13, y, y + 0.1, 3, 4.1, 'metal', OSC));
  caja(11.6, 11.85, 3, 9, 1.4, 6, 'liso', 0x4c5250); pano('izq', 1.4, 6, 3, 4.4, 11.5, 'liso', AM);
  // muros medianeros, contenedor y banderas
  caja(19.5, 19.8, 0, 3, 0.5, 33, 'ladrillo', 0x9a9185); caja(0, 0.25, 0, 2.4, 4, 33, 'ladrillo', 0x8d6a55);
  caja(6, 10.5, 0.1, 2.6, 40, 46.5, 'metal', 0xa9aaa6);
  [[7.4, 0x2a4f96], [10.6, AM]].forEach(q => { caja(q[0], q[0] + 0.08, 0.1, 6.5, 0.9, 0.98, 'metal', 0x55585a); pano('frente', q[0], q[0] + 0.8, 4.2, 6.4, 0.94, 'liso', q[1]); });
}
