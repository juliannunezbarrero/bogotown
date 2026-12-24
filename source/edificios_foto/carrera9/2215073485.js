export const medidas = { ancho: 38.6, fondo: 51.3, alto: 14.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BE = 0xdccb9a, RO = 0xac5640, TE = 0x8d867b, MA = 0x2b2a2a, VI = 0x4a565f, SU = 0xb8aa82, ZI = 0x9b9890;
  const H = 13, PK = 14.2, PI = 2.5;

  // Oblique wall helper: from a to b, left to right as seen from outside
  const muro = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / L, dz = (bz - az) / L;
    return { L, p: (s, y, o) => [ax + dx * s + dz * o, y, az + dz * s - dx * o] };
  };
  const panel = (w, s0, s1, y0, y1, o, m, c) =>
    cuad(w.p(s0, y0, o), w.p(s1, y0, o), w.p(s1, y1, o), w.p(s0, y1, o), m, c);
  const relieve = (w, s0, s1, y0, y1, o, m, c) => {
    panel(w, s0, s1, y0, y1, o, m, c);
    cuad(w.p(s0, y0, 0), w.p(s0, y0, o), w.p(s0, y1, o), w.p(s0, y1, 0), m, c);
    cuad(w.p(s1, y0, 0), w.p(s1, y0, o), w.p(s1, y1, o), w.p(s1, y1, 0), m, c);
    cuad(w.p(s0, y1, 0), w.p(s1, y1, 0), w.p(s1, y1, o), w.p(s0, y1, o), m, c);
  };
  const vent = (w, s0, s1, y0, y1, nx, o) => {
    const b = o || 0;
    panel(w, s0, s1, y0, y1, b + 0.04, 'metal', MA);
    panel(w, s0 + 0.06, s1 - 0.06, y0 + 0.06, y1 - 0.06, b + 0.06, 'vidrio', VI);
    for (let i = 1; i < nx; i++) {
      const s = s0 + (s1 - s0) * i / nx;
      panel(w, s - 0.025, s + 0.025, y0 + 0.05, y1 - 0.05, b + 0.075, 'metal', MA);
    }
  };
  // Four-sided prism with vertical walls and flat roof
  const prisma = (q, h, c, ct) => {
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], h, b[1]], [a[0], h, a[1]], 'liso', c);
    }
    cuad([q[0][0], h, q[0][1]], [q[1][0], h, q[1][1]], [q[2][0], h, q[2][1]], [q[3][0], h, q[3][1]], 'concreto', ct);
  };

  // ---------- VOLUMES ----------
  // Left bay
  prisma([[0.9, 5.9], [8.45, 5.9], [8.45, 13], [7.4, 13]], H, BE, TE);
  // Gable block 1
  prisma([[8.35, 2.82], [14.85, 0.3], [13.9, 6.6], [8.35, 6.6]], H, BE, TE);
  caja(8.45, 13.9, 0, H, 6.6, 27, 'liso', BE);
  // Central court body, with recessed corner
  caja(13.9, 15.5, 0, H, 8, 27, 'liso', BE);
  caja(15.5, 27.3, 0, H, 6.6, 27, 'liso', BE);
  // Gable block 2, with recess on its right side
  prisma([[27.2, 2.8], [34.9, 0.5], [34.75, 7], [27.2, 7]], H, BE, TE);
  caja(27.2, 33.4, 0, H, 7, 9.5, 'liso', BE);
  prisma([[27.2, 9.5], [34.75, 9.5], [34.5, 21.2], [27.2, 21.2]], H, BE, TE);
  // Rear wings
  prisma([[26.8, 21.2], [34.5, 21.2], [31.1, 29.2], [26.8, 29.2]], H, BE, TE);
  prisma([[0.15, 26.1], [8.45, 27], [8.45, 33.5], [0.15, 33.9]], H, BE, TE);
  prisma([[8.45, 26.9], [27.3, 26.9], [27.3, 32.7], [8.45, 33.5]], H, BE, TE);
  prisma([[27.2, 29.2], [31.1, 29.2], [36.3, 44.2], [26.1, 44.2]], H, BE, TE);
  prisma([[26.1, 44.2], [36.3, 44.2], [38.3, 49.85], [19.4, 51.1]], H, BE, TE);

  // ---------- GABLED ROOFS ----------
  const hastial = (a, b, zb, xl, xr, zm, xm) => {
    const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
    cuad([a[0], H, a[1]], [mx, H, mz], [b[0], H, b[1]], [mx, PK, mz], 'liso', SU);
    cuad([a[0], H, a[1]], [mx, PK, mz], [mx, PK, zm], [xl, H, zm], 'concreto', TE);
    cuad([b[0], H, b[1]], [mx, PK, mz], [mx, PK, zm], [xm, H, zm], 'concreto', TE);
    cuad([xl, H, zm], [mx, PK, zm], [mx, PK, zb], [xl, H, zb], 'concreto', TE);
    cuad([xm, H, zm], [mx, PK, zm], [mx, PK, zb], [xr, H, zb], 'concreto', TE);
    cuad([xl, H, zb], [mx, H, zb], [xr, H, zb], [mx, PK, zb], 'liso', BE);
    // dark flashing along the rakes
    const w = muro(a[0], a[1], b[0], b[1]), L = w.L, o = 0.05;
    cuad(w.p(0, H - 0.12, o), w.p(L / 2, PK - 0.12, o), w.p(L / 2, PK + 0.02, o), w.p(0, H + 0.02, o), 'metal', 0x6d675c);
    cuad(w.p(L / 2, PK - 0.12, o), w.p(L, H - 0.12, o), w.p(L, H + 0.02, o), w.p(L / 2, PK + 0.02, o), 'metal', 0x6d675c);
  };
  hastial([8.35, 2.82], [14.85, 0.3], 27, 8.45, 13.9, 6.6, 13.9);
  hastial([27.2, 2.8], [34.9, 0.5], 21.2, 27.2, 34.5, 9.5, 34.75);
  // Low pitched roof over the central body
  inclinado(13.9, 27.3, H, 8, 13.9, 17, 'concreto', TE);
  inclinado(13.9, 27.3, 13.9, 17, H, 27, 'concreto', TE);
  for (const x of [13.9, 27.3])
    cuad([x, H, 8], [x, H, 17], [x, H, 27], [x, 13.9, 17], 'liso', BE);

  // ---------- GABLE FRONTS: red strip with small windows ----------
  for (const g of [[8.35, 2.82, 14.85, 0.3], [27.2, 2.8, 34.9, 0.5]]) {
    const w = muro(g[0], g[1], g[2], g[3]), c = w.L * 0.51, r = w.L * 0.105;
    panel(w, 0, w.L, 12.45, H, 0.02, 'liso', SU);
    relieve(w, c - r, c + r, 0, 13.35, 0.12, 'liso', RO);
    for (let k = 1; k < 5; k++) {
      const y = k * PI + 1.35;
      vent(w, c - 0.24, c + 0.24, y, y + 0.48, 1, 0.12);
    }
    // small lamp above the lowest window
    panel(w, c - 0.05, c + 0.2, 4.55, 4.7, 0.16, 'metal', 0xd8d4c8);
  }

  // ---------- FRONT WINDOW BAYS ----------
  const bahia = (x0, x1, z, corte, rejas) => {
    pano('frente', x0, x1, 2.6, 12.27, z - 0.02, 'liso', RO);
    for (let k = 1; k < 5; k++) {
      const y0 = k * PI + 0.92, y1 = k * PI + 2.22;
      const m = x0 + (x1 - x0) * corte;
      ventana('frente', x0 + 0.05, m - 0.09, y0, y1, z - 0.02, { vidrio: VI, marco: MA, grosor: 0.06, nx: 2 });
      ventana('frente', m + 0.09, x1 - 0.05, y0 - (rejas ? 0.18 : 0), y1, z - 0.02, { vidrio: VI, marco: MA, grosor: 0.06, nx: rejas ? 3 : 2 });
      if (rejas) baranda('frente', m + 0.09, x1 - 0.05, y0 - 0.18, z - 0.1, { alto: 0.5, color: MA, cada: 0.25 });
    }
  };
  bahia(0.98, 3.0, 5.9, 0.5, false);
  bahia(5.2, 7.7, 5.9, 0.42, true);
  bahia(16.5, 19.6, 6.6, 0.51, false);
  bahia(23.3, 26.7, 6.6, 0.5, false);
  // security bars on the first upper floor
  for (let i = 0; i < 2; i++) {
    const a = 23.4 + i * 1.72;
    baranda('frente', a, a + 1.48, 3.44, 6.5, { alto: 1.25, color: 0xd9d6cc, cada: 0.2 });
  }

  // ---------- PIERS WITH DIAMOND ----------
  const pilar = (x0, x1, z, zb) => {
    caja(x0, x1, 0, 13.15, z, zb, 'liso', BE);
    const c = (x0 + x1) / 2, r = 0.66, y = 11.1;
    pano('frente', x0, x1, 12.55, 13.15, z - 0.015, 'liso', SU);
    pano('frente', c - 0.08, c + 0.08, 0, 13.15, z - 0.035, 'liso', RO);
    pano('frente', x0, x1, y - 0.04, y + 0.04, z - 0.03, 'liso', RO);
    cuad([c - r, y, z - 0.05], [c, y - r, z - 0.05], [c + r, y, z - 0.05], [c, y + r, z - 0.05], 'liso', RO);
  };
  pilar(3.0, 5.2, 5.5, 6.0);
  pilar(19.6, 23.3, 6.2, 6.7);
  // weathered parapets
  pano('frente', 0.95, 8.35, 12.6, H, 5.88, 'liso', SU);
  pano('frente', 15.5, 27.2, 12.6, H, 6.58, 'liso', SU);

  // ---------- RECESSED CORNER ----------
  for (let k = 0; k < 5; k++) {
    const y0 = k * PI + 1.25, y1 = k * PI + 2.15;
    ventana('frente', 14.15, 15.3, y0, y1, 8, { vidrio: VI, marco: MA, nx: 2 });
    ventana('der', 6.95, 7.75, y0, y1, 13.9, { vidrio: VI, marco: MA });
    if (k > 0) pano('frente', 14.5, 14.9, y0 - 0.4, y0 - 0.25, 7.97, 'liso', SU);
  }

  // ---------- SIDE WALLS OF THE GABLE BLOCKS ----------
  const costado = (w, s0, sm, s1) => {
    panel(w, 0, w.L, 12.5, H, 0.015, 'liso', SU);
    panel(w, s0, s1, 0, 12.27, 0.025, 'liso', RO);
    for (let k = 0; k < 5; k++) {
      const y0 = k * PI + 0.92, y1 = k * PI + 2.22;
      vent(w, s0 + 0.06, sm - 0.08, y0, y1, 1, 0);
      vent(w, sm + 0.08, s1 - 0.06, y0 - 0.2, y1, 2, 0);
    }
  };
  costado(muro(14.85, 0.3, 13.9, 6.6), 1.9, 2.95, 4.9);
  costado(muro(34.9, 0.5, 34.75, 7), 1.6, 2.7, 5.0);
  // left side of gable 1
  pano('izq', 3.6, 5.6, 2.6, 12.27, 8.33, 'liso', RO);
  for (let k = 1; k < 5; k++)
    ventana('izq', 3.75, 5.45, k * PI + 0.92, k * PI + 2.22, 8.33, { vidrio: VI, marco: MA, nx: 2 });
  // recess on the right side: windows facing the street
  pano('frente', 33.42, 34.73, 0, 12.27, 9.48, 'liso', RO);
  for (let k = 0; k < 5; k++) {
    ventana('frente', 33.5, 34.65, k * PI + 0.85, k * PI + 2.22, 9.48, { vidrio: VI, marco: MA, nx: 2 });
    ventana('der', 7.6, 8.9, k * PI + 1.1, k * PI + 2.15, 33.4, { vidrio: VI, marco: MA, nx: 2 });
  }

  // ---------- GROUND FLOOR EXTENSIONS WITH LEAN-TO ROOFS ----------
  const anexo = (ax, az, bx, bz, xb, zb, n) => {
    const w = muro(ax, az, bx, bz);
    panel(w, 0, w.L, 0, 2.55, 0, 'liso', 0xa8604c);
    panel(w, 0, w.L, 0, 0.35, 0.02, 'concreto', ZI);
    cuad([ax, 2.55, az], [bx, 2.55, bz], [bx, 2.95, zb], [xb, 2.95, zb], 'metal', ZI);
    panel(w, 0, w.L, 2.45, 2.6, 0.03, 'metal', 0x77736b);
    for (let i = 0; i < n; i++) {
      const c = w.L * (i + 0.7) / (n + 0.2);
      vent(w, c - 0.75, c + 0.75, 1.0, 2.1, 3, 0);
    }
  };
  anexo(14.2, 6.67, 27.2, 2.8, 15.5, 6.6, 4);
  anexo(1.0, 5.82, 8.35, 2.88, 1.0, 5.9, 2);

  // ---------- INFERRED SIDES AND BACK ----------
  const trasera = (ax, az, bx, bz, n) => {
    const w = muro(ax, az, bx, bz), paso = w.L / n;
    panel(w, 0, w.L, 12.6, H, 0.015, 'liso', SU);
    const an = Math.min(1.6, paso * 0.32);
    for (let i = 0; i < n; i++) {
      const c = paso * (i + 0.5);
      panel(w, c - an - 0.12, c + an + 0.12, 0, 12.27, 0.02, 'liso', RO);
      for (let k = 0; k < 5; k++) {
        const y0 = k * PI + 0.92, y1 = k * PI + 2.22;
        vent(w, c - an, c - 0.08, y0, y1, 2, 0);
        vent(w, c + 0.08, c + an, y0, y1, 2, 0);
      }
    }
  };
  trasera(34.75, 9.5, 34.5, 21.2, 2);
  trasera(34.5, 21.2, 31.1, 29.2, 1);
  trasera(31.1, 29.2, 36.3, 44.2, 3);
  trasera(36.3, 44.2, 38.3, 49.85, 1);
  trasera(38.3, 49.85, 19.4, 51.1, 3);
  trasera(19.4, 51.1, 26.1, 44.2, 1);
  trasera(26.1, 44.2, 26.93, 33.0, 2);
  trasera(26.5, 32.734, 8.45, 33.5, 3);
  trasera(8.45, 33.5, 0.15, 33.9, 1);
  trasera(0.15, 33.9, 0.15, 26.1, 1);
  trasera(0.15, 26.1, 8.45, 27, 1);
  trasera(8.45, 26.9, 8.45, 13, 2);

  // ---------- ROOFTOP DETAILS ----------
  caja(19.5, 22.5, 12.9, 14.25, 28.5, 31, 'concreto', 0xb5ab90);
  caja(30, 32.5, 12.9, 14.25, 38, 41, 'concreto', 0xb5ab90);
}
