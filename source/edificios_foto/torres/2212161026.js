// Galería comercial de dos niveles sobre semisótano, Carrera 70C con Calle 80.
export const medidas = { ancho: 89, fondo: 25.6, alto: 9 };
export default function edificio({caja, pano, inclinado, baranda, aviso}){
  const LAD = 0x8f5a42, CRE = 0xb9b19a, AMA = 0xb98f3c, NEG = 0x26282a, VID = 0x33424a, NAR = 0xb5622c;
  // semisótano de ladrillo con rejilla corrida
  caja(0, 89, 0, 1.5, 0.4, 10.3, 'ladrillo', LAD);
  pano('frente', 1, 88, 0.25, 0.95, 0.34, 'metal', NEG);
  // cuerpo y ala de atrás
  caja(0, 89, 1.5, 8.3, 2.8, 10.3, 'liso', CRE);
  caja(15.8, 30.3, 0, 8.3, 10.3, 25.6, 'liso', CRE);
  // corredor del segundo nivel, cubierta y machones de las puntas
  caja(0, 89, 4.7, 5.2, 0.4, 2.8, 'liso', AMA);
  inclinado(0, 89, 8.2, 0.2, 8.9, 3.4, 'metal', 0x6d7173);
  pano('frente', 0, 89, 7.95, 8.2, 0.2, 'metal', NEG);
  caja(0, 89, 8.3, 8.9, 3.4, 10.3, 'liso', 0x8e8c84);
  [0, 88.4].forEach(x => caja(x, x + 0.6, 1.5, 8.2, 0.4, 2.8, 'liso', CRE));
  // vitrinas en banda y machones entre locales
  [1.55, 5.25].forEach(y => pano('frente', 0.6, 88.4, y, y + 2.2, 2.74, 'vidrio', VID));
  const n = 15, w = 87.8 / n;
  for (let i = 1; i < n; i++) pano('frente', 0.6 + i * w - 0.2, 0.6 + i * w + 0.2, 1.5, 7.9, 2.66, 'liso', CRE);
  // avisos de los locales
  const col = [0x9e2a26, 0x2a2a2c, 0x2f5a8a, 0xc08a2a, 0x3f6b3a, 0xb7b2a6];
  const tx = {'0,13': 'PELUQUERIA', '0,12': 'SEGUROS', '1,13': 'EXTENSIONES DE CABELLO', '1,12': 'SASTRERIA'};
  for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++){
    const x = 0.6 + i * w + 0.35, y = j ? 7.05 : 3.75, t = tx[j + ',' + i], c = col[(i * 5 + j * 2 + (i >> 2)) % 6];
    if (t) aviso('frente', x, x + w - 0.7, y, y + 0.75, 2.6, t, {fondo: c === 0xb7b2a6 ? NEG : c, tinta: 0xe8e4d8});
    else pano('frente', x, x + w - 0.7, y, y + 0.75, 2.6, 'liso', c);
  }
  [1.5, 5.2].forEach(y => baranda('frente', 0.6, 88.4, y, 0.45, {alto: 1.05, color: NEG, cada: 4}));
  // atrás: franja naranja y corredores hacia el parqueadero
  [[0, 15.8], [30.3, 89]].forEach(q => {
    pano('fondo', q[0], q[1], 4.5, 5, 10.4, 'liso', NAR);
    [1.7, 5.9].forEach(y => pano('fondo', q[0] + 1, q[1] - 1, y, y + 1.9, 10.36, 'vidrio', 0x3a4348));
  });
  ['izq', 'der'].forEach((k, i) => {
    const p = i ? 30.3 : 15.8, s = i ? 1 : -1;
    pano(k, 10.4, 25.6, 4.5, 5, p + s * 0.1, 'liso', NAR);
    [1.2, 5.9].forEach(y => pano(k, 12, 24.6, y, y + 1.9, p + s * 0.06, 'vidrio', 0x3a4348));
  });
}
