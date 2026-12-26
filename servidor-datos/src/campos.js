// Lo único que se guarda de cada partida, y qué se acepta en cada campo. Lo demás se tira.
// dist/uso.js arma estos mismos campos; source/prueba_uso.mjs revisa que coincidan.
const uno=(...lista)=>({lista}),numero=(min,max,entero=true)=>({min,max,entero})
const MEGAPIXELES=uno('menos de 1','1 a 2','2 a 3','3 a 4','4 a 6','6 a 9','9 o más')
// Nombres de equipo que arma rotulo() en dist/uso.js.
const ROTULO={patron:/^[\p{L}\p{N} .,()+_-]{1,60}$/u},UUID=/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/
export const CAMPOS={
 id:{patron:/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/},
 envio:numero(1,12),
 version:{patron:/^V\d{1,3}\.\d{1,3}\.\d{1,3}$/},
 tipo:uno('celular','tableta','computador'),
 sistema:uno('iOS','Android','ChromeOS','Windows','macOS','Linux','otro'),
 sistema_version:numero(1,99),
 navegador:uno('Chrome','Safari','Firefox','Edge','Opera','Samsung','dentro de otra app','otro'),
 navegador_version:numero(1,999),
 gpu:uno('por software','Apple',...[1,2,3,4,5,6,7,8,9].map(n=>'Apple M'+n),'NVIDIA',...[20,30,40,50].map(n=>'NVIDIA RTX '+n),...[9,10,16].map(n=>'NVIDIA GTX '+n),
  'Intel','Intel Iris','Intel UHD','Intel HD','Intel Arc','AMD',...[5,6,7,9].map(n=>'AMD RX '+n+'000'),'Adreno',...[5,6,7,8].map(n=>'Adreno '+n+'00'),'Mali','PowerVR','Xclipse','otra'),
 memoria:uno(.25,.5,1,2,4,8,16,32,64),
 nucleos:uno('1 a 2','3 a 4','5 a 8','9 a 12','13 o más'),
 pantalla:MEGAPIXELES,
 dibujo:MEGAPIXELES,
 idioma:uno('es','en'),
 calidad:uno('auto','fluida','equilibrada','alta'),
 ahorro:uno('auto','si','no'),
 limitado:numero(0,1),
 paso:numero(0,9),
 bajadas:numero(0,9999),
 cargo:numero(0,1),
 carga_ms:numero(0,86400000),
 jugado_s:numero(0,604800),
 fps:numero(0,2000,false),
 ms_p95:numero(0,10000,false),
 cortes:numero(0,1000000),
 zona:uno('Chicó','Parque de la 93','Zona T','Usaquén','Portal del Norte','Guaymaral','Suba','Colina Campestre','Engativá','Portal de la 80','El Dorado','Fontibón','Kennedy','Bosa','Puente Aranda',
  'Simón Bolívar','El Campín','Chapinero','Santa Fe','Monserrate','La Candelaria','Los Mártires','Antonio Nariño','San Cristóbal','Rafael Uribe Uribe','Tunjuelito','Ciudad Bolívar','Usme'),
 zona_fps:numero(0,2000,false),
 webgl:uno('bien','perdido','no hay'),
 errores:numero(0,9999),
 // Texto libre: corto, sin direcciones ni caracteres de control.
 error:{patron:/^(?!.*:\/\/)[^\p{C}]{0,140}$/u},
 // Al azar y guardado en el navegador del jugador: dice que volvió, no quién es.
 jugador:{patron:UUID},
 origen:uno('X','Instagram','Facebook','TikTok','LinkedIn','WhatsApp','YouTube','Reddit','GitHub','Google','otro buscador','otro sitio','directo','el mismo juego'),
 modelo:ROTULO,
 tarjeta:ROTULO,
 etapa:uno('bajando el juego','abriendo la ciudad','armando la cuadra','calles y tráfico','últimos detalles','listo'),
 eventos:{eventos:70},
 en_linea:numero(0,1),
 cierre:numero(0,1)
}
CAMPOS.zona_mas=CAMPOS.zona
// Cada evento es [segundo de juego, qué, cuál].
const EVENTOS={
 'viaje':CAMPOS.zona,
 'vehículo':uno('carro','deportivo','taxi','ambulancia','bus','articulado','moto','bicicleta','avioneta','TransMilenio de pasajero'),
 'sala':uno('entró','salió'),
 // Mensaje, archivo y línea, y el camino. Sin direcciones.
 'error':{patron:/^(?!.*:\/\/)[^\p{C}]{1,320}$/u},
 'encargo':{patron:/^[\w-]{1,24}$/}
}
const SEGUNDO=numero(0,604800)
const evento=e=>Array.isArray(e)&&e.length===3&&sirve(SEGUNDO,e[0])&&Object.hasOwn(EVENTOS,e[1])&&sirve(EVENTOS[e[1]],e[2])
const OBLIGATORIOS=['id','envio','version','cargo']
const sirve=(c,v)=>c.eventos?Array.isArray(v)&&v.length<=c.eventos&&v.every(evento):c.lista?c.lista.includes(v):c.patron?typeof v==='string'&&c.patron.test(v):Number.isFinite(v)&&v>=c.min&&v<=c.max&&(!c.entero||Number.isInteger(v))
// La fila lista para guardar, en el orden de CAMPOS, o null si algún valor no es de los esperados.
export function validar(datos){
 if(!datos||typeof datos!=='object'||Array.isArray(datos))return null
 const fila=[]
 for(const [nombre,campo] of Object.entries(CAMPOS)){
  const v=Object.hasOwn(datos,nombre)?datos[nombre]??null:null
  if(v===null?OBLIGATORIOS.includes(nombre):!sirve(campo,v))return null
  fila.push(v!==null&&campo.eventos?JSON.stringify(v):v)
 }
 return fila
}
