export const medidas = { ancho: 24.4, fondo: 9.0, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // White, almost blank warehouse wall at the back of the fenced car park.
  // The street fence is well in front of the lot, so it is not modelled.
  const W = 24.4, D = 9.0;
  const blanco = 0xe4e7ea, blanco2 = 0xdadee2, junta = 0xb9bec4;
  const remate = 0xa9adb0, zocalo = 0xc3c8cc, teja = 0x9a9c9a, oscuro = 0x4a5056;

  // main volume
  caja(0, W, 0, 6.5, 0.1, D, 'concreto', blanco);

  // front wall in three stretches with slightly different heights
  const tramos = [
    [0, 2.6, 7.75, blanco2],
    [2.6, 13.4, 7.4, blanco],
    [13.4, W, 7.2, blanco]
  ];
  for (const [a, b, h, c] of tramos) {
    caja(a, b, 0, h, 0, 0.3, 'concreto', c);
    caja(a, b, h, h + 0.1, -0.06, 0.36, 'concreto', remate);
  }

  // side and rear parapets
  caja(0, 0.25, 6.4, 7.4, 0.3, D, 'concreto', blanco2);
  caja(W - 0.25, W, 6.4, 7.2, 0.3, D, 'concreto', blanco2);
  caja(0.25, W - 0.25, 6.4, 7.0, D - 0.25, D, 'concreto', blanco2);
  caja(0, 0.25, 7.4, 7.48, 0.36, D, 'concreto', remate);
  caja(W - 0.25, W, 7.2, 7.28, 0.36, D, 'concreto', remate);
  caja(0.25, W - 0.25, 7.0, 7.08, D - 0.25, D, 'concreto', remate);

  // low corrugated gable roof hidden behind the parapets
  inclinado(0.25, W - 0.25, 6.52, 0.3, 7.05, 4.6, 'metal', teja);
  inclinado(0.25, W - 0.25, 7.05, 4.6, 6.52, D - 0.25, 'metal', teja);
  for (let i = 1; i < 24; i++) {
    const x = 0.25 + i * (W - 0.5) / 24;
    inclinado(x - 0.04, x + 0.04, 6.55, 0.3, 7.08, 4.6, 'metal', 0x858887);
    inclinado(x - 0.04, x + 0.04, 7.08, 4.6, 6.55, D - 0.25, 'metal', 0x858887);
  }
  caja(0.25, W - 0.25, 7.0, 7.12, 4.48, 4.72, 'metal', 0x858887);

  // small rooftop boxes that show above the wall
  caja(7.2, 9.0, 6.45, 8.2, 2.6, 4.2, 'concreto', 0x73797e);
  caja(0.9, 2.3, 6.45, 8.15, 2.2, 3.6, 'concreto', 0xb4b6b5);

  // shallow pilasters
  const pil = [0, 2.5, 7.9, 13.3, 18.7, W - 0.22];
  for (const x of pil) {
    const h = x < 2.5 ? 7.75 : (x < 13 ? 7.4 : 7.2);
    caja(x, x + 0.22, 0, h, -0.05, 0.05, 'concreto', blanco2);
  }

  // horizontal joints and base band, interrupted at the ground-floor opening
  for (const y of [3.6, 5.4]) pano('frente', 0, W, y, y + 0.05, -0.012, 'liso', junta);
  for (const y of [0.9, 1.8, 2.7, 4.5, 6.3]) {
    if (y < 3) {
      pano('frente', 0, 8.4, y, y + 0.025, -0.01, 'liso', 0xcbd0d4);
      pano('frente', 17.8, W, y, y + 0.025, -0.01, 'liso', 0xcbd0d4);
    } else {
      pano('frente', 0, W, y, y + 0.025, -0.01, 'liso', 0xcbd0d4);
    }
  }
  pano('frente', 0, 8.4, 0, 0.6, -0.014, 'concreto', zocalo);
  pano('frente', 17.8, W, 0, 0.6, -0.014, 'concreto', zocalo);

  // INFERRED: glazed ground-floor front, placed where the photos are blocked
  // by the tree and the street stall. No windows are visible in the photos.
  const v = { vidrio: 0x53636d, marco: 0xd2d6d9 };
  ventana('frente', 8.6, 11.2, 0.8, 2.6, 0, { ...v, nx: 3, ny: 1 });
  ventana('frente', 11.4, 13.1, 0.05, 2.6, 0, { ...v, nx: 2, ny: 1 });
  ventana('frente', 13.8, 17.5, 0.8, 2.6, 0, { ...v, nx: 4, ny: 1 });
  caja(8.4, 17.8, 2.75, 2.87, -0.5, 0.1, 'concreto', remate);

  // blank side party walls with joints
  for (const y of [1.8, 3.6, 5.4]) {
    pano('izq', 0.3, D, y, y + 0.04, -0.0 + 0, 'liso', junta);
    pano('der', 0.3, D, y, y + 0.04, W, 'liso', junta);
  }

  // rear: blank wall with a service door and small high windows
  rejilla(1, W - 1, 4.4, 5.3, 5, 1, (a0, a1, y0, y1) => {
    const m = (a0 + a1) / 2;
    ventana('fondo', m - 0.8, m + 0.8, y0, y1, D - 0.07, { ...v, nx: 2, ny: 1 });
  });
  pano('fondo', 11.2, 13.2, 0, 2.4, D, 'metal', oscuro);
}
