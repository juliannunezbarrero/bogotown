export const medidas = { ancho: 12.2, fondo: 21.9, alto: 20.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694f, BR2 = 0x98593f, CO = 0xa9a49a, MA = 0xd8d6cf, OS = 0x35332f;
  const VI = 0x8fa3ad, VO = 0x59666c, TE = 0x8b8780;
  const X0 = 0.1, X1 = 11.9, F = 0.5, N = 0.75, ZB = 21.8;
  const H = 2.65, Y0 = 2.9, TOP = Y0 + 5 * H;

  // Main volumes, with the light well at the back left
  caja(X0, X1, 0, TOP, N, 16.4, 'ladrillo', BR);
  caja(3.6, X1, 0, TOP, 16.4, 19.4, 'ladrillo', BR);
  caja(X0, X1, 0, TOP, 19.4, ZB, 'ladrillo', BR);
  techo(X0, X1, N, 16.4, TOP + 0.02, 'concreto', TE);
  techo(3.6, X1, 16.4, 19.4, TOP + 0.02, 'concreto', TE);
  techo(X0, X1, 19.4, ZB, TOP + 0.02, 'concreto', TE);

  // Front brick piers (openings are recessed between them)
  const piers = [[X0, 0.8], [3.5, 4.6], [7.4, 8.0], [10.0, X1]];
  for (const [a, b] of piers) caja(a, b, 0, TOP, F, N, 'ladrillo', BR);

  // Wide window columns
  for (const [a, b] of [[0.8, 3.5], [4.6, 7.4]]) {
    caja(a, b, 2.5, Y0 + 0.55, F, N, 'ladrillo', BR);
    for (let i = 0; i < 5; i++) {
      const y = Y0 + i * H;
      const up = i < 4 ? y + H + 0.55 : TOP;
      caja(a, b, y + 2.2, up, F, N, 'ladrillo', BR);
      caja(a, b, y + 0.5, y + 0.56, F - 0.06, N, 'concreto', CO);
      ventana('frente', a, b, y + 0.56, y + 2.2, N, {vidrio: VI, marco: MA, nx: 4, ny: 1});
    }
  }

  // French-window column with grey concrete bands and dark railings
  caja(8.0, 10.0, 2.4, Y0 + 0.1, F - 0.04, N, 'concreto', CO);
  for (let i = 0; i < 5; i++) {
    const y = Y0 + i * H;
    const up = i < 4 ? y + H + 0.1 : TOP;
    caja(8.0, 10.0, y + 2.15, up, F - 0.04, N, 'concreto', CO);
    ventana('frente', 8.0, 10.0, y + 0.1, y + 2.15, N, {vidrio: VI, marco: MA, nx: 3, ny: 1});
    baranda('frente', 8.02, 9.98, y + 0.1, F + 0.04, {alto: 0.85, color: OS, cada: 0.14});
  }

  // Projecting corner bay: glass between brick bands
  caja(10.7, X1, 2.55, TOP, -0.2, F, 'ladrillo', BR);
  for (let i = 0; i < 6; i++) {
    const y = Y0 + i * H;
    caja(10.6, 11.97, y - 0.35, y + 0.55, -0.32, F, 'ladrillo', BR2);
    if (i < 5) {
      ventana('frente', 10.7, X1, y + 0.55, y + 2.3, -0.2, {vidrio: VI, marco: OS, nx: 2, ny: 1});
      ventana('der', -0.2, 1.1, y + 0.55, y + 2.3, X1, {vidrio: VI, marco: OS, nx: 2, ny: 1});
      ventana('izq', -0.2, F, y + 0.55, y + 2.3, 10.7, {vidrio: VI, marco: OS, nx: 1, ny: 1});
    }
  }

  // Ground floor: slatted garage, entrance, barred window
  pano('frente', 0.8, 3.5, 0, 2.5, N - 0.02, 'metal', 0x2b2a29);
  for (let k = 0; k < 14; k++) {
    const x = 0.86 + k * 0.193;
    caja(x, x + 0.06, 0, 2.5, N - 0.09, N, 'metal', 0x47433f);
  }
  caja(4.6, 7.4, 0, 0.45, F - 0.1, N, 'concreto', CO);
  caja(4.6, 7.4, 0, 0.3, F - 0.45, F - 0.1, 'concreto', CO);
  caja(4.6, 7.4, 0, 0.15, F - 0.8, F - 0.45, 'concreto', CO);
  ventana('frente', 4.6, 5.5, 0.45, 2.5, N, {vidrio: VO, marco: OS, nx: 1, ny: 2});
  ventana('frente', 5.5, 7.4, 0.45, 2.5, N, {vidrio: VO, marco: OS, nx: 2, ny: 1});
  caja(4.4, 7.6, 2.5, 2.66, -0.5, F, 'concreto', CO);
  caja(8.0, 10.0, 0, 1.0, F, N, 'ladrillo', BR);
  ventana('frente', 8.0, 10.0, 1.0, 2.4, N, {vidrio: VO, marco: MA, nx: 3, ny: 1});
  baranda('frente', 8.02, 9.98, 1.0, F + 0.06, {alto: 1.35, color: OS, cada: 0.16});

  // Right side: three small windows per floor near the front, then the rear rooms
  const small = [[2.2, 3.3], [4.2, 5.3], [6.2, 7.3], [14.0, 15.1], [16.8, 17.9]];
  for (let i = 0; i < 5; i++) {
    const y = Y0 + i * H;
    for (const [a, b] of small) {
      ventana('der', a, b, y + 1.0, y + 2.15, X1, {vidrio: VO, marco: OS, nx: 2, ny: 1});
    }
    ventana('der', 9.3, 12.0, y + 0.55, y + 2.25, X1, {vidrio: VI, marco: OS, nx: 3, ny: 1});
    caja(X1, 11.98, y + 0.4, y + 0.55, 9.2, 12.1, 'ladrillo', BR2);
  }
  ventana('der', 2.2, 3.3, 1.0, 2.2, X1, {vidrio: VO, marco: OS, nx: 3, ny: 1});
  ventana('der', 4.4, 7.3, 0.5, 2.3, X1, {vidrio: VO, marco: OS, nx: 10, ny: 1});
  ventana('der', 9.3, 12.0, 0.7, 2.2, X1, {vidrio: VO, marco: OS, nx: 6, ny: 1});

  // Left side: mostly blank wall with small service windows, plus the light well
  for (let i = 0; i < 5; i++) {
    const y = Y0 + i * H;
    for (const a of [5.0, 8.0, 12.5]) {
      ventana('izq', a, a + 1.0, y + 1.0, y + 2.1, X0, {vidrio: VO, marco: OS, nx: 2, ny: 1});
    }
    ventana('izq', 17.1, 18.7, y + 0.8, y + 2.1, 3.6, {vidrio: VO, marco: OS, nx: 2, ny: 1});
  }

  // Back facade
  rejilla(0.7, 11.3, Y0, TOP, 3, 5, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.5, a1 - 0.5, y0 + 0.65, y0 + 2.2, ZB, {vidrio: VI, marco: MA, nx: 3, ny: 1});
  });
  ventana('fondo', 1.2, 3.7, 0.9, 2.2, ZB, {vidrio: VO, marco: OS, nx: 3, ny: 1});
  ventana('fondo', 5.5, 6.5, 0.02, 2.2, ZB, {vidrio: VO, marco: OS});
  ventana('fondo', 8.3, 10.8, 0.9, 2.2, ZB, {vidrio: VO, marco: OS, nx: 3, ny: 1});

  // Parapets
  const P = TOP + 0.55;
  caja(X0, 10.7, TOP, P, F, N, 'ladrillo', BR2);
  caja(10.7, X1, TOP, TOP + 0.03, -0.2, N, 'concreto', TE);
  caja(X0, X0 + 0.2, TOP, P, N, 16.4, 'ladrillo', BR);
  caja(X1 - 0.2, X1, TOP, P, F, ZB, 'ladrillo', BR);
  caja(X0, X1, TOP, P, ZB - 0.2, ZB, 'ladrillo', BR);
  caja(X0, X0 + 0.2, TOP, P, 19.4, ZB, 'ladrillo', BR);
  caja(X0, 3.8, TOP, P, 16.2, 16.4, 'ladrillo', BR);
  caja(X0, 3.8, TOP, P, 19.4, 19.6, 'ladrillo', BR);
  caja(3.6, 3.8, TOP, P, 16.4, 19.4, 'ladrillo', BR);

  // Terrace railing
  baranda('frente', X0 + 0.02, 10.6, P, F + 0.12, {alto: 0.6, color: OS, cada: 0.16});
  baranda('frente', 10.62, 11.95, P, -0.25, {alto: 0.6, color: OS, cada: 0.16});
  baranda('der', -0.25, F, P, 11.9, {alto: 0.6, color: OS, cada: 0.16});
  baranda('der', F, 2.0, P, 11.8, {alto: 0.6, color: OS, cada: 0.16});
  baranda('izq', F + 0.1, 2.0, P, X0 + 0.1, {alto: 0.6, color: OS, cada: 0.16});

  // Set-back penthouse
  const PT = 18.95, PZ = 2.0;
  caja(X0, X1, TOP, PT, PZ, 16.2, 'ladrillo', BR);
  ventana('frente', 0.8, 3.5, TOP + 0.1, TOP + 2.3, PZ, {vidrio: VI, marco: MA, nx: 4, ny: 1});
  ventana('frente', 4.6, 7.4, TOP + 0.1, TOP + 2.3, PZ, {vidrio: VI, marco: MA, nx: 4, ny: 1});
  ventana('frente', 8.0, 10.0, TOP + 0.1, TOP + 2.3, PZ, {vidrio: VI, marco: MA, nx: 3, ny: 1});
  ventana('frente', 10.5, 11.8, TOP + 0.1, TOP + 2.3, PZ, {vidrio: VI, marco: OS, nx: 2, ny: 1});
  ventana('der', 2.1, 3.4, TOP + 0.65, TOP + 2.3, X1, {vidrio: VI, marco: OS, nx: 2, ny: 1});
  for (const a of [4.2, 6.2, 14.0]) {
    ventana('der', a, a + 1.1, TOP + 1.0, TOP + 2.15, X1, {vidrio: VO, marco: OS, nx: 2, ny: 1});
  }
  ventana('der', 9.3, 12.0, TOP + 0.65, TOP + 2.25, X1, {vidrio: VI, marco: OS, nx: 3, ny: 1});
  for (const a of [5.0, 8.0, 12.5]) {
    ventana('izq', a, a + 1.0, TOP + 1.0, TOP + 2.1, X0, {vidrio: VO, marco: OS, nx: 2, ny: 1});
  }
  ventana('fondo', 4.6, 7.4, TOP + 0.1, TOP + 2.2, 16.2, {vidrio: VI, marco: MA, nx: 3, ny: 1});
  ventana('fondo', 8.4, 10.8, TOP + 0.1, TOP + 2.2, 16.2, {vidrio: VI, marco: MA, nx: 3, ny: 1});

  // Roof slab with eaves, brick edge and lift/stair housing
  caja(0.02, 11.98, PT, PT + 0.2, 1.5, 16.35, 'concreto', CO);
  caja(0.3, 11.7, PT + 0.2, PT + 0.5, 2.0, 2.2, 'ladrillo', BR2);
  caja(0.3, 11.7, PT + 0.2, PT + 0.5, 15.9, 16.1, 'ladrillo', BR2);
  caja(0.3, 0.5, PT + 0.2, PT + 0.5, 2.2, 15.9, 'ladrillo', BR2);
  caja(11.5, 11.7, PT + 0.2, PT + 0.5, 2.2, 15.9, 'ladrillo', BR2);
  caja(4.6, 7.8, PT + 0.2, 20.65, 8.5, 12.5, 'ladrillo', BR);
  caja(4.5, 7.9, 20.65, 20.8, 8.4, 12.6, 'concreto', CO);
  ventana('der', 9.5, 10.4, PT + 0.22, 20.55, 7.8, {vidrio: VO, marco: OS});
}
