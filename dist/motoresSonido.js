// Perfiles de sonido de motor por familia y modelo de vehículo.
// Cada archivo en dist/calle/motores/*.bin es PCM Int16 mono a 24 kHz en bucle continuo (CC0).
// El deportivo usa el banco existente ./calle/v8.bin y los eléctricos se sintetizan en Web Audio.

export const PERFILES_MOTOR={
 electrico:{
  familia:'electrico',
  archivo:null,
  electrico:true,
  marchas:false,
  limites:[0,Infinity],
  relaciones:[.08],
  tonoBase:1,
  filtroBase:380,
  ganancia:.038,
  encendido:{tipo:'electrico',dur:.38,tono:440},
  cambio:{tipo:'ninguno'},
  falla:{tipo:'electrica',umbral:55,severa:28}
 },
 compacto:{
  familia:'compacto',
  archivo:'./calle/motores/compacto.bin',
  electrico:false,
  marchas:true,
  limites:[0,5.6,10.5,15.8,21.5,Infinity],
  relaciones:[.26,.142,.102,.076,.059],
  tonoBase:1.08,
  filtroBase:680,
  ganancia:.175,
  encendido:{tipo:'gasolina',dur:.85,tono:1.12,golpes:3},
  cambio:{tipo:'suave',corte:.11,soplo:.04,hz:620},
  falla:{tipo:'combustion',umbral:55,severa:28,tono:1.12}
 },
 sedan:{
  familia:'sedan',
  archivo:'./calle/motores/sedan.bin',
  electrico:false,
  marchas:true,
  limites:[0,6.4,11.8,17.5,23.8,Infinity],
  relaciones:[.235,.128,.092,.069,.054],
  tonoBase:1,
  filtroBase:580,
  ganancia:.185,
  encendido:{tipo:'gasolina',dur:.92,tono:1,golpes:4},
  cambio:{tipo:'suave',corte:.12,soplo:.05,hz:520},
  falla:{tipo:'combustion',umbral:55,severa:28,tono:1}
 },
 sport:{
  familia:'sport',
  archivo:'./calle/v8.bin',
  electrico:false,
  marchas:true,
  limites:[0,11.7,20.3,27.4,Infinity],
  relaciones:[.25,.148,.11,.074],
  tonoBase:1.16,
  filtroBase:1150,
  ganancia:.22,
  encendido:{tipo:'v8',dur:1.05,tono:1.18,golpes:4},
  cambio:{tipo:'deportivo',corte:.085,soplo:.11,hz:1450},
  falla:{tipo:'combustion',umbral:55,severa:28,tono:1.22}
 },
 diesel:{
  familia:'diesel',
  archivo:'./calle/motores/diesel.bin',
  electrico:false,
  marchas:true,
  limites:[0,5.2,9.8,15.2,21.2,Infinity],
  relaciones:[.225,.122,.088,.066,.051],
  tonoBase:.88,
  filtroBase:490,
  ganancia:.205,
  encendido:{tipo:'diesel',dur:1.15,tono:.84,golpes:5},
  cambio:{tipo:'turbo',corte:.15,soplo:.09,hz:1180},
  falla:{tipo:'diesel',umbral:55,severa:28,tono:.82}
 },
 carga:{
  familia:'carga',
  archivo:'./calle/motores/diesel.bin',
  electrico:false,
  marchas:true,
  limites:[0,4.6,8.8,13.6,19.2,Infinity],
  relaciones:[.215,.118,.084,.063,.049],
  tonoBase:.82,
  filtroBase:440,
  ganancia:.21,
  encendido:{tipo:'diesel',dur:1.25,tono:.78,golpes:5},
  cambio:{tipo:'turbo',corte:.17,soplo:.1,hz:960},
  falla:{tipo:'diesel',umbral:55,severa:28,tono:.76}
 },
 bus:{
  familia:'bus',
  archivo:'./calle/motores/bus.bin',
  electrico:false,
  marchas:true,
  limites:[0,4.2,8.1,12.6,17.8,Infinity],
  relaciones:[.20,.112,.079,.059,.046],
  tonoBase:.78,
  filtroBase:390,
  ganancia:.22,
  encendido:{tipo:'diesel',dur:1.38,tono:.72,golpes:6},
  cambio:{tipo:'neumatico',corte:.19,soplo:.13,hz:840},
  falla:{tipo:'diesel',umbral:55,severa:28,tono:.7}
 },
 moto:{
  familia:'moto',
  archivo:'./calle/motores/moto.bin',
  electrico:false,
  marchas:true,
  limites:[0,5.4,10.2,15.4,20.8,Infinity],
  relaciones:[.28,.154,.11,.082,.064],
  tonoBase:1.34,
  filtroBase:1280,
  ganancia:.165,
  encendido:{tipo:'moto',dur:.68,tono:1.38,golpes:3},
  cambio:{tipo:'moto',corte:.08,soplo:.04,hz:1650},
  falla:{tipo:'combustion',umbral:55,severa:28,tono:1.35}
 }
}

// Mapeo explícito de cada clave real de dist/cars.js (perfilesCarro) con ligeros matices por modelo.
export const POR_MODELO_MOTOR={
 // Eléctricos
 modely:{familia:'electrico',tono:.96,filtro:1.02},
 dolphin:{familia:'electrico',tono:1.08,filtro:1.08},
 // Compactos y taxis
 picanto3:{familia:'compacto',tono:1.05,filtro:1.04},
 twingo:{familia:'compacto',tono:1.07,filtro:1.05},
 grandi10:{familia:'compacto',tono:1.03,filtro:1.02},
 swift:{familia:'compacto',tono:1.01,filtro:1.04},
 hb20:{familia:'compacto',tono:.99,filtro:1},
 polo:{familia:'compacto',tono:.97,filtro:.98},
 // Sedanes y crossovers a gasolina
 logan2:{familia:'sedan',tono:1.01,filtro:1},
 symbol:{familia:'sedan',tono:1.02,filtro:1.01},
 corsa:{familia:'sedan',tono:1.04,filtro:1.03},
 mazda3:{familia:'sedan',tono:1.08,filtro:1.12},
 ecosport:{familia:'sedan',tono:.98,filtro:.98},
 vitara:{familia:'sedan',tono:.99,filtro:1},
 spin:{familia:'sedan',tono:.96,filtro:.96},
 corollacross:{familia:'sedan',tono:.97,filtro:.95},
 duster1:{familia:'sedan',tono:.95,filtro:.96},
 sportage4:{familia:'sedan',tono:.94,filtro:.95},
 tucson:{familia:'sedan',tono:.95,filtro:.96},
 cx5:{familia:'sedan',tono:1.02,filtro:1.04},
 // Pickups y camperos diésel
 hilux8:{familia:'diesel',tono:1,filtro:1},
 frontier:{familia:'diesel',tono:1.02,filtro:1.02},
 ranger:{familia:'diesel',tono:.98,filtro:1.03},
 fortuner:{familia:'diesel',tono:.95,filtro:.96},
 prado150:{familia:'diesel',tono:.92,filtro:.94},
 // Vans, camiones livianos y ambulancia
 n300:{familia:'compacto',tono:.94,filtro:.92},
 kangoo:{familia:'carga',tono:1.08,filtro:1.06},
 h1:{familia:'carga',tono:1.02,filtro:1.02},
 trafic:{familia:'carga',tono:1.03,filtro:1.02},
 ducato:{familia:'carga',tono:.97,filtro:.98},
 sprinter:{familia:'carga',tono:.94,filtro:.96},
 nhr:{familia:'carga',tono:.88,filtro:.9},
 ambulancia:{familia:'carga',tono:.96,filtro:1},
 // Buses SITP e intermunicipal
 padron:{familia:'bus',tono:1,filtro:1},
 dual:{familia:'bus',tono:.98,filtro:1},
 buseta:{familia:'bus',tono:1.08,filtro:1.06},
 padrongnv:{familia:'bus',tono:1.04,filtro:.96},
 intermunicipal:{familia:'bus',tono:.93,filtro:.94}
}

const cachePerfiles=new Map()

// Resuelve el perfil sonoro para cualquier vehículo; si no hay coincidencia exacta usa la familia similar.
export function perfilMotor(q){
 if(!q)return PERFILES_MOTOR.sedan
 if(q.sport)return PERFILES_MOTOR.sport
 if(q.tipo==='moto')return PERFILES_MOTOR.moto
 const clave=q.real||q.modeloClave||''
 const especifico=POR_MODELO_MOTOR[clave]
 if(especifico){
  let p=cachePerfiles.get(clave)
  if(!p){
   const base=PERFILES_MOTOR[especifico.familia]
   p={
    ...base,
    modelo:clave,
    tonoBase:base.tonoBase*(especifico.tono||1),
    filtroBase:base.filtroBase*(especifico.filtro||1)
   }
   cachePerfiles.set(clave,p)
  }
  return p
 }
 if(q.bus)return PERFILES_MOTOR.bus
 if(q.especial||q.ambulancia)return PERFILES_MOTOR.carga
 if(q.taxi)return PERFILES_MOTOR.compacto
 if(q.suv)return PERFILES_MOTOR.diesel
 return PERFILES_MOTOR.sedan
}
