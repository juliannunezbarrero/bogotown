// Planta de urbana y OSM. Las alturas son perfiles de juego, con juntas a
// ras en los mismos puntos que cede el pavimento estático del sector.
const nombre80='Avenida Calle 80'
const limitar=t=>Math.max(0,Math.min(1,t))
const suave=t=>limitar(t)**2*(3-2*limitar(t))
const cao=x=>6.9*suave((x+4688.4)/112)*suave((-4401.7-x)/52)
// La rampa oriental baja hasta x -4347,6, como la real: con 39 m daba 16 %.
const cas=x=>6.9*suave((x+4686.4)/110)*suave((-4347.6-x)/108)
const casBus=x=>6.9*suave((x+4686.4)/110)*suave((-4384.16-x)/74)

function perfil(guias,cota){
 const puntos=[]
 for(let i=1;i<guias.length;i++){
  const [x,z,w]=guias[i-1],[X,Z,W]=guias[i]
  const n=Math.ceil(Math.hypot(X-x,Z-z)/3.8)
  for(let p=i===1?0:1;p<=n;p++){
   const t=p/n,u=x+(X-x)*t
   puntos.push([u,z+(Z-z)*t,cota(u),w+(W-w)*t])
  }
 }
 puntos[0][2]=0
 puntos.at(-1)[2]=0
 return puntos
}
function pilar(eje,x,lado,...offset){
 const i=eje.reduce((k,p,i)=>Math.abs(p[0]-x)<Math.abs(eje[k][0]-x)?i:k,0)
 return [i,lado,...offset]
}

const occidente=perfil([
 [-4401.7,46.6,5.18],[-4419.4,45.0,5.18],[-4480,41.3,5.18],
 [-4604.9,33.6,5.18],[-4625.5,33,5.18],[-4688.4,35.6,5.18]
],cao)
const oriente=perfil([
 [-4686.4,64.9,5.18],[-4658.3,61.5,5.18],[-4645.6,60.9,5.18],
 [-4627.2,61.2,6.76],[-4480,71.5,6.76],[-4420.3,75.6,6.76],[-4398.2,78.7,6.76],[-4377.3,82.2,6.76],[-4347.6,88.8,6.76]
],cas)

const busOccidente=perfil([
 [-4380.59,59.48,1.76],[-4419.59,57.03,1.76],[-4543.78,48.91,1.76],
 [-4642.01,42.85,1.76],[-4651.78,42.79,1.76],[-4676.5,43.79,1.76],[-4721.23,48.41,1.76]
],cao)
const busOriente=perfil([
 [-4704.93,58.84,1.76],[-4669.4,52.51,1.76],[-4659.1,51.15,1.76],
 [-4650.18,50.34,1.76],[-4643,50.04,1.76],[-4541.61,55.8,1.76],
 [-4420.18,64.42,1.76],[-4384.16,68.89,1.76]
],casBus)
export const tablerosTitan=[
 [nombre80,nombre80,3,5.18,1,false,true,occidente,[
  pilar(occidente,-4644,1,4.2),pilar(occidente,-4610,1,4.2),
  pilar(occidente,-4535,1,4.2),pilar(occidente,-4439,1,4.2)
 ]],
 [nombre80,nombre80,4,6.76,1,false,true,oriente,[
  pilar(oriente,-4644,2),pilar(oriente,-4610,2),
  pilar(oriente,-4498,2),pilar(oriente,-4448,2)
 ]],
 [nombre80,'TransMilenio',1,1.76,1,true,true,busOccidente,[]],
 [nombre80,'TransMilenio',1,1.76,1,true,true,busOriente,[]]
]

// Claves exactas de las trazas dentro de cada baldosa. Los ramales y el eje
// de Boyacá quedan a ras. El primer tramo oriental se parte en la junta.
const cubiertos80={
 '-18_1':new Set([
  '-44800,413/-46049,336','-46049,336/-46255,330','-46255,330/-46884,356',
  '-46272,612/-44800,715','-46456,609/-46272,612'
 ]),
 '-17_1':new Set([
  '-44194,450/-44800,413','-44017,466/-44194,450','-44800,715/-44203,756','-44203,756/-43476,888'
 ])
}
export function nivelVialTitan(vias,id){
 const tramos=cubiertos80[id]
 if(!tramos)return
 for(const via of vias){
  if(via[2]!==nombre80)continue
  const p=via[3]
  if(tramos.has(p[0]+'/'+p.at(-1)))via[6]=2
  if(id==='-18_1'&&p[0][0]===-47360&&p.at(-1)[0]===-46456){
   // El mismo punto pertenece a ambos tramos y conserva el grafo vehicular.
   const k=p.findIndex(([x])=>x===-46864)
   if(k<1||k===p.length-1||via[6]===2)continue
   const antes=via.slice()
   antes[3]=p.slice(0,k+1).map(q=>q.slice())
   via[3]=p.slice(k)
   via[6]=2
   vias.push(antes)
  }
 }
}

export const llegadaTitan=[-4287.87,44.82,6.25]
// El acceso al sur discurre por el borde del andén de la calle 79B. Los
// ramales de regreso y de escalera están en la margen del centro comercial.
export const pasarelaTitan=[
 'Boyacá · Titán Plaza',false,[llegadaTitan],[
  ['footway',3.1,[[-4313.19,140.44,1],[-4300.65,82.93,1],[-4293.54,53.64,1],[-4287.87,44.82,1]],[1]],
  ['steps',2.4,[[-4313.19,140.44,1],[-4312.15,146.1,.64],[-4308.95,145.05,.64],[-4310.7,158.15,0]],[2]],
  ['footway',2.55,[[-4293.54,53.64,1],[-4267.13,65.6,.58],[-4265.97,62.6,.44],[-4285.19,48.74,.11],[-4305.41,40.4,0]],[1]],
  ['steps',2.3,[[-4293.54,53.64,1],[-4308.29,43.77,0]],[]]
 ]
]
