export const medidas = { ancho: 19.1, fondo: 50.5, alto: 7.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e2dc, TEJA = 0xa9603f, TEJA2 = 0x84452e, TAUPE = 0x7f786b, VERDE = 0x3f9a35;
  const NEGRO = 0x1b1d1c, VID = 0x46535a, MARCO = 0x4a4440, ZOC = 0x8b877e;

  // ---------- helpers ----------
  // F: point on the oblique street wall (s = along it, o = inward depth)
  const F = (s, y, o) => [Math.max(0.01, s * 0.9316 - o * 0.3635), y, s * 0.3635 + o * 0.9316];
  // L: point on the left side wall (s = z, o = x)
  const L = (s, y, o) => [o, y, s];
  const muro = (s0, s1, y0, y1, o0, o1, mat, col) => {
    cuad(F(s0,y0,o0), F(s1,y0,o0), F(s1,y1,o0), F(s0,y1,o0), mat, col);
    cuad(F(s0,y0,o1), F(s1,y0,o1), F(s1,y1,o1), F(s0,y1,o1), mat, col);
    cuad(F(s0,y1,o0), F(s1,y1,o0), F(s1,y1,o1), F(s0,y1,o1), mat, col);
    cuad(F(s0,y0,o0), F(s1,y0,o0), F(s1,y0,o1), F(s0,y0,o1), mat, col);
    cuad(F(s0,y0,o0), F(s0,y0,o1), F(s0,y1,o1), F(s0,y1,o0), mat, col);
    cuad(F(s1,y0,o0), F(s1,y0,o1), F(s1,y1,o1), F(s1,y1,o0), mat, col);
  };
  const elipse = (M, s, y, rs, ry, o, col) => {
    const n = 16, q = k => M(s + rs * Math.cos(k * 2 * Math.PI / n), y + ry * Math.sin(k * 2 * Math.PI / n), o);
    for (let k = 0; k < n; k += 2) cuad(M(s, y, o), q(k), q(k + 1), q(k + 2), 'liso', col);
  };
  const linea = (M, s0, y0, s1, y1, w, o, col) => {
    const l = Math.hypot(s1 - s0, y1 - y0), a = -(y1 - y0) / l * w / 2, b = (s1 - s0) / l * w / 2;
    cuad(M(s0 + a, y0 + b, o), M(s1 + a, y1 + b, o), M(s1 - a, y1 - b, o), M(s0 - a, y0 - b, o), 'liso', col);
  };
  const trazo = (M, pts, w, o, col) => {
    for (let i = 0; i + 1 < pts.length; i++) linea(M, pts[i][0], pts[i][1], pts[i+1][0], pts[i+1][1], w, o, col);
  };
  const tri = (a, b, c, mat, col) =>
    cuad(a, b, c, [(a[0]+c[0])/2, (a[1]+c[1])/2, (a[2]+c[2])/2], mat, col);

  // clay-tile gable wing, ridge along z
  const alaZ = (x0, x1, z0, z1, yE, yR) => {
    const m = (x0 + x1) / 2, e = 0.18, dy = (yR - yE) / (m - x0) * e;
    caja(x0, x1, 0, yE, z0, z1, 'liso', BLANCO);
    tri([x0,yE,z0], [x1,yE,z0], [m,yR,z0], 'liso', BLANCO);
    tri([x0,yE,z1], [x1,yE,z1], [m,yR,z1], 'liso', BLANCO);
    const xi = Math.max(0.03, x0 - e), xd = x1 + 0.04;
    cuad([xi,yE-dy+0.05,z0], [xi,yE-dy+0.05,z1], [m,yR+0.05,z1], [m,yR+0.05,z0], 'liso', TEJA);
    cuad([xd,yE+0.02,z0], [xd,yE+0.02,z1], [m,yR+0.05,z1], [m,yR+0.05,z0], 'liso', TEJA);
    const n = Math.round((z1 - z0) / 0.45);
    for (let i = 0; i < n; i++) {
      const z = z0 + (i + 0.35) * (z1 - z0) / n;
      cuad([xi,yE-dy+0.08,z], [xi,yE-dy+0.08,z+0.13], [m,yR+0.08,z+0.13], [m,yR+0.08,z], 'liso', TEJA2);
      cuad([xd,yE+0.05,z], [xd,yE+0.05,z+0.13], [m,yR+0.08,z+0.13], [m,yR+0.08,z], 'liso', TEJA2);
    }
    caja(m - 0.1, m + 0.1, yR, yR + 0.13, z0, z1, 'liso', 0xb56f4c);
  };

  // ---------- street wall: grey portal with white metal gate ----------
  muro(0, 0.38, 0, 3.1, 0.1, 0.42, 'concreto', TAUPE);
  muro(2.72, 3.12, 0, 3.1, 0.1, 0.42, 'concreto', TAUPE);
  muro(0.38, 2.72, 2.42, 3.1, 0.1, 0.42, 'concreto', TAUPE);
  muro(0, 3.12, 3.1, 3.16, 0.06, 0.46, 'concreto', 0x6d675c);
  muro(0.38, 2.72, 0.04, 2.42, 0.26, 0.32, 'metal', 0xdcdbd2);
  for (let i = 0; i <= 16; i++) {
    const s = 0.42 + i * 2.26 / 16;
    linea(F, s, 0.06, s, 2.4, 0.03, 0.245, 0xb4b3aa);
  }
  linea(F, 1.55, 0.05, 1.55, 2.41, 0.05, 0.235, 0x77766f);
  linea(F, 0.38, 0.09, 2.72, 0.09, 0.08, 0.235, 0xa9a79d);
  linea(F, 1.85, 1.5, 1.85, 1.8, 0.2, 0.225, 0x6f9b74);
  linea(F, 2.15, 1.5, 2.15, 1.82, 0.22, 0.225, 0xb9a6cf);
  linea(F, 2.42, 1.45, 2.42, 1.8, 0.2, 0.225, 0xd9dfe0);
  linea(F, 2.2, 1.15, 2.2, 1.4, 0.22, 0.225, 0x7fb0cf);
  trazo(F, [[0.7,1.85],[0.85,1.95],[0.95,1.82],[1.1,1.95],[1.25,1.85]], 0.05, 0.225, 0x5f9a4a);
  linea(F, 1.62, 1.12, 1.62, 1.26, 0.08, 0.225, 0x33332f);

  // ---------- green graffiti wall ----------
  muro(3.12, 8.75, 0, 2.6, 0.12, 0.32, 'liso', VERDE);
  muro(3.12, 8.75, 2.6, 2.66, 0.09, 0.35, 'liso', 0x35852d);
  linea(F, 3.12, 0.1, 8.75, 0.1, 0.2, 0.11, 0x2f7429);
  elipse(F, 5.0, 1.3, 0.5, 0.5, 0.11, 0x57ab49);
  // "A-420"
  trazo(F, [[4.25,2.18],[4.42,2.46],[4.56,2.18]], 0.045, 0.1, NEGRO);
  linea(F, 4.22, 2.27, 4.66, 2.27, 0.04, 0.1, NEGRO);
  linea(F, 4.74, 2.32, 4.92, 2.32, 0.045, 0.1, NEGRO);
  trazo(F, [[5.1,2.46],[5.0,2.3],[5.2,2.3]], 0.04, 0.1, NEGRO);
  linea(F, 5.14, 2.4, 5.14, 2.18, 0.04, 0.1, NEGRO);
  trazo(F, [[5.27,2.42],[5.42,2.45],[5.42,2.34],[5.26,2.2],[5.46,2.2]], 0.04, 0.1, NEGRO);
  trazo(F, [[5.55,2.2],[5.55,2.45],[5.72,2.45],[5.72,2.2],[5.55,2.2]], 0.04, 0.1, NEGRO);
  // dog
  elipse(F, 4.0, 1.4, 0.52, 0.62, 0.108, NEGRO);
  tri(F(3.5,1.6,0.106), F(3.98,1.8,0.106), F(3.68,2.3,0.106), 'liso', NEGRO);
  tri(F(4.02,1.8,0.106), F(4.5,1.6,0.106), F(4.3,2.3,0.106), 'liso', NEGRO);
  elipse(F, 4.0, 1.38, 0.44, 0.54, 0.1, 0xb9c1bc);
  tri(F(3.6,1.66,0.098), F(3.9,1.82,0.098), F(3.7,2.18,0.098), 'liso', 0xcdd3cf);
  tri(F(4.1,1.82,0.098), F(4.4,1.66,0.098), F(4.28,2.18,0.098), 'liso', 0xcdd3cf);
  elipse(F, 3.84, 1.5, 0.09, 0.16, 0.09, NEGRO);
  elipse(F, 4.16, 1.5, 0.09, 0.16, 0.09, NEGRO);
  elipse(F, 4.0, 1.1, 0.17, 0.2, 0.09, 0xe9ebe6);
  elipse(F, 4.0, 1.18, 0.08, 0.06, 0.08, NEGRO);
  cuad(F(3.4,1.85,0.1), F(3.52,1.7,0.1), F(3.64,1.85,0.1), F(3.52,2.05,0.1), 'liso', 0xe5c14a);
  cuad(F(4.5,1.35,0.1), F(4.62,1.18,0.1), F(4.74,1.35,0.1), F(4.62,1.55,0.1), 'liso', 0xe5c14a);
  // cat with visor
  elipse(F, 5.72, 1.4, 0.48, 0.56, 0.108, NEGRO);
  tri(F(5.3,1.6,0.106), F(5.62,1.85,0.106), F(5.42,2.36,0.106), 'liso', NEGRO);
  tri(F(5.82,1.85,0.106), F(6.14,1.6,0.106), F(6.04,2.36,0.106), 'liso', NEGRO);
  elipse(F, 5.72, 1.4, 0.42, 0.5, 0.1, 0x9aa29f);
  tri(F(5.36,1.65,0.098), F(5.58,1.84,0.098), F(5.44,2.24,0.098), 'liso', 0x9aa29f);
  tri(F(5.86,1.84,0.098), F(6.08,1.65,0.098), F(6.02,2.24,0.098), 'liso', 0x9aa29f);
  elipse(F, 5.72, 1.6, 0.36, 0.17, 0.09, 0xe6e8e0);
  elipse(F, 5.72, 1.6, 0.27, 0.1, 0.08, 0xc3cf4e);
  trazo(F, [[5.45,1.2],[5.6,1.12],[5.72,1.22],[5.84,1.12],[5.99,1.2]], 0.035, 0.09, NEGRO);
  for (let i = 0; i < 4; i++) linea(F, 5.52 + i * 0.13, 0.98, 5.52 + i * 0.13, 1.1, 0.03, 0.09, 0xe9ebe6);
  // red / pink piece
  elipse(F, 7.3, 1.62, 0.88, 0.82, 0.108, 0x8f2822);
  elipse(F, 7.3, 1.62, 0.81, 0.75, 0.102, 0xc98f7c);
  trazo(F, [[6.65,1.7],[6.85,2.05],[7.2,2.15],[7.5,2.0],[7.55,1.75]], 0.05, 0.096, 0x9c2f27);
  trazo(F, [[6.8,1.55],[7.0,1.85],[7.25,1.9],[7.35,1.65],[7.15,1.5]], 0.05, 0.096, 0x9c2f27);
  trazo(F, [[6.75,1.05],[6.8,1.3],[6.9,1.1],[7.0,1.32],[7.08,1.1],[7.2,1.35],[7.3,1.2]], 0.04, 0.096, 0xb02a24);
  // yellow piece
  elipse(F, 7.85, 1.05, 0.7, 0.68, 0.094, NEGRO);
  elipse(F, 7.85, 1.05, 0.63, 0.61, 0.088, 0xd6a52f);
  trazo(F, [[7.4,0.8],[7.45,1.3],[7.65,1.2],[7.5,1.05],[7.7,0.9],[7.42,0.8]], 0.06, 0.08, NEGRO);
  trazo(F, [[7.8,0.75],[7.85,1.4],[8.0,1.4]], 0.06, 0.08, NEGRO);
  trazo(F, [[8.05,0.75],[8.1,1.35],[8.3,1.2],[8.12,1.05],[8.32,0.85]], 0.06, 0.08, NEGRO);
  // black tags
  trazo(F, [[3.4,0.35],[3.6,0.85],[3.75,0.4],[3.95,0.9],[4.0,0.35],[4.25,0.8],[4.35,0.35],[4.6,0.95],[4.7,0.4],[4.95,0.85],[5.1,0.45],[5.35,0.75]], 0.09, 0.085, 0x243020);
  trazo(F, [[4.75,1.95],[4.9,2.08],[4.95,1.9],[5.1,2.08],[5.15,1.92]], 0.03, 0.1, NEGRO);
  trazo(F, [[4.75,1.7],[4.85,1.55],[4.95,1.7],[5.05,1.55],[5.15,1.7]], 0.03, 0.1, 0xb98a2f);
  trazo(F, [[8.25,2.25],[8.35,2.45],[8.42,2.25],[8.5,2.45],[8.6,2.25]], 0.035, 0.1, NEGRO);
  // meter cabinet
  muro(8.3, 8.7, 1.4, 2.0, 0.05, 0.13, 'metal', 0xb8b7a6);
  linea(F, 8.5, 1.68, 8.5, 1.88, 0.2, 0.04, 0x4d5450);
  // concertina wire on the wall
  for (let i = 0; i < 22; i++) {
    const s = 3.2 + i * 0.25;
    linea(F, s, 2.64, s + 0.3, 3.0, 0.018, 0.2, 0x6c6f70);
    linea(F, s + 0.3, 2.64, s, 3.0, 0.018, 0.24, 0x6c6f70);
  }

  // side / back closing of the front yard
  cuad([8.03,0,3.35], [7.5,0,4.55], [7.5,2.6,4.55], [8.03,2.6,3.35], 'liso', 0x3a8c31);
  cuad([7.5,0,4.55], [4.05,0,6.5], [4.05,2.6,6.5], [7.5,2.6,4.55], 'liso', BLANCO);

  // ---------- painted gable shed behind the wall ----------
  const top = s => s < 5.3 ? 2.95 + (s - 3.3) * 0.34 : 3.63 - (s - 5.3) * 0.28;
  const cortes = [3.3, 3.9, 4.6, 5.3, 5.9, 6.6, 7.3, 8.2];
  const cols = [0x5d9fcb, 0xe8e6df, 0xd98242, 0xd98242, 0xe8e6df, 0x5d9fcb, 0xc23a30];
  for (let i = 0; i < 7; i++) {
    const a = cortes[i], b = cortes[i + 1];
    cuad(F(a,0,0.6), F(b,0,0.6), F(b,top(b),0.6), F(a,top(a),0.6), 'liso', cols[i]);
  }
  tri(F(3.9,2.4,0.59), F(4.6,2.4,0.59), F(4.6,top(4.6)-0.05,0.59), 'liso', 0xd98242);
  tri(F(5.9,2.4,0.59), F(6.6,2.4,0.59), F(5.9,top(5.9)-0.05,0.59), 'liso', 0xd98242);
  linea(F, 3.3, top(3.3), 5.3, top(5.3), 0.12, 0.57, 0x2b56a0);
  linea(F, 5.3, top(5.3), 8.2, top(8.2), 0.12, 0.57, 0x2b56a0);
  const a0 = F(3.3, 2.95, 0.6), pk = F(5.3, 3.63, 0.6), b0 = F(8.2, top(8.2), 0.6);
  const a1 = [2.6, 2.95, 6.4], p1 = [4.6, 3.63, 6.2], b1 = [7.38, top(8.2), 4.6];
  cuad(a0, pk, p1, a1, 'metal', 0x8d989d);
  cuad(pk, b0, b1, p1, 'metal', 0x8d989d);
  cuad([a0[0],0,a0[2]], a0, a1, [a1[0],0,a1[2]], 'liso', BLANCO);
  cuad([b0[0],0,b0[2]], b0, b1, [b1[0],0,b1[2]], 'liso', BLANCO);
  cuad([a1[0],0,a1[2]], a1, p1, [p1[0],0,p1[2]], 'liso', BLANCO);
  cuad([p1[0],0,p1[2]], p1, b1, [b1[0],0,b1[2]], 'liso', BLANCO);
  // painted tomatoes
  elipse(F, 6.8, 2.92, 0.33, 0.3, 0.55, 0xd0402f);
  elipse(F, 7.35, 2.86, 0.27, 0.24, 0.54, 0xc8372a);
  elipse(F, 6.85, 3.24, 0.2, 0.11, 0.53, 0x55a83c);
  elipse(F, 7.05, 3.32, 0.12, 0.13, 0.52, 0x6cbf4a);
  [6.7, 6.92, 7.27, 7.45].forEach(s => {
    elipse(F, s, 2.94, 0.055, 0.065, 0.525, 0xf4f4ee);
    elipse(F, s, 2.94, 0.025, 0.035, 0.515, NEGRO);
  });
  // water tank on its post
  caja(2.62, 2.74, 0, 3.0, 1.45, 1.57, 'metal', 0x55585a);
  caja(2.42, 2.94, 3.0, 3.55, 1.3, 1.8, 'liso', 0x3b4344);
  caja(2.38, 2.98, 3.55, 3.61, 1.26, 1.84, 'liso', 0x2c3233);

  // ---------- mural wall along the left side ----------
  caja(0.08, 0.24, 0, 3.0, 0.25, 27, 'liso', 0x3f7a66);
  caja(0.03, 0.27, 3.0, 3.07, 0.25, 27, 'metal', 0xaab0ae);
  const fondoMural = [0x3a7082, 0x3f7f73, 0x376f58, 0x4b8a72, 0x35705f, 0x3f8069, 0x4a8f80, 0x43866f];
  for (let i = 0; i < 8; i++) {
    const z0 = 0.4 + i * 3.32;
    pano('izq', z0, z0 + 3.32, 0.15, 2.98, 0.075, 'liso', fondoMural[i]);
    elipse(L, z0 + 1.6, 0.72, 1.5, 0.5, 0.068, i % 2 ? 0x2f6243 : 0x4f8a4c);
  }
  elipse(L, 1.9, 0.75, 1.1, 0.48, 0.06, 0x5b8fc4);
  elipse(L, 1.9, 0.78, 0.7, 0.28, 0.054, 0x86b1d6);
  for (let k = 0; k < 9; k++) {
    const t = -Math.PI / 2 + k * Math.PI / 8;
    linea(L, 0.55 + 0.25 * Math.cos(t), 2.0 + 0.25 * Math.sin(t), 0.55 + 0.85 * Math.cos(t), 2.0 + 0.85 * Math.sin(t), 0.2, 0.06, 0xe2dcae);
  }
  elipse(L, 3.8, 1.35, 0.7, 0.42, 0.06, 0x28352f);
  pano('izq', 1.5, 2.3, 1.45, 1.9, 0.055, 'liso', 0xc9a565);
  elipse(L, 6.4, 0.75, 0.55, 0.6, 0.06, 0x9a6f9c);
  elipse(L, 6.4, 0.75, 0.35, 0.4, 0.054, 0xc48fa5);
  // painted figures
  [[9.2, 0xc9a7b4], [15.2, 0xd2b45a], [16.1, 0xb8c7c0]].forEach(([z, c]) => {
    elipse(L, z, 1.2, 0.25, 0.65, 0.06, c);
    elipse(L, z, 2.0, 0.17, 0.2, 0.054, 0xb98363);
    linea(L, z - 0.12, 0.2, z - 0.08, 0.7, 0.1, 0.054, 0x4a3a35);
    linea(L, z + 0.12, 0.2, z + 0.08, 0.7, 0.1, 0.054, 0x4a3a35);
  });
  for (let i = 0; i < 11; i++) {
    const z = 4.9 + i * 1.95;
    [-0.3, 0, 0.3].forEach(d => linea(L, z, 0.2, z + d, 0.85, 0.12, 0.05, i % 2 ? 0x8dbb7b : 0x6da7a0));
  }
  linea(L, 11.8, 0.2, 11.9, 2.1, 0.16, 0.055, 0x5a4a38);
  elipse(L, 11.9, 2.15, 0.85, 0.5, 0.05, 0x5b9a55);
  // river, large flower and lettering at the far end
  trazo(L, [[20.2,0.2],[20.8,0.6],[20.4,0.95],[21,1.3]], 0.45, 0.055, 0x6f9fc4);
  for (let k = 0; k < 10; k++) {
    const t = Math.PI / 2 + k * Math.PI / 9;
    linea(L, 26.4 + 0.4 * Math.cos(t), 1.3 + 0.4 * Math.sin(t), 26.4 + 1.1 * Math.cos(t), 1.3 + 1.1 * Math.sin(t), 0.26, 0.05, 0xc9d19a);
  }
  elipse(L, 26.4, 1.3, 0.42, 0.42, 0.045, 0x4f8f6a);
  aviso('izq', 18.2, 23.2, 1.35, 2.05, 0.045, 'EDUCATE', {fondo: 0x43866f, tinta: 0xe58f8a});
  aviso('izq', 1.3, 6.0, 2.5, 2.92, 0.045, 'Colegio Usaquén I.E.D.', {fondo: 0x3f7f80, tinta: 0x16201f});
  aviso('izq', 7.3, 8.7, 2.05, 2.4, 0.045, 'BOGOTÁ', {fondo: 0x3a7566, tinta: 0x16201f});
  // ventilation louvres
  [[18.6, 21.6], [22.2, 25.6]].forEach(([z0, z1]) => {
    pano('izq', z0, z1, 2.3, 2.82, 0.06, 'metal', 0x25292a);
    for (let j = 0; j < 5; j++) pano('izq', z0, z1, 2.34 + j * 0.1, 2.38 + j * 0.1, 0.045, 'metal', 0x565c5b);
  });

  // ---------- long one-storey tiled wing ----------
  alaZ(0.26, 4.05, 6.75, 20.5, 3.6, 4.6);
  alaZ(0.26, 2.92, 20.5, 29.15, 3.6, 4.4);
  alaZ(0.26, 4.93, 29.15, 39.5, 3.6, 4.7);
  caja(0.26, 1.95, 0, 3.4, 39.5, 41.5, 'liso', BLANCO);
  techo(0.26, 1.95, 39.5, 41.5, 3.43, 'liso', TEJA);
  ventana('frente', 0.6, 1.5, 1.0, 2.4, 6.75, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  pano('frente', 1.65, 2.45, 0, 2.2, 6.73, 'metal', 0x6b4a35);
  rejilla(20.9, 28.8, 1.0, 2.4, 4, 1, (a, b, c, d) =>
    ventana('der', a, b, c, d, 2.92, {vidrio: VID, marco: MARCO, nx: 3, ny: 2}), {margenX: 0.3, margenY: 0});
  rejilla(29.5, 39.2, 1.0, 2.4, 4, 1, (a, b, c, d) => {
    ventana('der', a, b, c, d, 4.93, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    ventana('izq', a, b, c, d, 0.26, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  }, {margenX: 0.4, margenY: 0});
  pano('izq', 27, 39.5, 0, 0.4, 0.24, 'liso', ZOC);

  // ---------- two-storey white house ----------
  const hx0 = 4.06, hx1 = 10.98, hz0 = 9.3, hz1 = 20.45;
  caja(hx0, hx1, 0, 4.3, hz0, hz1, 'liso', BLANCO);
  caja(hx0, hx1, 4.3, 6.3, hz0, hz0 + 0.2, 'liso', BLANCO);
  tri([hx0,4.3,hz0], [hx0,4.3,hz1], [hx0,6.3,hz0], 'liso', BLANCO);
  tri([hx1,4.3,hz0], [hx1,4.3,hz1], [hx1,6.3,hz0], 'liso', BLANCO);
  inclinado(hx0, hx1 + 0.05, 6.38, hz0 - 0.15, 4.33, hz1, 'liso', TEJA);
  caja(hx0, hx1 + 0.05, 6.27, 6.37, hz0 - 0.15, hz0 + 0.1, 'liso', 0xb56f4c);
  for (let i = 0; i < 15; i++) {
    const x = hx0 + 0.15 + i * 0.46;
    cuad([x,6.41,hz0-0.15], [x+0.13,6.41,hz0-0.15], [x+0.13,4.36,hz1], [x,4.36,hz1], 'liso', TEJA2);
    caja(x, x + 0.18, 6.36, 6.44, hz0 - 0.16, hz0 + 0.05, 'liso', TEJA);
  }
  // clerestory, tiled skirt roof, small windows
  ventana('frente', 4.4, 7.35, 5.35, 6.05, hz0, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('frente', 7.7, 10.65, 5.35, 6.05, hz0, {vidrio: VID, marco: MARCO, nx: 4});
  inclinado(hx0 + 0.15, hx1, 4.62, 8.66, 5.12, hz0, 'liso', TEJA);
  caja(hx0 + 0.15, hx1, 4.5, 4.61, 8.66, hz0, 'liso', 0xd2cec4);
  for (let i = 0; i < 15; i++) {
    const x = hx0 + 0.2 + i * 0.45;
    inclinado(x, x + 0.13, 4.65, 8.65, 5.15, hz0, 'liso', TEJA2);
  }
  ventana('frente', 4.9, 6.6, 3.45, 4.15, hz0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 8.3, 10.0, 3.45, 4.15, hz0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 4.6, 6.7, 0.9, 2.3, hz0, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 8.5, 10.6, 0.9, 2.3, hz0, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  pano('frente', 7.1, 8.1, 0, 2.3, hz0 - 0.03, 'metal', 0x6b4a35);
  rejilla(4.3, 10.8, 1.0, 2.3, 3, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, hz1, {vidrio: VID, marco: MARCO, nx: 2, ny: 2}), {margenX: 0.35, margenY: 0});
  rejilla(10, 20, 3.0, 3.8, 3, 1, (a, b, c, d) =>
    ventana('der', a, b, c, d, hx1, {vidrio: VID, marco: MARCO, nx: 2}), {margenX: 0.8, margenY: 0});
  // TV antenna
  caja(8.5, 8.54, 6.0, 7.4, 10.5, 10.54, 'metal', 0x6a6d6f);
  caja(7.7, 9.3, 7.3, 7.33, 10.5, 10.53, 'metal', 0x6a6d6f);
  for (let i = 0; i < 5; i++) caja(7.75 + i * 0.37, 7.78 + i * 0.37, 7.22, 7.42, 10.49, 10.54, 'metal', 0x6a6d6f);

  // ---------- rear classroom block ----------
  const rx0 = 0.2, rx1 = 18.68, rz0 = 41.5, rz1 = 50.0, rm = (rz0 + rz1) / 2;
  caja(rx0, rx1, 0, 5.4, rz0, rz1, 'liso', BLANCO);
  tri([rx0,5.4,rz0], [rx0,5.4,rz1], [rx0,6.7,rm], 'liso', BLANCO);
  tri([rx1,5.4,rz0], [rx1,5.4,rz1], [rx1,6.7,rm], 'liso', BLANCO);
  inclinado(rx0, rx1, 5.42, rz0 - 0.05, 6.75, rm, 'liso', TEJA);
  inclinado(rx0, rx1, 5.42, rz1 + 0.1, 6.75, rm, 'liso', TEJA);
  for (let i = 0; i < 40; i++) {
    const x = rx0 + 0.12 + i * 0.46;
    inclinado(x, x + 0.13, 5.45, rz0 - 0.05, 6.78, rm, 'liso', TEJA2);
    inclinado(x, x + 0.13, 5.45, rz1 + 0.1, 6.78, rm, 'liso', TEJA2);
  }
  caja(rx0, rx1, 6.7, 6.83, rm - 0.1, rm + 0.1, 'liso', 0xb56f4c);
  for (let f = 0; f < 2; f++) {
    const y = 0.95 + f * 2.65;
    rejilla(2.4, 18.5, y, y + 1.4, 6, 1, (a, b, c, d, i) => {
      if (f === 0 && i === 2) pano('frente', a + 0.3, b - 0.3, 0, 2.3, rz0 - 0.03, 'metal', 0x6b4a35);
      else ventana('frente', a, b, c, d, rz0, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    }, {margenX: 0.35, margenY: 0});
    rejilla(0.5, 18.4, y, y + 1.4, 7, 1, (a, b, c, d) =>
      ventana('fondo', a, b, c, d, rz1, {vidrio: VID, marco: MARCO, nx: 3, ny: 2}), {margenX: 0.35, margenY: 0});
    rejilla(42, 49.6, y, y + 1.4, 3, 1, (a, b, c, d) =>
      ventana('izq', a, b, c, d, rx0, {vidrio: VID, marco: MARCO, nx: 2, ny: 2}), {margenX: 0.45, margenY: 0});
  }
  pano('frente', 5, rx1, 2.8, 2.95, rz0 - 0.02, 'liso', 0xc9c5ba);
  pano('fondo', rx0, rx1, 0, 0.4, rz1 + 0.02, 'liso', ZOC);
  pano('der', rz0, rz1, 0, 0.4, rx1 + 0.02, 'liso', ZOC);
}
