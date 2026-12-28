// Ropa del jugador. El personaje es siempre el mismo: cada pinta es el cuerpo
// de una de las personas de calle/*.bin, que traen la ropa horneada, con la
// cabeza del protagonista encima (modelosPersonas.js arma la persona
// 'cabeza+cuerpo'). Estado único, guardado en localStorage: lo comprado y lo
// puesto. Lo usan las tiendas de ropa (ropa.js), el ropero de las casas
// (casas.js) y accion.js, que dibuja al jugador con la pinta puesta.
import {arsenal,pesos} from './arsenal.js'
import {PERSONA} from './protagonista.js'

// tienda: en cuál almacén se consigue (ver TIENDAS). grupo: título dentro del catálogo.
export const PINTAS=[
 {id:PERSONA,nombre:'Buzo café y pantalón oscuro',nota:'La de siempre',precio:0},
 // El Baratillo de Unilago
 {id:'obrero01',nombre:'Camisa de jean y jean claro',tienda:'unilago',grupo:'Ropa de calle',precio:16000},
 {id:'hombre04',nombre:'Buzo negro y pantalón cargo',tienda:'unilago',grupo:'Ropa de calle',precio:18000},
 {id:'repartidor01',nombre:'Leñadora roja y botas',tienda:'unilago',grupo:'Ropa de calle',precio:20000},
 {id:'hombre17',nombre:'Buzo azul y gris',tienda:'unilago',grupo:'Ropa de calle',precio:22000},
 {id:'rappi01',nombre:'Domiciliario con maleta',tienda:'unilago',grupo:'Dotaciones',precio:30000},
 {id:'vigilante01',nombre:'Uniforme de vigilante',tienda:'unilago',grupo:'Dotaciones',precio:60000},
 // Bulevar Niza
 {id:'hombre05',nombre:'Chaleco beige de reportero',tienda:'niza',grupo:'Casual',precio:34000},
 {id:'hombre12',nombre:'Chaqueta de jean',tienda:'niza',grupo:'Casual',precio:38000},
 {id:'hombre07',nombre:'Blazer gris con jean',tienda:'niza',grupo:'Casual',precio:48000},
 // Centro Andino
 {id:'oficina06',nombre:'Camisa blanca y pantalón negro',tienda:'andino',grupo:'Oficina',precio:70000},
 {id:'hombre03',nombre:'Blazer de paño',tienda:'andino',grupo:'Oficina',precio:85000},
 {id:'oficina05',nombre:'Traje negro con corbata',tienda:'andino',grupo:'De gala',precio:140000}
]
// Persona que se dibuja con esa pinta puesta.
export const personaDe=id=>id&&id!==PERSONA?PERSONA+'+'+id:PERSONA
// Vendedor en el andén, frente al almacén. interior: clave de casaInterior.js, si se puede entrar.
export const TIENDAS=[
 {id:'unilago',nombre:'El Baratillo',lugar:'Unilago',interior:'baratillo',lema:'Ropa de calle y dotaciones, al precio que es.',
  vendedor:{nombre:'Doña Nubia',modelo:1,persona:'mujer08',x:113.4,z:1527}},
 {id:'niza',nombre:'Almacén Bulevar',lugar:'Bulevar Niza',lema:'Lo de diario, bien puesto.',
  vendedor:{nombre:'Sebastián',modelo:0,persona:'hombre12',x:-3627.5,z:-2404.5}},
 {id:'andino',nombre:'Sastrería Andino',lugar:'Centro Andino',lema:'Para que lo dejen entrar a donde sea.',
  vendedor:{nombre:'Don Octavio',modelo:2,persona:'oficina05',x:399.6,z:1098.4}}
]
const CLAVE='bogotown.ropero'
export const pinta=id=>PINTAS.find(q=>q.id===id)

function crear(){
 let d={}
 try{d=JSON.parse(localStorage.getItem(CLAVE))||{}}catch{}
 const propias=new Set((Array.isArray(d.pintas)?d.pintas:[]).filter(pinta))
 propias.add(PERSONA)
 let puesta=propias.has(d.puesta)?d.puesta:PERSONA
 const oyentes=new Set()
 function guardar(){
  try{localStorage.setItem(CLAVE,JSON.stringify({pintas:[...propias],puesta}))}catch{}
  for(const f of oyentes)f(puesta)
 }
 return {
  get puesta(){return puesta},
  tiene:id=>propias.has(id),
  // En el orden del catálogo
  propias:()=>PINTAS.filter(q=>propias.has(q.id)),
  alCambiar(f){oyentes.add(f)},
  // Compra y deja la pinta puesta. Devuelve el motivo si no se pudo.
  comprar(id){
   const q=pinta(id)
   if(!q)return 'Esa pinta no existe'
   if(propias.has(id))return 'Ya la tienes'
   if(arsenal.plata<q.precio)return 'Te faltan '+pesos(q.precio-arsenal.plata)
   if(!arsenal.pagar(q.precio))return "Saldo insuficiente"
   propias.add(id);puesta=id
   guardar();return null
  },
  poner(id){
   if(!propias.has(id))return 'No la has comprado'
   if(puesta===id)return null
   puesta=id;guardar();return null
  }
 }
}
export const ropero=crear()
