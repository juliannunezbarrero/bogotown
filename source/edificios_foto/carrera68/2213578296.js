export const medidas = { ancho: 9.2, fondo: 13.1, alto: 7.3 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x7d4a38, BR2 = 0x6a3d2f, BLANCO = 0xc9c6bd, TILE = 0xbdbab0, NEGRO = 0x1b1c1e;
  const VID = 0x39424a, MARCO = 0x2b2c2e, CON = 0x8f8b83, TIZA = 0xc4c6c6;
  const X0 = 0.08, X1 = 9.12, ZB = 13.0;
  const YB0 = 2.62, YB1 = 2.88, YR = 5.55, YT = 5.88;

  // ---------- Volumes ----------
  caja(X0, X1, 0, YB0, 0.6, ZB, 'ladrillo', BR);              // ground floor
  caja(X0, X1, YB0, YB1, 0.0, ZB, 'concreto', BLANCO);        // floor slab, seen as a pale band
  caja(X0, X1, YB0 + 0.06, YB1 - 0.04, -0.08, 0.0, 'concreto', BLANCO);
  caja(X0, X1, YB1, YR, 1.25, ZB, 'ladrillo', BR);            // upper floor, main body
  caja(X0, 0.3, YB1, YR, 0, 1.25, 'ladrillo', BR);            // cheek left of the balcony
  caja(2.75, X1, YB1, YR, 0, 1.25, 'ladrillo', BR);           // windowed front
  caja(0.3, 2.75, 5.25, YR, 0, 1.25, 'ladrillo', BR);         // lintel over the balcony

  // ---------- Roof, parapets and coping ----------
  techo(X0 + 0.15, X1 - 0.15, 0.15, ZB - 0.15, YR + 0.02, 'concreto', 0x77736c);
  caja(X0, X1, YR, YT, 0, 0.16, 'ladrillo', BR);
  caja(X0, X1, YR, YT, ZB - 0.16, ZB, 'ladrillo', BR);
  caja(X0, X0 + 0.16, YR, YT, 0.16, ZB - 0.16, 'ladrillo', BR);
  caja(X1 - 0.16, X1, YR, YT, 0.16, ZB - 0.16, 'ladrillo', BR);
  caja(X0 - 0.04, X1 + 0.04, YT, YT + 0.07, -0.06, 0.2, 'concreto', BLANCO);
  caja(X0 - 0.04, X1 + 0.04, YT, YT + 0.07, ZB - 0.2, ZB + 0.04, 'concreto', CON);
  caja(X0 - 0.04, X0 + 0.2, YT, YT + 0.07, 0.2, ZB - 0.2, 'concreto', CON);
  caja(X1 - 0.2, X1 + 0.04, YT, YT + 0.07, 0.2, ZB - 0.2, 'concreto', CON);

  // Water tanks on a low plinth
  caja(6.7, 9.0, YR, 6.1, 2.6, 4.0, 'concreto', 0x77716a);
  function tanque(cx, cz, r, y0, y1, color) {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const ax = cx + r * Math.cos(a), az = cz + r * Math.sin(a);
      const bx = cx + r * Math.cos(b), bz = cz + r * Math.sin(b);
      cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], 'liso', color);
      cuad([ax, y1, az], [bx, y1, bz], [cx, y1 + 0.1, cz], [cx, y1 + 0.1, cz], 'liso', color);
    }
  }
  tanque(7.3, 3.3, 0.5, 6.08, 7.1, 0x3a3938);
  tanque(8.4, 3.3, 0.5, 6.08, 7.2, 0x232426);

  // ---------- Upper floor: recessed balcony ----------
  ventana('frente', 0.45, 1.85, 3.7, 5.1, 1.25, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 1.97, 2.68, 3.85, 5.15, 1.25, {vidrio: VID, marco: MARCO});
  caja(1.97, 2.68, YB1, 3.85, 1.2, 1.25, 'metal', 0xaeb0ad);
  baranda('frente', 0.3, 2.75, YB1, 0.06, {alto: 1.0, color: 0x222222, cada: 0.12});
  // For-sale banner tied to the balcony
  caja(0.5, 0.54, YB1, 5.25, 0.03, 0.07, 'metal', 0x222222);
  caja(1.94, 1.98, YB1, 5.25, 0.03, 0.07, 'metal', 0x222222);
  caja(0.48, 2.0, 3.92, 5.14, 0.0, 0.03, 'liso', 0xe4e0d8);
  aviso('frente', 0.48, 2.0, 4.84, 5.14, -0.015, 'OPORTUNIDAD', {fondo: 0xe4e0d8, tinta: 0xb3262e});
  aviso('frente', 0.48, 2.0, 4.34, 4.84, -0.015, 'VENDE', {fondo: 0xe4e0d8, tinta: 0xc0202c});
  aviso('frente', 0.48, 2.0, 3.92, 4.34, -0.015, '304 612 1934', {fondo: 0xe0cf3a, tinta: 0x1a1a1a});

  // ---------- Upper floor: two wide windows ----------
  ventana('frente', 3.05, 5.72, 4.07, 5.2, 0, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('frente', 6.03, 8.8, 4.07, 5.2, 0, {vidrio: VID, marco: MARCO, nx: 4});
  caja(2.75, X1, 3.96, 4.05, -0.09, 0, 'concreto', BLANCO);
  pano('frente', 3.12, 3.32, 5.0, 5.17, -0.075, 'liso', 0xc9803a);
  pano('frente', 6.15, 6.35, 5.0, 5.17, -0.075, 'liso', 0xc9803a);
  pano('frente', 8.5, 8.7, 5.0, 5.17, -0.075, 'liso', 0xd5d5d0);

  // ---------- Ground floor: pale tiled piers and three roller shutters ----------
  const ZP = 0.35;
  const pilares = [[X0, 0.33], [2.95, 3.38], [5.68, 5.96], [8.93, X1]];
  for (const [a, b] of pilares) {
    caja(a, b, 0, YB0, ZP, 0.6, 'concreto', TILE);
    for (let y = 0.2; y < 2.5; y += 0.2) {
      pano('frente', a, b, y, y + 0.018, ZP - 0.01, 'liso', 0x8f8d86);
    }
  }
  const cortinas = [[0.33, 2.95], [3.38, 5.68], [5.96, 8.93]];
  for (const [a, b] of cortinas) {
    caja(a, b, 2.3, YB0, ZP + 0.03, 0.6, 'concreto', TILE);
    for (let k = 0; k < 2; k++) {
      pano('frente', a, b, 2.38 + k * 0.12, 2.395 + k * 0.12, ZP + 0.02, 'liso', 0x8f8d86);
    }
    caja(a, b, 0, 2.3, 0.54, 0.6, 'metal', NEGRO);
    for (let y = 0.12; y < 2.28; y += 0.12) {
      pano('frente', a, b, y, y + 0.02, 0.53, 'metal', 0x34363a);
    }
    caja(a, b, 0, 0.07, 0.5, 0.54, 'metal', 0x55565a);
  }

  // ---------- Graffiti ----------
  // Front strokes use the pixel coordinates of the frontal photo
  function trazo(pts, w, color, z) {
    for (let i = 0; i < pts.length - 1; i++) {
      const ax = (pts[i][0] - 12) / 37.3, ay = (785 - pts[i][1]) / 37.3 + 0.03;
      const bx = (pts[i + 1][0] - 12) / 37.3, by = (785 - pts[i + 1][1]) / 37.3 + 0.03;
      const dx = bx - ax, dy = by - ay, L = Math.sqrt(dx * dx + dy * dy) || 1;
      const ux = dx / L * w * 0.3, uy = dy / L * w * 0.3;
      const nx = -dy / L * w / 2, ny = dx / L * w / 2;
      cuad([ax - ux + nx, ay - uy + ny, z], [ax - ux - nx, ay - uy - ny, z],
           [bx + ux - nx, by + uy - ny, z], [bx + ux + nx, by + uy + ny, z], 'liso', color);
    }
  }
  function letra(pts, w) {
    trazo(pts, w, TIZA, 0.515);
    trazo(pts, w * 0.16, 0x55585a, 0.505);
  }
  // Left shutter: bubble lettering
  letra([[30, 722], [54, 716]], 0.24);
  letra([[43, 720], [40, 748], [46, 764]], 0.26);
  letra([[66, 722], [57, 738], [60, 762], [70, 764]], 0.2);
  letra([[59, 742], [69, 740]], 0.16);
  letra([[74, 764], [77, 722], [84, 744], [91, 720], [93, 762]], 0.18);
  letra([[108, 716], [99, 730], [100, 758], [109, 760]], 0.17);
  letra([[101, 739], [108, 737]], 0.14);
  letra([[112, 762], [113, 718], [119, 728], [114, 742], [119, 760]], 0.15);
  // Middle shutter: cartoon face
  trazo([[160, 735], [168, 716], [184, 710], [198, 722], [204, 742], [198, 760], [182, 769], [166, 762], [159, 748], [160, 735]], 0.09, TIZA, 0.51);
  trazo([[160, 738], [180, 731], [203, 738]], 0.1, TIZA, 0.505);
  trazo([[168, 735], [176, 716], [188, 732], [194, 720]], 0.06, TIZA, 0.505);
  trazo([[168, 744], [177, 741], [178, 748], [168, 748]], 0.09, TIZA, 0.505);
  trazo([[186, 747], [187, 741], [197, 743], [196, 749]], 0.09, TIZA, 0.505);
  trazo([[166, 755], [180, 762], [197, 753]], 0.12, TIZA, 0.505);
  trazo([[146, 712], [150, 709], [153, 715]], 0.04, TIZA, 0.51);
  trazo([[145, 736], [145, 746], [150, 740], [150, 752]], 0.035, TIZA, 0.51);
  trazo([[200, 718], [205, 718], [201, 725], [207, 725]], 0.04, TIZA, 0.51);
  trazo([[194, 773], [203, 769], [208, 775], [220, 773]], 0.06, TIZA, 0.51);
  // Right shutter: angular lettering
  letra([[243, 712], [257, 760], [272, 714]], 0.28);
  letra([[299, 716], [280, 722], [280, 737], [297, 744], [295, 760], [277, 766]], 0.25);
  letra([[308, 712], [307, 766]], 0.27);
  letra([[333, 714], [311, 740], [336, 766]], 0.25);
  trazo([[242, 768], [262, 774], [288, 779], [306, 773], [338, 775]], 0.07, TIZA, 0.51);
  // Red tag on the third pier
  trazo([[231, 752], [227, 754], [231, 759], [227, 762]], 0.04, 0xa8483f, ZP - 0.02);
  trazo([[227, 766], [227, 774], [231, 766], [231, 775]], 0.04, 0xa8483f, ZP - 0.02);

  // ---------- Left side ----------
  ventana('izq', 6.9, 9.55, 4.1, 5.2, X0, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('izq', 9.95, 12.6, 4.1, 5.2, X0, {vidrio: VID, marco: MARCO, nx: 3});
  caja(0.01, X0, 3.98, 4.07, 6.7, 12.8, 'concreto', BLANCO);
  pano('izq', 0.6, 6.4, 0, 2.55, X0 - 0.01, 'liso', 0xa18a78);
  pano('izq', 6.9, 9.3, 0, 2.3, X0 - 0.015, 'metal', 0x2c2b2a);
  ventana('izq', 9.95, 12.4, 1.1, 2.25, X0, {vidrio: VID, marco: MARCO, nx: 3});

  function trazoLado(pts, w, color, x) {
    for (let i = 0; i < pts.length - 1; i++) {
      const az = pts[i][0], ay = pts[i][1], bz = pts[i + 1][0], by = pts[i + 1][1];
      const dz = bz - az, dy = by - ay, L = Math.sqrt(dz * dz + dy * dy) || 1;
      const uz = dz / L * w * 0.3, uy = dy / L * w * 0.3;
      const nz = -dy / L * w / 2, ny = dz / L * w / 2;
      cuad([x, ay - uy + ny, az - uz + nz], [x, ay - uy - ny, az - uz - nz],
           [x, by + uy - ny, bz + uz - nz], [x, by + uy + ny, bz + uz + nz], 'liso', color);
    }
  }
  // Large blue piece at street level
  const AZUL = 0x2f5fa8, CEL = 0x9fb9d2;
  cuad([0.055, 0.5, 5.7], [0.055, 0.3, 1.2], [0.055, 2.2, 0.9], [0.055, 2.35, 5.4], 'liso', AZUL);
  cuad([0.055, 0.8, 6.1], [0.055, 0.5, 5.5], [0.055, 2.3, 5.4], [0.055, 1.9, 6.0], 'liso', AZUL);
  trazoLado([[5.6, 0.75], [5.5, 2.0], [4.75, 1.75], [4.8, 0.9], [5.55, 0.75]], 0.17, CEL, 0.04);
  trazoLado([[3.6, 2.0], [4.35, 1.75], [4.3, 0.85], [3.55, 0.7]], 0.17, CEL, 0.04);
  trazoLado([[4.25, 1.35], [3.65, 1.3]], 0.14, CEL, 0.04);
  trazoLado([[3.2, 0.65], [3.15, 1.95], [2.5, 1.7], [3.1, 1.25]], 0.17, CEL, 0.04);
  trazoLado([[1.3, 1.95], [2.1, 1.75], [2.0, 1.25], [1.35, 1.15], [1.4, 0.65], [2.2, 0.6]], 0.17, CEL, 0.04);
  // Pale scrawl on the brick above
  let garabato = [];
  for (let i = 0; i <= 12; i++) {
    garabato.push([5.0 - i * 0.24, i % 2 === 0 ? 3.05 : 3.65 + 0.12 * (i % 3)]);
  }
  trazoLado(garabato, 0.08, 0xa99a93, 0.055);
  trazoLado([[5.1, 3.08], [2.0, 3.12]], 0.06, 0xa99a93, 0.055);

  // ---------- Right side: blank party wall with exposed slab ----------
  pano('der', 0.7, 12.9, 0, 2.55, X1 + 0.01, 'ladrillo', BR2);

  // ---------- Back (inferred) ----------
  rejilla(0.7, 8.5, 3.85, 5.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 1.0, 3.0, 1.0, 2.2, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 6.2, 8.2, 1.0, 2.2, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  caja(4.1, 5.1, 0, 2.15, ZB, ZB + 0.05, 'metal', 0x4a4a48);
}
