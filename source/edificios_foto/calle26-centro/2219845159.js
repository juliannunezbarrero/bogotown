export const medidas = { ancho: 13.0, fondo: 14.0, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PURP = 0x443c78, GRIS = 0x8f897c, HORM = 0xa39b8a, LAD = 0x8a4f3a, LADC = 0xa9694a;
  const ROJO = 0xa52a2c, ROJOSC = 0x6f2024, NEGRO = 0x17161b, BLANCO = 0xd6d6da, COPE = 0x3b3d33;
  const XD = 12.88, ZB = 13.86, ZF = 0.3;

  // ---------- main volumes ----------
  caja(3.5, XD, 0, 8.5, ZF, ZB, 'concreto', GRIS);
  caja(0.02, 3.5, 0, 8.2, 3.12, ZB, 'ladrillo', LAD);

  // ---------- front gable profile and main roof ----------
  const perfil = [[3.5, 8.8], [6.4, 9.9], [11.8, 10.15], [XD, 10.45]];
  const zp = 0.27, zq = 0.5, baja = 0.22;
  for (let i = 0; i < 3; i++) {
    const [xa, ya] = perfil[i], [xb, yb] = perfil[i + 1];
    cuad([xa, 4.6, zp], [xb, 4.6, zp], [xb, yb, zp], [xa, ya, zp], 'liso', PURP);
    cuad([xa, 8.5, zq], [xb, 8.5, zq], [xb, yb, zq], [xa, ya, zq], 'concreto', GRIS);
    // dark coping
    const t = 0.09, c0 = 0.2, c1 = 0.55;
    cuad([xa, ya + t, c0], [xb, yb + t, c0], [xb, yb + t, c1], [xa, ya + t, c1], 'concreto', COPE);
    cuad([xa, ya - 0.03, c0], [xb, yb - 0.03, c0], [xb, yb + t, c0], [xa, ya + t, c0], 'concreto', COPE);
    cuad([xa, ya - 0.03, c1], [xb, yb - 0.03, c1], [xb, yb + t, c1], [xa, ya + t, c1], 'concreto', COPE);
    cuad([xa, ya - 0.03, c0], [xb, yb - 0.03, c0], [xb, yb - 0.03, c1], [xa, ya - 0.03, c1], 'concreto', COPE);
    // roof and back gable
    cuad([xa, ya - baja, zq], [xb, yb - baja, zq], [xb, yb - baja, ZB], [xa, ya - baja, ZB], 'metal', 0x77756e);
    cuad([xa, 8.5, ZB], [xb, 8.5, ZB], [xb, yb - baja, ZB], [xa, ya - baja, ZB], 'concreto', GRIS);
  }
  // upper side walls
  cuad([XD, 8.5, zp], [XD, 8.5, ZB], [XD, 10.3, ZB], [XD, 10.45, zp], 'concreto', 0x55524c);
  cuad([3.5, 8.5, zp], [3.5, 8.5, ZB], [3.5, 8.65, ZB], [3.5, 8.8, zp], 'ladrillo', LAD);
  pano('der', ZF, ZB, 4.7, 8.5, XD + 0.015, 'concreto', 0x5d5953);
  for (let i = 0; i < 4; i++) {
    const z = 0.6 + i * 4.25;
    caja(XD - 0.05, XD + 0.05, 0, 8.5, z, z + 0.3, 'concreto', GRIS);
  }
  pano('izq', ZF, 3.12, 0, 8.5, 3.485, 'ladrillo', LAD);
  // roof sheet joints
  for (let i = 1; i < 6; i++) {
    const z = 0.5 + i * 2.2;
    cuad([6.4, 9.71, z], [11.8, 9.96, z], [11.8, 9.96, z + 0.08], [6.4, 9.71, z + 0.08], 'metal', 0x5f5d57);
  }

  // ---------- recessed brick body, left ----------
  cuad([0.02, 8.2, 3.12], [3.5, 8.2, 3.12], [3.5, 8.72, 3.12], [0.02, 8.4, 3.12], 'ladrillo', LAD);
  cuad([0.02, 8.2, ZB], [3.5, 8.2, ZB], [3.5, 8.72, ZB], [0.02, 8.4, ZB], 'ladrillo', LAD);
  cuad([0.02, 8.2, 3.12], [0.02, 8.2, ZB], [0.02, 8.4, ZB], [0.02, 8.4, 3.12], 'ladrillo', LAD);
  cuad([0.02, 8.42, 3.0], [3.5, 8.74, 3.0], [3.5, 8.74, ZB], [0.02, 8.42, ZB], 'concreto', 0x7a5a4a);
  cuad([0.02, 8.27, 3.0], [3.5, 8.59, 3.0], [3.5, 8.74, 3.0], [0.02, 8.42, 3.0], 'metal', 0x6d8a72);
  cuad([0.02, 8.27, 3.0], [3.5, 8.59, 3.0], [3.5, 8.59, 3.12], [0.02, 8.27, 3.12], 'metal', 0x6d8a72);
  caja(3.36, 3.46, 4.7, 8.58, 3.02, 3.12, 'metal', 0x5f7a50);
  for (const x of [0.45, 2.05]) {
    ventana('frente', x, x + 1.1, 6.3, 7.7, 3.12, {vidrio: 0x2b3238, marco: 0x4a3a34, nx: 2, ny: 2});
    caja(x - 0.1, x + 1.2, 6.18, 6.29, 3.02, 3.12, 'concreto', HORM);
    caja(x - 0.1, x + 1.2, 7.72, 7.88, 3.07, 3.12, 'concreto', 0x7d6a5c);
  }

  // ---------- helpers for painted lettering ----------
  function st(z, x0, y0, x1, y1, w, color) {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const ux = dx / l * w / 2, uy = dy / l * w / 2;
    cuad([x0 - ux - uy, y0 - uy + ux, z], [x0 - ux + uy, y0 - uy - ux, z],
         [x1 + ux + uy, y1 + uy - ux, z], [x1 + ux - uy, y1 + uy + ux, z], 'liso', color);
  }
  const L = {
    D: [[0,0,0,1],[0,1,.7,.9],[.7,.9,1,.5],[1,.5,.8,0],[.8,0,0,0]],
    S: [[1,1,0,.9],[0,.9,.1,.55],[.1,.55,1,.45],[1,.45,.9,0],[.9,0,0,.05]],
    C: [[1,1,.1,.9],[.1,.9,0,.1],[0,.1,1,0]],
    L: [[0,1,.05,0],[.05,0,1,0]],
    E: [[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],
    A: [[0,0,.4,1],[.4,1,.65,1],[.65,1,1,0],[.2,.35,.85,.35]],
    N: [[0,0,0,1],[0,0,1,1],[1,0,1,1]],
    K: [[0,0,0,1],[0,.45,1,1],[.2,.5,1,0]],
    R: [[0,0,0,1],[0,1,.9,.85],[.9,.85,.1,.45],[.2,.5,1,0]],
    M: [[0,0,.1,1],[.1,1,.5,.4],[.5,.4,.9,1],[.9,1,1,0]],
    O: [[0,.1,0,.9],[0,.9,1,.9],[1,.9,1,.1],[1,.1,0,.1]],
    P: [[0,0,0,1],[0,1,1,.9],[1,.9,.9,.45],[.9,.45,0,.45]],
    W: [[0,1,.25,0],[.25,0,.5,.7],[.5,.7,.75,0],[.75,0,1,1]],
    V: [[0,1,.5,0],[.5,0,1,1]],
    B: [[0,0,0,1],[0,1,.9,.8],[.9,.8,.1,.5],[.1,.5,1,.3],[1,.3,0,0]]
  };
  function letra(ch, x0, x1, y0, y1, z, w, tinta, borde, wb) {
    const f = (s, zz, ww, c) => st(zz, x0 + s[0] * (x1 - x0), y0 + s[1] * (y1 - y0),
      x0 + s[2] * (x1 - x0), y0 + s[3] * (y1 - y0), ww, c);
    if (borde !== null) for (const s of L[ch]) f(s, z, w + wb, borde);
    for (const s of L[ch]) f(s, z - 0.02, w, tinta);
  }

  // ---------- purple mural ----------
  // pale line at the base, turquoise and lilac patches
  pano('frente', 3.5, XD, 4.66, 4.86, 0.255, 'liso', 0x8f93a0);
  for (let i = 0; i < 16; i++) {
    const x = 3.8 + i * 0.29, y = 4.98 + (i * 7 % 5) * 0.06;
    st(0.255, x, y, x + 0.2, y + 0.12, 0.13, i % 3 ? 0x4f8f9c : 0x8b7fb8);
    if (i % 2) st(0.255, x, 6.82 + (i % 4) * 0.04, x + 0.13, 6.86, 0.12, 0x6f86b5);
  }
  // old olive-yellow lettering behind
  st(0.255, 8.75, 5.4, 9.0, 7.1, 0.28, 0x9a9468);
  st(0.255, 9.0, 7.0, 9.9, 6.9, 0.22, 0x9a9468);
  st(0.255, 12.25, 5.6, 12.6, 7.0, 0.28, 0x9a9468);
  st(0.255, 11.5, 6.9, 12.6, 6.6, 0.2, 0x9a9468);

  // DSC, LEAN
  letra('D', 3.98, 4.85, 7.25, 8.2, 0.24, 0.34, NEGRO, BLANCO, 0.2);
  letra('S', 5.35, 6.35, 7.25, 8.45, 0.24, 0.36, NEGRO, BLANCO, 0.2);
  letra('C', 6.95, 8.0, 7.4, 8.5, 0.24, 0.36, NEGRO, BLANCO, 0.2);
  st(0.24, 8.4, 7.1, 8.5, 7.35, 0.24, BLANCO);
  st(0.22, 8.4, 7.1, 8.5, 7.35, 0.13, NEGRO);
  letra('L', 8.98, 9.55, 7.45, 8.75, 0.24, 0.32, NEGRO, BLANCO, 0.18);
  letra('E', 10.0, 10.5, 7.45, 8.55, 0.24, 0.27, NEGRO, BLANCO, 0.18);
  letra('A', 10.85, 11.45, 7.45, 8.5, 0.24, 0.26, NEGRO, BLANCO, 0.18);
  letra('N', 11.85, 12.35, 7.45, 8.5, 0.24, 0.24, NEGRO, BLANCO, 0.18);
  // small vertical tag at right
  letra('V', 12.6, 12.74, 8.2, 8.4, 0.24, 0.03, 0xaaa6c8, null, 0);
  letra('O', 12.6, 12.74, 7.85, 8.05, 0.24, 0.03, 0xaaa6c8, null, 0);
  letra('K', 12.6, 12.74, 7.5, 7.7, 0.24, 0.03, 0xaaa6c8, null, 0);

  // KARMA
  const karma = ['K', 'A', 'R', 'M', 'A'];
  for (let i = 0; i < 5; i++) {
    const x = 4.05 + i * 0.84;
    letra(karma[i], x, x + 0.58, 5.25, 6.5, 0.24, 0.19, 0xcfd3e2, 0x201d4c, 0.14);
  }
  // pastel bubble piece
  letra('P', 8.45, 8.8, 5.2, 6.3, 0.24, 0.2, 0xb596c6, 0x6c4f94, 0.1);
  letra('E', 9.35, 9.95, 5.3, 6.45, 0.24, 0.4, 0x9db4d2, 0xc295b8, 0.2);
  letra('R', 10.4, 10.95, 5.3, 6.4, 0.24, 0.36, 0x9fb7d3, 0xc295b8, 0.2);
  letra('M', 11.45, 12.35, 5.35, 6.3, 0.24, 0.36, 0xa9bccf, 0xc295b8, 0.2);
  st(0.205, 11.3, 6.25, 12.45, 6.25, 0.2, 0xb98647);
  st(0.205, 11.75, 5.65, 11.75, 6.2, 0.16, 0xb98647);
  st(0.205, 12.1, 5.65, 12.1, 6.2, 0.16, 0xb98647);

  // ---------- ground level: painted bays ----------
  pano('frente', 3.5, 9.3, 0, 4.1, 0.28, 'ladrillo', ROJO);
  pano('frente', 9.95, XD, 0, 4.1, 0.28, 'ladrillo', LADC);
  pano('frente', 9.95, XD, 0, 0.75, 0.265, 'liso', 0xa7a39c);
  pano('frente', 10.05, 10.5, 0.75, 3.7, 0.265, 'liso', 0xc4c1bd);
  pano('frente', 3.5, 9.3, 0, 0.22, 0.265, 'liso', 0x4d3432);
  pano('frente', 0.02, 3.48, 0, 4.1, 3.1, 'ladrillo', ROJO);
  pano('frente', 0.02, 3.48, 0, 0.22, 3.085, 'liso', 0x4d3432);

  // dark painted arches behind the lattices
  function arco(cx, cy, r, z, xmin, xmax, color) {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const a = cx - r + 2 * r * i / n, b = cx - r + 2 * r * (i + 1) / n;
      if (a < xmin - 0.001 || b > xmax + 0.001) continue;
      const h = x => cy + Math.sqrt(Math.max(0, r * r - (x - cx) * (x - cx)));
      cuad([a, 0.8, z], [b, 0.8, z], [b, h(b), z], [a, h(a), z], 'liso', color);
    }
  }
  arco(7.3, 2.25, 1.75, 0.262, 5.45, 9.2, ROJOSC);
  arco(1.75, 2.35, 1.6, 3.082, 0.05, 3.45, ROJOSC);

  // open brick lattices: dark glazing behind, checkerboard bricks in front
  function celosia(x0, x1, y0, y1, z, nx, ny, color) {
    pano('frente', x0, x1, y0, y1, z, 'vidrio', 0x15161a);
    const dx = (x1 - x0) / nx, dy = (y1 - y0) / ny;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      if ((i + j) % 2) continue;
      const u = (i + 0.5) / nx, v = (j + 0.5) / ny;
      pano('frente', x0 + i * dx, x0 + (i + 1) * dx, y0 + j * dy, y0 + (j + 1) * dy,
        z - 0.03, 'liso', color(u, v));
    }
  }
  celosia(5.92, 8.62, 0.88, 3.42, 0.24, 24, 22,
    (u, v) => v < 0.5 ? 0x9a9695 : (Math.abs(u - 0.5) < 0.17 ? 0xb5a9a5 : 0x563030));
  celosia(3.58, 4.48, 0.88, 3.42, 0.24, 8, 22,
    (u, v) => v < 0.5 ? 0x8f8988 : 0x532c2c);
  celosia(10.55, 12.4, 0.88, 3.42, 0.24, 16, 22,
    (u, v) => v < 0.45 ? 0x93a0ad : (v < 1 - 0.5 * u ? 0xc2bcb5 : 0x9a5d42));
  celosia(0.5, 2.95, 0.88, 3.42, 3.06, 20, 22, (u, v) => {
    const a = (u - 0.5) * 2.45, b = (v - 0.45) * 2.54;
    return v < 0.45 ? 0x8f8988 : (a * a + b * b < 0.75 ? 0xb3a6a2 : 0x532c2c);
  });

  // throw-ups over the lattices
  const PL = 0xb4b2b4;
  letra('D', 5.85, 6.45, 1.05, 1.95, 0.18, 0.13, NEGRO, PL, 0.17);
  letra('E', 6.85, 7.4, 1.05, 1.95, 0.18, 0.13, NEGRO, PL, 0.17);
  letra('S', 7.8, 8.5, 1.05, 1.95, 0.18, 0.13, NEGRO, PL, 0.17);
  st(0.18, 7.3, 0.4, 8.95, 0.75, 0.13, BLANCO);
  st(0.18, 7.6, 0.3, 8.7, 0.35, 0.1, BLANCO);
  letra('K', 3.8, 4.4, 1.1, 1.95, 0.18, 0.13, NEGRO, PL, 0.17);
  letra('J' in L ? 'J' : 'L', 10.75, 11.1, 1.0, 2.2, 0.18, 0.12, NEGRO, 0x8fa3ba, 0.15);
  letra('B', 11.4, 11.75, 1.0, 2.2, 0.18, 0.12, NEGRO, 0x8fa3ba, 0.15);
  letra('S', 12.0, 12.35, 1.0, 2.2, 0.18, 0.12, NEGRO, 0x8fa3ba, 0.15);
  for (let i = 0; i < 6; i++) {
    const y = 0.35 + i * 0.36;
    st(0.24, 10.12, y, 10.4, y + 0.2, 0.05, NEGRO);
    st(0.24, 10.14, y + 0.2, 10.38, y + 0.05, 0.04, NEGRO);
  }
  const werc = ['W', 'E', 'R', 'C'];
  for (let i = 0; i < 4; i++)
    letra(werc[i], 6.9 + i * 0.22, 7.05 + i * 0.22, 3.54, 3.84, 0.24, 0.035, 0xa9d0c4, null, 0);
  st(0.24, 10.9, 3.72, 12.2, 3.76, 0.06, 0x5f9a94);
  // recessed bay
  const rack = ['R', 'A', 'C', 'K'];
  for (let i = 0; i < 4; i++)
    letra(rack[i], 0.4 + i * 0.75, 0.85 + i * 0.75, 1.05, 1.9, 3.0 + 0.02, 0.13, NEGRO, PL, 0.17);
  const vok = ['V', 'O', 'K'];
  for (let i = 0; i < 3; i++)
    letra(vok[i], 0.7 + i * 0.45, 0.98 + i * 0.45, 3.52, 3.86, 3.06, 0.06, 0xb08a94, null, 0);
  const pec = ['P', 'E', 'C', 'O'];
  for (let i = 0; i < 4; i++)
    letra(pec[i], 0.7 + i * 0.4, 0.95 + i * 0.4, 0.3, 0.68, 3.05, 0.1, BLANCO, NEGRO, 0.06);

  // ---------- concrete frame ----------
  caja(3.5, XD, 4.05, 4.55, 0.1, ZF, 'concreto', HORM);
  caja(3.5, XD, 4.55, 4.68, 0.0, ZF, 'concreto', 0x858071);
  caja(0.02, 3.5, 4.05, 4.55, 3.03, 3.12, 'concreto', HORM);
  caja(0.02, 3.5, 4.55, 4.68, 3.0, 3.12, 'concreto', 0x858071);
  for (const [a, b] of [[5.02, 5.4], [9.22, 9.58], [9.66, 10.02], [12.52, 12.86]]) {
    caja(a, b, 0, 4.7, 0.0, ZF, 'concreto', HORM);
    caja(a - 0.02, b + 0.02, 4.7, 4.98, 0.02, ZF, 'concreto', 0x6b675d);
  }
  pano('frente', 9.58, 9.66, 0, 4.1, 0.2, 'concreto', 0x6a655b);
  caja(0.02, 0.3, 0, 4.7, 3.0, 3.12, 'concreto', HORM);
  // blue and white paint marks on the double pillar
  pano('frente', 9.68, 9.98, 1.45, 1.85, -0.015, 'liso', 0x34548f);
  pano('frente', 9.26, 9.54, 0.3, 0.8, -0.015, 'liso', 0xa8b0ba);
  // exposed orange patch on the beam
  pano('frente', 5.7, 6.4, 4.16, 4.5, 0.085, 'liso', 0xa06a3c);
  // wire protection over the recessed ledge
  baranda('frente', 0.1, 3.3, 4.68, 3.06, {alto: 0.4, color: 0x77777a, cada: 0.2});

  // ---------- back ----------
  rejilla(4.2, 12.2, 5.2, 7.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x39444c, marco: 0x55524c, nx: 3, ny: 2});
  }, {margenX: 0.6, margenY: 0.5});
  ventana('fondo', 1.0, 2.4, 5.8, 7.2, ZB, {vidrio: 0x39444c, marco: 0x4a3a34, nx: 2});
  pano('fondo', 7.2, 9.6, 0, 3.0, ZB + 0.03, 'metal', 0x5b5e60);
}
