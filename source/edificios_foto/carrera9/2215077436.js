export const medidas = { ancho: 26.4, fondo: 66.6, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a6a52, BRICK2 = 0x8a5c48, CONC = 0x8f8983, ROOF = 0x77736f, TILE = 0x5f5c5a;
  const GLASS = 0x2d3035, FRAME = 0xa39d95, RED = 0x7a322c, DARK = 0x35302e;

  // Oblique wall from A to B ([x,z]); its outward normal is (dz,-dx)
  function cara(A, B) {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const P = (a, y, o) => [A[0] + ux * a + nx * o, y, A[1] + uz * a + nz * o];
    const rect = (a0, a1, y0, y1, o, m, c) =>
      cuad(P(a0, y0, o), P(a1, y0, o), P(a1, y1, o), P(a0, y1, o), m, c);
    const bar = (a0, a1, y0, y1, o, m, c) => {
      rect(a0, a1, y0, y1, o, m, c);
      cuad(P(a0, y1, 0), P(a1, y1, 0), P(a1, y1, o), P(a0, y1, o), m, c);
      cuad(P(a0, y0, 0), P(a1, y0, 0), P(a1, y0, o), P(a0, y0, o), m, c);
      cuad(P(a0, y0, 0), P(a0, y1, 0), P(a0, y1, o), P(a0, y0, o), m, c);
      cuad(P(a1, y0, 0), P(a1, y1, 0), P(a1, y1, o), P(a1, y0, o), m, c);
    };
    const win = (a0, a1, y0, y1, n, h) => {
      bar(a0 - 0.08, a1 + 0.08, y0 - 0.08, y1 + 0.08, 0.05, 'liso', FRAME);
      rect(a0, a1, y0, y1, 0.07, 'vidrio', GLASS);
      for (let i = 1; i < n; i++) {
        const a = a0 + (a1 - a0) * i / n;
        rect(a - 0.03, a + 0.03, y0, y1, 0.09, 'metal', FRAME);
      }
      if (h) rect(a0, a1, h - 0.03, h + 0.03, 0.09, 'metal', FRAME);
    };
    const arco = (c, r, y0, ys, o, m, col) => {
      const n = 8;
      for (let i = 0; i < n; i++) {
        const t0 = Math.PI * (1 - i / n), t1 = Math.PI * (1 - (i + 1) / n);
        const a0 = c + r * Math.cos(t0), a1 = c + r * Math.cos(t1);
        cuad(P(a0, y0, o), P(a1, y0, o), P(a1, ys + r * Math.sin(t1), o), P(a0, ys + r * Math.sin(t0), o), m, col);
      }
    };
    const circ = (c, y, r, o, m, col) => {
      const g = [165, 135, 105, 75, 45, 15];
      for (let i = 0; i < 5; i++) {
        const t0 = g[i] * Math.PI / 180, t1 = g[i + 1] * Math.PI / 180;
        const a0 = c + r * Math.cos(t0), a1 = c + r * Math.cos(t1);
        const h0 = r * Math.sin(t0), h1 = r * Math.sin(t1);
        cuad(P(a0, y - h0, o), P(a1, y - h1, o), P(a1, y + h1, o), P(a0, y + h0, o), m, col);
      }
    };
    return { L, P, rect, bar, win, arco, circ };
  }
  function muro(A, B, hA, hB, col) {
    cuad([A[0], 0, A[1]], [B[0], 0, B[1]], [B[0], hB, B[1]], [A[0], hA, A[1]], 'ladrillo', col);
  }
  // corrugated tile edge along an eave
  function alero(f, y, o) {
    f.bar(0, f.L, y - 0.12, y, o, 'concreto', ROOF);
    const n = Math.floor(f.L / 0.55), s = f.L / n;
    for (let i = 0; i < n; i++) {
      f.bar(i * s + 0.08, i * s + s * 0.6, y - 0.06, y + 0.09, o + 0.02, 'concreto', TILE);
    }
  }

  // ---------- A: tall front block with arches and round windows ----------
  const P0 = [0.2, 0.64], P1 = [8.34, 9.83], P2 = [5.3, 12.8], P3 = [0.15, 15.35];
  const HA = 9.4, h2 = 8.85, h3 = 8.1;
  muro(P0, P1, HA, HA, BRICK);
  muro(P1, P2, HA, h2, BRICK2);
  muro(P2, P3, h2, h3, BRICK2);
  muro(P3, P0, h3, HA, BRICK2);
  const fa = cara(P0, P1);
  cuad(fa.P(0, HA, 0.28), fa.P(fa.L, HA, 0.28), [P2[0], h2, P2[1]], [P3[0], h3, P3[1]], 'concreto', ROOF);
  alero(fa, HA, 0.26);

  const LA = fa.L, bay = LA / 2;
  fa.bar(0, LA, 0, 0.35, 0.08, 'concreto', CONC);
  fa.bar(0, LA, 3.65, 3.9, 0.12, 'concreto', CONC);
  fa.bar(0, LA, 6.75, 6.95, 0.1, 'concreto', CONC);
  fa.bar(0, LA, 8.95, 9.2, 0.1, 'concreto', CONC);
  for (let b = 0; b <= 2; b++) {
    const a = Math.min(Math.max(b * bay - 0.17, 0), LA - 0.34);
    fa.bar(a, a + 0.34, 0, 9.2, 0.16, 'concreto', CONC);
  }
  for (let b = 0; b < 2; b++) {
    const c = (b + 0.5) * bay;
    fa.circ(c, 7.95, 0.68, 0.04, 'concreto', CONC);
    fa.circ(c, 7.95, 0.52, 0.07, 'vidrio', GLASS);
    fa.rect(c - 0.03, c + 0.03, 7.45, 8.45, 0.09, 'metal', DARK);
    fa.rect(c - 0.5, c + 0.5, 7.92, 7.98, 0.09, 'metal', DARK);
    for (let k = 0; k < 2; k++) {
      const d = c + (k ? 1.15 : -1.15);
      const puerta = b === 1 && k === 1;
      const y0 = puerta ? 4.0 : 4.75;
      fa.arco(d, 0.72, y0 - (puerta ? 0 : 0.1), 5.75, 0.04, 'concreto', 0xa08a76);
      fa.arco(d, 0.57, y0, 5.75, 0.07, puerta ? 'liso' : 'vidrio', puerta ? RED : GLASS);
      if (!puerta) {
        fa.rect(d - 0.025, d + 0.025, y0, 6.3, 0.09, 'metal', FRAME);
        fa.rect(d - 0.56, d + 0.56, 5.72, 5.77, 0.09, 'metal', FRAME);
      }
    }
    // ground floor: wide grilled openings
    fa.win(c - 2.3, c + 2.3, 1.5, 3.3, 8, 2.4);
  }
  // right end wall
  const fs = cara(P1, P2);
  fs.bar(0, 0.3, 0, 9.0, 0.1, 'concreto', CONC);
  fs.bar(0, fs.L, 6.95, 7.15, 0.08, 'concreto', CONC);
  fs.bar(0, fs.L, 3.65, 3.9, 0.08, 'concreto', CONC);
  fs.win(1.4, 2.9, 4.8, 6.2, 2, 0);
  fs.bar(1.5, 2.7, 0, 2.3, 0.06, 'metal', RED);
  // left side
  const fl = cara(P3, P0);
  fl.bar(0, fl.L, 3.65, 3.9, 0.08, 'concreto', CONC);
  for (let i = 0; i < 4; i++) {
    const c = (i + 0.5) * fl.L / 4;
    fl.win(c - 0.8, c + 0.8, 4.8, 6.2, 2, 0);
    fl.win(c - 0.8, c + 0.8, 1.2, 2.8, 2, 0);
  }

  // ---------- B: lower diagonal wing with wide openings ----------
  const Q0 = [5.05, 13.05], Q1 = [19.95, 27.75], Q2 = [22.95, 35.2];
  const Q2b = [19.43, 35.2], Q3 = [19.43, 32.55], Q4 = [0.15, 15.35];
  const HB = 6.9, HK = 6.5;
  muro(Q0, Q1, HB, HB, BRICK);
  muro(Q1, Q2, HB, HK, BRICK2);
  muro(Q2, Q2b, HK, HK, BRICK2);
  muro(Q2b, Q3, HK, HK, BRICK2);
  muro(Q3, Q4, HK, HK, BRICK2);
  muro(Q4, Q0, HK, HB, BRICK2);
  const fb = cara(Q0, Q1);
  cuad(fb.P(0, HB, 0.28), fb.P(fb.L, HB, 0.28), [Q3[0], HK, Q3[1]], [Q4[0], HK, Q4[1]], 'concreto', ROOF);
  cuad([Q1[0], HB, Q1[1]], [Q2[0], HK, Q2[1]], [Q2b[0], HK, Q2b[1]], [Q3[0], HK, Q3[1]], 'concreto', ROOF);
  alero(fb, HB, 0.26);
  const LB = fb.L, nb = 5, sb = LB / nb;
  fb.bar(0, LB, 0, 0.3, 0.08, 'concreto', CONC);
  fb.bar(0, LB, 3.3, 3.55, 0.14, 'concreto', CONC);
  fb.bar(0, LB, 6.5, 6.72, 0.1, 'concreto', CONC);
  for (let i = 0; i <= nb; i++) {
    const a = Math.min(Math.max(i * sb - 0.15, 0), LB - 0.3);
    fb.bar(a, a + 0.3, 0, 6.72, 0.17, 'concreto', CONC);
  }
  for (let i = 0; i < nb; i++) {
    const c = (i + 0.5) * sb, w = i % 2 ? 1.15 : 1.45;
    fb.win(c - w, c + w, 4.55, 6.35, i % 2 ? 2 : 3, 5.8);
    if (i === 1 || i === 3) {
      fb.bar(c - 1.5, c - 0.4, 0, 2.4, 0.06, 'metal', RED);
      fb.win(c + 0.1, c + 1.5, 1.2, 2.8, 2, 0);
    } else {
      fb.win(c - 1.5, c + 1.5, 1.2, 2.8, 4, 0);
    }
  }
  const fr = cara(Q1, Q2);
  fr.bar(0, fr.L, 3.3, 3.55, 0.08, 'concreto', CONC);
  for (let i = 0; i < 2; i++) {
    const c = (i + 0.5) * fr.L / 2;
    fr.win(c - 1.2, c + 1.2, 4.5, 6.1, 3, 0);
    fr.win(c - 1.2, c + 1.2, 1.2, 2.8, 3, 0);
  }
  const ft = cara(Q3, Q4);
  ft.bar(0, ft.L, 3.3, 3.55, 0.08, 'concreto', CONC);
  for (let i = 0; i < 6; i++) {
    const c = (i + 0.5) * ft.L / 6;
    ft.win(c - 1, c + 1, 4.6, 5.9, 2, 0);
    ft.win(c - 1, c + 1, 1.3, 2.7, 2, 0);
  }

  // ---------- C: narrow link to the rear block ----------
  caja(19.43, 22.95, 0, HK, 35.2, 50.5, 'ladrillo', BRICK);
  techo(19.43, 22.95, 35.2, 50.5, HK + 0.02, 'concreto', ROOF);
  caja(22.9, 23.05, 3.3, 3.55, 35.3, 49.2, 'concreto', CONC);
  caja(19.33, 19.48, 3.3, 3.55, 35.3, 50.4, 'concreto', CONC);
  for (let i = 0; i < 4; i++) {
    const c = 37.1 + i * 3.4;
    for (const y of [1.2, 4.5]) {
      ventana('der', c - 1.1, c + 1.1, y, y + 1.6, 22.95, { vidrio: GLASS, marco: FRAME, nx: 3 });
      ventana('izq', c - 1.1, c + 1.1, y, y + 1.6, 19.43, { vidrio: GLASS, marco: FRAME, nx: 3 });
    }
  }

  // ---------- D: rear block with a gabled roof ----------
  const x0 = 0.3, x1 = 26.1, z0 = 50.4, z1 = 62.5, zm = 56.45, HD = 6.6, HR = 8.1;
  caja(x0, x1, 0, HD, z0, z1, 'ladrillo', BRICK);
  cuad([x0 - 0.2, HD, z0 - 0.2], [x1 + 0.2, HD, z0 - 0.2], [x1 + 0.2, HR, zm], [x0 - 0.2, HR, zm], 'concreto', ROOF);
  cuad([x0 - 0.2, HD, z1 + 0.2], [x1 + 0.2, HD, z1 + 0.2], [x1 + 0.2, HR, zm], [x0 - 0.2, HR, zm], 'concreto', ROOF);
  for (const x of [x0, x1]) {
    cuad([x, HD - 0.05, z0], [x, HD - 0.05, zm], [x, HD - 0.05, z1], [x, HR - 0.03, zm], 'ladrillo', BRICK2);
  }
  caja(x0, 19.43, 3.3, 3.55, z0 - 0.1, z0 + 0.1, 'concreto', CONC);
  caja(22.95, x1, 3.3, 3.55, z0 - 0.1, z0 + 0.1, 'concreto', CONC);
  caja(x0, x1, 3.3, 3.55, z1 - 0.1, z1 + 0.1, 'concreto', CONC);
  for (let i = 0; i <= 5; i++) {
    const x = x0 + i * 3.76;
    caja(x, x + 0.3, 0, HD - 0.1, z0 - 0.12, z0 + 0.1, 'concreto', CONC);
  }
  for (let i = 0; i < 5; i++) {
    const c = x0 + 2.03 + i * 3.76;
    ventana('frente', c - 1.3, c + 1.3, 4.4, 6.1, z0, { vidrio: GLASS, marco: FRAME, nx: 3 });
    if (i === 2) {
      caja(c - 0.7, c + 0.7, 0, 2.5, z0 - 0.08, z0 + 0.1, 'metal', RED);
    } else {
      ventana('frente', c - 1.3, c + 1.3, 1.1, 2.8, z0, { vidrio: GLASS, marco: FRAME, nx: 3 });
    }
  }
  for (const y of [1.1, 4.4]) {
    ventana('frente', 23.6, 25.5, y, y + 1.7, z0, { vidrio: GLASS, marco: FRAME, nx: 2 });
    for (let i = 0; i < 7; i++) {
      const c = x0 + (i + 0.5) * (x1 - x0) / 7;
      ventana('fondo', c - 1.1, c + 1.1, y, y + 1.6, z1, { vidrio: GLASS, marco: FRAME, nx: 2 });
    }
    for (let i = 0; i < 3; i++) {
      const c = z0 + (i + 0.5) * (z1 - z0) / 3;
      ventana('izq', c - 1, c + 1, y, y + 1.6, x0, { vidrio: GLASS, marco: FRAME, nx: 2 });
      ventana('der', c - 1, c + 1, y, y + 1.6, x1, { vidrio: GLASS, marco: FRAME, nx: 2 });
    }
  }
}
