export const medidas = { ancho: 10, fondo: 22.8, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, D = 22.8, ZR = 11, YE = 3.5, YR = 6.6;
  const blanco = 0xd9dbdc, gris = 0x4a4e53, teja = 0xa39e94, tejaOsc = 0x8b867d, muro = 0xc4c5c4;
  const yF = z => YE + (YR - YE) * z / ZR;
  const yB = z => YE + (YR - YE) * (D - z) / (D - ZR);

  // Main volume
  caja(0, W, 0, YE, 0, D, 'liso', blanco);

  // Gable party walls
  for (const x of [0.02, W - 0.02]) {
    cuad([x, YE - 0.05, 0], [x, YE - 0.05, D], [x, YR, ZR + 0.05], [x, YR, ZR - 0.05], 'concreto', muro);
  }

  // Corrugated fibre-cement gable roof
  const n = 44, paso = W / n, h = 0.06;
  for (let i = 0; i < n; i++) {
    const a = i * paso, m = a + paso / 2, b = a + paso;
    cuad([a, YE, 0], [m, YE + h, 0], [m, YR + h, ZR], [a, YR, ZR], 'concreto', teja);
    cuad([m, YE + h, 0], [b, YE, 0], [b, YR, ZR], [m, YR + h, ZR], 'concreto', tejaOsc);
    cuad([a, YE, D], [m, YE + h, D], [m, YR + h, ZR], [a, YR, ZR], 'concreto', teja);
    cuad([m, YE + h, D], [b, YE, D], [b, YR, ZR], [m, YR + h, ZR], 'concreto', tejaOsc);
  }
  // Sheet overlaps
  for (let k = 1; k < 6; k++) {
    const z = k * ZR / 6;
    inclinado(0, W, yF(z) + 0.065, z, yF(z + 0.09) + 0.065, z + 0.09, 'concreto', 0x77736b);
    const zb = D - k * (D - ZR) / 6;
    inclinado(0, W, yB(zb) + 0.065, zb, yB(zb - 0.09) + 0.065, zb - 0.09, 'concreto', 0x77736b);
  }
  // Ridge cap
  caja(0, W, YR - 0.05, YR + 0.12, ZR - 0.16, ZR + 0.16, 'concreto', 0xb5b0a6);

  // Translucent roof sheets on the left
  for (const [x, z] of [[1.7, 2.6], [2.5, 5.2], [1.2, 7.4]]) {
    inclinado(x, x + 0.6, yF(z) + 0.075, z, yF(z + 1.3) + 0.075, z + 1.3, 'liso', 0xd6d8d5);
  }

  // Low edge parapets along the party lines
  for (const [a, b] of [[0, 0.16], [W - 0.16, W]]) {
    inclinado(a, b, YE + 0.2, 0, YR + 0.18, ZR, 'concreto', 0x85878a);
    inclinado(a, b, YE + 0.2, D, YR + 0.18, ZR, 'concreto', 0x85878a);
    for (const x of [a, b]) {
      cuad([x, YE - 0.05, 0], [x, YE + 0.2, 0], [x, YR + 0.18, ZR], [x, YR - 0.05, ZR], 'liso', 0x85878a);
      cuad([x, YE - 0.05, D], [x, YE + 0.2, D], [x, YR + 0.18, ZR], [x, YR - 0.05, ZR], 'liso', 0x85878a);
    }
  }

  // Dormer with its horizontal window
  const d0 = 4.4, d1 = 8.3, dz = 2.2;
  caja(d0, d1, 3.8, 5.4, dz, 6.7, 'liso', 0xe2e4e5);
  for (const x of [d0, d1]) {
    cuad([x, 3.8, dz], [x, 5.47, dz], [x, 6.09, 9.2], [x, 5.95, 9.2], 'liso', 0x8d9297);
  }
  caja(d0 - 0.12, d1 + 0.12, 5.3, 5.48, dz - 0.3, dz + 0.1, 'liso', 0xeceeee);
  const nd = 18, pd = (d1 - d0 + 0.24) / nd;
  for (let i = 0; i < nd; i++) {
    const a = d0 - 0.12 + i * pd, m = a + pd / 2, b = a + pd;
    cuad([a, 5.48, dz - 0.3], [m, 5.54, dz - 0.3], [m, 6.16, 9.25], [a, 6.1, 9.25], 'concreto', teja);
    cuad([m, 5.54, dz - 0.3], [b, 5.48, dz - 0.3], [b, 6.1, 9.25], [m, 6.16, 9.25], 'concreto', tejaOsc);
  }
  ventana('frente', 5.0, 7.1, 4.4, 5.2, dz, { vidrio: 0x4b565d, marco: 0xf0f1f1, nx: 6, ny: 2, grosor: 0.05 });
  caja(4.9, 7.2, 4.29, 4.37, dz - 0.1, dz, 'liso', 0xeceeee);

  // White front fascia / eave
  caja(0, W, 3.12, 3.72, -0.45, 0.15, 'liso', 0xe4e6e6);
  caja(0, W, 3.7, 3.77, -0.5, 0.18, 'metal', 0xb9bcbe);
  caja(0, W, 3.04, 3.13, -0.38, 0, 'liso', 0x6c7074);

  // Dark horizontal stripes on the facade
  for (const [a, b] of [[0, 0.4], [0.88, 1.32], [1.8, 2.24], [2.68, 3.04]]) {
    caja(0, W, a, b, -0.035, 0, 'liso', gris);
  }

  // Ground floor: glazed entrance, shop window, striped roller door
  caja(0.5, 1.7, 0, 2.5, -0.06, 0, 'metal', 0x34383c);
  ventana('frente', 0.58, 1.62, 0.08, 2.42, -0.06, { vidrio: 0x46525a, marco: 0x2f3336, nx: 1, ny: 2 });
  caja(1.4, 1.45, 1.0, 1.4, -0.17, -0.06, 'metal', 0xb9bcbe);

  caja(2.2, 4.4, 0.85, 2.5, -0.06, 0, 'metal', 0x34383c);
  ventana('frente', 2.28, 4.32, 0.93, 2.42, -0.06, { vidrio: 0x4b5860, marco: 0xd5d7d8, nx: 3, ny: 1 });

  for (const x of [5.1, 9.3]) caja(x, x + 0.08, 0, 2.7, -0.09, 0, 'metal', 0x767b7f);
  caja(5.1, 9.38, 2.64, 2.76, -0.09, 0, 'metal', 0x767b7f);
  for (let y = 0.2; y < 2.6; y += 0.2) {
    caja(5.18, 9.3, y, y + 0.02, -0.05, 0, 'metal', 0x8b9094);
  }
  caja(7.22, 7.26, 0, 2.64, -0.06, 0, 'metal', 0x767b7f);

  // Back facade
  caja(0, W, 3.3, 3.5, D - 0.12, D, 'concreto', 0x9a9b99);
  ventana('fondo', 1.2, 3.2, 1.1, 2.4, D - 0.08, { vidrio: 0x4b565d, marco: 0xd5d7d8, nx: 3, saliente: 0.07 });
  ventana('fondo', 6.6, 8.6, 1.1, 2.4, D - 0.08, { vidrio: 0x4b565d, marco: 0xd5d7d8, nx: 3, saliente: 0.07 });
  pano('fondo', 1.2, 3.2, 1.1, 2.4, D, 'vidrio', 0x4b565d);
  pano('fondo', 6.6, 8.6, 1.1, 2.4, D, 'vidrio', 0x4b565d);
  pano('fondo', 4.4, 5.4, 0, 2.2, D, 'metal', 0x777c80);
}
