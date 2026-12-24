export const medidas = { ancho: 17.7, fondo: 17.9, alto: 4.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The photos show a fenced work lot: blue hoarding, gate, razor wire, tent behind.
  // Rear cabin, its glazing and the side/back walls are inferred.
  const AZUL = 0x143f9e, AZUL2 = 0x0e2f7c, NAVY = 0x14235c, NEGRO = 0x101114;
  const BLANCO = 0xc6c7ca, POSTE = 0x34343a, LILA = 0xb4b4d2, MORADO = 0x3a2f7d;
  const BLOQUE = 0x8d877b, ALAMBRE = 0x8b8e92;
  const H = 3.0, G0 = 7.4, G1 = 9.6, ZG = 1.0;

  // ---------- ground slab ----------
  caja(0.3, 17.7, 0, 0.06, 0, 13.5, 'concreto', 0xa39783);
  caja(5.3, 12.7, 0, 0.06, 13.5, 17.8, 'concreto', 0xa39783);

  // ---------- blue street hoarding ----------
  caja(0, G0, 0, H, 0, 0.07, 'liso', AZUL);
  caja(G1, 17.7, 0, H, 0, 0.07, 'liso', AZUL);
  // recessed gate returns
  caja(G0 - 0.07, G0, 0, H, 0.07, ZG, 'liso', AZUL);
  caja(G1, G1 + 0.07, 0, H, 0.07, ZG, 'liso', AZUL);
  // gate frame, lower bar and leaf opened inward
  caja(G0, G0 + 0.12, 0, H, ZG - 0.1, ZG, 'metal', AZUL2);
  caja(G1 - 0.12, G1, 0, H, ZG - 0.1, ZG, 'metal', AZUL2);
  caja(G0, G1, H - 0.12, H, ZG - 0.1, ZG, 'metal', AZUL2);
  caja(G0, G1, 2.3, 2.4, ZG - 0.1, ZG, 'metal', AZUL2);
  caja(G0 + 0.02, G0 + 0.08, 0.06, 2.3, ZG, ZG + 1.9, 'liso', AZUL);
  // sheet seams and top edge
  for (const x of [1.0, 2.7, 4.45, 6.1, 10.9, 12.4, 13.9, 15.4, 16.7]) {
    pano('frente', x, x + 0.02, 0, H, -0.006, 'liso', AZUL2);
  }
  pano('frente', 0, G0, H - 0.04, H, -0.007, 'liso', 0x2a58b5);
  pano('frente', G1, 17.7, H - 0.04, H, -0.007, 'liso', 0x2a58b5);
  for (const y of [0.6, 1.3, 1.95, 2.7]) {
    pano('frente', 0.96, 1.05, y, y + 0.09, -0.05, 'metal', 0x8a7f74);
    caja(0.98, 1.03, y + 0.02, y + 0.07, -0.05, 0, 'metal', 0x8a7f74);
  }
  // dirt along the base
  pano('frente', 0, G0, 0, 0.12, -0.007, 'liso', 0x47506a);
  pano('frente', G1, 17.7, 0, 0.12, -0.007, 'liso', 0x47506a);

  // ---------- painting helpers ----------
  const capa = n => -0.008 - n * 0.006;
  const lim = (v, a, b) => Math.min(b, Math.max(a, v));
  const pinta = (map, pts, color, n) => {
    const q = pts.map(p => {
      const m = map(p[0], p[1]);
      return [lim(m[0], 0.01, 17.69), lim(m[1], 0.02, 2.98), capa(n)];
    });
    cuad(q[0], q[1], q[2], q[3], 'liso', color);
  };
  const trazo = (map, pts, w, color, n) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = map(pts[i][0], pts[i][1]), b = map(pts[i + 1][0], pts[i + 1][1]);
      const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy);
      if (L < 0.01) continue;
      const ux = dx / L * w / 2, uy = dy / L * w / 2;
      const q = [
        [a[0] - ux - uy, a[1] - uy + ux], [b[0] + ux - uy, b[1] + uy + ux],
        [b[0] + ux + uy, b[1] + uy - ux], [a[0] - ux + uy, a[1] - uy - ux]
      ];
      if (q.some(p => p[0] < 0.01 || p[0] > 17.69 || p[1] < 0.02 || p[1] > 2.98)) continue;
      cuad([q[0][0], q[0][1], capa(n)], [q[1][0], q[1][1], capa(n)],
           [q[2][0], q[2][1], capa(n)], [q[3][0], q[3][1], capa(n)], 'liso', color);
    }
  };
  const anillo = (cx, cy, rx, ry, k) => {
    const r = [];
    for (let i = 0; i <= k; i++) {
      const t = i / k * Math.PI * 2;
      r.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    return r;
  };
  const m3 = (px, py) => [(px - 145) / 100, H - (py - 638) / 100];
  const m1 = (px, py) => [6.4 + (px - 648) / 100, H - (py - 645) / 95];
  const m2 = (px, py) => [8.3 + (px - 112) / 94, H - (py - 638) / 100];

  // ---------- big silver and black graffiti (left) ----------
  const plata = [
    [[150, 712], [215, 702], [215, 722], [150, 738]],
    [[150, 765], [190, 742], [190, 790], [150, 835]],
    [[150, 868], [245, 715], [292, 745], [185, 872]],
    [[300, 690], [348, 670], [345, 712], [298, 745]],
    [[215, 870], [345, 735], [460, 800], [330, 935]],
    [[360, 708], [425, 675], [465, 800], [440, 800]],
    [[425, 675], [525, 790], [520, 850], [465, 800]],
    [[480, 720], [528, 772], [575, 740], [515, 735]],
    [[465, 805], [525, 850], [600, 890], [345, 932]],
    [[160, 885], [215, 875], [320, 932], [250, 932]]
  ];
  for (const p of plata) trazo(m3, p.concat([p[0]]), 0.2, NEGRO, 0);
  for (const p of plata) pinta(m3, p, BLANCO, 1);
  for (const p of plata) trazo(m3, p.concat([p[0]]), 0.055, NEGRO, 2);
  pinta(m3, [[318, 815], [345, 788], [386, 832], [345, 882]], NEGRO, 3);
  pinta(m3, [[332, 818], [346, 806], [368, 832], [347, 858]], BLANCO, 4);
  trazo(m3, [[365, 735], [445, 800], [345, 925]], 0.09, NEGRO, 3);
  trazo(m3, [[238, 750], [235, 785], [205, 835]], 0.06, NEGRO, 3);
  trazo(m3, [[530, 800], [550, 832], [525, 850], [600, 890]], 0.09, NEGRO, 3);

  // small tags: turquoise, orange, black
  trazo(m3, [[625, 765], [668, 762], [628, 780], [668, 778]], 0.035, 0x8fc3d0, 1);
  trazo(m3, [[650, 790], [640, 830], [685, 800], [690, 835], [655, 815]], 0.035, 0x8fb4d0, 1);
  trazo(m3, [[570, 780], [600, 825], [612, 760], [625, 830]], 0.05, NEGRO, 0);
  trazo(m3, [[680, 830], [705, 800], [712, 835], [728, 812]], 0.05, NEGRO, 0);
  trazo(m3, [[615, 845], [650, 842], [625, 850], [622, 895], [640, 870], [655, 845], [650, 882],
    [675, 850], [668, 885], [692, 850], [690, 882], [716, 858]], 0.045, 0xe0a064, 2);
  trazo(m3, [[625, 892], [660, 885], [698, 888]], 0.035, 0xe0a064, 2);
  trazo(m3, [[615, 930], [630, 900], [640, 930], [655, 900]], 0.045, NEGRO, 1);
  trazo(m3, [[665, 930], [680, 900], [695, 930]], 0.045, NEGRO, 1);
  trazo(m3, [[636, 712], [650, 706], [664, 714], [690, 704]], 0.018, 0x5f82c8, 1);
  trazo(m3, [[640, 738], [662, 732], [684, 740]], 0.018, 0x5f82c8, 1);

  // ---------- hooded face with message ----------
  const llenaOval = (cx, cy, rx, ry, color, n) => {
    const k = 8;
    for (let i = 0; i < k; i++) {
      const a = -Math.PI / 2 + Math.PI * i / k, b = -Math.PI / 2 + Math.PI * (i + 1) / k;
      const ca = Math.max(0.03, Math.cos(a)), cb = Math.max(0.03, Math.cos(b));
      pinta(m1, [[cx - rx * ca, cy + ry * Math.sin(a)], [cx + rx * ca, cy + ry * Math.sin(a)],
        [cx + rx * cb, cy + ry * Math.sin(b)], [cx - rx * cb, cy + ry * Math.sin(b)]], color, n);
    }
  };
  trazo(m1, anillo(646, 736, 51, 69, 18), 0.035, LILA, 1);
  llenaOval(648, 742, 40, 60, LILA, 1);
  trazo(m1, anillo(648, 742, 41, 61, 18), 0.045, MORADO, 2);
  trazo(m1, [[610, 722], [648, 708], [688, 726]], 0.05, MORADO, 3);
  trazo(m1, [[612, 738], [648, 726], [686, 742]], 0.035, MORADO, 3);
  trazo(m1, anillo(634, 738, 12, 13, 8), 0.035, MORADO, 3);
  pinta(m1, [[618, 762], [634, 768], [638, 782], [624, 776]], MORADO, 3);
  pinta(m1, [[678, 762], [662, 768], [656, 782], [672, 776]], MORADO, 3);
  trazo(m1, [[638, 796], [648, 792], [660, 797]], 0.025, MORADO, 3);
  pinta(m1, [[626, 806], [672, 806], [722, 850], [556, 890]], LILA, 1);
  pinta(m1, [[556, 890], [722, 850], [718, 905], [585, 912]], LILA, 1);
  trazo(m1, [[626, 806], [556, 890], [585, 912], [718, 905], [722, 850], [672, 806]], 0.05, MORADO, 2);
  trazo(m1, [[632, 822], [662, 834]], 0.03, MORADO, 3);
  trazo(m1, [[632, 836], [662, 820]], 0.03, MORADO, 3);
  aviso('frente', 5.85, 7.0, 0.62, 0.84, capa(4), 'ESCUCHA MAS', {fondo: LILA, tinta: MORADO});
  aviso('frente', 5.95, 7.05, 0.38, 0.6, capa(4), 'HABLA MENOS', {fondo: LILA, tinta: MORADO});
  // white sparkle and yellow scribble
  trazo(m1, [[702, 785], [702, 815]], 0.03, 0xd5dcee, 3);
  trazo(m1, [[692, 800], [713, 800]], 0.03, 0xd5dcee, 3);
  trazo(m1, [[672, 664], [700, 672], [680, 680], [708, 692], [696, 700]], 0.015, 0x8c9a5a, 3);

  // ---------- bubble letters right of the gate ----------
  const burbuja = [
    [[318, 730], [270, 745], [268, 790], [300, 835], [285, 905]],
    [[400, 750], [350, 775], [335, 840], [350, 905], [400, 905]],
    [[425, 890], [430, 765], [475, 755], [480, 835], [440, 840]],
    [[520, 735], [525, 800], [530, 845], [570, 835]]
  ];
  for (const b of burbuja) trazo(m2, b, 0.56, NAVY, 0);
  for (const b of burbuja) trazo(m2, b, 0.42, BLANCO, 1);
  trazo(m2, [[312, 850], [330, 843], [348, 852]], 0.05, NAVY, 2);
  trazo(m2, [[330, 845], [330, 878], [352, 892], [360, 870]], 0.05, NAVY, 2);
  trazo(m2, [[318, 760], [300, 785], [318, 812]], 0.05, NAVY, 2);
  trazo(m2, [[385, 790], [372, 830], [390, 860]], 0.05, NAVY, 2);
  trazo(m2, anillo(452, 790, 7, 16, 8), 0.05, NAVY, 2);
  trazo(m2, [[500, 750], [502, 820]], 0.05, NAVY, 2);

  // ---------- black doodles, heart, orange arrow ----------
  trazo(m2, [[565, 765], [585, 735], [580, 700], [597, 715], [610, 695], [605, 725], [618, 740],
    [592, 750], [598, 770]], 0.06, NEGRO, 1);
  trazo(m2, [[650, 742], [636, 725], [643, 715], [651, 724], [660, 714], [664, 726], [650, 742]], 0.045, NEGRO, 1);
  trazo(m2, [[690, 745], [680, 730], [692, 692], [702, 715], [716, 705], [712, 728], [728, 735], [700, 745]], 0.05, NEGRO, 1);
  trazo(m2, anillo(604, 768, 19, 22, 10), 0.04, 0x5a1f35, 2);
  trazo(m2, [[640, 785], [670, 752], [710, 740], [745, 760], [752, 785]], 0.045, 0x3a66c4, 1);
  trazo(m2, [[678, 790], [685, 768], [695, 790]], 0.045, 0xd9a263, 2);
  trazo(m2, [[715, 788], [728, 755], [760, 722]], 0.045, 0xd9a263, 2);
  trazo(m2, [[740, 720], [763, 718], [757, 742]], 0.045, 0xd9a263, 2);

  // ---------- green block graffiti and pink tag ----------
  const verde = [
    [[755, 745], [843, 740], [846, 788], [780, 788]],
    [[846, 746], [914, 742], [916, 792], [848, 790]],
    [[917, 750], [955, 732], [990, 742], [990, 815]]
  ];
  for (const v of verde) trazo(m2, v.concat([v[0]]), 0.13, 0x86b5cf, 0);
  for (const v of verde) pinta(m2, v, 0x93a84a, 1);
  for (const v of verde) trazo(m2, v.concat([v[0]]), 0.04, 0x1d4a58, 2);
  pinta(m2, [[815, 750], [826, 750], [826, 760], [815, 760]], 0xd8dcd0, 3);
  trazo(m2, [[962, 660], [935, 672], [930, 692], [952, 694], [966, 672], [970, 694], [985, 664]], 0.035, 0xc97a9c, 2);
  trazo(m2, [[935, 706], [960, 697], [986, 702]], 0.03, 0xc97a9c, 2);

  // return wall of the gate: end of the lettering and small notice
  pano('izq', 0.12, 0.85, 0.75, 2.2, G1 - 0.008, 'liso', NAVY);
  pano('izq', 0.18, 0.78, 0.83, 2.12, G1 - 0.014, 'liso', BLANCO);
  pano('izq', 0.4, 0.7, 2.35, 2.62, G1 - 0.014, 'liso', 0x3f6fd0);
  pano('izq', 0.42, 0.54, 2.38, 2.56, G1 - 0.02, 'liso', 0xc23a4a);

  // ---------- posts and razor wire ----------
  for (const x of [1.0, 5.8, 11.5, 16.55]) {
    caja(x - 0.05, x + 0.05, 0, 3.97, 0.07, 0.17, 'metal', POSTE);
  }
  for (const y of [3.06, 3.6]) {
    caja(0.02, 17.68, y, y + 0.014, 0.11, 0.124, 'metal', ALAMBRE);
  }
  const N = 42, S = 10;
  for (let i = 0; i < N; i++) {
    const cx = 0.4 + i * (16.9 / (N - 1));
    const rx = 0.17 + 0.05 * ((i * 7) % 4) / 3, ry = 0.3;
    for (let j = 0; j < S; j++) {
      const a = j / S * Math.PI * 2, b = (j + 1) / S * Math.PI * 2;
      const P = (t, r) => [cx + (rx + r) * Math.cos(t), 3.31 + (ry + r) * Math.sin(t), 0.117 + 0.09 * Math.cos(t)];
      cuad(P(a, 0), P(b, 0), P(b, 0.02), P(a, 0.02), 'metal', ALAMBRE);
    }
  }
  // dark cloth caught on the wire
  cuad([1.05, 2.98, 0.1], [1.32, 2.98, 0.1], [1.26, 3.45, 0.1], [1.12, 3.7, 0.1], 'liso', 0x211c1c);
  cuad([1.3, 2.98, 0.1], [1.58, 2.98, 0.1], [1.56, 3.62, 0.1], [1.5, 3.4, 0.1], 'liso', 0x2b2422);

  // ---------- block walls around the lot ----------
  const muro = (x0, x1, z0, z1) => {
    caja(x0, x1, 0, 2.6, z0, z1, 'concreto', BLOQUE);
    caja(x0, x1, 2.6, 2.68, z0, z1, 'concreto', 0xa19c92);
  };
  muro(0.3, 0.45, 0.07, 13.4);
  muro(17.55, 17.7, 0.07, 13.4);
  muro(0.45, 5.45, 13.25, 13.4);
  muro(12.55, 17.55, 13.25, 13.4);
  muro(5.32, 5.45, 13.4, 17.75);
  muro(12.5, 12.63, 13.4, 17.75);
  muro(5.45, 12.5, 17.62, 17.75);
  // block courses and grey band on the side walls
  for (let k = 1; k < 12; k++) {
    const y = k * 0.21;
    pano('izq', 0.07, 13.4, y, y + 0.015, 0.294, 'concreto', 0x6d685f);
    pano('der', 0.07, 13.4, y, y + 0.015, 17.697, 'concreto', 0x6d685f);
  }
  pano('izq', 0.07, 13.4, 1.0, 1.18, 0.288, 'concreto', 0xa9a9a4);

  // ---------- pale tent showing above the hoarding ----------
  const tx0 = 1.4, tx1 = 6.6, tz0 = 5.5, tz1 = 10.7, ax = 4.0, az = 8.1, e = 0.04;
  for (const x of [tx0, tx1 - 0.08]) for (const z of [tz0, tz1 - 0.08]) {
    caja(x, x + 0.08, 0, 2.75, z, z + 0.08, 'metal', 0xb9babb);
  }
  const TELA = 0xc9c1b2, TELA2 = 0xb5ad9f;
  cuad([tx0, 2.75, tz0], [tx1, 2.75, tz0], [ax + e, 4.18, az - e], [ax - e, 4.18, az - e], 'liso', TELA);
  cuad([tx0, 2.75, tz1], [tx1, 2.75, tz1], [ax + e, 4.18, az + e], [ax - e, 4.18, az + e], 'liso', TELA);
  cuad([tx0, 2.75, tz0], [tx0, 2.75, tz1], [ax - e, 4.18, az + e], [ax - e, 4.18, az - e], 'liso', TELA2);
  cuad([tx1, 2.75, tz0], [tx1, 2.75, tz1], [ax + e, 4.18, az + e], [ax + e, 4.18, az - e], 'liso', TELA2);
  techo(ax - e, ax + e, az - e, az + e, 4.18, 'liso', TELA);
  pano('frente', tx0, tx1, 2.5, 2.75, tz0, 'liso', TELA);
  pano('fondo', tx0, tx1, 2.5, 2.75, tz1, 'liso', TELA);
  pano('izq', tz0, tz1, 2.5, 2.75, tx0, 'liso', TELA2);
  pano('der', tz0, tz1, 2.5, 2.75, tx1, 'liso', TELA2);

  // white canopy seen through the gate
  caja(G0, G1, 2.86, 2.9, ZG, 4.6, 'liso', 0xd3d1ca);
  caja(G0, G1, 2.42, 2.9, 4.56, 4.6, 'liso', 0xd3d1ca);
  caja(G0, G0 + 0.06, 0, 2.86, 4.5, 4.56, 'metal', 0x8d8f92);
  caja(G1 - 0.06, G1, 0, 2.86, 4.5, 4.56, 'metal', 0x8d8f92);

  // ---------- low site cabin at the back (inferred) ----------
  const zc = 14.0;
  caja(5.6, 12.35, 0, 2.5, zc, 17.5, 'liso', 0xcfd0cc);
  caja(5.5, 12.45, 2.5, 2.62, zc - 0.15, 17.6, 'metal', 0x8f9498);
  pano('frente', 5.6, 12.35, 0.06, 0.4, zc - 0.01, 'liso', AZUL);
  rejilla(5.75, 10.95, 0.85, 2.25, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, zc, {vidrio: 0x6f8794, marco: 0xe2e3e1, nx: 2});
  }, {margenX: 0.12, margenY: 0});
  ventana('frente', 11.15, 12.1, 0.1, 2.25, zc, {vidrio: 0x6f8794, marco: 0x4b5055, ny: 2});

  // construction materials inside the lot
  caja(13.2, 16.2, 0, 0.5, 8.0, 9.2, 'liso', 0x9a7a52);
  caja(13.5, 15.9, 0.5, 0.8, 8.1, 9.0, 'liso', 0xb08d60);
  caja(14.2, 16.4, 0, 0.9, 10.6, 11.8, 'ladrillo', 0x9c5a40);
}
