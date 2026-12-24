export const medidas = { ancho: 13.7, fondo: 11.5, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.66, K = 2.5 / 13.7, H = 4.85;
  const YEL = 0xdba11f, YEL2 = 0xc98f1c, INK = 0x1d1a17, DOOR = 0x25272a, DARK = 0x131313;
  const GREY = 0x8d8a83, SILVER = 0xb9bab8;

  // Mappers: (u, y, d) -> point on the oblique walls, d = distance outwards
  const F = (u, y, d) => [u + 0.1795 * d, y, K * u - 0.9838 * d];
  const S = (u, y, d) => [W - 0.2 * u / 9 + d, y, 2.5 + u];
  const q = (M, u0, u1, y0, y1, d, mat, col) =>
    cuad(M(u0, y0, d), M(u1, y0, d), M(u1, y1, d), M(u0, y1, d), mat, col);

  // Painted strokes and lettering
  const linea = (M, a, b, t, d, col) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
    if (l < 1e-6) return;
    const ex = dx / l * t * 0.3, ey = dy / l * t * 0.3, nx = -dy / l * t / 2, ny = dx / l * t / 2;
    cuad(M(a[0] - ex + nx, a[1] - ey + ny, d), M(b[0] + ex + nx, b[1] + ey + ny, d),
         M(b[0] + ex - nx, b[1] + ey - ny, d), M(a[0] - ex - nx, a[1] - ey - ny, d), 'liso', col);
  };
  const poli = (M, pts, t, d, col) => {
    for (let i = 0; i + 1 < pts.length; i++) linea(M, pts[i], pts[i + 1], t, d, col);
  };
  const G = {
    H: '0006 4046 0343', I: '2026 1030 1636', E: '40000646 0333', R: '00063645443303 2340',
    O: '103041453616050110', S: '011030414233130405163645', B: '00063645443303 3342413000',
    G: '45361605011030414323', T: '2026 0646', A: '002640 1232', V: '062046',
    C: '4536160501103041', D: '00062645412000', L: '060040', K: '0006 460340',
    0: '103041453616050110', 1: '152620 1030', 2: '05163645440040',
    3: '0516364544334241301001 1333', 5: '460603334241301001', 6: '4536160501103041423303',
    7: '064610', 8: '13334445361605041302011030414233', 9: '0110304145361605041343',
    x: '0044 0440', c: '4334140301103041', e: '02424334140301103041', l: '2026',
    n: '0004 0314344340', i: '2024 2526', a: '04143443401001021242'
  };
  const texto = (M, s, u0, u1, y0, y1, t, d, col, it) => {
    const adv = (u1 - u0) / s.length, w = adv * 0.7;
    for (let k = 0; k < s.length; k++) {
      const g = G[s[k]];
      if (!g) continue;
      const parts = g.split(' ');
      for (let p = 0; p < parts.length; p++) {
        const pts = [];
        for (let i = 0; i + 1 < parts[p].length; i += 2) {
          const yy = (y1 - y0) * Number(parts[p][i + 1]) / 6;
          pts.push([u0 + k * adv + adv * 0.12 + w * Number(parts[p][i]) / 4 + it * yy, y0 + yy]);
        }
        poli(M, pts, t, d, col);
      }
    }
  };

  // ---------- Massing ----------
  caja(0.03, 13.4, 0, 4.5, 3.2, 11.45, 'concreto', GREY);
  caja(0.1, 5.2, 0, 3.2, 1.5, 3.3, 'liso', DARK);
  caja(6.8, 10.9, 0, 3.2, 2.4, 3.3, 'liso', DARK);
  // side walls, back and roof
  q(S, 0, 9, 0, H, 0, 'concreto', YEL);
  cuad([0, 0, 0], [0, 0, 11.5], [0, H, 11.5], [0, H, 0], 'ladrillo', 0xa9714b);
  cuad([0, 0, 11.5], [13.46, 0, 11.5], [13.46, H, 11.5], [0, H, 11.5], 'concreto', GREY);
  cuad([0, 4.55, 0], [W, 4.55, K * W], [13.46, 4.55, 11.5], [0, 4.55, 11.5], 'metal', 0x85847f);
  for (let z = 3; z < 8.5; z += 0.5) caja(0.1, 13.4, 4.5, 4.6, z, z + 0.06, 'metal', 0x74736e);

  // parapet coping with worn brick
  cuad(F(0, H, 0), F(W, H, 0), F(W - 0.05, H, -0.18), F(0.03, H, -0.18), 'ladrillo', 0x8a6844);
  cuad(F(0.03, 4.5, -0.18), F(W - 0.05, 4.5, -0.18), F(W - 0.05, H, -0.18), F(0.03, H, -0.18), 'ladrillo', 0x8a6844);
  cuad(S(0, H, 0), S(9, H, 0), S(9, H, -0.18), S(0, H, -0.18), 'ladrillo', 0x8a6844);
  cuad(S(0, 4.5, -0.18), S(9, 4.5, -0.18), S(9, H, -0.18), S(0, H, -0.18), 'ladrillo', 0x8a6844);

  // rear gabled shed rising above the parapet
  const zg = 8.6, zb = 11.45;
  for (const z of [zg, zb]) {
    cuad([5.5, 4.4, z], [8.2, 4.4, z], [8.2, 6.4, z], [5.5, 5.3, z], 'concreto', 0x918d84);
    cuad([8.2, 4.4, z], [13.2, 4.4, z], [13.2, 5.35, z], [8.2, 6.4, z], 'concreto', 0x918d84);
  }
  cuad([5.5, 4.4, zg], [5.5, 4.4, zb], [5.5, 5.3, zb], [5.5, 5.3, zg], 'concreto', 0x88847b);
  cuad([13.2, 4.4, zg], [13.2, 4.4, zb], [13.2, 5.35, zb], [13.2, 5.35, zg], 'concreto', 0x88847b);
  cuad([5.5, 5.3, zg], [8.2, 6.4, zg], [8.2, 6.4, zb], [5.5, 5.3, zb], 'metal', 0x77736b);
  cuad([8.2, 6.4, zg], [13.2, 5.35, zg], [13.2, 5.35, zb], [8.2, 6.4, zb], 'metal', 0x77736b);
  ventana('der', 9.4, 10.3, 4.9, 5.25, 13.2, { vidrio: 0x2a3036, marco: 0x55524c, nx: 2 });

  // ---------- Main facade: smooth fascia over rough stucco ----------
  const yo = 3.18, r = -0.06;
  q(F, 0, W, yo, H, 0, 'liso', YEL);
  cuad(F(0, yo, 0), F(W, yo, 0), F(W, yo, r), F(0, yo, r), 'liso', 0x8c6212);
  const muros = [[0, 0.25], [4.2, 7.0], [10.6, W]];
  for (const m of muros) {
    q(F, m[0], m[1], 0, yo, r, 'concreto', YEL2);
    q(F, m[0], m[1], 0, 0.16, r + 0.015, 'concreto', 0x6d4a20);
  }

  // recessed openings
  const hueco = (a, b, z) => {
    const A = F(a, 0, r), B = F(b, 0, r);
    cuad([A[0], 0, A[2]], [A[0], 0, z], [A[0], yo, z], [A[0], yo, A[2]], 'concreto', 0x5b4d3f);
    cuad([B[0], 0, B[2]], [B[0], 0, z], [B[0], yo, z], [B[0], yo, B[2]], 'concreto', 0x3a332c);
    cuad([A[0], yo, A[2]], [B[0], yo, B[2]], [B[0], yo, z], [A[0], yo, z], 'liso', 0x211d19);
    cuad([A[0], 0.03, A[2]], [B[0], 0.03, B[2]], [B[0], 0.03, z], [A[0], 0.03, z], 'concreto', 0x3d3a36);
    q(F, a, b, yo - 0.08, yo, r + 0.03, 'metal', INK);
  };
  hueco(0.25, 4.2, 1.5);
  hueco(7.0, 10.6, 2.4);
  // dark interiors with the steel shelving grid
  ventana('frente', 0.35, 4.1, 0.05, 3.1, 1.5, { vidrio: 0x0f1012, marco: 0x3b2b1c, grosor: 0.05, nx: 6, ny: 5 });
  ventana('frente', 7.1, 10.5, 0.05, 3.1, 2.4, { vidrio: 0x0f1012, marco: 0x4d3a20, grosor: 0.05, nx: 6, ny: 6 });

  // black ribbed steel door leaves
  const hoja = (a, b, d) => {
    q(F, a, b, 0.04, 3.12, d, 'metal', DOOR);
    const n = Math.round((b - a) / 0.13);
    for (let i = 0; i <= n; i++) {
      const u = a + (b - a - 0.025) * i / n;
      q(F, u, u + 0.025, 0.04, 3.12, d + 0.012, 'metal', 0x3a3d41);
    }
    q(F, a, b, 3.06, 3.12, d + 0.016, 'metal', INK);
    q(F, a, b, 0.04, 0.1, d + 0.016, 'metal', INK);
  };
  hoja(4.2, 5.15, 0);
  hoja(7.0, 7.8, -0.03);
  hoja(9.55, 10.6, -0.03);
  // left leaf swung out over the sidewalk
  const L = (t, y, d) => [0.25 - 0.2 * t + d, y, 0.06 - 0.95 * t];
  q(L, 0, 1, 0.04, 3.12, 0, 'metal', DOOR);
  for (let i = 0; i < 8; i++) q(L, i / 8, i / 8 + 0.03, 0.04, 3.12, 0.012, 'metal', 0x3a3d41);
  poli(L, [[0.8, 0.5], [0.35, 1.0], [0.3, 1.9], [0.6, 2.2], [0.75, 1.7], [0.4, 1.2]], 0.035, 0.025, 0xc4c6c8);

  // ---------- Main sign ----------
  q(F, 1.9, 1.99, 3.88, H, 0.02, 'liso', INK);
  q(F, 8.42, 8.51, 3.88, H, 0.02, 'liso', INK);
  q(F, 1.9, 8.51, 3.88, 3.97, 0.024, 'liso', INK);
  q(F, 1.99, 8.42, 3.97, H, 0.012, 'liso', 0xe2a820);
  texto(F, 'HIERROS', 2.1, 5.2, 4.25, 4.75, 0.1, 0.03, INK, 0);
  texto(F, 'BOGOTA', 5.45, 8.3, 4.25, 4.75, 0.1, 0.03, INK, 0);
  texto(F, 'Excelencia', 6.35, 8.15, 4.01, 4.18, 0.024, 0.03, INK, 0.35);
  // telephone and messaging icons with numbers
  q(F, 2.4, 2.64, 3.53, 3.67, 0.02, 'liso', INK);
  q(F, 2.37, 2.67, 3.71, 3.77, 0.02, 'liso', INK);
  texto(F, '6731205', 2.74, 3.8, 3.53, 3.77, 0.045, 0.02, INK, 0.12);
  q(F, 6.13, 6.35, 3.54, 3.76, 0.02, 'liso', 0x2f6a4a);
  q(F, 6.19, 6.29, 3.6, 3.7, 0.03, 'liso', 0xe8e6da);
  texto(F, '3162361829', 6.45, 7.98, 3.53, 3.77, 0.045, 0.02, INK, 0.12);
  // bending service lettering
  texto(F, 'SERVICIO', 9.05, 11.05, 4.47, 4.78, 0.065, 0.02, INK, 0.15);
  texto(F, 'DE', 9.75, 10.35, 4.07, 4.38, 0.065, 0.02, INK, 0.15);
  texto(F, 'DOBLADORA', 8.7, 11.45, 3.66, 3.98, 0.065, 0.02, INK, 0.15);
  // street plate and security camera
  q(F, 12.05, 12.6, 3.02, 3.27, 0.03, 'metal', 0x1f6b50);
  q(F, 12.12, 12.5, 3.14, 3.18, 0.04, 'liso', 0xd8e2dc);
  const cam = F(11.8, 4.45, 0);
  caja(cam[0] - 0.08, cam[0] + 0.08, 4.4, 4.5, cam[2] - 0.14, cam[2] + 0.04, 'liso', 0xe4e2dc);

  // ---------- Graffiti, front ----------
  texto(F, 'OHO', 5.2, 6.95, 0.8, 1.9, 0.36, -0.035, 0x2a1d12, 0);
  texto(F, 'OHO', 5.2, 6.95, 0.8, 1.9, 0.17, -0.02, 0x8b7550, 0);
  poli(F, [[5.2, 2.2], [5.35, 2.55], [5.45, 2.2], [5.6, 2.55], [5.7, 2.2], [5.85, 2.55], [5.95, 2.25], [6.15, 2.5], [6.25, 2.25], [6.6, 2.35]], 0.05, -0.03, INK);
  q(F, 10.75, 13.45, 0.5, 1.6, -0.045, 'liso', 0x9fb0b4);
  texto(F, 'KOLERO', 10.8, 13.4, 0.65, 1.75, 0.3, -0.025, INK, 0.08);
  texto(F, 'KOLERO', 10.8, 13.4, 0.65, 1.75, 0.16, -0.01, SILVER, 0.08);
  texto(F, '1080', 10.75, 11.25, 1.85, 2.1, 0.03, -0.03, INK, 0.1);
  // scribbles on the doors
  const W1 = 0xcfd2d4;
  poli(F, [[4.3, 0.6], [4.25, 1.5], [4.5, 2.2], [4.7, 1.6], [4.9, 2.3], [5.05, 1.7], [4.75, 1.3], [4.95, 0.7], [4.6, 0.45], [4.3, 0.6]], 0.035, 0.03, W1);
  poli(F, [[4.35, 1.4], [4.6, 1.45], [4.5, 1.05], [4.75, 1.0]], 0.035, 0.03, W1);
  poli(F, [[7.15, 1.65], [7.7, 2.0], [7.4, 1.8], [7.5, 2.1]], 0.035, 0.005, W1);
  poli(F, [[7.35, 0.5], [7.15, 0.8], [7.2, 1.2], [7.5, 1.4], [7.75, 1.1], [7.7, 0.65], [7.35, 0.5]], 0.04, 0.005, 0x5558b8);
  poli(F, [[7.3, 0.75], [7.5, 1.2], [7.6, 0.75], [7.3, 1.0], [7.68, 1.0]], 0.035, 0.005, 0x5558b8);
  poli(F, [[9.65, 1.6], [10.0, 1.75], [10.45, 1.5]], 0.035, 0.005, W1);
  poli(F, [[9.75, 0.5], [9.7, 1.1], [10.05, 1.3], [10.2, 0.9], [10.05, 0.45], [9.75, 0.5]], 0.035, 0.005, W1);
  poli(F, [[9.8, 0.95], [9.95, 0.9], [9.85, 0.7], [10.1, 0.7]], 0.03, 0.005, W1);
  poli(F, [[10.1, 0.3], [10.35, 1.2], [10.25, 1.9]], 0.03, 0.005, W1);

  // ---------- Right side facade ----------
  q(S, 0, 9, 0, 0.18, 0.01, 'concreto', 0x7a5524);
  // advertising banner
  q(S, 1.3, 7.3, 3.2, 4.15, 0.02, 'liso', 0x18222d);
  q(S, 3.2, 4.4, 3.26, 4.09, 0.028, 'liso', 0x8f9497);
  q(S, 4.5, 5.6, 3.26, 4.09, 0.028, 'liso', 0xc9c6bf);
  q(S, 5.7, 7.2, 3.26, 4.09, 0.028, 'liso', 0x4e5962);
  poli(S, [[2.0, 3.6], [2.25, 4.0], [2.5, 3.6]], 0.07, 0.03, 0x4c9fd0);
  q(S, 1.8, 2.7, 3.38, 3.45, 0.03, 'liso', 0xe4e8ea);
  // silver lettering graffiti
  texto(S, 'ART', 0.3, 3.9, 0.7, 2.1, 0.46, 0.018, INK, 0);
  texto(S, 'ART', 0.3, 3.9, 0.7, 2.1, 0.27, 0.03, SILVER, 0);
  texto(S, 'KERS', 4.3, 8.4, 0.6, 2.2, 0.36, 0.018, INK, 0.1);
  texto(S, 'KERS', 4.3, 8.4, 0.6, 2.2, 0.17, 0.03, 0x8d8461, 0.1);
}
