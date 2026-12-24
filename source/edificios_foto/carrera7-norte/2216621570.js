// The photos mainly show the brick perimeter wall; the small volume on this lot is mostly hidden.
// Brick, soldier-course coping, green arched door and barred window follow the photos;
// the exact position of the openings and the hidden sides are inferred.
export const medidas = { ancho: 7.6, fondo: 7.5, alto: 2.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const P = [[7.3,2.0],[5.1,0.0],[2.1,0.0],[0.1,1.9],[0.0,5.4],[2.1,7.5],[5.3,7.5],[7.6,5.0]];
  const N = P.length, CX = 3.7, CZ = 3.75;
  const LADR = 0xa5694c, LADR2 = 0x8f583f, COP1 = 0x9c5a42, COP2 = 0x84493a;
  const CONC = 0x99928a, VERDE = 0x24452f, VERDE2 = 0x1a3323, REJA = 0x2b2c2b, VID = 0x3b464b;
  const esc = f => P.map(p => [CX + (p[0]-CX)*f, CZ + (p[1]-CZ)*f]);
  const W = esc(0.975);   // wall faces, slightly behind the coping
  const I = esc(0.90);    // inner edge of the parapet
  const ZF = W[1][1];     // front wall plane
  const HR = 2.58, H0 = 2.55, H = 2.8;

  // Solid core
  caja(2.2, 5.0, 0, 2.5, ZF+0.04, 7.36, 'ladrillo', LADR);

  // Point on wall edge i, at parameter t, pushed outwards by off
  function pt(i, t, off){
    const a = W[i], b = W[(i+1)%N];
    const dx = b[0]-a[0], dz = b[1]-a[1], L = Math.sqrt(dx*dx+dz*dz);
    let nx = dz/L, nz = -dx/L;
    if (nx*(a[0]-CX) + nz*(a[1]-CZ) < 0) { nx = -nx; nz = -nz; }
    return [a[0]+dx*t+nx*off, a[1]+dz*t+nz*off];
  }
  function panel(i, t0, t1, y0, y1, off, mat, col){
    const a = pt(i,t0,off), b = pt(i,t1,off);
    cuad([a[0],y0,a[1]], [b[0],y0,b[1]], [b[0],y1,b[1]], [a[0],y1,a[1]], mat, col);
  }

  for (let i = 0; i < N; i++){
    const j = (i+1)%N;
    const a = P[i], b = P[j], c = I[i], d = I[j], w = W[i], v = W[j];
    const L = Math.sqrt((b[0]-a[0])*(b[0]-a[0]) + (b[1]-a[1])*(b[1]-a[1]));
    // Wall and stained base
    panel(i, 0, 1, 0, H0, 0, 'ladrillo', LADR);
    panel(i, 0, 1, 0, 0.16, 0.015, 'concreto', 0x786d63);
    // Underside of the coping
    cuad([w[0],H0,w[1]], [v[0],H0,v[1]], [b[0],H0,b[1]], [a[0],H0,a[1]], 'ladrillo', LADR2);
    // Soldier-course coping, brick by brick
    const n = Math.max(4, Math.round(L/0.16));
    for (let k = 0; k < n; k++){
      const s = k/n, e = (k+1)/n, col = k%2 ? COP1 : COP2;
      const m = (p, q, t) => [p[0]+(q[0]-p[0])*t, p[1]+(q[1]-p[1])*t];
      const o0 = m(a,b,s), o1 = m(a,b,e), i0 = m(c,d,s), i1 = m(c,d,e);
      cuad([o0[0],H0,o0[1]], [o1[0],H0,o1[1]], [o1[0],H,o1[1]], [o0[0],H,o0[1]], 'liso', col);
      cuad([o0[0],H,o0[1]], [o1[0],H,o1[1]], [i1[0],H,i1[1]], [i0[0],H,i0[1]], 'liso', col);
    }
    // Inner face of the parapet
    cuad([c[0],H0,c[1]], [d[0],H0,d[1]], [d[0],H,d[1]], [c[0],H,c[1]], 'ladrillo', LADR2);
  }

  // Flat roof, split into quads that follow the outline
  const r = k => [W[k][0], HR, W[k][1]];
  cuad(r(0), r(1), r(2), r(3), 'concreto', CONC);
  cuad(r(0), r(3), r(4), r(7), 'concreto', CONC);
  cuad(r(7), r(4), r(5), r(6), 'concreto', CONC);

  // Toothed brick piers at the ends of the front
  for (let k = 0; k < 15; k++){
    const y0 = 0.16 + k*0.159, y1 = y0 + 0.159;
    const w = k%2 ? 0.24 : 0.33;
    const col = k%2 ? LADR2 : LADR;
    caja(2.15, 2.15+w, y0, y1, 0.025, ZF+0.02, 'ladrillo', col);
    caja(5.05-w, 5.05, y0, y1, 0.025, ZF+0.02, 'ladrillo', col);
  }

  // Green arched door with a projecting brick surround
  const dx = 3.0, R = 0.36, RO = 0.48, YS = 1.68, zd = ZF-0.012, zs = 0.02;
  pano('frente', dx-R, dx+R, 0, YS, zd, 'metal', VERDE);
  caja(dx-RO, dx-R, 0, YS, zs, ZF+0.02, 'ladrillo', LADR2);
  caja(dx+R, dx+RO, 0, YS, zs, ZF+0.02, 'ladrillo', LADR2);
  const S = 12;
  for (let k = 0; k < S; k++){
    const t0 = Math.PI*k/S, t1 = Math.PI*(k+1)/S;
    const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    cuad([dx,YS,zd], [dx+R*c0,YS+R*s0,zd], [dx+R*(c0+c1)/2,YS+R*(s0+s1)/2,zd], [dx+R*c1,YS+R*s1,zd], 'metal', VERDE);
    cuad([dx+R*c0,YS+R*s0,zs], [dx+RO*c0,YS+RO*s0,zs], [dx+RO*c1,YS+RO*s1,zs], [dx+R*c1,YS+R*s1,zs], 'liso', k%2 ? COP1 : COP2);
    cuad([dx+R*c0,YS+R*s0,zs], [dx+R*c1,YS+R*s1,zs], [dx+R*c1,YS+R*s1,ZF], [dx+R*c0,YS+R*s0,ZF], 'ladrillo', LADR2);
    cuad([dx+RO*c0,YS+RO*s0,zs], [dx+RO*c1,YS+RO*s1,zs], [dx+RO*c1,YS+RO*s1,ZF], [dx+RO*c0,YS+RO*s0,ZF], 'ladrillo', LADR2);
  }
  for (let k = 1; k < 6; k++){
    const x = dx - R + k*2*R/6;
    caja(x-0.012, x+0.012, 0.04, YS, zd-0.02, zd+0.01, 'metal', VERDE2);
  }
  caja(dx-R, dx+R, 1.0, 1.06, zd-0.025, zd+0.01, 'metal', VERDE2);
  caja(dx+0.24, dx+0.29, 0.9, 1.0, zd-0.05, zd+0.01, 'metal', 0x8d8d86);

  // Barred front window
  ventana('frente', 3.6, 4.65, 0.9, 2.05, ZF, {vidrio: VID, marco: REJA, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
  for (let k = 0; k <= 9; k++){
    const x = 3.62 + k*1.01/9;
    caja(x-0.01, x+0.01, 0.9, 2.05, 0.02, 0.05, 'metal', REJA);
  }
  for (const y of [0.92, 1.47, 2.0]) caja(3.6, 4.65, y, y+0.025, 0.015, 0.05, 'metal', REJA);
  caja(3.54, 4.71, 0.82, 0.9, 0.01, ZF+0.02, 'ladrillo', LADR2);
  caja(3.54, 4.71, 2.05, 2.2, 0.03, ZF+0.02, 'ladrillo', COP2);

  // Barred windows on the oblique and side walls (inferred)
  function ventanaOblicua(i, t0, t1, y0, y1){
    const g = 0.025;
    panel(i, t0-g, t1+g, y0-0.07, y1+0.07, 0.015, 'metal', REJA);
    panel(i, t0, t1, y0, y1, 0.028, 'vidrio', VID);
    const n = 8;
    for (let k = 1; k < n; k++){
      const t = t0 + (t1-t0)*k/n;
      panel(i, t-0.004, t+0.004, y0, y1, 0.042, 'metal', REJA);
    }
    panel(i, t0, t1, (y0+y1)/2-0.015, (y0+y1)/2+0.015, 0.045, 'metal', REJA);
    panel(i, t0-0.04, t1+0.04, y0-0.15, y0-0.07, 0.035, 'ladrillo', LADR2);
  }
  ventanaOblicua(0, 0.3, 0.7, 0.95, 2.05);
  ventanaOblicua(2, 0.3, 0.7, 0.95, 2.05);
  ventanaOblicua(3, 0.34, 0.66, 0.95, 2.05);
  ventanaOblicua(7, 0.32, 0.68, 0.95, 2.05);
  ventanaOblicua(5, 0.36, 0.64, 1.25, 2.05);
}
