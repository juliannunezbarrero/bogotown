// Las fachadas especiales se resuelven en paralelo con el terreno y la
// geometría de su celda. Al entrar ya están disponibles también sus obstáculos.
// Los enlaces de módulo son compartidos por control, dibujo y colisiones.
import {celdasCerramientos} from './cerramientosIndice.js'
import {celdasParqueo} from './lotesParqueoIndice.js'
import {celdasCasas} from './casasIndice.js'
import {celdasHuellas,huellasFoto,traerHuellas} from './huellasFoto.js'
import {registrarLote} from './cupos.js'
export let plazasUnicentro,interior127
// Franjas de la Avenida La Esperanza donde la losa junto al bordillo va en pasto.
export let andenVerde
// Cupos ocupados de los parqueaderos de predios, según cargan sus módulos.
export const plazasPredios=[]
export let museoTM,pisoPortal,pisoJulioMario,pisoHayuelos
export let pisoUniandes,pisoVeinteJulio,pisoMuelle
export let apoyoMonumento=()=>0
// Plataforma, escalera, rampa del sótano y corte de la Av. 9 del CC Santa Ana.
export let apoyoSantaAna=()=>0,santaAna
export let noroccidente,obstaculosNoroccidente,pisoParque
export let andino,unilago,sigma,torre90,teleport,jardineras,columnasW
export let obstaculosAndino,obstaculosUnilago
export let apoyoNoroccidente=()=>0,apoyoAndino=()=>0,apoyoUnilago=()=>0
const asociar=mod=>{
 if(mod.andino)({andino,obstaculosAndino,apoyoAndino}=mod)
 if(mod.unilago)({unilago,obstaculosUnilago,apoyoUnilago}=mod)
 if(mod.teleport)({teleport,jardineras,columnasW}=mod)
 if(mod.noroccidente)({noroccidente,obstaculosNoroccidente,apoyoNoroccidente}=mod)
 if(mod.sigma)sigma=mod.sigma
 if(mod.torre90)torre90=mod.torre90
 return mod
}
const noroeste=()=>noroccidente||import('./noroccidente.js').then(asociar)
export function prepararBase(celda){
 switch(celda){
 case '2_5':return andino||import('./andino.js').then(asociar)
 case '0_6':case '0_7':return unilago||import('./unilago.js').then(asociar)
 case '4_-9':return teleport||import('./teleport.js').then(asociar)
 case '0_1':return torre90||import('./torre90.js').then(asociar)
 case '-2_-1':case '-2_-2':return noroeste()
 case '-1_-2':
  if(sigma&&noroccidente)return sigma
  return Promise.all([sigma||import('./sigma.js').then(asociar),noroeste()]).then(()=>sigma)
 }
}

// Los sectores compartidos, p. ej. Teleport y Santa Ana, esperan sus dos
// fuentes. El centro comercial Santa Ana vive en santaAnaCentro.js. No descargamos fachadas del norte durante el arranque en Chicó.
// Cada conjunto arquitectónico se importa con su primera celda.
// Reemplazar la malla de un predio conserva sus datos para el terreno y el mapa.
// Límites de carga en celdas, no en metros. Cada módulo decide cuáles
// de sus predios sustituye en cada nivel de detalle.
function zona(i0,i1,j0,j1){
 return id=>{
  const k=id.indexOf('_'),i=Number(id.slice(0,k)),j=Number(id.slice(k+1))
  return i>=i0&&i<=i1&&j>=j0&&j<=j1
 }
}
function enCeldas(lista){
 const celdas=new Set(lista.split(' '))
 return id=>celdas.has(id)
}
const filasDorado=[[10,11],[8,12],[6,13],[5,13],[5,13],[5,12],[5,12],[5,13],[5,13],[6,13],[6,13],[6,13],[6,13],[6,14],[6,14],[7,14],[7,14],[7,14],[7,14],[7,15],[8,15],[8,11],[8,11],[8,11],[9,9]]
const conjuntos=[
 // Conjuntos Punta del Este (San Cristóbal) y Plazuela de las Américas.
 [enCeldas('12_46 12_47 -18_40'),()=>import('./conjuntosSur.js'),'dibujar'],
 // Portería y silos de la antigua fábrica de Bavaria.
 [enCeldas('-24_31 -24_32 -23_31 -23_32'),()=>import('./predioObras.js'),'dibujar'],
 // Rejas, muros y porterías de predios (source/predios/cerramientos). Las celdas salen de sus datos.
 [id=>celdasCerramientos.has(id),()=>import('./cerramientos.js'),'dibujar'],
 // Parqueaderos a cielo abierto por programa (source/parqueaderos).
 [id=>celdasParqueo.has(id),()=>import('./lotesParqueo.js'),'dibujar'],
 [id=>celdasCasas.has(id),()=>import('./casasPopulares.js'),'dibujar'],
 // Patio de Corabastos: camiones y arrumes (source/casas/patio_mercado.py). Va después de las casas, que cargan la lámina.
 [enCeldas('-31_39 -31_40 -32_39 -32_40 -32_41 -33_39 -33_40'),()=>import('./patioMercado.js'),'dibujar'],
 [enCeldas('-7_-11 -7_-10 -8_-10 -9_-10 -10_-10 -10_-9 -11_-10 -11_-9 -4_-11 -5_-11 4_-14 5_-14 3_-14 2_-14 2_-13 1_-13 0_-13 0_-12 -1_-12 -2_-12 -2_-11 -3_-12 -3_-11'),()=>import('./canal127.js'),'dibujar'],
 // Canal San Francisco, de la Carrera 50 al río (source/canal_san_francisco.py).
 [enCeldas('-8_24 -9_24 -10_24 -10_25 -11_25 -12_25 -12_24 -13_24 -14_24 -15_24 -15_23 -16_23 -17_23 -18_23 -19_23 -20_23 -20_22 -21_22 -22_22 -23_22 -23_21 -24_21 -25_21 -25_22 -26_22 -26_23 -26_24 -27_24 -27_25'),()=>import('./canalSanFrancisco.js'),'dibujar'],
 [enCeldas('-16_-1 -16_-2 -16_-3 -17_-2 -17_-3 -17_-4 -18_-2 -18_-3 -18_-4 -19_-3 -17_-5 -18_-5 -19_-4 -19_-5 -20_-4 -20_-5 -21_-4 -21_-5'),()=>import('./lagartos.js'),'dibujar'],
 [enCeldas('5_34 6_34 7_34 8_34 8_33 9_33 9_32 10_31 11_31'),()=>import('./ejeAmbiental.js'),'dibujar'],
 [enCeldas('-27_13 -26_14 -25_14 -27_12 -26_12 -9_22 -16_19 -14_21 -25_13 -17_19 -14_20 -12_22 -17_18 -18_18 -19_18 -20_16 -24_15 -8_23 -7_23 -22_16 -10_23 -13_19'),()=>import('./calle26.js'),'dibujar'],
 [enCeldas('-3_7 -2_7 -2_8 -1_8 -4_11 -3_11 -4_12 -3_12'),()=>import('./sanFelipe.js'),'dibujar'],
 [enCeldas('5_50 5_51 5_52 6_50'),()=>import('./veinteJulio.js'),'dibujar'],
 [enCeldas('-20_-28 -19_-28 -20_-27 -19_-27 -20_-29'),()=>import('./julioMario.js'),'dibujar'],
 [enCeldas('-15_-34 -14_-33 -14_-34 -14_-35 -13_-33 -13_-31 -13_-32'),()=>import('./portalNorte.js'),'dibujar'],
 [enCeldas('-48_40 -49_40 -49_39 -50_39 -50_40 -50_41 -51_41 -51_42 -50_43 -50_42 -49_41 -51_40 -49_42 -51_43'),()=>import('./patioTaller.js'),'dibujar'],
 [enCeldas('-16_0 -17_0 -17_1'),()=>import('./titan.js'),'dibujar'],
 [enCeldas('-15_-16'),()=>import('./portoalegre.js'),'dibujar'],
 [enCeldas('-16_-1 -16_-2 -16_-3 -17_-1 -17_-2 -17_-3 -17_-4 -17_-7 -18_-2 -18_-4 -18_-5 -18_-6 -18_-7 -19_-2 -19_-3 -19_-4 -19_-5 -19_-6 -19_-7 -20_-5 -20_-7 -21_-4 -21_-5 -21_-6 -21_-7 -22_-5 -22_-7 -23_-5 -23_-6 -23_-7'),()=>import('./cerramientoLagartos.js'),'dibujar'],
 [enCeldas('-17_-5 -18_-5 -17_-6 -18_-6'),()=>import('./lagartosBarrio.js'),'dibujar'],
 [enCeldas('3_-8 4_-8'),()=>import('./santaAnaCentro.js'),'dibujar'],
 [enCeldas('-27_21 -28_21'),()=>import('./hayuelos.js'),'dibujar'],
 [enCeldas('-28_22 -26_21 -29_20 -28_23 -28_24 -27_22'),()=>import('./hayuelosBarrio.js'),'dibujar'],
 // Estación Terpel, Modelia Reservado, Lantana Real y Alcázar de Modelia.
 [enCeldas('-28_22 -28_23 -27_22 -27_21 -26_21 -26_22 -27_23'),()=>import('./hayuelosConjuntos.js'),'dibujar'],
 [enCeldas('5_27 5_28'),()=>import('./atrio.js'),'dibujar'],
 // Planta El Salitre y patio férreo de la Av. Cra 68 (source/predios/tecnico.mjs).
 [enCeldas('-39_-8 -38_-8 -37_-8 -39_-9 -38_-9 -40_-9 -40_-8 -37_-9 -38_-7 -37_-7 -40_-7 -39_-7 -16_24 -15_24 -15_25 -14_25 -13_25 -12_25 -12_26 -15_26 -16_26 -14_26 -13_26'),()=>import('./predioTecnico.js'),'dibujar'],
 [enCeldas('7_32'),()=>import('./bacata.js'),'dibujar'],
 [enCeldas('-10_20 -10_21 -11_20 -11_21 -9_21 -18_20 -17_20 -17_21 -11_22'),()=>import('./distritoCAN.js'),'dibujar'],
 [enCeldas('0_22 0_23 1_22 1_23 1_24 2_23 2_24 3_25 3_26 5_23 5_24 6_23 6_24 7_23 7_24'),()=>import('./teusaquillo.js'),'dibujar'],
 [enCeldas('-11_12 -11_13 -12_11 -12_12 -12_13 -12_14 -13_11 -13_12 -13_13 -6_13 -6_14 -6_15 -7_13 -7_14 -7_15 -7_16 -8_15 -8_16 -10_13 -10_14 -9_13 -9_14 -8_13'),()=>import('./parquesSalitre.js'),'dibujar'],
 // Jardín Botánico: Tropicario, colecciones, lago y portería de la Calle 63.
 [enCeldas('-15_13 -15_14 -16_13 -16_14 -17_13 -17_14 -18_13 -18_14'),()=>import('./jardinBotanico.js'),'dibujar'],
 // Coliseo El Salitre, velódromo y Unidad Deportiva El Salitre.
 [enCeldas('-14_13 -14_15 -15_13 -15_14 -15_15 -16_13 -16_14 -16_15 -9_14 -10_14'),()=>import('./deportesSalitre.js'),'dibujar'],
 // Centro de Alto Rendimiento, Plaza de los Artesanos y golf público.
 [enCeldas('-10_12 -10_13 -10_14 -10_15 -9_12 -9_13 -9_14 -9_15 -8_12 -8_13'),()=>import('./deportesCarrera60.js'),'dibujar'],
 // Va después de parquesSalitre: usa su lago.
 [enCeldas('-6_13 -6_14 -6_15 -6_16 -7_13 -7_14 -7_15 -7_16'),()=>import('./parqueNovios.js'),'dibujar'],
 // Escuela de Cadetes de Policía General Santander.
 [enCeldas('-15_49 -15_50 -14_48 -14_49 -14_50 -14_51 -13_48 -13_49 -13_50 -13_51 -13_52 -12_48 -12_49 -12_50 -12_51'),()=>import('./predioPolicia.js'),'dibujar'],
 [enCeldas('6_27 6_28'),()=>import('./museoTM.js'),'dibujar'],
 [enCeldas('6_30 7_30 7_31 7_32 7_33 7_34 7_35'),()=>import('./septimaPeatonal.js'),'dibujar'],
 [enCeldas('-17_-7 -17_-6 -16_-7'),()=>import('./boyaca.js'),'dibujar'],
 [enCeldas('-25_-18 -24_-18 -25_-17 -30_-18 -16_-18 -24_-19 -23_-19 -22_-16 -23_-16 -15_-16 -15_-15 -14_-9'),()=>import('./suba.js'),'dibujar'],
 [enCeldas('-2_-12'),()=>import('./fontana.js'),'dibujar'],
 // Portal 80, Unicentro de Occidente, Diverplaza, Nuestro Bogotá y Cedritos 151.
 [enCeldas('-30_-1 -30_0 -29_-1 -29_0 -33_-6 -33_-5 -29_4 -29_3 -26_11 -26_10 -25_10 -25_11 -7_-23 -6_-23 -7_-22'),()=>import('./centrosNorte.js'),'dibujar'],
 // Conjunto Residencial Arboleda de Sotileza: torres y portería sobre la calle 128B.
 [enCeldas('-16_-11 -17_-11'),()=>import('./arboledaSotileza.js'),'dibujar'],
 // Conjunto Pablo VI: bloques pintados, segunda etapa de ladrillo, plaza y centro comercial.
 [enCeldas('-7_17 -7_18 -8_17 -8_18 -9_17 -9_18 -10_17 -10_18'),()=>import('./pabloSexto.js'),'dibujar'],
 [enCeldas('-15_-9 -15_-10 -14_-8'),()=>import('./nizaSuba127.js'),'dibujar'],
 // Fiscalía General de la Nación y Embajada de Estados Unidos.
 [enCeldas('-10_24 -10_25 -11_24 -11_25 -9_24 -9_25 -8_24 -8_25'),()=>import('./fiscaliaEmbajada.js'),'dibujar'],
 [enCeldas('-12_22 -12_23 -11_23'),()=>import('./salitreHyatt.js'),'dibujar'],
 // Salitre entre la 68 y la 50, al norte de La Esperanza: andenes, conjuntos, Tribunales y Gobernación.
 [enCeldas('-10_23 -10_24 -11_22 -11_23 -11_24 -12_21 -12_22 -12_23 -13_21 -13_22 -13_23 -14_21 -14_22 -9_23 -9_24'),()=>import('./salitreA.js'),'dibujar'],
 [enCeldas('-14_-11 -14_-12 -10_-10 -12_-14 -12_-13'),()=>import('./nizaVillas.js'),'dibujar'],
 [enCeldas('-17_-7 -17_-6 -16_-8 -16_-7 -16_-6 -16_-5 -15_-8 -15_-7 -15_-6 -15_-5 -14_-8 -14_-7 -14_-6 -13_-8 -13_-7 -13_-6'),()=>import('./nizaSur.js'),'dibujar'],
 [enCeldas('-1_-12 0_-12 -1_-11 0_-11 1_-11 -1_-10 0_-10 0_-9 1_-10 2_-10 3_-11 4_-11 5_-11'),()=>import('./unicentro.js'),'dibujar'],
 [enCeldas('7_26 7_27 7_28 7_30 7_31 7_32 8_30 9_30 9_31 9_32'),()=>import('./nieves.js'),'dibujar'],
 // Teatros Faenza, de Bogotá y San Jorge.
 [enCeldas('4_34 7_30 7_31'),()=>import('./teatrosCentro.js'),'dibujar'],
 // Universidades del centro.
 [enCeldas('8_30 8_31 8_27 3_33 6_33 4_29'),()=>import('./universidadesCentro.js'),'dibujar'],
 // Vía a La Calera (source/laCalera/todo.sh).
 [enCeldas('10_-4 11_-4 11_-5 12_-5 13_-5 14_-5 15_-4 15_-5 16_-4 17_-3 17_-4 18_-3 19_-2 19_-3 5_1 6_-1 6_0 6_1 7_-1 7_-2 7_-3 7_-4 7_0 7_1 8_-4 9_-3 9_-4'),()=>import('./laCalera.js'),'dibujar'],
 // Remate del suelo contra los cerros detrás de la Calle 60 y del Politécnico (source/delicias).
 [enCeldas('8_14 8_16 -14_-44 -13_-43 -13_-42 -13_-41'),()=>import('./bordeDelicias.js'),'dibujar'],
 // Universidades de Chapinero y Teusaquillo.
 [enCeldas('4_14 4_15 7_16 7_17 0_8 1_8 3_9 3_18 2_20 2_6 -4_13 -3_13 6_18 6_14 2_13 0_10 4_23'),()=>import('./universidadesChapinero.js'),'dibujar'],
 // Andenes, separadores y edificios de la Av. NQS entre la Calle 92 y la Calle 26.
 [enCeldas('-1_23 -1_24 -1_25 -2_20 -2_21 -2_22 -2_23 -3_18 -3_19 -3_20 -3_21 -4_16 -4_17 -4_18 -4_19 -4_3 -4_4 -5_13 -5_14 -5_15 -5_16 -5_17 -5_4 -5_5 -5_6 -6_10 -6_11 -6_12 -6_13 -6_14 -6_5 -6_6 -6_7 -6_8 -6_9 -7_10 -7_11 -7_9'),()=>import('./nqsAnden.js'),'dibujar'],
 [enCeldas('-4_4 -5_4 -6_5 -6_7 -6_8 -6_9 -6_11 -6_12 -5_14 -5_15 -4_19 -3_21 -2_20 -2_21 -1_24 -2_25'),()=>import('./nqsCentro.js'),'dibujar'],
 [t=>/^(-2|-1|0|1|2|3|4|5)_2$/.test(t)||/^(-2|-1|0)_3$/.test(t),()=>import('./farolesVirrey.js'),'farolesVirrey'],
 [enCeldas('-2_22 -3_22 -3_23 -3_24 -5_26 -6_26 -6_27 -7_26 -7_27'),()=>import('./nacional.js'),'dibujar'],
 // Edificios, estadio y canchas de la Ciudad Universitaria; Centro Antonio Nariño.
 [enCeldas('-2_21 -2_22 -2_23 -3_20 -3_21 -3_22 -3_23 -3_24 -3_27 -4_20 -4_21 -4_22 -4_23 -4_24 -4_26 -4_27 -5_20 -5_21 -5_22 -5_23 -5_24 -5_27 -6_19 -6_20 -6_21 -6_22 -6_23 -6_24 -7_22 -7_23 -7_24 -8_22'),()=>import('./campusNacional.js'),'dibujar'],
 [enCeldas('-10_55 -10_56 -10_57 -10_58 -10_66 -11_56 -11_57 -11_58 -12_58 -12_59 -12_60 -12_61 -12_62 -12_63 -12_64 -12_65 -12_66 -12_67 -13_66 -13_67 -13_68 -13_69 -14_69 -14_70 -15_70 -16_70 -9_56 -9_57'),()=>import('./tunal.js'),'dibujar'],
 // Bibliotecas El Tunal y El Tintal, Monumento a las Banderas y Distrital Porvenir.
 [enCeldas('-9_56 -33_34 -32_34 -33_33 -32_33 -28_37 -28_36 -43_42 -44_42'),()=>import('./hitosOccidente.js'),'dibujar'],
 // Parque Mundo Aventura.
 [enCeldas('-22_38 -22_39 -21_37 -21_38 -21_39 -20_37 -20_38 -20_39'),()=>import('./hitosOccidenteMundo.js'),'dibujar'],
 // Quinta Camacho: casas inglesas entre las calles 67 y 72 (source/quintaCamacho).
 [enCeldas('1_10 1_11 2_10 2_11 3_10 3_11'),()=>import('./quintaCamacho.js'),'dibujar'],
 [enCeldas('1_13 2_13 2_15 3_15 4_11 2_10'),()=>import('./chapinero.js'),'dibujar'],
 // Iglesias de los pueblos con su plaza (Fontibón, Bosa, Engativá, Usme y Minuto de Dios).
 [enCeldas('-34_20 -35_20 -34_21 -37_52 -37_53 -38_52 -38_53 -42_3 -42_4 13_94 -19_0 -19_-1'),()=>import('./iglesiasPueblos.js'),'dibujar'],
 [enCeldas('-34_20 -35_20 -37_53 -38_52 -42_3 13_94 -19_0'),()=>import('./centroVida.js'),'dibujar'],
 // Zona G: casas inglesas con restaurantes de la 69A, la 70 y la carrera 5.
 [enCeldas('4_11'),()=>import('./zonaG.js'),'dibujar'],
 // Voto Nacional y Plaza de los Mártires, Estación de la Sabana e iglesia de Las Cruces.
 [enCeldas('3_35 4_35 2_33 6_40'),()=>import('./patrimonioCentro.js'),'dibujar'],
 // Teatros Nacional Fanny Mikey, Libre, Astor Plaza, Casa del Teatro Nacional, El Parque, Royal Center y Casa E.
 [enCeldas('0_22 1_11 1_12 2_10 2_13 2_14 2_24 6_23'),()=>import('./teatrosChapinero.js'),'dibujar'],
 // Teatro Cafam, El Ensueño y Villa Mayor.
 [enCeldas('-9_2 -10_1 -23_56 -9_47 5_-6'),()=>import('./teatrosCiudad.js'),'dibujar'],
 // La Trece y la Séptima de Chapinero, de la 53 a la 67, con sus puestos.
 [enCeldas('1_12 1_13 1_14 1_15 1_16 2_12 2_13 2_14 2_15 2_16 2_17 3_12 3_13 3_14 3_15 3_16 3_17'),()=>import('./chapineroTrece.js'),'dibujar'],
 // Calle 63 de los cerros a la Carrera 50 y su separador hasta el occidente.
 [enCeldas('5_13 4_13 2_13 1_13 1_14 0_13 0_14 -1_14 -2_14 -2_15 -3_14 -3_15 -4_15 -5_15 -6_15 -7_16 -6_16 -10_14 -10_15 -13_13 -11_14 -16_13 -15_13 -14_13 -17_12 -17_13 -22_11 -21_11 -20_11 -9_15 -8_15 -8_16 -12_13 -12_14 -19_12 3_13'),()=>import('./calle63.js'),'dibujar'],
 // Calle 53 de la Carrera 4 a Álamos y su separador.
 [enCeldas('3_17 2_17 1_17 1_18 0_18 -1_18 -2_18 -2_19 -3_19 -5_19 -19_14 -20_13 -6_19 -13_18 -12_18 -11_18 -14_18 -18_14 -24_11 -24_12 -25_11 -21_13 -22_12 -21_12 -23_12 -4_19 -7_19 -8_19 -8_18 -9_18 -9_19 -10_18 -19_13 -20_14'),()=>import('./calle53.js'),'dibujar'],
 // Calle 45 de la Séptima a la Carrera 30: hilera tudor, casas de balcón, murales, El Carmelo y separador.
 [enCeldas('4_20 3_20 3_21 2_21 1_21 -1_22 -2_22 0_22 0_21 4_21 5_20'),()=>import('./calle45.js'),'dibujar'],
 [enCeldas('7_35 7_36'),()=>import('./monumento.js'),'dibujar'],
 [enCeldas('3_-8 3_-7 2_-6'),()=>import('./estacionUsaquen.js'),'dibujar'],
 [enCeldas('5_28 6_27 6_28 6_29 7_28 7_29 7_30'),()=>import('./internacional.js'),'dibujar'],
 // Obras de Rogelio Salmona.
 [enCeldas('-10_15 -3_3 -5_24 5_4 6_27 6_28 7_28 7_37 7_38 8_35 8_37 8_38'),()=>import('./salmona.js'),'dibujar'],
 [enCeldas('5_26 5_27 5_28 5_29 5_30 6_26 6_27 6_28 6_29 6_30 7_26 7_27 7_28 7_29 7_30 1_12 1_13 1_14 2_14 2_15 2_16 3_12 3_13 3_14 3_15 3_16'),()=>import('./centroIntegral.js'),'dibujar'],
 // Club de la Policía (Avenida Boyacá con Calle 147) y Colegio de La Salle (Calle 170).
 [enCeldas('-17_-17 -17_-18 -17_-19 -18_-17 -18_-18 -18_-19 -18_-20 -19_-17 -19_-18 -19_-19 -19_-20 -20_-17 -20_-18 -20_-19 -6_-31 -6_-32 -7_-31 -7_-32 -7_-33 -8_-32'),()=>import('./predioClub.js'),'dibujar'],
 // Colisiones de la losa de Bavaria sobre la Cra 13A; la estructura la dibuja pisos.js.
 [enCeldas('5_27'),()=>import('./cierreBavaria.js'),'dibujar'],
 // Colisiones de los pilares y la escalera del CCI; la cubierta la dibuja pisos.js.
 [enCeldas('5_28'),()=>import('./cierreCCI.js'),'dibujar'],
 [enCeldas('7_33 8_33 9_32 9_33 10_32 11_31 12_31'),()=>import('./oro.js'),'dibujar'],
 // Avenida Jiménez: de San Victorino a Las Aguas (source/jimenez/construir.mjs).
 [enCeldas('9_32 9_31 9_33 10_31 4_34 5_34 6_34 6_33 7_33 8_34 7_34 8_33'),()=>import('./avenidaJimenez.js'),'dibujar'],
 // Calle 19, de la Tercera a la Carrera 33 (source/calle19/construir.mjs).
 [enCeldas('9_32 8_32 7_32 6_31 6_32 5_31 5_32 4_32 4_31 3_31 2_31 1_31 0_31 -1_30 -1_31 -3_30 -4_30'),()=>import('./calle19.js'),'dibujar'],
 // Calle 34, de la Quinta a la 26 (source/calle34/construir.mjs).
 [enCeldas('6_25 6_24 5_25 4_25 3_25 2_25 2_26 1_25 1_26 0_26'),()=>import('./calle34.js'),'dibujar'],
 // Calle 6, de la Carrera 3 Este a la 47: canal, separador, árboles y edificios (source/calle6/construir.mjs).
 [enCeldas('-11_31 -10_31 -10_32 -10_33 -9_33 -9_34 -8_34 -8_35 -7_35 -7_36 -6_36 -5_36 -5_37 -4_36 -4_37 -3_36 -3_37 -2_37 -1_37 0_37 1_37 2_37 2_38 3_37 3_38 4_38 4_39 5_38 5_39 6_38 6_39 7_39 8_38 8_39 9_38 9_39 10_38 11_37'),()=>import('./calle6.js'),'dibujar'],
 // San Victorino: plaza, edificios que la rodean y comercio de ropa. Va después de avenidaJimenez y ejeAmbiental.
 [enCeldas('4_34 5_34 5_35 4_35 4_36 5_36 5_37'),()=>import('./sanVictorino.js'),'dibujar'],
 // Parque Tercer Milenio (source/tercerMilenio).
 [enCeldas('4_36 4_37 5_36 5_37'),()=>import('./tercerMilenio.js'),'dibujar'],
 // Cumbre de Monserrate: basílica, atrio, viacrucis, restaurantes y tiendas.
 [enCeldas('13_28 13_29 14_29'),()=>import('./monserrate.js'),'dibujar'],
 // Cima de Guadalupe: la Virgen, la capilla, terrazas, ventas y parqueadero (source/guadalupe).
 [enCeldas('16_33 16_34 17_33 17_34'),()=>import('./guadalupe.js'),'dibujar'],
 [enCeldas('6_35 6_36 7_35 7_36 7_37 8_35 8_36 9_34 9_35'),()=>import('./candelaria.js'),'dibujar'],
 // Casa de Nariño, Congreso, ministerios y entes de control.
 [enCeldas('7_36 7_37 6_36 6_37 7_38 6_34 8_37 8_33 3_16 -10_21 -10_22'),()=>import('./edificiosNacion.js'),'dibujar'],
 [enCeldas('9_34 9_35'),()=>import('./chorro.js'),'dibujar'],
 [enCeldas('6_36 7_33 7_36 8_35 8_36 9_35'),()=>import('./centroHitos.js'),'dibujar'],
 // Universidades de La Candelaria: Externado, claustro del Rosario, La Gran Colombia, La Salle, América y Distrital Vivero.
 [enCeldas('7_34 8_34 9_36 10_34 10_35 11_31 11_34 11_35'),()=>import('./universidadesCandelaria.js'),'dibujar'],
 // Teatros Colón, La Media Torta, La Candelaria y Camarín del Carmen, con su cuadra.
 [enCeldas('7_36 8_36 9_35 10_33'),()=>import('./teatrosHistorico.js'),'dibujar'],
 [enCeldas('4_35 6_40 6_35 6_36 7_33 7_34 7_35 7_36 7_37 8_34 8_35 8_36 8_37 9_33 9_34 9_35 9_36 9_37 10_34 10_35 10_36 10_37'),()=>import('./centroVida.js'),'dibujar'],
 [enCeldas('5_34 6_34 7_33 7_34 7_35 7_36 7_37 8_33 8_34 8_35 8_36 8_37 9_32 9_33 9_34 9_35 9_36 9_37 10_31 10_32 10_34 10_35 10_36 10_37 11_31'),()=>import('./candelariaCalles.js'),'dibujar'],
 [t=>/^(?:-3[45789]_10|-3[89]_11|-44_9)$/.test(t),()=>import('./elDorado.js'),'dibujar'],
 // Lado aire de El Dorado: filas de celdas por columna, desde -53.
 [t=>{const [i,j]=t.split('_').map(Number),k=filasDorado[i+53];return !!k&&j>=k[0]&&j<=k[1]},()=>import('./elDoradoAire.js'),'dibujar'],
 // Aeropuerto de Guaymaral (source/guaymaral/construir.py).
 [enCeldas('-36_-50 -36_-49 -36_-48 -35_-50 -35_-49 -35_-48 -34_-50 -34_-49 -34_-48 -33_-50 -33_-49 -33_-48 -32_-50 -32_-49 -31_-51 -31_-50 -31_-49 -30_-51 -30_-50 -30_-49 -29_-51 -29_-50 -29_-49 -28_-51 -28_-50 -28_-49 -27_-51 -27_-50'),()=>import('./guaymaral.js'),'dibujar'],
 // Potreros, vías rurales, colegios y cementerios de Guaymaral (source/guaymaralZona).
 [enCeldas('-16_-41 -16_-42 -17_-41 -17_-42 -17_-43 -17_-44 -17_-45 -18_-40 -18_-41 -18_-42 -18_-43 -18_-44 -18_-45 -18_-46 -18_-47 -18_-48 -19_-40 -19_-41 -19_-42 -19_-43 -19_-44 -19_-45 -19_-46 -19_-47 -19_-48 -19_-49 -19_-50 -19_-51 -20_-39 -20_-40 -20_-41 -20_-42 -20_-43 -20_-44 -20_-45 -20_-46 -20_-47 -20_-48 -20_-49 -20_-50 -20_-51 -21_-39 -21_-40 -21_-41 -21_-42 -21_-43 -21_-44 -21_-45 -21_-46 -21_-47 -21_-48 -21_-49 -21_-50 -21_-51 -22_-38 -22_-39 -22_-40 -22_-41 -22_-42 -22_-43 -22_-44 -22_-45 -22_-46 -22_-47 -22_-48 -22_-49 -22_-50 -22_-51 -23_-38 -23_-39 -23_-40 -23_-41 -23_-42 -23_-43 -23_-44 -23_-45 -23_-46 -23_-47 -23_-48 -23_-49 -23_-50 -23_-51 -24_-38 -24_-39 -24_-40 -24_-41 -24_-42 -24_-43 -24_-44 -24_-45 -24_-46 -24_-47 -24_-48 -24_-49 -24_-50 -24_-51 -25_-38 -25_-39 -25_-40 -25_-41 -25_-42 -25_-43 -25_-44 -25_-45 -25_-46 -25_-47 -25_-48 -25_-49 -25_-50 -25_-51 -26_-38 -26_-39 -26_-40 -26_-41 -26_-42 -26_-43 -26_-44 -26_-45 -26_-46 -26_-47 -26_-48 -26_-49 -26_-50 -26_-51 -27_-38 -27_-39 -27_-40 -27_-41 -27_-42 -27_-43 -27_-44 -27_-45 -27_-46 -27_-47 -27_-48 -27_-49 -28_-38 -28_-39 -28_-40 -28_-41 -28_-42 -28_-43 -28_-44 -28_-45 -28_-46 -28_-47 -28_-48 -29_-38 -29_-39 -29_-40 -29_-41 -29_-42 -29_-43 -29_-44 -29_-45 -29_-46 -29_-47 -29_-48 -30_-38 -30_-39 -30_-40 -30_-41 -30_-42 -30_-43 -30_-44 -30_-45 -30_-46 -30_-47 -30_-48 -31_-38 -31_-39 -31_-40 -31_-41 -31_-42 -31_-43 -31_-44 -31_-45 -31_-46 -31_-47 -31_-48 -32_-38 -32_-39 -32_-40 -32_-41 -32_-42 -32_-43 -32_-44 -32_-45 -32_-46 -32_-47 -32_-48 -32_-51 -33_-38 -33_-39 -33_-40 -33_-41 -33_-42 -33_-43 -33_-44 -33_-45 -33_-46 -33_-47 -33_-51 -34_-38 -34_-39 -34_-40 -34_-41 -34_-42 -34_-43 -34_-44 -34_-45 -34_-46 -34_-47 -34_-51 -35_-38 -35_-39 -35_-40 -35_-41 -35_-42 -35_-43 -35_-44 -35_-45 -35_-46 -35_-47 -35_-51 -36_-38 -36_-39 -36_-40 -36_-41 -36_-42 -36_-43 -36_-44 -36_-45 -36_-46 -36_-47 -36_-51'),()=>import('./guaymaralZona.js'),'dibujar'],
 // Humedal Córdoba, del canal en la Calle 129 a la Avenida Boyacá (source/humedalCordoba).
 [enCeldas('-10_-6 -10_-7 -10_-8 -11_-10 -11_-11 -11_-12 -11_-13 -11_-5 -11_-6 -11_-7 -11_-8 -11_-9 -12_-10 -12_-11 -12_-12 -12_-13 -12_-14 -12_-15 -12_-5 -12_-6 -13_-4 -13_-5 -13_-6 -14_-4 -14_-5 -15_-4 -15_-5 -16_-4 -16_-5'),()=>import('./humedalCordoba.js'),'dibujar'],
 // Country Club de Bogotá (golf, sede, tenis e hípica) y Parque El Country (source/countryClub).
 [enCeldas('-1_-13 -1_-14 -1_-15 -1_-16 -1_-17 -2_-14 -2_-15 -2_-16 -2_-17 -3_-13 -3_-14 -3_-15 -3_-16 -3_-17 -4_-12 -4_-13 -4_-14 -4_-15 -4_-16 -5_-13 -5_-14 -5_-15 -5_-16 0_-13 0_-14 0_-15 0_-16 0_-17 1_-13'),()=>import('./countryClub.js'),'dibujar'],
 // Shaio, Marly, Reina Sofía, Méderi, San José, San José Infantil y Méderi Barrios Unidos.
 [enCeldas('-12_-4 3_19 -6_-11 -1_27 2_35 2_36 1_36 -8_10 -8_11 -7_10'),()=>import('./clinicasPrivadas.js'),'dibujar'],
 // Hospitales del norte y occidente: LaCardio, Militar, Suba y Engativá.
 [enCeldas('-6_-28 -5_-28 5_19 5_18 -30_-21 -29_-1'),()=>import('./hospitalesNorte.js'),'dibujar'],
 // Hospitales del sur: Kennedy, El Tunal, Meissen, Bosa (el nuevo y el antiguo), San Blas y La Victoria.
 [enCeldas('-27_43 -27_44 -8_56 -10_63 -51_46 -37_54 9_47 9_48 10_47 10_48 8_56 8_57 9_56 9_57'),()=>import('./hospitalesSur.js'),'dibujar'],
 // Complejo judicial de Paloquemao, La Modelo y La Picota.
 [enCeldas('-1_31 -2_31 -12_27 -12_28 -13_27 -13_28 0_62 -1_62 -1_63 -2_62 -1_64 0_64 1_62'),()=>import('./justicia.js'),'dibujar'],
 // La 13, de la 30 al río: la obra de Puente Aranda y la línea de energía de la Transversal 42.
 [enCeldas('-12_30 -12_31 -11_30 -11_31 -10_30 -10_31 -5_29 -7_31 -6_31 -6_30 -5_30 -12_37 -11_36 -10_34 -9_33 -7_32 -10_35 -8_32 -16_28 -16_29 -16_30 -17_27 -17_28 -17_29 -17_30 -18_28 -18_29 -18_30 -19_28 -19_29 -19_30 -20_27 -20_28 -20_29 -20_30 -21_26 -21_27 -21_28 -21_29 -22_21 -22_22 -22_23 -22_24 -22_25 -22_26 -22_27 -22_28 -23_24 -23_25 -23_26 -23_27 -24_24 -24_25 -24_26 -24_27 -25_23 -25_24 -25_25 -25_26 -25_27 -26_23 -26_24 -26_25 -26_26 -26_27 -27_22 -27_23 -27_24 -27_25 -27_26 -28_22 -28_23 -28_24 -28_25 -28_26 -29_22 -29_23 -29_24 -29_25 -29_26 -30_19 -30_20 -30_21 -30_22 -30_23 -30_24 -30_25 -31_19 -31_20 -31_21 -31_22 -31_23 -31_24 -31_25 -32_21 -32_22 -32_23 -32_24 -32_25 -33_22 -33_23 -33_24 -33_25 -34_22 -34_23 -34_24 -34_25 -35_22 -35_23 -35_24 -35_25 -36_21 -36_22 -36_23 -36_24 -36_25 -37_21 -37_22 -37_23 -37_24 -37_25 -38_20 -38_21 -38_22 -38_23 -38_24 -39_18 -39_19 -39_20 -39_21 -39_22 -39_23 -40_18 -40_19 -40_20 -40_21 -40_22 -40_23 -41_18 -41_19 -41_20 -41_21 -41_22 -41_23 -41_24 -41_25 -42_17 -42_18 -42_19 -42_20 -42_21 -42_22 -42_23 -42_24 -42_25 -43_17 -43_18 -43_19 -43_20 -43_21 -43_22 -43_23 -43_24 -44_15 -44_16 -44_17 -44_18 -44_19 -44_20 -44_21 -44_22 -44_23 -45_15 -45_16 -45_17 -45_18 -45_19 -45_20 -45_21 -45_22 -45_23 -46_15 -46_16 -46_17 -46_18 -46_19 -46_20 -46_21 -47_15 -47_16 -47_17 -47_18 -47_19 -48_15 -48_16 -48_17 -48_18 -48_19 -48_20 -49_15 -49_16 -49_17 -49_18 -49_19 -50_15 -50_16 -50_17 -50_18 -50_19 -13_30 -4_32 -5_32 -8_31 -9_31'),()=>import('./calle13.js'),'dibujar'],
 // Iglesia El Lugar de Su Presencia y el Teatro Nacional La Castellana, con sus alrededores.
 [enCeldas('-6_-1 -6_0 -5_0 -5_-1 -4_-1 -4_0'),()=>import('./lugarPresencia.js'),'dibujar'],
 // Salitre al sur de La Esperanza, de la 68 a la Fiscalía: Clínica Colombia, El Refugio y conjuntos.
 [enCeldas('-15_22 -15_23 -15_24 -14_22 -14_23 -14_24 -14_25 -13_22 -13_23 -13_24 -13_25 -12_23 -12_24 -11_23 -11_24 -11_25'),()=>import('./salitreC.js'),'dibujar'],
 // Avenida La Esperanza, de la Carrera 40 a la Boyacá (source/esperanza).
 [enCeldas('-10_24 -11_23 -11_24 -12_23 -12_24 -13_22 -13_23 -14_22 -14_23 -15_22 -16_21 -16_22 -17_20 -17_21 -18_20 -18_21 -19_19 -19_20 -19_21 -20_19 -20_20 -21_19 -6_26 -7_26 -8_25 -8_26 -9_25'),()=>import('./esperanza.js'),'dibujar'],
 [zona(-23,-10,15,27),()=>import('./salitre.js'),'dibujar'],
 // Altavista, El Ensueño, Milenio Plaza, Gran Plaza Bosa y Mi Centro El Porvenir.
 [enCeldas('-37_55 3_69 3_70 4_69 -21_58 -21_57 -22_58 -35_41 -35_42 -36_54 -45_43 -44_43 -36_41 -37_54 -22_57 -36_42'),()=>import('./centrosRestantes.js'),'dibujar'],
 // Centro Mayor, Plaza de las Américas, Galerías, Ciudad Tunal y Paseo Villa del Río.
 [enCeldas('-10_47 -10_48 -10_54 -11_47 -1_18 -20_39 -20_40 -21_39 -21_40 -23_51 -2_18'),()=>import('./centrosSur.js'),'dibujar'],
 // Plaza Central, Multiplaza, El Edén, Mallplaza NQS y Tintal Plaza.
 [enCeldas('-15_30 -23_25 -23_27 -1_30 -33_34 -15_31 -16_30 -33_35'),()=>import('./centrosOccidente.js'),'dibujar'],
 // Colegio Agustiniano, Parque Sauzalito y conjuntos al sur de La Esperanza.
 [enCeldas('-20_20 -20_21 -19_20 -19_21 -18_21'),()=>import('./salitreE.js'),'dibujar'],
 // Terminal de Transporte y conjuntos entre La Esperanza, la 68 y la Boyacá.
 [enCeldas('-19_22 -20_20 -20_21 -20_22 -20_23 -19_23 -21_19 -21_20 -21_21 -21_22 -22_22 -16_22 -16_23 -17_21 -17_22 -17_23 -18_21 -18_22 -18_23'),()=>import('./salitreD.js'),'dibujar'],
 // Salitre Plaza, Plaza Claro, La Medalla Milagrosa, Maloka y la Avenida del parque (source/salitre/zonaB.mjs).
 [enCeldas('-15_20 -15_21 -16_18 -16_19 -16_20 -16_21 -17_18 -17_19 -17_20 -17_21 -18_18 -18_19 -18_20 -18_21 -19_17 -19_18 -19_19 -20_17 -20_18'),()=>import('./salitreB.js'),'dibujar'],
 [enCeldas('-15_20 -15_21 -16_19 -16_20 -16_21 -17_19 -17_20 -17_21 -18_18 -18_19 -18_20 -18_21 -19_18 -19_19 -19_20 -20_17 -20_18 -20_19 -20_20 -21_17 -21_18 -21_19'),()=>import('./salitreBConjuntos.js'),'dibujar'],
 // Edificios sueltos: El Tiempo, ETB, Hotel Capital, McDonald's, Farmatodo y parqueadero con locales de los Arrayanes.
 [enCeldas('-17_19 -17_21 -18_18 -18_19 -19_18 -19_20 -20_20 -21_18'),()=>import('./salitreBSueltos.js'),'dibujar'],
 // Gran Estación (Alfiles, Esfera y plaza) y la torre Salitre +24.
 [enCeldas('-13_21 -13_22 -14_22'),()=>import('./granEstacion.js'),'dibujar'],
 [t=>/^(?:9_3[12]|10_3[123]|11_32)$/.test(t),()=>import('./uniandes.js'),'dibujar'],
 [t=>/^(?:5_2[012]|6_2[12])$/.test(t),()=>import('./javeriana.js'),'dibujar'],
 [zona(-16,-8,11,20),()=>import('./simonBolivar.js'),'dibujar'],
 // Sede de Compensar de la Avenida 68. Va después de salitre y simonBolivar: corrige sus celdas.
 [zona(-17,-14,15,17),()=>import('./compensar.js'),'dibujar'],
 // Colegios de las calles 165 a 192 (source/colegios/trazo.py).
 [enCeldas('-10_-22 -10_-23 -10_-24 -10_-30 -10_-31 -10_-36 -10_-37 -10_-39 -10_-40 -10_55 -10_56 -11_-30 -11_-31 -11_-32 -11_-36 -11_-37 -11_-38 -11_-39 -11_-40 -11_55 -11_56 -12_-22 -12_-23 -12_-31 -12_-32 -12_-33 -12_-37 -12_-38 -12_-39 -12_-40 -13_-23 -13_11 -13_12 -14_11 -14_12 -14_13 -15_11 -15_12 -15_13 -16_-10 -16_-17 -16_-18 -16_-9 -17_-10 -17_-17 -17_-28 -17_-9 -17_16 -17_17 -17_18 -18_-10 -18_-28 -18_-9 -18_16 -18_17 -18_31 -18_32 -19_-28 -19_-32 -19_-33 -19_16 -19_17 -19_31 -19_32 -1_48 -20_-32 -20_-33 -20_-34 -21_-23 -21_-27 -21_-28 -21_-33 -21_-34 -22_-22 -22_-23 -22_-27 -22_-28 -22_-29 -23_-23 -23_-28 -23_-29 -25_-22 -25_-23 -26_-22 -26_-23 -29_40 -29_41 -2_-30 -30_40 -30_41 -31_40 -31_41 -37_51 -37_52 -38_49 -38_50 -38_51 -38_52 -39_49 -39_50 -3_-29 -3_-30 -4_-29 -4_-30 -6_-23 -6_-24 -7_-23 -7_-24 -8_-23 -8_-24 -9_-23 -9_-24 -9_-30 -9_-31 -9_-36 -9_-37 0_-14 0_47 0_48 1_-13 1_-14 1_-15 1_-22 1_-23 2_-13 2_-14 2_-15 2_-22 2_-23 2_22 2_23 3_-16 3_-17 3_63 3_64 4_-16 4_-17 4_3 4_39 4_40 4_63 4_64 5_11 5_12 5_3 6_-11 6_-12 6_10 6_11 6_12 6_13 6_25 7_-11 7_-12 7_10 7_11 7_12 7_13 7_24 7_25 8_24 8_25 9_24'),()=>import('./colegiosNorte.js'),'dibujar'],
 // Alkosto, Éxito, Jumbo, Decathlon y Makro sueltos del occidente. Va después de calle26 y titan.
 [enCeldas('-14_6 -36_-3 -36_-2 -31_29 -22_20 -22_25 -18_33 -17_0 -15_1 -13_6 -20_16 -12_3 -12_4'),()=>import('./almacenesOccidente.js'),'dibujar'],
 // Plazas de mercado: Paloquemao, Corabastos, Restrepo, Kennedy, Las Ferias, Las Cruces.
 [enCeldas('-1_30 0_30 -1_31 0_31 -1_46 -30_44 -16_4 8_40 -34_38 -34_39 -34_40 -34_41 -33_38 -33_39 -33_40 -33_41 -32_38 -32_39 -32_40 -32_41 -31_38 -31_39 -31_40 -31_41 -30_38 -30_39 -30_40 -30_41'),()=>import('./plazasMercado.js'),'dibujar'],
 // San Juan de Dios con el Materno Infantil, La Misericordia y Santa Clara.
 [enCeldas('3_41 4_41 5_41 4_42 5_42 3_39 3_40 2_39 2_40 1_41 2_41 1_42 2_42'),()=>import('./hospitalesCentro.js'),'dibujar'],
 // Oficinas de empresas grandes: Ecopetrol, Caracol, RCN, Grupo Energía Bogotá y demás.
 [enCeldas('5_23 5_24 3_9 -11_-2 -16_32 -17_32 1_14 5_33 -5_6 -20_-9 -29_14 -21_50 -19_47 -45_23 -23_32 -17_19'),()=>import('./oficinas.js'),'dibujar'],
 // Universidades del norte (source/universidades/trazo.py).
 [enCeldas('-11_20 -11_21 -11_8 -11_9 -12_20 -13_8 -14_-29 -14_-30 -15_-29 -15_-30 -15_14 -16_-10 -16_-11 -16_-29 -16_-30 -16_-31 -16_-32 -16_-33 -16_14 -16_15 -17_-10 -17_-11 -17_-31 -17_-32 -17_-33 -17_14 -17_15 -18_-1 -18_-31 -18_-32 -18_-33 -18_0 -18_14 -18_15 -21_59 -22_59 -28_55 -28_56 -30_28 -31_28 -5_-32 -5_-34 -5_-35 -6_-32 -6_-33 -6_-34 -6_-35 -6_43 -7_-33 -7_-34 -7_-35 -7_43 -7_44 1_-16 1_-17 2_-16 2_-17 3_-4'),()=>import('./universidadesNorte.js'),'dibujar'],
 // Jardines de Paz, Panteón Militar y Mausoleo de la Policía.
 [enCeldas('-13_-42 -13_-43 -14_-41 -14_-42 -14_-43 -14_-44 -15_-41 -15_-42 -15_-43 -15_-44 -15_-45 -15_-46 -16_-41 -16_-42 -16_-43'),()=>import('./norteOrientalCementerios.js'),'dibujar'],
 // Norte oriental de la Autopista: San Andresito Norte y Puerto Norte.
 [enCeldas('-14_-39 -15_-38 -15_-39 -15_-40'),()=>import('./norteOriental.js'),'dibujar'],
 [enCeldas('-13_-40 -13_-41 -16_-43 -16_-44 -17_-43 -17_-44 -17_-45 -17_-46 -18_-46 -20_-54'),()=>import('./norteOrientalCampus.js'),'dibujar'],
 // Codabas, Terminal Satélite del Norte y Casamata.
 [enCeldas('-12_-39 -14_-37 -14_-38 -15_-38 -6_-35'),()=>import('./norteOrientalServicios.js'),'dibujar'],
 // Alkosto, Jumbo, Éxito, Makro y Easy sueltos del centro y el sur.
 [enCeldas('3_17 -3_30 -28_54 -23_51 -45_47 -45_46 -36_54 -29_41 -20_57 -18_49 -17_49 -3_31 -3_34 2_17 3_51 -28_41 -2_30 -2_31 -18_48 -20_58'),()=>import('./almacenesSur.js'),'dibujar'],
 // Autopista Sur, de la 30 a Soacha. Va después de almacenesSur: cede sus predios.
 [enCeldas('-11_47 -12_47 -12_48 -13_47 -13_48 -14_48 -15_48 -15_49 -16_49 -17_49 -18_49 -18_50 -19_50 -20_50 -20_51 -21_51 -22_51 -22_52 -23_51 -23_52 -24_52 -24_53 -25_52 -25_53 -26_53 -26_54 -27_54 -28_54 -28_55 -29_55 -30_55 -31_55 -31_56 -32_56 -33_56 -33_57 -34_57 -34_58 -35_57 -35_58 -16_48 -17_48 -19_49 -19_51 -21_52 -24_51 -25_54 -27_53 -27_55 -29_56 -30_56 -32_57 -36_58 -37_59 -21_50 -34_56'),()=>import('./autopistaSur.js'),'dibujar'],
 // San Andresitos de San José, de la Calle 13 y de la 38. Va después de las casas, que cargan las láminas.
 [enCeldas('0_33 0_35 0_36 1_33 1_35 1_36 -7_34 -7_35 -6_34'),()=>import('./sanAndresitos.js'),'dibujar'],
 // Escuela Militar José María Córdova, parque y estadio Olaya Herrera y Zona Franca de Bogotá.
 [enCeldas('-42_23 -42_24 -42_25 -41_22 -41_23 -41_24 -41_25 -40_21 -40_22 -40_23 -40_24 -40_25 -39_21 -39_22 -39_23 -38_21 -38_22 -38_23 -9_2 -9_3 -8_2 -8_3 -8_4 -7_2 -7_3 -7_4 -6_2 -6_3 -6_4 -5_2 -5_3 -3_47 -3_48 -2_47 -2_48'),()=>import('./prediosGrandes.js'),'dibujar'],
 // Batallones y cantones, sólo lo que se ve desde la calle.
 [enCeldas('-10_27 -10_28 -10_29 -10_30 -11_28 -11_29 -11_30 -1_63 -1_64 -1_65 -1_66 -2_61 -2_62 -2_63 -2_64 -2_65 -2_66 -42_10 -43_10 -9_27 -9_28 -9_29 -9_30 0_64 0_65 12_46 13_45 14_42 14_45 15_45 3_-4 3_-5 3_-6 4_-4 4_-5 4_-6 5_-4 5_-5 5_-6 5_47 5_48 6_-4 6_-5 6_-6 6_37 6_38 6_47 6_48'),()=>import('./batallones.js'),'dibujar'],
 // Alkosto, Jumbo, PriceSmart, Makro y Éxito sueltos del norte.
 [enCeldas('-31_-18 -21_-29 -16_-19 -14_-38 -3_-32 0_-17 -20_-27 -21_-27 -20_-28 -12_-31 -17_-19 -15_-38 -32_-18 -3_-24 -21_-28 -13_-31'),()=>import('./almacenesNorte.js'),'dibujar'],
 // Plaza Imperial, Centro Suba y otros centros comerciales revisados.
 [enCeldas('-31_-20 -31_-19 -25_-16 -24_-16 0_-11 -1_-11 -1_-12 0_-12 -16_-18 -16_-19 2_9 -16_0 -16_1 -14_-33 -25_14 -26_14 -26_15 5_-10'),()=>import('./centrosRevisados.js'),'dibujar'],
 [t=>t==='-3_17'||t==='-4_16',()=>import('./campin.js'),'dibujar'],
 // Multicentro: bloques, casas, patios, senderos y parque (source/multicentro/datos.py).
 [enCeldas('0_-13 1_-13 2_-13 0_-12 1_-12 2_-12 0_-11 1_-11 2_-11'),()=>import('./multicentro.js'),'dibujar'],
 // Santa Bárbara Occidental: edificios, comercio de la 122 y la 19 y árboles (source/santaBarbara/datos.py).
 [enCeldas('-1_-10 -1_-11 -1_-9 -2_-10 -2_-11 -2_-9 -3_-10 -3_-11 -3_-9 -4_-10 -4_-11 -4_-8 -4_-9 -5_-10 -5_-11 -5_-8 -5_-9 -6_-10'),()=>import('./santaBarbara.js'),'dibujar'],
 // Bella Suiza: edificios de ladrillo, muretes con reja y parques (source/bellaSuiza/datos.py).
 [enCeldas('2_-14 2_-15 2_-16 2_-17 3_-14 3_-15 3_-16 3_-17 4_-14 4_-15 4_-16 5_-14 5_-15 5_-16'),()=>import('./bellaSuiza.js'),'dibujar'],
 // Lindaraja: parque, conjuntos de la ladera y vías internas (source/lindaraja/datos.py).
 [enCeldas('-20_-8 -20_-9 -19_-7 -19_-8 -19_-9 -19_-10 -18_-7 -18_-8 -18_-9 -18_-10 -17_-8 -17_-9 -17_-10'),()=>import('./lindaraja.js'),'dibujar'],
 // Bosque Medina: portería, casas, apartamentos, torres y arboleda (source/bosqueMedina/datos.py).
 [enCeldas('3_-16 3_-17 3_-18 4_-17 4_-18'),()=>import('./bosqueMedina.js'),'dibujar'],
 // Sierras del Moral: portería, casas, bloques en gradas, torres, canchas y bosque (source/sierrasMoral/datos.py).
 [enCeldas('1_-21 2_-21 2_-22 3_-21 3_-22'),()=>import('./sierrasMoral.js'),'dibujar'],
 // Bosque del Marqués: portería, casas, bloques en terrazas, torres y arboleda (source/bosqueMarques/datos.py).
 [enCeldas('1_-19 2_-19 2_-20 3_-19 3_-20'),()=>import('./bosqueMarques.js'),'dibujar'],
 // Montearroyo: portería, torres, muros de contención, canchas y bosque (source/montearroyo/datos.py).
 [enCeldas('1_-20 2_-19 2_-20 3_-20 3_-21 4_-19 4_-20 4_-21 5_-20 5_-21'),()=>import('./montearroyo.js'),'dibujar'],
 // Cerros de los Alpes y Reserva de la Sierra: torres de ladrillo, portería, vías de adoquín y bosque (source/cerrosAlpes/datos.py).
 [enCeldas('5_-12 6_-12 7_-12 5_-13 6_-13 7_-13 5_-14 6_-14'),()=>import('./cerrosAlpes.js'),'dibujar'],
 // Bosques de la Cañada, Rincón y La Reserva: vías, bloques, torres y porterías (source/bosquesCanada/datos.py).
 [enCeldas('1_-20 1_-21 2_-20 2_-21 3_-21'),()=>import('./bosquesCanada.js'),'dibujar'],
 // Avenida Boyacá, de la Calle 183 a la 201 (source/boyacaNorte).
 [enCeldas('-21_-34 -21_-35 -22_-34 -22_-35 -22_-36 -22_-38 -23_-34 -23_-35 -23_-36 -23_-37 -23_-38'),()=>import('./boyacaNorte.js'),'dibujar'],
 // La Cabrera: edificios de ladrillo, muros, separadores y árboles (source/laCabrera/datos.py).
 [enCeldas('2_3 3_3 4_3 4_2 3_4 4_4 3_5 4_5'),()=>import('./laCabrera.js'),'dibujar'],
 // La Alhambra, Malibú y El Batán: casas en hilera, cierres y árboles (source/alhambra/datos.py).
 [enCeldas('-10_-10 -10_-9 -10_-8 -10_-7 -10_-6 -9_-10 -9_-9 -9_-8 -9_-7 -9_-6 -8_-10 -8_-9 -8_-8 -8_-7 -8_-6 -8_-5 -7_-10 -7_-9 -7_-8 -7_-7 -7_-6 -6_-10 -6_-9 -6_-8 -6_-7 -6_-6'),()=>import('./alhambra.js'),'dibujar'],
 // Niza: casas de Drews, racimos con patio y portería, Niza VIII y Niza Norte (source/niza/datos.py).
 [enCeldas('-17_-10 -16_-10 -15_-10 -16_-9 -17_-9 -14_-10 -13_-10 -12_-10 -11_-10 -12_-11 -14_-9 -13_-9 -12_-9 -11_-9 -14_-8 -13_-8 -12_-8 -11_-8 -16_-7 -16_-6 -16_-5 -15_-8 -15_-7 -15_-6 -15_-5 -14_-7 -14_-6 -14_-5 -13_-7 -13_-6 -12_-6'),()=>import('./niza.js'),'dibujar'],
 // Santa Ana Oriental: casas de ladera, cierres, separadores de la 109 y árboles (source/santaAna/datos.py).
 [enCeldas('5_-9 6_-9 7_-9 8_-9 9_-9 5_-8 6_-8 7_-8 8_-8 9_-8 5_-7 6_-7 7_-7 8_-7 9_-7'),()=>import('./santaAna.js'),'dibujar'],
 // Colina Campestre norte y occidente (source/colina/datos.py colinaNorte).
 [enCeldas('-12_-20 -12_-21 -13_-19 -13_-20 -13_-21 -13_-22 -13_-23 -14_-19 -14_-20 -14_-21 -14_-22 -14_-23 -15_-19 -15_-20 -15_-21 -15_-22 -16_-19 -16_-20 -16_-21 -16_-22 -16_-23 -17_-19 -17_-20 -17_-21 -17_-22 -17_-23 -18_-19 -18_-20 -18_-21 -18_-22 -19_-19 -19_-20 -19_-21 -19_-22 -20_-19 -20_-20 -20_-21 -20_-22'),()=>import('./colinaNorte.js'),'dibujar'],
 // Colina Campestre: conjuntos de torres, rejas, porterías y parqueaderos (source/colina/datos.py).
 [enCeldas('-17_-16 -17_-17 -16_-17 -15_-17 -14_-17 -13_-17 -12_-17 -16_-16 -15_-16 -14_-16 -13_-16 -12_-16 -16_-15 -15_-15 -14_-15 -13_-15 -12_-15'),()=>import('./colina.js'),'dibujar'],
 // Ciudadela Colsubsidio: multifamiliares en punta, Rotonda, alamedas y salones (source/ciudadelaColsubsidio/datos.py).
 [enCeldas('-35_-4 -35_-3 -34_-4 -34_-3 -34_-2 -33_-4 -33_-3 -33_-2 -34_-5 -33_-5 -32_-5 -32_-4 -34_-6 -33_-6 -32_-6 -32_-7 -31_-6 -31_-7 -33_-7 -34_-7 -35_-7 -35_-6 -34_-8'),()=>import('./ciudadelaColsubsidio.js'),'dibujar'],
 // Avenida Calle 80: Puente de Guadua y frentes.
 [enCeldas('-38_-4 -38_-5 -38_-6 -37_-5 -37_-6 -1_6 -2_6 -3_5 -4_5 -9_4 -10_3 -10_4 -11_3 -13_2 -13_3 -14_2 -19_1 -20_1 -21_0 -22_0 -25_0 -26_1 -29_0 -30_0 -34_-2 -35_-3 -36_-3 -36_-4 -37_-3 -37_-4 -34_-3 -33_-2 -32_-2 -32_-1 -31_-1 -30_-1 -21_1 -20_0 -3_6 -5_5 -6_5 -8_4 -7_4 -6_4 -12_3 -16_1 -15_1 -15_2 -17_1 -18_1 -22_1 -24_0 -23_0 -27_0 -26_0 -28_0 -11_4 -5_4 -7_5 -12_2 -29_-1'),()=>import('./calle80.js'),'dibujar'],
 // Avenida Boyacá, de la 170 a la Autopista Sur: separadores, Canal Boyacá y frentes. Va después de las otras avenidas: en un cruce mandan los separadores de ellas.
 [enCeldas('-15_-1 -15_-2 -16_-1 -16_-2 -16_-3 -16_-4 -17_-10 -17_-11 -17_-12 -17_-13 -17_-14 -17_-15 -17_-16 -17_-17 -17_-18 -17_-19 -17_-20 -17_-21 -17_-22 -17_-4 -17_-5 -17_-6 -17_-7 -17_-8 -17_-9 -17_0 -17_1 -18_-21 -18_-22 -18_-23 -18_-24 -18_0 -18_1 -18_2 -18_3 -18_4 -18_5 -18_6 -18_7 -19_-24 -19_-25 -19_-26 -19_10 -19_11 -19_12 -19_13 -19_6 -19_7 -19_8 -19_9 -20_-25 -20_-26 -20_-27 -20_13 -20_14 -20_15 -20_16 -20_17 -20_44 -20_45 -20_46 -20_47 -20_48 -20_49 -20_50 -21_-27 -21_-28 -21_-29 -21_16 -21_17 -21_18 -21_19 -21_20 -21_21 -21_41 -21_42 -21_43 -21_44 -21_45 -22_-28 -22_-29 -22_19 -22_20 -22_21 -22_22 -22_23 -22_24 -22_25 -22_38 -22_39 -22_40 -22_41 -22_42 -23_23 -23_24 -23_25 -23_26 -23_27 -23_28 -23_35 -23_36 -23_37 -23_38 -24_27 -24_28 -24_29 -24_30 -24_31 -24_32 -24_33 -24_34 -24_35 -24_36 -25_29 -25_30 -25_31 -25_32 -25_33'),()=>import('./avenidaBoyaca.js'),'dibujar'],
 // Avenida Ciudad de Cali, de Suba a Bosa.
 [enCeldas('-30_-23 -30_-22 -30_-21 -31_-21 -30_-20 -30_-19 -31_-19 -31_-18 -30_-18 -31_-17 -30_-17 -31_-16 -31_-15 -30_-16 -30_-15 -30_-14 -30_-13 -30_-12 -30_-11 -29_-13 -29_-12 -29_-11 -29_-10 -29_-9 -28_-10 -28_-9 -27_-10 -27_-9 -27_-8 -26_-9 -26_-8 -25_-8 -25_-7 -24_-8 -24_-7 -23_-8 -23_-7 -23_-6 -23_-5 -22_-7 -22_-6 -22_-5 -23_-4 -22_-4 -23_-3 -23_-2 -23_-1 -24_-1 -24_0 -24_1 -24_2 -24_3 -24_4 -24_5 -24_6 -24_7 -25_7 -25_8 -25_9 -24_8 -24_9 -25_10 -26_10 -26_11 -26_12 -25_11 -25_12 -26_13 -26_14 -27_14 -27_15 -27_16 -26_15 -26_16 -27_17 -27_18 -27_19 -28_18 -28_19 -28_20 -27_20 -28_21 -28_22 -28_23 -29_24 -30_25 -30_26 -29_25 -29_26 -30_27 -30_28 -31_28 -31_29 -31_30 -30_29 -30_30 -32_30 -32_31 -32_32 -31_31 -31_32 -32_33 -32_34 -32_35 -33_36 -36_42 -36_43 -38_44 -38_45 -37_44 -37_45 -38_46 -39_46 -39_47 -38_47 -39_48 -39_49 -40_49 -40_50 -33_34 -33_35 -33_37 -34_38 -34_39 -35_40 -34_40 -35_41 -35_42 -37_43 -44_54 -46_59 -23_0 -24_-2 -28_17 -28_25 -29_23 -29_27 -31_-20 -31_-22 -31_-23 -34_37 -35_43 -36_44 -41_50 -41_51 -41_52 -42_51 -42_52 -42_53 -43_53 -43_54 -44_55 -44_56 -44_57 -45_54 -45_55 -45_56 -45_57 -45_58 -46_58 -28_24 -32_-18 -27_12'),()=>import('./cali.js'),'dibujar'],
 // Colina Campestre centro, de la 138 a la 146 (source/colina/datos.py colinaCentro).
 [enCeldas('-11_-17 -11_-18 -11_-19 -12_-17 -12_-18 -12_-19 -13_-17 -13_-18 -13_-19 -14_-17 -14_-18 -14_-19 -15_-17 -15_-18 -15_-19 -16_-17 -16_-18 -16_-19'),()=>import('./colinaCentro.js'),'dibujar'],
 [t=>/^[12]_[45]$/.test(t),()=>import('./zonaRosa.js'),'zonaRosa','reemplazosRosa'],
 // Carrera 13 de la 82 a la 87.
 [enCeldas('1_3 1_4 1_5'),()=>import('./carrera13.js'),'carrera13','reemplazos13'],
 [t=>/^[23]_-[456]$/.test(t),()=>import('./institucionalOnce.js'),'institucionalOnce','reemplazosInstitucionales'],
 [t=>/^2_-(8|9|10|11)$/.test(t)||t==='3_-10'||t==='3_-11',()=>import('./onceNorte.js'),'onceNorte','reemplazosOnceNorte'],
 [t=>t==='4_4',()=>import('./octava.js'),'octava','reemplazosOctava'],
 [t=>t==='0_2',()=>import('./parqueVirrey.js'),'parqueVirrey','reemplazosParque'],
 [t=>/^(?:-?[12]|[0345])_-1$/.test(t)||t==='-2_0'||t==='-3_0',()=>import('./noventaycuatro.js'),'noventaycuatro','reemplazos94'],
 [t=>t==='2_2'||t==='3_2',()=>import('./virreyOnce.js'),'virreyOnce','reemplazosVirrey'],
 [t=>/^[345]_-?(?:[0-9]|1[01])$/.test(t),()=>import('./septimaDetalle.js'),'septimaDetalle','reemplazosSeptima'],
 [t=>t==='2_3',()=>import('./japon.js'),'japon','reemplazosJapon'],
 [t=>t==='2_8'||t==='3_8',()=>import('./moderno.js'),'moderno','reemplazosModerno'],
 [t=>t==='2_5',()=>import('./felicidad.js'),'felicidad','reemplazosCefe'],
 [enCeldas('9_33 10_33 7_34 7_35 7_36 7_37 8_34 8_35 8_36 8_37 9_34 9_35 9_36 9_37 10_34 10_35 10_36 10_37'),()=>import('./candelariaTejido.js'),'dibujar'],
]
const enCelda=new Map()
export function apoyoRosa(x,z){
 const sectores=enCelda.get(x<350?'1_5':'2_5')
 return sectores?.find(g=>g.dibujo==='zonaRosa')?.mod.apoyoRosa(x,z)??0
}
export function conjuntoDe(id){return enCelda.get(id)}
export function* dibujarConjuntos(b,t,n,d,altura,T,mats){
 for(const {mod,dibujo} of enCelda.get(t.id)??[]){
  const etapas=mod[dibujo](b,t,n,d,altura,T,mats)
  if(etapas?.next)yield* etapas
  yield
 }
}
// Devuelve las huellas que sustituyen la colisión de un predio completo.
export function murosSector(id,rect){
 // Los edificios de fotos chocan por su modelo; los módulos de cada sitio mandan sobre él.
 let huellas=celdasHuellas.has(id)?predio=>huellasFoto(predio,id):undefined
 for(const {mod} of enCelda.get(id)??[]){
  mod.obstaculosTerrazas?.(id,rect)
  mod.murosInstitucionales?.(id,rect)
  mod.murosFaroles?.(id,rect)
  if(id==='0_2')mod.murosPlazoleta?.(rect)
  mod.murosMonumento?.(id,rect)
  mod.obstaculosFerroviarios?.(id,rect)
  if(mod.huellasNacional||mod.huellasJulioMario||mod.huellasUniandes||mod.huellasCentro||mod.huellasHayuelos||mod.huellasVeinteJulio){
   const previo=huellas,local=mod.huellasNacional??mod.huellasJulioMario??mod.huellasCentro??mod.huellasHayuelos??mod.huellasVeinteJulio
   huellas=(predio,ring)=>(mod.huellasUniandes?.(predio,id)??local?.(predio,ring))??previo?.(predio,ring)
  }
  if(id==='2_2')mod.murosVirrey?.(rect)
  if(id==='2_3')mod.murosTavola?.(rect)
 }
 return huellas
}
export function pasarPorPatio(id,rect){
 // Plaza circular abierta de Salitre Mágico, antes ocupada por un volumen genérico.
 if(id===2213586433)return true
 // Gobernación de Cundinamarca: la plaza queda abierta y chocan sus cinco edificios (salitreA.js).
 if(id===2214843905)return true
 // Parqueaderos y templete de la Ciudadela Colsubsidio, que el catastro trae como edificios de cinco pisos.
 if(id===2204165660||id===2204165655||id===2204165647||id===2204165644||id===2204165663)return true
 // Plazoleta de la esquina de Cinépolis Hayuelos, sin el volumen catastral.
 if(id===2206930433)return true
 // Marquesina de la portería de la Escuela de Policía sobre la Carrera 33.
 if(id===2214196838)return true
 // Estaciones de servicio de la NQS: chocan sus columnas y surtidores.
 if(id===732756644||id===1339772662||id===2052301889||id===2086879439)return true
 // Las cubiertas abiertas de Atrio conservan las colisiones de sus pilares.
 if(id===2220107264||id===2220111370||id===2220111372||id===2220111373)return true
 // Estación de Usaquén: la huella modelada (OSM) reemplaza el polígono catastral.
 if(id===542743021){
  for(const {mod} of enCelda.get('3_-8')??[])if(mod.huellaPropia?.(id))return true
  return false
 }
 if(id===3311831){
  for(const {mod} of enCelda.get('0_2')??[])if(mod.obstaculosCaiVirrey){
   mod.obstaculosCaiVirrey(rect)
   return true
  }
 }
 if(id===1362419950){
  for(const {mod} of enCelda.get('2_3')??[])if(mod.obstaculosJapon){
   mod.obstaculosJapon(rect)
   return true
  }
 }
 if(id!==1894511491)return false
 for(const {mod} of enCelda.get('2_5')??[])if(mod.obstaculosCefe){
  mod.obstaculosCefe(rect)
  return true
 }
 return false
}
const sedesNorte=new Map()
const modulos=new Map()
// Lagartos y el Parque de los Novios tienen cada uno sus tableros sobre el agua.
const muelles=new Set()
export let hacienda,huellaHacienda,edificioBonaventto,santafe
let centro,clinica,residencia
function resolver(nombre,cargar){
 if(!modulos.has(nombre))modulos.set(nombre,cargar().then(m=>{
  if(m.hacienda){centro=m;hacienda=m.hacienda;huellaHacienda=m.huellaHacienda}
  if(m.edificioBonaventto){residencia=m;edificioBonaventto=m.edificioBonaventto}
  if(m.santafe){clinica=m;santafe=m.santafe}
  return m
 }).catch(e=>{modulos.delete(nombre);throw e}))
 return modulos.get(nombre)
}
const colonial=id=>id==='4_-10'||id==='4_-11'||id==='5_-10'||id==='5_-11'
const oriental=id=>id==='3_-8'||id==='4_-8'||id==='4_-9'||id==='4_-10'||id==='4_-11'
const residencial=id=>id==='-5_-5'||id==='-5_-4'
export function prepararSede(id){
 if(sedesNorte.has(id))return sedesNorte.get(id)
 const base=prepararBase(id)
 const locales=conjuntos.filter(([zona])=>zona(id))
 const conHuellas=celdasHuellas.has(id)
 if(!conHuellas&&!locales.length&&!colonial(id)&&!oriental(id)&&!residencial(id))return base
 const deps=[base]
 if(locales.length)deps.push(Promise.all(locales.map(async ([,cargar,dibujo,lista])=>{
  const mod=await cargar()
  if(mod.prepararCelda)await mod.prepararCelda(id)
  if(mod.interior127)interior127=mod.interior127
  if(mod.andenVerde)andenVerde=mod.andenVerde
  for(const lote of mod.parqueaderos??[])registrarLote(lote)
  if(mod.plazasUnicentro)plazasUnicentro=mod.plazasUnicentro
  if(mod.plazasPredio&&!plazasPredios.includes(mod.plazasPredio[0]))plazasPredios.push(...mod.plazasPredio)
  if(mod.apoyoMonumento)apoyoMonumento=mod.apoyoMonumento
  if(mod.apoyoSantaAna){apoyoSantaAna=mod.apoyoSantaAna;santaAna=mod}
  if(mod.nivelMuseo)museoTM=mod
  if(mod.pisoPortal)pisoPortal=mod.pisoPortal
  if(mod.pisoJulioMario)pisoJulioMario=mod.pisoJulioMario
  if(mod.pisoHayuelos)pisoHayuelos=mod.pisoHayuelos
  if(mod.pisoMuelle&&!muelles.has(mod.pisoMuelle)){
   muelles.add(mod.pisoMuelle)
   pisoMuelle=(x,z,r)=>{for(const f of muelles){const y=f(x,z,r);if(y!=null)return y}return null}
  }
  if(mod.pisoUniandes)pisoUniandes=mod.pisoUniandes
  if(mod.pisoVeinteJulio)pisoVeinteJulio=mod.pisoVeinteJulio
  if(mod.pisoParque)pisoParque=mod.pisoParque
  return {mod,dibujo,ids:mod[lista]}
 })).then(grupos=>{enCelda.set(id,grupos)}))
 if(colonial(id))deps.push(resolver('usaquen',()=>import('./hacienda.js')))
 if(oriental(id))deps.push(resolver('santa-fe',()=>import('./santafe.js')))
 if(residencial(id))deps.push(resolver('bonaventto',()=>import('./bonnaventto.js')))
 if(conHuellas)deps.push(traerHuellas(id))
 const promesa=Promise.all(deps).then(([especial,primero])=>especial||primero).catch(e=>{sedesNorte.delete(id);throw e})
 sedesNorte.set(id,promesa)
 return promesa
}
export function solidosNorte(rectangulo,id,ring){
 clinica?.obstaculosSantafe?.(rectangulo,id,ring)
 residencia?.obstaculosBonaventto?.(rectangulo,id,ring)
}
export function calleAntigua(T,mats,nombre,x,z){
 if(!centro?.pavimentoUsaquen?.(nombre,x,z))return false
 if(!mats.adoquinUsaquen)centro.materialesUsaquen(T,mats)
 return !!mats.adoquinUsaquen
}
export function* entornoNorte(T,mats,b,d,nivel,t){
 if(centro&&colonial(t.id))yield* centro.usaquen(T,mats,b,d,nivel,t.i,t.j)
 if(clinica&&oriental(t.id)&&nivel){
  const pasos=clinica.entornoSantafe(T,mats,b,t.id,nivel)
  if(pasos?.next)yield* pasos
 }
 if(residencia&&residencial(t.id)){
  const pasos=residencia.entornoBonaventto(b,d,nivel,t.i,t.j)
  if(pasos?.next)yield* pasos
 }
}
