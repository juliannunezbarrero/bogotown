export const medidas = { ancho: 17.0, fondo: 17.5, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 1.4;      // street facade of the left section
  const G = 5.5;      // facade of the right section (follows the lot)
  const S = 6.2;      // stepped-back strip at the far right
  const R = 16.94, B = 17.3, H = 6.6;
  const NEGRO = 0x2b2b2e, NEGRO2 = 0x242427, GRIS = 0x8d8b84, BLANCO = 0xe4e4e0;
  const PERSIANA = 0x8f9087, OSCURO = 0x0d0e11, AMAR = 0xc9b83a;

  // ---------- massing ----------
  caja(0, 8.3, 0, 5.4, F + 0.5, B, 'concreto', GRIS);
  caja(8.3, R, 0, 5.4, S, B, 'concreto', GRIS);

  // left section: facade skin with real openings
  caja(0, 1.6, 0, 2.95, F, F + 0.5, 'concreto', NEGRO);
  caja(3.7, 4.0, 0, 2.95, F, F + 0.5, 'concreto', NEGRO);
  caja(7.1, 7.4, 0, 2.95, F, F + 0.5, 'concreto', NEGRO);
  caja(8.24, 8.3, 0, 2.95, F, F + 0.5, 'concreto', NEGRO);
  caja(4.0, 7.1, 0, 0.5, F + 0.04, F + 0.5, 'concreto', NEGRO2);
  caja(0, 8.3, 2.95, H, F, F + 0.5, 'concreto', NEGRO);
  // black return where the left section stands forward
  pano('der', F + 0.5, G, 0, 5.4, 8.31, 'concreto', NEGRO);

  // right section: thick wall, then stepped-back strip
  caja(8.3, 15.3, 0, H, G, S + 0.2, 'concreto', NEGRO);
  caja(15.3, R, 5.4, H, S, S + 0.2, 'concreto', NEGRO);
  pano('frente', 15.3, R, 0, 5.4, S - 0.01, 'concreto', NEGRO);

  // ---------- parapets and roof ----------
  caja(0, 0.2, 5.4, H, F + 0.5, 9, 'concreto', GRIS);
  caja(0, 0.2, 5.4, 6.3, 9, B, 'concreto', GRIS);
  caja(8.1, 8.3, 5.4, H, F + 0.5, 10, 'concreto', NEGRO);
  caja(R - 0.2, R, 5.4, H, S + 0.2, 9, 'concreto', 0xc8922e);
  caja(R - 0.2, R, 5.4, 6.3, 9, B, 'concreto', GRIS);
  caja(0.2, R - 0.2, 5.4, 5.7, B - 0.2, B, 'concreto', GRIS);
  inclinado(0.2, 8.1, 5.5, F + 0.5, 6.15, 10, 'metal', 0x85888a);
  inclinado(8.3, R - 0.2, 5.5, S + 0.2, 6.15, 10, 'metal', 0x85888a);
  inclinado(0.2, R - 0.2, 6.15, 10, 5.5, B - 0.2, 'metal', 0x7b7e80);
  caja(0.2, R - 0.2, 6.1, 6.2, 9.9, 10.1, 'metal', 0x6e7173);
  // thin pipe along the top of the facade
  for (let i = 0; i < 5; i++) {
    const x = 2.0 + i * 0.95;
    caja(x, x + 0.04, H, 6.76, F + 0.2, F + 0.24, 'metal', 0x2d2d2f);
  }
  caja(2.0, 5.84, 6.74, 6.78, F + 0.2, F + 0.24, 'metal', 0x2d2d2f);
  // coping
  caja(0, 8.3, H, 6.63, F, F + 0.3, 'liso', 0x3b3b3d);
  caja(8.3, 15.3, H, 6.63, G, G + 0.3, 'liso', 0x3b3b3d);
  caja(15.3, R, H, 6.63, S, S + 0.2, 'liso', 0x3b3b3d);

  // ---------- ground floor, left section ----------
  // barred window
  ventana('frente', 0.22, 1.27, 1.5, 2.45, F, {vidrio: 0x3a4042, marco: 0x8b8c86, nx: 3, ny: 1});
  for (let i = 0; i < 8; i++) {
    const y = 1.58 + i * 0.105;
    caja(0.22, 1.27, y, y + 0.03, F - 0.09, F - 0.04, 'metal', 0xa2a39c);
  }
  // open garage door with half-rolled shutter
  pano('frente', 1.6, 3.7, 0, 2.65, F + 0.47, 'vidrio', OSCURO);
  caja(1.6, 3.7, 2.58, 2.95, F + 0.1, F + 0.5, 'metal', 0x77786f);
  for (let i = 0; i < 3; i++) {
    caja(1.6, 3.7, 2.63 + i * 0.1, 2.66 + i * 0.1, F + 0.07, F + 0.1, 'metal', 0x9b9c92);
  }
  caja(1.6, 1.66, 0, 2.6, F + 0.1, F + 0.5, 'metal', 0x55564f);
  caja(3.64, 3.7, 0, 2.6, F + 0.1, F + 0.5, 'metal', 0x55564f);
  // closed roller shutter
  caja(4.0, 7.1, 0.5, 2.65, F + 0.15, F + 0.5, 'metal', PERSIANA);
  for (let i = 0; i < 21; i++) {
    const y = 0.54 + i * 0.1;
    caja(4.0, 7.1, y, y + 0.035, F + 0.125, F + 0.15, 'metal', 0xa3a49b);
  }
  caja(4.0, 7.1, 2.65, 2.95, F + 0.08, F + 0.5, 'liso', NEGRO2);
  // metal door and barred transom
  caja(7.4, 8.24, 0, 2.4, F + 0.15, F + 0.5, 'metal', 0x9a9b92);
  caja(7.4, 7.46, 0, 2.4, F + 0.1, F + 0.15, 'metal', 0x85867d);
  caja(8.18, 8.24, 0, 2.4, F + 0.1, F + 0.15, 'metal', 0x85867d);
  caja(7.8, 7.83, 0.05, 2.4, F + 0.12, F + 0.15, 'metal', 0x6d6e67);
  caja(7.46, 8.18, 1.15, 1.19, F + 0.12, F + 0.15, 'metal', 0x7d7e76);
  caja(7.68, 7.78, 1.1, 1.32, F + 0.08, F + 0.15, 'metal', 0x4c4d48);
  caja(7.4, 8.24, 2.4, 2.95, F + 0.25, F + 0.5, 'liso', NEGRO2);
  ventana('frente', 7.4, 8.24, 2.42, 2.93, F + 0.25, {vidrio: 0x23272a, marco: 0x4a4b49, nx: 6, ny: 2});

  // ---------- for-rent sign ----------
  caja(6.33, 7.77, 3.25, 4.35, F - 0.03, F, 'liso', 0xf0f0ee);
  aviso('frente', 6.35, 7.75, 4.08, 4.33, F - 0.04, 'P.C. ARRIENDA', {fondo: 0xc4242c, tinta: 0xffffff});
  aviso('frente', 6.35, 7.75, 3.68, 4.08, F - 0.04, '300 2337632', {fondo: 0xf2f2f0, tinta: 0x111111});
  aviso('frente', 6.35, 7.75, 3.27, 3.67, F - 0.04, '320 2242535', {fondo: 0xf2f2f0, tinta: 0x111111});

  // ---------- painted graffiti ----------
  const linea = (pts, w, p, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy);
      const ux = dx / l * w / 2, uy = dy / l * w / 2;
      const ax = a[0] - ux * 0.8, ay = a[1] - uy * 0.8;
      const bx = b[0] + ux * 0.8, by = b[1] + uy * 0.8;
      cuad([ax - uy, ay + ux, p], [bx - uy, by + ux, p], [bx + uy, by - ux, p], [ax + uy, ay - ux, p], 'liso', color);
    }
  };
  // large white-outlined black lettering
  const letras = [
    [[0.35, 3.2], [0.75, 4.35], [1.2, 3.25], [1.4, 4.4]],
    [[2.4, 4.4], [1.75, 4.25], [1.85, 3.75], [2.35, 3.85], [1.85, 3.7], [1.95, 3.2], [2.6, 3.3]],
    [[3.6, 4.4], [2.9, 4.25], [3.0, 3.85], [3.55, 3.7], [3.45, 3.25], [2.8, 3.2]],
    [[3.75, 4.35], [4.75, 4.45]],
    [[4.25, 4.35], [4.15, 3.2]],
    [[5.9, 3.25], [5.0, 3.3], [4.9, 3.9], [5.3, 4.45], [5.9, 4.2], [5.8, 3.8], [5.05, 3.75]]
  ];
  letras.forEach(l => linea(l.map(q => [q[0] + 0.06, q[1] - 0.05]), 0.44, F - 0.008, AMAR));
  letras.forEach(l => linea(l, 0.42, F - 0.014, BLANCO));
  letras.forEach(l => linea(l, 0.27, F - 0.02, 0x1c1c1f));
  linea([[4.9, 4.65], [5.0, 4.95], [5.15, 4.7], [5.4, 4.85]], 0.06, F - 0.014, BLANCO);
  linea([[6.0, 4.4], [6.12, 4.15], [6.0, 3.95]], 0.06, F - 0.014, AMAR);
  linea([[0.1, 3.1], [0.5, 3.0], [1.3, 3.08]], 0.05, F - 0.014, AMAR);
  linea([[0.6, 2.95], [1.1, 2.93], [1.08, 2.62], [0.62, 2.65], [0.6, 2.95]], 0.04, F - 0.014, BLANCO);

  // white character under the window
  const disco = (cx, cy, rx, ry, p, color, n) => {
    for (let i = 0; i < n; i++) {
      const a = Math.PI * 2 * i / n, b = Math.PI * 2 * (i + 1) / n, m = (a + b) / 2;
      cuad([cx, cy, p], [cx + rx * Math.cos(a), cy + ry * Math.sin(a), p],
           [cx + rx * Math.cos(m), cy + ry * Math.sin(m), p],
           [cx + rx * Math.cos(b), cy + ry * Math.sin(b), p], 'liso', color);
    }
  };
  disco(0.8, 0.8, 0.48, 0.62, F - 0.008, BLANCO, 10);
  disco(0.72, 1.08, 0.36, 0.26, F - 0.014, 0x1c1c1f, 8);
  disco(0.68, 0.82, 0.07, 0.09, F - 0.014, 0x1c1c1f, 6);
  disco(0.95, 0.82, 0.07, 0.09, F - 0.014, 0x1c1c1f, 6);
  linea([[0.6, 0.52], [0.8, 0.42], [1.05, 0.55]], 0.05, F - 0.014, 0x1c1c1f);

  // vertical tags on the piers
  const etiqueta = (x, y0, y1, w, p) => {
    const pts = [];
    for (let i = 0; i < 10; i++) pts.push([x + (i % 2 ? w : 0), y0 + (y1 - y0) * i / 9]);
    linea(pts, 0.03, p, BLANCO);
  };
  etiqueta(1.38, 1.6, 2.5, 0.14, F - 0.01);
  etiqueta(0.06, 1.6, 2.2, 0.09, F - 0.01);
  etiqueta(3.77, 1.3, 2.2, 0.15, F - 0.01);
  etiqueta(7.17, 0.6, 2.25, 0.15, F - 0.01);

  // blue graffiti on the shutter
  const P = F + 0.115, AZUL = 0x4a78b8;
  disco(5.3, 1.35, 0.72, 0.48, P, 0x9db2c4, 10);
  disco(5.85, 1.95, 0.32, 0.27, P, 0xb09aa0, 8);
  disco(6.2, 1.5, 0.26, 0.22, P, 0x9db2c4, 8);
  linea([[4.65, 0.95], [4.7, 1.6], [5.2, 1.9], [5.75, 1.75], [5.3, 1.45], [5.85, 1.2], [5.5, 0.9], [4.65, 0.95]], 0.06, P - 0.008, AZUL);
  linea([[4.9, 1.2], [5.3, 1.25], [5.1, 1.55]], 0.05, P - 0.008, AZUL);
  linea([[6.4, 1.25], [6.6, 1.35], [6.55, 0.85]], 0.05, P - 0.008, 0x35588f);
  linea([[6.72, 1.3], [6.98, 1.28], [6.8, 1.1], [7.0, 0.95], [6.72, 0.85]], 0.05, P - 0.008, 0x35588f);
  linea([[4.6, 0.12], [4.75, 0.4], [4.95, 0.12], [5.15, 0.4], [5.35, 0.12], [5.6, 0.4], [5.85, 0.15]], 0.05, F + 0.03, 0x7d6b9c);

  // flaked paint on the upper facade
  const manchas = [
    [2.75, 5.75, 0.14, 0.45], [2.1, 5.3, 0.2, 0.07], [3.0, 5.42, 0.42, 0.05], [3.9, 5.42, 0.55, 0.08],
    [4.6, 5.45, 0.25, 0.05], [5.4, 5.5, 0.7, 0.05], [6.3, 5.5, 0.35, 0.06], [7.0, 5.52, 0.4, 0.08],
    [1.2, 5.05, 0.14, 0.06], [5.6, 5.15, 0.05, 0.22], [6.3, 4.95, 0.05, 0.25], [2.5, 4.85, 0.08, 0.14]
  ];
  manchas.forEach(m => pano('frente', m[0], m[0] + m[2], m[1], m[1] + m[3], F - 0.008, 'liso', 0xb9b8b3));
  pano('frente', 0, 8.3, 5.4, 5.42, F - 0.006, 'liso', 0x47474a);
  pano('frente', 5.35, 5.37, 5.42, H, F - 0.006, 'liso', 0x3d3d40);

  // ---------- right section ----------
  const unz = [
    [[9.25, 3.95], [9.3, 3.2], [9.95, 3.1], [10.15, 3.9]],
    [[10.85, 3.1], [10.95, 3.9], [11.75, 3.15], [11.85, 3.95]],
    [[12.55, 3.9], [13.6, 3.85], [12.65, 3.2], [13.75, 3.15]]
  ];
  unz.forEach(l => linea(l, 0.8, G - 0.008, 0xb9cc6a));
  unz.forEach(l => linea(l, 0.67, G - 0.014, 0x26304f));
  unz.forEach(l => linea(l, 0.43, G - 0.02, 0xb4bac2));
  // purple lettering
  const sal = [
    [[10.5, 2.3], [9.85, 2.2], [9.95, 1.75], [10.45, 1.55], [9.9, 1.2]],
    [[10.95, 1.2], [11.2, 2.25], [11.65, 1.2]],
    [[12.1, 2.25], [12.15, 1.2], [12.8, 1.25]]
  ];
  sal.forEach(l => linea(l, 0.52, G - 0.008, 0x8d7590));
  sal.forEach(l => linea(l, 0.42, G - 0.014, 0x3b333f));
  sal.forEach(l => linea(l, 0.1, G - 0.02, 0x8a7a8c));
  // smaller tags
  linea([[8.7, 0.4], [9.1, 1.1], [9.4, 0.5], [8.8, 0.75], [10.2, 0.4]], 0.05, G - 0.01, BLANCO);
  linea([[13.0, 1.3], [13.1, 0.5], [13.6, 0.25], [14.1, 0.5], [14.2, 1.3], [13.6, 1.15], [13.0, 1.3]], 0.04, G - 0.01, 0xa9c4d0);
  linea([[13.3, 0.95], [13.3, 0.6], [13.5, 0.6]], 0.04, G - 0.01, 0xa9c4d0);
  linea([[13.65, 0.95], [13.65, 0.6], [13.95, 0.65], [13.95, 0.95]], 0.04, G - 0.01, 0xa9c4d0);
  linea([[12.9, 2.5], [13.2, 2.1], [13.4, 2.5], [13.6, 2.1], [13.9, 2.5], [14.1, 2.1], [14.4, 2.5], [14.8, 2.1]], 0.04, G - 0.01, 0x8fb0c2);
  linea([[14.1, 1.9], [14.3, 1.6], [14.5, 1.9], [14.7, 1.55], [14.9, 1.85]], 0.04, G - 0.01, BLANCO);
  // joints and flaked paint
  pano('frente', 8.3, 15.3, 2.72, 2.75, G - 0.006, 'liso', 0x55555a);
  for (let i = 0; i < 3; i++) {
    const x = 10.4 + i * 1.85;
    pano('frente', x, x + 0.02, 0, H, G - 0.004, 'liso', 0x414145);
  }
  [[10.2, 5.2, 0.4], [12.4, 5.25, 0.5], [13.3, 2.68, 0.3], [11.3, 1.72, 0.5], [14.3, 0.9, 0.5]].forEach(
    m => pano('frente', m[0], m[0] + m[2], m[1], m[1] + 0.06, G - 0.024, 'liso', 0xb9b8b3));
  // small floodlight bracket at the top
  caja(12.45, 12.6, 6.35, 6.7, G - 0.12, G + 0.05, 'metal', 0x3a3a3c);

  // salmon panel with exposed clay patch, blue return
  pano('frente', 14.2, 15.3, 3.1, 5.45, G - 0.012, 'liso', 0xd9705c);
  pano('frente', 14.2, 15.3, 5.45, 5.85, G - 0.012, 'ladrillo', 0xa9583f);
  pano('der', G, S, 3.1, 5.85, 15.31, 'liso', 0x2c35a8);
  pano('frente', 15.24, 15.3, 0.1, 5.85, G - 0.016, 'liso', 0x2c3580);

  // stepped-back strip: cat face and small figure
  const Q = S - 0.02;
  disco(16.1, 1.95, 0.55, 0.45, Q, 0x96958f, 10);
  linea([[15.68, 2.2], [15.7, 2.55], [15.95, 2.3]], 0.1, Q, 0x96958f);
  linea([[16.25, 2.3], [16.5, 2.55], [16.52, 2.2]], 0.1, Q, 0x96958f);
  disco(15.92, 2.03, 0.09, 0.06, Q - 0.008, 0x1c1c1f, 6);
  disco(16.28, 2.03, 0.09, 0.06, Q - 0.008, 0x1c1c1f, 6);
  linea([[15.85, 1.75], [16.1, 1.85], [16.35, 1.75]], 0.04, Q - 0.008, 0x1c1c1f);
  linea([[15.85, 1.05], [15.9, 0.4], [16.2, 0.3], [16.45, 1.0], [15.85, 1.05], [16.2, 1.25], [16.45, 1.0]], 0.04, Q, BLANCO);
  pano('frente', 15.4, 16.8, 5.15, 5.2, Q, 'liso', 0xb9b8b3);

  // ---------- right side wall: mustard with dark red stripe ----------
  pano('der', S, 9, 0, 2.7, R + 0.01, 'concreto', 0x39393b);
  pano('der', S, 9, 2.7, 5.4, R + 0.01, 'liso', 0xc8922e);
  pano('der', 7.2, 7.8, 3.0, 6.25, R + 0.025, 'liso', 0x7d2627);

  // ---------- rear: plain wall with service openings ----------
  rejilla(1.0, 16.0, 3.3, 4.5, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: 0x4a5558, marco: 0x6d6e6a, nx: 3, ny: 1});
  }, {margenX: 0.7, margenY: 0});
  caja(7.8, 8.8, 0, 2.2, B, B + 0.05, 'metal', 0x6f716c);
}
