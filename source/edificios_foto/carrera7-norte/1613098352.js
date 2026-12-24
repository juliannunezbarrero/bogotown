export const medidas = { ancho: 10.7, fondo: 18.2, alto: 15.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa8664b, L2 = 0x945640, C = 0x9d978c, G = 0x77756f;
  const V = 0x6f8494, M = 0xd6d5cf, N = 0x23252a, R = 0x8b8780;
  const T = 12.9, P = 13.3;
  const soffit = (x0, x1, y, z0, z1) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', C);

  // ---- Massing ----
  caja(0, 2.1, 0, 4.75, 0.6, 6.9, 'ladrillo', L);
  caja(0, 2.1, 4.75, T, 0.3, 6.9, 'ladrillo', L);
  soffit(0, 2.1, 4.75, 0.3, 0.6);
  caja(2.1, 3.95, 0, T, 1.5, 6.9, 'ladrillo', L);
  caja(3.95, 4.6, 0, T, 1.5, 4.6, 'ladrillo', L);
  caja(4.6, 8.2, 0, 4.9, 2.3, 4.6, 'ladrillo', L2);
  caja(4.6, 7.6, 4.9, T, 1.05, 4.6, 'ladrillo', L);
  caja(7.6, 10.7, 4.9, T, 1.5, 4.6, 'ladrillo', L);
  soffit(4.6, 7.6, 4.9, 1.05, 2.3);
  soffit(7.6, 10.7, 4.9, 1.5, 4.6);
  caja(3.95, 10.7, 0, T, 4.6, 18, 'ladrillo', L);
  caja(0.1, 3.95, 0, T, 12.35, 18, 'ladrillo', L);

  // ---- Roof surfaces ----
  techo(0.1, 2.1, 0.4, 6.8, T + 0.02, 'concreto', R);
  techo(2.1, 4.6, 1.6, 4.6, T + 0.02, 'concreto', R);
  techo(2.1, 3.95, 4.6, 6.8, T + 0.02, 'concreto', R);
  techo(4.6, 7.6, 1.2, 4.6, T + 0.02, 'concreto', R);
  techo(7.6, 10.6, 1.6, 4.6, T + 0.02, 'concreto', R);
  techo(3.95, 10.6, 4.6, 17.9, T + 0.02, 'concreto', R);
  techo(0.2, 3.95, 12.45, 17.9, T + 0.02, 'concreto', R);

  // ---- Parapets with concrete coping ----
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, T, P - 0.07, z0, z1, 'ladrillo', L);
    caja(x0, x1, P - 0.07, P, z0, z1, 'concreto', C);
  };
  par(0, 1.75, 0.3, 0.5);
  par(2.1, 4.6, 1.5, 1.7);
  par(4.6, 7.6, 1.05, 1.25);
  par(7.6, 10.7, 1.5, 1.7);
  par(4.6, 4.8, 1.25, 1.7);
  par(7.4, 7.6, 1.25, 1.7);
  par(0, 0.2, 0.5, 6.9);
  par(0.2, 3.95, 6.7, 6.9);
  par(3.95, 4.15, 6.9, 12.35);
  par(0.1, 3.95, 12.35, 12.55);
  par(0.1, 0.3, 12.55, 18);
  par(0.3, 10.7, 17.8, 18);
  par(10.5, 10.7, 1.7, 17.8);
  // tall brick fin at the step of the facade
  caja(1.75, 2.1, T, 14.2, 0.3, 3.6, 'ladrillo', L2);

  // ---- Set-back rooftop level ----
  caja(4.4, 10.2, T, 15, 5.2, 14.5, 'liso', 0xc9c8c2);
  caja(4.3, 10.3, 15, 15.2, 5.0, 14.6, 'concreto', C);
  ventana('frente', 4.7, 9.9, 13.15, 14.8, 5.2, { vidrio: V, marco: M, nx: 5 });
  ventana('der', 5.6, 9.6, 13.4, 14.8, 10.2, { vidrio: V, marco: M, nx: 4 });
  ventana('fondo', 5.2, 9.4, 13.4, 14.8, 14.5, { vidrio: V, marco: M, nx: 4 });
  baranda('frente', 2.15, 4.6, P, 1.6, { alto: 0.5, color: M, vidrio: 0x9fb2bc });
  baranda('frente', 4.65, 7.55, P, 1.15, { alto: 0.5, color: M, vidrio: 0x9fb2bc });
  baranda('frente', 7.65, 10.6, P, 1.6, { alto: 0.5, color: M, vidrio: 0x9fb2bc });
  // antennas
  caja(0.5, 0.56, T, 14.9, 2.5, 2.56, 'metal', 0xb5b5b2);
  caja(1.1, 1.22, T, 15.0, 3.2, 3.32, 'metal', 0xd0d0cc);
  caja(0.4, 0.66, 14.0, 14.7, 2.44, 2.5, 'liso', 0xd5d5d0);

  // ---- Upper storeys, front ----
  const pisos = [5.9, 8.4, 10.8];
  for (const y of pisos) {
    const h = y + 1.3;
    ventana('frente', 0.15, 1.15, y, h, 0.3, { vidrio: V, marco: M, nx: 2 });
    ventana('frente', 2.3, 3.9, y, h, 1.5, { vidrio: V, marco: M, nx: 3 });
    ventana('frente', 4.9, 6.45, y, h + 0.1, 1.05, { vidrio: V, marco: M, nx: 2 });
    ventana('frente', 6.75, 7.25, y, h + 0.1, 1.05, { vidrio: V, marco: M });
    ventana('frente', 8.0, 10.25, y, h + 0.1, 1.5, { vidrio: V, marco: M, nx: 3 });
    // concrete lintel bands
    caja(2.1, 4.6, h + 0.1, h + 0.28, 1.46, 1.5, 'concreto', C);
    caja(4.6, 7.6, h + 0.1, h + 0.28, 1.01, 1.05, 'concreto', C);
    caja(7.6, 10.7, h + 0.1, h + 0.28, 1.46, 1.5, 'concreto', C);
  }
  caja(4.6, 7.6, 4.9, 5.1, 1.01, 1.05, 'concreto', C);
  caja(7.6, 10.7, 4.9, 5.1, 1.46, 1.5, 'concreto', C);
  aviso('frente', 8.1, 9.7, 5.2, 5.55, 1.47, 'ALFARO', { fondo: L, tinta: 0x2a2523 });

  // ---- Lower left: garage grille and window ----
  ventana('frente', 0.15, 1.15, 3.2, 4.6, 0.6, { vidrio: V, marco: M, nx: 2 });
  pano('frente', 0.05, 0.95, 0, 2.0, 0.58, 'metal', N);
  baranda('frente', 0.05, 0.95, 0, 0.55, { alto: 2.0, color: 0x111215, cada: 0.15 });
  caja(0, 1.0, 2.0, 2.12, 0.54, 0.6, 'concreto', G);

  // ---- Raised ground floor under the overhang ----
  ventana('frente', 2.5, 3.6, 3.2, 4.5, 1.5, { vidrio: V, marco: M, nx: 2 });
  ventana('frente', 4.9, 6.2, 2.6, 4.1, 2.3, { vidrio: 0x4c5a64, marco: M, nx: 6, ny: 2 });
  ventana('frente', 6.6, 7.9, 2.6, 4.1, 2.3, { vidrio: 0x4c5a64, marco: M, nx: 6, ny: 2 });

  // brick planters
  caja(2.1, 4.6, 0, 0.9, 0.8, 1.5, 'ladrillo', L2);
  caja(4.6, 8.2, 0, 0.95, 1.15, 2.3, 'ladrillo', L2);
  caja(2.2, 4.5, 0.9, 1.15, 0.9, 1.5, 'liso', 0x4c6135);
  caja(4.7, 8.05, 0.95, 1.2, 1.27, 2.3, 'liso', 0x4c6135);

  // ---- Entrance stairs ----
  for (let i = 0; i < 9; i++) {
    caja(8.2, 10.4, 0, 0.2 * (i + 1), 1.5 + 0.3 * i, i === 8 ? 4.6 : 1.8 + 0.3 * i,
      'concreto', i % 2 ? 0x8d6a59 : 0x866352);
  }
  // sloping brick wing wall
  for (const x of [10.4, 10.7]) {
    cuad([x, 0, 1.5], [x, 0, 4.6], [x, 2.7, 4.6], [x, 0.9, 1.5], 'ladrillo', L);
  }
  pano('frente', 10.4, 10.7, 0, 0.9, 1.5, 'ladrillo', L);
  inclinado(10.4, 10.7, 0.9, 1.5, 2.7, 4.6, 'ladrillo', 0xb87456);
  // left handrail wall
  cuad([8.2, 0.9, 1.5], [8.2, 0.95, 2.3], [8.2, 2.1, 2.3], [8.2, 1.6, 1.5], 'ladrillo', L);
  // entrance doors
  ventana('frente', 8.5, 10.1, 1.8, 4.1, 4.6, { vidrio: 0x36424a, marco: 0x3a3029, nx: 3 });

  // ---- Rear facade ----
  for (const y of [0.9, 3.3, 5.9, 8.4, 10.8]) {
    ventana('fondo', 0.8, 2.6, y, y + 1.3, 18, { vidrio: V, marco: M, nx: 2 });
    ventana('fondo', 4.4, 6.4, y, y + 1.3, 18, { vidrio: V, marco: M, nx: 3 });
    ventana('fondo', 7.8, 9.8, y, y + 1.3, 18, { vidrio: V, marco: M, nx: 3 });
    // light-well windows
    ventana('izq', 7.7, 9.0, y, y + 1.3, 3.95, { vidrio: V, marco: M, nx: 2 });
    ventana('izq', 10.1, 11.4, y, y + 1.3, 3.95, { vidrio: V, marco: M, nx: 2 });
  }
  for (const y of [2.75, 5.3, 7.8, 10.25]) {
    caja(0.1, 10.7, y, y + 0.16, 18, 18.02, 'concreto', C);
  }
}
