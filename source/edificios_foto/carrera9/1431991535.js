export const medidas = { ancho: 16, fondo: 34, alto: 6.86 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const FASCIA = 0x4b4e53, OSCURO = 0x2f3135, MURO = 0x383b40;
  const GRIS = 0x85837d, LADRILLO = 0xb8694a, PUERTA = 0x9095a0;
  const AMARILLO = 0xe0a51c, NEGRO = 0x17181a, CREMA = 0xd6cc9c, BEIGE = 0xa89f88;

  // ---------- MASSING ----------
  caja(0.06, 15.94, 0, 5.0, 0.2, 3.4, 'liso', MURO);
  caja(0.06, 15.94, 0, 5.0, 3.4, 33.9, 'concreto', GRIS);
  // tall fascia box, projecting over the front, with a parapet around its roof
  caja(0, 16, 5.0, 6.2, -0.1, 3.4, 'liso', FASCIA);
  caja(0, 16, 5.0, 6.8, -0.35, -0.1, 'liso', FASCIA);
  caja(0, 0.2, 6.2, 6.8, -0.1, 3.4, 'liso', FASCIA);
  caja(15.8, 16, 6.2, 6.8, -0.1, 3.4, 'liso', FASCIA);
  caja(0.2, 15.8, 6.2, 6.8, 3.2, 3.4, 'liso', FASCIA);
  techo(0.2, 15.8, -0.1, 3.2, 6.215, 'concreto', 0x6b6a67);
  // metal coping
  caja(0, 16, 6.8, 6.86, -0.38, -0.08, 'metal', 0x5d6065);
  caja(0, 0.22, 6.8, 6.86, -0.08, 3.4, 'metal', 0x5d6065);
  caja(15.78, 16, 6.8, 6.86, -0.08, 3.4, 'metal', 0x5d6065);

  // ---------- REAR SHED ROOF ----------
  const alero = 5.02, cumbre = 6.0;
  cuad([0.06, alero, 3.4], [8, cumbre, 3.4], [8, cumbre, 33.9], [0.06, alero, 33.9], 'metal', 0x7d7f80);
  cuad([15.94, alero, 3.4], [8, cumbre, 3.4], [8, cumbre, 33.9], [15.94, alero, 33.9], 'metal', 0x77797a);
  cuad([0.06, 5.0, 33.9], [8, 5.0, 33.9], [15.94, 5.0, 33.9], [8, cumbre, 33.9], 'concreto', GRIS);
  caja(7.8, 8.2, 5.9, 6.05, 3.4, 33.9, 'metal', 0x686a6b);
  const yTecho = x => alero + (cumbre - alero) * (x < 8 ? (x - 0.06) / 7.94 : (15.94 - x) / 7.94);
  for (let i = 0; i < 5; i++) {
    const z = 7 + i * 5.4;
    for (const [xa, xb] of [[2.2, 6.2], [9.8, 13.8]]) {
      cuad([xa, yTecho(xa) + 0.03, z], [xb, yTecho(xb) + 0.03, z],
           [xb, yTecho(xb) + 0.03, z + 1], [xa, yTecho(xa) + 0.03, z + 1], 'liso', 0xb3b8b4);
    }
  }

  // ---------- FASCIA DETAIL ----------
  for (let i = 1; i < 13; i++) {
    const x = i * 16 / 13;
    pano('frente', x - 0.012, x + 0.012, 5.02, 6.78, -0.356, 'liso', 0x3e4145);
  }
  const manchas = [[0.5, 0.5], [2.1, 0.8], [5.2, 0.4], [9.3, 0.6], [12.0, 0.35], [14.9, 0.7]];
  for (const [x, h] of manchas) pano('frente', x, x + 0.22, 6.8 - h, 6.8, -0.354, 'liso', 0x44474b);
  caja(0, 16, 5.0, 5.07, -0.375, -0.35, 'metal', 0x393b3f);
  // ghost lettering of the former shop
  aviso('frente', 1.35, 4.5, 5.95, 6.45, -0.365, 'TEXTURAS', { fondo: FASCIA, tinta: 0x3d4044 });
  aviso('frente', 6.0, 9.1, 5.25, 5.85, -0.365, 'MATICES', { fondo: FASCIA, tinta: 0x393b3f });
  aviso('frente', 10.5, 14.6, 5.4, 6.5, -0.365, 'PISOS', { fondo: FASCIA, tinta: 0x34363a });

  // ---------- STROKE HELPER (graffiti and faded logo) ----------
  function trazo(pts, x0, y0, w, h, g, z, color) {
    for (let i = 0; i < pts.length - 1; i++) {
      let ax = x0 + pts[i][0] * w, ay = y0 + pts[i][1] * h;
      let bx = x0 + pts[i + 1][0] * w, by = y0 + pts[i + 1][1] * h;
      const L = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
      if (L < 0.001) continue;
      const ux = (bx - ax) / L, uy = (by - ay) / L, e = g * 0.35, n = g / 2;
      ax -= ux * e; ay -= uy * e; bx += ux * e; by += uy * e;
      cuad([ax - uy * n, ay + ux * n, z], [bx - uy * n, by + ux * n, z],
           [bx + uy * n, by - ux * n, z], [ax + uy * n, ay - ux * n, z], 'liso', color);
    }
  }
  const LET = {
    Z: [[[0, 0.95], [1, 1], [0.05, 0.05], [1, 0]]],
    O: [[[0.3, 0], [0, 0.3], [0, 0.7], [0.3, 1], [0.7, 1], [1, 0.7], [1, 0.3], [0.7, 0], [0.3, 0]]],
    M: [[[0, 0], [0.1, 1], [0.5, 0.35], [0.9, 1], [1, 0]]],
    E: [[[1, 1], [0.1, 0.95], [0, 0.05], [1, 0]], [[0.05, 0.5], [0.8, 0.52]]],
    R: [[[0, 0], [0.05, 1], [0.8, 0.95], [0.95, 0.65], [0.1, 0.45], [1, 0]]],
    H: [[[0, 0], [0.1, 1]], [[0.05, 0.45], [0.95, 0.55]], [[0.9, 0], [1, 1]]],
    I: [[[0.5, 0], [0.5, 0.65]], [[0.3, 0.95], [0.7, 0.95]]],
    L: [[[0.1, 1], [0, 0.1], [0.9, 0]]],
    S: [[[1, 0.9], [0.4, 1], [0, 0.72], [0.9, 0.4], [0.85, 0.08], [0.3, 0], [0, 0.15]]],
    B: [[[0, 0], [0, 1], [0.8, 0.9], [0.75, 0.6], [0.1, 0.52], [0.95, 0.4], [0.9, 0.08], [0, 0]]],
    U: [[[0, 1], [0.05, 0.2], [0.4, 0], [0.85, 0.15], [1, 1]]],
    C: [[[1, 0.85], [0.5, 1], [0.05, 0.7], [0.05, 0.25], [0.5, 0], [1, 0.15]]],
    A: [[[0, 0], [0.45, 1], [0.6, 1], [1, 0]], [[0.2, 0.35], [0.85, 0.35]]]
  };
  // layers: [stroke width, z, colour], from the wall outwards
  function graffiti(txt, x0, x1, y0, y1, capas) {
    const paso = (x1 - x0) / txt.length, w = paso * 0.68;
    for (const [g, z, color] of capas) {
      for (let i = 0; i < txt.length; i++) {
        const dy = (i % 2 ? 0.05 : 0);
        for (const t of LET[txt[i]]) trazo(t, x0 + i * paso + paso * 0.16, y0 + dy, w, y1 - y0 - 0.05, g, z, color);
      }
    }
  }
  // faded swoosh logo
  trazo([[0, 0.35], [0.3, 0.85], [0.6, 0.55], [1, 0.95]], 4.4, 5.35, 1.35, 0.75, 0.16, -0.362, 0x3c3f43);
  trazo([[0, 0.3], [0.45, 0.05], [1, 0.4]], 4.4, 5.35, 1.35, 0.75, 0.13, -0.362, 0x3c3f43);

  // ---------- FRONT FRAME ----------
  const cols = [[2.78, 3.02], [6.18, 6.42], [9.58, 9.82], [12.98, 13.22], [15.82, 16]];
  for (const [a, b] of cols) caja(a, b, 0, 5.0, 0, 0.2, 'liso', OSCURO);
  caja(3.02, 15.82, 2.4, 2.7, 0.03, 0.2, 'liso', 0x35373b);

  // ---------- UPPER WINDOWS WITH FOREST PRINT ----------
  const vanos = [
    { a: 3.02, b: 6.18, v: 0x66733a, luz: 0x9aa35c, t: [0.25, 0.75, 1.3, 1.95, 2.2, 2.8] },
    { a: 6.42, b: 9.58, v: 0x66733a, luz: 0xa3aa66, t: [0.3, 0.6, 1.25, 1.8, 2.45, 2.75] },
    { a: 9.82, b: 12.98, v: 0x8e9857, luz: 0xc9cd98, t: [0.2, 1.05, 1.2, 2.1, 2.7] },
    { a: 13.22, b: 15.82, v: 0x929b60, luz: 0xd0d2a6, t: [0.35, 1.5, 2.2] }
  ];
  vanos.forEach((q, k) => {
    ventana('frente', q.a, q.b, 2.7, 4.98, 0.19, { vidrio: q.v, marco: OSCURO, grosor: 0.07, saliente: 0.06 });
    const W = q.b - q.a;
    pano('frente', q.a + W * 0.3, q.a + W * 0.72, 3.55, 4.75, 0.165, 'vidrio', q.luz);
    pano('frente', q.a + 0.08, q.b - 0.08, 2.78, 3.2, 0.16, 'vidrio', 0x34401f);
    q.t.forEach((d, i) => {
      const g = (i + k) % 3 === 0 ? 0.17 : 0.055, x = q.a + d;
      pano('frente', x, x + g, 3.0, 4.9, 0.15, 'liso', g > 0.1 ? 0x29291a : 0x3b3d24);
      const s = i % 2 ? 1 : -1;
      const xr = Math.max(q.a + 0.1, Math.min(q.b - 0.1, x + s * 0.4));
      cuad([x + g / 2, 4.05 + i * 0.05, 0.149], [xr, 4.55 + i * 0.05, 0.149],
           [xr, 4.59 + i * 0.05, 0.149], [x + g / 2, 4.12 + i * 0.05, 0.149], 'liso', 0x3b3d24);
    });
  });
  const capasCrema = [[0.46, 0.13, CREMA], [0.36, 0.115, NEGRO], [0.19, 0.10, CREMA]];
  graffiti('HILS', 3.15, 6.05, 3.2, 4.2, capasCrema);
  graffiti('HILS', 6.55, 9.45, 3.2, 4.25, capasCrema);
  const capasZ = [[0.44, 0.13, 0xe9eee0], [0.35, 0.115, NEGRO], [0.2, 0.10, 0xb9d98c]];
  graffiti('ZOME', 10.35, 12.9, 3.15, 4.0, capasZ);
  graffiti('R', 13.35, 14.4, 3.15, 4.0, capasZ);
  for (const [g, z, c] of [[0.24, 0.128, 0xe9eee0], [0.15, 0.113, NEGRO]])
    trazo([[0, 0], [0.6, 0.3], [1, 0.2]], 14.35, 3.25, 0.65, 0.5, g, z, c);

  // ---------- LEFT BAY: dark wall, hazard stripes, metal gate ----------
  caja(0, 2.78, 2.62, 5.0, 0.04, 0.2, 'liso', MURO);
  for (let i = 1; i < 6; i++) pano('frente', i * 0.46, i * 0.46 + 0.02, 2.64, 4.98, 0.035, 'liso', OSCURO);
  for (let i = 0; i < 8; i++)
    caja(i * 0.3475, (i + 1) * 0.3475, 2.35, 2.62, 0, 0.2, 'liso', i % 2 ? AMARILLO : NEGRO);
  for (let i = 0; i < 6; i++)
    caja(0, 0.4, i * 2.35 / 6, (i + 1) * 2.35 / 6, 0, 0.2, 'liso', i % 2 ? AMARILLO : NEGRO);
  caja(0.4, 2.78, 0, 2.35, 0.14, 0.2, 'metal', 0x5e6269);
  for (let i = 0; i < 4; i++) {
    const a = 0.45 + i * 0.57;
    caja(a, a + 0.545, 0.05, 2.3, 0.1, 0.14, 'metal', PUERTA);
    pano('frente', a + 0.09, a + 0.455, 0.2, 1.05, 0.092, 'metal', 0x858a95);
    pano('frente', a + 0.09, a + 0.455, 1.2, 2.15, 0.092, 'metal', 0x858a95);
  }
  caja(1.62, 1.72, 1.0, 1.2, 0.05, 0.1, 'metal', 0x33353a);
  // gate tag
  trazo(LET.S[0], 0.75, 0.55, 0.75, 1.35, 0.07, 0.08, NEGRO);
  trazo(LET.O[0], 0.6, 0.4, 1.05, 0.65, 0.06, 0.08, NEGRO);
  trazo(LET.O[0], 0.85, 1.35, 0.55, 0.65, 0.06, 0.08, NEGRO);
  // tags on the dark wall
  graffiti('CA', 0.85, 2.0, 3.4, 4.05, [[0.36, 0.028, 0xb7cf6a], [0.27, 0.016, NEGRO], [0.16, 0.004, 0xe8ebe4]]);
  trazo(LET.S[0], 0.12, 3.75, 0.4, 0.6, 0.05, 0.02, 0xa9abb0);
  trazo(LET.R[0], 0.15, 3.05, 0.4, 0.6, 0.05, 0.02, 0xa9abb0);
  graffiti('MC', 1.75, 2.35, 2.95, 3.2, [[0.035, 0.02, 0xb7cf6a]]);

  // ---------- GROUND FLOOR: brick infill ----------
  function muro(a, b) {
    caja(a, b, 0, 2.4, 0.08, 0.2, 'ladrillo', LADRILLO);
    caja(a, b, 0, 0.16, 0.05, 0.08, 'concreto', 0x6b665f);
  }
  muro(3.02, 6.18);
  muro(6.42, 7.12);
  muro(8.96, 9.58);
  muro(9.82, 12.98);
  muro(13.22, 15.82);
  // patched mortar
  for (const [a, b, y, h] of [[3.1, 3.7, 2.1, 0.2], [5.2, 6.0, 0.35, 0.18], [10.0, 10.5, 0.4, 0.25], [12.2, 12.9, 2.05, 0.22], [13.5, 14.3, 2.1, 0.18]])
    pano('frente', a, b, y, y + h, 0.074, 'liso', 0xc08466);
  graffiti('BUCH', 3.35, 5.6, 0.7, 1.85, [[0.42, 0.066, 0xd9d6cf], [0.33, 0.054, NEGRO], [0.07, 0.042, 0xd9d6cf]]);
  trazo([[0, 0], [0.35, 0.65], [1, 1]], 5.55, 0.6, 0.45, 1.1, 0.2, 0.06, 0xb9cbbd);
  graffiti('BALS', 10.2, 12.7, 0.65, 1.95, [[0.36, 0.066, 0x3a2c28], [0.22, 0.054, 0x86594a], [0.04, 0.042, 0x2a2220]]);

  // entrance: beige panels and grey metal door
  caja(7.12, 7.74, 0, 2.4, 0.1, 0.2, 'concreto', BEIGE);
  caja(8.48, 8.88, 0, 2.4, 0.1, 0.2, 'concreto', BEIGE);
  caja(8.88, 8.96, 0, 2.4, 0.05, 0.2, 'liso', OSCURO);
  caja(7.74, 8.48, 0, 2.05, 0.15, 0.2, 'metal', 0x9aa3b2);
  for (let i = 1; i < 6; i++)
    pano('frente', 7.74 + i * 0.123, 7.752 + i * 0.123, 0.08, 2.0, 0.145, 'metal', 0x7c8492);
  caja(8.36, 8.42, 0.95, 1.12, 0.1, 0.15, 'metal', 0x2c2e32);
  pano('frente', 7.74, 8.48, 2.05, 2.4, 0.18, 'vidrio', 0x23282c);
  for (let i = 0; i < 6; i++)
    caja(7.78 + i * 0.13, 7.8 + i * 0.13, 2.05, 2.4, 0.13, 0.16, 'metal', 0xa9adb3);
  caja(7.74, 8.48, 2.03, 2.07, 0.12, 0.2, 'metal', 0x7c8492);

  // ---------- LEFT SIDE ----------
  for (let i = 0; i < 6; i++) {
    const z = 0.6 + i * 0.52;
    caja(0.02, 0.06, 0, 5.0, z, z + 0.05, 'liso', OSCURO);
  }
  for (let i = 0; i < 8; i++) {
    const z = 3.4 + i * 4.31;
    caja(0, 0.06, 0, 5.0, z, z + 0.3, 'concreto', 0x74726d);
    caja(15.94, 16, 0, 5.0, z, z + 0.3, 'concreto', 0x74726d);
  }
  caja(0, 0.2, 4.95, 5.12, 3.4, 33.9, 'concreto', 0x6c6a66);
  caja(15.8, 16, 4.95, 5.12, 3.4, 33.9, 'concreto', 0x6c6a66);

  // ---------- BACK ----------
  for (const [a, b] of [[1.5, 3.9], [5.0, 7.4], [12.1, 14.5]])
    ventana('fondo', a, b, 3.0, 4.2, 33.9, { vidrio: 0x4a565c, marco: 0x55585c, nx: 4, ny: 2 });
  caja(8.6, 11.4, 0, 2.9, 33.9, 33.96, 'metal', 0x7d828a);
  for (let i = 1; i < 9; i++)
    pano('fondo', 8.65, 11.35, i * 0.32, i * 0.32 + 0.025, 33.97, 'metal', 0x62666d);
}
