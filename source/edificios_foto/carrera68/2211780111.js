export const medidas = { ancho: 18.1, fondo: 27.7, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x302926, NARANJA = 0xa9694a, ROJO = 0x9a4b3b, ROJO2 = 0x7f3c30;
  const TINTA = 0x17191c, AZUL = 0x5da3bd, TURQ = 0x79aaa2, CREMA = 0xc9b57c;
  const H = 3.6, G = 0.2, INS = 0.06;

  // Oblique perimeter wall; travels with the lot interior on the +normal side
  function muro(a, b, h, mat, col) {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
    const ux = dx / L, uz = dz / L, nx = -uz, nz = ux;
    const P = (u, y, o) => [
      a[0] + ux * u + nx * (INS - o), y, a[1] + uz * u + nz * (INS - o)
    ];
    const u0 = 0.06, u1 = L - 0.06;
    cuad(P(u0, 0, 0), P(u1, 0, 0), P(u1, h, 0), P(u0, h, 0), mat, col);
    cuad(P(u0, 0, -G), P(u1, 0, -G), P(u1, h, -G), P(u0, h, -G), mat, col);
    cuad(P(u0, h, 0), P(u1, h, 0), P(u1, h, -G), P(u0, h, -G), mat, col);
    cuad(P(u0, 0, 0), P(u0, 0, -G), P(u0, h, -G), P(u0, h, 0), mat, col);
    cuad(P(u1, 0, 0), P(u1, 0, -G), P(u1, h, -G), P(u1, h, 0), mat, col);
    // paint: arbitrary quad in wall coordinates (u, y)
    const q = (p, c, o, m) => cuad(
      P(p[0], p[1], o), P(p[2], p[3], o), P(p[4], p[5], o), P(p[6], p[7], o), m || 'liso', c);
    const r = (s, t, y0, y1, c, o, m) => q([s, y0, t, y0, t, y1, s, y1], c, o, m);
    return { L, q, r };
  }

  const A = [0, 1.3], B = [10.7, 4.0], C = [11.9, 0], D = [18.1, 3.1];

  // Yard floor
  cuad([0.1, 0.04, 1.45], [10.7, 0.04, 4.1], [10.7, 0.04, 10], [0.85, 0.04, 10], 'concreto', 0x77746d);
  cuad([10.7, 0.04, 4.1], [11.9, 0.04, 0.2], [11.9, 0.04, 10], [10.7, 0.04, 10], 'concreto', 0x77746d);
  cuad([11.9, 0.04, 0.2], [18.0, 0.04, 3.2], [18.0, 0.04, 10], [11.9, 0.04, 10], 'concreto', 0x77746d);
  cuad([0.9, 0.04, 10], [2.8, 0.04, 10], [2.8, 0.04, 27.4], [2.45, 0.04, 27.4], 'concreto', 0x77746d);

  // Weathering: exposed orange block and joints on the blackened band
  function desgaste(w, y0) {
    const n = Math.floor(w.L / 0.55);
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < 4; j++) {
        const k = (i * 7 + j * 11 + i * j * 3) % 10;
        const y = y0 + j * 0.3, u = 0.2 + i * 0.55 + (j % 2) * 0.12;
        if (y + 0.25 > H || u + 0.45 > w.L - 0.1) continue;
        if (k < 3) {
          const a = 0.16 + k * 0.1;
          w.q([u, y + 0.04, u + a, y + 0.06, u + a + 0.04, y + 0.2, u + 0.03, y + 0.23],
            k === 1 ? 0x8a5a43 : NARANJA, 0.012, 'ladrillo');
        } else if (k > 7) {
          w.r(u, u + 0.018, y, y + 0.26, 0x85796c, 0.012);
        }
      }
    }
    for (let y = y0; y < H - 0.05; y += 0.3) w.r(0.1, w.L - 0.1, y, y + 0.014, 0x191615, 0.016);
    w.r(0.08, w.L - 0.08, H - 0.05, H, 0x1f1b19, 0.02);
  }

  // LEFT FRONT WALL: big light-blue lettering
  const m1 = muro(A, B, H, 'ladrillo', NEGRO);
  desgaste(m1, 2.4);
  m1.r(0.08, m1.L - 0.08, 0, 1.75, 0x55899c, 0.012, 'ladrillo');
  const nl = 8, pw = (m1.L - 0.5) / nl;
  for (let i = 0; i < nl; i++) {
    const u = 0.25 + i * pw, s = i % 2 ? 0.2 : -0.12;
    const t = 2.3 + ((i * 3) % 4) * 0.09, w = pw - 0.1;
    const c = [AZUL, 0x78b4c8, 0x4e94b4][i % 3];
    m1.q([u, 0.35, u + w, 0.25, u + w + s * 0.4, t, u + 0.12 + s * 0.4, t - 0.15], TINTA, 0.024);
    m1.q([u + 0.09, 0.45, u + w - 0.09, 0.36, u + w - 0.09 + s * 0.4, t - 0.1, u + 0.21 + s * 0.4, t - 0.24], c, 0.036);
    // inner strokes
    if (i % 3 === 0) {
      m1.q([u + 0.35, 0.42, u + 0.6, 0.41, u + 0.72, 1.15, u + 0.52, 1.2], TINTA, 0.048);
      m1.q([u + 0.5, 1.45, u + 0.72, 1.45, u + 0.68, 1.85, u + 0.56, 1.8], TINTA, 0.048);
    } else if (i % 3 === 1) {
      m1.q([u + 0.2, 1.2, u + 0.95, 1.55, u + 0.95, 1.67, u + 0.2, 1.32], TINTA, 0.048);
      m1.q([u + 0.45, 0.42, u + 0.56, 0.42, u + 0.7, 1.4, u + 0.6, 1.36], TINTA, 0.048);
    } else {
      m1.q([u + 0.25, 1.8, u + 0.36, 1.9, u + 0.95, 0.75, u + 0.84, 0.65], TINTA, 0.048);
      m1.q([u + 0.3, 0.6, u + 0.5, 0.6, u + 0.55, 1.0, u + 0.35, 1.0], CREMA, 0.048);
    }
    m1.q([u + 0.25 + s * 0.4, t - 0.3, u + w - 0.2 + s * 0.4, t - 0.18,
      u + w - 0.2 + s * 0.4, t - 0.14, u + 0.25 + s * 0.4, t - 0.26], 0xd6e3e4, 0.048);
  }

  // OBLIQUE RETURN: dark corrugated gate
  const m2 = muro(B, C, 3.4, 'metal', 0x34363a);
  for (let u = 0.2; u < m2.L - 0.15; u += 0.2) m2.r(u, u + 0.06, 0.1, 3.3, 0x202226, 0.014, 'metal');
  m2.r(0.1, m2.L - 0.1, 3.28, 3.4, 0x26282b, 0.03, 'metal');
  m2.r(m2.L / 2 - 0.03, m2.L / 2 + 0.03, 0.05, 3.3, 0x111214, 0.03, 'metal');
  for (let i = 0; i < 5; i++) {
    const u = 0.4 + i * 0.66;
    m2.q([u, 0.7, u + 0.42, 0.6, u + 0.5, 2.2, u + 0.06, 2.3], 0xb9b6b0, 0.03);
    m2.q([u + 0.14, 0.95, u + 0.28, 0.9, u + 0.34, 1.8, u + 0.2, 1.85], 0x4b4949, 0.042);
  }

  // RIGHT FRONT WALL: turquoise mural, pink tag above
  const m3 = muro(C, D, H, 'ladrillo', NEGRO);
  desgaste(m3, 2.4);
  m3.r(0.08, m3.L - 0.08, 0, 2.0, TURQ, 0.012, 'ladrillo');
  m3.r(0.08, m3.L - 0.08, 2.0, 2.4, 0x4b494c, 0.012, 'ladrillo');
  for (let y = 0.3; y < 2; y += 0.3) m3.r(0.1, m3.L - 0.1, y, y + 0.012, 0x5b837e, 0.018);
  m3.r(0.08, m3.L - 0.08, 1.98, 2.04, 0x3f78ad, 0.024);
  m3.r(0.08, m3.L - 0.08, 1.92, 1.98, TINTA, 0.024);
  for (let k = 0; k < 3; k++) {
    const u = 0.3 + k * 0.95, y = 2.55, c = 0x8f6570, s = 0.8;
    m3.r(u, u + s, y, y + 0.14, c, 0.026);
    m3.r(u, u + s, y + 0.7, y + 0.84, c, 0.026);
    m3.r(u, u + 0.13, y + 0.14, y + 0.7, c, 0.026);
    m3.r(u + s - 0.13, u + s, y + 0.14, y + 0.7, c, 0.026);
    m3.q([u + 0.13, y + 0.14, u + 0.32, y + 0.14, u + s - 0.13, y + 0.7, u + s - 0.32, y + 0.7], c, 0.026);
    for (let d = 0; d < 4; d++)
      m3.r(u + 0.1 + d * 0.19, u + 0.12 + d * 0.19, y - 0.12 - (d % 3) * 0.08, y, c, 0.026);
  }
  // striped letter stems
  const franjas = [CREMA, 0x3f83ad, 0x6a4a38, CREMA, 0x3f83ad, CREMA];
  function tallo(u0, u1, w) {
    m3.q([u0 - 0.07, 0.1, u0 + w + 0.07, 0.1, u1 + w + 0.07, 1.92, u1 - 0.07, 1.92], TINTA, 0.026);
    for (let i = 0; i < 6; i++) {
      const a = i / 6, b = (i + 1) / 6, ua = u0 + (u1 - u0) * a, ub = u0 + (u1 - u0) * b;
      m3.q([ua, 0.15 + 1.72 * a, ua + w, 0.15 + 1.72 * a, ub + w, 0.15 + 1.72 * b, ub, 0.15 + 1.72 * b],
        franjas[i], 0.038);
    }
  }
  tallo(0.5, 0.55, 0.28);
  tallo(2.0, 1.4, 0.32);
  tallo(2.35, 3.1, 0.3);
  // large round letter
  function arco(cx, r0, r1, c, o) {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      m3.q([cx + r0 * Math.cos(a), 0.08 + r0 * Math.sin(a), cx + r1 * Math.cos(a), 0.08 + r1 * Math.sin(a),
        cx + r1 * Math.cos(b), 0.08 + r1 * Math.sin(b), cx + r0 * Math.cos(b), 0.08 + r0 * Math.sin(b)], c, o);
    }
  }
  arco(4.75, 1.65, 1.78, TINTA, 0.046);
  arco(4.75, 0.5, 0.95, TINTA, 0.03);
  arco(4.75, 0.58, 0.87, CREMA, 0.044);

  // Side party walls
  muro(D, [18.1, 10.2], H, 'ladrillo', 0x4a3a33);
  muro([2.4, 27.5], A, H, 'ladrillo', 0x4a3a33);

  // RED WAREHOUSE behind the yard, single-pitch roof rising to the right
  const X0 = 2.7, X1 = 17.95, Z0 = 10, Z1 = 27.35, YL = 5.2, YR = 6.2;
  const yr = x => YL + (YR - YL) * (x - X0) / (X1 - X0);
  const xm = (X0 + X1) / 2;
  caja(X0, X1, 0, YL, Z0, Z1, 'liso', ROJO);
  for (const z of [Z0, Z1])
    cuad([X0, YL, z], [xm, YL, z], [X1, YL, z], [X1, YR, z], 'liso', ROJO);
  pano('der', Z0, Z1, YL, YR, X1, 'liso', ROJO);
  // cladding ribs
  for (let x = X0 + 0.4; x < X1 - 0.1; x += 0.45) {
    pano('frente', x, x + 0.05, 3.55, yr(x) - 0.02, Z0 - 0.015, 'liso', ROJO2);
    pano('fondo', x, x + 0.05, 0, yr(x) - 0.02, Z1 + 0.015, 'liso', ROJO2);
  }
  for (let z = Z0 + 0.4; z < Z1 - 0.1; z += 0.6) {
    pano('izq', z, z + 0.05, 0, YL, X0 - 0.015, 'liso', ROJO2);
    pano('der', z, z + 0.05, 0, YR, X1 + 0.015, 'liso', ROJO2);
  }
  // roof sheet with dark eaves
  const ra = X0 - 0.2, rb = X1 + 0.1, za = Z0 - 0.3, zb = Z1 + 0.08;
  const ya = yr(ra), yb = yr(rb), e = 0.14;
  cuad([ra, ya + e, za], [rb, yb + e, za], [rb, yb + e, zb], [ra, ya + e, zb], 'metal', 0x6d6c69);
  cuad([ra, ya, za], [rb, yb, za], [rb, yb, zb], [ra, ya, zb], 'metal', 0x3b3937);
  for (const z of [za, zb])
    cuad([ra, ya, z], [rb, yb, z], [rb, yb + e, z], [ra, ya + e, z], 'metal', 0x2f2d2c);
  for (const [x, y] of [[ra, ya], [rb, yb]])
    cuad([x, y, za], [x, y, zb], [x, y + e, zb], [x, y + e, za], 'metal', 0x2f2d2c);
  for (let x = X0 + 0.5; x < X1; x += 0.9) {
    const y = yr(x) + e + 0.02, y2 = yr(x + 0.07) + e + 0.02;
    cuad([x, y, za], [x + 0.07, y2, za], [x + 0.07, y2, zb], [x, y, zb], 'metal', 0x565552);
  }

  // Yard-side industrial glazing and door, below the top of the street wall
  rejilla(3.1, 10.9, 1.0, 3.45, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, Z0, { vidrio: 0x53646c, marco: 0x35373a, nx: 4, ny: 3 });
  }, { margenX: 0.15, margenY: 0 });
  caja(11.3, 13.1, 0, 3.1, Z0 - 0.06, Z0 + 0.02, 'metal', 0x4a4d50);

  // Small orange-block shed in the right corner of the yard
  caja(13.8, 17.8, 0, 3.7, 6, Z0, 'ladrillo', 0xa56a4c);
  inclinado(13.6, 17.9, 3.72, 5.7, 4.35, Z0, 'metal', 0x4c443f);
  cuad([13.8, 3.7, 6], [13.8, 3.7, 8], [13.8, 3.7, Z0], [13.8, 4.33, Z0], 'ladrillo', 0xa56a4c);
  cuad([17.8, 3.7, 6], [17.8, 3.7, 8], [17.8, 3.7, Z0], [17.8, 4.33, Z0], 'ladrillo', 0xa56a4c);
  caja(13.6, 17.9, 3.62, 3.74, 5.7, 6.02, 'liso', 0xb9b3a8);
  ventana('frente', 14.6, 16.2, 1.1, 2.3, 6, { vidrio: 0x53646c, marco: 0xb9b3a8, nx: 2 });

  // Blue water tank on its stand
  caja(4.5, 5.9, 5.2, 5.6, 11, 12.4, 'metal', 0x3a3d40);
  caja(4.6, 5.8, 5.6, 6.5, 11.1, 12.3, 'liso', 0x3d6d92);
  caja(4.52, 5.88, 6.5, 6.6, 11.02, 12.38, 'liso', 0x2f5675);

  // Dark flue pipe
  const yc = yr(13);
  caja(12.92, 13.08, yc, 7.7, 12, 12.16, 'metal', 0x2b2d30);
  caja(12.88, 13.12, 7.7, 7.8, 11.96, 12.2, 'metal', 0x2b2d30);
}
