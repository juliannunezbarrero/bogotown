export const medidas = { ancho: 83.9, fondo: 39.9, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e6e8, GR = 0x4a535b, OSC = 0x343a40, VID = 0x46525b, ALU = 0xb9bfc3;
  const VERDE = 0x18231a, TECHO = 0x85888a, MET = 0xaab2b8, ORO = 0xe9d58c;
  const Y0 = 2.9, YA = 12.6, YB = 10.6, YC = 10.7;
  const filas = [[4.2, 5.75], [7.25, 8.8], [10.3, 11.85]];

  // prism over a four-sided plan
  const prisma = (p, y0, y1, mat, col, colTop) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    const t = y => p.map(q => [q[0], y, q[1]]);
    const s = t(y1), i0 = t(y0);
    cuad(s[0], s[1], s[2], s[3], mat, colTop === undefined ? col : colTop);
    if (y0 > 0) cuad(i0[0], i0[1], i0[2], i0[3], mat, col);
  };

  // local frame of an oblique wall: u along it, n outwards
  const muro = (P, Q) => {
    const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]);
    const dx = (Q[0] - P[0]) / L, dz = (Q[1] - P[1]) / L;
    const pt = (u, y, n) => [P[0] + dx * u + dz * n, y, P[1] + dz * u - dx * n];
    const rect = (u0, u1, y0, y1, n, mat, col) =>
      cuad(pt(u0, y0, n), pt(u1, y0, n), pt(u1, y1, n), pt(u0, y1, n), mat, col);
    const barra = (u0, u1, y0, y1, n, mat, col) => {
      rect(u0, u1, y0, y1, n, mat, col);
      cuad(pt(u0, y0, 0), pt(u0, y0, n), pt(u0, y1, n), pt(u0, y1, 0), mat, col);
      cuad(pt(u1, y0, 0), pt(u1, y0, n), pt(u1, y1, n), pt(u1, y1, 0), mat, col);
      cuad(pt(u0, y0, 0), pt(u1, y0, 0), pt(u1, y0, n), pt(u0, y0, n), mat, col);
      cuad(pt(u0, y1, 0), pt(u1, y1, 0), pt(u1, y1, n), pt(u0, y1, n), mat, col);
    };
    const vent = (c, w, y0, y1) => {
      const a = c - w / 2, b = c + w / 2, g = 0.17, s = 0.2;
      rect(a + g, b - g, y0 + g, y1 - g, 0.03, 'vidrio', VID);
      barra(a, b, y0, y0 + g, s, 'liso', GR);
      barra(a, b, y1 - g, y1, s, 'liso', GR);
      barra(a, a + g, y0 + g, y1 - g, s, 'liso', GR);
      barra(b - g, b, y0 + g, y1 - g, s, 'liso', GR);
      const m = (w - 2 * g) * 0.2;
      for (const u of [a + g, a + g + m, b - g - m - 0.06, b - g - 0.06])
        rect(u, u + 0.06, y0 + g, y1 - g, 0.06, 'metal', ALU);
      rect(a + g, b - g, y0 + g, y0 + g + 0.05, 0.06, 'metal', ALU);
    };
    const angosta = (c, y0, y1) => {
      rect(c - 0.25, c + 0.25, y0, y1, 0.02, 'liso', OSC);
      rect(c - 0.17, c + 0.17, y0 + 0.08, y1 - 0.08, 0.04, 'vidrio', VID);
    };
    const hoja = (u, y0, y1, w, inc, col) =>
      cuad(pt(u, y0, 0.03), pt(u - w + inc * 0.4, (y0 + y1) / 2, 0.03),
        pt(u + inc, y1, 0.03), pt(u + w + inc * 0.4, (y0 + y1) / 2, 0.03), 'liso', col);
    return { L, pt, rect, barra, vent, angosta, hoja };
  };

  // ---------- ground floor, set back under the white volumes ----------
  prisma([[4.6, 7.56], [15.7, 3.05], [16.1, 24.4], [0.2, 23.4]], 0, Y0, 'liso', VERDE);
  prisma([[15.7, 3.05], [46.1, 7.15], [46.1, 20], [16.02, 20]], 0, Y0, 'liso', VERDE);
  caja(46.1, 58.5, 0, Y0, 7.2, 20, 'liso', 0x2a3033);
  prisma([[58.5, 7.35], [73.1, 3.95], [73.1, 20], [58.5, 20]], 0, Y0, 'liso', VERDE);
  prisma([[73.1, 3.95], [83.8, 7.35], [83.8, 20], [73.1, 20]], 0, Y0, 'liso', VERDE);

  // ---------- upper volumes ----------
  prisma([[4.7, 7.2], [15.7, 2.7], [16.1, 24.4], [0.2, 23.4]], Y0, YA, 'liso', BL);
  prisma([[15.7, 2.7], [46.1, 6.8], [46.1, 20], [16.02, 20]], Y0, YA, 'liso', BL);
  prisma([[46.1, 6.8], [58.5, 7.0], [58.5, 20], [46.1, 20]], Y0, YA, 'liso', BL);
  prisma([[58.5, 7.0], [73.1, 3.6], [73.1, 20], [58.5, 20]], Y0, YA, 'liso', BL);
  prisma([[73.1, 3.6], [83.8, 7.0], [83.8, 20], [73.1, 20]], Y0, YB, 'liso', BL);
  pano('der', 7.1, 20, Y0, YB, 83.82, 'concreto', 0xb3ab98);

  // dark projecting cornices
  const YT = 12.95;
  prisma([[4.55, 6.7], [15.6, 2.0], [16.1, 24.4], [0.2, 23.4]], YA, YT, 'liso', OSC, 0x4c5257);
  prisma([[15.6, 2.0], [46.1, 6.15], [46.1, 20.3], [16.03, 20.3]], YA, YT, 'liso', OSC, 0x4c5257);
  prisma([[46.1, 6.15], [58.5, 6.35], [58.5, 20.3], [46.1, 20.3]], YA, YT, 'liso', OSC, 0x4c5257);
  prisma([[58.5, 6.35], [73.65, 2.8], [73.65, 20.3], [58.5, 20.3]], YA, YT, 'liso', OSC, 0x4c5257);
  prisma([[73.1, 3.4], [83.8, 6.8], [83.8, 20], [73.1, 20]], YB, YB + 0.18, 'liso', OSC, 0x6a6e70);
  techo(5, 15.7, 8, 22.8, YT + 0.03, 'concreto', TECHO);
  techo(16.3, 73, 7.6, 19.7, YT + 0.03, 'concreto', TECHO);
  techo(73.3, 83.4, 7.4, 19.7, YB + 0.21, 'concreto', TECHO);

  // ---------- street facades ----------
  const ob = muro([4.7, 7.2], [15.7, 2.7]);
  const iz = muro([15.7, 2.7], [46.1, 6.8]);
  const de = muro([58.5, 7.0], [73.1, 3.6]);
  const ba = muro([73.1, 3.6], [83.8, 7.0]);
  for (const [y0, y1] of filas) {
    for (let i = 0; i < 3; i++) ob.vent(2.05 + 3.9 * i, 2.25, y0, y1);
    for (let i = 0; i < 7; i++) iz.vent(2.0 + 3.85 * i, 2.25, y0, y1);
    for (let i = 0; i < 3; i++) de.vent(5.75 + 3.6 * i, 2.2, y0, y1);
    for (let i = 0; i < 3; i++) {
      de.angosta(1.2 + 0.72 * i, y0 + 0.05, y1 - 0.1);
      iz.angosta(iz.L - 1.2 - 0.72 * i, y0 + 0.05, y1 - 0.1);
    }
  }
  for (let f = 0; f < 2; f++)
    for (let i = 0; i < 3; i++) ba.vent(1.9 + 3.6 * i, 2.2, filas[f][0], filas[f][1]);

  // full-height dark pilasters, and fine joint line under the cornice
  de.barra(3.35, 3.95, Y0, YA, 0.35, 'liso', GR);
  iz.barra(iz.L - 3.95, iz.L - 3.35, Y0, YA, 0.35, 'liso', GR);
  for (const m of [ob, iz, de]) m.rect(0, m.L, 12.12, 12.15, 0.012, 'liso', 0xb9bdc0);
  for (const m of [ob, iz, de, ba]) m.rect(0, m.L, Y0, Y0 + 0.1, 0.015, 'liso', 0x6d7072);

  // ---------- painted mural of the ground floor ----------
  const mo = muro([4.6, 7.56], [15.7, 3.05]);
  const mi = muro([15.7, 3.05], [46.1, 7.15]);
  const md = muro([58.5, 7.35], [73.1, 3.95]);
  const mb = muro([73.1, 3.95], [83.8, 7.35]);
  const VS = [0x3f6b2c, 0x2c4f25, 0x5b8636, 0x24401f];
  const mata = (m, u, h) => {
    for (let k = -2; k <= 2; k++)
      m.hoja(u + k * 0.16, 0.08, h - Math.abs(k) * 0.35, 0.17, k * 0.42, VS[(k + 6) % 4]);
  };
  for (const m of [mo, mi, md, mb]) {
    for (let u = 0.6; u < m.L - 0.1; u += 0.6) m.rect(u, u + 0.05, 0, 2.88, 0.012, 'liso', 0x0f1711);
    m.rect(0, m.L, 0, 0.12, 0.04, 'concreto', 0x8d8a83);
  }
  for (const u of [1.8, 4.6, 7.4, 9.6]) mata(mo, u, 2.4);
  for (const u of [1.5, 4.2, 6.4, 13.8, 16.2, 18.2, 25.2, 27.6, 29.3]) mata(mi, u, 2.35);
  for (const u of [1.0, 4.9, 10.2, 11.3]) mata(md, u, 2.3);
  for (const u of [1.2, 3.4, 6.1, 7.9]) mata(mb, u, 2.5);

  const felino = (m, u, w, base, raya) => {
    m.rect(u, u + w, 0.13, 2.8, 0.035, 'liso', base);
    m.rect(u + w * 0.36, u + w * 0.64, 0.13, 2.0, 0.045, 'liso', 0xd9b27a);
    m.rect(u + w * 0.4, u + w * 0.6, 0.13, 0.7, 0.055, 'liso', 0x5a3a2a);
    for (const s of [0.2, 0.8]) {
      const c = u + w * s, r = w * 0.13;
      cuad(m.pt(c - r, 1.6, 0.055), m.pt(c, 1.25, 0.055), m.pt(c + r, 1.6, 0.055), m.pt(c, 1.95, 0.055), 'liso', 0x17120e);
      cuad(m.pt(c - r * 0.6, 1.6, 0.065), m.pt(c, 1.38, 0.065), m.pt(c + r * 0.6, 1.6, 0.065), m.pt(c, 1.82, 0.065), 'liso', 0xd59a2c);
      m.rect(c - 0.06, c + 0.06, 1.5, 1.7, 0.075, 'liso', 0x0c0a08);
    }
    for (let k = 0; k < 4; k++) {
      m.rect(u, u + w * 0.14, 0.4 + k * 0.22, 0.47 + k * 0.22, 0.05, 'liso', raya);
      m.rect(u + w * 0.86, u + w, 0.4 + k * 0.22, 0.47 + k * 0.22, 0.05, 'liso', raya);
      m.rect(u + w * (0.3 + k * 0.12), u + w * (0.33 + k * 0.12), 2.2, 2.7, 0.05, 'liso', raya);
    }
  };
  felino(mi, 8.2, 4.4, 0xb5824a, 0x7d5230);
  felino(mb, 9.0, 2.0, 0xc99a5c, 0x17130f);

  // hummingbird, s = +1 beak to the right
  const colibri = (m, c, s, ala, ala2) => {
    const q = (a, b, d, e, n, col) => cuad(m.pt(c + s * a[0], a[1], n), m.pt(c + s * b[0], b[1], n),
      m.pt(c + s * d[0], d[1], n), m.pt(c + s * e[0], e[1], n), 'liso', col);
    q([0.3, 1.3], [-0.6, 1.1], [-2.1, 2.7], [-0.9, 2.4], 0.05, ala);
    q([0.3, 1.5], [-0.7, 1.75], [-1.7, 2.8], [-0.4, 2.45], 0.06, ala2);
    q([0.3, 1.2], [-0.5, 1.0], [-1.6, 1.55], [-0.8, 1.7], 0.06, 0x3b3563);
    q([0.1, 0.3], [0.75, 0.9], [0.95, 1.8], [0.2, 1.5], 0.07, 0x2f6fae);
    q([0.45, 1.6], [0.95, 1.5], [1.2, 1.9], [0.75, 2.1], 0.08, 0x2b8fc0);
    q([1.1, 1.75], [1.15, 1.87], [2.0, 2.12], [2.0, 2.08], 0.08, 0x11151a);
  };
  colibri(md, 7.6, 1, 0x4a3f7c, 0x6a5a9c);
  colibri(mi, 22.2, -1, 0x7a3423, 0x4d2430);

  // lettering of the mural (small panels hugging the oblique wall)
  const zd = x => 7.35 - (x - 58.5) * (3.4 / 14.6) - 0.05;
  const letra = (x0, x1, y0, y1, t) => aviso('frente', x0, x1, y0, y1, zd(x1), t, { fondo: VERDE, tinta: ORO });
  letra(60.3, 61.8, 1.75, 2.45, 'Tus ojos');
  letra(61.0, 62.1, 1.4, 1.75, 'nuestra');
  letra(61.5, 62.8, 0.75, 1.4, 'vida');
  letra(70.6, 72.2, 2.15, 2.75, 'Cuidando');
  letra(71.2, 72.6, 1.45, 2.1, 'sus ojos');
  letra(71.9, 72.8, 1.1, 1.45, 'con');
  letra(71.0, 73.0, 0.4, 1.1, 'innovación');

  // ---------- curved central volume over the entrance ----------
  const xa = 46.1, xb = 58.7, N = 18;
  const arco = i => {
    const t = -1 + 2 * i / N;
    return [xa + (xb - xa) * i / N, 1.9 - 1.8 * (1 - t * t)];
  };
  for (let i = 0; i < N; i++) {
    const a = arco(i), b = arco(i + 1);
    const v = (y0, y1, d, mat, col) => cuad([a[0], y0, a[1] - d], [b[0], y0, b[1] - d],
      [b[0], y1, b[1] - d], [a[0], y1, a[1] - d], mat, col);
    const h = (y, d, zf, mat, col) => cuad([a[0], y, a[1] - d], [b[0], y, b[1] - d],
      [b[0], y, zf], [a[0], y, zf], mat, col);
    v(Y0, YC, 0, 'liso', BL);
    v(9.75, 9.78, 0.012, 'liso', 0xb9bdc0);
    v(YC, YC + 0.25, 0.16, 'liso', GR);
    h(Y0, 0, 7.2, 'liso', 0x9a9d9f);
    h(YC, 0.16, 7, 'liso', GR);
    h(YC + 0.25, 0.16, 7, 'concreto', 0x74787a);
  }
  pano('izq', 1.9, 6.9, Y0, YC, xa, 'liso', BL);
  pano('der', 1.9, 7.05, Y0, YC, xb, 'liso', BL);
  caja(xa - 0.12, xa + 0.1, YC, YC + 0.26, 1.75, 6.9, 'liso', GR);
  caja(xb - 0.1, xb + 0.12, YC, YC + 0.26, 1.75, 7.0, 'liso', GR);

  // facade signs
  const s = { fondo: BL, tinta: 0x25282c };
  aviso('frente', 50.5, 54.3, 4.95, 5.65, 0.07, 'Clínica Barraquer', s);
  aviso('frente', 51.1, 53.7, 4.6, 4.9, 0.07, 'CENTRO OFTALMOLOGICO', s);
  aviso('frente', 51.3, 53.5, 3.6, 3.95, 0.07, 'Av. Calle 100', s);
  aviso('frente', 51.6, 53.2, 3.22, 3.56, 0.07, '# 18 A - 51', s);

  // entrance: pillars and recessed glazing
  for (const x of [47.6, 56.7]) {
    caja(x, x + 0.6, 0, Y0, 2.3, 2.9, 'liso', GR);
    caja(x, x + 0.6, 0, Y0, 5.6, 6.2, 'liso', GR);
  }
  for (let i = 0; i < 5; i++)
    ventana('frente', 49 + i * 1.5, 50.5 + i * 1.5, 0.05, 2.6, 7.2,
      { vidrio: 0x2c353b, marco: OSC, grosor: 0.08, nx: i === 2 ? 2 : 1, ny: 1 });
  pano('frente', 46.2, 48.9, 0, 2.8, 7.17, 'liso', VERDE);
  pano('frente', 56.6, 58.4, 0, 2.8, 7.17, 'liso', VERDE);

  // flagpole and flag
  caja(53.2, 53.28, YC + 0.2, 15.6, 1.2, 1.28, 'metal', 0x8b9094);
  const banda = (y0, y1, col) => {
    cuad([53.26, y0, 1.24], [54.3, y0 - 0.15, 1.05], [54.3, y1 - 0.15, 1.05], [53.26, y1, 1.24], 'liso', col);
    cuad([54.3, y0 - 0.15, 1.05], [55.4, y0 - 0.35, 1.3], [55.4, y1 - 0.35, 1.3], [54.3, y1 - 0.15, 1.05], 'liso', col);
  };
  banda(14.75, 15.45, 0xe8c52e);
  banda(14.3, 14.75, 0x3c559f);
  banda(13.85, 14.3, 0xc03a35);

  // galvanised ducts climbing the side of the curved volume
  caja(58.7, 59.5, 3.7, 12.1, 4.9, 5.7, 'metal', MET);
  caja(55, 58.7, 11.4, 12.1, 4.9, 5.7, 'metal', MET);
  caja(55, 55.8, YC + 0.2, 11.4, 4.9, 5.7, 'metal', MET);
  caja(58.7, 59.4, 3.7, 4.4, 5.7, 6.9, 'metal', MET);
  caja(58.7, 59.2, 5, 11.3, 4.2, 4.7, 'metal', MET);
  caja(56.6, 59.2, YC + 0.2, 11.4, 4.2, 4.7, 'metal', MET);
  for (let y = 4.8; y < 12; y += 1.2) caja(58.7, 59.56, y, y + 0.07, 4.84, 5.76, 'metal', 0x8e979d);

  // ---------- rooftop volumes ----------
  caja(42.5, 48.5, YT, 14.9, 10, 15.5, 'ladrillo', 0x9a5a40);
  caja(42.1, 48.9, 14.9, 15.15, 9.6, 15.9, 'liso', OSC);
  ventana('frente', 44, 46.6, 13.6, 14.6, 10, { vidrio: VID, marco: GR, nx: 2 });
  caja(14, 20, YT, 13.9, 10, 15, 'liso', 0xc9cbcc);
  caja(13.7, 20.3, 13.9, 14.1, 9.7, 15.3, 'liso', OSC);
  caja(64, 66, YT, 14, 13, 15, 'metal', 0x9aa1a5);

  // ---------- rear volumes ----------
  const YR = 9.8;
  caja(16.4, 33.4, 0, YR, 20, 27.9, 'liso', BL);
  caja(33.4, 83.8, 0, YR, 20, 39.75, 'liso', BL);
  caja(16.4, 33.4, YR, YR + 0.15, 20, 27.9, 'liso', OSC);
  caja(33.4, 83.8, YR, YR + 0.15, 20, 39.75, 'liso', OSC);
  techo(16.8, 33.4, 20.1, 27.5, YR + 0.18, 'concreto', TECHO);
  techo(33.8, 83.4, 20.1, 39.35, YR + 0.18, 'concreto', TECHO);
  caja(50, 56, YR + 0.1, 11.8, 27, 32, 'liso', 0xd0d2d3);
  caja(66, 69, YR + 0.1, 11.3, 29, 31.5, 'metal', 0x9aa1a5);

  const op = { vidrio: VID, marco: GR, grosor: 0.14, nx: 3 };
  const pisos = [[1.0, 2.4], [4.2, 5.75], [7.25, 8.8]];
  for (const [y0, y1] of pisos) {
    for (let i = 0; i < 4; i++) ventana('fondo', 17.6 + i * 4, 19.8 + i * 4, y0, y1, 27.9, op);
    for (let i = 0; i < 12; i++) ventana('fondo', 35.2 + i * 4.1, 37.4 + i * 4.1, y0, y1, 39.75, op);
    for (let i = 0; i < 3; i++) ventana('izq', 29 + i * 3.6, 31.2 + i * 3.6, y0, y1, 33.4, op);
    for (let i = 0; i < 4; i++) ventana('der', 22 + i * 4.3, 24.2 + i * 4.3, y0, y1, 83.8, op);
  }
  for (let i = 0; i < 14; i++)
    ventana('fondo', 17.8 + i * 3.9, 20 + i * 3.9, 10.4, 11.85, 20, op);

  // left side wall and rear of the left end
  const li = muro([0.2, 23.4], [4.7, 7.2]);
  const lf = muro([16.1, 24.4], [0.2, 23.4]);
  for (const [y0, y1] of filas) {
    for (let i = 0; i < 4; i++) li.vent(2.3 + 4.05 * i, 2.2, y0, y1);
    for (let i = 0; i < 4; i++) lf.vent(2.1 + 3.9 * i, 2.2, y0, y1);
  }
}
