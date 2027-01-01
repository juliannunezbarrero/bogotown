// Catálogo de armas, munición y billetera del jugador. Es un único estado
// compartido por las misiones (que pagan), la armería (que cobra) y accion.js
// (que gasta balas). Se guarda en localStorage, con versión (partida.js).
//
// clase: animación y modelo que usa el juego (0 puños, 1 compacta, 2 larga).
// daño: lo que recibe golpe() de peatones y carros (los puños hacen 24).
// cadencia: segundos por disparo. auto: dispara mientras se mantiene el clic.
// retroceso: sacudida de la cámara en radianes.
import {tr,region} from './idioma.js'
import {partida,objeto,numero} from './partida.js'
export const CALIBRES={
 '.38':{nombre:'.38 Special',paquete:12,precio:1500},
 '9mm':{nombre:'9 mm',paquete:30,precio:2000},
 '.50':{nombre:'.50 AE',paquete:14,precio:4000},
 'c12':{nombre:'Calibre 12',paquete:8,precio:3000},
 '7.62':{nombre:'7,62×39',paquete:30,precio:5000},
 '5.56':{nombre:'5,56',paquete:30,precio:5000},
 '.308':{nombre:'.308',paquete:10,precio:6000}
}
export const ARMAS=[
 {id:'punos',nombre:'Puños',clase:0,daño:24,alcance:1.6,cadencia:.44,auto:true,retroceso:.006},
 {id:'model10',nombre:'S&W Model 10',tipo:'Revólver',clase:1,calibre:'.38',precio:12000,daño:45,alcance:34,cadencia:.62,auto:false,retroceso:.02},
 {id:'glock17',nombre:'Glock 17',tipo:'Pistola',clase:1,calibre:'9mm',precio:15000,daño:30,alcance:36,cadencia:.26,auto:false,retroceso:.012},
 {id:'beretta92',nombre:'Beretta 92FS',tipo:'Pistola',clase:1,calibre:'9mm',precio:18000,daño:32,alcance:40,cadencia:.28,auto:false,retroceso:.011},
 {id:'uzi',nombre:'Uzi',tipo:'Subametralladora',clase:1,calibre:'9mm',precio:35000,daño:20,alcance:30,cadencia:.09,auto:true,retroceso:.009},
 {id:'r870',nombre:'Remington 870',tipo:'Escopeta',clase:2,calibre:'c12',precio:40000,daño:95,alcance:14,cadencia:.85,auto:false,retroceso:.045},
 {id:'deagle',nombre:'Desert Eagle',tipo:'Pistola',clase:1,calibre:'.50',precio:45000,daño:75,alcance:42,cadencia:.55,auto:false,retroceso:.04},
 {id:'mp5',nombre:'HK MP5',tipo:'Subametralladora',clase:2,calibre:'9mm',precio:50000,daño:24,alcance:38,cadencia:.08,auto:true,retroceso:.007},
 {id:'ak47',nombre:'AK-47',tipo:'Fusil',clase:2,calibre:'7.62',precio:80000,daño:44,alcance:55,cadencia:.11,auto:true,retroceso:.02},
 {id:'galil',nombre:'Galil ACE',tipo:'Fusil',clase:2,calibre:'5.56',precio:90000,daño:40,alcance:60,cadencia:.1,auto:true,retroceso:.014},
 {id:'r700',nombre:'Remington 700',tipo:'Francotirador',clase:2,calibre:'.308',precio:120000,daño:150,alcance:120,cadencia:1.3,auto:false,retroceso:.06}
]
export const CHALECO=40000
export const pesos=n=>'$'+Math.round(n).toLocaleString(region)
const faltan=n=>tr('Te faltan {plata}',{plata:pesos(n)})

// La plata de antes de la armería vivía con las misiones.
function rescatarPlata(d){
 if(d.plata!=null)return d
 try{return {...d,plata:JSON.parse(localStorage.getItem('bogotown.misiones'))?.plata}}catch{return d}
}
// Lo dañado vuelve a su valor inicial sin llevarse lo demás. Un arma o un calibre que ya no esté en el catálogo se conserva.
function validar(d){
 const armas=(Array.isArray(d.armas)?d.armas:[]).filter(id=>typeof id==='string'),balas={}
 for(const [cal,n] of Object.entries(objeto(d.balas)))balas[cal]=Math.floor(numero(n))
 return {plata:numero(d.plata),armas:[...new Set(['punos',...armas])],balas,chaleco:Math.round(numero(d.chaleco,100))}
}
const GUARDADO=partida('bogotown.arsenal',{pasos:[rescatarPlata],validar})

function crear(){
 const d=GUARDADO.leer(),estado={...d,armas:new Set(d.armas)}
 const oyentes=new Set()
 function guardar(){
  GUARDADO.guardar({plata:estado.plata,armas:[...estado.armas],balas:estado.balas,chaleco:Math.round(estado.chaleco)})
  for(const f of oyentes)f()
 }
 return {
  get plata(){return estado.plata},
  alCambiar(f){oyentes.add(f)},
  sumar(n){estado.plata+=n;guardar()},
  // Cobra si alcanza. Devuelve false cuando falta plata.
  pagar(n){if(estado.plata<n)return false;estado.plata-=n;guardar();return true},
  // Chaleco antibalas: de 0 a 100. Absorbe parte de cada bala hasta gastarse.
  get chaleco(){return estado.chaleco},
  comprarChaleco(){
   if(estado.chaleco>=100)return tr('Ya lo tienes puesto')
   if(estado.plata<CHALECO)return faltan(CHALECO-estado.plata)
   estado.plata-=CHALECO;estado.chaleco=100
   guardar();return null
  },
  gastarChaleco(n){
   const usado=Math.min(estado.chaleco,n)
   if(usado>0){estado.chaleco-=usado;guardar()}
   return usado
  },
  tiene:id=>estado.armas.has(id),
  balas:cal=>estado.balas[cal]||0,
  // Las que se tienen, en el orden del catálogo
  propias:()=>ARMAS.filter(a=>estado.armas.has(a.id)),
  comprar(id){
   const a=ARMAS.find(q=>q.id===id)
   if(!a||estado.armas.has(id))return tr('Ya la tienes')
   if(estado.plata<a.precio)return faltan(a.precio-estado.plata)
   estado.plata-=a.precio;estado.armas.add(id)
   // Cada arma trae un paquete de su munición
   estado.balas[a.calibre]=(estado.balas[a.calibre]||0)+CALIBRES[a.calibre].paquete
   guardar();return null
  },
  comprarBalas(cal){
   const c=CALIBRES[cal]
   if(estado.plata<c.precio)return faltan(c.precio-estado.plata)
   estado.plata-=c.precio;estado.balas[cal]=(estado.balas[cal]||0)+c.paquete
   guardar();return null
  },
  // Gasta una bala. Devuelve false si no quedan.
  usar(cal){
   if(!cal)return true
   if(!(estado.balas[cal]>0))return false
   estado.balas[cal]--;guardar();return true
  }
 }
}
export const arsenal=crear()
