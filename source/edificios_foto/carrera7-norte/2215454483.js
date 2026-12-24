export const medidas = { ancho: 6.1, fondo: 5.8, alto: 10.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.1, D = 5.8, F = 2.2;
  const ocre = 0xc2a273, ocreOsc = 0xa88a5e, ocreClaro = 0xcfb385, mancha = 0xcfc8b8;
  const verde = 0x5fa535, verdeOsc = 0x46802a, oscuro = 0x2b2926, vidrio = 0x3a4448;
  const marco = 0x4a4038, teja = 0x77736a, zocalo = 0x8a8378;

  // ---------- Ochre rear block: core, front and back walls ----------
  caja(0, 5.0, 0, 10.0, F + 0.2, D - 0.2, 'concreto', ocre);
  caja(0, W, 0, 10.0, F, F + 0.2, 'concreto', ocre);
  caja(0, W, 0, 10.0, D - 0.2, D, 'concreto', ocre);
  // solid base of the right-hand gallery side
  caja(5.0, W, 0, 3.4, F + 0.2, D - 0.2, 'concreto', ocre);

  // open galleries on the right side
  const pisos = [3.4, 5.6, 7.8];
  for (const y of pisos) {
    caja(5.0, W, y, y + 0.2, F + 0.2, D - 0.2, 'concreto', ocreOsc);
    caja(W - 0.16, W, y + 0.2, y + 0.95, F + 0.2, D - 0.2, 'concreto', ocreClaro);
    caja(W - 0.2, W, y + 1.95, y + 2.2, F + 0.2, D - 0.2, 'concreto', ocre);
    pano('der', F + 0.2, D - 0.2, y + 0.2, y + 2.2, 5.02, 'liso', oscuro);
    ventana('der', 2.65, 3.75, y + 0.95, y + 1.9, 5.03, {vidrio: vidrio, marco: marco, nx: 2});
    ventana('der', 4.25, 5.35, y + 0.95, y + 1.9, 5.03, {vidrio: vidrio, marco: marco, nx: 2});
    caja(W - 0.28, W, y + 0.2, y + 2.2, 3.87, 4.13, 'concreto', ocre);
  }
  caja(5.0, W, 9.8, 10.0, F + 0.2, D - 0.2, 'concreto', ocre);

  // stepped parapet and flat roof
  techo(0.15, W - 0.15, F + 0.15, D - 0.15, 10.02, 'concreto', 0x8b867c);
  caja(0, 3.3, 10.0, 10.65, F, F + 0.16, 'concreto', ocre);
  caja(3.3, W, 10.0, 10.35, F, F + 0.16, 'concreto', ocre);
  caja(0, 0.16, 10.0, 10.45, F + 0.16, D, 'concreto', ocre);
  caja(W - 0.16, W, 10.0, 10.35, F + 0.16, D, 'concreto', ocre);
  caja(0.16, W - 0.16, 10.0, 10.45, D - 0.16, D, 'concreto', ocre);
  caja(0, 3.3, 10.65, 10.73, F - 0.05, F + 0.2, 'concreto', ocreOsc);
  caja(3.3, W, 10.35, 10.43, F - 0.05, F + 0.2, 'concreto', ocreOsc);

  // front: floor bands and shallow pilasters
  for (const y of [5.85, 8.1]) {
    caja(0, W, y, y + 0.12, F - 0.05, F, 'concreto', ocreOsc);
  }
  for (const x of [1.3, 4.6]) {
    caja(x, x + 0.2, 3.5, 8.1, F - 0.07, F, 'concreto', ocreClaro);
  }

  // peeling paint
  pano('frente', 2.15, 3.05, 6.75, 7.55, F - 0.012, 'concreto', mancha);
  pano('frente', 2.35, 2.75, 6.45, 6.75, F - 0.012, 'concreto', mancha);
  pano('frente', 1.75, 2.2, 4.0, 4.6, F - 0.012, 'concreto', mancha);
  pano('frente', 5.1, 5.45, 4.2, 5.0, F - 0.012, 'concreto', ocreOsc);

  // front: low slots, second level
  const ranuras = [[0.2, 0.65], [1.7, 2.25], [2.6, 3.8]];
  for (const [a, b] of ranuras) {
    ventana('frente', a, b, 4.95, 5.35, F, {vidrio: 0x25282a, marco: ocreOsc, grosor: 0.05, saliente: 0.03});
  }
  // front: large windows, third level
  ventana('frente', 0.1, 1.2, 6.45, 7.6, F, {vidrio: 0x8b9290, marco: marco, nx: 2});
  ventana('frente', 3.75, 5.75, 6.45, 7.6, F, {vidrio: vidrio, marco: marco, nx: 4});
  caja(0.05, 1.25, 6.34, 6.45, F - 0.09, F, 'concreto', ocreOsc);
  caja(3.7, 5.8, 6.34, 6.45, F - 0.09, F, 'concreto', ocreOsc);
  // front: top level
  ventana('frente', 0.1, 1.2, 8.75, 9.45, F, {vidrio: vidrio, marco: marco, nx: 2});
  ventana('frente', 2.2, 4.4, 8.7, 9.45, F, {vidrio: vidrio, marco: marco, nx: 4});
  caja(2.15, 4.45, 8.6, 8.7, F - 0.08, F, 'concreto', ocreOsc);

  // back: a few small service windows; left remains a party wall
  for (const y of [4.4, 6.6, 8.75]) {
    ventana('fondo', 1.0, 2.0, y, y + 0.75, D, {vidrio: vidrio, marco: marco, nx: 2});
    ventana('fondo', 3.9, 4.9, y, y + 0.75, D, {vidrio: vidrio, marco: marco, nx: 2});
  }
  for (const y of [3.4, 5.85, 8.1]) {
    pano('izq', F, D, y, y + 0.12, -0 + 0, 'concreto', ocreOsc);
  }

  // ---------- Green front shed ----------
  const x0 = 0.1, x1 = 6.0;
  caja(x0, x1, 0, 3.15, 0, F, 'liso', verde);
  caja(x0, x1, 0, 0.3, -0.04, 0, 'concreto', zocalo);
  // side walls following the roof slope
  for (const x of [x0, x1]) {
    cuad([x, 3.15, 0], [x, 3.15, F], [x, 3.67, F], [x, 3.24, 0], 'liso', verde);
  }
  pano('frente', x0, x1, 3.15, 3.24, 0, 'liso', verdeOsc);

  // sheet joints and downpipes
  for (const x of [0.75, 2.45, 3.3, 4.15, 5.05]) {
    caja(x, x + 0.035, 0.3, 3.15, -0.025, 0, 'liso', verdeOsc);
  }
  caja(3.55, 3.62, 0.3, 3.15, -0.07, 0, 'metal', verdeOsc);
  caja(3.78, 3.85, 0.3, 3.15, -0.07, 0, 'metal', verdeOsc);
  caja(x0, x1, 2.98, 3.08, -0.04, 0, 'liso', verdeOsc);

  // front window with a pale side leaf, and a sheet metal door
  ventana('frente', 1.15, 2.2, 1.55, 2.7, 0, {vidrio: 0x7d8b8c, marco: 0x5b6258, nx: 3});
  caja(1.1, 2.25, 1.47, 1.55, -0.08, 0, 'concreto', verdeOsc);
  caja(4.25, 5.0, 0.02, 2.2, -0.05, 0, 'metal', 0x3f7428);
  caja(4.86, 4.92, 1.05, 1.2, -0.09, -0.05, 'metal', 0x9a9a94);
  // pale patch at lower left
  pano('frente', 0.14, 0.72, 0.9, 1.85, -0.012, 'liso', 0xa9cf98);

  // right side of the shed: dark doorway
  pano('der', 0.75, 1.6, 0, 2.15, x1 + 0.012, 'liso', oscuro);
  caja(x1, x1 + 0.05, 2.15, 2.25, 0.68, 1.67, 'liso', verdeOsc);
  caja(x1, x1 + 0.05, 0, 2.15, 0.68, 0.75, 'liso', verdeOsc);
  caja(x1, x1 + 0.05, 0, 2.15, 1.6, 1.67, 'liso', verdeOsc);

  // corrugated sloping roof with a small eave
  const n = 30, zA = -0.28, yA = 3.2, yB = 3.7;
  for (let i = 0; i < n; i++) {
    const a = W * i / n, b = W * (i + 1) / n, m = (a + b) / 2;
    const c = i % 7 === 3 ? 0x8a8477 : teja;
    cuad([a, yA, zA], [m, yA + 0.07, zA], [m, yB + 0.07, F], [a, yB, F], 'concreto', c);
    cuad([m, yA + 0.07, zA], [b, yA, zA], [b, yB, F], [m, yB + 0.07, F], 'concreto', c);
  }
  // timber under the eave, and flashing against the ochre wall
  caja(x0, x1, 3.1, 3.21, -0.16, 0, 'liso', 0x54483a);
  caja(0, W, 3.68, 3.84, F - 0.08, F, 'concreto', 0x68635a);
}
