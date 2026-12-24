export const medidas = { ancho: 59.7, fondo: 61.9, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x3d5575, GRIS = 0x77849a, BLANCO = 0xcbcbc8, REPISA = 0x5d5b59;
  const MARCO = 0xd2d4d2, VID = 0x707b82, CUB = 0x6d6f72, OSC = 0x2c3036;
  const S = [3.1, 5.75, 8.4]; // window sill heights of the three upper storeys
  const H = 10.5;

  // Local facade frame: u to the right seen from outside, d outwards
  const marcoF = (ox, oz, dx, dz) => {
    const eje = Math.abs(dx) === 1 || Math.abs(dz) === 1;
    const pt = (u, y, d) => [ox + dx * u + dz * d, y, oz + dz * u - dx * d];
    const box = (u0, u1, y0, y1, d0, d1, mat, col) => {
      if (eje) {
        const a = pt(u0, y0, d0), b = pt(u1, y1, d1);
        caja(Math.min(a[0], b[0]), Math.max(a[0], b[0]), y0, y1,
             Math.min(a[2], b[2]), Math.max(a[2], b[2]), mat, col);
      } else {
        cuad(pt(u0, y0, d1), pt(u1, y0, d1), pt(u1, y1, d1), pt(u0, y1, d1), mat, col);
        cuad(pt(u0, y0, d0), pt(u0, y0, d1), pt(u0, y1, d1), pt(u0, y1, d0), mat, col);
        cuad(pt(u1, y0, d1), pt(u1, y0, d0), pt(u1, y1, d0), pt(u1, y1, d1), mat, col);
        cuad(pt(u0, y1, d1), pt(u1, y1, d1), pt(u1, y1, d0), pt(u0, y1, d0), mat, col);
        cuad(pt(u0, y0, d0), pt(u1, y0, d0), pt(u1, y0, d1), pt(u0, y0, d1), mat, col);
      }
    };
    const win = (u0, u1, y0, y1, d, nx) => {
      if (eje) {
        const a = pt(u0, y0, d), b = pt(u1, y1, d);
        const o = { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1 };
        if (dx === 1) ventana('frente', a[0], b[0], y0, y1, a[2], o);
        else if (dx === -1) ventana('fondo', b[0], a[0], y0, y1, a[2], o);
        else if (dz === -1) ventana('izq', b[2], a[2], y0, y1, a[0], o);
        else ventana('der', a[2], b[2], y0, y1, a[0], o);
      } else {
        const g = 0.06;
        cuad(pt(u0, y0, d + 0.02), pt(u1, y0, d + 0.02), pt(u1, y1, d + 0.02), pt(u0, y1, d + 0.02), 'vidrio', VID);
        box(u0, u1, y0, y0 + g, d, d + 0.05, 'metal', MARCO);
        box(u0, u1, y1 - g, y1, d, d + 0.05, 'metal', MARCO);
        for (let i = 0; i <= nx; i++) {
          const c = u0 + (u1 - u0 - g) * i / nx;
          box(c, c + g, y0 + g, y1 - g, d, d + 0.05, 'metal', MARCO);
        }
      }
    };
    return { pt, box, win };
  };

  // White corner bays: projecting parapet and wide glazing
  const blanca = (F, u0, u1) => {
    for (const s of S) {
      F.box(u0, u1, s - 1.1, s, 0, 0.8, 'concreto', BLANCO);
      F.box(u0, u1, s, s + 0.06, 0, 0.84, 'liso', REPISA);
      const a = u0 + 0.18, b = u1 - 0.18, y0 = s + 0.06, y1 = s + 1.55;
      F.box(a, b, y0, y1, 0, 0.45, 'liso', MARCO);
      F.win(a, b, y0, y1, 0.45, 4);
      for (const e of [a - 0.02, b + 0.02])
        cuad(F.pt(e, y0 + 0.06, 0.03), F.pt(e, y0 + 0.06, 0.4), F.pt(e, y1 - 0.06, 0.4), F.pt(e, y1 - 0.06, 0.03), 'vidrio', VID);
    }
    F.win(u0 + 1.2, u1 - 1.2, 0.6, 1.5, 0, 3);
  };
  // Grey-blue bays: tall blind panel and high strip window
  const gris = (F, u0, u1) => {
    for (const s of S) {
      F.box(u0, u1, s - 1.1, s + 0.7, 0, 0.6, 'concreto', GRIS);
      F.box(u0, u1, s + 0.7, s + 0.76, 0, 0.64, 'liso', REPISA);
      F.box(u0 + 0.2, u1 - 0.2, s + 0.76, s + 1.55, 0, 0.38, 'liso', AZUL);
      F.win(u0 + 0.2, u1 - 0.2, s + 0.78, s + 1.53, 0.38, 7);
      const m = (u0 + u1) / 2;
      F.box(m - 0.13, m + 0.13, s - 0.45, s - 0.2, 0.6, 0.63, 'metal', 0x9a9d9c);
    }
    F.win(u0 + 1, u1 - 1, 0.6, 1.5, 0, 2);
  };
  // Low-parapet bays with one or two windows
  const baja = (F, u0, u1, n) => {
    for (const s of S) {
      F.box(u0, u1, s - 1.2, s - 0.25, 0, 0.45, 'concreto', GRIS);
      F.box(u0, u1, s - 0.25, s - 0.19, 0, 0.49, 'liso', REPISA);
      const a = u0 + 0.2, b = u1 - 0.2, y0 = s - 0.17, y1 = s + 1.25;
      if (n === 2) {
        const m = (a + b) / 2;
        F.win(a, m - 0.2, y0, y1, 0.02, 2);
        F.win(m + 0.2, b, y0, y1, 0.02, 2);
        F.box(m - 0.2, m + 0.2, y0, y1, 0, 0.1, 'concreto', GRIS);
      } else F.win(a, b, y0, y1, 0.02, 2);
    }
  };
  const cornisa = (F, u0, u1, d) => F.box(u0, u1, 9.95, 10.62, 0, d, 'concreto', AZUL);
  // Mass sloping towards the back (stair towers and corner fins)
  const cuna = (F, u0, u1, d0, d1, yT, yL, col) => {
    const b = 10.3;
    cuad(F.pt(u0, b, d0), F.pt(u1, b, d0), F.pt(u1, yT, d0), F.pt(u0, yT, d0), 'concreto', col);
    cuad(F.pt(u0, b, d1), F.pt(u0, b, d0), F.pt(u0, yT, d0), F.pt(u0, yL, d1), 'concreto', col);
    cuad(F.pt(u1, b, d0), F.pt(u1, b, d1), F.pt(u1, yL, d1), F.pt(u1, yT, d0), 'concreto', col);
    cuad(F.pt(u0, yT, d0), F.pt(u1, yT, d0), F.pt(u1, yL, d1), F.pt(u0, yL, d1), 'concreto', col);
    cuad(F.pt(u1, b, d1), F.pt(u0, b, d1), F.pt(u0, yL, d1), F.pt(u1, yL, d1), 'concreto', col);
  };
  const cinco = (F) => {
    blanca(F, 0, 4.75);
    gris(F, 5.75, 9.5);
    baja(F, 10.4, 14.7, 2);
    gris(F, 15.5, 19.6);
    blanca(F, 20.6, 25.5);
    cornisa(F, 0, 9.7, 0.82);
    cornisa(F, 9.7, 15.3, 0.45);
    cornisa(F, 15.3, 25.5, 0.82);
    for (const u of [5.2, 15.0]) F.box(u - 0.25, u + 0.25, 10.4, 10.9, -0.9, -0.4, 'metal', OSC);
  };
  // Courtyard and rear elevations
  const simple = (F, L) => {
    const n = Math.max(1, Math.floor(L / 3.4)), w = L / n;
    for (let i = 0; i < n; i++) {
      const c = w * (i + 0.5);
      for (const s of S) {
        F.box(c - 1, c + 1, s - 1.1, s - 0.2, 0, 0.08, 'concreto', GRIS);
        F.win(c - 0.9, c + 0.9, s - 0.15, s + 1.2, 0, 2);
      }
    }
    F.box(0, L, 10.0, 10.62, 0, 0.1, 'concreto', AZUL);
  };

  // ---- Main volumes ----
  caja(5.5, 31, 0, H, 1, 12.1, 'concreto', AZUL);
  caja(1.15, 11.2, 0, H - 0.03, 7.4, 32.9, 'concreto', AZUL);
  caja(7.4, 17.3, 0, H - 0.06, 28.6, 53.6, 'concreto', AZUL);
  caja(27, 47.4, 0, H - 0.09, 8.6, 17.4, 'concreto', AZUL);
  techo(5.9, 30.7, 1.3, 11.8, H + 0.03, 'concreto', CUB);
  techo(1.4, 10.9, 12.2, 32.6, H + 0.02, 'concreto', CUB);
  techo(11.3, 17, 28.9, 53.3, H, 'concreto', CUB);
  techo(7.7, 11.2, 33, 53.3, H, 'concreto', CUB);
  techo(27.3, 47.1, 12.2, 17.1, H, 'concreto', CUB);
  techo(31.1, 47.1, 8.9, 12.2, H, 'concreto', CUB);

  // ---- Front block ----
  const A = marcoF(5.5, 1, 1, 0);
  cinco(A);
  cuna(A, 0, 0.35, 0, -3.6, 11.9, 10.55, AZUL);
  cuna(A, 19.2, 25.5, -1.8, -7.8, 12.6, 10.6, GRIS);
  A.win(20.6, 23.9, 11.2, 11.95, -1.8, 7);
  A.box(18.5, 19.0, 10.4, 10.95, -1.5, -1.0, 'metal', OSC);

  // left return, narrow window column
  const AI = marcoF(5.5, 7.4, 0, -1);
  for (const s of S) AI.win(1.0, 2.3, s - 0.2, s + 1.25, 0, 1);
  AI.box(0, 3, 10.05, 10.6, 0, 0.12, 'concreto', AZUL);

  // right return, grey wall under the stair tower
  const AD = marcoF(31, 1, 0, 1);
  AD.box(1.8, 7.6, 0, 10.6, 0, 0.05, 'concreto', GRIS);
  AD.box(0, 1.8, 9.95, 10.62, 0, 0.08, 'concreto', AZUL);
  baja(AD, 3.4, 6.3, 1);

  // ---- Left wing ----
  const W = marcoF(1.15, 32.9, 0, -1);
  cinco(W);
  cuna(W, 25.15, 25.5, 0, -3.6, 11.9, 10.55, AZUL);
  cuna(W, 0.3, 6, -1.8, -7.8, 12.4, 10.6, GRIS);
  W.win(1.5, 4.8, 11.1, 11.85, -1.8, 7);
  const WF = marcoF(1.15, 7.4, 1, 0);
  for (const s of S) WF.win(2.5, 4.0, s - 0.2, s + 1.25, 0, 2);
  WF.box(3.5, 4.35, 10.05, 10.6, 0, 0.12, 'concreto', AZUL);

  // ---- Rear left block ----
  const R = marcoF(7.4, 53.6, 0, -1);
  blanca(R, 0, 4.4);
  gris(R, 5.2, 8.7);
  baja(R, 9.5, 13.5, 2);
  blanca(R, 14.5, 19.2);
  cornisa(R, 0, 8.9, 0.82);
  cornisa(R, 8.9, 14.2, 0.45);
  cornisa(R, 14.2, 19.2, 0.82);

  // ---- Recessed right wing ----
  const D = marcoF(31, 8.6, 1, 0);
  baja(D, 0.6, 2.5, 1);
  baja(D, 3.4, 7.9, 2);
  baja(D, 9.1, 11.7, 1);
  for (const s of S.slice(1)) D.win(13.5, 14.3, s, s + 1.2, 0, 1);
  cornisa(D, 0, 16.4, 0.3);
  D.win(13, 14.8, 0, 2.3, 0, 2);
  D.box(12.7, 15.1, 2.4, 2.6, 0, 0.9, 'concreto', GRIS);

  // ---- Oblique right-hand block ----
  const lx = 0.9820, lz = -0.1889, LB = 11.8;
  const B = marcoF(47.4, 4.65, lx, lz);
  const p0 = [47.4, 4.65], p1 = [47.4 + lx * LB, 4.65 + lz * LB], p2 = [54.1, 12], p3 = [47.4, 12];
  const muro = (a, b, col) => cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], H, b[1]], [a[0], H, a[1]], 'concreto', col);
  muro(p0, p1, AZUL);
  muro(p1, p2, AZUL);
  muro(p2, p3, AZUL);
  muro(p3, p0, GRIS);
  cuad([p0[0], H, p0[1]], [p1[0], H, p1[1]], [p2[0], H, p2[1]], [p3[0], H, p3[1]], 'concreto', CUB);
  blanca(B, 0, 5);
  gris(B, 5.8, 9.3);
  baja(B, 9.8, 11.75, 1);
  cornisa(B, 0, 9.5, 0.82);
  cornisa(B, 9.5, 11.8, 0.5);
  cuna(B, 0.3, 5.6, -1.5, -6.3, 12.6, 10.6, GRIS);
  B.win(2, 4.8, 11.2, 11.95, -1.5, 7);
  B.box(5.9, 6.4, 10.4, 10.9, -1.2, -0.7, 'metal', OSC);
  const BI = marcoF(47.4, 8.6, 0, -1);
  baja(BI, 0.6, 2.9, 1);
  BI.box(0, 3.9, 10.0, 10.62, 0, 0.08, 'concreto', AZUL);
  // oblique right side
  const ex = p2[0] - p1[0], ez = p2[1] - p1[1], el = Math.sqrt(ex * ex + ez * ez);
  const BD = marcoF(p1[0], p1[1], ex / el, ez / el);
  for (const s of S) for (const u of [3, 7]) BD.win(u, u + 1.5, s - 0.15, s + 1.2, 0, 2);

  // ---- Rear and courtyard elevations ----
  simple(marcoF(26.8, 12.1, -1, 0), 15.4);
  simple(marcoF(11.2, 12.3, 0, 1), 16);
  simple(marcoF(17.3, 28.8, 0, 1), 24.6);
  simple(marcoF(17.2, 53.6, -1, 0), 9.7);
  simple(marcoF(47.2, 17.4, -1, 0), 20);
  simple(marcoF(27, 17.3, 0, -1), 5);
  simple(marcoF(47.4, 12.2, 0, 1), 5);
}
