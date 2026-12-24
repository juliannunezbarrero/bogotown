export const medidas = { ancho: 61, fondo: 20.7, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const T = 3.3;            // school terrace level
  const XR = 59;            // right end of the upper terrace
  const NEGRO = 0x1d1b24, CEM = 0x8d877c, LAD = 0x9c5a40, LADB = 0xb39a78;
  const AZUL = 0x3f86c4, BLANCO = 0xe4e2dc, GALV = 0xa9adb0, TEJA = 0xb9bbb8;

  // ---------- retaining wall and terrace ----------
  caja(0, 61, 0, 2.7, 0, 0.4, 'liso', NEGRO);
  caja(0, XR, 0, T, 0.4, 20.6, 'concreto', 0x858075);
  techo(0.1, XR - 0.3, 0.4, 20.5, T + 0.02, 'concreto', 0x7d8168);
  caja(XR, 61, 0, 2.7, 0.4, 9.2, 'concreto', 0xa39d90);
  techo(XR, 61, 0.05, 9.2, 2.72, 'liso', 0x6f8a3a);
  caja(0, XR, 2.7, 2.95, -0.06, 0.4, 'concreto', CEM);
  caja(0, 51.6, 2.95, 3.8, 0.02, 0.32, 'ladrillo', LAD);
  caja(51.6, XR, 2.95, 3.8, 0.02, 0.32, 'ladrillo', LADB);

  // ---------- pillars, posts and chain-link fence ----------
  const bays = 20, paso = XR / bays, FY = 3.8, FH = 2.0;
  for (let i = 0; i <= bays; i++) {
    const x = Math.min(XR - 0.26, Math.max(0, i * paso - 0.13));
    caja(x, x + 0.26, 2.95, 3.84, -0.03, 0.36, 'concreto', 0x9a9386);
    caja(x + 0.03, x + 0.09, 3.8, 5.9, 0.14, 0.2, 'metal', GALV);
    if (i % 2 === 0) caja(x + 0.17, x + 0.23, 3.8, 5.9, 0.14, 0.2, 'metal', GALV);
  }
  caja(0, XR, 5.77, 5.82, 0.15, 0.19, 'metal', GALV);
  caja(0, XR, 3.8, 3.85, 0.15, 0.19, 'metal', GALV);
  for (let x = -FH + 0.3; x < XR - 0.1; x += 0.3) {
    const a = Math.max(0, x), b = Math.min(XR, x + FH);
    if (b - a < 0.1) continue;
    const ya = FY + (a - x), yb = FY + (b - x), g = 0.022;
    cuad([a, ya, 0.17], [b, yb, 0.17], [b, yb + g, 0.17], [a, ya + g, 0.17], 'metal', 0x8f9495);
    const yc = FY + FH - (a - x), yd = FY + FH - (b - x);
    cuad([a, yc, 0.175], [b, yd, 0.175], [b, yd + g, 0.175], [a, yc + g, 0.175], 'metal', 0x8f9495);
  }
  // left and back boundaries
  caja(0, 0.15, T, 3.8, 0.3, 20.6, 'ladrillo', LAD);
  baranda('izq', 0.4, 20.5, 3.8, 0.08, {alto: 2, color: GALV, cada: 0.6});
  caja(0, XR, T, 3.8, 20.45, 20.6, 'ladrillo', LAD);
  baranda('fondo', 0.1, XR - 0.1, 3.8, 20.52, {alto: 2, color: GALV, cada: 0.8});

  // ---------- right side: stepped block wall ----------
  caja(XR - 0.4, XR + 0.04, 2.7, 5.8, -0.04, 0.42, 'concreto', 0x8f897d);
  for (let k = 0; k < 10; k++) {
    const z0 = 0.4 + k * 2.02, z1 = z0 + 2.02, h = 5.8 + k * 0.2;
    caja(XR - 0.25, XR, T - 0.6, h, z0, z1, 'ladrillo', 0xa39c8e);
    caja(XR - 0.27, XR + 0.03, T - 0.6, h + 0.05, z0, z0 + 0.22, 'concreto', 0x8f897d);
    caja(XR - 0.16, XR - 0.09, h, h + 1.95, z0 + 0.05, z0 + 0.12, 'metal', GALV);
    baranda('der', z0 + 0.05, z1, h, XR - 0.1, {alto: 1.9, color: 0x8f9495, cada: 0.25});
  }
  // corner mast with cameras
  caja(XR - 0.25, XR - 0.13, 5.8, 9.2, 0.1, 0.22, 'metal', 0x3a3d42);
  caja(XR - 1.4, XR - 0.13, 9.1, 9.2, 0.11, 0.21, 'metal', 0x3a3d42);
  caja(XR - 1.55, XR - 1.25, 8.92, 9.12, 0.06, 0.26, 'metal', 0xd5d7d8);
  caja(XR - 0.13, XR + 0.08, 8.7, 8.95, 0.06, 0.26, 'metal', 0xd5d7d8);

  // ---------- oblique single-storey pavilions ----------
  function prisma(p0, p1, p2, p3, h0, s, color, techoColor) {
    const dx = p1[0] - p0[0], dz = p1[1] - p0[1], L = Math.hypot(dx, dz);
    const ix = -dz / L, iz = dx / L; // inward normal
    const alt = p => h0 + s * ((p[0] - p0[0]) * ix + (p[1] - p0[1]) * iz);
    const ps = [p0, p1, p2, p3];
    for (let i = 0; i < 4; i++) {
      const a = ps[i], b = ps[(i + 1) % 4];
      cuad([a[0], T - 0.1, a[1]], [b[0], T - 0.1, b[1]], [b[0], alt(b), b[1]], [a[0], alt(a), a[1]], 'liso', color);
    }
    const mv = (p, d) => [p[0] + ix * d, p[1] + iz * d];
    const q = [mv(p0, -0.45), mv(p1, -0.45), mv(p2, 0.25), mv(p3, 0.25)];
    const up = (p, e) => [p[0], alt(p) + e, p[1]];
    cuad(up(q[0], 0.12), up(q[1], 0.12), up(q[2], 0.12), up(q[3], 0.12), 'metal', techoColor);
    cuad(up(q[0], 0), up(q[1], 0), up(q[2], 0), up(q[3], 0), 'liso', 0xc9c8c2);
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad(up(a, 0), up(b, 0), up(b, 0.12), up(a, 0.12), 'metal', 0xd4d5d2);
    }
  }
  // rectangle on an oblique wall going from a to b, outward side to the right of travel
  function placa(a, b, s0, s1, y0, y1, off, mat, color) {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
    const ux = dx / L, uz = dz / L, nx = uz * off, nz = -ux * off;
    const P = (s, y) => [a[0] + ux * s + nx, y, a[1] + uz * s + nz];
    cuad(P(s0, y0), P(s1, y0), P(s1, y1), P(s0, y1), mat, color);
  }
  function vanos(a, b, n, puerta, marco) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), w = L / n;
    for (let i = 0; i < n; i++) {
      const c = (i + 0.5) * w;
      if (puerta >= 0 && i % 3 === puerta) {
        placa(a, b, c - 0.55, c + 0.55, T, T + 2.15, 0.03, 'liso', marco);
        placa(a, b, c - 0.47, c + 0.47, T, T + 2.07, 0.05, 'metal', 0x2f4c68);
      } else {
        const m = Math.min(0.95, w * 0.38);
        placa(a, b, c - m - 0.07, c + m + 0.07, T + 0.9, T + 2.17, 0.03, 'liso', marco);
        placa(a, b, c - m, c + m, T + 0.97, T + 2.1, 0.05, 'vidrio', 0x3a4a56);
        for (let k = 1; k < 3; k++) {
          const s = c - m + 2 * m * k / 3;
          placa(a, b, s - 0.025, s + 0.025, T + 0.97, T + 2.1, 0.07, 'liso', marco);
        }
      }
    }
  }
  const pab = [
    [[0.3, 1.9], [7.3, 1.8], [9.9, 19.3], [2.95, 20.1], 5.7, 0.03, AZUL, TEJA, 3, 1],
    [[8.9, 11.4], [21, 11.4], [22, 17.1], [9.9, 19.2], 5.9, 0.07, AZUL, TEJA, 5, 1],
    [[21, 11.4], [36.2, 7.3], [37.5, 15.1], [22.3, 19.0], 6.0, 0.08, AZUL, TEJA, 6, 2],
    [[36.2, 7.3], [43, 5.95], [44, 13.4], [37.5, 15.1], 6.0, 0.07, AZUL, TEJA, 2, -1],
    [[43, 5.95], [49, 5.12], [49.6, 11.9], [44, 13.4], 5.9, 0.07, AZUL, TEJA, 3, 1],
    [[49, 5.12], [58.6, 3.8], [58.6, 9.6], [49.6, 11.9], 5.7, 0.07, 0xd6d5cf, 0xd3d5d4, 4, 2]
  ];
  for (const p of pab) {
    prisma(p[0], p[1], p[2], p[3], p[4], p[5], p[6], p[7]);
    vanos(p[0], p[1], p[8], p[9], 0xe6e6e2);
    vanos(p[2], p[3], p[8], -1, 0xe6e6e2);
  }
  vanos(pab[0][1], [8.7, 11.2], 3, 1, 0xe6e6e2);
  vanos(pab[0][3], pab[0][0], 5, -1, 0xe6e6e2);

  // ---------- two-storey main block with the school sign ----------
  const A = 35.8, B = 42.2, F = 2.2, G = 8.6, yF = 8.05, yB = 7.4;
  caja(A, B, T - 0.1, 7.35, F, G, 'liso', BLANCO);
  pano('frente', A, B, 7.35, yF, F, 'liso', BLANCO);
  cuad([B, 7.35, F], [B, 7.35, G], [B, yB, G], [B, yF, F], 'liso', BLANCO);
  cuad([A, 7.35, F], [A, 7.35, G], [A, yB, G], [A, yF, F], 'liso', BLANCO);
  pano('fondo', A, B, 7.35, yB, G, 'liso', BLANCO);
  // roof, falling towards the back
  const r0 = F - 0.55, r1 = G + 0.3, rr = B + 0.35;
  const sl = (yB - yF) / (G - F), y0r = yF - 0.55 * sl, y1r = yB + 0.3 * sl;
  cuad([A, y0r + 0.13, r0], [rr, y0r + 0.13, r0], [rr, y1r + 0.13, r1], [A, y1r + 0.13, r1], 'metal', 0xa8a7a1);
  cuad([A, y0r, r0], [rr, y0r, r0], [rr, y1r, r1], [A, y1r, r1], 'liso', 0xd9d7d0);
  cuad([A, y0r, r0], [rr, y0r, r0], [rr, y0r + 0.13, r0], [A, y0r + 0.13, r0], 'liso', 0xeeece6);
  cuad([rr, y0r, r0], [rr, y1r, r1], [rr, y1r + 0.13, r1], [rr, y0r + 0.13, r0], 'liso', 0x77716a);
  cuad([A, y1r, r1], [rr, y1r, r1], [rr, y1r + 0.13, r1], [A, y1r + 0.13, r1], 'liso', 0x77716a);
  // rough stone wall on the left
  caja(A - 0.5, A, T - 0.1, 8.4, F - 0.3, G - 0.3, 'concreto', 0xa58e6c);
  for (let j = 0; j < 12; j++) for (let i = 0; i < 6; i++) {
    const z = F - 0.2 + i * 1.0 + (j % 2) * 0.3, y = T + 0.08 + j * 0.42;
    const c = [0xb39b77, 0x94805f, 0xc0aa86, 0x9d8b6c][(i * 3 + j * 5) % 4];
    pano('izq', z, Math.min(z + 0.85, G - 0.35), y, y + 0.35, A - 0.52, 'concreto', c);
  }
  for (let j = 0; j < 12; j++)
    pano('frente', A - 0.47, A - 0.03, T + 0.08 + j * 0.42, T + 0.43 + j * 0.42, F - 0.32, 'concreto', j % 2 ? 0xb39b77 : 0x94805f);
  // ground floor: brick and glazed entrance
  pano('frente', A, B, T, 5.05, F - 0.03, 'ladrillo', 0xa3563c);
  ventana('frente', A + 0.25, A + 3.1, T + 0.05, 4.95, F - 0.03, {vidrio: 0x46545c, marco: 0xe8e8e4, nx: 5, ny: 3});
  ventana('frente', A + 4.5, A + 5.6, T + 0.6, 4.75, F - 0.03, {vidrio: 0x2c363d, marco: 0xe8e8e4, nx: 2, ny: 1});
  caja(A + 3.35, A + 4.25, T, 4.95, F - 0.08, F, 'metal', 0xcfd1d0);
  // sign band
  caja(A, B, 5.05, 6.2, F - 0.12, F, 'liso', 0xf0efeb);
  aviso('frente', A + 0.15, A + 2.5, 5.3, 5.95, F - 0.14, 'BOGOTÁ', {fondo: 0xf0efeb, tinta: 0x22242a});
  aviso('frente', A + 2.65, B - 0.1, 5.75, 6.12, F - 0.14, 'Colegio', {fondo: 0xf0efeb, tinta: 0x22242a});
  aviso('frente', A + 2.65, B - 0.1, 5.42, 5.77, F - 0.14, 'Friedrich Naumann I.E.D.', {fondo: 0xf0efeb, tinta: 0x22242a});
  aviso('frente', A + 2.65, B - 0.1, 5.1, 5.44, F - 0.14, 'Sede B', {fondo: 0xf0efeb, tinta: 0x22242a});
  // upper floor windows
  rejilla(A + 0.15, A + 4.35, 6.3, 7.7, 3, 1, (a0, a1, b0, b1) => {
    ventana('frente', a0, a1, b0, b1, F, {vidrio: 0x4b5a66, marco: 0xdfe0dc, nx: 3, ny: 4});
  }, {margenX: 0.03, margenY: 0});
  ventana('frente', A + 5.1, A + 6.15, 6.3, 7.65, F, {vidrio: 0x4b5a66, marco: 0xdfe0dc, nx: 2, ny: 3});
  // right flank
  pano('der', F + 1.6, 6.1, T, 7.3, B + 0.02, 'ladrillo', 0xe3ddd2);
  ventana('der', F + 0.3, F + 1.4, 6.2, 7.4, B, {vidrio: 0x4b5a66, marco: 0xdfe0dc, nx: 2, ny: 2});
  ventana('der', F + 0.3, F + 1.4, T + 0.9, 4.9, B, {vidrio: 0x4b5a66, marco: 0xdfe0dc, nx: 2, ny: 1});
  ventana('fondo', A + 0.8, A + 2.8, 6.55, 7.2, G, {vidrio: 0x4b5a66, marco: 0xdfe0dc, nx: 3});
  ventana('fondo', A + 3.6, A + 5.6, 6.55, 7.2, G, {vidrio: 0x4b5a66, marco: 0xdfe0dc, nx: 3});

  // ---------- murals ----------
  const Z = c => -0.012 - 0.008 * c;
  function ov(cx, cy, rx, ry, color, c, n = 7) {
    const z = Z(c), a0 = 0.18, st = (Math.PI - 2 * a0) / n;
    for (let i = 0; i < n; i++) {
      const a = a0 + i * st, b = a + st;
      const xa = cx - rx * Math.cos(a), xb = cx - rx * Math.cos(b);
      const ya = ry * Math.sin(a), yb = ry * Math.sin(b);
      cuad([xa, cy - ya, z], [xb, cy - yb, z], [xb, cy + yb, z], [xa, cy + ya, z], 'liso', color);
    }
  }
  function tr(pts, w, color, c) {
    const z = Z(c);
    for (let i = 0; i + 1 < pts.length; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], L = Math.hypot(x1 - x0, y1 - y0);
      const nx = -(y1 - y0) / L * w / 2, ny = (x1 - x0) / L * w / 2;
      cuad([x0 - nx, y0 - ny, z], [x1 - nx, y1 - ny, z], [x1 + nx, y1 + ny, z], [x0 + nx, y0 + ny, z], 'liso', color);
    }
  }
  // green demon
  ov(2.4, 1.3, 2.1, 1.15, 0x2f3d45, 0);
  ov(2.3, 1.35, 1.05, 1.05, 0x5f7050, 1);
  ov(1.1, 1.4, 0.3, 0.22, 0x55664a, 1, 4); ov(3.5, 1.4, 0.3, 0.22, 0x55664a, 1, 4);
  tr([[2.8, 2.2], [3.2, 2.45], [3.6, 2.2], [3.5, 1.9]], 0.24, 0x35383d, 2);
  tr([[1.8, 2.2], [1.4, 2.4], [1.1, 2.1]], 0.2, 0x35383d, 2);
  ov(1.9, 1.5, 0.22, 0.1, 0xc9d3c0, 2, 4); ov(2.7, 1.5, 0.22, 0.1, 0xc9d3c0, 2, 4);
  ov(2.3, 0.75, 0.5, 0.16, 0x1c2018, 2, 5);
  tr([[1.95, 0.78], [2.65, 0.78]], 0.08, 0xd9d6b8, 3);
  // skull with red mouth
  ov(7, 1.3, 1.7, 1.2, 0x3b4c58, 0);
  ov(7, 1.55, 1.2, 0.95, 0x6c6a66, 1);
  ov(6.6, 1.95, 0.24, 0.2, 0x17171b, 2, 5); ov(7.4, 1.95, 0.24, 0.2, 0x17171b, 2, 5);
  ov(7, 1.05, 0.85, 0.5, 0x7c1d1a, 2);
  for (let i = 0; i < 6; i++) tr([[6.4 + i * 0.24, 1.5], [6.45 + i * 0.22, 0.6 + (i % 2) * 0.2]], 0.1, 0xc93a2a, 3);
  // steel spikes
  for (let i = 0; i < 16; i++) {
    const x = 10 + i * 0.27, d = ((i * 7) % 5 - 2) * 0.32, y = 0.7 + ((i * 3) % 7) * 0.17;
    tr([[x, y], [x + 1.1, Math.max(0.25, Math.min(2.4, y + d))]], 0.09, i % 3 ? 0x5f7f8b : 0x9db7bd, i % 3);
  }
  // blue armoured figures
  for (const x of [17.3, 21]) {
    ov(x, 1.25, 1.25, 1.1, 0x243a66, 0);
    ov(x, 1.9, 0.45, 0.5, 0x3e7f8e, 1);
    ov(x + 0.1, 1.9, 0.2, 0.22, 0xc79a3c, 2, 5);
    tr([[x - 0.9, 1.6], [x - 0.6, 0.9], [x - 0.9, 0.35]], 0.25, 0x3167b4, 1);
    tr([[x + 0.5, 1.4], [x + 0.9, 1.0], [x + 0.5, 0.4]], 0.25, 0x6d5aa5, 1);
    tr([[x - 0.4, 1.1], [x + 0.4, 0.9], [x, 0.4]], 0.16, 0xa9c5c8, 2);
  }
  // blue / green lettering
  ov(26, 1.3, 2.2, 1.0, 0x23305c, 0);
  tr([[24.1, 0.7], [24.7, 1.9], [25.2, 0.8], [25.8, 2.0], [26.3, 0.8], [26.9, 1.9], [27.8, 0.7]], 0.28, 0x3f7f96, 1);
  tr([[24.2, 1.4], [25.4, 1.1], [26.6, 1.5], [27.8, 1.2]], 0.12, 0xa3b24c, 2);
  // purple jackal piece
  ov(31, 1.25, 2.3, 1.1, 0x6a55a8, 0);
  ov(31.8, 1.75, 0.65, 0.42, 0x1b2035, 1);
  tr([[31.45, 2.0], [31.55, 2.55]], 0.2, 0x1b2035, 1); tr([[32.0, 2.0], [32.1, 2.5]], 0.2, 0x1b2035, 1);
  tr([[32.2, 1.7], [32.95, 1.35]], 0.28, 0x1b2035, 1);
  ov(31.8, 1.82, 0.16, 0.07, 0xe2cc4b, 2, 4);
  tr([[29.2, 1.3], [29.9, 1.6], [29.6, 1.0], [30.3, 0.7], [30.7, 1.4], [31.1, 0.7], [31.8, 0.9], [32.5, 0.6]], 0.26, 0x5aa0a6, 2);
  tr([[29.3, 1.0], [30.4, 1.15], [31.4, 0.5]], 0.1, 0xd6cf62, 3);
  // green-yellow letters and the woman with the hat
  ov(37, 1.25, 2.5, 1.1, 0x4b2440, 0);
  tr([[34.9, 0.5], [35.1, 1.3], [35.7, 1.7], [36.0, 1.1], [36.1, 0.5]], 0.38, 0x8c9a35, 1);
  tr([[35.6, 1.9], [37.1, 1.9], [37.1, 1.4]], 0.24, 0xb9b26a, 2);
  tr([[36.3, 1.7], [36.9, 1.0], [36.4, 0.5]], 0.34, 0x6d8a3a, 1);
  tr([[35.6, 2.4], [35.7, 2.15], [36.0, 2.15], [36.1, 2.4]], 0.1, 0xe9d9c4, 2);
  tr([[36.5, 2.4], [36.6, 2.15], [36.9, 2.15], [37.0, 2.4]], 0.1, 0xe9d9c4, 2);
  ov(37.8, 1.4, 0.38, 0.55, 0x8a5636, 2);
  ov(37.9, 2.0, 0.65, 0.28, 0x37653a, 3); ov(37.8, 2.25, 0.4, 0.22, 0x2c86a0, 4, 5);
  tr([[38.3, 1.6], [38.6, 1.3], [38.2, 1.05], [38.8, 0.45]], 0.2, 0x55a7a8, 3);
  tr([[38.9, 1.6], [39.5, 0.5]], 0.3, 0xd0b23c, 2); tr([[39.4, 2.1], [39.6, 1.2], [39.3, 0.4]], 0.34, 0x6f8f3b, 1);
  aviso('frente', 40.0, 40.6, 1.05, 1.4, Z(1), 'OSPEN', {fondo: NEGRO, tinta: 0xf0f0f0});
  // yellow letters with the violet face
  ov(44, 1.75, 1.45, 0.88, 0x43327c, 0);
  for (let i = 0; i < 7; i++) tr([[44, 2.45], [42.85 + i * 0.38, 1.75 - (i % 6 === 0 ? 0.3 : 0)]], 0.13, 0x6a56a6, 1);
  ov(44, 1.3, 0.8, 1.0, 0x6f5fc0, 2, 9);
  ov(43.66, 1.6, 0.32, 0.24, 0xb4587c, 3, 5); ov(44.34, 1.6, 0.32, 0.24, 0xb4587c, 3, 5);
  tr([[43.45, 1.56], [43.68, 1.5], [43.88, 1.56]], 0.05, 0x1c1530, 4);
  tr([[44.12, 1.56], [44.34, 1.5], [44.55, 1.56]], 0.05, 0x1c1530, 4);
  ov(44, 1.17, 0.17, 0.1, 0x4b3f92, 3, 4); ov(44, 0.78, 0.31, 0.17, 0x9a86d6, 3, 5);
  tr([[43.72, 0.78], [44.28, 0.78]], 0.035, 0x2c2250, 4);
  tr([[42.5, 1.6], [41.7, 1.55], [42.2, 1.1], [41.7, 0.5], [43.1, 0.65]], 0.25, 0xdba92b, 3);
  tr([[42.5, 2.0], [42.9, 1.5], [43.2, 0.55]], 0.28, 0xdba92b, 3);
  tr([[45.0, 1.95], [44.95, 1.2], [44.7, 0.55], [45.3, 0.6]], 0.28, 0xdba92b, 3);
  tr([[46.5, 1.85], [45.5, 1.8], [45.7, 1.2], [46.5, 1.2], [46.3, 0.8], [45.4, 0.55], [46.5, 0.5]], 0.24, 0xdba92b, 3);
  // profile portrait
  ov(48.3, 1.4, 0.95, 1.2, 0x47307e, 0);
  ov(48.4, 1.4, 0.5, 0.75, 0x2b1d27, 1); ov(48.3, 1.95, 0.6, 0.45, 0x15131b, 2);
  tr([[48.2, 0.9], [48.0, 0.2]], 0.4, 0x3a2730, 1);
  // heart
  ov(50.05, 1.8, 0.4, 0.42, 0x8f9bb0, 1); ov(50.65, 1.8, 0.4, 0.42, 0x8f9bb0, 1);
  cuad([49.7, 1.65, Z(1)], [50.35, 0.85, Z(1)], [51.0, 1.65, Z(1)], [50.35, 1.95, Z(1)], 'liso', 0x8f9bb0);
  tr([[50.0, 2.0], [50.35, 1.65], [50.7, 2.0]], 0.1, 0xd0a23f, 2);
  ov(50.35, 0.75, 0.2, 0.28, 0xc28f36, 2, 5);
  // turquoise lettering with gorilla
  const TQ = 0x49a9b4, OC = 0xd79a2c;
  tr([[51.7, 1.3], [52.0, 0.9], [52.4, 1.6], [52.9, 1.0]], 0.3, TQ, 1);
  ov(53.2, 1.35, 0.6, 0.8, TQ, 1); ov(53.3, 1.35, 0.25, 0.42, 0x2b5f77, 2, 5);
  tr([[52.1, 1.9], [52.7, 1.3], [53.2, 0.7], [53.9, 0.6]], 0.13, OC, 3);
  ov(54.6, 1.2, 0.6, 1.1, 0x3b211b, 2); ov(54.5, 1.7, 0.32, 0.35, 0x5b3527, 3, 5);
  tr([[54.9, 1.0], [55.3, 0.5]], 0.4, 0x4b2a20, 2);
  tr([[55.2, 1.6], [55.6, 2.2], [55.9, 1.9], [55.9, 1.2], [55.6, 0.5]], 0.16, OC, 3);
  ov(55.7, 1.3, 0.42, 0.75, TQ, 1);
  tr([[56.0, 0.4], [56.4, 1.1], [57.0, 1.4]], 0.4, TQ, 1);
  tr([[56.3, 1.7], [56.6, 2.1], [56.8, 1.9]], 0.2, TQ, 2); tr([[56.8, 1.7], [57.1, 2.05], [57.25, 1.85]], 0.2, TQ, 2);
  tr([[56.2, 1.4], [56.6, 1.0], [56.9, 1.3], [57.2, 0.9], [57.7, 1.3]], 0.08, OC, 3);
  // spray can
  cuad([57.6, 0.15, Z(1)], [58.3, 0.15, Z(1)], [58.2, 0.95, Z(1)], [57.7, 0.95, Z(1)], 'liso', 0x8d2b46);
  tr([[57.6, 0.32], [58.3, 0.32]], 0.26, 0xa9a7b8, 2);
  tr([[57.75, 1.02], [58.15, 1.02]], 0.18, 0xc7c6d2, 2);
  tr([[57.95, 1.1], [57.95, 1.4]], 0.16, 0x77778a, 2);
  ov(57.98, 1.7, 0.26, 0.4, 0xd9dae2, 2, 5); ov(57.85, 1.6, 0.1, 0.17, 0xc9a376, 3, 4);
  // pink wolf with cap
  ov(59.95, 1.3, 1.02, 1.15, 0x2c5f9e, 0);
  ov(60.0, 1.15, 0.85, 0.72, 0x15131a, 1); ov(60.0, 1.17, 0.8, 0.66, 0xb0588e, 2);
  ov(59.45, 0.98, 0.42, 0.42, 0xc777a4, 3); ov(59.3, 1.37, 0.11, 0.09, 0x1a141c, 4, 4);
  ov(60.1, 2.0, 0.6, 0.35, 0xb95c8f, 3);
  tr([[59.6, 1.82], [60.65, 1.95]], 0.14, 0x6e2f58, 4);
  tr([[59.65, 1.55], [60.4, 1.7]], 0.27, 0x7fb83a, 4);
  tr([[59.9, 0.72], [60.3, 0.9], [60.55, 1.25]], 0.2, 0xf0ece4, 4);
  tr([[59.95, 0.72], [60.3, 0.88], [60.55, 1.2]], 0.03, 0x1a141c, 5);
  tr([[59.4, 0.6], [59.5, 0.35]], 0.09, 0xf0ece4, 4); tr([[59.75, 0.55], [59.85, 0.3]], 0.09, 0xf0ece4, 4);
  tr([[59.0, 2.4], [59.2, 2.15], [59.4, 2.25], [59.5, 2.0]], 0.04, 0x9cd2f0, 5);
  aviso('frente', 58.42, 59.0, 1.5, 1.8, Z(3), 'AMOR', {fondo: NEGRO, tinta: 0xf0f0f0});
  aviso('frente', 58.42, 59.05, 0.4, 0.72, Z(3), 'BRUNO', {fondo: NEGRO, tinta: 0xf0f0f0});
}
