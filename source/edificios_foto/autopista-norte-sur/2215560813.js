export const medidas = { ancho: 7.5, fondo: 15.6, alto: 13.65 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CLARO = 0xc6c2b7, MEDIANERA = 0xaaa69b, ROSADO = 0xc4b8b3, BEIGE = 0x9b9786;
  const NEGRO = 0x1d1d20, ZOCALO = 0x202124, CORNISA = 0x7b7e77, OSCURO = 0x4a4842;
  const AMARILLO = 0xc2a14c, MARCO = 0x3b3833, MADERA = 0xb0703c, BLANCO = 0xe6e5e0;
  const VIDRIOS = [0x55524d, 0x474a4c, 0x625c54, 0x4e4d4a];

  // ---------- GROUND FLOOR ----------
  const H = 4.8;
  // main mass behind the recessed entrance
  caja(0.45, 7.4, 0, H, 0.9, 10.4, 'liso', ROSADO);
  // front layer, leaving the doorway open
  caja(0.45, 2.65, 0, H, 0.2, 0.9, 'liso', ROSADO);
  caja(4.0, 7.4, 0, H, 0.2, 0.9, 'liso', NEGRO);
  caja(2.65, 4.0, 2.4, H, 0.2, 0.9, 'liso', NEGRO);
  pano('frente', 0.45, 2.65, 0, H, 0.19, 'liso', NEGRO);
  cuad([2.65, 2.4, 0.2], [4.0, 2.4, 0.2], [4.0, 2.4, 0.9], [2.65, 2.4, 0.9], 'liso', NEGRO);
  pano('der', 0.2, 0.9, 0, 2.4, 2.655, 'liso', NEGRO);
  // rear wing
  caja(1.1, 7.38, 0, H, 10.4, 15.2, 'liso', ROSADO);

  // left side paint bands: black base, beige middle, pinkish top
  caja(0.42, 0.5, 0, 1.1, 0.2, 10.42, 'liso', ZOCALO);
  pano('izq', 0.2, 10.4, 1.1, 3.05, 0.435, 'liso', BEIGE);
  caja(1.07, 1.15, 0, 1.1, 10.4, 15.2, 'liso', ZOCALO);
  pano('izq', 10.4, 15.2, 1.1, 3.05, 1.085, 'liso', BEIGE);
  // left side openings, near the back
  ventana('izq', 7.1, 10.1, 3.1, 4.5, 0.43, {vidrio: 0x34383b, marco: 0x2b2b2b, nx: 3});
  ventana('izq', 8.9, 10.0, 1.45, 2.65, 0.43, {vidrio: 0x2b2f32, marco: 0x55534e, nx: 2});
  caja(1.03, 1.12, 0, 2.4, 11.2, 12.3, 'metal', 0x25272a);
  ventana('izq', 12.9, 14.4, 3.1, 4.3, 1.08, {vidrio: 0x34383b, marco: 0x2b2b2b, nx: 2});

  // entrance
  ventana('frente', 2.68, 3.97, 0.05, 2.35, 0.9, {vidrio: 0x202427, marco: 0x111113, nx: 2});
  caja(2.6, 2.72, 0, 2.45, 0.14, 0.3, 'liso', 0x77736b);
  caja(3.94, 4.06, 0, 2.45, 0.14, 0.3, 'liso', 0x2c2c2e);

  // wooden sign with cube logo
  caja(2.35, 4.4, 3.15, 4.62, 0.08, 0.2, 'liso', MADERA);
  for (let i = 1; i < 6; i++) {
    const y = 3.15 + i * 0.245;
    pano('frente', 2.35, 4.4, y - 0.008, y + 0.008, 0.075, 'liso', 0x85502a);
  }
  aviso('frente', 2.5, 4.25, 3.24, 3.6, 0.066, 'INNOVA ES.', {fondo: MADERA, tinta: 0x17130f});
  const cx = 3.375, cy = 4.08, r = 0.36, w = 0.31, lz = 0.06, g = 0.025;
  cuad([cx, cy + g, lz], [cx + w, cy + r / 2 + g, lz], [cx, cy + r + g, lz], [cx - w, cy + r / 2 + g, lz], 'liso', 0x17130f);
  cuad([cx - g, cy - g, lz], [cx - g, cy - r - g, lz], [cx - w - g, cy - r / 2 - g, lz], [cx - w - g, cy + r / 2 - g, lz], 'liso', 0x17130f);
  cuad([cx + g, cy - g, lz], [cx + g, cy - r - g, lz], [cx + w + g, cy - r / 2 - g, lz], [cx + w + g, cy + r / 2 - g, lz], 'liso', 0x17130f);
  // small wood-coloured cut-outs that give the logo its box look
  cuad([cx, cy + 0.13, 0.05], [cx + 0.12, cy + 0.2, 0.05], [cx, cy + 0.27, 0.05], [cx - 0.12, cy + 0.2, 0.05], 'liso', MADERA);
  cuad([cx - 0.12, cy - 0.02, 0.05], [cx - 0.12, cy - 0.16, 0.05], [cx - 0.23, cy - 0.1, 0.05], [cx - 0.23, cy + 0.04, 0.05], 'liso', MADERA);
  cuad([cx + 0.12, cy - 0.02, 0.05], [cx + 0.12, cy - 0.16, 0.05], [cx + 0.23, cy - 0.1, 0.05], [cx + 0.23, cy + 0.04, 0.05], 'liso', MADERA);

  // white lettering on the black shopfront
  const T = {fondo: NEGRO, tinta: 0xf0f0ee};
  aviso('frente', 0.95, 2.0, 2.95, 3.15, 0.175, '· GRIFERÍA', T);
  aviso('frente', 0.65, 2.25, 2.66, 2.87, 0.175, '· MUEBLES DE BAÑO', T);
  aviso('frente', 0.8, 2.15, 2.34, 2.56, 0.175, '322 3843666', T);
  aviso('frente', 2.5, 4.25, 2.86, 3.06, 0.175, '· MUEBLES MODULARES', T);
  aviso('frente', 2.85, 3.95, 2.52, 2.74, 0.175, '8050547', T);
  aviso('frente', 4.75, 6.65, 2.95, 3.15, 0.175, '· PORCELANA SANITARIA', T);
  aviso('frente', 4.75, 6.65, 2.66, 2.87, 0.175, '· MUEBLES RÚSTICOS', T);
  aviso('frente', 4.75, 6.65, 2.34, 2.56, 0.175, 'INNOVA_MUEBLES', T);

  // left display: rows of white basins on a dark rack
  caja(0.65, 2.4, 0, 2.15, 0.12, 0.2, 'metal', 0x2b2c2f);
  rejilla(0.7, 2.35, 0.15, 2.05, 3, 5, (a0, a1, y0, y1, i, j) => {
    const c = i === 0 ? 0x4b4d50 : (i + j) % 4 === 0 ? 0xd3c9a8 : BLANCO;
    caja(a0, a1, y0 + 0.05, y0 + 0.21, 0.02, 0.13, 'liso', c);
    caja(a0 + 0.08, a1 - 0.08, y0, y0 + 0.05, 0.05, 0.13, 'liso', c);
  }, {margenX: 0.05, margenY: 0.04});
  // right display: two metal racks with shelves and basins
  for (const [a, b] of [[4.35, 5.65], [5.8, 7.1]]) {
    caja(a, b, 0, 2.15, 0.14, 0.2, 'liso', 0x303134);
    caja(a, a + 0.05, 0, 2.15, -0.15, 0.15, 'metal', 0x18181a);
    caja(b - 0.05, b, 0, 2.15, -0.15, 0.15, 'metal', 0x18181a);
    for (let j = 0; j < 4; j++) {
      const y = 0.3 + j * 0.46;
      caja(a, b, y, y + 0.05, -0.15, 0.15, 'liso', j % 2 ? 0x8d8a83 : 0xb9b5ab);
      caja(a + 0.15, a + 0.55, y + 0.05, y + 0.18, -0.1, 0.15, 'liso', BLANCO);
      caja(b - 0.55, b - 0.15, y + 0.05, y + 0.18, -0.1, 0.15, 'liso', j === 2 ? 0x8a6040 : BLANCO);
    }
  }

  // ---------- UPPER VOLUME (overhanging front and left) ----------
  const TOP = 13.1;
  caja(0.32, 7.38, H, TOP, -0.58, 10.4, 'liso', OSCURO);
  caja(1.22, 7.35, H, TOP, 10.4, 15.1, 'liso', OSCURO);
  // overhang soffits
  cuad([0.2, H, -0.7], [7.41, H, -0.7], [7.41, H, 0.2], [0.2, H, 0.2], 'liso', 0x8d8a82);
  cuad([0.2, H, 0.2], [0.45, H, 0.2], [0.45, H, 10.5], [0.2, H, 10.5], 'liso', 0x8d8a82);

  // solid walls: right party wall, step at the back, rear wall
  caja(7.12, 7.41, H, TOP, -0.71, 10.5, 'liso', CLARO);
  caja(7.12, 7.39, H, TOP, 10.5, 15.21, 'liso', MEDIANERA);
  caja(0.19, 1.3, H, TOP, 10.3, 10.51, 'liso', CLARO);
  caja(1.09, 7.38, H, TOP, 14.9, 15.21, 'liso', MEDIANERA);
  pano('der', -0.7, 10.5, H, TOP, 7.415, 'concreto', MEDIANERA);
  pano('der', 0.2, 10.4, 0, H, 7.41, 'concreto', MEDIANERA);

  // continuous light spandrels with a dark sill
  const bandas = [[4.8, 6.1], [7.6, 8.9], [10.4, 11.7]];
  for (const [y0, y1] of bandas) {
    caja(0.2, 7.4, y0, y1, -0.7, 10.5, 'liso', CLARO);
    caja(1.1, 7.37, y0, y1, 10.5, 15.2, 'liso', CLARO);
    caja(0.15, 7.42, y1 - 0.07, y1 + 0.01, -0.75, 10.5, 'liso', 0x65625a);
    caja(1.06, 7.37, y1 - 0.07, y1 + 0.01, 10.5, 15.2, 'liso', 0x65625a);
  }

  // ribbon windows: wide dark panes separated by narrow ochre casements
  const pisos = [[6.11, 7.6], [8.91, 10.4], [11.71, 13.1]];
  const frente = [
    [0.33, 1.71, 0, 2], [1.71, 2.22, 1, 1], [2.22, 3.69, 0, 1],
    [3.69, 5.16, 0, 1], [5.16, 5.67, 1, 1], [5.67, 7.12, 0, 2]
  ];
  const lado = [
    [-0.57, 0.57, 0, 1], [0.57, 1.7, 0, 1], [1.7, 2.2, 1, 1],
    [2.2, 3.8, 0, 2], [3.8, 5.4, 0, 2], [5.4, 5.9, 1, 1],
    [5.9, 7.45, 0, 2], [7.45, 9.0, 0, 2], [9.0, 9.5, 1, 1], [9.5, 10.29, 0, 1]
  ];
  const ladoAtras = [[10.52, 12.4, 0, 2], [12.4, 12.9, 1, 1], [12.9, 14.89, 0, 2]];
  const cinta = (cara, celdas, p, y0, y1, k) => {
    celdas.forEach(([a0, a1, am, nx], i) => {
      ventana(cara, a0, a1, y0, y1, p, {
        vidrio: am ? 0x3f4244 : VIDRIOS[(i * 3 + k) % 4],
        marco: am ? AMARILLO : MARCO,
        grosor: am ? 0.08 : 0.05,
        saliente: am ? 0.08 : 0.05,
        nx: nx, ny: 1
      });
    });
  };
  pisos.forEach(([y0, y1], k) => {
    cinta('frente', frente, -0.58, y0, y1, k);
    cinta('izq', lado, 0.32, y0, y1, k + 1);
    cinta('izq', ladoAtras, 1.22, y0, y1, k + 2);
    // rear facade (inferred)
    ventana('fondo', 1.7, 3.6, y0, y1 - 0.15, 15.21, {vidrio: 0x4b4e50, marco: MARCO, nx: 3});
    ventana('fondo', 4.8, 6.7, y0, y1 - 0.15, 15.21, {vidrio: 0x4b4e50, marco: MARCO, nx: 3});
  });
  ventana('fondo', 1.7, 3.6, 1.6, 2.9, 15.2, {vidrio: 0x3b3f42, marco: MARCO, nx: 2});
  caja(4.9, 5.9, 0, 2.2, 15.15, 15.24, 'metal', 0x3a3c3f);

  // ---------- ROOF: projecting weathered concrete slab with low curb ----------
  const R = 13.5, A = 13.65;
  caja(0.02, 7.42, TOP, R, -0.98, 10.56, 'concreto', CORNISA);
  caja(1.02, 7.39, TOP, R, 10.56, 15.29, 'concreto', CORNISA);
  cuad([0.02, TOP, -0.98], [7.42, TOP, -0.98], [7.42, TOP, -0.58], [0.02, TOP, -0.58], 'liso', 0x66675f);
  cuad([0.02, TOP, -0.58], [0.32, TOP, -0.58], [0.32, TOP, 10.56], [0.02, TOP, 10.56], 'liso', 0x66675f);
  cuad([1.02, TOP, 10.56], [1.22, TOP, 10.56], [1.22, TOP, 15.29], [1.02, TOP, 15.29], 'liso', 0x66675f);
  // curbs
  caja(0.02, 7.42, R, A, -0.98, -0.78, 'concreto', CORNISA);
  caja(0.02, 0.22, R, A, -0.78, 10.56, 'concreto', CORNISA);
  caja(7.22, 7.42, R, A, -0.78, 10.56, 'concreto', CORNISA);
  caja(0.22, 1.22, R, A, 10.36, 10.56, 'concreto', CORNISA);
  caja(1.02, 1.22, R, A, 10.56, 15.29, 'concreto', CORNISA);
  caja(7.19, 7.39, R, A, 10.56, 15.29, 'concreto', CORNISA);
  caja(1.22, 7.19, R, A, 15.09, 15.29, 'concreto', CORNISA);
  // roof membrane
  techo(0.22, 7.22, -0.78, 10.36, R + 0.02, 'concreto', 0x8b8a83);
  techo(1.22, 7.19, 10.36, 15.09, R + 0.02, 'concreto', 0x8b8a83);
}
