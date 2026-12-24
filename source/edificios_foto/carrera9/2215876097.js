export const medidas = { ancho: 272.0, fondo: 158.5, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a5646, BRICK2 = 0x8c4c3e, CREMA = 0xcdc4b2, PIEDRA = 0xa39581;
  const GRIS = 0xa3a6a7, GRIS2 = 0x92969a, BLANCO = 0xe8eaeb, AZUL = 0x3a78b4, AZULC = 0x6f9fca;
  const VID = 0x4a5a64, OSC = 0x4b4a48, ZOC = 0x85807a;
  const E = 3.1; // eave height

  // bilinear plan: a front-left, b front-right, c back-right, d back-left
  const planta = (a, b, c, d) => (u, v, y) => [
    (1-u)*(1-v)*a[0] + u*(1-v)*b[0] + u*v*c[0] + (1-u)*v*d[0],
    y,
    (1-u)*(1-v)*a[1] + u*(1-v)*b[1] + u*v*c[1] + (1-u)*v*d[1]
  ];

  // oblique facade helper: s along the wall, o outward offset
  const fachada = (a, b) => {
    const dx = b[0]-a[0], dz = b[1]-a[1], L = Math.sqrt(dx*dx + dz*dz);
    const ux = dx/L, uz = dz/L, nx = uz, nz = -ux;
    const p = (s, y, o) => [a[0] + ux*s + nx*o, y, a[1] + uz*s + nz*o];
    const pan = (s0, s1, y0, y1, o, m, c) =>
      cuad(p(s0,y0,o), p(s1,y0,o), p(s1,y1,o), p(s0,y1,o), m, c);
    const bar = (s0, s1, y0, y1, o0, o1, m, c) => {
      pan(s0, s1, y0, y1, o1, m, c);
      cuad(p(s0,y1,o0), p(s1,y1,o0), p(s1,y1,o1), p(s0,y1,o1), m, c);
      cuad(p(s0,y0,o0), p(s1,y0,o0), p(s1,y0,o1), p(s0,y0,o1), m, c);
      cuad(p(s0,y0,o0), p(s0,y0,o1), p(s0,y1,o1), p(s0,y1,o0), m, c);
      cuad(p(s1,y0,o0), p(s1,y0,o1), p(s1,y1,o1), p(s1,y1,o0), m, c);
    };
    const win = (s0, s1, y0, y1, n, marco) => {
      const f = marco === undefined ? BLANCO : marco;
      pan(s0, s1, y0, y1, 0.04, 'liso', f);
      const w = (s1 - s0 - 0.07) / n;
      for (let i = 0; i < n; i++)
        pan(s0 + 0.07 + i*w, s0 + (i+1)*w, y0 + 0.07, y1 - 0.07, 0.08, 'vidrio', VID);
    };
    const puerta = (s0, s1, y1, c) => {
      pan(s0 - 0.08, s1 + 0.08, 0, y1 + 0.08, 0.04, 'liso', CREMA);
      const m = (s0 + s1) / 2;
      pan(s0, m - 0.02, 0, y1, 0.08, 'metal', c);
      pan(m + 0.02, s1, 0, y1, 0.08, 'metal', c);
    };
    return { L, p, pan, bar, win, puerta };
  };

  // roof as strips following a [v, y] profile
  const cubierta = (P, n, prof, color) => {
    for (let i = 0; i < n; i++)
      for (let j = 0; j < prof.length - 1; j++) {
        const [v0, y0] = prof[j], [v1, y1] = prof[j+1];
        cuad(P(i/n,v0,y0), P((i+1)/n,v0,y0), P((i+1)/n,v1,y1), P(i/n,v1,y1), 'metal', color(i, j));
      }
  };
  const hastial = (P, u, prof, m, c) => {
    for (let j = 0; j < prof.length - 1; j++) {
      const [v0, y0] = prof[j], [v1, y1] = prof[j+1];
      cuad(P(u,v0,0), P(u,v1,0), P(u,v1,y1), P(u,v0,y0), m, c);
    }
  };

  // repeated classroom bays
  const aulas = (F, s0, s1, paso, conPuertas) => {
    const n = Math.max(1, Math.round((s1 - s0) / paso)), w = (s1 - s0) / n;
    for (let i = 0; i < n; i++) {
      const a = s0 + i*w;
      F.bar(a - 0.12, a + 0.12, 0, E - 0.2, 0, 0.12, 'concreto', CREMA);
      if (conPuertas && i % 4 === 2) {
        F.puerta(a + 0.5, a + 1.7, 2.2, AZUL);
        if (w > 3) F.win(a + 2.0, a + w - 0.4, 1.3, 2.6, 2);
      } else F.win(a + 0.4, a + w - 0.4, 1.2, 2.6, 4);
    }
  };

  // ------------------------------------------------ 1. street wing
  const A = [0.6, 12.0], M = [37, 5.7], B = [65.8, 0.75], C = [78.7, 25.0], D = [48.4, 38.1], EE = [9.2, 31.7];
  const P1 = planta(A, M, D, EE), P2 = planta(M, B, C, D);
  const R = 5.4, RM = 6.35, VR = 0.55;
  const pf = [[0, E], [0.2, E + 2.3*0.2/VR], [0.38, E + 2.3*0.38/VR], [VR, R]];
  const pb = [[VR, RM], [0.78, 4.7], [1, E]];
  const col1 = (i, j) => {
    if (j === 1 && (i % 7 === 2 || i % 7 === 4)) return BLANCO;
    if (j === 2 && i % 11 === 6) return 0xd3d7d9;
    return i % 2 ? GRIS : GRIS2;
  };
  const col2 = (i, j) => {
    if (i > 21) return i % 2 ? 0xe6e9ea : 0xd9dddf;
    return col1(i + 3, j);
  };
  cubierta(P1, 36, pf, col1);
  cubierta(P1, 36, pb, (i) => i % 2 ? GRIS : GRIS2);
  cubierta(P2, 30, pf, col2);
  cubierta(P2, 30, pb, (i) => i % 2 ? GRIS : GRIS2);

  // long ridge monitor: dark glazing with truss lattice
  [[P1, 14], [P2, 11]].forEach(([P, n]) => {
    const q0 = P(0, VR, 0), q1 = P(1, VR, 0);
    const F = fachada([q0[0], q0[2]], [q1[0], q1[2]]);
    F.pan(0, F.L, R - 0.1, RM, 0, 'liso', OSC);
    F.bar(0, F.L, RM - 0.12, RM + 0.06, 0, 0.25, 'metal', 0x77797a);
    const w = F.L / n;
    for (let i = 0; i < n; i++) {
      const s = i * w;
      F.pan(s + 0.1, s + w - 0.1, R + 0.12, RM - 0.18, 0.04, 'vidrio', 0x5b646a);
      const m = s + w/2;
      cuad(F.p(s, R+0.1, 0.08), F.p(s+0.12, R+0.1, 0.08), F.p(m+0.06, RM-0.15, 0.08), F.p(m-0.06, RM-0.15, 0.08), 'metal', 0x8b7f72);
      cuad(F.p(s+w-0.12, R+0.1, 0.08), F.p(s+w, R+0.1, 0.08), F.p(m+0.06, RM-0.15, 0.08), F.p(m-0.06, RM-0.15, 0.08), 'metal', 0x8b7f72);
    }
  });

  // end walls: brick on the left, blue corrugated metal gable on the right
  hastial(P1, 0, pf, 'ladrillo', BRICK);
  hastial(P1, 0, pb, 'ladrillo', BRICK);
  hastial(P2, 1, pf, 'metal', AZULC);
  hastial(P2, 1, pb, 'metal', AZULC);
  const FD = fachada(B, C);
  FD.pan(0, FD.L, 0, 2.8, 0.05, 'ladrillo', BRICK);
  FD.bar(0, FD.L, 2.8, 2.98, 0, 0.12, 'liso', BLANCO);
  for (let s = 1; s < FD.L - 1; s += 0.9) {
    const v = s / FD.L;
    const h = v < VR ? E + (R - E)*v/VR : (v < 0.78 ? RM - 1.65*(v - VR)/0.23 : 4.7 - 1.6*(v - 0.78)/0.22);
    FD.pan(s, s + 0.1, 2.98, h - 0.05, 0.04, 'metal', 0x5485b3);
  }
  for (let i = 0; i < 6; i++) {
    const s = 1.2 + i * (FD.L - 2) / 6;
    if (i === 3) { FD.pan(s, s + 1.8, 0, 2.3, 0.1, 'metal', AZUL); }
    else {
      FD.bar(s, s + 3.4, 1.15, 1.25, 0.05, 0.18, 'concreto', CREMA);
      FD.pan(s, s + 3.4, 1.25, 2.6, 0.09, 'liso', BLANCO);
      for (let k = 0; k < 4; k++) FD.pan(s + 0.07 + k*0.84, s + 0.8 + k*0.84, 1.32, 2.53, 0.13, 'vidrio', VID);
    }
  }

  // main facade
  const F1 = fachada(A, B);
  F1.pan(0, F1.L, 0, E, 0, 'ladrillo', BRICK);
  F1.bar(0, F1.L, E - 0.42, E - 0.16, 0, 0.14, 'concreto', CREMA);
  F1.bar(0, F1.L, E - 0.14, E + 0.03, 0, 0.55, 'metal', 0x8f9496);
  F1.bar(0, F1.L, 0, 0.22, 0, 0.05, 'concreto', ZOC);
  const NB = 15, wb = F1.L / NB;
  // w strip window, s stone, d stone with blue door, b brick and low window, p blank brick, v high window with vents
  const tipos = ['w', 'w', 's', 's', 'd', 'b', 'p', 'd', 'b', 'p', 'b', 'v', 'v', 'v', 'w'];
  for (let i = 0; i < NB; i++) {
    const s = i * wb, t = tipos[i];
    F1.bar(Math.max(0, s - 0.15), s + 0.15, 0, E - 0.42, 0, 0.16, 'concreto', CREMA);
    if (t === 's' || t === 'd') F1.pan(s + 0.15, s + wb - 0.15, 0, E - 0.42, 0.03, 'ladrillo', PIEDRA);
    if (t === 'w') {
      F1.win(s + 0.4, s + wb - 0.4, 1.35, 2.6, 5);
      F1.bar(s + 0.35, s + wb - 0.35, 1.25, 1.35, 0, 0.14, 'concreto', CREMA);
    } else if (t === 'd') {
      F1.puerta(s + 0.5, s + 2.2, 2.35, AZUL);
      F1.win(s + 2.6, s + wb - 0.35, 1.2, 2.45, 3);
      F1.bar(s + 2.5, s + wb - 0.25, 1.1, 1.2, 0, 0.18, 'concreto', CREMA);
    } else if (t === 'b') {
      F1.win(s + 0.6, s + 2.3, 1.1, 2.5, 2, AZUL);
      F1.pan(s + 2.9, s + wb - 0.4, 0, 2.3, 0.05, 'metal', BRICK2);
    } else if (t === 'v') {
      F1.win(s + 0.15, s + wb - 0.15, 1.75, 2.66, 6);
      F1.bar(s + 0.15, s + wb - 0.15, 1.65, 1.75, 0, 0.13, 'concreto', CREMA);
      F1.win(s + 0.9, s + 1.5, 0.55, 1.1, 1);
      F1.win(s + 2.8, s + 3.4, 0.55, 1.1, 1);
    } else if (t === 's' && i === 3) F1.win(s + 1, s + 3.2, 1.5, 2.45, 3);
  }
  F1.bar(F1.L - 0.3, F1.L, 0, E - 0.42, 0, 0.16, 'concreto', CREMA);

  // light-blue corrugated metal box on the left part
  F1.bar(9.4, 14.6, 0, 4.15, -4.5, 0.6, 'metal', AZULC);
  F1.bar(9.3, 14.7, 4.15, 4.28, -4.6, 0.7, 'metal', 0x4f7ea9);
  for (let i = 0; i < 12; i++) F1.pan(9.6 + i*0.42, 9.7 + i*0.42, 0.1, 4.1, 0.63, 'metal', 0x5485b3);

  // back walls
  [[C, D], [D, EE]].forEach(([a, b]) => {
    const F = fachada(a, b);
    F.pan(0, F.L, 0, E, 0, 'ladrillo', BRICK);
    F.bar(0, F.L, E - 0.14, E + 0.03, 0, 0.35, 'metal', 0x8f9496);
    aulas(F, 0.3, F.L - 0.3, 4.3, true);
  });

  // roof vents with conical caps
  const extractor = (P, u, v, y) => {
    const q = P(u, v, 0), x = q[0], z = q[2], r = 0.5, k = 0.8, t = y + 1.25;
    caja(x - r, x + r, y - 0.4, t, z - r, z + r, 'metal', 0x9b9fa1);
    caja(x - r - 0.08, x + r + 0.08, y + 0.65, y + 0.75, z - r - 0.08, z + r + 0.08, 'metal', 0x7f8385);
    const c = [[x-k, t, z-k], [x+k, t, z-k], [x+k, t, z+k], [x-k, t, z+k]], top = [x, t + 0.4, z];
    for (let i = 0; i < 4; i++) cuad(c[i], c[(i+1)%4], top, top, 'metal', 0xc3c7c9);
    cuad(c[0], c[1], c[2], c[3], 'metal', 0x7f8385);
  };
  extractor(P2, 0.3, 0.33, 4.48);
  extractor(P2, 0.72, 0.4, 4.77);
  extractor(P1, 0.45, 0.36, 4.6);

  // ------------------------------------------------ simple gabled wings
  const nave = (a, b, c, d, r, n) => {
    const P = planta(a, b, c, d), prof = [[0, E], [0.5, r], [1, E]];
    cubierta(P, n, prof, (i) => i % 9 === 4 ? 0xd3d7d9 : (i % 2 ? GRIS : GRIS2));
    hastial(P, 0, prof, 'ladrillo', BRICK);
    hastial(P, 1, prof, 'ladrillo', BRICK);
    [[a, b], [c, d]].forEach(([p, q], k) => {
      const F = fachada(p, q);
      F.pan(0, F.L, 0, E, 0, 'ladrillo', BRICK);
      F.bar(0, F.L, E - 0.14, E + 0.03, 0, 0.35, 'liso', BLANCO);
      aulas(F, 0.4, F.L - 0.4, 4.6, k === 1);
    });
  };
  // 2. left wing, 3. back-left corner hall
  nave([9.0, 110], [2.3, 27.5], [8.3, 31.5], [15.8, 104.9], 4.3, 36);
  nave([9.2, 104.9], [36.4, 103.3], [33.2, 118.4], [10.3, 120.5], 5.4, 18);

  // ------------------------------------------------ paired brick gables with white clerestory
  const HP = 6.1;
  const agua = (P, u0, u1, h0, h1, n) => {
    for (let i = 0; i < n; i++) {
      const a = u0 + (u1-u0)*i/n, b = u0 + (u1-u0)*(i+1)/n;
      const ya = h0 + (h1-h0)*i/n, yb = h0 + (h1-h0)*(i+1)/n;
      cuad(P(a,0,ya), P(b,0,yb), P(b,1,yb), P(a,1,ya), 'metal', i % 2 ? GRIS : GRIS2);
    }
    [0, 1].forEach(v => {
      cuad(P(u0,v,0), P(u1,v,0), P(u1,v,h1), P(u0,v,h0), 'ladrillo', BRICK);
      // white rake trim, set just proud of the wall
      const e = v ? 0.004 : -0.004;
      cuad(P(u0,v+e,h0-0.2), P(u1,v+e,h1-0.2), P(u1,v+e,h1+0.04), P(u0,v+e,h0+0.04), 'liso', CREMA);
    });
  };
  const par = (P, u0, a, b, u1, vc, n) => {
    agua(P, u0, a, E, HP, n);
    agua(P, b, u1, HP, E, n);
    // inner faces of both peaks
    [a, b].forEach(u => cuad(P(u,0,0), P(u,1,0), P(u,1,HP), P(u,0,HP), 'ladrillo', BRICK2));
    // low front bay, clerestory set back, upper roof
    cuad(P(a,0,0), P(b,0,0), P(b,0,E), P(a,0,E), 'ladrillo', BRICK);
    cuad(P(a,0,E), P(b,0,E), P(b,vc,3.7), P(a,vc,3.7), 'metal', BLANCO);
    cuad(P(a,vc,3.7), P(b,vc,3.7), P(b,vc,5.5), P(a,vc,5.5), 'liso', BLANCO);
    cuad(P(a,vc,5.5), P(b,vc,5.5), P(b,1,5.3), P(a,1,5.3), 'metal', GRIS);
    cuad(P(a,1,0), P(b,1,0), P(b,1,5.3), P(a,1,5.3), 'ladrillo', BRICK);
    const q0 = P(a, vc, 0), q1 = P(b, vc, 0);
    const F = fachada([q0[0], q0[2]], [q1[0], q1[2]]);
    const k = Math.max(3, Math.round(F.L / 1.4)), w = (F.L - 0.4) / k;
    for (let i = 0; i < k; i++)
      F.pan(0.2 + i*w + 0.06, 0.2 + (i+1)*w - 0.06, 4.25, 5.15, 0.05, 'vidrio', VID);
    F.bar(0, F.L, 5.4, 5.58, 0, 0.3, 'liso', BLANCO);
  };
  // white sloping canopy with a window strip underneath
  const alero = (F, s0, s1) => {
    cuad(F.p(s0,3.25,0), F.p(s1,3.25,0), F.p(s1,2.8,0.9), F.p(s0,2.8,0.9), 'metal', BLANCO);
    F.pan(s0, s1, 2.62, 2.8, 0.9, 'liso', BLANCO);
    cuad(F.p(s0,2.62,0), F.p(s1,2.62,0), F.p(s1,2.62,0.9), F.p(s0,2.62,0.9), 'liso', 0xd5d6d4);
    [s0, s1].forEach(s => cuad(F.p(s,2.62,0), F.p(s,2.62,0.9), F.p(s,2.8,0.9), F.p(s,3.25,0), 'liso', BLANCO));
    const n = Math.max(1, Math.round((s1 - s0) / 3.4)), w = (s1 - s0) / n;
    for (let i = 0; i < n; i++) {
      const s = s0 + i*w;
      if (i === n - 1) F.puerta(s + 0.5, s + 1.9, 2.2, BLANCO);
      else F.win(s + 0.2, s + w - 0.2, 1.0, 2.5, 4);
      F.bar(s - 0.08, s + 0.08, 0, 2.62, 0, 0.12, 'concreto', CREMA);
    }
  };

  // 4. long rear wing: six repeated pairs
  const a4 = [36.2, 103.3], b4 = [241, 86.6], c4 = [241, 91.4], d4 = [36.2, 110.0];
  const P4 = planta(a4, b4, c4, d4), F4 = fachada(a4, b4), G4 = fachada(c4, d4);
  const NM = 6;
  for (let k = 0; k < NM; k++) {
    const u = k / NM, m = 1 / NM;
    const u0 = u, ua = u + 0.36*m, ub = u + 0.58*m, u1 = u + 0.94*m, u2 = u + m;
    par(P4, u0, ua, ub, u1, 0.4, 8);
    // low flat link between pairs
    cuad(P4(u1,0,E), P4(u2,0,E), P4(u2,1,E), P4(u1,1,E), 'concreto', 0x9a9894);
    [0, 1].forEach(v => cuad(P4(u1,v,0), P4(u2,v,0), P4(u2,v,E), P4(u1,v,E), 'ladrillo', BRICK));
    F4.puerta(u1*F4.L + 0.4, u2*F4.L - 0.3, 2.3, AZUL);
    alero(F4, (u + 0.2*m)*F4.L, (u + 0.76*m)*F4.L);
    // rear windows (s runs from right to left)
    const g0 = (1 - u2)*G4.L, gw = G4.L*m;
    for (let i = 0; i < 7; i++) {
      const s = g0 + (i + 0.15)*gw/7;
      G4.win(s, s + gw/7*0.7, 1.2, 2.6, 3);
    }
  }
  cuad(P4(0,0,0), P4(0,1,0), P4(0,1,E), P4(0,0,E), 'ladrillo', BRICK);
  cuad(P4(1,0,0), P4(1,1,0), P4(1,1,E), P4(1,0,E), 'ladrillo', BRICK);

  // 5. right wing
  const a5 = [233.2, 40.6], b5 = [258.7, 38.7], c5 = [270.9, 96.3], d5 = [240.0, 93.0];
  const P5 = planta(a5, b5, c5, d5);
  par(P5, 0, 0.39, 0.6, 1, 0.08, 10);
  const F5 = fachada(a5, b5);
  alero(F5, F5.L*0.2, F5.L*0.84);
  F5.bar(0, F5.L, 0, 0.2, 0, 0.05, 'concreto', ZOC);
  [[b5, c5], [d5, a5]].forEach(([p, q], k) => {
    const F = fachada(p, q);
    F.pan(0, F.L, 0, E, 0, 'ladrillo', BRICK);
    F.bar(0, F.L, E - 0.16, E + 0.03, 0, 0.4, 'liso', BLANCO);
    // the left side joins the rear wing over its first metres
    aulas(F, k ? 8 : 0.5, F.L - 0.5, 4.4, true);
  });
  const G5 = fachada(c5, d5);
  for (let i = 0; i < 7; i++) {
    const w = (G5.L - 1) / 7, s = 0.5 + i*w;
    G5.win(s + 0.5, s + w - 0.5, 1.2, 2.6, 4);
  }
}
