export const medidas = { ancho: 32.7, fondo: 25.0, alto: 29.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AMA = 0xd09a35, NEG = 0x24231f, GRIS = 0x8b8c8a, BLAN = 0xd9dad5, ACERO = 0xa4adb3;
  const VID = 0x2b353b, AZUL = 0x27418c, ROJO = 0xa82a2c;
  const H = 4.8, YR = 4.35, D = 0.2;

  // Oblique street facade: s = metres along the wall, d = depth into the lot
  const P = (s, y, d) => [s * 0.9422 + d * 0.335, y, 18.08 - s * 0.335 + d * 0.9422];
  const Q = (s0, s1, y0, y1, d, mat, col) =>
    cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), mat, col);
  const muro = (a, b, y0, y1, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  const prisma = (s0, s1, d0, d1, y0, y1, mat, col) => {
    Q(s0, s1, y0, y1, d0, mat, col);
    Q(s0, s1, y0, y1, d1, mat, col);
    cuad(P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), mat, col);
    cuad(P(s1, y0, d0), P(s1, y0, d1), P(s1, y1, d1), P(s1, y1, d0), mat, col);
    cuad(P(s0, y1, d0), P(s1, y1, d0), P(s1, y1, d1), P(s0, y1, d1), mat, col);
  };

  // Painted bands: black base, yellow, thin black line, yellow, black parapet
  const bandas = [[0, 1.15, NEG], [1.15, 2.85, AMA], [2.85, 3.05, NEG], [3.05, 3.4, AMA], [3.4, H, NEG]];
  const tramo = (s0, s1, ya, yb) => {
    for (const [b0, b1, c] of bandas) {
      const y0 = Math.max(ya, b0), y1 = Math.min(yb, b1);
      if (y1 - y0 > 0.01) Q(s0, s1, y0, y1, D, 'liso', c);
    }
  };
  tramo(0, 0.5, 0, H);
  tramo(0.5, 3.2, 1.85, H);
  tramo(3.2, 12.4, 0, H);
  tramo(12.4, 17, 3.4, H);
  tramo(17, 25, 0, H);
  tramo(25, 30, 0, 1.15);
  tramo(25, 30, 3.4, H);
  tramo(30, 31, 0, H);

  // Real recesses, closed by glazing at the back
  const vano = (s0, s1, y0, y1, z, nx, ny, col) => {
    const a = P(s0, 0, D), b = P(s1, 0, D);
    muro(a, [a[0], z], y0, y1, 'liso', col);
    muro(b, [b[0], z], y0, y1, 'liso', col);
    for (const y of [y0 + 0.02, y1])
      cuad([a[0], y, a[2]], [b[0], y, b[2]], [b[0], y, z], [a[0], y, z], 'concreto', 0x55534e);
    muro([a[0], a[2]], [a[0], z], y0, y1, 'liso', col);
    muro([b[0], b[2]], [b[0], z], y0, y1, 'liso', col);
    ventana('frente', a[0], b[0], y0 + 0.02, y1, z, { vidrio: VID, marco: 0x4a4b49, nx, ny });
  };
  // muro() takes [x, z] pairs, so wrap P for the recess jambs
  const hueco = (s0, s1, y0, y1, z, nx, ny, col) => {
    const a = P(s0, 0, D), b = P(s1, 0, D);
    muro([a[0], a[2]], [a[0], z], y0, y1, 'liso', col);
    muro([b[0], b[2]], [b[0], z], y0, y1, 'liso', col);
    for (const y of [y0 + 0.02, y1])
      cuad([a[0], y, a[2]], [b[0], y, b[2]], [b[0], y, z], [a[0], y, z], 'concreto', 0x55534e);
    ventana('frente', a[0], b[0], y0 + 0.02, y1, z, { vidrio: VID, marco: 0x4a4b49, nx, ny });
  };
  hueco(0.5, 3.2, 0, 1.85, 18.5, 3, 1, NEG);      // tyre shop
  hueco(12.4, 17, 0, 3.4, 15.0, 4, 2, 0x8e8d86);  // car wash entrance
  hueco(25, 30, 1.15, 3.4, 10.3, 5, 1, AMA);      // barred opening

  // Red lifts in the entrance
  for (const x of [13.1, 14.9]) caja(x, x + 0.18, 0, 3.4, 14.4, 14.58, 'metal', ROJO);
  // Yellow bars
  for (let i = 0; i <= 16; i++) {
    const s = 25.05 + i * 0.29;
    Q(s, s + 0.13, 1.15, 3.4, D, 'metal', AMA);
  }
  Q(25, 30, 2.2, 2.32, D - 0.02, 'metal', AMA);
  // Entrance jambs
  Q(12.25, 12.42, 0, 3.4, D - 0.03, 'liso', NEG);
  Q(16.98, 17.2, 0, 3.4, D - 0.03, 'liso', NEG);

  // Stroke lettering that follows the oblique wall
  const F = {
    A: [[0, 0, 0, 0.7], [0, 0.7, 0.5, 1], [0.5, 1, 1, 0.7], [1, 0.7, 1, 0], [0, 0.4, 1, 0.4]],
    U: [[0, 1, 0, 0], [0, 0, 1, 0], [1, 0, 1, 1]],
    T: [[0, 1, 1, 1], [0.5, 1, 0.5, 0]],
    O: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0], [1, 0, 0, 0]],
    L: [[0, 1, 0, 0], [0, 0, 1, 0]],
    V: [[0, 1, 0.5, 0], [0.5, 0, 1, 1]],
    D: [[0, 0, 0, 1], [0, 1, 0.7, 1], [0.7, 1, 1, 0.7], [1, 0.7, 1, 0.3], [1, 0.3, 0.7, 0], [0.7, 0, 0, 0]],
    E: [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0.5, 0.8, 0.5], [0, 0, 1, 0]],
    S: [[1, 1, 0, 1], [0, 1, 0, 0.5], [0, 0.5, 1, 0.5], [1, 0.5, 1, 0], [1, 0, 0, 0]],
    Q: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0], [1, 0, 0, 0], [0.6, 0.35, 1.1, -0.12]],
    I: [[0.5, 0, 0.5, 1]],
    M: [[0, 0, 0, 1], [0, 1, 0.5, 0.4], [0.5, 0.4, 1, 1], [1, 1, 1, 0]],
    N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]]
  };
  const letras = (txt, s0, s1, y0, y1, d, g, col) => {
    const paso = (s1 - s0) / txt.length, w = paso * 0.66;
    for (let i = 0; i < txt.length; i++) {
      const t = F[txt[i]];
      if (!t) continue;
      for (const [ax, ay, bx, by] of t) {
        const sa = s0 + i * paso + ax * w, sb = s0 + i * paso + bx * w;
        const ya = y0 + ay * (y1 - y0), yb = y0 + by * (y1 - y0);
        const l = Math.hypot(sb - sa, yb - ya);
        const us = (sb - sa) / l * g / 2, uy = (yb - ya) / l * g / 2;
        cuad(P(sa - us - uy, ya - uy + us, d), P(sb + us - uy, yb + uy + us, d),
             P(sb + us + uy, yb + uy - us, d), P(sa - us + uy, ya - uy - us, d), 'liso', col);
      }
    }
  };
  letras('AUTOLAVADO TEUSAQUILLO', 7.1, 22, 3.72, 4.45, D - 0.06, 0.12, 0xdadad2);
  Q(1.3, 4.4, 1.9, 2.7, D - 0.04, 'liso', 0xd8c928);
  letras('MONTALLANTAS', 1.42, 4.35, 2.05, 2.55, D - 0.06, 0.06, 0x1c1c1a);
  Q(12.42, 16.98, 2.92, 3.4, D - 0.02, 'liso', 0xc9cc3a);
  letras('AUTOLAVADO', 13.4, 16.8, 3.0, 3.31, D - 0.05, 0.055, 0x1c1c1a);

  // Chamfered right corner, side, back and left walls
  const f0 = P(0, 0, D), f1 = P(31, 0, D);
  const A = [f0[0], f0[2]], B = [f1[0], f1[2]];
  const C = [30.75, 6.85], E = [32.4, 7.1], G = [31.75, 13.1], K = [0.07, 24.8];
  for (const [y0, y1, c] of bandas) {
    muro(B, C, y0, y1, 'liso', c);
    muro(C, E, y0, y1, 'liso', c);
  }
  muro(E, G, 0, 3.7, 'concreto', 0x9b9c99);
  muro(E, G, 3.7, 4.0, 'liso', 0x2f3f78);
  muro(E, G, 4.0, 4.35, 'liso', 0xdededb);
  muro(E, G, 4.35, H, 'liso', ROJO);
  const lado = (t0, t1, y0, y1, mat, col) => {
    const q = t => [E[0] + (G[0] - E[0]) * t + 0.04, E[1] + (G[1] - E[1]) * t];
    muro(q(t0), q(t1), y0, y1, mat, col);
  };
  lado(0.08, 0.42, 0, 2.9, 'metal', 0x6d7276);
  lado(0.5, 0.62, 0, 2.3, 'metal', 0x4b4f52);
  lado(0.7, 0.93, 1.1, 2.6, 'vidrio', VID);
  muro(G, K, 0, H, 'concreto', GRIS);
  muro(K, A, 0, H, 'concreto', 0xa3a29c);

  // Roof and front parapet thickness
  const R = (a, b, c, d) => cuad([a[0], YR, a[1]], [b[0], YR, b[1]], [c[0], YR, c[1]], [d[0], YR, d[1]], 'concreto', 0x7f7f7b);
  R(A, B, G, K);
  R(B, C, E, G);
  Q(0.1, 31, YR, H, 0.42, 'liso', 0x4a4a46);
  cuad(P(0, H, D), P(31, H, D), P(31, H, 0.42), P(0.1, H, 0.42), 'concreto', 0x5b5a55);

  // White barrel-vaulted shed behind the parapet
  const N = 14, vs0 = 2, vs1 = 10.2, vd0 = 1.5, vd1 = 6;
  const arco = i => {
    const t = Math.PI * i / N;
    return [(vs0 + vs1) / 2 - Math.cos(t) * (vs1 - vs0) / 2, 5.0 + Math.sin(t) * 2.5];
  };
  for (let i = 0; i < N; i++) {
    const [sa, ya] = arco(i), [sb, yb] = arco(i + 1);
    const c = i % 2 ? 0xd3d4ce : 0xc4c6c0;
    for (const d of [vd0, vd1])
      cuad(P(sa, YR, d), P(sb, YR, d), P(sb, yb, d), P(sa, ya, d), 'liso', c);
    cuad(P(sa, ya, vd0 - 0.1), P(sb, yb, vd0 - 0.1), P(sb, yb, vd1), P(sa, ya, vd1), 'metal', BLAN);
  }
  for (const s of [vs0, vs1])
    cuad(P(s, YR, vd0), P(s, YR, vd1), P(s, 5, vd1), P(s, 5, vd0), 'liso', BLAN);
  Q(8.0, 8.9, 5.3, 6.1, vd0 - 0.04, 'vidrio', VID);
  prisma(7.4, 11, 0.6, 1.3, YR, 5.35, 'liso', 0x35a58a); // green tarpaulin

  // Grey block; its low clerestory glazing is inferred
  caja(10.8, 18, YR, 8.0, 14.9, 18.0, 'ladrillo', 0x7d7e7e);
  caja(10.75, 18.05, 8.0, 8.12, 14.85, 18.05, 'concreto', 0x999994);
  ventana('frente', 11.2, 17.7, 4.8, 6.1, 14.9, { vidrio: VID, marco: 0x5a5c5b, nx: 6 });
  ventana('der', 15.4, 17.4, 5.2, 6.8, 18, { vidrio: VID, marco: BLAN, nx: 2 });

  // Upper room on the right (window strip partly inferred)
  caja(21.2, 28, YR, 7.1, 11.3, 14.4, 'concreto', 0xa9aaa6);
  caja(21.1, 28.1, 7.1, 7.25, 11.2, 14.45, 'concreto', 0x74746f);
  ventana('frente', 21.5, 27.7, 5.2, 6.75, 11.3, { vidrio: VID, marco: BLAN, nx: 6 });
  ventana('der', 11.8, 13.8, 5.3, 6.6, 28, { vidrio: VID, marco: BLAN, nx: 2 });

  // Water tanks
  const tanque = (cx, cz, y0, y1, r, col) => {
    for (let i = 0; i < 10; i++) {
      const a = Math.PI * 2 * i / 10, b = Math.PI * 2 * (i + 1) / 10;
      const p = [cx + r * Math.cos(a), cz + r * Math.sin(a)], q = [cx + r * Math.cos(b), cz + r * Math.sin(b)];
      muro(p, q, y0, y1, 'liso', col);
      cuad([p[0], y1, p[1]], [q[0], y1, q[1]], [cx, y1 + 0.18, cz], [cx, y1 + 0.18, cz], 'liso', col);
    }
  };
  tanque(22.5, 12.9, 7.25, 8.5, 0.65, 0x46494a);
  tanque(24.2, 12.9, 7.25, 8.5, 0.65, 0x46494a);
  tanque(16.8, 16.4, 8.12, 9.3, 0.65, 0x8b9294);

  // Blue rooftop signs on posts
  const letrero = (x0, x1, y0, y1, z, txt) => {
    caja(x0, x1, y0, y1, z, z + 0.1, 'metal', AZUL);
    aviso('frente', x0 + 0.03, x1 - 0.03, y0 + 0.03, y1 - 0.03, z - 0.02, txt, { fondo: AZUL, tinta: 0xf0f0f0 });
    for (const x of [x0 + 0.15, x1 - 0.23]) caja(x, x + 0.08, YR, y0, z + 0.01, z + 0.09, 'metal', 0x55585a);
  };
  letrero(15.7, 18.1, 5.3, 5.95, 12.9, 'BALANCEO');
  letrero(18.4, 20.9, 5.3, 5.95, 12.9, 'ACCESORIOS');
  letrero(22.0, 25.0, 4.75, 5.2, 10.9, 'SINCRONIZACION');

  // Corner signs
  caja(31.0, 32.2, 2.2, 4.4, 6.88, 7.2, 'liso', ROJO);
  aviso('frente', 31.03, 32.17, 3.7, 4.35, 6.86, 'LUBRICANTES', { fondo: ROJO, tinta: 0xffffff });
  aviso('frente', 31.03, 32.17, 2.98, 3.62, 6.86, 'FRENOS', { fondo: ROJO, tinta: 0xffffff });
  aviso('frente', 31.03, 32.17, 2.25, 2.9, 6.86, 'SUSPENSION', { fondo: ROJO, tinta: 0xffffff });
  caja(30.95, 32.25, 4.7, 5.6, 6.9, 7.2, 'liso', 0xeeeeee);
  aviso('frente', 30.98, 32.22, 5.0, 5.57, 6.88, 'Mobil', { fondo: 0xf4f4f4, tinta: 0x1d3f94 });
  aviso('frente', 30.98, 32.22, 4.72, 4.98, 6.88, 'CAMBIO DE ACEITE', { fondo: ROJO, tinta: 0xffffff });

  // Lattice telecom tower
  const TX = 19.4, TZ = 15.3;
  const barra = (p, q, w, col) => {
    const v = [0, 1, 2].map(i => Math.abs(q[i] - p[i]));
    const ejes = [0, 1, 2].sort((a, b) => v[a] - v[b]);
    for (const e of [ejes[0], ejes[1]]) {
      const m = (r, k) => r.map((n, i) => i === e ? n + k * w / 2 : n);
      cuad(m(p, -1), m(q, -1), m(q, 1), m(p, 1), 'metal', col);
    }
  };
  const semi = y => y > 22.5 ? 0.65 : 1.1 - 0.45 * (y - YR) / (22.5 - YR);
  const esq = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  const nodo = (k, y) => [TX + esq[k][0] * semi(y), y, TZ + esq[k][1] * semi(y)];
  const niveles = 17, yTop = 27.6;
  for (let j = 0; j < niveles; j++) {
    const y0 = YR + (yTop - YR) * j / niveles, y1 = YR + (yTop - YR) * (j + 1) / niveles;
    for (let k = 0; k < 4; k++) {
      const n = (k + 1) % 4;
      barra(nodo(k, y0), nodo(k, y1), 0.16, ACERO);
      barra(nodo(k, y1), nodo(n, y1), 0.08, ACERO);
      barra(nodo(k, y0), nodo(n, y1), 0.07, ACERO);
      barra(nodo(n, y0), nodo(k, y1), 0.07, ACERO);
    }
  }
  // Cable ladder
  barra([TX, YR, TZ - 0.6], [TX, yTop, TZ - 0.6], 0.22, 0x6f777c);
  for (let j = 1; j <= niveles; j++) {
    const y = YR + (yTop - YR) * j / niveles;
    barra([TX, y, TZ - semi(y)], [TX, y, TZ - 0.55], 0.06, ACERO);
  }
  // Antenna rings
  const an = (i, r, y) => [TX + r * Math.cos(Math.PI * (i + 0.5) / 4), y, TZ + r * Math.sin(Math.PI * (i + 0.5) / 4)];
  for (const y of [22.6, 24.2, 25.7, 27.2]) {
    for (let i = 0; i < 8; i++) barra(an(i, 1.35, y), an(i + 1, 1.35, y), 0.08, ACERO);
    for (let k = 0; k < 4; k++) {
      const p = [TX + esq[k][0] * 0.65, y, TZ + esq[k][1] * 0.65];
      const q = [TX + esq[k][0] * 0.96, y, TZ + esq[k][1] * 0.96];
      barra(p, q, 0.08, ACERO);
    }
  }
  for (let i = 0; i < 8; i++) {
    const a = an(i, 1.35, 0);
    barra([a[0], 22.3, a[2]], [a[0], 24.6, a[2]], 0.08, ACERO);
    barra([a[0], 25.4, a[2]], [a[0], 28.0, a[2]], 0.08, ACERO);
    if (i % 3 !== 1) caja(a[0] - 0.16, a[0] + 0.16, 22.7, 24.8, a[2] - 0.1, a[2] + 0.1, 'liso', 0xd8dad5);
    if (i % 2 === 0) caja(a[0] - 0.14, a[0] + 0.14, 25.8, 27.8, a[2] - 0.1, a[2] + 0.1, 'liso', 0xd8dad5);
  }
  // Lightning rod
  barra([TX - 0.65, yTop, TZ], [TX + 0.65, yTop, TZ], 0.1, ACERO);
  barra([TX, yTop - 0.05, TZ], [TX, 29.2, TZ], 0.07, ACERO);
}
