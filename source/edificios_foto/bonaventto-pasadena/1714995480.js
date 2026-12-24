export const medidas = { ancho: 26.2, fondo: 24.9, alto: 33.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb09880, BROWN = 0x74503f, DARK = 0x222327, CONC = 0xbdb6a8, WHITE = 0xdedcd4;
  const FRAME = 0x1d1f22, GLASS = 0x8fa6b5, WOOD = 0x6e5445, ROOF = 0x8a8780, FROST = 0xb4c8c8;
  const L = 1.8, Z0 = 0.1, B = 2.3, BF = 6.3, R = 26.1, TR = 22;
  const F = k => 3.4 + 2.75 * (k - 2); // floor level of storey k (2..11)
  const TOP = 30.9;

  // ---------- GROUND FLOOR (recessed) ----------
  caja(2.6, 12.5, 0, 3.1, 0.9, 14.6, 'liso', DARK);
  caja(2.6, 14.3, 0, 3.1, 14.6, 24.4, 'liso', DARK);
  caja(14.3, 25.6, 0, 3.1, 7.0, 23.6, 'liso', DARK);
  caja(25.6, R, 0, 3.1, 9, 23.8, 'liso', WHITE);
  caja(25.7, 26.0, 0, 3.1, 6.5, 6.8, 'concreto', CONC);

  // ---------- BEIGE FRONT TOWER ----------
  caja(3.2, 8.7, 3.1, TOP, Z0, 14.6, 'ladrillo', BEIGE);
  caja(L, 3.2, 3.1, TOP, Z0, 7.4, 'ladrillo', BEIGE);
  caja(L, 3.2, 3.1, TOP, 12, 14.6, 'ladrillo', BEIGE);
  caja(8.7, 12.5, 3.1, TOP, 1.4, 14.6, 'liso', DARK);
  // roof slab and parapet
  caja(L, 13, TOP - 0.3, TOP + 0.02, Z0, 14.6, 'ladrillo', BEIGE);
  techo(L + 0.25, 12.75, Z0 + 0.25, 14.35, TOP + 0.04, 'concreto', ROOF);
  caja(L, 13, TOP, 31.8, Z0, Z0 + 0.25, 'ladrillo', BEIGE);
  caja(L, 13, TOP, 31.8, 14.35, 14.6, 'ladrillo', BEIGE);
  caja(L, L + 0.25, TOP, 31.8, Z0 + 0.25, 14.35, 'ladrillo', BEIGE);
  caja(12.75, 13, TOP, 31.8, Z0 + 0.25, 14.35, 'ladrillo', BEIGE);
  // white fascia under the overhang
  caja(L + 0.15, 12.8, 2.88, 3.1, Z0 + 0.15, 14.4, 'liso', WHITE);

  // ---------- DARK RECESS + BROWN TOWER ----------
  caja(12.5, 14.3, 0, 30.4, 7.3, 17, 'liso', DARK);
  caja(B, 12.5, 3.1, 31.2, 14.6, 17, 'ladrillo', BROWN);
  caja(14.3, TR, 3.1, 31.2, BF, 21, 'ladrillo', BROWN);
  techo(14.5, TR - 0.2, BF + 0.2, 20.8, 31.22, 'concreto', ROOF);
  caja(14.3, TR, 31.2, 31.7, BF, BF + 0.2, 'ladrillo', BROWN);
  caja(TR - 0.2, TR, 31.2, 31.7, BF + 0.2, 21, 'ladrillo', BROWN);
  caja(14.3, TR - 0.2, 31.2, 31.7, 20.8, 21, 'ladrillo', BROWN);
  // stepped rear-left bay, one storey lower
  caja(B + 0.1, 12.5, 6.2, 28.6, 17, 17.6, 'ladrillo', BROWN);
  // stair / lift penthouse
  caja(9, 16, TOP, 33.2, 9.5, 15.5, 'ladrillo', BEIGE);
  caja(8.9, 16.1, 33.2, 33.4, 9.4, 15.6, 'concreto', CONC);
  ventana('der', 10.5, 14.3, 31.8, 32.9, 16, {vidrio: GLASS, marco: FRAME, nx: 3});

  // ---------- LOW BROWN WINGS WITH TERRACES ----------
  caja(TR, R, 3.1, 6.2, BF, 21, 'ladrillo', BROWN);
  caja(18.8, R, 3.1, 6.2, 21, 23.8, 'ladrillo', BROWN);
  caja(B, 14.3, 3.1, 6.2, 17, 21, 'ladrillo', BROWN);
  caja(B, 18.8, 3.1, 6.2, 21, 24.7, 'ladrillo', BROWN);
  techo(TR, R - 0.2, BF + 0.2, 21, 6.23, 'concreto', ROOF);
  techo(18.8, R - 0.2, 21, 23.6, 6.23, 'concreto', ROOF);
  techo(B + 0.2, 14.3, 17.6, 21, 6.23, 'concreto', ROOF);
  techo(B + 0.2, 18.8, 21, 24.5, 6.23, 'concreto', ROOF);
  caja(TR, R, 6.2, 7.7, BF, BF + 0.2, 'ladrillo', BROWN);
  caja(R - 0.2, R, 6.2, 7.7, BF + 0.2, 23.8, 'ladrillo', BROWN);
  caja(18.8, R - 0.2, 6.2, 7.7, 23.6, 23.8, 'ladrillo', BROWN);
  caja(B, B + 0.2, 6.2, 7.5, 17.6, 24.7, 'ladrillo', BROWN);
  caja(B + 0.2, 18.8, 6.2, 7.5, 24.5, 24.7, 'ladrillo', BROWN);
  caja(18.6, 18.8, 6.2, 7.5, 23.8, 24.5, 'ladrillo', BROWN);
  baranda('frente', TR + 0.1, R - 0.1, 7.7, BF + 0.1, {alto: 0.7, color: FRAME, cada: 1.4});
  pano('der', 9, 23.8, 3.1, 7.7, R + 0.02, 'liso', WHITE);
  caja(14.4, R - 0.1, 2.9, 3.1, BF + 0.12, 23.5, 'liso', WHITE);
  // small terrace pergola on the left wing
  for (const [px, pz] of [[2.9, 19], [5.6, 19], [2.9, 22], [5.6, 22]])
    caja(px, px + 0.08, 6.2, 8.5, pz, pz + 0.08, 'metal', FRAME);
  caja(2.7, 5.9, 8.5, 8.6, 18.8, 22.3, 'metal', 0x77736b);

  // ---------- HELPERS ----------
  const slitF = (a0, a1, y0, y1, p) => {
    const t = 0.09, q = p - 0.13;
    caja(a0 - t, a1 + t, y1, y1 + t, q, p + 0.02, 'concreto', CONC);
    caja(a0 - t, a1 + t, y0 - t, y0, q, p + 0.02, 'concreto', CONC);
    caja(a0 - t, a0, y0, y1, q, p + 0.02, 'concreto', CONC);
    caja(a1, a1 + t, y0, y1, q, p + 0.02, 'concreto', CONC);
    ventana('frente', a0, a1, y0, y1, p, {vidrio: 0x3b444b, marco: FRAME, grosor: 0.04, saliente: 0.03, nx: 3});
  };
  const slitI = (a0, a1, y0, y1, p) => {
    const t = 0.09, q = p - 0.09;
    caja(q, p + 0.02, y1, y1 + t, a0 - t, a1 + t, 'concreto', CONC);
    caja(q, p + 0.02, y0 - t, y0, a0 - t, a1 + t, 'concreto', CONC);
    caja(q, p + 0.02, y0, y1, a0 - t, a0, 'concreto', CONC);
    caja(q, p + 0.02, y0, y1, a1, a1 + t, 'concreto', CONC);
    ventana('izq', a0, a1, y0, y1, p, {vidrio: 0x3b444b, marco: FRAME, grosor: 0.04, saliente: 0.03, nx: 2});
  };

  // ---------- STOREYS 2..11 ----------
  for (let k = 2; k <= 11; k++) {
    const f = F(k), top = k === 11 ? TOP - 0.35 : F(k + 1) - 0.35;

    // FRONT beige: slit window
    slitF(2.95, 5.1, f + 1.8, f + 2.27, Z0);
    // front corner balcony glazing
    ventana('frente', 8.75, 12.45, f + 0.15, top, 1.4, {vidrio: GLASS, marco: FRAME, nx: 3});
    ventana('der', 1.45, 3.0, f + 0.15, top, 12.5, {vidrio: GLASS, marco: FRAME});

    // LEFT side: balcony back wall
    ventana('izq', 11.4, 11.97, f + 0.15, top, 3.2, {vidrio: GLASS, marco: FRAME});
    pano('izq', 10, 11.4, f, top + 0.05, 3.17, 'liso', WOOD);
    ventana('izq', 8.0, 10, f + 0.15, top, 3.2, {vidrio: GLASS, marco: FRAME, nx: 2});

    if (k === 2) {
      // solid brick parapets at first upper floor
      caja(L, 3.2, 3.1, 3.4, 7.4, 12, 'ladrillo', BEIGE);
      caja(L, L + 0.2, 3.4, 4.6, 7.4, 12, 'ladrillo', BEIGE);
      caja(8.7, 13, 3.1, 3.4, Z0, 3, 'ladrillo', BEIGE);
      caja(8.7, 13, 3.4, 4.6, Z0, Z0 + 0.2, 'ladrillo', BEIGE);
      caja(12.8, 13, 3.4, 4.6, Z0 + 0.2, 3, 'ladrillo', BEIGE);
      ventana('izq', 12.08, 14.15, 4.6, 6.1, L, {vidrio: GLASS, marco: FRAME, grosor: 0.09});
      caja(L - 0.06, L + 0.02, 4.6, 6.1, 13.68, 13.76, 'metal', FRAME);
    } else {
      caja(L, 3.2, f - 0.3, f + 0.15, 7.4, 12, 'concreto', CONC);
      caja(8.7, 13, f - 0.3, f + 0.15, Z0, 3, 'concreto', CONC);
      const r = f + 0.15;
      baranda('izq', 7.45, 11.95, r, L + 0.08, {alto: 1.0, color: FRAME, cada: 1.1});
      baranda('frente', 8.75, 12.95, r, Z0 + 0.08, {alto: 1.0, color: FRAME, vidrio: 0x9fb4bc});
      baranda('der', Z0 + 0.1, 2.95, r, 12.92, {alto: 1.0, color: FRAME, cada: 1.0});
      for (let b = 1; b <= 4; b++) {
        const y = r + b * 0.19;
        caja(L + 0.07, L + 0.1, y, y + 0.025, 7.4, 12, 'metal', FRAME);
        caja(8.7, 12.95, y, y + 0.025, Z0 + 0.02, Z0 + 0.05, 'metal', FRAME);
      }
      for (let b = 0; b < 4; b++) {
        const x = 8.95 + b * 1.28;
        caja(x, x + 0.06, f - 0.05, r + 1.0, Z0 - 0.04, Z0 + 0.02, 'metal', FRAME);
      }
      slitI(12.25, 13.4, f + 1.8, f + 2.25, L);
    }

    // LEFT side: continuous window column, 3 bays (wide + narrow leaf)
    const s = k === 2 ? 4.6 : f + 0.15;
    if (k > 2) caja(L - 0.05, L + 0.02, f - 0.35, f + 0.15, 1.1, 7.4, 'concreto', CONC);
    rejilla(1.1, 7.4, s, top, 3, 1, (a0, a1, y0, y1) => {
      ventana('izq', a0, a1, y0, y1, L, {vidrio: GLASS, marco: FRAME, grosor: 0.08});
      caja(L - 0.06, L + 0.02, y0, y1, a0 + 0.55, a0 + 0.63, 'metal', FRAME);
    });
    if (k > 2) caja(L - 0.06, L + 0.02, s + 0.68, s + 0.76, 1.1, 7.4, 'metal', FRAME);

    // BROWN front: window column
    const bs = k === 2 ? 4.3 : f + 0.15;
    if (k > 2) caja(14.9, 17.5, f - 0.35, f + 0.15, BF - 0.05, BF + 0.02, 'concreto', CONC);
    ventana('frente', 14.9, 17.5, bs, top, BF, {vidrio: GLASS, marco: FRAME, grosor: 0.08});
    caja(14.9, 17.5, bs + 0.72, bs + 0.8, BF - 0.06, BF + 0.02, 'metal', FRAME);
    caja(15.4, 15.48, bs, top, BF - 0.06, BF + 0.02, 'metal', FRAME);
    caja(16.85, 16.93, bs, top, BF - 0.06, BF + 0.02, 'metal', FRAME);

    if (k > 2) {
      slitF(19.9, 21.75, f + 1.8, f + 2.25, BF);
      // RIGHT side of the brown tower
      ventana('der', 8.0, 12.4, f + 0.6, f + 2.3, TR, {vidrio: GLASS, marco: FRAME, nx: 4, ny: 2});
      ventana('der', 13.8, 14.7, f + 0.6, f + 2.3, TR, {vidrio: GLASS, marco: FRAME, ny: 2});
      ventana('der', 16.2, 19.8, f + 0.6, f + 2.3, TR, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 2});
      // BACK
      ventana('fondo', 15.4, 18, f + 0.6, f + 2.3, 21, {vidrio: GLASS, marco: FRAME, nx: 2});
      ventana('fondo', 19, 21.2, f + 0.6, f + 2.3, 21, {vidrio: GLASS, marco: FRAME, nx: 2});
      if (k < 11) {
        ventana('izq', 17.04, 17.58, f + 0.45, f + 2.3, B + 0.1, {vidrio: 0xb9cbd6, marco: FRAME, grosor: 0.05});
        ventana('fondo', 2.5, 5.6, f + 0.45, f + 2.3, 17.6, {vidrio: GLASS, marco: FRAME, nx: 3});
        ventana('fondo', 7.5, 10.8, f + 0.45, f + 2.3, 17.6, {vidrio: GLASS, marco: FRAME, nx: 3});
      }
    }
  }

  // brown low block: big front window, two groups of narrow + wide leaves
  for (const a of [19.9, 22.95]) {
    ventana('frente', a, a + 3.05, 4.3, 5.95, BF, {vidrio: 0xa9b6bb, marco: FRAME, grosor: 0.1});
    caja(a + 0.5, a + 0.59, 4.3, 5.95, BF - 0.06, BF + 0.02, 'metal', FRAME);
    caja(a, a + 3.05, 4.88, 4.97, BF - 0.06, BF + 0.02, 'metal', FRAME);
  }
  // left low wing windows
  ventana('izq', 14.68, 15.45, 4.1, 5.9, B, {vidrio: 0xb3c1c7, marco: FRAME});
  ventana('izq', 16.75, 17.35, 4.1, 5.9, B, {vidrio: GLASS, marco: FRAME, ny: 3});
  ventana('izq', 18.3, 21.0, 4.1, 5.9, B, {vidrio: 0xb3c1c7, marco: FRAME, nx: 3});
  caja(B - 0.06, B + 0.02, 4.6, 4.67, 18.3, 21.0, 'metal', FRAME);
  ventana('izq', 22.2, 23.8, 4.1, 5.9, B, {vidrio: GLASS, marco: FRAME, nx: 2});
  // back windows of the low wings
  for (let i = 0; i < 4; i++)
    ventana('fondo', 3.4 + i * 3.9, 6.0 + i * 3.9, 4.1, 5.9, 24.7, {vidrio: GLASS, marco: FRAME, nx: 2});
  ventana('fondo', 20.3, 24.5, 4.1, 5.9, 23.8, {vidrio: GLASS, marco: FRAME, nx: 3});

  // ---------- GROUND FLOOR DETAILS ----------
  // frosted lobby glass on the front
  rejilla(2.8, 12.3, 0.2, 2.86, 5, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 0.9, {vidrio: FROST, marco: FRAME, grosor: 0.06}));
  for (const y of [0.62, 1.55, 2.45]) caja(2.8, 12.3, y, y + 0.08, 0.83, 0.92, 'metal', FRAME);
  // lobby glass on the entrance side
  rejilla(1.0, 8.8, 0.15, 2.86, 5, 1, (a0, a1, y0, y1) =>
    ventana('izq', a0, a1, y0, y1, 2.6, {vidrio: 0x7f949c, marco: FRAME, grosor: 0.07}));
  caja(2.53, 2.62, 2.2, 2.28, 1.0, 8.8, 'metal', FRAME);
  // entrance door
  caja(2.52, 2.62, 0.1, 2.2, 3.35, 3.43, 'metal', FRAME);
  // slatted gate and cladding
  for (let i = 0; i < 18; i++) {
    const y = 0.12 + i * 0.155;
    pano('izq', 11.4, 15.5, y, y + 0.05, 2.56, 'metal', 0x3b3d42);
    pano('izq', 8.95, 11.25, y, y + 0.05, 2.58, 'metal', 0x33353a);
    pano('izq', 15.7, 24.3, y, y + 0.05, 2.58, 'metal', 0x33353a);
    pano('frente', 14.4, 25.5, y, y + 0.05, 6.98, 'metal', 0x33353a);
  }
  for (const z of [11.28, 13.4, 15.5]) caja(2.5, 2.62, 0, 2.88, z, z + 0.1, 'metal', 0x17181b);
  aviso('izq', 12.5, 12.95, 1.4, 1.58, 2.53, 'NO PITE', {fondo: 0xe8e8e8, tinta: 0x333333});
  aviso('izq', 13.1, 13.5, 2.66, 2.86, 2.48, '48-35', {fondo: 0xd8cfae, tinta: 0x222222});

  // ACENTO sign and bird logo
  aviso('izq', 9.05, 10.95, 1.62, 2.02, 2.54, 'ACENTO', {fondo: DARK, tinta: 0xf0f0ee});
  const line = (z0, y0, z1, y1) => {
    const dz = z1 - z0, dy = y1 - y0, n = Math.sqrt(dz * dz + dy * dy);
    const oz = -dy / n * 0.014, oy = dz / n * 0.014, x = 2.54;
    cuad([x, y0 + oy, z0 + oz], [x, y1 + oy, z1 + oz], [x, y1 - oy, z1 - oz], [x, y0 - oy, z0 - oz], 'liso', 0xf0f0ee);
  };
  const bird = [[9.95, 2.5], [9.82, 2.6], [9.68, 2.54], [9.62, 2.4], [9.28, 2.55], [9.4, 2.27], [9.58, 2.14], [9.76, 2.2], [9.86, 2.38], [9.95, 2.5]];
  for (let i = 0; i < bird.length - 1; i++) line(bird[i][0], bird[i][1], bird[i + 1][0], bird[i + 1][1]);
  line(9.86, 2.38, 9.52, 2.32);
  line(9.52, 2.32, 9.28, 2.55);
  line(9.6, 2.14, 9.6, 2.05);
  // street number on the brick band
  aviso('izq', 2.3, 3.1, 3.3, 3.5, L - 0.02, '48-35', {fondo: BEIGE, tinta: 0x2a211c});

  // brick planter beside the driveway, attached to the left wing
  caja(0.1, 2.62, 0, 0.75, 16.1, 24.6, 'ladrillo', BEIGE);
  techo(0.3, 2.55, 16.3, 24.4, 0.78, 'liso', 0x47612f);
}
