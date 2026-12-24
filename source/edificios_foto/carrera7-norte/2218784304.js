export const medidas = { ancho: 15, fondo: 32.5, alto: 25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xab6542, LADOSC = 0x8a4e36, LADLADO = 0x96583e, BANDA = 0xb8714c;
  const PIEDRA = 0xb99a6c, CREMA = 0xd3ccba, REMATE = 0x3b3331, MARCO = 0x4a4540;
  const VID = 0x7f96a6, VIDOSC = 0x46525a, SPAN = 0x9aa39c, MADERA = 0xb88c56, JUNTA = 0x5c3426;
  const X0 = 0.04, XR = 9.4, ZL = 2.3, ZS = 1.75, ZR = 0.65, ZG = 3.7, ZB = 28;
  const SOFL = 3.3, SOFR = 4.6, TOP = 22.3;
  const F = k => 3.9 + 2.65 * (k - 2);

  // ---------- helpers ----------
  const tapa = (pts, y, mat, col) => {
    const n = pts.length, P = q => [q[0], y, q[1]];
    let i = 1;
    while (i < n - 1) {
      if (i + 2 <= n - 1) {
        cuad(P(pts[0]), P(pts[i]), P(pts[i + 1]), P(pts[i + 2]), mat, col);
        i += 2;
      } else {
        const b = pts[i], c = pts[i + 1];
        cuad(P(pts[0]), P(b), P([(b[0] + c[0]) / 2, (b[1] + c[1]) / 2]), P(c), mat, col);
        i += 1;
      }
    }
  };
  const prisma = (pts, y0, y1, mat, col, colBase) => {
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    tapa(pts, y1, mat, col);
    tapa(pts, y0, colBase === undefined ? mat : 'liso', colBase === undefined ? col : colBase);
  };
  const azar = (i, j, s) => {
    const v = Math.sin(i * 127.1 + j * 311.7 + s * 74.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const TONOS = [0xd6b98a, 0xc9a671, 0xdcc59c, 0xbf9a66, 0xcdb083, 0xe0cda8, 0xc4a57a];
  // irregular flagstone cladding between two plan points
  const piedra = (ax, az, bx, bz, y0, y1, nx, ny, s) => {
    const V = (i, j) => {
      const u = (i === 0 || i === nx) ? i / nx : (i + (azar(i, j, s) - 0.5) * 0.65) / nx;
      const v = (j === 0 || j === ny) ? j / ny : (j + (azar(i, j, s + 1) - 0.5) * 0.65) / ny;
      return [u, v];
    };
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const q = [V(i, j), V(i + 1, j), V(i + 1, j + 1), V(i, j + 1)];
      const cu = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4;
      const cv = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
      const r = q.map(p => {
        const u = cu + (p[0] - cu) * 0.93, v = cv + (p[1] - cv) * 0.93;
        return [ax + (bx - ax) * u, y0 + (y1 - y0) * v, az + (bz - az) * u - 0.015];
      });
      cuad(r[0], r[1], r[2], r[3], 'concreto', TONOS[Math.floor(azar(i, j, s + 2) * TONOS.length)]);
    }
  };
  const arco = (cx, cy, r0, r1, zf, zb, n, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      const p = (r, t, z) => [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
      cuad(p(r0, a, zf), p(r1, a, zf), p(r1, b, zf), p(r0, b, zf), mat, col);
      cuad(p(r1, a, zf), p(r1, a, zb), p(r1, b, zb), p(r1, b, zf), mat, col);
      cuad(p(r0, a, zf), p(r0, a, zb), p(r0, b, zb), p(r0, b, zf), mat, col);
    }
  };
  const medioVidrio = (cx, cy, r, z, n, col) => {
    for (let i = 0; i < n; i += 2) {
      const p = t => [cx + r * Math.cos(Math.PI * t / n), cy + r * Math.sin(Math.PI * t / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'vidrio', col);
    }
  };

  // ---------- main volumes ----------
  caja(X0, XR, 0, SOFR, ZG, ZB, 'ladrillo', LADOSC);
  caja(X0, 3.7, SOFL, TOP, ZL, ZB, 'ladrillo', LAD);
  caja(3.7, XR, SOFR, TOP, ZS, ZB, 'ladrillo', LAD);
  caja(XR, 14.05, 0, TOP, 16, ZB, 'ladrillo', LADLADO);
  caja(XR, 13.7, 0, 3.4, 6.15, 16, 'ladrillo', LADOSC);
  caja(X0, 14.05, 0, 3.2, ZB, 32.1, 'ladrillo', LADLADO);
  techo(X0, 14.05, ZB, 32.1, 3.21, 'concreto', 0x8f8a82);
  techo(XR, 13.7, 6.15, 16, 3.41, 'concreto', 0x8f8a82);
  // soffits
  cuad([X0, SOFL, ZL], [3.7, SOFL, ZL], [3.7, SOFL, ZG], [X0, SOFL, ZG], 'liso', CREMA);
  cuad([3.7, SOFR, ZS], [XR, SOFR, ZS], [XR, SOFR, ZG], [3.7, SOFR, ZG], 'liso', CREMA);
  caja(X0, 3.7, SOFL, SOFL + 0.07, ZL - 0.03, ZL, 'liso', CREMA);

  // ---------- left party wall ----------
  pano('izq', ZL, ZB, SOFL, TOP, 0.03, 'ladrillo', LADLADO);
  for (let k = 3; k <= 8; k++) pano('izq', ZL, ZB, F(k) - 0.35, F(k), 0.015, 'ladrillo', BANDA);
  pano('izq', ZG, ZB, 0, 3.2, 0.02, 'liso', 0xe2dfda);

  // ---------- left glazed bay ----------
  const gx0 = 0.3, gxm = 0.76, gx1 = 1.78;
  for (let k = 2; k <= 7; k++) {
    const b = F(k), filas = [[0, 0.85, VID], [0.85, 2.12, VID], [2.12, 2.65, SPAN]];
    for (const f of filas) {
      ventana('frente', gx0, gxm, b + f[0], b + f[1], ZL, { vidrio: f[2], marco: MARCO, grosor: 0.045 });
      ventana('frente', gxm, gx1, b + f[0], b + f[1], ZL, { vidrio: f[2], marco: MARCO, grosor: 0.045 });
    }
  }
  const acx = (gx0 + gx1) / 2, ar = (gx1 - gx0) / 2, ay = F(8);
  medioVidrio(acx, ay, ar, ZL - 0.025, 14, VID);
  arco(acx, ay, ar - 0.05, ar, ZL - 0.06, ZL, 14, 'metal', MARCO);
  arco(acx, ay, ar, ar + 0.1, ZL - 0.05, ZL, 14, 'liso', 0xe6e0d4);
  caja(gxm - 0.025, gxm + 0.025, ay, ay + 0.66, ZL - 0.06, ZL, 'metal', MARCO);
  caja(gx0 + 0.1, gx1 - 0.1, ay + 0.33, ay + 0.37, ZL - 0.06, ZL, 'metal', MARCO);
  // projecting brick sill
  caja(0.12, 1.92, 3.76, 3.9, ZL - 0.09, ZL, 'ladrillo', BANDA);
  caja(0.2, 1.84, 3.66, 3.76, ZL - 0.05, ZL, 'ladrillo', LADOSC);

  // toothed brick joints
  for (let y = 5.95; y < 22.1; y += 0.2) caja(1.93, 2.04, y, y + 0.09, ZL - 0.05, ZL, 'ladrillo', JUNTA);
  for (let y = 4.95; y < 22.4; y += 0.2) caja(8.74, 8.84, y, y + 0.09, ZR - 0.04, ZR + 0.08, 'ladrillo', JUNTA);

  // ---------- oblique brick pier, chimney and stepped corbel ----------
  const PB = 5.9;
  prisma([[2.05, ZL], [3.7, 1.4], [3.7, ZL]], PB, TOP, 'ladrillo', LAD);
  const N = 12, h = (PB - 4.0) / N;
  for (let i = 0; i < N; i++) {
    const t = i / N;
    const xl = 2.05 + 1.5 * t, zf = 1.4 + 0.82 * t;
    prisma([[xl, ZL], [3.7, zf], [3.7, ZL]], PB - (i + 1) * h, PB - i * h, 'ladrillo', i % 2 ? LADOSC : BANDA);
  }
  prisma([[2.05, ZL], [3.7, 1.4], [3.7, 3.1], [2.05, 3.1]], TOP, 23.2, 'ladrillo', LAD);
  prisma([[2.0, ZL - 0.05], [3.75, 1.36], [3.75, 3.15], [2.0, 3.15]], 23.2, 23.4, 'metal', REMATE);
  // small stepped corbel beside the lower left block
  for (let i = 0; i < 5; i++)
    caja(3.7, 3.78 + i * 0.07, 3.9 + i * 0.14, 3.9 + (i + 1) * 0.14, ZL, ZG, 'ladrillo', i % 2 ? LADOSC : LAD);

  // ---------- stone section ----------
  pano('frente', 3.7, 6.7, SOFR, TOP, ZS - 0.005, 'concreto', PIEDRA);
  piedra(3.7, ZS - 0.005, 6.62, ZS - 0.005, SOFR + 0.35, TOP, 7, 40, 3);
  for (let i = 0; i < 22; i++) {
    const a = 3.7 + i * 2.95 / 22;
    pano('frente', a, a + 2.95 / 22, SOFR, SOFR + 0.35, ZS - 0.03, 'ladrillo', [LAD, BANDA, 0xc08a62][i % 3]);
  }
  for (let k = 3; k <= 8; k++) {
    const y0 = F(k) + 0.1, y1 = y0 + 1.35, a = 4.4, b = 5.58, zf = ZS - 0.17;
    caja(a - 0.19, a, y0 - 0.05, y1 + 0.2, zf, ZS, 'ladrillo', LAD);
    caja(b, b + 0.19, y0 - 0.05, y1 + 0.2, zf, ZS, 'ladrillo', LAD);
    caja(a, b, y1, y1 + 0.2, zf, ZS, 'ladrillo', BANDA);
    caja(a - 0.24, b + 0.24, y0 - 0.15, y0, zf - 0.05, ZS, 'ladrillo', BANDA);
    caja(a - 0.14, b + 0.14, y0 - 0.24, y0 - 0.15, zf + 0.03, ZS, 'ladrillo', LADOSC);
    ventana('frente', a, b, y0 + 0.42, y1, ZS - 0.03, { vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2 });
    ventana('frente', a, b, y0, y0 + 0.42, ZS - 0.03, { vidrio: VID, marco: MARCO, grosor: 0.05 });
  }

  // ---------- right projecting brick volume ----------
  const PR = [[6.6, ZS], [6.8, ZR], [8.8, ZR], [XR, 1.2], [XR, ZS]];
  prisma(PR, SOFR, 22.65, 'ladrillo', LAD, CREMA);
  cuad([6.59, SOFR, ZS], [6.79, SOFR, ZR], [6.79, 22.65, ZR], [6.59, 22.65, ZS], 'ladrillo', LADOSC);
  prisma([[6.55, ZS + 0.3], [6.76, ZR - 0.05], [8.82, ZR - 0.05], [XR, 1.14], [XR, ZS + 0.3]], 22.65, 22.8, 'metal', REMATE);
  for (let i = 0; i < 15; i++)
    pano('frente', 6.8 + i * 2 / 15, 6.8 + (i + 1) * 2 / 15, SOFR, SOFR + 0.3, ZR - 0.012, 'ladrillo', [BANDA, LAD, 0xc08a62][i % 3]);
  aviso('frente', 7.75, 8.65, SOFR + 0.05, SOFR + 0.33, ZR - 0.03, 'PENTA I', { fondo: LAD, tinta: 0x33251f });

  // ---------- ground floor ----------
  prisma([[X0, 2.27], [9.35, 0.08], [9.35, ZG], [X0, ZG]], 0, 0.9, 'concreto', 0xa39274);
  piedra(X0, 2.265, 9.35, 0.075, 0, 0.9, 22, 3, 11);
  prisma([[X0, 2.25], [5.3, 1.018], [5.3, 1.4], [X0, 2.63]], 0.9, 1.05, 'ladrillo', BANDA);
  prisma([[5.3, 1.018], [9.35, 0.07], [9.35, 0.45], [5.3, 1.4]], 0.9, 1.2, 'ladrillo', BANDA);

  // big left window
  caja(0.4, 0.55, 1.35, 3.15, ZG - 0.1, ZG, 'ladrillo', LAD);
  caja(2.55, 2.7, 1.35, 3.15, ZG - 0.1, ZG, 'ladrillo', LAD);
  caja(0.4, 2.7, 1.25, 1.4, ZG - 0.14, ZG, 'ladrillo', BANDA);
  ventana('frente', 0.55, 2.55, 1.4, 1.85, ZG, { vidrio: VIDOSC, marco: MARCO, nx: 3 });
  ventana('frente', 0.55, 2.55, 1.85, 3.1, ZG, { vidrio: VIDOSC, marco: MARCO, nx: 3 });
  caja(2.98, 3.7, 0.9, SOFL, 3.2, ZG, 'ladrillo', LAD);
  // narrow window and stone stele
  caja(4.7, 4.85, 1.2, 3.2, ZG - 0.1, ZG, 'ladrillo', LAD);
  caja(4.7, 5.65, 3.1, 3.25, ZG - 0.1, ZG, 'ladrillo', BANDA);
  ventana('frente', 4.85, 5.6, 1.3, 3.1, ZG, { vidrio: 0xa9b3ae, marco: 0xc7bda5, nx: 2, ny: 3 });
  caja(5.35, 6.05, 0.9, 3.5, 2.5, 2.85, 'concreto', PIEDRA);
  piedra(5.35, 2.495, 6.05, 2.495, 0.9, 3.5, 2, 6, 21);

  // arched entrance
  const dx = 8.0, dy = 3.0, dr = 0.92;
  arco(dx, dy, dr, dr + 0.3, ZG - 0.18, ZG, 16, 'ladrillo', BANDA);
  caja(dx - dr - 0.3, dx - dr, 0.9, dy, ZG - 0.18, ZG, 'ladrillo', LAD);
  caja(dx + dr, dx + dr + 0.3, 0.9, dy, ZG - 0.18, ZG, 'ladrillo', LAD);
  medioVidrio(dx, dy, dr, ZG - 0.03, 16, VIDOSC);
  arco(dx, dy, dr - 0.08, dr, ZG - 0.1, ZG, 16, 'liso', MADERA);
  for (const s of [-1, 1]) caja(dx + s * 0.5 - 0.04, dx + s * 0.5 + 0.04, dy, dy + 0.73, ZG - 0.09, ZG, 'liso', MADERA);
  caja(dx - dr, dx + dr, dy - 0.1, dy + 0.04, ZG - 0.11, ZG, 'liso', MADERA);
  const op = { vidrio: VIDOSC, marco: MADERA, grosor: 0.09 };
  ventana('frente', dx - dr, dx - 0.5, 0.9, dy - 0.1, ZG, op);
  ventana('frente', dx + 0.5, dx + dr, 0.9, dy - 0.1, ZG, op);
  ventana('frente', dx - 0.5, dx + 0.5, 0.9, dy - 0.1, ZG, { vidrio: VIDOSC, marco: MADERA, grosor: 0.15, saliente: 0.08 });
  caja(dx + 0.28, dx + 0.31, 1.7, 2.2, ZG - 0.13, ZG, 'metal', 0xc9b070);

  // low side wing
  caja(XR, 13.7, 3.4, 3.52, 6.15, 6.45, 'ladrillo', BANDA);
  ventana('frente', 11.0, 12.6, 1.2, 2.6, 6.15, { vidrio: VIDOSC, marco: MARCO, nx: 2 });

  // ---------- inferred right side, rear wing and back ----------
  for (let k = 2; k <= 8; k++) {
    const y0 = F(k) + 0.35, y1 = y0 + 1.3;
    const o = { vidrio: VID, marco: MARCO, nx: 2 };
    for (const z of [4.5, 8.2, 11.9]) {
      ventana('der', z, z + 1.7, y0, y1, XR, o);
      caja(XR, XR + 0.08, y0 - 0.12, y0, z - 0.1, z + 1.8, 'ladrillo', BANDA);
    }
    for (const x of [10.1, 12.1]) ventana('frente', x, x + 1.3, y0, y1, 16, o);
    for (const z of [17.5, 21.2, 24.9]) ventana('der', z, z + 1.7, y0, y1, 14.05, o);
    for (const x of [1.0, 4.3, 7.6, 10.9]) {
      ventana('fondo', x, x + 2.1, y0, y1, ZB, { vidrio: VID, marco: MARCO, nx: 3 });
      caja(x - 0.1, x + 2.2, y0 - 0.12, y0, ZB, ZB + 0.08, 'ladrillo', BANDA);
    }
  }
  for (const x of [1.2, 5.6, 10]) ventana('fondo', x, x + 2.4, 0.4, 2.5, 32.1, { vidrio: VIDOSC, marco: MARCO, nx: 3 });

  // ---------- roof ----------
  techo(X0, XR, ZS + 0.6, ZB, TOP + 0.01, 'concreto', 0x8b867e);
  techo(XR, 14.05, 16, ZB, TOP + 0.01, 'concreto', 0x8b867e);
  const muro = (x0, x1, z0, z1) => {
    caja(x0, x1, TOP, TOP + 0.3, z0, z1, 'ladrillo', LADOSC);
    caja(x0, x1, TOP + 0.3, TOP + 0.42, z0, z1, 'metal', REMATE);
  };
  muro(X0, 2.05, ZL, ZL + 0.25);
  muro(3.7, 6.6, ZS, ZS + 0.25);
  muro(X0, X0 + 0.25, ZL + 0.25, ZB);
  muro(XR - 0.25, XR, ZS + 0.3, 16);
  muro(XR - 0.25, 14.05, 16, 16.25);
  muro(13.8, 14.05, 16.25, ZB);
  muro(X0 + 0.25, 13.8, ZB - 0.25, ZB);
  // lift and stair housing
  caja(4.2, 8.2, TOP, 24.7, 15, 20, 'ladrillo', LADLADO);
  caja(4.1, 8.3, 24.7, 24.9, 14.9, 20.1, 'concreto', 0x77726b);
  ventana('der', 16.2, 17.2, TOP + 0.05, TOP + 2.05, 8.2, { vidrio: VIDOSC, marco: MARCO });
}
