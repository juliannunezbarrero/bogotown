export const medidas = { ancho: 5.0, fondo: 24.3, alto: 4.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 5.0, D = 24.3, EAVE = 2.75, RISE = 1.75;
  const LONA = 0xc9c8bd, LONA2 = 0xbdbcb1, COSTURA = 0x99998f;
  const POSTE = 0x8b8e8a, OSCURO = 0x2f3532, TEAL = 0x1f6a5e, BLANCO = 0xd9d8d0;
  const TERRA = 0xa8623f, VID = 0x1d2624;
  const ZB = 2.2;          // recessed front wall
  const NAVE = D / 2;      // two tent bays, ridges parallel to the street
  const N = 12;
  const h = t => EAVE + RISE * Math.pow(Math.max(0, Math.sin(Math.PI * t)), 0.85);

  // floor and main enclosed volume
  caja(0, W, 0, 0.12, 0, D, 'concreto', 0x9a958a);
  caja(0.08, W - 0.08, 0.12, 2.72, ZB, D - 0.1, 'liso', OSCURO);
  // wall between the volume and the canopy
  pano('frente', 0.08, W - 0.08, 2.7, h(ZB / NAVE) - 0.05, ZB, 'liso', 0x4b504b);

  // curved membrane roof
  for (let b = 0; b < 2; b++) {
    const zb = b * NAVE;
    for (let i = 0; i < N; i++) {
      const t0 = i / N, t1 = (i + 1) / N;
      const z0 = zb + t0 * NAVE, z1 = zb + t1 * NAVE;
      const y0 = h(t0), y1 = h(t1);
      cuad([0, y0, z0], [W, y0, z0], [W, y1, z1], [0, y1, z1], 'liso', LONA);
      // closed ends
      for (const x of [0.02, W - 0.02]) {
        cuad([x, EAVE - 0.1, z0], [x, EAVE - 0.1, z1], [x, y1, z1], [x, y0, z0], 'liso', LONA2);
      }
      // straight seams over the arches
      for (const x of [0, W / 2 - 0.03, W - 0.06]) {
        cuad([x, y0 + 0.02, z0], [x + 0.06, y0 + 0.02, z0],
             [x + 0.06, y1 + 0.02, z1], [x, y1 + 0.02, z1], 'liso', COSTURA);
      }
      // diagonal tension seams
      const k0 = t0 < 0.5 ? t0 * 2 : 2 - t0 * 2;
      const k1 = t1 < 0.5 ? t1 * 2 : 2 - t1 * 2;
      const a0 = k0 * (W / 2 - 0.03), a1 = k1 * (W / 2 - 0.03);
      cuad([a0, y0 + 0.025, z0], [a0 + 0.05, y0 + 0.025, z0],
           [a1 + 0.05, y1 + 0.025, z1], [a1, y1 + 0.025, z1], 'liso', COSTURA);
      cuad([W - a0 - 0.05, y0 + 0.025, z0], [W - a0, y0 + 0.025, z0],
           [W - a1, y1 + 0.025, z1], [W - a1 - 0.05, y1 + 0.025, z1], 'liso', COSTURA);
    }
    // ridge tube
    caja(0, W, EAVE + RISE - 0.06, EAVE + RISE + 0.04, zb + NAVE / 2 - 0.05, zb + NAVE / 2 + 0.05, 'metal', LONA2);
  }
  // valley gutter between bays
  caja(0, W, 2.68, 2.84, NAVE - 0.14, NAVE + 0.14, 'metal', POSTE);

  // eave beams and hanging valances
  caja(0, W, 2.62, 2.77, 0.02, 0.14, 'metal', 0xa9aaa3);
  caja(0, W, 2.62, 2.77, D - 0.14, D - 0.02, 'metal', 0xa9aaa3);
  pano('frente', 0, W, 2.42, 2.76, 0.01, 'liso', LONA2);
  pano('frente', 0, W, 2.42, 2.46, 0.005, 'liso', COSTURA);
  for (const x of [0.02, W - 0.12]) {
    caja(x, x + 0.1, 2.6, 2.72, 0.05, ZB + 0.05, 'metal', POSTE);
  }

  // slender front posts
  for (const x of [0.04, 2.46, W - 0.12]) {
    caja(x, x + 0.08, 0.1, 2.7, 0.05, 0.13, 'metal', POSTE);
    caja(x - 0.03, x + 0.11, 0.1, 0.2, 0.02, 0.16, 'concreto', 0x8a867c);
  }
  // tie beam under the porch
  caja(2.47, 2.53, 2.62, 2.7, 0.08, ZB + 0.02, 'metal', POSTE);

  // recessed shopfront: dark opening, teal wall, white lattice, dining room
  ventana('frente', 0.18, 1.42, 0.14, 2.45, ZB, {vidrio: VID, marco: 0x3b423e, nx: 2, ny: 1});
  caja(1.5, 2.72, 0.12, 2.6, ZB - 0.08, ZB + 0.02, 'liso', TEAL);
  caja(1.85, 2.5, 0.12, 2.2, ZB - 0.11, ZB - 0.06, 'liso', 0x17483f);
  caja(2.38, 2.43, 1.08, 1.2, ZB - 0.15, ZB - 0.1, 'metal', 0xb0b0a8);
  caja(2.78, 3.28, 0.12, 2.5, ZB - 0.06, ZB + 0.02, 'liso', BLANCO);
  for (let i = 0; i < 5; i++) {
    const y = 0.4 + i * 0.4;
    cuad([2.78, y, ZB - 0.07], [2.78, y + 0.03, ZB - 0.07],
         [3.28, y + 0.38, ZB - 0.07], [3.28, y + 0.35, ZB - 0.07], 'liso', 0xa5a69e);
    cuad([2.78, y + 0.35, ZB - 0.075], [2.78, y + 0.38, ZB - 0.075],
         [3.28, y + 0.03, ZB - 0.075], [3.28, y, ZB - 0.075], 'liso', 0xa5a69e);
  }
  ventana('frente', 3.36, 4.84, 0.14, 2.45, ZB, {vidrio: VID, marco: 0x4a504b, nx: 2, ny: 2});

  // white classical balustrade on the right half
  caja(2.62, 4.86, 0.1, 0.24, 0.2, 0.44, 'concreto', BLANCO);
  caja(2.62, 4.86, 0.84, 0.96, 0.18, 0.46, 'concreto', BLANCO);
  for (const x of [2.62, 3.66, 4.64]) caja(x, x + 0.22, 0.1, 0.97, 0.19, 0.45, 'concreto', BLANCO);
  for (let s = 0; s < 2; s++) {
    const x0 = s ? 3.88 : 2.84;
    for (let i = 0; i < 4; i++) {
      const c = x0 + 0.1 + i * 0.195;
      caja(c - 0.035, c + 0.035, 0.22, 0.86, 0.285, 0.355, 'concreto', BLANCO);
      caja(c - 0.06, c + 0.06, 0.34, 0.56, 0.26, 0.38, 'concreto', BLANCO);
    }
  }
  // planter boxes on the balustrade
  for (const x of [2.9, 3.94]) {
    caja(x, x + 0.65, 0.95, 1.12, 0.22, 0.42, 'liso', 0x77756a);
    caja(x + 0.03, x + 0.62, 1.11, 1.28, 0.24, 0.4, 'liso', 0x4b6237);
  }
  // terracotta pot and stone pedestal by the entrance
  caja(1.95, 2.35, 0.1, 0.42, 0.3, 0.7, 'liso', TERRA);
  caja(1.9, 2.4, 0.4, 0.5, 0.25, 0.75, 'liso', 0xb87048);
  caja(0.62, 0.82, 0.1, 0.62, 0.65, 0.85, 'concreto', BLANCO);
  caja(0.52, 0.92, 0.1, 0.2, 0.55, 0.95, 'concreto', BLANCO);
  caja(0.45, 0.99, 0.6, 0.86, 0.48, 1.02, 'liso', TERRA);

  // side walls: posts, low plinth, light tarpaulin and some glazing
  const NB = 8, paso = (D - 0.2 - ZB) / NB;
  for (let i = 0; i <= NB; i++) {
    const z = Math.min(ZB + i * paso, D - 0.2);
    caja(0, 0.09, 0.1, 2.75, z, z + 0.09, 'metal', POSTE);
    caja(W - 0.09, W, 0.1, 2.75, z, z + 0.09, 'metal', POSTE);
  }
  for (let i = 0; i < NB; i++) {
    const a = ZB + i * paso + 0.12, b = ZB + (i + 1) * paso - 0.04;
    for (const lado of ['izq', 'der']) {
      const p = lado === 'izq' ? 0.07 : W - 0.07;
      pano(lado, a, b, 0.12, 2.7, p, 'liso', i % 2 ? 0xb5b7ad : 0xa9aca2);
      pano(lado, a, b, 0.12, 0.7, lado === 'izq' ? 0.06 : W - 0.06, 'concreto', 0x8f8c82);
      if (i % 2 === 0) {
        ventana(lado, a + 0.3, b - 0.3, 1.0, 2.3, p, {vidrio: VID, marco: 0x6b716b, saliente: 0.05, nx: 2});
      }
    }
  }

  // plain back wall with service door and window
  pano('fondo', 0.08, W - 0.08, 0.12, 2.7, D - 0.09, 'liso', 0xa9aca2);
  caja(0.7, 1.65, 0.12, 2.2, D - 0.12, D - 0.04, 'metal', 0x55605a);
  ventana('fondo', 2.4, 4.3, 1.0, 2.2, D - 0.09, {vidrio: VID, marco: 0x6b716b, nx: 3});
}
