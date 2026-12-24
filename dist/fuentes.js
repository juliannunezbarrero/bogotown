// La primera vez que un lienzo usa una familia, un peso o un estilo, Chrome
// resuelve la fuente y prepara sus glifos: 1 a 4 ms por combinación y unos
// 60 ms la primera de todas (medido en Chrome con Metal). Los rótulos de
// cafés, placas y buses se pintan en pleno juego. Pintar cada combinación una
// vez durante la carga, por turnos, deja ese costo fuera del recorrido.
const familias=[
 ['Arial',['normal','500','600','bold','800','900'],true],
 ['Arial, sans-serif',['normal','500','600','bold','800','900'],true],
 ['Arial, Helvetica, sans-serif',['bold'],false],
 ['Georgia',['normal','500','600','bold','900'],true],
 ['Georgia, serif',['normal','500','600','bold','900'],true],
 ['Georgia, "Times New Roman", serif',['600','bold'],false],
 ['"Arial Narrow","Roboto Condensed",Arial',['bold'],false],
 ['"Trebuchet MS", Arial, sans-serif',['normal','bold'],false],
 ['Times New Roman',['normal','bold'],false],
 ['Impact,sans-serif',['normal'],false],
 ['Impact,"Arial Black",sans-serif',['normal'],false],
 ['"Arial Black", Impact, sans-serif',['normal'],false],
 ['"Arial Rounded MT Bold", Arial, sans-serif',['normal','900'],false],
 ['"Arial Rounded MT Bold", "Arial Black", sans-serif',['normal','900'],false],
 ['Nunito, "Arial Rounded MT Bold", sans-serif',['bold'],false],
 ['"Marker Felt", "Comic Sans MS", sans-serif',['normal'],false],
 ['"Brush Script MT","Segoe Script","Marker Felt",cursive',['normal'],false],
 ['system-ui',['bold','600','700','900'],false],
 ['monospace',['bold'],false]
]
const muestra='ABCÁÉÑabcñé 0123456789 .,-·&'
export function calentarFuentes(){
 if(typeof document==='undefined')return null
 const pendientes=[]
 for(const [familia,pesos,cursiva] of familias)for(const peso of pesos){
  pendientes.push(`${peso} 40px ${familia}`)
  if(cursiva)pendientes.push(`italic ${peso} 40px ${familia}`)
 }
 // Los lienzos del juego usan los dos caminos de Chrome: con lectura
 // frecuente (CPU) y acelerado. Calentar los dos con una sola muestra.
 const lienzo=()=>{const c=document.createElement('canvas');c.width=c.height=48;return c}
 const cpu=lienzo().getContext('2d',{willReadFrequently:true}),gpu=lienzo().getContext('2d')
 let i=0
 // Avanzar durante `ms`. Devuelve true al terminar.
 return function paso(ms){
  const fin=performance.now()+ms
  while(i<pendientes.length){
   const f=pendientes[i++]
   for(const g of [cpu,gpu]){g.font=f;g.fillText(muestra,0,40)}
   if(performance.now()>=fin)break
  }
  return i>=pendientes.length
 }
}
