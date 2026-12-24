// node source/prueba_zonaT.mjs — La Zona T peatonal: piso, frentes de adentro, avisos, paso libre y gente.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
const {cargar,construirSector,mats,limpiar}=await preparar()
try{
 const plano=await cargar('zonaTPlano'),{BARRA,TALLO,enMarco,aMarco,CARRIL,mesas,genteT,aforoT}=plano
 const {marcasT,caras}=await cargar('zonaTMarcas'),{frentesT}=await cargar('zonaT')
 const {obstaculosTerrazas,reemplazosRosa}=await cargar('zonaRosa'),{abrir}=await cargar('ciudad')
 // Huellas de los predios vecinos.
 const huellas=new Map()
 for(const id of ['1_4','2_4','1_5','2_5'])for(const p of abrir(JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+id+'.bin',import.meta.url)))),id)[1])huellas.set(p[0],p[3])
 const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>z)!==(r[j][1]>z)&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])s=!s;return s}
 const enPredio=(x,z)=>{for(const [id,r] of huellas)if(dentro(r,x,z))return id;return 0}
 for(const id of frentesT)assert(huellas.has(id)&&reemplazosRosa.has(id),'Predio '+id)
 // Paso libre: ningún obstáculo pisa los dos carriles.
 const rects=[];obstaculosTerrazas('1_4',(...r)=>rects.push(r))
 assert(rects.length>90,'Obstáculos '+rects.length)
 const toca=(x,z,r=.24)=>rects.some(([X,Z,w,d,a])=>{const u=x-X,v=z-Z;return Math.abs(u*Math.cos(a)+v*Math.sin(a))<w/2+r&&Math.abs(v*Math.cos(a)-u*Math.sin(a))<d/2+r})
 for(let s=14;s<112;s+=.5)for(let d=CARRIL.B[0]+.3;d<CARRIL.B[1];d+=.5)assert(!toca(...enMarco(BARRA,s,d)),`Barra ocupada en ${s},${d}`)
 for(let s=4;s<92;s+=.5)for(let d=CARRIL.T[0]+.3;d<CARRIL.T[1];d+=.5)assert(!toca(...enMarco(TALLO,s,d)),`Tallo ocupado en ${s},${d}`)
 // Gente: sentada en su silla, de pie fuera de muros y muebles, caminando sin atravesarlos.
 const gente=genteT(),asientos=[]
 for(const [m,s,d] of mesas)for(const [a,b] of [[0,1],[0,-1],[1,0],[-1,0]])asientos.push(enMarco(m,s+a*.74,d+b*.74))
 for(const q of gente){
  if(q.clase==='sentado')assert(asientos.some(([x,z])=>Math.hypot(x-q.x,z-q.z)<.01),'Sentado sin silla')
  else if(q.ruta){for(let k=1;k<q.ruta.length;k++){const [a,b]=q.ruta[k-1],[c,d]=q.ruta[k],n=Math.ceil(Math.hypot(c-a,d-b)/.3);for(let i=0;i<=n;i++){const x=a+(c-a)*i/n,z=b+(d-b)*i/n;assert(!toca(x,z,.05),`Camina sobre un mueble ${aMarco(TALLO,x,z).map(v=>v.toFixed(1))} / ${aMarco(BARRA,x,z).map(v=>v.toFixed(1))}`);assert(!enPredio(x,z)||q.mesero,'Camina por un predio '+enPredio(x,z))}}}
  else if(q.clase!=='musico'&&q.clase!=='percusion'){assert(!toca(q.x,q.z,.02),`${q.clase} sobre un mueble ${aMarco(TALLO,q.x,q.z).map(v=>v.toFixed(1))} / ${aMarco(BARRA,q.x,q.z).map(v=>v.toFixed(1))}`);assert(!enPredio(q.x,q.z),`${q.clase} dentro de ${enPredio(q.x,q.z)}`)}
 }
 assert(gente.length>150&&aforoT(21)>.9&&aforoT(5)<.1)
 // Lo que se dibuja: piso continuo, avisos legibles con placa detrás y ninguna cara de cinco puntos.
 const fotos=await cargar('edificiosFoto'),{addMat}=await cargar('render')
 addMat('concretoFoto','concrete_wall_004');addMat('ladrilloFoto','red_bricks_04')
 const tris={},avisos=new Map(),ladrillo=[];let charco=0
 for(const id of ['1_4','2_4','1_5','2_5']){
  await fotos.prepararFotos(id)
  const g=await construirSector(id,2,null,null,null,fotos)
  g.traverse(o=>{
   if(!o.isMesh)return
   const k=Object.keys(mats).find(k=>mats[k]===o.material),p=o.geometry.attributes.position,c=o.geometry.attributes.color,ix=o.geometry.index
   tris[id]=(tris[id]??0)+(ix?ix.count:p.count)/3*(o.isInstancedMesh?o.count:1)
   if(k==='baldosaT'){
    const n=o.geometry.attributes.normal
    for(let i=0;i<ix.count;i+=3){
     // El adoquín se dibuja por un solo lado: si gira al revés, desaparece y queda el andén de abajo.
     const [a,b,c]=[0,1,2].map(j=>ix.getX(i+j)),ux=p.getX(b)-p.getX(a),uz=p.getZ(b)-p.getZ(a),vx=p.getX(c)-p.getX(a),vz=p.getZ(c)-p.getZ(a)
     assert(uz*vx-ux*vz>-1e-6,'Adoquín boca abajo')
    }
    for(let i=0;i<p.count;i++){const l=n.getY(i);assert(n.getX(i)===0&&n.getZ(i)===0&&l>=1&&l<=2.51,'Luz del piso '+l);charco=Math.max(charco,l)}
    for(let i=0;i<p.count;i+=4)ladrillo.push([0,1,2,3].map(j=>[p.getX(i+j),p.getZ(i+j)]))
   }
   if(k==='calMonserrate')for(let i=0;i<p.count;i++){const q=[c.getX(i),c.getY(i),c.getZ(i)].map(v=>v.toFixed(2)).join();avisos.has(q)||avisos.set(q,[]);avisos.get(q).push([p.getX(i),p.getZ(i)])}
  })
 }
 assert(charco>1.8,'Sin charcos de luz')
 const cubre=(x,z)=>ladrillo.some(r=>dentro(r,x,z))
 for(let s=14;s<112;s+=3.7)assert(cubre(...enMarco(BARRA,s,0)),'Hueco en la barra '+s)
 for(let s=4;s<90;s+=3.7)for(const d of [-3,3,9])assert(cubre(...enMarco(TALLO,s,d)),`Hueco en el tallo ${s},${d}`)
 // Cada aviso sale en su fachada: se buscan sus colores a menos de 9 m del frente.
 const {Color}=await import('../dist/three.module.min.js'),cerca=(hex,[x,z],r)=>{const c=new Color(hex);return (avisos.get([c.r,c.g,c.b].map(v=>v.toFixed(2)).join())??[]).filter(([X,Z])=>Math.hypot(X-x,Z-z)<r).length}
 for(const [k,hex,m,s,d,n] of [['totto',0xe8792b,BARRA,63.8,-10.5,4],['vapiano',0xd3212c,BARRA,40.6,4,100],['bruder',0xf0dfbb,BARRA,43.5,-8,100],['isola',0xd3212c,TALLO,39.6,-6,80],['cerveceria',0xc9a45c,TALLO,45,12.6,200],['oysho',0xe9e2d3,BARRA,84,-10.8,80],['pull',0xf4f3ee,BARRA,74,-11.4,150],['bershka',0xf4f3ee,BARRA,53.8,-11,100]])
  assert(cerca(hex,enMarco(m,s,d),7)>=n,`Falta el aviso ${k}: ${cerca(hex,enMarco(m,s,d),7)}`)
 for(const l of Object.values(marcasT))for(const cinta of l)for(const [,q] of caras(cinta))assert(q.length===4&&q.flat().every(Number.isFinite))
 assert(tris['1_4']<440000&&tris['2_4']<250000&&tris['1_5']<350000,'Se pasó de triángulos '+JSON.stringify(tris))
 // La gente aparece con la hora, hace fila sólo de noche y se recoge si las estaciones piden las figuras.
 const {zonaTVida}=await cargar('zonaTVida');let ultimo=0,ocultas=0,vistas=[]
 const figuras={claves:['a','b','c','d','e','f'],modelos:[],CERCA:4,MEDIA:14,completo:true,construir(){},ocultar(){ocultas++},dibujar(l,n){ultimo=n;vistas=l.slice(0,n)}}
 const contar=h=>{const v=zonaTVida({altura:()=>0,figuras}),p={x:366,z:1000,a:0,nivel:0};for(let i=0;i<60;i++)v.actualizar(p,.05,h/24,true);return [ultimo,vistas.filter(q=>q.clase==='fila').length,v]}
 const [noche,fila,v]=contar(21),[tarde,sinFila]=contar(16),[madrugada]=contar(4.8)
 assert(noche>tarde&&tarde>madrugada&&fila>0&&sinFila===0,[noche,tarde,madrugada,fila,sinFila].join())
 for(const q of vistas)assert([q.x,q.y,q.z,q.a,q.fase].every(Number.isFinite)&&q.fase>=0&&q.fase<1)
 v.actualizar({x:366,z:1000,a:0},.05,.9,false);assert(ocultas===1&&v.sonido.musica===0)
 console.log('Zona T:',{obstaculos:rects.length,gente:gente.length,noche,tarde,madrugada,fila,tris})
}finally{await limpiar()}
