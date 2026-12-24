export const medidas = { ancho: 17.4, fondo: 58.5, alto: 14.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa56f52, BR2 = 0x9c654a, CON = 0x9c9686, LIP = 0x5f5c55, SOF = 0xb9b5aa;
  const BL = 0xe4e2dc, VI = 0x6f7f88, VO = 0x3f464a, MO = 0x4a423c, NE = 0x24211f;
  const SOFY = 11.9, TOP = 12.6;
  const sill = [2.2, 4.95, 7.7, 10.45], HV = 1.4;

  // cadastral outline (rear corner simplified) and wall footprint set back behind it
  const lot = [[3.1,0],[17.4,2.9],[14.3,7.4],[13,15.5],[15.4,15.8],[13.7,33.8],[17.2,38.8],
    [15.8,53.7],[15.3,58.4],[2.6,58.5],[3.1,37.6],[0.9,37.4],[2.2,18.9],[0,18.6]];
  const B = [[3.916,1.186],[15.824,3.604],[13.5,7],[12.2,16.3],[14.6,16.6],[12.95,34.1],[16.3,39],
    [15,53.8],[14.6,57.8],[3.3,57.8],[3.8,36.8],[1.65,36.6],[2.95,18.1],[1.13,17.9]];
  const N = B.length;

  const q = (a, b, y0, y1, m, c) =>
    cuad([a[0],y0,a[1]], [b[0],y0,b[1]], [b[0],y1,b[1]], [a[0],y1,a[1]], m, c);
  const h = (a, b, c, d, y, m, col) =>
    cuad([a[0],y,a[1]], [b[0],y,b[1]], [c[0],y,c[1]], [d[0],y,d[1]], m, col);
  const lerp = (a, b, t) => [a[0] + (b[0]-a[0])*t, a[1] + (b[1]-a[1])*t];

  // local frame of each wall: s along it, d outwards
  const muro = (i) => {
    const a = B[i], b = B[(i+1) % N];
    const dx = b[0]-a[0], dz = b[1]-a[1], L = Math.sqrt(dx*dx + dz*dz);
    const ux = dx/L, uz = dz/L;
    return { L, p: (s, d) => [a[0] + ux*s + uz*d, a[1] + uz*s - ux*d] };
  };
  const W = B.map((_, i) => muro(i));

  const bloque = (w, s0, s1, y0, y1, d, m, c) => {
    const a = w.p(s0,0), b = w.p(s0,d), e = w.p(s1,d), f = w.p(s1,0);
    q(a, b, y0, y1, m, c); q(b, e, y0, y1, m, c); q(e, f, y0, y1, m, c);
    h(a, b, e, f, y1, m, c); h(a, b, e, f, y0, m, c);
  };
  const win = (w, s0, s1, y0, y1, nx, marco, vid) => {
    bloque(w, s0, s1, y0, y1, 0.06, 'metal', marco);
    const g = 0.07, cw = (s1 - s0 - g) / nx;
    for (let i = 0; i < nx; i++)
      q(w.p(s0 + g + i*cw, 0.085), w.p(s0 + (i+1)*cw, 0.085), y0 + g, y1 - g, 'vidrio', vid);
  };
  const antepecho = (w, s0, s1, k, d) => {
    const y0 = sill[k-1] + HV + 0.02, y1 = sill[k] - 0.02;
    bloque(w, s0, s1, y0 + 0.09, y1 - 0.06, d, 'ladrillo', BR2);
    bloque(w, s0 - 0.04, s1 + 0.04, y0, y0 + 0.09, d + 0.05, 'concreto', BL);
    bloque(w, s0 - 0.03, s1 + 0.03, y1 - 0.06, y1, d + 0.03, 'concreto', 0x77706a);
  };

  // ---------- main mass: closed shell following the outline ----------
  for (let i = 0; i < N; i++) q(B[i], B[(i+1) % N], 0, SOFY, 'ladrillo', BR);

  // ---------- roof slab with deep eaves and bent front edge ----------
  const F = W[0], R = W[1], I = W[13];
  const E = B.map((b, i) => lerp(b, lot[i], 0.94));
  E[0] = [3.07, 0.46]; E[1] = [17.014, 3.285];
  const mid = [10.734, 1.60], bm = F.p(6.8, 0);
  const borde = [E[0], mid].concat(E.slice(1));
  for (let i = 0; i < borde.length; i++) {
    const a = borde[i], b = borde[(i+1) % borde.length];
    q(a, b, SOFY, TOP - 0.16, 'concreto', CON);
    q(a, b, TOP - 0.16, TOP, 'concreto', LIP);
  }
  h(B[0], E[0], mid, bm, SOFY, 'concreto', SOF);
  h(bm, mid, E[1], B[1], SOFY, 'concreto', SOF);
  for (let i = 1; i < N; i++) {
    const j = (i+1) % N;
    h(B[i], E[i], E[j], B[j], SOFY, 'concreto', SOF);
  }
  const RF = 0x7d7a73;
  h(E[0], mid, E[1], lerp(E[0], E[1], 0.5), TOP, 'concreto', RF);
  [[0,1,2,13],[13,2,3,12],[12,3,4,11],[11,4,5,10],[10,5,6,9],[9,6,7,8]].forEach(t =>
    h(E[t[0]], E[t[1]], E[t[2]], E[t[3]], TOP, 'concreto', RF));
  // raised concrete volume on the roof
  caja(5.6, 11.7, TOP - 0.05, 13.9, 17.5, 26.5, 'concreto', 0x8f897a);
  caja(5.45, 11.85, 13.9, 14.1, 17.35, 26.65, 'concreto', LIP);

  // ---------- corner bays: prism around a body corner ----------
  const esc = (P, k) => P.map(p => lerp(P[0], p, k));
  const prisma = (P, y0, y1, m, c) => {
    for (let i = 1; i < 5; i++) q(P[i], P[i+1], y0, y1, m, c);
    [y0, y1].forEach(y => {
      h(P[0], P[1], P[2], P[3], y, m, c);
      h(P[0], P[3], P[4], P[5], y, m, c);
    });
  };
  const parapeto = (P, k) => {
    const y0 = sill[k-1] + HV + 0.02, y1 = sill[k] - 0.02;
    prisma(esc(P, 1.04), y0, y0 + 0.09, 'concreto', BL);
    prisma(P, y0 + 0.09, y1 - 0.06, 'ladrillo', BR2);
    prisma(esc(P, 1.025), y1 - 0.06, y1, 'concreto', 0x77706a);
  };

  // right corner: brick parapets with glazed corner windows
  const PD = [B[1], F.p(10.7,0), F.p(10.95,0.6), [16.83,3.197], R.p(3.2,0.6), R.p(3.2,0)];
  for (let k = 1; k < 4; k++) {
    parapeto(PD, k);
    const y0 = sill[k] - 0.02, y1 = k === 3 ? SOFY : sill[k] + HV + 0.02;
    const mc = k === 3 ? MO : BL;
    const G = esc(PD, 0.93), M = esc(PD, 0.96);
    prisma(G, y0, y1, 'vidrio', k === 3 ? VO : VI);
    prisma(M, y0, y0 + 0.08, 'metal', mc);
    prisma(M, y1 - 0.1, y1, 'metal', mc);
    const poste = (p) => caja(p[0]-0.045, p[0]+0.045, y0, y1, p[1]-0.045, p[1]+0.045, 'metal', mc);
    poste(G[2]); poste(G[3]); poste(G[4]);
    if (k === 3) {
      [0.25, 0.5, 0.75].forEach(t => { poste(lerp(G[2], G[3], t)); poste(lerp(G[3], G[4], t)); });
    } else {
      poste(lerp(G[2], G[3], k === 2 ? 0.52 : 0.38));
      if (k === 1) poste(lerp(G[2], G[3], 0.72));
      poste(lerp(G[3], G[4], 0.5));
    }
  }
  // "for sale" board on the top corner window
  {
    const a = lerp(PD[2], PD[3], 0.4), b = lerp(PD[2], PD[3], 0.66);
    q(a, b, 10.75, 11.45, 'liso', 0xe9dcd8);
    const c = lerp(F.p(10.95,0.615), [16.835,3.18], 0.43), d = lerp(F.p(10.95,0.615), [16.835,3.18], 0.63);
    q(c, d, 11.22, 11.36, 'liso', 0xc0453c);
  }
  win(F, 10.8, 11.95, sill[0] - 0.5, sill[0] + HV, 2, BL, VI);
  win(R, 0.3, 2.9, sill[0] - 0.5, sill[0] + HV, 3, BL, VI);
  for (let k = 0; k < 4; k++) win(R, 3.35, 3.95, sill[k], sill[k] + HV, 1, BL, VI);

  // left corner: wrapping parapets, windows set back on the wall
  const PI = [B[0], I.p(I.L-3.6,0), I.p(I.L-3.6,0.8), [3.23,0.435], F.p(1.65,0.6), F.p(1.65,0)];
  for (let k = 0; k < 4; k++) {
    if (k > 0) parapeto(PI, k);
    win(F, 0.15, 1.4, sill[k], sill[k] + HV - 0.03, 2, BL, VI);
    if (k < 3) win(I, I.L - 3.1, I.L - 0.6, sill[k], sill[k] + HV - 0.03, 3, BL, VI);
  }
  bloque(F, 0.0, 1.55, sill[0] - 0.1, sill[0], 0.14, 'concreto', BL);

  // ---------- main facade: slit windows and central bay ----------
  for (let k = 0; k < 4; k++) {
    const y = sill[k];
    win(F, 5.1, 5.5, y, y + HV - 0.05, 1, k === 1 ? MO : BL, k === 1 ? VO : VI);
    bloque(F, 5.05, 5.55, y - 0.07, y, 0.1, 'concreto', 0x8a837a);
    if (k < 3) bloque(F, 5.05, 5.55, y + HV - 0.05, y + HV + 0.03, 0.1, 'concreto', BL);
    if (k > 0) antepecho(F, 7.15, 8.5, k, 0.55);
    win(F, 7.3, 8.35, y, y + HV - 0.02, 2, k === 3 ? MO : BL, k === 3 ? VO : VI);
  }
  bloque(F, 7.2, 8.45, sill[0] - 0.09, sill[0], 0.14, 'concreto', BL);
  for (let i = 0; i < 5; i++)
    bloque(F, 7.38 + i*0.1, 7.4 + i*0.1, sill[0] + 0.08, sill[0] + HV - 0.1, 0.12, 'metal', 0xd8d6d0);

  // garage gate under the facade
  q(F.p(4.7,0.03), F.p(9.75,0.03), 0, 1.6, 'metal', NE);
  bloque(F, 4.6, 9.85, 1.6, 1.72, 0.12, 'concreto', 0x9d968a);
  for (let i = 0; i <= 30; i++) {
    const s = 4.72 + i*0.165;
    bloque(F, s, s + 0.035, 0, 1.55, 0.07, 'metal', 0x3a3431);
  }
  [4.7, 5.75, 8.65, 9.67].forEach(s => bloque(F, s, s + 0.08, 0, 1.6, 0.1, 'metal', 0x2e2927));
  bloque(F, 4.7, 9.75, 1.36, 1.44, 0.09, 'metal', 0x2e2927);
  bloque(F, 4.7, 9.75, 0.08, 0.16, 0.09, 'metal', 0x2e2927);
  q(F.p(7.0,0.13), F.p(7.45,0.13), 0.9, 1.3, 'liso', 0xe8dfc0);
  q(F.p(7.0,0.15), F.p(7.45,0.15), 1.18, 1.3, 'liso', 0xd9b52e);
  // conduit, lamp and street name plate
  bloque(F, 9.72, 9.77, 1.72, 4.1, 0.06, 'metal', 0x6b6762);
  bloque(F, 6.72, 6.88, 3.35, 3.48, 0.12, 'metal', NE);
  q(F.p(1.75,0.03), F.p(2.4,0.03), 3.05, 3.35, 'liso', 0x2f6b55);

  // ---------- long left side ----------
  const cinta = (w, s0, s1) => {
    const n = Math.max(1, Math.round((s1 - s0) / 2.5)), c = (s1 - s0) / n;
    for (let i = 0; i < n; i++)
      win(w, s0 + i*c + 0.12, s0 + (i+1)*c - 0.12, sill[3], sill[3] + HV, 3, BL, i % 3 === 1 ? VO : VI);
  };
  const cuerpos = (w, lista, d) => lista.forEach(([a, b]) => {
    const m = (a + b) / 2;
    for (let k = 0; k < 3; k++) {
      if (k > 0) antepecho(w, a, b, k, d);
      else bloque(w, a + 0.1, b - 0.1, sill[0] - 0.09, sill[0], 0.14, 'concreto', BL);
      win(w, a + 0.2, m - 0.12, sill[k], sill[k] + HV - 0.02, 2, BL, VI);
      win(w, m + 0.12, b - 0.2, sill[k], sill[k] + HV - 0.02, 2, BL, VI);
    }
  });
  antepecho(I, 0.05, I.L - 3.6, 3, 0.8);
  cinta(I, 0.2, I.L - 0.3);
  cuerpos(I, [[I.L - 10.6, I.L - 7.2], [0.8, 3.9]], 0.55);
  [[11, 0.5], [9, 0.5]].forEach(([i, d]) => {
    const w = W[i];
    antepecho(w, 0.1, w.L - 0.1, 3, d);
    cinta(w, 0.3, w.L - 0.3);
    const l = [];
    for (let s = 1.4; s + 3.2 < w.L; s += 6.4) l.push([s, s + 3.2]);
    cuerpos(w, l, d - 0.05);
  });

  // ---------- right side and back: regular windows ----------
  [2, 4, 5, 6, 8].forEach(i => {
    const w = W[i], n = Math.max(1, Math.floor(w.L / 3.1)), c = w.L / n;
    for (let j = 0; j < n; j++) for (let k = 0; k < 4; k++) {
      const m = (j + 0.5) * c, r = k === 3 ? c/2 - 0.25 : 0.8;
      win(w, m - r, m + r, sill[k], sill[k] + HV, k === 3 ? 3 : 2, BL, VI);
      if (k < 3) bloque(w, m - r - 0.06, m + r + 0.06, sill[k] - 0.09, sill[k], 0.13, 'concreto', BL);
    }
    bloque(w, 0.05, w.L - 0.05, sill[3] - 0.12, sill[3] - 0.02, 0.14, 'concreto', BL);
  });
  // service door at the back
  const T = W[8];
  bloque(T, T.L/2 - 0.55, T.L/2 + 0.55, 0, 2.05, 0.06, 'metal', 0x4b4642);
}
