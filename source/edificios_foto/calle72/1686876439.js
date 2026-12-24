export const medidas = { ancho: 73.8, fondo: 76.7, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MOR = 0x49388a, OSC = 0x33276b, PIL = 0x3a3488, BLANCO = 0xdcdad4, GRIS = 0x8b8a88;
  const VID = 0xaeb4b2, MARCO = 0x34333a, ROJO = 0x8f3036, AZUL = 0x1748c4;
  const X0 = 0.12, XM = 36, X1 = 73.65, ZF = 24, ZR = 4.3;

  // ---------- drawing helpers for the front murals ----------
  const q = (a, b, c, d, z, col) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  const disco = (cx, cy, rx, ry, z, col, n = 12) => {
    const pt = i => [cx + rx * Math.cos(i * 2 * Math.PI / n), cy + ry * Math.sin(i * 2 * Math.PI / n)];
    for (let i = 0; i < n; i += 2) q([cx, cy], pt(i), pt(i + 1), pt(i + 2), z, col);
  };
  const trazo = (x0, y0, x1, y1, w, z, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    q([x0 - nx, y0 - ny], [x1 - nx, y1 - ny], [x1 + nx, y1 + ny], [x0 + nx, y0 + ny], z, col);
  };

  // ---------- PURPLE VOLUME ----------
  caja(X0, XM, 0, 10.1, 0.4, ZF, 'liso', MOR);
  caja(X0, XM, 0, 5.3, 0, 0.4, 'liso', MOR);
  caja(X0, XM, 7.75, 10.5, 0, 0.4, 'liso', MOR);
  caja(X0, 3.2, 5.3, 7.75, 0, 0.4, 'liso', MOR);
  caja(30.8, XM, 5.3, 7.75, 0, 0.4, 'liso', MOR);
  // parapets, cap and roof
  caja(X0, X0 + 0.25, 10.1, 10.5, 0.4, ZF, 'liso', MOR);
  caja(XM - 0.25, XM, 10.1, 10.5, 0.4, ZF, 'liso', MOR);
  caja(X0, XM, 10.1, 10.5, ZF - 0.25, ZF, 'liso', MOR);
  caja(X0, XM, 10.5, 10.6, -0.08, 0.42, 'concreto', 0xb9b8b2);
  caja(X0, X0 + 0.3, 10.5, 10.6, 0.42, ZF, 'concreto', 0xb9b8b2);
  caja(XM - 0.3, XM, 10.5, 10.6, 0.42, ZF, 'concreto', 0xb9b8b2);
  caja(X0 + 0.3, XM - 0.3, 10.5, 10.6, ZF - 0.3, ZF, 'concreto', 0xb9b8b2);
  techo(X0 + 0.25, XM - 0.25, 0.4, ZF - 0.25, 10.13, 'concreto', 0x85837f);
  for (const x of [10.5, 19.5, 28.5]) caja(x, x + 0.55, 10.6, 10.88, -0.1, 0.15, 'metal', 0x3c3c40);

  // window strip, sill and pilasters
  caja(3.1, 30.9, 5.3, 5.5, -0.22, 0.4, 'concreto', 0x9a98a0);
  caja(3.1, 30.9, 5.12, 5.3, -0.12, 0.02, 'liso', OSC);
  const B = 3.45;
  for (let i = 0; i <= 8; i++) {
    const x = 3.2 + i * B;
    if (i > 0 && i < 8) caja(x - 0.22, x + 0.22, 5.5, 7.75, -0.03, 0.4, 'liso', PIL);
    if (i < 8) {
      const a = x + 0.24, b = x + B - 0.24;
      ventana('frente', a, b, 5.52, 7.73, 0.4, {vidrio: VID, marco: MARCO, nx: 4, ny: 1, grosor: 0.08});
      pano('frente', a, b, 7.2, 7.27, 0.33, 'metal', MARCO);
      // leaded pattern of the glazing
      for (let k = 0; k < 4; k++) {
        const w = (b - a) / 4, c = a + k * w;
        pano('frente', c + w * 0.36, c + w * 0.39, 5.6, 7.2, 0.37, 'metal', 0x73777a);
        pano('frente', c + w * 0.68, c + w * 0.71, 5.6, 7.2, 0.37, 'metal', 0x73777a);
        pano('frente', c + 0.04, c + w - 0.04, 6.1 + (k % 2) * 0.35, 6.13 + (k % 2) * 0.35, 0.37, 'metal', 0x73777a);
      }
    }
  }
  caja(X0, XM, 0, 0.45, -0.1, 0, 'ladrillo', 0x4b3335);

  // mural backgrounds
  pano('frente', X0, 10.6, 0.45, 5.1, -0.015, 'liso', 0xb87fae);
  pano('frente', 10.6, 21, 0.45, 3.9, -0.015, 'liso', 0x7864ae);
  pano('frente', X0, 3.1, 5.1, 6.4, -0.015, 'liso', 0x7a5ca6);
  q([10.6, 3.9], [21, 3.9], [18, 4.5], [12, 4.7], -0.015, 0x7864ae);
  q([21, 0.45], [30.8, 0.45], [29, 1.5], [21, 2.3], -0.015, 0x6450a2);
  pano('frente', X0, 10.6, 0.45, 1.6, -0.022, 'liso', 0xa9447f);

  // panel joints
  for (let i = 1; i < 31; i++) {
    const x = 0.9 + i * 1.15;
    if (x > 35.7) break;
    pano('frente', x, x + 0.025, 0.45, 5.1, -0.03, 'liso', 0x2c2358);
    pano('frente', x, x + 0.025, 7.75, 10.5, -0.03, 'liso', 0x2c2358);
  }
  for (const y of [2.1, 3.9]) pano('frente', X0, XM, y, y + 0.025, -0.03, 'liso', 0x2c2358);

  // stars
  for (let i = 0; i < 46; i++) {
    const x = 11 + (i * 7.37) % 24.6, y = 3.7 + (i * 1.71) % 1.35, r = 0.03 + (i % 3) * 0.015;
    pano('frente', x, x + 2 * r, y, y + 2 * r, -0.04, 'liso', 0xe8e4f2);
  }
  for (let i = 0; i < 16; i++) {
    const x = 31 + (i * 1.93) % 4.8, y = 3 + (i * 2.37) % 6.8;
    pano('frente', x, x + 0.09, y, y + 0.09, -0.04, 'liso', 0xe8e4f2);
  }

  // moon with face
  disco(2.05, 8.85, 1.42, 1.42, -0.04, 0x8b80b8, 16);
  disco(2.05, 8.85, 1.22, 1.22, -0.055, 0xd9d5c4, 16);
  for (const s of [-1, 1]) {
    trazo(2.05 + s * 0.2, 9.22, 2.05 + s * 0.72, 9.25, 0.08, -0.07, 0x56516a);
    disco(2.05 + s * 0.45, 9.02, 0.18, 0.09, -0.07, 0x56516a, 8);
  }
  trazo(2.05, 9.05, 1.92, 8.55, 0.06, -0.07, 0x77728a);
  trazo(1.72, 8.22, 2.38, 8.22, 0.11, -0.07, 0x6a5a6c);

  // painted names on the upper band
  const nom = (a, b, y0, y1, t, c) => aviso('frente', a, b, y0, y1, -0.045, t, {fondo: MOR, tinta: c});
  nom(3.7, 7.7, 9.6, 10.3, 'JHONNY SILVA', 0xa99fd6);
  nom(4.2, 7.6, 8.95, 9.5, 'LEONARDO SALAS', 0xe9e6f2);
  nom(4.2, 7.2, 8.4, 8.9, 'DIEGO TAMAYO', 0xe9e6f2);
  nom(4.5, 7.6, 7.9, 8.35, 'JADER PALACIOS', 0x8d82c4);
  nom(8.0, 11.2, 9.9, 10.3, 'BELISARIO CAMALLO', 0xcfc9e6);
  nom(8.3, 12.2, 9.2, 9.8, 'OSCAR MORALES', 0xa99fd6);
  nom(8.1, 12.0, 8.55, 9.1, 'JULIAN MONROY', 0x9b90ce);
  nom(8.0, 11.8, 7.9, 8.45, 'ELKIN VERANO', 0xe9e6f2);
  nom(12.6, 16.6, 9.5, 10.2, 'NICOLAS NEIRA', 0xe9e6f2);
  nom(12.6, 16.6, 8.75, 9.35, 'NORMA GALEANO', 0xe9e6f2);
  nom(12.4, 16.0, 7.95, 8.55, 'VICTOR GOMEZ', 0xcfc9e6);
  nom(17.0, 21.0, 9.6, 10.2, 'MIGUEL BARBOSA', 0xe9e6f2);
  nom(16.4, 20.2, 7.95, 8.5, 'EDUARDO GARZON', 0xe9e6f2);
  nom(21.8, 25.4, 9.75, 10.3, 'BETANCOURT', 0x9b90ce);
  nom(25.8, 29.8, 9.7, 10.25, 'CARLOS PEDRAZA', 0xe9e6f2);
  nom(22.4, 26.4, 7.9, 8.45, 'JAIME CASTILLO', 0xb3a8dd);

  // pink ribbon that ends in the torch
  const rib = [[17.5, 8.75], [20, 8.95], [22.3, 9.25], [24.6, 9.05], [27, 8.75], [29.3, 9.05], [31.6, 9.5], [33, 9.2]];
  for (let i = 0; i < rib.length - 1; i++) {
    const a = rib[i], b = rib[i + 1], h0 = 0.06 + i * 0.075, h1 = 0.06 + (i + 1) * 0.075;
    q([a[0], a[1] - h0], [b[0], b[1] - h1], [b[0], b[1] + h1], [a[0], a[1] + h0], -0.06, 0xc0609a);
    q([a[0], a[1] - h0 * 0.1], [b[0], b[1] - h1 * 0.1], [b[0], b[1] + h1 * 0.45], [a[0], a[1] + h0 * 0.45], -0.075, 0xe3a3c4);
  }

  // left mural: pink abstract shapes
  const man = [[0.9, 3.9, .45, 0xb23a5c], [1.9, 4.4, .55, 0x9b4f97], [2.7, 3.2, .8, 0xe3b4cc], [4.6, 1.6, .9, 0xd9628f], [6.2, 3.8, .7, 0xd9a0c4],
    [7.4, 1.5, .8, 0xe3b4cc], [8.9, 3.6, .75, 0x8d70b4], [9.8, 1.9, .8, 0xd9628f], [3.7, 4.5, .4, 0xb23a5c], [1.1, 1.3, .8, 0xe3b4cc], [7.9, 4.6, .35, 0xb23a5c]];
  for (const m of man) disco(m[0], m[1], m[2], m[2] * 0.8, -0.04, m[3], 12);
  for (const c of [[2.0, 1.9], [9.6, 2.0]]) {
    disco(c[0], c[1], 0.85, 0.62, -0.055, 0x33254f);
    disco(c[0], c[1], 0.77, 0.54, -0.07, 0xd7cbe0);
    disco(c[0] - 0.3, c[1], 0.17, 0.17, -0.085, 0x33254f, 8);
    disco(c[0] + 0.3, c[1], 0.17, 0.17, -0.085, 0x33254f, 8);
  }
  // torch with fire
  trazo(4.2, 1.7, 5.1, 3.2, 0.5, -0.055, 0x33254f);
  trazo(4.25, 1.8, 5.05, 3.1, 0.36, -0.07, 0xe2d8e6);
  q([4.75, 3.1], [5.5, 3.1], [5.75, 3.8], [5.1, 4.85], -0.055, 0xc9333a);
  q([4.95, 3.15], [5.35, 3.15], [5.45, 3.6], [5.15, 4.3], -0.07, 0xf0873c);
  // gems and bars
  q([6.0, 2.5], [6.65, 1.5], [7.2, 2.3], [6.7, 3.2], -0.055, 0x33254f);
  q([6.12, 2.5], [6.63, 1.7], [6.75, 2.4], [6.65, 3.05], -0.07, 0x7d5cb8);
  trazo(7.6, 1.2, 8.7, 2.2, 0.42, -0.055, 0x33254f);
  trazo(7.66, 1.27, 8.62, 2.14, 0.26, -0.07, 0xd34455);
  trazo(1.5, 3.3, 2.1, 4.1, 0.5, -0.055, 0x33254f);
  trazo(1.56, 3.38, 2.04, 4.02, 0.34, -0.07, 0xdd8fae);
  trazo(4.0, 3.85, 4.7, 4.1, 0.32, -0.055, 0xb23a5c);
  trazo(8.0, 3.2, 9.4, 2.9, 0.3, -0.055, 0xc9333a);

  // centre mural: landscape with pink plants, truck, stumps
  const planta = (x, y, s, col) => {
    for (let k = -3; k <= 3; k++) {
      const t = k * 0.42;
      const px = x + Math.sin(t) * s, py = y + Math.cos(t) * s;
      q([x - 0.06, y], [x + (px - x) * 0.5 + 0.1, y + (py - y) * 0.5], [px, py], [x + (px - x) * 0.5 - 0.1, y + (py - y) * 0.5 + 0.03], -0.055, col);
    }
  };
  for (const p of [[11.2, 2.2, 1.0], [11.4, 3.3, .9], [13.4, 2.3, .7], [14.7, 2.6, .65], [14.6, 3.9, .55], [17.4, 2.1, .9], [18.6, 3.2, .8]])
    planta(p[0], p[1], p[2], 0xdb7899);
  caja(12.4, 14.3, 3.3, 4.2, -0.05, 0, 'liso', 0x35405a);
  pano('frente', 13.4, 14.2, 3.75, 4.1, -0.06, 'liso', 0x6d9298);
  pano('frente', 12.5, 13.2, 3.45, 4.05, -0.06, 'liso', 0x51617a);
  disco(12.8, 3.3, 0.24, 0.24, -0.07, 0x1f1b33, 8);
  disco(13.9, 3.3, 0.24, 0.24, -0.07, 0x1f1b33, 8);
  for (const p of [[15.4, 1.2], [13.0, 1.4], [16.6, 2.9]]) {
    pano('frente', p[0] - 0.4, p[0] + 0.4, p[1] - 0.45, p[1] + 0.15, -0.055, 'liso', 0x51408c);
    disco(p[0], p[1] + 0.15, 0.42, 0.16, -0.07, 0xa292d2, 10);
  }
  for (let i = 0; i < 12; i++) {
    const x = 10.9 + i * 0.85, y = 0.75 + (i % 3) * 0.3;
    trazo(x, y, x + 0.7, y + 0.18, 0.05, -0.045, 0x3d2f78);
  }

  // figures
  const persona = (x, y, h, piel, ropa, pant, pelo, brazo) => {
    const u = h / 8;
    trazo(x - u * 0.55, y, x - u * 0.45, y + u * 3.4, u * 0.85, -0.05, pant);
    trazo(x + u * 0.55, y, x + u * 0.45, y + u * 3.4, u * 0.85, -0.05, pant);
    q([x - u, y + u * 3.2], [x + u, y + u * 3.2], [x + u * 1.15, y + u * 6], [x - u * 1.15, y + u * 6], -0.065, ropa);
    trazo(x + brazo * u, y + u * 5.7, x + brazo * u * 2.2, y + u * 5.2, u * 0.6, -0.06, piel);
    trazo(x + brazo * u * 2.1, y + u * 5.1, x + brazo * u * 2.5, y + u * 7.4, u * 0.55, -0.06, piel);
    trazo(x - brazo * u, y + u * 5.7, x - brazo * u * 1.8, y + u * 3.6, u * 0.55, -0.06, piel);
    disco(x, y + u * 7.1, u * 1.08, u * 1.15, -0.075, pelo, 10);
    disco(x + brazo * u * 0.12, y + u * 6.85, u * 0.75, u * 0.82, -0.09, piel, 10);
  };
  persona(18.9, 0.8, 2.9, 0x9a5f45, 0xb05a72, 0x4fa79c, 0x2a2440, 1);
  persona(19.8, 0.8, 3.2, 0x9a5f45, 0x4c5674, 0x5b83b8, 0x2a2440, 1);
  disco(18.9, 3.6, 0.55, 0.12, -0.105, 0xd8cba6, 10);
  disco(19.8, 3.9, 0.6, 0.13, -0.105, 0xd8cba6, 10);
  persona(23.2, 0.7, 3.7, 0x8a4c3a, 0x9c3a56, 0x5aa0c8, 0xc04a62, 1);
  persona(25.1, 0.6, 3.5, 0xe9c4a4, 0x2f6aa8, 0x33427a, 0xd3628c, -1);
  persona(26.7, 1.2, 3.7, 0x8a4c3a, 0x7ecbc2, 0x39427c, 0x3a3844, 1);
  persona(28.3, 1.2, 3.6, 0xe9c4a4, 0xdfe5ea, 0x3f6ba4, 0x23305c, -1);
  persona(30.3, 0.7, 3.6, 0xd8b464, 0x4f9a86, 0x35588c, 0x3f8f9a, 1);
  trazo(20.9, 3.2, 21.6, 2.7, 0.14, -0.05, 0xd0455a);
  trazo(21.6, 2.7, 22.3, 2.6, 0.12, -0.05, 0xd0455a);
  // banner
  q([16.0, 3.95], [22.4, 4.15], [22.4, 4.95], [16.0, 4.7], -0.05, 0x2b2358);
  aviso('frente', 16.2, 22.2, 4.15, 4.72, -0.07, 'PUBLICA Y GRATUITA', {fondo: 0xe4e1ea, tinta: 0x5a4a94});
  trazo(22.2, 4.95, 24.0, 4.0, 0.1, -0.08, 0x2b2358);
  aviso('frente', 26.0, 30.2, 0.75, 2.25, -0.11, 'AMAR', {fondo: 0xe9e2ea, tinta: 0xb02d72});

  // large woman raising the torch
  const PI = 0x8a4a3c;
  q([32.2, 0.45], [34.5, 0.45], [34.3, 2.3], [32.4, 2.3], -0.05, 0x4fa9b8);
  q([32.45, 2.2], [34.25, 2.2], [34.35, 4.6], [32.35, 4.6], -0.065, 0xe2dce8);
  q([32.35, 4.4], [34.35, 4.4], [34.1, 5.1], [32.6, 5.1], -0.06, PI);
  trazo(33.35, 4.7, 33.35, 5.6, 0.45, -0.07, PI);
  trazo(32.5, 4.7, 31.4, 3.5, 0.45, -0.06, PI);
  trazo(31.45, 3.6, 32.3, 2.4, 0.4, -0.065, PI);
  trazo(34.2, 4.7, 35.1, 5.7, 0.45, -0.06, PI);
  trazo(35.05, 5.6, 34.95, 7.3, 0.4, -0.065, PI);
  disco(33.2, 6.4, 0.95, 0.95, -0.075, 0xc65a8c, 14);
  disco(33.3, 6.1, 0.7, 0.78, -0.09, PI, 14);
  trazo(32.95, 6.2, 33.2, 6.2, 0.07, -0.105, 0x2a1c2c);
  trazo(33.45, 6.2, 33.7, 6.2, 0.07, -0.105, 0x2a1c2c);
  trazo(33.15, 5.7, 33.5, 5.7, 0.09, -0.105, 0xc0505c);
  trazo(35.3, 7.0, 33.2, 9.2, 0.2, -0.08, 0x7f93bd);
  disco(34.97, 7.3, 0.27, 0.27, -0.095, PI, 8);

  // exposed right side of the purple volume (figure with blue hat)
  const PD = XM + 0.02;
  pano('der', 1.25, 2.75, 0.5, 3.2, PD, 'liso', 0x2f7d9a);
  pano('der', 1.15, 2.85, 3.2, 5.2, PD, 'liso', 0x55a5b5);
  pano('der', 1.5, 2.5, 5.2, 6.4, PD, 'liso', 0xd9b48c);
  pano('der', 1.4, 2.6, 6.4, 6.9, PD, 'liso', 0x2f8fa4);
  pano('der', 1.0, 3.0, 6.3, 6.45, PD + 0.015, 'liso', 0x3fb0bd);
  pano('der', 1.3, 2.7, 3.6, 3.85, PD + 0.015, 'liso', 0xb9d7dc);
  pano('der', 1.3, 2.7, 1.6, 1.8, PD + 0.015, 'liso', 0xb9d7dc);
  pano('der', 0.7, 0.8, 0.5, 5.4, PD, 'liso', 0xa8794f);
  for (let i = 0; i < 12; i++) {
    const z = 0.3 + (i * 1.31) % 3, y = 7.1 + (i * 0.83) % 3;
    pano('der', z, z + 0.08, y, y + 0.08, PD, 'liso', 0xe8e4f2);
  }

  // left side: same order, simpler painting
  pano('izq', 0.4, ZF, 0.45, 2.4, X0 - 0.015, 'liso', 0x9a6fae);
  caja(X0 - 0.1, X0, 5.3, 5.5, 3, 23, 'concreto', 0x9a98a0);
  for (let i = 0; i < 6; i++) {
    const z = 3 + i * 3.33;
    ventana('izq', z + 0.2, z + 3.13, 5.52, 7.73, X0, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  }
  for (let i = 1; i < 20; i++) pano('izq', i * 1.2, i * 1.2 + 0.03, 0.4, 10.5, X0 - 0.025, 'liso', 0x2c2358);

  // ---------- RIGHT WING (EDUCACION GRATUITA) ----------
  caja(XM, X1, 0, 9.55, ZR, ZF, 'concreto', BLANCO);
  caja(XM, X1, 5.2, 7.0, 3.5, ZR, 'liso', ROJO);
  caja(XM, X1, 4.95, 5.2, 3.42, ZR, 'concreto', BLANCO);
  caja(XM, X1, 7.0, 7.1, 3.45, ZR, 'concreto', BLANCO);
  for (let i = 1; i < 32; i++) pano('frente', XM + i * 1.18, XM + i * 1.18 + 0.03, 5.2, 7.0, 3.485, 'liso', 0x6e2429);
  aviso('frente', 39.2, 72.4, 5.28, 6.92, 3.46, 'EDUCACION GRATUITA', {fondo: ROJO, tinta: 0xd6d4d0});
  // blue ribbed fascia and metal roof
  caja(XM, X1, 7.95, 9.6, 3.8, ZR, 'metal', AZUL);
  for (let i = 0; i < 63; i++) pano('frente', XM + 0.2 + i * 0.595, XM + 0.26 + i * 0.595, 7.95, 9.6, 3.78, 'metal', 0x0f3390);
  caja(XM, X1, 7.87, 7.97, 3.74, ZR, 'metal', 0x103086);
  inclinado(XM, X1, 9.6, 3.8, 10.4, 14, 'metal', AZUL);
  inclinado(XM, X1, 10.4, 14, 9.55, ZF, 'metal', AZUL);
  for (const x of [XM + 0.01, X1])
    cuad([x, 9.6, 3.8], [x, 10.4, 14], [x, 9.55, ZF], [x, 9.4, 14], 'liso', BLANCO);

  // columns and bays
  const G = 41.2, W = (X1 - G) / 5;
  for (let i = 0; i <= 5; i++) {
    const c = Math.min(G + i * W, X1 - 0.25);
    caja(c - 0.25, c + 0.25, 0, 4.95, 3.65, ZR, 'concreto', 0xe6e4de);
    caja(c - 0.25, c + 0.25, 7.1, 7.87, 3.8, ZR, 'concreto', 0xe6e4de);
  }
  ventana('frente', XM + 0.2, G - 0.3, 7.12, 7.85, ZR, {vidrio: 0x59646a, marco: MARCO, nx: 4});
  // louvred dark gate next to the purple volume
  pano('frente', XM + 0.05, G - 0.25, 0, 4.95, ZR - 0.03, 'metal', 0x26272b);
  for (let i = 0; i < 24; i++) caja(XM + 0.05, G - 0.25, 0.1 + i * 0.2, 0.17 + i * 0.2, ZR - 0.1, ZR, 'metal', 0x4a4c51);
  caja(38.5, 38.6, 0, 4.95, ZR - 0.14, ZR, 'metal', 0x1d1e21);

  const fondos = [0x2f8f98, 0x37a0a3, 0x2a7f8d, 0x3d9aa0, 0x2f8f98];
  for (let i = 0; i < 5; i++) {
    const a = G + i * W + 0.25, b = G + (i + 1) * W - (i === 4 ? 0.5 : 0.25);
    caja(a, b, 0, 2.75, 3.9, ZR, 'liso', fondos[i]);
    caja(a, b, 2.75, 2.95, 3.82, ZR, 'concreto', BLANCO);
    ventana('frente', a, b, 2.97, 4.93, ZR, {vidrio: 0x3f4a4c, marco: 0x2b2a2c, nx: 6, ny: 2});
    ventana('frente', a, b, 7.12, 7.85, ZR, {vidrio: 0x59646a, marco: MARCO, nx: 5});
    // abstract mural shapes
    const m = (a + b) / 2;
    if (i > 0) {
      disco(m - 1.4, 1.4, 1.0, 0.95, 3.87, 0xd9a93f);
      disco(m - 1.4, 1.35, 0.6, 0.7, 3.85, 0x6b4334);
      disco(m + 1.5, 1.2, 0.9, 0.8, 3.87, i % 2 ? 0xc9578c : 0x1d3f58);
      trazo(m - 0.3, 0.4, m + 1.0, 2.4, 0.28, 3.85, 0xe5d9b4);
      trazo(m + 1.0, 0.5, m + 2.4, 2.1, 0.2, 3.84, 0x15242e);
    }
  }
  aviso('frente', 41.7, 47.2, 1.65, 2.6, 3.87, 'NADIE HA HECHO TRIZAS', {fondo: 0x1c2226, tinta: 0xd979aa});
  aviso('frente', 41.7, 47.2, 0.3, 1.6, 3.87, 'MI ACUERDO', {fondo: 0x1c2226, tinta: 0xe5b843});

  // right party side
  for (let i = 0; i < 3; i++)
    ventana('der', 6.5 + i * 5.6, 10 + i * 5.6, 5.5, 7.2, X1, {vidrio: 0x59646a, marco: MARCO, nx: 4});

  // ---------- REAR WINGS around the courtyard (inferred) ----------
  const ala = (x0, x1, z1) => {
    caja(x0, x1, 0, 7.2, ZF, z1, 'concreto', 0xcbc8c0);
    caja(x0, x1, 7.2, 7.5, ZF, ZF + 0.2, 'concreto', BLANCO);
    caja(x0, x1, 7.2, 7.5, z1 - 0.2, z1, 'concreto', BLANCO);
    caja(x0, x0 + 0.2, 7.2, 7.5, ZF + 0.2, z1 - 0.2, 'concreto', BLANCO);
    caja(x1 - 0.2, x1, 7.2, 7.5, ZF + 0.2, z1 - 0.2, 'concreto', BLANCO);
    techo(x0 + 0.2, x1 - 0.2, ZF + 0.2, z1 - 0.2, 7.23, 'concreto', GRIS);
    const n = Math.floor((z1 - ZF - 1) / 4.2), w = (z1 - ZF - 1) / n;
    for (const c of ['izq', 'der'])
      rejilla(ZF + 0.5, z1 - 0.5, 0.6, 7.0, n, 2, (a0, a1, y0, y1) => {
        ventana(c, a0 + 0.35, a1 - 0.35, y0 + 0.6, y1 - 0.45, c === 'izq' ? x0 : x1, {vidrio: 0x7f8b8e, marco: MARCO, nx: 3});
      }, {margenX: 0, margenY: 0});
    const nf = Math.floor((x1 - x0) / 4);
    rejilla(x0 + 0.5, x1 - 0.5, 0.6, 7.0, nf, 2, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.6, y1 - 0.45, z1, {vidrio: 0x7f8b8e, marco: MARCO, nx: 3});
    }, {margenX: 0, margenY: 0});
  };
  ala(X0, 18, 60);
  ala(50, X1, 76.6);

  // courtyard faces of the front volumes
  for (let i = 0; i < 4; i++)
    for (const y of [1.2, 5.5])
      ventana('fondo', 19 + i * 4.2, 22.4 + i * 4.2, y, y + 2.1, ZF, {vidrio: VID, marco: MARCO, nx: 4});
  for (let i = 0; i < 3; i++)
    for (const y of [1.2, 5.3])
      ventana('fondo', 37 + i * 4.3, 40.5 + i * 4.3, y, y + 2, ZF, {vidrio: 0x7f8b8e, marco: MARCO, nx: 4});
}
