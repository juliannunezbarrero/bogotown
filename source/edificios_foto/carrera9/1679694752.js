// The marked building is the low, flat-roofed brick pavilion behind the sports court (photos 3 and 4).
// In photos 1 and 2 the mural wall and trees hide it; that wall and the mesh fence are foreground, so they are not modelled.
// The visible brick face looks blank: the high windows, doors, sides, back and roof details are inferred.
export const medidas = { ancho: 9.2, fondo: 33.3, alto: 3.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LADRILLO = 0xa9735f;
  const PILASTRA = 0x9c6754;
  const CONCRETO = 0xc8c3b8;
  const ZOCALO = 0x8b857b;
  const CUBIERTA = 0xaaa9a3;
  const VIDRIO = 0x4a5a62;
  const MARCO = 0xd2cfc6;
  const PUERTA = 0x4d5a55;

  const X0 = 0.2, X1 = 9.0, Z0 = 0, Z1 = 33.1, H = 3.1;

  // Main single-storey brick volume
  caja(X0, X1, 0, H, Z0, Z1, 'ladrillo', LADRILLO);

  // Low concrete plinth
  caja(X0 - 0.04, X1 + 0.04, 0, 0.18, Z0 - 0.04, Z1 + 0.04, 'concreto', ZOCALO);

  // Thin pale roof slab with a small overhang
  caja(0, 9.2, H, H + 0.2, -0.3, 33.3, 'concreto', CONCRETO);

  // Roof sheeting and joints
  caja(0.15, 9.05, H + 0.2, H + 0.26, -0.15, 33.15, 'metal', CUBIERTA);
  for (let i = 1; i < 16; i++) {
    const z = -0.15 + i * (33.3 / 16);
    caja(0.15, 9.05, H + 0.26, H + 0.3, z - 0.03, z + 0.03, 'metal', 0x92918b);
  }
  // Low roof vents
  for (let i = 0; i < 3; i++) {
    const z = 7 + i * 9.5;
    caja(4.3, 4.9, H + 0.26, H + 0.4, z, z + 0.6, 'metal', 0x85857f);
  }

  // Front: mostly blank brick with a narrow high window band
  rejilla(0.6, 8.6, 2.3, 2.95, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, Z0, {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});
  }, {margenX: 0.12, margenY: 0});
  caja(0.6, 8.6, 2.2, 2.28, Z0 - 0.07, Z0 + 0.05, 'concreto', CONCRETO);

  // Side facades: shallow brick piers and high windows
  const n = 8;
  const paso = (Z1 - Z0) / n;
  for (let i = 0; i <= n; i++) {
    const c = Math.min(Math.max(Z0 + i * paso, Z0 + 0.15), Z1 - 0.15);
    caja(X1 - 0.02, X1 + 0.08, 0, H, c - 0.15, c + 0.15, 'ladrillo', PILASTRA);
    caja(X0 - 0.08, X0 + 0.02, 0, H, c - 0.15, c + 0.15, 'ladrillo', PILASTRA);
  }
  for (let i = 0; i < n; i++) {
    const a = Z0 + i * paso + 0.7;
    const b = Z0 + (i + 1) * paso - 0.7;
    ventana('izq', a, b, 2.2, 2.9, X0, {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 3, ny: 1});
    if (i === 1 || i === 5) {
      const m = (a + b) / 2;
      caja(X1 - 0.02, X1 + 0.06, 0, 2.3, m - 0.65, m + 0.65, 'metal', MARCO);
      caja(X1, X1 + 0.09, 0.02, 2.22, m - 0.57, m - 0.02, 'metal', PUERTA);
      caja(X1, X1 + 0.09, 0.02, 2.22, m + 0.02, m + 0.57, 'metal', PUERTA);
    } else {
      ventana('der', a, b, 1.5, 2.7, X1, {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 3, ny: 1});
    }
  }

  // Back: plain brick with two small windows and a service door
  ventana('fondo', 1.2, 2.8, 2.1, 2.8, Z1, {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
  ventana('fondo', 6.4, 8.0, 2.1, 2.8, Z1, {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
  caja(4.1, 5.1, 0, 2.2, Z1 - 0.02, Z1 + 0.07, 'metal', PUERTA);
}
