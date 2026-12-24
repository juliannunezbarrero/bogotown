// Avisos de la Carrera 13 de Chapinero que se leen desde la calle, trazados en vector mirando cada letrero (fotos de calle,
// jun de 2024 y feb de 2025). Las mayúsculas de palo seco comparten los trazos de zonaTMarcas.js; los emblemas van a mano.
// Cada marca es una lista de cintas [ancho, color, puntos] en una caja de alto 1.
import {palabra,caras,centrar} from './zonaTMarcas.js'
const {cos,sin,PI,min,max}=Math
const BLANCO='#f4f3ee',NEGRO='#1b1c1e'
const arco=(x,y,rx,ry,a,b,n=8)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return [x+rx*cos(t),y+ry*sin(t)]})
const ralo=l=>l.map(([g,c,p])=>[g,c,p.length<7?p:p.filter((_,i)=>i%2===0||i===p.length-1)])
const letras=(...a)=>ralo(palabra(...a)),mover=(l,x,y=0,e=1)=>l.map(([g,c,p])=>[g*e,c,p.map(([a,b])=>[a*e+x,b*e+y])])
const cruz=(c,g=.36)=>[[g,c,[[-.5,.5],[.5,.5]]],[g,c,[[0,0],[0,1]]]]
const caraMax=l=>Math.max(...l.flatMap(([,,p])=>p.map(q=>q[0])))
export const marcas={
 // Muros y techos.
 loud:letras('LOUD',{g:.3,aire:.34,ancho:1.15,color:'#e9e8e4'}),
 cheatcron:letras('CHEATCRON',{g:.25,aire:.3,ancho:1.12,color:'#f1f1ee'}),
 lourdes:letras('LOURDES',{g:.17,aire:.5,color:'#6f777b'}),
 outlet:letras('OUTLET TODO',{g:.2,aire:.26,ancho:1.08,color:'#1d2338'}),
 panorama:letras('PANORAMA',{g:.13,aire:.24,color:'#e6e5e0',remates:.08}),
 // Super Centro 61: rojo oscuro sobre amarillo, con el 61 al final.
 supercentro:(()=>{const c='#8f2320',l=letras('SUPER CENTRO',{g:.24,aire:.2,color:c}),x=4.95
  return centrar([...l.map(([g,k,p])=>[g,k,p.map(([a,b])=>[a+4.4,b])]),...mover([[.24,c,[[.5,1],[.12,.62],...arco(.32,.28,.27,.28,160,-200,8)]],[.24,c,[[.86,.8],[1.06,1],[1.06,0]]]],x+3.9)],10.2)})(),
 // Panamericana: letra negra en óvalo blanco.
 panamericana:[[1.5,BLANCO,[[-4.9,.5],[4.9,.5]]],...mover(letras('PANAMERICANA',{g:.2,aire:.2,ancho:.92,color:NEGRO}),0,.12,.76)],
 flechas:[-1,0,1].map(k=>[.26,NEGRO,[[k*.62-.24,1],[k*.62+.14,.5],[k*.62-.24,0]]]),
 // adidas: tres barras inclinadas.
 adidas:[.42,.72,1].map((h,i)=>[.26,BLANCO,[[-.52+i*.42,h],[-.2+i*.42+(1-h)*.1,0]]]),
 // Droguería Colsubsidio: la punta amarilla sobre morado.
 colsubsidio:[[.34,'#f3b62a',[[.3,1.05],[-.25,.5],[.3,-.05]]]],
 mcdonalds:[[.17,'#f7c21c',[[-.62,0],...arco(-.31,.42,.27,.56,172,8,8),[0,.12]]],[.17,'#f7c21c',[[0,.12],...arco(.31,.42,.27,.56,172,8,8),[.62,0]]]],
 // OXXO: dos equis entre dos aros, blanco entre franjas amarillas.
 oxxo:(()=>{const o=x=>[.2,BLANCO,arco(x,.5,.34,.36,90,450,10)],e=x=>[[.2,BLANCO,[[x-.32,.88],[x+.32,.12]]],[.2,BLANCO,[[x-.32,.12],[x+.32,.88]]]];return [[.12,'#f2b51d',[[-2.1,1.18],[2.1,1.18]]],[.12,'#f2b51d',[[-2.1,-.18],[2.1,-.18]]],o(-1.45),...e(-.5),...e(.42),o(1.4)]})(),
 cruzverde:cruz('#12803c'),
 bancolombia:[[.17,BLANCO,[[-.42,.74],[.44,.98]]],[.17,BLANCO,[[-.5,.38],[.5,.66]]],[.17,BLANCO,[[-.4,.06],[.42,.3]]]],
 davivienda:[[.16,BLANCO,[[-.62,.5],[0,1.02],[.62,.5]]],[.3,BLANCO,[[-.4,.2],[.4,.2]]]],
 dominos:[[.52,'#c8283a',[[-.3,.52],[.24,.86]]],[.52,'#1f5f9e',[[-.02,.1],[.52,.44]]],[.13,BLANCO,[[-.12,.6],[0,.68]]],[.12,BLANCO,[[.1,.16],[.2,.22]]],[.12,BLANCO,[[.3,.32],[.4,.38]]]],
 // La Castreña: mayúsculas amarillas inclinadas, con su virgulilla.
 castrena:(()=>{const l=letras('LA CASTRENA',{g:.22,aire:.2,color:'#dcd62a'}),x=caraMax(l);return [...l,[.12,'#dcd62a',[[x-1.72,1.26],[x-1.5,1.36],[x-1.3,1.24],[x-1.1,1.34]]]].map(([g,c,p])=>[g,c,p.map(([a,b])=>[a+b*.16,b])])})(),
 // Koaj, con su J de gancho corto; y ara, en minúscula redonda.
 koaj:(()=>{const c='#eceae2',l=letras('KOA',{g:.13,aire:.26,ancho:1.1,color:c}),x=caraMax(l);return [...l,[.13,c,[[x+.62,1],[x+.62,.3],...arco(x+.38,.28,.24,.28,0,-170,6)]]].map(([g,k,p])=>[g,k,p.map(([a,b])=>[a-.45,b])])})(),
 ara:(()=>{const c=BLANCO,a=x=>[[.2,c,arco(x,.4,.3,.34,0,360,12)],[.2,c,[[x+.32,.78],[x+.32,0]]]];return [...a(-.95),[.2,c,[[-.28,0],[-.28,.78]]],[.2,c,[[-.28,.45],[-.1,.7],[.12,.76]]],...a(.55)]})(),
 leclee:letras('LEC LEE',{g:.17,aire:.2,color:'#1b1c1e'}),
 economia:letras('DROGAS LA ECONOMIA',{g:.24,aire:.18,color:'#1f2a7a'}),
 seguros:(()=>{const l=letras('SEGUROS BOLIVAR',{g:.23,aire:.26,color:'#2c6a58'}),x=l.filter(([,,p])=>p.length===2&&p[0][0]===p[1][0]).map(([,,p])=>p[0][0]).sort((a,b)=>a-b),v=x.find(q=>q>1.9);return l.concat(v?[[.13,'#2c6a58',[[v-.04,1.16],[v+.16,1.38]]]]:[])})(),
 only:letras('ONLY',{g:.24,aire:.24,color:'#c8202c'}),
 smartfit:letras('SMART FIT',{g:.26,aire:.2,color:'#f5b21c'}),
 steren:letras('STEREN',{g:.2,aire:.22,color:BLANCO}),
 pink:letras('PINK',{g:.2,aire:.24,color:'#d0407a'}),
 homek:letras('HOMEK',{g:.18,aire:.24,color:'#c8302c'}),
 bodytech:letras('BODYTECH',{g:.17,aire:.24,color:'#e4e4e2'}),
 hornitos:letras('LOS HORNITOS',{g:.13,aire:.22,color:'#e8d0a0',remates:.07})
}
export const caja=k=>{let a=1e9,b=-1e9,y=1e9,Y=-1e9;for(const [g,,p] of marcas[k])for(const [x,z] of p){a=min(a,x-g/2);b=max(b,x+g/2);y=min(y,z-g/2);Y=max(Y,z+g/2)}return [a,y,b,Y]}
// Con `borde`, la misma marca más gruesa y de un solo color: el canto o el contorno que va detrás.
export const trazos=(k,borde=0,color)=>(borde?marcas[k].map(([g,,p])=>[g+borde,color,p]):marcas[k]).flatMap(caras)
// Letrero de la ficha -> marca trazada. Los demás quedan con su tablero y sus colores.
export const deFicha={"KOAJ":'koaj',"ara":'ara',"La Castreña":'castrena',"Lec Lee":'leclee',"Drogas La Economía":'economia',"LOUD":'loud',"OXXO":'oxxo',"McDonald's":'mcdonalds',"Cruz Verde":'cruzverde',"Bancolombia":'bancolombia',"Davivienda":'davivienda',"Domino's":'dominos',"adidas":'adidas',"ONLY":'only',"Smart Fit":'smartfit',"Steren":'steren',"Pink":'pink',"Homek":'homek',"BODYTECH":'bodytech',"Bodytech Sede":'bodytech',"Los Hornitos":'hornitos',"Panamericana":'panamericana',"Parqueadero":'flechas',"Supercentro 61":'supercentro',"Colsubsidio":'colsubsidio',"Outlet Todo":'outlet'}
