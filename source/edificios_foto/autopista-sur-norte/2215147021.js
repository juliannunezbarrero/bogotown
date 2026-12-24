export const medidas = { ancho: 39.2, fondo: 12.1, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xc4bcab, BEIGE = 0xb3ab9b, LAD = 0x9a5a42, BLANCO = 0xdedfdb, GRIS = 0x8d9496;
  const TEJA = 0x87938e, TEJA2 = 0x6d7874, OSC = 0x34383a, VID = 0x3d484b, NEGRO = 0x26272b;
  const LONA = 0xcfc6b0, ROJO = 0xa3282a, TERRA = 0x8a5241;

  const lerp = (a, b, t) => a + (b - a) * t;
  const tri = (a, b, c, m, col) =>
    cuad(a, b, [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2, (b[2] + c[2]) / 2], c, m, col);
  const cil = (x, z, r, y0, y1, m, col) => {
    const p = [];
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + i * Math.PI / 4;
      p.push([x + r * Math.cos(a), z + r * Math.sin(a)]);
    }
    for (let i = 0; i < 8; i++) {
      const a = p[i], b = p[(i + 1) % 8];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, col);
    }
    const v = i => [p[i][0], y1, p[i][1]];
    cuad(v(0), v(1), v(2), v(3), m, col);
    cuad(v(0), v(3), v(4), v(5), m, col);
    cuad(v(0), v(5), v(6), v(7), m, col);
  };

  // ───────── LEFT PAVILION (polygonal restaurant) ─────────
  const P = [[12.9, 0.42], [8.9, 0.42], [3.45, 4.02], [0.45, 7.8], [0.45, 11.95], [12.9, 11.95]];
  const C = [8.2, 7.0];
  // point at fraction s of side i, inset t towards the centre, height y
  const pt = (i, s, t, y) => {
    const a = P[i], b = P[(i + 1) % 6];
    const x = lerp(a[0], b[0], s), z = lerp(a[1], b[1], s);
    return [lerp(x, C[0], t), y, lerp(z, C[1], t)];
  };
  const franja = (i, s0, s1, t0, y0, t1, y1, m, col) =>
    cuad(pt(i, s0, t0, y0), pt(i, s1, t0, y0), pt(i, s1, t1, y1), pt(i, s0, t1, y1), m, col);
  const poste = (i, s, t, y0, y1, h, m, col) => {
    const q = pt(i, s, t, 0);
    caja(q[0] - h, q[0] + h, y0, y1, q[2] - h, q[2] + h, m, col);
  };

  caja(5.3, 11.2, 0, 7.2, 5.1, 10.2, 'liso', BEIGE);
  const nLado = [4, 7, 5, 4, 8, 8];
  const corteCrema = [0.6, 2, 0.0, 2, 2, 2];
  for (let i = 0; i < 6; i++) {
    const n = nLado[i];
    if (i === 4) {
      // rear wall, blank with a service door
      franja(i, 0, 1, 0, 0, 0, 4.2, 'concreto', BEIGE);
      franja(i, 0, 1, 0, 4.2, 0.12, 4.2, 'metal', TEJA2);
    } else {
      // set back glazing and its base
      franja(i, 0, 1, 0.1, 0, 0.1, 0.5, 'liso', 0x5b4a40);
      franja(i, 0, 1, 0.1, 0.5, 0.1, 4.2, 'vidrio', VID);
      // terracotta planters
      franja(i, 0, 1, 0.005, 0, 0.005, 0.72, 'liso', TERRA);
      franja(i, 0, 1, 0.005, 0.72, 0.065, 0.72, 'liso', 0x5d4a36);
      franja(i, 0, 1, 0.065, 0, 0.065, 0.72, 'liso', TERRA);
      for (let k = 0; k <= n; k++) {
        if (k < n) {
          poste(i, k / n, 0.025, 0, 3.05, 0.04, 'metal', BLANCO);
          poste(i, k / n, 0.1, 0, 4.2, 0.06, 'metal', 0x6a6259);
        }
      }
      franja(i, 0, 1, 0.022, 2.0, 0.022, 2.06, 'metal', BLANCO);
      // awnings: black canvas with cream segments
      for (let k = 0; k < n; k++) {
        const s0 = k / n, s1 = (k + 1) / n;
        let crema = false;
        if (i === 0) crema = k < 2;
        if (i === 1) crema = k === 0 || k === 1;
        if (i === 5) crema = k >= n - 1;
        const col = crema ? LONA : NEGRO;
        franja(i, s0, s1, 0.004, 2.9, 0.12, 4.25, 'liso', col);
        franja(i, s0, s1, 0.004, 2.65, 0.004, 2.9, 'liso', crema ? 0xbdb49e : 0x1d1e21);
      }
    }
    // standing seam skirt roof
    franja(i, 0, 1, 0.1, 4.2, 0.27, 5.15, 'metal', TEJA);
    franja(i, 0, 1, 0.1, 4.08, 0.1, 4.2, 'metal', OSC);
    const ns = n * 2;
    for (let k = 0; k < ns; k++) {
      const s = k / ns;
      franja(i, s, s + 0.012, 0.1, 4.23, 0.27, 5.18, 'metal', TEJA2);
    }
    // glazed drum
    franja(i, 0, 1, 0.26, 5.0, 0.26, 5.3, 'liso', 0x6b5d50);
    franja(i, 0, 1, 0.26, 5.3, 0.26, 6.95, i === 4 ? 'liso' : 'vidrio', i === 4 ? BEIGE : 0x4a5454);
    franja(i, 0, 1, 0.26, 6.95, 0.26, 7.35, 'liso', 0x6b5d50);
    for (let k = 0; k < n; k++) poste(i, k / n, 0.26, 5.05, 7.2, k === 0 ? 0.13 : 0.05, 'liso', k === 0 ? CREMA : 0x5a4c40);
    franja(i, 0, 1, 0.255, 6.35, 0.255, 6.41, 'liso', 0x5a4c40);
    // flared canopies: corners high, centre drooping
    const A = pt(i, 0, 0.09, 7.6), M = pt(i, 0.5, 0.11, 7.2), B = pt(i, 1, 0.09, 7.6);
    const a = pt(i, 0, 0.32, 7.35), m = pt(i, 0.5, 0.32, 7.35), b = pt(i, 1, 0.32, 7.35);
    cuad(A, M, m, a, 'liso', 0xb9b3a3);
    cuad(M, B, b, m, 'liso', 0xb9b3a3);
    const up = (q, d) => [q[0], q[1] + d, q[2]];
    cuad(A, M, up(M, 0.1), up(A, 0.1), 'metal', 0x77766e);
    cuad(M, B, up(B, 0.1), up(M, 0.1), 'metal', 0x77766e);
    // upper metal roof
    franja(i, 0, 1, 0.3, 7.33, 0.66, 8.1, 'metal', TEJA);
    franja(i, 0, 1, 0.66, 8.1, 0.96, 8.4, 'metal', TEJA);
    for (let k = 0; k < n; k++) franja(i, k / n, k / n + 0.02, 0.3, 7.36, 0.66, 8.13, 'metal', TEJA2);
  }
  // rear service door
  pano('fondo', 6, 7.2, 0, 2.2, 11.98, 'metal', 0x5d6264);

  // pub signs on the drum and on the ground floor
  caja(9.3, 10.5, 5.35, 6.75, 2.0, 2.2, 'liso', 0x4d5b38);
  aviso('frente', 9.36, 10.44, 5.42, 6.68, 1.98, 'BEER COMPANY', {fondo: 0xc9bd84, tinta: 0x2f4a2c});
  caja(4.3, 5.5, 5.35, 6.75, 4.55, 5.2, 'liso', 0x4d5b38);
  aviso('frente', 4.36, 5.44, 5.42, 6.68, 4.53, 'BEER COMPANY', {fondo: 0xc9bd84, tinta: 0x2f4a2c});
  aviso('frente', 10.2, 11.2, 1.45, 2.35, 1.02, 'BEER', {fondo: 0xc9bd84, tinta: 0x2f4a2c});

  // chimney, orange duct and dark roof pergola
  cil(8.2, 7.0, 0.42, 7.2, 12.4, 'concreto', 0x9a968a);
  cil(8.2, 7.0, 0.47, 11.6, 11.75, 'metal', 0x6c6a63);
  cil(8.2, 7.0, 0.46, 12.3, 12.55, 'concreto', 0x6f6c64);
  caja(10.0, 10.55, 7.2, 9.0, 6.6, 7.15, 'metal', 0xc8622a);
  cuad([10.0, 9.0, 6.6], [10.55, 9.0, 6.6], [10.95, 9.55, 6.6], [10.15, 9.45, 6.6], 'metal', 0xc8622a);
  cuad([10.0, 9.0, 7.15], [10.55, 9.0, 7.15], [10.95, 9.55, 7.15], [10.15, 9.45, 7.15], 'metal', 0xc8622a);
  cuad([10.0, 9.0, 6.6], [10.0, 9.0, 7.15], [10.15, 9.45, 7.15], [10.15, 9.45, 6.6], 'metal', 0xb95722);
  cuad([10.55, 9.0, 6.6], [10.55, 9.0, 7.15], [10.95, 9.55, 7.15], [10.95, 9.55, 6.6], 'metal', 0x6d3216);
  cuad([10.15, 9.45, 6.6], [10.95, 9.55, 6.6], [10.95, 9.55, 7.15], [10.15, 9.45, 7.15], 'metal', 0xc8622a);
  for (const x of [3.5, 6.6]) for (const z of [8.0, 10.0]) caja(x - 0.05, x + 0.05, 7.2, 8.5, z - 0.05, z + 0.05, 'metal', OSC);
  caja(3.2, 6.9, 8.5, 8.6, 7.7, 7.8, 'metal', OSC);
  caja(3.2, 6.9, 8.5, 8.6, 10.2, 10.3, 'metal', OSC);
  for (let k = 0; k < 10; k++) caja(3.2 + k * 0.4, 3.3 + k * 0.4, 8.58, 8.7, 7.6, 10.4, 'metal', OSC);

  // ───────── LINK between pavilion and main block ─────────
  caja(12.7, 17.3, 0, 4.0, 2.75, 9.8, 'liso', BEIGE);
  caja(15.15, 17.3, 0, 4.0, 9.7, 11.9, 'liso', BEIGE);
  ventana('frente', 13.2, 17.0, 0.7, 3.3, 2.75, {vidrio: VID, marco: BLANCO, nx: 4, ny: 1});
  caja(13.0, 17.2, 0, 0.6, 2.62, 2.75, 'liso', TERRA);
  baranda('frente', 13.1, 17.2, 4.0, 2.85, {alto: 1, color: BLANCO, cada: 0.7});

  // ───────── MAIN BLOCK, ground floor ─────────
  caja(17.2, 34.6, 0, 3.7, 0.4, 11.9, 'liso', 0x6d675f);
  caja(34.6, 39.0, 0, 3.7, 2.6, 11.9, 'liso', ROJO);
  // glazed front, one window per bay
  rejilla(17.3, 34.5, 0.75, 3.15, 8, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.4, {vidrio: 0x37433f, marco: 0x8a8d8a, nx: 2, ny: 1});
  }, {margenX: 0.05, margenY: 0});
  pano('frente', 17.3, 34.5, 3.2, 3.65, 0.38, 'liso', 0x7c2a29);
  // white low screens and slim posts
  for (let k = 0; k < 12; k++) {
    const a = 17.3 + k * 1.44;
    caja(a + 0.03, a + 1.41, 0.04, 0.85, 0.08, 0.2, 'liso', 0xd3d8d4);
    caja(a - 0.03, a + 0.03, 0, 3.7, 0.1, 0.18, 'metal', BLANCO);
  }
  caja(17.2, 34.6, 0, 0.08, 0.03, 0.45, 'concreto', 0x9b988f);
  // recessed entrance at the right end
  ventana('frente', 35.0, 36.8, 0.05, 2.7, 2.6, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 37.1, 38.7, 0.8, 2.7, 2.6, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  pano('der', 0.42, 2.6, 0, 3.7, 34.62, 'liso', ROJO);
  caja(38.6, 38.95, 0, 3.7, 0.3, 0.65, 'liso', CREMA);
  // left side of the ground floor, in front of the link
  ventana('izq', 0.6, 2.5, 0.75, 3.15, 17.2, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});

  // terrace slab with scalloped white valance
  caja(17.2, 39.1, 3.7, 4.0, 0.06, 11.9, 'concreto', 0xb9b5aa);
  for (let k = 0; k < 22; k++) {
    const a = 17.2 + k * 0.995, b = a + 0.995;
    cuad([a, 3.78, 0.04], [b, 3.78, 0.04], [b - 0.2, 3.48, 0.04], [a + 0.2, 3.48, 0.04], 'liso', 0xe2e0d8);
  }

  // ───────── Upper floor: open terrace with set back wall ─────────
  caja(18.8, 39.0, 4.0, 6.3, 4.4, 11.9, 'liso', CREMA);
  const X0 = 17.2, BAY = 4.36;
  for (let k = 0; k < 5; k++) {
    const a = X0 + k * BAY, b = a + BAY;
    ventana('frente', Math.max(a + 0.5, 19.1), b - 0.6, 4.1, 6.0, 4.4, {vidrio: 0x46504f, marco: 0x8b7f70, nx: 3, ny: 1});
  }
  for (let k = 0; k <= 5; k++) {
    const c = Math.min(Math.max(X0 + k * BAY, 17.45), 38.75);
    caja(c - 0.22, c + 0.03, 4.0, 6.3, 2.65, 3.15, 'ladrillo', LAD);
    caja(c + 0.03, c + 0.22, 4.0, 6.3, 2.65, 3.15, 'concreto', CREMA);
  }
  for (const z of [6.0, 9.0, 11.6]) caja(17.25, 17.6, 4.0, 6.3, z - 0.2, z + 0.2, 'concreto', CREMA);
  ventana('izq', 4.9, 7.8, 4.1, 6.0, 18.8, {vidrio: 0x46504f, marco: 0x8b7f70, nx: 3, ny: 1});
  ventana('izq', 8.4, 11.3, 4.1, 6.0, 18.8, {vidrio: 0x46504f, marco: 0x8b7f70, nx: 3, ny: 1});

  baranda('frente', 17.25, 39.05, 4.0, 0.14, {alto: 1.0, color: BLANCO, cada: 1.1});
  for (const y of [4.3, 4.55, 4.78]) caja(17.25, 39.05, y, y + 0.03, 0.12, 0.15, 'metal', BLANCO);
  baranda('izq', 0.15, 2.7, 4.0, 17.25, {alto: 1.0, color: BLANCO, cada: 0.6});
  baranda('der', 0.15, 4.4, 4.0, 39.03, {alto: 1.0, color: BLANCO, cada: 0.8});

  // canopy on slim white posts, with diagonal struts
  inclinado(17.0, 39.1, 6.62, 0.3, 6.42, 2.65, 'metal', 0x5e6463);
  caja(17.0, 39.1, 6.52, 6.64, 0.25, 0.35, 'metal', 0x54595a);
  for (let k = 0; k <= 10; k++) {
    const x = 17.3 + k * 2.16;
    cuad([x, 6.52, 0.3], [x, 6.64, 0.3], [x, 6.44, 2.65], [x, 6.28, 2.65], 'metal', OSC);
    if (k % 2 === 0) {
      caja(x - 0.05, x + 0.05, 4.0, 6.55, 0.3, 0.4, 'metal', 0xe6e7e4);
      if (k < 10) cuad([x, 5.65, 0.35], [x, 5.76, 0.35], [x + 3.2, 4.11, 0.35], [x + 3.2, 4.0, 0.35], 'metal', 0xe6e7e4);
    }
  }
  // side canopy over the link
  caja(15.2, 17.25, 6.4, 6.5, 2.75, 9.8, 'metal', 0x6b7271);
  for (const z of [2.95, 6.2, 9.6]) caja(15.3, 15.4, 3.95, 6.42, z - 0.05, z + 0.05, 'metal', BLANCO);

  // ───────── Clerestory band ─────────
  caja(17.2, 39.0, 6.25, 8.7, 2.65, 11.9, 'liso', BEIGE);
  for (let k = 0; k < 5; k++) {
    const a = X0 + k * BAY, b = Math.min(a + BAY, 39.0);
    ventana('frente', a + 0.28, b - 0.28, 7.15, 8.4, 2.65, {vidrio: 0x4d575b, marco: 0x77736b, nx: 3, ny: 1});
    for (let j = 0; j < 3; j++) caja(a + 0.28, b - 0.28, 6.68 + j * 0.14, 6.74 + j * 0.14, 2.52, 2.66, 'metal', OSC);
    caja(a + 0.0, a + 0.2, 6.3, 8.68, 2.53, 2.66, 'ladrillo', LAD);
  }
  caja(38.8, 39.0, 6.3, 8.68, 2.53, 2.66, 'ladrillo', LAD);
  rejilla(2.8, 11.8, 7.0, 8.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 17.2, {vidrio: 0x4d575b, marco: 0x77736b, nx: 3, ny: 1});
    ventana('der', a0, a1, y0, y1, 39.0, {vidrio: 0x4d575b, marco: 0x77736b, nx: 3, ny: 1});
  }, {margenX: 0.2, margenY: 0});
  rejilla(4.8, 11.6, 4.7, 5.9, 2, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 39.0, {vidrio: VID, marco: 0x77736b, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0});
  // back facade
  rejilla(17.6, 38.8, 7.15, 8.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 11.9, {vidrio: 0x4d575b, marco: 0x77736b, nx: 3, ny: 1});
  }, {margenX: 0.3, margenY: 0});
  rejilla(19.0, 38.8, 4.7, 5.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 11.9, {vidrio: VID, marco: 0x77736b, nx: 2, ny: 1});
  }, {margenX: 0.9, margenY: 0});
  pano('fondo', 24, 26, 0, 2.5, 11.93, 'metal', 0x5d6264);

  // ───────── Main roof: hipped, with a gablet on the left ─────────
  const E = 8.82, R = 11.3, zf = 2.25, zb = 12.08, zm = 7.165, xl = 16.8, xg = 18.7, xr = 39.18, xh = 36.6;
  const yg = 10.0, f = (yg - E) / (R - E);
  const zgf = lerp(zf, zm, f), zgb = lerp(zb, zm, f);
  caja(xl, xr, 8.64, E, zf, zb, 'metal', 0x565d5c);
  cuad([xg, E, zf], [xr, E, zf], [xh, R, zm], [xg, R, zm], 'metal', TEJA);
  cuad([xg, E, zb], [xr, E, zb], [xh, R, zm], [xg, R, zm], 'metal', TEJA);
  tri([xl, E, zf], [xg, E, zf], [xg, yg, zgf], 'metal', TEJA);
  tri([xl, E, zb], [xg, E, zb], [xg, yg, zgb], 'metal', TEJA);
  cuad([xl, E, zf], [xl, E, zb], [xg, yg, zgb], [xg, yg, zgf], 'metal', TEJA);
  tri([xg, yg, zgf], [xg, yg, zgb], [xg, R, zm], 'liso', 0xa5a79f);
  tri([xr, E, zf], [xr, E, zb], [xh, R, zm], 'metal', TEJA);
  // gablet trim and louvre
  cuad([xg - 0.04, yg, zgf], [xg - 0.04, yg + 0.16, zgf], [xg - 0.04, R + 0.08, zm], [xg - 0.04, R - 0.1, zm], 'liso', BLANCO);
  cuad([xg - 0.04, yg, zgb], [xg - 0.04, yg + 0.16, zgb], [xg - 0.04, R + 0.08, zm], [xg - 0.04, R - 0.1, zm], 'liso', BLANCO);
  pano('izq', zm - 0.8, zm + 0.8, yg + 0.12, yg + 0.62, xg - 0.03, 'metal', 0x5c6262);
  caja(xg, xh, R - 0.05, R + 0.06, zm - 0.1, zm + 0.1, 'metal', TEJA2);
  // standing seams on both slopes
  for (let k = 0; k < 22; k++) {
    const x = xg + 0.4 + k * 0.8;
    cuad([x, E + 0.03, zf], [x + 0.05, E + 0.03, zf], [x + 0.05, R + 0.03, zm], [x, R + 0.03, zm], 'metal', TEJA2);
    cuad([x, E + 0.03, zb], [x + 0.05, E + 0.03, zb], [x + 0.05, R + 0.03, zm], [x, R + 0.03, zm], 'metal', TEJA2);
  }
  for (let k = 1; k < 10; k++) {
    const s = k / 10;
    const z0 = lerp(zf, zb, s), z1 = lerp(zgf, zgb, s);
    cuad([xl, E + 0.03, z0], [xl, E + 0.03, z0 + 0.05], [xg, yg + 0.03, z1 + 0.05], [xg, yg + 0.03, z1], 'metal', TEJA2);
  }

  // brick stacks and extractors
  caja(20.5, 21.9, 9.5, 11.9, 5.5, 6.7, 'ladrillo', LAD);
  caja(20.4, 22.0, 11.9, 12.0, 5.4, 6.8, 'metal', GRIS);
  for (const x of [20.85, 21.55]) {
    cil(x, 6.1, 0.16, 11.95, 12.45, 'metal', 0xa9adad);
    cil(x, 6.1, 0.33, 12.4, 12.95, 'metal', 0xb9bdbc);
  }
  cil(24.0, 5.6, 0.42, 10.0, 11.8, 'metal', 0xb4b7b4);
  cil(24.0, 5.6, 0.62, 11.7, 12.5, 'metal', 0xc3c5c0);
  caja(28.2, 29.8, 9.3, 11.35, 4.5, 5.7, 'ladrillo', 0xa8674c);
  caja(28.08, 29.92, 11.35, 11.5, 4.38, 5.82, 'metal', 0x6f7a74);

  // ───────── Billboard on its column ─────────
  const px = 16.2, pz = 3.7;
  cil(px, pz, 0.36, 0, 17.9, 'metal', 0x8b979f);
  cil(px, pz, 0.46, 11.6, 11.8, 'metal', 0x737f87);
  cil(px, pz, 0.46, 4.0, 4.2, 'metal', 0x737f87);
  caja(px - 0.2, px + 0.2, 17.6, 17.9, 2.7, 12.0, 'metal', 0x4f5f60);
  for (const x of [px - 0.85, px + 0.77]) caja(x, x + 0.08, 17.75, 17.87, 2.7, 12.0, 'metal', 0x4f5f60);
  for (let k = 0; k < 8; k++) {
    const z = 2.75 + k * 1.31;
    caja(px - 0.85, px + 0.85, 17.78, 17.86, z, z + 0.07, 'metal', 0x4f5f60);
    caja(px - 0.24, px - 0.16, 17.8, 18.8, z, z + 0.07, 'metal', 0x4f5f60);
    caja(px + 0.16, px + 0.24, 17.8, 18.8, z, z + 0.07, 'metal', 0x4f5f60);
  }
  caja(px - 0.26, px + 0.26, 18.75, 22.55, 2.68, 12.0, 'metal', 0x9a9c9b);
  pano('izq', 2.76, 11.92, 18.83, 22.47, px - 0.28, 'liso', 0x35363b);
  aviso('der', 2.76, 11.92, 18.83, 22.47, px + 0.28, 'FESTIVAL ESTÉREO PICNIC', {fondo: 0x3a3a3f, tinta: 0xe8e4e0});
  for (const z of [4.6, 7.4, 10.2]) {
    for (const s of [-1, 1]) {
      const xa = px + s * 0.8, xb = px + s * 1.0;
      caja(Math.min(xa, xb), Math.max(xa, xb), 17.7, 17.9, z, z + 0.3, 'metal', OSC);
    }
  }
}
