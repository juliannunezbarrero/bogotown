export const medidas = { ancho: 36.6, fondo: 61.2, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The building follows the lot, rotated about 14 degrees from the axes.
  // Local frame: u along the real facade, v towards the back.
  const P = (u, y, v) => [u * 0.9699 + v * 0.2435, y, 5.7 - u * 0.2435 + v * 0.9699];
  const GLASS = 0x35434a, GLASS2 = 0x7f939c, FRAME = 0xa4aaad, DARK = 0x3b4247;
  const PANEL = 0x9fa4a8, LIGHT = 0xb9bdbe, WHITE = 0xf0f1f1, RED = 0xc22a38;

  function box(u0, u1, y0, y1, v0, v1, mat, col){
    cuad(P(u0,y0,v0), P(u1,y0,v0), P(u1,y1,v0), P(u0,y1,v0), mat, col);
    cuad(P(u1,y0,v1), P(u0,y0,v1), P(u0,y1,v1), P(u1,y1,v1), mat, col);
    cuad(P(u0,y0,v1), P(u0,y0,v0), P(u0,y1,v0), P(u0,y1,v1), mat, col);
    cuad(P(u1,y0,v0), P(u1,y0,v1), P(u1,y1,v1), P(u1,y1,v0), mat, col);
    cuad(P(u0,y1,v0), P(u1,y1,v0), P(u1,y1,v1), P(u0,y1,v1), mat, col);
    if (y0 > 0.01) cuad(P(u0,y0,v0), P(u0,y0,v1), P(u1,y0,v1), P(u1,y0,v0), mat, col);
  }
  // Flat rectangle on a mapped wall M(a, y, offset)
  function flat(M, a0, a1, y0, y1, off, mat, col){
    cuad(M(a0,y0,off), M(a1,y0,off), M(a1,y1,off), M(a0,y1,off), mat, col);
  }
  // Projecting rectangle with its four edges
  function rect(M, a0, a1, y0, y1, off, mat, col){
    flat(M, a0, a1, y0, y1, off, mat, col);
    cuad(M(a0,y0,0), M(a0,y0,off), M(a0,y1,off), M(a0,y1,0), mat, col);
    cuad(M(a1,y0,off), M(a1,y0,0), M(a1,y1,0), M(a1,y1,off), mat, col);
    cuad(M(a0,y1,off), M(a1,y1,off), M(a1,y1,0), M(a0,y1,0), mat, col);
    cuad(M(a0,y0,0), M(a1,y0,0), M(a1,y0,off), M(a0,y0,off), mat, col);
  }
  function win(M, a0, a1, y0, y1, n, col){
    flat(M, a0, a1, y0, y1, 0.03, 'vidrio', col);
    for (let i = 0; i <= n; i++){
      const a = a0 + (a1 - a0 - 0.08) * i / n;
      rect(M, a, a + 0.08, y0, y1, 0.08, 'metal', FRAME);
    }
    rect(M, a0, a1, y0, y0 + 0.08, 0.08, 'metal', FRAME);
    rect(M, a0, a1, y1 - 0.08, y1, 0.08, 'metal', FRAME);
  }
  // Four interlocking rings
  function rings(M, a0, yc, r, off, col){
    const N = 16, t = r * 0.2;
    for (let k = 0; k < 4; k++){
      const c = a0 + r + k * r * 1.5;
      for (let i = 0; i < N; i++){
        const p = i * 2 * Math.PI / N, q = (i + 1) * 2 * Math.PI / N;
        cuad(M(c + r*Math.cos(p), yc + r*Math.sin(p), off),
             M(c + r*Math.cos(q), yc + r*Math.sin(q), off),
             M(c + (r-t)*Math.cos(q), yc + (r-t)*Math.sin(q), off),
             M(c + (r-t)*Math.cos(p), yc + (r-t)*Math.sin(p), off), 'liso', col);
      }
    }
  }
  const glyphs = {
    A: [0.7, [[0,0,.35,1],[.35,1,.7,0],[.15,.35,.55,.35]]],
    u: [0.5, [[0,.65,0,0],[0,0,.5,0],[.5,.65,.5,0]]],
    d: [0.5, [[.5,1,.5,0],[0,0,.5,0],[0,.65,.5,.65],[0,0,0,.65]]],
    i: [0, [[0,0,0,.6],[0,.88,0,.96]]],
    C: [0.6, [[0,0,0,1],[0,1,.6,1],[0,0,.6,0]]],
    e: [0.5, [[0,0,0,.65],[0,.65,.5,.65],[.5,.65,.5,.33],[0,.33,.5,.33],[0,0,.5,0]]],
    n: [0.5, [[0,0,0,.65],[0,.65,.5,.65],[.5,.65,.5,0]]],
    t: [0.4, [[.15,0,.15,1],[0,.65,.4,.65],[.15,0,.4,0]]],
    r: [0.35, [[0,0,0,.65],[0,.65,.35,.65]]],
    a: [0.5, [[0,.65,.5,.65],[.5,.65,.5,0],[0,0,.5,0],[0,0,0,.35],[0,.35,.5,.35]]],
    l: [0, [[0,0,0,1]]],
    '1': [0.2, [[.2,0,.2,1],[0,.8,.2,1]]],
    '2': [0.5, [[0,1,.5,1],[.5,1,.5,.5],[0,.5,.5,.5],[0,0,0,.5],[0,0,.5,0]]],
    '7': [0.5, [[0,1,.5,1],[.5,1,.15,0]]]
  };
  function text(M, str, a, y, h, off, col){
    const w = 0.065;
    for (const ch of str){
      if (ch === ' '){ a += 0.35 * h; continue; }
      const g = glyphs[ch];
      for (const s of g[1]){
        const dx = s[2] - s[0], dy = s[3] - s[1], L = Math.sqrt(dx*dx + dy*dy);
        const ex = dx / L * w, ey = dy / L * w;
        const x0 = s[0] - ex, y0 = s[1] - ey, x1 = s[2] + ex, y1 = s[3] + ey;
        const m = (px, py) => M(a + px * h, y + py * h, off);
        cuad(m(x0 + ey, y0 - ex), m(x1 + ey, y1 - ex), m(x1 - ey, y1 + ex), m(x0 - ey, y0 + ex), 'liso', col);
      }
      a += (g[0] + 0.25) * h;
    }
    return a;
  }

  // ---------- SHOWROOM ----------
  const UL = 0.3, UR = 21.6, ROOF_R = 22.4, VB = 19.9, VE = 20.7;
  const VP = 13.375, K = 0.02236, YG = 4.4;
  const h = v => 8.9 - K * (v - VP) * (v - VP);
  const top = v => h(v) - 0.2;
  const gv = y => 2.2 - y / YG;               // glass leans out towards the street
  const F = (u, y, o) => P(u, y, gv(y) - o);
  const G = (v, y, o) => P(UR + o, y, v);
  const W = (v, y, o) => P(UL - o, y, v);

  // Main glass front
  const NB = 12, bw = (UR - UL) / NB;
  for (let i = 0; i < NB; i++){
    const a = UL + i * bw, b = a + bw;
    flat(F, a, b, 0, 2.7, 0, 'vidrio', GLASS);
    flat(F, a, b, 2.7, YG, 0, 'vidrio', i === 9 || i === 10 ? 0x74303a : 0x2c363c);
  }
  for (let i = 0; i <= NB; i++){
    const w = i % 2 === 0 ? 0.16 : 0.08;
    const c = Math.min(UR - w / 2, Math.max(UL + w / 2, UL + i * bw));
    rect(F, c - w / 2, c + w / 2, 0, YG, 0.1, 'metal', FRAME);
  }
  rect(F, UL, UR, 0, 0.18, 0.12, 'concreto', 0x8b8d8c);
  rect(F, UL, UR, 2.66, 2.76, 0.07, 'metal', 0x858c90);
  rect(F, UL, UR, 1.35, 1.4, 0.05, 'metal', 0x858c90);
  rect(F, UL, UR, 4.25, YG, 0.1, 'metal', 0x858c90);

  // Logo and lettering
  rings(F, 1.1, 3.42, 0.48, 0.12, 0xd6dadc);
  const next = text(F, 'Audi', 4.7, 3.12, 0.67, 0.12, RED);
  text(F, 'Center Calle 127', next, 3.12, 0.67, 0.12, WHITE);

  // Eave fascia and soffit
  const e0 = h(0);
  cuad(P(0,4.32,0.03), P(ROOF_R,4.32,0.03), P(ROOF_R,e0,0), P(0,e0,0), 'metal', 0x9ba8b0);
  cuad(P(0,4.32,0.03), P(ROOF_R,4.32,0.03), P(ROOF_R,YG,1.25), P(0,YG,1.25), 'metal', 0x6d767b);
  for (const u of [0, ROOF_R])
    cuad(P(u,4.32,0.03), P(u,YG,1.25), P(u,h(1.25),1.25), P(u,e0,0), 'metal', 0x87939a);

  // Curved roof, weathered sheets
  const NS = 18, NU = 24;
  const tones = [0xa8aaa1, 0xb0b1a8, 0x9fa29b, 0xa8aaa1, 0x858a8a, 0xb0b1a8, 0x9b9f9b];
  for (let j = 0; j < NS; j++){
    const v0 = VE * j / NS, v1 = VE * (j + 1) / NS;
    for (let i = 0; i < NU; i++){
      const u0 = ROOF_R * i / NU, u1 = ROOF_R * (i + 1) / NU;
      let c = tones[(i * 5 + j * 3 + ((i * j) % 4)) % 7];
      if (j >= 9) c = (i + j) % 3 === 0 ? 0x949b9e : 0x9ca3a5;
      if (j > 3 && j < 9 && (i * 7 + j * 11) % 13 === 0) c = 0x70777a;
      cuad(P(u0,h(v0),v0), P(u1,h(v0),v0), P(u1,h(v1),v1), P(u0,h(v1),v1), 'metal', c);
    }
    // Dark rim on both ends, underside of the overhangs
    for (const s of [[ROOF_R, UR], [0, UL]]){
      cuad(P(s[0],h(v0)-0.25,v0), P(s[0],h(v1)-0.25,v1), P(s[0],h(v1),v1), P(s[0],h(v0),v0), 'metal', DARK);
      cuad(P(s[0],h(v0)-0.25,v0), P(s[1],h(v0)-0.25,v0), P(s[1],h(v1)-0.25,v1), P(s[0],h(v1)-0.25,v1), 'metal', 0x626a6e);
    }
  }
  cuad(P(0,h(VE)-0.25,VE), P(ROOF_R,h(VE)-0.25,VE), P(ROOF_R,h(VE),VE), P(0,h(VE),VE), 'metal', DARK);
  cuad(P(0,h(VE)-0.25,VE), P(ROOF_R,h(VE)-0.25,VE), P(ROOF_R,top(VB),VB), P(0,top(VB),VB), 'metal', 0x626a6e);

  // Curved ends
  function curved(M, v0, v1, y0, mat, col){
    const n = Math.max(1, Math.round((v1 - v0) / 1.15));
    for (let i = 0; i < n; i++){
      const a = v0 + (v1 - v0) * i / n, b = v0 + (v1 - v0) * (i + 1) / n;
      cuad(M(a,y0,0), M(b,y0,0), M(b,top(b),0), M(a,top(a),0), mat, col);
    }
  }
  function post(M, v, y0, w){
    rect(M, v - w / 2, v + w / 2, y0, top(v) - 0.02, 0.09, 'metal', FRAME);
  }
  function gable(M, main){
    const V1 = main ? 8.5 : 6.2;
    // Leaning front corner
    cuad(M(gv(0),0,0), M(4,0,0), M(4,YG,0), M(gv(YG),YG,0), 'vidrio', GLASS2);
    cuad(M(gv(0),0,0.09), M(gv(0)+0.18,0,0.09), M(gv(YG)+0.18,YG,0.09), M(gv(YG),YG,0.09), 'metal', FRAME);
    curved(M, gv(YG), 4, YG, 'vidrio', GLASS2);
    curved(M, 4, V1, 0, 'vidrio', GLASS2);
    post(M, 2.6, 0, 0.08);
    post(M, 4, 0, 0.12);
    post(M, 6.2, 0, 0.12);
    if (main) post(M, 8.4, 0, 0.12);
    for (const y of [0.05, 1.45, 2.9, 4.4, 5.7, 7.0]){
      const s = y <= YG ? gv(y) : VP - Math.sqrt((8.7 - y) / K);
      if (s < V1 - 0.3) rect(M, s, V1, y, y + 0.08, 0.07, 'metal', FRAME);
    }
    if (main){
      // Projecting grey panel, clerestory above, glazed rear corner
      rect(M, 8.5, 17.5, 0, 6.2, 0.28, 'liso', PANEL);
      for (let i = 1; i < 6; i++) flat(M, 8.5 + i*1.5 - 0.015, 8.5 + i*1.5 + 0.015, 0, 6.2, 0.29, 'liso', 0x858b90);
      for (let i = 1; i < 5; i++) flat(M, 8.5, 17.5, i*1.24 - 0.015, i*1.24 + 0.015, 0.29, 'liso', 0x858b90);
      rings(M, 13.7, 4.75, 0.56, 0.33, 0x343a3f);
      curved(M, 8.5, 17.5, 6.2, 'vidrio', GLASS2);
      for (let i = 0; i <= 6; i++) post(M, 8.56 + i * 1.48, 6.2, 0.09);
      rect(M, 8.5, 17.5, 7.3, 7.37, 0.07, 'metal', FRAME);
      curved(M, 17.5, VB, 0, 'vidrio', GLASS2);
      post(M, 18.7, 0, 0.09);
      post(M, VB - 0.08, 0, 0.16);
      for (const y of [1.45, 2.9, 4.4, 5.9, 7.2]) rect(M, 17.5, VB, y, y + 0.08, 0.07, 'metal', FRAME);
    } else {
      curved(M, V1, VB, 0, 'liso', 0xa7abad);
      for (let i = 0; i < 5; i++) win(M, 7.2 + i * 2.5, 9.0 + i * 2.5, 5.0, 6.3, 2, GLASS2);
    }
  }
  gable(G, true);
  gable(W, false);

  // Entrance vestibule on the right end
  box(UR, 22.9, 0, 2.75, 4.9, 9.6, 'liso', LIGHT);
  box(UR, 23.12, 2.75, 3.2, 4.6, 9.9, 'liso', 0xc6c9c9);
  const D = (v, y, o) => P(22.9 + o, y, v);
  win(D, 6.6, 9.0, 0.05, 2.45, 2, GLASS);
  const DF = (u, y, o) => P(u, y, 4.9 - o);
  win(DF, 21.75, 22.75, 0.1, 2.5, 1, GLASS);

  // Back wall
  const B = (u, y, o) => P(u, y, VB + o);
  flat(B, UL, UR, 0, top(VB), 0, 'liso', 0x9b9fa1);
  for (let i = 0; i < 8; i++) win(B, 0.9 + i * 2.6, 2.9 + i * 2.6, 5.3, 6.9, 2, GLASS2);

  // ---------- REAR WORKSHOP ----------
  box(-4.4, 17, 0, 4.4, VB, 31.2, 'liso', 0x8f9496);
  box(17, UR, 0, 4.2, VB, 21.2, 'liso', 0x6b7276);
  const LF = (u, y, o) => P(u, y, VB - o);
  win(LF, -3.7, -0.7, 1.0, 2.8, 3, GLASS);
  // Dark wing visible on the right
  box(17, 29.75, 0, 4.2, 21.1, 31.2, 'liso', 0x596066);
  const S = (u, y, o) => P(u, y, 21.1 - o);
  win(S, 23.5, 29.5, 0.1, 2.75, 5, GLASS);
  rect(S, 22.5, 29.75, 2.95, 4.35, 0.2, 'metal', 0x3a4148);
  rings(S, 23.5, 3.65, 0.4, 0.22, 0xc9cdcf);
  rect(S, 26.6, 29.4, 3.1, 4.2, 0.24, 'liso', 0x4d3a3f);
  const WR = (v, y, o) => P(29.75 + o, y, v);
  for (let i = 0; i < 3; i++) win(WR, 22 + i * 3, 24.3 + i * 3, 0.9, 2.8, 2, GLASS);

  // Vault above the wing
  const VC = 23.55, VR = 6.05;
  const vy = u => 4.2 + 2.5 * (1 - (u - VC) * (u - VC) / (VR * VR));
  for (let i = 0; i < 16; i++){
    const a = VC - VR + 2 * VR * i / 16, b = VC - VR + 2 * VR * (i + 1) / 16;
    cuad(P(a,vy(a),22.2), P(b,vy(b),22.2), P(b,vy(b),31.2), P(a,vy(a),31.2), 'metal', i % 2 ? 0xb5babc : 0xabb1b4);
    cuad(P(a,4.2,22.5), P(b,4.2,22.5), P(b,vy(b),22.5), P(a,vy(a),22.5), 'liso', 0xc0c4c5);
    cuad(P(a,4.2,31.2), P(b,4.2,31.2), P(b,vy(b),31.2), P(a,vy(a),31.2), 'liso', 0xa9aeb0);
    cuad(P(a,Math.max(4.2,vy(a)-0.18),22.2), P(b,Math.max(4.2,vy(b)-0.18),22.2), P(b,vy(b),22.2), P(a,vy(a),22.2), 'metal', 0x6e777c);
  }

  // Long hall at the back with a low pitched roof
  const H0 = -6.8, H1 = 23.15, Z0 = 31.2, Z1 = 50, ZM = 40.6;
  box(H0, H1, 0, 4.8, Z0, Z1, 'liso', 0x999e9f);
  for (let i = 0; i < 12; i++){
    const a = H0 + (H1 - H0) * i / 12, b = H0 + (H1 - H0) * (i + 1) / 12;
    const c = i % 3 === 1 ? 0x91989a : 0xa0a5a5;
    cuad(P(a,4.8,Z0), P(b,4.8,Z0), P(b,6.3,ZM), P(a,6.3,ZM), 'metal', c);
    cuad(P(a,6.3,ZM), P(b,6.3,ZM), P(b,4.8,Z1), P(a,4.8,Z1), 'metal', c);
  }
  for (const u of [H0, H1])
    cuad(P(u,4.8,Z0), P(u,4.8,Z1), P(u,6.3,ZM), P(u,6.3,ZM), 'liso', 0x999e9f);
  const HR = (v, y, o) => P(H1 + o, y, v);
  for (let i = 0; i < 4; i++){
    const a = 32.2 + i * 4.4;
    rect(HR, a, a + 3.4, 0, 3.4, 0.06, 'metal', 0x737b80);
    for (let j = 1; j < 5; j++) flat(HR, a, a + 3.4, j * 0.68 - 0.02, j * 0.68 + 0.02, 0.07, 'metal', 0x565e63);
    win(HR, a, a + 3.4, 3.7, 4.5, 3, GLASS2);
  }
  const HB = (u, y, o) => P(u, y, Z1 + o);
  const HL = (v, y, o) => P(H0 - o, y, v);
  for (let i = 0; i < 7; i++) win(HB, -5.8 + i * 4.1, -3 + i * 4.1, 3.2, 4.3, 3, GLASS2);
  for (let i = 0; i < 4; i++) win(HL, 32.4 + i * 4.4, 35.2 + i * 4.4, 3.2, 4.3, 3, GLASS2);
}
