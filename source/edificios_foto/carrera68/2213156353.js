export const medidas = { ancho: 14.3, fondo: 33.1, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a5a44, WHITE = 0xd5d8d6, BLUE = 0x3f7fae, CONC = 0xa9a59b;
  const STEEL = 0x59636b, MESH = 0x7b878f, GLASS = 0x3c4d5a, FRAME = 0xe2e4e2, DARK = 0x4a4f54;

  // C-shaped grandstand: outer (street) path and inner (field) path
  const outer = [[11.85, 0.35], [4.5, 6.75], [4.3, 26.8], [11.4, 32.75]];
  const inner = [[14.0, 3.3], [7.85, 8.75], [8.1, 24.55], [13.9, 30.0]];
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const wall = (a, b, y0, y1, m, c) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);

  const HS = 4.4, HI = 1.0, N = 7;
  const outNormal = [[-0.657, -0.754], [-1, -0.01], [-0.642, 0.766]];
  const bays = [5, 10, 5];

  // Outer walls: brick base, white wall, blue band, windows
  for (let s = 0; s < 3; s++) {
    const a = outer[s], b = outer[s + 1], n = outNormal[s];
    const off = (p, d) => [p[0] + n[0] * d, p[1] + n[1] * d];
    wall(a, b, 0, 1.3, 'ladrillo', BRICK);
    wall(a, b, 1.3, 3.7, 'liso', WHITE);
    wall(a, b, 3.7, HS, 'liso', BLUE);
    for (let i = 0; i < bays[s]; i++) {
      const t0 = (i + 0.14) / bays[s], t1 = (i + 0.86) / bays[s];
      const p = mix(a, b, t0), q = mix(a, b, t1);
      if (s === 1 && q[1] > 10.4 && p[1] < 23.1) continue;
      wall(off(p, 0.03), off(q, 0.03), 1.75, 3.35, 'liso', FRAME);
      const g0 = mix(p, q, 0.06), gm0 = mix(p, q, 0.48), gm1 = mix(p, q, 0.52), g1 = mix(p, q, 0.94);
      wall(off(g0, 0.06), off(gm0, 0.06), 1.84, 3.26, 'vidrio', GLASS);
      wall(off(gm1, 0.06), off(g1, 0.06), 1.84, 3.26, 'vidrio', GLASS);
    }
  }

  // Stepped seating descending toward the field
  for (let s = 0; s < 3; s++) {
    for (let i = 0; i < N; i++) {
      const t0 = i / N, t1 = (i + 1) / N;
      const y = HS - (HS - HI) * i / (N - 1);
      const yn = i === N - 1 ? 0 : HS - (HS - HI) * (i + 1) / (N - 1);
      const a0 = mix(outer[s], inner[s], t0), a1 = mix(outer[s], inner[s], t1);
      const b0 = mix(outer[s + 1], inner[s + 1], t0), b1 = mix(outer[s + 1], inner[s + 1], t1);
      cuad([a0[0], y, a0[1]], [b0[0], y, b0[1]], [b1[0], y, b1[1]], [a1[0], y, a1[1]],
        'concreto', i % 2 ? CONC : 0xb6b2a8);
      wall(a1, b1, yn, y, 'concreto', i === N - 1 ? BLUE : 0x928e85);
      // stepped end walls
      if (s === 0) wall(a0, a1, 0, y, 'concreto', CONC);
      if (s === 2) wall(b0, b1, 0, y, 'concreto', CONC);
    }
  }

  // Central rear block: changing rooms and press box
  const X0 = 0.15, X1 = 4.6, Z0 = 10.75, Z1 = 22.75, H = 5.7;
  caja(X0, X1, 0, 1.0, Z0, Z1, 'ladrillo', BRICK);
  caja(X0, X1, 1.0, H - 0.6, Z0, Z1, 'liso', WHITE);
  caja(X0 - 0.08, X1 + 0.08, H - 0.6, H, Z0 - 0.08, Z1 + 0.08, 'liso', BLUE);
  techo(X0, X1, Z0, Z1, H + 0.02, 'concreto', 0x8f9190);

  // Front end
  rejilla(X0 + 0.1, 4.1, 1.3, 4.9, 2, 2, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, Z0, { vidrio: GLASS, marco: FRAME, nx: 2 });
  }, { margenX: 0.15, margenY: 0.2 });
  // Rear end
  rejilla(X0 + 0.1, 4.1, 1.3, 4.9, 2, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1, { vidrio: GLASS, marco: FRAME, nx: 2 });
  }, { margenX: 0.15, margenY: 0.2 });
  // Long outer side, with central doorway
  rejilla(Z0, Z1, 1.3, 4.9, 7, 2, (a0, a1, y0, y1, i, j) => {
    if (i === 3 && y0 < 2.5) return;
    ventana('izq', a0, a1, y0, y1, X0, { vidrio: GLASS, marco: FRAME, nx: 2 });
  }, { margenX: 0.22, margenY: 0.2 });
  const zc = (Z0 + Z1) / 2;
  pano('izq', zc - 0.75, zc + 0.75, 0, 2.5, X0 - 0.03, 'metal', DARK);
  pano('izq', zc - 0.03, zc + 0.03, 0, 2.5, X0 - 0.05, 'metal', FRAME);
  // Press windows facing the field
  rejilla(Z0, Z1, 4.42, 5.08, 6, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, X1, { vidrio: GLASS, marco: FRAME, grosor: 0.05 });
  }, { margenX: 0.15, margenY: 0.03 });

  // Tall steel backstop with netting and sloping canopy
  const YO = 9.3, YI = 10.78;
  const post = (p, y0, y1, r) =>
    caja(p[0] - r, p[0] + r, y0, y1, p[1] - r, p[1] + r, 'metal', STEEL);
  const bar = (p, yp, q, yq, w, c) =>
    cuad([p[0], yp - w, p[1]], [q[0], yq - w, q[1]], [q[0], yq + w, q[1]], [p[0], yp + w, p[1]], 'metal', c);
  const flat = (p, yp, q, yq, w, c) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.sqrt(dx * dx + dz * dz);
    const nx = -dz / l * w, nz = dx / l * w;
    cuad([p[0] - nx, yp, p[1] - nz], [q[0] - nx, yq, q[1] - nz],
      [q[0] + nx, yq, q[1] + nz], [p[0] + nx, yp, p[1] + nz], 'metal', c);
  };
  const div = [3, 6, 3];
  for (let s = 0; s < 3; s++) {
    const oa = outer[s], ob = outer[s + 1], ia = inner[s], ib = inner[s + 1];
    for (let i = 0; i <= div[s]; i++) {
      if (s > 0 && i === 0) continue;
      const t = i / div[s], o = mix(oa, ob, t), n = mix(ia, ib, t);
      post(o, 0, YO, 0.08);
      post(n, 0, YI, 0.08);
      bar(o, YO, n, YI, 0.06, STEEL);
      flat(o, YO, n, YI, 0.06, STEEL);
    }
    // outer horizontal rails
    for (const y of [5.9, 7.6, YO]) bar(oa, y, ob, y, y === YO ? 0.07 : 0.035, STEEL);
    // canopy netting
    for (let k = 1; k < 7; k++) {
      const t = k / 7, y = YO + (YI - YO) * t;
      flat(mix(oa, ia, t), y, mix(ob, ib, t), y, 0.025, MESH);
    }
    const m = div[s] * 5;
    for (let k = 1; k < m; k++) {
      if (k % 5 === 0) continue;
      const t = k / m;
      flat(mix(oa, ob, t), YO, mix(ia, ib, t), YI, 0.018, MESH);
    }
    // vertical netting on the field side
    for (let y = 1.6; y < 10.5; y += 0.8) bar(ia, y, ib, y, 0.018, MESH);
    bar(ia, YI, ib, YI, 0.08, STEEL);
    const len = Math.sqrt((ib[0] - ia[0]) ** 2 + (ib[1] - ia[1]) ** 2);
    for (let k = 1; k < m; k++) {
      if (k % 5 === 0) continue;
      const t = k / m, d = 0.018 / len;
      wall(mix(ia, ib, t - d), mix(ia, ib, t + d), HI, YI, 'metal', MESH);
    }
  }
}
