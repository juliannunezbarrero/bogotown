export const medidas = { ancho: 136.9, fondo: 164.5, alto: 11.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Outline, left to right as seen from outside
  const lot = [[133.9,54.2],[136.9,88.5],[125.1,129.1],[109.9,148.8],[83.4,162.3],[37.9,158.2],[15,140.4],[2.8,113],[0.1,73.4],[5.7,47],[26.8,16.6],[51.3,4.2],[84.7,3.1],[108.6,14.8]];
  const cx = 68.5, cz = 83;
  const P = lot.map(([x, z]) => {
    const l = Math.hypot(cx - x, cz - z);
    return [x + (cx - x) * 0.8 / l, z + (cz - z) * 0.8 / l];
  });
  const N = P.length;
  const CREMA = 0xddd2ba, CREMA2 = 0xc9bc9f, TEJA = 0xa8674c, OSCURO = 0x2b2a2a;

  // Ground slab tying everything together
  for (let i = 0; i < N; i += 2) {
    const a = P[i], b = P[(i + 1) % N], c = P[(i + 2) % N];
    cuad([cx, 0.08, cz], [a[0], 0.08, a[1]], [b[0], 0.08, b[1]], [c[0], 0.08, c[1]], 'liso', 0x75805a);
  }

  // Local frame of an oblique wall: s along, d outward
  function marco(A, B) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const tx = (B[0] - A[0]) / L, tz = (B[1] - A[1]) / L;
    const q = (s, y, d) => [A[0] + tx * s + tz * d, y, A[1] + tz * s - tx * d];
    return { L, q };
  }
  function obox(q, s0, s1, y0, y1, d0, d1, mat, col, tapa, atras) {
    cuad(q(s0, y0, d1), q(s1, y0, d1), q(s1, y1, d1), q(s0, y1, d1), mat, col);
    cuad(q(s0, y0, d0), q(s0, y0, d1), q(s0, y1, d1), q(s0, y1, d0), mat, col);
    cuad(q(s1, y0, d1), q(s1, y0, d0), q(s1, y1, d0), q(s1, y1, d1), mat, col);
    if (tapa) cuad(q(s0, y1, d1), q(s1, y1, d1), q(s1, y1, d0), q(s0, y1, d0), mat, col);
    if (atras) cuad(q(s1, y0, d0), q(s0, y0, d0), q(s0, y1, d0), q(s1, y1, d0), mat, col);
  }

  function muro(A, B, H, izquierda, detalle, galeria) {
    const { L, q } = marco(A, B);
    const cMuro = izquierda ? 0xe3bd6c : 0xf3ece0;
    const cCorn = izquierda ? 0xdba867 : 0xe2b878;
    const cLad = izquierda ? 0x94492f : 0xb96f5b;
    const cPil = izquierda ? 0x8c432f : 0xb3664f;
    const cTapa = izquierda ? 0x716a60 : 0xcbb59b;
    const cZoc = izquierda ? 0xc9a865 : 0xe8d3a0;
    obox(q, 0, L, 0, H, -0.5, 0, 'liso', cMuro, true, true);
    obox(q, -0.03, L + 0.03, 0, 0.42, -0.1, 0.09, 'concreto', cZoc, true, false);
    obox(q, -0.03, L + 0.03, H - 0.52, H - 0.3, -0.1, 0.1, 'liso', cCorn, false, false);
    obox(q, -0.06, L + 0.06, H - 0.3, H - 0.1, -0.1, 0.22, 'liso', cCorn, false, false);
    cuad(q(-0.06, H - 0.3, 0), q(L + 0.06, H - 0.3, 0), q(L + 0.06, H - 0.3, 0.22), q(-0.06, H - 0.3, 0.22), 'liso', cCorn);
    obox(q, -0.09, L + 0.09, H - 0.1, H + 0.08, -0.6, 0.33, 'concreto', cTapa, true, true);
    cuad(q(-0.09, H - 0.1, 0.2), q(L + 0.09, H - 0.1, 0.2), q(L + 0.09, H - 0.1, 0.33), q(-0.09, H - 0.1, 0.33), 'concreto', cTapa);

    const n = Math.max(1, Math.round(L / 6)), paso = L / n;
    for (let i = 0; i <= n; i++) {
      const s = Math.min(L - 0.4, Math.max(0.4, i * paso));
      obox(q, s - 0.35, s + 0.35, 0.3, H - 0.5, 0, 0.13, 'ladrillo', cPil, false, false);
      if (detalle) {
        obox(q, s - 0.4, s + 0.4, 0, 0.45, 0, 0.17, 'concreto', cZoc, true, false);
        obox(q, s - 0.46, s + 0.46, H - 0.52, H - 0.1, 0, 0.28, 'liso', cCorn, false, false);
        if (izquierda) obox(q, s - 0.42, s + 0.42, H + 0.05, H + 0.72, -0.55, 0.15, 'concreto', 0x8b8375, true, true);
      }
    }
    for (let i = 0; i < n; i++) {
      const s = (i + 0.5) * paso, yc = H * 0.47;
      const w = paso * 0.375, wi = w * 0.69, e = 0.03;
      const placa = (a, b, h) => cuad(q(a, yc - h, e), q(b, yc - h, e), q(b, yc + h, e), q(a, yc + h, e), 'ladrillo', cLad);
      placa(s - wi, s + wi, 1.24);
      placa(s - w, s - wi, 0.77);
      placa(s + wi, s + w, 0.77);
      // White medallion with brick-coloured cross pattée
      const m = detalle ? 12 : 8, r = 0.82, dd = detalle ? 0.1 : 0.06;
      const pt = (k, d) => {
        const a = (k + 0.5) * 2 * Math.PI / m;
        return q(s + r * Math.cos(a), yc + r * Math.sin(a), d);
      };
      for (let k = 1; k < m - 1; k += 2) cuad(pt(0, dd), pt(k, dd), pt(k + 1, dd), pt(k + 2, dd), 'liso', 0xf1ede4);
      if (detalle) for (let k = 0; k < m; k++) cuad(pt(k, 0), pt(k + 1, 0), pt(k + 1, dd), pt(k, dd), 'liso', 0xdcd5c8);
      const tramos = detalle ? [[0, 0.12, 0.32, 0.14], [0.32, 0.14, 0.66, 0.36]] : [[0, 0.1, 0.66, 0.34]];
      for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
        for (const [r0, h0, r1, h1] of tramos) {
          const c = (rr, h) => q(s + dx * rr - dy * h, yc + dy * rr + dx * h, dd + 0.025);
          cuad(c(r0, -h0), c(r1, -h1), c(r1, h1), c(r0, h0), 'liso', cLad);
        }
      }
    }
    // Burial-vault gallery leaning on the inside of the wall
    if (galeria) {
      const yi = 2.9, ya = H - 0.45, g = -4.6;
      cuad(q(0, 0, g), q(L, 0, g), q(L, yi, g), q(0, yi, g), 'liso', 0xe9e2d3);
      cuad(q(0, ya, -0.5), q(L, ya, -0.5), q(L, yi, g - 0.3), q(0, yi, g - 0.3), 'liso', TEJA);
      cuad(q(0, 0, -0.5), q(0, 0, g), q(0, yi, g), q(0, ya, -0.5), 'liso', 0xe9e2d3);
      cuad(q(L, 0, -0.5), q(L, 0, g), q(L, yi, g), q(L, ya, -0.5), 'liso', 0xe9e2d3);
      for (let i = 0; i < n; i++) {
        const a = (i + 0.18) * paso, b = (i + 0.82) * paso;
        cuad(q(a, 0.3, g - 0.03), q(b, 0.3, g - 0.03), q(b, 2.4, g - 0.03), q(a, 2.4, g - 0.03), 'liso', 0x8d877c);
      }
    }
  }

  const HA = 4.4, HB = 3.8;
  const iF = 11; // front edge: 51.3 -> 84.7
  const zF = x => P[iF][1] + (P[iF + 1][1] - P[iF][1]) * (x - P[iF][0]) / (P[iF + 1][0] - P[iF][0]);
  for (let i = 0; i < N; i++) {
    if (i === iF) continue;
    const A = P[i], B = P[(i + 1) % N];
    const izquierda = i >= 6 && i <= 10;
    const detalle = i === 9 || i === 10 || i === 12 || i === 13;
    const H = (i === 13 || i <= 5) ? HB : HA;
    muro(A, B, H, izquierda, detalle, true);
  }
  // Front edge: a bay on either side of the forecourt
  const xL = 57.6, xR = 79;
  muro(P[iF], [xL, zF(xL)], HA, true, true, false);
  muro([xR, zF(xR)], P[iF + 1], HA, false, true, false);
  // Walls returning to the entrance
  const zl = zF(xL) + 0.03, zr = zF(xR) + 0.03;
  caja(xL - 0.5, xL, 0, HA, zl, 15, 'liso', 0xe3bd6c);
  caja(xR, xR + 0.5, 0, HA, zr, 15, 'liso', 0xf3ece0);
  caja(xL - 0.6, xL + 0.15, HA - 0.5, HA - 0.08, zl, 15, 'liso', 0xdba867);
  caja(xR - 0.15, xR + 0.6, HA - 0.5, HA - 0.08, zr, 15, 'liso', 0xe2b878);
  caja(xL - 0.65, xL + 0.22, HA - 0.08, HA + 0.1, zl, 15.05, 'concreto', 0x716a60);
  caja(xR - 0.22, xR + 0.65, HA - 0.08, HA + 0.1, zr, 15.05, 'concreto', 0xcbb59b);
  pano('der', zl + 0.8, zl + 3.2, 0.9, 3.3, xL + 0.03, 'ladrillo', 0x94492f);
  pano('izq', zr + 0.8, zr + 3.2, 0.9, 3.3, xR - 0.03, 'ladrillo', 0xb96f5b);

  // Forecourt and fence
  techo(xL, xR, 5.3, 16, 0.12, 'concreto', 0x9d978c);
  baranda('frente', xL, 65.3, 0, 5.05, { alto: 2.3, color: OSCURO, cada: 0.28 });
  baranda('frente', 71.3, xR, 0, 4.4, { alto: 2.3, color: OSCURO, cada: 0.28 });
  caja(65.2, 65.8, 0, 2.7, 4.75, 5.35, 'concreto', CREMA2);
  caja(65.1, 65.9, 2.7, 2.9, 4.65, 5.45, 'concreto', CREMA);
  caja(70.8, 71.4, 0, 2.7, 4.3, 4.9, 'concreto', CREMA2);
  caja(70.7, 71.5, 2.7, 2.9, 4.2, 5.0, 'concreto', CREMA);

  // ---- Entrance portal ----
  const X = 68.3, Z0 = 8, Z1 = 12.5;
  caja(X - 4.5, X - 1.6, 0, 6.4, Z0, Z1, 'liso', CREMA);
  caja(X + 1.6, X + 4.5, 0, 6.4, Z0, Z1, 'liso', CREMA);
  caja(X - 1.6, X + 1.6, 5, 6.4, Z0, Z1, 'liso', CREMA);
  // Arched head, front and back
  const na = 10;
  for (let k = 0; k < na; k++) {
    const a0 = Math.PI * (1 - k / na), a1 = Math.PI * (1 - (k + 1) / na);
    const xa = X + 1.6 * Math.cos(a0), xb = X + 1.6 * Math.cos(a1);
    const ya = 3.4 + 1.6 * Math.sin(a0), yb = 3.4 + 1.6 * Math.sin(a1);
    for (const z of [Z0, Z1]) cuad([xa, ya, z], [xb, yb, z], [xb, 5.02, z], [xa, 5.02, z], 'liso', CREMA);
    cuad([xa, ya, Z0], [xb, yb, Z0], [xb, yb, Z1], [xa, ya, Z1], 'liso', CREMA2);
    // Archivolt
    const e = 1.18;
    cuad([xa, ya, Z0 - 0.06], [xb, yb, Z0 - 0.06],
      [X + (xb - X) * e, 3.4 + (yb - 3.4) * e, Z0 - 0.06], [X + (xa - X) * e, 3.4 + (ya - 3.4) * e, Z0 - 0.06], 'liso', 0xeee6d3);
  }
  pano('frente', X - 1.6, X + 1.6, 0, 5, 10, 'vidrio', 0x3a4448);
  baranda('frente', X - 1.6, X + 1.6, 0, 9.7, { alto: 3.4, color: OSCURO, cada: 0.2 });
  caja(X - 1.6, X + 1.6, 3.35, 3.5, 9.6, 10, 'metal', OSCURO);
  // Pilasters, bases and capitals
  for (const c of [-4.05, -2.35, 2.35, 4.05]) {
    caja(X + c - 0.32, X + c + 0.32, 0, 5.4, Z0 - 0.28, Z0, 'liso', 0xe6dcc6);
    caja(X + c - 0.42, X + c + 0.42, 0, 0.8, Z0 - 0.38, Z0, 'concreto', CREMA2);
    caja(X + c - 0.42, X + c + 0.42, 5.05, 5.4, Z0 - 0.38, Z0, 'liso', CREMA2);
  }
  caja(X - 4.6, X + 4.6, 5.38, 5.58, Z0 - 0.4, Z1 + 0.1, 'liso', CREMA2);
  aviso('frente', X - 3.6, X + 3.6, 5.68, 6.28, Z0 - 0.03, 'EXPECTAMUS RESURRECTIONEM MORTUORUM', { fondo: 0xcfc3a8, tinta: 0x5b5345 });
  caja(X - 4.7, X + 4.7, 6.4, 6.62, Z0 - 0.4, Z1 + 0.2, 'liso', CREMA2);
  caja(X - 4.9, X + 4.9, 6.62, 6.88, Z0 - 0.6, Z1 + 0.4, 'liso', 0xe6dcc6);

  // Curved attic, extruded from its silhouette
  function perfil(pts, yb, z0, z1, col, colTapa) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [xa, ya] = pts[i], [xb, yc] = pts[i + 1];
      for (const z of [z0, z1]) cuad([X + xa, yb, z], [X + xb, yb, z], [X + xb, yc, z], [X + xa, ya, z], 'liso', col);
      cuad([X + xa, ya, z0], [X + xb, yc, z0], [X + xb, yc, z1], [X + xa, ya, z1], 'liso', colTapa);
    }
  }
  const zA = 8.2, zB = 10.4;
  const media = [[-3.4, 7.3], [-2.9, 7.42], [-2.5, 7.7], [-2.2, 8.1], [-2.0, 8.6], [-1.95, 9.05]];
  perfil(media.concat(media.slice().reverse().map(([x, y]) => [-x, y])), 6.85, zA, zB, CREMA, CREMA2);
  caja(X - 3.45, X - 3.35, 6.85, 7.32, zA, zB, 'liso', CREMA);
  caja(X + 3.35, X + 3.45, 6.85, 7.32, zA, zB, 'liso', CREMA);
  caja(X - 2.3, X + 2.3, 8.95, 9.13, zA - 0.25, zB + 0.25, 'liso', 0xe6dcc6);
  const arco = [];
  for (let k = 0; k <= 10; k++) {
    const u = -1 + k / 5;
    arco.push([u * 2.1, 9.18 + 0.72 * Math.sqrt(Math.max(0, 1 - u * u))]);
  }
  perfil(arco, 9.1, zA - 0.15, zB + 0.15, CREMA, CREMA2);
  // Relief medallion
  const disco = (r, z, col) => {
    const p = k => [X + r * Math.cos(k * Math.PI / 6), 8.05 + r * Math.sin(k * Math.PI / 6), z];
    for (let k = 1; k < 11; k += 2) cuad(p(0), p(k), p(k + 1), p(k + 2), 'liso', col);
  };
  disco(0.85, zA - 0.04, 0xeee6d3);
  disco(0.68, zA - 0.07, 0xa9a08d);
  caja(X - 0.16, X + 0.16, 7.55, 8.4, zA - 0.18, zA, 'liso', 0xe6dcc6);
  caja(X - 0.45, X + 0.45, 8.0, 8.2, zA - 0.15, zA, 'liso', 0xe6dcc6);
  // Crowning cross
  const zc = (zA + zB) / 2;
  caja(X - 0.42, X + 0.42, 9.7, 10.08, zc - 0.42, zc + 0.42, 'concreto', CREMA2);
  caja(X - 0.13, X + 0.13, 10.05, 11.4, zc - 0.13, zc + 0.13, 'concreto', 0xbfae8c);
  caja(X - 0.5, X + 0.5, 10.65, 10.92, zc - 0.13, zc + 0.13, 'concreto', 0xbfae8c);
  for (const s of [-1, 1]) caja(X + s * 0.5 - 0.08, X + s * 0.5 + 0.08, 10.58, 10.99, zc - 0.14, zc + 0.14, 'concreto', 0xbfae8c);

  function piramide(x, z, h, y0, y1, mat, col) {
    const a = [x, y1, z];
    cuad(a, [x - h, y0, z - h], [x, y0, z - h], [x + h, y0, z - h], mat, col);
    cuad(a, [x - h, y0, z + h], [x, y0, z + h], [x + h, y0, z + h], mat, col);
    cuad(a, [x - h, y0, z - h], [x - h, y0, z], [x - h, y0, z + h], mat, col);
    cuad(a, [x + h, y0, z - h], [x + h, y0, z], [x + h, y0, z + h], mat, col);
  }
  for (const s of [-1, 1]) for (const z of [8.5, 11.9]) {
    const x = X + s * 4.05;
    caja(x - 0.45, x + 0.45, 6.85, 7.85, z - 0.45, z + 0.45, 'liso', CREMA);
    caja(x - 0.55, x + 0.55, 7.85, 8.02, z - 0.55, z + 0.55, 'liso', CREMA2);
    piramide(x, z, 0.38, 8.02, 9.6, 'concreto', 0xbdb196);
  }

  // ---- Gatehouse pavilions with colonnade ----
  for (const [a, b] of [[xL, X - 4.5], [X + 4.5, xR]]) {
    caja(a, b, 0, 3.8, 9.8, 15, 'liso', 0xe9e3d5);
    caja(a, b, 0, 0.5, 9.7, 9.8, 'concreto', CREMA2);
    caja(a, b, 3.3, 3.85, 8.5, 9.9, 'liso', 0xe2dac8);
    caja(a, b, 3.85, 4.02, 8.3, 15.2, 'liso', CREMA2);
    inclinado(a, b, 4.02, 8.3, 5.3, 11.75, 'liso', 0x9a7a69);
    inclinado(a, b, 4.02, 15.2, 5.3, 11.75, 'liso', 0x9a7a69);
    for (const x of [a, b]) cuad([x, 5.3, 11.75], [x, 4.02, 8.3], [x, 4.02, 11.75], [x, 4.02, 15.2], 'liso', 0xe9e3d5);
    for (let k = 0; k < 4; k++) {
      const x = a + 0.35 + k * (b - a - 0.7) / 3;
      caja(x - 0.15, x + 0.15, 0, 3.3, 8.6, 8.9, 'liso', 0xc3cbd2);
      caja(x - 0.23, x + 0.23, 3.12, 3.32, 8.52, 8.98, 'liso', 0xe2dac8);
      caja(x - 0.23, x + 0.23, 0, 0.25, 8.52, 8.98, 'concreto', CREMA2);
    }
    rejilla(a + 0.3, b - 0.3, 0.8, 3.0, 3, 1, (u0, u1, v0, v1) => {
      ventana('frente', u0, u1, v0, v1, 9.8, { vidrio: 0x45545c, marco: 0xf0ebdf, nx: 2, ny: 2 });
      ventana('fondo', u0, u1, v0, v1, 15, { vidrio: 0x45545c, marco: 0xf0ebdf, nx: 2 });
    }, { margenX: 0.3, margenY: 0 });
  }

  // ---- Inside the enclosure: avenue, chapel, mausoleums ----
  techo(X - 3, X + 3, 12.5, 78, 0.13, 'concreto', 0xaaa397);
  techo(20, 117, 71, 76, 0.12, 'concreto', 0xaaa397);
  const c0 = X - 6, c1 = X + 6, k0 = 80, k1 = 100;
  caja(c0, c1, 0, 6.2, k0, k1, 'liso', 0xe9e2d2);
  caja(c0 - 0.15, c1 + 0.15, 0, 0.7, k0 - 0.15, k1 + 0.15, 'concreto', CREMA2);
  caja(c0 - 0.35, c1 + 0.35, 6.0, 6.35, k0 - 0.35, k1 + 0.35, 'liso', CREMA2);
  for (const xe of [c0 - 0.35, c1 + 0.35])
    cuad([xe, 6.35, k0 - 0.35], [xe, 6.35, k1 + 0.35], [X, 8.8, k1 + 0.35], [X, 8.8, k0 - 0.35], 'liso', TEJA);
  for (const z of [k0 - 0.3, k1 + 0.3]) cuad([X, 8.78, z], [c0 - 0.3, 6.35, z], [X, 6.35, z], [c1 + 0.3, 6.35, z], 'liso', 0xe9e2d2);
  caja(X - 0.12, X + 0.12, 8.7, 10.4, k0, k0 + 0.24, 'concreto', 0xbfae8c);
  caja(X - 0.45, X + 0.45, 9.6, 9.84, k0, k0 + 0.24, 'concreto', 0xbfae8c);
  for (const c of [-5.4, -2.2, 2.2, 5.4]) caja(X + c - 0.35, X + c + 0.35, 0, 6.05, k0 - 0.3, k0, 'liso', 0xf2ecdf);
  ventana('frente', X - 1.3, X + 1.3, 0.2, 4.2, k0, { vidrio: 0x3b3430, marco: CREMA2, grosor: 0.2, saliente: 0.18, nx: 2, ny: 3 });
  for (const s of [-1, 1]) ventana('frente', X + s * 3.8 - 0.6, X + s * 3.8 + 0.6, 1.6, 4.4, k0, { vidrio: 0x4a5a66, marco: CREMA2, ny: 3 });
  rejilla(k0 + 1, k1 - 1, 1.8, 4.8, 5, 1, (u0, u1, v0, v1) => {
    ventana('izq', u0, u1, v0, v1, c0, { vidrio: 0x4a5a66, marco: CREMA2, ny: 3 });
    ventana('der', u0, u1, v0, v1, c1, { vidrio: 0x4a5a66, marco: CREMA2, ny: 3 });
  }, { margenX: 1.2, margenY: 0 });

  // Glazed columbarium pavilions: inferred, not visible in the photos.
  // They sit low behind the perimeter wall, so the street wall stays windowless as in reality.
  for (const [a, b] of [[15, 50], [86, 121]]) {
    const f0 = 58, f1 = 66, zm = (f0 + f1) / 2, nb = 10, pb = (b - a) / nb;
    caja(a, b, 0, 3.9, f0, f1, 'liso', 0xe9e2d3);
    caja(a - 0.3, b + 0.3, 3.8, 4.0, f0 - 0.4, f1 + 0.4, 'liso', CREMA2);
    inclinado(a - 0.3, b + 0.3, 4.0, f0 - 0.4, 5.1, zm, 'liso', TEJA);
    inclinado(a - 0.3, b + 0.3, 4.0, f1 + 0.4, 5.1, zm, 'liso', TEJA);
    for (const x of [a - 0.3, b + 0.3]) cuad([x, 5.1, zm], [x, 4.0, f0 - 0.4], [x, 4.0, zm], [x, 4.0, f1 + 0.4], 'liso', 0xe9e2d3);
    for (let k = 0; k < nb; k++) {
      ventana('frente', a + k * pb + 0.2, a + (k + 1) * pb - 0.2, 0.3, 3.5, f0, { vidrio: 0x4a5a66, marco: 0xf0ebdf, nx: 2 });
    }
  }

  const tonos = [0xd8d2c5, 0xbdb7ab, 0xe6e0d2, 0xa9a49a];
  const mausoleo = (x, z, i) => {
    const h = 2.3 + (i * 7 % 5) * 0.35, w = 1.2 + (i * 3 % 4) * 0.15, col = tonos[i % 4];
    caja(x - w, x + w, 0, h, z - w, z + w, 'concreto', col);
    caja(x - w - 0.15, x + w + 0.15, h, h + 0.2, z - w - 0.15, z + w + 0.15, 'concreto', 0xc9c2b3);
    if (i % 3 !== 0) piramide(x, z, w, h + 0.2, h + 1.3, 'concreto', col);
    // Glazed mausoleum door
    pano('frente', x - 0.45, x + 0.45, 0.1, 1.9, z - w - 0.02, 'vidrio', 0x3c4648);
  };
  let id = 0;
  for (let j = 0; j < 7; j++) for (const x of [X - 14, X - 6.5, X + 6.5, X + 14]) mausoleo(x, 24 + j * 7, id++);
  for (let j = 0; j < 4; j++) for (const x of [30, 41, 96, 107]) mausoleo(x, 84 + j * 11, id++);
}
