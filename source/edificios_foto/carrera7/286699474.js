export const medidas = { ancho: 19.5, fondo: 42.6, alto: 11.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x946a50, BRICK2 = 0x86604a, CREAM = 0xe4dbc2, WHITE = 0xece8dc;
  const TILE = 0xb0705a, TILED = 0x8f5644, SHUT = 0x2f2a26, GLASS = 0x3a474d, STONE = 0xa9a190;

  // block projecting d outwards from a wall plane
  const bloque = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  };

  // sash window with sill, lintel and optional shutters
  const vent = (cara, c, y0, w, h, p, shutters) => {
    const a0 = c - w / 2, a1 = c + w / 2;
    ventana(cara, a0, a1, y0, y0 + h, p, {vidrio: GLASS, marco: WHITE, grosor: 0.08, nx: 3, ny: 4});
    bloque(cara, a0 - 0.1, a1 + 0.1, y0 - 0.13, y0, p, 0.13, 'concreto', CREAM);
    bloque(cara, a0 - 0.1, a1 + 0.1, y0 + h, y0 + h + 0.18, p, 0.08, 'concreto', CREAM);
    if (shutters) {
      bloque(cara, a0 - 0.52, a0 - 0.04, y0, y0 + h, p, 0.07, 'liso', SHUT);
      bloque(cara, a1 + 0.04, a1 + 0.52, y0, y0 + h, p, 0.07, 'liso', SHUT);
    }
  };

  // triangle expressed as a valid quad
  const tri = (a, b, c, mat, col) =>
    cuad(a, b, c, [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2], mat, col);

  // hip roof, ridge along x, with inset r at both ends
  const hipX = (x0, x1, z0, z1, y, h, r) => {
    const zm = (z0 + z1) / 2, yt = y + h;
    cuad([x0, y, z0], [x1, y, z0], [x1 - r, yt, zm], [x0 + r, yt, zm], 'concreto', TILE);
    cuad([x1, y, z1], [x0, y, z1], [x0 + r, yt, zm], [x1 - r, yt, zm], 'concreto', TILE);
    tri([x0, y, z1], [x0, y, z0], [x0 + r, yt, zm], 'concreto', TILE);
    tri([x1, y, z0], [x1, y, z1], [x1 - r, yt, zm], 'concreto', TILE);
  };

  // ---------- MAIN BLOCK ----------
  const W = 3.2;
  caja(1.5, 18.5, 0, 6.8, W, 15.7, 'ladrillo', BRICK);
  caja(1.42, 18.58, 0, 0.5, W - 0.08, 15.7, 'concreto', STONE);
  // belt course between storeys
  bloque('frente', 1.5, 18.5, 3.42, 3.58, W, 0.06, 'concreto', CREAM);
  bloque('izq', W, 15.7, 3.42, 3.58, 1.5, 0.06, 'concreto', CREAM);
  bloque('der', W, 15.7, 3.42, 3.58, 18.5, 0.06, 'concreto', CREAM);
  // frieze on the sides
  bloque('izq', W, 15.7, 6.3, 6.8, 1.5, 0.12, 'liso', CREAM);
  bloque('der', W, 15.7, 6.3, 6.8, 18.5, 0.12, 'liso', CREAM);

  // ---------- PORTICO ----------
  caja(1.4, 18.6, 0, 0.35, 0.4, W, 'concreto', STONE);
  caja(7.8, 12.2, 0, 0.18, 0.12, 0.4, 'concreto', STONE);
  caja(1.35, 18.65, 6.1, 6.8, 0.42, W, 'liso', CREAM);
  caja(1.25, 18.75, 6.42, 6.5, 0.34, W, 'liso', WHITE);
  // cornice / eaves slab
  caja(1.15, 18.85, 6.7, 6.82, 0.24, 15.8, 'liso', WHITE);
  caja(1.0, 19.0, 6.82, 7.0, 0.12, 16.0, 'liso', WHITE);

  const columna = (cx, cz) => {
    const n = 12, y0 = 0.62, y1 = 5.82, r0 = 0.29, r1 = 0.23;
    caja(cx - 0.38, cx + 0.38, 0.35, 0.5, cz - 0.38, cz + 0.38, 'liso', CREAM);
    caja(cx - 0.33, cx + 0.33, 0.5, 0.62, cz - 0.33, cz + 0.33, 'liso', CREAM);
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      cuad([cx + Math.cos(a) * r0, y0, cz + Math.sin(a) * r0],
           [cx + Math.cos(b) * r0, y0, cz + Math.sin(b) * r0],
           [cx + Math.cos(b) * r1, y1, cz + Math.sin(b) * r1],
           [cx + Math.cos(a) * r1, y1, cz + Math.sin(a) * r1], 'liso', CREAM);
    }
    caja(cx - 0.29, cx + 0.29, 5.82, 5.95, cz - 0.29, cz + 0.29, 'liso', CREAM);
    caja(cx - 0.36, cx + 0.36, 5.95, 6.1, cz - 0.36, cz + 0.36, 'liso', CREAM);
  };
  // single, pair, pair, single
  for (const cx of [2.3, 6.4, 7.7, 12.3, 13.6, 17.7]) columna(cx, 0.88);
  // pilasters against the wall
  for (const cx of [1.8, 18.2]) bloque('frente', cx - 0.25, cx + 0.25, 0.35, 6.1, W, 0.12, 'liso', CREAM);

  // ---------- FRONT OPENINGS ----------
  for (const c of [3.4, 6.2, 13.8, 16.6]) {
    vent('frente', c, 0.95, 1.25, 2.05, W, true);
    vent('frente', c, 4.0, 1.25, 1.75, W, true);
  }
  vent('frente', 10, 4.0, 1.4, 1.75, W, true);

  // entrance: door, sidelights, arched fanlight and stone surround
  bloque('frente', 8.65, 8.95, 0.35, 2.55, W, 0.2, 'concreto', CREAM);
  bloque('frente', 11.05, 11.35, 0.35, 2.55, W, 0.2, 'concreto', CREAM);
  bloque('frente', 9.42, 10.58, 0.35, 2.42, W, 0.08, 'liso', 0x3b2a20);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) {
    const a = 9.5 + i * 0.54;
    bloque('frente', a, a + 0.46, 0.5 + j * 0.63, 1.02 + j * 0.63, W - 0.08, 0.03, 'liso', 0x523a2b);
  }
  ventana('frente', 8.95, 9.42, 0.5, 2.42, W, {vidrio: GLASS, marco: WHITE, grosor: 0.05, nx: 1, ny: 4});
  ventana('frente', 10.58, 11.05, 0.5, 2.42, W, {vidrio: GLASS, marco: WHITE, grosor: 0.05, nx: 1, ny: 4});
  bloque('frente', 8.95, 11.05, 2.42, 2.55, W, 0.14, 'liso', WHITE);
  const seg = 12, ax = 10, ay = 2.55, ri = 1.05, ro = 1.35, ry = 0.72;
  for (let i = 0; i < seg; i++) {
    const a = Math.PI * i / seg, b = Math.PI * (i + 1) / seg;
    const P = (r, t, z) => [ax + Math.cos(t) * r, ay + Math.sin(t) * r * ry, z];
    tri([ax, ay, W - 0.04], P(ri, a, W - 0.04), P(ri, b, W - 0.04), 'vidrio', GLASS);
    cuad(P(ri, a, W - 0.2), P(ro, a, W - 0.2), P(ro, b, W - 0.2), P(ri, b, W - 0.2), 'concreto', CREAM);
    cuad(P(ro, a, W - 0.2), P(ro, a, W), P(ro, b, W), P(ro, b, W - 0.2), 'concreto', CREAM);
    cuad(P(ri, a, W - 0.2), P(ri, a, W), P(ri, b, W), P(ri, b, W - 0.2), 'concreto', CREAM);
  }
  for (const t of [0.25, 0.5, 0.75]) {
    const a = Math.PI * t, dx = Math.sin(a) * 0.025, dy = Math.cos(a) * 0.025;
    const ex = ax + Math.cos(a) * ri, ey = ay + Math.sin(a) * ri * ry;
    cuad([ax - dx, ay + dy, W - 0.06], [ax + dx, ay - dy, W - 0.06],
         [ex + dx, ey - dy, W - 0.06], [ex - dx, ey + dy, W - 0.06], 'liso', WHITE);
  }

  // ---------- MAIN SIDES ----------
  for (const z of [5.2, 8.1, 11.0, 13.9]) {
    for (const s of [['izq', 1.5], ['der', 18.5]]) {
      vent(s[0], z, 0.95, 1.2, 2.05, s[1], true);
      vent(s[0], z, 4.0, 1.2, 1.75, s[1], true);
    }
  }

  // ---------- MAIN ROOF ----------
  const X0 = 1.0, X1 = 19.0, Z0 = 0.12, Z1 = 16.0, YE = 7.0, H = 3.3, R = 6, ZM = (Z0 + Z1) / 2;
  hipX(X0, X1, Z0, Z1, YE, H, R);
  // clay tile ribs, front slope
  for (let x = X0 + 0.3; x < X1 - 0.2; x += 0.3) {
    const t = Math.min(1, (x - X0) / R, (X1 - x) / R);
    inclinado(x - 0.045, x + 0.045, YE + 0.035, Z0, YE + H * t + 0.035, Z0 + (ZM - Z0) * t, 'concreto', TILED);
  }
  // clay tile ribs, side slopes
  for (let z = Z0 + 0.4; z < Z1 - 0.3; z += 0.4) {
    const t = Math.min((z - Z0) / (ZM - Z0), (Z1 - z) / (Z1 - ZM), 1);
    const yt = YE + H * t + 0.035;
    cuad([X0, YE + 0.035, z - 0.045], [X0, YE + 0.035, z + 0.045],
         [X0 + R * t, yt, z + 0.045], [X0 + R * t, yt, z - 0.045], 'concreto', TILED);
    cuad([X1, YE + 0.035, z - 0.045], [X1, YE + 0.035, z + 0.045],
         [X1 - R * t, yt, z + 0.045], [X1 - R * t, yt, z - 0.045], 'concreto', TILED);
  }
  // ridge cap
  caja(X0 + R - 0.1, X1 - R + 0.1, YE + H - 0.12, YE + H + 0.08, ZM - 0.12, ZM + 0.12, 'concreto', TILED);

  // dormers
  const roofZ = y => Z0 + (y - YE) / H * (ZM - Z0);
  for (const c of [6.4, 13.6]) {
    const zf = 2.4, ye = 8.95, yp = 9.5, hw = 0.75, ov = 0.93;
    caja(c - hw, c + hw, 7.5, ye, zf, roofZ(ye) + 0.1, 'liso', WHITE);
    ventana('frente', c - 0.48, c + 0.48, 8.08, 8.86, zf, {vidrio: GLASS, marco: WHITE, grosor: 0.07, nx: 2, ny: 2});
    tri([c - ov, ye, zf], [c + ov, ye, zf], [c, yp, zf], 'liso', WHITE);
    cuad([c - ov, ye, zf - 0.15], [c, yp, zf - 0.15], [c, yp, roofZ(yp)], [c - ov, ye, roofZ(ye)], 'concreto', TILE);
    cuad([c + ov, ye, zf - 0.15], [c, yp, zf - 0.15], [c, yp, roofZ(yp)], [c + ov, ye, roofZ(ye)], 'concreto', TILE);
    caja(c - ov, c + ov, ye - 0.08, ye, zf - 0.15, zf + 0.1, 'liso', WHITE);
  }

  // chimneys
  for (const cx of [3.6, 16.4]) {
    caja(cx - 0.4, cx + 0.4, 7.2, 10.8, 8.6, 9.8, 'ladrillo', BRICK2);
    caja(cx - 0.5, cx + 0.5, 10.8, 11.0, 8.5, 9.9, 'concreto', STONE);
  }

  // ---------- REAR WING, two storeys ----------
  caja(2.2, 17.8, 0, 6.35, 15.7, 28.4, 'ladrillo', BRICK);
  caja(2.12, 17.88, 0, 0.5, 15.7, 28.48, 'concreto', STONE);
  caja(1.8, 18.2, 6.32, 6.5, 15.7, 28.8, 'liso', WHITE);
  const yr = 9.3, zr = Z1 - (yr - YE) / H * (Z1 - ZM);
  cuad([1.8, 6.5, 15.7], [1.8, 6.5, 28.8], [10, yr, 22], [10, yr, zr], 'concreto', TILE);
  cuad([18.2, 6.5, 15.7], [18.2, 6.5, 28.8], [10, yr, 22], [10, yr, zr], 'concreto', TILE);
  tri([1.8, 6.5, 28.8], [18.2, 6.5, 28.8], [10, yr, 22], 'concreto', TILE);
  for (const s of [['izq', 2.2], ['der', 17.8]]) {
    bloque(s[0], 15.7, 28.4, 3.42, 3.58, s[1], 0.06, 'concreto', CREAM);
    for (const z of [17.7, 20.7, 23.7, 26.7]) {
      vent(s[0], z, 0.95, 1.15, 1.95, s[1], false);
      vent(s[0], z, 4.05, 1.15, 1.65, s[1], false);
    }
  }
  for (const c of [3.9, 6.95, 10, 13.05, 16.1]) vent('fondo', c, 4.2, 1.15, 1.55, 28.4, false);
  vent('fondo', 3.4, 0.95, 0.9, 1.9, 28.4, false);
  vent('fondo', 16.75, 0.95, 0.9, 1.9, 28.4, false);

  // ---------- REAR SERVICE BUILDINGS, one storey ----------
  caja(4.7, 15.6, 0, 3.0, 28.4, 35.8, 'ladrillo', BRICK2);
  caja(4.6, 15.75, 2.9, 3.05, 28.4, 35.9, 'liso', WHITE);
  hipX(4.6, 15.75, 28.42, 35.9, 3.05, 0.85, 3.2);
  caja(7.0, 15.6, 0, 2.9, 35.8, 39.6, 'ladrillo', BRICK2);
  techo(7.0, 15.6, 35.8, 39.6, 2.92, 'concreto', 0x8d867b);
  caja(2.7, 18.6, 0, 3.0, 39.6, 42.4, 'ladrillo', BRICK2);
  caja(2.6, 18.75, 2.9, 3.05, 39.55, 42.5, 'liso', WHITE);
  hipX(2.6, 18.75, 39.55, 42.5, 3.05, 0.75, 1.4);
  for (const z of [30.3, 32.4, 34.5]) {
    vent('izq', z, 0.95, 1.1, 1.5, 4.7, false);
    vent('der', z, 0.95, 1.1, 1.5, 15.6, false);
  }
  vent('izq', 37.6, 0.95, 1.1, 1.5, 7.0, false);
  vent('der', 37.5, 0.95, 1.1, 1.5, 15.6, false);
  for (const c of [4.4, 7.2, 13.8, 16.8]) vent('fondo', c, 0.95, 1.1, 1.5, 42.4, false);
  bloque('fondo', 10.0, 11.0, 0, 2.2, 42.4, 0.06, 'liso', 0x3b2a20);
}
