export const medidas = { ancho: 26.8, fondo: 39.4, alto: 39.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb97f63, BRICK2 = 0xad7359, GRIS = 0xa9a69c, CLARO = 0xd3d0c7;
  const OSC = 0x4a4d50, VID = 0x71828f, MARCO = 0xd8d8d2, ROOF = 0x85837d;
  const PB = 3.2, FH = 2.75, N = 12, H = PB + N * FH, C = 13.4;
  const fy = i => PB + i * FH;

  // ---- main volumes, with the open court on the left side ----
  caja(2.0, 24.8, 0, H, 2.0, 13.0, 'ladrillo', BRICK);
  caja(12.8, 24.8, 0, H, 13.0, 23.4, 'ladrillo', BRICK);
  caja(2.0, 24.8, 0, H, 23.4, 39.2, 'ladrillo', BRICK);
  caja(1.05, 2.0, 0, H - FH, 29.2, 33.9, 'ladrillo', BRICK2);

  // ---- front relief: a symmetrical composition around the centre ----
  caja(C - 1.4, C + 1.4, PB, H + 0.8, 1.3, 2.0, 'ladrillo', BRICK);
  for (const s of [-1, 1]) {
    const bx = (a, b, y0, y1, z0, z1, m, c) =>
      caja(Math.min(C + s * a, C + s * b), Math.max(C + s * a, C + s * b), y0, y1, z0, z1, m, c);
    bx(1.4, 2.5, 0, H + 0.8, 1.1, 2.0, 'concreto', GRIS);
    bx(4.4, 7.4, 0, H + 0.8, 1.3, 2.0, 'ladrillo', BRICK);
    bx(7.4, 11.4, 0, H + 1.4, 0.7, 2.0, 'ladrillo', BRICK2);
    const r0 = Math.min(C + s * 2.5, C + s * 4.4), r1 = Math.max(C + s * 2.5, C + s * 4.4);
    pano('frente', r0, r1, 0, H, 1.97, 'concreto', 0x99988f);
    const w0 = Math.min(C + s * 5.3, C + s * 6.6), w1 = Math.max(C + s * 5.3, C + s * 6.6);
    for (let i = 0; i < N; i++) {
      const y = fy(i);
      ventana('frente', r0 + 0.12, r1 - 0.12, y + 0.85, y + 2.4, 1.97, {vidrio: VID, marco: OSC, nx: 2});
      ventana('frente', w0, w1, y + 0.85, y + 2.3, 1.3, {vidrio: VID, marco: MARCO});
    }
    ventana('frente', r0 + 0.12, r1 - 0.12, 0.7, 2.7, 1.97, {vidrio: VID, marco: OSC, nx: 2});
    ventana('frente', w0 - 0.3, w1 + 0.3, 0.8, 2.6, 1.3, {vidrio: VID, marco: OSC, nx: 2});
  }
  for (let i = 0; i < N; i++) {
    const y = fy(i);
    ventana('frente', C - 1.1, C + 1.1, y + 0.65, y + 2.35, 1.3, {vidrio: 0x9aa7ae, marco: 0xe8e8e2, nx: 3});
  }

  // ---- entrance and canopy ----
  ventana('frente', C - 1.3, C + 1.3, 0.05, 2.75, 2.0, {vidrio: 0x52626c, marco: OSC, nx: 2});
  caja(C - 2.5, C + 2.5, 2.9, 3.2, 0.7, 2.0, 'concreto', CLARO);

  // ---- right side: plinth, stacked balconies and concrete fins ----
  pano('der', 2.0, 5.3, 0, H, 24.84, 'concreto', GRIS);
  caja(24.8, 26.7, 0, PB, 5.4, 37.1, 'concreto', GRIS);
  const top = fy(N - 1);
  const fins = [[5.4, 5.9], [15.3, 16.7], [25.9, 27.3], [36.6, 37.1]];
  for (const f of fins) caja(24.8, 26.45, PB, top, f[0], f[1], 'concreto', GRIS);
  const bays = [[5.9, 15.3], [16.7, 25.9], [27.3, 36.6]];
  for (const b of bays) {
    for (let i = 0; i < N; i++) {
      const y = fy(i), a = b[0], d = b[1], m = (a + d) / 2;
      ventana('der', a + 0.5, m - 0.3, y + 0.2, y + 2.35, 24.8, {vidrio: VID, marco: OSC, nx: 3});
      pano('der', m + 0.8, d - 0.6, y + 0.8, y + 2.3, 24.84, 'vidrio', VID);
      if (i < N - 1) {
        if (i > 0) caja(24.8, 26.7, y - 0.2, y + 0.05, a, d, 'concreto', CLARO);
        caja(26.5, 26.7, y - 0.02, y + 0.55, a, d, 'liso', CLARO);
        baranda('der', a, d, y + 0.55, 26.6, {alto: 0.45, color: OSC, vidrio: 0x93a5ad});
      }
    }
    ventana('der', b[0] + 1, b[1] - 1, 0.9, 2.6, 26.7, {vidrio: VID, marco: OSC, nx: 4});
  }
  // heavy slab over the balconies, used as the top-floor terrace
  caja(24.8, 26.7, top - 0.35, top + 0.15, 5.4, 37.1, 'concreto', 0x8f8f8a);
  baranda('der', 5.4, 37.1, top + 0.15, 26.6, {alto: 1.0, color: OSC, cada: 1.2});

  // ---- left side, court and back ----
  for (let i = 0; i < N; i++) {
    const y = fy(i);
    for (const z of [4.2, 9.2, 25.2, 35.7])
      ventana('izq', z, z + 1.7, y + 0.85, y + 2.3, 2.0, {vidrio: VID, marco: MARCO});
    if (i < N - 1) pano('izq', 30.4, 32.7, y + 0.85, y + 2.3, 1.02, 'vidrio', VID);
    for (const z of [15, 19.3])
      pano('izq', z, z + 1.8, y + 0.85, y + 2.3, 12.77, 'vidrio', VID);
    for (const x of [4, 8.6]) {
      pano('fondo', x, x + 1.6, y + 0.85, y + 2.3, 13.03, 'vidrio', VID);
      pano('frente', x, x + 1.6, y + 0.85, y + 2.3, 23.37, 'vidrio', VID);
    }
    for (const x of [3.6, 8, 12.3, 16.7, 21.1])
      ventana('fondo', x, x + 2.0, y + 0.85, y + 2.3, 39.2, {vidrio: VID, marco: MARCO});
  }
  // concrete bands on the rear facade
  for (const x of [6.4, 10.7, 15.1, 19.5])
    pano('fondo', x, x + 0.9, 0, H, 39.23, 'concreto', GRIS);
  ventana('fondo', 12.3, 14.3, 0.05, 2.5, 39.2, {vidrio: VID, marco: OSC, nx: 2});

  // ---- roof surfaces and parapets ----
  techo(2.0, 24.8, 2.0, 13.0, H + 0.03, 'concreto', ROOF);
  techo(12.8, 24.8, 13.0, 23.4, H + 0.03, 'concreto', ROOF);
  techo(2.0, 24.8, 23.4, 39.2, H + 0.03, 'concreto', ROOF);
  const P = H + 0.8;
  caja(2.0, 24.8, H, P, 2.0, 2.25, 'ladrillo', BRICK);
  caja(24.55, 24.8, H, P, 2.25, 38.95, 'ladrillo', BRICK);
  caja(2.0, 24.8, H, P, 38.95, 39.2, 'ladrillo', BRICK);
  caja(2.0, 2.25, H, P, 2.25, 13.0, 'ladrillo', BRICK);
  caja(2.0, 2.25, H, P, 23.4, 38.95, 'ladrillo', BRICK);
  caja(2.25, 12.8, H, P, 12.75, 13.0, 'ladrillo', BRICK);
  caja(12.8, 13.05, H, P, 13.0, 23.4, 'ladrillo', BRICK);
  caja(2.25, 12.8, H, P, 23.4, 23.65, 'ladrillo', BRICK);

  // lift machine room and water tank
  caja(14.8, 20.6, H, H + 3.1, 14.5, 21.5, 'ladrillo', BRICK2);
  caja(14.6, 20.8, H + 3.1, H + 3.35, 14.3, 21.7, 'concreto', GRIS);
  ventana('frente', 16.6, 18.8, H + 1.2, H + 2.3, 14.5, {vidrio: VID, marco: OSC, nx: 2});
  caja(8.0, 12.0, H, H + 2.0, 28.0, 32.5, 'concreto', GRIS);
}
