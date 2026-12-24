export const medidas = { ancho: 20.1, fondo: 30.8, alto: 29.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 5.1, R = 19.85, F = 0.1, B = 30.6;
  const S0 = 6.4, S1 = 7.8, C1 = 24.2, P1 = 26, A1 = 28.5;
  const DARK = 0x1d2326, WHITE = 0xd9dad5, STEEL = 0xaeb4b5;
  const sgn = c => (c === 'frente' || c === 'izq') ? -1 : 1;

  // box attached to a wall plane, projecting d outwards
  function bar(cara, a0, a1, y0, y1, p, d, mat, col){
    const s = sgn(cara), q0 = Math.min(p - s * 0.05, p + s * d), q1 = Math.max(p - s * 0.05, p + s * d);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, q0, q1, mat, col);
    else caja(q0, q1, y0, y1, a0, a1, mat, col);
  }
  // stone cladding: individual slabs with open joints
  function piedra(cara, a0, a1, y0, y1, p, tw, th, cols){
    const nx = Math.max(1, Math.round((a1 - a0) / tw)), ny = Math.max(1, Math.round((y1 - y0) / th));
    const w = (a1 - a0) / nx, h = (y1 - y0) / ny, q = p + sgn(cara) * 0.02;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++)
      pano(cara, a0 + i * w + 0.015, a0 + (i + 1) * w - 0.015, y0 + j * h + 0.015, y0 + (j + 1) * h - 0.015, q,
        'concreto', cols[(i * 7 + j * 5 + ((i * j) % 3) * 2) % cols.length]);
  }
  const GRIS = [0x68665f, 0x625f59, 0x6d6a62, 0x5c5a55, 0x666259];
  const BASE = [0x6b6555, 0x5b564b, 0x736c5b, 0x524e46, 0x645e50];
  const LADO = [0x5d5d5e, 0x575758, 0x626161, 0x535456];
  const OSC = [0x45474b, 0x3f4145, 0x4a4b4f, 0x3b3d42];
  const JUNTA = 0x3a3935;

  // ---------- MAIN VOLUMES ----------
  caja(L, R, S0, S1, F, B, 'concreto', JUNTA);
  caja(L, 7.2, S1, C1, F, B, 'concreto', JUNTA);
  caja(7.2, 17.2, S1, C1, 0.6, B, 'liso', DARK);
  caja(17.2, 19.3, S1, C1, 2.7, B, 'liso', DARK);
  caja(17.2, 18.6, S1, C1, 1.3, 2.7, 'liso', DARK);
  caja(L, R, C1, P1, F, B, 'concreto', JUNTA);
  const piers = [[10, 11.8], [16.8, 18.3], [29.2, B]];
  for (const [a, b] of piers) {
    caja(19.25, R, S1, C1, a, b, 'concreto', JUNTA);
    piedra('der', a, b, S1, C1, R, 1.6, 0.82, LADO);
  }
  // soffits
  cuad([L, S0 - 0.02, F], [R, S0 - 0.02, F], [R, S0 - 0.02, B], [L, S0 - 0.02, B], 'liso', 0xc9c6bb);
  cuad([7.2, C1 - 0.02, F], [R, C1 - 0.02, F], [R, C1 - 0.02, B], [7.2, C1 - 0.02, B], 'liso', 0x4a4a48);

  // ---------- STONE CLADDING ----------
  piedra('frente', L, R, S0, S1, F, 1.23, 0.7, BASE);
  piedra('der', F, B, S0, S1, R, 1.5, 0.7, BASE);
  piedra('izq', F, B, S0, S1, L, 1.5, 0.7, BASE);
  piedra('frente', L, 7.2, S1, C1, F, 2.1, 0.82, GRIS);
  piedra('frente', L, R, C1, P1, F, 1.6, 0.9, GRIS);
  piedra('der', F, B, C1, P1, R, 1.8, 0.9, LADO);
  piedra('izq', F, 11.4, S1, P1, L, 1.4, 0.83, GRIS);
  piedra('izq', 11.4, B, S1, P1, L, 3.2, 1.75, GRIS);
  piedra('der', 11.8, 16.8, S1, C1, 19.3, 1.67, 0.82, OSC);
  piedra('fondo', L, R, S0, P1, B, 3.7, 1.75, GRIS);

  // ---------- CURTAIN WALLS ----------
  const VIS = [0x4d6871, 0x43575f, 0x6f9298, 0x3d5058, 0x587680, 0x475d66];
  const TRA = [0x86a9ad, 0x7397a0, 0x93b4b5];
  const SPA = [0x2b3840, 0x2f3d46, 0x27333b];
  const filas = [];
  for (let f = 0; f < 5; f++) {
    const y = S1 + f * 3.5;
    filas.push([y, y + 1.75, VIS, f], [y + 1.75, y + 2.4, TRA, f]);
    if (f < 4) filas.push([y + 2.4, y + 3.5, SPA, f]);
  }
  function cortina(cara, a0, a1, n, p, k){
    const w = (a1 - a0) / n;
    for (const [y0, y1, cs, f] of filas) {
      for (let i = 0; i < n; i++)
        pano(cara, a0 + i * w, a0 + (i + 1) * w, y0, y1, p, 'vidrio', cs[(i * 5 + f * 7 + k + ((i * f) % 4)) % cs.length]);
      bar(cara, a0, a1, y0 - 0.03, y0 + 0.03, p, 0.05, 'metal', DARK);
      // white blinds / partitions seen as light strips behind some panes
      if (cs === VIS) {
        const i = (f * 2 + 1 + k) % n;
        pano(cara, a0 + (i + 0.68) * w, a0 + (i + 0.95) * w, y0 + 0.04, y1, p + sgn(cara) * 0.015, 'vidrio', 0xa9c6c8);
      }
    }
    for (let i = 0; i <= n; i++) {
      const a = a0 + i * w;
      bar(cara, Math.max(a0, a - 0.03), Math.min(a1, a + 0.03), S1, C1, p, 0.07, 'metal', DARK);
    }
  }
  cortina('frente', 7.2, 17.2, 6, 0.55, 0);
  cortina('der', 2.7, 10, 4, 19.35, 2);
  cortina('der', 18.3, 29.2, 6, 19.35, 1);

  // rounded glass corner
  const cx = 17.2, cz = 2.7, rr = 2.15, NS = 8;
  const arc = (i, r) => { const t = i / NS * Math.PI / 2; return [cx + r * Math.sin(t), cz - r * Math.cos(t)]; };
  for (let i = 0; i < NS; i++) {
    const a = arc(i, rr), b = arc(i + 1, rr), c = arc(i, rr + 0.05), d = arc(i + 1, rr + 0.05);
    for (const [y0, y1, cs, f] of filas) {
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'vidrio', cs[(f + (i < 4 ? 0 : 1)) % cs.length]);
      cuad([c[0], y0 - 0.03, c[1]], [d[0], y0 - 0.03, d[1]], [d[0], y0 + 0.03, d[1]], [c[0], y0 + 0.03, c[1]], 'metal', DARK);
    }
  }
  {
    const m = arc(NS / 2, rr);
    caja(m[0] - 0.04, m[0] + 0.04, S1, C1, m[1] - 0.04, m[1] + 0.04, 'metal', DARK);
  }

  // ---------- LEFT SIDE AND BACK WINDOWS ----------
  ventana('izq', 8.4, 9.8, 8.5, 10.6, L - 0.02, {vidrio: 0x4d6871, marco: DARK});
  for (let f = 0; f < 5; f++) {
    const y = S1 + f * 3.5;
    for (let k = 0; k < 3; k++)
      ventana('izq', 12 + k * 5.9, 17.3 + k * 5.9, y + 0.5, y + 2.4, L - 0.02, {vidrio: VIS[(f + k) % 6], marco: DARK, nx: 3, ny: 1});
    for (let k = 0; k < 3; k++)
      ventana('fondo', 6.3 + k * 4.4, 10 + k * 4.4, y + 0.5, y + 2.4, B + 0.02, {vidrio: VIS[(f * 2 + k) % 6], marco: DARK, nx: 2, ny: 1});
  }

  // ---------- DOUBLE-HEIGHT GROUND FLOOR ----------
  caja(L, 11.3, 0, S0, 1.3, 9.5, 'liso', 0x33393a);
  caja(11.3, 14, 0, S0, 3.2, 9.5, 'liso', 0x33393a);
  caja(14, 16, 0, S0, 6, 9.5, 'liso', 0x33393a);
  caja(L, 18.3, 0, S0, 9.5, B, 'liso', WHITE);
  // curved frameless glass wall; last value marks the white column behind it
  const G = [[L, 0.9, 0], [6.6, 0.9, 1], [7.7, 0.9, 0], [9.5, 0.9, 0], [11.3, 0.9, 0], [12.4, 1.1, 2], [13.6, 1.55, 0],
    [14.9, 2.4, 0], [16.1, 3.7, 0], [17.1, 5.4, 0], [17.8, 7.4, 0], [18.3, 9.5, 0]];
  for (let i = 0; i < G.length - 1; i++) {
    const [xa, za, col] = G[i], [xb, zb] = G[i + 1];
    const g = (y0, y1, c) => cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'vidrio', c);
    g(0, 0.15, 0x3a3d3d);
    g(0.15, 2.7, col === 2 ? 0xd3dad7 : (i % 2 ? 0x2b3638 : 0x354244));
    g(2.7, 4.0, col ? 0xd9dfdc : 0xa3afac);
    g(4.0, S0, col ? 0xcdd6d4 : (i % 2 ? 0x5a7074 : 0x657c7f));
    caja(xa - 0.03, xa + 0.03, 0, S0, za - 0.08, za + 0.06, 'metal', 0x9aa5a5);
  }
  // stone-clad round column under the corner
  for (let i = 0; i < 14; i++) {
    const t0 = i / 14 * Math.PI * 2, t1 = (i + 1) / 14 * Math.PI * 2, r = 0.52;
    const x0 = 18.4 + r * Math.cos(t0), x1 = 18.4 + r * Math.cos(t1), z0 = 1.9 + r * Math.sin(t0), z1 = 1.9 + r * Math.sin(t1);
    cuad([x0, 0, z0], [x1, 0, z1], [x1, S0, z1], [x0, S0, z0], 'concreto', i % 2 ? 0x4b463d : 0x554f45);
  }

  // ---------- LOGO AND SIGN ----------
  const lx = 9.95, ly = 5.25, lz = 0.78;
  caja(lx - 0.4, lx + 0.4, ly - 0.4, ly + 0.4, lz + 0.02, 0.92, 'liso', 0xd8dce0);
  const pt = (r, t) => [lx + r * Math.cos(t), ly + r * Math.sin(t), lz];
  const RING = [0xd5dbe2, 0xb8c2ce, 0x8795ab, 0x4d5d7d, 0x26355c, 0x1b2850];
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2, b = (i + 1) / 24 * Math.PI * 2;
    cuad(pt(0.6, a), pt(0.6, b), pt(0.68, b), pt(0.68, a), 'liso', 0xe6e9ec);
    cuad(pt(0.27, a), pt(0.27, b), pt(0.6, b), pt(0.6, a), 'liso', RING[(i % 12) >> 1]);
  }
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2, h = Math.PI / 6;
    cuad([lx, ly, lz], pt(0.27, a), pt(0.27, a + h), pt(0.27, a + 2 * h), 'liso', 0xd9472f);
  }
  caja(8.3, 9.55, 3.5, 4.2, 0.8, 0.92, 'liso', 0x1d2550);
  aviso('frente', 8.36, 9.55, 3.52, 4.18, 0.78, 'IGNACIO GÓMEZ', {fondo: 0x1d2550, tinta: 0xffffff});
  cuad([8.2, 3.5, 0.79], [8.3, 3.5, 0.79], [8.36, 4.2, 0.79], [8.28, 4.2, 0.79], 'liso', 0xd9402f);
  const y0L = 3.55, hL = 0.65;
  // slanted IHM letters: strokes given at bottom and top, in unslanted coordinates
  const trazo = (xa, ya, xb, yb, w) => {
    const X = (x, y) => 9.65 + x + y * 0.22;
    for (const [z, e, c] of [[0.85, 0.035, 0xf1efec], [0.82, 0, 0xdb3f2d]])
      cuad([X(xa - e, ya - e), y0L + ya - e, z], [X(xa + w + e, ya - e), y0L + ya - e, z],
        [X(xb + w + e, yb + e), y0L + yb + e, z], [X(xb - e, yb + e), y0L + yb + e, z], 'liso', c);
  };
  trazo(0, 0, 0, hL, 0.17);
  trazo(0.27, 0, 0.27, hL, 0.16);
  trazo(0.62, 0, 0.62, hL, 0.16);
  trazo(0.4, 0.25, 0.4, 0.4, 0.25);
  trazo(0.88, 0, 0.88, hL, 0.15);
  trazo(1.36, 0, 1.36, hL, 0.15);
  trazo(1.12, 0.15, 0.92, hL, 0.14);
  trazo(1.12, 0.15, 1.32, hL, 0.14);

  // ---------- RIGHT SIDE, LOWER FLOORS ----------
  caja(17.7, 18.36, 0, 2.8, 7.9, 9.7, 'liso', 0xb8322c);
  ventana('der', 8.1, 9.5, 0.1, 2.4, 18.36, {vidrio: 0x2f3b3e, marco: 0xb8322c, nx: 2, ny: 1});
  for (let i = 0; i < 5; i++) {
    const z = 10.6 + i * 3.95;
    ventana('der', z, z + 3.2, 3.75, 6.05, 18.3, {vidrio: i % 2 ? 0x4c6066 : 0x5a7177, marco: 0x6d7475, nx: 3, ny: 1});
    ventana('der', z, z + 3.2, 0.15, 2.65, 18.3, {vidrio: i % 2 ? 0x37464a : 0x2f3c40, marco: 0x858c8c, nx: 3, ny: 1});
  }
  // light glass canopy along the side
  caja(18.28, 19.75, 2.95, 3.0, 11, 29.6, 'vidrio', 0xb7c5c5);
  caja(19.68, 19.78, 2.82, 3.02, 11, 29.6, 'metal', STEEL);
  for (let i = 0; i <= 11; i++) {
    const z = 11 + i * 1.685;
    caja(18.28, 19.72, 2.85, 3.06, z, z + 0.06, 'metal', STEEL);
    if (i % 3 === 0 || i === 11) caja(19.68, 19.76, 0, 2.9, z, z + 0.08, 'metal', STEEL);
  }
  // back, lower floors
  for (let k = 0; k < 3; k++) ventana('fondo', 6.2 + k * 4, 9.2 + k * 4, 3.8, 5.8, B, {vidrio: 0x4c6066, marco: DARK, nx: 2, ny: 1});
  pano('fondo', 7, 10, 0, 2.8, B + 0.02, 'metal', 0x7d8284);

  // ---------- LEFT TWO-LEVEL ANNEX WITH TERRACE ----------
  caja(0.04, L, 3.0, 4.65, 1.08, 30.5, 'concreto', JUNTA);
  caja(0.04, L, 0, 3.0, 2.2, 30.5, 'liso', 0xcfcfc9);
  caja(0.04, 0.3, 0, 3.0, 1.08, 2.2, 'liso', 0xc9c9c3);
  cuad([0.04, 2.99, 1.08], [L, 2.99, 1.08], [L, 2.99, 2.2], [0.04, 2.99, 2.2], 'liso', 0xc4c2ba);
  piedra('frente', 0.04, L, 3.0, 4.65, 1.08, 0.72, 0.55, [0x4b473f, 0x777060, 0x5d574b, 0x6b6556, 0x45423c]);
  piedra('izq', 1.08, 30.5, 3.0, 4.65, 0.04, 2.4, 0.82, BASE);
  techo(0.04, L, 1.08, 30.5, 4.67, 'concreto', 0x8e8b84);
  baranda('frente', 0.1, 5.0, 4.65, 1.2, {alto: 1.0, color: STEEL, vidrio: 0xa9bcbe});
  baranda('izq', 1.2, 30.3, 4.65, 0.12, {alto: 1.0, color: STEEL, vidrio: 0xa9bcbe});
  pano('frente', 0.45, 1.3, 0, 2.4, 2.18, 'metal', 0x777b7d);
  for (let i = 1; i < 8; i++) pano('frente', 0.5, 1.25, i * 0.3, i * 0.3 + 0.03, 2.16, 'metal', 0x4c5052);
  const POS = [['PLANTAS ELÉCTRICAS', 0x1d2f63, 0xffffff], ['EQUIPOS DE PRESIÓN', 0x24519a, 0xffffff],
    ['EQUIPOS INDUSTRIA', 0xe4e6e5, 0x1d2f63], ['SERVICIO TÉCNICO', 0x3e77a5, 0xffffff]];
  for (let i = 0; i < 4; i++) {
    const a = 1.45 + i * 0.89;
    pano('frente', a, a + 0.86, 0.1, 2.65, 2.18, 'liso', POS[i][1]);
    aviso('frente', a + 0.04, a + 0.82, 1.75, 2.35, 2.16, POS[i][0], {fondo: POS[i][1], tinta: POS[i][2]});
    cuad([a + 0.1, 1.0, 2.16], [a + 0.43, 0.6, 2.16], [a + 0.76, 1.0, 2.16], [a + 0.43, 1.45, 2.16], 'liso', i % 2 ? 0xe9b24a : 0xd9dfdf);
    pano('frente', a, a + 0.86, 0.1, 0.35, 2.165, 'liso', i < 2 ? 0xe08a35 : 0x2a5d9a);
  }

  // ---------- ATTIC STOREY ----------
  caja(L + 0.02, R, P1, A1, 8.5, B, 'concreto', JUNTA);
  piedra('der', 8.5, B, P1, A1, R, 1.8, 0.83, LADO);
  piedra('izq', 8.5, B, P1, A1, L + 0.02, 2.4, 0.83, GRIS);
  piedra('frente', L + 0.02, R, P1, A1, 8.5, 2.1, 0.83, GRIS);
  piedra('fondo', L + 0.02, R, P1, A1, B, 3.7, 1.25, GRIS);
  techo(L + 0.02, R, 8.5, B, A1 + 0.01, 'concreto', 0x85837c);
  ventana('der', 11.4, 16.6, 25.3, 26.7, R + 0.02, {vidrio: 0x87a3a8, marco: 0x4b4f51, nx: 4, ny: 1});
  ventana('der', 18.4, 23.5, 25.3, 26.7, R + 0.02, {vidrio: 0x7d9ba1, marco: 0x4b4f51, nx: 4, ny: 1});
  ventana('der', 23.9, 29.4, 25.3, 26.7, R + 0.02, {vidrio: 0x87a3a8, marco: 0x4b4f51, nx: 4, ny: 1});
  for (let k = 0; k < 4; k++)
    ventana('izq', 9.4 + k * 5.2, 13.4 + k * 5.2, 25.4, 27.3, L, {vidrio: 0x5f7a82, marco: DARK, nx: 3, ny: 1});

  // glazed pavilion behind the front terrace
  caja(6, 19.2, P1, 28, 4.5, 8.5, 'liso', 0x596064);
  for (let i = 0; i < 6; i++)
    ventana('frente', 6.05 + i * 2.19, 8.15 + i * 2.19, P1 + 0.1, 27.85, 4.5, {vidrio: 0x7b979d, marco: STEEL});
  ventana('der', 4.6, 8.4, P1 + 0.1, 27.85, 19.2, {vidrio: 0x86a2a7, marco: STEEL, nx: 4, ny: 2});
  ventana('izq', 4.6, 8.4, P1 + 0.1, 27.85, 6, {vidrio: 0x86a2a7, marco: STEEL, nx: 3, ny: 1});

  // curved glass canopy springing from the front parapet
  const perf = [[0.3, P1], [0.5, 26.7], [1.1, 27.35], [2.2, 27.8], [4.5, 28.1], [8.5, 28.25]];
  const c0 = 5.6, c1 = 19.7, nr = 14;
  for (let k = 0; k < perf.length - 1; k++) {
    const [za, ya] = perf[k], [zb, yb] = perf[k + 1];
    cuad([c0, ya, za], [c1, ya, za], [c1, yb, zb], [c0, yb, zb], 'vidrio', 0xc3d0d2);
    for (let i = 0; i <= nr; i++) {
      const x = c0 + (c1 - c0) * i / nr;
      cuad([x - 0.035, ya + 0.03, za - 0.03], [x + 0.035, ya + 0.03, za - 0.03], [x + 0.035, yb + 0.03, zb - 0.03], [x - 0.035, yb + 0.03, zb - 0.03], 'metal', 0xe3e5e3);
    }
    for (const x of [c0, c1])
      cuad([x, ya - (k ? 0.08 : 0), za], [x, yb - 0.08, zb], [x, yb + 0.05, zb], [x, ya + 0.05, za], 'metal', 0xe3e5e3);
  }
  caja(c0, c1, P1, P1 + 0.08, 0.25, 0.36, 'metal', 0xe3e5e3);
  caja(c0, c1, 27.76, 27.84, 2.16, 2.24, 'metal', 0xe3e5e3);
  for (const x of [c0, c1 - 0.08]) caja(x, x + 0.08, P1, 27.8, 2.16, 2.24, 'metal', 0xe3e5e3);
  baranda('der', 0.4, 8.4, P1, 19.75, {alto: 1.0, color: STEEL, vidrio: 0xb4c6c8});

  // ---------- ROOF: HEDGE, REAR PERGOLA, SERVICES ----------
  const VERDE = [0x5b6b35, 0x4d5e2d, 0x687640, 0x55652f];
  for (let i = 0; i < 15; i++) {
    const z = 8.6 + i * 1.03;
    caja(18.7 - (i % 3) * 0.12, R - 0.05, A1, A1 + 0.45 + ((i * 5) % 4) * 0.12, z, z + 1.03, 'liso', VERDE[i % 4]);
  }
  for (let i = 0; i < 12; i++) {
    const x = 5.4 + i * 1.1;
    caja(x, x + 1.1, A1, A1 + 0.4 + ((i * 3) % 4) * 0.11, 8.6, 9.4 + (i % 2) * 0.2, 'liso', VERDE[(i + 1) % 4]);
  }
  caja(15.5, 19.7, 29.28, 29.34, 24.3, 30.4, 'vidrio', 0xc3d0d2);
  for (let i = 0; i <= 5; i++) {
    const z = 24.3 + i * 1.2;
    caja(19.6, 19.68, A1, 29.3, z, z + 0.08, 'metal', 0xe3e5e3);
    caja(15.5, 15.58, A1, 29.3, z, z + 0.08, 'metal', 0xe3e5e3);
    caja(15.5, 19.72, 29.26, 29.38, z, z + 0.07, 'metal', 0xe3e5e3);
  }
  caja(8, 12, A1, 29.35, 17, 22, 'concreto', 0x77756f);
  caja(8.4, 10.2, A1, 29.2, 24.5, 26.5, 'metal', 0x9da2a3);
}
