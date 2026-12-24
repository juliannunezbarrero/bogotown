export const medidas = { ancho: 6.1, fondo: 6.1, alto: 2.72 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const blanco = 0xe4e5e2, losa = 0xc9cac6, zocalo = 0xa9aaa2;
  const oscuro = 0x23282b, marco = 0x34393b, vidrio = 0x1b2226;
  const X0 = 0.12, X1 = 5.98, Z0 = 0, Z1 = 5.96, H = 2.46;

  // Main single-storey whitewashed volume
  caja(X0, X1, 0, H, Z0, Z1, 'liso', blanco);

  // Weathered base course (interrupted at the doors)
  caja(X0, 2.44, 0, 0.18, -0.025, 0.02, 'concreto', zocalo);
  caja(3.5, 3.72, 0, 0.18, -0.025, 0.02, 'concreto', zocalo);
  caja(4.78, X1, 0, 0.18, -0.025, 0.02, 'concreto', zocalo);
  pano('izq', Z0, Z1, 0, 0.18, X0 - 0.012, 'concreto', zocalo);
  pano('der', Z0, Z1, 0, 0.18, X1 + 0.012, 'concreto', zocalo);
  pano('fondo', X0, X1, 0, 0.18, Z1 + 0.012, 'concreto', zocalo);

  // Thin flat roof slab with a small overhang
  caja(0, 6.1, H, 2.62, -0.22, 6.1, 'concreto', losa);
  // Low raised edge around the roof
  caja(0, 6.1, 2.62, 2.72, -0.22, -0.1, 'liso', blanco);
  caja(0, 6.1, 2.62, 2.72, 5.98, 6.1, 'liso', blanco);
  caja(0, 0.12, 2.62, 2.72, -0.1, 5.98, 'liso', blanco);
  caja(5.98, 6.1, 2.62, 2.72, -0.1, 5.98, 'liso', blanco);
  techo(0.12, 5.98, -0.1, 5.98, 2.63, 'concreto', 0xa7a9a5);

  // Two dark openings, right of centre on the facade
  const puertas = [[2.5, 3.44], [3.78, 4.72]];
  for (const [a, b] of puertas) {
    ventana('frente', a, b, 0.06, 2.12, Z0 - 0.01,
      {vidrio: vidrio, marco: marco, grosor: 0.07, saliente: 0.05, nx: 1, ny: 2});
    // Metal lower panel, handle and threshold
    caja(a + 0.09, b - 0.09, 0.12, 0.92, -0.045, 0.01, 'metal', oscuro);
    caja(b - 0.19, b - 0.14, 1.12, 1.27, -0.07, 0.01, 'metal', 0x8b8f90);
    caja(a - 0.05, b + 0.05, 0, 0.06, -0.12, 0.02, 'concreto', zocalo);
  }

  // Small high window on the left side
  ventana('izq', 1.5, 2.3, 1.35, 2.0, X0 - 0.01,
    {vidrio: 0x2b3439, marco: marco, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});
  caja(X0 - 0.07, X0 + 0.02, 1.28, 1.35, 1.44, 2.36, 'concreto', losa);

  // Inferred small rear vent window; right side is a blank wall
  ventana('fondo', 2.6, 3.5, 1.45, 2.0, Z1 + 0.01,
    {vidrio: 0x2b3439, marco: marco, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});
  caja(2.54, 3.56, 1.38, 1.45, Z1 - 0.02, Z1 + 0.07, 'concreto', losa);
}
