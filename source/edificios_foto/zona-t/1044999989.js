export const medidas = { ancho: 22.3, fondo: 24.7, alto: 19 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaec, GRIS = 0xa9adb3, OSCURO = 0x50545b, AZUL = 0x2f4fa8, TEAL = 0x4fc0b4;
  const CREMA = 0xd6d2c4, MARCO = 0xc3c7ca, VID = 0x55636d, SILL = 0x6a6d72;
  const ux = 0.9808, uz = -0.1949, nx = 0.1949, nz = 0.9808;
  // point on the oblique main facade: s along it, d inwards
  const P = (s, d) => [ux * s + nx * d, 3.2 + uz * s + nz * d];
  const onda = s => 0.4 - 0.4 * Math.cos(2 * Math.PI * (s - 4) / 9);
  const q = (a, b, y0, y1, m, c) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  const h = (a, b, c, d, y, m, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], m, col);
  const fq = (s0, s1, y0, y1, d, m, c) => q(P(s0, d), P(s1, d), y0, y1, m, c);

  const BASE = 3.3, TOP = 16.2, TERR = 15.7;

  // ---------- main body ----------
  caja(1.0, 16.5, 0, TERR, 5, 24.2, 'liso', BLANCO);
  pano('izq', 3.95, 5, 0, TERR, 1.0, 'liso', BLANCO);

  // ---------- undulating white facade ----------
  const cortes = [0.5, 0.8, 1.3, 2.1, 2.6, 3.1, 3.6, 5.5, 6.2, 6.9, 7.5, 8.2, 9.0, 10.8, 11.3, 11.8, 12.35, 13.1, 13.9, 16.0, 16.4];
  const angostas = [0.8, 2.1, 6.9, 11.8], anchas = [3.6, 9.0, 13.9];
  const sills = [4.7, 7.7, 10.7, 13.7], ALTO = 1.55;

  for (let i = 0; i < cortes.length - 1; i++) {
    const s0 = cortes[i], s1 = cortes[i + 1];
    const a = P(s0, onda(s0)), b = P(s1, onda(s1));
    const ancha = anchas.includes(s0), angosta = angostas.includes(s0);
    const pt = (t, ins) => [a[0] + (b[0] - a[0]) * t + nx * ins, a[1] + (b[1] - a[1]) * t + nz * ins];
    // soffit, terrace strip, coping
    h(a, b, P(s1, 1.45), P(s0, 1.45), BASE, 'liso', 0xc9cbcd);
    h(a, b, P(s1, 1.0), P(s0, 1.0), TERR, 'concreto', 0x9a9a98);
    h(a, b, pt(1, 0.2), pt(0, 0.2), TOP, 'liso', BLANCO);
    q(pt(0, 0.2), pt(1, 0.2), TERR, TOP, 'liso', BLANCO);
    if (!ancha && !angosta) {
      q(a, b, BASE, TOP, 'liso', BLANCO);
    } else {
      let y = BASE;
      for (let k = 0; k < 4; k++) {
        const y0 = sills[k], y1 = y0 + ALTO, L = s1 - s0;
        q(a, b, y, y0, 'liso', BLANCO);
        y = y1;
        const R = 0.14, F = 0.1;
        q(pt(0, R), pt(1, R), y0, y1, 'vidrio', VID);
        q(a, pt(0, R), y0, y1, 'liso', 0xd2d4d6);
        q(b, pt(1, R), y0, y1, 'liso', 0xd2d4d6);
        h(a, b, pt(1, R), pt(0, R), y1, 'liso', 0xc4c6c8);
        h(pt(0, -0.07), pt(1, -0.07), pt(1, R), pt(0, R), y0, 'liso', SILL);
        q(pt(0, -0.07), pt(1, -0.07), y0 - 0.07, y0, 'liso', SILL);
        const g = 0.06 / L;
        q(pt(0, F), pt(g, F), y0, y1, 'metal', MARCO);
        q(pt(1 - g, F), pt(1, F), y0, y1, 'metal', MARCO);
        q(pt(0, F), pt(1, F), y0, y0 + 0.06, 'metal', MARCO);
        q(pt(0, F), pt(1, F), y1 - 0.06, y1, 'metal', MARCO);
        if (ancha) {
          for (const t of [0.23, 0.77]) q(pt(t - g / 2, F), pt(t + g / 2, F), y0, y1, 'metal', MARCO);
          q(pt(0, F), pt(0.23, F), y0 + 0.45, y0 + 0.5, 'metal', MARCO);
          q(pt(0.77, F), pt(1, F), y0 + 0.45, y0 + 0.5, 'metal', MARCO);
          if (k === 3) {
            const e0 = pt(0.5 - 0.4 / L, F), e1 = pt(0.5 + 0.4 / L, F);
            aviso('frente', e0[0], e1[0], y0 + 0.35, y0 + 1.05, Math.min(e0[1], e1[1]) - 0.01, 'OFICINA', { fondo: 0xf2f2f0, tinta: 0xd0483c });
          }
        } else {
          q(pt(0, F), pt(1, F), y0 + 0.5, y0 + 0.56, 'metal', MARCO);
        }
      }
      q(a, b, y, TOP, 'liso', BLANCO);
    }
    // small square vents below the parapet
    const L = s1 - s0, n = L > 1.5 ? 2 : (i % 2 === 0 ? 1 : 0);
    for (let j = 0; j < n; j++) {
      const t = (j + 0.5) / n, w = 0.08 / L;
      q(pt(t - w, -0.015), pt(t + w, -0.015), 15.72, 15.88, 'liso', 0x55585c);
    }
  }
  // thick left end of the white wall
  caja(0.63, 1.05, BASE, TOP, 3.79, 4.05, 'liso', BLANCO);

  // ---------- right party wall and back ----------
  const R0 = P(16.4, onda(16.4)), R1 = [18.85, 15.4], R2 = [22.25, 16], B = [21.65, 24.2];
  q(R0, R1, 0, TOP, 'liso', 0xdcdee1);
  q(R1, R2, 0, TOP, 'liso', 0xdcdee1);
  q(R2, B, 0, TOP, 'liso', 0xdcdee1);
  const o = p => [p[0] + 0.03, p[1]];
  for (const [y0, y1] of [[13.9, 15.2], [11.0, 12.5], [7.6, 9.4]]) q(o(R0), o(R1), y0, y1, 'liso', GRIS);
  pano('fondo', 16.5, 21.65, 0, TERR, 24.2, 'liso', BLANCO);
  pano('fondo', 1.0, 21.65, TERR, TOP, 24.2, 'liso', BLANCO);
  for (let k = 0; k < 4; k++)
    rejilla(1.6, 21, sills[k], sills[k] + ALTO, 6, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, 24.2, { vidrio: VID, marco: MARCO, nx: 3 }), { margenX: 0.6, margenY: 0 });
  pano('fondo', 9, 11, 0, 2.4, 24.23, 'metal', OSCURO);

  // terrace floor
  const T0 = P(0.5, 1.0), T1 = P(16.4, 1.0);
  h(T0, T1, R1, [0.65, 24.2], TERR, 'concreto', 0x9a9a98);
  h(R1, R2, B, [0.65, 24.2], TERR, 'concreto', 0x9a9a98);

  // ---------- left facade: ribbon glazing, blue bands, perforated parapets ----------
  const Z0 = 4.05, Z1 = 24.2;
  for (let k = 0; k < 4; k++) {
    const y = 3.7 + 3 * k;
    caja(0.66, 1.0, y, y + 0.9, Z0, Z1, 'liso', 0xe4e5e6);
    caja(0.62, 1.0, y + 0.9, y + 0.97, Z0, Z1, 'metal', 0xf0f0f0);
    caja(0.72, 1.0, y + 2.4, y + 2.6, Z0, Z1, 'liso', 0xcfd1d3);
    caja(0.62, 1.0, y + 2.6, y + 3, Z0, Z1, 'liso', AZUL);
    for (let r = 0; r < 3; r++)
      for (let z = Z0 + 0.15 + (r % 2) * 0.16; z < Z1 - 0.15; z += 0.32)
        pano('izq', z, z + 0.13, y + 0.14 + r * 0.25, y + 0.27 + r * 0.25, 0.645, 'liso', 0x7d8389);
    for (let j = 0; j < 5; j++) {
      const w = (Z1 - Z0) / 5;
      ventana('izq', Z0 + j * w + 0.03, Z0 + (j + 1) * w - 0.03, y + 0.97, y + 2.4, 1.0, { vidrio: VID, marco: 0xdfe1e2, nx: 4 });
    }
  }
  baranda('izq', Z0, Z1, TERR, 0.72, { alto: 0.95, color: 0xe6e7e8, cada: 0.4 });

  // left ground floor
  caja(0.62, 1.0, 3.45, 3.7, Z0, Z1, 'liso', 0xe4e5e6);
  caja(0.7, 1.0, 2.9, 3.45, Z0, Z1, 'liso', TEAL);
  for (let j = 0; j < 6; j++) {
    const w = (Z1 - Z0) / 6, z = Z0 + j * w;
    caja(0.8, 1.0, 0, 2.9, z, z + 0.3, 'liso', j < 4 ? TEAL : BLANCO);
    ventana('izq', z + 0.34, z + w - 0.04, 0.15, 2.88, 1.0, { vidrio: 0x5b7476, marco: MARCO, nx: 3 });
  }

  // ---------- main ground floor ----------
  fq(0.6, 9.6, 0, BASE, 1.0, 'liso', TEAL);
  q(P(0.6, 1.0), [1.0, 4.1], 0, BASE, 'liso', TEAL);
  // shop entrance
  fq(1.35, 2.9, 0.05, 2.7, 0.96, 'vidrio', 0x4c5c60);
  for (const s of [1.35, 2.1, 2.84]) fq(s, s + 0.06, 0.05, 2.7, 0.93, 'metal', MARCO);
  fq(1.35, 2.9, 2.2, 2.26, 0.93, 'metal', MARCO);
  // display windows
  fq(3.4, 8.9, 0.35, 2.75, 0.96, 'vidrio', 0x5d7274);
  for (let j = 0; j <= 5; j++) fq(3.4 + j * 1.088, 3.46 + j * 1.088, 0.35, 2.75, 0.93, 'metal', MARCO);
  fq(3.4, 8.9, 0.35, 0.42, 0.93, 'metal', MARCO);
  fq(3.4, 8.9, 2.68, 2.75, 0.93, 'metal', MARCO);
  // piers and garage
  fq(9.6, 10.5, 0, BASE, 0.98, 'liso', BLANCO);
  fq(15.9, 16.4, 0, BASE, 0.98, 'liso', BLANCO);
  q(P(9.6, 0.98), P(9.6, 1.0), 0, BASE, 'liso', BLANCO);
  q(P(10.5, 0.98), P(10.5, 1.45), 0, BASE, 'liso', BLANCO);
  q(P(15.9, 0.98), P(15.9, 1.45), 0, BASE, 'liso', BLANCO);
  fq(10.5, 15.9, 2.75, BASE, 1.02, 'liso', 0x7b8087);
  h(P(10.5, 1.02), P(15.9, 1.02), P(15.9, 1.45), P(10.5, 1.45), 2.75, 'liso', 0x7b8087);
  fq(10.5, 15.9, 0, 2.75, 1.45, 'metal', 0x3d4147);
  for (let j = 0; j < 15; j++) fq(10.55, 15.85, 0.06 + j * 0.18, 0.17 + j * 0.18, 1.41, 'metal', 0x747a82);
  for (const s of [10.5, 13.15, 15.8]) fq(s, s + 0.1, 0, 2.75, 1.38, 'metal', 0x5a5f67);

  // ---------- YOSO lettering ----------
  const aro = [];
  for (let j = 0; j <= 12; j++) aro.push([0.42 + 0.42 * Math.cos(j * Math.PI / 6), 0.5 + 0.5 * Math.sin(j * Math.PI / 6)]);
  const letraY = [[[0, 1], [0.36, 0.45], [0.72, 1]], [[0.36, 0.45], [0.36, 0]]];
  const letraS = [[[0.66, 0.88], [0.48, 1], [0.2, 1], [0.04, 0.84], [0.06, 0.64], [0.6, 0.4], [0.68, 0.2], [0.52, 0], [0.2, 0], [0.02, 0.13]]];
  const palabra = [[letraY, 0], [[aro], 0.88], [letraS, 1.92], [[aro], 2.78]];
  const letrero = (map, esc, g, col) => {
    for (const [trazos, dx] of palabra) for (const tr of trazos)
      for (let j = 0; j < tr.length - 1; j++) {
        const [x0, y0] = tr[j], [x1, y1] = tr[j + 1];
        const l = Math.hypot(x1 - x0, y1 - y0), ox = -(y1 - y0) / l * g, oy = (x1 - x0) / l * g;
        cuad(map((x0 + dx + ox) * esc, (y0 + oy) * esc), map((x1 + dx + ox) * esc, (y1 + oy) * esc),
          map((x1 + dx - ox) * esc, (y1 - oy) * esc), map((x0 + dx - ox) * esc, (y0 - oy) * esc), 'liso', col);
      }
  };
  letrero((u, v) => { const p = P(4.3 + u, 0.9); return [p[0], 1.65 + v, p[1]]; }, 0.95, 0.09, 0x62d0c3);
  letrero((u, v) => [0.61, 3.68 + v, 8.0 - u], 0.88, 0.09, 0x35a596);

  // ---------- penthouse and double roof ----------
  const fz = (x, d) => 3.2 - 0.1988 * x + d * 1.0196;
  const G = [[1.9, fz(1.9, 1.5)], [16.1, fz(16.1, 1.5)], [18.4, 15.9], [21.4, 16.5], [20.9, 23.7], [1.9, 23.7]];
  const C = [[0.02, fz(0.02, -0.9)], [16.1, fz(16.1, -0.9)], [18.88, 15.4], [22.25, 16], [21.68, 24.65], [0.02, 24.65]];
  const U = [[1.2, fz(1.2, -0.45)], [16.15, fz(16.15, -0.45)], [18.85, 15.4], [22.1, 16.05], [21.6, 24.5], [1.2, 24.5]];
  const banda = (A, ya, D, yb, m, c) => {
    for (let i = 0; i < 6; i++) {
      const j = (i + 1) % 6;
      cuad([A[i][0], ya, A[i][1]], [A[j][0], ya, A[j][1]], [D[j][0], yb, D[j][1]], [D[i][0], yb, D[i][1]], m, c);
    }
  };
  const tapa = (A, y, m, c) => { h(A[0], A[1], A[2], A[5], y, m, c); h(A[2], A[3], A[4], A[5], y, m, c); };
  const mez = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

  banda(G, TERR, G, 17.95, 'liso', 0xb9bcc0);
  // glazed front and left of the penthouse
  const vidriera = (a, b, ox, oz, n) => {
    const m = (t, e) => { const p = mez(a, b, t); return [p[0] + ox * e, p[1] + oz * e]; };
    q(m(0.01, 0.03), m(0.99, 0.03), TERR + 0.1, 17.1, 'vidrio', 0x7b878d);
    for (let j = 0; j <= n; j++) {
      const t = 0.01 + 0.976 * j / n;
      q(m(t, 0.06), m(t + 0.005, 0.06), TERR, 17.1, 'metal', 0xd9dbdc);
    }
    q(m(0, 0.08), m(1, 0.08), 17.1, 17.35, 'metal', 0x76828f);
  };
  vidriera(G[0], G[1], -nx, -nz, 16);
  vidriera(G[5], G[0], -1, 0, 20);
  // lower canopy with cream panels
  banda(G, 17.3, C, 17.65, 'liso', CREMA);
  banda(C, 17.65, C, 17.82, 'liso', 0xbdbab0);
  banda(C, 17.82, G, 17.82, 'metal', 0x8d9093);
  const juntas = (i, j, n) => {
    for (let k = 1; k < n; k++) {
      const t = k / n, e = 0.0016;
      const a = mez(G[i], G[j], t - e), b = mez(G[i], G[j], t + e), c = mez(C[i], C[j], t + e), d = mez(C[i], C[j], t - e);
      cuad([a[0], 17.28, a[1]], [b[0], 17.28, b[1]], [c[0], 17.63, c[1]], [d[0], 17.63, d[1]], 'liso', 0x85837b);
    }
  };
  juntas(0, 1, 20);
  juntas(5, 0, 24);
  // upper dark roof, flaring outwards
  banda(G, 17.95, U, 18.6, 'liso', 0x5b5f67);
  banda(U, 18.6, U, 18.95, 'metal', 0x474b53);
  tapa(U, 18.95, 'metal', 0x6d7177);
  // terrace columns under the canopy
  caja(1.15, 1.5, TERR, 17.5, 4.3, 4.65, 'concreto', 0x8f9092);
  for (const z of [9.3, 14.3, 19.3]) caja(1.2, 1.45, TERR, 17.5, z, z + 0.25, 'concreto', 0x8f9092);
}
