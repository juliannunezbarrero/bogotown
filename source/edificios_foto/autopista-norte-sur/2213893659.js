export const medidas = { ancho: 7.4, fondo: 16.8, alto: 11.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.4, B = 16.7;
  const BLANCO = 0xd3d3ce, MURO = 0xc2c1ba, GRIS = 0x9a9b98, ACERO = 0x4b5054;
  const VIDRIO = 0x5d6b73, MARCO = 0xdadcd9, ROJO = 0xb3262b, NEGRO = 0x15181a;

  // flat disc facing the street
  const disco = (cx, cy, r, z, color) => {
    const n = 16, p = [];
    for (let i = 0; i <= n; i++) {
      const a = i / n * Math.PI * 2;
      p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, z]);
    }
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p[i], p[i + 1], p[i + 2], 'liso', color);
  };

  // ---------- MASSING ----------
  const R = 4; // depth of the open workshop bay
  caja(0, W, 0, 3.3, R, B, 'concreto', MURO);
  caja(0, 1.15, 0, 3.3, 0, R, 'liso', BLANCO);
  caja(7.15, W, 0, 3.3, 0, R, 'liso', BLANCO);
  caja(0, W, 3.3, 8.3, 0, B, 'concreto', MURO);
  caja(0, W, 0, 0.04, 0, R, 'concreto', 0x85837d);

  // ---------- GROUND FLOOR ----------
  pano('frente', 1.15, 7.15, 0.04, 3.3, R - 0.02, 'liso', 0x44474a);
  // red panel and brand sign inside the bay
  caja(1.3, 2.25, 0.04, 2.35, R - 0.12, R, 'liso', 0x8e2a2c);
  pano('frente', 1.3, 2.25, 2.4, 3.1, R - 0.04, 'liso', 0xc9c8c1);
  aviso('frente', 2.6, 3.6, 1.75, 2.65, R - 0.06, 'LIQUI MOLY', {fondo: 0x1d2c52, tinta: 0xe8e8ec});
  // inner doorway and rolled shutter
  caja(4.2, 6.8, 0.04, 2.7, R - 0.08, R, 'metal', 0x25282b);
  for (let i = 0; i < 9; i++) caja(4.2, 6.8, 0.25 + i * 0.27, 0.28 + i * 0.27, R - 0.11, R - 0.08, 'metal', 0x43484c);
  // central inner column and ceiling beams
  for (let i = 1; i < 4; i++) caja(1.15, 7.15, 3.08, 3.3, i - 0.08, i + 0.08, 'metal', 0x6d7072);
  // posters on the white pier
  pano('frente', 0.2, 0.55, 1.95, 2.4, -0.015, 'liso', 0x6e6c67);
  pano('frente', 0.62, 0.97, 1.95, 2.4, -0.015, 'liso', 0x8d8a83);
  pano('frente', 0.2, 0.97, 1.3, 1.85, -0.015, 'liso', 0xf0efeb);
  for (let i = 0; i < 4; i++) pano('frente', 0.28, 0.89, 1.4 + i * 0.11, 1.44 + i * 0.11, -0.022, 'liso', 0x777777);
  pano('frente', 0, 1.15, 0, 0.35, -0.012, 'liso', 0x85857f);

  // ---------- WORKSHOP SIGN ----------
  const sx0 = 0.75, sx1 = 7.32, sz = -0.2;
  caja(sx0, sx1, 3.1, 4.32, sz, 0, 'liso', NEGRO);
  aviso('frente', 2.0, 7.25, 3.88, 4.27, sz - 0.015, 'SINCRONIZACIÓN - SCANNER', {fondo: NEGRO, tinta: 0xe9df4a});
  aviso('frente', 2.0, 7.25, 3.52, 3.87, sz - 0.015, 'FRENOS - MECÁNICA - ELECTRÓNICA', {fondo: NEGRO, tinta: 0xf0f0ee});
  aviso('frente', 5.3, 7.25, 3.14, 3.5, sz - 0.015, 'HIBRIDOS', {fondo: NEGRO, tinta: 0x86c93e});
  // round workshop logo
  disco(1.36, 3.74, 0.46, sz - 0.015, 0xd8c63c);
  disco(1.36, 3.74, 0.37, sz - 0.025, NEGRO);
  caja(1.08, 1.64, 3.78, 3.94, sz - 0.04, sz, 'liso', 0xd8c63c);
  caja(0.95, 1.77, 3.52, 3.68, sz - 0.04, sz, 'liso', 0xe5dc79);
  // car-brand badges
  const marcas = [0xd9dadb, 0xc9ccd0, 0xb9342f, 0xd9dadb, 0xc9ccd0, 0x2f61a8];
  for (let i = 0; i < 6; i++) {
    disco(2.3 + i * 0.5, 3.32, 0.14, sz - 0.015, marcas[i]);
    disco(2.3 + i * 0.5, 3.32, 0.09, sz - 0.024, i === 5 ? 0x4a80c4 : 0x2a2d30);
  }

  // ---------- GLAZED FACADE ----------
  caja(0, W, 4.32, 4.6, -0.1, 0, 'liso', BLANCO);
  const gx0 = 0.12, gx1 = 7.28, nb = 4, bw = (gx1 - gx0) / nb;
  const filas = [[4.6, 5.5], [6.2, 7.55], [7.55, 8.25]];
  for (let j = 0; j < filas.length; j++) {
    for (let i = 0; i < nb; i++) {
      ventana('frente', gx0 + i * bw, gx0 + (i + 1) * bw, filas[j][0], filas[j][1], 0,
        {vidrio: (i + j) % 3 === 1 ? 0x6b7980 : VIDRIO, marco: MARCO, grosor: 0.055, saliente: 0.06, nx: j === 0 ? 2 : 1, ny: 1});
    }
  }
  // printed banner running across the glazing
  caja(gx0, gx1, 5.5, 6.2, -0.05, 0, 'liso', 0xdfe3e2);
  pano('frente', gx0, gx1, 5.5, 5.59, -0.06, 'liso', 0xc9643f);
  pano('frente', gx0, gx1, 6.14, 6.2, -0.06, 'liso', 0x79a9ae);
  for (let i = 0; i < nb; i++) {
    const x = gx0 + i * bw;
    disco(x + 0.3, 5.87, 0.16, -0.065, i % 2 ? 0x4f8c62 : 0xcc6a3c);
    pano('frente', x + 0.55, x + 1.6, 5.92, 6.02, -0.065, 'liso', 0x5b7d99);
    pano('frente', x + 0.55, x + 1.4, 5.73, 5.8, -0.065, 'liso', 0x929a9d);
  }
  // main white uprights
  for (let i = 0; i <= nb; i++) {
    const x = gx0 + i * bw;
    caja(Math.max(0, x - 0.05), Math.min(W, x + 0.05), 4.6, 8.3, -0.12, 0, 'metal', MARCO);
  }

  // ---------- TERRACE ----------
  const T = 5.5;
  const yr = z => 11.65 - (z + 1.2) * 0.075; // top of the shed roof
  techo(0, W, 0, T, 8.31, 'concreto', 0x8d8b85);
  caja(0, W, 8.3, 9.35, 0, 0.12, 'liso', BLANCO);
  caja(0, 0.15, 8.3, 9.35, 0.12, T, 'liso', BLANCO);
  caja(W - 0.15, W, 8.3, 9.35, 0.12, T, 'liso', BLANCO);
  // light party wall on the left, up to the roof
  caja(0, 0.15, 9.35, 11.0, 1.2, T, 'liso', 0xb9bcbb);
  cuad([0.07, 11.0, 1.2], [0.07, 11.0, T], [0.07, yr(T) - 0.08, T], [0.07, yr(1.2) - 0.08, 1.2], 'liso', 0xb9bcbb);

  // terrace banner with red martial-arts logo
  caja(0.05, W - 0.05, 8.32, 9.42, -0.14, 0, 'liso', 0xd2d0cd);
  pano('frente', 0.05, W - 0.05, 8.32, 8.4, -0.15, 'liso', 0xa9484a);
  disco(0.68, 8.88, 0.47, -0.155, ROJO);
  disco(0.68, 8.88, 0.4, -0.165, 0xe6e4e0);
  // kicking figure
  const fig = (a, b, c, d) => cuad([a[0], a[1], -0.175], [b[0], b[1], -0.175], [c[0], c[1], -0.175], [d[0], d[1], -0.175], 'liso', 0x2b2325);
  disco(0.57, 9.11, 0.06, -0.175, 0x2b2325);
  fig([0.53, 9.05], [0.63, 9.05], [0.74, 8.82], [0.62, 8.8]);
  fig([0.64, 8.88], [0.72, 8.8], [1.0, 9.0], [0.96, 9.06]);
  fig([0.62, 8.84], [0.72, 8.82], [0.62, 8.55], [0.55, 8.55]);
  fig([0.58, 9.02], [0.6, 8.95], [0.4, 8.84], [0.37, 8.9]);
  // faded red lettering, illegible in the photos
  for (let i = 0; i < 10; i++) {
    const x = 1.45 + i * 0.36;
    pano('frente', x, x + 0.08, 8.68, 9.12, -0.155, 'liso', 0xb65356);
    pano('frente', x + 0.08, x + 0.25, i % 2 ? 9.03 : 8.68, i % 2 ? 9.12 : 8.77, -0.155, 'liso', 0xb65356);
    pano('frente', x + 0.08, x + 0.22, 8.86, 8.94, -0.155, 'liso', 0xb65356);
  }
  disco(5.65, 8.88, 0.4, -0.155, 0x9b9c9d);
  disco(5.65, 8.88, 0.34, -0.165, 0xe0dfdc);
  pano('frente', 5.43, 5.87, 8.83, 8.93, -0.175, 'liso', 0x8d8e90);
  aviso('frente', 6.2, 7.25, 8.55, 9.25, -0.155, '300', {fondo: 0xd2d0cd, tinta: 0x35383b});

  // enclosed rear part of the top floor
  caja(0, W, 8.3, 10.2, T, B, 'concreto', MURO);
  cuad([0, 10.2, T], [W, 10.2, T], [W, yr(T) - 0.06, T], [0, yr(T) - 0.06, T], 'liso', 0xa9aba9);
  for (const x of [0.01, W - 0.01])
    cuad([x, 10.2, T], [x, 10.2, B], [x, yr(B) - 0.05, B], [x, yr(T) - 0.05, T], 'liso', 0xa9aba9);
  cuad([0, 10.2, B], [W, 10.2, B], [W, yr(B) - 0.05, B], [0, yr(B) - 0.05, B], 'liso', 0xa9aba9);
  ventana('frente', 0.7, 3.2, 8.9, 10.1, T, {vidrio: 0x48545b, marco: GRIS, nx: 3});
  ventana('frente', 5.0, 6.8, 8.9, 10.1, T, {vidrio: 0x48545b, marco: GRIS, nx: 2});
  caja(3.7, 4.6, 8.31, 10.1, T - 0.06, T, 'metal', 0x5c6265);

  // ---------- STEEL SHED ROOF ----------
  const z0 = -1.2, z1 = 16.8;
  inclinado(0, W, yr(z0), z0, yr(z1), z1, 'metal', 0x858b8e);
  inclinado(0, W, yr(z0) - 0.07, z0, yr(z1) - 0.07, z1, 'metal', 0x596166);
  caja(0, W, yr(z0) - 0.16, yr(z0), z0, z0 + 0.06, 'metal', ACERO);
  caja(0, W, yr(z1) - 0.12, yr(z1), z1 - 0.05, z1, 'metal', ACERO);
  for (const x of [0.005, W - 0.005])
    cuad([x, yr(z0), z0], [x, yr(z1), z1], [x, yr(z1) - 0.14, z1], [x, yr(z0) - 0.14, z0], 'metal', ACERO);
  // corrugation ribs
  for (let i = 1; i < 25; i++) {
    const x = i * W / 25;
    cuad([x - 0.04, yr(z0) + 0.005, z0], [x + 0.04, yr(z0) + 0.005, z0],
         [x + 0.04, yr(z1) + 0.005, z1], [x - 0.04, yr(z1) + 0.005, z1], 'metal', 0x6d7478);
  }
  // rafters and purlins seen from the street
  const ejes = [0.1, 2.45, 4.9, 7.3];
  for (const x of ejes) {
    for (const d of [-0.05, 0.05])
      cuad([x + d, yr(z0) - 0.06, z0], [x + d, yr(T) - 0.06, T],
           [x + d, yr(T) - 0.27, T], [x + d, yr(z0) - 0.22, z0], 'metal', ACERO);
    cuad([x - 0.05, yr(z0) - 0.22, z0], [x + 0.05, yr(z0) - 0.22, z0],
         [x + 0.05, yr(T) - 0.27, T], [x - 0.05, yr(T) - 0.27, T], 'metal', ACERO);
  }
  for (let i = 0; i < 6; i++) {
    const z = -0.4 + i * 1.1;
    caja(0, W, yr(z) - 0.17, yr(z) - 0.065, z - 0.03, z + 0.03, 'metal', 0x3f464a);
  }
  // slender posts on the parapet
  for (const x of ejes) caja(x - 0.045, x + 0.045, 9.3, yr(0.06) - 0.15, 0.015, 0.105, 'metal', ACERO);
  for (const z of [1.9, 3.7]) caja(W - 0.12, W - 0.03, 9.3, yr(z) - 0.1, z - 0.045, z + 0.045, 'metal', ACERO);
  baranda('frente', 0.1, W - 0.1, 9.35, 0.06, {alto: 0.5, color: 0x6c7275, cada: 0.6});

  // ---------- SIDES AND BACK ----------
  // floor-slab lines painted flush on the blank party walls
  for (const y of [3.3, 8.2]) {
    pano('izq', 0, B, y, y + 0.22, 0.001, 'concreto', GRIS);
    pano('der', 0, B, y, y + 0.22, W - 0.001, 'concreto', GRIS);
  }
  rejilla(0.7, 6.7, 4.7, 6.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 2});
  }, {margenX: 0.25, margenY: 0.2});
  ventana('fondo', 1.0, 2.8, 8.9, 9.9, B, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  ventana('fondo', 4.6, 6.4, 8.9, 9.9, B, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  caja(3.1, 4.1, 0, 2.2, B, B + 0.05, 'metal', 0x565c60);
  ventana('fondo', 4.9, 6.4, 1.3, 2.4, B, {vidrio: VIDRIO, marco: MARCO, nx: 2});
}
