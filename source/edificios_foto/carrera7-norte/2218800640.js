export const medidas = { ancho: 112.8, fondo: 69.9, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const WHITE=0xc9d0dc, TEAL=0x3f95a5, BRICK=0xa5806a, PLINTH=0xb89478, CONC=0x9a9389, GREEN=0xa3c614,
    DARK=0x2b2a2c, PURPLE=0x2e2756, GOLD=0xd8b878, GREY=0x7d8088, ROOF=0x77756f, GLASS=0x46545c,
    FRAME=0x9aa0a4, STEEL=0xb4b8bc, LIGHT=0xfff0c8, INK=0xf2f2f2, NAVY=0x1d2a3c;

  // Wall frame: s along the wall (left to right from outside), d inward, y up
  const fr=(ax,az,bx,bz)=>{
    const L=Math.hypot(bx-ax,bz-az), ux=(bx-ax)/L, uz=(bz-az)/L;
    const P=(s,d,y)=>[ax+ux*s-uz*d, y, az+uz*s+ux*d];
    const F={L,P};
    F.q=(s0,s1,y0,y1,d,m,c)=>cuad(P(s0,d,y0),P(s1,d,y0),P(s1,d,y1),P(s0,d,y1),m,c);
    F.side=(s,d0,d1,y0,y1,m,c)=>cuad(P(s,d0,y0),P(s,d1,y0),P(s,d1,y1),P(s,d0,y1),m,c);
    F.hor=(s0,s1,d0,d1,y,m,c)=>cuad(P(s0,d0,y),P(s1,d0,y),P(s1,d1,y),P(s0,d1,y),m,c);
    F.box=(s0,s1,d0,d1,y0,y1,m,c)=>{
      F.q(s0,s1,y0,y1,d0,m,c); F.q(s0,s1,y0,y1,d1,m,c);
      F.side(s0,d0,d1,y0,y1,m,c); F.side(s1,d0,d1,y0,y1,m,c);
      F.hor(s0,s1,d0,d1,y0,m,c); F.hor(s0,s1,d0,d1,y1,m,c);
    };
    // small square post / block in a single call
    F.post=(s,d,r,y0,y1,c)=>{
      const p=P(s,d,0);
      caja(p[0]-r,p[0]+r,y0,y1,p[2]-r,p[2]+r,'metal',c);
    };
    F.line=(s0,y0,s1,y1,w,d,m,c)=>{
      const l=Math.hypot(s1-s0,y1-y0), a=(s1-s0)/l*w/2, b=(y1-y0)/l*w/2;
      const A=s0-a,B=y0-b,C=s1+a,D=y1+b;
      cuad(P(A+b,d,B-a),P(C+b,d,D-a),P(C-b,d,D+a),P(A-b,d,B+a),m,c);
    };
    F.disk=(s,y,rx,ry,d,c,n=12,t0=0,t1=Math.PI)=>{
      for(let i=0;i<n;i++){
        const a=t0+(t1-t0)*(i+0.02)/n, b=t0+(t1-t0)*(i+0.98)/n;
        const ya=y+ry*Math.cos(a), yb=y+ry*Math.cos(b), xa=rx*Math.sin(a), xb=rx*Math.sin(b);
        cuad(P(s-xb,d,yb),P(s+xb,d,yb),P(s+xa,d,ya),P(s-xa,d,ya),'liso',c);
      }
    };
    F.col=(s,d,r,y0,y1,c)=>{
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6,b=(i+1)*Math.PI/6;
        const p=[s+r*Math.cos(a),d+r*Math.sin(a)], q=[s+r*Math.cos(b),d+r*Math.sin(b)];
        cuad(P(p[0],p[1],y0),P(q[0],q[1],y0),P(q[0],q[1],y1),P(p[0],p[1],y1),'concreto',c);
      }
    };
    F.win=(s0,s1,y0,y1,d,nx,ny,g=GLASS,f=FRAME,t=0.08)=>{
      F.q(s0,s1,y0,y1,d,'vidrio',g);
      for(let i=0;i<=nx;i++){ const s=s0+(s1-s0-t)*i/nx; F.q(s,s+t,y0,y1,d-0.05,'metal',f); }
      for(let j=0;j<=ny;j++){ const y=y0+(y1-y0-t)*j/ny; F.q(s0,s1,y,y+t,d-0.06,'metal',f); }
    };
    F.bird=(s,y,k,d,c)=>{
      cuad(P(s-0.55*k,d,y-0.35*k),P(s-0.1*k,d,y-0.2*k),P(s+0.5*k,d,y+0.2*k),P(s-0.05*k,d,y+0.12*k),'liso',c);
      cuad(P(s-0.15*k,d,y),P(s+0.2*k,d,y),P(s-0.1*k,d,y+0.6*k),P(s-0.5*k,d,y+0.85*k),'liso',c);
    };
    return F;
  };

  // Stroke font for lettering on oblique walls
  const Pp=[[0,0,0,1],[0,1,1,1],[1,1,1,.5],[1,.5,0,.5]];
  const Oo=[[0,0,0,1],[0,1,1,1],[1,1,1,0],[1,0,0,0]];
  const ABC={
    P:Pp, O:Oo, 0:Oo, B:Pp.concat([[1,.5,1,0],[1,0,0,0]]), R:Pp.concat([[.4,.5,1,0]]),
    A:[[0,0,.5,1],[.5,1,1,0],[.22,.33,.78,.33]], L:[[0,1,0,0],[0,0,1,0]], T:[[0,1,1,1],[.5,1,.5,0]],
    I:[[.5,0,.5,1]], 1:[[.5,0,.5,1],[.5,1,.2,.75]], N:[[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    E:[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]], V:[[0,1,.5,0],[.5,0,1,1]],
    D:[[0,0,0,1],[0,1,.6,1],[.6,1,1,.5],[1,.5,.6,0],[.6,0,0,0]],
    S:[[1,1,0,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[1,0,0,0]], U:[[0,1,0,0],[0,0,1,0],[1,0,1,1]],
    C:[[1,1,0,1],[0,1,0,0],[0,0,1,0]], 2:[[0,1,1,1],[1,1,1,.5],[1,.5,0,.5],[0,.5,0,0],[0,0,1,0]],
    M:[[0,0,0,1],[0,1,.5,.4],[.5,.4,1,1],[1,1,1,0]], G:[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.5],[1,.5,.5,.5]],
    Z:[[0,1,1,1],[1,1,0,0],[0,0,1,0]]
  };
  // text filling s0..s1
  const txt=(F,str,s0,s1,y,h,d,c,t)=>{
    const p=(s1-s0)/str.length, w=p*0.66;
    for(let i=0;i<str.length;i++){
      const g=ABC[str[i]]; if(!g) continue;
      for(const k of g) F.line(s0+i*p+k[0]*w,y+k[1]*h,s0+i*p+k[2]*w,y+k[3]*h,t,d,'liso',c);
    }
  };
  const waves=(F,s0,s1,lo,hi,fn,k0,k1,d,step=1.6,w=0.32)=>{
    const n=Math.max(1,Math.round((s1-s0)/step)), e=(s1-s0)/n;
    for(let k=k0;k<=k1;k++) for(let i=0;i<n;i++){
      const a=s0+i*e,b=a+e,ya=fn(a,k),yb=fn(b,k);
      if(Math.min(ya,yb)-w/2<lo||Math.max(ya,yb)+w/2>hi) continue;
      cuad(F.P(a,d,ya-w/2),F.P(b,d,yb-w/2),F.P(b,d,yb+w/2),F.P(a,d,ya+w/2),'liso',TEAL);
    }
  };
  const joints=(F,s0,s1,lo,hi,d)=>{
    for(const y of [7.6,9.9,12,14.1]) if(y>lo+0.3&&y<hi) F.q(s0,s1,y,y+0.05,d-0.02,'liso',0x4a5058);
    const n=Math.round((s1-s0)/2.4);
    for(let i=1;i<n;i++){ const s=s0+(s1-s0)*i/n; F.q(s,s+0.04,lo,hi,d-0.02,'liso',0xa3aab6); }
  };
  const canopy=(F,s0,s1,d0,d1,y)=>{
    const n=8, h=i=>y+1.25*Math.sin(Math.PI*(0.12+0.76*i/n));
    for(let r=0;r<=5;r++){
      const d=d0+(d1-d0)*r/5;
      for(let i=0;i<n;i++){
        const a=s0+(s1-s0)*i/n,b=s0+(s1-s0)*(i+1)/n;
        cuad(F.P(a,d,h(i)),F.P(b,d,h(i+1)),F.P(b,d,h(i+1)+0.16),F.P(a,d,h(i)+0.16),'metal',STEEL);
      }
    }
    for(let i=0;i<=n;i++){
      const s=s0+(s1-s0)*i/n;
      F.side(s,d0,d1,h(i),h(i)+0.14,'metal',STEEL);
      F.hor(s-0.06,s+0.06,d0,d1,h(i)+0.14,'metal',STEEL);
    }
    for(const i of [1,7]) F.post(s0+(s1-s0)*i/n,d0+1.03,0.03,h(i),10,STEEL);
  };

  const A=fr(12.1,0,45.2,11.9), B=fr(45.2,11.9,105.9,40);
  const W=0.3, TOP=16, SOF=10, LOW=5.3;

  // ---------- ROOFS ----------
  const flat=(p,y,c)=>cuad([p[0],y,p[1]],[p[2],y,p[3]],[p[4],y,p[5]],[p[6],y,p[7]],'concreto',c);
  A.hor(0,4.5,W,4.9,15.6,'concreto',ROOF);
  flat([14.6,1.25,45.2,12.25,45.2,69.75,14.6,69.75],15.6,ROOF);
  flat([45.2,12.25,93.4,34.55,93.4,69.75,45.2,69.75],15.6,ROOF);
  flat([93.4,34.55,105.6,40.2,104.1,43.8,93.4,43.8],15.6,ROOF);
  flat([93.4,43.8,104.1,43.8,104.1,66.75,93.4,66.75],15.6,ROOF);
  flat([1.15,45,14.6,45,14.6,69.75,0.2,69.75],15.6,ROOF);

  // ---------- BRICK VOLUME (left end) ----------
  const BT=18.5;
  pano('frente',2.65,14.6,0,BT,6.6,'ladrillo',BRICK);
  A.q(4.5,20.5,SOF,BT,5.1,'ladrillo',BRICK);
  flat([2.65,6.6,14.6,6.6,14.6,45,1.15,45],BT-0.3,ROOF);
  flat([14.6,6.6,29.2,11.75,29.2,45,14.6,45],BT-0.3,ROOF);
  fr(29.2,11.75,29.2,45).q(0,33.25,15.5,BT,0,'ladrillo',BRICK);
  pano('fondo',1.15,29.2,15.5,BT,45,'ladrillo',BRICK);
  for(const y of [4.6,7.6,10.6,13.6,16.4]) pano('frente',2.65,10.4,y,y+0.05,6.57,'liso',0x6b5143);
  ventana('frente',3.6,10,0.9,3.3,6.6,{vidrio:GLASS,marco:0xb8bcc0,nx:3,ny:1});
  ventana('frente',3.6,10,3.35,4.0,6.6,{vidrio:0x39434a,marco:0xb8bcc0,nx:4,ny:1});
  const bands=[0xe88a3a,0x7a55b0,0x8cc63f,0x5aa0d8,0xe0c040,0xc78fd0];
  for(let i=0;i<12;i++){
    const x=3.8+i*0.5, f=q=>1.35+0.22*Math.sin(q*1.5);
    for(let k=0;k<2;k++) cuad([x,f(x)+k*0.33-0.2,6.5],[x+0.5,f(x+0.5)+k*0.33-0.2,6.5],[x+0.5,f(x+0.5)+k*0.33+0.05,6.5],[x,f(x)+k*0.33+0.05,6.5],'liso',bands[(Math.floor(i/2)+k*3)%6]);
  }
  caja(4.4,6.5,7.9,9.3,6.52,6.7,'metal',0x8a8f96);
  aviso('frente',4.5,6.4,8,9.2,6.5,'G',{fondo:0x1f3a72,tinta:0xdfe6f0});
  pano('frente',4.8,5.9,7.0,7.45,6.55,'metal',0xb9b4aa);
  for(let i=0;i<3;i++) pano('frente',4.85,5.85,7.08+i*0.12,7.13+i*0.12,6.53,'liso',0x55504a);
  A.box(-0.05,0.35,W,4.9,15.95,16.12,'metal',0x4b4a4a);

  // Left side wall
  const LW=fr(0.15,69.75,2.65,6.6);
  LW.q(0,LW.L,0,TOP,0,'ladrillo',BRICK);
  LW.q(24.75,LW.L,TOP,BT,0,'ladrillo',BRICK);
  for(const y of [4.6,7.6,10.6,13.6]) LW.q(0.1,LW.L,y,y+0.06,-0.02,'liso',0x6b5143);
  for(let i=0;i<5;i++) LW.win(33+i*5.6,37+i*5.6,1,3.9,-0.02,3,1);
  for(let i=0;i<4;i++) LW.win(4+i*6.5,7+i*6.5,8.2,9.6,-0.02,2,1);
  LW.q(6,10,0,3.8,-0.03,'metal',0x74787c);
  LW.q(14,18,0,3.8,-0.03,'metal',0x74787c);

  // ---------- PALATINO TOWER ----------
  A.box(9.5,20.5,2,13,15.5,22.4,'ladrillo',BRICK);
  A.box(9.45,20.55,1.95,13.05,22.35,22.5,'concreto',0x8d7466);
  txt(A,'PALATIN',10.4,18.5,18.6,1.9,1.9,0xe6e4de,0.3);
  A.disk(19.2,19.55,0.85,1.08,1.92,0xe6e4de);
  A.disk(19.2,19.55,0.58,0.8,1.87,0x8fbf3a);

  // ---------- WHITE FACADE, LEFT WING ----------
  A.q(0,20,SOF,TOP,W,'liso',WHITE);
  A.q(20,A.L,LOW,TOP,W,'liso',WHITE);
  A.side(0,W,4.9,SOF,TOP,'liso',WHITE);
  A.q(0,4.6,SOF,TOP,4.9,'liso',GREY);
  joints(A,0,20,SOF,TOP,W); joints(A,20,A.L,LOW,TOP,W);
  const g1=(s,k)=>8.6+k*0.95+3.3*Math.sin(Math.min(s,34)/20*Math.PI*0.9);
  waves(A,0,20,SOF,TOP-0.1,g1,-4,8,W-0.05,1.25,0.28);
  waves(A,20,A.L,LOW,TOP-0.1,g1,-4,11,W-0.05,1.5,0.28);
  const AS=fr(10.38,4.65,12.2,0.28); // left end of the box
  waves(AS,0.05,4.65,SOF,TOP,(s,k)=>9+k*1.5+0.45*s,0,4,-0.04,1.15,0.28);
  for(const y of [12,14.1]) AS.q(0.05,4.7,y,y+0.05,-0.02,'liso',0x4a5058);
  AS.bird(0.9,12.2,1.7,-0.07,NAVY); AS.bird(3.3,14.2,1.3,-0.07,NAVY); AS.bird(2.6,11,1,-0.07,NAVY);
  const birds=[[4.2,13.2,1.3],[5.8,13.6,1.4],[8.8,13.6,1.8],[10.8,13.1,1.4],[12.8,13.4,2],[5.2,11.2,1.4],[6.8,11.9,1.4],[8.4,11.4,1.4],[10.2,11.5,1],[3.4,12,0.8],[15,12.3,1.3],[16.5,11.3,1.1]];
  for(const b of birds) A.bird(b[0],b[1],b[2],W-0.1,GREEN);
  A.bird(17.6,13.2,2,W-0.1,0x5b6470);
  A.disk(25.4,10.65,5,5.1,W-0.1,GREEN,20);
  A.bird(22.6,13.6,1.6,W-0.15,NAVY); A.bird(24.4,13.4,1.8,W-0.15,NAVY); A.bird(22.8,11.4,1.3,W-0.15,NAVY);
  A.win(27.2,29.6,12.4,13.1,W-0.16,2,1,0x20282c,DARK);
  A.win(27.2,29.6,8.4,9.1,W-0.16,2,1,0x20282c,DARK);
  A.box(0,A.L,W-0.05,0.65,15.95,16.12,'metal',0x4b4a4a);

  // ---------- ENTRANCE 2 RECESS ----------
  A.hor(0,20,W,4.9,SOF,'liso',DARK);
  A.hor(4.5,20,4.9,7,SOF,'liso',DARK);
  for(let i=0;i<14;i++) A.hor(0.2,19.9,0.6+i*0.3,0.66+i*0.3,SOF-0.03,'liso',0x4a4644);
  for(let i=0;i<6;i++) for(const d of [1.2,3.4]) A.hor(1.8+i*3.2,2.05+i*3.2,d,d+0.25,SOF-0.06,'liso',LIGHT);
  A.col(2.6,1.7,0.55,0,SOF,CONC); A.col(10.2,1.7,0.55,0,SOF,CONC);
  // glazed stair
  A.q(1,11,0,3.3,4.2,'ladrillo',BRICK);
  A.side(1,4.2,4.9,0,3.3,'ladrillo',BRICK);
  A.q(1,4.6,0,SOF,4.9,'ladrillo',BRICK);
  A.box(0.9,11,4.05,4.9,3.3,3.6,'metal',STEEL);
  A.win(1,11,3.6,SOF,4.2,5,8,0x4b5653,0xa7aba8);
  A.side(1,4.2,4.9,3.6,SOF,'vidrio',0x4b5653);
  for(let j=1;j<8;j++) A.side(0.96,4.2,4.9,3.6+j*0.8,3.67+j*0.8,'metal',0xa7aba8);
  for(let i=0;i<5;i++) cuad(A.P(2+i*1.5,4.14,4+i*0.95),A.P(3.5+i*1.5,4.14,4.95+i*0.95),A.P(3.5+i*1.5,4.14,5.25+i*0.95),A.P(2+i*1.5,4.14,4.3+i*0.95),'liso',0x6a6c68);
  A.q(3.6,5.3,0.2,2.7,4.15,'metal',0x5a5552);
  for(let i=0;i<9;i++) A.q(3.7,5.2,0.35+i*0.25,0.42+i*0.25,4.11,'metal',0x8d8782);
  A.q(1.7,2.7,0,2.6,4.15,'metal',0x3a3a3c);
  A.q(7.6,8.2,1.5,2.6,4.13,'liso',0x1f4a5a);
  A.side(11,4.2,7,0,3.3,'ladrillo',BRICK);
  A.side(11,4.2,7,3.3,SOF,'vidrio',0x4b5653);
  // doors
  A.win(11,17,0,3.2,7,4,1,0x3e4a4e,STEEL);
  A.q(17,20,0,3.2,7,'liso',0x4a4642);
  A.win(11,20,4.3,SOF,7,5,3,0x37413f,0x8b8f8d);
  A.disk(14,4.3,1.7,1.9,6.9,GREEN,8,0,Math.PI/2);
  A.box(11,20,6.7,7,3.2,4.3,'liso',NAVY);
  txt(A,'BIENVENIDOS',12.2,17.6,3.5,0.5,6.64,INK,0.12);
  A.q(18.1,19.1,3.35,4.15,6.66,'liso',GREEN);
  txt(A,'2',18.45,19,3.5,0.5,6.6,NAVY,0.1);
  A.side(20,W,7,0,SOF,'liso',GREY);
  A.q(17.4,18.4,0.2,2.2,6.9,'liso',0x5cb8cc);
  canopy(A,12,19.9,0.9,7,4.7);

  // ---------- GROUND FLOOR UNDER WHITE WALL ----------
  const D=1.2;
  const shopRow=(F,s0,s1,n,pl)=>{
    F.q(s0,s1,0,LOW,D,'concreto',0x8f8d88);
    F.box(s0,s1,D-0.25,D,0,pl,'ladrillo',PLINTH);
    F.hor(s0,s1,W,D,LOW,'liso',DARK);
    const e=(s1-s0)/n;
    for(let i=0;i<n;i++){
      F.win(s0+i*e+0.1,s0+(i+1)*e-0.1,4.55,5.2,D-0.05,2,1,0x343b42,0x8d9296);
      F.win(s0+i*e+0.1,s0+(i+1)*e-0.1,pl,4.45,D-0.05,2,1,0x4d5552,0x8d9296);
    }
  };
  shopRow(A,20,A.L,4,0.8);
  A.box(20.5,23.3,D-0.35,D-0.1,0.7,4.1,'metal',0x3a3a3c);
  A.q(20.7,23.1,0.9,3.9,D-0.4,'liso',0x34508a);
  A.q(21,22.8,1.2,1.8,D-0.44,'liso',0xe0a050);
  shopRow(B,0,33,8,1.2);
  shopRow(B,33,47,4,1.8);
  // green mural
  B.box(33,39,D-0.2,D,1.8,4.5,'liso',GREEN);
  for(let k=0;k<6;k++) for(let i=0;i<6;i++){
    const f=s=>2.2+k*0.34+0.05*(s-33)*(s-33)*0.8;
    const a=33.2+i*0.95,b=a+0.95; if(f(b)>4.4) continue;
    B.line(a,f(a),b,f(b),0.05,D-0.25,'liso',0x22301c);
  }
  for(let i=0;i<5;i++) B.bird(35+i*0.85,2.4+0.15*(i%3),0.5,D-0.28,0x182018);
  // ESPRIT
  B.box(39.2,42.4,D-0.15,D,1.8,4.45,'liso',0x9a7f62);
  for(let i=1;i<9;i++) B.q(39.2,42.4,1.8+i*0.29,1.83+i*0.29,D-0.18,'liso',0x6d573f);
  txt(B,'ESPRIT',39.5,42.4,2.75,0.45,D-0.24,0xe4e6ea,0.1);
  for(let i=0;i<8;i++) B.q(42.6+i*0.38,42.7+i*0.38,1.9,4.4,D-0.12,'liso',0xc9a878);
  B.box(45.4,47,D-0.12,D,1.8,4.5,'liso',0xaaa99e);

  // ---------- WHITE FACADE, MAIN WING ----------
  const E=66.7;
  B.q(0,47,LOW,TOP,W,'liso',WHITE);
  B.q(47,E,SOF,TOP,W,'liso',WHITE);
  joints(B,0,47,LOW,TOP,W); joints(B,47,E,SOF,TOP,W);
  const g2=(s,k)=>3+k*1.3+1.3*Math.cos((s-32)/25*Math.PI);
  waves(B,0,47,LOW,TOP-0.1,g2,0,11,W-0.05,1.9);
  waves(B,47,E,SOF,TOP-0.1,g2,3,11,W-0.05,1.6);
  B.box(0,E,W-0.05,0.65,15.95,16.12,'metal',0x4b4a4a);
  // banner
  B.box(53,65.9,0.12,W,10.9,15.3,'liso',PURPLE);
  txt(B,'PALATIN',58,61.6,14.1,0.62,0.07,INK,0.1);
  B.disk(61.85,14.41,0.3,0.34,0.07,0x8fd06a,8);
  txt(B,'BIENVENIDOS',53.8,62.7,12.35,1.25,0.07,GOLD,0.27);
  txt(B,'MODA CINE BELLEZA BANCOS GASTRONOMIA',53.8,62.7,11.55,0.32,0.07,INK,0.06);
  txt(B,'20',62.95,65.6,12.7,1.5,0.07,GOLD,0.3);
  txt(B,'ANOS',63.9,65.5,12.05,0.36,0.07,GOLD,0.08);
  B.disk(64.3,10.95,1.4,0.85,0.07,GOLD,8,0,Math.PI/2);
  for(let k=0;k<3;k++) B.line(63.4+k*0.6,15.1,65.6,14.0+k*0.35,0.1,0.07,'liso',GOLD);
  // floodlights on the parapet
  const lamps=[[A,4],[A,11],[A,24],[A,31],[B,8],[B,20],[B,32],[B,42],[B,50],[B,54],[B,57.5],[B,61],[B,64.5]];
  for(const l of lamps){
    l[0].post(l[1],0.43,0.04,16,17.3,0x3c3e42);
    l[0].post(l[1],0.4,0.2,17.2,17.4,0x3c3e42);
  }

  // ---------- ENTRANCE 1 RECESS ----------
  B.hor(47,E,W,9,SOF,'liso',DARK);
  for(let i=0;i<22;i++) B.hor(47.1,E,0.6+i*0.38,0.67+i*0.38,SOF-0.03,'liso',0x4a4644);
  for(let i=0;i<6;i++) for(const d of [1.4,3.6,6.6]) B.hor(48.5+i*3.2,48.75+i*3.2,d,d+0.25,SOF-0.06,'liso',LIGHT);
  B.side(47,W,9,LOW,SOF,'liso',GREY);
  B.side(47,D-0.25,9,0,LOW,'concreto',0xa19c92);
  for(let i=0;i<6;i++) B.box(47,55,1+i*0.5,9,i*0.3,(i+1)*0.3,'concreto',i%2?0x8a8781:0x94918a);
  for(const s of [51,52.6]){
    cuad(B.P(s,1.2,1.0),B.P(s,3.7,2.7),B.P(s,3.7,2.78),B.P(s,1.2,1.08),'metal',STEEL);
    B.post(s,1.23,0.03,0,1.08,STEEL);
    B.post(s,3.68,0.03,1.7,2.78,STEEL);
  }
  B.win(47,53.8,1.8,4.7,9,4,1,0x4f5750,STEEL);
  B.q(53.8,55.5,1.8,4.7,9,'liso',0x3a4a4c);
  B.q(47,55.5,5.5,6.6,9,'concreto',0xa9a69e);
  B.win(47,55.5,6.6,SOF,9,4,1,0x6a5c42,0x6c6a64);
  for(let j=0;j<3;j++) for(let i=0;i<9;i++) B.q(47.6+i*0.85,47.72+i*0.85,7.8+j*0.6,7.92+j*0.6,8.9,'liso',LIGHT);
  B.box(47,55.5,8.6,9,4.7,5.5,'liso',NAVY);
  txt(B,'BIENVENIDOS',48.6,53,4.88,0.44,8.54,INK,0.1);
  B.disk(54,5.1,0.42,0.38,8.55,GREEN,8);
  txt(B,'1',53.85,54.3,4.9,0.4,8.5,NAVY,0.09);
  B.q(53.9,54.8,1.8,3.8,8.85,'liso',0xd8d24a);
  canopy(B,47.8,55.4,1,9,5.7);

  // terrace, columns and wave-painted box
  B.box(55,E,0.45,5.4,0,1.8,'ladrillo',PLINTH);
  B.box(55,E,0.4,0.75,1.8,1.9,'concreto',0xb7a08c);
  B.col(56,1.7,0.55,1.7,SOF,CONC); B.col(64.8,1.7,0.55,1.7,SOF,CONC);
  B.q(55.5,66.9,4.9,SOF,4.5,'liso',WHITE);
  B.side(55.5,4.5,9,4.9,SOF,'liso',GREY);
  B.hor(55.5,66.9,4.5,5.4,4.9,'liso',GREY);
  waves(B,55.6,66.8,4.9,SOF,(s,k)=>5+k*0.6+1.1*Math.exp(-Math.pow((s-60.5)/2.6,2)),0,5,4.45,0.8,0.14);
  for(let i=0;i<9;i++) B.bird(59.4+i*0.72,6.7+i*0.3+(i%2)*0.45,0.75,4.4,GREEN);
  for(let i=1;i<5;i++) B.q(55.5+i*2.3,55.53+i*2.3,4.9,SOF,4.47,'liso',0xa3aab6);
  B.side(55.5,4.6,9,1.8,4.9,'concreto',CONC);
  B.win(55.5,66.9,1.8,4.9,5.3,6,1,0x5a6a68,0xc4c8c8);
  B.box(55.5,56.7,4.6,5.4,1.8,4.9,'concreto',CONC);
  B.box(62.6,63.8,4.6,5.4,1.8,4.9,'concreto',CONC);
  B.q(57.6,62.2,2,4.6,5.2,'liso',0xc3d3cf);
  for(const s of [60,61.2]){ B.disk(s,3.5,0.5,0.5,5.14,0x3a2a22,8); B.disk(s,3.35,0.3,0.36,5.1,0x9a6a4c,8); B.q(s-0.45,s+0.45,2.1,2.95,5.12,'liso',0xe9e6df); }

  // ---------- CORNER LED SCREEN ----------
  const R=fr(105.72,40.35,104.35,43.75);
  R.q(0,R.L,9.8,16.2,0,'liso',0x1d2226);
  R.hor(0,R.L,0,0.4,16.2,'liso',0x1d2226);
  R.hor(0,R.L,0,0.4,9.8,'liso',0x1d2226);
  B.q(E-0.25,66.75,9.8,16.2,W-0.05,'liso',0x33383c);
  for(let i=1;i<8;i++) R.q(0,R.L,9.8+i*0.8,9.83+i*0.8,-0.02,'liso',0x30363a);
  R.disk(R.L/2,13,1.5,2.0,-0.05,0x9be02c,16);
  R.disk(R.L/2,13,1.25,1.72,-0.09,0x6fc7a0,16);
  txt(R,'PALATINO',R.L/2-1.05,R.L/2+1.1,12.75,0.4,-0.13,0x173028,0.07);
  R.q(R.L/2,R.L/2+0.8,13.7,13.82,-0.13,'liso',0x173028);
  B.box(66,66.85,4.1,4.9,0,SOF,'concreto',CONC);

  // ---------- CURVED DRUM (right end) ----------
  const pts=[[104.4,43.85],[106.4,45.8],[108.3,47.7],[110.8,50.6],[111.7,52.7],[111.85,56],[111.5,59],[110.5,61.5],[109.1,63.2],[106.9,64.95],[104.2,66.75]];
  const cx=104.1, cz=55.3;
  const ring=k=>pts.map(p=>[cx+(p[0]-cx)*k,cz+(p[1]-cz)*k]);
  const o=ring(0.995), g=ring(0.92), u=ring(0.96);
  const core=fr(104.1,43.8,104.1,66.75);
  core.q(0,core.L,0,TOP,0,'liso',GREY);
  core.q(0.1,2.2,11.2,13.9,-0.03,'vidrio',GLASS);
  const flatRing=(p,q,y,m,c)=>{ for(let i=0;i<10;i++) cuad([p[i][0],y,p[i][1]],[p[i+1][0],y,p[i+1][1]],[q[i+1][0],y,q[i+1][1]],[q[i][0],y,q[i][1]],m,c); };
  const DT=16.8;
  let acc=0;
  for(let i=0;i<10;i++){
    const f=fr(o[i][0],o[i][1],o[i+1][0],o[i+1][1]);
    const h=fr(g[i][0],g[i][1],g[i+1][0],g[i+1][1]);
    const t=fr(u[i][0],u[i][1],u[i+1][0],u[i+1][1]);
    f.q(0,f.L,0,1.8,0,'ladrillo',PLINTH);
    h.win(0,h.L,1.8,5.3,0,2,1,i<3?0x5f7470:0x5c5038,0x8d9296);
    if(i>2) for(let k=1;k<6;k++) h.q(h.L*k/6-0.05,h.L*k/6+0.05,1.9,5.2,-0.08,'liso',0xb08d52);
    if(i%3===2) h.box(-0.35,0.35,-0.3,0.3,1.8,5.3,'concreto',CONC);
    f.q(0,f.L,5.3,11.2,0,'liso',WHITE);
    f.q(0,0.05,5.3,11.2,-0.02,'liso',0xa3aab6);
    f.q(f.L/2,f.L/2+0.04,5.3,11.2,-0.02,'liso',0xa3aab6);
    const w=(s,k)=>6+k*1.05+0.22*Math.sin((acc+s)*0.45+k*0.6);
    waves(f,0,f.L,5.3,11.2,w,0,4,-0.05,1.6,0.26);
    h.win(0,h.L,11.2,13.9,0,2,1,0x4a5866,0xb9bdc0);
    f.box(0.05,f.L-0.05,0.12,0.5,11.2,11.6,'liso',0x3f5230);
    if(i%3===1) h.box(-0.3,0.3,-0.35,0.2,11.2,13.9,'concreto',CONC);
    t.q(0,t.L,13.9,DT,0,'liso',WHITE);
    t.q(0,0.05,13.9,DT,-0.02,'liso',0xa3aab6);
    waves(t,0,t.L,13.9,DT,(s,k)=>14.4+k*0.85+0.2*Math.sin((acc+s)*0.4+k),0,2,-0.05,1.6,0.24);
    t.q(0,t.L,DT-0.12,DT+0.05,-0.04,'metal',0x4b4a4a);
    if(i>0&&i<8){ f.bird(f.L*0.35,7+(i*37%5)*0.6,1.2,-0.1,NAVY); f.bird(f.L*0.75,8.6-(i*23%4)*0.6,1.0,-0.1,NAVY); }
    acc+=f.L;
  }
  flatRing(o,g,1.8,'concreto',0xb7a08c);
  flatRing(o,g,5.3,'liso',DARK);
  flatRing(o,g,11.2,'concreto',0x8a8a84);
  flatRing(u,g,13.9,'liso',DARK);
  for(let i=0;i<10;i+=2) cuad([cx,DT-0.2,cz],[u[i][0],DT-0.2,u[i][1]],[u[i+1][0],DT-0.2,u[i+1][1]],[u[i+2][0],DT-0.2,u[i+2][1]],'concreto',ROOF);
  core.q(0.4,core.L-0.4,15.5,DT,0,'liso',WHITE);
  // PUNTO BLANCO sign
  const S=fr(g[0][0],g[0][1],g[2][0],g[2][1]);
  S.box(0.8,4.4,-0.2,0.05,3,3.75,'liso',DARK);
  S.disk(1.15,3.37,0.24,0.24,-0.25,INK,8);
  txt(S,'PUNTO BLANCO',1.55,4.3,3.2,0.34,-0.25,INK,0.07);

  // ---------- BACK ----------
  const K1=fr(104.1,66.75,93.4,66.7), K2=fr(93.4,66.7,93.4,69.75), K3=fr(93.4,69.75,0.2,69.75);
  for(const k of [K1,K2,K3]){
    k.q(0,k.L,0,TOP,0,'ladrillo',BRICK);
    k.q(0,k.L,0,1,-0.03,'concreto',CONC);
    for(const y of [5.3,10.4]) k.q(0,k.L,y,y+0.25,-0.03,'concreto',CONC);
    k.q(0,k.L,15.8,TOP,-0.03,'concreto',CONC);
  }
  K1.win(2,8.5,6.8,8.6,-0.02,4,1);
  for(let i=0;i<12;i++){
    const s=3+i*7.6;
    K3.win(s,s+4,6.8,8.4,-0.04,3,1);
    if(i%2===0) K3.win(s,s+4,12,13.4,-0.04,3,1);
    if(i>=3&&i<=6){ K3.q(s-0.3,s+4.3,0,4.4,-0.05,'metal',0x74787c); for(let j=1;j<4;j++) K3.q(s-0.3,s+4.3,j*1.1,j*1.1+0.05,-0.08,'metal',0x55585c); }
    else K3.win(s,s+4,2,4.2,-0.04,3,1);
  }

  // ---------- ROOFTOP ----------
  caja(42,78,15.5,19.2,44,65,'ladrillo',BRICK);
  techo(42.3,77.7,44.3,64.7,19.23,'concreto',ROOF);
  // atrium skylight
  caja(46,72,15.5,16.4,28,38,'metal',STEEL);
  inclinado(46,72,16.4,28,18.2,33,'vidrio',0x7f9aa6);
  inclinado(46,72,18.2,33,16.4,38,'vidrio',0x7f9aa6);
  for(const x of [46,72]) cuad([x,16.4,28],[x,16.4,33],[x,18.2,33],[x,16.4,38],'metal',STEEL);
  // plant units
  for(let i=0;i<5;i++) caja(82+(i%2)*6,85.5+(i%2)*6,15.5,17.3,46+i*3.8,48.4+i*3.8,'metal',0x9da1a3);
  for(let i=0;i<4;i++) caja(6+i*5,9+i*5,18.1,19.6,28,31,'metal',0x9da1a3);
  caja(32,37,15.5,18.4,52,60,'concreto',0x9c9890);
}
