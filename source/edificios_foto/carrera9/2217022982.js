export const medidas = { ancho: 10.9, fondo: 4.9, alto: 6.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x171617, BLANCO = 0xe4e2de, GRIS = 0xbdbab7;
  const MURO = 0x918a7c, LAD = 0xa65f43, POSTE = 0x8b8475;
  const XG = 3.2, XD = 10.7, HG = 4.2;

  // ---------- drawing helpers for the murals (flat paint on the walls) ----------
  // stroke with thickness through a list of [x, y] points
  function trazo(pts, w, z, color){
    for (let i = 0; i < pts.length - 1; i++){
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy);
      if (l < 0.001) continue;
      const ux = dx / l * w * 0.3, uy = dy / l * w * 0.3;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      cuad([a[0] - ux + nx, a[1] - uy + ny, z], [b[0] + ux + nx, b[1] + uy + ny, z],
           [b[0] + ux - nx, b[1] + uy - ny, z], [a[0] - ux - nx, a[1] - uy - ny, z], 'liso', color);
    }
  }
  function elipse(cx, cy, rx, ry, z, color, n){
    for (let i = 0; i < n; i++){
      const t0 = -Math.PI / 2 + Math.PI * i / n, t1 = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const y0 = cy + ry * Math.sin(t0), y1 = cy + ry * Math.sin(t1);
      const w0 = Math.max(0.004, rx * Math.cos(t0)), w1 = Math.max(0.004, rx * Math.cos(t1));
      cuad([cx - w0, y0, z], [cx + w0, y0, z], [cx + w1, y1, z], [cx - w1, y1, z], 'liso', color);
    }
  }
  // photo position -> facade metres
  const P = (px, py) => [(px - 3) / 64.3, HG - (py - 655) / 71];
  const L = (lista) => lista.map(q => P(q[0], q[1]));
  const E = (px, py, rx, ry, z, color, n) => {
    const c = P(px, py);
    elipse(c[0], c[1], rx / 64.3, ry / 71, z, color, n);
  };

  // ---------- left shed: rendered wall with corrugated roof ----------
  caja(0, 3.0, 0, 4.35, 0, 4.9, 'concreto', MURO);
  cuad([0, 4.35, 0], [0, 4.35, 4.9], [0, 4.82, 4.9], [0, 4.44, 0], 'concreto', MURO);
  cuad([3.0, 4.35, 0], [3.0, 4.35, 4.9], [3.0, 4.82, 4.9], [3.0, 4.44, 0], 'concreto', MURO);
  pano('fondo', 0, 3.0, 4.35, 4.82, 4.9, 'concreto', MURO);
  pano('frente', 0, 3.0, 4.35, 4.44, 0, 'concreto', 0x6f685c);
  const ondas = 15, po = 3.1 / ondas;
  for (let i = 0; i < ondas; i++){
    const a = i * po, m = a + po / 2, b = a + po;
    cuad([a, 4.42, -0.2], [m, 4.52, -0.2], [m, 4.92, 4.9], [a, 4.82, 4.9], 'concreto', 0xa39a8a);
    cuad([m, 4.52, -0.2], [b, 4.42, -0.2], [b, 4.82, 4.9], [m, 4.92, 4.9], 'concreto', 0x81786a);
    cuad([a, 4.38, -0.2], [m, 4.48, -0.2], [m, 4.52, -0.2], [a, 4.42, -0.2], 'concreto', 0xb7ad9b);
    cuad([m, 4.48, -0.2], [b, 4.38, -0.2], [b, 4.42, -0.2], [m, 4.52, -0.2], 'concreto', 0xb7ad9b);
  }
  // loose bricks holding the sheets down
  caja(0.5, 0.75, 4.5, 4.62, 0.3, 0.45, 'ladrillo', LAD);
  caja(1.7, 1.95, 4.5, 4.62, 0.35, 0.5, 'ladrillo', LAD);

  // ---------- posts, white pipe and drain ----------
  caja(2.95, XG, 0, 5.32, -0.03, 0.22, 'concreto', POSTE);
  caja(XD, 10.9, 0, 5.32, -0.03, 0.22, 'concreto', 0x77706a);
  caja(2.95, 10.9, 5.2, 5.32, -0.04, 0.08, 'metal', 0xc9c2b4);
  caja(3.04, 3.09, 2.8, 5.45, -0.08, -0.03, 'liso', 0xb9c4bf);

  // ---------- yard behind the gate ----------
  caja(3.0, 10.9, 0, 0.06, 0.08, 3.3, 'concreto', 0x7f7b74);
  caja(10.72, 10.9, 0, 4.2, 0.2, 3.3, 'ladrillo', LAD);

  // ---------- rear brick volume, seen above the gate (depth inferred) ----------
  caja(3.0, 10.9, 0, 5.9, 3.2, 4.9, 'ladrillo', LAD);
  caja(3.0, 10.9, 5.9, 6.0, 3.05, 4.9, 'concreto', 0x6e6257);
  caja(3.0, 10.9, 4.5, 4.62, 3.14, 3.2, 'concreto', 0x9b8f80);
  rejilla(3.2, 10.7, 4.7, 5.65, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.2, {vidrio: 0x46525a, marco: 0xc8c4bc, nx: 3});
  }, {margenX: 0.13, margenY: 0});
  rejilla(3.2, 10.7, 1.1, 2.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.2, {vidrio: 0x46525a, marco: 0xc8c4bc, nx: 2});
  }, {margenX: 0.35, margenY: 0});
  rejilla(3.2, 10.7, 3.4, 4.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 4.9, {vidrio: 0x46525a, marco: 0xc8c4bc, nx: 2});
  }, {margenX: 0.7, margenY: 0});

  // ---------- black metal gate, two leaves ----------
  const XM = 7.1;
  caja(XG, XD, 0, HG, 0, 0.08, 'metal', NEGRO);
  caja(XG, XD, HG - 0.07, HG, -0.03, 0, 'metal', 0x252324);
  caja(XG, XD, 0.02, 0.1, -0.03, 0, 'metal', 0x252324);
  caja(XM - 0.05, XM - 0.01, 0, HG, -0.05, 0, 'metal', 0x2d2a2a);
  caja(XM + 0.01, XM + 0.05, 0, HG, -0.05, 0, 'metal', 0x2d2a2a);
  for (const x of [XG, 5.1, 9.0, XD - 0.05])
    caja(x, x + 0.05, 0, HG, -0.012, 0, 'metal', 0x2b2829);
  trazo([[XG + 0.1, 3.1], [5.1, 4.1], [XM - 0.1, 3.1]], 0.03, -0.01, 0x302d2d);
  trazo([[XM + 0.1, 3.1], [9.0, 4.1], [XD - 0.1, 3.1]], 0.03, -0.01, 0x302d2d);
  // spikes
  for (let i = 0; i <= 14; i++){
    const x = XG + 0.1 + i * (XD - XG - 0.23) / 14;
    caja(x, x + 0.03, HG, i % 2 ? 4.88 : 5.03, 0.02, 0.05, 'metal', 0x2a2422);
  }
  caja(XG, XD, 4.36, 4.39, 0.02, 0.05, 'metal', 0x3a2c26);
  caja(XG, XD, 4.68, 4.7, 0.02, 0.05, 'metal', 0x3a2c26);
  // address plate
  caja(6.52, 7.1, 4.38, 4.74, -0.01, 0.02, 'metal', 0x2b2d2e);
  aviso('frente', 6.54, 7.08, 4.56, 4.73, -0.02, 'AV.KRA 9', {fondo: 0x2b2d2e, tinta: 0xf0f0f0});
  aviso('frente', 6.54, 7.08, 4.39, 4.56, -0.02, '161-41', {fondo: 0x2b2d2e, tinta: 0xf0f0f0});

  // ---------- gate mural: face with crown ----------
  const Z1 = -0.018, Z2 = -0.026, Z3 = -0.034, Z4 = -0.042, Z5 = -0.05;
  const corona = L([[262, 770], [262, 742], [241, 722], [270, 718], [274, 684], [292, 706], [316, 684], [308, 712]]);
  trazo(corona, 0.2, Z1, BLANCO);
  E(350, 812, 109, 129, Z1, BLANCO, 22);
  E(256, 806, 19, 32, Z1, BLANCO, 8);
  E(256, 806, 14, 26, Z2, NEGRO, 8);
  E(350, 812, 103, 122, Z2, NEGRO, 22);
  cuad([...P(262, 760), Z3], [...P(246, 723), Z3], [...P(276, 722), Z3], [...P(300, 740), Z3], 'liso', GRIS);
  cuad([...P(275, 735), Z3], [...P(276, 692), Z3], [...P(294, 712), Z3], [...P(310, 725), Z3], 'liso', GRIS);
  E(350, 812, 96, 115, Z3, GRIS, 22);
  E(257, 806, 9, 20, Z3, GRIS, 6);
  trazo(corona, 0.08, Z4, NEGRO);
  const c1 = [
    [[268, 768], [290, 740], [330, 730], [380, 738], [425, 742]],
    [[300, 735], [298, 755], [312, 762], [322, 745]],
    [[285, 803], [340, 801], [444, 803]],
    [[290, 806], [300, 826], [325, 830], [345, 808]],
    [[378, 806], [392, 826], [420, 830], [440, 812]],
    [[377, 804], [376, 850], [360, 915]],
    [[345, 832], [342, 846], [358, 850]],
    [[272, 862], [295, 856], [312, 866], [330, 858], [346, 876]],
    [[272, 862], [290, 880], [320, 884], [346, 876]],
    [[408, 850], [398, 870], [382, 894]],
    [[396, 852], [410, 866]], [[390, 864], [404, 878]], [[383, 876], [397, 888]],
    [[250, 796], [260, 796], [254, 806], [261, 812], [252, 820]]
  ];
  for (const t of c1) trazo(L(t), 0.065, Z4, NEGRO);
  // brows, moustache hairs, scalp marks, freckles
  for (let i = 0; i < 7; i++){
    trazo(L([[290 + i * 8, 799], [297 + i * 8, 785]]), 0.05, Z4, NEGRO);
    trazo(L([[382 + i * 8.5, 797], [388 + i * 8.5, 784]]), 0.05, Z4, NEGRO);
    trazo(L([[276 + i * 10, 856], [281 + i * 10, 846]]), 0.04, Z4, NEGRO);
  }
  for (let i = 0; i < 10; i++){
    const x = 312 + (i % 5) * 21, y = i < 5 ? 712 + (i === 4 ? 8 : 0) : 730;
    trazo(L([[x - 5, y - 5], [x, y + 4], [x + 5, y - 5]]), 0.035, Z4, NEGRO);
    E(284 + (i % 5) * 14, 893 + (i < 5 ? 0 : 14), 2, 2, Z4, NEGRO, 3);
  }
  E(318, 813, 13, 7, Z5, NEGRO, 5);
  E(410, 814, 13, 7, Z5, NEGRO, 5);

  // ---------- gate mural: cat ----------
  const orejaI = [[482, 770], [484, 735], [497, 697], [526, 722]];
  const orejaD = [[580, 724], [608, 692], [640, 677], [658, 690], [657, 740], [646, 800]];
  trazo(L(orejaI), 0.24, Z1, BLANCO);
  trazo(L(orejaD), 0.24, Z1, BLANCO);
  E(563, 818, 96, 121, Z1, BLANCO, 22);
  E(563, 818, 90, 115, Z2, NEGRO, 22);
  cuad([...P(486, 770), Z3], [...P(497, 702), Z3], [...P(524, 726), Z3], [...P(530, 770), Z3], 'liso', GRIS);
  cuad([...P(582, 728), Z3], [...P(638, 681), Z3], [...P(654, 694), Z3], [...P(644, 800), Z3], 'liso', GRIS);
  E(563, 818, 83, 108, Z3, GRIS, 22);
  trazo(L(orejaI), 0.1, Z4, NEGRO);
  trazo(L(orejaD), 0.1, Z4, NEGRO);
  const c2 = [
    [[480, 794], [560, 791], [626, 790], [624, 830], [606, 880], [570, 925]],
    [[522, 790], [530, 768], [538, 790]],
    [[562, 789], [570, 766], [577, 789]],
    [[494, 852], [510, 864], [530, 856], [550, 866], [575, 858], [590, 846]],
    [[498, 856], [508, 884], [530, 899], [555, 890], [582, 854]],
    [[512, 884], [528, 876], [545, 890]],
    [[528, 846], [530, 858]],
    [[610, 752], [622, 726], [630, 748]],
    [[505, 728], [503, 712], [514, 722]]
  ];
  for (const t of c2) trazo(L(t), 0.07, Z4, NEGRO);
  for (const o of [[503, 820, 20], [564, 820, 25]]){
    E(o[0], o[1], o[2], 25, Z4, NEGRO, 10);
    E(o[0], o[1], o[2] - 5, 20, Z5, 0xd8d6d3, 10);
    E(o[0] + 2, o[1], 11, 14, -0.058, NEGRO, 8);
    E(o[0] + 4, o[1] - 4, 4, 5, -0.066, BLANCO, 5);
  }
  E(528, 846, 7, 5, Z5, NEGRO, 4);
  trazo(L([[604, 812], [604, 816]]), 0.05, Z4, NEGRO);
  trazo(L([[610, 828], [610, 832]]), 0.05, Z4, NEGRO);
  // white tag on the right and small yellow stroke
  trazo(L([[668, 742], [672, 790]]), 0.035, Z1, BLANCO);
  trazo(L([[662, 762], [684, 752]]), 0.035, Z1, BLANCO);
  trazo(L([[676, 798], [682, 764], [689, 800]]), 0.035, Z1, BLANCO);
  trazo(L([[666, 700], [682, 722], [689, 750]]), 0.035, Z1, BLANCO);
  trazo(L([[424, 911], [452, 913]]), 0.07, -0.058, 0xb5bd3c);
  // continuous weld line and bolt
  caja(XM - 0.16, XM + 0.16, 1.68, 1.75, -0.07, 0, 'metal', 0x3b3735);

  // ---------- graffiti on the left wall ----------
  pano('frente', 0.02, 1.68, 2.2, 4.0, -0.008, 'liso', 0xc3c1bc);
  pano('frente', 0.02, 1.62, 1.1, 2.3, -0.012, 'liso', 0xcdb990);
  pano('frente', 0.02, 2.93, 0.05, 0.8, -0.008, 'liso', 0x85898a);
  const manchas = [[0.25, 3.45, 0.13], [1.0, 3.55, 0.12], [1.5, 3.1, 0.13], [1.55, 2.6, 0.11],
                   [0.3, 1.45, 0.17], [1.35, 1.6, 0.16], [0.8, 1.3, 0.13], [1.5, 3.65, 0.08]];
  for (const m of manchas) elipse(m[0], m[1], m[2], m[2] * 1.15, -0.016, 0xd18b3c, 6);
  const letras = [
    [[0.42, 2.85], [0.24, 2.95], [0.18, 2.5], [0.24, 2.1], [0.42, 2.2]],
    [[0.56, 2.95], [0.56, 2.1]], [[0.56, 2.52], [0.78, 2.52]], [[0.78, 2.95], [0.78, 2.1]],
    [[0.92, 2.1], [0.94, 2.85], [1.03, 2.45], [1.13, 2.85], [1.16, 2.0]],
    [[1.5, 2.8], [1.34, 2.95], [1.28, 2.4], [1.34, 1.9], [1.52, 2.05]]
  ];
  for (const t of letras) trazo(t, 0.33, -0.022, 0xd18b3c);
  for (const t of letras) trazo(t, 0.24, -0.03, NEGRO);
  for (const t of letras) trazo(t, 0.15, -0.038, 0xaaa7a6);
  trazo([[1.55, 3.2], [1.68, 2.95]], 0.09, -0.038, NEGRO);
  elipse(1.62, 2.55, 0.11, 0.18, -0.03, NEGRO, 7);
  elipse(1.62, 2.55, 0.08, 0.14, -0.038, 0xc9c7c4, 7);
  trazo([[0.35, 3.62], [0.95, 3.66]], 0.03, -0.022, NEGRO);
  trazo([[0.55, 3.55], [0.65, 3.85], [0.76, 3.55]], 0.03, -0.022, NEGRO);
  const cinta = [[0.05, 1.25], [0.4, 1.3], [0.75, 1.05], [1.1, 1.15], [1.4, 0.75], [1.75, 0.65], [1.95, 0.8]];
  trazo(cinta, 0.17, -0.022, 0x9fc0bb);
  trazo(cinta, 0.05, -0.03, 0x25272b);
  trazo([[0.7, 0.7], [0.9, 0.3]], 0.25, -0.016, 0x4f7f9f);
  trazo([[2.1, 0.55], [2.4, 0.2]], 0.25, -0.016, 0x4f7f9f);
  trazo([[2.6, 0.6], [2.75, 0.25]], 0.18, -0.016, 0xb9a56a);

  // framed head with mohawk
  pano('frente', 1.76, 2.92, 1.35, 3.85, -0.01, 'liso', 0x54718a);
  pano('frente', 1.82, 2.87, 1.4, 3.78, -0.018, 'liso', 0xb9bcb8);
  trazo([[1.95, 3.62], [2.3, 3.45], [2.75, 3.64]], 0.07, -0.024, 0x54718a);
  for (let i = 0; i < 17; i++){
    const t = Math.PI * (1.08 - i * 1.0 / 16);
    const c = Math.cos(t), s = Math.sin(t);
    trazo([[2.38 + 0.26 * c, 2.48 + 0.4 * s], [2.36 + 0.5 * c, 2.5 + 0.83 * s]], 0.13, -0.026, 0x1f2022);
  }
  elipse(2.4, 2.2, 0.37, 0.72, -0.034, NEGRO, 12);
  elipse(2.4, 2.2, 0.33, 0.67, -0.042, 0xd3d0cb, 12);
  pano('frente', 2.14, 2.76, 2.3, 2.5, -0.05, 'liso', 0x7d3a30);
  pano('frente', 2.17, 2.75, 2.1, 2.3, -0.05, 'liso', NEGRO);
  for (let i = 0; i < 5; i++)
    pano('frente', 2.2 + i * 0.11, 2.27 + i * 0.11, 2.15, 2.24, -0.058, 'liso', i % 2 ? 0xc9c3b4 : 0x9c4a3a);
  cuad([2.42, 2.05, -0.05], [2.56, 1.92, -0.05], [2.44, 1.88, -0.05], [2.38, 1.9, -0.05], 'liso', 0x8d3a31);
  trazo([[2.24, 1.78], [2.4, 1.72], [2.58, 1.8]], 0.04, -0.05, NEGRO);
  for (let i = 0; i < 6; i++){
    trazo([[2.22 + i * 0.07, 1.7], [2.23 + i * 0.07, 1.62]], 0.025, -0.05, NEGRO);
    elipse(2.22 + i * 0.07, 2.64 + (i % 2) * 0.07, 0.016, 0.02, -0.05, NEGRO, 3);
  }
  pano('frente', 1.72, 2.93, 0.98, 1.36, -0.026, 'liso', NEGRO);
  aviso('frente', 1.77, 2.89, 1.03, 1.31, -0.036, 'ALMORRANA', {fondo: 0xd8d5cf, tinta: 0x1a1a1a});
}
