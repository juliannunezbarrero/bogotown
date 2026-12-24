export const medidas = { ancho: 15.1, fondo: 10, alto: 4.62 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e8e4, BL2 = 0xd9d7d0, MAD = 0x6b4236, MAD2 = 0x583429, NEG = 0x1d1d20;
  const TEJ = [0xb5714f, 0xa5623f, 0xc08361, 0x99583f, 0xb87a5c];
  const ROJO = 0x9e4a42, ROJO2 = 0x8a3d38;
  const SPLIT = 6.8;

  // ---------- garden floor inside the enclosure ----------
  caja(0.3, 14.8, 0, 0.05, 0.1, 9.8, 'liso', 0x5f7a3a);

  // ---------- front wall with three real openings ----------
  const huecos = [[0.6, 1.5, 1.45, 2.68, 7], [3.8, 6.5, 1.32, 2.62, 10], [10.6, 14.2, 1.42, 2.72, 12]];
  const tramo = (x0, x1, top, hs) => {
    let x = x0;
    for (const h of hs) {
      caja(x, h[0], 0, top, 0, 0.25, 'concreto', BL);
      caja(h[0], h[1], 0, h[2], 0, 0.25, 'concreto', BL);
      caja(h[0], h[1], h[3], top, 0, 0.25, 'concreto', BL);
      x = h[1];
    }
    caja(x, x1, 0, top, 0, 0.25, 'concreto', BL);
  };
  tramo(0.2, SPLIT, 2.98, [huecos[0], huecos[1]]);
  tramo(SPLIT, 14.9, 3.1, [huecos[2]]);

  // timber slats in front of dark, garden-tinted panes
  for (const [a0, a1, y0, y1, n] of huecos) {
    ventana('frente', a0, a1, y0, y1, 0.2, {vidrio: 0x2f4028, marco: MAD2, grosor: 0.05, saliente: 0.03});
    caja(a0, a1, y0 + 0.2, y0 + 0.29, 0.1, 0.15, 'liso', MAD2);
    caja(a0, a1, y1 - 0.32, y1 - 0.23, 0.1, 0.15, 'liso', MAD2);
    const paso = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const c = a0 + (i + 0.5) * paso, w = paso * 0.31;
      caja(c - w, c + w, y0 + 0.02, y1 - (i % 3 === 1 ? 0.04 : 0.09), 0.04, 0.1, 'liso', i % 2 ? MAD : 0x734a3c);
    }
  }

  // ---------- side and back walls ----------
  caja(0.2, 0.4, 0, 2.98, 0.25, 9.85, 'concreto', BL);
  caja(14.7, 14.9, 0, 3.1, 0.25, 9.85, 'concreto', BL);
  caja(0.4, 14.7, 0, 3.0, 9.65, 9.85, 'concreto', BL2);
  // access gate on the right-hand side
  caja(14.88, 14.95, 0, 2.2, 5.2, 6.3, 'metal', MAD2);
  for (let i = 0; i < 6; i++) caja(14.94, 14.98, 0.08, 2.12, 5.27 + i * 0.17, 5.38 + i * 0.17, 'liso', MAD);

  // ---------- barrel-tile coping ----------
  const albardilla = (eje, s0, s1, c, hw, y0, y1, w0) => {
    const n = Math.max(1, Math.round((s1 - s0) / w0)), w = (s1 - s0) / n;
    const P = (s, t, y) => eje === 'x' ? [s, y, t] : [t, y, s];
    if (eje === 'x') caja(s0, s1, y0 - 0.06, y0 + 0.04, c - hw * 0.72, c + hw * 0.72, 'concreto', 0xb9a796);
    else caja(c - hw * 0.72, c + hw * 0.72, y0 - 0.06, y0 + 0.04, s0, s1, 'concreto', 0xb9a796);
    for (let i = 0; i < n; i++) {
      const s = s0 + i * w, col = TEJ[(i * 7 + (i % 3)) % 5];
      const pr = [[s, 0], [s + w * 0.25, 0.075], [s + w * 0.75, 0.075], [s + w, 0]];
      for (const d of [-1, 1]) {
        const e = c + d * hw;
        for (let k = 0; k < 3; k++) {
          const a = pr[k], b = pr[k + 1];
          cuad(P(a[0], e, y0 + a[1]), P(b[0], e, y0 + b[1]), P(b[0], c, y1 + b[1]), P(a[0], c, y1 + a[1]), 'liso', col);
        }
        cuad(P(pr[0][0], e, y0), P(pr[3][0], e, y0), P(pr[2][0], e, y0 + 0.075), P(pr[1][0], e, y0 + 0.075), 'liso', 0x6f4030);
      }
    }
  };
  albardilla('x', 0, SPLIT, 0.1, 0.38, 2.98, 3.14, 0.25);
  albardilla('x', SPLIT, 15.1, 0.1, 0.38, 3.1, 3.27, 0.25);
  albardilla('z', 0.45, 9.5, 0.3, 0.29, 2.98, 3.12, 0.4);
  albardilla('z', 0.45, 9.5, 14.8, 0.29, 3.08, 3.22, 0.4);
  albardilla('x', 0, 15.1, 9.74, 0.25, 3.0, 3.13, 0.42);

  // ---------- low house behind the wall ----------
  const hx0 = 1.0, hx1 = 14.1, hz0 = 4.0, hz1 = 9.0, zr = 6.5, yr = 4.5, ye = 2.8;
  const yw = 3.03;
  caja(hx0, hx1, 0, yw, hz0, hz1, 'concreto', BL);
  for (const x of [hx0, hx1]) {
    cuad([x, yw, hz0], [x, yw, zr], [x, yr, zr], [x, (yw + yr) / 2, (hz0 + zr) / 2], 'concreto', BL);
    cuad([x, yw, hz1], [x, yw, zr], [x, yr, zr], [x, (yw + yr) / 2, (hz1 + zr) / 2], 'concreto', BL);
  }
  const rx0 = 0.75, rx1 = 14.35;
  for (const e of [3.6, 9.4]) {
    cuad([rx0, ye, e], [rx1, ye, e], [rx1, yr, zr], [rx0, yr, zr], 'liso', ROJO);
    const n = 34, w = (rx1 - rx0) / n;
    for (let i = 0; i < n; i++) {
      const a = rx0 + (i + 0.2) * w, m = a + w * 0.3, b = a + w * 0.6;
      const col = i % 3 ? 0xa9544a : ROJO2;
      cuad([a, ye, e], [m, ye + 0.07, e], [m, yr + 0.07, zr], [a, yr, zr], 'liso', col);
      cuad([m, ye + 0.07, e], [b, ye, e], [b, yr, zr], [m, yr + 0.07, zr], 'liso', col);
    }
  }
  caja(rx0, rx1, yr - 0.06, yr + 0.11, zr - 0.12, zr + 0.12, 'liso', ROJO2);
  // house openings
  for (const [a, b] of [[1.8, 3.6], [4.5, 6.3], [8.9, 10.7], [11.6, 13.4]])
    ventana('frente', a, b, 0.95, 2.3, hz0, {vidrio: 0x33424a, marco: MAD, nx: 3});
  caja(7.05, 8.15, 0, 2.25, hz0 - 0.06, hz0 + 0.02, 'liso', MAD);
  for (const a of [2, 5, 8.5, 11.5])
    ventana('fondo', a, a + 1.5, 1.0, 2.2, hz1, {vidrio: 0x33424a, marco: MAD, nx: 2});
  ventana('izq', 5.6, 7.2, 1.0, 2.2, hx0, {vidrio: 0x33424a, marco: MAD, nx: 2});
  ventana('der', 5.6, 7.2, 1.0, 2.2, hx1, {vidrio: 0x33424a, marco: MAD, nx: 2});

  // ---------- electric fence on the wall ----------
  for (const x of [0.5, 3.5, 7.15, 11.9, 14.6]) caja(x - 0.025, x + 0.025, 3.0, 4.15, 0.08, 0.13, 'metal', 0x2b2d30);
  for (let i = 0; i < 5; i++) caja(0.48, 14.62, 3.42 + i * 0.16, 3.432 + i * 0.16, 0.1, 0.112, 'metal', 0x55585b);
  caja(7.16, 7.75, 3.86, 4.08, 0.06, 0.1, 'liso', 0xeeeeea);

  // ---------- murals, traced in photo pixels ----------
  const X = px => (px - 45) / 45.7, Y = py => Math.max(0.01, (915 - py) / 76.7);
  const zg = -0.014;
  const linea = (pts, g, col) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const ax = X(pts[i][0]), ay = Y(pts[i][1]), bx = X(pts[i + 1][0]), by = Y(pts[i + 1][1]);
      const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy);
      if (l < 0.005) continue;
      const nx = -dy / l * g / 2, ny = dx / l * g / 2, ex = dx / l * g * 0.3, ey = dy / l * g * 0.3;
      const q = (x, y) => [x, Math.max(0, y), zg];
      cuad(q(ax - ex + nx, ay - ey + ny), q(bx + ex + nx, by + ey + ny), q(bx + ex - nx, by + ey - ny), q(ax - ex - nx, ay - ey - ny), 'liso', col);
    }
  };
  const mancha = (a, b, c, d, col) => cuad([X(a[0]), Y(a[1]), zg], [X(b[0]), Y(b[1]), zg], [X(c[0]), Y(c[1]), zg], [X(d[0]), Y(d[1]), zg], 'liso', col);
  const ovalo = (cx, cy, rx, ry, g, col, n) => {
    const p = [];
    for (let i = 0; i <= n; i++) p.push([cx + rx * Math.cos(i / n * 2 * Math.PI), cy + ry * Math.sin(i / n * 2 * Math.PI)]);
    linea(p, g, col);
  };

  // big cat: body, ears and head
  linea([[312, 914], [317, 882], [333, 848], [356, 820], [374, 800], [354, 778], [347, 752], [348, 732], [368, 729], [392, 733], [410, 742]], 0.08, NEG);
  linea([[398, 752], [412, 736], [432, 727], [454, 733], [472, 750]], 0.06, NEG);
  linea([[464, 741], [490, 735], [526, 733], [525, 765], [510, 806], [540, 830], [560, 862], [571, 904]], 0.08, NEG);
  linea([[398, 752], [385, 780], [380, 806]], 0.04, NEG);
  linea([[472, 750], [492, 778], [503, 804]], 0.04, NEG);
  // dark inner ears and forehead spots
  mancha([360, 744], [390, 750], [386, 772], [372, 788], NEG);
  mancha([522, 744], [490, 758], [498, 776], [512, 792], NEG);
  mancha([432, 724], [442, 738], [433, 754], [423, 738], NEG);
  mancha([402, 750], [410, 760], [402, 772], [392, 764], NEG);
  mancha([472, 750], [482, 764], [474, 778], [466, 766], NEG);
  // eyes
  linea([[385, 797], [426, 785], [427, 806], [388, 807], [385, 797]], 0.05, NEG);
  linea([[388, 807], [390, 822], [412, 827], [428, 818], [427, 806]], 0.04, NEG);
  linea([[445, 785], [500, 797], [502, 808], [446, 806], [445, 785]], 0.05, NEG);
  linea([[446, 806], [450, 823], [475, 828], [499, 820], [502, 808]], 0.04, NEG);
  mancha([402, 809], [410, 809], [410, 817], [402, 817], NEG);
  mancha([469, 810], [477, 810], [477, 818], [469, 818], NEG);
  // nose, muzzle, mouth, chin
  mancha([418, 841], [454, 841], [442, 850], [431, 850], NEG);
  linea([[436, 850], [436, 862]], 0.05, NEG);
  linea([[420, 846], [398, 836], [372, 839], [354, 854], [353, 872], [370, 880], [402, 874], [436, 862], [468, 874], [505, 885], [530, 886], [531, 862], [518, 846], [490, 838], [452, 846]], 0.055, NEG);
  linea([[384, 893], [404, 878], [436, 873], [466, 878], [486, 892], [460, 888], [436, 884], [408, 888], [384, 893]], 0.06, NEG);
  linea([[368, 881], [371, 903], [400, 909], [470, 910], [500, 907], [503, 886]], 0.055, NEG);
  // body stripes
  for (const [x, y] of [[322, 878], [333, 854], [350, 832]]) mancha([x - 2, y - 5], [x + 18, y - 3], [x + 20, y + 1], [x - 4, y + 5], NEG);
  for (const [x, y] of [[533, 830], [549, 855], [560, 880]]) mancha([x + 2, y - 5], [x - 16, y - 2], [x - 18, y + 2], [x + 5, y + 5], NEG);
  // signatures
  linea([[388, 790], [389, 780], [393, 786], [397, 780], [398, 789]], 0.025, NEG);
  linea([[401, 780], [401, 788], [406, 788], [406, 780]], 0.025, NEG);
  linea([[413, 780], [409, 782], [413, 785], [409, 788]], 0.025, NEG);
  linea([[328, 903], [321, 906], [321, 912], [328, 913]], 0.025, NEG);
  linea([[331, 909], [336, 906], [332, 912], [340, 912], [344, 906], [347, 912]], 0.025, NEG);

  // round "14" figure on the right
  ovalo(654, 864, 42, 38, 0.07, NEG, 18);
  linea([[640, 872], [645, 864], [645, 890]], 0.05, NEG);
  linea([[655, 864], [654, 878], [668, 878]], 0.05, NEG);
  linea([[665, 864], [665, 890]], 0.05, NEG);
  mancha([600, 905], [612, 878], [622, 880], [620, 906], 0x77777a);

  // silver and black lettering at the left corner
  const gris = 0x9c9da0;
  for (let i = 0; i < 6; i++) {
    const x = 57 + i * 15;
    mancha([x, 797 + i * 3], [x + 13, 803 + i * 3], [x + 12, 868 + i * 4], [x + 1, 862 + i * 4], i % 2 ? gris : 0x86878b);
    linea([[x, 797 + i * 3], [x + 13, 803 + i * 3], [x + 12, 868 + i * 4], [x + 1, 862 + i * 4], [x, 797 + i * 3]], 0.07, NEG);
    linea([[x + 2, 826 + i * 3], [x + 11, 838 + i * 3]], 0.06, NEG);
  }
  // red sketch
  const rj = 0xc08078;
  ovalo(176, 778, 14, 19, 0.025, rj, 10);
  ovalo(176, 832, 21, 34, 0.025, rj, 12);
  linea([[160, 800], [192, 804], [186, 822], [164, 818]], 0.025, rj);
  // blue bubble letters
  const az = 0x7088a4;
  ovalo(262, 858, 12, 32, 0.03, az, 10);
  ovalo(281, 860, 13, 34, 0.03, az, 10);
  ovalo(281, 860, 4, 12, 0.03, az, 7);
  ovalo(300, 856, 11, 30, 0.03, az, 10);
  // black tags
  linea([[132, 720], [125, 724], [132, 729], [138, 721], [142, 729], [147, 721], [151, 729], [158, 721], [162, 729], [171, 722]], 0.03, NEG);
  ovalo(184, 738, 13, 13, 0.03, NEG, 10);
  linea([[178, 746], [192, 752], [196, 768], [186, 764]], 0.03, NEG);
  linea([[62, 715], [58, 745], [63, 775]], 0.03, NEG);
  // vertical tag at the right end
  linea([[711, 700], [721, 710]], 0.035, NEG);
  linea([[721, 700], [711, 710]], 0.035, NEG);
  linea([[721, 718], [711, 721], [721, 730], [711, 734]], 0.035, NEG);
  ovalo(716, 760, 6, 10, 0.035, NEG, 8);
  linea([[711, 778], [721, 788]], 0.035, NEG);
  linea([[721, 778], [711, 788]], 0.035, NEG);
  // faded green and purple tags under the coping
  linea([[414, 726], [425, 717], [440, 715], [452, 720]], 0.03, 0x86c4ae);
  linea([[476, 718], [488, 712], [484, 724], [496, 726]], 0.035, 0x6fbfa3);
  linea([[303, 712], [314, 708], [322, 715], [333, 708], [342, 713]], 0.04, 0x9a7c98);
  linea([[535, 702], [560, 697], [585, 703], [610, 696], [640, 703]], 0.04, 0x7d6580);
}
