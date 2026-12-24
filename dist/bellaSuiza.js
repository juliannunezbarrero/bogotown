// Bella Suiza, de la 127 a la 134 y de la Novena a la Transversal 5A: edificios de ladrillo con balcones, jardineras hondas o
// murete con reja, y sus tres parques arbolados. Las fichas salen de source/bellaSuiza/datos.py. Los edificios los levanta santaBarbara.js; las casas siguen con la receta del barrio.
// Sin materiales nuevos: el detalle va sólo en los frentes a la calle.
import {edificios,arboles,muebles,cercos,nuevos,tapados} from './bellaSuizaDatos.js'
import {edificio,frentes,principal,verdes} from './santaBarbara.js'
import {piezas} from './casasPiezas.js'
import {dibujarParques} from './parques.js'
const {atan2,cos,hypot,min,sin}=Math
export const celdasBellaSuiza=[...new Set([...Object.keys(edificios),...Object.keys(arboles),...Object.keys(muebles),...Object.keys(cercos)])]
export const sustituye=(id,c)=>!!edificios[c]?.[id]||tapados.includes(id)
export function arboladoOnce(id,d){for(const a of arboles[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<4))d[3].push([...a])}
const BULTO={luz:[.2,.2],gym:[1.1,.6],juego:[1.5,3],banca:[1.7,.7],cesta:[.4,.4],machon:[.45,.45],caseta:[6,3.2]}
// Los edificios que no están en el mapa de predios chocan por franjas de su contorno.
function choque(r,rect){
 for(let i=0;i<r.length;i+=2){const j=(i+2)%r.length,X=r[j]-r[i],Z=r[j+1]-r[i+1],L=hypot(X,Z),u=X/L,v=Z/L,g=min(3,L/2);rect((r[i]+r[j])/2-v*g/2,(r[i+1]+r[j+1])/2+u*g/2,L,g,atan2(v,u))}
}
export function murosInstitucionales(id,rect){
 for(const k of nuevos)if(edificios[id]?.[k])choque(edificios[id][k][3],rect)
 for(const [tipo,x,z,a] of muebles[id]??[])rect(x,z,...BULTO[tipo],a)
 for(const [,x,z,X,Z] of cercos[id]??[])rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),.24,atan2(Z-z,X-x))
 for(const e of Object.values(edificios[id]??{})){const p=principal(e)
  for(const {x,z,u,v,D,L,i} of frentes(e))if(D>=1.4)for(const [a,c] of verdes(L,i===p))rect(x+u*(a+c)/2+v*(D-.6),z+v*(a+c)/2-u*(D-.6),c-a,.9,atan2(v,u))}
}
// Machón de ladrillo del borde del parque, y la caseta de los vecinos: ladrillo, celosía clara y losa de concreto.
function propios(b,n,id,T){
 const rgb=c=>new T.Color(c)
 for(const [tipo,x,z,a] of muebles[id]??[]){
  const caja=(m,c,u,y,w,l,h,d)=>b.box(m,rgb(c),x+cos(a)*u-sin(a)*w,y,z+sin(a)*u+cos(a)*w,l,h,d,a)
  if(tipo==='machon'&&n===2)caja('ladrilloFoto','#9a6048',0,.42,0,.42,.95,.42)
  if(tipo!=='caseta'||!n)continue
  caja(n<2?'urbano':'ladrilloFoto','#9a6048',0,1.2,0,5.6,2.7,2.8);caja(n<2?'urbano':'concretoFoto','#b9b4a4',0,2.68,0,6.6,.26,3.8)
  if(n<2)continue
  for(const k of [1,-1]){caja('solid','#e4e2d8',-.6,1.55,k*1.41,3.4,1.2,.05);for(let j=0;j<8;j++)caja('solid','#6f7a70',-2.1+j*.43,1.55,k*1.44,.05,1.2,.03);caja('solid','#3f4a42',1.95,1.05,k*1.41,.95,2.1,.05)}
 }
}
// Tramos de murete con reja verde o de tapia blanca con remate de teja, apoyados en la ladera.
function cerco(b,n,[tipo,x,z,X,Z],T,mats){
 const L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L,verde=tipo==='verde',h=verde?.55:2.2,g=.11,rgb=c=>new T.Color(c),c=rgb(verde?'#8f8c80':'#dedad0'),m=n<2?'urbano':'concretoFoto'
 const Q=(s,y,o)=>[x+u*s-v*o,y,z+v*s+u*o],U=n<2?[0,-2,0,-2,0,-2,0,-2]:[0,0,0,h/3,L/3,h/3,L/3,0]
 b.face(m,[Q(0,-.4,-g),Q(0,h,-g),Q(L,h,-g),Q(L,-.4,-g)].reverse(),c,U);b.face(m,[Q(0,-.4,g),Q(0,h,g),Q(L,h,g),Q(L,-.4,g)],c,U)
 if(n<2)return
 const [M,t,o]=verde?['concretoFoto',c,g]:['solid',rgb('#a5583c'),.24];b.face(M,[Q(0,h,-o),Q(L,h,-o),Q(L,h+.01,o),Q(0,h+.01,o)].reverse(),t,[0,0,1,0,1,1,0,1])
 if(!verde)for(const k of [1,-1]){const p=[Q(0,h-.12,k*o),Q(0,h+.01,k*o),Q(L,h+.01,k*o),Q(L,h-.12,k*o)];b.face('solid',k>0?p:p.reverse(),t,[0,0,0,1,1,1,1,0])}
 const f=verde&&mats['carpinteria-media']&&piezas.bme_r1;if(f)b.face('carpinteria-media',[Q(0,h,0),Q(0,h+1.45,0),Q(L,h+1.45,0),Q(L,h,0)],rgb('#2c6a55'),[f[2],1-f[1],f[2],1-f[3],f[0],1-f[3],f[0],1-f[1]])
}
export function* dibujar(b,t,n,d,altura,T,mats){
 for(const [id,f] of Object.entries(edificios[t.id]??{})){edificio(b,n,+id,f,altura,T,mats);yield}
 if(n)for(const c of cercos[t.id]??[])cerco(b,n,c,T,mats)
 propios(b,n,t.id,T)
 yield* dibujarParques(b,t.id,n,altura,(muebles[t.id]??[]).filter(m=>!['machon','caseta'].includes(m[0])))
}
