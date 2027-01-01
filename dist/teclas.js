// Teclas que el jugador puede cambiar. El resto del juego sigue hablando de la tecla de siempre («KeyE» es usar): codigo() traduce
// la que se oprimió, y conTecla() pone la elegida en los textos que la nombran.
// Esc, P, Enter, Tab, las flechas y los números quedan fijos: abren la pausa, el chat y las armas aunque lo demás cambie.
const CLAVE='bogotown.teclas'
export const ACCIONES=[
 {id:'adelante',de:'KeyW',nombre:'Adelante'},{id:'atras',de:'KeyS',nombre:'Atrás'},
 {id:'izquierda',de:'KeyA',nombre:'Izquierda'},{id:'derecha',de:'KeyD',nombre:'Derecha'},
 {id:'correr',de:'ShiftLeft',nombre:'Trotar'},{id:'saltar',de:'Space',nombre:'Saltar o frenar'},
 {id:'usar',de:'KeyE',nombre:'Hablar, comprar, subir o bajar'},{id:'atacar',de:'KeyJ',nombre:'Atacar'},
 {id:'arma',de:'KeyQ',nombre:'Cambiar de arma'},{id:'mapa',de:'KeyG',nombre:'Mapa de Bogotá'},
 {id:'volver',de:'KeyR',nombre:'Volver al inicio'},{id:'camello',de:'KeyK',nombre:'Camellar al volante'},
 {id:'pito',de:'KeyB',nombre:'Pito o timbre'},{id:'camara',de:'KeyC',nombre:'Cambiar cámara'},
 {id:'panorama',de:'KeyV',nombre:'Vista panorámica'},{id:'sonido',de:'KeyM',nombre:'Sonido'},
 {id:'interfaz',de:'KeyH',nombre:'Vista limpia'}
]
const FIJAS=/^(Escape|Enter|NumpadEnter|Tab|KeyP|Arrow\w+|Digit\d|F\d+|CapsLock|ContextMenu|(Meta|Control|Alt|OS)\w*)$/
const SIGNOS={Space:'Espacio',ShiftLeft:'⇧',ShiftRight:'⇧ der.',Backspace:'⌫',Delete:'Supr',Insert:'Ins'}
const por=id=>ACCIONES.find(a=>a.id===id),deSiempre=new Set(ACCIONES.map(a=>a.de))
export const sePuede=code=>!!code&&!FIJAS.test(code)

// elegidas: id → {code,letra}. Sólo lo que no es lo de siempre.
const elegidas=new Map(),porTecla=new Map(),oyentes=[]
function indexar(){porTecla.clear();for(const a of ACCIONES)porTecla.set(teclaDe(a.id),a)}
export const teclaDe=id=>elegidas.get(id)?.code??por(id).de
function cargar(){
 elegidas.clear()
 let d;try{d=JSON.parse(localStorage.getItem(CLAVE))}catch{}
 for(const a of ACCIONES){const q=d?.[a.id];if(sePuede(q?.code)&&typeof q.letra==='string'&&q.code!==a.de)elegidas.set(a.id,{code:q.code,letra:q.letra.slice(0,10)})}
 // Un guardado dañado podría dejar dos acciones en la misma tecla: se vuelve a lo de siempre.
 if(new Set(ACCIONES.map(a=>teclaDe(a.id))).size<ACCIONES.length)elegidas.clear()
 indexar()
}
cargar()
function avisar(){
 indexar()
 try{if(elegidas.size)localStorage.setItem(CLAVE,JSON.stringify(Object.fromEntries(elegidas)));else localStorage.removeItem(CLAVE)}catch{}
 for(const f of oyentes)f()
}
export const alCambiarTeclas=f=>{oyentes.push(f)}
export const hayCambios=()=>elegidas.size>0

// La tecla de siempre que corresponde a la oprimida. Vacío: era de una acción que ahora vive en otra tecla.
export function codigo(fisica){
 const a=porTecla.get(fisica)
 return a?a.de:deSiempre.has(fisica)?'':fisica
}
const letraDe=code=>SIGNOS[code]??code.replace(/^Key|^Numpad/,'')
export const etiqueta=id=>elegidas.get(id)?.letra||letraDe(por(id).de)
export const movimiento=()=>['adelante','izquierda','atras','derecha'].map(etiqueta).join(' ')
// 'Salir (E)' → 'Salir (U)'. El texto ya viene traducido y trae la letra de siempre suelta.
export function conTecla(texto,...ids){
 const cambios=new Map(ids.filter(id=>elegidas.has(id)).map(id=>[letraDe(por(id).de),etiqueta(id)]))
 return cambios.size?texto.replace(/(?<![\p{L}\d])[A-Z](?![\p{L}\d])/gu,l=>cambios.get(l)??l):texto
}

// Si la tecla ya era de otra acción, las dos se cambian entre sí: nunca queda una acción sin tecla. Devuelve la otra, o null.
export function asignar(id,code,tecla){
 if(!sePuede(code))return false
 const otra=porTecla.get(code),antes=teclaDe(id),letraAntes=etiqueta(id)
 if(otra?.id===id)return null
 const poner=(k,c,letra)=>{if(c===por(k).de)elegidas.delete(k);else elegidas.set(k,{code:c,letra})}
 // La letra la dice el teclado: en uno francés la tecla KeyQ es la A.
 const letra=SIGNOS[code]??(tecla?.length===1&&tecla.trim()?tecla.toUpperCase():letraDe(code))
 poner(id,code,letra)
 if(otra)poner(otra.id,antes,letraAntes)
 avisar()
 return otra??null
}
export function restablecer(){elegidas.clear();avisar()}
