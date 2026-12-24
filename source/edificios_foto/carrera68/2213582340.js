export const medidas = { ancho: 28.3, fondo: 85.9, alto: 23.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x74777c, LONA = 0x2b2c30, LONA2 = 0x383a3f, MUSGO = 0x57503c;
  const LADR = 0x9c614a, BLANCO = 0xd3d1ca, ACERO = 0xc4bfb4, OXIDO = 0x9b8878, VERDE = 0x24483a, ROJO = 0xa23a35;

  // bar between two points: two crossed strips
  const barra = (p, q, w, mat, col) => {
    const d = [q[0]-p[0], q[1]-p[1], q[2]-p[2]];
    const L = Math.hypot(d[0], d[1], d[2]);
    const u = [d[0]/L, d[1]/L, d[2]/L];
    const r = Math.abs(u[1]) > 0.8 ? [1,0,0] : [0,1,0];
    let a = [u[1]*r[2]-u[2]*r[1], u[2]*r[0]-u[0]*r[2], u[0]*r[1]-u[1]*r[0]];
    const m = Math.hypot(a[0], a[1], a[2]);
    a = [a[0]/m, a[1]/m, a[2]/m];
    const b = [u[1]*a[2]-u[2]*a[1], u[2]*a[0]-u[0]*a[2], u[0]*a[1]-u[1]*a[0]];
    const h = w/2;
    for (const n of [a, b]) {
      cuad([p[0]-n[0]*h, Math.max(0,p[1]-n[1]*h), p[2]-n[2]*h],
           [q[0]-n[0]*h, Math.max(0,q[1]-n[1]*h), q[2]-n[2]*h],
           [q[0]+n[0]*h, q[1]+n[1]*h, q[2]+n[2]*h],
           [p[0]+n[0]*h, p[1]+n[1]*h, p[2]+n[2]*h], mat, col);
    }
  };
  const mix = (a, b, t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t];
  const muro = (a, b, h, mat, col) =>
    cuad([a[0],0,a[1]], [b[0],0,b[1]], [b[0],h,b[1]], [a[0],h,a[1]], mat, col);

  // ---------- MAIN HOUSE ----------
  caja(6.3, 17.2, 0, 3.1, 2.6, 20, 'liso', 0x5c5854);
  // solid grey wall at the right of the front
  caja(11.8, 17.2, 0, 3.2, 1.25, 2.7, 'liso', GRIS);
  caja(11.75, 17.25, 3.2, 3.27, 1.2, 2.7, 'metal', 0x8b8d90);
  for (let i = 1; i < 5; i++) pano('frente', 11.8+i*1.08-0.015, 11.8+i*1.08+0.015, 0, 3.2, 1.235, 'liso', 0x5f6267);
  // graffiti
  const g = [[14.2,1.0],[14.5,1.8],[14.8,0.9],[15.1,1.7],[15.0,0.8],[15.5,1.5],[15.8,0.9],[16.2,1.2],[15.3,0.6],[14.4,0.7]];
  for (let i = 0; i < g.length-1; i++) {
    const a = g[i], b = g[i+1];
    cuad([a[0],a[1],1.22],[b[0],b[1],1.22],[b[0]+0.05,b[1]+0.06,1.22],[a[0]+0.05,a[1]+0.06,1.22],'liso',0xd8dadb);
  }
  // front enclosure: grey base and black cloth
  caja(6.35, 11.85, 0, 0.75, 0.62, 0.76, 'liso', 0x6f7175);
  caja(6.35, 11.85, 0.75, 2.05, 0.65, 0.73, 'liso', 0x25262a);
  caja(11.75, 11.87, 0, 2.05, 0.62, 1.3, 'liso', GRIS);
  caja(6.35, 6.45, 0, 2.05, 0.7, 2.65, 'liso', 0x25262a);
  for (let i = 0; i <= 5; i++) {
    const x = 6.4 + i*1.07;
    caja(x, x+0.07, 0, 2.25, 0.59, 0.66, 'metal', 0x4b4540);
  }
  // recessed full-height glazing and timber posts beneath the eave
  rejilla(6.4, 11.75, 0.3, 3.05, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.6, {vidrio: 0x39444b, marco: 0x5a3b2e, nx: 2, ny: 2});
  }, {margenX: 0.06, margenY: 0.02});
  for (let i = 0; i < 4; i++) {
    const x = 6.4 + i*1.75;
    caja(x, x+0.12, 0, 3.1, 2.1, 2.22, 'liso', 0x4a352b);
  }
  // eaves
  caja(5.9, 17.4, 3.08, 3.24, 2.0, 20.5, 'liso', 0x3a302b);
  pano('frente', 11.2, 14.0, 3.06, 3.32, 1.96, 'liso', ROJO);
  // side windows and doors
  for (let i = 0; i < 4; i++) {
    const z = 5 + i*3.7;
    ventana('der', z, z+1.6, 1.0, 2.5, 17.2, {vidrio: 0x3b464c, marco: 0x5a3b2e, nx: 2});
    ventana('izq', z, z+1.6, 1.0, 2.5, 6.3, {vidrio: 0x3b464c, marco: 0x5a3b2e, nx: 2});
  }
  pano('der', 2.7, 3.6, 0, 3.05, 17.23, 'ladrillo', LADR);
  pano('der', 17.9, 18.9, 0, 2.2, 17.23, 'metal', 0x5a5d60);

  // hipped roof covered by black tarpaulin
  const A=[5.9,3.24,2.0], B=[17.4,3.24,2.0], C=[17.4,3.24,20.5], D=[5.9,3.24,20.5];
  const R1=[11.5,5.7,7.2], R2=[11.8,5.45,15.5];
  cuad(A, B, R1, R1, 'liso', LONA2);
  cuad(B, C, R2, R1, 'liso', LONA);
  cuad(C, D, R2, R2, 'liso', LONA);
  cuad(D, A, R1, R2, 'liso', LONA);
  const parche = (p0, p1, q0, q1, s0, s1, t0, t1, col) => {
    const f = (s, t) => { const v = mix(mix(p0,p1,s), mix(q0,q1,s), t); return [v[0], v[1]+0.05, v[2]]; };
    cuad(f(s0,t0), f(s1,t0), f(s1,t1), f(s0,t1), 'liso', col);
  };
  // mossy old tiles showing below the tarp
  parche(A, B, R1, R1, 0.30, 0.98, 0.02, 0.42, MUSGO);
  parche(A, B, R1, R1, 0.05, 0.28, 0.05, 0.30, 0x44403a);
  parche(B, C, R1, R2, 0.02, 0.55, 0.02, 0.38, MUSGO);
  parche(B, C, R1, R2, 0.60, 0.95, 0.02, 0.30, 0x4a463a);
  parche(D, A, R2, R1, 0.45, 0.95, 0.05, 0.35, 0x45413a);
  // tarp folds and ridges
  barra(R1, R2, 0.32, 'liso', 0x202125);
  barra(A, R1, 0.2, 'liso', 0x202125);
  barra(B, R1, 0.2, 'liso', 0x202125);
  barra(C, R2, 0.2, 'liso', 0x202125);
  barra(D, R2, 0.2, 'liso', 0x202125);
  for (let i = 1; i < 8; i++) {
    const s = i/8;
    barra(mix(mix(B,C,s), mix(R1,R2,s), 0.4), mix(R1,R2,s), 0.13, 'liso', 0x222327);
    barra(mix(mix(A,D,s), mix(R1,R2,s), 0.3), mix(R1,R2,s), 0.13, 'liso', 0x222327);
    barra(mix(mix(A,B,s), R1, 0.42), mix(mix(A,B,s), R1, 0.9), 0.1, 'liso', 0x222327);
  }
  // bulges along the ridge
  for (let i = 0; i < 3; i++) {
    const z = 8.5 + i*2.6;
    caja(11.35, 12.0, 5.2, 5.82-i*0.07, z, z+0.8, 'liso', 0x26272b);
  }

  // ---------- REAR WING ----------
  caja(3.4, 15.5, 0, 3.0, 20, 34, 'liso', 0x77726a);
  inclinado(3.1, 15.7, 3.0, 19.95, 4.6, 27, 'liso', 0x393a3e);
  cuad([3.1,3.0,34.2],[15.7,3.0,34.2],[15.7,4.6,27],[3.1,4.6,27],'liso',0x4a3d38);
  cuad([3.4,3.0,20],[3.4,3.0,34],[3.4,4.6,27],[3.4,4.6,27],'liso',0x77726a);
  cuad([15.5,3.0,20],[15.5,3.0,34],[15.5,4.6,27],[15.5,4.6,27],'ladrillo',LADR);
  // glazed front of the part that shows to the left of the house
  ventana('frente', 3.6, 6.15, 0.4, 2.8, 20, {vidrio: 0x3b464c, marco: 0x6b6762, nx: 3, ny: 2});
  for (let i = 0; i < 4; i++) {
    const z = 21.3 + i*3.1;
    ventana('izq', z, z+1.6, 1.0, 2.4, 3.4, {vidrio: 0x3b464c, marco: 0x6b6762, nx: 2});
  }
  for (let i = 0; i < 3; i++) ventana('fondo', 4.6+i*3.6, 6.4+i*3.6, 1.0, 2.4, 34, {vidrio: 0x3b464c, marco: 0x6b6762, nx: 2});

  // ---------- WHITE ARCHED CANOPY ----------
  const n = 10, x0 = 15.6, x1 = 19.6, xc = (x0+x1)/2, ra = (x1-x0)/2;
  for (let i = 0; i < n; i++) {
    const a = Math.PI*i/n, b = Math.PI*(i+1)/n;
    const xa = xc-ra*Math.cos(a), xb = xc-ra*Math.cos(b);
    const ya = 2.7+1.35*Math.sin(a), yb = 2.7+1.35*Math.sin(b);
    cuad([xa,ya,21.5],[xb,yb,21.5],[xb,yb,33.5],[xa,ya,33.5],'liso',0xd5cfc2);
    cuad([xa,2.7,33.5],[xb,2.7,33.5],[xb,yb,33.5],[xa,ya,33.5],'liso',0xb8b0a2);
    barra([xa,ya,21.5],[xb,yb,21.5],0.12,'metal',0x9b968c);
  }
  for (let i = 0; i < 4; i++) {
    const z = 21.5 + i*3.96;
    caja(15.55, 15.67, 0, 2.75, z, z+0.12, 'metal', 0x8f8b83);
    caja(19.5, 19.62, 0, 2.75, z, z+0.12, 'metal', 0x8f8b83);
  }
  pano('fondo', 15.6, 19.6, 0, 2.7, 33.5, 'ladrillo', LADR);
  pano('frente', 15.6, 19.6, 0, 2.7, 33.45, 'ladrillo', LADR);
  // glazed screen at the end of the canopy
  ventana('frente', 15.75, 19.45, 0.25, 2.6, 33.45, {vidrio: 0x45525a, marco: 0x55585a, nx: 4, ny: 2});

  // brick wall closing the garden, red awning and small shed
  caja(17.2, 21.3, 0, 2.4, 19.4, 19.6, 'ladrillo', LADR);
  caja(17.2, 21.3, 2.4, 2.48, 19.36, 19.64, 'concreto', 0x9a8f83);
  inclinado(17.3, 19.4, 2.45, 19.5, 3.0, 21.6, 'liso', ROJO);
  caja(19.7, 21.0, 0, 2.6, 18.2, 19.45, 'metal', 0x7d8385);
  pano('frente', 19.95, 20.75, 0, 2.1, 18.17, 'metal', 0x61686b);

  // ---------- BRICK WAREHOUSE AT THE BACK ----------
  caja(14.4, 21.1, 0, 4.0, 39.5, 56.5, 'ladrillo', LADR);
  const xm = 17.75;
  cuad([14.3,4.0,39.4],[xm,5.2,39.4],[xm,5.2,56.6],[14.3,4.0,56.6],'metal',0xa7a59e);
  cuad([21.2,4.0,39.4],[xm,5.2,39.4],[xm,5.2,56.6],[21.2,4.0,56.6],'metal',0x9d9b94);
  for (const z of [39.5, 56.5]) cuad([14.4,4,z],[21.1,4,z],[xm,5.2,z],[xm,5.2,z],'ladrillo',LADR);
  // industrial glazed front
  ventana('frente', 14.75, 20.75, 0.25, 3.8, 39.5, {vidrio: 0x45525a, marco: 0x55585a, nx: 6, ny: 3});
  for (let i = 0; i < 4; i++) {
    ventana('der', 41+i*4, 43+i*4, 2.4, 3.4, 21.1, {vidrio: 0x45525a, marco: 0x55585a, nx: 3});
    ventana('izq', 41+i*4, 43+i*4, 2.4, 3.4, 14.4, {vidrio: 0x45525a, marco: 0x55585a, nx: 3});
  }
  caja(20.95, 23.8, 0, 2.8, 57.4, 82, 'ladrillo', 0x94604c);
  caja(20.9, 23.9, 2.8, 2.95, 57.35, 82.1, 'metal', 0x8d8b85);
  for (let i = 0; i < 5; i++) ventana('der', 59+i*4.6, 60.8+i*4.6, 1.0, 2.2, 23.8, {vidrio: 0x45525a, marco: 0x55585a, nx: 2});

  // ---------- BOUNDARY WALLS ----------
  const lind = [[27.85,3.9],[21.05,20.7],[19.75,29.6],[28.1,85.6],[15.2,85.6],[20.45,82.7],[20.85,57.2],[14.35,57.7],[13.35,46.55],[7.98,46.55],[9.33,37.1],[0.2,35.5]];
  for (let i = 0; i < lind.length-1; i++) {
    const a = lind[i], b = lind[i+1];
    muro(a, b, 2.3, 'ladrillo', LADR);
    barra([a[0],2.3,a[1]], [b[0],2.3,b[1]], 0.1, 'concreto', 0x9a8f83);
  }
  // left side: metal gate, then plain wall
  const izqP = (z) => [6.2-6.1*z/35.6, z];
  muro(izqP(0.6), izqP(16), 2.4, 'metal', 0x969ba0);
  muro(izqP(16), izqP(35.4), 2.4, 'liso', 0x8b8780);
  for (let i = 0; i <= 14; i++) {
    const p = izqP(0.7 + i*1.09);
    caja(p[0]+0.01, p[0]+0.09, 0, 2.5, p[1], p[1]+0.08, 'metal', 0x6f757a);
  }

  // ---------- GARDEN FENCE ----------
  caja(17.2, 23.5, 0, 0.4, 1.78, 1.98, 'concreto', 0xb9b6ad);
  baranda('frente', 17.2, 23.5, 0.4, 1.88, {alto: 1.9, color: VERDE, cada: 0.35});
  const F0 = [23.5,1.85], F1 = [27.8,3.8];
  muro(F0, F1, 0.4, 'concreto', 0xb9b6ad);
  for (let i = 0; i <= 12; i++) {
    const t = i/12, x = F0[0]+(F1[0]-F0[0])*t, z = F0[1]+(F1[1]-F0[1])*t;
    barra([x,0,z],[x,2.3,z], i%4 ? 0.03 : 0.08, 'metal', VERDE);
  }
  for (const y of [0.45, 1.35, 2.28]) barra([F0[0],y,F0[1]],[F1[0],y,F1[1]],0.05,'metal',VERDE);

  // ---------- WATER TOWER ----------
  const cx = 21.1, cz = 7.5, yTop = 19.7, hb = 3.4, ht = 1.34;
  const S = [[-1,-1],[1,-1],[1,1],[-1,1]];
  const pata = (k, y) => {
    const h = hb + (ht-hb)*y/yTop, s = S[k%4];
    return [cx+s[0]*h, y, cz+s[1]*h];
  };
  const niv = [0, 5.0, 10.0, 14.8, yTop];
  for (let k = 0; k < 4; k++) {
    const b = pata(k, 0);
    caja(b[0]-0.35, b[0]+0.35, 0, 0.35, b[2]-0.35, b[2]+0.35, 'concreto', 0x9b978e);
    barra(b, pata(k, yTop), 0.27, 'metal', ACERO);
    for (let j = 0; j < 4; j++) {
      if (j > 0) barra(pata(k, niv[j]), pata(k+1, niv[j]), 0.2, 'metal', j === 2 ? OXIDO : ACERO);
      barra(pata(k, niv[j]), pata(k+1, niv[j+1]), 0.05, 'metal', ACERO);
      barra(pata(k+1, niv[j]), pata(k, niv[j+1]), 0.05, 'metal', ACERO);
    }
  }
  for (let j = 1; j < 4; j++) {
    barra(pata(0, niv[j]), pata(2, niv[j]), 0.07, 'metal', ACERO);
    barra(pata(1, niv[j]), pata(3, niv[j]), 0.07, 'metal', ACERO);
  }
  // central riser and ladder
  caja(cx-0.18, cx+0.18, 0, 18.2, cz-0.18, cz+0.18, 'metal', BLANCO);
  for (const dx of [0.3, 0.75]) caja(cx+dx, cx+dx+0.06, 0, 18.75, cz-0.03, cz+0.03, 'metal', ACERO);
  for (let i = 0; i < 37; i++) pano('frente', cx+0.3, cx+0.8, 0.4+i*0.5, 0.45+i*0.5, cz-0.035, 'metal', ACERO);
  for (const y of niv.slice(1, 4)) caja(cx+0.1, cx+0.8, y, y+0.08, cz-0.05, cz+0.05, 'metal', ACERO);

  // tank: revolved profile
  const N = 24, RT = 1.95;
  const pt = (r, y, i) => {
    const a = 2*Math.PI*i/N;
    return [cx+r*Math.cos(a), y, cz+r*Math.sin(a)];
  };
  const perfil = [
    [0.05, 18.05, 0xb9b7b0], [0.75, 18.2, 0xbdbbb4], [1.35, 18.6, 0xc3c1ba], [1.78, 19.15, 0xcbc9c2],
    [RT, 19.75, BLANCO], [RT, 20.9, 0xdad8d2], [RT, 22.05, BLANCO], [RT, 23.2, 0xb5b3ad], [0.05, 23.6, 0]
  ];
  for (let j = 0; j < perfil.length-1; j++) {
    const p = perfil[j], q = perfil[j+1];
    for (let i = 0; i < N; i++) cuad(pt(p[0],p[1],i), pt(p[0],p[1],i+1), pt(q[0],q[1],i+1), pt(q[0],q[1],i), 'liso', p[2]);
  }
  for (let i = 0; i < N; i++) {
    // weld bands and rim
    for (const y of [20.9, 22.05, 23.18])
      cuad(pt(RT+0.03,y-0.04,i), pt(RT+0.03,y-0.04,i+1), pt(RT+0.03,y+0.04,i+1), pt(RT+0.03,y+0.04,i), 'metal', 0x918d85);
    // walkway
    cuad(pt(RT-0.05,19.75,i), pt(RT-0.05,19.75,i+1), pt(2.6,19.75,i+1), pt(2.6,19.75,i), 'metal', 0xa9a59b);
    cuad(pt(2.6,19.63,i), pt(2.6,19.63,i+1), pt(2.6,19.8,i+1), pt(2.6,19.8,i), 'metal', ACERO);
    for (const y of [20.25, 20.75]) barra(pt(2.58,y,i), pt(2.58,y,i+1), 0.05, 'metal', ACERO);
    barra(pt(2.58,19.7,i), pt(2.58,20.77,i), 0.05, 'metal', ACERO);
    if (i % 3 === 0) barra(pt(1.8,19.2,i), pt(2.58,19.7,i), 0.06, 'metal', ACERO);
  }
  // external pipe and tank ladder
  caja(cx-0.45, cx-0.27, 18.9, 23.3, cz-RT-0.12, cz-RT+0.2, 'metal', 0xc9c7c0);
  for (const dx of [0.35, 0.75]) caja(cx+dx, cx+dx+0.05, 19.75, 23.45, cz-RT-0.1, cz-RT+0.2, 'metal', ACERO);
  for (let i = 0; i < 9; i++) pano('frente', cx+0.35, cx+0.8, 20+i*0.38, 20.04+i*0.38, cz-RT-0.1, 'metal', ACERO);
}
