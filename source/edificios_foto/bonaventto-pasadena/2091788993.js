export const medidas = { ancho: 11.1, fondo: 19.9, alto: 5.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ACERO = 0x2b2d30, CHAPA = 0xb9bdbd, CHAPA2 = 0xa6abac, BLANCO = 0xe6e4de;
  const LADR = 0x9c6045, GRANATE = 0x6b2a27, GRAVA = 0x8d877c;
  const XR = 10.95, ZB = 19.5;

  // ---------- floor ----------
  caja(3.9, XR, 0, 0.06, 0.22, ZB, 'concreto', GRAVA);
  caja(0.05, 3.9, 0, 0.06, 1.12, 4.6, 'liso', 0x7c4038);
  caja(0.05, 3.9, 0, 0.06, 4.6, ZB, 'concreto', GRAVA);

  // ---------- party walls and back wall ----------
  caja(0.05, 0.2, 0, 3.3, 4.6, ZB, 'ladrillo', LADR);
  caja(XR - 0.15, XR, 0, 3.3, 0.7, ZB, 'ladrillo', LADR);
  caja(0.05, XR, 0, 4.3, ZB - 0.15, ZB, 'ladrillo', LADR);
  caja(0.05, 0.22, 3.3, 3.38, 4.6, ZB, 'concreto', 0x9a958b);
  caja(XR - 0.17, XR, 3.3, 3.38, 0.7, ZB, 'concreto', 0x9a958b);
  rejilla(0.6, 10.4, 2.5, 3.9, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZB - 0.15, {vidrio: 0x8fa3ad, marco: ACERO, nx: 2});
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x6f828c, marco: ACERO, nx: 2});
  }, {margenX: 0.2, margenY: 0});

  // ---------- shed roof: slight fall to the back, left strip folded down ----------
  const ry = z => 5.2 - 0.035 * z;
  const Z0 = 0.05, Z1 = 1.12;
  const franja = (xa, xb, z0, color) => {
    cuad([xa, ry(z0), z0], [xb, ry(z0), z0], [xb, ry(ZB), ZB], [xa, ry(ZB), ZB], 'metal', color);
    cuad([xa, ry(z0) - 0.06, z0], [xb, ry(z0) - 0.06, z0], [xb, ry(ZB) - 0.06, ZB], [xa, ry(ZB) - 0.06, ZB], 'liso', 0x35383b);
  };
  const n1 = 20, n2 = 6;
  for (let i = 0; i < n1; i++) {
    const w = (XR - 3.9) / n1;
    franja(3.9 + i * w, 3.9 + (i + 1) * w, Z0, i % 2 ? CHAPA : CHAPA2);
  }
  for (let i = 0; i < n2; i++) {
    const w = 2.0 / n2;
    franja(1.9 + i * w, 1.9 + (i + 1) * w, Z1, i % 2 ? CHAPA : CHAPA2);
  }
  cuad([0.05, ry(Z1) - 0.6, Z1], [1.9, ry(Z1), Z1], [1.9, ry(ZB), ZB], [0.05, ry(ZB) - 0.6, ZB], 'metal', CHAPA2);
  cuad([0.05, ry(Z1) - 0.72, Z1], [1.9, ry(Z1) - 0.12, Z1], [1.9, ry(Z1), Z1], [0.05, ry(Z1) - 0.6, Z1], 'metal', CHAPA);

  // pale sheet edge with ribs, and dark edge beam below
  caja(3.9, XR, 5.1, 5.24, Z0, Z0 + 0.08, 'metal', 0xc9cccb);
  caja(1.9, 3.9, 5.06, 5.2, Z1, Z1 + 0.08, 'metal', 0xc9cccb);
  caja(3.9, 3.98, 5.06, 5.24, Z0, Z1 + 0.08, 'metal', 0xc9cccb);
  for (let i = 0; i < 28; i++) {
    const x = 3.95 + i * 0.25;
    caja(x, x + 0.09, 5.2, 5.28, Z0, Z0 + 0.35, 'metal', 0xd2d4d2);
  }
  caja(3.9, XR, 4.78, 5.1, 0.5, 0.62, 'metal', ACERO);
  caja(1.9, 3.9, 4.76, 5.08, 1.2, 1.32, 'metal', ACERO);

  // ---------- steel frame ----------
  const filas = [0.5, 5.2, 9.9, 14.6, 19.15];
  filas.forEach((z, k) => {
    [5.75, 9.45].forEach(x => {
      caja(x - 0.09, x + 0.09, 0, ry(z) - 0.08, z, z + 0.16, 'metal', ACERO);
    });
    const zl = k === 0 ? 1.25 : z;
    caja(1.92, 2.1, 0, ry(zl) - 0.08, zl, zl + 0.16, 'metal', k === 0 ? 0xc8c2b2 : ACERO);
    caja(0.2, 0.32, 0, ry(zl) - 0.62, zl, zl + 0.14, 'metal', ACERO);
    caja(XR - 0.28, XR - 0.15, 0, ry(z) - 0.08, Math.max(z, 0.7), Math.max(z, 0.7) + 0.14, 'metal', ACERO);
    if (k > 0) caja(1.92, XR, ry(z) - 0.34, ry(z) - 0.08, z, z + 0.12, 'metal', ACERO);
  });
  // longitudinal rafters
  [2.0, 5.75, 9.45, XR - 0.2].forEach(x => {
    const z0 = x < 3 ? 1.25 : 0.5;
    cuad([x, ry(z0) - 0.06, z0], [x, ry(z0) - 0.34, z0], [x, ry(ZB) - 0.34, ZB], [x, ry(ZB) - 0.06, ZB], 'metal', ACERO);
  });

  // bent service mast beside the garage
  caja(3.9, 3.98, 0, 4.98, 0.24, 0.32, 'metal', 0x303234);
  caja(3.9, 4.75, 4.9, 4.98, 0.24, 0.32, 'metal', 0x303234);
  caja(4.35, 4.75, 4.96, 5.12, 0.16, 0.36, 'metal', 0xb0b2b0);

  // ---------- street enclosure: green tarp over black tarp ----------
  const interp = (pts, x) => {
    for (let i = 0; i < pts.length - 1; i++) {
      if (x <= pts[i + 1][0]) {
        const t = (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]);
        return pts[i][1] + t * (pts[i + 1][1] - pts[i][1]);
      }
    }
    return pts[pts.length - 1][1];
  };
  const arriba = [[3.9, 3.72], [5.0, 3.62], [6.0, 3.7], [7.2, 3.88], [8.2, 4.12], [9.45, 4.42], [10.2, 4.28], [10.95, 4.12]];
  const union = [[3.9, 1.6], [5.0, 1.5], [6.4, 1.62], [7.8, 1.86], [9.0, 1.95], [10.95, 1.9]];
  const verdes = [0x259078, 0x2b9c83, 0x218570, 0x30a58b];
  const negros = [0x34373a, 0x3d4043, 0x2c2f32];
  const N = 36, dx = (XR - 3.9) / N;
  const zt = (i, j) => 0.37 + 0.05 * Math.sin(i * 1.7 + j * 1.1) + 0.03 * Math.sin(i * 0.6 - j * 2.0);
  const tela = (yb, yt, filasT, cols, j0) => {
    for (let i = 0; i < N; i++) {
      const xa = 3.9 + i * dx, xb = xa + dx;
      for (let j = 0; j < filasT; j++) {
        const y = (x, q) => yb(x) + (yt(x) - yb(x)) * q / filasT;
        const c = cols[(i * 3 + j * 5 + ((i * j) % 3)) % cols.length];
        cuad([xa, y(xa, j), zt(i, j + j0)], [xb, y(xb, j), zt(i + 1, j + j0)],
             [xb, y(xb, j + 1), zt(i + 1, j + j0 + 1)], [xa, y(xa, j + 1), zt(i, j + j0 + 1)], 'liso', c);
      }
    }
  };
  tela(() => 0.03, x => interp(union, x), 3, negros, 0);
  tela(x => interp(union, x), x => interp(arriba, x), 5, verdes, 3);
  // black steel rail crossing in front of the tarp
  caja(3.9, XR, 2.66, 2.86, 0.21, 0.3, 'metal', 0x1f2224);
  caja(XR - 0.12, XR, 0, 4.1, 0.3, 0.48, 'metal', ACERO);
  // tarp return on the left, behind the garage line
  cuad([3.9, 0, 0.3], [3.9, 0, 4.6], [3.9, 3.8, 4.6], [3.9, 3.72, 0.3], 'liso', 0x259078);
  // rubble at the foot of the tarp
  for (let i = 0; i < 14; i++) {
    const x = 4.3 + i * 0.46, s = 0.1 + 0.05 * (i % 3);
    caja(x, x + s * 1.6, 0, 0.06 + s * 0.6, 0.22, 0.3, 'concreto', i % 4 === 1 ? 0xa0644a : 0xa39a88);
  }

  // ---------- garage bay on the left ----------
  const GX0 = 0.05, GX1 = 3.78, GZ = 1.2, GF = 4.5;
  caja(GX0, GX1, 0, 3.6, GF, GF + 0.18, 'liso', BLANCO);
  caja(GX0, GX1 + 0.05, 3.6, 3.74, GF - 0.12, GF + 0.24, 'concreto', 0xb9b7b0);
  caja(GX0, GX0 + 0.1, 0, 2.6, GZ, GF, 'liso', BLANCO);
  caja(GX1 - 0.14, GX1, 0, 2.6, GZ + 0.1, GF, 'liso', GRANATE);
  // stepped white and maroon trim at the right pier
  caja(GX1 - 0.26, GX1, 0, 2.6, GZ, GZ + 0.12, 'liso', BLANCO);
  for (let i = 0; i < 4; i++) {
    caja(GX1 - 0.4, GX1 - 0.26, 0.3 + i * 0.6, 0.6 + i * 0.6, GZ + 0.04, GZ + 0.12, 'liso', GRANATE);
  }
  // rear wall of the bay: dado, maroon panel, window and glazed door
  pano('frente', GX0 + 0.1, GX1 - 0.14, 0.06, 0.9, GF - 0.01, 'liso', GRANATE);
  pano('frente', 2.75, GX1 - 0.14, 0.9, 2.7, GF - 0.01, 'liso', GRANATE);
  ventana('frente', 0.3, 1.6, 1.0, 2.3, GF, {vidrio: 0x7f959f, marco: BLANCO, nx: 3});
  ventana('frente', 1.8, 2.65, 0.08, 2.3, GF, {vidrio: 0x71868f, marco: BLANCO, nx: 2, ny: 3});

  // sloping dark translucent roof with metal bars
  const gy = z => 2.72 + (z - 1.12) * 0.24;
  cuad([GX0, gy(1.12), 1.12], [GX1, gy(1.12), 1.12], [GX1, gy(GF), GF], [GX0, gy(GF), GF], 'vidrio', 0x565b60);
  for (let i = 0; i <= 5; i++) {
    const x = GX0 + i * (GX1 - GX0 - 0.05) / 5;
    inclinado(x, x + 0.05, gy(1.12) + 0.025, 1.12, gy(GF) + 0.025, GF, 'metal', 0x8b8e90);
  }
  [2.2, 3.3].forEach(z => {
    inclinado(GX0, GX1, gy(z) + 0.02, z, gy(z + 0.05) + 0.02, z + 0.05, 'metal', 0x777a7c);
  });
  caja(GX0, GX1, 2.58, 2.74, 1.12, 1.24, 'metal', 0x6d6f70);
  [GX0 + 0.02, GX1 - 0.02].forEach(x => {
    cuad([x, 2.58, 1.2], [x, 2.58, GF], [x, gy(GF), GF], [x, gy(1.2), 1.2], 'liso', 0xa7a59f);
  });

  // white barred gate
  const PZ = 1.2;
  for (let i = 0; i <= 21; i++) {
    const x = GX0 + 0.02 + i * 0.165;
    caja(x, x + 0.03, 0.04, 2.6, PZ, PZ + 0.03, 'metal', 0xf0f0ec);
  }
  [0.04, 1.02, 2.5].forEach(y => {
    caja(GX0, GX1 - 0.1, y, y + 0.06, PZ - 0.01, PZ + 0.04, 'metal', 0xf0f0ec);
  });
  caja(1.72, 1.79, 0, 2.6, PZ - 0.01, PZ + 0.05, 'metal', 0xf0f0ec);

  // signs hung on the gate
  const cartel = (a0, a1, y0, y1, color) => caja(a0, a1, y0, y1, PZ - 0.03, PZ + 0.01, 'liso', color);
  cartel(0.55, 1.0, 1.25, 1.75, 0xf2f1ea);
  aviso('frente', 0.55, 1.0, 1.25, 1.75, PZ - 0.04, 'GARAJE', {fondo: 0xf2f1ea, tinta: 0xb32820});
  aviso('frente', 0.55, 1.0, 1.08, 1.25, PZ - 0.04, 'PROHIBIDO PARQUEAR', {fondo: 0xf2f1ea, tinta: 0x222222});
  cartel(0.55, 1.0, 1.08, 1.25, 0xf2f1ea);
  cartel(1.95, 2.4, 1.32, 1.8, 0xe9e8cf);
  aviso('frente', 1.95, 2.4, 1.32, 1.8, PZ - 0.04, 'P', {fondo: 0xe9e8cf, tinta: 0x1c1c1c});
  cartel(1.95, 2.4, 1.15, 1.32, 0xd9dc7a);
  aviso('frente', 1.95, 2.4, 1.15, 1.32, PZ - 0.04, 'PROHIBIDO PARQUEAR', {fondo: 0xd9dc7a, tinta: 0x1c1c1c});
}
