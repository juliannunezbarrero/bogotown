export const medidas = { ancho: 9.8, fondo: 7.3, alto: 4.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e3dd, AZUL = 0x5b6878, AZUL_OSC = 0x3b4552, JUNTA = 0x4e5a69;
  const ZOCALO = 0xa9aaa6, VIDRIO = 0x4a555c, MARCO = 0xb9bcbc, ALERO = 0xcfd0cc, CUBIERTA = 0x8a8d8e;
  const H = 2.8;

  // White walls, set back under the eaves, with a recessed entrance on the right
  caja(0.7, 3.8, 0, H, 0.6, 5.7, 'liso', BLANCO);
  caja(3.8, 7.7, 0, H, 0.6, 6.6, 'liso', BLANCO);
  caja(7.7, 9.0, 0, H, 0.6, 1.9, 'liso', BLANCO);
  caja(7.7, 9.0, 0, H, 3.7, 6.6, 'liso', BLANCO);
  caja(7.7, 9.0, 0, 0.1, 1.9, 3.7, 'concreto', ZOCALO);

  // Base course
  caja(0.67, 9.03, 0, 0.18, 0.57, 0.62, 'concreto', ZOCALO);
  caja(0.67, 0.72, 0, 0.18, 0.62, 5.73, 'concreto', ZOCALO);
  caja(0.72, 3.8, 0, 0.18, 5.68, 5.73, 'concreto', ZOCALO);
  caja(3.77, 9.03, 0, 0.18, 6.58, 6.63, 'concreto', ZOCALO);
  caja(8.98, 9.03, 0, 0.18, 0.62, 1.9, 'concreto', ZOCALO);
  caja(8.98, 9.03, 0, 0.18, 3.7, 6.58, 'concreto', ZOCALO);

  // Roof slab and soffit
  caja(0.15, 3.2, 2.78, 3.8, 0.15, 6.15, 'liso', ALERO);
  caja(3.2, 9.55, 2.78, 3.8, 0.15, 7.15, 'liso', ALERO);
  techo(0.18, 3.2, 0.18, 6.12, 3.82, 'concreto', CUBIERTA);
  techo(3.2, 9.52, 0.18, 7.12, 3.82, 'concreto', CUBIERTA);

  // Deep blue-grey fascia with a dark coping
  const borde = (x0, x1, z0, z1) => {
    caja(x0, x1, 2.7, 4.08, z0, z1, 'liso', AZUL);
    caja(x0 - 0.03, x1 + 0.03, 4.08, 4.15, z0 - 0.03, z1 + 0.03, 'metal', AZUL_OSC);
  };
  borde(0.04, 9.66, 0.04, 0.18);
  borde(0.04, 0.18, 0.18, 6.12);
  borde(0.04, 3.27, 6.12, 6.26);
  borde(3.13, 3.27, 6.26, 7.12);
  borde(3.13, 9.66, 7.12, 7.26);
  borde(9.52, 9.66, 0.18, 7.12);

  // Fine fascia panel joints
  for (let i = 1; i < 8; i++) {
    const x = 0.04 + i * 9.62 / 8;
    pano('frente', x - 0.01, x + 0.01, 2.72, 4.07, 0.03, 'liso', JUNTA);
    if (x > 3.4) pano('fondo', x - 0.01, x + 0.01, 2.72, 4.07, 7.27, 'liso', JUNTA);
  }
  for (let i = 1; i < 6; i++) {
    const z = i * 1.2;
    if (z < 6.1) pano('izq', z - 0.01, z + 0.01, 2.72, 4.07, 0.03, 'liso', JUNTA);
    pano('der', z - 0.01, z + 0.01, 2.72, 4.07, 9.67, 'liso', JUNTA);
  }

  // Windows with projecting sills
  const vano = (cara, a0, a1, p, nx) => {
    ventana(cara, a0, a1, 1.0, 2.35, p, { vidrio: VIDRIO, marco: MARCO, grosor: 0.06, nx: nx, ny: 1 });
    const b0 = a0 - 0.06, b1 = a1 + 0.06;
    if (cara === 'frente') caja(b0, b1, 0.92, 1.0, p - 0.1, p + 0.02, 'concreto', ALERO);
    if (cara === 'fondo') caja(b0, b1, 0.92, 1.0, p - 0.02, p + 0.1, 'concreto', ALERO);
    if (cara === 'izq') caja(p - 0.1, p + 0.02, 0.92, 1.0, b0, b1, 'concreto', ALERO);
    if (cara === 'der') caja(p - 0.02, p + 0.1, 0.92, 1.0, b0, b1, 'concreto', ALERO);
  };
  vano('frente', 1.15, 3.35, 0.6, 3);
  vano('frente', 7.05, 8.6, 0.6, 2);
  vano('izq', 0.95, 2.2, 0.7, 2);
  vano('izq', 3.0, 5.3, 0.7, 3);
  vano('der', 4.5, 6.2, 9.0, 3);
  vano('fondo', 4.6, 5.8, 6.6, 2);

  // Recessed entrance: glazed door and sidelight
  ventana('der', 2.05, 2.95, 0.1, 2.3, 7.7, { vidrio: VIDRIO, marco: 0x6d7376, grosor: 0.08, nx: 1, ny: 1 });
  ventana('der', 3.0, 3.55, 1.0, 2.3, 7.7, { vidrio: VIDRIO, marco: MARCO, nx: 1, ny: 1 });
  caja(7.7, 7.8, 1.1, 1.25, 2.78, 2.83, 'metal', 0xd0d2d2);

  // Plain rear service door
  caja(7.2, 8.1, 0, 2.2, 6.58, 6.66, 'metal', 0x858d93);
}
