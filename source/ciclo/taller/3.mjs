const frentesP52Calle100=Symbol('torres y acceso de Calle 100 p52')
// Calle 100 · rampa desde la Séptima. Lectura del panorama de febrero de 2025.
const SECTOR = '5_-4'
const CERRAMIENTO = 1500336689
const SECTOR_TORRE = '5_-3'
const ITAU = 459217760
const torreDeLaEsquina = Symbol('torre de la esquina')
const muroEnObra = Symbol('cerramiento en obra')
const estratos = [0x5d5e64, 0x848d9b, 0xbfc3c6, 0x5b6367, 0xa5a293, 0x526078, 0xc7c5bd, 0x8c846e, 0x465348]

const terrazasOccidenteOnceB100=Symbol('oficinas escalonadas de la Once B')
const prediosCarreraOnceB100=Symbol('casa y bodega de la carrera 11B')
const casasPredioOnce100=Symbol('casas del predio cercado de la Once')
const celosíaP36Calle100=Symbol('predio de celosía de la rampa')
const torreBlancaPuenteP40=Symbol('bloque blanco junto al puente')
const frentesPuenteP41=Symbol('oficinas frente al paso elevado')
const hotelAndesPlaza=Symbol('Hotel Andes Plaza')
const frentesP48=Symbol('hotel y residencial de la esquina')
const frentesRestauranteP46=Symbol('frentes del puente oeste')
const piezasCasaSpotifyP44=Symbol('Casa Spotify y pabellón cercano')
const ladrilloParquePuenteP43=Symbol('ladrillo vecino a Andes Plaza')
const frentesP38Calle100=Symbol('frentes de ladrillo del paso elevado')
const torresVecinasPuenteP37=Symbol('torres contiguas al paso elevado')
const mansardaP36Calle100=Symbol('bloque salmón junto a FD-100')
const torreSurP35Calle100=Symbol('torre gris al sur de la rampa')
const torreOscuraP35Calle100=Symbol('torre oscura de la rampa')
const residenciasP33Calle100=Symbol('residencias blancas del punto 33')
const frenteCaracasP34=Symbol('frentes del punto 34 de la Calle 100')
const oficinasClarasP32=Symbol('oficinas blancas frente a obra')
const edificioPignon100=Symbol('oficinas de piñón')
const casasNorteCruce100=Symbol('casas al norte del cruce')
const bloquesFrenteClub100=Symbol('residencias al sur de la 100')
const paradaClub100=Symbol('parada del Club')
const idsFrenteClub100=new Set([1798400491,1869489444,992640571,1897231491,1510253688,2107749706,1941613292,1524570014])
const torreEquidad100=Symbol('torre Equidad Seguros')
const edificioCiti100=Symbol('Edificio Citibank de la Carrera 9A')
const cuerpoBajoInstitucional100=Symbol('cuerpo bajo de la institución')
const frentesCarreraOctava=Symbol('frentes visibles desde la carrera octava')
const prediosCarreraOctava=new Map([['4_-4',1472725587],['4_-3',1984162820]])
const edificiosTalud=Symbol('edificios del talud')
const volumenesTrasTalud=Symbol('torres blancas tras oficinas')
const taludEnSector=new Map([['5_-3',775500003],['4_-3',506234768]])

export function preparar(t,d,n) {
  if(t.id==='0_-4'&&n){
    const torre=d[1].find(([id])=>id===1495515065)
    const hotel=d[1].find(([id])=>id===113068143)
    const azul=d[1].find(([id])=>id===1188137318)
    const parque=d[1].filter(([id])=>id===115597333||id===463707284)
    const piezas=d[1].filter(([id])=>id===786393516||id===639737388)
    const oscuro=d[1].find(([id])=>id===217140976)
    if(torre||hotel||azul||oscuro||parque.length||piezas.length){
      const local=d.slice()
      local[1]=d[1].filter(predio=>predio!==torre&&predio!==hotel&&predio!==azul&&predio!==oscuro&&!parque.includes(predio)&&!piezas.includes(predio))
      local[piezasCasaSpotifyP44]=piezas
      local[frentesRestauranteP46]=oscuro?[oscuro]:[]
      local[ladrilloParquePuenteP43]=parque
      local[torreBlancaPuenteP40]=torre
      local[hotelAndesPlaza]=hotel
      local[frentesPuenteP41]=azul?[azul]:[]
      return local
    }
  }
  if(t.id==='-1_-4'&&n){
    const conjunto=d[1].filter(([id])=>id===1111087991)
    if(conjunto.length){
      const local=d.slice()
      local[1]=d[1].filter(p=>!conjunto.includes(p))
      local[frentesRestauranteP46]=conjunto
      return local
    }
  }
  if(n&&(t.id==='-3_-3'||t.id==='-3_-2'||t.id==='-4_-3')){
    const ids=t.id==='-3_-3'?[1939874362,1469045635,2018117341,1245347051,945887573,1474568520,390756467,1119698910]:t.id==='-4_-3'?[2109711251,1916834790,580948235,1744534115]:[1508906236,2077223807,1815480184,1820453132,484479357,1418607634,1787609395]
    const frentes=d[1].filter(p=>ids.includes(p[0]))
    if(frentes.length||t.id==='-3_-2'&&d[1].some(([id])=>id===707203540)){
      const local=d.slice()
      local[1]=d[1].filter(p=>!ids.includes(p[0])).map(p=>p[0]===707203540?[p[0],8,...p.slice(2)]:p)
      if(t.id==='-3_-2'&&d[3]&&frentes.some(([id])=>id===1787609395))
        local[3]=[...d[3],[-837.3,-702.6,5.7,6,16],[-850.2,-700.2,5.8,6,16],[-861.8,-698.2,5.4,6,16]]
      if(t.id==='-4_-3'&&d[3]&&!d[3].some(([x,z,,tipo])=>tipo===6&&Math.hypot(x+1081.4,z+736.7)<14))
        local[3]=[...d[3],[-1081.4,-736.7,12.14,6,16]]
      local[frentesP52Calle100]=frentes
      return local
    }
  }
  if(n&&t.id==='-5_-3'){
    const obra=d[1].find(([id])=>id===1811876986)
    if(obra){
      const local=d.slice()
      local[1]=d[1].filter(p=>p!==obra)
      local[frentesP52Calle100]=[obra]
      return local
    }
  }
  if(n&&t.id==='-4_-2'){
    const local=d.slice()
    local[3]=d[3].map(p=>{
      const [x,z,h,tipo]=p
      if((x===-1017.5&&z===-681.6)||(x===-997.4&&z===-680.5))return [x,z,h,8]
      if(tipo===7&&x>-1035&&x<-1007&&z>-753&&z<-739)return [x,z,h+2.0,...p.slice(3)]
      return p
    })
    d=local
    const conjunto=d[1].filter(([id])=>[1528135311,1072914179,1469442440,1282777718].includes(id))
    if(conjunto.length){
      const local=d.slice()
      local[frentesP52Calle100]=conjunto
      return local
    }
  }
  if(t.id==='-2_-3'&&n){
    const ids=new Set([1760127597,698318066,558997761,926308632,2074392169,737731365,163994095,46843535,
      1259934904,465699662,574770052,164821267,1946912429,2081973179,1771906260,289907847])
    const frentes=d[1].filter(([id])=>ids.has(id))
    if(frentes.length){
      const local=d.slice()
      local[1]=d[1].filter(([id])=>!ids.has(id))
      local[frentesP52Calle100]=frentes
      if(d[6])local[6]=d[6].filter(([x,z,,,,nombre])=>
        !(nombre==='Epson'&&[-4442,-444.2].includes(x)&&[-9042,-904.2].includes(z))&&
        !(nombre==='Dunkin'&&[-4556,-455.6].includes(x)&&[-9006,-900.6].includes(z)))
      if(local[6]&&frentes.some(([id])=>id===289907847))
        local[6]=local[6].filter(([x,z,,,,nombre])=>!(nombre==='Drogueria Alemana'&&
          ((x===-6372&&z===-8449)||(x===-637.2&&z===-844.9))))
      if(local[6]&&frentes.some(([id])=>id===465699662))
        local[6]=local[6].filter(([x,z,,,,nombre])=>!(nombre==='Colsubsidio Calle 100'&&
          ([-5605,-560.5,-5706,-570.6].includes(x)&&[-8701,-870.1,-8640,-864.0].includes(z))))
      if(d[3]&&frentes.some(([id])=>id===574770052)){
        const cerca=([x,z])=>Math.hypot(x+605.2,z+851.4)<2.8
        local[3]=[...d[3].filter(p=>!cerca(p)),[-605.2,-851.4,13.8,7,15]]
      }
      return local
    }
  }
  if(t.id==='-1_-3'&&n){
    const altas=d[1].filter(([id])=>id===292909063||id===1349909417||id===1482072160||id===265130075||id===875741874)
    const esquina=d[1].filter(([id])=>id===701307767||id===1914031669)
    const frentes=d[1].filter(([id])=>id===579952493||id===651070021||id===221857644||id===765847921||id===230127873||id===1570215338||id===1072207691||id===496978461||id===624952126||id===446002064||id===1896084735)
    if(frentes.length||esquina.length||altas.length){
      const local=d.slice()
      local[1]=d[1].filter(p=>!frentes.includes(p)&&!esquina.includes(p)&&!altas.includes(p))
      local[frentesP52Calle100]=altas
      local[frentesP48]=esquina
      local[frentesRestauranteP46]=frentes
      if(esquina.some(([id])=>id===701307767))local[6]=d[6].filter(p=>p[5]!=='Hotel Beldevere')
      if(frentes.some(([id])=>id===496978461))local[6]=(local[6]??d[6]).filter(p=>p[5]!=='Panamericana Express')
      if(d[6]&&altas.some(([id])=>id===265130075))
        local[6]=(local[6]??d[6]).filter(([x,z,,,,nombre])=>!(nombre==='Óptica Dr. Méndez'&&((x===-373.9&&z===-933.6)||(x===-3739&&z===-9336))))
      return local
    }
  }
  if(t.id==='0_-3'&&n){
    const frentes=d[1].filter(([id])=>id===659446277||id===942766622||id===481758467)
    if(frentes.length){
      const local=d.slice()
      local[1]=d[1].filter(predio=>!frentes.includes(predio))
      local[frentesPuenteP41]=frentes
      local[3]=d[3].filter(([x,z])=>!((x===32.7&&z===-1000.6)||(x===327&&z===-10006)))
      return local
    }
  }
  if(t.id==='1_-4'&&n){
    const terraza=d[1].find(([id])=>id===1227541908)
    const residencias=d[1].filter(([id])=>id===1972907806||id===1432526940)
    const ladrillo=d[1].filter(([id])=>id===47867083||id===1256356936)
    const torre=d[1].find(([id])=>id===217298778)
    const celosía=d[1].find(([id])=>id===1194395547)
    const hotelVecino=d[1].find(([id])=>id===147564116)
    const ladrilloPuente=d[1].find(([id])=>id===804638872)
    if(terraza||residencias.length||ladrillo.length||torre||celosía||hotelVecino||ladrilloPuente){
      const local=d.slice()
      local[1]=d[1].filter(p=>p!==terraza&&!ladrillo.includes(p)&&p!==torre&&p!==celosía&&p!==hotelVecino&&p!==ladrilloPuente&&!residencias.includes(p))
      local[celosíaP36Calle100]=celosía
      local[frentesP38Calle100]=ladrilloPuente
      local[torresVecinasPuenteP37]=hotelVecino
      local[3]=[...d[3].filter(([x,z])=>Math.hypot(x-231.2,z+1039.6)>2.01),[231.2,-1039.6,12.4,7,13]]
      if(ladrillo.length)local[frenteCaracasP34]=ladrillo
      if(torre)local[torreOscuraP35Calle100]=torre
      if(ladrilloPuente){
        const x=151.03,z=-1032.24
        local[3]=[...local[3].filter(([a,b])=>Math.min(Math.hypot(a-x,b-z),Math.hypot(a/10-x,b/10-z))>2.1),[x,z,9.23,7,13]]
      }
      if(terraza)local[terrazasOccidenteOnceB100]=[terraza]
      local[residenciasP33Calle100]=residencias
      return local
    }
  }
  if(t.id==='1_-3'&&n){
    const torre=d[1].filter(([id])=>id===2131151131||id===1840495738||id===1865159827)
    const local=d.slice()
    local[torreSurP35Calle100]=d[1].find(([id])=>id===750345529)
    local[mansardaP36Calle100]=d[1].find(([id])=>id===1519194379)
    local[torresVecinasPuenteP37]=d[1].find(([id])=>id===742163636)
    local[frentesP38Calle100]=d[1].find(([id])=>id===580136827)
    const elegidos=new Set([...torre,local[frentesP38Calle100],local[torresVecinasPuenteP37],
      local[torreSurP35Calle100],local[mansardaP36Calle100]].filter(Boolean))
    if(elegidos.size){
      local[1]=d[1].filter(p=>!elegidos.has(p))
      local[3]=d[3].filter(([x,z])=>!(x>246&&x<289&&z>-1005&&z<-999)||Math.abs(x-282)<.8)
      local[frenteCaracasP34]=torre
      return local
    }
  }
  if(t.id==='2_-3'&&n){
    const predios=d[1].filter(([id])=>id===376636627||id===1263346362||id===719549201)
    if(predios.length){
      const local=d.slice()
      local[oficinasClarasP32]=d[1].filter(([id])=>id===579662812||id===1870667391)
      local[1]=d[1].filter(p=>!predios.includes(p)&&!local[oficinasClarasP32].includes(p))
      local[edificioPignon100]=predios
      return local
    }
  }
  if(t.id==='2_-4'&&n){
    const casa=d[1].find(([id])=>id===1666242611)
    if(casa){
      const local=d.slice()
      local[casasPredioOnce100]=casa
      const idsOnceB=new Set([1344099974,1425817855])
      local[prediosCarreraOnceB100]=d[1].filter(([id])=>idsOnceB.has(id))
      local[terrazasOccidenteOnceB100]=d[1].filter(([id])=>id===1328129150||id===1527229093)
      local[1]=d[1].filter(predio=>predio!==casa&&!local[terrazasOccidenteOnceB100].includes(predio)&&!idsOnceB.has(predio[0]))
      local[3]=[...d[3],[611.2,-1061,13.8,7,13],[615.8,-1058.3,15,7,14],
        [620.1,-1060,12.5,7,13],[624.4,-1063,15.8,7,14],[610,-1068,11.5,7,13],
        [594.2,-1057.1,13.2,7,14],[580.0,-1057.2,11.3,7,13],[548.2,-1065.7,14.2,7,14],[464.8,-1045.3,10.8,3,1],[412.8,-1044.8,10.3,3,1],[429.02,-1039.87,8.3,3,1],[438.61,-1044.92,9.2,3,1]]
      return local
    }
  }
  if(t.id==='3_-4'&&n){
    const local=d.slice()
    const reemplazar=([tipo,x,z])=>tipo===2&&x===803.1&&z===-1029.1
    if(d[5].some(reemplazar)){
      local[5]=d[5].filter(nodo=>!reemplazar(nodo))
      local[paradaClub100]=true
    }
    local[3]=[...d[3],
      [665.6,-1054.3,16.2,7,13],[670.8,-1048.4,16.9,7,14],[674.3,-1058.7,13.5,7,13],
      [679.8,-1048.8,14.2,7,13],[685.7,-1054.2,17.5,7,14],[691.4,-1047.2,14.1,7,13],
      [700.9,-1050.6,18.2,7,14],[695.5,-1052.9,11.8,7,13],[706.6,-1049.3,15.0,7,14],[718.6,-1053.5,13.1,7,14],
      [728.5,-1055.7,14.3,7,14],[741.0,-1048.7,12.4,7,14],[749.7,-1056.2,13.0,7,14],
      [760.1,-1050.9,12.2,7,13],[769.5,-1055,12,7,13],[778,-1047.4,10,3,4],[789,-1052,13.2,7,14],
      [797,-1057,11,4,1],[803.5,-1049.9,13.4,7,13],[813,-1051.5,10,3,4],
      [823.5,-1058,13,7,14],[833.4,-1048,12,4,2]]
    local[1]=d[1].map(predio=>predio[0]===1148095027?
      [predio[0],Math.min(3,predio[1]),...predio.slice(2)]:predio)
    const idsCasas=new Set([1583343500,487763439])
    local[casasNorteCruce100]=local[1].filter(([id])=>idsCasas.has(id))
    local[1]=local[1].filter(([id])=>!idsCasas.has(id))
    return local
  }
  if(t.id==='3_-3'&&n){
    const citi=d[1].find(([id])=>id===1240976829)
    const equidad=d[1].find(([id])=>id===1515339189)
    const residencias=d[1].filter(([id])=>idsFrenteClub100.has(id))
    if(citi||equidad||residencias.length){
      const local=d.slice()
      local[edificioCiti100]=citi
      local[torreEquidad100]=equidad
      local[bloquesFrenteClub100]=residencias
      local[1]=d[1].filter(p=>p!==citi&&p!==equidad&&!idsFrenteClub100.has(p[0]))
      return local
    }
  }
  const idBuscado=t.id===SECTOR?CERRAMIENTO:t.id===SECTOR_TORRE?ITAU:null
  const secundario=n?taludEnSector.get(t.id):null
  const principal=d[1].find(([id])=>id===idBuscado)
  const adicional=d[1].find(([id])=>id===secundario)
  const frente=n&&d[1].find(([id])=>id===prediosCarreraOctava.get(t.id))
  const cuerpoBajo=n&&t.id==='4_-4'&&d[1].find(([id])=>id===2052984006)
  if(!principal&&!adicional&&!frente&&!cuerpoBajo)return d
  // Sólo se sustituye la malla de render. Los polígonos físicos quedan en el sector.
  const local=d.slice()
  local[1]=d[1].filter(p=>p!==principal&&p!==adicional&&p!==frente&&p!==cuerpoBajo)
  if(principal)local[idBuscado===ITAU?torreDeLaEsquina:muroEnObra]=principal[3]
  if(adicional)local[edificiosTalud]=adicional
  if(frente)local[frentesCarreraOctava]=frente
  if(cuerpoBajo)local[cuerpoBajoInstitucional100]=cuerpoBajo
  if(t.id==='4_-3'&&n){
    // El frente inmediato del WTC no confirma esa sucursal en este acceso.
    local[6]=d[6]?.filter(([x,z,,,tipo,nombre])=>nombre!=='Banco Caja Social'||x!==933.9||z!==-975)

    const residenciales=new Set([1209414017,1503164211])
    local[volumenesTrasTalud]=local[1].filter(([id])=>residenciales.has(id))
    local[1]=local[1].filter(([id])=>!residenciales.has(id))
  }
  return local
}

function cara(b, m, color, a, c, e, f) {
  b.face(m, [a, c, e, f], color)
}

function borde(b, p, color, a, c, bajo, alto, fondo, frente) {
  cara(b, 'solid', color, p(a,bajo,frente), p(a,alto,frente), p(c,alto,frente), p(c,bajo,frente))
  cara(b, 'solid', color, p(a,alto,frente), p(a,alto,fondo), p(c,alto,fondo), p(c,alto,frente))
  cara(b, 'solid', color, p(a,bajo,fondo), p(a,alto,fondo), p(a,alto,frente), p(a,bajo,frente))
  cara(b, 'solid', color, p(c,bajo,frente), p(c,alto,frente), p(c,alto,fondo), p(c,bajo,fondo))
}

function papeles(b, p, indice, inicio, ancho, nivel) {
  let semilla = Math.imul(indice + 13, 0x9e3779b1) >>> 0
  const azar = () => {
    semilla = (Math.imul(1664525, semilla) + 1013904223) >>> 0
    return semilla / 4294967296
  }
  const tanteos = nivel === 2 ? 57 : 31
  for (let k = 0; k < tanteos; k++) {
    const s = inicio + .10 + azar() * (ancho - .54)
    const e = Math.min(inicio + ancho - .08, s + .17 + azar() * .69)
    const y = .26 + azar() * 1.72
    const h = Math.min(2.27, y + .13 + azar() * .58)
    const d = .014 + k * .0014
    const giro = (azar() - .5) * .16
    const color = estratos[Math.floor(azar() * estratos.length)]
    b.face('solid', [p(s,y,d),p(s+giro,h-.035,d),p(e-.04,h,d),p(e,y+.04,d)], color)
    if (nivel === 2 && k % 7 === 0) {
      b.face('solid', [p(s,y,d+.004),p(s+giro,h-.035,d+.004),p(s+.09,h-.025,d+.004)], 0xd1d0c8)
    }
  }
}

function floraVallado(b,p,s,escala,indice,n){
  const punto=([x,y],d)=>p(s+x*escala,.37+y*escala,d)
  const forma=(poligono,tono,d)=>{
    const area=poligono.reduce((a,[x,y],i)=>{
      const [X,Y]=poligono[(i+1)%poligono.length]
      return a+x*Y-X*y
    },0)
    const puntos=poligono.map(v=>punto(v,d))
    b.face('solid',area>0?puntos.reverse():puntos,tono)
  }
  const trazo=(a,c,w,tono,d)=>{
    const dx=c[0]-a[0],dy=c[1]-a[1],L=Math.hypot(dx,dy)
    const nx=-dy*w/L,ny=dx*w/L
    forma([[a[0]-nx,a[1]-ny],[c[0]-nx,c[1]-ny],[c[0]+nx,c[1]+ny],[a[0]+nx,a[1]+ny]],tono,d)
  }
  const reflejo=indice%2?1:-1
  const ramas=[
    [[0,0],[-.07,.47]], [[-.07,.47],[.04,.95]], [[.04,.95],[.13,1.20]],
    [[-.03,.26],[-.43,.61]], [[-.07,.47],[.39,.72]], [[.04,.95],[-.29,1.08]],
  ]
  for(const [a,c] of ramas)
    trazo([a[0]*reflejo,a[1]],[c[0]*reflejo,c[1]],.025,0x384638,.122)
  const verdes=[0x6d7d50,0x8a9060,0x485c49,0x81916d]
  for(const [i,[x,y,dx,dy]] of [
    [-.19,.46,-.35,-.01], [-.26,.52,-.16,.25], [.19,.62,.35,.06],
    [.28,.68,.11,.28], [-.04,.80,-.31,.13], [.08,1.02,.30,.17],
  ].entries()){
    const a=[x*reflejo,y],e=[(x+dx)*reflejo,y+dy]
    const b0=[(x+dx*.44-dy*.38)*reflejo,y+dy*.44+dx*.38]
    const b1=[(x+dx*.54+dy*.38)*reflejo,y+dy*.54-dx*.38]
    forma([a,b0,e,b1],verdes[(i+indice)%verdes.length],.128)
    if(n===2)trazo(a,e,.008,0xb2b28c,.132)
  }
  const flores=indice%2
    ?[[.13,1.20,0xb7588d],[-.29,1.08,0xbf7da9],[-.43,.61,0xc9a3a4]]
    :[[.13,1.20,0xc48456],[-.29,1.08,0xc5814d],[-.43,.61,0xcba071]]
  for(const [x,y,tono] of flores){
    const centro=[x*reflejo,y], petalos=n===2?6:4
    for(let k=0;k<petalos;k++){
      const a=k*2*Math.PI/petalos,u=Math.cos(a),v=Math.sin(a)
      const p=(r,l)=>[centro[0]+u*r-v*l,centro[1]+v*r+u*l]
      forma([p(.02,0),p(.104,.059),p(.196,0),p(.104,-.059)],tono,.129)
    }
    forma([[centro[0]-.039,y],[centro[0],y+.039],[centro[0]+.039,y],[centro[0],y-.039]],0x735e47,.137)
  }
}

function paneles(b, anillo, n) {
  for (let i = 0; i < anillo.length; i++) {
    const [x, z] = anillo[i]
    const [X, Z] = anillo[(i + 1) % anillo.length]
    const L = Math.hypot(X - x, Z - z)
    const u = (X - x) / L
    const v = (Z - z) / L
    const p = (s, y, d) => [x + u*s + v*d, y, z + v*s - u*d]
    const lienzo = Math.max(1, Math.round(L / 2.85))
    const paso = L / lienzo
    cara(b, 'cement', 0x6d706b, p(0,.08,0), p(0,2.43,0), p(L,2.43,0), p(L,.08,0))
    borde(b, p, 0xb4b3a9, 0, L, .11, .21, 0, .058)
    borde(b, p, 0xa7a8a1, 0, L, 2.31, 2.48, -.015, .067)
    borde(b, p, 0x243951, 0, L, 2.49, 2.56, -.022, .074)
    for (let j = 0; j < lienzo; j++) {
      const a = j * paso
      borde(b, p, 0xaaa99d, a, a + .081, .12, 2.42, 0, .078)
      if(n&&(i===1||i===2)){
        const vegetal=i===2?j!==1:j%4===0||j===lienzo-1
        if(vegetal){
          cara(b,'solid',j%2?0xc1ba9d:0xc8c5ad,p(a+.10,.25,.026),p(a+.10,2.27,.026),
            p(a+paso-.065,2.27,.026),p(a+paso-.065,.25,.026))
          floraVallado(b,p,a+paso*.52,Math.min(1.31,paso*.54),j,n)
        }else papeles(b,p,j,a,paso,n)
      }
    }
  }
}

const trazosObra=[
  [[-.87,.54],[-.64,.91],[-.49,1.42],[-.19,1.54],[.07,1.32],[.23,.86],[.61,.79],[.87,1.02]],
  [[-.91,1.28],[-.43,.53],[-.18,1.11],[.04,1.30],[.36,.55],[.71,.73],[.90,1.31]],
  [[-.90,.63],[-.58,1.15],[-.10,1.47],[.33,1.30],[.50,1.02],[.27,.67],[-.17,.66],[-.25,.91],[.52,1.11],[.87,1.42]],
  [[-.87,1.16],[-.55,1.51],[-.18,1.51],[.16,1.15],[.07,.74],[.36,.56],[.62,.74],[.85,1.20]]
]

function graficaObra(b,p,s,tinte,fase){
  const escala=.88+.045*(fase%3)
  const signo=fase%2?-1:1
  const curva=trazosObra[fase%trazosObra.length].map(([x,y])=>[signo*escala*x,y+.04*(fase%3)])
  const marca=(ancho,color,d)=>{
    for(let j=1;j<curva.length;j++){
      const [x,y]=curva[j-1],[X,Y]=curva[j]
      const l=Math.hypot(X-x,Y-y),u=(Y-y)*ancho/l,v=(x-X)*ancho/l
      cara(b,'solid',color,p(s+x-u,y-v,d),p(s+x+u,y+v,d),
        p(s+X+u,Y+v,d),p(s+X-u,Y-v,d))
    }
  }
  marca(.091,0x4c4a49,.142)
  marca(.060,tinte,.146)
}

const letrasValla100={
  A:[2,5,7,5,5],C:[7,4,4,4,7],D:[6,5,5,5,6],E:[7,4,6,4,7],F:[7,4,6,4,4],
  H:[5,5,7,5,5],I:[7,2,2,2,7],L:[4,4,4,4,7],O:[7,5,5,5,7],P:[7,5,7,4,4],
  R:[6,5,6,5,5],S:[7,4,7,1,7],M:[5,7,7,5,5]
}

function nombreBotanico100(exterior,desde,nombre,base=1.85,punto=.027,color=0x48574e){
  for(const [i,letra] of [...nombre].entries()){
    const filas=letrasValla100[letra==='Á'?'A':letra]
    for(const [j,fila] of filas.entries())for(let k=0;k<3;k++)if(fila&(4>>k)){
      const s=desde+(4*i+k)*punto, y=base+(4-j)*punto
      exterior(color,s,s+punto*.9,y,y+punto*.9,.155)
    }
    if(letra==='Á'){
      const a=desde+(4*i+1)*punto
      exterior(color,a,a+punto*.86,base+punto*5.25,base+punto*6.01,.155)
      exterior(color,a+punto*.79,a+punto*1.62,base+punto*5.93,base+punto*6.75,.155)
    }
  }
}

function floresFrentePoniente100(b,P,c,j,n){
  const forma=(color,...pts)=>b.face('solid',pts.map(([x,y])=>P(c+x,y,.152)),color)
  const poligono=(color,x,y,a,r,w)=>{
    const Q=(d,t)=>[x+Math.cos(a)*d-Math.sin(a)*t,y+Math.sin(a)*d+Math.cos(a)*t]
    forma(color,Q(0,0),Q(r*.57,-w),Q(r,0),Q(r*.56,w))
  }
  if(j%4===1){
    for(let k=0;k<5;k++){
      const y=.79+k*.204,lado=k%2?1:-1
      poligono(k%2?0xad546e:0xcf6981,.03,y,lado>0?.48:2.65,.48-k*.048,.08)
      poligono(0xd69c91,.03+lado*.064,y+.047,lado>0?.5:2.63,.21,.023)
    }
  }else if(j%4===2){
    const cantidad=n===2?13:8
    for(let k=0;k<cantidad;k++){
      const a=k*Math.PI*2/cantidad,x=.10+.115*Math.cos(a),y=1.57+.115*Math.sin(a)
      poligono(k%3?0xdcb265:0xc89646,x,y,a,.243-(k%3)*.018,.043)
      poligono(0x6a5243,.10,1.57,a,.155,.059)
    }
  }else if(j%4===0){
    for(let i=0;i<3;i++){
      const x=(i-1)*.27,y=1.39+(i%2)*.26
      for(const a of [.29,1.61,2.89,4.14,5.32])
        poligono(i%2?0xcd9cb2:0xe2c3c5,x,y,a,.191,.073)
      poligono(0x8d5a80,x,y,4.63,.121,.054)
    }
  }else{
    for(let k=0;k<12;k++){
      const a=k*.53,x=.14+.13*Math.cos(a),y=1.53+.094*Math.sin(a)
      poligono(k%3?0xa57698:0xb88aa9,x,y,a,.149,.031)
    }
    for(let k=0;k<7;k++)
      poligono(0x69785a,.14,1.40,3.39+k*.435,.23,.030)
  }
}

function frentePonienteObra100(b,n){
  const x=1087.62,z=-1040.88,X=1147.22,Z=-1037.75
  const largo=Math.hypot(X-x,Z-z),u=(X-x)/largo,v=(Z-z)/largo
  const P=(s,y,d)=>[x+u*s-v*d,y,z+v*s+u*d]
  const panel=(c,a,e,y,h,d)=>cara(b,'solid',c,P(e,y,d),P(e,h,d),P(a,h,d),P(a,y,d))
  const pasos=20,w=largo/pasos
  for(let j=0;j<pasos;j++){
    const a=j*w,e=(j+1)*w,c=(a+e)*.5
    panel(0xe2e0d5,a+.012,e-.013,.15,2.141,.027)
    panel(0xb5b3a6,a+.038,e-.037,.15,.24,.049)
    panel(j%4===1?0x535f4d:0xc7c8ba,a+.081,e-.083,.356,2.025,.056)
    panel(0xd9d8ca,a+.09,e-.092,.268,.355,.068)
    if(n){
      const invertir=(s,y,d)=>P(2*c-s,y,d+.011)
      if(j%3===0){
        floraVallado(b,invertir,c-.391,.91,j,n)
        if(n===2)floraVallado(b,invertir,c+.61,1.07,j+2,1)
      }else floraVallado(b,invertir,c,1.12,j,n)
      floresFrentePoniente100(b,P,c,j,n)
    }
  }
  // Columnas en espera sobre una zapata común en el patio de obra.
  b.box('solid',0x9d9d93,1127.82,.39,-1050.89,9.09,.44,3.26,.062)
  for(const [x,z,h] of [[1130.91,-1050.54,4.96],[1127.88,-1050.76,4.83],[1124.63,-1051.01,4.68]]){
    b.box('solid',0xaea99f,x,h*.5+.22,z,.65,h-.43,.62)
    b.box('solid',0x9a968d,x,h+.012,z,.69,.118,.68)
    for(const a of [-.211,.218])for(const d of [-.189,.181])
      b.rod('solid',0x6f665b,[x+a,h,z+d],[x+a*.97,h+.71+Math.abs(a+d)*.34,z+d],.024,.022,7)
    if(n===2)for(const y of [h+.19,h+.43]){
      const vertices=[[-.21,-.19],[.219,-.19],[.219,.181],[-.21,.181],[-.21,-.19]]
      for(let i=1;i<vertices.length;i++){
        const [[a,d],[A,D]]=vertices.slice(i-1,i+1)
        b.rod('solid',0x776f61,[x+a,y,z+d],[x+A,y,z+D],.018,.018,6)
      }
    }
  }
  const z0=-1046.31
  for(const x of [1121.13,1125.18,1129.64])
    for(const z of [z0,z0-2.69])b.rod('solid',0x7f8983,[x,.23,z],[x,2.56,z],.047,.046,7)
  b.face('solid',[[1120.79,2.62,z0-3.21],[1120.79,2.48,z0+.22],
    [1130,2.48,z0+.22],[1130,2.62,z0-3.21]],0xd4d3c8)
  b.box('solid',0xc1c2b7,1125.39,2.51,z0+.196,9.24,.112,.15)
  if(n===2)for(let x=1121.04;x<1129.89;x+=.24)
    b.rod('solid',0xb5b7ae,[x,2.64,z0-3.199],[x,2.50,z0+.227],.027,.026,6)
}

function bordeParadaObra100(b,n){
  if(n!==2)return
  const x=1111.1,z=-1022.24
  const q=(s,d)=>[x+s,.214,z-d+.007*s]
  for(let j=0;j<6;j++){
    const s=1.7+j*4.42,a=1.14,e=3.21
    const c=0xd0cec4
    b.face('paint',[q(s,a-.069),q(s,a+.071),q(s+1.36,e+.076),q(s+1.45,e-.062)].reverse(),c)
    b.face('paint',[q(s+1.36,e-.062),q(s+1.36,e+.076),q(s+2.72,a+.071),q(s+2.72,a-.069)].reverse(),c)
  }
  for(const [X,Z] of [[1117.6,-1027.94],[1137.1,-1027.58]]){
    for(const d of [-.344,.344])b.box('solid',0xb1b2a5,X,.334,Z+d,1.23,.136,.074,.013)
    for(const d of [-.578,.578])b.box('solid',0xa9aba0,X+d,.334,Z,.072,.136,.608,.013)
    b.box('grass',0x756e53,X,.312,Z,1.12,.041,.60,.013)
    const pasto=[0x7f875b,0x7b895e,0x6e7e55,0x878c5e]
    for(let j=0;j<19;j++){
      const x=X-.520+(j%5)*.218,d=Z-.243+Math.floor(j/5)*.127
      for(let k=0;k<4;k++){
        const a=k*2.39+j*.57,v=Math.sin(a),u=Math.cos(a)
        const lado=[[x-.024*v,.335,d+.024*u],[x+.092*u,.374+.042*((k+j)%3),d+.092*v],[x+.024*v,.335,d-.024*u]]
        const tono=pasto[(j+k)%4]
        b.face('solid',lado,tono)
        b.face('solid',[...lado].reverse(),tono)
      }
    }
  }
}

function plazoletaPoniente100(b,n){
  const x=1109.53,z=-1033.45
  const P=(s,t,y)=>[x+s,y,z-.034*s-t]
  const M=(c,a,e,d,D,y)=>b.face('solid',[P(a,d,y),P(e,d,y),P(e,D,y),P(a,D,y)],c)
  const colores=[0xa77d68,0xae846f,0xb18d7b,0xab816e,0xb28b78]
  M(0x8e766a,0,24.72,.02,3.88,.311)
  M(0xb4ada0,0,24.72,3.89,4.05,.323)
  const escala=n===2?1:2
  for(let i=0;i<(n===2?61:30);i++){
    const a=i*.404*escala
    for(let j=0;j<10/escala;j++){
      const d=.025+j*.381*escala
      const L=(s,e,D,H)=>M(colores[(3*i+j)%5],a+s*escala,a+e*escala,d+D*escala,d+H*escala,.317)
      if((i+j)%2===0)
        for(const s of [.009,.199])L(s,s+.18,.009,.368)
      else for(const s of [.012,.197])L(.011,.391,s,s+.167)
    }
  }
  for(const x of [0.87,6.81,12.24,21.04,24.07]){
    b.rod('solid',0x878d84,P(x,.337,.318),P(x,.337,.923),.041,.040,7)
  }
  if(n===2){
    b.rod('solid',0x72776f,P(5.92,1.62,.313),P(5.92,1.62,.332),.229,.235,14)
    b.rod('solid',0x575f58,P(5.92,1.62,.330),P(5.92,1.62,.338),.201,.199,14)
    b.box('solid',0x637a8a,...P(18.34,2.13,.341),.744,.045,.571,.035)
    for(const q of [17.04,17.90,18.69])
      M(0xb39b87,q,q+.69,3.21,3.86,.339)
  }
}

function bordePoniente100(b,n){
  const Z=x=>-1022.6+(x-1106.5)*(.4/34.7)
  const plano=(c,a,e,d,D,y)=>b.face('solid',[
    [a,y,Z(a)+d],[a,y,Z(a)+D],[e,y,Z(e)+D],[e,y,Z(e)+d]
  ],c)
  for(const a of [1108.8,1111.17,1113.61])
    plano(0xc2b16e,a,a+1.51,-3.76,-3.68,.083)
  for(const a of [1108.75,1111.68,1115.14])
    plano(0xc7c4b9,a,a+1.17,3.43,3.49,.075)
  if(n===2){
    plano(0x797d76,1109.64,1110.23,3.88,4.14,.27)
    for(let i=0;i<7;i++){
      const a=1109.67+i*.076
      plano(0x434842,a,a+.038,3.92,4.10,.279)
    }
  }
}

function postesYVegetacion100(b,n){
  const postes=[[1096.1,-1033.02],[1107.7,-1034.61]]
  for(const [x,z] of postes){
    b.rod('cement',0x9b9d91,[x,.22,z],[x-.085,7.38,z+.058],.139,.083,9)
    for(const y of [6.67,7.19])
      b.rod('solid',0x767b71,[x-.61,y,z],[x+.49,y,z+.019],.043,.042,7)
    b.box('solid',0x717a6f,x+.181,5.92,z+.019,.44,.62,.53,.034)
  }
  if(n===2)for(let i=0;i<4;i++){
    const y=6.67+i*.173
    const P=t=>[postes[0][0]+t*11.60,y-.32*Math.sin(t*Math.PI),postes[0][1]-t*1.59]
    for(let j=0;j<9;j++)b.rod('solid',0x555a52,P(j/9),P((j+1)/9),.015,.015,6)
  }
  const seto=[[1099.42,-1014.72],[1104.21,-1014.52],[1111.84,-1013.97],[1117.49,-1013.61]]
  for(const [i,[x,z]] of seto.entries()){
    b.face('grass',[[x-1.53,.258,z-1.16],[x-1.46,.258,z+.99],[x+1.36,.258,z+1.10],[x+1.58,.258,z-.97]],
      i%2?0x778a5b:0x73845a,[0,0,0,1.35,1.74,1.35,1.74,0])
    for(let j=0;j<(n===2?11:5);j++){
      const X=x+1.18*Math.sin(j*2.37),Z=z+.73*Math.cos(j*2.37)
      const h=.57+.42*Math.sin(j*2.69)**2
      b.rod('solid',j%4===0?0x806b62:0x697d50,[X,.23,Z],[X+.055,h,Z+.07],.154,.144,7)
      b.rod('solid',j%4===0?0x927669:0x778957,[X+.055,h,Z+.07],[X+.079,h+.243,Z+.084],.148,.078,7)
    }
    if(i%2===0){
      b.rod('solid',0x746d55,[x,.19,z],[x+.061,2.74,z+.063],.092,.051,9)
      for(let j=0;j<6;j++){
        const y=.76+j*.323,r=.53-j*.064
        b.rod('solid',0x667a51,[x,y,z],[x+.051,y+.61,z+.05],r,r*.37,11)
      }
    }
  }
  const x=1110.84,z=-1015.96
  b.rod('solid',0x858983,[x,.21,z],[x+.022,1.67,z],.024,.023,7)
  b.box('solid',0xd3b65a,x,1.53,z-.036,.357,.239,.034,.10)
  const fondo=[1106.15,-1011.25]
  b.rod('cement',0x9da097,[fondo[0],.224,fondo[1]],[fondo[0]+.036,6.75,fondo[1]],.116,.073,9)
  b.rod('solid',0x8a9185,[fondo[0]+.036,6.75,fondo[1]],[fondo[0]+.035,6.91,fondo[1]-.77],.038,.033,7)
  b.box('solid',0xb1b4a8,fondo[0]+.041,6.91,fondo[1]-.766,.193,.102,.291,.09)
}

function paraderoPoniente100(b,n){
  // Andén norte, entre la calzada y la cicloruta.
  const x=1100.85,z=-1028.92
  const p=(s,y,d)=>[x+s,y,z+d]
  const techo=(s,d)=>p(s,2.82-.055*d,d)

  for(const s of [-2.12,1.91])
    b.box('solid',0x6a7372,x+s,1.465,z-.71,.116,2.49,.125)
  b.face('solid',[techo(-2.55,-1.03),techo(-2.55,1.01),techo(2.55,1.01),techo(2.55,-1.03)],0x959e97)
  b.face('solid',[techo(2.55,-1.03),techo(2.55,1.01),techo(-2.55,1.01),techo(-2.55,-1.03)],0x747e79)
  for(const d of [-1.03,1.01])
    b.box('solid',0x505b58,x,2.82-.055*d,z+d,5.13,.096,.075)
  for(const s of [-2.54,0,2.54])
    b.rod('solid',0x606b66,techo(s,-1.03),techo(s,1.01),.041,.041,6)
  for(const s of [-1.55,.09])
    b.box('solid',0x626965,x+s,.456,z-.47,.083,.47,.30)
  b.box('solid',0x555d58,x-.73,.682,z-.47,2.18,.083,.37)

  // Afiches ilegibles, con marco y contraste de fondo sin texto inventado.
  b.box('solid',0x4a514e,x+1.54,1.49,z-.53,1.00,1.88,.126)
  b.box('solid',0x626a64,x+1.54,.36,z-.53,.18,.29,.19)
  if(n===2){
    b.box('solid',0x313938,x+1.54,1.49,z-.463,.86,1.70,.014)
    b.box('solid',0x4b5550,x+1.54,1.68,z-.454,.71,1.14,.008)
    b.box('solid',0xbcc0b6,x+1.54,1.06,z-.449,.47,.11,.008)
  }
  for(let s=-4.4;s<4.0;s+=.7){
    const a=s+.018,e=s+.671,d=2.68-.012*s
    b.face('solid',[p(a,.16,d),p(a,.16,d+.11),p(e,.16,d+.11),p(e,.16,d)],0xb29953)
  }
}

function frentesDeObra(b,n){
  const x=1202.75,z=-1081.17,a=3.129196, u=Math.cos(a),v=Math.sin(a)
  const l=(110.39-.23)/2,w=(88.5-.23)/2
  const P=(s,t)=>[x+u*s-v*t,z+v*s+u*t]
  const esquinas=[P(l,-w),P(-l,-w),P(-l,w)]
  for(let i=1;i<esquinas.length;i++){
    const [[x,z],[X,Z]]=esquinas.slice(i-1,i+1)
    const l=Math.hypot(X-x,Z-z), u=(X-x)/l,v=(Z-z)/l
    const p=(s,y,d)=>[x+s*u-v*d,y,z+s*v+u*d]
    const exterior=(c,a,e,y,h,d)=>cara(b,'solid',c,p(e,y,d),p(e,h,d),p(a,h,d),p(a,y,d))
    const modulos=Math.ceil(l/3.15),paso=l/modulos
    exterior(0xe0ddd0,0,l,.165,2.135,.038)
    exterior(0xaba99f,0,l,.17,.265,.076)
    exterior(0xa9aaa2,0,l,2.065,2.136,.080)
    for(let j=0;j<modulos;j++){
      const a=j*paso,e=(j+1)*paso,medio=(a+e)*.5
      exterior(0xd4d3c8,a,a+.067,.25,2.065,.086)
      if(!n)continue
      const personal=i===1&&j===modulos-6
      const porton=i===1&&(j===modulos-12||j===modulos-11)
      if(personal){
        exterior(0xb9bcb3,a+.17,e-.18,.25,2.105,.094)
        exterior(0xe1e1d8,a+.26,e-.27,.29,2.065,.100)
        exterior(0x729889,e-.86,e-.38,1.39,1.69,.106)
        exterior(0xe2e4d9,e-.79,e-.44,1.54,1.57,.110)
        exterior(0xe2e4d9,e-.76,e-.47,1.48,1.505,.110)
        exterior(0x565d59,e-.93,e-.84,.98,1.045,.113)
        continue
      }
      if(porton){
        exterior(0x3d4841,a+.072,e-.042,1.12,2.05,.084)
        exterior(0x979c90,a+.084,e-.06,1.05,1.12,.095)
        exterior(0xb8bca4,a+.08,e-.06,.28,1.048,.086)
        if(n===2){
          for(let s=a+.18;s<e-.13;s+=.152)
            exterior(0x596357,s,s+.027,1.15,2.047,.092)
          for(let y=1.167;y<2.03;y+=.153)
            exterior(0x586257,a+.095,e-.064,y,y+.023,.093)
          for(const s of [a+.103,e-.118])
            exterior(0x9b755b,s,s+.040,1.11,1.437,.106)
        }
        exterior(0x657953,a+.21,e-.19,.35,.97,.103)
        const flora=(s,y,d)=>p(s,y*.36+.207,d)
        floraVallado(b,flora,medio+.42,1.09,j,n)
        if(j===modulos-12&&n===2)
          nombreBotanico100(exterior,a+.34,'PÁRAMO',.39,.038,0xe5ded0)
        continue
      }
      exterior(j%3===0?0xc8c4b4:0xd8d4c6,a+.067,e-.041,.29,2.04,.074)
      const detalleFlor=n===2&&(i===1?j>modulos*.48:j<5)
      if(detalleFlor||j%2===0){
        const invertir=(s,y,d)=>p(2*medio-s,y,d)
        const indice=i===1&&j===modulos-13?j|1:j
        floraVallado(b,invertir,medio,Math.min(1.19,paso*.55),indice,detalleFlor?2:1)
      }
      if(j%3===2&&n===2)
        graficaObra(b,p,medio,[0x738794,0xa16963,0x6d767a][Math.floor(j/3)%3],Math.floor(j/3)+i)
      if(n===2&&i===1&&(j===modulos-4||j===modulos-7))
        nombreBotanico100(exterior,a+.24,j===modulos-7?'PASSIFLORACEAE':'ORCHIDACEAE')
      if(n===2&&i===1&&j===modulos-13)
        nombreBotanico100(exterior,a+.24,'PASSIFLORACEAE',.53)
    }
    if(i===1&&n)accesoPortonObra100(b,p,(modulos-12)*paso,(modulos-10)*paso,n)
  }
}

function accesoPortonObra100(b,p,a,e,n){
  const punto=(s,d,h)=>p(s,h,d)
  const losa=(m,c,s,t,d,D,h,H=h)=>{
    const a=punto(s,d,h),e=punto(t,d,h),f=punto(t,D,H),g=punto(s,D,H)
    b.face(m,[a,g,f,e],c,[s*.63,d*.63,s*.63,D*.63,t*.63,D*.63,t*.63,d*.63])
  }
  // El borde de la rampa se obtiene del segmento vial, sin dibujar
  // encima de la calzada. Se conserva el eje y la superficie ciclista.
  const pendiente=(-1025.8+1023)/(1251.2-1212.7)
  const borde=s=>{
    const [x,,z]=punto(s,0,0),[X,,Z]=punto(s,1,0)
    const zVial=-1023+(x-1212.7)*pendiente-3.6*Math.hypot(1,pendiente)
    return (zVial-z)/((Z-z)-pendiente*(X-x))-.045
  }
  const bajo=7.12,alto=8.92
  losa('paving',0xb6ac9a,a+.061,e-.056,.13,4.45,.216)
  losa('paving',0xb1a89a,a+.146,e-.158,bajo,alto,.212,.212)
  const s=a+.146,t=e-.158,D=borde(s),E=borde(t)
  const frente=[punto(s,alto,.212),punto(s,D,.191),punto(t,E,.191),punto(t,alto,.212)]
  b.face('paving',frente,0xafa697,[s*.63,alto*.63,s*.63,D*.63,t*.63,E*.63,t*.63,alto*.63])
  if(n!==2)return
  for(const [d,D] of [[.16,4.45],[bajo,alto]]){
    for(let s=a+.69;s<e-.49;s+=1.18)
      losa('solid',0x9c9387,s,s+.014,d,D,.221)
    for(let t=d+.88;t<D-.08;t+=1.31)
      losa('solid',0x9e958a,a+.24,e-.25,t,t+.014,.221)
  }
  for(const lateral of [a+.25,e-.45]){
    const [x,,z]=punto(lateral+.08,3.39,.222)
    b.rod('solid',0x767975,[x,.222,z],[x,.85,z],.054,.049,7)
    for(const [inicio,fin] of [[.33,4.22],[7.21,8.79]]){
      for(let t=inicio,i=0;t+.31<fin;t+=.35,i++)
        losa('paint',i%2?0x434742:0xb8a356,lateral,lateral+.187,t,t+.302,.226)
    }
  }
  for(const lateral of [a+.39,e-.56]){
    for(let d=4.61;d+.29<7.03;d+=.49)
      losa('paint',0xd7d5c8,lateral-.037,lateral+.047,d,d+.319,.196)
  }
}

function transicionObra100(b,n){
  if(!n)return
  // El tramo de ladrillo sigue sólo el último paño de la esquina
  // de la obra 664931030 y queda entre su cerca y el carril gris.
  const x=1202.75,z=-1081.17, angulo=3.129196
  const u=Math.cos(angulo),v=Math.sin(angulo),l=(110.39-.23)/2,w=(88.5-.23)/2
  const P=(s,t,y)=>[x+u*(s-l)+v*(w+t),y,z+v*(s-l)-u*(w+t)]
  const tonos=[0xc3a49c,0xc6aaa1,0xbfa19a,0xc8a99a]
  // Subdividir sobre el relieve del andén y dejar libre la línea del ciclista.
  for(let k=0;k<18;k++){
    const s=.33+k*.36,e=s+.36
    b.face('pavers',[P(s,.22,.178),P(e,.22,.178),P(e,1.32,.178),P(s,1.32,.178)],
      tonos[k%tonos.length],[s*.48,.11,e*.48,.11,e*.48,.66,s*.48,.66])
    b.face('paving',[P(s,1.32,.177),P(e,1.32,.177),P(e,1.61,.177),P(s,1.61,.177)],
      0xb5afa2,[s*.52,.66,e*.52,.66,e*.52,.805,s*.52,.805])
    if(n===2)for(const t of [1.41,1.52])for(const x of [s+.095,s+.264]){
      const radio=.046,y=.191
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3,e=(j+1)*Math.PI/3
        const punto=a=>P(x+radio*Math.cos(a),t+radio*Math.sin(a),y)
        b.face('solid',[P(x,t,y+.002),punto(a),punto(e)],0xc8baa1)
      }
    }
  }
}

function edificioJuntoAlTalud(b,predio,n,altura,T,mats){
  const [id,pisos,perfil,ring]=predio
  const blanco=id===775500003,paso=perfil===2?3.54:3.14,alto=.43+pisos*paso
  const cotas=ring.map(([x,z])=>altura(x,z)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,z,h)=>[x,h+(base-altura(x,z))*Math.min(1,Math.max(0,h/4)),z]
  if(!blanco&&!mats.carbon100)mats.carbon100=new T.MeshPhongMaterial({
    vertexColors:true,specular:0x202728,shininess:26,envMap:mats.env??null,
    combine:T.MixOperation,reflectivity:.078
  })
  const frenteLargo=blanco?new Set([0,10]):new Set([0,1])
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const p=tri.map(i=>P(...ring[i],alto))
    const [a,e,f]=p
    if((e[2]-a[2])*(f[0]-a[0])<(e[0]-a[0])*(f[2]-a[2]))p.reverse()
    b.face('cement',p,blanco?0x9e9c95:0x636865)
  }
  const sentido=Math.sign(ring.reduce((a,[x,z],i)=>{
    const [X,Z]=ring[(i+1)%ring.length]
    return a+x*Z-X*z
  },0))
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.08)continue
    const u=(X-x)/l,v=(Z-z)/l
    const q=(s,h,d=0)=>P(x+u*s+v*d*sentido,z+v*s-u*d*sentido,h)
    const panel=(m,c,a,e,y,h,d=0)=>{
      if(e-a<.025||h-y<.025)return
      const pts=[q(a,y,d),q(a,h,d),q(e,h,d),q(e,y,d)]
      b.face(m,sentido>0?pts:pts.reverse(),c)
    }
    const larga=frenteLargo.has(i)
    const muro=blanco?0xc7c7c1:larga?0x606665:0x9b9e9b
    if(l<1.55||!blanco&&!larga){panel('solid',muro,0,l,-.48,alto);continue}
    panel('solid',muro,0,l,-.48,1.03)
    const M=Math.max(1,Math.round(l/(blanco&&larga?2.18:3.04))), pasoMarco=l/M
    for(let f=0;f<pisos;f++){
      const y=1.03+f*paso,h=Math.min(y+paso,alto)
      if(h-y<.3)continue
      const bajo=blanco&&larga?y+.63:y+.42,cabeza=blanco&&larga?h-.48:h-.26
      panel('solid',muro,0,l,y,bajo)
      panel('solid',muro,0,l,cabeza,h)
      if(blanco&&larga){
        const a=.24,e=l-.24,d=-.38
        panel('solid',muro,0,a,bajo,cabeza)
        panel('solid',muro,e,l,bajo,cabeza)
        const color=[0x617176,0x68787b,0x5f7072]
        const hueco=(e-a)/M
        for(let j=0;j<M;j++){
          const s=a+j*hueco,S=s+hueco
          panel('solid',color[(Math.floor(j/3)+Math.floor(f/2))%3],s,S,bajo,cabeza,d)
          panel('solid',0x67726e,s+.018,s+.076,bajo,cabeza,d+.106)
          if(n===2&&(j+f*2)%5===0)
            panel('solid',0x7b8683,s+.11,s+hueco*.56,bajo+.16,cabeza-.075,d+.052)
        }
        const tapa=(m,c,puntos,rev=false)=>b.face(m,((sentido<0)!==rev)?puntos.reverse():puntos,c)
        tapa('solid',0x94978e,[q(a,bajo,d),q(e,bajo,d),q(e,bajo,.113),q(a,bajo,.113)])
        tapa('solid',0x8d938c,[q(a,cabeza,d),q(e,cabeza,d),q(e,cabeza,0),q(a,cabeza,0)],true)
        tapa('solid',0x979b93,[q(a,bajo,0),q(a,cabeza,0),q(a,cabeza,d),q(a,bajo,d)])
        tapa('solid',0x90968c,[q(e,bajo,d),q(e,cabeza,d),q(e,cabeza,0),q(e,bajo,0)])
        panel('solid',0xb0b0a6,a-.08,e+.08,bajo-.11,bajo,.112)
        continue
      }
      let previo=0
      for(let j=0;j<M;j++){
        const m=pasoMarco*(blanco&&!larga?.21:.083), a=j*pasoMarco+m,e=a+pasoMarco-2*m
        const d=blanco?-.20:-.173
        panel('solid',muro,previo,a,bajo,cabeza)
        if(blanco){
          panel('solid',0x626d70,a,e,bajo,cabeza,d)
          if(n===2&&(j+f*2)%4===0)
            panel('solid',0x9b9d95,a+.031,a+(e-a)*.53,bajo+.13,cabeza-.07,d+.026)
        }else{
          const nucleo=i===1&&(j===M-1||j===M-2)
          if(nucleo){
            panel('solid',0x9d9d96,a,e,bajo,cabeza,.006)
            if(n===2)panel('solid',0x878b86,a,e,cabeza-.075,cabeza-.055,.012)
          }else{
            const vidrio=[0x4e5a60,0x47545b,0x4d5c63][(Math.floor(j/2)+Math.floor(f/3))%3]
            panel('carbon100',vidrio,a,e,bajo,cabeza,d)
            panel('solid',0x343b3e,a,e,cabeza-.105,cabeza,d+.065)
            if(i===0){
              panel('solid',0x717c80,a-.031,a+.071,bajo+.053,cabeza-.115,d+.151)
              panel('solid',0x373f45,e-.044,e+.056,bajo+.053,cabeza-.12,d+.134)
              if(j<2){
                panel('solid',0x4b5559,a-.047,a+.081,bajo+.052,cabeza-.108,.047)
                panel('solid',0x95a4a6,a+.098,a+.126,bajo+.074,cabeza-.124,.051)
              }
            }
            if(i===0&&j%7===0&&j>0){
              panel('solid',0x384044,a-.071,a+.073,bajo,cabeza,.037)
              if(n===2)panel('solid',0x657178,a+.063,a+.101,bajo,cabeza,.048)
            }
            if(n===2&&j%3===0)
              panel('solid',0x69767a,a+.16,e-.13,bajo+.16,bajo+.37,d+.032)
          }
        }
        panel('solid',blanco?0x9a9e9a:0x6e797b,a-.037,a+.039,bajo,cabeza,d+.099)
        previo=e
      }
      panel('solid',muro,previo,l,bajo,cabeza)
    }
    if(!blanco&&i===0){
      // Continuidad de las bandas horizontales en el frente largo de oficinas.
      for(let f=0;f<pisos;f++){
        const y=1.03+f*paso
        if(y+.42>=alto-.26)break
        panel('solid',0x404c52,.14,l-.14,y+.37,y+.428,.029)
        if(n===2)
          panel('solid',0x7f8b8d,.14,l-.14,y+.429,y+.457,.032)
      }
    }
    if(!blanco&&i===1)
      panel('solid',0x8d938f,l*.84,l,1.01,alto-.08,.085)
    panel('solid',muro,0,l,alto-.10,alto+.16,.087)
    if(!blanco&&larga&&l>8){
      if(i===0&&n===2){
        const a=l*.35,e=l*.81
        for(const s of [a,(a+e)*.5,e])for(const d of [-1.27,-2.42])
          b.rod('solid',0x939b99,q(s,alto+.05,d),q(s,alto+1.03,d),.039,.039,6)
        for(const d of [-1.27,-2.42])
          b.rod('solid',0x959c98,q(a-.12,alto+1.03,d),q(e+.12,alto+1.03,d),.058,.058,7)
        for(const s of [a,(a+e)*.5,e])
          b.rod('solid',0x919792,q(s,alto+1.03,-1.27),q(s,alto+1.03,-2.42),.048,.048,6)
        for(let k=0;k<8;k++){
          const s=a+k*(e-a)/8,t=s+(e-a)/8
          for(const d of [-1.27,-2.42])
            b.rod('solid',0x9fa4a0,q(s,alto+.34+(k%2)*.66,d),q(t,alto+.34+((k+1)%2)*.66,d),.037,.033,6)
        }
      }
      panel('solid',0xb1b6b2,.069,l-.069,alto-.218,alto-.049,.147)
      panel('solid',0x555c61,.192,l-.193,alto-.852,alto-.431,.039)
      panel('solid',0x636967,.19,l-.19,alto+.71,alto+.769,.061)
      for(let s=.32;s<l-.19;s+=1.95)
        panel('solid',0x6e7471,s,s+.035,alto+.12,alto+.73,.060)
    }
  }
}

function cristalesTrasOficinas100(b,predio,n,altura,T){
  const [id,pisos,,ring]=predio,alto=.43+pisos*3.14
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=Math.hypot(X-x,Z-z)
    const u=(X-x)/l,v=(Z-z)/l
    const p=(a,y,d=0)=>P(x+u*a+v*d,y,z+v*a-u*d)
    const paño=(c,a,e,y,h,d=0)=>b.face('solid',[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    const claro=0xc2c3b8,especial=i===1
    paño(claro,0,l,-.32,alto)
    const M=Math.ceil(l/(especial?3.17:3.87)),w=l/M
    for(let j=0;j<pisos;j++){
      const y=.57+j*3.14
      for(let k=0;k<M;k++){
        const a=k*w+w*.18,e=(k+1)*w-w*.175
        paño(k%3?0x5d6c6a:0x6a7773,a,e,y+.74,y+2.29,.038)
        if(especial&&j>=2&&k%3===(id===1209414017?1:0)){
          const d=.68+(j%3)*.104
          paño(0xb0b1a5,a-.061,e+.073,y+.45,y+.91,d)
          b.face('solid',[p(a-.061,y+.91,0),p(e+.073,y+.91,0),p(e+.073,y+.91,d),p(a-.061,y+.91,d)],0xa1a095)
          paño(0x788680,a-.038,e+.041,y+.92,y+1.35,d-.028)
          if(n===2)paño(0xc1c0b4,a-.069,e+.075,y+1.332,y+1.39,d)
        }
      }
    }
    paño(0xcfcdc1,0,l,alto-.24,alto+.282,.076)
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const p=tri.map(i=>P(ring[i][0],alto,ring[i][1])),[a,e,c]=p
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))p.reverse()
    b.face('cement',p,0xa0a194)
  }
}

function bandasResidencialSur100(b,ring,pisos,n,altura,T,mats){
  // Cuerpo blanco junto a Itaú en la vertical de la cámara 100 p6.
  // Se conserva el edificio de base, incluidos techo, accesos y colisiones.
  const paso=3.14, tope=.43+pisos*paso
  if(n===2&&!mats.vidrioResidencial100)mats.vidrioResidencial100=new T.MeshPhongMaterial({
    vertexColors:true,envMap:mats.env??null,combine:T.MixOperation,
    reflectivity:.10,specular:0x232b2d,shininess:28
  })
  for(const lado of [4,7,8,9,10]){
    const [x,z]=ring[lado],[X,Z]=ring[(lado+1)%ring.length]
    const largo=Math.hypot(X-x,Z-z),u=(X-x)/largo,v=(Z-z)/largo
    const cotas=[altura(x,z),altura(X,Z)]
    const p=(s,y,d)=>{
      const a=x+u*s+v*d,c=z+v*s-u*d
      return [a,y+cotas[0]+(cotas[1]-cotas[0])*s/largo-altura(a,c),c]
    }
    const pared=0xc1aa8f,marco=0x808780
    const panel=(m,c,a,e,y,H,d=.53)=>cara(b,m,c,p(a,y,d),p(a,H,d),p(e,H,d),p(e,y,d))
    const vidrio=n===2?'vidrioResidencial100':'solid'
    const borde=largo>12?1.53:.49
    const esquinas=largo>12?[borde,largo-borde]:[largo*.5]
    const limite=largo>12?2.7:largo
    const inicial=lado===10?Math.max(0,pisos-12):1,plinto=.17+inicial*paso
    const cabeza=.17+pisos*paso
    cara(b,'solid',pared,p(0,plinto,.53),p(0,cabeza,.53),p(0,cabeza,.015),p(0,plinto,.015))
    cara(b,'solid',pared,p(largo,plinto,.015),p(largo,cabeza,.015),p(largo,cabeza,.53),p(largo,plinto,.53))
    cara(b,'solid',pared,p(0,plinto,.015),p(largo,plinto,.015),p(largo,plinto,.53),p(0,plinto,.53))
    cara(b,'solid',pared,p(0,cabeza,.53),p(largo,cabeza,.53),p(largo,cabeza,.015),p(0,cabeza,.015))
    for(let i=inicial;i<pisos;i++){
      const y=.17+i*paso,bajo=i<pisos-11,antepecho=y+(bajo?1.12:.77),dintel=y+(bajo?2.52:2.64)
      const material=pared
      panel('solid',material,0,largo,y,antepecho)
      panel('solid',material,0,largo,dintel,Math.min(tope-.055,y+paso))
      const anchoEsquina=largo<12?Math.min(1.34,largo*.30):.58
      const vanos=esquinas.map(s=>[s-anchoEsquina,s+anchoEsquina])
      if(largo>12){
        if(bajo){
          for(let j=0;j<6;j++){
            const a=limite+j*(largo-limite*2)/6,e=a+(largo-limite*2)/6
            const margen=j===3?.83:.34
            vanos.splice(j+1,0,[a+margen,e-margen])
          }
        }else vanos.splice(1,0,[limite,largo-limite])
      }else if(lado===7)vanos[0]=[largo*.08,largo*.86]
      else if(lado===8||lado===9)vanos[0]=[largo*.16,largo*(bajo?.70:.83)]
      let desde=0
      for(const [a,e] of vanos){
        panel('solid',material,desde,a,antepecho,dintel)
        panel(vidrio,i%3===0?0x526163:0x58676a,a,e,antepecho,dintel,.346)
        if(e-a>2){
          const divisiones=Math.round((e-a)/2.03)
          for(let j=1;j<divisiones;j++){
            const s=a+j*(e-a)/divisiones
            panel('solid',marco,s-.047,s+.047,antepecho,dintel,.391)
          }
        }
        panel('solid',0x939991,a,e,antepecho-.09,antepecho,.556)
        cara(b,'solid',0x888e84,p(a,dintel,.53),p(e,dintel,.53),p(e,dintel,.346),p(a,dintel,.346))
        cara(b,'solid',0xa4a59c,p(a,antepecho,.53),p(e,antepecho,.53),p(e,antepecho,.346),p(a,antepecho,.346))
        if(lado===7&&i>=pisos-8&&i<pisos-1){
          const s=e-Math.min(1.32,(e-a)*.48),t=e+.034,d=.87
          panel('solid',0xbdbcb1,s,t,antepecho-.149,antepecho,d)
          cara(b,'solid',0xa0a199,p(s,antepecho,.528),p(t,antepecho,.528),p(t,antepecho,d),p(s,antepecho,d))
          panel('solid',0x6f7670,s,t,antepecho+.51,antepecho+.57,d-.036)
          if(n===2)for(const x of [s+.061,(s+t)*.5,t-.041])
            panel('solid',0x818680,x-.013,x+.013,antepecho+.03,antepecho+.54,d-.038)
        }
        cara(b,'solid',0x979b91,p(a,antepecho,.346),p(a,dintel,.346),p(a,dintel,.53),p(a,antepecho,.53))
        cara(b,'solid',0xaeb0a8,p(e,antepecho,.53),p(e,dintel,.53),p(e,dintel,.346),p(e,antepecho,.346))
        desde=e
      }
      panel('solid',material,desde,largo,antepecho,dintel)
    }
  }
}

function juntas(b, p, a, e, ancho, y, nivel, indice) {
  if (nivel !== 2 || indice < 2) return
  const paso = .123
  const largo = .252
  // Juntas a traba en la franja inmediata a esta estación.
  const inicio = Math.ceil(a/paso)
  const fin = Math.floor(e/paso)
  for (let fila = inicio; fila <= fin; fila++) {
    const s = fila*paso
    const fondo = Math.min(ancho(s),ancho(s+paso))-.37
    const aBorde = .24
    const grueso = .011
    const tierra = fila%3 === 0 ? 0x80796d : 0x7a7269
    b.face('solid',[p(s,aBorde,y),p(s+grueso,aBorde,y),p(s+grueso,fondo,y),p(s,fondo,y)],tierra)
    for (let d = aBorde + largo*(fila%2 ? .5 : 1); d < fondo-.02; d += largo) {
      b.face('solid',[p(s,d,y),p(s+paso,d,y),p(s+paso,d+grueso,y),p(s,d+grueso,y)],tierra)
      if ((fila + Math.round(d/largo)*13)%37 === 0 && d+.22 < fondo) {
        const color = fila%2 ? 0xb4a396 : 0x9f8e82
        b.face('cement',[p(s+.012,d+.012,y+.003),p(s+paso-.012,d+.012,y+.003),p(s+paso-.012,d+.236,y+.003),p(s+.012,d+.236,y+.003)],color)
      }
    }
  }
}

function explanada(b, anillo, n) {
  const [x,z] = anillo[1]
  const [X,Z] = anillo[2]
  const L = Math.hypot(X - x, Z - z)
  const u = (X - x) / L
  const v = (Z - z) / L
  // Franja entre el cerramiento y el borde levantado. Deja libres los extremos.
  const p = (s,d,y) => [x + s*u + d*v, y, z + s*v - d*u]
  const paso = L / 14
  const bordeExterior = s => Math.min(5.55,4.75+(L-s)*.04,3.75+s*.34,1.17+(L-s)*.57)
  for (let j = 0; j < 14; j++) {
    const a = j * paso + (j === 0 ? .6 : 0)
    const e = Math.min(L-.30,(j+1)*paso)
    const aFuera = bordeExterior(a)
    const eFuera = bordeExterior(e)
    const y = .399
    const tono = [0xbaaaa0,0xbeaba2,0xb8a39a,0xbca99e][j%4]
    const tramos=Math.ceil((e-a)/.60)
    const filas=Math.ceil((Math.max(aFuera,eFuera)-.57)/.72)
    for(let k=0;k<tramos;k++){
      const A=a+(e-a)*k/tramos, E=a+(e-a)*(k+1)/tramos
      const D=aFuera+(eFuera-aFuera)*k/tramos, F=aFuera+(eFuera-aFuera)*(k+1)/tramos
      for(let j=0;j<filas;j++){
        const l=j/filas,r=(j+1)/filas
        const a0=.21+(D-.57)*l,a1=.21+(D-.57)*r
        const e0=.21+(F-.57)*l,e1=.21+(F-.57)*r
        b.face('cement',[p(A,a0,y),p(E,e0,y),p(E,e1,y),p(A,a1,y)],
          tono,[A*.5,a0*.5,E*.5,e0*.5,E*.5,e1*.5,A*.5,a1*.5])
      }
      b.face('paving',[p(A,D-.36,y),p(E,F-.36,y),p(E,F-.11,y),p(A,D-.11,y)],
        0x9b9b92,[A,0,E,0,E,.25,A,.25])
      // Chaflán hacia la losa base: no solapar dos caras horizontales.
      b.face('paving',[p(A,D-.11,y),p(E,F-.11,y),p(E,F,.309),p(A,D,.309)],
        0x9b9b92,[A,.25,E,.25,E,.36,A,.36])
    }
    juntas(b,p,a,e,bordeExterior,y+.006,n,j)
    if (n === 2 && j % 3 === 0 && Math.min(aFuera,eFuera)>3.52) {
      b.face('cement', [p(a+.65,2.09,y+.015),p(a+1.68,2.09,y+.015),p(a+1.68,3.08,y+.015),p(a+.65,3.08,y+.015)],0x74736b)
    }
  }
}

function podio(b, d, altura, n) {
  for (const [id, lado] of [[417684513,4], [1373921335,4]]) {
    const predio = d[1].find(([k]) => k === id)
    if (!predio) continue
    const anillo = predio[3]
    const [x,z] = anillo[lado]
    const [X,Z] = anillo[(lado+1)%anillo.length]
    const L = Math.hypot(X-x,Z-z)
    const u = (X-x)/L
    const v = (Z-z)/L
    const base = Math.max(altura(x,z),altura(X,Z))
    const p = (s,y,vuelo) => {
      const a = x + s*u + v*vuelo
      const c = z + s*v - u*vuelo
      return [a, y + base - altura(a,c), c]
    }
    const Q = (color, a,c,bajo,alto,vuelo) => b.face('cement',[p(a,bajo,vuelo),p(a,alto,vuelo),p(c,alto,vuelo),p(c,bajo,vuelo)],color)
    Q(0x272a2b,0,L,.17,17.7,.36)
    for (let j=0;j<5;j++) {
      const y = .42 + 3.37*j
      Q(0xafaba0,0,L,y,y+.31,.71)
      if (j===1 || j===2) Q(j===1 ? 0x918b79 : 0x999382,.11,L-.11,y+.30,y+3.27,.49)
      else if (n) {
        const vanos = Math.max(1,Math.round(L/4.8))
        for (let k=0;k<=vanos;k++) {
          const s = k*L/vanos
          Q(0x777d7d,Math.max(0,s-.12),Math.min(L,s+.12),y+.27,y+3.34,.61)
        }
      }
    }
    Q(0xaca99f,0,L,17.29,17.75,.72)
  }
}

function estructuraObra(b,altura,n) {
  // Ejes y rasante de la obra 664931030 de la 100.
  const x=1202.75,z=-1081.17,a=3.129196
  const u=Math.cos(a),v=Math.sin(a),base=altura(x,z)
  const mitadL=110.39*.62/2,mitadA=88.5*.59/2
  const P=(s,t,y)=>{
    const X=x+s*u-t*v,Z=z+s*v+t*u
    return [X,y+base-altura(X,Z),Z]
  }
  for(let piso=1;piso<=4;piso++){
    const y=3.16*piso
    const arena=[0xbab0a0,0xc2b8aa,0xb4ad9f][(piso-1)%3]
    const f=mitadA+.021,e=mitadL+.31
    b.face('solid',[P(-e,-f-.14,y-.36),P(-e,-f-.14,y+.034),
      P(e,-f-.14,y+.034),P(e,-f-.14,y-.36)],arena)
    b.face('solid',[P(-e,-f-.142,y-.367),P(-e,-f-.142,y-.311),
      P(e,-f-.142,y-.311),P(e,-f-.142,y-.367)],0x8b8275)
    b.face('solid',[P(-e,-f-.141,y+.034),P(e,-f-.141,y+.034),
      P(e,-f+.17,y+.034),P(-e,-f+.17,y+.034)],0xc1b6a5)
    const testero=-e-.21
    const intrados=y-.43
    b.face('solid',[P(testero,-f,intrados),P(testero,f,intrados),
      P(testero,f,y+.085),P(testero,-f,y+.085)],0xdad3c4)
    b.face('solid',[P(testero,-f,intrados-.035),P(testero,f,intrados-.035),
      P(testero,f,intrados),P(testero,-f,intrados)],0x989080)
    b.face('solid',[P(testero,-f,intrados),P(-e+1.95,-f,intrados),
      P(-e+1.95,f,intrados),P(testero,f,intrados)],0xb8b0a0)
    // Retorno de la banda en la esquina que también se ve en el giro de 45°.
    b.face('solid',[P(testero,-f-.055,intrados),P(testero,-f-.055,y+.085),
      P(testero+2.35,-f-.055,y+.085),P(testero+2.35,-f-.055,intrados)],0xd4cbbc)
    if(!n)continue
    // Juntas, reparaciones y escorrentía limitadas a la cara de hormigón.
    if(n===2){
      const t=-f-.147
      for(let j=0;j<15;j++){
        const s=-e+.41+j*(2*e-.9)/15,w=(j%3===0?.112:.041)
        b.face('solid',[P(s,t,y-.274),P(s,t,y+.012),P(s+w,t,y+.012),P(s+w*.72,t,y-.274)],
          [0x9d9688,0xa9a294,0xb5ad9f][(j+piso)%3])
      }
    }
    const cabezas=[-.9,-.48,-.057,.368,.9]
    for(const coef of cabezas){
      const t=coef*mitadA, ancho=.28
      const y0=y-3.16+.085,y1=intrados, s=-e+.065
      b.face('solid',[P(s,t-ancho,y0),P(s,t+ancho,y0),P(s,t+ancho,y1),P(s,t-ancho,y1)],0xc5b9a6)
      b.face('solid',[P(s,t-ancho,y0),P(s,t-ancho,y1),
        P(s+.72,t-ancho,y1),P(s+.72,t-ancho,y0)],0x9d9382)
    }
    if(piso===2||piso===3){
      const s=testero+3.36, t=mitadA*.56
      b.face('cement',[P(s,t-1.82,y-3.12),P(s,t+1.13,y-3.12),
        P(s,t+1.13,y-.46),P(s,t-1.82,y-.46)],0xa69c87)
    }
    for(let j=0;j<=10;j++){
      const s=(j/10-.5)*mitadL*2
      const frente=-f+.52,fondo=-f+2.51
      const y0=y-3.16+.034,y1=y-.356
      b.face('solid',[P(s-.26,frente,y0),P(s-.26,frente,y1),
        P(s+.26,frente,y1),P(s+.26,frente,y0)],0xb8ae9a)
      b.face('solid',[P(s-.26,fondo,y0),P(s-.26,fondo,y1),
        P(s-.26,frente,y1),P(s-.26,frente,y0)],0x938878)
      b.face('solid',[P(s+.26,frente,y0),P(s+.26,frente,y1),
        P(s+.26,fondo,y1),P(s+.26,fondo,y0)],0x9c9180)
    }
    if(piso<=2){
      const t=-f-.177
      const panel=(c,s,e,a,h,d=t)=>b.face('solid',[P(s,d,a),P(s,d,h),P(e,d,h),P(e,d,a)],c)
      // Muros de hormigón parcial en las bandas bajas del podio.
      const zonas=piso===1?[[-e,-e*.46],[-e*.37,e*.69],[e*.79,e]]:[[-e,-e*.24],[-e*.083,e*.37],[e*.55,e]]
      for(const [inicio,fin] of zonas){
        const ancho=fin-inicio,modulos=Math.ceil(ancho/3.7)
        const bajo=y-3.16+.12,alto=y-.39
        for(let k=0;k<modulos;k++){
          const a=inicio+k*ancho/modulos,E=inicio+(k+1)*ancho/modulos
          panel([0x9c9789,0xa5a094,0x918c80,0x9e9a8e][(piso+k)%4],a+.013,E-.014,bajo,alto)
          if(n===2&&E-a>.67){
            const s=a+.25+(k%3)*.17,h=bajo+.8+(k%3)*.29
            b.face('solid',[P(s,t-.006,h),P(s-.033,t-.006,alto-.027),
              P(s+.089,t-.006,alto-.027),P(s+.028,t-.006,h)],0x858174)
            if(k%3===0)panel(0x8d8b80,a+.136,a+.161,bajo+.37,alto-.135,t-.008)
            panel(0x877e6c,E-.071,E-.049,bajo,alto,t-.009)
            panel(0xa69c87,a+.042,E-.083,bajo+.11,bajo+.141,t-.005)
          }
        }
      }
    }
    if(piso>=2&&piso<=3){
      // El testero occidental deja la ranura detrás del canto de concreto.
      const s=e+.225,a=-f+.41,E=-f+mitadA*.69
      const bajo=y-3.13,h=y-.41,r=h-.58,H=h-.23
      const panel=(c,a,e,y,h,s)=>b.face('solid',[P(s,a,y),P(s,a,h),P(s,e,h),P(s,e,y)],c)
      panel(0xa69f91,a,E,bajo,r,s)
      panel(0xb1a99a,a,E,H,h,s)
      panel(0x514d45,a,E,r,H,s-.29)
      b.face('solid',[P(s-.29,a,r),P(s-.29,E,r),P(s,E,r),P(s,a,r)],0x8d8373)
      b.face('solid',[P(s,a,H),P(s,E,H),P(s-.29,E,H),P(s-.29,a,H)],0x776f62)
      if(n===2)for(let t=a+.63,k=0;t<E-.20;t+=.767,k++){
        const ancho=.043+.032*(k%4)
        b.face('solid',[P(s+.009,t-0.02,bajo+.40+.16*(k%4)),P(s+.009,t,r-.063),
          P(s+.009,t+ancho,r-.063),P(s+.009,t+ancho*.51,bajo+.43+.16*(k%4))],
          k%3===1?0x8f887b:0x978e80)
      }
    }
    if(piso===2){
      const s=testero-.011
      for(const [d,D] of [[-f,-f*.63],[-f*.46,f*.19],[f*.33,f*.82]]){
        b.face('solid',[P(s,d,y-3),P(s,D,y-3),P(s,D,y-.44),P(s,d,y-.44)],0x9f9580)
      }
    }
  }
}

function nivelesAbiertosObra100(b,altura,n){
  const x=1202.75,z=-1081.17,angulo=3.129196,base=altura(x,z)
  const u=Math.cos(angulo),v=Math.sin(angulo)
  const P=(s,t,y)=>{
    const X=x+s*u-t*v,Z=z+s*v+t*u
    return [X,y+base-altura(X,Z),Z]
  }
  const a=-29.6,e=28.7,d=-25.53,D=16.27
  for(let piso=5;piso<=7;piso++){
    const h=piso*3.16,y=h-.29
    b.face('solid',[P(a,d,y),P(a,d,h),P(e,d,h),P(e,d,y)],0xaaa698)
    b.face('solid',[P(a,d,h),P(a,D,h),P(e,D,h),P(e,d,h)],0xb2aea2)
    b.face('solid',[P(a,d,y),P(e,d,y),P(e,D,y),P(a,D,y)],0x85847a)
    b.face('solid',[P(e,d,y),P(e,d,h),P(e,D,h),P(e,D,y)],0xa6a297)
    for(let k=0;k<10;k++){
      const s=a+.27+k*(e-a-.54)/9
      for(const t of [d+.73,d+7.21,D-.68]){
        b.face('solid',[P(s-.214,t,h-3.26),P(s-.214,t,y),P(s+.219,t,y),P(s+.219,t,h-3.26)],0xa6a193)
        b.face('solid',[P(s+.219,t,h-3.26),P(s+.219,t,y),P(s+.219,t+.44,y),P(s+.219,t+.44,h-3.26)],0x8e8b80)
        if(n===2&&piso===6&&t===d+.73)
          b.rod('solid',0x6e675d,P(s+.118,t+.172,h),P(s+.118,t+.172,h+.59),.022,.019,6)
      }
    }
  }
}

function silosObra100(b,n,altura){
  // Reubicar el par sobre la explanada de equipos visible entre la grúa y el podio.
  const base=altura(1186.2,-1043.9)
  const p=(x,y,z)=>[x,y+base-altura(x,z),z]
  const rod=(m,c,a,e,r,R=r,s=n===2?8:6)=>b.rod(m,c,p(...a),p(...e),r,R,s)
  const amarillo=0xc2aa56,acero=0x737a74,azul=0x516d80
  for(const [x,z,h,r] of [[1184.6,-1043.17,8.48,1.17],[1189.24,-1044.30,7.73,.876]]){
    const caras=n===2?14:9
    rod('solid',0xc9c7ba,[x,2.16,z],[x,3.84,z],.22,r,caras)
    rod('solid',0xd5d4c9,[x,3.84,z],[x,h,z],r,r,caras)
    rod('solid',0xafb0a9,[x,h,z],[x,h+.23,z],r,r*.83,caras)
    for(const y of [4.03,5.07,6.26,h-.21])
      rod('solid',0x999e97,[x,y,z],[x,y+.072,z],r+.023,r+.023,caras)
    for(const [u,v] of [[-.71,-.64],[-.71,.64],[.71,-.64],[.71,.64]]){
      rod('solid',azul,[x+u,.16,z+v],[x+u,4.03,z+v],.079,.079,7)
      if(n===2)rod('solid',0x6d8291,[x+u,.59,z+v],[x-u,3.72,z+v],.043,.043,6)
    }
    for(const dx of [-.27,.27])
      rod('solid',amarillo,[x+dx,.38,z+r+.16],[x+dx,h+.82,z+r+.16],.035)
    if(n===2){
      for(let y=.61;y<h;y+=.32)
        rod('solid',amarillo,[x-.24,y,z+r+.171],[x+.24,y,z+r+.171],.024)
      for(let y=2.23;y<h-.2;y+=1.09)for(let j=0;j<6;j++){
        const q=a=>[x+.375*Math.cos(a),y,z+r+.13+.355*Math.sin(a)]
        rod('solid',amarillo,q(Math.PI*j/6),q(Math.PI*(j+1)/6),.017)
      }
    }
    const rueda=(j,y)=>[x+(r+.03)*Math.cos(j*2*Math.PI/12),y,z+(r+.03)*Math.sin(j*2*Math.PI/12)]
    for(let j=0;j<12;j++){
      rod('solid',amarillo,rueda(j,h+.78),rueda(j+1,h+.78),.033)
      if(j%2===0)rod('solid',acero,rueda(j,h+.22),rueda(j,h+.78),.028)
    }
  }
  for(const z of [-1045.71,-1044.87]){
    rod('solid',azul,[1182.91,4.11,z],[1190.97,4.11,z],.039)
    rod('solid',0x536d7f,[1182.91,5.02,z],[1190.97,5.02,z],.039)
    for(let x=1183.02;x<1190.86;x+=1.57){
      rod('solid',azul,[x,4.12,z],[x,5.02,z],.038)
      if(n===2)rod('solid',0x577385,[x,4.14,z],[Math.min(1190.97,x+1.57),5.0,z],.031)
    }
  }
  if(n===2)for(let x=1183.0;x<1190.96;x+=.265)
    rod('solid',0x6a777a,[x,4.136,-1045.70],[x,4.136,-1044.89],.02)
  rod('solid',0xc3c4b6,[1195.69,1.07,-1047.44],[1189.09,5.83,-1044.92],.162,.135)
  rod('solid',0xb9bdb1,[1192.72,1.29,-1048.42],[1184.63,6.29,-1043.86],.157,.125)
}

function casetaEquipos100(b,n){
  if(n!==2)return
  const x=1172.52,z=-1042.45
  const subida=.83
  for(const d of [-2.30,2.32])for(const D of [-1.24,1.25])
    b.box('solid',0x65665d,x+d,.47,z+D,.172,.84,.225)
  b.box('solid',0x797970,x,.92,z,5.37,.185,3.23)
  b.box('solid',0xc6c7bf,x,1.53+subida,z,5.29,2.79,3.15)
  b.box('solid',0x666e68,x,2.98+subida,z+.11,5.64,.177,3.54)
  b.box('solid',0xb8bcb1,x,3.041+subida,z+1.895,5.65,.064,.041)
  b.box('solid',0x848a81,x,2.91+subida,z-1.652,5.66,.066,.029)
  for(const [a,y,w,h] of [[x-.85,1.91,1.25,1.17],[x+1.30,1.79,.89,1.92]]){
    b.box('solid',0x535a54,a,y+subida,z+1.603,w+.056,h+.061,.061)
    b.box('solid',0x444e4b,a,y+subida,z+1.642,w-.031,h-.04,.034)
  }
  for(let x1=x-2.39;x1<x+2.50;x1+=.64){
    if(x1>x+.82&&x1<x+1.78)continue
    b.box('solid',0xa8ada6,x1,1.51+subida,z+1.59,.038,2.73,.030)
  }
  const escalera=x+1.31
  for(let k=0;k<6;k++){
    const y=.184+k*.139,z0=z+2.854-k*.221
    b.box('solid',0x767f78,escalera,y,z0,.96,.071,.237)
  }
  for(const v of [-.47,.47]){
    const X=escalera+v
    b.rod('solid',0x707b74,[X,.26,z+2.91],[X,.91,z+2.91],.024,.024,7)
    b.rod('solid',0x707b74,[X,.92,z+1.78],[X,1.61,z+1.78],.024,.024,7)
    b.rod('solid',0x707b74,[X,.91,z+2.91],[X,1.61,z+1.78],.031,.031,7)
  }
  const P=(x,y,z)=>[x,y,z]
  for(const x of [1174.54,1176.25])
    b.box('cement',0x9c9e91,x,3.88,-1039.67,.186,7.49,.23)
  for(const y of [5.82,6.68,7.18])
    b.rod('solid',0x6b6e62,P(1174.31,y,-1039.68),P(1176.54,y,-1039.68),.045,.045,7)
  b.box('solid',0x747b70,1175.38,5.29,-1039.60,.93,.99,.69)
  b.box('solid',0x656e65,1175.38,5.795,-1039.60,1.02,.10,.754)
  b.box('solid',0x5c645b,1175.38,4.79,-1039.60,1.015,.124,.733)
  for(let x=1175.01;x<1175.79;x+=.105)
    b.box('solid',0x868d82,x,5.26,-1039.23,.032,.63,.052)
  for(const x of [1175.13,1175.39,1175.66])
    b.rod('solid',0x72746a,P(x,5.80,-1039.60),P(x,6.053,-1039.60),.054,.036,7)
  const tramo=(t,y)=>P(1174.54+1.71*t,y-.46*Math.sin(Math.PI*t),-1039.61+.087*Math.sin(Math.PI*t))
  for(const y of [6.78,7.28])for(let j=0;j<8;j++)
    b.rod('solid',0x555b53,tramo(j/8,y),tramo((j+1)/8,y),.023,.023,6)
  const bucle=t=>P(1175.45+.43*Math.cos(t),5.81+.62*Math.sin(t),-1039.218)
  for(let j=0;j<12;j++){
    const a=Math.PI+j*Math.PI/12,e=a+Math.PI/12
    b.rod('solid',0x454941,bucle(a),bucle(e),.032,.032,7)
  }
}

function moduloOccidentalObra100(b,n){
  const x=1160.74,z=-1041.94
  b.box('solid',0xd3d1c9,x,1.68,z,4.07,3.03,2.71)
  b.box('solid',0xaaa9a1,x,3.218,z,4.17,.129,2.80)
  b.box('solid',0xe0ddd0,x,3.246,z+1.407,4.21,.071,.040)
  b.box('solid',0x70766c,x+.63,3.305,z-.02,1.42,.092,1.40)
  b.box('solid',0xaaa99e,x,.29,z,4.12,.19,2.77)
  const xt=x+.63,zt=z-.02
  b.rod('solid',0x444744,[xt,3.28,zt],[xt,4.46,zt],.663,.628,16)
  b.rod('solid',0x555754,[xt,4.46,zt],[xt,4.59,zt],.628,.516,16)
  b.rod('solid',0x3f4440,[xt,4.58,zt],[xt,4.68,zt],.136,.125,9)
  if(n===2){
    const q=(s,y,d)=>[x+s,y,z+d]
    for(let s=-1.92,j=0;s<1.89;s+=.142,j++){
      b.face('solid',[q(s+.046,.44,1.385),q(s+.046,3.15,1.385),q(s,3.15,1.356),q(s,.44,1.356)],0xa7a89f)
      b.face('solid',[q(s+.109,.44,1.385),q(s+.109,3.15,1.385),q(s+.046,3.15,1.385),q(s+.046,.44,1.385)],
        [0xe0ded4,0xd7d6ca,0xcecdc1][j%3])
    }
    for(let k=0;k<3;k++)
      b.rod('solid',0x646963,[xt,3.51+k*.285,zt-.008],[xt,3.57+k*.285,zt-.008],.676-k*.006,.674-k*.006,16)
  }
  // Alero de chapa bajo, entre módulos de obra y vallado.
  const cubierta=(x1,z1)=>[x1,2.39+.08*(z1+1038.7),z1]
  b.face('solid',[cubierta(1154.42,-1041.04),cubierta(1154.42,-1038.44),
    cubierta(1166.83,-1038.44),cubierta(1166.83,-1041.04)],0xcfcdc0)
  b.box('solid',0xb6b6ad,1160.62,2.488,-1038.45,12.41,.155,.14)
  if(n===2)for(let x=1154.54;x<1166.77;x+=.259)
    b.rod('solid',0xaeafa3,cubierta(x,-1041.04),cubierta(x,-1038.43),.027,.028,6)
}

function serviciosCicloruta100(b,n){
  if(n!==2)return
  const x=1169.18,z=-1030.05
  b.face('cement',[[x-1.17,.170,z-.66],[x-1.17,.170,z+.67],[x+1.16,.170,z+.67],[x+1.16,.170,z-.66]],
    0xa7a79d,[0,0,0,.72,1.22,.72,1.22,0])
  b.face('cement',[[x-1.25,.163,z-.65],[x-1.25,.163,z+.655],[x-1.17,.170,z+.67],[x-1.17,.170,z-.66]],
    0x9b9c90,[0,0,0,.72,.04,.72,.04,0])
  b.face('cement',[[x+1.16,.170,z-.66],[x+1.16,.170,z+.67],[x+1.23,.163,z+.65],[x+1.23,.163,z-.647]],
    0x979a8f,[0,0,0,.72,.04,.72,.04,0])
  b.rod('solid',0x74776f,[x+.28,.170,z+.30],[x+.28,.178,z+.30],.254,.253,15)
  b.rod('solid',0x4a504a,[x+.28,.177,z+.30],[x+.28,.184,z+.30],.213,.214,15)
}

function vegetacionPieOccidental100(b,n){
  const paleta=[0x546543,0x657e51,0x6b8151,0x798e5c,0x596f47]
  for(const [x,z,cantidad,escala] of [[1168.9,-1008.8,5,.67],[1164.9,-1009.25,9,.90],
    [1159.7,-1009.45,13,1.12],[1154.9,-1009.74,15,1.14]]){
    for(let j=0;j<cantidad;j++){
      const X=x+1.92*Math.sin(j*2.36),Z=z+1.19*Math.cos(j*2.36),h=(.64+.29*Math.sin(j*9.15)**2)*escala
      for(let k=0;k<(n===2?5:3);k++){
        const a=k*2.4+j*.8,u=Math.cos(a),v=Math.sin(a),ancho=.092+.023*(k%3)
        const e=[X+u*h*.61,h*(.52+.10*(k%3)),Z+v*h*.61]
        const p=[X+u*h*.34-v*ancho,h*.75,Z+v*h*.34+u*ancho]
        const q=[X+u*h*.34+v*ancho,h*.75,Z+v*h*.34-u*ancho]
        const hojita=[[X,.17,Z],p,e,q],color=paleta[(j+k)%paleta.length]
        b.face('solid',hojita,color)
        b.face('solid',[...hojita].reverse(),color)
      }
      if(j%5===0&&x<1166){
        for(let k=0;k<(n===2?10:6);k++){
          const a=k*2.4,r=.31+.25*Math.sin(k*3.6)**2,ancho=.19
          const u=Math.cos(a),v=Math.sin(a)
          const y=.63+(1-r)*h*.79
          const hojas=[[X+u*r*.36,y+.23,Z+v*r*.36],
            [X+u*r*.78-v*ancho,y+.10,Z+v*r*.78+u*ancho],
            [X+u*r*1.35,y-.23,Z+v*r*1.35],
            [X+u*r*.78+v*ancho,y+.10,Z+v*r*.78-u*ancho]]
          b.face('solid',hojas,paleta[(k+j)%5])
          b.face('solid',[...hojas].reverse(),paleta[(k+j)%5])
        }
      }
      if(n===2&&j%3===1){
        const y=h+.36,X1=X+.092,Z1=Z+.036
        b.rod('solid',0x62754a,[X,.17,Z],[X1,y,Z1],.021,.013,5)
        for(let k=0;k<5;k++){
          const a=k*Math.PI*.4
          b.rod('solid',k%2?0x8f81a3:0x847498,[X1,y-.048,Z1],
            [X1+.123*Math.cos(a),y+.092,Z1+.123*Math.sin(a)],.034,.042,5)
        }
      }
    }
  }
  b.rod('solid',0x796753,[1175.74,.17,-1010.82],[1175.71,.59,-1010.79],.22,.176,10)
  b.rod('solid',0x9f8c70,[1175.71,.583,-1010.79],[1175.71,.606,-1010.79],.167,.159,10)
}

function panelPendienteObra100(b,d,n,altura){
  const obra=d[1].find(([id])=>id===417684513)
  if(!obra||n!==2)return
  const [,pisos,,ring]=obra
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  // Tramo de cortina inmediatamente al este de la junta central.
  const a=[1218+(1251.6-1218)*.966,-1161+(-1127.6+1161)*.889]
  const e=[1218,-1161+(-1126.4+1161)*.889]
  const l=Math.hypot(e[0]-a[0],e[1]-a[1]),u=(e[0]-a[0])/l,v=(e[1]-a[1])/l
  const p=(s,y,d)=>{
    const x=a[0]+s*u+d*v,z=a[1]+s*v-d*u
    return [x,y+base-altura(x,z),z]
  }
  const y=.16+(pisos-2)*3.62
  const cuadro=(c,a,e,bajo,alto,vuelo)=>cara(b,'solid',c,p(a,bajo,vuelo),p(a,alto,vuelo),p(e,alto,vuelo),p(e,bajo,vuelo))
  const s=l*.33
  cuadro(0x3c464a,s,s+.99,y+.56,y+3.13,.046)
  cuadro(0x798380,s-.023,s+.006,y+.55,y+3.15,.051)
  cuadro(0x65706d,s+.988,s+1.024,y+.55,y+3.15,.051)
}

function pastoExpuestoAlOeste100(b,n){
  const x=1156.43,z=-1021.98,u=.9999,v=.009
  const puntos=[[-.27,6.19],[.43,6.27],[.73,6.63],[.46,6.81],[-.28,6.63]]
  const P=(s,d)=>[x+s*u-d*v,.185,z+s*v+d*u]
  for(const [inicio,largo] of [[.18,2.88],[4.71,3.19],[10.08,2.58]]){
    const pos=puntos.map(([s,d])=>P(inicio+s*largo,d))
    for(let j=1;j<pos.length-1;j++)
      b.face('grass',[pos[0],pos[j+1],pos[j]],0x78885d)
    if(n===2)for(let s=inicio+.13;s<inicio+largo*.6;s+=.31){
      const [x,,z]=P(s,6.51)
      for(let j=0;j<3;j++){
        const a=j*2.39+s
        const vertices=[[x-.014,.187,z+.024],[x+.103*Math.cos(a),.271+j*.027,z+.103*Math.sin(a)],[x+.023,.187,z-.017]]
        b.face('solid',vertices,0x829068)
        b.face('solid',[...vertices].reverse(),0x829068)
      }
    }
  }
}

function pieTaludObra100(b){
  // Ajuste local de acabado. El sardinel y las barreras conservan su geometría.
  const ejes=[[1179.21,-1021.93],[1180,-1021.9],[1212.7,-1023],[1239.15,-1024.94]]
  const colores=[0x798465,0x798263,0x7a8464,0x788366]
  for(let j=1;j<ejes.length;j++){
    const [[x,z],[X,Z]]=ejes.slice(j-1,j+1)
    const dx=X-x,dz=Z-z,l=Math.hypot(dx,dz),u=dx/l,v=dz/l
    const P=(s,d)=>[x+u*s-v*d,.321,z+v*s+u*d]
    const piezas=Math.ceil(l/1.07)
    for(let k=0;k<piezas;k++){
      const a=k*l/piezas,e=(k+1)*l/piezas
      const ancho=s=>3.89+.038*Math.sin((x+s)*.48)
      b.face('grass',[P(a,6.36),P(e,6.36),P(e,ancho(e)),P(a,ancho(a))],colores[(k+j)%4],
        [(x+a)*.53,1.47,(x+e)*.53,1.47,(x+e)*.53,0,(x+a)*.53,0])
    }
  }
}

function registroTalud100(b){
  // Doble tapa apoyada en la pendiente y situada al oeste del punto.
  const x=1206.20,z=-1012.21,a=-.018
  const u=Math.cos(a),v=Math.sin(a)
  const p=(s,t,y)=>[x+s*u-t*v,y,z+s*v+t*u]
  const tapa=(c,a,e,d,D,h)=>b.face('solid',[p(a,d,h),p(a,D,h),p(e,D,h),p(e,d,h)],c)
  tapa(0xc1b9a8,-1.21,1.21,-.71,.71,.201)
  tapa(0x535954,-.99,.99,-.54,.54,.212)
  for(const [a,e] of [[-.925,-.028],[.028,.925]]){
    tapa(0x777b73,a,e,-.471,.471,.218)
    for(const s of [a+.22,e-.23])
      tapa(0x4a514b,s,s+.051,-.132,.137,.224)
  }
}

const pilares = [
  [1241.260,-1003.074], [1253.734,-1010.213],
  [1261.134,-1002.811], [1273.692,-1009.997],
  [1308.833,-1002.179], [1308.805,-1000.079],
  [1327.020,-999.711], [1326.274,-997.747],
  [1313.586,-1007.465], [1313.608,-1009.565]
]

function pinturaPuente(b,altura) {
  for(const [x,z] of pilares){
    const suelo=altura(x,z)
    const P=(dx,y,dz)=>[x+dx,y+suelo-altura(x+dx,z+dz),z+dz]
    const X=.618,Z=.727
    const esquinas=[[-X,-Z],[X,-Z],[X,Z],[-X,Z]]
    for(const [c,y,h] of [[0x9a453e,.23,.56],[0x426684,.56,.94],[0xc5a045,.94,1.70]]){
      for(let i=0;i<esquinas.length;i++){
        const [x,z]=esquinas[i],[X,Z]=esquinas[(i+1)%esquinas.length]
        cara(b,'solid',c,P(x,y,z),P(x,h,z),P(X,h,Z),P(X,y,Z))
      }
    }
  }
}

const letrasItau = [
  [[0,0],[0,1]],
  [[.58,.16],[.58,.9]], [[.35,.72],[.84,.72]], [[.58,.16],[.65,.05],[.83,.05]],
  [[1.69,.04],[1.69,.76],[1.28,.76],[1.1,.60],[1.1,.24],[1.25,.06],[1.50,.06],[1.69,.28]],
  [[1.99,.75],[1.99,.19],[2.14,.05],[2.39,.05],[2.55,.22],[2.55,.77]], [[2.55,.22],[2.55,.04]],
  [[2.18,.91],[2.40,1.09]]
]

function letrasTorre(b,p,largo){
  const escala = 1.42
  const margen = 4.8
  for (const forma of letrasItau) for (let i=1;i<forma.length;i++) {
    const [a,y] = forma[i-1]
    const [c,h] = forma[i]
    const dx = (c-a)*escala
    const dy = (h-y)*escala
    const L = Math.hypot(dx,dy)
    const ox = -dy/L*.087
    const oy = -dx/L*.087
    const s = margen + 2.65*escala - a*escala
    const e = s-dx
    if (s > largo || e > largo) continue
    const H = 58.52
    cara(b,'solid',0xe8e7dc,p(s-ox,H+y*escala-oy,.17),p(s+ox,H+y*escala+oy,.17),
      p(e+ox,H+h*escala+oy,.17),p(e-ox,H+h*escala-oy,.17))
  }
}

function torreItau(b,anillo,altura,T,n,mats){
  if(!mats.vidrioItau100)mats.vidrioItau100=new T.MeshPhongMaterial({
    vertexColors:true,envMap:mats.env??null,combine:T.MixOperation,
    reflectivity:.18,specular:0x333f43,shininess:46
  })
  const h = 61.7
  const terreno = anillo.map(([x,z])=>altura(x,z))
  const base = (Math.max(...terreno)+Math.min(...terreno))*.5
  for (let i=0;i<anillo.length;i++) {
    const [x,z]=anillo[i]
    const [X,Z]=anillo[(i+1)%anillo.length]
    const L=Math.hypot(X-x,Z-z)
    const u=(X-x)/L
    const v=(Z-z)/L
    const p=(s,y,d=0)=>{
      const a=x+u*s+v*d
      const c=z+v*s-u*d
      return [a,y+(base-altura(a,c))*Math.min(1,Math.max(0,y/6)),c]
    }
    const panel=(m,tono,a,c,y,H,d=0)=>cara(b,m,tono,p(a,y,d),p(a,H,d),p(c,H,d),p(c,y,d))
    const principal = i===3
    const claro = [0,1,2,15,16].includes(i)
    if(L<8 || claro){
      panel('solid',claro?0xd3d2c9:0x434a4d,0,L,.1,h)
      if(claro&&n===2)for(let y=3.62;y<h-.22;y+=3.19)
        panel('solid',0xa5a89f,.03,L-.03,y,y+.027,.013)
      continue
    }
    const inicio = principal ? 3.9 : .69
    if(principal){
      panel('solid',0xd7d5cb,0,inicio,.04,h,.12)
      if(n===2){
        for(let y=3.62;y<h-.22;y+=3.19)panel('solid',0x9b9f96,0,inicio,y,y+.026,.132)
        panel('solid',0xb3b6ac,inicio*.53-.018,inicio*.53+.018,.48,h-.18,.139)
      }
    }
    else panel('solid',0x383e40,0,inicio,.1,h)
    const techo=h-4.10, arranque=4.04, filas=17
    const altoFila=(techo-arranque)/filas
    const columnas=Math.max(3,Math.round((L-inicio)/2.31))
    const paso=(L-inicio)/columnas
    const muro=0x31393b
    panel('solid',principal?0x455457:0x6a7678,inicio,L,techo,h,.075)
    panel('solid',0x31363b,inicio,L,.10,arranque,.018)
    for(let piso=0;piso<filas;piso++){
      const y=arranque+piso*altoFila
      const bajo=y+.31,alto=y+altoFila-.35
      panel('solid',muro,inicio,L,y,bajo,0)
      panel('solid',muro,inicio,L,alto,y+altoFila,0)
      for(let j=0;j<columnas;j++){
        const a=inicio+j*paso+.28,c=a+paso-.56,retranqueo=n?-.42:-.09
        const desde=j===0?inicio:a-.56
        panel('solid',muro,desde,a,bajo,alto,0)
        if(j===columnas-1)panel('solid',muro,c,L,bajo,alto,0)
        const tonos=[0x687b85,0x637782,0x70858b,0x697d85]
        panel(n===2?'vidrioItau100':'solid',tonos[(piso+2*j)%tonos.length],a,c,bajo,alto,retranqueo)
        if(n===2&&principal)
          panel('solid',0x5b676b,(a+c)*.5-.021,(a+c)*.5+.023,bajo,alto,retranqueo+.041)
        if(n===2){
          cara(b,'solid',0x3c4647,p(a,bajo,0),p(a,alto,0),p(a,alto,retranqueo),p(a,bajo,retranqueo))
          cara(b,'solid',0x3f494a,p(c,bajo,retranqueo),p(c,alto,retranqueo),p(c,alto,0),p(c,bajo,0))
          cara(b,'solid',0x525b5b,p(a,bajo,retranqueo),p(c,bajo,retranqueo),p(c,bajo,0),p(a,bajo,0))
          cara(b,'solid',0x353c3d,p(a,alto,0),p(c,alto,0),p(c,alto,retranqueo),p(a,alto,retranqueo))
        }
      }
    }
    if ((principal||i===14) && n) letrasTorre(b,p,L)
  }
  const contorno=anillo.map(([x,z])=>new T.Vector2(x,z))
  for(const indices of T.ShapeUtils.triangulateShape(contorno,[])){
    const [a,c,e]=indices.map(i=>[anillo[i][0],h+base-terreno[i],anillo[i][1]])
    const vertical=(c[2]-a[2])*(e[0]-a[0])-(c[0]-a[0])*(e[2]-a[2])
    b.face('cement',vertical>0?[a,c,e]:[a,e,c],0x82837e)
  }
}

function cerramientoLadera(b,altura,n){
  // La línea peatonal oriental de 5_-4 fija la rasante y el giro de la cerca.
  const eje=[[1324.2,-1094],[1323.9,-1066],[1323.1,-1048],[1320.1,-1033],[1318.2,-1023]]
  for(let i=1;i<eje.length;i++){
    const [x,z]=eje[i-1]
    const [X,Z]=eje[i]
    const dx=X-x
    const dz=Z-z
    const largo=Math.hypot(dx,dz)
    const tramos=Math.max(1,Math.round(largo/5.2))
    const paso=largo/tramos
    const p=(s,y,d)=>{
      const a=x+s*dx/largo+d*dz/largo
      const c=z+s*dz/largo-d*dx/largo
      const acera=altura(a-1.5,c)
      return [a,y+acera-altura(a,c),c]
    }
    const panel=(m,tono,a,c,y,H,d)=>cara(b,m,tono,p(c,y,d),p(c,H,d),p(a,H,d),p(a,y,d))
    for(let j=0;j<tramos;j++){
      const a=j*paso
      const c=(j+1)*paso
      const tono=[0xd5d3c8,0xcac9c0,0xd8d4c9][(i+j)%3]
      panel('solid',tono,a,c,.08,1.07,-.14)
      cara(b,'solid',0xbfc0b8,p(a,1.07,-.14),p(c,1.07,-.14),p(c,1.07,.14),p(a,1.07,.14))
      if(n){
        panel('solid',0xa09f93,a,c,.04,.18,-.17)
        const s=a+paso*.5
        panel('brick',0xb59b87,s-.42,s+.42,.46,.98,-.166)
      }
    }
  }
}

function balizaRefugio(b){
  // Punta entre los dos bordillos del refugio de la bifurcación.
  const x=1284.64,z=-1058.42
  b.box('solid',0x696764,x,.79,z,.068,1.44,.068)
  b.box('solid',0x41403b,x,1.47,z,.68,.43,.057)
  const y=1.47
  for(const lado of [-1,1]){
    const p=(u,v)=>[x+u,y+v,z+lado*.034]
    const amarillo=[p(-.31,-.185),p(.31,-.185),p(.31,.185),p(-.31,.185)]
    b.face('solid',lado>0?amarillo:amarillo.reverse(),0xd6aa43)
    const trazo=(u,v)=>[x+u,y+v,z+lado*.037]
    for(const a of [-.22,.045]){
      const superior=[trazo(a+.15,0),trazo(a+.24,0),trazo(a+.085,.15),trazo(a,.15)]
      const inferior=[trazo(a,-.15),trazo(a+.085,-.15),trazo(a+.24,0),trazo(a+.15,0)]
      b.face('solid',lado>0?superior:superior.reverse(),0x282823)
      b.face('solid',lado>0?inferior:inferior.reverse(),0x282823)
    }
  }
}

const ladrilloInstitucional100=0xad775f

function frenteCarreraOctava100(b,predio,n,altura,T){
  const [id,pisosMapa,,ring]=predio
  const bajo=id===2052984006,norte=id===1472725587||bajo
  const claro=norte?0xb9bcb7:0xc9c8bd,ladrillo=ladrilloInstitucional100,vidrio=0x576771
  const cotas=ring.map(p=>altura(...p))
  const base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const pisos=norte?Math.min(5,pisosMapa):pisosMapa
  const paso=bajo?3.14:norte?3.25:3.07
  const alto=pisos*paso+.46
  const area=T.ShapeUtils.area(ring.map(p=>new T.Vector2(...p)))
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length]
    const l=Math.hypot(X-x,Z-z)
    if(l<.01)continue
    const u=(X-x)/l,v=(Z-z)/l,s=area>0?1:-1
    const p=(a,y,d=0)=>P(x+u*a+s*v*d,y,z+v*a-s*u*d)
    const paño=(m,c,a,e,y,h,d=0)=>{
      const v=[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)]
      const uv=[a/1.8,y/1.8,a/1.8,h/1.8,e/1.8,h/1.8,e/1.8,y/1.8]
      b.face(m,s===1?v:v.reverse(),c,m==='brick'?(s===1?uv:[...uv.slice(6),...uv.slice(4,6),...uv.slice(2,4),...uv.slice(0,2)]):undefined)
    }
    paño('cement',claro,0,l,-.48,.32)
    if(bajo)paño('solid',0xa7a89d,0,l,alto-.43,alto+.09,.17)
    if(l<1.75){paño('cement',claro,0,l,.32,alto);continue}
    const columnas=Math.max(1,Math.round(l/(norte?3.3:3.8)))
    const w=l/columnas
    const balcones=!norte&&s*u>.75&&l>8
    for(let piso=0;piso<pisos;piso++){
      const y=.32+piso*paso
      const dintel=y+paso-(norte?.73:.49)
      paño(norte?'brick':'cement',norte?ladrillo:claro,0,l,y,y+(norte?.93:.67))
      if(bajo&&piso===1&&s*u<-.38)paño('cement',0xa6a69a,0,l,y+.82,y+.94,.19)
      paño(norte?'brick':'cement',norte?ladrillo:claro,0,l,dintel,y+paso,norte?.037:.18)
      if(balcones&&piso>1){
        const a=.28,e=l-.28,d=n===2?.72:.36
        paño('cement',claro,a,e,y+.33,y+.53,d)
        paño('solid',0x778780,a,e,y+.53,y+1.32,d-.019)
        paño('solid',0x767b76,a,e,y+1.32,y+1.39,d)
        const v=[p(a,y+.53,0),p(a,y+.53,d),p(e,y+.53,d),p(e,y+.53,0)]
        b.face('cement',s===1?v:v.reverse(),0xb5b4aa)
      }
      for(let c=0;c<columnas;c++){
        const a=c*w,e=a+w,marco=norte?w*.063:Math.min(.48,w*.19)
        const inicio=y+(norte?.93:.67)
        paño(norte?'brick':'cement',norte?ladrillo:claro,a,a+marco,inicio,dintel)
        paño(norte?'brick':'cement',norte?ladrillo:claro,e-marco,e,inicio,dintel)
        paño(norte?'solid':'glass',norte?0x53605f:vidrio,a+marco,e-marco,inicio,dintel,-.16)
        if(n===2){
          paño('solid',0x454d4e,(a+e)*.5-.023,(a+e)*.5+.023,inicio,dintel,-.129)
          if(norte)for(const q of [a+marco,e-marco-.038])
            paño('solid',0x4a504d,q,q+.039,inicio,dintel,-.029)
        }
      }
    }
    paño('cement',claro,0,l,alto-.15,alto+.15,.09)
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const v=tri.map(i=>P(ring[i][0],alto,ring[i][1]))
    const [a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x9d9c92)
  }
  if(!bajo&&norte){
    const x=995.5,z=-1118.2,y=alto+.11
    const Pt=(a,s,t)=>P(x+a,y+s,z+t)
    for(let j=0;j<6;j++){
      const a=.57*j,e=.57*(j+1),c=j%2?0xe2ddd0:0xa64d46
      for(const d of [-.19,.19]){
        b.rod('solid',c,Pt(d,a,-.14),Pt(d,e,-.14),.022,.019,6)
        if(n===2)b.rod('solid',c,Pt(d,a,-.14),Pt(-d,e,-.14),.013,.009,5)
      }
    }
    b.rod('solid',0xaaaaa3,Pt(0,3.30,-.13),Pt(0,4.23,-.13),.033,.016,7)
    if(n===2){
      const peri=(u,v,h)=>P(997.7+u,alto+h,-1115.1+v)
      for(const [u,v] of [[-1.19,-1.12],[1.19,-1.12],[1.19,1.12],[-1.19,1.12]])
        b.rod('solid',0x777d76,peri(u,v,.02),peri(u,v,1.59),.032,.032,6)
      for(let u=-1.19;u<1.20;u+=.33)
        b.rod('solid',0x858a80,peri(u,-1.19,1.57),peri(u,1.19,1.57),.023,.021,6)
      for(let j=0;j<3;j++){
        const q=-.83+j*.83
        b.rod('solid',0x848b80,Pt(q,3.26,-.14),Pt(q,3.66,-.14),.014,.014,6)
      }
      b.rod('solid',0x848b80,Pt(-.96,3.39,-.14),Pt(.96,3.39,-.14),.023,.021,6)
    }
  }
}

const letrasHotel100={
  N:[[[0,0],[0,1],[.68,0],[.68,1]]],
  H:[[[0,0],[0,1]],[[0,.5],[.68,.5]],[[.68,0],[.68,1]]],
  C:[[[.68,.90],[.53,1],[.17,1],[0,.82],[0,.18],[.17,0],[.53,0],[.68,.11]]],
  O:[[[.16,0],[0,.18],[0,.82],[.16,1],[.53,1],[.69,.82],[.69,.18],[.53,0],[.16,0]]],
  L:[[[0,1],[0,0],[.68,0]]],
  E:[[[.68,1],[0,1],[0,0],[.68,0]],[[0,.51],[.54,.51]]],
  T:[[[0,1],[.68,1]],[[.34,1],[.34,0]]],
  I:[[[.34,1],[.34,0]]]
}

function rotuloHotel100(b){
  // Aristas del cuerpo alto de vidrio de la ficha WTC, según dist/torres.js.
  for(const [[x,z],[X,Z]] of [[[924.2,-957.8],[951.3,-956.8]],[[966.7,-947.4],[1005.6,-946.7]]]){
    const largo=Math.hypot(X-x,Z-z),u=(X-x)/largo,v=(Z-z)/largo
    const p=(a,y,d)=>[X-a*u+d*v,y,Z-a*v-d*u]
    const base=52.20,inicio=largo*.50-7.60
    for(const [texto,altura,ancho,a,y,tinta,d] of [
      ['NH',1.37,1.16,inicio+.29,base+.57,0xf4f1e9,.43],
      ['NH COLLECTION',1.35,.94,inicio+2.89,base+.58,0xe8e9e1,.43]
    ]){
      let avance=a
      for(const letra of texto){
        for(const tramo of letrasHotel100[letra]??[])for(let k=1;k<tramo.length;k++){
          const [s,h]=tramo[k-1],[e,H]=tramo[k]
          const a=avance+s*ancho,c=avance+e*ancho,Y=y+h*altura,Z=y+H*altura
          const largo=Math.hypot(c-a,Z-Y)
          const u=(Z-Y)*.063/largo,v=(a-c)*.063/largo
          cara(b,'solid',tinta,p(c+u,Z+v,d),p(c-u,Z-v,d),p(a-u,Y-v,d),p(a+u,Y+v,d))
        }
        avance+=ancho*.90
      }
    }
    const a=inicio-.06,e=inicio+2.20,y=base+.24,h=base+2.24
    cara(b,'solid',0xa92f3b,p(e,y,.31),p(e,h,.31),p(a,h,.31),p(a,y,.31))
  }
}

const letrasCentroComercial100={
  ...letrasHotel100,
  W:[[[0,1],[.17,0],[.35,.66],[.52,0],[.69,1]]],
  R:[[[0,0],[0,1],[.49,1],[.68,.83],[.68,.66],[.49,.51],[0,.51]],[[.39,.51],[.70,0]]],
  D:[[[0,0],[0,1],[.42,1],[.69,.78],[.69,.23],[.43,0],[0,0]]],
  A:[[[0,0],[.34,1],[.69,0]],[[.13,.37],[.56,.37]]],
  B:[[[0,0],[0,1],[.49,1],[.67,.84],[.67,.69],[.46,.52],[0,.52]],[[.46,.52],[.68,.35],[.68,.15],[.48,0],[0,0]]],
  G:[[[.68,.88],[.52,1],[.16,1],[0,.79],[0,.20],[.16,0],[.53,0],[.68,.13],[.68,.48],[.36,.48]]]
}

function rotuloWTC100(b,ring,altura){
  const [x,z]=ring[8],[X,Z]=ring[9]
  const l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l
  const base=altura(x+u*l*.5,z+v*l*.5)
  const P=(s,y,p=.25)=>{
    const a=x+u*s+v*p,c=z+v*s-u*p
    return [a,y+base-altura(a,c),c]
  }
  const a=l*.20,e=l*.80,y=6.12,h=7.36
  cara(b,'solid',0xe1e1d8,P(a,y),P(a,h),P(e,h),P(e,y))
  const panelBase=l*.041,panelFin=l*.173
  cara(b,'solid',0x343635,P(panelBase,1.62,.29),P(panelBase,3.12,.29),P(panelFin,3.12,.29),P(panelFin,1.62,.29))
  cara(b,'solid',0x242b2c,P(panelBase+.07,1.70,.30),P(panelBase+.07,3.04,.30),P(panelFin-.07,3.04,.30),P(panelFin-.07,1.70,.30))
  const tinta=0x242726
  const trazo=(s,y,t,h,r=.024)=>{
    const l=Math.hypot(t-s,h-y)
    const x=(h-y)*r/l,z=(s-t)*r/l
    const punto=(s,y)=>P(s,y+2.96,.268)
    cara(b,'solid',tinta,punto(s+x,y+z),punto(s-x,y-z),punto(t-x,h-z),punto(t+x,h+z))
  }
  for(const centro of [e-.62,e-1.13]){
    for(const [rx,ry] of [[.29,.303],[.139,.303],[.29,.104]]){
      for(let k=0;k<16;k++){
        const a=k*Math.PI/8,t=(k+1)*Math.PI/8
        trazo(centro+rx*Math.cos(a),3.81+ry*Math.sin(a),centro+rx*Math.cos(t),3.81+ry*Math.sin(t),.012)
      }
    }
    trazo(centro-.288,3.81,centro+.288,3.81,.010)
  }
  let cursor=e-1.72
  for(const letra of 'WORLD TRADE CENTER BOGOTÁ'){
    for(const tramo of letrasCentroComercial100[letra==='Á'?'A':letra]??[])
      for(let k=1;k<tramo.length;k++){
        const [a,y]=tramo[k-1],[e,h]=tramo[k]
        trazo(cursor-a*.46,3.56+y*.52,cursor-e*.46,3.56+h*.52)
      }
    if(letra==='Á')trazo(cursor-.138,4.095,cursor-.231,4.172)
    cursor-=letra===' '?.24:.43
  }
}

function frenteInstitucional100(b,n){
  const x=1004.1,z=-1064.8,X=1057.2,Z=-1062.9
  const l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l
  const P=(s,y,d=0)=>[x+s*u-v*d,y,z+s*v+u*d]
  const ladrillo=ladrilloInstitucional100
  for(const [a,e] of [[0,23.8],[29.4,l]]){
    for(let s=a;s<e-.05;s+=4.0){
      const f=Math.min(e,s+4.0),p=(a,h,d)=>P(a,h,d)
      cara(b,'brick',ladrillo,p(f,.105,.04),p(f,.88,.04),p(s,.88,.04),p(s,.105,.04))
      cara(b,'brick',ladrillo,p(s,.105,-.23),p(s,.88,-.23),p(f,.88,-.23),p(f,.105,-.23))
      cara(b,'cement',0xaaa196,p(s,.88,-.23),p(s,.88,.04),p(f,.88,.04),p(f,.88,-.23))
      b.box('brick',ladrillo,...P(s,.91,-.10),.43,1.62,.42,Math.atan2(v,u))
      b.box('cement',0xb5aa9a,...P(s,1.76,-.10),.52,.102,.51,Math.atan2(v,u))
      for(const y of [1.0,1.65])b.rod('solid',0x979c93,P(s+.21,y),P(f-.04,y),.023,.023,6)
      for(let q=s+.38;q<f-.13;q+=n===2?.24:.55)
        b.rod('solid',0x959b92,P(q,1.0),P(q,1.65),.011,.011,5)
    }
  }
}

function terrazaWTC100(b,n,altura){
  // Cubierta del ala de oficinas, a las cotas del WTC de dist/torres.js.
  const x=1023.1,z=-939.8,alto=40.67,base=altura(x,z)
  const P=(a,r,y)=>{
    const X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r
    return [X,y+base-altura(X,Z),Z]
  }
  const N=n===2?22:12
  for(let j=0;j<N;j++){
    const a=j*Math.PI*2/N,e=(j+1)*Math.PI*2/N
    cara(b,'cement',0xa4a59d,P(e,3.2,alto),P(e,3.2,alto+.33),P(a,3.2,alto+.33),P(a,3.2,alto))
    b.face('cement',[P(e,3.2,alto+.334),P(a,3.2,alto+.334),P(0,0,alto+.334)],0xa9aaa1)
    if(n===2){
      b.rod('solid',0x686e69,P(a,3.06,alto+.32),P(a,3.06,alto+1.37),.024,.024,6)
      b.rod('solid',0x686e69,P(a,3.06,alto+1.37),P(e,3.06,alto+1.37),.023,.023,6)
    }
  }
  if(n===2)for(let i=0;i<5;i++){
    const a=.28+i*.46
    b.rod('solid',0x787d73,P(a,2.93,alto+1.37),P(Math.PI*2-a,2.93,alto+1.37),.032,.032,6)
  }
}

function accesoObraOctava100(b,n){
  const P=(x,y,z)=>[x,y,z]
  for(let x=1006.4;x<1024.1;x+=.46){
    const z=-1034.21+(x-1010)*.043
    b.face('paint',[P(x,.226,z),P(x+.38,.226,z+.018),P(x+.38,.226,z-.20),P(x,.226,z-.218)],0xcdb761)
  }
  for(const [x,z] of [[1006.44,-1040.77],[1008.02,-1040.71],[1009.61,-1040.64]]){
    b.rod('cement',0xacada4,P(x,.18,z),P(x,.54,z),.31,.31,n===2?13:7)
  }
  if(n===2){
    const x=1010.1,z=-1039.6
    b.rod('solid',0x62665f,P(x,.15,z),P(x,1.69,z),.033,.032,6)
    b.box('solid',0xd08446,x,1.35,z,.84,.40,.039)
    const J=(a,y)=>P(x+a,1.35+y,z+.023)
    for(const [a,y,e,h] of [[-.28,0,.26,0],[.26,0,.11,.094],[.26,0,.11,-.094]])
      b.rod('solid',0x594334,J(a,y),J(e,h),.021,.021,5)
    const z1=-1040.89
    for(let j=0;j<8;j++){
      const q=1012.50+j*.26
      b.box('solid',j%2?0xbe544c:0xdad7ce,q,.69,z1,.27,.15,.061)
    }
    for(const q of [1012.54,1014.31])
      b.rod('solid',0x606258,P(q,.17,z1),P(q,.79,z1),.029,.029,6)
  }
}

function fachadaCiti100(b,predio,n,altura,T){
  const [,pisos,,ring]=predio, paso=3.44,alto=.38+pisos*paso
  const cotas=ring.map(p=>altura(...p))
  const base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const area=T.ShapeUtils.area(ring.map(p=>new T.Vector2(...p)))
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.9)),z]
  const ladrillo=0xd1a28a,cobre=0x637d75
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.06)continue
    const u=(X-x)/l,v=(Z-z)/l,s=area>0?1:-1
    const p=(a,y,d=0)=>P(x+u*a+s*v*d,y,z+v*a-s*u*d)
    const panel=(m,c,a,e,y,h,d=0)=>{
      const v=[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)]
      const uv=[a*.52,y*.55,a*.52,h*.55,e*.52,h*.55,e*.52,y*.55]
      b.face(m,s===1?v:v.reverse(),c,s===1?uv:[...uv.slice(6),...uv.slice(4,6),...uv.slice(2,4),...uv.slice(0,2)])
    }
    panel('brick',ladrillo,0,l,-.43,alto-.59)
    panel('solid',cobre,0,l,alto-.58,alto+.35,.072)
    if(l<2.05)continue
    const M=Math.max(1,Math.round(l/3.72)),w=l/M
    for(let k=0;k<pisos;k++){
      const y=.63+k*paso
      for(let j=0;j<M;j++){
        const a=w*(j+.155),e=w*(j+.84)
        panel('solid',0x54626a,a,e,y,y+1.86,.015)
        if(n===2&&s*u>.70){
          panel('solid',0x919a94,(a+e)*.5-.025,(a+e)*.5+.025,y,y+1.86,.035)
          panel('cement',0x9d958b,a-.024,e+.024,y-.10,y-.015,.066)
        }
      }
    }
    if(n===2&&(i===4||i===41)){
      const a=l*(i===41?.84:.48),y=alto-2.18,escala=i===41?1.18:1.57,d=.139
      const Q=(x,h)=>p(a-s*x*escala,y+h*escala,d)
      const blanco=0xf6f6f0,rojo=0xd94243
      const trazo=(p1,p2,c,r)=>b.rod('solid',c,Q(...p1),Q(...p2),r,r,7)
      const letras=[
        [[.53,.70],[.41,.78],[.21,.78],[.06,.64],[.04,.33],[.19,.16],[.41,.16],[.54,.25]],
        [[.74,.18],[.74,.77]],[[.74,.89],[.74,.98]],
        [[1.11,.98],[1.11,.31],[1.20,.18],[1.40,.17]],[[.96,.75],[1.39,.75]],
        [[1.62,.17],[1.62,.77]],[[1.62,.89],[1.62,.98]]
      ]
      for(const letra of letras)for(let k=1;k<letra.length;k++)trazo(letra[k-1],letra[k],blanco,.054)
      const arco=t=>[.68+.98*t,1.03+.30*Math.sin(t*Math.PI)]
      for(let k=0;k<12;k++)trazo(arco(k/12),arco((k+1)/12),rojo,.071)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const v=tri.map(i=>P(ring[i][0],alto,ring[i][1]))
    const [a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x758780)
  }
}

function porticoWTC100(b,ring,altura,n){
  const [x,z]=ring[8],[X,Z]=ring[9]
  const l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l
  const base=altura(x+u*l*.5,z+v*l*.5)
  const P=(s,y,d)=>{
    const X=x+s*u+v*d,Z=z+s*v-u*d
    return [X,y+base-altura(X,Z),Z]
  }
  for(const a of [l*.24,l*.50,l*.75]){
    for(const s of [-1,1])
      b.rod('solid',0x444a4a,P(a,.17,.41),P(a+s*1.18,5.42,.56),.14,.14,n===2?8:5)
  }
  b.rod('solid',0x5b6261,P(l*.18,5.42,.52),P(l*.81,5.42,.52),.16,.16,6)
}

function plazaParaderoOccidental100(b,n){
  const P=(x,y,z)=>[x,y,z+(x-973)*.037]
  const grises=[0xa5a39b,0xadaba3,0xb0aaa0]
  for(let x=971.6;x<989.2;x+=.64){
    const e=Math.min(x+.64,989.2)
    for(let j=0;j<5;j++){
      const z=-1032.52-j*.47,c=j%4===0?0xac7d69:grises[(Math.floor(x*5)+j)%3]
      b.face('pavers',[P(x,.232,z),P(e,.232,z),P(e,.232,z-.446),P(x,.232,z-.446)],c,
        [x*.92,0,e*.92,0,e*.92,.62,x*.92,.62])
    }
  }
  for(const x of [975.7,986.3]){
    b.box('cement',0xafaea4,...P(x,.71,-1035.46),1.54,.143,.47,.037)
    for(const a of [-.59,.59])b.box('cement',0xa5a69c,...P(x+a,.43,-1035.46),.18,.47,.38,.037)
  }
  if(n===2){
    b.box('solid',0x92765d,...P(983.22,.45,-1035.64),.77,.42,.58,.037)
    for(let j=0;j<5;j++)b.box('solid',0xa18465,...P(982.92+j*.13,.68,-1035.64),.085,.04,.57,.037)
  }
}

function aletasEdificioDetrás100(b,n,altura){
  const alturaPlanta=3.68,x=1010.0,z=-953.6,u=27.8,v=.4
  const base=altura(1023,-940)
  const p=(s,y,d)=>[x+u*s,y+base-altura(x+u*s,z+v*s+d),z+v*s+d]
  for(const s of n===2?[.025,.068,.112,.73,.78,.84,.89,.94]:[.025,.112,.73,.84,.94]){
    const a=s-.006,e=s+.006,h=11*alturaPlanta+.13, y=2*alturaPlanta+.16
    cara(b,'solid',0xd4d6d3,p(a,y,-.51),p(a,h,-.51),p(e,h,-.51),p(e,y,-.51))
    cara(b,'solid',0xb0b8b7,p(e,y,-.02),p(e,y,-.51),p(e,h,-.51),p(e,h,-.02))
  }
  if(n===2)for(const x of [.33,.62,.82]){
    const h=11*alturaPlanta+.16
    b.rod('solid',0x82918e,p(x,h,1.7),p(x,h+3.32,1.7),.029,.026,6)
  }
}

function rejaCampusOccidente100(b,n){
  const x=917.4,z=-1049.1,fin=970.4
  for(const [a,e] of [[x,936.0],[943.1,fin]]){
    b.box('brick',ladrilloInstitucional100,(a+e)*.5,.32,z,e-a,.42,.26)
    b.rod('solid',0x697d6d,[a,.56,z],[e,.56,z],.030,.030,7)
    b.rod('solid',0x697d6d,[a,1.56,z],[e,1.56,z],.032,.032,7)
    for(let x=a+.16;x<e;x+=n===2?.26:.52)
      b.rod('solid',0x627667,[x,.53,z],[x,1.63,z],.016,.016,6)
    for(let x=a+.22;x<e;x+=4.7){
      b.box('brick',ladrilloInstitucional100,x,.90,z,.40,1.59,.38)
      b.box('cement',0xb9b5a7,x,1.72,z,.46,.11,.46)
    }
  }
}

function parqueOccidental100(b,n){
  const z=-1049.09
  const ladrillo=ladrilloInstitucional100
  for(const [a,e] of [[896.18,904.24],[908.07,917.41]]){
    b.box('brick',ladrillo,(a+e)*.5,.36,z,e-a,.49,.28)
    for(const y of [.60,1.55])b.rod('solid',0x667665,[a,y,z],[e,y,z],.028,.028,6)
    for(let x=a+.14;x<e-.10;x+=n===2?.29:.55)
      b.rod('solid',0x637564,[x,.60,z],[x,1.56,z],.013,.013,6)
    for(const x of [a+.22,(a+e)*.50,e-.22]){
      b.box('brick',ladrillo,x,.88,z,.42,1.54,.41)
      b.box('cement',0xb1ac9a,x,1.69,z,.47,.102,.46)
    }
  }
  const pavimento=(m,c,a,e,z,Z)=>{
    b.face(m,[[a,.226,z],[e,.226,z],[e,.226,Z],[a,.226,Z]],c,[a*.62,0,e*.62,0,e*.62,1.2,a*.62,1.2])
  }
  for(let x=897.15;x<916.8;x+=1.44){
    const fin=Math.min(x+1.39,916.8)
    pavimento('pavers',0xb08b75,x,fin,-1046.4,-1048.87)
    pavimento('old',0x8e9390,x,fin,-1035.42,-1037.06)
  }
  const x=912.17,parada=-1040.53
  for(const a of [-1.54,1.54])for(const d of [-.43,.43])
    b.rod('solid',0x858c86,[x+a,.22,parada+d],[x+a,2.37,parada+d],.040,.040,7)
  b.box('solid',0x7b8580,x,2.39,parada,3.48,.096,1.38,.006)
  b.box('cement',0xa5a69e,x,.72,parada-.40,1.88,.111,.38,.006)
  if(n===2){
    b.face('glass',[[x-1.45,.70,parada-.46],[x-1.45,2.29,parada-.46],
      [x+1.45,2.29,parada-.46],[x+1.45,.70,parada-.46]],0x7d8d85)
    b.box('solid',0x858a80,x+1.12,1.50,parada-.421,.61,1.31,.068,.006)
    b.box('solid',0xb37d72,x+1.12,1.50,parada-.370,.53,1.21,.034,.006)
  }
}

function parabolaWTC100(b,altura,n){
  if(n!==2)return
  const x=1031.9,z=-932.8,base=altura(1023,-940)
  const P=(u,y,v)=>[x+u,y+base-altura(x+u,z+v),z+v]
  b.rod('solid',0x8c8f86,P(0,40.71,0),P(0,42.48,0),.053,.047,8)
  const Q=(a,r)=>P(Math.cos(a)*r,42.63+Math.sin(a)*r*.71,Math.sin(a)*r*.77-.25*r*r)
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8,e=(i+1)*Math.PI/8
    b.face('cement',[Q(0,0),Q(e,.86),Q(a,.86)],0xc9cac0)
    b.rod('solid',0xafb0a7,Q(a,.86),Q(e,.86),.025,.025,6)
  }
}
// Texto observado en la corona. El símbolo no se pudo resolver en la panorámica.
const mascaraEquidad100=
  '/wD/AP8A/wD/AP8A/wD/AFIAARoBJv0AAX4B/AH/AbIMAAF8AqoBpAEIGgABfAKqAaQBCMsAAQMB8QP/ASsLAAHMA/8BFBoAAcwD/wEU'
  + 'ywABAQHhAv8B/AEdCwABzAP/ARQaAAHMA/8BFMwAAVEB1QHXAXcMAAHMA/8BFBoAAcwD/wEU3AABzAP/ARQaAAHMA/8BFKAAAQYBWwGu'
  + 'Ac8B3wHHAaEBQQcAAR8BjAHAAdoBwAGNARkBIgOYAUwCAAGNApgBewUAAXECmAGRAQUBAAF0ApgBkAEDAwABBQFeAbQB1gHXAa0BWwEA'
  + 'AcwD/wEUBAABQwGBAbAB2gHNAZ0BbQEbBgABBQFeAbQB1gHXAa0BWwEAAcwD/wEUCQABRwGGAbUB3AHJAZgBZgEPBgABBgFbAa4BzwHf'
  + 'AccBoQFBBwABJAGRAcUB3gHEAZIBHAEjA5gBTAIAAY0CmAF7BQABcQKYAZEBBQEAATYDmAE5AUwBpgHeAakDAAEhAYQBvAHYAdoBvwGO'
  + 'ASsHAAFHAYYBtQHcAckBmAFmAQ85AAELAcoH/wGSBQABMgH2Bf8B8AGOA/8BkwIAA/8B4QUAAdED/wEPAQAB1QP/AQsCAAEBAbAG/wG1'
  + 'Ac8D/wEUAgABBgGUB/8B6AE7BAABAQGwBv8BtQHPA/8BFAcAAQcBlwf/AdgBKAQAAQsBygf/AZIFAAE4AfgF/wHyAZID/wGSAgAD/wHh'
  + 'BQAB0QP/AQ8BAAFuA/8BwAP/Ac8CAAFMAfoH/wFlBAABBwGXB/8B2AEoNwABBAG3Cf8BewMAARYB4Qv/AZMCAAP/AeEFAAHRA/8BDwEA'
  + 'AdUD/wELAgABfgz/ARQCAAGhCf8B+QEtAwABfgz/ARQHAAGSCf8B8AENAgABBAG3Cf8BewMAARwB5wv/AZICAAP/AeEFAAHRA/8BDwEA'
  + 'AW4H/wHPAQABQQH3CP8B/QFZAwABkgn/AfABDTYAAZUD/wH3AZ0BdgGsBP8BSgIAAbQE/wHpAbMB4AX/AZMCAAP/AeEFAAHRA/8BDwEA'
  + 'AdUD/wELAQABOgH+A/8B+wHBAbwB+QX/ARQBAAEQAfcD/wG8AYUBrgH2A/8BfQIAAToB/gP/AfsBwQG8AfkF/wEUBgABAQHjA/8BkAFI'
  + 'AXcB4wP/AVoCAAGVA/8B9wGdAXYBrAT/AUoCAAG9BP8B4wGtAdsF/wGSAgAD/wHhBQAB0QP/AQ8BAAFuBf8B2wG1AZABJAHzA/8B7gGl'
  + 'AZ4B5wP/AfsBOgEAAQEB4wP/AZABSAF3AeMD/wFaNQABDQH3Av8B/gFWAwABjAP/AZMBAAEDAfYD/wGyAQICAAGVBP8BkwIAA/8B4QUA'
  + 'AdED/wEPAQAB1QP/AQsBAAF7A/8B+AE0AgABJgHxBP8BFQEAAVED/wGqAwABdgP/AcUCAAF7A/8B+AE0AgABJgHxBP8BFQYAASYD/wHa'
  + 'AwABTgP/AZgBAAENAfcC/wH+AVYDAAGMA/8BkwEAAQUB+QP/AasDAAGPBP8BkgIAA/8B4QUAAdED/wEPAQABbgT/AWQDAAGGA/8B8wEo'
  + 'AgABFwHmA/8BowEAASYD/wHaAwABTgP/AZg1AAFPA/8BtwQAAQIB8wL/AckBAAEpA/8B6QEQAwABBgHUA/8BkwIAA/8B4QUAAdED/wEP'
  + 'AQAB1QP/AQsBAAGqA/8BdQQAAVwE/wEVAQABBwMyAQ0DAAEYA/8B2wIAAaoD/wF1BAABXAT/ARUGAAERAf0C/wH+AYoBIwIAAyoBEQEA'
  + 'AU8D/wG3BAABAgHzAv8ByQEAAS4D/wHmAQwDAAEEAdAD/wGSAgAD/wHhBQAB0QP/AQ8BAAFuA/8BvAQAAdAD/wFsBAABTgP/Ae0BAAER'
  + 'Af0C/wH+AYoBIwIAAyoBETUAAWwE/wX8A/8B+QEHAVkD/wGwBQABjwP/AZMCAAP/AeEFAAHRA/8BDwEAAdUD/wELAQAB2QP/AS8EAAER'
  + 'BP8BFQMAAScBcQGwAc4B3gHtBP8B2wIAAdkD/wEvBAABEQT/ARUHAAHNBf8B4wGrAWABDgMAAWwE/wX8A/8B+QEHAV8D/wGtBQABjQP/'
  + 'AZICAAP/AeEFAAHRA/8BDwEAAW4D/wGHBAAB7AP/AS4EAAERBP8BCQEAAc0F/wHjAasBYAEONwABgQ3/ASMBfwP/AYsFAAFqA/8BkwIA'
  + 'A/8B4QUAAdED/wEPAQAB1QP/AQsBAgH9A/8BBwUAAekD/wEVAQABAQF3AfsJ/wHbAQABAgH9A/8BBwUAAekD/wEVBwABKAHmB/8B9wGG'
  + 'AgABgQ3/ASMBgQP/AYoFAAFpA/8BkgIAA/8B4QUAAdED/wEPAQABbgP/AXIDAAECBP8BBwUAAe0D/wEeAQABKAHmB/8B9wGGNgABdwT/'
  + 'Bc8B/wH4Ac8BywEUAWsD/wGfBQABfQP/AZMCAAP/AeIFAAHWA/8BDwEAAdUD/wELAQAB6wP/AR0EAAEEAfgD/wEUAQABbAX/AfUB4wHY'
  + 'A/8B2wIAAesD/wEdBAABBAH4A/8BFAgAARoBfQHbB/8BgAEAAXcE/wXPAf8B+AHPAcsBFAFkA/8BogUAAYID/wGSAgAD/wHiBQAB1gP/'
  + 'AQ8BAAFuA/8BcgQAAfYD/wEdBAABBQH6A/8BEwIAARoBfQHbB/8BgDUAAV4D/wGgCgABPAP/Ac4FAAGvA/8BkwIAA/8B/gEYAwABAgH2'
  + 'A/8BDwEAAdUD/wELAQABvQP/AUwEAAEuBP8BFQEAAbsD/wGwATsBAgEAARwD/wHbAgABvQP/AUwEAAEuBP8BFQsAASIBWwGmAfkD/wHV'
  + 'AQABXgP/AaAKAAE0A/8B1gEBBAABuQP/AZICAAP/Af4BGAMAAQIB9gP/AQ8BAAFuA/8BcgQAAd0D/wFJBAABKwP/AfkGAAEiAVsBpgH5'
  + 'A/8B1TUAAS0D/wHoARsDAAEDAaoCxAGWAQABDgT/AWQDAAFHAf0D/wGTAgAB6AP/AWQDAAFhBP8BDwEAAdUD/wELAQABjgP/AdMBCgIA'
  + 'AQQBwQT/ARUBAAH4A/8BJQMAAW4D/wHbAgABjgP/AdMBCgIAAQQBwQT/ARUGAAFRA8QBXwMAATAD/wH+AQEBLQP/AegBGwMAAQMBqgLE'
  + 'AZYBAAEIAfsD/wF7AwABXgT/AZICAAHoA/8BZAMAAWEE/wEPAQABbgP/AXIEAAGqA/8ByAEFAwABrgP/AccBAAFRA8QBXwMAATAD/wH+'
  + 'AQE1AAHUA/8B0gE8AQYBHQGoA/8BwgIAAd0D/wH3AYQBWQF5AewE/wGTAgABtAP/AeQBVQEzAXUB9wT/AQ8BAAHVA/8BCwEAAV8E/wG9'
  + 'AV4BXAGzBf8BFQEAAdwD/wGTARgBEAFqAfoD/wHbAgABXwT/Ab0BXgFcAbMF/wEVBgABTgP/AfEBMgIAAV8D/wHOAgAB1AP/AdIBPAEG'
  + 'AR0BqAP/AcICAAHHA/8B/QGlAYQBnAH2BP8BkgIAAbQD/wHkAVUBMwF1AfcE/wEPAQABbgP/AXIEAAFPBP8BqgE9ATUBlQT/AW0BAAFO'
  + 'A/8B8QEyAgABXwP/Ac42AAExAfEK/wFOAgABTgH+C/8BkwIAAX8M/wEPAQAB1QP/AQsBAAEHAcgM/wEVAQABlwv/AdsCAAEHAcgM/wEV'
  + 'BgABAwHlBP8B7AHjBP8BegIAATEB8Qr/AU4CAAEkAe0L/wGSAgABfwz/AQ8BAAFuA/8BcgUAAZoK/wG0AQUBAAEDAeUE/wHsAeME/wF6'
  + 'NwABPwH3CP8BegQAAYAH/wHqA/8BkwIAAQwBygb/AfoE/wEPAQAB1QP/AQsCAAEbAegG/wHzAfAD/wEUAQABKgHmBv8B6AP/AdsDAAEb'
  + 'AegG/wHzAfAD/wEUBwABSwHvCP8BuwETAwABPwH3CP8BegQAAUMB+wX/AfsBrwP/AZICAAEMAcoG/wH6BP8BDwEAAW4D/wFyBQABAgGo'
  + 'CP8BwAEIAwABSwHvCP8BuwETOAABQQHABP8B/gHFAUAFAAEBAYAB7wP/AfMBeQFTA/8BkwMAARQBswHyA/8B1wFBAcYC/wH4AQsBAAHK'
  + 'Av8B9wEIAwABMwHEBP8BxgEuAcAC/wH5AQ8CAAEgAbwB9QL/Af4BrQEkAfUC/wHQBAABMwHEBP8BxgEuAcAC/wH5AQ8IAAEgAbQB7QP/'
  + 'Af0B2QF6AQIFAAFBAcAE/wH+AcUBQAYAAS0BmwHMAeMBygGcASkBaQP/AZADAAEUAbMB8gP/AdcBQQHGAv8B+AELAQABYgP/AWcGAAEF'
  + 'AYUB6AT/Ae8BkwENBQABIAG0Ae0D/wH9AdkBegECOwABFAEzAS8BLQEJCQABBwEoAUEBJgEDAQABTQP/AZMFAAEDAS4BLQEbEgABGwE2'
  + 'AS4BFQsAAQQBJAEnAQsMAAEbATYBLgEVEgABGQEsATQBCgoAARQBMwEvAS0BCQUAAQMBpgKyAaYBFQMAAQMByAP/AXMFAAEDAS4BLQEb'
  + 'FQABBAEjATgBMgEmAQYKAAEZASwBNAEKUgABTQP/AZNoAAEBAc8D/wHZAXYBVQGKAdwE/wEvhAABTQP/AZNpAAFNC/8BkoUAAU0D/wGT'
  + 'agABVwHoB/8B+gFqhgABJAOfAVBrAAERAXABmgHDAs0BnQFsASz/AP8A/wD/AP8A/wBaAA=='

function letreroEquidad100(b,ring,techo,altura,base,T,mats){
  const clave='letreroEquidad100'
  if(!mats[clave]){
    const rachas=atob(mascaraEquidad100),datos=new Uint8Array(256*40*4)
    let k=0
    for(let i=0;i<rachas.length;i+=2)
      for(let j=0;j<rachas.charCodeAt(i);j++){
        datos[k++]=239
        datos[k++]=240
        datos[k++]=233
        datos[k++]=rachas.charCodeAt(i+1)
      }
    const textura=new T.DataTexture(datos,256,40)
    textura.colorSpace=T.SRGBColorSpace
    textura.flipY=true
    textura.magFilter=T.LinearFilter
    textura.minFilter=T.LinearMipmapLinearFilter
    textura.generateMipmaps=true
    textura.needsUpdate=true
    mats[clave]=new T.MeshBasicMaterial({map:textura,alphaTest:.20})
  }
  const [x,z]=ring[0],[X,Z]=ring[1]
  const l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l
  const p=(s,y,d)=>{
    const X=x+u*s+v*d,Z=z+v*s-u*d
    return [X,y+base-altura(X,Z),Z]
  }
  const centro=l*.53,y=techo-1.27
  const a=centro-6.62,e=centro+6.62
  cara(b,'solid',0x526a69,p(a-.30,y-.11,.176),p(a-.30,y+2.04,.176),p(e+.30,y+2.04,.176),p(e+.30,y-.11,.176))
  b.face(clave,[p(a,y,.26),p(a,y+1.89,.26),p(e,y+1.89,.26),p(e,y,.26)],0xffffff,
    [.93,.12,.93,.82,.08,.82,.08,.12])
}

function fachadaEquidad100(b,[,pisos,,ring],n,altura,T,mats){
  const paso=3.54,techo=.38+pisos*paso
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const contorno=ring.map(p=>new T.Vector2(...p))
  const signo=Math.sign(T.ShapeUtils.area(contorno))
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.65)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+signo+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.07)continue
    const u=(X-x)/l,v=(Z-z)/l
    const p=(a,y,d=0)=>P(x+u*a+v*d,y,z+v*a-u*d)
    const franja=[6,7,8,9,10,18,19,20,21,22,23,24].includes(i),junta=franja?0xdddcd1:0x8e9b99
    cara(b,franja?'cement':'glass',franja?0xdedfd4:0x628092,p(0,-.30),p(0,techo-.77),p(l,techo-.77),p(l,-.30))
    cara(b,'solid',0xc1c9c0,p(0,techo-.79,.048),p(0,techo+.84,.048),p(l,techo+.84,.048),p(l,techo-.79,.048))
    if(i===0||i===4){
      const x=l*(i===0?.92:.085)
      cara(b,'cement',0xdfdfd5,p(x-.69,.21,.11),p(x-.69,techo-.78,.11),
        p(x+.69,techo-.78,.11),p(x+.69,.21,.11))
    }
    if(l<2.07||franja)continue
    for(let k=0;k<pisos;k++){
      const y=.46+k*paso
      cara(b,'solid',junta,p(.09,y,.076),p(.09,y+.079,.076),p(l-.08,y+.079,.076),p(l-.08,y,.076))
    }
    if(n===2)for(let j=.87;j<l-.30;j+=1.52)
      cara(b,'solid',0x879290,p(j,.48,.074),p(j,techo-.88,.074),p(j+.029,techo-.88,.074),p(j+.029,.48,.074))
  }
  for(const tri of T.ShapeUtils.triangulateShape(contorno,[])){
    const v=tri.map(i=>P(ring[i][0],techo+.74,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa0a69c)
  }
  if(n===2){
    letreroEquidad100(b,ring,techo,altura,base,T,mats)
    for(const [x,z,h] of [[813.2,-952.8,2.71],[820.4,-953.5,3.0]]){
      b.rod('solid',0x747d77,P(x,techo+.75,z),P(x,techo+h,z),.031,.022,7)
      b.rod('solid',0xa3aaa2,P(x-.51,techo+h-.29,z),P(x+.51,techo+h-.29,z),.018,.018,6)
    }
  }
}

function frenteObraNovenaA100(b,n){
  const P=(x,z,y)=>[x,y,z-.0025*(x-874)]
  for(let x=861.3;x<885.2;x+=2.68){
    const e=Math.min(x+2.61,885.2)
    b.face('cement',[P(x,-1039.1,.222),P(e,-1039.1,.222),P(e,-1043.85,.222),P(x,-1043.85,.222)],
      Math.round(x)%3?0xa8a69b:0xb2aea1)
  }
  for(const [a,e] of [[862.34,872.61],[879.37,886.03]]){
    for(let x=a;x<e-.08;x+=2.35){
      const t=Math.min(x+2.35,e)
      const Q=(x,y)=>P(x,-1043.59,y)
      b.box('brick',ladrilloInstitucional100,...Q((x+t)*.5,.32),t-x,.34,.25,-.0025)
      b.rod('solid',0x5d727c,Q(x,.21),Q(x,1.57),.023,.023,6)
      for(const y of [.53,1.45])b.rod('solid',0x6f8475,Q(x,y),Q(t,y),.023,.023,6)
      if(n===2)for(let q=x+.16;q<t-.06;q+=.20)
        b.rod('solid',0x6e8775,Q(q,.51),Q(q,1.46),.011,.011,5)
    }
  }
  if(n!==2)return
  const x=875.3
  b.rod('cement',0x979b94,P(x,-1041.45,.21),P(x+.634,-1041.69,5.38),.086,.058,9)
  for(const [X,Z] of [[875.86,-1041.60],[873.82,-1041.41],[871.76,-1041.27]]){
    b.box('solid',0x788888,...P(X,Z,.65),.16,1.06,.14)
    b.box('solid',0x6496a8,...P(X,Z,.948),.145,.195,.112)
  }
  const letras={...letrasCentroComercial100,
    S:[[[.67,.88],[.52,1],[.16,1],[0,.82],[.06,.63],[.58,.36],[.67,.16],[.49,0],[.14,0],[0,.14]]],
    P:[[[0,0],[0,1],[.49,1],[.66,.81],[.66,.64],[.50,.49],[0,.49]]]
  }
  for(const [x,texto] of [[865.2,'CICLISTAS'],[883.2,'PEATONES']]){
    const z=-1042.79
    b.rod('solid',0x6a7169,P(x,z,.20),P(x,z,1.63),.032,.032,6)
    b.box('solid',0xdbd9ca,...P(x,z,1.42),1.34,.35,.052)
    for(const [i,letra] of [...texto].entries()){
      const q=x+(i-(texto.length-1)*.5)*.127
      const Q=([a,y])=>P(q+a*.11,z+.029,1.34+y*.166)
      for(const linea of letras[letra]??[])for(let k=1;k<linea.length;k++)
        b.rod('solid',0x454840,Q(linea[k-1]),Q(linea[k]),.011,.011,6)
    }
  }
  for(const [x,c] of [[866.0,0xc69b55],[867.02,0x93a26a],[868.04,0xc69b55],[869.06,0x93a26a]]){
    b.box('solid',c,...P(x,-1043.52,.92),1.01,.62,.025)
  }
}

function clubArbolado100(b,n){
  const xBase=801.4
  const P=(x,z,y)=>[x,y,z+.008*(x-xBase)]
  const ladrillo=0xaf795f
  for(const [a,e] of [[767,793.5],[793.5,808.7],[811.6,835.7]]){
    for(let x=a;x<e-.03;x+=2.45){
      const X=Math.min(x+2.45,e)
      const Q=(x,y)=>P(x,-1042.60,y)
      b.box('clay',ladrillo,...Q((x+X)*.5,.56),X-x,.85,.28,.008)
      b.box('cement',0xa69b87,...Q((x+X)*.5,1.00),X-x,.085,.337,.008)
      b.rod('solid',0x555f56,Q(x,1.03),Q(x,2.05),.030,.028,7)
      for(const y of [1.12,1.98])
        b.rod('solid',0x59625a,Q(x,y),Q(X,y),.020,.019,6)
      for(let t=x+.03;t<X-.10;t+=n===2?.17:.34){
        const alcance=Math.min(.91,X-t),y=1.08+.91-alcance
        b.rod('solid',0x687269,Q(t,y),Q(t+alcance,1.99),.007,.007,5)
        b.rod('solid',0x687269,Q(t,2.0-.91+alcance),Q(t+alcance,1.09),.007,.007,5)
      }
    }
  }
  function paño(m,x,X,z,Z,y,c){
    b.face(m,[P(x,Z,y),P(X,Z,y),P(X,z,y),P(x,z,y)],c,[x*.52,Z*.52,X*.52,Z*.52,X*.52,z*.52,x*.52,z*.52])
  }
  paño('grass',767.0,836.0,-1061.9,-1042.77,.226,0x74895e)
  paño('grass',767.0,836.0,-1042.42,-1039.15,.234,0x7c8e62)
  paño('pavers',767.0,836.0,-1039.08,-1035.73,.233,0xb1aa95)
  paño('pavers',767.0,836.0,-1032.66,-1030.58,.231,0xa7a293)
  const izq=814.2,der=832.6,patio=-1051.4
  paño('pavers',izq,der,patio-5.7,patio-1.4,.237,0xa5a394)
  paño('cement',767.0,836.0,-1035.71,-1032.67,.228,0x9d917b)
  b.box('solid',0x4c6c53,...P(824.7,patio-1.31,1.14),16.5,1.56,.038)
  b.box('solid',0xbba355,...P(824.7,patio-1.28,1.69),16.5,.074,.025)
  b.box('solid',0x474b43,...P(793.9,-1042.43,1.42),.48,.25,.026)
  b.box('solid',0xbda04d,...P(831.9,-1045.68,1.65),.78,.53,.037)
  for(const x of [784.9,807.9,824.35])
    b.box('cement',0xaaa99e,...P(x,-1040.61,.246),.60,.055,.53)
  if(n!==2)return
  for(const x of [778.2,799.5,824.0]){
    const z=-1034.33
    b.rod('solid',0x8b8273,P(x,z,.23),P(x,z,.58),.032,.023,6)
  }
}

function frenteResidencialClub100(b,[id,pisosCatastro,,ring],n,altura,T,mats){
  const torreClara=id===2107749706,comercio=id===1941613292||id===1524570014
  const cubiertaCurva=id===1524570014
  const pisos=torreClara?12:cubiertaCurva?1:pisosCatastro
  const paso=3.09,techo=pisos*paso+.36
  const contorno=ring.map(v=>new T.Vector2(...v)),signo=Math.sign(T.ShapeUtils.area(contorno))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.2)),z]
  const bloqueEtapas=id===1897231491,trasero=id===1510253688||id===2107749706
  const gemelas=bloqueEtapas||id===1510253688
  const arcilla=gemelas?0xcf9979:0xb98067
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+signo+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.06)continue
    const u=(X-x)/l,v=(Z-z)/l
    const p=(s,y,d=0)=>P(x+u*s+v*d,y,z+v*s-u*d)
    const paño=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
      [a*.58,y*.58,a*.58,h*.58,e*.58,h*.58,e*.58,y*.58])
    const muro=torreClara||comercio?'solid':'clay'
    const color=torreClara?0xdfdfd5:comercio?0xe1e1d8:arcilla
    paño(muro,color,0,l,-.27,techo)
    if(l<2.1)continue
    const frente=bloqueEtapas?z<-962&&Z<-962:trasero?Z<-924&&z<-924:z<-969&&Z<-969
    if(comercio){
      const a=.13
      paño('solid',0x456a82,0,l,2.51,3.18,.08)
      paño('solid',0x557e98,0,l,techo-.44,techo,.056)
      paño('glass',0x56717a,a,l*.48,.58,2.43,.036)
      if(l>4){
        const x=l*.55,w=l*.39
        paño('solid',0xa4a8a3,x,x+w,.54,2.31,.051)
        for(let j=0;j<4;j++){
          const u=x+j*w*.23
          const v=[p(u,.82,.059),p(u+w*.21,2.05,.059),p(u+w*.31,1.68,.059),p(u+w*.15,1.04,.059)]
          b.face('solid',v,j%2?0x747f7d:0xc0c3b8)
        }
      }
      continue
    }
    const M=Math.max(1,Math.round(l/3.52)),w=l/M
    if(gemelas&&l>4.7){
      for(const x of [.14,l-.49])
        paño('cement',0xd5cfc0,x,x+.34,.14,techo-.12,.037)
    }
    for(let k=0;k<pisos;k++){
      const y=.68+k*paso
      if(frente&&k&&!torreClara){
        const avance=bloqueEtapas?.666:.327
        paño('cement',0xddd9ca,.12,l-.12,y-.43,y-.16,avance)
        paño('clay',arcilla,.14,l-.14,y-.15,y+.29,avance+.011)
      }
      for(let j=0;j<M;j++){
        const a=w*(j+.21),e=w*(j+.79)
        paño('solid',0x4f5651,a-.06,e+.06,y-.043,y+1.49,.031)
        paño('glass',torreClara?0x6c7a7d:0x526463,a,e,y,y+1.44,.046)
        if(gemelas&&k&&l>8&&(j===0||j===M-1)){
          const A=a-.12,E=e+.12,d=k>=pisos-2?.54:.92
          borde(b,p,0xd2c9b7,A,E,y-.31,y-.15,.025,d)
          paño('clay',arcilla,A,E,y-.15,y+.41,d+.013)
          paño('solid',0x72776d,A,E,y+.421,y+.465,d+.025)
          for(const u of [A,E])paño('solid',0x72776d,u-.027,u+.027,y+.40,y+.80,d+.022)
          paño('glass',0x798a85,A,E,y+.46,y+.78,d+.025)
        }
        if(n===2&&frente)paño('solid',0x595e58,(a+e)/2-.025,(a+e)/2+.025,y,y+1.44,.059)
      }
    }
    if(bloqueEtapas&&i===13){
      const a=l*.18,e=l*.84
      paño('glass',0x526561,a,e,.25,2.51,.196)
      for(let x=a+.15;x<e-.16;x+=n===2?1.13:2.25)
        paño('solid',0x646e62,x-.028,x+.028,.28,2.51,.207)
      borde(b,p,0x52594d,a+.07,e-.07,2.49,4.06,.03,.49)
      rotuloNotariaDiez100(b,p,a+.11,e-.11,T,mats)
    }
    if(frente&&l>5.0&&!bloqueEtapas&&!trasero&&!torreClara){
      const a=l*.18,e=l*.52
      paño('glass',0x4f5f54,a,e,.23,2.59,.054)
      borde(b,p,0x90a572,a-.21,e+.10,2.49,2.72,.05,.83)
    }
  }
  if(cubiertaCurva){
    const x=674.0,z=-931.7,a=-10.25,e=10.25,N=n===2?18:9
    const p=(t,d)=>P(x+10.4*Math.cos(t),techo+.13+3.02*Math.sin(t),z+d)
    for(let i=0;i<N;i++){
      const t=i*Math.PI/N,u=(i+1)*Math.PI/N
      const v=[p(t,a),p(u,a),p(u,e),p(t,e)]
      b.face('steel',v,0x4f7e9b)
      b.face('steel',[...v].reverse(),0x4f7e9b)
      b.face('cement',[p(t,a),p(u,a),P(x,techo,z+a)],0xd2d6ce)
      b.face('cement',[p(u,e),p(t,e),P(x,techo,z+e)],0xd2d6ce)
    }
  }
  if(gemelas){
    const techos=bloqueEtapas?[[677.1,-963.4,12.8,8.2,3.05],[702.3,-963.1,12.6,8.1,2.87],[722.3,-962.5,9.23,7.88,2.88]]:
      [[725.2,-928.9,8.22,7.29,2.84],[734.1,-922.1,6.11,7.21,2.42]]
    for(const [x,z,w,l,h] of techos){
      const y=techo+base-altura(x,z)
      b.box('clay',arcilla,x,y+h*.5,z,w,h,l,.018)
      b.box('cement',0xbab5a6,x,y+h,z,w+.13,.16,l+.14,.018)
      b.box('glass',0x58706f,x,y+h*.55,z-l*.5-.015,w*.62,h*.54,.10,.018)
      if(n===2){
        b.rod('solid',0x72786f,[x,y+h+.75,z],[x,y+h+3.14,z],.031,.022,6)
        b.rod('solid',0x72786f,[x-.41,y+h+2.77,z],[x+.53,y+h+2.77,z],.021,.018,6)
      }
      const mitad=w*.29,fondo=l*.31
      const Q=(u,v,d)=>[x+.65+u,y+h+v,z-.06+d]
      for(const d of [-1,1]){
        const v=[Q(-mitad,.42,fondo*d),Q(mitad,.42,fondo*d),Q(mitad,1.76,0),Q(-mitad,1.76,0)]
        if(d<0)v.reverse()
        b.face('clay',v,arcilla,[0,0,w*.38,0,w*.38,1.4,0,1.4])
      }
      for(const d of [-1,1]){
        const v=[Q(mitad*d,.42,-fondo),Q(mitad*d,.42,fondo),Q(mitad*d,1.76,0)]
        if(d>0)v.reverse()
        b.face('clay',v,arcilla)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(contorno,[])){
    const v=tri.map(i=>P(ring[i][0],techo,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x9a9687)
  }
}

function placaParadaClub100(b){
  const x=803.1,z=-1030.04
  b.rod('solid',0x9ea19a,[x,.15,z],[x,3.14,z],.055,.055,7)
  b.box('solid',0x265e92,x,2.74,z,.714,.835,.081)
  const a=x-.3475,e=x+.3475,y=2.333,h=3.147,d=z+.045
  const u=816/1024,U=1015/1024,v=1-942/1024,V=1-713/1024
  b.face('follaje',[[a,y,d],[e,y,d],[e,h,d],[a,h,d]],0xffffff,[u,v,U,v,U,V,u,V])
  b.box('solid',0x426e57,x,1.72,z+.032,.32,.19,.042)
}

function predioArboladoOccidental100(b,n){
  const P=(x,z,y)=>[x,y,z+.016*(x-739.0)]
  const ladrillo=0xaf795f,metal=0x677069
  for(const [a,e] of [[676.9,690.7],[690.7,721.5],[724.15,765.8]]){
    b.face('grass',[P(a,-1043.75,.224),P(e,-1043.75,.224),P(e,-1063.1,.224),P(a,-1063.1,.224)],
      0x73845a,[0,0,(e-a)*.5,0,(e-a)*.5,10,0,10])
    for(let x=a;x<e-.04;x+=3.36){
      const X=Math.min(x+3.36,e)
      b.face('pavers',[P(x,-1032.01,.303),P(X,-1032.01,.303),P(X,-1033.39,.303),P(x,-1033.39,.303)],
        0xb49b72,[x*.57,0,X*.57,0,X*.57,.81,x*.57,.81])
    }
    b.box('clay',ladrillo,...P((a+e)*.5,-1042.6,.54),e-a,.83,.32,-.016)
    b.box('cement',0xa99984,...P((a+e)*.5,-1042.6,.979),e-a,.085,.36,-.016)
    for(let x=a+.12;x<e;x+=3.8){
      const X=Math.min(x+3.8,e)
      b.box('clay',ladrillo,...P(x,-1042.63,.741),.28,1.31,.43,-.016)
      for(const y of [1.12,2.02])b.rod('solid',metal,P(x,y<1.2?-1042.53:-1042.60,y),P(X,-1042.60,y),.022,.022,6)
      for(let p=x+.10;p<X-.02;p+=n===2?.18:.36)
        b.rod('solid',metal,P(p,-1042.58,1.05),P(p,-1042.58,2.02),.010,.010,6)
    }
  }
  for(const x of [721.55,724.10])b.box('clay',ladrillo,...P(x,-1042.58,1.26),.31,2.12,.48,-.016)
  for(const y of [.32,2.24])b.rod('solid',0x535b51,P(721.70,-1042.60,y),P(723.95,-1042.60,y),.030,.030,7)
  for(let x=721.72;x<723.93;x+=n===2?.144:.288)
    b.rod('solid',0x434d46,P(x,-1042.60,.31),P(x,-1042.60,2.25),.015,.015,7)
  if(n!==2)return
  for(const [x,z] of [[707.0,-1037.8],[732.4,-1034.2],[746.2,-1035.72]]){
    b.rod('cement',0xa6a397,P(x,z,.26),P(x,z,5.71),.122,.061,9)
    for(const d of [-1,1]){
      b.rod('solid',0x8e9284,P(x,z,5.70),P(x,z+d*.81,5.99),.033,.020,7)
      b.box('solid',0x7b8176,...P(x,z+d*.88,5.98),.24,.10,.45)
      b.box('solid',0xe8cc8c,...P(x,z+d*.93,5.915),.17,.031,.34)
    }
  }
  for(const [x,z,color] of [[694.84,-1039.99,0x3e6c8f],[720.86,-1040.66,0x476f94],[724.50,-1040.64,0x4f7e9b]]){
    b.box('solid',0x776d62,...P(x,z,.57),1.31,.59,.65)
    for(const d of [-.65,.65]){
      b.rod('solid',0x777d73,P(x+d,z-.40,.24),P(x+d,z-.40,1.99),.023,.023,7)
      b.rod('solid',0x777d73,P(x+d,z+.40,.24),P(x+d,z+.40,1.99),.023,.023,7)
    }
    for(const d of [-.63,.63]){
      const cara=[P(x-.90,z+d,1.94),P(x+.90,z+d,1.94),P(x+.90,z,2.30),P(x-.90,z,2.30)]
      b.face('solid',cara,color)
      b.face('solid',[...cara].reverse(),color)
      b.box('solid',color,...P(x,z+d,1.90),1.81,.12,.058)
    }
  }
  for(const x of [716.46,719.35,724.68,737.64,740.41]){
    const z=-1034.43
    b.box('solid',0x464942,...P(x,z,.264),.40,.066,.40)
    b.rod('solid',0xd48545,P(x,z,.296),P(x,z,.94),.152,.032,9)
    b.rod('solid',0xe1d8c5,P(x,z,.57),P(x,z,.70),.096,.074,9)
  }
  for(let x=725.94;x<736.14;x+=2.14){
    b.box('solid',0xb75143,...P(x,-1032.15,.448),1.74,.44,.22,.02)
    b.box('solid',0xc65a46,...P(x,-1032.16,.235),1.46,.17,.46,.02)
  }
  const z0=-1033.21,z1=-1034.41
  b.face('solid',[P(725.15,z0,.286),P(736.59,z0,.286),P(736.59,z1,.572),P(725.15,z1,.572)],0x496889)
  for(const x of [726.31,730.62,735.08])
    b.rod('solid',0x54708f,P(x,z0,.247),P(x+.014,z0,.79),.022,.022,7)
}

function vallaMagenta100(b,n){
  if(n!==2)return
  const x=715.72,z=-987.05
  b.rod('steel',0x747a74,[x,.22,z],[x,7.65,z],.142,.098,10)
  b.box('solid',0x575657,x,8.28,z,5.2,2.18,.22)
  const P=(a,y)=>[x+a,y,z-.132]
  for(const [a,e,c] of [[-2.48,-.45,0xa64578],[-.45,1.28,0xc67490],[1.28,2.48,0x647ca2]])
    b.face('solid',[P(a,7.30),P(a,9.27),P(e,9.27),P(e,7.30)],c)
  b.face('solid',[P(-2.48,7.84),P(-2.48,8.48),P(.90,9.27),P(.06,9.27)],0xb15d8a)
}

function rotuloNotariaDiez100(b,p,a,e,T,mats){
  const material='notariaDiez100'
  if(!mats[material]&&typeof document!=='undefined'){
    const atlas=document.createElement('canvas')
    atlas.width=1024
    atlas.height=160
    const g=atlas.getContext('2d')
    g.fillStyle='#f5f1e8'
    g.fillRect(0,0,1024,160)
    g.fillStyle='#345d42'
    g.fillRect(808,0,216,160)
    g.font='bold 105px Arial, sans-serif'
    g.textAlign='center'
    g.textBaseline='middle'
    g.fillText('NOTARIA',407,86,766)
    g.fillStyle='#ffffff'
    g.fillText('10',915,86,178)
    const mapa=new T.CanvasTexture(atlas)
    mapa.colorSpace=T.SRGBColorSpace
    mapa.anisotropy=4
    mats[material]=new T.MeshBasicMaterial({map:mapa})
  }
  if(!mats[material])return
  b.face(material,[p(a,2.56,.505),p(a,4.00,.505),p(e,4.00,.505),p(e,2.56,.505)],0xffffff,
    [1,0,1,1,0,1,0,0])
}

function obraPeatonalClub100(b,n){
  const P=(x,z,y)=>[x,y,z+.020*(x-696)]
  b.box('solid',0x794843,...P(692.2,-1039.3,1.23),3.68,1.78,.12,.020)
  const farolX=699.4,farolZ=-1039.4
  b.rod('cement',0x8d8c82,P(farolX,farolZ,.19),P(farolX,farolZ,7.85),.095,.065,8)
  b.rod('steel',0x837f72,P(farolX,farolZ,7.73),P(farolX+.12,farolZ+1.62,8.32),.044,.039,7)
  b.box('solid',0x827a65,...P(farolX+.13,farolZ+1.68,8.27),.25,.13,.44,.02)
  for(const [a,e] of [[679.6,689.7],[690.3,700.0],[703.0,714.9]]){
    b.face('pavers',[P(a,-1031.50,.308),P(e,-1031.50,.308),P(e,-1033.11,.308),P(a,-1033.11,.308)],
      0xc2a37e,[0,0,(e-a)*.58,0,(e-a)*.58,.95,0,.95])
    b.face('pavers',[P(a,-1033.13,.310),P(e,-1033.13,.310),P(e,-1033.48,.310),P(a,-1033.48,.310)],
      0xd0b87f,[0,0,(e-a)*.79,0,(e-a)*.79,.25,0,.25])
    b.face('solid',[P(a,-1035.18,.249),P(e,-1035.18,.249),P(e,-1037.18,.249),P(a,-1037.18,.249)],0x9d936f)
    for(const y of [.48,1.14])
      b.rod('solid',0x4b7395,P(a,-1035.71,y),P(e,-1035.71,y),.028,.024,7)
    for(let x=a;x<e;x+=n===2?.29:.56){
      const y=.49,h=1.13,z=-1035.71
      b.rod('solid',0x62829a,P(x,z,y),P(Math.min(e,x+.35),z,h),.009,.009,6)
      if(n===2)b.rod('solid',0x62829a,P(x,z,h),P(Math.min(e,x+.35),z,y),.009,.009,6)
    }
    for(let x=a;x<=e;x+=2.64)
      b.rod('solid',0x50697f,P(x,-1035.71,.225),P(x,-1035.71,1.21),.030,.025,7)
  }
  if(n!==2)return
  for(let j=0;j<16;j++){
    const x=692.7+j*.42,e=x+.42
    const y=.86+.06*Math.sin((x-692.7)*.53)**2
    b.face('solid',[P(e,-1035.666,y),P(e,-1035.666,y+.075),P(x,-1035.666,y+.075),P(x,-1035.666,y)],
      j%2?0xc5a542:0x555241)
  }
  const x=694.53,z=-1032.08
  b.rod('cement',0x9b9c91,P(x,z,.22),P(x,z,6.39),.119,.065,9)
  b.rod('solid',0x7d8277,P(x,z,6.25),P(x,z+.77,6.57),.047,.030,8)
  b.box('solid',0x656e65,...P(x,z+.94,6.55),.20,.115,.47)
  b.box('solid',0xc5a875,...P(x,z+1.04,6.49),.18,.033,.25)
  b.rod('solid',0x7e8278,P(x,z,4.88),P(x,z-.61,5.05),.032,.026,7)
  b.box('solid',0x84897e,...P(x,z-.67,5.02),.167,.126,.24)
  for(const [x,e,z,Z,h,H] of [[679.9,694.53,-1036.42,-1032.08,5.1,5.21],[694.53,707.0,-1032.08,-1037.8,5.21,4.86]]){
    const cable=(t)=>P(x+(e-x)*t,z+(Z-z)*t,h+(H-h)*t-.37*Math.sin(t*Math.PI))
    for(let j=0;j<7;j++)b.rod('solid',0x525750,cable(j/7),cable((j+1)/7),.011,.011,5)
  }
}

function cubiertaComercioAzul100(b,n,altura,base,techo){
  const P=(x,z,y)=>[x,y+base-altura(x,z),z]
  const centro=706.2,radio=6.40,ancho=30.02,z=-930.6
  for(let j=0;j<12;j++){
    const a=.28+j*.19,e=a+.19
    const Q=(z,t)=>P(centro+radio*Math.cos(t),z,techo-.09+1.35*Math.sin(t))
    b.face('solid',[Q(z+ancho*.5,a),Q(z-ancho*.5,a),Q(z-ancho*.5,e),Q(z+ancho*.5,e)],0x4e7892)
    if(n===2)b.rod('solid',0x91a9b0,Q(z+ancho*.5+.03,a),Q(z+ancho*.5+.03,e),.027,.027,7)
  }
}

function lindeArboladoCruce100(b,n){
  const límite=[[673.92,-1037.15],[668.86,-1042.82],[664.1,-1050.44],[661.4,-1057.77],[660.86,-1070.35]]
  const ladrillo=0xaf795f
  for(let j=1;j<límite.length;j++){
    const [x,z]=límite[j-1],[X,Z]=límite[j],l=Math.hypot(X-x,Z-z)
    const P=(s,y,d=0)=>[x+(X-x)*s/l+(Z-z)*d/l,y,z+(Z-z)*s/l-(X-x)*d/l]
    const M=Math.ceil(l/2.34),w=l/M
    for(let i=0;i<M;i++){
      const a=i*w,e=(i+1)*w
      b.box('clay',ladrillo,...P((a+e)*.5,.40),w,.46,.31,Math.atan2(Z-z,X-x))
      b.rod('solid',0x925b4c,P(a,.52),P(a,2.02),.039,.038,7)
      for(const y of [.73,1.99])b.rod('solid',0x91604f,P(a,y),P(e,y),.025,.025,7)
      for(let s=a+.065;s<e;s+=n===2?.19:.38)
        b.rod('solid',0x915e50,P(s,.66),P(s,1.98),.015,.015,6)
    }
    if(j<4){
      const lienzo=[P(.08,.68,.041),P(.08,1.54,.064),P(l-.10,1.45,.046),P(l-.10,.69,.041)]
      b.face('solid',lienzo,j%2?0x547593:0x4c6b87)
      b.face('solid',[...lienzo].reverse(),j%2?0x547593:0x4c6b87)
    }
  }
  if(n!==2)return
  const x=674.6,z=-1034.79
  b.box('solid',0x5b748b,x,.65,z,.88,.73,.68,.16)
  b.box('solid',0x9f9c8a,x,1.052,z,.93,.091,.71,.16)
  b.rod('solid',0x83877a,[x,.30,z],[x,2.38,z],.026,.024,7)
  for(let j=0;j<12;j++){
    const a=j*Math.PI/6,e=a+Math.PI/6
    const q=t=>[x+.91*Math.cos(t),2.04,z+.91*Math.sin(t)]
    b.face('solid',[[x,2.42,z],q(e),q(a)],j%2?0xd9b950:0x375c91)
  }
  for(const [x,z] of [[672.53,-1033.94],[681.0,-1035.86]]){
    b.rod('solid',0x727a6e,[x,.22,z],[x,1.94,z],.026,.023,7)
    b.box('solid',0xd19150,x,1.72,z,.34,.36,.047)
  }
  b.box('solid',0x647d5b,669.48,1.33,-1042.11,.62,.51,.039,-.54)
}

function losasDeObraCruce100(b,n){
  const P=(x,z,y)=>[x,y,z+.013*(x-675.0)]
  for(const [a,e,z,Z] of [[660,669.16,-1007.92,-1009.53],[669.28,681.06,-1006.81,-1009.39],[681.28,686.54,-1006.23,-1009.67]]){
    b.face('solid',[P(a,z,.145),P(e,z,.145),P(e,Z,.145),P(a,Z,.145)],0x9e8769)
    for(let x=a+.2;x<e-.69;x+=1.58)
      b.box('cement',0xb8b2a3,...P(x+.58-.10*Math.sin(x),z-.5,.168),1.12,.14,.81,-.04)
  }
  for(const [a,e] of [[659.75,667.5],[670.97,685.83]]){
    const z=-1011.58
    for(const y of [.30,.98])b.rod('solid',0x677654,P(a,z,y),P(e,z,y),.021,.021,7)
    for(let x=a;x<e;x+=2.38)b.rod('solid',0x697153,P(x,z,.17),P(x,z,1.145),.032,.029,7)
    const lona=[P(a,z,.34),P(a,z,.96),P(e,z-.04,.92),P(e,z-.04,.34)]
    b.face('solid',lona,0x617957)
    b.face('solid',[...lona].reverse(),0x617957)
    if(n===2)for(let x=a;x<e-.24;x+=.45)
      b.box('solid',Math.floor((x-a)/.45)%2?0xa69056:0x4b4e45,...P(x+.18,z-.05,.993),.36,.057,.026)
  }
  if(n!==2)return
  for(const [x,z,c] of [[672.90,-999.10,0x557593],[677.14,-999.37,0xd9d8cc]]){
    for(const a of [-1.22,1.22])for(const d of [-.88,.88])
      b.rod('solid',0x757b71,P(x+a,z+d,.20),P(x+a,z+d,1.97),.028,.024,7)
    const [A,B,C,D]=[P(x-1.28,z-.95,2.0),P(x+1.28,z-.95,2.0),P(x+1.28,z+.95,2.0),P(x-1.28,z+.95,2.0)]
    for(const [a,e] of [[A,B],[B,C],[C,D],[D,A]])
      b.face('solid',[P(x,z,2.59),e,a],c)
  }
}

function casasNorteCruce(b,[,pisos,,ring],altura,T){
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const muro=0xbb8168
  let x=0,z=0
  for(let i=0;i<ring.length;i++){
    const [a,d]=ring[i],[e,D]=ring[(i+signo+ring.length)%ring.length],l=Math.hypot(e-a,D-d)
    x+=a/ring.length
    z+=d/ring.length
    if(l<.04)continue
    const u=(e-a)/l,v=(D-d)/l
    const p=(s,h,f=0)=>[a+u*s+v*f,h,d+v*s-u*f]
    const paño=(m,c,a,e,y,h,f=0)=>b.face(m,[p(a,y,f),p(a,h,f),p(e,h,f),p(e,y,f)],c)
    paño('clay',muro,0,l,-.30,3.05*pisos)
    if(l>3)for(let k=0;k<pisos;k++){
      const y=.82+k*3.05
      paño('glass',0x52615a,l*.22,l*.72,y,y+1.48,.032)
      paño('solid',0x636a61,l*.468,l*.512,y,y+1.48,.046)
    }
  }
  const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1])
  const a=Math.max(...xs)-Math.min(...xs),d=Math.max(...zs)-Math.min(...zs),y=3.05*pisos
  const P=(u,v,h)=>[x+u,h+altura(x,z)-altura(x+u,z+v),z+v]
  for(const lado of [-1,1]){
    const v=[P(-a*.53,d*.53*lado,y),P(a*.53,d*.53*lado,y),P(a*.53,0,y+1.04),P(-a*.53,0,y+1.04)]
    b.face('clay',lado>0?v.reverse():v,0xa87861,[0,0,a,0,a,d,0,d])
  }
}

function casasInstitucionalesOnce100(b,ring,altura,T,n){
  const plano=ring.map(([x,z])=>new T.Vector2(x,z))
  const giro=Math.sign(T.ShapeUtils.area(plano))
  const base=altura(584,-1070)
  const P=(x,y,z)=>[x,base+y-altura(x,z),z]
  const ladrillo=0xb1795f
  const alero=6.23
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length]
    const l=Math.hypot(X-x,Z-z)
    if(l<.05)continue
    const u=(X-x)/l,v=(Z-z)/l
    const planoFachada=(s,y,d)=>P(x+s*u+d*v,y,z+s*v-d*u)
    const cara=(m,c,a,e,y,h,d=0)=>b.face(m,[planoFachada(a,y,d),planoFachada(a,h,d),
      planoFachada(e,h,d),planoFachada(e,y,d)],c)
    cara('clay',ladrillo,0,l,-.6,alero)
    cara('cement',0xb5b6b1,0,l,alero-.25,alero+.035,.074)
    cara('cement',0xb9bab2,0,l,3.05,3.21,.063)
    if(l>3.0)for(const [y,h] of [[1.27,2.57],[3.88,5.68]]){
      const a=.38,e=l-.38
      cara('solid',0x414846,a-.075,e+.075,y-.08,h+.07,.035)
      cara('glass',0x566463,a,e,y,h,.058)
      for(let s=a+.93;s<e-.09;s+=n===2?1.22:2.7)
        cara('solid',0xc7c9c0,s-.034,s+.034,y,h,.076)
    }
  }
  for(const ids of T.ShapeUtils.triangulateShape(plano,[])){
    const techo=ids.map(i=>P(ring[i][0],alero,ring[i][1]))
    const [a,c,e]=techo
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))techo.reverse()
    b.face('solid',techo,0x747778)
  }
}

function parqueaderoInstitucionalOnce100(b,n){
  const ladrillo=0xb1795f
  const P=(x,y,d=0)=>[x,y,-1048.04-(x-580)*.016+d]
  for(let a=544.2;a<613.7;a+=3.84){
    const e=a+3.84
    b.box('clay',ladrillo,...P((a+e)*.5,.435),3.83,.61,.30,.016)
    b.box('clay',ladrillo,...P(a,1.07),.34,1.86,.39,.016)
    b.box('cement',0xb8a89b,...P(a,2.032),.40,.084,.43,.016)
    for(const y of [.774,1.91])b.rod('solid',0x747c78,P(a+.16,y),P(e-.16,y),.024,.024,7)
    for(const x of [a+.17,e-.17])
      b.rod('solid',0x737b76,P(x,.754),P(x,1.93),.025,.025,7)
    if(n===2)for(let s=a-1.0;s<e+.98;s+=.29){
      const bajo=Math.max(a+.20,s),alto=Math.min(e-.18,s+1.15)
      if(alto-bajo<.14)continue
      const y=.80+(bajo-s)*.89,h=.80+(alto-s)*.89
      for(const [Y,H] of [[y,h],[2.695-y,2.695-h]])
        b.face('solid',[P(alto,H-.014,.026),P(alto,H+.014,.026),P(bajo,Y+.014,.026),P(bajo,Y-.014,.026)],0x818680)
    }
  }
  for(const [x,X] of [[551.9,557.7],[572.6,579.1],[596.2,602.6]]){
    const z=-1043.15-(x-580)*.016
    b.box('cement',0x9e9f96,(x+X)*.5,.15,z,X-x,.19,1.74,.016)
    b.box('grass',0x768758,(x+X)*.5,.25,z,X-x-.18,.025,1.57,.016)
  }
  b.rod('cement',0x8d8e80,[575.26,.248,-1043.04],[575.45,.61,-1043.17],.39,.14,8)
  if(n===2){
    b.rod('solid',0x58615d,P(613.11,.13,4.6),P(613.11,2.38,4.6),.029,.028,7)
    const x=613.11,d=4.64
    b.face('solid',[P(x-.24,2.20,d),P(x,2.44,d),P(x+.24,2.20,d),P(x,1.96,d)],0xb29a4c)
  }
}

function paradaInstitucionalOnce100(b,n){
  const z=-1040.26
  const P=(x,y,d=0)=>[x,y,z+.017*(x-556.0)+d]
  for(const x of [554.76,560.84]){
    b.rod('solid',0x6c7771,P(x,.17,-.56),P(x,2.44,-.56),.073,.061,9)
    b.rod('solid',0x6c7772,P(x,2.34,-.57),P(x,2.57,.66),.041,.037,8)
  }
  const cubierta=[P(560.97,2.48,-.66),P(554.6,2.48,-.66),P(554.6,2.63,.77),P(560.97,2.63,.77)]
  b.face('solid',cubierta,0x748084)
  b.face('solid',[...cubierta].reverse(),0x677377)
  b.box('solid',0x42618b,...P(555.86,2.43,.81),1.91,.19,.051,-.017)
  b.box('solid',0x555e60,...P(560.44,1.31,-.30),.82,1.68,.15,-.017)
  b.box('solid',0xa95249,...P(560.44,1.32,-.211),.70,1.52,.027,-.017)
  const x=555.61
  b.rod('steel',0x929991,P(x,.24,.72),P(x,3.12,.72),.040,.038,7)
  b.box('solid',0x285f92,...P(x,2.75,.72),.59,.71,.050,-.017)
  const Y=2.405,H=3.09,a=x-.282,e=x+.282,d=.751
  b.face('follaje',[P(a,Y,d),P(e,Y,d),P(e,H,d),P(a,H,d)],0xffffff,
    [816/1024,82/1024,1015/1024,82/1024,1015/1024,311/1024,816/1024,311/1024])
  b.rod('cement',0x8e958b,P(558.23,.23,1.23),P(558.23,.57,1.23),.111,.105,8)
  b.rod('solid',0x626e64,P(558.23,.53,1.23),P(558.23,1.02,1.23),.172,.184,11)
  if(n===2){
    b.box('solid',0xcb8b73,...P(560.44,1.43,-.188),.45,.46,.012,-.017)
    b.box('solid',0x65706b,...P(557.3,.63,-.08),2.16,.089,.426,-.017)
  }
}

function obraMedianaInstitucional100(b,n){
  const z=-1016.9
  const P=(x,y,d=0)=>[x,y,z+.008*(x-590)+d]
  for(const [a,e] of [[563.2,583.5],[585.4,608.88]]){
    const malla=[P(a,.26),P(a,1.23),P(e,1.17),P(e,.26)]
    b.face('solid',malla,0x688581)
    b.face('solid',[...malla].reverse(),0x688581)
    for(let x=a;x<e;x+=2.44)
      b.rod('solid',0x6f7572,P(x,.13,.06),P(x,1.30,.06),.025,.025,7)
    if(n===2)for(let x=a;x+.35<e;x+=.40)
      b.box('solid',Math.floor((x-a)/.40)%2?0xb69f58:0x53534a,...P(x+.16,1.21,.055),.339,.069,.029)
  }
}

function postePeatonalOnce100(b,x,z){
  for(let i=0;i<9;i++)
    b.rod('solid',i%2?0x2e3030:0xd5a32e,[x,.12+i*.201,z],[x,.12+(i+1)*.201,z],.036,.036,8)
  b.box('solid',0x252b2c,x,1.98,z,.225,.36,.161)
  for(const signo of [-1,1])
    b.box('solid',0xb94337,x,2.02,z+signo*.084,.104,.099,.011)
}

function islaCruceOnce100(b,n,altura){
  const x=619.8,z=-1006.3
  postePeatonalOnce100(b,x,z)
  for(const a of [0,1.32,2.62])
    b.rod('solid',0x525a59,[x+a,.12,z+1.21],[x+a,.67,z+1.21],.05,.047,8)
  if(n!==2)return
  const alturaIsla=altura(x,z)+.15
  const P=(a,d)=>[x+a,alturaIsla-altura(x+a,z+d),z+d]
  b.face('solid',[P(-.92,.17),P(-.92,.32),P(-.47,.32),P(-.47,.17)],0xa3413a)
  b.face('solid',[P(-.57,.02),P(-.57,.46),P(-.28,.24)],0xa3413a)
}

function farmaciaCarreraOnce100(b,altura,T,mats,n){
  const material='Farmatodo100'
  if(mats&&!mats[material]&&typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=1024
    canvas.height=180
    const g=canvas.getContext('2d')
    g.fillStyle='#184295'
    g.fillRect(0,0,1024,160)
    g.fillStyle='#f7f7f4'
    g.font='700 112px Arial, sans-serif'
    g.textAlign='center'
    g.textBaseline='middle'
    g.fillText('FARMATODO',512,91,980)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=8
    mats[material]=new T.MeshBasicMaterial({map})
  }
  for(const [[x,z],[X,Z]] of [[[611.04,-974.90],[619.94,-975.18]],[[623.26,-971.95],[623.28,-956.12]]]){
    const l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l
    const P=(s,y,d=0)=>{
      const a=x+u*s+d*v,c=z+v*s-d*u
      return [a,y+altura(x,z)-altura(a,c),c]
    }
    const paño=(m,c,a,e,y,h,d=0)=>b.face(m,[P(a,y,d),P(a,h,d),P(e,h,d),P(e,y,d)],c)
    paño('solid',0xe8ebe6,0,l,.13,6.50,.059)
    paño('glass',0x5a6d72,.23,l-.24,.46,2.43,.071)
    for(let s=.42;s<l-.22;s+=n===2?1.29:2.58)
      paño('solid',0x7b8e93,s-.018,s+.018,.44,2.48,.092)
    paño('solid',0xe1e7e9,0,l,2.43,5.06,.088)
    for(let s=.08;s<l-.70;s+=n===2?.74:1.48)for(const h of [2.6,3.38,4.16]){
      const color=[0x285c9a,0x5892b4,0x274b82][Math.round(s*7)%3]
      b.face('solid',[P(s+.08,h,.095),P(s+.22,h+.28,.095),P(s+.52,h+.541,.095),P(s+.65,h+.21,.095)],color)
      b.face('solid',[P(s+.43,h+.52,.096),P(s+.16,h+.58,.096),P(s+.09,h+.34,.096)],0x4278ab)
    }
    b.face('cement',[P(l,6.50,.045),P(0,6.50,.045),P(0,6.50,-5.0),P(l,6.50,-5.0)],0x8b918d)
    paño('solid',0x184295,0,l,5.06,6.50,.084)
    const a=l*.055,e=l*.945
    b.face(mats?.[material]?material:'solid',[P(a,5.13,.109),P(a,6.43,.109),P(e,6.43,.109),P(e,5.13,.109)],
      mats?.[material]?0xffffff:0x184295,[1,0,1,1,0,1,0,0])
  }
  const x=621.8,z=-973.45
  b.rod('solid',0x184295,[x,5.06,z],[x,6.50,z],1.65,1.65,16)
  b.rod('solid',0xe8ebe6,[x,.27,z],[x,5.08,z],1.63,1.63,16)
}

function pilarCruceOnce100(b,n){
  const z=x=>-1056.62+.014*(x-640)
  const p=(x,y,d=0)=>[x,y,z(x)+d]
  for(const [a,e] of [[641.0,650.2],[651.9,660.1]]){
    b.box('clay',0xb98166,...p((a+e)*.5,.55),e-a,.80,.29)
    b.box('cement',0xb3a48c,...p((a+e)*.5,.96),e-a+.06,.075,.34)
    for(const x of [a,e])b.box('clay',0xb98166,...p(x,1.14),.37,2.01,.37)
    for(const y of [1.09,1.96])b.rod('solid',0x414a43,p(a,y),p(e,y),.019,.019,6)
    for(let x=a+.24;x<e-.18;x+=n===2?.22:.44)
      b.rod('solid',0x414a43,p(x,1.06),p(x,2.03),.012,.011,5)
  }
}

function vallasOccidenteOnce100(b,n){
  for(const [x,z,y,ancho,color] of [[628.7,-977.0,8.24,5.6,0xa14b54],[610.9,-980.17,7.18,5.3,0x45617c],[587.1,-974.9,8.70,5.3,0x85765e]]){
    b.rod('steel',0x5f7769,[x,.21,z],[x,y+.12,z],.116,.096,9)
    b.box('solid',0x626961,x,y+.63,z,ancho,1.89,.16)
    const P=(s,h)=>[x+s,h,z-.086]
    const a=-ancho*.48,e=ancho*.48
    b.face('solid',[P(a,y-.25),P(a,y+1.49),P(e,y+1.49),P(e,y-.25)],color)
    if(n===2){
      const franjas=[[a+.16,a+ancho*.40,.11,1.08,.40,0xb99b87],[a+ancho*.48,e-.13,.10,1.29,.25,0xb9bdba]]
      for(const [a,e,h,H,d,c] of franjas)
        b.face('solid',[P(a,y+h),P(a+d,y+H),P(e-d,y+H-.33),P(e,y+h+.11)],c)
    }
  }
}

function rotulosLiceosYPadel100(b,T,mats,altura,clave){
  const padel=clave==='Padel100'
  if(mats&&!mats[clave]&&typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=1536
    canvas.height=192
    const g=canvas.getContext('2d')
    if(padel){
      g.fillStyle='#f3f2e9'
      g.fillRect(0,0,1536,192)
      g.fillStyle='#263c58'
      g.font='800 150px Arial, sans-serif'
      g.textAlign='left'
      g.textBaseline='middle'
      g.fillText('PÁDEL',65,98,947)
      g.lineWidth=8
      g.strokeStyle='#263c58'
      g.strokeRect(922,20,525,153)
      g.textAlign='center'
      g.fillText('100',1185,101,470)
    }else{
      g.fillStyle='#343938'
      g.font='650 104px Arial, sans-serif'
      g.textAlign='center'
      g.textBaseline='middle'
      g.fillText('DIRECCION GENERAL LICEOS DEL EJERCITO',768,104,1485)
    }
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.44})
  }
  if(!mats?.[clave])return
  const {a,e,z,Z,y,h}=padel?
    {a:549.07,e:557.02,z:-979.06,Z:-979.14,y:2.45,h:3.42}:
    {a:571.10,e:539.10,z:-1058.20,Z:-1057.00,y:6.22,h:7.34}
  const base=padel?altura((a+e)*.5,(z+Z)*.5):altura(584,-1070)
  const P=(x,z,y)=>[x,y+base-altura(x,z),z]
  b.face(clave,[P(a,z,y),P(a,z,h),P(e,Z,h),P(e,Z,y)],0xffffff,[1,0,1,1,0,1,0,0])
  if(padel)b.box('solid',0xd4d7d2,558.49,2.86,-976.17,1.29,.57,.077)
}

function terrazaPadel100(b,n){
  for(const x of [549.68,552.14,554.50]){
    const z=-980.14
    b.rod('solid',0x66635d,[x,.10,z],[x,2.37,z],.038,.031,6)
    b.rod('solid',0xa83836,[x,2.10,z],[x,2.37,z],.90,.07,n===2?10:6)
  }
}

function remateClubPadel100(b,altura){
  const x=539.8,z=-949.7,y=13.45
  const base=altura(x,z)
  const P=(x,h,z)=>[x,h+base-altura(x,z),z]
  const v=[P(x-4.37,y,z-4.17),P(x+4.37,y,z-4.17),P(x+4.37,y,z+4.17),P(x-4.37,y,z+4.17)]
  const pico=P(x,y+2.88,z)
  for(let j=0;j<4;j++){
    const e=(j+1)%4
    b.face('clay',[v[j],pico,v[e]],0xa87862,[0,0,1,1,2,0])
    b.face('clay',[v[e],pico,v[j]],0xa87862,[2,0,1,1,0,0])
  }
}

function oficinasPignon100(b,[id,pisosCatastro,,ring],altura,T,n,mats){
  const pignon=id===376636627,sierra=id===719549201
  const pisos=pignon||sierra?pisosCatastro:8
  const contorno=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(contorno))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const ladrillo=pignon?0xd0a389:sierra?0x69514b:0xc6957e,paso=3.22,alto=pisos*paso+.44
  const material='VidrioPignon100'
  if(mats&&!mats[material])
    mats[material]=new T.MeshPhongMaterial({color:0x575f64,specular:0x24282b,shininess:12})
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+sentido+ring.length)%ring.length]
    const l=Math.hypot(X-x,Z-z)
    if(l<.05)continue
    const u=(X-x)/l,v=(Z-z)/l
    const p=(s,y,d=0)=>P(x+s*u+v*d,y,z+s*v-u*d)
    const paño=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
      [a*.50,y*.50,a*.50,h*.50,e*.50,h*.50,e*.50,y*.50])
    paño(sierra?'solid':'clay',ladrillo,0,l,-.27,alto)
    if(sierra)paño('clay',0x9c7464,0,l,-.22,3.44,.022)
    if(l<2.4)continue
    const a=Math.min(.61,l*.14),e=l-a
    for(let k=0;k<pisos;k++){
      const y=.53+k*paso,h=y+(sierra&&k?2.61:1.89)
      paño('solid',0x424b49,a-.085,e+.085,y-.069,h+.083,.023)
      paño(mats?.[material]?material:'glass',sierra?0x414e57:0x647276,a,e,y,h,.046)
      if(sierra&&k)paño('solid',0x5e696d,a,e,h-.043,h+.057,.063)
      for(let q=a+.92;q<e-.14;q+=n===2?1.20:2.40)
        paño('solid',0x606b68,q-.027,q+.027,y+.017,h-.013,.064)
    }
    if(sierra&&u>.61&&z<-965&&Z<-965&&l>5){
      const módulos=Math.max(2,Math.round(l/3.55)),w=l/módulos
      for(let j=0;j<módulos;j++){
        const a=j*w,e=(j+1)*w,m=a+w*.28
        b.face('solid',[p(a,alto-.05,.092),p(m,alto+1.18,.092),p(e,alto-.05,.092)],0x4c5556)
        b.rod('steel',0x7a6a57,p(a,alto-.05,.113),p(m,alto+1.23,.113),.034,.034,6)
        b.rod('steel',0x7a6a57,p(m,alto+1.23,.113),p(e,alto-.05,.113),.034,.034,6)
      }
    }
    if(!sierra&&!pignon&&u>.59&&z<-968&&Z<-968&&l>7){
      for(let k=1;k<pisos;k++){
        const y=.50+k*paso
        paño('cement',0xb3aba0,.10,l-.10,y-.24,y-.08,.42)
        paño('glass',0x82948c,.15,l-.15,y-.079,y+.43,.438)
        paño('steel',0x747e75,.16,l-.16,y+.41,y+.464,.447)
      }
    }
    if(pignon&&u>.63&&z<-970&&Z<-970&&l>12){
      const a=l*.13,e=l*.87,m=(a+e)*.5
      b.face('clay',[p(a,alto-.05,.09),p(m,alto+3.74,.09),p(e,alto-.05,.09)],ladrillo)
      b.face(mats?.[material]?material:'glass',[p(a+.99,alto+.22,.108),p(m,alto+2.61,.108),p(e-.99,alto+.22,.108)],0x536064)
      b.rod('steel',0x4f5756,p(a-.08,alto-.04,.13),p(m,alto+3.81,.13),.047,.047,7)
      b.rod('steel',0x4f5756,p(m,alto+3.81,.13),p(e+.08,alto-.04,.13),.047,.047,7)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(contorno,[])){
    const v=tri.map(i=>P(ring[i][0],alto,ring[i][1])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x929289)
  }
}

function vallasEstacionOnce100(b,n){
  if(n!==2)return
  for(const [x,z,y,c] of [[486.51,-988.72,7.72,0x557858],[533.65,-1001.14,9.00,0xb17789]]){
    b.rod('steel',0x737d73,[x,.19,z],[x,y+.72,z],.107,.076,9)
    b.box('solid',0x68716b,x,y+.61,z,5.12,1.83,.19)
    const P=(s,h)=>[x+s,y+h,z-.11]
    b.face('solid',[P(-2.43,-.23),P(-2.43,1.45),P(2.43,1.45),P(2.43,-.23)],c)
    b.face('solid',[P(.55,-.19),P(.07,1.44),P(2.39,1.44),P(2.39,-.19)],0x8e9692)
  }
}

function casaBodegaOnceB100(b,[id,,,ring],altura,T,n){
  const bodega=id===1344099974
  const puntos=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(puntos))
  const base=altura(bodega?488:453,bodega?-1062:-1071)
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  const techo=bodega?3.49:6.24
  const cumbrera=489.0
  const perfil=x=>techo+(bodega?Math.max(0,1.12-.24*Math.abs(x-cumbrera)):0)
  const color=bodega?0xca977c:0xf1eee2
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length]
    const l=Math.hypot(X-x,Z-z)
    if(l<.065)continue
    const u=(X-x)/l,v=(Z-z)/l
    const p=(s,y,d)=>P(x+s*u+d*v,y,z+s*v-d*u)
    const cara=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    cara(bodega?'clay':'cement',color,0,l,-.45,techo,0)
    cara('cement',0x94968e,0,l,-.32,.53,.048)
    if(bodega){
      const segmentos=(x-cumbrera)*(X-cumbrera)<0?[0,(cumbrera-x)/u,l]:[0,l]
      for(let j=1;j<segmentos.length;j++){
        const a=segmentos[j-1],e=segmentos[j]
        b.face('clay',[p(a,techo-.015,.002),p(a,perfil(x+a*u),.002),p(e,perfil(x+e*u),.002),p(e,techo-.015,.002)],color)
      }
    }else if(l>3.32){
      for(const y of [1.01,3.88]){
        cara('solid',0x4d5653,.21,l-.21,y-.06,y+1.72,.041)
        cara('glass',0x46575b,.26,l-.26,y,y+1.63,.066)
        for(let s=.79;s<l-.29;s+=n===2?1.19:2.38)
          cara('solid',0x767f77,s-.028,s+.028,y,y+1.63,.079)
      }
      cara('cement',0xecebe1,.025,l-.025,techo-.21,techo+.04,.142)
    }
  }
  const mitades=bodega?[-1,1].map(signo=>ring.flatMap(([x,z],i)=>{
    const [X,Z]=ring[(i+1)%ring.length]
    const a=(x-cumbrera)*signo,e=(X-cumbrera)*signo
    const pts=a>=0?[[x,z]]:[]
    if(a*e<0)pts.push([cumbrera,z+(Z-z)*(cumbrera-x)/(X-x)])
    return pts
  })):[ring]
  for(const plano of mitades){
    const contorno=plano.map(p=>new T.Vector2(...p))
    for(const tri of T.ShapeUtils.triangulateShape(contorno,[])){
      const v=tri.map(i=>P(plano[i][0],perfil(plano[i][0])+.018,plano[i][1])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face(bodega?'solid':'cement',v,bodega?0x74797b:0xa1a199)
    }
  }
}

function bordeOnceB100(b,n){
  const p=(x,y,d=0)=>[x,y,-1040.35-(x-476)*.038+d]
  for(const [a,e] of [[449.4,468.9],[472.2,481.0],[490.1,497.4]]){
    for(const y of [.45,1.67])b.rod('solid',0x484d4a,p(a,y),p(e,y),.028,.028,7)
    for(let x=a;x<e;x+=n===2?.235:.465)b.rod('solid',0x515853,p(x,.31),p(x,1.75),.017,.017,6)
  }
  for(const x of [470.2,471.0,481.3,488.1])
    b.rod('solid',0x444c49,p(x,.19,1.84),p(x,.83,1.84),.058,.053,8)
  const palmaX=492.12,palmaZ=-1043.0
  b.rod('solid',0x81715b,[palmaX,.20,palmaZ],[palmaX+.29,5.54,palmaZ-.21],.098,.056,10)
  for(let j=0;j<(n===2?10:6);j++){
    const a=j*2.39996,dx=Math.cos(a),dz=Math.sin(a)
    const V=[[palmaX+.29,5.48,palmaZ-.21],[palmaX+.29+dx*.92-dz*.16,5.87,palmaZ-.21+dz*.92+dx*.16],
      [palmaX+.29+dx*1.46,5.24,palmaZ-.21+dz*1.46],[palmaX+.29+dx*.92+dz*.13,5.81,palmaZ-.21+dz*.92-dx*.13]]
    b.face('solid',V,0x758557)
    b.face('solid',[...V].reverse(),0x758557)
  }
  const farolX=470.8
  b.rod('steel',0x78817a,p(farolX,.22,1.33),p(farolX,4.12,1.33),.047,.033,8)
  for(const x of [farolX-.44,farolX+.44]){
    b.rod('steel',0x78817a,p(farolX,3.76,1.33),p(x,4.05,1.33),.034,.026,7)
    b.rod('solid',0xd7d9ca,p(x,4.03,1.33),p(x,4.24,1.33),.135,.111,10)
  }
  const x=478.81,z=-1042.12
  b.rod('steel',0x4c7182,[x,.21,z],[x,12.40,z],.26,.18,12)
  b.box('solid',0x606b67,x,12.37,z,6.72,2.80,.14)
  b.box('solid',0x6d7d70,x,12.37,z-.083,6.50,2.57,.064)
  const V=(s,y)=>[x+s,y,z-.122]
  b.face('solid',[V(.02,11.27),V(-.36,12.95),V(1.61,13.29),V(2.82,11.73)],0xa77957)
  b.face('solid',[V(-2.62,11.36),V(-2.05,12.22),V(.27,12.65),V(.54,11.57)],0xc08b6a)
  b.face('solid',[V(.92,12.02),V(.74,13.33),V(1.49,13.46),V(1.76,12.20)],0xb37f45)
  if(n===2)for(let s=-3.20;s<3.20;s+=.64)
    b.rod('solid',0x7d8982,[x+s,11.02,z+.098],[x+s+.59,13.67,z+.098],.034,.034,6)
}

function coronaVidrioOnceB100(b,altura){
  const x=454.2,z=-944.1,y=.16+16*3.62
  const P=(x,h,z)=>[x,h+altura(454.2,-944.1)-altura(x,z),z]
  for(const [cx,Z,ancho,fondo,alto] of [[x,z,14.3,12.7,2.12],[451.6,-945.2,8.4,7.6,1.39]]){
    b.box('glass',0x688a9d,...P(cx,y+alto*.53+(ancho<10?2.12:0),Z),ancho,alto,fondo)
    b.box('steel',0x748480,...P(cx,y+alto+.13+(ancho<10?2.12:0),Z),ancho+.21,.25,fondo+.18)
  }
  b.rod('steel',0x747d7d,P(451.6,y+3.40,-945.2),P(451.6,y+6.91,-945.2),.054,.028,8)
}

function contenedorOnceB100(b){
  const x=490.45,z=-1002.4
  b.box('solid',0x628c81,x,1.67,z,4.05,2.83,2.20,-.011)
  b.box('solid',0xb8a258,x,3.08,z,4.17,.114,2.28,-.011)
  for(const x of [488.41,492.48])b.box('solid',0xb59e52,x,1.63,z,.089,2.83,2.3,-.011)
  for(let x=488.57;x<492.39;x+=.34)
    b.box('solid',0x719d90,x,1.63,-1003.524,.036,2.70,.066,-.011)
}

function senalTreintaEstacion100(b,T,mats){
  const clave='limiteTreintaEstacion100'
  if(mats&&!mats[clave]&&typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=384
    canvas.height=384
    const g=canvas.getContext('2d')
    g.fillStyle='#eeeade'
    g.beginPath()
    g.arc(192,192,185,0,Math.PI*2)
    g.fill()
    g.lineWidth=29
    g.strokeStyle='#ac4940'
    g.beginPath()
    g.arc(192,192,168,0,Math.PI*2)
    g.stroke()
    g.fillStyle='#3e423c'
    g.font='700 176px Arial, sans-serif'
    g.textAlign='center'
    g.textBaseline='middle'
    g.fillText('30',192,198,286)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.43})
  }
  const x=437.4,z=-1012.45
  b.rod('steel',0x82867d,[x,.24,z],[x,2.74,z],.030,.028,7)
  if(mats?.[clave])
    b.face(clave,[[x+.030,2.12,z-.305],[x+.030,2.73,z-.305],[x+.030,2.73,z+.305],[x+.030,2.12,z+.305]],
      0xffffff,[1,0,1,1,0,1,0,0])
}

const ladrilloResidencialP31=0xbb8f75

function terrazasOnceB100(b,[id,pisos,,ring],n,altura,T){
  const vivienda=id===1328129150,crema=id===1227541908
  const ladrillo=ladrilloResidencialP31,beige=crema?0xe1d8c6:0xd1c7b2,baranda=0xd3d6ca
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.max(...cotas)+Math.min(...cotas))*.5
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  const paso=2.96,techo=pisos*paso+.41
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length]
    const l=Math.hypot(X-x,Z-z)
    if(l<.065)continue
    const u=(X-x)/l,v=(Z-z)/l
    const p=(s,y,d)=>P(x+s*u+d*v,y,z+s*v-d*u)
    const f=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,m==='clay'?[a*.42,y*.43,a*.42,h*.43,e*.42,h*.43,e*.42,y*.43]:undefined)
    const calle=u<-.5&&Math.max(z,Z)>-1043
    f(vivienda?'clay':'cement',vivienda?ladrillo:beige,0,l,-.33,techo,0)
    if(l<2.30)continue
    for(let k=0;k<pisos;k++){
      const y=k*paso
      if(vivienda){
        const w=l/Math.max(1,Math.round(l/(calle?4.22:5.96)))
        for(let a=.18;a<l-.49;a+=w){
          const e=Math.min(l-.14,a+w*.78)
          f('solid',baranda,a-.041,e+.041,y+.67,y+2.18,.037)
          f('glass',0x5a6865,a,e,y+.73,y+2.12,.053)
          f('solid',baranda,(a+e)*.5-.022,(a+e)*.5+.022,y+.73,y+2.13,.065)
        }
        if(!calle)continue
        if(k){
          const a=.11,e=l-.11,prof=.96
          b.face('cement',[p(e,y+.07,.064),p(e,y+.07,prof),p(a,y+.07,prof),p(a,y+.07,.064)],0xb7b1a5)
          f('cement',0xb7b1a5,a,e,y-.085,y+.07,prof)
          for(const h of [y+.40,y+1.18])f('solid',baranda,a,e,h,h+.041,prof+.018)
          for(let x=a+.20;x<e-.12;x+=n===2?.28:.55)
            f('solid',baranda,x-.014,x+.014,y+.21,y+1.21,prof+.023)
        }else if(n===2)for(let x=.22;x<l-.17;x+=.36)
          f('solid',baranda,x-.013,x+.013,.70,2.19,.077)
      }else{
        f('cement',0xd7cebc,.031,l-.031,y-.06,y+.53,.123)
        if(crema&&calle&&k){
          const a=.16,e=l-.14,vuelo=k<4?1.24:.93
          b.face('cement',[p(e,y+.14,.07),p(e,y+.14,vuelo),p(a,y+.14,vuelo),p(a,y+.14,.07)],0xc8c2b2)
          f('cement',beige,a,e,y-.06,y+.17,vuelo)
          f('glass',0x81938e,a,e,y+.17,y+.79,vuelo+.018)
          f('solid',0x737d76,a,e,y+.78,y+.825,vuelo+.026)
        }
        f('glass',0x565f60,.16,l-.16,y+.59,y+2.27,.052)
        for(let s=.56;s<l-.19;s+=n===2?1.37:2.74)
          f('solid',0x757c78,s-.023,s+.023,y+.60,y+2.26,.068)
      }
    }
    if(calle&&!vivienda&&!crema){
      const a=l*.30,e=l*.66
      f('solid',0x383f3e,a-.11,e+.11,.17,2.58,.152)
      f('solid',0xd6d3c8,a+.095,e-.095,.24,2.38,.178)
      const mitad=(a+e)*.50
      f('solid',0x777e79,mitad-.026,mitad+.026,.29,2.38,.189)
      for(const s of [mitad-.19,mitad+.16])
        f('steel',0x545c56,s,s+.036,1.01,1.49,.198)
      f('solid',0x49534f,a-.14,e+.14,2.54,2.79,.43)
      b.face('solid',[p(a-.14,2.79,.43),p(a-.14,2.79,.072),p(e+.14,2.79,.072),p(e+.14,2.79,.43)],0x49534f)
    }
    if(calle&&vivienda){
      if(l>20){
        const a=l*.57,e=a+1.70,y=paso+.48
        f('solid',0xd8d6cb,a,e,y,y+.45,.989)
      }
      for(const y of [techo+.28,techo+1.07])f('solid',baranda,.07,l-.07,y,y+.043,.10)
      if(n===2)for(let x=.17;x<l-.12;x+=.40)f('solid',baranda,x-.016,x+.016,techo+.22,techo+1.09,.105)
    }
  }
  for(const ids of T.ShapeUtils.triangulateShape(forma,[])){
    const v=ids.map(i=>P(ring[i][0],techo,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa29d90)
  }
  if(vivienda){
    b.box('clay',ladrillo,...P(396.19,techo+1.07,-1049.12),10.26,2.14,6.82,.021)
    b.box('glass',0x586865,...P(396.19,techo+1.11,-1045.70),9.66,1.30,.079,.021)
    b.box('cement',0xb3aca0,...P(396.19,techo+2.17,-1049.12),10.40,.102,7.0,.021)
    for(const x of [398.21,407.82]){
      b.rod('steel',0x858b80,P(x,techo+.16,-1043.45),P(x,techo+2.58,-1043.45),.025,.022,8)
      b.rod('steel',0x858b80,P(x-.39,techo+2.37,-1043.45),P(x+.41,techo+2.37,-1043.45),.022,.022,7)
    }
    b.box('clay',ladrillo,...P(410.48,techo+.83,-1045.14),.73,1.64,.88,.035)
    b.box('cement',0xbebbae,...P(410.48,techo+1.68,-1045.14),.90,.103,1.06,.035)
    for(const x of [386.3,389.4]){
      for(const z of [-1041.9,-1044.2])b.rod('steel',baranda,P(x,techo,z),P(x,techo+1.96,z),.029,.029,8)
      b.rod('steel',baranda,P(x,techo+1.92,-1041.9),P(x,techo+1.92,-1044.2),.039,.039,8)
      if(n===2)b.rod('solid',0x738359,P(x+.23,techo,-1042.8),P(x+.23,techo+.48,-1042.8),.17,.14,8)
    }
    for(let z=-1044.2;z<=-1041.7;z+=.57)b.rod('steel',baranda,P(386.3,techo+1.92,z),P(389.4,techo+1.92,z),.028,.028,7)
  }else if(crema)b.box('cement',beige,...P(347.08,techo+.64,-1049.21),6.53,1.28,6.19,.019)
  else b.box('solid',0x676b66,...P(421.9,techo+.59,-1054.35),6.39,1.17,5.74,.025)
}

function cierresResidencialesP31(b,n){
  const x0=392.0,P=(x,y,d)=>[x,y,-1034.59-.026*(x-x0)+d],baranda=0xc9cdc2
  for(const [a,e] of [[379.28,390.93],[394.19,410.72]]){
    b.box('clay',ladrilloResidencialP31,...P((a+e)*.5,.39,0),e-a,.44,.27,.026)
    for(const h of [.67,1.52])b.rod('solid',baranda,P(a,h,0),P(e,h,0),.024,.024,7)
    for(let x=a+.03;x<e-.04;x+=n===2?.19:.38)
      b.rod('solid',baranda,P(x,.58,0),P(x,1.58,0),.014,.014,6)
    for(let x=a+.45;x<e-.34;x+=.91)
      b.rod('solid',0x75835e,P(x,.21,-.39),P(x+.02,.48,-.39),.19,.17,7)
  }
  b.rod('steel',0x888a81,P(424.61,.29,-.75),P(424.61,4.85,-.75),.031,.028,8)
  const v=[P(424.61,4.66,-.742),P(425.81,4.62,-.65),P(425.77,3.98,-.63),P(424.61,4.01,-.742)]
  b.face('solid',v,0xa75450)
  b.face('solid',[...v].reverse(),0xa75450)
}

function ciclorutaYJardinP31(b,n){
  const p=(x,y,d=0)=>[x,y,-1029.47-.041*(x-419)+d]
  for(const [a,e] of [[388.05,400.92],[401.10,415.05],[418.64,427.57],[429.94,443.1]]){
    const v=[p(a,.138,-.32),p(a,.138,1.34),p(e,.138,1.34),p(e,.138,-.32)]
    b.face('paint',v,0x4c7894)
    const w=[p(a,.144,.44),p(a,.144,.516),p(e,.144,.516),p(e,.144,.44)]
    b.face('paint',w,0xc9aa4a)
    b.face('pavers',[p(a,.213,-1.64),p(a,.213,-.51),p(e,.213,-.51),p(e,.213,-1.64)],
      0xb1a186,[a*.6,0,a*.6,1,e*.6,1,e*.6,0])
  }
  b.face('pavers',[p(390.99,.22,-4.27),p(390.99,.22,-1.06),p(394.1,.22,-1.06),p(394.1,.22,-4.27)],
    0xab7563,[0,0,0,2,2,2,2,0])
  for(const x of [430.15,431.37,432.64]){
    b.rod('solid',0x5b625d,p(x,.19,-.46),p(x,.87,-.46),.055,.054,8)
  }
  const x=433.96,z=-1040.81
  b.rod('steel',0x8e9188,[x,.18,z],[x,17.22,z],.164,.106,9)
  b.rod('steel',0x747d74,[x,15.80,z],[x,18.04,z],.123,.098,9)
  for(let j=0;j<(n===2?11:7);j++){
    const a=j*2.39996,u=Math.cos(a),v=Math.sin(a)
    const v1=[[x,17.67,z],[x+u*.94-v*.21,18.25,z+v*.94+u*.21],
      [x+u*1.82,17.10,z+v*1.82],[x+u*.93+v*.21,17.88,z+v*.93-u*.21]]
    b.face('solid',v1,0x697851)
    b.face('solid',[...v1].reverse(),0x697851)
  }
  if(n===2){
    const x=443.2,z=-1037.25
    b.rod('steel',0x798279,[x,.19,z],[x,5.91,z],.065,.047,8)
    for(const d of [.21,.38]){
      b.rod('solid',0x4b534e,[x,5.72,z+d],[416.11,6.02,-1035.96+d],.021,.021,6)
      b.rod('solid',0x4b534e,[416.11,6.02,-1035.96+d],[400.68,6.53,-1035.54+d],.021,.021,6)
    }
  }
}

function obraCarreraOnceB100(b,n,sur){
  const p=(x,y,d=0)=>[x,y,(sur?-1009.72:-1031.01)-(x-431)*.040+d]
  if(!sur){
    for(const [a,e] of [[405.12,416.6],[421.84,432.57],[436.71,446.19]]){
      b.face('solid',[p(a,.226,-1.90),p(e,.226,-1.90),p(e,.226,-.43),p(a,.226,-.43)],0xa79980)
      for(let x=a+.24;x<e-.65;x+=1.46){
        b.box('solid',0xb75946,...p(x,.45),1.19,.58,.25,.04)
        b.box('solid',0xc57848,...p(x,.756),1.18,.07,.23,.04)
      }
    }
  }
  const verde=0x617b59,azul=0x4e7290
  for(const [a,e] of (sur?[[443.2,455.3],[460.1,472.5]]:[[409.4,425.25],[435.16,446.7]])){
    for(let x=a;x<e+.1;x+=1.41)b.rod('solid',0x747d73,p(x,.22,-1.0),p(x,1.56,-1.0),.023,.023,7)
    const v=[p(a,.34,-1),p(a,1.31,-1),p(e,1.31,-1),p(e,.34,-1)]
    const color=sur||a<420?azul:verde
    b.face('solid',v,color)
    b.face('solid',[...v].reverse(),color)
    if(!sur){
      const v=[p(a,1.31,-1.008),p(a,1.35,-1.008),p(e,1.35,-1.008),p(e,1.31,-1.008)]
      b.face('solid',v,0xc5a14b)
      b.face('solid',[...v].reverse(),0xc5a14b)
    }
  }
}

function pasoYSeñalP32Calle100(b,n,T,mats){
  const p=(x,y,d)=>[x,y,-1029.47-.041*(x-419)+d]
  const verde=0x63846d
  for(const [a,e] of [[360.21,365.38],[365.53,371.22]]){
    b.face('paint',[p(a,.140,-.31),p(a,.140,1.18),p(e,.140,1.18),p(e,.140,-.31)],verde)
    if(n===2)for(let x=a+.18;x<e-.47;x+=1.09)
      b.face('paint',[p(x,.146,.94),p(x,.146,1.095),p(x+.36,.146,1.095),p(x+.36,.146,.94)],0xe2dfd0)
  }
  for(const [a,e] of [[340.18,347.4],[350.0,355.42]]){
    b.box('cement',0xc6c3b7,...p((a+e)*.5,.263,-3.23),e-a,.17,.67,.04)
    for(let x=a+.17;x<e-.18;x+=.57)
      b.rod('solid',0x657a55,p(x,.31,-3.23),p(x+.06,.67,-3.23),.236,.223,8)
  }
  const x=372.03
  const P=(a,y,d)=>p(x+a,y,d)
  b.rod('steel',0x747e77,P(0,.23,-1.52),P(0,2.19,-1.52),.032,.031,8)
  b.box('solid',0xc1814e,...P(0,1.89,-1.52),.95,.48,.069,.04)
  const clave='DesvioP32Calle100'
  if(!mats[clave]&&typeof document!=='undefined'){
    const tela=document.createElement('canvas')
    tela.width=432
    tela.height=192
    const g=tela.getContext('2d')
    g.fillStyle='#c78b53'
    g.fillRect(0,0,432,192)
    g.fillStyle='#282c27'
    g.textAlign='center'
    g.textBaseline='middle'
    g.font='700 66px Arial, sans-serif'
    g.fillText('DESVÍO',216,92,383)
    const map=new T.CanvasTexture(tela)
    map.colorSpace=T.SRGBColorSpace
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  if(mats[clave])b.face(clave,[P(.460,1.67,-1.477),P(.460,2.11,-1.477),P(-.460,2.11,-1.477),P(-.460,1.67,-1.477)],0xffffff,
    [1,0,1,1,0,1,0,0])
}

function mallaObraP32Calle100(b,n){
  const p=(x,y,d)=>[x,y,-1008.59-.036*(x-384)+d]
  for(const [a,e] of [[359.69,371.52],[373.41,388.62],[389.69,398.27]]){
    const v=[p(a,.24,0),p(a,1.17,0),p(e,1.13,0),p(e,.24,0)]
    b.face('solid',v,0x5a7994)
    b.face('solid',[...v].reverse(),0x5a7994)
    for(let x=a;x<e+.09;x+=n===2?1.39:2.65)
      b.rod('steel',0x747c77,p(x,.18,.055),p(x,1.36,.055),.024,.024,7)
  }
}

function oficinasClarasCarreraTrece100(b,[id,pisos,,ring],n,altura,T){
  const bajo=id===1870667391,blanco=0xe1e1d8,techo=pisos*3.17+.34
  const plano=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(plano))
  const cotas=ring.map(p=>altura(...p)),base=(Math.max(...cotas)+Math.min(...cotas))*.5
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length]
    const l=Math.hypot(X-x,Z-z)
    if(l<.08)continue
    const u=(X-x)/l,v=(Z-z)/l
    const p=(s,y,d)=>P(x+s*u+d*v,y,z+s*v-d*u)
    const panel=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    const calle=u>.47&&Math.min(z,Z)<-962
    panel('cement',blanco,0,l,-.28,techo,0)
    if(l<2.28)continue
    for(let k=0;k<pisos;k++){
      const y=.69+k*3.17
      panel('solid',0x616d6e,.15,l-.15,y-.056,y+1.83,.036)
      panel('glass',0x59686c,.20,l-.20,y,y+1.73,.057)
      for(let s=.58;s<l-.21;s+=n===2?1.31:2.62)
        panel('steel',0x727b78,s-.020,s+.020,y,y+1.73,.073)
      panel('cement',0xd0d2ca,.03,l-.03,y-.27,y-.07,.112)
    }
    if(calle){
      const y=bajo?3.22:techo-2.72
      panel('solid',0x7a8382,.11,l-.11,y,techo+.08,.17)
      for(let s=.22;s<l-.13;s+=n===2?.28:.55)
        panel('steel',0xa4aca8,s,s+.063,y+.04,techo+.06,.202)
      if(!bajo&&l>6.2)panel('solid',0x5f7c65,l*.29,l*.67,techo-1.82,techo-1.04,.237)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(plano,[])){
    const v=tri.map(i=>P(ring[i][0],techo,ring[i][1])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0xa0a29b)
  }
  if(!bajo){
    const x=400.03,z=-949.4
    b.rod('steel',0x7e8681,P(x,techo,z),P(x,techo+3.16,z),.033,.025,8)
    b.rod('steel',0x7d8580,P(x-.49,techo+2.86,z),P(x+.53,techo+2.86,z),.026,.025,7)
  }
}

function residenciasBlancasP33Calle100(b,[id,pisos,,ring],n,altura,T){
  const esquina=id===1972907806,techo=pisos*2.92+.33
  const color=esquina?0xe6e2d8:0xd9d1bf
  const plano=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(plano))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+signo+ring.length)%ring.length]
    const l=Math.hypot(X-x,Z-z)
    if(l<.076)continue
    const p=(s,y,d)=>P(x+(s*(X-x)+d*(Z-z))/l,y,z+(s*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    f('solid',color,0,l,-.28,techo)
    if(l<2.76)continue
    f('cement',0xb2ada1,.042,l-.048,-.18,.34,.062)
    for(let k=0;k<pisos;k++){
      const y=.75+k*2.92
      const calle=X-x<-6,N=Math.max(1,Math.round(l/(esquina?4.84:3.73)))
      for(let j=0;j<N;j++){
        const w=l/N,a=j*w+.28,e=(j+1)*w-.28
        if(e<a+.20)continue
        if(calle&&k===0&&j===N-1){
          f('solid',0x605f57,a,e,.28,2.54,.060)
          for(let u=a+.15;u<e-.083;u+=n===2?.165:.33)f('steel',0xd8d8cf,u,u+.054,.30,2.50,.085)
          continue
        }
        const d=calle&&k?(esquina?.47:.90):.065
        f('solid',0x4c5250,a,e,y-.06,y+1.64,.038)
        f('glass',0x5b6b6d,a+.072,e-.072,y,y+1.54,.064)
        f('steel',0x68706b,(a+e)*.5-.022,(a+e)*.5+.022,y,y+1.55,.079)
        f('solid',color,a-.095,e+.095,y-.34,y-.057,d)
        if(calle&&k){
          b.face('solid',[p(a,y-.065,.020),p(a,y-.065,d),p(e,y-.065,d),p(e,y-.065,.020)],color)
          f(esquina?'steel':'glass',esquina?0xb8b9af:0x81918e,a,e,y-.055,y+.57,d+.019)
          if(esquina&&n===2)for(let u=a+.14;u<e-.11;u+=.21)f('solid',0xd1d2c7,u,u+.024,y,y+.56,d+.035)
        }
      }
    }
    f('cement',color,.03,l-.03,techo-.24,techo+.12,.104)
  }
  for(const tri of T.ShapeUtils.triangulateShape(plano,[])){
    const v=tri.map(i=>P(ring[i][0],techo,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x9b998c)
  }
  if(esquina){
    b.box('cement',0xdfdacf,...P(332.18,techo+.61,-1050.04),8.62,1.22,6.24)
    b.box('cement',0xc7c3b6,...P(335.20,techo+.93,-1051.10),.77,1.87,.73)
  }else{
    b.box('solid',0xdad3c1,...P(319.03,techo+.68,-1051.15),6.64,1.36,5.70)
    b.rod('steel',0x83887e,P(319.24,techo+1.35,-1052.13),P(319.24,techo+3.02,-1052.13),.029,.021,7)
  }
}

function jardinesYObraP33Calle100(b,n){
  for(const [x,z,l] of [[327.17,-1035.81,3.40],[337.05,-1035.75,3.78],[347.37,-1036.11,4.81]]){
    b.box('cement',0xd4d3c6,x,.41,z,l,.39,.82,-.013)
    b.box('solid',0x6d7754,x,.626,z,l-.13,.063,.63,-.013)
    for(let a=-l*.42;a<l*.45;a+=n===2?.22:.42){
      b.rod('solid',0x75844d,[x+a,.62,z],[x+a+.031,.92,z+.042],.16,.115,7)
      if(n===2&&a%1<.28)b.rod('solid',0xb95d84,[x+a,.80,z+.11],[x+a,.934,z+.12],.067,.049,6)
    }
  }
  const Z=x=>-1001.88-.051*(x-346.70)
  for(const [a,e] of [[329.03,335.76],[336.08,342.21],[342.56,348.62]]){
    const p=(x,y,d=0)=>[x,y,Z(x)+d]
    for(let x=a;x<e-.03;x+=n===2?.11:.23)
      b.rod('solid',0x597a99,p(x,.26),p(x,1.15),.007,.007,5)
    for(let y=.27;y<1.20;y+=n===2?.103:.185)
      b.rod('solid',0x6486a1,p(a,y),p(e,y),.009,.009,5)
    for(const x of [a,(a+e)*.5,e])
      b.rod('solid',0x85755e,p(x,.19),p(x,1.32),.047,.043,7)
    const suelo=[p(e,.237,1.14),p(e,.237,.10),p(a,.237,.10),p(a,.237,1.14)]
    b.face('cement',suelo,0xa39278,[0,0,0,1,4,1,4,0])
    if(n===2)for(let k=0;k<13;k++){
      const x=a+.23+(e-a-.4)*((k*17)%29)/29,z=Z(x)+.31+((k*7)%13)*.041
      b.box('cement',k%3?0xaaa295:0x988e7e,x,.26+(k%3)*.012,z,.12+(k%5)*.03,.039,.077+(k%4)*.035,k*.37)
    }
  }
  for(const [x,z] of [[340.23,-1034.70],[348.89,-1034.83]]){
    b.box('solid',0x34383a,x,.233,z,.33,.071,.32)
    b.rod('solid',0xac4b3e,[x,.27,z],[x,.90,z],.082,.049,9)
    for(const y of [.44,.68])b.rod('solid',0xe2ddd0,[x,y,z],[x,y+.081,z],.069,.064,9)
  }
  b.rod('solid',0x81745c,[341.11,.19,-999.63],[341.28,5.90,-999.71],.123,.041,8)
  for(const [dx,y,dz] of [[-1.03,5.1,.34],[1.42,5.4,-.4],[-.71,6.6,.42],[.98,6.95,-.4]]){
    const base=[341.22,Math.min(y-1.4,5.79),-999.67],medio=[341.27+dx*.58,y-.46,-999.66+dz*.54]
    b.rod('solid',0x80745f,base,medio,.042,.022,7)
    b.rod('solid',0x80745f,medio,[341.27+dx,y,-999.66+dz],.022,.012,7)
  }
}

function frenteP34Calle100(b,[id,,,ring],n,altura,T){
  const torre=id===2131151131,oficinas=id===1840495738
  const crema=id===1256356936,sur=id===1865159827
  const arcilla=sur?0xa87963:0xb47c63,claro=0xd1d0c6,marco=0x59645f
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3)),z]
  const cuerpo=(anillo,desde,niveles)=>{
    const paso=torre?3.65:2.95,techo=desde+paso*niveles
    const forma=anillo.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
    for(let i=0;i<anillo.length;i++){
      const [x,z]=anillo[i],[X,Z]=anillo[(i+signo+anillo.length)%anillo.length]
      const l=Math.hypot(X-x,Z-z)
      if(l<.065)continue
      const p=(s,y,d)=>P(x+(s*(X-x)+d*(Z-z))/l,y,z+(s*(Z-z)-d*(X-x))/l)
      const f=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
      const calle=torre?X-x>11:X-x<-11
      f('solid',torre?0x56676c:oficinas?0xb8ad98:crema?0xc9bdab:arcilla,0,l,desde===0?-.31:desde,techo,0)
      if(!torre&&!oficinas&&!crema&&calle&&n===2){
        const junta=0xb99581
        for(let y=desde+.17;y<techo-.12;y+=.17){
          f('solid',junta,.02,l-.02,y,y+.008,.009)
        }
      }
      if(l<2.3)continue
      const N=Math.max(1,Math.round(l/(torre?3.00:3.64))),w=l/N
      for(let k=0;k<niveles;k++){
        const y=desde+k*paso,h=y+(torre?3.38:2.47),antepecho=y+(torre?.37:.73)
        const margen=torre?.06:oficinas?.035:.25
        for(let j=0;j<N;j++){
          const a=j*w+margen,e=(j+1)*w-margen
          if(e-a<.13)continue
          f('glass',torre?(j%3===0?0x678699:0x617c90):0x65716c,a,e,antepecho,h,.061)
          if(n===2)
            f('steel',torre?0x9ca9a8:0xcec8b9,(a+e)*.5-.021,(a+e)*.5+.021,antepecho,h,.075)
          if(!torre&&!oficinas&&calle&&k>0&&j===1){
            f('solid',claro,a-.18,e+.18,y+.44,y+.58,.61)
            b.face('cement',[p(a-.18,y+.58,.61),p(a-.18,y+.58,.024),p(e+.18,y+.58,.024),p(e+.18,y+.58,.61)],claro)
            f('glass',0x889591,a-.14,e+.14,y+.58,y+1.03,.627)
          }
        }
        if(torre&&calle&&k>0){
          const a=l*.21,e=l*.77
          f('solid',0xe1e0d9,a,e,y+.095,y+.86,.104)
        }
        if(crema&&calle&&k>0)f('solid',arcilla,.06,l-.06,y+.14,y+.68,.094)
        if(oficinas&&k>0)f('solid',0xc4b69e,.03,l-.03,y+.08,y+.66,.104)
        if(!torre&&!oficinas&&calle&&k===0&&desde===0){
          f('steel',marco,l*.13,l*.33,.24,2.43,.083)
          for(let q=l*.14;q<l*.32;q+=n===2?.20:.38)
            f('solid',0x92948a,q,q+.023,.31,2.37,.101)
        }
      }
      f('cement',torre?0x9aa7a7:claro,.021,l-.021,techo-.21,techo+.09,.087)
    }
    for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
      const v=tri.map(i=>P(anillo[i][0],techo,anillo[i][1])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,torre?0x838b89:0xa49e8e)
    }
  }
  cuerpo(ring,0,torre?10:oficinas?6:sur||crema?5:4)
  if(torre)cuerpo([[286.8,-964.8],[322.5,-966.5],[321.65,-934.6],[287.2,-933.3]],36.50,2)
  else if(crema){
    const h=14.82
    b.box('solid',arcilla,...P(269.12,h+.69,-1051.66),.86,1.43,.74,-.03)
    for(const x of [267.4,271.1,275.0,278.2])
      b.rod('steel',marco,P(x,h,-1038.22),P(x,h+.88,-1038.22),.030,.026,6)
    b.rod('steel',marco,P(267.4,h+.88,-1038.22),P(278.2,h+.88,-1038.22),.035,.035,7)
    for(const x of [267.9,269.6,271.3,273.0])
      b.rod('steel',marco,P(x,h+2.41,-1041.18),P(x,h+2.41,-1046.23),.043,.043,7)
    for(const x of [267.9,273.0])
      b.rod('steel',marco,P(x,h,-1041.18),P(x,h+2.41,-1041.18),.047,.041,7)
    b.rod('steel',marco,P(267.9,h+2.41,-1041.18),P(273.0,h+2.41,-1041.18),.046,.046,7)
  }else if(!oficinas&&!sur){
    cuerpo([[308.0,-1042.9],[297.8,-1042.8],[297.7,-1057.5],[307.9,-1057.5]],11.80,1)
    for(const x of [299.1,305.1])
      b.rod('solid',marco,P(x,11.86,-1040.1),P(x,14.24,-1040.1),.038,.038,6)
    for(const x of [299.1,300.6,302.1,303.6,305.1])
      b.rod('solid',marco,P(x,14.25,-1042.95),P(x,14.25,-1040.1),.043,.043,6)
    b.rod('solid',marco,P(299.1,14.25,-1040.1),P(305.1,14.25,-1040.1),.043,.043,6)
  }
}

function antejardinesP34Calle100(b,n){
  const x=288.40,z=-1036.35
  b.rod('solid',0x84765f,[x,.11,z],[x+.15,4.88,z-.13],.17,.091,9)
  for(let i=0;i<(n===2?9:6);i++){
    const a=i*2.39996,c=Math.cos(a),s=Math.sin(a)
    const v=[x+.15+c*.96,5.32,z-.13+s*.96]
    b.rod('solid',0x65774d,[x+.15,4.88,z-.13],v,.13,.11,6)
    b.rod('solid',0x647649,v,[x+.15+c*1.64,4.65,z-.13+s*1.64],.11,.016,6)
  }
  const avisoX=322.05,avisoZ=-1025.49
  b.rod('steel',0x8c8780,[avisoX,.10,avisoZ],[avisoX,2.28,avisoZ],.034,.030,7)
  b.box('solid',0xcc742e,avisoX,2.04,avisoZ,.54,.38,.045,-.03)

  for(const x of [300.3,305.1]){
    b.box('cement',0xc0b8a5,x,.38,-1036.5,2.43,.38,.70,-.014)
    b.box('solid',0x777451,x,.59,-1036.5,2.29,.062,.56,-.014)
    for(const a of [-.79,-.39,0,.42,.81])
      b.rod('solid',0x748153,[x+a,.58,-1036.50],[x+a,.85,-1036.51],.15,.099,6)
  }
  const Z=x=>-1000.48-.051*(x-307.90)
  for(const [a,e] of [[302.1,308.0],[308.26,314.14],[314.40,319.89]]){
    for(const x of [a,(a+e)*.5,e])
      b.rod('solid',0x706c5b,[x,.20,Z(x)],[x,1.27,Z(x)],.043,.040,7)
    for(let x=a;x<e;x+=n===2?.20:.36)
      b.rod('solid',0x627a71,[x,.26,Z(x)],[x,1.16,Z(x)],.010,.010,5)
    for(let y=.28;y<1.20;y+=n===2?.14:.24)
      b.rod('solid',0x6f8880,[a,y,Z(a)],[e,y,Z(e)],.012,.012,5)
  }
}

function oficinaOscuraP35Calle100(b,[id,pisos,,ring],n,altura,T,mats){
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const antracita=id===750345529?0x687579:id===742163636?0x545957:0x414442
  const techo=pisos*2.92+.86,altoPiso=id===742163636?3.53:2.92
  const altoTorre=id===742163636?pisos*altoPiso+.48:techo
  const plano=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(plano))
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.072)continue
    const p=(a,y,d=0)=>P(x+(a*(X-x)+d*(Z-z))/l,y,z+(a*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    f('solid',antracita,0,l,-.27,altoTorre)
    if(l<2.61)continue
    const m=Math.max(1,Math.round(l/(id===217298778?3.23:2.69))),w=l/m
    for(let k=0;k<pisos;k++){
      const y=.56+k*altoPiso
      for(let j=0;j<m;j++){
        const a=j*w+.17,e=(j+1)*w-.15
        f('steel',0x505e5f,a,e,y,y+2.19,.052)
        f('glass',k===0?0x465c5b:id===217298778?0x5e7774:id===750345529?0x4c7e83:0x627070,a+.065,e-.065,y+.070,y+2.13,.076)
        if(n===2)f('steel',id===750345529?0x99aaa7:0x556363,a+.080,e-.072,y+1.86,y+1.90,.093)
      }
      if(id===742163636&&l>9.5&&X-x>5){
        f('solid',0x648072,l*.73,l*.794,y-.46,Math.min(y+2.57,altoTorre),.163)
        if(k)for(const [a,e] of [[l*.10,l*.726],[l*.801,l*.90]])
          f('cement',0xd1d4c9,a,e,y-.48,y-.21,.970)
      }
      if(id===742163636&&l>6.2&&k>0){
        const y0=y-.51,y1=y-.22,a=l*.10,e=l*.90,d=.95
        f('cement',0x999b90,a,e,y0,y1,d)
        b.face('cement',[p(a,y1,.02),p(a,y1,d),p(e,y1,d),p(e,y1,.02)],0x999b90)
        f('glass',0x70817f,a+.047,e-.047,y1+.02,y1+.62,d+.022)
        f('solid',0x5d6864,a+.038,e-.038,y1+.61,y1+.665,d+.034)
      }
      if(id===750345529&&l>12&&X-x>8)
        f('solid',0xb6bab5,l*.18,l*.205,y-.50,Math.min(y+2.42,techo),.139)
    }
    if(id===750345529&&X-x>10){
      const clave=spinningPunto36Calle100(T,mats)
      if(clave)b.face(clave,[p(.62,3.11,.169),p(.62,4.06,.169),p(l-.62,4.06,.169),p(l-.62,3.11,.169)],0xffffff,[1,0,1,1,0,1,0,0])
    }
    f('solid',0x434842,.05,l-.05,altoTorre-.54,altoTorre+.125,.092)
  }
  for(const tri of T.ShapeUtils.triangulateShape(plano,[])){
    const v=tri.map(i=>P(ring[i][0],altoTorre,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x7b817b)
  }
  if(id===217298778)b.box('solid',0x474e4c,...P(250.7,techo+.74,-1046.57),9.46,1.46,8.31)
}

function separadorYJardinP35Calle100(b,n){
  for(const [x,z,w] of [[246.93,-1032.91,3.78],[256.82,-1033.17,3.46]]){
    b.box('cement',0xb7b4aa,x,.381,z,w,.38,.80,-.03)
    b.box('solid',0x6b7151,x,.596,z,w-.12,.065,.66,-.03)
    for(let a=-w*.42;a<w*.43;a+=n===2?.28:.51){
      b.rod('solid',0x718254,[x+a,.59,z],[x+a+.034,.875,z+.012],.132,.101,7)
      if(n===2)b.rod('solid',0xc5ac4c,[x+a,.84,z],[x+a+.038,.943,z+.042],.064,.055,6)
    }
  }
  const z=x=>-998.64-.057*(x-275.03)
  for(const [a,e] of [[267.61,274.06],[274.32,281.54],[281.81,288.44]]){
    const p=(x,y,d=0)=>[x,y,z(x)+d]
    for(const x of [a,(a+e)*.5,e])
      b.rod('solid',0x847865,p(x,.19),p(x,1.21),.042,.040,7)
    for(let x=a+.04;x<e;x+=n===2?.13:.25)b.rod('solid',0x698499,p(x,.286),p(x,1.11),.010,.010,5)
    for(let y=.32;y<1.12;y+=n===2?.12:.21)b.rod('solid',0x698499,p(a,y),p(e,y),.009,.009,5)
    b.face('cement',[p(a,.226,.22),p(a,.226,1.16),p(e,.226,1.16),p(e,.226,.22)],0x9e9078,[0,0,0,1,5,1,5,0])
  }
}

function equipamientoRampaCalle100(b,t,n){
  if(t.id==='1_-3'){
    const x=270.82,z=-1002.07
    b.rod('solid',0x817362,[x,.20,z],[x+.18,8.13,z-.28],.16,.041,9)
    for(const [u,v,H] of [[.97,1.12,7.25],[-1.58,-.76,8.84],[1.36,-.62,9.01],[-.44,1.72,9.25]]){
      const medio=[x+u*.52,H-1.04,z+v*.48]
      b.rod('solid',0x807461,[x+.14,H-2.20,z-.16],medio,.059,.032,7)
      b.rod('solid',0x807461,medio,[x+u,H,z+v],.032,.011,6)
    }
    const X=259.65,Z=-1002.49
    b.rod('steel',0x767975,[X,.24,Z],[X,7.18,Z],.072,.04,9)
    b.rod('steel',0x767975,[X,7.13,Z],[X-.115,7.23,Z-1.26],.04,.028,7)
    b.box('steel',0x737773,X-.115,7.20,Z-1.29,.23,.09,.37)
  }else{
    const x=269.26,z=-1033.46
    b.rod('steel',0x676d64,[x,.18,z],[x,2.37,z],.034,.030,7)
    b.face('solid',[[x-.42,1.88,z+.031],[x,2.29,z+.031],[x+.42,1.88,z+.031],[x,1.47,z+.031]],0xd28540)
    const X=260.40
    for(const a of [0,1.62,3.26,4.83])
      b.rod('steel',0x646759,[X+a,.24,-1032.63],[X+a,1.13,-1032.63],.027,.027,7)
    b.face('solid',[[X+4.83,.26,-1032.65],[X+4.83,1.03,-1032.65],
      [X,.95,-1032.65],[X,.26,-1032.65]],0x536e87)
  }
}

function spinningPunto36Calle100(T,mats){
  const clave='SpinningChico99Calle100'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=1024;c.height=144
    const g=c.getContext('2d')
    g.fillStyle='#232628';g.fillRect(0,0,1024,144)
    g.textAlign='center';g.textBaseline='middle';g.font='italic 900 80px Arial, sans-serif'
    g.fillStyle='#f0eee8';g.fillText('SPINNING CENTER',410,75,766)
    g.fillStyle='#e8bb4b';g.fillText('GYM',878,75,234)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function materialBogota100(T,mats,clave){
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas'),esLogo=clave==='Bogota100P37'
    c.width=1024;c.height=esLogo?192:1024
    const g=c.getContext('2d')
    if(esLogo){
      g.textAlign='center';g.textBaseline='middle';g.font='700 148px Arial, sans-serif'
      g.fillStyle='#626b68';g.fillText('BOGOTÁ 100',513,98,984)
      g.fillStyle='#e4e5da';g.fillText('BOGOTÁ 100',513,94,984)
    }else{
      g.fillStyle='#858e8a';g.fillRect(0,0,1024,1024)
      const hojas=['#749849','#afba62','#dfdfaa','#a4b77a','#e4e7d7','#586f4e']
      for(let j=0;j<11;j++)for(let k=0;k<8;k++){
        const x=(k+.4+(j%2)*.38)*128,y=j*98+((k*29+j*13)%33)
        const a=(k+j)%2?-.86:.72,w=29+((j*23+k*11)%37),h=13+((j*17+k*19)%14)
        g.save()
        g.translate(x,y)
        g.rotate(a)
        g.fillStyle=hojas[(j*5+k*3)%hojas.length]
        g.beginPath()
        g.moveTo(-w,0);g.bezierCurveTo(-w*.44,-h,w*.41,-h,w,0)
        g.bezierCurveTo(w*.41,h,-w*.44,h,-w,0);g.fill()
        g.restore()
      }
      g.globalCompositeOperation='destination-out'
      for(let j=6;j<1024;j+=13)for(let k=6+(j%2)*5;k<1024;k+=13){
        g.beginPath();g.arc(k,j,2.18,0,Math.PI*2);g.fill()
      }
      g.globalCompositeOperation='source-over'
      g.strokeStyle='#a6ada5';g.lineWidth=2.2
      for(let k=1;k<5;k++){
        g.beginPath();g.moveTo(k*204.8,0);g.lineTo(k*204.8,1024);g.stroke()
      }
      for(let j=1;j<7;j++){g.beginPath();g.moveTo(0,1024*j/7);g.lineTo(1024,1024*j/7);g.stroke()}
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.49})
  }
  return clave
}

function edificiosPunto36Calle100(b,[id,pisos,,ring],n,altura,T,mats){
  const celosía=id===1194395547,vecino=id===147564116,techo=celosía?21.79:vecino?pisos*3.01+.73:13.42
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.2)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.09)continue
    const p=(a,y,d=0)=>P(x+(a*(X-x)+d*(Z-z))/l,y,z+(a*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    f('solid',celosía?0xc7cbb9:vecino?0xbdb396:0xc28c7b,0,l,-.32,techo,0)
    if(l<3.1)continue
    const calle=celosía||vecino?X-x<-5.2:X-x>7.2
    if(celosía&&calle&&l>8){
      const piel=materialBogota100(T,mats,'RamasBogota100P37'),logo=materialBogota100(T,mats,'Bogota100P37')
      if(piel)b.face(piel,[p(.14,3.27,.092),p(.14,techo-.24,.092),p(l-.14,techo-.24,.092),p(l-.14,3.27,.092)],0xffffff,[1,0,1,1,0,1,0,0])
      if(logo)b.face(logo,[p(l*.16,techo+.14,.152),p(l*.16,techo+1.29,.152),p(l*.83,techo+1.29,.152),p(l*.83,techo+.14,.152)],0xffffff,[1,0,1,1,0,1,0,0])
      for(let k=1;k<7;k++){
        const y=.30+k*3.07
        f('solid',0x9ea99c,.08,l-.075,y,y+.092,.107)
      }
      f('glass',0x52696a,.10,l-.10,.38,3.19,.156)
      continue
    }
    for(let k=0;k<(celosía?7:vecino?pisos:4);k++){
      const y=.54+k*3.04
      if(vecino&&calle){
        f('glass',0x587d72,l*.12,l*.34,y-.25,y+2.57,.152)
        f('steel',0xced0bc,l*.12,l*.34,y-.28,y-.21,.177)
        for(const u of [.12,.19,.27,.34])f('steel',0xc2c7b6,l*u,l*u+.045,y-.24,y+2.57,.176)
      }
      if(celosía){
        f('glass',0x5a776c,.12,l-.12,y,y+2.30,.033)
        f('solid',0xd2d6c3,.045,l-.045,y+2.31,y+2.48,.063)
        for(let a=.14;a<l-.21;a+=n===2?.49:.97){
          f('solid',0xd3d7c3,a,a+.052,y,y+2.31,.072)
          if(calle&&Math.round(a*2+k)%3===0)
            b.face('solid',[p(a,y+.23,.087),p(a-.037,y+2.18,.087),p(a+.22,y+1.15,.087)],k%2?0x759267:0x67865d)
        }
      }else{
        const M=Math.max(1,Math.round(l/3.12)),w=l/M
        for(let j=0;j<M;j++){
          const a=j*w+.55,e=(j+1)*w-.57
          if(e<a+.08)continue
          f('solid',vecino?0xd8d0b9:0xdfd8cb,a-.085,e+.085,y-.074,y+1.94,.050)
          f('glass',vecino?0x638278:0x617372,a,e,y,y+1.85,.072)
          if(n===2)f('steel',0xd1d0c3,(a+e)*.5-.032,(a+e)*.5+.032,y,y+1.85,.091)
        }
      }
    }
    if(!celosía)f('solid',0xe1d8c9,.06,l-.06,techo-.42,techo+.028,.101)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(ring[i][0],techo,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x9ca095)
  }
  if(vecino){
    for(const [x,z] of [[188.91,-1042.39],[188.23,-1037.39],[193.39,-1036.24]]){
      b.box('cement',0xaca48f,...P(x,techo+.19,z),4.12,.38,1.26)
      b.box('solid',0x697c53,...P(x,techo+.39,z),3.89,.045,1.05)
      for(const d of [-1.56,-.73,.02,.87,1.61])
        b.rod('solid',0x718159,P(x+d,techo+.45,z),P(x+d+.03,techo+.87,z-.03),.23,.153,7)
    }
  }
  if(!celosía&&!vecino){
    const panel=(a,e)=>b.face('steel',[P(a,techo,-964.02),P(a,techo+2.15,-959.50),P(e,techo+2.15,-959.50),P(e,techo,-964.02)],0x565958)
    panel(216.14,232.06)
    const tapa=[[216.23,-959.50],[231.91,-959.50],[232.16,-942.28],[216.44,-942.28]]
    b.face('steel',tapa.map(([x,z])=>P(x,techo+2.15,z)).reverse(),0x575955)
    b.face('steel',[P(216.44,techo+2.15,-942.28),P(232.16,techo+2.15,-942.28),
      P(232.35,techo,-938.87),P(216.47,techo,-939.48)],0x565958)
    for(const [A,B,C,D] of [[[216.14,-964.02],tapa[0],tapa[3],[216.47,-939.48]],
      [[232.35,-938.87],tapa[2],tapa[1],[232.06,-964.02]]]){
      b.face('steel',[P(A[0],techo,A[1]),P(B[0],techo+2.15,B[1]),P(C[0],techo+2.15,C[1]),P(D[0],techo,D[1])],0x565958)
    }
    for(const x of [219.1,224.05,228.90]){
      b.box('solid',0xd2cbbc,...P(x,techo+1.35,-962.24),1.50,1.77,1.04)
      b.box('glass',0x5a6769,...P(x,techo+1.30,-962.83),.92,1.10,.044)
      b.box('steel',0x5c5e5c,...P(x,techo+2.28,-962.21),1.71,.15,1.22)
    }
    b.box('solid',0xaf7564,...P(229.86,techo+2.92,-954.32),.80,1.54,.74)
  }
}

function plazaYRampaPunto36Calle100(b,n,altura){
  const x=246.32,z=-1034.51,base=altura(x,z)
  const p=(a,y,d=0)=>[a,y+base-altura(a,z+d-.026*(a-x)),z+d-.026*(a-x)]
  const f=(m,c,a,e,y,h,d)=>b.face(m,[p(e,y,d),p(e,h,d),p(a,h,d),p(a,y,d)],c)
  f('steel',0x434d4b,236.41,262.78,.32,5.96,.18)
  f('glass',0x4e686c,236.52,262.67,.45,5.82,.212)
  for(let x=236.62;x<262.57;x+=n===2?1.22:2.44)
    f('steel',0x65716f,x,x+.049,.47,5.79,.242)
  for(const y of [2.75,5.74])f('steel',0x586362,236.52,262.65,y,y+.079,.247)
  for(const x of [241.53,243.27,244.99,259.48,261.20]){
    const a=[x,.22,-1030.85+.027*(x-243.0)],e=[x,.79,-1030.85+.027*(x-243.0)]
    b.rod('steel',0x636c67,a,e,.048,.044,8)
  }
  for(const x of [232.75,240.86,249.02]){
    const Z=-995.87-.054*(x-242)
    b.rod('cement',0x939287,[x,.20,Z],[x,.30,Z],.206,.198,11)
    b.rod('steel',0x73786e,[x,.302,Z],[x,.324,Z],.149,.149,11)
  }
}

function andénBogota100P37(b,n,T,mats){
  const Z=x=>-1027.42-.045*(x-206)
  for(const [a,e] of [[187.41,197.23],[203.24,211.58]]){
    const p=(x,y,d)=>[x,y,Z(x)+d]
    b.face('paint',[p(a,.277,.22),p(a,.277,1.31),p(e,.277,1.31),p(e,.277,.22)],0x6484a0)
    b.face('paint',[p(a,.280,1.28),p(a,.280,1.35),p(e,.280,1.35),p(e,.280,1.28)],0xe0ddd0)
    for(let x=a+.33;x<e-.19;x+=n===2?1.94:3.88)
      b.rod('steel',0x575f58,p(x,.21,-.22),p(x,.84,-.22),.047,.043,8)
  }
  for(let k=0;k<3;k++)
    b.box('cement',0xb1aa99,190.26,.18+k*.12,-1030.64-k*.31,3.01,.125,.37,-.045)
  for(const [x,z,w] of [[186.22,-1032.98,2.87],[195.31,-1032.04,2.38],[240.02,-1031.27,1.49]]){
    b.box('cement',0xb2ada0,x,.393,z,w,.38,.88,-.044)
    b.box('solid',0x697a53,x,.595,z,w-.14,.042,.75,-.044)
    for(let a=-w*.40;a<w*.43;a+=n===2?.27:.47)
      b.rod('solid',0x728658,[x+a,.60,z],[x+a+.023,.93,z-.01],.165,.128,7)
  }
  const x=193.42,z=Z(x)+1.44
  b.rod('steel',0x777d76,[x,.23,z],[x,2.75,z],.035,.031,8)
  const clave='Maxima20RampaCalle100'
  if(mats&&typeof document!=='undefined'&&!mats[clave]){
    const c=document.createElement('canvas');c.width=512;c.height=512
    const g=c.getContext('2d')
    g.beginPath();g.arc(256,256,246,0,Math.PI*2);g.fillStyle='#ac423c';g.fill()
    g.beginPath();g.arc(256,256,195,0,Math.PI*2);g.fillStyle='#eeede4';g.fill()
    g.fillStyle='#333633';g.font='700 238px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle'
    g.fillText('20',256,265,355)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.48})
  }
  if(mats?.[clave])b.face(clave,[[x+.28,2.16,z+.046],[x+.28,2.72,z+.046],
    [x-.28,2.72,z+.046],[x-.28,2.16,z+.046]],0xffffff,[1,0,1,1,0,1,0,0])

}

function frentesCercanosPuenteP38(b,[id,,,ring],n,altura,T){
  const norte=id===804638872,pisos=norte?4:10,paso=norte?3.09:3.21
  const h=pisos*paso+.19,ladrillo=norte?0xbc856b:0x9a775c
  const forma=ring.map(p=>new T.Vector2(...p)),sgn=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.1)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+sgn+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.09)continue
    const p=(a,y,d=0)=>P(x+(a*(X-x)+d*(Z-z))/l,y,z+(a*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,H,d)=>b.face(m,[p(a,y,d),p(a,H,d),p(e,H,d),p(e,y,d)],c,
      [a*.46,y*.46,a*.46,H*.46,e*.46,H*.46,e*.46,y*.46])
    f(norte?'clay':'steel',ladrillo,0,l,-.28,h,0)
    if(norte){
      f('cement',0xf2f0e8,0,l,h-.02,h+.58,.065)
      f('cement',0xdbd9cf,0,l,h-.03,h+.53,-.14)
      b.face('cement',[p(0,h+.58,-.14),p(0,h+.58,.065),p(l,h+.58,.065),p(l,h+.58,-.14)],0xf2f0e8)
    }
    if(l<3.01)continue
    const N=Math.max(1,Math.round(l/(norte?3.26:2.41))),w=l/N
    const calle=norte?X-x<-2.4&&Math.min(z,Z)>-1037.1:z<-949&&Z<-948
    for(let k=0;k<pisos;k++){
      const y=.62+k*paso
      for(let j=0;j<N;j++){
        const a=j*w+(norte?.31:.065),e=(j+1)*w-(norte?.27:.070)
        f('steel',norte?0xe4ded0:0x454c4c,a-(norte?.094:.035),e+(norte?.094:.035),y-.074,y+1.91,.046)
        f('glass',norte?0x66817b:0x394448,a,e,y,y+1.78,.074)
        if(n===2)f('steel',norte?0xbec5b8:0x68716f,(a+e)*.5-.028,(a+e)*.5+.028,y,y+1.79,.104)
      }
      if(norte&&k>0)f('cement',0xf2f0e8,.05,l-.054,y-.52,y-.25,.118)
      if(!norte)f('solid',0x584d45,.035,l-.035,y-.30,y-.14,.092)
      if(calle&&norte&&k===2&&l>4.9){
        f('cement',0xc1b49f,l*.22,l*.67,y-.24,y-.07,.67)
        b.face('cement',[p(l*.22,y-.07,.02),p(l*.22,y-.07,.67),p(l*.67,y-.07,.67),p(l*.67,y-.07,.02)],0xc1b49f)
        for(let a=l*.23;a<l*.665;a+=.18)
          f('steel',0xb4b9ad,a,a+.02,y-.07,y+.66,.69)
        f('steel',0xc2c6bc,l*.22,l*.67,y+.61,y+.69,.74)
      }
    }
    if(calle&&norte&&l>4.9){
      f('steel',0x353d3a,l*.15,l*.54,.17,2.47,.110)
      f('glass',0x34454a,l*.17,l*.51,.27,1.99,.128)
      f('solid',0x3d648c,l*.16,l*.53,2.04,2.37,.144)
      for(let a=l*.16;a<l*.51;a+=n===2?.52:.78)
        f('steel',0xb1b6b0,a,a+.034,.26,2.0,.148)
      if(l>7)for(const [a,y,w,h,c] of [[.62,.6,.11,.29,0xc7b8a0],[.65,.92,.13,.30,0x8b9292],[.68,.65,.11,.27,0xb29685]]){
        b.rod('solid',c,p(l*a,y,.027),p(l*(a+w),y+h,.028),.05,.032,6)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(ring[i][0],h,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x96918a)
  }
  if(norte){
    b.box('clay',ladrillo,...P(149.2,h+.87,-1046.13),3.78,1.71,4.28,-.03)
    b.box('cement',0xe0dfd5,...P(149.2,h+1.76,-1046.13),3.86,.13,4.37,-.03)
    b.box('clay',ladrillo,...P(149.49,h+1.53,-1046.72),.68,1.10,.60,-.03)
    return
  }
  for(const [x,z] of [[135.75,-951.22],[141.80,-949.32]]){
    b.box('cement',0xa29a90,...P(x,h+.45,z),1.63,.85,1.10,.05)
    b.rod('steel',0x89928c,P(x,h+.82,z),P(x,h+4.07,z),.044,.029,8)
    for(const y of [h+2.94,h+3.56])
      b.rod('steel',0xa2a8a1,P(x-.89,y,z+.12),P(x+.91,y,z-.12),.028,.025,7)
  }
}

function entornoCercanoPuenteP38(b,n,altura){
  const z=x=>-1031.25-.042*(x-153.39)
  const p=(x,y,d=0)=>[x,y,z(x)+d]
  const a=142.65,e=156.81
  b.face('paving',[p(a,.284,-1.90),p(a,.284,1.07),p(e,.284,1.07),p(e,.284,-1.90)],
    0xac8271,[0,0,0,1,6,1,6,0])
  for(const x of [145.18,148.09,154.44])b.rod('steel',0x676d64,p(x,.201,1.38),p(x,.78,1.38),.054,.046,8)
  const x=150.56,Z=-1048.34
  const base=altura(x,Z),V=(x,y,z)=>[x,y+base-altura(x,z),z]
  for(const u of [-1.44,1.44])
    b.rod('steel',0x686e69,V(x+u,12.64,Z),V(x+u,17.73,Z),.079,.064,8)
  b.rod('steel',0x636b67,V(x-1.44,13.20,Z),V(x+1.44,16.92,Z),.037,.036,7)
  b.rod('steel',0x636b67,V(x+1.44,13.20,Z),V(x-1.44,16.92,Z),.037,.036,7)
  b.box('steel',0x686d65,...V(x,17.13,Z),6.44,2.05,.24,-.047)
  const plano=(a,e,y,h,d,c)=>b.face('solid',[V(x+e,y,Z+d),V(x+e,h,Z+d),
    V(x+a,h,Z+d),V(x+a,y,Z+d)],c)
  plano(-3.17,3.17,16.15,18.10,.159,0xb1678c)
  plano(-2.87,2.96,16.30,16.46,.176,0xc4799d)
  for(const y of [17.12,17.47])plano(-2.84,-.55,y,y+.041,.181,0xd7b2c4)
  for(const [a,e] of [[143.09,146.45],[153.02,156.01]]){
    b.box('clay',0xbc856b,...p((a+e)*.5,.39,.34),e-a,.31,.63,.042)
    for(let x=a+.27;x<e-.12;x+=n===2?.32:.61)
      b.rod('solid',0x768855,p(x,.52,.35),p(x+.04,.79,.39),.142,.109,7)
  }
  const zC=x=>-1025.44-.008*(x-188.4)
  for(const [a,e] of [[184.46,197.16],[197.27,213.61]]){
    const v=[[a,.308,zC(a)-.79],[a,.308,zC(a)+.79],[e,.308,zC(e)+.79],[e,.308,zC(e)-.79]]
    b.face('paint',v,0x587a98)
  }

}

function alumbradoPuenteP38(b,altura,soportes=[[135,-1009.8506,6.25],[177,-1011.0338,6.25],[219,-1012.2170,4.2636]],doble=false){
  // El pretil interior pertenece al tablero norte y usa sus rasantes medidas.
  for(const [x,z,rasante] of soportes){
    const base=altura(x,z),A=(x,y,d)=>[x,y+base-altura(x,z+d),z+d]
    const P=(y,d)=>A(x,y,d),color=0x818782
    b.rod('steel',color,P(rasante+.79,3.43),P(rasante+5.76,3.43),.072,.040,9)
    b.rod('steel',color,P(rasante+5.75,3.43),P(rasante+6.81,.18),.043,.028,8)
    b.box('steel',0x787e79,...P(rasante+6.80,.14),.18,.086,.48,.014)
    b.box('steel',0x727872,...P(rasante+.82,3.43),.27,.10,.26,0)
    if(doble){
      b.rod('steel',color,P(rasante+5.75,3.43),P(rasante+6.56,4.46),.045,.037,8)
      b.rod('steel',color,P(rasante+6.55,4.45),P(rasante+6.81,6.23),.038,.027,8)
      b.box('steel',0x787e79,...P(rasante+6.80,6.28),.18,.086,.48,.012)
    }
  }
}

function frenteNortePuenteP40(b,[,,,ring],n,altura,T){
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const paso=3.31,pisos=6,H=pisos*paso+.21
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/paso)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],L=Math.hypot(X-x,Z-z)
    if(L<.07)continue
    const p=(s,y,d=0)=>P(x+(s*(X-x)+d*(Z-z))/L,y,z+(s*(Z-z)-d*(X-x))/L)
    const f=(mat,c,a,e,y,h,d)=>b.face(mat,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    f('solid',0xecece6,0,L,-.31,H,0)
    if(L<2.5)continue
    for(let k=0;k<pisos;k++){
      const y=.69+k*paso
      f('solid',k===0?0x52605e:0x404c4e,.16,L-.17,y,y+1.89,.067)
      f('cement',0xe7e6dd,.11,L-.12,y-.42,y-.12,.152)
      f('steel',0x7e8580,.12,L-.13,y-.074,y+.044,.093)
      for(let a=.6;a<L-.3;a+=n===2?1.76:3.5)
        f('steel',0xbac0b7,a-.039,a+.039,y,y+1.89,.094)

    }
    f('solid',0xe3e4de,.04,L-.04,H-.26,H+.025,.095)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(ring[i][0],H,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa6aaa0)
  }
}

function marcaAndesPlaza(T,mats){
  if(!mats||typeof document==='undefined')return
  const clave='HotelAndesPlaza100'
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=1024;c.height=224
  const g=c.getContext('2d')
  g.fillStyle='#263743';g.fillRect(0,0,c.width,c.height)
  g.fillStyle='#f4f3e8';g.textAlign='center';g.textBaseline='middle'
  g.font='600 54px Arial, sans-serif'
  g.fillText('HOTEL',512,61,362)
  g.font='650 93px Arial, sans-serif'
  g.fillText('ANDES PLAZA',512,146,916)
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=8
  mats[clave]=new T.MeshBasicMaterial({map})
  return clave
}

function fachadaAndesPlaza(b,[,,,ring],n,altura,T,mats){
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const paso=3.13,pisos=13,H=pisos*paso+.28,piedra=0xf0f0eb
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/paso)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],L=Math.hypot(X-x,Z-z)
    if(L<.08)continue
    const p=(s,y,d=0)=>P(x+(s*(X-x)+d*(Z-z))/L,y,z+(s*(Z-z)-d*(X-x))/L)
    const f=(mat,c,a,e,y,h,d)=>b.face(mat,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    const principal=X-x<-24,lateral=Z-z>11&&X>x
    f('solid',piedra,0,L,-.32,H,0)
    if(L<3.2)continue
    for(let k=0;k<pisos;k++){
      const y=.66+k*paso
      if(k===0&&(principal||lateral)){
        f('glass',0x55706c,L*.12,L*.87,.39,2.68,.114)
        f('cement',0xaaa695,L*.11,L*.89,2.74,3.11,.24)
        continue
      }
      const plazas=Math.max(1,Math.round(L/3.17)),w=L/plazas
      for(let j=0;j<plazas;j++){
        const centro=(j+.5)*w
        if(principal&&centro>L*.31&&centro<L*.65)continue
        const a=j*w+w*.20,e=(j+1)*w-w*.19
        f('solid',0x68746b,a,e,y-.072,y+1.68,.042)
        f('glass',0x628074,a+.056,e-.056,y+.021,y+1.58,.067)
        if(n===2)f('steel',0x76877d,centro-.025,centro+.025,y+.04,y+1.56,.096)
      }
      f('solid',0xdadbd5,.04,L-.04,y-.37,y-.16,.086)
    }
    if(principal){
      f('steel',0x819389,L*.313,L*.651,3.18,H-.67,.126)
      f('solid',0x426753,L*.321,L*.642,3.29,H-.75,.149)
      for(const [a,e] of [[.329,.371],[.386,.418],[.494,.528],[.558,.594],[.612,.638]])
        f('solid',0x547a64,L*a,L*e,3.31,H-.78,.161)
      for(let k=1;k<pisos;k++){
        const y=k*paso+.11
        f('steel',0x6b8579,L*.318,L*.646,y,y+.082,.171)
      }
      for(const a of [.375,.431,.486,.542,.598])
        f('steel',0x859b8f,L*a,L*a+.061,3.27,H-.73,.172)
      for(const [a,e] of [[.308,.318],[.647,.658]])
        f('glass',0x548176,L*a,L*e,3.24,H-.58,.179)
      const a=L*.281,e=L*.714,Y=H+.34,J=H+2.94
      const techo=[p(a,J,-2.35),p(a,J,0),p(e,J,0),p(e,J,-2.35)]
      b.face('cement',techo,0xc6c8bb)
      b.face('cement',[p(a,H,-2.35),p(a,J,-2.35),p(e,J,-2.35),p(e,H,-2.35)].reverse(),0xb8baad)
      b.face('cement',[p(a,H,0),p(a,J,0),p(a,J,-2.35),p(a,H,-2.35)],0xb8baad)
      b.face('cement',[p(e,H,-2.35),p(e,J,-2.35),p(e,J,0),p(e,H,0)],0xb8baad)
      f('solid',0x263743,a,e,Y,J,-.015)
      const m=marcaAndesPlaza(T,mats)
      if(m)b.face(m,[p(a,Y,.011),p(a,J,.011),p(e,J,.011),p(e,Y,.011)],0xffffff,[1,0,1,1,0,1,0,0])
    }
    f('cement',0xc2c0b5,.04,L-.04,H-.23,H+.029,.082)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(ring[i][0],H,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa5a596)
  }
}

function remateSurPuenteP40(b,altura){
  const x=124.33,z=-936.80,H=21.67,bajo=altura(x,z),P=(x,y,z)=>[x,y+bajo-altura(x,z),z]
  b.box('steel',0x91705c,...P(x,H+.85,z),6.38,1.69,4.61,-.031)
  b.box('cement',0x999389,...P(x,H+1.73,z),6.52,.125,4.74,-.031)
  b.box('cement',0x9b9c91,...P(121.51,H+.308,-932.37),1.93,.606,1.49,.04)
  for(const X of [123.10,126.66]){
    b.rod('steel',0xa4aaa3,P(X,H+1.75,z),P(X,H+4.24,z),.037,.024,8)
    b.rod('steel',0x8d9791,P(X-.83,H+3.89,z),P(X+.87,H+3.89,z),.023,.021,6)
  }
}

function señalObraPuenteP40(b,x,z,h,T,mats){
  const P=(y,d)=>[x,y,z+d]
  b.rod('steel',0x6e7471,P(h+.085,0),P(h+1.20,0),.027,.024,8)
  for(const d of [-.23,.23])
    b.rod('steel',0x6e7470,[x-.19,h+.086,z+d],P(h+.17,0),.024,.024,7)
  const v=[P(h+.65,.40),P(h+1.06,0),P(h+.65,-.40),P(h+.24,0)]
  b.face('solid',v,0xe49048);b.face('solid',[...v].reverse(),0x9d653d)
  const placa=[P(h+.066,-.245),P(h+.224,-.245),P(h+.224,.245),P(h+.066,.245)]
  b.face('solid',placa,0xd78645);b.face('solid',[...placa].reverse(),0x956642)
  if(!mats||typeof document==='undefined')return
  const clave='ObraPuenteP40Calle100'
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=256;c.height=256
    const g=c.getContext('2d')
    g.strokeStyle='#212a26'
    g.lineWidth=10;g.lineJoin='round';g.beginPath()
    g.moveTo(128,9);g.lineTo(247,128);g.lineTo(128,247);g.lineTo(9,128);g.closePath();g.stroke()
    g.fillStyle='#242921'
    g.beginPath();g.arc(112,88,12,0,Math.PI*2);g.fill()
    g.beginPath()
    g.moveTo(103,105);g.lineTo(129,109);g.lineTo(148,140);g.lineTo(183,161);g.lineTo(192,176)
    g.lineTo(161,176);g.lineTo(143,150);g.lineTo(128,141);g.lineTo(112,168);g.lineTo(95,168)
    g.lineTo(114,131);g.lineTo(98,127);g.lineTo(85,143);g.lineTo(72,140);g.closePath();g.fill()
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.44})
  }
  b.face(clave,[...v].reverse().map(([x,y,z])=>[x+.012,y,z]),0xffffff,[.5,0,0,.5,.5,1,1,.5])
  b.face(clave,v.map(([x,y,z])=>[x-.012,y,z]),0xffffff,[0,.5,.5,1,1,.5,.5,0])
}

function oficinasPuenteP41(b,[id,pisos,,ring],n,altura,T){
  const azul=id===1188137318,verde=id===659446277,occidente=id===481758467
  const paso=azul?3.10:verde?3.31:21.67/6,H=pisos*paso
  const v=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(v))
  const base=ring.reduce((s,p)=>s+altura(...p),0)/ring.length
  const Q=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/2.7)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],L=Math.hypot(X-x,Z-z)
    if(L<.07)continue
    const p=(s,y,d=0)=>Q(x+(s*(X-x)+d*(Z-z))/L,y,z+(s*(Z-z)-d*(X-x))/L)
    const f=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    f('solid',azul?0x75838a:verde?0xaab6ac:occidente?0xe9e8e1:0xe5e6de,0,L,-.29,H,0)
    if(L<1.5)continue
    for(let k=0;k<pisos;k++){
      const y=k*paso
      f('solid',azul?0x4b565b:verde?0x638980:0x485352,.12,L-.12,y+(occidente?1.03:.45),y+paso-(occidente?.56:.21),.033)
      f('solid',azul?0xb1b5b3:verde?0x93aaa0:occidente?0xe9e5d7:0xe0e0d6,.09,L-.08,y+.17,y+.47,.062)
      for(let u=.42;u<L-.16;u+=n===2?1.58:3.15)
        f('steel',azul?0x617583:0x7b8b85,u,u+.041,y+.45,y+paso-.22,.055)
    }
    if(verde&&X-x>16)f('solid',0x537c61,L*.38,L*.70,H-.79,H-.22,.094)
    if(azul&&X-x<-9)
      f('glass',0x4e7caf,L*.79,L*.99,7.12,H-.13,.087)
    if(occidente){
      f('cement',0xeeede6,.05,L-.046,H-.36,H+.13,.104)
      for(let k=1;k<pisos;k++)
        f('solid',0xe9e5d9,.04,L-.04,k*paso-.23,k*paso+.48,.108)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(v,[])){
    const cara=tri.map(i=>Q(ring[i][0],H,ring[i][1])),[a,c,e]=cara
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))cara.reverse()
    b.face('cement',cara,0xadada5)
  }
  if(occidente){
    for(const [x,z] of [[-45.07,-937.79],[-51.03,-940.54]]){
      b.rod('steel',0x818982,Q(x,H,z),Q(x,H+.79,z),.048,.043,7)
      b.rod('steel',0x929b95,Q(x,H+.72,z),Q(x-.63,H+1.25,z-.25),.56,.38,17)
    }
    const mx=-51.65,mz=-936.89
    b.rod('steel',0x7c827d,Q(mx,H,mz),Q(mx,H+3.73,mz),.036,.029,7)
    for(const [a,e,c] of [[3.03,3.52,0xaf5350],[2.56,3.03,0xefeee7]]){
      const v=[Q(mx,H+a,mz),Q(mx,H+e,mz),Q(mx+1.06,H+e+.07,mz-.122),Q(mx+1.06,H+a+.07,mz-.122)]
      b.face('solid',v,c);b.face('solid',v.slice().reverse(),c)
    }
    const x=-42.15,z=-941.89
    const mástil=Q(x+4.22,H+.15,z-1.04),altoMástil=Q(x+4.22,H+3.47,z-1.04)
    b.rod('steel',0x81877f,mástil,altoMástil,.034,.027,8)
    for(let k=0;k<2;k++){
      const y=H+3.30-k*.31
      const v=[Q(x+4.24,y,z-1.02),Q(x+4.24,y-.31,z-1.02),
        Q(x+5.37,y-.36,z-.91),Q(x+5.37,y-.055,z-.91)]
      b.face('solid',v,k?0xf1ede2:0xb44e48)
      b.face('solid',v.slice().reverse(),k?0xf1ede2:0xb44e48)
    }

    for(const [a,d] of [[-8.73,1.17],[-7.36,3.48],[6.20,-.73]]){
      const x0=x+a,z0=z+d
      b.rod('steel',0x7b837d,Q(x0,H,z0),Q(x0,H+.93,z0),.052,.044,8)
      const e=Q(x0+.28,H+.99,z0)
      for(let i=0;i<12;i++){
        const p=t=>Q(x0+.49*Math.cos(t),H+1.10-.17*Math.cos(t),z0+.43*Math.sin(t))
        const panel=[e,p(i*Math.PI/6),p((i+1)*Math.PI/6)]
        b.face('steel',panel,0xd4d6cc)
        b.face('steel',panel.slice().reverse(),0xd4d6cc)
      }
    }
    for(const u of [-3.62,3.62]){
      b.rod('steel',0x737873,Q(x+u,H,z),Q(x+u,H+3.18,z),.099,.093,8)
      b.rod('steel',0x737873,Q(x+u,H,z+1.31),Q(x+u,H+2.35,z),.054,.053,7)
    }
    b.box('solid',0x77756a,...Q(x,H+2.65,z),9.16,2.94,.174,.014)
    const panel=[Q(x-4.49,H+1.29,z-.106),Q(x-4.49,H+4.02,z-.106),
      Q(x+4.49,H+4.02,z-.106),Q(x+4.49,H+1.29,z-.106)]
    b.face('solid',panel,0xd4935d)
    const gráfico=[Q(x-2.69,H+1.53,z-.123),Q(x-1.29,H+3.87,z-.123),
      Q(x+2.81,H+3.75,z-.123),Q(x+1.58,H+1.43,z-.123)]
    b.face('solid',gráfico,0xb3504f)
  }
  if(azul){
    const a=82.32,e=95.24,z=-1126.84,Z=-1118.12
    const A=Q(a,H+2.27,z),B=Q(a,H+2.27,Z),C=Q(e,H+.39,Z),D=Q(e,H+.39,z)
    const aa=Q(a,H,z),bb=Q(a,H,Z),cc=Q(e,H,Z),dd=Q(e,H,z)
    b.face('steel',[A,B,C,D],0x899ba2)
    b.face('glass',[aa,bb,B,A],0x60859c)
    b.face('glass',[bb,cc,C,B],0x63879b)
    b.face('glass',[cc,dd,D,C],0x63879b)
    b.face('glass',[dd,aa,A,D],0x708b99)
    b.rod('steel',0x788f98,B,C,.055,.055,8)
  }
}

function vallaPuenteP41(b,x,z,w,rosa,ángulo,digital=false){
  const c=Math.cos(ángulo),s=Math.sin(ángulo)
  const P=(u,y,d=0)=>[x+u*c+d*s,y,z+u*s-d*c]
  for(const u of [-w*.38,w*.38])b.rod('steel',0x78817b,P(u,.11),P(u,6.51),.075,.067,7)
  const colores=digital?[0x262e3d,0x3c6391,0x688da8]:rosa?[0xb7648e,0xad4d67,0xc787a3]:[0xbd794f,0xad4e49,0xc8975c]
  const panel=[P(0,5.46),P(0,7.93),P(w,7.93),P(w,5.46)].map(([X,y,Z])=>[X-w*c*.5,y,Z-w*s*.5])
  b.face('solid',panel,colores[0])
  b.face('solid',panel.slice().reverse(),colores[0])
  for(const d of [-.016,.016]){
    const vi=[P(-w*.48,5.58,d),P(-w*.48,7.06,d),P(w*.42,6.14,d),P(w*.48,5.58,d)]
    b.face('solid',d>0?vi:vi.reverse(),colores[1])
    const vs=[P(-w*.46,7.18,d),P(-w*.46,7.76,d),P(w*.46,7.76,d),P(w*.29,7.35,d)]
    b.face('solid',d>0?vs:vs.reverse(),colores[2])
  }
}

function marcasYEquipamientoPuenteP42(b,altura,T,mats){
  const x=11.44,z=-1042.44
  for(const a of [-1.25,1.25])
    b.rod('steel',0x69736a,[x+a,.09,z],[x+a,1.37,z],.037,.037,8)
  b.box('solid',0xe1e1d8,x,1.05,z,2.84,.58,.070,.009)
  if(!mats||typeof document==='undefined')return
  const clave='AvenidaCalle100TableroP42'
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=416;c.height=512
    const g=c.getContext('2d')
    g.textAlign='center';g.textBaseline='middle'
    g.font='700 171px Arial, sans-serif';g.fillStyle='#efede1'
    g.fillText('Ac',208,127,287)
    g.fillText('100',208,360,377)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.47})
  }
  // Puntos de eje del tablero norte. La cota se toma en el eje, igual que el tablero.
  const eje=[[20.57,-1004.944],[24.52,-1005.29],[28.408,-1005.578]]
  const par=(i,d)=>{
    const [x,z]=eje[i]
    const X=x+d*.081,Z=z+d*.997
    return [X,altura(x,z)-altura(X,Z)+6.457,Z]
  }
  for(let i=0;i<2;i++){
    const a=1-i*.5,e=a-.5
    b.face(clave,[par(i,-2.91),par(i,-.42),par(i+1,-.42),par(i+1,-2.91)],0xffffff,
      [1,a,0,a,0,e,1,e])
  }
}

function obraYParquePuenteP43(b,altura){
  const eje=[[-23.1,-1000.31],[-17.3,-1001.03],[-10.8,-1001.94],
    [-4.3,-1002.82],[2.2,-1003.57],[8.8,-1004.28],[15.1,-1004.86]]
  const conos=eje.map(([x,z])=>{
    const X=x-.32,Z=z-3.48
    return [X,altura(x,z)-altura(X,Z)+6.46,Z]
  })
  for(const [x,y,z] of conos){
    b.box('solid',0x4c4c47,x,y+.035,z,.54,.07,.54)
    for(const [a,e,r,R,c] of [
      [.07,.30,.227,.172,0xd87742],[.30,.48,.172,.121,0xefede1],[.48,.74,.121,.047,0xd87742]
    ])b.rod('solid',c,[x,y+a,z],[x,y+e,z],r,R,9)
  }
  for(let i=1;i<conos.length;i++){
    const [a,bajo]=[conos[i-1],conos[i]],m=a.map((v,k)=>(v+bajo[k])*.5)
    const p=(p,y)=>[p[0],p[1]+y,p[2]]
    for(const [A,B] of [[a,m],[m,bajo]]){
      const y=A===m?.42:.63,h=B===m?.42:.63
      const cara=[p(A,y),p(A,y+.059),p(B,h+.059),p(B,h)]
      b.face('solid',cara,0xd8b449);b.face('solid',cara.slice().reverse(),0xd8b449)
    }
  }
  const camino=[[-39.3,-1033.4],[-34.2,-1038.3],[-28.7,-1041.0],[-23.0,-1043.7],[-18.2,-1048.1]]
  for(let i=1;i<camino.length;i++){
    const [x,z]=camino[i-1],[X,Z]=camino[i]
    const L=Math.hypot(X-x,Z-z),dx=(Z-z)*.61/L,dz=-(X-x)*.61/L
    b.face('paving',[[x+dx,.079,z+dz],[x-dx,.079,z-dz],[X-dx,.079,Z-dz],[X+dx,.079,Z+dz]],
      0xad7969,[0,0,0,1,L*.6,1,L*.6,0])
  }
  const xP=-27.96,zP=-1043.06
  b.rod('steel',0x777b6d,[xP,.19,zP],[xP,2.41,zP],.027,.026,8)
  b.box('steel',0x626b63,xP,.71,zP,.77,.34,.44,.067)
  for(let i=0;i<10;i++){
    const a=i*Math.PI/5,e=(i+1)*Math.PI/5,p=t=>[xP+1.19*Math.cos(t),2.02,zP+1.19*Math.sin(t)]
    const tela=[[xP,2.44,zP],p(e),p(a)]
    b.face('solid',tela,0xd08d4d)
    b.face('solid',tela.slice().reverse(),0xd08d4d)
  }
  b.box('steel',0x7f8780,-27.4,1.24,-1027.5,2.31,.66,.103,.18)
  for(const x of [-28.21,-26.61]){
    b.box('cement',0xb2b0a3,x,.24,-1027.4,.35,.32,.46)
    b.rod('steel',0x828980,[x,.37,-1027.4],[x,1.51,-1027.5],.042,.042,7)
  }
}

function ladrilloParqueP43Calle100(b,[id,,,ring],n,altura,T){
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const base=ring.reduce((s,p)=>s+altura(...p),0)/ring.length
  const blanco=id===463707284||id===1111087991,paso=3.05,pisos=id===1111087991?6:7
  const H=pisos*paso+.25,tinte=blanco?0xeae9e2:0xb77d5e
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.11)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.081)continue
    const p=(a,y,d=0)=>P(x+(a*(X-x)+d*(Z-z))/l,y,z+(a*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    f('solid',tinte,0,l,-.29,H,0)
    if(!blanco)for(let y=.21;y<H-.19;y+=n===2?.255:.51)f('solid',0xc49b82,.029,l-.03,y,y+.014,.011)
    if(l<2.12)continue
    const N=Math.max(1,Math.round(l/3.38)),w=l/N
    for(let k=0;k<pisos;k++){
      const y=.57+k*paso
      for(let j=0;j<N;j++){
        const a=j*w+.30,e=(j+1)*w-.31
        if(e-a<.31)continue
        f('steel',0x5d635b,a-.037,e+.038,y-.038,y+1.91,.051)
        f('glass',0x526464,a,e,y+.052,y+1.84,.073)
        if(n===2)f('steel',0x7d8177,(a+e)*.50-.023,(a+e)*.50+.023,y+.05,y+1.84,.092)
      }
      if(id===463707284&&k&&X-x<-8){
        const curva=(a,y)=>p(l*.59+Math.sin(a)*l*.24,y,.33+.63*Math.cos(a))
        for(let j=0;j<8;j++){
          const a=-1.47+j*.3675,e=a+.3675
          b.face('solid',[curva(a,y-.29),curva(a,y+.52),curva(e,y+.52),curva(e,y-.29)],0x434b49)
        }
      }
      if(k&&X-x<-9){
        const a=.17,e=l*(blanco?.78:.99),d=blanco?(k>4?.47:.83):.18
        f('solid',tinte,a,e,y-.25,y-.038,d)
        if(blanco){
          b.face('solid',[p(a,y-.038,.013),p(a,y-.038,d),p(e,y-.038,d),p(e,y-.038,.013)],tinte)
          f('glass',0x82938e,a+.014,e-.017,y-.02,y+.51,d+.026)
          if(id===463707284)f('solid',0x464c49,a,e,y-.216,y-.053,d+.041)
          f('steel',0x69736e,a,e,y+.512,y+.57,d+.047)
        }
      }
    }
    f('solid',blanco?0x474f4d:tinte,.025,l-.025,H-.34,H+.13,.128)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(ring[i][0],H,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,blanco?0x676d68:0x959790)
  }
  if(id===463707284)for(const [x,z] of [[-100.3,-1009.24],[-106.82,-1007.87]]){
    b.rod('solid',0x7d7158,P(x,.18,z),P(x+.062,2.19,z),.095,.039,8)
    for(let j=0;j<8;j++){
      const a=j*2.39996
      b.rod('solid',0x738855,P(x+.062,2.17,z),P(x+.063+.57*Math.cos(a),2.27+.18*(j%3),z+.54*Math.sin(a)),.069,.012,6)
    }
  }
}

function marcaCasaSpotifyP44(T,mats){
  if(!mats||typeof document==='undefined')return null
  const clave='CasaSpotifyP44Calle100'
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=1024;c.height=300
  const g=c.getContext('2d'),claro='#f4f3ef',negro='#202320'
  if(typeof Path2D==='function'){
    // Trazados del logotipo blanco del kit oficial de Spotify de 2024.
    const formas=[
      [
        "m125.52,3.31C65.14.91,14.26,47.91,11.86,108.29c-2.4,60.38,44.61,111.26,104.98,113.66,60.38,2.4,111.26-",
        "44.6,113.66-104.98C232.89,56.59,185.89,5.7,125.52,3.31Zm46.18,160.28c-1.36,2.4-4.01,3.6-6.59,3.24-.79-",
        ".11-1.58-.37-2.32-.79-14.46-8.23-30.22-13.59-46.84-15.93-16.62-2.34-33.25-1.53-49.42,2.4-3.51.85-7.04-",
        "1.3-7.89-4.81-.85-3.51,1.3-7.04,4.81-7.89,17.78-4.32,36.06-5.21,54.32-2.64,18.26,2.57,35.58,8.46,51.49",
        ",17.51,3.13,1.79,4.23,5.77,2.45,8.91Zm14.38-28.72c-2.23,4.12-7.39,5.66-11.51,3.43-16.92-9.15-35.24-15.",
        "16-54.45-17.86-19.21-2.7-38.47-1.97-57.26,2.16-1.02.22-2.03.26-3.01.12-3.41-.48-6.33-3.02-7.11-6.59-1.",
        "01-4.58,1.89-9.11,6.47-10.12,20.77-4.57,42.06-5.38,63.28-2.4,21.21,2.98,41.46,9.62,60.16,19.74,4.13,2.",
        "23,5.66,7.38,3.43,11.51Zm15.94-32.38c-2.1,4.04-6.47,6.13-10.73,5.53-1.15-.16-2.28-.52-3.37-1.08-19.7-1",
        "0.25-40.92-17.02-63.07-20.13-22.15-3.11-44.42-2.45-66.18,1.97-5.66,1.15-11.17-2.51-12.32-8.16-1.15-5.6",
        "6,2.51-11.17,8.16-12.32,24.1-4.89,48.74-5.62,73.25-2.18,24.51,3.44,47.99,10.94,69.81,22.29,5.12,2.66,7",
        ".11,8.97,4.45,14.09Z",
      ].join(''),
      [
        "m318.54,169.81c-18.87,0-35.07-6.53-41.84-13.95-.64-.73-.73-1.13-.73-2.02v-22.09c0-1.05.89-1.45,1.61-.5",
        "6,8.14,10.16,25.48,18.46,39.67,18.46,11.29,0,18.87-3.06,18.87-13.06,0-5.97-2.82-9.84-18.22-14.19l-8.87",
        "-2.5c-20.56-5.8-33.06-12.66-33.06-32.33,0-17.41,16.12-32.73,43.05-32.73,13.22,0,26.36,4.11,33.94,9.76.",
        "64.48.89.97.89,1.85v20.08c0,1.37-1.13,1.77-2.18.89-6.13-5.08-17.98-11.93-32.01-11.93s-20.64,6.29-20.64",
        ",12.09c0,6.13,4.27,7.82,19.51,12.34l7.58,2.26c23.46,7.01,33.06,16.85,33.06,33.14,0,20.96-17.41,34.51-4",
        "0.63,34.51Zm164.39-42.09c0-12.82,8.87-22.33,21.37-22.33s21.28,9.51,21.28,22.33-8.87,22.33-21.28,22.33-",
        "21.37-9.51-21.37-22.33Zm21.28,42.09c26.04,0,44.18-18.62,44.18-42.09s-18.14-42.09-44.18-42.09-44.1,18.4",
        "6-44.1,42.09,17.98,42.09,44.1,42.09Zm157.22-89.01v6.77h-13.71c-.73,0-1.13.4-1.13,1.13v16.12c0,.73.4,1.",
        "13,1.13,1.13h13.71v60.79c0,.73.4,1.13,1.13,1.13h20.64c.73,0,1.13-.4,1.13-1.13v-60.79h17.66l25.64,55.71",
        "-13.79,30.31c-.4.89.08,1.29.89,1.29h22.01c.73,0,1.05-.16,1.37-.89l45.55-103.52c.32-.73-.08-1.29-.89-1.",
        "29h-20.64c-.73,0-1.05.16-1.37.89l-20.8,49.99-20.88-49.99c-.32-.73-.64-.89-1.37-.89h-33.38v-5.32c0-8.71",
        ",5.89-12.74,13.46-12.74,4.51,0,9.43,2.34,12.9,4.43.81.48,1.37-.08,1.05-.81l-7.26-17.33c-.24-.56-.56-.8",
        "9-1.13-1.21-3.55-1.85-9.35-3.47-15-3.47-17.09,0-26.93,13.06-26.93,29.67Zm-243,88.52c20.64,0,35.47-17.8",
        "2,35.47-41.76s-15-41.44-35.64-41.44c-15.32,0-24.19,9.35-29.35,18.7v-16.12c0-.73-.4-1.13-1.13-1.13h-20.",
        "24c-.73,0-1.13.4-1.13,1.13v103.44c0,.73.4,1.13,1.13,1.13h20.24c.73,0,1.13-.4,1.13-1.13v-41.36c5.16,9.3",
        "5,13.87,18.54,29.51,18.54Zm172.21-.32c6.77,0,13.3-1.77,17.17-4.03.56-.32.64-.64.64-1.21v-15.32c0-.81-.",
        "4-1.05-1.13-.64-2.34,1.29-5.4,2.34-9.59,2.34-6.61,0-10.8-3.87-10.8-12.42v-31.77h20.16c.73,0,1.13-.4,1.",
        "13-1.13v-16.12c0-.73-.4-1.13-1.13-1.13h-20.16v-21.04c0-.89-.56-1.37-1.37-.73l-36.04,28.38c-.48.4-.64.8",
        "1-.64,1.45v9.19c0,.73.4,1.13,1.13,1.13h14.03v35.15c0,19.03,10.96,27.9,26.61,27.9Zm23.3-105.29c0,7.26,5",
        ".64,12.74,13.38,12.74s13.54-5.48,13.54-12.74-5.64-12.74-13.54-12.74-13.38,5.48-13.38,12.74Zm3.14,104.1",
        "7h20.64c.73,0,1.13-.4,1.13-1.13v-78.04c0-.73-.4-1.13-1.13-1.13h-20.64c-.73,0-1.13.4-1.13,1.13v78.04c0,",
        ".73.4,1.13,1.13,1.13Zm-228.65-40.47c3.71-12.42,12.25-21.93,23.86-21.93s18.7,8.38,18.7,22.09-7.66,22.25",
        "-18.7,22.25-20.16-10.64-23.86-22.41Z",
      ].join(''),
      [
        "m810.1,92.31c-1.06-1.83-2.53-3.26-4.41-4.3-1.88-1.03-3.98-1.55-6.32-1.55s-4.44.52-6.32,1.55c-1.88,1.04",
        "-3.35,2.47-4.41,4.3-1.06,1.83-1.59,3.9-1.59,6.21s.53,4.34,1.59,6.17c1.06,1.83,2.53,3.26,4.41,4.3,1.88,",
        "1.04,3.98,1.55,6.32,1.55s4.44-.52,6.32-1.55,3.35-2.47,4.41-4.3c1.06-1.83,1.59-3.88,1.59-6.17s-.53-4.38",
        "-1.59-6.21Zm-1.93,11.36c-.86,1.52-2.06,2.7-3.59,3.56-1.53.85-3.27,1.28-5.2,1.28s-3.72-.43-5.25-1.28c-1",
        ".53-.85-2.72-2.04-3.57-3.56-.85-1.51-1.27-3.23-1.27-5.15s.42-3.63,1.27-5.13c.85-1.5,2.04-2.68,3.57-3.5",
        "3,1.53-.85,3.28-1.28,5.25-1.28s3.67.43,5.2,1.28c1.53.85,2.73,2.04,3.59,3.56.86,1.52,1.29,3.23,1.29,5.1",
        "5s-.43,3.59-1.29,5.11Z",
      ].join(''),
      [
        "m803.56,98.29c.82-.6,1.23-1.4,1.23-2.39s-.4-1.83-1.2-2.43c-.8-.6-1.96-.9-3.48-.9h-5.36v11.2h2.59v-4.45",
        "h1.41l3.41,4.45h3.18l-3.73-4.72c.79-.15,1.46-.4,1.96-.77Zm-3.86-.99h-2.36v-2.74h2.45c.73,0,1.29.11,1.6",
        "8.34.39.23.59.58.59,1.06,0,.45-.21.79-.61,1.01-.41.23-.99.34-1.75.34Z",
      ].join(''),
    ]
    g.save();g.translate(15,14);g.scale(1.203,1.203);g.fillStyle=claro
    for(const forma of formas)g.fill(new Path2D(forma))
    g.restore()
  }else{
    g.fillStyle=claro
    g.beginPath();g.arc(156,150,115,0,Math.PI*2);g.fill()
    g.lineCap='round';g.strokeStyle=negro
    for(const [y,w,alto] of [[107,22,41],[150,17,34],[190,12,26]]){
      g.lineWidth=w;g.beginPath()
      g.moveTo(84,y+3);g.quadraticCurveTo(159,y-alto,226,y+21);g.stroke()
    }
    g.fillStyle=claro;g.font='700 181px Arial, sans-serif';g.textBaseline='middle'
    g.fillText('Spotify',301,150,681)
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.43})
  return clave
}

function casaSpotifyYPabellónP44(b,[id,,,ring],n,altura,T,mats){
  const casa=id===786393516,H=casa?8.76:4.59
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.06)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],L=Math.hypot(X-x,Z-z)
    if(L<.07)continue
    const p=(a,y,d=0)=>P(x+(a*(X-x)+d*(Z-z))/L,y,z+(a*(Z-z)-d*(X-x))/L)
    const f=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    f('solid',casa?0x292b2c:0x414b47,0,L,-.27,H,0)
    if(L<2.18)continue
    f('steel',casa?0x3d4040:0xd8d9d0,.026,L-.026,H-.28,H+.049,.083)
    if(casa&&X-x<-7&&z>-1017.1){
      f('solid',0x252829,.12,L-.12,.215,5.94,.073)
      f('glass',0x3c4d48,L*.39,L*.61,.31,2.78,.087)
      f('steel',0x545e57,L*.499,L*.507,.34,2.76,.106)
      for(const [a,e,c] of [[.099,.335,0xb37b9a],[.663,.910,0xa16b87]]){
        f('solid',0x3d3c3b,L*a-.063,L*e+.073,1.41,5.22,.104)
        f('solid',c,L*a,L*e,1.51,5.10,.121)
        const v=[p(L*a+.15,1.68,.138),p(L*a+.18,3.91,.138),p(L*e-.14,4.58,.138),p(L*e-.16,1.68,.138)]
        b.face('solid',v,0x986782)
      }
      if(x>-66&&X<-76){
        const m=marcaCasaSpotifyP44(T,mats)
        if(m){
          b.face(m,[p(L*.125,6.32,.125),p(L*.125,8.06,.125),p(L*.881,8.06,.125),p(L*.881,6.32,.125)],
            0xffffff,[1,0,1,1,0,1,0,0])
          const a=L*.626
          b.face(m,[p(a,1.92,.145),p(a,2.53,.145),p(a+.62,2.53,.145),p(a+.62,1.92,.145)],
            0xffffff,[.292,.0,.292,1,.023,1,.023,.0])
        }
        for(const [inicio,fin,salida] of [[.13,.49,2.52],[.51,.89,3.08]]){
          const lona=(u,v)=>p(L*(inicio+(fin-inicio)*u),H+.38+(1-4*(u-.5)**2)*(1.04-.27*v)-.43*v,.09+salida*v)
          for(let j=0;j<8;j++){
            const a=j/8,e=(j+1)/8,cara=[lona(a,0),lona(a,1),lona(e,1),lona(e,0)]
            b.face('solid',cara,0xf1f0e8)
            b.face('solid',cara.slice().reverse(),0xe3e3da)
          }
          for(const u of [0,1])b.rod('steel',0x9da49e,p(L*(inicio+(fin-inicio)*u),H-.58,-.32),lona(u,1),.039,.034,7)
        }
        const a=L*.684,e=L*.971
        f('solid',0x5a405f,a,e,2.02,4.94,.169)
        for(const [s,w,y,h,c] of [[.09,.34,2.24,3.86,0xac688f],[.42,.63,2.73,4.78,0xc68ca7],[.68,.88,2.08,3.66,0x874997]]){
          b.face('solid',[p(a+(e-a)*s,y,.193),p(a+(e-a)*(s+.11),h,.193),
            p(a+(e-a)*w,h-.17,.193),p(a+(e-a)*(w+.058),y+.13,.193)],c)
        }

      }
      for(let a=.53;a<L-.42;a+=n===2?.48:.71)
        b.rod('solid',0x657c4c,p(a,.25,1.02),p(a+.01,.68,1.04),.272,.216,8)
    }else if(!casa){
      f('glass',0x4b5e59,.079,L-.088,.68,3.27,.059)
      for(let a=.34;a<L-.09;a+=n===2?1.04:1.89)
        f('steel',0x6a756d,a,a+.041,.67,3.36,.082)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(ring[i][0],H,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,casa?0x525a56:0xd2d6d0)
  }
  if(!casa){
    const curva=t=>P(-94.5+t*8.38,H+.036+1.87*(1-t*t),-1058.87)
    const juntar=(a,x,z)=>[a[0]+x,a[1],a[2]+z]
    for(let i=0;i<12;i++){
      const a=curva(-1+i/6),e=curva(-1+(i+1)/6),d=juntar(a,1.98,5.93),c=juntar(e,1.98,5.93)
      b.face('steel',[d,c,e,a],0xe3e7e3)
      b.rod('steel',0xc2c7c0,a,d,.033,.033,7)
    }
  }else{
    const x=-93.14,z=-1014.52
    const Q=(a,y,d=0)=>[x+a,y,z-.254*a+d]
    b.rod('steel',0x707971,Q(0,.10),Q(0,10.63),.165,.116,10)
    b.rod('steel',0x69726b,Q(-3.71,10.24,.047),Q(3.71,10.24,.047),.099,.094,9)
    for(const a of [-2.62,2.62])
      b.rod('steel',0x69726b,Q(0,9.30,.043),Q(a,10.28,.043),.049,.041,7)
    const panel=[Q(-3.84,10.34),Q(-3.84,13.22),Q(3.84,13.22),Q(3.84,10.34)]
    b.face('solid',panel,0x42353f)
    b.face('solid',panel.slice().reverse(),0x42353f)
    b.face('solid',[Q(-3.58,10.54,-.067),Q(-3.58,13.03,-.067),Q(.27,12.96,-.067),Q(.81,10.54,-.067)],0x9e657f)
    b.face('solid',[Q(1.10,11.22,-.067),Q(1.10,11.39,-.067),Q(3.19,11.39,-.067),Q(3.19,11.22,-.067)],0xb7a7a8)
  }
}

function balizasCalle100P45(b,altura,T,mats){
  // Coordenadas y cotas del eje del tablero norte, junto al arranque de la rampa.
  const eje=[[-99.423,-988.240,3.186],[-92.090,-989.700,3.902],[-84.757,-991.160,4.581],
    [-77.227,-992.534,5.201],[-69.501,-993.823,5.719],[-61.776,-995.111,6.080]]
  const punto=(x,z,h)=>{
    const X=x-.53,Z=z-3.14
    return [X,altura(x,z)-altura(X,Z)+h+.186,Z]
  }
  for(const E of eje){
    const [x,y,z]=punto(...E)
    b.box('solid',0x54544e,x,y+.031,z,.51,.066,.51)
    for(const [a,e,c] of [[.061,.36,0xdd824d],[.36,.54,0xf0eee3],[.54,.88,0xdd824d]])
      b.rod('solid',c,[x,y+a,z],[x,y+e,z],.081,.079,9)
  }
  for(const E of [[-106.696,-986.646,2.469],[-110.302,-985.782,2.122]]){
    const [x,y,z]=punto(...E)
    b.box('solid',0xc67949,x,y+.20,z,2.07,.40,.43,-.18)
    b.box('solid',0xdf8950,x,y+.53,z,1.99,.45,.37,-.18)
    const p=(a,h)=>[x+a,y+h,z+.212+.181*a]
    b.face('solid',[p(.51,.43),p(.51,.52),p(-.26,.52),p(-.26,.43)],0xf1e8d9)
    b.face('solid',[p(-.24,.36),p(-.24,.59),p(-.43,.47)],0xf1e8d9)
  }
  const estaciones=[[-118.07,-987.23,1.66],[-114.49,-988.09,1.97],[-110.89,-988.94,2.31]]
  for(const [x,z,h] of estaciones){
    const y=altura(x+.53,z+3.14)-altura(x,z)+h
    b.rod('steel',0x647787,[x,y,z],[x,y+1.48,z],.048,.041,8)
  }
  if(!mats||typeof document==='undefined')return
  const clave='MallaAzulPuenteP46'
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=64;c.height=64
    const g=c.getContext('2d')
    g.fillStyle='#547e9e'
    for(let y=0;y<64;y+=8)g.fillRect(0,y,64,3)
    for(let x=0;x<64;x+=8)g.fillRect(x,0,3,64)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    map.wrapS=map.wrapT=T.RepeatWrapping
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.43})
  }
  for(let i=1;i<estaciones.length;i++){
    const [x,z,h]=estaciones[i-1],[X,Z,H]=estaciones[i]
    const y=altura(x+.53,z+3.14)-altura(x,z)+h,Y=altura(X+.53,Z+3.14)-altura(X,Z)+H
    const v=[[x,y+.07,z],[x,y+1.38,z],[X,Y+1.38,Z],[X,Y+.07,Z]]
    b.face(clave,v,0xffffff,[0,0,0,2,5,2,5,0])
    b.face(clave,v.slice().reverse(),0xffffff,[5,0,5,2,0,2,0,0])
  }
}

function logoCóctelDelMarP46(T,mats){
  const clave='CoctelDelMarP46Calle100'
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=768;c.height=333
  const g=c.getContext('2d')
  g.strokeStyle='#f4f3ee';g.lineWidth=13;g.lineCap='round'
  g.beginPath();g.moveTo(258,98);g.bezierCurveTo(137,13,61,197,141,247);g.bezierCurveTo(172,267,242,253,267,220);g.stroke()
  g.lineWidth=6;g.beginPath();g.moveTo(134,89);g.lineTo(121,64);g.quadraticCurveTo(119,48,169,51);g.lineTo(177,69);g.stroke()
  g.fillStyle='#f4f3ee';g.beginPath();g.moveTo(155,232);g.bezierCurveTo(176,198,210,171,279,168)
  g.bezierCurveTo(280,197,258,232,201,240);g.lineTo(155,232);g.fill()
  g.textBaseline='middle';g.textAlign='left'
  g.font='600 104px Georgia, serif';g.fillText('COCTEL',306,112,410)
  g.font='500 89px Georgia, serif';g.fillText('DEL MAR',312,229,412)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.45})
  return clave
}

function marcaBelvedereP48(T,mats){
  const nombre='farandaBelvedereP48Calle100'
  if(!mats||typeof document==='undefined')return null
  if(!mats[nombre]){
    const canvas=document.createElement('canvas')
    canvas.width=256;canvas.height=1024
    const g=canvas.getContext('2d')
    g.fillStyle='#285078';g.fillRect(0,0,256,1024)
    g.clearRect(0,0,256,250)
    g.fillStyle='#2a587f'
    g.beginPath();g.moveTo(128,46);g.lineTo(222,141);g.lineTo(128,236);g.lineTo(34,141);g.closePath();g.fill()
    g.fillStyle='#f2f1ea';g.textAlign='center';g.textBaseline='middle'
    g.font='600 138px Georgia, serif';g.fillText('E',128,148)
    g.translate(131,621);g.rotate(-Math.PI*.5)
    g.font='700 61px Georgia, serif';g.fillText('FARANDA EXPRESS',0,-36,676)
    g.font='500 56px Arial, sans-serif';g.fillText('HOTEL BELVEDERE',0,43,718)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[nombre]=new T.MeshBasicMaterial({map,transparent:true})
  }
  return nombre
}

function letreroP49Calle100(T,mats,hotel){
  const clave=hotel?'farandaFrontalP49Calle100':'fedExP49Calle100'
  if(!mats||typeof document==='undefined'||(!hotel&&typeof Path2D==='undefined'))return null
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=hotel?1024:768;c.height=hotel?256:224
    const g=c.getContext('2d')
    g.fillStyle='#e1dfd8';g.fillRect(0,0,c.width,c.height)
    if(hotel){
      g.fillStyle='#2a587f';g.beginPath()
      g.moveTo(128,32);g.lineTo(224,128);g.lineTo(128,224);g.lineTo(32,128);g.closePath();g.fill()
      g.textAlign='center';g.textBaseline='middle';g.font='600 141px Georgia, serif'
      g.fillStyle='#f2f1ea';g.fillText('E',128,135)
      g.fillStyle='#243c55';g.font='700 76px Georgia, serif';g.fillText('FARANDA EXPRESS',608,105,750)
      g.font='500 51px Georgia, serif';g.fillText('HOTEL BELVEDERE',608,179,700)
    }else{
      g.translate(27,12);g.scale(4,4)
      const trazos=[
        ["#ff6600", "M177.853,42.15c0-2.754-1.954-4.771-4.649-4.771c-2.692,0-4.65,2.018-4.65,4.771s1.958,4.77,4.65,4.77 C175.898,46.92,177.853,44.904,177.853,42.15 M171.983,42.394v3.122h-1.012v-6.885h2.509c1.465,0,2.142,0.645,2.142,1.896 c0,0.768-0.523,1.38-1.193,1.468v0.031c0.578,0.093,0.794,0.614,0.917,1.563c0.092,0.608,0.214,1.681,0.43,1.926h-1.194 c-0.275-0.643-0.245-1.561-0.461-2.324c-0.18-0.582-0.487-0.798-1.16-0.798H171.983z M173.232,41.508 c0.98,0,1.257-0.521,1.257-0.98c0-0.548-0.276-0.975-1.257-0.975h-1.249v1.955H173.232z M167.451,42.15 c0-3.396,2.695-5.689,5.752-5.689c3.06,0,5.75,2.293,5.75,5.689s-2.69,5.689-5.75,5.689 C170.146,47.84,167.451,45.547,167.451,42.15"],
        ["#4d148c", "M82.742,0v19.578h-0.121c-2.482-2.851-5.579-3.842-9.173-3.842c-7.366,0-12.912,5.008-14.861,11.625 C56.367,20.07,50.639,15.6,42.147,15.6c-6.896,0-12.342,3.096-15.185,8.139V17.47H12.707v-6.807h15.557V0H0v47.84h12.707V27.73 h12.667c-0.378,1.477-0.58,3.059-0.58,4.727c0,9.98,7.624,16.982,17.354,16.982c8.182,0,13.573-3.841,16.425-10.843h-10.89 c-1.474,2.104-2.592,2.729-5.535,2.729c-3.415,0-6.359-2.979-6.359-6.513h22.174c0.963,7.929,7.137,14.765,15.609,14.765 c3.654,0,7.004-1.799,9.05-4.836h0.121v3.098h11.204V0H82.742z M36.141,27.873c0.708-3.037,3.063-5.024,6.007-5.024 c3.238,0,5.475,1.926,6.063,5.024H36.141z M75.945,40.557c-4.129,0-6.696-3.848-6.696-7.865c0-4.293,2.234-8.423,6.696-8.423 c4.628,0,6.471,4.13,6.471,8.423C82.416,36.765,80.463,40.557,75.945,40.557"]
      ]
      for(const [color,trazo] of trazos){
        g.fillStyle=color;g.fill(new Path2D(trazo))
      }
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function frentesP48Calle100(b,[id,,,huella],n,altura,T,mats){
  const hotel=id===701307767,pisos=hotel?6:5,paso=3.09,H=pisos*paso+.23
  const ring=hotel?huella.flatMap(([x,z],i)=>{
    if(x!==-208.6||z!==-972.9)return [[x,z]]
    const a=huella[(i+huella.length-1)%huella.length],e=huella[(i+1)%huella.length]
    const inicio=[x+(a[0]-x)*.116,z+(a[1]-z)*.116],fin=[x+(e[0]-x)*.116,z+(e[1]-z)*.116]
    return [0,.25,.50,.75,1].map(t=>[
      (1-t)**2*inicio[0]+2*t*(1-t)*x+t*t*fin[0],
      (1-t)**2*inicio[1]+2*t*(1-t)*z+t*t*fin[1]
    ])
  }):huella
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const base=ring.reduce((s,p)=>s+altura(...p),0)/ring.length
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.07)),z]
  const frente=([x,z],[X,Z])=>{
    const L=Math.hypot(X-x,Z-z),u=(X-x)/(L||1),v=(Z-z)/(L||1)
    const p=(a,y,d=0)=>[x+u*a+v*d,y,z+v*a-u*d]
    const paño=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)].map(P),c)
    const resalte=(m,c,a,e,y,h,d,D)=>{
      paño(m,c,a,e,y,h,D)
      b.face(m,[p(a,h,d),p(a,h,D),p(e,h,D),p(e,h,d)].map(P),c)
      b.face(m,[p(a,y,d),p(e,y,d),p(e,y,D),p(a,y,D)].map(P),c)
      b.face(m,[p(a,y,d),p(a,y,D),p(a,h,D),p(a,h,d)].map(P),c)
      b.face(m,[p(e,y,d),p(e,h,d),p(e,h,D),p(e,y,D)].map(P),c)
    }
    return {L,p,paño,resalte}
  }
  const tono=hotel?0xc9cbc7:0xd8d9d2,marco=hotel?0xe4e4df:0x626863
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length],f=frente(A,B),L=f.L
    if(L<.08)continue
    f.paño('solid',tono,0,L,-.28,H)
    const calle=A[0]-B[0]>10&&Math.max(A[1],B[1])>-987
    const esquina=hotel&&A[1]-B[1]>9&&A[0]<-208&&A[1]>-978
    if(L>1.4){
      for(let k=1;k<pisos;k++){
        const y=k*paso+.10,ancho=hotel?2.40:1.38
        const N=Math.max(1,Math.round(L/ancho)),w=L/N
        for(let j=0;j<N;j++){
          const margen=hotel?.26:.045,a=j*w+margen,e=(j+1)*w-margen
          if(e-a<.2)continue
          f.paño('steel',marco,a,e,y+.45,y+2.16,.036)
          f.paño('glass',0x596c70,a+.031,e-.031,y+.51,y+2.11,.059)
          if(!hotel&&n===2)f.paño('steel',0x767d79,a+.08,e-.08,y+1.49,y+1.527,.075)
        }
        if(!hotel)f.resalte('solid',0xe9e8e0,.013,L-.013,y-.07,y+.27,.008,.174)
      }
      f.resalte('solid',tono,.013,L-.013,H-.25,H+.08,.006,.144)
    }
    if(hotel&&L<1.5&&A[1]>-975&&A[0]<-207.6&&L>.42){
      f.paño('solid',0x555b5c,.015,L-.015,2.83,H-.07,.058)
      const m=marcaBelvedereP48(T,mats),p=(a,y)=>P(f.p(a,y,.091))
      if(m&&A[0]<-208.20&&A[0]>-208.63)
        b.face(m,[p(.035,12.45),p(.035,13.38),p(L-.035,13.38),p(L-.035,12.45)],0xffffff,[1,.756,1,1,0,1,0,.756])
    }
    if(hotel&&(calle||esquina)){
      for(const a of [L*.07,L*.36,L*.68,L*.94])
        f.paño('solid',0x595f60,a-.20,a+.20,3.28,H-.19,.095)
      if(esquina){
        const m=letreroP49Calle100(T,mats,true),p=(a,y)=>P(f.p(a,y,.142))
        const a=L*.10,e=Math.min(a+6.2,L*.87)
        if(m)b.face(m,[p(a,3.45),p(a,5.04),p(e,5.04),p(e,3.45)],0xffffff,[1,0,1,1,0,1,0,0])
      }

      f.paño('glass',0x404d4b,L*.04,L*.97,.37,2.76,.087)
      for(let a=L*.045;a<L*.96;a+=1.07)f.paño('steel',0x424941,a,a+.043,.38,2.75,.103)
      f.resalte('steel',0x363c3b,L*.030,L*.95,2.76,2.95,.035,.72)
      if(calle){
        const a=L*.07,e=L*.91,d=.89
        f.paño('glass',0x384544,a,e,.32,2.67,d)
        for(let u=a;u<e;u+=1.43)f.paño('steel',0x2c3230,u,u+.047,.28,2.72,d+.024)
        f.resalte('steel',0x303534,a-.10,e+.10,2.68,2.85,.13,1.17)
        for(const u of [a,e]){
          const v=[f.p(u,.34,.08),f.p(u,2.65,.08),f.p(u,2.65,d),f.p(u,.34,d)].map(P)
          b.face('glass',v,0x3b4b48);b.face('glass',v.slice().reverse(),0x3b4b48)
        }
      }
      if(calle){
        const m=marcaBelvedereP48(T,mats),p=(a,y)=>P(f.p(a,y,.295))
        if(m){
          const a=L*.55,e=a+1.59
          f.paño('solid',0x565c5f,a-.07,e+.07,10.21,16.55,.271)
          b.face(m,[p(a,10.42),p(a,16.45),p(e,16.45),p(e,10.42)],0xffffff,[1,0,1,.74,0,.74,0,0])
          const u=L*.24,v=u+2.08
          b.face(m,[p(u,14.35),p(u,16.43),p(v,16.43),p(v,14.35)],0xffffff,[1,.756,1,1,0,1,0,.756])
        }
        for(let a=L*.15;a<L*.51;a+=.42)
          for(const u of [-.11,.12]){
            const p=(y,d)=>P(f.p(a+u,y,d))
            b.rod('solid',0x637752,p(.23,1.84),p(.76,1.84+u),.192,.092,8)
            b.rod('solid',0xe2bd50,p(.70,1.85),p(.83,1.87+u),.065,.039,7)
          }
      }
      if(calle&&L>13){
        for(let u=.45;u<L-.56;u+=2.5){
          const v=[f.p(u,.27,1.27),f.p(u,.27,2.10),f.p(u+2.39,.27,2.10),f.p(u+2.39,.27,1.27)]
          b.face('paving',v,0x986e5e,[0,0,0,.83,2.39,.83,2.39,0])
        }
        for(const u of [L*.17,L*.82]){
          b.rod('steel',0x3c423e,f.p(u,.23,2.29),f.p(u,2.87,2.29),.052,.039,9)
          b.rod('solid',0xe5e5dc,f.p(u,2.83,2.29),f.p(u,3.15,2.29),.205,.14,10)
          for(const j of [-.24,.24])
            b.rod('steel',0x666b63,f.p(u+j,.23,2.57),f.p(u+j,.67,2.57),.038,.038,8)
          b.rod('steel',0x666b63,f.p(u-.24,.67,2.57),f.p(u+.24,.67,2.57),.038,.038,8)
        }
        const u=L*.91
        b.rod('solid',0x9a392f,f.p(u,.24,2.53),f.p(u,.73,2.53),.143,.10,10)
        b.rod('solid',0xb44b3b,f.p(u-.172,.56,2.53),f.p(u+.181,.56,2.53),.063,.063,8)
      }
    }else if(!hotel&&calle){
      f.paño('solid',0x777f72,.045,L-.043,.03,2.60,.041)
      for(let a=.16;a<L-.1;a+=.26)f.paño('solid',0x8b9588,a,a+.012,.13,2.56,.052)
      const a=L*.35,e=L*.53
      f.paño('glass',0x536561,a,e,.43,2.48,.077)
      f.paño('steel',0x66736b,(a+e)*.5-.023,(a+e)*.5+.023,.44,2.47,.093)
      for(let k=0;k<4;k++)f.resalte('cement',0xb6b9af,a-.18,e+.18,.17+k*.105,.275+k*.105,.075,1.12-k*.22)
      for(const u of [a-.12,e+.12]){
        b.rod('steel',0x747a74,P(f.p(u,.24,1.22)),P(f.p(u,1.08,1.22)),.025,.025,8)
        b.rod('steel',0x747a74,P(f.p(u,1.08,1.22)),P(f.p(u,1.44,.22)),.027,.027,8)
      }
      f.paño('solid',0x414941,L*.06,L*.32,.08,2.30,.077)
      for(let y=.15;y<2.27;y+=.128)f.paño('steel',0x77817b,L*.063,L*.317,y,y+.046,.091)
      for(let j=0;j<4;j++){
        const u0=L*.064+j*L*.062,u1=u0+L*.062
        b.face('cement',[f.p(u0,.14,.12),f.p(u0,.265,1.56),f.p(u1,.265,1.56),f.p(u1,.14,.12)],0xa9aba2)
      }
      for(let u=L*.56;u<L*.93;u+=.36)
        b.rod('solid',0x835a53,P(f.p(u,.23,1.26)),P(f.p(u,.80,1.29)),.28,.19,9)
      for(let u=.23;u<L-.16;u+=.92)
        b.rod('steel',0x646c68,P(f.p(u,H,.06)),P(f.p(u,H+.83,.06)),.022,.022,7)
      b.rod('steel',0x646c68,P(f.p(.16,H+.82,.063)),P(f.p(L-.16,H+.82,.063)),.027,.027,8)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x9ea198)
  }
  if(!hotel){
    b.box('solid',0xd6d7d0,...P([-185.6,H+1.07,-996.21]),5.7,2.14,6.2,-.28)
    b.box('steel',0x656d68,...P([-185.6,H+2.19,-996.21]),5.82,.105,6.29,-.28)
  }
}


function franjaComercialP50Calle100(T,mats,tipo){
  const clave=tipo+'P50Calle100'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=tipo==='Botiquín'?624:1024;c.height=176
    const g=c.getContext('2d')
    g.textAlign='center';g.textBaseline='middle'
    if(tipo==='Panamericana'){
      g.fillStyle='#eeeae2';g.fillRect(0,0,1024,176)
      g.fillStyle='#242a2a';g.font='900 84px Arial, sans-serif';g.fillText('PANAMERICANA',357,89,695)
      g.fillStyle='#c84f38';g.fillRect(725,0,299,176)
      g.fillStyle='#fff7ed';g.font='italic 700 82px Georgia, serif';g.fillText('Express',876,88,272)
    }else if(tipo==='Botiquín'){
      g.fillStyle='#335783';g.fillRect(0,0,624,176)
      g.fillStyle='#faf8ee';g.font='800 131px Arial, sans-serif';g.fillText('botiquín',312,77,588)
      g.fillRect(27,147,570,9)
    }else if(tipo==='Foncastello'){
      g.font='700 103px Arial, sans-serif'
      g.fillStyle='#736450';g.fillText('EDIFICIO FONCASTELLO',512,91,994)
      g.fillStyle='#eee3ce';g.fillText('EDIFICIO FONCASTELLO',511,87,994)
    }else{
      g.fillStyle='#b64432';g.fillRect(0,0,1024,176)
      g.fillStyle='#f7f1e5';g.font='700 107px Arial, sans-serif';g.fillText('PARQUEADERO',512,91,971)
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.44})
  }
  return clave
}

function localesPuenteP46(b,[id,,,ring],n,altura,T,mats){
  const coctel=id===1111087991,sur=id===579952493,torre=id===651070021,franjas=id===221857644,esquina=id===765847921
  const blanco=id===230127873,locales=id===1570215338,bajoSur=id===624952126
  const torreOeste=id===496978461,terrazaSur=id===1072207691
  const botiquin=id===446002064,casaSur=id===1896084735
  const pisos=torreOeste||torre?12:franjas?11:terrazaSur?7:sur?2:locales?2:casaSur?3:coctel||esquina||blanco?5:4,paso=3.24,H=pisos*paso+.22
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const base=ring.reduce((s,p)=>s+altura(...p),0)/ring.length
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.07)),z]
  const color=casaSur?0x986652:botiquin?0xd8d8d0:bajoSur?0xdbdcd2:blanco?0xd7c7ad:torreOeste?0x916050:terrazaSur?0x986652:locales?0xe5e4dc:torre?0xccc5b4:coctel?0x353a39:sur?0x9b674a:franjas?0xbc8d7b:esquina?0xb57c5e:0x333b3e
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],L=Math.hypot(X-x,Z-z)
    if(L<.08)continue
    const p=(a,y,d=0)=>P(x+(a*(X-x)+d*(Z-z))/L,y,z+(a*(Z-z)-d*(X-x))/L)
    const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
      m==='cement'?[a/.83,y/.78,a/.83,h/.78,e/.83,h/.78,e/.83,y/.78]:undefined)
    const calle=sur||torre||franjas||locales||terrazaSur||bajoSur||casaSur?X-x>6:x-X>6
    const madera=coctel&&calle&&L>10&&Z-z>-5
    f(casaSur?'clay':'solid',color,0,L,-.28,H)
    if(L<1.8)continue
    const rótulo=(tipo,a,e,y,h,d)=>{
      const m=franjaComercialP50Calle100(T,mats,tipo)
      if(m)b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],0xffffff,[1,0,1,1,0,1,0,0])
    }
    if(esquina||torreOeste||terrazaSur)for(let y=.20;y<H-.24;y+=n===2?.24:.48)f('solid',torreOeste||terrazaSur?0xb08871:0xbe9a82,.023,L-.023,y,y+.015,.015)
    if(madera){
      f('solid',0xa87c53,L*.56,L-.029,.47,H-.16,.139)
      for(let y=.48;y<H-.16;y+=n===2?.124:.223)
        f('solid',0xc1986a,L*.558,L-.027,y,y+.058,.158)
      f('steel',0x534e45,L*.542,L*.562,.44,H-.125,.176)
    }
    for(let k=0;k<pisos;k++){
      if(botiquin){
        const y=.51+k*paso
        if(calle&&Math.min(z,Z)>-968&&k===0){
          f('clay',0xa27055,.022,L-.026,.10,2.70,.073)
          f('steel',0x474c45,L*.06,L*.44,3.04,3.087,.190)
          for(let q=L*.065;q<L*.44;q+=.20)
            f('steel',0x474c45,q,q+.025,2.65,3.06,.190)
          for(const [a,e,c] of [[.07,.22,0x614f4a],[.27,.47,0x5c6761],[.53,.738,0x425854],[.77,.93,0x69746d]]){
            f('glass',c,L*a,L*e,.41,2.43,.113)
            for(let u=L*a+.17;u<L*e-.09;u+=.85)f('steel',0x5a6159,u,u+.043,.40,2.41,.132)
          }
          f('solid',0xb38e76,L*.18,L*.73,.10,.39,.142)
          for(let j=0;j<3;j++){
            const a=L*.42,e=L*.71,y=.16+j*.095,d=1.06-j*.22
            b.face('clay',[p(a,y,.08),p(a,y,d),p(e,y,d),p(e,y,.08)],0xa2745b)
          }
          for(const u of [L*.425,L*.705]){
            b.rod('steel',0x616961,p(u,.26,1.05),p(u,.94,1.05),.025,.025,7)
            b.rod('steel',0x616961,p(u,.94,1.05),p(u,1.23,.29),.025,.025,7)
          }
          f('solid',0xdad8c9,L*.09,L*.226,2.48,2.75,.135)
          f('solid',0x9d4440,L*.11,L*.20,2.57,2.65,.148)
          for(const [u,c] of [[.14,0xb3757d],[.178,0xd1ad69],[.31,0x739283],[.348,0x8c6a86]])
            f('solid',c,L*u,L*u+.38,.87,1.34,.137)
          f('solid',0xe6e0d3,L*.49,L*.671,2.48,2.95,.155)
          f('solid',0x535d75,L*.51,L*.62,2.69,2.76,.163)
          f('solid',0x9b493e,L*.52,L*.65,2.56,2.62,.162)
          rótulo('Botiquín',L*.695,L*.951,2.43,3.09,.238)
          continue
        }
        f('solid',0x515957,.102,L-.106,y-.056,y+1.93,.048)
        f('glass',0x5c6c6a,.143,L-.146,y+.036,y+1.83,.074)
        for(let u=.51;u<L-.15;u+=n===2?1.41:2.36)
          f('steel',0x5e6760,u,u+.048,y+.040,y+1.83,.094)
        f('cement',0xe0dfd5,.041,L-.044,y-.28,y-.035,.116)
        continue
      }
      if(blanco&&calle&&k===0&&Math.min(z,Z)>-980){
        f('solid',0x454946,L*.12,L*.51,.01,2.22,.116)
        f('glass',0x637368,L*.568,L*.93,.26,2.35,.112)
        f('solid',0xbbab8d,L*.527,L*.56,.12,2.65,.122)
        rótulo('Parqueadero',L*.15,L*.47,2.33,2.71,.166)
        rótulo('Foncastello',L*.55,L*.94,2.43,2.90,.171)
        for(let k=0;k<7;k++){
          const a=L*.17+k*L*.041
          b.face('paint',[p(a,.225,1.99),p(a+.13,.225,1.99),p(a+.38,.228,.72),p(a+.25,.228,.72)],k%2?0x454941:0xcab050)
        }
        for(const a of [L*.139,L*.499]){
          const v=[p(a,.21,1.89),p(a,.22,.18),p(a+.10,.22,.18),p(a+.10,.21,1.89)]
          b.face('paint',v,0xbaa14e)
        }
        continue
      }
      if(blanco){
        const y=.42+k*paso
        f('steel',0x5d6563,.16,L-.17,y,y+1.84,.043)
        f('glass',0x566a6c,.22,L-.24,y+.055,y+1.79,.072)
        f('cement',0xd2c2a8,.028,L-.03,y-.39,y+.08,.132)
        for(let u=L*.195;u<L*.91;u+=L*.232)
          f('cement',0xd5c5aa,u,u+.19,y-.39,y+2.73,.146)
        for(let u=.75;u<L-.29;u+=n===2?1.25:2.30)
          f('steel',0x5d6764,u,u+.039,y+.07,y+1.78,.095)
        continue
      }
      if(torreOeste&&k>0){
        const y=k*paso+.72,e=L-.115
        f('solid',0x454e4b,.13,e,y,y+1.43,.079)
        f('solid',0x52605d,.177,e-.049,y+.057,y+1.37,.105)
        for(let q=.67;q<e-.062;q+=n===2?1.13:1.82)
          f('steel',0x606863,q,q+.045,y+.051,y+1.38,.117)
        if(calle&&k>=pisos-3){
          const a=L*(.49+(k-pisos+3)*.10),E=L-.19,d=.51+(pisos-k)*.19
          f('solid',color,a,E,y-.22,y-.03,d)
          b.face('solid',[p(a,y-.03,.026),p(a,y-.03,d),p(E,y-.03,d),p(E,y-.03,.026)],color)
          f('steel',0x58605a,a,E,y+.35,y+.4,d+.033)
          for(let q=a+.055;q<E-.023;q+=.27)f('steel',0x58605a,q,q+.02,y-.02,y+.39,d+.03)
        }
        continue
      }
      const y=.47+k*paso,N=torre||franjas||esquina||torreOeste||terrazaSur||bajoSur?Math.max(1,Math.round(L/(esquina||torreOeste||terrazaSur||bajoSur?3.24:5.50))):coctel&&k?Math.max(1,Math.round(L/3.66)):1,w=L/N
      for(let j=0;j<N;j++){
        const a=j*w+.29,e=madera?Math.min((j+1)*w-.29,L*.539):(j+1)*w-.29
        if(e-a<.18||(torre&&calle&&j===Math.floor(N/2)))continue
        f('steel',torre?0x929995:0x4d5b58,a-.048,e+.055,y-.04,y+2.37,.039)
        f(torre||franjas||terrazaSur||bajoSur?'solid':'glass',torre?0x4e5c5c:franjas?0x596661:terrazaSur?0x4a5554:bajoSur?0x5d6b67:0x50646a,a,e,y,y+(esquina?1.71:2.24),.076)
        for(let u=a+(torre?2.2:.64);u<e-.13;u+=torre?2.2:n===2?1.03:1.91)
          f('steel',0x596562,u,u+.045,y,y+2.22,.094)
      }
      f('solid',franjas?0xd5c5af:sur&&k===0?0xbb7851:color,.024,(madera?L*.54:L)-.024,y-.40,y-.13,.121)
      if(terrazaSur&&k>0&&(calle||z-Z>6)){
        const a=L*(.14+.03*k),e=L*(.97-.038*k),d=Math.max(.38,1.67-.137*k)
        f('solid',0xa9a495,a,e,y-.24,y+.43,d)
        b.face('solid',[p(a,y+.43,.017),p(a,y+.43,d),p(e,y+.43,d),p(e,y+.43,.017)],0xa9a495)
        f('steel',0x555c53,a,e,y+.38,y+.438,d+.037)
        for(let q=a+.06;q<e-.033;q+=n===2?.19:.34)
          f('steel',0x555c53,q,q+.028,y-.04,y+.40,d+.037)
      }
      if(esquina&&calle&&k>0){
        f('solid',color,.17,L-.21,y-.22,y+.40,.72)
        b.face('solid',[p(.17,y+.40,.02),p(.17,y+.40,.72),p(L-.21,y+.40,.72),p(L-.21,y+.40,.02)],color)
        f('steel',0x686b62,.18,L-.23,y+.40,y+.46,.746)
      }
    }
    if(calle&&torreOeste&&Math.min(z,Z)>-980){
      const a=.23,e=Math.min(10.6,L*.61)
      f('glass',0x4a5c57,a,e,.26,2.64,.133)
      for(let u=a+.48;u<e-.18;u+=1.03)f('steel',0x505b53,u,u+.042,.28,2.66,.152)
      for(let u=a+.26;u<e-.39;u+=.61){
        f('solid',0x878575,u,u+.43,.42,1.02,.153)
        f('solid',0xb89b81,u+.11,u+.31,1.03,1.42,.154)
      }
      rótulo('Panamericana',a,e,2.69,3.46,.171)
      for(let k=0;k<3;k++){
        const Y=.18+.09*k,d=.72-.16*k,A=a+.27,E=a+2.18
        b.face('clay',[p(A,Y,.125),p(A,Y,d),p(E,Y,d),p(E,Y,.125)],0x9b6953)
      }
      for(const u of [a+.30,a+2.12]){
        b.rod('steel',0x6c746c,p(u,.22,.78),p(u,1.06,.78),.036,.033,8)
        b.rod('steel',0x6c746c,p(u,1.05,.78),p(u,1.33,.21),.035,.033,8)
      }
      for(const u of [a+.31,e-1.04]){
        b.rod('solid',0x779058,p(u,.22,1.02),p(u+.043,.73,1.11),.31,.23,9)
      }
    }
    if(calle&&blanco){
      const A=.46,E=L-.43
      for(const a of [A,(A+E)*.50,E])
        b.rod('steel',0x676e6a,p(a,H,.21),p(a,H+1.20,.21),.049,.049,8)
      for(const d of [-1.88,-1.27,-.66,-.05,.49]){
        b.rod('steel',0x636b67,p(A,H+1.29-.14*d,d),p(E,H+1.29-.14*d,d),.046,.046,8)
        b.face('steel',[p(A,H+1.34-.14*d,d-.22),p(A,H+1.28-.14*d,d+.22),p(E,H+1.28-.14*d,d+.22),p(E,H+1.34-.14*d,d-.22)],0xa5a8a1)
      }
      for(let a=.48;a<L-.38;a+=.52)
        b.rod('solid',0x758651,p(a,.23,1.74),p(a+.026,.65,1.76),.20,.17,8)
      b.rod('solid',0x71854d,p(L*.54,.31,1.91),p(L*.54,1.29,1.91),.38,.31,12)
      for(const a of [L*.16,L*.87]){
        for(const u of [a-.26,a+.26])b.rod('steel',0x737d77,p(u,.22,2.13),p(u,.89,2.13),.038,.038,8)
        b.rod('steel',0x737d77,p(a-.26,.89,2.13),p(a+.26,.89,2.13),.039,.039,8)
      }
    }
    if(calle&&esquina){
      for(const [a,e,c] of [[.084,.325,0x973b35],[.369,.654,0xd0ba77],[.695,.914,0xd0d1c9]])
        f('solid',c,L*a,L*e,2.29,2.67,.104)
      for(const [a,e] of [[.08,.33],[.55,.74]]){
        const v=[p(L*a,2.22,.16),p(L*a,2.05,.89),p(L*e,2.05,.89),p(L*e,2.22,.16)]
        b.face('solid',v,0x385b79);b.face('solid',v.slice().reverse(),0x385b79)
      }
      for(let a=L*.09;a<L*.92;a+=.17)b.rod('steel',0x4e5350,p(a,.23,1.15),p(a,1.14,1.15),.018,.018,7)
      b.rod('steel',0x4e5350,p(L*.09,1.14,1.15),p(L*.92,1.14,1.15),.027,.027,8)
    }
    if(calle&&sur){
      f('solid',0xbf6d39,L*.09,L*.40,.24,4.64,.123)
      f('solid',0x765143,L*.159,L*.347,.25,3.64,.146)
      f('steel',0xcf8854,L*.116,L*.374,3.72,3.86,.162)
    }
    if(calle&&locales){
      f('solid',0xc87343,L*.056,L*.268,2.77,3.14,.135)
      const m=letreroP49Calle100(T,mats,false)
      if(m&&L>12&&x<-200){
        const a=L*.23,e=a+3.72
        b.face(m,[p(a,3.25,.17),p(a,4.33,.17),p(e,4.33,.17),p(e,3.25,.17)],0xffffff,[1,0,1,1,0,1,0,0])
      }
      for(const [a,e,c] of [[.07,.37,0x4c656d],[.40,.65,0x617273],[.69,.93,0x566b6f]]){
        f('glass',c,L*a,L*e,.32,2.41,.129)
        f('solid',0x424d50,L*a,L*e,2.43,2.74,.152)
      }
    }
    if(calle&&torre&&L>10){
      const ancho=L/Math.max(1,Math.round(L/5.50)),x=ancho*(Math.floor(L/ancho*.5)+.5)
      f('solid',0x777c75,x-.61,x+.61,H*.65,H*.79,.087)
      f('steel',0x737972,x-.575,x+.575,H*.657,H*.772,.103)
      f('solid',0x49514d,x-1.26,x+1.26,H-.36,H+.49,.144)
    }
    if(madera){
      f('solid',0x373b36,.12,L-.12,2.71,3.15,.58)
      f('glass',0x46605b,L*.60,L*.89,.42,2.53,.207)
      for(const a of [L*.56,L*.93])
        b.rod('steel',0x4c5148,p(a,.22,1.72),p(a,2.87,1.72),.057,.053,8)
      for(let a=L*.55;a<L*.94;a+=n===2?.36:.59)
        b.rod('steel',0x8c775c,p(a,2.85,.20),p(a,2.85,1.81),.045,.043,8)
      b.rod('steel',0x605e50,p(L*.54,2.83,1.76),p(L*.94,2.83,1.76),.053,.053,8)
      const lona=[p(L*.57,2.907,.57),p(L*.65,3.017,1.69),p(L*.90,2.909,1.67),p(L*.92,2.901,.58)]
      b.face('solid',lona,0x353934)
      b.face('solid',lona.slice().reverse(),0x40423b)
      const m=logoCóctelDelMarP46(T,mats)
      if(m)for(const [a,e,y,h] of [[L*.601,L*.934,H-4.61,1.70],[L*.649,L*.868,4.08,1.14]])
        b.face(m,[p(a,y,.187),p(a,y+h,.187),p(e,y+h,.187),p(e,y,.187)],0xffffff,[1,0,1,1,0,1,0,0])
      for(const a of [L*.53,L*.950]){
        b.rod('cement',0x9c998c,p(a,.25,1.47),p(a,.57,1.47),.258,.329,10)
        for(const u of [-.16,0,.16])
          b.rod('solid',0x70814e,p(a+u*.44,.55,1.47),p(a+u,.99,1.45+Math.abs(u)*.24),.15,.106,8)
      }
    }else if(calle&&!torre&&!sur&&!coctel&&!esquina&&!franjas&&!blanco&&!locales&&L>8){
      f('solid',0x272e30,L*.24,L*.60,.15,2.97,.126)
      for(let y=.32;y<2.92;y+=.194)f('steel',0x444f50,L*.254,L*.585,y,y+.017,.144)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(ring[i][0],H,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x8d938a)
  }
  if(casaSur){
    const [cx,cz]=ring.reduce(([a,b],[x,z])=>[a+x/ring.length,b+z/ring.length],[0,0])
    const [a,e]=[cx-2.7,cx+2.7],r=2.7
    for(const d of [-1,1]){
      const v=[P(a,H+.92,cz),P(a,H+.13,cz+d*r),P(e,H+.13,cz+d*r),P(e,H+.92,cz)]
      b.face('solid',d>0?v:v.slice().reverse(),0x8d786c)
    }
  }
  if(coctel){
    const x=-147.83,z=-1011.06
    b.rod('steel',0x777f79,P(x,H,z),P(x,H+3.23,z),.051,.029,8)
    b.rod('steel',0x777f79,P(x-.61,H+2.61,z),P(x+.64,H+2.61,z),.024,.024,7)
    b.box('solid',0x373c37,...P(x+2.37,H+.52,z-2.42),4.11,.86,3.60,.067)
  }
  if(esquina)b.rod('steel',0x818980,P(-167.60,H,-1008.45),P(-167.60,H+1.97,-1008.45),.034,.020,8)
  if(terrazaSur){
    const [x,z]=ring.reduce(([a,b],p)=>[a+p[0]/ring.length,b+p[1]/ring.length],[0,0])
    b.rod('steel',0x79827b,P(x,H,z),P(x,H+2.11,z),.029,.017,8)
  }
  if(torreOeste){
    const [x,z]=ring.reduce(([a,b],p)=>[a+p[0]/ring.length,b+p[1]/ring.length],[0,0])
    b.box('clay',color,...P(x,H+.62,z),4.6,1.24,3.88,-.31)
    b.box('clay',color,...P(x+.23,H+1.49,z-.24),2.37,.52,2.41,-.31)
  }
  if(casaSur){
    const x=-261.69,z=-851.99,y=H+.29
    b.box('clay',color,...P(x,H+.36,z),1.28,.72,1.22,.30)
    b.rod('steel',0x6d6559,P(x,y,z),P(x,y+1.71,z),.047,.041,8)
    b.rod('steel',0x6d6559,P(x-.46,y+1.25,z),P(x+.45,y+1.25,z),.039,.038,8)
  }
  if(bajoSur){
    const x=-306.92,z=-876.23,y=2*paso+.28,r=2.27
    const p=(a,u)=>P(x+r*Math.cos(a),u,z+r*Math.sin(a))
    for(let i=0;i<14;i++){
      const a=-2.72+i*.176,e=a+.176
      const v=[p(a,.16),p(a,y),p(e,y),p(e,.16)]
      b.face('solid',v,0xe4e2d8)
      b.face('solid',[P(x,y,z),p(e,y),p(a,y)],0xe0ddd2)
      if(i>3&&i<11)b.face('glass',[p(a,1.22),p(a,2.49),p(e,2.49),p(e,1.22)],0x687772)
    }
    for(let j=0;j<19;j++){
      const a=-2.32+j*.08,e=a+.08
      b.rod('solid',0x595b53,p(a,3.48+.057*Math.sin(j*2)),p(e,3.48+.057*Math.sin((j+1)*2)),.018,.018,6)
    }
  }
}

function andénP51Calle100(b,n,T,mats){
  const p=(x,y,z)=>[x,y,z-.304*(x+276)]
  for(const [a,e,z,d,c] of [[-295.1,-287.53,-953.27,.80,0xac7f6a],[-284.8,-271.2,-952.78,.77,0xa9a69b]]){
    b.face('paving',[p(a,.274,z),p(a,.274,z+d),p(e,.274,z+d),p(e,.274,z)],c,[0,0,0,.57,(e-a)*.65,.57,(e-a)*.65,0])
  }
  const x=-286.04,z=-951.76
  b.rod('steel',0x767e77,p(x,.22,z),p(x,2.97,z),.041,.035,8)
  const nombre='DetecciónElectrónicaP51Calle100'
  if(mats&&typeof document!=='undefined'){
    if(!mats[nombre]){
      const c=document.createElement('canvas');c.width=512;c.height=234
      const g=c.getContext('2d')
      g.fillStyle='#e2dfd4';g.fillRect(0,0,512,234)
      g.fillStyle='#3c4039';g.font='700 64px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle'
      g.fillText('DETECCIÓN',256,72);g.fillText('ELECTRÓNICA',256,163,488)
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
      mats[nombre]=new T.MeshBasicMaterial({map})
    }
    b.face(nombre,[p(x+.39,2.36,z+.029),p(x+.39,2.83,z+.029),p(x-.39,2.83,z+.029),p(x-.39,2.36,z+.029)],0xffffff,[1,0,1,1,0,1,0,0])
  }
  const u=-291.64,d=-952.27
  b.box('solid',0x795f4d,...p(u,.70,d),.87,.89,.57,.029)
  b.box('solid',0xb0a387,...p(u,1.16,d),.99,.075,.65,.029)
  for(let i=0;i<(n===2?7:4);i++)
    b.box('solid',[0xb68c50,0xaa765b,0xa96b63,0x82936a][i%4],...p(u-.35+i*.104,1.25,d),.069,.102,.22,.029)
  const A=-294.55,Z=-949.83
  b.rod('steel',0x7c827b,p(A,.22,Z),p(A,2.86,Z),.037,.034,8)
  const paradero='ParaderoP51Calle100'
  if(mats&&typeof document!=='undefined'){
    if(!mats[paradero]){
      const c=document.createElement('canvas');c.width=440;c.height=158
      const g=c.getContext('2d')
      g.fillStyle='#c9753d';g.fillRect(0,0,440,158)
      g.fillStyle='#f8eee0';g.font='900 76px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle'
      g.fillText('PARADERO',220,80,409)
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
      mats[paradero]=new T.MeshBasicMaterial({map})
    }
    b.face(paradero,[p(A+.35,2.51,Z+.025),p(A+.35,2.84,Z+.025),p(A-.35,2.84,Z+.025),p(A-.35,2.51,Z+.025)],
      0xffffff,[1,0,1,1,0,1,0,0])
  }
  for(const [u,c] of [[-260.12,0xa65255],[-256.94,0xa96570]]){
    const q=(x,y,z)=>[u+x,y,-895.36+(z+(u+260)*-.30)]
    b.box('solid',0x726356,...q(0,.83,0),1.33,.87,.71,.009)
    for(const x of [-.79,.79])for(const z of [-.48,.48])
      b.rod('steel',0x85817b,q(x,.24,z),q(x,2.25,z),.031,.029,7)
    const v=[q(-.91,2.29,-.59),q(-.91,2.40,.59),q(.91,2.40,.59),q(.91,2.29,-.59)]
    b.face('solid',v,c);b.face('solid',v.slice().reverse(),c)
  }

}

function rótuloCienciologíaP52(T,mats){
  const nombre='ScientologyVerticalP52Calle100'
  if(!mats||typeof document==='undefined')return null
  if(!mats[nombre]){
    const c=document.createElement('canvas');c.width=256;c.height=2048
    const g=c.getContext('2d')
    g.fillStyle='#584c43';g.fillRect(0,0,256,2048)
    g.fillStyle='#766556'
    for(let y=0;y<2048;y+=17)g.fillRect(0,y,256,3)
    g.fillStyle='#f3f1e5';g.textBaseline='middle';g.textAlign='center'
    g.font='700 132px Arial, sans-serif'
    for(const [i,letra] of [...'SCIENTOLOGY'].entries())g.fillText(letra,128,326+i*151,206)
    g.strokeStyle='#f3f1e5';g.lineWidth=10
    for(const y of [19,85]){
      g.beginPath();g.moveTo(125,y);g.lineTo(195,y+112);g.lineTo(55,y+112);g.closePath();g.stroke()
    }
    g.strokeStyle='#584c43';g.lineWidth=28
    g.beginPath();g.moveTo(188,62);g.bezierCurveTo(104,31,65,66,101,111)
    g.bezierCurveTo(126,138,182,136,169,182);g.bezierCurveTo(155,220,93,224,72,181);g.stroke()
    g.strokeStyle='#f3f1e5';g.lineWidth=13
    g.beginPath();g.moveTo(188,62);g.bezierCurveTo(104,31,65,66,101,111)
    g.bezierCurveTo(126,138,182,136,169,182);g.bezierCurveTo(155,220,93,224,72,181);g.stroke()
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[nombre]=new T.MeshBasicMaterial({map})
  }
  return nombre
}

function logosEcotowerSuraP58(T,mats,ecotower){
  const clave=ecotower?'G4SEcotowerP58Calle100':'SaludSuraP58Calle100'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=896;c.height=242
    const g=c.getContext('2d')
    g.fillStyle='#f3efe5'
    if(ecotower){
      g.translate(202,-16)
      g.scale(5.56,5.56)
      const trazos=[
        "M33.799 21.973h-5.91l-3.931 7.085h5.022l-.497 1.517c-1.251 3.702-5.227 6.534-8.385 6.534-5.937 0-10.187-4.575-10.187-10.674 0-5.67 3.54-10.46 9.974-10.46.239 0 .47.007.7.02v-.04h9.991c-2.165-3.864-2.954-5.239-5.128-9.058-2.236 0-3.55-.066-6.061-.066C8.554 6.83 0 15.867 0 26.542 0 37.216 8.554 46.26 19.389 46.26c10.195 0 17.231-7.34 19.077-15.895-2.955-5.326-4.667-8.392-4.667-8.392m43.726-3.637c0-1.637.984-2.214 2.183-2.214h6.938L81.492 6.91H78.35c-5.945 0-11.401 4.435-11.401 10.789 0 6.414 10.532 12.077 10.532 15.659 0 2.442-1.535 3.314-3.709 3.314H66.94v.008h.391l4.304 7.701.933 1.689h4.969c5.67 0 11.197-5.158 11.197-11.352-.002-8.935-11.209-13.175-11.209-16.382",
        "M54.818 17.578l-6.646 11.688h6.646V17.578m4.578 34.633c12.592 0 16.531-.066 16.531-.066l-3.363-6.072-.932-1.689-4.302-7.704m0 0h-4.126v8.924h-8.386V36.68H41.625l5.182 9.285s3.354 6.246 12.592 6.246m-9.87-40.678c2.344-4.274-.194-7.797-.194-7.797S47.091 0 40.125 0H21.554l16.93 30.555c-.001 0 8.704-14.748 11.045-19.022",
      ]
      for(const trazo of trazos)g.fill(new Path2D(trazo))
    }else{
      g.translate(119,8)
      g.scale(4.38,4.38)
      const trazos=[
        "M128.6,41.8c0.1-0.1,0-0.2-0.1-0.2c-2.8,1.1-9,2.2-12.8,2.8c-3.3,0.5-6.2,0.6-7.7,0.7l-0.7,0.1 c-0.1,0-0.1,0.1-0.1,0.1c0,0.1,0,0.1,0.1,0.1c0.3,0.3,1.2,1.2,3.1,1.5c2.1,0.3,5.3-0.3,9.3-1.4C122.9,44.6,126.7,42.9,128.6,41.8",
        "M128.9,43.4c-1.8,1.2-4.2,2.4-7.1,3.4s-6.1,1.9-9.5,2.5c-0.1,0-0.1,0.1-0.1,0.1v0.1c0.6,0.5,1.3,0.7,2.2,0.8 c1.1,0.1,2.4,0,4-0.4c1.4-0.4,2.7-1,4.2-1.7c1.4-0.7,2.8-1.5,3.9-2.3c1.2-0.8,2-1.7,2.6-2.4C128.9,43.5,128.9,43.5,128.9,43.4",
        "M114.4,12c0.7,0.8,1.6,1.3,2.8,1.7h0.1c0.3,0.1,19.1,5,24,6.4c2.2,0.6,3.9,1,4.7,1.3c0.1,0,0.1,0,0.1-0.1 c0,0,0-0.1-0.1-0.1c-3.1-1.3-22.4-8.7-29.7-11.5l-3.1-1.2c-0.1,0-0.2,0-0.2,0v0.1c0,0.3,0.2,1.6,0.8,2.6 C114,11.5,114.2,11.7,114.4,12",
        "M115.2,4.6c0.4,0.5,0.7,0.8,1.4,1.2c0.2,0.1,0.5,0.3,0.7,0.4l1.7,0.9c1,0.5,15.5,7.2,17.6,8.3 c2.5,1.2,5,2.4,6.1,3c0.1,0,0.2,0,0.1-0.1c-2.7-1.7-13.1-8.2-20.4-12.8l-5.3-3.2l-1-0.6l-1.8-1.1c-0.1,0-0.1,0-0.2,0 S114,0.7,114,0.7c0,0.2,0,1.6,0.4,2.6C114.7,3.7,114.9,4.2,115.2,4.6",
        "M128.3,46.7C128.3,46.7,128.2,46.7,128.3,46.7c-2.5,2.4-6,3.7-7.2,4.1c-0.1,0-0.1,0.1-0.1,0.1 c0,0.1,0,0.1,0.1,0.2c0.2,0.1,1.6,0.9,4.3-0.5c1.5-0.8,2.3-2,3-3.7C128.4,46.7,128.3,46.7,128.3,46.7",
        "M145.5,26.8c-1.2,0.3-5.8,1.5-9.9,2.6c-3.5,0.9-7.4,2-7.4,2c-0.4,0.1-0.3,0.3-0.2,0.3c0.1,0.2,0.3,0.5,0.6,1 c0.6,1.1,1.5,0.9,2.2,0.7c0.1,0,14.1-5.9,14.8-6.3c0.1-0.1,0-0.1,0-0.1C145.6,26.8,145.5,26.8,145.5,26.8",
        "M139.4,36.6L139.4,36.6c-1.9,1.6-4.8,4-7.7,6.5c-0.3,0.2-0.4,0.6-0.5,1.1c-0.2,0.8-0.6,1.9-0.6,1.9 c-0.1,0.2,0,0.3,0.3,0.1c2.2-2.4,7.2-7.9,8.6-9.5C139.5,36.6,139.4,36.6,139.4,36.6",
        "M148.2,23.1c-2.5-0.5-32.7-5.8-32.8-5.8c-0.1,0-0.1,0-0.2,0.1c0,0.1,0,0.1,0,0.2c0.5,1.6,1.7,3.1,3.7,3.8 c0.2,0.1,0.4,0.1,0.7,0.1c0,0,25.7,1.7,28.5,1.9c0.1,0,0.1,0,0.1-0.1S148.3,23.1,148.2,23.1",
        "M147,24.8c-0.9,0-2.8,0-5.1,0c-2.7,0-5.9,0-9,0c-4.1,0-10.7,0-10.7,0s-0.1,0-0.1,0.1V25 c0.1,0.3,0.5,1,0.9,1.4c0.8,0.9,1.7,1.3,2.7,1.4c0.1,0,0.2,0,0.3,0s0.2,0,0.3,0c0.1,0,19.6-2.8,20.7-2.9C147,25,147.1,25,147,24.8 C147.1,24.9,147,24.8,147,24.8",
        "M144,29.6c-1.3,0.8-4.8,3-7.8,4.8c-1.7,1-3.8,2.2-4.9,2.9c-0.1,0.1-0.2,0.1-0.2,0.4c0,0,0.1,0.3,0.1,0.7 c0.1,1.6,0.8,1.4,1.8,0.7l0.1-0.1c3.4-2.8,9.6-8,11-9.2C144,29.6,144,29.6,144,29.6",
        "M87.5,12c-6.7,0-13,4.9-13.3,14.6c-0.2,8.7,4.3,14.9,12,14.9c6.3,0,8.6-4.4,8.6-4.4c0.4,3,2,3.9,5.1,3.9V12 H87.5L87.5,12z M94.5,29c0,4-2.3,7.8-7.3,7.8c-4.4,0-7.6-3-7.4-10.2c0.2-6.9,3.5-10,7.9-10c0.3,0,0.7,0,1,0l0,0h5.8V29L94.5,29z",
        "M44.8,12v20c0,2.9-2.4,4.4-5.6,4.4c-3.4,0-5.5-1.5-5.5-4.4V17c0-4.3-2.7-5-5-5v21.2c0,5.4,4.8,8,10.5,8 s10.8-2.6,10.8-8V17.7C49.9,13.5,48.3,12,44.8,12",
        "M16.7,24.9l-6.2-1.7c-1.7-0.5-3.2-1.2-3.2-3.3s1.3-3.2,4-3.2h5.5c2.4,0,5.3-0.8,5.3-4.8H11.8 c-6.4,0-10,3.2-10,7.8c0,4.3,2.7,6.7,7.6,8l5.4,1.4c2.2,0.6,3,2,3,3.4c0,2.2-1.4,3.5-4.7,3.5L2.7,36.2v4.7h10.5 c6.4,0,10-3.4,10-7.9S21.4,26.2,16.7,24.9",
        "M67.2,12c-6.2,0-10.5,3.6-10.5,11v17.9h5v-18c0-3.8,2.1-6.1,6-6.1h1.5c4.4,0,5.1-2.3,5.1-4.8L67.2,12L67.2,12 z",
      ]
      for(const trazo of trazos)g.fill(new Path2D(trazo))
    }
    const mapa=new T.CanvasTexture(c);mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map:mapa,alphaTest:.39})
  }
  return clave
}

function logoDunkinP57Calle100(T,mats){
  const clave='DunkinEpsonP57Calle100'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=896;c.height=240
    const g=c.getContext('2d')
    g.fillStyle='#39332e';g.fillRect(0,0,896,240)
    g.font='900 148px "Arial Rounded MT Bold", "Arial Black", sans-serif'
    g.textAlign='center';g.textBaseline='middle'
    g.fillStyle='#f17720';g.fillText('DUNKIN',409,124,691)
    g.fillStyle='#d73578';g.fillText('’',787,124,84)
    const mapa=new T.CanvasTexture(c);mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map:mapa})
  }
  return clave
}

function logoEpsonP56Calle100(T,mats){
  const clave='EpsonExperienciaP56Calle100'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=896;c.height=192
    const g=c.getContext('2d')
    g.fillStyle='#242c32';g.fillRect(0,0,896,192)
    g.font='900 132px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle'
    g.fillStyle='#f2f1e9';g.fillText('EPSON',448,98,792)
    const mapa=new T.CanvasTexture(c);mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map:mapa})
  }
  return clave
}

function letrasDianéticaP55(T,mats){
  const nombre='CentroDianeticaP55Calle100'
  if(!mats||typeof document==='undefined')return null
  if(!mats[nombre]){
    const lienzo=document.createElement('canvas')
    lienzo.width=1536;lienzo.height=96
    const g=lienzo.getContext('2d')
    g.font='bold 58px Georgia, serif';g.textAlign='center';g.textBaseline='middle'
    g.fillStyle='#282b27'
    g.fillText('CENTRO DE DIANÉTICA Y SCIENTOLOGY',770,53,1470)
    g.fillStyle='#e5e0cb'
    g.fillText('CENTRO DE DIANÉTICA Y SCIENTOLOGY',768,49,1470)
    const mapa=new T.CanvasTexture(lienzo)
    mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=8
    mats[nombre]=new T.MeshBasicMaterial({map:mapa,alphaTest:.34})
  }
  return nombre
}

function identificaciónP53Calle100(T,mats,hotel){
  const clave=hotel?'BogotaPlazaHotelP53Calle100':'ConsorcioFinancieroP53Calle100'
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=hotel?560:144;c.height=hotel?920:1372
  const g=c.getContext('2d')
  const mapa=new T.CanvasTexture(c)
  mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=8
  if(hotel){
    g.fillStyle='#262a2a';g.fillRect(0,0,c.width,c.height)
    g.fillStyle='#efeee7';g.font='500 81px Georgia, serif';g.textAlign='center';g.textBaseline='middle'
    g.fillText('BOGOTÁ PLAZA',280,515,515);g.fillText('HOTEL',280,609,420)
    if(typeof Image==='function'){
      const imagen=new Image()
      imagen.onload=()=>{
        const sello=document.createElement('canvas')
        sello.width=512;sello.height=289
        const capa=sello.getContext('2d')
        capa.drawImage(imagen,0,0,512,289)
        capa.globalCompositeOperation='source-in'
        capa.fillStyle='#f0eee8';capa.fillRect(0,0,512,289)
        g.fillStyle='#262a2a';g.fillRect(0,0,c.width,c.height)
        g.drawImage(sello,24,254)
        mapa.needsUpdate=true
      }
      // Composición oficial del hotel. La cara exterior es monocroma.
      imagen.src='data:image/png;base64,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'
    }
  }else{
    g.textAlign='center';g.textBaseline='middle';g.font='650 93px Arial, sans-serif'
    const texto='CONSORCIO FINANCIERO'
    for(const [i,l] of [...texto].entries()){
      const y=51+i*67
      g.fillStyle='#805139';g.fillText(l,75,y+3,106)
      g.fillStyle='#b57e63';g.fillText(l,72,y,106)
    }
  }
  mats[clave]=new T.MeshBasicMaterial({map:mapa,transparent:!hotel})
  return clave
}

function ópticaMéndezP54Calle100(T,mats){
  const clave='OpticaDrMendezP54Calle100'
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=672;c.height=216
  const g=c.getContext('2d')
  const mapa=new T.CanvasTexture(c)
  mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=8
  g.fillStyle='#e9e7de';g.fillRect(0,0,672,216)
  g.fillStyle='#354e62';g.textAlign='center';g.textBaseline='middle'
  g.font='650 68px Arial, sans-serif';g.fillText('Óptica Dr. Méndez',336,109,626)
  if(typeof Image==='function'){
    const imagen=new Image()
    imagen.onload=()=>{
      g.fillStyle='#e9e7de';g.fillRect(0,0,672,216)
      g.drawImage(imagen,20,7,632,202)
      mapa.needsUpdate=true
    }
    // Cabecera gráfica oficial, optimizada para mantenerla disponible sin red.
    const png=[
      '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'
    ].join('')
    imagen.src='data:image/png;base64,'+png
  }
  mats[clave]=new T.MeshBasicMaterial({map:mapa})
  return clave
}

function drogueríaColsubsidioP59Calle100(T,mats){
  const clave='DrogueríaColsubsidioP59Calle100'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=1024;c.height=246
    const g=c.getContext('2d'),map=new T.CanvasTexture(c)
    const fondo=()=>{g.fillStyle='#57366e';g.fillRect(0,0,1024,246)}
    fondo()
    g.fillStyle='#eee8e0';g.font='bold 124px Arial, sans-serif';g.textBaseline='middle'
    g.fillText('Droguerías Colsubsidio',92,123,840)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=12
    if(typeof Image==='function'){
      const imagen=new Image()
      imagen.onload=()=>{fondo();g.drawImage(imagen,69,16,886,217);map.needsUpdate=true}
      // Lockup del informe de Droguerías Colsubsidio, aplicado a la marquesina morada.
      imagen.src='data:image/png;base64,'+[
        'iVBORw0KGgoAAAANSUhEUgAAAiIAAACGCAMAAADXeBHJAAAAM1BMVEUAAADw6t7w6t7w6t7w6t7w6t7w6t7w6t7w6t7wwCrwwCrw',
        'wCrwwCrwwCrwwCrwwCrwwConu5h4AAAAEXRSTlMAHz9ff5+/3/8fP19/n7/f/5fgKvkAABTLSURBVHja7V3rmqusDpZznx7suv+r',
        '3YKKEBIItjPftJv8Wmu0iPCac8I0DRo0aNCgQYMGDRo0aNCgQYMGDRo0aNCgQf8vpKwWYxUG0aTdxemxDIMoEgtCLherxkoMwkkG',
        'hAyMDCIRYlaEXC5GjtUYhCHkEskMlXVQiRB7IOTizFiQQUBRVe6SkvsQdeR6u5JX1kvX69jddxm7HwWR2/3+CDQ/CJrneOk+9vd1',
        'HmIAQv68TXOfn/+Y9Hw+bmOL32bKbCxE/2mLZpEctwcbIQtGHkPWvBchzvxtFrLImNvt0YOQwUReJGVzGfO3WcjCQObHoogMhPxH',
        'xu7CQv6418yLmLkDIgMhb9BUP0lNvd69EvJ88CEyEPJWiPz9GO+qpnZAZCDkrYLm70dmNi31yRU0Q8q8SV39mPDudTN1uRAZCHkX',
        'ec/qH3eFJFKGD5GBkPepI8p+AECmwxfC00UGQt6qj4hPQoiHyDx8qoMIPYQLkYGQ/zfKPO4MiAApIwkSOPsUUmmtVMZchZRq+auW',
        'KMv1g/mry48khydvo5W3Lxd08eyX1Ai5TZyc2fK2yw3L5fyFwh8VtUT0Y3gr0Hs/X1NlQgQiJI8xRD+Qs0bLQg2Tyq5GnrNx7kLF',
        'QJYrNDepjE1HNaqh2kmdhMWy2/f04eUpSoTnplRMtHJx3/00AIfOLN5xvJdQOr6QNWERsmdJ5IXyjLQGxEW+Yra5Yl1ShmXRAE1V',
        'ugtNMOag0ovrNQnTaVIfo0Lwt20wvjy6/MHmcRDZc5yIHgk0iUfmjnGJIBGZmq0Msl2Db7QMna+gaj/mUqnHUsY15/WKlAkQaUR6',
        'oS1DcJFkQ5MdNDkY4D6t75N5DPBBCVe1wucSppA/+iLho2UXRKipWU3e5EEoyw1UFYgst5PPweWacX0rdgIhASLPHmu3AZEMJEID',
        'hiGRpbZxv11lTOSVpXE0M4PXuiDiJISio2cmoeM0XpoQluBoiEjtmJ9e4xMh7z+FkCBonj3+kCZE0k9LwXk7Cu9CN7hTUUigaj+A',
        'X2MhaDogImpbl3J1uDQYsGhBQyOeYgyq+oOT+bAlGuquM8RjxoDI8TaSca9ibAOm5jDmkbOqkxBpTu3YC9OeiJ4IiGjLXlXmTpyq',
        'KL+X/KKqrs6IT1WytmabnXSszWMgBIZGGSNnvz0NEcbUIkYYEFFw6tu+C8f9mvApv4mP3FAmQkIE97rzILK9ubCszZs0a8MTWSNN',
        'F0LCt3oOIrpj73T7TglXUHdAPuNujIn1Q8QXQ8wrPbZ/LSigLBoiLsOEyCY/DIt7Kh5LODit0H0ICYA4BZFCnjlPiIbB2zWPcpSL',
        'QHMIe0pkztjSOmct+NFbMlKCY/3RFbljQmRbNc26jSs0IucsMbUskDGWtDymkxCBb+s9U0rlzq3ICxn6kZooXWRKPYDW6PAUh0Ox',
        'nNlmwGTevTMICeV2Sbjler3REKFiu1yIrJ+H4sgZvtCwhJiJ+ReEAHJnIQILGo5fWGTv2msjJ4qLHMvgDl5RvI7CzZlUk90v9HtG',
        'bklB1fOZ8ApU0NDR/3wZ1O6+LhXy8MkLYzBbzjuJhfKuc43ByJngmy759rZHkDelXvzyS17Yi+qDSPxYwaeqaG+a3XydBnPCainW',
        'D9wKmotsI7rclwz45cEZdPEJZOOc8Z3dcO8H7l2t5IegEFlDBRgbEaJkEmYPOggfdCr0FRuDErLY73XzDGAhomYNLyx4DZ+d4CIZ',
        'DKAzKvfwrz8Rpd4Zpyfkuvu0d3WZeiEd8llbDkSWcWyvkLnd+yBSyyCiIOK9g7iRChUHsAqyFmAoixtLfg6datSHdwIitua6yn8T',
        'rzYruisxGixOq/HRNKILJeN0R+7mew9EqjlmNEQgP9jXFHzW0LutSY0Mi0LYUvmX1UU9ENQPkWwzG4EbiyspCMOvhfGwBceDnhqW',
        'fb6SBODdIY8OiNSzECsQKT5vFCJ1H2Hx0cHrhZxp7cELENGN5xhsQHtpBY37IDLh2m0hT19IAggOs/l250KkkadagwjQPFGIwI9e',
        'XhobDpRWBSDikIWxb4KIbQTYNbYUtvE+TYiIkFOlYn6QRccrbTe3WMriNEI6INLKZK5CZMJ0qxwidqqhCtlwUTANW9HUqDSVUxBx',
        'UOvd0sb2f6BcxrZ84DWI+ES5xSpaPWBbmhZhI2P+RneGldzmLdpCQQSE8Zq57nWIGGR9coiYKkSwyJMGyohoQiRb1fNcROSrn9Oy',
        'kwblVrYhZ2oQwRKEHMGVCM+1052pidfHvz6INKsh6hDRSGYX6eRBAKCaiUMWzMD8HET6QoX2ZYhwvJKaEcnsShWJWYi0uprnrrbr',
        'ZeoQweCgLB8isvnEd0FEtSGiLr8JkVa+SKnb0P5+vuPsyFNlQoRRUVWHiOyFCNC62hC5CFnVbT4VIqongt6OdzN9Z0nwvwaRR1ft',
        '/38Pkba6qi9vgYj8DYjovtCXBtnvtp36x8x1Z0Fk5lRlvlnQiF6IOIHqxG81eu3vQ4QbytS1GpFaXKKZY1Zxne0Qec6shpm/r4sU',
        'RrOhoq/nXWfiP4aIQpMbduu37sBTBs+BaCad3XI1tOld5VZ2NyyaltF7xqKBIVXVcMCby4sQQQWNNTT5a6hfhAkRkJ0X6qXkWpVo',
        'mq64UH3jXLc+ApIQH9f7vypE2LX/dYjYluusgIiqhfiwHe8O47F0Edt0nXF9UmcgoiqBTsp1BlxuGCupqSNXWPkwtyDC7g5RhQhg',
        '8RMDItI1mKMsPyNNp4sggWUcIro2C8QBz84VPmHRgDxLXRmwsuul1VyDdZHIXOUiz54+ZlWI6Es/ROosoUgOkY30giIPiYCIqXCe',
        'HSKm5YB5E0TqtYBciJTfTsU9Uqa6V3WR59zRYaYa6UX5XB0i4LVKXcWVKYaF73lvgYyVxEaIADDKShoDlunCZSNnIGJrX0kFIrI+',
        'Ng0RpBiiBpH7497Rg6gCEfBx78vTgIiqIh8mmxgqvblMAG9AJN0J+PVtMxeuzbYNrEp/GSJwhUghJExp2FYzjWoIqUHkeutqUkVC',
        'pCi53PegAREYakjL7ooyVzSTo5FALXAvXfIcOPMj68w1dGk/Jtin1yEiKqzZwGfLmq5uKFUVAcN8vc3sgrsTEBGlC8ehrmWE9+nS',
        'Mah8RxufM+3QYgROgQ7CLTQSOff9a0rnk9n6fkC+qApjs3RSnbBoaroITKnSauNa67LCdDMWRNCQ7jxNj/kJaJ6Z7jJ6ykYHMojJ',
        'deRpNCCClNGskXdb8Qbxy/EOiBTiyVn8Mb7SySCJ1AG8h8sqfhXZS52ACLRoRCUMswhUna1q3sXHMnQRvOnQHE6NyCn84fYaRGg6',
        'drMJEbbUcIYVwroQrLmrytMpHFW+CErCcqv0rV73iyTSQ2FTtvmi+lZPa46IBBnmhIaNt4J4BBF028ljY6XppyCiJzZEJsNMzLCy',
        'kvjchkhX6HabKFqDWWrFyWudifRCfcw3r/L5iXgFqCvFj13YuSpkPeEXwbnIBpF7cZDZT3ERKzogIphjqqo93IaI7Gk4YbqUHvcS',
        'RMoo3rLpdN8bbhW0bsd3AURuj+KIs/6eu8xlpuxWXDyyBkUqUgwujjSlsvWwEdslncxrEJm6EtwULzJMO1dRi4biMPP9+gMQcaoP',
        'IpxR0V+WvjKvvWWboE+pPUeuEgcjaQ+lcxDpSl/SLBZa8/UhGJl964gr1mBkUUq6dFaOUMgXhgOR9kZQCZkhGBqUAxcCpGKq1b90',
        'aKzROSJ1G72iR13F3AbC9DK4Jkaq+SIlRrxfZH7cyr5m3rs69xytKhkNlyotp0ifcLUZHHZCmJDHv0LdydGW1tDfEp0hag31EYqG',
        '5M/9q+cgUuuG5KBd7mhrh5tRVHrP5tvt6TPMCj4S2uE9OxxorbTwsnSQBxGfZOd4m7B7vslFqAXx8c6mHoOSLrVUhv4wYHfhkxCh',
        'GwIu/BOGIUTtVapMl8bIwkXCKWcFH9nSm/kutDpEfG1QNWuslptNJNk59HCO5aOjTnXR9dAx4k1dcS0rB9chnt49+ac7jEeFMNAq',
        'mvXliXI1Sc2Kc5wJwMgWowmtzZ5YBvx8e1XQeFUALT6Wxh5UP5XWN6vOnA5BvxBUKhp+QKVq5eCAp3ingthnmrQeFwX7yffD5w4i',
        'W5G+LbpV2XoAIOav744HHALSZSf7Sl2uGPO8G8BH9jBegZFYJMHlI8L4SRRkjCZrBddDBMSaatd8gFc/Q9DWj0pVqe5ARSRQvYT4',
        'QIkJD3H5NocUP7/36Mv4NNHm3ER6dsLUe4dIXj8H4MJj7Do1bMXcPivDPw8p94/ESK/XR1L0HDW9/eGanyRRLTtMRAL42qHJUk/B',
        'Oddw4RdOHCLevrr73U1FcowkyQC+ddUTK/v+WxjpyK46uHEpzeU0iKePpPkiGUbSzgDPT8FIYR86R3WhHCjg6iMpRLIWeFnziPlD',
        'TsBju5nsYCJNjMxY1lmwfdH+Ih8ia7j9391ACB8jeWKix8iM9oB/fhNGnBoI4Ogj8w4R2Pp9fqItaO7Xb8FI1cEo9l5RbDPmtB3T',
        '+0vhD/pjzCscOvgO62rVRwBEDv9IcdjIh/CRZjcOV+lv7Y+5W10J1nB2Q63pl+fEllh/zOdoQRknZr/NJLqG3Dv08VVnLTLgn5td',
        'Ux428ik6q7Y1kNQOYwERw7Yz0hZpkT1gpktRcRS43MmewW1jnke04D3C9DFjRRKrD+05l00154+1fXlhzvJnrZiXfcWCllSsqG6u',
        'OfR82gMi51u9Ez40pI7G8xGfIFC25p0/5vR3XNxUu6/gMab6N26bEcg2RNj2t6tYYxhE3uLrvd4faPfmx5rh/EBS0T5GHV+rbdwR',
        '9GvoFkTqh6vuoO2r6sUh8pe5yDT5RHcEImviKnZMwOfwkdVkaB053kIIJfvfCBH2j2u6yA4R+WZdZIPJkzgwAj1s5IP4SNd25SkA',
        '+jgJpSpFfhUi61khuORLuMiKEavFz0IkYAQ/+Oyz+AiX3Zik7tEHU8V+kE49je93ITLRfpEUIoth1mNKcyDyII43I87G+0aMKMyE',
        '8SZwquBKpfypY+qIxwsEIr7HlPaFefvROaucSzxz+38TiAjMWye2kaIXDAwV7gg/PMAq4iPkBO5LJ3XSz1pIFOr4xO+TNTGXBBi5',
        '2qRHbu+y50grQiCyJ7PuSXFi6/ot4yjWbMls0aLxQ2/eOpGyDJsn/UpfZpwkDoV2d558/7MDIsIXUi/3HUnesS2es/okSNB68CcJ',
        'ke/DyK6rQjdIcmwlyBFVuKDJy7Q9EGT+g22YYCbtl9JcZCMxL96qgGx/MRDXAbXucJ3ZPPc19we6k6drokec0RD5nPwRrh7YTCIx',
        'SN1bCRFY82IEhMi2fy6BCB5hNGVNn84sGtBh6wK9qxdFuHtO5kEgPUaqB8J/Fx/ZF5VePEuUAAKIQMtZTwRELAmRzTOmkM4HK0T2',
        'gyJxI73kIg4t63yLPlKFyHdhRLb86JYqE80hUqTHihMQCdcQdpQLGiqgDSGClki6N2GkDpHn/Bm5AT2qCLlyxxebJjn6Xc8hso/j',
        '/SoWKBxcQbPxnl050kFJ3k6/TiBCpdcBiCRQS9Mzz+kjV4iROkT+Pb+Ij+xbSyxc7H3nWxGpI1HaEBDxcFislO0QZw5ErE4PH17u',
        'TX7l7R01AYhEJhIOLk70XQCRKPlMaI9jOO5APkYaEPkmWdOAiMrNmFhju9yPc5HVws16gdcgshsZcd/1fikbaR8+PQZ9G/Yo4s0h',
        'EpnI3rt+h/dJswbImiZE/n2NrGkIGgMluI7fIgqR0NNK5i7UGkSKFsEmCpp0pNSisWBKEQs5RGLdmYSK+Vnna4aRMqXoa23ffWtU',
        'Vc6YQn21tLrq9v54bYgk26X3HRXISAlESv1aoX4RWciVyOimN2Dkeb/j3dG+zxdft2hEKb/3rZxczeg1PHXVFFGbhTnkJzytvz4g',
        'kgACsDoUIokxv6P4fKZAghEvaFoQ+RJ9RFT9IqK8qAiITGVfwj6IHCaxLhtyFxBxUwMiqshrky8FHgFGWBD5Ej5S9a4iyWESFzSl',
        'z1MzIKJLiJSNmz1GDojo0xDZv4YXIJJghAWR7+Aj1RiNKJVZTULEx8xcGss5I2iineIyh9ph9CKCxlYgkgoa+6qgSTHStGi+h48Q',
        'kV5hfC5ANAuO26N8wdh22n98sVpz2yO1r2XRFwsIPJH3gU7U1SL3UOPqaqGcqsuL6mqGESZEvoKPKIeUUPiv2PssDFxWyuj1PGTf',
        '2/2KzNUVcymN3ohLndwrd7ZzaA+JeIFGb5RKsmH02veUNK8YAUc5fzcfOYL4zugt68zYvdVZ3s0v+p9sdJ3Z2DEolt7sMl+mu3l0',
        'tlOpd9UGqzYG7T0WxdFRSAOIXBJldp2SPCI2KpclOs84ifeZF9dr9bM+uVzkKzAi087pxuikQ3IUJ2ub9+jt9jtpEtf8dsiHd3bJ',
        '2I/OiMPprRPlIjSBTXsGJ0/0XEXHkRTkIhejj+k6q3XaCG4Zd/9B1mcWTP3ltMWAkfnOhsiXYaSIwydmSq5Apkbuwm1M0YJ7gRHV',
        'WvfgTmUYb2/oCkZyR/scupjMHN54k03Q1ToB9tNtfs6VlKJv1EeI8Hpov4zVbdlMVvgt12hgn2okaahI76L9aPwEgAQidJPbHCJo',
        'HoN5S+uM+4NMb/5WXzxRjZcpkkVqYhpgN/hhp7oPIkZiP0mzU4I2Qtb9WKWzudsfa79zu3dB5Cts30pNL3XO2rFTRgiNd8vKvfJH',
        '8HU3epEjyPUFyTo7JiFLROtk3FwpNT/YoKkLIl9h+4Kux2lngMyPlRTXHBF8ATtr73clHboXC0QawEWsQro8SnSkxKbJ05YX/TP6',
        'TeWkQADa9jRv7tRanx2S5jtSA+TW3TQ0WJW5R2wtEQb9WNfGvAvptYRlrXdwLj0JLZRGLDeZzURddNBQ66B0KJQJv1r7tcr0cbH/',
        'a/yz2BqpHn0gl2H3XrC+Y6yzIflkvRAdOet/L9lQb+Mj93s4y+iO0v73cMLR/VsKsPY6YKzbtG9gVDbNDbcfCSIS+332J1Fep/4E',
        '/yzyKiqRjyviReQ+P3UxDRo0aNCgQYMGDRo0aNCgQYMGDRo0aNCgQYMGDRo0aNCgL6D/AW7oKRs2XVihAAAAAElFTkSuQmCC',
      ].join('')
    }
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function placaDiecinueveAP59Calle100(T,mats,salida){
  const clave=salida?'SalidaVisitantesP59Calle100':'DirecciónEcotowerP59Calle100'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=960;c.height=192
    const g=c.getContext('2d')
    g.textAlign='center';g.textBaseline='middle'
    g.fillStyle=salida?'#e4c75d':'#c9c8c0'
    g.font=salida?'bold 131px Arial, sans-serif':'bold 160px Arial, sans-serif'
    g.fillText(salida?'SALIDA PRIVADO VISITANTES':'19A-30',480,96,880)
    const mapa=new T.CanvasTexture(c);mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=12
    mats[clave]=new T.MeshBasicMaterial({map:mapa,alphaTest:.36})
  }
  return clave
}

function logoTerraCienP60Calle100(T,mats){
  const clave='NHRoyalTerra100P60Calle100'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=768;c.height=407
    const g=c.getContext('2d'),map=new T.CanvasTexture(c)
    const pie=()=>{
      g.textAlign='center';g.textBaseline='middle';g.fillStyle='#e5e0d5'
      g.font='500 61px Arial, sans-serif';g.fillText('ROYAL TERRA 100',384,351,710)
    }
    g.fillStyle='#9a243a';g.beginPath();g.arc(384,105,65,0,Math.PI*2);g.fill()
    g.fillStyle='#e8e2d9';g.textAlign='center';g.textBaseline='middle'
    g.font='500 75px Arial, sans-serif';g.fillText('nh COLLECTION',384,252,711)
    pie()
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=12
    if(typeof Image==='function'){
      const imagen=new Image()
      imagen.onload=()=>{g.clearRect(0,0,768,407);g.drawImage(imagen,26,36,716,240);pie();map.needsUpdate=true}
      // Emblema y wordmark de NH Hotel Group - BU CE (2015), CC BY-SA 4.0.
      // Commons: File:Copyright_nh_hotel_group_Logo_NH-Collection.png, recortado y recoloreado.
      imagen.src='data:image/png;base64,'+[
        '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',
      ].join('')
    }
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.34})
  }
  return clave
}

function entradaTerraCienP60Calle100(b,n){
  const centro=[-594.31,1.21,-856.36],radio=.55
  const P=(lat,lon)=>[centro[0]+radio*Math.cos(lat)*Math.cos(lon),
    centro[1]+radio*Math.sin(lat),centro[2]+radio*Math.cos(lat)*Math.sin(lon)]
  const bandas=n===2?8:6,segmentos=n===2?16:12
  b.box('cement',0x777e77,centro[0],.382,centro[2],1.12,.28,.98,-.311)
  b.rod('steel',0x8e9792,[centro[0],.51,centro[2]],[centro[0],.89,centro[2]],.09,.083,9)
  for(let i=0;i<bandas;i++){
    const a=Math.PI*(i/bandas-.5),e=Math.PI*((i+1)/bandas-.5)
    for(let j=0;j<segmentos;j++){
      const u=2*Math.PI*j/segmentos,v=2*Math.PI*(j+1)/segmentos
      const p=[P(a,u),P(e,u),P(e,v),P(a,v)]
      const caras=i===0?[p[0],p[1],p[2]]:i===bandas-1?[p[0],p[2],p[3]]:p
      b.face('steel',caras,0xadb5af)
    }
  }
  const q=(x,y,z)=>[x,y,z-.323*(x+597)]
  for(const [a,e] of [[-602.43,-600.30],[-590.90,-588.47]]){
    b.box('cement',0x5e645f,...q((a+e)*.5,.49,-855.3),e-a,.52,.79,-.312)
    for(let u=a+.19;u<e-.10;u+=n===2?.23:.38){
      b.rod('solid',0x687b50,q(u,.68,-855.41),q(u+.036,1.10,-855.41),.24,.14,9)
      b.rod('solid',0x748455,q(u,.74,-855.19),q(u,1.06,-855.16),.21,.13,9)
    }
  }
  for(const [a,e] of [[-603.6,-597.4],[-596.7,-591.1],[-590.8,-584.3],[-582.5,-575.8]]){
    for(const [u,v,color] of [[-854.67,-854.16,0xa4a199],[-854.16,-852.82,0x9e8775],[-852.82,-852.38,0xb1aca0]]){
      b.face('paving',[q(a,.251,u),q(a,.251,v),q(e,.251,v),q(e,.251,u)],color,[0,0,0,v-u,e-a,v-u,e-a,0])
    }
  }
  for(const u of [-599.88,-598.47,-597.03,-592.00,-590.61,-586.84]){
    b.rod('steel',0x8b9088,q(u,.25,-852.62),q(u,.82,-852.62),.052,.046,8)
  }
  for(const u of [-578.61,-577.77,-576.93]){
    const aro=t=>q(u+.268*Math.cos(t),.27+.66*Math.sin(t),-853.30)
    for(let j=0;j<12;j++)
      b.rod('steel',0x85897e,aro(j*Math.PI/12),aro((j+1)*Math.PI/12),.028,.028,7)
  }
  b.box('solid',0x507366,...q(-591.98,1.27,-855.78),.41,2.11,.17,-.312)
  b.rod('solid',0xe1ded0,q(-569.95,.24,-852.69),q(-569.95,2.57,-852.69),.041,.036,8)
  const tapa=(x,z)=>{
    const c=q(x,.261,z)
    const p=a=>q(x+.287*Math.cos(a),.261,z+.287*Math.sin(a))
    for(let j=0;j<14;j++)b.face('steel',[c,p(2*Math.PI*(j+1)/14),p(2*Math.PI*j/14)],0x696d64)
  }
  tapa(-594.12,-853.50)
  tapa(-581.23,-853.71)
}

function torresP52Calle100(b,[id,pisos,,huella],n,altura,T,mats){
  const ring=id===265130075?huella.flatMap(([x,z],i)=>{
    if(x!==-372.2||z!==-928)return [[x,z]]
    const a=huella[(i+huella.length-1)%huella.length],e=huella[(i+1)%huella.length]
    return [[x+(a[0]-x)*.12,z+(a[1]-z)*.12],[x+(e[0]-x)*.08,z+(e[1]-z)*.08]]
  }):huella
  if(id===1482072160){
    const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
    for(let i=0;i<ring.length;i++){
      const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],L=Math.hypot(X-x,Z-z)
      if(L<.12)continue
      const p=(a,y,d=0)=>[x+(a*(X-x)+d*(Z-z))/L,y,z+(a*(Z-z)-d*(X-x))/L]
      b.face('solid',[p(0,-.22),p(0,3.37),p(L,3.37),p(L,-.22)],0xcac1a9)
      if(x-X>5)for(let a=.83;a<L-1.1;a+=.32){
        const y=1.17+.25*Math.sin(a*2.4)
        b.rod('solid',Math.floor(a*.7)%3===0?0x7d7b70:0x4b4b45,p(a,y,.016),p(a+.27,y+.18*Math.cos(a*4.8),.018),.048,.031,7)
      }
    }
    for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
      const v=tri.map(i=>[ring[i][0],3.37,ring[i][1]]),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0x939189)
    }
    return
  }
  const oficina=id===292909063,iglesia=id===1760127597,torreAzul=id===698318066,consorcio=id===265130075
  const terrazas=id===558997761,institucional=id===926308632,torreSur=id===2074392169
  const torreGris=id===737731365,torreAzulP57=id===46843535,oficinaSurP57=id===163994095,ecotower=id===1259934904
  const hotelTerra=id===574770052,droguería=id===465699662,cremaOeste=id===164821267
  const residencialNorte=hotelTerra||droguería
  const curvasOeste=id===1946912429||id===2081973179
  const ladrillo=!oficina&&!iglesia&&!torreAzul&&!terrazas&&!institucional&&!torreGris&&!torreAzulP57&&!oficinaSurP57&&!ecotower&&!cremaOeste
  const puntual=id===875741874
  const tono=curvasOeste?0xa47860:cremaOeste?0xded9c9:hotelTerra?0xa87055:residencialNorte?0xb07c60:ecotower?0x454d4c:torreGris?0xc3c5bf:torreAzulP57?0x67727a:oficinaSurP57?0x989f98:consorcio?0x8c5f4d:torreSur?0xaa7055:institucional?0xe5e4db:ladrillo?0xae785e:iglesia?0xc5c5bb:torreAzul?0x435967:terrazas?0xdfded6:0xb6ad95
  const paso=3.16,forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const [cx,cz]=ring.reduce(([x,z],p)=>[x+p[0]/ring.length,z+p[1]/ring.length],[0,0])
  const base=altura(cx,cz),Q=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.08)),z]
  const tramos=consorcio?[[1,0,7],[.87,7,8],[.72,8,9]]:
    torreGris?[[1,0,pisos],[.28,pisos,pisos+1]]:torreSur?[[1,0,12],[.86,12,13],[.61,13,14]]:iglesia?[[1,0,7],[.85,7,8]]:torreAzul?[[1,0,pisos]]:oficinaSurP57?[[1,0,6],[.79,6,7]]:torreAzulP57?[[1,0,10],[.88,10,11]]:curvasOeste?[[1,0,pisos-1],[.90,pisos-1,pisos]]:hotelTerra?[[1,0,2],[.90,2,10]]:residencialNorte?[[1,0,pisos]]:cremaOeste?[[1,0,5],[.87,5,6]]:ecotower?[[1,0,pisos],[.91,pisos,pisos+1]]:terrazas?[[1,0,3],[.91,3,4],[.81,4,5],[.72,5,6]]:id===875741874?[[1,0,5],[.80,5,6]]:ladrillo?[[1,0,7],[.82,7,9],[.68,9,10]]:[[1,0,pisos]]
  for(const [k,k0,k1] of tramos){
    const anillo=ring.map(([x,z])=>[cx+(x-cx)*k,cz+(z-cz)*k])
    const r=curvasOeste&&k0?anillo.flatMap(([x,z],i)=>{
      const A=anillo[(i+anillo.length-1)%anillo.length],E=anillo[(i+1)%anillo.length]
      const a=[x+(A[0]-x)*.23,z+(A[1]-z)*.23],e=[x+(E[0]-x)*.23,z+(E[1]-z)*.23]
      return [0,.5,1].map(t=>[(1-t)**2*a[0]+2*t*(1-t)*x+t*t*e[0],(1-t)**2*a[1]+2*t*(1-t)*z+t*t*e[1]])
    }):anillo
    const H=k1*paso+.22
    for(let i=0;i<r.length;i++){
      const [x,z]=r[i],[X,Z]=r[(i+giro+r.length)%r.length],L=Math.hypot(X-x,Z-z)
      if(L<.08)continue
      const p=(a,y,d=0)=>Q(x+(a*(X-x)+d*(Z-z))/L,y,z+(a*(Z-z)-d*(X-x))/L)
      const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
      const calle=x-X>7&&Math.max(z,Z)>-952
      if(consorcio&&calle&&!k0){
        f('solid',tono,0,L,3.22,H)
        f('solid',tono,.04,L-.04,-.26,3.23,-.84)
        for(const u of [.012,.44,.94])f('solid',tono,L*u,L*(u+.046),-.10,3.24,.063)
        const losa=[p(.04,3.22,-.84),p(.04,3.22,.397),p(L-.04,3.22,.397),p(L-.04,3.22,-.84)]
        b.face('cement',losa,0xb3a48f);b.face('cement',losa.slice().reverse(),0xa29786)
      }else if(torreAzulP57&&!k0&&x-X>7&&z>-890){
        f('solid',tono,0,L,3.18,H)
        f('glass',0x476460,.19,L-.19,.30,3.20,-.48)
        for(const u of [.06,L*.46,L-.47])f('cement',0xcecfc5,u,u+.39,.21,3.28,.093)
        f('cement',0xc3c7bc,.06,L-.06,2.96,3.18,.386)
      }else if(droguería){
        f('solid',tono,0,L,-.30,6.35)
        f('solid',0xbab3a6,0,L,6.35,H)
      }else f('solid',tono,0,L,k0?k0*paso:-.30,H)
      if(ladrillo)for(let y=k0*paso+.21;y<(droguería?6.17:H-.18);y+=n===2?.234:.468)
        f('solid',0xb68b73,.021,L-.021,y,y+.010,.015)
      if(consorcio&&k0===0&&x<-352&&x>-354&&X<-356&&L<5.2&&(z+Z)*.50>-938){
        const m=identificaciónP53Calle100(T,mats,false),A=L*.26,E=L*.74
        if(m)b.face(m,[p(A,4.58,.193),p(A,18.48,.193),p(E,18.48,.193),p(E,4.58,.193)],0xffffff,[1,0,1,1,0,1,0,0])
      }
      if(torreGris&&k0===pisos){
        f('cement',0xa7aaa1,.06,L-.06,H-.21,H+.12,.094)
        if(L>2.3)for(let y=k0*paso+.84;y<k0*paso+2.26;y+=.20)
          f('steel',0x717b72,L*.23,L*.77,y,y+.07,.069)
        continue
      }
      if(L<2.3)continue
      if(oficina&&k0===0){
        f('glass',0x394e4c,L*.08,L*.92,.29,5.94,.048)
        for(let u=L*.10;u<L*.91;u+=1.41)
          f('steel',0x495550,u,u+.059,.28,5.99,.083)
        f('steel',0x45564e,L*.08,L*.92,2.95,3.04,.102)
        f('cement',0xc5b59b,.027,L-.032,.16,.53,.11)
        for(const u of [L*.036,L*.925])f('cement',0xc5b59b,u,u+L*.057,.19,5.92,.216)
        if(calle){
          const u=L*.31
          f('solid',tono,u-.40,u+.40,.18,6.18,.155)
          const p0=a=>p(u+.31*Math.cos(a),3.61+.31*Math.sin(a),.189)
          for(let j=0;j<22;j++)b.face('solid',[p(u,3.61,.189),p0(2*Math.PI*(j+1)/22),p0(2*Math.PI*j/22)],0x344960)
          f('solid',0xd8d8cc,u-.095,u+.096,3.52,3.68,.202)
        }
      }
      if(hotelTerra&&calle&&!k0&&x>-590&&X<-599&&L>11){
        f('solid',0x3f4037,.10,L-.10,.25,3.34,.177)
        f('glass',0x4c5f5d,.24,L-.22,.30,3.20,.218)
        for(let u=.33;u<L-.19;u+=1.62)
          f('steel',0x464c45,u,u+.075,.34,3.28,.256)
        f('solid',0x5f5f52,.09,L-.07,3.21,3.48,.75)
        const techo=[p(.10,3.21,.07),p(.10,3.21,.75),p(L-.09,3.21,.75),p(L-.09,3.21,.07)]
        b.face('cement',techo,0x68685e);b.face('cement',techo.slice().reverse(),0x68685e)
        f('solid',tono,L*.19,L*.82,3.50,6.18,.192)
        const m=logoTerraCienP60Calle100(T,mats)
        if(m)b.face(m,[p(L*.245,3.53,.231),p(L*.245,6.05,.231),p(L*.765,6.05,.231),p(L*.765,3.53,.231)],
          0xffffff,[1,0,1,1,0,1,0,0])
      }
      if(hotelTerra&&!k0&&x>-587&&X<-586&&Z>-865&&z>-865&&L>3.5&&L<7){
        f('solid',0x383b34,.18,L-.18,.20,2.87,.13)
        for(let u=.28;u<L-.21;u+=.19)f('steel',0x5f6057,u,u+.025,.25,2.79,.15)
        b.rod('steel',0x484d45,p(.15,H+.81,.09),p(L-.15,H+.81,.09),.036,.036,8)
        for(let u=.21;u<L-.17;u+=.21)f('steel',0x454a42,u,u+.026,H,H+.81,.104)
        for(const u of [L*.22,L*.74]){
          b.box('cement',0x666d65,...p(u,H+.19,-.28),.73,.37,.48,-.312)
          for(const du of [-.18,.16])
            b.rod('solid',0x6b8056,p(u+du,H+.36,-.28),p(u+du+.03,H+.71,-.30),.158,.102,8)
        }
      }
      if(droguería&&calle&&!k0){
        f('glass',0x4c5c56,.21,L-.21,.29,2.65,.059)
        f('solid',0x74695c,.08,L-.08,2.67,3.07,.139)
        for(let u=.23;u<L-.16;u+=1.65)
          f('steel',0x52554c,u,u+.061,.35,2.67,.091)
        if(id===465699662&&x>-569&&X<-575&&L>10){
          const a=L*.49,e=L*.94
          f('solid',0x373a34,a,e,.24,2.63,.097)
          for(let u=a+.14;u<e-.06;u+=.151)
            f('steel',0x666961,u,u+.024,.43,2.53,.110)
          f('solid',0x353630,a-.21,e+.23,2.56,3.29,.319)
          f('solid',0x948767,a-.24,e+.26,3.247,3.292,.329)
          const m=placaDiecinueveAP59Calle100(T,mats,true)
          if(m)b.face(m,[p(a-.17,2.62,.343),p(a-.17,3.23,.343),p(e+.19,3.23,.343),p(e+.19,2.62,.343)],
            0xffffff,[1,0,1,1,0,1,0,0])
          const m2=drogueríaColsubsidioP59Calle100(T,mats)
          if(m2)b.face(m2,[p(.23,2.24,.263),p(.23,3.18,.263),p(a-.28,3.18,.263),p(a-.28,2.24,.263)],
            0xffffff,[1,0,1,1,0,1,0,0])
        }
      }
      if(ecotower&&!k0&&x-X>30&&z>-885&&Z>-873){
        const a=L*.26,e=L*.43
        f('glass',0x455a54,.22,L-.22,.27,3.0,.085)
        f('solid',0xb66e3e,a-.12,e+.12,.21,3.11,.41)
        const m=logosEcotowerSuraP58(T,mats,true)
        if(m)b.face(m,[p(a,1.0,.431),p(a,2.33,.431),p(e,2.33,.431),p(e,1.0,.431)],0xffffff,[1,0,1,1,0,1,0,0])
        f('steel',0x414a44,e+.34,L*.96,2.88,3.08,.395)
        const A=L*.67,E=L*.88
        f('solid',0x494743,.10,L-.10,.26,1.63,.278)
        const m2=placaDiecinueveAP59Calle100(T,mats,false)
        if(m2)b.face(m2,[p(A,.93,.311),p(A,1.57,.311),p(E,1.57,.311),p(E,.93,.311)],
          0xffffff,[1,0,1,1,0,1,0,0])
        for(let escalón=0;escalón<3;escalón++){
          const d=1.21-escalón*.27,Y=.34+escalón*.14
          const huella=[p(A-.54,Y,d-.27),p(A-.54,Y,d),p(E+.49,Y,d),p(E+.49,Y,d-.27)]
          b.face('cement',huella.slice().reverse(),0x868987)
          f('cement',0x7c817d,A-.54,E+.49,Y-.14,Y,d)
        }
        for(const u of [A-.44,E+.38]){
          b.rod('steel',0x747b75,p(u,.34,1.19),p(u,1.19,1.19),.026,.023,8)
          b.rod('steel',0x747b75,p(u,.64,.44),p(u,1.48,.44),.026,.023,8)
          b.rod('steel',0x747b75,p(u,1.19,1.19),p(u,1.48,.44),.028,.026,8)
          b.box('cement',0x92948a,...p(u,.44,1.74),1.08,.38,.38,-.311)
          for(const d of [-.28,.0,.27])
            b.rod('solid',0x8c915b,p(u+d,.65,1.74),p(u+d+.03,.90,1.72),.165,.10,8)
        }
      }
      if(oficinaSurP57&&!k0&&x<-515&&X>-498&&X<-496&&z<-809){
        const a=L*.57,e=L*.96,d=.79
        f('solid',0x929b91,a,e,3.16,9.57,d)
        for(const y of [3.49,6.66]){
          f('glass',0x55786b,a+.08,e-.09,y,y+2.32,d+.044)
          for(let u=a+.72;u<e-.14;u+=1.19)
            f('steel',0x9ba29a,u,u+.037,y,y+2.32,d+.051)
        }
        for(const [u,signo] of [[a,-1],[e,1]]){
          const lateral=[p(u,3.18,0),p(u,9.57,0),p(u,9.57,d),p(u,3.18,d)]
          b.face('solid',signo>0?lateral:lateral.slice().reverse(),0x8b9589)
        }
        b.face('cement',[p(a,9.57,0),p(e,9.57,0),p(e,9.57,d),p(a,9.57,d)],0x9ba092)
      }
      if(oficinaSurP57&&k0===6&&x<-508&&X>-497&&X<-495&&X-x>12&&z<-806){
        const a=L*.21,e=L*.53,y=H-1.30
        const m=logosEcotowerSuraP58(T,mats,false)
        if(m)b.face(m,[p(a,y,.243),p(a,y+.96,.243),p(e,y+.96,.243),p(e,y,.243)],0xffffff,[1,0,1,1,0,1,0,0])
      }
      if(torreGris&&!k0&&x-X>19&&Math.abs(z+906)<1.1&&Math.abs(Z+897.7)<1.1){
        f('cement',0x969993,.08,L-.08,.03,.38,.176)
        for(const [a,e] of [[.20,3.42],[20.39,25.37]])
          for(let j=0;j<3;j++){
            const d=.44-j*.12,y=.22+j*.073
            const v=[p(a,y,d),p(a,y,.07),p(e,y,.07),p(e,y,d)]
            b.face('cement',v,0x989a92)
            f('cement',0x95968e,a,e,y-.073,y,d)
          }
        const a=3.78,e=8.08
        f('solid',0x555b57,a-.12,e+.12,.31,3.69,.095)
        f('glass',0x4a6261,a,e,.40,2.79,.138)
        for(const u of [a+.11,a+1.4,a+2.77,e-.12])
          f('steel',0x8d958b,u,u+.059,.41,2.85,.166)
        f('cement',0xc4c5bd,a-.18,e+.18,3.21,3.69,.197)
        const m=logoEpsonP56Calle100(T,mats)
        if(m)b.face(m,[p(a,2.87,.231),p(a,3.57,.231),p(e,3.57,.231),p(e,2.87,.231)],
          0xffffff,[1,0,1,1,0,1,0,0])
      }
      if(torreGris&&!k0&&x-X>19&&Math.abs(z+906)<1.1&&Math.abs(Z+897.7)<1.1){
        const a=15.70,e=20.37
        f('glass',0x65736a,a,e,.40,2.74,.122)
        for(const u of [a+.08,a+1.18,a+2.22,e-.092])
          f('steel',0xa09687,u,u+.055,.42,2.75,.161)
        f('solid',0x57544f,a-.15,e+.17,2.73,3.56,.137)
        const m=logoDunkinP57Calle100(T,mats)
        if(m)b.face(m,[p(a,2.79,.159),p(a,3.51,.159),p(e,3.51,.159),p(e,2.79,.159)],
          0xffffff,[1,0,1,1,0,1,0,0])
      }
      if(torreGris&&!k0&&x<-482&&z<-943&&Z-z>15){
        const a=L*.17,e=L*.76
        f('steel',0x737b75,a,e,3.43,H-.34,.093)
        for(let u=a+.13;u<e-.07;u+=n===2?.154:.258)
          f('steel',0x969c97,u,u+.044,3.54,H-.44,.168)
        for(let y=3.49;y<H-.38;y+=2.63)
          f('steel',0x929a90,a,e,y,y+.068,.185)
      }
      if(torreSur&&!k0&&X-x>10&&Math.min(z,Z)<-834){
        const a=L*.26,e=L*.77
        f('steel',0x5e675c,a,e,.19,2.91,.091)
        f('glass',0x536d62,a+.057,e-.052,.36,2.78,.123)
        for(let u=a+.31;u<e-.15;u+=1.38)
          f('steel',0x767d6f,u,u+.051,.36,2.79,.153)
        f('clay',tono,a-.06,e+.06,.18,.39,.177)
      }
      const accesoDianetica=iglesia&&!k0&&x-X>11&&Math.min(z,Z)>-918
      if(iglesia&&!k0&&X-x>11&&Math.max(z,Z)<-933){
        f('clay',0xad7658,.022,L-.026,5.04,H-.087,.061)
        f('cement',0x888981,.022,L-.026,.01,5.04,.061)
      }
      if(iglesia&&!k0&&Math.min(z,Z)>-925){
        f('solid',0x655146,.027,L-.032,-.18,.47,.113)
        for(const u of [L*.036,L*.938])
          f('solid',0x695347,u,u+L*.027,.45,3.13,.124)
        for(let u=.91;u<L-.17;u+=2.38)
          f('solid',0x96998f,u,u+.023,6.25,H-.07,.026)
      }
      if(accesoDianetica){
        const a=L*.09,e=L*.92
        f('glass',0x5a756f,L*.09,L*.92,.36,5.58,.076)
        for(let u=L*.11;u<L*.90;u+=1.23)
          f('steel',0x7d8279,u,u+.051,.45,5.55,.095)
        f('cement',0x889087,L*.024,L*.085,.24,5.61,.125)
        f('cement',0x889087,L*.923,L*.976,.24,5.61,.125)
        f('cement',0x8b908a,a,e,3.15,3.88,.51)
        const alero=[p(a,3.15,.02),p(a,3.15,.49),p(e,3.15,.49),p(e,3.15,.02)]
        b.face('solid',alero,0x5d605b)
        b.face('solid',alero.slice().reverse(),0x5d605b)
        const m=letrasDianéticaP55(T,mats)
        if(m)b.face(m,[p(a,3.28,.533),p(a,3.74,.533),p(e,3.74,.533),p(e,3.28,.533)],
          0xffffff,[1,0,1,1,0,1,0,0])
      }
      for(let k=k0;k<k1;k++){
        if(oficina&&k<2)continue
        if(ecotower){
          const y=k*paso,a=.11,e=L-.11
          if(k===0&&x-X>30&&z>-885&&Z>-873)continue
          f('glass',0x496965,a,e,y+.35,y+2.89,.052)
          f('steel',0x414a47,a,e,y+2.83,y+2.96,.119)
          f('steel',0x555f57,a,e,y+.30,y+.40,.101)
          const colores=[0x91b0a4,0xcc854c,0xb0b1a5,0x859693,0xcc854c]
          for(let u=.41,j=0;u<L-.14;u+=n===2?1.37:2.34,j++){
            const d=k0?.28:.34+((j+2*k)%3)*.115
            const color=x-X>6?colores[j%colores.length]:0x64736f
            f('steel',color,u,u+.196,y+.40,y+2.80,d)
            b.face('steel',[p(u,y+.40,.087),p(u,y+.40,d),p(u,y+2.80,d),p(u,y+2.80,.087)],color)
            b.face('steel',[p(u+.196,y+.40,d),p(u+.196,y+.40,.087),p(u+.196,y+2.80,.087),p(u+.196,y+2.80,d)],color)
          }
          continue
        }
        if(curvasOeste){
          const y=k*paso,N=Math.max(3,Math.ceil(L/3.5))
          const banda=(j,Y,ancho=0)=>{
            const u=j/N,d=.12+Math.sin(u*Math.PI)*(X-x>3?.75:.27)
            return p(L*u,Y,d+ancho)
          }
          for(let j=0;j<N;j++){
            b.face('solid',[banda(j,y+.45),banda(j,y+.83),banda(j+1,y+.83),banda(j+1,y+.45)],k<2?tono:0x514940)
            b.face('glass',[banda(j,y+.83),banda(j,y+2.84),banda(j+1,y+2.84),banda(j+1,y+.83)],0x6f5948)
            b.face('glass',[banda(j,y+2.21,.007),banda(j,y+2.72,.007),banda(j+1,y+2.72,.007),banda(j+1,y+2.21,.007)],0x896f57)
            b.rod('steel',0x635e56,banda(j,y+1.13,.018),banda(j,y+2.71,.018),.027,.026,7)
            b.rod('steel',0x8d7866,banda(j,y+2.74,.024),banda(j+1,y+2.74,.024),.034,.032,7)
          }
          continue
        }
        if(residencialNorte){
          const y=k*paso
          if(hotelTerra&&calle&&!k0&&x>-590&&X<-599&&L>11)continue
          if(k===0&&calle)continue
          const N=Math.max(1,Math.round(L/(hotelTerra?2.63:3.08))),w=L/N
          for(let j=0;j<N;j++){
            const a=j*w+.28,e=(j+1)*w-.28
            const bajo=hotelTerra&&k>=2?(j%3===k%3?y+.82:y+.35):y+.65
            f('steel',hotelTerra?0x383e3b:0x625d55,a,e,bajo,y+2.47,.045)
            f('glass',hotelTerra?0x3c4947:0x505b5a,a+.05,e-.05,bajo+.069,y+2.40,.074)
            if(droguería&&k>=2){
              f('steel',0xa6a69c,a+.12,e-.12,y+1.53,y+1.575,.097)
              f('solid',0x9c9890,j*w+.034,j*w+.051,y+.10,y+3.04,.021)
            }
            f('steel',0x91897b,(a+e)*.5,(a+e)*.5+.038,y+.80,y+2.24,.090)
          }
          if(calle){
            f('solid',droguería&&k>=2?0xbab3a6:tono,.055,L-.05,y+.35,y+.62,.103)
            if(k===k1-1)f('cement',0x98998f,.04,L-.04,H-.18,H+.18,.130)
          }
          continue
        }
        if(cremaOeste){
          const y=k*paso,a=.115,e=L-.115
          f('glass',0x6d7774,a,e,y+.78,y+2.28,.052)
          for(let u=a+.88;u<e-.10;u+=n===2?1.17:1.91)
            f('steel',0x827f70,u,u+.041,y+.78,y+2.27,.084)
          if(k>0&&X-x>3){
            const d=k0?.48:.88
            const losa=[p(a,y+.46,0),p(a,y+.46,d),p(e,y+.46,d),p(e,y+.46,0)]
            b.face('cement',losa.slice().reverse(),0xd8d4c6)
            f('cement',0xded9c9,a,e,y+.28,y+.46,d)
            f('glass',0x9ca7a0,a+.051,e-.055,y+.46,y+.92,d-.035)
            f('steel',0x838880,a+.044,e-.048,y+.92,y+.956,d-.030)
          }
          continue
        }
        if(torreAzulP57||oficinaSurP57){
          if(torreAzulP57&&k===0&&x-X>7&&z>-890)continue
          const y=k*paso+.36,a=k===0?.84:.13,e=L-a
          if(e-a<.25)continue
          f('glass',torreAzulP57?0x4d7478:0x527a69,a,e,y,y+2.43,.071)
          f('steel',0x889691,a,e,y+2.43,y+2.51,.094)
          f('solid',torreAzulP57?0xc8cbc0:0x7b9286,a,e,y-.29,y+.13,k<2?.23:.149)
          for(let u=a+.38;u<e-.041;u+=n===2?1.12:1.80)
            f('steel',0x879187,u,u+.045,y+.119,y+2.43,.113)
          if(oficinaSurP57&&L>9){
            if(k===1)f('cement',0x9a9e97,a,e,y-.47,y-.11,.73)
            if(Z-z<-8){
              const c=L*.11,d=L*.22
              f('cement',0x92968f,c,d,y-.37,y+2.75,.162)
              if(k===0)f('steel',0x6f746d,c,d,y+1.84,y+1.98,.286)
            }
          }
          continue
        }
        if(torreGris){
          const y=k*paso
          f('glass',0x526b65,.16,L-.16,y+.97,y+2.56,.057)
          f('solid',0xd8d8d0,.10,L-.10,y+.78,y+.97,.092)
          f('solid',0xb0b4b1,.10,L-.10,y+2.57,y+2.75,.088)
          f('solid',0xb5bbb5,.10,L-.10,y+.41,y+.429,.017)
          for(let u=1.34;u<L-.17;u+=n===2?1.63:2.66)
            f('steel',0x9ca29e,u,u+.042,y+.97,y+2.56,.075)
          continue
        }
        const y=k*paso+(iglesia&&k===0?.32:.54)
        if(consorcio&&k){
          f('steel',0x424c48,.064,L-.07,y-.039,y+1.92,.065)
          f('solid',0x4a5b59,.10,L-.11,y+.026,y+1.846,.085)
          f('glass',0x4b5b5b,.125,L-.135,y+.051,y+1.82,.091)
          for(let u=.68;u<L-.14;u+=n===2?1.24:2.19)
            f('steel',0x646e68,u,u+.038,y+.058,y+1.82,.113)
          continue
        }
        if(torreSur){
          const N=Math.max(1,Math.round(L/3.14)),w=L/N
          for(let j=0;j<N;j++){
            const a=j*w+.31,e=(j+1)*w-.31
            if(e-a<.21)continue
            f('steel',0x4a524d,a,e,y,y+1.77,.051)
            f('glass',0x526360,a+.049,e-.052,y+.055,y+1.71,.076)
          }
          if(k&&L>8){
            const a=L*.39,e=L*.94,d=k0?.65:1.06
            f('solid',tono,a,e,y-.31,y-.055,d)
            b.face('solid',[p(a,y-.055,.012),p(a,y-.055,d),p(e,y-.055,d),p(e,y-.055,.012)],tono)
            f('solid',tono,a+.027,e-.022,y-.055,y+.22,d+.024)
            f('steel',0x505b54,a+.033,e-.028,y+.39,y+.438,d+.031)
            for(let u=a+.092;u<e-.043;u+=n===2?.31:.46)f('steel',0x505b54,u,u+.031,y-.05,y+.41,d+.026)
          }
          continue
        }
        if(puntual||institucional){
          const N=Math.max(1,Math.round(L/3.19)),w=L/N
          for(let j=0;j<N;j++){
            const a=j*w+.23,e=(j+1)*w-.23
            if(e-a<.23)continue
            f('steel',0x555a53,a,e,y,y+1.73,.046)
            f('solid',0x5a6c6b,a+.050,e-.050,y+.06,y+1.67,.075)
            f('steel',0x6b7771,(a+e)/2-.018,(a+e)/2+.018,y+.06,y+1.66,.089)
          }
          continue
        }
        if(iglesia||terrazas){
          if(iglesia){
            if(k===0&&accesoDianetica)continue
            if(!k0&&X-x>11&&Math.max(z,Z)<-933)continue
            f('steel',0x7b8880,.14,L-.14,y+.01,y+2.23,.068)
            f('glass',k0?0x748b86:0x557579,.19,L-.19,y+.12,y+2.16,.092)
            f('cement',0xa1a5a0,.08,L-.08,y-.27,y+.03,.135)
            for(let u=.67;u<L-.25;u+=n===2?1.31:1.94)
              f('steel',0x87948a,u,u+.054,y+.109,y+2.178,.118)
            continue
          }
          if(terrazas){
            f('solid',0xb8bab3,.034,L-.034,y-.31,y+.10,.34)
            if(x-X>6&&L>9)f('glass',0x59736b,L*.17,L*.83,y+.25,y+2.12,.044)
            if(k&&L>5){
              f('steel',0x858a82,.23,L-.23,y+.53,y+.58,.366)
              f('glass',0x748881,.23,L-.23,y+.115,y+.527,.352)
            }
          }
          const N=Math.max(1,Math.round(L/2.06)),w=L/N
          for(let j=0;j<N;j++){
            const a=j*w+.22,e=(j+1)*w-.23
            if(e-a<.19)continue
            f('steel',0x617370,a,e,y+.28,y+2.23,.052)
            f('glass',0x66878c,a+.042,e-.042,y+.32,y+2.18,.079)
          }
          continue
        }
        f('steel',0x46544f,L*.064,L*.94,y,y+(torreAzul?2.76:2.05),.046)
        f('glass',oficina?0x4e7879:torreAzul?0x4e738a:0x5d6561,L*.066,L*.936,y+.048,y+(torreAzul?2.72:2.00),.077)
        for(let u=L*.067+.71;u<L*.934;u+=n===2?1.18:1.88)
          f('steel',0x53615c,u,u+.041,y+.05,y+(torreAzul?2.73:2.00),.104)
        if(consorcio&&calle&&k===0){
          f('glass',0x435953,L*.12,L*.91,.36,2.81,-.62)
          f('solid',0x363d39,L*.11,L*.92,2.77,3.08,.160)
          b.face('glass',[p(L*.11,2.83,.106),p(L*.11,2.83,.67),p(L*.92,2.83,.67),p(L*.92,2.83,.106)],0x54716d)
          f('solid',0xccb459,L*.654,L*.719,1.15,1.72,.133)
          if(x-X>10&&Math.max(z,Z)>-932){
            f('solid',0x516f83,L*.27,L*.43,2.32,2.59,.172)
            const m=ópticaMéndezP54Calle100(T,mats)
            if(m)b.face(m,[p(L*.53,2.544,.297),p(L*.53,3.277,.297),p(L*.97,3.277,.297),p(L*.97,2.544,.297)],
              0xffffff,[1,0,1,1,0,1,0,0])
          }
        }
        if(oficina){
          f('glass',0x83a69a,L*.053,L*.943,y-.33,y+.34,.136)
          f('steel',0x5f7066,L*.05,L*.947,y+.34,y+.385,.162)
        }
      }
      if(oficina)for(const u of [L*.036,L*.923])
        f('solid',tono,u,u+L*.042,.22,H-.04,.155)
      if(oficina&&calle){
        for(let a=.38;a<L-.34;a+=n===2?.93:1.39)
          b.rod('steel',0x5b665d,p(a,H,.046),p(a,H+1.17,.046),.032,.030,8)
        b.rod('steel',0x5b665d,p(.36,H+1.17,.044),p(L-.33,H+1.17,.044),.039,.039,8)
        b.rod('steel',0x5b665d,p(.36,H+.89,.046),p(L-.33,H+.89,.046),.037,.037,8)
      }
      if(torreAzul&&x-X>10){
        for(let u=.55;u<L-.53;u+=2.6){
          b.rod('steel',0x5e6763,p(u,H,.23),p(u,H+1.26,.23),.048,.046,8)
          b.rod('steel',0x5e6763,p(u,H+1.26,-1.86),p(u,H+1.26,.47),.041,.040,8)
        }
        for(const d of [-1.83,-1.35,-.87,-.39,.09,.45])
          b.rod('steel',0x5e6763,p(.54,H+1.26,d),p(L-.54,H+1.26,d),.044,.043,8)
      }
      if(iglesia&&!k0&&Z-z>12&&x>-425){
        const m=rótuloCienciologíaP52(T,mats),a=L-3.07,e=L-.23
        if(m)b.face(m,[p(a,3.29,.124),p(a,H-.13,.124),p(e,H-.13,.124),p(e,3.29,.124)],0xffffff,[1,0,1,1,0,1,0,0])
      }
    }
    for(const tri of T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>Q(r[i][0],H,r[i][1])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0x9ba199)
    }
  }
  if(id===1946912429){
    const H=pisos*paso+.22,x=-582.41,z=-770.60,N=n===2?24:14
    const p=(t,r,y)=>Q(x+r*Math.cos(t),y,z+r*Math.sin(t))
    for(let j=0;j<N;j++){
      const a=j*2*Math.PI/N,e=(j+1)*2*Math.PI/N
      b.face('solid',[p(a,3.1,H),p(a,3.1,H+.55),p(e,3.1,H+.55),p(e,3.1,H)],0x7f7062)
      b.face('steel',[p(a,3.1,H+.55),p(a,2.38,H+1.01),p(e,2.38,H+1.01),p(e,3.1,H+.55)],0x8c8172)
      b.face('steel',[p(a,2.38,H+1.01),Q(x,H+1.37,z),p(e,2.38,H+1.01)],0x8d8477)
    }
  }
  if(oficinaSurP57){
    const H=pisos*paso+.22,x=-495.4,z=-800.5
    b.box('cement',0x929a94,...Q(x,H+1.07,z),5.94,2.14,5.24,-.29)
    b.rod('steel',0x6d7a72,Q(x,H+2.11,z),Q(x,H+4.57,z),.054,.036,8)
    b.rod('steel',0x6d7a72,Q(x-.48,H+3.83,z),Q(x+.48,H+3.83,z),.020,.019,8)
  }
  if(oficinaSurP57)b.box('cement',0xa1a398,...Q(cx-1.68,7*paso+.56,cz-.62),7.67,1.12,4.9,-.312)
  if(oficinaSurP57)for(const [x,z] of [[-501.1,-803.2],[-497.8,-804.2],[-494.3,-805.4]])
    b.rod('steel',0x899087,Q(x,7*paso+.24,z),Q(x,7*paso+2.43,z),.042,.028,8)
  if(consorcio)b.rod('steel',0x626b60,Q(-370.11,22.34,-931.23),Q(-370.11,25.12,-931.23),.037,.025,7)
  if(puntual){
    const H=6*paso+.22
    for(const x of [-350.88,-346.32,-343.04]){
      for(const z of [-950.13,-947.87])b.rod('steel',0x6f7a70,Q(x,H,z),Q(x,H+1.66,z),.041,.041,8)
      b.rod('steel',0x6f7a70,Q(x,H+1.65,-950.2),Q(x,H+1.65,-947.81),.039,.039,8)
    }
    for(let z=-950.2;z<-947.76;z+=.36)
      b.rod('steel',0x65716a,Q(-351.08,H+1.68,z),Q(-342.84,H+1.68,z),.037,.037,8)
  }
  if(institucional){
    banderaP52Calle100(b,-399.72,3*paso+.22,-832.77,[0xe0b64b,0x405e8b,0xad4a43],[.56,.28,.28],3.67)
  }

}

function banderaP52Calle100(b,x,y,z,colores,frajas,h){
  b.rod('steel',0x7f857b,[x,y,z],[x,y+h,z],.041,.029,8)
  let alto=y+h-.11
  for(const [i,c] of colores.entries()){
    const bajo=alto-frajas[i]
    const v=[[x,alto,z],[x,bajo,z],[x+1.39,bajo-.09,z+.22],[x+1.39,alto-.09,z+.22]]
    b.face('solid',v,c);b.face('solid',v.slice().reverse(),c)
    alto=bajo
  }
}

function accesoP52Calle100(b,n){
  const q=(x,y,z)=>[x,y,z-.29*(x+313)]
  banderaP52Calle100(b,-322.18,.24,-941.46,[0xe2b64a,0x365785,0xa74243],[.44,.22,.22],4.10)
  banderaP52Calle100(b,-320.22,.24,-942.04,Array.from({length:13},(_,i)=>i%2?0xe9e7df:0xa44a4d),Array(13).fill(.069),4.16)
  const a=-320.22,z=-942.04,y=.24+4.16-.11
  const cuadro=[[a,y,z-.009],[a,y-.49,z-.009],[a+.55,y-.52,z+.078],[a+.55,y-.03,z+.078]]
  b.face('solid',cuadro,0x3c5278);b.face('solid',cuadro.slice().reverse(),0x3c5278)
  banderaP52Calle100(b,-318.28,.24,-942.59,[0x7fa9bb,0xa34a4a],[.67,.19],4.09)
  for(const x of [-312.82,-310.68,-308.61]){
    for(const a of [-.28,.28])
      b.rod('steel',0x727a71,q(x+a,.26,-937.86),q(x+a,.86,-937.86),.034,.033,8)
    b.rod('steel',0x727a71,q(x-.28,.86,-937.86),q(x+.28,.86,-937.86),.034,.034,8)
  }
  for(let x=-328.2;x<-323.64;x+=n===2?.28:.47)
    b.rod('solid',0x688354,q(x,.23,-942.80),q(x+.045,.85,-942.76),.25,.132,8)
  b.box('cement',0x999b94,...q(-309.87,.42,-938.77),1.52,.43,.45,-.293)
  b.box('solid',0xe3e0d6,...q(-318.16,1.18,-943.37),.44,.27,.066,-.293)
  b.box('solid',0xa2453b,...q(-318.16,1.255,-943.326),.428,.075,.025,-.293)
  for(const x of [-306.9,-306.01,-305.17]){
    b.rod('solid',0xd4884d,q(x,.23,-936.84),q(x,.84,-936.84),.105,.028,9)
    b.rod('solid',0xe8e1ce,q(x,.55,-936.84),q(x,.60,-936.84),.075,.066,8)
  }
  b.rod('solid',0xd2ac50,q(-306.96,.74,-936.84),q(-305.13,.73,-936.84),.016,.016,7)
  for(let j=0;j<8;j++)
    b.box('solid',j%2?0xbda152:0x5b5a4f,...q(-310.83+j*.29,.211,-936.15),.29,.034,.16,-.294)
  for(const x of [-345.68,-342.58]){
    b.box('cement',0xa09c8d,x,.43,-982.48,1.87,.30,.52,-.29)
    for(const u of [-.62,.62])b.box('cement',0x979586,x+u,.21,-982.48,.184,.39,.42,-.29)
  }
  b.rod('steel',0x727b73,[-343.18,.22,-980.43],[-343.18,4.48,-980.43],.061,.052,8)
  b.box('steel',0xa0a49b,-343.09,4.30,-980.33,.32,.179,.29,-.29)
}
function plazoletaBogotáPlazaP53(b,n,T,mats){
  const q=(x,y,z)=>[x,y,z-.306*(x+327)]
  const x=-329.01,z=-938.89,y=.22
  b.box('solid',0x252a29,...q(x,y+1.86,z),.78,3.68,.34,-.30)
  const m=identificaciónP53Calle100(T,mats,true)
  if(m)b.face(m,[q(x+.343,y+1.03,z+.233),q(x+.343,y+2.70,z+.233),
    q(x-.343,y+2.70,z+.233),q(x-.343,y+1.03,z+.233)],0xffffff,[1,0,1,1,0,1,0,0])
  for(const [a,e] of [[-333.07,-330.12],[-327.18,-324.12]]){
    b.face('paving',[q(a,.267,-940.76),q(a,.237,-938.79),q(e,.237,-938.79),q(e,.267,-940.76)],0xacaa9c,
      [0,0,0,1.97,e-a,1.97,e-a,0])
    for(const u of [a+.36,a+1.15]){
      for(const du of [-.30,.30])
        b.rod('steel',0x69766e,q(u+du,.24,-938.85),q(u+du,.79,-938.85),.032,.032,8)
      b.rod('steel',0x69766e,q(u-.30,.79,-938.85),q(u+.30,.79,-938.85),.032,.032,8)
    }
  }

  for(const [x,c] of [[-316.41,0x7297a9],[-314.11,0xe9e5d9]]){
    banderaP52Calle100(b,x,.23,-941.41-.307*(x+327),[c],[.86],4.09)
  }
  for(const [a,e] of [[-332.8,-329.74],[-325.58,-321.14]]){
    b.box('clay',0xad775c,...q((a+e)*.5,.39,-941.80),e-a,.38,.58,-.30)
    for(let x=a+.25;x<e-.19;x+=n===2?.29:.48)
      b.rod('solid',0x718950,q(x,.61,-941.80),q(x+.041,1.06,-941.78),.183,.119,8)
  }
  for(const x of [-335.58,-333.32,-331.21])
    b.rod('steel',0x747d75,q(x,.22,-937.91),q(x,.71,-937.91),.052,.045,8)
}
function carpasYMallaP52Calle100(b,n,T,mats){
  for(const [x,z] of [[-312.94,-885.03],[-307.68,-886.52]]){
    for(const u of [-1.52,1.52])for(const v of [-.87,.87])
      b.rod('steel',0x929890,[x+u,.22,z+v],[x+u,2.57,z+v],.032,.025,7)
    for(const u of [-1,1]){
      const v=[[x-1.54,2.56,z+u*.90],[x-1.50,2.97,z],[x+1.51,2.97,z],[x+1.56,2.56,z+u*.90]]
      b.face('solid',v,0xe9e7dd);b.face('solid',v.slice().reverse(),0xd6d4ca)
    }
  }
  b.box('solid',0x658aa4,-321.04,1.22,-905.43,2.40,1.96,1.28,-.306)
  b.box('steel',0x8b9ca0,-321.04,2.25,-905.43,2.52,.11,1.42,-.306)
  b.box('glass',0x5e747a,-320.78,1.54,-905.99,1.13,.57,.043,-.306)
  const x=-308.84,z=-870.31,y=13.18
  b.rod('steel',0x6d766f,[x,y,z],[x,y+2.36,z],.045,.040,8)
  b.rod('steel',0x6d766f,[x-.52,y+1.72,z],[x+.52,y+1.72,z],.034,.034,8)
  const a=-316.07,Z=-865.11
  b.rod('steel',0x798279,[a,y,Z],[a,y+2.88,Z],.038,.023,7)
  b.rod('steel',0x798279,[a-.58,y+2.35,Z],[a+.58,y+2.35,Z],.025,.025,7)
  const puntos=[[-330.8,-912.42],[-324.4,-914.46],[-318.0,-916.49],[-311.6,-918.55],[-305.2,-920.61],[-298.8,-922.69]]
  for(const [x,z] of puntos)
    b.rod('steel',0x52758c,[x,.23,z],[x,1.27,z],.035,.032,8)
  if(!mats||typeof document==='undefined')return
  const clave='PantallaAzulP52Calle100'
  if(!mats[clave])mats[clave]=new T.MeshBasicMaterial({color:0x618daa,transparent:true,opacity:.47,depthWrite:false,side:T.DoubleSide})
  for(let i=1;i<puntos.length;i++){
    const [x,z]=puntos[i-1],[X,Z]=puntos[i]
    b.face(clave,[[x,.37,z],[x,1.20,z],[X,1.20,Z],[X,.37,Z]],0xffffff)
  }
}
function andénP54Calle100(b,n){
  const q=(x,y,z)=>[x,y,z-.306*(x+369)]
  for(const [a,e] of [[-373.85,-369.71],[-368.83,-362.43],[-361.63,-358.72]]){
    for(let x=a;x<e-.20;x+=.31){
      for(const [z,k] of [[-923.71,1],[-923.92,-1]]){
        const v=[q(x,.279,z),q(x+.11,.279,z+k*.122),q(x+.26,.279,z+k*.122),q(x+.15,.279,z)]
        b.face('paving',k>0?v:v.reverse(),0xab765f)
      }
    }
  }
  const X=-375.91,Z=-929.21
  for(const [a,e,y] of [[-1.1,1.1,.83],[-.99,1.01,.30]])
    b.box('solid',0x757c72,...q(X+(a+e)/2,y,Z),e-a,.091,.68,-.31)
  b.rod('steel',0x77827a,q(X,.26,Z),q(X,2.37,Z),.037,.034,8)
  for(let j=0;j<(n===2?12:8);j++){
    const N=n===2?12:8,p=a=>q(X+1.36*Math.cos(a),2.06,Z+1.27*Math.sin(a))
    const v=[q(X,2.40,Z),p((j+1)*2*Math.PI/N),p(j*2*Math.PI/N)]
    b.face('solid',v,0x8a8c80)
    b.face('solid',v.slice().reverse(),0x767a70)
  }
  for(const [x,z] of [[-366.68,-922.91],[-360.82,-925.74]])
    b.rod('steel',0x737b73,q(x,.264,z),q(x,.28,z),.244,.244,15)
}

function plazoletaDunkinP57Calle100(b){
  const x=-472.46,z=-899.59
  const p=(u,y,v)=>[x+u*.956+v*.294,y,z-u*.294+v*.956]
  b.box('cement',0x90918b,x,.24,z,1.46,.14,1.09,-.30)
  for(const [a,e] of [[-483.91,-480.12],[-478.5,-474.61]]){
    const q=(u,y,v)=>[u,y,-893.41-.32*(u+478)+v]
    b.face('paving',[q(a,.251,0),q(a,.251,1.38),q(e,.251,1.38),q(e,.251,0)],0xab7867,
      [0,0,0,1.38,e-a,1.38,e-a,0])
    b.face('cement',[q(a,.255,1.31),q(a,.255,1.39),q(e,.255,1.39),q(e,.255,1.31)],0xb5a063)
  }
  for(const [a,c] of [[[-479.09,.24,-897.25],[-479.13,4.51,-897.06]],[[-479.13,4.51,-897.06],[-479.19,6.02,-897.38]]]){
    b.rod('solid',0x666458,a,c,.073,.037,8)
  }
  const rama=[-479.13,4.51,-897.06]
  for(const c of [[-480.32,5.63,-896.65],[-477.94,5.26,-898.21],[-479.47,5.42,-895.83]])
    b.rod('solid',0x757165,rama,c,.036,.022,8)
  for(const [a,c] of [
    [[-.59,.31,-.35],[.21,1.72,-.32]],
    [[.21,1.72,-.32],[-.04,1.12,.36]],
    [[-.04,1.12,.36],[.62,.30,.20]],
    [[.62,.30,.20],[-.59,.31,-.35]]
  ])b.rod('steel',0xab4038,p(...a),p(...c),.083,.083,4)
}

function obradorTerraCienP60Calle100(b){
  // Fuera del tablero de la estación, dentro del cerramiento del separador.
  const q=(x,y,d)=>[x,y,-850.04-.321*(x+509.039)+d]
  for(const x of [-590.92,-589.58]){
    b.box('solid',0x4e8486,...q(x,1.23,3.17),1.07,1.87,1.08,-.311)
    b.box('solid',0xaebbb2,...q(x,2.22,3.17),1.13,.11,1.14,-.311)
    const acceso=[q(x-.34,.44,3.742),q(x-.34,1.99,3.742),q(x+.34,1.99,3.742),q(x+.34,.44,3.742)]
    b.face('solid',acceso,0x427677)
  }
  const a=-588.2,e=-584.35
  for(const u of [a,e])for(const d of [2.95,4.55])
    b.rod('steel',0x969d92,q(u,.24,d),q(u,2.44,d),.032,.031,8)
  for(const [u,v] of [[-607.2,-600.1],[-599.8,-594.3],[-593.9,-587.3]]){
    const tierra=[q(u,.251,2.50),q(u,.251,5.38),q(v,.251,5.38),q(v,.251,2.50)]
    b.face('paving',tierra,0xa28b72,[0,0,0,2.88,v-u,2.88,v-u,0])
    const malla=[q(u,.35,4.94),q(u,1.34,4.94),q(v,1.34,4.94),q(v,.35,4.94)]
    b.face('solid',malla,0x607d5d);b.face('solid',malla.slice().reverse(),0x607d5d)
    b.rod('solid',0xc3a75e,q(u,1.24,4.96),q(v,1.24,4.96),.037,.037,7)
  }
  const dosel=[
    [q(a,2.44,2.91),q(a,2.92,3.76),q(e,2.92,3.76),q(e,2.44,2.91)],
    [q(a,2.92,3.76),q(a,2.44,4.58),q(e,2.44,4.58),q(e,2.92,3.76)]
  ]
  for(const v of dosel){
    b.face('solid',v,0xdadbd2)
    b.face('solid',v.slice().reverse(),0xd0d2c9)
  }
}

function obraEcotowerP58Calle100(b,n){
  const q=(x,y,z)=>[x,y,z-.322*(x+552)]
  const x=-521.1,z=-870.12
  b.box('cement',0xcac6b9,...q(x,1.16,z),3.64,2.10,2.98,-.311)
  const portón=[q(x-1.23,.244,z+1.51),q(x-1.23,1.94,z+1.51),q(x+1.23,1.94,z+1.51),q(x+1.23,.244,z+1.51)]
  b.face('solid',portón,0x464a44)
  for(let u=x-1.16;u<x+1.16;u+=.15)
    b.rod('steel',0x62645a,q(u,.27,z+1.525),q(u,1.91,z+1.525),.016,.016,7)
  for(const u of [-548.97,-546.32,-543.64,-540.97])
    b.rod('steel',0x878d85,q(u,.245,-865.73),q(u,.82,-865.73),.051,.043,8)
  for(const u of [-537.95,-537.18,-536.42]){
    const arco=t=>q(u+.28*Math.cos(t),.27+.72*Math.sin(t),-866.26)
    for(let i=0;i<12;i++)b.rod('steel',0x858b82,arco(i*Math.PI/12),arco((i+1)*Math.PI/12),.028,.028,7)
  }
  const s=-527.68
  b.rod('steel',0x7c8279,q(s,.26,-866.93),q(s,2.62,-866.93),.035,.035,8)
  const disco=a=>q(s+.253*Math.cos(a),2.35+.253*Math.sin(a),-866.895)
  for(let i=0;i<14;i++){
    const v=[q(s,2.35,-866.895),disco(2*Math.PI*i/14),disco(2*Math.PI*(i+1)/14)]
    b.face('solid',v,0x52758d);b.face('solid',v.slice().reverse(),0x566c77)
  }
  for(const [a,e] of [[-555.6,-554.5],[-546.7,-542.68],[-537.4,-530.2]]){
    const Z=-866.92
    const suelo=[q(a,.263,Z-1.37),q(a,.263,Z+.51),q(e,.263,Z+.51),q(e,.263,Z-1.37)]
    b.face('paving',suelo,0xb4a087,[0,0,0,1.88,e-a,1.88,e-a,0])
    const lona=[q(a,.39,Z),q(a,1.41,Z),q(e,1.41,Z),q(e,.39,Z)]
    b.face('solid',lona,0x55879b)
    b.face('solid',lona.slice().reverse(),0x628e9d)
    for(let u=a;u<=e+.03;u+=n===2?1.10:1.64)
      b.rod('solid',0x816f54,q(u,.24,Z+.053),q(u,1.58,Z+.053),.036,.029,7)
    b.box('solid',0xcf7e50,...q(a+.88,.46,Z+.43),1.2,.44,.255,-.311)
  }
}

function estaciónCarrera19P58Calle100(b,t,n,altura){
  // Estación T2 del Grupo 9. Dos vagones y conexión peatonal dentro del separador.
  const alOriente=t.id==='-2_-3'
  const secciones=alOriente?[[-640,-601,2.5],[-601,-574,1.48],[-574,-522,2.5]]:
    [[-709.2,-640,2.5]]
  const centro=x=>-850.04-.321*(x+509.039)
  const suelo=(x,z)=>altura(x,centro(x))-altura(x,z)
  const q=(x,y,d)=>{const z=centro(x)+d;return [x,y+suelo(x,z),z]}
  if(alOriente)for(const [a,e] of [[-565,-558],[-555,-546],[-543,-536]]){
    const paño=[q(a,.36,2.17),q(a,1.22,2.17),q(e,1.22,2.17),q(e,.36,2.17)]
    b.face('solid',paño,0x537f96);b.face('solid',paño.slice().reverse(),0x5a8fa1)
    for(let x=a;x<=e;x+=1.44)b.rod('steel',0x747e74,q(x,.26,2.17),q(x,1.31,2.17),.028,.023,7)
  }
  for(const [a,e,w] of secciones){
    const vagón=w>2,nivel=vagón?4.22:3.27
    for(let u=a;u<e-.02;u+=4.5){
      const v=Math.min(u+4.5,e),d=w*.91
      b.face('cement',[q(u,.46,-d),q(u,.46,d),q(v,.46,d),q(v,.46,-d)],0xaaa89d)
      for(const lado of [-1,1]){
        const w=d*lado,paño=[q(u,.05,w),q(u,.46,w),q(v,.46,w),q(v,.05,w)]
        b.face('cement',lado>0?paño:paño.slice().reverse(),0xa29e92)
      }
    }
    for(const lado of [-1,1]){
      const d=w*lado
      const ala=[q(a,nivel,d),q(a,nivel+.21,0),q(e,nivel+.21,0),q(e,nivel,d)]
      b.face('steel',lado>0?ala:ala.slice().reverse(),0x606868)
      b.face('steel',lado>0?ala.slice().reverse():ala,0x606868)
      b.rod('steel',0x5c6464,q(a,nivel,d),q(e,nivel,d),.092,.092,8)
      const paso=n===2?3.62:5.42
      for(let u=a+.46;u<e-.3;u+=paso){
        b.rod('steel',0x626b6b,q(u,.46,d*.86),q(u,nivel+.07,d*.86),.075,.072,8)
        b.rod('steel',0x6e7472,q(u,nivel+.063,d),q(u,nivel+.232,0),.038,.035,7)
      }
    }
  }
}

function entornoVialP65Calle100(b,[id,pisos,,ring],n,T,altura){
  const edificioCalle100=id===1820453132,oficina=id===484479357,casa=id===1245347051
  const terrazas=id===1474568520,balcones=id===945887573||terrazas||id===1469045635
  const tono=oficina?0x777973:casa?0xe4dfd1:0xa87358
  const giro=Math.sign(T.ShapeUtils.area(ring.map(p=>new T.Vector2(...p))))
  const [cx,cz]=ring.reduce(([a,e],[x,z])=>[a+x/ring.length,e+z/ring.length],[0,0])
  const base=altura(cx,cz),paso=edificioCalle100?3.21:3.03
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/paso)),z]
  const tramos=edificioCalle100?[[1,0,pisos-1],[.94,pisos-1,pisos]]:oficina?[[1,0,6],[.77,6,pisos]]:terrazas?[[1,0,pisos-1],[.87,pisos-1,pisos]]:[[1,0,pisos]]
  for(const [escala,desde,hasta] of tramos){
    const corona=hasta*paso+.22
    const r=ring.map(([x,z])=>[cx+escala*(x-cx),cz+escala*(z-cz)])
    for(let i=0;i<r.length;i++){
      const [x,z]=r[i],[X,Z]=r[(i+giro+r.length)%r.length],L=Math.hypot(X-x,Z-z)
      if(L<.075)continue
      const p=(u,y,d=0)=>P(x+(u*(X-x)+d*(Z-z))/L,y,z+(u*(Z-z)-d*(X-x))/L)
      const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
      f('solid',tono,0,L,desde?desde*paso:-.22,corona)
      if(L<2.15)continue
      if(!oficina&&!casa)for(let y=desde*paso+.21;y<corona-.18;y+=n===2?.42:.63)
        f('solid',0xc3977e,.036,L-.04,y,y+.012,.017)
      for(let k=desde;k<hasta;k++){
        const y=k*paso
        if(oficina){
          f('glass',0x53605f,.16,L-.17,y+.59,y+2.56,.059)
          f('cement',0x848681,.08,L-.08,y+2.59,y+2.78,.167)
          for(let u=1.08;u<L-.20;u+=n===2?1.52:2.20)
            f('steel',0x777e79,u,u+.042,y+.59,y+2.57,.081)
          continue
        }
        const N=Math.max(1,Math.round(L/(edificioCalle100?2.62:3.35))),w=L/N
        for(let j=0;j<N;j++){
          const a=j*w+w*.17,e=(j+1)*w-w*.17
          f('steel',0x5c665f,a,e,y+.79,y+2.29,.050)
          f('glass',0x536c68,a+.047,e-.043,y+.836,y+2.24,.071)
          if(edificioCalle100)f('solid',0xc0997e,a-.045,e+.046,y+.64,y+.79,.104)
          if(!edificioCalle100&&k>0&&(terrazas||j%3===0)&&!casa){
            const d=balcones?.77:.21
            f('solid',tono,a-.07,e+.07,y+.49,y+.72,d)
            if(balcones){
              const v=[p(a-.07,y+.71,.035),p(e+.07,y+.71,.035),p(e+.07,y+.71,d),p(a-.07,y+.71,d)]
              b.face('cement',v,0xa8a291)
              f('glass',0x86938d,a-.032,e+.032,y+.73,y+1.24,d+.036)
              f('steel',0x747b71,a-.045,e+.045,y+1.24,y+1.285,d+.049)
              if(!terrazas)for(let u=a+.09;u<e-.056;u+=n===2?.19:.31)
                f('steel',0x636b62,u,u+.023,y+.743,y+1.24,d+.051)
            }
          }
        }
      }
      if(terrazas&&L>3){
        for(let k=Math.max(1,desde);k<hasta;k++){
          const y=k*paso+.51,d=k===pisos-1?.61:1.02
          f('cement',0xe1e0d7,.04,L-.045,y,y+.24,d)
          const v=[p(.043,y+.24,.035),p(.043,y+.24,d),p(L-.047,y+.24,d),p(L-.047,y+.24,.035)]
          b.face('cement',v,0xd6d5cb)
          f('steel',0x71796f,.12,L-.13,y+.98,y+1.024,d+.035)
          for(let u=.18;u<L-.19;u+=n===2?.24:.37)
            f('steel',0x71796f,u,u+.024,y+.237,y+1.01,d+.031)
        }
      }
      if(oficina&&desde){
        f('cement',0x858680,.035,L-.035,corona-.08,corona+.205,.55)
        const v=[p(.035,corona+.205,.055),p(.035,corona+.205,.55),p(L-.035,corona+.205,.55),p(L-.035,corona+.205,.055)]
        b.face('cement',v,0x96988e)
      }
      f('solid',casa?0xa29a8a:oficina?0x777973:tono,.06,L-.06,corona-.17,corona+.23,.127)
    }
    for(const tri of T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>P(r[i][0],corona,r[i][1])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0x8f9187)
    }
  }
  if(casa){
    const y=pisos*paso+.22,t=(u,Y,v)=>P(cx+u*.956+v*.294,Y,cz-u*.294+v*.956)
    for(const lado of [-1,1]){
      const v=[t(-4.23,y,lado*8.15),t(-4.23,y+2.0,0),t(4.23,y+2.0,0),t(4.23,y,lado*8.15)]
      b.face('clay',v,0x98604a);b.face('clay',v.slice().reverse(),0x98604a)
    }
    for(const u of [-4.23,4.23]){
      const v=[t(u,y,-8.15),t(u,y+2.0,0),t(u,y,8.15)]
      b.face('solid',v,0xdbd4c5);b.face('solid',v.slice().reverse(),0xdbd4c5)
    }
    b.rod('clay',0xa06951,t(-4.24,y+2.03,0),t(4.24,y+2.03,0),.063,.060,8)
  }
  if(edificioCalle100){
    const y=pisos*paso+.23
    b.box('solid',0x948c7d,...P(cx-.84,y+.61,cz-1.13),5.14,1.22,3.51,-.311)
    b.box('solid',0x939085,...P(cx+3.37,y+.46,cz+1.42),2.15,.92,2.36,-.311)
    for(const z of [cz-5.44,cz-3.08,cz-.72]){
      for(const x of [cx-6.7,cx-2.9,cx+.93,cx+4.23])
        b.rod('steel',0x777b6c,P(x,y,z),P(x,y+1.16,z),.033,.028,8)
      b.rod('steel',0x727a69,P(cx-6.9,y+1.14,z),P(cx+4.42,y+1.14,z),.061,.047,8)
      for(let x=cx-6.7;x<cx+4.44;x+=n===2?.79:1.35)
        b.rod('steel',0x81876d,P(x,y+1.17,cz-5.51),P(x,y+1.17,cz-.63),.032,.030,7)
    }
  }
}

function bordeCarreraVeintidósP65Calle100(b,n,T,mats){
  const q=(x,y,d)=>[x,y,-781.79-.284*(x+742.51)+d]
  for(const [a,e] of [[-756.8,-750.8],[-750.46,-742.84],[-742.52,-735.43],[-735.13,-726.37]]){
    for(const [u,v,c] of [[-1.62,-.98,0xa38b70],[-.98,1.68,0x897862],[1.68,2.38,0xab9876]]){
      b.face('paving',[q(a,.269,u),q(a,.269,v),q(e,.269,v),q(e,.269,u)],c,[0,0,0,v-u,e-a,v-u,e-a,0])
    }
  }
  const a=-750.27,e=-737.42
  b.face('solid',[q(a,.280,-.63),q(a,.280,.72),q(e,.280,.72),q(e,.280,-.63)],0x5a5650)
  const agua=[q(a+.17,.293,-.48),q(a+.17,.293,.63),q(e-.16,.293,.63),q(e-.16,.293,-.48)]
  b.face('glass',agua,0x83938b)
  for(const [u,v,d] of [[-749.67,-747.64,-.18],[-745.47,-742.62,.33],[-743.22,-740.01,-.38],[-739.62,-738.35,.12]])
    b.face('solid',[q(u,.300,d),q(u,.300,d+.042),q(v,.300,d+.042),q(v,.300,d)],0xb5b4a2)
  for(const [u,v] of [[-752.92,-745.01],[-744.75,-737.59]]){
    const paño=[q(u,.28,-1.02),q(u,1.28,-1.02),q(v,1.28,-1.02),q(v,.28,-1.02)]
    b.face('solid',paño,0x4b7d9b);b.face('solid',paño.slice().reverse(),0x507b90)
    for(let x=u+.11;x<v-.033;x+=n===2?1.4:2.1)
      b.rod('steel',0x686f67,q(x,.24,-1.04),q(x,1.38,-1.04),.026,.025,8)
  }
  for(const x of [-744.79,-735.06,-729.67])
    b.box('solid',0xc56d45,...q(x,.43,-1.48),1.16,.43,.36,-.278)
  const línea=[[-756.84,.211,-817.43],[-756.84,.211,-817.29],[-748.27,.211,-812.07],[-748.27,.211,-812.21]]
  b.face('paint',línea,0xcab264)
  maquinariaP65Calle100(b,q,T,mats)
  const norte=(x,y,z)=>[x,y,z-.303*(x+727.8)]
  const u=-728.52,z=-812.39
  b.rod('steel',0x7b847b,norte(u,.24,z),norte(u,2.71,z),.037,.034,8)
  const v=[norte(u-.32,2.29,z),norte(u,2.63,z),norte(u+.32,2.29,z),norte(u,1.95,z)]
  b.face('solid',v,0xe2b846);b.face('solid',v.slice().reverse(),0xcba344)
  const peatón=(x,y)=>norte(u+x,2.29+y,z+.039)
  b.rod('solid',0x4d493b,peatón(.010,.122),peatón(.010,.130),.039,.039,9)
  for(const [a,b0] of [[[.008,.076],[-.017,-.029]],[[-.017,-.029],[-.079,-.126]],[[-.017,-.029],[.073,-.085]],
    [[.004,.054],[-.086,.018]],[[.004,.054],[.078,.016]]])
    b.rod('solid',0x4d493b,peatón(...a),peatón(...b0),.015,.015,7)
  const posta=-725.67,w=z-1.18
  b.rod('steel',0x858b81,norte(posta,.23,w),norte(posta,2.62,w),.031,.026,8)
  for(let j=0;j<14;j++){
    const d=t=>norte(posta+.225*Math.cos(t),2.21+.225*Math.sin(t),w+.032)
    const d2=t=>norte(posta+.172*Math.cos(t),2.21+.172*Math.sin(t),w+.035)
    for(const [color,V] of [[0x53748a,[norte(posta,2.21,w+.032),d(j*Math.PI/7),d((j+1)*Math.PI/7)]],
      [0xe1e0d6,[norte(posta,2.21,w+.035),d2(j*Math.PI/7),d2((j+1)*Math.PI/7)]]]){
      b.face('solid',V,color);b.face('solid',V.slice().reverse(),color)
    }
  }
  for(const dx of [-3.32,-1.87,-.41])
    b.rod('steel',0x838b7f,norte(u+dx,.24,z+.76),norte(u+dx,.77,z+.76),.053,.047,8)
  b.box('cement',0x777f75,...norte(-726.89,.48,z-.66),1.82,.49,.64,-.293)
  for(const v of [-727.51,-727.04,-726.57,-726.14])
    b.rod('solid',0x678057,norte(v,.68,z-.65),norte(v,.99,z-.65),.19,.099,8)
  b.rod('steel',0x547b93,norte(-727.81,.69,z-.39),norte(-725.99,.69,z-.39),.034,.032,8)
  const x=-724.63
  b.rod('steel',0x7b7565,norte(x,.25,z-.74),norte(x,2.31,z-.74),.032,.027,8)
  const c=norte(x,2.36,z-.74),p=j=>norte(x+.84*Math.cos(j),2.06,z-.74+.84*Math.sin(j))
  for(let j=0;j<12;j++){
    const v=[c,p(j*Math.PI/6),p((j+1)*Math.PI/6)]
    b.face('solid',v,j%2?0xc4a347:0x745878)
    b.face('solid',v.slice().reverse(),j%2?0xb89b53:0x6b536e)
  }
}

function maquinariaP65Calle100(b,q,T,mats){
  const giro=.277
  const x=-733.86,d=2.13
  b.box('solid',0xc9a250,...q(x,.59,d),2.04,.33,.71,giro)
  b.box('solid',0xcb9b43,...q(x,1.10,d),1.54,.81,.78,giro)
  b.box('glass',0x5b665f,...q(x-.54,1.76,d),.68,.69,.67,giro)
  for(const lado of [-.36,.36])b.box('solid',0x4b4b41,...q(x,.39,d+lado),2.03,.42,.23,giro)
  const base=q(x+.61,1.41,d),brazo=q(x+.05,3.09,d-.08),punta=q(x+1.91,2.62,d-.57),cazo=q(x+2.63,1.07,d-.58)
  b.rod('solid',0xc49a43,base,brazo,.15,.127,8)
  b.rod('solid',0xcaa149,brazo,punta,.128,.11,8)
  b.rod('solid',0xbf963f,punta,cazo,.104,.080,8)
  b.box('steel',0x55554a,...cazo,.51,.41,.52,giro)
  const X=-728.56,w=1.88
  b.box('solid',0xbcbfb5,...q(X,.71,w),3.87,.23,1.06,giro)
  b.box('solid',0xdfded2,...q(X-1.39,1.42,w),1.1,1.16,.98,giro)
  b.box('glass',0x566364,...q(X-1.83,1.66,w),.13,.49,.78,giro)
  b.box('steel',0xd8dad1,...q(X+.56,1.22,w),2.45,.75,1.11,giro)
  for(const u of [X-1.39,X+.90,X+1.42])for(const lado of [-1,1])
    b.rod('solid',0x3b423d,q(u,.44,w+lado*.35),q(u,.44,w+lado*.59),.27,.265,10)
  const clave='Volqueta107P65Calle100'
  if(mats&&typeof document!=='undefined'){
    if(!mats[clave]){
      const c=document.createElement('canvas');c.width=256;c.height=128
      const g=c.getContext('2d')
      g.fillStyle='#4f544c';g.font='bold 88px Arial, sans-serif';g.textAlign='center'
      g.textBaseline='middle';g.fillText('107',128,68,210)
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
      mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.36})
    }
    const a=X-.03,e=X+.89,z=w-.572
    b.face(clave,[q(e,1.16,z),q(e,1.49,z),q(a,1.49,z),q(a,1.16,z)],0xffffff,[1,0,1,1,0,1,0,0])
  }
}

function bloqueBajoP63Calle100(b,[,,,ring],T){
  const g=Math.sign(T.ShapeUtils.area(ring.map(p=>new T.Vector2(...p))))
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+g+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.08)continue
    const p=(a,y,d=0)=>[x+(a*(X-x)+d*(Z-z))/l,y,z+(a*(Z-z)-d*(X-x))/l]
    b.face('solid',[p(0,-.22),p(0,6.17),p(l,6.17),p(l,-.22)],0x5d554d)
    for(const y of [.58,3.64])if(l>3.4)
      b.face('glass',[p(.21,y,.06),p(.21,y+1.91,.06),p(l-.21,y+1.91,.06),p(l-.21,y,.06)],0x4e5d59)
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const v=tri.map(i=>[ring[i][0],6.17,ring[i][1]]),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x777971)
  }
}

function torreOesteP63Calle100(b,[,pisos,,ring],n,T,altura){
  const puntos=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(puntos))
  const H=pisos*3.16+.20
  const [cx,cz]=ring.reduce(([a,e],[x,z])=>[a+x/ring.length,e+z/ring.length],[0,0])
  const base=altura(cx,cz),P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.02)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.07)continue
    const p=(u,y,d=0)=>P(x+(u*(X-x)+d*(Z-z))/l,y,z+(u*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    const calle=X-x>18&&Math.min(z,Z)<-744
    f('solid',0x6e7a76,0,l,-.22,H)
    if(l<2.1)continue
    const a=.15,e=l-.14
    for(let k=0;k<pisos;k++){
      const y=k*3.16
      f('glass',0x507471,a,e,y+.64,y+2.92,.091)
      f('steel',0x909a90,a,e,y+2.90,y+2.98,.132)
      for(let u=a+.68;u<e-.056;u+=n===2?1.23:1.88)
        f('steel',0x778780,u,u+.048,y+.64,y+2.90,.126)
      if(calle)for(const h of [.42,.57,.72]){
        f('steel',0x8c9a8f,a,e,y+h-.034,y+h,.277)
        b.face('steel',[p(a,y+h,.07),p(a,y+h,.277),p(e,y+h,.277),p(e,y+h,.07)],0x89978d)
      }
    }
    if(calle){
      f('steel',0x9ca69c,.04,l-.042,H-.11,H+.14,.206)
      f('solid',0x637771,l*.62,l*.91,H-1.16,H-.33,.218)
      f('solid',0xc2c6bb,l*.653,l*.888,H-.83,H-.675,.229)
      for(const u of [l*.22,l*.73]){
        b.rod('steel',0x777f76,p(u,H,-.41),p(u,H+1.63,-.41),.029,.025,8)
        b.rod('steel',0x777f76,p(u-.31,H+1.06,-.41),p(u+.31,H+1.06,-.41),.016,.014,7)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(puntos,[])){
    const v=tri.map(i=>P(ring[i][0],H,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x9ba199)
  }
}

function rótuloObraP64Calle100(T,mats,cron){
  const clave=cron?'CronosP64Calle100':'KaeserP64Calle100'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=cron?288:640;c.height=cron?1024:224
    const g=c.getContext('2d')
    g.textAlign='center';g.textBaseline='middle'
    if(cron){
      g.fillStyle='#214975';g.fillRect(0,0,288,1024)
      g.strokeStyle='#e8e6de';g.lineWidth=10;g.beginPath();g.arc(144,118,64,.40,5.88);g.stroke()
      g.fillStyle='#ebe8de';g.font='700 104px Arial, sans-serif'
      for(const [i,letra] of [...'CRONOS'].entries())g.fillText(letra,144,268+i*132,210)
    }else{
      g.fillStyle='#d9ac3d';g.fillRect(0,0,640,224)
      g.fillStyle='#302f2b';g.font='900 140px Arial, sans-serif';g.fillText('KAESER',320,115,620)
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function equipoObraP64Calle100(b,n,T,mats){
  const p=(u,y,v)=>[-710.14+.952*u+.304*v,y,-817.71-.304*u+.952*v]
  const panel=(m,a,e,y,h,d,color)=>b.face(m,[p(e,y,d),p(e,h,d),p(a,h,d),p(a,y,d)],color,[1,0,1,1,0,1,0,0])
  const giro=-.309
  b.box('steel',0x923d33,...p(0,1.52,0),6.06,2.51,2.43,giro)
  for(let u=-2.92;u<2.95;u+=n===2?.18:.27)
    for(const d of [-1.235,1.235])
      b.rod('steel',0x8d4437,p(u,.40,d),p(u,2.69,d),.027,.025,6)
  for(const [u,v] of [[-2.98,-1.184],[-2.98,1.184],[2.98,-1.184],[2.98,1.184]])
    b.rod('steel',0x5f4840,p(u,.24,v),p(u,2.81,v),.052,.050,8)
  const cron=rótuloObraP64Calle100(T,mats,true)
  if(cron)panel(cron,-2.50,-1.92,.52,2.49,1.268,0xffffff)
  b.box('solid',0xb5b6a1,...p(.81,3.20,-.24),1.13,.86,.98,giro)
  for(const u of [.25,1.37])for(const v of [-.73,.25])
    b.rod('steel',0x858a7b,p(u,2.77,v),p(u,3.63,v),.025,.025,7)
  for(const y of [2.84,3.05,3.29,3.61])
    for(const v of [-.75,.27])b.rod('steel',0x858a7b,p(.24,y,v),p(1.38,y,v),.022,.021,7)
  const suelo=[p(-3.25,.251,1.37),p(6.41,.251,1.37),p(6.41,.251,1.78),p(-3.25,.251,1.78)]
  b.face('solid',suelo,0x716e60)
  const u=4.78,d=.08
  b.box('steel',0x424640,...p(u,.45,d),1.98,.31,.94,giro)
  b.box('solid',0xd9ac3d,...p(u,.98,d),1.85,.81,.89,giro)
  const kaeser=rótuloObraP64Calle100(T,mats,false)
  if(kaeser)panel(kaeser,u-.54,u+.68,.91,1.28,d+.457,0xffffff)
  for(const side of [-1,1]){
    b.rod('solid',0x323531,p(u,.48,d+side*.42),p(u,.48,d+side*.57),.26,.26,12)
    b.rod('steel',0x8f9186,p(u,.48,d+side*.56),p(u,.48,d+side*.585),.119,.116,10)
  }
  for(const side of [-1,1])
    b.rod('steel',0x616761,p(u+.91,.39,d+side*.27),p(u+1.82,.37,d),.041,.034,7)
  const w=-5.09
  for(const du of [-.78,.78])for(const v of [-.49,.49])
    b.rod('steel',0x71756a,p(w+du,.22,v),p(w+du,1.94,v),.031,.028,8)
  const cubierta=[p(w-.84,2.08,-.54),p(w-.84,1.91,.56),p(w+.84,1.91,.56),p(w+.84,2.08,-.54)]
  b.face('solid',cubierta,0x466981);b.face('solid',cubierta.slice().reverse(),0x466981)
}

function acopioP63Calle100(b,n){
  const p=(x,y,z)=>[x,y,z-.322*(x+684)]
  const a=-704.88,e=-655.40,z=-826.32
  for(const [v,w,c] of [[z,z+2.54,0x9e8a71],[z+2.54,z+3.84,0x8e7961]])
    b.face('solid',[p(a,.255,v),p(a,.255,w),p(e,.255,w),p(e,.255,v)],c)
  for(const x of [-694.12,-692.34,-690.53,-681.98,-680.20,-678.38,-668.22,-666.53]){
    b.box('solid',0x846b50,...p(x,.31,z+.35),1.34,.13,.75,-.31)
    for(let j=0;j<3;j++){
      b.box('cement',0xb8b19e,...p(x,.42+j*.125,z+.35),1.25,.116,.68,-.31)
      for(const u of [-.26,.23])
        b.box('solid',0x9e9887,...p(x+u,.48+j*.125,z+.35),.013,.012,.65,-.31)
    }
  }
  for(const [u,v] of [[a,-698.14],[-696.81,-675.91],[-674.06,-663.75],[-662.01,e]]){
    for(let x=u;x<=v+.02;x+=2.12)
      b.rod('steel',0x6d7770,p(x,.25,z+3.35),p(x,1.52,z+3.35),.027,.023,8)
    const tela=[p(u,.34,z+3.35),p(u,1.40,z+3.35),p(v,1.40,z+3.35),p(v,.34,z+3.35)]
    b.face('solid',tela,0x3d6e8d);b.face('solid',tela.slice().reverse(),0x4a7897)
    for(let x=u+.60;x<v-.43;x+=2.23)
      b.box('solid',0xc14c49,...p(x,.46,z+3.92),1.15,.48,.39,-.311)
  }
  for(const [x,w] of [[-684.34,2.49],[-673.18,1.84]]){
    const v=[p(x-w*.5,.30,z+.41),p(x-w*.5,.61,z+1.04),p(x+w*.5,.61,z+1.04),p(x+w*.5,.30,z+.41)]
    b.face('solid',v,0x535753);b.face('solid',v.slice().reverse(),0x545951)
  }
}

function separadorOesteP63Calle100(b,n){
  const p=(x,y,z)=>[x,y,z-.321*(x+675.74)]
  const a=-701.15,e=-651.31,z=-801.54
  for(const [u,v,c] of [[0,1.24,0xb0a79b],[1.24,2.29,0xaa7968]])
    b.face('paving',[p(a,.272,z+u),p(a,.272,z+v),p(e,.272,z+v),p(e,.272,z+u)],c,[0,0,0,v-u,e-a,v-u,e-a,0])
  for(const x of [-690.72,-686.54,-677.67,-672.54,-667.39])
    b.rod('steel',0x737d74,p(x,.25,z+.26),p(x,.81,z+.26),.047,.045,8)
  for(const [x,c] of [[-692.61,0xaa543f],[-684.24,0x597983],[-675.73,0xc2a15e]]){
    for(const s of [-1,1])for(const d of [-1,1])
      b.rod('steel',0x858983,p(x+s*.78,.25,z+1.14+d*.61),p(x+s*.78,2.29,z+1.14+d*.61),.028,.025,7)
    for(const d of [-1,1]){
      const v=[p(x-.85,2.31,z+1.14+d*.65),p(x-.85,2.62,z+1.14),p(x+.85,2.62,z+1.14),p(x+.85,2.31,z+1.14+d*.65)]
      b.face('solid',v,c);b.face('solid',v.slice().reverse(),c)
    }
  }
  b.rod('cement',0x989e93,p(-658.33,.23,z+1.21),p(-658.33,6.15,z+1.21),.11,.064,8)
}

function cartelClusterP62Calle100(T,mats){
  const clave='ClusterOesteP62Calle100'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=1024;c.height=256
    const g=c.getContext('2d')
    g.fillStyle='#cc483e';g.beginPath();g.arc(150,125,73,0,Math.PI*2);g.fill()
    g.fillStyle='#322f2d';g.beginPath();g.arc(166,106,40,0,Math.PI*2);g.fill()
    g.fillStyle='#ebe7dc';g.font='600 173px Arial, sans-serif'
    g.textAlign='center';g.textBaseline='middle';g.fillText('clúster',574,131,711)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=12
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.43})
  }
  return clave
}

function esquinasOesteP62Calle100(b,[id,pisos,,ring],n,T,altura,mats){
  const oficina=id===1508906236,paso=3.15,tono=oficina?0x333a3a:0xe1ddd2
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const [cx,cz]=ring.reduce(([a,e],[x,z])=>[a+x/ring.length,e+z/ring.length],[0,0])
  const base=altura(cx,cz),P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.04)),z]
  for(const [escala,desde,hasta] of oficina?[[1,0,pisos]]:[[1,0,1],[1,1,pisos-1],[.86,pisos-1,pisos]]){
    const r=ring.map(([x,z])=>[cx+(x-cx)*escala,cz+(z-cz)*escala]),H=hasta*paso+.22
    for(let i=0;i<r.length;i++){
      const [x,z]=r[i],[X,Z]=r[(i+giro+r.length)%r.length],l=Math.hypot(X-x,Z-z)
      if(l<.08)continue
      const p=(u,y,d=0)=>P(x+(u*(X-x)+d*(Z-z))/l,y,z+(u*(Z-z)-d*(X-x))/l)
      const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
      const calle=oficina?X-x>24&&Math.max(z,Z)<-760:x-X>21&&Math.max(z,Z)>-855
      const esquina=!oficina&&!calle&&l>11&&Z-z>11&&Math.max(x,X)>-671
      f('solid',tono,0,l,desde?desde*paso:-.22,H)
      if(l<2.2)continue
      for(let k=desde;k<hasta;k++){
        const y=k*paso,a=.15,e=l-.16
        f('steel',oficina?0x566061:0x747973,a,e,y+.49,y+2.73,.069)
        f('glass',oficina?0x273638:k===0?0x2d3735:0x414f50,a+.037,e-.039,y+.58,y+2.67,.098)
        for(let u=.82;u<e-.013;u+=n===2?1.42:2.21)
          f('steel',0x777e76,u,u+.047,y+.57,y+2.69,.118)
        if(oficina||(!calle&&!esquina)||k===0)continue
        const N=Math.ceil(l/2.9)
        const banda=(j,h,d)=>p(.07+(l-.14)*j/N,h,d+.42*Math.sin(Math.PI*j/N))
        for(let j=0;j<N;j++){
          b.face('solid',[banda(j,y+.22,.42),banda(j,y+.62,.42),banda(j+1,y+.62,.42),banda(j+1,y+.22,.42)],tono)
          b.face('cement',[banda(j,y+.62,.04),banda(j,y+.62,.42),banda(j+1,y+.62,.42),banda(j+1,y+.62,.04)],0xbeb7a7)
          b.face('glass',[banda(j,y+.64,.436),banda(j,y+1.39,.436),banda(j+1,y+1.39,.436),banda(j+1,y+.64,.436)],0x727e79)
        }
      }
      if(oficina&&(calle||z-Z>22)){
        for(let u=1.29,j=0;u<l-2.5;u+=n===2?2.89:3.86,j++){
          const q=(k,s)=>p(u+.69*Math.sin(k*.465+j*.73)+s,3.26+k*(H-3.52)/14,.184)
          for(let k=0;k<14;k++)b.face('solid',[q(k,-.116),q(k+1,-.116),q(k+1,.116),q(k,.116)],0xd2d5ca)
        }
      }
      if(oficina&&calle){
        for(const [a,e,c] of [[.08,.25,0xb1a374],[.255,.39,0x597a70],[.44,.59,0x8b5a50]]){
          const v=[p(l*a,3.18,.06),p(l*a,2.87,.77),p(l*e,2.87,.77),p(l*e,3.18,.06)]
          b.face('solid',v,c);b.face('solid',v.slice().reverse(),c)
        }
        f('solid',0x3b413e,l*.09,l*.51,H-3.29,H-.30,.238)
        f('solid',0x9d9e94,l*.22,l*.47,H-2.98,H-2.83,.258)
        const m=cartelClusterP62Calle100(T,mats)
        if(m)b.face(m,[p(l*.10,H-2.93,.277),p(l*.10,H-.62,.277),p(l*.50,H-.62,.277),p(l*.50,H-2.93,.277)],
          0xffffff,[1,0,1,1,0,1,0,0])
      }
      if(calle&&!oficina){
        f('solid',0xbfc0b2,.04,l-.044,H-.05,H+.24,.395)
        if(desde===pisos-1){
          f('solid',0xdbd4c2,.06,l-.06,H-.13,H+.29,.453)
          const a=l*.19,e=l*.44,y=desde*paso+.29
          f('glass',0x667773,a,e,y,y+2.71,.49)
          for(let q=a+.19;q<e-.17;q+=1.08)f('steel',0xa3a89b,q,q+.045,y,y+2.71,.512)
          for(const q of [a,e]){
            const v=[p(q,y,.111),p(q,y,.49),p(q,y+2.71,.49),p(q,y+2.71,.111)]
            b.face('glass',v,0x667773);b.face('glass',v.slice().reverse(),0x667773)
          }
        }
        if(!desde)for(const u of [l*.12,l*.51,l*.86]){
          const a=u-.91,e=u+.91
          const alero=[p(a,2.93,.05),p(a,2.93,1.44),p(e,2.93,1.44),p(e,2.93,.05)]
          b.face('cement',alero,0xd0cfc4);b.face('cement',alero.slice().reverse(),0xd0cfc4)
          f('solid',0xdcdad1,a,e,2.93,3.11,1.44)
          b.box('cement',0xa6a89a,...p(u,.36,.98),1.29,.30,.57,0)
          b.rod('solid',0x637854,p(u,.44,.98),p(u+.08,.81,1.01),.24,.12,8)
        }
      }
    }
    for(const tri of T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>P(r[i][0],H,r[i][1])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0x9b9d91)
    }
    if(!oficina&&hasta===pisos){
      for(const [dx,dz,ancho,fondo] of [[-11.5,4.31,5.78,3.64],[12.68,-4.15,6.48,3.90]])
        b.box('cement',0xd0d0c6,...P(cx+dx,H+.63,cz+dz),ancho,1.26,fondo,-.312)
    }
  }
}

function rótuloAlemanaP62(T,mats){
  const clave='AlemanaCalle100P62'
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas');c.width=640;c.height=150
  const g=c.getContext('2d'),map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=10
  g.fillStyle='#a43338';g.fillRect(0,0,640,150)
  if(typeof Image==='function'){
    const im=new Image()
    im.onload=()=>{g.drawImage(im,12,1,616,148);map.needsUpdate=true}
    im.src='data:image/jpeg;base64,'+[
      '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'
    ].join('')
  }
  mats[clave]=new T.MeshBasicMaterial({map})
  return clave
}

function frentesP61Calle100(b,[id,pisos,,ring],n,T,altura,mats){
  const beige=id===1771906260,tono=beige?0xcac0ae:0xb17a5e,paso=3.12
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const [cx,cz]=ring.reduce(([a,e],[x,z])=>[a+x/ring.length,e+z/ring.length],[0,0])
  const base=altura(cx,cz),P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.04)),z]
  for(const [escala,desde,hasta] of beige?[[1,0,4],[.77,4,5]]:[[1,0,pisos]]){
    const r=ring.map(([x,z])=>[cx+(x-cx)*escala,cz+(z-cz)*escala]),H=hasta*paso+.19
    for(let i=0;i<r.length;i++){
      const [x,z]=r[i],[X,Z]=r[(i+giro+r.length)%r.length],l=Math.hypot(X-x,Z-z)
      if(l<.08)continue
      const p=(u,y,d=0)=>P(x+(u*(X-x)+d*(Z-z))/l,y,z+(u*(Z-z)-d*(X-x))/l)
      const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
      const calle=x-X>(beige?11:7)&&z>-858
      f('solid',tono,0,l,desde?desde*paso:-.21,H)
      if(!beige)for(let y=.28;y<H-.13;y+=n===2?.247:.48)
        f('solid',0xbd8d74,.041,l-.042,y,y+.012,.018)
      if(l<2.1)continue
      for(let k=desde;k<hasta;k++){
        if(k===0&&calle)continue
        const y=k*paso,a=.19,e=l-.19
        f('steel',beige?0x9c9b8f:0x555850,a,e,y+.64,y+2.49,.076)
        f('glass',beige?0x607170:0x4b5958,a+.063,e-.063,y+.73,y+2.42,.111)
        for(let u=.52;u<l-.28;u+=n===2?1.26:1.89){
          f('steel',beige?0xa7a99d:0x686e66,u,u+.048,y+.72,y+2.45,.138)
          if(beige&&u+.73<l-.21)f('steel',0xa5aa9f,u+.56,u+.584,y+.73,y+2.44,.140)
        }
        if(beige&&!desde)f('solid',tono,.15,l-.15,y+.54,y+.88,.145)
        if(calle||beige){
          const borde=beige?.38:.29
          f(beige?'solid':'steel',beige?tono:0x75736b,.04,l-.04,y+.37,y+.64,borde)
          const v=[p(.05,y+.64,.09),p(.05,y+.64,borde),p(l-.05,y+.64,borde),p(l-.05,y+.64,.09)]
          b.face('cement',v,beige?0xc5bfb1:0x85837a)
        }
      }
      if(calle&&!desde&&beige){
        f('solid',0x8b8272,.10,l-.11,.24,2.80,.070)
        f('glass',0x5b6c64,l*.66,l*.94,.44,2.57,.109)
        for(let u=l*.67;u<l*.93;u+=.80)f('steel',0x8d9588,u,u+.054,.41,2.61,.152)
        for(const [a,e] of [[l*.05,l*.55],[l*.72,l*.98]]){
          f('cement',0xa59784,a,e,.24,.51,1.84)
          for(let u=a+.07;u<e;u+=.185)b.rod('steel',0x4c534a,p(u,.48,1.84),p(u,1.59,1.84),.022,.019,7)
          b.rod('steel',0x4c534a,p(a,1.58,1.84),p(e,1.58,1.84),.033,.030,8)
          b.rod('steel',0x53584e,p(a+.29,.27,1.12),p(a+.29,1.97,1.12),.036,.032,8)
          b.rod('solid',0xe3dfd4,p(a+.29,1.99,1.12),p(a+.29,2.23,1.12),.15,.12,10)
        }
      }
      if(calle&&!desde&&!beige){
        f('glass',0x4c5a55,.21,l-.23,.33,2.65,.115)
        for(let u=.43;u<l-.24;u+=1.49)f('steel',0x554e48,u,u+.055,.34,2.66,.148)
        const a=l*.31,e=l*.66,rótulo=rótuloAlemanaP62(T,mats)
        f('solid',0x9d443d,a,e,2.81,3.13,.185)
        if(rótulo&&x<-634.1&&x>-635&&X<-641)b.face(rótulo,[p(l*.08,3.14,.209),p(l*.08,3.99,.209),
          p(l*.60,3.99,.209),p(l*.60,3.14,.209)],0xffffff,[1,0,1,1,0,1,0,0])
        f('solid',0x99423b,a,a+.18,.30,2.83,.177)
        f('solid',0x99423b,e-.18,e,.30,2.83,.177)
        const v=[p(a,3.11,.15),p(a,2.73,.84),p(e,2.73,.84),p(e,3.11,.15)]
        b.face('solid',v,0x99403a);b.face('solid',v.slice().reverse(),0x7e3d35)
        f('solid',0x943e36,a,e,2.59,2.74,.847)
      }
    }
    for(const tri of T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>P(r[i][0],H,r[i][1])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0x9b9b8e)
    }
  }
}

function señalGrúaP69Calle100(T,mats){
  const clave='GruasCranesP69Calle100'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=960;c.height=190
    const g=c.getContext('2d')
    g.fillStyle='#383d39';g.fillRect(0,0,960,190)
    g.fillStyle='#f0eee5';g.font='900 116px Arial, sans-serif';g.textBaseline='middle';g.textAlign='center'
    g.fillText('GRÚAS CRANES',480,97,916)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function oficinasPuenteP69Calle100(b,[id,pisos,,ring],n,T,altura){
  const alta=id===2109711251,blanco=id===1916834790,pantalla=id===580948235
  const residencial=id===1744534115
  const tono=blanco?0xd7d6cc:0xaa7258,paso=3.12,cantidad=alta?8:residencial?7:pisos,H=cantidad*paso+.19
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const [cx,cz]=ring.reduce(([a,e],[x,z])=>[a+x/ring.length,e+z/ring.length],[0,0])
  const base=altura(cx,cz),P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.13)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.08)continue
    const p=(u,y,d=0)=>P(x+(u*(X-x)+d*(Z-z))/l,y,z+(u*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    f(blanco?'cement':'clay',tono,0,l,-.24,H)
    if(l<2.2)continue
    const calle=alta&&x-X>11&&z>-811
    for(let k=0;k<cantidad;k++){
      const y=k*paso+.57
      if(blanco){
        for(let u=.44;u<l-.59;u+=2.08){
          const e=Math.min(u+1.1,l-.11)
          f('solid',0xe3e0d5,u-.067,e+.061,y-.067,y+1.71,.067)
          f('glass',0x6f7e7b,u,e,y,y+1.63,.098)
        }
      }else{
        const a=calle?3.38:.23
        f('steel',0xa4a59a,a-.06,l-.17,y-.057,y+1.66,.070)
        f('glass',0x596764,a,l-.22,y,y+1.57,.098)
        f('solid',0xb3ae9f,a-.10,l-.13,y-.10,y+.037,.114)
        for(let u=a+.50;u<l-.20;u+=n===2?1.32:1.91)
          f('steel',0x969f98,u,u+.056,y+.038,y+1.58,.12)
      }
    }
    if(calle){
      f('glass',0x384e53,.094,2.66,.23,H-.36,.142)
      f('solid',0xbb9c55,2.67,3.16,.27,H-.16,.157)
      for(let k=1;k<cantidad;k++)f('steel',0x626d6c,.10,2.61,k*paso+.06,k*paso+.17,.167)
      for(let u=3.42;u<l-1.8;u+=2.47){
        const e=Math.min(u+2.21,l-.12)
        const lona=[p(u,2.76,.13),p(u,2.43,1.29),p(e,2.43,1.29),p(e,2.76,.13)]
        b.face('solid',lona,0x9f4338);b.face('solid',lona.slice().reverse(),0x9f4338)
        f('solid',0x9d4237,u,e,2.31,2.43,1.295)
      }
    }
    if(pantalla&&x-X>7&&l>13&&z>-893){
      const y=8.43,a=l*.24,e=l*.60
      f('steel',0x58615e,a-.12,e+.13,y-.09,y+4.21,.13)
      f('solid',0xb77d9a,a,e,y,y+4.10,.172)
      f('solid',0x728dad,a+.05,a+(e-a)*.48,y+.06,y+2.52,.179)
      f('solid',0xdcd8d3,a+(e-a)*.49,e-.04,y+.10,y+.86,.186)
    }

  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(ring[i][0],H,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x979b91)
  }
  if(alta)for(const dx of [-1.8,1.3])b.rod('steel',0x727970,P(cx+dx,H,cz),P(cx+dx,H+2.3,cz),.033,.024,8)
}

function oficinasRampaP67Calle100(b,[id,pisos,,ring],n,T,altura){
  const norte=id===390756467,verde=id===1787609395,paso=3.17
  const tono=norte?0x454e4e:verde?0x596860:0x545a58
  pisos=norte?11:8
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const [cx,cz]=ring.reduce(([a,e],[x,z])=>[a+x/ring.length,e+z/ring.length],[0,0])
  const base=altura(cx,cz),P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.16)),z]
  for(const [s,k0,k1] of norte?[[1,0,pisos],[.79,pisos,pisos+1]]:[[1,0,pisos]]){
    const r=ring.map(([x,z])=>[cx+(x-cx)*s,cz+(z-cz)*s]),H=k1*paso+.19
    for(let i=0;i<r.length;i++){
      const [x,z]=r[i],[X,Z]=r[(i+giro+r.length)%r.length],l=Math.hypot(X-x,Z-z)
      if(l<.08)continue
      const p=(u,y,d=0)=>P(x+(u*(X-x)+d*(Z-z))/l,y,z+(u*(Z-z)-d*(X-x))/l)
      const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
      f('solid',tono,0,l,k0?k0*paso:-.26,H)
      if(l<2.1)continue
      if(k0){
        f('solid',0x353f40,.08,l-.08,H-.25,H+.06,.069)
        continue
      }
      for(let k=k0;k<k1;k++){
        const y=k*paso,a=.15,e=l-.15
        f('glass',norte?0x537076:verde?0x52746e:0x4d5959,a,e,y+.54,y+2.85,.086)
        f('steel',norte?0x84928b:0x7b8178,a,e,y+.50,y+.65,.119)
        f('steel',norte?0x778882:0x727871,a,e,y+2.76,y+2.87,.129)
        for(let u=a+.59;u<e-.052;u+=norte?(n===2?.61:1.02):verde?(n===2?.79:1.38):(n===2?1.21:1.93))
          f('steel',verde?0x82938b:0x778682,u,u+.049,y+.58,y+2.79,.13)
        if(!norte&&!verde){
          f('cement',0x737875,a,e,y+2.87,y+3.11,.178)
          for(let u=a+1.55;u<e-.39;u+=4.62)
            f('steel',0x777e7c,u,u+.39,y+.62,y+2.78,.153)
        }
      }
      if(norte&&X-x>19&&Math.min(z,Z)>-822){
        f('clay',0xaa765b,l*.85,l-.03,.26,H-.245,.197)
        f('solid',0x444b48,.04,l-.035,H-.22,H+.061,.45)
      }
      if(l>6&&!norte&&!verde){
        f('cement',0x666d6b,.05,l-.05,H-.13,H+.18,.91)
        const v=[p(.05,H+.18,.04),p(.05,H+.18,.91),p(l-.05,H+.18,.91),p(l-.05,H+.18,.04)]
        b.face('cement',v,0x878e87)
      }
    }
    for(const tri of T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>P(r[i][0],H,r[i][1])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0x90978f)
    }
  }
}

function equipoRampaP67Calle100(b,n,T,mats){
  const p=(x,y,z)=>[-807.35+.97*x+.243*z,y,-805.48-.243*x+.97*z]
  const gira=-.245
  const a=-7.20,e=6.80,z=1.78
  const puntos=[[.22,-.33],[.51,-.30],[1.01,-.125],[1.01,.125],[.51,.30],[.22,.33]]
  for(const [ini,fin] of [[a,-3.78],[-3.73,-.32],[-.27,3.17],[3.22,e]]){
    for(let i=0;i<puntos.length-1;i++){
      const [y,d]=puntos[i],[h,j]=puntos[i+1]
      const v=[p(ini,y,z+d),p(ini,h,z+j),p(fin,h,z+j),p(fin,y,z+d)]
      b.face('cement',v,0xa4a39a);b.face('cement',v.slice().reverse(),0xa4a39a)
    }
    for(let u=ini+.18;u<fin-.09;u+=n===2?.63:1.02)
      b.rod('steel',0xd1ad40,p(u,.98,z),p(u,1.49,z),.025,.024,7)
    b.rod('steel',0xd6b64b,p(ini,1.45,z),p(fin,1.45,z),.034,.034,8)
  }
  b.face('paving',[p(a,.269,z+.36),p(a,.269,z+1.65),p(e,.269,z+1.65),p(e,.269,z+.36)],0x9e6a57,
    [0,0,0,1.29,e-a,1.29,e-a,0])
  b.box('steel',0x525952,...p(-.38,.58,-.18),3.13,.44,1.28,gira)
  b.box('solid',0xd5d5ca,...p(.77,1.01,-.19),1.02,.62,1.19,gira)
  b.box('glass',0x60726c,...p(.96,1.24,.17),.72,.36,.52,gira)
  b.box('steel',0x878a7d,...p(-.62,.94,-.19),1.72,.34,1.11,gira)
  const marca=señalGrúaP69Calle100(T,mats)
  if(marca){
    const v=[p(.14,.79,.378),p(.14,1.09,.378),p(-1.40,1.09,.378),p(-1.40,.79,.378)]
    b.face(marca,v,0xffffff,[1,0,1,1,0,1,0,0])
  }
  for(const x of [-1.47,.49])for(const d of [-.74,.53])
    b.rod('solid',0x3c403a,p(x,.43,d),p(x,.43,d+(d<0?-.17:.17)),.28,.28,10)
  for(const [u,y,d,h,w] of [[-1.21,1.28,-1.68,3.47,.21],[-1.68,3.47,-2.38,6.69,.15],[-2.38,6.69,-3.14,9.51,.10]])
    b.rod('steel',0xc4c8c2,p(u,y,-.22),p(d,h,-.35),w,w*.76,4)
  b.rod('steel',0x585d54,p(-3.14,9.50,-.35),p(-3.14,8.18,-.35),.013,.013,7)
  b.rod('steel',0x565e56,p(-3.14,8.19,-.35),p(-3.10,8.04,-.32),.041,.023,8)
  for(const [u,d] of [[3.16,-.46],[5.47,-.82]]){
    b.box('steel',0xbba049,...p(u,1.03,d),2.05,1.58,1.36,gira)
    b.box('steel',0xd3ae4c,...p(u,1.85,d),2.09,.10,1.41,gira)
    for(const x of [-.87,-.45,0,.45,.87])
      b.rod('steel',0xa68c42,p(u+x,.31,d+.69),p(u+x,1.76,d+.69),.025,.025,7)
  }
  for(const [u,y,d] of [[-4.59,.57,-.42],[-5.41,.57,-.42],[-4.99,1.22,-.42]]){
    const A=p(u,y,d-.47),B=p(u,y,d+.47)
    b.rod('cement',0x878982,A,B,.355,.355,10)
    b.rod('solid',0x4b514d,B,p(u,y,d+.482),.241,.241,10)
  }
  const poste=p(6.12,.23,1.26)
  b.rod('steel',0x797d73,poste,p(6.12,2.28,1.26),.033,.027,8)
  b.box('steel',0xcdad44,...p(6.13,1.88,1.27),.90,.40,.046,gira)
  for(const u of [5.82,6.08,6.34]){
    b.rod('solid',0x393b34,p(u,1.75,1.24),p(u+.102,1.88,1.24),.025,.025,6)
    b.rod('solid',0x393b34,p(u+.102,1.88,1.24),p(u,2.01,1.24),.025,.025,6)
  }
}

function obraRampaP66Calle100(b,n,T,mats){
  const clave='GrafitiObraP66Calle100'
  if(mats&&typeof document!=='undefined'&&!mats[clave]){
    const c=document.createElement('canvas');c.width=960;c.height=128
    const g=c.getContext('2d');g.lineCap='round';g.lineJoin='round'
    const trazos=[
      ['#456b83',[[29,83],[74,43],[111,69],[135,28],[190,71],[222,45],[273,75]]],
      ['#65636b',[[381,92],[416,51],[456,74],[471,38],[518,69],[557,36],[577,83],[606,56]]],
      ['#69888c',[[659,88],[713,57],[747,86],[760,38],[809,68],[840,39],[872,77],[925,66]]]
    ]
    for(const [tinta,pts] of trazos){
      g.beginPath();g.moveTo(...pts[0])
      for(const punto of pts.slice(1))g.lineTo(...punto)
      g.strokeStyle='#44464a';g.lineWidth=14;g.stroke()
      g.strokeStyle=tinta;g.lineWidth=9;g.stroke()
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.38})
  }
  const sur=(x,y,d)=>[x,y,-769.44-.244*(x+780)+d]
  for(const [a,e] of [[-791.75,-787.6],[-787.55,-783.36],[-783.31,-779.12],[-779.07,-774.89],[-774.84,-770.68]]){
    const v=[sur(a,.25,0),sur(a,1.47,0),sur(e,1.47,0),sur(e,.25,0)]
    b.face('solid',v,0xc7c6bb);b.face('solid',v.slice().reverse(),0xb0b1a8)
    if(mats?.[clave]){
      const u=(a+792)/22,w=(e+792)/22
      b.face(clave,[sur(a,.45,-.02),sur(a,1.11,-.02),sur(e,1.11,-.02),sur(e,.45,-.02)],
        0xffffff,[u,0,u,1,w,1,w,0])
    }
    b.rod('steel',0x767970,sur(a,.22,0),sur(a,1.53,0),.041,.038,8)
    for(let x=a+.49;x<e-.07;x+=n===2?.50:1.02)
      b.rod('steel',0xb5b7ac,sur(x,.24,.027),sur(x,1.45,.027),.022,.020,7)
  }
  const borde=(x,y,d)=>[x,y,-801.95-.248*(x+780)+d]
  for(const [a,e] of [[-793.1,-787.19],[-786.93,-780.21]]){
    b.face('paving',[borde(a,.272,-.92),borde(a,.272,.19),borde(e,.272,.19),borde(e,.272,-.92)],0xa8816d,
      [0,0,0,1.11,e-a,1.11,e-a,0])
    const v=[borde(a,.25,-1.05),borde(a,1.29,-1.05),borde(e,1.29,-1.05),borde(e,.25,-1.05)]
    b.face('solid',v,0x587e94);b.face('solid',v.slice().reverse(),0x4b6d81)
    for(let x=a+.15;x<e;x+=n===2?.54:.88)
      b.rod('steel',0xa89b65,borde(x,.22,-1.06),borde(x,1.46,-1.06),.028,.026,8)
    b.rod('steel',0xab9e61,borde(a,1.43,-1.06),borde(e,1.43,-1.06),.037,.033,8)
  }
  const caseta=(x,y,d)=>sur(x,y,d+1.62),c=-783
  b.box('solid',0x50758e,...caseta(c,1.32,0),1.46,2.09,.97,-.244)
  b.box('steel',0x6a818b,...caseta(c,2.42,0),1.56,.13,1.06,-.244)
  b.box('glass',0x697e79,...caseta(c,1.52,-.495),.69,.57,.019,-.244)
  for(const [x,z] of [[-791.46,-801.19],[-772.72,-769.16]]){
    b.rod('steel',0x777f78,[x,.228,z],[x,5.92,z],.098,.071,10)
    for(const d of [-1,1]){
      const p=[x+d*1.38,6.06,z]
      b.rod('steel',0x777f78,[x,5.66,z],p,.042,.032,9)
      b.box('steel',0x535952,p[0],6.10,z,.39,.12,.22,0)
      b.box('solid',0xcbc7ad,p[0],6.03,z,.26,.025,.14,0)
    }
  }
}

function barandaSuperiorP68Calle100(b,n,altura,T,mats){
  const marca='GrafitiPuenteP68Calle100',señal='SeñalObraP68Calle100'
  if(mats&&typeof document!=='undefined'&&!mats[marca]){
    for(const [clave,h] of [[marca,120],[señal,410]]){
      const c=document.createElement('canvas');c.width=clave===marca?960:340;c.height=h
      const g=c.getContext('2d')
      if(clave===marca){
        g.lineCap='round';g.lineJoin='round'
        const trazos=[
          ['#d3cdc0',[[30,80],[79,35],[115,73],[166,33],[220,81],[274,48],[312,76]]],
          ['#547a90',[[341,92],[381,46],[414,82],[454,52],[492,90],[533,43],[585,77]]],
          ['#756762',[[636,87],[682,41],[720,73],[761,44],[791,84],[839,41],[925,77]]]
        ]
        for(const [color,pts] of trazos){
          g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p)
          g.strokeStyle='#4a4c49';g.lineWidth=15;g.stroke()
          g.strokeStyle=color;g.lineWidth=8;g.stroke()
        }
      }else{
        const p=(...v)=>{g.beginPath();g.moveTo(...v[0]);for(const a of v.slice(1))g.lineTo(...a);g.closePath();g.fill()}
        g.fillStyle='#473b32';p([170,3],[331,161],[170,319],[9,161])
        g.fillStyle='#ce884c';p([170,12],[321,161],[170,310],[19,161])
        g.strokeStyle='#504237';g.lineWidth=16;g.lineCap='round'
        g.beginPath();g.moveTo(156,123);g.lineTo(191,166);g.lineTo(217,180)
        g.moveTo(190,165);g.lineTo(176,217);g.moveTo(190,166);g.lineTo(217,220);g.moveTo(213,155);g.lineTo(256,211);g.stroke()
        g.fillStyle='#504237';g.beginPath();g.arc(143,98,15,0,Math.PI*2);g.fill()
        p([239,212],[256,188],[278,211],[297,221],[232,221])
        g.fillRect(21,328,298,73);g.fillStyle='#d99b62';g.fillRect(28,335,284,59)
        g.fillStyle='#3b3430';g.font='bold 44px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle'
        g.fillText('A 100 m',170,365)
      }
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
      mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.42})
    }
  }
  const eje=[[-830.868,-770.708,3.43],[-834.699,-769.669,3.81],[-838.529,-768.629,4.18],[-842.36,-767.59,4.536],[-846.191,-766.551,4.872],[-850.021,-765.511,5.184],[-853.852,-764.472,5.466],[-857.683,-763.433,5.712],[-861.513,-762.393,5.919]]
  const oeste=[[-853.852,-764.472,5.466],[-857.683,-763.433,5.712],[-861.513,-762.393,5.919],
    [-865.344,-761.354,6.08],[-869.174,-760.314,6.19],[-873.005,-759.275,6.245],[-876.836,-758.236,6.25],
    [-880.666,-757.196,6.25],[-884.497,-756.157,6.25],[-888.328,-755.118,6.25],[-892.158,-754.078,6.25],
    [-895.989,-753.039,6.25],[-899.819,-751.999,6.25],[-903.65,-750.96,6.25]]
  const estación=(j,d,h,nodos=eje)=>{
    const [x,z,y]=nodos[j],[a,e]=nodos[j-1],[A,E]=nodos[j+1],l=Math.hypot(A-a,E-e)
    const X=x-d*(E-e)/l,Z=z+d*(A-a)/l
    return [X,altura(x,z)+y+.186+h-altura(X,Z),Z]
  }
  for(let j=1;j<eje.length-2;j++){
    for(const h of [.668,.927])
      b.rod('steel',0xbaa055,estación(j,4.881,h),estación(j+1,4.881,h),.054,.054,8)
    if(j>=2&&j<6&&mats?.[marca]){
      const u=1-(j-2)/4,v=1-(j-1)/4
      b.face(marca,[estación(j,4.672,.063),estación(j,4.672,.434),estación(j+1,4.672,.434),estación(j+1,4.672,.063)],
        0xffffff,[u,0,u,1,v,1,v,0])
    }
  }
  for(let j=1;j<oeste.length-2;j++){
    for(const h of [.668,.927])
      b.rod('steel',0xbaa055,estación(j,4.881,h,oeste),estación(j+1,4.881,h,oeste),.054,.054,8)
    if(j>=6&&j<=8&&mats?.[marca]){
      const u=.48+.155*(j-6),v=u+.155
      b.face(marca,[estación(j,4.672,.071,oeste),estación(j,4.672,.364,oeste),
        estación(j+1,4.672,.364,oeste),estación(j+1,4.672,.071,oeste)],
        0xc2bfb4,[u,0,u,1,v,1,v,0])
    }
    if(j>=5&&j<=11&&j%2===0){
      const [x,y,z]=estación(j,-4.59,.25,oeste)
      b.box('solid',0xd59a57,x,y,z,.146,.084,.062,.265)
    }
  }
  const [x,y,z]=estación(5,5.065,.47)
  b.rod('steel',0x71746a,[x,y,z],[x,y+1.53,z],.037,.032,8)
  if(mats?.[señal]){
    const p=(u,v)=>[x+u*.24,y+v,z+u*.97]
    b.face(señal,[p(-.31,.60),p(-.31,1.36),p(.31,1.36),p(.31,.60)],0xffffff,[1,0,1,1,0,1,0,0])
  }
  for(let j=1;j<eje.length-2;j++){
    const a=estación(j,4.54,.017),e=estación(j,5.37,.017)
    const A=estación(j+1,4.54,.017),E=estación(j+1,5.37,.017)
    b.face('cement',[a,e,E,A],0x9b9a8e,[0,0,0,.83,4,.83,4,0])
    const sección=[[5.32,.015],[5.34,.24],[5.45,.53],[5.68,.53],[5.80,.21],[5.81,.015]]
    for(let k=0;k<sección.length-1;k++){
      const [d,h]=sección[k],[D,H]=sección[k+1]
      const v=[estación(j,d,h),estación(j,D,H),estación(j+1,D,H),estación(j+1,d,h)]
      b.face('cement',v,0xb6b5ac); b.face('cement',v.slice().reverse(),0xb6b5ac)
    }
  }
  if(n===2)for(const [j,a] of [[2,-.07],[3,.04],[5,-.02],[6,.09]]){
    const [x,y,z]=estación(j,4.56,.024)
    for(const u of [-.09,0,.075])
      b.rod('solid',0x647557,[x+u,y,z+a],[x+u+.034,y+.102,z+a-.052],.009,.004,6)
  }
}

function separadorYObraP68Calle100(b,T,mats){
  const q=(x,y,d)=>[x,y,-753.80-.263*(x+858)+d]
  const excavación=[[q(-869.2,.082,.52),q(-869.2,.079,1.81),q(-862.38,.086,1.94),q(-862.40,.092,.56)],
    [q(-862.40,.092,.56),q(-862.38,.086,1.94),q(-854.02,.097,1.62),q(-853.76,.102,.45)]]
  for(const v of excavación)b.face('paving',v,0x725e50,[0,0,0,1,7,1,7,0])
  for(const [ini,fin] of [[-869.20,-861.60],[-861.60,-853.88]]){
    const fondo=[q(ini,.16,2.24),q(ini,1.52,2.24),q(fin,1.52,2.24),q(fin,.16,2.24)]
    b.face('solid',fondo,0xa6a69c); b.face('solid',fondo.slice().reverse(),0xa6a69c)
    if(mats?.GrafitiObraP66Calle100){
      const v=[q(fin,.40,2.225),q(fin,1.15,2.225),q(ini,1.15,2.225),q(ini,.40,2.225)]
      b.face('GrafitiObraP66Calle100',v,0xffffff,[0,0,0,1,1,1,1,0])
    }
    for(const x of [ini,fin]){
      b.rod('steel',0x7e8073,q(x,.19,.31),q(x,.86,.31),.026,.024,7)
      b.rod('steel',0x747970,q(x,.15,2.25),q(x,1.55,2.25),.04,.036,7)
    }
    b.rod('solid',0xd0aa48,q(ini,.77,.31),q(fin,.72,.31),.015,.015,6)
  }
  for(const x of [-869.1,-859.7]){
    b.rod('steel',0x80867e,q(x,.24,2.82),q(x,6.53,2.82),.086,.067,9)
    for(const d of [-1,1]){
      b.rod('steel',0x80867e,q(x,6.16,2.82),q(x,6.69,2.82+d*1.22),.039,.032,8)
      b.box('solid',0x585d56,...q(x,6.70,2.82+d*1.25),.23,.10,.41,.26)
    }
  }
  for(const [x,z] of [[-856.9,-802.2],[-872.1,-798.1]]){
    const f=(u,y,d)=>[x+u*.964,y,z-u*.263+d]
    b.rod('steel',0x646963,f(0,.22,0),f(0,6.37,0),.077,.049,8)
    if(x<-870){
      const v=[f(-.31,4.80,0),f(-.31,6.12,0),f(.31,6.12,0),f(.31,4.80,0)]
      b.face('steel',v,0x626967);b.face('steel',v.slice().reverse(),0x626967)
    }else{
      b.rod('steel',0xb3a364,f(-1.67,6.01,0),f(1.83,6.01,0),.063,.055,7)
      b.rod('steel',0xb7a96d,f(0,6.35,0),f(1.81,6.04,0),.033,.029,7)
      b.rod('steel',0x626a61,f(1.45,6.0,0),f(1.45,3.82,0),.011,.011,7)
    }
  }
  const antena=(y,d=0)=>[-886.1+d,y,-815.5]
  b.rod('steel',0x656c64,antena(16.08),antena(19.1),.038,.025,8)
  b.rod('steel',0x656c64,antena(18.17,-.57),antena(18.17,.57),.025,.021,8)
  b.rod('steel',0x777b70,antena(18.48,-.39),antena(18.48,.39),.020,.018,8)
  const malla='MallaAzulObraP68Calle100'
  if(mats&&!mats[malla])mats[malla]=new T.MeshStandardMaterial({color:0x37779d,transparent:true,opacity:.73,side:T.DoubleSide,depthWrite:false})
  const v=[[-869.1,.25,-796.0],[-869.1,1.73,-796.0],[-855.8,1.73,-799.6],[-855.8,.25,-799.6]]
  b.face(mats?.[malla]?malla:'solid',v,0xffffff)
  for(let i=0;i<=6;i++){
    const x=-869.1+i*2.216,z=-796.0-i*.6
    b.rod('steel',0xb7a052,[x,.21,z],[x,1.76,z],.037,.030,8)
  }
}


function alumbradoInferiorP70Calle100(b,altura){
  const nodos=[[-915.142,-747.842],[-918.973,-746.803],[-926.634,-744.724],[-930.464,-743.684]]
  for(const [cx,cz] of nodos){
    const x=cx+.326,z=cz+1.19
    const y=altura(cx,cz)+6.25+.186-1.35-altura(x,z)
    b.box('steel',0x737770,x,y-.052,z,.54,.105,.24,.265)
    b.box('solid',0xd2c8a8,x,y-.116,z,.438,.028,.162,.265)
    for(const dx of [-.20,.20]){
      const X=x+dx,Z=z-.266*dx
      b.rod('steel',0x6d7168,[X,y-.039,Z],[X,y+.13,Z],.018,.015,7)
    }
  }
  for(const [x,z] of [[-897.039,-756.909],[-900.740,-736.446]]){
    const a=x-.613
    b.face('solid',[[a,1.90,z+.21],[a,2.23,z+.21],[a,2.23,z-.21],[a,1.90,z-.21]],0xd7d1bd)
  }
}

function intradosP70Calle100(b,altura){
  // La Autopista pasa por debajo. El cierre y la franja ajardinada de la
  // panorámica cruzaban las calzadas hacia el norte en la geometría del juego.
  // Los dos tableros y sus vigas ya existen. Las juntas y manchas quedan debajo del intradós.
  const techo=(cx,cz,u,d,h)=>{
    const x=cx+u*.965+d*.262,z=cz-u*.262+d*.965
    return [x,altura(cx,cz)+6.25+.186+h-altura(x,z),z]
  }
  for(const [cx,cz] of [[-915.142,-747.842],[-922.803,-745.763],[-930.464,-743.684]]){
    const p=(u,d,h)=>techo(cx,cz,u,d,h)
    const junta=[p(-.043,-3.5,-.923),p(.043,-3.5,-.923),p(.043,3.5,-.923),p(-.043,3.5,-.923)]
    b.face('cement',junta,0x78766f);b.face('cement',junta.slice().reverse(),0x78766f)
    for(const d of [-2.88,.72,2.74]){
      const veta=[p(-.13,d,-.927),p(.71,d-.08,-.928),p(1.65,d+.072,-.929),p(-.10,d+.11,-.928)]
      b.face('cement',veta,0x8c8980);b.face('cement',veta.slice().reverse(),0x8c8980)
    }
  }
}

function barandaP71Calle100(b,n,altura,T,mats){
  const clave='TrazosAutopistaP71Calle100'
  if(mats&&typeof document!=='undefined'&&!mats[clave]){
    const c=document.createElement('canvas');c.width=768;c.height=110
    const g=c.getContext('2d');g.lineJoin='round';g.lineCap='round'
    for(const [c,p] of [['#322d31',[[45,72],[77,40],[103,81],[147,25],[183,71],[231,42],[268,80],[313,49]]],
      ['#733949',[[351,83],[394,38],[420,64],[467,29],[516,78],[550,42],[584,71],[641,31],[717,77]]]]){
      g.beginPath();g.moveTo(...p[0]);for(const q of p.slice(1))g.lineTo(...q)
      g.strokeStyle='#494446';g.lineWidth=14;g.stroke()
      g.strokeStyle=c;g.lineWidth=9;g.stroke()
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.40})
  }
  const rombo='RomboNaranjaP71Calle100'
  if(mats&&typeof document!=='undefined'&&!mats[rombo]){
    const c=document.createElement('canvas');c.width=128;c.height=128
    const g=c.getContext('2d')
    for(const [r,color] of [[62,'#4a433a'],[55,'#d98346']]){
      g.fillStyle=color;g.beginPath();g.moveTo(64,64-r);g.lineTo(64+r,64)
      g.lineTo(64,64+r);g.lineTo(64-r,64);g.closePath();g.fill()
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    mats[rombo]=new T.MeshBasicMaterial({map,alphaTest:.30})
  }
  const eje=[[-911.311,-748.881],[-915.142,-747.842],[-918.973,-746.803],[-922.803,-745.763],
    [-926.634,-744.724],[-930.464,-743.684],[-934.295,-742.645],[-938.126,-741.606],[-941.956,-740.566],
    [-945.787,-739.527],[-949.618,-738.488],[-953.448,-737.448],[-957.279,-736.409],[-961.109,-735.369],
    [-964.94,-734.33],[-968.771,-733.291],[-972.601,-732.251]]
  const estación=(j,d,h)=>{
    const [x,z]=eje[j],[a,e]=eje[j-1],[A,E]=eje[j+1],l=Math.hypot(A-a,E-e)
    const X=x-d*(E-e)/l,Z=z+d*(A-a)/l
    return [X,altura(x,z)+6.436+h-altura(X,Z),Z]
  }
  for(let j=1;j<eje.length-2;j++){
    for(const h of [.665,.926])b.rod('steel',0xc9ab47,estación(j,4.869,h),estación(j+1,4.869,h),.068,.066,8)
    if(mats?.[clave]&&j>=7&&j<12){
      const u=(j-7)/5,v=(j-6)/5
      b.face(clave,[estación(j,4.674,.063),estación(j,4.674,.432),estación(j+1,4.674,.432),
        estación(j+1,4.674,.063)],0xffffff,[u,0,u,1,v,1,v,0])
    }
    if(j>=6&&j<=13&&j%2===0){
      const q=h=>estación(j,-4.94,h)
      b.rod('steel',0x30465c,q(.48),q(.57),.112,.098,8)
      b.rod('solid',0xb65d49,q(.54),q(1.11),.043,.038,8)
      for(const h of [.66,.84,1.02])b.rod('solid',0xded7c8,q(h),q(h+.066),.044,.043,8)
    }
  }
  for(let j=4;j<13;j++){
    const banda=[estación(j,-5.22,.018),estación(j,-5.83,.018),estación(j+1,-5.83,.018),estación(j+1,-5.22,.018)]
    b.face('cement',banda.slice().reverse(),0x969489,[3.97,0,3.97,.61,0,.61,0,0])
    if(j%2===0){
      const v=[estación(j,-5.63,.027),estación(j,-5.83,.027),estación(j+1,-5.83,.027),estación(j+1,-5.63,.027)]
      b.face('solid',v.slice().reverse(),0xc5a943)
      b.rod('solid',0xc9ab46,estación(j,-5.43,.68),estación(j+1,-5.43,.63),.014,.015,6)
    }
  }
  const p=(u,y)=>estación(u,4.76,y)
  b.rod('steel',0x71776c,p(11,.36),p(11,1.66),.039,.035,8)
  if(mats?.[rombo]){
    const [x,y,z]=p(11,1.42),q=(s,t)=>[x+s*.966,y+t,z-s*.262]
    b.face(rombo,[q(.37,-.37),q(.37,.37),q(-.37,.37),q(-.37,-.37)],0xffffff,[0,0,0,1,1,1,1,0])
  }

}

function cubiertaConjuntoP71Calle100(b,[,pisos,,ring],T,altura){
  const [a,e]=ring.map((p,i)=>[p,ring[(i+1)%ring.length]])
    .reduce((larga,par)=>Math.hypot(par[1][0]-par[0][0],par[1][1]-par[0][1])>Math.hypot(larga[1][0]-larga[0][0],larga[1][1]-larga[0][1])?par:larga)
  const largo=Math.hypot(e[0]-a[0],e[1]-a[1]),u=(e[0]-a[0])/largo,v=(e[1]-a[1])/largo
  const d=([x,z])=>(z-a[1])*u-(x-a[0])*v,distancias=ring.map(d)
  const d0=Math.min(...distancias),d1=Math.max(...distancias),m=(d0+d1)*.5
  const [cx,cz]=ring.reduce(([X,Z],[x,z])=>[X+x/ring.length,Z+z/ring.length],[0,0])
  const base=altura(cx,cz),y=pisos*3.14+.455,tono=0xa36a53
  const P=([x,z],h=0)=>[x,y+base-altura(x,z)+h,z]
  const H=p=>.05+1.92*(1-Math.abs(d(p)-m)/((d1-d0)*.5))
  for(const eq of T.ShapeUtils.triangulateShape(ring.map(q=>new T.Vector2(...q)),[])){
    const tri=eq.map(i=>ring[i])
    for(const signo of [-1,1]){
      const paño=[]
      for(let i=0;i<3;i++){
        const p=tri[i],q=tri[(i+1)%3],a=(d(p)-m)*signo,e=(d(q)-m)*signo
        if(a>=0)paño.push(p)
        if(a*e<0){const t=a/(a-e);paño.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}
      }
      if(paño.length<3)continue
      const [p,q,r]=paño
      const inversa=(q[1]-p[1])*(r[0]-p[0])<(q[0]-p[0])*(r[1]-p[1])
      if(inversa)paño.reverse()
      b.face('clay',paño.map(q=>P(q,H(q))),tono,paño.flatMap(([x,z])=>[x*.34,z*.34]))
    }
  }
  for(let i=0;i<ring.length;i++){
    const p=ring[i],q=ring[(i+1)%ring.length]
    b.face('clay',[P(p),P(p,H(p)),P(q,H(q)),P(q)],tono)
  }
}
function entornoAutopistaP71Calle100(b,n){
  const bici=(x,z,a)=>[x+.96*a,.208,z-.265*a]
  const q=(z,d)=>bici(-974.18+.276*(z+767),z,d)
  b.face('paving',[q(-784,0),q(-751,0),q(-751,1.55),q(-784,1.55)],0x854e55,[0,0,0,10,1.55,10,1.55,0])
  const poste=[-999.32,-708.80],P=(x,y,z)=>[poste[0]+x,y,poste[1]+z]
  const esquinas=[[-1.60,-1.55],[1.60,-1.55],[1.60,1.55],[-1.60,1.55]]
  const anchos=[1,.79,.54,.35,.28],altos=[.18,4.85,10.25,15.9,20.54]
  const punto=(i,k)=>P(esquinas[i][0]*anchos[k],altos[k],esquinas[i][1]*anchos[k])
  for(let k=0;k<altos.length-1;k++)for(let i=0;i<4;i++){
    const j=(i+1)%4
    b.rod('steel',0x737d77,punto(i,k),punto(i,k+1),.059,.041,7)
    b.rod('steel',0x78837b,punto(i,k+1),punto(j,k+1),.041,.031,7)
    b.rod('steel',0x7d877e,punto(i,k),punto(j,k+1),.028,.025,6)
    if(n===2)b.rod('steel',0x7d877e,punto(j,k),punto(i,k+1),.026,.025,6)
  }
  for(const h of [14.2,17.4,20.0]){
    b.rod('steel',0x707a74,P(-2.84,h,0),P(2.84,h,0),.055,.051,7)
    for(const d of [-2.58,2.58]){
      b.rod('steel',0x79837a,P(d,h,0),P(0,h+1.4,0),.036,.027,7)
      b.rod('steel',0x777d76,P(d,h-.21,0),P(d-2,h-1.14,14),.014,.014,6)
      b.rod('steel',0x777d76,P(d-2,h-1.14,14),P(d-5,h-1.67,34),.014,.014,6)
    }
  }
  const qV=(x,y,z)=>[-964.18+x,y,-705.20+z]
  b.rod('steel',0x6c746d,qV(0,.23,0),qV(0,7.45,0),.155,.128,10)
  b.box('steel',0x858983,...qV(0,7.99,0),5.44,2.08,.152,.265)
  b.rod('steel',0x666e64,qV(-1.91,7.12,-.53),qV(1.91,8.77,.53),.043,.043,8)
}

function bordeParqueP72Calle100(b,n,altura,T,mats){
  const eje=[[-957.279,-736.409,6.25],[-961.109,-735.369,6.25],[-964.94,-734.33,6.25],[-968.771,-733.291,6.25],[-972.601,-732.251,6.25],[-976.432,-731.212,6.25],[-980.263,-730.173,6.25],[-984.093,-729.133,6.25],[-987.924,-728.094,6.25],[-991.754,-727.054,6.24],[-995.585,-726.015,6.175],[-999.416,-724.976,6.055],[-1003.246,-723.936,5.886],[-1007.077,-722.897,5.673],[-1010.908,-721.858,5.42]]
  const P=(i,d,h)=>{
    const [x,z,y]=eje[i],a=eje[i-1],e=eje[i+1]
    const u=e[0]-a[0],v=e[1]-a[1],l=Math.hypot(u,v)
    const X=x-d*v/l,Z=z+d*u/l
    return [X,y+altura(x,z)+.186+h-altura(X,Z),Z]
  }
  const grafiti='HormigónPintadoP72Calle100'
  if(mats&&typeof document!=='undefined'&&!mats[grafiti]){
    const c=document.createElement('canvas');c.width=1024;c.height=104
    const g=c.getContext('2d')
    g.fillStyle='#99968f';g.fillRect(0,0,c.width,c.height)
    for(let i=0;i<32;i++){
      g.fillStyle=i%2?'#a3a19a':'#908f88'
      g.fillRect((i*183)%1024,(i*37)%104,16+(i*13)%51,2+(i*23)%8)
    }
    g.lineCap='round';g.lineJoin='round'
    for(const [x,c,i] of [[18,'#598473',0],[154,'#597caa',1],[337,'#e8e5d9',2],[514,'#638db3',3],[709,'#e0ded3',4],[871,'#6d9a7b',5]]){
      g.beginPath();g.moveTo(x,77-i*3);g.lineTo(x+22,39+i*3)
      g.quadraticCurveTo(x+51,11,x+64,43)
      g.bezierCurveTo(x+106,91,x+104,16,x+135,30+i*5)
      g.lineTo(x+116,79);g.lineTo(x+82,67+i*2)
      g.strokeStyle='#50494a';g.lineWidth=16;g.stroke()
      g.strokeStyle=c;g.lineWidth=11;g.stroke()
      g.fillStyle='#b7aca1';g.fillRect(x+32,67,18,3)
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[grafiti]=new T.MeshBasicMaterial({map})
  }
  for(let j=3;j<eje.length-2;j++){
    for(const h of [.663,.927])b.rod('steel',0xc9ab47,P(j,4.869,h),P(j+1,4.869,h),.068,.066,8)
    const v=[P(j,4.76,.112),P(j,5.54,.112),P(j+1,5.54,.112),P(j+1,4.76,.112)]
    b.face('paving',v,0xb6b1a0,[0,0,0,.78,3.97,.78,3.97,0])
    b.rod('cement',0xaaa99e,P(j,5.52,.105),P(j+1,5.52,.105),.051,.051,6)
    const lado=[P(j,5.55,.108),P(j+1,5.55,.108),P(j+1,5.55,-.13),P(j,5.55,-.13)]
    b.face('cement',lado,0x9c9b90)
    if(j>=4&&j<11&&mats?.[grafiti]){
      const u=1-(j-4)/7,e=1-(j-3)/7
      b.face(grafiti,[P(j,4.635,.028),P(j,4.635,.485),P(j+1,4.635,.485),P(j+1,4.635,.028)],
        0xffffff,[u,0,u,1,e,1,e,0])
    }
    if(j%2===0){
      const q=h=>P(j,-4.94,h)
      b.rod('steel',0x334a5f,q(.48),q(.565),.109,.102,8)
      b.rod('solid',0xc76e51,q(.56),q(1.11),.048,.044,8)
      for(const h of [.665,.845,1.025])b.rod('solid',0xe5ded2,q(h),q(h+.067),.049,.049,8)
    }
  }
  for(const j of [4,11]){
    const M=(d,h)=>P(j,d,h)
    b.rod('steel',0x7f8581,M(-5.17,.22),M(-5.17,6.06),.083,.063,9)
    for(const s of [-1,1]){
      b.rod('steel',0x79827b,M(-5.17,5.84),M(-5.17+s*1.46,6.46),.047,.030,8)
      b.box('steel',0x6a736e,...M(-5.17+s*1.51,6.46),.175,.086,.36,.267)
    }
  }
  const [x,y,z]=P(8,5.13,.20)
  const señal=(u,h,d=0)=>[x+.964*u-d*.264,y+h,z-.264*u-d*.964]
  b.rod('steel',0x767972,señal(0,0),señal(0,2.05),.043,.036,8)
  const dorso=[señal(-.39,2.06),señal(.39,2.06),señal(0,1.38)]
  b.face('steel',dorso,0xa6a8a1);b.face('steel',dorso.slice().reverse(),0xb0b1a8)
  b.rod('steel',0x7b8078,señal(-.32,1.94,.03),señal(.32,1.94,.03),.022,.022,6)
  b.rod('steel',0x7b8078,señal(-.21,1.72,.03),señal(.21,1.72,.03),.020,.020,6)
  const lámpara=(u,y,d)=>P(10,5.14+u,y+d)
  b.rod('steel',0x7d827a,lámpara(0,.04,0),lámpara(0,5.51,0),.080,.060,9)
  b.rod('steel',0x7d827a,lámpara(0,5.26,0),lámpara(-1.51,5.91,0),.046,.032,8)
  const [X,Y,Z]=lámpara(-1.56,5.95,0)
  b.box('steel',0x606861,X,Y,Z,.24,.11,.43,.266)
  b.box('solid',0xe0d8b7,X,Y-.063,Z,.18,.017,.33,.266)

  const parque=(u,y,d)=>[-1013.8+.963*u-.269*d,y,-750.65-.269*u-.963*d]
  const paso=[parque(-12,.253,.50),parque(-12,.253,1.93),parque(8,.253,1.93),parque(8,.253,.50)]
  b.face('paving',paso.slice().reverse(),0xa47f6a,[8,0,8,1.43,0,1.43,0,0])
  const reja=u=>parque(u,.27,-.62)
  for(let u=-10.65;u<7.10;u+=2.47){
    const [x,y,z]=reja(u)
    b.rod('steel',0x606b5d,[x,y,z],[x,y+.92,z],.033,.029,7)
    b.rod('steel',0x697164,parque(u,.84,-.62),parque(u+2.45,.84,-.62),.024,.022,7)
    if(n===2)for(let e=.38;e<2.39;e+=.41)b.rod('steel',0x696f62,parque(u+e,.38,-.62),parque(u+e,.85,-.62),.012,.012,5)
  }
  for(const [u,d,h] of [[-7.3,5.43,5.2],[.55,6.74,6.0]]){
    b.rod('trunk',0x716c57,parque(u,.18,d),parque(u,h*.82,d),.105,.044,9)
    for(const [base,tope,radio] of [[.30,.66,1.05],[.46,.84,.84],[.63,1,.67]])
      b.rod('solid',0x4f6755,parque(u,h*base,d),parque(u,h*tope,d),radio,.07,11)
  }
  const valla='VallaMoradaP72Calle100'
  if(mats&&typeof document!=='undefined'&&!mats[valla]){
    const c=document.createElement('canvas');c.width=256;c.height=108
    const g=c.getContext('2d')
    g.fillStyle='#796f91';g.fillRect(0,0,256,108)
    g.fillStyle='#dcced5';g.beginPath();g.ellipse(169,55,39,78,.69,0,Math.PI*2);g.fill()
    g.fillStyle='#b98298';g.beginPath();g.ellipse(74,62,25,61,-.54,0,Math.PI*2);g.fill()
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    mats[valla]=new T.MeshBasicMaterial({map})
  }
  if(mats?.[valla]){
    const p=(u,y)=>[-964.18+.964*u-.07,y,-705.20-.265*u-.11]
    b.face(valla,[p(-2.52,7.03),p(-2.52,8.95),p(2.52,8.95),p(2.52,7.03)],0xffffff,[0,0,0,1,1,1,1,0])
  }
}

function remateParqueP73Calle100(b,altura,mats){
  // Cotas del tablero del juego. Norte hacia el parque; sur hacia el separador.
  const norte=[[-1003.246,-723.936,5.886],[-1007.077,-722.897,5.673],[-1010.908,-721.858,5.42],
    [-1014.738,-720.818,5.132],[-1018.569,-719.779,4.816],[-1022.399,-718.739,4.476],
    [-1026.23,-717.7,4.118],[-1029.727,-716.798,3.779],[-1033.225,-715.895,3.434],
    [-1036.723,-714.993,3.084],[-1040.22,-714.09,2.736]]
  const sur=[[-1001.875,-701.305,5.876],[-1005.69,-700.228,5.66],[-1009.505,-699.151,5.405],
    [-1013.32,-698.074,5.117],[-1017.135,-696.997,4.8],[-1020.95,-695.92,4.459],
    [-1024.17,-694.972,4.156],[-1027.39,-694.023,3.843],[-1030.61,-693.075,3.523],
    [-1033.83,-692.127,3.199],[-1037.05,-691.178,2.875]]
  function P(eje,i,d,h){
    const [x,z,y]=eje[i],a=eje[Math.max(0,i-1)],e=eje[Math.min(eje.length-1,i+1)]
    const u=e[0]-a[0],v=e[1]-a[1],l=Math.hypot(u,v),X=x-d*v/l,Z=z+d*u/l
    return [X,y+altura(x,z)+.186+h-altura(X,Z),Z]
  }
  const N=(i,d,h)=>P(norte,i,d,h),S=(i,d,h)=>P(sur,i,d,h)
  for(let i=1;i<norte.length-1;i++){
    for(const h of [.663,.927])b.rod('steel',0xc9ab47,N(i,4.869,h),N(i+1,4.869,h),.068,.066,8)
    if(i%2===0){
      const q=h=>N(i,-4.94,h)
      b.rod('steel',0x334a5f,q(.48),q(.565),.109,.102,8)
      b.rod('solid',0xc76e51,q(.56),q(1.11),.048,.044,8)
      for(const h of [.665,.845,1.025])b.rod('solid',0xe5ded2,q(h),q(h+.067),.049,.049,8)
    }
    const material='HormigónPintadoP72Calle100'
    if(i<=6&&mats?.[material]){
      const a=(i-1)/6,c=i/6
      b.face(material,[N(i,4.634,.025),N(i,4.634,.481),N(i+1,4.634,.481),N(i+1,4.634,.025)],
        0xffffff,[a,0,a,1,c,1,c,0])
    }
    const borde=[N(i,-4.44,.042),N(i,-4.71,.042),N(i+1,-4.71,.042),N(i+1,-4.44,.042)]
    b.face('solid',borde.slice().reverse(),0x597f96)
  }
  const L=(d,h)=>N(8,d,h)
  b.rod('steel',0x828781,L(5.15,.12),L(5.15,5.43),.082,.059,9)
  b.rod('steel',0x7e847d,L(5.15,5.28),L(3.67,5.73),.042,.029,8)
  b.box('steel',0x636d67,...L(3.62,5.74),.21,.084,.38,.27)
  b.box('solid',0xd9d9ca,...L(3.62,5.689),.16,.014,.29,.27)

  const valla=(u,h,d=0)=>[-1045.8+.961*u+.277*d,h,-680.35-.277*u+.961*d]
  b.rod('steel',0x777c79,valla(0,.18),valla(0,6.38),.15,.115,10)
  b.box('steel',0x646b6c,...valla(0,7.04),4.62,1.92,.17,.281)
  b.face('solid',[valla(-2.24,6.13,-.10),valla(-2.24,7.95,-.10),valla(2.24,7.95,-.10),valla(2.24,6.13,-.10)],0x486a99)
  b.face('solid',[valla(-2.24,6.13,-.107),valla(-2.24,6.74,-.107),valla(2.21,6.24,-.107),valla(2.24,6.13,-.107)],0x7892ab)

  // La canalización de octubre está sobre el otro tablero, junto a su parapeto.
  for(const i of [2,3,4,5,6,7]){
    b.box('solid',0xd97335,...S(i,4.46,.14),1.64,.24,.52,.271)
    b.box('solid',0xe28547,...S(i,4.46,.43),1.52,.43,.29,.271)
    b.box('solid',0xd08a56,...S(i,4.46,.65),1.50,.055,.28,.271)
    for(const d of [4.284,4.636])b.box('solid',0xebdfc9,...S(i,d,.49),.79,.17,.031,.271)
    if(i%2){
      const v=[S(i,3.90,.03),S(i,4.00,.03),S(i+1,4.00,.03),S(i+1,3.90,.03)]
      b.face('solid',v,0xc8ad5c)
    }
  }
}

function senderoPeatonalP74Calle100(b,n,altura,T,mats){
  const eje=[[-1036.723,-714.993,3.084],[-1040.22,-714.09,2.736],[-1043.335,-713.41,2.432],[-1046.45,-712.73,2.133],[-1049.565,-712.05,1.844],[-1052.68,-711.37,1.566],[-1056.598,-710.815,1.24],[-1060.515,-710.26,.942],[-1064.433,-709.705,.675],[-1068.35,-709.15,.446],[-1072.267,-708.595,.258]]
  const señal='SenderoPeatonalP74Calle100',grafiti='HormigónPintadoP72Calle100'
  if(mats&&typeof document!=='undefined'&&!mats[señal]){
    const c=document.createElement('canvas');c.width=640;c.height=222
    const g=c.getContext('2d')
    g.fillStyle='#292622';g.fillRect(0,0,640,222)
    g.fillStyle='#e2752f';g.fillRect(10,10,620,202)
    g.fillStyle='#35362e';g.textAlign='center';g.textBaseline='middle';g.font='bold 85px Arial, sans-serif'
    g.fillText('SENDERO',245,66,418);g.fillText('PEATONAL',245,151,418)
    g.beginPath();g.moveTo(475,95);g.lineTo(546,95);g.lineTo(546,61)
    g.lineTo(611,110);g.lineTo(546,160);g.lineTo(546,127);g.lineTo(475,127);g.closePath();g.fill()
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[señal]=new T.MeshBasicMaterial({map})
  }
  const P=(i,d,h)=>{
    const [x,z,y]=eje[i],a=eje[i-1],e=eje[i+1]
    const u=e[0]-a[0],v=e[1]-a[1],l=Math.hypot(u,v),X=x-d*v/l,Z=z+d*u/l
    return [X,y+altura(x,z)+.186+h-altura(X,Z),Z]
  }
  const perfil=[[4.49,.01],[4.52,.16],[4.68,.452],[4.91,.452],[5.04,.02]]
  for(let j=1;j<eje.length-2;j++){
    if(j>1)for(const h of [.663,.927])
      b.rod('steel',0xc9ab47,P(j,4.869,h),P(j+1,4.869,h),.068,.066,8)
    const s=[P(j,5.07,.029),P(j+1,5.07,.029),P(j+1,6.20,.029),P(j,6.20,.029)]
    b.face('cement',s.slice().reverse(),0xaaa79c,[0,1.13,3.5,1.13,3.5,0,0,0])
    for(let k=0;k<perfil.length-1;k++){
      const [a,y]=perfil[k],[e,h]=perfil[k+1]
      const v=[P(j,a,y),P(j,e,h),P(j+1,e,h),P(j+1,a,y)]
      b.face('cement',v,0xa4a4a0);b.face('cement',v.slice().reverse(),0xa4a4a0)
    }
    if(j>=2&&mats?.[grafiti]){
      const a=1-(j-2)/6,e=1-(j-1)/6
      const g=[P(j,4.492,.153),P(j,4.648,.442),P(j+1,4.648,.442),P(j+1,4.492,.153)]
      b.face(grafiti,g,0xffffff,[a,0,a,1,e,1,e,0])
    }
    if(j%2){
      const q=h=>P(j,5.01,h)
      b.rod('steel',0xb59f53,q(.41),q(.952),.034,.030,7)
    }
  }
  const [x,y,z]=P(4,5.41,.14),r=(u,h,d=0)=>[x+u*.25+d*.968,y+h,z+u*.968-d*.25]
  b.rod('steel',0xd1d1c6,r(0,0,-.17),r(0,2.21,-.17),.044,.039,8)
  for(const h of [1.49,1.85])b.rod('steel',0x78786d,r(0,h,-.19),r(0,h,-.024),.023,.022,7)
  const placa=[r(-.76,1.42),r(-.76,1.95),r(.76,1.95),r(.76,1.42)]
  b.face('steel',placa.slice().reverse(),0x66685e)
  if(mats?.[señal])b.face(señal,placa,0xffffff,[1,0,1,1,0,1,0,0])

  for(const j of [2,5,7]){
    b.box('solid',0xe67b35,...P(j,5.30,.48),1.04,.34,.32,.235)
    b.box('solid',0xe77d35,...P(j,5.30,.28),1.18,.091,.40,.235)
    for(const d of [5.115,5.46])
      b.box('solid',0xe7dfce,...P(j,d,.49),.32,.20,.024,.235)
  }
  for(const j of [3,6,8]){
    const d=-5.05
    b.box('solid',0xe27b3a,...P(j,d,.77),1.28,.44,.25,.235)
    for(const h of [.68,.86])b.box('solid',0xe8dfcc,...P(j,d+.128,h),1.11,.065,.019,.235)
    const muro=[P(j,d-.56,.39),P(j,d-.56,.90),P(j+1,d-.62,.90),P(j+1,d-.62,.39)]
    b.face('cement',muro,0xa7a79e);b.face('cement',muro.slice().reverse(),0xa7a79e)
  }

  const parque=(u,y,d)=>[-1047.20+.978*u-.208*d,y,-728.15-.208*u-.978*d]
  for(const [ini,fin,d] of [[-14,-1,4.1],[.73,10.8,4.77],[-12,5.81,14.01]]){
    const v=[parque(ini,.228,d),parque(ini,.228,d+.86),parque(fin,.228,d+.86),parque(fin,.228,d)]
    b.face('paving',v,0xa07f6c,[0,0,0,.86,fin-ini,.86,fin-ini,0])
    for(let u=ini+.59;u<fin-.37;u+=1.14){
      b.rod('solid',0x63774a,parque(u,.24,d+.98),parque(u,.68,d+1.03),.42,.34,8)
      {
        for(const e of (n===2?[-.20,.12,.24]:[.02]))
          b.rod('solid',0xd0ae59,parque(u+e,.61,d+1.16),parque(u+e,.73,d+1.17),.071,.039,6)
      }
    }
  }
  for(const [u,d] of [[-9.34,3.31],[-6.45,2.78],[2.88,3.87],[5.03,13.39]]){
    for(const e of [-.67,.67])
      b.rod('steel',0x59645b,parque(u+e,.24,d),parque(u+e,.89,d),.048,.034,8)
    b.box('solid',0x91765b,...parque(u,.69,d+.09),1.61,.073,.47,.207)
    b.box('solid',0x91765b,...parque(u,.94,d-.15),1.61,.17,.033,.207)
  }
  const cancha=[parque(-3.42,.235,17.45),parque(-3.42,.235,24.71),parque(5.47,.235,24.71),parque(5.47,.235,17.45)]
  b.face('paving',cancha,0x617e9e,[0,0,0,7.26,8.89,7.26,8.89,0])
  for(const d of [17.49,24.66]){
    const v=[parque(-3.37,.241,d),parque(-3.37,.241,d+.067),parque(5.41,.241,d+.067),parque(5.41,.241,d)]
    b.face('solid',v,0xd2d0ba)
  }
}

function obraMedianaP74Calle100(b,n,T,mats){
  const clave='MallaMedianaP74Calle100'
  if(mats&&!mats[clave])mats[clave]=new T.MeshStandardMaterial({color:0x426e96,transparent:true,opacity:.69,depthWrite:false,side:T.DoubleSide})
  const q=(x,y,d)=>[x,y,-698.34-.28*(x+1047)+d]
  for(let j=0;j<7;j++){
    const a=-1058.05+j*3.02,e=a+3.02
    const v=[q(a,.266,.21),q(a,1.51,.21),q(e,1.51,.21),q(e,.266,.21)]
    b.face(mats?.[clave]?clave:'solid',v,mats?.[clave]?0xffffff:0x4e7393)
    b.rod('steel',0x817f66,q(a,.23,.21),q(a,1.55,.21),.034,.032,8)
    if(j%2===0){
      b.box('solid',0xe27634,...q(a+1.37,.55,-.61),1.38,.56,.44,.27)
      for(const dx of [-.35,.35])b.box('solid',0xebe2ce,...q(a+1.37+dx,.57,-.836),.18,.38,.042,.27)
      b.box('solid',0x996146,...q(a+1.37,.29,-.63),1.48,.091,.49,.27)
    }
  }
  if(n===2){
    const m=(dx,y,d)=>q(-1046.95+dx,y,d-1.15)
    for(const dx of [-.23,.23])for(const d of [-.51,.47])
      b.rod('solid',0x3d423b,m(dx,.45,d-.09),m(dx,.45,d+.09),.18,.18,8)
    b.box('solid',0xc9c8bf,...m(.18,.83,-.27),.72,.63,.58,.28)
    b.box('steel',0xa7a99e,...m(-.40,.65,-.16),.89,.24,.62,.28)
    b.rod('steel',0xadaca3,m(-.46,.82,-.17),m(-1.6,2.35,-.31),.11,.088,7)
  }
}

function edificioEnObraP75Calle100(b,[,,,ring],n,T,altura){
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const x=-1161.8,z=-755.8,base=altura(x,z),paso=3.03
  const P=(X,y,Z)=>[X,y+(base-altura(X,Z))*Math.min(1,Math.max(0,y/paso)),Z]
  const ladrillo=0xa57257
  for(let nivel=0;nivel<8;nivel++){
    const y=.18+paso*nivel
    for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
      const v=tri.map(i=>P(ring[i][0],y+.16,ring[i][1])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0xaaa79b)
      b.face('cement',v.slice().reverse(),0x88897f)
    }
    for(let i=0;i<ring.length;i++){
      const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
      if(l<.10)continue
      const q=(u,h,d=0)=>P(x+(u*(X-x)+d*(Z-z))/l,h,z+(u*(Z-z)-d*(X-x))/l)
      const f=(m,c,a,e,lo,hi,d=0)=>b.face(m,[q(a,lo,d),q(a,hi,d),q(e,hi,d),q(e,lo,d)],c)
      f('cement',0xa9a698,0,l,y-.12,y+.17,.04)
      if(nivel===7)continue
      for(let u=.14;u<l-.11;u+=n===2?3.47:5.12){
        const e=Math.min(u+.34,l-.04)
        if(e>u)f('cement',0xa5a49a,u,e,y+.16,y+paso-.13,.054)
      }
      if(l>6){
        for(let u=.60;u<l-.35;u+=2.42){
          const e=Math.min(u+1.52,l-.08)
          if(e>u)f('clay',ladrillo,u,e,y+.18,y+(nivel>4?.47:.79),.045)
        }
        if(nivel===4&&x-X>8){
          f('solid',0x586d57,.22,l-.27,y+.43,y+1.66,.080)
          f('solid',0x343d39,l*.49,l*.80,y+.77,y+1.44,.095)
        }
      }
    }
  }
  const grúa=(u,y,d)=>P(x+.962*u+.273*d,y,z-.273*u+.962*d)
  const color=0xc2a04a
  for(const u of [-.53,.53])for(const d of [-.53,.53])
    b.rod('steel',color,grúa(u,.24,d),grúa(u,26.60,d),.055,.049,8)
  for(let h=1.05;h<26.28;h+=1.64)for(const d of [-.53,.53]){
    b.rod('steel',color,grúa(-.53,h,d),grúa(.53,h+1.12,d),.037,.026,7)
    b.rod('steel',color,grúa(-.53,h,d),grúa(.53,h,d),.036,.032,7)
    b.rod('steel',color,grúa(d,h,-.53),grúa(d,h+1.12,.53),.033,.027,7)
  }
  b.box('steel',0xb7a257,...grúa(.84,25.82,.49),1.15,.82,1.07,-.275)
  b.box('glass',0x687b73,...grúa(1.19,26.02,.98),.48,.42,.029,-.275)
  for(const d of [-.39,.39]){
    b.rod('steel',color,grúa(-5.35,25.64,d),grúa(18.58,25.64,d),.068,.056,8)
    b.rod('steel',color,grúa(-5.35,26.53,d),grúa(18.58,26.17,d),.051,.038,8)
    for(let u=-4.95;u<17.50;u+=1.66)
      b.rod('steel',color,grúa(u,25.67,d),grúa(u+.99,26.39-.014*u,d),.026,.021,7)
  }
  b.rod('steel',0x71715d,grúa(-4.78,26.45,0),grúa(0,29.44,0),.021,.021,7)
  b.rod('steel',0x71715d,grúa(0,29.44,0),grúa(15.50,26.32,0),.019,.019,7)
  b.rod('steel',0x5d6256,grúa(16.07,25.56,0),grúa(16.07,20.35,0),.018,.015,7)
}

function loteVerdeP75Calle100(b,n,T,mats){
  const q=(x,y,d)=>[x,y,-723.85-.163*(x+1080)+d]
  const malla='CerramientoPasadenaP75Calle100'
  if(mats&&!mats[malla])mats[malla]=new T.MeshStandardMaterial({color:0x55704e,transparent:true,opacity:.58,depthWrite:false,side:T.DoubleSide})
  for(const [a,e] of [[-1109.4,-1093.9],[-1089.15,-1055.1]]){
    for(let x=a;x<e-.08;x+=2.46){
      const X=Math.min(x+2.46,e)
      b.rod('steel',0x687b66,q(x,.24,0),q(x,1.72,0),.038,.034,8)
      b.face(mats?.[malla]?malla:'solid',[q(x,.32,0),q(x,1.63,0),q(X,1.63,0),q(X,.32,0)],mats?.[malla]?0xffffff:0x5d7457)
      b.rod('steel',0x718170,q(x,1.64,0),q(X,1.64,0),.025,.021,7)
    }
  }
  const a=-1093.85,e=-1089.21
  const v=[q(a,.244,1.67),q(a,.244,-2.33),q(e,.244,-2.33),q(e,.244,1.67)]
  b.face('paving',v.slice().reverse(),0xb3ab96,[e-a,0,e-a,4,0,4,0,0])
  b.rod('steel',0x82877e,q(-1092,.24,1.28),q(-1092,.88,1.28),.054,.048,8)
  for(const x of [-1096.25,-1095.31,-1088.19,-1087.34,-1086.41]){
    b.rod('solid',0x657d4d,q(x,.24,-.56),q(x,.60,-.56),.40,.33,8)
    for(const u of (n===2?[-.22,0,.23]:[0]))b.rod('solid',0xd2ac56,q(x+u,.53,-.6),q(x+u,.69,-.61),.085,.064,6)
  }
}

function medianaPasadenaP75Calle100(b,n,T,mats){
  const q=(x,y,d)=>[x,y,-694.38-.156*(x+1082)+d]
  const tramos=[[-1097.60,-1089.79],[-1087.05,-1077.23],[-1077.03,-1068.86]]
  for(const [a,e] of tramos){
    const tierra=[q(a,.198,.11),q(a,.198,1.81),q(e,.198,1.81),q(e,.198,.11)]
    b.face('paving',tierra,0x8d725d,[0,0,0,1.7,e-a,1.7,e-a,0])
    const fondo=[q(a,.201,.60),q(a,.201,1.32),q(e,.201,1.32),q(e,.201,.60)]
    b.face('paving',fondo,0x67584e,[0,0,0,.72,e-a,.72,e-a,0])
    b.rod('cement',0x577895,q(a,.245,-.09),q(e,.245,-.09),.092,.087,7)
    for(let x=a+.38;x<e-.26;x+=2.08){
      b.rod('steel',0x7c8172,q(x,.23,1.69),q(x,1.70,1.69),.030,.027,8)
      if(n===2)b.box('cement',0x9c8b76,...q(x,.31,1.49),.43,.19,.28,-.16)
    }
    const paño=[q(a,.28,1.68),q(a,1.57,1.68),q(e,1.57,1.68),q(e,.28,1.68)]
    const clave='MallaMedianaP74Calle100'
    b.face(mats?.[clave]?clave:'solid',paño,mats?.[clave]?0xffffff:0x4b7293)
    for(let x=a+1.02;x<e-.64;x+=3.15){
      b.box('solid',0xe3783a,...q(x,.50,-.12),1.55,.49,.365,-.158)
      b.box('solid',0xbb622e,...q(x,.245,-.12),1.64,.12,.47,-.158)
      for(const u of [-.42,.23]){
        const v=[q(x+u,.32,-.322),q(x+u+.11,.32,-.322),q(x+u+.38,.672,-.322),q(x+u+.27,.672,-.322)]
        b.face('solid',v,0xeae2d0)
        b.face('solid',v.slice().reverse(),0xeae2d0)
      }
    }
  }
}

export function detalle({b,t,d,n,altura,T,mats}) {
  if(n&&t.id==='-4_-3'){
    barandaP71Calle100(b,n,altura,T,mats)
    entornoAutopistaP71Calle100(b,n)
    bordeParqueP72Calle100(b,n,altura,T,mats)
    remateParqueP73Calle100(b,altura,mats)
    senderoPeatonalP74Calle100(b,n,altura,T,mats)
    obraMedianaP74Calle100(b,n,T,mats)
    loteVerdeP75Calle100(b,n,T,mats)
    medianaPasadenaP75Calle100(b,n,T,mats)
  }
  if(n&&t.id==='-4_-3'){
    alumbradoInferiorP70Calle100(b,altura)
    intradosP70Calle100(b,altura)
  }
  if(n&&t.id==='-3_-3')barandaSuperiorP68Calle100(b,n,altura,T,mats)
  if(n&&t.id==='-3_-3'){
    obraRampaP66Calle100(b,n,T,mats)
    separadorYObraP68Calle100(b,T,mats)
  }
  if(n&&d[frentesP52Calle100]?.some(([id])=>id===574770052)){
    entradaTerraCienP60Calle100(b,n)
    obradorTerraCienP60Calle100(b)
  }
  if(n&&t.id==='-3_-3')estaciónCarrera19P58Calle100(b,t,n,altura)
  if(n&&d[frentesP52Calle100]?.some(([id])=>id===1939874362)){
    acopioP63Calle100(b,n)
    equipoObraP64Calle100(b,n,T,mats)
    bordeCarreraVeintidósP65Calle100(b,n,T,mats)
    separadorOesteP63Calle100(b,n)
  }
  if(n&&d[frentesP52Calle100]?.some(([id])=>id===1259934904)){
    obraEcotowerP58Calle100(b,n)
    estaciónCarrera19P58Calle100(b,t,n,altura)
  }
  if(n&&d[frentesP52Calle100]?.some(([id])=>id===737731365))plazoletaDunkinP57Calle100(b)
  if(n)for(const predio of d[frentesP52Calle100]??[]){
    if(predio[0]===1811876986)edificioEnObraP75Calle100(b,predio,n,T,altura)
    else if(t.id==='-4_-2')cubiertaConjuntoP71Calle100(b,predio,T,altura)
    else if([2109711251,1119698910,1916834790,580948235,1744534115].includes(predio[0]))oficinasPuenteP69Calle100(b,predio,n,T,altura)
    else if(predio[0]===390756467||predio[0]===1418607634||predio[0]===1787609395){
      oficinasRampaP67Calle100(b,predio,n,T,altura)
      if(predio[0]===390756467)equipoRampaP67Calle100(b,n,T,mats)
    }else if([1469045635,2018117341,1245347051,1820453132,484479357,945887573,1474568520].includes(predio[0]))entornoVialP65Calle100(b,predio,n,T,altura)
    else if(predio[0]===1815480184)bloqueBajoP63Calle100(b,predio,T)
    else if(predio[0]===2077223807)torreOesteP63Calle100(b,predio,n,T,altura)
    else if(predio[0]===1939874362||predio[0]===1508906236)esquinasOesteP62Calle100(b,predio,n,T,altura,mats)
    else if(predio[0]===1771906260||predio[0]===289907847)frentesP61Calle100(b,predio,n,T,altura,mats)
    else torresP52Calle100(b,predio,n,altura,T,mats)
  }
  if(n&&d[frentesP52Calle100]?.some(([id])=>id===265130075))andénP54Calle100(b,n)
  if(n&&d[frentesP52Calle100]?.some(([id])=>id===292909063)){
    accesoP52Calle100(b,n)
    plazoletaBogotáPlazaP53(b,n,T,mats)
  }
  if(n&&d[frentesRestauranteP46]?.some(([id])=>id===624952126)){
    banderaP52Calle100(b,-308.12,13.18,-867.85,[0xe2b64a,0x365785,0xa74243],[.46,.23,.23],3.05)
    carpasYMallaP52Calle100(b,n,T,mats)
  }
  if(n)for(const predio of d[frentesP48]??[])frentesP48Calle100(b,predio,n,altura,T,mats)
  if(n)for(const predio of d[frentesRestauranteP46]??[])localesPuenteP46(b,predio,n,altura,T,mats)
  if(n&&d[frentesRestauranteP46]?.some(([id])=>id===446002064))andénP51Calle100(b,n,T,mats)
  if(n)for(const predio of d[piezasCasaSpotifyP44]??[]){
    casaSpotifyYPabellónP44(b,predio,n,altura,T,mats)
    if(predio[0]===786393516)balizasCalle100P45(b,altura,T,mats)
  }
  if(n)for(const predio of d[ladrilloParquePuenteP43]??[])ladrilloParqueP43Calle100(b,predio,n,altura,T)
  if(n&&d[hotelAndesPlaza]){
    fachadaAndesPlaza(b,d[hotelAndesPlaza],n,altura,T,mats)
    vallaPuenteP41(b,32.8,-1037.9,7.2,true,.25)
    marcasYEquipamientoPuenteP42(b,altura,T,mats)
    obraYParquePuenteP43(b,altura)
  }
  if(n)for(const frente of d[frentesPuenteP41]??[])oficinasPuenteP41(b,frente,n,altura,T)
  if(n&&d[torreBlancaPuenteP40]){
    frenteNortePuenteP40(b,d[torreBlancaPuenteP40],n,altura,T)
    alumbradoPuenteP38(b,altura,[[65,-1007.7218,6.25],[105,-1009.0053,6.25]],true)
    señalObraPuenteP40(b,72.6,-1005.97,6.25,T,mats)
  }
  if(n&&t.id==='0_-3'&&d[frentesPuenteP41]?.some(([id])=>id===942766622)){
    remateSurPuenteP40(b,altura)
    vallaPuenteP41(b,32.6,-954.4,8.4,false,-.18,true)
    vallaPuenteP41(b,-21.5,-948.9,7.6,true,.24)
    for(const [x,z] of [[27.92,-996.63],[29.61,-996.71],[32.12,-996.94]])
      b.rod('solid',0x64774e,[x,.14,z],[x+.05,.65,z-.038],.37,.27,8)
    señalObraPuenteP40(b,104.88,-987.98,6.25,T,mats)
  }
  if(n&&d[frentesP38Calle100]){
    frentesCercanosPuenteP38(b,d[frentesP38Calle100],n,altura,T)
    if(t.id==='1_-4'){
      entornoCercanoPuenteP38(b,n,altura)
      alumbradoPuenteP38(b,altura)
    }
  }
  if(n&&d[torreSurP35Calle100]){
    oficinaOscuraP35Calle100(b,d[torreSurP35Calle100],n,altura,T,mats)
    if(d[mansardaP36Calle100])edificiosPunto36Calle100(b,d[mansardaP36Calle100],n,altura,T,mats)
    if(d[torresVecinasPuenteP37])oficinaOscuraP35Calle100(b,d[torresVecinasPuenteP37],n,altura,T,mats)
    equipamientoRampaCalle100(b,t,n)
  }
  if(n&&d[torreOscuraP35Calle100]){
    equipamientoRampaCalle100(b,t,n)
    oficinaOscuraP35Calle100(b,d[torreOscuraP35Calle100],n,altura,T,mats)
    separadorYJardinP35Calle100(b,n)
    plazaYRampaPunto36Calle100(b,n,altura)
    if(d[celosíaP36Calle100]){
      edificiosPunto36Calle100(b,d[celosíaP36Calle100],n,altura,T,mats)
      andénBogota100P37(b,n,T,mats)
    }
    if(d[torresVecinasPuenteP37])edificiosPunto36Calle100(b,d[torresVecinasPuenteP37],n,altura,T,mats)
  }
  if(n&&d[frenteCaracasP34]){
    for(const predio of d[frenteCaracasP34])frenteP34Calle100(b,predio,n,altura,T)
    if(t.id==='1_-4')antejardinesP34Calle100(b,n)
  }
  if(n&&t.id==='1_-4'&&d[residenciasP33Calle100]?.length){
    for(const predio of d[residenciasP33Calle100])residenciasBlancasP33Calle100(b,predio,n,altura,T)
    jardinesYObraP33Calle100(b,n)
  }
  if(n&&t.id==='2_-3'&&d[1].some(([id])=>id===1514767928))farmaciaCarreraOnce100(b,altura,T,mats,n)
  if(n&&d[terrazasOccidenteOnceB100]?.length){
    for(const predio of d[terrazasOccidenteOnceB100])terrazasOnceB100(b,predio,n,altura,T)
    if(d[terrazasOccidenteOnceB100].some(([id])=>id===1328129150)){
      cierresResidencialesP31(b,n)
      ciclorutaYJardinP31(b,n)
    }
    if(t.id==='2_-4')obraCarreraOnceB100(b,n,false)
    if(t.id==='1_-4')pasoYSeñalP32Calle100(b,n,T,mats)
  }
  if(n&&t.id==='2_-3'&&d[1].some(([id])=>id===1468596102))mallaObraP32Calle100(b,n)
  if(n&&d[prediosCarreraOnceB100]?.length){
    for(const predio of d[prediosCarreraOnceB100])casaBodegaOnceB100(b,predio,altura,T,n)
    bordeOnceB100(b,n)
  }
  if(n&&d[casasPredioOnce100]){
    pilarCruceOnce100(b,n)
    parqueaderoInstitucionalOnce100(b,n)
    paradaInstitucionalOnce100(b,n)
    postePeatonalOnce100(b,628.25,-1042.62)
    casasInstitucionalesOnce100(b,d[casasPredioOnce100][3],altura,T,n)
    rotulosLiceosYPadel100(b,T,mats,altura,'DireccionLiceos100')
  }
  if(n&&t.id==='2_-3'){
    if(d[1].some(([id])=>id===1737149974)){
      coronaVidrioOnceB100(b,altura)
      contenedorOnceB100(b)
      obraCarreraOnceB100(b,n,true)
    }
    for(const predio of d[edificioPignon100]??[])oficinasPignon100(b,predio,altura,T,n,mats)
    for(const predio of d[oficinasClarasP32]??[])oficinasClarasCarreraTrece100(b,predio,n,altura,T)
    vallasEstacionOnce100(b,n)
    senalTreintaEstacion100(b,T,mats)
    if(d[1].some(([id])=>id===2020865564)){
      rotulosLiceosYPadel100(b,T,mats,altura,'Padel100')
      terrazaPadel100(b,n)
    }
    if(d[1].some(([id])=>id===831189800))remateClubPadel100(b,altura)
    islaCruceOnce100(b,n,altura)
    obraMedianaInstitucional100(b,n)
    vallasOccidenteOnce100(b,n)
  }

  if(n)for(const predio of d[casasNorteCruce100]??[])casasNorteCruce(b,predio,altura,T)
  if(n&&d[torreEquidad100])fachadaEquidad100(b,d[torreEquidad100],n,altura,T,mats)
  if(t.id==='3_-4'&&n){
    frenteObraNovenaA100(b,n)
    clubArbolado100(b,n)
    predioArboladoOccidental100(b,n)
    obraPeatonalClub100(b,n)
    lindeArboladoCruce100(b,n)
    if(d[paradaClub100])placaParadaClub100(b)
  }
  for(const predio of d[bloquesFrenteClub100]??[])frenteResidencialClub100(b,predio,n,altura,T,mats)
  if(t.id==='3_-3'&&n){
    vallaMagenta100(b,n)
    losasDeObraCruce100(b,n)
  }
  if(n&&d[edificioCiti100])fachadaCiti100(b,d[edificioCiti100],n,altura,T)
  if(t.id==='4_-3'&&n){
    const centro=d[1].find(([id])=>id===1140360789)
    if(centro){
      rotuloHotel100(b)
      if(n===2)rotuloWTC100(b,centro[3],altura)
      terrazaWTC100(b,n,altura)
      parabolaWTC100(b,altura,n)
      aletasEdificioDetrás100(b,n,altura)
      porticoWTC100(b,centro[3],altura,n)
    }
  }
  if(t.id==='4_-4'&&n){
    rejaCampusOccidente100(b,n)
    parqueOccidental100(b,n)
  }
  if(t.id==='4_-4'&&n&&d[frentesCarreraOctava]){
    frenteInstitucional100(b,n)
    accesoObraOctava100(b,n)
    plazaParaderoOccidental100(b,n)
  }
  if(d[frentesCarreraOctava])frenteCarreraOctava100(b,d[frentesCarreraOctava],n,altura,T)
  if(d[cuerpoBajoInstitucional100])frenteCarreraOctava100(b,d[cuerpoBajoInstitucional100],n,altura,T)
  if(d[edificiosTalud])edificioJuntoAlTalud(b,d[edificiosTalud],n,altura,T,mats)
  for(const predio of d[volumenesTrasTalud]??[])cristalesTrasOficinas100(b,predio,n,altura,T)
  if(t.id==='4_-4'){
    frentePonienteObra100(b,n)
    bordeParadaObra100(b,n)
    if(n){
      paraderoPoniente100(b,n)
      plazoletaPoniente100(b,n)
      bordePoniente100(b,n)
      postesYVegetacion100(b,n)
    }
  }
  if(t.id===SECTOR_TORRE){
    if(d[torreDeLaEsquina])torreItau(b,d[torreDeLaEsquina],altura,T,n,mats)
    const residencial=n&&d[1].find(([id])=>id===1293786023)
    if(residencial)bandasResidencialSur100(b,residencial[3],residencial[1],n,altura,T,mats)
    if(n)registroTalud100(b)
  }
  if (t.id !== SECTOR) return
  cerramientoLadera(b,altura,n)
  const anillo = d[muroEnObra]
  if (anillo) {
    paneles(b,anillo,n)
    if (n) explanada(b,anillo,n)
  }
  podio(b,d,altura,n)
  estructuraObra(b,altura,n)
  if(n)nivelesAbiertosObra100(b,altura,n)
  frentesDeObra(b,n)
  transicionObra100(b,n)
  panelPendienteObra100(b,d,n,altura)
  if (n){
    pinturaPuente(b,altura)
    silosObra100(b,n,altura)
    casetaEquipos100(b,n)
    moduloOccidentalObra100(b,n)
    serviciosCicloruta100(b,n)
    vegetacionPieOccidental100(b,n)
    pieTaludObra100(b)
    pastoExpuestoAlOeste100(b,n)
  }
  if (n === 2) balizaRefugio(b)
}
