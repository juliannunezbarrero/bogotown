export const medidas = { ancho: 9.2, fondo: 18.9, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa9adb5, JUNTA = 0x858a92, METAL = 0xb4b9be, VID = 0x46545b, VID2 = 0x3b484f;
  const OSC = 0x2b2e33, BASE = 0x8d9092, PORT = 0x7d8289, NUCLEO = 0x33383c;
  const XB = 9.1, XG = 8.95, ZB = 18.6, H = 8.6, YB = 5.8, YR = 7.8, N = 6;

  // gently curved, oblique main facade (piecewise linear, one flat piece per bay)
  const curva = x => 0.35 + (4 / 9.2) * x + 0.3 * Math.pow(2 * x / XB - 1, 2);
  const nodo = i => XB * i / N;
  const zf = x => {
    const i = Math.max(0, Math.min(N - 1, Math.floor(x / XB * N)));
    const a = nodo(i), b = nodo(i + 1), t = (x - a) / (b - a);
    return curva(a) * (1 - t) + curva(b) * t;
  };
  const zc = zf(XB);
  // surface mappings: u along the wall, v height, o outwards
  const F = (u, v, o) => [u, v, zf(u) - o];
  const D = (u, v, o) => [XB + o, v, u];

  const prisma = (P, q, o0, o1, mat, col) => {
    const a = q.map(p => P(p[0], p[1], o0)), b = q.map(p => P(p[0], p[1], o1));
    cuad(b[0], b[1], b[2], b[3], mat, col);
    cuad(a[0], a[1], a[2], a[3], mat, col);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(a[i], a[j], b[j], b[i], mat, col);
    }
  };
  const bloque = (P, u0, u1, v0, v1, o0, o1, mat, col) =>
    prisma(P, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], o0, o1, mat, col);

  // ---------- massing ----------
  for (let i = 0; i < N; i++) {
    const a = nodo(i), b = nodo(i + 1), bx = Math.min(b, 8.85);
    caja(a, bx, 0, YR - 0.02, zf(b) + 0.3, ZB - 0.1, 'liso', NUCLEO);
    cuad([a, YR, zf(a) + 0.1], [b, YR, zf(b) + 0.1], [b, YR, ZB - 0.1], [a, YR, ZB - 0.1], 'concreto', 0x8f9193);
    // metal fascia
    bloque(F, a, b, YB, H, -0.25, 0, 'liso', GRIS);
    bloque(F, a, b, H - 0.07, H, -0.27, 0.03, 'metal', 0x9499a0);
    // panel joints
    for (const y of [6.72, 7.64])
      cuad(F(a, y, 0.012), F(b, y, 0.012), F(b, y + 0.025, 0.012), F(a, y + 0.025, 0.012), 'liso', JUNTA);
    if (i % 2 === 0 && i > 0)
      cuad(F(a, YB, 0.012), F(a + 0.025, YB, 0.012), F(a + 0.025, H - 0.07, 0.012), F(a, H - 0.07, 0.012), 'liso', JUNTA);
  }
  caja(0, 0.2, 0, H, zf(0) + 0.02, ZB, 'concreto', 0xa3a6a9);      // left party wall
  caja(0, XB, 0, H, ZB - 0.2, ZB, 'concreto', 0xa0a3a6);           // back wall
  caja(8.85, XB, YB, H, zc, ZB, 'liso', GRIS);                     // right fascia
  caja(8.83, XB + 0.03, H - 0.07, H, zc, ZB, 'metal', 0x9499a0);
  for (const y of [6.72, 7.64]) pano('der', zc, ZB, y, y + 0.025, XB + 0.012, 'liso', JUNTA);
  for (let k = 1; k < 5; k++) {
    const z = zc + (ZB - zc) * k / 5;
    pano('der', z, z + 0.025, YB, H - 0.07, XB + 0.012, 'liso', JUNTA);
  }

  // ---------- main facade glazing ----------
  const filas = [0.15, 1.6, 3.0, 4.4, YB];
  for (let i = 0; i < N; i++) {
    const a = nodo(i), b = i === N - 1 ? XG : nodo(i + 1);
    bloque(F, a, b, 0, 0.15, -0.3, -0.06, 'concreto', BASE);
    for (let j = 0; j < 4; j++) {
      const y0 = filas[j], y1 = filas[j + 1];
      cuad(F(a, y0, -0.16), F(b, y0, -0.16), F(b, y1, -0.16), F(a, y1, -0.16), 'vidrio', (i + j) % 3 ? VID : VID2);
      const g = j === 2 ? 0.07 : 0.035;
      if (j > 0) bloque(F, a, b, y0 - g, y0 + g, -0.18, -0.08, 'metal', METAL);
    }
    bloque(F, a, b, YB - 0.08, YB, -0.18, -0.07, 'metal', METAL);
    const w = i % 2 === 1 ? 0.09 : 0.035;
    if (i > 0) bloque(F, a - w, a + w, 0.1, YB, -0.2, -0.05, 'metal', METAL);
  }
  bloque(F, 0, 0.18, 0, YB, -0.25, -0.03, 'metal', GRIS);
  caja(8.78, 8.99, 0, YB, zc + 0.04, zc + 0.25, 'metal', METAL);   // glazed corner post

  // ---------- entrance portal ----------
  const p0 = 4.6, p1 = 6.02;
  bloque(F, p0, p0 + 0.3, 0, 3.9, -0.17, 0.28, 'liso', PORT);
  bloque(F, p1 - 0.14, p1, 0, 3.9, -0.17, 0.28, 'liso', PORT);
  bloque(F, p0 + 0.3, p1 - 0.14, 2.75, 3.9, -0.17, 0.28, 'liso', PORT);
  bloque(F, p0 + 0.3, p1 - 0.14, 0, 0.06, -0.17, 0.2, 'concreto', BASE);
  cuad(F(p0 + 0.3, 0.06, -0.06), F(p1 - 0.14, 0.06, -0.06), F(p1 - 0.14, 2.75, -0.06), F(p0 + 0.3, 2.75, -0.06), 'vidrio', 0x52636a);
  const pm = (p0 + 0.3 + p1 - 0.14) / 2;
  for (const u of [p0 + 0.33, pm, p1 - 0.17])
    bloque(F, u - 0.03, u + 0.03, 0.06, 2.75, -0.08, -0.01, 'metal', METAL);
  bloque(F, p0 + 0.3, p1 - 0.14, 2.2, 2.27, -0.08, -0.01, 'metal', METAL);
  for (const s of [-1, 1])
    bloque(F, pm + s * 0.1 - 0.015, pm + s * 0.1 + 0.015, 0.8, 1.6, -0.07, 0.03, 'metal', 0xd0d3d6);

  // ---------- right facade ----------
  const zg = zc + 0.15, ze = 17.6, M = 9;
  caja(8.7, XB, 0, 0.9, zc + 0.12, ZB, 'concreto', BASE);
  caja(8.7, 9.08, 0.9, YB, ze, ZB, 'liso', 0x9da1a7);
  const fd = [0.9, 1.75, 3.0, 4.4, YB];
  for (let i = 0; i < M; i++) {
    const a = zg + (ze - zg) * i / M, b = zg + (ze - zg) * (i + 1) / M;
    for (let j = 0; j < 4; j++)
      pano('der', a, b, fd[j], fd[j + 1], XG, 'vidrio', (i + 2 * j) % 3 ? VID : VID2);
    const w = i % 3 === 0 ? 0.08 : 0.035;
    if (i > 0) caja(8.84, 9.03, 0.9, YB, a - w, a + w, 'metal', METAL);
  }
  for (let j = 1; j < 4; j++) {
    const g = j === 2 ? 0.07 : 0.035;
    caja(8.84, 9.01, fd[j] - g, fd[j] + g, zg, ze, 'metal', METAL);
  }
  caja(8.84, 9.02, YB - 0.08, YB, zg, ze, 'metal', METAL);
  caja(8.84, 9.05, 0.9, 0.97, zg, ze, 'metal', METAL);
  for (let k = 0; k < 3; k++)
    pano('der', 7.2 + k * 1.3, 8.3 + k * 1.3, 0.4, 0.65, XB + 0.01, 'metal', 0x55595d);

  // ---------- raised lettering ----------
  const G = {
    B: [0.6, [[[0,0],[0,1],[0.4,1],[0.55,0.87],[0.55,0.65],[0.42,0.52],[0,0.52]], [[0.42,0.52],[0.6,0.38],[0.6,0.14],[0.44,0],[0,0]]]],
    e: [0.5, [[[0,0.36],[0.5,0.36],[0.5,0.55],[0.36,0.7],[0.14,0.7],[0,0.55],[0,0.15],[0.14,0],[0.46,0]]]],
    l: [0, [[[0,0],[0,1]]]],
    a: [0.48, [[[0.05,0.7],[0.36,0.7],[0.48,0.58],[0.48,0]], [[0.48,0.4],[0.12,0.4],[0,0.28],[0,0.12],[0.12,0],[0.48,0]]]],
    S: [0.56, [[[0.55,0.9],[0.42,1],[0.14,1],[0,0.86],[0,0.66],[0.14,0.54],[0.42,0.46],[0.56,0.34],[0.56,0.14],[0.42,0],[0.12,0],[0,0.1]]]],
    u: [0.48, [[[0,0.7],[0,0.14],[0.12,0],[0.48,0]], [[0.48,0.7],[0.48,0]]]],
    i: [0, [[[0,0],[0,0.68]], [[0,0.9],[0,1]]]],
    z: [0.45, [[[0,0.7],[0.45,0.7],[0,0],[0.45,0]]]],
    A: [0.64, [[[0,0],[0.32,1],[0.64,0]], [[0.12,0.34],[0.52,0.34]]]],
    d: [0.48, [[[0.48,1],[0.48,0],[0.12,0],[0,0.14],[0,0.55],[0.12,0.7],[0.48,0.7]]]],
    D: [0.56, [[[0,0],[0,1],[0.38,1],[0.56,0.8],[0.56,0.2],[0.38,0],[0,0]]]],
    U: [0.56, [[[0,1],[0,0.16],[0.14,0],[0.42,0],[0.56,0.16],[0.56,1]]]],
    C: [0.54, [[[0.54,0.82],[0.4,1],[0.14,1],[0,0.84],[0,0.16],[0.14,0],[0.4,0],[0.54,0.18]]]],
    T: [0.6, [[[0,1],[0.6,1]], [[0.3,1],[0.3,0]]]],
    I: [0, [[[0,0],[0,1]]]]
  };
  const texto = (P, s, u, v, h, esp, o1, col) => {
    const w = 0.085 * h;
    for (const c of s) {
      if (c === ' ') { u += 0.3 * h; continue; }
      const g = G[c];
      for (const linea of g[1]) for (let k = 0; k < linea.length - 1; k++) {
        const ax = u + linea[k][0] * h, ay = v + linea[k][1] * h;
        const bx = u + linea[k + 1][0] * h, by = v + linea[k + 1][1] * h;
        const L = Math.hypot(bx - ax, by - ay), dx = (bx - ax) / L * w, dy = (by - ay) / L * w;
        const e = 0.6;
        prisma(P, [
          [ax - dx * e - dy, ay - dy * e + dx], [ax - dx * e + dy, ay - dy * e - dx],
          [bx + dx * e + dy, by + dy * e - dx], [bx + dx * e - dy, by + dy * e + dx]
        ], -0.01, o1, 'liso', col);
      }
      u += (g[0] + esp) * h;
    }
  };
  texto(F, 'Audi', 0.8, 6.3, 0.58, 0.28, 0.1, 0xc2202b);
  texto(F, 'Bella Suiza', 5.9, 6.22, 0.44, 0.28, 0.1, OSC);

  // ---------- four rings ----------
  const anillos = (P, u0, v0, r, paso, g, o1, n, col) => {
    for (let k = 0; k < 4; k++) for (let i = 0; i < n; i++) {
      const t0 = 2 * Math.PI * i / n, t1 = 2 * Math.PI * (i + 1) / n;
      const pt = (R, t, o) => P(u0 + k * paso + R * Math.cos(t), v0 + R * Math.sin(t), o);
      const q = r - g;
      cuad(pt(q, t0, o1), pt(r, t0, o1), pt(r, t1, o1), pt(q, t1, o1), 'metal', col);
      cuad(pt(r, t0, 0), pt(r, t1, 0), pt(r, t1, o1), pt(r, t0, o1), 'metal', col);
      cuad(pt(q, t0, 0), pt(q, t1, 0), pt(q, t1, o1), pt(q, t0, o1), 'metal', col);
    }
  };
  anillos(D, zc + 1.15, 7.12, 0.68, 1.02, 0.11, 0.09, 24, 0xd3d6d9);
  anillos((u, v, o) => F(u, v, 0.28 + o), pm - 0.27, 3.45, 0.12, 0.18, 0.025, 0.02, 12, 0xe2e4e6);

  // ---------- vertical red banner ----------
  caja(8.93, 9.12, 1.15, 4.3, 15.55, 16.25, 'liso', 0xc9222e);
  texto((u, v, o) => [9.12 + o, 4.08 - u, 15.7 + v], 'DUCATI', 0, 0, 0.4, 0.42, 0.025, 0xf4f1ee);

  // ---------- back ----------
  for (let i = 0; i < 4; i++)
    ventana('fondo', 1.0 + i * 1.9, 2.3 + i * 1.9, 4.0, 5.2, ZB, {vidrio: VID, marco: METAL, nx: 2, saliente: 0.04});
  pano('fondo', 1.2, 4.0, 0, 2.9, ZB + 0.01, 'metal', 0x7f848a);
  for (let k = 1; k < 9; k++)
    pano('fondo', 1.2, 4.0, k * 0.32, k * 0.32 + 0.03, ZB + 0.02, 'metal', 0x5f646a);
  pano('fondo', 6.4, 7.4, 0, 2.2, ZB + 0.01, 'metal', 0x5b6066);

  // ---------- roof equipment, hidden behind the parapet ----------
  for (let k = 0; k < 3; k++) {
    const z = 9.0 + k * 2.6;
    caja(2.0, 3.4, YR - 0.02, 8.42, z, z + 1.2, 'metal', 0xb9bcbd);
    techo(2.2, 3.2, z + 0.15, z + 1.05, 8.43, 'metal', 0x4c5155);
  }
  for (let k = 0; k < 2; k++) {
    const z = 9.2 + k * 3.8;
    caja(5.2, 7.4, YR - 0.02, 8.05, z, z + 2.4, 'metal', METAL);
    techo(5.3, 7.3, z + 0.1, z + 2.3, 8.06, 'vidrio', 0x6f8087);
  }
}
