// Qué tan peligrosa es cada estación troncal, para los turnos de conductorTM.js. No es un invento: sale de los
// conteos de hurtos que publicó la prensa con datos de la Policía Metropolitana y del Distrito.
//  · Enero a marzo de 2026 (Noticias Caracol, Publimetro): más casos en Guatoque-Veraguas, Portal Norte, Calle 76,
//    Portal Américas y Calle 100; menos en Perdomo, Carrera 47, Madelena, Niza-Calle 127 y Ferias.
//  · Las 50 con más casos en 2022 (Portafolio): Avenida Jiménez, Universidades, Portal Norte, Banderas, Calle 76…
// Las que no aparecen en ninguna de las dos listas quedan en 1.
export const NIVELES=['Tranquila','Normal','Con cuidado','Peligrosa']
const ALTO=[7201,2000,5000,2300,9110,14003,5100,6111,7111,12003,9123]
const MEDIO=[14005,9122,9114,2200,2303,8000,7103,9000,7107,2101,2304,2105,2104,2202,7112,9116,9119,2205,4000,9111,9113,9117,
 7102,14004,10002,10005,7110,9100,7108,7109,7106,7113,7101,9001,6000]
const BAJO=[7001,4106,7002,3006,4103]
const nivel=new Map([[ALTO,3],[MEDIO,2],[BAJO,0]].flatMap(([l,n])=>l.map(id=>[id,n])))
export const peligroDe=id=>nivel.get(+id)??1
export const esNoche=h=>h<6||h>=18

// Qué pasa en cada tramo del turno: `pasa[i]` ocurre entre la parada i y la siguiente. Siempre hay al menos un
// atraco, que cae casi siempre donde más roban; de noche hay más. Nunca van dos seguidos.
const PESO=[.15,.5,1.3,3],OTRO=[0,.04,.12,.24]
export function programa(peligros,noche=false,azar=Math.random){
 const n=peligros.length-1,pasa=Array(n+1).fill(null)
 if(n<1)return pasa
 // En el primer tramo se aprende a manejar: solo hay atraco si el turno no tiene otro.
 const desde=n>1?1:0
 let total=0
 for(let i=desde;i<n;i++)total+=PESO[peligros[i]]
 let k=azar()*total,fijo=desde
 while(fijo<n-1&&(k-=PESO[peligros[fijo]])>0)fijo++
 pasa[fijo]='atraco'
 for(let i=desde;i<n;i++)if(!pasa[i]&&pasa[i-1]!=='atraco'&&pasa[i+1]!=='atraco'&&azar()<OTRO[peligros[i]]*(noche?1.7:1))pasa[i]='atraco'
 const bolsa=['canta','vende','mareo','canta','afan','vende']
 for(let i=bolsa.length-1;i>0;i--){const j=Math.floor(azar()*(i+1));[bolsa[i],bolsa[j]]=[bolsa[j],bolsa[i]]}
 for(let i=0;i<n;i++)if(!pasa[i]&&(i>0||azar()<.6)){
  let j=bolsa.findIndex(e=>e!==pasa[i-1]);if(j<0)j=0
  pasa[i]=bolsa.splice(j,1)[0]??null
 }
 return pasa
}
