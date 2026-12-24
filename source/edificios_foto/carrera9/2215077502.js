export const medidas = { ancho: 10.1, fondo: 27.3, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2d31, MURO = 0x2f3135, OSC = 0x1d1f22, BEIGE = 0x9c8f7a, GRIS = 0x8b8b87;
  const XR = 10.04, ZF = 0.2;
  const h = z => 5.2 - 0.6 * (z - ZF) / 27.1; // top of the side party wall

  // ---------- Massing: front hall with a recessed garage opening ----------
  const D0 = 4.95, D1 = 8.45, DH = 3.0, ZR = 1.7;
  const H1 = h(8.22) - 0.15;
  caja(0, D0, 0, DH, ZF, ZR, 'liso', MURO);
  caja(D1, XR, 0, DH, ZF, ZR, 'liso', MURO);
  caja(0, XR, DH, H1, ZF, ZR, 'liso', MURO);
  caja(0, XR, 0, H1, ZR, 8.22, 'concreto', BEIGE);
  // rear wings following the lot outline
  const vols = [[0, ZF, 8.22], [6.85, 8.22, 13.8], [8.35, 13.8, 19.8], [7.05, 19.8, 27.22]];
  for (let i = 1; i < 4; i++) {
    const v = vols[i];
    caja(v[0], XR, 0, h(v[2]) - 0.15, v[1], v[2], 'concreto', BEIGE);
  }

  // ---------- Sheet roofs, falling gently to the back ----------
  for (const v of vols) {
    const x0 = v[0], za = v[1], zb = v[2];
    const ya = h(za) - 0.13, yb = h(zb) - 0.13, base = yb - 0.03;
    const n = Math.round((XR - 0.2 - x0) / 0.45);
    const w = (XR - 0.2 - x0) / n;
    for (let i = 0; i < n; i++) {
      inclinado(x0 + i * w, x0 + (i + 1) * w, ya, za, yb, zb, 'metal', i % 2 ? 0x85888a : 0x74777a);
    }
    cuad([x0, base, za], [x0, base, zb], [x0, yb, zb], [x0, ya, za], 'concreto', BEIGE);
    cuad([x0, base, za], [XR, base, za], [XR, ya, za], [x0, ya, za], 'concreto', BEIGE);
    cuad([x0, base, zb], [XR, base, zb], [XR, yb, zb], [x0, yb, zb], 'concreto', BEIGE);
  }

  // ---------- Right party wall, continuous sloping top ----------
  const XS = XR + 0.01, ZB = 27.22;
  cuad([XS, 0, ZF], [XS, 0, ZB], [XS, h(ZB), ZB], [XS, h(ZF), ZF], 'concreto', BEIGE);
  cuad([XR - 0.2, h(ZF) - 0.2, ZF], [XR - 0.2, h(ZB) - 0.2, ZB], [XR - 0.2, h(ZB), ZB], [XR - 0.2, h(ZF), ZF], 'concreto', BEIGE);
  cuad([XR - 0.2, h(ZF), ZF], [XS, h(ZF), ZF], [XS, h(ZB), ZB], [XR - 0.2, h(ZB), ZB], 'concreto', 0x75695a);
  cuad([XR - 0.2, h(ZB) - 0.2, ZB], [XS, h(ZB) - 0.2, ZB], [XS, h(ZB), ZB], [XR - 0.2, h(ZB), ZB], 'concreto', BEIGE);
  // weathered band under the coping
  cuad([XS + 0.005, h(ZF) - 0.14, ZF], [XS + 0.005, h(ZB) - 0.14, ZB], [XS + 0.005, h(ZB), ZB], [XS + 0.005, h(ZF), ZF], 'concreto', 0x7d705f);

  // AUTOLAVADO sign
  caja(XR, XR + 0.03, 3.4, 4.45, 1.2, 9.5, 'liso', 0xdedbd2);
  aviso('der', 1.25, 4.6, 3.45, 4.4, XR + 0.04, 'AUTO', {fondo: 0xdedbd2, tinta: 0xc23a34});
  aviso('der', 4.6, 9.45, 3.45, 4.4, XR + 0.04, 'LAVADO', {fondo: 0xdedbd2, tinta: 0x25262a});

  // graffiti: blobs made of stacked strips
  const blob = (zc, yc, rz, ry, p, col) => {
    const N = 6;
    for (let i = 0; i < N; i++) {
      const a = -1 + 2 * i / N, b = -1 + 2 * (i + 1) / N;
      const wa = rz * Math.sqrt(Math.max(0, 1 - a * a)), wb = rz * Math.sqrt(Math.max(0, 1 - b * b));
      const ya = yc + a * ry, yb = yc + b * ry;
      if (wa < 0.001) cuad([p, ya, zc - 0.02], [p, ya, zc + 0.02], [p, yb, zc + wb], [p, yb, zc - wb], 'liso', col);
      else if (wb < 0.001) cuad([p, ya, zc - wa], [p, ya, zc + wa], [p, yb, zc + 0.02], [p, yb, zc - 0.02], 'liso', col);
      else cuad([p, ya, zc - wa], [p, ya, zc + wa], [p, yb, zc + wb], [p, yb, zc - wb], 'liso', col);
    }
  };
  for (let i = 0; i < 6; i++) {
    blob(14 + i * 2, 3.1 + (i % 2) * 0.2, 1.35, 0.72, XR + 0.02 + i * 0.002, 0xc23b50);
  }
  const cols = [0xb9788c, 0x7fa3a8, 0xc9a35a, 0xa9566c, 0xd2c9b4, 0x7d74a8];
  for (let i = 0; i < 13; i++) {
    const z = 1.6 + i * 1.95;
    blob(z, 1.0 + (i % 3) * 0.15, 1.05, 0.85, XR + 0.02 + (i % 2) * 0.004, cols[i % 6]);
    blob(z + 0.1, 1.0 + (i % 3) * 0.15, 0.62, 0.48, XR + 0.032, cols[(i + 2) % 6]);
    blob(z + 0.1, 1.05 + (i % 3) * 0.15, 0.25, 0.22, XR + 0.038, 0x3c3540);
  }

  // ---------- Tall corrugated black fascia ----------
  const F0 = 4.4, F1 = 6.8;
  caja(0, XR, F0, F1, 0, ZF, 'metal', NEGRO);
  const nr = 56;
  for (let i = 0; i < nr; i++) {
    const x = 0.05 + i * (XR - 0.1) / nr;
    caja(x, x + 0.08, F0 + 0.04, F1 - 0.05, -0.03, 0, 'metal', 0x34363b);
  }
  caja(0, XR, F1 - 0.05, F1, -0.04, 0, 'metal', OSC);
  caja(0, XR, F0 - 0.05, F0 + 0.04, -0.04, ZF, 'metal', OSC);
  // rear props of the fascia
  for (let i = 0; i < 5; i++) {
    const x = 0.3 + i * 2.3;
    caja(x, x + 0.08, 4.9, 6.6, ZF, ZF + 0.08, 'metal', 0x55575a);
    cuad([x, 6.4, ZF], [x + 0.08, 6.4, ZF], [x + 0.08, 4.95, 1.6], [x, 4.95, 1.6], 'metal', 0x55575a);
  }

  // ---------- "Shine" script logo ----------
  const px = (u, v) => 4.12 + u + 0.22 * v;
  const py = (u, v) => 5.12 + 0.88 * v + 0.07 * u;
  const trazos = [
    [[.55,.85],[.42,1],[.22,.95],[.18,.75],[.42,.5],[.4,.2],[.2,.02],[0,.1],[-.02,.25]],
    [[.72,0],[.72,1.05]],
    [[.72,.4],[.85,.6],[.95,.5],[.95,0]],
    [[1.16,0],[1.16,.58]],
    [[1.16,.8],[1.16,.86]],
    [[1.36,0],[1.36,.6]],
    [[1.36,.4],[1.48,.6],[1.6,.5],[1.6,0]],
    [[1.8,.32],[2.05,.35],[2.02,.55],[1.88,.6],[1.77,.4],[1.8,.1],[1.95,0],[2.14,.12]]
  ];
  caja(4.2, 6.3, 5.15, 5.6, -0.055, 0, 'metal', NEGRO);
  const capas = [[0.25, -0.06, 0xe9e9e6], [0.19, -0.075, 0x111214], [0.105, -0.09, 0xf5f5f2]];
  for (const [w, z, col] of capas) {
    for (const t of trazos) {
      for (let i = 0; i < t.length - 1; i++) {
        let xa = px(t[i][0], t[i][1]), ya = py(t[i][0], t[i][1]);
        let xb = px(t[i+1][0], t[i+1][1]), yb = py(t[i+1][0], t[i+1][1]);
        const L = Math.sqrt((xb - xa) * (xb - xa) + (yb - ya) * (yb - ya));
        const dx = (xb - xa) / L, dy = (yb - ya) / L, e = w * 0.32, m = w / 2;
        xa -= dx * e; ya -= dy * e; xb += dx * e; yb += dy * e;
        cuad([xa - dy * m, ya + dx * m, z], [xb - dy * m, yb + dx * m, z],
             [xb + dy * m, yb - dx * m, z], [xa + dy * m, ya - dx * m, z], 'liso', col);
      }
    }
  }
  // four-pointed sparkle
  const sx = 6.52, sy = 6.05;
  caja(sx - 0.05, sx + 0.05, sy - 0.05, sy + 0.05, -0.06, 0, 'liso', 0xf5f5f2);
  cuad([sx, sy - 0.26, -0.07], [sx + 0.06, sy, -0.07], [sx, sy + 0.26, -0.07], [sx - 0.06, sy, -0.07], 'liso', 0xf5f5f2);
  cuad([sx - 0.2, sy, -0.07], [sx, sy - 0.06, -0.07], [sx + 0.2, sy, -0.07], [sx, sy + 0.06, -0.07], 'liso', 0xf5f5f2);
  caja(5.15, 6.45, 4.74, 4.97, -0.06, 0, 'liso', 0xe9e9e6);
  aviso('frente', 5.17, 6.43, 4.76, 4.95, -0.07, 'CAR WASH', {fondo: 0x15161a, tinta: 0xf5f5f2});

  // ---------- Lower facade: panel joints ----------
  for (const y of [0.75, 1.5, 2.25, 2.85, 3.65]) {
    if (y < DH) {
      pano('frente', 1.5, D0 - 0.12, y, y + 0.03, ZF - 0.006, 'liso', OSC);
      pano('frente', D1 + 0.12, 8.92, y, y + 0.03, ZF - 0.006, 'liso', OSC);
    } else pano('frente', 0, D0 - 0.12, y, y + 0.03, ZF - 0.006, 'liso', OSC);
  }
  caja(0, 0.1, 0, F0, 0.12, ZF, 'liso', OSC);
  caja(XR - 0.08, XR, 0, F0, 0.12, ZF, 'liso', OSC);

  // louvred vents
  for (const [a, b] of [[0.98, 1.45], [2.35, 2.82], [3.63, 4.1]]) {
    caja(a, b, 2.92, 3.56, 0.17, ZF, 'metal', 0x18191b);
    for (let i = 0; i < 8; i++) {
      const y = 2.95 + i * 0.074;
      caja(a + 0.03, b - 0.03, y, y + 0.035, 0.13, 0.17, 'metal', 0x5c5f63);
    }
  }

  // cream gated door with glass behind the bars
  caja(0.36, 1.4, 0, 0.14, 0.1, ZF, 'concreto', 0x55534f);
  ventana('frente', 0.4, 1.36, 0.14, 2.1, ZF - 0.01, {vidrio: 0x6d6a5c, marco: 0xc9c1a2, grosor: 0.08, saliente: 0.06, nx: 4, ny: 7});
  pano('frente', 0.48, 1.28, 0.22, 0.62, 0.12, 'metal', 0xb9b192);
  caja(1.14, 1.26, 1.05, 1.25, 0.09, ZF, 'metal', 0x6b6656);

  // ---------- Garage opening ----------
  caja(D0 - 0.1, D0, 0, F0 - 0.05, 0.12, ZF, 'metal', OSC);
  caja(D1, D1 + 0.1, 0, F0 - 0.05, 0.12, ZF, 'metal', OSC);
  caja(D0, D1, DH, 3.5, 0.05, ZF, 'metal', 0x45474b);
  caja(D0, D1, DH - 0.06, DH + 0.02, 0.03, ZF, 'metal', 0x66686b);
  caja(D0, D1, 3.5, 3.56, 0.02, ZF, 'metal', OSC);
  caja(6.62, 6.76, 3.18, 3.32, 0.03, 0.05, 'metal', 0xb8b8b4);
  // recess lining and back
  pano('frente', D0, D1, 0, DH, ZR - 0.01, 'liso', 0x17181a);
  pano('der', ZF, ZR, 0, DH, D0 + 0.01, 'liso', 0x222326);
  pano('izq', ZF, ZR, 0, DH, D1 - 0.01, 'liso', 0x6d6353);
  ventana('frente', D0 + 0.15, 6.7, 0.05, 2.6, ZR - 0.02, {vidrio: 0x202529, marco: 0x2c2e31, nx: 2, ny: 1});
  caja(6.8, D1 - 0.05, 0, 2.05, ZR - 0.08, ZR, 'liso', 0x9a8a70);
  techo(D0, D1, ZF, ZR, 0.02, 'concreto', 0x5a5a58);

  // right service door
  caja(9.0, 9.94, 0, 2.2, 0.14, ZF, 'metal', 0x1b1d20);
  caja(9.06, 9.88, 0.05, 2.14, 0.11, 0.14, 'metal', 0x34373b);
  ventana('frente', 9.2, 9.74, 1.45, 1.95, 0.11, {vidrio: 0x3b444b, marco: 0x202225, grosor: 0.05, saliente: 0.03});
  caja(9.72, 9.78, 0.95, 1.15, 0.06, 0.11, 'metal', 0xa5a5a0);
  caja(9.35, 9.65, 2.32, 2.46, 0.17, ZF, 'liso', 0xd8d8d2);

  // ---------- Conduit, slack cables, floodlights and cameras ----------
  caja(0.2, 0.25, 2.2, F0 - 0.05, 0.14, ZF, 'metal', 0x6a6c6e);
  const cable = (x0, x1, y0, y1, comba, col) => {
    const N = 8;
    for (let i = 0; i < N; i++) {
      const a = i / N, b = (i + 1) / N;
      const ya = y0 + (y1 - y0) * a - comba * 4 * a * (1 - a);
      const yb = y0 + (y1 - y0) * b - comba * 4 * b * (1 - b);
      const xa = x0 + (x1 - x0) * a, xb = x0 + (x1 - x0) * b;
      cuad([xa, ya, 0.11], [xb, yb, 0.11], [xb, yb + 0.03, 0.11], [xa, ya + 0.03, 0.11], 'liso', col);
    }
  };
  cable(0.2, 2.5, 4.0, 3.95, 0.25, 0x8d8d88);
  cable(2.5, 4.9, 3.95, 4.1, 0.12, 0x8d8d88);
  cable(4.9, 9.7, 4.1, 3.75, 0.15, 0x77787a);
  cable(0.2, 1.6, 3.8, 4.1, 0.3, 0x141517);
  for (const [x, y] of [[2.5, 3.93], [4.86, 4.08], [9.65, 3.72]]) {
    caja(x, x + 0.12, y, y + 0.12, 0.08, ZF, 'metal', 0x9a9b98);
  }
  const foco = (x, y, col) => {
    caja(x + 0.08, x + 0.14, y + 0.05, y + 0.12, -0.05, ZF, 'metal', 0x55575a);
    caja(x, x + 0.24, y, y + 0.18, -0.2, -0.05, 'metal', col);
  };
  foco(0.12, 3.0, 0xdededa);
  foco(0.35, 3.75, 0x3d4043);
  foco(0.85, 3.65, 0xd5d5d0);
  foco(8.75, 3.6, 0xd5d5d0);
  foco(9.55, 3.55, 0xd5d5d0);

  // ---------- Hidden sides: plain walls with a few courtyard windows ----------
  ventana('fondo', 1.2, 2.8, 1.2, 2.5, 8.22, {vidrio: 0x55636b, marco: 0x4a4c4e, nx: 2});
  ventana('fondo', 4.0, 5.6, 1.2, 2.5, 8.22, {vidrio: 0x55636b, marco: 0x4a4c4e, nx: 2});
  ventana('izq', 9.4, 10.8, 1.2, 2.4, 6.85, {vidrio: 0x55636b, marco: 0x4a4c4e, nx: 2});
  caja(6.81, 6.85, 0, 2.1, 11.8, 12.7, 'metal', 0x4b4d50);
  ventana('izq', 22.4, 24.0, 1.4, 2.5, 7.05, {vidrio: 0x55636b, marco: 0x4a4c4e, nx: 2});
  ventana('fondo', 7.9, 9.1, 2.6, 3.3, ZB, {vidrio: 0x55636b, marco: 0x4a4c4e, nx: 2});
  // translucent roof sheets
  for (const x of [2.0, 5.2, 8.1]) {
    inclinado(x, x + 0.8, h(2.4) - 0.11, 2.4, h(6.6) - 0.11, 6.6, 'liso', 0xb9c0bd);
  }
}
