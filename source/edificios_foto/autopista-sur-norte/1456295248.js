export const medidas = { ancho: 20, fondo: 32.2, alto: 20 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa9adb3, GRISC = 0xc3c6ca, PIEDRA = 0x55565b, AMAR = 0xe6d21f, BLANCO = 0xe9eaec;
  const VID = 0x5d6a72, MARCO = 0xd5d8da, ACERO = 0xb4b8bb, OSC = 0x3a3d42;

  // ---------- helpers ----------
  const cil = (cx, cz, r0, r1, y0, y1, n, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], mat, col);
    }
  };
  // thin beam between two points, as two crossed strips
  const barra = (p, q, g, col) => {
    const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2];
    const h = Math.sqrt(dx * dx + dz * dz);
    let sx = 1, sz = 0;
    if (h > 0.001) { sx = -dz / h; sz = dx / h; }
    const L = Math.sqrt(dx * dx + dy * dy + dz * dz);
    const ux = (dy * sz) / L, uy = (dz * sx - dx * sz) / L, uz = (-dy * sx) / L;
    const k = g / 2;
    const tira = (a, b, c) => cuad(
      [p[0] - a * k, p[1] - b * k, p[2] - c * k], [q[0] - a * k, q[1] - b * k, q[2] - c * k],
      [q[0] + a * k, q[1] + b * k, q[2] + c * k], [p[0] + a * k, p[1] + b * k, p[2] + c * k], 'metal', col);
    tira(sx, 0, sz);
    tira(ux, uy, uz);
  };
  const rejas = (a0, a1, y0, y1, z, n, col) => {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.04) * i / n;
      caja(x, x + 0.04, y0, y1, z - 0.12, z, 'metal', col);
    }
    caja(a0, a1, y0, y0 + 0.05, z - 0.13, z, 'metal', col);
    caja(a0, a1, y1 - 0.05, y1, z - 0.13, z, 'metal', col);
    const m = (y0 + y1) / 2;
    caja(a0, a1, m, m + 0.05, z - 0.13, z, 'metal', col);
  };

  // ---------- main volumes ----------
  caja(0, 10.9, 0, 3.3, 0, 32.2, 'liso', GRIS);
  caja(10.9, 13.7, 0, 3.3, 1, 32.2, 'liso', GRIS);
  caja(13.7, 20, 0, 3.6, 0, 32.2, 'liso', GRIS);
  caja(9.9, 13.7, 3.3, 4.55, 1.2, 9, 'concreto', PIEDRA);
  for (let i = 1; i < 4; i++) pano('frente', 9.9, 13.7, 3.3 + i * 0.31, 3.32 + i * 0.31, 1.19, 'liso', 0x3f4044);
  techo(9.9, 13.7, 1.2, 9, 4.56, 'concreto', 0x77787a);

  // left metal roof: low double pitch
  inclinado(0, 9.9, 3.32, 0.2, 4.0, 10, 'metal', 0xb3b7b9);
  techo(0, 9.9, 10, 11, 4.0, 'metal', 0xb3b7b9);
  inclinado(0, 9.9, 4.0, 11, 3.32, 32, 'metal', 0xa8acae);
  for (const x of [0, 9.9]) cuad([x, 3.29, 0.2], [x, 3.29, 32], [x, 4.0, 11], [x, 4.0, 10], 'liso', GRIS);
  for (let i = 1; i < 20; i++) {
    const x = i * 0.495;
    inclinado(x, x + 0.05, 3.35, 0.2, 4.03, 10, 'metal', 0x8f9496);
  }
  techo(9.9, 13.7, 9, 32.2, 3.32, 'metal', 0xa8acae);
  techo(13.7, 20, 0, 32.2, 3.62, 'concreto', 0x8b8c8c);
  // right volume parapets
  caja(19.8, 20, 3.6, 3.9, 0, 32.2, 'liso', GRISC);
  caja(13.7, 13.9, 3.6, 3.9, 0, 32.2, 'liso', GRISC);
  caja(13.9, 19.8, 3.6, 3.9, 32, 32.2, 'liso', GRISC);
  // raised skylight
  caja(2.4, 3.6, 3.3, 3.95, 1.5, 3, 'metal', 0x8d9294);
  inclinado(2.3, 3.7, 3.95, 1.4, 4.25, 3.1, 'vidrio', 0x9aa5aa);
  cuad([2.3, 3.95, 3.1], [3.7, 3.95, 3.1], [3.7, 4.25, 3.1], [2.3, 4.25, 3.1], 'metal', 0x8d9294);
  // roof equipment and blue water tank
  caja(5.2, 7.2, 3.3, 3.75, 1.2, 2.4, 'metal', 0x74787a);
  caja(8.5, 9.7, 3.3, 4.2, 2.6, 3.8, 'concreto', 0x8a8b8c);
  cil(9.1, 3.2, 0.48, 0.56, 4.18, 5.0, 12, 'liso', 0x2467b5);
  cil(9.1, 3.2, 0.6, 0.12, 5.0, 5.2, 12, 'liso', 0x2f78c8);

  // ---------- left premises ----------
  caja(0, 10.9, 0, 0.32, -0.06, 0, 'concreto', 0x6b6c70);
  caja(0, 0.38, 0, 2.6, -0.3, 0, 'liso', GRISC);
  // barred window
  ventana('frente', 0.5, 2.5, 0.85, 2.45, 0, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  rejas(0.5, 2.5, 0.85, 2.45, 0, 15, 0xe0e2e3);
  // barred door
  ventana('frente', 2.75, 3.45, 0.08, 2.45, -0.06, {vidrio: 0x4a5258, marco: MARCO, ny: 2});
  rejas(2.8, 3.4, 0.1, 2.42, -0.06, 6, 0xe0e2e3);
  // office windows
  const vent = (a0, a1) => {
    ventana('frente', a0, a1, 0.8, 2.45, 0, {vidrio: 0x7b8587, marco: MARCO, nx: 4, ny: 3, grosor: 0.06});
    caja(a0 - 0.04, a1 + 0.04, 0.72, 0.8, -0.12, 0, 'liso', GRISC);
  };
  vent(3.85, 5.45);
  vent(6.42, 7.98);
  vent(8.42, 9.95);
  // stone piers
  caja(5.55, 6.35, 0, 2.6, -0.1, 0, 'concreto', PIEDRA);
  caja(10.05, 10.9, 0, 2.6, -0.1, 0, 'concreto', PIEDRA);
  // recessed glazed entrance
  ventana('frente', 11, 11.95, 0.05, 2.5, 1, {vidrio: 0x3f4a50, marco: ACERO, ny: 2});
  ventana('frente', 11.95, 12.75, 0.05, 2.5, 1, {vidrio: 0x3f4a50, marco: ACERO});
  ventana('frente', 12.75, 13.6, 0.05, 2.5, 1, {vidrio: 0x3f4a50, marco: ACERO, ny: 2});
  caja(12.62, 12.67, 0.9, 1.4, 0.85, 1, 'metal', 0xdddddd);

  // left sign canopy
  caja(0.4, 7.7, 2.6, 3.36, -0.6, 0.2, 'liso', 0xcfd2d6);
  caja(0.4, 7.7, 3.36, 3.42, -0.66, 0.2, 'metal', 0x8e9296);
  caja(0, 0.4, 2.6, 3.36, -0.3, 0.2, 'liso', GRISC);
  const fb = 0xcfd2d6;
  aviso('frente', 1.35, 2.6, 2.86, 3.16, -0.62, 'MTEX NS', {fondo: fb, tinta: 0x35383c});
  pano('frente', 1.96, 2.1, 2.92, 3.1, -0.64, 'liso', 0xb9c34a);
  aviso('frente', 3.2, 3.8, 2.86, 3.16, -0.62, 'KIP', {fondo: fb, tinta: 0x8d9fc0});
  aviso('frente', 5.35, 6.25, 2.86, 3.16, -0.62, 'Primo', {fondo: fb, tinta: 0x4b4e55});
  for (const x of [1.4, 3.0, 4.35, 5.4]) pano('frente', x, x + 0.95, 2.74, 2.78, -0.615, 'liso', 0x8c9098);

  // fan disc on the facade
  const disco = (cx, cy, rx, ry, z, n, col) => {
    for (let i = 0; i < n; i++) {
      const t0 = -1 + 2 * i / n, t1 = -1 + 2 * (i + 1) / n;
      const w0 = Math.sqrt(Math.max(0.01, 1 - t0 * t0)) * rx, w1 = Math.sqrt(Math.max(0.01, 1 - t1 * t1)) * rx;
      cuad([cx - w0, cy + t0 * ry, z], [cx + w0, cy + t0 * ry, z], [cx + w1, cy + t1 * ry, z], [cx - w1, cy + t1 * ry, z], 'liso', col);
    }
  };
  disco(4.8, 3.03, 0.17, 0.17, -0.62, 8, 0x9ba9c6);
  disco(4.8, 3.05, 0.09, 0.09, -0.635, 6, fb);

  // Konica Minolta sign canopy
  caja(7.7, 13.72, 2.5, 3.72, -0.7, 1.2, 'liso', 0xd5dade);
  caja(7.7, 13.72, 3.72, 3.78, -0.74, 1.2, 'metal', 0x9a9ea2);
  cuad([10.7, 2.52, -0.715], [13.7, 2.52, -0.715], [13.7, 3.0, -0.715], [11.5, 2.85, -0.715], 'liso', 0x8fb0bd);
  cuad([10.4, 2.52, -0.72], [10.75, 2.52, -0.72], [12.4, 3.68, -0.72], [12.2, 3.68, -0.72], 'liso', 0xb9cbd3);
  disco(9.5, 3.31, 0.35, 0.32, -0.725, 12, 0x6f9cc4);
  for (let i = 0; i < 4; i++) {
    const y = 3.16 + i * 0.09, w = 0.29 - Math.abs(i - 1.5) * 0.02;
    pano('frente', 9.5 - w, 9.5 + w, y, y + 0.025, -0.74, 'liso', 0xe4edf3);
  }
  aviso('frente', 8.7, 10.45, 2.62, 2.9, -0.725, 'KONICA MINOLTA', {fondo: 0xd5dade, tinta: 0x2f4a6b});
  aviso('frente', 10.95, 12.1, 2.56, 2.74, -0.735, 'Ventas y suministros', {fondo: 0x2c4a5a, tinta: 0xffffff});
  for (let i = 0; i < 3; i++) caja(12.35 + i * 0.42, 12.65 + i * 0.42, 2.95, 3.2 + (i % 2) * 0.1, -0.73, -0.7, 'liso', 0x7d97a5);

  // yellow blade
  caja(8.03, 8.36, 0, 5.0, -1.1, 0.4, 'liso', AMAR);

  // ---------- JAAMSA ----------
  caja(13.7, 13.95, 0, 2.4, -0.1, 0, 'liso', GRISC);
  ventana('frente', 14.0, 14.8, 0.1, 2.35, 0, {vidrio: 0x434c52, marco: MARCO, nx: 2, ny: 2});
  rejas(14.0, 14.8, 0.1, 2.35, 0, 7, 0xeceded);
  ventana('frente', 14.85, 15.8, 0.05, 2.35, 0, {vidrio: 0x57636a, marco: BLANCO, nx: 2, ny: 2});
  rejas(14.85, 15.8, 0.05, 2.35, 0, 6, 0xeceded);
  ventana('frente', 15.85, 16.65, 0.05, 2.35, 0, {vidrio: 0x434c52, marco: BLANCO, nx: 2});
  rejas(15.85, 16.65, 0.05, 2.35, 0, 7, 0xeceded);
  // stone wall with joints
  caja(16.7, 18.75, 0, 2.4, -0.2, 0, 'concreto', PIEDRA);
  for (let i = 1; i < 6; i++) pano('frente', 16.7, 18.75, i * 0.4, i * 0.4 + 0.015, -0.21, 'liso', 0x414247);
  for (let i = 1; i < 4; i++) pano('frente', 16.7 + i * 0.51, 16.715 + i * 0.51, 0, 2.35, -0.21, 'liso', 0x414247);
  ventana('frente', 18.82, 19.45, 0.05, 2.35, 0, {vidrio: OSC, marco: MARCO});
  rejas(18.82, 19.45, 0.05, 2.35, 0, 6, 0xdfe1e2);
  caja(19.5, 20, 0, 3.9, -0.15, 0, 'liso', GRISC);
  // yellow fascia
  caja(13.75, 19.5, 2.35, 3.4, -0.65, 0, 'liso', AMAR);
  pano('frente', 13.75, 19.5, 2.35, 2.41, -0.66, 'liso', 0xb8a518);
  // white sign box
  caja(13.72, 18.45, 3.38, 4.88, -0.6, -0.3, 'liso', BLANCO);
  caja(13.9, 14.05, 3.6, 4.7, -0.3, 0.3, 'metal', 0x808487);
  caja(18.1, 18.25, 3.6, 4.7, -0.3, 0.3, 'metal', 0x808487);
  // red capsule outline
  const capsula = (cx, cy, L, r, g, z, col) => {
    const pts = [], n = 8;
    for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + Math.PI * i / n; pts.push([L, a]); }
    for (let i = 0; i <= n; i++) { const a = Math.PI / 2 + Math.PI * i / n; pts.push([-L, a]); }
    const P = (q, rr) => [cx + q[0] + rr * Math.cos(q[1]), cy + rr * Math.sin(q[1]), z];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      cuad(P(a, r), P(b, r), P(b, r - g), P(a, r - g), 'liso', col);
    }
  };
  capsula(16.12, 4.28, 1.38, 0.5, 0.11, -0.62, 0xc4262e);
  capsula(16.12, 4.28, 1.38, 0.37, 0.025, -0.62, 0x55565a);
  aviso('frente', 14.55, 17.69, 4.02, 4.56, -0.615, 'JAAMSA', {fondo: BLANCO, tinta: 0x17181b});
  pano('frente', 15.4, 16.15, 3.68, 3.86, -0.64, 'liso', 0xf3cf25);
  pano('frente', 15.4, 16.15, 3.58, 3.68, -0.64, 'liso', 0x27408f);
  pano('frente', 15.4, 16.15, 3.48, 3.58, -0.64, 'liso', 0xc4262e);
  aviso('frente', 16.22, 17.5, 3.46, 3.78, -0.63, 'Colombia', {fondo: BLANCO, tinta: 0x222327});
  // sign floodlights
  for (const x of [15.2, 17.3]) {
    caja(x, x + 0.05, 3.4, 3.45, -1.0, -0.55, 'metal', 0x55585b);
    caja(x - 0.1, x + 0.15, 3.38, 3.52, -1.12, -0.98, 'metal', 0x44474a);
  }

  // ---------- back ----------
  for (const x of [1.2, 4.2, 7.2, 11.2, 14.6, 17.4])
    ventana('fondo', x, x + 1.5, 1.1, 2.4, 32.2, {vidrio: VID, marco: MARCO, nx: 3});
  caja(9.3, 10.3, 0, 2.2, 32.12, 32.2, 'metal', 0x7b8084);

  // ---------- rooftop billboard ----------
  const px = 18.5, pz = 4.6;
  caja(px - 0.6, px + 0.6, 3.6, 3.85, pz - 0.6, pz + 0.6, 'concreto', 0x8c8d8e);
  cil(px, pz, 0.42, 0.42, 3.6, 9.6, 14, 'metal', 0xc3c7ca);
  cil(px, pz, 0.5, 0.5, 9.5, 9.75, 14, 'metal', 0xaeb2b5);
  cil(px, pz, 0.36, 0.36, 9.6, 12.6, 14, 'metal', 0xc3c7ca);
  cil(px, pz, 0.45, 0.45, 12.2, 12.6, 14, 'metal', 0x9a9ea1);
  caja(px - 0.12, px + 0.12, 12.4, 19.5, pz - 0.12, pz + 0.12, 'metal', 0x9a9ea1);
  // ladder
  for (const d of [-0.18, 0.18]) caja(px + d - 0.02, px + d + 0.02, 3.6, 12.3, pz + 0.5, pz + 0.54, 'metal', 0x8b8f92);
  for (let i = 0; i < 21; i++) caja(px - 0.18, px + 0.18, 3.9 + i * 0.4, 3.93 + i * 0.4, pz + 0.38, pz + 0.54, 'metal', 0x8b8f92);

  const Y0 = 12.4, Y1 = 20;
  const A0 = [18.2, 1.4], A1 = [15.3, 8.0], B0 = [18.7, 1.4], B1 = [19.75, 8.0];
  const en = (P, Q, t, y, d) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    return [P[0] + dx * t - dz / L * d, y, P[1] + dz * t + dx / L * d];
  };
  // d > 0 is the left side of the P->Q direction
  const placa = (P, Q, t0, t1, y0, y1, d, col) =>
    cuad(en(P, Q, t0, y0, d), en(P, Q, t1, y0, d), en(P, Q, t1, y1, d), en(P, Q, t0, y1, d), 'liso', col);
  // left face: pale artwork with a blue foot
  placa(A0, A1, 0, 1, Y0, Y1, 0, 0xb9c0c5);
  cuad(en(A0, A1, 0, Y0, 0.03), en(A0, A1, 1, Y0, 0.03), en(A0, A1, 1, Y0 + 1.1, 0.03), en(A0, A1, 0, Y0 + 2.1, 0.03), 'liso', 0x7fa3bd);
  cuad(en(A0, A1, 0, Y0 + 2.1, 0.03), en(A0, A1, 1, Y0 + 1.1, 0.03), en(A0, A1, 1, Y0 + 1.7, 0.03), en(A0, A1, 0, Y0 + 3.2, 0.03), 'liso', 0xa5b8c6);
  // right face: blue advertisement
  placa(B0, B1, 0, 1, Y0, Y1, 0, 0x4f7fae);
  placa(B0, B1, 0, 1, Y0, Y0 + 2.2, -0.03, 0x2f64a0);
  placa(B0, B1, 0.18, 0.82, 18.35, 18.75, -0.04, 0xe8eef4);
  placa(B0, B1, 0.28, 0.72, 18.95, 19.1, -0.04, 0xd5e0ea);
  placa(B0, B1, 0.12, 0.88, 17.9, 18.05, -0.04, 0xd5e0ea);
  cuad(en(B0, B1, 0.3, 15.5, -0.04), en(B0, B1, 0.4, 15.1, -0.04), en(B0, B1, 0.72, 16.7, -0.04), en(B0, B1, 0.62, 17.1, -0.04), 'liso', 0xdfe6ec);
  placa(B0, B1, 0.42, 0.82, 13.4, 14.7, -0.04, 0xdde4ea);
  placa(B0, B1, 0.48, 0.76, 14.1, 14.35, -0.05, 0x3a62a0);

  // supporting structure of both faces
  const marco = (P, Q, s) => {
    const N = 6;
    for (const y of [Y0, 14.9, 17.4, Y1 - 0.08]) {
      barra(en(P, Q, 0, y, s * 0.06), en(P, Q, 1, y, s * 0.06), 0.13, 0x85898c);
      const m = en(P, Q, 0.485, y, s * 0.06);
      const yp = Math.min(y, 19.4);
      barra([px, yp, pz], m, 0.14, 0x85898c);
    }
    for (let i = 0; i <= N; i++)
      barra(en(P, Q, i / N, Y0, s * 0.06), en(P, Q, i / N, Y1 - 0.03, s * 0.06), 0.1, 0x85898c);
  };
  marco(A0, A1, -1);
  marco(B0, B1, 1);
  // lattice closing the street-side edge
  for (let i = 0; i < 10; i++) {
    const y = Y0 + i * 0.75, a = i % 2 ? A0 : B0, b = i % 2 ? B0 : A0;
    barra([a[0], y, a[1]], [b[0], y + 0.75, b[1]], 0.07, 0x74787b);
    barra([A0[0], y, A0[1]], [B0[0], y, B0[1]], 0.06, 0x74787b);
  }
  // bottom platform and trusses
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    barra(en(A0, A1, t, Y0, 0), en(B0, B1, t, Y0, 0), 0.1, 0xa3a7a9);
    barra(en(A0, A1, t, Y0, 0), en(A0, A1, t, Y0 - 0.35, 0.75), 0.07, 0xb5b9bb);
  }
  barra(en(A0, A1, 0, Y0 - 0.35, 0.75), en(A0, A1, 1, Y0 - 0.35, 0.75), 0.12, 0xb5b9bb);
  barra([px, 11.2, pz], en(A0, A1, 0.1, Y0, 0), 0.13, 0xa3a7a9);
  barra([px, 11.2, pz], en(A0, A1, 0.9, Y0, 0), 0.13, 0xa3a7a9);
  barra([px, 11.2, pz], en(B0, B1, 0.1, Y0, 0), 0.13, 0xa3a7a9);
  barra([px, 11.2, pz], en(B0, B1, 0.9, Y0, 0), 0.13, 0xa3a7a9);
  // projecting floodlights on the left face
  for (const t of [0.12, 0.5, 0.88]) {
    const q = en(A0, A1, t, Y0 + 0.15, 2.1);
    barra(en(A0, A1, t, Y0, 0), q, 0.06, 0x7b7f82);
    caja(q[0] - 0.16, q[0] + 0.16, q[1] - 0.06, q[1] + 0.2, q[2] - 0.13, q[2] + 0.13, 'metal', 0x4b4e51);
  }
}
