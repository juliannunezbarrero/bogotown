export const medidas = { ancho: 20.0, fondo: 22.3, alto: 7.82 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb79f77, PIEDRA2 = 0x9c845f, CREMA = 0xcfc4ab, LOSA = 0xc6c2b8,
        ALERO = 0x6e6355, MADERA = 0x3a2a21, OSCURO = 0x2b2623, REJA = 0xc9ccca,
        VIDRIO = 0x3c4748, SETO = 0x5f7a2c, SETO2 = 0x8c9a35, CUB = 0x8f8a80;

  // ---------- Ground floor volumes (follow the lot notch on the right) ----------
  const F = 1.2; // recessed ground floor wall
  caja(0.12, 19.9, 0, 2.95, F, 8.85, 'liso', CREMA);
  caja(0.12, 17.1, 0, 2.95, 8.85, 14.45, 'liso', CREMA);
  caja(0.12, 19.9, 0, 2.95, 14.45, 22.2, 'liso', CREMA);

  // First slab / terrace, projecting over the ground floor
  caja(0.12, 19.95, 2.95, 3.4, 0.05, 8.87, 'concreto', LOSA);
  caja(0.12, 17.15, 2.95, 3.4, 8.87, 14.43, 'concreto', LOSA);
  caja(0.12, 19.95, 2.95, 3.4, 14.43, 22.25, 'concreto', LOSA);
  caja(0.12, 19.95, 2.82, 2.95, 0.4, F, 'liso', 0x7a7064);

  // ---------- Entrance platform, planters, steps ----------
  caja(0.12, 19.9, 0, 0.1, -1.45, F, 'concreto', 0xa9a49a);
  for (let i = 0; i < 9; i++) {
    const x = 13.1 + i * 0.75;
    caja(x, x + 0.05, 0.1, 0.115, -1.4, 1.1, 'liso', 0x7d7a73);
  }
  for (let i = 0; i < 3; i++)
    caja(13.0, 19.6, 0.1, 0.115, -1.1 + i * 0.75, -1.05 + i * 0.75, 'liso', 0x7d7a73);

  const jardinera = (x0, x1, z0, z1) => {
    caja(x0, x1, 0.1, 0.62, z0, z1, 'concreto', PIEDRA);
    caja(x0, x1, 0.62, 0.7, z0 - 0.03, z1, 'liso', 0xc3b18d);
    const n = Math.max(2, Math.round((x1 - x0) / 0.8)), w = (x1 - x0 - 0.2) / n;
    for (let i = 0; i < n; i++)
      caja(x0 + 0.1 + i * w, x0 + 0.1 + (i + 1) * w, 0.7, 1.0 + 0.07 * (i % 3),
           z0 + 0.1, z1 - 0.1, 'liso', i % 2 ? SETO : SETO2);
  };
  jardinera(0.2, 4.4, -1.4, -0.4);
  jardinera(6.3, 12.2, -1.4, -0.4);
  caja(4.5, 6.2, 0.1, 0.24, -1.1, F, 'concreto', 0xb5afa3);
  caja(4.5, 6.2, 0.24, 0.38, -0.7, F, 'concreto', 0xb5afa3);
  caja(6.2, 8.7, 0.1, 0.38, -0.3, F, 'concreto', 0xb5afa3);

  // ---------- Ground floor front ----------
  // stone pillars supporting the slab
  const pilar = (x0, x1, z0) => caja(x0, x1, 0.1, 2.95, z0, F, 'concreto', PIEDRA);
  pilar(0.15, 0.55, 0.3);
  pilar(5.75, 6.1, 0.7);
  pilar(8.75, 9.1, 0.7);
  pilar(12.3, 12.85, 0.3);
  pilar(19.5, 19.9, 0.3);

  // living-room windows with light curtains
  ventana('frente', 0.75, 3.0, 0.65, 2.7, F, {vidrio: VIDRIO, marco: OSCURO, nx: 3});
  ventana('frente', 3.2, 5.6, 0.65, 2.7, F, {vidrio: 0x687170, marco: OSCURO, nx: 3});
  ventana('frente', 9.3, 12.1, 0.65, 2.7, F, {vidrio: VIDRIO, marco: OSCURO, nx: 4});

  // decorative white grille made of short staggered bars
  const reja = (x0, x1, y0, y1, z) => {
    const n = 8, h = (y1 - y0) / n, c = (x0 + x1) / 2, w = (x1 - x0) / 2;
    for (let k = 0; k < n; k++) {
      const s = k % 2 ? 0.8 : 1, y = y0 + (k + 0.4) * h;
      caja(c - w * s, c + w * s, y, y + 0.055, z - 0.05, z, 'metal', REJA);
    }
    for (const f of [-0.5, 0.5])
      caja(c + f * w - 0.02, c + f * w + 0.02, y0 + 0.4 * h, y1 - 0.4 * h, z - 0.035, z, 'metal', REJA);
  };

  // main entrance: dark door with grilles
  caja(6.15, 8.7, 0.38, 2.82, F - 0.12, F, 'liso', OSCURO);
  for (let i = 0; i < 3; i++) {
    const x = 6.22 + i * 0.82;
    pano('frente', x, x + 0.74, 0.5, 2.7, F - 0.13, 'vidrio', 0x2e3535);
    reja(x + 0.08, x + 0.66, 0.65, 2.55, F - 0.12);
  }

  // garage: six dark wooden panels, each with its grille
  caja(12.85, 19.5, 0.1, 2.82, F - 0.15, F, 'liso', MADERA);
  const gw = 6.65 / 6;
  for (let i = 0; i < 6; i++) {
    const x = 12.85 + i * gw;
    caja(x + 0.02, x + 0.07, 0.1, 2.82, F - 0.2, F - 0.15, 'liso', 0x241914);
    reja(x + 0.17, x + gw - 0.1, 0.75, 2.2, F - 0.15);
  }
  caja(12.85, 19.5, 2.5, 2.58, F - 0.2, F - 0.15, 'liso', 0x241914);

  // ---------- Terrace edge: planters alternating with railings ----------
  const maceta = (x0, x1) => {
    caja(x0, x1, 3.4, 3.52, 0.2, 0.7, 'concreto', 0x8d8371);
    caja(x0, x1, 3.52, 3.95, 0.07, 0.8, 'concreto', 0xbcae92);
    caja(x0, x1, 3.7, 3.74, 0.05, 0.07, 'liso', 0x8d8371);
    const n = Math.round((x1 - x0) / 0.6), w = (x1 - x0 - 0.2) / n;
    for (let i = 0; i < n; i++)
      caja(x0 + 0.1 + i * w, x0 + 0.1 + (i + 1) * w, 3.95, 4.08 + 0.06 * ((i * 2) % 3),
           0.2, 0.68, 'liso', i % 2 ? SETO : 0x4f6a30);
  };
  maceta(0.3, 3.8);
  maceta(6.9, 9.9);
  maceta(11.2, 14.2);
  maceta(16.8, 19.8);
  const bar = {alto: 0.9, color: 0x3a3733, cada: 0.16};
  baranda('frente', 3.8, 6.9, 3.4, 0.2, bar);
  baranda('frente', 9.9, 11.2, 3.4, 0.2, bar);
  baranda('frente', 14.2, 16.8, 3.4, 0.2, bar);
  baranda('izq', 0.3, 8.8, 3.4, 0.25, {alto: 0.9, color: 0x3a3733, cada: 0.3});
  baranda('der', 0.3, 8.7, 3.4, 19.8, {alto: 0.9, color: 0x3a3733, cada: 0.3});

  // ---------- Upper floor, set back ----------
  const U = 2.6;
  caja(4.0, 17.6, 3.4, 6.0, U, 8.8, 'liso', CREMA);
  caja(4.0, 17.0, 3.4, 6.0, 8.8, 16.0, 'liso', CREMA);

  // stone cladding at both ends of the front
  const chapa = (x0, x1) => {
    caja(x0, x1, 3.4, 6.0, U - 0.12, U, 'concreto', PIEDRA);
    for (let r = 0; r < 5; r++)
      for (let c = 0; c < 4; c++) {
        if ((r * 3 + c * 2) % 4 > 1) continue;
        const w = (x1 - x0) / 4;
        pano('frente', x0 + c * w + 0.04, x0 + (c + 1) * w - 0.04,
             3.45 + r * 0.5, 3.9 + r * 0.5, U - 0.13, 'concreto', (r + c) % 2 ? PIEDRA2 : 0xc9b48b);
      }
  };
  chapa(4.0, 6.9);
  chapa(14.7, 17.6);
  chapa(10.0, 10.9);

  // dark strip windows and terrace doors
  ventana('frente', 7.0, 9.9, 3.5, 5.75, U, {vidrio: VIDRIO, marco: 0x40332a, nx: 4});
  ventana('frente', 11.0, 14.6, 3.5, 5.75, U, {vidrio: VIDRIO, marco: 0x40332a, nx: 5});

  // roof slab with wide dark eaves
  caja(3.3, 18.3, 6.0, 6.3, 1.5, 8.85, 'concreto', ALERO);
  caja(3.3, 17.15, 6.0, 6.3, 8.85, 16.5, 'concreto', ALERO);
  caja(3.25, 18.35, 6.22, 6.36, 1.44, 8.86, 'liso', 0x91877a);
  caja(3.25, 17.17, 6.22, 6.36, 8.86, 16.55, 'liso', 0x91877a);
  techo(3.5, 18.1, 1.7, 8.8, 6.38, 'concreto', CUB);
  techo(3.5, 16.95, 8.8, 16.3, 6.38, 'concreto', CUB);

  // white spherical tank on the roof
  const cx = 12.3, cy = 7.1, cz = 4.2, R = 0.72, N = 12, M = 6;
  caja(cx - 0.4, cx + 0.4, 6.3, 6.62, cz - 0.4, cz + 0.4, 'concreto', 0xa39c8e);
  const pt = (i, j) => {
    const a = i / N * Math.PI * 2, b = -Math.PI / 2 + j / M * Math.PI;
    return [cx + R * Math.cos(b) * Math.cos(a), cy + R * Math.sin(b), cz + R * Math.cos(b) * Math.sin(a)];
  };
  for (let j = 0; j < M; j++)
    for (let i = 0; i < N; i++)
      cuad(pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1), 'liso', (i + j) % 2 ? 0xe0ddd3 : 0xd2cec3);

  // stair/skylight housing towards the back of the roof
  caja(7.0, 9.6, 6.3, 6.85, 10.5, 13.0, 'liso', CREMA);
  techo(7.15, 9.45, 10.65, 12.85, 6.87, 'vidrio', 0x6d8288);

  // ---------- Sides ----------
  for (const z of [3.6, 6.2]) {
    ventana('izq', z, z + 1.7, 4.2, 5.6, 4.0, {vidrio: VIDRIO, marco: 0x40332a, nx: 2});
    ventana('der', z, z + 1.7, 4.2, 5.6, 17.6, {vidrio: VIDRIO, marco: 0x40332a, nx: 2});
  }
  for (const z of [9.6, 12.4]) {
    ventana('izq', z, z + 1.7, 4.2, 5.6, 4.0, {vidrio: VIDRIO, marco: 0x40332a, nx: 2});
    ventana('der', z, z + 1.5, 4.2, 5.6, 17.0, {vidrio: VIDRIO, marco: 0x40332a, nx: 2});
  }
  // light well in the right-hand notch
  ventana('der', 9.5, 11.3, 0.9, 2.5, 17.1, {vidrio: VIDRIO, marco: 0x40332a, nx: 2});
  ventana('der', 12.0, 13.8, 0.9, 2.5, 17.1, {vidrio: VIDRIO, marco: 0x40332a, nx: 2});

  // ---------- Back ----------
  rejilla(0.8, 19.2, 0.8, 2.6, 5, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) ventana('fondo', a0, a1, 0.1, y1, 22.2, {vidrio: VIDRIO, marco: 0x40332a, nx: 3});
    else ventana('fondo', a0, a1, y0, y1, 22.2, {vidrio: VIDRIO, marco: 0x40332a, nx: 2});
  }, {margenX: 0.5, margenY: 0});
  rejilla(4.3, 16.7, 4.0, 5.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16.0, {vidrio: VIDRIO, marco: 0x40332a, nx: 2});
  }, {margenX: 0.4, margenY: 0});
  baranda('fondo', 0.3, 19.8, 3.4, 22.1, {alto: 0.9, color: 0x3a3733, cada: 0.3});
  baranda('izq', 8.8, 22.1, 3.4, 0.25, {alto: 0.9, color: 0x3a3733, cada: 0.4});
  baranda('der', 14.6, 22.1, 3.4, 19.8, {alto: 0.9, color: 0x3a3733, cada: 0.4});
}
