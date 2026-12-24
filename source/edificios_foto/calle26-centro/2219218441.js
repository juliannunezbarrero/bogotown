export const medidas = { ancho: 11.7, fondo: 6.2, alto: 5.14 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.7;
  const BLANCO = 0xe8e8e4, CREMA = 0xe6e0d2, MADERA = 0x5a4030;

  // ---------- ground slab, tying wall and house together ----------
  caja(0, W, 0, 0.06, 0, 6.2, 'concreto', 0x9a9489);

  // ---------- street wall ----------
  caja(0, W, 0, 3.0, 0, 0.25, 'concreto', BLANCO);
  pano('frente', 0, W, 2.72, 3.0, -0.006, 'ladrillo', 0xe4e2dd);
  caja(0, W, 2.98, 3.07, -0.05, 0.3, 'ladrillo', 0x7d6054);
  caja(0, W, 3.07, 3.17, -0.09, 0.33, 'ladrillo', 0x94776a);
  for (let i = 1; i < 48; i++) {
    const x = i * W / 48;
    pano('frente', x - 0.008, x + 0.008, 3.07, 3.17, -0.094, 'liso', 0x5f4a42);
  }
  // side returns joining the wall and the house
  caja(0, 0.2, 0, 3.0, 0.25, 1.65, 'concreto', BLANCO);
  caja(W - 0.2, W, 0, 3.0, 0.25, 1.65, 'concreto', BLANCO);

  // wire fence above the coping
  for (let i = 0; i <= 5; i++) {
    const x = 0.1 + i * (W - 0.2) / 5;
    caja(x - 0.015, x + 0.015, 3.15, 3.95, 0.11, 0.14, 'metal', 0x4a4a4a);
  }
  for (let k = 0; k < 5; k++) {
    const y = 3.3 + k * 0.15;
    caja(0.1, W - 0.1, y, y + 0.007, 0.121, 0.128, 'metal', 0x55565a);
  }

  // ---------- graffiti (coordinates traced from the photo) ----------
  const X = px => Math.max(0.01, Math.min(W - 0.01, (px + 45) * 0.01493));
  const Y = py => Math.max(0.03, Math.min(2.96, 2.85 - (py - 668) * 0.01647));
  const poly = (a, b, c, d, z, col) => cuad(
    [X(a[0]), Y(a[1]), z], [X(b[0]), Y(b[1]), z],
    [X(c[0]), Y(c[1]), z], [X(d[0]), Y(d[1]), z], 'liso', col);
  const trazo = (x0, y0, x1, y1, w, z, col) => {
    const dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / L * w / 2, ny = dx / L * w / 2;
    const ex = dx / L * w * 0.3, ey = dy / L * w * 0.3;
    poly([x0 - ex + nx, y0 - ey + ny], [x1 + ex + nx, y1 + ey + ny],
         [x1 + ex - nx, y1 + ey - ny], [x0 - ex - nx, y0 - ey - ny], z, col);
  };
  const lazo = (pts, w, z, col) => {
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      trazo(a[0], a[1], b[0], b[1], w, z, col);
    }
  };
  const elipse = (cx, cy, rx, ry, w, z, col) => {
    const p = [];
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5;
      p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    lazo(p, w, z, col);
  };
  const disco = (cx, cy, rx, ry, z, col) => {
    const n = 12, P = i => {
      const a = i * 2 * Math.PI / n;
      return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
    };
    for (let i = 0; i < n / 2 - 1; i++) poly(P(i), P(i + 1), P(n - 2 - i), P(n - 1 - i), z, col);
  };

  // left piece: KRONE
  const krone = [
    [-28, 692, -30, 802], [-22, 750, 8, 692], [-20, 745, 14, 802],
    [40, 692, 32, 802], [42, 697, 74, 702], [74, 702, 70, 736], [70, 736, 42, 746], [50, 746, 84, 796],
    [102, 702, 130, 697], [130, 697, 142, 768], [142, 768, 112, 794], [112, 794, 94, 770], [94, 770, 102, 702],
    [160, 692, 164, 806], [164, 697, 196, 792], [196, 792, 204, 692],
    [228, 702, 230, 800], [228, 702, 282, 696], [232, 750, 286, 736], [232, 796, 304, 812], [284, 742, 304, 806]
  ];
  for (const s of krone) trazo(s[0] + 5, s[1] + 7, s[2] + 5, s[3] + 7, 38, -0.010, 0xc3d3df);
  for (const s of krone) trazo(s[0] + 2, s[1] + 3, s[2] + 2, s[3] + 3, 32, -0.014, 0xf6f6f6);
  for (const s of krone) trazo(s[0], s[1], s[2], s[3], 25, -0.018, 0x17171d);
  for (const s of krone) trazo(s[0], s[1], s[2], s[3], 15, -0.022, 0x35365a);
  for (const s of krone) {
    const mx = (s[0] + s[2]) / 2, my = (s[1] + s[3]) / 2;
    trazo(s[0], s[1], mx, my, 5, -0.026, 0x5d6190);
  }
  // arrow inside the O
  trazo(118, 770, 118, 735, 6, -0.030, 0x24253a);
  poly([108, 738], [118, 720], [118, 720.5], [128, 738], -0.030, 0x24253a);
  aviso('frente', X(56), X(101), Y(804), Y(782), -0.034, 'KRANE', { fondo: 0x1d1d26, tinta: 0xffffff });

  // small tag and plaques
  const tag = [[292, 688], [300, 696], [303, 684], [309, 697], [314, 686], [318, 695]];
  for (let i = 0; i < tag.length - 1; i++)
    trazo(tag[i][0], tag[i][1], tag[i + 1][0], tag[i + 1][1], 2, -0.032, 0x4b4a86);
  poly([309, 707], [322, 707], [322, 712], [309, 712], -0.032, 0x3a3d42);
  poly([309, 718], [322, 718], [322, 724], [309, 724], -0.032, 0x3a3d42);

  // cat character, blue line work
  const AZ = 0x4a78ad, AZC = 0xa9c6dc;
  poly([330, 706], [410, 700], [414, 738], [330, 738], -0.030, 0xf1f5f7);
  poly([330, 738], [414, 738], [388, 762], [346, 758], -0.030, 0xf1f5f7);
  poly([392, 742], [414, 726], [412, 742], [392, 757], -0.032, 0xbfe0dc);
  lazo([[324, 678], [345, 688], [370, 678], [395, 685], [419, 671], [413, 705], [419, 735],
        [396, 756], [368, 768], [345, 757], [326, 736], [331, 706]], 3.5, -0.036, AZ);
  trazo(330, 684, 338, 696, 2, -0.036, AZC);
  trazo(412, 680, 403, 694, 2, -0.036, AZC);
  elipse(366, 697, 5, 8, 2.5, -0.036, AZ);
  elipse(347, 719, 10, 12, 2.5, -0.036, AZ);
  elipse(383, 716, 11, 14, 2.5, -0.036, AZ);
  trazo(337, 717, 357, 719, 3, -0.038, AZ);
  trazo(372, 712, 394, 710, 3, -0.038, AZ);
  disco(349, 724, 4, 5, -0.040, 0x35608f);
  disco(381, 721, 4, 6, -0.040, 0x35608f);
  disco(363, 734, 6, 4, -0.040, 0x35608f);
  elipse(354, 744, 10, 7, 2.2, -0.038, AZ);
  elipse(374, 743, 11, 7, 2.2, -0.038, AZ);
  trazo(350, 755, 380, 753, 2.5, -0.038, AZ);
  trazo(348, 770, 386, 768, 5, -0.036, AZ);
  trazo(346, 772, 340, 790, 3, -0.036, AZ);
  trazo(386, 768, 410, 838, 3, -0.036, AZ);
  trazo(340, 806, 326, 838, 3, -0.036, AZ);
  trazo(386, 768, 408, 760, 3, -0.036, AZ);
  trazo(408, 760, 418, 826, 3, -0.036, AZ);
  trazo(345, 806, 384, 800, 3, -0.036, AZ);
  trazo(352, 812, 396, 836, 3, -0.036, AZC);
  poly([306, 778], [342, 776], [344, 803], [309, 805], -0.034, 0xdfe9f1);
  lazo([[306, 778], [342, 776], [344, 803], [309, 805]], 3, -0.038, AZ);
  for (let i = 0; i < 4; i++) elipse(312 + i * 9, 793, 4, 7, 2, -0.040, 0x35608f);
  trazo(342, 784, 362, 782, 3, -0.038, AZ);
  trazo(344, 800, 364, 798, 3, -0.038, AZ);

  // right piece: ochre background, black / grey / blue letters
  poly([448, 688], [650, 686], [648, 824], [505, 800], -0.010, 0xa8925c);
  poly([448, 688], [505, 800], [505, 800.5], [450, 765], -0.010, 0xa8925c);
  poly([650, 686], [736, 688], [736, 815], [648, 824], -0.010, 0xb9bcc0);
  const der = [
    [510, 700, 470, 704], [470, 704, 476, 736], [476, 736, 514, 756], [514, 756, 506, 786], [506, 786, 456, 768],
    [536, 700, 530, 800], [536, 700, 562, 696], [534, 746, 558, 742], [532, 798, 562, 806],
    [578, 702, 602, 730], [602, 730, 596, 790], [596, 790, 576, 806], [576, 806, 562, 780], [562, 770, 566, 712],
    [626, 700, 620, 806], [628, 702, 654, 790], [654, 790, 664, 696],
    [688, 700, 684, 806], [692, 752, 728, 700], [694, 748, 730, 800]
  ];
  for (const s of der) trazo(s[0] + 3, s[1] + 4, s[2] + 3, s[3] + 4, 27, -0.014, 0xe9e6dc);
  for (const s of der) trazo(s[0], s[1], s[2], s[3], 23, -0.018, 0x1b1d20);
  for (const s of der) trazo(s[0], s[1], s[2], s[3], 11, -0.022, 0x4a5157);
  for (const s of der) {
    const mx = (s[0] + s[2]) / 2, my = (s[1] + s[3]) / 2;
    trazo(mx, my, s[2], s[3], 5, -0.026, 0x4f7ea8);
  }
  // orange face in the O
  disco(580, 742, 15, 27, -0.030, 0xc98f55);
  disco(575, 732, 4, 6, -0.034, 0xf5f2ea);
  disco(586, 732, 4, 6, -0.034, 0xf5f2ea);
  disco(576, 733, 2, 3, -0.038, 0x1b1d20);
  disco(585, 733, 2, 3, -0.038, 0x1b1d20);
  trazo(573, 752, 588, 751, 3, -0.034, 0x3a2418);
  for (let i = 0; i < 4; i++) {
    trazo(568 + i * 7, 788, 568 + i * 7, 804 + (i % 2) * 8, 4, -0.034, 0x4f86b8);
    trazo(569 + i * 7, 696, 569 + i * 7, 706 + (i % 2) * 5, 4, -0.034, 0x6ea3cc);
  }
  // white sparkles
  for (const c of [[554, 775], [620, 776], [684, 748]]) {
    trazo(c[0] - 7, c[1], c[0] + 7, c[1], 1.8, -0.036, 0xffffff);
    trazo(c[0], c[1] - 8, c[0], c[1] + 8, 1.8, -0.036, 0xffffff);
  }
  // lower white signature
  poly([462, 789], [502, 794], [500, 808], [462, 803], -0.030, 0x24272b);
  for (let i = 0; i < 7; i++)
    trazo(466 + i * 5, i % 2 ? 794 : 801, 471 + i * 5, i % 2 ? 802 : 796, 2, -0.034, 0xffffff);
  // turquoise paint traces at the foot
  for (let i = 0; i < 9; i++)
    trazo(-35 + i * 38, 826 + (i % 3) * 2, -12 + i * 38, 823 + (i % 2) * 5, 2.5, -0.008, 0xa8d3cf);

  // ---------- low house behind the wall ----------
  const HX0 = 0.2, HX1 = W - 0.2, HZ0 = 1.6, HZ1 = 5.9;
  caja(HX0, HX1, 0, 3.48, HZ0, HZ1, 'concreto', CREMA);
  pano('frente', HX0, HX1, 0.06, 0.5, HZ0 - 0.008, 'liso', 0x8a6552);
  pano('fondo', HX0, HX1, 0.06, 0.5, HZ1 + 0.008, 'liso', 0x8a6552);

  const vent = { vidrio: 0x3a4a55, marco: MADERA, nx: 3, ny: 2 };
  for (const x of [0.8, 3.0, 6.75, 9.0]) {
    ventana('frente', x, x + 1.8, 0.85, 2.6, HZ0, vent);
    caja(x - 0.08, x + 1.88, 0.75, 0.84, HZ0 - 0.1, HZ0 + 0.02, 'ladrillo', 0x9a5a42);
  }
  caja(5.3, 6.3, 0.06, 2.45, HZ0 - 0.05, HZ0 + 0.02, 'liso', MADERA);
  ventana('frente', 5.3, 6.3, 2.45, 2.85, HZ0, { vidrio: 0x3a4a55, marco: MADERA, nx: 2 });
  for (const x of [1.2, 4.0, 6.5, 9.2])
    ventana('fondo', x, x + 1.3, 1.0, 2.4, HZ1, { vidrio: 0x3a4a55, marco: MADERA, nx: 2, ny: 2 });

  // ---------- clay tile roof ----------
  const RX0 = 0.05, RX1 = W - 0.05, HIP = 1.0;
  const YE = 3.3, YR = 5.0, ZF = 1.3, ZB = 6.18, ZM = 3.74;
  const yT = t => YE + (YR - YE) * t;
  const zT = (t, atras) => atras ? ZB + (ZM - ZB) * t : ZF + (ZM - ZF) * t;
  const SOMBRA = 0x6b3d2c;
  cuad([RX0, YE, ZF], [RX1, YE, ZF], [RX1, YR, ZM], [RX0 + HIP, YR, ZM], 'liso', SOMBRA);
  cuad([RX0, YE, ZB], [RX1, YE, ZB], [RX1, YR, ZM], [RX0 + HIP, YR, ZM], 'liso', SOMBRA);
  cuad([RX0, YE, ZF], [RX0, YE, ZB], [RX0 + HIP, YR, ZM + 0.02], [RX0 + HIP, YR, ZM - 0.02], 'liso', 0x9c5a40);
  // right gable
  cuad([HX1, 3.46, HZ0], [HX1, 3.46, HZ1], [HX1, 4.98, ZM + 0.02], [HX1, 4.98, ZM - 0.02], 'concreto', CREMA);
  // timber eaves
  caja(HX0, HX1, 3.2, 3.3, ZF + 0.03, HZ0 + 0.02, 'liso', MADERA);
  caja(HX0, HX1, 3.2, 3.3, HZ1 - 0.02, ZB - 0.03, 'liso', MADERA);

  const TEJA = [0xa8593f, 0xb56a4a, 0x96503a, 0xbd7a58, 0x8b5542, 0xa96f55, 0x9a8068, 0xb0614a];
  const NC = 40, paso = (RX1 - RX0) / NC;
  const hileras = (atras, filas) => {
    for (let i = 0; i < NC; i++) {
      const a = RX0 + i * paso + paso * 0.1, b = a + paso * 0.8;
      const lim = Math.min(1, (a - RX0) / HIP);
      for (let j = 0; j < filas; j++) {
        const t0 = j / filas, t1 = Math.min(lim, (j + 1) / filas);
        if (t1 - t0 < 0.02) continue;
        const col = TEJA[(i * 5 + j * 3 + ((i * j) % 7)) % TEJA.length];
        const y0 = yT(t0), y1 = yT(t1), z0 = zT(t0, atras), z1 = zT(t1, atras);
        const h0 = 0.095, h1 = 0.065;
        const m0 = a + paso * 0.25, m1 = b - paso * 0.25;
        cuad([a, y0, z0], [m0, y0 + h0, z0], [m0, y1 + h1, z1], [a, y1, z1], 'liso', col);
        cuad([m0, y0 + h0, z0], [m1, y0 + h0, z0], [m1, y1 + h1, z1], [m0, y1 + h1, z1], 'liso', col);
        cuad([m1, y0 + h0, z0], [b, y0, z0], [b, y1, z1], [m1, y1 + h1, z1], 'liso', col);
        if (j === 0) cuad([a, y0, z0], [b, y0, z0], [m1, y0 + h0, z0], [m0, y0 + h0, z0], 'liso', 0x4a2c22);
      }
    }
  };
  hileras(false, 8);
  hileras(true, 4);

  // ridge caps
  for (let i = 0; i < 27; i++) {
    const x0 = RX0 + HIP - 0.05, L = (RX1 - x0) / 27;
    caja(x0 + i * L, x0 + (i + 1) * L, 4.93, i % 2 ? 5.14 : 5.12, ZM - 0.11, ZM + 0.11, 'liso', TEJA[(i * 3) % TEJA.length]);
  }
  // hip caps on the left end
  for (const z of [ZF, ZB]) {
    cuad([RX0, YE + 0.06, z], [RX0 + 0.2, YE + 0.08, z],
         [RX0 + HIP + 0.1, YR + 0.08, ZM], [RX0 + HIP - 0.08, YR + 0.06, ZM], 'liso', 0xb0694c);
  }
  // right verge, pale mortar edge
  for (const z of [ZF, ZB]) {
    cuad([RX1, YE - 0.08, z], [RX1, YE + 0.08, z], [RX1, YR + 0.08, ZM], [RX1, YR - 0.08, ZM], 'liso', 0xa08a78);
  }
}
