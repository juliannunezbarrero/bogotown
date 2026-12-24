export const medidas = { ancho: 39.0, fondo: 60.3, alto: 42.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const S = 0xa39184, S2 = 0x978578, J = 0x6e6058, C = 0x9d9a95, CJ = 0x85827e;
  const G = 0x4d6680, GD = 0x27313b, M = 0x3a3d40, N = 0x24211f, W = 0xd9d7d2, ORO = 0xd0a52c;
  const F = 0.8, L = 0.2, R = 30.2, R2 = 32.6, B = 60.2, T = 39.1, H = 39.8;
  const Y0 = 7.9, P = 3.4, VH = 1.85;
  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  const pt = (cara, a, y, p) => (cara === 'frente' || cara === 'fondo') ? [a, y, p] : [p, y, a];

  // Curved wall: t = 0 looks to the street
  function cil(cx, cz, r, t0, t1, n, y0, y1, mat, col, junta, paso, abajo) {
    const q = (i, rr, y) => {
      const t = t0 + (t1 - t0) * i / n;
      return [cx + rr * Math.sin(t), y, cz - rr * Math.cos(t)];
    };
    for (let i = 0; i < n; i++) {
      cuad(q(i, r, y0), q(i + 1, r, y0), q(i + 1, r, y1), q(i, r, y1), mat, col);
      if (junta !== null) {
        for (let y = y0 + paso; y < y1 - 0.2; y += paso)
          cuad(q(i, r + 0.025, y), q(i + 1, r + 0.025, y), q(i + 1, r + 0.025, y + 0.05), q(i, r + 0.025, y + 0.05), 'liso', junta);
        const e = 0.022;
        cuad(q(i + 0.5 - e, r + 0.02, y0), q(i + 0.5 + e, r + 0.02, y0), q(i + 0.5 + e, r + 0.02, y1), q(i + 0.5 - e, r + 0.02, y1), 'liso', junta);
      }
    }
    for (let i = 0; i < n; i += 2) {
      cuad([cx, y1, cz], q(i, r, y1), q(i + 1, r, y1), q(i + 2, r, y1), mat, col);
      if (abajo) cuad([cx, y0, cz], q(i, r, y0), q(i + 1, r, y0), q(i + 2, r, y0), mat, col);
    }
  }

  // Stone joints: horizontal courses plus vertical joints on the spandrels
  function juntas(cara, a0, a1, p, n) {
    const o = fuera(cara, p, 0.02);
    for (let i = 0; i < 8; i++) {
      const y = Y0 + P * i;
      const b = i === 0 ? 5.8 : y - P + VH;
      const t = i === 7 ? 31.9 : y;
      pano(cara, a0, a1, y - 0.8, y - 0.75, o, 'liso', J);
      for (let k = 1; k < n; k++) {
        const a = a0 + (a1 - a0) * k / n;
        pano(cara, a - 0.02, a + 0.02, b, t, o, 'liso', J);
      }
    }
  }
  function filas(cara, a0, a1, p, nx, color) {
    for (let i = 0; i < 7; i++)
      ventana(cara, a0, a1, Y0 + P * i, Y0 + P * i + VH, p, { vidrio: color, marco: M, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1 });
  }
  function logo(cara, a0, a1, y0, y1, p) {
    const o = fuera(cara, p, 0.04), o2 = fuera(cara, p, 0.07);
    pano(cara, a0, a1, y0, y1, o, 'liso', ORO);
    const w = a1 - a0, h = y1 - y0;
    const arco = (u, v, r, t0, t1) => {
      const n = 8, g = 0.035;
      const q = (i, rr) => {
        const t = t0 + (t1 - t0) * i / n;
        return pt(cara, a0 + w * (u + rr * Math.cos(t)), y0 + h * (v + rr * Math.sin(t)), o2);
      };
      for (let i = 0; i < n; i++) cuad(q(i, r - g), q(i + 1, r - g), q(i + 1, r + g), q(i, r + g), 'liso', 0x4a3a1c);
    };
    arco(0.32, 0.68, 0.17, 0, 6.283);
    arco(0.68, 0.74, 0.16, -1.6, 3.6);
    arco(0.62, 0.34, 0.24, -2.6, 2.0);
    arco(0.28, 0.22, 0.2, -0.6, 2.6);
  }

  // ---------- MASSING ----------
  caja(3.4, R - 0.2, 0, 5.8, 4, 42, 'liso', 0x4a4540);
  caja(L, R, 5.8, 32, F, 42, 'liso', S);
  // two-level loggia, open on the front and left
  caja(3.7, R, 32, 37.4, 4.3, 42, 'liso', S2);
  caja(19.8, R, 32, 37.4, F, 4.3, 'liso', S);
  caja(L, 3.7, 32, 37.4, 35, 42, 'liso', S);
  caja(L, R, 37.4, T, F, 42, 'liso', S);
  // rear body, with the deep niche on the left side
  caja(8, R, 0, 31.3, 42, 51, 'liso', S2);
  caja(L, R, 31.3, T, 42, 51, 'liso', S);
  caja(L, R, 0, T, 51, B, 'liso', S);
  caja(R, R2, 0, T, 18.4, 58.8, 'liso', S);

  // ---------- LOGGIA ----------
  caja(0.55, 19.8, 34.2, 35.1, 1.15, 4.3, 'liso', S);
  caja(0.55, 3.7, 34.2, 35.1, 4.3, 35, 'liso', S);
  caja(L, 1.3, 32, 37.4, F, 1.9, 'concreto', S);
  caja(9.7, 10.8, 32, 37.4, F, 1.9, 'concreto', S);
  for (const z of [9, 18.5, 28]) caja(L, 1.3, 32, 37.4, z - 0.55, z + 0.55, 'concreto', S);
  ventana('frente', 3.9, 19.6, 35.2, 37.3, 4.3, { vidrio: GD, marco: M, nx: 8 });
  ventana('frente', 3.9, 19.6, 32.1, 34.1, 4.3, { vidrio: GD, marco: M, nx: 8 });
  ventana('izq', 4.5, 34.8, 35.2, 37.3, 3.7, { vidrio: GD, marco: M, nx: 12 });
  ventana('izq', 4.5, 34.8, 32.1, 34.1, 3.7, { vidrio: GD, marco: M, nx: 12 });
  for (const y of [32, 35.1]) {
    const al = y === 32 ? 0.7 : 0.9;
    baranda('frente', 1.3, 9.7, y, 1.35, { alto: al, color: 0x6b6b69, cada: 1.4 });
    baranda('frente', 10.8, 19.8, y, 1.35, { alto: al, color: 0x6b6b69, cada: 1.4 });
    const zs = [1.9, 8.45, 9.55, 17.95, 19.05, 27.45, 28.55, 35];
    for (let k = 0; k < 8; k += 2)
      baranda('izq', zs[k], zs[k + 1], y, 0.75, { alto: al, color: 0x6b6b69, cada: 1.4 });
  }

  // ---------- MAIN FACADE ----------
  filas('frente', 0.3, 19.6, F, 13, G);
  juntas('frente', L, 19.7, F, 13);
  for (let y = 6.4; y < 39; y += 1.133) pano('frente', 19.8, R, y, y + 0.05, F - 0.02, 'liso', J);
  for (const x of [19.8, 20.8, 29.6]) pano('frente', x, x + 0.05, 5.8, H, F - 0.02, 'liso', J);
  pano('frente', L, 19.8, 38.5, 38.55, F - 0.02, 'liso', J);
  for (let k = 1; k < 13; k++) pano('frente', L + 1.5 * k, L + 1.5 * k + 0.04, 37.4, H, F - 0.02, 'liso', J);
  // tilted-open panes
  const pw = 19.3 / 13;
  for (const v of [[6, 3, 0x14233c], [8, 2, 0x1b2c44], [5, 0, 0xb9c6cc]]) {
    const a = 0.3 + pw * v[0], y = Y0 + P * v[1];
    cuad([a + 0.05, y + 0.08, F - 0.4], [a + pw - 0.05, y + 0.08, F - 0.4], [a + pw - 0.05, y + VH - 0.05, F - 0.04], [a + 0.05, y + VH - 0.05, F - 0.04], 'vidrio', v[2]);
  }
  // stone half-cylinder
  cil(25.2, 3.71, 5.11, -0.965, 0.965, 14, 10, 33.3, 'liso', S, J, 0.85, true);
  // sign and logo
  logo('frente', 23.6, 27.2, 36.0, 39.4, F);
  aviso('frente', 22.8, 27.8, 35.0, 35.85, F - 0.05, 'SEGUROS', { fondo: S, tinta: 0x3b3431 });
  aviso('frente', 20.9, 29.5, 33.35, 34.95, F - 0.05, 'BOLÍVAR', { fondo: S, tinta: 0x3b3431 });

  // ---------- GROUND FLOOR ----------
  for (const x of [0.6, 9.8, 18.9, 28.5]) caja(x, x + 1.4, 0, 5.8, 1.1, 2.5, 'liso', N);
  for (const z of [9, 18.5, 28, 40]) caja(0.6, 2.0, 0, 5.8, z - 0.7, z + 0.7, 'liso', N);
  caja(10.8, 18.9, 0, 5.8, 3.6, 4, 'liso', W);
  ventana('frente', 20.5, 28.3, 0.1, 5.3, 4, { vidrio: 0x2a2725, marco: N, nx: 6, ny: 2 });
  ventana('frente', 23.2, 25.6, 0.1, 3.0, 3.9, { vidrio: 0x4a3a2c, marco: 0x1a1817, nx: 2 });
  ventana('frente', 3.6, 10.5, 0.4, 3.7, 4, { vidrio: GD, marco: M, nx: 5 });
  aviso('frente', 3.5, 10.6, 3.9, 5.2, 3.92, 'DAVIVIENDA', { fondo: W, tinta: 0xc8202a });
  aviso('izq', 4.2, 12, 3.9, 5.2, 3.32, 'DAVIVIENDA', { fondo: W, tinta: 0xc8202a });
  ventana('izq', 4.2, 16, 0.4, 3.7, 3.4, { vidrio: GD, marco: M, nx: 8 });
  pano('izq', 17, 26, 0, 5.6, 3.36, 'liso', W);
  ventana('izq', 27, 40, 0.3, 4.8, 3.4, { vidrio: GD, marco: M, nx: 8 });
  caja(20.6, 25.2, 0, 0.8, 1.2, 1.6, 'liso', N);
  aviso('frente', 20.8, 25.0, 0.15, 0.7, 1.17, 'SEGUROS BOLÍVAR', { fondo: N, tinta: 0xc9c4ba });

  // ---------- LEFT SIDE ----------
  filas('izq', 0.95, 34.8, L, 22, G);
  juntas('izq', F, 42, L, 27);
  pano('izq', F, 42, 38.5, 38.55, L - 0.02, 'liso', J);
  for (let k = 1; k < 28; k++) pano('izq', F + 1.5 * k, F + 1.5 * k + 0.04, 37.4, H, L - 0.02, 'liso', J);
  for (let y = 33.2; y < 37.4; y += 1.1) pano('izq', 35, B, y, y + 0.05, L - 0.02, 'liso', J);
  logo('izq', 36.6, 39.9, 32.6, 36.0, L);
  aviso('izq', 42.5, 48.5, 33.9, 34.8, L - 0.05, 'SEGUROS', { fondo: S, tinta: 0x3b3431 });
  aviso('izq', 41, 50.5, 32.0, 33.8, L - 0.05, 'BOLÍVAR', { fondo: S, tinta: 0x3b3431 });
  ventana('izq', 40.8, 44.2, 35.3, 37.7, L, { vidrio: GD, marco: S2, grosor: 0.15, saliente: 0.05 });
  // concrete stair cylinder inside the niche, and its head above the roof
  cil(5.0, 46.5, 3.9, 0, Math.PI * 2, 18, 0, 31.3, 'concreto', C, CJ, 3.4, false);
  cil(7.5, 44.5, 3.4, 0, Math.PI * 2, 16, T, 42.3, 'concreto', C, null, 1, false);
  // rear section
  filas('izq', 52.6, 58.8, L, 4, G);
  ventana('izq', 52.6, 58.8, 32.6, 34.6, L, { vidrio: 0x1f252b, marco: S2, grosor: 0.12, saliente: 0.05, nx: 2 });
  ventana('izq', 52.6, 58.8, 35.2, 37.5, L, { vidrio: 0x1f252b, marco: S2, grosor: 0.12, saliente: 0.05, nx: 2 });
  for (let i = 0; i < 8; i++) pano('izq', 51, B, Y0 + P * i - 0.8, Y0 + P * i - 0.75, L - 0.02, 'liso', J);
  ventana('izq', 52.6, 58.8, 0.4, 4.6, L, { vidrio: GD, marco: M, nx: 4, saliente: 0.05 });

  // ---------- RIGHT SIDE, FRONT PART ----------
  filas('der', 2.4, 16.8, R, 9, 0x3d4f60);
  juntas('der', F, 18.3, R, 11);
  for (let y = 32.8; y < 39.5; y += 1.133) pano('der', F, 18.3, y, y + 0.05, R + 0.02, 'liso', J);
  // projecting framed box
  const xb = 31.35;
  caja(R, xb, 31.6, 32.4, 3.2, 10.2, 'liso', S);
  caja(R, xb, 37.2, 38.0, 3.2, 10.2, 'liso', S);
  caja(R, xb, 32.4, 37.2, 3.2, 4.0, 'liso', S);
  caja(R, xb, 32.4, 37.2, 9.4, 10.2, 'liso', S);
  caja(R, xb - 0.3, 34.4, 35.1, 4.0, 9.4, 'liso', S2);
  ventana('der', 4.0, 9.4, 32.4, 34.4, R + 0.03, { vidrio: GD, marco: M, nx: 3 });
  ventana('der', 4.0, 9.4, 35.1, 37.2, R + 0.03, { vidrio: GD, marco: M, nx: 3 });
  baranda('der', 4.0, 9.4, 35.1, xb - 0.4, { alto: 0.8, color: 0x6b6b69, cada: 1.2 });
  ventana('der', 11.6, 15.8, 32.4, 34.3, R, { vidrio: GD, marco: M, nx: 2 });
  ventana('der', 11.6, 15.8, 35.1, 37.4, R, { vidrio: GD, marco: M, nx: 2 });
  pano('der', 4.2, 17, 0, 5.6, R - 0.17, 'liso', 0x8f8a84);

  // ---------- RIGHT SIDE, REAR PART ----------
  caja(R, 33.7, 0, 35.6, 18.33, 20.2, 'concreto', C);
  cil(34.3, 22.8, 4.18, 0, Math.PI * 2, 20, 0, 35, 'concreto', C, CJ, 1.7, false);
  caja(R2, 33.3, 0, 34.4, 26, 33.4, 'concreto', C);
  pano('der', 28.4, 31.2, 6, 33.6, 33.33, 'liso', 0x7f8283);
  aviso('der', 20, 25, 37.7, 38.6, R2 + 0.05, 'SEGUROS', { fondo: S, tinta: 0x4a4541 });
  aviso('der', 19, 27, 35.7, 37.5, R2 + 0.05, 'BOLÍVAR', { fondo: S, tinta: 0x4a4541 });
  logo('der', 28, 31.4, 35.1, 38.6, R2);
  filas('der', 34.2, 57.6, R2, 14, 0x3d4f60);
  for (let i = 0; i < 8; i++) pano('der', 33.4, 58.8, Y0 + P * i - 0.8, Y0 + P * i - 0.75, R2 + 0.02, 'liso', J);
  ventana('der', 34.2, 57.6, 32.3, 34.3, R2, { vidrio: GD, marco: M, nx: 8 });
  ventana('der', 34.2, 57.6, 35.1, 37.4, R2, { vidrio: GD, marco: M, nx: 8 });
  for (let k = 0; k < 4; k++)
    cil(R2 + 0.1, 36.5 + 6.2 * k, 0.5, 0, Math.PI * 2, 8, 32, 37.5, 'concreto', C, null, 1, true);
  baranda('der', 34.2, 57.6, 35.0, R2 + 0.12, { alto: 0.8, color: 0x6b6b69, cada: 1.6 });
  // low podium following the oblique lot edge
  const a = [38.2, 27], b = [36.8, 50], h = 5.8;
  cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], h, b[1]], [a[0], h, a[1]], 'concreto', C);
  cuad([R2, 0, a[1]], [a[0], 0, a[1]], [a[0], h, a[1]], [R2, h, a[1]], 'concreto', C);
  cuad([b[0], 0, b[1]], [R2, 0, 57], [R2, h, 57], [b[0], h, b[1]], 'concreto', C);
  cuad([R2, h, a[1]], [a[0], h, a[1]], [b[0], h, b[1]], [R2, h, 57], 'concreto', 0x8a8782);
  for (let k = 0; k < 4; k++) {
    const z0 = 29.5 + 5 * k, z1 = z0 + 3.8;
    const xx = z => a[0] + (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + 0.03;
    cuad([xx(z0), 0.1, z0], [xx(z1), 0.1, z1], [xx(z1), 3.8, z1], [xx(z0), 3.8, z0], 'vidrio', GD);
  }

  // ---------- BACK ----------
  filas('fondo', 2, 28.6, B, 10, G);
  for (let i = 0; i < 10; i++) pano('fondo', L, R, Y0 + P * i - 0.8, Y0 + P * i - 0.75, B + 0.02, 'liso', J);
  ventana('fondo', 2, 28.6, 32.4, 34.2, B, { vidrio: G, marco: M, nx: 10, saliente: 0.05 });
  ventana('fondo', 4, 12, 0.2, 4, B, { vidrio: GD, marco: M, nx: 4, saliente: 0.05 });
  pano('fondo', 17, 23, 0, 4, B + 0.03, 'metal', 0x6d7072);

  // ---------- ROOF ----------
  const e = 0.4;
  caja(L, R, T, H, F, F + e, 'liso', S);
  caja(L, L + e, T, H, F + e, B - e, 'liso', S);
  caja(L, R, T, H, B - e, B, 'liso', S);
  caja(R - e, R, T, H, F + e, 18.4, 'liso', S);
  caja(R - e, R2, T, H, 18.4, 18.4 + e, 'liso', S);
  caja(R2 - e, R2, T, H, 18.4 + e, 58.8, 'liso', S);
  caja(R - e, R2 - e, T, H, 58.8 - e, 58.8, 'liso', S);
  techo(L + e, R - e, F + e, B - e, T + 0.03, 'concreto', 0x85827d);
  techo(R - e, R2 - e, 18.4 + e, 58.8 - e, T + 0.03, 'concreto', 0x85827d);
  caja(13, 24, T, 41.8, 22, 34, 'concreto', C);
  ventana('frente', 15, 22, 40, 41.2, 22, { vidrio: GD, marco: M, nx: 4 });
  for (let k = 0; k < 3; k++) caja(15 + 4 * k, 17.6 + 4 * k, T, 40.7, 39, 42, 'metal', 0x9a9d9e);
  // floodlight arms on the parapet
  for (let k = 0; k < 5; k++) caja(R - 0.3, R + 0.9, H, H + 0.08, 2 + 3.6 * k, 2.08 + 3.6 * k, 'metal', 0x77797a);
  for (let k = 0; k < 7; k++) caja(R2 - 0.3, R2 + 0.9, H, H + 0.08, 21 + 5 * k, 21.08 + 5 * k, 'metal', 0x77797a);
}
