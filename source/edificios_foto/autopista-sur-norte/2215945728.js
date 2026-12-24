export const medidas = { ancho: 42.1, fondo: 83.5, alto: 14.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5a42, BR2 = 0x8c4e3a, OSC = 0x5e382c, MAR = 0x3b302b, TEJ = 0x7b4838, REM = 0x6b4437;
  const VID = [0x8d9ea3, 0xb4bcb9, 0x77898f];
  const H = 11.9, HR = 13.1, PISO = 2.7, SILL = 1.2, NP = 4;

  // Plan corners [x, z], slightly inside the lot so the bays can project
  const C2 = [0.8, 7.28], C1 = [7.0, 0.8], D = [32.9, 0.8], E = [40.5, 16.4], F = [12.0, 11.2],
        G = [18.4, 27.8], Hh = [18.4, 53.8], I = [11.6, 54.0], J = [11.6, 71.3], K = [40.6, 66.0],
        L = [32.6, 83.0], M = [7.0, 82.4], N = [0.8, 75.3];

  // ---- wall frames: t along the wall, y height, o outward offset ----
  function marcoDe(A, B, cara){
    const dx = B[0] - A[0], dz = B[1] - A[1], len = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / len, uz = dz / len;
    return { A: A, len: len, cara: cara,
      at: (t, y, o) => [A[0] + ux * t + uz * o, y, A[1] + uz * t - ux * o] };
  }
  function plano(f, t0, t1, y0, y1, o, mat, col){
    cuad(f.at(t0, y0, o), f.at(t1, y0, o), f.at(t1, y1, o), f.at(t0, y1, o), mat, col);
  }
  function lado(f, t, y0, y1, o0, o1, mat, col){
    cuad(f.at(t, y0, o0), f.at(t, y0, o1), f.at(t, y1, o1), f.at(t, y1, o0), mat, col);
  }
  function tapa(f, t0, t1, y, o0, o1, mat, col){
    cuad(f.at(t0, y, o0), f.at(t1, y, o0), f.at(t1, y, o1), f.at(t0, y, o1), mat, col);
  }
  function bloque(f, t0, t1, y0, y1, o0, o1, mat, col){
    plano(f, t0, t1, y0, y1, o1, mat, col);
    lado(f, t0, y0, y1, o0, o1, mat, col);
    lado(f, t1, y0, y1, o0, o1, mat, col);
    tapa(f, t0, t1, y1, o0, o1, mat, col);
    if (y0 > 0) tapa(f, t0, t1, y0, o0, o1, mat, col);
  }
  function win(f, t0, t1, y0, y1, o, nx, vid){
    if (f.cara === 'frente') {
      ventana('frente', f.A[0] + t0, f.A[0] + t1, y0, y1, f.A[1] - o, {vidrio: vid, marco: MAR, nx: nx, ny: 1});
      return;
    }
    if (f.cara === 'izq') {
      ventana('izq', f.A[1] - t1, f.A[1] - t0, y0, y1, f.A[0] - o, {vidrio: vid, marco: MAR, nx: nx, ny: 1});
      return;
    }
    plano(f, t0, t1, y0, y1, o + 0.03, 'vidrio', vid);
    bloque(f, t0, t1, y0, y0 + 0.07, o, o + 0.06, 'metal', MAR);
    bloque(f, t0, t1, y1 - 0.07, y1, o, o + 0.06, 'metal', MAR);
    for (let k = 0; k <= nx; k++) {
      const c = t0 + 0.035 + (t1 - t0 - 0.07) * k / nx;
      plano(f, c - 0.035, c + 0.035, y0 + 0.07, y1 - 0.07, o + 0.05, 'metal', MAR);
    }
  }
  // cheap window for the courtyard and rear
  function winSimple(f, t0, t1, y0, y1, vid){
    plano(f, t0 - 0.07, t1 + 0.07, y0 - 0.07, y1 + 0.07, 0.03, 'metal', MAR);
    const m = t0 + (t1 - t0) * 0.35;
    plano(f, t0, m - 0.03, y0, y1, 0.06, 'vidrio', vid);
    plano(f, m + 0.03, t1, y0, y1, 0.06, 'vidrio', vid);
  }
  // wall with real vertical recesses [t0, t1, depth]
  function muro(f, huecos){
    let t = 0;
    for (const h of (huecos || [])) {
      plano(f, t, h[0], 0, H, 0, 'ladrillo', BR);
      plano(f, h[0], h[1], 0, H, -h[2], 'ladrillo', OSC);
      lado(f, h[0], 0, H, -h[2], 0, 'ladrillo', OSC);
      lado(f, h[1], 0, H, -h[2], 0, 'ladrillo', OSC);
      t = h[1];
    }
    plano(f, t, f.len, 0, H, 0, 'ladrillo', BR);
  }
  // brick bay, windows on its front and on its open sides
  function mirador(f, t0, t1, o, nx, izqAb, derAb, s){
    bloque(f, t0, t1, 0, 11.15, 0, o, 'ladrillo', BR);
    for (let i = 0; i < NP; i++) {
      const y0 = SILL + i * PISO, y1 = y0 + 1.5, v = VID[(i + s) % 3];
      win(f, t0 + 0.03, t1 - 0.03, y0, y1, o, nx, v);
      if (izqAb) lado(f, t0 - 0.03, y0, y1, 0.06, o, 'vidrio', v);
      if (derAb) lado(f, t1 + 0.03, y0, y1, 0.06, o, 'vidrio', v);
    }
  }
  function columna(f, t0, t1, alto, nx, s, o){
    for (let i = 0; i < NP; i++) {
      const y1 = SILL + i * PISO + 1.5;
      win(f, t0, t1, y1 - alto, y1, o || 0, nx, VID[(i * 2 + s) % 3]);
    }
  }
  function remate(f){
    bloque(f, 0, f.len, H - 0.12, H + 0.05, -0.12, 0.06, 'liso', REM);
  }
  function hastial(f){
    const m = f.len / 2;
    cuad(f.at(0, H, 0), f.at(m, H, 0), f.at(f.len, H, 0), f.at(m, HR, 0), 'ladrillo', BR);
    cuad(f.at(0, H - 0.14, 0.05), f.at(m, HR - 0.14, 0.05), f.at(m, HR + 0.03, 0.05), f.at(0, H + 0.03, 0.05), 'liso', REM);
    cuad(f.at(f.len, H - 0.14, 0.05), f.at(m, HR - 0.14, 0.05), f.at(m, HR + 0.03, 0.05), f.at(f.len, H + 0.03, 0.05), 'liso', REM);
  }

  // ---- solid cores of the three wings ----
  caja(8, 32, 0, 11.5, 2, 10, 'ladrillo', BR2);
  caja(2.8, 11.4, 0, 11.5, 11, 72, 'ladrillo', BR2);
  caja(8, 32.5, 0, 11.5, 71.5, 82, 'ladrillo', BR2);

  // ---- chamfered corner with its gable ----
  const ch = marcoDe(C2, C1, '');
  muro(ch);
  hastial(ch);
  mirador(ch, -0.21, 1.7, 0.5, 2, false, true, 0);
  columna(ch, 3.6, 4.8, 1.4, 2, 1);
  mirador(ch, 5.4, 6.8, 0.5, 2, true, true, 2);
  mirador(ch, 7.9, ch.len + 0.21, 0.5, 1, true, false, 1);

  // ---- main facade ----
  const fr = marcoDe(C1, D, 'frente');
  muro(fr, [[8.2, 8.9, 0.8]]);
  remate(fr);
  mirador(fr, -0.21, 3.9, 0.5, 4, false, true, 1);
  columna(fr, 4.8, 7.4, 0.8, 3, 0);
  mirador(fr, 9.4, 13.0, 0.5, 4, true, true, 0);
  columna(fr, 13.7, 14.9, 1.4, 2, 2);
  columna(fr, 15.6, 17.2, 1.4, 2, 1);
  mirador(fr, 18.0, 20.6, 0.5, 3, true, true, 2);
  columna(fr, 22.8, 23.3, 1.4, 1, 0);
  columna(fr, 24.3, 25.5, 1.4, 2, 1);

  // ---- oblique right end ----
  const de = marcoDe(D, E, '');
  muro(de);
  hastial(de);
  mirador(de, 2, 5, 0.4, 3, true, true, 1);
  columna(de, 6.5, 8, 0.8, 2, 0);
  mirador(de, 10, 13, 0.4, 3, true, true, 2);
  columna(de, 14.5, 15.8, 1.4, 2, 1);

  // ---- long left side (t = 75.3 - z) ----
  const iz = marcoDe(N, C2, 'izq');
  const T = z => 75.3 - z;
  muro(iz, [[T(64), T(61.5), 1.8], [T(42.5), T(40), 1.8], [T(22), T(19), 1.8]]);
  remate(iz);
  mirador(iz, T(11.2), iz.len + 0.21, 0.5, 4, true, false, 0);
  [[22.8, 26], [32, 35], [43.5, 46.5], [53, 56], [65, 68]].forEach((b, k) =>
    mirador(iz, T(b[1]), T(b[0]), 0.5, 3, true, true, k));
  [[12.5, 14], [16, 17.3], [28, 29.5], [37, 38.5], [48.5, 50], [58, 59.5], [70, 71.5]].forEach((b, k) =>
    columna(iz, T(b[1]), T(b[0]), 0.8, 2, k));
  [[20, 21], [40.8, 41.7], [62.3, 63.2]].forEach((b, k) =>
    columna(iz, T(b[1]), T(b[0]), 1.2, 1, k, -1.8));

  // ---- courtyard and rear walls ----
  const patio = [[E, F, 8], [F, G, 4], [G, Hh, 7], [Hh, I, 0], [I, J, 4], [J, K, 8], [K, L, 5], [L, M, 7], [M, N, 2]];
  patio.forEach((w, q) => {
    const f = marcoDe(w[0], w[1], '');
    muro(f);
    if (q === 6) hastial(f); else remate(f);
    const n = w[2];
    for (let j = 0; j < n; j++) {
      const c = f.len * (j + 0.5) / n, corta = j % 3 === 1, a = corta ? 0.65 : 1.1;
      for (let i = 0; i < NP; i++) {
        if (q === 2 && j === 3 && i === 0) continue; // entrance
        const y1 = SILL + i * PISO + 1.5;
        winSimple(f, c - a, c + a, y1 - (corta ? 0.8 : 1.4), y1, VID[(i + j) % 3]);
      }
    }
    if (q === 2) {
      const c = f.len / 2;
      bloque(f, c - 1.6, c - 1.3, 0, 2.6, 0, 0.2, 'concreto', 0xa59a8c);
      bloque(f, c + 1.3, c + 1.6, 0, 2.6, 0, 0.2, 'concreto', 0xa59a8c);
      bloque(f, c - 1.6, c + 1.6, 2.6, 2.85, 0, 0.25, 'concreto', 0xa59a8c);
      win(f, c - 1.3, c + 1.3, 0.05, 2.6, 0, 3, VID[2]);
    }
  });

  // ---- low pitched roof, ridge running along the three wings ----
  const e = p => [p[0], H, p[1]];
  const r = (x, z) => [x, HR, z];
  const Q = r(3.9, 4.04), R = r(36.7, 8.6), T1 = r(8.5, 8.6), T2 = r(9.6, 27.8),
        T3 = r(9.4, 53.9), U = r(6.2, 74), V = r(36.6, 74.5);
  const S1 = [0.8, 27.8], S2 = [0.8, 53.9];
  const cub = (a, b, c, d) => cuad(a, b, c, d, 'liso', TEJ);
  const tri = (a, b, c) => cub(a, b, c, [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2]);
  cub(e(C1), e(D), R, T1);
  cub(e(F), e(E), R, T1);
  tri(Q, e(C1), T1);
  tri(Q, e(C2), T1);
  cub(e(C2), e(S1), T2, T1);
  cub(e(F), e(G), T2, T1);
  cub(e(S1), e(S2), T3, T2);
  cub(e(G), e(Hh), T3, T2);
  tri(e(Hh), e(I), T3);
  cub(e(S2), e(N), U, T3);
  cub(e(I), e(J), U, T3);
  cub(e(J), e(K), V, U);
  cub(e(M), e(L), V, U);
  tri(e(N), e(M), U);

  // ---- brick chimneys ----
  [[3.9, 5.95], [6.8, 2.95], [22, 5.5], [31, 7], [5, 24.5], [5, 38], [5, 51], [5, 66.5], [16, 76.5], [28, 76.5]].forEach(c => {
    caja(c[0] - 0.45, c[0] + 0.45, 11.3, 14.28, c[1] - 0.4, c[1] + 0.4, 'ladrillo', BR2);
    caja(c[0] - 0.5, c[0] + 0.5, 14.28, 14.4, c[1] - 0.45, c[1] + 0.45, 'concreto', REM);
  });
}
