export const medidas = { ancho: 37, fondo: 52, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 5.5, R = 36.4, B1 = 49, B2 = 51.6, D = 2.1;
  const Y0 = 4.9, H = 2.75, YT = Y0 + 3 * H;
  const BR = 0xa8684e, BR2 = 0x8f543f, GR = 0x77746b, GR2 = 0x5f5d57, ST = 0xa3a7a8;
  const GL = 0x60727a, GD = 0x3f4f57, MA = 0x55544f, AZ = 0x1c3a9c, BL = 0xeceded, NG = 0x232325;

  // Helpers: d = depth inwards from the facade plane (negative = projecting)
  const bx = (c, a0, a1, y0, y1, d0, d1, m, k) => {
    if (c === 'frente') caja(a0, a1, y0, y1, F + d0, F + d1, m, k);
    else caja(R - d1, R - d0, y0, y1, a0, a1, m, k);
  };
  const pl = (c, d) => c === 'frente' ? F + d : R - d;
  const pt = (c, a, y, d) => c === 'frente' ? [a, y, F + d] : [R - d, y, a];

  // ---------- Main volumes ----------
  caja(0, R - D, Y0 - 0.1, YT + 0.15, F + D, B1, 'ladrillo', BR);
  caja(0, 26.6, 0, YT + 0.15, B1, B2, 'ladrillo', BR);
  caja(0, R - 0.1, 0, Y0 - 0.05, F + 0.1, B1, 'liso', 0x8b8d8b);

  // ---------- Upper facades ----------
  const railing = (c, a0, a1, y) => {
    const n = Math.max(2, Math.round((a1 - a0) / 1.2));
    for (let i = 0; i <= n; i++) {
      const a = a0 + 0.05 + (a1 - a0 - 0.1) * i / n;
      bx(c, a - 0.025, a + 0.025, y, y + 1, -0.25, -0.2, 'metal', ST);
    }
    for (let j = 0; j < 5; j++) {
      const yy = y + 0.2 + j * 0.19;
      bx(c, a0, a1, yy, yy + (j === 4 ? 0.05 : 0.025), -0.245, -0.205, 'metal', ST);
    }
  };

  const brick = (c, a0, a1, centers, depth, corner) => {
    if (!corner) bx(c, a0, a1, Y0, YT, 0, depth, 'ladrillo', BR);
    bx(c, a0, a1, Y0, Y0 + 0.22, -0.03, 0.02, 'ladrillo', BR2);
    for (let f = 0; f < 3; f++) {
      const y = Y0 + f * H;
      for (const q of centers) {
        const m = a0 + q;
        ventana(c, m - 0.75, m + 0.75, y + 1.12, y + 2.58, pl(c, 0),
          { vidrio: (f + Math.round(m)) % 3 === 0 ? 0x748790 : GL, marco: MA, grosor: 0.06, saliente: 0.05 });
        bx(c, m - 0.82, m + 0.82, y + 1.0, y + 1.12, -0.07, 0.02, 'ladrillo', BR2);
      }
    }
    if (!corner) {
      bx(c, a0 - 0.15, a1 + (a1 > R - 0.1 && c === 'frente' ? 0 : 0.15), YT, YT + 0.2, -0.3, D, 'concreto', GR);
      bx(c, a0 - 0.25, a1 + (c === 'der' && a1 > B1 - 0.1 ? 0 : 0.25), YT + 0.2, YT + 0.42, -0.48, D, 'concreto', GR2);
    }
  };

  const balcony = (c, a0, a1, wide, flip) => {
    for (let f = 0; f < 3; f++) {
      const y = Y0 + f * H;
      bx(c, a0 - 0.12 < 0 ? 0 : a0 - 0.12, a1 + 0.12, y - 0.2, y + 0.06, -0.32, -0.001, 'concreto', GR);
      bx(c, a0, a1, y - 0.2, y + 0.06, -0.001, D, 'concreto', GR);
      bx(c, a0, a1, y + 2.2, y + H - 0.2, 0.15, D, 'concreto', GR);
      railing(c, a0, a1, y + 0.06);
      if (!wide) {
        bx(c, a0, a1, y + 0.06, y + 2.2, 0.95, D, 'concreto', GR);
        ventana(c, a0 + 0.12, a1 - 0.08, y + 0.08, y + 2.18, pl(c, 0.95),
          { vidrio: GL, marco: ST, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1 });
      } else {
        const n = 6, dep = i => { const t = flip ? 1 - i / n : i / n; return 0.45 + 1.5 * Math.pow(t, 1.4); };
        for (let i = 0; i <= n; i++) {
          const a = a0 + (a1 - a0) * i / n;
          const m = Math.min(a1 - 0.03, Math.max(a0 + 0.03, a));
          bx(c, m - 0.03, m + 0.03, y + 0.06, y + 2.2, dep(i) - 0.05, dep(i) + 0.05, 'metal', ST);
          if (i < n) {
            const b = a0 + (a1 - a0) * (i + 1) / n;
            cuad(pt(c, a, y + 0.06, dep(i)), pt(c, b, y + 0.06, dep(i + 1)),
              pt(c, b, y + 2.2, dep(i + 1)), pt(c, a, y + 2.2, dep(i)), 'vidrio', i % 2 ? GD : GL);
          }
        }
        if (f === 0) {
          for (let i = 0; i < 3; i++) {
            const a = a0 + 1.3 + i * 1.35;
            bx(c, a, a + 1.15, y + 0.06, y + 0.38, -0.17, 0.12, 'concreto', 0xa9a59b);
            bx(c, a + 0.05, a + 1.1, y + 0.38, y + 0.72, -0.15, 0.1, 'liso', i === 1 ? 0x6d4a3a : 0x46603a);
          }
        }
      }
    }
    bx(c, a0, a1, YT - 0.2, YT + 0.34, -0.1, D, 'concreto', GR);
  };

  // Main facade, left to right
  balcony('frente', 0, 2, false);
  brick('frente', 2, 7.3, [1.55, 3.7], D);
  balcony('frente', 7.3, 9.3, false);
  brick('frente', 9.3, 14.8, [1.55, 3.8], D);
  balcony('frente', 14.8, 16.8, false);
  brick('frente', 16.8, 20.3, [1.7], D);
  balcony('frente', 20.3, 25.9, true, false);
  brick('frente', 25.9, 29.7, [1.9], D);
  balcony('frente', 29.7, 31.8, false);
  // Corner block
  caja(31.8, R, Y0, YT, F, 10.3, 'ladrillo', BR);
  brick('frente', 31.8, R, [2.3], D, true);
  brick('der', F, 10.3, [2.4], D, true);
  caja(31.65, R + 0.3, YT, YT + 0.2, F - 0.3, 10.45, 'concreto', GR);
  caja(31.55, R + 0.48, YT + 0.2, YT + 0.42, F - 0.48, 10.55, 'concreto', GR2);
  // Side street facade
  balcony('der', 10.3, 12.4, false);
  brick('der', 12.4, 16.6, [2.1], D);
  balcony('der', 16.6, 22.7, true, true);
  brick('der', 22.7, 26.9, [2.1], D);
  balcony('der', 26.9, 29, false);
  brick('der', 29, 33.2, [2.1], D);
  balcony('der', 33.2, 39.3, true, true);
  brick('der', 39.3, 43.5, [2.1], D);
  balcony('der', 43.5, 45.6, false);
  brick('der', 45.6, B1, [1.7], D);

  // Tilted open window (second brick bay, middle floor)
  {
    const y = Y0 + H, a = 10.1, b = 11.6;
    cuad([a, y + 2.55, F - 0.06], [b, y + 2.55, F - 0.06], [b, y + 1.35, F - 0.6], [a, y + 1.35, F - 0.6], 'vidrio', 0x9fb0b5);
  }
  // "Se arrienda" posters
  aviso('frente', 13.0, 13.8, Y0 + 1.4, Y0 + 2.4, F - 0.08, 'SE ARRIENDA', { fondo: 0xdfe6e6, tinta: 0xb8402f });
  aviso('frente', 18.0, 19.0, Y0 + 1.4, Y0 + 2.45, F - 0.08, 'SE ARRIENDA', { fondo: 0xdfe6e6, tinta: 0xb8402f });

  // ---------- Back and party wall ----------
  for (let f = 0; f < 3; f++) {
    const y = Y0 + f * H;
    rejilla(1, 25.6, y + 0.9, y + 2.4, 7, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, B2, { vidrio: GL, marco: MA, nx: 2, ny: 1 });
    }, { margenX: 0.9, margenY: 0 });
    for (let i = 0; i < 2; i++)
      ventana('fondo', 28.2 + i * 3.4, 29.7 + i * 3.4, y + 1.1, y + 2.5, B1, { vidrio: GL, marco: MA });
    for (let i = 0; i < 4; i++)
      ventana('izq', 14 + i * 9, 15.2 + i * 9, y + 1.2, y + 2.3, 0.07, { vidrio: GL, marco: MA });
  }
  for (let i = 0; i < 4; i++)
    pano('fondo', 2 + i * 6, 5 + i * 6, 0.1, 3, B2 + 0.03, 'metal', 0x6a6c6b);

  // ---------- Roof ----------
  techo(0.2, R - D, F + D, B1, YT + 0.17, 'concreto', 0x8d8a82);
  techo(0.2, 26.5, B1, B2 - 0.1, YT + 0.17, 'concreto', 0x8d8a82);
  caja(0, 0.2, YT + 0.15, YT + 0.55, F + D, B2, 'concreto', GR);
  caja(0, 26.6, YT + 0.15, YT + 0.55, B2 - 0.2, B2, 'concreto', GR);
  caja(26.6, R, YT + 0.1, YT + 0.5, B1 - 0.2, B1, 'concreto', GR);
  caja(4, 8.5, YT + 0.1, YT + 2.1, 14, 19, 'concreto', 0x85827a);
  caja(16, 21, YT + 0.1, YT + 2.2, 26, 32, 'concreto', 0x85827a);
  caja(6.2, 6.5, YT + 2.1, 16.2, 14.4, 14.7, 'metal', 0xb9bbb9);
  caja(5.4, 5.48, YT + 2.1, 16.1, 14.4, 14.48, 'metal', 0x777a7a);
  // Roof terrace rooms and timber pergolas along the side street
  for (const [z0, z1] of [[11.5, 27], [30.5, 41]]) {
    caja(28, 31.6, YT + 0.1, YT + 2.35, z0 + 0.5, z1 - 0.5, 'liso', 0x8d7a68);
    ventana('der', z0 + 0.8, z1 - 0.8, YT + 0.3, YT + 2.2, 31.6, { vidrio: GD, marco: MA, nx: 7, ny: 1 });
    const n = 4;
    for (let i = 0; i <= n; i++) {
      const z = z0 + 0.1 + (z1 - z0 - 0.3) * i / n;
      caja(34.7, 34.85, YT + 0.1, YT + 2.35, z, z + 0.15, 'metal', 0x6b5a48);
    }
    caja(34.65, 34.9, YT + 2.3, YT + 2.45, z0, z1, 'liso', 0x9a7f5f);
    caja(28, 28.2, YT + 2.3, YT + 2.45, z0, z1, 'liso', 0x9a7f5f);
    const s = Math.round((z1 - z0) / 0.5);
    for (let i = 0; i < s; i++) {
      const z = z0 + i * 0.5;
      caja(27.9, 35.2, YT + 2.45, YT + 2.55, z, z + 0.3, 'liso', 0xb59a76);
    }
  }
  baranda('der', 41.5, 48.6, YT + 0.42, 35.6, { alto: 1, color: 0x4b5557, vidrio: 0x7d979a });
  // Roof planters visible above the cornice
  for (const x of [13, 18, 20.5, 24.5, 28.6, 33]) {
    caja(x, x + 1.1, YT + 0.1, YT + 0.65, F + 0.9, F + 1.5, 'concreto', GR);
    caja(x + 0.1, x + 1.0, YT + 0.65, YT + 1.05, F + 0.95, F + 1.45, 'liso', 0x7f8a4a);
  }

  // ---------- Ground floor: MINISO ----------
  const P = F + 0.1;
  caja(0, 12.7, 0, Y0 - 0.03, F + 0.02, P, 'liso', BL);
  // timber deck
  caja(0, 3.4, 0, 0.55, 1.2, P, 'concreto', 0x6d6e6e);
  techo(0, 3.4, 1.2, F, 0.57, 'liso', 0x8a6249);
  baranda('frente', 0.1, 3.3, 0.55, 1.3, { alto: 1, color: 0x55595a, vidrio: 0x9fb0b2 });
  // steps and landing
  for (let i = 0; i < 4; i++)
    caja(3.4, 12.7, i * 0.14, (i + 1) * 0.14, 1.0 + i * 0.42, P, 'concreto', i % 2 ? 0x86847c : 0x7b7972);
  // mural wall on the left
  caja(0, 0.15, 0.5, 3.9, 2.2, P, 'liso', 0xe9dfe2);
  pano('der', 2.4, 5.3, 0.7, 3.7, 0.17, 'liso', 0xd9a9bd);
  pano('der', 3.0, 4.8, 1.5, 3.2, 0.19, 'liso', 0xc3202c);
  pano('der', 3.3, 4.5, 2.1, 2.7, 0.21, 'liso', 0x3a1216);
  pano('der', 3.5, 4.3, 2.5, 2.7, 0.23, 'liso', 0xf5f2ee);
  // left shop
  ventana('frente', 0.3, 2.4, 0.57, 3.4, F + 0.02, { vidrio: 0x54483f, marco: 0x3c3c3c, nx: 2, ny: 1 });
  aviso('frente', 0.4, 2.3, 3.6, 4.3, F - 0.02, 'LOVE', { fondo: BL, tinta: 0xc3202c });
  inclinado(0.2, 3.4, 3.15, 3.6, 3.5, F + 0.02, 'metal', 0x4b4f50);
  caja(3.3, 3.38, 0.55, 3.18, 3.6, 3.68, 'metal', 0x8b8f90);
  caja(0.2, 0.28, 0.5, 3.18, 3.6, 3.68, 'metal', 0x8b8f90);
  // tiled portal with icons
  const tile = (x0, x1, y0, y1, k) => {
    pano('frente', x0 + 0.015, x1 - 0.015, y0 + 0.015, y1 - 0.015, F - 0.01, 'liso', 0xd5dcde);
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    if (k % 3 === 0) pano('frente', mx - 0.09, mx + 0.09, my - 0.1, my + 0.08, F - 0.025, 'liso', 0x7c868a);
    else if (k % 3 === 1) pano('frente', mx - 0.025, mx + 0.025, my - 0.14, my + 0.14, F - 0.025, 'liso', 0x7c868a);
    else cuad([mx - 0.13, my, F - 0.025], [mx, my - 0.12, F - 0.025], [mx + 0.13, my, F - 0.025], [mx, my + 0.08, F - 0.025], 'liso', 0x7c868a);
  };
  pano('frente', 2.6, 12.6, 3.5, 4.4, F + 0.005, 'liso', 0xaab2b5);
  pano('frente', 2.6, 3.7, 0.56, 3.5, F + 0.005, 'liso', 0xaab2b5);
  pano('frente', 10.5, 12.6, 0.56, 3.5, F + 0.005, 'liso', 0xaab2b5);
  rejilla(2.6, 12.6, 3.5, 4.4, 20, 2, (a, b, c, d, i, j) => tile(a, b, c, d, i * 2 + j), { margenX: 0, margenY: 0 });
  rejilla(2.6, 3.7, 0.57, 3.5, 2, 6, (a, b, c, d, i, j) => tile(a, b, c, d, i + j), { margenX: 0, margenY: 0 });
  rejilla(11.5, 12.6, 0.57, 3.5, 2, 6, (a, b, c, d, i, j) => tile(a, b, c, d, i + j * 2), { margenX: 0, margenY: 0 });
  ventana('frente', 3.8, 5.3, 0.57, 3.48, F, { vidrio: 0x6c6a62, marco: ST });
  ventana('frente', 5.3, 8.9, 0.57, 3.48, F, { vidrio: 0x5a4a3c, marco: ST, nx: 2, ny: 1 });
  ventana('frente', 8.9, 10.4, 0.57, 3.48, F, { vidrio: 0x6c6a62, marco: ST });
  ventana('frente', 10.6, 11.4, 0.57, 3.48, F, { vidrio: 0x7e8c90, marco: ST });
  aviso('frente', 5.4, 7.4, 2.5, 2.8, F - 0.08, 'Life is for fun', { fondo: 0x5a4030, tinta: 0xffffff });
  aviso('frente', 9.2, 10.1, 2.1, 2.6, F - 0.08, 'SALE', { fondo: 0xd9dcdc, tinta: 0xc3202c });
  caja(6.85, 7.95, 3.5, 4.35, F - 0.15, P, 'liso', 0xcf2230);
  aviso('frente', 6.87, 7.93, 3.93, 4.33, F - 0.17, 'MINI', { fondo: 0xcf2230, tinta: 0xffffff });
  aviso('frente', 6.87, 7.93, 3.52, 3.93, F - 0.17, 'SO', { fondo: 0xcf2230, tinta: 0xffffff });

  // Oblique white wall with the red MINISO billboard
  {
    const A = [12.7, P], B = [15.1, 2.3], h = 3.9;
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L;
    const q = (s, y, o) => [A[0] + ux * s + uz * o, y, A[1] + uz * s - ux * o];
    const r = (s0, s1, y0, y1, o, k) => cuad(q(s0, y0, o), q(s1, y0, o), q(s1, y1, o), q(s0, y1, o), 'liso', k);
    r(0, L, 0, h, 0, BL);
    cuad([B[0], 0, B[1]], [B[0], 0, P], [B[0], h, P], [B[0], h, B[1]], 'liso', 0xc9cbca);
    cuad([A[0], h, A[1]], [B[0], h, B[1]], [B[0], h, P], [13.9, h, P], 'liso', 0xd5d6d5);
    r(0.2, L - 0.2, 1.65, 3.75, 0.05, 0xd9402f);
    r(0.6, 0.78, 3.05, 3.25, 0.07, 0xffffff);
    r(1.35, 1.6, 3.15, 3.27, 0.07, 0xffffff);
    for (let i = 0; i < 8; i++) {
      const t0 = Math.PI * (1 + i / 8), t1 = Math.PI * (1 + (i + 1) / 8);
      const e = (t, rr) => q(1.1 + Math.cos(t) * rr, 2.75 + Math.sin(t) * rr, 0.07);
      cuad(e(t0, 0.52), e(t1, 0.52), e(t1, 0.66), e(t0, 0.66), 'liso', 0xffffff);
    }
    r(2.05, 3.5, 3.05, 3.4, 0.07, 0xf3e4df);
    // penguin
    r(2.45, 3.3, 1.67, 2.5, 0.07, 0x5f86a8);
    r(2.58, 3.17, 1.67, 2.3, 0.09, 0xf4f4f2);
    r(2.8, 2.96, 2.08, 2.18, 0.11, 0xe9a53a);
    r(2.62, 2.7, 2.2, 2.28, 0.11, NG);
    r(3.05, 3.13, 2.2, 2.28, 0.11, NG);
  }
  caja(12.7, 15.1, 3.6, Y0 - 0.03, F, P + 0.02, 'liso', 0x30353c);

  // ---------- Ground floor: BURGER BAR ----------
  caja(15.1, 27, 0, 0.4, 0.8, P, 'concreto', 0x7d7b76);
  caja(15.1, 27, 0.4, Y0 - 0.03, F + 0.04, P + 0.02, 'liso', NG);
  caja(15.1, 26.6, 3.95, Y0 - 0.02, F - 0.3, P, 'liso', 0x2a2b2e);
  aviso('frente', 17.3, 21.6, 4.05, 4.8, F - 0.32, 'BURGER BAR', { fondo: 0x2a2b2e, tinta: 0xffffff });
  aviso('frente', 21.7, 24.2, 4.1, 4.6, F - 0.32, 'BY EL CORRAL', { fondo: 0x2a2b2e, tinta: 0xe8e8e8 });
  aviso('frente', 15.3, 16.1, 4.05, 4.75, F - 0.32, 'B', { fondo: 0xe6e6e2, tinta: NG });
  rejilla(15.4, 26.6, 0.45, 3.6, 5, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, F + 0.04, { vidrio: 0x2f2a28, marco: NG, nx: 2, ny: 1 });
  }, { margenX: 0.12, margenY: 0 });
  aviso('frente', 22.8, 24.8, 2.7, 3.25, F - 0.06, 'B A R', { fondo: 0x2a2422, tinta: 0xf0e2b8 });
  inclinado(15.2, 18.2, 3.45, 3.0, 3.9, F - 0.25, 'liso', 0x4a474a);
  inclinado(18.4, 26.5, 3.45, 2.6, 3.9, F - 0.25, 'liso', 0x4a474a);
  caja(15.2, 18.2, 3.3, 3.47, 2.96, 3.04, 'liso', 0x3c3a3c);
  caja(18.4, 26.5, 3.3, 3.47, 2.56, 2.64, 'liso', 0x3c3a3c);
  for (const x of [18.45, 22.4, 26.4])
    caja(x, x + 0.1, 0.35, 3.4, 2.56, 2.66, 'metal', NG);
  // terrace edge: tiled base, black planter, glass screen
  caja(15.1, 27, 0, 0.5, 0.45, 0.85, 'concreto', 0x9b9b97);
  caja(15.1, 26.9, 0.5, 1.1, 0.5, 1.1, 'metal', 0x202123);
  caja(15.3, 26.7, 1.1, 1.45, 0.58, 0.92, 'liso', 0x4d6b34);
  baranda('frente', 15.2, 26.8, 1.1, 1.03, { alto: 1.3, color: 0x3a3c3d, vidrio: 0x93a5a6 });

  // ---------- Ground floor: FARMATODO ----------
  // raised entrance platform, inside the front strip of the lot
  caja(27.2, 33.3, 0, 0.85, 1.6, P, 'concreto', 0x5c6165);
  for (let i = 0; i < 4; i++)
    caja(31.6, 33.3, 0, 0.17 * (i + 1), 0.4 + i * 0.3, 1.65, 'concreto', 0x74777a);
  pano('frente', 28.6, 30, 0.12, 0.72, 1.58, 'metal', 0x45494c);
  baranda('frente', 27.3, 31.5, 0.85, 1.68, { alto: 1, color: ST, cada: 0.6 });
  caja(27, 27.35, 0, Y0 - 0.05, F - 0.1, P, 'liso', 0x6d7073);
  caja(27.35, R, 0, 0.9, F, P + 0.02, 'liso', 0x54595d);
  ventana('frente', 27.5, 30.6, 0.95, 3.5, F + 0.06, { vidrio: 0x7d8c8e, marco: 0x6d7073, nx: 2, ny: 1 });
  ventana('frente', 30.9, 33.2, 0.87, 3.5, F + 0.06, { vidrio: 0x566469, marco: ST, nx: 2, ny: 1 });
  ventana('frente', 33.5, 36.1, 0.95, 3.5, F + 0.06, { vidrio: 0x7d8c8e, marco: 0x6d7073, nx: 2, ny: 1 });
  aviso('frente', 29.3, 30.4, 1.1, 1.45, F - 0.03, 'EN LINEA', { fondo: 0x2f6fc0, tinta: 0xffffff });
  ventana('der', F + 0.3, 9.6, 1.1, 3.5, R - 0.06, { vidrio: 0x66757a, marco: 0x6d7073, nx: 3, ny: 1 });
  // blue band
  const bd = 0.42;
  caja(27.1, R + bd, 3.55, 5.12, F - bd, P + 0.05, 'liso', AZ);
  caja(R - 0.15, R + bd, 3.55, 5.12, P, 12.4, 'liso', AZ);
  const logo = (c, a) => {
    const o = -bd;
    pano(c, a, a + 1.3, 3.68, 4.98, pl(c, o - 0.015), 'liso', 0xffffff);
    pano(c, a + 0.06, a + 1.24, 3.74, 4.92, pl(c, o - 0.025), 'liso', AZ);
    const m = a + 0.65, g = (u, y) => pt(c, m + u, y, o - 0.035);
    cuad(g(0, 4.2), g(0.42, 4.55), g(0.27, 4.82), g(0, 4.62), 'liso', 0xffffff);
    cuad(g(0, 4.2), g(-0.42, 4.55), g(-0.27, 4.82), g(0, 4.62), 'liso', 0xffffff);
    cuad(g(-0.04, 4.17), g(-0.42, 4.25), g(-0.4, 3.98), g(-0.17, 3.9), 'liso', 0xffffff);
    cuad(g(0.04, 4.17), g(0.42, 4.25), g(0.4, 3.98), g(0.17, 3.9), 'liso', 0xffffff);
  };
  logo('frente', 27.3);
  aviso('frente', 28.8, 34.6, 3.75, 4.85, F - bd - 0.02, 'FARMATODO', { fondo: AZ, tinta: 0xffffff });
  aviso('frente', 34.8, 36.6, 4.1, 4.7, F - bd - 0.02, '24 horas', { fondo: AZ, tinta: 0xe5342f });
  logo('der', 5.3);
  aviso('der', 6.75, 10, 3.8, 4.85, R + bd + 0.02, 'FARMATODO', { fondo: AZ, tinta: 0xffffff });
  aviso('der', 10.2, 12.2, 4.2, 4.8, R + bd + 0.02, '24 horas', { fondo: AZ, tinta: 0xe5342f });
  aviso('der', 10.9, 12.2, 3.7, 4.05, R + bd + 0.02, 'súper tienda', { fondo: AZ, tinta: 0xffffff });
  // louvred blue band along the side street
  caja(R - 0.15, R + 0.12, 3.55, 4.85, 12.4, 43.5, 'liso', 0x8f979c);
  for (let i = 0; i < 6; i++)
    caja(R + 0.1, R + 0.36, 3.55 + i * 0.255, 3.73 + i * 0.255, 12.4, 43.5, 'metal', AZ);
  for (let i = 0; i <= 5; i++) {
    const z = 12.4 + i * 6.2;
    caja(R + 0.1, R + 0.4, 3.55, 5.02, Math.min(z, 43.4), Math.min(z, 43.4) + 0.1, 'metal', 0x173083);
  }
  // frosted panels with the petal pattern
  const zp0 = 9.8, np = 17, wp = (43.5 - zp0) / np;
  for (let i = 0; i < np; i++) {
    const z = zp0 + i * wp;
    pano('der', z + 0.02, z + wp - 0.02, 0.9, 3.53, R - 0.06, 'vidrio', 0x8b9a98);
    for (let j = 0; j < 4; j++) {
      const c = z + 0.4 + ((i * 7 + j * 5) % 6) * 0.22, y = 1.35 + j * 0.58;
      const s = j % 2 ? 0.1 : 0.2, k = j % 2 ? 0xd3dbd9 : 0x71817f, x = R - 0.045;
      cuad([x, y - s, c], [x, y, c + s], [x, y + s, c], [x, y, c - s], 'liso', k);
    }
  }
  // rear part of the side ground floor
  for (let i = 0; i < 2; i++)
    ventana('der', 44 + i * 2.4, 46 + i * 2.4, 0.9, 3.4, R - 0.1, { vidrio: GL, marco: MA, nx: 2, ny: 1 });
  // planter attached to the side facade
  caja(R - 0.12, R + 0.5, 0, 0.95, 6, 43.5, 'concreto', 0x5b6164);
  for (let i = 0; i < 9; i++) {
    const z = 6.3 + i * 4.1;
    caja(R + 0.05, R + 0.42, 0.95, 1.3, z, z + 3.6, 'liso', i % 3 === 1 ? 0x77804a : 0x8f9c3c);
  }
}
