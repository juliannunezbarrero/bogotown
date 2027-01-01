// Volumen de efectos, ambiente y música por separado. Cada canal es una ganancia antes de la salida: quien suena se conecta a
// canal(ac,'ambiente') en vez de a ac.destination, y mover la barra cambia lo que ya está sonando.
const CLAVE='bogotown.volumen'
export const CANALES=['efectos','ambiente','musica']
// nivel: 0 a 1. mudo aparte, para que al volver a activarlo quede donde estaba.
const estado={efectos:{nivel:1,mudo:false},ambiente:{nivel:1,mudo:false},musica:{nivel:1,mudo:false}}
try{
 const d=JSON.parse(localStorage.getItem(CLAVE))
 for(const c of CANALES){const q=d?.[c];if(q&&q.nivel>=0&&q.nivel<=1){estado[c].nivel=+q.nivel;estado[c].mudo=!!q.mudo}}
}catch{}
const salidas=new WeakMap(),abiertas=[]
export const volumen=c=>estado[c].mudo?0:estado[c].nivel
export const canalMudo=c=>volumen(c)===0
export const nivelDe=c=>estado[c].nivel
// Una sola ganancia por canal y destino.
export function canal(ac,c,destino=ac.destination){
 let q=salidas.get(destino)
 if(!q)salidas.set(destino,q={})
 if(!q[c]){
  const g=q[c]=ac.createGain()
  g.gain.value=volumen(c);g.connect(destino);abiertas.push({c,g,ac})
 }
 return q[c]
}
function aplicar(c){
 try{localStorage.setItem(CLAVE,JSON.stringify(estado))}catch{}
 // Con el juego en pausa el contexto está detenido: el valor directo queda listo para cuando vuelva.
 for(const q of abiertas)if(q.c===c)q.g.gain.value=volumen(c)
}
export function ponerVolumen(c,n){estado[c].nivel=Math.max(0,Math.min(1,Number(n)||0));estado[c].mudo=false;aplicar(c)}
export function silenciarCanal(c,mudo=!canalMudo(c)){
 estado[c].mudo=mudo
 if(!mudo&&!estado[c].nivel)estado[c].nivel=1
 aplicar(c)
}
