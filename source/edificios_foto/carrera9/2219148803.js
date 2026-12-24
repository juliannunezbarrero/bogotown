export const medidas = { ancho: 13.2, fondo: 19.1, alto: 5.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TEAL = 0x55aebd, TEALD = 0x3c8c99, BLANCO = 0xdedcd5, GRIS = 0xa39c8e;
  const NAVY = 0x202c52, CELESTE = 0xa9d5e8, ROJO = 0xb93228, NARANJA = 0xd98643;
  const FIBRO = 0x8f8b84, OSCURO = 0x2b2d33;

  // ---------- corrugated sheet, waves along x ----------
  const corr = (x0, x1, z0, y0, z1, y1, paso, amp, mat, color) => {
    const n = Math.max(1, Math.round((x1 - x0) / paso)) * 4;
    const d = (x1 - x0) / n;
    const h = [0, 1, 0, -1];
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, b = a + d;
      const ha = h[i % 4] * amp, hb = h[(i + 1) % 4] * amp;
      cuad([a, y0 + ha, z0], [b, y0 + hb, z0], [b, y1 + hb, z1], [a, y1 + ha, z1], mat, color);
    }
  };

  // ---------- volumes ----------
  caja(8.72, 10.5, 0, 2.25, 0.1, 3.0, 'concreto', 0xc9c5bb);
  caja(10.45, 13.13, 0, 2.7, 0.1, 3.0, 'concreto', BLANCO);
  caja(10.45, 13.13, 2.7, 2.86, 0.1, 0.28, 'concreto', BLANCO);
  caja(8.9, 13.1, 0, 2.75, 3.0, 9.2, 'concreto', 0xbdb8ac);
  caja(8.95, 11.2, 0, 2.75, 9.2, 10.2, 'concreto', 0xbdb8ac);
  // upper floor, set back
  caja(10.55, 13.1, 2.65, 4.76, 1.3, 7.0, 'liso', TEAL);
  // rear volumes
  caja(0.2, 11.05, 0, 2.7, 10.12, 17.7, 'liso', 0x4b93ab);
  caja(11.05, 13.05, 0, 2.5, 14.9, 17.4, 'liso', 0x4b93ab);

  // ---------- rear roofs ----------
  const zm = 13.9;
  corr(0.2, 11.05, 10.12, 2.74, zm, 3.5, 0.45, 0.03, 'concreto', FIBRO);
  corr(0.2, 11.05, zm, 3.5, 17.7, 2.74, 0.45, 0.03, 'concreto', FIBRO);
  for (const x of [0.21, 11.04]) {
    cuad([x, 2.68, 10.12], [x, 2.68, 17.7], [x, 3.48, zm + 0.02], [x, 3.48, zm - 0.02], 'liso', 0x4b93ab);
  }
  caja(0.2, 11.05, 3.46, 3.56, zm - 0.1, zm + 0.1, 'concreto', 0x7e7a74);
  corr(11.05, 13.05, 14.9, 2.62, 17.4, 2.54, 0.4, 0.03, 'concreto', FIBRO);
  corr(8.92, 13.08, 7.0, 2.86, 9.2, 2.79, 0.35, 0.03, 'concreto', FIBRO);

  // ---------- low left roof over the door ----------
  corr(8.66, 10.5, -0.2, 2.34, 3.0, 2.78, 0.23, 0.035, 'concreto', 0x77736d);
  cuad([8.73, 2.25, 0.1], [8.73, 2.25, 3.0], [8.73, 2.76, 3.0], [8.73, 2.38, 0.1], 'concreto', GRIS);
  cuad([8.72, 2.24, 0.1], [10.45, 2.24, 0.1], [10.45, 2.36, 0.1], [8.72, 2.36, 0.1], 'liso', OSCURO);
  caja(8.66, 9.75, 2.12, 2.26, -0.04, 0.12, 'concreto', 0xaaa498);

  // ---------- metal door ----------
  caja(8.74, 9.32, 0.03, 2.12, 0.05, 0.11, 'metal', OSCURO);
  for (let i = 0; i < 6; i++) {
    const a = 8.76 + i * 0.095;
    caja(a, a + 0.045, 0.06, 2.09, 0.025, 0.055, 'metal', 0x3a3d45);
  }
  pano('frente', 8.78, 9.0, 0.25, 0.6, 0.02, 'liso', 0x4b6d8a);
  pano('frente', 9.05, 9.24, 0.15, 0.42, 0.02, 'liso', 0x8c4d45);

  // ---------- mural, traced from the front photo ----------
  const pt = (px, py, z) => {
    const x = Math.min(13.12, Math.max(9.38, 9.4 + (px - 165) / 129.3));
    let y = Math.max(0.02, (986 - py) / 118);
    y = Math.min(y, x < 10.5 ? 2.24 : 2.6);
    return [x, y, z];
  };
  const zc = (n) => 0.1 - 0.011 * n;
  const area = (a, b, c) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2;
  const pol = (ps, n, color) => {
    const q = ps.map(p => pt(p[0], p[1], zc(n)));
    for (let i = 1; i < q.length - 1; i++) {
      const a = q[0], b = q[i], c = q[i + 1];
      if (area(a, b, c) < 0.0002) continue;
      const m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, a[2]];
      cuad(a, b, c, m, 'liso', color);
    }
  };
  const disco = (cx, cy, rx, ry, n, color, k = 14) => {
    const ps = [];
    for (let i = 0; i < k; i++) {
      const t = i / k * Math.PI * 2;
      ps.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]);
    }
    pol(ps, n, color);
  };
  const linea = (x0, y0, x1, y1, w, n, color) => {
    const L = Math.hypot(x1 - x0, y1 - y0) || 1;
    const ux = -(y1 - y0) / L * w / 2, uy = (x1 - x0) / L * w / 2;
    pol([[x0 + ux, y0 + uy], [x1 + ux, y1 + uy], [x1 - ux, y1 - uy], [x0 - ux, y0 - uy]], n, color);
  };

  // white block band and orange ground
  pano('frente', 10.5, 13.12, 2.2, 2.84, 0.095, 'ladrillo', 0xdad8d2);
  pano('frente', 9.4, 13.12, 0.02, 2.2, 0.095, 'liso', NARANJA);
  // red clouds
  pol([[165, 765], [455, 765], [470, 880], [430, 986], [165, 986]], 1, ROJO);
  disco(245, 780, 85, 80, 1.3, ROJO, 18);
  disco(375, 800, 62, 74, 1.6, ROJO, 18);
  disco(492, 755, 76, 73, 1.9, ROJO, 20);
  disco(642, 730, 42, 36, 1.3, ROJO);
  // bare whitish patch on the left
  pol([[165, 738], [190, 738], [225, 766], [215, 800], [165, 830]], 2.2, 0xd9c4bb);
  pol([[172, 775], [196, 778], [190, 792], [172, 790]], 2.8, 0xf0ece6);
  // orange squares
  for (const s of [[480, 712, 28], [515, 738, 20], [425, 800, 24], [445, 835, 22], [415, 845, 16], [530, 700, 16], [632, 712, 18]]) {
    pol([[s[0], s[1]], [s[0] + s[2], s[1]], [s[0] + s[2], s[1] + s[2]], [s[0], s[1] + s[2]]], 2.6, 0xdf8c3c);
  }
  // white tag
  const tag = [[388, 758, 398, 770], [398, 770, 408, 752], [410, 768, 420, 752], [420, 752, 428, 770], [430, 755, 432, 770],
    [436, 755, 450, 755], [450, 755, 438, 770], [438, 770, 454, 770], [458, 756, 470, 768], [474, 754, 476, 769], [482, 768, 490, 754],
    [490, 754, 500, 768], [502, 756, 512, 766], [434, 778, 458, 776], [446, 782, 452, 798], [440, 748, 436, 738], [447, 746, 447, 734]];
  for (const l of tag) linea(l[0], l[1], l[2], l[3], 3.5, 2.9, 0xd9e6ee);

  // cat on a bicycle
  pol([[165, 838], [245, 872], [225, 896], [165, 862]], 2.4, 0xe8e4dc);
  pol([[165, 844], [238, 874], [224, 889], [165, 857]], 3, 0x35407e);
  linea(168, 852, 226, 880, 5, 3.6, 0xc8d640);
  pol([[318, 830], [402, 796], [414, 806], [385, 890], [330, 885]], 2.4, 0xe8e4dc);
  pol([[325, 836], [400, 803], [406, 810], [380, 882], [334, 878]], 3, 0x35407e);
  linea(398, 812, 366, 860, 6, 3.6, 0xc8d640);
  pol([[165, 940], [215, 880], [365, 880], [412, 915], [424, 986], [165, 986]], 2.7, 0xe8e4dc);
  pol([[170, 945], [220, 888], [360, 888], [404, 920], [415, 986], [170, 986]], 3.3, 0x2b3566);
  pol([[205, 818], [250, 826], [250, 850], [228, 842]], 3.6, 0xc9702c);
  pol([[318, 826], [370, 806], [350, 832], [322, 848]], 3.6, 0xc9702c);
  pol([[240, 800], [262, 780], [298, 780], [320, 806], [325, 850], [308, 885], [286, 896], [252, 885], [232, 855]], 3.9, 0x3a2620);
  pol([[244, 803], [264, 785], [296, 785], [315, 808], [320, 848], [304, 880], [286, 890], [256, 880], [238, 853]], 4.4, 0xd27a30);
  pol([[242, 800], [250, 768], [272, 746], [274, 762], [290, 770], [284, 790], [276, 818], [264, 796]], 4.9, 0xe9e9ea);
  pol([[245, 842], [276, 852], [270, 862], [250, 858]], 4.9, 0xf3efd8);
  pol([[284, 852], [314, 838], [312, 854], [290, 862]], 4.9, 0xf3efd8);
  linea(240, 834, 278, 850, 6, 5.4, 0x2a1c1a);
  linea(282, 850, 318, 830, 6, 5.4, 0x2a1c1a);
  disco(263, 855, 4, 4, 5.4, 0x1a1a1a, 6);
  disco(299, 852, 4, 4, 5.4, 0x1a1a1a, 6);
  disco(288, 872, 22, 14, 4.9, 0xe8d6b4, 10);
  pol([[280, 860], [298, 860], [289, 870]], 5.5, 0x2a1c1a);
  linea(270, 880, 308, 878, 3, 5.5, 0x2a1c1a);
  // handlebar and gloves
  linea(215, 885, 255, 908, 12, 4, 0xe3e9ec);
  linea(255, 908, 325, 908, 12, 4, 0xe3e9ec);
  linea(325, 908, 365, 882, 12, 4, 0xe3e9ec);
  linea(291, 908, 291, 986, 16, 4, 0xe3e9ec);
  disco(291, 910, 13, 14, 4.6, 0xd2c93b, 8);
  disco(218, 885, 20, 18, 4.6, 0xd27a30, 9);
  disco(360, 882, 22, 18, 4.6, 0xd27a30, 9);
  linea(192, 872, 198, 896, 8, 5.1, 0x222222);
  linea(384, 872, 380, 892, 8, 5.1, 0x222222);

  // graffiti letters: pale blue outline then navy fill
  const letra = (ps, g) => {
    let cx = 0, cy = 0;
    for (const p of ps) { cx += p[0] / ps.length; cy += p[1] / ps.length; }
    pol(ps.map(p => {
      const L = Math.hypot(p[0] - cx, p[1] - cy) || 1;
      return [p[0] + (p[0] - cx) / L * 8, p[1] + (p[1] - cy) / L * 8];
    }), 3 + g, CELESTE);
    pol(ps, 3.6 + g, NAVY);
  };
  letra([[572, 706], [598, 738], [590, 800], [545, 815], [553, 770]], 0);
  letra([[545, 790], [590, 790], [588, 900], [560, 950], [480, 960], [488, 870], [515, 820]], 0.3);
  letra([[425, 986], [445, 925], [495, 890], [560, 930], [560, 986]], 0.6);
  letra([[598, 752], [650, 758], [650, 850], [625, 870], [605, 820]], 0);
  letra([[600, 880], [650, 835], [650, 986], [585, 986]], 0.3);
  pol([[525, 806], [555, 838], [550, 846], [515, 820]], 5, 0xe9eef0);
  pol([[500, 838], [556, 850], [556, 864], [494, 860]], 5, 0xe9eef0);
  pol([[492, 880], [556, 874], [558, 888], [488, 906]], 5, 0xe9eef0);
  pol([[568, 806], [582, 850], [582, 885], [570, 900], [558, 880], [559, 845]], 5, 0x7fc0e2);
  pol([[569, 835], [575, 865], [569, 886], [563, 865]], 5.6, 0xe8e2b0);
  pol([[612, 790], [640, 772], [634, 815], [620, 830]], 5, 0xbfe0dc);
  pol([[615, 905], [642, 880], [638, 925], [612, 940]], 5, 0xe9eef0);
  linea(455, 965, 540, 925, 9, 5, 0x6fa9d6);

  // irregular mortar on top of the wall
  for (let i = 0; i < 9; i++) {
    const a = 10.5 + i * 0.29;
    caja(a, a + 0.24, 2.85, 2.88 + (i * 7 % 4) * 0.012, 0.11, 0.27, 'concreto', 0x9b958a);
  }

  // ---------- LOGROS sign ----------
  const s0 = 8.64, s1 = 10.26, zs = -0.12;
  caja(s0, s1, 2.42, 3.95, zs, zs + 0.08, 'metal', 0xf0f0ee);
  aviso('frente', s0 + 0.04, s1 - 0.04, 3.76, 3.91, zs - 0.012, 'REPARAMOS TODA CLASE DE BICICLETAS', {fondo: 0xf2f2f0, tinta: 0x55565a});
  aviso('frente', 9.3, s1 - 0.03, 2.77, 3.12, zs - 0.012, 'LOGROS', {fondo: 0xf2f2f0, tinta: 0x4a4b4e});
  aviso('frente', 8.7, s1 - 0.03, 2.46, 2.64, zs - 0.012, 'CEL.: 322 388 7918', {fondo: 0xf2f2f0, tinta: 0x77766f});
  const lista = ['BICICLETAS', 'PINTURA', 'ARREGLOS', 'MANTENIMIENTO', 'VENTAS', 'REPUESTOS'];
  for (let i = 0; i < lista.length; i++) {
    const y = 3.62 - i * 0.1;
    aviso('frente', 8.7, 8.98 + lista[i].length * 0.025, y, y + 0.075, zs - 0.012, lista[i], {fondo: 0xf2f2f0, tinta: 0xc9c9c9});
  }
  const trazo = (x0, y0, x1, y1, w, c) => {
    const L = Math.hypot(x1 - x0, y1 - y0) || 1, z = zs - 0.014;
    const ux = -(y1 - y0) / L * w / 2, uy = (x1 - x0) / L * w / 2;
    cuad([x0 + ux, y0 + uy, z], [x1 + ux, y1 + uy, z], [x1 - ux, y1 - uy, z], [x0 - ux, y0 - uy, z], 'liso', c);
  };
  const TI = 0x67686b;
  for (const c of [[9.6, 3.29], [9.84, 3.31]]) {
    for (let i = 0; i < 12; i++) {
      const t = i / 6 * Math.PI, u = (i + 1) / 6 * Math.PI;
      trazo(c[0] + 0.1 * Math.cos(t), c[1] + 0.1 * Math.sin(t), c[0] + 0.1 * Math.cos(u), c[1] + 0.1 * Math.sin(u), 0.016, TI);
    }
  }
  trazo(9.6, 3.29, 9.67, 3.43, 0.016, TI);
  trazo(9.67, 3.43, 9.81, 3.45, 0.016, TI);
  trazo(9.81, 3.45, 9.84, 3.31, 0.016, TI);
  trazo(9.67, 3.43, 9.73, 3.29, 0.016, TI);
  trazo(9.73, 3.29, 9.81, 3.45, 0.016, TI);
  trazo(9.68, 3.48, 9.76, 3.36, 0.04, TI);
  trazo(9.67, 3.47, 9.72, 3.63, 0.045, TI);
  trazo(9.72, 3.62, 9.82, 3.47, 0.022, TI);
  trazo(9.72, 3.69, 9.77, 3.69, 0.05, TI);
  trazo(8.8, 2.71, 8.93, 2.79, 0.05, 0x3a3b40);
  trazo(8.93, 2.79, 9.04, 2.72, 0.05, 0x7fb2cf);
  // sign frame, standing on the low roof
  for (const x of [8.72, 9.45, 10.2]) {
    caja(x, x + 0.04, 2.3, 3.85, -0.04, 0.0, 'metal', 0x77756f);
    caja(x, x + 0.04, 2.3, 2.42, 0.0, 0.6, 'metal', 0x77756f);
    cuad([x + 0.02, 3.6, 0], [x + 0.02, 3.66, 0], [x + 0.02, 2.46, 0.6], [x + 0.02, 2.4, 0.6], 'metal', 0x77756f);
  }
  for (let i = 0; i < 5; i++) caja(10.21, 10.235, 2.5 + i * 0.22, 2.52 + i * 0.22, -0.04, 0.5 - i * 0.1, 'metal', 0x85827a);

  // ---------- upper floor front ----------
  const zf = 1.3;
  ventana('frente', 11.0, 12.2, 3.62, 4.52, zf, {vidrio: 0x2f3338, marco: 0x5d4038, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
  ventana('frente', 12.45, 13.07, 3.62, 4.5, zf, {vidrio: 0x2f3338, marco: 0x5d4038, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
  // curtains against the glass
  pano('frente', 11.06, 11.17, 3.68, 4.46, zf - 0.03, 'liso', 0x9a8274);
  pano('frente', 11.2, 11.27, 3.68, 4.46, zf - 0.03, 'liso', 0xb7a698);
  pano('frente', 12.94, 13.01, 3.68, 4.44, zf - 0.03, 'liso', 0xc3bcb0);
  pano('frente', 10.55, 13.1, 2.7, 3.35, zf - 0.012, 'liso', TEALD);
  caja(10.95, 13.09, 3.54, 3.61, zf - 0.05, zf, 'liso', 0x6fbecb);
  // terracotta downpipe
  caja(10.7, 10.79, 2.7, 4.74, zf - 0.1, zf, 'liso', 0xc0673f);
  // maroon fascia and corrugated roof
  caja(10.5, 13.11, 4.72, 4.84, 1.0, 1.08, 'metal', 0x6e4a45);
  caja(10.5, 13.11, 4.76, 4.8, 1.08, 1.35, 'liso', 0x7d6a5c);
  corr(10.45, 13.11, 0.95, 4.89, 7.05, 4.8, 0.19, 0.03, 'concreto', 0x7c766f);

  // weathered left side of the upper floor
  pano('izq', 1.3, 4.2, 2.75, 4.75, 10.535, 'concreto', 0xa3977f);
  pano('izq', 4.2, 7.0, 2.75, 4.75, 10.535, 'concreto', 0xd3d3cb);
  for (let i = 0; i < 6; i++) {
    const a = 1.45 + i * 0.45;
    pano('izq', a, a + 0.12, 3.3 + (i % 3) * 0.25, 4.74, 10.523, 'concreto', 0x766d5d);
  }
  caja(10.5, 10.56, 4.68, 4.8, 1.08, 7.0, 'liso', 0x6e5a50);
  ventana('izq', 5.0, 6.1, 3.5, 4.35, 10.53, {vidrio: 0x39424a, marco: 0xd8d8d4, grosor: 0.05, nx: 2});

  // ---------- white corrugated canopy ----------
  corr(10.28, 13.12, -0.08, 3.3, 1.3, 3.48, 0.24, 0.035, 'liso', 0xe9e6dc);
  corr(10.28, 13.12, -0.08, 3.275, 1.3, 3.455, 0.24, 0.035, 'liso', 0xc9c4b6);
  caja(10.28, 13.12, 3.17, 3.26, 0.08, 0.16, 'metal', 0xd4d0c2);
  caja(10.28, 13.12, 3.32, 3.38, 0.75, 0.81, 'metal', 0xbab5a8);
  for (const x of [10.95, 12.9]) caja(x, x + 0.08, 2.8, 3.2, 0.12, 0.2, 'metal', 0x4b3a33);
  for (const x of [10.6, 11.8, 13.0]) {
    cuad([x, 3.17, 0.12], [x, 3.25, 0.12], [x, 3.45, 1.3], [x, 3.37, 1.3], 'metal', 0xbab5a8);
  }

  // ---------- right side ----------
  ventana('der', 3.0, 4.4, 3.6, 4.5, 13.1, {vidrio: 0x39424a, marco: 0x5d4038, grosor: 0.05, saliente: 0.03, nx: 2});
  // painted garden walls
  const COL = [0x2f7fa6, 0xd98a3a, 0x7d4b8f, 0x3f9c8c, 0xc94f3d, 0xd9c25a];
  for (let i = 0; i < 9; i++) {
    const a = 0.3 + i * 0.97, y = 0.3 + (i * 5 % 4) * 0.15;
    pano('der', a, a + 0.9, 0.1, 2.1, 13.138, 'liso', i % 2 ? 0x35798f : 0x3f8ba3);
    cuad([13.15, y, a + 0.1], [13.15, y + 0.35, a + 0.75], [13.15, y + 1.1, a + 0.6], [13.15, y + 0.8, a + 0.15], 'liso', COL[i % 6]);
    cuad([13.16, y + 0.25, a + 0.28], [13.16, y + 0.4, a + 0.6], [13.16, y + 0.8, a + 0.5], [13.16, y + 0.65, a + 0.28], 'liso', COL[(i * 2 + 3) % 6]);
  }
  ventana('der', 11.0, 12.2, 1.1, 2.1, 11.05, {vidrio: 0x3a454d, marco: 0xe0ded6, nx: 2});
  ventana('der', 12.9, 14.1, 1.1, 2.1, 11.05, {vidrio: 0x3a454d, marco: 0xe0ded6, nx: 2});

  // ---------- rear wing: courtyard front, left and back ----------
  for (const a of [1.0, 3.2, 6.6]) {
    ventana('frente', a, a + 1.3, 1.0, 2.1, 10.12, {vidrio: 0x3a454d, marco: 0xe0ded6, nx: 2});
  }
  caja(5.1, 6.0, 0, 2.1, 10.07, 10.13, 'metal', 0x4a4f58);
  pano('izq', 10.12, 17.7, 0, 0.5, 0.185, 'concreto', GRIS);
  for (const a of [1.4, 4.4, 7.4]) {
    ventana('fondo', a, a + 1.2, 1.2, 2.1, 17.7, {vidrio: 0x3a454d, marco: 0xe0ded6, nx: 2});
  }
  ventana('fondo', 11.4, 12.5, 3.55, 4.4, 7.0, {vidrio: 0x39424a, marco: 0x5d4038, grosor: 0.05, nx: 2});
}
