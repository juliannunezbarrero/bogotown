export const medidas = { ancho: 6.3, fondo: 4.3, alto: 3.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xc9c7bf, ZOCALO = 0x85827a, OSCURO = 0x2c2f31, BORDE = 0x43484a;
  const VIGA = 0xb4b3ac, MARCO = 0x33383a, VIDRIO = 0x5d6e74, CUBIERTA = 0x55585a;
  const X0 = 0.3, X1 = 6.0, Z0 = 0, Z1 = 4.0;

  // Main single-storey volume and plinth
  caja(X0, X1, 0, 2.7, Z0, Z1, 'liso', MURO);
  caja(X0 - 0.05, X1 + 0.05, 0, 0.35, Z0 - 0.05, Z1 + 0.05, 'concreto', ZOCALO);

  // Pale perimeter beam under the roof
  caja(X0 - 0.1, X1 + 0.1, 2.6, 2.86, Z0 - 0.12, Z1 + 0.1, 'liso', VIGA);

  // Thin, dark, overhanging flat roof
  caja(0, 6.3, 2.86, 3.02, -0.65, 4.3, 'metal', OSCURO);
  caja(0.06, 6.24, 3.02, 3.1, -0.59, 4.24, 'metal', BORDE);
  techo(0.12, 6.18, -0.53, 4.18, 3.115, 'metal', CUBIERTA);

  // Roof sheet ribs
  for (let i = 0; i < 11; i++) {
    const x = 0.4 + i * 0.55;
    caja(x - 0.02, x + 0.02, 3.09, 3.145, -0.5, 4.15, 'metal', BORDE);
  }

  // Brackets carrying the front eave
  for (let i = 0; i < 5; i++) {
    const x = 0.45 + i * 1.35;
    caja(x - 0.04, x + 0.04, 2.74, 2.87, -0.58, 0.02, 'metal', OSCURO);
  }

  // Dark gutter pipe below the front eave
  caja(0.2, 6.1, 2.78, 2.87, -0.63, -0.54, 'metal', OSCURO);

  // Vent pipe with cap
  caja(5.0, 5.16, 3.08, 3.72, 1.6, 1.76, 'metal', BORDE);
  caja(4.94, 5.22, 3.7, 3.8, 1.54, 1.82, 'metal', OSCURO);

  // Main facade: three window bays and a door
  rejilla(0.5, 4.55, 1.0, 2.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, Z0, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
    caja(a0 - 0.04, a1 + 0.04, y0 - 0.08, y0, -0.1, 0.02, 'concreto', ZOCALO);
  }, {margenX: 0.1, margenY: 0});
  caja(4.72, 5.72, 0, 2.4, -0.07, 0.02, 'metal', MARCO);
  pano('frente', 4.8, 5.64, 0.08, 1.1, -0.08, 'metal', 0x596064);
  ventana('frente', 4.8, 5.64, 1.15, 2.32, -0.07, {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.03});
  caja(5.52, 5.57, 0.95, 1.12, -0.13, -0.06, 'metal', 0xa8abab);
  caja(4.62, 5.82, 0, 0.12, -0.45, 0.02, 'concreto', ZOCALO);

  // Side facades
  ventana('izq', 0.6, 1.9, 1.2, 2.4, X0, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  ventana('izq', 2.2, 3.5, 1.2, 2.4, X0, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  ventana('der', 1.2, 2.8, 1.2, 2.4, X1, {vidrio: VIDRIO, marco: MARCO, nx: 2});

  // Back: high service windows and a blind metal door
  ventana('fondo', 0.8, 2.0, 1.8, 2.4, Z1, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  ventana('fondo', 2.5, 3.7, 1.8, 2.4, Z1, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  caja(4.5, 5.4, 0, 2.2, 3.98, 4.07, 'metal', 0x596064);

  // Rear downpipe
  caja(5.75, 5.84, 0, 2.88, 3.98, 4.12, 'metal', BORDE);
}
