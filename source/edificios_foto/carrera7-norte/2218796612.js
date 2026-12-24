export const medidas = { ancho: 22.3, fondo: 49.5, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb87350, LAD2 = 0xa9654a, NAR = 0xc8713a, OSC = 0x25272a, VID = 0x5d6b75, CUB = 0x8a6a5a, REM = 0x8f5540;
  const D=[8.5,0.65], C=[21.6,5.55], X=[21.55,12], B=[21.5,19.7], A=[16.65,19.7], N=[21.4,30.3],
        M=[21.4,44.2], L=[16.5,49.1], K=[6.85,49.1], J=[0.4,43.5], I=[0.5,35.9], H=[10.4,32.8],
        G=[6.3,18.8], F=[0.6,11.1], E=[10.3,9.3];
  const lerp = (p,q,t) => [p[0]+(q[0]-p[0])*t, p[1]+(q[1]-p[1])*t];

  // Prism over a quadrilateral plan, with a roof slightly below its parapet
  function prisma(q, h, rec, color){
    const f = typeof h === 'function' ? h : () => h;
    for (let i=0;i<4;i++){
      const a=q[i], b=q[(i+1)%4];
      cuad([a[0],0,a[1]],[b[0],0,b[1]],[b[0],f(b),b[1]],[a[0],f(a),a[1]],'ladrillo',color);
    }
    const r = q.map(p => [p[0], f(p)-rec, p[1]]);
    cuad(r[0],r[1],r[2],r[3],'liso',CUB);
  }

  // Oblique wall reference: s runs left to right seen from outside, d is outward
  function muro(P,Q){
    const dx=Q[0]-P[0], dz=Q[1]-P[1], len=Math.sqrt(dx*dx+dz*dz), ux=dx/len, uz=dz/len;
    const pt=(s,y,d)=>[P[0]+ux*s+uz*d, y, P[1]+uz*s-ux*d];
    const panel=(s0,s1,y0,y1,d,mat,col)=>cuad(pt(s0,y0,d),pt(s1,y0,d),pt(s1,y1,d),pt(s0,y1,d),mat,col);
    const bloque=(s0,s1,y0,y1,d,mat,col)=>{
      panel(s0,s1,y0,y1,d,mat,col);
      cuad(pt(s0,y1,0),pt(s1,y1,0),pt(s1,y1,d),pt(s0,y1,d),mat,col);
      cuad(pt(s0,y0,0),pt(s1,y0,0),pt(s1,y0,d),pt(s0,y0,d),mat,col);
      cuad(pt(s0,y0,0),pt(s0,y0,d),pt(s0,y1,d),pt(s0,y1,0),mat,col);
      cuad(pt(s1,y0,0),pt(s1,y0,d),pt(s1,y1,d),pt(s1,y1,0),mat,col);
    };
    const vent=(s0,s1,y0,y1,nx,ny,col)=>{
      const g=0.07, e=0.08;
      panel(s0,s1,y0,y1,0.03,'vidrio',col||VID);
      bloque(s0,s1,y0,y0+g,e,'metal',OSC);
      bloque(s0,s1,y1-g,y1,e,'metal',OSC);
      bloque(s0,s0+g,y0,y1,e,'metal',OSC);
      bloque(s1-g,s1,y0,y1,e,'metal',OSC);
      for(let i=1;i<nx;i++){ const c=s0+(s1-s0)*i/nx; panel(c-0.03,c+0.03,y0,y1,0.06,'metal',OSC); }
      for(let j=1;j<ny;j++){ const c=y0+(y1-y0)*j/ny; panel(s0,s1,c-0.03,c+0.03,0.06,'metal',OSC); }
    };
    const balcon=(s0,s1,y)=>{
      bloque(s0,s1,y-0.4,y-0.06,0.3,'liso',NAR);
      bloque(s0,s1,y-0.06,y+0.04,0.36,'metal',0x9a9d9c);
      bloque(s0,s1,y+0.9,y+0.96,0.34,'metal',OSC);
      const n=Math.round((s1-s0)/0.14);
      for(let i=0;i<=n;i++){
        const c=s0+0.02+(s1-s0-0.04)*i/n;
        panel(c-0.015,c+0.015,y+0.04,y+0.92,0.32,'metal',OSC);
      }
    };
    return {len,pt,panel,bloque,vent,balcon};
  }

  // ---------- Front volume: stepped brick skyline ----------
  const m = muro(D,C), W = m.len;
  const ux=(C[0]-D[0])/W, uz=(C[1]-D[1])/W;
  const sDe = p => (p[0]-D[0])*ux + (p[1]-D[1])*uz;
  const pend = p => 6.5 - 0.18*(sDe(p)-9.7);
  const tramo = (s0,s1,h,rec) => prisma([lerp(D,C,s0/W),lerp(D,C,s1/W),lerp(E,X,s1/W),lerp(E,X,s0/W)],h,rec,LAD);
  tramo(0,7.2,8.9,0.3);
  tramo(7.2,8.0,8.4,0.2);
  tramo(8.0,9.7,7.8,0.2);
  tramo(9.7,W,pend,0);

  // ---------- Rear volumes ----------
  prisma([E,X,B,A],5.3,0.25,LAD);
  prisma([E,A,G,F],8.4,0.3,LAD);
  prisma([G,A,N,H],8.4,0.3,LAD);
  const Y=[10.9,43.85];
  prisma([I,H,Y,J],8.4,0.3,LAD);
  prisma([H,N,M,Y],8.4,0.3,LAD);
  prisma([J,M,L,K],8.4,0.3,LAD);

  // ---------- Main facade ----------
  for (const s of [0.7,4.3]){
    m.vent(s,s+2.3,0.7,2.3,3,1);
    m.vent(s,s+2.3,3.05,5.15,2,1,0x8d989d);
    m.balcon(s-0.08,s+2.38,3.05);
    m.bloque(s-0.05,s+2.35,5.15,5.3,0.06,'ladrillo',LAD2);
    m.vent(s-0.15,s+2.45,6.65,8.6,3,2,0x3b464d);
  }
  m.bloque(6.95,7.2,0,8.9,0.12,'ladrillo',LAD);
  m.vent(8.2,9.5,6.35,7.6,2,1,0x3b464d);
  // entrance and curtained window
  m.bloque(7.9,9.3,0,2.35,0.05,'liso',NAR);
  m.panel(8.05,9.15,0.05,2.2,0.07,'liso',0x3a2b22);
  m.bloque(7.7,9.5,2.4,2.55,0.38,'concreto',0xa58d7d);
  m.vent(10.1,11.9,3.25,4.85,2,1,0x79848b);
  m.bloque(10.05,11.95,3.12,3.25,0.12,'ladrillo',LAD2);
  m.vent(10.1,11.9,0.8,2.2,2,1);
  // copings
  const rem=(w,s0,s1,h)=>w.bloque(s0,s1,h-0.12,h,0.07,'ladrillo',REM);
  rem(m,0,7.2,8.9); rem(m,7.2,8.0,8.4); rem(m,8.0,9.7,7.8);
  cuad(m.pt(9.7,6.38,0.05),m.pt(W,6.38-0.18*(W-9.7),0.05),m.pt(W,6.5-0.18*(W-9.7),0.05),m.pt(9.7,6.5,0.05),'ladrillo',REM);
  // three dark flue pipes at the right end
  m.bloque(12.35,12.58,0,6.75,0.24,'metal',0x2b2826);
  m.bloque(12.72,12.95,0,7.0,0.24,'metal',0x2b2826);
  m.bloque(13.12,13.35,0,6.8,0.24,'metal',0x2b2826);
  for(const y of [2.6,5.2]) m.bloque(12.3,13.4,y,y+0.08,0.27,'metal',0x3a3633);

  // ---------- Right side: glazed bays with orange bands ----------
  const r1=muro(C,X);
  r1.vent(1.2,4.4,0.6,2.3,3,1);
  r1.bloque(1.0,4.6,2.6,3.0,0.2,'liso',NAR);
  r1.vent(1.2,4.4,3.05,4.75,3,1);
  const r2=muro(X,B);
  for(const s of [0.7,4.3]){
    r2.vent(s,s+2.7,0.6,2.3,3,1);
    r2.bloque(s-0.15,s+2.85,2.6,3.0,0.2,'liso',NAR);
    r2.vent(s,s+2.7,3.05,4.8,3,1);
  }
  r2.bloque(3.7,3.95,0,5.9,0.24,'metal',0x2b2826);
  rem(r2,0,r2.len,5.3);

  // ---------- Left walls: mostly blank brick, small square windows ----------
  const l1=muro(E,D);
  for(const s of [2.2,5.6]) for(const y of [1.2,3.9,6.7]) l1.vent(s,s+0.75,y,y+0.75,1,1);
  rem(l1,0,l1.len,8.9);
  const l2=muro(F,E);
  l2.vent(0.8,2.7,0.7,2.3,2,1);
  l2.bloque(0.65,2.85,2.6,3.0,0.2,'liso',NAR);
  l2.vent(0.8,2.7,3.05,5.0,2,1);
  l2.vent(0.8,2.7,6.1,7.8,2,1);
  for(const s of [4.6,7.5]) for(const y of [1.2,3.9,6.6]) l2.vent(s,s+0.75,y,y+0.75,1,1);
  rem(l2,0,l2.len,8.4);

  // ---------- Remaining sides, regular domestic rhythm ----------
  function lado(P,Q,n,w,bandas){
    const q=muro(P,Q), paso=q.len/n;
    for(let i=0;i<n;i++){
      const c=paso*(i+0.5), a=c-w/2, b=c+w/2;
      q.vent(a,b,0.7,2.3,2,1);
      q.vent(a,b,3.2,5.0,2,1);
      q.vent(a,b,6.1,7.8,2,1);
      if(bandas){
        q.bloque(a-0.12,b+0.12,2.65,3.05,0.2,'liso',NAR);
        q.bloque(a-0.12,b+0.12,5.5,5.9,0.2,'liso',NAR);
      }
    }
    rem(q,0,q.len,8.4);
  }
  lado(G,F,2,1.5,false);
  lado(H,G,3,1.9,true);
  lado(A,N,3,2.1,true);
  lado(N,M,4,2.1,true);
  lado(M,L,2,1.6,false);
  lado(L,K,3,1.9,true);
  lado(K,J,2,1.6,false);
  lado(J,I,2,1.8,true);
  lado(I,H,3,1.7,false);
  const bk=muro(B,A);
  bk.vent(1.5,3.3,0.8,2.3,2,1);
  bk.vent(1.5,3.3,3.2,4.7,2,1);

  // ---------- Low curved brick crown on the rear volume ----------
  const x0=11.4, x1=20.6, z0=33.4, z1=43.2, ns=8;
  caja(x0,x1,8.0,9.1,z0,z1,'ladrillo',LAD);
  const arco=t=>9.1+1.1*Math.sin(Math.PI*t);
  for(let i=0;i<ns;i++){
    const t0=i/ns,t1=(i+1)/ns,a=z0+(z1-z0)*t0,b=z0+(z1-z0)*t1,h0=arco(t0),h1=arco(t1);
    inclinado(x0,x1,h0,a,h1,b,'liso',0xb0694a);
    for(const x of [x0,x1]) cuad([x,9.05,a],[x,9.05,b],[x,h1,b],[x,h0,a],'ladrillo',LAD);
  }
  ventana('der',35.6,41,8.45,9.35,x1,{vidrio:VID,marco:OSC,nx:5});
  ventana('izq',35.6,41,8.45,9.35,x0,{vidrio:VID,marco:OSC,nx:5});

  // ---------- Roof elements ----------
  caja(8.6,9.8,8.0,10.4,14.2,15.2,'ladrillo',LAD2);
  caja(8.5,9.9,10.4,10.6,14.1,15.3,'concreto',0x9b8a7e);
  caja(12.2,13.3,8.0,10.0,25,26,'ladrillo',LAD2);
  caja(12.1,13.4,10.0,10.15,24.9,26.1,'concreto',0x9b8a7e);
  caja(4.2,6.4,8.0,8.75,38.5,40.7,'metal',0x68737a);
  techo(4.35,6.25,38.65,40.55,8.78,'vidrio',VID);
  caja(16.8,18.8,5.0,5.65,14.5,16.5,'metal',0x68737a);
  techo(16.95,18.65,14.65,16.35,5.68,'vidrio',VID);
}
