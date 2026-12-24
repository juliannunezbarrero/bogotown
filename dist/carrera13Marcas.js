// Avisos de la Carrera 13, de la 82 a la 87, dibujados en vector mirando cada letrero en foto (feb de 2025).
// Se suman a los de la Zona T: mismas letras trazadas y mismas cintas.
import {marcasT,palabra,centrar} from './zonaTMarcas.js'
const BLANCO=0xf4f3ee,ORO=0xc9a45c,ROJO=0xd3212c
// Las curvas de estos avisos se ven desde la otra acera: basta con la mitad de los puntos.
const ralo=l=>l.map(([g,c,p])=>[g,c,p.length<7?p:p.filter((_,i)=>i%2===0||i===p.length-1)])
const poner=(k,...a)=>{marcasT[k]=ralo(palabra(...a))}
poner('brasserie','LA BRASSERIE',{g:.17,aire:.24,color:BLANCO,remates:.09})
poner('belle','BELLE FARMA',{g:.17,aire:.22,ancho:1.05,color:BLANCO})
poner('dermo','DERMO FARMACIA',{g:.13,aire:.22,color:BLANCO})
poner('agadon','AGADON',{g:.2,aire:.26,ancho:.82,color:BLANCO})
poner('lucca','DI LUCCA',{g:.24,aire:.24,color:0x1d1e20,remates:.1})
poner('sofitel','SOFITEL',{g:.17,aire:.42,ancho:1.15,color:ORO})
poner('crossfit','CROSSFIT',{g:.24,aire:.2,color:BLANCO})
poner('alisos','ALISOS',{g:.17,aire:.34,color:0x2a2624})
poner('hooters','HOOTERS',{g:.3,aire:.24,color:0xe8641f})
poner('storia',"STORIA D'AMORE",{g:.12,aire:.26,color:0xd9d2c4,remates:.07})
poner('rosa','ZONA ROSA',{g:.12,aire:.24,color:0xd98a96})
// Dermo y Belle Farma llevan una cruz al comienzo.
{const x=Math.min(...marcasT.belle.flatMap(([,,p])=>p.map(q=>q[0])))-1.05;marcasT.belle.push([.34,BLANCO,[[x-.5,.5],[x+.5,.5]]],[.34,BLANCO,[[x,0],[x,1]]])}
// Cimi Bombon: dos renglones rojos.
marcasT.cimi=[...ralo(palabra('CIMI',{g:.12,aire:.24,color:ROJO})).map(([g,c,p])=>[g,c,p.map(([a,b])=>[a-1.3,b+1.25])]),...ralo(palabra('BOMBON',{g:.17,aire:.2,color:ROJO}))]
// Rigoletto: la R grande con remates, sobre su placa gris.
marcasT.rigoletto=centrar([[.17,0xc02a3a,[[.12,0],[.12,1]]],[.05,0xc02a3a,[[0,0],[.3,0]]],[.05,0xc02a3a,[[0,1],[.4,1]]],[.1,0xc02a3a,[[.12,.97],[.45,.97],[.62,.86],[.62,.64],[.45,.52],[.12,.52]]],[.12,0xc02a3a,[[.36,.52],[.72,.02],[.86,.02]]]],.86)
