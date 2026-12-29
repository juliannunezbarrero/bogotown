// Registro común de los parqueaderos a cielo abierto. Cada módulo entrega datos y
// parqueados.js y parqueaderos.js hacen el resto: el carro de cerca, el robo, el cupo
// vacío, la gente y los que entran y salen.
//
// lote: {id,cupos,entrada?,salida?,peatonal?,evitar?,suelo?}
//   entrada, salida  [x,z] junto a la calle. Sin ellos se usa la calle más próxima.
//   peatonal         [x,z] por donde llega y se va la gente. Sin él, el andén más próximo.
//   evitar           [[x,z,ancho,largo,giro]] isletas dibujadas que no tienen colisión.
//   suelo            cota del pavimento sobre el relieve, para los pies.
// cupo(x,z,a,{...}): centro y rumbo del carro (frente = sen a, -cos a).
//   ocupado          si amanece con carro.
//   modelo, color    sólo si el módulo ya dibuja ese carro quieto (instancias propias).
//   reservado        nadie llega a parquear ahí.
//   publico          placa blanca de servicio público.
//   escaso           patio muy lleno: sólo unos pocos de estos se relevan a la vez (parqueados.js).
//   lejano           con modelo pero sin carro quieto dibujado: el de verdad se pone desde lejos, como en la calle.
// lote.quieto: nadie entra ni sale por su cuenta (parqueaderos.js no lo recorre).
export const lotes=new Map()
export const paso=48
const rejilla=new Map(),clave=(i,j)=>i*4096+j
export const vacios=new Set()
// Tramos de calle donde nadie deja el carro: [x,z,radio]. Los anota cada módulo con `sinParquear` (sedes.js).
export const vedados=[]
export const vedar=q=>{if(!vedados.includes(q))vedados.push(q)}
let serie=0
export function cupo(x,z,a,{ocupado=true,modelo=null,color=0xc8cacb,taxi=false,reservado=false,publico=false,escaso=false,lejano=false,placa}={}){
 const n=++serie,h=Math.imul(Math.round(x*10)*73856093^Math.round(z*10)*19349663,2654435761)>>>0
 const L='BCDFGHJKLMNPRSTVWXZ',letra=k=>L[(h>>>k)%L.length]
 return {id:'cupo'+n,x,z,a,u:Math.sin(a),v:-Math.cos(a),ocupado,modelo,color,taxi,reservado,publico,escaso,lejano,
  // La placa sale del sitio: el mismo carro la conserva al ir y volver.
  placa:placa??(taxi?'STWV'[h%4]:'JKLMNGFH'[h%8])+letra(5)+letra(11)+' '+(100+(h>>>9)%900),
  privado:true,vacio:!ocupado,fuera:!ocupado,auto:null,previo:null,robado:false,mallas:[],lote:null}
}
export function registrarLote(lote){
 const antes=lotes.get(lote.id)
 if(antes)return antes
 // Un predio enorme se atiende por partes: su plano sólo se arma con el suelo de
 // alrededor ya cargado.
 const X=lote.cupos.map(c=>c.x),Z=lote.cupos.map(c=>c.z),tramo=190
 if(!lote.parte&&(Math.max(...X)-Math.min(...X)>260||Math.max(...Z)-Math.min(...Z)>260)){
  const partes=new Map()
  for(const c of lote.cupos){
   const k=Math.floor(c.x/tramo)+'_'+Math.floor(c.z/tramo)
   if(!partes.has(k))partes.set(k,[])
   partes.get(k).push(c)
  }
  lotes.set(lote.id,{...lote,cupos:[]})
  for(const [k,cupos] of partes)registrarLote({...lote,id:lote.id+'#'+k,cupos,parte:true})
  return lote
 }
 lotes.set(lote.id,lote)
 let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity
 for(const c of lote.cupos){
  c.lote=lote
  x0=Math.min(x0,c.x);x1=Math.max(x1,c.x);z0=Math.min(z0,c.z);z1=Math.max(z1,c.z)
  const k=clave(Math.floor(c.x/paso),Math.floor(c.z/paso))
  if(!rejilla.has(k))rejilla.set(k,[])
  rejilla.get(k).push(c)
 }
 return Object.assign(lote,{x0,z0,x1,z1})
}
export function cuposCerca(x,z,radio,out=[]){
 out.length=0
 for(let i=Math.floor((x-radio)/paso);i<=Math.floor((x+radio)/paso);i++)
 for(let j=Math.floor((z-radio)/paso);j<=Math.floor((z+radio)/paso);j++){
  const l=rejilla.get(clave(i,j))
  if(l)for(const c of l)if((c.x-x)**2+(c.z-z)**2<radio*radio)out.push(c)
 }
 return out
}
// Una instancia del carro quieto. Al esconderla queda sin tamaño en su mismo sitio,
// así el lote conserva su esfera de recorte.
function pintar(c,{malla,i,m}){
 const a=malla.instanceMatrix
 if(c.fuera)a.array.fill(0,i*16,i*16+12)
 else a.array.set(m,i*16)
 a.needsUpdate=true
}
// El sector retirado no debe quedar retenido a través de sus mallas y su padre.
const enlaces=new WeakMap()
function soltarMalla({target}){
 for(const c of enlaces.get(target)){
  const i=c.mallas.findIndex(e=>e.malla===target)
  if(i>=0)c.mallas.splice(i,1)
 }
 enlaces.delete(target)
 target.removeEventListener('dispose',soltarMalla)
}
export function vincular(c,malla,i,matriz){
 if(!enlaces.has(malla)){
  enlaces.set(malla,[])
  malla.addEventListener('dispose',soltarMalla)
 }
 enlaces.get(malla).push(c)
 const e={malla,i,m:Array.from(matriz.elements)}
 c.mallas.push(e)
 if(c.fuera)pintar(c,e)
}
// fuera: el carro quieto (dibujo y colisión) deja su lugar a uno de verdad o al vacío.
export function sacar(c,fuera){
 if(c.fuera===fuera)return
 c.fuera=fuera
 for(const e of c.mallas)pintar(c,e)
}
export function ocuparCupo(c,q){
 c.auto=c.previo=q;c.vacio=false;vacios.delete(c)
 sacar(c,true)
}
// volver: el carro quieto recupera su lugar. Si no, el cupo queda vacío.
export function dejarCupo(c,volver){
 c.auto=null
 c.vacio=!volver||!c.ocupado
 if(c.vacio&&c.ocupado)vacios.add(c);else vacios.delete(c)
 sacar(c,c.vacio)
}
// Un cupo que alguien vació se vuelve a llenar cuando nadie puede verlo.
export function reponer(p,lejos=300){
 for(const c of vacios)if((c.x-p.x)**2+(c.z-p.z)**2>lejos*lejos){c.robado=false;c.lote.saldo=0;dejarCupo(c,true)}
}
export function reponerTodo(){for(const c of vacios){c.robado=false;c.lote.saldo=0;dejarCupo(c,true)}}
