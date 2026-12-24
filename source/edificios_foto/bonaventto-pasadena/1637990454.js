export const medidas = { ancho: 29.7, fondo: 20.7, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e8, ZOCALO = 0x1c2028, HIERRO = 0x17181b, VERDE = 0x1f3a3a, CREMA = 0xd9d3c4;
  const TEJAS = [0xb0694c, 0xa35a41, 0xbd8062, 0x9a6350, 0xb8735a];

  // Oblique frame: s runs from a to b, d goes inward, y goes up
  const marco = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    const f = (s, d, y) => [a[0] + ux * s - uz * d, y, a[1] + uz * s + ux * d];
    return { f, L };
  };
  const bloque = (f, s0, s1, y0, y1, d0, d1, mat, col) => {
    cuad(f(s0, d0, y0), f(s1, d0, y0), f(s1, d0, y1), f(s0, d0, y1), mat, col);
    cuad(f(s1, d1, y0), f(s0, d1, y0), f(s0, d1, y1), f(s1, d1, y1), mat, col);
    cuad(f(s0, d1, y0), f(s0, d0, y0), f(s0, d0, y1), f(s0, d1, y1), mat, col);
    cuad(f(s1, d0, y0), f(s1, d1, y0), f(s1, d1, y1), f(s1, d0, y1), mat, col);
    cuad(f(s0, d0, y1), f(s1, d0, y1), f(s1, d1, y1), f(s0, d1, y1), mat, col);
    cuad(f(s0, d1, y0), f(s1, d1, y0), f(s1, d0, y0), f(s0, d0, y0), mat, col);
  };
  const placa = (f, s0, s1, y0, y1, d, mat, col) =>
    cuad(f(s0, d, y0), f(s1, d, y0), f(s1, d, y1), f(s0, d, y1), mat, col);
  // Barrel tiles: g(t, v, h), t along the eave, v from eave to ridge, h lift
  const teja = (g, n, h) => {
    for (let k = 0; k < n; k++) {
      const a = k / n, m = (k + 0.5) / n, b = (k + 1) / n, c = TEJAS[(k * 7 + (k >> 2)) % 5];
      cuad(g(a, 0, 0), g(m, 0, h), g(m, 1, h), g(a, 1, 0), 'liso', c);
      cuad(g(m, 0, h), g(b, 0, 0), g(b, 1, 0), g(m, 1, h), 'liso', c);
    }
  };
  const vent = (f, s0, s1, y0, y1, d, nx, ny, col) => {
    bloque(f, s0, s1, y0, y1, d - 0.06, d, 'liso', col);
    const w = (s1 - s0) / nx, h = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++)
      placa(f, s0 + i * w + 0.05, s0 + (i + 1) * w - 0.05, y0 + j * h + 0.05, y0 + (j + 1) * h - 0.05, d - 0.075, 'vidrio', 0x51636b);
  };

  // ---------- Perimeter wall ----------
  const P = [[0, 20.7], [0, 11.6], [3.6, 11.6], [5, 8.3], [3.9, 7], [4.13, 3.9], [4.42, 3.1], [5.2, 2.54],
    [8.6, 1.3], [9.7, 1.06], [10.8, 1.24], [13.9, 2.2], [14.9, 0], [18.3, 1.6], [17.1, 3.8], [29.7, 10], [29.6, 20.7]];
  const N = P.length;
  const normal = (i) => {
    const a = P[i % N], b = P[(i + 1) % N], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    return [-dz / L, dx / L];
  };
  const metido = (i, e) => {
    const j = i % N, n1 = normal(j + N - 1), n2 = normal(j), k = e / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
    return [P[j][0] + k * (n1[0] + n2[0]), P[j][1] + k * (n1[1] + n2[1])];
  };
  const enRing = (i, t, e, y) => {
    const a = metido(i, e), b = metido(i + 1, e);
    return [a[0] + (b[0] - a[0]) * t, y, a[1] + (b[1] - a[1]) * t];
  };
  const HM = 2.6;
  const albardilla = (i, t0, t1, paso) => {
    const T = (t) => t0 + (t1 - t0) * t;
    const a = enRing(i, t0, 0.02, 0), b = enRing(i, t1, 0.02, 0);
    const largo = Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[2] - b[2]) * (a[2] - b[2]));
    const n = Math.max(1, Math.round(largo / paso));
    teja((t, v, h) => enRing(i, T(t), 0.02 + 0.28 * v, 2.53 + 0.27 * v + h), n, 0.08);
    cuad(enRing(i, t0, 0.3, 2.83), enRing(i, t1, 0.3, 2.83), enRing(i, t1, 0.58, 2.56), enRing(i, t0, 0.58, 2.56), 'liso', 0xa35f47);
    cuad(enRing(i, t0, 0.02, 2.53), enRing(i, t1, 0.02, 2.53), enRing(i, t1, 0.58, 2.55), enRing(i, t0, 0.58, 2.55), 'liso', 0x8d5a48);
  };
  const huecos = {
    0: [{ a: 0.3, b: 3.0, y0: 0, y1: 2.4, r: 0, tipo: 'garaje' },
        { a: 3.6, b: 5.1, y0: 0.95, y1: 2.2, r: 0.28, v: 0x59605f },
        { a: 5.8, b: 7.7, y0: 0.95, y1: 2.2, r: 0.28, v: 0x59605f }],
    4: [{ a: 0.5, b: 2.5, y0: 0.95, y1: 2.2, r: 0.28, v: 0xa3a99d }],
    7: [{ a: 0.8, b: 2.8, y0: 0.95, y1: 2.2, r: 0.28, v: 0x8d958d }],
    10: [{ a: 0.7, b: 2.3, y0: 0.95, y1: 2.2, r: 0.28, v: 0x8d958d }],
    12: [{ a: 0.14, b: 0.54, y0: 0.95, y1: 2.15, r: 0.2, v: 0x4b5557 },
         { a: 0.8, b: 2.62, y0: 0, y1: 2.45, r: 0.45, tipo: 'reja' },
         { a: 2.86, b: 3.24, y0: 0.95, y1: 2.15, r: 0.19, v: 0x4b5557 }],
    14: [{ a: 1.4, b: 3.55, y0: 0.9, y1: 2.2, r: 0.3, v: 0x3f5a3c },
         { a: 5.6, b: 7.8, y0: 0.9, y1: 2.2, r: 0.3, v: 0x9fa69c },
         { a: 9.9, b: 12.1, y0: 0.9, y1: 2.2, r: 0.3, v: 0xadb2a0 }]
  };
  for (let i = 0; i < N; i++) {
    const { f, L } = marco(metido(i, 0.2), metido(i + 1, 0.2));
    let s = 0;
    const tramo = (a, b) => {
      if (b - a < 0.01) return;
      bloque(f, a, b, 0, 0.55, 0, 0.2, 'liso', ZOCALO);
      bloque(f, a, b, 0.55, HM, 0, 0.2, 'liso', BLANCO);
    };
    for (const o of (huecos[i] || [])) {
      tramo(s, o.a);
      if (o.y0 > 0.55) {
        bloque(f, o.a, o.b, 0, 0.55, 0, 0.2, 'liso', ZOCALO);
        bloque(f, o.a, o.b, 0.55, o.y0, 0, 0.2, 'liso', BLANCO);
      }
      bloque(f, o.a, o.b, o.y1, HM, 0, 0.2, 'liso', BLANCO);
      if (o.r > 0) {
        const esq = (sx, y, ds, dy, r) => cuad(f(sx, 0, y), f(sx + ds * r, 0, y), f(sx + ds * r * 0.293, 0, y + dy * r * 0.293), f(sx, 0, y + dy * r), 'liso', BLANCO);
        esq(o.a, o.y1, 1, -1, o.r);
        esq(o.b, o.y1, -1, -1, o.r);
        if (!o.tipo && o.b - o.a > 1) {
          esq(o.a, o.y0, 1, 1, 0.12);
          esq(o.b, o.y0, -1, 1, 0.12);
        }
      }
      if (o.v !== undefined) placa(f, o.a, o.b, o.y0, o.y1, 0.15, 'vidrio', o.v);
      if (o.tipo === 'garaje') placa(f, o.a, o.b, 0, o.y1, 0.17, 'metal', 0x25272b);
      // Ironwork
      const w = o.b - o.a, nb = Math.max(3, Math.round(w / (o.tipo ? 0.12 : 0.17)));
      for (let k = 1; k < nb; k++) {
        const c = o.a + w * k / nb;
        placa(f, c - 0.013, c + 0.013, o.y0, o.y1, 0.05, 'metal', HIERRO);
      }
      const hs = o.tipo ? [0.08, 0.45, 1.15, 2.0] : [o.y0 + 0.2, o.y1 - 0.3];
      for (const y of hs) placa(f, o.a, o.b, y, y + 0.035, 0.04, 'metal', HIERRO);
      if (o.tipo) {
        const c = (o.a + o.b) / 2;
        for (const x of [o.a + 0.035, c, o.b - 0.035]) bloque(f, x - 0.035, x + 0.035, 0, o.y1, 0.02, 0.09, 'metal', HIERRO);
      }
      s = o.b;
    }
    tramo(s, L);

    if (i === 12) {
      albardilla(i, 0, 0.66 / L, 0.27);
      albardilla(i, 2.78 / L, 1, 0.27);
      // Raised gate portal with its own tiled coping
      bloque(f, 0.66, 2.78, HM, 2.95, 0, 0.2, 'liso', BLANCO);
      teja((t, v, h) => f(0.58 + 2.28 * t, -0.19 + 0.31 * v, 2.9 + 0.28 * v + h), 9, 0.08);
      cuad(f(0.58, 0.12, 3.2), f(2.86, 0.12, 3.2), f(2.86, 0.42, 2.92), f(0.58, 0.42, 2.92), 'liso', 0xa35f47);
      cuad(f(0.58, -0.19, 2.9), f(2.86, -0.19, 2.9), f(2.86, 0.42, 2.92), f(0.58, 0.42, 2.92), 'liso', 0x8d5a48);
      // Lanterns, house number, small red notice
      bloque(f, 0.62, 0.74, 1.9, 2.15, -0.13, 0, 'metal', HIERRO);
      bloque(f, 2.68, 2.8, 2.2, 2.42, -0.13, 0, 'metal', HIERRO);
      placa(f, 2.66, 2.94, 2.2, 2.32, -0.015, 'liso', 0xb7a47c);
      placa(f, 2.66, 2.84, 2.04, 2.17, -0.015, 'liso', 0x22334a);
      placa(f, 1.76, 1.98, 1.75, 1.92, 0.015, 'liso', 0xc03a36);
      // Vaulted canopy over the entrance walk
      const ns = 8, arco = (k) => [1.72 - 1.05 * Math.cos(Math.PI * k / ns), 2.92 + 0.55 * Math.sin(Math.PI * k / ns)];
      for (let k = 0; k < ns; k++) {
        const a = arco(k), b = arco(k + 1);
        cuad(f(a[0], 0.2, a[1]), f(b[0], 0.2, b[1]), f(b[0], 3.7, b[1]), f(a[0], 3.7, a[1]), 'liso', 0xb9b2a4);
        cuad(f(a[0], 0.21, 2.9), f(b[0], 0.21, 2.9), f(b[0], 0.21, b[1]), f(a[0], 0.21, a[1]), 'liso', CREMA);
      }
    } else {
      albardilla(i, 0, 1, i >= 15 ? 0.5 : 0.27);
    }
  }
  // Street name plate on the side street
  aviso('izq', 11.9, 12.6, 1.95, 2.3, 0.18, 'TV 32 DG 107', { fondo: 0x1f6b4f, tinta: 0xffffff });

  // ---------- Courtyard paving ----------
  const suelo = (a, b, c, d) => cuad([a[0], 0.04, a[1]], [b[0], 0.04, b[1]], [c[0], 0.04, c[1]], [d[0], 0.04, d[1]], 'concreto', 0x8f8a80);
  suelo([4.3, 3.0], [9.7, 1.1], [13.9, 2.3], [5, 8.3]);
  suelo([13.9, 2.3], [17.1, 3.9], [29.5, 10], [5, 8.3]);
  suelo([3.7, 11.6], [5, 8.3], [29.5, 10], [29.5, 11.6]);
  suelo([0.1, 11.7], [29.5, 11.6], [29.5, 20.6], [0.1, 20.6]);
  suelo([14.9, 0.1], [18.2, 1.65], [17.1, 3.8], [13.95, 2.3]);

  // ---------- House volumes ----------
  const casa = (f, s0, s1, d0, d1, h, sube, vuelo, volS, paso) => {
    bloque(f, s0, s1, 0, h, d0, d1, 'liso', BLANCO);
    const m = (d0 + d1) / 2, p = sube / (m - d0), top = h + sube, vb = 0.35;
    for (const s of [s0, s1])
      cuad(f(s, m, top), f(s, d1, h), f(s, m, h), f(s, d0, h), 'liso', BLANCO);
    const a = s0 - volS, w = s1 - s0 + 2 * volS, n = Math.round(w / paso);
    const e0 = d0 - vuelo, y0 = h - vuelo * p, e1 = d1 + vb, y1 = h - vb * p;
    teja((t, v, k) => f(a + w * t, e0 + (m - e0) * v, y0 + (top - y0) * v + 0.02 + k), n, 0.08);
    teja((t, v, k) => f(a + w * t, e1 + (m - e1) * v, y1 + (top - y1) * v + 0.02 + k), n, 0.08);
    // Ridge cap, fascia and soffit
    bloque(f, a, a + w, top, top + 0.13, m - 0.1, m + 0.1, 'liso', 0x9c5a43);
    placa(f, a, a + w, y0 - 0.16, y0 + 0.03, e0 + 0.05, 'liso', CREMA);
    cuad(f(a, e0 + 0.05, y0 - 0.16), f(a + w, e0 + 0.05, y0 - 0.16), f(a + w, d0, y0 - 0.16), f(a, d0, y0 - 0.16), 'liso', CREMA);
  };
  const H = marco([17.1, 3.8], [29.7, 10]).f;
  casa(H, -3, 6.5, 2.2, 10.2, 5.7, 1.4, 0.95, 0.3, 0.3);    // two-storey body
  casa(H, 6.5, 13.5, 1.6, 9.6, 3.4, 1.3, 0.7, 0.25, 0.3);   // low right wing
  casa(H, -8, -3, 4, 11, 3.2, 1.2, 0.4, 0.25, 0.3);         // low left wing
  const K = marco([2, 15], [25, 15]).f;
  casa(K, 0, 22, 0, 5, 3.0, 0.9, 0.35, 0.25, 0.4);          // rear wing

  // Chimney
  bloque(H, 0, 0.6, 6.2, 7.6, 7, 7.6, 'liso', BLANCO);
  bloque(H, -0.07, 0.67, 7.6, 7.75, 6.93, 7.67, 'liso', 0x8d5a48);

  // Green timber balcony
  bloque(H, -3, 6.5, 2.95, 3.2, 1.2, 2.2, 'liso', VERDE);
  for (let k = 0; k <= 10; k++) {
    const s = -2.92 + k * 0.93;
    bloque(H, s, s + 0.12, 2.75, 2.95, 1.35, 2.2, 'liso', VERDE);
  }
  bloque(H, -3, 6.5, 4.02, 4.12, 1.22, 1.36, 'liso', VERDE);
  bloque(H, -3, 6.5, 3.26, 3.32, 1.25, 1.33, 'liso', VERDE);
  for (let k = 0; k < 46; k++) {
    const s = -2.85 + k * 0.2;
    bloque(H, s, s + 0.075, 3.2, 4.02, 1.25, 1.325, 'liso', VERDE);
  }
  for (const s of [-3, 6.42]) {
    bloque(H, s, s + 0.08, 4.02, 4.12, 1.36, 2.2, 'liso', VERDE);
    for (let k = 0; k < 4; k++) bloque(H, s, s + 0.07, 3.2, 4.02, 1.45 + k * 0.19, 1.52 + k * 0.19, 'liso', VERDE);
  }
  for (let k = 0; k < 4; k++) {
    const s = -3 + k * 3.127;
    bloque(H, s, s + 0.12, 3.2, 5.42, 1.28, 1.4, 'liso', VERDE);
  }
  bloque(H, -3, 6.5, 5.22, 5.36, 1.29, 1.39, 'liso', VERDE);

  // Upper floor French windows and ground floor openings
  vent(H, -2.3, -0.7, 3.2, 5.2, 2.2, 2, 2, VERDE);
  vent(H, 0.9, 2.7, 3.2, 5.2, 2.2, 2, 2, VERDE);
  vent(H, 4.1, 5.7, 3.2, 5.2, 2.2, 2, 2, VERDE);
  bloque(H, -2.35, -1.2, 0, 2.2, 2.13, 2.2, 'liso', 0x5a3a28);
  vent(H, 0.2, 2.2, 0.8, 2.3, 2.2, 3, 1, VERDE);
  vent(H, 3.6, 5.6, 0.8, 2.3, 2.2, 3, 1, VERDE);
  vent(H, 7.4, 9.6, 0.8, 2.6, 1.6, 3, 1, VERDE);
  vent(H, 10.6, 12.8, 0.8, 2.6, 1.6, 3, 1, VERDE);
  vent(H, -7, -5.4, 0.9, 2.5, 4, 2, 1, VERDE);

  // Rear and side faces
  const xz = (s, d) => { const p = H(s, d, 0); return [p[0], p[2]]; };
  const atras = marco(xz(6.5, 10.2), xz(-3, 10.2)).f;
  for (const s of [1.2, 4.1, 7]) vent(atras, s, s + 1.4, 3.9, 5.1, 0, 2, 1, VERDE);
  const lado = marco(xz(-3, 10.2), xz(-3, 2.2)).f;
  vent(lado, 6.2, 7.1, 4.4, 5.3, 0, 1, 1, VERDE);
  const alaIzq = marco(xz(-8, 11), xz(-8, 4)).f;
  vent(alaIzq, 1.2, 2.6, 0.9, 2.3, 0, 2, 1, VERDE);
  vent(alaIzq, 4.2, 5.6, 0.9, 2.3, 0, 2, 1, VERDE);
  const alaDer = marco(xz(13.5, 1.6), xz(13.5, 9.6)).f;
  vent(alaDer, 4.5, 6, 0.9, 2.3, 0, 2, 1, VERDE);
  ventana('izq', 16.6, 18.2, 0.9, 2.3, 2, { marco: VERDE, vidrio: 0x51636b, nx: 2 });
  for (const x of [4, 8, 12, 16, 20])
    ventana('fondo', x, x + 1.4, 1, 2.3, 20, { marco: VERDE, vidrio: 0x51636b, nx: 2 });
}
