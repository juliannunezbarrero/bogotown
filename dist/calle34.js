// Calle 34, de la Quinta a la 26: separador con sus urapanes, bosque del Parque Teusaquillo, materas, casas inglesas de La
// Merced y Teusaquillo, y los edificios que definen cada esquina. Huellas y pisos de Catastro en calle34Datos.js
// (source/calle34/construir.mjs); fachadas vistas en fotos de 2022 a 2026. El trazador es el de
// calle19.js: detalle sólo hacia la calle y de cerca. Las casas inglesas son las de quintaCamacho.js.
import {edificio19,trazador,lisa,aviso} from './calle19.js'
import {estilos} from './avenidaJimenez.js'
import {casa} from './quintaCamacho.js'
import {prepararFamilias,materialesFamilia} from './casasPopulares.js'
import {piezas} from './casasPiezas.js'
import {edificios,inglesas,calles,separador,franja,arboles,materas,muros,bomba} from './calle34Datos.js'
const {hypot,round,max,min,floor,ceil,cos,sin,PI,atan2}=Math
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
const BOMBA='2_26'
export const celdas34=[...new Set([edificios,inglesas,arboles,materas].flatMap(Object.keys))]
const propios=new Map(Object.entries(edificios).map(([c,l])=>[c,new Set(l.map(f=>f[0]))]))
// Sin las láminas, las casas inglesas se quedan con el generador común.
let laminas=false,pedido
export const prepararCelda=()=>pedido??=prepararFamilias(['','-antiguas','-media']).then(()=>{laminas=true}).catch(e=>{pedido=null;console.warn(e)})
export const sustituye=(id,celda)=>!!propios.get(celda)?.has(id)||laminas&&!!inglesas[celda]?.[id]

// ---------- Datos de la celda ----------
// Medio ancho del separador en un punto, o 0 si no es separador.
function enSeparador(x,z,g=1.3){
 for(const [,l] of separador){
  if(x<l[0][0]-9||x>l.at(-1)[0]+9)continue
  let i=1;while(i<l.length-1&&l[i][0]<x)i++
  const [a,n,s]=l[i-1],[b,N,S]=l[i],t=(x-a)/(b-a),A=n+(N-n)*t,B=s+(S-s)*t
  if(z>A-g&&z<B+g)return (B-A)/2
 }
 return 0
}
// Está entre los ejes de las dos calzadas, de la 28 a la Caracas.
const entreEjes=(x,z)=>{
 const i=floor((x-franja[0][0])/6),a=franja[i],b=franja[i+1];if(!a||!b)return false
 const t=(x-a[0])/6;return z>a[1]+(b[1]-a[1])*t&&z<a[2]+(b[2]-a[2])*t
}
// Bordillos que se rehacen, por celda: [un punto del viejo, desde qué punto y hasta cuál se quita, lo que va en su lugar],
// con el andén a la derecha del recorrido. Séptima: las puntas del separador, que lleva tapa aparte. Caracas: los andenes
// seguían de largo sobre los dos carriles de TransMilenio; en la ortofoto el cruce es abierto.
const cambios={
 '5_25':[[[1402.8,6219.5],[1405.8,6219.5],[[[1402.97,6222]],[[1405.95,6222]]]],[[1405.4,6212.3],[1402.4,6212.3],[[[1405.26,6209.8]],[[1402.25,6209.8]]]]],
 '4_25':[[[1077.1,6205.3],[1119.8,6207.2],[[[1077.1,6205.3],[1082.2,6206.4],[1084,6207.6],[1085,6210.8]],[[1093,6210.8],[1092,6208],[1093.4,6207.2],[1112.4,6208],[1114,6208.9],[1114.7,6210.8]],[[1122.4,6210.8],[1121.8,6208.4],[1123.6,6207.4]]]],
  [[1120.1,6200],[1077.1,6198.1],[[[1121.6,6200.1],[1119.8,6198.6],[1118.8,6195.2]],[[1110.4,6194.8],[1111,6197.3],[1110,6198.2],[1091,6197.3],[1089.6,6196],[1088.6,6193.4]],[[1080.2,6193.4],[1080.9,6195.9],[1079.6,6197.2],[1077.1,6198.1]]]]]
}
const mismo=([x,z],[a,b])=>Math.abs(x/10-a)<.3&&Math.abs(z/10-b)<.3,decimas=l=>l.map(p=>p.map(v=>v*10))
// Aquí los bordes vienen todavía en decímetros.
function rehacer(id,bordes){
 for(const [desde,hasta,tramos] of cambios[id]??[]){
  const k=bordes.findIndex(l=>l.some(q=>mismo(q,desde))&&l.some(q=>mismo(q,hasta)));if(k<0)continue
  const l=bordes[k],i=l.findIndex(q=>mismo(q,desde)),j=l.findIndex((q,n)=>n>=i&&mismo(q,hasta)),t=tramos.map(decimas)
  t[0]=[...l.slice(0,i),...t[0]];t[t.length-1]=[...t.at(-1),...l.slice(j+1)];bordes.splice(k,1,...t)
 }
 return bordes
}
// Los bordes del separador viejo salen; los andenes quedan enteros. Un lado largo se corta donde entra en la franja.
function sinSeparadorViejo(bordes){
 const o=[]
 for(const l of bordes){
  const fino=[];l.forEach((p,i)=>{if(i){const a=l[i-1],n=ceil(hypot(p[0]-a[0],p[1]-a[1])/20);for(let k=1;k<n;k++)fino.push([a[0]+(p[0]-a[0])*k/n,a[1]+(p[1]-a[1])*k/n,1])}fino.push(p)})
  const dentro=fino.map(([x,z])=>entreEjes(x/10,z/10));if(!dentro.includes(true)){o.push(l);continue}
  // De los puntos intermedios sólo quedan los de los cortes.
  let parte=[];const cerrar=()=>{const p=parte.filter((q,i)=>!q[2]||!i||i===parte.length-1).map(([x,z])=>[x,z]);if(p.length>1)o.push(p);parte=[]}
  fino.forEach((p,i)=>{if(dentro[i])cerrar();else parte.push(p)});cerrar()
 }
 return o
}
const quitar=new Set(Object.values(edificios).flat().flatMap(l=>l[1]))
export function arboladoOnce(id,d){
 // El lote puede tener el centro en la celda vecina: los predios que se reemplazan salen de todas.
 d[1]=d[1].filter(p=>!quitar.has(p[0]))
 for(const [pid,,pisos,uso,r,med,,sobre] of edificios[id]??[])if(!sobre)d[1].push([pid,min(pisos,28),uso,r.map(p=>[...p]),med])
 if(d[0]){const otra=d[0].sinCaneca;d[0].sinCaneca=(x,z)=>!!otra?.(x,z)||!!enSeparador(x,z,.8)||(materas[id]??[]).some(m=>hypot(m[0]-x,m[1]-z)<m[3]/2+.6)}
 if(d[4])d[4]=sinSeparadorViejo(rehacer(id,d[4]))
 // En el separador mandan los árboles de la ortofoto; en el resto se suman a los del censo.
 const nuevos=arboles[id]??[]
 d[3]=d[3].filter(([x,z])=>!enSeparador(x,z)&&!nuevos.some(a=>hypot(a[0]-x,a[1]-z)<2.6))
 for(const a of nuevos)d[3].push([...a])
}
export function murosInstitucionales(id,rect){
 const tramo=(a,b,w)=>{const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;if(celdaDe(x,z)===id)rect(x,z,hypot(b[0]-a[0],b[1]-a[1]),w,atan2(b[1]-a[1],b[0]-a[0]))}
 // El murete de la 24 a la 28 sí detiene; el adoquín y el pasto a ras se pisan.
 for(const [c,l] of separador)if(c===2)for(let i=1;i<l.length;i++){const [a,n,s]=l[i-1],[b,N,S]=l[i];tramo([a,(n+s)/2],[b,(N+S)/2],(s-n+S-N)/2)}
 for(const [p] of muros)for(let i=1;i<p.length;i++)tramo(p[i-1],p[i],.26)
 for(const [x,z,g,L] of materas[id]??[])rect(x,z,L,L>2?1.1:.55,g)
 if(id===BOMBA)for(const [x,z] of columnas())rect(x,z,.5,.5,ejeBomba.g)
}

// ---------- Estilos: color y ritmo contados en las fotos ----------
const C='concretoFoto',L='ladrilloFoto'
Object.assign(estilos,{
 m34ips:{mat:C,muro:'#e6e3da',mod:2.6,hb:4,hp:3.3,vano:'cinta',partes:2,av:1.5,base:'#dedad0',barrotes:1,sinBajo:true},
 m34valle:{mat:C,muro:'#e9e7e0',mod:3.4,hb:4.2,hp:3.4,vano:'cinta',partes:2,av:1.5,base:'#8d8271',cornisa:.6,sinBajo:true},
 m34piedra:{mat:C,muro:'#b8a683',mod:3.2,hb:7.4,hp:3,vano:'cinta',partes:2,av:1.5,base:'#33322f',sinBajo:true},
 m34ala:{mat:C,muro:'#b8a683',mod:3.6,hb:7.4,hp:3,vano:'cinta',partes:2,av:1.9,base:'#33322f',sinBajo:true},
 m34grafiti:{mat:C,muro:'#d3d3cf',mod:3.4,hb:4.4,hp:3,vano:'hueco',av:1.9,hv:1.2,base:'#2b2c2f',sinBajo:true},
 m34tabaco:{mat:C,muro:'#8b7260',mod:3,hb:7.4,hp:2.72,vano:'cinta',partes:2,av:1.75,base:'#3a3b3d',sinBajo:true},
 m34tabacoBase:{mat:C,muro:'#917764',mod:3.2,hb:5.2,hp:3.1,vano:'cinta',partes:1,av:1.25,base:'#35373a',sinBajo:true},
 m34torre:{mat:L,muro:'#b56a45',mod:2.6,hb:17,hp:2.7,vano:'hueco',av:1.3,hv:1.4,base:'#a35f3e',sinBajo:true},
 m34torreBase:{mat:L,muro:'#a8603f',mod:3.6,hb:4.8,hp:3,vano:'cinta',partes:1,av:1.1,base:'#3a3b3d',sinBajo:true},
 m34carros:{mat:C,muro:'#4d5157',mod:4.4,hb:5.2,hp:3.4,vano:'cinta',partes:1,av:.5,base:'#3b3e43',corona:'#5b6067',sinBajo:true},
 m34vitrina:{mat:C,muro:'#3b3e42',mod:3.4,hb:4.4,hp:3,vano:'cinta',partes:1,av:1.9,base:'#33363a'},
 m34deco:{mat:C,muro:'#ddd8ca',mod:3.6,hb:4.4,hp:4,vano:'hueco',av:1.7,hv:2.3,base:'#cfc4a9'},
 m34balcon:{mat:C,muro:'#a39e92',mod:3.4,hb:4.2,hp:2.85,vano:'cinta',partes:2,av:1.65,vuelo:.55,base:'#6d4038'},
 m34campo:{mat:L,muro:'#a5634c',mod:3.4,hb:4.8,hp:2.95,vano:'cinta',partes:1,av:1.35,base:'#3d4a60'},
 m34esquina:{mat:C,muro:'#d8d6ce',mod:4,hb:4.2,hp:3.1,vano:'hueco',av:2.4,hv:1.5,base:'#7f8482',cornisa:.45},
 m34bodega:{mat:C,muro:'#d6d6d2',mod:3,hb:4.4,hp:3,vano:'ninguno',av:1,base:'#d0cfca',corona:'#a9adb0',sinBajo:true},
 m34profa:{mat:C,muro:'#eceae4',mod:3,hb:3.8,hp:3,vano:'cinta',partes:2,av:1.5,base:'#e1dfd8',sinBajo:true},
 m34castillo:{mat:C,muro:'#d8ccb2',mod:3.1,hb:4.6,hp:3.6,vano:'hueco',av:1.2,hv:1.7,base:'#cdbf9f',sinBajo:true},
 m34coruni:{mat:L,muro:'#b3705a',mod:3.5,hb:4,hp:2.95,vano:'hueco',av:1.7,hv:1.5,base:'#a5644f',sinBajo:true},
 m34naranja:{mat:L,muro:'#b25f43',mod:3,hb:3.6,hp:2.8,vano:'cinta',partes:2,av:1.4,base:'#8d5240',sinBajo:true},
 m34naranjaBase:{mat:L,muro:'#b25f43',mod:3,hb:3.7,hp:2.8,vano:'ninguno',av:1,base:'#8d5240',sinBajo:true},
 m34kardonal:{mat:C,muro:'#dedbd2',mod:3.3,hb:4,hp:2.75,vano:'hueco',av:1.45,hv:1.4,base:'#c7c3b8',sinBajo:true},
 m34mostaza:{mat:L,muro:'#b07a60',mod:3.6,hb:4,hp:2.9,vano:'hueco',av:2.4,hv:1.75,base:'#77766f'},
 m34marcos:{mat:C,muro:'#a9a89f',mod:4.2,hb:4.6,hp:3.5,vano:'reticula',pilar:'#b3b2a9',antepecho:'#8b8a94',nervio:.75,vuelo:.3,av:2,partes:3,base:'#8d8a84'},
 m34ladrillo:{mat:L,muro:'#9c4d3b',mod:3.4,hb:3.9,hp:2.8,vano:'hueco',av:1.9,hv:1.45,base:'#54504b'},
 m34alta:{mat:C,muro:'#b9986f',mod:3.1,hb:9.8,hp:2.68,vano:'cinta',partes:2,av:1.5,base:'#a88a64'},
 m34altaBase:{mat:C,muro:'#b9986f',mod:3.6,hb:4.4,hp:2.9,vano:'cinta',partes:1,av:.8,base:'#4a4744'},
 m34hotel:{mat:C,muro:'#c9b48e',mod:3.4,hb:4.2,hp:2.95,vano:'cinta',partes:3,av:1.95,base:'#a5967a'},
 m34morada:{mat:C,muro:'#7763ad',mod:4.2,hb:4.2,hp:3,vano:'cinta',partes:3,av:1.75,base:'#8fc4dc'},
 m34local:{mat:C,muro:'#cfcdc6',mod:3,hb:3.2,hp:2.8,vano:'hueco',av:1.9,hv:1.3,base:'#8c8a86'},
 m34viejo:{mat:L,muro:'#9a5a47',mod:3.1,hb:3.9,hp:3,vano:'cinta',partes:2,av:1.35,base:'#8d5342',sinBajo:true},
 m34concejo:{mat:C,muro:'#dbd3c0',mod:2.3,hb:4.4,hp:3.6,vano:'hueco',av:.5,anv:.5,hv:2.6,base:'#d5cdba',sinBajo:true},
 m34inpec:{mat:L,muro:'#b8603c',mod:3.2,hb:6.4,hp:2.95,vano:'cinta',partes:1,av:1.25,base:'#a15636',sinBajo:true},
 m34taller:{mat:L,muro:'#a8796a',mod:4,hb:3.9,hp:3.7,vano:'cinta',partes:3,av:1.5,base:'#a0705f',sinBajo:true},
 m34americas:{mat:L,muro:'#a85c40',mod:2.3,hb:6.2,hp:2.75,vano:'cinta',partes:1,av:1.35,base:'#cfccc4'},
 m34americasBase:{mat:C,muro:'#d9d8d2',mod:3.4,hb:3.8,hp:3,vano:'ninguno',av:1,base:'#8f9a94',sinBajo:true},
 m34negra:{mat:C,muro:'#2b2a2a',mod:3,hb:3.9,hp:3,vano:'cinta',partes:2,av:1.6,base:'#6d4738'},
})
const alto=l=>{const e=estilos[l[6]];return e.hb+(l[2]-1)*e.hp}
// Metros a la calle: sobre la 34 el detalle llega a 20 m del borde; en las transversales, a 6.
export const lejos=(x,z)=>{
 let m=99
 for(const [a,b,c,e,w,es] of calles){const u=c-a,v=e-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));m=min(m,hypot(x-a-t*u,z-b-t*v)-w+(es?14:28))}
 return m
}
const alNorte=c=>c.en(c.L/2,1)[1]<c.en(c.L/2)[1]-.6,alSur=c=>c.en(c.L/2,1)[1]>c.en(c.L/2)[1]+.6
const frente=(lados,f=()=>true)=>lados.filter(q=>q[0]===2&&f(q[1])).sort((a,b)=>b[1].L-a[1].L)[0]?.[1]
const deCalle=(lados,min=2)=>lados.filter(q=>q[0]===2&&q[1].L>min).map(q=>q[1])
// Franjas verticales de otro color, de abajo a la cubierta.
const franjas=(k,c,l,y,desde,ancho,color,m=C)=>{for(const u of l)k.pano(c,max(0,u*c.L-ancho/2),min(c.L,u*c.L+ancho/2),y+desde,y+k.tope,.07,m,color)}

// Primer piso sin locales: vidrio o ventanas entre machones y una puerta con su alero hacia la 34.
function planta(k,c,y,h,{paso=3.6,color='#3c484d',vidrio='glass',zocalo=.5,puerta='#4a3a30'}={}){
 const N=max(1,round(c.L/paso)),m=c.L/N,p=c.L>7&&(alNorte(c)||alSur(c))?floor(N/2):-1
 for(let i=0;i<N;i++){
  const u=(i+.5)*m,piso=k.altura(...c.en(u))+.25
  if(i===p){k.pano(c,u-1,u+1,piso,piso+min(2.6,h-.6),.07,'solid',puerta);k.repisa(c,u-1.3,u+1.3,piso+min(2.7,h-.5),piso+min(2.9,h-.3),.8,'solid','#55585b')}
  else k.pano(c,i*m+.35,(i+1)*m-.35,piso+zocalo,y+h-.6,.06,vidrio,color)
 }
}
const conPlanta={m34torre:{zocalo:.2,paso:4},m34profa:{zocalo:.6},m34ips:{zocalo:1},m34valle:{paso:4.4},m34piedra:{paso:3.4,zocalo:.2},m34ala:{paso:3.6,zocalo:.2},m34grafiti:{vidrio:'solid',color:'#8f979b',zocalo:.1,paso:4.4},m34tabaco:{zocalo:.1},m34tabacoBase:{zocalo:.1},m34torreBase:{},m34carros:{vidrio:'solid',color:'#1c1e20',zocalo:.05,paso:5},
 m34coruni:{zocalo:.9},m34naranja:{zocalo:.9},m34naranjaBase:{zocalo:.9},m34kardonal:{vidrio:'solid',color:'#6f7476',zocalo:.05,paso:4.4},m34viejo:{zocalo:1},m34inpec:{zocalo:.1},m34taller:{zocalo:1.6,paso:4},m34americasBase:{zocalo:.1}}

// ---------- Lo que distingue a cada uno ----------
const rasgos={
 // Pérgola de concreto con matas en la cubierta.
 *m34piedra(k,lados,y,n){
  if(!n)return
  const t=y+k.tope
  for(const c of deCalle(lados,8)){
   k.pano(c,.3,c.L-.3,t+2.5,t+3,-.4,C,'#8b8375');if(n<2)continue
   for(let u=.6;u<c.L;u+=3.4)k.nervio(c,u,.3,t,t+2.6,-.3,C,'#8b8375')
   k.pano(c,.5,c.L-.5,t+.3,t+1,-.35,'solid','#56713f')
  }
  yield
 },
 *m34ala(k,lados,y,n){if(n===2)for(const c of deCalle(lados,8))k.pano(c,.4,c.L-.4,y+k.tope+.7,y+k.tope+1.2,-.3,'solid','#5c7844');yield},
 // Caja saliente sobre la entrada de vidrio y dos columnas de balcones en cada cara.
 *m34tabaco(k,lados,y,n,l){
  if(!n)return
  for(const c of deCalle(lados,9)){
   const e=estilos.m34tabaco
   for(const u of [.28,.74]){
    k.nervio(c,c.L*u,3.4,y+e.hb,y+k.tope+.7,.5,C,'#6f5a4c')
    for(let j=0;j<l[2]-1;j++){const Y=y+e.hb+j*e.hp;k.pano(c,c.L*u-1.45,c.L*u+1.45,Y+.8,Y+2.5,.53,'glass','#3f4b50');if(n===2&&j<9)k.pano(c,c.L*u-1.45,c.L*u+1.45,Y+.1,Y+.85,.56,'solid','#a9b4b5');if(j%6===5)yield}
   }
  }
  yield
 },
 *m34tabacoBase(k,lados,y,n){
  if(!n)return
  // El segundo y el tercer piso vuelan sobre el vestíbulo.
  for(const c of deCalle(lados,8)){k.repisa(c,0,c.L,y+5,y+11.6,1.3,C,'#957b68');k.pano(c,1,c.L-1,y+6.4,y+7.7,1.33,'glass','#3a464a');k.pano(c,1,c.L-1,y+9.2,y+10.5,1.33,'glass','#3a464a')}
  yield
 },
 // Dos franjas de vidrio oscuro de arriba abajo entre el ladrillo.
 *m34torre(k,lados,y,n){if(n)for(const c of deCalle(lados,8))franjas(k,c,c.L>16?[.2,.5,.8]:[.34,.68],y,17,1.5,'#33383b','solid');yield},
 *m34torreBase(k,lados,y,n){if(n)for(const c of deCalle(lados,8))for(let j=1;j<5;j++)k.pano(c,.6,c.L-.6,y+1.9+j*3,y+3.1+j*3,.09,'solid','#2e3032');yield},
 // Persiana gris al costado de la rampa y tablero negro de marcas, sin nombres.
 *m34carros(k,lados,y,n){
  const c=frente(lados,alSur);if(!c||!n||c.L<6)return
  k.pano(c,.3,min(4.6,c.L*.3),y+4.4,y+k.tope,.12,'solid','#7b7a72');k.pano(c,c.L*.32,c.L*.94,y+k.tope-2.6,y+k.tope-.7,.06,'glass','#343c40')
  k.pano(c,c.L*.3,c.L*.95,y+.1,y+3.7,.08,'solid','#1d1f21');k.repisa(c,c.L*.32,c.L*.88,y+3.7,y+4.9,.3,'solid','#17181a',true,n===2)
  if(n===2)for(let i=0;i<4;i++)k.pano(c,c.L*(.35+.13*i),c.L*(.44+.13*i),y+4.05,y+4.5,.32,'solid',['#b4b7b9','#c9ccce','#a9acae','#c9ccce'][i])
  yield
 },
 // Pilastras vinotinto y, al centro, balcón con frontón escalonado y su greca.
 *m34deco(k,lados,y,n){
  if(!n)return
  const rojo='#9c3a35',t=y+k.tope
  for(const c of deCalle(lados,3)){
   const N=max(1,round(c.L/3.6))
   for(let i=0;i<=N;i++)k.nervio(c,min(c.L-.3,max(.3,c.L*i/N)),.45,y+4.4,t+1.1,.2,'solid',rojo)
   k.pano(c,0,c.L,y+3.9,y+4.15,.1,'solid',rojo)
   if(c.L<9)continue
   const u=(floor(N/2)+.5)*c.L/N;k.pano(c,u-1.5,u+1.5,t+.6,t+1.7,.1,C,'#ddd8ca');k.pano(c,u-.8,u+.8,t+1.7,t+2.2,.1,C,'#ddd8ca')
   if(n===2){for(const [a,b,h,H] of [[-1.3,-.7,1.1,1.3],[-.7,-.5,1.1,1.7],[-.5,.5,1.5,1.7],[.5,.7,1.1,1.7],[.7,1.3,1.1,1.3]])k.pano(c,u+a,u+b,t+h,t+H,.13,'solid',rojo);k.repisa(c,u-1.4,u+1.4,y+4.75,y+5,.8,C,'#cfc8b6');k.pano(c,u-1.4,u+1.4,y+5,y+5.9,.78,'solid','#2b2a2a')}
  }
  yield
 },
 *m34balcon(k,lados,y,n){if(n)for(const c of deCalle(lados,4))for(const u of [.02,.36,.68,.98])k.nervio(c,min(c.L-.2,max(.2,u*c.L)),.3,y+4,y+k.tope,.62,'solid','#7c3530');yield},
 *m34campo(k,lados,y,n){if(n===2)for(const c of deCalle(lados,5)){k.repisa(c,.2,c.L-.2,y+3.3,y+4.3,.2,'solid','#5b6a78');k.pano(c,.2,c.L*.45,y+3.3,y+4.3,.22,'solid','#c2532f')}yield},
 *m34bodega(k,lados,y,n){if(n)for(const c of deCalle(lados,5)){k.pano(c,0,c.L,y+4.9,y+k.tope+.7,.08,'solid','#b3b7b9');if(n===2){k.pano(c,c.L*.3,c.L*.3+3.4,y,y+3,.06,'solid','#5d6163');for(let u=.5;u<c.L;u+=1)k.pano(c,u,u+.08,y+4.9,y+k.tope+.7,.11,'solid','#959a9d')}}yield},
 // Franja de jardín y vidrio corrido en el primer piso.
 *m34profa(k,lados,y,n){if(n===2){const c=frente(lados,alSur);if(c){k.pano(c,.6,c.L-.6,y+.5,y+3,.07,'glass','#55666a');k.repisa(c,0,c.L,y,y+.7,1.1,'solid','#547a3d');k.repisa(c,0,c.L,y+3.3,y+3.6,.7,C,'#f1efe9')}}yield},
 // Castillo: torre al centro, almenas azul oscuro, arcos y puerta con dos faroles.
 *m34castillo(k,lados,y,n){
  const c=frente(lados,alSur);if(!c)return
  const azul='#2c3447',t=y+k.tope+.7,w=min(4.6,c.L*.36),u=c.L/2,al=t+2.2
  const almenas=(a,b,h,o)=>{k.pano(c,a,b,h-.9,h,o,'solid',azul);if(n)for(let q=a;q<b-.3;q+=1)k.repisa(c,q,min(b,q+.55),h,h+.55,o,'solid',azul,n===2,false)}
  k.nervio(c,u,w,y-.3,al,.7,C,'#ded3bb');k.repisa(c,u-w/2,u+w/2,al-.1,al,.7,C,'#8b8375');almenas(u-w/2,u+w/2,al,.74);almenas(0,u-w/2,t,.1);almenas(u+w/2,c.L,t,.1)
  if(!n)return
  yield
  const arco=(s,r,y0,h,o,m,col)=>{k.pano(c,s-r,s+r,y0,y0+h-r,o,m,col);const N=n===2?6:3;for(let i=0;i<N;i++){const p=q=>k.V(c.en(s-cos(q*PI/N)*r,o),y0+h-r+sin(q*PI/N)*r);k.b.face(m,[k.V(c.en(s,o),y0+h-r),p(i+1),p(i)],col,[0,0,1,0,0,1])}}
  arco(u,1.25,y+.1,3.5,.74,'solid',azul);arco(u,1,y+.1,3.2,.77,'solid','#241c18')
  if(n===2)for(const s of [.13,.87]){arco(c.L*s,.95,y+.1,3.1,.1,'solid',azul);arco(c.L*s,.75,y+.1,2.85,.13,'glass','#333c44')}
  arco(u,.55,y+5.2,2.2,.74,'glass','#38424a')
  yield
 },
 // Tablero azul de la entrada: el nombre no se copia porque no se lee completo.
 *m34coruni(k,lados,y,n){const c=frente(lados,alSur);if(c&&n){k.repisa(c,c.L*.1,c.L*.82,y+3.3,y+4.2,.2,'solid','#1d3f8c');if(n===2){k.pano(c,c.L*.16,c.L*.76,y+3.65,y+3.85,.22,'solid','#e4e7ee');k.pano(c,0,c.L,y+k.tope-3.1,y+k.tope-2.8,.08,C,'#cbb9a4');k.pano(c,0,c.L,y+k.tope-9,y+k.tope-8.7,.08,C,'#cbb9a4')}}yield},
 // Paños de ladrillo entre el blanco y remate oscuro.
 *m34kardonal(k,lados,y,n){if(n)for(const c of deCalle(lados,6)){const N=max(1,round(c.L/8));for(let i=0;i<N;i++)k.nervio(c,(i+.5)*c.L/N,1.5,y+3.8,y+k.tope+.3,.22,L,'#a14a38');k.pano(c,0,c.L,y+k.tope-.1,y+k.tope+.75,.24,'solid','#5a3f38')}yield},
 // Placas grises entre pisos y paño mostaza en la punta.
 *m34mostaza(k,lados,y,n,l){if(n)for(const c of deCalle(lados,4)){for(let j=0;j<l[2];j++)k.pano(c,0,c.L,y+3.75+j*2.9,y+4.15+j*2.9,.07,'solid','#4d525a');franjas(k,c,c.L>10?[.06,.8]:[.95],y,4.1,.9,'#c79a3e')}yield},
 // El extremo occidental es un paño de ladrillo.
 *m34marcos(k,lados,y,n){const c=frente(lados,alNorte);if(c&&n){k.nervio(c,c.L-1.8,3.6,y,y+k.tope+1.2,.42,L,'#a8624a');k.pano(c,.3,c.L-4,y+.2,y+3,.08,'solid','#2d6480')}yield},
 // Dos pieles: habano hacia el oriente y retícula negra con balcones hacia la esquina.
 *m34alta(k,lados,y,n,l){
  if(!n)return
  const e=estilos.m34alta
  for(const c of deCalle(lados,8)){
   const a=c.L*.52,b=c.L*.98;k.nervio(c,(a+b)/2,b-a,y+e.hb-.4,y+k.tope+1.4,.45,'solid','#34363a')
   for(let j=0;j<l[2]-1;j++){const Y=y+e.hb+j*e.hp;k.pano(c,a+.4,b-.4,Y+.75,Y+2.3,.48,'glass','#56656c');if(n===2&&j<8)k.repisa(c,b-3,b-.3,Y+.05,Y+.85,1.1,'solid','#b8bcbd',false,false);if(j%6===5)yield}
  }
  yield
 },
 *m34altaBase(k,lados,y,n){if(n)for(const c of deCalle(lados,5)){k.nervio(c,c.L-.7,1.4,y,y+k.tope+.7,.3,'solid','#34363a')}yield},
 // Cortinas verdes en todas las ventanas, antepechos salmón y cubierta de láminas volada.
 *m34hotel(k,lados,y,n,l){
  if(!n)return
  const e=estilos.m34hotel
  for(const c of deCalle(lados,5)){
   for(let j=0;j<l[2]-1;j++){const Y=y+e.hb+j*e.hp;if(j)k.pano(c,0,c.L,Y-.1,Y+.65,.12,C,'#b8694f');k.pano(c,.5,c.L-.5,Y+1,Y+2.7,.06,'glass','#4f9273')}
   k.repisa(c,0,c.L,y+k.tope+1.9,y+k.tope+2.1,.9,'solid','#7d7b72',true,true)
   for(let u=.3;u<c.L&&n===2;u+=3.2)k.nervio(c,u,.12,y+k.tope+.6,y+k.tope+1.9,.05,'solid','#5b5a54')
  }
  yield
  const c=n===2&&frente(lados,alSur);if(c)aviso(k,c,'HOTEL',c.L*.62,y+e.hb+e.hp+.02,.5,'#33312d',.15)
 },
 *m34morada(k,lados,y,n){if(n)for(const c of deCalle(lados,5))for(const u of [.02,.5,.98])k.nervio(c,min(c.L-.4,max(.4,u*c.L)),.8,y+4,y+k.tope+.7,.14,L,u===.5?'#a05a6a':'#4f9bc4');yield},
 // Ranura continua en la esquina y zócalo de matas.
 *m34concejo(k,lados,y,n){if(n===2)for(const c of deCalle(lados,5)){k.repisa(c,.4,c.L-.4,y-.1,y+.8,.9,'solid','#57723f',true,false);for(let u=2.3;u<c.L;u+=6.9)k.pano(c,u,u+.45,y+1,y+k.tope,.06,'glass','#3d4a4e')}yield},
 *m34inpec(k,lados,y,n){if(n)for(const c of deCalle(lados,6)){k.pano(c,0,c.L,y+6.1,y+6.5,.12,C,'#8f8a80');if(n===2)k.pano(c,.8,c.L-.8,y+.2,y+2.9,.07,'glass','#3a4448')}yield},
 // Machones claros de concreto cada cuatro metros.
 *m34taller(k,lados,y,n){if(n)for(const c of deCalle(lados,8)){const N=round(c.L/(n===2?4:8));for(let i=0;i<=N;i++)k.nervio(c,min(c.L-.2,max(.2,i*c.L/N)),.3,y-.2,y+k.tope+.4,.16,C,'#c8b490')}yield},
 // Paños crema entre ventana y ventana, y culata de ladrillo.
 *m34americas(k,lados,y,n){if(n)for(const c of deCalle(lados,8))if(n===2)for(let j=0;j<5;j++)for(let i=1;i<c.L/2.3;i+=2)k.pano(c,i*2.3-.3,i*2.3+.3,y+7.05+j*2.75,y+8.4+j*2.75,.07,'solid','#d2bd8c');yield},
 *m34americasBase(k,lados,y,n){const c=frente(lados,alNorte);if(c&&n){k.repisa(c,c.L*.1,c.L*.9,y+4,y+5.1,.3,'solid','#2f9a46');k.pano(c,c.L*.15,c.L*.85,y+.3,y+3.6,.07,'glass','#55686c')}yield},
 *m34negra(k,lados,y,n){if(n)for(const c of deCalle(lados,6))for(const u of [1,c.L-1.3])k.nervio(c,u,2,y+3.6,y+k.tope+.7,.18,L,'#b87d63');yield},
}
function* propio(k,l,n){
 const p=n===2&&conPlanta[l[6]],e=estilos[l[6]],f=rasgos[l[6]]
 // Lo suyo de cada edificio, precedido por el primer piso.
 const suyo=function*(q,lados,y,n,l){if(p)for(const c of deCalle(lados,3))planta(q,c,y,e.hb,p);if(f)yield* f(q,lados,y,n,l)}
 k.tope=alto(l);yield* edificio19(k,l,n,lejos,{[l[6]]:suyo})
}

// ---------- Separador ----------
const mezcla=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
function* isla(k,id,n){
 for(const [clase,l] of separador){
  if(!n&&!clase)continue // de lejos el adoquín se confunde con la calzada
  const p=n===2?1:n?2:4,H=clase===2?.74:.315,m=clase?'grass':'paving',paso=clase?5.8:2.9
  for(let i=0;i<l.length-1;i+=p){
   const a=l[i],b=l[min(l.length-1,i+p)];if(celdaDe((a[0]+b[0])/2,(a[1]+b[1]+a[2]+b[2])/4)!==id)continue
   const N=[a[0],a[1]],E=[b[0],b[1]],Z=[b[0],b[2]],S=[a[0],a[2]],g=(q,d)=>k.V(q,k.altura(...q)+d),uv=q=>q.flatMap(([x,z])=>[(x-600)/paso,(z-6300)/paso])
   k.b.face(m,[g(S,H),g(Z,H),g(E,H),g(N,H)],clase?['#7f9c5c','#89a563','#769355'][i%3]:'#c9bfb2',uv([S,Z,E,N]))
   if(!n)continue
   // Sardinel o murete, por fuera y con su canto.
   const lado=(A,B)=>{const w=hypot(B[0]-A[0],B[1]-A[1])*.35;k.b.face(C,[g(A,-.05),g(B,-.05),g(B,H+.03),g(A,H+.03)],clase===2?'#9b978c':'#b3b0a7',[0,0,w,0,w,.2,0,.2])}
   lado(E,N);lado(S,Z);if(i===0)lado(N,S);if(i+p>=l.length-1)lado(Z,E)
   if(n===2){const d=.17,r=(A,B,s)=>k.b.face(C,s>0?[g([A[0],A[1]+d],H+.03),g([B[0],B[1]+d],H+.03),g(B,H+.03),g(A,H+.03)]:[g(A,H+.03),g(B,H+.03),g([B[0],B[1]-d],H+.03),g([A[0],A[1]-d],H+.03)],'#c0bdb3');r(N,E,1);r(S,Z,-1)}
  }
  yield
 }
}
// La rendija entre las dos calzadas, también en los cruces: asfalto de la calle común.
function* rendija(k,id,n){
 const p=n===2?1:n?3:10
 for(let i=0;i<franja.length-1;i+=p){
  const a=franja[i],b=franja[min(franja.length-1,i+p)];if(celdaDe((a[0]+b[0])/2,(a[1]+b[2])/2)!==id)continue
  const q=[[a[0],a[2]-a[3]+.25],[b[0],b[2]-b[3]+.25],[b[0],b[1]+b[3]-.25],[a[0],a[1]+a[3]-.25]];if(q[0][1]<=q[3][1]||q[1][1]<=q[2][1])continue
  k.b.face('road',q.map(([x,z])=>[x,.184,z]),0xbcbcbf,q.flatMap(([x,z])=>[x/6.3,z/6.3]))
 }
 yield
}
// Puntas del separador de la Séptima: tapa de losa con su sardinel, un poco por encima del asfalto. El
// costado occidental es de la ciclorruta: la losa visible mide 1,7 m.
const puntas=[[[1404.35,6223],[1404.2,6220.7],[1404.5,6219.7],[1405.05,6219.4],[1405.55,6219.7],[1405.85,6220.5],[1406,6223]],[[1405.25,6208.8],[1405.4,6211.2],[1405.1,6212.1],[1404.5,6212.4],[1403.9,6212.1],[1403.65,6211.2],[1403.5,6208.8]]]
function* remates(k,id,n,T){
 if(id!=='5_25')return
 for(const r of puntas){
  // Debajo, la calzada que tapaba la punta vieja.
  const Z=r.map(p=>p[1]),a=Math.min(...Z)-.2,b=Math.max(...Z)+.4,o=(a-6215)*.068+1402.55
  k.b.face('road',[[o-.3,b],[o+3,b],[o+3,a],[o-.3,a]].map(([x,z])=>[x,.183,z]),0xbcbcbf,[[o-.3,b],[o+3,b],[o+3,a],[o-.3,a]].flatMap(([x,z])=>[x/6.3,z/6.3]))
  const y=.31
  for(const t of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])){
   const q=t.map(i=>r[i]);if((q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])>0)q.reverse()
   k.b.face('paving',q.map(([x,z])=>[x,y,z]),'#c3cad1',q.flatMap(([x,z])=>[(x-1400)/2.9,(z-6200)/2.9]))
  }
  if(n)for(let i=0;i<r.length-1;i++){const A=r[i],B=r[i+1],w=hypot(B[0]-A[0],B[1]-A[1])/1.4,uv=[0,0,w,0,w,.2,0,.2];for(const [p,q] of [[A,B],[B,A]])k.b.face('paving',[[p[0],-.05,p[1]],[q[0],-.05,q[1]],[q[0],y,q[1]],[p[0],y,p[1]]],'#aab4be',uv)}
 }
 yield
}
// ---------- Materas ----------
const matas=['bme_m0','bme_m1','bme_m2','bme_m1']
// Dos láminas cruzadas de la carpintería de las casas por barrio.
function arbusto(k,x,z,y,pieza,w,h){
 const [a,g,e,l,,,f='']=piezas[pieza],r=w*.354
 for(const [p,t] of [[1,1],[1,-1]])for(const s of [1,-1])k.b.face('carpinteria'+f,[k.V([x-p*r*s,z-t*r*s],y),k.V([x+p*r*s,z+t*r*s],y),k.V([x+p*r*s,z+t*r*s],y+h),k.V([x-p*r*s,z-t*r*s],y+h)],'#ffffff',[a,1-g,e,1-g,e,1-l,a,1-l])
}
function* jardineras(k,id,n){
 if(n<2)return
 let i=0
 for(const [x,z,g,l] of materas[id]??[]){
  const y=k.altura(x,z)+.25,G=l>2,h=G?.5:.42,w=G?1:.5;i++
  k.caja([x,z],y,l,h,w,C,G?'#8a877f':'#a5a196',g)
  k.b.face('grass',[[-1,1],[1,1],[1,-1],[-1,-1]].map(([a,b])=>{const u=a*(l/2-.08),v=b*(w/2-.08);return k.V([x+u*cos(g)-v*sin(g),z+u*sin(g)+v*cos(g)],y+h+.015)}),'#6b6a45')
  // Azaleas en las chicas; mata baja y arbusto en las grandes.
  if(!laminas)continue
  for(const t of G?[-.8,0,.8]:[0])arbusto(k,x+cos(g)*t,z+sin(g)*t,y+h-.03,matas[(i+(t>0?1:t<0?2:0))%4],G?1.1:1.15,(G&&t===0?1.25:.75)+(i*7%5)*.06)
  if(i%12===0)yield
 }
}
function* cerramiento(k,id,n){
 if(!n)return
 for(const [p,h,color,faja] of muros)for(let i=1;i<p.length;i++){
  const [a,b]=[p[i-1],p[i]],m=mezcla(a,b,.5);if(celdaDe(...m)!==id)continue
  const w=hypot(b[0]-a[0],b[1]-a[1]),g=atan2(b[1]-a[1],b[0]-a[0]),y=k.altura(...m)
  k.caja(m,y-.4,w,h+.4,.24,C,color,g);k.caja(m,y+h*.42,w+.02,h*.28,.28,'solid',faja,g);if(n===2)k.caja(m,y+h,w,.08,.34,C,'#8d8a82',g)
 }
 // Pórtico amarillo del parqueadero, sin nombre: las letras de la marca no se copian.
 if(id==='5_25'){const o=[1201.2,6199],y=k.altura(...o);for(const x of [-2.7,2.7])k.caja([o[0]+x,o[1]+x*.06],y,.18,4.6,.18,'solid','#2b2d31',.06);k.caja(o,y+3.7,5.6,1.05,.22,'solid','#d8cf2f',.06)}
 yield
}
// ---------- Bomba de la 24 ----------
const ejeBomba=(()=>{
 const r=bomba.cubierta,c=r.reduce(([x,z],p)=>[x+p[0]/r.length,z+p[1]/r.length],[0,0]);let m=0,g=0
 r.forEach((a,i)=>{const b=r[(i+1)%r.length],l=hypot(b[0]-a[0],b[1]-a[1]);if(l>m){m=l;g=atan2(b[1]-a[1],b[0]-a[0])}})
 return {c,g,l:m,w:133/m}
})()
const columnas=()=>{const {c,g,l}=ejeBomba;return [-.3,.3].map(t=>[c[0]+cos(g)*l*t,c[1]+sin(g)*l*t])}
function* estacion(k,n){
 const {c,g,l,w}=ejeBomba,y=k.altura(...c),u=[cos(g),sin(g)],P=(a,d)=>[c[0]+u[0]*a-u[1]*d,c[1]+u[1]*a+u[0]*d]
 k.suelo(bomba.piso,y+.3,C,'#8d8b85')
 k.caja(c,y+5,l,.95,w,'solid','#dd6a26',g);k.b.face('solid',[P(-l/2,-w/2),P(l/2,-w/2),P(l/2,w/2),P(-l/2,w/2)].map(p=>k.V(p,y+5)),'#e7e6e0');if(!n)return
 k.caja(c,y+5.35,l+.06,.28,w+.06,'solid','#f0efe9',g)
 for(const q of columnas()){
  for(const d of [-.35,.35]){const [x,z]=q;k.caja([x-u[1]*d,z+u[0]*d],y+.3,.28,4.75,.28,'solid','#e08a2c',g)}
  k.caja(q,y+.3,3.4,.18,1.1,C,'#b9b6ac',g)
  for(const t of [-1,1]){const p=[q[0]+u[0]*t,q[1]+u[1]*t];k.caja(p,y+.48,.8,1.65,.5,'solid','#e9e8e3',g);k.caja(p,y+1.4,.82,.5,.52,'solid','#dd6a26',g);if(n===2)k.caja(p,y+1.55,.5,.25,.54,'solid','#23282b',g)}
 }
 yield
}

export function* dibujar(b,t,n,d,altura,T,mats){
 const k=trazador(b,altura,T,n),id=t.id
 for(const l of edificios[id]??[]){yield* propio(k,l,n);yield}
 const f=laminas&&inglesas[id]
 if(laminas)materialesFamilia(T,mats)
 if(f)for(const p of d[1])if(f[p[0]]){const [clave,tapa,frentes,r]=f[p[0]];casa(b,n,[p[0],p[1],p[2],r],[clave,tapa,frentes],altura,T);yield}
 yield* rendija(k,id,n)
 yield* isla(k,id,n)
 yield* remates(k,id,n,T)
 yield* jardineras(k,id,n)
 yield* cerramiento(k,id,n)
 if(id===BOMBA)yield* estacion(k,n)
 // Puesto de guardia curvo en la esquina de la bodega del INPEC.
 if(id==='1_26'&&n){const o=[175.6,6496.6],y=k.altura(...o)-.2,G=n===2?12:6;k.b.rod(L,'#b57a57',k.V(o,y+3),k.V(o,y+4.6),1.5,1.5,G);k.b.rod('glass','#39444a',k.V(o,y+4.6),k.V(o,y+5.9),1.45,1.45,G);k.b.rod(C,'#6f675c',k.V(o,y+5.9),k.V(o,y+6.2),1.75,1.75,G);k.b.rod(L,'#a56c4b',k.V(o,y),k.V(o,y+3),.35,.35,G)}
}
