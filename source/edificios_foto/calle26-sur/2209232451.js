export const medidas = { ancho: 131.4, fondo: 73.1, alto: 45.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LIGHT = 0xc4beb5, DARK = 0x756e69, JAMB = 0x2b2c2f, GLASS = 0x8d9ca2, GLASS2 = 0xb2bec1;
  const BASE = 0x35282b, RED = 0x40211f, ROOF = 0x8b8a86, FRAME = 0x24282b;
  // outline, walking left to right as seen from outside
  const OUT = [[35.6,8],[77.8,0],[80.8,15.6],[81.9,50.7],[90.8,48.7],[130.7,47.5],[131.4,72.3],
    [105.2,73.1],[105.1,70.8],[55.5,72.4],[54.3,32.7],[50.5,33.5],[20.6,65.3],[0,45.9]];
  const normal = (a, b) => {
    const L = Math.hypot(b[0]-a[0], b[1]-a[1]);
    return [(b[1]-a[1])/L, -(b[0]-a[0])/L];
  };
  // moves every edge inward by its own distance
  const inset = (poly, dist) => poly.map((v, i) => {
    const n = poly.length, pi = (i+n-1)%n;
    const n1 = normal(poly[pi], v), n2 = normal(v, poly[(i+1)%n]);
    const d1 = dist(pi), d2 = dist(i);
    const det = n1[0]*n2[1] - n1[1]*n2[0];
    return [v[0] - (d1*n2[1]-d2*n1[1])/det, v[1] - (n1[0]*d2-n2[0]*d1)/det];
  });
  const frames = poly => poly.map((a, i) => {
    const b = poly[(i+1)%poly.length];
    const len = Math.hypot(b[0]-a[0], b[1]-a[1]);
    return { a, len, u: [(b[0]-a[0])/len, (b[1]-a[1])/len], n: normal(a, b) };
  });
  const pt = (f, s, y, d) => [f.a[0]+f.u[0]*s+f.n[0]*d, y, f.a[1]+f.u[1]*s+f.n[1]*d];
  const q = (f, s0, s1, y0, y1, d, m, c) =>
    cuad(pt(f,s0,y0,d), pt(f,s1,y0,d), pt(f,s1,y1,d), pt(f,s0,y1,d), m, c);
  const jamb = (f, s, y0, y1, d0, d1, c) =>
    cuad(pt(f,s,y0,d0), pt(f,s,y0,d1), pt(f,s,y1,d1), pt(f,s,y1,d0), 'liso', c);
  const shelf = (f, s0, s1, y, d0, d1, c) =>
    cuad(pt(f,s0,y,d0), pt(f,s1,y,d0), pt(f,s1,y,d1), pt(f,s0,y,d1), 'liso', c);
  const fill = (p, y, m, c) => {
    const v = k => [p[k][0], y, p[k][1]];
    [[0,11,12,13],[0,1,2,10],[2,3,9,10],[3,4,8,9],[4,5,6,8]].forEach(k =>
      cuad(v(k[0]), v(k[1]), v(k[2]), v(k[3]), m, c));
    [[0,10,11],[6,7,8]].forEach(k => {
      const a = v(k[0]), b = v(k[1]), e = v(k[2]);
      cuad(a, b, e, [(a[0]+e[0])/2, y, (a[2]+e[2])/2], m, c);
    });
  };

  const T = inset(OUT, () => 0.3), W = frames(T);
  const E = inset(OUT, () => 0.1), B = frames(E);
  const H = inset(OUT, i => i === 0 ? 2.0 : i === 13 ? 4.5 : 1.0), F = frames(H);

  // ---------- Recessed ground floor ----------
  F.forEach((f, i) => q(f, 0, f.len, 0, 4.6, 0, 'liso', BASE));
  [0, 13].forEach(i => {
    const f = F[i];
    for (let s = 2.4; s < f.len-0.5; s += 2.4) q(f, s-0.03, s+0.03, 0, 4.6, 0.03, 'liso', 0x151113);
  });
  // glazed lobby and shopfronts
  const shop = (f, s0, s1, step) => {
    q(f, s0, s1, 0.12, 3.7, 0.06, 'vidrio', 0x66747a);
    q(f, s0, s1, 3.7, 3.9, 0.1, 'metal', FRAME);
    const n = Math.round((s1-s0)/step);
    for (let k = 0; k <= n; k++) {
      const s = s0+(s1-s0)*k/n;
      q(f, s-0.05, s+0.05, 0, 3.7, 0.1, 'metal', FRAME);
    }
  };
  shop(F[0], 12, 21.6, 1.6);
  shop(F[0], 26.4, 36, 2.4);
  shop(F[13], 12, 24, 2.4);
  shop(F[13], 31.2, 40.8, 2.4);
  shop(F[1], 3, 10.2, 2.4);
  // garage door at the back
  q(F[8], 20, 26, 0, 3.4, 0.05, 'metal', 0x6d6f70);
  // white "P" on the dark wall
  const g = F[0], WHITE = 0xf0efec;
  q(g, 5.4, 5.65, 1.3, 2.8, 0.06, 'liso', WHITE);
  q(g, 5.65, 6.2, 2.57, 2.8, 0.06, 'liso', WHITE);
  q(g, 5.65, 6.2, 1.87, 2.1, 0.06, 'liso', WHITE);
  q(g, 6.15, 6.38, 1.95, 2.72, 0.06, 'liso', WHITE);
  // purple sign near the corner
  const s0 = pt(g, 0.6, 0, 0), s1 = pt(g, 4.2, 0, 0);
  caja(s0[0], s1[0], 2.7, 4.1, s1[2]-0.1, s0[2]+0.1, 'liso', 0x46304f);
  aviso('frente', s0[0]+0.1, s1[0]-0.1, 2.8, 4.0, s1[2]-0.13, 'SALA', {fondo: 0x46304f, tinta: 0xffffff});

  // ---------- Panelled band over the ground floor ----------
  fill(E, 4.6, 'liso', 0x5b5856);
  fill(E, 6.2, 'liso', 0xaaa59d);
  B.forEach(f => q(f, 0, f.len, 4.6, 6.2, 0, 'liso', LIGHT));
  [0, 13].forEach(i => {
    const f = B[i];
    for (let s = 2.0; s < f.len-2; s += 5.4) {
      q(f, s, s+0.75, 4.6, 6.2, 0.03, 'liso', DARK);
      q(f, s+2.5, s+3.2, 4.6, 6.2, 0.03, 'liso', DARK);
    }
  });

  // ---------- Double-height glass floors ----------
  const curtain = (f, a, b) => {
    q(f, a, b, 6.2, 9.3, -0.5, 'vidrio', GLASS2);
    q(f, a, b, 9.3, 14.6, -0.5, 'vidrio', GLASS);
    q(f, a, b, 9.2, 9.45, -0.42, 'metal', FRAME);
    q(f, a, b, 12.95, 13.05, -0.43, 'metal', FRAME);
    q(f, a, b, 6.2, 6.32, -0.43, 'metal', FRAME);
    const n = Math.max(1, Math.round((b-a)/2.4));
    for (let k = 0; k <= n; k++) {
      const s = a+0.05+(b-a-0.1)*k/n;
      q(f, s-0.05, s+0.05, 6.2, 14.6, -0.41, 'metal', FRAME);
    }
    shelf(f, a, b, 14.6, 0, -0.52, JAMB);
  };
  const LW = W[13], LE = LW.len-6;
  curtain(W[0], 0.16, W[0].len-0.5);
  curtain(W[1], 0.5, W[1].len);
  curtain(LW, LE, LW.len-0.16);
  jamb(LW, LE, 6.2, 14.6, 0, -0.52, LIGHT);
  jamb(W[1], W[1].len, 6.2, 14.6, 0, -0.52, LIGHT);

  // ---------- Facade rhythm: five floor patterns read from the photos ----------
  // g = glass, d = dark panel, r = deep reddish slot; everything else is light panel
  const PAT = [
    [['g',0,0.6],['d',0.6,1.3],['g',1.3,2.7],['g',3.3,4.0],['d',4.0,4.6],['g',4.6,6.0],['g',7.4,8.8]],
    [['g',0.8,1.5],['g',2.8,3.5],['g',4.8,5.5],['d',5.5,6.8],['g',6.8,8.2]],
    [['g',1.4,2.7],['d',2.7,3.3],['g',3.3,4.0],['g',4.6,5.3],['g',5.9,7.3],['g',7.9,9.3]],
    [['g',0,1.2],['g',2.5,3.8],['d',3.8,4.9],['r',4.9,5.4],['g',5.4,6.5],['g',7.9,9.2]],
    [['g',0,0.5],['g',1.4,2.1],['d',2.1,2.8],['g',2.8,3.4],['r',4.9,5.4],['g',5.4,6.5],['g',7.2,8.0]]
  ];
  const cells = (row, end) => {
    const out = [];
    for (let k = 0; k*9.9 < end; k++)
      PAT[(row+k*2)%5].forEach(c => {
        const a = c[1]+k*9.9, b = c[2]+k*9.9;
        if (b <= end) out.push([c[0], a, b]);
      });
    return out;
  };
  const BAND = 0.55, TOP = 33.1;
  const LEV = [[6.2,4.2,3],[10.4,4.2,4],[14.6,3.7,0],[18.3,3.7,1],[22,3.7,2],[25.7,3.7,3],[29.4,3.7,4]];

  // walls with truly recessed windows
  const deepRow = (f, y, h, row, end, cornerGlass) => {
    const list = cells(row, cornerGlass ? end-1.5 : end-0.5);
    if (cornerGlass && (row === 0 || row === 3)) list.push(['g', end-0.9, end-0.08]);
    const seg = [];
    let c = 0;
    list.forEach(e => {
      if (e[1]-c > 0.05) seg.push(['l', c, e[1]]);
      seg.push(e);
      c = e[2];
    });
    if (end-c > 0.1) seg.push(['l', c, end]);
    const y0 = y+BAND, y1 = y+h;
    q(f, 0, end, y, y0, 0, 'liso', LIGHT);
    shelf(f, 0, end, y, 0, -0.27, JAMB);
    seg.forEach((e, i) => {
      if (e[0] === 'g') {
        q(f, Math.max(e[1], 0.08), e[2], y0, y1, -0.25, 'vidrio', GLASS);
        return;
      }
      const col = e[0] === 'l' ? LIGHT : e[0] === 'd' ? DARK : RED;
      q(f, e[1], e[2], y0, y1, 0, 'liso', col);
      if (e[0] !== 'l') q(f, e[1], e[2], y, y0, 0.02, 'liso', col);
      if (i > 0 && seg[i-1][0] === 'g') jamb(f, e[1], y0, y1, 0, -0.27, JAMB);
      if (i < seg.length-1 && seg[i+1][0] === 'g') jamb(f, e[2], y0, y1, 0, -0.27, JAMB);
    });
  };
  q(W[0], 0.08, W[0].len, 14.6, TOP, -0.28, 'liso', JAMB);
  q(LW, 0, LE, 6.2, TOP, -0.28, 'liso', JAMB);
  q(LW, LE, LW.len-0.08, 14.6, TOP, -0.28, 'liso', JAMB);
  LEV.forEach((l, j) => {
    if (j > 1) deepRow(W[0], l[0], l[1], l[2], W[0].len, false);
    deepRow(LW, l[0], l[1], l[2], j > 1 ? LW.len : LE, j > 1);
  });
  [W[0], LW].forEach(f => q(f, 0, f.len, TOP, 33.5, 0, 'liso', LIGHT));

  // secondary walls: same rhythm, flush glazing
  for (let i = 1; i <= 12; i++) {
    const f = W[i];
    q(f, 0, f.len, i === 1 ? 14.6 : 6.2, 33.9, 0, 'liso', LIGHT);
    if (f.len < 5) continue;
    LEV.forEach((l, j) => {
      if (i === 1 && j < 2) return;
      if (i <= 4) q(f, 0, f.len, l[0]+0.02, l[0]+0.08, 0.02, 'liso', DARK);
      cells((l[2]+i)%5, f.len-0.5).forEach(e => {
        const a = Math.max(e[1], 0.15);
        if (e[0] === 'g') q(f, a, e[2], l[0]+BAND, l[0]+l[1], 0.04, 'vidrio', GLASS);
        else if (i <= 4) q(f, a, e[2], l[0], l[0]+l[1], 0.03, 'liso', e[0] === 'd' ? DARK : RED);
      });
    });
  }

  // ---------- Roof terrace ----------
  fill(T, TOP, 'concreto', ROOF);
  [W[0], LW].forEach(f => {
    q(f, 0.02, f.len-0.02, 33.5, 34.4, -0.03, 'vidrio', 0xb4c6c8);
    const n = Math.round(f.len/2.6);
    for (let k = 0; k <= n; k++) {
      const s = 0.06+(f.len-0.12)*k/n;
      q(f, s-0.04, s+0.04, 33.3, 34.45, -0.01, 'metal', 0x6d7375);
    }
  });

  // ---------- Set-back three-storey glass crown ----------
  const K = inset([[35.6,8],[77.8,0],[82.3,23.6],[40.1,31.6]], () => 2.5);
  const CT = 43.5, CH = (CT-TOP)/3;
  frames(K).forEach(f => {
    for (let j = 0; j < 3; j++) {
      const y = TOP+j*CH;
      q(f, 0, f.len, y, y+CH, 0, 'vidrio', 0x93a3aa);
      q(f, 0, f.len, y+CH-0.45, y+CH, 0.04, 'metal', 0x4b5159);
    }
    const n = Math.round(f.len/1.3);
    for (let k = 0; k <= n; k++) {
      const s = 0.03+(f.len-0.06)*k/n;
      q(f, s-0.03, s+0.03, TOP, CT, 0.06, 'metal', 0x3b4247);
    }
  });
  cuad([K[0][0],CT,K[0][1]], [K[1][0],CT,K[1][1]], [K[2][0],CT,K[2][1]], [K[3][0],CT,K[3][1]], 'concreto', 0x7d7e7d);

  // ---------- Rooftop plant and stair cores ----------
  caja(55, 66, CT, 45.3, 13, 19, 'liso', 0x9b9a96);
  caja(62, 74, TOP, 36.2, 42, 54, 'liso', 0xaaa69f);
  caja(98, 110, TOP, 35.8, 55, 64, 'liso', 0xaaa69f);
  caja(18, 26, TOP, 35.6, 43, 50, 'liso', 0xaaa69f);
  for (let k = 0; k < 4; k++) {
    caja(80+k*3.6, 82.4+k*3.6, TOP, 34.7, 58, 60.4, 'metal', 0x9ea3a5);
    caja(114+k*3.6, 116.4+k*3.6, TOP, 34.7, 58, 60.4, 'metal', 0x9ea3a5);
  }
}
