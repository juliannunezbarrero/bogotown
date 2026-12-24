// node source/prueba_guadalupe.mjs [--medir]
// Cima de Guadalupe: relieve contra IDECA, sin escalón con los cerros, santuario apoyado, recorrido a pie, vía rodable y peso.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
import * as T from '../dist/three.module.min.js'
globalThis.createImageBitmap??=async()=>({width:1024,height:4096,close(){}});globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const dist=new URL('../dist/',import.meta.url),fetchDeNode=globalThis.fetch,{abs,max,min,hypot,ceil}=Math
const dentro=(p,x,z)=>{let s=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
const medir=process.argv.includes('--medir')
globalThis.fetch=async u=>new Response(await readFile(fileURLToPath(new URL(String(u).split('?')[0],dist))))
const {altura,lejana,cargarRelieve,cargarPagina}=await import('../dist/relieve.js'),{enMapa}=await import('../dist/cobertura.js')
await cargarRelieve();for(const u of [5,6])for(const v of [11,12])await cargarPagina(u*768,v*768-115).catch(()=>{})
// 1. La cima tiene suelo propio, con la cota de IDECA (metros sobre 2.550), y su filo lejano también.
assert.ok(enMapa(4160,8480)&&enMapa(4262,8476),'la cima no tiene celdas')
const D=await import('../dist/guadalupeDatos.js'),S=await import('../dist/santuarioGuadalupe.js'),{CELDAS,libre}=await import('./guadalupe/celdas.mjs')
assert.equal(CELDAS.length,4)
const M=JSON.parse(gunzipSync(await readFile(new URL('guadalupe/mdt2025.json.gz',import.meta.url))));let suma=0,n=0,peor=0
for(let k=0;k<M.q.length;k++){const x=(M.g0+k%M.ancho)*8,z=(M.h0+Math.floor(k/M.ancho))*8-115;if(M.q[k]<0||x<4064||x>4384||z<8301||z>8621||libre(x,z)<14)continue;const e=abs(altura(x,z)-M.q[k]/40);suma+=e;n++;peor=max(peor,e)}
assert.ok(n>500&&suma/n<.25&&peor<4,`relieve: media ${(suma/n).toFixed(2)}, peor ${peor.toFixed(1)}`)
assert.ok(abs(altura(4152,8480)-721.8)<1.8,'cota de la cima')
let salto=0;for(const c of CELDAS){const [i,j]=c.split('_').map(Number);for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(!enMapa((i+a)*256,(j+b)*256-115))for(let t=-127;t<=127;t+=4){const x=i*256+a*127.5+b*t,z=j*256-115+b*127.5+a*t;salto=max(salto,abs(altura(x,z)-lejana(x,z)))}}
assert.ok(salto<2,'escalón con la malla de los cerros: '+salto.toFixed(1)+' m')
// 2. Proporciones de la foto y todo apoyado: 15 m de estatua sobre una portada de 8,4, zócalos por debajo del suelo.
assert.ok(abs(S.CORONA-S.PIE-15.3)<.2)
for(const suelo of [altura,lejana])for(const nivel of [0,2]){
 let cima=-1e9,ancho=[9,-9];const pies=new Map();for(const _ of S.santuario((p,c,tipo,N,b)=>{for(const [x,y,z] of p){assert.ok(Number.isFinite(x+y+z));if(tipo==='cal'){cima=max(cima,y);if(y>D.PISO+14){const s=D.aLocal(x,z)[0];ancho=[min(ancho[0],s),max(ancho[1],s)]}}const k=x.toFixed(1)+','+z.toFixed(1);pies.set(k,min(pies.get(k)??1e9,y))}assert.ok(p.length<5&&b.length===p.length)},nivel,suelo));
 assert.ok(abs(cima-D.PISO-S.CORONA)<.2,'coronilla');assert.ok(ancho[1]-ancho[0]>11&&ancho[1]-ancho[0]<14,'brazos abiertos')
 for(const [n,[s0,s1,d0,d1]] of Object.entries(S.cuerpos))if(nivel||!['oriental','galeria','garaje'].includes(n))for(const [s,d] of [[s0,d0],[s1,d0],[s1,d1],[s0,d1]]){const [x,z]=D.aMundo(s,d);assert.ok(pies.get(x.toFixed(1)+','+z.toFixed(1))<suelo(x,z)-.5,`${n} flota en ${s},${d}`)}
}
// Silueta: en la misma malla de las torres, sin costar más que la de Monserrate, apoyada y reconocible desde la ciudad.
const {torresLejanas}=await import('../dist/torresLejanas.js'),{santuarios,ID_MONSERRATE}=await import('../dist/santuariosLejanos.js'),{contraste,crece}=await import('./contrasteSantuario.mjs')
const {malla,registro}=torresLejanas(T,lejana,()=>({color:new T.Color(.5,.5,.5),azotea:0x888888})),control=registro.get(D.ID_GUADALUPE),yo=santuarios.find(s=>s.id===D.ID_GUADALUPE),I=malla.geometry.index,Q=malla.geometry.attributes.dato
assert.ok(control!==undefined&&santuarios[0].id===ID_MONSERRATE,'silueta de Guadalupe')
const costo=c=>{let n=0;for(let i=0;i<I.count;i+=3)n+=Q.getW(I.getX(i))===c;return n},lejos={guadalupe:costo(control),monserrate:costo(registro.get(ID_MONSERRATE))};assert.ok(lejos.guadalupe<=lejos.monserrate,'la silueta cuesta '+lejos.guadalupe)
// Desde (2697,8409), en la misma Circunvalar, la tapa el talud del cerro, también con el relieve de IDECA.
const SITIOS={'Circunvalar, vía a Choachí':[2720,8600],'Circunvalar, La Candelaria':[2640,8100],'Circunvalar, Las Aguas':[2560,7900],'Plaza de Bolívar':[1758,8908],'Séptima con 26':[1512,6882],'San Victorino':[1130,8480],'la 26, llegando del aeropuerto':[-6100,4100],'Simón Bolívar':[-2645,3963],Kennedy:[-7027.4,10951.8],'Portal del Tunal':[-3012,14938.9],'20 de Julio':[1094,12746],'la avioneta, a 400 m sobre Teusaquillo':[-900,5200,400]},medidas=[]
for(const [nombre,[x,z,alto=1.65]] of Object.entries(SITIOS)){
 const ojo=lejana(x,z)+alto,d=hypot(yo.x-x,yo.z-z);let asoma=0
 for(let k=0;k<=20;k++){const Y=D.PISO+k*S.CORONA/20;let libre=true;for(let s=40;s<d-30&&libre;s+=24){const t=s/d;libre=lejana(x+(yo.x-x)*t,z+(yo.z-z)*t)<ojo+(Y-ojo)*t}asoma+=libre/21}
 const px=720/2/Math.tan(35.5*Math.PI/180)*crece(d,yo.realce)/d,c=contraste(malla,control,yo,lejana,[x,z,alto]);medidas.push({nombre,d:Math.round(d),asoma:+asoma.toFixed(2),alto:+(px*S.CORONA).toFixed(1),brazos:+(px*12).toFixed(1),blancos:c.nube.blancos,nube:c.nube.contraste,despejado:c.despejado.contraste,oscuro:c.nube.oscuro})
}
if(medir){console.table(medidas);console.log('triángulos de la silueta',lejos)}
for(const m of medidas){assert.ok(m.asoma>.6,m.nombre+': la tapa el cerro');assert.ok(m.alto>=7&&m.brazos>=3.5,m.nombre+': se pierde de vista');assert.ok(m.blancos>=8&&m.despejado>=1.5&&m.nube>=1.05,`${m.nombre}: ${m.blancos} píxeles blancos, contraste ${m.despejado} con cielo azul y ${m.nube} con nube`)}
// Detrás no hay una loma inventada: nada gira con la cámara, y sobre los hombros de la Virgen sólo asoman las antenas.
for(let i=0;i<Q.count;i++)if(Q.getW(i)===control){assert.ok(Q.getX(i)>-1.1,'loma o árbol postizo detrás de la Virgen');const P=malla.geometry.attributes.position,[s,d]=D.aLocal(P.getX(i),P.getZ(i));if(P.getY(i)>D.PISO+S.PIE+9)assert.ok(abs(s-S.EJE[0])<7.5||D.antenas.some(a=>hypot(a[0]-P.getX(i),a[1]-P.getZ(i))<4),'algo tapa el cielo junto a la Virgen')}
// De noche brilla: el blanco lleva el baño entero y supera varias veces al cerro, que casi no recibe luz.
{let n=0,brillan=0;for(let i=0;i<Q.count;i++)if(Q.getW(i)===control&&Q.getX(i)>=0&&malla.geometry.attributes.tono.getY(i)>.6){n++;brillan+=Q.getX(i)>=.9}assert.ok(n>300&&brillan/n>.95,`baño de noche: ${brillan} de ${n}`)}
// El relevo no salta: hasta 800 m la silueta mide lo mismo que el modelo, y el realce empieza más allá de donde llegan las cuadras en vuelo (1.450 m).
assert.ok(crece(800,yo.realce)===1&&crece(1450,yo.realce)===crece(1450)&&malla.material.vertexShader.includes('smoothstep(1450.,2900.,distancia)'),'el relevo salta')
{const caja=(f)=>{const b=[1e9,-1e9,1e9,-1e9,1e9,-1e9];f((x,y,z)=>{b[0]=min(b[0],x);b[1]=max(b[1],x);b[2]=min(b[2],y);b[3]=max(b[3],y);b[4]=min(b[4],z);b[5]=max(b[5],z)});return b},de=n=>caja(p=>{for(const _ of S.estatua(q=>q.forEach(v=>p(...v)),n));}),[a,b]=[de(0),de(2)];a.forEach((v,i)=>assert.ok(abs(v-b[i])<.75,'la Virgen cambia de forma al relevarse: '+a.map((v,i)=>(v-b[i]).toFixed(2))))}
// Bajo cada piso el pasto no asoma, y tampoco queda un hueco donde caer al llegar de un viaje.
for(const t of D.terrazas){const X=t.p.map(p=>p[0]),Z=t.p.map(p=>p[1]);for(let x=min(...X);x<max(...X);x+=1.3)for(let z=min(...Z);z<max(...Z);z+=1.3){if(D.terrazas.find(o=>dentro(o.p,x,z))!==t)continue;const d=D.cotaTerraza(t,x,z)-altura(x,z);assert.ok(d>.1&&d<3.4,`${t.n} en ${x.toFixed(1)},${z.toFixed(1)}: el suelo queda ${d.toFixed(2)} m por debajo`)}}
globalThis.fetch=fetchDeNode
const {preparar}=await import('./prueba_carga.mjs'),{cargar,construirSector,limpiar}=await preparar(false)
try{
 // 3. Peso de cada celda, de cerca y de lejos: por debajo del santuario de Monserrate (13_29).
 const tri=async(id,n)=>{const g=await construirSector(id,n);return [Math.round(g.children.reduce((s,o)=>s+(o.geometry.index?.count??0)/3*(o.isInstancedMesh?o.count:1),0)),g.children.length]}
 const peso={};for(const id of ['13_29',...CELDAS])peso[id]=[await tri(id,0),await tri(id,2)]
 for(const id of CELDAS){assert.ok(peso[id][1][0]<=peso['13_29'][1][0],`${id} de cerca: ${peso[id][1][0]}`);assert.ok(peso[id][0][0]<=peso['13_29'][0][0],`${id} de lejos: ${peso[id][0][0]}`)}
 // 4. Anuncia el id de la silueta y se camina: plaza, andador, ventas, capilla vieja, patio, mirador y tarima.
 const G=await cargar('guadalupe'),{altura:suelo}=await cargar('relieve'),{pisosCerro}=await cargar('pisosCerro'),d={ids:[]}
 for(const _ of G.dibujar({face(){}},{id:'16_34'},0,d,null,T,{calMonserrate:{}}));assert.deepEqual(d.ids,[D.ID_GUADALUPE])
 G.cumbre();const capa=pisosCerro.find(c=>c.x0===4110);let paso=0,donde
 function andar(nombre,ruta,y){
  let [x,z]=ruta[0]
  for(const [X,Z] of ruta.slice(1)){
   const n=ceil(hypot(X-x,Z-z)/.2)
   for(let i=1;i<=n;i++){
    const a=x+(X-x)*i/n,c=z+(Z-z)*i/n,h=capa.piso(a,c,y)??suelo(a,c)+.28,lugar=`${nombre} ${a.toFixed(1)},${c.toFixed(1)}`
    assert.ok(abs(h-y)<.45,`${lugar}: escalón de ${(h-y).toFixed(2)}`);assert.ok(h>suelo(a,c)+.1,`${lugar}: el pasto tapa el piso`);assert.ok(!capa.choca(a,c,.3,h),`${lugar}: tropieza`)
    if(abs(h-y)>paso){paso=abs(h-y);donde=lugar}y=h
   }
   x=X;z=Z
  }
  return y
 }
 let y=andar('plaza',[[4152.4,8478],[4152.4,8492],[4158,8494],[4166,8497],[4160.6,8504.6],[4162.3,8509.8],[4164,8514]],D.PISO)
 y=andar('de la tarima al andador',[[4164,8514],[4162.3,8509.8],[4160.6,8504.6],[4158,8503],[4151,8502],[4149.6,8498.6],[4148.7,8488],[4147.4,8478],[4148.4,8468],[4149.8,8466]],y)
 y=andar('escalera a las ventas',[...D.escaleras[0].p.map(p=>p.slice(0,2)),[4156,8445.6],[4164.6,8438.6]],y)
 andar('escalera al atrio norte',[...D.escaleras[1].p.map(p=>p.slice(0,2)),[4166,8458],[4163.6,8464],[4163.6,8470],[4158,8473.4],[4153.6,8474.6]],D.escaleras[1].p[0][2])
 andar('de la vía a las ventas',[[4169.4,8437.4],[4166,8438],[4160,8440]],suelo(4169.4,8437.4)+.28)
 y=andar('paso al patio',[[4174,8498],[4178.6,8495],[4184,8490.4],[4190.4,8487.6],[4194,8480]],D.PISO)
 andar('al mirador',[[4194,8480],[4200,8470],[4206.4,8468],[4211,8464.8]],y)
 assert.ok(paso<.4,`escalón de ${paso.toFixed(2)} en ${donde}`)
 // Nadie atraviesa la portada ni se cae por el occidente.
 assert.ok(capa.choca(...D.aMundo(5.2,-.1),.3,D.PISO));assert.ok(capa.choca(4145.7,8472,.3,721.1)&&capa.choca(4148.3,8494,.3,721.9),'baranda occidental')
 // Los dos destinos del mapa del juego caen en suelo libre, y el del santuario sobre la plaza, mirando a la Virgen.
 {const {interiorMapa}=await import('../dist/cobertura.js'),texto=await readFile(new URL('juego.js',dist),'utf8'),destino=n=>{const i=texto.indexOf(`['${n}',`);assert.ok(i>0,'falta el destino '+n);return texto.slice(i,texto.indexOf(']',i)).split(',').slice(2).map(Number)}
  const [x,z,a]=destino('Santuario de Guadalupe · Santa Fe'),e=D.aMundo(...S.EJE),r=Math.atan2(e[0]-x,z-e[1]);assert.ok(interiorMapa(x,z)&&capa.piso(x,z,D.PISO)!==null&&!capa.choca(x,z,.4,D.PISO)&&abs(r-a)<.15,'llegada al santuario')
  const [u,w]=destino('Guadalupe · redondel y parqueadero');assert.ok(interiorMapa(u,w)&&!capa.choca(u,w,1,suelo(u,w)+.2)&&D.cajones.every(c=>hypot(c[0]-u,c[1]-w)>4))
  assert.ok((await readFile(new URL('mapa.js',dist),'utf8')).includes("'Santuario de Guadalupe · Santa Fe'"))}
 // 5. La vía se puede subir en carro: pendiente a lo largo y peralte moderados, del acceso al patio alto.
 let larga=0,peralte=0
 for(const v of D.vias){const q=D.trazo(v);for(let i=1;i<q.length;i++){const [a,b]=[q[i-1],q[i]],l=hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/l,w=(b[1]-a[1])/l,x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;larga=max(larga,abs(suelo(x+u*3,z+w*3)-suelo(x-u*3,z-w*3))/6);peralte=max(peralte,abs(suelo(x-w*2,z+u*2)-suelo(x+w*2,z-u*2))/4)}}
 // Sin lomos: cada 5 m la pendiente cambia menos de 2°, medida sobre el suelo que pisan las ruedas.
 let lomo=0,sitio='';{const q=D.vias.flatMap(D.trazo),puntos=[];for(let i=1;i<q.length;i++){const [a,b]=[q[i-1],q[i]],n=ceil(hypot(b[0]-a[0],b[1]-a[1]));for(let k=0;k<n;k++)puntos.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}
  const s=[0];for(let i=1;i<puntos.length;i++)s.push(s[i-1]+hypot(puntos[i][0]-puntos[i-1][0],puntos[i][1]-puntos[i-1][1]));const en=d=>{let i=1;while(i<s.length-1&&s[i]<d)i++;const t=(d-s[i-1])/(s[i]-s[i-1]||1),[a,b]=[puntos[i-1],puntos[i]];return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]},grados=d=>Math.atan((suelo(...en(d+5))-suelo(...en(d)))/5)*180/Math.PI
  const malos=[];for(let d=0;d+10<s.at(-1);d+=1){const c=abs(grados(d+5)-grados(d));if(c>lomo){lomo=c;sitio=en(d+5).map(v=>v.toFixed(0)).join()}if(c>2)malos.push(en(d+5).map(v=>v.toFixed(0)).join()+' '+c.toFixed(1))}if(medir&&malos.length)console.log('lomos',malos.join(' | '))}
 assert.ok(lomo<2,`lomo en la vía: ${lomo.toFixed(1)}° en ${sitio}`)
 assert.ok(larga<.42&&peralte<.42,`vía: pendiente ${larga.toFixed(2)}, peralte ${peralte.toFixed(2)}`)
 if(medir)console.log(peso)
 console.log('Guadalupe bien',{salto:+salto.toFixed(2),relieve:+(suma/n).toFixed(2),paso:+paso.toFixed(2),pendiente:+larga.toFixed(2),lomo:+lomo.toFixed(1),peralte:+peralte.toFixed(2)})
}finally{await limpiar?.()}
process.exit(0)
