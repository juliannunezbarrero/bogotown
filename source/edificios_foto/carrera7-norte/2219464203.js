export const medidas = { ancho: 34.6, fondo: 40.2, alto: 23.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb08d70, LAD2 = 0xa58266, GRIS = 0x8d9188, GRISO = 0x70746e, MARCO = 0x2c3034, CUB = 0x8a8780, BARRA = 0x33373a;
  const VID = [0x8fa3ad, 0xb9c3c6, 0x74878f, 0xa7b4b9];
  const vid = (i) => VID[((i % 4) + 4) % 4];
  const B0 = 2.4, H = 2.7, YB = 18.6, PB = 19.5, YA = 21.5, PA = 22.0;
  const P0 = [0.0, 33.8], P1 = [11.0, 40.2], P2 = [17.8, 28.8], P3 = [21.3, 26.8], P4 = [34.6, 26.8],
    P5 = [34.6, 14.0], P6 = [21.3, 14.0], P7 = [17.9, 11.8], P8 = [11.2, 0.4], P9 = [7.7, 0.0],
    P10 = [1.5, 3.5], P11 = [0.1, 6.7], P12 = [6.5, 18.2], P13 = [6.5, 22.3];

  // ---------- helpers for oblique walls (s = along the wall, o = outward offset)
  const W = (A, B) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L, P: (s, y, o) => [A[0] + ux * s + uz * o, y, A[1] + uz * s - ux * o] };
  };
  const q = (w, s0, s1, y0, y1, o, m, c) =>
    cuad(w.P(s0, y0, o), w.P(s1, y0, o), w.P(s1, y1, o), w.P(s0, y1, o), m, c);
  const lado = (w, s, y0, y1, o0, o1, m, c) =>
    cuad(w.P(s, y0, o0), w.P(s, y0, o1), w.P(s, y1, o1), w.P(s, y1, o0), m, c);
  const plano = (w, s0, s1, y, o0, o1, m, c) =>
    cuad(w.P(s0, y, o1), w.P(s1, y, o1), w.P(s1, y, o0), w.P(s0, y, o0), m, c);
  const bx = (w, s0, s1, y0, y1, o0, o1, m, c) => {
    q(w, s0, s1, y0, y1, o1, m, c);
    lado(w, s0, y0, y1, o0, o1, m, c);
    lado(w, s1, y0, y1, o0, o1, m, c);
    plano(w, s0, s1, y1, o0, o1, m, c);
    if (y0 > 0.01) plano(w, s0, s1, y0, o0, o1, m, c);
    if (o0 < 0) q(w, s0, s1, y0, y1, o0, m, c);
  };
  // wall with recessed openings [s0, s1, y0, y1, depth]
  const muro = (w, s0, s1, y0, y1, hs, c) => {
    let s = s0;
    for (const [a, b, ya, yb, pr] of hs) {
      if (a - s > 0.01) q(w, s, a, y0, y1, 0, 'ladrillo', c);
      if (ya - y0 > 0.01) q(w, a, b, y0, ya, 0, 'ladrillo', c);
      if (y1 - yb > 0.01) q(w, a, b, yb, y1, 0, 'ladrillo', c);
      q(w, a, b, ya, yb, -pr, 'ladrillo', LAD2);
      lado(w, a, ya, yb, -pr, 0, 'ladrillo', LAD2);
      lado(w, b, ya, yb, -pr, 0, 'ladrillo', LAD2);
      plano(w, a, b, yb, -pr, 0, 'concreto', GRIS);
      plano(w, a, b, ya, -pr, 0, 'concreto', GRIS);
      s = b;
    }
    if (s1 - s > 0.01) q(w, s, s1, y0, y1, 0, 'ladrillo', c);
  };
  const remate = (w, s0, s1, y) => bx(w, s0, s1, y, y + 0.12, -0.3, 0, 'concreto', 0x9b8f80);
  const win = (w, s0, s1, y0, y1, nx, k, o) => {
    const b = o || 0, g = 0.07;
    q(w, s0, s1, y0, y1, b + 0.03, 'metal', MARCO);
    const an = (s1 - s0 - g) / nx;
    for (let i = 0; i < nx; i++)
      q(w, s0 + g + i * an, s0 + (i + 1) * an, y0 + g, y1 - g, b + 0.055, 'vidrio', vid(k + i));
    if (!o) {
      q(w, s0 - 0.08, s1 + 0.08, y0 - 0.14, y0, 0.07, 'concreto', 0xa3a097);
      plano(w, s0 - 0.08, s1 + 0.08, y0, 0, 0.07, 'concreto', 0xa3a097);
    }
  };
  const rail = (w, s0, s1, y, o, atras) => {
    for (const h of [0.2, 0.42, 0.66]) {
      q(w, s0, s1, y + h, y + h + 0.045, o, 'metal', BARRA);
      lado(w, s0, y + h, y + h + 0.045, atras, o, 'metal', BARRA);
      lado(w, s1, y + h, y + h + 0.045, atras, o, 'metal', BARRA);
    }
    const n = Math.max(2, Math.round((s1 - s0) / 0.8));
    for (let i = 0; i <= n; i++) {
      const s = s0 + (s1 - s0 - 0.04) * i / n;
      q(w, s, s + 0.04, y, y + 0.7, o, 'metal', BARRA);
    }
  };
  // balcony: grey fascia, railing and glazed door at the back of the recess
  const balcon = (w, s0, s1, y, prof, sal, k) => {
    bx(w, s0, s1, y - 0.2, y + 0.32, -prof, sal, 'concreto', GRIS);
    rail(w, s0 + 0.03, s1 - 0.03, y + 0.32, sal - 0.04, 0);
    win(w, s0 + 0.1, s1 - 0.1, y + 0.33, y + 2.3, 2, k, -prof);
  };
  const techoPoli = (a, b, c, d, y, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], 'concreto', col || CUB);

  // ---------- walls
  const wPunta = W(P10, P9), wEsq = W(P9, P8), wAla = W(P8, P7), wCurva = W(P7, P6), wDer = W(P6, P5),
    wMed = W(P5, P4), wFon = W(P4, P3), wFonC = W(P3, P2), wAlaF = W(P2, P1), wPuntaF = W(P1, P0),
    wIzqF = W(P0, P13), wIzqM = W(P13, P12), wIzq = W(P12, P11), wEsqI = W(P11, P10);
  const a3 = wAla.P(9, 0, 0), b3 = wIzq.P(wIzq.L - 9, 0, 0);
  const A = [a3[0], a3[2]], B = [b3[0], b3[2]], sB = wIzq.L - 9;

  // solid cores
  caja(23, 34.4, 0, 18.5, 16, 26.6, 'ladrillo', LAD);
  caja(8, 15, 0, 22.9, 17, 22.5, 'concreto', 0x9a968c);
  caja(5, 10, 21.4, 23.0, 5, 9, 'concreto', 0x9a968c);

  // --- front end of the wing (balconies over the avenue)
  muro(wPunta, 0, wPunta.L, 0, PA, [[1.7, 5.0, 2.3, 21.1, 1.3]], LAD);
  for (let f = 0; f < 7; f++) balcon(wPunta, 1.7, 5.0, B0 + H * f, 1.3, 0.85, f);
  muro(wEsq, 0, wEsq.L, 0, PA, [], LAD);
  muro(wEsqI, 0, wEsqI.L, 0, PA, [], LAD);
  remate(wPunta, 0, wPunta.L, PA);
  remate(wEsq, 0, wEsq.L, PA);
  remate(wEsqI, 0, wEsqI.L, PA);

  // --- wing side towards the garden
  muro(wAla, 0, 9, 0, PA, [[3.8, 6.6, 2.3, 21.1, 1.2]], LAD);
  muro(wAla, 9, wAla.L, 0, PB, [], LAD);
  remate(wAla, 0, 9, PA);
  remate(wAla, 9, wAla.L, PB);
  q(wAla, 0.3, 3.7, 0, 2.15, 0.03, 'concreto', GRISO);
  q(wAla, 6.7, 12.9, 0, 2.15, 0.03, 'concreto', GRISO);
  win(wAla, 9.9, 12.5, 0.8, 1.9, 3, 2);
  q(wAla, 3.9, 6.5, 0, 2.05, 0.03, 'metal', 0x3a3d3e);
  for (let f = 0; f < 7; f++) {
    const y = B0 + H * f;
    win(wAla, 0.9, 2.9, y + 1.4, y + 1.95, 2, f);
    balcon(wAla, 3.8, 6.6, y, 1.2, 0.6, f + 1);
    if (f < 6) {
      win(wAla, 7.4, 8.4, y + 0.75, y + 2.25, 1, f + 2);
      win(wAla, 9.9, 12.7, y + 0.75, y + 2.25, 2, f);
    } else {
      win(wAla, 7.0, 8.8, y + 0.4, y + 2.4, 2, 1);
    }
  }
  rail(wAla, 9.1, 12.9, PB + 0.1, -0.15, -0.3);

  // --- corner balconies with arched top
  muro(wCurva, 0, wCurva.L, 0, YB, [[0.5, wCurva.L - 0.5, 2.3, 18.4, 1.3]], LAD);
  const cw = wCurva.L;
  for (let f = 0; f < 6; f++) balcon(wCurva, 0.5, cw - 0.5, B0 + H * f, 1.3, 0.8, f + 3);
  bx(wCurva, 0, 0.5, 0, 21.7, -3, 0.45, 'ladrillo', LAD);
  bx(wCurva, cw - 0.5, cw, 0, 21.3, -3, 0.45, 'ladrillo', LAD);
  bx(wCurva, 0.5, cw - 0.5, YB - 0.2, YB + 0.32, -1.3, 0.8, 'concreto', GRIS);
  rail(wCurva, 0.53, cw - 0.53, YB + 0.32, 0.76, 0);
  q(wCurva, 0.9, cw - 0.9, 0.2, 2.0, 0.03, 'metal', 0x3a3d3e);
  {
    const n = 8, s0 = 0.5, s1 = cw - 0.5, r = (s1 - s0) / 2, m = (s0 + s1) / 2, yS = 20.0, al = 1.15;
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * (1 - i / n), t1 = Math.PI * (1 - (i + 1) / n);
      const sa = m + r * Math.cos(t0), sb = m + r * Math.cos(t1);
      const ya = yS + al * Math.sin(t0), yb = yS + al * Math.sin(t1);
      cuad(wCurva.P(sa, YB, -0.3), wCurva.P(sb, YB, -0.3), wCurva.P(sb, yb, -0.3), wCurva.P(sa, ya, -0.3), 'vidrio', 0x7e919a);
      cuad(wCurva.P(sa, ya, -0.2), wCurva.P(sb, yb, -0.2), wCurva.P(sb, yb + 0.22, -0.2), wCurva.P(sa, ya + 0.22, -0.2), 'concreto', GRIS);
      cuad(wCurva.P(sa, ya + 0.22, -0.2), wCurva.P(sb, yb + 0.22, -0.2), wCurva.P(sb, yb + 0.22, -3), wCurva.P(sa, ya + 0.22, -3), 'concreto', GRIS);
      cuad(wCurva.P(sa, YB, -3), wCurva.P(sb, YB, -3), wCurva.P(sb, yb + 0.22, -3), wCurva.P(sa, ya + 0.22, -3), 'ladrillo', LAD);
    }
    for (const s of [m - 0.5, m + 0.5]) q(wCurva, s - 0.03, s + 0.03, YB + 0.3, 20.9, -0.27, 'metal', MARCO);
    q(wCurva, s0, s1, 19.95, 20.03, -0.27, 'metal', MARCO);
  }

  // --- right wing, main facade (plane z = 14)
  const X = 21.3, Z = 14.0;
  muro(wDer, 0, wDer.L, 0, PB, [[7.6, 9.5, 5.0, 15.7, 1.2], [9.7, 13.2, 0.5, 5.0, 1.2]], LAD);
  const v = (a, b, y0, y1, k, nx) =>
    ventana('frente', X + a, X + b, y0, y1, Z, { vidrio: vid(k), marco: MARCO, nx: nx || 1, ny: 1 });
  const alf = (a, b, y) => caja(X + a, X + b, y - 0.14, y, Z - 0.09, Z, 'concreto', 0xa3a097);
  for (let f = 0; f < 6; f++) {
    const y = B0 + H * f, a = y + 0.75, b = y + 2.25;
    if (f === 0) {
      pano('frente', X + 0.6, X + 1.3, a, b, Z - 0.03, 'liso', GRIS);
      v(1.3, 3.4, a, b, 1, 2);
      pano('frente', X + 3.4, X + 4.2, a, b, Z - 0.03, 'liso', GRIS);
      alf(0.5, 4.3, a);
      v(5.3, 6.9, a, b, 2);
      alf(5.2, 7.0, a);
    } else if (f === 5) {
      v(0.5, 2.1, a, b, 0);
      pano('frente', X + 2.1, X + 4.0, a, b, Z - 0.03, 'liso', GRIS);
      pano('frente', X + 2.1, X + 4.0, a + 0.72, a + 0.76, Z - 0.05, 'liso', GRISO);
      v(4.0, 5.9, a, b, 2);
      alf(0.4, 6.0, a);
      v(7.9, 8.9, y + 1.2, y + 2.15, 1);
      alf(7.8, 9.0, y + 1.2);
    } else {
      v(0.5, 2.2, a, b, f + 1);
      pano('frente', X + 2.2, X + 3.0, a, b, Z - 0.03, 'liso', GRIS);
      pano('frente', X + 2.2, X + 3.0, a + 0.72, a + 0.76, Z - 0.05, 'liso', GRISO);
      v(3.0, 4.3, a, b, f);
      alf(0.4, 4.4, a);
      v(5.0, 6.3, y + 1.15, y + 2.1, f + 1, 2);
      alf(4.9, 6.4, y + 1.15);
      // recessed balcony
      caja(X + 7.6, X + 9.5, y - 0.2, y + 0.3, Z - 0.4, Z + 1.2, 'concreto', GRIS);
      baranda('frente', X + 7.65, X + 9.45, y + 0.3, Z - 0.35, { alto: 0.75, color: BARRA, cada: 0.16 });
      ventana('frente', X + 7.7, X + 9.4, y + 0.3, y + 2.35, Z + 1.2, { vidrio: vid(f), marco: MARCO, nx: 2, ny: 1 });
    }
    if (f > 0) {
      v(10.4, 12.1, a, b, f + 1);
      alf(10.3, 12.2, a);
    }
  }
  // semi-basement strip
  ventana('frente', X + 0.7, X + 7.3, 0.9, 1.95, Z, { vidrio: 0x74878f, marco: MARCO, nx: 6, ny: 1 });
  alf(0.6, 7.4, 0.9);
  // entrance
  caja(X + 9.5, 34.5, 0, 0.5, 12.7, Z + 1.2, 'concreto', 0xa39c92);
  caja(X + 9.5, 34.5, 0, 0.33, 12.35, 12.7, 'concreto', 0xa39c92);
  caja(X + 9.5, 34.5, 0, 0.16, 12.0, 12.35, 'concreto', 0xa39c92);
  ventana('frente', X + 9.75, X + 13.15, 0.5, 3.2, Z + 1.2, { vidrio: 0x6f8089, marco: 0x1f2224, nx: 4, ny: 1 });
  ventana('frente', X + 9.75, X + 13.15, 3.45, 4.95, Z + 1.2, { vidrio: 0x8fa3ad, marco: 0x1f2224, nx: 4, ny: 2 });
  caja(X + 9.3, 34.5, 3.2, 3.42, 12.7, Z + 1.2, 'metal', 0x26292b);
  for (const x of [X + 9.7, X + 11.4, 34.25]) caja(x, x + 0.1, 0.5, 3.2, 12.85, 12.95, 'metal', 0x26292b);
  // downpipe
  caja(34.36, 34.44, 5.0, PB, Z - 0.08, Z, 'metal', 0x4a4540);
  // roof edge: coping, terrace railing
  remate(wDer, 0, wDer.L, PB);
  baranda('frente', X + 0.6, 34.5, PB + 0.12, Z + 0.15, { alto: 0.7, color: 0x6a7074, vidrio: 0x9fb0b6 });

  // --- party wall on the right
  muro(wMed, 0, wMed.L, 0, PB, [], LAD2);
  remate(wMed, 0.3, wMed.L - 0.3, PB);

  // --- back of the right wing
  muro(wFon, 0, wFon.L, 0, PB, [], LAD);
  remate(wFon, 0, wFon.L, PB);
  for (let f = 0; f < 6; f++) {
    const y = B0 + H * f;
    const cs = [[22.0, 24.6, 2], [25.8, 26.8, 1], [28.2, 30.6, 2], [32.0, 33.6, 1]];
    for (let i = 0; i < cs.length; i++)
      ventana('fondo', cs[i][0], cs[i][1], y + 0.75, y + 2.25, 26.8, { vidrio: vid(f + i), marco: MARCO, nx: cs[i][2], ny: 1 });
  }
  ventana('fondo', 28.4, 30.2, 0, 2.1, 26.8, { vidrio: 0x74878f, marco: MARCO, nx: 2, ny: 1 });

  muro(wFonC, 0, wFonC.L, 0, PB, [], LAD);
  remate(wFonC, 0, wFonC.L, PB);
  muro(wAlaF, 0, wAlaF.L, 0, PB, [], LAD);
  remate(wAlaF, 0, wAlaF.L, PB);
  muro(wPuntaF, 0, wPuntaF.L, 0, PB, [], LAD);
  remate(wPuntaF, 0, wPuntaF.L, PB);
  for (let f = 0; f < 6; f++) {
    const y = B0 + H * f, a = y + 0.75, b = y + 2.25;
    win(wFonC, 0.9, 3.1, a, b, 2, f);
    win(wAlaF, 1.0, 3.6, a, b, 2, f + 1);
    win(wAlaF, 5.0, 5.9, a, b, 1, f);
    win(wAlaF, 7.3, 9.8, a, b, 2, f + 2);
    win(wAlaF, 11.0, 12.2, y + 1.3, y + 1.9, 1, f);
    win(wPuntaF, 2.2, 4.8, a, b, 2, f);
    win(wPuntaF, 7.6, 10.2, a, b, 2, f + 1);
  }

  // --- left side, rear wing (mirrored rhythm of the garden side)
  muro(wIzqF, 0, wIzqF.L, 0, PB, [[4.0, 5.9, 2.3, 18.4, 1.2], [10.9, 12.8, 2.3, 18.4, 1.2]], LAD);
  remate(wIzqF, 0, wIzqF.L, PB);
  for (let f = 0; f < 6; f++) {
    const y = B0 + H * f, a = y + 0.75, b = y + 2.25;
    win(wIzqF, 1.1, 2.7, a, b, 1, f);
    balcon(wIzqF, 4.0, 5.9, y, 1.2, 0.6, f);
    win(wIzqF, 6.5, 7.3, a, b, 1, f + 2);
    win(wIzqF, 8.2, 10.4, a, b, 2, f + 1);
    balcon(wIzqF, 10.9, 12.8, y, 1.2, 0.8, f + 1);
  }
  muro(wIzqM, 0, wIzqM.L, 0, PB, [], LAD);
  remate(wIzqM, 0, wIzqM.L, PB);

  // --- left side, front wing
  muro(wIzq, 0, sB, 0, PB, [], LAD);
  muro(wIzq, sB, wIzq.L, 0, PA, [], LAD);
  remate(wIzq, 0, sB, PB);
  remate(wIzq, sB, wIzq.L, PA);
  for (let f = 0; f < 7; f++) {
    const y = B0 + H * f, a = y + 0.75, b = y + 2.25;
    if (f < 6) {
      win(wIzqM, 1.0, 3.1, a, b, 2, f);
      win(wIzq, 0.9, 3.4, a, b, 2, f + 1);
    }
    win(wIzq, 5.0, 5.9, a, b, 1, f);
    win(wIzq, 7.2, 9.6, a, b, 2, f + 3);
  }

  // ---------- roofs
  techoPoli(P8, A, B, P11, YA);
  techoPoli(P8, P11, P10, P9, YA);
  const wAB = W(A, B);
  q(wAB, 0, wAB.L, YB, PA, 0, 'ladrillo', LAD);
  remate(wAB, 0.3, wAB.L - 0.3, PA);
  win(wAB, 2.0, 4.6, YB + 0.2, YB + 2.3, 2, 0);
  win(wAB, 7.0, 9.6, YB + 0.2, YB + 2.3, 2, 1);
  techoPoli(A, P7, P12, B, YB);
  techoPoli(P7, P2, P13, P12, YB);
  techoPoli(P13, P0, P1, P2, YB);
  techoPoli(P7, P6, P3, P2, YB);
  techoPoli(P6, P5, P4, P3, YB);

  // set-back penthouses
  caja(24.5, 34.5, 18.5, 21.2, 17.2, 24.8, 'liso', 0x868b85);
  caja(24.2, 34.55, 21.2, 21.4, 16.8, 25.1, 'concreto', GRISO);
  for (let i = 0; i < 4; i++) {
    const x = 25.0 + i * 2.35;
    ventana('frente', x, x + 1.9, 18.8, 20.9, 17.2, { vidrio: vid(i), marco: MARCO, nx: 2, ny: 1 });
    ventana('fondo', x, x + 1.9, 19.2, 20.9, 24.8, { vidrio: vid(i + 1), marco: MARCO, nx: 2, ny: 1 });
  }
  const Q = [[3.5, 32.5], [8, 23.5], [15.5, 27], [10, 36.2]];
  for (let i = 0; i < 4; i++) {
    const w = W(Q[i], Q[(i + 1) % 4]);
    q(w, 0, w.L, YB, 21.3, 0, 'ladrillo', LAD);
    remate(w, 0, w.L, 21.3);
    win(w, 1.0, 3.2, YB + 0.3, YB + 2.3, 2, i);
    win(w, w.L - 3.2, w.L - 1.0, YB + 0.3, YB + 2.3, 2, i + 1);
  }
  techoPoli(Q[0], Q[1], Q[2], Q[3], 21.3);
}
