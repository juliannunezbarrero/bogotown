export const medidas = { ancho: 10, fondo: 22.8, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x17191d, NEGRO2 = 0x23262b, AZUL = 0x223f70, BLANCO = 0xe9eaea;
  const MURO = 0xb9b7b0, GRIS = 0x8d9092, VID = 0x35424b, MARCO = 0x2a2d32;
  const zs = 0.6, zb = 1.2, zf = 22.6;

  // ---------- massing ----------
  caja(0, 10, 0, 5.75, zb, zf, 'concreto', MURO);
  caja(0, 10, 2.75, 5.75, zs, zb, 'liso', NEGRO2);
  // side frames, black outside with blue front edge
  caja(0, 0.28, 0, 5.45, 0.05, zb, 'liso', NEGRO2);
  caja(9.72, 10, 0, 5.45, 0.05, zb, 'liso', NEGRO2);
  pano('frente', 0, 0.28, 0, 5.45, 0.03, 'liso', AZUL);
  pano('frente', 9.72, 10, 0, 5.45, 0.03, 'liso', AZUL);
  // fascia
  caja(0, 10, 5.45, 6.7, 0, 0.7, 'liso', NEGRO);
  caja(0, 10, 5.45, 5.52, -0.04, 0, 'metal', 0x3a4048);
  caja(0, 10, 6.63, 6.7, -0.04, 0, 'metal', 0x3a4048);
  // blue beam between storeys
  caja(0.28, 9.72, 2.75, 3.05, 0.15, zs, 'liso', AZUL);
  caja(0.28, 9.72, 2.7, 2.75, 0.15, zb, 'liso', 0xc9cbca);

  // ---------- roof ----------
  caja(0, 0.2, 5.75, 6.15, 0.7, zf, 'concreto', MURO);
  caja(9.8, 10, 5.75, 6.15, 0.7, zf, 'concreto', MURO);
  caja(0.2, 9.8, 5.75, 6.05, zf - 0.2, zf, 'concreto', MURO);
  techo(0.2, 9.8, 0.7, zf - 0.2, 5.77, 'metal', GRIS);
  for (let i = 1; i < 16; i++) {
    const x = 0.2 + i * 0.6;
    caja(x - 0.03, x + 0.03, 5.75, 5.83, 0.7, zf - 0.2, 'metal', 0x9da0a1);
  }
  for (let k = 0; k < 3; k++) {
    const z = 5 + k * 5.5;
    caja(2.0, 3.2, 5.75, 5.92, z, z + 2.2, 'vidrio', 0x9fb0b5);
    caja(6.8, 8.0, 5.75, 5.92, z, z + 2.2, 'vidrio', 0x9fb0b5);
  }

  // ---------- upper storey ----------
  rejilla(0.28, 6.0, 3.05, 5.45, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, zs, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});
  }, {margenX: 0, margenY: 0});
  // pale banner along the foot of the glazing
  caja(0.4, 4.3, 3.12, 3.85, 0.48, zs, 'liso', 0xa9b0b5);
  pano('frente', 0.4, 4.3, 3.75, 3.85, 0.47, 'liso', 0xd5d8da);
  baranda('frente', 4.3, 6.0, 3.05, 0.45, {alto: 0.85, color: 0x4a5058, vidrio: 0x6d7d86});

  // right bay with the diagonal of the stair
  ventana('frente', 7.7, 9.72, 3.05, 5.45, zs, {vidrio: 0x46545c, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});
  cuad([7.7, 3.05, 0.42], [8.05, 3.05, 0.42], [9.72, 4.85, 0.42], [9.72, 5.2, 0.42], 'liso', NEGRO);
  cuad([7.7, 3.05, 0.42], [9.72, 5.2, 0.42], [9.72, 5.2, 0.6], [7.7, 3.05, 0.6], 'liso', NEGRO2);
  cuad([8.05, 3.05, 0.42], [9.72, 4.85, 0.42], [9.72, 4.85, 0.6], [8.05, 3.05, 0.6], 'liso', NEGRO2);
  cuad([7.7, 3.05, 0.41], [7.78, 3.05, 0.41], [9.72, 5.12, 0.41], [9.72, 5.2, 0.41], 'metal', 0x7b858d);

  // black full-height pylon that carries the car
  caja(6.0, 7.7, 0, 5.45, 0.1, zb, 'liso', NEGRO2);

  // ---------- white SUV front bursting from the facade ----------
  const c0 = 6.12, c1 = 8.06, cm = (c0 + c1) / 2;
  caja(c0, c1, 3.5, 4.2, -0.72, 0.6, 'liso', BLANCO);
  caja(c0 + 0.1, c1 - 0.1, 3.36, 3.68, -0.9, -0.6, 'liso', 0xf3f3f2);
  caja(c0 + 0.18, c1 - 0.18, 3.68, 4.12, -0.84, -0.7, 'liso', BLANCO);
  // bonnet
  inclinado(c0 + 0.08, c1 - 0.08, 4.12, -0.84, 4.42, -0.05, 'liso', 0xf6f6f5);
  for (const x of [c0 + 0.08, c1 - 0.08]) {
    cuad([x, 4.12, -0.84], [x, 4.42, -0.05], [x, 4.1, -0.05], [x, 4.1, -0.84], 'liso', BLANCO);
  }
  // windscreen and roof
  caja(c0 + 0.2, c1 - 0.2, 4.2, 4.78, 0.3, 0.6, 'liso', BLANCO);
  inclinado(c0 + 0.22, c1 - 0.22, 4.42, -0.05, 4.78, 0.3, 'vidrio', 0x2c363d);
  for (const x of [c0 + 0.22, c1 - 0.22]) {
    cuad([x, 4.42, -0.05], [x, 4.78, 0.3], [x, 4.2, 0.3], [x, 4.2, -0.05], 'liso', BLANCO);
  }
  // grille with chrome bars
  caja(cm - 0.43, cm + 0.43, 3.72, 4.08, -0.88, -0.84, 'metal', 0xc4c8ca);
  pano('frente', cm - 0.38, cm + 0.38, 3.76, 4.04, -0.885, 'liso', 0x1c1e20);
  for (let i = 0; i < 6; i++) {
    const x = cm - 0.32 + i * 0.128;
    caja(x - 0.022, x + 0.022, 3.76, 4.04, -0.91, -0.88, 'metal', 0xd4d8da);
  }
  // headlights, lower intake, fog lights
  for (const s of [-1, 1]) {
    const x = cm + s * 0.62;
    caja(x - 0.16, x + 0.16, 3.8, 4.06, -0.88, -0.8, 'vidrio', 0xaab6bd);
    const f = cm + s * 0.68;
    pano('frente', f - 0.09, f + 0.09, 3.46, 3.58, -0.905, 'liso', 0x3b3f42);
  }
  pano('frente', cm - 0.42, cm + 0.42, 3.42, 3.56, -0.905, 'liso', 0x25282a);
  // wheel arches
  pano('izq', -0.5, 0.05, 3.5, 3.85, c0 - 0.01, 'liso', 0x1d1f21);
  pano('der', -0.5, 0.05, 3.5, 3.85, c1 + 0.01, 'liso', 0x1d1f21);

  // ---------- ground floor ----------
  rejilla(0.28, 6.0, 0.12, 2.7, 3, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, zb, {vidrio: i === 1 ? 0x2b353c : VID, marco: MARCO, grosor: 0.07, nx: 2, ny: i === 1 ? 1 : 2});
  }, {margenX: 0, margenY: 0});
  caja(0.28, 6.0, 0, 0.12, 1.05, zb, 'concreto', 0x77787a);
  caja(3.05, 3.23, 0, 2.7, 0.3, 0.5, 'metal', AZUL);
  // door handles of the central entrance
  caja(3.0, 3.04, 0.9, 1.5, 1.08, zb, 'metal', 0xc8ccce);
  caja(3.24, 3.28, 0.9, 1.5, 1.08, zb, 'metal', 0xc8ccce);
  ventana('frente', 7.7, 9.72, 0.12, 2.7, zb, {vidrio: VID, marco: MARCO, grosor: 0.07, nx: 2, ny: 2});
  caja(7.7, 9.72, 0, 0.12, 1.05, zb, 'concreto', 0x77787a);

  // ---------- fascia signs ----------
  const zl = -0.02;
  aviso('frente', 3.9, 6.4, 5.62, 6.02, zl, 'MADAUTOS', {fondo: NEGRO, tinta: 0x7fb2ee});
  caja(3.9, 6.4, 5.56, 5.6, -0.03, 0, 'liso', 0x2f6fc4);
  // white car silhouette over the name
  cuad([4.15, 6.1, zl], [6.15, 6.1, zl], [6.05, 6.27, zl], [4.25, 6.25, zl], 'liso', BLANCO);
  cuad([4.55, 6.25, zl], [5.75, 6.26, zl], [5.35, 6.47, zl], [4.85, 6.47, zl], 'liso', BLANCO);
  cuad([4.75, 6.27, -0.03], [5.5, 6.27, -0.03], [5.28, 6.42, -0.03], [4.9, 6.42, -0.03], 'liso', 0x30343a);
  for (const x of [4.6, 5.7]) {
    pano('frente', x - 0.12, x + 0.12, 6.06, 6.2, -0.03, 'liso', 0x101214);
  }
  const marcas = [
    [0.65, 6.25, 0.6, 'RENAULT', NEGRO, 0xe6e6e6],
    [2.45, 6.28, 0.56, 'Ford', 0x2456a0, 0xffffff],
    [3.5, 6.28, 0.56, 'Jeep', NEGRO, 0xf0f0f0],
    [7.1, 6.28, 0.6, 'KIA', NEGRO, 0xf0f0f0],
    [9.2, 6.28, 0.7, 'SUZUKI', NEGRO, 0xe8e8e8],
    [1.75, 5.82, 0.36, 'VW', 0x9fc0dc, 0x1c3f74],
    [2.95, 5.82, 0.42, 'BMW', 0xdfe6ea, 0x205a9c],
    [7.45, 5.82, 0.72, 'TOYOTA', NEGRO, 0xf0f0f0],
    [8.55, 5.82, 0.68, 'NISSAN', NEGRO, 0xf0f0f0],
    [9.5, 5.82, 0.6, 'MAZDA', NEGRO, 0xe8e8e8]
  ];
  for (const [x, y, w, t, f, k] of marcas) {
    aviso('frente', x - w / 2, x + w / 2, y - 0.13, y + 0.13, zl, t, {fondo: f, tinta: k});
  }

  // ---------- back facade (inferred) ----------
  caja(0, 10, 2.8, 3.0, zf, zf + 0.06, 'concreto', 0xa19f98);
  rejilla(0.6, 9.4, 3.7, 5.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, zf, {vidrio: VID, marco: 0x6d7072, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 5.8, 8.8, 1.1, 2.3, zf, {vidrio: VID, marco: 0x6d7072, nx: 3, ny: 1});
  caja(1.2, 2.3, 0, 2.2, zf, zf + 0.06, 'metal', 0x5b6064);
}
