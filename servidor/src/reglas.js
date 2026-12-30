// Lo que el servidor sabe de la plata: cuánto paga cada cosa, cuánto se demora como mínimo y cuánto cuesta lo que se compra.
// El navegador sólo cuenta qué pasó («entregué esta carrera»); el valor sale de aquí. Son los mismos números de
// dist/misiones.js, trabajos.js, multijugador.js, arsenal.js, ropero.js y casas.js: source/prueba_cedula.mjs revisa que coincidan.

// Cada temporada dura dos meses y empieza de cero para todos: seis al año, con la fecha de Bogotá.
export const MESES=2
const BOGOTA=5*36e5
export function temporada(ms){
 const d=new Date(ms-BOGOTA)
 return d.getUTCFullYear()+'-'+(Math.floor(d.getUTCMonth()/MESES)+1)
}
export function finTemporada(ms){
 const d=new Date(ms-BOGOTA)
 return Date.UTC(d.getUTCFullYear(),(Math.floor(d.getUTCMonth()/MESES)+1)*MESES,1)+BOGOTA
}
export const dia=ms=>Math.floor((ms-BOGOTA)/864e5)

// Misión: [lo que paga, segundos que gasta]. Ninguna rinde más de 500 por segundo, que es lo de repartir sin parar en un buen carro:
// si una corta pagara mejor, repetirla sería el negocio. Quien la haga más rápido usa el tiempo que lleva guardado.
export const MISIONES={paseo:[5000,20],reloj:[15000,30],almuerzo:[12000,30],urgente:[25000,50],norte:[30000,60],tinto:[14000,30],
 abuela:[22000,90],piques:[28000,60],mensajero:[26000,60],vigilancia:[24000,60]}
// Trabajo: [base, por metro, lo más que se multiplica con carro de lujo, propina y racha, propina fija]
export const TRABAJOS={taxi:[3500,13,1.8,0],domicilio:[2500,10,1.5,3000],ambulancia:[6000,14,1.5,3000],app:[3000,11,2.7,0],encomienda:[8000,12,1.8,0]}
export const EN_LINEA={baja:[2000,15],partida:[10000,120]}
export const PRECIOS={
 'arma:model10':12000,'arma:glock17':15000,'arma:beretta92':18000,'arma:uzi':35000,'arma:r870':40000,'arma:deagle':45000,
 'arma:mp5':50000,'arma:ak47':80000,'arma:galil':90000,'arma:r700':120000,
 'pinta:obrero01':16000,'pinta:hombre04':18000,'pinta:repartidor01':20000,'pinta:hombre17':22000,'pinta:rappi01':30000,'pinta:vigilante01':60000,
 'pinta:hombre05':34000,'pinta:hombre12':38000,'pinta:hombre07':48000,'pinta:oficina06':70000,'pinta:hombre03':85000,'pinta:oficina05':140000,
 'casa:niza':120000,'casa:chico':450000,'casa:lagartos':1200000
}
// Lo que sólo puede tener una persona en toda la ciudad (un lote, un local): {id: precio}. Todavía no se vende nada así.
export const UNICAS={}

// Lo más que puede pagar un motivo y los segundos que gasta, o null si no existe.
export function regla(motivo){
 const [clase,id,m]=String(motivo).split(':')
 // Una misión que el juego ya trae y este servidor todavía no: que nadie pierda su plata por eso.
 if(clase==='mision'&&id){const [max,seg]=Object.hasOwn(MISIONES,id)?MISIONES[id]:[15000,60];return {max,seg}}
 if(clase==='trabajo'&&Object.hasOwn(TRABAJOS,id)){
  const metros=Math.max(0,Math.min(15000,Number(m)||0)),[base,metro,por,propina]=TRABAJOS[id]
  // Recoger, llevar a unos 80 km/h en línea recta y entregar.
  return {max:Math.ceil((base+metro*metros+propina)*por/100)*100,seg:25+metros/22}
 }
 if(id===undefined&&Object.hasOwn(EN_LINEA,clase)){const [max,seg]=EN_LINEA[clase];return {max,seg}}
 return null
}
