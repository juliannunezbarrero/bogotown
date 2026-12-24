export const medidas = { ancho: 28.7, fondo: 52.5, alto: 11 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa9674f, BRICK2 = 0x93563f, FASCIA = 0x9c4f38, SOFFIT = 0x7d5a46;
  const CONC = 0xc9beb0, GLASS = 0x54656e, FRAME = 0xe9e6df, WOOD = 0x5d3a27;
  const TILES = [0xa8614f, 0x9b5545, 0xb4705c, 0x8f4c3f, 0xad6852, 0xa05a4a, 0xbb7a64];
  const lerp = (a, b, t) => [a[0] + (b[0]-a[0])*t, a[1] + (b[1]-a[1])*t, a[2] + (b[2]-a[2])*t];
  const up = (p, d) => [p[0], p[1] + d, p[2]];
  const dist = (a, b) => Math.hypot(a[0]-b[0], a[1]-b[1], a[2]-b[2]);

  // Clay tile slope: solid base plus overlapping courses in varied tones
  function tejado(bl, br, tr, tl, filas, paso, seed){
    cuad(bl, br, tr, tl, 'liso', 0x8a4b3d);
    for (let j = 0; j < filas; j++){
      const t0 = j / filas, t1 = (j + 1) / filas;
      const a = lerp(bl, tl, t0), b = lerp(br, tr, t0);
      const c = lerp(br, tr, t1), d = lerp(bl, tl, t1);
      const n = Math.max(1, Math.round(dist(a, b) / paso));
      for (let i = 0; i < n; i++){
        const u0 = i / n, u1 = (i + 1) / n;
        const k = (i * 5 + j * 3 + ((i * j + seed) % 4) + ((i * i + j * 7) % 5)) % TILES.length;
        cuad(up(lerp(a, b, u0), 0.075), up(lerp(a, b, u1), 0.075),
             up(lerp(d, c, u1), 0.015), up(lerp(d, c, u0), 0.015), 'ladrillo', TILES[k]);
      }
    }
  }
  // Raised cap tiles along hips and ridges
  function caballete(p, q, tramos){
    const dx = q[0]-p[0], dz = q[2]-p[2], l = Math.hypot(dx, dz);
    const nx = -dz / l * 0.15, nz = dx / l * 0.15;
    for (let i = 0; i < tramos; i++){
      const a = lerp(p, q, i / tramos), b = lerp(p, q, (i + 1) / tramos);
      const col = i % 2 ? 0x94503f : 0xa9624e;
      for (const s of [-1, 1]){
        cuad([a[0]+nx*s, a[1]+0.02, a[2]+nz*s], [b[0]+nx*s, b[1]+0.01, b[2]+nz*s],
             up(b, 0.15), up(a, 0.19), 'ladrillo', col);
      }
    }
  }
  // Window with concrete sill and lintel
  function vano(cara, a0, a1, y0, y1, p, nx, ny){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: GLASS, marco: FRAME, nx: nx, ny: ny});
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const q0 = Math.min(p, p + s * 0.12), q1 = Math.max(p, p + s * 0.12);
    for (const [b0, b1] of [[y0 - 0.12, y0], [y1, y1 + 0.14]]){
      if (cara === 'frente' || cara === 'fondo') caja(a0 - 0.12, a1 + 0.12, b0, b1, q0, q1, 'concreto', CONC);
      else caja(q0, q1, b0, b1, a0 - 0.12, a1 + 0.12, 'concreto', CONC);
    }
  }

  // ---------- Main two-storey brick house ----------
  const X0 = 0.8, X1 = 22.5, Z0 = 7.5, Z1 = 26.9;
  caja(X0, X1, 0, 5.4, Z0, Z1, 'ladrillo', BRICK);
  caja(X0 - 0.05, X1 + 0.05, 0, 0.35, Z0 - 0.05, Z1 + 0.05, 'concreto', 0x9a8f84);
  caja(X0 - 0.04, X1 + 0.04, 2.72, 2.88, Z0 - 0.04, Z1 + 0.04, 'ladrillo', BRICK2);

  // ---------- Large hipped tile roof ----------
  const ex0 = 0.2, ex1 = 23.2, ez0 = 6.95, ez1 = 27.6, ey = 5.52, ry = 10.5;
  const zm = (ez0 + ez1) / 2, rx0 = 10.53, rx1 = 12.87;
  caja(ex0, ex1, 5.36, 5.5, ez0, ez1, 'liso', SOFFIT);
  caja(ex0, ex1, 5.38, 5.55, ez0 - 0.06, ez0 + 0.06, 'metal', FASCIA);
  caja(ex0, ex1, 5.38, 5.55, ez1 - 0.06, ez1 + 0.06, 'metal', FASCIA);
  caja(ex0 - 0.06, ex0 + 0.06, 5.38, 5.55, ez0, ez1, 'metal', FASCIA);
  caja(ex1 - 0.06, ex1 + 0.06, 5.38, 5.55, ez0, ez1, 'metal', FASCIA);
  const A = [ex0, ey, ez0], B = [ex1, ey, ez0], C = [ex1, ey, ez1], D = [ex0, ey, ez1];
  const R0 = [rx0, ry, zm], R1 = [rx1, ry, zm];
  tejado(A, B, R1, R0, 25, 0.6, 1);
  tejado(D, A, R0, R0, 24, 0.75, 2);
  tejado(B, C, R1, R1, 24, 0.75, 3);
  tejado(C, D, R0, R1, 16, 1.3, 0);
  caballete(A, R0, 26);
  caballete(B, R1, 26);
  caballete(C, R1, 16);
  caballete(D, R0, 16);
  caballete(R0, R1, 5);
  // Pale cap at the top of the roof
  caja(rx0 - 0.5, rx0 + 0.75, ry - 0.3, ry + 0.24, zm - 0.45, zm + 0.45, 'liso', 0xd9d8d4);
  caja(rx0 - 0.28, rx0 + 0.53, ry + 0.24, ry + 0.38, zm - 0.3, zm + 0.3, 'liso', 0xe6e5e1);

  // ---------- Low front wing ----------
  const WX1 = 11.4, WZ = 0.8;
  caja(X0, WX1, 0, 2.95, WZ, Z0, 'ladrillo', BRICK);
  caja(X0 - 0.05, WX1 + 0.05, 0, 0.35, WZ - 0.05, Z0, 'concreto', 0x9a8f84);
  caja(0.15, 11.85, 2.88, 3.0, 0.2, Z0, 'liso', SOFFIT);
  caja(0.15, 11.85, 2.86, 3.03, 0.16, 0.28, 'metal', FASCIA);
  tejado([0.15, 3.0, 0.2], [11.85, 3.0, 0.2], [11.85, 3.95, Z0], [0.15, 3.95, Z0], 13, 0.75, 2);
  for (const x of [0.15, 11.85])
    cuad([x, 3.0, 0.2], [x, 3.0, Z0], [x, 3.95, Z0], [x, 3.0, 0.2], 'ladrillo', BRICK2);
  // Brick piers and windows of the wing
  for (let i = 0; i < 4; i++){
    const x = X0 + i * (WX1 - X0 - 0.45) / 3;
    caja(x, x + 0.45, 0, 2.9, WZ - 0.14, WZ, 'ladrillo', BRICK2);
  }
  rejilla(X0 + 0.45, WX1, 0.95, 2.4, 3, 1, (a0, a1, y0, y1) => {
    vano('frente', a0 + 0.55, a1 - 0.95, y0, y1, WZ, 3, 2);
  });
  vano('izq', 2.4, 4.4, 0.95, 2.4, X0, 2, 2);
  vano('der', 2.2, 4.6, 0.95, 2.4, WX1, 3, 2);

  // ---------- Main facade ----------
  for (const x of [2.2, 5.3, 8.4]) vano('frente', x, x + 1.7, 4.2, 5.1, Z0, 2, 1);
  for (const x of [12.6, 16.1, 19.6]) vano('frente', x, x + 1.8, 3.65, 5.05, Z0, 2, 2);
  vano('frente', 16.0, 18.0, 0.95, 2.4, Z0, 3, 2);
  vano('frente', 19.5, 21.5, 0.95, 2.4, Z0, 3, 2);
  // Entrance with timber door, side light and small tiled canopy
  caja(12.45, 14.75, 0, 0.16, 6.9, Z0, 'concreto', 0xa79c90);
  caja(12.6, 13.75, 0.16, 2.35, Z0 - 0.07, Z0, 'liso', WOOD);
  for (let k = 0; k < 3; k++)
    caja(12.75, 13.6, 0.35 + k * 0.66, 0.88 + k * 0.66, Z0 - 0.1, Z0 - 0.07, 'liso', 0x6f4932);
  caja(13.55, 13.62, 1.12, 1.32, Z0 - 0.15, Z0 - 0.07, 'metal', 0xc0b48c);
  ventana('frente', 13.85, 14.5, 0.3, 2.35, Z0, {vidrio: GLASS, marco: FRAME, ny: 3});
  caja(12.35, 14.85, 2.46, 2.56, 6.9, Z0, 'liso', SOFFIT);
  tejado([12.35, 2.57, 6.9], [14.85, 2.57, 6.9], [14.85, 2.86, Z0], [12.35, 2.86, Z0], 2, 0.5, 1);

  // ---------- Side facades ----------
  for (const z of [9.2, 13.4, 17.6, 21.8]){
    vano('izq', z, z + 1.7, 3.65, 5.05, X0, 2, 2);
    vano('izq', z, z + 1.7, 0.95, 2.4, X0, 2, 2);
    vano('der', z, z + 1.7, 3.65, 5.05, X1, 2, 2);
    vano('der', z, z + 1.7, 0.95, 2.4, X1, 2, 2);
  }
  // Downpipes
  for (const x of [X0 + 0.12, X1 - 0.22])
    caja(x, x + 0.1, x < 5 ? 3.9 : 0, 5.4, Z0 - 0.1, Z0, 'metal', FASCIA);

  // ---------- Back ----------
  for (const x of [2.2, 6.6, 11.0, 15.4, 19.6]) vano('fondo', x, x + 1.6, 3.9, 5.05, Z1, 2, 1);

  // ---------- Inferred single-storey rear wing ----------
  const bx0 = 4.5, bx1 = 14.5, bz1 = 40, bm = (bx0 + bx1) / 2;
  caja(bx0, bx1, 0, 2.5, Z1, bz1, 'ladrillo', BRICK);
  caja(bx0 - 0.4, bx1 + 0.4, 2.42, 2.55, Z1, bz1 + 0.4, 'liso', SOFFIT);
  const g = 3.7;
  tejado([bx0 - 0.4, 2.56, bz1 + 0.4], [bx0 - 0.4, 2.56, Z1], [bm, g, Z1], [bm, g, bz1 + 0.4], 7, 1.6, 1);
  tejado([bx1 + 0.4, 2.56, Z1], [bx1 + 0.4, 2.56, bz1 + 0.4], [bm, g, bz1 + 0.4], [bm, g, Z1], 7, 1.6, 2);
  cuad([bx0 - 0.4, 2.55, bz1 + 0.38], [bx1 + 0.4, 2.55, bz1 + 0.38], [bm, g, bz1 + 0.38], [bm, g, bz1 + 0.38], 'ladrillo', BRICK);
  caballete([bm, g, Z1], [bm, g, bz1 + 0.4], 10);
  for (const z of [28.6, 32.4, 36.2]){
    vano('izq', z, z + 1.8, 0.9, 2.1, bx0, 2, 1);
    vano('der', z, z + 1.8, 0.9, 2.1, bx1, 2, 1);
  }
  vano('fondo', 6.0, 8.2, 0.9, 2.1, bz1, 3, 1);
  caja(10.6, 11.6, 0, 2.1, bz1, bz1 + 0.07, 'liso', WOOD);
}
