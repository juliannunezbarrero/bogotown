export const medidas = { ancho: 10.5, fondo: 18.2, alto: 13.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcfc4a8, CREMA2 = 0xb9ad90, MURO = 0xc9bfae, TRONCO = 0xc2b48f;
  const BLANCO = 0xd9dcda, OSCURO = 0x2c3338, VID = 0x46525a, MARCO = 0xb8b19c;
  const PAJA = [0x7b6756, 0x86725f, 0x705d4d, 0x8f7b66, 0x7f6b5b];
  const VERDE = [0x3f6b2c, 0x568238, 0x2f5525, 0x6c9443];

  // round bar between two points
  function tubo(p, q, r0, r1, n, mat, col){
    const d = [q[0]-p[0], q[1]-p[1], q[2]-p[2]];
    const L = Math.hypot(d[0], d[1], d[2]);
    const w = [d[0]/L, d[1]/L, d[2]/L];
    const h = Math.abs(w[1]) > 0.9 ? [1,0,0] : [0,1,0];
    let u = [w[1]*h[2]-w[2]*h[1], w[2]*h[0]-w[0]*h[2], w[0]*h[1]-w[1]*h[0]];
    const m = Math.hypot(u[0], u[1], u[2]);
    u = [u[0]/m, u[1]/m, u[2]/m];
    const v = [w[1]*u[2]-w[2]*u[1], w[2]*u[0]-w[0]*u[2], w[0]*u[1]-w[1]*u[0]];
    const P = (c, r, a) => [0,1,2].map(i => c[i] + r*(Math.cos(a)*u[i] + Math.sin(a)*v[i]));
    for (let i = 0; i < n; i++){
      const a = 2*Math.PI*i/n, b = 2*Math.PI*(i+1)/n;
      cuad(P(p,r0,a), P(p,r0,b), P(q,r1,b), P(q,r1,a), mat, col);
    }
  }
  // stacked elliptical rings: [y, rx, rz]
  function torno(cx, cz, perfil, n, mat, colf){
    for (let k = 0; k < perfil.length-1; k++){
      const A = perfil[k], B = perfil[k+1];
      for (let i = 0; i < n; i++){
        const a = 2*Math.PI*i/n, b = 2*Math.PI*(i+1)/n;
        cuad([cx+A[1]*Math.cos(a), A[0], cz+A[2]*Math.sin(a)],
             [cx+A[1]*Math.cos(b), A[0], cz+A[2]*Math.sin(b)],
             [cx+B[1]*Math.cos(b), B[0], cz+B[2]*Math.sin(b)],
             [cx+B[1]*Math.cos(a), B[0], cz+B[2]*Math.sin(a)], mat, colf(i,k));
      }
    }
  }

  // ---------- main massing ----------
  caja(0, 10, 0, 10, 5, 18, 'concreto', CREMA);
  caja(0, 0.45, 0, 10, 3.95, 5, 'concreto', CREMA);
  caja(9.6, 10, 0, 10, 4.4, 5, 'concreto', CREMA);
  caja(0, 10.5, 10, 10.3, 3.6, 18.2, 'concreto', CREMA2);
  caja(0, 10.5, 10.3, 10.42, 3.55, 18.2, 'liso', 0xddd4bd);

  // ---------- front glazing ----------
  const vf = (a, b, y0, y1, nx, ny) => ventana('frente', a, b, y0, y1, 5, {vidrio: VID, marco: MARCO, nx: nx, ny: ny});
  vf(0.5, 2.6, 7.25, 9.9, 1, 1);
  vf(2.75, 4.2, 7.25, 9.9, 1, 1);
  vf(4.65, 6.7, 7.25, 9.75, 1, 1);
  vf(7.1, 9.55, 7.25, 9.9, 1, 1);
  vf(0.5, 2.4, 4.3, 6.7, 1, 2);
  vf(2.5, 4.2, 4.3, 6.7, 1, 2);
  vf(4.65, 6.7, 4.3, 6.7, 2, 1);
  vf(7.1, 9.55, 4.3, 6.7, 2, 1);
  vf(0.5, 4.2, 1.6, 3.75, 3, 1);
  vf(4.65, 6.7, 1.6, 3.75, 2, 1);
  vf(7.1, 9.55, 1.6, 3.75, 2, 1);

  // ---------- curved thatched balconies ----------
  const NF = 40, NA = 8, NS = 14, NT = NF+NA+NS;
  function pt(i, off){
    if (i <= NF){
      const x = 9.2*i/NF;
      return [x, 3.6 + 0.13*Math.sin(3*Math.PI*x/9.2) + off];
    }
    if (i <= NF+NA){
      const a = (i-NF)/NA*Math.PI/2, r = 1.25-off;
      return [9.2 + r*Math.sin(a), 4.85 - r*Math.cos(a)];
    }
    return [10.45-off, 4.85 + 4.15*(i-NF-NA)/NS];
  }
  const V = (p, y) => [p[0], y, p[1]];
  function balcon(y, alto){
    const ys = y + 0.28;
    caja(0, 9.2, y+0.02, ys-0.02, 3.9, 5, 'concreto', CREMA2);
    caja(9.2, 10, y+0.02, ys-0.02, 4.05, 5, 'concreto', CREMA2);
    caja(9.95, 10.35, y+0.02, ys-0.02, 4.85, 9, 'concreto', CREMA2);
    const top = i => ys + alto + 0.09*Math.sin(i*0.33) + 0.03*Math.sin(i*1.9);
    for (let i = 0; i < NT; i++){
      const a = pt(i,0), b = pt(i+1,0), a4 = pt(i,0.45), b4 = pt(i+1,0.45);
      const c = pt(i,0.1), d = pt(i+1,0.1), e = pt(i,0.32), f = pt(i+1,0.32);
      cuad(V(a,y), V(b,y), V(b,ys), V(a,ys), 'concreto', CREMA);
      cuad(V(a,y), V(b,y), V(b4,y), V(a4,y), 'concreto', CREMA2);
      cuad(V(a,ys), V(b,ys), V(b4,ys), V(a4,ys), 'concreto', CREMA2);
      const m = [(c[0]+d[0])/2, (c[1]+d[1])/2];
      const t0 = top(i), t1 = top(i+1), tm = (t0+t1)/2;
      cuad(V(c,ys-0.03), V(m,ys-0.03), V(m,tm), V(c,t0), 'liso', PAJA[(i*3)%5]);
      cuad(V(m,ys-0.03), V(d,ys-0.03), V(d,t1), V(m,tm), 'liso', PAJA[(i*2+1)%5]);
      cuad(V(c,t0), V(d,t1), V(f,t1), V(e,t0), 'liso', PAJA[(i+3)%5]);
      cuad(V(e,ys), V(f,ys), V(f,t1), V(e,t0), 'liso', PAJA[2]);
    }
    const c0 = pt(0,0.1), e0 = pt(0,0.45);
    cuad(V(c0,ys), V(e0,ys), V(e0,top(0)), V(c0,top(0)), 'liso', PAJA[0]);
    cuad([10,y,9], [10.45,y,9], [10.45,ys,9], [10,ys,9], 'concreto', CREMA);
    cuad([10,ys,9], [10.35,ys,9], [10.35,top(NT),9], [10,top(NT),9], 'liso', PAJA[1]);
  }
  balcon(3.9, 0.95);
  balcon(6.8, 1.0);

  // ---------- tree-like columns and branches ----------
  for (const x of [4.42, 6.9]) tubo([x,0,4.4], [x,10.05,4.4], 0.25, 0.21, 10, 'concreto', TRONCO);
  const rama = (a, b, c, d, r) => tubo([a,b,4.4], [c,d,4.4], r, r*0.8, 7, 'concreto', TRONCO);
  rama(4.4, 8.4, 2.95, 10.02, 0.17);
  rama(4.45, 9.7, 5.7, 7.9, 0.12);
  rama(6.95, 8.7, 8.5, 10.02, 0.17);
  rama(4.4, 5.5, 3.0, 6.9, 0.16);
  rama(4.45, 6.5, 5.5, 5.0, 0.12);
  rama(6.9, 5.4, 8.3, 6.9, 0.16);
  rama(6.9, 2.6, 5.8, 3.98, 0.16);
  rama(4.4, 2.6, 3.3, 3.98, 0.16);
  tubo([5.3,7.9,4.45], [6.75,9.8,4.45], 0.05, 0.05, 4, 'metal', BLANCO);

  // ---------- glazed attic ----------
  const zA = 4.2, zB = 17.8, yb = 10.4, yt = 13.22;
  const XL = 0.85, XTL = 3.75, XTR = 7.35, XR = 10.0;
  cuad([XL,yb,zA], [XR,yb,zA], [XTR,yt,zA], [XTL,yt,zA], 'vidrio', 0x35414f);
  cuad([XR,yb,zB], [XL,yb,zB], [XTL,yt,zB], [XTR,yt,zB], 'liso', CREMA2);
  cuad([XL,yb,zB], [XL,yb,zA], [XTL,yt,zA], [XTL,yt,zB], 'vidrio', 0x3b4858);
  cuad([XR,yb,zA], [XR,yb,zB], [XTR,yt,zB], [XTR,yt,zA], 'vidrio', 0x3b4858);
  cuad([XTL,yt,zA], [XTR,yt,zA], [XTR,yt,zB], [XTL,yt,zB], 'metal', 0x7d868c);
  const bar = (p, q, r) => tubo(p, q, r, r, 4, 'metal', BLANCO);
  for (let k = 0; k <= 9; k++){
    const z = zA + (zB-zA)*k/9;
    const r = k === 0 ? 0.09 : 0.05;
    bar([XL,yb,z], [XTL,yt,z], r);
    bar([XTR,yt,z], [XR,yb,z], r);
    bar([XTL,yt,z], [XTR,yt,z], r);
  }
  for (const t of [0, 0.5, 1]){
    const y = yb + (yt-yb)*t;
    bar([XL+(XTL-XL)*t, y, zA], [XL+(XTL-XL)*t, y, zB], 0.05);
    bar([XR+(XTR-XR)*t, y, zA], [XR+(XTR-XR)*t, y, zB], 0.05);
  }
  bar([XL,yb+0.04,zA-0.03], [XR,yb+0.04,zA-0.03], 0.07);
  // arch with radiating spokes
  const cx = 5.5, zF = zA-0.04, arx = 3.15, ary = 1.5;
  for (let k = 0; k < 16; k++){
    const a = Math.PI*k/16, b = Math.PI*(k+1)/16;
    bar([cx+arx*Math.cos(a), yb+ary*Math.sin(a), zF], [cx+arx*Math.cos(b), yb+ary*Math.sin(b), zF], 0.05);
  }
  bar([cx, yb+ary, zF], [cx, yt, zF], 0.055);
  bar([4.4, yb, zF], [XTL+0.15, yt, zF], 0.05);
  bar([6.6, yb, zF], [XTR-0.15, yt, zF], 0.05);
  bar([3.5, yb+0.02, zF], [2.3, yb+1.38, zF], 0.05);
  bar([7.5, yb+0.02, zF], [8.7, yb+1.34, zF], 0.05);

  // ---------- glass petal canopies ----------
  const yc = z => 4.1 + 0.8*z;
  function petalo(A, B, cada){
    const n = A.length;
    for (let i = 0; i < n-1; i++){
      cuad(A[i], A[i+1], B[i+1], B[i], 'vidrio', i%2 ? 0x8b9a9b : 0x95a3a2);
      tubo(A[i], A[i+1], 0.055, 0.055, 5, 'metal', 0xc8c3ac);
      tubo(B[i], B[i+1], 0.055, 0.055, 5, 'metal', 0xc8c3ac);
    }
    for (let i = 0; i < n; i += cada) tubo(A[i], B[i], 0.035, 0.035, 4, 'metal', 0xc8c3ac);
  }
  const PA = [], PB = [];
  for (let i = 0; i <= 8; i++){
    const u = i/8, e = Math.pow(1-u, 4);
    const za = 3.4 - 0.75*e, zb = 0.95 + 0.75*e + 0.25*u*u;
    PA.push([4.8 + 4.05*u, yc(za), za]);
    PB.push([3.7 + 4.75*u, yc(zb), zb]);
  }
  petalo(PA, PB, 2);
  const RL = [[8.95,3.4],[8.6,2.3],[8.65,1.25],[9.05,0.4],[9.65,-0.2]].map(p => [p[0], yc(p[1]), p[1]]);
  const RR = [[9.4,3.45],[10.15,2.9],[10.4,1.95],[10.42,0.9],[10.25,0]].map(p => [p[0], yc(p[1]), p[1]]);
  petalo(RL, RR, 1);
  tubo([8.95,yc(3.4),3.4], [9.7,yc(-0.2),-0.2], 0.035, 0.035, 4, 'metal', 0xc8c3ac);
  for (const i of [3, 5, 8]) tubo(PA[i], [PA[i][0], 6.95, 3.85], 0.05, 0.05, 5, 'metal', BLANCO);
  tubo(RR[0], [9.4,6.95,3.9], 0.05, 0.05, 5, 'metal', BLANCO);
  // stays
  const cable = (p, q) => tubo(p, q, 0.018, 0.018, 3, 'metal', 0xe2e2dc);
  cable(PB[2], [6.6,10.1,3.62]);
  cable(PB[8], [9.6,10.1,3.62]);
  cable(RR[3], [10.35,10.1,3.65]);
  cable([0.1,3.75,1.4], [3.4,6.95,3.65]);
  cable([0.1,3.75,1.4], [2.2,6.95,3.75]);

  // ---------- light white pergola in the front garden ----------
  caja(0.03, 6.1, 3.65, 3.8, 1.33, 1.47, 'metal', BLANCO);
  for (const x of [0.1, 3.1, 6.03]) tubo([x,0.5,1.4], [x,3.72,1.4], 0.045, 0.045, 6, 'metal', BLANCO);
  tubo([8.5,0.5,1.2], [8.5,yc(1.2),1.2], 0.045, 0.045, 6, 'metal', BLANCO);
  for (const x of [0.1, 3.1, 6.03]) caja(x-0.04, x+0.04, 3.68, 3.77, 1.4, 5, 'metal', BLANCO);

  // ---------- undulating street wall and raised garden ----------
  caja(0, 10.5, 0, 1.6, 0, 0.25, 'concreto', MURO);
  caja(0, 10.5, 0, 1.5, 0.25, 5, 'concreto', 0x5a4a38);
  const ola = x => 2.02 + 0.2*Math.cos(x*1.75) + 0.1*Math.sin(x*0.8 + 3.6);
  for (let i = 0; i < 42; i++){
    const a = i*0.25, b = a+0.25, ya = ola(a), y2 = ola(b);
    cuad([a,1.6,0], [b,1.6,0], [b,y2,0], [a,ya,0], 'concreto', MURO);
    cuad([a,1.5,0.25], [b,1.5,0.25], [b,y2,0.25], [a,ya,0.25], 'concreto', MURO);
    cuad([a,ya,0], [b,y2,0], [b,y2,0.25], [a,ya,0.25], 'concreto', 0xddd5c5);
  }
  for (const x of [0, 10.5]) cuad([x,1.5,0], [x,1.5,0.25], [x,ola(x),0.25], [x,ola(x),0], 'concreto', MURO);

  // thatched huts
  const paja = (i, k) => PAJA[(i*2+k)%5];
  for (const h of [[5.55,3.0],[1.1,3.0],[9.4,3.0]]){
    torno(h[0], h[1], [[1.45,0.55,0.55],[2.5,0.72,0.55],[3.0,0.62,0.5],[3.4,0.38,0.32],[3.6,0.05,0.05]], 12, 'liso', paja);
  }

  // large stone face sculpture
  const PIE = 0x9a9d98, sx = 7.6, sz = 2.7;
  torno(sx, sz, [[1.45,0.5,0.4],[1.9,0.42,0.38],[2.15,0.55,0.48],[2.6,0.76,0.55],[3.3,0.86,0.6],[3.9,0.8,0.56],[4.3,0.5,0.4],[4.42,0.08,0.08]], 12, 'concreto', () => PIE);
  cuad([sx-0.17,2.9,sz-0.8], [sx+0.17,2.9,sz-0.8], [sx+0.07,3.65,sz-0.56], [sx-0.07,3.65,sz-0.56], 'concreto', 0xaaada7);
  cuad([sx-0.17,2.9,sz-0.8], [sx-0.07,3.65,sz-0.56], [sx-0.1,3.65,sz-0.4], [sx-0.24,2.9,sz-0.4], 'concreto', 0x858883);
  cuad([sx+0.17,2.9,sz-0.8], [sx+0.07,3.65,sz-0.56], [sx+0.1,3.65,sz-0.4], [sx+0.24,2.9,sz-0.4], 'concreto', 0x858883);
  cuad([sx-0.17,2.9,sz-0.8], [sx+0.17,2.9,sz-0.8], [sx+0.24,2.9,sz-0.4], [sx-0.24,2.9,sz-0.4], 'concreto', 0x6d706c);
  caja(sx-0.27, sx+0.27, 2.62, 2.7, sz-0.66, sz-0.3, 'concreto', 0xa5a8a2);
  caja(sx-0.23, sx+0.23, 2.5, 2.58, sz-0.63, sz-0.3, 'concreto', 0xa5a8a2);
  for (const s of [-1, 1]){
    const ex = sx + s*0.36;
    caja(ex-0.2, ex+0.2, 3.5, 3.6, sz-0.66, sz-0.3, 'concreto', 0xa5a8a2);
    caja(ex-0.15, ex+0.15, 3.32, 3.42, sz-0.6, sz-0.3, 'concreto', 0x747772);
  }

  // ---------- planting that belongs to the facade ----------
  const lim = (v, a, b) => Math.max(a, Math.min(b, v));
  function mata(x, y, z, r, h, n, k){
    for (let i = 0; i < n; i++){
      const a = 2*Math.PI*i/n + k*0.7, l = r*(0.75 + 0.25*Math.sin(i*2.3+k));
      const c = Math.cos(a), s = Math.sin(a), w = 0.13;
      const P = (d, e, yy) => [lim(x+c*d-s*e, 0.03, 10.47), yy, lim(z+s*d+c*e, 0.28, 17)];
      const hh = h*(0.7 + 0.3*Math.cos(i*1.7+k));
      cuad(P(0,0,y), P(l*0.55,-w,y+hh*0.75), P(l,0,y+hh), P(l*0.55,w,y+hh*0.75), 'liso', VERDE[(i+k)%4]);
    }
  }
  for (let i = 0; i < 26; i++){
    mata(0.35 + i*0.39, 1.45, 0.7 + 0.25*Math.sin(i*2.1), 0.6, 1.15 + 0.35*Math.sin(i*1.3), 9, i);
    if (i%2 === 0) mata(0.4 + i*0.385, 1.45, 1.75, 0.65, 1.5 + 0.35*Math.sin(i*0.9), 9, i+1);
  }
  // creepers hanging over the thatch
  function colgante(i, y, largo, k){
    const n = Math.ceil(largo/0.2);
    for (let j = 0; j < n; j++){
      const f = i + 0.35*Math.sin(j*1.8+k);
      const i0 = Math.max(0, Math.min(NT-1, Math.floor(f)));
      const p = pt(i0, 0.03), q = pt(i0+1, 0.03), yy = y - j*0.2;
      const m = [(p[0]+q[0])/2, (p[1]+q[1])/2];
      cuad(V(p,yy-0.06), V(m,yy-0.24), V(q,yy-0.04), V(m,yy+0.08), 'liso', VERDE[(j+k)%4]);
    }
  }
  [[8,1.0],[10,1.7],[11,1.3],[13,0.8],[20,0.5],[22,0.7],[34,0.6],[37,1.2],[41,1.0],[44,1.4],[47,1.1],[52,0.8]]
    .forEach((c, k) => {
      colgante(c[0], 8.1, c[1], k);
      const p = pt(c[0], 0.3);
      mata(p[0], 7.95, p[1], 0.38, 0.5, 6, k);
    });
  [[5,0.8],[9,1.0],[12,0.7],[30,0.6],[43,0.9]].forEach((c, k) => {
    colgante(c[0], 5.1, c[1], k);
    const p = pt(c[0], 0.3);
    mata(p[0], 4.95, p[1], 0.38, 0.5, 6, k+2);
  });

  // ---------- right side ----------
  for (const y of [4.3, 7.25]){
    ventana('der', 5.3, 8.8, y, y+2.4, 10, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('der', 10.2, 12.2, y+0.9, y+2.3, 10, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 13.8, 15.8, y+0.9, y+2.3, 10, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('der', 5.6, 8.6, 1.7, 3.6, 10, {vidrio: VID, marco: MARCO, nx: 3});
  caja(9.98, 10.06, 3.9, 4.15, 9, 18, 'concreto', CREMA2);
  caja(9.98, 10.06, 6.8, 7.05, 9, 18, 'concreto', CREMA2);

  // ---------- back ----------
  rejilla(0.6, 9.4, 4.2, 9.9, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0+0.5, y1-0.2, 18, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.35, margenY: 0.2});
  ventana('fondo', 1, 5.5, 1, 3.2, 18, {vidrio: VID, marco: MARCO, nx: 3});
  caja(7, 8.1, 0, 2.3, 17.95, 18.06, 'metal', OSCURO);
  caja(0, 10, 3.9, 4.15, 17.95, 18.08, 'concreto', CREMA2);
  caja(0, 10, 6.85, 7.1, 17.95, 18.08, 'concreto', CREMA2);
}
