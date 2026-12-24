export const medidas = { ancho: 24.8, fondo: 73.9, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdddb, AZUL = 0x2448a0, NEGRO = 0x24242a, GRIS = 0x8b9296;
  const VID = 0x6f7d84, VIDG = 0x98a0a2, LADR = 0x86604f, AMAR = 0xe0bd3c, MARCO = 0xb9bdbd;

  // ---------- helpers for oblique walls ----------
  const muro = (A, B) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L, P: (u, y, d) => [A[0] + ux * u + uz * d, y, A[1] + uz * u - ux * d] };
  };
  const q = (w, u0, u1, y0, y1, d, m, c) =>
    cuad(w.P(u0, y0, d), w.P(u1, y0, d), w.P(u1, y1, d), w.P(u0, y1, d), m, c);
  const bloque = (w, u0, u1, y0, y1, d0, d1, m, c) => {
    q(w, u0, u1, y0, y1, d1, m, c);
    cuad(w.P(u0, y1, d0), w.P(u1, y1, d0), w.P(u1, y1, d1), w.P(u0, y1, d1), m, c);
    cuad(w.P(u0, y0, d0), w.P(u1, y0, d0), w.P(u1, y0, d1), w.P(u0, y0, d1), m, c);
    cuad(w.P(u0, y0, d0), w.P(u0, y0, d1), w.P(u0, y1, d1), w.P(u0, y1, d0), m, c);
    cuad(w.P(u1, y0, d0), w.P(u1, y0, d1), w.P(u1, y1, d1), w.P(u1, y1, d0), m, c);
  };
  const vent = (w, u0, u1, y0, y1, nx, ny, vid, marco) => {
    const g = 0.07;
    q(w, u0, u1, y0, y1, 0.04, 'vidrio', vid);
    for (let i = 0; i <= nx; i++) {
      const c = u0 + g / 2 + (u1 - u0 - g) * i / nx;
      bloque(w, c - g / 2, c + g / 2, y0, y1, 0, 0.1, 'metal', marco);
    }
    for (let j = 0; j <= ny; j++) {
      const c = y0 + g / 2 + (y1 - y0 - g) * j / ny;
      bloque(w, u0, u1, c - g / 2, c + g / 2, 0, 0.09, 'metal', marco);
    }
  };

  // ---------- block lettering: [xa, xb, y0, xc, xd, y1] ----------
  const t = 0.28, h = 0.18;
  const IZ = [0, t, 0, 0, t, 1], DE = [1 - t, 1, 0, 1 - t, 1, 1];
  const G = {
    O: [IZ, DE, [t, 1 - t, 0, t, 1 - t, h], [t, 1 - t, 1 - h, t, 1 - t, 1]],
    D: [IZ, [1 - t, 1, 0.12, 1 - t, 1, 0.88], [t, 0.85, 0, t, 0.85, h], [t, 0.85, 1 - h, t, 0.85, 1]],
    N: [IZ, DE, [0.5, 0.74, 0, 0.26, 0.5, 1]],
    T: [[0.36, 0.64, 0, 0.36, 0.64, 1 - h], [0, 1, 1 - h, 0, 1, 1]],
    F: [IZ, [t, 1, 1 - h, t, 1, 1], [t, 0.85, 0.42, t, 0.85, 0.6]],
    A: [[0, t, 0, 0.2, 0.5, 1], [1 - t, 1, 0, 0.5, 0.8, 1], [0.25, 0.75, 0.22, 0.28, 0.72, 0.38]],
    M: [[0, 0.24, 0, 0, 0.24, 1], [0.76, 1, 0, 0.76, 1, 1], [0.4, 0.5, 0.3, 0.22, 0.42, 1], [0.5, 0.6, 0.3, 0.58, 0.78, 1]],
    I: [[0.3, 0.7, 0, 0.3, 0.7, 1]],
    L: [IZ, [t, 1, 0, t, 1, h]],
    Y: [[0.36, 0.64, 0, 0.36, 0.64, 0.5], [0.36, 0.55, 0.5, 0, 0.27, 1], [0.45, 0.64, 0.5, 0.73, 1, 1]]
  };
  const trazo = (w, u, y, an, al, s, d, c) =>
    cuad(w.P(u + s[0] * an, y + s[2] * al, d), w.P(u + s[1] * an, y + s[2] * al, d),
         w.P(u + s[4] * an, y + s[5] * al, d), w.P(u + s[3] * an, y + s[5] * al, d), 'liso', c);
  const texto = (w, str, u0, u1, y, al, d) => {
    const paso = (u1 - u0) / str.length;
    for (let i = 0; i < str.length; i++) {
      const g = G[str[i]];
      if (g) for (const s of g) trazo(w, u0 + i * paso, y, paso * 0.8, al, s, d, 0xe6e9ee);
    }
  };
  const diente = (w, u, y, an, al, d) => {
    const c = 0xf0f1ee;
    trazo(w, u, y, an, al, [0.05, 0.95, 0.4, 0, 1, 0.88], d, c);
    trazo(w, u, y, an, al, [0.12, 0.3, 0, 0.05, 0.42, 0.4], d, c);
    trazo(w, u, y, an, al, [0.7, 0.88, 0, 0.58, 0.95, 0.4], d, c);
    trazo(w, u, y, an, al, [0, 0.45, 0.88, 0.1, 0.38, 1], d, c);
    trazo(w, u, y, an, al, [0.55, 1, 0.88, 0.62, 0.9, 1], d, c);
    trazo(w, u, y, an, al, [0.25, 0.38, 0.62, 0.25, 0.38, 0.76], d + 0.015, NEGRO);
    trazo(w, u, y, an, al, [0.62, 0.75, 0.62, 0.62, 0.75, 0.76], d + 0.015, NEGRO);
  };
  const rotulo = (w, u0, u1) => {
    const L = u1 - u0;
    bloque(w, u0, u1, 5.05, 6.35, 0, 0.12, 'liso', AZUL);
    texto(w, 'ODONTO FAMILY', u0 + L * 0.055, u0 + L * 0.655, 5.27, 0.86, 0.145);
    for (let i = 0; i < 4; i++)
      diente(w, u0 + L * (0.7 + i * 0.067), 5.2 + (i % 2) * 0.08, L * 0.058, i === 0 || i === 3 ? 0.75 : 0.95, 0.145);
    trazo(w, u0 + L * 0.965, 5.2, 0.24, 0.24, [0, 1, 0, 0, 1, 1], 0.145, 0xf0f1ee);
  };

  // ---------- FRONT BUILDING: massing ----------
  const F0 = [14.35, 0.91], F1 = [22.78, 6.51], M = [22.04, 20.9], R = [21.2, 37.35];
  const L3 = [7, 37.35], L2 = [0.12, 36.5], L1 = [0.85, 30.6], L0 = [6.6, 20.95];
  const H = 7.4, YT = 6.9;
  const fr = muro(F0, F1), de = muro(F1, R);
  const contorno = [F0, F1, R, L3, L2, L1, L0];
  for (let i = 0; i < contorno.length; i++) {
    const w = muro(contorno[i], contorno[(i + 1) % contorno.length]);
    q(w, 0, w.L, 0, H, 0, 'liso', BLANCO);
    bloque(w, 0, w.L, H - 0.06, H + 0.04, -0.2, 0.02, 'concreto', 0xb9bab6);
    q(w, 0.1, w.L - 0.1, YT, H - 0.06, -0.18, 'concreto', 0xb4b5b1);
  }
  const tapa = (a, b, c, d, y, m, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], m, col);
  tapa(F0, F1, M, L0, YT, 'concreto', 0x8d8e8b);
  tapa(L0, M, R, L3, YT, 'concreto', 0x8d8e8b);
  tapa(L0, L1, L2, L3, YT, 'concreto', 0x8d8e8b);

  // raised white box on the corner
  {
    const a = fr.P(8.35, 0, 0.03), c = de.P(3.4, 0, 0.03), b = [F1[0] + 0.03, 0, F1[1] - 0.015];
    const e = [a[0] + c[0] - b[0], 0, a[2] + c[2] - b[2]];
    const v = [a, b, c, e];
    for (let i = 0; i < 4; i++) {
      const p = v[i], r = v[(i + 1) % 4];
      cuad([p[0], 6.8, p[2]], [r[0], 6.8, r[2]], [r[0], 7.9, r[2]], [p[0], 7.9, p[2]], 'liso', 0xe2e3e1);
    }
    cuad([a[0], 7.9, a[2]], [b[0], 7.9, b[2]], [c[0], 7.9, c[2]], [e[0], 7.9, e[2]], 'concreto', 0xa9aaa6);
  }
  // parapet panel joints
  for (let i = 1; i < 5; i++) q(fr, i * 1.7, i * 1.7 + 0.025, 6.36, 7.33, 0.015, 'liso', 0xb0b2b1);
  for (let i = 3; i < 15; i++) q(de, i * 2, i * 2 + 0.025, 6.36, 7.33, 0.015, 'liso', 0xb0b2b1);

  // ---------- MAIN FACADE ----------
  const W = fr.L;
  q(fr, 0, W, 0, 1.2, 0.02, 'ladrillo', LADR);
  // left bay: white panels below, two grey panes above
  bloque(fr, 0.1, 2.55, 0.9, 3.78, 0, 0.07, 'liso', 0xe6e7e6);
  bloque(fr, 2.59, 3.86, 0.9, 3.78, 0, 0.07, 'liso', 0xdfe1e1);
  vent(fr, 0.3, 2.05, 3.82, 5.03, 1, 1, VIDG, GRIS);
  vent(fr, 2.05, 3.86, 3.82, 5.03, 1, 1, VIDG, GRIS);
  // black column
  bloque(fr, 3.88, 4.32, 1.2, 5.05, 0, 0.16, 'liso', NEGRO);
  // entrance and shopfront
  vent(fr, 4.34, 5.72, 1.2, 3.8, 2, 1, 0x4c5450, 0x55524a);
  bloque(fr, 4.98, 5.04, 2.0, 2.7, 0.08, 0.16, 'metal', 0xd0d2d2);
  bloque(fr, 4.55, 5.55, 3.3, 3.62, 0.03, 0.08, 'liso', 0x2a2a30);
  vent(fr, 5.72, 8.7, 1.2, 3.8, 2, 1, VID, MARCO);
  q(fr, 5.8, 8.62, 2.45, 2.7, 0.06, 'liso', 0x3f6fb4);
  for (let i = 0; i < 17; i++)
    q(fr, 5.95 + i * 0.16, 5.975 + i * 0.16, 1.27, 3.72, 0.075, 'metal', 0xd5d8d8);
  vent(fr, 4.34, 5.72, 3.82, 5.03, 1, 1, VIDG, MARCO);
  vent(fr, 5.72, 8.7, 3.82, 5.03, 1, 1, VIDG, MARCO);
  rotulo(fr, 0.08, 8.68);

  // black granite corner, both faces
  bloque(fr, 8.7, W, 1.0, 6.35, 0, 0.06, 'liso', NEGRO);
  bloque(de, 0, 1.4, 1.0, 6.35, 0, 0.06, 'liso', NEGRO);
  for (let j = 1; j < 5; j++) {
    q(fr, 8.72, W, 1 + j * 1.07, 1.02 + j * 1.07, 0.07, 'liso', 0x4a4a50);
    q(de, 0, 1.38, 1 + j * 1.07, 1.02 + j * 1.07, 0.07, 'liso', 0x4a4a50);
  }
  // poster
  bloque(fr, 9.1, 9.7, 2.3, 3.6, 0.05, 0.1, 'liso', 0x2b3560);
  q(fr, 9.15, 9.65, 2.35, 2.7, 0.115, 'liso', 0xd8b63a);
  q(fr, 9.15, 9.65, 3.3, 3.53, 0.115, 'liso', 0xd8b63a);
  q(fr, 9.27, 9.53, 2.75, 3.22, 0.115, 'liso', 0xb9b2a8);

  // entrance steps
  for (let i = 0; i < 6; i++)
    bloque(fr, 2.0, 9.0, i * 0.2, (i + 1) * 0.2, 0, 0.84 - i * 0.135, 'ladrillo', i % 2 ? 0x8d6655 : 0x7d5848);
  // sloping dark cheek wall at the right of the steps
  for (const u of [9.0, 9.2])
    cuad(fr.P(u, 0, 0), fr.P(u, 0, 0.86), fr.P(u, 0.35, 0.86), fr.P(u, 1.45, 0), 'liso', 0x3a3a3e);
  cuad(fr.P(9.0, 0.35, 0.86), fr.P(9.2, 0.35, 0.86), fr.P(9.2, 1.45, 0), fr.P(9.0, 1.45, 0), 'liso', 0x55555a);
  q(fr, 9.0, 9.2, 0, 0.35, 0.86, 'liso', 0x3a3a3e);

  // ---------- BLUE CANOPY wrapping the corner ----------
  {
    const D = 0.85, y0 = 6.35, y1 = 6.8, fin = 15;
    const a = (y, d) => fr.P(3.75, y, d);
    const b = (y, d) => [F1[0] + 1.027 * d, y, F1[1] - 0.518 * d];
    const c = (y, d) => de.P(fin, y, d);
    const SOF = 0xc9cccd, TEJ = 0x46504a;
    cuad(a(y0, D), b(y0, D), b(y1, D), a(y1, D), 'liso', AZUL);
    cuad(b(y0, D), c(y0, D), c(y1, D), b(y1, D), 'liso', AZUL);
    cuad(a(y0, 0), b(y0, 0), b(y0, D), a(y0, D), 'liso', SOF);
    cuad(b(y0, 0), c(y0, 0), c(y0, D), b(y0, D), 'liso', SOF);
    cuad(a(y1 + 0.12, 0), b(y1 + 0.12, 0), b(y1, D), a(y1, D), 'liso', TEJ);
    cuad(b(y1 + 0.12, 0), c(y1 + 0.12, 0), c(y1, D), b(y1, D), 'liso', TEJ);
    cuad(a(y0, 0), a(y0, D), a(y1, D), a(y1 + 0.12, 0), 'liso', AZUL);
    cuad(c(y0, 0), c(y0, D), c(y1, D), c(y1 + 0.12, 0), 'liso', AZUL);
    // dark drip edge
    cuad(a(y1 - 0.07, D + 0.015), b(y1 - 0.07, D + 0.015), b(y1, D + 0.015), a(y1, D + 0.015), 'liso', 0x2c3440);
    cuad(b(y1 - 0.07, D + 0.015), c(y1 - 0.07, D + 0.015), c(y1, D + 0.015), b(y1, D + 0.015), 'liso', 0x2c3440);
  }

  // ---------- RIGHT SIDE FACADE (side street) ----------
  q(de, 0, 15, 0, 1.2, 0.02, 'ladrillo', LADR);
  q(de, 15, de.L, 0, 0.9, 0.02, 'concreto', 0x8f8f8c);
  rotulo(de, 1.45, 10.05);
  bloque(de, 10.05, 14.9, 5.05, 6.35, 0, 0.12, 'liso', AZUL);
  for (let i = 0; i < 4; i++) {
    const u0 = 1.45 + i * 3.4, u1 = u0 + 3.1;
    vent(de, u0, u1, 1.2, 3.8, 2, 1, VID, MARCO);
    vent(de, u0, u1, 3.82, 5.03, 2, 1, VIDG, MARCO);
    q(de, u0 + 0.08, u1 - 0.08, 2.75, 2.98, 0.06, 'liso', 0x3f6fb4);
    for (let k = 1; k < 14; k++)
      q(de, u0 + k * 0.22, u0 + k * 0.22 + 0.025, 1.27, 2.72, 0.075, 'metal', 0xc3c8ca);
    bloque(de, u1, u1 + 0.3, 1.2, 5.05, 0, 0.13, 'liso', i === 3 ? BLANCO : NEGRO);
  }
  // planter at the foot of the wall
  bloque(de, 1.6, 11, 0, 0.7, 0, 0.82, 'concreto', 0x77736c);
  bloque(de, 1.75, 10.85, 0.66, 0.78, 0, 0.7, 'liso', 0x4c5a35);
  // plainer rear stretch
  for (let i = 0; i < 4; i++) vent(de, 16.2 + i * 3.7, 18.6 + i * 3.7, 3.7, 5.0, 3, 1, VIDG, GRIS);
  bloque(de, 20.1, 21.3, 0, 2.5, 0, 0.06, 'metal', 0x4b5157);
  bloque(de, 15, de.L, 5.5, 5.62, 0, 0.06, 'liso', AZUL);

  // roof equipment
  caja(12.5, 14.3, YT, 7.7, 19, 20.6, 'metal', 0xa2a6a7);
  caja(9.5, 11.5, YT, 7.85, 29, 31, 'concreto', 0xc3c3be);
  techo(15, 18, 24, 27, YT + 0.03, 'vidrio', 0x8c999e);

  // ---------- REAR BUILDING (yellow fascia) ----------
  const HB = 5.2;
  const B0 = [21.2, 37.35], B1 = [21.2, 59.5], B2 = [24.7, 59.5], B3 = [23.8, 73.75];
  const B4 = [18.35, 73.2], B5 = [18.7, 64.3], B6 = [8.7, 63.1], B7 = [5.95, 57.9], B8 = [7, 37.4];
  const cb = [B0, B1, B2, B3, B4, B5, B6, B7, B8];
  for (let i = 0; i < 8; i++) {
    const w = muro(cb[i], cb[i + 1]);
    q(w, 0, w.L, 0, HB + 0.3, 0, i < 3 ? 'liso' : 'concreto', i < 3 ? 0xd6d6cf : 0xaeb0ad);
    bloque(w, 0, w.L, HB + 0.24, HB + 0.34, -0.18, 0.02, 'concreto', 0xa5a6a2);
  }
  tapa(B8, B0, B1, B7, HB, 'concreto', 0x8a8b89);
  tapa(B7, B1, B5, B6, HB, 'concreto', 0x8a8b89);
  tapa(B1, B2, B3, B4, HB, 'metal', 0x9a9fa1);
  tapa([(B1[0] + B4[0]) / 2, (B1[1] + B4[1]) / 2], B4, B5, B1, HB, 'concreto', 0x8a8b89);

  // three light metal gables
  for (let i = 0; i < 3; i++) {
    const z0 = 38.2 + i * 6.3, z1 = z0 + 6.3, zm = z0 + 3.15, x0 = 7.3, x1 = 20.7, yb = 5.5, yc = 6.9;
    inclinado(x0, x1, yb, z0, yc, zm, 'metal', 0xb4b9bb);
    inclinado(x0, x1, yc, zm, yb, z1, 'metal', 0xa7adaf);
    for (const x of [x0, x1]) {
      cuad([x, yb, zm], [x, yb, z0], [x, yc, zm], [x, yb, z1], 'liso', 0xd3d6d6);
      cuad([x, HB, z0], [x, HB, z1], [x, yb, z1], [x, yb, z0], 'liso', 0xd3d6d6);
    }
  }
  pano('frente', 7.3, 20.7, HB, 5.5, 38.2, 'liso', 0xd3d6d6);
  pano('fondo', 7.3, 20.7, HB, 5.5, 57.1, 'liso', 0xd3d6d6);

  // projecting yellow eave
  caja(21.1, 22.1, 4.15, 4.75, 37.6, 59.3, 'liso', AMAR);
  caja(21.1, 22.0, 4.05, 4.15, 37.65, 59.25, 'liso', 0xe4e4df);
  // stone wall, green gates and shop windows
  caja(21.15, 21.28, 0, 2.9, 37.8, 43.2, 'concreto', 0xa49c86);
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 4; j++)
      pano('der', 37.9 + i * 0.88, 38.68 + i * 0.88, 0.1 + j * 0.7, 0.72 + j * 0.7, 21.3, 'concreto',
        [0xb3aa92, 0x978f7c, 0xa9a48f][(i * 2 + j) % 3]);
  ventana('der', 38, 43, 3.05, 3.95, 21.2, { vidrio: VID, marco: 0x2f6b4a, nx: 5 });
  for (let i = 0; i < 2; i++) {
    const z = 43.8 + i * 8;
    caja(21.15, 21.27, 0, 3.3, z, z + 3.2, 'metal', 0x2f7350);
    for (let k = 1; k < 9; k++)
      pano('der', z + 0.1, z + 3.1, k * 0.36, k * 0.36 + 0.04, 21.29, 'metal', 0x205339);
    ventana('der', z + 3.7, z + 7.3, 0.9, 3.4, 21.2, { vidrio: VID, marco: 0x2f6b4a, nx: 3, ny: 2 });
  }
  for (let i = 0; i < 6; i++)
    caja(21.15, 21.33, 0, 4.1, 37.5 + i * 4.28, 37.72 + i * 4.28, 'liso', 0xe4e4df);

  // tail of the lot
  const co = muro(B2, B3);
  q(co, 0, co.L, 0, 0.8, 0.02, 'concreto', 0x85867f);
  bloque(co, 0, co.L, 4.2, 4.7, 0, 0.04, 'liso', AMAR);
  for (let i = 0; i < 4; i++) {
    const u = 0.6 + i * 3.4;
    if (i === 1) q(co, u, u + 2.7, 0, 3.2, 0.03, 'metal', 0x6f7679);
    else {
      q(co, u, u + 2.6, 1.3, 3.3, 0.03, 'vidrio', VID);
      for (let k = 0; k < 4; k++) q(co, u + k * 0.845, u + k * 0.845 + 0.065, 1.3, 3.3, 0.045, 'metal', MARCO);
      q(co, u, u + 2.6, 3.24, 3.3, 0.045, 'metal', MARCO);
      q(co, u, u + 2.6, 1.3, 1.36, 0.045, 'metal', MARCO);
    }
  }
  // modest rear openings
  const at = muro(B3, B4);
  vent(at, 0.8, 2.2, 2.2, 3.5, 2, 1, VID, GRIS);
  vent(at, 3.2, 4.6, 2.2, 3.5, 2, 1, VID, GRIS);
  const at2 = muro(B5, B6);
  for (let i = 0; i < 3; i++) vent(at2, 1 + i * 3, 2.6 + i * 3, 2.2, 3.5, 2, 1, VID, GRIS);
}
