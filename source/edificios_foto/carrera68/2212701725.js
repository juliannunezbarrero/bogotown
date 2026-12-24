export const medidas = { ancho: 8.0, fondo: 20.8, alto: 5.7 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa9573f, CONC = 0x8b8578, CONCD = 0x625e55, STEEL = 0x6d7274;
  const X0 = 2.4, X1 = 8.0, ZF = 0.2;

  // ---------- Yard slab and perimeter walls ----------
  caja(X0, X1, 0, 0.1, ZF, 12.4, 'concreto', 0x77736a);
  caja(X0, X1, 0, 3.0, ZF, 0.42, 'ladrillo', BRICK);
  caja(X0, X1, 0, 0.22, ZF - 0.02, 0.44, 'concreto', 0x77736a);
  caja(X0, X1, 3.0, 3.22, ZF - 0.07, 0.49, 'concreto', CONC);
  pano('frente', X0, X1, 3.0, 3.07, ZF - 0.075, 'concreto', CONCD);
  caja(X0, X0 + 0.18, 0, 2.6, 0.42, 12.3, 'ladrillo', BRICK);
  caja(X1 - 0.18, X1, 0, 2.6, 0.42, 12.3, 'ladrillo', BRICK);
  caja(X0, X0 + 0.2, 2.6, 2.7, 0.42, 12.3, 'concreto', CONC);
  caja(X1 - 0.2, X1, 2.6, 2.7, 0.42, 12.3, 'concreto', CONC);

  // Concrete columns in the brick wall
  caja(2.47, 2.75, 0, 3.0, ZF - 0.02, 0.45, 'concreto', CONC);
  caja(5.14, 5.4, 0, 3.0, ZF - 0.02, 0.45, 'concreto', CONC);

  // ---------- Graffiti, traced in photo 1 pixels ----------
  const gx = px => Math.min(X1, Math.max(X0, X0 + (px - 96) / 80));
  const gy = py => (857 - py) / 66.7;
  const g = (q, color, layer) => {
    const z = ZF - 0.024 - layer * 0.006;
    const P = q.map(a => [gx(a[0]), gy(a[1]), z]);
    cuad(P[0], P[1], P[2], P[3], 'liso', color);
  };
  const letra = (q, color) => {
    const cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4;
    const cy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
    const big = q.map(a => {
      const dx = a[0] - cx, dy = a[1] - cy;
      const d = Math.sqrt(dx * dx + dy * dy) || 1;
      return [a[0] + dx / d * 5, a[1] + dy / d * 5];
    });
    g(big, 0x1c1f20, 1);
    g(q, color, 2);
  };
  const W = 0xc3c0b9, GR = 0x23694b, TAN = 0xb58f55, BLK = 0x1b1c1e;

  // Left white piece with green shadow
  g([[126, 705], [150, 725], [160, 795], [122, 765]], GR, 0);
  g([[200, 735], [262, 728], [285, 770], [190, 800]], GR, 0);
  letra([[133, 708], [215, 712], [205, 728], [148, 730]], W);
  letra([[137, 734], [178, 732], [184, 778], [150, 772]], W);
  letra([[205, 700], [232, 694], [290, 752], [268, 764]], W);
  letra([[186, 757], [262, 742], [270, 758], [180, 792]], W);
  letra([[196, 730], [228, 732], [222, 750], [192, 752]], W);
  g([[178, 738], [194, 736], [196, 762], [180, 764]], 0x8a5a3c, 3);

  // Right white piece
  g([[378, 740], [430, 690], [470, 700], [400, 790]], BLK, 0);
  g([[450, 740], [520, 700], [544, 780], [470, 790]], GR, 0);
  letra([[398, 696], [440, 686], [450, 698], [405, 716]], W);
  letra([[404, 712], [424, 706], [400, 762], [376, 766]], W);
  letra([[430, 704], [464, 702], [444, 730], [418, 730]], W);
  letra([[408, 738], [446, 736], [462, 776], [440, 786]], W);
  letra([[392, 766], [436, 752], [430, 774], [386, 784]], W);
  letra([[468, 706], [506, 686], [544, 708], [544, 724]], W);
  letra([[474, 716], [496, 712], [484, 768], [460, 764]], W);
  letra([[482, 764], [540, 742], [544, 762], [500, 806]], W);
  letra([[504, 722], [538, 728], [530, 742], [498, 742]], W);
  g([[446, 712], [454, 710], [442, 724], [434, 724]], GR, 3);
  g([[508, 748], [530, 742], [520, 756], [500, 762]], GR, 3);

  // Duck character with cap
  g([[302, 696], [346, 694], [364, 740], [296, 744]], BLK, 1);
  g([[352, 716], [378, 712], [362, 742], [350, 742]], W, 1);
  letra([[286, 708], [338, 694], [342, 712], [292, 728]], 0xa98a5c);
  letra([[300, 688], [326, 679], [340, 694], [292, 706]], TAN);
  g([[294, 713], [318, 706], [320, 715], [297, 722]], 0xd8d0bc, 3);
  letra([[318, 740], [352, 730], [358, 756], [316, 768]], TAN);
  letra([[270, 768], [326, 742], [350, 762], [264, 784]], TAN);
  g([[276, 772], [340, 756], [340, 760], [276, 777]], 0x4a3420, 3);
  g([[326, 714], [340, 712], [342, 728], [328, 731]], 0xe2dfd6, 3);
  g([[333, 719], [338, 718], [339, 726], [334, 727]], BLK, 4);
  g([[338, 774], [382, 765], [376, 780], [334, 788]], 0x35805a, 2);

  // Small tags
  for (let i = 0; i < 4; i++) {
    g([[152 + i * 5, 693], [154 + i * 5, 693], [155 + i * 5, 700], [153 + i * 5, 700]], 0x33251f, 0);
    g([[358 + i * 5, 685], [360 + i * 5, 685], [361 + i * 5, 692], [359 + i * 5, 692]], 0x33251f, 0);
  }

  // ---------- Fence on top of the wall ----------
  const YB = 3.22, YT = 4.75, ZP = 0.3;
  const poste = (x, r) => caja(x - r, x + r, YB - 0.05, YT, ZP - r, ZP + r, 'metal', STEEL);
  const mayores = [2.46, 4.26, 6.39, 7.94];
  for (const x of mayores) {
    poste(x, 0.05);
    // arm leaning towards the street
    cuad([x - 0.04, YT - 0.03, ZP], [x + 0.04, YT - 0.03, ZP], [x + 0.04, 5.2, 0.06], [x - 0.04, 5.2, 0.06], 'metal', 0x4c5153);
    cuad([x, YT - 0.05, ZP - 0.04], [x, YT - 0.05, ZP + 0.04], [x, 5.2, 0.1], [x, 5.2, 0.04], 'metal', 0x4c5153);
  }
  for (const x of [3.32, 5.33, 7.3]) poste(x, 0.025);
  caja(X0, X1, YT - 0.05, YT, ZP - 0.025, ZP + 0.025, 'metal', STEEL);
  caja(X0, X1, YB + 0.03, YB + 0.07, ZP - 0.02, ZP + 0.02, 'metal', STEEL);

  // Chain-link mesh: clipped diagonal wires
  const H = YT - YB, paso = 0.15, t = 0.012;
  for (let s = X0 - H + paso; s < X1; s += paso) {
    const a = Math.max(X0, s), b = Math.min(X1 - t, s + H);
    if (b - a < 0.05) continue;
    const ya = YB + (a - s), yb = YB + (b - s);
    cuad([a, ya, ZP], [a + t, ya, ZP], [b + t, yb, ZP], [b, yb, ZP], 'metal', 0x7b8082);
    const yc = YT - (a - s), yd = YT - (b - s);
    cuad([a, yc, ZP], [a + t, yc, ZP], [b + t, yd, ZP], [b, yd, ZP], 'metal', 0x7b8082);
  }

  // Razor wire coil and its support wires
  const R = 0.2, CY = 4.96, CZ = 0.21, SEG = 10, vueltas = 27, avance = 5.5 / vueltas;
  const hel = k => {
    const a = k / SEG * Math.PI * 2;
    return [X0 + 0.04 + k / SEG * avance, CY + R * Math.sin(a), CZ + R * Math.cos(a)];
  };
  for (let k = 0; k < SEG * vueltas; k++) {
    const p = hel(k), q = hel(k + 1);
    cuad(p, [p[0] + 0.014, p[1], p[2]], [q[0] + 0.014, q[1], q[2]], q, 'metal', 0x8d9294);
  }
  caja(X0, X1, 4.955, 4.967, 0.19, 0.202, 'metal', STEEL);
  caja(X0, X1, 5.14, 5.152, 0.085, 0.097, 'metal', STEEL);

  // ---------- Gabled shed at the back of the lot ----------
  const A = 0.3, B = 7.9, Z0 = 12.4, Z1 = 20.55, YE = 4.3, YR = 5.6, XR = 3.7;
  const MURO = 0x85888a;
  caja(A, B, 0, YE, Z0, Z1, 'liso', MURO);
  for (const z of [Z0 - 0.01, Z1 + 0.01]) {
    cuad([A, 0, z], [XR, 0, z], [XR, YR, z], [A, YE, z], 'liso', MURO);
    cuad([XR, 0, z], [B, 0, z], [B, YE, z], [XR, YR, z], 'liso', MURO);
  }
  const alturaTecho = x => x < XR
    ? YE + (YR - YE) * (x - A) / (XR - A)
    : YE + (YR - YE) * (B - x) / (B - XR);
  // Cladding joints on the gables
  for (let x = A + 0.4; x < B - 0.1; x += 0.4) {
    pano('frente', x, x + 0.025, 3.1, alturaTecho(x) - 0.04, Z0 - 0.02, 'liso', 0x73777a);
    pano('fondo', x, x + 0.025, 0.4, alturaTecho(x) - 0.04, Z1 + 0.02, 'liso', 0x73777a);
  }
  // Concrete plinth
  caja(A - 0.03, B + 0.03, 0, 0.4, Z0 - 0.04, Z1 + 0.04, 'concreto', CONC);

  // Roof slopes, fascias and corrugation
  const RA = 0.2, RB = 8.0, RZ0 = 12.25, RZ1 = 20.65, EY = 4.29, RY = 5.65;
  const TEJA = 0x8e8a80;
  cuad([RA, EY, RZ0], [XR, RY, RZ0], [XR, RY, RZ1], [RA, EY, RZ1], 'metal', TEJA);
  cuad([XR, RY, RZ0], [RB, EY, RZ0], [RB, EY, RZ1], [XR, RY, RZ1], 'metal', TEJA);
  for (const z of [RZ0, RZ1]) {
    cuad([RA, EY - 0.12, z], [XR, RY - 0.12, z], [XR, RY, z], [RA, EY, z], 'liso', 0xaaa69b);
    cuad([XR, RY - 0.12, z], [RB, EY - 0.12, z], [RB, EY, z], [XR, RY, z], 'liso', 0xaaa69b);
  }
  for (let z = RZ0 + 0.3; z < RZ1 - 0.15; z += 0.4) {
    cuad([RA, EY + 0.015, z], [XR, RY + 0.015, z], [XR, RY + 0.015, z + 0.1], [RA, EY + 0.015, z + 0.1], 'metal', 0x77736a);
    cuad([XR, RY + 0.015, z], [RB, EY + 0.015, z], [RB, EY + 0.015, z + 0.1], [XR, RY + 0.015, z + 0.1], 'metal', 0x77736a);
  }
  caja(XR - 0.14, XR + 0.14, 5.58, 5.7, RZ0, RZ1, 'metal', 0x9b978c);
  // Eaves gutters
  caja(RA, A + 0.02, 4.15, 4.28, RZ0, RZ1, 'metal', STEEL);
  caja(B - 0.02, RB, 4.15, 4.28, RZ0, RZ1, 'metal', STEEL);

  // Inferred openings, concealed from the street by the perimeter wall
  rejilla(4.7, 7.7, 1.1, 2.9, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, Z0 - 0.02, {vidrio: 0x53636b, marco: 0x4c5153, nx: 3, ny: 2});
  }, {margenX: 0.12, margenY: 0.05});
  ventana('frente', 0.6, 2.2, 1.1, 2.9, Z0 - 0.02, {vidrio: 0x53636b, marco: 0x4c5153, nx: 3, ny: 2});
  caja(2.75, 4.45, 0.1, 2.9, Z0 - 0.08, Z0, 'metal', 0x596064);
  for (let y = 0.4; y < 2.8; y += 0.3) {
    pano('frente', 2.8, 4.4, y, y + 0.03, Z0 - 0.085, 'metal', 0x43494c);
  }
  rejilla(0.8, 7.4, 2.7, 3.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1 + 0.02, {vidrio: 0x53636b, marco: 0x4c5153, nx: 2});
  }, {margenX: 0.25, margenY: 0.05});
}
