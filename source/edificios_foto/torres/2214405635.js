// Club y parqueaderos en altura junto a la portería sur, Transversal 53D: tres niveles pardos con terraza; no es una torre.
export const medidas = { ancho: 24.1, fondo: 66.8, alto: 12.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const S = { frente: -1, fondo: 1, izq: -1, der: 1 };
  const vol = (x0, x1, z0, z1, h, m, c, y = 0) => caja(x0, x1, y, h, z0, z1, m, c);

  const M = 0x4f3029, T = 0x8b6d52, V = 0x4c5a61, NE = 0x33302e, G = 0x8a857b;
  // club: base vinotinto con ventanal, piso alto pardo y terraza con pérgola
  vol(0, 22.6, 2.4, 20, 7, 'liso', M); vol(3, 22.6, 4, 20, 10.6, 'ladrillo', T, 7);
  caja(-0.12, 22.8, 6.6, 7.6, 1.6, 20, 'ladrillo', T);
  ventana('frente', 1, 13, 4, 6.4, 2.4, { vidrio: V, marco: NE, nx: 6 });
  ventana('frente', 14.4, 22, 0.4, 3.2, 2.4, { vidrio: V, marco: NE, nx: 4 });
  ventana('frente', 4.4, 14, 7.9, 10, 4, { vidrio: V, marco: NE, nx: 5 });
  pano('izq', 3.4, 18, 4, 6.4, -0.05, 'vidrio', V);
  caja(0.6, 12, 12, 12.4, 2.2, 10, 'metal', NE);
  [[1, 2.6], [11.4, 2.6], [1, 9.4], [11.4, 9.4]].forEach(([x, z]) => caja(x, x + 0.3, x < 3 ? 7.4 : 7.4, 12, z, z + 0.3, 'metal', NE));
  // parqueaderos: cuatro placas con antepecho de ladrillo y huecos oscuros
  vol(3, 22.8, 20, 58, 9.4, 'liso', 0x3a3835); vol(5.4, 17.5, 58, 66.6, 9.4, 'liso', 0x3a3835);
  for (let f = 0; f < 4; f++) {
    caja(2.7, 23.1, f * 2.9 + 0.0, f * 2.9 + 1.4, 19.9, 58.2, 'ladrillo', T);
    caja(5.2, 17.8, f * 2.9 + 0.0, f * 2.9 + 1.4, 58.2, 66.7, 'ladrillo', T);
  }
  for (let i = 0; i < 4; i++) ['izq', 'der'].forEach((c, k) => pano(c, 20 + i * 12, 20.7 + i * 12, 0, 9.4, k ? 23.2 : 2.6, 'concreto', G));
}
