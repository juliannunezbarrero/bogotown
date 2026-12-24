export const medidas = { ancho: 8.0, fondo: 18.7, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e8, LATERAL = 0xc9c7c2, NEGRO = 0x1f1e22, PUERTA = 0x33251f;
  const MADERA = 0x6e3a26, VIDRIO = 0x59595a, TEJA = 0x8b857d, LADR = 0x9a6a50;
  const H = 6.4, HC = 7.0, HB = 5.6, Y1 = 2.8;
  const xi = z => 0.1092 * z;
  const xd = z => 8 - 0.1359 * z;

  // wall between two plan points, with independent top heights
  const muro = (a, b, y0, ha, hb, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], hb, b[1]], [a[0], ha, a[1]], mat, col);

  // ---------- main body: party walls following the oblique lot ----------
  muro([0, 0], [xi(6), 6], 0, H, HC, 'liso', LATERAL);
  muro([xi(6), 6], [xi(11.4), 11.4], 0, HC, H, 'ladrillo', LADR);
  muro([xi(11.4), 11.4], [1.3, 11.9], 0, H, H, 'ladrillo', LADR);
  muro([8, 0], [xd(6), 6], 0, H, HC, 'liso', LATERAL);
  muro([xd(6), 6], [xd(11.4), 11.4], 0, HC, H, 'ladrillo', LADR);
  muro([1.3, 11.9], [3.9, 11.4], 0, H, H, 'liso', LATERAL);
  muro([3.9, 11.4], [xd(11.4), 11.4], 0, H, H, 'liso', LATERAL);

  // ---------- main roof: weathered corrugated sheets, two slopes ----------
  const n = 8;
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n;
    const px = (z, t) => xi(z) + (xd(z) - xi(z)) * t;
    const c = [TEJA, 0x99938a, 0x7b746d, 0x918377][i % 4];
    cuad([px(0, t0), H, 0], [px(0, t1), H, 0], [px(6, t1), HC, 6], [px(6, t0), HC, 6], 'metal', c);
    cuad([px(6, t0), HC, 6], [px(6, t1), HC, 6], [px(11.4, t1), H, 11.4], [px(11.4, t0), H, 11.4], 'metal', c);
  }
  cuad([xi(11.4), H, 11.4], [3.9, H, 11.4], [2.6, H, 11.65], [1.3, H, 11.9], 'metal', TEJA);
  caja(0.72, 7.12, 6.92, 7.08, 5.9, 6.1, 'metal', 0x3b3a3b);

  // ---------- rear wing ----------
  const x145 = xd(14.5);
  muro([3.9, 11.4], [4.1, 14.5], 0, HB, HB, 'liso', LATERAL);
  muro([4.1, 14.5], [1.7, 14.7], 0, HB, HB, 'liso', LATERAL);
  muro([1.7, 14.7], [2.1, 18.7], 0, HB, HB, 'ladrillo', LADR);
  muro([2.1, 18.7], [5.5, 18.4], 0, HB, HB, 'ladrillo', LADR);
  muro([5.5, 18.4], [xd(11.4), 11.4], 0, HB, HB, 'ladrillo', LADR);
  cuad([3.9, HB, 11.4], [xd(11.4), HB, 11.4], [x145, HB, 14.5], [4.1, HB, 14.5], 'metal', TEJA);
  cuad([1.7, HB, 14.7], [4.1, HB, 14.5], [5.5, HB, 18.4], [2.1, HB, 18.7], 'metal', TEJA);
  cuad([4.1, HB, 14.5], [x145, HB, 14.5], [(x145 + 5.5) / 2, HB, 16.45], [5.5, HB, 18.4], 'metal', TEJA);
  // patio windows
  ventana('fondo', 4.4, 5.9, 0.9, 2.2, 11.4, {vidrio: VIDRIO, marco: 0x8a8a88, nx: 2, ny: 1});
  ventana('fondo', 4.5, 5.9, 5.75, 6.2, 11.4, {vidrio: VIDRIO, marco: 0x8a8a88, nx: 3, ny: 1});

  // ---------- upper floor: two white planes, the right one further out ----------
  const zi = -0.12, zr = -0.38;
  caja(0, 3.4, Y1, 6.5, zi, 0.02, 'liso', BLANCO);
  caja(3.4, 8, Y1, 6.5, zr, 0.02, 'liso', BLANCO);
  cuad([0, Y1, zi], [3.4, Y1, zi], [3.4, Y1, 0.02], [0, Y1, 0.02], 'liso', 0xb9b9ba);
  cuad([3.4, Y1, zr], [8, Y1, zr], [8, Y1, 0.25], [3.4, Y1, 0.25], 'liso', 0xb9b9ba);
  // thin roof edge
  caja(0, 3.4, 6.5, 6.55, zi - 0.03, 0.05, 'metal', 0x77736e);
  caja(3.4, 8, 6.5, 6.55, zr - 0.03, 0.05, 'metal', 0x77736e);

  // left window with pale security grille
  ventana('frente', 0.4, 3.15, 4.0, 5.95, zi, {vidrio: VIDRIO, marco: MADERA, grosor: 0.15, saliente: 0.1, nx: 2, ny: 1});
  for (let i = 1; i < 14; i++) {
    const x = 0.55 + i * 2.45 / 14;
    pano('frente', x - 0.013, x + 0.013, 4.15, 5.8, zi - 0.08, 'metal', 0xb5b0aa);
  }
  for (let j = 1; j < 5; j++) {
    const y = 4.15 + j * 0.33;
    pano('frente', 0.55, 3.0, y - 0.013, y + 0.013, zi - 0.085, 'metal', 0xb5b0aa);
  }
  caja(0.35, 3.2, 3.94, 4.02, zi - 0.16, zi, 'liso', MADERA);

  // right window with curtains
  ventana('frente', 3.65, 6.0, 3.95, 5.85, zr, {vidrio: 0x5d5655, marco: MADERA, grosor: 0.13, saliente: 0.1});
  for (let i = 1; i < 12; i++) {
    const x = 3.78 + i * 2.09 / 12;
    pano('frente', x - 0.018, x + 0.018, 4.08, 5.72, zr - 0.03, 'liso', 0x77706e);
  }
  caja(3.6, 6.05, 3.89, 3.97, zr - 0.16, zr, 'liso', MADERA);

  // ---------- ground floor: black tile, grilled window, garage ----------
  caja(0.03, 3.95, 0, Y1, 0, 0.25, 'liso', NEGRO);
  caja(7.6, 7.96, 0, Y1, 0, 0.25, 'liso', NEGRO);
  caja(3.95, 7.6, 2.6, Y1, 0, 0.25, 'liso', PUERTA);
  // tile joints
  for (let j = 1; j < 7; j++) {
    pano('frente', 0.03, 3.95, j * 0.4 - 0.006, j * 0.4 + 0.006, -0.006, 'liso', 0x39373c);
  }
  for (let i = 1; i < 10; i++) {
    pano('frente', i * 0.4 - 0.006, i * 0.4 + 0.006, 0, Y1, -0.006, 'liso', 0x39373c);
  }

  // ground-floor window with timber-coloured bars
  ventana('frente', 0.65, 3.4, 1.1, 2.75, 0, {vidrio: 0x4b403a, marco: MADERA, grosor: 0.1, saliente: 0.1});
  for (let i = 1; i < 17; i++) {
    const x = 0.75 + i * 2.55 / 17;
    pano('frente', x - 0.025, x + 0.025, 1.2, 2.65, -0.07, 'liso', 0x875039);
  }
  pano('frente', 0.75, 3.3, 2.2, 2.26, -0.075, 'liso', MADERA);
  caja(0.6, 3.45, 1.02, 1.12, -0.16, 0, 'liso', 0x7d422b);

  // garage door, recessed
  const zg = 0.22;
  pano('frente', 3.95, 7.6, 0, 2.6, zg, 'metal', PUERTA);
  for (let j = 1; j < 17; j++) {
    const y = j * 2.6 / 17;
    pano('frente', 3.95, 7.05, y - 0.012, y + 0.012, zg - 0.01, 'metal', 0x4c3930);
  }
  for (const x of [3.98, 4.75, 5.55, 6.2, 7.05]) {
    caja(x - 0.03, x + 0.03, 0, 2.6, zg - 0.04, zg, 'metal', 0x241a17);
  }
  // side panel and meter box
  pano('frente', 7.08, 7.6, 0, 2.6, zg - 0.015, 'liso', NEGRO);
  caja(7.18, 7.5, 1.15, 1.8, zg - 0.12, zg, 'metal', 0x9c9c98);
  pano('frente', 7.26, 7.42, 1.45, 1.68, zg - 0.125, 'liso', 0x3a3d40);
  // small plates over the garage
  pano('frente', 5.45, 5.65, 2.3, 2.42, zg - 0.05, 'liso', 0x8b8580);

  // graffiti
  aviso('frente', 4.3, 6.15, 0.75, 1.9, zg - 0.05, 'SKT', {fondo: 0x3b302d, tinta: 0xd5d5d8});
  aviso('frente', 6.27, 6.98, 0.6, 0.98, zg - 0.05, 'Cruel', {fondo: PUERTA, tinta: 0xbdb9b8});
  aviso('frente', 2.05, 3.5, 0.45, 0.92, -0.015, 'YANGS', {fondo: NEGRO, tinta: 0xd0d0d2});
  aviso('frente', 0.65, 1.85, 0.55, 0.9, -0.015, 'MOPED', {fondo: NEGRO, tinta: 0x80685a});
}
