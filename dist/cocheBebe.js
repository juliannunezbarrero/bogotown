// El coche de bebé, modelado aquí: moisés forrado, capota de pliegues, cubrepiés, cobija, chasis de tubo, canasta y
// cuatro ruedas de rayos. Una sola geometría; bebes.js la instancia, tiñe la tela y gira las ruedas en el sombreador.
// Avanza hacia +Z; origen en el piso, bajo el puño (que queda a 0,96 m). El bebé mira a quien lo empuja.
// Atributos: color, tela (0 fija, 1 tela del coche, 2 gorro y cobija) y rueda (0 ninguna, 1–4).
import * as T from './three.module.min.js'
const {sin,cos,PI,abs,sign}=Math
export const RUEDAS=[[-.25,.15,.35,.15],[.25,.15,.35,.15],[-.23,.12,.86,.12],[.23,.12,.86,.12]] // x,y,z,radio
const CENTRO=.6,BORDE=.76,LARGO=.38,ANCHO=.215
const METAL=[.5,.51,.53],NEGRO=[.035,.035,.04],LLANTA=[.045,.045,.05],FORRO=[.72,.69,.63],CUERO=[.2,.105,.055],MALLA=[.1,.1,.11],PIEL=[.86,.62,.5]
const potencia=(c,n)=>sign(c)*Math.pow(abs(c),2/n)
export function geometriaCoche(){
 const P=[],N=[],C=[],F=[],R=[],I=[]
 function meter(g,color,tela=0,rueda=0){
  const base=P.length/3,p=g.attributes.position,n=g.attributes.normal
  for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));C.push(...color);F.push(tela);R.push(rueda)}
  for(let i=0;i<g.index.count;i++)I.push(base+g.index.getX(i))
  g.dispose()
 }
 // Superficie f(i/nu, j/nv); `cerrada` une el último i con el primero. `dentro` invierte la cara.
 function piel(f,nu,nv,color,tela,cerrada=false,dentro=false){
  const g=new T.BufferGeometry(),p=[],ix=[],m=cerrada?nu:nu+1
  for(let j=0;j<=nv;j++)for(let i=0;i<m;i++)p.push(...f(i/nu,j/nv))
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){
   const a=j*m+i,b=j*m+(i+1)%m,c=a+m,d=b+m
   if(dentro)ix.push(a,b,c,b,d,c);else ix.push(a,c,b,b,c,d)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals()
  meter(g,color,tela)
 }
 const tubo=(puntos,r,color,tela=0,tramos=puntos.length*3,lados=6,cerrado=false)=>
  meter(new T.TubeGeometry(new T.CatmullRomCurve3(puntos.map(q=>new T.Vector3(...q)),cerrado,'catmullrom',.35),tramos,r,lados,cerrado),color,tela)

 // Moisés: óvalo que se abre hacia el borde, con la base redondeada.
 const ovalo=(u,e,y,n=2.5)=>{const a=u*2*PI;return [ANCHO*e*potencia(cos(a),n),y,CENTRO+LARGO*e*potencia(sin(a),n)]}
 const casco=(u,v)=>{const t=v*PI/2;return ovalo(u,v<.45?.86*sin(v/.45*PI/2)+.001:.86+.14*(v-.45)/.55,v<.45?.5+.035*(1-cos(v/.45*PI/2)):.535+(BORDE-.535)*(v-.45)/.55+0*t)}
 piel(casco,22,7,[1,1,1],1,true)
 piel((u,v)=>ovalo(u,.965-.05*(1-v),.62+(BORDE-.62)*v),22,1,FORRO,0,true,true)
 piel((u,v)=>ovalo(u,.93*(1-v)+.001,.64+.012*v),18,1,[.86,.84,.8],0,true)
 // Ribete del borde y faldón de la costura.
 tubo(Array.from({length:20},(_,i)=>ovalo(i/20,.99,BORDE)),.011,CUERO,0,30,5,true)

 // Capota: media naranja de varillas que gira en el centro del moisés; la tela se hunde un poco entre varillas.
 const VARILLAS=5,ABRE=1.86
 const radio=f=>LARGO*(1-.07*sin(f*PI/2))
 const capota=(u,v,e=1)=>{
  const fi=v*ABRE,k=(v*VARILLAS)%1,hondo=1-.045*sin(PI*k),a=u*PI,s=Math.pow(sin(a),2/2.5)
  const r=radio(v)*e*(1-(1-hondo)*Math.min(1,s*1.4))
  return [ANCHO*1.015*e*potencia(cos(a),2.5),BORDE+r*s*sin(fi),CENTRO+r*s*cos(fi)]
 }
 piel((u,v)=>capota(u,v),16,VARILLAS*3,[1,1,1],1)
 piel((u,v)=>capota(u,v,.965),12,5,FORRO,0,false,true)
 for(let k=1;k<=VARILLAS;k++)tubo(Array.from({length:13},(_,i)=>capota(i/12,Math.min(1,k/VARILLAS)-(k<VARILLAS?0:.001),1.004)),k<VARILLAS?.0045:.0095,k<VARILLAS?[.8,.8,.8]:CUERO,k<VARILLAS?1:0,14,k<VARILLAS?3:5)
 for(const x of [-1,1])meter(new T.CylinderGeometry(.022,.022,.016,10).rotateZ(PI/2).translate(x*(ANCHO+.008),BORDE-.005,CENTRO),METAL)

 // Cubrepiés abombado del lado de quien empuja, doblez de la cobija y el bebé.
 const tapa=(z0,z1,alto,nu,nv,color,tela,e=.985)=>piel((u,v)=>{
  const z=z0+(z1-z0)*v,q=Math.min(1,abs(z-CENTRO)/(LARGO*e)),w=ANCHO*e*Math.pow(Math.max(0,1-Math.pow(q,2.5)),1/2.5),x=(2*u-1)*w
  return [x,BORDE+.004+alto*Math.pow(Math.max(0,1-(2*u-1)**2),.7)*Math.min(1,Math.pow(Math.max(0,1-q)*3.2,.6)),z]
 },nu,nv,color,tela,false,false)
 tapa(CENTRO-LARGO*.984,CENTRO-.06,.055,10,7,[.93,.93,.93],1)
 tapa(CENTRO-.085,CENTRO+.01,.07,10,2,[.95,.95,.95],2)
 const bola=(r,x,y,z,ex,ey,ez,color,tela,a=10,b=6)=>meter(new T.SphereGeometry(r,a,b).scale(ex,ey,ez).translate(x,y,z),color,tela)
 bola(.066,0,.765,.7,.95,.95,1,PIEL,0)
 bola(.071,0,.772,.715,1,1,.92,[.95,.95,.95],2)
 bola(.012,0,.772,.632,1,1,1,[.8,.52,.42],0,6,5)
 for(const x of [-.024,.024])bola(.0065,x,.788,.64,1,1,.6,[.05,.035,.03],0,6,4)

 // Chasis: dos largueros del puño al eje delantero, dos apoyos del eje trasero al moisés y travesaños.
 for(const x of [-1,1]){
  tubo([[x*.215,.955,.01],[x*.232,.9,.05],[x*.236,.68,.2],[x*.236,.44,.42],[x*.228,.24,.68],[x*.205,.125,.86]],.0115,METAL,0,12,6)
  tubo([[x*.222,.155,.35],[x*.236,.3,.43],[x*.236,.47,.56],[x*.225,.6,.62]],.0105,METAL,0,6,6)
  meter(new T.CylinderGeometry(.02,.02,.022,10).rotateZ(PI/2).translate(x*.243,.405,.475),NEGRO)
 }
 tubo([[-.215,.955,.01],[-.2,.965,-.003],[-.1,.965,-.006],[.1,.965,-.006],[.2,.965,-.003],[.215,.955,.01]],.0165,CUERO,0,8,7)
 tubo([[-.25,.15,.35],[.25,.15,.35]],.01,METAL,0,1,6)
 tubo([[-.23,.12,.86],[.23,.12,.86]],.01,METAL,0,1,6)
 tubo([[-.232,.47,.4],[.232,.47,.4]],.009,METAL,0,1,6)
 // Canasta de tela con borde.
 const cesta=(u,v,e=1)=>{const a=u*2*PI;return [.17*e*(.88+.12*v)*potencia(cos(a),5),.19+.13*v,.6+.2*e*(.9+.1*v)*potencia(sin(a),5)]}
 piel((u,v)=>cesta(u,v),16,1,MALLA,0,true);piel((u,v)=>cesta(u,v,.97),16,1,[.07,.07,.08],0,true,true)
 piel((u,v)=>{const q=cesta(u,0,1-v*.999);return [q[0],.192,q[2]]},16,1,[.08,.08,.09],0,true)
 piel((u,v)=>{const q=cesta(u,0,1-v*.999);return [q[0],.189,q[2]]},16,1,[.06,.06,.07],0,true,true)
 tubo(Array.from({length:16},(_,i)=>cesta(i/16,1)),.007,METAL,0,20,4,true)

 // Ruedas: llanta, aro, rayos y buje; cada vértice sabe de cuál rueda es.
 RUEDAS.forEach(([x,y,z,r],i)=>{
  const poner=(g,color)=>meter(g.rotateY(PI/2).translate(x,y,z),color,0,i+1)
  poner(new T.TorusGeometry(r-.017,.017,6,20),LLANTA)
  poner(new T.TorusGeometry(r-.036,.0055,4,16),[.62,.63,.65])
  poner(new T.CylinderGeometry(.021,.021,.042,8).rotateX(PI/2),[.3,.31,.33])
  for(let k=0;k<4;k++)poner(new T.BoxGeometry(.007,2*(r-.037),.007).rotateZ(k*PI/4),[.62,.63,.65])
 })
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3))
 g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setAttribute('tela',new T.Float32BufferAttribute(F,1));g.setAttribute('rueda',new T.Float32BufferAttribute(R,1))
 g.setIndex(I)
 return g
}
