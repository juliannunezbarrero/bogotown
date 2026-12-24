export const medidas = { ancho: 65.2, fondo: 24.9, alto: 47.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const HORM = 0xb3aca0, HORM2 = 0xa39c90, OSC = 0x393b3e, BANDA = 0xbfc3c3, MONT = 0x4a5258;
  const Y0 = 9.5, HP = 3.6, NP = 10, YT = Y0 + HP * NP; // 10 office storeys over a double-height base

  // real outline, slightly rotated with respect to the street axis
  const lote = [[0,3.6],[65.2,0],[65.2,24.9],[35.4,24.8],[35.4,15.8],[22.4,15.6],[22.3,21.6],[0.4,22.9]];
  const N = lote.length;
  const normal = (P, Q) => {
    const dx = Q[0]-P[0], dz = Q[1]-P[1], l = Math.sqrt(dx*dx+dz*dz);
    return [dz/l, -dx/l];
  };
  const meter = (pol, d) => pol.map((v, i) => {
    const a = normal(pol[(i+N-1)%N], v), b = normal(v, pol[(i+1)%N]);
    const det = a[0]*b[1] - a[1]*b[0];
    return [v[0] + d*(a[1]-b[1])/det, v[1] + d*(b[0]-a[0])/det];
  });
  const muro = (pol, i) => {
    const P = pol[i], Q = pol[(i+1)%N], n = normal(P, Q);
    const dx = Q[0]-P[0], dz = Q[1]-P[1], l = Math.sqrt(dx*dx+dz*dz);
    return { l, pt: (s, y, d) => [P[0]+dx/l*s+n[0]*d, y, P[1]+dz/l*s+n[1]*d] };
  };
  const plano = (w, s0, s1, y0, y1, d, m, c) =>
    cuad(w.pt(s0,y0,d), w.pt(s1,y0,d), w.pt(s1,y1,d), w.pt(s0,y1,d), m, c);
  const franja = (w, s0, s1, y0, y1, d, m, c) => { // horizontal projecting strip
    plano(w, s0, s1, y0, y1, d, m, c);
    cuad(w.pt(s0,y1,0), w.pt(s1,y1,0), w.pt(s1,y1,d), w.pt(s0,y1,d), m, c);
    cuad(w.pt(s0,y0,0), w.pt(s1,y0,0), w.pt(s1,y0,d), w.pt(s0,y0,d), m, c);
  };
  const montante = (w, s, a, y0, y1, d, m, c) => { // vertical projecting mullion
    plano(w, s-a/2, s+a/2, y0, y1, d, m, c);
    cuad(w.pt(s-a/2,y0,0), w.pt(s-a/2,y0,d), w.pt(s-a/2,y1,d), w.pt(s-a/2,y1,0), m, c);
    cuad(w.pt(s+a/2,y0,0), w.pt(s+a/2,y0,d), w.pt(s+a/2,y1,d), w.pt(s+a/2,y1,0), m, c);
  };

  const U = meter(lote, 0.15);  // glass prism
  const G = meter(lote, 2.2);   // recessed shopfronts

  // structural core
  caja(3.5, 61.5, 0, 45, 6, 13, 'concreto', HORM2);

  // ---------- glass prism ----------
  const azules = [0x607a8c, 0x688294, 0x5a7386, 0x647f8f];
  const verdes = [0x587072, 0x627a7c, 0x526a6e, 0x5d7678];
  for (let i = 0; i < N; i++) {
    const w = muro(U, i), n = Math.max(2, Math.round(w.l / 1.63)), a = w.l / n;
    const ciego = i === 4;
    for (let k = 0; k < NP; k++) {
      const y = Y0 + k * HP, yb = y + HP - 0.42;
      if (ciego) {
        plano(w, 0, w.l, y, y + HP, 0, 'concreto', HORM2);
        plano(w, w.l*0.38, w.l*0.62, y + 0.9, y + 2.7, 0.03, 'vidrio', azules[0]);
      } else {
        const pal = k < 2 ? verdes : azules;
        for (let j = 0; j < n; j++)
          plano(w, j*a, (j+1)*a, y, yb, 0, 'vidrio', pal[(j*7 + k*5 + j*k) % 4]);
        // pale diagonal braces read behind the glass
        if (w.l > 18) {
          const m = 2 * Math.round(w.l / 8.15), h = w.l / m;
          const f0 = (k % 4) / 2, f1 = f0 + (yb - y) / HP / 2;
          const tri = f => f <= 1 ? f : 2 - f;
          const e = 0.27;
          for (let q = 0; q < m; q++) {
            const pos = f => {
              const t = tri(f);
              return q % 2 === 0 ? (q + 1 - t) * h : (q + t) * h;
            };
            const s0 = Math.min(w.l - e, Math.max(e, pos(f0)));
            const s1 = Math.min(w.l - e, Math.max(e, pos(f1)));
            cuad(w.pt(s0-e,y,0.03), w.pt(s0+e,y,0.03), w.pt(s1+e,yb,0.03), w.pt(s1-e,yb,0.03),
              'vidrio', 0x93a7ae);
          }
        }
      }
      franja(w, 0, w.l, yb, y + HP, 0.07, 'metal', BANDA);
      plano(w, 0, w.l, yb, yb + 0.09, 0.08, 'metal', OSC);
    }
    if (!ciego) for (let j = 0; j <= n; j++)
      montante(w, j*a, 0.06, Y0, YT, 0.09, 'metal', MONT);

    // edge of the transfer slab: dark trim over concrete beam
    franja(w, 0, w.l, 9.15, Y0, 0.1, 'metal', OSC);
    plano(w, 0, w.l, 8.75, 9.15, 0, 'concreto', HORM);
    // tapered concrete soffit up to the recessed glass
    const g0 = G[i], g1 = G[(i+1)%N];
    cuad(w.pt(0,8.75,0), w.pt(w.l,8.75,0), [g1[0],8.4,g1[1]], [g0[0],8.4,g0[1]], 'concreto', HORM);

    // parapet coping
    franja(w, 0, w.l, YT, YT + 0.15, 0.1, 'metal', 0x8b9296);
    cuad(w.pt(0,YT+0.15,0), w.pt(w.l,YT+0.15,0), w.pt(w.l,YT+0.15,-0.3), w.pt(0,YT+0.15,-0.3), 'metal', 0x8b9296);
    plano(w, 0.2, w.l - 0.2, YT - 0.35, YT + 0.15, -0.3, 'liso', 0x9a9c9a);
  }

  // ---------- roof ----------
  const zU = x => U[0][1] + (x - U[0][0]) * (U[1][1] - U[0][1]) / (U[1][0] - U[0][0]);
  const yr = YT - 0.3, v = p => [p[0], yr, p[1]];
  const M1 = [U[5][0], zU(U[5][0])], M2 = [U[4][0], zU(U[4][0])];
  cuad(v(U[0]), v(M1), v(U[6]), v(U[7]), 'concreto', 0x8f8f8b);
  cuad(v(M1), v(M2), v(U[4]), v(U[5]), 'concreto', 0x8f8f8b);
  cuad(v(M2), v(U[1]), v(U[2]), v(U[3]), 'concreto', 0x8f8f8b);
  caja(23.5, 34.5, 45, 47.3, 7, 13, 'concreto', 0x9b9994);
  techo(23.4, 34.6, 6.9, 13.1, 47.35, 'liso', 0x7f817f);
  for (let k = 0; k < 4; k++) caja(41 + k*4, 43.6 + k*4, 45, 46.6, 9, 11.4, 'metal', 0x9aa0a2);

  // ---------- recessed double-height base ----------
  for (let i = 0; i < N; i++) {
    const w = muro(G, i), n = Math.max(2, Math.round(w.l / 2.03)), a = w.l / n;
    if (i >= 3 && i <= 5) {
      plano(w, 0, w.l, 0, 8.4, 0, 'concreto', HORM2);
      plano(w, w.l*0.3, w.l*0.7, 5.2, 7.8, 0.03, 'vidrio', 0x46555c);
      plano(w, w.l*0.35, w.l*0.65, 0.05, 2.6, 0.03, 'metal', 0x55595b);
      continue;
    }
    for (let j = 0; j < n; j++) {
      const s0 = j*a, s1 = s0 + a;
      plano(w, s0, s1, 0.15, 3.65, 0, 'vidrio', [0x3b484e, 0x445258, 0x364349][(j*2+i) % 3]);
      plano(w, s0, s1, 5.05, 7.35, 0, 'vidrio', [0x424f57, 0x4b5a62, 0x3d4a52][(j+i) % 3]);
      plano(w, s0, s1, 7.35, 8.4, 0, 'vidrio', 0x718087);
    }
    plano(w, 0, w.l, 3.65, 4.2, 0, 'vidrio', 0xb9c9c4);
    franja(w, 0, w.l, 0, 0.15, 0.06, 'metal', OSC);
    franja(w, 0, w.l, 4.2, 5.05, 0.12, 'metal', OSC);
    franja(w, 0, w.l, 7.3, 7.38, 0.06, 'metal', 0x2f3234);
    plano(w, 0, w.l, 1.05, 1.17, 0.02, 'liso', 0x8b989c);
    for (let j = 0; j <= n; j++) montante(w, j*a, 0.08, 0, 8.4, 0.08, 'metal', 0x2f3234);
  }

  // ---------- V-shaped concrete columns ----------
  const pierna = (w, sb, st) => {
    const b = 0.6, t = 0.8, y = 8.7, de = -0.3, di = -1.5;
    const B = [w.pt(sb-b,0,de), w.pt(sb+b,0,de), w.pt(sb+b,0,di), w.pt(sb-b,0,di)];
    const T = [w.pt(st-t,y,de), w.pt(st+t,y,de), w.pt(st+t,y,di), w.pt(st-t,y,di)];
    for (let q = 0; q < 4; q++) {
      const r = (q+1) % 4;
      cuad(B[q], B[r], T[r], T[q], 'concreto', q % 2 ? HORM2 : HORM);
    }
  };
  const vanos = [[0,4],[1,2],[2,2],[6,2],[7,2]];
  for (const [i, nb] of vanos) {
    const w = muro(U, i), L = w.l / nb, o = L * 0.25;
    for (let k = 0; k <= nb; k++) {
      const c = k * L;
      if (k > 0) pierna(w, k === nb ? c - 1 : c - 0.5, c - o);
      if (k < nb) pierna(w, k === 0 ? 1 : c + 0.5, c + o);
    }
  }

  // ---------- shopfronts, entrances and signs ----------
  const zG = x => G[0][1] + (x - G[0][0]) * (G[1][1] - G[0][1]) / (G[1][0] - G[0][0]);
  const letrero = (a, b, y0, y1, texto, fondo, tinta) => {
    const p = zG(b) - 0.2;
    caja(a, b, y0, y1, p, zG(a) + 0.1, 'liso', fondo);
    aviso('frente', a, b, y0, y1, p - 0.02, texto, { fondo, tinta });
  };
  letrero(5.6, 12, 4.22, 5.03, 'Banco de Bogotá', OSC, 0xf2f2f0);
  letrero(9.6, 11.8, 3.6, 4.1, 'AVAL', 0x4a5357, 0xffffff);
  letrero(5.2, 8.4, 2.7, 3.3, 'Autoservicio', 0x1c2c5c, 0xffffff);
  letrero(21.6, 28, 4.22, 5.03, 'Banco de Bogotá', OSC, 0xf2f2f0);
  letrero(25.6, 27.8, 3.6, 4.1, 'AVAL', 0x4a5357, 0xffffff);
  letrero(36, 41, 4.22, 5.03, 'Bancolombia', OSC, 0xf2f2f0);
  letrero(54.2, 59.2, 4.22, 5.03, 'Bancolombia', OSC, 0xf2f2f0);
  letrero(35, 37, 1.3, 2.5, 'Sucursal Bancolombia', 0xe0b52c, 0x3a3420);

  const f = muro(G, 0), x0 = G[0][0];
  // timber panel beside the third V
  plano(f, 50.2 - x0, 54 - x0, 0, 3.5, 0.1, 'liso', 0xa8683a);
  for (let k = 1; k < 9; k++)
    plano(f, 50.2 - x0, 54 - x0, k*0.39, k*0.39 + 0.035, 0.115, 'liso', 0x6e4022);
  // ATM panels
  for (let k = 0; k < 3; k++) {
    const s = 5.4 - x0 + k * 1.05;
    plano(f, s, s + 0.8, 0.2, 2.2, 0.1, 'liso', 0x24407c);
    plano(f, s + 0.15, s + 0.65, 1.1, 1.7, 0.12, 'vidrio', 0xa9bccb);
  }
  // glazed double doors
  for (const xd of [10.2, 24.5, 39.6, 57.2]) {
    const s = xd - x0;
    plano(f, s, s + 1.9, 0.02, 2.5, 0.1, 'vidrio', 0x55666d);
    franja(f, s - 0.08, s + 1.98, 2.5, 2.62, 0.16, 'metal', 0x25282a);
    for (const t of [0, 0.95, 1.9]) montante(f, s + t, 0.08, 0, 2.5, 0.15, 'metal', 0x25282a);
    for (const t of [0.8, 1.1]) plano(f, s + t - 0.02, s + t + 0.02, 0.8, 1.7, 0.16, 'metal', 0xd0d4d5);
  }
}
