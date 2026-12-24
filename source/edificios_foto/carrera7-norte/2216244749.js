export const medidas = { ancho: 8.8, fondo: 11.9, alto: 5.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x3f7f45, VERDE_CLARO = 0x4b9a58, BLANCO = 0xe6e1d3, CREMA = 0xbfa36c;
  const GRIS = 0xa59d91, LADRILLO = 0xa0654a, MADERA = 0x4a3b2e, LAMINA = 0xc9cac6, OXIDO = 0x857f76;
  const lim = (v, a, b) => Math.max(a, Math.min(b, v));

  // local frame on an oblique wall: u along it, d outwards
  const marco = (ox, oz, tx, tz, nx, nz) => {
    const P = (u, y, d) => [lim(ox + tx * u + nx * d, 0, 8.8), y, Math.min(11.9, oz + tz * u + nz * d)];
    const box = (u0, u1, y0, y1, d0, d1, m, c) => {
      cuad(P(u0, y0, d1), P(u1, y0, d1), P(u1, y1, d1), P(u0, y1, d1), m, c);
      cuad(P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0), m, c);
      cuad(P(u1, y0, d1), P(u1, y0, d0), P(u1, y1, d0), P(u1, y1, d1), m, c);
      cuad(P(u0, y1, d1), P(u1, y1, d1), P(u1, y1, d0), P(u0, y1, d0), m, c);
      cuad(P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1), m, c);
    };
    const face = (u0, u1, y0, y1, d, m, c) =>
      cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), m, c);
    const win = (u0, u1, y0, y1, d, vid, col, divs, ny) => {
      face(u0, u1, y0, y1, d + 0.015, 'vidrio', vid);
      const g = 0.06;
      box(u0, u1, y0, y0 + g, d, d + 0.05, 'liso', col);
      box(u0, u1, y1 - g, y1, d, d + 0.05, 'liso', col);
      box(u0, u0 + g, y0, y1, d, d + 0.05, 'liso', col);
      box(u1 - g, u1, y0, y1, d, d + 0.05, 'liso', col);
      for (const f of divs) {
        const u = u0 + (u1 - u0) * f;
        box(u - 0.025, u + 0.025, y0, y1, d, d + 0.045, 'liso', col);
      }
      for (let j = 1; j < ny; j++) {
        const y = y0 + (y1 - y0) * j / ny;
        box(u0, u1, y - 0.01, y + 0.01, d, d + 0.035, 'liso', col);
      }
    };
    return { P, box, face, win };
  };
  const F = marco(2.3, 0.8, 0.9925, -0.1222, -0.1222, -0.9925);
  const S = marco(2.3, 0.8, -0.2029, 0.9792, -0.9792, -0.2029);
  const B = marco(8.8, 11.7, -1, 0.0057, 0.0057, 1);
  const L = 6.549;
  const XL = z => 2.3 * (11.9 - z) / 11.1;

  // four-sided prism, points: front-left, front-right, back-right, back-left
  const prisma = (p, y0, y1, cols, mats) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mats[i], cols[i]);
    }
    for (const y of [y0, y1])
      cuad([p[0][0], y, p[0][1]], [p[1][0], y, p[1][1]], [p[2][0], y, p[2][1]], [p[3][0], y, p[3][1]], 'concreto', 0x8f8a80);
  };
  const BR = [8.8, 11.7], BL = [XL(11.75), 11.75];
  const mats = ['concreto', 'concreto', 'concreto', 'concreto'];

  // ===== Massing =====
  prisma([[2.15, 1.523], [8.8, 0.705], BR, BL], 0, 2.05, [VERDE_CLARO, GRIS, GRIS, GRIS], mats);
  prisma([[2.3, 0.8], [8.8, 0], BR, BL], 2.05, 4.18, [VERDE, GRIS, GRIS, GRIS], mats);
  const ZR = 3.6;
  prisma([[XL(ZR), ZR], [8.8, ZR], BR, BL], 4.18, 4.8, [LADRILLO, LADRILLO, LADRILLO, LADRILLO],
    ['ladrillo', 'ladrillo', 'ladrillo', 'ladrillo']);
  cuad([2.3, 4.18, 0.8], [2.3, 4.23, 0.8], [XL(ZR), 4.8, ZR], [XL(ZR), 4.18, ZR], 'ladrillo', LADRILLO);
  cuad([8.8, 4.18, 0], [8.8, 4.21, 0], [8.8, 4.8, ZR], [8.8, 4.18, ZR], 'ladrillo', LADRILLO);

  // ===== Upper floor =====
  F.box(0, L, 2.03, 2.16, 0, 0.025, 'concreto', VERDE_CLARO);
  F.box(0, 0.12, 2.05, 4.16, 0, 0.03, 'concreto', 0xc9c2b2);
  F.win(1.03, 2.27, 2.95, 4.0, 0, 0xb52f3c, CREMA, [0.33], 1);
  for (const u of [1.24, 1.63, 1.83, 2.03]) F.box(u - 0.01, u + 0.01, 2.95, 4.0, 0, 0.035, 'liso', CREMA);
  F.box(1.03, 2.27, 3.46, 3.48, 0, 0.035, 'liso', CREMA);
  F.win(3.45, 5.3, 2.97, 4.04, 0, 0x4f8fa8, CREMA, [0.22, 0.48, 0.73], 1);
  for (const u of [3.66, 4.1, 4.57, 5.05]) F.box(u - 0.01, u + 0.01, 2.97, 4.04, 0, 0.035, 'liso', CREMA);
  F.box(3.45, 5.3, 3.5, 3.52, 0, 0.035, 'liso', CREMA);
  // worn sill and paint drips
  F.box(3.47, 4.35, 2.88, 2.97, 0, 0.03, 'concreto', 0xb9b8a4);
  [[3.58, 0.3], [3.82, 0.8], [3.9, 0.55], [4.08, 0.4], [4.22, 0.75], [4.36, 0.85]].forEach(([u, h]) =>
    F.face(u, u + 0.025, 2.9 - h, 2.9, 0.012, 'liso', 0xc3cdb9));
  // signs
  F.box(2.66, 3.24, 2.3, 2.74, 0, 0.05, 'liso', BLANCO);
  aviso('frente', 2.3 + 0.9925 * 2.67, 2.3 + 0.9925 * 3.23, 2.31, 2.73, 0.36, 'SE RESTAURAN MUEBLES', { fondo: 0xe6e1d3, tinta: 0x3a3230 });
  F.box(2.82, 3.02, 3.2, 3.34, 0, 0.03, 'liso', 0xb7b5a2);

  // timber brackets carrying the eave
  const riostra = (u, du) => {
    const w = 0.035;
    for (const k of [-w, w])
      cuad(F.P(u + k, 3.1, 0), F.P(u + k, 3.22, 0), F.P(u + du + k, 4.12, 0.55), F.P(u + du + k, 4.0, 0.55), 'liso', MADERA);
    cuad(F.P(u - w, 3.1, 0), F.P(u + w, 3.1, 0), F.P(u + du + w, 4.0, 0.55), F.P(u + du - w, 4.0, 0.55), 'liso', MADERA);
    F.box(u - w, u + w, 3.05, 4.1, 0, 0.06, 'liso', MADERA);
  };
  riostra(0.38, 0); riostra(2.42, 0); riostra(3.3, 0); riostra(5.5, 0.3); riostra(6.42, 0);
  F.box(0, L, 4.02, 4.09, 0.48, 0.55, 'liso', MADERA);

  // ===== Ground floor, recessed under the overhang =====
  const g = -0.7;
  F.box(0, 0.24, 0, 2.05, g - 0.05, 0, 'concreto', VERDE);
  F.box(0, 0.1, 0, 2.05, 0, 0.03, 'concreto', 0xc9c2b2);
  // garage gate
  F.box(0.34, 2.46, 0, 2.03, g, g + 0.02, 'liso', 0x2c2927);
  F.box(0.6, 1.47, 0.04, 1.95, g, g + 0.06, 'metal', 0x655b55);
  for (let i = 0; i <= 5; i++) {
    const u = 0.6 + i * 0.166;
    F.box(u, u + 0.03, 0.04, 1.95, g, g + 0.085, 'metal', 0x4a423e);
  }
  for (const y of [0.45, 0.9, 1.35, 1.8]) F.box(0.6, 1.47, y, y + 0.035, g, g + 0.08, 'metal', 0x4a423e);
  F.box(1.49, 2.42, 0.04, 1.58, g, g + 0.06, 'metal', 0xe0dbd0);
  for (let i = 1; i < 5; i++) F.box(1.49 + i * 0.186, 1.51 + i * 0.186, 0.04, 1.58, g, g + 0.075, 'metal', 0xc4beb2);
  // scrolled transom
  F.box(1.49, 2.42, 1.58, 1.62, g, g + 0.08, 'metal', 0xbdb7aa);
  F.box(1.49, 2.42, 1.93, 1.97, g, g + 0.08, 'metal', 0xbdb7aa);
  for (let k = 0; k < 4; k++) {
    const cu = 1.61 + k * 0.23, cy = 1.775;
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
      cuad(F.P(cu + 0.115 * Math.cos(a), cy + 0.15 * Math.sin(a), g + 0.05), F.P(cu + 0.115 * Math.cos(b), cy + 0.15 * Math.sin(b), g + 0.05),
        F.P(cu + 0.085 * Math.cos(b), cy + 0.12 * Math.sin(b), g + 0.05), F.P(cu + 0.085 * Math.cos(a), cy + 0.12 * Math.sin(a), g + 0.05), 'metal', 0xbdb7aa);
    }
    F.box(cu - 0.01, cu + 0.01, 1.6, 1.95, g, g + 0.05, 'metal', 0xbdb7aa);
  }
  // meter box and worn plinth
  F.box(2.64, 2.88, 1.62, 1.97, g, g + 0.1, 'liso', 0xd8d3c4);
  F.face(2.69, 2.83, 1.74, 1.9, g + 0.105, 'liso', 0x4b4a48);
  F.box(2.5, 3.4, 0, 0.24, g, g + 0.025, 'concreto', 0x9c6f5c);
  // entrance door
  F.box(3.46, 3.6, 0, 2.05, g, g + 0.07, 'liso', BLANCO);
  F.box(4.44, 4.78, 0, 2.05, g, g + 0.07, 'liso', BLANCO);
  F.box(3.6, 4.44, 0.04, 1.97, g, g + 0.03, 'metal', 0xd9d0b8);
  for (let i = 1; i < 6; i++) F.box(3.6 + i * 0.14, 3.615 + i * 0.14, 0.04, 1.97, g, g + 0.045, 'metal', 0xb8ae96);
  F.box(3.6, 4.44, 1.42, 1.45, g, g + 0.05, 'metal', 0xb8ae96);
  F.box(4.32, 4.38, 0.95, 1.07, g, g + 0.08, 'metal', 0x55504a);
  // lattice window
  const l0 = 4.9, l1 = 6.34, b0 = 0.5, b1 = 1.5;
  F.face(l0, l1, b0, b1, g + 0.012, 'vidrio', 0x5a4038);
  F.box(l0, l1, b0, b0 + 0.05, g, g + 0.07, 'liso', BLANCO);
  F.box(l0, l1, b1 - 0.05, b1, g, g + 0.07, 'liso', BLANCO);
  F.box(l0, l0 + 0.05, b0, b1, g, g + 0.07, 'liso', BLANCO);
  F.box(l1 - 0.05, l1, b0, b1, g, g + 0.07, 'liso', BLANCO);
  const H = b1 - b0, W = l1 - l0, t = 0.02;
  for (let c = -H + 0.12; c < W - 0.05; c += 0.2) {
    const a = Math.max(0, c), b = Math.min(W, c + H);
    if (b - a < 0.06) continue;
    for (const m of [0, 1]) {
      const q = (v, o) => F.P(m ? l1 - v : l0 + v, lim(b0 + (v - c) + o, b0, b1), g + 0.04 + m * 0.012);
      cuad(q(a, -t), q(b, -t), q(b, t), q(a, t), 'liso', 0xe2d6c8);
    }
  }
  // posts under the overhang
  for (const u of [3.02, 6.2]) F.box(u, u + 0.18, 0, 2.06, -0.2, -0.02, 'concreto', BLANCO);

  // ===== Left side wall: green front part, bare masonry behind =====
  S.box(0.75, 2.5, 0, 2.05, 0, 0.02, 'concreto', VERDE);
  S.box(0, 2.5, 2.05, 4.18, 0, 0.02, 'concreto', VERDE);
  S.box(1.0, 2.2, 0.3, 1.6, 0.02, 0.04, 'liso', BLANCO);
  S.face(1.08, 2.12, 0.75, 1.52, 0.045, 'vidrio', 0x4d5653);
  for (let i = 0; i <= 8; i++) S.box(1.08 + i * 0.128, 1.1 + i * 0.128, 0.75, 1.52, 0.02, 0.065, 'metal', BLANCO);
  S.box(2.5, 11.0, 3.75, 4.18, 0, 0.02, 'ladrillo', LADRILLO);
  S.box(2.5, 4.3, 2.9, 3.75, 0, 0.02, 'ladrillo', 0x96705c);
  S.box(5.6, 5.85, 0, 3.75, 0, 0.02, 'concreto', 0xb4aea3);
  S.win(7.7, 8.5, 2.75, 3.5, 0, 0x4a5358, 0x77706a, [0.33, 0.67], 2);

  // ===== Back =====
  B.win(1.2, 2.6, 2.95, 3.95, 0, 0x5b6b72, 0xc9c2b2, [0.5], 1);
  B.win(5.4, 6.8, 2.95, 3.95, 0, 0x5b6b72, 0xc9c2b2, [0.5], 1);
  B.win(5.4, 6.8, 0.95, 1.85, 0, 0x5b6b72, 0xc9c2b2, [0.5], 1);
  B.box(1.4, 2.3, 0, 2.0, 0, 0.05, 'metal', 0x8c867b);

  // ===== Corrugated front roof with its wavy eave =====
  const n = 88;
  const f0 = F.P(-0.04, 0, 0.65), f1 = F.P(L, 0, 0.65), xr = XL(ZR);
  const borde = (i, back) => {
    const k = i / n, w = (i % 2 ? 0.035 : -0.02);
    return back ? [xr + (8.8 - xr) * k, 4.83 + w, ZR + 0.05]
      : [f0[0] + (f1[0] - f0[0]) * k, 4.12 + w, f0[2] + (f1[2] - f0[2]) * k];
  };
  for (let i = 0; i < n; i++)
    cuad(borde(i, 0), borde(i + 1, 0), borde(i + 1, 1), borde(i, 1), 'metal', i % 2 ? LAMINA : 0xb4b5b1);
  // loose bricks and tiles holding the sheets down
  for (let i = 0; i < 12; i++) {
    const x = 2.0 + i * 0.56;
    caja(x, x + 0.3 + (i % 3) * 0.07, 4.76, 4.92 + (i % 2) * 0.04, ZR - 0.05, ZR + 0.16, 'ladrillo', i % 3 ? 0xa8745c : 0xc2b3a3);
  }

  // ===== Low gabled metal shed roof behind =====
  const zs = 3.95, ze = 11.65, xs = XL(zs), xe = XL(ze), rx = 4.9, rb = 4.4, yl = 4.98, yr = 5.1, yc = 5.62;
  cuad([xs, yl, zs], [rx, yc, zs], [rb, yc, ze], [xe, yl, ze], 'metal', OXIDO);
  cuad([rx, yc, zs], [8.8, yr, zs], [8.8, yr, ze], [rb, yc, ze], 'metal', 0x918b82);
  cuad([xs, 4.78, zs], [xs, yl, zs], [xe, yl, ze], [xe, 4.78, ze], 'metal', 0x6b665f);
  cuad([8.8, 4.78, zs], [8.8, yr, zs], [8.8, yr, ze], [8.8, 4.78, ze], 'metal', 0x6b665f);
  for (const [z, a, r] of [[zs + 0.15, XL(zs + 0.15), rx], [ze - 0.05, XL(ze - 0.05), rb]]) {
    cuad([a, 4.78, z], [r, 4.78, z], [r, yc - 0.01, z], [a, yl - 0.01, z], 'metal', 0x5d5953);
    cuad([r, 4.78, z], [8.8, 4.78, z], [8.8, yr - 0.01, z], [r, yc - 0.01, z], 'metal', 0x5d5953);
  }
  // edge beams, truss posts and sheet joints
  cuad([xs, yl - 0.09, zs], [rx, yc - 0.09, zs], [rx, yc + 0.01, zs], [xs, yl + 0.01, zs], 'metal', 0x4c4843);
  cuad([rx, yc - 0.09, zs], [8.8, yr - 0.09, zs], [8.8, yr + 0.01, zs], [rx, yc + 0.01, zs], 'metal', 0x4c4843);
  for (const x of [2.4, 3.6, 4.87, 6.2, 7.5]) {
    const y = x < rx ? yl + (yc - yl) * (x - xs) / (rx - xs) : yc + (yr - yc) * (x - rx) / (8.8 - rx);
    caja(x, x + 0.06, 4.78, y - 0.03, zs + 0.04, zs + 0.16, 'metal', 0x4c4843);
  }
  for (let i = 1; i < 8; i++) {
    const k = i / 8, z = zs + (ze - zs) * k, r = rx + (rb - rx) * k, a = xs + (xe - xs) * k;
    cuad([a, yl + 0.012, z], [r, yc + 0.012, z], [r, yc + 0.012, z + 0.05], [a, yl + 0.012, z + 0.05], 'metal', 0x68635c);
    cuad([r, yc + 0.012, z], [8.8, yr + 0.012, z], [8.8, yr + 0.012, z + 0.05], [r, yc + 0.012, z + 0.05], 'metal', 0x736e66);
  }
}
