export const medidas = { ancho: 13.4, fondo: 9.5, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Roofless ruin behind a painted corrugated-metal hoarding
  const NEGRO = 0x20222b, BLANCO = 0xdcdfe0, VERDE = 0x2f7650, ROJO = 0xb8323a, GRIS = 0x858c91;
  const CAL = 0xd3d0c6, CAL2 = 0xc2beb2, TIERRA = 0x98785a, LAD = 0x94694d;
  const H = 3.5;
  const bandas = [[0, 1.2, VERDE], [1.2, 2.3, BLANCO], [2.3, H, NEGRO]];

  // ground slab, following the L-shaped lot
  caja(0.1, 10.1, 0, 0.1, 0.02, 9.38, 'concreto', 0x8b8579);
  caja(10.1, 13.28, 0, 0.1, 3.12, 9.38, 'concreto', 0x8b8579);

  // ---------- hoarding ----------
  for (const [y0, y1, c] of bandas) {
    caja(0.1, 10.1, y0, y1, 0, 0.08, 'metal', c);
    caja(10.1, 13.28, y0, y1, 3.12, 3.2, 'metal', c);
    caja(10.02, 10.1, y0, y1, 0.08, 3.2, 'metal', c);
    caja(0.1, 0.18, y0, y1, 0.08, 3.6, 'metal', c);
    for (let i = 0; i < 33; i++) {
      const x = 0.15 + i * 0.3;
      caja(x, x + 0.12, y0, y1, -0.03, 0, 'metal', c);
    }
    for (let i = 0; i < 10; i++) {
      const x = 10.2 + i * 0.3;
      caja(x, x + 0.12, y0, y1, 3.09, 3.12, 'metal', c);
    }
  }
  // dark top rail and pale panel joints
  caja(0.1, 10.1, H, H + 0.06, -0.03, 0.1, 'metal', 0x34363b);
  caja(10.1, 13.28, H, H + 0.06, 3.09, 3.22, 'metal', 0x34363b);
  caja(10.0, 10.1, H, H + 0.06, 0.1, 3.22, 'metal', 0x34363b);
  caja(0.1, 0.2, H, H + 0.06, 0.1, 3.6, 'metal', 0x34363b);
  for (const x of [2.0, 4.1, 6.3, 9.55]) caja(x, x + 0.06, 0, H, -0.045, 0, 'metal', 0xe6e8e8);
  caja(13.2, 13.28, 0, H, 3.07, 3.12, 'metal', 0xe6e8e8);
  // supporting posts behind the hoarding
  for (const x of [0.3, 3.4, 6.6, 9.8]) caja(x, x + 0.1, 0, H, 0.08, 0.18, 'metal', 0x62615c);

  // ---------- mural (x, y in metres, layered) ----------
  const q = (a, b, c, d, color, capa) => {
    const set = Math.min(a[0], b[0], c[0], d[0]) > 10.1;
    const z = (set ? 3.12 : 0) - 0.035 - capa * 0.012;
    cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', color);
  };
  const r = (x0, x1, y0, y1, color, capa) => q([x0, y0], [x1, y0], [x1, y1], [x0, y1], color, capa);
  const octo = (x0, x1, y0, y1, k, color, capa) => {
    r(x0, x1, y0 + k, y1 - k, color, capa);
    q([x0 + k, y0], [x1 - k, y0], [x1, y0 + k], [x0, y0 + k], color, capa);
    q([x0, y1 - k], [x1, y1 - k], [x1 - k, y1], [x0 + k, y1], color, capa);
  };
  const letraO = (x0, x1, y0, y1) => {
    octo(x0, x1, y0, y1, 0.22, 0xe8eaea, 1);
    octo(x0 + 0.1, x1 - 0.1, y0 + 0.1, y1 - 0.1, 0.18, NEGRO, 2);
    octo(x0 + 0.23, x1 - 0.23, y0 + 0.27, y1 - 0.27, 0.12, GRIS, 3);
    r(x0 + 0.36, x1 - 0.36, y0 + 0.48, y1 - 0.48, BLANCO, 4);
  };
  // red point and jagged E at the left
  q([0.12, 1.55], [1.0, 1.95], [0.6, 2.15], [0.12, 2.3], ROJO, 2);
  q([0.12, 1.4], [1.25, 1.95], [0.65, 2.28], [0.12, 2.42], NEGRO, 1);
  q([0.15, 0.2], [0.75, 0.2], [1.0, 1.2], [0.15, 0.8], 0xe8eaea, 1);
  q([0.2, 0.35], [0.6, 0.35], [0.8, 1.0], [0.2, 0.7], VERDE, 2);
  q([0.7, 1.95], [1.95, 1.95], [1.8, 2.35], [0.9, 2.3], GRIS, 2);
  q([0.6, 1.85], [2.0, 1.85], [1.9, 2.45], [0.8, 2.4], NEGRO, 1);
  q([1.55, 0.1], [1.95, 0.1], [1.95, 1.9], [1.65, 1.9], 0xe8eaea, 1);
  // N with red diagonal
  q([2.6, 0.1], [3.15, 0.1], [3.45, 2.3], [2.9, 2.3], 0xe8eaea, 1);
  q([2.95, 0.15], [3.3, 0.15], [3.4, 1.4], [3.05, 1.4], NEGRO, 2);
  q([3.1, 2.3], [3.45, 2.3], [4.75, 0.2], [4.2, 0.2], NEGRO, 3);
  q([3.17, 2.2], [3.38, 2.2], [4.2, 0.95], [3.95, 0.85], ROJO, 4);
  q([3.98, 0.8], [4.2, 0.9], [4.6, 0.28], [4.27, 0.28], GRIS, 4);
  q([4.35, 0.1], [4.75, 0.1], [4.95, 1.3], [4.6, 1.3], 0xe8eaea, 2);
  // O
  letraO(7.05, 8.55, 0.9, 2.5);
  // pale stem before the C
  q([8.85, 0.1], [9.25, 0.1], [9.4, 1.25], [9.0, 1.25], 0xe8eaea, 1);
  // C on the set-back stretch
  q([10.2, 0.95], [11.8, 1.25], [12.1, 2.35], [10.4, 2.35], 0xe8eaea, 1);
  q([10.32, 1.1], [11.4, 1.35], [11.95, 2.22], [10.5, 2.22], NEGRO, 2);
  q([10.55, 1.4], [11.05, 1.45], [11.35, 2.0], [10.7, 2.0], GRIS, 3);
  q([10.75, 1.58], [11.0, 1.6], [11.15, 1.83], [10.85, 1.83], BLANCO, 4);
  q([10.3, 0.2], [10.8, 0.2], [11.8, 1.2], [11.3, 1.2], 0xe8eaea, 1);
  // last O
  letraO(12.15, 13.25, 0.95, 2.45);

  // ---------- ruined house ----------
  const F = 3.6;
  // front wall with uneven, broken top
  caja(0.1, 2.6, 0, 5.7, F, F + 0.3, 'concreto', CAL2);
  caja(2.6, 5.0, 0, 6.1, F, F + 0.3, 'concreto', CAL);
  caja(5.0, 7.8, 0, 6.35, F, F + 0.3, 'concreto', CAL);
  caja(7.8, 11.65, 0, 6.45, F, F + 0.3, 'concreto', CAL);
  caja(12.5, 13.28, 0, 5.85, F + 0.05, F + 0.35, 'concreto', CAL);
  // brick pier rising at the right
  caja(11.65, 12.1, 0, 6.4, F - 0.1, F + 0.4, 'ladrillo', LAD);
  caja(12.1, 12.5, 0, 6.6, F - 0.05, F + 0.5, 'ladrillo', TIERRA);
  // weathered cap and exposed masonry scars
  caja(7.75, 11.65, 6.45, 6.56, F - 0.07, F + 0.35, 'concreto', 0x766b5e);
  caja(5.0, 7.75, 6.35, 6.43, F - 0.05, F + 0.35, 'concreto', 0x7f7263);
  caja(9.2, 9.5, 4.35, 6.45, F - 0.05, F, 'ladrillo', TIERRA);
  caja(11.1, 11.24, 4.35, 6.1, F - 0.05, F, 'ladrillo', TIERRA);
  caja(9.5, 11.1, 4.35, 4.48, F - 0.05, F, 'ladrillo', TIERRA);
  caja(9.5, 11.1, 5.95, 6.07, F - 0.05, F, 'ladrillo', TIERRA);
  caja(7.8, 9.2, 4.35, 4.45, F - 0.04, F, 'ladrillo', 0xa58c70);
  caja(12.5, 13.28, 5.85, 5.93, F, F + 0.38, 'ladrillo', LAD);
  pano('frente', 7.9, 9.1, 3.5, 4.3, F - 0.01, 'liso', 0xb9b8b0);
  pano('frente', 9.5, 11.5, 3.5, 4.3, F - 0.01, 'liso', 0xc9c8c1);
  pano('frente', 8.2, 8.9, 4.7, 5.6, F - 0.01, 'liso', 0xdedbd1);

  // old openings: whitened panes above, plain windows behind the hoarding
  const op = { vidrio: 0xcfd0c8, marco: 0xaaa08e, grosor: 0.07, saliente: 0.04 };
  ventana('frente', 9.6, 11.0, 4.55, 5.88, F, op);
  ventana('frente', 5.6, 7.0, 4.55, 5.88, F, op);
  ventana('frente', 3.0, 4.4, 4.5, 5.75, F, op);
  for (const x of [1.0, 3.6, 7.0])
    ventana('frente', x, x + 1.5, 1.0, 2.5, F, { vidrio: 0x59636a, marco: 0x8b8375, nx: 2 });
  pano('frente', 5.6, 6.5, 0.1, 2.4, F - 0.02, 'metal', 0x5b5148);

  // side party walls, stepped down where they collapsed
  caja(0.1, 0.4, 0, 5.4, F + 0.3, 5.8, 'ladrillo', 0xa77c60);
  caja(0.1, 0.4, 0, 4.7, 5.8, 7.8, 'ladrillo', 0xa77c60);
  caja(0.1, 0.4, 0, 5.1, 7.8, 9.35, 'ladrillo', 0xa77c60);
  caja(12.98, 13.28, 0, 5.6, F + 0.35, 6.2, 'concreto', CAL2);
  caja(12.98, 13.28, 0, 4.9, 6.2, 9.35, 'ladrillo', LAD);
  // back wall
  caja(0.4, 5.2, 0, 4.9, 9.05, 9.35, 'ladrillo', 0xa77c60);
  caja(5.2, 9.4, 0, 5.5, 9.05, 9.35, 'concreto', CAL2);
  caja(9.4, 12.98, 0, 5.1, 9.05, 9.35, 'ladrillo', LAD);
  // interior remains: partitions, broken floor slab, beams, rubble
  caja(7.65, 7.85, 0, 5.2, F + 0.3, 6.4, 'concreto', CAL2);
  caja(7.65, 7.85, 0, 3.4, 6.4, 9.05, 'concreto', CAL2);
  caja(0.4, 7.65, 2.85, 3.05, 6.6, 9.05, 'concreto', 0x99907f);
  caja(4.3, 4.5, 0, 2.85, 6.6, 9.05, 'concreto', CAL2);
  for (const x of [9.0, 10.6, 12.0])
    caja(x, x + 0.14, 4.3, 4.5, F + 0.3, 9.05, 'liso', 0x6d5441);
  caja(8.6, 10.6, 0.1, 0.5, 6.6, 8.2, 'ladrillo', 0x9b7d66);
  caja(9.0, 10.1, 0.5, 0.8, 6.9, 7.8, 'ladrillo', 0x8d705b);
  caja(1.4, 3.0, 0.1, 0.45, 4.6, 5.8, 'concreto', 0xa39a8b);
}
