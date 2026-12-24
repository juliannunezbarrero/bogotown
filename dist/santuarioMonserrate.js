// Basílica del Señor de Monserrate: volúmenes, vanos y cubiertas, sin materiales del motor.
// La dibujan el modelo cercano (monserrate.js) y la silueta que se ve desde toda la ciudad (santuariosLejanos.js), para
// que al relevarse no cambie la forma. Planta y alturas de las partes: © colaboradores de OpenStreetMap (ODbL);
// fachada, arcos, torre y remates, mirados en fotos de calle de 2014, 2017 y 2022.
const {PI,cos,sin,hypot,max,min,ceil}=Math
// Marco propio: u corre por el pórtico hacia el oriente, v entra al templo e y se cuenta desde el piso del atrio.
export const PISO=624
const O=[3350.1,7221],U=[.89375,-.44857]
export const aMundo=(u,v)=>[O[0]+U[0]*u+U[1]*v,O[1]+U[1]*u-U[0]*v]
export const aLocal=(x,z)=>[(x-O[0])*U[0]+(z-O[1])*U[1],(x-O[0])*U[1]-(z-O[1])*U[0]]
export const haciaMundo=(u,y,v)=>[U[0]*u+U[1]*v,y,U[1]*u-U[0]*v]
export const COLOR={cal:'#efece4',piedra:'#c8ad80',zocalo:'#91877a',rojo:'#6c2d25',teja:'#a2664e',vano:'#2b2725',madera:'#80542f',ocre:'#b98b50',crema:'#eee6d3'}
const C=COLOR
export const CUERPO={u0:-.3,u1:29.9,v0:-.3,v1:62.5}
export const TORRE={u:1.2,v:27.8}
const APSE={u:13.25,v:62.5,r:13}
// Pinos y eucaliptos altos al oriente y al norte del templo: [u, v, cota del suelo, alto]. En la realidad son la masa
// oscura contra la que se recorta el blanco. Los siembra source/monserrate/celdas.mjs y la silueta los dibuja igual.
export const arboleda=[[24.9,-29.9,616,22],[74.8,-29.7,589.3,23],[37.2,-29.5,611.7,21],[50.9,-29.4,603.3,25],[44.2,-27.7,608.4,21],[67.3,-27.1,593.4,22],[81.4,-26.4,587,23],[58.1,-26.3,598.8,25],[1.3,-25.5,609.6,24],[29.8,-25.4,615.5,25],[39.5,-23.4,612,24],[52.2,-22.3,603.2,21],[75.8,-22.2,590,23],[62.9,-21.8,596.3,23],[69.8,-19.7,593,22],[85.3,-19.3,587.8,21],[29.1,-17.9,617.7,24],[57,-15.9,600.6,30],[40.9,-15.8,612.5,32],[48,-15.5,607.3,29],[63.4,-15.2,596.9,31],[79,-15.1,590.8,31],[72.3,-13.5,593.2,31],[33.7,-13.4,617.3,34],[44.8,-9.5,610.6,32],[82.7,-8.2,592.7,24],[54.6,-8,603.7,32],[37,-7.6,617.2,34],[63.9,-5.7,599.4,32],[70.1,-3,597.9,33],[76.9,-1.7,596.9,33],[49.7,-1.5,608.6,34],[39.3,-1.3,616.9,33],[85.6,1.2,597.4,21],[59.3,2.7,604.9,30],[72.8,3.4,600.9,32],[65.5,4.4,603.4,33],[46.7,5.1,612.8,31],[53.3,5.7,608.8,31],[59.2,9.1,607.8,33],[81.1,9.3,602.7,32],[70,13.1,607.5,31],[51.2,13.1,613.2,32],[75.7,17.2,608.2,30],[84,17.6,606.3,20],[82.1,24.3,609,22],[85.8,30.1,609.3,21],[65.4,36.3,620,31],[84.1,37.7,612.7,26],[77,41.1,616.9,32],[68.1,43,621.2,31],[85.5,46.9,614.5,23],[79,49.1,618.4,30],[71.7,50,622.5,34],[84.6,54.4,616.6,23],[74.2,58.5,624.1,32],[31.8,59.3,623.4,31],[83.9,62.1,619.5,25],[30.6,67.8,619.8,29],[80.1,69.4,623.7,34],[72.8,73.5,627.3,29],[53.3,74.8,626.1,31],[25.4,75.2,614.4,25],[34.3,76.7,618.2,29],[1.2,77.2,607,21],[43.9,77.3,622.3,33],[85.3,77.3,622.5,22],[78,77.8,626.5,33],[19,79.1,610.3,23],[9,79.5,607.1,22],[55.5,81.6,626.4,24],[0.4,83.8,602.3,24],[-21,84,597.1,24],[84.3,84.1,624.9,24],[77.3,84.7,628.2,21],[26.4,84.8,611.6,20],[13.8,85.1,605.6,24],[-13.6,86.3,598.1,24],[34.7,86.3,615.8,23],[56.5,88,626,24],[-25.8,88.7,594.1,24],[8.1,89.4,601,23],[-6.7,90.3,597,24],[-18.3,90.8,594.8,25],[86,91.1,625.9,22],[22.9,91.4,607.8,23],[1.9,91.8,597.6,25],[36.2,92.7,615.3,24],[29.8,93.1,611.7,23],[79.4,93.5,629.1,21],[-12.3,94.3,594,20],[55.7,94.7,624.9,22],[-4.5,96.7,593.5,25],[15.9,97,602,24],[-19.2,97.4,591,20],[64.3,98.5,627.1,21],[83.5,98.6,628.7,26],[35.8,99.2,614,22],[-26,100.7,588.6,22],[8.5,100.8,596.1,22],[-10.6,100.9,590.7,21],[29.6,101,610.5,22],[0.2,101.2,592.4,21],[21.7,103,604.9,24],[60.4,104.3,625.4,25],[-19.2,104.5,587.4,24],[39.1,105,614.7,25],[85.2,105.5,629.3,21],[-25.4,107.2,586,25],[4.8,107.3,592.6,24],[-11.7,107.4,587.7,25],[-4.9,107.6,589.5,22],[14.1,108.2,597.9,20],[53.1,109.3,622.5,24],[26,109.9,606.2,20],[68.7,110.3,627.4,21],[33.1,110.3,610.5,24],[60.2,110.7,625.1,22],[-17.3,111.3,585.2,20],[40.9,111.3,614.7,23],[19.9,112,601.1,23],[0.3,112,590.3,22]]
// Contorno que baja en piedra hasta la ladera.
export function contorno(){
 const r=[[-.3,-.3],[-.3,22.7],[-5.2,22.8],[-5,41.3],[-.2,41.3],[-.1,62.5]]
 for(let i=1;i<12;i++){const a=PI-i*PI/12;r.push([APSE.u+APSE.r*cos(a),APSE.v+APSE.r*sin(a)])}
 r.push([26.4,62.5],[26.5,40.2],[29.9,40.2],[29.9,-.3])
 return r
}
// k(puntos, color, tipo, normal, baño): puntos en metros del juego; baño, luz de los reflectores de noche, por vértice.
// n: 0 volúmenes con los vanos pintados; 1 con arcos; 2 con derrames, artesonado y molduras.
export function* basilica(k,n,suelo){
 const P=(u,y,v)=>{const p=aMundo(u,v);return [p[0],y+PISO,p[1]]}
 // El haz sube desde el zócalo y se apaga con la altura; la torre lleva los suyos.
 let bano=null
 const haz=y=>bano??max(.34,1-max(0,y)/17)
 const cara=(q,f,c,m='cal',b=null)=>k(q.map(p=>P(...p)),c,m,haciaMundo(...f),b??(m==='cal'?q.map(p=>haz(p[1])):q.map(()=>.12)))
 const caja=(u0,u1,v0,v1,y0,y1,c,m='solid',sin='')=>{
  if(!sin.includes('f'))cara([[u0,y0,v0],[u1,y0,v0],[u1,y1,v0],[u0,y1,v0]],[0,0,-1],c,m)
  if(!sin.includes('d'))cara([[u0,y0,v1],[u1,y0,v1],[u1,y1,v1],[u0,y1,v1]],[0,0,1],c,m)
  if(!sin.includes('i'))cara([[u0,y0,v0],[u0,y0,v1],[u0,y1,v1],[u0,y1,v0]],[-1,0,0],c,m)
  if(!sin.includes('r'))cara([[u1,y0,v0],[u1,y0,v1],[u1,y1,v1],[u1,y1,v0]],[1,0,0],c,m)
  if(!sin.includes('t'))cara([[u0,y1,v0],[u1,y1,v0],[u1,y1,v1],[u0,y1,v1]],[0,1,0],c,m)
  if(sin.includes('a')||y0<=0)return
  cara([[u0,y0,v0],[u1,y0,v0],[u1,y0,v1],[u0,y0,v1]],[0,-1,0],c,m)
 }
 // Muro sobre u (v fijo) o sobre v (u fijo), con vanos [a,b,y0,y1,{arco,abierto,c}] ordenados.
 function muro(eje,pos,a,b,y0,y1,signo,vanos=[],c=C.cal,hondo=.32){
  const Q=eje==='u'?(s,y,d=0)=>[s,y,pos-signo*d]:(s,y,d=0)=>[pos-signo*d,y,s],f=eje==='u'?[0,0,signo]:[signo,0,0],al=eje==='u'?s=>[s,0,0]:s=>[0,0,s]
  const r=(s,t,p,q)=>{if(t-s>.01&&q-p>.01)cara([Q(s,p),Q(t,p),Q(t,q),Q(s,q)],f,c)}
  let s=a
  for(const [p,q,h0,h1,o={}] of vanos){
   r(s,p,y0,y1);r(p,q,y0,h0);r(p,q,h1,y1);s=q
   const R=o.arco?min((q-p)/2,h1-h0):0,seg=o.arco?n>1?10:n?6:2:0,m=(p+q)/2,ya=h1-R,arco=[]
   for(let i=0;i<=seg;i++){const g=PI-i*PI/seg;arco.push([m+(q-p)/2*cos(g),ya+R*sin(g)])}
   for(let i=0;i<seg;i++){const [e,w]=arco[i],[g,x]=arco[i+1];cara([Q(e,w),Q(g,x),Q(g,h1),Q(e,h1)],f,c)}
   const D=o.abierto?hondo:n>1?min(hondo,.26):0
   if(D){
    cara([Q(p,h0),Q(p,h0,D),Q(p,ya,D),Q(p,ya)],al(1),c);cara([Q(q,h0),Q(q,h0,D),Q(q,ya,D),Q(q,ya)],al(-1),c)
    if(!o.arco)cara([Q(p,h1),Q(q,h1),Q(q,h1,D),Q(p,h1,D)],[0,-1,0],c)
    else for(let i=0;i<seg;i++){const [e,w]=arco[i],[g,x]=arco[i+1];cara([Q(e,w),Q(g,x),Q(g,x,D),Q(e,w,D)],[0,-1,0],c)}
    if(h0>y0+.05)cara([Q(p,h0),Q(q,h0),Q(q,h0,D),Q(p,h0,D)],[0,1,0],o.marco??c,'solid')
   }
   if(!o.abierto){
    const co=o.c??C.vano
    cara([Q(p,h0,D),Q(q,h0,D),Q(q,ya,D),Q(p,ya,D)],f,co,'solid')
    for(let i=0;i<seg;i++){const [e,w]=arco[i],[g,x]=arco[i+1];cara([Q(e,ya,D),Q(g,ya,D),Q(g,x,D),Q(e,w,D)],f,co,'solid')}
   }
   if(o.marco&&n>1){
    // Recuadro de piedra alrededor del vano y barrotes de la ventana.
    const e=.16,g=.07,T=(s0,s1,t0,t1)=>cara([Q(s0,t0,-g),Q(s1,t0,-g),Q(s1,t1,-g),Q(s0,t1,-g)],f,o.marco,'solid')
    T(p-e,p,h0-e,h1+e);T(q,q+e,h0-e,h1+e);T(p,q,h0-e,h0);T(p,q,h1,h1+e)
    if(!o.abierto)for(let i=1;i<4;i++){const x=p+(q-p)*i/4;cara([Q(x-.03,h0,D-.03),Q(x+.03,h0,D-.03),Q(x+.03,h1,D-.03),Q(x-.03,h1,D-.03)],f,C.rojo,'solid')}
   }
  }
  r(s,b,y0,y1)
 }
 // Faldón de teja con su filo rojo oscuro.
 function faldon(q,filo){
  cara(q,[0,1,0],C.teja,'teja')
  if(filo&&n){const [a,b]=filo;cara([a,b,[b[0],b[1]-.22,b[2]],[a[0],a[1]-.22,a[2]]],filo[2],C.rojo,'solid')}
  if(n)cara(q.map(([u,y,v])=>[u,y-.12,v]),[0,-1,0],C.crema,'solid')
 }
 // Base de piedra hasta el terreno.
 const anillo=contorno()
 for(let i=0;i<anillo.length;i++){
  const a=anillo[i],b=anillo[(i+1)%anillo.length],l=hypot(b[0]-a[0],b[1]-a[1]),t=ceil(l/(n?4:12)),f=[a[1]-b[1],0,b[0]-a[0]]
  // El centro del cuerpo queda adentro: orientar hacia afuera.
  const m=[(a[0]+b[0])/2-13,(a[1]+b[1])/2-30],s=f[0]*m[0]+f[2]*m[1]<0?-1:1
  for(let j=0;j<t;j++){
   const p=[a[0]+(b[0]-a[0])*j/t,a[1]+(b[1]-a[1])*j/t],q=[a[0]+(b[0]-a[0])*(j+1)/t,a[1]+(b[1]-a[1])*(j+1)/t]
   const bajo=r=>min(-.3,suelo(...aMundo(...r))-PISO-.8)
   cara([[p[0],bajo(p),p[1]],[q[0],bajo(q),q[1]],[q[0],0,q[1]],[p[0],0,p[1]]],[f[0]*s,0,f[2]*s],C.zocalo,'piedra')
  }
 }
 if(n<1)cara([[-.3,0,-.3],[29.9,0,-.3],[29.9,0,40.2],[-.3,0,40.2]],[0,1,0],C.zocalo,'piedra')
 yield
 // Pórtico: dos machones blancos, dos pilares de piedra y viga corrida.
 const alto=5.1
 muro('u',.3,.3,4,0,alto,-1,[[1.4,2.9,1.2,3.8,{abierto:true,marco:C.piedra}]],C.cal,.8)
 muro('u',.3,22.6,26.4,0,alto,-1)
 if(n){muro('u',1.1,.3,4,0,alto,1,[[1.4,2.9,1.2,3.8,{abierto:true}]],C.cal,.01);muro('u',1.1,22.6,26.4,0,alto,1)}
 for(const u of [4,22.6])cara([[u,0,.3],[u,0,1.1],[u,alto,1.1],[u,alto,.3]],[u<9?1:-1,0,0],C.cal)
 for(const [a,b] of [[10.2,11.7],[17.4,19]]){
  caja(a,b,.3,1.6,0,alto,C.piedra,'piedra','t')
  if(n>1)for(let y=.85;y<alto;y+=.85)for(const [q,f] of [[[[a,y,.29],[b,y,.29],[b,y+.03,.29],[a,y+.03,.29]],[0,0,-1]],[[[a-.01,y,.3],[a-.01,y,1.6],[a-.01,y+.03,1.6],[a-.01,y+.03,.3]],[-1,0,0]],[[[b+.01,y,.3],[b+.01,y,1.6],[b+.01,y+.03,1.6],[b+.01,y+.03,.3]],[1,0,0]]])cara(q,f,'#a88e65','solid')
 }
 caja(.3,26.4,.3,1.1,alto,5.75,C.cal,'cal','a')
 // Cielo raso de casetones ocres y crema.
 cara([[.8,alto,.8],[26.2,alto,.8],[26.2,alto,4.9],[.8,alto,4.9]],[0,-1,0],n>1?C.ocre:'#d8c39b','cal',[.75,.75,.75,.75])
 if(n>1)for(let i=0;i<21;i++)for(let j=0;j<3;j++){const u=1.1+i*1.2,v=1.2+j*1.2;cara([[u,alto-.02,v],[u+.86,alto-.02,v],[u+.86,alto-.02,v+.86],[u,alto-.02,v+.86]],[0,-1,0],C.crema,'cal',[.8,.8,.8,.8])}
 // Fachada bajo el pórtico: puerta mayor de madera, dos puertas menores y la ventana.
 muro('u',4.9,4.3,21.3,0,alto,-1,[[6.4,7.2,2.3,3.9],[10.3,11.4,0,2.5],[13.1,15.9,0,3.7,{c:C.madera}],[17.6,18.7,0,2.5]])
 if(n>1){
  for(const [a,b] of [[4.3,10.3],[11.4,13.1],[15.9,17.6],[18.7,21.3]]){caja(a,b,4.8,4.9,0,1.25,C.piedra,'piedra','da');caja(a,b,4.74,4.9,1.25,1.36,'#a88e65','solid','da')}
  for(let i=0;i<4;i++)for(let j=0;j<5;j++){const u=13.24+i*.68,y=.2+j*.69;caja(u,u+.52,5.06,5.16,y,y+.53,'#94653b','solid','da')}
  cara([[14.48,0,5.05],[14.52,0,5.05],[14.52,3.7,5.05],[14.48,3.7,5.05]],[0,0,-1],'#4b3019','solid')
 }
 yield
 // Galería occidental, abierta en arcos hacia la ciudad, y la corta del costado oriental.
 const arcos=[2,7,12,17].map(v=>[v,v+3.6,.95,4.6,{arco:true,abierto:true}])
 muro('v',.3,1.1,24.1,0,5.75,-1,arcos,C.cal,.45);if(n)muro('v',.75,1.1,24.1,0,5.75,1,arcos,C.cal,.01)
 muro('v',4.25,4.9,24.1,0,5.75,-1);muro('v',4,1.1,1.12,0,alto,1)
 muro('u',24.1,.3,4.25,0,5.75,-1)
 const este=[[2,5,0,4.4,{arco:true,abierto:true}],[6.7,9.7,0,4.4,{arco:true,abierto:true}]]
 muro('v',26.4,1.1,12.2,0,5.6,1,este,C.cal,.45);if(n)muro('v',25.95,1.1,12.2,0,5.6,-1,este,C.cal,.01)
 muro('v',21.3,4.9,12.2,0,5.6,1);muro('u',12.2,21.3,26.4,0,5.6,-1,[[23.2,24.6,0,2.5,{c:C.madera}]])
 // Naves laterales: ventanales con recuadro de piedra y contrafuertes.
 const ventanas=[];for(let v=13.8;v<48;v+=5.6)ventanas.push([v,v+2.7,1.5,3.8,{marco:C.piedra,c:'#3a2a26'}])
 muro('v',26.4,12.2,51.9,0,5.6,1,ventanas)
 if(n)for(let v=17.9;v<50;v+=5.6)caja(26.4,26.8,v,v+.55,0,5.3,C.cal,'cal','i')
 if(n>1)caja(26.4,26.55,12.2,51.9,0,.7,C.piedra,'piedra','ia')
 muro('v',.3,39.4,51.9,0,5.75,-1,[[41,42.6,1.8,3.8,{c:'#3a2a26'}],[46,47.6,1.8,3.8,{c:'#3a2a26'}]])
 // Ala de la torre con su balcón cubierto de madera.
 muro('v',-2.8,24.1,39.4,0,5.4,-1,[[33,38.6,2.7,4.7,{c:C.rojo}]]);muro('u',24.1,-2.8,.3,0,5.6,-1);muro('u',39.4,-2.8,.3,0,5.6,1)
 if(n){caja(-4,-2.8,32.8,38.9,1.6,2.6,C.cal,'cal','r');for(const v of [33,35.8,38.6])caja(-3.95,-3.8,v,v+.15,2.6,4.9,C.rojo,'solid','at')
  faldon([[-4.4,4.8,32.4],[-4.4,4.8,39.3],[-2.7,5.5,39.3],[-2.7,5.5,32.4]],[[-4.4,4.8,32.4],[-4.4,4.8,39.3],[-1,0,0]])}
 faldon([[-3.3,5.4,23.8],[-3.3,5.4,39.7],[.4,6.1,39.7],[.4,6.1,23.8]],[[-3.3,5.4,23.8],[-3.3,5.4,39.7],[-1,0,0]])
 // Faldones bajos: pórtico y naves.
 faldon([[-.6,5.8,-.6],[27.2,5.8,-.6],[21,7.7,5.6],[5.4,7.7,5.6]],[[-.6,5.8,-.6],[27.2,5.8,-.6],[0,0,-1]])
 faldon([[-.6,5.8,-.6],[5.4,7.7,5.6],[5.4,7.7,52.2],[-.6,5.8,52.2]],[[-.6,5.8,-.6],[-.6,5.8,52.2],[-1,0,0]])
 faldon([[27.2,5.8,-.6],[27.2,5.8,52.2],[21,7.7,52.2],[21,7.7,5.6]],[[27.2,5.8,-.6],[27.2,5.8,52.2],[1,0,0]])
 yield
 // Nave mayor con claristorio.
 const claras=[];for(let v=9;v<49;v+=5.6)claras.push([v,v+1.6,8.6,9.8,{marco:n>1?C.piedra:undefined}])
 muro('v',5.4,5.6,51.9,7.4,10.3,-1,claras);muro('v',20.9,5.6,51.9,7.4,10.3,1,claras)
 faldon([[4.8,10.2,6.1],[4.8,10.2,52.3],[13.15,12.5,52.3],[13.15,12.5,6.1]],[[4.8,10.2,6.1],[4.8,10.2,52.3],[-1,0,0]])
 faldon([[21.5,10.2,6.1],[13.15,12.5,6.1],[13.15,12.5,52.3],[21.5,10.2,52.3]],[[21.5,10.2,6.1],[21.5,10.2,52.3],[1,0,0]])
 cara([[5.4,10.3,51.9],[20.9,10.3,51.9],[13.15,12.4,51.9]],[0,0,1],C.cal)
 // Hastial escalonado: banda de seis ventanas, cornisa, óculo y remate rojo.
 const seis=Array.from({length:6},(_,i)=>[9.05+i*1.4,10.25+i*1.4,7.95,9.35])
 muro('u',5.6,5.4,20.9,7.3,10.5,-1,seis);muro('u',5.6,7.5,18.8,10.5,11.4,-1)
 cara([[7.5,11.4,5.6],[18.8,11.4,5.6],[13.15,13.6,5.6]],[0,0,-1],C.cal)
 cara([[5.4,10.2,6.15],[20.9,10.2,6.15],[20.9,10.5,6.15],[5.4,10.5,6.15]],[0,0,1],C.cal)
 cara([[7.5,10.5,6.15],[18.8,10.5,6.15],[18.8,11.4,6.15],[13.15,13.6,6.15],[7.5,11.4,6.15]].slice(0,4),[0,0,1],C.cal);cara([[7.5,10.5,6.15],[13.15,13.6,6.15],[7.5,11.4,6.15]],[0,0,1],C.cal)
 const filo=(a,b)=>{const g=.14,[p,q]=a,[r,s]=b,v0=5.42,v1=6.33;cara([[p,q+g,v0],[r,s+g,v0],[r,s+g,v1],[p,q+g,v1]],[p===r?p<13?-1:1:0,p===r?0:1,0],C.rojo,'solid');for(const [v,f] of [[v0,-1],[v1,1]])cara([[p,q-.08,v],[r,s-.08,v],[r,s+g,v],[p,q+g,v]],[0,0,f],C.rojo,'solid')}
 filo([5.3,10.5],[7.5,10.5]);filo([18.8,10.5],[21,10.5]);filo([7.3,11.4],[13.15,13.65]);filo([13.15,13.65],[19,11.4])
 for(const u of [7.5,18.8])cara([[u,10.5,5.6],[u,10.5,6.15],[u,11.4,6.15],[u,11.4,5.6]],[u<9?-1:1,0,0],C.cal)
 caja(8.4,17.9,5.25,5.6,9.85,10.05,C.rojo,'solid','d')
 const ojo=(r,v,c)=>{const g=n?12:6,p=i=>[13.15+r*cos(i*2*PI/g),12+r*sin(i*2*PI/g),v];for(let i=0;i<g;i++)cara([[13.15,12,v],p(i),p(i+1)],[0,0,-1],c,'solid')}
 ojo(.62,5.54,C.rojo);ojo(.4,5.48,C.vano)
 // Hombro del costado occidental, con la escalera del coro.
 for(const [v,s] of [[5.6,-1],[11.3,1]])muro('u',v,.3,5.4,5.9,9,s)
 muro('v',.3,5.6,11.3,5.7,9,-1);caja(.15,5.5,5.45,11.45,9,9.18,C.rojo,'solid','r')
 yield
 // Crucero, presbiterio y rotonda.
 muro('v',.2,51.9,62.5,0,7.8,-1,[[55.6,57.8,2.4,5,{arco:true,c:'#3a2a26'}]]);muro('v',26.3,51.9,62.5,0,7.8,1)
 muro('u',51.9,.2,5.4,5.6,7.8,-1);muro('u',51.9,20.9,26.3,5.6,7.8,-1)
 faldon([[-.2,7.7,51.6],[26.7,7.7,51.6],[24,9.9,57.2],[2.6,9.9,57.2]],[[-.2,7.7,51.6],[26.7,7.7,51.6],[0,0,-1]])
 faldon([[-.2,7.7,62.8],[2.6,9.9,57.2],[24,9.9,57.2],[26.7,7.7,62.8]])
 faldon([[-.2,7.7,51.6],[2.6,9.9,57.2],[-.2,7.7,62.8]],[[-.2,7.7,51.6],[-.2,7.7,62.8],[-1,0,0]]);faldon([[26.7,7.7,51.6],[26.7,7.7,62.8],[24,9.9,57.2]],[[26.7,7.7,51.6],[26.7,7.7,62.8],[1,0,0]])
 const seg=n?12:8,ap=(i,r)=>{const a=PI-i*PI/seg;return [APSE.u+r*cos(a),APSE.v+r*sin(a)]}
 for(let i=0;i<seg;i++){
  const a=ap(i,13),b=ap(i+1,13),m=ap(i+.5,1),f=[m[0]-APSE.u,0,m[1]-APSE.v],q=(t,y,d=0)=>[a[0]+(b[0]-a[0])*t+f[0]*d,y,a[1]+(b[1]-a[1])*t+f[2]*d]
  for(const [s,t,g,h] of [[0,.34,0,6.4],[.66,1,0,6.4],[.34,.66,0,2],[.34,.66,4.4,6.4]])cara([q(s,g),q(t,g),q(t,h),q(s,h)],f,C.cal)
  cara([q(.34,2),q(.66,2),q(.66,4.4),q(.34,4.4)],f,'#3a2a26','solid')
  const e=ap(i,13.5),g=ap(i+1,13.5),c=ap(i,3),d=ap(i+1,3);faldon([[e[0],6.3,e[1]],[g[0],6.3,g[1]],[d[0],8.8,d[1]],[c[0],8.8,c[1]]],[[e[0],6.3,e[1]],[g[0],6.3,g[1]],f])
  cara([[c[0],8.6,c[1]],[d[0],8.6,d[1]],[d[0],11.6,d[1]],[c[0],11.6,c[1]]],f,C.cal)
  const h=ap(i,3.35),j=ap(i+1,3.35);faldon([[h[0],11.6,h[1]],[j[0],11.6,j[1]],[APSE.u,12.9,APSE.v-.4]])
 }
 muro('v',9.7,52.3,62.5,8,11.6,-1);muro('v',15.5,52.3,62.5,8,11.6,1);muro('u',52.3,9.7,15.5,9,11.6,-1)
 faldon([[9.3,11.5,52],[9.3,11.5,62.6],[12.6,12.9,62.6],[12.6,12.9,52]]);faldon([[15.9,11.5,52],[12.6,12.9,52],[12.6,12.9,62.6],[15.9,11.5,62.6]])
 cara([[9.7,11.5,52.3],[15.5,11.5,52.3],[12.6,12.8,52.3]],[0,0,-1],C.cal)
 yield
 // Torre: fuste liso con campanario, dos cuerpos que se angostan, linterna, cúpula y cruz.
 const {u,v}=TORRE;bano=.85
 const cuerpo=(h,y0,y1,w,a,b,c)=>{
  for(const [eje,s] of [['u',-1],['u',1],['v',-1],['v',1]]){const m=eje==='u'?u:v;muro(eje,(eje==='u'?v:u)+s*h,m-h,m+h,y0,y1,s,[[m-w/2,m+w/2,a,b,{arco:true}]])}
  if(c)caja(u-h-c,u+h+c,v-h-c,v+h+c,y1,y1+.32,C.rojo,'solid')
 }
 cuerpo(3.05,0,17,1.5,12.6,15.7,.28);cuerpo(2.3,17.3,20.2,1.05,17.9,19.7,.24);cuerpo(1.75,20.5,23.9,.9,21.2,23.1,.22)
 const g=n?12:8,aro=(r,y)=>Array.from({length:g+1},(_,i)=>[u+r*cos(i*2*PI/g),y,v+r*sin(i*2*PI/g)])
 const perfil=[[1.35,24.2],[1.35,25.7],[1.5,25.72],[1.42,26.1],[1.12,26.7],[.62,27.2],[.16,27.45]]
 for(let i=1;i<perfil.length;i++){const a=aro(...perfil[i-1]),b=aro(...perfil[i]);for(let j=0;j<g;j++){const t=(j+.5)*2*PI/g;cara([a[j],a[j+1],b[j+1],b[j]],[cos(t),i>2?.8:0,sin(t)],C.cal,'cal',[.85,.85,.85,.85])}}
 const w=n?.07:.13;caja(u-w,u+w,v-w,v+w,27.3,30,C.vano,'solid');caja(u-.75,u+.75,v-w,v+w,28.75,28.75+2*w,C.vano,'solid')
}
