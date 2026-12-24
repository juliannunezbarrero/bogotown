export const medidas = { ancho: 26.7, fondo: 26, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const cx = 13.35, S = 3.2, TOP = 15.9, PIER = 16.5, BASE = 1.4;
  const BR = 0xa9674b, BR2 = 0x9c5d44, LED = 0x4a4340, FR = 0xc9cbc8, SOF = 0xd8d5cd;
  const GL = [0x8d9f98, 0x6f7f80, 0x56656a, 0x9fb0b6];

  // Plan outline: 45-degree stepped bays, mirrored about the entrance axis
  const left = [[-13.1,7],[-7.2,1.1],[-6,2.3],[-4.3,0.6],[-3.9,1],[-2.9,0],[-1,1.9],[-1,2.6]];
  const V = [];
  for (let i = 0; i < 8; i++) V.push([cx + left[i][0], S + left[i][1]]);
  for (let i = 7; i >= 0; i--) V.push([cx - left[i][0], S + left[i][1]]);
  V.push([cx + 13.1, 18], [cx + 8, 25.5], [cx - 8, 25.5], [cx - 13.1, 18]);

  function cara(P, Q){
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L: L, at: (t, y, o) => [P[0] + ux * t + uz * o, y, P[1] + uz * t - ux * o] };
  }
  function plano(F, a, b, y0, y1, o, mat, col){
    cuad(F.at(a,y0,o), F.at(b,y0,o), F.at(b,y1,o), F.at(a,y1,o), mat, col);
  }
  function bloque(F, a, b, y0, y1, o0, o1, mat, col){
    plano(F, a, b, y0, y1, o1, mat, col);
    cuad(F.at(a,y1,o0), F.at(b,y1,o0), F.at(b,y1,o1), F.at(a,y1,o1), mat, col);
    cuad(F.at(a,y0,o0), F.at(b,y0,o0), F.at(b,y0,o1), F.at(a,y0,o1), mat, col);
    cuad(F.at(a,y0,o0), F.at(a,y0,o1), F.at(a,y1,o1), F.at(a,y1,o0), mat, col);
    cuad(F.at(b,y0,o0), F.at(b,y0,o1), F.at(b,y1,o1), F.at(b,y1,o0), mat, col);
  }
  function vidriera(F, a, b, y0, y1, divs, col){
    const g0 = a <= 0 ? 0.1 : a, g1 = b >= F.L ? F.L - 0.1 : b;
    plano(F, g0, g1, y0, y1, -0.1, 'vidrio', col);
    bloque(F, g0, g1, y0, y0 + 0.07, -0.1, -0.02, 'metal', FR);
    bloque(F, g0, g1, y1 - 0.07, y1, -0.1, -0.02, 'metal', FR);
    const ds = [0].concat(divs, [1]);
    for (const d of ds) {
      const c = g0 + 0.035 + (g1 - g0 - 0.07) * d;
      bloque(F, c - 0.035, c + 0.035, y0, y1, -0.1, -0.02, 'metal', FR);
    }
  }
  // White diagonal security grille, clipped to the opening
  function reja(F, a, b, y0, y1){
    const m = 1.7, h = y1 - y0, w = b - a, run = h / m, e = 0.013;
    for (let c = -run + 0.15; c < w; c += 0.3) {
      const s0 = Math.max(0, c), s1 = Math.min(w, c + run);
      if (s1 - s0 < 0.04) continue;
      const h0 = (s0 - c) * m, h1 = (s1 - c) * m;
      cuad(F.at(a+s0-e,y0+h0,0), F.at(a+s0+e,y0+h0,0), F.at(a+s1+e,y0+h1,0), F.at(a+s1-e,y0+h1,0), 'metal', 0xe3e3df);
      cuad(F.at(b-s0-e,y0+h0,0.01), F.at(b-s0+e,y0+h0,0.01), F.at(b-s1+e,y0+h1,0.01), F.at(b-s1-e,y0+h1,0.01), 'metal', 0xe3e3df);
    }
  }
  function muro(F, a, b, filas, dibujar){
    if (a > 0) plano(F, 0, a, 0, TOP, 0, 'ladrillo', BR);
    if (b < F.L) plano(F, b, F.L, 0, TOP, 0, 'ladrillo', BR);
    let y = 0;
    for (const f of filas) {
      plano(F, a, b, y, f[0], 0, 'ladrillo', BR);
      if (a > 0) cuad(F.at(a,f[0],0), F.at(a,f[1],0), F.at(a,f[1],-0.1), F.at(a,f[0],-0.1), 'ladrillo', BR2);
      if (b < F.L) cuad(F.at(b,f[0],0), F.at(b,f[1],0), F.at(b,f[1],-0.1), F.at(b,f[0],-0.1), 'ladrillo', BR2);
      dibujar(f);
      bloque(F, -0.06, F.L + 0.06, f[0] - 0.09, f[0], -0.12, 0.08, 'concreto', LED);
      bloque(F, -0.06, F.L + 0.06, f[1], f[1] + 0.07, -0.12, 0.06, 'concreto', LED);
      y = f[1];
    }
    plano(F, a, b, y, TOP, 0, 'ladrillo', BR);
  }

  const PB = [2.3, 3.9, -1];
  const altas = [];
  for (let k = 0; k < 4; k++) altas.push([5.05 + 2.7 * k, 6.55 + 2.7 * k, k]);
  const todas = [PB].concat(altas);
  const C = [];
  for (let i = 0; i < 20; i++) C.push(cara(V[i], V[(i + 1) % 20]));

  // Hidden solid core
  caja(cx - 6.5, cx + 6.5, 0, 15.4, S + 3.4, 24.5, 'ladrillo', BR);

  // Blank brick faces: piers, returns, rear chamfers
  for (const i of [2, 3, 6, 8, 11, 12, 16, 18]) plano(C[i], 0, C[i].L, 0, TOP, 0, 'ladrillo', BR);

  function tramo(i, a, b, filas, divs){
    const F = C[i], bb = b === null ? F.L : b;
    muro(F, a, bb, filas, f => {
      const k = f[2];
      vidriera(F, a, bb, f[0], f[1], divs, k < 0 ? 0xb9beb9 : GL[(k + (i > 8 ? 0 : 3)) % 4]);
      if (k < 0) reja(F, a <= 0 ? 0.1 : a, bb >= F.L ? F.L - 0.1 : bb, f[0], f[1]);
    });
  }
  tramo(0, 1.5, null, altas, [0.48]);
  tramo(1, 0, 1.55, altas, [0.55, 0.78]);
  tramo(4, 0.15, null, todas, [0.35]);
  tramo(5, 0, 2.5, todas, [0.8]);
  tramo(9, 0.2, null, todas, [0.16]);
  tramo(10, 0, 1.26, todas, [0.6, 0.82]);
  tramo(15, 1.4, 6.2, altas, [0.33, 0.66]);
  tramo(17, 1.6, 14.4, todas, [0.17, 0.33, 0.5, 0.67, 0.83]);
  tramo(19, 1.6, 6.4, altas, [0.33, 0.66]);

  // Right bay: corner balconies on alternating floors
  const M = 4.4, abierto = k => k === 1 || k === 3;
  const Fc = C[13], Fl = C[14], bl = 7.7;
  muro(Fc, 0.12, Fc.L, todas, f => {
    if (abierto(f[2])) return;
    vidriera(Fc, 0.12, Fc.L, f[0], f[1], [0.3], f[2] < 0 ? 0xb9beb9 : f[2] === 0 ? 0xb5b8b2 : 0x596468);
    if (f[2] < 0) reja(Fc, 0.12, Fc.L - 0.1, f[0], f[1]);
  });
  muro(Fl, 0, bl, todas, f => {
    const k = f[2];
    if (!abierto(k)) {
      vidriera(Fl, 0, bl, f[0], f[1], [0.3, 0.56, 0.78], k < 0 ? 0xb9beb9 : k === 0 ? 0xb5b8b2 : 0x596468);
      if (k < 0) reja(Fl, 0.1, bl, f[0], f[1]);
      return;
    }
    vidriera(Fl, M, bl, f[0], f[1], [0.5], 0xa3b0b0);
    const s = V[13], c = V[14], mp = Fl.at(M, 0, 0), m = [mp[0], mp[2]];
    const q = [s[0] + m[0] - c[0], s[1] + m[1] - c[1]];
    const yf = f[0] - 0.9, yt = f[1];
    const pt = (p, y) => [p[0], y, p[1]];
    cuad(pt(s,yf), pt(c,yf), pt(m,yf), pt(q,yf), 'concreto', 0x9a8f85);
    cuad(pt(s,yt), pt(c,yt), pt(m,yt), pt(q,yt), 'liso', SOF);
    cuad(pt(q,yf), pt(m,yf), pt(m,yt), pt(q,yt), 'liso', 0xcfc8bd);
    const B = cara(s, q);
    plano(B, 0, B.L, yf, yt, 0, 'vidrio', 0x7f8d8f);
    for (const d of [0.04, 1.4, 2.8, 4.3]) bloque(B, d, d + 0.07, yf, yt, 0, 0.06, 'metal', FR);
    bloque(B, 0, B.L, yt - 0.12, yt, 0, 0.06, 'metal', FR);
  });

  // Recessed entrance
  const E = C[7];
  plano(E, 0, E.L, 0, BASE, 0, 'ladrillo', BR);
  plano(E, 0, E.L, 3.8, TOP, 0, 'ladrillo', BR2);
  plano(E, 0, E.L, BASE, 3.8, -0.08, 'vidrio', 0x25292b);
  for (const d of [0, 0.62, 1.32, 1.93]) bloque(E, d, d + 0.07, BASE, 3.8, -0.08, 0.03, 'metal', 0x3b3532);
  bloque(E, 0, E.L, 3.4, 3.47, -0.08, 0.03, 'metal', 0x3b3532);
  caja(cx - 1, cx + 1, 3.8, 4.05, S + 1.6, S + 2.6, 'concreto', 0x6b5348);

  // Two rows of small dark letters over the ground-floor window
  for (let r = 0; r < 2; r++) for (let j = 0; j < 13; j++) {
    if ((r === 0 && j === 8) || (r === 1 && (j < 1 || j === 4 || j === 8 || j > 11))) continue;
    const a = 0.75 + j * 0.115;
    plano(C[5], a, a + 0.07, 4.5 - r * 0.24, 4.62 - r * 0.24 + (j % 3 === 0 ? 0.03 : 0), 0.025, 'metal', 0x2b2422);
  }
  // Wall lamp on the left pier
  bloque(C[2], 2.0, 2.2, 4.3, 4.45, 0, 0.22, 'metal', 0x252525);

  // Dark coping around the roof edge
  for (let i = 0; i < 20; i++) {
    if (i === 2 || i === 3 || i === 11 || i === 12) continue;
    bloque(C[i], -0.05, C[i].L + 0.05, TOP, TOP + 0.12, -0.2, 0.07, 'concreto', LED);
  }
  // Main roof, in strips from the front outline to the rear outline
  const fr = [];
  for (let i = 0; i < 16; i++) {
    fr.push(V[i]);
    if (i === 0) fr.push([cx - 8, S + 1.9]);
    if (i === 14) fr.push([cx + 8, S + 1.9]);
  }
  const zb = x => { const u = Math.abs(x - cx); return u <= 8 ? 25.5 : 25.5 - (u - 8) * 7.5 / 5.1; };
  for (let i = 0; i < fr.length - 1; i++) {
    const p = fr[i], q = fr[i + 1];
    if (q[0] - p[0] < 0.01) continue;
    cuad([p[0],15.4,p[1]], [q[0],15.4,q[1]], [q[0],15.4,zb(q[0])], [p[0],15.4,zb(p[0])], 'concreto', 0x8b837a);
  }
  // Brick piers rising above the bay parapets
  for (const s of [-1, 1]) {
    const P = [[cx + s*6, S+2.3], [cx + s*4.3, S+0.6], [cx + s*2.7, S+2.2], [cx + s*4.4, S+3.9]];
    for (let i = 0; i < 4; i++) {
      const p = P[i], q = P[(i + 1) % 4];
      cuad([p[0],15.4,p[1]], [q[0],15.4,q[1]], [q[0],PIER,q[1]], [p[0],PIER,p[1]], 'ladrillo', BR);
      cuad([p[0],PIER-0.1,p[1]-0.03], [q[0],PIER-0.1,q[1]-0.03], [q[0],PIER+0.02,q[1]-0.03], [p[0],PIER+0.02,p[1]-0.03], 'concreto', LED);
    }
    cuad([P[0][0],PIER,P[0][1]], [P[1][0],PIER,P[1][1]], [P[2][0],PIER,P[2][1]], [P[3][0],PIER,P[3][1]], 'concreto', 0x6a5b52);
  }

  // Set-back attic with brick volumes and a sloped glass front
  const za = S + 6;
  caja(cx - 7.5, cx + 7, 15.4, 17.8, za, 21, 'ladrillo', BR);
  caja(cx - 7.6, cx + 7.1, 17.8, 17.95, za - 0.1, 21.1, 'concreto', LED);
  caja(cx + 3, cx + 6, 17.9, 18.4, 15, 19, 'ladrillo', BR2);
  ventana('frente', cx - 6.8, cx - 3.4, 16.1, 17.4, za, {vidrio: 0x8d9f98, marco: FR, nx: 3});
  ventana('frente', cx + 3.4, cx + 6.5, 16.1, 17.4, za, {vidrio: 0x8d9f98, marco: FR, nx: 3});
  ventana('izq', za + 1, za + 5, 16.1, 17.4, cx - 7.5, {vidrio: 0x8d9f98, marco: FR, nx: 3});
  ventana('der', za + 1, za + 5, 16.1, 17.4, cx + 7, {vidrio: 0x8d9f98, marco: FR, nx: 3});
  ventana('fondo', cx - 4, cx + 4, 16.1, 17.4, 21, {vidrio: 0x8d9f98, marco: FR, nx: 5});
  const g0 = cx - 2.7, g1 = cx + 2.7, zg = S + 4;
  pano('frente', g0, g1, 15.4, 16.9, zg, 'vidrio', 0xa9bcc2);
  inclinado(g0, g1, 16.9, zg, 17.7, za, 'vidrio', 0xb4c6cb);
  for (const x of [g0, g1]) cuad([x,15.4,zg], [x,15.4,za], [x,17.7,za], [x,16.9,zg], 'vidrio', 0xa9bcc2);
  for (let i = 0; i <= 4; i++) {
    const x = g0 + (g1 - g0 - 0.07) * i / 4;
    caja(x, x + 0.07, 15.4, 16.95, zg - 0.05, zg + 0.03, 'metal', FR);
    inclinado(x, x + 0.07, 16.94, zg - 0.03, 17.74, za, 'metal', FR);
  }
  caja(g0, g1, 16.87, 16.96, zg - 0.06, zg + 0.04, 'metal', FR);

  // Entrance steps, splayed to the left
  for (let i = 0; i < 8; i++) {
    const x0 = cx - 6.3 + i * 0.33, y = 0.175 * (i + 1), z = i * 0.38;
    caja(x0, cx + 2.9, 0, y, z, i === 7 ? S + 2.6 : S + 0.5, 'concreto', 0x5b5452);
    pano('frente', x0, cx + 2.9, y - 0.045, y, z - 0.01, 'concreto', 0x847b76);
  }
  // Brick walls flanking the steps
  const W = cara([cx - 6.45, 0], [cx - 4.05, 3.1]);
  cuad(W.at(0,0,0), W.at(W.L,0,0), W.at(W.L,1.65,0), W.at(0,0.45,0), 'ladrillo', BR);
  cuad(W.at(0,0,0.2), W.at(W.L,0,0.2), W.at(W.L,1.65,0.2), W.at(0,0.45,0.2), 'ladrillo', BR);
  cuad(W.at(0,0.45,0), W.at(W.L,1.65,0), W.at(W.L,1.65,0.2), W.at(0,0.45,0.2), 'ladrillo', BR2);
  for (const x of [cx + 2.9, cx + 3.12]) cuad([x,0,0], [x,0,S+0.6], [x,1.75,S+0.6], [x,0.8,0], 'ladrillo', BR);
  cuad([cx+2.9,0.8,0], [cx+3.12,0.8,0], [cx+3.12,1.75,S+0.6], [cx+2.9,1.75,S+0.6], 'ladrillo', BR2);

  // Planters and raised garden terraces
  caja(cx + 3.12, cx + 13.1, 0, 0.75, 0, 0.22, 'ladrillo', BR);
  caja(cx + 3.12, cx + 13.1, 0, 0.62, 0.22, S + 0.6, 'concreto', 0x55593a);
  caja(cx + 7.4, cx + 13.1, 0, 1.2, S + 0.6, 10.2, 'concreto', 0x4b5536);
  caja(cx - 13.1, cx - 6.45, 0, 0.42, 0, 0.22, 'ladrillo', BR);
  caja(cx - 13.1, cx - 6.3, 0, 0.34, 0.22, S + 0.6, 'concreto', 0x55593a);
  caja(cx - 13.1, cx - 7.2, 0, 1.3, S + 0.4, 10.2, 'concreto', 0x4b5536);
  // White picket fence in front of the left wing
  baranda('frente', cx - 13, cx - 7.3, 1.3, S + 0.55, {alto: 1.5, color: 0xdcdcd8, cada: 0.17});

  // Stair handrail
  const xr = cx - 1.7;
  for (const dx of [0, 0.05]) cuad([xr+dx,1.08,0.15], [xr+dx,2.3,2.8], [xr+dx,2.36,2.8], [xr+dx,1.14,0.15], 'metal', 0xb8babb);
  cuad([xr,1.14,0.15], [xr+0.05,1.14,0.15], [xr+0.05,2.36,2.8], [xr,2.36,2.8], 'metal', 0xb8babb);
  caja(xr, xr + 0.05, 0, 1.12, 0.13, 0.18, 'metal', 0xb8babb);
  caja(xr, xr + 0.05, 0.5, 1.75, 1.47, 1.52, 'metal', 0xb8babb);
  caja(xr, xr + 0.05, 1.3, 2.34, 2.76, 2.81, 'metal', 0xb8babb);
}
