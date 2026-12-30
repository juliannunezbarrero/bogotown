// Auditor de pasos a desnivel: cada cruce de OSM contra lo que el juego dibuja y deja recorrer.
//
//   node source/auditar_desniveles.mjs                        toda la ciudad, resumen por pantalla
//   node source/auditar_desniveles.mjs --caja x0,z0,x1,z1 [--todo]   sólo una zona
//   node source/auditar_desniveles.mjs --cruce <osm>          todo lo medido en los cruces de una vía de OSM
//   ... --json <archivo>                                      guarda el detalle, par por par
//   node source/auditar_desniveles.mjs --fijar                rehace source/datos/auditoria_desniveles.json y saca
//                                                             de desniveles_pendientes.json lo que ya se arregló
//   ... --fijar --aceptar-nuevos                              además anota las fallas nuevas (relieve u OSM nuevos)
//
// Los cruces salen de source/datos/cruces_osm.json (extraer_cruces_osm.py). No corrige nada.
// En cada cruce pasa un carro por la vía de arriba y otro por la de abajo, en los dos sentidos
// y por tres carriles, con las funciones del juego: nivelVial y permite (sacadas de pisos.js),
// offsetPuente, permitePuente, offsetPaso, permitePaso, offset94, chocaPilar, asignarNiveles y
// altura. Como todos los tableros y pasos de todos los módulos entran por viaductos.js,
// desniveles.js y hundido.js, un módulo nuevo que registre ahí su obra queda cubierto solo.
import {readFile,writeFile} from 'node:fs/promises'
import {existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {pathToFileURL} from 'node:url'

const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p).split('?')[0],dist)))
const {offsetPuente,permitePuente,tableros}=await import('../dist/viaductos.js')
const {asignarNiveles,excavado,offsetPaso,offsetPasoBus,pasoDeRuta,permitePaso,nombrePaso}=await import('../dist/desniveles.js')
const {offset94,permite94}=await import('../dist/hundido.js')
const {chocaPilar}=await import('../dist/apoyos.js')
const {altura,cargarPagina,cargarRelieve}=await import('../dist/relieve.js')
const {paginaUrbana,sectorUrbano}=await import('../dist/urbana.js')
const {sectoresNorte}=await import('../dist/extensionNorte.js')
const {datosPasarelas}=await import('../dist/pasarelasDatos.js')
const {ejesPeatonalesVirrey}=await import('../dist/virrey.js')
const {abs,atan2,ceil,cos,floor,hypot,max,min,sin}=Math

// Las dos reglas de nivel del jugador no se exportan: se toman del propio pisos.js, para que el
// auditor no se quede con una copia vieja. Si cambian de nombre, falla aquí y no en silencio.
const pisos=await readFile(new URL('pisos.js',dist),'utf8')
function tomar(nombre,sangria){
 const m=pisos.match(new RegExp('^'+sangria+'function '+nombre+'\\([\\s\\S]*?^'+sangria+'}','m'))
 if(!m)throw Error('pisos.js ya no tiene '+nombre+'(): actualizar source/auditar_desniveles.mjs')
 return m[0]
}
const {cerca94,nivelVial,permite}=Function('offset94','offsetPaso','offsetPuente','permitePuente','permite94','permitePaso','max',
 pisos.match(/^const cerca94=.*$/m)[0]+'\n'+tomar('nivelVial','')+'\n'+tomar('permite',' ')+'\nreturn {cerca94,nivelVial,permite}')(offset94,offsetPaso,offsetPuente,permitePuente,permite94,permitePaso,max)
const nivelBus=(x,z,a,previo)=>offsetPasoBus(x,z,a,previo)||offsetPuente(x,z,a,max(0,previo))

// ---- Medidas de juicio
export const LIMITES={
 separacion:1.5,   // m entre calzadas: menos es una calle a ras
 galibo:4,         // m libres mínimos; los reales de Bogotá van de 4,2 a 5,5
 pendiente:.16,    // sostenida en 8 m, sólo en la obra o su acceso; la 72 real tiene .12
 zanja:1.5,        // m que se hunde el terreno bajo una vía a ras
 loma:2,           // m que se levanta el terreno donde va la vía de abajo
 puente:15,        // m de largo desde los que se nota que un puente sobre el agua no está
 escalon:.6,       // m de salto entre dos pasos de 1 m
 tramo:130         // m que recorre el carro a cada lado del cruce
}
const LOSA=.91

// ---- Celdas: calzadas a ras (las que pinta ciudad.js)
const celdas=new Map(),paso32=(x,z)=>floor(x/32)*4096+floor(z/32)
const idCelda=(x,z)=>[floor((x+128)/256),floor((z+243)/256)]
const rutaCelda=(i,j)=>new URL('ciudad/'+(sectorUrbano(i,j)?'urbana/':sectoresNorte.has(i+'_'+j)?'norte/':'')+i+'_'+j+'.bin',dist)
export const enMapa=(x,z)=>existsSync(rutaCelda(...idCelda(x,z)))
// Dos relieves: SRTM del 2000, que trae los puentes como lomas, e IDECA 2025, que trae la zanja real
// de cada deprimido. El 23-dic-2026 todas las páginas urbanas eran SRTM. Para reconocerlo cuando esas
// páginas cambien, sin tocar este archivo, datos/relieve_srtm.json guarda la cota que tenía entonces
// el suelo en cada cruce y a 30 m: si ya no es la misma, ahí el relieve es nuevo.
const huellas=JSON.parse(await readFile(new URL('datos/relieve_srtm.json',import.meta.url)).catch(()=>'{}'))
const huella=(x,z)=>[altura(x,z),altura(x+30,z+30)].map(v=>+v.toFixed(2))
export function fuenteRelieve(x,z){
 const vieja=huellas[x+','+z]
 return vieja&&huella(x,z).every((v,k)=>abs(v-vieja[k])<=.02)?'SRTM':'IDECA'
}
// Franjas cuyo relieve corrigen aparte los puntos 1, 2 y 12 del backlog. Fuera de ellas, lo que
// depende de cotas SRTM queda marcado «con relieve viejo»: hay que volver a medirlo con IDECA.
const FRANJAS=[
 [[-265,6361],[95,6560],[1141,7093],[1405,7250],[1639,7342],[1921,7408],[2120,7422],[2220,7560]],
 [[-673,221],[-1292,1083],[-1564,1980],[-1643,2517],[-1259,3772],[-847,4728],[-486,5566],[-265,6361],[-346,6703],[-537,7598],[-669,8179],[-888,9239],[-2122,12043]],
 [[-3740,4800],[-3837,5140],[-3907,5460]]
]
export const enFranja=(x,z)=>FRANJAS.some(f=>f.slice(1).some(([X,Z],k)=>{
 const [a,b]=f[k],dx=X-a,dz=Z-b,t=max(0,min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
 return hypot(x-a-t*dx,z-b-t*dz)<180
}))
const marcarRelieve=r=>{
 // Que falte una pasarela, o que las dos vías vayan a ras, no depende de la cota del suelo.
 const depende=r.cat!=='peatonal'&&(r.estado!=='falta'||r.cat==='agua'||/zanja|loma/.test(r.fallas?.join()))
 if(r.relieve==='SRTM'&&depende&&!enFranja(r.x,r.z))r.relieveViejo=true
 return r
}
async function celda(i,j){
 const id=i+'_'+j
 if(celdas.has(id))return
 celdas.set(id,null)
 const ruta=rutaCelda(i,j)
 if(!existsSync(ruta))return
 const [vias]=JSON.parse(gunzipSync(await readFile(ruta)))
 asignarNiveles(vias,id)
 const red=new Map()
 for(const [cm,,nombre,path,,,nivel] of vias){
  if(abs(nivel||0)>=2)continue
  const w=cm/100
  for(let k=1;k<path.length;k++){
   const [x,z]=path[k-1].map(n=>n/10),[X,Z]=path[k].map(n=>n/10),dx=X-x,dz=Z-z,l2=dx*dx+dz*dz
   if(!l2)continue
   const s={x,z,dx,dz,l2,w,nombre,L:Math.sqrt(l2)}
   for(let a=floor((min(x,X)-w)/32);a<=floor((max(x,X)+w)/32);a++)for(let b=floor((min(z,Z)-w)/32);b<=floor((max(z,Z)+w)/32);b++){
    const c=a*4096+b
    if(!red.has(c))red.set(c,[])
    red.get(c).push(s)
   }
  }
 }
 celdas.set(id,red)
}
// Calzada pintada a ras en el punto y, con rumbo, en esa dirección.
function calzada(x,z,a,margen=0){
 const [i,j]=idCelda(x,z),k=paso32(x,z),u=sin(a),v=-cos(a)
 for(let p=-1;p<2;p++)for(let q=-1;q<2;q++)for(const s of celdas.get((i+p)+'_'+(j+q))?.get(k)||[]){
  const t=max(0,min(1,((x-s.x)*s.dx+(z-s.z)*s.dz)/s.l2))
  if(hypot(x-s.x-t*s.dx,z-s.z-t*s.dz)<=s.w+margen&&(a===undefined||abs(u*s.dx+v*s.dz)/s.L>.8))return s
 }
 return null
}
// Ejes de tableros, para saber de quién es la losa que se encontró.
const losas=new Map()
tableros.forEach((t,i)=>{for(let k=1;k<t[7].length;k++){
 const [x,z,h]=t[7][k-1],[X,Z,H]=t[7][k],dx=X-x,dz=Z-z,L=hypot(dx,dz)
 if(L<.01)continue
 const s={x,z,h,H,dx,dz,L,w:t[7][k][3]??t[3],i}
 for(let a=floor((min(x,X)-12)/32);a<=floor((max(x,X)+12)/32);a++)for(let b=floor((min(z,Z)-12)/32);b<=floor((max(z,Z)+12)/32);b++){
  const c=a*4096+b
  if(!losas.has(c))losas.set(c,[])
  losas.get(c).push(s)
 }
}})
// Losas en el rumbo de la vía cuyo eje pasa cerca del punto: [altura, distancia, tablero].
function losasEn(x,z,a){
 const r=[],u=sin(a),v=-cos(a)
 for(const s of losas.get(paso32(x,z))||[]){
  const t=max(0,min(1,((x-s.x)*s.dx+(z-s.z)*s.dz)/s.L**2)),d=hypot(x-s.x-t*s.dx,z-s.z-t*s.dz)
  if(d<=max(s.w,2)+1&&abs(u*s.dx+v*s.dz)/s.L>.9)r.push([s.h+(s.H-s.h)*t,d,s.i])
 }
 return r.sort((p,q)=>p[1]-q[1])
}

// ---- Recorridos
export async function cargarDatos(){
 const d=JSON.parse(await readFile(new URL('datos/cruces_osm.json',import.meta.url)))
 for(const v of Object.values(d.vias)){
  const p=[];let x=0,z=0,s=0
  for(let k=0;k<v[6].length;k+=2){
   const X=x+v[6][k],Z=z+v[6][k+1]
   if(k)s+=hypot(X-x,Z-z)/10
   x=X;z=Z;p.push([x/10,z/10,s])
  }
  v.ruta=p
 }
 return d
}
// El punto del recorrido donde está el cruce. Se busca en el tramo propio de la vía: una oreja
// prolongada pasa dos veces por el mismo sitio, arriba por el tablero y abajo por el lazo.
function proyectar({ruta,7:largo,8:desde},x,z){
 let mejor=[Infinity,0]
 for(let k=1;k<ruta.length;k++){
  if(ruta[k][2]<desde-2||ruta[k-1][2]>desde+largo+2)continue
  const [a,b,s]=ruta[k-1],[A,B,S]=ruta[k],dx=A-a,dz=B-b,l2=dx*dx+dz*dz||1,t=max(0,min(1,((x-a)*dx+(z-b)*dz)/l2))
  const d=hypot(x-a-t*dx,z-b-t*dz)
  if(d<mejor[0])mejor=[d,s+t*(S-s)]
 }
 return mejor[1]
}
function punto(ruta,s,lat=0){
 let k=1
 while(k<ruta.length-1&&ruta[k][2]<s)k++
 const [x,z,q]=ruta[k-1],[X,Z,Q]=ruta[k],L=Q-q||1,t=(s-q)/L,u=(X-x)/L,v=(Z-z)/L
 return [x+(X-x)*t-lat*v,z+(Z-z)*t+lat*u,atan2(u,-v)]
}
const carro=[0,1.33,-1.33],RADIO=.94
// Un carro por la ruta entre s0 y s1 (s1<s0: en contravía). `inicio` es el nivel con que arranca.
function manejar(ruta,s0,s1,lat,inicio,bus){
 const signo=s1>s0?1:-1,n=max(2,ceil(abs(s1-s0))),paso=(s1-s0)/n,perfil=[]
 let h=0,y=null,freno=null,pilas=false
 for(let k=0;k<=n;k++){
  const s=s0+k*paso,[x,z,a0]=punto(ruta,s,lat),a=signo>0?a0:a0+Math.PI
  if(k===0){
   h=inicio===1?max(0,offsetPuente(x,z,a,NaN)):inicio===-1?(cerca94(x,z)?offset94(x,z,a,-5.8):pasoDeRuta(x,z,a,bus)):0
   if(inicio&&!h)return null
  }else{
   if(!bus&&!permite(x,z,a,h)){freno=[s,h>.28?'se acaba el tablero':h<-.28?'muro del deprimido':'zanja o muro en la vía'];break}
   h=bus?nivelBus(x,z,a,h):nivelVial(x,z,a,h)
  }
  const Y=altura(x,z)+h
  if(y!==null&&abs(Y-y)>LIMITES.escalon+abs(paso)*.3){freno=[s,'escalón de '+abs(Y-y).toFixed(1)+' m'];perfil.push([s,Y,h,x,z]);break}
  // Los buses de TransMilenio no chocan con las pilas: sólo se anota que las hay en su carril.
  if(carro.some(q=>chocaPilar(x+sin(a)*q,z-cos(a)*q,RADIO,h))){if(!bus){freno=[s,'choca con una pila o un estribo'];break}if(h<.05)pilas=true}
  y=Y
  perfil.push([s,Y,h,x,z,!bus&&abs(h)<.1&&!calzada(x,z,undefined,.5)])
 }
 return {perfil,freno,inicio,lat,pilas}
}
// Los mejores recorridos de una vía por un cruce: prueba sentidos, carriles y arranques.
export function recorrer(via,x,z,arriba){
 const {ruta}=via,s=proyectar(via,x,z),fin=ruta.at(-1)[2],bus=via[0]==='bus'
 const a=max(0,s-LIMITES.tramo),b=min(fin,s+LIMITES.tramo),todos=[]
 const [px,pz,pa]=punto(ruta,s),hayPaso=!arriba&&(pasoDeRuta(px,pz,pa,bus)<0||cerca94(px,pz))
 buscar:for(const signo of via[5]?[1]:[1,-1])for(const inicio of [0,1,-1])for(const lat of [0,1.4,-1.4]){
  const r=manejar(ruta,signo>0?a:b,signo>0?b:a,lat,inicio,bus)
  if(!r)continue
  const q=r.perfil.reduce((m,p)=>abs(p[0]-s)<abs(m[0]-s)?p:m,[Infinity])
  r.llega=abs(q[0]-s)<1.5
  r.y=q[1];r.h=q[2];r.completo=!r.freno
  r.avance=r.perfil.length/(b-a+1)
  todos.push(r)
  // Por el centro, desde la calle, completo y en su nivel: no hay nada mejor que buscar.
  if(r.completo&&r.llega&&!inicio&&!lat&&(arriba?r.h>1:r.h<-1||!hayPaso))break buscar
 }
 // Gana el que pasa por el cruce en el nivel que le toca; después, el que llega más lejos.
 const nota=r=>(r.llega?100+(arriba?1:-1)*max(-12,min(12,r.h))*3:0)+(r.completo?20:10*r.avance)-(r.lat?.5:0)-(r.inicio?.4:0)
 todos.sort((p,q)=>nota(q)-nota(p))
 return {s,mejor:todos[0],todos}
}
// Lo más empinado en 8 m, sólo donde hay obra.
function empinado(perfil){
 let peor=[0,0]
 const obra=perfil.filter(p=>abs(p[2])>.4).map(p=>p[0])
 if(!obra.length)return peor
 const a=min(...obra)-10,b=max(...obra)+10
 for(let k=8;k<perfil.length;k++){
  const [s,y]=perfil[k-8],[S,Y]=perfil[k]
  if(min(s,S)<a||max(s,S)>b)continue
  const g=abs(Y-y)/abs(S-s||1)
  if(g>peor[0])peor=[g,perfil[k-4][0]]
 }
 return peor
}
// Cuánto se hunde (o se levanta, negativo) el terreno en el cruce respecto a la cuerda de sus lados.
function zanja(ruta,s){
 const fin=ruta.at(-1)[2],y=q=>{const [x,z]=punto(ruta,q);return altura(x,z)}
 const e=[y(max(0,s-4)),y(s),y(min(fin,s+4))]
 let r=0
 for(const d of [25,40,60,90]){
  if(s-d<0||s+d>fin)continue
  const c=(y(s-d)+y(s+d))/2,v=c-min(...e)>0?c-min(...e):c-max(...e)
  if(abs(v)>abs(r))r=v
 }
 return r
}
const red=(v,n=1)=>v==null||!Number.isFinite(v)?null:+v.toFixed(n)
export const ORDEN=['falta','al revés','cortado','no se recorre','loma falsa','gálibo malo','pendiente absurda','sin tablero','bien']

export async function preparar(puntos){
 const paginas=new Map(),faltan=new Set()
 for(const [x,z] of puntos)for(const [u,v] of [[0,0],[-140,0],[140,0],[0,-140],[0,140]]){
  const X=x+u,Z=z+v
  paginas.set(Math.round(X/768)*256+Math.round((Z+115)/768),[X,Z])
  const [p,q]=idCelda(X,Z)
  for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)faltan.add((p+a)+'_'+(q+b))
 }
 for(const [x,z] of paginas.values())await cargarPagina(x,z).catch(()=>{})
 for(const id of faltan)await celda(...id.split('_').map(Number))
}

export function juzgar(datos,[x,z,sup,inf,cat]){
 const S=datos.vias[sup],I=datos.vias[inf],fallas=[],nota=[]
 const r={x,z,cat,sup:+sup,inf:+inf,arriba:S[1]||S[2],abajo:I[1]||I[2],relieve:fuenteRelieve(x,z)}
 const pone=(estado,texto)=>fallas.push([estado,texto])
 const agua=I[0]==='agua'||I[0]==='tren',volador=S[0]==='tren'
 const A=volador?null:recorrer(S,x,z,true),B=agua?null:recorrer(I,x,z,false)
 const [px,pz,pa]=A?punto(S.ruta,A.s):[x,z,0],[qx,qz,qa]=B?punto(I.ruta,B.s):[x,z,0]
 const losaA=A?losasEn(px,pz,pa).filter(l=>l[0]>.5):[],losaB=B?losasEn(qx,qz,qa).filter(l=>l[0]>.5):[]
 const llegaA=A?.mejor?.llega,llegaB=B?.mejor?.llega
 const yA=llegaA?A.mejor.y:null,yB=llegaB?B.mejor.y:null,hA=llegaA?A.mejor.h:null,hB=llegaB?B.mejor.h:null
 r.hArriba=red(hA,2);r.hAbajo=red(hB,2)
 // Positivo: el terreno se hunde en el cruce, a lo largo de cada vía. Negativo: se levanta.
 if(A)r.zanjaArriba=red(zanja(S.ruta,A.s))
 if(B)r.zanjaAbajo=red(zanja(I.ruta,B.s))
 if(r.relieve==='SRTM'&&r.zanjaAbajo<-LIMITES.loma&&hB>-.5)pone('loma falsa','la vía de abajo sube '+(-r.zanjaAbajo)+' m sobre un relieve SRTM')
 if(agua){
  // Sobre un canal o una quebrada basta con que la vía no se caiga al cauce.
  if(yA===null)pone(losaA.length?'no se recorre':'cortado','arriba: '+(A.mejor?.freno?.[1]??'sin recorrido'))
  else if(hA<.5&&r.zanjaArriba>LIMITES.zanja)pone('falta','la vía baja '+r.zanjaArriba+' m al cauce')
  // Se puede pasar, pero el puente no está: una quebrada en un tubo no lo necesita, un río o un canal sí.
  else if(I[0]==='agua'&&/river|canal/.test(I[2])&&S[7]>=LIMITES.puente&&hA<.05&&!losasEn(px,pz,pa).length)pone('sin tablero','cruza el agua a ras; el puente real mide '+S[7]+' m')
 }else if(volador){
  if(hB>=-.5)pone('falta','tren arriba y calle a ras')
 }else{
  if(yA===null)pone(losaA.length?'no se recorre':'cortado','arriba: '+(A.mejor?.freno?.[1]??'sin recorrido'))
  if(yB===null)pone('no se recorre','abajo: '+(B.mejor?.freno?.[1]??'sin recorrido'))
  const dif=yA!==null&&yB!==null?yA-yB:null
  r.separacion=red(dif,2)
  if(dif!==null){
   const libre=dif-(hA>.5?LOSA:.18)
   if(dif<=-LIMITES.separacion||hA<.5&&losaB.some(l=>l[0]>2&&l[1]<2.5)&&!losaA.length)
    pone('al revés',r.arriba+' queda por debajo de '+r.abajo)
   else if(dif<LIMITES.separacion){
    const zona=max(r.zanjaAbajo,r.zanjaArriba)>LIMITES.zanja?', dentro de una zanja del relieve':fallas.some(f=>f[0]==='loma falsa')?', sobre una loma del relieve':''
    fallas.length=0
    pone('falta','las dos a ras'+zona)
   }else{
    r.galibo=red(libre,2)
    if(libre<LIMITES.galibo)pone('gálibo malo',libre.toFixed(1)+' m libres')
   }
  }
 }
 if(!fallas.some(f=>f[0]==='falta'))for(const [q,via,rol] of [[A,S,'arriba'],[B,I,'abajo']]){
  if(!q?.mejor?.llega)continue
  const {freno,perfil}=q.mejor
  if(freno){
   const [X,Z]=punto(via.ruta,freno[0])
   pone(/tablero|escalón/.test(freno[1])?'cortado':'no se recorre',`${rol}: ${freno[1]} a ${abs(freno[0]-q.s).toFixed(0)} m, en ${X.toFixed(0)},${Z.toFixed(0)}`)
  }
  const [g,s]=empinado(perfil)
  r[rol==='arriba'?'pendArriba':'pendAbajo']=red(100*g,0)
  if(g>LIMITES.pendiente){const [X,Z]=punto(via.ruta,s);pone('pendiente absurda',`${rol}: ${(100*g).toFixed(0)} % en ${X.toFixed(0)},${Z.toFixed(0)}`)}
  const sin=via[0]==='veh'?perfil.filter(p=>p[5]&&abs(p[0]-q.s)<LIMITES.tramo-10).length:0
  if(q.mejor.pilas&&!q.mejor.lat)nota.push(rol+': pilas en el carril de TransMilenio')
  if(sin>12)nota.push(`${rol}: ${sin} m sin calzada pintada`)
 }
 // La copia a ras de una vía elevada, que se sigue pintando debajo de su tablero.
 if(A&&hA>2&&S[0]==='veh'&&S[1]&&!cerca94(px,pz)&&calzada(px,pz,pa,-1)?.nombre===S[1])nota.push('la vía de arriba se pinta también a ras')
 if(losaA.length)r.tablero=tableros[losaA[0][2]][0]
 fallas.sort((p,q)=>ORDEN.indexOf(p[0])-ORDEN.indexOf(q[0]))
 r.estado=fallas[0]?.[0]??'bien'
 if(fallas.length)r.fallas=fallas.map(f=>f.join(': '))
 if(nota.length)r.nota=nota
 return r
}

// Puentes y túneles que en OSM no cruzan nada: tramos de un intercambio, vanos sobre zonas verdes.
function juzgarSuelto(datos,[x,z,id,cat]){
 const S=datos.vias[id],tunel=S[4]==='tunel',q=recorrer(S,x,z,!tunel),[px,pz,pa]=punto(S.ruta,q.s),fallas=[]
 const r={x,z,cat,sup:tunel?0:+id,inf:tunel?+id:0,arriba:tunel?'(nada en OSM)':S[1]||S[2],abajo:tunel?S[1]||S[2]:'(nada en OSM)',relieve:fuenteRelieve(x,z)}
 const h=q.mejor?.llega?q.mejor.h:null,hundida=red(zanja(S.ruta,q.s))
 r[tunel?'hAbajo':'hArriba']=red(h,2);r[tunel?'zanjaAbajo':'zanjaArriba']=hundida
 if(h===null)fallas.push(['cortado',q.mejor?.freno?.[1]??'sin recorrido'])
 else if(tunel){if(h>-1.5&&hundida<LIMITES.zanja)fallas.push(['falta','el túnel va a ras'])}
 else if(h<.05&&!losasEn(px,pz,pa).length){
  if(hundida>LIMITES.zanja)fallas.push(['falta','la vía baja '+hundida+' m donde va el puente'])
  else if(S[7]>=LIMITES.puente)fallas.push(['sin tablero','el puente real mide '+S[7]+' m y la vía va a ras'])
 }
 r.estado=fallas[0]?.[0]??'bien'
 if(fallas.length)r.fallas=fallas.map(f=>f.join(': '))
 return r
}

// ---- Peatonales: planta contra las pasarelas y los pasos del juego
const pasarelas=[]
for(const [nombre,,,piezas] of datosPasarelas)for(const [,,p] of piezas)pasarelas.push({nombre,p})
for(const p of ejesPeatonalesVirrey)pasarelas.push({nombre:'Canal El Virrey',p})
// La ciclorruta que hace parte de un puente es una losa más (la 116 sobre la Autopista).
for(const [grupo,nombre,,,,,,p] of tableros)if(nombre==='Ciclorruta central')pasarelas.push({nombre:grupo+' · '+nombre,p})
function cercaDe(lista,x,z,r){
 for(const q of lista)for(let k=1;k<q.p.length;k++){
  const [a,b]=q.p[k-1],[A,B]=q.p[k],dx=A-a,dz=B-b,t=max(0,min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)))
  if(hypot(x-a-t*dx,z-b-t*dz)<r)return q
 }
}
function juzgarPeatonal(datos,[x,z,sup,inf,cat]){
 const S=datos.vias[sup],I=datos.vias[inf],q=cercaDe(pasarelas,x,z,9)
 const r={x,z,cat,sup:+sup,inf:+inf,arriba:S[1]||S[2],abajo:I[1]||I[2],relieve:fuenteRelieve(x,z),estado:'bien'}
 if(S[0]==='ped'){if(q)r.pasarela=q.nombre;else{r.estado='falta';r.fallas=['falta: sin pasarela a menos de 9 m']}}
 else{
  // El peatón cruza por debajo: sirve un tablero vial encima, un paso o un túnel.
  const s=proyectar(S,x,z),[px,pz,pa]=punto(S.ruta,s)
  if(!(losasEn(px,pz,pa).some(l=>l[0]>1.8)||q||excavado(x,z,1)||nombrePaso(x,z))){r.estado='falta';r.fallas=['falta: el peatón cruza a ras']}
 }
 return r
}

// Una sola vez, sobre el relieve viejo (23-dic-2026): node source/auditar_desniveles.mjs --huella
async function guardarHuella(){
 const datos=await cargarDatos(),r={}
 await cargarRelieve()
 for(const [x,z] of [...datos.cruces,...datos.sueltos].sort((a,b)=>floor(a[0]/768)-floor(b[0]/768)||a[1]-b[1]))if(enMapa(x,z)&&paginaUrbana(Math.round(x/768),Math.round((z+115)/768))){
  for(const q of [0,30])await cargarPagina(x+q,z+q).catch(()=>{})
  r[x+','+z]=huella(x,z)
 }
 await writeFile(new URL('datos/relieve_srtm.json',import.meta.url),JSON.stringify(r))
 console.log(Object.keys(r).length,'cruces sobre SRTM')
}

// ---- Un paso a desnivel son muchos pares de OSM (calzadas, carriles de TransMilenio, enlaces):
// se juntan los del mismo par de vías a menos de 110 m.
export function agrupar(salida){
 const grupos=new Map()
 for(const r of [...salida].sort((a,b)=>a.x-b.x||a.z-b.z)){
  const k=[r.cat,r.arriba,r.abajo].join('|'),lista=grupos.get(k)??grupos.set(k,[]).get(k)
  const g=lista.find(g=>g.some(q=>hypot(q.x-r.x,q.z-r.z)<110))
  if(g)g.push(r);else lista.push([r])
 }
 return [...grupos.values()].flat().map(g=>{
  const peor=g.reduce((a,b)=>ORDEN.indexOf(b.estado)<ORDEN.indexOf(a.estado)?b:a),estados={}
  for(const r of g)estados[r.estado]=(estados[r.estado]||0)+1
  return {x:Math.round(g.reduce((n,r)=>n+r.x,0)/g.length),z:Math.round(g.reduce((n,r)=>n+r.z,0)/g.length),
   cat:peor.cat,arriba:peor.arriba,abajo:peor.abajo,estado:peor.estado,estados,
   causa:peor.fallas?.[0],h:[peor.hArriba,peor.hAbajo],suelo:[peor.zanjaArriba,peor.zanjaAbajo],
   relieve:peor.relieve,relieveViejo:g.some(r=>r.relieveViejo)||undefined,
   notas:[...new Set(g.flatMap(r=>r.nota||[]))],sup:[...new Set(g.map(r=>r.sup))].filter(Boolean),inf:[...new Set(g.map(r=>r.inf))].filter(Boolean)}
 })
}

// `filtro` recibe [x,z,arriba,abajo,categoría]. El metro va aparte: no está construido.
export async function auditar(filtro=()=>true){
 const datos=await cargarDatos(),salida=[],zonas=new Map()
 await cargarRelieve()
 // Por zonas de 768 m, para que las páginas de relieve alcancen en memoria.
 // Un suelto va como un cruce sin pareja: [x,z,vía,null,categoría].
 for(const c of [...datos.cruces,...datos.sueltos.map(([x,z,id,cat])=>[x,z,id,null,cat==='obra'?cat:cat==='servicio'?'sótano':'suelto'])]){
  if(c[4]==='metro'||!filtro(c)||!enMapa(c[0],c[1]))continue
  const k=floor(c[0]/768)+'_'+floor(c[1]/768)
  if(!zonas.has(k))zonas.set(k,[])
  zonas.get(k).push(c)
 }
 for(const [,lista] of [...zonas].sort()){
  await preparar(lista)
  for(const c of lista)salida.push(marcarRelieve(c[3]===null?juzgarSuelto(datos,[c[0],c[1],c[2],c[4]]):c[4]==='peatonal'?juzgarPeatonal(datos,c):juzgar(datos,c)))
 }
 return salida
}

// ---- Pendientes conocidos, por par de vías de OSM. La prueba falla si aparece uno que no está aquí.
export const clavePar=r=>r.sup+'-'+r.inf
const rutaPendientes=new URL('datos/desniveles_pendientes.json',import.meta.url)
export const leerPendientes=async()=>JSON.parse(await readFile(rutaPendientes))
// Las obras de OSM no cuentan: cambian de una semana a otra.
export const cuentaEnPrueba=c=>(c[4]??c.cat)!=='obra'
export function comparar(salida,pendientes){
 const malos=new Set(),nuevos=[]
 for(const r of salida)if(cuentaEnPrueba(r)&&r.estado!=='bien')malos.add(clavePar(r))
 const lista=new Set(Object.values(pendientes).flat())
 for(const r of salida)if(cuentaEnPrueba(r)&&r.estado!=='bien'&&!lista.has(clavePar(r)))nuevos.push(r)
 return {nuevos,arreglados:[...lista].filter(k=>!malos.has(k))}
}
async function fijar(salida,aceptar){
 const antes=await leerPendientes().catch(()=>null),conocidos=new Set(Object.values(antes??{}).flat()),por={}
 for(const r of salida){
  if(!cuentaEnPrueba(r)||r.estado==='bien'||antes&&!aceptar&&!conocidos.has(clavePar(r)))continue
  const k=r.cat+' · '+r.estado
  ;(por[k]??=new Set()).add(clavePar(r))
 }
 await writeFile(rutaPendientes,'{\n'+Object.keys(por).sort().map(k=>JSON.stringify(k)+':'+JSON.stringify([...por[k]].sort())).join(',\n')+'\n}\n')
}

if(import.meta.url===pathToFileURL(process.argv[1]).href){
 const arg=process.argv.slice(2)
 if(arg.includes('--huella')){await guardarHuella();process.exit()}
 const valor=n=>arg.includes(n)?arg[arg.indexOf(n)+1]:null
 const caja=valor('--caja')?.split(',').map(Number),id=valor('--cruce'),t=performance.now()
 const salida=await auditar(c=>(!caja||c[0]>=caja[0]&&c[1]>=caja[1]&&c[0]<=caja[2]&&c[1]<=caja[3])&&(!id||c[2]==id||c[3]==id))
 const contar=lista=>{
  const n={}
  for(const r of lista){const c=n[r.cat]??={};c[r.estado]=(c[r.estado]||0)+1;if(r.relieveViejo)c['con relieve viejo']=(c['con relieve viejo']||0)+1}
  return n
 }
 if(id||arg.includes('--todo'))console.log(salida.map(r=>JSON.stringify(r)).join('\n'))
 const grupos=agrupar(salida).sort((a,b)=>a.cat<b.cat?-1:a.cat>b.cat?1:ORDEN.indexOf(a.estado)-ORDEN.indexOf(b.estado)||a.x-b.x||a.z-b.z)
 console.log('Pares de vías');console.table(contar(salida))
 console.log('Pasos (mismo par de nombres a menos de 110 m)');console.table(contar(grupos))
 console.log(((performance.now()-t)/1000).toFixed(1)+' s')
 if(valor('--json'))await writeFile(valor('--json'),JSON.stringify(salida))
 if(!caja&&!id){
  if(arg.includes('--fijar')){
   await fijar(salida,arg.includes('--aceptar-nuevos'))
   await writeFile(new URL('datos/auditoria_desniveles.json',import.meta.url),'{"pares":'+JSON.stringify(contar(salida))+',\n"pasos":'+JSON.stringify(contar(grupos))+',\n"cruces":[\n'+grupos.map(g=>JSON.stringify(g)).join(',\n')+'\n]}\n')
   console.log('Escritos source/datos/auditoria_desniveles.json y desniveles_pendientes.json')
  }
  const {nuevos,arreglados}=comparar(salida,await leerPendientes().catch(()=>({})))
  console.log(nuevos.length,'nuevos sin anotar;',arreglados.length,'pendientes ya arreglados')
 }
}
