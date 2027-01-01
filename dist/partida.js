// Lo que se guarda de la partida, con versión. Cada clave de localStorage lleva un campo `v` junto a sus datos, sin envolverlos:
// una versión anterior del juego, que no lo conoce, los sigue leyendo. Al guardar le quita la `v`, así que una partida sin `v`
// cuenta como la 1 y cada paso de `pasos` debe poder repetirse sin daño. El primero la lleva de la 1 a la 2, y así.
// `validar` recibe lo leído y devuelve los datos completos y sanos, en el mismo orden en que se guardan.
const RESPALDO='bogotown.respaldo.'
export const objeto=q=>q&&typeof q==='object'&&!Array.isArray(q)?q:{}
// Un número de 0 a `tope`. Los que quedaron como texto también sirven.
export function numero(q,tope=Infinity){
 const n=typeof q==='string'&&!q.trim()?NaN:typeof q==='number'||typeof q==='string'?Number(q):NaN
 return Number.isFinite(n)?Math.max(0,Math.min(tope,n)):0
}
export function partida(clave,{pasos=[],validar}){
 const version=pasos.length+1
 let original=null,futura=false
 const texto=d=>JSON.stringify({v:version,...d})
 return {
  leer(){
   let d={}
   original=null;futura=false
   try{original=localStorage.getItem(clave)}catch{}
   try{d=objeto(JSON.parse(original))}catch{}
   const {v,...datos}=d,desde=Number.isInteger(v)&&v>0?v:1
   // La escribió un juego más nuevo: se entiende lo que se pueda y no se toca.
   futura=desde>version
   const sanos=validar(pasos.slice(desde-1).reduce((q,paso)=>paso(q),datos))
   if(original===texto(sanos))original=null
   return sanos
  },
  guardar(datos){
   if(futura)return
   // Lo que había antes de arreglarlo o pasarlo de versión queda en una copia.
   if(original!=null)try{localStorage.setItem(RESPALDO+clave.replace('bogotown.',''),original)}catch{}
   original=null
   try{localStorage.setItem(clave,texto(datos))}catch{}
  }
 }
}
