export const medidas = { ancho: 10.7, fondo: 8.3, alto: 8.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LX = z => 1.2 * z / 8.3;            // oblique left lot line
  // vertical prism on a 4-point plan; col may be an array (one per side)
  function prisma(p, y0, y1, mat, col, top){
    for (let i = 0; i < 4; i++){
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, Array.isArray(col) ? col[i] : col);
    }
    const c = top === undefined ? (Array.isArray(col) ? col[0] : col) : top;
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], mat, c);
    cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], mat, c);
  }
  // box parallel to the oblique left facade, d = distance inward from the lot line
  const obl = (z0, z1, y0, y1, d0, d1, mat, col) =>
    prisma([[LX(z0) + d0, z0], [LX(z0) + d1, z0], [LX(z1) + d1, z1], [LX(z1) + d0, z1]], y0, y1, mat, col);
  const qi = (z0, z1, y0, y1, d, mat, col) =>
    cuad([LX(z0) + d, y0, z0], [LX(z1) + d, y0, z1], [LX(z1) + d, y1, z1], [LX(z0) + d, y1, z0], mat, col);

  const VERDE = 0x47705c, VERDE2 = 0x5f9277, OSCURO = 0x2b2c35, MORADO = 0x6c6277, GRIS = 0x8b857c;
  const BLANCO = 0xd9d8d0, LAD = 0xb9774a;

  // ---------- massing ----------
  prisma([[0.9, 0], [10.7, 0], [10.7, 7.85], [2.071, 8.1]], 0, 5.5, 'liso', [MORADO, GRIS, 0xa39c8f, VERDE]);
  prisma([[0, 0], [10.7, 0], [10.7, 8.0], [1.2, 8.3]], 5.5, 5.9, 'concreto', [OSCURO, GRIS, GRIS, VERDE2], 0x8d8a84);
  caja(7.5, 10.7, 5.9, 8.4, 0, 4.2, 'concreto', 0x7d776e);
  pano('frente', 7.5, 10.7, 5.9, 8.4, -0.006, 'liso', 0x24262f);

  // broken, sloping top of the high wall
  for (let i = 0; i < 12; i++){
    const w = 3.2 / 12, h = 8.48 + i * 0.022 + ((i * 7) % 5) * 0.014;
    caja(7.5 + i * w, 7.5 + (i + 1) * w, 8.4, h, 0, 0.32 + ((i * 3) % 4) * 0.04, 'concreto', i % 2 ? 0x5a5347 : 0x4a453d);
  }
  caja(7.5, 10.7, 8.4, 8.5, 4.02, 4.2, 'concreto', 0x77716a);
  caja(10.52, 10.7, 8.4, 8.5, 0.3, 4.1, 'concreto', 0x77716a);
  caja(10.56, 10.59, 8.4, 8.95, 0.1, 0.13, 'metal', 0x4a4038);
  caja(10.64, 10.67, 8.4, 8.9, 0.2, 0.23, 'metal', 0x4a4038);

  // corrugated eave on the left of the tower
  for (let i = 0; i < 9; i++){
    const z = 0.5 + i * 0.36;
    cuad([6.75, 7.48, z], [7.52, 7.95, z], [7.52, 7.95, z + 0.36], [6.75, 7.48, z + 0.36], 'metal', i % 2 ? 0x8b8478 : 0x6d675e);
  }
  cuad([6.75, 7.4, 0.5], [7.52, 7.75, 0.5], [7.52, 7.95, 0.5], [6.75, 7.48, 0.5], 'liso', 0x4d473f);
  // terrace door and window on the tower
  caja(7.46, 7.52, 5.9, 7.3, 0.8, 1.6, 'metal', 0x6a6e70);
  ventana('izq', 2.1, 3.4, 6.5, 7.3, 7.5, {marco: BLANCO, vidrio: 0x4a5a63, nx: 2});
  ventana('fondo', 8.3, 9.8, 6.6, 7.8, 4.2, {marco: BLANCO, vidrio: 0x4a5a63, nx: 2});

  // ---------- perforated brick parapet ----------
  caja(0.03, 7.5, 5.9, 5.97, 0, 0.15, 'liso', OSCURO);
  caja(0.03, 7.5, 6.81, 6.93, 0, 0.15, 'liso', OSCURO);
  caja(0.03, 0.9, 5.95, 6.83, 0, 0.15, 'liso', OSCURO);
  caja(5.02, 5.2, 5.95, 6.83, 0, 0.15, 'liso', OSCURO);
  caja(7.3, 7.5, 5.95, 6.83, 0, 0.15, 'liso', OSCURO);
  const celosia = (a, b, n) => {
    const w = (b - a) / n;
    for (let j = 0; j < 6; j++) for (let i = 0; i < n; i++) if ((i + j) % 2 === 0)
      caja(a + i * w - 0.02, a + (i + 1) * w + 0.02, 5.96 + j * 0.142, 6.115 + j * 0.142, 0.01, 0.14, 'liso', j > 3 ? 0x34343c : 0x3d3941);
  };
  celosia(0.9, 5.02, 25);
  celosia(5.2, 7.3, 11);
  // the sky seen through the openings is represented by reflective panes
  caja(0.9, 5.1, 5.93, 6.85, 0.15, 0.18, 'vidrio', 0xc3ced8);
  caja(5.1, 7.4, 5.93, 6.85, 0.15, 0.18, 'vidrio', 0xa8765c);

  // same lattice, bare brick, along the green facade
  obl(0.15, 8.2, 5.9, 5.97, 0.01, 0.16, 'liso', LAD);
  obl(0.15, 8.2, 6.81, 6.93, 0.01, 0.16, 'liso', 0xa96b43);
  for (let j = 0; j < 6; j++) for (let i = 0; i < 40; i++) if ((i + j) % 2 === 0){
    const z0 = 0.15 + i * 0.2, z1 = z0 + 0.22, x = LX(z1) + 0.02;
    caja(x, x + 0.13, 5.96 + j * 0.142, 6.115 + j * 0.142, z0, z1, 'liso', (i + 2 * j) % 3 ? 0xc08050 : 0xa96b43);
  }
  for (const z of [2.8, 5.5, 7.95]) obl(z, z + 0.2, 5.9, 6.95, 0.005, 0.18, 'liso', LAD);
  // rear and party-wall parapets
  caja(1.25, 10.7, 5.9, 6.7, 7.8, 7.95, 'ladrillo', 0x9c6a50);
  caja(10.55, 10.7, 5.9, 6.7, 4.2, 7.9, 'ladrillo', 0x9c6a50);

  // poles, line and clothes on the terrace
  caja(1.45, 1.5, 5.9, 7.6, 0.25, 0.3, 'metal', 0x4b4743);
  caja(4.88, 4.93, 5.9, 7.9, 0.2, 0.25, 'metal', 0x4b4743);
  caja(6.98, 7.02, 5.9, 7.25, 0.2, 0.24, 'metal', 0x4b4743);
  cuad([4.9, 7.85, 0.22], [6.0, 6.92, 0.22], [6.0, 6.94, 0.22], [4.9, 7.87, 0.22], 'liso', 0x33302e);
  caja(5.75, 5.95, 6.85, 7.08, 0.12, 0.24, 'liso', 0xc9a53a);
  caja(5.92, 6.1, 6.85, 7.0, 0.12, 0.24, 'liso', 0x31505a);
  caja(1.98, 2.03, 5.9, 7.45, 1.4, 1.45, 'metal', 0x4b4743);
  caja(1.98, 2.03, 5.9, 7.45, 6.4, 6.45, 'metal', 0x4b4743);
  caja(1.99, 2.02, 7.36, 7.39, 1.4, 6.45, 'metal', 0x4b4743);
  const ropa = [0xa8343a, 0xc9c5bd, 0x39506e, 0xb34a52, 0x4d7d83, 0xa8343a, 0x2f3038];
  ropa.forEach((c, i) => caja(1.985, 2.025, 6.85 - (i % 3) * 0.1, 7.38, 1.8 + i * 0.63, 2.25 + i * 0.63, 'liso', c));

  // ---------- green street facade (left side) ----------
  obl(0.02, 8.0, 2.5, 3.2, 0.45, 0.92, 'liso', VERDE2);
  obl(0.02, 8.0, 3.2, 3.27, 0.42, 0.92, 'liso', 0x86aa94);
  qi(0.02, 8.0, 0, 0.45, 0.885, 'liso', 0x35564a);
  function ventIzq(z0, z1, y0, y1, n, rejas){
    const d = 0.9, g = 0.07;
    qi(z0, z1, y0, y1, d - 0.02, 'vidrio', 0x40515a);
    obl(z0, z1, y0, y0 + g, d - 0.07, d, 'liso', BLANCO);
    obl(z0, z1, y1 - g, y1, d - 0.07, d, 'liso', BLANCO);
    for (let i = 0; i <= n; i++){
      const c = z0 + (z1 - z0 - g) * i / n;
      obl(c, c + g, y0, y1, d - 0.07, d, 'liso', BLANCO);
    }
    if (rejas){
      const k = Math.round((z1 - z0) / 0.16);
      for (let i = 1; i < k; i++){
        const c = z0 + (z1 - z0) * i / k;
        qi(c - 0.012, c + 0.012, y0, y1, d - 0.08, 'metal', 0xc9cbc4);
      }
    }
  }
  ventIzq(1.2, 3.3, 3.5, 5.1, 3, false);
  ventIzq(4.2, 5.6, 3.5, 5.1, 2, false);
  ventIzq(6.4, 7.5, 3.6, 5.0, 2, false);
  ventIzq(0.8, 2.6, 0.9, 2.25, 3, true);
  ventIzq(4.5, 5.9, 0.9, 2.25, 2, true);
  ventIzq(6.5, 7.6, 0.9, 2.25, 2, true);
  obl(3.1, 4.05, 0, 2.25, 0.84, 0.92, 'metal', 0x2f4a40);
  obl(3.2, 3.95, 0.05, 2.15, 0.81, 0.85, 'metal', 0x3d6152);
  qi(3.35, 3.8, 1.3, 2.0, 0.8, 'vidrio', 0x4a5a63);

  // ---------- back ----------
  for (const x of [3.2, 6.0, 8.6]) for (const y of [1.0, 3.8]){
    const p = 7.86 + (10.7 - x - 0.6) * 0.029;
    ventana('fondo', x, x + 1.2, y, y + 1.2, p, {marco: BLANCO, vidrio: 0x46565e, nx: 2, saliente: 0.05});
  }

  // ---------- mural (coordinates traced in photo pixels) ----------
  const PX = x => Math.min(10.69, Math.max(0.01, (x - 5) / 65.4));
  const PY = y => Math.max(0.01, (925 - y) / 65.4);
  const V = (x, y, l) => [PX(x), PY(y), -0.012 - 0.01 * l];
  const m = (l, c, a) => cuad(V(a[0], a[1], l), V(a[2], a[3], l), V(a[4], a[5], l), V(a[6], a[7], l), 'liso', c);
  const disco = (l, c, x, y, rx, ry) => {
    const P = k => V(x + rx * Math.cos(k * Math.PI / 6), y + ry * Math.sin(k * Math.PI / 6), l);
    for (let k = 0; k < 12; k += 2) cuad(V(x, y, l), P(k), P(k + 1), P(k + 2), 'liso', c);
  };
  const rayos = (l, c, x, y, r, n, w) => {
    for (let k = 0; k < n; k++){
      const a = k * 2 * Math.PI / n, R = r * (k % 2 ? 0.7 : 1), ca = Math.cos(a), sa = Math.sin(a);
      m(l, c, [x - sa * w, y + ca * w, x + sa * w, y - ca * w, x + ca * R + sa * 0.4, y + sa * R - ca * 0.4, x + ca * R - sa * 0.4, y + sa * R + ca * 0.4]);
    }
  };

  // backgrounds
  m(0, 0x3b3644, [65, 566, 704, 566, 704, 590, 65, 580]);
  m(0, 0x2d2c37, [497, 566, 704, 566, 704, 690, 520, 620]);
  m(0, 0x857a92, [70, 670, 480, 670, 440, 715, 70, 720]);
  m(0, 0x5b5653, [65, 790, 704, 780, 704, 924, 65, 924]);
  m(1, 0x77716c, [65, 895, 704, 905, 704, 924, 65, 924]);
  // ruined city
  [[200, 675, 24, 62], [22 + 50, 700, 20, 80], [345, 790, 38, 75], [400, 785, 60, 45], [300, 830, 45, 65], [430, 850, 55, 60], [640, 740, 45, 130]].forEach((b, i) => {
    const [x, y, w, h] = b;
    m(1, i % 2 ? 0x4a4649 : 0x6e6660, [x, y, x + w, y + 5, x + w - 3, y + h, x - 2, y + h]);
    for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++){
      const a = x + 3 + q * w / 3.2, t = y + 9 + r * h / 3.4;
      m(2, 0x2a282c, [a, t, a + w * 0.18, t, a + w * 0.18, t + h * 0.15, a, t + h * 0.15]);
    }
  });
  rayos(1, 0xc98a72, 85, 785, 48, 12, 7);
  rayos(3, 0xd8d3cd, 455, 865, 24, 10, 2);
  rayos(3, 0xcfa08c, 575, 790, 38, 12, 6);
  // railway
  m(3, 0x37353a, [385, 812, 460, 818, 615, 888, 560, 908]);
  for (let i = 0; i < 11; i++){
    const t = i / 11, x = 400 + 165 * t, y = 816 + 82 * t;
    m(4, 0x91806c, [x, y, x + 48, y - 6, x + 51, y - 2, x + 3, y + 5]);
  }
  m(4, 0x3e6076, [390, 808, 452, 815, 458, 832, 396, 822]);

  // explosions behind the lettering
  disco(1, 0x9c4a38, 122, 594, 56, 54);
  disco(2, 0xc9785a, 122, 594, 38, 38);
  disco(1, 0xa84c37, 355, 648, 65, 25);
  disco(1, 0xb35a40, 310, 566, 48, 20);
  disco(2, 0xd49a78, 360, 662, 18, 8);

  // wildstyle lettering: ice-blue outline, rust upper half, dark lower half
  const trazos = [
    [176, 562, 204, 552, 216, 640, 190, 654], [202, 550, 224, 554, 264, 622, 242, 642],
    [240, 620, 284, 546, 302, 560, 262, 642], [274, 562, 306, 550, 314, 650, 280, 662],
    [300, 562, 360, 548, 366, 574, 310, 592], [330, 590, 362, 574, 332, 650, 300, 640],
    [304, 632, 370, 620, 380, 650, 310, 658], [360, 562, 385, 550, 402, 640, 375, 656],
    [385, 556, 406, 548, 442, 640, 415, 652], [394, 550, 420, 562, 472, 640, 446, 652],
    [418, 592, 480, 546, 492, 566, 430, 612], [464, 562, 490, 552, 502, 640, 475, 648],
    [440, 612, 514, 588, 506, 616, 450, 642]
  ];
  trazos.forEach((t, i) => {
    const cx = (t[0] + t[2] + t[4] + t[6]) / 4, cy = (t[1] + t[3] + t[5] + t[7]) / 4;
    const crece = e => t.map((v, k) => v + Math.sign(v - (k % 2 ? cy : cx)) * e);
    const s = crece(8);
    m(2, 0x7fa9cf, s.map((v, k) => k % 2 ? v + 7 : v));
    m(3, 0xdfe3e6, crece(4));
    m(4 + (i % 2) * 0.4, i % 3 ? 0xb4553f : 0xc46a4c, t);
    m(5 + (i % 2) * 0.4, i % 2 ? 0x3b2a36 : 0x47303a, [(t[0] + t[6]) / 2, (t[1] + t[7]) / 2, (t[2] + t[4]) / 2, (t[3] + t[5]) / 2, t[4], t[5], t[6], t[7]]);
  });
  [[232, 634], [295, 632], [422, 618], [250, 640]].forEach(s => rayos(6.4, 0xe6e4e2, s[0], s[1], 8, 10, 1.6));

  // giant gorilla
  const G = 0x453d3c, G2 = 0x9a8674;
  m(3, G, [78, 665, 108, 572, 140, 580, 122, 680]);
  m(3, G, [84, 660, 172, 655, 186, 785, 68, 800]);
  m(3, G, [158, 660, 188, 680, 228, 800, 196, 812]);
  m(3, G, [66, 785, 124, 785, 112, 875, 66, 875]);
  m(3, G, [124, 780, 186, 780, 200, 878, 142, 878]);
  disco(4, 0x6d605a, 126, 580, 17, 15);
  [114, 122, 130, 138].forEach(x => m(4, 0x6d605a, [x - 3, 567, x + 3, 567, x + 3, 585, x - 3, 585]));
  disco(4, 0x3a3333, 152, 640, 25, 36);
  disco(5, 0x857468, 152, 648, 18, 26);
  disco(6, 0xeae6dc, 145, 638, 5, 5);
  disco(6, 0xeae6dc, 160, 638, 5, 5);
  disco(7, 0x141212, 145, 638, 1.8, 1.8);
  disco(7, 0x141212, 160, 638, 1.8, 1.8);
  disco(6, 0x2a1516, 151, 670, 13, 11);
  m(7, 0xe8e2d2, [142, 663, 161, 663, 159, 667, 144, 667]);
  m(7, 0xe8e2d2, [144, 674, 159, 674, 157, 678, 146, 678]);
  disco(4, G2, 109, 706, 20, 16);
  disco(4, G2, 146, 704, 20, 16);
  for (let r = 0; r < 3; r++){
    disco(4, 0x8a7767, 115, 732 + r * 19, 12, 8.5);
    disco(4, 0x8a7767, 141, 731 + r * 19, 12, 8.5);
  }
  disco(4, 0x9b958f, 212, 806, 17, 16);

  // violet ray
  m(5, 0x9b5f9a, [206, 750, 560, 594, 562, 610, 216, 770]);
  m(6, 0xd3a3cf, [212, 757, 560, 599, 561, 604, 215, 763]);

  // hooded alien
  m(6, 0x4b2630, [238, 752, 268, 752, 274, 865, 230, 865]);
  m(7, 0x69363f, [250, 758, 257, 758, 259, 862, 248, 862]);
  disco(7, 0x73506c, 253, 739, 16, 17);
  disco(8, 0xc9b04a, 247, 738, 3, 2);
  disco(8, 0xc9b04a, 260, 738, 3, 2);

  // small dinosaur in red
  m(6, 0x8d2f2c, [306, 742, 345, 738, 352, 764, 302, 766]);
  disco(7, 0x46693f, 330, 716, 19, 20);
  m(7, 0x46693f, [330, 698, 362, 710, 367, 724, 335, 722]);
  m(7, 0x557a49, [330, 728, 362, 730, 358, 740, 328, 742]);
  m(8, 0xe5e0cf, [340, 722, 363, 724, 362, 728, 340, 728]);
  disco(8, 0xe2c84c, 337, 707, 4, 4);

  // horned blue-grey creature
  disco(5, 0x93a3b4, 409, 742, 21, 22);
  m(5, 0x93a3b4, [394, 700, 397, 699, 408, 728, 391, 734]);
  m(5, 0x93a3b4, [417, 694, 420, 694, 427, 732, 411, 726]);
  disco(6, 0x17181c, 402, 738, 6, 6);
  disco(6, 0x17181c, 417, 737, 6, 6);
  m(6, 0xf0eee6, [396, 750, 422, 749, 418, 757, 400, 758]);
  m(5, 0x55606c, [370, 768, 392, 760, 400, 782, 372, 788]);
  rayos(4, 0xb9bcc2, 345, 797, 20, 12, 3);

  // wooden box with THUG
  m(3, 0x8b7a61, [440, 712, 520, 698, 534, 784, 438, 792]);
  m(4, 0x5e5142, [438, 768, 532, 762, 534, 784, 438, 792]);
  aviso('frente', PX(472), PX(520), PY(760), PY(728), -0.075, 'THUG', {fondo: 0x7a6b56, tinta: 0xb9d5df});

  // giant lizard
  const L = 0x4a5141, L2 = 0x7d7659;
  m(3, 0x3b4238, [620, 730, 660, 700, 700, 760, 640, 850]);
  m(4, L, [552, 600, 606, 562, 630, 715, 530, 715]);
  m(4, L, [530, 715, 630, 715, 655, 800, 512, 790]);
  m(4, L, [512, 785, 570, 785, 552, 840, 502, 835]);
  m(4, L, [585, 790, 655, 790, 650, 865, 596, 862]);
  m(4, 0x434a3c, [605, 580, 625, 600, 645, 715, 625, 715]);
  m(5, L2, [563, 625, 595, 620, 604, 710, 542, 710]);
  m(5, 0x6c684f, [540, 720, 606, 720, 604, 790, 548, 790]);
  for (let i = 0; i < 9; i++){
    const y = 634 + i * 17;
    m(6, 0x57543f, [558 - i * 1.5, y, 598 + i, y, 598 + i, y + 2.5, 558 - i * 1.5, y + 2.5]);
  }
  m(7, 0x5b3f2e, [530, 707, 624, 709, 625, 717, 530, 715]);
  m(5, L, [500, 678, 552, 640, 560, 680, 508, 704]);
  disco(6, 0x596050, 495, 690, 17, 16);
  m(5, 0xc7c4bb, [450, 594, 460, 598, 497, 664, 482, 672]);
  m(7, 0x2b2422, [478, 668, 498, 662, 516, 718, 506, 724]);
  disco(6, 0x55624a, 574, 574, 27, 27);
  m(6, 0x64734f, [528, 580, 562, 556, 578, 590, 536, 596]);
  m(7, 0x3a1a1e, [538, 594, 576, 588, 568, 606, 546, 609]);
  m(8, 0xe9e3cf, [538, 593, 574, 588, 572, 593, 541, 598]);
  disco(8, 0xe3d9a6, 560, 571, 5, 4);
  disco(9, 0x1a1515, 559, 571, 2, 2);
  for (let i = 0; i < 6; i++){
    const x = 556 + i * 10, y = 546 + i * i * 1.1;
    m(5, 0x5a3b6e, [x, y - 9, x + 3, y - 10, x + 12, y + 12, x - 4, y + 10]);
  }
  for (let i = 0; i < 6; i++) m(3, 0x59405f, [626 + i * 4, 590 + i * 22, 652 + i * 5, 580 + i * 22, 654 + i * 5, 584 + i * 22, 632 + i * 4, 616 + i * 22]);
  // katakana-like strokes
  [[508, 560, 528, 554], [512, 572, 530, 565], [516, 552, 512, 584], [514, 592, 530, 586]].forEach(a =>
    m(3, 0xd6d6da, [a[0], a[1], a[2], a[3], a[2] + 2, a[3] + 4, a[0] + 2, a[1] + 4]));

  // night sky on the high wall
  disco(1, 0x1f4a70, 592, 446, 74, 40);
  disco(1, 0x1f4a70, 536, 430, 32, 22);
  disco(1, 0x1f4a70, 655, 462, 27, 24);
  disco(2, 0x3f7fa8, 598, 442, 45, 30);
  disco(2, 0x4d8fb5, 528, 428, 13, 9);
  disco(2, 0x4d8fb5, 658, 470, 13, 9);
  disco(3, 0xa9d3e2, 602, 438, 34, 29);
  disco(4, 0x1c3850, 600, 440, 30, 26);
  m(5, 0x5d8479, [560, 456, 604, 420, 628, 434, 594, 466]);
  m(6, 0x86aba0, [574, 450, 604, 426, 614, 432, 588, 455]);
  disco(3, 0xdceef2, 659, 470, 4, 3);
  m(2, 0xb48bc4, [560, 464, 568, 468, 545, 500, 536, 494]);
  disco(2, 0x4d2f5e, 533, 502, 27, 26);
  rayos(3, 0xb35fae, 533, 502, 33, 18, 3);
  disco(4, 0xe9c6e6, 534, 500, 8, 8);
  for (let i = 0; i < 16; i++){
    const x = 512 + (i * 53) % 180, y = 388 + (i * 37) % 150;
    m(1.5, 0xc4d2dc, [x, y, x + 1.6, y, x + 1.6, y + 1.6, x, y + 1.6]);
  }
  // black splashes across the violet background
  [[383, 690], [437, 675], [470, 655], [285, 690], [690, 660]].forEach(s => rayos(2, 0x1f1c24, s[0], s[1], 12, 8, 1.6));

  // painted initials on the left end of the parapet
  [495, 522].forEach((y, i) => {
    const s = i ? 1 : 0;
    m(1, 0x9fb0b8, [14, y, 18, y, 18, y + 18, 14, y + 18]);
    m(1, 0x9fb0b8, [31, y, 35, y, 35, y + 18, 31, y + 18]);
    m(1.5, 0x9fb0b8, [17, y + s * 14, 21, y + s * 14, 26, y + 10 - s * 3, 23, y + 13 - s * 3]);
    m(1.5, 0x9fb0b8, [29, y + s * 14, 33, y + s * 14, 26, y + 13 - s * 3, 23, y + 10 - s * 3]);
  });
  m(1, 0x9fb0b8, [12, 548, 36, 546, 36, 550, 12, 552]);
}
