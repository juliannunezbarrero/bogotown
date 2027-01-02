import {obras} from './obrasDatos.js'
import {arbolesSinRampas} from './accesosViales.js'
import {arbolesFueraDeZonas} from './crucesZonas.js'
import {bloque,barra,cerca,formarCaja,metroActivo,puntoMetro,largoMetro} from './metro.js'
import {obstaculosObrasMetro,dibujarObrasMetro} from './metroObras.js'
const {cos,sin,min,max,floor,ceil}=Math
const sectores=new Map(),vecinas=new Map()
const ix=x=>floor((x+128)/256),iz=z=>floor((z+243)/256)
const guardar=(mapa,id,o)=>{
 if(!mapa.has(id))mapa.set(id,[])
 mapa.get(id).push(o)
}
// Excavaciones y obras viales sobre el trazado de la Línea 1 (a menos de 45 m del eje): son de la obra del metro y no están con la
// línea en operación. El eje se recorre cada 20 m y se afina cerca.
const ejeMetro=[];for(let s=0;s<=largoMetro;s+=20){const p=puntoMetro(s);ejeMetro.push([p.x,p.z])}
const cercaDelEje=(x,z,r)=>ejeMetro.some(([X,Z])=>Math.abs(X-x)<r+20&&Math.abs(Z-z)<r+20&&Math.hypot(X-x,Z-z)<r+10)
for(const o of obras){
 const {x,z,largo,ancho,a}=o
 o.metro=(o.tipo==='excavacion'||o.tipo==='vial')&&cercaDelEje(x,z,45)
 o.c=cos(a);o.s=sin(a)
 o.ring=formarCaja(x,z,largo,ancho,a)
 // Un único dueño de malla y colisión. Para los árboles consultar también
 // las obras de sectores vecinos cuyo perímetro cruza el borde del sector.
 guardar(sectores,ix(x)+'_'+iz(z),o)
 const X=o.ring.map(p=>p[0]),Z=o.ring.map(p=>p[1])
 for(let i=ix(min(...X));i<=ix(max(...X));i++)
 for(let j=iz(min(...Z));j<=iz(max(...Z));j++)guardar(vecinas,i+'_'+j,o)
}
export const obrasEnSector=id=>{const l=sectores.get(id)||[];return metroActivo()?l.filter(o=>!o.metro):l}
// Celdas con obras del metro: se rehacen al cambiar el modo de la Línea 1 (juego.js).
export const celdasObrasDelMetro=[...new Set(obras.filter(o=>o.metro).map(o=>ix(o.x)+'_'+iz(o.z)))]
export function obstaculosObras(id,poligono){
 obstaculosObrasMetro(id,poligono)
 return obrasEnSector(id).map(o=>poligono(o.ring))
}
export function arbolesSinObras(id,arboles){
 arboles=arbolesFueraDeZonas(id,arbolesSinRampas(id,arboles))
 const ss=metroActivo()?vecinas.get(id)?.filter(o=>!o.metro):vecinas.get(id)
 return !ss?arboles:arboles.filter(([x,z])=>!ss.some(o=>
  Math.abs((x-o.x)*o.c+(z-o.z)*o.s)<=o.largo*.5&&Math.abs((z-o.z)*o.c-(x-o.x)*o.s)<=o.ancho*.5))
}

const naranja='#e86323',blanco='#e9e3d3',acero='#434b50',amarillo='#e8ab21',hormigon='#b2aca0'
function* frente(b,o,n,altura){
 const {x,z,a,c,s,largo:L,ancho:W,tipo}=o
 const p=(u,v,h)=>[x+c*u-s*v,h,z+s*u+c*v]
 const local={face(m,r,color,uv){b.face(m,r.map(([X,Y,Z])=>[X,Y-altura(X,Z),Z]),color,uv)}}
 // Los andenes siguen el terreno. Las losas y la maquinaria conservan la horizontal.
 const y=altura(x,z)
 function caja(color,u,v,h,l,w,d,base=y,m='solid'){
  const [X,,Z]=p(u,v,0)
  bloque(local,m,color,X,base+h+d*.5,Z,l,d,w,a)
 }
 const lineal=tipo==='vial'||tipo==='redes'
 const tierra=lineal?'#806551':o.id%2?'#86694b':'#967a5c'
 const tramos=ceil(L/(n?5:12)),paso=L/tramos
 for(let k=0;k<tramos;k++){
  const u=paso*(k+.5)-L*.5
  // Relleno de tierra y bandas del cierre temporal.
  const [X,,Z]=p(u,0,0)
  bloque(b,'cement',tierra,X,.095,Z,paso,.14,W-.17,a)
  if(lineal){
   for(const signo of [-1,1]){
    const [A,,B]=p(u,signo*(W*.5-.24),0)
    bloque(b,'solid',k%2?naranja:blanco,A,.49,B,paso-.12,.67,.36,a)
    if(n===2){
     bloque(b,'solid',k%2?blanco:naranja,A,.65,B,paso-.28,.101,.372,a)
     bloque(b,'solid',naranja,A,1.09,B,.105,.61,.105,a)
     bloque(b,'solid',blanco,A,1.23,B,.111,.1,.111,a)
    }
   }
   if(tipo==='redes'){
    bloque(b,'solid','#3b3029',X,.184,Z,paso,.04,1.94,a)
    // Secciones prefabricadas de cajón de concreto. Boca abierta visible.
    for(const v of [-.77,.77]){
     const [A,,B]=p(u,v,0)
     bloque(b,'cement',hormigon,A,.66,B,paso-.14,.95,.17,a)
    }
    if(k%4<2)bloque(b,'cement',hormigon,X,1.21,Z,paso-.14,.16,1.74,a)
   }
  }
  if(k%12===11)yield
 }
 if(lineal){
  for(const signo of [-1,1]){
   const [A,,B]=p(signo*(L*.5-.29),0,0)
   bloque(b,'solid',naranja,A,.54,B,.4,.8,W-.22,a)
   if(n)bloque(b,'solid',blanco,A,.62,B,.42,.19,W-.25,a)
  }
  return
 }
 cerca(local,formarCaja(x,z,L-.23,W-.23,a),altura,n,true)
 yield
 const pisos=tipo==='edificio'?2+o.id%4:0
 if(pisos){
  const ancho=W*.59,largo=L*.62
  const cols=ceil(largo/7)
  for(let k=0;k<=cols;k++)for(const lado of [-1,1]){
   const u=(k/cols-.5)*largo,v=lado*ancho*.45
   caja(hormigon,u,v,-.65,.43,.43,3.16*pisos+1.35,y,'cement')
   if(n===2)for(const d of [-.14,.14])caja('#804b32',u+d,v,3.16*pisos+.68,.032,.034,.68)
  }
  for(let i=1;i<=pisos;i++){
   caja(hormigon,0,0,3.16*i-.3,largo+.57,ancho,.3,y,'cement')
   if(n)for(const lado of [-1,1])caja(naranja,0,lado*ancho*.49,3.16*i+.67,largo,.075,.09)
  }
  caja('#938b7d',-.13*L,0,0,min(4,L*.28),min(6,W*.3),3.16*pisos+1,y,'cement')
 }else{
  caja('#66503a',0,0,.16,L*.61,W*.53,.09)
  for(const v of [-W*.285,W*.285])caja(hormigon,0,v,-.34,L*.66,.34,1.29,y,'cement')
 }
 yield
 if(W>=10&&L>=14&&n){
  // Excavadora de orugas, cabina y dos tramos articulados.
  const u=-L*.23,v=W*.355,[X,,Z]=p(u,v,0),h=altura(X,Z)+.16
  for(const lado of [-1,1])caja('#34383a',u,v+lado*.8,0,3.8,.49,.59,h)
  caja(amarillo,u-.46,v,.59,2.95,2.16,.99,h)
  caja(acero,u,v-.49,1.58,1.52,1.01,1.25,h)
  caja(amarillo,u,v-.49,2.83,1.63,1.12,.12,h)
  const q=(i,j)=>p(u+i,v+.33,h+j)
  barra(local,amarillo,q(.47,1.22),q(2.5,4.3),.21)
  barra(local,amarillo,q(2.5,4.3),q(4.2,3.6),.21)
  barra(local,amarillo,q(4.2,3.6),q(4.78,.73),.16)
  barra(local,acero,q(.95,.9),q(2.6,3.99),.067)
  caja(acero,u+4.53,v+.33,.1,1.1,1.24,.78,h)
 }
 if(L<29||W<18)return
 const H=17+pisos*3.16+o.id%6,u=L*.217,v=-W*.39
 const q=(i,j,k=0)=>p(u+i,v+k,y+j)
 const izq=-min(38,L*.61),der=min(7,L*.23)
 caja(hormigon,u,v,-.6,3.15,3.05,1.64)
 if(n){
  for(const lado of [-.71,.71])for(const d of [-.71,.71])
   barra(local,amarillo,q(d,.8,lado),q(d,H,lado),.095)
  const m=ceil(H/2)
  for(let j=0;j<m;j++)for(const k of [-.71,.71]){
   const d=j%2?.71:-.71
   barra(local,amarillo,q(d,j*H/m,k),q(-d,(j+1)*H/m,k),.055)
   barra(local,amarillo,q(k,j*H/m,d),q(k,(j+1)*H/m,-d),.055)
  }
 }else caja(amarillo,u,v,1,1.52,1.52,H-1)
 yield
 for(const h of [H,H+1.18])barra(local,amarillo,q(izq,h),q(der,h),.14)
 if(n){
  const m=ceil((der-izq)/1.5)
  for(let j=0;j<m;j++)barra(local,amarillo,q(izq+(der-izq)*j/m,H+j%2*1.18),q(izq+(der-izq)*(j+1)/m,H+(1-j%2)*1.18),.072)
  barra(local,acero,q(izq*.83,H+1.2),q(0,H+5.35),.039)
  barra(local,acero,q(der,H+1.2),q(0,H+5.35),.039)
  barra(local,acero,q(izq*.76,H),q(izq*.76,H-9),.031)
  caja(naranja,u+izq*.76,v,H-9.5,.51,.38,.6)
 }
 caja(amarillo,u,v,H+1,.26,.26,4.4)
 caja('#495c60',u-1.18,v,H-1.62,1.46,1.46,1.68)
 caja('#929087',u+der-1.32,v,H-1.4,2.42,1.54,1.48)
}
export function* dibujarObras(b,id,n,altura){
 yield* dibujarObrasMetro(b,id,n,altura)
 for(const o of obrasEnSector(id)){
  yield* frente(b,o,n,altura)
  yield
 }
}
