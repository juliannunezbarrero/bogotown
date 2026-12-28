// Sistema de combustible, consumo por peso/motor/trancón y estaciones de servicio
// reales del mapa con islero animado, apagado de motor, elección de monto ($10k-$100k o Full) y pago al final.
import {arsenal,pesos} from './arsenal.js'
import {tr} from './idioma.js'
import {doble,glifo} from './leyendas.js'

export const PRECIO_LITRO=1000 // $1.000 COP por litro, equilibrado con la economía del juego
export const MONTOS_TANQUEO=[1000,5000,10000]
const ESCALA_CONSUMO=16.5 // ~30% más duración de tanque manteniendo peso, motor y trancón
const DISTANCIA_BOMBA=13.5 // Cubre todos los surtidores bajo la cubierta (islas 1, 2 y 3)
const DISTANCIA_FUGA=24
const COLOR_BOMBA=0xf59e0b

// Estaciones de servicio reales modeladas en la ciudad (coordenadas exactas x, z en metros).
const ZONAS={
 'carrera7':'Carrera 7',
 'carrera7-norte':'Carrera 7 Norte',
 'carrera9':'Carrera 9',
 'carrera15-norte':'Carrera 15',
 'carrera68':'Avenida 68',
 'calle100':'Calle 100',
 'calle116':'Calle 116',
 'calle26-centro':'Calle 26',
 'calle26-norte':'Avenida El Dorado',
 'autopista-norte-sur':'Autopista Norte',
 'autopista-sur-norte':'Autopista Norte'
}
const PERSONAL=['obrero01','hombre04','hombre12','hombre17','hombre05','hombre03','hombre20']
const BASE_GASOLINERAS=[
 // [marca, zona, x, z, ux, uz, mediaL, mediaW, isleroX, isleroZ]
 // Calculado desde geometría 3D real con source/calcular_isleros.mjs --imprimir
 ["Primax","carrera7",1165,909.8,0.052,-0.999,8,4.5,1169,907.4],
 ["Texaco","Calle 69 · Cra. 7",873.5,2688.2,0.05,-0.999,15.1,4.2,871.6,2688.1],
 ["Biomax","carrera7-norte",1100.8,-3156.5,0.438,-0.899,6.4,4.5,1102.6,-3155.8],
 ["Texaco","carrera7-norte",1261.8,-3371.7,0.016,1,5.9,4.5,1261.7,-3371.6],
 ["Texaco","carrera7-norte",238,-6434,0.255,0.967,16,4.5,236.5,-6433.5],
 ["Primax","carrera7-norte",151.2,-6541.1,-0.991,0.134,6.5,6.3,151.2,-6541.2],
 ["Terpel","carrera7-norte",66.3,-6749.8,-0.978,0.211,11,4.6,67.4,-6747.1],
 ["Primax","carrera7-norte",-161.7,-7657.1,0.959,-0.282,13.1,4.5,-162.6,-7658.1],
 ["Biomax","carrera7-norte",-567.5,-8325.2,-0.919,0.393,15.1,4.5,-567.4,-8325.1],
 ["Texaco","carrera7-norte",-1383.7,-9354.7,0.652,-0.759,4.5,4.5,-1387,-9350.7],
 ["Terpel","carrera7-norte",-2093.6,-10188.5,0.411,0.912,4.5,4.5,-2093.5,-10188.6],
 ["Terpel","carrera15-norte",-56.2,-1401.7,-0.014,-1,5.5,4.5,-56.2,-1400.5],
 ["Primax","carrera15-norte",32.4,-1898.1,-0.013,1,7.5,4.5,31.8,-1898.2],
 ["Biomax","carrera9",286.5,-1418.2,0.295,-0.956,11.9,4.5,285.9,-1416.1],
 ["Primax","carrera9",815.5,-3268.4,0.91,-0.414,6.8,4.5,815.6,-3268.4],
 ["Primax","carrera9",-206.3,-5236,-0.998,0.067,9.1,4.5,-207.5,-5236.3],
 ["Primax","carrera9",-941.9,-6931.8,0.208,0.978,4.8,4.6,-941.6,-6930.8],
 ["Texaco","carrera9",-1385,-7850.1,0.407,0.914,5.1,4.9,-1381.3,-7853.9],
 ["Primax","carrera9",-2317.9,-9580.6,-0.905,0.426,15.9,4.5,-2316.5,-9577.9],
 ["Terpel","autopista-norte-sur",-909,-427.5,-0.953,0.303,5,4.5,-908.3,-425],
 ["Petrobras","autopista-sur-norte",-1042.8,-1283.6,0.95,-0.313,16,8.8,-1040.8,-1279.1],
 ["Primax","autopista-sur-norte",-1372.9,-2313.2,0.952,-0.305,6.9,5.3,-1372.2,-2311.7],
 ["Terpel","autopista-norte-sur",-1656.2,-2774.3,-0.961,0.276,7.9,4.5,-1655.6,-2774.5],
 ["Petrobras","autopista-norte-sur",-1765.1,-3120.5,-0.29,-0.957,14,4.6,-1761.9,-3121.7],
 ["Biomax","autopista-norte-sur",-2022.1,-3900.3,-0.933,0.361,8.3,4.5,-2023.4,-3904],
 ["Primax","autopista-sur-norte",-2234.3,-5002,0.907,-0.42,10.4,7.4,-2232.4,-5002.9],
 ["Primax","autopista-sur-norte",-2221.3,-5073.4,0.919,-0.394,14.6,9.7,-2216.8,-5067.4],
 ["Primax","autopista-norte-sur",-3126.3,-7154.7,-0.315,-0.949,16,12,-3122.7,-7158],
 ["Petrobras","autopista-sur-norte",-2933.1,-7170.9,0.962,-0.272,7.1,4.5,-2933.4,-7170.7],
 ["Primax","autopista-norte-sur",-3082.4,-7200.1,-0.95,0.313,8.8,4.5,-3081.6,-7200.5],
 ["Primax","autopista-sur-norte",-3363.3,-8458.7,0.293,0.956,16,4.9,-3363.3,-8458.5],
 ["Primax","autopista-sur-norte",-3770.8,-9827,0.942,-0.335,12.8,4.5,-3769.2,-9827.6],
 ["Texaco","autopista-norte-sur",-4887.8,-12773.4,-0.953,0.304,9.8,4.5,-4886.9,-12770.7],
 ["Terpel","autopista-sur-norte",-5415.3,-14894.9,0.323,0.946,12.5,4.5,-5418.6,-14893.9],
 ["Primax","calle100",-2525.9,-105.3,-0.58,0.815,8.6,8,-2524.9,-106.2],
 ["Texaco","calle116",-304.4,-2296,0.124,0.992,6,4.5,-304.3,-2296],
 ["Petrobras","calle116",-3528.2,-945.2,0.979,-0.202,7.5,4.5,-3528.2,-945.1],
 ["Texaco","Calle 63 · Cra. 24",-636.2,3625.9,0.288,0.958,14.5,4.5,-637.9,3626.4],
 ["Texaco","calle26-centro",-503.8,6286.3,-0.488,0.873,10.4,5.6,-502.3,6286.9],
 ["Primax","calle26-centro",-111.2,6407.1,0.888,0.461,6.3,6.3,-111,6406.6],
 ["Texaco","calle26-norte",-4956.3,4153.4,0.504,-0.864,12.1,5.1,-4947.6,4146.2],
 ["Primax","calle26-norte",-5555.5,3799.6,0.937,-0.349,4.5,4.5,-5557.4,3797.2],
 ["Primax","calle26-norte",-7776.8,2793,0.986,0.168,5.8,5.6,-7777.3,2795.6],
 ["Primax","Calle 13 · Cra. 58",-3399,7458,0.969,0.247,5.9,2.8,-3398.4,7457.5],
 ["Texaco","carrera68",-2728.7,85.1,0.417,-0.909,16,4.5,-2728.8,85.1],
 ["Texaco","carrera68",-3256.9,1708.4,0.999,0.046,16,5.9,-3257.6,1710.1],
 ["Terpel","carrera68",-3386,2124.9,-0.865,-0.501,4.5,4.5,-3381,2122.9],
 ["Terpel","carrera68",-4365.2,6781.8,-0.982,-0.188,5.3,4.5,-4365.1,6781.7],
 ["Petrobras","carrera68",-4393.5,6942,-0.941,-0.339,14.3,4.5,-4393.2,6942.2],
 ["Terpel","Avenida Caracas Sur",-720.6,7682,-0.221,0.975,11.8,3.6,-720.6,7682],
 ["Petrobras","Autopista Sur",-5815.8,12940.5,0.065,0.998,7.7,3.5,-5815.8,12940.5],
 ["Terpel","Avenida Boyacá Sur",-7217.8,13748.6,0.456,0.89,6.5,3.4,-7217.8,13748.6],
 ["Terpel","Bosa · Sur",-11463.1,11800,0.671,-0.742,6.3,7.8,-11463.1,11800]
]
export const GASOLINERAS=BASE_GASOLINERAS.map(([marca,zona,x,z,ux=1,uz=0,mediaL=7,mediaW=6.5,isleroX=x,isleroZ=z],i)=>({
 nombre:`${marca} ${ZONAS[zona]||zona}`,
 marca,x,z,ux,uz,mediaL,mediaW,isleroX,isleroZ,
 persona:PERSONAL[i%PERSONAL.length]
}))

// Indica si (x,z) cae dentro del patio abierto bajo la marquesina de una gasolinera
// (evita que la huella catastral de la cubierta bloquee el paso hacia los surtidores).
export function enPatioGasolinera(x,z){
 for(const g of GASOLINERAS){
  const dx=x-g.x,dz=z-g.z
  const lim=Math.max(g.mediaL,g.mediaW)+5
  if(Math.abs(dx)>lim||Math.abs(dz)>lim)continue
  const largo=Math.abs(dx*g.ux+dz*g.uz)
  const ancho=Math.abs(-dx*g.uz+dz*g.ux)
  if(largo<=g.mediaL+2&&ancho<=g.mediaW+2)return true
 }
 return false
}

// Modelos con tablero digital moderno (muestran porcentaje); el resto lleva aguja analógica E/F.
const MODERNOS=new Set([
 'modely','dolphin','corollacross','mazda3','cx5','sportage4','tucson',
 'hb20','polo','hilux8','fortuner','prado150','ranger'
])
export function esTableroModerno(q){
 if(!q||q.sport||q.ride||q.bus||q.tm)return false
 return MODERNOS.has(q.real||q.modeloClave||'')
}

// Capacidad de tanque (L o kWh), peso (kg), consumo (L/100km) y ralentí (L/h) por modelo.
const SPECS_POR_MODELO={
 picanto3:{tanque:35,peso:950,consumo:5.8,ralenti:.55},
 twingo:{tanque:40,peso:920,consumo:6.1,ralenti:.58},
 grandi10:{tanque:37,peso:990,consumo:6,ralenti:.58},
 swift:{tanque:37,peso:980,consumo:5.9,ralenti:.56},
 hb20:{tanque:50,peso:1090,consumo:6.5,ralenti:.64},
 polo:{tanque:45,peso:1140,consumo:6.4,ralenti:.62},
 logan2:{tanque:50,peso:1130,consumo:7.2,ralenti:.7},
 symbol:{tanque:50,peso:1120,consumo:7.4,ralenti:.72},
 corsa:{tanque:44,peso:1080,consumo:7.8,ralenti:.76},
 mazda3:{tanque:51,peso:1360,consumo:7.6,ralenti:.75},
 ecosport:{tanque:52,peso:1340,consumo:8.4,ralenti:.8},
 vitara:{tanque:47,peso:1240,consumo:7.3,ralenti:.72},
 spin:{tanque:53,peso:1280,consumo:8.2,ralenti:.78},
 corollacross:{tanque:47,peso:1420,consumo:6.8,ralenti:.65},
 duster1:{tanque:50,peso:1360,consumo:8.9,ralenti:.85},
 sportage4:{tanque:62,peso:1580,consumo:9.6,ralenti:.92},
 tucson:{tanque:62,peso:1560,consumo:9.4,ralenti:.9},
 cx5:{tanque:56,peso:1540,consumo:8.8,ralenti:.84},
 hilux8:{tanque:80,peso:2090,consumo:11.4,ralenti:1.15},
 frontier:{tanque:80,peso:2050,consumo:11.2,ralenti:1.12},
 ranger:{tanque:80,peso:2120,consumo:11.6,ralenti:1.18},
 fortuner:{tanque:80,peso:2140,consumo:11.8,ralenti:1.2},
 prado150:{tanque:87,peso:2320,consumo:13.2,ralenti:1.35},
 n300:{tanque:40,peso:1180,consumo:8.5,ralenti:.8},
 kangoo:{tanque:50,peso:1380,consumo:7.9,ralenti:.78},
 h1:{tanque:75,peso:2150,consumo:11.5,ralenti:1.18},
 trafic:{tanque:80,peso:1980,consumo:10.4,ralenti:1.05},
 ducato:{tanque:90,peso:2280,consumo:11.8,ralenti:1.22},
 sprinter:{tanque:75,peso:2450,consumo:12.6,ralenti:1.3},
 nhr:{tanque:100,peso:3100,consumo:15.5,ralenti:1.55},
 ambulancia:{tanque:85,peso:2850,consumo:14.2,ralenti:1.45},
 modely:{tanque:75,peso:1980,consumo:16.5,ralenti:.35,electrico:true},
 dolphin:{tanque:45,peso:1450,consumo:13.2,ralenti:.28,electrico:true},
 padron:{tanque:220,peso:11500,consumo:34,ralenti:2.8},
 dual:{tanque:240,peso:13200,consumo:38,ralenti:3.1},
 buseta:{tanque:150,peso:7400,consumo:24,ralenti:2.1},
 padrongnv:{tanque:200,peso:11200,consumo:32,ralenti:2.6},
 intermunicipal:{tanque:320,peso:14800,consumo:36,ralenti:3}
}

export function especificacionCombustible(q){
 if(!q)return null
 if(q.avion||q.tipo==='bike'||q.tipo==='ebike')return {exento:true,tanque:0,peso:0,consumo:0,ralenti:0}
 if(q.tm)return {tanque:360,peso:18500,consumo:44,ralenti:3.6,electrico:false}
 if(q.sport)return {tanque:86,peso:1485,consumo:21.5,ralenti:1.85,electrico:false}
 if(q.tipo==='moto')return {tanque:13,peso:165,consumo:3.8,ralenti:.28,electrico:false}
 const clave=q.real||q.modeloClave||''
 if(SPECS_POR_MODELO[clave])return {electrico:false,...SPECS_POR_MODELO[clave]}
 if(q.bus)return {tanque:220,peso:11500,consumo:34,ralenti:2.8,electrico:false}
 if(q.taxi)return {tanque:37,peso:980,consumo:6,ralenti:.58,electrico:false}
 if(q.suv)return {tanque:65,peso:1750,consumo:10.2,ralenti:.98,electrico:false}
 return {tanque:50,peso:1260,consumo:7.6,ralenti:.74,electrico:false}
}

export function asegurarCombustible(q){
 const spec=especificacionCombustible(q)
 if(!spec||spec.exento)return null
 if(q.tanque==null){
  q.tanque=spec.tanque
  // Nivel inicial variado (48% a 90%) según posición/modelo del auto.
  const semilla=Math.abs(Math.round((q.x||0)*7+(q.z||0)*13+(spec.tanque||50)*3))%43
  q.combustible=spec.tanque*(.48+semilla/100)
  q.sinCombustible=false
 }
 return spec
}

// Calcula el consumo instantáneo considerando peso, motor/acelerador y trancón.
export function consumirCombustible(q,dt,v,gas,trancon=false){
 const spec=asegurarCombustible(q)
 if(!spec||spec.exento||!dt)return 0
 if(q.motorApagado||q.salud===0||q.sinCombustible)return 0
 const vel=Math.abs(v||0)
 const acel=Math.min(1,Math.abs(gas||0))
 const factorPeso=.72+.28*(spec.peso/1300)
 const factorMotor=1+acel*.82+(vel>22?(vel-22)*.03:0)
 const factorTrancon=trancon?(vel<3.5?1.6:1.25):1
 const litrosDistancia=(spec.consumo/100)*(vel*dt/1000)*factorPeso*factorMotor*factorTrancon
 const litrosRalenti=(spec.ralenti/3600)*dt*(trancon?1.45:1)
 const gasto=(litrosDistancia+litrosRalenti)*ESCALA_CONSUMO
 q.combustible=Math.max(0,q.combustible-gasto)
 if(q.combustible<=0){
  q.combustible=0
  q.sinCombustible=true
  q.motorApagado=true
 }
 return gasto
}

export function porcentajeCombustible(q){
 const spec=asegurarCombustible(q)
 if(!spec||spec.exento||!q.tanque)return null
 return Math.max(0,Math.min(100,(q.combustible/q.tanque)*100))
}

export function crearSistemaCombustible({hud,p,say,gente,liberar,ley,ruidos,autos,bloqueo,llamarGuiado,despedirGuiado,alPagar}){
 // Estilos del indicador de combustible (analógico E/F con aguja y digital % limpio),
 // del botón contextual de gasolinera y del panel de tanqueo.
 const estilo=document.createElement('style')
 estilo.textContent=`#tanqueHud{display:inline-flex;align-items:center;gap:7px;margin-top:4px;padding:5px 10px;border-radius:12px;
  background:#0d181ee6;border:1px solid #ffffff30;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:500;
  letter-spacing:0;line-height:1;color:#f1f5f9;font-variant-numeric:tabular-nums;pointer-events:none;vertical-align:middle;text-shadow:none}
  #tanqueHud[hidden]{display:none}
  #tanqueHud.bajo{border-color:#fbbf2488}
  #tanqueHud.critico{border-color:#ef4444aa;animation:gasParpadeo .9s ease-in-out infinite}
  #tanqueHud .analog{display:inline-flex;align-items:flex-end;gap:5px}
  #tanqueHud .analog .ef{font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:500;line-height:1;letter-spacing:0;text-shadow:none;padding-bottom:1px}
  #tanqueHud .analog .ef-e{color:#f87171}
  #tanqueHud .analog .ef-f{color:#f8fafc}
  #tanqueHud .analog svg{width:76px;height:44px;display:block;overflow:visible}
  #tanqueHud .analog .aguja{transform-origin:38px 39px;transition:transform .22s ease-out}
  #tanqueHud .digital{display:inline-flex;align-items:center;gap:6px}
  #tanqueHud .digital svg{width:16px;height:16px;flex:0 0 16px;fill:var(--gas-color,#22c55e)}
  #tanqueHud .digital .barra{width:54px;height:8px;border-radius:4px;background:#ffffff24;overflow:hidden}
  #tanqueHud .digital .barra i{display:block;height:100%;border-radius:4px;background:var(--gas-color,#22c55e);transition:width .2s}
  #tanqueHud .digital .pct{min-width:36px;text-align:right;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:600;letter-spacing:0;text-shadow:none;color:#f8fafc}
  #tanqueHud.moderno .analog,#tanqueHud:not(.moderno) .digital{display:none}
  #tanqueHud .motorOff{font-size:11px;font-weight:700;padding:3px 6px;border-radius:6px;background:#ef444444;color:#fecaca;letter-spacing:.05em;text-shadow:none}
  @keyframes gasParpadeo{0%,100%{opacity:1}50%{opacity:.55}}
  #btnTanquear{position:absolute;left:50%;bottom:calc(var(--bot) + 106px);transform:translateX(-50%);z-index:13;
   display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border-radius:999px;background:#f59e0b;color:#1a1002;
   font-size:14px;font-weight:800;box-shadow:0 6px 20px #0008;border:1px solid #fde68a;pointer-events:auto;cursor:pointer}
  #btnTanquear[hidden]{display:none}
  #btnTanquear kbd{background:#1a1002;color:#fde68a;padding:2px 7px;border-radius:6px;font:inherit;font-size:12px}
  body.clean #btnTanquear{display:none}
  #gasolineraPanel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(520px,94vw);
   pointer-events:auto;background:#101920f2;border:2px solid #f59e0b;border-radius:18px;padding:16px 18px;
   box-shadow:0 10px 34px #000b;font-size:14px;color:#f8fafc;z-index:20}
  #gasolineraPanel[hidden]{display:none}
  #gasolineraPanel header{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px}
  #gasolineraPanel h3{margin:0;font-size:18px;color:#fcd34d}
  #gasolineraPanel .plata{font-weight:700;color:var(--lime)}
  #gasolineraPanel .salir{background:#ffffff24;color:#fff;padding:5px 12px;border-radius:14px;font-weight:600}
  #gasolineraPanel .resumen{display:flex;justify-content:space-between;gap:10px;padding:8px 10px;border-radius:12px;
   background:#ffffff10;margin-bottom:10px;font-size:13px}
  #gasolineraPanel .aviso{padding:8px 10px;border-radius:12px;margin-bottom:10px;font-size:13px;font-weight:600}
  #gasolineraPanel .aviso.alerta{background:#ef444428;border:1px solid #ef444480;color:#fecaca}
  #gasolineraPanel .aviso.ok{background:#22c55e24;border:1px solid #22c55e70;color:#bbf7d0}
  #gasolineraPanel .montos{display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:8px;margin:10px 0}
  #gasolineraPanel button.op{padding:9px 10px;border-radius:12px;background:#f59e0b;color:#1c1204;font-weight:750;font-size:13px}
  #gasolineraPanel button.op.full{background:#22c55e;color:#052010}
  #gasolineraPanel button.op.motor{background:#38bdf8;color:#061b29;width:100%;margin-bottom:8px}
  #gasolineraPanel button.op.pagar{background:#22c55e;color:#04200f;width:100%;font-size:15px;padding:11px}
  #gasolineraPanel button.op:disabled{background:#ffffff18;color:#ffffff66;cursor:default}
  #gasolineraPanel .progreso{height:10px;border-radius:6px;background:#ffffff1c;overflow:hidden;margin:8px 0}
  #gasolineraPanel .progreso i{display:block;height:100%;background:linear-gradient(90deg,#f59e0b,#22c55e);transition:width .18s}
  #pantallaSurtidor{position:absolute;left:var(--mx);top:50%;transform:translateY(-50%);z-index:15;width:236px;
   background:rgba(16,20,24,.76);border:2px solid var(--sur-marca,#e11d48);border-radius:14px;padding:10px;
   box-shadow:0 8px 26px #0008;backdrop-filter:blur(7px);pointer-events:none;color:#f8fafc}
  #pantallaSurtidor[hidden]{display:none}
  #pantallaSurtidor .sur-top{display:flex;justify-content:space-between;align-items:center;padding:4px 8px;margin:-10px -10px 8px;
   border-radius:12px 12px 0 0;background:color-mix(in srgb,var(--sur-marca,#e11d48) 84%,#000);font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
  #pantallaSurtidor .sur-marco{background:rgba(14,18,22,.88);border:2px solid #2d3740;border-radius:9px;padding:8px}
  #pantallaSurtidor .sur-lcd{background:rgba(232,243,252,.92);border-radius:6px;padding:7px 8px;color:#0f172a;
   font-family:"Courier New",ui-monospace,monospace;font-variant-numeric:tabular-nums;box-shadow:inset 0 1px 6px #0004}
  #pantallaSurtidor .sur-fila{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px}
  #pantallaSurtidor .sur-fila:last-child{margin-bottom:0}
  #pantallaSurtidor .sur-etq{font-family:Arial,sans-serif;font-size:10px;font-weight:700;color:#334155;letter-spacing:.04em}
  #pantallaSurtidor .sur-num{background:#1d74d8;color:#f0f9ff;padding:2px 7px;border-radius:4px;font-size:16px;font-weight:900;
   min-width:96px;text-align:right;box-shadow:inset 0 1px 3px #0005}
  #pantallaSurtidor .sur-num.precio{font-size:12px;min-width:70px;background:#2563eb}
  #pantallaSurtidor .sur-teclas{display:flex;gap:6px;margin-top:7px}
  #pantallaSurtidor .sur-teclas span{flex:1;height:14px;border-radius:3px;font-family:Arial,sans-serif;font-size:8px;font-weight:800;
   display:grid;place-items:center;color:#111;letter-spacing:.04em}
  #pantallaSurtidor .sur-estado{font-size:11px;color:#cbd5e1;margin-top:7px;text-align:center}
  #pantallaSurtidor .sur-prog{height:5px;border-radius:4px;background:#ffffff24;overflow:hidden;margin-top:6px}
  #pantallaSurtidor .sur-prog i{display:block;height:100%;background:linear-gradient(90deg,#f59e0b,#22c55e);transition:width .18s}
  #cobroGasolina{position:absolute;top:calc(var(--top) + 64px);left:50%;transform:translateX(-50%);z-index:16;
   display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:16px;background:#0e1b20eb;
   border:2px solid #f59e0b;box-shadow:0 8px 26px #000a;color:#f8fafc;pointer-events:auto;max-width:min(520px,94vw)}
  #cobroGasolina[hidden]{display:none}
  #cobroGasolina .cg-info{display:flex;flex-direction:column;gap:2px;line-height:1.2}
  #cobroGasolina .cg-titulo{font-size:14px;font-weight:800;color:#fcd34d}
  #cobroGasolina .cg-sub{font-size:11px;color:#cbd5e1}
  #cobroGasolina button{padding:8px 14px;border-radius:12px;background:#22c55e;color:#04200f;font-weight:800;font-size:13px;white-space:nowrap}
  @media(pointer:coarse),(max-width:730px){#btnTanquear{bottom:calc(var(--bot) + 150px);font-size:13px}#cobroGasolina{top:calc(var(--top) + 102px)}#pantallaSurtidor{width:196px}}`
 if(typeof document!=='undefined'&&document.head)document.head.appendChild(estilo)

 // Indicador en el HUD junto a #estadoAuto: reloj E/F con aguja en autos clásicos y % limpio en modernos.
 let tanqueEl=null,panelEl=null,btnTanquearEl=null,cobroEl=null,surtidorEl=null
 if(typeof document!=='undefined'&&hud){
  tanqueEl=document.createElement('div')
  tanqueEl.id='tanqueHud'
  tanqueEl.hidden=true
  tanqueEl.innerHTML=`
   <span class="analog" aria-label="Combustible">
    <span class="ef ef-e">E</span>
    <svg viewBox="0 0 76 44" aria-hidden="true">
     <path d="M 8 39 A 30 30 0 0 1 68 39" fill="none" stroke="#ffffff33" stroke-width="3.6" stroke-linecap="round"/>
     <path d="M 8 39 A 30 30 0 0 1 16.8 17.8" fill="none" stroke="#ef4444" stroke-width="3.8" stroke-linecap="round"/>
     <line x1="38" y1="6.5" x2="38" y2="12" stroke="#e2e8f0" stroke-width="1.8" stroke-linecap="round"/>
     <line x1="16.8" y1="17.8" x2="20.4" y2="21.4" stroke="#fca5a5" stroke-width="1.5" stroke-linecap="round"/>
     <line x1="59.2" y1="17.8" x2="55.6" y2="21.4" stroke="#cbd5e1" stroke-width="1.5" stroke-linecap="round"/>
     <path d="M33.5 19h7v9h-7zm1.4 1.4v2.8h4.2v-2.8zm5.6 1.4h1.8v4.8a1 1 0 0 0 2 0v-3.7l-1.3-1.3.8-.8 1.8 1.8v4a2 2 0 0 1-4 0v-3.5h-1.1z" fill="#cbd5e1" opacity=".88"/>
     <g class="aguja"><line x1="38" y1="39" x2="38" y2="12" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round"/><circle cx="38" cy="39" r="3.6" fill="#f8fafc"/></g>
    </svg>
    <span class="ef ef-f">F</span>
   </span>
   <span class="digital">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 10a1 1 0 0 1-1-1V5.4l1.3-1.3-1.4-1.4-3.2 3.2V19H5V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4h1a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0v-6l-2.3-2.3 1.4-1.4L22.4 8.6A2 2 0 0 1 23 10v6a3.5 3.5 0 0 1-7 0v-5h-1v8h2v2H3v-2h2V5h8v4a3 3 0 0 0 3 3h2ZM7 7v4h4V7H7Z"/></svg>
    <span class="barra"><i></i></span>
    <span class="pct">100%</span>
   </span>
   <span class="motorOff" hidden>OFF</span>`
  const estadoAuto=hud.querySelector?.('#estadoAuto')
  if(estadoAuto?.parentElement)estadoAuto.insertAdjacentElement('afterend',tanqueEl)
  else hud.appendChild(tanqueEl)

  btnTanquearEl=document.createElement('button')
  btnTanquearEl.id='btnTanquear'
  btnTanquearEl.type='button'
  btnTanquearEl.hidden=true
  btnTanquearEl.onclick=()=>{abrirCercana()}
  hud.appendChild(btnTanquearEl)

  surtidorEl=document.createElement('div')
  surtidorEl.id='pantallaSurtidor'
  surtidorEl.hidden=true
  hud.appendChild(surtidorEl)

  cobroEl=document.createElement('div')
  cobroEl.id='cobroGasolina'
  cobroEl.hidden=true
  cobroEl.addEventListener('pointerdown',e=>e.stopPropagation())
  cobroEl.addEventListener('click',e=>e.stopPropagation())
  hud.appendChild(cobroEl)

  panelEl=document.createElement('div')
  panelEl.id='gasolineraPanel'
  panelEl.hidden=true
  panelEl.addEventListener('pointerdown',e=>e.stopPropagation())
  panelEl.addEventListener('click',e=>e.stopPropagation())
  hud.appendChild(panelEl)
 }

 // Isleros 3D en cada gasolinera usando el sistema existente de personajes.js.
 const isleros=gente?GASOLINERAS.map(d=>{
  const est=gente.crear({
   ...d,x:d.isleroX,z:d.isleroZ,modelo:0,color:COLOR_BOMBA,etiqueta:tr('Tanquear vehículo'),
   activo(){return !this.ocultoPorServicio},
   alHablar(){abrir(this)}
  })
  return Object.assign(est,{marcaEstacion:d.marca,bombaX:d.x,bombaZ:d.z,ux:d.ux,uz:d.uz,mediaL:d.mediaL,mediaW:d.mediaW,ocultoPorServicio:false})
 }):[]

 let estacionActual=null
 let llenando=null
 let regresando=null // {estacion, q, tiempo}
 let deuda=null
 let avisoBajo=false,avisoVacio=false

 const panelObj={
  get q(){return estacionActual},
  e:cerrar,
  raton:true,
  enAuto:true,
  alcance:22,
  cerrar(){if(panelEl)panelEl.hidden=true;estacionActual=null}
 }

 const radioBomba=c=>DISTANCIA_BOMBA+(c?.bus||c?.tm?1.6:0)

 // Distancia desde (x,z) al punto más cercano de la fila completa de surtidores de la estación.
 function distanciaAIsla(est,x,z){
  const bx=est.bombaX??est.x,bz=est.bombaZ??est.z
  const dx=x-bx,dz=z-bz
  const ux=est.ux??1,uz=est.uz??0,ml=est.mediaL??6
  const proy=Math.max(-ml,Math.min(ml,dx*ux+dz*uz))
  const cx=bx+proy*ux,cz=bz+proy*uz
  return Math.hypot(x-cx,z-cz)
 }

 function autoEnBomba(est){
  const c=p.seat||p.ultimoAuto
  if(!c)return null
  const spec=asegurarCombustible(c)
  if(!spec||spec.exento)return null
  if(distanciaAIsla(est,c.x,c.z)>radioBomba(c))return null
  return c
 }

 function abrir(est){
  estacionActual=est
  pintarPanel()
  if(panelEl)panelEl.hidden=false
  if(btnTanquearEl)btnTanquearEl.hidden=true
  gente?.abrir(panelObj)
  liberar?.()
 }
 function cerrar(){
  gente?.soltar(panelObj)
  panelObj.cerrar()
 }

 function alternarMotor(q=p.seat){
  if(!q)return false
  const spec=asegurarCombustible(q)
  if(!spec||spec.exento)return false
  if(!q.motorApagado){
   q.motorApagado=true
   say?.(tr('Motor apagado'))
   if(!panelEl?.hidden)pintarPanel()
   return true
  }
  if(q.sinCombustible||q.combustible<=0){
   ruidos?.arrancar?.(q)
   say?.(tr('Sin gasolina: tanquea primero'))
   return false
  }
  if(q.salud===0){
   ruidos?.arrancar?.(q)
   say?.(tr('El motor está averiado'))
   return false
  }
  q.motorApagado=false
  ruidos?.arrancar?.(q)
  say?.(tr('Motor encendido'))
  if(!panelEl?.hidden)pintarPanel()
  return true
 }

 function moverCaminando(q,tx,tz,dt,vel=1.15){
  const dx=tx-q.x,dz=tz-q.z,dist=Math.hypot(dx,dz)
  if(dist<=.26){q.espera=true;return true}
  q.espera=false
  const ang0=Math.atan2(dx,dz),paso=Math.min(dist,vel*dt)
  for(const delta of [0,.55,-.55,1.05,-1.05,1.55,-1.55]){
   const a=ang0+delta,nx=q.x+Math.sin(a)*paso,nz=q.z+Math.cos(a)*paso
   if(!bloqueo||!bloqueo(nx,nz,.32)){
    q.x=nx;q.z=nz;q.rumbo=a
    return false
   }
  }
  q.espera=true
  return dist<1.4
 }

 function iniciarRetorno(est,qCam){
  if(!qCam)return
  if(regresando?.q&&regresando.q!==qCam){
   despedirGuiado?.(regresando.q)
   if(regresando.estacion)regresando.estacion.ocultoPorServicio=false
  }
  regresando={estacion:est,q:qCam,tiempo:0}
 }

 function iniciarLlenado(c,monto){
  const spec=asegurarCombustible(c)
  if(!spec||spec.exento)return false
  if(!c.motorApagado){
   say?.(tr('Apaga el motor antes de tanquear'))
   return false
  }
  const faltan=Math.max(0,c.tanque-c.combustible)
  if(faltan<.2){
   say?.(tr('El tanque ya está lleno'))
   return false
  }
  const litros=monto==='full'?faltan:Math.min(faltan,monto/PRECIO_LITRO)
  const costo=Math.round(litros*PRECIO_LITRO)
  if(regresando){
   despedirGuiado?.(regresando.q)
   if(regresando.estacion)regresando.estacion.ocultoPorServicio=false
   regresando=null
  }
  let qCam=null
  if(llamarGuiado&&estacionActual){
   estacionActual.ocultoPorServicio=true
   qCam=llamarGuiado({
    x:estacionActual.x,z:estacionActual.z,
    rumbo:Math.atan2(c.x-estacionActual.x,c.z-estacionActual.z),
    suelo:0
   })
   qCam.vel=1.15
  }
  llenando={
   estacion:estacionActual,
   auto:c,
   qCam,
   litrosObjetivo:litros,
   litrosCargados:0,
   costoObjetivo:costo,
   costoActual:0,
   sonoroT:0,
   enTapa:!qCam,
   tiempoCam:0
  }
  // Cerrar la ventana central para dejar visible la animación 3D del islero y mostrar la pantalla del surtidor a la izquierda.
  cerrar()
  pintarSurtidor()
  return true
 }

 const COLOR_MARCA={Terpel:'#dc2626',Primax:'#ea580c',Texaco:'#b91c1c',Petrobras:'#15803d',Biomax:'#0284c7'}
 function pintarSurtidor(){
  if(!surtidorEl)return
  if(!llenando){surtidorEl.hidden=true;return}
  const {estacion,litrosCargados,litrosObjetivo,costoActual,enTapa}=llenando
  const marcaTxt=typeof estacion?.marcaEstacion==='string'?estacion.marcaEstacion:'SURTIDOR'
  const color=COLOR_MARCA[marcaTxt]||'#e11d48'
  const gal=(litrosCargados/3.78541).toFixed(2)
  const prog=Math.min(100,Math.round((litrosCargados/Math.max(.01,litrosObjetivo))*100))
  surtidorEl.style.setProperty('--sur-marca',color)
  surtidorEl.hidden=false
  surtidorEl.innerHTML=`
   <div class="sur-top"><span>${marcaTxt}</span><span>${prog}%</span></div>
   <div class="sur-marco">
    <div class="sur-lcd">
     <div class="sur-fila"><span class="sur-etq">${tr('VALOR A PAGAR')}</span><span class="sur-num">${pesos(Math.round(costoActual))}</span></div>
     <div class="sur-fila"><span class="sur-etq">${tr('GALONES')}</span><span class="sur-num">${gal}</span></div>
     <div class="sur-fila"><span class="sur-etq">${tr('LITROS')}</span><span class="sur-num precio">${litrosCargados.toFixed(1)} L</span></div>
    </div>
    <div class="sur-teclas"><span style="background:#ef4444;color:#fff">CORR</span><span style="background:#facc15">EXTRA</span><span style="background:#22c55e;color:#fff">DIESEL</span></div>
   </div>
   <div class="sur-estado">${enTapa?tr('El islero está llenando el tanque…'):tr('El islero camina hacia la tapa del tanque…')}</div>
   <div class="sur-prog"><i style="width:${prog}%"></i></div>`
 }

 function pintarCobro(){
  if(!cobroEl)return
  if(!deuda){cobroEl.hidden=true;return}
  const gal=(deuda.litros/3.78541).toFixed(2)
  cobroEl.hidden=false
  cobroEl.innerHTML=`<div class="cg-info">
   <span class="cg-titulo">${tr('Tanqueo terminado: {litros} {u} · Total {valor}',{litros:gal,u:'gal',valor:pesos(deuda.monto)})}</span>
   <span class="cg-sub">${tr('Enciende el motor (O) y arranca para escapar (★★)')}</span>
  </div>
  <button type="button">${tr('Pagar {valor}',{valor:pesos(deuda.monto)})}</button>`
  cobroEl.querySelector('button').onclick=pagarDeuda
 }

 function pagarDeuda(){
  if(!deuda)return false
  const monto=deuda.monto
  if(!arsenal.pagar(monto)){
   say?.(tr('No te alcanza la plata ({valor})',{valor:pesos(monto)}))
   return false
  }
  alPagar?.()
  ruidos?.compra?.()
  say?.(tr('Tanqueo pagado ({valor}). ¡Buen viaje!',{valor:pesos(monto)}))
  deuda=null
  pintarCobro()
  if(!panelEl?.hidden)pintarPanel()
  return true
 }

 function pintarPanel(){
  if(!panelEl||!estacionActual)return
  const c=autoEnBomba(estacionActual)
  const spec=c?asegurarCombustible(c):null
  const pct=c?Math.round(porcentajeCombustible(c)??0):0
  const faltan=c?Math.max(0,c.tanque-c.combustible):0
  const costoFull=Math.round(faltan*PRECIO_LITRO)
  const unidad=spec?.electrico?'kWh':'L'
  let cuerpo=''
  if(deuda&&deuda.estacion===estacionActual){
   cuerpo=`<div class="aviso ok">${tr('Tanqueo terminado: {litros} {u} · Total {valor}',{litros:deuda.litros.toFixed(1),u:unidad,valor:pesos(deuda.monto)})}</div>
    <button class="op pagar" data-op="pagar">${tr('Pagar {valor}',{valor:pesos(deuda.monto)})}</button>
    <p style="margin:8px 0 0;font-size:12px;opacity:.75">${tr('Si te vas sin pagar la policía te buscará con 2 estrellas.')}</p>`
  }else if(llenando&&llenando.estacion===estacionActual){
   const prog=Math.min(100,Math.round((llenando.litrosCargados/Math.max(.01,llenando.litrosObjetivo))*100))
   const galones=(llenando.litrosCargados/3.78541).toFixed(2)
   cuerpo=`<div class="aviso ok">${llenando.enTapa?tr('El islero está llenando el tanque…'):tr('El islero camina hacia la tapa del tanque…')}</div>
    <div class="surtidor-lcd">
     <div class="fila-lcd"><span class="etq">${tr('VALOR A PAGAR')}</span><span class="dig valor">${pesos(Math.round(llenando.costoActual))}</span></div>
     <div class="fila-lcd"><span class="etq">${tr('GALONES')}</span><span class="dig">${galones} GAL</span></div>
     <div class="fila-lcd"><span class="etq">${tr('LITROS')}</span><span class="dig">${llenando.litrosCargados.toFixed(1)} ${unidad}</span></div>
     ${llenando.enTapa?'<div class="flujo-gas"></div>':''}
    </div>
    <div class="progreso"><i style="width:${prog}%"></i></div>`
  }else if(!c){
   cuerpo=`<p>${tr('Acerca tu vehículo a los surtidores (menos de {n} m) para tanquear.',{n:DISTANCIA_BOMBA})}</p>`
  }else{
   const botones=MONTOS_TANQUEO.map(m=>`<button class="op" data-monto="${m}" ${!c.motorApagado||faltan<.2?'disabled':''}>${pesos(m)}</button>`).join('')
   cuerpo=`<div class="resumen">
     <span>${tr('Tanque: {actual} / {max} {u} ({pct}%)',{actual:c.combustible.toFixed(1),max:c.tanque,u:unidad,pct})}</span>
     <span>${tr('Motor: {estado}',{estado:c.motorApagado?tr('Apagado'):tr('Encendido')})}</span>
    </div>
    ${!c.motorApagado?`<div class="aviso alerta">${tr('Apaga el motor para que el islero pueda tanquear.')}</div>
     <button class="op motor" data-op="motor">${tr('Apagar motor (O)')}</button>`:`<button class="op motor" data-op="motor">${tr('Encender motor (O)')}</button>`}
    <div class="montos">${botones}
     <button class="op full" data-monto="full" ${!c.motorApagado||faltan<.2?'disabled':''}>${tr('Full')} (${pesos(costoFull)})</button>
    </div>`
  }
  panelEl.innerHTML=`<header><h3>${estacionActual.nombre}</h3><span class="plata">${pesos(arsenal.plata)}</span>
   <button class="salir">${doble(tr('Salir (E)'),tr('Salir')+' '+glifo('B'))}</button></header>${cuerpo}`
  panelEl.querySelector('.salir').onclick=cerrar
  const btnMotor=panelEl.querySelector('[data-op=motor]')
  if(btnMotor)btnMotor.onclick=()=>alternarMotor(c)
  const btnPagar=panelEl.querySelector('[data-op=pagar]')
  if(btnPagar)btnPagar.onclick=pagarDeuda
  for(const b of panelEl.querySelectorAll('[data-monto]')){
   b.onclick=()=>{
    const v=b.dataset.monto
    iniciarLlenado(c,v==='full'?'full':Number(v))
   }
  }
 }

 // Posición exacta junto a la tapa trasera del tanque en el costado del auto más cercano al surtidor.
 function puntoTapa(auto,est){
  const a=auto.a||0
  const rx=Math.cos(a),rz=Math.sin(a) // derecha local del vehículo
  const bx=(est.bombaX??est.x)-auto.x,bz=(est.bombaZ??est.z)-auto.z
  const lado=(bx*rx+bz*rz)>=0?1:-1
  const atras=auto.ride?.15:auto.bus||auto.tm?2.6:1.35 // guardabarros trasero
  const ancho=auto.ride?.85:auto.bus||auto.tm?1.65:1.32
  // En Bogotown el frente apunta a (+sin(a), -cos(a)), así que atrás es (-sin(a), +cos(a)).
  return {
   x:auto.x+rx*lado*ancho-Math.sin(a)*atras,
   z:auto.z+rz*lado*ancho+Math.cos(a)*atras
  }
 }

 function actualizarHud(q){
  if(!tanqueEl)return
  const pct=porcentajeCombustible(q)
  if(pct==null){tanqueEl.hidden=true;return}
  tanqueEl.hidden=false
  const r=Math.round(pct)
  const moderno=esTableroModerno(q)
  tanqueEl.classList.toggle('moderno',moderno)
  const color=r<18?'#ef4444':r<40?'#f59e0b':'#22c55e'
  tanqueEl.style.setProperty('--gas-color',color)
  tanqueEl.classList.toggle('bajo',r>=18&&r<40)
  tanqueEl.classList.toggle('critico',r<18)
  if(moderno){
   const bar=tanqueEl.querySelector('.digital .barra i')
   if(bar)bar.style.width=r+'%'
   const lbl=tanqueEl.querySelector('.digital .pct')
   if(lbl)lbl.textContent=r+'%'
  }else{
   // Aguja analógica de -68° (E / vacío) a +68° (F / lleno).
   const ang=-68+(pct/100)*136
   const aguja=tanqueEl.querySelector('.analog .aguja')
   if(aguja)aguja.style.transform=`rotate(${ang.toFixed(1)}deg)`
  }
  const off=tanqueEl.querySelector('.motorOff')
  if(off)off.hidden=!q.motorApagado
 }

 function hayTrancon(q){
  if(!q||!autos)return false
  let cerca=0
  for(const o of autos){
   if(!o||o===q||!o.obj?.visible)continue
   const dx=o.x-q.x,dz=o.z-q.z
   if(dx*dx+dz*dz<18*18&&Math.abs(o.marcha||0)<2.5){
    cerca++
    if(cerca>=2)return true
   }
  }
  return false
 }

 function despejarIslero(est){
  if(!est||est.despejado)return
  est.despejado=true
  // La posición (isleroX, isleroZ) ya viene despejada según la geometría 3D real.
  // Solo reubicar en espiral si un poste o mobiliario callejero cae encima del punto.
  if(!bloqueo?.(est.x,est.z,.42,null,true,0))return
  for(const rad of [.8,1.5,2.2]){
   for(let i=0;i<8;i++){
    const ang=i*Math.PI/4
    const nx=est.x+Math.cos(ang)*rad,nz=est.z+Math.sin(ang)*rad
    if(!bloqueo?.(nx,nz,.42,null,true,0)){
     est.x=nx;est.z=nz
     if(est.g){est.g.position.x=nx;est.g.position.z=nz}
     return
    }
   }
  }
 }

 function estacionCercana(){
  const maxD=radioBomba(p.seat)
  for(const q of isleros){
   const d=distanciaAIsla(q,p.x,p.z)
   if(d<55&&!q.despejado)despejarIslero(q)
   if(d<maxD)return q
  }
  return null
 }

 function abrirCercana(){
  if(deuda){pagarDeuda();return true}
  if(panelEl&&!panelEl.hidden){cerrar();return true}
  const est=estacionCercana()
  if(!est)return false
  abrir(est)
  return true
 }

 function actualizar(dt,gas){
  const q=p.seat
  // 1. Consumo de combustible mientras se maneja
  if(q){
   const spec=asegurarCombustible(q)
   if(spec&&!spec.exento){
    const antes=q.combustible
    consumirCombustible(q,dt,p.v,gas,hayTrancon(q))
    const pct=porcentajeCombustible(q)
    if(pct<18&&!avisoBajo&&pct>0){avisoBajo=true;say?.(tr('Combustible bajo · busca una gasolinera'))}
    if(pct>=22)avisoBajo=false
    if(antes>0&&q.combustible<=0&&!avisoVacio){avisoVacio=true;say?.(tr('¡Sin gasolina! El motor se apagó'))}
    if(q.combustible>0)avisoVacio=false
   }
  }else{avisoBajo=avisoVacio=false}
  actualizarHud(q)

  // 2. Botón contextual visible al detenerse en una gasolinera dentro del vehículo
  if(btnTanquearEl){
   const est=!deuda&&!llenando&&q&&!especificacionCombustible(q)?.exento&&Math.abs(p.v||0)<2.2&&panelEl?.hidden?estacionCercana():null
   if(est){
    btnTanquearEl.hidden=false
    const html=`<kbd>U</kbd> <span>${tr('Tanquear')} · ${est.nombre}</span>`
    if(btnTanquearEl.dataset.lbl!==html){btnTanquearEl.dataset.lbl=html;btnTanquearEl.innerHTML=html}
   }else btnTanquearEl.hidden=true
  }

  // 3. Caminata real del islero (moviendo pies y rodeando muros) hacia la tapa trasera y llenado pausado
  if(llenando){
   const {estacion,auto,qCam}=llenando
   if(qCam){
    llenando.tiempoCam+=dt
    const tapa=puntoTapa(auto,estacion)
    const llego=moverCaminando(qCam,tapa.x,tapa.z,dt,1.15)
    if(llego||llenando.tiempoCam>5.5){
     llenando.enTapa=true
     qCam.espera=true
     qCam.rumbo=Math.atan2(auto.x-qCam.x,auto.z-qCam.z)
    }
   }else llenando.enTapa=true

   if(llenando.enTapa){
    // Llenado más pausado (~4.5 s en cargas pequeñas, ~9.5 s en tanque lleno).
    const tasa=Math.max(2.1,llenando.litrosObjetivo/9.5)
    const paso=Math.min(llenando.litrosObjetivo-llenando.litrosCargados,tasa*dt)
    llenando.litrosCargados+=paso
    auto.combustible=Math.min(auto.tanque,auto.combustible+paso)
    auto.sinCombustible=false
    const progreso=llenando.litrosCargados/Math.max(.01,llenando.litrosObjetivo)
    llenando.costoActual=progreso*llenando.costoObjetivo
    llenando.sonoroT-=dt
    if(llenando.sonoroT<=0){ruidos?.repostar?.(false,progreso);llenando.sonoroT=.26}
   }
   pintarSurtidor()
   if(llenando.litrosCargados>=llenando.litrosObjetivo-.01){
    ruidos?.repostar?.(true)
    deuda={estacion,auto,monto:llenando.costoObjetivo,litros:llenando.litrosObjetivo}
    const cam=llenando.qCam
    llenando=null
    pintarSurtidor()
    iniciarRetorno(estacion,cam)
    // Mostrar barra flotante de cobro para que el jugador pueda pagar o arrancar y escaparse.
    cerrar()
    pintarCobro()
   }
  }

  // 3b. Regreso caminando del islero a su puesto en la estación
  if(regresando){
   regresando.tiempo+=dt
   const {estacion,q:qCam}=regresando
   const llego=moverCaminando(qCam,estacion.x,estacion.z,dt,1.15)
   if(llego||regresando.tiempo>9){
    despedirGuiado?.(qCam)
    estacion.ocultoPorServicio=false
    regresando=null
   }
  }

  // 4. Control de fuga sin pagar: si se aleja con deuda pendiente, suben 2 estrellas de policía.
  if(deuda){
   const d=distanciaAIsla(deuda.estacion,p.x,p.z)
   if(d>DISTANCIA_FUGA){
    deuda=null
    pintarCobro()
    if(!panelEl?.hidden)cerrar()
    ley?.crimen?.('fugaGasolina')
   }
  }
 }

 return {
  actualizar,
  alternarMotor,
  abrirCercana,
  estacionCercana,
  enDeuda:()=>!!deuda,
  mini(map,pos,scale,puntoMini){
   for(const q of isleros){
    const bx=q.bombaX??q.x,bz=q.bombaZ??q.z
    const d=Math.hypot(bx-pos.x,bz-pos.z)
    if(d>=750)continue
    const dx=(bx-pos.x)*scale,dz=(bz-pos.z)*scale,r=Math.hypot(dx,dz)
    if(r>=185){if(puntoMini)puntoMini(map,pos,bx,bz,scale,'#f59e0b');continue}
    map.save();map.setTransform(1,0,0,1,0,0);map.translate(220+dx,220+dz)
    map.beginPath();map.arc(0,0,16,0,Math.PI*2);map.fillStyle='#f59e0b';map.fill()
    map.lineWidth=4;map.strokeStyle='#1c282b';map.stroke()
    map.fillStyle='#14181c';map.fillRect(-7,-8,10.5,16)
    map.fillStyle='#fef3c7';map.fillRect(-5,-6,6.5,4.8)
    map.strokeStyle='#14181c';map.lineWidth=2.4;map.beginPath()
    map.moveTo(3.5,-3.5);map.lineTo(7,-1.5);map.lineTo(7,4.5);map.arc(5.2,4.5,1.8,0,Math.PI)
    map.stroke()
    map.restore()
   }
  },
  puntos:()=>isleros.map(q=>({x:q.bombaX??q.x,z:q.bombaZ??q.z,nombre:q.nombre,color:'#f59e0b',icono:'gasolina'}))
 }
}
