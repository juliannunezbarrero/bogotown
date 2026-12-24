export const medidas = { ancho: 18.3, fondo: 18.3, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // ---------- oblique facets that follow the lot outline ----------
  const V = [[0,0],[7.4,0.3],[12.2,2.2],[15.8,4.8],[18.3,11.6],[17.8,18.2]];
  const facet = (a, b) => {
    const dx = b[0]-a[0], dz = b[1]-a[1], L = Math.sqrt(dx*dx+dz*dz);
    return { A:a, d:[dx/L, dz/L], n:[-dz/L, dx/L], L };
  };
  const S1 = facet(V[0],V[1]), S2 = facet(V[1],V[2]), S3 = facet(V[2],V[3]);
  const S4 = facet(V[3],V[4]), S5 = facet(V[4],V[5]);
  // s = along the facade, e = depth inwards from the outline
  const P = (f,s,e,y) => [f.A[0]+f.d[0]*s+f.n[0]*e, y, f.A[1]+f.d[1]*s+f.n[1]*e];
  const cara = (f,s0,s1,y0,y1,e,m,c) =>
    cuad(P(f,s0,e,y0),P(f,s1,e,y0),P(f,s1,e,y1),P(f,s0,e,y1),m,c);
  const bx = (f,s0,s1,y0,y1,e0,e1,m,c) => {
    cara(f,s0,s1,y0,y1,e0,m,c);
    cuad(P(f,s0,e0,y1),P(f,s1,e0,y1),P(f,s1,e1,y1),P(f,s0,e1,y1),m,c);
    cuad(P(f,s0,e0,y0),P(f,s1,e0,y0),P(f,s1,e1,y0),P(f,s0,e1,y0),m,c);
    cuad(P(f,s0,e0,y0),P(f,s0,e1,y0),P(f,s0,e1,y1),P(f,s0,e0,y1),m,c);
    cuad(P(f,s1,e0,y0),P(f,s1,e1,y0),P(f,s1,e1,y1),P(f,s1,e0,y1),m,c);
  };
  const trazo = (f,e,w,c,pts) => {
    for (let i=0;i<pts.length-1;i++){
      const a=pts[i], b=pts[i+1], dx=b[0]-a[0], dy=b[1]-a[1];
      const l=Math.sqrt(dx*dx+dy*dy), px=-dy/l*w/2, py=dx/l*w/2;
      cuad(P(f,a[0]+px,e,a[1]+py),P(f,b[0]+px,e,b[1]+py),
           P(f,b[0]-px,e,b[1]-py),P(f,a[0]-px,e,a[1]-py),'liso',c);
    }
  };
  const mancha = (f,e,c,p) =>
    cuad(P(f,p[0][0],e,p[0][1]),P(f,p[1][0],e,p[1][1]),P(f,p[2][0],e,p[2][1]),P(f,p[3][0],e,p[3][1]),'liso',c);
  const cortina = (f,s0,s1,y0,y1,c,cl) => {
    cara(f,s0,s1,y0,y1,0.42,'metal',c);
    for (let y=y0+0.1;y<y1-0.03;y+=0.12) cara(f,s0,s1,y,y+0.022,0.41,'liso',cl);
  };

  const NEGRO=0x242427, GRIS=0x3b3a3c, BLANCO=0xd6d4cd, CANAL=0xb3aea4;
  const TEJA=0x80625a, TEJA2=0x8f7067, AZUL=0x3f6fa8, LADR=0x9a5f45;
  const YE=3.6, YT=5.6, T=4.2;

  // ---------- main body ----------
  caja(6.3,11.9,0,5.5,8,14,'concreto',0x6d625b);
  const b=[5.85,4.2], c=[10.17,5.91], d=[12.3,7.45], e=[14.04,12.19], f=[13.79,15.57];
  const G=[12,14.4], H=[10.3,18.3], K=[5.85,16.55], A2=[0,14.3];
  const q = (p,y) => [p[0],y,p[1]];
  const muro = (p,r,y0,y1,y2,m,col) => cuad(q(p,y0),q(r,y0),q(r,y2),q(p,y1),m,col);
  // back and party walls
  muro(A2,K,0,3.9,3.9,'ladrillo',0x7d5342);
  muro(K,H,0,YT,YT,'ladrillo',0x7d5342);
  muro(H,G,0,YT,YT,'ladrillo',0x7d5342);
  muro(G,f,0,YT,YT,'ladrillo',0x7d5342);
  muro(f,V[5],0,YT,YE,'ladrillo',0x7d5342);
  caja(0,0.25,0,3.9,0.05,14.25,'ladrillo',0x4d3b33);
  // upper roof deck
  cuad(q(b,YT),q(c,YT),q(d,YT),q(e,YT),'liso',TEJA);
  cuad(q(b,YT),q(e,YT),q(f,YT),q(G,YT),'liso',TEJA);
  cuad(q(b,YT),q(G,YT),q(H,YT),q(K,YT),'liso',TEJA);
  // low roof behind the graffiti wall
  cuad([0.1,YE,0.1],q(V[1],YE),q(b,YE),[0.1,YE,4.2],'metal',0x77706a);
  cuad([0.1,YE,4.2],q(b,YE),q(K,YE),[0.1,YE,14.2],'metal',0x77706a);

  // ---------- side of the raised roof (white panels, posts, brick) ----------
  const yR = t => YE+(YT-YE)*t/T;
  for (let i=0;i<6;i++){
    const t0=i*0.7, t1=t0+0.7;
    cuad(P(S2,0,t0,3.4),P(S2,0,t1,3.4),P(S2,0,t1,yR(t1)),P(S2,0,t0,yR(t0)),'liso', i<2?0x8a5b49:0xc9c8c0);
    cuad(P(S2,-0.03,t1-0.1,3.4),P(S2,-0.03,t1,3.4),P(S2,-0.03,t1,yR(t1)),P(S2,-0.03,t1-0.1,yR(t1-0.1)),'liso',0x4b352d);
  }
  muro(b,K,3.4,YT,YT,'ladrillo',0xa86f55);

  // ---------- tiled hipped roof ----------
  const tan = (f1,f2) => {
    const co=f1.d[0]*f2.d[0]+f1.d[1]*f2.d[1];
    return Math.sqrt((1-co)/(1+co));
  };
  const tC=tan(S2,S3), tD=tan(S3,S4), tE=tan(S4,S5);
  const faldones=[[S2,0,tC],[S3,tC,tD],[S4,tD,tE],[S5,tE,0.552]];
  faldones.forEach(([F,ta,tb]) => {
    cuad(P(F,0,0,YE),P(F,F.L,0,YE),P(F,F.L-tb*T,T,YT),P(F,ta*T,T,YT),'liso',TEJA);
    for (let s=0.13;s<F.L-0.1;s+=0.25){
      let t=T;
      if (ta>0) t=Math.min(t,s/ta);
      if (tb>0) t=Math.min(t,(F.L-s)/tb);
      if (t<0.15) continue;
      const y=yR(t);
      cuad(P(F,s-0.08,0,YE+0.01),P(F,s,0,YE+0.08),P(F,s,t,y+0.08),P(F,s-0.08,t,y+0.01),'liso',TEJA2);
      cuad(P(F,s+0.08,0,YE+0.01),P(F,s,0,YE+0.08),P(F,s,t,y+0.08),P(F,s+0.08,t,y+0.01),'liso',0x745750);
    }
    [1.4,2.8].forEach(t => {
      cuad(P(F,ta*t,t,yR(t)+0.085),P(F,F.L-tb*t,t,yR(t)+0.085),
           P(F,F.L-tb*(t+0.05),t+0.05,yR(t+0.05)+0.085),P(F,ta*(t+0.05),t+0.05,yR(t+0.05)+0.085),'liso',0x5c453f);
    });
    // gutter with brackets, and soffit
    bx(F,0,F.L,3.42,3.59,0,0.17,'metal',CANAL);
    cara(F,0,F.L,3.55,3.59,-0.005+0.003,'liso',0xc9c4ba);
    for (let s=0.6;s<F.L;s+=1.2) cara(F,s,s+0.05,3.4,3.6,-0.004,'liso',0x8f8a81);
    cuad(P(F,0,0.1,3.45),P(F,F.L,0.1,3.45),P(F,F.L,0.6,3.45),P(F,0,0.6,3.45),'liso',0x2c2523);
  });
  // hip caps
  [[V[2],c],[V[3],d],[V[4],e]].forEach(([p,r]) => {
    const dx=r[0]-p[0], dz=r[1]-p[1], l=Math.sqrt(dx*dx+dz*dz), nx=-dz/l*0.17, nz=dx/l*0.17;
    [1,-1].forEach(k => cuad([p[0],YE+0.14,p[1]],[r[0],YT+0.14,r[1]],
      [r[0]+nx*k,YT+0.03,r[1]+nz*k],[p[0]+nx*k*0.3,YE+0.03,p[1]+nz*k*0.3],'liso',0x92756b));
  });
  // loose metal sheet beside the corner hip
  cuad(P(S3,2.9,0.12,yR(0.12)+0.1),P(S3,4.2,0.12,yR(0.12)+0.1),P(S3,4.05,1.0,yR(1.0)+0.11),P(S3,3.2,0.85,yR(0.85)+0.11),'metal',0x9ba39d);

  // razor wire coils
  faldones.forEach(([F]) => {
    for (let s=0.4;s<F.L-0.35;s+=0.42){
      const R=0.27, cy=yR(0.5)+0.27;
      for (let k=0;k<8;k++){
        const a0=k*Math.PI/4, a1=(k+1)*Math.PI/4;
        const pt=(a,r)=>P(F,s+Math.cos(a)*r,0.5+Math.cos(a)*0.12,cy+Math.sin(a)*r);
        cuad(pt(a0,R),pt(a1,R),pt(a1,R-0.018),pt(a0,R-0.018),'liso',0x77736f);
      }
    }
  });

  // ---------- raised gable volume facing the corner ----------
  const Q = (a,dp,y) => [11+0.6*a-0.8*dp, y, 8.4+0.8*a+0.6*dp];
  const yg = a => 6.95-0.27*Math.abs(a);
  const W=3.7, DP=3.6, MAD=0x46302b;
  [-1,1].forEach(k => {
    cuad(Q(0,0,5.3),Q(k*W,0,5.3),Q(k*W,0,yg(W)),Q(0,0,yg(0)),'liso',MAD);
    cuad(Q(0,DP,5.3),Q(k*W,DP,5.3),Q(k*W,DP,yg(W)),Q(0,DP,yg(0)),'liso',MAD);
    cuad(Q(k*W,0,5.3),Q(k*W,DP,5.3),Q(k*W,DP,yg(W)),Q(k*W,0,yg(W)),'liso', k<0?0xb9b5ab:MAD);
    const O=4.15;
    cuad(Q(0,-0.5,7.05),Q(k*O,-0.5,yg(O)+0.1),Q(k*O,DP+0.1,yg(O)+0.1),Q(0,DP+0.1,7.05),'liso',0x5b4640);
    cuad(Q(0,-0.48,6.94),Q(k*O,-0.48,yg(O)),Q(k*O,DP,yg(O)),Q(0,DP,6.94),'liso',0x3a2a26);
    cuad(Q(0,-0.51,7.06),Q(k*O,-0.51,yg(O)+0.11),Q(k*O,-0.51,yg(O)-0.03),Q(0,-0.51,6.92),'liso',0x3d2f2b);
    cuad(Q(k*O,-0.5,yg(O)+0.1),Q(k*O,DP,yg(O)+0.1),Q(k*O,DP,yg(O)-0.02),Q(k*O,-0.5,yg(O)-0.02),'liso',0x3d2f2b);
  });
  for (let a=-3.6;a<=3.61;a+=0.9)
    cuad(Q(a-0.03,-0.02,5.4),Q(a+0.03,-0.02,5.4),Q(a+0.03,-0.02,yg(a)-0.02),Q(a-0.03,-0.02,yg(a)-0.02),'liso',0x2c1e1b);
  for (let t=0.6;t<DP;t+=0.7)
    cuad(Q(-W-0.02,t,5.4),Q(-W-0.02,t+0.09,5.4),Q(-W-0.02,t+0.09,yg(W)),Q(-W-0.02,t,yg(W)),'liso',0x4b352d);

  // ---------- red corrugated shed at the back ----------
  caja(6.5,10.5,5.4,6.7,13,16.6,'metal',0x8c4334);
  caja(6.4,10.6,6.68,6.78,12.9,16.65,'metal',0x4e3a35);
  for (let z=13.2;z<16.5;z+=0.3){
    pano('izq',z,z+0.05,5.6,6.68,6.49,'liso',0x6f3227);
    pano('der',z,z+0.05,5.6,6.68,10.51,'liso',0x6f3227);
  }
  for (let x=6.7;x<10.4;x+=0.3) pano('frente',x,x+0.05,5.6,6.68,12.99,'liso',0x6f3227);
  // water tank and TV antenna
  caja(12.8,13.4,5.55,6.15,13.3,13.9,'liso',0x6c6d6c);
  caja(5.98,6.02,3.55,6.5,1.2,1.24,'metal',0x6a625c);
  caja(5.6,6.4,6.42,6.45,1.2,1.24,'metal',0x6a625c);
  for (let i=0;i<4;i++) caja(5.62+i*0.18,5.64+i*0.18,6.43,6.46,1.0,1.44,'metal',0x6a625c);

  // ---------- facet 1: long blackened brick wall with murals ----------
  bx(S1,0,S1.L,0,3.9,0.03,0.28,'ladrillo',0x40342e);
  cara(S1,0,S1.L,0,2.45,0.022,'ladrillo',0x7d8783);
  cara(S1,0,S1.L,2.45,2.75,0.022,'ladrillo',0x5b5754);
  for (let i=0;i<26;i++){
    const s=0.15+((i*2.37)%6.9), y=2.85+((i*0.61)%0.95), w=0.12+(i%4)*0.07;
    cara(S1,s,s+w,y,y+0.08,0.02,'ladrillo',0xa8694a);
  }
  bx(S1,3.6,3.78,2.4,3.92,0.015,0.2,'concreto',0x4a433f);
  mancha(S1,0.016,0x6fa79f,[[0,0.4],[1.7,0.3],[1.5,1.8],[0,2.3]]);
  trazo(S1,0.012,0.16,0xb9a765,[[0,2.35],[0.8,2.35],[1.5,1.9],[1.85,1.1],[1.5,0.6]]);
  trazo(S1,0.008,0.06,0x1e1e22,[[0,2.45],[0.85,2.45],[1.6,1.98],[1.97,1.1],[1.6,0.5]]);
  // boombox
  mancha(S1,0.016,0x9a969a,[[2.1,0.4],[3.3,0.4],[3.3,1.5],[2.1,1.5]]);
  trazo(S1,0.01,0.04,0x2a272c,[[2.1,0.4],[3.3,0.4],[3.3,1.5],[2.1,1.5],[2.1,0.4]]);
  trazo(S1,0.01,0.05,0x2a272c,[[2.3,1.5],[2.3,1.75],[3.1,1.75],[3.1,1.5]]);
  [2.4,3.0].forEach(x => trazo(S1,0.009,0.06,0x2a272c,
    [[x-0.2,0.9],[x-0.14,1.04],[x,1.1],[x+0.14,1.04],[x+0.2,0.9],[x+0.14,0.76],[x,0.7],[x-0.14,0.76],[x-0.2,0.9]]));
  // green and ochre lettering
  for (let i=0;i<4;i++){
    const x=3.55+i*0.93;
    mancha(S1,0.016,i%2?0x7fa493:0x5f9a8b,[[x,0.4],[x+0.6,0.3],[x+0.85,2.1],[x+0.2,2.3]]);
    trazo(S1,0.01,0.1,i%2?0x8d7f8e:0xb5a566,[[x,0.5],[x+0.3,2.2],[x+0.55,1.3],[x+0.85,2.15],[x+0.6,0.4]]);
    trazo(S1,0.006,0.04,0x2b3032,[[x+0.05,0.4],[x+0.38,2.3],[x+0.58,1.45],[x+0.92,2.25],[x+0.67,0.35]]);
  }

  // ---------- lintels ----------
  [S2,S3,S4,S5].forEach(F => {
    bx(F,0.02,F.L-0.02,2.65,3.5,0.35,1.0,'liso',NEGRO);
    cara(F,0.05,F.L-0.05,2.68,3.0,0.343,'liso',GRIS);
  });
  const poste=(F,s0,s1,col)=>bx(F,s0,s1,0,2.7,0.33,0.95,'liso',col);

  // ---------- facet 2: four roller shutters ----------
  bx(S2,0.05,5.0,2.62,2.98,0.24,0.4,'metal',0x565053);
  poste(S2,0,0.12,0x6d665f);
  cortina(S2,0.12,1.5,0,2.65,0x77716f,0x55504f);
  poste(S2,1.5,1.6,NEGRO);
  cortina(S2,1.6,2.6,0,2.65,0x7b7672,0x55504f);
  bx(S2,1.68,2.5,0.25,1.45,0.36,0.42,'liso',0x94776b);
  mancha(S2,0.35,0xb7aaa2,[[1.85,0.8],[2.25,0.75],[2.3,1.2],[1.9,1.25]]);
  poste(S2,2.6,2.7,NEGRO);
  cortina(S2,2.7,3.5,0,2.65,0x7d8480,0x565b58);
  poste(S2,3.5,3.76,0xb5b0a9);
  cortina(S2,3.76,5.02,0,2.65,0x6f6a72,0x4d4950);
  poste(S2,5.02,5.16,NEGRO);
  trazo(S2,0.4,0.05,0xc9c8cc,[[3.95,2.0],[3.88,1.3],[4.1,0.95],[4.3,0.6],[4.45,1.0],[4.75,1.3],[4.6,1.8],[4.35,2.2],[4.2,1.7],[4.4,1.35]]);
  trazo(S2,0.4,0.04,0xc9c8cc,[[4.7,2.4],[4.95,1.8],[4.75,1.4],[4.95,1.0]]);
  trazo(S2,0.4,0.05,0xa9b3ab,[[0.3,2.0],[0.6,2.3],[0.8,1.6],[1.1,2.2],[1.3,1.5]]);
  trazo(S2,0.4,0.05,0x8fb0a0,[[2.8,0.8],[3.0,1.9],[3.15,1.2],[3.4,2.0]]);
  // red painted lettering above the last shutter
  for (let i=0;i<7;i++) trazo(S2,0.338,0.03,0x8e2f35,[[3.9+i*0.15,3.08],[3.9+i*0.15,3.27],[3.98+i*0.15,3.24],[3.98+i*0.15,3.1]]);

  // ---------- open food counters ----------
  const mostrador=(F,s0,s1)=>{
    cara(F,s0,s1,1.0,2.65,0.92,'vidrio',0x4a1d18);
    cara(F,s0,s1,2.42,2.65,0.42,'metal',0xb9bab6);
    cara(F,s0,s1,2.4,2.44,0.41,'liso',0xdedcd4);
    cuad(P(F,s0,0.4,1.06),P(F,s1,0.4,1.06),P(F,s1,0.95,1.06),P(F,s0,0.95,1.06),'liso',0x3c4a40);
  };
  const vitrina=(F,s0,s1,h)=>{
    bx(F,s0,s1,1.05,1.14,0.42,0.82,'metal',0xb4b5b2);
    bx(F,s0+0.02,s1-0.02,1.14,1.05+h,0.45,0.8,'vidrio',0xaeb8b4);
    bx(F,s0,s1,1.05+h,1.09+h,0.44,0.82,'metal',0x8e908e);
  };
  const barra=(F,s0,s1)=>{
    bx(F,s0,s1,0.94,1.06,0.12,0.6,'liso',0xc9c3ab);
    cuad(P(F,s0,0.12,1.065),P(F,s1,0.12,1.065),P(F,s1,0.5,1.065),P(F,s0,0.5,1.065),'liso',0x43574a);
    for (let s=s0+0.15;s<s1;s+=0.15) cara(F,s,s+0.012,0.94,1.06,0.114,'liso',0x7d7867);
  };
  const letras=(F,s0,n,w)=>{
    for (let i=0;i<n;i++){
      const x=s0+i*w;
      trazo(F,0.325,0.075,0x18181a,[[x+0.05,0.05],[x+0.08,0.6],[x+w*0.3,0.85],[x+w*0.65,0.78],[x+w*0.82,0.5],[x+w*0.7,0.08]]);
      trazo(F,0.325,0.05,0x18181a,[[x+w*0.3,0.42],[x+w*0.42,0.55],[x+w*0.5,0.35],[x+w*0.6,0.5]]);
    }
  };

  // facet 3: doorway and first counter
  poste(S3,0,0.2,NEGRO);
  cara(S3,0.2,1.62,0,2.65,0.9,'vidrio',0x17141a);
  bx(S3,0.2,0.28,0,2.65,0.4,0.9,'liso',0xa7a29b);
  cara(S3,0.28,1.62,2.4,2.65,0.42,'metal',0x5e5862);
  cara(S3,0.89,0.93,0,2.4,0.89,'metal',0x3a2a2a);
  poste(S3,1.62,1.82,BLANCO);
  bx(S3,1.82,4.3,0,0.94,0.34,0.95,'ladrillo',0xa8583c);
  cara(S3,1.9,4.28,0.05,0.82,0.332,'ladrillo',0xd3d1cd);
  letras(S3,1.95,3,0.77);
  mostrador(S3,1.82,4.3);
  vitrina(S3,2.55,3.75,0.42);
  bx(S3,3.82,3.98,1.05,1.38,0.55,0.72,'liso',0x8f5244);
  barra(S3,1.6,4.4);
  poste(S3,4.28,4.42,NEGRO);
  trazo(S3,0.4,0.07,AZUL,[[3.4,2.46],[3.6,2.6],[3.75,2.48]]);

  // facet 4: second counter, fish shutter, bottle shutter
  poste(S4,0.02,0.16,NEGRO);
  bx(S4,0.16,5.62,0,0.94,0.34,0.95,'ladrillo',0xd3d1cd);
  letras(S4,0.25,6,0.88);
  mostrador(S4,0.16,2.65);
  vitrina(S4,0.95,2.3,0.45);
  bx(S4,0.35,1.5,1.5,1.55,0.7,0.92,'metal',0x9a9b98);
  poste(S4,2.65,2.9,BLANCO);
  cortina(S4,2.9,5.6,1.06,2.65,0xc4c4bf,0x9b9b98);
  mancha(S4,0.404,0x3a3a3d,[[4.2,2.64],[5.58,2.64],[5.58,2.3],[4.75,2.25]]);
  mancha(S4,0.404,0x3a3a3d,[[4.75,2.27],[5.45,2.32],[5.15,1.75],[4.55,1.55]]);
  mancha(S4,0.402,0x4b4a48,[[4.0,1.9],[4.3,2.2],[4.75,2.2],[4.45,1.85]]);
  mancha(S4,0.4,0xb09a6a,[[4.12,1.95],[4.32,2.1],[4.55,2.1],[4.35,1.95]]);
  trazo(S4,0.398,0.06,AZUL,[[2.95,2.62],[3.6,2.58],[4.2,2.4],[4.75,2.22],[4.45,1.85],[4.85,2.0],[4.4,1.45]]);
  trazo(S4,0.398,0.05,0xe4e3de,[[3.95,1.2],[4.3,1.5],[4.7,1.4],[5.1,1.6],[5.4,2.3]]);
  [[3.8,2.4],[3.95,2.25],[3.15,1.4],[3.3,1.25]].forEach(([x,y]) => cara(S4,x,x+0.09,y,y+0.09,0.398,'liso',AZUL));
  mancha(S4,0.399,AZUL,[[2.95,1.08],[3.4,1.08],[3.25,1.3],[2.95,1.22]]);
  barra(S4,0.05,5.85);
  poste(S4,5.6,5.74,NEGRO);
  cortina(S4,5.74,7.05,0,2.65,0x4c4b4f,0x343337);
  const bot=[[6.3,2.62],[6.3,2.0],[6.0,1.6],[5.87,1.1],[5.95,0.6],[6.25,0.35],[6.6,0.35],[6.88,0.6],[6.95,1.1],[6.8,1.6],[6.5,2.0],[6.5,2.62],[6.3,2.62]];
  trazo(S4,0.4,0.08,0x5a82bd,bot);
  trazo(S4,0.396,0.025,0xc6d0dc,bot);
  trazo(S4,0.398,0.05,0x4469a5,[[6.05,0.7],[6.2,1.1],[6.4,0.8],[6.55,1.15],[6.75,0.7],[6.05,0.7]]);
  poste(S4,7.05,7.22,NEGRO);
  // white tags over the lintel
  trazo(S4,0.336,0.045,0xd8d8d8,[[0.35,2.8],[0.7,3.1],[0.6,2.78],[0.95,3.08],[0.9,2.8],[1.2,3.1],[1.3,2.8],[1.5,3.1],[1.75,2.82],[1.9,3.12],[2.1,2.8],[2.3,3.12],[2.5,2.85],[2.75,3.1]]);
  trazo(S4,0.336,0.04,0xd8d8d8,[[1.3,3.12],[1.25,3.32],[1.45,3.42],[1.6,3.28],[1.4,3.14]]);
  trazo(S4,0.336,0.035,0xbfbfc1,[[3.1,2.8],[3.4,3.05],[3.5,2.8],[3.8,3.05],[3.9,2.82],[4.2,3.0],[4.35,2.82],[4.6,2.98],[4.8,2.84]]);
  trazo(S4,0.336,0.025,0x9a9a9e,[[5.0,3.12],[5.05,3.36],[5.15,3.14],[5.25,3.36],[5.35,3.14],[5.45,3.36]]);
  cara(S4,4.95,5.6,2.72,2.93,0.334,'liso',0xe2e1dd);
  trazo(S4,0.33,0.03,0x222222,[[5.0,2.76],[5.08,2.89],[5.15,2.76],[5.25,2.89],[5.3,2.77],[5.4,2.88],[5.5,2.77]]);

  // facet 5: graffiti shutters over a brick base
  poste(S5,0.02,0.18,NEGRO);
  bx(S5,0.18,6.1,0,1.06,0.36,0.95,'ladrillo',LADR);
  bx(S5,0.18,3.2,1.04,1.12,0.28,0.6,'liso',0xa89a80);
  cortina(S5,0.18,3.2,1.12,2.65,0x6e7a78,0x4c5554);
  poste(S5,3.2,3.4,NEGRO);
  cortina(S5,3.4,6.1,1.06,2.65,0x5f6a6a,0x444c4c);
  poste(S5,6.1,6.3,NEGRO);
  for (let i=0;i<6;i++){
    const x=0.3+i*0.94+(i>2?0.25:0);
    mancha(S5,0.403,0x5fa79f,[[x,1.2],[x+0.8,1.2],[x+0.75,2.5],[x+0.05,2.5]]);
    trazo(S5,0.4,0.24,0x1c1c1f,[[x+0.15,2.45],[x+0.25,1.5],[x+0.6,1.4],[x+0.65,2.35]]);
    trazo(S5,0.397,0.15,0xcfd0d2,[[x+0.15,2.42],[x+0.25,1.55],[x+0.6,1.45],[x+0.65,2.32]]);
  }
  trazo(S5,0.35,0.035,0xc5bdb6,[[0.8,0.8],[0.95,0.4],[1.1,0.75],[1.25,0.4],[1.45,0.85],[1.6,0.45],[1.8,0.8],[2.0,0.5]]);
  trazo(S5,0.35,0.05,0x1c1c1f,[[0.35,0.75],[0.5,0.95],[0.7,0.75],[0.5,0.5],[0.35,0.75]]);

  // ---------- downpipes: pale elbow at the gutter, black pipe below ----------
  [[S3,4.28],[S4,7.08],[S2,5.0]].forEach(([F,s]) => {
    bx(F,s,s+0.11,3.12,3.45,0.06,0.17,'metal',CANAL);
    bx(F,s,s+0.11,3.0,3.14,0.06,0.34,'metal',0x2a2a2c);
    bx(F,s,s+0.11,0,3.04,0.22,0.34,'metal',0x1f1f22);
  });
}
