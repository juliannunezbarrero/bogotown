export const medidas = { ancho: 14.4, fondo: 19.1, alto: 14.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8f8c86, GRIS2 = 0x7b7873, OSC = 0x5f5c58, CLARO = 0xc6c4be, NEGRO = 0x24231f;
  const LAD = 0x9c6249, VID = 0x59646b, MAR = 0xa9abaa;
  // oblique facade line; d = distance projecting out of it
  const zf = x => 4.5 * (14.4 - x) / 14;
  const P = (x, y, d) => [x, y, zf(x) - d];
  const cara = (x0, x1, y0, y1, d, m, c) => cuad(P(x0,y0,d), P(x1,y0,d), P(x1,y1,d), P(x0,y1,d), m, c);
  // box parallel to the oblique facade
  const obox = (x0, x1, y0, y1, d0, d1, m, c) => {
    cara(x0, x1, y0, y1, d1, m, c);
    cara(x0, x1, y0, y1, d0, m, c);
    cuad(P(x0,y0,d0), P(x0,y0,d1), P(x0,y1,d1), P(x0,y1,d0), m, c);
    cuad(P(x1,y0,d0), P(x1,y0,d1), P(x1,y1,d1), P(x1,y1,d0), m, c);
    cuad(P(x0,y1,d0), P(x1,y1,d0), P(x1,y1,d1), P(x0,y1,d1), m, c);
    cuad(P(x0,y0,d0), P(x1,y0,d0), P(x1,y0,d1), P(x0,y0,d1), m, c);
  };
  // volume with oblique front and straight back
  const prisma = (x0, x1, y0, y1, d, zb, m, c) => {
    cara(x0, x1, y0, y1, d, m, c);
    cuad([x0,y0,zb], [x1,y0,zb], [x1,y1,zb], [x0,y1,zb], m, c);
    cuad(P(x0,y0,d), [x0,y0,zb], [x0,y1,zb], P(x0,y1,d), m, c);
    cuad(P(x1,y0,d), [x1,y0,zb], [x1,y1,zb], P(x1,y1,d), m, c);
    cuad(P(x0,y1,d), P(x1,y1,d), [x1,y1,zb], [x0,y1,zb], m, c);
  };
  const vent = (x0, x1, y0, y1, d, nx, ny, vid, mar) => {
    const g = 0.06, a = d - 0.02, b = d + 0.06;
    cara(x0, x1, y0, y1, d + 0.02, 'vidrio', vid);
    obox(x0, x1, y0, y0 + g, a, b, 'metal', mar);
    obox(x0, x1, y1 - g, y1, a, b, 'metal', mar);
    for (let i = 0; i <= nx; i++) {
      const x = x0 + (x1 - x0 - g) * i / nx;
      obox(x, x + g, y0, y1, a, b, 'metal', mar);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      obox(x0, x1, y - 0.025, y + 0.025, a, b, 'metal', mar);
    }
  };
  const persiana = (x0, x1, y0, y1, d, c) => {
    obox(x0, x1, y0, y1, d - 0.05, d + 0.02, 'metal', c);
    for (let y = y0 + 0.2; y < y1 - 0.05; y += 0.2) cara(x0, x1, y, y + 0.03, d + 0.03, 'liso', 0x85878a);
  };
  const reja = (x0, x1, y, h, d) => {
    obox(x0, x1, y + h - 0.05, y + h, d - 0.04, d, 'metal', 0x3a3936);
    obox(x0, x1, y, y + 0.05, d - 0.04, d, 'metal', 0x3a3936);
    const n = Math.round((x1 - x0) / 0.16);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.03) * i / n;
      cara(x, x + 0.03, y, y + h, d - 0.02, 'metal', 0x3a3936);
    }
  };
  // exposed block / patched masonry
  const bloques = (x0, x1, y0, y1, d, nx, ny, tonos, m) => {
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const a = x0 + (x1 - x0) * i / nx, b = x0 + (x1 - x0) * (i + 1) / nx;
      const e = y0 + (y1 - y0) * j / ny, f = y0 + (y1 - y0) * (j + 1) / ny;
      cara(a + 0.012, b - 0.012, e + 0.012, f - 0.012, d + 0.015, m, tonos[(i * 5 + j * 3 + i * j) % tonos.length]);
    }
  };
  const TB = [0x96938d, 0x85827c, 0x9f9c96, 0x7d7a75, 0x8d8a84];
  const TL = [0xa3654a, 0x94583f, 0xae7256, 0x9b6950];

  // ================= MAIN BODY (4 levels) =================
  const L = 4.2, R = 14.4, ZB = 17.5, M = 8.5;
  prisma(L, R, 0, 10.3, -1.2, ZB, 'concreto', GRIS2);

  // ---- ground floor ----
  obox(L, 4.45, 0, 4.2, -1.2, 0, 'concreto', CLARO);
  obox(4.45, 5.85, 0, 4.2, -1.2, -0.12, 'concreto', GRIS);
  persiana(4.5, 5.8, 0.05, 2.9, -0.1, 0xb9bbba);
  persiana(4.5, 5.8, 3.0, 3.8, -0.1, 0xcfd0cd);
  obox(5.85, 6.1, 0, 4.2, -1.2, 0, 'concreto', CLARO);
  obox(6.1, M, 3.3, 4.2, -1.2, 0, 'concreto', GRIS);
  persiana(6.15, 8.45, 3.0, 3.6, 0, 0x9b9d9c);
  cara(6.1, M, 0, 3.3, -1.17, 'liso', NEGRO);
  // display cases at the entrance
  obox(6.2, 7.5, 0, 0.45, -0.9, -0.3, 'liso', 0xd8d8d3);
  obox(6.2, 7.5, 0.45, 1.25, -0.9, -0.3, 'vidrio', 0x8fa0a3);
  obox(6.2, 7.5, 1.25, 1.31, -0.92, -0.28, 'metal', 0xc4c6c6);
  // pier with posters
  obox(M, 9.9, 0, 4.2, -1.2, 0, 'concreto', CLARO);
  const pos = [0xb84a4a, 0xe0d9c0, 0x4d7fa8, 0xd9b04a, 0xe6e6e2, 0x7fa06a, 0xa05a8a, 0xdedbd0];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++)
    cara(8.75 + i * 0.52, 9.2 + i * 0.52, 0.75 + j * 0.58, 1.26 + j * 0.58, 0.02, 'liso', pos[(i * 3 + j) % 8]);
  // big shop window
  obox(9.9, 13.4, 0, 0.7, -1.2, 0, 'concreto', CLARO);
  obox(9.9, 13.4, 3.4, 4.2, -1.2, 0, 'concreto', CLARO);
  obox(9.9, 13.4, 0.7, 3.4, -1.2, -0.15, 'liso', 0x4a4a46);
  vent(9.95, 13.35, 0.72, 3.38, -0.12, 3, 2, 0x77868b, 0xd2d4d3);
  for (let i = 0; i < 9; i++)
    cara(10.08 + i * 0.36, 10.36 + i * 0.36, 0.82, 1.2 + (i % 3) * 0.1, -0.03, 'liso', pos[(i * 3 + 1) % 8]);
  obox(13.4, R, 0, 4.2, -1.2, 0, 'concreto', CLARO);
  cara(13.6, 14.2, 0.6, 1.5, 0.02, 'liso', 0xaeb0b4);

  // ---- slab over the ground floor, projecting ----
  obox(L, R, 4.2, 4.45, -1.2, 0.5, 'concreto', GRIS);
  obox(M, 10.45, 4.25, 4.85, 0.4, 0.75, 'concreto', 0xb5b2ab);
  obox(10.55, R, 4.2, 5.0, 0.4, 0.8, 'concreto', CLARO);

  // ---- left half: two window bays, floors 2-3, block wall on 4 ----
  const bays = [[L, 6.3, 0.5], [6.3, M, 0.62]];
  for (const [a, b, d] of bays) {
    obox(a, b, 4.45, 10.3, -1.2, d, 'concreto', GRIS);
    vent(a + 0.22, b - 0.18, 5.5, 7.0, d, 3, 1, VID, MAR);
    obox(a + 0.1, b - 0.08, 5.38, 5.48, d - 0.02, d + 0.12, 'concreto', GRIS2);
    obox(a, b, 7.25, 7.5, d - 0.02, d + 0.12, 'concreto', OSC);
    bloques(a + 0.05, b - 0.05, 7.52, 8.28, d, 5, 3, TB, 'concreto');
    vent(a + 0.22, b - 0.18, 8.35, 9.65, d, 3, 1, 0x6b7479, 0x8f9190);
    bloques(a + 0.05, b - 0.05, 9.7, 10.12, d, 5, 2, TB, 'concreto');
    obox(a, b, 10.15, 10.38, d - 0.02, d + 0.12, 'concreto', OSC);
    const h = a === L ? 11.7 : 12.15;
    obox(a, b, 10.3, h, d - 0.18, d, 'concreto', GRIS);
    bloques(a + 0.05, b - 0.05, 10.4, h - 0.02, d, 5, 5, TB, 'concreto');
  }

  // ---- right half: recessed balconies ----
  obox(12.95, R, 4.45, 10.3, -1.2, 0.5, 'concreto', GRIS2);
  bloques(13.05, 14.35, 7.6, 10.2, 0.5, 3, 8, [0x7d7a75, 0x74716c, 0x85827c], 'concreto');
  obox(M, 8.75, 4.45, 10.3, -1.2, 0.55, 'concreto', GRIS);
  obox(10.4, 10.7, 4.45, 10.3, -1.2, 0.55, 'concreto', GRIS);
  obox(M, 12.95, 7.1, 7.45, -1.2, 0.6, 'concreto', GRIS2);
  obox(M, 12.95, 10.0, 10.35, -1.2, 0.6, 'concreto', GRIS2);
  const huecos = [[8.75, 10.4], [10.7, 12.95]];
  for (const [a, b] of huecos) {
    // floor 2
    cara(a, b, 4.45, 7.1, -1.18, 'liso', 0x3b3935);
    vent(a + 0.2, b - 0.2, 4.9, 6.7, -1.17, 2, 1, 0x4a5358, 0x77756f);
    obox(a, b, 4.45, 5.0, 0.3, 0.5, 'concreto', GRIS2);
    reja(a, b, 5.0, 0.6, 0.48);
    // small corrugated eave
    cuad(P(a - 0.05, 7.12, 0.5), P(b + 0.05, 7.12, 0.5), P(b + 0.05, 6.88, 0.95), P(a - 0.05, 6.88, 0.95), 'metal', 0x9b9994);
    const n = Math.round((b - a) / 0.2);
    for (let i = 0; i < n; i++) {
      const x = a + (b - a) * i / n;
      cara(x, x + 0.11, 6.78, 6.89, 0.95, 'metal', 0xaaa8a2);
    }
    // floor 3
    cara(a, b, 7.45, 10.0, -1.18, 'liso', 0x45423e);
    obox(a, b, 7.45, 8.05, 0.32, 0.52, 'concreto', GRIS);
    vent(a + 0.02, b - 0.02, 8.05, 8.85, 0.4, 3, 1, 0x66727a, 0x8f9190);
    vent(a + 0.2, b - 0.2, 8.0, 9.7, -1.17, 2, 1, 0x4a5358, 0x77756f);
    // floor 4 parapet
    obox(a, b, 10.35, 11.25, 0.35, 0.52, 'concreto', GRIS);
    bloques(a, b, 10.4, 11.22, 0.52, 6, 3, TB, 'concreto');
  }
  // water stains under the slabs
  for (let i = 0; i < 9; i++) {
    const x = 10.7 + i * 0.4;
    cara(x, x + 0.16, 4.62 - (i % 3) * 0.12, 5.0, 0.81, 'concreto', 0x8a8780);
  }

  // ================= FLOOR 4, OPEN UNDER THE ROOF =================
  const ry = (x, z) => 13.25 + 0.05 * (x - L) - 0.06 * z;
  const Q = (x, d, e) => [x, ry(x, zf(x) - d) + e, zf(x) - d];
  const D4 = -2.2;
  cuad(P(L,10.3,D4), P(R,10.3,D4), Q(R,D4,0), Q(L,D4,0), 'concreto', 0x55524d);
  cuad([L,10.3,ZB], [R,10.3,ZB], [R,ry(R,ZB),ZB], [L,ry(L,ZB),ZB], 'concreto', GRIS2);
  cuad(P(L,10.3,D4), [L,10.3,ZB], [L,ry(L,ZB),ZB], Q(L,D4,0), 'concreto', GRIS);
  cuad(P(R,10.3,D4), [R,10.3,ZB], [R,ry(R,ZB),ZB], Q(R,D4,0), 'concreto', GRIS);
  vent(5.0, 7.6, 11.0, 12.5, D4, 3, 1, 0x4a5358, 0x77756f);
  vent(9.4, 12.4, 11.0, 12.5, D4, 3, 1, 0x4a5358, 0x77756f);
  // side walls of the terrace
  obox(L, L + 0.15, 10.3, 11.7, D4, 0.4, 'concreto', GRIS);
  obox(R - 0.15, R, 10.3, 12.9, D4, 0.4, 'concreto', GRIS2);
  obox(12.95, R, 10.3, 12.2, 0.32, 0.5, 'concreto', GRIS2);
  // posts up to the roof
  for (const [a, w] of [[L, 0.18], [6.2, 0.16], [M, 0.25], [10.42, 0.25], [12.95, 0.22], [14.18, 0.22]])
    obox(a, a + w, 10.3, ry(a, zf(a) - 0.4) - 0.01, 0.2, 0.45, 'concreto', GRIS);

  // corrugated roof, high at the front, falling to the back
  const X0 = 3.55, DO = 1.05;
  for (const e of [0, 0.07])
    cuad(Q(X0,DO,e), Q(R,DO,e), [R,ry(R,ZB)+e,ZB], [X0,ry(X0,ZB)+e,ZB], 'metal', e ? 0x85827d : 0x57534e);
  cuad(Q(X0,DO,0), Q(R,DO,0), Q(R,DO,0.07), Q(X0,DO,0.07), 'metal', 0x6d6a66);
  const nr = 36, pr = (R - X0) / nr;
  for (let i = 0; i < nr; i++) {
    const a = X0 + pr * i, m = a + pr * 0.35, b = a + pr * 0.7;
    cuad(Q(a,DO,0.07), Q(m,DO,0.14), [m,ry(m,ZB)+0.14,ZB], [a,ry(a,ZB)+0.07,ZB], 'metal', 0x8f8c87);
    cuad(Q(m,DO,0.14), Q(b,DO,0.07), [b,ry(b,ZB)+0.07,ZB], [m,ry(m,ZB)+0.14,ZB], 'metal', 0x7a7772);
  }
  // timber beams under the eave
  for (const d of [0.9, 0.35])
    cuad(Q(X0,d,-0.14), Q(R,d,-0.14), Q(R,d,0.01), Q(X0,d,0.01), 'liso', 0x4e4338);
  // orange sheet structure on top
  caja(7.2, 9.8, 12.95, 13.85, 2.6, 5.0, 'liso', 0xb9532c);
  for (let i = 0; i < 9; i++)
    caja(7.2 + i * 0.29, 7.34 + i * 0.29, 13.2, 13.95, 2.54, 5.03, 'liso', 0xd4693a);
  // mast at the right corner
  caja(14.1, 14.18, 12.9, 14.8, 0.3, 0.38, 'metal', 0x4a4845);
  caja(13.95, 14.38, 14.6, 14.68, 0.3, 0.38, 'metal', 0x4a4845);

  // ================= SUPERMARKET SIGN =================
  const AM = 0xd3c62c, TI = 0x24405e;
  obox(3.85, 8.5, 4.05, 5.3, 0.3, 0.66, 'liso', AM);
  obox(3.85, 4.4, 4.05, 5.3, 0.6, 0.72, 'liso', 0xc0693a);
  cara(3.93, 4.32, 4.3, 5.0, 0.74, 'liso', 0xd9a23c);
  // blue emblem
  cuad(P(4.45,4.35,0.69), P(5.05,4.35,0.69), P(4.95,4.75,0.69), P(4.6,5.1,0.69), 'liso', 0x2c4f86);
  cuad(P(4.62,4.42,0.71), P(4.98,4.42,0.71), P(4.85,4.6,0.71), P(4.68,4.72,0.71), 'liso', 0xe8e4d0);
  const seg = [
    [5.1, 6.23, 'CARNES', 'SUPER', 'FRUTAS'],
    [6.23, 7.36, 'Y MAS', 'MERCADO', 'VERDURAS'],
    [7.36, 8.5, 'CARNES', '', 'GRANOS']
  ];
  for (const [a, b, t, s, u] of seg) {
    const z = zf(b) - 0.7;
    caja(a, b, 4.05, 5.3, z, zf(a) - 0.4, 'liso', AM);
    aviso('frente', a + 0.02, b - 0.02, 4.42, 4.95, z - 0.02, t, {fondo: AM, tinta: TI});
    if (s) aviso('frente', a + 0.02, b - 0.02, 4.97, 5.27, z - 0.02, s, {fondo: AM, tinta: TI});
    aviso('frente', a + 0.05, b - 0.05, 4.1, 4.38, z - 0.02, u, {fondo: AM, tinta: 0x4b5a35});
  }

  // ================= LOWER LEFT VOLUME (3 levels) =================
  const A = 0.4, C = 2.35;
  prisma(A, L, 0, 9.0, -1.0, 19.0, 'concreto', GRIS2);
  obox(A, 0.65, 0, 3.4, -1, 0, 'concreto', GRIS);
  obox(0.65, 2.1, 0, 3.4, -1, -0.15, 'concreto', GRIS);
  persiana(0.7, 1.35, 0.05, 2.5, -0.13, 0xc9cac7);
  vent(1.4, 2.08, 0.6, 2.5, -0.13, 1, 2, VID, 0xd0d1cf);
  cara(0.7, 2.05, 2.65, 3.25, -0.12, 'liso', 0xb9b7b0);
  obox(2.1, 2.45, 0, 3.4, -1, 0, 'concreto', GRIS2);
  obox(2.45, 3.95, 2.8, 3.4, -1, 0, 'concreto', GRIS2);
  cara(2.45, 3.95, 0, 2.8, -0.97, 'liso', NEGRO);
  obox(2.6, 3.4, 0, 2.2, -0.98, -0.9, 'metal', 0x55504a);
  obox(3.95, L, 0, 3.4, -1, 0, 'concreto', GRIS);
  for (const [a, b, d] of [[A, C, 0.3], [C, L, 0.45]]) {
    obox(a, b, 3.4, 9.0, -1.0, d, 'concreto', GRIS);
    obox(a, b, 3.4, 3.65, d - 0.02, d + 0.08, 'concreto', CLARO);
    vent(a + 0.15, b - 0.15, 4.6, 6.0, d, 3, 1, 0x9aa0a0, 0xc8c9c6);
    obox(a, b, 6.2, 6.5, d - 0.02, d + 0.08, 'concreto', 0xaaa8a2);
    bloques(a + 0.04, b - 0.04, 6.52, 7.35, d, 6, 5, TL, 'ladrillo');
    vent(a + 0.15, b - 0.15, 7.4, 8.6, d, 3, 1, 0x8b9396, 0xb9bab7);
    obox(a, b, 8.75, 9.02, d - 0.02, d + 0.15, 'concreto', OSC);
  }
  // corrugated roof of the lower volume
  cuad(P(A,9.35,0.75), P(L,9.35,0.75), [L,9.05,19.0], [A,9.05,19.0], 'metal', 0x76736e);
  cuad(P(A,9.0,0.6), P(L,9.0,0.6), P(L,9.35,0.75), P(A,9.35,0.75), 'metal', 0x5b5854);
  cuad(P(A,9.0,0.6), P(A,9.35,0.75), [A,9.05,19.0], [A,9.0,19.0], 'concreto', GRIS2);
  cuad([A,9.0,19.0], [L,9.0,19.0], [L,9.05,19.0], [A,9.05,19.0], 'concreto', GRIS2);
  for (let i = 0; i < 12; i++) {
    const x = A + 0.05 + i * 0.31;
    cuad(P(x,9.38,0.76), P(x+0.12,9.38,0.76), [x+0.12,9.08,19.0], [x,9.08,19.0], 'metal', 0x8b8883);
  }

  // ================= BACK AND PARTY WALLS =================
  for (const y of [4.2, 7.3, 10.2]) {
    caja(L, R, y, y + 0.2, ZB - 0.05, ZB + 0.06, 'concreto', OSC);
    caja(R - 0.05, R, y, y + 0.2, 1.5, ZB, 'concreto', OSC);
  }
  for (const y of [1.2, 5.2, 8.3])
    rejilla(6.2, 14.0, y, y + 1.4, 3, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MAR, nx: 2}), {margenX: 0.5, margenY: 0});
  for (const y of [1.2, 4.6, 7.2])
    ventana('fondo', 1.3, 3.3, y, y + 1.2, 19.0, {vidrio: VID, marco: MAR, nx: 2, saliente: 0.05});
}
