export const medidas = { ancho: 10.0, fondo: 17.8, alto: 12.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x17191e, JUNTA = 0x3b3f47, CREMA = 0xb9b7a3, CLARO = 0xd8d3c2;
  const LUZ = 0xf0dfae, GRIS = 0x8b8c80, LATERAL = 0x2b2d31, MARCO = 0xd6d3cb;
  const F = 2.4;    // black cladding plane
  const R = 2.8;    // recessed cream wall and shop windows
  const D = 3.2;    // front of main body / door plane
  const H = 10.9, T = 10.3;
  const A = 1.0, B = 8.9, P0 = 2.8, P1 = 6.9, Y1 = 3.2, YP = 3.8, Y2 = 8.3;

  // Main volume
  caja(0, 10, 0, T, D, 17.7, 'liso', LATERAL);
  techo(0.2, 9.8, D, 17.5, T + 0.02, 'concreto', 0x77787a);

  // Black front portal
  caja(0, A, 0, Y2, F, D, 'liso', NEGRO);
  caja(B, 10, 0, Y2, F, D, 'liso', NEGRO);
  caja(0, 10, Y2, H, F, D, 'liso', NEGRO);

  // Parapets and coping
  caja(0, 0.2, T, H, D, 17.7, 'liso', LATERAL);
  caja(9.8, 10, T, H, D, 17.7, 'liso', LATERAL);
  caja(0.2, 9.8, T, H, 17.5, 17.7, 'liso', LATERAL);
  caja(0, 10, H, H + 0.04, F, D, 'metal', 0x2c2f35);

  // Cladding joints
  const J = F - 0.012;
  for (const x of [A, 2.95, 4.95, 6.95, B]) {
    pano('frente', x - 0.012, x + 0.012, Y2, H, J, 'liso', JUNTA);
  }
  pano('frente', 0, 10, 9.6, 9.625, J, 'liso', JUNTA);
  pano('frente', 0, 10, Y2, Y2 + 0.03, J, 'liso', JUNTA);
  for (let i = 1; i < 6; i++) {
    const y = i * Y2 / 6;
    pano('frente', 0, A, y - 0.012, y + 0.012, J, 'liso', JUNTA);
    pano('frente', B, 10, y - 0.012, y + 0.012, J, 'liso', JUNTA);
  }
  pano('frente', 9.42, 9.44, 0, Y2, J, 'liso', 0x2b2e35);

  // Fire connection on the right pier
  caja(9.27, 9.53, 0.85, 1.11, F - 0.05, F, 'metal', 0x9a9a98);
  caja(9.33, 9.47, 0.91, 1.05, F - 0.1, F - 0.05, 'metal', 0xa52a22);

  // Recessed cream wall over the shopfront
  caja(A, P0, Y1, YP, R, D, 'concreto', CREMA);
  caja(P1, B, Y1, YP, R, D, 'concreto', CREMA);
  caja(A, B, YP, Y2, R, D, 'concreto', CREMA);
  // Pale lining of the opening
  caja(A, B, Y2 - 0.13, Y2, F + 0.03, R, 'liso', CLARO);
  caja(A, A + 0.04, Y1, Y2 - 0.13, F + 0.03, R, 'liso', CLARO);
  caja(B - 0.04, B, Y1, Y2 - 0.13, F + 0.03, R, 'liso', CLARO);

  // Vertical joints alternating with warm light strips
  const n = 16;
  for (let i = 1; i < n; i++) {
    const x = A + i * (B - A) / n;
    const base = (x > P0 - 0.05 && x < P1 + 0.05) ? YP + 0.1 : Y1;
    const luz = i % 3 === 1;
    const w = luz ? 0.022 : 0.012;
    pano('frente', x - w, x + w, base, Y2 - 0.13, R - 0.012, 'liso', luz ? LUZ : GRIS);
  }

  // Spider fittings
  for (const x of [2.95, 4.95, 6.95]) {
    for (const y of [4.95, 7.45]) {
      caja(x - 0.15, x + 0.15, y - 0.018, y + 0.018, R - 0.09, R, 'metal', 0xa9aaa4);
      caja(x - 0.018, x + 0.018, y - 0.15, y + 0.15, R - 0.09, R, 'metal', 0xa9aaa4);
    }
    caja(x - 0.12, x + 0.12, Y2 - 0.2, Y2 - 0.13, F + 0.06, R, 'metal', 0x9b9c98);
  }

  // Main sign
  aviso('frente', 1.85, 7.95, 5.65, 7.15, R - 0.03, 'Desigual.', {fondo: CREMA, tinta: 0xffffff});

  // Shop windows
  caja(A, P0, 0, Y1, R, D, 'liso', 0x39342e);
  caja(P1, B, 0, Y1, R, D, 'liso', 0x39342e);
  ventana('frente', A, P0, 0.12, Y1, R, {vidrio: 0x5b5449, marco: 0x8d8a80, grosor: 0.04, saliente: 0.04});
  ventana('frente', P1, B, 0.12, Y1, R, {vidrio: 0x5b5449, marco: 0x8d8a80, grosor: 0.04, saliente: 0.04});
  caja(A, P0, 0, 0.12, R - 0.08, R, 'liso', 0xb5b0a4);
  caja(P1, B, 0, 0.12, R - 0.08, R, 'liso', 0xb5b0a4);

  // Window graphics
  aviso('frente', 1.2, 2.6, 0.72, 1.2, R - 0.05, 'REBAJAS', {fondo: 0x4a443c, tinta: 0xe5342b});
  aviso('frente', 1.5, 2.3, 0.5, 0.68, R - 0.05, 'HASTA 50%', {fondo: 0xd9342b, tinta: 0xffffff});
  aviso('frente', 7.02, 7.5, 1.25, 1.75, R - 0.05, 'REBAJAS', {fondo: 0xf0eeea, tinta: 0xd9342b});

  // Projecting entrance portal and recessed doors
  caja(P0, P0 + 0.13, 0, YP, F + 0.05, D, 'metal', MARCO);
  caja(P1 - 0.13, P1, 0, YP, F + 0.05, D, 'metal', MARCO);
  caja(P0 + 0.13, P1 - 0.13, YP - 0.12, YP, F + 0.05, D, 'metal', MARCO);
  caja(P0 + 0.13, P1 - 0.13, 0, 0.05, F + 0.05, D, 'liso', 0x34363a);
  // Rolling shutter housing
  caja(P0 + 0.13, P1 - 0.13, 3.18, YP - 0.12, D - 0.22, D, 'liso', 0xa39783);
  for (let i = 0; i < 4; i++) {
    const y = 3.24 + i * 0.115;
    pano('frente', P0 + 0.13, P1 - 0.13, y, y + 0.025, D - 0.232, 'liso', 0x6f6555);
  }
  const a = P0 + 0.13, b = P1 - 0.13;
  ventana('frente', a, a + 0.5, 0.05, 3.18, D, {vidrio: 0x6a6051, marco: 0xaaa79f, grosor: 0.04});
  ventana('frente', a + 0.5, b - 0.5, 0.05, 3.18, D, {vidrio: 0x4b4034, marco: 0xaaa79f, grosor: 0.04, nx: 2});
  ventana('frente', b - 0.5, b, 0.05, 3.18, D, {vidrio: 0x6a6051, marco: 0xaaa79f, grosor: 0.04});
  aviso('frente', 4.95, 5.85, 2.15, 2.42, D - 0.08, 'Desigual.', {fondo: 0x5a4c3b, tinta: 0xf5ead0});
  caja(4.6, 4.65, 0.9, 1.7, D - 0.12, D, 'metal', 0xc9c9c5);
  caja(5.05, 5.1, 0.9, 1.7, D - 0.12, D, 'metal', 0xc9c9c5);

  // Party walls: subtle panel joints
  for (const y of [2.8, 5.6, 8.4]) {
    pano('izq', D, 17.7, y, y + 0.03, -0.0 + 0.0 - 0.0, 'liso', 0x3a3c40);
    pano('der', D, 17.7, y, y + 0.03, 10, 'liso', 0x3a3c40);
  }

  // Back facade
  const Z = 17.7;
  rejilla(0.8, 9.2, 4.6, 9.4, 4, 2, (x0, x1, y0, y1) => {
    ventana('fondo', x0, x1, y0, y1, Z, {vidrio: 0x4b5660, marco: 0x55585c, nx: 2});
  }, {margenX: 0.35, margenY: 0.5});
  pano('fondo', 1.0, 2.2, 0, 2.3, Z + 0.02, 'metal', 0x5b5e62);
  ventana('fondo', 6.2, 8.8, 1.4, 2.6, Z, {vidrio: 0x4b5660, marco: 0x55585c, nx: 3});

  // Set-back rooftop plant room and equipment
  caja(5.2, 8.6, T, 12.2, 10.5, 14.5, 'concreto', 0x74777a);
  caja(5.1, 8.7, 12.2, 12.32, 10.4, 14.6, 'concreto', 0x8c8e8e);
  caja(5.7, 7.1, 12.32, 12.7, 11.3, 13.2, 'metal', 0xa3a6a6);
  pano('izq', 11.6, 12.5, T, 12.1, 5.18, 'metal', 0x4c5054);
  for (let i = 0; i < 5; i++) {
    const y = 10.95 + i * 0.2;
    pano('frente', 5.6, 8.2, y, y + 0.07, 10.48, 'metal', 0x4c5054);
  }
  caja(2.0, 3.4, T, 11.2, 11.5, 12.7, 'metal', 0x9da0a0);
  caja(7.3, 7.4, T, 11.4, 5.0, 5.1, 'metal', 0xc4c4c0);
  caja(7.55, 7.65, T, 11.3, 5.0, 5.1, 'metal', 0xc4c4c0);
}
