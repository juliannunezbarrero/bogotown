// Avenida Boyacá entre las calles 183 y 201. Las calzadas, la ciclorruta, los andenes y los árboles van en las celdas
// (source/boyacaNorte/vias.py); aquí queda lo que las celdas no saben decir: pasto en el separador y entre el bordillo y
// la ciclorruta, los cabezales por donde el Vallado Los Búhos cruza bajo la vía y las barreras de la Carrera 77, sin abrir.
import {ejes,recientes,vallados,bocas,barreras} from './boyacaNorteDatos.js'
const {hypot,min,max,cos,sin}=Math
export const celdasBoyacaNorte=['-21_-34','-21_-35','-22_-34','-22_-35','-22_-36','-22_-38','-23_-34','-23_-35','-23_-36','-23_-37','-23_-38']
const enCelda=(id,x,z)=>Math.round(x/256)+'_'+Math.floor((z+243)/256)===id
function junto(lista,x,z,margen){
 for(const [w,r] of lista)for(let k=2;k<r.length;k+=2){
  const a=r[k-2],b=r[k-1],u=r[k]-a,v=r[k+1]-b,m=w+margen
  if(x<min(a,r[k])-m||x>max(a,r[k])+m||z<min(b,r[k+1])-m||z>max(b,r[k+1])+m)continue
  const t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)))
  if(hypot(x-a-t*u,z-b-t*v)<m)return true
 }
 return false
}
// Lo pregunta ciudad.js en el centro de cada losa del borde, a 1,1 m del bordillo.
export const separadorVerde=(x,z)=>junto(ejes,x,z,1.6)
// Calzada y ciclorruta acabadas de pavimentar: asfalto parejo, sin grietas ni parches (suelos.js).
export const viaNueva=(x,z)=>junto(ejes,x,z,5.2)||junto(recientes,x,z,1)
// Con la vía la celda pasa de tres calles y ciudad.js la tomaría por barrio, con piso de concreto: sigue siendo potrero.
export const pradoBase=id=>id==='-23_-36'?()=>true:null
const cemento=0x8e8b82
// Cabezal de concreto con aletas: el agua, y la fauna pequeña, pasan por debajo de la calzada.
function cabezal(b,x,z,a,n){
 const u=cos(a),v=sin(a),P=(s,y,o)=>[x+u*(o+.5)-v*s,y,z+v*(o+.5)+u*s]
 const caja=(s,y,o,w,h,d,c=cemento)=>b.box('solid',c,...P(s,y,o),w,h,d,a+Math.PI/2)
 caja(0,.68,0,3.6,.2,.3);caja(-1.5,.32,0,.6,.64,.3);caja(1.5,.32,0,.6,.64,.3)
 b.face('solid',[P(1.2,.16,.02),P(-1.2,.16,.02),P(-1.2,.6,.02),P(1.2,.6,.02)],0x15181a)
 b.face('solid',[P(-1.2,.16,.02),P(1.2,.16,.02),P(1.2,.6,.02),P(-1.2,.6,.02)],0x15181a)
 if(n===2)for(const s of [-1,1])b.box('solid',cemento,...P(s*2.1,.2,.7),.2,.5,1.6,a+Math.PI/2+s*.5)
}
// Barrera de concreto a franjas, como las que cerraban la vía en la 183 (panorama de noviembre de 2025).
const barrera=(x,z,a)=>[-2.7,-.9,.9,2.7].map(s=>[x-sin(a)*s,z+cos(a)*s,a])
function maletin(b,x,z,a){
 const u=-sin(a),v=cos(a),P=(s,y,o)=>[x+u*s+v*o,y,z+v*s-u*o],perfil=[[.3,.15],[.3,.24],[.1,.5],[.08,.95]]
 for(let k=0;k<4;k++){
  const s=-.85+k*.425,e=s+.425,c=k%2?0x2b2c2c:0xd9a52a
  for(const o of [-1,1]){
   for(let i=1;i<4;i++){const [w,y]=perfil[i-1],[W,Y]=perfil[i],q=[P(s,y,o*w),P(e,y,o*w),P(e,Y,o*W),P(s,Y,o*W)];b.face('solid',o>0?q.reverse():q,c)}
  }
  b.face('solid',[P(s,.95,-.08),P(e,.95,-.08),P(e,.95,.08),P(s,.95,.08)],c)
 }
 for(const s of [-.85,.85]){const q=[P(s,.15,.3),P(s,.95,.08),P(s,.95,-.08),P(s,.15,-.3)];b.face('solid',s>0?q:q.reverse(),0x8f8b80)}
}
// Vallado: agua oscura y angosta entre dos orillas de pasto que la dejan hundida.
const PERFIL=[[-2.6,.1],[-1.35,.46],[-.6,.15],[.6,.15],[1.35,.46],[2.6,.1]]
export function vallado(b,r,id){
 for(let k=2;k<r.length;k+=2){
  const a=r[k-2],c=r[k-1],l=hypot(r[k]-a,r[k+1]-c),u=(r[k]-a)/l,v=(r[k+1]-c)/l,m=Math.ceil(l/9)
  for(let i=0;i<m;i++){
   const s=l*i/m,e=l*(i+1)/m;if(!enCelda(id,a+u*(s+e)/2,c+v*(s+e)/2))continue
   const P=(t,[o,y])=>[a+u*t-v*o,y,c+v*t+u*o]
   for(let q=1;q<PERFIL.length;q++){const A=PERFIL[q-1],B=PERFIL[q];b.face(q===3?'solid':'grass',[P(s,B),P(e,B),P(e,A),P(s,A)],q===3?0x2f3a30:0x7fae74)}
  }
 }
}
export function dibujar(b,t,n){
 if(!n)return
 for(const r of vallados)vallado(b,r,t.id)
 for(const [x,z,a] of bocas)if(enCelda(t.id,x,z))cabezal(b,x,z,a,n)
 for(const [x,z,a] of barreras)if(enCelda(t.id,x,z))for(const q of barrera(x,z,a))maletin(b,...q)
}
export function murosInstitucionales(id,rect){
 for(const [x,z,a] of bocas)if(enCelda(id,x,z))rect(x+.5*cos(a),z+.5*sin(a),3.6,.3,a+Math.PI/2,0,false)
 for(const [x,z,a] of barreras)if(enCelda(id,x,z))for(const q of barrera(x,z,a))rect(q[0],q[1],1.7,.6,a+Math.PI/2,0,false)
}
