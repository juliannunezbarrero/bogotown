// Río Callejas. La misma sección delimita agua, taludes, corte y colisión.
import {secciones,canal127} from './canal127Datos.js'
import {cortarFranja} from './recortes.js'

const {min,max,abs,hypot,floor,atan2}=Math
const tramos=new Map()
const P=([x,z,nx,nz],w,h)=>[x+w*nx,h,z+w*nz]
for(const filas of Object.values(secciones))for(const {perfiles} of filas){
 for(let k=1;k<perfiles.length;k++){
  const a=perfiles[k-1],b=perfiles[k]
  const l=hypot(b[0]-a[0],b[1]-a[1])
  const tramo={a,b,l,u:(b[0]-a[0])/l,v:(b[1]-a[1])/l}
  for(let i=floor((min(a[0],b[0])+110)/256);i<=floor((max(a[0],b[0])+146)/256);i++)
  for(let j=floor((min(a[1],b[1])+225)/256);j<=floor((max(a[1],b[1])+261)/256);j++){
   const id=i+'_'+j
   if(!tramos.has(id))tramos.set(id,[])
   tramos.get(id).push(tramo)
  }
 }
}

export function sustituyeAgua127(id,r){
 return canal127[id]?.some(t=>t.origen==='agua_json_recortada'&&t.puntos.length===r.length&&
   t.puntos.every(([x,z],i)=>r[i][0]===x&&r[i][1]===z))
}
// El lado positivo del bordillo apunta hacia el andén. Mantener la acera
// exterior, los vados y los pasos transversales, incluso en el separador.
export function interior127(id,x,z,u,v){
 for(const t of tramos.get(id)??[]){
  const dx=x-t.a[0],dz=z-t.a[1]
  if(abs(dx)>24||abs(dz)>24||abs(t.u*u+t.v*v)<.86)continue
  const s=dx*t.u+dz*t.v
  if(s<-.6||s>t.l+.6||dx*v-dz*u<=0)continue
  const w=dz*t.u-dx*t.v,k=w<0?4:5
  if(abs(w)<=t.a[k]+(t.b[k]-t.a[k])*s/t.l+1.35)return true
 }
 return false
}

export function murosInstitucionales(id,rect){
 for(const {perfiles} of secciones[id]??[])for(let k=1;k<perfiles.length;k++){
  const [x,z]=perfiles[k-1],[a,b]=perfiles[k]
  rect((x+a)/2,(z+b)/2,hypot(a-x,b-z)+.03,6.6,atan2(b-z,a-x))
 }
}

export function* dibujar(b,t,n,d,altura,T,mats){
 for(const {inicio,fin,perfiles,fase:origen} of secciones[t.id]??[]){
  // La distancia recorre todo el tramo abierto, también entre sectores.
  let fase=origen
  for(let k=1;k<perfiles.length;k++){
   const a=perfiles[k-1],c=perfiles[k],l=hypot(c[0]-a[0],c[1]-a[1])
   const ancho=1.62
   b.face(mats.corriente?'corriente':'solid',[P(a,ancho,-1.49),P(c,ancho,-1.49),P(c,-ancho,-1.49),P(a,-ancho,-1.49)],
     mats.corriente?0xffffff:0x466766,[fase,1,fase+l,1,fase+l,-1,fase,-1])
   // El material de corriente es translúcido. Ocultar el cielo bajo el cauce.
   b.face('solid',[P(a,ancho,-1.53),P(c,ancho,-1.53),P(c,-ancho,-1.53),P(a,-ancho,-1.53)],0x26392e)
   fase+=l
   for(const r of [-1,1]){
    const j=r>0?5:4
    function banda(m,color,w,y,W,Y,finA=W,finC=W){
     const q=[P(a,r*finA,Y),P(c,r*finC,Y),P(c,r*w,y),P(a,r*w,y)]
     if(r<0)q.reverse()
     b.face(m,q,color,q.flatMap(([x,,z])=>[x/4,z/4]))
    }
    banda('solid',0x58635b,1.54,-1.56,1.87,-1.22)
    banda('cement',0xbebdb6,1.87,-1.22,3.36,.18)
    banda('solid',0x77786e,3.36,.18,3.36,.32)
    banda('solid',0xb0ab99,3.36,.32,3.93,.32)
    banda('solid',0x7c796d,3.93,.32,3.93,.08)
    banda('grass',0x99c67c,3.85,.24,0,.235,a[j],c[j])
    if(n===2&&l>1){
     const q=[P(a,r*3.36,.19),P(a,r*1.87,-1.21),P(c,r*1.87,-1.21),P(c,r*3.36,.19)]
     for(let h=2;h<4;h++)q[h]=q[h].map((x,i)=>x*.035/l+q[3-h][i]*(1-.035/l))
     b.face('solid',r>0?q:q.reverse(),0x63675f)
    }
   }
   if(k%5===0)yield
  }
  for(const [p,cerrar,invertir] of [[perfiles[0],inicio,false],[perfiles.at(-1),fin,true]])if(cerrar){
   const q=[P(p,-3.9,.29),P(p,3.9,.29),P(p,3.9,-1.66),P(p,-3.9,-1.66)]
   b.face('solid',invertir?q.reverse():q,0x6c7068)
  }
 }
}

export const cortar127=cortarFranja(Object.fromEntries(tramos),()=>[3.61,3.61])
export const celdas127=[...tramos.keys()]
