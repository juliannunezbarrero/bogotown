export const medidas = { ancho: 8.0, fondo: 18.8, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c6247, BR2 = 0x84503b, BR3 = 0xad7355, MARCO = 0x2e2723, VID = 0x59626a;
  const GRIS = 0x9a958c, NEGRO = 0x24211f;
  // Oblique facade system: u along the facade, d outwards from the lot line
  const L = Math.sqrt(7.9 * 7.9 + 4), tx = 7.9 / L, tz = 2 / L;
  const P = (u, y, d) => [u * tx + d * tz, y, u * tz - d * tx];
  const quad = (u0, u1, y0, y1, d, m, c) =>
    cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), m, c);
  const obox = (u0, u1, y0, y1, d0, d1, m, c) => {
    quad(u0, u1, y0, y1, d1, m, c);
    quad(u0, u1, y0, y1, d0, m, c);
    cuad(P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0), m, c);
    cuad(P(u1, y0, d0), P(u1, y0, d1), P(u1, y1, d1), P(u1, y1, d0), m, c);
    cuad(P(u0, y1, d0), P(u1, y1, d0), P(u1, y1, d1), P(u0, y1, d1), m, c);
    cuad(P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1), m, c);
  };
  const prisma = (pts, y0, y1, m, c) => {
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
    for (const y of [y0, y1]) {
      cuad([pts[0][0], y, pts[0][1]], [pts[1][0], y, pts[1][1]], [pts[2][0], y, pts[2][1]], [pts[3][0], y, pts[3][1]], m, c);
    }
  };
  const disco = (c, a, b, r, m, col) => {
    const q = [];
    for (let i = 0; i < 8; i++) {
      const t = Math.PI * (i + 0.5) / 4, s = Math.sin(t) * r, k = Math.cos(t) * r;
      q.push([c[0] + a[0] * k + b[0] * s, c[1] + a[1] * k + b[1] * s, c[2] + a[2] * k + b[2] * s]);
    }
    cuad(q[0], q[1], q[2], q[3], m, col);
    cuad(q[0], q[3], q[4], q[7], m, col);
    cuad(q[4], q[5], q[6], q[7], m, col);
  };
  const R = -0.5; // recessed wall plane: whole ground floor and right bay

  // ---------- Massing ----------
  caja(0, 7.9, 0, 8.35, 2.516, 12.5, 'concreto', GRIS);
  prisma([[0, 0.516], [7.9, 2.516], [7.9, 2.53], [0, 2.53]], 0, 8.35, 'ladrillo', BR);
  const a = P(4, 0, 0), b = P(4, 0, R);
  prisma([[0, 0], [a[0], a[2]], [b[0], b[2]], [0, 0.516]], 2.6, 8.95, 'ladrillo', BR);
  // low rear volumes
  caja(0, 7.9, 0, 2.9, 12.5, 17.15, 'concreto', GRIS);
  caja(0, 3.0, 0, 2.9, 17.15, 18.7, 'concreto', GRIS);
  techo(0.05, 7.85, 12.55, 17.1, 2.92, 'concreto', 0x7d7a75);

  // ---------- Roof ----------
  techo(0.1, 7.8, 2.55, 12.4, 8.37, 'concreto', 0x77736c);
  obox(3.95, 8.27, 8.3, 8.75, -0.7, R, 'ladrillo', BR);
  caja(0, 0.15, 8.3, 8.75, 0.55, 12.5, 'ladrillo', BR2);
  caja(7.75, 7.9, 8.3, 8.75, 2.52, 12.5, 'ladrillo', BR2);
  caja(0.15, 7.75, 8.3, 8.75, 12.35, 12.5, 'ladrillo', BR2);
  obox(3.95, 8.26, 8.75, 8.8, -0.7, R + 0.02, 'concreto', 0x8a6250);
  obox(0.02, 4.0, 8.95, 9.0, -0.02, 0.03, 'concreto', 0x8a6250);
  // rooftop stair box
  caja(5.6, 7.6, 8.35, 9.5, 5.5, 8, 'ladrillo', BR2);
  inclinado(5.5, 7.7, 9.52, 5.4, 9.62, 8.1, 'metal', 0x7a4a38);
  caja(5.5, 7.7, 9.45, 9.52, 5.4, 8.1, 'metal', 0x7a4a38);
  // satellite dish
  caja(6.57, 6.63, 8.35, 9.62, 3.37, 3.43, 'metal', 0x8c8c8a);
  disco([6.6, 9.58, 3.36], [0.9, 0, 0.436], [0.2, 0.89, -0.41], 0.52, 'metal', 0xc9cac8);
  caja(6.45, 6.5, 9.45, 9.5, 3.0, 3.38, 'metal', 0x8c8c8a);

  // ---------- Upper windows ----------
  const ov = (u0, u1, y0, y1, d) => {
    const w = u1 - u0, g = 0.06;
    quad(u0, u1, y0, y1, d + 0.02, 'vidrio', VID);
    obox(u0 - g, u1 + g, y1, y1 + g, d, d + 0.08, 'metal', MARCO);
    obox(u0 - g, u1 + g, y0 - g, y0, d, d + 0.08, 'metal', MARCO);
    obox(u0 - g, u0, y0, y1, d, d + 0.08, 'metal', MARCO);
    obox(u1, u1 + g, y0, y1, d, d + 0.08, 'metal', MARCO);
    for (const f of [0.19, 0.81]) {
      const m = u0 + w * f;
      obox(m - 0.03, m + 0.03, y0, y1, d, d + 0.07, 'metal', MARCO);
    }
    // small top lights in the side casements
    obox(u0, u0 + w * 0.19, y1 - 0.4, y1 - 0.36, d, d + 0.06, 'metal', MARCO);
    obox(u0 + w * 0.81, u1, y1 - 0.4, y1 - 0.36, d, d + 0.06, 'metal', MARCO);
    // soldier-course brick lintel and sill
    obox(u0 - 0.2, u1 + 0.2, y1 + g, y1 + 0.3, d, d + 0.04, 'ladrillo', BR3);
    obox(u0 - 0.2, u1 + 0.2, y0 - 0.2, y0 - g, d, d + 0.1, 'ladrillo', BR2);
  };
  ov(0.75, 3.4, 3.95, 5.5, 0);
  ov(0.75, 3.4, 6.45, 8.0, 0);
  ov(4.45, 7.25, 3.85, 5.4, R);
  ov(4.45, 7.25, 6.35, 7.9, R);
  // brick floor bands
  obox(0.02, 4.0, 5.95, 6.12, 0, 0.04, 'ladrillo', BR2);
  obox(4.0, 8.25, 5.8, 5.97, R, R + 0.04, 'ladrillo', BR2);
  obox(0.02, 4.0, 8.68, 8.95, 0, 0.03, 'ladrillo', BR3);
  obox(4.0, 8.25, 8.5, 8.75, R, R + 0.03, 'ladrillo', BR3);
  // floodlight on left bay
  obox(1.95, 2.0, 5.72, 5.78, 0, 0.3, 'metal', 0x55524e);
  obox(1.82, 2.13, 5.66, 5.86, 0.26, 0.36, 'metal', 0xb5b2aa);

  // ---------- Ground floor ----------
  obox(0.15, 0.6, 0, 2.6, R, -0.1, 'ladrillo', BR);
  obox(3.6, 4.15, 0, 2.6, R, -0.1, 'ladrillo', BR);
  obox(2.6, 2.85, 0, 2.6, R, R + 0.12, 'ladrillo', BR2);
  const reja = (u0, u1, y0, y1, n, travs, c, fondo, mat) => {
    const d = R;
    quad(u0, u1, y0, y1, d + 0.02, mat, fondo);
    obox(u0, u0 + 0.06, y0, y1, d, d + 0.1, 'metal', c);
    obox(u1 - 0.06, u1, y0, y1, d, d + 0.1, 'metal', c);
    obox(u0, u1, y1 - 0.06, y1, d, d + 0.1, 'metal', c);
    for (let i = 1; i < n; i++) {
      const u = u0 + (u1 - u0) * i / n;
      obox(u - 0.012, u + 0.012, y0, y1, d + 0.05, d + 0.08, 'metal', c);
    }
    for (const t of travs) obox(u0, u1, t - 0.025, t + 0.025, d + 0.03, d + 0.09, 'metal', c);
  };
  // shop window, shop door and dark side door
  obox(0.6, 1.75, 0, 0.45, R, R + 0.08, 'ladrillo', BR2);
  reja(0.65, 1.75, 0.45, 2.45, 10, [0.95, 1.45, 1.95], NEGRO, 0x3f474b, 'vidrio');
  reja(1.8, 2.58, 0.04, 2.45, 6, [0.8, 1.9], MARCO, 0x3f474b, 'vidrio');
  quad(2.88, 3.58, 0.04, 2.45, R + 0.02, 'liso', 0x2a201b);
  obox(2.86, 2.93, 0, 2.5, R, R + 0.09, 'metal', 0x3a2a22);
  obox(3.52, 3.59, 0, 2.5, R, R + 0.09, 'metal', 0x3a2a22);
  obox(2.93, 3.52, 2.05, 2.11, R, R + 0.07, 'metal', 0x3a2a22);
  obox(3.0, 3.45, 0.2, 0.95, R, R + 0.05, 'liso', 0x35271f);
  obox(3.0, 3.45, 1.1, 1.95, R, R + 0.05, 'liso', 0x35271f);
  // wide grilled gate
  reja(4.25, 7.15, 0.04, 2.5, 26, [0.12, 0.85, 1.25, 2.0], 0x2b2523, 0x394044, 'vidrio');
  for (const u of [5.2, 5.7, 6.2]) obox(u - 0.035, u + 0.035, 0.04, 2.5, R, R + 0.11, 'metal', 0x2b2523);
  quad(4.31, 7.09, 0.12, 0.83, R + 0.04, 'metal', 0x352d29);
  quad(5.35, 5.55, 1.55, 1.85, R + 0.1, 'liso', 0xd8d6cf);
  // narrow white grilled door
  reja(7.35, 8.05, 0.04, 2.35, 6, [0.4, 0.8, 1.2, 1.6, 2.0], 0xb9b5ab, 0x3a3a39, 'liso');
  // plinth strip at doorway level
  obox(7.15, 7.35, 0, 2.5, R, R + 0.08, 'ladrillo', BR2);

  // ---------- Awning over right bay ----------
  const AW = 0x3b3a3a;
  cuad(P(4.02, 3.1, R), P(8.12, 3.1, R), P(8.0, 2.75, 0.55), P(4.02, 2.75, 0.55), 'liso', AW);
  cuad(P(4.02, 2.75, 0.55), P(8.0, 2.75, 0.55), P(8.0, 2.5, 0.56), P(4.02, 2.5, 0.56), 'liso', 0x2d2c2c);
  cuad(P(4.02, 3.1, R), P(4.02, 2.75, 0.55), P(4.02, 2.5, 0.56), P(4.02, 2.6, R), 'liso', AW);
  cuad(P(8.12, 3.1, R), P(8.0, 2.75, 0.55), P(8.0, 2.5, 0.56), P(8.12, 2.6, R), 'liso', AW);
  obox(4.02, 8.0, 2.73, 2.77, 0.52, 0.56, 'metal', 0x8b8a87);

  // ---------- "Imagen & Color" sign ----------
  obox(0.35, 3.97, 2.72, 3.6, 0, 0.12, 'liso', 0x18251f);
  quad(0.38, 3.94, 2.75, 2.93, 0.125, 'liso', 0x5e8c70);
  quad(0.38, 3.94, 2.93, 3.1, 0.125, 'liso', 0x34533f);
  const ORO = 0xd9bd4a;
  const tU = [tx, 0, tz], tY = [0, 1, 0];
  disco(P(0.75, 3.2, 0.13), tU, tY, 0.27, 'liso', ORO);
  disco(P(0.79, 3.22, 0.135), tU, tY, 0.2, 'liso', 0x18251f);
  disco(P(0.77, 3.18, 0.14), tU, tY, 0.1, 'liso', 0xe6e0c4);
  const F = {
    I: [0.25, [[0, 0, 0, 1]]],
    m: [0.8, [[0, 0, 0, 0.6, 0.6, 0.6, 0.6, 0], [0.3, 0, 0.3, 0.6]]],
    a: [0.6, [[0.4, 0, 0.4, 0.6, 0, 0.6, 0, 0, 0.4, 0]]],
    g: [0.6, [[0.4, 0, 0, 0, 0, 0.6, 0.4, 0.6, 0.4, -0.3, 0, -0.3]]],
    e: [0.6, [[0.4, 0, 0, 0, 0, 0.6, 0.4, 0.6, 0.4, 0.3, 0, 0.3]]],
    n: [0.6, [[0, 0, 0, 0.6, 0.4, 0.6, 0.4, 0]]],
    '&': [0.7, [[0.5, 0, 0.08, 0.7, 0.2, 0.9, 0.35, 0.7, 0, 0.2, 0.2, 0, 0.5, 0.35]]],
    C: [0.7, [[0.5, 0.85, 0.35, 1, 0.12, 1, 0, 0.8, 0, 0.2, 0.12, 0, 0.35, 0, 0.5, 0.15]]],
    o: [0.6, [[0, 0, 0, 0.6, 0.4, 0.6, 0.4, 0, 0, 0]]],
    l: [0.25, [[0, 0, 0, 1]]],
    r: [0.5, [[0, 0, 0, 0.6, 0.3, 0.6]]],
    ' ': [0.3, []]
  };
  const esc = 0.36, hw = 0.022;
  let cx = 1.15;
  for (const ch of 'Imagen & Color') {
    const g = F[ch];
    for (const s of g[1]) {
      for (let i = 0; i + 3 < s.length; i += 2) {
        const x0 = cx + (s[i] + 0.2 * s[i + 1]) * esc, y0 = 3.12 + s[i + 1] * esc;
        const x1 = cx + (s[i + 2] + 0.2 * s[i + 3]) * esc, y1 = 3.12 + s[i + 3] * esc;
        const l = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0));
        const ex = (x1 - x0) / l * hw, ey = (y1 - y0) / l * hw;
        cuad(P(x0 - ex - ey, y0 - ey + ex, 0.14), P(x1 + ex - ey, y1 + ey + ex, 0.14),
          P(x1 + ex + ey, y1 + ey - ex, 0.14), P(x0 - ex + ey, y0 - ey - ex, 0.14), 'liso', ORO);
      }
    }
    cx += g[0] * esc;
  }

  // ---------- Round projecting sign at the right edge ----------
  const nD = [tz, 0, -tx];
  obox(7.88, 7.92, 3.58, 3.62, R, 0.1, 'metal', NEGRO);
  obox(7.87, 7.93, 3.4, 3.8, -0.1, 0.3, 'liso', 0x24356e);
  for (const s of [-1, 1]) {
    disco(P(7.9 + s * 0.035, 3.6, 0.1), nD, tY, 0.4, 'liso', 0xd5d7de);
    disco(P(7.9 + s * 0.042, 3.6, 0.1), nD, tY, 0.35, 'liso', 0x24356e);
    const u = 7.9 + s * 0.05;
    cuad(P(u, 3.6, -0.13), P(u, 3.6, 0.33), P(u, 3.72, 0.33), P(u, 3.72, -0.13), 'liso', 0xe4e2dc);
    cuad(P(u, 3.43, -0.1), P(u, 3.43, 0.3), P(u, 3.53, 0.3), P(u, 3.53, -0.1), 'liso', 0xb5434a);
  }

  // ---------- Rear facade (inferred) ----------
  for (const y of [3.9, 6.4]) {
    ventana('fondo', 0.9, 3.1, y, y + 1.4, 12.5, { vidrio: VID, marco: MARCO, nx: 3 });
    ventana('fondo', 4.7, 6.9, y, y + 1.4, 12.5, { vidrio: VID, marco: MARCO, nx: 3 });
  }
  ventana('fondo', 4.2, 6.2, 1.0, 2.2, 17.15, { vidrio: VID, marco: MARCO, nx: 2 });
  pano('fondo', 1.0, 1.9, 0, 2.1, 18.72, 'metal', 0x4a4039);
}
