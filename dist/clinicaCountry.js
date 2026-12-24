// Volúmenes comprobados del complejo de Clínica del Country junto a la 15.
// Las huellas están en metros, en el sistema del mapa del juego.
import {volumen as marcoLocal,emitirModelo} from './frentes85.js'

function etiqueta(T,mats,texto='CLÍNICA DEL COUNTRY',subtitulo='UNIDAD MÉDICA'){
 if(mats.rotuloCountry)return mats.rotuloCountry
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=160
 const g=canvas.getContext('2d')
 g.fillStyle='#f7f7f3';g.fillRect(0,0,1024,160)
 g.fillStyle='#174b78';g.fillRect(30,30,15,100);g.fillRect(0,72,75,16)
 g.fillStyle='#22313d';g.font='bold 64px Arial';g.textBaseline='middle';g.fillText(texto,102,68)
 g.font='bold 31px Arial';g.fillText(subtitulo,105,121)
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 return mats.rotuloCountry=new T.MeshPhongMaterial({map:tex,vertexColors:true,side:T.DoubleSide,specular:0x202020,shininess:20})
}

function centro(r){return r.reduce((a,p)=>[a[0]+p[0]/r.length,a[1]+p[1]/r.length],[0,0])}
function marco(r,i){
 const [x,z]=r[i],[X,Z]=r[(i+1)%r.length],L=Math.hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L,[cx,cz]=centro(r)
 const nx=v,nz=-u,mx=(x+X)/2,mz=(z+Z)/2
 const lado=(nx*(mx-cx)+nz*(mz-cz))>=0?1:-1
 return {i,x,z,L,u,v,lado,mx,mz,p:(s,y,d=0)=>[x+u*s+v*d,y,z+v*s-u*d]}
}
function frente(r,objetivo){
 let best=null,puntaje=Infinity
 for(let i=0;i<r.length;i++){
  const f=marco(r,i),dist=Math.hypot(f.mx-objetivo[0],f.mz-objetivo[1])
  const hacia=(objetivo[0]-f.mx)*f.v*f.lado+(objetivo[1]-f.mz)*(-f.u)*f.lado
  const p=dist+(hacia<0?100:0)-Math.min(12,f.L)*.08
  if(p<puntaje){best=f;puntaje=p}
 }
 return best
}
function panel(b,f,a,e,y0,y1,d,color,mat='cement'){
 if(e-a<.05||y1-y0<.05)return
 const P=f.p,off=f.lado*d
 const q=[P(a,y0,off),P(a,y1,off),P(e,y1,off),P(e,y0,off)]
 b.face(mat,f.lado>0?q:q.slice().reverse(),color)
}
function caja(b,f,s,y,d,w,h,prof,color,mat='solid'){
 marcoLocal(b,2,f.x,f.z,f.u,f.v).caja(s-w/2,s+w/2,y-h/2,y+h/2,f.lado*d+prof/2,f.lado*d-prof/2,color,mat)
}
function rotulo(b,T,mats,f,s,y,w,h,d=.14){
 const P=f.p,off=f.lado*d,mat=etiqueta(T,mats)
 const q=[P(s-w/2,y-h/2,off),P(s-w/2,y+h/2,off),P(s+w/2,y+h/2,off),P(s+w/2,y-h/2,off)]
 b.face('rotuloCountry',f.lado>0?q:q.slice().reverse(),0xffffff,[1,0,1,1,0,1,0,0])
}
function techo(T,b,r,y,color){
 const pts=r.map(([x,z])=>new T.Vector2(x,z)),tris=T.ShapeUtils.triangulateShape(pts,[])
 for(const t of tris)b.face('cement',t.reverse().map(i=>[r[i][0],y,r[i][1]]),color)
}
function* volumen(T,mats,b,r,cfg,nivel){
 const H=cfg.h,step=(H-3.25)/(cfg.pisos-1),pie=-.28
 techo(T,b,r,H+.16,cfg.techo)
 for(let i=0;i<r.length;i++){
  const f=marco(r,i),L=f.L
  if(L<1.1)continue
  const wallMat=cfg.muro,base=cfg.base||3.25
  panel(b,f,0,L,pie,H,.025,cfg.color,wallMat)
  // Zócalo institucional y nivel de acceso con vestíbulo acristalado.
  if(cfg.vestibulo){
   panel(b,f,0,L,pie,base,.075,cfg.zocalo,'cement')
   const n=Math.max(1,Math.floor(L/(cfg.vestibulo===true?3.35:4.1))),bay=L/n
   for(let j=0;j<n;j++){
    const a=j*bay+.14,e=(j+1)*bay-.14
    if(e>a)panel(b,f,a,e,.55,base-.26,.135,0x354146,'glass')
    caja(b,f,j*bay+bay/2,base-.08,.16,bay-.12,.14,.18,0x6a655d,'steel')
   }
  }
  const bays=Math.max(1,Math.round(L/(cfg.bay||3.25))),w=L/bays
  for(let floor=0;floor<cfg.pisos-1;floor++){
   if(floor%3===0)yield
   const y=base+floor*step,top=Math.min(H-.34,y+step)
   if(y>H-.15)continue
   if(floor>0||!cfg.vestibulo)panel(b,f,0,L,y-.10,y+.08,.09,cfg.banda,'cement')
   for(let j=0;j<bays;j++){
    const a=j*w+w*.18,e=(j+1)*w-w*.18
    const sill=y+.43,head=Math.min(top-.24,y+step*.73)
    if(head<=sill)continue
    panel(b,f,a,e,sill,head,.10,cfg.vidrio,'glass')
    if(cfg.tipo==='ladrillo'&&floor>0){
     panel(b,f,a-.035,a+.035,sill,head,.17,cfg.marco,'cement')
     panel(b,f,e-.035,e+.035,sill,head,.17,cfg.marco,'cement')
    }
    if(cfg.tipo==='cristal'){
     panel(b,f,a,e,head-.035,head+.035,.18,cfg.metal,'steel')
    }else{
     panel(b,f,a,e,sill-.09,sill+.025,.18,cfg.marco,'cement')
    }
   }
  }
  if(cfg.tipo==='cristal'){
   for(let s=1.2;s<L;s+=cfg.pilar||5.2)panel(b,f,s-.105,s+.105,base,H,.22,cfg.pilarColor,'cement')
   for(let y=base+step;y<H;y+=step)panel(b,f,0,L,y-.10,y+.08,.23,cfg.metal,'steel')
  }
  if(cfg.entrada&&f.i===cfg.entrada.i){
   const s=L*.52,w=Math.min(9.2,L*.38)
   panel(b,f,s-w/2,s+w/2,.35,3.05,.32,0x36454a,'glass')
   panel(b,f,s-w/2-.18,s-w/2,.25,3.25,.39,cfg.marco,'cement')
   panel(b,f,s+w/2,s+w/2+.18,.25,3.25,.39,cfg.marco,'cement')
   caja(b,f,s,3.38,.82,w+1.3,.22,1.65,cfg.marco,'cement')
   caja(b,f,s,3.51,.82,w+1.4,.065,1.72,0xe2dfd7,'cement')
   if(cfg.tipo==='cristal'){
    panel(b,f,s-w/2-.32,s+w/2+.32,3.61,4.38,.43,0xaf2733,'solid')
    for(let j=-1;j<=1;j++)caja(b,f,s+j*w*.25,1.69,.38,.07,2.72,.11,0xcbd4db,'steel')
   }
   if(cfg.rotulo)rotulo(b,T,mats,f,s,4.15,Math.min(8.8,L*.62),1.28,.49)
  }
  if(nivel===2&&cfg.ventanaCorrida&&L>10){
   for(let y=base+step+.15;y<H-step*.25;y+=step){
    panel(b,f,.24,L-.24,y,y+step*.56,.13,cfg.vidrio,'glass')
    panel(b,f,.24,L-.24,y-.09,y-.025,.18,cfg.metal,'steel')
   }
  }
 }
}

function puente(b){
 // El panorama de urgencias muestra el conector cerrado entre el ala de ladrillo
 // del oeste y el pabellón bajo del este; las cotas quedan como aproximación.
 const {caja}=marcoLocal(b,2,0,0,1,0)
 function bloque(m,c,x,y,z,w,h,d){
  caja(x-w/2,x+w/2,y-h/2,y+h/2,-z+d/2,-z-d/2,c,m)
 }
 const x0=25.6,x1=46.1,z=1009.3,L=x1-x0,c=(x0+x1)/2
 bloque('cement',0xe7e5df,c,8.05,z,L,3.35,3.6,0)
 for(const zz of [z-1.84,z+1.84]){
  b.face('glass',[[x0+1,7.55,zz],[x0+1,8.92,zz],[x1-1,8.92,zz],[x1-1,7.55,zz]],0x46545a)
  for(let x=x0+1.2;x<x1-1;x+=3.1)bloque('steel',0xbec4c4,x,8.22,zz,.09,1.55,.12,0)
 }
 bloque('cement',0xd3d2cc,c,9.79,z,L+.9,.22,4.05,0)
}

 const conf={
  // Pabellón vinculado al pin de urgencias en Carrera 15/Calle 84 y a la foto
  // de fotos de calle rotulada “Urgencias Adultos Clínica del Country”.
  212828041:{pisos:7,h:25.4,tipo:'ladrillo',muro:'brick',color:0x995b43,marco:0xd8d6d0,banda:0xd6d3cd,vidrio:0x34464e,techo:0x777671,zocalo:0xe8e6e0,vestibulo:true,bay:3.1,rotulo:true},
  // Cuerpo bajo al lado del acceso; el rótulo Unidad Médica sí es legible en
  // el panorama de 2021. La farmacia se omite: el comercio del atlas cambió.
  1456615825:{pisos:5,h:18.1,tipo:'mixto',muro:'cement',color:0xe9e8e2,marco:0xb8b9b4,banda:0xe0dfd9,vidrio:0x3b4d51,techo:0x85847f,zocalo:0xf2f0ea,vestibulo:4.1,bay:3.1,entrada:true,rotulo:true},
  // Frente de Calle 84 fotografiado en agosto de 2025: vidrio oscuro, aletas
  // blancas, remate horizontal metálico, panel rojo y acceso transparente.
  1953921418:{pisos:6,h:21.6,tipo:'cristal',muro:'glass',color:0x26343b,marco:0xf0f0ec,banda:0xb5c0c2,vidrio:0x24343d,metal:0xb9c2c3,pilarColor:0xf0f0ed,techo:0x626a6a,zocalo:0xedece8,vestibulo:3.2,bay:4.2,pilar:5.5,entrada:true,ventanaCorrida:true},
 }
export function clinicaCountry(T,mats,b,id,nivel,ring,diferir=false){
 const cfg=conf[id]
 if(!cfg||!Array.isArray(ring)||ring.length<3)return false
 const r=ring
 const camera=id===212828041?[.95,1009.65]:id===1456615825?[1,1009]:[86.39,990.87]
 const entrada=cfg.entrada||cfg.rotulo?frente(r,camera):null
 function* pasos(){
  yield* volumen(T,mats,b,r,{...cfg,entrada},nivel)
  if(id===212828041&&nivel===2)puente(b)
 }
 return emitirModelo(pasos(),diferir)
}
