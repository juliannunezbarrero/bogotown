// Protagonista y ropa del jugador. Se elige entre PROTAGONISTAS; cada pinta es
// el cuerpo de una de las personas de calle/*.bin, que traen la ropa horneada,
// con la cabeza del protagonista encima (modelosPersonas.js arma la persona
// 'cabeza+cuerpo'). Estado único, guardado en localStorage: lo comprado, lo
// puesto y el rostro. Lo usan las tiendas de ropa (ropa.js), el ropero de las casas
// (casas.js) y accion.js, que dibuja al jugador con la pinta puesta.
import {arsenal,pesos} from './arsenal.js'
import {PERSONA} from './protagonista.js'

// Entre quiénes se escoge (menú de pausa). El nombre describe lo que se ve y es el texto accesible del retrato.
// El orden es el de las casillas de retratos.webp (source/personas/retratos.html).
export const PROTAGONISTAS=[
 {id:'mujer07',cuerpo:'m',nombre:'Pelo recogido y chaqueta café'},
 {id:'mujer11',cuerpo:'m',nombre:'Moña y vestido café'},
 {id:'oficinaf01',cuerpo:'m',nombre:'Pelo corto y traje negro'},
 {id:'mujer68',cuerpo:'m',nombre:'Pelo canoso, gafas y chaqueta vinotinto'},
 {id:PERSONA,cuerpo:'h',nombre:'Buzo café'},
 {id:'hombre17',cuerpo:'h',nombre:'Gorra y buzo azul'},
 {id:'hombre12',cuerpo:'h',nombre:'Chaqueta de jean'},
 {id:'hombre05',cuerpo:'h',nombre:'Barba canosa y chaleco beige'}
]
// La fila PERSONA es la ropa propia de quien se haya escogido. cuerpo: la cabeza de mujer sobre un cuerpo de
// hombre deja marcas en el cuello (y al revés), así que cada quien viste las de su cuerpo. solo: la pinta que
// se mancha sobre otras pieles.
// tienda: en cuál almacén se consigue (ver TIENDAS). grupo: título dentro del catálogo.
export const PINTAS=[
 {id:PERSONA,nombre:'Tu propia ropa',nota:'La de siempre',precio:0},
 // El Baratillo de Unilago
 {id:'obrero01',nombre:'Camisa de jean y jean claro',tienda:'unilago',grupo:'Ropa de calle',cuerpo:'h',precio:16000},
 {id:'hombre04',nombre:'Buzo negro y pantalón cargo',tienda:'unilago',grupo:'Ropa de calle',cuerpo:'h',precio:18000},
 {id:'repartidor01',nombre:'Leñadora roja y botas',tienda:'unilago',grupo:'Ropa de calle',cuerpo:'h',precio:20000},
 {id:'hombre17',nombre:'Buzo azul y gris',tienda:'unilago',grupo:'Ropa de calle',cuerpo:'h',precio:22000},
 {id:'mujer04',nombre:'Chaqueta negra con capucha y pantalón verde',tienda:'unilago',grupo:'Ropa de calle',cuerpo:'m',precio:20000},
 {id:'rappi01',nombre:'Domiciliario con maleta',tienda:'unilago',grupo:'Dotaciones',cuerpo:'h',precio:30000},
 {id:'vigilante01',nombre:'Uniforme de vigilante',tienda:'unilago',grupo:'Dotaciones',cuerpo:'h',precio:60000},
 // Bulevar Niza
 {id:'hombre05',nombre:'Chaleco beige de reportero',tienda:'niza',grupo:'Casual',cuerpo:'h',solo:PERSONA,precio:34000},
 {id:'hombre12',nombre:'Chaqueta de jean',tienda:'niza',grupo:'Casual',cuerpo:'h',precio:38000},
 {id:'hombre07',nombre:'Blazer gris con jean',tienda:'niza',grupo:'Casual',cuerpo:'h',precio:48000},
 {id:'mujer14',nombre:'Saco gris tejido',tienda:'niza',grupo:'Casual',cuerpo:'m',precio:36000},
 {id:'mujer11',nombre:'Vestido café y botas',tienda:'niza',grupo:'Casual',cuerpo:'m',precio:44000},
 // Centro Andino
 {id:'oficina06',nombre:'Camisa blanca y pantalón negro',tienda:'andino',grupo:'Oficina',cuerpo:'h',precio:70000},
 {id:'hombre03',nombre:'Blazer de paño',tienda:'andino',grupo:'Oficina',cuerpo:'h',precio:85000},
 {id:'oficinaf04',nombre:'Blazer de rayas',tienda:'andino',grupo:'Oficina',cuerpo:'m',precio:80000},
 {id:'oficina05',nombre:'Traje negro con corbata',tienda:'andino',grupo:'De gala',cuerpo:'h',precio:140000},
 {id:'oficinaf01',nombre:'Traje negro y camisa clara',tienda:'andino',grupo:'De gala',cuerpo:'m',precio:130000}
]
// Persona que se dibuja con esa pinta puesta.
export const personaDe=id=>!id||id===PERSONA||id===ropero.rostro?ropero.rostro:ropero.rostro+'+'+id
// Vendedor en el andén, frente al almacén.
export const TIENDAS=[
 {id:'unilago',nombre:'El Baratillo',lugar:'Unilago',lema:'Ropa de calle y dotaciones, al precio que es.',
  vendedor:{nombre:'Doña Nubia',modelo:1,persona:'mujer08',x:113.4,z:1527}},
 {id:'niza',nombre:'Almacén Bulevar',lugar:'Bulevar Niza',lema:'Lo de diario, bien puesto.',
  vendedor:{nombre:'Sebastián',modelo:0,persona:'hombre12',x:-3627.5,z:-2404.5}},
 {id:'andino',nombre:'Sastrería Andino',lugar:'Centro Andino',lema:'Para que lo dejen entrar a donde sea.',
  vendedor:{nombre:'Don Octavio',modelo:2,persona:'oficina05',x:399.6,z:1098.4}}
]
const CLAVE='bogotown.ropero'
export const pinta=id=>PINTAS.find(q=>q.id===id)
const protagonista=id=>PROTAGONISTAS.find(q=>q.id===id)
// La regla del catálogo, en un solo sitio: la usan tiendas, clóset, compras y cambios.
const sirve=(q,rostro)=>q.id===PERSONA||q.id!==rostro&&q.cuerpo===protagonista(rostro).cuerpo&&(!q.solo||q.solo===rostro)

function crear(){
 let d={}
 try{d=JSON.parse(localStorage.getItem(CLAVE))||{}}catch{}
 const propias=new Set((Array.isArray(d.pintas)?d.pintas:[]).filter(pinta))
 propias.add(PERSONA)
 let rostro=protagonista(d.rostro)?d.rostro:PERSONA
 const leQueda=id=>!!pinta(id)&&sirve(pinta(id),rostro)
 const catalogo=()=>PINTAS.filter(q=>sirve(q,rostro))
 let puesta=propias.has(d.puesta)&&leQueda(d.puesta)?d.puesta:PERSONA
 const oyentes=new Set()
 function guardar(){
  try{localStorage.setItem(CLAVE,JSON.stringify({pintas:[...propias],puesta,rostro}))}catch{}
  for(const f of oyentes)f(puesta)
 }
 return {
  get puesta(){return puesta},
  get rostro(){return rostro},
  // Lo que puede vestir el protagonista actual.
  catalogo,
  // Cambia de protagonista; lo comprado se conserva aunque no le sirva.
  elegir(id){
   if(!protagonista(id))return 'Ese personaje no existe'
   if(rostro===id)return null
   rostro=id
   if(!leQueda(puesta))puesta=PERSONA
   guardar();return null
  },
  tiene:id=>propias.has(id),
  // En el orden del catálogo
  propias:()=>catalogo().filter(q=>propias.has(q.id)),
  alCambiar(f){oyentes.add(f)},
  // Compra y deja la pinta puesta. Devuelve el motivo si no se pudo.
  comprar(id){
   const q=pinta(id)
   if(!q)return 'Esa pinta no existe'
   if(!leQueda(id))return 'Esa pinta no te sirve'
   if(propias.has(id))return 'Ya la tienes'
   if(arsenal.plata<q.precio)return 'Te faltan '+pesos(q.precio-arsenal.plata)
   if(!arsenal.pagar(q.precio))return "Saldo insuficiente"
   propias.add(id);puesta=id
   guardar();return null
  },
  poner(id){
   if(!propias.has(id))return 'No la has comprado'
   if(!leQueda(id))return 'Esa pinta no te sirve'
   if(puesta===id)return null
   puesta=id;guardar();return null
  }
 }
}
export const ropero=crear()
