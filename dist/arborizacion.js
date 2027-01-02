// Calzadas y andenes frente a la Terminal 1, en los ejes de elDoradoPlano.js. Se
// repiten aquí para no cargar la planta del aeropuerto con cada árbol.
const frenteT1=(x,z)=>{
 if(x< -10000||x> -9560||z<2330||z>2700)return false
 const a=x+9847,b=z-2443.9,u=a*.98655+b*.16346,v=b*.98655-a*.16346
 return u>-16&&u<232&&v>-40&&v<128&&(v<22||u<44)
}
import {ambiente,anillo,amoblar} from './corredores.js'
import {T,mats,addMat,mobile} from './render.js'
import {altura} from './relieve.js'
import {hojaGLSL} from './patina.js'
import {franjasEn,conAcometidas} from './casasFranjas.js'
import {brillo} from './brillo.js'
import {entornoNorteVia} from './fachadasNorte.js'
import {semaforo} from './semaforos.js'
import {haySemaforo,sobraSemaforo} from './semaforosDatos.js'
import {control63} from './glorieta63.js'

// One shared atlas. Reuse the existing branch images at different scales so
// even the two intersecting distant planes retain individual leaf silhouettes.
function azar(seed){
 let state=seed>>>0
 return ()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
}
const arriba=[0,1,0], normales=[arriba,arriba,arriba,arriba]
function uv(x,y,w,h,alto=1024){
 const a=x/1024,d=(x+w)/1024,e=1-y/alto,f=1-(y+h)/alto
 return [a,f,d,f,d,e,a,e]
}
const copas=[uv(4,4,504,504),uv(516,4,504,504),uv(4,516,504,504),
 ...[520,686,852].map(x=>uv(x,514,152,152))]
const tierraUV=uv(737,690,68,68),rejaUV=uv(737,778,68,136)
// Tira libre bajo las señales. Una sola textura y el mismo material para
// las hojas arqueadas de las palmas, con dos tramos cerca de la cámara.
const rejaInversa=[rejaUV[2],rejaUV[1],rejaUV[0],rejaUV[3],rejaUV[6],rejaUV[5],rejaUV[4],rejaUV[7]]
const palmaUV=[uv(781,955,222,62),uv(781,955,111,62),uv(892,955,111,62)]
const pastoUV=[uv(518,986,119,32),uv(645,986,119,32)]
function atlas(){
 if(mats.follaje)return
 const m=addMat('follaje','arbolado',{alphaTest:.34,alphaToCoverage:!mobile,side:T.DoubleSide,shadowSide:T.DoubleSide,specular:0x010201},
   'if(vMapUv.x>.5&&vMapUv.y<.349&&vMapUv.y>.041&&(vMapUv.x<.715||vMapUv.y>.34||vMapUv.x>.791&&vMapUv.y>.068)){outgoingLight=max(outgoingLight,diffuseColor.rgb*.54);if(vMapUv.x<.715&&vMapUv.y<.34)outgoingLight+=diffuseColor.rgb*1.1;}'+(brillo.activo?'':'else outgoingLight*=1.-.22*timeOfDay;'))
 // Upward crown normals also on the backs of the intersecting leaf cards.
 const patch=m.onBeforeCompile
 m.onBeforeCompile=s=>{
   patch(s)
   // Los grupos de hojas vistos de canto producen líneas verdes
   // artificiales. Atenuar solo cuando los ejes proyectados de la
   // textura quedan casi paralelos. No toca las señales ni las palmas.
   s.fragmentShader=s.fragmentShader.replace('#include <alphatest_fragment>',`
${hojaGLSL}    if(vMapUv.x < .5 || vMapUv.y > .349){
      vec2 dx=dFdx(vMapUv),dy=dFdy(vMapUv);
      float a=abs(dx.x*dy.y-dx.y*dy.x);
      float d=max(1.e-12,dot(dx,dx)+dot(dy,dy));
      float cerca=smoothstep(.018,.082,gl_FragCoord.w);
      diffuseColor.a*=smoothstep((.096+.11*cerca)*d,(.281+.135*cerca)*d,a);
    }
    #include <alphatest_fragment>`)
   s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal*=faceDirection;')
 }
}

const tintes=[
 [0x9ba89e,0xb6b7a6,0xa4b19e,0xa4af95],
 [0xb8c2bf,0xa6b7bd,0xb6babc,0xa7ada1],
 [0x9ba298,0xa29d88,0xa1ae97,0x94a4ab]
]
const espejo=copas.map(([a,f,d,,,e])=>[d,f,a,f,a,e,d,e])
// Secciones del mismo volumen. El sol ilumina cada vértice de acuerdo
// con la dirección desde el centro de la copa, también al verla desde
// abajo. Las hojas comparten el atlas y el material de las ramas lejanas.
function racimo(b,P,x,y,z,A,B,C,ang,roll,t,claro,base,min,max){
 const u=Math.cos(ang),v=Math.sin(ang),s=Math.sin(roll),c=Math.cos(roll)
 const ejeX=[u,0,v],ejeY=[-v*s,c,u*s],ejeZ=[-v*c,-s,u*c]
 function hoja(X,Y,Z,q,uv){
   const p=[],normal=[],colores=[]
   for(let j=0;j<4;j++){
    const a=j===0||j===3?-1:1,k=j<2?-1:1,w=a*k*q
    const dx=a*X[0]+k*Y[0]+w*Z[0],dz=a*X[2]+k*Y[2]+w*Z[2]
    const dy=a*X[1]+k*Y[1]+w*Z[1]
    const alto=y+B*dy
    p.push(P(x+A*dx,Math.min(max,Math.max(min,alto)),z+C*dz))
    const ny=.83+.43*dy,scale=1/Math.sqrt(.5184*(dx*dx+dz*dz)+ny*ny)
    normal.push([dx*.72*scale,ny*scale,dz*.72*scale])
    colores.push(dy<-.12?base:claro)
   }
   b.face('follaje',p,colores,uv,normal)
 }
 hoja(ejeX,ejeY,ejeZ,.095,copas[t])
 const k=roll>0?.53:-.53
 const Y=[ejeY[0]*.848+ejeX[0]*k,ejeY[1]*.848,ejeY[2]*.848+ejeX[2]*k]
 const X=[ejeX[0]*.848-ejeY[0]*k,-ejeY[1]*k,ejeX[2]*.848-ejeY[2]*k]
 hoja(ejeZ,Y,X,-.09,espejo[t])
}

// Anillos irregulares continuos. El primero se abre sobre las raíces y el
// segundo tuerce el tronco antes de la cruz. Las UV siguen la longitud de
// la corteza, sin estirarla de un extremo al otro en las especies altas.
function fuste(b,P,x,z,raiz,eje,punta,r,a,n,madera,abierto,trama=.4,piel=0){
 const D=Math.min(.38*r,.121),u=D*Math.cos(a),v=D*Math.sin(a)
 const tobillo=Math.min(1.032,Math.max(.56,eje[1]*.224))
 const t=tobillo/eje[1],y0=[x,raiz,z],y1=[x+(eje[0]-x)*t+u,tobillo,z+(eje[2]-z)*t+v]
 const grueso=eje[1]>3.11&&r>.152
 const y2=grueso?[x+(eje[0]-x)*.594-v*1.21,eje[1]*.594,z+(eje[2]-z)*.594+u*1.21]:null
 const U=[],A=[],B=[],C=[],E=[],M=P(...punta)
 for(let j=0;j<n;j++){
   const fase=a+j*6.2831853/n,dx=Math.cos(fase),dz=-Math.sin(fase)
   const anillo=(o,k)=>P(o[0]+dx*k*r,o[1],o[2]+dz*k*r)
   U.push([dx,0,dz])
   A.push(anillo(y0,abierto===2?1.143+.167*Math.cos(j*2.4+a):abierto?1.373+.192*Math.sin(j*2.4+a):1.655+.343*Math.sin(j*2.4+a)))
   B.push(anillo(y1,1.07+.085*Math.cos(j*3.7+a)))
   if(grueso)E.push(anillo(y2,.927+.065*Math.cos(j*3.7)))
   C.push(anillo(eje,.792+.058*Math.sin(j*1.77)))
 }
 const b1=tobillo*trama,b2=eje[1]*trama,b3=punta[1]*trama,b4=b2*.594
 for(let j=0;j<n;j++){
   const l=piel+j/n,k=(j+1)%n,d=piel+(j+1)/n,N=[U[j],U[k],U[k],U[j]]
   if(abierto===1&&(j===0||j===2)){
    // Dos salientes de raíz a distinta longitud. El borde de arriba
    // sigue el mismo cuello y el suelo corta el extremo enterrado.
    const m=(l+d)*.5,w=a+(j+.5)/n*6.283+.135*Math.sin(a+j),dx=Math.cos(w),dz=-Math.sin(w)
    const largo=r*(2.55+.48*Math.sin(j+a)),V=[dx*.8,.6,dz*.8],bajo=0x827654
    const pie=P(x+largo*dx,raiz-.033,z+largo*dz)
    b.face('trunk',[A[j],pie,B[j]],[bajo,0x9a9168,madera],[l,0,m,0,l,b1],[U[j],V,U[j]])
    b.face('trunk',[pie,A[k],B[k],B[j]],[0x9a9168,bajo,madera,madera],[m,0,d,0,d,b1,l,b1],[V,U[k],U[k],U[j]])
   }else if(abierto===2){
    // En césped, una raíz irregular entre cada par de aristas del
    // fuste. Su extremo queda enterrado incluso en la zona de ladera.
    const m=(l+d)*.5,w=a+(j+.5)/n*6.283,dx=Math.cos(w),dz=-Math.sin(w)
    const largo=r*(2.149+.565*Math.sin(a+j*2.4)),q=.372+.112*Math.cos(a+j)
    const longitud=r*(1.344+.164*Math.cos(j*3.7))
    const pie=P(x+largo*(dx-.147*dz),raiz-.13,z+largo*(dz+.147*dx))
    const fin=P(x+largo*(dx+.149*dz),raiz-.13,z+largo*(dz-.149*dx))
    const cresta=P(x+longitud*dx+q*(y1[0]-x),tobillo*q,z+longitud*dz+q*(y1[2]-z))
    const V=[dx*.8,.6,dz*.8],W=[dx*.96,.28,dz*.96]
    const bajo=0x7b805f,medio=0xad9d7f
    b.face('trunk',[A[j],pie,cresta,B[j]],[bajo,bajo,medio,madera],[l,0,m-.015,0,m,b1*q,l,b1],[U[j],V,W,U[j]])
    b.face('trunk',[pie,fin,cresta],[bajo,bajo,medio],[m-.015,0,m+.015,0,m,b1*q],[V,V,W])
    b.face('trunk',[fin,A[k],B[k],cresta],[bajo,bajo,madera,medio],[m+.015,0,d,0,d,b1,m,b1*q],[V,U[k],U[k],W])
    b.face('trunk',[cresta,B[k],B[j]],[medio,madera,madera],[m,b1*q,d,b1,l,b1],[W,U[k],U[j]])
   }else b.face('trunk',[A[j],A[k],B[k],B[j]],[0x786f58,0x736955,madera,madera],[l,0,d,0,d,b1,l,b1],N)
   if(grueso){
    b.face('trunk',[B[j],B[k],E[k],E[j]],madera,[l,b1,d,b1,d,b4,l,b4],N)
    b.face('trunk',[E[j],E[k],C[k],C[j]],madera,[l,b4,d,b4,d,b2,l,b2],N)
   }else b.face('trunk',[B[j],B[k],C[k],C[j]],madera,[l,b1,d,b1,d,b2,l,b2],N)
   b.face('trunk',[C[j],C[k],M],madera,[l,b2,d,b2,(d+l)*.5,b3],N)
 }
}
const plano=(x,y,z)=>[x,y,z]
function vertical(x,z){
 // La celda se asienta en el MDT después del modelado. Compensar el
 // plano tangente local mantiene horizontales las copas de la ladera.
 if(x<640)return plano
 // La pendiente se mide dentro de la página cargada. Cerca del borde
 // no se depende de que haya terminado la descarga de la página vecina.
 const cx=768*Math.round(x/768),cz=768*Math.round((z+115)/768)-115
 const a=Math.max(cx-382,Math.min(cx+382,x)),d=Math.max(cz-382,Math.min(cz+382,z))
 const u=(altura(a+1,z)-altura(a-1,z))*.5,v=(altura(x,d+1)-altura(x,d-1))*.5
 return (X,Y,Z)=>[X,Y+(x-X)*u+(z-Z)*v,Z]
}
function especial(b,x,z,h,t,nivel,rnd,P,raiz,taxon){
 const theta=rnd()*6.283, r=Math.min(.29,.05+.014*h)
 if(t===6){
   const cera=taxon===16,yuca=taxon===17
   const w=Math.min(cera?3.2:3.6,h*(cera?.229:yuca?.387:.35)),Y=h-w*.69
   const X=x+w*(rnd()-.5)*.22,Z=z+w*(rnd()-.5)*.22
   const radio=cera?r*.71:yuca?r*1.15:r,corteza=cera?0xd6d2bf:yuca?0x99856c:0xd7c8ae
   const copa=P(X,Y+.04,Z)
   if(nivel===2&&h>4.5){
    const q=w*.073,codo=P(.58*x+.42*X+q*Math.cos(theta),.42*Y,.58*z+.42*Z+q*Math.sin(theta))
    b.rod('trunk',0xb9ae94,[x,raiz,z],codo,radio*1.29,radio*.94,4,3)
    b.rod('trunk',corteza,codo,copa,radio*.963,radio*.683,4,3)
   }else b.rod('trunk',corteza,[x,raiz,z],copa,radio,radio*.72,4,3)
   const n=nivel===2?12:nivel?10:7
   for(let i=0;i<n;i++){
     const a=theta+i*2.39996, u=Math.cos(a),v=Math.sin(a),q=i/(n-1)
     const l=w*(.97-.61*q*q),R=w*((yuca?.065:.101)+.043*rnd()),vuelo=rnd()-.5
     const hoja=(f,k,d)=>P(X+f*l*u-d*R*v,Math.min(h,Y+w*k+R*d*vuelo),Z+f*l*v+d*R*u)
     const color=q<.18?0x918f68:q<.72?0xb0c7af:0xcbd09e
     const tramo=(f,k,g,m,tex)=>b.face('follaje',[hoja(f,k,-1),hoja(g,m,-1),hoja(g,m,1),hoja(f,k,1)],color,palmaUV[tex],normales)
     const fin=(yuca?-.16:cera?-.56:-.38)+q*1.07
     if(!nivel)tramo(0,0,1,fin,0)
     else {
       const mitad=fin*.5+.321-q*q*.136
       tramo(0,0,.5,mitad,1);tramo(.5,mitad,1,fin,2)
     }
   }
   return
 }
 if(t===8){
   // Las matas pequeñas se ensanchan con un brote lateral más bajo.
   const w=h*((taxon===12||taxon===23?.463:.388)+rnd()*.147),k=Math.floor(rnd()*4)
   const color=(taxon===19?[0xc2a284,0xb3b375,0xaeb584,0xbda291]:[0xadba89,0xb1be78,0x99ac94,0xc4ad74])[k]
   racimo(b,P,x,h*.472,z,w,h*.599,w*.92,theta,.193,k===2?1:2,color,0x546340,raiz,h)
   if(nivel===2){
    const u=Math.cos(theta)*w,v=Math.sin(theta)*w,alto=h*(.57+rnd()*.283)
    const Q=(s,y,o)=>P(x+s*u-v*o,y,z+s*v+u*o)
    b.face('follaje',[Q(-.91,raiz,.34),Q(.96,raiz,.31),Q(.773,alto,.576),Q(-.736,alto*.928,.48)],
     [0x5b693a,0x556743,color,color],espejo[0],normales)
   }
   return
 }
 if(nivel<2)b.rod('trunk',0xb7a087,[x,raiz,z],[x,h*.64,z],r,r*.48,3,2)
 const w=Math.min(4.4,h*(.155+rnd()*.06))
 const n=nivel===2?4:nivel?3:2
 const dx=w*(rnd()-.5)*.412,dz=w*(rnd()-.5)*.412
 const tono=[0x94ae99,0x829888,0xa3b387,0x94b1ae][Math.floor(rnd()*4)]
 if(nivel===2){
   // Cuatro pisos solapados de ramaje fusiforme. La mitad inferior
   // del ciprés gana torsión sin añadir láminas de follaje.
   fuste(b,P,x,z,raiz,[x+dx*.29,h*.275,z+dz*.29],[x+dx*.78,h*.78,z+dz*.78],r,theta,4,0xc3b29d,0,.4,2)
   for(let j=0;j<4;j++){
     const a=theta+j*2.39996,f=j*.25
     const Y=h*(.322+.669*f),R=w*(1-.787*f)*(.896+.173*rnd()),s=R*(rnd()-.5)*.294
     const X=x+dx*Y/h+s*Math.sin(a),Z=z+dz*Y/h+s*Math.cos(a)
     racimo(b,P,X,Y,Z,R,h*(.218-.056*f),R*.953,a,j%2?.285:-.253,3,tono,0x4b654d,h*.127,h)
   }
   return
 }
 for(let j=0;j<n;j++){
   const f=j/n,base=h*(.128+f*.753),top=Math.min(h,base+h*(.64/n+.277))
   const R=w*(1-.716*f)*(.9+.172*rnd())
   const N=nivel===2?3:2
   for(let i=0;i<N;i++){
     const a=theta+i*Math.PI/N+j*.85, u=Math.cos(a)*R,v=Math.sin(a)*R
     const Q=(k,y,d)=>P(x+k*u-d*v+dx*y/h,y,z+k*v+d*u+dz*y/h)
     const ancho=.318+.182*rnd()
     const ala=R*(rnd()-.5)*.25
     b.face('follaje',[Q(-1,base,.08),Q(1,base,-.06),Q(ancho,top-Math.abs(ala),.14),Q(-ancho,top,-.09)],[0x647e67,0x586e5c,tono,tono],i%2?copas[3]:espejo[3],normales)
   }
 }
}

// Una horquilla con cambio de dirección. La punta se cierra al llegar a
// las hojas. Nueve triángulos frente a los doce de dos tubos completos.
function rama(b,P,raiz,codo,punta,u,v,r,madera,piel){
 const dx=codo[0]-raiz[0],dy=codo[1]-raiz[1],dz=codo[2]-raiz[2]
 const a=Math.atan2(dy,Math.hypot(dx,dz)),cs=Math.cos(a),sn=Math.sin(a)
 const punta3=P(...punta),n=[],A=[],B=[]
 for(let i=0;i<3;i++){
  const c=i?-.5:1,s=i===1?.8660254:i===2?-.8660254:0
  const X=-v*c+sn*u*s,Y=-cs*s,Z=u*c+sn*v*s
  n.push([X,Y,Z])
  const q=(p,d)=>P(p[0]+X*d,p[1]+Y*d,p[2]+Z*d)
  A.push(q(raiz,r));B.push(q(codo,r*.557))
 }
 for(let j=0;j<3;j++){
  const k=(j+1)%3,l=piel+j/3,d=piel+(j+1)/3
  b.face('trunk',[A[j],A[k],B[k],B[j]],madera,[l,0,d,0,d,.64,l,.64],[n[j],n[k],n[k],n[j]])
  b.face('trunk',[B[j],B[k],punta3],madera,[l,.64,d,.64,(l+d)*.5,1],[n[j],n[k],n[j]])
 }
}
function nivelRaiz(x,z,nivel){
 const alta=x>=640
 if(nivel===2)return alta?-.085:-.04
 // Al simplificar la malla de suelo, la diferencia entre el triángulo
 // y el MDT puede superar un metro. Extender solo el pie del tronco.
 const paso=alta?(nivel?4:8):(nivel?8:16),y=alta?(nivel?-.045:-.2):.083
 const a=paso*Math.floor(x/paso),b=paso*Math.floor((z+115)/paso)-115
 const u=(x-a)/paso,v=(z-b)/paso
 const h=u<=v?altura(a,b)*(1-v)+altura(a,b+paso)*(v-u)+altura(a+paso,b+paso)*u:
              altura(a,b)*(1-u)+altura(a+paso,b)*(u-v)+altura(a+paso,b+paso)*v
 return Math.min(-.04,y+h-altura(x,z)-.075)
}
// Misma altura por perfil que la arquitectura de la celda. La poda
// afloja por encima de la cubierta para conservar los voladizos altos.
const pisosAltos=[3.05,3.14,3.54,3.65,3.54,2.94,4.72,4.21]
function frentes(predios){
 return predios.map(([,pisos,perfil,p])=>{
  let a=Infinity,c=Infinity,d=-Infinity,e=-Infinity
  for(const [x,z] of p){a=Math.min(a,x);c=Math.min(c,z);d=Math.max(d,x);e=Math.max(e,z)}
  return {p,a,c,d,e,techo:Math.max(1,pisos)*(pisosAltos[perfil]||3.16)+.46}
 })
}
function podar(P,x,z,h,t,lotes,radioCopa){
 if(!lotes?.length)return P
 const R=radioCopa??(t===8?h*.78:t===6?3.93:t===7?Math.min(5.1,h*.27):Math.min(8.3,h*(t<3?.763:.582)+.59))
 let muros
 for(const m of lotes){
  if(x<m.a-R||x>m.d+R||z<m.c-R||z>m.e+R)continue
  const p=m.p
  if(x>=m.a&&x<=m.d&&z>=m.c&&z<=m.e&&dentro(p,x,z))continue
  let d=R*R,u=0,v=0
  for(let i=0,j=p.length-1;i<p.length;j=i++){
   const a=p[j][0]-x,b=p[j][1]-z,U=p[i][0]-p[j][0],V=p[i][1]-p[j][1],long=U*U+V*V
   if(long<.01)continue
   const q=Math.min(1,Math.max(0,-(a*U+b*V)/long))
   const dx=a+q*U,dz=b+q*V,r=dx*dx+dz*dz
   if(r<d){d=r;u=dx;v=dz}
  }
  if(d>=R*R||d<.004)continue
  // La cubierta se asienta en la cota media de los extremos del lote.
  // Conservar el vuelo alto aun cuando la fachada está cuesta abajo.
  if(m.cota===undefined){
   let bajo=Infinity,alto=-Infinity
   for(const [u,v] of p){
    const y=altura(u,v)
    bajo=Math.min(bajo,y);alto=Math.max(alto,y)
   }
   m.cota=(bajo+alto)*.5
  }
  const techo=m.techo+Math.max(0,m.cota-altura(x,z))
  if(techo<(t===7?.1:.18)*h)continue
  const dist=Math.sqrt(d),umbral=dist*.591
  const holgura=dist-umbral-Math.min(.227,.223*dist)
  muros??=[]
  muros.push({u:u/dist,v:v/dist,alto:techo,umbral,holgura,d,lote:m})
 }
 if(!muros)return P
 const min=t>=7?-1:1.17
 return (X,Y,Z)=>{
  if(Y>min)for(let i=0;i<muros.length;i++){
   const m=muros[i],fuera=(X-x)*m.u+(Z-z)*m.v-m.umbral
   if(fuera>0&&Y<m.alto+1.64){
    const delta=fuera*fuera/(fuera+m.holgura)*Math.min(1,(m.alto+1.64-Y)/1.64)
    X-=m.u*delta;Z-=m.v*delta
   }
   // En patios y esquinas una fachada adicional del mismo predio
   // puede cortar la copa por otro lado. Usar la primera intersección
   // de la rama con ese contorno, solo dentro de sus límites.
   const lote=m.lote
   if(Y<m.alto+.47&&X>=lote.a&&X<=lote.d&&Z>=lote.c&&Z<=lote.e){
    const dx=X-x,dz=Z-z,p=lote.p
    if(dx*dx+dz*dz<=m.d)continue
    let f=1
    for(let a=0,k=p.length-1;a<p.length;k=a++){
     const q=p[k],l=p[a],ux=q[0]-x,uz=q[1]-z,vx=l[0]-q[0],vz=l[1]-q[1]
     const det=dx*vz-dz*vx
     if(Math.abs(det)<1e-7)continue
     const s=(ux*dz-uz*dx)/det
     if(s<0||s>1)continue
     const t=(ux*vz-uz*vx)/det
     if(t>0&&t<f)f=t
    }
    if(f<1){X=x+dx*f*.96;Z=z+dz*f*.96}
   }
  }
  return P(X,Y,Z)
 }
}
// Atlas, ancho, altura de la cruz, taper de la copa y caída del ramaje.
// Los tintes se multiplican por los de las hojas y por la luz del juego.
function perfil(atlas,ancho,cruz,cono,caida,hoja,sombra,corteza,radio,trama=.4){
 return {atlas,ancho,cruz,cono,caida,hoja,sombra,corteza,radio,trama}
}
const perfiles=[null,
 perfil(1,.277,.452,.48,.03,0xacbda2,0x6a805d,0xc3c0aa,.014), // Urapán
 perfil(1,.226,.551,.53,.08,0xa8bfb5,0x819789,0xe1d8c3,.013,.25), // Eucalipto
 perfil(1,.327,.385,.67,.21,0xb0c48b,0x768d65,0xbbae8c,.015), // Sauce
 perfil(0,.369,.371,.53,.02,0xaeb48e,0x657352,0xaa9a7c,.016,.47), // Roble y nogal
 perfil(2,.465,.339,.71,.02,0x9bab8a,0x687b63,0xc6c6ac,.019,.29), // Caucho
 perfil(1,.385,.406,.71,.07,0xbabc94,0x829272,0xa58e74,.014,.51), // Acacia
 perfil(0,.256,.392,.95,.02,0xbec49b,0x839173,0xcbb39d,.014), // Liquidámbar
 perfil(0,.275,.402,.64,.06,0xb1bc88,0x768460,0xb1987c,.014), // Guayacán
 perfil(2,.306,.365,.58,.02,0x99ab83,0x607254,0xb7aca0,.016,.36), // Magnolio
 perfil(2,.393,.469,.76,.04,0xc3d3c7,0x80958b,0xe1dfc4,.014,.24), // Yarumo
 perfil(0,.371,.377,.62,.065,0xbdb591,0x807c66,0xcab69c,.016), // Sangregao
 perfil(0,.329,.393,.59,.05,0xb6bc94,0x768465,0xb1a38d,.014), // Cerezo y aliso
 perfil(1,.165,.265,.98,.02,0x809c89,0x60796d,0xad9076,.013,.52), // Ciprés
 perfil(1,.246,.473,.67,.09,0x9ab39d,0x6a867a,0xa99478,.016,.47), // Pino
 perfil(1,.255,.401,1.04,.125,0x9aaf92,0x6d897c,0xc4b49a,.013,.44), // Araucaria
 null,null, // Las palmas se modelan en especial()
 perfil(0,.315,.435,.63,.08,0xbecc88,0x8a8d63,0xbaad91,.014), // Chicalá
 perfil(2,.286,.354,.62,.075,0xbcaf88,0x8b8267,0xb5a088,.013), // Ornamentales
 perfil(2,.244,.365,.89,.055,0xa3b887,0x69795b,0xc3baae,.014,.35), // Cajeto
 perfil(1,.371,.394,.73,.225,0xbfc598,0x77896f,0xad9b84,.015,.5), // Falso pimiento
 perfil(0,.349,.409,.68,.075,0xc6c78b,0x929565,0xac9c80,.013), // Alcaparro
 perfil(2,.375,.319,.71,.10,0xb9c49b,0x829370,0xb8ad9f,.015,.34) // Sauco
]

function arbol(b,x,z,h,t,nivel,zonas,lotes,origen,taxon){
 const rnd=azar(Math.imul(Math.round((origen?.[0]??x)*10),73856093)^Math.imul(Math.round((origen?.[1]??z)*10),19349663))
 const gnb=x===76.9&&z===298.55||x===82.24&&z===298.45
 const forma=perfiles[taxon],conifera=t===7&&forma
 const radioCopa=forma&&t!==6&&t!==8?Math.min(12,forma.ancho*h*1.19+.64):undefined
 // La cara norte de la esquina sobresale del predio. Podar hacia el
 // muro deja libre el frente y conserva el vuelo sobre la calle.
 const P=gnb?(X,Y,Z)=>[X,Y,Z<=298.9?Z:298.9+.71*Math.tanh((Z-298.9)/.71)]:podar(vertical(x,z),x,z,h,t,lotes,radioCopa)
 const raiz=nivelRaiz(x,z,nivel)
 if(t>=6&&!conifera)return especial(b,x,z,h,t,nivel,rnd,P,raiz,taxon)
 const censo=t>=3
 if(censo)t-=3
 else h*=1.14+.19*rnd()
 if(forma)t=forma.atlas
 const desv=Math.min(.95,h*.126)
 const theta=rnd()*6.283,r=h*((forma?.radio??.012)+.006*rnd()),X=x+(rnd()-.5)*desv,Z=z+(rnd()-.5)*desv
 const w=Math.min(forma?8.75:censo?6.8:Infinity,h*((forma?.ancho??[.364,.295,.438][t])+(rnd()-.5)*.082))
 const cruz=forma?.cruz??(t===1?.287:.333)
 const y=Math.min((cruz>.5?.62:.50)*h,Math.max(2.7,h*cruz)),alto=h-y
 const color=forma?.hoja??tintes[t][Math.floor(rnd()*4)],base=forma?.sombra??(t===1?0x829477:0x768660)
 const madera=forma?.corteza??(t===1?[0xd5d7c9,0xd6ccaa,0xcbb9a7]:[0xb8ac98,0xd7c6ac,0xc2c9ae])[Math.floor(rnd()*3)]
 const piel=taxon===3||conifera?2:taxon===2||taxon===5||taxon===10?1:0
 const carta=conifera?3:taxon===3||taxon===21?4:taxon===10?5:t
 const cafe=x>=402&&x<=439&&z< -233&&z> -237||x===209.8&&z===-224.6
 const piso=cafe?Math.min(h*.55,3.17):Math.min(forma&&h>=15?4.6:2.27,y*.9)
 if(nivel<2){
   // Dos alturas de copa y dieciséis triángulos a media distancia.
   b.rod('trunk',madera,[x,raiz,z],P(X,y+alto*.33,Z),1.22*r,.48*r,nivel?4:3,piel)
   if(nivel){
    racimo(b,P,X,y+alto*.413,Z,w*.924,alto*.392,w*.912,theta,.321,carta,color,base,piso,h)
    racimo(b,P,X+w*.16*Math.cos(theta),y+alto*.717,Z+w*.16*Math.sin(theta),w*.716,alto*.284,w*.663,theta+1.25,-.258,carta,color,base,piso,h)
   }else racimo(b,P,X,y+alto*.515,Z,w,alto*.52,w*.951,theta,.119,carta,color,base,piso,h)
   return
 }
 const joven=censo&&h<6,ramaje=joven?3:conifera?4:t===2?6:5
 const eje=[X,y-.025*h,Z],punta=[X+.09,h*.84,Z-.07]
 const abierto=h>6.35&&zonas?.some(([k,p])=>k<=2&&dentro(p,x,z))?(h>=15?2:1):0
 fuste(b,P,x,z,raiz,eje,punta,r,theta,joven?4:5,madera,abierto,forma?.trama,piel)
 for(let i=0;i<ramaje;i++){
   const a=theta+2.39996*i+rnd()*.406,ex=Math.cos(a),ez=Math.sin(a),f=i/ramaje
   const ext=w*(.499+rnd()*.229)*(1-(forma?.cono??.47)*f*f)
   const y0=y+alto*(.183+.503*f+rnd()*.077)
   const q=[X+ex*ext,y0,Z+ez*ext]
   const giro=(rnd()-.5)*.338*w
   const arranque=[X+.068*f,eje[1]+f*.77*(h*.84-eje[1]),Z-.054*f]
   const caida=(forma?.caida??0)*alto
   const medio=[X+ex*ext*.55-ez*giro,arranque[1]+(y0-arranque[1])*(.45+.171*Math.sin(a))+caida*.36,Z+ez*ext*.55+ex*giro]
   rama(b,P,arranque,medio,q,ex,ez,r*(.612-.308*f),madera,piel)
   const R=w*(.38+.107*rnd())*(taxon===15?1-.51*f:1),subida=alto*(.193+.062*rnd()),lado=i%2?1:-1
   const claro=forma&&i%3!==1?color:tintes[t][Math.floor(rnd()*4)]
   racimo(b,P,q[0],y0+.061*alto-caida*.51,q[2],R,subida+caida*.40,R*(.87+.22*rnd()),a,(rnd()-.5)*1.13,carta,claro,base,piso,h)
   if(!joven||i<2){
    // El segundo racimo nace al costado del codo y cubre el hueco entre
    // ramas sin copiar el ángulo de la primera bifurcación.
    const l=.159*w*lado
    racimo(b,P,medio[0]-ez*l,medio[1]+.083*alto,medio[2]+ex*l,R*.695,subida*.61,R*.69,a+.86,lado*.47,carta,color,base,piso,h)
   }
 }
 if(!joven)racimo(b,P,X,y+.438*alto,Z,w*.536,.274*alto,w*.53,theta+1.01,.238,carta,color,base,piso,h)
 racimo(b,P,X,y+.743*alto,Z,w*.549,.254*alto,w*.508,theta,-.245,carta,color,base,piso,h)
}
// La misma copa del nivel lejano (racimo o conos, sin poda) en siete números: centro, altura, pie de la
// copa, radio y sus dos tonos. La usa source/lejania/arboles.mjs para los árboles que se ven antes de que
// llegue su cuadra. Los sorteos siguen el mismo orden que arbol() y especial().
export function copaLejana(x,z,h,t,taxon){
 const rnd=azar(Math.imul(Math.round(x*10),73856093)^Math.imul(Math.round(z*10),19349663))
 const forma=perfiles[taxon],conifera=t===7&&forma
 if(t===8)return null
 if(t===6){rnd();return {x,z,h,pie:h*.74,radio:Math.min(3.4,h*.3)*.8,claro:0xb0c7af,oscuro:0x918f68,palma:1}}
 if(t===7&&!conifera){
  rnd();const w=Math.min(4.4,h*(.155+rnd()*.06));rnd();rnd()
  return {x,z,h,pie:h*.12,radio:w*.85,claro:[0x94ae99,0x829888,0xa3b387,0x94b1ae][Math.floor(rnd()*4)],oscuro:0x647e67}
 }
 const censo=t>=3
 if(censo)t-=3
 else h*=1.14+.19*rnd()
 if(forma)t=forma.atlas
 const desv=Math.min(.95,h*.126)
 rnd();rnd()
 const X=x+(rnd()-.5)*desv,Z=z+(rnd()-.5)*desv
 const w=Math.min(forma?8.75:censo?6.8:Infinity,h*((forma?.ancho??[.364,.295,.438][t])+(rnd()-.5)*.082))
 const cruz=forma?.cruz??(t===1?.287:.333),y=Math.min((cruz>.5?.62:.50)*h,Math.max(2.7,h*cruz))
 return {x:X,z:Z,h,pie:y,radio:w,claro:forma?.hoja??tintes[t][Math.floor(rnd()*4)],oscuro:forma?.sombra??(t===1?0x829477:0x768660)}
}
// Placement uses the clipped curb outlines rather than placing objects at
// raw OSM signal nodes, which are usually in the middle of a junction.
function segmentos(vias){
 const out=[]
 for(const [cm,clase,nombre,linea,unico,subterraneo,nivelRuta] of vias){
   for(let i=1;i<linea.length;i++){
     const [x,z]=linea[i-1],dx=linea[i][0]-x,dz=linea[i][1]-z,l=Math.hypot(dx,dz)
     if(l>.05)out.push({x,z,u:dx/l,v:dz/l,l,r:cm*.01,clase,nombre,unico,desnivel:subterraneo||nivelRuta})
   }
 }
 return out
}
function proyeccion(s,x,z){return Math.min(s.l,Math.max(0,(x-s.x)*s.u+(z-s.z)*s.v))}
function cerca(s,x,z,r){
 const t=proyeccion(s,x,z)
 return (x-s.x-t*s.u)**2+(z-s.z-t*s.v)**2<r*r
}
function dentro(p,x,z){
 let ok=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [X,Z]=p[i],[a,b]=p[j]
   if((Z>z)!==(b>z)&&x<X+(a-X)*(z-Z)/(b-Z))ok=!ok
 }
 return ok
}
const hierro=0x394546,gris=0x8c9090,amarillo=0xdba52b,ral7004=0x73787a
// Un solo atlas opaco para las señales zonales. El censo de la ciudad
// conserva coordenadas y tipología; la placa usa la vía cuando está identificada.
const viasSitp=['','Carrera 15','Carrera 7','Carrera 11','Carrera 9',
 'Carrera 13','Carrera 19','Carrera 30','Carrera 68','Avenida Caracas',
 'Calle 26','Calle 72','Calle 80','Calle 85','Calle 100','Calle 116']
const altoSitp=544 // Dos filas de placas y una franja para el letrero del alero.
const fichasSitp=viasSitp.map((_,i)=>uv(6+128*(i%8),6+224*Math.floor(i/8),116,212,altoSitp))
const aleroSitp=uv(8,469,624,63,altoSitp)
function materialesSitp(){
 if(mats.senalSitp)return
 const lienzo=document.createElement('canvas')
 lienzo.width=1024;lienzo.height=altoSitp
 const g=lienzo.getContext('2d')
 const color='#184477',papel='#f4f5ef',tinta='#152c42',amarillo='#ffd047'
 function bus(x,y,w,h){
  g.fillStyle=papel;g.fillRect(x,y,w,h)
  g.fillStyle=color;g.fillRect(x+4,y+4,w-8,h*.38)
  g.fillRect(x+4,y+h*.67,5,4);g.fillRect(x+w-9,y+h*.67,5,4)
  g.fillStyle=papel;g.fillRect(x+3,y+h-1,6,5);g.fillRect(x+w-9,y+h-1,6,5)
 }
 g.textAlign='center'
 for(let i=0;i<viasSitp.length;i++){
  const x=128*(i%8),y=224*Math.floor(i/8),via=viasSitp[i]
  g.fillStyle=papel;g.fillRect(x,y,128,224)
  g.fillStyle=amarillo;g.fillRect(x,y,128,32)
  g.font='bold 20px Arial';g.fillStyle=tinta;g.fillText('SITP',x+64,y+26)
  g.fillStyle=color;g.fillRect(x,y+32,128,111)
  bus(x+48,y+44,32,27)
  g.fillStyle=papel;g.font='bold 18px Arial';g.fillText('PARADERO',x+64,y+98)
  if(via){g.font='bold 15px Arial';g.fillText(via,x+64,y+122,100)}
  else{g.font='bold 16px Arial';g.fillText('ZONAL',x+64,y+122)}
  g.fillStyle=tinta;g.font='bold 12px Arial';g.fillText('RUTAS Y HORARIOS',x+64,y+160,104)
  g.font='13px Arial';g.fillText('Consulta TransMiApp',x+64,y+179,104)
  g.fillStyle='#d6dcd9';g.fillRect(x+15,y+187,98,1)
  g.fillStyle=tinta;g.font='bold 12px Arial';g.fillText('TransMiZonal',x+64,y+207)
 }
 g.fillStyle=color;g.fillRect(0,461,640,79)
 g.fillStyle=amarillo;g.fillRect(12,470,5,60)
 bus(31,480,41,35)
 g.fillStyle=papel;g.textAlign='left';g.font='bold 38px Arial';g.fillText('SITP',91,516)
 g.fillStyle='#7390ac';g.fillRect(198,482,1,36)
 g.fillStyle=papel;g.font='bold 31px Arial';g.fillText('PARADERO ZONAL',221,514)
 const mapa=new T.CanvasTexture(lienzo)
 mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=4
 addMat('senalSitp',null,{map:mapa,emissiveMap:mapa,emissive:0x424242,side:T.FrontSide})
 addMat('vidrioSitp',null,{
  side:T.DoubleSide,forceSinglePass:true,transparent:true,depthWrite:false,opacity:.23,
  specular:0x3c4c50,shininess:46
 })
}

// La normal apunta hacia el andén, y la cota de la marquesina se mide
// en la línea de los soportes traseros. El frente queda abierto.
export const paradero72Occidente=(via,x)=>via==='Avenida Calle 72'&&x< -6200&&x> -9100
export function paraderoSitp(b,x,z,nx,nz,{
 via='',base=.302,nivel=2,poste,cubierta,ancho=3.72,vuelo=1.3,anuncioLateral=false
}={}){
 materialesSitp()
 const u=nz,v=-nx,ang=Math.atan2(v,u)
 const P=(s,y,d)=>[x+s*u+d*nx,base+y,z+s*v+d*nz]
 const caja=(c,s,y,d,w,h,L)=>b.box('solid',c,...P(s,y,d),w,h,L,ang)
 const placa=(s,y,d,w,h,tex,reverso=false)=>{
  const iz=s-w/2,de=s+w/2,inf=y-h/2,sup=y+h/2
  const [A,B]=reverso?[iz,de]:[de,iz]
  b.face('senalSitp',[P(A,inf,d),P(B,inf,d),P(B,sup,d),P(A,sup,d)],0xffffff,tex)
 }
 const metal=0x6a797d,remate=0x495457,acero=0x9da5a5
 if(poste){
  const [s,d]=poste,alto=nivel===2?2.33:2.31
  const i=Math.max(0,viaSitp(via))
  b.rod('solid',metal,P(s,-.11,d),P(s,alto+.29,d),.041,.041,nivel===2?6:4)
  caja(remate,s,alto,d,.57,1.006,.079)
  placa(s,alto,d-.047,.548,.987,fichasSitp[i])
  placa(s,alto,d+.047,.548,.987,fichasSitp[i],true)
  if(nivel===2){
   caja(acero,s,.037,d,.169,.046,.142)
   caja(0xadb1a9,s,1.08,d-.047,.12,.06,.016)
  }
 }
 if(cubierta==null||nivel<2)return
 const s=cubierta,H=2.56,L=ancho*.5,k=L-.34
 for(const a of [s-k,s+k]){
  caja(metal,a,H*.5,.015,.087,H+.16,.108)
  caja(remate,a,.124,.015,.128,.27,.149)
  caja(acero,a,.024,.015,.19,.035,.182)
  caja(metal,a,H+.02,-vuelo*.43,.112,.092,vuelo*1.17)
 }
 const frente=-vuelo,atras=.24
 const canto=(a,h,d)=>P(s+a,H+h+.056*(d-frente)/(atras-frente),d)
 const A=canto(-L,0,frente),B=canto(L,0,frente),C=canto(L,0,atras),D=canto(-L,0,atras)
 const E=canto(-L,.086,frente),F=canto(L,.086,frente),G=canto(L,.086,atras),J=canto(-L,.086,atras)
 b.face('solid',[J,G,F,E],0xa4aaa8);b.face('solid',[A,B,C,D],0x717873)
 for(const cara of [[A,B,F,E],[B,C,G,F],[C,D,J,G],[D,A,E,J]])b.face('solid',cara,0x4b575d)
 caja(0x204778,s,H-.105,frente+.011,ancho-.055,.229,.071)
 placa(s,H-.105,frente-.026,(ancho-.14)*.67,.207,aleroSitp)

 // Dos paños con travesaño, juntas y una banda de contraste a la altura de la vista.
 const bajo=.65,alto=H-.092
 for(const lado of [-1,1]){
  const a=s+lado*.025,c=s+lado*(k-.039),iz=Math.min(a,c),de=Math.max(a,c)
  b.face('vidrioSitp',[P(iz,bajo,.019),P(de,bajo,.019),P(de,alto,.019),P(iz,alto,.019)],0xa5c7c7)
 }
 for(const y of [bajo,alto])caja(remate,s,y,.018,2*k,.042,.057)
 caja(remate,s,(alto+bajo)*.5,.018,.049,alto-bajo,.057)
 for(let j=-4;j<=4;j++)caja(0xb4bfbd,s+j*(k/4.8),1.43,.017,.065,.029,.01)

 // Banca dentro de los apoyos, sin mamparas laterales en el paso.
 for(const a of [s-k*.72,s+k*.72]){
  caja(remate,a,.227,-.246,.079,.455,.295)
  caja(metal,a,.021,-.246,.13,.031,.273)
 }
 for(let j=0;j<3;j++)caja(j===1?0x8b7560:0x806e5a,s,.469,-.378+j*.112,2*k-.37,.053,.106)
 // Panel independiente al extremo del refugio, como los de la 72 occidental.
 // Sus dos cajas usan el material común: no descargan imágenes ni texturas.
 if(anuncioLateral){
  const a=s-L-.38
  caja(metal,a,1.17,-.26,1.05,2.18,.14)
  caja(0x8d3038,a,1.17,-.345,.91,1.94,.035)
 }
}
function viaSitp(via){
 const nombre=(via??'').replace(/^Avenida (Carrera|Calle) /,'$1 ')
 return viasSitp.indexOf(nombre)
}
// Señales verticales del Manual de Señalización Vial 2024 en un atlas con
// recorte: PARE (SR-01), prohibido parquear (SR-28), velocidad máxima
// (SR-30) y dorsos galvanizados. Debajo, el fondo verde de la SI-26 y las
// letras con su avance, para componer cualquier nombre de vía.
const altoVia=832 // Tableros, fondo verde y cinco filas de letras.
const fichaVia=(i,j)=>uv(256*i,256*j,256,256,altoVia)
const tableroVia={pare:fichaVia(0,0),parquear:fichaVia(1,0),v30:fichaVia(2,0),v50:fichaVia(3,0)}
const dorsoOcho=fichaVia(0,1),dorsoCirculo=fichaVia(1,1),fondoVerde=uv(520,264,496,104,altoVia)
const letrasVia=new Map()
function materialesVia(){
 if(mats.senalVia)return
 const lienzo=document.createElement('canvas')
 lienzo.width=1024;lienzo.height=altoVia
 const g=lienzo.getContext('2d'),rojo='#c4161c',tinta='#141414',zinc='#a3a9aa'
 const poligono=(x,y,r,n,giro)=>{
  g.beginPath()
  for(let k=0;k<n;k++)g.lineTo(x+r*Math.cos(giro+k*6.2832/n),y+r*Math.sin(giro+k*6.2832/n))
  g.closePath()
 }
 const disco=(x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,6.2832);g.fillStyle=c;g.fill()}
 g.textAlign='center';g.textBaseline='middle'
 poligono(128,128,127,8,.3927);g.fillStyle='#f4f4f0';g.fill()
 poligono(128,128,115,8,.3927);g.fillStyle=rojo;g.fill()
 g.fillStyle='#f4f4f0';g.font='bold 80px Arial';g.fillText('PARE',128,133,206)
 for(const x of [384,640,896]){disco(x,128,127,rojo);disco(x,128,100,'#f4f4f0')}
 g.fillStyle=tinta;g.font='bold 124px Arial';g.fillText('E',384,134)
 g.save();g.translate(384,128);g.rotate(.7854);g.fillStyle=rojo;g.fillRect(-100,-12,200,24);g.restore()
 for(const [x,t] of [[640,'30'],[896,'50']]){
  g.fillStyle=tinta;g.font='bold 118px Arial';g.fillText(t,x,118)
  g.font='bold 30px Arial';g.fillText('km/h',x,190)
 }
 poligono(128,384,127,8,.3927);g.fillStyle=zinc;g.fill()
 disco(384,384,127,zinc)
 g.fillStyle='#f4f4f0';g.fillRect(512,256,512,120)
 g.fillStyle='#00703c';g.fillRect(522,266,492,100)
 g.font='bold 50px Arial';g.fillStyle='#f4f4f0'
 const juego='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzáéíóúñÁÉÍÓÚÑ.-/'
 for(let k=0;k<juego.length;k++){
  const x=56*(k%18)+28,y=512+64*Math.floor(k/18),c=juego[k],w=g.measureText(c).width
  g.fillText(c,x,y+34)
  letrasVia.set(c,[uv(x-w/2-1,y,w+2,64,altoVia),(w+2)/64])
 }
 const mapa=new T.CanvasTexture(lienzo)
 mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=4
 addMat('senalVia',null,{map:mapa,emissiveMap:mapa,emissive:0x3a3a3a,alphaTest:.5,side:T.FrontSide})
}
// Plano vertical centrado en C, con la derecha del observador (fz,-fx).
function placaVia(b,C,fx,fz,a,h,ficha){
 const rx=fz*a/2,rz=-fx*a/2
 b.face('senalVia',[[C[0]-rx,C[1]-h/2,C[2]-rz],[C[0]+rx,C[1]-h/2,C[2]+rz],
  [C[0]+rx,C[1]+h/2,C[2]+rz],[C[0]-rx,C[1]+h/2,C[2]-rz]],0xffffff,ficha)
}
// Tablero de 60 cm en tubo galvanizado de 2" a 0,3 m o más del sardinel,
// con el borde inferior a 2,1 m del andén. (fx,fz) mira hacia el conductor.
function senalVial(b,x,y,z,fx,fz,ficha,dorso,nivel){
 materialesVia()
 b.rod('solid',0xb7bcbb,[x,y-.2,z],[x,y+2.73,z],.03,.03,nivel===2?6:4)
 placaVia(b,[x+fx*.041,y+2.4,z+fz*.041],fx,fz,.6,.6,ficha)
 placaVia(b,[x+fx*.036,y+2.4,z+fz*.036],-fx,-fz,.6,.6,dorso)
}
// SI-26: fondo verde por las dos caras y el nombre compuesto con letras.
function nombreVia(b,C,fx,fz,texto){
 const nombre=texto.replace(/^Avenida /,'Av. ')
 let ancho=0
 for(const c of nombre)ancho+=letrasVia.get(c)?.[1]??.3
 const H=Math.min(.19,.84/ancho)
 for(const s of [1,-1]){
  const ux=fx*s,uz=fz*s,rx=uz,rz=-ux
  placaVia(b,[C[0]+ux*.006,C[1],C[2]+uz*.006],ux,uz,.92,.25,fondoVerde)
  let t=-ancho*H/2
  for(const c of nombre){
   const letra=letrasVia.get(c),w=(letra?.[1]??.3)*H
   if(letra){
    const k=t+w/2
    placaVia(b,[C[0]+ux*.014+rx*k,C[1]+.003,C[2]+uz*.014+rz*k],ux,uz,w,H,letra[0])
   }
   t+=w
  }
 }
}
function placaCalle(b,x,y,z,a,c,nivel){
 materialesVia()
 b.rod('solid',0xb7bcbb,[x,y-.2,z],[x,y+2.52,z],.03,.03,nivel===2?6:4)
 nombreVia(b,[x,y+2.91,z],-a.v,a.u,a.nombre)
 nombreVia(b,[x,y+2.645,z],-c.v,c.u,c.nombre)
}
// Caneca doble M-121 (VI102-01): dos cilindros perforados de acero
// inoxidable de Ø0,40 m con tapa abombada sobre tres parales, 1,13 m.
function canecaDoble(b,x,y,z,u,v,nivel){
 const P=(s,h)=>[x+s*u,y+h,z+s*v],n=nivel===2?8:5,ang=Math.atan2(v,u)
 for(const s of [-.5,0,.5])b.box('solid',0x646a69,...P(s,.565),.038,1.13,.076,ang)
 for(const [s,franja] of [[-.25,0x222525],[.25,0xf1f1ea]]){
  b.rod('solid',0x868d8c,P(s,.36),P(s,.93),.2,.2,n)
  b.rod('solid',franja,P(s,.76),P(s,.86),.203,.203,n)
  b.rod('solid',0x9ba1a0,P(s,.93),P(s,1.05),.2,.02,n)
 }
}
// Hilos entre dos postes de red con su flecha, en tramos de 3 caras. Con
// 3 o 4 tramos la cuerda se aparta menos de 7 cm de la parábola.
function cable(b,A,B,caida,r,color){
 let previo=A
 const n=caida<.6?3:4
 for(let k=1;k<=n;k++){
  const t=k/n,p=[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t-4*caida*t*(1-t),A[2]+(B[2]-A[2])*t]
  b.rod('hilo',color,previo,p,r,r,3)
  previo=p
 }
}
// Medir el centro y las cuatro esquinas sobre las losas, después del
// rebaje de los cruces y garajes. La retícula de fondo se dibuja antes
// que el andén y no participa en la búsqueda.
const celdaAcera=16,claveAcera=(x,z)=>x*1024+z
function* indiceAcera(g,arboles,calles){
 const red=new Map(),p=g.pos,q=g.i,holgura=.79+1e-8
 function reservar(x,z){
  const clave=claveAcera(Math.floor(x/celdaAcera),Math.floor(z/celdaAcera))
  if(!red.has(clave))red.set(clave,[])
 }
 for(const [x,z] of arboles)reservar(x,z)
 for(const s of calles){
  if(s.l<17||!s.nombre||!ambiente(s.nombre,s.x+s.u*s.l/2,s.z+s.v*s.l/2))continue
  for(let t=8;t<s.l-5;t+=24){
   const x=s.x+t*s.u,z=s.z+t*s.v,d=s.r+.75
   reservar(x-d*s.v,z+d*s.u);reservar(x+d*s.v,z-d*s.u)
  }
 }
 // Señales, placas y canecas se miden junto a cualquier sardinel.
 for(const s of calles)for(let t=0;t<=s.l+8;t+=8)for(const d of [s.r+.3,s.r+2.6,-s.r-.3,-s.r-2.6]){
  const k=Math.min(t,s.l)
  reservar(s.x+k*s.u-d*s.v,s.z+k*s.v+d*s.u)
 }
 let revisadas=0
 for(let i=q.length-3;i>=0;i-=3){
  const a=q[i]*3
  if(p[a+1]<.1)break
  const b=q[i+1]*3,c=q[i+2]*3
  const x0=Math.floor((Math.min(p[a],p[b],p[c])-holgura)/celdaAcera)
  const x1=Math.floor((Math.max(p[a],p[b],p[c])+holgura)/celdaAcera)
  const z0=Math.floor((Math.min(p[a+2],p[b+2],p[c+2])-holgura)/celdaAcera)
  const z1=Math.floor((Math.max(p[a+2],p[b+2],p[c+2])+holgura)/celdaAcera)
  for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){
   red.get(claveAcera(x,z))?.push(i)
  }
  if(++revisadas%1024===0)yield
 }
 return red
}
function nivelAcera(g,red,x,z,u,v,l,d){
 if(!g)return .302
 const lista=red?.get(claveAcera(Math.floor(x/celdaAcera),Math.floor(z/celdaAcera)))
 if(red&&!lista?.length)return 0
 const p=g.pos,q=g.i,A=u*l,B=v*d,C=v*l,D=u*d
 const X=[x,x-A-B,x+A-B,x+A+B,x-A+B],Z=[z,z-C+D,z+C+D,z+C-D,z-C-D]
 const h=[-Infinity,-Infinity,-Infinity,-Infinity,-Infinity]
 const muestras=[],cantidad=lista?.length??q.length/3
 for(let fila=0;fila<cantidad;fila++){
  const i=lista?lista[fila]:q.length-3*(fila+1)
  const a=q[i]*3
  if(p[a+1]<.1)break
  // La diagonal de la losa más larga, incluso con unión biselada,
  // queda dentro de esta cota. La mayoría se descarta por el primer vértice.
  if(Math.abs(x-p[a])>18||Math.abs(z-p[a+2])>18)continue
  const j=q[i+1]*3,k=q[i+2]*3
  if(x+.79<Math.min(p[a],p[j],p[k])||x-.79>Math.max(p[a],p[j],p[k])||
     z+.79<Math.min(p[a+2],p[j+2],p[k+2])||z-.79>Math.max(p[a+2],p[j+2],p[k+2]))continue
  const U=p[j]-p[a],V=p[j+2]-p[a+2],S=p[k]-p[a],T=p[k+2]-p[a+2],det=U*T-V*S
  if(Math.abs(det)<.0001)continue
  const H=i=>altura(p[i],p[i+2])+p[i+1],y=H(a),dy=H(j)-y,ey=H(k)-y
  for(let m=0;m<5;m++){
   const dx=X[m]-p[a],dz=Z[m]-p[a+2],f=(T*dx-S*dz)/det,r=(U*dz-V*dx)/det
   if(f>=0&&r>=0&&f+r<=1)h[m]=Math.max(h[m],y+f*dy+r*ey-(muestras[m]??=altura(X[m],Z[m])))
  }
 }
 const alto=Math.max(...h),bajo=Math.min(...h)
 return alto-bajo>.027||bajo<.25||alto>.335?0:alto+.013
}
// El alcorque ocupa dos caras sobre el andén. No se abren huecos en
// césped ni en las plazas con sus propias jardineras, rejillas o escaleras.
// Márgenes locales en centímetros. Solo se aplica una entrada al punto
// que la originó. Las posiciones de los cruces y del arbolado censado se
// conservan. Ver source/prueba_andenes.py para verificar todo el mapa.
const claveAnden=(x,z)=>Math.round(x*100)*1e6+Math.round(z*100)
const paresAnden=lista=>new Map(lista.map(([x,z,a,b])=>[x*1e6+z,[a/100,b/100]]))
const moverPuesto=paresAnden([
 // El poste de la Calle 22 va en el lindero oriental del Teatro Faenza, no frente a su puerta.
 [187443,771894,1507,108],
 // Parque Eduardo Santos: tres bancas que caían sobre la pista de patinaje y la cancha.
 [25037,966055,20,560],[24407,964745,-230,-60],[26498,962670,-210,20],
 [-246735,-260718,-34,-21],[-245390,-264136,258,-80],[-250239,-15674,13,59],[-259637,240470,6,-29],
 [-260082,103084,-19,47],[-254715,114425,-9,49],[-260590,118681,-6,29],[-265216,137285,49,9],
 [-244108,148884,-9,49],[-244257,160424,5,-30],[-246166,190310,27,14],[-249216,190383,14,-27],
 [-288341,-133656,-108,28],[-277748,-252878,-13,-38],[-269385,138960,-9,49],[-276922,142624,-30,-5],
 [-282623,231131,7,-39],[-18371,-35040,0,-30],[-35186,-31188,189,-65],[-26200,-89989,16,47],
 [-33029,-135826,30,-30],[-21442,101473,30,-1],[-46822,-274947,-47,17],[-62909,-195999,30,-2],
 [-51353,-202800,30,-1],[-40799,11058,-1,-40],[-52384,275209,-30,-3],[-59157,191265,30,3],
 [-68160,-187261,30,-2],[-70253,-188355,-80,4],[-81005,-223895,38,-12],[-87720,263430,-2,20],
 [-81922,72188,9,29],[-78492,71093,9,29],[-69068,72498,29,-9],[-66790,130588,-33,-84],
 [-64938,131367,-10,-28],[-84071,172300,30,3],[-114692,60723,64,27],[-105053,53111,-16,25],
 [-132948,-61113,-9,-29],[-124857,-107349,-8,-29],[-125788,-179254,-48,-163],[-139385,-21015,66,-45],
 [-128299,268154,-7,50],[-131864,267653,-7,50],[-119450,258744,1,30],[-129572,54564,-50,-4],
 [-130023,68250,229,16],[-138800,54529,-4,50],[-136068,200179,6,-29],[-141630,-179620,53,67],
 [-148913,-13079,30,3],[-155208,18488,10,28],[-149516,244235,4,-30],[-150760,276193,-4,30],
 [-150035,29149,10,28],[-163567,168501,-19,47],[-179358,-127419,9,29],[-170888,139,28,-10],
 [-186762,-11614,-9,-29],[-167491,13682,-37,14],[-176776,26171,9,29],[-178608,37466,-17,-47],
 [-177509,31677,16,47],[-195069,-277080,-12,-38],[-213352,-298468,0,32],[-210871,-52162,-50,0],
 [-211197,-79832,38,32],[-201654,-226068,-19,6],[-210378,-236480,-9,-29],[-212838,241587,-30,-5],
 [-226503,-294261,-38,12],[-226775,-192471,-15,-37],[-221797,24008,-1,-30],[-240668,239670,11,-59],
 [-241328,116945,-9,49],[-239868,149634,59,10],[-241216,170678,-5,30],[-236465,161739,9,-49],
 [-242542,197961,-13,27],[-241152,193938,15,-26],[-230124,192942,5,-30],[-1011,-83984,-35,49],
 [5693,-106375,-67,-74],[8024,-144999,-30,1],[-1996,-237487,-16,-37],[11093,84082,3,60],
 [245523,-96680,16,25],[39172,223145,21,-199],[75504,-184115,2,30],[88815,235898,169,-248],
 [82702,35093,-1,40],[96795,264948,-30,-3],[105179,135515,8,-29],[119157,-281307,30,0],
 [120641,-282294,-7,-50],[133026,-195805,6,29],[136047,175884,-30,4],[157542,232774,-26,-15]
])
// Semiejes libres máximos medidos sobre cada acera. El borde se
// recoge antes de la rampa, la ciclorruta o el muro, sin mover la raíz.
const marcoAnden=paresAnden([
 [-261324,-6665,37,42],[-261820,178505,34,50],[-291000,-24710,58,49],[-270170,-150020,58,47],
 [-288647,-136826,34,43],[-272910,226889,26,42],[-36843,-90294,39,42],[-27920,-15010,37,38],
 [-24410,171270,48,50],[-33650,160010,37,42],[-51167,-270757,41,38],[-46230,-202610,52,48],
 [-47940,-237290,41,50],[-56460,146660,54,37],[-45985,145359,42,48],[-78686,-36308,33,50],
 [-70090,-111620,54,50],[-68240,-188502,36,42],[-82480,-186446,36,40],[-65270,17830,50,38],
 [-66503,18678,44,22],[-81516,264410,35,50],[-74731,272876,42,50],[-65846,264985,35,39],
 [-66069,133190,39,50],[-69720,183160,35,46],[-69940,221740,45,50],[-102844,-140998,43,50],
 [-96140,-173890,24,39],[-110604,-226966,41,49],[-92760,125049,36,50],[-123440,-292260,46,41],
 [-122161,-176268,39,38],[-117680,48860,34,46],[-137861,54650,35,39],[-129370,165650,53,50],
 [-119470,214000,58,46],[-147470,-114030,42,50],[-160734,-185444,39,42],[-153190,-21062,42,50],
 [-156090,17550,54,50],[-143532,180725,34,42],[-149632,200554,40,41],[-177960,-269860,38,50],
 [-186553,-55520,41,50],[-185582,-55149,35,42],[-188341,-162761,36,37],[-187557,242688,29,50],
 [-174433,174781,35,42],[-195097,-119244,42,40],[-212770,-211070,58,48],[-205480,-11190,43,50],
 [-200538,234733,38,50],[-194680,112090,58,49],[-208481,142985,36,42],[-201807,199618,40,42],
 [-230020,4340,58,34],[-224090,24100,48,50],[-223464,169748,35,50],[-227493,184939,41,50],
 [10507,-272932,39,50],[9930,-99060,34,32],[1618,-190900,36,42],[7800,282122,36,50],
 [2680,83120,48,50],[253520,-106456,41,42],[252240,-106030,36,49],[27380,-145268,37,38],
 [29060,-161060,48,50],[14982,-201809,34,50],[17670,166850,35,40],[20338,210710,36,50],
 [63880,-134710,58,33],[42050,-239960,58,36],[40970,237654,41,42],[49671,153592,41,50],
 [45241,189570,34,50],[65534,-255694,42,50],[70390,-171393,38,42],[106833,-259400,36,44],
 [111574,-236441,35,36],[92720,28582,37,42],[110490,58080,42,50],[108400,91990,50,50],
 [105180,144640,55,50],[120850,10050,52,45],[132019,122153,40,50],[130860,133560,46,49]
])
const moverArbol=new Map()
for(const [x,z,a,b] of [
 [-262360,-136940,-51,-32],[-250280,-20780,-108,118],[-261230,-6830,-94,165],[-258130,98510,45,-246],
 [-252030,120210,6,-29],[-265920,140610,88,17],[-262720,171980,-17,88],[-258900,157070,2,-30],
 [-261850,178500,30,5],[-243470,198790,-65,112],[-261680,222330,128,22],[-286620,-302060,-5,-30],
 [-275250,-121210,8,-130],[-288560,-136730,-87,-96],[-286880,146170,59,10],[-276820,142740,187,34],
 [-281390,175200,119,19],[-272960,226880,50,9],[-31230,-277990,243,-29],[-36870,-90380,27,86],
 [-34540,-134850,-40,0],[-19570,-200610,-100,7],[-27850,-15010,-70,0],[-26800,29790,2,180],
 [-16610,102260,-100,4],[-15570,97170,-70,4],[-34360,135000,46,143],[-16510,183150,-100,-8],
 [-19570,219000,-59,-8],[-46670,-26240,51,31],[-50820,-273060,-40,-124],[-51210,-270890,43,133],
 [-60960,-69300,-57,52],[-45310,-140710,40,155],[-47270,-202710,7,130],[-38450,-234440,-30,-95],
 [-59370,267950,-16,139],[-60470,99390,48,-14],[-55130,96650,-46,-143],[-54190,96250,48,-15],
 [-59310,97710,-7,45],[-45970,145230,-15,129],[-63540,137440,-4,-30],[-49810,200520,-40,-5],
 [-61530,214610,8,-90],[-77290,-35320,64,200],[-78670,-36230,-16,-78],[-68270,-188500,30,-2],
 [-82410,-186450,-70,4],[-86460,-186170,62,44],[-72490,-20340,-76,-238],[-64510,16240,41,123],
 [-66490,18710,-13,-32],[-73030,254110,12,-139],[-65980,255910,159,15],[-81510,264360,-6,50],
 [-74850,272860,119,16],[-65810,265100,-36,-115],[-68250,75930,-76,24],[-66130,133010,61,180],
 [-70280,190060,-119,-11],[-69620,183170,-100,-10],[-68890,190200,48,-86],[-70280,222710,229,24],
 [-96140,-43170,-200,63],[-110340,-86180,-57,18],[-103910,-89320,-152,49],[-90440,-106390,21,67],
 [-102700,-141040,-144,42],[-110580,-226890,-24,-76],[-91580,-10710,12,38],[-92170,25150,-34,-105],
 [-96410,273260,11,-89],[-92740,124920,-20,129],[-94230,106450,140,-54],[-95360,106650,-7,-19],
 [-97240,144000,-215,18],[-95010,209310,-7,50],[-134230,-64190,-118,23],[-138490,-133580,29,-9],
 [-122190,-176260,29,-8],[-134250,-15310,145,152],[-125990,16300,19,-6],[-137860,54630,-1,20],
 [-129240,92040,178,-1],[-137390,202380,-138,-21],[-135870,201620,69,10],[-118380,205370,-49,-8],
 [-155790,-61460,33,37],[-160620,-185480,-114,36],[-142010,-207520,-35,20],[-153200,-21090,10,28],
 [-149290,276390,-30,-4],[-152170,35550,-29,-85],[-152110,35730,47,-17],[-153990,153110,175,-14],
 [-143680,180700,148,25],[-149550,200680,-82,-126],[-186500,-55460,-53,-60],[-185670,-55130,88,-19],
 [-183720,-52220,137,-27],[-171750,-90580,-68,-134],[-188510,-162700,169,-61],[-185640,-198520,56,171],
 [-174290,-242730,25,76],[-187610,242660,53,28],[-173730,176300,-22,-88],[-174440,174810,7,-29],
 [-184080,183120,-17,68],[-194740,-48180,-47,-174],[-204560,-45380,1,40],[-198510,-262100,44,143],
 [-195070,-119190,-27,-54],[-195920,-118590,-91,-178],[-201570,-147500,-123,42],[-205480,-11130,0,-60],
 [-200680,234660,142,73],[-217570,96460,-8,-90],[-208570,142970,89,15],[-209140,132450,7,-29],
 [-201780,199470,-27,148],[-201620,198310,-14,79],[-216390,188060,-49,-9],[-227550,-39380,-184,101],
 [-218320,-78560,0,130],[-232320,-162420,172,-54],[-222950,-179880,-19,6],[-218180,12760,-1,-170],
 [-218120,22890,-2,-240],[-221570,251480,-147,-28],[-221050,109330,-129,-14],[-235800,129950,29,-157],
 [-234800,130130,28,-157],[-223440,169630,-24,118],[-227660,184960,167,-21],[-230640,211280,-10,-2],
 [10480,-272920,27,-12],[9950,-99060,-20,0],[1620,-190990,-2,90],[-2700,-235310,-37,15],
 [1010,-249880,-63,-136],[7780,282120,20,2],[-9930,65020,-1,-50],[-2860,81670,-1,-30],
 [10520,116200,82,-25],[9710,174060,-5,60],[10140,161810,-30,-1],[-7570,229520,9,-76],
 [253590,-106600,-70,144],[24690,-260040,76,163],[27530,-145310,-150,42],[14970,-201850,12,41],
 [31950,-246130,20,57],[18540,282030,20,-249],[37520,29850,40,0],[21510,198980,28,-238],
 [20340,210690,-2,20],[63130,-33340,-60,0],[45950,-300500,158,-25],[63090,-100160,120,3],
 [49410,-163360,-110,-4],[48240,-165790,28,12],[62810,-253900,-49,11],[63990,13090,-1,150],
 [62940,11990,70,0],[39570,248020,-230,-9],[40940,237650,30,4],[62660,28330,-110,1],
 [62600,53080,-3,20],[56430,97370,24,-209],[49710,153600,-39,-8],[48170,177740,43,-15],
 [45400,189590,-159,-20],[56450,228820,89,11],[65290,-255640,244,-54],[86590,-98090,-1,60],
 [70180,-170660,-110,4],[70300,-171390,90,-3],[75890,72540,4,-180],[76570,125910,-20,-2],
 [80650,107470,-160,-57],[106830,-259420,3,20],[105670,-202480,178,26],[111560,-236530,14,89],
 [93590,-22140,0,100],[92560,28580,160,2],[110610,58080,-120,0],[111550,56820,106,-75],
 [103700,144390,34,-125],[118060,255690,-6,50],[119520,44920,200,-12],[136750,34040,36,-104],
 [118690,89190,-2,50],[131940,121980,79,173]
]){
 // Usar las coordenadas iniciales como semilla también al reconstruir
 // un nivel con los mismos datos, sin volver a desplazar el ejemplar.
 const ajuste=[x/100,z/100,(x+a)/100,(z+b)/100]
 moverArbol.set(x*1e6+z,ajuste)
 moverArbol.set((x+a)*1e6+z+b,ajuste)
}
function* alcorques(b,arboles,limites,zonas,calles,reservado,ciclas,medirAcera){
 const verdes=zonas.filter(([t])=>t<=4)
 const usados=[]
 function poner(x,z,u,v,y,l,d,reja=0,conReja=false){
  const pieza=(m,c,Y,L,D,tex)=>{
   const p=(i,j)=>[x+i*L*u-j*D*v,Y,z+i*L*v+j*D*u]
   b.face(m,[p(-1,1),p(1,1),p(1,-1),p(-1,-1)],c,tex,tex?normales:null)
  }
  pieza('solid',0x77746c,y,l,d)
  const semilla=Math.imul(Math.round(x*10),10619863)^Math.imul(Math.round(z*10),25712977)
  const hierro=conReja||!reja&&semilla%3===0
  const tono=semilla&4?0xece9df:0xffffff
  if(hierro){
   const p=(i,j)=>[x+i*(l-.059)*u-j*(d-.057)*v,y+.006,z+i*(l-.059)*v+j*(d-.057)*u]
   const a=p(0,1),bajo=p(0,-1)
   b.face('follaje',[p(-1,1),a,bajo,p(-1,-1)],tono,rejaUV,normales)
   b.face('follaje',[a,p(1,1),p(1,-1),bajo],tono,rejaInversa,normales)
  }else pieza('follaje',tono,y+.006,l-.059,d-.057,tierraUV)
  if(reja){
   // Ranuras en las tres rejillas de la 90 y el frente de Farmatodo.
   for(let j=-5;j<=5;j++){
    const a=j*(l-.103)/5
    const p=(i,w)=>[x+(a+i)*u-w*v,y+.012,z+(a+i)*v+w*u]
    const barra=(m,n)=>b.face('solid',[p(-.028,n),p(.028,n),p(.028,m),p(-.028,m)],0x414645)
    if(Math.abs(a)<reja+.03){barra(-d+.066,-reja);barra(reja,d-.066)}
    else barra(-d+.066,d-.066)
   }
  }
  usados.push([x,z])
 }
 let lote=0
 for(const [x,z,h,t] of arboles){
  if(lote++===16){yield;lote=1}
  if(t===8||reservado?.(x,z,.58))continue
  if(x===76.9&&z===298.55||x===82.24&&z===298.45){poner(x,z,1,0,.306,.661,.591,x<80?.223:.379);continue}
  // Alcorques en el antejardín pavimentado de la 96 y la transversal 21.
  if(z===-514.1&&x===-569.1||z===-510.3&&x===-580.8||z===-508.5&&x===-586.3||z===-512&&x===-575.4){
   poner(x,z,.95136,-.30808,.304,.73,.6,0,true);continue
  }
  if(x===-562.2&&z===-506.5||x===-639.2&&z===-582.8){
   poner(x,z,.302,.9533,.304,.73,.6,0,true);continue
  }
  if(x===363.7&&z===-121.1){poner(x,z,.01,1,.317,.622,.511,.307);continue}
  if(x===365&&z===-82.3){poner(x,z,.01,1,.318,.703,.647,.381);continue}
  if(x===103&&z===63.8||x===102.9&&z===73.9||x===102.4&&z===85.6){
   poner(x,z,0,1,.309,.576,.47,.251);continue
  }
  if(x===644.4&&(z===-835.6||z===-823.2)||x===644.2&&z===-841){
   poner(x-.11,z,0,-1,.326,.71,.647,.437);continue
  }
  if(x===417.2&&z===1072.6){poner(x,z,.19,-.982,.315,.494,.457);continue}
  if(x===471.6&&z===1112.3){poner(x,z,.995,.1,.096,.55,.516);continue}
  if(x===-79.5&&z===278.5){poner(x,z,0,1,.311,.536,.484);continue}
  if(x> -123&&x<133&&z> -258&&z<24||x>94&&x<177&&z> -145&&z< -132)continue
  if(x>378&&x<553&&z> -249&&z< -102||Math.abs(x-209.8)<2&&Math.abs(z+224.6)<2)continue
  if(x>393&&x<492&&z>1020&&z<1142||x>16&&x<123&&z>1398&&z<1565)continue
  if(x> -102&&x<36&&z>203&&z<325||x> -363&&x< -202&&z> -646&&z< -460||x>863&&x<1086&&z> -2537&&z< -2273)continue
  // Los límites recorren la calzada con la normal positiva hacia el
  // andén. La franja de adoquín comienza a 1,89 m de su borde.
  let lado=null,dist=1.51
  for(const s of limites){
   const dx=x-s.x,dz=z-s.z,d=dz*s.u-dx*s.v
   if(d<.669||d>dist)continue
   const l=dx*s.u+dz*s.v
   if(l<.64||l>s.l-.64)continue
   lado=s;dist=d
  }
  if(!lado||verdes.some(([,p])=>dentro(p,x,z)))continue
  if(calles.some(s=>cerca(s,x,z,s.r+.54))||usados.some(a=>(x-a[0])**2+(z-a[1])**2<2.48))continue
  // Cuando la celda termina en una acera, evitar colocar dos marcos
  // procedentes de sectores diferentes sobre la misma junta.
  if(Math.abs(x-256*Math.round(x/256))>127.19||Math.abs(z+115-256*Math.round((z+115)/256))>127.19)continue
  let d=Math.min(.509,dist-.228,1.853-dist)
  if(d<.375)continue
  let l=Math.min(.583,d+.1)
  const {u,v}=lado
  // En un cruce oblicuo la esquina puede tocar el carril aunque el
  // centro esté libre. Proyectar el rectángulo en la normal de la ruta.
  for(const s of ciclas){
   const alcance=l*Math.abs(u*s.v-v*s.u)+d*Math.abs(u*s.u+v*s.v)
   if(cerca(s,x,z,1.19+alcance)){l*=.734;d*=.734;break}
  }
  const marco=marcoAnden.get(claveAnden(x,z))
  if(marco){l=Math.min(l,marco[0]);d=Math.min(d,marco[1])}
  let y=yield* medirAcera(x,z,u,v,l,d)
  if(!y){
   l-=.106;d-=.084
   y=yield* medirAcera(x,z,u,v,l,d)
  }
  const via=y&&d>.36&&calles.find(s=>(s.nombre==='Avenida Carrera 7'||
   s.nombre==='Avenida Carrera 30'&&z>1350&&z<2440)&&ambiente(s.nombre,x,z)&&cerca(s,x,z,s.r+2.1))
  if(via){
   anillo(b,x,z,y,Math.min(d,l),via.nombre==='Avenida Carrera 30')
   usados.push([x,z])
   continue
  }
  if(y)poner(x,z,u,v,y,l,d,0,x===285.1&&z===-144||x===363.56&&z===-108.9)
 }
}
// Altura sobre los triángulos de césped ya preparados por suelo(). El MDT
// puede quedar varios centímetros por debajo al interpolar en una ladera.
// Se usa una cuadrícula local de 16 m, desechable al terminar la celda.
function* pisoVerde(g){
 const p=g.pos,red=new Map()
 for(let i=0;i<g.i.length;i+=3){
  if(i&&i%3072===0)yield
  const a=g.i[i]*3,y=p[a+1]
  if(Math.abs(y-.1425)>.0016)continue
  const b=g.i[i+1]*3,c=g.i[i+2]*3,x=p[a],z=p[a+2]
  const u=p[b]-x,v=p[b+2]-z,s=p[c]-x,t=p[c+2]-z,det=u*t-v*s
  if(Math.abs(det)<.0001)continue
  const h=altura(x,z)
  const tri={x,z,indice:i,i:t/det,j:-s/det,k:-v/det,l:u/det,
     h:h+y,m:altura(p[b],p[b+2])-h,n:altura(p[c],p[c+2])-h,bosque:y>.1425}
  const fin=Math.floor(Math.max(x,p[b],p[c])/16),tope=Math.floor(Math.max(z,p[b+2],p[c+2])/16)
  for(let f=Math.floor(Math.min(x,p[b],p[c])/16);f<=fin;f++)for(let r=Math.floor(Math.min(z,p[b+2],p[c+2])/16);r<=tope;r++){
   const clave=f*1024+r
   if(!red.has(clave))red.set(clave,[])
   red.get(clave).push(tri)
  }
 }
 return (x,z)=>{
  const datos=red.get(Math.floor(x/16)*1024+Math.floor(z/16))
  if(datos)for(const t of datos){
   const dx=x-t.x,dz=z-t.z,u=t.i*dx+t.j*dz,v=t.k*dx+t.l*dz
   if(u>=0&&v>=0&&u+v<=1){
    const y=t.h+u*t.m+v*t.n
    return {p:[x,y-altura(x,z),z],y,t}
   }
  }
 }
}
// Hundir el tono en la base del árbol sobre el propio triángulo de
// césped. Su perímetro queda intacto, también en cambios de pendiente.
function sombraRaiz(g,t,x,z,r){
 if(t.sombra)return
 const u=t.i*(x-t.x)+t.j*(z-t.z),v=t.k*(x-t.x)+t.l*(z-t.z)
 if(u<.035*Math.hypot(t.i,t.j)||v<.035*Math.hypot(t.k,t.l)||
   1-u-v<.035*Math.hypot(t.i+t.k,t.j+t.l))return
 t.sombra=true
 const i=t.indice,esquina=g.i[i],c=3*esquina
 function punto(dx,dz,centro=false){
  const X=x+dx,Z=z+dz,k=g.pos.length/3
  const h=t.h+(u+dx*t.i+dz*t.j)*t.m+(v+dx*t.k+dz*t.l)*t.n
  g.pos.push(X,h-altura(X,Z),Z)
  g.u.push(X/6.3,Z/6.3);g.n.push(0,1,0)
  if(centro)g.c.push(.224*g.c[c],.179*g.c[c+1],.113*g.c[c+2])
  else g.c.push(g.c[c],g.c[c+1],g.c[c+2])
  return k
 }
 // Sólo el abanico interior, protegido por los márgenes de jardines().
 const O=punto(0,0,true),anillo=[],macizos=g.macizos??=[]
 g.inicioRaices??=macizos.length
 for(let j=0;j<3;j++){
  const a=g.i[i+j],dx=g.pos[3*a]-x,dz=g.pos[3*a+2]-z
  const l=Math.hypot(dx,dz),s=dx/l,h=dz/l,d=Math.min(.91*l,r)
  anillo.push({a,l,s,h,b:punto(s*d,h*d)})
 }
 // Reemplazar la cara original por un abanico, con una división
 // adicional en los sectores anchos para redondear la penumbra.
 for(let j=0;j<3;j++){
  const A=anillo[j],B=anillo[(j+1)%3],dx=A.s+B.s,dz=A.h+B.h
  const l=Math.hypot(dx,dz)
  let M=B.b
  if(l<1.25){
   const d=Math.min(r/l,.93*A.l*B.l/(A.l+B.l))
   M=punto(dx*d,dz*d)
   g.i.push(O,M,B.b,B.a,B.b,M)
   macizos.push(O,M,B.b)
  }
  macizos.push(O,A.b,M)
  if(j)g.i.push(O,A.b,M)
  else{g.i[i]=O;g.i[i+1]=A.b;g.i[i+2]=M}
  g.i.push(A.a,B.a,M,A.a,M,A.b)
 }
}
function* jardines(b,zonas,arboles,limites,calles,puestos){
 const g=b.chunks?.grass
 if(!g||!arboles.length||!zonas.some(([k])=>k===1||k===2))return
 const medir=yield* pisoVerde(g),ocupados=zonas.filter(([k])=>k>=3&&k<=5)
 const anchos=[.87,1.18,2.45,1.32,3.32]
 const caminos=segmentos(zonas.filter(([k])=>k>=6).map(([k,p])=>[100*anchos[k-6],0,'',p]))
 let lote=0
 for(const [x,z,h,t] of arboles){
  if(lote++===16){yield;lote=1}
  const O=medir(x,z)
  if(!O||x>378&&x<553&&z> -155&&z< -102)continue
  const radio=Math.min(1.37,.34+h*.056),margen=.37+.86*radio
  if(calles.some(s=>cerca(s,x,z,s.r+margen))||limites.some(s=>cerca(s,x,z,2.57+margen)))continue
  if(caminos.some(s=>cerca(s,x,z,s.r+margen))||ocupados.some(([,p])=>dentro(p,x,z)))continue
  if(puestos.some(([u,v])=>(x-u)**2+(z-v)**2<2.87))continue
  const rnd=azar(Math.imul(Math.round(x*10),10619863)^Math.imul(Math.round(z*10),25712977))
  const fase=rnd()*6.283,bosque=O.t.bosque
  sombraRaiz(g,O.t,x,z,radio)
  if(rnd()>(bosque?.54:t===8?.47:.215))continue
  const n=2+Math.floor(rnd()*3)
  for(let j=0;j<n;j++){
   const a=fase+j*1.14,r=radio*(.7+.16*rnd())
   const X=x+r*Math.cos(a),Z=z+r*Math.sin(a),H=.14+.197*rnd()
   const textura=pastoUV[rnd()<.74?0:1],w=H*(.72+.433*rnd())
   for(let m=0;m<2;m++){
    const u=w*Math.cos(a+m*1.571),v=w*Math.sin(a+m*1.571)
    const L=medir(X-u,Z-v)?.p,R=medir(X+u,Z+v)?.p
    if(!L||!R)continue
    L[1]-=.035;R[1]-=.035
    b.face('follaje',[L,R,[X+u*1.22,R[1]+H,Z+v*1.22],[X-u,L[1]+H,Z-v]],
     [0x66734e,0x59663e,0xd9dfb1,0xb2c693],textura,normales)
   }
  }
 }
}
function* equipar(b,[vias,predios,zonas,arboles,bordes,nodos,,pasos=[]],nivel,edificios=frentes(predios)){
 const calles=segmentos(vias),limites=segmentos(bordes.map(p=>[0,0,'',p])),puestos=b.postes=[]
 const metalicos=[],redes=[]
 const pavimento=b.chunks?.paving
 let indice,consultas=0
 // Los alcorques y el mobiliario consultan la misma copia del andén.
 function* medirAcera(x,z,u,v,l,d){
  if(pavimento&&!indice&&++consultas===4)indice=yield* indiceAcera(pavimento,arboles,calles)
  return nivelAcera(pavimento,indice,x,z,u,v,l,d)
 }
 // Reservar la franja de bicicleta y la llegada de la cebra antes de
 // proyectar paraderos, postes o bancas en el costado de la calzada.
 const ciclas=segmentos(zonas.filter(([t])=>t===7).map(([,p])=>[0,0,'',p]))
 const cruces=pasos.map(([x,z,a,w])=>[x,z,Math.cos(a),Math.sin(a),w])
 // Prolongar la boca de cada acceso hasta la calzada. La luminaria
 // puede quedar al borde del andén, pero fuera del vano del garaje.
 const pasoLibre=(x,z,r)=>{
   if(b.accesos)for(const [a,d,u,v,w,l,giro] of b.accesos){
    const s=(x-a)*u+(z-d)*v
    if(Math.abs(s)>w+r+.19)continue
    const f=(x-a)*v-(z-d)*u
    if(f>-.34-r&&f<l+s*giro+(2.61+r)*Math.sqrt(1+giro*giro))return false
   }
   return true
 }
 const reservado=(x,z,r=.32)=>{
   for(const s of ciclas)if(cerca(s,x,z,1.18+r))return true
   for(const [a,d,u,v,w] of cruces){
    if(Math.abs((x-a)*u+(z-d)*v)<1.31+r&&Math.abs((z-d)*u-(x-a)*v)<w+1.86+r)return true
   }
   return false
 }
 if(nivel===2&&arboles.length){
  yield* alcorques(b,arboles,limites,zonas,calles,reservado,ciclas,medirAcera)
  yield
 }
 const libre=(x,z,r=.32,vial=false)=>{
   if(!vial&&vias.sinAnden?.(x,z)||vias.invasionTM?.(x,z,r))return false
   if(x>-123&&x<133&&z>-258&&z<24||reservado(x,z,r)||!pasoLibre(x,z,r))return false
   for(const s of calles)if(cerca(s,x,z,s.r+r))return false
   for(const q of edificios)if(x>=q.a&&x<=q.d&&z>=q.c&&z<=q.e&&dentro(q.p,x,z))return false
   for(const p of puestos)if((x-p[0])**2+(z-p[1])**2<3.3)return false
   for(const p of arboles)if((x-p[0])**2+(z-p[1])**2<.75)return false
   return true
 }
 function colocar(x,z,nx,nz,tipo,via=''){
   if(vias.bajoTablero?.(x,z,1.7))return
   // En la 15 con el Virrey el módulo de la plaza coloca su propio mobiliario.
   if(x>80&&x<106&&z>436&&z<490)return
   const ajuste=moverPuesto.get(claveAnden(x,z))
   if(ajuste){x+=ajuste[0];z+=ajuste[1]}
   const u=nz,v=-nx,ang=Math.atan2(v,u)
   const P=(s,y,o=0)=>[x+s*u+o*nx,y,z+s*v+o*nz]
   const caja=(c,s,y,o,w,h,d)=>b.box('solid',c,...P(s,y,o),w,h,d,ang)
   const poste=(c,a,d,r,f=r)=>b.rod('solid',c,a,d,r,f,nivel===2?6:4)
   // Difusor de la luminaria: una sola cara hacia la calzada.
   const vidrio=(y,o,w,d)=>b.face('solid',[P(-w/2,y,o-d/2),P(w/2,y,o-d/2),P(w/2,y,o+d/2),P(-w/2,y,o+d/2)],0xf3f0e4)
   if(tipo===3){
     for(const lado of [-.69,.69]){
       caja(hierro,lado,.365,0,.092,.45,.478)
       caja(hierro,lado,.781,.191,.078,.693,.069)
     }
     for(let i=-2;i<=2;i++)caja(0x895c3b,0,.603,i*.091,1.89,.055,.076)
     for(let i=0;i<3;i++)caja(0x956844,0,.825+i*.124,.143,1.89,.105,.052)
   }else if(tipo===1){
     semaforo(b,x,z,nx,nz,via,cruces,nivel,b.g.userData.semaforos??=[])
   }else if(tipo===2){
     const s=-2.5
     // La plazoleta de la Once queda un escalón por debajo de la franja
     // roja y de su guía. Ubicar el refugio en losa y dejar el poste junto al bordillo.
     const plaza=x>557.5&&x<558&&z>1045&&z<1045.6
     const fondo=plaza?2.95:.87
     const cabe=nivel===2&&[-4.29,-3.82,s,-1.18,-.72].every(a=>
       libre(x+a*u+fondo*nx,z+a*v+fondo*nz,.78)&&
       libre(x+a*u+(fondo+1.09)*nx,z+a*v+(fondo+1.09)*nz,.59))
     const anuncioLateral=cabe&&paradero72Occidente(via,x)&&
       libre(x-4.74*u+fondo*nx,z-4.74*v+fondo*nz,.6)
     if(plaza){
       paraderoSitp(b,x,z,nx,nz,{via,nivel,poste:[0,-.57]})
       if(cabe)paraderoSitp(b,x+fondo*nx,z+fondo*nz,nx,nz,{via,cubierta:s,base:.096,vuelo:1.11})
     }else paraderoSitp(b,x+fondo*nx,z+fondo*nz,nx,nz,{
       via,nivel,poste:[0,-.87],cubierta:cabe?s:null,anuncioLateral
     })
     // Dónde quedó y si tiene caseta, para la gente que espera (esperaSitp.js).
     if(nivel===2&&b.g)(b.g.userData.paraderos??=[]).push([x,z,nx,nz,fondo,cabe])
     if(cabe)for(const k of [-3.82,s,-1.18])puestos.push([P(k,0,fondo)[0],P(k,0,fondo)[2]])

   }else if(via.clase>0&&!(x>1848&&x<2560&&z>8470&&z<9425&&!/^Avenida/.test(via.nombre))){
     // Vía principal: metálico troncocónico galvanizado (Enel ET-204) de
     // 10,4 m, gris RAL 7004, brazo de 1,7 m y luminaria LED plana. En el
     // centro histórico (candelariaCalles.js) queda el poste de concreto.
     poste(ral7004,P(0,.12),P(0,10.42),.105,.064)
     b.rod('solid',ral7004,P(0,10.05),P(0,10.62,-.62),.046,.04,4)
     b.rod('solid',ral7004,P(0,10.62,-.62),P(0,10.74,-1.72),.04,.036,4)
     caja(0x737875,0,10.75,-2.03,.31,.085,.66)
     if(nivel===2){
       vidrio(10.705,-2.05,.25,.52)
       poste(0x6f7471,P(0,.12),P(0,.48),.15)
       metalicos.push([x,z,nx,nz])
     }
   }else{
     // Calle local: poste de red en concreto sin pintar con cruceta de
     // media tensión, bastidor de baja, luminaria de brazo corto y, cada
     // tanto, transformador y cesta de plástico amarrada con zunchos.
     const h=11.2,semilla=Math.abs(Math.round(x*3.7+z*1.3))
     poste(0x72716b,P(0,.12),P(0,h),.16,.08)
     // Los vecinos pintan el pie del poste con las franjas del sardinel.
     const tiras=nivel===2&&franjasEn(x,z)
     if(tiras)for(let k=0;k<4;k++)poste(tiras[k%tiras.length],P(0,.3+k*.42),P(0,.72+k*.42),.168-.003*k)
     caja(0x7f837e,0,h-.36,-.45,.1,.1,2.05)
     b.rod('solid',gris,P(0,9.05),P(0,9.42,-1.25),.035,.03,4)
     caja(0x737875,0,9.45,-1.45,.2,.075,.48)
     if(nivel===2){
       for(const o of [-1.3,-.45,.4])caja(0xd8d5cb,0,h-.24,o,.07,.15,.07)
       caja(0x3a3d3c,0,8.6,-.17,.05,.55,.05)
       caja(0x26292a,0,7.2,-.17,.05,.6,.06)
       vidrio(9.41,-1.46,.15,.36)
       if(semilla%5===0){
        poste(0x7f8784,P(0,7.5,.47),P(0,8.62,.47),.27)
        poste(0x6c7471,P(0,8.62,.47),P(0,8.7,.47),.27,.05)
        caja(0x4b5250,0,8.1,.17,.1,.5,.12)
       }
       if(semilla%3===1){
        caja(0x4d5253,0,1.04,.31,.42,.62,.33)
        caja(0x3e4243,0,1.37,.31,.44,.05,.35)
       }
       redes.push([x,z,nx,nz,via.nombre,[P(0,h-.15,-1.3),P(0,h-.15,-.45),P(0,h-.15,.4),
        P(0,8.8,-.2),P(0,8.45,-.2),P(0,7.45,-.2),P(0,7.2,-.2),P(0,6.95,-.2)]])
     }
   }
   puestos.push([x,z])
 }
 let lote=0
 for(const [tipo,x,z] of nodos){
   if(tipo===1&&sobraSemaforo(x,z)&&!control63([x,z]))continue
   if(lote++===4){yield;lote=1}
   const opciones=[]
   for(const s of limites){
     if(!cerca(s,x,z,18))continue
     const t=proyeccion(s,x,z)
     for(const k of [1,-1]){
       const nx=-s.v*k,nz=s.u*k
       const ox=s.x+t*s.u,oz=s.z+t*s.v
       // La normal debe salir de la calzada.
       const via=calles.find(q=>cerca(q,ox-nx*.21,oz-nz*.21,q.r)&&
        (tipo!==1||!q.desnivel&&Math.abs(q.u*nz-q.v*nx)>.8))
       if(!via)continue
       for(const d of [0,1.87,-1.87,3.63,-3.63]){
         if(t+d<0||t+d>s.l)continue
         const X=ox+s.u*d+nx*.88,Z=oz+s.v*d+nz*.88
         // Evitar que la esquina más cercana gire el semáforo hacia la
         // transversal. Preferir la derecha si la calzada es de un sentido.
         const coste=(x-X)**2+(z-Z)**2+(s.l<1.2?9:0)+(tipo===1&&!cerca(via,x,z,via.r+.8)?160:0)+
          (tipo===1&&via.unico&&via.u*nz-via.v*nx<0?400:0)
         const dato=tipo===1?via:via.nombre
         opciones.push([coste,X,Z,nx,nz,dato])
         if(reservado(X,Z,tipo===3?.98:.32)){
          // Si no cabe junto a la calzada, probar al otro lado de la franja.
          opciones.push([coste+8,X+2.41*nx,Z+2.41*nz,nx,nz,dato])
         }
       }
     }
   }
   // En los cortes de sector puede faltar el tramo de sardinel. Usar sólo
   // el borde de una vía próxima en superficie y comprobar los mismos retiros.
   if(tipo===1)for(const via of calles){
    if(via.desnivel||!cerca(via,x,z,via.r+2))continue
    const t=proyeccion(via,x,z)
    for(const k of [1,-1]){
     const nx=-via.v*k,nz=via.u*k
     for(const d of [0,-2.5,2.5,-5,5,-8,8,-11,11]){
      const s=t+d*k
      if(s<0||s>via.l)continue
      for(const acera of [.88,1.65,2.6]){
       const X=via.x+via.u*s+nx*(via.r+acera),Z=via.z+via.v*s+nz*(via.r+acera)
       const coste=(X-x)**2+(Z-z)**2
       if(coste<18**2)opciones.push([coste+70+acera*3+(via.unico&&k<0?400:0),X,Z,nx,nz,via])
      }
     }
    }
   }
   opciones.sort((a,b)=>a[0]-b[0])
   for(const [,X,Z,nx,nz,via] of opciones){
     if(!libre(X,Z,tipo===3?.98:.32,tipo===1))continue
     if(tipo===1&&(vias.bajoTablero?.(X,Z,1.7)||X>80&&X<106&&Z>436&&Z<490))continue
     colocar(X,Z,nx,nz,tipo,tipo===1?{...via,origen:[x,z]}:via)
     break
   }
 }
 if(nodos.length)yield
 lote=0
 for(const s of calles){
   if(s.l<15||s.r<2.8)continue
   if(lote++===8){yield;lote=1}
   // En las avenidas anchas, postes a los dos costados en tresbolillo.
   const ambos=s.clase>0&&s.r>=4.5,paso=(s.clase>1?29:36)/(ambos?2:1)
   for(let j=10;j<s.l-4;j+=paso){
     if(j>10)yield
     let k=(Math.floor((s.x+s.z)/47)&1)?1:-1
     if(s.clase>1&&j>10)k*=-1
     if(ambos&&Math.round((j-10)/paso)%2)k*=-1
     buscar:for(const lado of ambos?[k]:[k,-k]){
       const nx=-s.v*lado,nz=s.u*lado,x=s.x+j*s.u+(s.r+.79)*nx,z=s.z+j*s.v+(s.r+.79)*nz
       // Adjacent road centerlines may be clipped away at a cell seam.
       if(Math.abs(x-256*Math.round(x/256))>125||Math.abs(z+115-256*Math.round((z+115)/256))>125)continue
       // El frente de la T1 no tiene postes ni red aérea.
       if(frenteT1(x,z))continue
       if(!limites.some(q=>cerca(q,x-.79*nx,z-.79*nz,.21)))continue
       // Ante el hotel de la transversal 21, Parque 96 y Loft, dejar el
       // acceso libre y probar el costado opuesto de la calzada.
       if((x+616.6754)**2+(z+712.5366)**2<.48||(x+554.0155)**2+(z+488.1359)**2<.48||(x+458.82)**2+(z+656.22)**2<.48)continue
       const buscarOtra=reservado(x,z),acceso=!pasoLibre(x,z,.32)
       const opciones=acceso?[2.35,4.16,-2.35,-4.16,6,-6]:buscarOtra?[2.35,-2.35,0]:[0,1.7,-1.7,3.4,-3.4,5.1,-5.1]
       for(const d of opciones){
        if((acceso||!buscarOtra&&d)&&(j+d<.24||j+d>s.l-.24||!limites.some(q=>cerca(q,x+d*s.u-.79*nx,z+d*s.v-.79*nz,.24))))continue
        const m=buscarOtra&&!d?2.56:0,X=x+d*s.u+m*nx,Z=z+d*s.v+m*nz
        if(!libre(X,Z)||puestos.some(p=>(p[0]-X)**2+(p[1]-Z)**2<91))continue
        colocar(X,Z,nx,nz,0,s);break buscar
       }
     }
   }
 }
 if(nivel<2)return
 // Red aérea: cada poste de concreto se une con el siguiente del mismo
 // costado y la misma vía, si el vano no atraviesa ningún predio.
 const enPredio=(x,z)=>edificios.some(q=>x>=q.a&&x<=q.d&&z>=q.c&&z<=q.e&&dentro(q.p,x,z))
 const hilos=[[.3,.009,0x3d3f3e],[.3,.009,0x3d3f3e],[.3,.009,0x3d3f3e],[.5,.012,0x262828],
  [.56,.012,0x262828],[.8,.017,0x1c1d1d],[.92,.014,0x202121],[1.06,.02,0x191a1a]]
 lote=0
 for(const [x,z,nx,nz,nombre,A] of redes){
  if(lote++===6){yield;lote=1}
  // En los barrios con receta, del poste salen las acometidas en abanico hasta las casas.
  if(conAcometidas(x,z)){
   for(let k=0;k<9;k++){
    const lado=k<5?1:-1,s=[-9,-5.5,2.5,6,10.5,-7,-1.5,4,9][k]+((x*7+z*3+k*5)%3),ax=x+nz*s,az=z-nx*s
    // Buscar la fachada de ese lado de la calle; si hay un lote vacío, no hay cable.
    let d=0;for(let t=1;t<17&&!d;t+=.4)if(enPredio(ax-lado*nx*t,az-lado*nz*t))d=t-.35
    if(!d||d>16)continue
    const B=[ax-lado*nx*d,0,az-lado*nz*d];B[1]=2.5+((k*37+Math.abs(x|0))%5)*.07
    cable(b,[x,7.4+k*.09,z],B,.35+.12*(k%3),.012,0x1e1f20)
   }
  }
  let siguiente=null,menor=48
  for(const q of redes){
   const dx=q[0]-x,dz=q[1]-z,s=dx*nz-dz*nx
   if(q[4]!==nombre||q[2]*nx+q[3]*nz<.8||s<12||s>menor||Math.abs(dx*nx+dz*nz)>3)continue
   menor=s;siguiente=q
  }
  if(!siguiente)continue
  // Tampoco cruza el frente de la T1, aunque sus dos postes queden afuera.
  let cruza=false
  for(let t=0;t<1.01&&!cruza;t+=.1)cruza=frenteT1(x+(siguiente[0]-x)*t,z+(siguiente[1]-z)*t)
  for(let t=.1;t<.95&&!cruza;t+=.12)cruza=enPredio(x+(siguiente[0]-x)*t,z+(siguiente[1]-z)*t)
  if(!cruza)for(let k=0;k<A.length;k++)cable(b,A[k],siguiente[5][k],...hilos[k])
 }
 // Señales sobre la losa del andén, a 0,3 m o más del sardinel, fuera de
 // cruces, vados, ciclorrutas y copas de árbol.
 const enSector=(x,z)=>Math.abs(x-256*Math.round(x/256))<=125&&Math.abs(z+115-256*Math.round((z+115)/256))<=125
 function* sobreAnden(x,z,u,v,r){
  if(!enSector(x,z)||vias.bajoTablero?.(x,z,1.7)||!libre(x,z,r,true))return 0
  return yield* medirAcera(x,z,u,v,.15,.25)
 }
 const nudos=new Map()
 for(const [cm,clase,nombre,linea] of vias)for(let i=0;i<linea.length;i++){
  const [x,z]=linea[i],clave=Math.round(x*2)*1e5+Math.round(z*2)
  let n=nudos.get(clave)
  if(!n)nudos.set(clave,n={x,z,brazos:[]})
  for(const q of [linea[i-1],linea[i+1]]){
   const l=q?Math.hypot(q[0]-x,q[1]-z):0
   if(l>.5)n.brazos.push({u:(q[0]-x)/l,v:(q[1]-z)/l,l,r:cm*.01,clase,nombre})
  }
 }
 // Los ejes simplificados casi nunca comparten vértice en los cruces. Un
 // extremo libre sobre otra vía forma una T; dos tramos que se cortan, una X.
 const brazosDe=(s,t)=>[{u:s.u,v:s.v,l:s.l-t,r:s.r,clase:s.clase,nombre:s.nombre},
  {u:-s.u,v:-s.v,l:t,r:s.r,clase:s.clase,nombre:s.nombre}].filter(a=>a.l>.5)
 for(const n of nudos.values()){
  if(n.brazos.length!==1)continue
  for(const s of calles){
   const t=(n.x-s.x)*s.u+(n.z-s.z)*s.v
   if(s.nombre!==n.brazos[0].nombre&&t>-.5&&t<s.l+.5&&cerca(s,n.x,n.z,1.5))n.brazos.push(...brazosDe(s,t))
  }
 }
 for(let i=0;i<calles.length;i++)for(let j=i+1;j<calles.length;j++){
  const s=calles[i],q=calles[j],det=s.u*q.v-s.v*q.u
  if(s.nombre===q.nombre||Math.abs(det)<.3)continue
  const dx=q.x-s.x,dz=q.z-s.z,t=(dx*q.v-dz*q.u)/det,w=(dx*s.v-dz*s.u)/det
  if(t<.5||t>s.l-.5||w<.5||w>q.l-.5)continue
  nudos.set('x'+i+'_'+j,{x:s.x+t*s.u,z:s.z+t*s.v,brazos:[...brazosDe(s,t),...brazosDe(q,w)]})
 }
 // PARE en las bocas de la vía menor de cada cruce sin semáforo. Se omiten
 // los nodos de OSM y los cruces que regula movilidad.js (clase 2 o más).
 const carrera=/^(Avenida )?(Carrera|Transversal)/,calle=/^(Avenida )?(Calle|Diagonal)/
 for(const {x,z,brazos} of nudos.values()){
  if(brazos.length<2||new Set(brazos.map(a=>a.nombre)).size<2||!enSector(x,z))continue
  if(x>-123&&x<133&&z>-258&&z<24)continue
  yield
  const mayor=Math.max(...brazos.map(a=>a.clase))
  const regulado=mayor>=2&&brazos.filter(a=>a.clase>=1).length>=3&&haySemaforo(x,z)||
   nodos.some(([t,X,Z])=>t===1&&(X-x)**2+(Z-z)**2<625&&!sobraSemaforo(X,Z))
  // En una T la vía que termina cede el paso; en una X, la de menor clase
  // y, entre iguales, la calle frente a la carrera.
  const sigue=a=>brazos.some(c=>c!==a&&c.nombre===a.nombre&&a.u*c.u+a.v*c.v<-.8)
  const menor=Math.min(...brazos.map(a=>a.clase)),te=brazos.some(sigue)&&brazos.some(a=>!sigue(a))
  if(!regulado&&brazos.length>2)for(const a of brazos){
   const cede=a.clase<mayor||a.clase===menor&&(te?!sigue(a):calle.test(a.nombre)&&brazos.some(c=>carrera.test(c.nombre)))
   if(a.l<9||!cede)continue
   const ancho=Math.max(...brazos.filter(c=>c.nombre!==a.nombre).map(c=>c.r))
   pare:for(const e of [2.4,4,5.8,7.5])for(const o of [.55,.9,1.3]){
    const X=x+a.u*(ancho+e)+a.v*(a.r+o),Z=z+a.v*(ancho+e)-a.u*(a.r+o)
    const y=yield* sobreAnden(X,Z,a.u,a.v,.22)
    if(!y)continue
    senalVial(b,X,y,Z,a.u,a.v,tableroVia.pare,dorsoOcho,nivel)
    puestos.push([X,Z]);break pare
   }
  }
  // SI-26 en una esquina, una placa paralela a cada vía: primero la
  // esquina interior y luego más atrás de la cebra.
  placa:for(const [p,o,k] of [[1.2,1.2,1],[3.5,.8,1],[.8,3.5,1],[5,.8,1],[3.5,.8,-1],[5,.8,-1]])for(const a of brazos)for(const c of brazos){
   if(!a.nombre||!c.nombre||a.nombre===c.nombre||Math.abs(a.u*c.v-a.v*c.u)<.55)continue
   const X=x+a.u*(c.r+p)+k*c.u*(a.r+o),Z=z+a.v*(c.r+p)+k*c.v*(a.r+o)
   const y=yield* sobreAnden(X,Z,a.u,a.v,.25)
   if(!y)continue
   placaCalle(b,X,y,Z,a,c,nivel)
   puestos.push([X,Z]);break placa
  }
 }
 // Velocidad máxima y prohibido parquear al comienzo de los tramos largos,
 // a la derecha de cada sentido.
 for(const s of calles){
  if(s.l<48||!s.nombre)continue
  yield
  const semilla=Math.abs(Math.round(s.x*5.3+s.z*2.9))
  for(const k of [1,-1]){
   const tipo=(semilla+(k>0?0:1))%(s.clase>0?3:4)
   const ficha=tipo===0?(s.clase>0?tableroVia.v50:tableroVia.v30):tipo===1&&s.clase>0?tableroVia.parquear:null
   if(!ficha)continue
   const t=k>0?17:s.l-17
   tramo:for(const d of [0,3,-3,6])for(const o of [.55,.9,1.3]){
    const X=s.x+s.u*(t+d)-k*s.v*(s.r+o),Z=s.z+s.v*(t+d)+k*s.u*(s.r+o)
    const y=yield* sobreAnden(X,Z,s.u,s.v,.22)
    if(!y)continue
    senalVial(b,X,y,Z,-k*s.u,-k*s.v,ficha,dorsoCirculo,nivel)
    puestos.push([X,Z]);break tramo
   }
  }
 }
 // Bolardos M-60 de concreto a lado y lado de cada cebra, sobre la losa
 // alta del andén y no en la rampa.
 for(const [a,d,u,v,w] of cruces){
  if(!enSector(a,d)||a>-123&&a<133&&d>-258&&d<24)continue
  yield
  for(const e of [-1,1])for(const f of [-1,1]){
   const X=a-e*(w+.55)*v+f*1.75*u,Z=d+e*(w+.55)*u+f*1.75*v
   if(vias.sinAnden?.(X,Z)||vias.invasionTM?.(X,Z,.2)||vias.bajoTablero?.(X,Z,1.7)||calles.some(s=>cerca(s,X,Z,s.r+.2))||enPredio(X,Z)||!pasoLibre(X,Z,.15))continue
   if(arboles.some(p=>(X-p[0])**2+(Z-p[1])**2<.5)||puestos.some(p=>(X-p[0])**2+(Z-p[1])**2<1.2))continue
   const y=yield* medirAcera(X,Z,u,v,.13,.13)
   if(!y)continue
   b.rod('solid',0x9b978c,[X,y-.05,Z],[X,y+.6,Z],.12,.11,6)
   b.rod('solid',0x5b6163,[X,y+.47,Z],[X,y+.53,Z],.117,.117,6)
   b.rod('solid',0xa6a296,[X,y+.6,Z],[X,y+.66,Z],.11,.05,6)
   puestos.push([X,Z])
  }
 }
 // Caneca doble M-121 junto a uno de cada dos postes metálicos.
 for(const [x,z,nx,nz] of metalicos){
  if(Math.abs(Math.round(x*2.3+z*4.1))%2)continue
  yield
  const u=nz,v=-nx
  caneca:for(const d of [4.5,-4.5,7,-7])for(const o of [0,.4]){
   const X=x+u*d+nx*o,Z=z+v*d+nz*o
   if(!enSector(X,Z)||vias.sinCaneca?.(X,Z)||vias.bajoTablero?.(X,Z,1.7)||![-.55,0,.55].every(a=>libre(X+u*a,Z+v*a,.28)))continue
   if(puestos.some(p=>(p[0]-X)**2+(p[1]-Z)**2<5))continue
   const y=yield* medirAcera(X,Z,u,v,.55,.25)
   if(!y)continue
   canecaDoble(b,X,y,Z,u,v,nivel)
   puestos.push([X,Z]);break caneca
  }
 }
 // El equipamiento utiliza tramos rectos de acera verificados, sin
 // desplazar los árboles existentes ni interferir con los vados.
 for(const s of calles){
  if(s.l<17||!s.nombre||!ambiente(s.nombre,s.x+s.u*s.l/2,s.z+s.v*s.l/2))continue
  for(let t=8;t<s.l-5;t+=24){
   const estilo=ambiente(s.nombre,s.x+s.u*t,s.z+s.v*t)
   if(!estilo)continue
   for(const lado of [-1,1]){
    const nx=-s.v*lado,nz=s.u*lado
    const x=s.x+t*s.u+(s.r+.75)*nx,z=s.z+t*s.v+(s.r+.75)*nz
    if(Math.abs(x-256*Math.round(x/256))>125||Math.abs(z+115-256*Math.round((z+115)/256))>125)continue
    if(!limites.some(q=>cerca(q,x-.75*nx,z-.75*nz,.16)&&Math.abs(q.u*s.u+q.v*s.v)>.98))continue
    if(![-.84,0,.84].every(a=>libre(x+s.u*a,z+s.v*a,.36)))continue
    if(puestos.some(p=>(p[0]-x)**2+(p[1]-z)**2<23))continue
    const y=yield* medirAcera(x,z,s.u,s.v,.66,.24)
    if(!y)continue
    amoblar(b,estilo,x,z,nx,nz,y-.014,s.nombre)
    puestos.push([x,z])
   }
  }
  yield
 }
 // En calles con perfil, buscar lugares despejados sobre la misma acera.
 // Los cruces y entradas figuran en libre(), igual que para los paraderos.
 for(const s of calles){
  if(s.l<12||s.r<2.65)continue
  const {u,v}=s
  for(let t=6;t<s.l-4;t+=17){
   if(t>6)yield
   const a=s.x+t*u,d=s.z+t*v,estilo=entornoNorteVia(s.nombre,a,d)
   if(!estilo)continue
   for(const lado of [-1,1]){
    const nx=-v*lado,nz=u*lado,x=a+(s.r+.69)*nx,z=d+(s.r+.69)*nz
    if(Math.abs(x-256*Math.round(x/256))>124||Math.abs(z+115-256*Math.round((z+115)/256))>124)continue
    if(!limites.some(q=>cerca(q,x-.69*nx,z-.69*nz,.16)))continue
    if(![-.95,0,.95].every(k=>libre(x+u*k,z+v*k,.37)))continue
    if(puestos.some(([X,Z])=>(X-x)**2+(Z-z)**2<23))continue
    const semilla=Math.abs(Math.round(x*1.7+z*2.3))
    const caja=(c,p,y,o,w,h,l)=>b.box('solid',c,x+p*u+o*nx,y,z+p*v+o*nz,w,h,l,Math.atan2(v,u))
    if(estilo==='jardin'||estilo==='residencial'||x>1180&&z>150){
     // Sardinel de jardinera, alero de remate, tierra y seto podado.
     caja(0x86503c,0,.444,0,1.93,.36,.57)
     caja(0xbfae98,0,.648,0,1.98,.061,.61)
     caja(0x48372d,0,.683,0,1.82,.044,.48)
     for(let k=-2;k<=2;k++){
      const h=.26+.045*((semilla+k)%4)
      caja(k%2?0x496035:0x3d522e,k*.367,.68+h/2,0,.396,h,.47)
     }
    }else if(semilla%4===0){
     colocar(x,z,nx,nz,3)
     continue
    }else if(semilla%4===1){
     // Cicloparqueadero de dos arcos en U con anclajes visibles.
     for(const k of [-.45,.45]){
      for(const e of [-.32,.32]){
       caja(0x363a39,k+e,.325,0,.14,.068,.14)
       caja(0x696f70,k+e,.735,0,.057,.84,.057)
      }
      caja(0x727878,k,1.14,0,.697,.059,.06)
     }
    }else if(estilo==='comercio'){
     for(const k of [-.82,.82]){
      caja(0x303539,k,.628,0,.134,.69,.134)
      caja(0xeab548,k,.894,0,.143,.064,.143)
      caja(0x535a5d,k,.337,0,.203,.095,.203)
     }
    }else{
     caja(0x364446,0,.68,0,.46,.76,.39)
     caja(0x242925,0,1.06,0,.486,.07,.426)
     caja(0xa8b3ac,0,1.24,0,.518,.055,.458)
     for(const e of [-.216,.216])caja(0x4e5654,e,1.12,0,.043,.24,.312)
     for(let j=-2;j<=2;j++)caja(0x65706b,.077*j,.69,-.20,.033,.55,.025)
    }
    puestos.push([x,z])
   }
  }
  yield
 }
 const parques=zonas.filter(([tipo])=>tipo===1)
 if(parques.length)for(const s of segmentos(zonas.filter(([k])=>k===6||k===8).map(([,p])=>[0,0,'',p]))){
   if(s.l<14)continue
   for(let t=8;t<s.l-5;t+=34){
     const x=s.x+t*s.u-s.v*2.22,z=s.z+t*s.v+s.u*2.22
     if(!parques.some(([,p])=>dentro(p,x,z))||!libre(x,z,1.33))continue
     if(!libre(x+s.u,z+s.v)||!libre(x-s.u,z-s.v))continue
     if(puestos.some(p=>(p[0]-x)**2+(p[1]-z)**2<64))continue
     colocar(x,z,-s.v,s.u,3)
   }
 }
 if(b.chunks?.grass&&arboles.length){
  yield
  yield* jardines(b,zonas,arboles,limites,calles,puestos)
 }
}

// En cinco manzanas entre la 95 y la 98, centrar los ejemplares
// sintéticos sobre pavimento libre. La misma semilla mantiene talla,
// silueta y color aunque la celda cambie de nivel o se vuelva a usar.
const arbolesAlineados=[
 [-637.8,-407.3,-637.7,-406.97],[-611.3,-501.8,-611.43,-502.2],
 [-654.2,-488,-654.3,-488.32],[-609.4,-513.7,-609.25,-513.22],
 [-659.6,-497.3,-659.48,-496.94],[-597.7,-621.5,-597.33,-621.62],
 [-715.5,-382.7,-715.43,-382.46],[-749.6,-371.9,-749.54,-371.71],
 [-733,-496,-732.52,-496.15],[-746.7,-538.8,-746.22,-538.95],
 // Separar los árboles de la franja de adoquines en la 93.
 [285.1,-144.5,285.1,-144],[364,-108.9,363.56,-108.9]
]
// Contención de la ladera junto a la carrera 1. Cada paño apoya en la
// pendiente del MDT y sigue el sardinel, dejando libre la franja peatonal.
function muroRosales(b,n){
 const ang=Math.atan2(109.6,25.1)
 for(let i=0;i<31;i++){
  const z=1480+2.05*i,x=1399.3+(z-1536)*25.1/109.6+2.55
  const caja=(c,y,w,h,d,o=0)=>b.box('solid',c,x-o*.975,y,z+o*.223,w,h,d,ang)
  const h=2.88+.17*Math.cos(i*.27)
  caja(i%2?0x868578:0x8d8d82,h/2-.27,2.13,h+.54,.48)
  caja(0xa39f91,h,2.14,.13,.61)
  const P=(a,y,o)=>[x+.223*a-.975*o,y,z+.975*a+.223*o]
  const rnd=azar(i+7034)
  for(let k=0;k<(n===2?6:2);k++){
   const a=(k+.18+rnd()*.53)*(n===2?.35:1.06)-1.04
   const l=.4+2.42*rnd(),r=.42+rnd()*.54
   const tono=[0x627f38,0x53732d,0x729046,0x486a2c][(i+k)%4]
   racimo(b,P,a,h+.27,.27,r,.49+rnd()*.57,.46,.2,.37,k%3,tono,0x344726,.16,h+1.4)
   if(n===2){
    // Racimos decrecientes sobre el muro dejan ver el concreto entre ellos.
    for(let j=0;j<3;j++){
     const f=(j+.5)/3
     racimo(b,P,a-.13+.26*rnd(),h+.16-l*f,.355+.1*rnd(),r*(.83-.5*f),.36+l*.18,.21,.15,rnd()-.5,k%3,tono,0x2f4822,.17,h+.9)
    }
   }
  }
 }
}
function* plantar(b,dato,nivel,id){
 if(!mats.follaje){atlas();yield}
 const lotes=nivel?frentes(dato[1]):null
 const arboles=dato[3],porTurno=nivel===2?4:8
 let carga=0
 for(let i=0;i<arboles.length;i++){
  const p=arboles[i]
  // Sexto valor: hileras densas de avenida que de lejos se aclaran (cali.js). 1 sale desde media distancia; 2, sólo de cerca.
  if(p[5]>nivel)continue
  // Corregir la posición antes de registrar las colisiones de la celda.
  if(p[0]===76.9&&p[1]===300.2)p[1]=298.55
  if(p[0]===82.2&&p[1]===300.9){p[0]=82.24;p[1]=298.45}
  let origen
  if(p[3]<3){
   origen=moverArbol.get(claveAnden(p[0],p[1]))
   if(origen){p[0]=origen[2];p[1]=origen[3]}
  }
  if(p[3]<3&&(p[0]<-596&&p[0]>-750&&p[1]<-370&&p[1]>-622||p[0]===285.1||p[1]===-108.9)){
   for(const a of arbolesAlineados){
    if(p[0]===a[0]&&p[1]===a[1]){p[0]=a[2];p[1]=a[3]}
    if(p[0]===a[2]&&p[1]===a[3]){origen=a;break}
   }
  }
  const peso=nivel===2&&p[2]>=17?2:1
  if(carga+peso>porTurno){yield;carga=0}
  arbol(b,p[0],p[1],p[2],p[3],nivel,dato[2],lotes,origen,p[4])
  carga+=peso
  if(carga>=porTurno){yield;carga=0}
 }
 if(nivel>0){
  if(!arboles.length||carga)yield
  if(id==='5_6'){muroRosales(b,nivel);yield}
  yield* equipar(b,dato,nivel,lotes)
 }
}

// El cargador de sectores consume los pasos según el tiempo disponible.
// Las llamadas inmediatas recorren la misma secuencia hasta completarla.
export function arborizacion(b,dato,nivel,diferir=false,id){
 // Un sexto valor marca los árboles que sólo se dibujan de cerca (carrera13.js).
 if(nivel<2&&dato[3].some(a=>a[5]))dato=Object.assign(dato.slice(),dato,{3:dato[3].filter(a=>!a[5])})
 const pasos=plantar(b,dato,nivel,id)
 if(diferir)return pasos
 while(!pasos.next().done){}
}


// Reutilizar el atlas de follaje de la ciudad en patios y setos modelados.
export function arbustoOnce(b,x,z,h,base=.25){
 if(!mats.follaje)atlas()
 const rnd=azar(Math.round(73*x+903*z))
 especial(b,x,z,h,8,2,rnd,(a,y,c)=>[a,y+base,c],0,12)
}
