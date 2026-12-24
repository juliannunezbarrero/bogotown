export const medidas = { ancho: 10.8, fondo: 22.1, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.8, F = 22.1, XB = 7.0, ZR = -1.2;
  const BLANCO = 0xd9dadb, BLANCO2 = 0xd2d4d5, NEGRO = 0x17181c, AZUL = 0x2c3f78, CELESTE = 0x86bdd6;
  const OSCURO = 0x232326, VERDE = 0x3f4a34, GRIS = 0xa9abac;

  // ---------- Massing ----------
  caja(0, W, 0, 3.0, 0.3, F, 'concreto', 0x6d6b69);
  caja(0, XB, 3.0, 11.2, 0, 17, 'liso', BLANCO);
  caja(XB, W, 2.8, 11.4, ZR, 17, 'liso', BLANCO2);
  caja(0, W, 3.0, 8.4, 17, F, 'concreto', 0xb5b2ab);
  techo(0.02, XB - 0.02, 0.02, 16.98, 11.215, 'concreto', 0x77756f);
  techo(XB + 0.02, W - 0.02, ZR + 0.02, 16.98, 11.415, 'concreto', 0x77756f);
  techo(0.02, W - 0.02, 17.02, F - 0.02, 8.415, 'concreto', 0x77756f);

  // ---------- Mural helpers (picture coordinates to wall coordinates) ----------
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const L = (px, py) => {
    const a = 145 - (py - 290) * 7 / 390, b = 392 + (py - 290) * 48 / 390;
    return [cl((px - a) / (b - a) * XB, 0.02, XB - 0.02), cl(11.1 - (py - 290) * 8.1 / 390, 3.02, 11.18)];
  };
  const R = (px, py) => {
    const a = 412 + (py - 275) * 58 / 405, b = 515 + (py - 275) * 100 / 405;
    return [cl(XB + (px - a) / (b - a) * (W - XB), XB + 0.02, W - 0.02), cl(11.3 - (py - 275) * 0.02116, 4.0, 11.38)];
  };
  const zDe = (M, n) => (M === L ? 0 : ZR) - 0.012 * n;
  const poli = (M, pts, n, color) => {
    const z = zDe(M, n);
    const q = pts.map(p => { const m = M(p[0], p[1]); return [m[0], m[1], z]; });
    for (let i = 1; i < q.length - 1; i += 2) {
      if (i + 2 < q.length) cuad(q[0], q[i], q[i + 1], q[i + 2], 'liso', color);
      else {
        const m = [(q[0][0] + q[i + 1][0]) / 2, (q[0][1] + q[i + 1][1]) / 2, z];
        cuad(q[0], q[i], q[i + 1], m, 'liso', color);
      }
    }
  };
  const elipse = (M, cx, cy, rx, ry, n, color, lados) => {
    const k = lados || 16, pts = [];
    for (let i = 0; i < k; i++) {
      const t = i / k * Math.PI * 2;
      pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    poli(M, pts, n, color);
  };
  const trazo = (M, pts, g, n, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy) || 1;
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      poli(M, [[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]], n, color);
    }
  };
  const texto = (M, x0, x1, y0, y1, n, t, fondo, tinta) => {
    const a = M(x0, (y0 + y1) / 2), b = M(x1, (y0 + y1) / 2);
    aviso('frente', a[0], b[0], M(x0, y1)[1], M(x0, y0)[1], zDe(M, n), t, {fondo, tinta});
  };

  // ---------- Mural, left plane ----------
  poli(L, [[222, 560], [262, 545], [300, 608], [308, 645], [215, 645]], 1, CELESTE);
  poli(L, [[405, 575], [430, 565], [438, 672], [418, 672]], 1, CELESTE);
  for (let k = 0; k < 15; k++) {
    const y = 384 + k * 16.6, fin = y < 440 ? 212 : (y < 555 ? 200 : 246 - (y - 555) * 0.25), pts = [];
    for (let i = 0; i <= 12; i++) {
      const px = 146 + (fin - 146) * i / 12;
      pts.push([px, y + 5 * Math.sin(px * 0.24 + k * 0.7) + (px - 146) * 0.1]);
    }
    trazo(L, pts, 8, 2, NEGRO);
  }
  // hair and face
  poli(L, [[213, 465], [209, 400], [221, 368], [255, 342], [310, 331], [370, 334], [401, 350], [414, 440], [412, 480]], 3, NEGRO);
  trazo(L, [[232, 358], [258, 339], [310, 329], [370, 332], [399, 347]], 9, 4, 0x4058a8);
  for (let i = 0; i < 15; i++) {
    const x = 226 + i * 11.5;
    trazo(L, [[x, 366 - 14 * Math.sin(i / 14 * Math.PI)], [x + 4, 386 - 20 * Math.sin(i / 14 * Math.PI)]], 1.6, 4, 0x6b6e75);
  }
  const cara = [[248, 400], [270, 376], [330, 369], [385, 375], [404, 415], [418, 470], [415, 530], [395, 572], [362, 600], [330, 609], [295, 596], [270, 560], [256, 510], [245, 450]];
  poli(L, cara, 5, 0xe2e3e4);
  trazo(L, cara.concat([cara[0]]), 4, 6, AZUL);
  poli(L, [[386, 385], [403, 420], [415, 470], [412, 528], [394, 566], [400, 480]], 6, 0xc3c8d0);
  // brows and eyes
  trazo(L, [[247, 439], [262, 427], [278, 425], [299, 435]], 7, 7, NEGRO);
  trazo(L, [[336, 433], [355, 424], [378, 424], [400, 438]], 8, 7, NEGRO);
  [[280, 458, 18], [369, 455, 22]].forEach(o => {
    elipse(L, o[0], o[1], o[2], 9, 6, NEGRO, 12);
    elipse(L, o[0], o[1] + 1, o[2] - 3, 6, 7, 0xeef0f2, 12);
    elipse(L, o[0] + 1, o[1], 6.5, 6.5, 8, 0x59616e, 10);
    elipse(L, o[0] + 1, o[1], 3, 3, 9, NEGRO, 8);
    trazo(L, [[o[0] - o[2], o[1] - 5], [o[0], o[1] - 14], [o[0] + o[2], o[1] - 5]], 2, 7, 0x44474e);
  });
  // nose
  poli(L, [[311, 460], [318, 460], [321, 488], [306, 493]], 6, 0xaeb2b8);
  trazo(L, [[308, 484], [304, 495], [314, 499], [326, 503], [338, 498], [347, 498], [345, 484]], 3, 7, 0x33353b);
  // lips
  poli(L, [[336, 517], [350, 511], [370, 529], [356, 546], [335, 554], [315, 547], [303, 532], [319, 513]], 7, 0x202a58);
  poli(L, [[336, 520], [350, 515], [363, 528], [336, 526], [310, 531], [320, 517]], 8, 0x38498a);
  poli(L, [[314, 533], [338, 527], [360, 531], [338, 541]], 9, 0xf2f2f2);
  elipse(L, 338, 583, 3, 4, 7, NEGRO, 8);
  // neck
  trazo(L, [[296, 606], [303, 625], [306, 646]], 3, 6, NEGRO);
  trazo(L, [[408, 578], [412, 615], [424, 648]], 4, 6, NEGRO);
  trazo(L, [[300, 612], [345, 618], [405, 607]], 3, 6, AZUL);
  // left headphone
  elipse(L, 203, 497, 20, 43, 7, 0x1c2850, 16);
  elipse(L, 201, 497, 13, 33, 8, 0x3a508e, 14);
  elipse(L, 236, 506, 28, 58, 8, NEGRO, 18);
  elipse(L, 236, 506, 23, 52, 9, 0x293a6e, 18);
  for (let i = 0; i < 8; i++) trazo(L, [[218, 471 + i * 10], [254, 469 + i * 10]], 1.8, 10, 0x141c38);
  trazo(L, [[222, 452], [222, 492], [230, 492], [230, 452]], 2, 11, NEGRO);
  // small blue scribbles
  for (let i = 0; i < 12; i++) {
    const x = 238 + (i * 17) % 42, y = 572 + (i * 23) % 56;
    trazo(L, [[x, y], [x + 7, y - 6], [x + 10, y + 5]], 2, 3, 0x24668c);
  }
  // lettering
  texto(L, 166, 232, 314, 340, 2, 'ORGULLOSOS', BLANCO, 0x5562b4);
  texto(L, 184, 226, 341, 353, 2, 'DE LO QUE', BLANCO, 0xc58a3c);
  texto(L, 172, 246, 354, 380, 2, 'SOMOS', BLANCO, 0x4a63bd);
  texto(L, 283, 368, 297, 327, 2, 'SOMOS', BLANCO, 0x25262a);
  texto(L, 264, 300, 464, 475, 10, 'NECTAR', 0xe2e3e4, 0x777b82);
  texto(L, 314, 372, 558, 573, 10, 'SOMOS MUSICA', 0xe2e3e4, 0x55585f);
  texto(L, 318, 398, 624, 646, 2, 'Mamillas', BLANCO, NEGRO);

  // Panel joints and the projecting vertical rib
  [4.35, 5.7, 7.05, 8.4, 9.75].forEach(y => pano('frente', 0.02, XB - 0.02, y, y + 0.025, -0.15, 'liso', 0x8f9396));
  [1.25, 2.45, 4.9, 6.1].forEach(x => pano('frente', x, x + 0.025, 3.02, 11.18, -0.15, 'liso', 0x989b9e));
  caja(3.66, 3.8, 3.0, 11.65, -0.2, 0, 'metal', 0xc3c5c6);
  caja(0, 0.08, 3.0, 11.2, -0.16, 0, 'liso', 0x55575a);

  // ---------- Return between the two planes ----------
  pano('izq', ZR + 0.02, -0.02, 5.2, 9.75, XB - 0.015, 'liso', NEGRO);
  pano('izq', ZR + 0.02, -0.02, 4.0, 5.2, XB - 0.015, 'liso', CELESTE);
  pano('izq', ZR + 0.02, -0.02, 6.1, 6.5, XB - 0.03, 'liso', 0xd5d7da);

  // ---------- Mural, right plane ----------
  poli(R, [[424, 372], [545, 365], [604, 608], [456, 612]], 1, CELESTE);
  poli(R, [[505, 385], [545, 362], [604, 610], [535, 610], [520, 470]], 2, 0xc9d3d8);
  for (let i = 0; i < 190; i++) {
    const t = (i * 0.61803) % 1, s = (i * 0.38197 + 0.13 * Math.sin(i)) % 1;
    const y = 368 + 238 * t;
    const x0 = 500 + (y > 555 ? -26 : 0), x1 = 530 + (y - 340) * 0.25;
    const x = x0 + (x1 - x0) * Math.abs(s), a = i * 2.4;
    const dx = 7 * Math.cos(a), dy = 7 * Math.sin(a);
    trazo(R, [[x - dx, y - dy], [x + dy * 0.6, y - dx * 0.6], [x + dx, y + dy]], y > 410 ? 3.4 : 2, 3, NEGRO);
  }
  // hair, headband, headphone
  poli(R, [[422, 348], [440, 358], [462, 395], [474, 445], [472, 560], [454, 572], [444, 500]], 4, NEGRO);
  trazo(R, [[424, 344], [448, 358], [470, 385], [484, 420], [492, 465]], 8, 5, NEGRO);
  trazo(R, [[426, 351], [448, 367], [466, 393], [478, 428], [484, 460]], 3, 6, 0x4668b4);
  poli(R, [[444, 425], [462, 428], [466, 455], [447, 455]], 6, 0x585c66);
  elipse(R, 486, 508, 18, 48, 5, 0x1b274d, 16);
  elipse(R, 469, 509, 25, 61, 6, NEGRO, 18);
  elipse(R, 470, 509, 21, 55, 7, 0x2c3f78, 18);
  for (let i = 0; i < 8; i++) trazo(R, [[455, 474 + i * 10], [486, 472 + i * 10]], 1.8, 8, 0x141c38);
  trazo(R, [[494, 440], [500, 480], [501, 525], [492, 555]], 3, 8, 0x4a64a8);
  // bottle
  poli(R, [[541, 464], [557, 464], [562, 496], [541, 496]], 5, 0xa9d4b6);
  poli(R, [[541, 496], [562, 496], [578, 522], [527, 522]], 5, 0xa9d4b6);
  poli(R, [[527, 522], [578, 522], [585, 607], [534, 607]], 5, 0x9fcfae);
  poli(R, [[540, 462], [557, 462], [558, 472], [541, 472]], 6, 0xe0ece2);
  texto(R, 533, 577, 534, 547, 6, 'GUARDIEN', 0xc6e2cc, 0x3f8a5c);
  texto(R, 534, 579, 549, 570, 6, 'NECTAR', 0xc6e2cc, 0x4f9a6a);
  // tag at the top
  texto(R, 428, 512, 308, 352, 2, 'NECTAR', BLANCO2, NEGRO);
  trazo(R, [[470, 376], [492, 384], [508, 378], [528, 372]], 4, 5, NEGRO);
  [5.3, 6.65, 8.0, 9.4].forEach(y => pano('frente', XB + 0.02, W - 0.02, y, y + 0.025, ZR - 0.12, 'liso', 0x7f868b));
  [8.25, 9.55].forEach(x => pano('frente', x, x + 0.025, 4.0, 11.38, ZR - 0.12, 'liso', 0x8b9094));

  // Shop sign over the right storefront
  caja(XB, W, 2.75, 4.0, ZR - 0.15, ZR, 'liso', 0xd3cec2);
  aviso('frente', 7.9, 9.4, 3.05, 3.8, ZR - 0.17, 'TALL', {fondo: 0xd3cec2, tinta: 0x1c1c1c});
  aviso('frente', 9.42, 10.2, 3.02, 3.42, ZR - 0.17, 'Point', {fondo: 0xd3cec2, tinta: 0x1c1c1c});
  pano('frente', XB, W, 2.75, 2.82, ZR - 0.17, 'metal', 0x77736b);

  // ---------- Ground floor ----------
  // Dark PRESEA front
  caja(0, 3.7, 0, 3.0, 0.05, 0.3, 'liso', OSCURO);
  for (let i = 0; i < 16; i++) pano('frente', 0.25, 3.45, 0.12 + i * 0.145, 0.145 + i * 0.145, 0.035, 'metal', 0x3b3b40);
  aviso('frente', 1.95, 3.25, 2.5, 2.92, 0.02, 'PRESEA', {fondo: 0x1b1b1e, tinta: 0xe6e4dc});
  caja(3.4, 3.58, 2.1, 2.28, 0.0, 0.05, 'liso', 0xd1ad3a);
  // Green hipped canopy
  const V = 0x24382f;
  cuad([0.45, 3.0, -1.15], [3.55, 3.0, -1.15], [2.6, 3.8, 0], [1.4, 3.8, 0], 'liso', V);
  cuad([0.45, 3.0, -1.15], [1.4, 3.8, 0], [0.92, 3.4, 0], [0.45, 3.0, 0], 'liso', 0x1d2e27);
  cuad([3.55, 3.0, -1.15], [2.6, 3.8, 0], [3.07, 3.4, 0], [3.55, 3.0, 0], 'liso', 0x1d2e27);
  caja(0.45, 3.55, 2.93, 3.01, -1.15, 0.1, 'liso', 0x1f3029);

  // Eyewear shop with display racks
  caja(3.7, 3.82, 0, 3.0, 0.02, 0.3, 'metal', 0x8b8b8a);
  caja(3.82, 5.9, 0, 0.18, 0.1, 0.3, 'concreto', 0x5b5a58);
  caja(3.7, XB, 2.65, 3.0, 0.02, 0.3, 'liso', 0x353538);
  ventana('frente', 3.85, 5.88, 0.18, 2.65, 0.28, {vidrio: 0x4b4645, marco: 0x9a9a98, nx: 3, ny: 1});
  const tonos = [0xb5493c, 0xc99a3f, 0x4a7391, 0x9b9a94, 0x7c3f5b, 0x4d7a57];
  rejilla(3.95, 5.78, 0.35, 2.5, 9, 10, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y0 + (y1 - y0) * 0.4, 0.2, 'liso', tonos[(i * 5 + j * 2) % 6]);
  }, {margenX: 0.03, margenY: 0.03});

  // Folded white lattice shutters
  const persiana = (x0, x1, z) => {
    caja(x0, x1, 0, 2.8, z, 0.3, 'metal', 0xb9bab8);
    const n = Math.max(2, Math.round((x1 - x0) / 0.13));
    for (let i = 0; i < n; i++) {
      const x = x0 + (i + 0.3) * (x1 - x0) / n;
      caja(x, x + 0.05, 0.03, 2.75, z - 0.05, z, 'metal', 0xe4e4e0);
    }
  };
  persiana(5.9, 6.95, 0.1);
  persiana(9.9, 10.75, -1.0);

  // Clothing store, recessed below the projecting volume
  ventana('frente', 7.05, 8.0, 0.1, 2.72, 0.28, {vidrio: 0x2f3437, marco: 0x2a2a2c, ny: 1});
  ventana('frente', 8.0, 9.15, 0.04, 2.72, 0.28, {vidrio: 0x262b2e, marco: 0x2a2a2c, nx: 2});
  ventana('frente', 9.15, 9.88, 0.1, 2.72, 0.28, {vidrio: 0x2f3437, marco: 0x2a2a2c, ny: 1});
  caja(8.53, 8.57, 0.9, 1.6, 0.16, 0.24, 'metal', 0xc8c8c8);
  caja(XB, XB + 0.14, 0, 2.8, ZR + 0.05, ZR + 0.25, 'metal', 0xc9c9c5);
  caja(XB, 9.9, 0, 0.04, ZR + 0.1, 0.3, 'concreto', 0x8c8a86);

  // ---------- Right side wall ----------
  [2.9, 5.0, 7.1, 9.2].forEach((y, k) => {
    if (k > 0) pano('der', ZR + 0.12, 0.7, y, y + 1.25, W + 0, 'liso', 0x2b2e33);
  });
  [4.2, 6.3, 8.4, 10.5].forEach(y => pano('der', ZR + 0.02, 16.9, y, y + 0.03, W, 'concreto', 0x8d8d89));
  for (let i = 0; i < 5; i++) pano('der', 1.2 + i * 3.4, 1.45 + i * 3.4, 3.0, 11.3, W, 'concreto', 0xb3b1ab);
  // Left party wall
  for (let i = 0; i < 5; i++) pano('izq', 0.6 + i * 3.6, 0.85 + i * 3.6, 3.0, 11.1, 0, 'concreto', 0xb3b1ab);

  // ---------- Back ----------
  rejilla(0.6, 10.2, 3.5, 8.1, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, F - 0.07, {vidrio: 0x53616a, marco: 0x6f7173, nx: 2});
  }, {margenX: 0.45, margenY: 0.5});
  rejilla(0.6, 10.2, 8.8, 10.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 17, {vidrio: 0x53616a, marco: 0x6f7173, nx: 2});
  }, {margenX: 0.45, margenY: 0.35});
  pano('fondo', 4.8, 5.8, 0, 2.2, F, 'metal', 0x4a4c4e);

  // ---------- Roof terrace ----------
  // Planted parapet
  caja(0, XB, 11.2, 11.7, 0, 0.3, 'liso', VERDE);
  caja(XB, W, 11.4, 11.95, ZR, ZR + 0.3, 'liso', VERDE);
  caja(XB, XB + 0.2, 11.4, 11.95, ZR + 0.3, 1.5, 'liso', VERDE);
  caja(W - 0.2, W, 11.4, 11.95, ZR + 0.3, 6, 'liso', VERDE);
  caja(0, 0.2, 11.2, 11.7, 0.3, 6, 'liso', VERDE);
  for (let i = 0; i < 36; i++) {
    const x = 0.02 + i * 0.3, der = x >= XB;
    if (!der && x + 0.2 > XB) continue;
    const y = der ? 11.95 : 11.7, z = der ? ZR : 0;
    caja(x, Math.min(W, x + 0.2), y - 0.35, y + 0.03 + 0.05 * (i % 3), z + 0.02 - (i % 2) * 0.05, z + 0.25, 'liso', i % 2 ? 0x4c5a3a : 0x343f2c);
  }
  // Enclosed terrace volumes
  caja(0.2, 5.5, 11.2, 12.3, 1.8, 11, 'liso', 0x2c2b2b);
  caja(7.3, 10.6, 11.4, 12.4, 0.8, 11, 'liso', 0x2c2b2b);
  ventana('frente', 0.5, 5.2, 11.35, 12.2, 1.8, {vidrio: 0x3a4246, marco: 0x1e1e1f, nx: 5});
  ventana('frente', 7.5, 10.4, 11.55, 12.3, 0.8, {vidrio: 0x3a4246, marco: 0x1e1e1f, nx: 3});
  // Posts and corrugated canopies
  [0.15, 1.9, 3.6, 5.3].forEach(x => caja(x, x + 0.08, 11.2, 12.3, 0.3, 0.38, 'metal', 0x2a2a2a));
  [7.1, 8.8, 10.6].forEach(x => caja(x, x + 0.08, 11.4, 12.4, ZR + 0.3, ZR + 0.38, 'metal', 0x2a2a2a));
  caja(0.02, 5.55, 12.28, 12.4, 0.1, 11.2, 'metal', 0x2b2c2f);
  caja(7.02, W - 0.02, 12.38, 12.5, ZR + 0.05, 11.2, 'metal', 0x2b2c2f);
  for (let i = 0; i < 22; i++) caja(0.05 + i * 0.25, 0.17 + i * 0.25, 12.22, 12.48, 0.05, 11.2, 'metal', 0x3a3b3f);
  for (let i = 0; i < 15; i++) caja(7.04 + i * 0.25, 7.16 + i * 0.25, 12.32, 12.6, ZR + 0.02, 11.2, 'metal', 0x3a3b3f);

  // Tiled rooftop box
  caja(2.9, 5.2, 12.3, 14.2, 3.8, 6.3, 'ladrillo', 0x86807c);
  for (let i = 1; i < 6; i++) pano('frente', 2.9, 5.2, 12.4 + i * 0.3, 12.43 + i * 0.3, 3.78, 'liso', 0x5f5b59);
  for (let i = 1; i < 8; i++) pano('frente', 2.9 + i * 0.29, 2.92 + i * 0.29, 12.4, 14.18, 3.78, 'liso', 0x5f5b59);
  // Water tank
  caja(0.8, 2.0, 12.4, 13.5, 7.5, 8.7, 'liso', 0x26282a);
  caja(1.0, 1.8, 13.5, 13.7, 7.7, 8.5, 'liso', 0x303234);
  // Rooftop letters on a metal frame
  caja(5.75, 5.82, 11.2, 12.9, 0.7, 0.78, 'metal', 0x55565a);
  caja(6.8, 6.87, 11.2, 12.9, 0.7, 0.78, 'metal', 0x55565a);
  caja(5.7, 6.92, 11.95, 12.9, 0.62, 0.7, 'metal', 0xb9bcc0);
  aviso('frente', 5.72, 6.9, 11.98, 12.87, 0.6, 'RE', {fondo: 0xb9bcc0, tinta: 0x4b4744});
}
