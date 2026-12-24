export const medidas = { ancho: 8.0, fondo: 15.2, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The facade is oblique: u = x along the street, d = depth behind the front lot line
  const S = 2 / 7.9, T = 2.2 / 8, R = 7.8;
  const P = (u, y, d) => [u, y, S * u + d];
  // solid from four corners [x, z, yBottom, yTop]
  const solido = (c, m, col, colTop) => {
    for (let i = 0; i < 4; i++) {
      const a = c[i], b = c[(i + 1) % 4];
      cuad([a[0], a[2], a[1]], [b[0], b[2], b[1]], [b[0], b[3], b[1]], [a[0], a[3], a[1]], m, col);
    }
    cuad(...c.map(q => [q[0], q[3], q[1]]), m, colTop === undefined ? col : colTop);
    cuad(...c.map(q => [q[0], q[2], q[1]]), m, col);
  };
  const B = (u0, u1, y0, y1, d0, d1, m, col, colTop) => solido([
    [u0, S * u0 + d0, y0, y1], [u1, S * u1 + d0, y0, y1],
    [u1, S * u1 + d1, y0, y1], [u0, S * u0 + d1, y0, y1]], m, col, colTop);
  const Q = (u0, u1, y0, y1, d, m, col) =>
    cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), m, col);

  // Stroke lettering that follows the oblique facade
  const F = {
    C: '24 04 00 20', O: '00 04 24 20 00', R: '00 04 24 22 02|12 20', T: '04 24|10 14',
    I: '10 14', N: '00 04 20 24', A: '00 04 24 20|02 22', S: '24 04 02 22 20 00',
    M: '00 04 12 24 20', E: '24 04 00 20|02 22', D: '00 04 14 23 21 10 00',
    0: '00 04 24 20 00', 1: '10 14', 2: '04 24 22 02 00 20', 3: '04 24 20 00|02 22',
    4: '04 02 22|24 20', 6: '24 04 00 20 22 02', 8: '00 04 24 20 00|02 22'
  };
  const texto = (s, u0, u1, y0, y1, d, col, g) => {
    const w = (u1 - u0) / s.length;
    for (let i = 0; i < s.length; i++) {
      const f = F[s[i]];
      if (!f) continue;
      for (const linea of f.split('|')) {
        const p = linea.split(' ').map(q => [
          u0 + w * (i + 0.16 + 0.34 * Number(q[0])),
          y0 + (y1 - y0) * Number(q[1]) / 4]);
        for (let k = 0; k + 1 < p.length; k++) {
          const a = p[k], b = p[k + 1];
          const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy);
          const ex = dx / L * g / 2, ey = dy / L * g / 2;
          cuad(P(a[0] - ex - ey, a[1] - ey + ex, d), P(b[0] + ex - ey, b[1] + ey + ex, d),
            P(b[0] + ex + ey, b[1] + ey - ex, d), P(a[0] - ex + ey, a[1] - ey - ex, d), 'liso', col);
        }
      }
    }
  };

  const BLANCO = 0xd2d0c8, LADR = 0x7b4b3b, GRIS = 0x868b8f, CAP = 0xa8a398;
  const AZULG = 0xb0bac4, AMAR = 0xe8cb2c, ROJO = 0xc3271f, REJA = 0xe0dfd8, VID = 0x27323a;

  // ---------- Main body ----------
  solido([[0, 3.6, 0, 4.9], [R, S * R + 3.6, 0, 4.9], [R, 12.95 + T * R, 0, 4.9], [0, 12.95, 0, 4.9]],
    'concreto', BLANCO, 0x8b8a85);
  // Parapets
  caja(7.62, R, 4.85, 5.5, 5.65, 15.0, 'concreto', BLANCO);
  caja(0, 0.16, 4.85, 5.4, 3.65, 12.9, 'concreto', 0xb5b3ab);
  solido([[0, 12.77, 4.85, 5.4], [R, 12.77 + T * R, 4.85, 5.4],
    [R, 12.95 + T * R, 4.85, 5.4], [0, 12.95, 4.85, 5.4]], 'concreto', 0xb5b3ab);

  // ---------- Slab edge and block parapet at the front ----------
  B(0, R, 4.33, 4.66, 2.8, 3.8, 'concreto', 0xcfcdc5);
  B(0, R, 4.64, 5.55, 3.0, 3.2, 'concreto', GRIS);
  for (let i = 1; i < 5; i++) {
    const y = 4.66 + i * 0.18;
    Q(0, 0.75, y, y + 0.018, 2.985, 'liso', 0x64696d);
    Q(6.1, R, y, y + 0.018, 2.985, 'liso', 0x64696d);
  }
  for (let r = 0; r < 5; r++) for (let k = 0; k < 4; k++) {
    const u = 6.3 + k * 0.4 + (r % 2) * 0.2, y = 4.66 + r * 0.18;
    if (u < R - 0.05) Q(u, u + 0.015, y, Math.min(y + 0.18, 5.55), 2.985, 'liso', 0x6d7276);
  }

  // ---------- Roof signs on the facade ----------
  B(0.75, 2.97, 4.68, 5.55, 2.92, 3.02, 'liso', 0xd3b93a);
  texto('ASESORIA EN TRAMITES', 0.85, 2.9, 5.38, 5.47, 2.9, 0x2b2a20, 0.02);
  texto('DE TRANSITO', 1.55, 2.8, 5.2, 5.29, 2.9, 0x2b2a20, 0.02);
  for (let i = 0; i < 4; i++) Q(1.75, 2.65 - (i % 2) * 0.15, 4.88 + i * 0.07, 4.905 + i * 0.07, 2.9, 'liso', 0x5a5330);
  Q(0.92, 1.2, 4.87, 5.13, 2.9, 'liso', 0x2b2a20);
  Q(0.98, 1.14, 4.93, 5.07, 2.89, 'liso', 0xe9e4cf);
  Q(0.98, 1.14, 5.16, 5.32, 2.9, 'liso', 0x2b2a20);
  Q(0.75, 2.97, 4.7, 4.79, 2.9, 'liso', 0x2f6b3c);
  B(3.0, 6.12, 4.68, 5.68, 2.9, 3.02, 'liso', AMAR);
  texto('CORTINAS', 3.12, 6.02, 5.34, 5.6, 2.88, ROJO, 0.07);
  texto('321 2083436', 3.4, 5.8, 5.04, 5.23, 2.88, ROJO, 0.05);
  texto('MANTENIMIENTO', 3.08, 6.05, 4.75, 4.94, 2.88, ROJO, 0.05);

  // ---------- Raised floor, planter and stair ----------
  B(1.2, R, 0, 1.5, 1.6, 3.62, 'ladrillo', LADR, 0x8d6a5a);
  B(2.8, 7.57, 0, 1.62, 0.06, 1.62, 'ladrillo', LADR, 0x3e3527);
  B(2.8, 7.57, 1.6, 1.68, 0.02, 0.24, 'concreto', 0x8f7a6b);
  B(2.8, 2.98, 1.6, 1.68, 0.2, 1.6, 'concreto', 0x8f7a6b);
  for (let i = 0; i < 7; i++) {
    B(1.5, 2.8, 0, 0.214 * (i + 1), 0.08 + 0.217 * i, 1.62, 'ladrillo', 0x8a4c3b, 0xa06a58);
    Q(1.5, 2.8, 0.214 * (i + 1) - 0.05, 0.214 * (i + 1), 0.07 + 0.217 * i, 'concreto', 0xb0a294);
  }
  // sloped stair wall with concrete cap
  const muro = (u0, u1, a0, a1, b0, b1, m, c) => solido([
    [u0, S * u0 + 0.03, a0, a1], [u1, S * u1 + 0.03, a0, a1],
    [u1, S * u1 + 1.9, b0, b1], [u0, S * u0 + 1.9, b0, b1]], m, c);
  muro(1.27, 1.5, 0, 0.9, 0, 2.1, 'ladrillo', LADR);
  muro(1.23, 1.54, 0.88, 0.98, 2.08, 2.18, 'concreto', CAP);

  // strap-leaved plants filling the built-in planter
  for (let i = 0; i < 34; i++) for (let j = 0; j < 3; j++) {
    const u = 3.12 + i * 0.128, d = 0.42 + j * 0.36;
    const s = ((i * 7 + j * 5) % 9 - 4) * 0.045, h = 0.42 + ((i * 5 + j * 3) % 7) * 0.045;
    const col = [0x3f5e2c, 0x56783a, 0x2f4a24][(i + j) % 3];
    cuad(P(u - 0.05, 1.6, d), P(u + 0.05, 1.6, d), P(u + s + 0.04, 1.62 + h, d - 0.12),
      P(u + s - 0.04, 1.62 + h, d - 0.12), 'liso', col);
  }

  // ---------- Left bay: barred window over brick, basement opening ----------
  Q(0, 1.95, 1.1, 2.2, 3.57, 'ladrillo', 0x8a5340);
  Q(0.1, 1.2, 0, 1.1, 3.56, 'liso', 0x25211f);
  B(0, 1.95, 2.18, 2.27, 3.48, 3.62, 'concreto', CAP);
  const reja = (u0, u1, y0, y1, d, n, filas) => {
    Q(u0, u1, y0, y1, d, 'vidrio', VID);
    const g = 0.035, w = (u1 - u0) / n;
    B(u0, u1, y0, y0 + 0.06, d - 0.06, d, 'metal', REJA);
    B(u0, u1, y1 - 0.06, y1, d - 0.06, d, 'metal', REJA);
    for (let i = 0; i <= n; i++) {
      const u = Math.min(Math.max(u0 + i * w, u0 + g / 2), u1 - g / 2);
      Q(u - g / 2, u + g / 2, y0, y1, d - 0.045, 'metal', REJA);
    }
    for (let i = 0; i < n; i++) for (let k = 0; k < filas; k++) {
      const y = y0 + (y1 - y0) * (k + 0.35 + (i % 2) * 0.4) / filas;
      Q(u0 + i * w, u0 + (i + 1) * w, y, y + g, d - 0.045, 'metal', REJA);
    }
  };
  reja(0.08, 1.9, 2.27, 4.25, 3.56, 11, 4);

  // ---------- Porch / shopfront ----------
  B(3.1, R, 1.5, 4.32, 1.6, 3.62, 'concreto', 0xd0cec5);
  // recessed entrance
  Q(1.97, 3.1, 1.5, 4.3, 3.55, 'liso', 0x2c2623);
  B(2.1, 2.95, 1.5, 3.7, 3.47, 3.56, 'liso', 0x3c2d26);
  Q(2.2, 2.85, 2.6, 3.55, 3.46, 'vidrio', VID);
  // column beside the door
  B(3.08, 3.38, 1.5, 4.32, 1.54, 1.7, 'concreto', 0xdad8d0);
  // large grille window
  reja(3.45, 5.42, 1.72, 4.2, 1.58, 8, 5);
  // low gate at the entrance
  for (const y of [1.58, 2.0, 2.3]) B(1.95, 3.1, y, y + 0.04, 1.62, 1.66, 'metal', REJA);
  for (let i = 0; i <= 9; i++) {
    const u = 1.96 + i * 0.123;
    B(u, u + 0.025, 1.5, 2.32, 1.63, 1.655, 'metal', REJA);
  }
  // big yellow banner on the right of the front
  B(5.55, 7.55, 1.62, 4.22, 1.53, 1.61, 'metal', 0xb9b7ac);
  Q(5.6, 7.5, 1.66, 3.1, 1.51, 'liso', 0xe6cf36);
  Q(5.6, 7.5, 3.1, 3.7, 1.51, 'liso', 0xb9cf9c);
  Q(5.6, 7.5, 3.7, 4.18, 1.51, 'liso', 0xe0d04a);
  Q(6.1, 6.4, 3.16, 3.6, 1.5, 'liso', 0xe4ead8);
  Q(6.65, 7.05, 3.2, 3.55, 1.5, 'liso', 0x7fa36a);
  texto('CORTINAS', 5.66, 7.46, 3.78, 4.1, 1.495, 0xd0442a, 0.055);
  texto('321 2083436', 5.75, 7.4, 2.6, 2.82, 1.495, 0xd9b52c, 0.035);
  // white corner post
  B(7.62, R, 1.5, 4.32, 1.52, 1.72, 'metal', REJA);
  // vertical banner left of the entrance
  B(1.22, 1.97, 1.5, 4.24, 1.5, 1.58, 'metal', 0xd8d8d2);
  Q(1.28, 1.91, 1.6, 4.16, 1.48, 'liso', AMAR);
  Q(1.28, 1.91, 3.3, 3.68, 1.47, 'liso', 0xc6d3a4);
  texto('CORTINAS', 1.3, 1.9, 3.8, 4.06, 1.46, ROJO, 0.028);
  texto('321208', 1.31, 1.89, 2.85, 3.17, 1.46, ROJO, 0.035);
  texto('3436', 1.34, 1.86, 2.3, 2.64, 1.46, ROJO, 0.04);
  texto('MANTENIMIENTO', 1.29, 1.9, 1.8, 2.02, 1.46, ROJO, 0.018);

  // corrugated canopy
  const alero = (u0, u1, e, m, c) => solido([
    [u0, S * u0 + 1.2, 4.24 + e, 4.3 + e], [u1, S * u1 + 1.2, 4.24 + e, 4.3 + e],
    [u1, S * u1 + 2.9, 4.5 + e, 4.58 + e], [u0, S * u0 + 2.9, 4.5 + e, 4.58 + e]], m, c);
  alero(1.15, 7.84, 0, 'metal', 0xb9b19c);
  for (let i = 0; i < 27; i++) {
    const u = 1.17 + i * 0.248;
    alero(u, u + 0.11, 0.035, 'metal', i % 5 === 3 ? 0xa89a80 : 0xe0dccd);
  }

  // ---------- Right side ----------
  // pale perimeter wall
  B(7.55, R, 0, 2.3, 0.04, 1.62, 'concreto', AZULG);
  caja(7.78, 7.89, 0, 2.3, 2.03, 15.1, 'concreto', AZULG);
  for (let i = 1; i < 6; i++) pano('der', 2.03 + i * 2.17, 2.06 + i * 2.17, 0, 2.3, 7.894, 'liso', 0x8b949d);
  // graffiti on the wall end
  for (let i = 0; i < 5; i++) Q(7.61, 7.73 - (i % 2) * 0.04, 1.0 + i * 0.22, 1.1 + i * 0.22, 0.03, 'liso', 0x5c8fc4);
  // side grille of the porch
  ventana('der', 3.68, 5.5, 2.32, 4.24, R, {vidrio: VID, marco: REJA, grosor: 0.06, saliente: 0.05});
  for (let i = 1; i < 12; i++) {
    const z = 3.68 + i * 0.152;
    pano('der', z - 0.015, z + 0.015, 2.34, 4.22, 7.855, 'metal', REJA);
  }
  for (let k = 1; k < 5; k++) pano('der', 3.7, 5.48, 2.32 + k * 0.38, 2.35 + k * 0.38, 7.856, 'metal', REJA);
  caja(7.79, 7.875, 2.65, 3.75, 3.82, 5.42, 'liso', 0xe4e6e2);
  aviso('der', 3.84, 5.4, 3.14, 3.7, 7.882, 'CORTINAS', {fondo: 0xe4e6e2, tinta: 0x34452c});
  aviso('der', 3.84, 5.4, 2.7, 3.1, 7.882, '321 2083436', {fondo: 0xe4e6e2, tinta: 0x4e6a4a});
  // white wall: structural joints, coping, small barred opening
  for (const z of [5.62, 8.2, 11.1, 13.6]) caja(7.78, 7.825, 2.3, 5.5, z, z + 0.16, 'concreto', 0xbdbab1);
  caja(7.6, 7.84, 5.47, 5.54, 5.65, 15.0, 'concreto', 0xa9a69e);
  ventana('der', 9.7, 10.5, 4.25, 4.85, R, {vidrio: 0x1f2529, marco: 0x8d8b84, nx: 4, ny: 2});
  // signs standing on the side parapet
  caja(7.7, 7.83, 5.4, 6.7, 7.5, 12.3, 'metal', 0x9a9a94);
  aviso('der', 7.5, 9.95, 6.22, 6.7, 7.845, 'CORTINAS', {fondo: AMAR, tinta: ROJO});
  aviso('der', 7.5, 9.95, 5.86, 6.22, 7.845, '321 2083436', {fondo: AMAR, tinta: ROJO});
  aviso('der', 7.5, 9.95, 5.5, 5.86, 7.845, 'MANTENIMIENTO', {fondo: AMAR, tinta: ROJO});
  pano('der', 9.98, 12.3, 5.5, 6.7, 7.845, 'liso', 0x3f62ad);
  aviso('der', 10.1, 12.2, 6.15, 6.6, 7.855, 'LAVADO DE CORTINAS', {fondo: 0x3f62ad, tinta: 0xd8453a});
  for (let i = 0; i < 5; i++) pano('der', 10.2 + i * 0.4, 10.42 + i * 0.4, 5.65, 5.93, 7.855, 'liso', 0xdfe4ea);

  // ---------- Back ----------
  for (const x of [1.2, 4.8]) {
    const z = (u, e) => 12.95 + T * u + e;
    const q = (a, b, y0, y1, e, m, c) =>
      cuad([a, y0, z(a, e)], [b, y0, z(b, e)], [b, y1, z(b, e)], [a, y1, z(a, e)], m, c);
    q(x - 0.08, x + 1.68, 2.42, 3.98, 0.012, 'liso', REJA);
    q(x, x + 0.77, 2.5, 3.9, 0.025, 'vidrio', VID);
    q(x + 0.83, x + 1.6, 2.5, 3.9, 0.025, 'vidrio', VID);
  }

  // ---------- Roof: tank, unfinished columns and rebar ----------
  caja(2.0, 3.2, 4.85, 5.2, 5.4, 6.6, 'concreto', 0x8f8d86);
  const cil = (cx, cz, r, y0, y1, col) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const ax = cx + r * Math.cos(a), az = cz + r * Math.sin(a);
      const bx = cx + r * Math.cos(b), bz = cz + r * Math.sin(b);
      cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], 'liso', col);
      cuad([cx, y1, cz], [ax, y1, az], [bx, y1, bz], [cx, y1, cz + 0.001], 'liso', col);
    }
  };
  cil(2.6, 6.0, 0.48, 5.18, 6.3, 0x1d1f21);
  cil(2.6, 6.0, 0.53, 6.2, 6.32, 0x2b2d30);
  cil(2.6, 6.0, 0.3, 6.3, 6.4, 0x1d1f21);
  // tall unfinished concrete column at the right front corner, and a shorter one behind
  caja(7.48, 7.78, 4.8, 8.3, 5.75, 6.05, 'concreto', 0xa3a19a);
  caja(7.44, 7.79, 6.9, 7.05, 5.72, 6.08, 'concreto', 0x8c8a83);
  caja(7.3, 7.58, 4.8, 6.9, 12.6, 12.88, 'concreto', 0xa3a19a);
  // starter bars
  const varillas = (x, z, hs) => {
    caja(x - 0.05, x + 0.35, 4.8, 5.15, z - 0.05, z + 0.35, 'concreto', 0x94928b);
    hs.forEach((h, i) => {
      const a = x + (i % 2) * 0.24, b = z + Math.floor(i / 2) * 0.13;
      caja(a, a + 0.03, 5.1, h, b, b + 0.03, 'metal', 0x54483f);
    });
  };
  varillas(0.3, 4.6, [7.3, 7.5, 6.9, 7.1, 6.6]);
  varillas(3.9, 5.4, [7.5, 6.8, 6.6, 7.2, 6.7]);
  varillas(4.1, 9.6, [6.7, 6.9, 6.4, 6.6]);
}
