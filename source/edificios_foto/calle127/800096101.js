export const medidas = { ancho: 10.5, fondo: 25, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.5, D = 23.5;
  const blanco = 0xe6e4df, blanco2 = 0xf0efeb, sombra = 0xcfcdc8, gris = 0x8f8f8c;
  const vidrioPB = 0x6f8585, vidrioP2 = 0x59636a, marcoClaro = 0xb9bdbb, marcoOsc = 0x4a4a48;

  // Main volume
  caja(0, W, 0, 6.45, 0, D, 'liso', blanco);

  // Parapets and front cornice
  caja(0, W, 6.45, 6.63, 0, 0.22, 'liso', blanco);
  caja(0, W, 6.52, 6.66, -0.14, 0.24, 'liso', blanco2);
  caja(0, W, 6.45, 6.6, D - 0.2, D, 'liso', sombra);

  // Low pitched roof behind the parapet
  const zr = D / 2, yr = 7.4;
  inclinado(0, W, 6.46, 0.2, yr, zr, 'liso', 0xa39a90);
  inclinado(0, W, yr, zr, 6.46, D - 0.18, 'liso', 0xa39a90);
  for (const x of [0, W]) {
    cuad([x, 6.45, 0.2], [x, yr, zr], [x, 6.45, D - 0.18], [x, 6.45, zr], 'liso', sombra);
  }
  caja(0, W, yr - 0.08, yr + 0.06, zr - 0.15, zr + 0.15, 'liso', 0x8b6a58);
  // Clay tile edge behind the cornice
  for (let i = 0; i < 26; i++) {
    const x = 0.1 + i * 0.4;
    caja(x, x + 0.24, 6.6, 6.72, 0.1, 0.5, 'liso', 0x8a6a58);
  }

  // Deep canopy with sign fascia
  caja(0, W, 3.67, 4.5, -1.3, 0, 'liso', blanco2);
  inclinado(0, W, 4.5, -1.3, 4.78, 0, 'concreto', 0xa9a7a1);
  for (const x of [0, W]) {
    cuad([x, 4.5, -1.3], [x, 4.78, 0], [x, 4.5, 0], [x, 4.5, -0.6], 'liso', sombra);
  }
  caja(0, W, 4.46, 4.54, -1.34, -1.24, 'liso', 0xb5b3ad);
  caja(0, W, 4.74, 4.84, -0.1, 0, 'concreto', 0x77756f);

  // Main sign
  caja(0.05, 6.45, 3.72, 4.45, -1.35, -1.3, 'liso', 0xf3f3ef);
  pano('frente', 0.1, 0.72, 3.8, 4.4, -1.36, 'liso', 0x6e4a34);
  pano('frente', 0.18, 0.4, 3.86, 4.34, -1.37, 'liso', 0xa98256);
  pano('frente', 0.46, 0.66, 3.86, 4.22, -1.37, 'liso', 0x3f2c22);
  aviso('frente', 0.76, 5.3, 4.0, 4.43, -1.36, 'Inmobiliaria 127', {fondo: 0xf3f3ef, tinta: 0x2f8a55});
  aviso('frente', 3.0, 6.35, 3.75, 3.98, -1.36, 'Asesoría Jurídica y Empresarial  Tel: 2143453', {fondo: 0xf3f3ef, tinta: 0x222222});

  // Upper windows with security grilles
  const reja = (a0, a1, y0, y1, nx, paso) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: vidrioP2, marco: marcoOsc, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1});
    const n = Math.round((a1 - a0) / paso);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.009, x + 0.009, y0, y1, -0.075, 0, 'metal', 0x9a9a96);
    }
    for (let j = 1; j < 5; j++) {
      const y = y0 + (y1 - y0) * j / 5;
      caja(a0, a1, y - 0.009, y + 0.009, -0.08, 0, 'metal', 0x9a9a96);
    }
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.08, y0, -0.1, 0, 'liso', sombra);
  };
  reja(1.2, 6.1, 4.98, 6.2, 5, 0.16);
  reja(7.05, 9.55, 4.98, 6.12, 3, 0.16);
  // For-sale notice on the right window
  caja(7.6, 8.3, 5.4, 5.88, -0.1, 0, 'liso', 0xf2f0ec);
  aviso('frente', 7.6, 8.3, 5.64, 5.88, -0.11, 'SE VENDE', {fondo: 0xf2f0ec, tinta: 0xc4322c});
  aviso('frente', 7.6, 8.3, 5.4, 5.64, -0.11, '3123059838', {fondo: 0xf2f0ec, tinta: 0x222222});

  // Ground floor: entrance door
  caja(0.88, 2.27, 0, 0.1, -0.12, 0, 'concreto', 0x77736d);
  ventana('frente', 0.95, 2.2, 0.1, 2.5, 0, {vidrio: 0x23282a, marco: 0x2c2b2a, grosor: 0.08, saliente: 0.05, nx: 2, ny: 1});
  caja(1.5, 1.54, 0.95, 1.45, -0.1, 0, 'metal', 0xb8b8b4);
  caja(1.62, 1.92, 2.58, 2.7, -0.03, 0, 'liso', 0x3a3a38);
  aviso('frente', 1.62, 1.92, 2.58, 2.7, -0.04, '20-40', {fondo: 0x3a3a38, tinta: 0xf0f0f0});

  // Shopfront glazing: four-pane window
  const xs = [2.45, 3.58, 4.43, 5.32, 6.2];
  for (let i = 0; i < 4; i++) {
    ventana('frente', xs[i], xs[i + 1], 0.12, 2.45, 0, {vidrio: vidrioPB, marco: marcoClaro, grosor: 0.045, saliente: 0.05});
  }
  caja(3.66, 3.69, 0.95, 1.4, -0.09, 0, 'metal', 0xd0d0cc);
  // Single large pane
  ventana('frente', 6.5, 8.2, 0.12, 2.45, 0, {vidrio: vidrioPB, marco: marcoClaro, grosor: 0.05, saliente: 0.05});
  // Small red alarm sticker
  caja(7.93, 8.13, 2.18, 2.36, -0.07, 0, 'liso', 0x8e2426);
  pano('frente', 7.98, 8.08, 2.23, 2.31, -0.08, 'liso', 0xeeeeee);

  // Plinth
  caja(2.4, 8.25, 0, 0.1, -0.06, 0, 'concreto', 0x6f6d68);
  caja(8.25, W, 0, 0.16, -0.05, 0, 'concreto', 0x65625d);

  // White meter cabinet beside the door
  caja(0.02, 0.84, 0, 1.68, -0.65, 0, 'liso', blanco2);
  caja(0, 0.88, 1.68, 1.78, -0.7, 0, 'liso', 0xdddbd5);
  caja(0.16, 0.7, 1.78, 1.88, -0.6, 0, 'liso', blanco2);
  ventana('frente', 0.2, 0.66, 1.05, 1.52, -0.65, {vidrio: 0x4e5557, marco: 0x9b9b97, grosor: 0.04, saliente: 0.03});
  aviso('frente', 0.24, 0.6, 0.72, 0.94, -0.66, 'AVISO', {fondo: 0xf4f4f0, tinta: 0xb03a34});
  pano('der', -0.5, -0.15, 1.05, 1.5, 0.85, 'metal', 0x5c6062);

  // Camera under the canopy
  caja(7.96, 8.02, 3.45, 3.67, -0.5, -0.44, 'metal', 0x8a8a86);
  caja(7.9, 8.08, 3.34, 3.47, -0.66, -0.36, 'liso', 0xd8d8d4);

  // Drainpipe and cable at the right end
  caja(10.26, 10.34, 4.7, 6.52, -0.09, 0, 'metal', 0xc9c7c2);
  caja(10.08, 10.1, 4.7, 6.52, -0.025, 0, 'liso', 0x3b3b3b);
  // Joints with the neighbours
  caja(10.46, W, 0.16, 3.67, -0.012, 0, 'liso', gris);
  caja(0, 0.03, 4.84, 6.52, -0.012, 0, 'liso', gris);

  // Back facade (inferred)
  rejilla(0.7, 9.8, 4.5, 5.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: vidrioP2, marco: marcoOsc, nx: 3});
  }, {margenX: 0.45, margenY: 0});
  ventana('fondo', 1.2, 3.6, 1.0, 2.4, D, {vidrio: vidrioP2, marco: marcoOsc, nx: 3});
  ventana('fondo', 6.4, 9.0, 1.0, 2.4, D, {vidrio: vidrioP2, marco: marcoOsc, nx: 3});
  caja(4.6, 5.6, 0, 2.2, D, D + 0.05, 'metal', 0x6b6e6e);
  caja(0, W, 3.2, 3.35, D, D + 0.06, 'liso', sombra);
}
