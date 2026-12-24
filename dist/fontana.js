// Hotel La Fontana: huella catastral conservada para colisiones. Fachadas
// inspiradas en fotografías públicas; alturas y distribución de vanos aproximadas.
const {hypot,ceil,floor,atan2,max,min}=Math
export const predioFontana=479429652
export const celdaFontana='-2_-12'
export function sustituye(id,celda){return id===predioFontana&&celda===celdaFontana}
const area=q=>q.reduce((s,p,i)=>s+p[0]*q[(i+1)%q.length][1]-p[1]*q[(i+1)%q.length][0],0)
function prepararRotulo(T,mats){
 if(!mats||mats.rotuloFontana||typeof document==='undefined')return
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=128
 const g=canvas.getContext('2d');g.fillStyle='#eee9dc';g.textAlign='center';g.textBaseline='middle';g.font='bold 62px Georgia';g.fillText('HOTEL ESTELAR LA FONTANA',512,64,1000)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 mats.rotuloFontana=new T.MeshBasicMaterial({map,transparent:true,alphaTest:.2,side:T.DoubleSide})
}
// Obstáculos dentro de los patios; se conserva la colisión original del edificio.
export function murosInstitucionales(id,rect){
 if(id!==celdaFontana)return
 rect(-510,-3200,5,5,0)
 for(const [dx,dz] of [[-4,-3],[4,-3],[-4,3],[4,3]])rect(-510+dx,-3200+dz,1.3,1.3,0)
 rect(-508,-3142,2.5,2.1,-.38)
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(t.id!==celdaFontana)return
 const lote=d[1].find(o=>o[0]===predioFontana);if(!lote)return
 let q=lote[3].map(p=>[...p]);if(area(q)<0)q.reverse()
 const base=altura(-510,-3200), techo=base+19.2
 // Eje de acceso en la arista sur. Las jambas parten del andén local.
 const entrada=(u,d=0)=>[-494+(27.2*u+21.4*d)/Math.hypot(27.2,21.4),-3154.3+(-21.4*u+27.2*d)/Math.hypot(27.2,21.4)]
 const v=(p,y)=>[p[0],y-altura(...p),p[1]]
 const face=(points,c,m='solid',uv)=>b.face(m,points.map(([p,y])=>v(p,y)),c,uv??points.flatMap(([p,y])=>[p[0]*.25,y*.25]))
 const bordes=q.map((a,i)=>{let z=q[(i+1)%q.length],dx=z[0]-a[0],dz=z[1]-a[1],l=hypot(dx,dz);return {a,dx:dx/l,dz:dz/l,l}}).filter(e=>e.l>.2)
 for(const e of bordes){
  const punto=(u,off=0)=>[e.a[0]+e.dx*u+e.dz*off,e.a[1]+e.dz*u-e.dx*off]
  const p=punto(0),r=punto(e.l)
  face([[p,altura(...p)-.35],[p,techo],[r,techo],[r,altura(...r)-.35]],0xdba78c,'brick')
  if(n&&e.l>3){
   const count=max(1,floor(e.l/3.2)),step=e.l/count
   for(let i=0;i<count;i++)for(let f=0;f<6;f++){
    if(n===1&&i%2)continue
    const u=(i+.5)*step,w=min(1.55,step*.62),y=base+1.15+f*3.05
    if(!f&&hypot(...punto(u).map((a,j)=>a-entrada(13)[j]))<4.9)continue
    const a=punto(u-w/2,.035),c=punto(u+w/2,.035)
    face([[a,y],[a,y+1.55],[c,y+1.55],[c,y]],0xb8ab98)
    const ia=punto(u-w/2+.09,.055),ic=punto(u+w/2-.09,.055)
    face([[ia,y+.09],[ia,y+1.46],[ic,y+1.46],[ic,y+.09]],0x708288,'glass')
    if(n===2){
     const d=punto(u-.032,.066),fijo=punto(u+.032,.066)
     face([[d,y+.08],[d,y+1.47],[fijo,y+1.47],[fijo,y+.08]],0x50473b)
    }
    if(n===2&&f>0){
     const a=punto(u-w/2,.27),c=punto(u+w/2,.27)
     face([[a,y-.18],[a,y+.06],[c,y+.06],[c,y-.18]],0x704b37)
     face([[a,y+.05],[a,y+.21],[c,y+.21],[c,y+.05]],0x526540)
     if(e.l>12&&((i+f)%3!==0)){
      for(const lado of [-1,1]){
       const t=u+lado*.29,r=punto(t-.11,.29),z=punto(t+.11,.29)
       face([[r,y+.15],[r,y+.29],[z,y+.25],[z,y+.13]],lado===1?0xb73545:0xce6156)
      }
     }
    }
   }
  }
  // Alero inclinado hacia el interior; el polígono puede tener entrantes.
  if(e.l>1){
   const a=punto(0),c=punto(e.l),d=punto(e.l,-1.1),f=punto(0,-1.1)
   face([[f,techo+1.1],[d,techo+1.1],[c,techo],[a,techo]],0xb3795e,'clay')
  }
  yield
 }
 // Losas de cubierta siguiendo la huella, sin cerrar los patios abiertos.
 for(const tri of T.ShapeUtils.triangulateShape(q.map(p=>new T.Vector2(...p)),[])){
  let p=tri.map(i=>q[i]);if(area(p)>0)p.reverse()
  face(p.map(x=>[x,techo]),0x8c5341)
 }
 // Fuente y jardineras en el patio central: composición aproximada a la foto.
 if(n){
  const x=-510,z=-3200,y=altura(x,z), p=(h)=>[x,y+h-altura(x,z),z]
  b.rod('solid',0xb0a48c,p(.12),p(.48),2.5,2.5,16)
  b.rod('solid',0x60888a,p(.49),p(.53),2.25,2.25,16)
  b.rod('solid',0xb5a48c,p(.5),p(1.55),.32,.32,10)
  b.rod('solid',0xb5a48c,p(1.55),p(1.8),1.05,1.05,12)
  b.rod('solid',0x719b99,p(1.8),p(1.83),.92,.92,12)
  // Platos de agua, borde de piedra y surtidores de la fuente escalonada.
  for(const [radio,h] of [[2.23,.52],[.91,1.825]]){
   const borde=t=>[[x+radio*Math.cos(t),z+radio*Math.sin(t)],y+h]
   for(let j=0;j<20;j++)face([[[x,z],y+h],borde((j+1)*Math.PI/10),borde(j*Math.PI/10)],0x598482)
  }
  b.rod('solid',0x988870,p(1.82),p(2.42),.16,.085,10)
  b.rod('solid',0xcbba9b,p(2.42),p(2.59),.24,.07,10)
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4
   const chorro=(d,h)=>v([x+Math.cos(a)*d,z+Math.sin(a)*d],y+h)
   b.rod('solid',0x92b9b6,chorro(1.03,1.78),chorro(1.32,1.41),.032,.025,4)
   b.rod('solid',0x92b9b6,chorro(1.32,1.41),chorro(1.46,.51),.025,.038,4)
  }
  for(const [dx,dz] of [[-4,-3],[4,-3],[-4,3],[4,3]]){
   const X=x+dx,Z=z+dz;b.box('solid',0x9d7157,X,.25,Z,1.3,.5,1.3,0)
   b.rod('solid',0x546e3d,[X,.49,Z],[X,.91,Z],.67,.51,8)
   b.rod('solid',0x69874c,[X,.91,Z],[X,1.18,Z],.52,.05,8)
   for(let i=0;i<8;i++){
    const x=X+Math.sin(i*.785)*.52,z=Z+Math.cos(i*.785)*.52
    b.rod('solid',i%2?0xc93e41:0xd87b68,[x,.75,z],[x,.92,z],.125,.05,5)
   }
  }
 }
 // Garita de acceso en el retiro privado, de posición aproximada.
 if(n){
  const x=-508,z=-3142
  b.box('brick',0xc69b82,x,1.25,z,2.5,2.5,2.1,-.38)
  b.box('solid',0x303e3c,x,2.62,z,2.8,.2,2.4,-.38)
  b.box('solid',0x52696a,x+.55,1.55,z+1,1.1,.9,.06,-.38)
 }
 // Marquesina y rótulo en el frente meridional, ubicados sobre la huella.
 if(n){
  prepararRotulo(T,mats)
  const y=altura(...entrada(13))+.13
  const frente=(a,c,h,k,d,color,m='solid')=>{
   const p=entrada(a,d),q=entrada(c,d)
   face([[p,y+h],[q,y+h],[q,y+k],[p,y+k]],color,m,[0,0,1,0,1,1,0,1])
  }
  // Portada en arco, puertas de vidrio, zócalo y travesaños de bronce.
  frente(9,17,-.22,3.53,.08,0x342e27)
  for(let i=0;i<6;i++){
   const u=9.18+i*1.28
   frente(u,u+1.2,.32,2.74,.115,0x637b78,'glass')
   frente(u,u+1.2,2.81,3.38,.115,0x475d61,'glass')
  }
  for(const u of [12.85,13.07])frente(u,u+.05,1.15,1.75,.18,0xb29163)
  for(const u of [8.74,17.26])frente(u-.18,u+.18,-.22,3.46,.22,0xc5ae89)
  for(let k=0;k<12;k++){
   const curva=(j,r)=>[entrada(13+r*Math.cos(j*Math.PI/12),.225),y+2.57+r*.43*Math.sin(j*Math.PI/12)]
   face([curva(k,2.25),curva(k,2.55),curva(k+1,2.55),curva(k+1,2.25)],0xb99b75)
  }
  const ang=Math.atan2(-21.4,27.2)
  for(let j=0;j<3;j++){
   const p=entrada(13,.4+.27*j)
   b.box('cement',0xcfc3ac,p[0],y-altura(...p)+.24-j*.09,p[1],8.9,.17,.62,ang)
  }
  const techo=entrada(13,1.62)
  b.box('solid',0x303d39,techo[0],y-altura(...techo)+3.99,techo[1],10.2,.78,3.24,ang)
  for(const u of [8.35,17.65]){
   const z=entrada(u,3)
   b.rod('solid',0x45443b,v(z,altura(...z)+.1),v(z,y+3.69),.095,.095,8)
   b.rod('solid',0xb8a78a,v(z,altura(...z)+.08),v(z,y+.61),.21,.16,8)
  }
  frente(7.9,18.1,4.32,4.4,3.26,0xbc9f70)
  if(mats?.rotuloFontana)frente(8,18,3.61,4.31,3.275,0xffffff,'rotuloFontana')
 }
}
