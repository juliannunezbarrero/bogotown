export const medidas = { ancho: 12, fondo: 11.9, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e3, OCRE = 0xc08a35, PIEDRA = 0xb3a78f, PIEDRA2 = 0xa58d6c;
  const AZUL1 = 0x5b96a8, AZUL2 = 0x6ca6b5, TEJA1 = 0xb8684c, TEJA2 = 0xa45740;
  const VID = 0x26303a, OSC = 0x34322f, CUMB = 0x964b37;
  const CX = 6, FZ = 1.5, TZ = 1.3, CZ = 2.7;

  // ---------- helpers ----------
  // prism with vertical sides and sloped top/bottom, extruded in z
  function prisma(xa, ba, ta, xb, bb, tb, z0, z1, mat, col){
    cuad([xa,ba,z0],[xb,bb,z0],[xb,tb,z0],[xa,ta,z0],mat,col);
    cuad([xa,ba,z1],[xb,bb,z1],[xb,tb,z1],[xa,ta,z1],mat,col);
    cuad([xa,ta,z0],[xb,tb,z0],[xb,tb,z1],[xa,ta,z1],mat,col);
    cuad([xa,ba,z0],[xb,bb,z0],[xb,bb,z1],[xa,ba,z1],mat,col);
    cuad([xa,ba,z0],[xa,ta,z0],[xa,ta,z1],[xa,ba,z1],mat,col);
    cuad([xb,bb,z0],[xb,tb,z0],[xb,tb,z1],[xb,bb,z1],mat,col);
  }
  function pt(cara, a, y, p, off){
    if (cara === 'frente') return [a, y, p - off];
    if (cara === 'fondo') return [a, y, p + off];
    if (cara === 'izq') return [p - off, y, a];
    return [p + off, y, a];
  }
  // flat panel with a semicircular top
  function arco(cara, c, w, y0, y1, p, off, mat, col){
    const r = w / 2, n = 10, ys = y1 - r;
    for (let i = 0; i < n; i++){
      const u0 = -Math.cos(Math.PI * i / n) * r, u1 = -Math.cos(Math.PI * (i + 1) / n) * r;
      const h0 = ys + Math.sin(Math.PI * i / n) * r, h1 = ys + Math.sin(Math.PI * (i + 1) / n) * r;
      cuad(pt(cara,c+u0,y0,p,off), pt(cara,c+u1,y0,p,off), pt(cara,c+u1,h1,p,off), pt(cara,c+u0,h0,p,off), mat, col);
    }
  }
  function ventanaArco(cara, c, w, y0, y1, p){
    arco(cara, c, w + 0.24, y0 - 0.12, y1 + 0.12, p, 0.025, 'liso', OCRE);
    arco(cara, c, w, y0, y1, p, 0.05, 'vidrio', VID);
  }
  function tronco(cx, cz, y0, r0, y1, r1, n, mat, col){
    for (let i = 0; i < n; i++){
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      cuad([cx+r0*Math.cos(a),y0,cz+r0*Math.sin(a)], [cx+r0*Math.cos(b),y0,cz+r0*Math.sin(b)],
           [cx+r1*Math.cos(b),y1,cz+r1*Math.sin(b)], [cx+r1*Math.cos(a),y1,cz+r1*Math.sin(a)], mat, col);
    }
  }
  function cupula(cx, cz, y0, rx, rz, h, a0, a1, n, m, e){
    const f = v => (v < 0 ? -1 : 1) * Math.pow(Math.abs(v), e);
    const P = (i, j) => {
      const a = a0 + (a1 - a0) * i / n, q = j / m * Math.PI / 2;
      const r = Math.max(0.03, Math.cos(q));
      return [cx + rx * r * f(Math.cos(a)), y0 + h * Math.sin(q), cz + rz * r * f(Math.sin(a))];
    };
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++)
      cuad(P(i,j), P(i+1,j), P(i+1,j+1), P(i,j+1), 'liso', i % 2 ? AZUL1 : AZUL2);
  }

  // ---------- nave ----------
  caja(1.4, 10.6, 0, 4.25, FZ, 5.6, 'liso', BLANCO);
  caja(1.3, 1.45, 4.05, 4.22, 1.85, 5.5, 'liso', OCRE);
  caja(10.55, 10.7, 4.05, 4.22, 1.85, 5.5, 'liso', OCRE);
  {
    const n = 34, z0 = 1.8, z1 = 8.55;
    for (let i = 0; i < n; i++){
      const a = z0 + (z1 - z0) * i / n, b = z0 + (z1 - z0) * (i + 1) / n;
      const col = i % 2 ? TEJA1 : TEJA2;
      cuad([1.25,4.2,a],[1.25,4.2,b],[6,7.1,b],[6,7.1,a],'concreto',col);
      cuad([10.75,4.2,a],[10.75,4.2,b],[6,7.1,b],[6,7.1,a],'concreto',col);
    }
    caja(5.9, 6.1, 7.0, 7.16, 4.0, 8.5, 'concreto', CUMB);
  }

  // ---------- gabled facade, both halves ----------
  const sy = d => 4.35 + (4.6 - d) * 0.79;
  for (const s of [-1, 1]){
    const X = d => CX + s * d;
    prisma(X(4.6), 0, sy(4.6), X(1.3), 0, sy(1.3), FZ, 1.88, 'liso', BLANCO);
    // outer white panel, slightly proud
    prisma(X(4.6), 0, sy(4.6), X(2.75), 0, sy(2.75), 1.4, FZ, 'liso', BLANCO);
    // exposed stone panel beside the tower
    prisma(X(2.75), 3.9, sy(2.75), X(1.3), 3.9, sy(1.3), 1.46, FZ, 'concreto', PIEDRA);
    // ochre coping
    prisma(X(4.72), sy(4.72) - 0.06, sy(4.72) + 0.16, X(1.35), sy(1.35) - 0.06, sy(1.35) + 0.16, 1.3, 1.95, 'liso', OCRE);
    // horizontal band
    caja(Math.min(X(2.8), X(1.4)), Math.max(X(2.8), X(1.4)), 3.76, 3.93, 1.38, FZ, 'liso', OCRE);
    // plinth
    caja(Math.min(X(4.62), X(1.6)), Math.max(X(4.62), X(1.6)), 0, 0.28, 1.36, FZ, 'concreto', 0xa7a39a);
  }
  // plaques to the right of the porch
  caja(7.85, 8.45, 1.95, 2.3, 1.46, FZ, 'liso', 0x8b8d8b);
  caja(7.8, 8.4, 1.5, 1.85, 1.46, FZ, 'liso', 0xa39c8c);

  // ---------- tower (slightly tapered) ----------
  {
    const b = 1.65, t = 1.4, z0 = TZ, z1 = 4.1, h = 8.45;
    cuad([CX-b,0,z0],[CX+b,0,z0],[CX+t,h,z0],[CX-t,h,z0],'liso',BLANCO);
    cuad([CX-b,0,z1],[CX+b,0,z1],[CX+t,h,z1],[CX-t,h,z1],'liso',BLANCO);
    cuad([CX-b,0,z0],[CX-b,0,z1],[CX-t,h,z1],[CX-t,h,z0],'liso',BLANCO);
    cuad([CX+b,0,z0],[CX+b,0,z1],[CX+t,h,z1],[CX+t,h,z0],'liso',BLANCO);
    caja(CX-1.5, CX+1.5, 8.35, 8.58, 1.2, 4.2, 'liso', OCRE);
    caja(CX-1.64, CX+1.64, 8.58, 8.8, 1.06, 4.34, 'liso', OCRE);
    caja(CX-1.3, CX+1.3, 8.8, 8.95, 1.4, 4.0, 'liso', BLANCO);
    caja(CX-1.55, CX+1.55, 3.76, 3.93, 1.24, TZ + 0.02, 'liso', OCRE);
  }
  // twin windows and oculus
  ventana('frente', 4.76, 5.56, 4.95, 5.95, TZ, {vidrio: VID, marco: OSC, nx: 2, ny: 2, grosor: 0.05});
  ventana('frente', 6.44, 7.24, 4.95, 5.95, TZ, {vidrio: VID, marco: OSC, nx: 2, ny: 2, grosor: 0.05});
  arco('frente', CX, 0.46, 5.44, 5.67, TZ, 0.025, 'liso', OCRE);
  arco('frente', CX, 0.28, 5.44, 5.58, TZ, 0.045, 'vidrio', VID);
  for (let i = 0; i < 8; i++){
    const a = -Math.cos(Math.PI*i/8), b = -Math.cos(Math.PI*(i+1)/8);
    const c = Math.sin(Math.PI*i/8), d = Math.sin(Math.PI*(i+1)/8);
    cuad([CX+a*0.23,5.44,TZ-0.025],[CX+b*0.23,5.44,TZ-0.025],[CX+b*0.23,5.44-d*0.23,TZ-0.025],[CX+a*0.23,5.44-c*0.23,TZ-0.025],'liso',OCRE);
    cuad([CX+a*0.14,5.44,TZ-0.045],[CX+b*0.14,5.44,TZ-0.045],[CX+b*0.14,5.44-d*0.14,TZ-0.045],[CX+a*0.14,5.44-c*0.14,TZ-0.045],'vidrio',VID);
  }
  // niche with statue
  arco('frente', CX, 0.96, 6.3, 8.25, TZ, 0.05, 'liso', OCRE);
  caja(CX-0.64, CX+0.64, 6.32, 6.62, TZ-0.08, TZ, 'liso', OCRE);
  caja(CX-0.54, CX+0.54, 6.62, 6.85, TZ-0.07, TZ, 'liso', OCRE);
  caja(CX-0.36, CX+0.36, 6.08, 6.34, TZ-0.1, TZ, 'liso', OCRE);
  caja(CX-0.2, CX+0.2, 5.92, 6.1, TZ-0.08, TZ, 'liso', OCRE);
  arco('frente', CX, 0.7, 6.6, 8.1, TZ, 0.09, 'vidrio', 0x3a4850);
  caja(CX-0.17, CX+0.17, 6.6, 6.75, TZ-0.16, TZ, 'liso', 0x9a9484);
  caja(CX-0.13, CX+0.13, 6.75, 7.42, TZ-0.15, TZ, 'liso', 0xc6cbc8);
  caja(CX-0.07, CX+0.07, 7.42, 7.6, TZ-0.14, TZ, 'liso', 0xd0c4b2);

  // ---------- domes and lantern ----------
  const T = 2 * Math.PI;
  tronco(CX, CZ, 8.9, 1.27, 9.02, 1.27, 24, 'liso', AZUL1);
  cupula(CX, CZ, 9.0, 1.27, 1.27, 0.9, 0, T, 24, 6, 1);
  tronco(CX, CZ, 9.5, 0.66, 10.6, 0.66, 16, 'liso', BLANCO);
  caja(CX-0.33, CX+0.33, 9.6, 10.6, CZ-0.68, CZ+0.68, 'liso', BLANCO);
  caja(CX-0.68, CX+0.68, 9.6, 10.6, CZ-0.33, CZ+0.33, 'liso', BLANCO);
  ventana('frente', CX-0.27, CX+0.27, 9.93, 10.5, CZ-0.68, {vidrio: VID, marco: OSC, grosor: 0.04, saliente: 0.03, nx: 2});
  ventana('fondo', CX-0.27, CX+0.27, 9.93, 10.5, CZ+0.68, {vidrio: VID, marco: OSC, grosor: 0.04, saliente: 0.03, nx: 2});
  ventana('izq', CZ-0.27, CZ+0.27, 9.93, 10.5, CX-0.68, {vidrio: VID, marco: OSC, grosor: 0.04, saliente: 0.03, nx: 2});
  ventana('der', CZ-0.27, CZ+0.27, 9.93, 10.5, CX+0.68, {vidrio: VID, marco: OSC, grosor: 0.04, saliente: 0.03, nx: 2});
  tronco(CX, CZ, 10.58, 0.66, 10.72, 0.82, 16, 'liso', BLANCO);
  tronco(CX, CZ, 10.72, 0.82, 10.86, 0.82, 16, 'liso', BLANCO);
  cupula(CX, CZ, 10.86, 0.82, 0.82, 0.62, 0, T, 20, 5, 1);
  tronco(CX, CZ, 11.25, 0.37, 11.85, 0.37, 14, 'liso', BLANCO);
  tronco(CX, CZ, 11.85, 0.37, 11.95, 0.48, 14, 'liso', BLANCO);
  tronco(CX, CZ, 11.95, 0.48, 12.2, 0.27, 14, 'liso', AZUL2);
  tronco(CX, CZ, 12.2, 0.27, 12.5, 0.04, 14, 'liso', AZUL1);
  // cross
  caja(CX-0.07, CX+0.07, 12.42, 12.56, CZ-0.07, CZ+0.07, 'metal', 0x5c5a55);
  caja(CX-0.025, CX+0.025, 12.5, 13.3, CZ-0.025, CZ+0.025, 'metal', 0x5c5a55);
  caja(CX-0.25, CX+0.25, 12.98, 13.03, CZ-0.025, CZ+0.025, 'metal', 0x5c5a55);

  // ---------- stone entrance porch ----------
  {
    const x0 = 4.7, x1 = 7.3, z0 = 0.3, z1 = 0.6, r = 0.55, ys = 1.5, yt = 2.68, n = 10;
    caja(x0, CX-r, 0, yt, z0, z1, 'concreto', PIEDRA2);
    caja(CX+r, x1, 0, yt, z0, z1, 'concreto', PIEDRA2);
    for (let i = 0; i < n; i++){
      const a = Math.PI*i/n, b = Math.PI*(i+1)/n;
      const ua = -Math.cos(a), ub = -Math.cos(b), va = Math.sin(a), vb = Math.sin(b);
      prisma(CX+ua*r, ys+va*r, yt, CX+ub*r, ys+vb*r, yt, z0, z1, 'concreto', PIEDRA2);
      // light voussoirs
      const R = r + 0.17, zz = z0 - 0.025, col = i % 2 ? 0xd9d0bb : 0xc8bda5;
      cuad([CX+ua*r,ys+va*r,zz],[CX+ub*r,ys+vb*r,zz],[CX+ub*R,ys+vb*R,zz],[CX+ua*R,ys+va*R,zz],'concreto',col);
    }
    for (let k = 0; k < 6; k++){
      const col = k % 2 ? 0xd9d0bb : 0xc8bda5;
      caja(CX-r-0.17, CX-r, k*0.25, (k+1)*0.25, z0-0.025, z0, 'concreto', col);
      caja(CX+r, CX+r+0.17, k*0.25, (k+1)*0.25, z0-0.025, z0, 'concreto', col);
    }
    // sides, with open passages
    for (const a of [x0, x1-0.3]){
      caja(a, a+0.3, 1.95, yt, z1, TZ+0.02, 'concreto', PIEDRA2);
      caja(a, a+0.3, 0, 1.95, 1.18, TZ+0.02, 'concreto', PIEDRA2);
      caja(a, a+0.3, 1.75, 1.95, z1, 0.72, 'concreto', PIEDRA2);
      caja(a, a+0.3, 1.75, 1.95, 1.06, 1.18, 'concreto', PIEDRA2);
    }
    // scattered stones on the front
    for (let k = 0; k < 7; k++){
      const y = 0.12 + k*0.35, d = (k % 2) * 0.12;
      caja(x0+0.05+d, x0+0.33+d, y, y+0.2, z0-0.015, z0, 'concreto', k % 3 ? 0xbca37e : 0x8f795c);
      caja(x1-0.36-d, x1-0.08-d, y+0.08, y+0.27, z0-0.015, z0, 'concreto', k % 3 ? 0x957f62 : 0xc4b08d);
    }
    // dark glazed door in a timber frame
    arco('frente', CX, 1.36, 0, 2.28, TZ, 0.02, 'liso', 0x6a4a30);
    arco('frente', CX, 1.18, 0, 2.18, TZ, 0.04, 'vidrio', 0x2a221d);
    caja(CX-0.03, CX+0.03, 0, 2.17, TZ-0.06, TZ, 'liso', 0x3b281d);
    caja(CX-0.59, CX+0.59, 0, 0.14, TZ-0.06, TZ, 'liso', 0x3b281d);
    caja(CX-0.59, CX+0.59, 1.52, 1.58, TZ-0.06, TZ, 'liso', 0x3b281d);
    // curved blue canopy
    caja(4.52, 7.48, 2.64, 2.78, 0.14, TZ+0.02, 'liso', OCRE);
    caja(4.47, 7.53, 2.78, 2.86, 0.08, TZ+0.02, 'liso', AZUL1);
    cupula(CX, TZ+0.02, 2.86, 1.52, 1.22, 0.86, Math.PI, 2*Math.PI, 20, 6, 0.7);
  }

  // ---------- rear transept with hipped tile roof ----------
  caja(0.25, 11.75, 0, 4.6, 5.5, 11.65, 'liso', BLANCO);
  caja(0.1, 11.9, 4.42, 4.6, 5.36, 11.8, 'liso', OCRE);
  caja(0.21, 11.79, 0, 0.28, 5.46, 11.69, 'concreto', 0xa7a39a);
  {
    const z0 = 5.25, z1 = 11.9, zm = (z0+z1)/2, y0 = 4.58, H = 2.62, hx = 2.6;
    const nx = 60, nz = 34;
    const tx = x => Math.max(0.005, Math.min(1, x/hx, (12-x)/hx));
    for (let i = 0; i < nx; i++){
      const a = 12*i/nx, b = 12*(i+1)/nx, ta = tx(a), tb = tx(b), col = i % 2 ? TEJA1 : TEJA2;
      cuad([a,y0,z0],[b,y0,z0],[b,y0+H*tb,z0+(zm-z0)*tb],[a,y0+H*ta,z0+(zm-z0)*ta],'concreto',col);
      cuad([a,y0,z1],[b,y0,z1],[b,y0+H*tb,z1-(z1-zm)*tb],[a,y0+H*ta,z1-(z1-zm)*ta],'concreto',col);
    }
    const tz = z => Math.max(0.005, Math.min(1, (z-z0)/(zm-z0), (z1-z)/(z1-zm)));
    for (let i = 0; i < nz; i++){
      const a = z0+(z1-z0)*i/nz, b = z0+(z1-z0)*(i+1)/nz, ta = tz(a), tb = tz(b), col = i % 2 ? TEJA1 : TEJA2;
      cuad([0,y0,a],[0,y0,b],[hx*tb,y0+H*tb,b],[hx*ta,y0+H*ta,a],'concreto',col);
      cuad([12,y0,a],[12,y0,b],[12-hx*tb,y0+H*tb,b],[12-hx*ta,y0+H*ta,a],'concreto',col);
    }
    caja(hx-0.05, 12-hx+0.05, y0+H-0.08, y0+H+0.07, zm-0.1, zm+0.1, 'concreto', CUMB);
    techo(0.02, 11.98, z0+0.02, z1-0.02, y0, 'liso', OCRE);
  }
  // arched windows
  ventanaArco('frente', 0.81, 0.86, 0.75, 4.1, 5.5);
  ventanaArco('frente', 11.19, 0.86, 0.75, 4.1, 5.5);
  for (const z of [7.2, 9.9]){
    ventanaArco('izq', z, 0.95, 0.75, 4.1, 0.25);
    ventanaArco('der', z, 0.95, 0.75, 4.1, 11.75);
  }
  for (const x of [2.6, 6, 9.4]) ventanaArco('fondo', x, 0.85, 1.5, 3.6, 11.65);
}
