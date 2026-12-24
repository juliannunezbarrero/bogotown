export const medidas = { ancho: 14.0, fondo: 29.7, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb9ae9b, BEIGE2 = 0xa59a88, TEJA = 0x6e5a50, TEJA2 = 0x5f4d45;
  const ROJO = 0xc4282b, ROJO2 = 0x8f1c20, ORO = 0xf2b01e, NEGRO = 0x2e2a29;
  const GRIS = 0x8b8a87, BLANCO = 0xe4e4e0, VID = 0x35434a, MARCO = 0x2b2b2d;
  const R = 9.06;

  // Golden arches on a side plane x = p, centred at depth zc
  function arcos(p, zc, y0, alto){
    const s = alto / 1.5, n = 8;
    for (let k = -1; k <= 1; k += 2) {
      const c = zc + k * 0.29 * s;
      for (let i = 0; i < n; i++) {
        const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
        cuad(
          [p, y0 + 1.5 * s * Math.sin(a), c + 0.38 * s * Math.cos(a)],
          [p, y0 + 1.5 * s * Math.sin(b), c + 0.38 * s * Math.cos(b)],
          [p, y0 + 1.33 * s * Math.sin(b), c + 0.21 * s * Math.cos(b)],
          [p, y0 + 1.33 * s * Math.sin(a), c + 0.21 * s * Math.cos(a)],
          'liso', ORO);
      }
    }
  }

  // ---------- Left wing with tiled roof ----------
  caja(0.6, R, 0, 3.7, 3.3, 16.0, 'liso', BEIGE);
  caja(0.55, R, 0, 0.25, 3.25, 16.0, 'concreto', 0x77716a);
  caja(0.0, R, 3.55, 3.75, 2.6, 16.0, 'liso', 0x51433d);

  // Truncated hip roof, laid in tile courses
  const N = 11, y0 = 3.75, y1 = 5.9, run = 2.6;
  for (let i = 0; i < N; i++) {
    const t = i / N, u = (i + 1) / N;
    const ya = y0 + (y1 - y0) * t, yb = y0 + (y1 - y0) * u;
    const da = run * t, db = run * u;
    const col = i % 2 ? TEJA : TEJA2;
    cuad([da, ya, 2.6 + da], [R, ya, 2.6 + da], [R, yb, 2.6 + db], [db, yb, 2.6 + db], 'liso', col);
    cuad([da, ya, 2.6 + da], [da, ya, 16 - da], [db, yb, 16 - db], [db, yb, 2.6 + db], 'liso', col);
    cuad([da, ya, 16 - da], [R, ya, 16 - da], [R, yb, 16 - db], [db, yb, 16 - db], 'liso', col);
  }
  cuad([R, 3.75, 12.9], [R, 3.75, 16], [R, 5.9, 13.4], [R, 5.9, 12.9], 'liso', BEIGE2);
  caja(2.55, R, 5.82, 5.96, 5.15, 13.45, 'liso', 0x54443d);

  // Street front of the left wing
  ventana('frente', 0.95, 5.3, 0.3, 2.5, 3.3, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  aviso('frente', 2.75, 3.5, 1.25, 2.4, 3.21, 'McCombo', {fondo: 0xe9e2dc, tinta: 0xc4282b});
  caja(5.75, 6.15, 0, 3.55, 3.1, 3.3, 'liso', BEIGE2);
  ventana('frente', 7.1, 8.8, 0.08, 2.6, 3.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // Left side (drive-through)
  ventana('izq', 3.8, 7.0, 0.5, 2.5, 0.6, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  for (let i = 0; i < 3; i++) {
    const z = 8.0 + i * 1.3;
    ventana('izq', z, z + 0.55, 1.6, 2.2, 0.6, {vidrio: VID, marco: 0x5b4a40});
  }
  caja(0.35, 0.6, 0, 3.55, 11.9, 12.1, 'liso', BEIGE2);
  caja(0.35, 0.6, 0, 3.55, 13.8, 14.0, 'liso', BEIGE2);
  ventana('izq', 12.2, 13.7, 1.0, 2.5, 0.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(0.5, 0.6, 0.25, 3.5, 14.3, 15.2, 'liso', ROJO);
  // Service door on the rear right side
  pano('der', 14.0, 15.0, 0, 2.2, R + 0.02, 'metal', 0x6a6a6a);

  // ---------- Rear grey volume ----------
  caja(0.3, 9.4, 0, 4.9, 16.0, 29.5, 'concreto', GRIS);
  techo(0.4, 9.3, 16.1, 29.4, 4.92, 'concreto', 0x77777a);
  caja(0.2, 0.45, 4.7, 5.3, 16.0, 29.55, 'liso', 0x5d5b59);
  caja(9.2, 9.45, 4.7, 5.3, 16.0, 29.55, 'liso', 0x5d5b59);
  caja(0.45, 9.2, 4.7, 5.3, 29.3, 29.55, 'liso', 0x5d5b59);
  caja(0.45, 9.2, 4.7, 5.3, 16.0, 16.2, 'liso', 0x5d5b59);
  pano('izq', 16.0, 29.5, 0, 0.4, 0.28, 'concreto', 0x605e5b);
  caja(0.2, 0.3, 1.7, 3.3, 17.2, 18.9, 'liso', 0x1c1b1b);
  arcos(0.17, 18.05, 2.0, 0.95);
  ventana('izq', 20.5, 22.0, 1.0, 2.4, 0.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(0.02, 0.3, 2.7, 2.9, 20.1, 22.4, 'metal', NEGRO);
  caja(0.2, 0.3, 0.5, 3.6, 24.0, 27.5, 'ladrillo', 0x9b8a78);
  for (let i = 0; i < 4; i++) {
    const z = 17.5 + i * 3;
    ventana('der', z, z + 1.2, 2.7, 3.4, 9.4, {vidrio: VID, marco: MARCO});
  }
  pano('fondo', 1.5, 3.7, 0, 2.6, 29.53, 'metal', 0x6d6f71);
  pano('fondo', 5.0, 6.0, 0, 2.2, 29.53, 'metal', 0x575859);
  ventana('fondo', 6.9, 8.4, 2.4, 3.2, 29.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  // Rooftop equipment
  caja(3.0, 5.0, 4.9, 6.0, 19.5, 21.2, 'metal', 0xa7a9aa);
  caja(6.0, 7.4, 4.9, 5.8, 23.0, 24.4, 'metal', 0x9a9c9d);
  caja(3.6, 4.1, 4.9, 6.2, 25.5, 26.0, 'metal', 0xb0b2b3);

  // ---------- Glazed play-area box ----------
  caja(9.3, 13.8, 0, 4.7, 0.95, 12.95, 'liso', 0x343231);
  caja(R, 9.3, 0, 6.0, 4.2, 12.95, 'liso', NEGRO);
  caja(9.3, 13.95, 4.7, 6.0, 0.8, 13.0, 'liso', NEGRO);
  techo(9.4, 13.8, 4.3, 12.85, 6.02, 'concreto', 0x6d6c6b);
  caja(10.46, 13.95, 5.93, 6.06, 0.78, 0.95, 'metal', 0x4b4543);
  caja(13.8, 13.97, 5.93, 6.06, 0.78, 13.0, 'metal', 0x4b4543);
  caja(10.46, 13.9, 0, 0.3, 0.85, 0.95, 'concreto', 0x8e8b85);
  caja(13.8, 13.9, 0, 0.3, 0.85, 9.4, 'concreto', 0x8e8b85);
  ventana('frente', 10.5, 13.78, 0.3, 4.68, 0.95, {vidrio: 0x3b4a4c, marco: MARCO, nx: 3, ny: 1});
  ventana('der', 0.98, 9.4, 0.3, 4.68, 13.8, {vidrio: 0x3b4a4c, marco: MARCO, nx: 6, ny: 1});
  // White horizontal tubes wrapping the corner
  for (let i = 0; i < 4; i++) {
    const y = 0.95 + i * 1.05;
    caja(10.46, 13.97, y, y + 0.11, 0.76, 0.95, 'metal', BLANCO);
    caja(13.8, 13.97, y, y + 0.11, 0.95, 9.45, 'metal', BLANCO);
  }
  // Side entrance and blank rear stretch
  ventana('der', 9.8, 11.6, 0.05, 2.6, 13.8, {vidrio: VID, marco: 0x9a9c9d, nx: 2, ny: 1});
  caja(13.8, 13.97, 2.75, 2.95, 9.6, 11.8, 'metal', ROJO);
  ventana('fondo', 10.6, 12.8, 1.2, 2.8, 12.95, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(11.0, 12.6, 6.0, 6.7, 8.5, 10.0, 'metal', 0x9fa1a2);

  // Fascia signs
  pano('frente', 11.7, 13.95, 4.8, 5.9, 0.77, 'liso', 0x55565a);
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * i / 6, b = Math.PI * (i + 1) / 6, r = 0.23, cx = 12.05, cy = 5.35;
    cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), 0.75],
         [cx + r * Math.cos(b), cy + r * Math.sin(b), 0.75],
         [cx + r * Math.cos(b), cy - r * Math.sin(b), 0.75],
         [cx + r * Math.cos(a), cy - r * Math.sin(a), 0.75], 'liso', ORO);
  }
  aviso('frente', 12.35, 13.9, 5.0, 5.7, 0.75, '24 Horas', {fondo: 0x55565a, tinta: 0xf0f0ee});
  aviso('der', 1.1, 6.3, 4.8, 5.88, 13.98, "McDonald's", {fondo: 0x242221, tinta: 0xffffff});

  // ---------- Red tower: thin slab with a forward-leaning front edge ----------
  const tx0 = R, tx1 = 10.46, tz1 = 4.2, H = 9.0;
  const zf = y => -0.9 * y / H;
  cuad([tx0, 0, 0], [tx0, 0, tz1], [tx0, H, tz1], [tx0, H, zf(H)], 'liso', ROJO);
  cuad([tx1, 0, 0], [tx1, 0, tz1], [tx1, H, tz1], [tx1, H, zf(H)], 'liso', ROJO);
  cuad([tx0, 0, 0], [tx1, 0, 0], [tx1, H, zf(H)], [tx0, H, zf(H)], 'liso', 0xcf2d2f);
  pano('fondo', tx0, tx1, 0, H, tz1, 'liso', ROJO);
  caja(9.0, 10.53, H - 0.05, 9.2, -1.0, tz1 + 0.07, 'liso', 0xa82226);
  // Cladding joints
  for (let i = 1; i < 8; i++) {
    const y = i * 1.12, z = zf(y);
    pano('izq', z, tz1, y, y + 0.03, tx0 - 0.012, 'liso', ROJO2);
    pano('der', z, tz1, y, y + 0.03, tx1 + 0.012, 'liso', ROJO2);
    pano('frente', tx0, tx1, y, y + 0.03, z - 0.015, 'liso', ROJO2);
  }
  arcos(tx0 - 0.03, 0.45, 7.2, 1.5);
  arcos(tx1 + 0.03, 0.45, 7.2, 1.5);
  // Small directional signs on the exposed right flank
  aviso('der', -0.1, 0.72, 3.0, 3.4, tx1 + 0.025, 'AutoMac', {fondo: ROJO, tinta: 0xffffff});
  aviso('der', -0.1, 0.72, 2.45, 2.85, tx1 + 0.025, 'McCafé', {fondo: ROJO, tinta: 0xffffff});
}
