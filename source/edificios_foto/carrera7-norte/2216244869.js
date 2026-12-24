export const medidas = { ancho: 8.1, fondo: 6.0, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Mural-covered retaining wall with a brick parapet and a planted terrace behind it
  const W = 8.1, D = 6.0, H = 4.0;
  const NEGRO = 0x1d1b2b, CONC = 0x8d877f, LAD = 0x8a5a48;
  const AMAR = 0xd9a928, TEAL = 0x3f8fa3, CLARO = 0xa9d3dc, AZUL = 0x1f3b4d;
  const LILA = 0x8a4a94, OLIVA = 0xa89a3a, NOCHE = 0x263247;

  // Massing
  caja(0, W, 0, H, 0, D, 'concreto', CONC);
  caja(0, W, H, 4.8, 0.3, D, 'concreto', CONC);
  techo(0, W, 0.3, D, 4.81, 'liso', 0x566b34);

  // Concrete band above the mural
  caja(0, W, H, 4.3, -0.06, 0.3, 'concreto', 0x99928a);
  caja(0, W, 4.24, 4.31, -0.1, 0.3, 'concreto', 0xa39c92);

  // Brick parapet, recessed between concrete posts
  caja(0, W, 4.3, 5.2, 0.06, 0.3, 'ladrillo', LAD);
  caja(0, W, 5.2, 5.25, 0.04, 0.32, 'ladrillo', 0x7a4f40);
  for (const x of [1.0, 4.45, 7.72]) {
    caja(x - 0.16, x + 0.16, 4.3, 5.3, -0.02, 0.34, 'concreto', 0xa09a90);
  }

  // Side and back parapets
  caja(0, 0.2, 4.8, 5.2, 0.3, D, 'ladrillo', LAD);
  caja(W - 0.2, W, 4.8, 5.2, 0.3, D, 'ladrillo', LAD);
  caja(0, W, 4.8, 5.2, D - 0.2, D, 'ladrillo', LAD);

  // Metal fence on the terrace
  const zf = 0.8, GF = 0x9a9f9f;
  for (let i = 0; i <= 3; i++) {
    const x = 0.3 + i * 2.5;
    caja(x - 0.03, x + 0.03, 4.8, 6.4, zf - 0.03, zf + 0.03, 'metal', GF);
  }
  for (const y of [4.95, 5.6, 6.32]) caja(0.27, 7.83, y, y + 0.04, zf - 0.02, zf + 0.02, 'metal', GF);
  for (let i = 1; i < 50; i++) {
    const x = 0.3 + i * 0.15;
    caja(x - 0.006, x + 0.006, 4.8, 6.34, zf - 0.006, zf + 0.006, 'metal', GF);
  }

  // Painted mural background
  pano('frente', 0, W, 0.12, H, -0.01, 'liso', NEGRO);
  pano('frente', 0, W, 0, 0.12, -0.01, 'concreto', 0x68645f);
  pano('izq', 0, D, 0, H, 0, 'concreto', CONC);
  pano('der', 0, D, 0, H, W, 'concreto', CONC);

  // Glossy dark fields of the graffiti (there are no actual windows)
  pano('frente', 2.75, 4.65, 0.75, 3.3, -0.02, 'vidrio', AZUL);
  pano('frente', 4.75, 6.2, 0.8, 2.9, -0.02, 'vidrio', NOCHE);
  pano('frente', 6.3, 7.95, 0.8, 2.6, -0.02, 'vidrio', AZUL);

  // Converts photo pixels to facade coordinates
  const pt = (px, py, z) => {
    const top = 560 + 0.07 * (px - 64), bot = 932 - 0.12 * (px - 64);
    const x = Math.min(W, Math.max(0, (px - 64) / 65.2));
    const y = Math.min(H - 0.02, Math.max(0.05, H * (bot - py) / (bot - top)));
    return [x, y, z];
  };
  const forma = (a, b, c, d, col, z) => cuad(
    pt(a[0], a[1], z), pt(b[0], b[1], z), pt(c[0], c[1], z), pt(d[0], d[1], z), 'liso', col);
  const trazo = (x1, y1, x2, y2, w, col, z) => {
    const dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    forma([x1 + nx, y1 + ny], [x2 + nx, y2 + ny], [x2 - nx, y2 - ny], [x1 - nx, y1 - ny], col, z);
  };

  // Yellow lettering at the left
  forma([64, 682], [160, 662], [165, 684], [64, 712], AMAR, -0.03);
  forma([138, 672], [165, 668], [136, 750], [118, 742], AMAR, -0.031);
  forma([64, 712], [98, 700], [84, 750], [64, 752], AMAR, -0.032);
  forma([64, 738], [92, 736], [155, 782], [132, 800], AMAR, -0.033);
  forma([64, 800], [155, 780], [140, 808], [64, 825], AMAR, -0.034);

  // Large teal and dark letter bodies
  forma([190, 722], [232, 734], [262, 850], [222, 815], AZUL, -0.03);
  forma([236, 615], [292, 600], [285, 690], [236, 745], 0x2b5668, -0.03);
  forma([292, 600], [345, 612], [372, 672], [330, 700], 0x34687a, -0.03);
  forma([252, 858], [300, 835], [345, 850], [310, 892], TEAL, -0.03);
  forma([398, 652], [468, 662], [462, 712], [425, 700], TEAL, -0.03);
  forma([340, 730], [385, 700], [410, 790], [375, 830], 0x2c4a5e, -0.03);
  forma([415, 730], [460, 705], [455, 800], [405, 845], 0x316a7c, -0.03);
  forma([478, 685], [602, 688], [596, 728], [482, 730], 0x3a4759, -0.03);
  forma([500, 742], [545, 742], [525, 858], [486, 800], 0x2a4d60, -0.03);
  forma([555, 740], [592, 740], [590, 850], [562, 850], 0x34687a, -0.03);
  forma([590, 760], [638, 750], [630, 835], [598, 822], 0x2b5668, -0.03);

  // Highlights and outlines: [x1, y1, x2, y2, width, colour]
  const L = [
    [236, 616, 232, 745, 5, CLARO], [236, 617, 285, 620, 5, CLARO],
    [290, 594, 305, 612, 9, CLARO], [300, 606, 345, 614, 5, OLIVA],
    [345, 614, 372, 664, 5, OLIVA], [268, 686, 318, 704, 8, CLARO],
    [234, 752, 312, 744, 8, CLARO], [190, 722, 232, 734, 5, CLARO],
    [190, 722, 205, 800, 5, CLARO], [205, 800, 250, 850, 5, TEAL],
    [270, 758, 300, 815, 5, OLIVA], [300, 815, 345, 832, 6, OLIVA],
    [345, 832, 340, 880, 6, OLIVA], [252, 855, 275, 900, 7, CLARO],
    [318, 712, 345, 770, 5, CLARO], [345, 770, 375, 802, 6, TEAL],
    [358, 720, 380, 800, 5, CLARO], [372, 672, 410, 770, 5, OLIVA],
    [380, 800, 425, 770, 7, TEAL], [372, 830, 385, 870, 8, CLARO],
    [385, 870, 415, 815, 5, CLARO], [398, 652, 470, 662, 5, CLARO],
    [398, 652, 430, 705, 5, OLIVA], [430, 705, 455, 780, 6, CLARO],
    [470, 662, 465, 745, 5, OLIVA], [410, 738, 440, 800, 6, TEAL],
    [440, 800, 430, 850, 5, OLIVA], [455, 780, 490, 812, 6, CLARO],
    [476, 684, 604, 687, 5, OLIVA], [604, 687, 598, 728, 5, OLIVA],
    [480, 732, 598, 729, 4, CLARO], [500, 742, 488, 815, 5, CLARO],
    [488, 815, 445, 855, 6, OLIVA], [545, 742, 520, 858, 5, OLIVA],
    [532, 838, 548, 864, 9, CLARO], [555, 740, 562, 845, 5, CLARO],
    [566, 832, 586, 862, 9, CLARO], [592, 740, 590, 845, 5, OLIVA]
  ];
  for (let i = 0; i < L.length; i++) {
    const s = L[i];
    trazo(s[0], s[1], s[2], s[3], s[4], s[5], -0.04 - i * 0.0003);
  }

  // Purple accents
  trazo(208, 685, 222, 655, 5, LILA, -0.04);
  trazo(412, 612, 428, 596, 4, LILA, -0.04);
  trazo(355, 850, 378, 862, 5, LILA, -0.04);

  // Painted signatures
  aviso('frente', 2.8, 3.25, 3.52, 3.74, -0.055, 'KEICH', {fondo: NEGRO, tinta: 0xd8cf58});
  aviso('frente', 4.55, 5.05, 3.2, 3.45, -0.055, 'SKETZ', {fondo: NEGRO, tinta: 0x9cc7d4});
  aviso('frente', 2.12, 2.55, 1.35, 1.6, -0.055, 'GREFF', {fondo: NEGRO, tinta: 0xc9cf52});
}
