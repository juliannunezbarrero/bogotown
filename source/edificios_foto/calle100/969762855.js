export const medidas = { ancho: 41.4, fondo: 64.5, alto: 13.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x4d617c, OSC = 0x3b4d68, GRIS = 0x7d8da3, BLANCO = 0xc9cfd6;
  const CLARO = 0x8b96a5, TEJA = 0x55585d, LOSA = 0x74777b;
  const VID = 0x8f9ca4, MARCO = 0xe2e5e6;
  const H = 2.65, TOP = 10.9;

  // Wall-local helper: s along the wall, y up, o outwards
  function muro(ax, az, bx, bz){
    const L = Math.sqrt((bx-ax)*(bx-ax) + (bz-az)*(bz-az));
    const dx = (bx-ax)/L, dz = (bz-az)/L;
    const P = (s, y, o) => [ax + dx*s - dz*o, y, az + dz*s + dx*o];
    const q = (s0, s1, y0, y1, o, m, c) =>
      cuad(P(s0,y0,o), P(s1,y0,o), P(s1,y1,o), P(s0,y1,o), m, c);
    const box = (s0, s1, y0, y1, o0, o1, m, c) => {
      q(s0, s1, y0, y1, o1, m, c);
      cuad(P(s0,y0,o0), P(s0,y0,o1), P(s0,y1,o1), P(s0,y1,o0), m, c);
      cuad(P(s1,y0,o0), P(s1,y0,o1), P(s1,y1,o1), P(s1,y1,o0), m, c);
      cuad(P(s0,y1,o0), P(s1,y1,o0), P(s1,y1,o1), P(s0,y1,o1), m, c);
      cuad(P(s0,y0,o0), P(s1,y0,o0), P(s1,y0,o1), P(s0,y0,o1), m, c);
    };
    const win = (s0, s1, y0, y1, o, n) => {
      q(s0, s1, y0, y1, o + 0.03, 'liso', MARCO);
      const g = 0.06, w = (s1 - s0 - g*(n+1))/n;
      for (let i = 0; i < n; i++){
        const a = s0 + g + i*(w+g);
        q(a, a + w, y0 + g, y1 - g, o + 0.06, 'vidrio', VID);
      }
    };
    return { L, P, q, box, win };
  }
  function tri(a, b, c, m, col){
    const k = [(b[0]+c[0])/2, (b[1]+c[1])/2, (b[2]+c[2])/2];
    cuad(a, b, k, c, m, col);
  }

  // Projecting bays with white parapets on the two upper floors
  function colBlanca(w, s0, s1){
    w.box(s0, s1, 2*H - 0.25, TOP - 0.3, 0, 0.35, 'concreto', AZUL);
    for (let f = 0; f < 4; f++){
      const y = f*H;
      if (f >= 2){
        w.box(s0, s1, y - 0.25, y + 0.9, 0.3, 0.6, 'liso', BLANCO);
        w.win(s0 + 0.1, s1 - 0.1, y + 0.92, y + 2.38, 0.35, 5);
      } else {
        w.win(s0 + 0.4, s1 - 0.4, y + 0.95, y + 2.25, 0, 4);
      }
    }
  }
  // Tall blue-grey spandrels with low strip windows
  function colGris(w, s0, s1){
    for (let f = 0; f < 4; f++){
      const y = f*H;
      if (f > 0) w.box(s0, s1, y - 0.35, y + 1.45, 0, 0.5, 'concreto', GRIS);
      w.win(s0 + 0.1, s1 - 0.1, y + 1.47, y + 2.28, 0.02, 4);
    }
  }
  // Large windows with a blue-grey parapet
  function colVentana(w, s0, s1, sal, n){
    for (let f = 0; f < 4; f++){
      const y = f*H;
      if (f > 0) w.box(s0, s1, y - 0.25, y + 0.9, 0, sal, 'concreto', GRIS);
      w.win(s0 + 0.15, s1 - 0.15, y + 0.93, y + 2.38, 0, n);
    }
  }
  function simples(w, lista, n){
    for (let k = 0; k < lista.length; k++)
      for (let f = 0; f < 4; f++)
        w.win(lista[k][0], lista[k][1], f*H + 0.95, f*H + 2.3, 0, n);
  }

  // ---------- SOLID VOLUMES ----------
  caja(7.3, 17.3, 0, TOP, 8, 33.2, 'concreto', AZUL);
  caja(0.9, 11.2, 0, TOP + 0.03, 29.2, 54, 'concreto', AZUL);
  caja(7.8, 27.3, 0, TOP, 48.1, 58.4, 'concreto', AZUL);
  caja(27.2, 33.2, 0, TOP, 48.1, 58.4, 'concreto', AZUL);

  // ---------- FRONT BLOCK (oblique) ----------
  const A = muro(1.92, 0.65, 7.3, 13.91);
  const F = muro(17.3, 7.91, 1.92, 0.65);
  A.q(0, A.L, 0, TOP, 0, 'concreto', AZUL);
  F.q(0, F.L, 0, TOP, 0, 'concreto', AZUL);
  A.box(0, A.L, 0, 0.35, 0, 0.06, 'concreto', OSC);
  F.box(0, F.L, 0, 0.35, 0, 0.06, 'concreto', OSC);

  colVentana(A, 0.35, 3.7, 0.45, 3);
  colGris(A, 4.4, 8.7);
  colBlanca(A, 9.3, 14.1);
  A.box(0, 4.2, 10.6, 11.1, 0, 0.12, 'concreto', OSC);
  A.box(4.2, A.L, 10.5, 11.1, 0, 0.6, 'concreto', OSC);

  // Mostly blank gable; windows only at its far right end
  simples(F, [[1.0, 2.8], [4.0, 5.2]], 2);

  // Gabled roof over the front block
  const e0 = [1.92, TOP, 0.65], e1 = [7.3, TOP, 13.91];
  const d0 = [17.3, TOP, 7.91], d1 = [17.3, TOP, 13.3];
  const r0 = [9.61, 12.7, 4.28], r1 = [13.38, 12.7, 13.56];
  tri(r0, e0, d0, 'concreto', AZUL);
  tri(r1, e1, d1, 'concreto', AZUL);
  cuad(e0, e1, r1, r0, 'concreto', TEJA);
  tri(r0, r1, d1, 'concreto', TEJA);
  tri(r0, d1, d0, 'concreto', TEJA);

  // ---------- RECESSED WALL WITH ENTRANCE ----------
  const R = muro(7.3, 13.91, 7.3, 29.2);
  R.box(0, R.L, 0, 0.35, 0, 0.06, 'concreto', OSC);
  colVentana(R, 0.8, 4.2, 0.45, 3);
  colVentana(R, 10.6, 14.4, 0.45, 3);
  for (let f = 1; f < 4; f++) R.win(6.3, 8.5, f*H + 0.9, f*H + 2.2, 0, 2);
  R.win(6.1, 8.7, 0.05, 2.3, 0.05, 3);
  R.box(5.7, 9.1, 2.4, 2.62, 0, 0.6, 'concreto', BLANCO);
  R.box(0, R.L, 10.5, 11.15, -0.2, 0.2, 'concreto', OSC);

  // ---------- SECOND BLOCK, LEFT FACADE ----------
  const B = muro(0.9, 29.2, 0.9, 54);
  B.box(0, B.L, 0, 0.35, 0, 0.06, 'concreto', OSC);
  colBlanca(B, 0.5, 5.7);
  colGris(B, 6.3, 10);
  colVentana(B, 10.5, 13.9, 0.4, 3);
  colGris(B, 14.4, 18.6);
  colBlanca(B, 19.2, 24.4);
  B.box(0, B.L, 10.5, 11.15, -0.2, 0.6, 'concreto', OSC);

  // Street-facing gable of the second block
  for (let f = 0; f < 4; f++){
    const y = f*H;
    if (f > 0) caja(2.5, 5.9, y - 0.25, y + 0.9, 28.75, 29.25, 'concreto', GRIS);
    ventana('frente', 2.65, 5.75, y + 0.93, y + 2.38, 29.2, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  }
  const g = [[0.9, TOP, 29.2], [4.6, 12.9, 29.2], [9.2, TOP, 29.2]];
  const h = [[0.9, TOP, 37], [4.6, 12.9, 37], [9.2, TOP, 37]];
  tri(g[1], g[0], g[2], 'concreto', AZUL);
  tri(h[1], h[0], h[2], 'concreto', AZUL);
  cuad(g[0], h[0], h[1], g[1], 'concreto', TEJA);
  cuad(g[1], h[1], h[2], g[2], 'concreto', TEJA);

  // ---------- PENTHOUSES ----------
  function atico(x0, x1, z0, z1){
    caja(x0, x1, TOP - 0.05, 12.6, z0, z1, 'concreto', CLARO);
    inclinado(x0, x1, 13.4, z0, 12.6, z1, 'concreto', TEJA);
    pano('frente', x0, x1, 12.6, 13.4, z0, 'concreto', CLARO);
    tri([x0, 13.4, z0], [x0, 12.6, z0], [x0, 12.6, z1], 'concreto', CLARO);
    tri([x1, 13.4, z0], [x1, 12.6, z0], [x1, 12.6, z1], 'concreto', CLARO);
    ventana('izq', z0 + 1, z1 - 1.6, 11.5, 12.45, x0, {vidrio: VID, marco: MARCO, nx: 4});
    ventana('der', z0 + 1, z1 - 1.6, 11.5, 12.45, x1, {vidrio: VID, marco: MARCO, nx: 4});
    caja(x0 + 0.5, x0 + 0.7, 12.5, 13.8, z1 - 0.7, z1 - 0.5, 'metal', 0x777c82);
    caja(x0 + 0.42, x0 + 0.78, 13.75, 13.9, z1 - 0.78, z1 - 0.42, 'metal', 0x666b70);
  }
  atico(9.2, 14.8, 14.3, 20.5);
  atico(3.6, 8.8, 37.6, 43.6);
  atico(18, 24, 50.5, 56);

  // ---------- RIGHT SIDE OF FRONT BLOCK ----------
  const D = muro(17.3, 33.2, 17.3, 7.91);
  D.box(0, D.L, 0, 0.35, 0, 0.06, 'concreto', OSC);
  simples(D, [[1.2, 4.0], [6.0, 8.8], [11.0, 13.8], [16.0, 18.8], [21.2, 23.8]], 3);
  D.box(0, 19.8, 10.5, 11.15, -0.2, 0.08, 'concreto', OSC);
  // Inner back wall of front block
  const K = muro(11.2, 33.2, 17.3, 33.2);
  simples(K, [[2.2, 3.8]], 2);
  K.box(0, K.L, 10.5, 11.15, -0.2, 0.08, 'concreto', OSC);

  // ---------- COURTYARD SIDE OF SECOND BLOCK ----------
  const E = muro(11.2, 48.1, 11.2, 33.2);
  simples(E, [[1.4, 4.2], [6.0, 8.8], [10.6, 13.0]], 3);
  E.box(0, E.L, 10.5, 11.15, -0.2, 0.08, 'concreto', OSC);

  // ---------- REAR WING ----------
  const cols = [[12.6, 15.8], [17.0, 20.2], [21.4, 24.6], [25.6, 28.4], [29.4, 32.6]];
  for (let k = 0; k < cols.length; k++){
    for (let f = 0; f < 4; f++){
      const y = f*H;
      if (f > 0) caja(cols[k][0], cols[k][1], y - 0.25, y + 0.9, 47.75, 48.15, 'concreto', k % 2 ? GRIS : BLANCO);
      ventana('frente', cols[k][0] + 0.1, cols[k][1] - 0.1, y + 0.93, y + 2.38, 48.1, {vidrio: VID, marco: MARCO, nx: 3});
    }
  }
  caja(11.2, 33.2, 10.5, 11.15, 47.9, 48.3, 'concreto', OSC);

  // Oblique end of rear wing
  const N = muro(41.1, 54.0, 33.2, 48.1);
  const S = muro(27.3, 58.4, 41.1, 63.2);
  const Q = muro(41.1, 63.2, 41.1, 54.0);
  const oblicuos = [N, S, Q];
  for (let k = 0; k < 3; k++){
    const w = oblicuos[k];
    w.q(0, w.L, 0, TOP, 0, 'concreto', AZUL);
    w.box(0, w.L, 0, 0.35, 0, 0.06, 'concreto', OSC);
    w.box(0, w.L, 10.5, 11.15, -0.2, 0.08, 'concreto', OSC);
  }
  cuad([33.2, TOP + 0.02, 48.1], [41.1, TOP + 0.02, 54.0], [41.1, TOP + 0.02, 63.2], [27.3, TOP + 0.02, 58.4], 'concreto', LOSA);
  simples(N, [[1.2, 4.0], [5.6, 8.4]], 3);
  simples(S, [[1.4, 4.2], [6.0, 8.8], [10.4, 13.2]], 3);
  simples(Q, [[3.6, 5.6]], 2);

  // Back facade
  const T = muro(7.8, 58.4, 27.3, 58.4);
  T.box(0, T.L, 0, 0.35, 0, 0.06, 'concreto', OSC);
  simples(T, [[1.0, 3.8], [5.6, 8.4], [10.4, 13.2], [15.2, 18.0]], 3);
  T.box(0, T.L, 10.5, 11.15, -0.2, 0.08, 'concreto', OSC);
  const U = muro(0.9, 54, 7.8, 54);
  simples(U, [[2.2, 4.8]], 3);
  U.box(0, U.L, 10.5, 11.15, -0.2, 0.08, 'concreto', OSC);
  const V = muro(7.8, 54, 7.8, 58.4);
  simples(V, [[1.4, 3.0]], 2);
  V.box(0, V.L, 10.5, 11.15, -0.2, 0.08, 'concreto', OSC);

  // ---------- FLAT ROOF SURFACES ----------
  techo(7.5, 17.1, 20.6, 29.1, TOP + 0.05, 'concreto', LOSA);
  techo(1.1, 11, 43.7, 53.8, TOP + 0.08, 'concreto', LOSA);
  techo(11.3, 33, 48.3, 58.2, TOP + 0.05, 'concreto', LOSA);
}
