export const medidas = { ancho: 6.2, fondo: 15.1, alto: 17.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xb39074, CON2 = 0xa98468, JUNTA = 0x7d6351, VETA = 0xa07c62;
  const MAD = 0x625b54, NEGRO = 0x1d2023, VID = 0x2c3a46, VID2 = 0x1c262c;
  const L = 6.26;
  // u: along the oblique facade (0 left, 1 right); v: depth (0 front, 1 back)
  const P = (u, v, y) => [
    (1 - v) * 5.5 * u + v * 6.2 * u,
    y,
    (1 - v) * (3 - 3 * u) + v * (15.1 - 3.3 * u)
  ];
  const wallU = (u0, u1, y0, y1, v, m, c) =>
    cuad(P(u0, v, y0), P(u1, v, y0), P(u1, v, y1), P(u0, v, y1), m, c);
  const wallV = (v0, v1, y0, y1, u, m, c) =>
    cuad(P(u, v0, y0), P(u, v1, y0), P(u, v1, y1), P(u, v0, y1), m, c);
  const flat = (u0, u1, v0, v1, y, m, c) =>
    cuad(P(u0, v0, y), P(u0, v1, y), P(u1, v1, y), P(u1, v0, y), m, c);
  const prisma = (u0, u1, v0, v1, y0, y1, m, c) => {
    wallU(u0, u1, y0, y1, v0, m, c);
    wallU(u0, u1, y0, y1, v1, m, c);
    wallV(v0, v1, y0, y1, u0, m, c);
    wallV(v0, v1, y0, y1, u1, m, c);
    flat(u0, u1, v0, v1, y1, m, c);
    if (y0 > 0.01) flat(u0, u1, v0, v1, y0, m, c);
  };
  // window on a front/back wall (d = -1 faces front, +1 faces back)
  const winU = (u0, u1, y0, y1, v, d, nx, ny, col) => {
    wallU(u0, u1, y0, y1, v + d * 0.002, 'vidrio', col);
    const a = Math.min(v, v + d * 0.006), b = Math.max(v, v + d * 0.006);
    for (let i = 0; i <= nx; i++) {
      const w = (i === 0 || i === nx) ? 0.006 : 0.0035;
      const c = u0 + (u1 - u0) * i / nx;
      const q = Math.min(Math.max(c, u0 + w), u1 - w);
      prisma(q - w, q + w, a, b, y0, y1, 'metal', NEGRO);
    }
    for (let j = 0; j <= ny; j++) {
      const w = (j === 0 || j === ny) ? 0.04 : 0.022;
      const c = Math.min(Math.max(y0 + (y1 - y0) * j / ny, y0 + w), y1 - w);
      prisma(u0, u1, a, b, c - w, c + w, 'metal', NEGRO);
    }
  };
  // window on a side wall (d = -1 left, +1 right)
  const winV = (v0, v1, y0, y1, u, d, nx, ny, col) => {
    wallV(v0, v1, y0, y1, u + d * 0.003, 'vidrio', col);
    const a = Math.min(u, u + d * 0.008), b = Math.max(u, u + d * 0.008);
    for (let i = 0; i <= nx; i++) {
      const w = 0.0028;
      const q = Math.min(Math.max(v0 + (v1 - v0) * i / nx, v0 + w), v1 - w);
      prisma(a, b, q - w, q + w, y0, y1, 'metal', NEGRO);
    }
    for (let j = 0; j <= ny; j++) {
      const w = 0.03;
      const q = Math.min(Math.max(y0 + (y1 - y0) * j / ny, y0 + w), y1 - w);
      prisma(a, b, v0, v1, q - w, q + w, 'metal', NEGRO);
    }
  };

  // ---------- LOWER FRONT VOLUME, with its wavy top ----------
  const pts = [[0, 10], [0.15, 9.9], [0.3, 9.6], [0.42, 9.17], [0.54, 8.8], [0.7, 8.6], [1, 8.45]];
  const top = u => {
    for (let i = 1; i < pts.length; i++) {
      if (u <= pts[i][0]) {
        const t = (u - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]);
        return pts[i - 1][1] + t * (pts[i][1] - pts[i - 1][1]);
      }
    }
    return 8.45;
  };
  const U0 = 0.01, U1 = 0.99, W = 0.016, VS = 0.38, VB = 0.985;
  const UE = 0.3, HE = 4.1;

  caja(0.3, 5.4, 0, 8, 3.7, 11.6, 'concreto', CON2); // solid core

  const cortes = [U0, 0.08, 0.15, 0.22, 0.3, 0.36, 0.42, 0.48, 0.54, 0.62, 0.7, 0.84, U1];
  for (let i = 0; i < cortes.length - 1; i++) {
    const a = cortes[i], b = cortes[i + 1], ta = top(a), tb = top(b);
    const base = a >= UE - 0.001 ? HE : 0;
    const tira = (v, ya, yb, za, zb, m, c) =>
      cuad(P(a, v, ya), P(b, v, yb), P(b, v, zb), P(a, v, za), m, c);
    tira(W, base, base, ta, tb, 'concreto', CON);
    // dark coping
    tira(0.011, ta - 0.1, tb - 0.1, ta + 0.04, tb + 0.04, 'metal', 0x3a3734);
    cuad(P(a, 0.011, ta + 0.04), P(b, 0.011, tb + 0.04), P(b, 0.034, tb + 0.04), P(a, 0.034, ta + 0.04), 'metal', 0x3a3734);
    tira(0.034, ta - 0.3, tb - 0.3, ta + 0.04, tb + 0.04, 'concreto', CON2);
    // planted terrace following the slope
    cuad(P(a, W, ta - 0.12), P(b, W, tb - 0.12), P(b, VS, tb - 0.12), P(a, VS, ta - 0.12), 'liso', 0x56683a);
    // glass balustrade
    tira(0.022, ta, tb, ta + 0.95, tb + 0.95, 'vidrio', 0x9fb5b0);
    tira(0.021, ta + 0.92, tb + 0.92, ta + 0.97, tb + 0.97, 'metal', 0x8b9896);
    prisma(a, a + 0.004, 0.02, 0.025, ta - 0.05, ta + 0.95, 'metal', 0x7d8a88);
  }
  // sides of the lower volume
  wallV(W, VS, 0, top(U0), U0, 'concreto', CON);
  wallV(W, VS, 0, top(U1), U1, 'concreto', CON);
  // side balustrades
  wallV(0.022, VS, top(U0) - 0.12, top(U0) + 0.95, U0 + 0.004, 'vidrio', 0x9fb5b0);
  wallV(0.022, VS, top(U1) - 0.12, top(U1) + 0.95, U1 - 0.004, 'vidrio', 0x9fb5b0);

  // board-marked concrete: fine vertical lines and panel joints
  for (let i = 1; i < 44; i++) {
    const u = U0 + (U1 - U0) * i / 44;
    const base = u > UE - 0.004 ? HE : 0;
    wallU(u - 0.0012, u + 0.0012, base, top(u) - 0.1, W - 0.0015, 'liso', i % 3 ? VETA : 0xa8856a);
  }
  for (const u of [UE, 0.47, 0.64, 0.81])
    wallU(u - 0.002, u + 0.002, HE, top(u) - 0.1, W - 0.002, 'liso', JUNTA);
  for (const y of [5.05, 7.95])
    wallU(U0, U1, y - 0.018, y + 0.018, W - 0.0022, 'liso', JUNTA);
  // weathering streak seen under the dip of the parapet
  wallU(0.7, 0.708, 7, 8.5, W - 0.0024, 'liso', 0x8a6e5a);

  // ---------- GLAZED ENTRANCE ----------
  const R = 0.085, VBAN = 0.03, HB = 2.2;
  wallV(W, R, 0, HE, UE, 'concreto', CON2);
  flat(UE, U1, W, R, HE, 'liso', NEGRO);
  flat(UE, U1, W, R, 0.03, 'concreto', 0x8c8078);
  // upper dark band
  prisma(UE, U1, VBAN, R, HB, HB + 0.14, 'metal', NEGRO);
  winU(UE, U1, HB + 0.1, HE, VBAN, -1, 6, 2, VID2);
  // recessed lower glass and doors
  winU(UE, U1, 0.03, HB, R, -1, 8, 1, VID);
  for (const u of [0.56, 0.645, 0.73]) {
    prisma(u - 0.005, u + 0.005, R - 0.008, R, 0.03, HB, 'metal', 0x34383b);
    prisma(u + 0.012, u + 0.016, R - 0.011, R, 0.75, 1.5, 'metal', 0xb5b8b8);
  }
  prisma(0.56, 0.73, R - 0.008, R, 1.98, 2.06, 'metal', 0x34383b);
  // frame around the opening
  prisma(UE, UE + 0.012, 0.012, VBAN, 0, HE, 'metal', NEGRO);
  prisma(UE, U1, 0.012, VBAN, HE - 0.08, HE + 0.03, 'metal', NEGRO);
  // small plaque beside the entrance
  prisma(0.05, 0.13, 0.011, W, 0.95, 1.45, 'liso', 0x35312e);

  // ---------- UTADEO LOGO, on the oblique wall ----------
  const LV = 0.0125, TIN = 0x25211f;
  const trazo = (sa, ya, sb, yb, w) => {
    const dx = sb - sa, dy = yb - ya, n = Math.sqrt(dx * dx + dy * dy);
    const ox = -dy / n * w / 2, oy = dx / n * w / 2;
    cuad(P((sa + ox) / L, LV, ya + oy), P((sb + ox) / L, LV, yb + oy),
         P((sb - ox) / L, LV, yb - oy), P((sa - ox) / L, LV, ya - oy), 'liso', TIN);
  };
  // emblem: three nested angles
  for (let k = 0; k < 3; k++) {
    const s = 2.92 + k * 0.16, y = 6.12 - k * 0.17;
    trazo(s, y, 3.68, y - 0.02, 0.09);
    trazo(s + 0.04, y, s + 0.12, 5.2, 0.09);
  }
  const A = 5.38, B = 5.92, M = 5.65, G = 0.075, AN = 0.29;
  const letras = {
    U: [[0, B, 0, A], [0, A, AN, A], [AN, A, AN, B]],
    T: [[0, B, AN, B], [AN / 2, B, AN / 2, A]],
    A: [[0, A, AN / 2, B], [AN / 2, B, AN, A], [0.07, 5.54, AN - 0.07, 5.54]],
    D: [[0, A, 0, B], [0, B, 0.18, B], [0.18, B, AN, 5.78], [AN, 5.78, AN, 5.52], [AN, 5.52, 0.18, A], [0.18, A, 0, A]],
    E: [[0, A, 0, B], [0, B, AN, B], [0, M, 0.24, M], [0, A, AN, A]],
    O: [[0.08, B, 0.21, B], [0.21, B, AN, 5.8], [AN, 5.8, AN, 5.5], [AN, 5.5, 0.21, A], [0.21, A, 0.08, A], [0.08, A, 0, 5.5], [0, 5.5, 0, 5.8], [0, 5.8, 0.08, B]]
  };
  'UTADEO'.split('').forEach((c, i) => {
    const s = 3.84 + i * 0.39;
    for (const t of letras[c]) trazo(s + t[0], t[1], s + t[2], t[3], G);
  });
  for (let i = 0; i < 16; i++) trazo(3.84 + i * 0.14, 5.24, 3.94 + i * 0.14, 5.24, 0.05);

  // ---------- SET-BACK UPPER VOLUME ----------
  const UM = 0.46, HA = 13, HD = 14.3;
  prisma(U0, UM, VS, VB, 0, HA, 'concreto', CON);
  prisma(UM, U1, VS, VB, 0, HD, 'concreto', CON);
  for (let i = 1; i < 30; i++) {
    const u = U0 + (U1 - U0) * i / 30;
    wallU(u - 0.0012, u + 0.0012, top(u) - 0.1, u < UM ? HA : HD, VS - 0.0012, 'liso', i % 5 ? VETA : JUNTA);
  }
  wallU(U0, U1, 11.48, 11.52, VS - 0.0014, 'liso', JUNTA);
  // tall dark strip under the right timber box, and the large window
  winU(UM, 0.63, 8.75, HD, VS, -1, 2, 5, VID);
  winU(0.73, 0.975, 9.3, 12.9, VS, -1, 4, 3, VID);
  // low terrace window at the left
  winU(0.12, 0.34, 9.75, 11.1, VS, -1, 3, 1, VID);

  // ---------- TIMBER-CLAD ROOF BOXES ----------
  const tonos = [0x6b645c, 0x57504a, 0x746c63, 0x5e5750, 0x4e4843];
  const cajaMadera = (u0, u1, v0, v1, y0, y1, n, m) => {
    prisma(u0, u1, v0, v1, y0, y1, 'liso', MAD);
    for (let i = 0; i < n; i++) {
      const a = u0 + (u1 - u0) * i / n, b = u0 + (u1 - u0) * (i + 0.86) / n;
      wallU(a, b, y0, y1, v0 - 0.0015, 'liso', tonos[(i * 7 + (i >> 1)) % 5]);
      wallU(a, b, y0, y1, v1 + 0.0015, 'liso', tonos[(i * 3 + 1) % 5]);
    }
    for (let i = 0; i < m; i++) {
      const a = v0 + (v1 - v0) * i / m, b = v0 + (v1 - v0) * (i + 0.86) / m;
      wallV(a, b, y0, y1, u0 - 0.003, 'liso', tonos[(i * 7 + 2) % 5]);
      wallV(a, b, y0, y1, u1 + 0.003, 'liso', tonos[(i * 3 + (i >> 2)) % 5]);
    }
    for (let k = 1; k < 3; k++) {
      const y = y0 + (y1 - y0) * k / 3;
      wallU(u0, u1, y - 0.012, y + 0.012, v0 - 0.0025, 'liso', 0x3b3632);
    }
    // metal edge and roof
    prisma(u0 - 0.005, u1 + 0.005, v0 - 0.004, v1 + 0.004, y1, y1 + 0.1, 'metal', 0x2d2c2b);
    flat(u0 + 0.02, u1 - 0.02, v0 + 0.012, v1 - 0.012, y1 + 0.1, 'concreto', 0x77736d);
  };
  cajaMadera(U0, 0.415, 0.385, VB, HA, 15.3, 20, 40);
  cajaMadera(UM, U1, 0.37, VB, HD, 17, 26, 42);
  // dark glazed slot between both boxes
  prisma(0.415, UM, 0.41, 0.97, HA, 15, 'vidrio', VID2);
  // low skylight on the lower timber roof
  prisma(0.12, 0.32, 0.6, 0.8, 15.4, 15.7, 'metal', 0x6f7375);

  // ---------- SIDES ----------
  for (const [u, d, alto] of [[U0, -1, HA], [U1, 1, HD]]) {
    const q = u + d * 0.002;
    for (let i = 1; i < 12; i++) {
      const v = W + (VB - W) * i / 12;
      wallV(v - 0.001, v + 0.001, 0, v < VS ? top(u) - 0.1 : alto, q, 'liso', JUNTA);
    }
    for (const y of [5.05, 7.95]) wallV(W, VB, y - 0.018, y + 0.018, q, 'liso', JUNTA);
    wallV(VS, VB, 11.48, 11.52, q, 'liso', JUNTA);
    winV(0.5, 0.66, 9.2, 11.2, u, d, 3, 2, VID);
    winV(0.74, 0.9, 9.2, 11.2, u, d, 3, 2, VID);
  }

  // ---------- BACK ----------
  for (const y of [5.05, 7.95, 11.5])
    wallU(U0, U1, y - 0.018, y + 0.018, VB + 0.002, 'liso', JUNTA);
  for (const y of [5.5, 8.5, 11.7]) {
    winU(0.09, 0.4, y, y + (y > 11 ? 1.1 : 1.9), VB, 1, 3, y > 11 ? 1 : 2, VID);
    winU(0.56, 0.9, y, y + 1.9, VB, 1, 3, 2, VID);
  }
  winU(0.56, 0.9, 0.9, 3.4, VB, 1, 3, 2, VID);
  prisma(0.14, 0.32, VB, VB + 0.005, 0, 2.3, 'metal', 0x3c3f41);
}
