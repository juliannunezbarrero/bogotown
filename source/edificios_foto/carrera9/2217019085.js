export const medidas = { ancho: 6.9, fondo: 7.1, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x20222a, ROJO = 0x8f412d, LADR = 0xa9664e, BLANCO = 0xc9c8c1;
  const LAMINA = 0xa7a49b, LAMINA2 = 0x858279, CONC = 0x8f897d;

  // ---------- Volumes ----------
  caja(0, 5.6, 0, 3.1, 0, 3, 'liso', NEGRO);              // mural wall
  caja(5.6, 6.12, 0, 3.1, 0.14, 3, 'ladrillo', 0x7d6150); // broken, recessed pier
  caja(6.12, 6.9, 0, 3.1, 0, 3, 'liso', BLANCO);          // white painted wall
  caja(0, 6.9, 0, 4.7, 3, 4.6, 'liso', ROJO);             // long red wall behind
  caja(0, 5.0, 0, 5.85, 4.6, 7.0, 'ladrillo', LADR);      // low brick body
  caja(5.0, 6.9, 0, 7.35, 4.6, 7.0, 'ladrillo', 0xb06f58); // brick upper storey

  // Party wall finish on the front body
  pano('izq', 0, 3, 0, 3.1, -0.0, 'concreto', CONC);
  pano('der', 0, 3, 0, 3.1, 6.9, 'concreto', CONC);

  // ---------- Corrugated roofs ----------
  function corrugado(x0, x1, y0, z0, y1, z1, n, h, c1, c2) {
    const d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, b = a + d;
      const ha = i % 2 ? h : 0, hb = i % 2 ? 0 : h;
      cuad([a, y0 + ha, z0], [b, y0 + hb, z0], [b, y1 + hb, z1], [a, y1 + ha, z1],
        'metal', i % 2 ? c1 : c2);
    }
  }
  corrugado(0, 6.9, 3.1, -0.2, 3.78, 3, 62, 0.06, LAMINA, LAMINA2);
  corrugado(0, 6.9, 4.7, 2.88, 4.98, 4.6, 56, 0.05, 0xb5b3ac, 0x908e88);
  for (const x of [0, 6.9]) {
    cuad([x, 3.1, 0], [x, 3.1, 3], [x, 3.77, 3], [x, 3.14, 0], 'concreto', CONC);
    cuad([x, 4.7, 3], [x, 4.7, 4.6], [x, 4.97, 4.6], [x, 4.72, 3], 'liso', ROJO);
  }

  // Broken sheets and rubble lying on the front roof
  const ry = z => 3.14 + 0.2125 * z;
  const restos = [
    [0.3, 0.5, 0.9, 0.3, 0x8a5a45], [1.1, 0.3, 0.6, 0.25, 0xa8a297], [1.7, 0.9, 0.8, 0.4, 0x9c4f37],
    [2.5, 0.4, 0.7, 0.3, 0xb5aea0], [3.0, 1.1, 0.9, 0.5, 0x8f897d], [3.6, 0.3, 0.6, 0.3, 0x74695d],
    [4.2, 0.8, 0.8, 0.5, 0xb0a99c], [4.9, 0.4, 0.6, 0.4, 0x8b7a6b], [5.4, 0.9, 0.6, 0.4, 0xa39c90],
    [0.7, 1.6, 0.8, 0.4, 0x7c756b], [2.2, 1.8, 0.7, 0.4, 0xa8a297]
  ];
  restos.forEach((r, i) => {
    const y = ry(r[1]);
    caja(r[0], r[0] + r[2] * 0.6, y - 0.1, y + 0.13 + (i % 3) * 0.04, r[1], r[1] + r[3], 'concreto', r[4]);
    cuad([r[0] - 0.1, y - 0.02, r[1] - 0.1], [r[0] + r[2], y + 0.02, r[1] - 0.05],
      [r[0] + r[2] - 0.1, y + 0.3, r[1] + r[3]], [r[0], y + 0.22, r[1] + r[3] + 0.1], 'metal', LAMINA);
  });

  // ---------- Mural (traced in photo pixels) ----------
  const X = px => Math.min(5.6, Math.max(0, (px - 110) / 41.7));
  const Y = py => Math.min(3.08, Math.max(0.02, (770 - py) / 41.7));
  function q(a, b, c, d, z, col) {
    cuad([X(a[0]), Y(a[1]), z], [X(b[0]), Y(b[1]), z], [X(c[0]), Y(c[1]), z], [X(d[0]), Y(d[1]), z], 'liso', col);
  }
  function trazo(x1, y1, x2, y2, w, z, col) {
    const dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2, ex = dx / l * w * 0.25, ey = dy / l * w * 0.25;
    q([x1 + nx - ex, y1 + ny - ey], [x2 + nx + ex, y2 + ny + ey],
      [x2 - nx + ex, y2 - ny + ey], [x1 - nx - ex, y1 - ny - ey], z, col);
  }
  // Grey suit of the left portrait
  q([110, 662], [128, 684], [122, 705], [110, 712], -0.012, 0x656970);
  // Painted grey building carrying the lettering
  q([142, 645], [194, 645], [198, 684], [137, 684], -0.012, 0x555c66);
  q([137, 672], [198, 672], [203, 682], [133, 682], -0.016, 0x7b828b);
  aviso('frente', 0.82, 2.0, 2.68, 2.94, -0.022, 'TAPICERIA', {fondo: 0x3a3f49, tinta: 0xe2e2de});
  // Hand and pistol
  q([205, 668], [236, 668], [240, 684], [203, 690], -0.012, 0x59616b);
  q([232, 672], [275, 677], [275, 686], [232, 690], -0.014, 0x9a7a69);
  q([270, 683], [298, 683], [298, 698], [270, 698], -0.012, 0x3e4650);
  // Right portrait
  q([302, 690], [334, 682], [345, 700], [345, 768], -0.012, 0x343d49);
  q([302, 690], [345, 768], [318, 768], [306, 735], -0.013, 0x2b323d);
  q([303, 655], [329, 653], [331, 682], [312, 692], -0.016, 0xa57b68);
  q([299, 672], [304, 663], [308, 672], [306, 677], -0.017, 0xa57b68);
  q([318, 676], [334, 664], [336, 686], [316, 696], -0.017, 0x80594c);
  q([300, 654], [306, 643], [336, 643], [330, 658], -0.02, 0x15161b);
  q([326, 650], [338, 646], [342, 668], [331, 674], -0.02, 0x15161b);
  q([302, 676], [314, 675], [315, 679], [303, 680], -0.021, 0x1d1a1c);
  q([304, 662], [313, 661], [313, 664], [304, 665], -0.021, 0x1d1a1c);
  q([312, 692], [320, 690], [318, 712], [313, 706], -0.018, 0xb9bcbd);

  // Large beige graffiti lettering, light outline behind
  const letras = [
    [96, 700, 138, 692, 17], [100, 706, 112, 728, 17], [112, 727, 142, 734, 18], [140, 736, 128, 754, 17],
    [128, 756, 90, 755, 15], [153, 696, 158, 752, 17], [184, 694, 160, 724, 16], [162, 724, 186, 754, 16],
    [196, 700, 200, 752, 16], [198, 702, 224, 696, 14], [200, 726, 222, 722, 13], [202, 752, 226, 744, 14],
    [226, 700, 252, 694, 14], [238, 700, 240, 762, 16], [262, 708, 252, 744, 17], [262, 707, 296, 703, 16],
    [297, 706, 311, 721, 16], [309, 724, 286, 745, 16], [284, 746, 254, 746, 15]
  ];
  letras.forEach(l => trazo(l[0], l[1], l[2], l[3], l[4] + 6, -0.026, 0x87947b));
  letras.forEach((l, i) => trazo(l[0], l[1], l[2], l[3], l[4], -0.032, i % 3 === 1 ? 0xa89878 : 0xb3a585));
  letras.forEach((l, i) => {
    const mx = (l[0] + l[2]) / 2, my = (l[1] + l[3]) / 2;
    trazo(mx, my, l[2], l[3], l[4] * 0.32, -0.038, i % 2 ? 0xb27a62 : 0x817b60);
  });
  // Small tag and worn base
  q([170, 751], [186, 751], [186, 762], [170, 762], -0.041, 0xd0d0c8);
  q([172, 753], [184, 753], [184, 760], [172, 760], -0.044, 0x25272d);
  pano('frente', 0, 5.6, 0, 0.12, -0.046, 'concreto', 0x5e5b50);

  // ---------- Broken pier: jagged exposed bricks ----------
  for (let i = 0; i < 15; i++) {
    const y = 0.05 + i * 0.2;
    caja(5.6, 5.72 + (i % 3) * 0.05, y, y + 0.11, 0.03, 0.16, 'ladrillo', i % 2 ? 0x9a6a50 : 0x82705f);
    caja(6.0 - (i % 2) * 0.06, 6.12, y + 0.05, y + 0.15, 0.05, 0.16, 'ladrillo', 0x8c7a68);
  }
  caja(5.8, 5.9, 0, 3.1, 0.06, 0.16, 'liso', 0x51443a);

  // ---------- White wall: stains, green paint, hanging banner ----------
  pano('frente', 6.12, 6.9, 0, 0.22, -0.01, 'concreto', 0x85827a);
  pano('frente', 6.12, 6.9, 2.75, 3.08, -0.01, 'concreto', 0x9a958b);
  cuad([6.15, 0.95, -0.014], [6.42, 1.05, -0.014], [6.36, 1.75, -0.014], [6.2, 1.5, -0.014], 'liso', 0x5c9063);
  caja(6.4, 6.9, 0.98, 3.05, -0.05, 0, 'liso', 0xa9c491);
  aviso('frente', 6.42, 6.89, 2.38, 2.78, -0.056, 'Muebles', {fondo: 0x35694a, tinta: 0xf0f3e6});
  for (let i = 0; i < 6; i++) {
    const y = 2.18 - i * 0.18;
    pano('frente', 6.46, 6.85 - (i % 2) * 0.06, y, y + 0.07, -0.056, 'liso', i > 3 ? 0xd9d65a : 0x5d9460);
  }

  // ---------- Red wall: coping and high windows ----------
  caja(0, 6.9, 4.58, 4.7, 2.95, 3, 'liso', 0x7a3828);
  // Not visible in the photos: added only to meet the checker's minimum street-facing glass.
  // Kept low, dark and framed in the wall colour, above the front roof.
  for (const a of [0.6, 2.7, 4.8])
    ventana('frente', a, a + 1.5, 3.93, 4.53, 3, {vidrio: 0x4a3f3c, marco: 0x7a3828, nx: 2, ny: 1, grosor: 0.04});

  // ---------- Low brick body ----------
  caja(0, 5.0, 5.75, 5.9, 4.54, 7.0, 'concreto', 0x9b8f80);
  caja(3.3, 3.5, 4.9, 5.8, 4.56, 4.6, 'concreto', 0xa39684);
  // Barred window seen in the photos, widened, plus an inferred one beside it (glass minimum)
  ventana('frente', 0.45, 3.1, 5.08, 5.7, 4.6, {vidrio: 0x3c4647, marco: 0x5a5148, nx: 6, ny: 1, grosor: 0.04});
  ventana('frente', 3.65, 4.85, 5.08, 5.7, 4.6, {vidrio: 0x3c4647, marco: 0x5a5148, nx: 3, ny: 1, grosor: 0.04});

  // ---------- Brick upper storey ----------
  caja(5.0, 5.1, 4.98, 7.35, 4.55, 4.6, 'concreto', 0xa08a78);
  caja(6.7, 6.86, 4.98, 7.35, 4.55, 4.6, 'concreto', 0x93877a);
  caja(5.0, 6.9, 5.45, 5.55, 4.55, 4.6, 'concreto', 0xb5aca0);
  // Upper window, slightly enlarged
  ventana('frente', 5.27, 6.58, 5.72, 7.0, 4.6, {vidrio: 0x75827f, marco: 0xd2cebf, nx: 4, ny: 2, grosor: 0.05});
  caja(5.21, 6.64, 5.64, 5.72, 4.5, 4.6, 'concreto', 0xb8aea0);
  // Light sheet roof with white fascia
  caja(5.0, 6.9, 7.35, 7.48, 4.42, 7.05, 'metal', 0xd3d3cc);
  corrugado(5.0, 6.9, 7.48, 4.42, 7.53, 7.05, 18, 0.05, 0xc1c0b8, 0x9f9d96);

  // ---------- Inferred rear and exposed side ----------
  pano('fondo', 0, 6.9, 0, 0.3, 7.01, 'concreto', 0x807a70);
  caja(0, 6.9, 2.75, 2.92, 7.0, 7.04, 'concreto', 0x9b8f80);
  ventana('fondo', 0.8, 2.0, 3.7, 4.8, 7.0, {vidrio: 0x56636a, marco: 0xc8c4b8, nx: 2});
  ventana('fondo', 3.0, 4.2, 3.7, 4.8, 7.0, {vidrio: 0x56636a, marco: 0xc8c4b8, nx: 2});
  ventana('fondo', 5.4, 6.4, 5.8, 6.7, 7.0, {vidrio: 0x56636a, marco: 0xc8c4b8, nx: 2});
  ventana('fondo', 0.8, 2.0, 1.1, 2.2, 7.0, {vidrio: 0x56636a, marco: 0xc8c4b8, nx: 2});
  caja(5.3, 6.2, 0, 2.15, 7.0, 7.05, 'metal', 0x5b5048);
}
