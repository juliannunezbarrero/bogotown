export const medidas = { ancho: 28.9, fondo: 41.1, alto: 10.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xeeeeea, ZOCALO = 0xb7a27e, PIEDRA = 0xc2ab84, VERDE = 0x1d4634;
  const TEJA = 0xa9583c, TEJA2 = 0x8a4530, MARCO = 0x8b9190, VIDRIO = 0x4d5a60;
  const S = 0.22, H = 7.85;
  const Y1 = 2.35, Y2 = 4.3, Y3 = 5.6, Y4 = 7.3;

  // box standing on wall plane p and projecting d metres outwards
  function bx(cara, a0, a1, y0, y1, p, d, mat, col) {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  }
  function pt(cara, a, y, p, d) {
    if (cara === 'frente') return [a, y, p - d];
    if (cara === 'fondo') return [a, y, p + d];
    if (cara === 'izq') return [p - d, y, a];
    return [p + d, y, a];
  }
  function fuera(cara, p, d) {
    return (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  }

  // wall skin with really recessed windows; p = core plane
  function muro(cara, a0, a1, p, grupos, w, nx, ny) {
    const cs = [];
    for (const g of grupos) for (const c of g) cs.push(c);
    bx(cara, a0, a1, 0, Y1, p, S, 'liso', BLANCO);
    bx(cara, a0, a1, Y2, Y3, p, S, 'liso', BLANCO);
    bx(cara, a0, a1, Y4, H, p, S, 'liso', BLANCO);
    const niveles = [[Y1, Y2], [Y3, Y4]];
    for (const n of niveles) {
      let a = a0;
      for (const c of cs) {
        bx(cara, a, c - w / 2, n[0], n[1], p, S, 'liso', BLANCO);
        ventana(cara, c - w / 2, c + w / 2, n[0], n[1], p,
          { vidrio: VIDRIO, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: nx, ny: ny });
        a = c + w / 2;
      }
      bx(cara, a, a1, n[0], n[1], p, S, 'liso', BLANCO);
    }
    const q = fuera(cara, p, S);
    bx(cara, a0, a1, Y3 - 0.15, Y3, q, 0.07, 'liso', BLANCO);
    for (const g of grupos)
      bx(cara, g[0] - w / 2 - 0.12, g[g.length - 1] + w / 2 + 0.12, Y1 - 0.12, Y1, q, 0.08, 'liso', BLANCO);
  }

  // green downpipe with the slanted top running out to the gutter
  function bajante(cara, a, q, vuelo) {
    bx(cara, a - 0.06, a + 0.06, 0, 7.15, q, 0.13, 'metal', VERDE);
    const l = a - 0.06, r = a + 0.06;
    cuad(pt(cara, l, 7.05, q, 0.13), pt(cara, r, 7.05, q, 0.13), pt(cara, r, 7.86, q, vuelo), pt(cara, l, 7.86, q, vuelo), 'metal', VERDE);
    for (const s of [l, r])
      cuad(pt(cara, s, 7.02, q, 0.13), pt(cara, s, 7.15, q, 0.0), pt(cara, s, 7.9, q, vuelo - 0.14), pt(cara, s, 7.86, q, vuelo), 'metal', VERDE);
  }

  function alero(x0, x1, z0, z1) {
    caja(x0, x1, 7.8, 7.92, z0, z1, 'liso', 0xe4e4df);
    caja(x0, x1, 7.92, 8.1, z0, z1, 'metal', VERDE);
  }

  // hipped clay tile roof with tile courses
  function faldones(x0, x1, z0, z1, pend) {
    const m = Math.min(x1 - x0, z1 - z0) / 2 - 0.06;
    const y = 8.1, h = m * pend;
    const e = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
    const c = [[x0 + m, z0 + m], [x1 - m, z0 + m], [x1 - m, z1 - m], [x0 + m, z1 - m]];
    const P = (i, t, up) => [
      e[i][0] + (c[i][0] - e[i][0]) * t, y + h * t + up, e[i][1] + (c[i][1] - e[i][1]) * t];
    const n = Math.max(3, Math.round(m / 0.75));
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(P(i, 0, 0), P(j, 0, 0), P(j, 1, 0), P(i, 1, 0), 'liso', TEJA);
      for (let k = 0; k < n; k++) {
        const t = (k + 0.5) / n, u = t + 0.13 / m;
        if (u < 1) cuad(P(i, t, 0.02), P(j, t, 0.02), P(j, u, 0.02), P(i, u, 0.02), 'liso', TEJA2);
      }
    }
    caja(x0 + m - 0.08, x1 - m + 0.08, y + h - 0.08, y + h + 0.1, z0 + m - 0.08, z1 - m + 0.08, 'liso', TEJA2);
  }

  // ---------- solid volumes ----------
  caja(1.02, 27.88, 0, H, 1.72, 10.4, 'liso', BLANCO);
  caja(1.02, 5.9, 0, H, 1.22, 1.8, 'liso', BLANCO);
  caja(23.0, 27.88, 0, H, 1.22, 1.8, 'liso', BLANCO);
  caja(1.02, 5.0, 0, H, 10.4, 14.9, 'liso', BLANCO);
  caja(23.3, 27.88, 0, H, 10.4, 14.9, 'liso', BLANCO);
  caja(23.3, 27.5, 0, H, 14.9, 25.0, 'liso', BLANCO);
  caja(1.02, 27.88, 0, H, 25.0, 40.3, 'liso', BLANCO);
  caja(1.02, 5.0, 0, H, 21.6, 25.0, 'liso', BLANCO);

  // ---------- main facade ----------
  muro('frente', 0.8, 5.9, 1.22, [[3.15, 4.8]], 1.25, 3, 4);
  muro('frente', 23.0, 28.1, 1.22, [[24.1, 25.75]], 1.25, 3, 4);
  muro('frente', 5.9, 12.3, 1.72, [[6.75], [8.3, 9.85], [11.4]], 1.1, 3, 4);
  muro('frente', 16.6, 23.0, 1.72, [[17.5], [19.05, 20.6], [22.15]], 1.1, 3, 4);

  // stone plinth and its vents
  bx('frente', 0.8, 5.96, 0, 1.2, 1.0, 0.06, 'ladrillo', ZOCALO);
  bx('frente', 22.94, 28.1, 0, 1.2, 1.0, 0.06, 'ladrillo', ZOCALO);
  bx('frente', 5.9, 12.3, 0, 1.2, 1.5, 0.06, 'ladrillo', ZOCALO);
  bx('frente', 16.6, 23.0, 0, 1.2, 1.5, 0.06, 'ladrillo', ZOCALO);
  for (const c of [3.15, 4.8, 24.1, 25.75]) {
    bx('frente', c - 0.42, c + 0.42, 0.78, 1.08, 0.94, 0.03, 'metal', 0x777a76);
    bx('frente', c - 0.36, c + 0.36, 0.83, 1.03, 0.91, 0.01, 'metal', 0x2f3331);
  }
  for (const c of [6.75, 8.6, 20.3, 22.15]) {
    bx('frente', c - 0.36, c + 0.36, 0.78, 1.06, 1.44, 0.03, 'metal', 0x4a4e4b);
  }

  // downpipes on the front
  bajante('frente', 2.0, 1.0, 0.86);
  bajante('frente', 26.9, 1.0, 0.86);
  for (const x of [7.52, 10.62, 18.28, 21.38]) bajante('frente', x, 1.5, 1.35);

  // tapered stone buttresses with tile caps at both corners
  for (const b of [[0.8, 1.65], [27.25, 28.1]]) {
    const x0 = b[0], x1 = b[1], zb = 0.12, zt = 0.6, yt = 4.65;
    cuad([x0, 0, zb], [x1, 0, zb], [x1, yt, zt], [x0, yt, zt], 'ladrillo', PIEDRA);
    for (const x of [x0, x1])
      cuad([x, 0, zb], [x, 0, 1.02], [x, yt, 1.02], [x, yt, zt], 'ladrillo', PIEDRA);
    caja(x0 - 0.08, x1 + 0.08, yt - 0.03, yt + 0.07, zt - 0.14, 1.02, 'liso', TEJA2);
    inclinado(x0 - 0.08, x1 + 0.08, yt + 0.07, zt - 0.14, yt + 0.27, 1.0, 'liso', TEJA);
    for (let k = 0; k < 4; k++) {
      const c = x0 + 0.08 + k * 0.23;
      caja(c - 0.06, c + 0.06, yt + 0.04, yt + 0.15, zt - 0.18, zt + 0.12, 'liso', TEJA);
    }
  }

  // letting poster behind the grille
  aviso('frente', 25.27, 26.23, 2.85, 3.85, 1.12, 'ARRIENDO OFICINAS', { fondo: 0xf1e9dd, tinta: 0xc9452b });

  // ---------- central stone entrance bay ----------
  const bx0 = 12.3, bx1 = 16.6, zf = -0.5, cx = 14.45, piso = 1.2;
  caja(bx0, bx1, 0, piso, zf, 1.74, 'ladrillo', PIEDRA);
  caja(bx0, bx1, 3.8, H, zf, 1.74, 'ladrillo', PIEDRA);
  caja(bx0, bx1, piso, 3.8, 1.6, 1.74, 'ladrillo', 0xa8946f);
  caja(bx0, cx - 0.8, piso, 3.8, zf, -0.1, 'ladrillo', PIEDRA);
  caja(cx + 0.8, bx1, piso, 3.8, zf, -0.1, 'ladrillo', PIEDRA);
  // front arch
  for (let i = 0; i < 10; i++) {
    const a = -0.8 + i * 0.16, mid = a + 0.08;
    const y = 3.0 + Math.sqrt(0.64 - mid * mid) - 0.03;
    caja(cx + a, cx + a + 0.16, y, 3.8, zf, -0.1, 'ladrillo', PIEDRA);
  }
  caja(cx - 0.8, cx + 0.8, piso, 2.05, zf + 0.06, -0.16, 'ladrillo', PIEDRA);
  caja(cx - 0.8, cx + 0.8, 2.05, 2.13, zf, -0.1, 'concreto', 0xcdbb98);
  // side arches over the stairs
  for (const s of [[bx0, bx0 + 0.4], [bx1 - 0.4, bx1]]) {
    caja(s[0], s[1], piso, 3.8, -0.1, 0.15, 'ladrillo', PIEDRA);
    caja(s[0], s[1], piso, 3.8, 1.35, 1.6, 'ladrillo', PIEDRA);
    for (let i = 0; i < 8; i++) {
      const a = -0.6 + i * 0.15, mid = a + 0.075;
      const y = 3.0 + Math.sqrt(0.36 - mid * mid) - 0.03;
      caja(s[0], s[1], y, 3.8, 0.75 + a, 0.9 + a, 'ladrillo', PIEDRA);
    }
  }
  // wooden door inside the porch
  caja(cx - 0.65, cx + 0.65, piso, 3.45, 1.52, 1.6, 'liso', 0x4b3324);
  caja(cx - 0.02, cx + 0.02, piso, 3.4, 1.49, 1.52, 'liso', 0x2e1f16);
  ventana('frente', cx - 0.5, cx - 0.1, 2.3, 3.2, 1.52, { vidrio: VIDRIO, marco: 0x38261a, grosor: 0.05, saliente: 0.03 });
  ventana('frente', cx + 0.1, cx + 0.5, 2.3, 3.2, 1.52, { vidrio: VIDRIO, marco: 0x38261a, grosor: 0.05, saliente: 0.03 });
  // upper windows of the bay
  for (const c of [cx - 0.8, cx + 0.8])
    ventana('frente', c - 0.55, c + 0.55, Y3, Y4, zf, { vidrio: VIDRIO, marco: MARCO, grosor: 0.08, saliente: 0.08, nx: 3, ny: 4 });
  bx('frente', cx - 1.55, cx + 1.55, Y3 - 0.15, Y3, zf, 0.12, 'concreto', 0xcdbb98);

  // twin side stairs with sloping stone parapets
  for (const lado of [-1, 1]) {
    const X = d => lado < 0 ? bx0 - d : bx1 + d;
    const cj = (d0, d1, y0, y1, z0, z1, m, c) =>
      caja(Math.min(X(d0), X(d1)), Math.max(X(d0), X(d1)), y0, y1, z0, z1, m, c);
    for (let i = 0; i < 7; i++)
      cj(i * 0.3, (i + 1) * 0.3, 0, piso * (7 - i) / 7, -0.12, 1.5, 'concreto', i % 2 ? 0xa3977f : 0xaea28a);
    const L = 2.35, ya = 2.1, yb = 0.55;
    for (const z of [-0.45, -0.1])
      cuad([X(0), 0, z], [X(L), 0, z], [X(L), yb, z], [X(0), ya, z], 'ladrillo', PIEDRA);
    cuad([X(L), 0, -0.45], [X(L), 0, -0.1], [X(L), yb, -0.1], [X(L), yb, -0.45], 'ladrillo', PIEDRA);
    cuad([X(0), ya, -0.45], [X(L), yb, -0.45], [X(L), yb, -0.1], [X(0), ya, -0.1], 'concreto', 0xd0be9b);
    // stone dado climbing along the wall
    cuad([X(0), 1.1, 1.43], [X(2.5), 1.1, 1.43], [X(2.5), 1.2, 1.43], [X(0), 2.22, 1.43], 'ladrillo', ZOCALO);
    cuad([X(0), 2.22, 1.43], [X(2.5), 1.2, 1.43], [X(2.5), 1.2, 1.5], [X(0), 2.22, 1.5], 'concreto', 0xd0be9b);
  }

  // ---------- side facades of the front block ----------
  const lat = [[3.0, 4.6], [7.6, 9.2], [12.1, 13.6]];
  muro('izq', 1.22, 14.9, 1.02, lat, 1.0, 3, 4);
  muro('der', 1.22, 14.9, 27.88, lat, 1.0, 3, 4);
  for (const z of [6.1, 10.7]) {
    bajante('izq', z, 0.8, 0.76);
    bajante('der', z, 28.1, 0.76);
  }
  for (const z of [3.8, 8.4, 12.85]) {
    bx('izq', z - 0.2, z + 0.2, 0.7, 0.95, 0.8, 0.03, 'metal', 0xb5b7b3);
    bx('der', z - 0.2, z + 0.2, 0.7, 0.95, 28.1, 0.03, 'metal', 0xb5b7b3);
  }

  // ---------- courtyard, connecting wing and rear block ----------
  muro('fondo', 5.0, 23.3, 10.4, [[7.2, 8.9], [12.0, 13.7], [16.8, 18.5]], 1.1, 2, 2);
  muro('fondo', 0.8, 5.0, 14.9, [[2.1, 3.7]], 1.0, 2, 2);
  muro('der', 10.62, 14.9, 5.0, [[12.8]], 1.0, 2, 2);
  muro('der', 14.9, 25.0, 27.5, [[17.0, 18.6], [21.6, 23.2]], 1.0, 2, 2);
  muro('izq', 10.62, 24.78, 23.3, [[13.0, 14.6], [17.4, 19.0], [21.6, 23.2]], 1.0, 2, 2);
  bajante('der', 20.1, 27.72, 0.64);
  muro('frente', 5.0, 23.3, 25.0, [[7.2, 8.9], [12.0, 13.7], [16.8, 18.5]], 1.1, 2, 2);
  muro('frente', 0.8, 5.0, 21.6, [[2.1, 3.7]], 1.0, 2, 2);
  muro('izq', 21.6, 40.3, 1.02, [[23.6, 25.2], [28.6, 30.2], [33.4, 35.0], [37.6, 39.0]], 1.0, 2, 2);
  muro('der', 25.0, 40.3, 27.88, [[26.9, 28.5], [31.9, 33.5], [36.9, 38.5]], 1.0, 2, 2);
  muro('fondo', 0.8, 28.1, 40.3, [[3.2, 4.9], [9.2, 10.9], [18.0, 19.7], [24.0, 25.7]], 1.2, 2, 2);
  for (const z of [26.9, 31.8, 36.3]) bajante('izq', z, 0.8, 0.76);
  for (const z of [30.2, 35.2]) bajante('der', z, 28.1, 0.76);
  for (const x of [7.0, 14.45, 21.9]) bajante('fondo', x, 40.52, 0.55);

  // back door
  bx('fondo', 13.0, 14.0, 0, 2.2, 40.52, 0.05, 'liso', VERDE);

  // ---------- eaves ----------
  alero(0, 28.9, 0.1, 10.9);
  alero(0, 5.5, 10.9, 15.4);
  alero(22.75, 28.9, 10.9, 15.4);
  alero(22.75, 28.4, 15.4, 24.5);
  alero(0, 28.9, 24.5, 41.1);
  alero(0, 5.6, 21.1, 24.5);
  alero(11.7, 17.2, -1.2, 0.1);

  // ---------- clay tile roofs ----------
  faldones(0.03, 28.87, 0.13, 10.87, 0.42);
  faldones(0.03, 5.47, 2.6, 15.37, 0.42);
  faldones(22.78, 28.87, 2.3, 15.37, 0.42);
  faldones(22.78, 28.37, 11.5, 31.0, 0.32);
  faldones(0.03, 28.87, 24.53, 41.07, 0.28);
  faldones(0.03, 5.57, 21.13, 30.0, 0.3);
  faldones(11.73, 17.17, -1.17, 5.6, 0.42);
}
