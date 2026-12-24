export const medidas = { ancho: 17.0, fondo: 18.9, alto: 15.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8a5f48, GR = 0x858a94, BL = 0xd6d6d2, LOSA = 0xb9b7b0;
  const VI = 0x2b343c, MA = 0xe4e4e0, TE = 0x77766f;
  const N = 5, H = 2.5, T = N * H, P = 13.0;

  // H-shaped massing: two wings and a recessed central core
  caja(0.05, 6.45, 0, T, 0.15, 18.75, 'ladrillo', BR);
  caja(10.55, 16.9, 0, T, 0.25, 18.7, 'ladrillo', BR);
  caja(6.45, 10.55, 0, T, 4.0, 15.55, 'ladrillo', BR);

  // Roof surfaces
  techo(0.05, 6.45, 0.15, 18.75, T + 0.02, 'concreto', TE);
  techo(10.55, 16.9, 0.25, 18.7, T + 0.02, 'concreto', TE);
  techo(6.45, 10.55, 4.0, 15.55, T + 0.02, 'concreto', TE);

  // Parapets with a pale coping
  function murete(x0, x1, z0, z1, color) {
    caja(x0, x1, T, P - 0.12, z0, z1, 'liso', color);
    caja(x0, x1, P - 0.12, P, z0, z1, 'concreto', BL);
  }
  murete(0.05, 6.45, 0.15, 0.35, BR);
  murete(10.55, 16.9, 0.25, 0.45, GR);
  murete(0.05, 6.45, 18.55, 18.75, BR);
  murete(10.55, 16.9, 18.5, 18.7, BR);
  murete(0.05, 0.25, 0.35, 18.55, GR);
  murete(16.7, 16.9, 0.45, 18.5, GR);
  murete(6.25, 6.45, 0.35, 4.0, BR);
  murete(10.55, 10.75, 0.45, 4.0, BR);
  murete(6.25, 6.45, 15.55, 18.55, BR);
  murete(10.55, 10.75, 15.55, 18.5, BR);
  murete(6.45, 10.55, 4.0, 4.2, BR);
  murete(6.45, 10.55, 15.35, 15.55, BR);

  // Stair head and water tank on the core
  caja(6.9, 10.1, T, 14.9, 7.2, 11.6, 'liso', LOSA);
  caja(6.75, 10.25, 14.9, 15.1, 7.05, 11.75, 'concreto', BL);
  pano('frente', 7.3, 8.2, T + 0.05, T + 2.05, 7.18, 'metal', 0x6d7276);
  ventana('frente', 8.7, 9.7, T + 1.1, T + 1.9, 7.2, {vidrio: VI, marco: MA});

  // Large blank grey rendered wall on the right of the facade
  caja(13.2, 16.9, 0, T, 0.13, 0.25, 'liso', GR);
  caja(13.2, 16.9, T, P, 0.13, 0.25, 'liso', GR);

  // Blank grey party walls
  pano('izq', 0.15, 18.75, 0, T, 0.03, 'liso', GR);
  pano('der', 0.25, 18.7, 0, T, 16.92, 'liso', GR);

  // White base
  caja(0.05, 6.45, 0, 0.7, 0.07, 0.15, 'liso', BL);
  caja(10.55, 16.9, 0, 0.7, 0.05, 0.25, 'liso', BL);

  for (let i = 0; i < N; i++) {
    const y = i * H, a = y + 0.9, b = y + 2.2;
    const op = {vidrio: VI, marco: MA, nx: 2};

    // Thin slab lines on the brick
    if (i > 0) {
      caja(0.05, 6.45, y - 0.09, y + 0.09, 0.1, 0.15, 'concreto', LOSA);
      caja(10.55, 13.2, y - 0.09, y + 0.09, 0.18, 0.25, 'concreto', LOSA);
      caja(6.45, 10.55, y - 0.09, y + 0.09, 3.94, 4.0, 'concreto', LOSA);
      caja(0.05, 6.45, y - 0.09, y + 0.09, 18.75, 18.8, 'concreto', LOSA);
      caja(10.55, 16.9, y - 0.09, y + 0.09, 18.7, 18.75, 'concreto', LOSA);
    }

    // Main facade: left wing
    ventana('frente', 0.6, 2.2, a, b, 0.15, op);
    ventana('frente', 2.65, 3.85, a, b, 0.15, op);
    ventana('frente', 4.3, 5.9, a, b, 0.15, op);
    // Right wing: narrow brick bay with paired windows
    ventana('frente', 10.8, 11.8, a, b, 0.25, op);
    ventana('frente', 12.05, 13.05, a, b, 0.25, op);

    // White railings on the first upper floor
    if (i === 1) {
      caja(10.6, 13.15, y + 0.02, y + 0.14, -0.15, 0.25, 'concreto', BL);
      baranda('frente', 10.65, 13.1, y + 0.14, -0.1, {alto: 0.9, color: 0xe8e8e4, cada: 0.16});
      caja(0.5, 6.0, y + 0.02, y + 0.14, -0.2, 0.15, 'concreto', BL);
      baranda('frente', 0.55, 5.95, y + 0.14, -0.15, {alto: 0.9, color: 0xe8e8e4, cada: 0.18});
    }

    // Recessed core facade
    if (i > 0) {
      ventana('frente', 7.3, 9.7, y + 0.8, b, 4.0, {vidrio: VI, marco: MA, nx: 3});
    }

    // Windows onto the front and rear courts
    ventana('der', 1.5, 2.8, a, b, 6.45, op);
    ventana('izq', 1.5, 2.8, a, b, 10.55, op);
    ventana('der', 16.4, 17.7, a, b, 6.45, op);
    ventana('izq', 16.4, 17.7, a, b, 10.55, op);

    // Rear facade
    ventana('fondo', 0.7, 2.5, a, b, 18.75, op);
    ventana('fondo', 3.8, 5.6, a, b, 18.75, op);
    ventana('fondo', 11.3, 13.1, a, b, 18.7, op);
    ventana('fondo', 14.4, 16.2, a, b, 18.7, op);
    ventana('fondo', 7.7, 9.3, a, b, 15.55, op);
  }

  // Entrance at the back of the front court
  caja(7.1, 9.9, 0, 0.12, 3.2, 4.0, 'concreto', LOSA);
  ventana('frente', 7.4, 9.6, 0.12, 2.15, 4.0, {vidrio: VI, marco: 0xd8d8d4, nx: 3});
  caja(7.0, 10.0, 2.25, 2.4, 2.9, 4.0, 'concreto', BL);
}
