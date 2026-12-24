export const medidas = { ancho: 15.5, fondo: 15.5, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2a2728, BANDA = 0x252121, ORO = 0xc9a77c, BLANCO = 0xeeecea;
  const VID = 0x2b4653, VID2 = 0x3f7484, PIEDRA = 0xa39b92, MARCO = 0x1b1d20;

  // Oblique wall frame: A = left end, B = right end, seen from outside
  function muro(A, B) {
    const ex = B[0] - A[0], ez = B[1] - A[1], L = Math.sqrt(ex * ex + ez * ez);
    const dx = ex / L, dz = ez / L;
    return { L: L, P: (s, y, o) => [A[0] + dx * s + dz * o, y, A[1] + dz * s - dx * o] };
  }
  function q(w, s0, s1, y0, y1, o, m, c) {
    cuad(w.P(s0, y0, o), w.P(s1, y0, o), w.P(s1, y1, o), w.P(s0, y1, o), m, c);
  }
  function bloque(w, s0, s1, y0, y1, o0, o1, m, c) {
    q(w, s0, s1, y0, y1, o1, m, c);
    cuad(w.P(s0, y0, o0), w.P(s0, y0, o1), w.P(s0, y1, o1), w.P(s0, y1, o0), m, c);
    cuad(w.P(s1, y0, o1), w.P(s1, y0, o0), w.P(s1, y1, o0), w.P(s1, y1, o1), m, c);
    cuad(w.P(s0, y1, o1), w.P(s1, y1, o1), w.P(s1, y1, o0), w.P(s0, y1, o0), m, c);
    cuad(w.P(s0, y0, o0), w.P(s1, y0, o0), w.P(s1, y0, o1), w.P(s0, y0, o1), m, c);
  }
  function vidrios(w, cortes, y0, y1, c) {
    for (let i = 0; i < cortes.length - 1; i++) q(w, cortes[i], cortes[i + 1], y0, y1, 0.03, 'vidrio', c);
    for (let i = 0; i < cortes.length; i++) {
      const a = Math.max(0, cortes[i] - 0.03), b = Math.min(w.L, cortes[i] + 0.03);
      q(w, a, b, y0, y1, 0.06, 'metal', MARCO);
    }
  }
  function ventReja(w, s0, s1, y0, y1) {
    bloque(w, s0 - 0.06, s1 + 0.06, y0 - 0.06, y1 + 0.06, 0, 0.03, 'metal', 0x17181b);
    q(w, s0, s1, y0, y1, 0.05, 'vidrio', 0x222c38);
    const n = Math.max(3, Math.round((s1 - s0) / 0.17));
    for (let i = 0; i <= n; i++) {
      const s = s0 + (s1 - s0) * i / n;
      q(w, s - 0.012, s + 0.012, y0, y1, 0.08, 'metal', 0x101114);
    }
    for (let j = 1; j < 3; j++) {
      const y = y0 + (y1 - y0) * j / 3;
      q(w, s0, s1, y - 0.012, y + 0.012, 0.085, 'metal', 0x101114);
    }
  }

  // Stroke lettering, needed because the facades are oblique
  const F = {
    A: '0003142320 0222', B: '00041423122100 0212', C: '24040020', D: '00041423211000',
    E: '24040020 0212', G: '240400202212', H: '0004 2024 0222', I: '1014', K: '0004 240220',
    L: '040020', M: '0004122420', N: '00042024', O: '0004242000', P: '0004242202',
    Q: '0004242000 1120', R: '0004242202 0220', S: '240402222000', T: '0424 1410',
    U: '04002024', V: '041024', W: '0400122024', Y: '041224 1210', Z: '04240020',
    'Í': '1013 1425', 'Ñ': '00032023 0525',
    '0': '0004242000', '1': '1014', '2': '042422020020', '3': '04242000 0222',
    '4': '040222 2420', '5': '240402222000', '6': '240400202202', '7': '042410',
    '8': '0004242000 0222', '9': '220204242000'
  };
  function texto(w, str, s0, W, y0, h, t, o, c, incl) {
    const cel = W / str.length, lw = cel * 0.68, k = incl || 0;
    for (let i = 0; i < str.length; i++) {
      const g = F[str[i]];
      if (!g) continue;
      const tr = g.split(' ');
      for (let r = 0; r < tr.length; r++) {
        const p = tr[r];
        for (let j = 0; j + 3 < p.length; j += 2) {
          const ya = +p[j + 1] / 4 * h, yb = +p[j + 3] / 4 * h;
          let xa = s0 + i * cel + cel * 0.16 + (+p[j]) / 2 * lw + ya * k;
          let xb = s0 + i * cel + cel * 0.16 + (+p[j + 2]) / 2 * lw + yb * k;
          let ux = xb - xa, uy = yb - ya;
          const l = Math.sqrt(ux * ux + uy * uy);
          ux = ux / l * t / 2; uy = uy / l * t / 2;
          xa -= ux; xb += ux;
          const a = y0 + ya - uy, b = y0 + yb + uy;
          cuad(w.P(xa + uy, a - ux, o), w.P(xb + uy, b - ux, o),
               w.P(xb - uy, b + ux, o), w.P(xa - uy, a + ux, o), 'liso', c);
        }
      }
    }
  }
  function disco(w, s, y, r, o, c, m) {
    const N = 12;
    for (let i = 0; i < N; i += 2) {
      const f = (k) => w.P(s + r * Math.cos(k * 2 * Math.PI / N), y + r * Math.sin(k * 2 * Math.PI / N), o);
      cuad(w.P(s, y, o), f(i), f(i + 1), f(i + 2), m || 'liso', c);
    }
  }

  // ---------- Outlines ----------
  const U = [[1.5, 15.4], [0.65, 9.05], [3.0, 6.35], [9.6, 1.85], [14.7, 0.3], [15.4, 15.4]];
  const C = [[1.3, 15.4], [0.45, 9.0], [2.92, 6.15], [9.52, 1.65], [14.78, 0.05]];
  const G = [[1.6, 15.4], [0.85, 9.1], [3.1, 6.6], [9.7, 2.1], [14.7, 0.55]];
  const Y1 = 3.15, YR = 8.95, YT = 9.2;
  const pt = (p, y) => [p[0], y, p[1]];

  // ---------- Massing ----------
  caja(3.3, 14.5, 0, 8.9, 6.9, 15.3, 'concreto', 0x77736e);
  caja(1.75, 3.3, 0, 8.9, 9.4, 15.3, 'concreto', 0x77736e);
  const wu = [], wc = [], wg = [];
  for (let i = 0; i < 4; i++) {
    wu.push(muro(U[i], U[i + 1]));
    wc.push(muro(C[i], C[i + 1]));
    wg.push(muro(G[i], G[i + 1]));
    q(wu[i], 0, wu[i].L, Y1, YT, 0, 'liso', BANDA);
    q(wg[i], 0, wg[i].L, 0, Y1, 0, 'concreto', i === 0 ? 0x8f8a84 : PIEDRA);
    cuad(pt(U[i], Y1), pt(U[i + 1], Y1), pt(G[i + 1], Y1), pt(G[i], Y1), 'metal', 0x7d6a58);
    // Projecting crown fascia
    q(wc[i], 0, wc[i].L, 8.35, YT, 0, 'liso', NEGRO);
    cuad(pt(C[i], 8.35), pt(C[i + 1], 8.35), pt(U[i + 1], 8.35), pt(U[i], 8.35), 'liso', 0x1d1b1c);
    cuad(pt(C[i], YT), pt(C[i + 1], YT), pt(U[i + 1], YT), pt(U[i], YT), 'metal', 0x6a686a);
    q(wc[i], 0, wc[i].L, 9.14, 9.2, 0.015, 'metal', 0x77757a);
    q(wc[i], 0, wc[i].L, 8.35, 8.4, 0.015, 'metal', 0x555358);
  }
  // Fascia end caps
  cuad(pt(C[4], 8.35), pt(U[4], 8.35), pt(U[4], YT), pt(C[4], YT), 'liso', NEGRO);
  cuad(pt(C[0], 8.35), pt(U[0], 8.35), pt(U[0], YT), pt(C[0], YT), 'liso', NEGRO);
  // Party wall and back
  cuad(pt(U[4], 0), pt(U[5], 0), pt(U[5], YT), pt(U[4], YT), 'concreto', 0x6d6964);
  pano('fondo', 1.5, 15.4, 0, YT, 15.4, 'concreto', 0x9b958c);
  rejilla(3, 14.4, 3.7, 8.5, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.55, a1 - 0.55, y0 + 0.4, y1 - 0.5, 15.4, { vidrio: 0x34464f, marco: 0x55575a, nx: 2, saliente: 0.05 });
  }, { margenX: 0.1, margenY: 0.1 });
  // Roof
  cuad(pt(U[0], YR), pt(U[1], YR), pt(U[2], YR), pt(U[5], YR), 'concreto', 0x7f7c77);
  cuad(pt(U[2], YR), pt(U[3], YR), pt(U[4], YR), pt(U[5], YR), 'concreto', 0x7f7c77);
  caja(8.3, 13.8, 8.9, 9.95, 5.2, 11, 'liso', 0xb9b8b4);
  caja(8.1, 14, 9.95, 10.08, 5, 11.2, 'metal', 0x8d9092);
  for (let i = 0; i < 4; i++)
    ventana('frente', 8.6 + i * 1.3, 9.6 + i * 1.3, 9.3, 9.8, 5.2, { vidrio: 0x3b4a52, marco: 0x4a4c50 });
  caja(4.5, 6, 8.9, 9.6, 11.5, 13, 'concreto', 0x8c8881);

  // Slatted trim under the overhang
  for (let i = 1; i < 4; i++)
    for (let k = 0; k < 3; k++)
      q(wu[i], 0, wu[i].L, 3.16 + k * 0.05, 3.185 + k * 0.05, 0.13, 'metal', 0xa08c78);

  // ---------- Left facade ----------
  const A = wu[0], B = wu[1], D = wu[2], E = wu[3];
  const cl = [];
  for (let i = 0; i <= 5; i++) cl.push(A.L * i / 5);
  vidrios(A, cl, 6.65, 8.35, VID);
  vidrios(A, cl, 4.0, 5.8, VID);
  bloque(A, 0, A.L, 5.8, 6.65, 0, 0.1, 'liso', 0x2c2220);
  bloque(A, 0, A.L, Y1, 4.0, 0, 0.1, 'liso', BANDA);
  texto(wc[0], 'TALLER DE PASTELERÍA', 0.5, 5.4, 8.53, 0.42, 0.075, 0.025, BLANCO);
  texto(A, 'CURSOS DE PANADERÍA Y', 0.3, 2.9, 6.1, 0.24, 0.03, 0.115, ORO, 0.25);
  texto(A, 'PASTELERÍA PARA NIÑOS Y ADULTOS', 3.2, 2.9, 6.1, 0.24, 0.03, 0.115, ORO, 0.25);
  texto(A, 'INSUMOS Y TODO', 4.0, 1.7, 3.68, 0.13, 0.02, 0.115, ORO, 0.25);
  texto(A, 'EN PASTELERÍA', 4.1, 1.5, 3.42, 0.13, 0.02, 0.115, ORO, 0.25);

  // ---------- Corner facade ----------
  const m = B.L * 0.52;
  bloque(B, 0.05, m, 6.0, 8.33, 0, 0.09, 'liso', 0x3c4038);
  // Poster: the two bakers
  disco(B, 0.85, 7.85, 0.19, 0.105, 0xc59a7c);
  cuad(B.P(0.2, 7.0, 0.1), B.P(1.15, 6.85, 0.1), B.P(1.2, 7.55, 0.1), B.P(0.45, 7.7, 0.1), 'liso', 0xd9d3c4);
  q(B, 0.55, 0.95, 6.6, 7.4, 0.105, 'liso', 0x23231f);
  disco(B, 1.3, 7.35, 0.16, 0.12, 0xcaa184);
  q(B, 1.0, 1.65, 6.7, 7.17, 0.11, 'liso', 0xe4dfd2);
  q(B, 1.15, 1.5, 6.5, 7.0, 0.115, 'liso', 0x23231f);
  texto(B, '350 238 6539', 0.9, 0.9, 6.12, 0.12, 0.022, 0.105, BLANCO);
  vidrios(B, [m, m + (B.L - m) / 2, B.L], 6.0, 8.35, 0x2f4a4e);
  bloque(B, 0, B.L, 5.6, 6.0, 0, 0.14, 'liso', NEGRO);
  texto(B, 'TODO PARA LOS AMANTES DEL ARTE DULCE', 0.3, 3.0, 5.73, 0.14, 0.02, 0.155, ORO, 0.25);
  vidrios(B, [0, m / 2, m], 4.65, 5.6, 0x202c33);
  bloque(B, 0.03, m, 4.02, 4.65, 0, 0.08, 'liso', 0xd4d5d6);
  bloque(B, 0, m, Y1, 4.02, 0, 0.1, 'liso', BANDA);
  texto(B, 'DULCE ALELI', 0.12, 0.7, 3.55, 0.17, 0.025, 0.115, BLANCO, 0.2);
  disco(B, 1.02, 3.68, 0.12, 0.115, 0xe8e6e2);
  texto(B, 'PASTRY', 1.25, 0.5, 3.55, 0.16, 0.022, 0.115, BLANCO, 0.2);
  vidrios(B, [m, m + (B.L - m) / 2, B.L], 4.65, 5.6, 0x202c33);
  q(B, m, B.L, Y1, 4.65, 0.03, 'vidrio', 0x8fa5a4);
  bloque(B, m - 0.04, m + 0.04, Y1, 8.35, 0, 0.12, 'metal', MARCO);
  bloque(B, m, B.L, 4.61, 4.69, 0, 0.09, 'metal', MARCO);
  texto(wc[1], 'VICTOR', 0.2, 1.15, 8.65, 0.25, 0.035, 0.025, ORO);
  texto(wc[1], 'ARAQUE', 2.2, 1.25, 8.65, 0.25, 0.035, 0.025, ORO);
  disco(wc[1], 1.75, 8.78, 0.31, 0.02, 0xb58a4e);
  texto(wc[1], 'VA', 1.53, 0.44, 8.65, 0.27, 0.035, 0.03, NEGRO);

  // ---------- Right facade, first stretch ----------
  vidrios(D, [0, 1.1, 3.4, 5.65, D.L], 6.65, 8.35, VID);
  vidrios(D, [0, 1.1, 3.4], 4.0, 5.8, VID2);
  bloque(D, 0, D.L, 5.8, 6.65, 0, 0.09, 'liso', BANDA);
  bloque(D, 0, D.L, Y1, 4.0, 0, 0.09, 'liso', BANDA);
  bloque(D, 3.4, D.L, 4.0, 5.88, 0, 0.12, 'liso', 0xead9da);
  q(D, 3.4, D.L, 4.0, 4.5, 0.125, 'liso', 0xdfbfc2);
  texto(D, 'DULCE', 3.75, 1.85, 4.55, 0.62, 0.1, 0.14, 0x6d3540, 0.18);
  texto(D, 'ALELI', 5.75, 1.8, 4.65, 0.72, 0.1, 0.14, 0x6d3540, 0.18);
  texto(D, 'DESDE 2011', 6.3, 1.3, 4.28, 0.15, 0.025, 0.14, 0x8a5a60);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 4, c = Math.cos(a) * 0.17, s = Math.sin(a) * 0.17;
    cuad(D.P(4.6 - c - s * 0.12, 5.6 - s + c * 0.12, 0.14), D.P(4.6 - c + s * 0.12, 5.6 - s - c * 0.12, 0.14),
         D.P(4.6 + c + s * 0.12, 5.6 + s - c * 0.12, 0.14), D.P(4.6 + c - s * 0.12, 5.6 + s + c * 0.12, 0.14), 'liso', 0xc4557e);
  }
  cuad(D.P(3.65, 5.25, 0.14), D.P(5.3, 5.36, 0.14), D.P(5.45, 5.52, 0.14), D.P(3.7, 5.32, 0.14), 'liso', 0xb5737c);
  q(D, 5.63, 5.67, 4.0, 5.88, 0.145, 'metal', 0x6a5a5c);
  texto(D, 'PASTAS  CHOCOLATERIA  EVENTOS', 0.9, 5.0, 6.4, 0.14, 0.022, 0.105, ORO, 0.25);
  texto(D, 'CUBIOS  PANADERIA ARTESANAL', 1.2, 4.7, 6.15, 0.14, 0.022, 0.105, ORO, 0.25);
  texto(D, 'PANADERIA COLOMBIANA  ENTREMET', 0.9, 4.9, 5.9, 0.14, 0.022, 0.105, ORO, 0.25);
  texto(D, 'CONTACTANOS', 4.3, 2.0, 3.68, 0.2, 0.03, 0.105, ORO, 0.25);
  texto(D, 'TALLER DE PASTELERIA VICTOR ARAQUE', 3.6, 2.4, 3.46, 0.09, 0.015, 0.105, BLANCO);
  texto(D, 'MA BAKER AND CHEF', 6.3, 1.4, 3.46, 0.1, 0.016, 0.105, BLANCO);
  texto(D, 'DULCE ALELI', 2.1, 0.8, 3.5, 0.13, 0.02, 0.105, BLANCO, 0.2);
  texto(wc[2], 'TALLER DE PASTELERÍA', 0.3, 7.4, 8.52, 0.45, 0.08, 0.025, BLANCO);

  // ---------- Right facade, second stretch ----------
  const ce = [0, E.L / 3, E.L * 2 / 3, E.L];
  vidrios(E, ce, 6.65, 8.35, VID);
  vidrios(E, ce, 3.7, 5.8, VID);
  q(E, 0, E.L, 3.32, 3.7, 0.04, 'vidrio', 0x6fb0c0);
  bloque(E, 0, E.L, 5.8, 6.65, 0, 0.09, 'liso', BANDA);
  q(E, 0, E.L, 5.8, 5.84, 0.1, 'liso', 0x7a3530);
  texto(E, 'INFORMACION AL', 0.5, 2.3, 6.3, 0.18, 0.026, 0.105, ORO, 0.25);
  texto(E, 'TALLERDEPASTELERIAVICTORARAQUE', 0.3, 4.4, 5.98, 0.18, 0.026, 0.105, ORO, 0.25);
  // Glass fixing studs
  for (let i = 0; i < 4; i++) {
    const s = [1.1, 3.4, 5.65, 7.9][i];
    q(D, s - 0.05, s + 0.05, 5.76, 5.86, 0.15, 'metal', 0xc9cbcc);
    q(D, s - 0.05, s + 0.05, 3.32, 3.42, 0.11, 'metal', 0xc9cbcc);
  }

  // ---------- Ground floor: stone cladding joints ----------
  for (let i = 1; i < 4; i++) {
    const w = wg[i];
    for (let y = 0.5; y < 3.1; y += 0.5) q(w, 0, w.L, y, y + 0.015, 0.008, 'liso', 0x827b74);
    for (let s = 0.8; s < w.L; s += 0.8) q(w, s, s + 0.015, 0, Y1, 0.008, 'liso', 0x827b74);
    q(w, 0, w.L, 0, 0.12, 0.015, 'concreto', 0x7d766e);
  }
  // Corner
  const g1 = wg[1], g2 = wg[2], g3 = wg[3];
  ventReja(g1, 0.15, 0.8, 1.8, 3.0);
  ventReja(g1, 2.55, 3.2, 1.8, 3.0);
  q(g1, 0.95, 2.4, 1.85, 2.85, 0.015, 'liso', 0xc98a6c);
  texto(g1, 'SCOK', 1.0, 1.35, 2.0, 0.65, 0.17, 0.025, 0xe3d3ca);
  texto(g1, 'SKUNK', 0.2, 2.4, 0.55, 0.85, 0.27, 0.02, 0x1d1d1f);
  texto(g1, 'SKUNK', 0.2, 2.4, 0.55, 0.85, 0.14, 0.03, 0xb9bcbe);
  q(g1, 2.68, 3.28, 0.45, 1.15, 0.035, 'liso', 0x2f62b8);
  disco(g1, 2.98, 1.3, 0.3, 0.04, 0x3a72cc);
  disco(g1, 2.98, 1.15, 0.12, 0.05, 0x1b2a50);
  // Right stretch
  ventReja(g2, 0.7, 1.7, 1.65, 3.0);
  ventReja(g2, 3.0, 4.05, 1.65, 3.0);
  bloque(g2, 0.1, 1.45, 2.25, 3.1, 0, 0.14, 'liso', 0xe9e6e2);
  q(g2, 0.12, 1.43, 2.68, 3.08, 0.15, 'liso', 0xc93a33);
  texto(g2, 'SE VENDE', 0.18, 1.2, 2.77, 0.23, 0.045, 0.16, 0xffffff);
  texto(g2, '3142715094', 0.15, 1.25, 2.35, 0.23, 0.04, 0.16, 0x1a1a1a);
  texto(g2, 'COOZ', 0.8, 3.1, 0.45, 0.95, 0.36, 0.02, 0x1d1d1f);
  texto(g2, 'COOZ', 0.8, 3.1, 0.45, 0.95, 0.2, 0.03, 0xc3c6c8);
  texto(g2, 'RUMAYALA', 1.2, 2.2, 1.43, 0.17, 0.03, 0.035, 0x6d3a38);
  // Hostal sign box
  bloque(g2, 2.55, 3.25, 2.4, 3.05, 0, 0.3, 'liso', 0xe6e4df);
  disco(g2, 2.9, 2.72, 0.28, 0.31, 0xc4452f);
  texto(g2, 'HOSTAL', 2.66, 0.48, 2.68, 0.12, 0.022, 0.32, BLANCO);
  texto(g2, 'LUKAS', 2.74, 0.32, 2.54, 0.08, 0.016, 0.32, BLANCO);
  // White door with oval glass
  bloque(g2, 4.3, 5.35, 0, 2.2, 0, 0.1, 'liso', 0xdedfe0);
  q(g2, 4.4, 5.25, 0.06, 2.1, 0.11, 'liso', 0xf4f4f3);
  cuad(g2.P(4.82, 0.95, 0.12), g2.P(5.0, 1.4, 0.12), g2.P(4.82, 1.85, 0.12), g2.P(4.64, 1.4, 0.12), 'vidrio', 0x4a4430);
  for (let k = 0; k < 2; k++) {
    const d = k ? 1 : -1;
    cuad(g2.P(4.82, 0.88, 0.125), g2.P(4.82 + d * 0.22, 1.4, 0.125), g2.P(4.82 + d * 0.17, 1.4, 0.125), g2.P(4.82, 0.98, 0.125), 'metal', 0x8d7638);
    cuad(g2.P(4.82, 1.92, 0.125), g2.P(4.82 + d * 0.22, 1.4, 0.125), g2.P(4.82 + d * 0.17, 1.4, 0.125), g2.P(4.82, 1.82, 0.125), 'metal', 0x8d7638);
  }
  q(g2, 4.66, 4.98, 0.6, 0.72, 0.12, 'metal', 0x8d7638);
  q(g2, 4.36, 4.56, 1.75, 2.05, 0.12, 'liso', 0xd2683f);
  // Posters, meter cabinet
  q(g2, 4.4, 5.55, 2.35, 2.8, 0.015, 'liso', 0x7fb2cc);
  texto(g2, 'AAA', 4.45, 1.05, 2.42, 0.3, 0.05, 0.025, 0x2f5c78);
  bloque(g2, 6.2, 6.85, 0.5, 2.25, 0, 0.12, 'metal', 0x2b2a28);
  for (let j = 0; j < 4; j++) {
    q(g2, 6.27, 6.78, 0.57 + j * 0.42, 0.93 + j * 0.42, 0.13, 'liso', 0x8f8f86);
    q(g2, 6.42, 6.63, 0.65 + j * 0.42, 0.85 + j * 0.42, 0.14, 'vidrio', 0x30363a);
  }
  q(g2, 7.2, 7.65, 2.3, 2.8, 0.015, 'liso', 0xa9c9cd);
  disco(g2, 7.42, 2.58, 0.11, 0.025, 0x34474c);
  texto(g2, 'SKUMAR', 6.98, 0.9, 1.5, 0.22, 0.025, 0.02, 0x1f1f20, 0.2);
  texto(g2, 'CREW', 7.05, 0.7, 1.8, 0.22, 0.025, 0.02, 0x1f1f20, 0.2);
  q(g2, 7.1, 7.6, 0.7, 1.2, 0.015, 'liso', 0xb08a63);
  // Black entrance door, Calle 26 #31-09
  bloque(g3, 0.25, 1.6, 0, 3.05, 0, 0.09, 'metal', 0x151515);
  q(g3, 0.38, 1.47, 2.3, 2.95, 0.1, 'vidrio', 0x20262a);
  for (let i = 1; i < 6; i++) q(g3, 0.38 + i * 0.18, 0.4 + i * 0.18, 2.3, 2.95, 0.115, 'metal', 0x0e0e0e);
  q(g3, 0.38, 1.47, 0.05, 2.18, 0.1, 'liso', 0x222122);
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 3; j++)
      q(g3, 0.48 + i * 0.5, 0.87 + i * 0.5, 0.18 + j * 0.66, 0.68 + j * 0.66, 0.11, 'liso', 0x2f2e2f);
  q(g3, 0.68, 1.16, 1.42, 1.54, 0.125, 'liso', 0xe6e4de);
  q(g3, 0.68, 1.16, 0.8, 0.92, 0.125, 'liso', 0xe6e4de);
  q(g3, 0.4, 0.45, 0.95, 1.25, 0.13, 'metal', 0xc4c6c8);
  bloque(g3, 0.75, 1.15, 2.45, 2.75, 0.09, 0.13, 'liso', 0x2b6257);
  texto(g3, 'CALLE 26', 0.78, 0.35, 2.63, 0.07, 0.013, 0.14, BLANCO);
  texto(g3, '31 09', 0.82, 0.27, 2.51, 0.07, 0.013, 0.14, BLANCO);
  // Dark roller shutter in the remaining bay
  bloque(g3, 2.1, 4.8, 0, 2.7, 0, 0.06, 'metal', 0x2b2c2e);
  for (let j = 0; j < 12; j++) q(g3, 2.18, 4.72, 0.08 + j * 0.21, 0.24 + j * 0.21, 0.075, 'metal', 0x4b4d50);

  // ---------- Low black and gold annex on the left side ----------
  const L0 = [0.12, 15.4], L1 = [0.5, 9.08], la = muro(L0, L1), HL = 2.6;
  q(la, 0, la.L, 0, HL, 0, 'liso', 0x1c1b1b);
  cuad(pt(L1, 0), pt(G[1], 0), pt(G[1], 3.0), pt(L1, HL), 'liso', 0x1c1b1b);
  cuad(pt(L0, 0), pt(G[0], 0), pt(G[0], 3.0), pt(L0, HL), 'concreto', 0x9b958c);
  cuad(pt(L0, HL), pt(L1, HL), pt(G[1], 3.0), pt(G[0], 3.0), 'metal', 0xb9bab8);
  bloque(la, 0, la.L, 2.36, HL, 0, 0.06, 'metal', 0xc9c8c2);
  q(la, 0, la.L, 2.28, 2.36, 0.04, 'metal', 0x4a4a48);
  const pan = [[0.15, 0.95], [1.1, 1.75], [1.95, 2.9], [4.45, 5.1], [5.3, 6.2]];
  for (let k = 0; k < pan.length; k++) {
    const a = pan[k][0], b = pan[k][1], n = b - a > 0.7 ? 4 : 3;
    q(la, a, b, 0.12, 2.22, 0.015, 'liso', 0x2a2720);
    for (let i = 0; i < n; i++)
      for (let j = 0; j < 9; j++) {
        const s = a + (b - a) * i / n, y = 0.15 + j * 0.23;
        q(la, s + 0.025, s + (b - a) / n - 0.025, y + 0.03, y + 0.2, 0.03, 'liso', 0xa58d4f);
      }
  }
  bloque(la, 3.1, 4.3, 0, 2.2, 0, 0.04, 'metal', 0x111112);
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 2; j++)
      q(la, 3.18 + i * 0.56, 3.66 + i * 0.56, 0.15 + j * 1.0, 1.0 + j * 1.0, 0.05, 'metal', 0x232325);
  q(la, 4.68, 4.98, 1.2, 1.65, 0.05, 'liso', 0xd9688f);
}
