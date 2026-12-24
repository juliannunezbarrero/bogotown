export const medidas = { ancho: 74, fondo: 28, alto: 27.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb96a45, BR2 = 0xa85d3c, GR = 0x92949c, GR2 = 0x7d7f86;
  const VI = 0x8fa3b5, MA = 0xc2c3c0, DK = 0x1b1b1e, RF = 0x857a72, TE = 0x4c5550;
  const C = 36.5, Z = 2.4, ZR = 4.2, ZG = 1.5, ZN = 5.0;
  const H0 = 3.4, HF = 2.75;
  const Y = k => H0 + HF * k;
  const T6 = Y(6), TOP = 23.1, CORE = 22.9;

  // ---------- Main volumes ----------
  caja(14.5, 58.5, 0, T6, ZR, 14.5, 'ladrillo', BR);
  caja(14.5, 58.5, T6, CORE, ZN, 14.5, 'ladrillo', BR);
  techo(14.7, 58.3, ZN + 0.2, 14.3, CORE + 0.02, 'concreto', RF);
  for (const [a, b] of [[14.5, 29], [44, 58.5]]) {
    caja(a, b, 0, CORE, 14.5, 26.4, 'ladrillo', BR);
    techo(a + 0.2, b - 0.2, 14.3, 26.2, CORE + 0.03, 'concreto', RF);
    caja(a + 4.5, a + 9.5, CORE, 25.2, 15.5, 19.5, 'ladrillo', BR2);
    techo(a + 4.4, a + 9.6, 15.4, 19.6, 25.22, 'metal', TE);
  }
  caja(33.5, 39.5, CORE, 25, 8, 12, 'ladrillo', BR2);
  techo(33.6, 39.4, 8.1, 11.9, 25.02, 'concreto', RF);

  // ---------- Oblique side wings ----------
  const obl = (p, q, u0, u1, y0, y1) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const P = (u, y, o) => [p[0] + ux * u + nx * o, y, p[1] + uz * u + nz * o];
    const R = (a, b, c, d, o, m, col) => cuad(P(a, c, o), P(b, c, o), P(b, d, o), P(a, d, o), m, col);
    R(u0 - 0.07, u1 + 0.07, y0 - 0.07, y1 + 0.07, 0.03, 'metal', MA);
    R(u0, u1, y0, y1, 0.05, 'vidrio', VI);
    const m = (u0 + u1) / 2;
    R(m - 0.03, m + 0.03, y0, y1, 0.07, 'metal', MA);
  };
  const wing = (a, b, c) => {
    const pts = [a, b, c];
    for (let i = 0; i < 3; i++) {
      const p = pts[i], q = pts[(i + 1) % 3];
      cuad([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], CORE, q[1]], [p[0], CORE, p[1]], 'ladrillo', BR);
    }
    cuad([a[0], CORE, a[1]], [b[0], CORE, b[1]], [c[0], CORE, c[1]],
      [(a[0] + c[0]) / 2, CORE, (a[1] + c[1]) / 2], 'concreto', RF);
  };
  const rA = [58.5, 7.7], rB = [73.6, 16.9], rC = [58.5, 18.45];
  const lA = [0.2, 9.55], lB = [14.5, 8.1], lC = [14.5, 26.4];
  wing(rA, rB, rC);
  wing(lA, lB, lC);
  for (let k = 0; k < 7; k++) {
    const y = Y(k);
    for (const u of [2.2, 6.4, 10.6]) obl(rA, rB, u, u + 2.5, y + 0.6, y + 2.2);
    for (const u of [4.5, 9]) obl(rB, rC, u, u + 1.8, y + 0.8, y + 2.1);
    for (const u of [3.2, 6.5, 9.8]) obl(lA, lB, u, u + 1.9, y + 0.7, y + 2.1);
    for (const u of [3, 8, 13]) obl(lC, lA, u, u + 2.2, y + 0.7, y + 2.1);
  }

  // ---------- Main facade: two mirrored halves ----------
  for (const s of [-1, 1]) {
    const X = (d0, d1) => s > 0 ? [C + d0, C + d1] : [C - d1, C - d0];
    const box = (d0, d1, y0, y1, z0, z1, m, c) => { const [a, b] = X(d0, d1); caja(a, b, y0, y1, z0, z1, m, c); };
    const win = (d0, d1, y0, y1, z, o) => { const [a, b] = X(d0, d1); ventana('frente', a, b, y0, y1, z, o); };
    const pan = (d0, d1, y0, y1, z, m, c) => { const [a, b] = X(d0, d1); pano('frente', a, b, y0, y1, z, m, c); };
    const under = (d0, d1, y, z0, z1, m, c) => {
      const [a, b] = X(d0, d1);
      cuad([a, y, z0], [b, y, z0], [b, y, z1], [a, y, z1], m, c);
    };
    const G = { vidrio: VI, marco: MA };

    // central block with its garage door
    box(0, 0.4, 0, 3, Z, ZR, 'ladrillo', BR);
    box(5.1, 6.2, 0, 3, Z, ZR, 'ladrillo', BR);
    box(0.4, 5.1, 0, 3, Z + 0.35, ZR, 'metal', DK);
    under(0.4, 5.1, 3, Z, Z + 0.35, 'ladrillo', BR2);
    for (let i = 1; i < 6; i++) pan(0.45, 5.05, i * 0.5, i * 0.5 + 0.035, Z + 0.33, 'liso', 0x3a3a3f);
    pan(2.72, 2.78, 0, 3, Z + 0.32, 'liso', 0x3a3a3f);
    box(0, 6.2, 3, T6, Z, ZR, 'ladrillo', BR);
    box(0, 3.9, T6, TOP, Z, ZN, 'ladrillo', BR);
    win(1.65, 2.85, T6 + 0.85, T6 + 2.1, Z, G);
    for (let k = 0; k < 6; k++) {
      const y = Y(k);
      win(2.0, 3.2, y + 0.75, y + 2.05, Z, G);
      win(3.5, 4.7, y + 0.75, y + 2.05, Z, G);
      win(18.85, 19.95, y + 0.75, y + 2.05, Z, G);
      win(20.25, 21.35, y + 0.75, y + 2.05, Z, G);
    }

    // inner roof terrace with curved glass stair drum
    box(3.9, 6.2, T6, T6 + 0.45, Z, Z + 0.2, 'ladrillo', BR);
    {
      const cx = C + s * 5.1, r = 0.95, n = 8, y0 = T6, y1 = 22.75;
      const pt = i => [cx - r * Math.cos(Math.PI * i / n), ZN - 0.02 - 1.5 * Math.sin(Math.PI * i / n)];
      for (let i = 0; i < n; i++) {
        const p = pt(i), q = pt(i + 1);
        cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], 'vidrio', 0x7f919d);
        cuad([p[0], y1, p[1]], [q[0], y1, q[1]], [q[0], y1 + 0.3, q[1]], [p[0], y1 + 0.3, p[1]], 'metal', GR);
        cuad([p[0], y1 + 0.3, p[1]], [q[0], y1 + 0.3, q[1]], [q[0], y1 + 0.3, ZN + 0.05], [p[0], y1 + 0.3, ZN + 0.05], 'metal', GR);
        for (const yy of [20.7, 21.4, 22.1])
          cuad([p[0], yy, p[1] - 0.02], [q[0], yy, q[1] - 0.02], [q[0], yy + 0.05, q[1] - 0.02], [p[0], yy + 0.05, p[1] - 0.02], 'metal', GR2);
        if (i > 0) cuad([p[0] - 0.025, y0, p[1] - 0.03], [p[0] + 0.025, y0, p[1] - 0.03], [p[0] + 0.025, y1, p[1] - 0.03], [p[0] - 0.025, y1, p[1] - 0.03], 'metal', GR2);
      }
    }

    // recessed balcony columns
    for (const [d0, d1] of [[6.2, 8.6], [16.4, 18.5]]) {
      box(d0, d1, 0, H0, Z, ZR, 'ladrillo', BR);
      under(d0, d1, T6, Z, ZR, 'liso', 0x9a6a50);
      for (let k = 0; k < 6; k++) {
        const y = Y(k);
        box(d0, d1, y - 0.3, y + 0.25, Z - 0.15, ZR, 'liso', GR);
        under(d0, d1, y - 0.3, Z - 0.15, ZR, 'liso', GR2);
        const [a, b] = X(d0, d1);
        baranda('frente', a + 0.05, b - 0.05, y + 0.25, Z - 0.05, { alto: 0.75, color: 0x6a5a50, cada: 0.6 });
        ventana('frente', a + 0.2, b - 0.2, y + 0.26, y + 2.25, ZR, { vidrio: VI, marco: 0xdededa, nx: 3 });
      }
    }
    // top floor above the balcony columns
    box(6.2, 9.1, T6, TOP, Z, ZN, 'ladrillo', BR);
    win(6.9, 8.1, T6 + 0.85, T6 + 2.1, Z, G);
    box(16, 18.5, T6, TOP, Z, ZN, 'ladrillo', BR);
    win(16.9, 18.0, T6 + 0.85, T6 + 2.1, Z, G);
    box(8.6, 9.1, 0, T6, Z, ZR, 'ladrillo', BR);
    box(16, 16.4, 0, T6, Z, ZR, 'ladrillo', BR);

    // end block, stepped top with slanted glazing
    box(18.5, 22, 0, T6, Z, ZR, 'ladrillo', BR);
    box(20, 22, T6, TOP + 0.1, Z, ZN, 'ladrillo', BR);
    win(20.45, 21.5, T6 + 0.85, T6 + 2.1, Z, G);
    box(18.5, 20, T6, T6 + 0.5, Z, Z + 0.25, 'ladrillo', BR);
    {
      const [a, b] = X(18.5, 20);
      inclinado(a, b, T6 + 0.3, 3.1, CORE, ZN, 'vidrio', 0x71828c);
      cuad([a, CORE, ZN - 0.05], [b, CORE, ZN - 0.05], [b, CORE + 0.2, ZN - 0.05], [a, CORE + 0.2, ZN - 0.05], 'metal', TE);
    }

    // gabled tower
    const [ga, gb] = X(9.1, 16), gc = (ga + gb) / 2, SH = 25.4, PK = 27.6, GB = 9;
    caja(ga, gb, 0, SH, ZG, GB, 'ladrillo', BR);
    for (const z of [ZG, GB])
      cuad([ga, SH, z], [gc, SH, z], [gb, SH, z], [gc, PK, z], 'ladrillo', BR);
    cuad([ga, SH, ZG], [gc, PK, ZG], [gc, PK, GB], [ga, SH, GB], 'metal', TE);
    cuad([gb, SH, ZG], [gc, PK, ZG], [gc, PK, GB], [gb, SH, GB], 'metal', TE);
    caja(gc - 0.12, gc + 0.12, 22.3, 27.2, ZG - 0.12, ZG, 'ladrillo', BR2);
    for (const t of [-1, 1]) {
      const wc = gc + t * 1.68;
      for (let k = 0; k < 6; k++) {
        const y = Y(k), a = wc - 1.12, b = wc + 1.12;
        ventana('frente', a, b, y + 0.5, y + 2.25, ZG, { vidrio: VI, marco: MA });
        // low railing band across the large panes
        pano('frente', a, b, y + 0.98, y + 1.03, ZG - 0.05, 'metal', MA);
        for (let i = 1; i < 4; i++) {
          const x = a + (b - a) * i / 4;
          pano('frente', x - 0.02, x + 0.02, y + 0.5, y + 1.0, ZG - 0.05, 'metal', MA);
        }
      }
      ventana('frente', wc - 1.12, wc + 1.12, T6 + 0.16, T6 + 2.3, ZG, { vidrio: VI, marco: 0xdededa, nx: 3 });
      // curved balcony
      const n = 8, yb = T6 - 0.4, yt = T6 + 0.12;
      const pt = i => [wc - 1.5 * Math.cos(Math.PI * i / n), ZG - 0.02 - 0.88 * Math.sin(Math.PI * i / n)];
      for (let i = 0; i < n; i++) {
        const p = pt(i), q = pt(i + 1);
        const strip = (y0, y1, m, c) => cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], m, c);
        strip(yb, yt, 'liso', GR);
        strip(yt + 0.8, yt + 0.86, 'metal', 0x4a4643);
        strip(yt + 0.1, yt + 0.13, 'metal', 0x4a4643);
        for (const y of [yb, yt])
          cuad([p[0], y, p[1]], [q[0], y, q[1]], [q[0], y, ZG + 0.05], [p[0], y, ZG + 0.05], 'liso', y === yb ? GR2 : GR);
        for (const f of [0.02, 0.35, 0.68]) {
          const x0 = p[0] + (q[0] - p[0]) * f, z0 = p[1] + (q[1] - p[1]) * f;
          const x1 = p[0] + (q[0] - p[0]) * (f + 0.06), z1 = p[1] + (q[1] - p[1]) * (f + 0.06);
          cuad([x0, yt, z0], [x1, yt, z1], [x1, yt + 0.82, z1], [x0, yt + 0.82, z0], 'metal', 0x4a4643);
        }
      }
      // staggered little square windows: 4, 3, 2
      for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) {
        const x = gc + t * (0.6 + i * 0.62), y = 23.05 + r * 0.8;
        pano('frente', x - 0.23, x + 0.23, y - 0.03, y + 0.43, ZG - 0.015, 'metal', 0x8b8583);
        pano('frente', x - 0.19, x + 0.19, y + 0.01, y + 0.39, ZG - 0.03, 'vidrio', 0x8a99a8);
      }
      // wall lamp
      caja(wc - 0.08, wc + 0.08, 22.5, 22.8, ZG - 0.18, ZG, 'metal', DK);
    }
    // chimney beside the gable
    box(7.3, 8.7, CORE, 25, 5.6, 7, 'ladrillo', BR2);
    box(7.2, 8.8, 25, 25.25, 5.5, 7.1, 'liso', 0x3f3d3b);
    box(17.2, 18.2, CORE, 24.4, 7, 8.2, 'ladrillo', BR2);

    // grey podium wall with planting on top
    box(6.4, 18.3, 0, 3.45, 0.6, Z, 'liso', GR);
    for (let i = 1; i < 6; i++) pan(6.4 + i * 1.98, 6.43 + i * 1.98, 0, 3.4, 0.585, 'liso', GR2);
    box(9.6, 15.4, 3.45, 3.85, 0.8, 1.3, 'liso', 0x4d5a2c);
    box(6.6, 8.3, 3.45, 3.95, 0.9, 1.9, 'liso', 0x5a6a34);
    box(18.3, 19.4, 0, 3.1, 1.2, Z, 'ladrillo', BR);
    win(20.2, 21.2, 1.1, 2.3, Z, { vidrio: 0x4b545c, marco: 0x4a3a32, nx: 3 });

    // ---------- Street-side end wall with its curved bay ----------
    const xs = C + s * 22, cara = s > 0 ? 'der' : 'izq', n = 6;
    const bp = i => [xs + s * (0.02 + 0.46 * Math.sin(Math.PI * i / n)), 4.15 + 2.7 * i / n];
    const ring = (y0, y1, m, c, o) => {
      for (let i = 0; i < n; i++) {
        const p = bp(i), q = bp(i + 1);
        cuad([p[0] + s * o, y0, p[1]], [q[0] + s * o, y0, q[1]], [q[0] + s * o, y1, q[1]], [p[0] + s * o, y1, p[1]], m, c);
      }
    };
    const bars = (y0, y1, c) => {
      for (let i = 1; i < n; i++) {
        const p = bp(i), x = p[0] + s * 0.03;
        cuad([x, y0, p[1] - 0.03], [x, y0, p[1] + 0.03], [x, y1, p[1] + 0.03], [x, y1, p[1] - 0.03], 'metal', c);
      }
    };
    ring(0, 0.8, 'ladrillo', BR, 0);
    ring(0.8, 2.5, 'vidrio', 0x3f474d, 0);
    bars(0.8, 2.5, 0x7a4a34);
    ring(2.5, Y(0) + 0.5, 'ladrillo', BR, 0);
    for (let k = 0; k < 6; k++) {
      const y = Y(k);
      ring(y + 0.5, y + 2.25, 'vidrio', VI, 0);
      ring(y + 0.95, y + 1.0, 'metal', 0x6d7072, 0.02);
      bars(y + 0.5, y + 2.25, 0x6d7072);
      ring(y + 2.25, k < 5 ? Y(k + 1) + 0.5 : T6 + 0.3, 'ladrillo', BR, 0);
    }
    for (let i = 0; i < n; i++) {
      const p = bp(i), q = bp(i + 1), y = T6 + 0.3;
      cuad([p[0], y, p[1]], [q[0], y, q[1]], [xs - s * 0.05, y, q[1]], [xs - s * 0.05, y, p[1]], 'concreto', RF);
    }
    ventana(cara, 5.2, 6.7, T6 + 0.8, T6 + 2.2, xs, { vidrio: VI, marco: MA, nx: 2 });
  }

  // expansion joint, intercom and planter between the garage doors
  pano('frente', C - 0.03, C + 0.03, 3, TOP, Z - 0.02, 'metal', 0x5b3a2c);
  pano('frente', C - 0.16, C + 0.16, 1.3, 1.9, Z - 0.03, 'metal', DK);
  caja(C - 0.55, C + 0.55, 0, 0.75, 1.3, Z, 'ladrillo', BR2);
  caja(C - 0.4, C + 0.4, 0.75, 1.1, 1.45, 2.2, 'liso', 0x4d5a2c);

  // ---------- Rear and courtyard elevations ----------
  const O = { vidrio: VI, marco: MA };
  for (const [a, b] of [[14.5, 29], [44, 58.5]])
    rejilla(a + 0.6, b - 0.6, Y(0), Y(7), 4, 7, (p, q, y0, y1) => {
      ventana('fondo', p + 0.7, q - 0.7, y0 + 0.75, y0 + 2.1, 26.4, O);
    });
  rejilla(29.5, 43.5, Y(0), Y(7), 4, 7, (p, q, y0, y1) => {
    ventana('fondo', p + 0.75, q - 0.75, y0 + 0.75, y0 + 2.1, 14.5, O);
  });
  for (let k = 0; k < 7; k++) {
    const y = Y(k);
    for (const z of [17.2, 22]) {
      ventana('der', z, z + 1.6, y + 0.75, y + 2.1, 29, O);
      ventana('izq', z, z + 1.6, y + 0.75, y + 2.1, 44, O);
    }
    ventana('der', 21.6, 23.4, y + 0.75, y + 2.1, 58.5, O);
  }
  // rear service doors
  pano('fondo', 35.4, 37.6, 0, 2.4, 14.53, 'metal', 0x3a3a3f);
  pano('fondo', 20.8, 22.6, 0, 2.4, 26.43, 'metal', 0x3a3a3f);
  pano('fondo', 50.4, 52.2, 0, 2.4, 26.43, 'metal', 0x3a3a3f);
}
