export const medidas = { ancho: 44.7, fondo: 57.0, alto: 47.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdcdcda, BL2 = 0xd0d0ce, JU = 0x8d8f90, NE = 0x1b2023, GR = 0x9a9c9c;
  const MED = [0x2c3a40, 0x3a4d52, 0x33444a, 0x4c6466, 0x2a363c, 0x425a5d];
  const BAJ = [0x70898b, 0x667f82, 0x7a9293], ALT = [0x5c7678, 0x68827f];
  const N = 11, P = 3.6, S0 = 5.0, HV = 2.8, TOP = 44.9, AZ = 44.3, ZB = 34.8;

  // ---------- Massing of the tower ----------
  caja(10.4, 34.7, 3.6, AZ, 0.3, ZB, 'liso', BL);
  caja(34.7, 37.7, 3.6, AZ, 1.1, ZB, 'liso', BL);
  caja(2.4, 10.4, 3.6, AZ, 6.8, ZB, 'liso', BL);
  caja(0.8, 2.4, 3.6, AZ, 7.5, ZB, 'liso', BL);
  // white strip under the first windows
  caja(10.4, 37.7, 3.6, S0, 0.1, 1.2, 'liso', BL);
  caja(0.8, 10.4, 3.6, S0, 6.6, 7.6, 'liso', BL);

  // ---------- Street-facing curtain walls ----------
  // glass g0..g1 in n bays, facade plane zf, oblique white wall up to corner xc
  function fachada(g0, g1, n, zf, xc) {
    const w = (g1 - g0) / n, b0 = Math.min(g0, xc), b1 = Math.max(g1, xc);
    const der = xc > g1, gx = der ? g1 : g0, zr = zf + 0.95;
    for (let i = 0; i < N; i++) {
      const Y = S0 + i * P, T = Y + HV;
      caja(b0, b1, T, i === N - 1 ? TOP : Y + P, zf, zf + 1.0, 'liso', BL);
      const pz = zf + 0.14;
      for (let k = 0; k < n; k++) {
        const a = g0 + k * w, b = a + w, h = (k * 5 + i * 7 + ((k * i) % 4)) % 6;
        pano('frente', a, b, Y, Y + 0.68, pz, 'vidrio', BAJ[(k + i) % 3]);
        pano('frente', a, b, Y + 0.68, Y + 2.15, pz, 'vidrio', MED[h]);
        pano('frente', a, b, Y + 2.15, T, pz, 'vidrio', ALT[(k + i) % 2]);
      }
      for (let k = 0; k <= n; k++) {
        const c = Math.min(g1 - 0.03, Math.max(g0 + 0.03, g0 + k * w));
        caja(c - 0.03, c + 0.03, Y, T, zf + 0.04, zf + 0.22, 'metal', NE);
      }
      for (const dy of [0, 0.65, 2.12, HV - 0.06])
        caja(g0, g1, Y + dy, Y + dy + 0.06, zf + 0.06, zf + 0.22, 'metal', NE);
      // glass sunshades
      caja(g0, g1, Y + 2.02, Y + 2.07, zf - 0.45, zf + 0.15, 'metal', 0x9db3ae);
      caja(g0, g1, Y + 2.42, Y + 2.46, zf - 0.32, zf + 0.15, 'metal', 0x869c98);
      if (der) {
        caja(g0, g0 + 0.06, Y + 1.75, Y + 2.65, zf - 0.45, zf + 0.15, 'metal', 0xb9c0bf);
      }
      // glazed return and oblique clad wall
      pano(der ? 'der' : 'izq', zf + 0.14, zr + 0.05, Y, T, gx + (der ? 0.015 : -0.015), 'vidrio', 0x35464a);
      caja(gx - 0.05, gx + 0.05, Y, T, zf + 0.04, zf + 0.24, 'metal', NE);
      cuad([gx, Y, zr], [xc, Y, zf + 0.02], [xc, T, zf + 0.02], [gx, T, zr], 'liso', BL2);
      pano(der ? 'der' : 'izq', zf + 0.02, zr + 0.05, Y, T, xc, 'liso', BL);
      for (let j = 1; j < 6; j++) {
        const y = Y + j * 0.47;
        cuad([gx, y, zr - 0.02], [xc, y, zf], [xc, y + 0.03, zf], [gx, y + 0.03, zr - 0.02], 'liso', JU);
      }
    }
  }
  fachada(10.4, 34.7, 20, 0.1, 37.7);
  fachada(2.4, 10.4, 7, 6.6, 0.8);

  // left return of the main block: glazed corner + clad wall
  for (let i = 0; i < N; i++) {
    const Y = S0 + i * P;
    pano('izq', 0.24, 1.4, Y, Y + HV, 10.385, 'vidrio', 0x3d5256);
    pano('izq', 1.36, 1.44, Y, Y + HV, 10.375, 'metal', NE);
    pano('izq', 0.24, 1.4, Y + 0.65, Y + 0.71, 10.375, 'metal', NE);
    pano('izq', 0.24, 1.4, Y + 2.12, Y + 2.18, 10.375, 'metal', NE);
    for (let j = 0; j < 6; j++)
      pano('izq', 1.46, 6.6, Y + j * 0.6, Y + j * 0.6 + 0.03, 10.388, 'liso', JU);
  }

  // ---------- Side walls: cladding joints and long slit windows ----------
  for (let i = 0; i < N; i++) {
    const Y = S0 + i * P;
    for (let j = 0; j < 6; j++) {
      const y = Y + j * 0.6, corte = j === 2 || j === 3;
      if (corte) {
        pano('izq', 6.65, 11.4, y, y + 0.03, 0.788, 'liso', JU);
        pano('izq', 32.1, ZB, y, y + 0.03, 0.788, 'liso', JU);
      } else pano('izq', 6.65, ZB, y, y + 0.03, 0.788, 'liso', JU);
      if (corte && i > 0) {
        pano('der', 0.15, 6.8, y, y + 0.03, 37.712, 'liso', JU);
        pano('der', 33.1, ZB, y, y + 0.03, 37.712, 'liso', JU);
      } else pano('der', 0.15, ZB, y, y + 0.03, 37.712, 'liso', JU);
    }
    ventana('izq', 11.5, 32, Y + 0.85, Y + 2.3, 0.8, {vidrio: 0x3a4c50, marco: 0x4a5254, nx: 16, ny: 1});
    caja(0.72, 0.8, Y + 1.72, Y + 1.78, 11.5, 32, 'metal', 0x8fa19e);
    if (i > 0) {
      ventana('der', 7, 33, Y + 0.7, Y + 2.35, 37.7, {vidrio: 0x2f4044, marco: 0x3a4244, nx: 18, ny: 1});
      caja(37.7, 38.15, Y + 0.6, Y + 2.45, 6.8, 7.0, 'liso', BL);
      caja(37.7, 38.15, Y + 0.6, Y + 2.45, 33, 33.2, 'liso', BL);
      caja(37.7, 38.15, Y + 0.6, Y + 0.7, 7, 33, 'liso', BL2);
      for (let k = 0; k < 3; k++)
        caja(37.7, 38.1, Y + 1.45 + k * 0.4, Y + 1.5 + k * 0.4, 7, 33, 'metal', 0x71837f);
    }
  }

  // ---------- Rear face of the tower ----------
  for (let i = 0; i < N; i++) {
    const Y = S0 + i * P;
    if (i >= 2) {
      ventana('fondo', 3, 17, Y + 0.5, Y + 2.5, ZB, {vidrio: 0x3a4c50, marco: NE, nx: 11, ny: 2});
      ventana('fondo', 20, 35, Y + 0.5, Y + 2.5, ZB, {vidrio: 0x3a4c50, marco: NE, nx: 12, ny: 2});
      pano('fondo', 0.8, 37.7, Y + 3.0, Y + 3.03, ZB + 0.012, 'liso', JU);
    }
  }

  // ---------- Roof ----------
  techo(10.4, 37.7, 1.1, ZB, AZ + 0.02, 'concreto', 0x8d8d89);
  techo(0.8, 10.4, 7.6, ZB, AZ + 0.02, 'concreto', 0x8d8d89);
  caja(0.8, 1.05, AZ, TOP, 7.5, ZB, 'liso', BL);
  caja(37.45, 37.7, AZ, TOP, 1.0, ZB, 'liso', BL);
  caja(10.4, 10.65, AZ, TOP, 1.0, 6.7, 'liso', BL);
  caja(0.8, 37.7, AZ, TOP, ZB - 0.25, ZB, 'liso', BL);
  baranda('frente', 10.5, 37.6, TOP, 0.4, {alto: 0.6, color: 0x6d7274, cada: 2});
  baranda('frente', 0.9, 10.4, TOP, 6.9, {alto: 0.6, color: 0x6d7274, cada: 2});
  baranda('izq', 7, 34.6, TOP, 0.92, {alto: 0.6, color: 0x6d7274, cada: 2});
  caja(15, 32, AZ, 47.4, 7, 25, 'liso', BL2);
  techo(15, 32, 7, 25, 47.42, 'concreto', 0x858580);
  caja(3, 9.4, AZ, 46.9, 11, 22, 'liso', BL2);
  for (let k = 0; k < 6; k++) {
    pano('frente', 18, 29, 45.1 + k * 0.33, 45.25 + k * 0.33, 6.98, 'metal', 0x777d7f);
  }
  caja(17, 20, AZ, 45.9, 27, 31, 'metal', 0xa7abab);
  caja(23, 26, AZ, 45.9, 27, 31, 'metal', 0xa7abab);

  // ---------- Ground floor, main block ----------
  caja(10.4, 37.7, 0, 3.6, 0.7, ZB, 'liso', BL2);
  caja(10.4, 11.2, 0, 3.6, 0.15, 0.8, 'liso', BL);
  caja(36.3, 37.7, 0, 3.6, 0.15, 0.8, 'liso', BL);
  for (let j = 1; j < 6; j++) {
    const y = j * 0.6;
    pano('frente', 10.4, 11.2, y, y + 0.03, 0.138, 'liso', JU);
    pano('frente', 36.3, 37.7, y, y + 0.03, 0.138, 'liso', JU);
    pano('izq', 0.15, 6.6, y, y + 0.03, 10.388, 'liso', JU);
  }
  // Dunkin'
  pano('frente', 11.2, 19.2, 2.9, 3.6, 0.66, 'liso', 0x15171a);
  aviso('frente', 13.3, 16.8, 2.94, 3.56, 0.6, "DUNKIN'", {fondo: 0x15171a, tinta: 0xf4592f});
  ventana('frente', 11.2, 16.3, 0.05, 2.9, 0.7, {vidrio: 0x2a3033, marco: 0x24282a, nx: 4, ny: 1});
  pano('frente', 16.3, 18.8, 0, 2.9, 0.66, 'vidrio', 0x17191a);
  caja(16.3, 16.38, 0, 2.9, 0.55, 0.7, 'metal', 0x8b9092);
  caja(17.5, 17.55, 0, 2.9, 0.58, 0.7, 'metal', 0x4a4e50);
  caja(18.8, 19.2, 0, 2.9, 0.5, 0.7, 'liso', 0xc9cccb);
  pano('frente', 18.87, 19.1, 1.2, 2.0, 0.48, 'liso', 0x3fa34d);
  // Cruz Verde
  pano('frente', 19.2, 28.0, 2.85, 3.6, 0.66, 'liso', 0x174a2c);
  aviso('frente', 21.7, 26.2, 2.9, 3.55, 0.6, 'Cruz Verde +', {fondo: 0x174a2c, tinta: 0xf2f4f2});
  caja(19.2, 20.0, 0, 2.85, 0.55, 0.7, 'liso', 0xc4c9ca);
  ventana('frente', 20.0, 24.0, 0.3, 2.85, 0.7, {vidrio: 0x5e7480, marco: 0xaeb6b9, nx: 5, ny: 1});
  aviso('frente', 24.0, 24.35, 0.2, 2.7, 0.62, 'D', {fondo: 0x4b3a78, tinta: 0xffffff});
  ventana('frente', 24.4, 27.0, 0.05, 2.85, 0.7, {vidrio: 0x38474a, marco: 0x9aa1a3, nx: 3, ny: 1});
  aviso('frente', 24.5, 25.2, 1.1, 2.3, 0.6, '35%', {fondo: 0x55a63a, tinta: 0xffffff});
  aviso('frente', 25.4, 26.0, 1.1, 2.3, 0.6, '25%', {fondo: 0x5b6d78, tinta: 0xffffff});
  pano('frente', 27.0, 28.0, 0, 2.85, 0.66, 'vidrio', 0x252b2d);
  aviso('frente', 27.05, 27.75, 1.3, 2.7, 0.6, '29', {fondo: 0xe2572e, tinta: 0xffffff});
  // Epson
  pano('frente', 28.0, 36.3, 2.85, 3.6, 0.66, 'liso', 0x17191b);
  aviso('frente', 31.3, 33.6, 2.93, 3.53, 0.6, 'EPSON', {fondo: 0x17191b, tinta: 0xf0f0f0});
  pano('frente', 28.0, 34.0, 0.55, 2.85, 0.66, 'vidrio', 0x2e2b2d);
  pano('frente', 28.0, 34.0, 0.05, 0.55, 0.65, 'liso', 0x24308a);
  // poster figure: hair, face, arm
  cuad([29.5, 0.6, 0.63], [31.6, 0.6, 0.63], [31.1, 2.65, 0.63], [30.1, 2.7, 0.63], 'liso', 0x8a6245);
  cuad([30.2, 1.6, 0.61], [30.75, 1.55, 0.61], [30.8, 2.35, 0.61], [30.25, 2.4, 0.61], 'liso', 0xd3a68a);
  cuad([29.6, 0.7, 0.61], [30.0, 0.7, 0.61], [30.35, 1.9, 0.61], [30.1, 2.0, 0.61], 'liso', 0xcf9f83);
  aviso('frente', 31.7, 33.8, 2.0, 2.3, 0.62, 'CREA', {fondo: 0x2e2b2d, tinta: 0xffffff});
  aviso('frente', 31.7, 33.8, 1.65, 1.98, 0.62, 'MOMENTOS', {fondo: 0x2e2b2d, tinta: 0xffffff});
  aviso('frente', 31.7, 33.8, 1.3, 1.63, 0.62, 'IRREPETIBLES', {fondo: 0x2e2b2d, tinta: 0xffffff});
  pano('frente', 34.0, 36.3, 0.05, 2.85, 0.65, 'liso', 0xb4bcc3);
  aviso('frente', 34.15, 35.4, 2.0, 2.4, 0.62, 'Centro de experiencia', {fondo: 0xb4bcc3, tinta: 0x2b3560});
  pano('frente', 35.13, 35.16, 0.05, 2.85, 0.63, 'liso', 0x7c848a);
  aviso('frente', 35.5, 36.2, 2.5, 2.7, 0.62, 'EPSON', {fondo: 0xb4bcc3, tinta: 0x24308a});
  // building name
  aviso('frente', 34.3, 37.4, 4.0, 4.42, 0.07, 'PRIME TOWER', {fondo: BL, tinta: 0x1c1c1e});
  aviso('frente', 36.6, 37.05, 1.9, 2.6, 0.12, 'i', {fondo: 0x7f9bb0, tinta: 0xffffff});

  // ---------- Ground floor, left wing: lobby ----------
  caja(0.8, 10.4, 0, 3.6, 7.6, ZB, 'liso', BL2);
  caja(0.8, 3.0, 0, 3.6, 6.65, 7.7, 'liso', BL);
  for (let j = 1; j < 6; j++) {
    pano('frente', 0.8, 3.0, j * 0.6, j * 0.6 + 0.03, 6.638, 'liso', JU);
    pano('izq', 6.65, ZB, j * 0.6, j * 0.6 + 0.03, 0.788, 'liso', JU);
  }
  aviso('frente', 1.4, 2.2, 2.75, 3.05, 6.62, '19-54', {fondo: BL, tinta: 0x77797a});
  ventana('frente', 3.0, 6.0, 0.05, 3.6, 7.6, {vidrio: 0x24292c, marco: 0x33383a, nx: 3, ny: 1});
  ventana('frente', 7.9, 10.4, 0.05, 3.6, 7.6, {vidrio: 0x24292c, marco: 0x33383a, nx: 2, ny: 1});
  pano('frente', 6.0, 7.9, 0, 3.6, 7.58, 'vidrio', 0x1c2022);
  caja(3.0, 6.0, 1.05, 1.1, 7.48, 7.6, 'metal', 0xa4a9ab);
  caja(7.9, 10.4, 1.05, 1.1, 7.48, 7.6, 'metal', 0xa4a9ab);
  caja(5.0, 5.9, 0.05, 0.25, 7.48, 7.6, 'metal', 0xa4a9ab);
  caja(8.0, 8.9, 0.05, 0.25, 7.48, 7.6, 'metal', 0xa4a9ab);
  // revolving door
  const cx = 6.95, cz = 7.6, R = 0.95, M = 8;
  for (let k = 0; k < M; k++) {
    const t0 = Math.PI * k / M, t1 = Math.PI * (k + 1) / M;
    const xa = cx - R * Math.cos(t0), xb = cx - R * Math.cos(t1);
    const za = cz - R * Math.sin(t0), zb = cz - R * Math.sin(t1);
    cuad([xa, 0, za], [xb, 0, zb], [xb, 2.6, zb], [xa, 2.6, za], 'vidrio', 0x2b3235);
    cuad([xa, 2.6, za], [xb, 2.6, zb], [xb, 3.6, zb], [xa, 3.6, za], 'metal', 0x7d7c79);
    if (k % 2 === 0) caja(xa - 0.025, xa + 0.025, 0, 2.6, za - 0.025, za + 0.025, 'metal', 0x9da1a2);
  }
  // oblique white canopy band over the lobby
  const ZC = 5.7;
  cuad([0.8, 3.6, 6.58], [10.4, 3.6, ZC], [10.4, 5.0, ZC], [0.8, 5.0, 6.58], 'liso', BL);
  cuad([0.8, 5.0, 6.58], [10.4, 5.0, ZC], [10.4, 5.0, 6.62], [0.8, 5.0, 6.62], 'liso', BL2);
  cuad([0.8, 3.6, 6.58], [10.4, 3.6, ZC], [10.4, 3.6, 6.62], [0.8, 3.6, 6.62], 'liso', BL2);

  // ---------- Right podium: garage and glazed terrace ----------
  caja(37.7, 44.7, 3.7, 5.4, 1.9, ZB, 'liso', BL);
  pano('frente', 37.7, 44.7, 4.5, 4.53, 1.888, 'liso', JU);
  for (const x of [39.4, 41.1, 42.8]) pano('frente', x, x + 0.02, 3.7, 5.4, 1.888, 'liso', 0xb4b6b6);
  caja(44.1, 44.7, 0, 3.7, 1.9, 2.7, 'liso', BL);
  for (let j = 1; j < 6; j++) pano('frente', 44.1, 44.7, j * 0.6, j * 0.6 + 0.03, 1.888, 'liso', JU);
  caja(44.4, 44.7, 0, 3.7, 2.7, ZB, 'liso', BL2);
  caja(37.7, 44.4, 0, 3.7, 12, ZB, 'liso', 0x1d1e1f);
  caja(37.7, 37.8, 0, 3.6, 2.0, 5.2, 'metal', 0x1c1e20);
  aviso('frente', 40.5, 43.6, 2.75, 2.95, 11.95, 'RESIDENTES', {fondo: 0xb8b8b4, tinta: 0x8a2a20});
  techo(37.7, 44.7, 8, ZB, 5.42, 'concreto', 0x8f8f8b);
  caja(37.8, 44.5, 5.4, 7.45, 2.2, 8, 'vidrio', 0x3b4346);
  caja(37.7, 44.6, 7.45, 7.55, 2.05, 8.1, 'metal', 0x2b2e30);
  for (let k = 0; k <= 6; k++) {
    const x = 37.85 + k * 1.1;
    caja(x - 0.03, x + 0.03, 5.4, 7.45, 2.12, 2.22, 'metal', k === 6 ? 0xd8dada : 0x34393b);
  }
  baranda('frente', 37.8, 44.6, 5.4, 2.0, {alto: 1.1, color: 0xe2e4e4, cada: 1.1});
  pano('frente', 39.3, 39.75, 5.45, 6.3, 2.17, 'liso', 0xb18246);
  baranda('der', 8.2, 34.6, 5.4, 44.6, {alto: 1.0, color: 0x4b5052, cada: 1.5});

  // ---------- Low rear volume ----------
  caja(0.8, 32.7, 0, 12.2, ZB - 0.1, 56.9, 'liso', BL2);
  techo(0.8, 32.7, ZB, 56.9, 12.22, 'concreto', 0x8a8a86);
  caja(0.8, 1.0, 12.2, 12.9, ZB, 56.9, 'liso', BL);
  caja(32.5, 32.7, 12.2, 12.9, ZB, 56.9, 'liso', BL);
  caja(0.8, 32.7, 12.2, 12.9, 56.7, 56.9, 'liso', BL);
  pano('izq', 37, 55, 5, 11.4, 0.78, 'metal', 0x6f7577);
  for (let k = 0; k < 16; k++)
    caja(0.7, 0.8, 5.0 + k * 0.4, 5.14 + k * 0.4, 37, 55, 'metal', GR);
  for (let f = 0; f < 3; f++) {
    const y = 1.2 + f * 3.7;
    ventana('fondo', 3, 15, y, y + 1.6, 56.9, {vidrio: 0x3a4c50, marco: 0x3a4244, nx: 9, ny: 1});
    ventana('fondo', 18, 30.5, y, y + 1.6, 56.9, {vidrio: 0x3a4c50, marco: 0x3a4244, nx: 9, ny: 1});
    ventana('der', 38, 54, y, y + 1.6, 32.7, {vidrio: 0x3a4c50, marco: 0x3a4244, nx: 11, ny: 1});
  }
}
