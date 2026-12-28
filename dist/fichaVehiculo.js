// Cartel de marca y modelo al subir a un vehículo.
// Muestra el emblema, la tipografía característica de la marca y el modelo durante 10 s.
import {tr} from './idioma.js'

const MARCAS={
 renault:{
  marca:'RENAULT',
  acento:'#ffcf00',
  fuente:'"Arial Narrow","Helvetica Neue",Arial,sans-serif',
  estilo:'font-weight:800;letter-spacing:.18em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#17191c"/><path d="M32 8 49 32 32 56 15 32Z" fill="none" stroke="#ffcf00" stroke-width="5.2" stroke-linejoin="round"/><path d="M32 17 42.5 32 32 47 21.5 32Z" fill="none" stroke="#fff4b8" stroke-width="2.6" stroke-linejoin="round"/></svg>'
 },
 kia:{
  marca:'KIA',
  acento:'#e5e7eb',
  fuente:'"Trebuchet MS","Arial Black",sans-serif',
  estilo:'font-weight:900;letter-spacing:.26em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#0e1116"/><path d="M12 42V22h4v9l9-9h5l-9 9 9 11h-5l-7-8-2 2v6Zm21 0V22h4v20Zm8 0 9-20h4v20h-4v-11l-5 11Z" fill="#f8fafc"/></svg>'
 },
 toyota:{
  marca:'TOYOTA',
  acento:'#eb0a1e',
  fuente:'"Helvetica Neue",Arial,sans-serif',
  estilo:'font-weight:850;letter-spacing:.16em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#181214"/><ellipse cx="32" cy="32" rx="22" ry="15" fill="none" stroke="#eb0a1e" stroke-width="3.8"/><ellipse cx="32" cy="32" rx="6.5" ry="13.5" fill="none" stroke="#f8fafc" stroke-width="2.8"/><ellipse cx="32" cy="25.5" rx="14" ry="5.2" fill="none" stroke="#f8fafc" stroke-width="2.8"/></svg>'
 },
 mazda:{
  marca:'mazda',
  acento:'#cbd5e1',
  fuente:'"Century Gothic","Trebuchet MS",sans-serif',
  estilo:'font-weight:700;letter-spacing:.2em;text-transform:lowercase',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#12161d"/><ellipse cx="32" cy="32" rx="22" ry="17" fill="none" stroke="#e2e8f0" stroke-width="3.6"/><path d="M13 24c7 1 13 6 19 15 6-9 12-14 19-15-4 8-11 16-19 22-8-6-15-14-19-22Z" fill="#e2e8f0"/></svg>'
 },
 suzuki:{
  marca:'SUZUKI',
  acento:'#e30613',
  fuente:'"Arial Black",Arial,sans-serif',
  estilo:'font-weight:900;letter-spacing:.14em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#1a1112"/><path d="M21 15h22l-8 7h-9l17 12-12 15H17l9-8h10L19 29Z" fill="#e30613"/></svg>'
 },
 hyundai:{
  marca:'HYUNDAI',
  acento:'#60a5fa',
  fuente:'"Segoe UI","Helvetica Neue",Arial,sans-serif',
  estilo:'font-weight:800;letter-spacing:.18em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#0b1829"/><ellipse cx="32" cy="32" rx="23" ry="14" fill="none" stroke="#93c5fd" stroke-width="3.4"/><path d="M22 42 28 22h4l-2.5 8.5c3.5-.8 6.5-1.5 9.5-8.5h4L37 42h-4l2.4-8.2c-3.4.8-6.4 1.6-9.4 8.2Z" fill="#eff6ff"/></svg>'
 },
 nissan:{
  marca:'NISSAN',
  acento:'#e2e8f0',
  fuente:'"Trebuchet MS",Arial,sans-serif',
  estilo:'font-weight:800;letter-spacing:.22em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#14161a"/><circle cx="32" cy="32" r="19" fill="none" stroke="#e2e8f0" stroke-width="3.4"/><rect x="8" y="26" width="48" height="12" rx="2" fill="#14161a" stroke="#e2e8f0" stroke-width="2.4"/><text x="32" y="34.8" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="9.5" letter-spacing="1.4" fill="#fff">NISSAN</text></svg>'
 },
 chevrolet:{
  marca:'CHEVROLET',
  acento:'#eab308',
  fuente:'"Helvetica Neue",Arial,sans-serif',
  estilo:'font-weight:850;letter-spacing:.15em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#181610"/><path d="M10 27h16v-6h12v6h16l-4 10H38v6H26v-6H14Z" fill="#eab308" stroke="#fef08a" stroke-width="2.2" stroke-linejoin="round"/></svg>'
 },
 fiat:{
  marca:'FIAT',
  acento:'#ef4444',
  fuente:'Georgia,"Times New Roman",serif',
  estilo:'font-weight:900;letter-spacing:.16em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#1b1012"/><rect x="11" y="13" width="42" height="38" rx="9" fill="#b91c1c" stroke="#e5e7eb" stroke-width="3"/><text x="32" y="39" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="16" letter-spacing="1" fill="#fff">FIAT</text></svg>'
 },
 tesla:{
  marca:'T E S L A',
  acento:'#ef4444',
  fuente:'"Trebuchet MS","Segoe UI",sans-serif',
  estilo:'font-weight:700;letter-spacing:.26em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#181113"/><path d="M13 18q19-7 38 0l-2 4q-17-6-34 0Z" fill="#ef4444"/><path d="M16 25q16-5 32 0l-3 4h-9l-4 24-4-24h-9Z" fill="#ef4444"/></svg>'
 },
 ford:{
  marca:'Ford',
  acento:'#3b82f6',
  fuente:'Georgia,"Brush Script MT","Times New Roman",serif',
  estilo:'font-style:italic;font-weight:800;letter-spacing:.04em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#0b172c"/><ellipse cx="32" cy="32" rx="24" ry="14" fill="#1d4ed8" stroke="#e2e8f0" stroke-width="2.6"/><text x="32" y="37" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="17" fill="#fff">Ford</text></svg>'
 },
 vw:{
  marca:'Volkswagen',
  acento:'#60a5fa',
  fuente:'"Helvetica Neue",Arial,sans-serif',
  estilo:'font-weight:700;letter-spacing:.08em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#0d1726"/><circle cx="32" cy="32" r="21" fill="none" stroke="#e2e8f0" stroke-width="3.4"/><path d="M18 19l9 25 5-13 5 13 9-25M24 16l8 16 8-16" fill="none" stroke="#e2e8f0" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
 },
 byd:{
  marca:'BYD',
  acento:'#38bdf8',
  fuente:'"Segoe UI","Helvetica Neue",Arial,sans-serif',
  estilo:'font-weight:850;letter-spacing:.26em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#0b1924"/><ellipse cx="32" cy="32" rx="24" ry="14" fill="none" stroke="#38bdf8" stroke-width="3"/><text x="32" y="37.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="16" letter-spacing="2" fill="#f8fafc">BYD</text></svg>'
 },
 mercedes:{
  marca:'Mercedes-Benz',
  acento:'#e2e8f0',
  fuente:'Georgia,"Times New Roman",serif',
  estilo:'font-weight:600;letter-spacing:.05em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#121418"/><circle cx="32" cy="32" r="21" fill="none" stroke="#e2e8f0" stroke-width="3"/><path d="M32 11v21m0 0L14 43m18-11 18 11" stroke="#e2e8f0" stroke-width="3.2" stroke-linecap="round"/></svg>'
 },
 ferrari:{
  marca:'Ferrari',
  acento:'#facc15',
  fuente:'Georgia,"Times New Roman",serif',
  estilo:'font-style:italic;font-weight:900;letter-spacing:.06em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#231804"/><path d="M16 10h32v23c0 12-16 21-16 21S16 45 16 33Z" fill="#facc15" stroke="#111" stroke-width="2.4"/><rect x="17" y="11" width="30" height="4" fill="#16a34a"/><rect x="17" y="15" width="30" height="3.5" fill="#fff"/><rect x="17" y="18.5" width="30" height="3.5" fill="#dc2626"/><path d="M36 26c-4 1-6 4-7 7l-4 2 2 3 4-1-2 7h4l3-7 4 4 2-2-4-5c1-3 2-5 1-8Z" fill="#111"/></svg>'
 },
 sitp:{
  marca:'SITP BOGOTÁ',
  acento:'#0ea5e9',
  fuente:'"Helvetica Neue",Arial,sans-serif',
  estilo:'font-weight:850;letter-spacing:.12em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#073b5c"/><rect x="12" y="15" width="40" height="31" rx="7" fill="#0ea5e9"/><rect x="17" y="20" width="30" height="13" rx="3" fill="#e0f2fe"/><circle cx="21" cy="40" r="3" fill="#fff"/><circle cx="43" cy="40" r="3" fill="#fff"/></svg>'
 },
 transmilenio:{
  marca:'TransMilenio',
  acento:'#ef4444',
  fuente:'"Helvetica Neue",Arial,sans-serif',
  estilo:'font-weight:900;letter-spacing:.06em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#450a0a"/><rect x="10" y="16" width="44" height="30" rx="7" fill="#dc2626"/><rect x="15" y="21" width="34" height="12" rx="3" fill="#fee2e2"/><text x="32" y="42.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="9.5" fill="#fff">TM</text></svg>'
 },
 ambulancia:{
  marca:'EMERGENCIAS',
  acento:'#ef4444',
  fuente:'"Helvetica Neue",Arial,sans-serif',
  estilo:'font-weight:850;letter-spacing:.12em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#2a0a0c"/><rect x="25" y="13" width="14" height="38" rx="3" fill="#ef4444"/><rect x="13" y="25" width="38" height="14" rx="3" fill="#ef4444"/></svg>'
 },
 intermunicipal:{
  marca:'TERMINAL',
  acento:'#f59e0b',
  fuente:'"Helvetica Neue",Arial,sans-serif',
  estilo:'font-weight:850;letter-spacing:.12em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#241908"/><rect x="12" y="16" width="40" height="30" rx="7" fill="#f59e0b"/><rect x="17" y="21" width="30" height="12" rx="3" fill="#fef3c7"/><circle cx="21" cy="40" r="3" fill="#1f2937"/><circle cx="43" cy="40" r="3" fill="#1f2937"/></svg>'
 },
 moto:{
  marca:'MOTOCICLETA',
  acento:'#f97316',
  fuente:'"Helvetica Neue",Arial,sans-serif',
  estilo:'font-weight:850;letter-spacing:.14em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#221308"/><circle cx="19" cy="42" r="9" fill="none" stroke="#fb923c" stroke-width="3.5"/><circle cx="45" cy="42" r="9" fill="none" stroke="#fb923c" stroke-width="3.5"/><path d="M19 42 29 27h11l5 15M27 27l-5-7h-5" fill="none" stroke="#fff7ed" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
 },
 bici:{
  marca:'BICICLETA',
  acento:'#22c55e',
  fuente:'"Helvetica Neue",Arial,sans-serif',
  estilo:'font-weight:850;letter-spacing:.14em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#0c2215"/><circle cx="19" cy="42" r="9" fill="none" stroke="#4ade80" stroke-width="3.2"/><circle cx="45" cy="42" r="9" fill="none" stroke="#4ade80" stroke-width="3.2"/><path d="M19 42 30 28h11l4 14m-15-14 3 14H19" fill="none" stroke="#ecfdf5" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
 },
 avion:{
  marca:'AVIACIÓN',
  acento:'#38bdf8',
  fuente:'"Helvetica Neue",Arial,sans-serif',
  estilo:'font-weight:850;letter-spacing:.14em',
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#0a1c2b"/><path d="M32 10 37 28l17 8v5l-17-4-2 11 6 4v4l-9-3-9 3v-4l6-4-2-11-17 4v-5l17-8Z" fill="#e0f2fe"/></svg>'
 }
}

const POR_CLAVE={
 duster1:['renault','Duster','SUV'],
 logan2:['renault','Logan','Sedán'],
 picanto3:['kia','Picanto','Compacto'],
 corollacross:['toyota','Corolla Cross','Crossover'],
 mazda3:['mazda','Mazda 3','Sedán'],
 swift:['suzuki','Swift','Hatchback'],
 hilux8:['toyota','Hilux','Pickup diésel'],
 twingo:['renault','Twingo','Compacto'],
 sportage4:['kia','Sportage','SUV'],
 prado150:['toyota','Land Cruiser Prado','Campero diésel'],
 fortuner:['toyota','Fortuner','SUV diésel'],
 tucson:['hyundai','Tucson','SUV'],
 frontier:['nissan','Frontier','Pickup diésel'],
 hb20:['hyundai','HB20','Hatchback'],
 vitara:['suzuki','Vitara','Crossover'],
 h1:['hyundai','H-1','Van'],
 n300:['chevrolet','N300 / Damas','Microvan'],
 nhr:['chevrolet','NPR / NHR','Camión liviano'],
 ducato:['fiat','Ducato','Van diésel'],
 cx5:['mazda','CX-5','SUV'],
 modely:['tesla','Model Y','Eléctrico'],
 ecosport:['ford','EcoSport','Crossover'],
 polo:['vw','Polo','Hatchback'],
 dolphin:['byd','Dolphin','Eléctrico'],
 corsa:['chevrolet','Corsa Evolution','Sedán'],
 ranger:['ford','Ranger','Pickup diésel'],
 symbol:['renault','Symbol','Sedán'],
 kangoo:['renault','Kangoo','Utilitario'],
 sprinter:['mercedes','Sprinter','Minibús diésel'],
 spin:['chevrolet','Spin','Familiar'],
 trafic:['renault','Trafic','Van diésel'],
 grandi10:['hyundai','Grand i10','Compacto'],
 padron:['sitp','Padrón SITP','Bus zonal'],
 dual:['sitp','Padrón Dual','Bus dual'],
 buseta:['sitp','Buseta SITP','Bus zonal'],
 padrongnv:['sitp','Padrón GNV','Bus a gas'],
 intermunicipal:['intermunicipal','Bus intermunicipal','Carretera'],
 ambulancia:['ambulancia','Ambulancia','Vehículo médico']
}

export function datosFichaVehiculo(q){
 if(!q)return null
 if(q.avion){
  const m=MARCAS.avion
  return {...m,modelo:'Cessna 172',categoria:tr('Avioneta')}
 }
 if(q.tm){
  const m=MARCAS.transmilenio
  return {...m,modelo:tr('Articulado'),categoria:tr('Troncal')}
 }
 if(q.sport){
  const m=MARCAS.ferrari
  return {...m,modelo:'458 Italia',categoria:tr('Deportivo V8')}
 }
 if(q.ride){
  const esMoto=q.tipo==='moto'
  const m=esMoto?MARCAS.moto:MARCAS.bici
  return {...m,modelo:q.modelo?tr(q.modelo):tr(esMoto?'Moto urbana':'Bicicleta'),categoria:tr(esMoto?'Dos ruedas':'Pedal')}
 }
 const clave=q.real||q.modeloClave||''
 const info=POR_CLAVE[clave]
 if(info){
  const m=MARCAS[info[0]]
  const cat=q.taxi?tr('Taxi Bogotá'):tr(info[2])
  return {...m,modelo:info[1],categoria:cat}
 }
 if(q.bus){
  const m=q.bus.servicio==='intermunicipal'?MARCAS.intermunicipal:MARCAS.sitp
  return {...m,modelo:q.modelo||tr('Bus urbano'),categoria:tr(q.bus.servicio==='intermunicipal'?'Carretera':'Bus zonal')}
 }
 const fallback=q.taxi?MARCAS.kia:MARCAS.renault
 return {...fallback,modelo:q.modelo||(q.taxi?'Ekotaxi':tr('Automóvil')),categoria:q.taxi?tr('Taxi Bogotá'):tr('Particular')}
}

export function crearFichaVehiculo({raiz=document.getElementById('hud'),duracion=10000}={}){
 let el=null,temporizador=null
 function asegurar(){
  if(el||!raiz||typeof document==='undefined')return el
  el=document.createElement('div')
  el.id='fichaVehiculo'
  el.hidden=true
  el.innerHTML='<div class="fv-logo"></div><div class="fv-texto"><div class="fv-marca"></div><div class="fv-modelo"></div><div class="fv-cat"></div></div>'
  raiz.appendChild(el)
  return el
 }
 function ocultar(){
  if(temporizador){clearTimeout(temporizador);temporizador=null}
  if(!el)return
  el.classList.remove('visible')
  el.hidden=true
 }
 function mostrar(q){
  const datos=datosFichaVehiculo(q)
  if(!datos){ocultar();return null}
  const nodo=asegurar()
  if(temporizador){clearTimeout(temporizador);temporizador=null}
  if(nodo){
   nodo.style.setProperty('--fv-acento',datos.acento)
   nodo.querySelector('.fv-logo').innerHTML=datos.logo
   const mEl=nodo.querySelector('.fv-marca')
   mEl.textContent=datos.marca
   mEl.style.cssText=`font-family:${datos.fuente};${datos.estilo}`
   nodo.querySelector('.fv-modelo').textContent=datos.modelo
   nodo.querySelector('.fv-cat').textContent=datos.categoria
   nodo.hidden=false
   nodo.classList.add('visible')
   temporizador=setTimeout(()=>{ocultar()},duracion)
  }
  return datos
 }
 return {mostrar,ocultar}
}
