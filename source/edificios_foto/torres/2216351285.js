// Lote de la Carrera 36A: no hay torre. Muro negro de parqueadero, una construcción baja de ladrillo y el cerramiento de las canchas.
export const medidas = { ancho: 61.2, fondo: 34.5, alto: 5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const S = { frente: -1, fondo: 1, izq: -1, der: 1 };

  const NE = 0x2c2e30, G = 0x6f6f6d, L = 0x99603f;
  // cerramiento bajo con reja oscura frente a las canchas
  caja(0, 45, 0, 0.9, 0, 0.3, 'concreto', 0x45484b);
  baranda('frente', 0, 45, 0.9, 0.15, { alto: 1.5, color: NE, cada: 1.2 });
  // muros grises al fondo y a los lados
  caja(0, 61, 0, 3.2, 34.2, 34.5, 'concreto', G);
  caja(0, 0.3, 0, 3.2, 0.3, 34.3, 'concreto', G);
  caja(44.8, 45.1, 0, 3.2, 0.3, 34.3, 'concreto', G);
  // parqueadero: muro negro con franja amarilla
  caja(45, 61, 0, 3.2, 0, 0.3, 'concreto', NE);
  caja(60.8, 61.1, 0, 3.2, 0.3, 34.3, 'concreto', NE);
  pano('frente', 56.4, 56.8, 0, 3.2, -0.06, 'liso', 0xb8912c);
  aviso('frente', 57.2, 60.8, 1.0, 2.8, -0.06, 'PARQ', { fondo: NE, tinta: 0xc79a2a });
  // construcción baja de ladrillo
  caja(45, 56, 0, 4.8, 8, 20, 'ladrillo', L);
  pano('frente', 45.4, 55.6, 2.6, 3.9, 7.94, 'vidrio', 0x4c585e);
  pano('fondo', 46, 55, 2.6, 3.8, 20.06, 'vidrio', 0x4c585e);
}
