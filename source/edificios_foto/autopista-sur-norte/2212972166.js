export const medidas = { ancho: 14, fondo: 8, alto: 4.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd9d8d2, FASCIA = 0xe6e6e2, CUBIERTA = 0xb9bcbc;
  const ZOCALO = 0x8b8a85, MARCO = 0x4a4e50, VIDRIO = 0x3d4a50, ACERO = 0x9a9d9e;
  const X0 = 0.35, X1 = 13.65, ZB = 7.65;
  const ZF = -0.9, ZR = 3.55, YA = 3.4, YR = 4.1;

  // Single-storey main volume and plinth
  caja(X0, X1, 0, 3.0, 0, ZB, 'liso', MURO);
  caja(X0 - 0.04, X1 + 0.04, 0, 0.25, -0.04, ZB + 0.04, 'concreto', ZOCALO);

  // Projecting eaves slab with pale fascia
  caja(0, 14, 2.98, YA, ZF, 8, 'liso', FASCIA);
  cuad([0, 2.975, ZF], [14, 2.975, ZF], [14, 2.975, 0], [0, 2.975, 0], 'liso', 0xc4c4bf);
  caja(0, 14, YA - 0.07, YA + 0.02, ZF - 0.04, ZF + 0.04, 'metal', ACERO);

  // Low-pitched metal roof
  cuad([0, YA, ZF], [14, YA, ZF], [14, YR, ZR], [0, YR, ZR], 'metal', CUBIERTA);
  cuad([14, YA, 8], [0, YA, 8], [0, YR, ZR], [14, YR, ZR], 'metal', CUBIERTA);
  // Gable ends
  for (const x of [0, 14]) {
    cuad([x, YA, ZF], [x, YA, 8], [x, YR, ZR], [x, YR, ZR], 'liso', FASCIA);
  }
  // Ridge cap and sheet seams
  caja(0, 14, YR - 0.05, YR + 0.05, ZR - 0.15, ZR + 0.15, 'metal', ACERO);
  for (let i = 1; i < 14; i++) {
    const a = i - 0.025, b = i + 0.025;
    cuad([a, YA + 0.02, ZF], [b, YA + 0.02, ZF], [b, YR + 0.02, ZR], [a, YR + 0.02, ZR], 'metal', 0xa3a7a8);
    cuad([a, YA + 0.02, 8], [b, YA + 0.02, 8], [b, YR + 0.02, ZR], [a, YR + 0.02, ZR], 'metal', 0xa3a7a8);
  }

  // Slim canopy posts
  for (let i = 0; i <= 5; i++) {
    const x = 0.45 + i * 2.62;
    caja(x - 0.05, x + 0.05, 0, 3.0, -0.8, -0.7, 'metal', ACERO);
  }

  // Glazed main facade: five bays, entrance in the middle
  const paso = (X1 - X0) / 5;
  for (let i = 0; i < 5; i++) {
    const a = X0 + i * paso + 0.16, b = X0 + (i + 1) * paso - 0.16;
    if (i === 2) {
      ventana('frente', a, b, 0.06, 2.3, -0.05, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
      ventana('frente', a, b, 2.34, 2.85, -0.01, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
      const m = (a + b) / 2;
      caja(m - 0.16, m - 0.12, 0.9, 1.4, -0.14, -0.04, 'metal', 0xd0d0d0);
      caja(m + 0.12, m + 0.16, 0.9, 1.4, -0.14, -0.04, 'metal', 0xd0d0d0);
    } else {
      ventana('frente', a, b, 0.6, 2.8, -0.01, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1});
    }
  }

  // Side facades
  for (let i = 0; i < 3; i++) {
    const a = 0.55 + i * 2.4, b = a + 1.75;
    ventana('izq', a, b, 1.0, 2.6, X0 - 0.01, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
    ventana('der', a, b, 1.0, 2.6, X1 + 0.01, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  }

  // Back: high windows and a service door
  for (let i = 0; i < 5; i++) {
    const a = X0 + i * paso + 0.5, b = X0 + (i + 1) * paso - 0.5;
    if (i === 3) {
      caja(a + 0.3, a + 1.3, 0, 2.15, ZB - 0.02, ZB + 0.07, 'metal', 0x777b7c);
    } else {
      ventana('fondo', a, b, 1.6, 2.6, ZB + 0.01, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
    }
  }
}
