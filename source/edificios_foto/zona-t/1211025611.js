export const medidas = { ancho: 10.3, fondo: 13.9, alto: 8.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.3, D = 13.9, H = 8.9, R = 8.6;
  const NEGRO = 0x2b2b2f, JUNTA = 0x17171a, MARCO = 0x141416, LADO = 0x37373b;
  const VID = 0x4a5054, REJA = 0x8d897f, MAD = 0x6b4630, MADOSC = 0x2a1b14;
  const N0 = 4.35, N1 = 6.95, YN = 6.2, ZN = 1.1, F = 0.3;

  // Main volumes, with the stair notch cut into the top floor
  caja(0, W, 0, YN, F, D, 'liso', LADO);
  caja(0, N0, YN, R, F, D, 'liso', LADO);
  caja(N1, W, YN, R, F, D, 'liso', LADO);
  caja(N0, N1, YN, R, ZN, D, 'liso', LADO);

  // Front cladding with recessed openings
  function muro(x0, x1, y0, y1, a0, a1, b0, b1){
    caja(x0, x1, y0, b0, 0, F, 'liso', NEGRO);
    caja(x0, x1, b1, y1, 0, F, 'liso', NEGRO);
    caja(x0, a0, b0, b1, 0, F, 'liso', NEGRO);
    caja(a1, x1, b0, b1, 0, F, 'liso', NEGRO);
  }
  muro(0, N0, 3.05, YN, 0.12, 3.45, 4.3, 5.55);
  muro(0, N0, YN, H, 0.28, 3.48, 7.2, 8.42);
  muro(N1, W, 3.05, YN, 7.55, 10.17, 4.3, 5.6);
  muro(N1, W, YN, H, 7.2, 9.95, 7.35, 8.5);
  caja(N0, N1, 3.05, YN, 0, F, 'liso', NEGRO);

  // Windows with their security grilles
  function vano(cortes, y0, y1){
    for (let i = 0; i < cortes.length - 1; i++){
      const a = cortes[i], b = cortes[i + 1];
      ventana('frente', a, b, y0, y1, F, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.08});
      const n = Math.max(2, Math.round((b - a) / 0.2));
      for (let k = 1; k < n; k++){
        const x = a + (b - a) * k / n;
        caja(x - 0.009, x + 0.009, y0 + 0.05, y1 - 0.05, F - 0.05, F, 'metal', REJA);
      }
      for (let k = 1; k < 4; k++){
        const y = y0 + (y1 - y0) * k / 4;
        caja(a + 0.05, b - 0.05, y - 0.009, y + 0.009, F - 0.05, F, 'metal', REJA);
      }
    }
  }
  vano([0.12, 0.6, 2.98, 3.45], 4.3, 5.55);
  vano([0.28, 0.75, 3.02, 3.48], 7.2, 8.42);
  vano([7.55, 9.5, 10.17], 4.3, 5.6);
  vano([7.2, 9.22, 9.95], 7.35, 8.5);
  // Worn white sill of the top left window
  caja(0.28, 3.48, 7.17, 7.21, -0.015, F, 'liso', 0xaaa8a3);

  // Cladding panel joints
  const jh = (a, b, y) => pano('frente', a, b, y - 0.012, y + 0.012, -0.008, 'liso', JUNTA);
  const jv = (x, a, b) => pano('frente', x - 0.012, x + 0.012, a, b, -0.008, 'liso', JUNTA);
  jh(0, W, 4.2);
  jh(0, W, 5.72);
  jh(0, N0, 6.45); jh(N1, W, 6.45);
  jh(0, N0, 7.08); jh(N1, W, 7.08);
  for (const x of [1.15, 2.3, 3.5]){ jv(x, 5.72, 7.08); jv(x, 8.48, H); }
  jv(3.6, 4.2, H);
  for (const x of [4.45, 5.45, 6.5]) jv(x, 3.05, 6.1);
  jv(7.45, 3.05, 6.45);
  for (const x of [8.1, 9.1]){ jv(x, 5.72, 7.08); jv(x, 8.55, H); }

  // Glazed stairwell: recessed vertical glass and sloping lower glass
  const G = 0xb9b7a6, S0 = 7.0;
  ventana('frente', N0, N1, S0, R, ZN, {vidrio: G, marco: 0x35363a, grosor: 0.06, saliente: 0.06, nx: 5, ny: 2});
  caja(N0, N1, R, H, ZN, ZN + 0.15, 'metal', 0x44464a);
  inclinado(N0, N1, YN + 0.03, -0.06, S0, ZN, 'vidrio', 0xa9b0ae);
  for (let i = 0; i <= 5; i++){
    const x = N0 + 0.03 + (N1 - N0 - 0.06) * i / 5;
    cuad([x - 0.025, YN + 0.05, -0.07], [x + 0.025, YN + 0.05, -0.07],
         [x + 0.025, S0 + 0.02, ZN - 0.02], [x - 0.025, S0 + 0.02, ZN - 0.02], 'metal', 0x3a3b3f);
  }
  // Fanned steel braces at the top of the glass
  const cx = (N0 + N1) / 2;
  for (const d of [-1.05, -0.55, 0.55, 1.05]){
    cuad([cx + d - 0.02, 8.05, ZN - 0.07], [cx + d + 0.02, 8.05, ZN - 0.07],
         [cx + d * 0.45 + 0.02, R, ZN - 0.07], [cx + d * 0.45 - 0.02, R, ZN - 0.07], 'metal', 0x35363a);
  }
  caja(N0, N1, YN - 0.06, YN + 0.04, -0.09, 0.05, 'metal', 0x9a9c9b);

  // Ground floor: piers and left shopfront
  caja(0, 0.14, 0, 3.05, 0, F, 'liso', NEGRO);
  caja(W - 0.12, W, 0, 3.05, 0, F, 'liso', NEGRO);
  caja(0.14, 3.12, 0, 0.18, 0.12, F, 'concreto', 0x77756f);
  ventana('frente', 0.14, 3.12, 0.18, 3.05, F, {vidrio: 0x687270, marco: 0x26272a, grosor: 0.06, saliente: 0.1, nx: 3, ny: 1});
  for (let k = 1; k < 7; k++){
    const y = 0.18 + 2.87 * k / 7;
    caja(0.2, 3.06, y - 0.007, y + 0.007, F - 0.05, F, 'metal', 0x9a9a94);
  }
  // Shop entrance
  ventana('frente', 3.12, 4.2, 0.03, 3.05, F, {vidrio: 0x7a6d5c, marco: 0x202124, grosor: 0.07, saliente: 0.1});
  caja(3.12, 4.2, 0, 0.05, 0.05, F, 'concreto', 0x8a8880);
  caja(3.24, 3.28, 1.0, 1.6, 0.17, F, 'metal', 0xb5b5b0);
  pano('frente', 0.2, 0.5, 2.72, 2.92, 0.18, 'liso', 0xe0b92e);

  // Timber slat panels
  function listones(a, b){
    caja(a, b, 0, 3.05, 0.08, F, 'liso', MADOSC);
    const n = 24, p = 2.95 / n;
    for (let i = 0; i < n; i++)
      caja(a + 0.03, b - 0.03, 0.05 + i * p, 0.05 + i * p + p * 0.62, 0.02, 0.08, 'liso', MAD);
    caja(a, a + 0.04, 0, 3.05, 0.01, 0.09, 'liso', MAD);
    caja(b - 0.04, b, 0, 3.05, 0.01, 0.09, 'liso', MAD);
  }
  listones(4.22, 5.47);
  listones(6.6, 7.8);

  // Central metal door
  caja(5.47, 6.6, 0, 3.05, 0.16, F, 'metal', 0x1d1e21);
  caja(5.55, 6.52, 0.04, 2.92, 0.12, 0.17, 'liso', 0x34353a);
  caja(5.6, 5.78, 1.5, 1.55, 0.06, 0.13, 'metal', 0xc4c4c0);
  caja(5.62, 5.66, 1.42, 1.62, 0.09, 0.13, 'metal', 0xc4c4c0);
  aviso('frente', 5.78, 6.26, 2.15, 2.48, 0.11, 'INFORMES', {fondo: 0xe6ebee, tinta: 0x2a6fb0});
  caja(5.1, 5.24, 1.6, 1.85, -0.02, 0.09, 'liso', 0x111113);

  // Rustico shopfront
  caja(7.8, W - 0.12, 0, 0.12, 0.1, F, 'concreto', 0x77756f);
  ventana('frente', 7.8, 8.75, 0.12, 3.05, F, {vidrio: 0x3c4246, marco: 0x151517, grosor: 0.07, saliente: 0.1});
  ventana('frente', 8.75, W - 0.12, 0.12, 3.05, F, {vidrio: 0x454c50, marco: 0x151517, grosor: 0.07, saliente: 0.1, nx: 2, ny: 1});
  caja(8.6, 8.64, 1.0, 1.5, 0.17, F, 'metal', 0xb5b5b0);

  // Signs
  aviso('frente', 0.95, 3.5, 3.12, 4.08, -0.02, 'Shop Trendy', {fondo: NEGRO, tinta: 0xc98058});
  caja(8.05, 10.27, 3.18, 4.02, -0.1, 0, 'metal', 0x17181a);
  pano('frente', 8.1, 10.22, 3.23, 3.97, -0.105, 'liso', 0xd8d6cf);
  pano('frente', 8.125, 10.195, 3.255, 3.945, -0.11, 'liso', 0x17181a);
  aviso('frente', 8.2, 10.12, 3.46, 3.91, -0.116, 'RÚSTICO', {fondo: 0x17181a, tinta: 0xeeece5});
  aviso('frente', 8.45, 9.9, 3.29, 3.45, -0.116, 'BARBER & CONCEPT SHOP', {fondo: 0x17181a, tinta: 0xd8d6cf});
  aviso('frente', 3.7, 4.0, 3.08, 3.2, -0.02, '78-07', {fondo: 0xd9d9d4, tinta: 0x222222});
  // Small lights, junction box and conduit
  caja(1.05, 1.17, 4.1, 4.2, -0.12, 0, 'metal', 0xb8b8b4);
  caja(4.42, 4.54, 4.22, 4.34, -0.12, 0, 'metal', 0xd0d0cc);
  caja(0.03, 0.06, 4.1, 6.3, -0.03, 0, 'metal', 0x77787a);

  // Roof, parapets and coping
  techo(0.15, W - 0.15, ZN + 0.15, D - 0.15, R + 0.015, 'concreto', 0x7d7b76);
  caja(0, 0.15, R, H, F, D, 'liso', LADO);
  caja(W - 0.15, W, R, H, F, D, 'liso', LADO);
  caja(0.15, W - 0.15, R, H, D - 0.15, D, 'liso', LADO);
  caja(0, N0, H, H + 0.04, 0, 0.32, 'metal', 0x3c3d41);
  caja(N1, W, H, H + 0.04, 0, 0.32, 'metal', 0x3c3d41);
  caja(N0, N0 + 0.15, R, H, F + 0.8, 4, 'metal', 0x55575a);
  caja(N1 - 0.15, N1, R, H, F + 0.8, 4, 'metal', 0x55575a);
  // Skylight over the stairwell
  inclinado(N0 + 0.15, N1 - 0.15, H - 0.02, ZN + 0.15, R + 0.05, 4, 'vidrio', 0xa9b0ae);
  for (let i = 1; i < 5; i++){
    const x = N0 + (N1 - N0) * i / 5;
    cuad([x - 0.025, H, ZN + 0.15], [x + 0.025, H, ZN + 0.15],
         [x + 0.025, R + 0.07, 4], [x - 0.025, R + 0.07, 4], 'metal', 0x3a3b3f);
  }
  caja(1.4, 2.4, R, 8.88, 8, 9, 'metal', 0x8b8d8d);

  // Blank party walls with subtle floor joints
  for (const y of [3.05, 5.9]){
    pano('izq', F, D, y - 0.015, y + 0.015, 0.0, 'liso', JUNTA);
    pano('der', F, D, y - 0.015, y + 0.015, W, 'liso', JUNTA);
  }

  // Rear facade, inferred
  for (const y of [4.1, 6.95]){
    for (const x of [0.9, 7.3])
      ventana('fondo', x, x + 2.1, y, y + 1.3, D - 0.06, {vidrio: VID, marco: MARCO, saliente: 0.06, nx: 3, ny: 1});
    ventana('fondo', 4.65, 5.65, y + 0.4, y + 1.3, D - 0.06, {vidrio: VID, marco: MARCO, saliente: 0.06});
  }
  ventana('fondo', 1, 3.4, 0.9, 2.4, D - 0.06, {vidrio: VID, marco: MARCO, saliente: 0.06, nx: 3, ny: 1});
  pano('fondo', 4.7, 5.6, 0, 2.2, D, 'metal', 0x1d1e21);
}
