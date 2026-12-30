// node source/prueba_rebusque.mjs
// El modo «Vida bogotana» sin navegador: guardado, plata, pan, deuda, demanda, azar, los puestos sobre datos reales y
// diez días jugados con varias maneras de pensar. Al final, entrar y salir no toca la plata del juego normal.
import assert from 'node:assert/strict'
import {copyFile,mkdtemp,readFile,readdir,rm,writeFile} from 'node:fs/promises'
import {existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {BARRIOS,TIPOS,INSUMOS,PRECIOS,SEG_HORA,ritmo,precioInsumo,nueva,leer,comprar,tic,atender,cerrar,siguiente,clima,arriendo,enPuesto,puestoDe} from '../dist/rebusqueLogica.js'

const barrios=Object.keys(BARRIOS)
assert.deepEqual(barrios,['centro','chapinero','kennedy','bolivar'])
for(const b of Object.values(BARRIOS))assert.ok(b.esquinas.length>=3)

// Azar con semilla: la misma partida sale igual; entre muchas salen los cuatro barrios.
assert.deepEqual(nueva(7),nueva(7))
assert.equal(new Set(Array.from({length:60},(_,i)=>nueva(i+1).barrio)).size,4)
{const a=nueva(3),b=nueva(3);for(const e of [a,b])for(let i=0;i<900;i++)tic(e,.25,true);assert.deepEqual(a,b)}

// Guardado: ida y vuelta, y lo dañado o de otra versión no se carga.
{const e=nueva(5);e.plata=123;assert.deepEqual(leer(JSON.stringify(e)),e)}
for(const mal of [null,'','{','[]','null','{"v":0,"barrio":"centro"}','{"v":1,"barrio":"marte","dia":1,"plata":0}','{"v":1,"barrio":"centro","dia":1,"plata":"mucha"}','{"v":1,"barrio":"centro","dia":-2,"plata":0}','{"v":1,"barrio":"toString","dia":1,"plata":0}'])
 assert.equal(leer(mal),null,String(mal))
{const e=leer('{"v":1,"barrio":"kennedy","dia":3,"plata":900}') // guardado a medias: se completa
 assert.equal(e.hora,5);assert.equal(e.inventario.pan,0);assert.equal(e.clientela,1)
 assert.equal(e.precio,1);assert.doesNotThrow(()=>tic(e,.25,true))}
{const e=leer('{"v":1,"barrio":"centro","dia":2,"plata":10,"esquina":99,"precio":-4,"hora":999,"deuda":-5,"inventario":{"pan":-3},"clientela":9}')
 assert.deepEqual([e.esquina,e.precio,e.hora,e.deuda,e.inventario.pan],[0,1,22,0,0]);assert.equal(e.clientela,1.6)}

// Surtir: se paga el paquete; después de las 7 sale más caro; sin plata no hay compra, salvo el fiado para no quedar varado.
{const e=nueva(1),antes=e.plata
 assert.equal(comprar(e,'pan'),'pagado');assert.equal(e.inventario.pan,INSUMOS.pan.paquete);assert.equal(e.plata,antes-INSUMOS.pan.precio)
 assert.equal(comprar(e,'helado'),null)
 e.hora=12;assert.ok(precioInsumo(e,'pan')>INSUMOS.pan.precio)
 e.plata=0;assert.equal(comprar(e,'pan'),null);assert.equal(comprar(e,'agua'),null)
 assert.equal(comprar(e,'cafe'),'fiado');assert.ok(e.deuda>0);assert.equal(e.plata,0)
 assert.equal(comprar(e,'cafe'),null,'fiado sólo si no le queda')
}

// Atender: descuenta lo que pide; si no hay, la persona se va y la clientela lo nota.
{const e=nueva(2);e.inventario={cafe:1,vasos:1,agua:0,pan:0}
 e.cola=[{pide:'tinto',espera:9,paciencia:9},{pide:'agua',espera:9,paciencia:9}]
 const plata=e.plata,c=e.clientela
 assert.equal(atender(e).venta,PRECIOS[1].tinto);assert.equal(e.plata,plata+PRECIOS[1].tinto);assert.ok(e.clientela>c)
 assert.equal(atender(e),null,'sirviendo: toca esperar')
 e.ocupado=0;const d=e.clientela;assert.equal(atender(e).falta,'agua');assert.ok(e.clientela<d);assert.equal(e.cola.length,0)
 assert.equal(atender(e),null)
}
// Con ñapa se va un pan de más y la clientela sube más.
{const a=nueva(2),b=nueva(2);for(const e of [a,b]){e.inventario={cafe:5,vasos:5,agua:0,pan:5};e.cola=[{pide:'tinto',espera:9,paciencia:9}]}
 b.napa=true;atender(a);atender(b);assert.equal(b.inventario.pan,4);assert.ok(b.clientela>a.clientela)}
// Paciencia: quien espera de más se va. Sin puesto atendido nadie llega.
{const e=nueva(4);e.hora=8;e.cola=[{pide:'tinto',espera:.1,paciencia:9}];const r=tic(e,.2,true);assert.equal(r.idos,1);assert.equal(e.hoy.perdidos,1)}
{const e=nueva(4);e.hora=8;for(let i=0;i<200;i++)tic(e,.25,false);assert.equal(e.cola.length,0);assert.ok(e.hora>8)}
assert.equal(enPuesto(nueva(1),...(()=>{const e=nueva(1),q=BARRIOS[e.barrio].esquinas[0];return [q.x+1,q.z]})()),true)
assert.equal(enPuesto(nueva(1),0,0),false)

// Demanda por hora: la del paradero es de madrugada, la de oficinas a media jornada; de noche no hay nadie.
assert.ok(ritmo('paradero',8,1,'frio',1)>ritmo('oficinas',8,1,'frio',1))
assert.ok(ritmo('oficinas',13,1,'frio',1)>ritmo('paradero',13,1,'frio',1))
assert.ok(ritmo('parque',18,1,'frio',1)>ritmo('oficinas',18,1,'frio',1))
assert.equal(ritmo('paradero',21,1,'frio',1),0)
for(const t of Object.keys(TIPOS))assert.ok(ritmo(t,8,0,'frio',1)>ritmo(t,8,2,'frio',1),'lo caro espanta')
assert.ok(ritmo('parque',13,1,'lluvia',1)<ritmo('parque',13,1,'sol',1))
assert.equal(new Set(Array.from({length:40},(_,i)=>clima({semilla:9,dia:i+1}))).size,3)

// Cierre: el pan se pierde, lo demás queda; si no alcanza queda deuda y la partida sigue.
{const e=nueva(6);e.inventario={cafe:3,vasos:4,agua:2,pan:8};e.plata=100000
 const c=cerrar(e);assert.equal(c.panPerdido,8);assert.deepEqual(e.inventario,{cafe:3,vasos:4,agua:2,pan:0});assert.equal(e.fase,'cuentas')
 assert.equal(e.plata,100000-arriendo(e));assert.equal(e.deuda,0);assert.deepEqual(cerrar(e),c,'cerrar dos veces no cobra dos veces')
 const antes=arriendo(e);siguiente(e);assert.deepEqual([e.dia,e.hora,e.fase],[2,5,'dia']);assert.ok(arriendo(e)>antes);siguiente(e);assert.equal(e.dia,2)}
{const e=nueva(6);e.plata=1000;const c=cerrar(e);assert.equal(e.plata,0);assert.ok(e.deuda>0);assert.equal(c.falto,arriendo(e)-1000)
 assert.ok(e.clientela<1);siguiente(e);const deuda=e.deuda;e.plata=1e6;cerrar(e);assert.equal(e.deuda,0);assert.equal(e.plata,1e6-arriendo(e)-deuda-Math.round(deuda*.1))}
{const e=nueva(8);e.plata=0;e.inventario={cafe:0,vasos:0,agua:0,pan:0};for(let d=0;d<30;d++){cerrar(e);siguiente(e)}
 assert.ok(e.inventario.cafe>0&&e.inventario.vasos>0,'siempre hay con qué arrancar');assert.ok(e.deuda<=arriendo(e)*2+1e4,'la deuda tiene tope')}
// El reloj no pasa de las 10 p. m.; un día son unos 12 minutos.
assert.ok(Math.abs(17*SEG_HORA-720)<1)
{const e=nueva(1);for(let i=0;i<4000;i++)tic(e,.25,false);assert.equal(e.hora,22)}

// --- Diez días, varias maneras de pensar -----------------------------------------------------
const PASO=.25
// Paquete a paquete de lo que más falte, para que la plata no se vaya toda en una sola cosa.
function surtir(e,quiero){
 const quedan=Object.keys(quiero),lleno=k=>e.inventario[k]/(quiero[k]||1)
 while(quedan.length){
  const k=quedan.reduce((a,b)=>lleno(b)<lleno(a)?b:a)
  if(lleno(k)>=1||!comprar(e,k))quedan.splice(quedan.indexOf(k),1)
 }
}
function jugar({esquina,precio,compra,napa},semilla,barrio){
 const e=nueva(semilla,barrio);let lejos=0
 for(let d=0;d<10;d++){
  if(napa!==undefined)e.napa=napa;surtir(e,compra(e))
  while(e.hora<22){
   const q=esquina(e),p=precio(e,q)
   if(q!==e.esquina){const a=BARRIOS[e.barrio].esquinas[e.esquina],b=BARRIOS[e.barrio].esquinas[q];lejos=Math.hypot(a.x-b.x,a.z-b.z)/4;e.esquina=q;e.cola=[]}
   e.precio=p
   tic(e,PASO,lejos<=0);lejos-=PASO
   if(lejos<=0)atender(e)
  }
  cerrar(e);siguiente(e)
 }
 return e.plata-e.deuda+e.inventario.cafe*INSUMOS.cafe.precio/INSUMOS.cafe.paquete+e.inventario.vasos*INSUMOS.vasos.precio/INSUMOS.vasos.paquete+e.inventario.agua*INSUMOS.agua.precio/INSUMOS.agua.paquete
}
const fija=v=>()=>v
const siempre=(cafe,vasos,agua,pan)=>fija({cafe,vasos,agua,pan})
// Quien piensa mira el clima al surtir, cambia de esquina por franja y pone el precio según quién pasa.
const tiposDe=e=>BARRIOS[e.barrio].esquinas.map(q=>q.tipo)
const de=(e,t)=>tiposDe(e).indexOf(t)
const listo={
 esquina:e=>de(e,e.hora<10?'paradero':e.hora<16.5?'oficinas':'parque'),
 precio:(e,q)=>({paradero:1,oficinas:2,parque:1})[tiposDe(e)[q]],
 compra:e=>({frio:{cafe:100,vasos:100,agua:12,pan:40},sol:{cafe:60,vasos:60,agua:48,pan:30},lluvia:{cafe:80,vasos:80,agua:6,pan:30}})[clima(e)]
}
const flojos={
 'quieto y al precio de siempre, surte mucho':{esquina:fija(0),precio:fija(1),compra:siempre(80,100,24,60)},
 'quieto y caro':{esquina:fija(0),precio:fija(2),compra:siempre(60,60,12,30)},
 'quieto y regalado':{esquina:fija(0),precio:fija(0),compra:siempre(80,80,12,40)},
 'quieto y surte poco':{esquina:fija(0),precio:fija(1),compra:siempre(20,20,6,10)}
}
const tabla=[]
for(const b of barrios){
 const media=s=>Math.round([1,2,3,4,5,6].reduce((a,n)=>a+jugar(s,n,b),0)/6)
 const r={barrio:b,pensando:media(listo)}
 for(const [n,s] of Object.entries(flojos))r[n]=media(s)
 // Las nueve maneras de quedarse quieto, cambiando sólo esquina y precio.
 const fijas=[];for(let q=0;q<3;q++)for(let p=0;p<3;p++)fijas.push({q:BARRIOS[b].esquinas[q].tipo,p,v:media({esquina:fija(q),precio:fija(p),compra:listo.compra})})
 fijas.sort((a,c)=>c.v-a.v);r['mejor quieto']=fijas[0].v;r.cual=fijas[0].q+' precio '+fijas[0].p
 r.napa=media({...listo,napa:true,compra:e=>{const q=listo.compra(e);return {...q,pan:q.pan*2}}})
 tabla.push(r)
}
console.table(tabla)
for(const r of tabla){
 for(const n of Object.keys(flojos))assert.ok(r.pensando>r[n]+40000,r.barrio+': pensar no le gana a «'+n+'»')
 assert.ok(r.pensando>r['mejor quieto'],r.barrio+': moverse no rinde')
}
// La ñapa es una inversión: rinde los primeros días, surtiendo para la gente que trae, y deja de rendir si no se quita.
const conNapa=dias=>({...listo,compra:e=>{const q=listo.compra(e);e.napa=e.dia<=dias;return {cafe:q.cafe*1.3,vasos:q.vasos*1.3,agua:q.agua,pan:q.pan*(e.napa?2.3:1.3)}}})
const tras=dias=>[1,2,3,4,5,6,7,8,9,10,11,12].reduce((a,n)=>{const s=conNapa(dias);return a+jugar({...s,napa:undefined},n,'kennedy')},0)/12
const [sinNapa,pocos,siempreNapa]=[tras(0),tras(3),tras(10)]
assert.ok(pocos>sinNapa&&pocos>siempreNapa,'ñapa: '+[sinNapa,pocos,siempreNapa].map(Math.round))
// Ni un precio ni una esquina ganan siempre: cada precio es el mejor para alguien y cada esquina en alguna franja.
const margen=(t,p,h)=>ritmo(t,h,p,'frio',1)*(PRECIOS[p].tinto-360)
assert.equal(new Set(Object.keys(TIPOS).map(t=>[0,1,2].sort((a,b)=>margen(t,b,8)-margen(t,a,8))[0])).size,3)
assert.equal(new Set([8,13,18].map(h=>Object.keys(TIPOS).sort((a,b)=>ritmo(b,h,1,'frio',1)-ritmo(a,h,1,'frio',1))[0])).size,3)

// --- Los puestos, sobre los datos reales: en el andén, fuera de muros, con sitio para la fila ---
const dist=new URL('../dist/',import.meta.url),tmp=await mkdtemp(join(tmpdir(),'rebusque-'))
const modelo=await readFile(new URL('prueba_bordillo.mjs',import.meta.url),'utf8')
const render=modelo.slice(modelo.indexOf('const render = `')+16,modelo.indexOf('`\n\ntry'))
try{
 await Promise.all((await readdir(dist)).filter(n=>n.endsWith('.js')&&n!=='render.js').map(n=>copyFile(new URL(n,dist),join(tmp,n))))
 await writeFile(join(tmp,'package.json'),'{"type":"module"}');await writeFile(join(tmp,'render.js'),render)
 globalThis.fetch=async r=>new Response(await readFile(new URL(r,dist)))
 const esp=await import(pathToFileURL(join(tmp,'espacio.js')))
 const metros=a=>{for(const p of a){p[0]/=10;p[1]/=10}},puestas=new Set()
 const {LENTE}=await import(pathToFileURL(join(tmp,'lente.js'))),CAMARA=2.10/Math.tan(LENTE.pie*Math.PI/360),tapadas=[],ocultos=[]
 const sitio=(x,z,r,quien)=>{
  assert.ok(esp.calleCercana(x,z)[0]>.3,quien+': en la calzada '+x+','+z)
  assert.ok(!esp.bloqueo(x,z,r,null,false),quien+': contra un muro o un árbol '+x+','+z)
 }
 for(const [id,b] of Object.entries(BARRIOS)){
  for(const q of [...b.esquinas,b.proveedor]){
   const I=Math.round(q.x/256),J=Math.round((q.z+115)/256)
   for(let i=I-1;i<=I+1;i++)for(let j=J-1;j<=J+1;j++){
    const f=['urbana/','norte/',''].map(c=>new URL('ciudad/'+c+i+'_'+j+'.bin',dist)).find(u=>existsSync(u))
    if(!f||puestas.has(i+'_'+j))continue
    puestas.add(i+'_'+j)
    const d=JSON.parse(gunzipSync(await readFile(f)))
    for(const v of d[0])metros(v[3]);for(const p of d[1])metros(p[3]);for(const p of d[2])metros(p[1]);metros(d[3])
    esp.registrar(i+'_'+j,d)
   }
   if(q!==b.proveedor){
    // La cámara a pie va detrás de quien atiende (seguimiento.js), que no mira clavado a la fila: se prueba
    // de frente y un poco a cada lado. El brazo entero libre y, en lo que abarca la pantalla (±40°),
    // nada más cerca de la cámara que la propia persona: un muro ahí se come un tercio del cuadro.
    mira:for(const g of [0,.75,-.75]){
     const a=q.a+g,cx=q.x-Math.sin(a)*CAMARA,cz=q.z+Math.cos(a)*CAMARA
     for(const v of [0,.23,-.23,.46,-.46,.69,-.69])for(let d=v?.2:0;d<CAMARA;d+=.2)
      if(esp.bloqueo(cx+Math.sin(a+v)*d,cz-Math.cos(a+v)*d,v?.1:.3,null,false)){tapadas.push(id+' '+q.nombre+' (giro '+g+'): muro a '+d.toFixed(1)+' m de la cámara, a '+v+' rad');break mira}
    }
   }
   sitio(q.x,q.z,.6,id+' '+q.nombre)
   if(q===b.proveedor)continue
   const {carro,fila}=puestoDe(q)
   sitio(carro.x,carro.z,.45,id+' carrito de '+q.nombre)
   for(const c of fila)sitio(c.x,c.z,.3,id+' fila de '+q.nombre)
   for(const c of [carro,...fila])assert.ok(esp.calleCercana(c.x,c.z)[0]<5,id+' fuera del andén: '+q.nombre)
   // El cuerpo de quien atiende (0,6 m de ancho) no puede quedar entre la cámara y un cliente.
   for(const g of [0,.75,-.75]){
    const a=q.a+g,cx=q.x-Math.sin(a)*CAMARA,cz=q.z+Math.cos(a)*CAMARA,rumbo=(x,z)=>Math.atan2(x-cx,cz-z)
    const tapa=(c,m)=>{const d=rumbo(c.x,c.z)-rumbo(q.x,q.z);return Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))<Math.atan(.3/CAMARA)+Math.atan(m/Math.hypot(c.x-cx,c.z-cz))}
    fila.forEach((c,i)=>{if(tapa(c,.1))ocultos.push(id+' '+q.nombre+' (giro '+g+'): cliente '+i)})
    if(!g&&tapa(carro,.3))ocultos.push(id+' '+q.nombre+': carrito')
    // Ni el carrito (0,9 m de ancho) delante de un cliente, mirando de frente.
    const lejos=(x,y)=>Math.abs(Math.atan2(Math.sin(x-y),Math.cos(x-y)))
    // Ni un cliente detrás de otro: la fila va en diagonal para que asomen los tres.
    if(!g)for(const i of [1,2])if(lejos(rumbo(fila[i].x,fila[i].z),rumbo(fila[i-1].x,fila[i-1].z))<Math.atan(.2/Math.hypot(fila[i].x-cx,fila[i].z-cz)))ocultos.push(id+' '+q.nombre+': cliente '+i+' detrás del anterior')
    if(!g)fila.forEach((c,i)=>{if(lejos(rumbo(c.x,c.z),rumbo(carro.x,carro.z))<Math.atan(.45/Math.hypot(carro.x-cx,carro.z-cz)))ocultos.push(id+' '+q.nombre+': carrito delante del cliente '+i)})
   }
  }
 }
 assert.deepEqual(tapadas,[],'esquinas con la cámara tapada')
 assert.deepEqual(ocultos,[],'quien atiende o el carrito tapan la fila')
}finally{await rm(tmp,{recursive:true,force:true})}

// --- El modo no toca la plata ni los guardados del juego normal ---
const fuente=await Promise.all(['rebusque.js','rebusqueLogica.js'].map(n=>readFile(new URL(n,dist),'utf8')))
for(const s of fuente){
 assert.doesNotMatch(s,/arsenal\.(pagar|sumar|comprar)/)
 for(const m of s.matchAll(/bogotown\.[\w]+/g))assert.equal(m[0],'bogotown.rebusque')
}
console.log('Vida bogotana: guardado, plata, demanda, puestos y diez días, bien')
