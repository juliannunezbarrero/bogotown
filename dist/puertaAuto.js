import {datosAuto} from './autosReales.js'
// Puerta del conductor recortada de la carrocería: los modelos la traen en una sola pieza.
// La geometría se comparte entre carros del mismo modelo, así que se cambia por una copia
// solo mientras alguien sube y luego se devuelve la original.
const PIEZAS=['chapa','moldura','luna']
// Cabina montada sobre el eje delantero: la puerta va alta y encima de la rueda.
export const CAMIONES=['nhr','ambulancia']

// Del poste delantero al central, del umbral al marco, en el costado izquierdo.
export function medidasPuerta([via,,ejeDelantero],alto){
 const bisagra=ejeDelantero+.46
 return {lado:-1,x:-via+.1,z0:bisagra,z1:bisagra+1.08,y0:.33,y1:alto-.09}
}

function mezclar(a,b,t){return a.map((v,i)=>v+(b[i]-v)*t)}

// Parte un polígono con un plano: lo que queda dentro y lo que queda fuera.
function cortar(poligono,eje,limite,signo){
 const dentro=[],fuera=[]
 for(let i=0;i<poligono.length;i++){
  const a=poligono[i],b=poligono[(i+1)%poligono.length]
  const da=(a[eje]-limite)*signo,db=(b[eje]-limite)*signo
  ;(da>=0?dentro:fuera).push(a)
  if(da>=0!==db>=0){const c=mezclar(a,b,da/(da-db));dentro.push(c);fuera.push(c)}
 }
 return [dentro,fuera]
}

export function partirPuerta(T,geo,m){
 const nombres=['position',...Object.keys(geo.attributes).filter(n=>n!=='position')]
 const atributos=nombres.map(n=>geo.attributes[n])
 const leer=i=>atributos.flatMap(a=>Array.from({length:a.itemSize},(_,k)=>a.getComponent(i,k)))
 const puerta=[],resto=[]
 const sumar=(destino,p)=>{for(let i=1;i+1<p.length;i++)destino.push(p[0],p[i],p[i+1])}
 const total=geo.index?geo.index.count:geo.attributes.position.count
 for(let i=0;i<total;i+=3){
  let poligono=[0,1,2].map(k=>leer(geo.index?geo.index.getX(i+k):i+k))
  if((poligono[0][0]+poligono[1][0]+poligono[2][0])/3*m.lado<m.x*m.lado){sumar(resto,poligono);continue}
  for(const [eje,limite,signo] of [[2,m.z0,1],[2,m.z1,-1],[1,m.y0,1],[1,m.y1,-1]]){
   const [dentro,fuera]=cortar(poligono,eje,limite,signo)
   sumar(resto,fuera)
   poligono=dentro
   if(poligono.length<3)break
  }
  sumar(puerta,poligono)
 }
 const armar=vertices=>{
  const g=new T.BufferGeometry()
  let desde=0
  nombres.forEach((n,i)=>{
   const tam=atributos[i].itemSize,datos=new Float32Array(vertices.length*tam)
   vertices.forEach((v,j)=>{for(let k=0;k<tam;k++)datos[j*tam+k]=v[desde+k]})
   desde+=tam
   g.setAttribute(n,new T.BufferAttribute(datos,tam))
  })
  return g
 }
 return {puerta:armar(puerta),resto:armar(resto)}
}

let sombraInterior
// El recorte se hace una sola vez por modelo.
const recortes=new WeakMap()
function recortar(T,geo,zonas){
 let listo=recortes.get(geo)
 if(!listo){
  let resto=geo
  const hojas=zonas.map(({m,bisagra:[x,z]})=>{
   const corte=partirPuerta(T,resto,m)
   resto=corte.resto
   return corte.puerta.translate(-x,0,-z)
  })
  recortes.set(geo,listo={hojas,resto})
 }
 return listo
}

function puertaCarro(carro,alto){
 // El cupé se arma aparte y no trae las medidas de los demás.
 const dimensiones=carro.sport?[.806,.33,-1.155,1.496]:carro.dimensiones.toArray(),[via,,eje]=dimensiones
 const m=carro.sport?{lado:-1,x:-.62,z0:-.62,z1:.62,y0:.24,y1:1.02}
  :CAMIONES.includes(carro.real)?{lado:-1,x:-via+.05,z0:eje-.5,z1:eje+.55,y0:.85,y1:2.25}
  :medidasPuerta(dimensiones,alto)
 return [{m,bisagra:[-via-.2,m.z0],giro:-1.1}]
}
// Los buses abren por la derecha en dos hojas, con las medidas que trae la ficha de cada modelo.
function puertaBus(carro){
 const {bus,caja}=datosAuto(carro.real),ancho=caja[1][0],frente=-carro.bus.puerta
 const [z0,z1,,piso]=bus.puertas.filter(q=>q[2]>0)
  .sort((a,b)=>Math.abs((a[0]+a[1])/2-frente)-Math.abs((b[0]+b[1])/2-frente))[0]
 const medio=(z0+z1)/2,hoja=(desde,hasta,borde,giro)=>({
  m:{lado:1,x:ancho-.42,z0:desde,z1:hasta,y0:piso,y1:piso+2.15},bisagra:[ancho-.14,borde],giro})
 return [hoja(z0,medio,z0,-1.45),hoja(medio,z1,z1,1.45)]
}

export function crearPuerta(T,carro){
 if(!(carro.real||carro.sport)||!carro.detalles?.length)return null
 const mallas=carro.detalles.filter(m=>carro.sport?m.isMesh&&m.name!=='placa':PIEZAS.includes(m.name))
 const chapa=carro.sport?null:mallas.find(m=>m.name==='chapa')
 if(!mallas.length||!carro.sport&&!chapa)return null
 chapa?.geometry.computeBoundingBox()
 const zonas=carro.bus?puertaBus(carro):puertaCarro(carro,chapa?.geometry.boundingBox.max.y)
 const hojas=zonas.map(({bisagra:[x,z]})=>{const g=new T.Group();g.position.set(x,0,z);return g})
 const cambiadas=[]
 for(const malla of mallas){
  const original=malla.geometry,corte=recortar(T,original,zonas)
  corte.hojas.forEach((g,i)=>hojas[i].add(new T.Mesh(g,malla.material)))
  malla.geometry=corte.resto
  cambiadas.push([malla,original])
 }
 carro.obj.add(...hojas)
 let fondo=null
 if(!carro.bus&&!carro.sport){
  // Fondo oscuro para que por el hueco no se vea el otro lado de la calle.
  const m=zonas[0].m
  sombraInterior??=new T.MeshBasicMaterial({color:0x0b0b0d,side:T.DoubleSide})
  fondo=new T.Mesh(new T.PlaneGeometry(m.z1-m.z0,.72),sombraInterior)
  fondo.rotation.y=Math.PI/2
  fondo.position.set(-.12,m.y0+.36,(m.z0+m.z1)/2)
  carro.obj.add(fondo)
 }
 function mover(abierta){
  hojas.forEach((hoja,i)=>{hoja.rotation.y=zonas[i].giro*abierta;hoja.updateMatrixWorld(true)})
  carro.obj.matrixWorldNeedsUpdate=true
 }
 function quitar(){
  for(const [malla,original] of cambiadas)malla.geometry=original
  carro.obj.remove(...hojas)
  if(fondo){fondo.geometry.dispose();carro.obj.remove(fondo)}
  carro.obj.matrixWorldNeedsUpdate=true
 }
 mover(0)
 return {mover,quitar}
}
