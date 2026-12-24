// Bifurcación de la 92 con la Séptima. Referencia de febrero de 2025.
const pabellonGatoradeP38=Symbol('pabellón temporal del punto 38')
const frentesP40Calle92=Symbol('frentes del punto 40 de la Calle 92')
const frentesP35Calle92=Symbol('bloques occidental y sur del punto 35')
const oficinasP39Calle92=Symbol('Tinkko y Centro Chico frente a la 92')
const edificiosP49Calle92=Symbol('residencias de la 92 a la altura de la 19')
const edificiosP46Calle92=Symbol('residencias a los dos lados del punto 46')
const residenciasP42Calle92=Symbol('bloque blanco y torre arena junto al parque lineal')
const residenciasP41Calle92=Symbol('residencias a ambos lados del parque lineal')
const torresCalle92P28=Symbol('torres al norte del punto 28')
const torrePaneles92=Symbol('residencial gris de 21 pisos')
const frentesOccidentales92=Symbol('tres frentes de la 92 al oeste de la Novena')
const residencialesCentroOnceA92=new Set([1005023964,1140360946,313208825,1071905782,1022708459,423993489,446550942,166678624,907430890])
const cruceCarreraOnce92=Symbol('predios del cruce de la carrera Once')
const bloqueCurvo92=Symbol('bloqueCurvo92')
const bloqueBajo92=Symbol('bloqueBajo92')
const vecino92=Symbol('vecino del bloque bajo')
const blanco92=Symbol('predio blanco al occidente')
const portones92=Symbol('predio bajo con muro de piedra')
const hastialAzotea92=Symbol('volumen junto al hastial')
const casaSur92=Symbol('casa baja del costado sur')
const terracotaPost92=Symbol('bloque terracota detrás de la casa')
const frentesCarreraNueve92=Symbol('frentes de la 92 junto a la carrera novena')
const conjuntosCarreraNueve92=new Map([
  [693787533,'miradoresNorte'],[1676757934,'beigeNorte'],
  [1766506162,'portonSur'],[1366755611,'bandasSur'],[813381900,'retornoSur'],
  [1939205786,'terrazasSur'],[420722823,'retiroSur']
])
const rampaOccidental92=[1065.7,1071.38]
const bordeNorte92=x=>102.2+(x-896)*(103.6-102.2)/(1108.2-896)

export function preparar(t,d,n) {
  if(!n)return d
  if(t.id==='-3_1'){
    const torre=d[1].find(([id])=>id===285892402)
    if(torre){
      const local=d.slice()
      local[1]=d[1].filter(p=>p!==torre)
      local[edificiosP49Calle92]=[torre]
      return local
    }
  }
  if(t.id==='-2_1'){
    const predios=d[1].filter(([id])=>id===33438148||id===395091223||id===283456484||id===1343471308||id===1305159439||id===1726887532||id===557856902||id===1127529365||id===1782723133||id===290311220||id===1868811596||id===1510863576||id===382398162||id===444073950||id===1117521433||id===1831254460||id===245616944)
    if(predios.length){
      const local=d.slice()
      local[1]=d[1].filter(p=>!predios.includes(p))
      local[edificiosP49Calle92]=predios
      if(predios.some(([id])=>id===290311220)){
        local[3]=d[3].map(p=>{
          const [x,z]=p
          if((x===-522.8&&z===111.9)||(x===-5228&&z===1119)||(x===-489.4&&z===109.1)||(x===-4894&&z===1091))
            return [x,z,12.3,4,1]
          return p
        })
      }
      if(predios.some(([id])=>id===245616944))
        local[3]=local[3].map(p=>{
          const [x,z,,tipo,semilla]=p
          return (x===-580.9&&z===129.5)||(x===-5809&&z===1295)?[x,z,9.1,tipo,semilla]:p
        })
      if(predios.some(([id])=>id===444073950))
        local[3]=local[3].filter(([x,z])=>!((x===-563.2&&z===104.6)||(x===-5632&&z===1046)))
      return local
    }
  }
  if(t.id==='-1_1'){
    const punto46=new Set([207149465,616979096,665206893,2047593776,82969186,2027065437])
    const elegidos=new Set([1474347611,1245939448,1158936007,592943928,997005139,1765675740,1007523926,2087545777,571758727,1594211621])
    const residencias=d[1].filter(([id])=>elegidos.has(id))
    const nuevos=d[1].filter(([id])=>punto46.has(id))
    const punto49=d[1].filter(([id])=>id===202979741||id===679724106||id===665593681||id===710053195)
    if(residencias.length||nuevos.length||punto49.length){
      const local=d.slice()
      local[residenciasP42Calle92]=residencias
      local[edificiosP46Calle92]=nuevos
      local[edificiosP49Calle92]=punto49
      local[1]=d[1].filter(p=>!elegidos.has(p[0])&&!punto46.has(p[0])&&!punto49.includes(p))
      return local
    }
  }
  if(t.id==='0_1'){
    const local=d.slice(),ids=new Set([5069443,1172431016])
    local[frentesP35Calle92]=d[1].filter(([id])=>ids.has(id))
    local[pabellonGatoradeP38]=d[1].find(([id])=>id===1828651951)
    const oficinas=new Set([1496480075,1592329218])
    const residencias=new Set([1890067303,258524115,1505848434])
    local[residenciasP41Calle92]=d[1].filter(([id])=>residencias.has(id))
    local[residenciasP42Calle92]=d[1].filter(([id])=>id===489317765)
    local[oficinasP39Calle92]=d[1].filter(([id])=>oficinas.has(id))
    const p40=new Set([1601580237,1733345657,1925752192,935661507])
    local[frentesP40Calle92]=d[1].filter(([id])=>p40.has(id))
    local[1]=d[1].filter(([id])=>!ids.has(id)&&!oficinas.has(id)&&!residencias.has(id)&&!p40.has(id)&&id!==1828651951&&id!==489317765)
    return local
  }
  if(t.id==='1_1'){
    const local=d.slice()
    const ids=new Set([1501496041,1836324319,1049153228,800687494,1223410669,1724962212,714534628,371521171,890025513,2014385562,384035609])
    local[torresCalle92P28]=d[1].filter(([id])=>ids.has(id))
    if(local[torresCalle92P28].some(([id])=>id===371521171))
      local[5]=d[5].filter(([tipo,x,z])=>tipo!==2||!((x===2314&&z===968)||(x===231.4&&z===96.8)))
    local[1]=d[1].filter(([id])=>!ids.has(id))
    return local
  }
  if(t.id==='2_1'){
    const ids=new Set([355504007,1767582251,1644776143,1606435730,1266890340,1750671662,1208492165,681066994,1377427907,1005023964,1140360946,313208825,1071905782,1022708459,423993489,1767142201,2140637028,446550942,1503984408,1318661191,166678624,907430890])
    const local=d.slice()
    local[cruceCarreraOnce92]=d[1].filter(([id])=>ids.has(id))
    if(local[cruceCarreraOnce92].some(([id])=>id===1318661191)){
      const árbol=[412.76,91.62,9.8,7,13]
      local[3]=[...d[3].filter(([x,z])=>Math.hypot(x-árbol[0],z-árbol[1])>2.15),árbol]
    }
    local[1]=d[1].filter(([id])=>!ids.has(id))
    return local
  }
  if(t.id==='3_1'){
    const ids=new Set([1601157848,801903814,1554314350,1598547218,1902290929,229070472,1202347268,23793165,1005581347,532462213,2039025148,471763127,1046884011,1586581906])
    const local=d.slice()
    local[frentesOccidentales92]=d[1].filter(([id])=>ids.has(id))
    local[1]=d[1].filter(([id])=>!ids.has(id))
    return local
  }
  const objetivo=t.id==='4_1'?978889491:t.id==='5_1'?500710966:null
  if(objetivo===null)return d
  const predio=d[1].find(([id])=>id===objetivo)
  if(!predio)return d
  const local=d.slice()
  local[1]=d[1].filter(([id])=>id!==objetivo)
  local[t.id==='4_1'?bloqueBajo92:bloqueCurvo92]=predio
  if(t.id==='4_1'){
    const residencial=local[1].find(([id])=>id===1399195166)
    if(residencial){
      local[torrePaneles92]=residencial
      local[1]=local[1].filter(p=>p!==residencial)
    }
    const vecino=d[1].find(([id])=>id===2001894868)
    if(vecino){
      local[1]=local[1].filter(p=>p!==vecino)
      local[vecino92]=vecino
    }
    const blanco=d[1].find(([id])=>id===896518169)
    if(blanco){
      local[1]=local[1].filter(p=>p!==blanco)
      local[blanco92]=blanco
    }
    for(const [id,clave] of [[408269902,portones92],[1914077184,casaSur92],[1086179938,terracotaPost92],[1166590300,hastialAzotea92]]){
      const p=d[1].find(([idLocal])=>idLocal===id)
      if(p){local[clave]=p;local[1]=local[1].filter(edificio=>edificio!==p)}
    }
    local[frentesCarreraNueve92]=local[1].filter(([id])=>conjuntosCarreraNueve92.has(id))
    local[1]=local[1].filter(([id])=>!conjuntosCarreraNueve92.has(id))
    const vados=[[1097.22,1099.38],rampaOccidental92,[1053.19,1057.16],[982.3,985.8]]
    local[4]=d[4].flatMap(r=>{
      const i=r.findIndex(([x,z],i)=>x===1108.2&&z===103.6&&r[i+1]?.[0]===896&&r[i+1]?.[1]===102.2)
      if(i<0)return [r]
      const P=x=>[x,bordeNorte92(x)]
      return [[...r.slice(0,i+1),P(vados[0][1])],
        [P(vados[0][0]),P(vados[1][1])],[P(vados[1][0]),P(vados[2][1])],
        [P(vados[2][0]),P(vados[3][1])],[P(vados[3][0]),...r.slice(i+1)]]
    })
  }
  return local
}
function plano(b, A, B) {
  const L=Math.hypot(B[0]-A[0],B[1]-A[1])
  const u=(B[0]-A[0])/L,v=(B[1]-A[1])/L
  const p=(s,y,d)=>[A[0]+s*u+d*v,y,A[1]+s*v-d*u]
  function paño(material,color,a,e,y,h,d=0) {
    b.face(material,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],color,
      [a/1.25,y/1.25,a/1.25,h/1.25,e/1.25,h/1.25,e/1.25,y/1.25])
  }
  function resalte(material,color,a,e,y,h,d,g) {
    paño(material,color,a,e,y,h,g)
    paño(material,color,e,a,y,h,d)
    const A=p(a,y,g),B=p(a,h,g),C=p(e,h,g),D=p(e,y,g)
    b.face(material,[A,p(a,y,d),p(a,h,d),B],color)
    b.face(material,[D,C,p(e,h,d),p(e,y,d)],color)
    b.face(material,[B,p(a,h,d),p(e,h,d),C],color)
  }
  return {L,v,p,paño,resalte}
}

function cerramiento(b,nivel) {
  // Basamento y pilar de piedra del borde del Museo. Se mantiene libre el andén.
  const f=plano(b,[1151.65,59.5],[1153.75,80.8])
  const tonos=[0x857c6b,0x9a8b78,0x786f60,0x9e9788,0x716b5d]
  for(let k=0;k<6;k++){
    const y=.06+k*.236
    f.resalte('cement',0x605d53,.03,f.L-.03,y,y+.236,-.30,-.019)
    for(let s=-.37*(k%2);s<f.L;s+=.82){
      const a=Math.max(.035,s+.018),e=Math.min(f.L-.035,s+.791)
      if(e-a<.13)continue
      const q=Math.floor((s+.4)*2)+k*3
      f.resalte('cement',tonos[q%tonos.length],a,e,y+.016,y+.223,-.019,.028+.022*(q%3))
    }
  }
  f.resalte('cement',0x928b7d,-.02,f.L+.02,1.46,1.57,-.34,.115)
  // Pilar de sillería con remate escalonado, visible desde el cruce.
  const s=f.L-1.7
  for(let k=0;k<11;k++){
    const y=.07+k*.238,a=s-.53+(k%2)*.022,e=s+.56-(k%3)*.025
    f.resalte('cement',0x625c50,a,e,y,y+.238,-.43,.34)
    const junta=a+(e-a)*(.34+.13*(k%3))
    f.resalte('cement',tonos[(k*3)%tonos.length],a+.015,junta-.017,y+.012,y+.222,.34,.41+(k%3)*.026)
    f.resalte('cement',tonos[(k*3+2)%tonos.length],junta+.017,e-.015,y+.012,y+.222,.34,.43+(k%2)*.024)
  }
  f.resalte('cement',0x817769,s-.59,s+.62,2.68,2.86,-.54,.49)
  f.resalte('cement',0x797264,s-.26,s+.31,2.85,3.15,-.35,.31)
  for(const y of [1.64,2.34])f.resalte('solid',0x34372f,.06,s-.58,y,y+.045,-.14,-.10)
  for(let a=.20;a<s-.58;a+=nivel===2?.22:.44)
    f.resalte('solid',0x34372f,a-.016,a+.016,1.53,2.45,-.14,-.10)
}

function miradores(b, predio, nivel) {
  const [id,pisos,,puntos]=predio
  const area=puntos.reduce((total,[x,z],i)=>{
    const [X,Z]=puntos[(i+1)%puntos.length]
    return total+x*Z-X*z
  },0)
  const ring=area>0?puntos:[...puntos].reverse()
  const ladrillo=id===1797695499?0xb07155:0x9e6650
  for(const [i,A] of ring.entries()) {
    const B=ring[(i+1)%ring.length]
    const f=plano(b,A,B)
    // Frentes que asoman a la Séptima, con antepechos que avanzan frente al vidrio.
    if(f.v>-.39||f.L<2.65||f.L>20.3)continue
    for(let k=1;k<pisos;k++) {
      const y=.16+k*3.14
      const a=.28,e=f.L-.28
      f.resalte('solid',0x69645c,a,e,y+.07,y+2.22,.015,.115)
      f.paño('glass',k%2?0x82908e:0xa6aeaa,a+.075,e-.075,y+.65,y+2.12,.142)
      f.resalte('brick',ladrillo,a-.08,e+.08,y+.08,y+.60,.04,.31)
      f.resalte('solid',0xa9a092,a-.08,e+.08,y+.59,y+.66,.09,.34)
      f.resalte('solid',0x95928a,a,e,y+2.105,y+2.20,.08,.24)
      if(nivel===2)
        for(let s=a+.82;s<e-.37;s+=.82)
          f.resalte('solid',0x666b68,s-.025,s+.025,y+.65,y+2.12,.134,.19)
    }
  }
}

function señalIsla(b) {
  // Chevron negro y amarillo en el extremo de la isleta del ramal occidental.
  const f=plano(b,[1156.49,101.57],[1157.29,102.03])
  f.resalte('steel',0x85877e,.42,.47,.16,1.85,-.12,-.064)
  f.resalte('solid',0x8e9187,.04,.86,.66,1.76,.021,.061)
  f.paño('solid',0xc9b947,.055,.845,.675,1.745,.064)
  for(let i=0;i<3;i++){
    const y=.78+i*.31
    b.face('solid',[f.p(.055,y+.18,.069),f.p(.055,y+.32,.069),
      f.p(.45,y+.09,.069),f.p(.45,y-.05,.069)],0x222520)
    b.face('solid',[f.p(.45,y-.05,.069),f.p(.45,y+.09,.069),
      f.p(.84,y+.32,.069),f.p(.84,y+.18,.069)],0x222520)
  }
}

function bordeDelJardin(b) {
  // Piedra sin labrar sobre el césped del Museo, junto a la curva del ramal.
  const arco=[[1153.00,83.7],[1153.19,85.8],[1152.44,88.45],[1150.94,90.20],
    [1148.60,92.25],[1146.55,94.36],[1144.80,96.17]]
  const tonos=[0x928f80,0x77776d,0xa09c8e,0x88816f,0x818780]
  for(let j=1;j<arco.length;j++){
    const f=plano(b,arco[j-1],arco[j])
    const n=Math.ceil(f.L/.51)
    for(let i=0;i<n;i++){
      const a=i*f.L/n+.037,e=(i+1)*f.L/n-.039,q=(i*3+j)%tonos.length
      const y=.17+.026*((i+j*2)%4)
      f.resalte('cement',tonos[q],a,e,.035,y,-.095,.10+.034*(q%2))
      b.face('cement',[f.p(a,y,.10),f.p(a+.052,y+.046,-.01),
        f.p(e-.047,y+.027,-.063),f.p(e,y,.10)],tonos[(q+2)%tonos.length])
    }
  }
}

// Planta baja de la torre frente al jardín del Museo. El acceso de la 92
// queda en la cara contigua y conserva su geometría de doble altura.
function basamentoMuseo(b,nivel,ring) {
  const f=plano(b,ring[2],ring[3])
  const piedra=[0xcbbea9,0xd2c6b1,0xc8bca8]
  const altura=6.38
  f.resalte('cement',0x817e71,.10,f.L-.1,.11,.49,.13,.255)
  for(const [i,[a,e]] of [[.06,1.82],[4.75,7.20],[9.52,12.92]].entries()) {
    f.paño('solid',0xc1b6a4,a,e,.49,altura,.2395)
    for(let fila=0;fila<9;fila++) {
      const y=.49+fila*.655
      const corte=a+(e-a)*(.44+.10*(fila%2))
      for(const [j,[l,r]] of [[a,corte-.012],[corte+.012,e]].entries())
        f.paño('solid',piedra[(i+fila+j)%piedra.length],l,r,y,Math.min(altura,y+.638),.24)
    }
  }
  for(const [a,e] of [[1.82,4.75],[7.20,9.52]]) {
    f.resalte('solid',0x535b52,a+.075,e-.075,.52,2.86,.098,.176)
    if(a===7.20){
      // El paño corto ya contiene la puerta. Enmarcarla dentro de esa bahía.
      f.paño('solid',0x75817d,a+.16,e-.15,.48,2.67,.247)
      for(let y=.56;y<2.62;y+=nivel===2?.087:.174){
        f.paño('solid',0x404a48,a+.17,e-.157,y,y+.022,.253)
        if(nivel===2)f.paño('solid',0x939994,a+.18,e-.167,y+.025,y+.041,.253)
      }
      for(const x of [a+.13,e-.19])
        f.resalte('solid',0x555d59,x,x+.071,.43,2.72,.218,.305)
      f.resalte('solid',0x555b53,a+.10,e-.11,2.63,2.82,.182,.322)
      f.resalte('solid',0x545952,a+.15,e-.15,.44,.51,.22,.299)
    }else f.paño('glass',0x6b7b74,a+.169,e-.151,.67,2.72,.181)
    f.resalte('solid',0x4e5c55,a+.087,e-.09,2.72,2.82,.146,.205)
    f.resalte('solid',0x7f8b81,a+.06,e-.07,3.02,6.38,.13,.217)
    f.paño('glass',0x929f97,a+.17,e-.17,3.18,6.25,.226)
    if(nivel===2)for(let i=1;i<7;i++){
      const y=3.15+i*.43
      f.resalte('solid',0x8a938a,a+.09,e-.10,y,y+.039,.22,.274)
    }
  }
  f.resalte('cement',0xb9b5a9,.07,f.L-.08,6.32,6.49,.13,.328)
}

function bloqueTerracota(b,predio,n,altura,T) {
  const [,pisos,,ring]=predio, paso=3.54, alto=.43+paso*pisos
  const cotas=ring.map(([x,z])=>altura(x,z)), base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/4)),z]
  const lote={face(m,p,c,uv){b.face(m,p.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const f=plano(lote,ring[i],ring[(i+1)%ring.length]), l=f.L
    if(l<.08)continue
    const curvo=i>=12&&i<=17
    if(curvo){
      const retiro=i===15||i===16?1.58:1.12
      const interior=-retiro
      f.paño('solid',0x817d72,0,l,-.42,3.49,interior)
      f.resalte('cement',0xbaad9c,.03,.37,.07,3.16,interior,.29)
      f.resalte('cement',0xb6ab9a,l-.42,l-.03,.07,3.16,interior,.29)
      f.resalte('cement',0xa77c68,0,l,3.08,3.492,interior,.55)
      const fondo = interior+.04
      f.paño('solid',0x424a49,.51,l-.58,.26,2.74,fondo)
      f.resalte('solid',0x706d63,.50,l-.57,2.63,2.77,interior,fondo+.06)
      if(i===15||i===16){
        const medio=l*.5
        f.resalte('solid',0x8d887a,medio-.022,medio+.022,.26,2.63,fondo,fondo+.06)
        f.resalte('solid',0x9a9486,medio-.13,medio-.091,1.02,1.26,fondo,fondo+.067)
        f.resalte('solid',0x9a9486,medio+.098,medio+.137,1.02,1.26,fondo,fondo+.067)
      }
      const q=f.p
      lote.face('cement',[q(.05,.16,.31),q(.05,.16,interior),q(l-.05,.16,interior),q(l-.05,.16,.31)],0x9f9787)
      lote.face('cement',[q(.04,3.08,interior),q(.04,3.08,.55),q(l-.04,3.08,.55),q(l-.04,3.08,interior)],0x877b6c)
    } else {
      f.paño('solid',0xb8a38c,0,l,-.42,3.50,0)
    }
    for(let nivel=1;nivel<pisos;nivel++){
      const y=nivel*paso-.04, e=Math.min(alto-.27,y+paso)
      if(e-y<.52)continue
      const piedra=[0xb37c64,0xbc876d,0xb07a63][(i+nivel)%3]
      const margen=Math.min(.21,l*.11), antepecho=y+.60, dintel=e-.34
      const fondo=-.14
      f.paño('solid',piedra,0,l,y,antepecho,0)
      f.paño('solid',piedra,0,l,dintel,e,0)
      f.paño('solid',piedra,0,margen,antepecho,dintel,0)
      f.paño('solid',piedra,l-margen,l,antepecho,dintel,0)
      // El tono del vidrio es difuso: steel incorpora una sonda de entorno
      // que lava el gris y tapa la lectura de los montantes en la curva.
      f.paño('solid',nivel%4===2?0x485153:0x50595a,margen,l-margen,antepecho,dintel,fondo)
      if(n===2||curvo){
        f.resalte('solid',0x978c7a,margen,l-margen,antepecho-.074,antepecho,fondo,.082)
        f.resalte('solid',0x9a8e7c,margen,l-margen,dintel-.056,dintel,fondo,.023)
        const luz=l-2*margen, modulos=Math.max(1,Math.round(luz/(curvo?1.60:2.45)))
        for(let j=1;j<modulos;j++){
          const a=margen+j*luz/modulos
          f.paño('solid',0xb8b4aa,a-.085,a+.085,antepecho+.008,dintel-.057,.037)
          if(n===2){
            const q=f.p,y0=antepecho+.008,y1=dintel-.057
            const izq=a-.085, der=a+.085
            lote.face('solid',[q(izq,y0,.037),q(izq,y0,fondo),q(izq,y1,fondo),q(izq,y1,.037)],0x9b988d)
            lote.face('solid',[q(der,y0,fondo),q(der,y0,.037),q(der,y1,.037),q(der,y1,fondo)],0xa09d90)
          }
        }
      }
    }
    f.resalte('solid',0xaaa599,0,l,alto-.38,alto,.012,.12)
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,z)),[])){
    const p=tri.map(i=>P([ring[i][0],alto,ring[i][1]]))
    const [a,e,f]=p
    if((e[0]-a[0])*(f[2]-a[2])>(e[2]-a[2])*(f[0]-a[0]))p.reverse()
    b.face('cement',p,0x8f8b81)
  }
}

function fachadaQuintessence(b,predio,n,altura) {
  const ring=predio[3]
  const niveles=ring.map(([x,z])=>altura(x,z))
  const base=(Math.min(...niveles)+Math.max(...niveles))/2
  const lote={face(m,p,c,uv){
    b.face(m,p.map(([x,y,z])=>[x,y+base-altura(x,z),z]),c,uv)
  }}
  // La línea de los perfiles sigue los mismos escalonamientos que la torre.
  const cuerpos=[
    [1,6,ring[2],ring[3],ring[0]],
    [6,10,[1121.38,86.16],[1121.43,98.95],[1068,98.98]],
    [10,19,[1121.3,90.2],[1121.4,98.9],[1071.6,99]],
    [19,21,[1121.2,90.3],[1121.3,98.8],[1097.8,98.8]]
  ]
  for(const [desde,hasta,A,B,C] of cuerpos){
    const sur=plano(lote,B,C)
    const este=plano(lote,A,B)
    for(let p=desde;p<hasta;p++){
      const y=.16+p*3.62
      for(const [f,limite] of [[sur,sur.L],[este,este.L]]){
        f.resalte('solid',0x6d7777,.035,limite-.035,y+.69,y+.79,.035,.214)
        f.resalte('solid',0x505e60,.035,limite-.035,y+.76,y+.847,.08,.290)
        if(f===sur&&p<16){
          for(const [f0,f1] of [[.19,.218],[.68,.702]]){
            const a=limite*f0,e=limite*f1
            f.paño('solid',0x4c5b58,a,e,y+.81,y+3.24,.181)
            const filas=n===2?9:5
            for(let k=0;k<filas;k++){
              const h=y+.86+k*2.26/filas
              f.paño('solid',0x66736c,a-.018,e+.018,h,h+.064,.231)
            }
          }
        }
        if(n===2&&f===sur){
          const paso=limite/Math.max(1,Math.round(limite/1.61))
          // Los cortes verticales se limitan a la banda exterior más próxima.
          const s=Math.min(limite-.12,limite*.32)
          for(let x=paso;x<s;x+=paso)
            f.paño('solid',0x778382,x-.022,x+.022,y+.86,y+3.04,.138)
        }
      }
    }
  }
  const f=plano(b,ring[3],ring[0])
  // Jardinera baja detrás de la acera y fuera de la llegada al acceso.
  const a=.73,e=5.33,d=.21
  f.resalte('cement',0x9f9a8b,a,e,.08,.41,d,1.03)
  const p=f.p
  b.face('grass',[p(a,.432,1.01),p(a,.432,d),p(e,.432,d),p(e,.432,1.01)],0x5c704e)
  if(n===2)for(let x=a+.30;x<e-.23;x+=.37){
    const h=.61+.05*Math.sin(x*12)
    b.face('oak',[p(x-.13,.42,.57),p(x-.13,h,.56),p(x+.14,h-.06,.60),p(x+.14,.42,.67)],0x687e51)
  }
}

function accesoQuintessence92(b,ring,n,altura,T,mats){
  if(!mats.vidrioMarquesina92)mats.vidrioMarquesina92=new T.MeshPhongMaterial({
    vertexColors:true,transparent:true,opacity:.46,depthWrite:false,side:T.DoubleSide,
    envMap:mats.env??null,combine:T.MixOperation,reflectivity:.12,specular:0x32403d,shininess:28
  })
  if(!mats.vidrioVestibulo92)mats.vidrioVestibulo92=new T.MeshPhongMaterial({
    color:0x526463,vertexColors:true,envMap:mats.env??null,combine:T.MixOperation,
    reflectivity:.085,specular:0x344041,shininess:34
  })
  const [A,B]=[ring[3],ring[0]], f=plano(b,A,B)
  const suelo=(a,d)=>{
    const [x,,z]=f.p(a,0,d)
    return altura(x,z)
  }
  const p=(s,y,d)=>{
    const [x,,z]=f.p(s,0,d)
    return [x,y+suelo(23.15,.41)-altura(x,z),z]
  }
  const lote={face(m,puntos,c,uv){b.face(m,puntos.map(([x,y,z])=>[x,y+suelo(23.15,.41)-altura(x,z),z]),c,uv)}}
  const mayor=plano(lote,A,B)
  const bahias=[[17.71,20.88],[21.77,24.93],[25.79,28.93]]
  // Mantener la geometría del acceso de dist/torres.js, incluidos los herrajes.
  // El paño original conserva sus reflejos en los niveles superiores.
  const accesoDesde=f.L*.413-5.73, accesoHasta=f.L*.413+5.73
  const bajos=[
    [.06,accesoDesde-.13,.044,0x697b7f],
    [accesoDesde+.14,accesoHasta-.14,-1.87,0x465559],
    [accesoHasta+.17,f.L-.075,.044,0x657579]
  ]
  for(const [s,e,d,color] of bajos){
    const m=d>0?'vidrioVestibulo92':'solid'
    const cantidad=Math.ceil((e-s)/1.61)
    for(let j=0;j<cantidad;j++){
      const a=s+j*(e-s)/cantidad,t=s+(j+1)*(e-s)/cantidad
      mayor.paño(m,j%5===2?(d>0?0x738486:0x4b5a5e):color,a,t,d>0?-1.22:.18,6.91,d)
      if(j)mayor.resalte('solid',0x767e7c,a-.026,a+.029,.38,6.88,d+.008,d+.044)
    }
    mayor.paño('solid',0x646f6e,s,e,3.34,3.43,d+.026)
    mayor.paño('solid',0x585f5e,s,e,.19,.36,d+.024)
  }
  for(const [s,e] of bahias){
    // Colgadores y placa de anclaje. El vano debajo queda libre.
    for(const x of [s-.055,e+.055])
      mayor.resalte('solid',0x888a81,x-.052,x+.052,2.91,3.48,.039,.112)

    const y=3.41, vuelo=2.84
    const techo=[p(s,y,.13),p(e,y,.13),p(e,y-.10,vuelo),p(s,y-.10,vuelo)]
    b.face('vidrioMarquesina92',techo.slice().reverse(),0x8daea1)
    const marco='solid',pulido=0x646e6c
    for(const a of [s,e]){
      b.rod(marco,pulido,p(a,y,.12),p(a,y-.10,vuelo),.048,.044,8)
      b.rod(marco,0x828783,p(a,2.84,.18),p(a,y-.09,vuelo-.07),.029,.027,7)
    }
    b.rod(marco,pulido,p(s,y-.10,vuelo),p(e,y-.10,vuelo),.048,.048,8)
    mayor.resalte('solid',0x64706a,s-.08,s+.112,2.84,3.48,.009,.26)
    mayor.resalte('solid',0x64706a,e-.104,e+.079,2.84,3.48,.009,.25)
    if(n===2)for(let j=1;j<3;j++){
      const a=s+j*(e-s)/3
      b.rod(marco,0x778581,p(a,y,.12),p(a,y-.10,vuelo),.022,.022,6)
    }
  }
  for(const [a,e] of [[17.19,21.87],[24.09,29.16]]){
    const P=(s,y,d)=>f.p(s,y,d)
    f.resalte('cement',0x929185,a,e,.12,.248,3.57,4.08)
    const profundidad=3.57
    // Testeros cerrados, y hojas irregulares sólo en el detalle próximo.
    f.resalte('grass',0x47553b,a+.09,e-.09,.249,.446,profundidad+.045,4.02)
    if(n===2)for(let s=a+.19;s<e-.15;s+=.18){
      const h=.51+.045*Math.sin(s*19), borde=4.017+.018*Math.sin(s*12)
      b.face('oak',[P(s-.085,.31,borde),P(s-.071,h-.017,borde-.039),
        P(s+.083,h,borde-.032),P(s+.08,.33,borde)],0x68745a)
      b.face('oak',[P(s-.08,h-.022,profundidad+.086),P(s+.09,h,profundidad+.075),
        P(s+.08,h-.014,borde-.045),P(s-.085,h-.023,borde-.054)],0x788665)
    }
  }
  // Número negro e independiente, sobre la jardinera del lado oriental.
  const numero={
    '7':['111','001','001','010','010'],
    a:['000','011','001','111','111'],
    '-':['000','000','111','000','000'],
    '0':['111','101','101','101','111'],
    '4':['101','101','111','001','001'],
  }
  const baseNumero=21.69, unidad=.052
  f.resalte('cement',0xbab5a7,baseNumero-1.10,baseNumero+.052,.153,.572,3.77,4.127)
  for(const [i,letra] of [...'7a-04'].entries())for(const [fila,linea] of numero[letra].entries()){
    for(let k=0;k<linea.length;k++)if(linea[k]==='1'){
      const s=baseNumero-(4*i+k+1)*unidad,y=.252+(4-fila)*unidad
      f.paño('solid',0x292d29,s,s+unidad*.93,y,y+unidad*.92,4.14)
    }
  }
  const sueloVado=(x,y,d)=>[x,y,bordeNorte92(x)-d]
  const [a,e]=[1097.22,1099.38]
  const baldosa=(d,D,y,Y,c)=>b.face('paving',
    [sueloVado(a,y,d),sueloVado(e,y,d),sueloVado(e,Y,D),sueloVado(a,Y,D)],c)
  baldosa(0,.40,.206,.25,0xb0ad9f)
  baldosa(.40,1.0,.25,.302,0xb4b1a3)
  baldosa(1.0,1.84,.302,.309,0xbab7aa)

  // Umbral occidental de 7a-24. La envolvente de la torre se conserva
  // encima del pórtico y los apoyos estrechos dejan abierta su entrada.
  const s=f.L-6.68,t=f.L-.92,frente=1.22
  const pasoPeatonal=t-1.12,pos=f.p
  f.paño('solid',0x2d3633,s,t,.20,3.39,.116)
  f.paño('solid',0x343e3a,s+.29,pasoPeatonal-.12,.29,2.91,.124)
  f.paño('solid',0x252d2a,pasoPeatonal+.12,t-.08,.28,2.65,.130)
  f.resalte('solid',0x716c60,pasoPeatonal-.078,pasoPeatonal+.094,.24,3.33,.114,.768)
  f.resalte('solid',0x58615a,pasoPeatonal+.189,pasoPeatonal+.228,.46,2.61,.128,.154)
  f.resalte('solid',0x817f73,t-.229,t-.173,1.08,1.144,.138,.182)
  f.resalte('cement',0xb5ad9d,s-.22,s+.045,.18,3.43,.087,frente)
  f.resalte('cement',0xb4ae9e,t-.059,t+.44,.18,3.47,.087,frente)
  f.resalte('cement',0xbeb7a9,s-.22,t+.44,3.40,3.65,.075,frente)
  b.face('solid',[pos(s,3.37,.106),pos(t,3.37,.106),pos(t,3.37,frente),pos(s,3.37,frente)].reverse(),0x504e46)
  b.face('paving',[pos(pasoPeatonal+.10,.222,.14),pos(pasoPeatonal+.10,.222,frente),
    pos(t-.06,.222,frente),pos(t-.06,.222,.14)].reverse(),0xa99d8a)
  f.resalte('solid',0x6e807b,s-.14,t+.36,3.66,4.39,.087,frente-.036)
  for(let x=s+.20;x<t+.19;x+=1.04)
    f.paño('solid',0x737b75,x-.028,x+.028,3.65,4.42,frente-.028)
  const extremo=f.L-.18
  f.resalte('cement',0xbeb5a7,extremo-1.18,extremo,.23,2.36,.091,frente+.048)
  const cifras={...numero,'2':['111','001','111','100','111']}
  const texto='7a-24',unidad24=.055
  for(const [i,c] of [...texto].entries())for(const [j,fila] of cifras[c].entries()){
    for(let k=0;k<fila.length;k++)if(fila[k]==='1'){
      const x=extremo-.095-(4*i+k+1)*unidad24,y=1.71+(4-j)*unidad24
      f.paño('solid',0x30322d,x,x+unidad24*.94,y,y+unidad24*.94,frente+.057)
    }
  }
  sueloPorton92(b,rampaOccidental92,3.58,n)
}

function edificioRosado92(b,predio,n,altura,T){
  const [,pisos,,ring]=predio,paso=3.14,alto=pisos*paso+.43
  const alturas=ring.map(p=>altura(...p)),base=(Math.max(...alturas)+Math.min(...alturas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3)),z]
  const lote={face(m,p,c,uv){b.face(m,p.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const f=plano(lote,ring[i],ring[(i+1)%ring.length]),l=f.L
    const haciaRamal=i===3||i===4
    const color=i%2?0xb88372:0xc18c7b
    if(i===3){
      const a=l*.17,e=l*.38,t=l*.58,s=l*.711
      for(const [inicio,fin] of [[0,a],[e,t],[s,l]])f.paño('solid',color,inicio,fin,-.35,3.45)
      for(const [inicio,fin] of [[a,e],[t,s]]){
        f.paño('solid',0x343f39,inicio,fin,.19,2.31,-1.21)
        f.resalte('brick',0xbd8975,inicio-.10,inicio+.05,.18,2.37,-1.21,.12)
        f.resalte('brick',0xbc8675,fin-.05,fin+.10,.18,2.37,-1.21,.12)
        f.resalte('solid',0x976f61,inicio,fin,2.31,3.44,-1.21,.11)
      }
      for(const a of [t-.67,s+.19])
        f.resalte('brick',0xb7826c,a,a+.53,.08,.59,.11,1.05)
      const q=f.p
      for(let j=0;j<3;j++){
        const d=1.38-j*.27,y=.271+j*.138
        lote.face('cement',[q(t,y,d-.28),q(s,y,d-.28),q(s,y,d),q(t,y,d)],0xbdab95)
      }
      for(const x of [t+.05,s-.05])
        b.rod('solid',0x706f64,q(x,.70,1.33),q(x,1.11,.50),.033,.032,7)
    }else f.paño('solid',color,0,l,-.35,3.45)
    if(l<3.6){f.paño('solid',color,0,l,3.45,alto);continue}
    const M=Math.max(1,Math.round(l/(haciaRamal?3.36:2.94))),w=l/M
    for(let k=1;k<pisos;k++){
      const y=paso*k+.31,h=y+paso-.36
      f.paño('solid',color,0,l,y-.31,y,0)
      f.paño('solid',color,0,l,h,y+paso-.31,0)
      for(let j=0;j<M;j++){
        const s=j*w,a=s+(haciaRamal?.22:.39),e=s+w-.34
        const retiro=haciaRamal?-.94:-.16
        f.paño('solid',color,s,a,y,h,0)
        f.paño('solid',color,e,s+w,y,h,0)
        const arco=i===3&&k===pisos-1&&(j===Math.floor(M/2)-1||j===Math.floor(M/2))
        if(arco){
          const medio=(a+e)*.5,radio=(e-a)*.50,lateral=y+.98,remate=h-.14
          const q=f.p
          f.paño('solid',0x303b38,a-.069,e+.069,y-.124,h+.036,-1.31)
          f.paño('solid',0x3c4949,a,e,y,lateral+.18,-1.24)
          const m=n===2?14:10
          for(let k=0;k<m;k++){
            const alfa=Math.PI*(m-k)/m,beta=Math.PI*(m-k-1)/m
            const s=medio+radio*Math.cos(alfa),t=medio+radio*Math.cos(beta)
            const Y=lateral+(remate-lateral)*Math.sin(alfa),H=lateral+(remate-lateral)*Math.sin(beta)
            lote.face('solid',[q(s,Y,0),q(s,h,0),q(t,h,0),q(t,H,0)],0x857670)
            lote.face('solid',[q(s,Y-.19,.077),q(s,Y+.062,.077),q(t,H+.062,.077),q(t,H-.19,.077)],0x666d6b)
            lote.face('solid',[q(s,Y-.18,-.28),q(s,Y-.18,.077),q(t,H-.18,.077),q(t,H-.18,-.28)],0x737673)
          }
          for(const borde of [a+.09,e-.21])for(let j=0;j<3;j++){
            const s=borde+j*.058
            f.resalte('solid',0x414945,s,s+.038,lateral-.33,lateral+.38,-.41,-.28)
          }
        }else f.paño('solid',haciaRamal&&k===pisos-1&&j===Math.floor(M*.5)?0x5a7880:0x565f61,a,e,y,h,retiro)
        if(haciaRamal){
          const q=f.p
          lote.face('solid',[q(a,y,0),q(a,h,0),q(a,h,retiro),q(a,y,retiro)],0x8d6c62)
          lote.face('solid',[q(e,y,retiro),q(e,h,retiro),q(e,h,0),q(e,y,0)],0x99786c)
          lote.face('solid',[q(a,h,0),q(e,h,0),q(e,h,retiro),q(a,h,retiro)],0x534e46)
          lote.face('solid',[q(a,y,retiro),q(e,y,retiro),q(e,y,0),q(a,y,0)],0x77675e)
          const mirador=i===3&&!arco&&(j===0||j===M-1)
          if(mirador){
            const s=a+.09,t=e-.09,d=.32
            f.resalte('solid',0xb6b2a7,s,t,y-.10,y+.159,-.21,d+.042)
            f.resalte('solid',0x8a8b81,s,t,h-.217,h-.091,-.19,d+.045)
            f.paño('solid',k%2===0?0x647572:0x61716d,s,t,y+.167,h-.217,d)
            f.paño('solid',0x556361,s,t,y+.19,y+.655,d+.011)
            for(const a of [s,(s+t)*.5,t-.058])
              f.resalte('solid',0xa5aba0,a,a+.054,y+.156,h-.195,-.02,d+.057)
            f.paño('solid',0x999d93,s,t,y+.657,y+.728,d+.049)
            lote.face('solid',[q(s,y+.16,0),q(s,h-.19,0),q(s,h-.19,d),q(s,y+.16,d)],0x737d74)
            lote.face('solid',[q(t,y+.16,d),q(t,h-.19,d),q(t,h-.19,0),q(t,y+.16,0)],0x848b80)
            continue
          }
          f.resalte('solid',0xa49a8a,a-.051,e+.061,y-.10,y+.095,retiro,.39)
          // La galería se ve detrás de una baranda, con aire sobre el
          // antepecho bajo y un canto de losa distinto del vidrio interior.
          f.paño('solid',0x768380,a-.037,e+.044,y+.11,y+.42,.405)
          f.resalte('solid',0xaaa99e,a-.04,e+.047,y+.92,y+.977,.394,.449)
          const tramos=n===2?4:2
          for(let k=0;k<=tramos;k++){
            const x=a+k*(e-a)/tramos
            f.paño('solid',0x92958d,x-.023,x+.023,y+.42,y+.94,.441)
          }
        }
      }
    }
    f.resalte('solid',color,.03,l-.03,alto-.64,alto,-.15,.129)
    if(i===3){
      for(const a of [l*.391,l*.564])
        f.resalte('brick',0xb88875,a,a+.41,1.17,alto-.37,-.11,.369)
    }
    if(haciaRamal)for(const a of [.16,l-.49])
      f.resalte('solid',color,a,a+.31,alto-.54,alto+.37,-.11,.22)
  }
  const puntos=ring.map(p=>new T.Vector2(...p))
  for(const tri of T.ShapeUtils.triangulateShape(puntos,[])){
    const v=tri.map(j=>P([ring[j][0],alto,ring[j][1]])),[a,e,f]=v
    if((e[2]-a[2])*(f[0]-a[0])<(e[0]-a[0])*(f[2]-a[2]))v.reverse()
    b.face('cement',v,0x8c8278)
  }
}

function viviendaBaja92(b,predio,n,altura,T){
  const [,pisos,,ring]=predio, paso=3.14, alto=.36+pisos*paso, terraza=(pisos-1)*paso
  const cotas=ring.map(([x,z])=>altura(x,z)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.3)),z]
  const lote={face(m,p,c,uv){b.face(m,p.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const f=plano(lote,ring[i],ring[(i+1)%ring.length]),l=f.L
    const ladrillo=0xc28a6a
    const garaje=i===5
    if(garaje){
      const s=l*.42,e=s+3.83
      const puerta=7.81,dintelPuerta=2.36
      f.paño('solid',ladrillo,0,puerta,-.33,3.14,0)
      f.paño('solid',ladrillo,puerta+1.66,s,-.33,3.14,0)
      f.paño('solid',ladrillo,puerta,puerta+1.66,dintelPuerta,3.14,0)
      f.resalte('solid',0xa88570,puerta-.12,puerta+.08,.23,dintelPuerta,-1.68,.07)
      f.resalte('solid',0xa88570,puerta+1.58,puerta+1.78,.23,dintelPuerta,-1.68,.07)
      f.paño('solid',0x333b35,puerta+.10,puerta+1.56,.27,dintelPuerta,-1.62)
      f.paño('solid',0x565b50,puerta+.23,puerta+1.42,.34,1.98,-1.589)
      f.resalte('solid',0x828278,puerta+1.25,puerta+1.43,1.05,1.106,-1.58,-1.533)
      f.resalte('cement',0xa0998a,puerta-.13,puerta+1.79,.09,.22,-1.35,1.36)
      for(const [a,e] of [[puerta-1.53,puerta-.28],[puerta+1.96,puerta+3.18]]){
        f.resalte('brick',0xac806b,a,e,.08,.57,.18,1.06)
        f.resalte('solid',0xb39983,a-.028,e+.035,.56,.62,.13,1.105)
      }
      f.paño('solid',ladrillo,e,l,-.33,3.14,0)
      const d=-1.46
      f.paño('solid',0x333b3c,s,e,-.12,2.22,d)
      f.resalte('solid',ladrillo,s,e,2.22,3.14,d,.025)
      f.resalte('solid',ladrillo,s-.17,s,-.28,2.22,d,.025)
      f.resalte('solid',ladrillo,e,e+.17,-.28,2.22,d,.025)
      const q=f.p
      lote.face('cement',[q(s,-.01,.08),q(s,-.01,d),q(e,-.01,d),q(e,-.01,.08)],0x6d6862)
      f.paño('solid',0x303634,s+.87,e-.92,.18,2.16,d+.033)
      f.resalte('solid',0xa87b63,s-1.71,s-.44,.12,.55,.14,.88)
      f.resalte('solid',0xa87b63,e+.41,e+1.73,.12,.55,.14,.88)
      for(const x of [s-1.36,e+1.43]){
        b.rod('solid',0x63645d,q(x,.56,.56),q(x,1.08,.56),.033,.029,7)
        b.rod('solid',0xe5e0cd,q(x,1.08,.56),q(x,1.26,.56),.11,.076,12)
      }
    }else f.paño('solid',ladrillo,0,l,-.33,3.14,0)
    if(i===5){
      const a=.62,e=6.42,y=1.34,h=2.72
      f.resalte('solid',0xa77f69,a-.084,e+.077,y-.083,h+.055,.024,.128)
      f.paño('solid',0x48534f,a,e,y,h,.154)
      for(let s=a+.99;s<e-.11;s+=.96)
        f.paño('solid',0x92998d,s-.028,s+.026,y,h,.171)
    }
    if(i===5||i===6){
      const s0=l*.42,s1=s0+3.83
      for(let x=1.4;x<l-1.6;x+=4.52){
        if(garaje&&(x<6.53||x+.72>s0-.18&&x<s1+.18||x+.72>7.69&&x<9.59))continue
        f.paño('solid',0x665c53,x,x+.70,1.28,1.57,.018)
        f.paño('solid',0xb7a090,x-.045,x+.75,1.24,1.286,.037)
      }
    }
    if(l<3.8){
      f.paño('solid',ladrillo,0,l,3.14,terraza,0)
      continue
    }
    const principal=i===5||i===6
    const cantidad=Math.max(1,Math.round(l/(principal?7.8:4.84))), ancho=l/cantidad
    const grises=[0x5e6a6d,0x596769,0x647172,0x687474]
    const filas=principal?pisos:pisos-2
    const intervalo=(terraza-paso)/filas
    for(let piso=0;piso<filas;piso++){
      const y=paso+piso*intervalo,bajo=y+intervalo*.275,fin=y+intervalo*.875,d=principal?-.18:-.31
      f.paño('solid',ladrillo,0,l,y,bajo,0)
      f.paño('solid',ladrillo,0,l,fin,y+intervalo,0)
      const juntas=[.18,.48,.81]
      for(const cota of juntas){
        const junta=y+(bajo-y)*cota
        f.paño('solid',0xb58267,0,l,junta,junta+.013,.012)
      }
      for(let j=0;j<cantidad;j++){
        const s=j*ancho,e=s+ancho,a=s+(principal?.12:.36)
        const c=e-(principal?.14:j%3===0?.43:.61)
        f.paño('solid',ladrillo,s,a,bajo,fin,0)
        f.paño('solid',ladrillo,c,e,bajo,fin,0)
        f.paño('solid',grises[(j+piso)%4],a,c,bajo,fin,d)
        f.paño('solid',0xc3a897,a-.065,c+.066,bajo-.065,bajo+.018,.072)
        const q=f.p
        lote.face('solid',[q(a,fin,0),q(c,fin,0),q(c,fin,d),q(a,fin,d)],0x745c50)
        lote.face('solid',[q(a,bajo,d),q(c,bajo,d),q(c,bajo,0),q(a,bajo,0)],0x8d7566)
        lote.face('brick',[q(a,fin,0),q(a,fin,d),q(a,bajo,d),q(a,bajo,0)],ladrillo)
        lote.face('brick',[q(c,fin,d),q(c,fin,0),q(c,bajo,0),q(c,bajo,d)],ladrillo)
        if(principal){
          f.paño('solid',0xaeb3a8,a,c,bajo+.026,bajo+.079,d+.076)
          f.paño('solid',0x9daba2,a,c,fin-.072,fin-.016,d+.076)
        }
        if(n===2){
          if((j+piso)%3===1)f.paño('solid',0x8f9994,a+.18,a+(c-a)*.54,bajo+.10,fin-.11,d+.027)
          const divisiones=Math.max(2,Math.round((c-a)/(principal?1.13:1.72)))
          const modulo=(c-a)/divisiones
          for(let k=1;k<divisiones;k++){
            const a1=a+k*modulo
            f.paño('solid',principal?0xb2b5ad:0x979b92,a1-.048,a1+.048,bajo,fin,d+.079)
            if(principal){
              const matiz=[0x657473,0x77847d,0x63706d,0x829087][(k+j*2+piso)%4]
              f.paño('solid',matiz,a1+.057,a1+modulo-.056,bajo+.09,fin-.072,d+.031)
            }
          }
        }
      }
    }
    f.resalte('solid',0x83776d,0,l,terraza-.11,terraza+.25,0,.115)
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,z)),[])){
    const p=tri.map(j=>P([ring[j][0],terraza,ring[j][1]]))
    const [a,e,c]=p
    if((e[0]-a[0])*(c[2]-a[2])>(e[2]-a[2])*(c[0]-a[0]))p.reverse()
    b.face('cement',p,0x898279)
  }
  const plantaAlta=[[1071.0,138.65],[1097.9,138.90],[1097.8,165.80],[1070.85,165.56]]
  for(let i=0;i<plantaAlta.length;i++){
    const f=plano(lote,plantaAlta[i],plantaAlta[(i+1)%plantaAlta.length])
    f.paño('solid',0x8e8b81,0,f.L,terraza,alto)
    const inferior=terraza+.63,superior=alto-.38
    const paños=Math.ceil((f.L-.54)/1.33),luz=(f.L-.54)/paños
    const colores=[0x768788,0x7d9090,0x738481,0x879695]
    for(let j=0;j<paños;j++){
      const a=.27+j*luz,e=a+luz
      f.paño('solid',colores[(j+(j%3===0?i:0))%4],a,e,inferior,superior,.027)
      f.paño('solid',0xabb0a6,a-.024,a+.024,inferior,superior,.054)
    }
    for(const y of [inferior-.07,superior-.012])
      f.resalte('solid',0x95988f,.16,f.L-.16,y,y+.081,.019,.093)
    f.resalte('solid',0xaaa294,0,f.L,alto-.107,alto,-.09,.087)
  }
  const f=plano(lote,ring[5],ring[6]), t=terraza
  for(const [a,e] of [[.27,f.L-4.86],[f.L-4.51,f.L-.22]]){
    f.paño('solid',0x717973,a,e,t+.24,t+.88,.09)
    f.paño('solid',0x9da396,a,e,t+.86,t+.916,.102)
    if(n===2)for(let x=a+.12;x<e-.07;x+=.94)
      f.paño('solid',0x848b82,x-.023,x+.022,t+.24,t+.89,.12)
  }
  if(n===2)for(let j=0;j<12;j++){
    const a=f.L*.64+j*.17,e=a+.173,p=f.p
    lote.face('solid',[p(a,t+2.77,-2.16),p(e,t+2.77,-2.16),p(e,t+2.52,-.47),p(a,t+2.52,-.47)],
      j%2?0xb69777:0x856e5e)
  }
  b.face('cement',plantaAlta.slice().reverse().map(([x,z])=>P([x,alto,z])),0x858782)

}

function fachadaBlanca92(b,predio,n,altura,T){
  const [,pisos,,ring]=predio,paso=3.14,alto=.43+pisos*paso
  const cotas=ring.map(r=>altura(...r)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.75)),z]
  const lote={face(m,p,c,uv){b.face(m,p.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const f=plano(lote,ring[i],ring[(i+1)%ring.length]),l=f.L
    if(l<.07)continue
    const principal=[3,6,7,9].includes(i)
    if(i===8){
      const a=l*.11,e=l*.93
      f.paño('cement',0x8e897d,0,a,-.40,3.48)
      f.paño('cement',0x8e897d,e,l,-.40,3.48)
      f.paño('cement',0x9b988c,a,e,2.63,3.48)
      f.paño('solid',0x383d3a,a,e,.07,2.63,-1.34)
      f.resalte('cement',0x989389,a-.10,a+.09,.07,2.63,-1.29,.11)
      f.resalte('cement',0x928e86,e-.10,e+.086,.07,2.63,-1.29,.11)
      const q=f.p
      const p=(s,d,y)=>[q(s,0,d)[0],y,q(s,0,d)[2]]
      const nivel=d=>d<=2.86?.059+.149*(d+1.31)/4.17:.208
      for(const [d,D,tono] of [[-1.31,0,0x686963],[0,2.86,0x86867f],[2.86,4.41,0x98958e]]){
        const paño=[p(a,d,nivel(d)),p(e,d,nivel(d)),p(e,D,nivel(D)),p(a,D,nivel(D))]
        b.face('old',paño,tono,paño.flatMap(([x,,z])=>[x*.52,z*.52]))
      }
      if(n===2)for(let d=-.73;d<2.72;d+=.46){
        const s=a+.13,t=e-.092
        b.face('old',[p(s,d,nivel(d)+.007),p(t,d,nivel(d)+.007),
          p(t,d+.022,nivel(d+.022)+.007),p(s,d+.022,nivel(d+.022)+.007)],0x76756f)
      }
    }else if(i===3||i===6){
      const a=l*.17,e=l*.87,d=-1.68
      f.paño('solid',0xb4b0a4,0,a,-.39,3.48)
      f.paño('solid',0xb4b0a4,e,l,-.39,3.48)
      f.paño('solid',0xbdb9ae,a,e,2.84,3.48,.105)
      f.paño('solid',0x363e38,a,e,.29,2.85,d)
      const q=f.p
      lote.face('solid',[q(a,2.83,0),q(e,2.83,0),q(e,2.83,d),q(a,2.83,d)],0x656259)
      lote.face('solid',[q(a,.28,d),q(e,.28,d),q(e,.28,.083),q(a,.28,.083)],0x9f9d8f)
      lote.face('solid',[q(a,.28,0),q(a,2.83,0),q(a,2.83,d),q(a,.28,d)],0x8b877c)
      lote.face('solid',[q(e,.28,d),q(e,2.83,d),q(e,2.83,0),q(e,.28,0)],0x939082)
      for(const [b,c,tono] of [[-.23,.083,0xb8b1a3],[-.89,-.23,0x9d9687]])
        lote.face('solid',[q(a,.289,b),q(e,.289,b),q(e,.289,c),q(a,.289,c)],tono)
      const p=(s,y,d)=>[q(s,0,d)[0],y,q(s,0,d)[2]]
      const s=e+.14,t=Math.min(l-.17,e+1.82)
      if(t>s+.23){
        b.face('solid',[p(s,.042,.42),p(s,.409,.42),p(t,.409,.42),p(t,.042,.42)],0x9f9889)
        b.face('solid',[p(s,.409,.42),p(t,.409,.42),p(t,.409,-.23),p(s,.409,-.23)].reverse(),0xb9b0a0)
        b.face('grass',[p(s+.04,.424,.379),p(t-.04,.424,.379),p(t-.04,.424,-.19),p(s+.04,.424,-.19)].reverse(),0x637959)
      }
      if(i===6){
        const s=l*.52,e=l*.758
        for(let k=0;k<7;k++){
          const y=.28+k*.128,d=2.47-k*.234
          b.face('solid',[p(s,y,d-.234),p(e,y,d-.234),p(e,y,d),p(s,y,d)],0xb3afa3)
          b.face('solid',[p(s,y-.129,d),p(s,y,d),p(e,y,d),p(e,y-.129,d)],0x948f85)
          b.face('solid',[p(s,y+.007,d-.068),p(e,y+.007,d-.068),p(e,y+.007,d+.021),p(s,y+.007,d+.021)],0xc7c3b7)
        }
        b.face('solid',[p(s,1.047,-1.61),p(e,1.047,-1.61),p(e,1.047,.831),p(s,1.047,.831)],0xa8a598)
        f.paño('solid',0x3e4843,s+.072,e-.073,1.05,2.72,d+.04)
        f.paño('solid',0x6b776f,(s+e)*.5-.018,(s+e)*.5+.018,1.06,2.71,d+.061)
        if(n===2){
          const trazos=[
            [[[.79,.86],[.26,.86],[.11,.51],[.53,.51]],[[.11,.51],[.02,.14],[.67,.14]]],
            [[[.74,.88],[.58,.16],[.21,.13],[.11,.34],[.31,.55],[.66,.52]]],
            [[[.27,.54],[.18,.16],[.46,.16]],[[.33,.72],[.31,.68]]],
            [[[.15,-.03],[.34,.76],[.69,.83]],[[.05,.50],[.61,.50]]],
            [[[.27,.54],[.18,.16],[.46,.16]],[[.33,.72],[.31,.68]]],
            [[[.69,.53],[.39,.56],[.21,.39],[.18,.18],[.52,.13]]],
            [[[.27,.54],[.18,.16],[.46,.16]],[[.33,.72],[.31,.68]]],
            [[[.41,.55],[.20,.52],[.09,.32],[.15,.16],[.42,.13],[.65,.29],[.66,.49],[.41,.55]]],
          ]
          const S=a-.13
          for(let j=0;j<trazos.length;j++)for(const parte of trazos[j]){
            const punto=([x,y])=>P(f.p(S-j*.120-x*.14,2.22+y*.177,.021))
            for(let k=1;k<parte.length;k++)
              b.rod('solid',0x555952,punto(parte[k-1]),punto(parte[k]),.012,.012,5)
          }
        }
        for(const x of [s-.115,e+.106]){
          b.rod('solid',0x49514b,p(x,.35,2.48),p(x,1.12,2.48),.029,.029,7)
          b.rod('solid',0x49514b,p(x,1.04,1.04),p(x,1.82,1.04),.029,.029,7)
          b.rod('solid',0x49514b,p(x,1.12,2.48),p(x,1.82,1.04),.034,.034,7)
          const [X,,Z]=p(x+(x<s?-.49:.49),0,1.37)
          b.box('solid',0x696960,X,.348,Z,.82,.52,1.74)
          b.box('solid',0x545d4a,X,.626,Z,.74,.07,1.65)
          for(let k=0;k<(n===2?8:4);k++){
            const z=Z-.68+.187*k
            b.rod('solid',0x687d55,[X,.61,z],[X+.12,.88+.22*Math.sin(k*2.32)**2,z],
              .114,.145,7)
          }
        }
      }
      const k=Math.max(2,Math.round((e-a)/2.94))
      for(let j=0;j<=k;j++){
        const c=a+j*(e-a)/k
        if(i!==6||c<l*.52-.22||c>l*.758+.22)
          f.resalte('cement',0xc2bdb0,c-.171,c+.171,.27,2.88,-1.36,-.84)
        if(n===2&&j<k){
          const ancho=(e-a)/k
          f.paño('solid',0x4b5751,c+.29,c+ancho-.29,.55,2.48,d+.027)
          f.paño('solid',0x858b80,c+ancho*.5-.024,c+ancho*.5+.024,.55,2.48,d+.043)
        }
      }
    }else f.paño('cement',0xa7a295,0,l,-.43,3.48)
    if(l<1.66){f.paño('solid',0xcfcac0,0,l,3.48,alto);continue}
    const M=Math.max(1,Math.round(l/(principal?3.28:2.95))),w=l/M
    for(let k=1;k<pisos;k++){
      const y=.34+k*paso,h=y+paso
      f.resalte('solid',0xd3d0c5,0,l,y,y+.57,-.23,.16+(principal?.055:0))
      f.paño('solid',0xd1cec3,0,l,h-.52,h,.083)
      for(let j=0;j<M;j++){
        const a=j*w,e=a+w,m=w*(principal?.135:.19)
        const caja=principal&&i!==6&&(j+2*k)%5===1, vino=principal&&i!==6&&(j+k)%4===1
        const pareja=principal&&!caja&&(j+k)%3===0&&j<M-1
        const d=caja?.19:principal?-.24:-.08
        f.paño('solid',vino?0x73504d:0xd4d1c7,a,a+m,y+.57,h-.52,.091)
        f.paño('solid',pareja?0x685b54:j===M-1||caja?0xe0ded4:0xd3d0c5,e-m,e,y+.57,h-.52,pareja?.051:caja?.234:.091)
        f.paño('solid',j%2?0x515e5e:0x495858,a+m,e-m,y+.58,h-.52,d)
        const q=f.p
        if(principal){
          const s=a+m,t=e-m
          lote.face('solid',[q(s,h-.52,.092),q(t,h-.52,.092),q(t,h-.52,d),q(s,h-.52,d)],0x9e9990)
          f.paño('solid',vino?0x674642:0x777f78,s,t,y+.59,y+.86,caja?.219:.135)
          if(caja)f.resalte('solid',0xd5d0c4,s-.032,t+.037,y+.83,y+.947,.041,.243)
          if(n===2)for(let c=s+.77;c<t-.32;c+=.75)
            f.paño('solid',0x9da29a,c-.027,c+.029,y+.90,h-.54,d+.031)
        }
      }
    }
    f.resalte('solid',0xd2cec2,0,l,alto-.24,alto,-.06,.103)
    if(n===2&&i===6){
      for(let s=l*.18;s<l*.83;s+=.47){
        const a=f.p(s,alto+.08,-.43)
        b.rod('solid',0x65795b,P(a),P(f.p(s+.04,alto+.51+.19*Math.sin(s*1.63)**2,-.47)),.118,.082,7)
      }
      f.paño('solid',0x81918b,l*.12,l*.87,alto+.04,alto+.57,.043)
      for(let s=l*.14;s<l*.86;s+=1.11)
        f.paño('solid',0xa0a89e,s,s+.032,alto+.037,alto+.58,.056)
    }
  }
  const [x,z]=[1025.12,78.9]
  b.box('solid',0xcac7bb,x,alto+base-altura(x,z)+.71,z,3.26,1.42,3.14,.004)
  const puntos=ring.map(p=>new T.Vector2(...p))
  for(const tri of T.ShapeUtils.triangulateShape(puntos,[])){
    const p=tri.map(i=>P([ring[i][0],alto,ring[i][1]])),[a,e,f]=p
    if((e[2]-a[2])*(f[0]-a[0])<(e[0]-a[0])*(f[2]-a[2]))p.reverse()
    b.face('cement',p,0x9c9a8f)
  }
}

function sueloPorton92(b,[a,e],distancia,n){
  const p=(x,d,y)=>[x,y,bordeNorte92(x)-d]
  const y=d=>d<.58?.207+d*.137:.286+(d-.58)*.014
  const textura=(x,z)=>[x*.65,z*.65]
  const pasos=Math.ceil(distancia/.52)
  for(let j=0;j<pasos;j++){
    const d=j*distancia/pasos,D=(j+1)*distancia/pasos
    const puntos=[p(a,d,y(d)),p(e,d,y(d)),p(e,D,y(D)),p(a,D,y(D))]
    const uv=[...textura(a,d),...textura(e,d),...textura(e,D),...textura(a,D)]
    b.face('paving',puntos,j%3?0xaf9d8e:0xa69282,uv)
  }
  if(n===2){
    const junta=(s,t,d,D,h,c)=>b.face('solid',[p(s,d,y(d)+h),p(t,d,y(d)+h),
      p(t,D,y(D)+h),p(s,D,y(D)+h)],c)
    for(let d=.32;d<distancia-.15;d+=.236){
      junta(a+.028,e-.032,d,d+.011,.005,0x8d8072)
      const fase=Math.round(d/.236)%2
      for(let x=a+.14+fase*.103;x<e-.072;x+=.23)
        junta(x,x+.012,d,d+.223,.005,0x918375)
    }
    if(a===rampaOccidental92[0]){
      const centro=(a+e)*.5
      for(let d=.67;d<distancia-.31;d+=.44){
        junta(centro-.069,centro+.069,d,d+.44,.007,0x9b6252)
        junta(centro-.036,centro+.036,d+.09,d+.286,.014,0xd9d5c6)
      }
    }
  }
}

function banderaPanama92(b,f){
  const mastil=10.46,salto=5.77,y=4.42,w=1.84
  const d=-.515
  b.rod('solid',0xb1b7b2,f.p(mastil,.27,d),f.p(mastil,salto+.13,d),.041,.033,8)
  b.rod('solid',0xbcc0ba,f.p(mastil,salto+.13,d),f.p(mastil,salto+.20,d),.053,.039,8)
  const p=(u,v)=>f.p(mastil+.054-u*w,y+1.32*v-.13*u,d+.106*Math.sin(u*7.1)*u)
  const doble=(c,vs)=>{
    b.face('solid',vs,c)
    b.face('solid',vs.slice().reverse(),c)
  }
  for(const [desde,hasta,tonoA,tonoB] of [[0,.5,0x2d5486,0xe2e1d8],[.5,1,0xe0dfd7,0xaa3a3e]]){
    for(let i=0;i<4;i++){
      const a=desde+(hasta-desde)*i/4,e=desde+(hasta-desde)*(i+1)/4
      doble(tonoA,[p(a,0),p(a,.5),p(e,.5),p(e,0)])
      doble(tonoB,[p(a,.5),p(a,1),p(e,1),p(e,.5)])
    }
  }
  for(const [x,h,c] of [[.25,.75,0x315b93],[.75,.25,0xad3d41]]){
    for(let i=0;i<10;i++){
      const vertice=i=>{
        const a=Math.PI*.5+i*Math.PI/5,r=i%2?.029:.079
        const punto=p(x+Math.cos(a)*r*.76,h+Math.sin(a)*r)
        punto[2]+=.014
        return punto
      }
      const centro=p(x,h)
      centro[2]+=.014
      doble(c,[centro,vertice(i),vertice(i+1)])
    }
  }
}

function pabellonPiedra92(b,predio,n,altura,T){
  const ring=predio[3],alto=6.42
  const alturas=ring.map(p=>altura(...p)),base=(Math.min(...alturas)+Math.max(...alturas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/2.8)),z]
  const lote={face(m,p,c,uv){b.face(m,p.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const f=plano(lote,ring[i],ring[(i+1)%ring.length]),l=f.L
    if(l<.09)continue
    f.paño('solid',0xbdb8aa,0,l,-.29,alto,0)
    if(l>2&&[5,6,8].includes(i)){
      f.paño('solid',0x475755,.17,l-.13,3.99,5.81,.023)
      f.resalte('solid',0x8c9287,.09,l-.083,3.91,4.05,.014,.19)
      f.resalte('cement',0xc3beb0,0,l,5.81,6.06,.024,.26)
      for(let s=.61;s<l-.10;s+=1.34)
        f.paño('solid',0x8f988e,s-.027,s+.029,4.03,5.81,.059)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const p=tri.map(i=>P([ring[i][0],alto,ring[i][1]])),[a,e,c]=p
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))p.reverse()
    b.face('cement',p,0x85847b)
  }
  const f=plano(b,[1058.89,98.13],[1036.15,97.63])
  const porton=[1.79,5.72],puerta=[12.34,14.03]
  const tonos=[0xbeb199,0xb8a990,0xc5b8a3,0xc1b49b,0xb2a48c,0xcabea8]
  for(const [a,e] of [[0,porton[0]],[porton[1],puerta[0]],[puerta[1],f.L]]){
    f.paño('solid',0x8a867d,a,e,.059,2.527,.010)
    f.resalte('solid',0x9f9c91,a,e,.063,.298,.018,.102)
    for(let k=0;k<8;k++){
      const y=.307+k*.272
      let s=a-.31*(k%2),j=0
      while(s<e-.03){
        const w=.46+((j*17+k*13)%19)*.024
        const x=Math.max(a+.014,s+.015),X=Math.min(e-.015,s+w-.013)
        if(X-x>.06){
          const q=f.p,perfil=.047+(j%3)*.015
          const ga=.042*Math.sin(k+j*3),gb=.043*Math.cos((k+3)*j+.4)
          const ancho=X-x
          const puntos=[q(x,y+.039+ga,perfil),q(x+ancho*.092,y+.232+gb,perfil),
            q(X-ancho*.152,y+.238-ga,perfil),q(X-ancho*.061,y+.013+gb,perfil)]
          b.face('solid',puntos,tonos[(j+3*k+(a>0?1:0))%tonos.length])
        }
        s+=w
        j++
      }
    }
  }
  for(const [a,e] of [porton,puerta]){
    f.paño('solid',0x454e47,a,e,.13,2.39,-.17)
    f.resalte('solid',a===porton[0]?0xcbc7ba:0xd4cdc0,a-.108,e+.108,2.361,2.578,-.20,.136)
    for(const s of [a,e-.095])
      f.resalte('solid',0xc7c2b6,s-.063,s+.088,.19,2.39,-.19,.111)
    if(n===2)for(let s=a+.124;s<e-.09;s+=a===porton[0]?.39:.114)
      f.paño('solid',0x626c61,s-.022,s+.024,.19,2.37,-.139)
    if(a===puerta[0]){
      f.paño('solid',0xd0cbbd,a+.37,a+.63,1.28,1.57,-.123)
      f.paño('solid',0xc0c0b2,a+.97,a+1.23,1.28,1.57,-.123)
    }
  }
  f.resalte('solid',0x655f52,0,f.L,2.516,2.63,-.24,.134)
  if(n===2){
    f.resalte('solid',0x536f7f,14.28,14.68,1.64,1.94,.044,.078)
    for(const y of [1.72,1.79,1.84])f.paño('solid',0xc3c6bb,14.35,14.63,y,y+.024,.085)
    f.resalte('solid',0x5d714b,10.00,10.62,1.48,2.10,.061,.084)
    const p=f.p
    const contorno=[p(10.16,1.91,.091),p(10.44,1.91,.091),
      p(10.43,1.70,.091),p(10.30,1.63,.091),p(10.16,1.70,.091)]
    for(let j=1;j<contorno.length-1;j++)
      b.face('solid',[contorno[0],contorno[j+1],contorno[j]],0xbeb28a)
    banderaPanama92(b,f)
    for(const [a,e] of [[.21,1.72],[5.76,12.26],[14.10,f.L-.24]]){
      b.rod('solid',0x696d62,p(a,2.677,-.116),p(e,2.677,-.116),.021,.021,6)
      for(let s=a+.25;s<e-.14;s+=.89)
        b.rod('solid',0x737568,p(s,2.59,-.128),p(s,2.865,-.184),.017,.015,6)
    }
  }
  sueloPorton92(b,[1053.19,1057.16],4.51,n)
}

function casaBajaDelSur92(b,predio,n,altura,T){
  const ring=predio[3],alto=6.28
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/2.9)),z]
  const lote={face(m,p,c,uv){b.face(m,p.map(P),c,uv)}}
  const vuelo=.81
  const cornisa=ring.map(([x,z],i)=>{
    const a=ring[(i+ring.length-1)%ring.length],e=ring[(i+1)%ring.length]
    const l=Math.hypot(x-a[0],z-a[1]),L=Math.hypot(e[0]-x,e[1]-z)
    if(l<.08||L<.08)return [x,z]
    const u=(z-a[1])/l,v=(a[0]-x)/l,U=(e[1]-z)/L,V=(x-e[0])/L
    const factor=Math.min(vuelo,l*.39,L*.39)/Math.max(.66,1+u*U+v*V)
    return [x+(u+U)*factor,z+(v+V)*factor]
  })
  for(let i=0;i<ring.length;i++){
    const f=plano(lote,ring[i],ring[(i+1)%ring.length]),l=f.L
    if(l<.08)continue
    const frente=[1,3,5,6,10,11].includes(i)
    const j=(i+1)%ring.length,[x,z]=cornisa[i],[X,Z]=cornisa[j]
    const canto=[P([x,alto-.22,z]),P([x,alto,z]),P([X,alto,Z]),P([X,alto-.22,Z])]
    b.face('old',canto,0x8c8c86)
    b.face('old',[P([x,alto,z]),P([ring[i][0],alto,ring[i][1]]),
      P([ring[j][0],alto,ring[j][1]]),P([X,alto,Z])],0x95948b)
    b.face('old',[P([X,alto-.22,Z]),P([ring[j][0],alto-.22,ring[j][1]]),
      P([ring[i][0],alto-.22,ring[i][1]]),P([x,alto-.22,z])],0x6e6e67)
    if(frente){
      const M=Math.max(1,Math.round(l/3.27)),w=l/M
      const crema=0xc4bbaa
      f.paño('solid',crema,0,l,-.41,.83,0)
      f.paño('solid',crema,0,l,2.73,3.55,0)
      f.paño('solid',crema,0,l,5.63,alto,0)
      for(let j=0;j<M;j++){
        const a=(j+.17)*w,e=(j+.78)*w,d=-.243
        f.paño('solid',crema,j*w,a,.83,2.73,0)
        f.paño('solid',crema,e,(j+1)*w,.83,2.73,0)
        f.paño('solid',0x455a50,a,e,.97,2.66,d)
        f.resalte('old',0x56675d,a-.075,e+.075,.701,.981,-.05,.132)
        if(n===2)for(let k=1;k<=4;k++){
          const x=a+k*(e-a)/5,h=.733+(k%3)*.057
          lote.face('old',[f.p(x-.10,h,.134),f.p(x-.048,h+.023,.134),
            f.p(x+.148,h+.127,.134),f.p(x+.078,h+.081,.134)],0x718276)
        }
        f.resalte('solid',0xb9b19d,a-.085,e+.085,2.63,2.75,-.033,.167)
        for(let s=a+.096;s<e-.029;s+=n===2?.168:.349)
          f.paño('solid',0x52675b,s,s+.037,.986,2.60,.062)
        const q=f.p
        lote.face('solid',[q(a,2.666,0),q(e,2.666,0),q(e,2.666,d),q(a,2.666,d)],0x9a9585)
      }
      if(n===2)for(let y=.24;y<6.23;y+=.223)
        if(y<.83||y>2.75&&y<3.43||y>5.68)
          f.paño('solid',0xb6ad9a,0,l,y,y+.013,.016)
      f.resalte('solid',0xa6a497,0,l,3.14,3.39,.019,.184)
      if(i===3){
        const p=f.p
        for(const [a,e] of [[.22,l*.38],[l*.52,l-.23]]){
          f.resalte('solid',0xa19a89,a,e,.05,.49,.30,.43)
          for(let s=a+.08;s<e-.08;s+=.19)
            {
              const a=p(s,.486,.458),e=p(s,1.35,.458)
              b.rod('solid',0x415044,P(a),P(e),.021,.020,6)
              if(n===2)b.rod('solid',0x9b8860,P(e),P(p(s,1.43,.458)),.024,.008,7)
            }
          b.rod('solid',0x4c524c,p(a,1.226,.423),p(e,1.226,.423),.021,.021,6)
        }
      }
      for(let j=0;j<M;j++){
        const a=(j+.135)*w,e=(j+.87)*w
        f.paño('solid',0xb1a996,j*w,a,3.55,5.63,0)
        f.paño('solid',0xb1a996,e,(j+1)*w,3.55,5.63,0)
        const d=-.224,q=f.p
        f.paño('solid',j%2?0x596762:0x4c5c57,a,e,3.55,5.63,d)
        lote.face('solid',[q(a,3.55,0),q(a,5.63,0),q(a,5.63,d),q(a,3.55,d)],0x918779)
        lote.face('solid',[q(e,3.55,d),q(e,5.63,d),q(e,5.63,0),q(e,3.55,0)],0x9b9181)
        lote.face('solid',[q(a,5.63,0),q(e,5.63,0),q(e,5.63,d),q(a,5.63,d)],0x8d8374)
        f.resalte('solid',0xaba293,a-.046,e+.046,3.497,3.576,-.11,.11)
        for(let k=1;k<3;k++){
          const s=a+k*(e-a)/3
          f.paño('solid',0x455a51,s-.029,s+.031,3.56,5.62,d+.052)
        }
        f.paño('solid',0x4d6157,a,e,4.68,4.737,d+.059)
        f.resalte('old',0x62766b,a-.035,e+.039,3.31,3.55,-.018,.104)
        if(n===2&&j%2===0&&l>3.8){
          const q=(s,y)=>P(f.p(s,y,.44))
          b.rod('solid',0x4b564d,q(a,3.91),q(e,3.91),.021,.021,7)
          for(let x=a+.111;x<e-.11;x+=.253){
            const c=(a,z)=>q(x+.10*Math.cos(a),3.71+.179*Math.sin(a)+z)
            for(let k=0;k<8;k++)
              b.rod('solid',0x576059,c(k*Math.PI/4,0),c((k+1)*Math.PI/4,0),.012,.012,5)
          }
        }
      }
    }else f.paño('solid',0xb1a996,0,l,-.41,alto)
  }
  for(const indice of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const p=indice.map(i=>P([ring[i][0],alto,ring[i][1]])),[a,e,c]=p
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))p.reverse()
    b.face('cement',p,0x8d8a7d)
  }
}

function pasoSurCarreraOcho92(b,n){
  const lados=[[1023.68,136.14,1023.84,150.63],[1014.84,136.33,1015.12,148.92]]
  for(const [x,z,X,Z] of lados){
    const l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l
    const P=(s,y)=>[x+s*u,y,z+s*v]
    for(const y of [.47,1.027])
      b.rod('solid',0x5d7464,P(.07,y),P(l-.08,y),.024,.024,7)
    for(let k=.11;k<l-.078;k+=1.62)
      b.rod('solid',0x536b5c,P(k,.156),P(k,1.076),.035,.029,n===2?8:6)
  }
}

function ladrilloHastial92(b,predio,n,altura,T){
  const [,pisos,,ring]=predio,paso=3.18,alto=.43+pisos*paso
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.1)),z]
  const lote={face(m,p,c,uv){b.face(m,p.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const f=plano(lote,ring[i],ring[(i+1)%ring.length]),l=f.L
    const ladrillo=0xa67862,q=f.p
    const paño=(c,a,e,y,h,d=0)=>{if(e-a>.022&&h-y>.021)f.paño('solid',c,a,e,y,h,d)}
    const claro=0xb3a18d
    const remate=i===5
    const juntaPiso=.34+paso
    const zocalo=(inicio,fin,bajo,alto)=>{
      const tono=remate?0x957060:0x916e60
      f.paño('old',tono,inicio,fin,bajo,alto,0)
      if(n!==2||i<3||fin-inicio<.21)return
      for(let y=Math.max(.015,bajo+.07);y<alto-.04;y+=.142){
        const fila=Math.round(y/.142),base=(fila%2)*.169
        f.paño('old',0x8b6d60,inicio+.009,fin-.009,y,y+.014,.008)
        if(!remate)continue
        for(let s=inicio+.146+base;s<fin-.031;s+=.338){
          f.paño('old',0x8b6d60,s,s+.013,y+.014,Math.min(y+.142,alto-.01),.008)
          if((Math.round(s/.338)+fila)%6===0&&s+.29<fin)
            f.paño('old',0x9c7563,s+.017,s+.29,y+.019,Math.min(y+.126,alto-.015),.006)
        }
      }
    }
    if(remate){
      const a=l*.24,e=l*.67,d=-1.03
      zocalo(0,a,-.31,juntaPiso)
      zocalo(e,l,-.31,juntaPiso)
      zocalo(a,e,2.82,juntaPiso)
      paño(0x3e4741,a,e,.19,2.69,d)
      for(let s=a+.14;s<e-.092;s+=n===2?.201:.36)
        paño(0x5e6860,s,s+.03,.23,2.61,d+.039)
      const arco=(t,d)=>q((a+e)*.5+Math.cos(t)*(e-a)*.5,2.56+.26*Math.sin(t),d)
      for(let k=0;k<12;k++){
        const a=Math.PI*(12-k)/12,e=Math.PI*(11-k)/12
        const A=arco(a,.222),E=arco(e,.222)
        lote.face('solid',[A,[A[0],A[1]+.13,A[2]],[E[0],E[1]+.13,E[2]],E],claro)
        lote.face('solid',[A,E,arco(e,d),arco(a,d)],0x847b6b)
      }
    }else zocalo(0,l,-.32,juntaPiso)
    const M=Math.max(1,Math.round(l/(remate?3.0:3.11))),w=l/M
    for(let k=1;k<pisos;k++){
      const y=.34+k*paso,h=y+paso,d=remate?-.51:-.24
      paño(ladrillo,0,l,y,y+.67)
      paño(ladrillo,0,l,h-.32,h)
      let anterior=0
      for(let j=0;j<M;j++){
        const a=j*w+w*.14,e=(j+1)*w-w*.12
        paño(ladrillo,anterior,a,y+.67,h-.32)
        paño(j%2?0x54605b:0x485752,a,e,y+.67,h-.32,d)
        paño(0x8e9387,(a+e)*.5-.031,(a+e)*.5+.031,y+.69,h-.33,d+.039)
        lote.face('solid',[q(a,h-.32,0),q(e,h-.32,0),q(e,h-.32,d),q(a,h-.32,d)],0x79695b)
        lote.face('solid',[q(a,y+.67,0),q(a,h-.32,0),q(a,h-.32,d),q(a,y+.67,d)],0x876451)
        lote.face('solid',[q(e,y+.67,d),q(e,h-.32,d),q(e,h-.32,0),q(e,y+.67,0)],0x876451)
        if(remate&&j%2===0){
          const A=a-.043,E=e+.043,vuelo=.49
          f.resalte('solid',claro,A,E,y+.553,y+.667,d,vuelo)
          b.rod('solid',0x4c544d,P(q(A,y+1.45,vuelo)),P(q(E,y+1.45,vuelo)),.025,.025,7)
          for(let s=A+.08;s<E-.06;s+=n===2?.236:.471)
            b.rod('solid',0x535b53,P(q(s,y+.668,vuelo)),P(q(s,y+1.44,vuelo)),.019,.018,6)
        }else paño(claro,a-.067,e+.063,y+.562,y+.68,.185)
        anterior=e
      }
      paño(ladrillo,anterior,l,y+.67,h-.32)
    }
    f.resalte('solid',claro,0,l,alto-.17,alto+.031,-.07,.129)
    if(remate){
      const a=l*.18,e=l*.77,m=(a+e)*.5,y=alto,alza=1.74,d=.092
      lote.face('solid',[q(a,y,d),q(m,y+alza,d),q(e,y,d)],ladrillo)
      for(const [inicio,fin,h,H] of [[a,m,y,y+alza],[m,e,y+alza,y]]){
        b.rod('solid',0xb49e89,P(q(inicio,h,d+.071)),P(q(fin,H,d+.071)),.061,.056,7)
        lote.face('solid',[q(inicio,h,d),q(inicio,h,-2.71),q(fin,H,-2.71),q(fin,H,d)],0xa48d77)
      }
      const Q=(t,r)=>q(m+r*Math.cos(t),alto+.52+r*.68*Math.sin(t),d+.028)
      for(let k=0;k<10;k++){
        const a=Math.PI*(10-k)/10,e=Math.PI*(9-k)/10
        lote.face('solid',[Q(a,.55),Q(e,.55),q(m,alto+.52,d+.028)],0x53605a)
        lote.face('solid',[Q(a,.64),Q(e,.64),Q(e,.55),Q(a,.55)],claro)
      }
    }
  }
  const pos=ring.map(([x,z])=>P([x,alto,z]))
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const p=tri.map(i=>pos[i]),[a,e,c]=p
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))p.reverse()
    b.face('cement',p,0x9a8a7b)
  }
}

function terracotaPosterior92(b,predio,n,altura,T){
  const [,pisos,,ring]=predio,paso=3.14,alto=.43+pisos*paso
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.4)),z]
  const lote={face(m,p,c,uv){b.face(m,p.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const f=plano(lote,ring[i],ring[(i+1)%ring.length]),l=f.L
    const ladrillo=0xb5826a
    const M=Math.max(1,Math.round(l/3.48)),w=l/M
    f.paño('solid',ladrillo,0,l,-.39,3.24)
    for(let piso=1;piso<pisos;piso++){
      const y=piso*paso+.13,h=y+paso
      f.paño('solid',ladrillo,0,l,y,y+.73)
      f.paño('solid',ladrillo,0,l,h-.40,h)
      for(let j=0;j<M;j++){
        const a=j*w,e=a+w,g=a+w*.17,G=e-w*.18,d=i<2?-.23:-.087
        f.paño('solid',ladrillo,a,g,y+.73,h-.40)
        f.paño('solid',ladrillo,G,e,y+.73,h-.40)
        f.paño('solid',j%3===1?0x586362:0x4b5556,g,G,y+.73,h-.40,d)
        if(i<2){
          const q=f.p
          lote.face('solid',[q(g,h-.40,0),q(G,h-.40,0),q(G,h-.40,d),q(g,h-.40,d)],0x806359)
          lote.face('solid',[q(g,y+.73,0),q(g,h-.40,0),q(g,h-.40,d),q(g,y+.73,d)],0x987d6a)
          lote.face('solid',[q(G,y+.73,d),q(G,h-.40,d),q(G,h-.40,0),q(G,y+.73,0)],0x927360)
          if(n===2)f.paño('solid',j%3===0?0x687775:0x5e6b68,g+.05,G-.06,y+.81,h-.46,d+.028)
          f.resalte('solid',0x9d8e80,g-.054,G+.054,y+.67,y+.751,.006,.069)
          if(n===2&&(j+piso)%3!==0)
            f.paño('solid',0x969a91,(g+G)*.5-.031,(g+G)*.5+.028,y+.745,h-.45,d+.062)
        }
      }
    }
    f.resalte('solid',0xa58575,0,l,alto-.13,alto+.11,.001,.098)
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const p=tri.map(i=>P([ring[i][0],alto,ring[i][1]])),[a,e,c]=p
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))p.reverse()
    b.face('solid',p,0x8a7f76)
  }
}

function frenteCarreraNueve92(b,predio,n,altura,T){
  const [id,pisos,perfil,ring]=predio, tipo=conjuntosCarreraNueve92.get(id)
  const norte=tipo==='miradoresNorte'||tipo==='beigeNorte'
  const norteGris=tipo==='miradoresNorte', porton=tipo==='portonSur'
  const esquinero=tipo==='beigeNorte', bajasSur=tipo==='terrazasSur'||tipo==='retiroSur'
  const paso=perfil===2?3.54:3.14,alto=.36+(norteGris?pisos-1:pisos)*paso
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.21)),z]
  const lote={face(m,p,c,uv){b.face(m,p.map(P),c,uv)}}
  const muro=norteGris?0xc1a392:esquinero?0x9a9388:porton?0xe0aa89:['terrazasSur','retiroSur','retornoSur'].includes(tipo)?0xa77159:0xcda58d
  for(let i=0;i<ring.length;i++){
    const f=plano(lote,ring[i],ring[(i+1)%ring.length]),l=f.L,p=f.p
    if(l<.04)continue
    const frente=norteGris?i===14:norte?i===3:porton?i===1:tipo==='bandasSur'?i===6||i===8||i===0:bajasSur?i===1:i===0
    const retorno=norteGris?i===11||i===6:norte?i===2:porton?i===6:tipo==='bandasSur'?i===3:bajasSur?i===(tipo==='terrazasSur'?7:3):i===3
    const largo=frente||retorno
    if(esquinero&&i===0){
      const a=l*.49,e=l*.91,D=-.32
      f.paño('brick',muro,0,l,-.34,alto)
      // El plano de ladrillo de esquina no se cierra con aplacado color crema.
      const junta=n===2?.33:.61
      for(let y=.51;y<alto-.55;y+=junta)
        f.paño('brick',muro,a,e,y,y+.105,.022)
      f.resalte('cement',0x98948a,l*.94,l-.085,.21,alto-.31,.022,.31)
      f.resalte('cement',0xb6b2ab,a,e,alto-.31,alto+.055,D,.069)
      continue
    }
    if(!largo){
      f.paño('brick',muro,0,l,-.34,alto)
      const M=Math.max(1,Math.round(l/4.14)),w=l/M
      if(l>4.4)for(let k=1;k<pisos;k++){
        const h=.69+k*paso
        for(let j=0;j<M;j++){
          const a=(j+.22)*w,e=(j+.77)*w
          f.paño('solid',norte?0x59615e:0x535e5b,a,e,h,h+1.51,.014)
          if(n===2)f.paño('solid',0x7d7d70,a-.048,e+.048,h-.101,h+.014,.051)
        }
      }
      continue
    }
    const suelo=(m,c,a,e,d,D,y,Y)=>b.face(m,
      [p(a,0,d),p(e,0,d),p(e,0,D),p(a,0,D)].map(([x,,z],k)=>[x,k<2?y:Y,z]),c,
      [a*.7,d*.7,e*.7,d*.7,e*.7,D*.7,a*.7,D*.7])
    if(frente&&(l>7||tipo==='bandasSur'&&i===8)){
      const a=l*(norteGris?.18:porton?.21:.23),e=l*(norteGris?.49:porton?.71:.71)
      const d=norteGris?-1.28:porton?-1.16:-.89,y=norteGris?.22:.18,h=norteGris?2.57:2.54
      const acceso=norteGris?0x625647:porton?0x405261:norte?0x484d46:0x423d37
      f.paño('brick',muro,0,a,-.35,paso+.23)
      const A=l*.58,E=l*.89
      if(norteGris){
        f.paño('brick',muro,e,A,-.35,paso+.23)
        f.paño('brick',muro,E,l,-.35,paso+.23)
        f.paño('brick',muro,A,E,2.65,paso+.23)
      }else f.paño('brick',muro,e,l,-.35,paso+.23)
      f.paño('brick',muro,a,e,h,paso+.23)
      f.paño('solid',acceso,a,e,y,h,d)
      lote.face('solid',[p(a,h,0),p(e,h,0),p(e,h,d),p(a,h,d)],0x72665a)
      lote.face('brick',[p(a,y,0),p(a,h,0),p(a,h,d),p(a,y,d)],muro)
      lote.face('brick',[p(e,y,d),p(e,h,d),p(e,h,0),p(e,y,0)],muro)
      f.resalte('cement',norteGris?0xb4aca1:0x9c8271,a-.13,e+.13,h-.034,h+.16,.008,.35)
      const pasoLama=porton?.21:.29
      if(norteGris||porton)for(let s=a+.088;s<e-.05;s+=n===2?pasoLama:pasoLama*2)
        f.paño('solid',porton?0x586a77:0x8c8270,s,s+.057,y+.036,h-.09,d+.064)
      if(porton){
        f.resalte('solid',0xa87e66,.24,a-.13,.70,1.43,.018,.057)
        f.paño('solid',0xb98c72,.34,a-.22,.79,1.34,.060)
        const m=(a+e)/2
        f.paño('solid',0x647280,m-.04,m+.042,y+.029,h-.019,d+.081)
        f.paño('old',0xb7b5a8,m-.095,m+.096,1.54,1.637,d+.102)
        suelo('cement',0xbdb9b0,a-.45,e+.45,d+.04,6.85,.236,.199)
      }else if(norteGris){
        const H=2.65,D=-1.71
        for(let k=0;k<4;k++){
          const y=1.16+k*.107
          f.resalte('solid',0x595a51,E+.084,E+.24,y,y+.062,.01,.040)
        }
        for(const x of [a+.03,(a+e)*.5,e-.062])
          f.paño('solid',0xada69a,x-.045,x+.045,.31,2.41,d+.099)
        for(const y of [.62,1.03,1.48,1.91,2.29])
          f.paño('solid',0x7e837e,a+.19,e-.16,y,y+.037,d+.118)
        f.resalte('solid',0x424b4b,.31,a-.31,.77,2.42,.004,.028)
        for(const y of [.96,1.49,2.06])
          f.paño('solid',0x8b8f87,.31,a-.29,y,y+.038,.035)
        lote.face('old',[p(A,H,.03),p(E,H,.03),p(E,H,D),p(A,H,D)],0x676056)
        lote.face('brick',[p(A,.20,.03),p(A,H,.03),p(A,H,D),p(A,.20,D)],0x816c5d)
        lote.face('brick',[p(E,.20,D),p(E,H,D),p(E,H,.03),p(E,.20,.03)],0x7a6355)
        f.paño('solid',0x546168,A+.036,E-.04,.65,H,D)
        f.resalte('cement',0x9d9080,A-.16,E+.12,H-.089,H+.153,.026,1.03)
        const borde=A+(E-A)*.63
        for(const s of [A+.09,borde,E-.08])
          f.paño('solid',0x8a8880,s-.029,s+.032,.66,H,D+.031)
        f.resalte('solid',0xadaba0,borde-.09,borde-.046,1.213,1.563,D+.033,D+.095)
        for(let k=0;k<4;k++){
          const d=1.85-k*.29
          const g=.237+k*.128
          suelo('cement',0xc5c2b9,A-.08,E+.07,d-.29,d,g,g)
          b.face('solid',[p(A-.08,g-.127,d),p(A-.08,g,d),p(E+.07,g,d),p(E+.07,g-.127,d)],0xb1aea5)
        }
        suelo('cement',0xbab7af,A-.08,E+.07,D+.01,.689,.621,.621)
        for(const [s,t] of [[E+.16,l-.15],[.12,a-.37]]){
          if(t-s<.15)continue
          const y=.48
          f.resalte('solid',0x555755,s,t,.055,y,.42,1.29)
          for(let fila=0;fila<5;fila++){
            const h=.067+fila*.075
            for(let x=s+((fila%2)*.11);x<t-.035;x+=.245){
              const X=Math.min(x+.228,t-.011)
              f.paño('solid',[0x5e625f,0x71716b,0x565852][(Math.floor(x*8)+fila)%3],x,X,h,h+.058,1.298)
            }
          }
          for(let x=s+.22;x<t-.21;x+=.63)
            f.paño('solid',0x363c39,x,x+.084,.235,.319,1.302)
          suelo('grass',0x738456,s+.07,t-.07,.42,1.23,y+.017,y+.017)
          for(let x=s+.19;x<t-.11;x+=.39)
            b.rod('solid',0x657653,p(x,y+.023,.91),p(x+.055,y+.53+.17*Math.sin(x*1.73)**2,.93),.21,.13,7)
        }
        suelo('pavers',0xaa9987,a-.15,e+.16,d+.05,3.15,.225,.216)
        for(let j=0;j<9;j++){
          const y=3.15+j*.64
          suelo('pavers',j%2?0xc2b4a9:0xb6aaa0,a-.20,e+.20,y,y+.616,.237,.237)
        }
        const [x,,z]=p(.65,0,1.02)
        b.rod('solid',0x7e8076,[x,.46,z],[x-.08,1.19,z-.045],.18,.103,7)
      }else if(esquinero){
        const inicio=Math.max(e+.29,l*.68),fin=l-.34
        f.resalte('brick',muro,inicio,fin,.08,.56,.28,1.77)
        suelo('grass',0x70855e,inicio+.09,fin-.1,.38,1.62,.583,.583)
        for(let j=0;j<(n===2?12:5);j++){
          const u=inicio+.13+(fin-inicio-.28)*j/(n===2?11:4),h=.82+.15*(j%3)
          b.rod('solid',0x647751,p(u,.58,1.18),p(u+.07,h,1.23),.148,.12,7)
        }
        if(n===2)for(const u of [inicio+.27,fin-.48]){
          b.rod('trunk',0x6c6250,p(u,.61,.88),p(u,1.87,.91),.046,.031,7)
          for(let j=0;j<7;j++){
            const a=j*Math.PI*2/7
            b.rod('oak',0x6f845c,p(u,1.88,.91),p(u+.59*Math.cos(a),1.68+.14*(j%2),.91+.59*Math.sin(a)),.054,.092,6)
          }
        }
      }else if(!norte){
        suelo('paving',0x989185,a-.19,e+.25,.077,2.42,.21,.187)
        if(bajasSur||tipo==='retornoSur'){
          const inicio=l*.71,fin=l*.91
          for(let k=0;k<3;k++){
            const d=1.40-k*.27,y=.225+.134*k
            suelo('old',0xaa9f90,inicio,fin,d-.27,d,y,y)
            b.face('old',[p(inicio,y-.132,d),p(inicio,y,d),p(fin,y,d),p(fin,y-.132,d)],0x82786b)
          }
          f.paño('solid',0x53463b,inicio,fin,.50,2.48,.022)
          if(n===2)for(let x=inicio+.18;x<fin-.08;x+=.21)
            f.paño('solid',0x493e35,x,x+.015,.525,2.449,.029)
          f.resalte('brick',muro,fin+.04,Math.min(l-.04,fin+.52),.13,.71,.045,1.36)
          const [X,,Z]=p(fin+.21,.72,.81)
          b.rod('solid',0x6e7952,[X,.72,Z],[X-.05,1.06,Z+.04],.125,.165,8)
        }
        for(let k=0;k<3;k++){
          const d=2.64-k*.29,y=.27+k*.11
          suelo('cement',0xb3a69b,a-.04,e+.06,d-.29,d,y,y)
          b.face('solid',[p(a-.04,y-.105,d),p(a-.04,y,d),p(e+.06,y,d),p(e+.06,y-.105,d)],0x9e8c79)
        }
        for(const [s,t,D] of [[.11,a-.25,1.48],[e+.22,l-.16,2.48]]){
          if(t-s<.30)continue
          f.resalte('brick',muro,s,t,.14,.51,D-.22,D)
          f.resalte('brick',muro,s+.07,t-.07,.16,.71,D-.63,D-.43)
          suelo('grass',0x758258,s+.06,t-.07,D-.41,D-.18,.54,.54)
          if(n===2)for(let x=s+.31;x<t-.19;x+=.39){
            const y=.58+.11*Math.sin(x*3.78)**2
            b.rod('solid',0x61734d,p(x,.44,D-.48),p(x+.07,y,D-.54),.16,.146,7)
          }
        }
      }
    }else f.paño('brick',muro,0,l,-.34,paso+.24)
    if(tipo==='beigeNorte'&&frente){
      const lateral=l*.35,medio=l*.65
      f.paño('brick',muro,medio,l,-.20,paso+.24)
      for(let k=1;k<pisos;k++){
        const y=k*paso+.24,h=y+paso-.16
        const a=medio+(l-medio)*.18,e=l-(l-medio)*.15
        f.paño('brick',muro,medio,l,y,y+.61)
        f.paño('brick',muro,medio,l,h-.37,h)
        f.paño('brick',muro,medio,a,y+.61,h-.37)
        f.paño('brick',muro,e,l,y+.61,h-.37)
        f.resalte('solid',0x454e50,a,e,y+.61,h-.37,-.17,.024)
        if(n===2)f.paño('solid',0x737e80,(a+e)/2-.025,(a+e)/2+.025,y+.64,h-.40,.038)
        f.paño('solid',0x879090,.24,lateral-.26,y+.33,h-.30,-.47)
        for(const x of [.42,(lateral+.12)*.5,lateral-.32])
          f.paño('solid',0xb9b8ad,x-.032,x+.037,y+.33,h-.31,-.42)
        f.resalte('cement',0xb8b6ad,.05,lateral-.11,y+.26,y+.51,-.51,.63)
        f.paño('solid',0x798a8f,.09,lateral-.16,y+.52,y+1.35,.635)
        f.paño('solid',0x464e50,.09,lateral-.16,y+1.33,y+1.38,.641)
        f.paño('solid',0x4f5b5d,lateral+.49,medio-.37,y+.71,h-.57,-.16)
        f.paño('solid',0xb4ac9f,lateral-.09,lateral+.18,y,h,.23)
        f.paño('solid',0xc3b6a3,0,lateral-.09,y,y+.30,.031)
        f.paño('solid',0xc3b6a3,0,lateral-.09,h-.27,h,.031)
        f.paño('solid',0xb5a791,lateral+.18,medio,y,y+.66,.034)
        f.paño('solid',0xb5a791,lateral+.18,medio,h-.53,h,.034)
        f.paño('solid',0xaea18e,lateral+.18,lateral+.47,y+.65,h-.54,.032)
        f.paño('solid',0xaea18e,medio-.35,medio,y+.65,h-.54,.032)
        f.paño('solid',0x555957,lateral+.54,medio-.44,y+.73,y+.83,-.11)
      }
      f.paño('solid',0x484e4b,.35,medio-.25,.21,1.05,.32)
      for(const x of [.37,medio*.5,medio-.29])
        b.rod('solid',0x4a514d,P(p(x,alto+.22,-.64)),P(p(x,alto+1.15,-.64)),.038,.038,8)
      for(const d of [-.64,-2.06])
        b.rod('solid',0x4a514d,P(p(.31,alto+1.15,d)),P(p(medio-.26,alto+1.15,d)),.045,.045,8)
      for(let x=.39;x<medio-.34;x+=.73)
        b.rod('solid',0x454c49,P(p(x,alto+1.15,-.64)),P(p(x,alto+1.15,-2.06)),.033,.033,6)
      continue
    }
    if(!norte&&frente&&!porton){
      const a=l*.22,e=l*.81, retiro=.85
      f.resalte('brick',muro,a,e,alto+.06,alto+.64,-retiro-.26,-retiro)
      if(n===2&&e-a>3)f.resalte('grass',0x71825b,a+.52,e-.50,alto+.64,alto+.72,-retiro-.12,-retiro-.03)
    }
    const M=Math.max(1,Math.round(l/(largo?3.55:3.04))),w=l/M
    for(let k=1;k<(norteGris?pisos-1:pisos);k++){
      const y=.24+k*paso,h=y+paso, y0=y+.61,y1=h-.47
      const gris=(norteGris||esquinero&&frente)&&largo, banda=!norte&&!porton&&largo
      const atlas=porton&&frente, vacio=norte&&k>=pisos-2&&retorno
      const D=gris?(k>=pisos-2?-.61:.16):atlas?.074:-.33
      if(gris&&frente){
        const a=.19,e=l-.19,vuelo=k>=pisos-2?.32:.57
        f.paño('solid',k%2?0x68767c:0x627178,a,e,y0,y1,D)
        f.paño('solid',0x99887b,0,a,y0,y1,0)
        f.paño('solid',0x99887b,e,l,y0,y1,0)
        f.resalte('solid',0x53595a,a-.06,e+.06,y+.44,y0+.04,D,vuelo)
        f.resalte('solid',0x777c7b,a-.06,e+.06,y+.59,y+.72,D,vuelo+.016)
        if(k>=pisos-2)f.resalte('solid',0x77574a,a,e,y1-.14,y1,D,.15)
        for(let x=.27;x<l-.19;x+=1.37){
          f.paño('solid',0x8c9597,x-.026,x+.028,y0,y1,D+.027)
          if((Math.floor(x/1.37)+k)%3===1)
            f.paño('solid',0xa4a8a5,x+.036,Math.min(e,x+1.18),y0+.17,y1-.05,D+.013)
        }
        f.paño('brick',muro,0,l,y,y0)
        f.paño('brick',muro,0,l,y1,h)
        continue
      }
      f.paño('brick',muro,0,l,y,y0)
      f.paño('brick',muro,0,l,y1,h)
      if(banda&&frente){
        f.resalte('solid',0xc5c2b8,.09,l-.09,y+.47,y+.73,-.18,.39)
        if(tipo==='bandasSur'&&i===6){
          const ancho=l*.24
          f.resalte('solid',0x4d5d63,l*.18,l*.18+ancho,y+.18,h-.14,.10,.53)
          f.paño('solid',0x859093,l*.18+ancho*.56,l*.18+ancho*.60,y+.21,h-.18,.548)
        }
      }
      for(let j=0;j<M;j++){
        const s=j*w,t=s+w,a=s+w*(gris?.09:banda?.054:.20),e=t-w*(gris?.062:banda?.055:.14)
        f.paño('brick',muro,s,a,y0,y1)
        f.paño('brick',muro,e,t,y0,y1)
        const v=gris?[0x5a666a,0x4d5c60,0x67757a]:atlas?[0x44585f,0x4f626a,0x52646b]:[0x57615f,0x626a67,0x505d5b]
        f.paño('solid',v[(k+i+j)%3],a,e,y0,y1,D)
        lote.face('solid',[p(a,y0,0),p(a,y1,0),p(a,y1,D),p(a,y0,D)],0x7a7369)
        lote.face('solid',[p(e,y0,D),p(e,y1,D),p(e,y1,0),p(e,y0,0)],0x726d65)
        lote.face('solid',[p(a,y1,0),p(e,y1,0),p(e,y1,D),p(a,y1,D)],0x7f796f)
        if(gris||atlas||banda){
          const canto=esquinero?0xb6b7b1:gris?0x69706f:atlas?0x878c88:0xbab3a7
          const vuelo=esquinero?.74:gris?.61:atlas?.26:banda?.47:.21
          f.resalte('solid',canto,a-.09,e+.083,y+.44,y0+.035,D,vuelo)
          f.paño('solid',gris?0x727777:canto,a-.09,e+.083,y+.49,y+.565,vuelo+.006)
          for(const x of n===2?[a+.075,a+(e-a)*.35,a+(e-a)*.70,e-.062]:[a+(e-a)*.48])
            f.paño('solid',gris?0x7d827a:0x666f68,x-.024,x+.027,y0+.022,y1-.015,D+.027)
          if(n===2&&!gris&&(k+j)%4===0)
            f.paño('old',0x9b9c90,e-(e-a)*.31,e-.058,y0+.21,y1-.047,D+.013)
        }else{
          f.paño('cement',norte?0xa69c8c:0xb09988,a-.067,e+.06,y0-.103,y0+.019,vacio?.25:.18)
          f.paño('solid',0x73796d,(a+e)*.5-.033,(a+e)*.5+.029,y0,y1,D+.033)
        }
      }
    }
    f.resalte('cement',norteGris?0x73776f:0xa69481,0,l,alto-.21,alto+.055,-.039,largo?.162:.076)
    if(bajasSur&&frente&&n===2){
      const a=l*.16,e=l*.53
      f.resalte('brick',muro,a,e,alto+.014,alto+.39,-.64,-.31)
      suelo('grass',0x73815f,a+.06,e-.06,-.59,-.34,alto+.398,alto+.398)
    }
    if(largo&&norte&&n===2){
      const y=alto+.16
      b.rod('solid',0x575c56,P(p(.28,y+.48,-.61)),P(p(l-.26,y+.48,-.61)),.034,.034,7)
      for(let a=.28;a<l-.25;a+=.9)
        b.rod('solid',0x62675d,P(p(a,y,-.61)),P(p(a,y+.49,-.61)),.023,.023,7)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const p=tri.map(i=>P([ring[i][0],alto,ring[i][1]])),[a,e,c]=p
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))p.reverse()
    b.face('cement',p,0x8b8176)
  }
}

function esquinaNovena92(b,n){
  if(n!==2)return
  const sardinel=x=>102.2+(x-896)*(103.6-102.2)/(1108.2-896)
  for(const [x,w] of [[951.45,.62],[952.30,.52],[953.18,.57]]){
    const z=sardinel(x)-1.95,p=θ=>[x+w*.49*Math.cos(θ),.229+.645*Math.sin(θ),z]
    for(let k=0;k<9;k++)b.rod('steel',0x68706a,p(k*Math.PI/9),p((k+1)*Math.PI/9),.026,.026,8)
    for(const a of [x-w*.49,x+w*.49])b.box('old',0x99968a,a,.218,z,.097,.058,.14)
  }
  for(const x of [950.17,954.64]){
    const z=sardinel(x)-.86
    b.rod('steel',0x4f5450,[x,.181,z],[x,.64,z],.051,.046,7)
  }
  const x=954.57,z=98.96
  b.box('brick',0x888176,x,.41,z,3.05,.49,.64,-.007)
  b.box('grass',0x64795b,x,.68,z,2.89,.075,.49,-.007)
  for(let j=0;j<9;j++){
    const X=x-1.30+j*.31
    b.rod('oak',0x70855e,[X,.65,z],[X+.07,.86+.08*Math.sin(j*2)**2,z+.043],.12,.105,7)
  }
  for(let j=0;j<6;j++){
    const z=103.24+j*.60
    b.face('paint',[[937.48,.222,z],[937.48,.222,z+.29],[940.53,.222,z+.29],[940.53,.222,z]],0xe2ded1)
  }
}

function señalEstacionamiento92(b,n){
  const x=973.20,z=101.41
  const P=(s,y,d=0)=>[x+d,y,z-s]
  const h=2.12
  b.rod('solid',0x777c78,P(0,.15),P(0,2.36),.032,.032,8)
  for(let i=0,N=n===2?24:15;i<N;i++){
    const a=Math.PI*2*i/N,e=Math.PI*2*(i+1)/N
    const q=(r,a,d)=>P(r*Math.cos(a),h+r*Math.sin(a),d)
    b.face('solid',[P(0,h,.039),q(.235,a,.039),q(.235,e,.039)],0x9d3939)
    b.face('solid',[P(0,h,.041),q(.185,a,.041),q(.185,e,.041)],0xe2ddd1)
  }
  for(const [a,e] of [[[-.056,-.111],[-.056,.105]],[[-.056,.105],[.034,.105]],[[.034,.105],[.078,.078]],[[.078,.078],[.078,.008]],[[.078,.008],[-.056,.008]]])
    b.rod('solid',0x323430,P(a[0],h+a[1],.047),P(e[0],h+e[1],.047),.013,.013,7)
  b.rod('solid',0xa54542,P(-.155,h+.147,.068),P(.155,h-.147,.068),.017,.017,7)
}

function ciclorutaMediana92(b,d,n){
  const tramo=d[2].find(([t,p])=>t===6&&p[0]?.[0]===943.4&&p[1]?.[0]===1107.2)
  if(!tramo)return
  const [a,e]=tramo[1],f=plano(b,a,e)
  const piso=(s,t,ancho,y,m,c)=>{
    const p=f.p
    b.face(m,[p(s,y,-ancho),p(t,y,-ancho),p(t,y,ancho),p(s,y,ancho)],c,
      [s/3.2,0,t/3.2,0,t/3.2,2*ancho/3.2,s/3.2,2*ancho/3.2])
  }
  const inicio=.42,fin=f.L-2.41,paso=n===2?2.12:3.64
  for(let s=inicio;s<fin;s+=paso)piso(s,Math.min(fin,s+paso),.84,.172,'old',0x899092)
  if(n===2)for(let s=inicio+2.07;s<fin-1.4;s+=5.6)
    piso(s,s+1.39,.032,.183,'paint',0xc5ad61)
  for(const d of [-.81,.81]){
    const p=f.p,y=.182
    b.face('paint',[p(inicio,y,d-.019),p(fin,y,d-.019),p(fin,y,d+.019),p(inicio,y,d+.019)],0xc7c7ba)
  }
}

function entornoCarreraNueve92(b,n){
  if(n!==2)return
  const eje=x=>104.9+(x-941.6)*1.1/(1108.2-941.6)
  const tramo=(m,c,a,e,d,D,y)=>b.face(m,[[a,y,eje(a)+D],[e,y,eje(e)+D],
    [e,y,eje(e)+d],[a,y,eje(a)+d]],c,[a*.71,D*.71,e*.71,D*.71,e*.71,d*.71,a*.71,d*.71])
  for(let x=950.3;x<992.2;x+=.47)
    tramo('paint',0xc9c9c0,x,x+.22,2.21,2.30,.165)
  for(const d of [-1.23,1.23]){
    tramo('paint',0xdbd9cd,951.8,954.12,d-.055,d+.055,.165)
    b.face('paint',[[951.96,.166,eje(951.96)+d-.29],[950.9,.166,eje(950.9)+d],[951.96,.166,eje(951.96)+d+.29]],0xd7d6cc)
  }
  tramo('paint',0xd0cfc2,949.87,956.42,-.039,.035,.165)
  for(let d=-2.0;d<2.19;d+=.65)
    tramo('paint',0xd0cfc4,947.3,948.48,d,d+.31,.166)

  const A=982.3,E=985.8
  const sardinel=x=>bordeNorte92(x)
  b.face('pavers',[[A,.225,sardinel(A)-1.04],[E,.225,sardinel(E)-1.04],
    [E,.157,sardinel(E)+.047],[A,.157,sardinel(A)+.047]],0xb3aba2,[0,0,2.15,0,2.15,.65,0,.65])
  b.rod('solid',0x91918b,[988.88,.21,102.22],[988.85,6.35,102.10],.114,.075,9)
  for(const v of [.27,.04])for(let j=0;j<8;j++){
    const cable=t=>[988.85-13.1*t,5.98+v-.41*Math.sin(Math.PI*t),102.10+.25*t]
    b.rod('solid',0x454b44,cable(j/8),cable((j+1)/8),.014,.014,6)
  }
  b.rod('solid',0x747970,[989.10,.233,100.97],[989.10,.246,100.97],.294,.297,16)
  b.rod('solid',0x555a54,[989.10,.247,100.97],[989.10,.254,100.97],.250,.250,16)

  for(const [x,z] of [[981.4,115.1],[993.2,114.8]]){
    b.box('solid',0x989d96,x,.201,z,.67,.095,.64)
    b.rod('solid',0x737d78,[x,.225,z],[x-.038,4.94,z],.056,.041,8)
    b.rod('solid',0x737d78,[x-.038,4.94,z],[x-.038,5.08,z+.52],.043,.041,7)
    b.box('solid',0xa4aaa2,x-.036,5.08,z+.51,.18,.08,.31)
    b.box('solid',0xaaa99a,x+1.16,.157,z-.39,.66,.043,.53)
  }
  b.rod('solid',0x514936,[984.81,.65,111.99],[985.52,4.15,111.71],.25,.128,8)
  b.rod('solid',0x5e563f,[985.41,3.77,111.72],[985.94,5.96,111.83],.149,.052,7)
}

function residencialPaneles92(b,predio,n,altura,T){
  const [,pisos,,huella]=predio,paso=3.14
  const cotas=huella.map(p=>altura(...p))
  const base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.1)),z]
  const lote={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const cx=huella.reduce((s,p)=>s+p[0],0)/huella.length
  const cz=huella.reduce((s,p)=>s+p[1],0)/huella.length
  const panel=0x909a98,piedra=0x5e5750
  const secciones=[[0,pisos-5,1],[pisos-5,pisos-2,.89],[pisos-2,pisos,.76]]
  for(const [desde,hasta,escala] of secciones){
    const ring=huella.map(([x,z])=>[cx+(x-cx)*escala,cz+(z-cz)*escala])
    const fin=.28+hasta*paso
    for(let i=0;i<ring.length;i++){
      const f=plano(lote,ring[i],ring[(i+1)%ring.length]),l=f.L
      const frente=i===0||i===1||i===11
      if(!desde&&i===0){
        for(const [a,e] of [[.55,l*.31],[l*.56,l-.56]]){
          f.resalte('cement',0xa9a9a1,a,e,.05,.39,1.7,2.06)
          f.resalte('solid',0x363c39,a,e,1.42,1.47,1.84,1.91)
          for(let q=a+.14;q<e-.11;q+=n===2?.22:.46)
            f.paño('solid',0x373b3a,q,q+.032,.39,1.44,1.90)
          for(const q of [a+.07,e-.20])f.resalte('cement',0xaaaaa0,q,q+.13,.38,1.55,1.77,2.03)
          f.resalte('solid',0x657453,a+.11,e-.11,.18,.87,.68,1.67)
          if(n===2)for(let q=a+.32;q<e-.23;q+=.48){
            const A=P(f.p(q,.68,1.20)),B=P(f.p(q+.04,1.02+.07*Math.sin(q*3.1),1.25))
            b.rod('solid',0x626f51,A,B,.15,.21,7)
            for(let j=0;j<3;j++)
              b.rod('solid',0x7a8258,A,P(f.p(q+(j-1)*.079,1.17+.09*(j%2),1.44)),.015,.006,5)
          }
        }
      }
      if(l<2.1){
        if(!desde)f.paño('solid',piedra,0,l,-.35,.28+2*paso)
        f.paño('cement',panel,0,l,.28+Math.max(desde,2)*paso,fin)
        continue
      }
      if(!frente){
        if(!desde)f.paño('solid',piedra,0,l,-.35,.28+2*paso)
        f.paño('cement',panel,0,l,.28+Math.max(desde,2)*paso,fin)
        if(l>=4){
          const M=Math.max(1,Math.round(l/4.75)),w=l/M
          for(let k=Math.max(desde,2);k<hasta;k++){
            const y=.28+k*paso
            for(let j=0;j<M;j++)f.paño('solid',0x657772,(j+.22)*w,(j+.82)*w,y+.63,y+paso-.40,.018)
          }
        }
        continue
      }
      const M=Math.max(1,Math.round(l/3.25)),w=l/M
      for(let k=desde;k<hasta;k++){
        const y=.28+k*paso,h=y+paso
        const zocalo=k<2,tono=zocalo?piedra:panel
        const bajo=y+(zocalo?.32:.59),alto=h-.33
        if(!k)f.paño('solid',piedra,0,l,-.36,y)
        f.paño('solid',tono,0,l,y,bajo)
        if(zocalo&&n===2){
          const juntas=[y+.08,y+.20]
          for(const h of juntas)f.paño('solid',0x45403a,0,l,h,h+.011,.012)
        }
        f.paño('solid',tono,0,l,alto,h)
        for(let j=0;j<M;j++){
          const s=j*w,e=s+w,a=s+w*.125,c=e-w*.125
          const logia=!zocalo&&frente&&(j%4===1||i===1&&j%4===2)
          const fondo=logia?-.72:zocalo&&frente&&j===Math.floor(M/2)?-.66:-.13
          f.paño('solid',tono,s,a,bajo,alto)
          f.paño('solid',tono,c,e,bajo,alto)
          f.paño('glass',zocalo?0x505857:0x687a72,a,c,bajo,alto,fondo)
          if(logia){
            f.paño('glass',0x738681,a,c,bajo,bajo+.59,.125)
            f.paño('solid',0x666d68,a,c,bajo+.59,bajo+.645,.137)
          }
          if(n===2&&frente){
            const b1=a+.075,b2=c-.075,p=f.p
            lote.face('solid',[p(a,alto,.033),p(b1,alto-.065,fondo),p(b2,alto-.065,fondo),p(c,alto,.033)],0xaeb6b2)
            if(!zocalo&&!logia){
              const izquierdo=[p(a,bajo,.033),p(a,alto,.033),p(b1,alto-.065,fondo),p(b1,bajo+.051,fondo)]
              const derecho=[p(b2,bajo+.051,fondo),p(b2,alto-.065,fondo),p(c,alto,.033),p(c,bajo,.033)]
              lote.face('solid',izquierdo,0x687571)
              lote.face('solid',derecho,0xa5ada8)
            }
            f.paño('solid',0x5a6560,(a+c)*.5-.026,(a+c)*.5+.026,bajo,alto,fondo+.034)
          }
        }
      }
      f.paño('cement',0xa8ada7,0,l,fin-.07,fin+.27,.034)
    }
    for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>[ring[i][0],fin,ring[i][1]])
      const [a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      lote.face('cement',v,0xa1a49e)
    }
  }
}

function frentePañeteCalle92(b,[,pisos,,ring],n,altura,T){
  const paso=3.14,alto=.43+pisos*paso
  const cotas=ring.map(p=>altura(...p))
  const base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const forma=ring.map(p=>new T.Vector2(...p))
  const signo=Math.sign(T.ShapeUtils.area(forma))
  const opaco=0xb4bcb0,oscuro=0x565e57
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.7)),z]
  const lote={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const rod=(m,c,a,e,d,D)=>b.rod(m,c,P(a),P(e),d,D,6)
  for(let i=0;i<ring.length;i++){
    const f=plano(lote,ring[i],ring[(i+signo+ring.length)%ring.length]),l=f.L
    const {p,paño,resalte}=f
    if(l<.06)continue
    paño('solid',opaco,0,l,-.38,alto)
    const carretera=signo===1?i===6:i===7
    const M=Math.max(1,Math.round(l/(carretera?4.28:5.11))),w=l/M
    for(let k=0;k<pisos;k++){
      const y=.69+k*paso
      paño('solid',oscuro,0,l,y-.28,y-.04,.024)
      for(let j=0;j<M;j++){
        const a=(j+.16)*w,e=(j+.84)*w
        paño('solid',oscuro,a-.05,e+.05,y-.055,y+1.57,.029)
        paño('glass',k===0?0x59635c:0x687a76,a,e,y,y+1.52,.046)
        if(n===2){
          for(const q of [a+.055,(a+e)*.5,e-.053])paño('solid',0xa1a9a0,q-.028,q+.028,y,y+1.52,.068)
          if(k===0&&carretera)for(let q=a+.12;q<e-.09;q+=.20)
            paño('solid',0x464e47,q,q+.028,y+.05,y+1.48,.093)
        }
      }
    }
    if(carretera){
      const medio=l*.51
      for(const [a,e] of [[l*.10,l*.32],[l*.67,l*.90]]){
        resalte('solid',0x414a45,a,e,-.29,2.36,.07,.245)
        for(let y=.12;y<2.27;y+=.18)paño('solid',0x58635d,a+.08,e-.08,y,y+.026,.331)
        if(n===2){
          const a1=a+.2,e1=e-.2
          resalte('cement',0x9b9d8f,a1,e1,.04,.38,.80,1.34)
          for(let x=a1+.2;x<e1-.15;x+=.44)
            rod('solid',0x617353,p(x,.38,1.08),p(x+.05,.75+.10*Math.sin(x),1.075),.145,.177)
        }
      }
      for(const x of [medio-1.18,medio+1.18]){
        rod('solid',0x6d7670,p(x,.45,1.91),p(x,1.13,1.91),.026,.025)
        rod('solid',0x6d7670,p(x,.83,.48),p(x,1.55,.48),.026,.025)
        rod('solid',0x6d7670,p(x,1.13,1.91),p(x,1.55,.48),.034,.032)
      }
      paño('solid',0x3e4640,medio-1.18,medio+1.18,.70,2.64,.082)
      resalte('cement',oscuro,medio-1.32,medio+1.32,.38,.77,-.02,.72)
      for(let j=0;j<4;j++)
        resalte('cement',0x908f83,medio-1.18,medio+1.18,.18,.29+.12*j,.19,1.93-.37*j)
      for(const x of [medio-1.38,medio+1.27])
        resalte('solid',0x734b42,x,x+.14,.86,1.12,.02,.095)
    }
    resalte('solid',0x61534a,0,l,alto-.18,alto+.15,-.04,.16)
  }
  const retirada=ring.map(([x,z])=>[816.0+(x-816)*.77,74.9+(z-74.9)*.70])
  for(let i=0;i<retirada.length;i++){
    const f=plano(lote,retirada[i],retirada[(i+signo+retirada.length)%retirada.length])
    const l=f.L
    f.paño('glass',0x576962,0,l,alto+.02,alto+2.07,0)
    f.resalte('solid',0x65564b,0,l,alto+2.02,alto+2.32,-.025,.10)
    if(n===2)for(let q=.31;q<l-.21;q+=.91)
      f.paño('solid',0x8a9088,q,q+.041,alto+.05,alto+1.99,.019)
  }
  for(const tri of T.ShapeUtils.triangulateShape(retirada.map(p=>new T.Vector2(...p)),[])){
    const v=tri.map(i=>P([retirada[i][0],alto+2.32,retirada[i][1]])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x787a71)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>[ring[i][0],alto+base-altura(...ring[i]),ring[i][1]]),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x85877d)
  }
}

function residencialParqueOccidental92(b,[id,pisosRaw,,ring],n,altura,T){
  const casa=id===1902290929,obra=id===1005581347,crema=id===229070472
  const pisos=casa?3:obra?5:pisosRaw,paso=casa?2.96:3.11,alto=.38+pisos*paso
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const area=Math.sign(T.ShapeUtils.area(ring.map(p=>new T.Vector2(...p))))
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.33)),z]
  const lote={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const muro=casa?0xcd8c6d:obra?0xb98064:crema?0xd3c6ad:0xb3a795
  for(let i=0;i<ring.length;i++){
    const k=(i+area+ring.length)%ring.length
    const f=plano(lote,ring[i],ring[k]),l=f.L
    if(l<.08)continue
    const principal=casa?ring[i][0]>ring[k][0]+1.93:ring[i][0]+2.15<ring[k][0]
    const reticula=casa&&principal
    f.paño(obra?'clay':casa&&!reticula?'brick':'solid',reticula?0xc7c8c0:muro,0,l,-.31,alto)
    if(reticula){
      f.paño('brick',muro,0,l,alto-.86,alto-.24,.026)
      f.resalte('cement',0xe1e0d6,0,l,alto-.26,alto+.13,-.09,.94)
    }
    if(l<1.5)continue
    if(principal){
      const a=l*.28,e=l*.68
      if(obra){
        f.paño('clay',muro,0,l,-.26,.41,.044)
        if(l>4){
          f.paño('solid',0x637951,.12,l-.12,.22,1.89,.77)
          for(let x=.25;x<l-.20;x+=n===2?1.22:2.44)
            f.paño('solid',0x5b6052,x,x+.043,.16,1.99,.793)
          f.paño('solid',0x536549,.12,l-.12,1.83,1.91,.784)
        }
        f.paño('glass',0x66736e,a,e,.69,2.79,.066)
        for(let q=a+.12;q<e-.15;q+=.46)
          f.paño('solid',0x777e76,q,q+.035,.70,2.77,.088)
      }
      const madera=!casa&&!crema
      if(!casa&&!obra){
        f.resalte('solid',madera?0x765e4c:0x515852,a,e,.19,2.13,.012,.061)
        for(let q=a+.08;q<e;q+=.19)
          f.paño('solid',madera?0x99816a:0x6a736a,q,q+.026,.22,2.05,.083)
      }
      if(casa){
        const p=f.p
        f.resalte('cement',0x8c8778,.20,l-.20,.09,.69,.74,.955)
        for(let fila=0;fila<3;fila++)for(let q=.23+(fila%2)*.16;q<l-.42;q+=.37){
          const e=Math.min(l-.22,q+.32),y=.13+fila*.18
          const d=.966+(.004*Math.sin(q*32.2))
          if(e-q<.07)continue
          lote.face('solid',[p(q,y+.026,d),p(q+.053,y+.148,d),p(e-.071,y+.153,d),p(e,y+.011,d)],
            [0xa29a88,0x938b76,0xab9d83,0x8e8d82][Math.abs(Math.floor(q*12)+fila)%4])
        }
        for(const y of [.75,1.53])f.paño('solid',0x3b403c,.26,l-.25,y,y+.035,.935)
        for(let q=.32;q<l-.22;q+=n===2?.24:.52)
          b.rod('solid',0x383f3a,P(p(q,.69,.92)),P(p(q,1.57,.92)),.017,.016,6)
        if(n===2&&l>8){
          avisoVenta92(lote,f,l*.63)
          for(let q=.42;q<l-.32;q+=.63){
            const h=q>l*.27&&q<l*.44?2.49+.45*Math.sin(q):.90+.3*Math.sin(q*2.1)**2
            b.rod('solid',0x607452,P(p(q,.24,.25)),P(p(q+.14,h,.37)),.22,h>2?.38:.22,8)
            b.rod('solid',0x6e8057,P(p(q,.68,.33)),P(p(q-.06,h+.18,.38)),.16,.153,7)
          }
        }
      }else if(n===2&&l>4){
        for(let q=.22;q<l*.25;q+=.39)
          b.rod('solid',0x647854,P(f.p(q,.25,.69)),P(f.p(q+.05,.61,.72)),.158,.175,6)
      }
    }
    const M=Math.max(1,Math.round(l/(crema?3.31:4.22))),w=l/M
    const fin=casa&&principal?pisos-1:pisos
    for(let k=1;k<fin;k++){
      const y=.71+k*paso
      if(principal&&!casa)
        f.resalte('cement',obra?0xc3b9a8:muro,.09,l-.09,y-.41,y-.19,0,crema?.28:.67)
      if(obra&&principal)
        f.paño('solid',0x6a7165,.12,l-.12,y-.16,y+.49,.686)
      for(let j=0;j<M;j++){
        const a=w*(j+.11),e=w*(j+.89)
        if(casa){
          const c=principal?0xd6d8d1:0xdcdbce
          f.paño('solid',c,a-.055,e+.055,y-.26,y+.058,.047)
          f.resalte('cement',0xdaded5,a-.125,a+.055,y-.25,y+1.79,-.015,.188)
        }else if(principal&&!crema){
          for(const q of [a-.14,e-.025])f.resalte('cement',0xb2a38d,q,q+.115,y-.20,y+1.78,-.025,.108)
        }
        f.paño('glass',0x536364,a,e,y+.055,y+1.71,.052)
        if(principal&&!casa&&!crema)
          f.paño('glass',0x82918b,a,e,y-.18,y+.45,.681)
        if(n===2)f.paño('solid',0x777c73,(a+e)*.5-.027,(a+e)*.5+.027,y,y+1.71,.045)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const v=tri.map(i=>P([ring[i][0],alto,ring[i][1]])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x999b91)
  }
}

const arcillaOccidental92=0xb98064

function terrazasOccidentales92(b,ring,n,altura,T){
  const paso=3.09
  const centro=ring.reduce(([a,e],[x,z])=>[a+x/ring.length,e+z/ring.length],[0,0])
  const base=altura(...centro)
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.25)),z]
  const lote={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const perfiles=[[0,4,1,1],[4,5,.88,.87],[5,6,.74,.74],[6,7,.59,.64]]
  for(const [primero,ultimo,ancho,fondo] of perfiles){
    const planoPiso=ring.map(([x,z])=>[centro[0]+(x-centro[0])*ancho,centro[1]+(z-centro[1])*fondo])
    const contorno=planoPiso.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(contorno))
    const techo=.33+ultimo*paso
    for(let i=0;i<planoPiso.length;i++){
      const k=(i+signo+planoPiso.length)%planoPiso.length
      const f=plano(lote,planoPiso[i],planoPiso[k]),l=f.L
      const frente=planoPiso[i][1]>centro[1]&&planoPiso[k][1]>centro[1]
      if(l<.06)continue
      f.paño('cement',0xc6b69e,0,l,primero?primero*paso+.23:-.28,techo)
      if(l<1.7)continue
      for(let piso=primero;piso<ultimo;piso++){
        const y=piso*paso+.75
        const M=Math.max(1,Math.round(l/4.6)),w=l/M
        for(let j=0;j<M;j++){
          const a=w*(j+.12),e=w*(j+.88)
          f.paño('glass',0x4f615f,a,e,y,y+1.86,.029)
        }
        if(frente&&piso){
          f.resalte('cement',0xd4ccb8,.11,l-.11,y-.30,y-.13,-.025,.47)
          f.paño('solid',0xbcb49f,.13,l-.13,y-.10,y+.52,.458)
          f.paño('solid',0xd0cec2,.13,l-.13,y+.51,y+.59,.475)
        }
      }
      f.paño('solid',0xc1c3b8,.10,l-.12,techo+.72,techo+.77,.038)
      for(let x=.21;x<l-.15;x+=n===2?.64:1.28)
        f.paño('solid',0xa7aea2,x,x+.029,techo+.12,techo+.75,.039)
    }
    for(const tri of T.ShapeUtils.triangulateShape(contorno,[])){
      const v=tri.map(i=>P([planoPiso[i][0],techo,planoPiso[i][1]])),[a,e,c]=v
      if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
      b.face('cement',v,0xa39d8d)
    }
  }
}

function esquinaJardinOccidental92(b,[id,pisos,,ring],n,altura,T){
  if(id===471763127){
    terrazasOccidentales92(b,ring,n,altura,T)
    return
  }
  const oficinas=id===2039025148||id===1586581906,vidrio=id===1586581906,torre=id===532462213,bajoAncho=id===23793165
  const contorno=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(contorno))
  const cotas=ring.map(p=>altura(...p)),base=(Math.max(...cotas)+Math.min(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.75)),z]
  const lote={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const paso=3.11,alto=paso*pisos+.29,ladrillo=oficinas?0xc18c71:id===1586581906?0xd1a292:arcillaOccidental92
  const piedra=0xbcb29e
  const arcilla=oficinas?'brick':'clay'
  for(let i=0;i<ring.length;i++){
    const k=(i+signo+ring.length)%ring.length
    const f=plano(lote,ring[i],ring[k]),l=f.L
    if(l<.08)continue
    const frente=id===23793165?i===3||i===2:oficinas?i===0||i===2||i===4:ring[i][1]>85&&ring[k][1]>85
    if(l<2.1){
      f.paño(arcilla,ladrillo,0,l,-.31,alto)
      continue
    }
    if(vidrio){
      for(let j=0;j<pisos;j++){
        const y=.28+j*paso
        const M=Math.ceil(l/2.51),w=l/M
        f.paño('solid',0x405550,0,l,y-.56,y+paso,.006)
        f.paño('glass',j===0?0x586f69:0x517271,.12,l-.12,y+.11,y+2.85,.028)
        f.paño('solid',0x677d78,.07,l-.07,y-.08,y+.094,.045)
        for(let q=0;q<=M;q++){
          const x=Math.min(l-.09,Math.max(.06,q*w))
          f.paño('solid',0x83938a,x-.033,x+.033,y+.09,y+paso-.13,.052)
        }
      }
      continue
    }
    for(let j=0;j<pisos;j++){
      const y=.24+j*paso,h=y+paso,bajo=y+(j===0?.52:.72),tope=h-.34
      f.paño(oficinas?'cement':arcilla,oficinas?piedra:ladrillo,0,l,j===0?-.31:y,bajo)
      f.paño(oficinas?'cement':arcilla,oficinas?piedra:ladrillo,0,l,tope,h)
      const a=.22,e=l-.24
      if(torre&&frente&&j===0){
        f.paño('glass',0x42534f,a,e,.25,2.83,-.28)
        for(let x=a+.16;x<e-.11;x+=n===2?.18:.39)
          f.paño('solid',0x785f4a,x,x+.033,.29,2.79,.017)
      }
      if(oficinas&&frente){
        f.paño('glass',0x516360,a,e,bajo,tope,j===0?-.71:-.07)
        f.resalte('cement',piedra,.13,l-.13,bajo-.24,bajo,-.034,.22)
        for(let x=.33;x<l-.44;x+=3.0){
          f.resalte('cement',piedra,x-.11,x+.18,j===0?.21:y,tope+.25,-.13,.27)
          if(n===2)f.paño('solid',0x5d675f,x+1.47,x+1.52,bajo,tope,-.04)
        }
        if(j===0&&i===4)for(let j=0;j<3;j++)
          f.resalte('cement',0xa8a297,1.04,l-1.08,.21+j*.14,.32+j*.14,.53,2.05-j*.44)
        continue
      }
      if(torre&&j>0){
        f.paño(arcilla,ladrillo,0,l,bajo,tope)
        const M=Math.max(1,Math.round(l/3.25)),w=l/M
        for(let q=0;q<M;q++){
          const A=w*(q+.11),E=w*(q+.88),v=bajo+.09,H=tope-.12
          f.paño('solid',0x323932,A-.045,E+.045,v-.035,H+.038,.030)
          f.paño('glass',0x465652,A,E,v,H,.057)
          if(n===2)f.paño('solid',0x3d4640,(A+E)*.50-.027,(A+E)*.50+.027,v,H,.068)
          if(!frente&&l<9&&l>3){
            f.resalte('cement',0xb8ab9a,A-.08,E+.08,v-.22,v-.08,-.022,.53)
            f.paño('solid',0x697770,A-.04,E+.04,v-.07,v+.52,.523)
          }
        }
        continue
      }
      if(bajoAncho&&j===0&&frente&&l>5){
        f.paño(arcilla,ladrillo,0,l,bajo,tope)
        const A=l*.37,E=l*.77
        f.paño('solid',0xe1e0d6,A,E,.25,2.48,.072)
        for(let y=.39;y<2.48;y+=n===2?.16:.31)
          f.paño('solid',0xbdbeb3,A+.013,E-.013,y,y+.019,.083)
        continue
      }
      f.paño(arcilla,ladrillo,0,a,bajo,tope)
      f.paño(arcilla,ladrillo,e,l,bajo,tope)
      if(!torre||!frente||j>0){
        if(id===1586581906){
          f.paño(arcilla,ladrillo,a,e,bajo,tope)
          const modulos=Math.max(1,Math.round(l/3.46)),w=l/modulos
          for(let q=0;q<modulos;q++)
            f.paño('glass',0x536461,w*(q+.15),w*(q+.83),bajo+.08,tope-.04,.027)
        }else f.paño('glass',j===0?0x45554f:0x4d5d58,a,e,bajo,tope,-.13)
      }
      f.resalte(arcilla,ladrillo,0,l,bajo-.13,bajo,-.04,frente?.19:.08)
      const modulo=frente&&n===2?1.06:2.12
      for(let q=a+.38;q<e-.19;q+=modulo)
        f.paño('solid',0xa3a59c,q-.025,q+.025,bajo,tope,-.086)
    }
    f.resalte(arcilla,ladrillo,0,l,alto-.24,alto+.17,-.08,.13)
    if(frente&&n===2){
      f.paño('solid',0x626b62,.13,l-.13,alto+.87,alto+.92,.091)
      for(let q=.25;q<l-.14;q+=.53)
        f.paño('solid',0x666f64,q,q+.031,alto+.15,alto+.89,.076)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(contorno,[])){
    const v=tri.map(i=>P([ring[i][0],alto,ring[i][1]])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0xa29e91)
  }
  if(bajoAncho){
    b.box('solid',0x616647,725.45,alto+.14,75.17,6.88,.29,1.88)
    for(let x=722.25;x<729.0;x+=n===2?.52:1.05)
      b.rod('solid',0x697e50,P([x,alto+.23,75.17]),P([x+.07,alto+.71,75.12]),.26,.25,7)
  }
  if(n===2&&bajoAncho){
    for(const x of [722.2,728.8])for(const z of [69.9,77.7])
      b.rod('solid',0x636d65,P([x,alto,z]),P([x,alto+1.79,z]),.036,.030,7)
    for(let x=722.1;x<729.2;x+=.68)
      b.rod('solid',0x777c71,P([x,alto+1.81,69.81]),P([x,alto+1.81,77.86]),.029,.029,6)
  }
}

function jardinYParqueOccidental92(b,n){
  const P=(x,z,y)=>[x,y,z+(x-732)*.021]
  for(const [a,e] of [[718.2,726.1],[728.8,739.8]]){
    b.face('grass',[P(a,98.49,.222),P(e,98.49,.222),P(e,94.66,.222),P(a,94.66,.222)],0x789063,
      [0,0,(e-a)*.72,0,(e-a)*.72,2.63,0,2.63])
    b.box('clay',arcillaOccidental92,...P((a+e)*.5,96.13,.40),e-a,.39,.63,.021)
    if(n===2)for(let x=a+.25;x<e-.19;x+=.47){
      b.rod('solid',0x617953,P(x,96.13,.54),P(x+.047,96.09,.88+.08*Math.sin(x)),.17,.19,6)
      b.rod('solid',0xd3b763,P(x,96.09,.81),P(x+.04,96.09,.94),.029,.040,6)
    }
  }
  for(const [x,z] of [[701.0,111.7],[708.6,111.3],[716.9,111.2],[727.7,111.4]]){
    for(let i=0;i<(n===2?15:8);i++){
      const a=i*2.39996,r=.54+.081*i,X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r
      const y=.126
      b.face('solid',[[X-.09,y,Z],[X,y,Z+.064],[X+.096,y,Z],[X,y,Z-.071]],i%2?0x78664d:0x656346)
    }
    if(n===2)for(let i=0;i<3;i++){
      const a=i*2.08
      b.rod('solid',0x65523d,[x+.43*Math.cos(a),.20,z+.43*Math.sin(a)],
        [x+1.1*Math.cos(a),.127,z+1.1*Math.sin(a)],.055,.017,5)
    }
  }
  for(const [x,z,dx] of [[707.8,113.66,.26],[713.2,114.33,-.40],[723.3,114.95,-.25]])
    b.rod('solid',0x787d76,[x,.14,z],[x+dx,2.44,z+.20],.038,.032,7)
  for(const [a,e] of [[684.1,689.2],[701.8,705.9]]){
    b.box('cement',0xa8a295,(a+e)*.50,.33,133.6,e-a,.29,.85)
    b.box('solid',0x6e6e52,(a+e)*.50,.51,133.6,e-a-.16,.095,.66)
    for(let x=a+.33;x<e-.25;x+=n===2?.50:1)
      b.rod('solid',0x748359,[x,.54,133.6],[x+.07,.90,133.73],.169,.182,8)
  }
  for(const [a,e] of [[712.4,714.5],[729.9,732.5]]){
    b.face('cement',[P(a,99.6,.22),P(e,99.6,.22),P(e,96.38,.33),P(a,96.38,.33)],0xb8b4a7)
  }
  if(n!==2)return
  const x=733.67,z=100.53
  b.rod('solid',0x626862,P(x,z,.17),P(x,z,1.20),.029,.027,7)
  b.rod('solid',0x565d56,P(x+.14,z,.69),P(x+.14,z,1.11),.136,.145,9)
  b.rod('solid',0x70766e,P(x+.14,z,1.11),P(x+.14,z,1.16),.154,.145,9)
  const Q=(x,z,y)=>[x,y,z]
  for(const [x,z] of [[751.97,118.54],[753.72,118.54],[751.97,119.41],[753.72,119.41]])
    b.rod('solid',0x6c7366,Q(x,z,.20),Q(x,z,1.92),.027,.023,7)
  b.box('solid',0x747d6d,752.85,1.95,118.98,1.92,.095,1.02)
  b.box('cement',0x969389,752.87,.27,119.0,1.62,.13,.72)
  b.box('solid',0x848c7d,752.86,.98,119.39,1.69,1.45,.094)
  for(const x of [752.04,753.68])
    b.box('solid',0x7f897b,x,.56,118.99,.075,.60,.77)
}

function avisoVenta92(b,f,centro){
  const a=centro-.54,e=centro+.54
  f.paño('solid',0xf5f4ea,a,e,.94,1.43,.963)
  const letras={
    S:[[.62,.88],[.15,.88],[0,.67],[.57,.38],[.66,.16],[.50,0],[.06,0]],
    E:[[.63,.91],[0,.91],[0,0],[.63,0]],
    V:[[0,.91],[.33,0],[.67,.91]],
    N:[[0,0],[0,.91],[.65,0],[.65,.91]],
    D:[[0,0],[0,.91],[.43,.91],[.64,.72],[.64,.20],[.43,0],[0,0]],
    3:[[0,.89],[.58,.89],[.66,.70],[.37,.51],[.66,.26],[.56,.04],[0,.04]],
    1:[[.11,.70],[.33,.90],[.33,.04]],
    0:[[.15,.04],[0,.21],[0,.69],[.15,.89],[.51,.89],[.66,.69],[.66,.21],[.51,.04],[.15,.04]],
    '-':[[.11,.44],[.54,.44]],
    2:[[.02,.73],[.18,.89],[.50,.89],[.65,.75],[.63,.59],[0,.05],[.66,.05]]
  }
  for(const [texto,centroY,alto,ancho,d] of [['SE VENDE',1.19,.193,.122,.982],['310-2',1.001,.125,.087,.984]]){
    for(let k=0;k<texto.length;k++){
      const letra=texto[k],trazo=letras[letra]
      if(!trazo)continue
      const x=centro+((texto.length-1)*.5-k)*ancho
      for(let i=1;i<trazo.length;i++){
        const [a,y]=trazo[i-1],[e,h]=trazo[i]
        const s=x-a*ancho,t=x-e*ancho,Y=centroY+y*alto,H=centroY+h*alto
        const l=Math.hypot(t-s,H-Y),U=(H-Y)*.008/l,V=(s-t)*.008/l
        const p=f.p
        b.face('solid',[p(s+U,Y+V,d),p(s-U,Y-V,d),p(t-U,H-V,d),p(t+U,H+V,d)],0x37664c)
      }
      if(letra==='E')f.paño('solid',0x37664c,x-.06,x,centroY+.075,centroY+.086,d)
    }
  }
}

function accesoPañete92(b,n){
  const P=(x,y,z)=>[x,y,z+(x-816)*.005]
  for(let x=801;x<833;x+=1.6){
    const e=Math.min(x+1.6,833)
    b.face('pavers',[P(x,.236,98.8),P(e,.236,98.8),P(e,.236,96.1),P(x,.236,96.1)],0xb48771,
      [x*.67,1.82,e*.67,1.82,e*.67,0,x*.67,0])
  }
  b.rod('cement',0xb1aea1,P(800.8,.28,98.77),P(833.2,.28,98.77),.067,.067,6)
  if(n!==2)return
  for(let x=766.9;x<791.7;x+=1.4){
    const e=Math.min(x+1.38,791.7)
    b.face('old',[P(x,.228,98.9),P(e,.228,98.9),P(e,.228,96.8),P(x,.228,96.8)],
      0xa6a6a0,[x*.68,1.4,e*.68,1.4,e*.68,0,x*.68,0])
  }
  const X=789.5,Z=100.32
  b.rod('solid',0x858982,P(X,.24,Z),P(X,5.88,Z),.049,.030,7)
  b.rod('solid',0x858982,P(X,5.88,Z),P(X,6.03,Z+.79),.030,.019,7)
  b.box('solid',0x727771,...P(X,6.02,Z+.82),.25,.10,.35)
  const x=794.70,z=95.98
  b.rod('solid',0x74796f,P(x,.20,z),P(x,2.02,z),.027,.027,6)
  for(let j=0;j<17;j++){
    const a=j*Math.PI*2/17,e=(j+1)*Math.PI*2/17
    const R=(t,r,d)=>P(x+r*Math.cos(t),1.88+r*Math.sin(t),z+d)
    b.face('solid',[P(x,1.88,z+.021),R(a,.194,.021),R(e,.194,.021)],0xa84742)
    b.face('solid',[P(x,1.88,z+.026),R(a,.122,.026),R(e,.122,.026)],0xe0dbcd)
  }
  const x2=803.8,z2=117.55
  b.rod('solid',0xa74942,P(x2,.18,z2),P(x2,.61,z2),.083,.080,8)
  b.rod('solid',0xac5149,P(x2,.61,z2),P(x2,.715,z2),.12,.071,8)
  b.rod('solid',0x9b413b,P(x2-.13,.42,z2),P(x2+.13,.42,z2),.056,.053,8)
}

function frenteOccidental92(b,predio,n,altura,T){
  const [id,pisos,,ring]=predio
  const casona=id===1601157848, terraza=id===801903814
  const paso=casona?3.04:terraza?3.14:3.54,alto=.34+pisos*paso
  const material=casona?'brick':'solid',tono=casona?0xb37b63:terraza?0xc7bfab:0xe4e3dc
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.40)),z]
  const lote={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const f=plano(lote,ring[i],ring[(i+1)%ring.length]),l=f.L,p=f.p
    if(l<.06)continue
    const frente=casona?i===4||i===6||i===8:terraza?i===1||i===2||i===8||i===12||i===13:i===1||i===4||i===7
    if(casona){
      f.paño(material,tono,0,l,-.31,alto)
      f.resalte('cement',0xbdb4a3,0,l,3.03,3.18,-.023,.09)
      if(frente&&l>2)f.resalte('cement',0xbdb4a3,l-.28,l-.09,.26,alto,-.02,.12)
    }
    const M=Math.max(1,Math.round(l/(casona?2.65:frente&&n===2?3.77:6.05))),w=l/M
    for(let k=0;k<pisos;k++){
      const y=.23+k*paso,H=Math.min(alto-.11,y+paso-.29)
      const Y=y+(k===0?.39:.71)
      if(!casona){
        if(!terraza&&frente&&k>0){
          f.resalte('solid',tono,.09,l-.09,Y-.20,Y,-.10,.54)
          f.paño('solid',0x7b837c,.10,l-.10,Y+.73,Y+.79,.546)
        }
        f.paño(material,tono,0,l,y,Y)
        f.paño(material,tono,0,l,H,y+paso)
      }
      for(let j=0;j<M;j++){
        const s=j*w,t=s+w,a=s+w*.14,e=t-w*.16
        if(casona){
          if(!frente||e-a<.65)continue
          const h=k===0?H-.59:H
          f.paño('solid',0x465046,a,e,Y,h,.023)
          f.resalte('cement',0xc3b69e,a-.06,e+.06,Y-.08,Y,.0,.10)
          if(k===0){
            const centro=(a+e)/2,r=(e-a)*.50
            const q=(a,r)=>p(centro+r*Math.cos(a),h+r*.62*Math.sin(a),.025)
            for(let j=0,N=n===2?10:6;j<N;j++){
              const a=Math.PI*j/N,e=Math.PI*(j+1)/N
              lote.face('solid',[p(centro,h,.025),q(e,r),q(a,r)],0x465046)
              b.rod('cement',0xc7b8a2,P(q(a,r+.045)),P(q(e,r+.045)),.041,.043,6)
            }
          }else{
            f.resalte('solid',0x485b4d,a-.046,a+.046,Y,H,.012,.075)
            f.resalte('solid',0x485b4d,e-.043,e+.043,Y,H,.012,.075)
            f.resalte('solid',0x536956,a-.046,e+.047,H-.031,H+.036,.012,.071)
            f.paño('solid',0x57705b,(a+e)/2-.038,(a+e)/2+.038,Y,H,.082)
          }
        }else{
          f.paño(material,tono,s,a,Y,H)
          f.paño(material,tono,e,t,Y,H)
          f.paño('glass',terraza?0x6e8584:0x52656f,a,e,Y,H,-.14)
          if(terraza&&frente){
            f.paño('solid',0x818987,a-.037,a+.037,Y,H,.032)
            f.paño('solid',0x818987,e-.037,e+.037,Y,H,.032)
          }
          if(n===2&&frente)f.paño('solid',0x929994,(a+e)/2-.027,(a+e)/2+.027,Y,H,-.113)
          if(frente&&!terraza&&k>0){
            f.resalte('cement',tono,a-.13,e+.13,Y-.19,Y,-.13,.51)
            f.paño('solid',0x7d928f,a-.08,e+.08,Y+.05,Y+.77,.503)
            f.paño('solid',0x5b655d,a-.08,e+.08,Y+.75,Y+.80,.51)
          }
          if(terraza&&n===2&&!frente&&k>0)
            for(let x=s+.085;x<a-.06;x+=.107)f.paño('cement',0xaaa491,x,x+.021,Y,H,.034)
        }
      }
    }
    f.resalte('cement',casona?0xb9ae99:tono,0,l,alto-.13,alto+.16,-.035,.14)
    if(casona&&frente&&l>4){
      const a=l*.35,e=l*.70
      for(const x of [a-.11,e+.11])f.resalte('cement',0xb7af9f,x-.12,x+.12,.12,1.74,1.29,1.59)
      if(n===2){
        f.resalte('solid',0x646a64,e+.13,e+.31,.99,1.24,1.60,1.65)
        for(let q=.30;q<a-.21;q+=.45){
          const A=P(p(q,.10,.58)),B=P(p(q+.07,.77+.15*Math.sin(q*2.1),.43))
          b.rod('solid',0x687b52,A,B,.096,.065,7)
        }
      }
      f.resalte('cement',0xbda98e,a,e,.11,.48,1.36,1.57)
      for(let x=a;x<e;x+=n===2?.16:.31)
        b.rod('solid',0x3f4840,P(p(x,.48,1.45)),P(p(x,1.41+.23*Math.sin(Math.PI*(x-a)/(e-a)),1.45)),.016,.016,6)
      if(i===6){
        const m=(a+e)*.5,y=alto-.08
        const A=p(a,y,.155),B=p(m,y+1.05,.155),C=p(e,y,.155)
        lote.face('cement',[A,B,C],0xc8baa2)
        const anchoColumna=.095,profundidad=.87
        for(const s of [a+.16,e-.16]){
          f.resalte('cement',0xc8bca7,s-anchoColumna,s+anchoColumna,.18,3.12,.62,profundidad)
          f.resalte('cement',0xd7cbb9,s-.14,s+.14,2.98,3.19,.59,profundidad+.06)
        }
        f.resalte('cement',0xc8bca7,a,e,3.12,3.32,-.04,profundidad+.12)
        b.rod('cement',0xd3c7b0,P(A),P(B),.048,.048,6)
        b.rod('cement',0xd3c7b0,P(B),P(C),.048,.048,6)
        const centro=p(m,y+.36,.169)
        for(let j=0,N=n===2?12:8;j<N;j++){
          const q=t=>p(m+.13*Math.cos(t),y+.36+.13*Math.sin(t),.169)
          lote.face('solid',[centro,q((j+1)*2*Math.PI/N),q(j*2*Math.PI/N)],0x59615a)
        }
      }
    }else if(terraza&&frente&&l>4){
      f.paño('glass',0x819491,.20,l-.16,alto+.16,alto+.89,.02)
      f.paño('solid',0x66736d,.18,l-.15,alto+.88,alto+.934,.031)
      if(n===2&&i===2)for(const x of [l*.19,l*.52,l*.83]){
        const Q=(a,r,h)=>P(p(x+r*Math.cos(a),h,1.72+r*Math.sin(a)))
        b.rod('solid',0x797871,Q(0,0,.18),Q(0,0,2.21),.026,.024,7)
        for(let j=0;j<10;j++){
          const a=j*Math.PI/5,e=(j+1)*Math.PI/5
          b.face('solid',[Q(0,0,2.22),Q(e,.79,1.99),Q(a,.79,1.99)],0xad5144)
        }
      }
      if(n===2)for(let s=.57;s<l-.47;s+=1.04)
        b.rod('solid',0x6f815c,P(p(s,alto+.23,-.21)),P(p(s+.06,alto+.61,-.18)),.15,.16,7)
    }
  }
  const alero=casona?ring.map(([x,z])=>[864.5+(x-864.5)*1.047,81+(z-81)*1.042]):ring
  const techo=casona?ring.map(([x,z])=>[x+(864.5-x)*.37,z+(81.0-z)*.64]):ring
  if(casona)for(let i=0;i<ring.length;i++){
    const j=(i+1)%ring.length
    const v=[P([alero[i][0],alto,alero[i][1]]),P([alero[j][0],alto,alero[j][1]]),
      P([techo[j][0],alto+1.11,techo[j][1]]),P([techo[i][0],alto+1.11,techo[i][1]])]
    const [a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('brick',v,0x94715f)
  }
  for(const tri of T.ShapeUtils.triangulateShape(techo.map(p=>new T.Vector2(...p)),[])){
    const v=tri.map(i=>P([techo[i][0],alto+(casona?1.11:0),techo[i][1]])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face(casona?'brick':'cement',v,casona?0x94715f:0x9b9a8e)
  }
}

function espacioOccidental92(b,n){
  for(let x=855.5;x<895.5;x+=2.0){
    const e=Math.min(x+2,895.5)
    b.face('pavers',[[x,.233,101.88],[e,.233,101.99],[e,.233,98.31],[x,.233,98.21]],0xb58a74,
      [x*.69,2.41,e*.69,2.41,e*.69,0,x*.69,0])
  }
  if(n!==2)return
  for(const [x,z,s] of [[873.1,98.12,1],[887.83,116.1,-1]]){
    b.rod('solid',0x858b82,[x,.21,z],[x,5.85,z],.051,.033,9)
    b.rod('solid',0x858b82,[x,5.85,z],[x,6.06,z+s*.85],.033,.019,7)
    b.box('solid',0x747a73,x,6.06,z+s*.88,.27,.105,.44)
  }
  const ruta=(x,z)=>[x,.165,104.53+z+(x-884)*.006]
  const pinta=(a,z,e,Z,ancho,c)=>{
    const vx=e-a,vz=Z-z,L=Math.hypot(vx,vz)
    const d=-vz*ancho/L,h=vx*ancho/L
    const v=[ruta(a+d,z+h),ruta(e+d,Z+h),ruta(e-d,Z-h),ruta(a-d,z-h)]
    b.face('paint',v,c)
  }
  const blanco=0xdad9cf
  for(let j=0;j<24;j++){
    const a=j*Math.PI/12,e=(j+1)*Math.PI/12
    pinta(882.3+1.12*Math.cos(a),.33+.85*Math.sin(a),882.3+1.12*Math.cos(e),.33+.85*Math.sin(e),.056,blanco)
  }
  const marcas=[
    [[.24,-.54],[.24,-.03],[.04,-.27],[.04,-.04],[-.23,-.04],[-.23,-.54]],
    [[.23,.14],[.23,.62],[-.23,.62],[-.23,.14],[.23,.14]]
  ]
  for(const marca of marcas)for(let j=1;j<marca.length;j++){
    const [a,z]=marca[j-1],[e,Z]=marca[j]
    pinta(882.3+a,z+.28,882.3+e,Z+.28,.039,blanco)
  }
  pinta(889.7,.11,892.0,.11,.065,blanco)
  pinta(889.7,.11,890.56,.57,.065,blanco)
  pinta(889.7,.11,890.56,-.35,.065,blanco)
}

// Máscara tipográfica basada en el texto legible, sin la línea secundaria.
function terrazaBraun92(b,[,,,ring],n,altura,T){
  const a=660.56,e=677.03,frente=92.08
  const cotas=ring.map(p=>altura(...p)),base=(Math.max(...cotas)+Math.min(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,(y-3.54)/3.42)),z]
  const lote={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const corte=Math.sign(T.ShapeUtils.area(ring.map(p=>new T.Vector2(...p))))
  for(let i=0;i<ring.length;i++){
    const k=(i+corte+ring.length)%ring.length
    if(ring[i][1]>91&&ring[k][1]>91)continue
    const f=plano(lote,ring[i],ring[k]),l=f.L
    f.paño('solid',0x686d69,0,l,-.35,9.26)
    for(const y of [.46,3.99,6.81]){
      f.paño('glass',0x576967,.56,l-.56,y,y+1.95,.028)
      f.resalte('cement',0x898c83,0,l,y-.22,y-.045,-.12,.21)
      for(let x=.63;x<l-.57;x+=n===2?1.39:2.8)
        f.paño('solid',0x3c4544,x,x+.063,y,y+1.95,.041)
    }
  }
  const Q=(x,y,z)=>P([x,y,z])
  const cara=plano(lote,[e,frente],[a,frente]),l=cara.L
  for(const [x,y,h,d] of [[.31,.30,2.76,-.55],[.64,3.60,6.15,-1.93],[.20,6.66,8.99,-.22]]){
    cara.paño('glass',0x526460,x,l-x,y,h,d)
    for(let s=x+.11;s<l-x;s+=n===2?1.15:2.3)
      cara.resalte('solid',0x343d3c,s,s+.066,y,h,d-.02,d+.072)
    cara.resalte('cement',0x858680,.05,l-.05,h,h+.12,d-.10,.065)
  }
  cara.resalte('solid',0x454b49,.13,l-.15,2.78,3.52,.12,.694)
  cara.resalte('cement',0x6e7771,0,l,6.29,6.62,-.21,.195)
  cara.resalte('cement',0x737b73,0,l,9.01,9.26,-.16,.123)
  cara.resalte('solid',0x616661,0,.28,-.28,9.0,-2.05,.061)
  cara.resalte('solid',0x616661,l-.28,l,-.28,9.0,-2.05,.061)
  cara.resalte('cement',0x878b81,.15,l-.15,3.53,3.73,-1.93,.13)
  cara.paño('glass',0x88968a,.37,l-.37,3.74,4.42,.127)
  b.face('glass',[Q(a+.42,5.22,92.29),Q(e-.34,5.22,92.29),Q(e-.34,6.24,89.93),Q(a+.42,6.24,89.93)],0xadb7ad)
  if(n===2)for(let x=a+.48;x<e-.31;x+=1.17)
    b.rod('solid',0x525c56,Q(x,5.25,92.29),Q(x,6.27,89.93),.025,.025,6)
  b.box('cement',0x747c75,...Q((a+e)*.5,9.12,75.04),e-a-.07,.27,33.7)
  const y=10.12
  b.box('solid',0x6a6f68,...Q(667.78,y,82.75),12.48,1.84,7.56)
  b.box('glass',0x6b7b76,...Q(667.78,y,86.59),11.99,1.53,.12)
  for(const x of [661.43,673.88])for(const z of [87.02,89.92])
    b.rod('solid',0xe2e1d7,Q(x,9.21,z),Q(x,11.81,z),.063,.063,7)
  for(let x=661.43;x<674.15;x+=n===2?.64:1.28)
    b.rod('solid',0xe2e1d7,Q(x,11.84,86.27),Q(x,11.84,90.15),.061,.061,6)
  b.rod('solid',0xd5d6ce,Q(661.35,11.77,89.94),Q(674.13,11.77,89.94),.072,.072,7)
  for(const [x,l] of [[663.13,4.3],[673.44,5.35]]){
    b.box('clay',0xbb8068,x,.58,94.75,l,.46,.72)
    b.box('solid',0x677b53,x,.85,94.76,l-.22,.22,.56)
    if(n===2)for(let s=x-l*.5+.24;s<x+l*.5-.14;s+=.43)
      b.rod('solid',0x6e8053,[s,.78,94.76],[s+.07,1.10+.12*Math.sin(s*2.6),94.75],.19,.17,7)
  }
  for(const [z,yy] of [[93.65,.52],[94.54,.42],[95.13,.35]])
    b.box('solid',0x826f58,668.47,yy,z,15.23,.12,.97)
  for(const x of [663.35,666.65,669.71,672.85])
    b.rod('cement',0x9a9c8f,[x,.30,100.13],[x,.75,100.13],.096,.093,7)
  if(n===2)for(const x of [664.65,667.63,670.72,673.71]){
    b.rod('solid',0x424942,[x,.55,93.97],[x,1.15,93.97],.033,.026,7)
    b.box('solid',0x947c64,x,1.17,93.97,.63,.058,.56)
    b.rod('solid',0x667c56,Q(x,3.67,92.30),Q(x+.07,3.18,92.38),.116,.075,7)
  }
}

function marcasColina92(b,n){
  const cicla=(x,z,y)=>[x,y,z-.0023*(x-660)]
  for(let x=653;x<708;x+=5.5){
    const e=x+5.5
    b.face('road',[cicla(x,120.3,.163),cicla(e,120.3,.163),cicla(e,118.25,.163),cicla(x,118.25,.163)],
      0x8e8174,[0,0,2.75,0,2.75,1,0,1])
    b.face('paint',[cicla(x,119.32,.17),cicla(x+1.18,119.32,.17),cicla(x+1.18,119.24,.17),cicla(x,119.24,.17)],0xd7cec0)
  }
  if(n!==2)return
  for(const [x,z,d] of [[692.92,96.17,1],[670.69,114.36,-1],[701.19,112.53,-1]]){
    b.rod('solid',0x7c827a,[x,.29,z],[x,6.08,z],.05,.028,8)
    b.rod('solid',0x7c827a,[x,6.08,z],[x,6.28,z+d*.91],.029,.019,7)
    b.box('solid',0x777d72,x,6.26,z+d*.98,.21,.095,.41)
  }
  for(const [x,z,c] of [[660.92,112.87,0x426587],[657.39,112.52,0x938274]]){
    b.rod('solid',0x6a7069,[x,.15,z],[x,2.28,z],.030,.027,7)
    b.box('solid',0x747a67,x,.54,z,1.10,.60,.63)
    for(let j=0;j<12;j++){
      const u=j*Math.PI/6,v=u+Math.PI/6
      const p=t=>[x+.86*Math.cos(t),1.84,z+.86*Math.sin(t)]
      b.face('solid',[[x,2.34,z],p(v),p(u)],c)
    }
  }
  const señal=(x,z,via)=>{
    const punto=(a,y,d=.0)=>[x+a,y,z+d]
    const r=via?.27:.245,h=via?2.49:2.35
    b.rod('solid',0x757d74,punto(.0,.28),punto(via?.18:0,h),.03,.028,7)
    const p=(a,y,d)=>punto(a+(via?.175:0),y+h,d)
    const segmento=(a,e,c,ancho=.018)=>{
      b.rod('solid',c,p(...a,.041),p(...e,.041),ancho,ancho,6)
    }
    if(via){
      b.face('solid',[p(-r,0,.021),p(0,-r,.021),p(r,0,.021),p(0,r,.021)],0xe4b33a)
      const c=0x383d36
      for(const t of [-.098,.104])for(let i=0;i<8;i++){
        const a=i*Math.PI/4,e=a+Math.PI/4
        segmento([t+.049*Math.cos(a),-.052+.049*Math.sin(a)],[t+.049*Math.cos(e),-.052+.049*Math.sin(e)],c,.007)
      }
      for(const [a,e] of [[[-.10,-.05],[-.044,.053]],[[-.044,.053],[.018,-.05]],[[.018,-.05],[.104,-.05]],
        [[.104,-.05],[.055,.082]],[[-.044,.053],[.071,.053]]])segmento(a,e,c,.009)
    }else{
      for(let i=0;i<18;i++){
        const a=i*Math.PI/9,e=a+Math.PI/9
        for(const [R,d,c] of [[r,.020,0xad3e39],[r-.037,.03,0xe3e2d8]])
          b.face('solid',[p(0,0,d),p(R*Math.cos(a),R*Math.sin(a),d),p(R*Math.cos(e),R*Math.sin(e),d)],c)
      }
      for(const [a,e] of [[[.068,-.115],[.067,.032]],[[.067,.032],[.015,.085]],[[.015,.085],[-.106,.085]],
        [[-.106,.085],[-.047,.13]],[[-.106,.085],[-.047,.039]]])segmento(a,e,0x393c38,.013)
      segmento([-.156,.155],[.157,-.155],0xad3e39,.021)
    }
  }
  señal(678.39,100.12,true)
  señal(663.24,108.35,false)
}

function placaCarreraOnce92(b,T,mats,f,P,a,e,y,h,d,marca){
  const nombre=marca?'ScotiabankColpatria92':'EdificioCervantes92'
  const fondo=marca?'#bf2632':'#886752'
  if(mats&&!mats[nombre]&&typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=1024
    canvas.height=180
    const g=canvas.getContext('2d')
    g.fillStyle=fondo
    g.fillRect(0,0,1024,180)
    g.fillStyle='#f5f3ee'
    g.font=marca?'700 118px Arial, sans-serif':'500 106px Arial, sans-serif'
    g.textAlign='center'
    g.textBaseline='middle'
    g.fillText(marca?'Scotiabank Colpatria':'Edificio Cervantes',marca?585:512,93,marca?781:946)
    if(marca){
      g.beginPath()
      g.arc(119,90,61,0,2*Math.PI)
      g.fill()
      g.strokeStyle=fondo
      g.lineWidth=10
      g.beginPath()
      g.ellipse(119,90,28,59,0,0,2*Math.PI)
      g.moveTo(65,67);g.bezierCurveTo(93,81,146,81,172,67)
      g.moveTo(65,113);g.bezierCurveTo(93,99,146,99,172,113)
      g.stroke()
      g.strokeStyle='#f5f3ee'
      g.lineWidth=18
      g.lineCap='round'
      g.beginPath()
      g.moveTo(182,37);g.bezierCurveTo(159,14,91,18,64,43)
      g.bezierCurveTo(32,80,105,87,143,98)
      g.bezierCurveTo(176,111,148,158,101,158)
      g.bezierCurveTo(82,158,65,152,52,141)
      g.stroke()
    }
    const textura=new T.CanvasTexture(canvas)
    textura.colorSpace=T.SRGBColorSpace
    textura.anisotropy=4
    mats[nombre]=new T.MeshPhongMaterial({map:textura})
  }
  const puntos=[f.p(a,y,d),f.p(a,h,d),f.p(e,h,d),f.p(e,y,d)].map(P)
  b.face(mats?.[nombre]?nombre:'solid',puntos,mats?.[nombre]?0xffffff:marca?0xbf2632:0x886752,[1,0,1,1,0,1,0,0])
}

function esquinaCarreraOnce92(b,[id,pisosCatastro,,ring],n,altura,T,mats){
  const sur=id===1606435730,torreNorte=id===1644776143,cervantes=id===355504007,anexo=id===1767582251,vecinoSur=id===1266890340,vidrioBajo=id===1750671662
  const pisos=sur?6:torreNorte?12:vecinoSur?11:pisosCatastro
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const ladoCalle=ring.reduce((mejor,p,i)=>{
    const q=ring[(i+signo+ring.length)%ring.length]
    const ancho=Math.abs(p[0]-q[0])
    if(ancho<7)return mejor
    const cota=sur||vecinoSur?-(p[1]+q[1]):p[1]+q[1]
    return cota>mejor.cota?{i,cota}:mejor
  },{i:-1,cota:-Infinity}).i
  const cotas=ring.map(p=>altura(...p)),base=(Math.max(...cotas)+Math.min(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.6)),z]
  const lote={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const ladrillo=vecinoSur?0xbb8069:0xd1a292,piedra=0xd0cfc4,paso=sur?3.62:3.34,alto=pisos*paso+.39
  for(let i=0;i<ring.length;i++){
    const j=(i+signo+ring.length)%ring.length
    const f=plano(lote,ring[i],ring[j]),l=f.L
    if(l<.08)continue
    const avenida=sur?ring[j][0]>ring[i][0]+1.01:ring[j][0]<ring[i][0]-1.02
    const esquina=avenida||ring[j][1]>ring[i][1]+1.05
    if(l<1.95){
      f.paño(sur||torreNorte?'cement':'clay',sur?0x6c7673:torreNorte?piedra:ladrillo,0,l,-.31,alto)
      continue
    }
    const a=.22,e=l-.22,M=Math.max(1,Math.round(l/(sur?2.44:3.1))),w=l/M
    if(sur){
      const d=esquina?-.43:-.08
      f.paño('glass',0x465554,.062,l-.085,.34,5.81,d)
      f.resalte('cement',0x8d9289,0,l,5.73,6.11,-.12,.69)
      for(let j=0;j<M;j++){
        const x=w*(j+.14)
        f.resalte('solid',0x5a6865,x-.055,x+.055,.26,5.77,d-.022,.069)
      }
      if(n===2)f.paño('solid',0x687471,.09,l-.09,3.02,3.085,.082)
      for(let k=0;k<pisos-1;k++){
        const y=6.11+k*(alto-6.11)/(pisos-1),h=6.11+(k+1)*(alto-6.11)/(pisos-1)
        f.paño('glass',0x566664,0,l,y,h-.12,.044)
        f.paño('solid',0x717876,0,l,h-.12,h,.062)
        for(let j=0;j<M;j++){
          const x=w*(j+.12)
          f.paño('solid',0x454c4c,x-.042,x+.042,y-.012,h,.069)
          if(n===2)f.paño('solid',0x6b7270,x+.44*w-.028,x+.44*w+.028,y+.025,h-.13,.068)
        }
      }
      if(i===ladoCalle){
        const centro=l*.53,a=centro-2.74,e=centro+2.74
        f.resalte('solid',0xbc2935,a-.04,e+.04,4.66,5.61,d,.139)
        placaCarreraOnce92(b,T,mats,f,P,a,e,4.70,5.57,.146,true)
        for(const x of [a-.67,e+.67]){
          const ini=f.p(x,2.71,.15),fin=f.p(x,2.71,.188)
          b.rod('solid',0x315f8a,P(ini),P(fin),.214,.214,18)
        }
      }
      f.resalte('cement',0x8e9792,0,l,alto-.18,alto+.27,-.02,.27)
      if(l>7)f.resalte('solid',0x677571,l*.13,l*.86,alto+.28,alto+1.08,-.79,-.48)
      continue
    }
    if(torreNorte){
      f.paño('cement',piedra,0,l,-.31,alto,0)
      f.paño('glass',0x5c706e,a,e,.40,alto-.46,.027)
      for(let j=0;j<M;j++){
        const x=w*(j+.14)
        f.resalte('cement',piedra,x-.167,x+.167,.27,alto-.16,.028,.291)
        for(let k=2;k<pisos;k+=2){
          const y=k*paso+.29
          f.paño('solid',0xb2b3a9,x-.171,x+.171,y,y+.028,.297)
        }
        if(n===2)f.paño('solid',0x7d8480,x+.43*w-.033,x+.43*w+.033,.45,alto-.49,.050)
      }
      for(let k=1;k<pisos;k++){
        const y=k*paso+.35
        f.paño('solid',0xa5aca5,.22,l-.21,y,y+.31,.06)
      }
      if(l>9&&(i===ladoCalle||ring[j][1]>ring[i][1]+4)){
        const x=l*.76
        f.resalte('solid',0x303c3e,x-.58,x+.64,.38,alto-.20,.21,.339)
        f.paño('glass',0x34494c,x-.53,x+.59,.48,alto-.28,.355)
      }
      f.resalte('cement',piedra,0,l,alto-.29,alto+.16,-.018,.197)
      continue
    }
    if(vidrioBajo){
      f.paño('cement',0xb4b8b1,0,l,-.31,alto)
      for(let k=0;k<pisos;k++){
        const y=.45+k*paso
        f.paño('glass',0x5b706e,a,e,y,y+2.31,.043)
        for(let x=.88;x<e-.08;x+=n===2?1.22:2.44)
          f.paño('solid',0x68736b,x,x+.042,y,y+2.31,.053)
      }
      continue
    }
    const acceso=cervantes||anexo
    f.paño('clay',ladrillo,0,l,acceso&&i===ladoCalle?2.76:-.34,alto)
    if(acceso&&i===ladoCalle){
      const q=f.p,A=l*.12,E=l*.90
      f.paño('clay',ladrillo,0,A,-.34,2.77)
      f.paño('clay',ladrillo,E,l,-.34,2.77)
      f.paño('solid',0x52574e,A,E,-.29,2.76,-.72)
      const a=l*.34,e=l*.63
      f.paño('glass',0x465853,a,e,.29,2.15,-.63)
      f.paño('solid',0x51574d,(a+e)*.50-.047,(a+e)*.50+.047,.29,2.15,-.59)
      f.resalte('cement',0xb0aaa0,A,E,.02,.21,-.68,.56)
      for(const x of [A+.18,E-.21])
        f.resalte('solid',0x635245,x-.072,x+.072,.24,2.58,.11,.53)
      for(let x=A+.12;x<E-.06;x+=n===2?.42:.83)
        f.resalte('solid',0x705746,x,x+.127,2.49,2.64,-.50,.78)
      f.resalte('solid',0x5a4d40,A,E,2.35,2.51,.56,.76)
      f.resalte('clay',ladrillo,A,A+Math.min(2.65,l*.22),.19,.54,.34,.76)
      if(n===2)for(let x=A+.17;x<A+Math.min(2.65,l*.22)-.14;x+=.34){
        b.rod('solid',0x667d55,P(q(x,.56,.62)),P(q(x+.07,.99,.55)),.104,.125,7)
        b.rod('solid',0x57714d,P(q(x+.045,.92,.56)),P(q(x-.07,1.52,.53)),.041,.05,6)
      }
    }else{
      f.paño('glass',0x4b5955,a,e,.39,2.73,.028)
    }
    f.resalte('clay',ladrillo,0,l,2.78,3.27,-.04,.24)
    if(cervantes&&i===ladoCalle){
      const centro=l*.43,a=centro-1.93,e=centro+1.93
      f.resalte('clay',ladrillo,a-.16,e+.16,2.70,3.04,.244,.267)
      placaCarreraOnce92(b,T,mats,f,P,a+.40,e-.40,2.73,3.01,.274,false)
    }
    for(let k=1;k<pisos;k++){
      const y=k*paso+.91
      for(let j=0;j<M;j++){
        const x=w*(j+.10),X=w*(j+.89)
        f.paño('solid',0x66635c,x-.045,X+.045,y-.045,y+1.67,.031)
        f.paño('glass',0x576562,x,X,y,y+1.59,.056)
        if(n===2)f.paño('solid',0x545b59,(x+X)*.5-.024,(x+X)*.5+.024,y,y+1.59,.068)
      }
      if((esquina||vecinoSur)&&l>5){
        f.resalte('cement',0xbdb6a9,.25,l-.24,y-.34,y-.14,.012,.64)
        f.paño('glass',0x77847d,.26,l-.25,y-.13,y+.57,.647)
        f.paño('solid',0x7b827a,.26,l-.25,y+.56,y+.60,.655)
      }
    }
    f.resalte('clay',ladrillo,0,l,alto-.20,alto+.19,-.07,.18)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const pts=tri.map(i=>P([ring[i][0],alto,ring[i][1]])),[a,e,c]=pts
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))pts.reverse()
    b.face('cement',pts,0x97988f)
  }
}

function separadorCarreraOnce92(b,n){
  const P=(x,z,y)=>[x,y,z+.0023*(x-619)]
  for(let x=588;x<629;x+=4.5){
    const e=Math.min(629,x+4.5)
    b.face('road',[P(x,109.19,.159),P(e,109.19,.159),P(e,107.11,.159),P(x,107.11,.159)],0x667b61,
      [0,0,2.2,0,2.2,1.05,0,1.05])
    b.face('paint',[P(x,108.19,.165),P(x+1.17,108.19,.165),P(x+1.17,108.12,.165),P(x,108.12,.165)],0xc9c4a8)
  }
  const jard=[[600.5,609.3],[611.28,619.76],[621.14,627.90]]
  for(const [a,e] of jard){
    b.face('solid',[P(a,116.21,.136),P(e,116.21,.136),P(e,113.14,.136),P(a,113.14,.136)],0x9b7e66)
    for(let x=a+.22;x<e-.2;x+=n===2?.47:.92){
      const z=114.96+.49*Math.sin(x*2.1)
      for(let j=0;j<3;j++){
        const a=j*2.1+Math.sin(x),u=Math.cos(a),v=Math.sin(a)
        const f=(s,d,y)=>P(x+u*s-v*d,z+v*s+u*d,y)
        const hoja=[f(0,-.03,.15),f(.31,-.066,.55),f(.48,.006,.44),f(.28,.066,.54)]
        b.face('solid',hoja,j%2?0x617550:0x718359)
        b.face('solid',[...hoja].reverse(),j%2?0x617550:0x718359)
      }
      if(n===2&&Math.cos(x*2)>.23){
        b.rod('solid',0x61754d,P(x,z,.16),P(x+.05,z+.10,.94),.016,.014,6)
        b.rod('solid',0x9994b2,P(x+.05,z+.10,.91),P(x+.055,z+.10,.99),.059,.075,7)
      }
    }
  }
  if(n!==2)return
  for(const x of [628.5,625.82,622.79])
    b.rod('cement',0xa2a194,P(x,110.05,.29),P(x,110.05,.77),.075,.071,8)
  b.rod('solid',0x797e75,P(626.82,116.07,.19),P(626.82,116.07,2.90),.032,.028,7)
  const L=plano(b,[627.34,116.10],[626.29,116.10])
  L.resalte('solid',0x426d58,0,1.05,2.43,2.95,-.035,.035)
  L.paño('solid',0xd1d8c9,.20,.84,2.67,2.72,.040)
  for(const y of [2.68,2.70])
    b.rod('solid',0xd1d8c9,L.p(.71,y+(y<2.69?-.083:.109),.044),L.p(.84,2.693,.044),.018,.018,6)
  const x=626.3,z=110.98
  b.rod('solid',0x747b73,P(x,z,.17),P(x,z,.90),.19,.20,11)
  b.rod('solid',0x9b9e93,P(x,z,.88),P(x,z,.95),.213,.207,11)
}

function plazaCervantes92(b,n){
  const a=591.4,e=618.75,z=112.07,Z=116.10
  for(let x=a;x<e-.06;x+=2.68){
    const X=Math.min(e,x+2.68),y=.269
    b.face('pavers',[[x,y,z],[x,y,Z],[X,y,Z],[X,y,z]],0xb18975,
      [x*.69,z*.69,x*.69,Z*.69,X*.69,Z*.69,X*.69,z*.69])
  }
  const P=(x,y,z)=>[x,y,z]
  for(const [x,z,color] of [[595.0,113.9,0x3f6b9c],[604.4,114.19,0xe2ded0],[613.62,114.01,0x506f98]]){
    b.box('solid',0x8b816b,x,.64,z,1.18,.64,.66)
    b.rod('solid',0x6c7168,P(x,.82,z),P(x,2.34,z),.027,.023,8)
    const N=n===2?12:8
    for(let j=0;j<N;j++){
      const a=j*2*Math.PI/N,e=(j+1)*2*Math.PI/N
      const Q=t=>P(x+1.02*Math.cos(t),2.08,z+.87*Math.sin(t))
      b.face('solid',[P(x,2.38,z),Q(e),Q(a)],color)
    }
  }
  b.box('cement',0xbfc0b5,609.2,.56,112.84,1.92,.18,.54)
  b.box('cement',0xb9bbb0,609.2,.86,113.05,1.86,.55,.13)
  for(const x of [608.58,609.76])b.box('cement',0xa8aca1,x,.36,112.84,.20,.44,.42)
  b.rod('solid',0x686f66,[617.75,.24,111.84],[617.75,1.06,111.84],.031,.031,7)
  b.rod('solid',0x7c8275,[617.75,.56,111.84],[617.75,1.03,111.84],.16,.184,11)
  for(const x of [598.8,616.35]){
    b.rod('solid',0x7c6f55,[x,.25,115.61],[x,2.80,115.61],.094,.045,8)
    for(let j=0;j<7;j++){
      const a=j*2*Math.PI/7,dx=Math.cos(a),dz=Math.sin(a)
      const q=[x,2.81,115.61],p=[x+dx*.67,3.08,115.61+dz*.62],r=[x+dx*1.17,2.52,115.61+dz*1.05]
      const hoja=[q,[p[0]-dz*.124,p[1],p[2]+dx*.124],r,[p[0]+dz*.124,p[1],p[2]-dx*.124]]
      b.face('solid',hoja,0x718b59)
      b.face('solid',[...hoja].reverse(),0x718b59)
    }
  }
}

function muroAmarilloCarreraOnce92(b,n){
  const a=568.3,e=582.15,z=98.01
  b.box('cement',0xc2a05d,(a+e)*.5,1.09,z,e-a,1.95,.22)
  b.box('cement',0xb69b63,(a+e)*.5,2.07,z,e-a,.09,.29)
  b.face('solid',[[a,.236,98.92],[e,.236,98.92],[e,.236,98.23],[a,.236,98.23]],0xa18a6f)
  b.rod('solid',0x4e574d,[584.0,.20,99.33],[584.0,.73,99.33],.070,.063,8)
  if(n!==2)return
  for(const [x,y,w,h,c] of [[570.1,.74,2.35,.48,0x726681],[574.7,.83,2.63,.58,0x657b71],[578.4,.62,1.76,.53,0x5d6461]]){
    const Q=(a,y)=>[x+a*w,y+h,z+.128]
    for(const [a,y,e,h] of [[0,-.12,.22,.70],[.22,.70,.51,.19],[.51,.19,.77,.72],[.77,.72,1,.08]])
      b.rod('solid',c,Q(a,y),Q(e,h),.048,.042,7)
  }
  for(let x=a+.13;x<e-.11;x+=.48){
    let previo=[x,2.43,z]
    for(let j=1;j<=7;j++){
      const a=j*2*Math.PI/7
      const nuevo=[x+j*.062,2.25+.176*Math.cos(a),z+.12*Math.sin(a)]
      b.rod('solid',0x73766a,previo,nuevo,.011,.008,5)
      previo=nuevo
    }
  }
}

function parasolesBraun92(b,n){
  const N=n===2?20:10
  for(const [x,z,r] of [[663.78,93.58,1.02],[668.09,93.47,1.10],[672.77,93.65,1.03]]){
    b.rod('solid',0x545853,[x,.53,z],[x,2.57,z],.028,.023,8)
    for(let j=0;j<N;j++){
      const a=j*2*Math.PI/N,e=(j+1)*2*Math.PI/N
      const p=t=>[x+r*Math.cos(t),2.19,z+r*.82*Math.sin(t)]
      const A=p(a),E=p(e),color=j%2?0x292c29:0xe1ded3
      b.face('solid',[[x,2.57,z],E,A],color)
      const alero=[A,E,[E[0],E[1]-.12,E[2]],[A[0],A[1]-.12,A[2]]]
      b.face('solid',alero,color)
      b.face('solid',[...alero].reverse(),color)
    }
  }
}

function torreCurvaOccidental92(b,[,,,ring],n,altura,T){
  const cotas=ring.map(p=>altura(...p)),base=(Math.max(...cotas)+Math.min(...cotas))*.50
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.6)),z]
  const lote={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const pisos=13,paso=3.06,alto=pisos*paso+.30,gris=0x444d51
  const eje=ring.reduce((best,p,i)=>{
    const q=ring[(i+signo+ring.length)%ring.length],w=Math.abs(q[0]-p[0])
    return p[1]>97&&q[1]>97&&w>best.w?{i,w}:best
  },{i:-1,w:0}).i
  for(let i=0;i<ring.length;i++){
    const j=(i+signo+ring.length)%ring.length
    const f=plano(lote,ring[i],ring[j]),l=f.L
    const avenida=ring[i][1]>97&&ring[j][1]>97
    f.paño('solid',gris,0,l,-.27,alto)
    const M=Math.max(1,Math.round(l/3.72)),w=l/M
    if(l<.06)continue
    if(avenida&&l>5){
      const a=l*.33,e=l*.64
      f.paño('glass',0x36494c,a,e,.38,2.36,.033)
      f.resalte('cement',0xaaa99d,a-.16,e+.16,.15,.47,.036,.83)
      f.resalte('cement',0xb7b7ad,a-.13,e+.13,.13,.28,.83,1.17)
      if(i===eje){
        const a=.12,e=l*.27
        f.paño('solid',0x616964,a,e,.23,2.38,.052)
        for(let x=a+.084;x<e-.06;x+=n===2?.18:.33)
          f.paño('solid',0x828983,x,x+.025,.31,2.28,.061)
      }
    }
    for(let k=1;k<pisos;k++){
      const y=.62+k*paso
      for(let q=0;q<M;q++){
        const a=w*(q+.14),e=w*(q+.88)
        f.paño('solid',0x373e40,a-.063,e+.061,y-.045,y+1.78,.028)
        f.paño('glass',0x4d6265,a,e,y,y+1.73,.048)
        if(n===2&&avenida)f.paño('solid',0x596264,(a+e)*.5-.025,(a+e)*.5+.025,y,y+1.73,.060)
      }
      f.paño('solid',0x606768,0,l,y-.27,y-.19,.035)
      if(i!==eje)continue
      const a=l*.36,e=l*.72,radio=(e-a)*.50,m=(e+a)*.50,centro=f.p(m,y-.21,.02)
      function curva(t,h,d=.0){
        return f.p(m+radio*Math.cos(t),y+h,d+.02+.68*Math.sin(t))
      }
      const N=n===2?9:5
      for(let j=0;j<N;j++){
        const a=j*Math.PI/N,e=(j+1)*Math.PI/N
        const A=curva(a,-.21),E=curva(e,-.21)
        lote.face('cement',[centro,A,E],0xb4b9b4)
        lote.face('solid',[E,curva(e,-.07),curva(a,-.07),A],0xa8afaa)
        lote.face('glass',[curva(e,-.04,.021),curva(e,.63,.021),curva(a,.63,.021),curva(a,-.04,.021)],0x839491)
        if(n===2)b.rod('solid',0x697572,P(curva(a,.68,.026)),P(curva(e,.68,.026)),.019,.019,6)
      }
    }
    f.resalte('solid',0x666d6d,0,l,alto-.11,alto+.14,-.04,.21)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],alto,ring[i][1]])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x979b92)
  }
}

function localesOccidentales92(b,[,,,ring],n,alturaTerreno,T,mats){
  const forma=ring.map(v=>new T.Vector2(...v)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>alturaTerreno(...p)),base=(Math.max(...cotas)+Math.min(...cotas))*.50
  const P=([x,y,z])=>[x,y+(base-alturaTerreno(x,z))*Math.min(1,Math.max(0,y/3.32)),z]
  const lote={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const arcilla=0xbb8069,paso=3.21,altura=5*paso+.31
  const cara=ring.reduce((best,p,i)=>{
    const q=ring[(i+signo+ring.length)%ring.length],w=Math.abs(q[0]-p[0])
    return p[1]>95&&q[1]>95&&w>best.w?{i,w}:best
  },{i:-1,w:0}).i
  const clave='TiemposFuturos92'
  if(mats&&!mats[clave]&&typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=1024
    canvas.height=192
    const g=canvas.getContext('2d')
    g.fillStyle='#f3f2e8'
    g.fillRect(0,0,1024,192)
    g.fillStyle='#3c4a57'
    g.font='600 130px Arial, sans-serif'
    g.textAlign='center'
    g.textBaseline='middle'
    g.fillText('Tiempos Futuros',512,96,952)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  for(let i=0;i<ring.length;i++){
    const k=(i+signo+ring.length)%ring.length
    const f=plano(lote,ring[i],ring[k]),l=f.L
    const frente=ring[i][1]>95&&ring[k][1]>95
    f.paño('clay',arcilla,0,l,-.31,altura)
    if(l<2.21)continue
    if(i===cara){
      const a=l*.19,e=l*.52,y=2.54,h=3.12,d=.18
      const p=f.p
      f.resalte('solid',0xe6e3d8,a,e,y,h,.064,d)
      lote.face(mats?.[clave]?clave:'solid',[p(a,y,d+.01),p(a,h,d+.01),p(e,h,d+.01),p(e,y,d+.01)],0xffffff,
        [1,0,1,1,0,1,0,0])
      f.resalte('solid',0xeae8df,e+.16,l*.67,y,h,.064,d)
    }
    for(let k=0;k<5;k++){
      const y=.74+k*paso,h=y+(k===0?1.63:1.55)
      f.paño('solid',0x545d54,.14,l-.14,y-.055,h+.044,.028)
      f.paño('glass',0x586b69,.20,l-.20,y,h,.046)
      for(let s=1.27;s<l-.25;s+=n===2?1.2:2.4)
        f.paño('solid',0x5c665d,s-.024,s+.024,y,h,.064)
      if(k===0&&frente)f.resalte('solid',0xa99887,.08,l-.08,2.56,2.74,.04,.13)
      if(k&&frente)f.resalte('clay',arcilla,.06,l-.06,y-.32,y-.06,.02,.14)
    }
  }
  const x=554.6,z=86.8,y=altura+base-alturaTerreno(x,z)
  b.box('clay',arcilla,x,y+1.42,z,11.9,2.86,9.84)
  b.box('glass',0x556a68,x,y+1.60,z+4.93,11.36,1.40,.071)
  b.box('cement',0xb3b3a9,x,y+2.87,z,12.06,.15,10.05)
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],altura,ring[i][1]])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0xada89b)
  }
  for(const [x,l] of [[550.3,4.01],[558.6,3.64]]){
    const y=altura+base-alturaTerreno(x,93.52)
    b.box('clay',arcilla,x,y+.24,93.52,l,.42,.73)
    if(n===2)for(let s=x-l*.42;s<x+l*.38;s+=.49)
      b.rod('solid',0x698256,[s,y+.42,93.52],[s+.07,y+.73,93.53],.19,.16,7)
  }
  if(n===2){
    for(const x of [550.01,559.61])for(const z of [93.71,94.93]){
      const y=altura+base-alturaTerreno(x,z)
      b.rod('solid',0x686f66,[x,y,z],[x,y+2.22,z],.035,.032,7)
    }
    for(let x=550.01;x<559.72;x+=.73){
      const y=altura+base-alturaTerreno(x,94.32)
      b.rod('solid',0x737b70,[x,y+2.20,93.71],[x,y+2.19,94.93],.028,.027,6)
    }
  }
}

function bordeOccidentalOnce92(b,n){
  const P=(x,z,y)=>[x,y,z+.01*(x-570.9)]
  for(const [a,e] of [[547.9,563.6],[564.1,568.8],[569.05,581.0]]){
    for(let x=a;x<e-.05;x+=2.75){
      const X=Math.min(x+2.75,e)
      b.face('pavers',[P(x,99.15,.286),P(X,99.15,.286),P(X,97.74,.286),P(x,97.74,.286)],0xb08c78,
        [x*.54,99.15*.54,X*.54,99.15*.54,X*.54,97.74*.54,x*.54,97.74*.54])
    }
  }
  for(let x=548.3;x<580.9;x+=.42)
    b.box('pavers',Math.floor((x-548.3)/.42)%2?0xada99f:0x6e7169,...P(x,99.21,.269),.40,.052,.21)
  b.box('cement',0xc3c0b2,...P(568.94,99.22,.222),1.28,.111,.94)
  b.box('grass',0x73885d,...P(572.12,98.82,.24),5.37,.11,.62)
  for(const [x,z] of [[570.48,98.96],[571.31,98.99],[572.79,98.83],[574.24,98.81],[575.42,98.77]]){
    for(let j=0;j<(n===2?7:4);j++){
      const a=j*2.39,dx=Math.cos(a),dz=Math.sin(a),r=.23+.024*j
      const F=(s,d)=>P(x+dx*s-dz*d,z+dz*s+dx*d,.28+s*(1.67-s*1.6))
      b.rod('solid',0x617750,F(0,0),F(r*1.66,0),.010,.005,5)
      for(let k=0;k<5;k++){
        const s=r*(.34+k*.24),d=.102*(1-k*.13)
        for(const lado of [-1,1]){
          const v=[F(s,0),F(s+r*.10,lado*d),F(s+r*.23,lado*d*.69),F(s+r*.26,0)]
          b.face('solid',v,0x6d8659)
          b.face('solid',[...v].reverse(),0x6d8659)
        }
      }
    }
  }
  if(n!==2)return
  const x=565.49,z=99.55
  b.rod('cement',0xaaa99c,P(x,z,.22),P(x+.09,z,6.74),.101,.067,9)
  for(const y of [5.41,5.69]){
    const c=[P(x+.04,z,y),P(x-5.19,z+.06,y-.16),P(x-10.45,z+.18,y-.33),P(x-15.44,z+.27,y-.29)]
    for(let j=1;j<c.length;j++)b.rod('solid',0x565d54,c[j-1],c[j],.008,.008,5)
  }
  b.rod('solid',0x666e67,P(569.0,99.97,.232),P(569.0,99.97,.244),.31,.31,16)
}

function accesoOnceA92(b,n,T,mats,altura){
  const clave='Edificio92OnceA'
  if(mats&&!mats[clave]&&typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=768
    canvas.height=176
    const g=canvas.getContext('2d')
    g.fillStyle='#a77d69'
    g.fillRect(0,0,768,176)
    g.fillStyle='#efede1'
    g.font='500 79px Georgia, serif'
    g.textAlign='center'
    g.textBaseline='middle'
    g.fillText('Edificio 92',384,61,704)
    g.font='500 47px Arial, sans-serif'
    g.fillText('11a-33',384,131,672)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  const A=538.33,E=541.69,z=97.44,H=altura((A+E)*.5,z)
  const p=(x,y,d=0)=>[x,y+H-altura(x,z+d),z+d]
  const y=2.81,h=3.41
  b.box('clay',0xd0a48a,...p((A+E)*.5,(y+h)*.5,.38),E-A+.12,h-y+.09,.28)
  b.face(mats?.[clave]?clave:'clay',[p(E,y,.535),p(E,h,.535),p(A,h,.535),p(A,y,.535)],
    mats?.[clave]?0xffffff:0xd0a48a,[1,0,1,1,0,1,0,0])
  for(const x of [A-.02,E+.02])b.box('clay',0xd0a48a,...p(x,1.39,.116),.21,2.75,.23)
  b.box('cement',0xb9b7aa,...p((A+E)*.5,.205,.42),E-A+.25,.098,.84)
  b.box('solid',0xe1dfd6,...p(538.93,8.77,-.51),.81,.47,.035)
  for(const [a,e] of [[522.2,525.3],[531.2,537.04],[541.9,545.1]]){
    const z=98.37
    b.box('cement',0xa39183,(a+e)*.5,.251,z-.36,e-a,.055,.63)
    b.face('pavers',[[a,.256,z+.24],[e,.256,z+.24],[e,.256,z],[a,.256,z]],0xc7af6f,
      [a*.7,.18,e*.7,.18,e*.7,0,a*.7,0])
  }
  for(let j=0;j<10;j++){
    const a=.5*j/10,e=.5*(j+1)/10
    const Q=u=>[541.92+.54*Math.sin(3.14*u),.40,97.74+.91*u]
    const A=Q(a),E=Q(e),l=Math.hypot(A[0]-E[0],A[2]-E[2])
    b.box('clay',0xd0a48a,(A[0]+E[0])*.5,.43,(A[2]+E[2])*.5,l+.05,.49,.23,
      Math.atan2(A[2]-E[2],E[0]-A[0]))
  }
  for(const [x,z] of [[527.22,98.51],[544.46,98.24]]){
    b.rod('cement',0xa5a59a,[x,.252,z],[x,.262,z],.27,.27,16)
    b.rod('solid',0x74776f,[x,.262,z],[x,.268,z],.231,.231,16)
  }
  if(n===2)for(const x of [518.5,525.37,533.42]){
    b.rod('solid',0x414641,[x,.29,106.14],[x,1.03,106.14],.044,.039,7)
  }
}

function residencialEscalonadoOnceA92(b,[,pisos,,ring],altura,T){
  const contorno=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(contorno))
  const alt=ring.map(p=>altura(...p)),cota=(Math.min(...alt)+Math.max(...alt))*.5
  const P=([x,y,z])=>[x,y+cota-altura(x,z),z]
  const lote={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const muro=0xc29078,techo=3.19*pisos
  for(let i=0;i<ring.length;i++){
    const j=(i+signo+ring.length)%ring.length
    const f=plano(lote,ring[i],ring[j]),l=f.L
    if(l<.07)continue
    f.paño('clay',muro,0,l,-.38,techo+.16)
    if(l<2.2)continue
    const N=Math.max(1,Math.round(l/3.39)),w=l/N
    for(let k=0;k<pisos;k++){
      const y=.63+k*3.19,h=y+1.67
      f.resalte('cement',0xcec7b9,.07,l-.07,y-.31,y-.16,.014,.21)
      for(let j=0;j<N;j++){
        const a=(j+.16)*w,e=(j+.84)*w
        f.paño('glass',0x5b6c69,a,e,y,h,.044)
        f.paño('solid',0x737b72,(a+e)*.5-.028,(a+e)*.5+.029,y,h,.052)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(contorno,[])){
    const v=tri.map(i=>P([ring[i][0],techo,ring[i][1]])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x9d998b)
  }
}

function terrazasOnceA92(b,altura){
  for(const [x,z,a,e,h] of [[526.4,151.0,9.7,6.8,12.74],[519.0,150.5,4.2,5.0,12.63],[512.3,148.2,6.85,7.03,12.54]]){
    const y=h+altura(x,z+.3)-altura(x,z)
    b.box('clay',0xba886e,x,y+.65,z,a,1.30,e)
    b.box('cement',0xb9b6ab,x,y+1.30,z,a+.19,.14,e+.18)
    const Z=z-e*.5-.11
    b.rod('solid',0x6d756d,[x-a*.48,y+.82,Z],[x+a*.48,y+.82,Z],.025,.025,7)
    for(let s=x-a*.46;s<x+a*.49;s+=.84)
      b.rod('solid',0x6d756d,[s,y+.13,Z],[s,y+.82,Z],.015,.015,6)
  }
}

function placaVilla92(T,mats){
  const nombre='villa92Nomenclatura'
  if(!mats[nombre]&&typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=384
    canvas.height=120
    const g=canvas.getContext('2d')
    g.fillStyle='#dcd4bd'
    g.fillRect(0,0,384,120)
    g.fillStyle='#282c29'
    g.textAlign='center'
    g.textBaseline='middle'
    g.font='600 54px Arial, sans-serif'
    g.fillText('VILLA 92',192,40,348)
    g.font='400 33px Arial, sans-serif'
    g.fillText('12-18',192,88,300)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    mats[nombre]=new T.MeshBasicMaterial({map})
  }
  return mats[nombre]?nombre:'solid'
}

const ladrilloBandasCalle92=0xb38b74

function conjuntosVilla92(b,[id,,,ring],n,altura,T,mats){
  const villa=id===2140637028,banda=id===1503984408
  const materia=villa?'cement':'clay'
  const muro=villa?0xe7d8bc:banda?ladrilloBandasCalle92:0xc59679
  const hierro=0x535c54
  const plantas=villa?6:banda?4:5,paso=2.90,techo=plantas*paso+.42
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/2.75)),z]
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+signo+ring.length)%ring.length]
    const f=plano({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},A,B),l=f.L
    if(l<.06)continue
    const frente=A[0]-B[0]>2.2&&Math.min(A[1],B[1])>87
    f.paño(materia,muro,0,l,-.34,techo)
    if(l<2.42)continue
    f.paño('cement',0xa89b8a,.015,l-.015,-.23,.72,.047)
    if(villa&&frente){
      f.resalte('solid',hierro,.10,l-.11,1.12,1.17,.025,.51)
      for(let a=.21;a<l-.13;a+=n===2?.19:.39)
        f.paño('solid',hierro,a-.012,a+.012,.35,1.17,.52)
    }
    if(frente)f.resalte(banda?'cement':materia,banda?0xd0bf9e:muro,.03,l-.03,techo-.20,techo+.13,.008,banda?.56:.23)
    for(let k=0;k<plantas;k++){
      const y=.88+k*paso
      if(banda&&frente&&l>3){
        f.resalte('cement',0xd0bf9e,.06,l-.06,y+1.57,y+1.79,.011,.16)
        f.paño('cement',0xcbb99b,.08,l-.08,y-.40,y-.25,.045)
      }
      if(villa&&frente&&k){
        const vuelo=k>=4?.56:.90
        f.paño('solid',hierro,.15,l-.11,y-.075,y+1.69,.040)
        f.paño('glass',0x48595b,.19,l-.15,y,y+1.58,.065)
        f.resalte('cement',muro,.03,l-.03,y-.48,y-.18,.020,vuelo)
        f.paño('glass',0x778a81,.10,l-.10,y-.16,y+.32,vuelo+.017)
        f.paño('solid',hierro,.10,l-.10,y+.32,y+.365,vuelo+.028)
        for(let a=.43;a<l-.30;a+=n===2?1.17:2.34){
          f.paño('solid',hierro,a-.029,a+.029,y,y+1.58,.081)
          if(n===2)f.paño('solid',hierro,a-.016,a+.016,y-.14,y+.35,vuelo+.030)
        }
        continue
      }
      const luz=l/Math.max(1,Math.round(l/(frente?3.48:5.60)))
      for(let a=.12;a<l-.51;a+=luz){
        const e=Math.min(l-.10,a+luz*.78)
        if(e<=a+.29)continue
        f.paño('glass',villa?0x5b6a68:0x4d5f60,a,e,y,y+1.53,.054)
        f.paño('solid',hierro,(a+e)*.5-.021,(a+e)*.5+.021,y,y+1.53,.073)
        if(frente&&banda){
          f.resalte('cement',0xd0bf9e,a-.065,e+.065,y-.28,y-.09,.027,.55)
          if(n===2&&k===0)for(let h=y+.18;h<y+1.43;h+=.115)
            f.paño('solid',0x77796c,a+.03,e-.03,h,h+.030,.079)
        }
        if(frente&&!villa&&!banda){
          f.paño('cement',0xa6a099,a-.034,e+.034,y+1.55,y+1.69,.079)
          if(n===2&&k===0)for(let x=a+.13;x<e-.09;x+=.17)
            f.paño('solid',hierro,x-.012,x+.012,y+.06,y+1.43,.086)
        }
      }
    }
    if(villa&&frente&&l>7&&Math.max(A[1],B[1])>93){
      const a=l*.155,e=a+1.47,y=1.62,h=2.10
      const material=placaVilla92(T,mats)
      b.face(material,[P(f.p(a,y,.144)),P(f.p(a,h,.144)),P(f.p(e,h,.144)),P(f.p(e,y,.144))],
        material==='solid'?0xdcd4bd:0xffffff,[1,0,1,1,0,1,0,0])
      f.paño('glass',0x435151,a-.05,a+1.69,.45,2.58,.025)
      f.paño('cement',muro,a-.08,e+.06,y-.018,h+.018,.105)
      for(let k=0;k<4;k++)
        f.resalte('cement',0xa7a093,a-.14,a+1.83,.075+k*.096,.173+k*.096,.040,.90-k*.192)
    }
    if(!villa&&frente&&l>9){
      const a=l*.39,e=l*.67
      f.resalte('solid',0x699391,a-.13,e+.13,3.04,3.19,.054,1.42)
      for(let x=a+.12;x<e-.08;x+=.54){
        const p=f.p
        b.rod('steel',0x628785,P(p(x,3.13,.058)),P(p(x,3.12,1.42)),.024,.024,6)
      }
    }
  }
  for(const ids of T.ShapeUtils.triangulateShape(forma,[])){
    const v=ids.map(i=>P([ring[i][0],techo-.03,ring[i][1]])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x9b9587)
  }
  if(!villa&&!banda)b.box('clay',muro,475.7,techo+.62+base-altura(475.7,84.8),84.8,1.48,1.24,1.68)
}

function jardinesVilla92(b,n){
  const grava=0x968b79,hierro=0x484e47
  for(const [a,e,z,Z,muro] of [[447.05,454.04,94.41,94.52,0xe7d8bc],[463.02,467.86,93.90,93.79,0xc59679],
    [471.95,475.90,93.79,93.54,0xc59679]]){
    const f=plano(b,[e,Z],[a,z]),l=f.L
    f.resalte(a<460?'cement':'clay',muro,.025,l-.025,.14,.74,.022,.18)
    f.resalte('cement',grava,.01,l-.01,.73,.80,.01,.24)
    f.resalte('solid',hierro,.11,l-.11,1.24,1.29,.02,.055)
    const P=f.p
    if(n===2)for(let x=.20;x<l-.13;x+=.183)
      f.paño('solid',hierro,x-.012,x+.012,.82,1.257,.051)
    for(let x=.63;x<l-.28;x+=1.03)
      b.rod('solid',0x627252,P(x,.80,-.26),P(x,.98,-.26),.27,.22,7)
    if(a>460){
      const x=l*.48
      b.rod('solid',hierro,P(x,.72,-.59),P(x,1.56,-.59),.022,.019,7)
      b.rod('solid',0xe3dfcd,P(x,1.53,-.59),P(x,1.72,-.59),.074,.064,10)
    }
  }
  const base=plano(b,[471.91,94.39],[467.1,94.22])
  const p=base.p
  for(let i=0;i<12;i++){
    const a=i*.33,e=a+.33
    const d=.10+.25*Math.sin(i*.245),D=.10+.25*Math.sin((i+1)*.245)
    b.face('clay',[p(a,.23,d),p(a,.68,d),p(e,.68,D),p(e,.23,D)],0xc59679)
  }
  const x=469.18,z=94.28
  b.rod('solid',0x7b7466,[x,.24,z],[x+.12,4.52,z-.09],.075,.048,8)
  for(let j=0;j<9;j++){
    const a=j*2.39996,dx=Math.cos(a),dz=Math.sin(a)
    const v=[[x+.12,4.49,z-.09],[x+dx*.92-dz*.15,4.89,z+dz*.92+dx*.15],
      [x+dx*1.39,4.38,z+dz*1.39],[x+dx*.93+dz*.13,4.83,z+dz*.93-dx*.13]]
    b.face('solid',v,0x72845b)
    b.face('solid',[...v].reverse(),0x72845b)
  }
  for(const [x,z] of [[449.31,108.13],[451.02,107.89]]){
    b.rod('steel',0x787e77,[x,.21,z],[x,2.82,z],.026,.023,7)
    b.rod('solid',0xd1d0c7,[x,2.60,z-.030],[x,2.60,z+.028],.206,.206,18)
  }
}

function casaDeLaGarita92(b,[,,,ring],n,altura,T){
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+base-altura(x,z),z]
  const tono=0xd8cfb9,techo=6.47
  for(let i=0;i<ring.length;i++){
    const f=plano({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},ring[i],ring[(i+signo+ring.length)%ring.length]),l=f.L
    if(l<.06)continue
    f.paño('cement',tono,0,l,-.52,techo)
    if(l<3.16)continue
    f.paño('cement',0xa39a87,.07,l-.07,-.37,.48,.035)
    for(let y=.48;y<techo-.25;y+=.60){
      f.paño('solid',0xb8aa92,.04,l-.04,y,y+.022,.015)
      if(n===2)for(let x=.43;x<l-.13;x+=1.24)
        f.paño('solid',0xb8aa92,x,x+.022,y,y+.60,.018)
    }
    f.resalte('cement',tono,.02,l-.02,techo-.19,techo+.08,-.024,.26)
    for(let a=.41;a<l-.17;a+=5.93)
      f.resalte('cement',tono,a,a+.25,.16,techo-.063,.010,.174)
    for(let a=.84;a+1.62<l-.13;a+=n===2?3.32:4.2)for(const y of [1.02,3.95]){
      f.paño('solid',0x6d6558,a-.055,a+1.68,y-.04,y+1.60,.044)
      f.paño('glass',0x4b5756,a,a+1.62,y,y+1.50,.056)
      f.paño('solid',0x73796d,a+.79,a+.83,y,y+1.50,.072)
    }
  }
  for(const ids of T.ShapeUtils.triangulateShape(forma,[])){
    const v=ids.map(i=>P([ring[i][0],techo-.028,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x938f82)
  }
  b.box('cement',0xb9bbb6,...P([396.92,techo+.72,78.5]),7.9,1.44,4.65)
  const f=plano(b,[413.12,94.26],[395.62,94.05]),l=f.L
  f.resalte('cement',tono,.031,l-.03,.13,.66,.015,.18)
  for(const y of [.70,2.03])f.paño('solid',0x414841,.07,l-.06,y,y+.052,.108)
  for(let x=.13;x<l-.10;x+=n===2?.218:.428)
    f.paño('solid',0x414841,x-.016,x+.016,.65,2.10,.11)
  b.box('cement',tono,412.2,1.19,93.0,1.89,2.12,1.72)
  b.box('glass',0x556767,412.2,1.77,93.875,1.62,.79,.034)
  b.box('cement',0x999385,412.2,2.32,93.0,2.02,.144,1.89)
  for(const [x,bandas] of [[401.30,[[0xaf5042,.52],[0xcfac55,.48]]],[404.01,[[0x4b6b8e,1]]]]){
    const z=93.15
    b.rod('steel',0xaeb2a8,[x,.23,z],[x,5.22,z],.028,.024,8)
    let u=0
    for(const [color,parte] of bandas){
      const y=5.11-u*.71,h=y-parte*.71
      const v=[[x,y,z],[x+.94,y,z+.09],[x+.94,h,z+.09],[x,h,z]]
      b.face('solid',v,color)
      b.face('solid',[...v].reverse(),color)
      u+=parte
    }
  }
  for(const x of [398.82,407.01]){
    b.box('cement',0xa4a49b,x,.39,94.73,1.11,.43,.53)
    b.box('grass',0x687757,x,.595,94.73,.98,.06,.42)
  }
  for(const x of [390.31,395.67,404.46,410.85])
    b.rod('solid',0x3b403b,[x,.23,95.55],[x,.92,95.55],.081,.076,9)
  for(const x of [393.2,398.5,405.32]){
    b.box('solid',0x48463e,x,.061,100.08,.32,.07,.32)
    b.rod('solid',0xb95d33,[x,.084,100.08],[x,.46,100.08],.125,.034,9)
    b.rod('solid',0xe0dbd0,[x,.25,100.08],[x,.307,100.08],.085,.072,9)
  }

}

function jardínBandasP27Calle92(b,n){
  const ladrillo=ladrilloBandasCalle92
  for(const [a,e] of [[426.62,430.82],[435.35,439.16]]){
    const f=plano(b,[e,94.20],[a,94.09]),l=f.L
    f.resalte('clay',ladrillo,.021,l-.022,.17,.57,.01,.22)
    f.resalte('cement',0xaeaa97,.016,l-.015,.56,.63,.014,.25)
    b.box('grass',0x7b8858,(a+e)*.5,.506,93.54,e-a,.12,1.06)
    for(const y of [.73,1.13])f.paño('solid',0x616b59,.04,l-.04,y,y+.036,.15)
    if(n===2)for(let s=.08;s<l-.08;s+=.18)f.paño('solid',0x666f5d,s,s+.020,.70,1.13,.155)
    for(let s=.43;s<l-.36;s+=.73){
      b.rod('solid',0x637753,f.p(s,.55,-.29),f.p(s+.02,.84,-.29),.17,.12,7)
      if(n===2)b.rod('solid',0x9594ac,f.p(s,.81,-.286),f.p(s-.035,.98,-.28),.018,.038,6)
    }
  }
  for(const [x,z] of [[427.92,93.70],[442.44,94.04]]){
    b.rod('solid',0x747057,[x,.51,z],[x,1.58,z],.064,.047,8)
    for(let j=0;j<(n===2?11:7);j++){
      const t=j*2.4,cos=Math.cos(t),sin=Math.sin(t)
      const v=[[x,1.58,z],[x+cos*.33,1.94,z+sin*.33],
        [x+cos*.78,1.67,z+sin*.78],[x+cos*.39-sin*.11,1.79,z+sin*.39+cos*.11]]
      b.face('solid',v,0x627d53)
      b.face('solid',[...v].reverse(),0x627d53)
    }
  }
}

function tapaCalle92P27(b,n){
  const x=430.62,z=103.17
  b.rod('solid',0x6f716a,[x,.016,z],[x,.029,z],.39,.39,20)
  b.rod('solid',0x545650,[x,.029,z],[x,.036,z],.34,.34,20)
  if(n===2)for(const d of [-.20,-.10,0,.10,.20]){
    const ancho=Math.sqrt(.30*.30-d*d)
    b.face('solid',[[x-ancho,.039,z+d],[x-ancho,.039,z+d+.018],
      [x+ancho,.039,z+d+.018],[x+ancho,.039,z+d]],0x676963)
  }
}

function residencialCentroOnceA92(b,[id,pisosCatastro,,ring],n,altura,T){
  const torre=id===1005023964,mirador=id===1022708459,escalonado=id===446550942,blanco=id===1071905782||id===423993489||escalonado
  const parSur=id===166678624||id===907430890
  const norte=torre||mirador||id===1140360946||id===1767142201
  const pisos=torre?8:escalonado?6:pisosCatastro,paso=3.12,techo=.40+pisos*paso
  const forma=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.50)),z]
  const lote={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const arcilla=parSur?0xc38d72:0xc69980
  const pañete=id===423993489?0xdfded5:escalonado?0xcebfa4:0xd3c6a9
  for(let i=0;i<ring.length;i++){
    const j=(i+sentido+ring.length)%ring.length
    const f=plano(lote,ring[i],ring[j]),l=f.L
    if(l<.08)continue
    const frente=norte?ring[i][0]-ring[j][0]>.94:ring[j][0]-ring[i][0]>.91
    const a=.18,e=l-.17
    if(torre&&frente&&l>7){
      f.paño('clay',arcilla,0,l,3.43,techo)
      f.paño('glass',0x475856,.17,l-.16,.31,3.24,-1.04)
      f.resalte('cement',0xbab1a3,0,l,3.11,3.41,-.97,.34)
      for(const s of [.10,l*.40,l*.74,l-.16])
        f.resalte('clay',arcilla,s,s+.21,.21,3.37,-1.0,.17)
      if(n===2)for(let s=.68;s<l-.18;s+=1.27)
        f.paño('solid',0x657066,s,s+.034,.35,3.09,-.95)
    }else f.paño(blanco?'cement':'clay',blanco?pañete:arcilla,0,l,-.29,techo)
    if(l<2.5)continue
    const M=Math.max(1,Math.round(l/(torre?3.24:4.07))),w=l/M
    for(let k=torre&&frente?1:0;k<pisos;k++){
      const y=.88+k*paso
      if(frente&&!torre&&l>4){
        f.paño('solid',0x68524a,a,e,y-.12,y+.071,.026)
        if(!norte)f.resalte('cement',blanco?pañete:0xbcb4a7,.17,l-.17,y-.39,y-.18,-.03,blanco?.86:.50)
      }
      if(blanco&&frente&&l>4.6){
        f.paño('glass',0x536868,a,e,y,y+1.60,.044)
        f.paño('glass',escalonado?0x62736f:0x7d908b,a,e,y-.18,y+.48,.873)
        f.paño('solid',escalonado?0x4f574e:0x777e75,a,e,y+.47,y+.51,.889)
        if(n===2)for(let x=a+.32;x<e-.22;x+=.71)
          f.paño('solid',escalonado?0x4f574e:0x777e75,x-.017,x+.017,y-.18,y+.48,.892)
        continue
      }
      for(let j=0;j<M;j++){
        const a=w*(j+.12),e=w*(j+.86)
        if(torre&&frente&&j===Math.floor(M/2))continue
        if(parSur&&frente&&id===166678624&&k===0&&j===M-1){
          f.paño('solid',0xdcdbd0,a-.03,e+.03,.18,2.53,.082)
          if(n===2)for(let y=.35;y<2.42;y+=.14)
            f.paño('solid',0xb7b8ac,a-.02,e+.02,y,y+.019,.086)
          continue
        }
        const ancho=torre?e-a:id===1140360946?(e-a)*.68:e-a
        f.paño('solid',0x76665b,a-.05,a+ancho+.05,y-.05,y+1.62,.029)
        f.paño('glass',0x566765,a,a+ancho,y,y+1.58,.046)
        if(n===2)f.paño('solid',0x8b8e83,a+ancho*.49,a+ancho*.51,y+.05,y+1.54,.054)
        if(frente&&((torre&&(j===0||j===M-1))||(parSur&&k>0&&(j%2===0)))){
          f.resalte('cement',0xbdbbb0,a-.14,e+.10,y-.23,y-.065,-.079,.67)
          f.paño('solid',0xabaea4,a-.13,e+.12,y-.067,y+.48,.679)
          f.resalte('clay',arcilla,a+.07,e-.01,y+.40,y+.60,.60,.78)
          if(n===2)for(let u=a+.19;u<e-.06;u+=.35){
            const p=f.p
            b.rod('solid',0x647653,P(p(u,y+.57,.70)),P(p(u+.04,y+.80,.70)),.071,.086,6)
          }
        }
      }
    }
    if((id===1140360946&&l>8&&i===10)||(mirador&&frente&&l>9)){
      const a=l*.18,e=l*.49
      f.resalte('glass',0x5e706d,a,e,3.26,8.15,.04,.41)
      for(const x of [a+.05,(a+e)*.50,e-.057])f.paño('solid',0x4c5953,x,x+.031,3.35,8.13,.416)
    }
    f.resalte(blanco?'cement':'clay',blanco?pañete:arcilla,0,l,techo-.17,techo+.16,-.07,.19)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],techo,ring[i][1]])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0xa29c8e)
  }
  if(id===166678624){
    const x=405.2,z=144.5
    b.box('clay',arcilla,x,techo+.63+base-altura(x,z),z,4.45,1.26,4.62)
  }
  if(escalonado){
    const x=422.4,z=148.3,y=techo+base-altura(x,z)
    b.box('cement',pañete,x,y+.92,z,7.81,1.84,7.52)
    for(const a of [-3.35,3.35])b.box('cement',pañete,x+a,y+2.69,z,.26,1.66,6.46)
    for(let z=145.37;z<=151.36;z+=1.19)
      b.rod('solid',0x74776d,[x-3.47,y+3.51,z],[x+3.47,y+3.51,z],.044,.044,7)
  }
  if(torre){
    const x=496.4,z=85.17,y=techo+base-altura(x,z)
    b.box('clay',arcilla,x,y+.57,z,7.02,1.21,6.6,.021)
    b.box('cement',0xaaa599,x,y+1.18,z,7.18,.15,6.73,.021)
  }
}

function señalCruceCicloruta92(b,n,T,mats){
  const x=496.87,z=109.37
  const p=(dx,y,d)=>[x+dx,y,z+d]
  b.rod('solid',0x777e76,p(0,.22,0),p(0,2.76,0),.035,.032,8)
  b.box('solid',0x356183,...p(0,2.40,0),.80,.74,.06,.041)
  const material='cruceCiclorutaOnceA92'
  if(!mats[material]&&typeof document!=='undefined'){
    const atlas=document.createElement('canvas')
    atlas.width=320
    atlas.height=288
    const g=atlas.getContext('2d')
    g.fillStyle='#356183'
    g.fillRect(0,0,320,288)
    g.strokeStyle='#f3f3e7'
    g.lineWidth=10
    g.beginPath()
    g.arc(89,112,31,0,2*Math.PI);g.moveTo(255,112);g.arc(224,112,31,0,2*Math.PI);g.stroke()
    g.beginPath()
    g.moveTo(89,111);g.lineTo(128,57);g.lineTo(165,110);g.lineTo(89,111)
    g.moveTo(165,110);g.lineTo(207,55);g.lineTo(224,112)
    g.moveTo(184,56);g.lineTo(221,56);g.moveTo(124,67);g.lineTo(153,67)
    g.moveTo(109,164);g.lineTo(211,164);g.lineTo(180,141)
    g.moveTo(211,164);g.lineTo(180,186);g.stroke()
    g.fillStyle='#f3f3e7'
    g.textAlign='center'
    g.font='bold 36px Arial, sans-serif'
    g.fillText('CRUCE',160,230,277)
    g.fillText('CICLORUTA',160,269,280)
    const mapa=new T.CanvasTexture(atlas)
    mapa.colorSpace=T.SRGBColorSpace
    mapa.anisotropy=4
    mats[material]=new T.MeshBasicMaterial({map:mapa})
  }
  if(mats[material])b.face(material,[p(-.390,2.038,-.037),p(-.390,2.758,-.037),p(.390,2.758,-.037),p(.390,2.038,-.037)],0xffffff,
    [1,0,1,1,0,1,0,0])
  if(n===2)b.rod('solid',0x8c9189,p(0,2.73,0),p(0,2.79,0),.036,.035,7)
}

function jardinesCentroOnceA92(b,n){
  const P=(x,z,y)=>[x,y,z+.002*(x-499)]
  for(const [a,e] of [[486.9,494.6],[504.85,510.9]]){
    b.face('pavers',[P(a,100.50,.298),P(e,100.50,.298),P(e,97.92,.298),P(a,97.92,.298)],0xaaa89f,
      [0,0,(e-a)*.57,0,(e-a)*.57,1.47,0,1.47])
    b.face('pavers',[P(a,98.53,.303),P(e,98.53,.303),P(e,98.27,.303),P(a,98.27,.303)],0xc5ad72,
      [0,0,(e-a)*.67,0,(e-a)*.67,.18,0,.18])
  }
  const z=98.38,a=495.55,e=502.83
  b.face('solid',[P(a,z,.307),P(e,z,.307),P(e,z-.65,.307),P(a,z-.65,.307)],0x938371)
  for(const Z of [z-.03,z-.63]){
    const cara=[P(a,Z,.31),P(a,Z,1.08),P(e,Z,1.08),P(e,Z,.31)]
    b.face('solid',cara,0x4b4e44)
    b.face('solid',[...cara].reverse(),0x4b4e44)
    for(let x=a;x<e;x+=1.84)b.rod('solid',0x565b50,P(x,Z,.26),P(x,Z,1.27),.024,.024,6)
  }
  if(n===2)for(let x=a;x<e-.32;x+=.36)
    b.box('solid',Math.floor((x-a)/.36)%2?0xb29a4c:0x555347,...P(x+.151,z+.027,1.065),.303,.055,.023)
  for(const [a,e] of [[476.5,488.80],[492.3,506.69],[510.54,523.88]]){
    b.box('clay',0xbe9075,...P((a+e)*.5,133.84,.39),e-a,.46,.33,-.002)
    b.box('cement',0xb0a99b,...P((a+e)*.5,133.84,.644),e-a+.06,.10,.41,-.002)
  }
  if(n!==2)return
  for(let x=505.01;x<510.81;x+=.49){
    b.rod('solid',0x667a51,P(x,97.51,.29),P(x+.077,97.53,.76),.185,.192,7)
    b.rod('solid',Math.sin(x*2.3)>.01?0xa96372:0xa54f48,P(x,97.49,.72),P(x+.071,97.50,.89),.048,.064,6)
  }
  b.rod('solid',0x797d71,P(509.61,97.28,.22),P(509.61,97.28,1.33),.028,.026,7)
  b.rod('solid',0xdbd5c0,P(509.61,97.28,1.33),P(509.61,97.28,1.53),.092,.082,10)
}

function torresNorteP28Calle92(b,[id,pisos,,ring],n,altura,T,mats){
  const alta=id===800687494,way=id===1836324319
  const oscuro=id===1223410669,occidenteSur=id===714534628
  const blanco=id===1501496041||oscuro,sur=id===1049153228||oscuro||occidenteSur
  const tono=blanco?0xf1efe5:0xc5977b,niveles=oscuro?13:alta?12:occidenteSur?10:pisos,techo=.39+niveles*3.12
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.15)),z]
  const clave='WayCarreraTrece92'
  if(way&&mats&&!mats[clave]&&typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=768
    canvas.height=192
    const g=canvas.getContext('2d')
    g.fillStyle='#f3eee2'
    g.font='300 144px Arial, sans-serif'
    g.textAlign='center'
    g.textBaseline='middle'
    g.fillText('Way',384,99,709)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.43})
  }
  const entrada=ring.reduce((best,a,i)=>{
    const e=ring[(i+giro+ring.length)%ring.length]
    const l=a[0]-e[0]
    return l>best.l?{i,l}:best
  },{i:-1,l:0}).i
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length]
    const f=plano({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},A,B),l=f.L
    if(l<.065)continue
    const calle=sur?B[0]-A[0]>.92:A[0]-B[0]>.92
    const pasoLibre=alta&&calle&&l>6.2
    f.paño(blanco?'solid':'clay',tono,0,l,pasoLibre?5.73:-.29,techo)
    if(pasoLibre){
      const a=l*.18,e=l*.83
      f.paño('solid',0x414947,.04,l-.04,.20,5.61,-1.61)
      f.paño('glass',0x50625e,a,e,.37,4.95,-1.53)
      f.resalte('cement',0xa9a497,.05,l-.05,5.44,5.74,-1.57,.14)
      for(const a of [.14,l*.37,l*.70,l-.40])
        f.resalte('clay',tono,a,a+.24,.22,5.47,-1.41,.19)
    }
    if(l<3.25)continue
    if(oscuro&&!calle&&l>4.9){
      for(let k=1;k<niveles;k++){
        const y=.88+k*3.12
        f.paño('glass',0x738581,.43,l-.43,y,y+1.66,.06)
        f.resalte('cement',0xd5d5cb,.14,l-.14,y-.31,y-.06,.025,.62)
        f.paño('solid',0x464d49,.20,l-.20,y+.50,y+.56,.646)
        for(let a=.43;a<l-.32;a+=n===2?1.63:3.26)
          f.paño('steel',0x5a625c,a,a+.031,y-.06,y+.50,.642)
      }
      continue
    }
    for(let k=pasoLibre?2:0;k<niveles;k++){
      const y=.96+k*3.12
      if(occidenteSur){
        const módulos=Math.max(1,Math.round(l/3.16)),w=l/módulos
        for(let j=0;j<módulos;j++){
          const a=j*w+.21,e=(j+1)*w-.21
          if(e<a+.12)continue
          f.paño('solid',0x635d53,a,e,y-.08,y+1.64,.038)
          f.paño('glass',0x66736e,a+.064,e-.064,y,y+1.53,.057)
          f.paño('solid',0x777669,(a+e)*.5-.025,(a+e)*.5+.025,y,y+1.53,.078)
        }
      }else{
        f.paño('solid',0x596059,.15,l-.15,y-.07,y+1.67,.031)
        f.paño('glass',0x687975,.19,l-.19,y,y+1.61,.051)
        for(let s=1.02;s<l-.36;s+=n===2?1.43:2.85)
          f.paño('solid',0x60675f,s-.027,s+.027,y,y+1.60,.065)
      }
      if(alta&&calle&&k>0&&l>5){
        const a=l*.22,e=l*.55,d=.79
        f.resalte('clay',tono,a-.12,e+.12,y-.17,y+.02,.025,d)
        f.resalte('glass',0x637c76,a,e,y+.026,y+1.59,.086,d+.014)
        for(const s of [a+.06,(a+e)*.50,e-.05])
          f.paño('solid',0x596a63,s-.024,s+.024,y+.028,y+1.58,d+.035)
      }
      if(calle&&k){
        const vuelo=blanco?k>3?.55:1.24:way?.39:k<4?.89:.67
        const corte=way&&k>=6?Math.min(.50*(k-5),l*.16):.10
        f.resalte(blanco||sur?'solid':'cement',occidenteSur?tono:blanco||sur?0xe9e4d6:0xc4bbab,corte,l-corte,y-.38,y-.07,.007,vuelo)
        if(!blanco&&!sur&&k>=3){
          for(let h=y+.19;h<y+1.57;h+=n===2?.19:.38)
            f.paño('steel',0x737c75,.24,Math.min(l*.22,3.18),h,h+.039,.178)
        }
        if(occidenteSur){
          f.paño('glass',0x839796,.19,l-.19,y-.065,y+.45,vuelo+.017)
          f.paño('cement',0xc6b9a7,.18,l-.18,y+.45,y+.52,vuelo+.025)
        }else if(blanco||k%2===1){
          f.paño('glass',0x8ea19a,corte+.05,l-corte-.05,y-.07,y+.48,vuelo+.014)
          f.paño('solid',0x70776e,corte+.04,l-corte-.04,y+.47,y+.51,vuelo+.024)
        }
      }
    }
    if(way&&entrada===i){
      const a=l*.31,e=l*.77,y=1.60,h=2.89
      f.resalte('clay',tono,a-.48,e+.42,.15,3.06,.04,.535)
      f.paño('glass',0x445653,a-.25,e+.17,.35,1.51,.410)
      if(mats?.[clave])b.face(clave,[P(f.p(a,y,.563)),P(f.p(a,h,.563)),P(f.p(e,h,.563)),P(f.p(e,y,.563))],0xffffff,
        [1,0,1,1,0,1,0,0])
      for(const s of [a-.39,e+.33]){
        const a=f.p(s,.33,.74),e=f.p(s,.99,.74)
        b.rod('solid',0x708858,P(a),P(e),.29,.30,8)
      }
    }
    f.resalte('cement',blanco?0xa64a40:0xa5a294,.025,l-.025,techo-.31,techo+.14,.013,.14)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],techo,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa19e92)
  }
  if(occidenteSur){
    for(const [x,z,w,d,y] of [[240.7,150.2,31.2,18.2,techo],[241.8,150.6,22.3,12.5,techo+3.12]]){
      b.box('clay',tono,...P([x,y+1.48,z]),w,2.96,d)
      b.box('cement',0xc8bdae,...P([x,y+3.01,z]),w+.31,.17,d+.31)
      b.box('glass',0x879c9e,...P([x,y+1.52,z-d/2-.02]),w-.83,1.54,.046)
      b.box('glass',0x879c9e,...P([x,y+1.52,z+d/2+.02]),w-.83,1.54,.046)
    }
  }
  if(oscuro){
    for(const x of [287.8,291.3,294.8])
      b.box('solid',0x9d403b,x,1.40,134.12,.24,2.80,.34)
    b.box('solid',0x9d403b,291.3,2.83,134.12,7.25,.23,.39)
    b.box('cement',0xd2d0c6,...P([295.1,techo+.81,151.6]),8.2,1.62,6.02)
    b.box('solid',0x9d403b,290.31,1.33,131.82,.31,2.26,.23,-.038)
  }
  if(id===1049153228){
    for(const [a,e,z,Z] of [[309.0,325.4,136.1,145.2],[326.0,342.7,136.1,145.2]]){
      const centro=(z+Z)*.5,p=(x,d,y)=>P([x,y,d])
      b.face('clay',[p(a,z,techo+.11),p(a,centro,techo+2.2),p(e,centro,techo+2.2),p(e,z,techo+.11)],
        tono,[0,0,0,4,8,4,8,0])
      b.face('clay',[p(a,centro,techo+2.2),p(a,Z,techo+.11),p(e,Z,techo+.11),p(e,centro,techo+2.2)],
        tono,[0,0,0,4,8,4,8,0])
      b.box('clay',tono,...p(e-1.38,centro+.83,techo+2.12),.53,1.35,.61)
    }
  }
}

function pasoCarreraTrece92(b,n,T,mats){
  for(const [a,e,z] of [[356.6,362.3,110.31],[371.5,376.8,110.44]]){
    b.face('pavers',[[a,.23,z+.62],[e,.23,z+.62],[e,.23,z],[a,.23,z]],0xb1aea4,
      [0,.36,(e-a)*.56,.36,(e-a)*.56,0,0,0])
    if(n===2)for(let x=a+.48;x<e-.40;x+=.94)
      b.rod('solid',0x414843,[x,.22,z+.43],[x,.81,z+.43],.044,.042,7)
  }
  const x=360.94,z=99.12
  const clave='EstacionamientoCarreraTrece92'
  if(mats&&!mats[clave]&&typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=320
    canvas.height=320
    const g=canvas.getContext('2d')
    g.fillStyle='#315d8d'
    g.fillRect(0,0,320,320)
    g.fillStyle='#f2f2e9'
    g.font='700 242px Arial, sans-serif'
    g.textAlign='center'
    g.textBaseline='middle'
    g.fillText('P',160,167,290)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  b.rod('steel',0x7b8177,[x,.24,z],[x,2.65,z],.027,.026,7)
  b.box('solid',0x315d8d,x,2.40,z,.49,.49,.065)
  if(mats?.[clave])
    b.face(clave,[[x+.235,2.16,z+.038],[x+.235,2.64,z+.038],[x-.235,2.64,z+.038],[x-.235,2.16,z+.038]],
      0xffffff,[1,0,1,1,0,1,0,0])
  for(const [x,z] of [[365.8,104.82],[364.12,103.97]]){
    b.rod('cement',0x999d94,[x,.011,z],[x,.022,z],.30,.30,16)
    b.rod('solid',0x6f756f,[x,.023,z],[x,.028,z],.259,.259,16)
  }
  b.box('solid',0x7b827c,359.15,.75,98.42,.57,1.03,.32)
  b.box('solid',0xa86b4c,359.15,.27,98.42,.64,.31,.44)
}

function pasosJardinesP30Calle92(b,n){
  const a=303.5,e=344.72
  const P=(x,y,d)=>[x,y,94.88+.018*(x-325.9)+d]
  b.face('clay',[P(e,.263,-1.25),P(a,.263,-1.25),P(a,.263,2.34),P(e,.263,2.34)],0xae7962,[0,0,27,0,27,2.3,0,2.3])
  for(const [a,e] of [[304.01,317.25],[330.59,344.56]]){
    b.box('clay',0xc5977b,...P((a+e)*.5,.39,-.79),e-a,.38,.63,-.018)
    for(const y of [.62,1.30])b.rod('solid',0x535e58,P(a,y,-.49),P(e,y,-.49),.024,.024,7)
    for(let x=a+.11;x<e-.13;x+=n===2?.21:.41)
      b.rod('solid',0x535e58,P(x,.55,-.49),P(x,1.35,-.49),.014,.014,6)
    for(const x of [a+.20,e-.19,(a+e)*.5])
      b.box('clay',0xc5977b,...P(x,.59,-.64),.31,.90,.46,-.018)
    if(n===2)for(let x=a+.69;x<e-.26;x+=1.39){
      const z=-1.09
      for(let j=0;j<5;j++){
        const t=j*2.37,u=.48*Math.cos(t),v=.39*Math.sin(t)
        const hoja=[P(x,.55,z),P(x+u*.51,.91,z+v*.51),P(x+u,.78,z+v),P(x+u*.43,.79,z+v*.5+.070)]
        b.face('solid',hoja,0x637950)
        b.face('solid',[...hoja].reverse(),0x637950)
      }
    }
  }
  for(const x of [308.22,340.63]){
    b.rod('solid',0x4b524f,P(x,.38,-.69),P(x,1.57,-.69),.025,.024,8)
    b.box('solid',0x666f6a,...P(x,1.60,-.69),.109,.099,.14,-.018)
  }
  const x=322.81,z=111.93
  b.rod('steel',0x747e76,[x,.19,z],[x,2.48,z],.028,.026,8)
  b.rod('solid',0xaa4b42,[x,2.28,z-.028],[x,2.28,z+.028],.21,.21,16)
  b.rod('solid',0xece9df,[x,2.28,z-.039],[x,2.28,z-.026],.172,.172,16)
  const q=(t,r=.079)=>[x+r*Math.cos(t),2.280+r*Math.sin(t),z-.041]
  const c=0x423f3a
  for(let j=0;j<10;j++){
    const a=Math.PI*j/10,e=a+Math.PI/10
    b.rod('solid',c,q(a),q(e),.011,.011,6)
  }
  b.rod('solid',c,q(0),[x+.079,2.18,z-.041],.012,.012,6)
  b.rod('solid',c,q(Math.PI),[x-.079,2.205,z-.041],.012,.012,6)
  b.face('solid',[[x-.113,2.225,z-.043],[x-.045,2.225,z-.043],[x-.079,2.180,z-.043]],c)
  b.rod('solid',0xaa4b42,[x-.128,2.15,z-.051],[x+.128,2.41,z-.051],.014,.014,7)
}

function escalinataSurTrece92(b,n){
  const z=132.46,ladrillo=0xc5977b
  for(let k=0;k<5;k++)
    b.box('clay',ladrillo,325.83,.26+k*.091,z+.255*k,3.38,.17,.31)
  for(const [a,e] of [[319.29,324.07],[327.67,332.31]]){
    b.box('clay',ladrillo,(a+e)*.5,.47,z+.87,e-a,.55,1.22)
    b.box('cement',0xb9ac98,(a+e)*.5,.766,z+.87,e-a+.08,.081,1.24)
    for(let x=a+.16;x<e-.12;x+=n===2?.40:.72){
      b.rod('solid',0x657e53,[x,.79,z+.89],[x+.02,1.00,z+.86],.142,.114,8)
      b.rod('solid',0xb27283,[x,1.00,z+.86],[x+.01,1.12,z+.85],.046,.043,7)
    }
  }
}

function antejardinTorresTrece92(b,n){
  for(const [a,e,z] of [[302.82,307.8,89.91],[311.0,316.35,91.23]]){
    b.box('cement',0xaea796,(a+e)*.5,.34,z,e-a,.26,.85)
    b.box('pavers',0xb69d82,(a+e)*.5,.475,z,e-a-.13,.056,.77)
    for(let x=a+.28;x<e-.18;x+=n===2?.39:.68)
      b.rod('solid',0x6e8257,[x,.51,z],[x+.03,.82,z+.03],.142,.153,7)
  }
  const x=337.72,z=110.71
  b.rod('solid',0x747b71,[x,.20,z],[x,2.75,z],.027,.025,7)
  b.box('solid',0x496f8c,x,2.481,z,.55,.37,.072)
  b.box('solid',0xc2c9c7,x,2.481,z+.046,.591,.426,.019)
  b.box('solid',0x527897,x,2.481,z+.060,.538,.375,.021)
  b.box('solid',0xac5148,325.1,.89,109.74,.18,1.49,.19,-.08)
}

function torreBalconesTreceA92(b,[,,,ring],n,altura,T){
  const cotas=ring.map(p=>altura(...p)),base=(Math.max(...cotas)+Math.min(...cotas))*.5
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const paso=3.04,niveles=14,techo=paso*niveles+.22,blanco=0xf6f7ef
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.04)),z]
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length]
    const f=plano({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},A,B),l=f.L,p=f.p
    const calle=A[0]-B[0]>1
    if(l<.075)continue
    f.paño('solid',0x777d78,0,l,-.24,techo,-.038)
    f.paño('solid',0xb1b3ac,.035,l-.035,.05,1.01,.067)
    f.paño('glass',0x576767,.16,l-.16,1.04,3.09,.077)
    if(calle){
      f.resalte('solid',0x515857,l*.26,l*.66,.20,2.83,.04,.21)
      for(let s=l*.27;s<l*.658;s+=.24)f.paño('steel',0x727974,s,s+.043,.24,2.79,.234)
      for(const [a,e] of [[.18,l*.23],[l*.70,l-.20]])
        f.resalte('solid',0x586e48,a,e,.33,2.84,.055,.22)
    }
    for(let k=1;k<niveles;k++){
      const y=k*paso+.14,vuelo=(k>11?.62:1.46)+Math.sin(k*.76)*.22
      const a=k>11?.88:.15,e=l-a
      if(e<a+.08)continue
      f.paño('glass',0x687b7a,a,e,y+.19,y+2.48,.035)
      for(let s=a+.96;s<e-.09;s+=n===2?1.18:2.37)
        f.paño('solid',0x64726e,s-.026,s+.026,y+.22,y+2.46,.057)
      for(const [ini,fin,d,D] of [[a,a+.34,.37,vuelo*.76],[a+.34,a+.88,vuelo*.76,vuelo],
        [a+.88,e-.88,vuelo,vuelo],[e-.88,e-.34,vuelo,vuelo*.76],[e-.34,e,vuelo*.76,.37]]){
        if(fin<=ini)continue
        f.paño('solid',blanco,ini,fin,y-.15,y+.07,.034)
        const v=[p(ini,y-.15,d),p(ini,y+.08,d),p(fin,y+.08,D),p(fin,y-.15,D)]
        b.face('solid',v.map(P),blanco)
        b.face('solid',[p(ini,y+.08,.028),p(ini,y+.08,d),p(fin,y+.08,D),p(fin,y+.08,.028)].map(P),blanco)
        b.face('solid',[p(fin,y-.15,.028),p(fin,y-.15,D),p(ini,y-.15,d),p(ini,y-.15,.028)].map(P),blanco)
        b.face('glass',[p(ini,y+.085,d),p(ini,y+.74,d),p(fin,y+.74,D),p(fin,y+.085,D)].map(P),0x93a4a0)
      }
      if(calle&&k<12)for(const s of [l*.19,l*.55,l*.80]){
        b.box('cement',blanco,...P(p(s,y+.24,vuelo-.19)),1.20,.30,.38)
        for(const d of [-.36,0,.36])
          b.rod('solid',0x6a8054,P(p(s+d,y+.29,vuelo-.19)),P(p(s+d+.021,y+.52,vuelo-.19)),.208,.175,7)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],techo,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xb8bab2)
  }
  b.box('cement',blanco,...P([271.7,techo+.81,79.15]),13.6,1.62,12.72)
  for(const [a,e] of [[262.17,269.8],[275.96,284.72]]){
    b.box('cement',0xa9aaa0,(a+e)*.5,.40,94.32,e-a,.31,.61)
    b.box('solid',0x596f47,(a+e)*.5,.71,94.32,e-a-.073,.31,.49)
    for(let x=a+.26;x<e-.15;x+=.39)
      b.rod('solid',0x5e754c,[x,.72,94.32],[x+.031,.925,94.32],.23,.17,7)
  }
  for(const x of [270.17,275.86])
    b.rod('steel',0x484e4b,[x,.21,95.47],[x,.89,95.47],.057,.054,8)
}

function edificioClaraboyaTreceA92(b,[,,,ring],n,altura,T){
  const arcilla=0xb78a72,paso=3.00,techo=15.30
  const huella=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(huella))
  const cotas=ring.map(p=>altura(...p)),base=(Math.max(...cotas)+Math.min(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3)),z]
  for(let i=0;i<ring.length;i++){
    const f=plano({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},ring[i],ring[(i+sentido+ring.length)%ring.length]),l=f.L
    if(l<.07)continue
    f.paño('clay',arcilla,0,l,-.23,techo)
    f.resalte('cement',0xe6e5dc,.026,l-.026,techo-.12,techo+.122,.02,.32)
    if(l<2.55)continue
    const j=(i+sentido+ring.length)%ring.length
    const calle=ring[i][0]-ring[j][0]>4
    for(let k=0;k<5;k++){
      const y=.83+paso*k
      f.paño('solid',0x545d59,.16,l-.16,y-.06,y+1.63,.038)
      f.paño('glass',0x6d7b76,.19,l-.19,y,y+1.56,.054)
      f.resalte('clay',arcilla,.036,l-.036,y-.26,y-.08,.026,calle&&k?1.09:.142)
      if(calle&&k){
        f.resalte('clay',arcilla,.12,l-.13,y-.17,y+.36,.83,1.09)
        for(let a=.43;a<l-.32;a+=n===2?.45:.90){
          b.rod('solid',0x6d804a,P(f.p(a,y+.32,1.035)),P(f.p(a-.021,y+.05,1.14)),.16,.11,7)
          if(n===2)b.rod('solid',0x788c59,P(f.p(a+.022,y+.24,1.131)),P(f.p(a+.06,y-.12,1.16)),.063,.033,6)
        }
      }
      if(calle&&k>0){
        const a=.11,e=l-.11,d=.83
        f.resalte('clay',arcilla,a,e,y-.39,y-.06,.036,d)
        f.paño('solid',0x576062,a,e,y+.44,y+.478,d+.022)
        if(n===2)for(let x=a+.16;x<e-.09;x+=.28)
          f.paño('solid',0x626a62,x-.011,x+.011,y-.03,y+.47,d+.029)
        for(let x=a+.27;x<e-.19;x+=n===2?.49:.94)
          f.paño('solid',0x6c8157,x-.13,x+.16,y-.11,y+.091,d+.030)
      }
      if(calle&&k===0&&n===2)for(let h=y+.20;h<y+1.58;h+=.162)
        f.paño('solid',0x8a8e82,.21,l-.21,h,h+.024,.074)
      for(let s=.69;s<l-.20;s+=n===2?1.31:2.62)
        f.paño('steel',0xb1b5aa,s-.021,s+.021,y+.04,y+1.53,.065)
    }
    f.resalte('solid',0xe4e1d7,.02,l-.02,techo-.16,techo+.034,.027,calle?.76:.19)
  }
  for(const tri of T.ShapeUtils.triangulateShape(huella,[])){
    const v=tri.map(i=>P([ring[i][0],techo,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa6a295)
  }
  const arcos=Array.from({length:9},(_,j)=>{
    const a=Math.PI*(1-j/8)
    return [242.49+3.35*Math.cos(a),techo+.53+2.46*Math.sin(a)]
  })
  for(const [x,y] of [arcos[0],arcos.at(-1)])
    b.box('cement',0xa5a398,...P([x,(techo+y)*.5,82.175]),.24,y-techo,17.3)
  for(let j=1;j<arcos.length;j++){
    const [x,y]=arcos[j-1],[X,Y]=arcos[j]
    const v=[P([x,y,90.82]),P([X,Y,90.82]),P([X,Y,73.53]),P([x,y,73.53])]
    b.face('glass',v,0x758a90)
    b.face('glass',[...v].reverse(),0x758a90)
    for(const z of n===2?[73.52,76.99,80.45,83.91,87.37,90.86]:[73.52,90.86])
      b.rod('steel',0xa7b3ae,P([x,y+.03,z]),P([X,Y+.03,z]),.078,.078,7)
    b.rod('steel',0x6f7e79,P([x,y+.043,73.50]),P([x,y+.043,90.86]),.061,.061,6)
  }
  for(const x of [236.68,246.93]){
    b.rod('steel',0x555e58,[x,.20,94.21],[x,1.18,94.21],.029,.027,7)
    b.rod('solid',0xe1dfd3,[x,1.16,94.21],[x,1.42,94.21],.140,.085,10)
  }
  for(let k=0;k<3;k++)
    b.box('clay',arcilla,244.34,.26+.11*k,95.83-.26*k,2.44,.14,.31,.018)
}

function detalleAccesoTreceA92(b,n){
  for(const [x,z] of [[273.08,99.13],[271.62,96.94]]){
    b.box('solid',0x81837d,x,.207,z,.61,.025,.41)
    if(n===2)for(let d=-.21;d<.23;d+=.075)
      b.rod('steel',0x999d95,[x+d,.222,z-.161],[x+d,.222,z+.158],.016,.016,4)
  }
  for(let k=0;k<4;k++)
    b.box('cement',0xc6c3b7,274.83,.27+k*.12,94.61-k*.239,1.48,.143,.29,.015)
  for(const x of [273.99,275.58]){
    b.rod('steel',0x666e68,[x,.26,94.66],[x,1.11,94.66],.028,.024,7)
    b.rod('steel',0x666e68,[x,.65,93.84],[x,1.43,93.84],.028,.024,7)
    b.rod('steel',0x737d76,[x,1.11,94.66],[x,1.43,93.84],.021,.021,7)
  }
  const x=249.4,z=103.1
  b.rod('solid',0x777a71,[x,.011,z],[x,.027,z],.327,.327,17)
  b.rod('solid',0x555a55,[x,.027,z],[x,.035,z],.287,.287,17)
}

function plazaTreceA92P32(b,n){
  const poste=(x,z,h)=>b.rod('steel',0x747e76,[x,.16,z],[x,h,z],.028,.027,7)
  poste(231.4,96.8,2.47)
  b.box('solid',0x375c83,231.4,2.27,96.8,.292,.365,.031,.18)
  const entrada=[[241.7,.15,97.54],[245.68,.15,97.54],[245.68,.235,94.93],[241.7,.235,94.93]]
  b.face('clay',entrada,0xa17c67,[0,0,4.4,0,4.4,3.15,0,3.15])
  for(const [x,z] of [[278.12,95.61],[280.16,96.37]]){
    poste(x,z,2.27)
    b.rod('solid',0xa94e44,[x,2.07,z-.026],[x,2.07,z+.026],.162,.162,18)
    b.rod('solid',0xf0eee3,[x,2.07,z-.029],[x,2.07,z-.027],.129,.129,18)
    b.box('solid',0xa94e44,x,2.07,z-.031,.196,.025,.013,.5)
  }
  poste(282.91,99.31,2.36)
  b.box('solid',0xc6a84e,282.91,2.18,99.31,.276,.276,.037,.27)
  b.box('solid',0x3d4540,276.6,1.33,93.08,.52,.28,.037)
  for(let k=0;k<4;k++)
    b.box('clay',0xc5977b,255.3,.225+k*.115,134.64-k*.37,7.6,.13,.42)
  for(const x of [251.15,259.45,261.34])
    b.rod('steel',0x575c55,[x,.20,133.22],[x,.86,133.22],.059,.055,8)
  for(const x of [248.65,263.83]){
    b.box('cement',0xa69e91,x,.27,134.74,1.12,.30,.91)
    b.rod('solid',0x73654d,[x,.39,134.74],[x,1.39,134.74],.083,.044,8)
    for(let j=0;j<(n===2?7:5);j++){
      const a=j*2.39996,X=x+Math.cos(a)*.66,Z=134.74+Math.sin(a)*.66
      b.rod('solid',0x64774f,[x,1.42,134.74],[X,1.61,Z],.046,.013,5)
    }
  }
}

function pasarelaTreceA92(b,n,altura){
  const H=altura(228,70.8)
  const Y=(x,z,y)=>y+H-altura(x,z)
  for(const [y,m,c] of [[5.92,'cement',0xa5a39a],[8.22,'solid',0x878e88]])
    b.box(m,c,228,Y(228,70.8,y),70.8,16.35,.22,2.73)
  for(const [z,s] of [[69.48,-1],[72.12,1]]){
    const p=(x,y)=>[x,Y(x,z,y),z]
    const v=[p(219.83,6.05),p(236.17,6.05),p(236.17,8.09),p(219.83,8.09)]
    b.face('glass',s===1?v:[...v].reverse(),0x718984)
    for(let x=220.06;x<236.13;x+=n===2?1.46:2.92)
      b.rod('steel',0x7c827a,[x,Y(x,z,6.05),z+s*.018],[x,Y(x,z,8.10),z+s*.018],.038,.038,6)
  }
}

function residencialGranateCatorce92(b,[,,,ring],n,altura,T){
  const ladrillo=0x945a55,techo=14.98
  const plano2=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(plano2))
  const base=altura(211.73,90.20)
  const P=([x,y,z])=>[x,base+y-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const j=(i+giro+ring.length)%ring.length,A=ring[i],B=ring[j]
    const f=plano({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},A,B),l=f.L
    if(l<.08)continue
    const calle=A[0]-B[0]>4,peatonal=B[1]-A[1]>9
    f.paño('clay',ladrillo,0,l,calle?3.14:-.25,techo)
    if(l<2.05)continue
    if(calle){
      f.paño('clay',ladrillo,.042,l-.042,.08,.80,-.43)
      f.paño('solid',0x5f6057,.08,l-.08,.79,2.81,-.48)
      f.paño('glass',0x596966,.29,l-.29,.99,2.61,-.451)
      if(n===2)for(let y=1.03;y<2.54;y+=.155)
        f.paño('solid',0x84877f,.33,l-.33,y,y+.027,-.441)
      for(const a of [.09,l*.50,l-.32])f.resalte('clay',ladrillo,a,a+.23,.24,3.30,-.36,.097)
    }
    for(let k=calle?1:0;k<5;k++){
      const y=.79+k*2.91
      if(peatonal||calle)f.paño('clay',ladrillo,.13,l-.13,y-.37,y-.22,.088)
      const N=Math.max(1,Math.round(l/3.74)),w=l/N
      for(let j=0;j<N;j++){
        const a=j*w+.14,e=(j+1)*w-.12
        f.paño('solid',0xdedbd0,a,e,y,y+1.77,.042)
        f.paño('glass',0x647879,a+.065,e-.058,y+.064,y+1.70,.068)
        f.paño('solid',0xe1ded3,(a+e)*.5-.023,(a+e)*.5+.023,y,y+1.76,.084)
      }
    }
    f.resalte('solid',0xe1ded2,.021,l-.021,techo-.22,techo+.096,.019,calle?.37:.19)
    if(calle||peatonal){
      f.resalte('clay',ladrillo,.12,l-.12,techo,techo+.49,-.16,.12)
      f.paño('glass',0x819498,.19,l-.19,techo+.49,techo+.94,.092)
      f.paño('steel',0x797c72,.18,l-.18,techo+.93,techo+.96,.103)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(plano2,[])){
    const v=tri.map(i=>P([ring[i][0],techo,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x92918a)
  }

  // Casetón apartado de la pasarela en la crujía interior.
  const forma=[[207.0,66.8],[217.45,66.8],[217.45,77.45],[214.03,77.45],[214.03,81.73],[207.0,81.73]]
  const contorno=forma.map(p=>new T.Vector2(...p))
  const s=Math.sign(T.ShapeUtils.area(contorno))
  for(let i=0;i<forma.length;i++){
    const f=plano({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},forma[i],forma[(i+s+forma.length)%forma.length])
    f.paño('steel',0x696f67,0,f.L,techo,techo+.28)
    f.paño('glass',0x819490,.025,f.L-.025,techo+.28,techo+2.36)
    f.paño('cement',0xc3c0b3,0,f.L,techo+2.35,techo+2.53,.047)
    for(let q=.88;q<f.L-.11;q+=n===2?1.32:2.64)
      f.paño('steel',0x798178,q-.026,q+.026,techo+.28,techo+2.34,.041)
  }
  for(const tri of T.ShapeUtils.triangulateShape(contorno,[])){
    const v=tri.map(i=>P([forma[i][0],techo+2.53,forma[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa29e90)
  }
}

function cartelCatorce92(T,mats,clave){
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=512
  c.height=clave==='DeteccionCatorce92'?180:768
  const g=c.getContext('2d')
  g.fillStyle=clave==='DeteccionCatorce92'?'#f5f3e9':'#d16b59'
  g.fillRect(0,0,c.width,c.height)
  g.textAlign='center'
  if(clave==='DeteccionCatorce92'){
    g.strokeStyle='#333';g.lineWidth=9;g.strokeRect(12,12,488,156)
    g.fillStyle='#282a29';g.font='700 49px Arial, sans-serif'
    g.fillText('DETECCIÓN',256,77,460);g.fillText('ELECTRÓNICA',256,136,460)
  }else{
    g.fillStyle='#285962';g.fillRect(0,348,512,420)
    g.fillStyle='#f6e4b5';g.font='700 57px Georgia, serif'
    g.fillText('Paseo de la Olla',256,225,450)
    g.font='700 70px Arial, sans-serif';g.fillText('Jessi Uribe',256,450,440)
    g.font='600 54px Arial, sans-serif';g.fillText('20 de sept',256,597,414)
  }
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  mats[clave]=new T.MeshBasicMaterial({map})
  return clave
}

function pasoCatorce92(b,n,T,mats){
  const poste=(x,z,h)=>b.rod('steel',0x6f7774,[x,.18,z],[x,h,z],.035,.032,8)
  for(const [x,z] of [[221.82,95.42],[223.72,95.75],[226.87,95.76],[227.94,95.52]])
    b.rod('cement',0xa5a49a,[x,.19,z],[x,.79,z],.081,.068,8)
  poste(216.91,96.62,2.49)
  const det=cartelCatorce92(T,mats,'DeteccionCatorce92')
  if(det)b.face(det,[[217.34,2.13,96.66],[217.34,2.43,96.66],[216.48,2.43,96.66],[216.48,2.13,96.66]],
    0xffffff,[1,0,1,1,0,1,0,0])
  const z=96.50,a=235.63,e=240.61
  for(const x of [a,e]){
    poste(x,z-.79,2.53)
    b.rod('steel',0x626d6c,[x,2.42,z-.88],[x,2.64,z+.88],.047,.037,7)
  }
  for(let j=0;j<8;j++){
    const s=-.88+j*.22,S=s+.22,h=z=>2.44+.38*(1-(z-.07)**2)
    const v=[[a,h(s),z+s],[e,h(s),z+s],[e,h(S),z+S],[a,h(S),z+S]]
    b.face('glass',v,0x829697)
    b.face('glass',v.slice().reverse(),0x829697)
  }
  const ad=cartelCatorce92(T,mats,'PaseoOllaCatorce92')
  b.box('steel',0x636b68,e-.49,1.46,z-.76,.94,1.75,.112)
  if(ad)b.face(ad,[[e-.069,.64,z-.694],[e-.069,2.28,z-.694],[e-.91,2.28,z-.694],[e-.91,.64,z-.694]],
    0xffffff,[1,0,1,1,0,1,0,0])
  b.box('steel',0x737d74,a+1.59,.65,z-.39,2.18,.083,.39)
  for(const dx of [0,.49]){
    b.rod('steel',0x6a716b,[212.22+dx,.21,94.76],[212.22+dx,.93,94.76],.192,.190,12)
    b.rod('solid',0x686e69,[212.22+dx,.93,94.76],[212.22+dx,.969,94.76],.207,.207,12)
  }
}

function cruceSeñalesCatorce92(b,n){
  for(const [a,e] of [[207.6,218.22],[228.24,241.56]]){
    b.face('paint',[[a,.071,105.70],[a,.071,105.82],[e,.071,105.82],[e,.071,105.70]],0xc2a043)
  }
  for(let j=0;j<7;j++){
    const a=234.17+j*1.09,e=a+1.09
    const z=j%2?100.16:100.76,Z=j%2?100.76:100.16
    b.face('paint',[[a,.065,z],[a,.065,z+.10],[e,.065,Z+.10],[e,.065,Z]],0xdcd9c9)
  }
  b.face('grass',[[231.85,.243,95.23],[231.85,.243,96.52],[246.72,.243,96.52],[246.72,.243,95.23]],0x7a895e)
  const x=222.91,z=95.51,y=2.34
  b.rod('steel',0x777e75,[x,.20,z],[x,2.63,z],.028,.026,8)
  b.rod('solid',0xa44338,[x,y,z-.026],[x,y,z+.032],.231,.231,20)
  b.rod('solid',0xf2eee2,[x,y,z+.032],[x,y,z+.040],.193,.193,20)
  for(const dx of [-.082,.077])
    b.rod('solid',0x4c4b42,[x+dx,y-.055,z+.040],[x+dx,y-.055,z+.048],.040,.040,12)
  for(const [a,e] of [[[-.08,-.057],[-.014,.051]],[[-.014,.051],[.068,-.048]],[[-.05,.018],[.061,.018]],[[.044,.076],[.104,.071]]])
    b.rod('solid',0x373b32,[x+a[0],y+a[1],z+.053],[x+e[0],y+e[1],z+.053],.011,.011,6)
  b.rod('solid',0xa44338,[x-.129,y+.127,z+.061],[x+.129,y-.127,z+.061],.014,.014,8)
  const q=(s,h)=>[213.22+s,h,93.43]
  b.rod('solid',0x474b45,q(-.43,.21),q(-.38,.52),.21,.164,9)
  b.rod('solid',0x525550,q(.07,.19),q(.10,.44),.153,.107,9)
  if(n===2)for(const x of [206.73,208.41,211.19]){
    b.box('grass',0x6b7e54,x,.32,93.21,1.34,.19,.65)
    for(let j=0;j<8;j++){
      const t=j*2.4,u=Math.cos(t),v=Math.sin(t)
      b.rod('solid',0x677d54,[x,.41,93.21],[x+u*.49,.60,93.21+v*.41],.039,.014,6)
    }
  }
}

function torreJardinerasCatorce92(b,[id,,,ring],n,altura,T){
  const principal=id===384035609
  const arcilla=0xb19170,enchape=0xe1dbcb,paso=2.94,techo=11*paso+.22
  const pts=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(pts))
  const base=principal?altura(147.2,87.32):altura(182.3,87.45)
  const P=([x,y,z])=>[x,base+y-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length]
    const f=plano({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},A,B),l=f.L
    const calle=A[0]-B[0]>5,oeste=(B[1]-A[1])>5
    if(l<.08)continue
    const pórtico=calle&&l>6
    f.paño('clay',arcilla,0,l,pórtico?3.02:-.28,techo)
    if(l<3)continue
    if(pórtico){
      if(principal)f.paño('solid',0x51564f,.11,l-.11,.12,2.79,-1.74)
      f.paño('solid',0x66635a,.08,l-.08,.10,2.98,-1.67)
      if(principal)f.paño('glass',0x4e6060,l*.29,l*.69,.33,2.65,-1.60)
      else{
        f.paño('steel',0x737977,l*.23,l*.72,.32,2.57,-1.58)
        for(let y=.42;y<2.51;y+=n===2?.15:.30)
          f.paño('solid',0x505752,l*.23,l*.72,y,y+.035,-1.543)
      }
      f.resalte('cement',enchape,.033,l-.033,2.88,3.19,-1.72,.18)
      for(const x of [l*.11,l*.38,l*.63,l*.88]){
        const a=P(f.p(x,.14,-.14)),e=P(f.p(x,3.03,-.14))
        b.rod('cement',0xc7c4b8,a,e,.226,.225,14)
      }
      if(!principal){
        const m=P(f.p(l*.64,2.79,-.21))
        b.box('solid',0xc5c6bd,...m,.21,.094,.124)
      }
    }
    for(let k=pórtico?1:0;k<11;k++){
      const y=.79+k*paso
      const módulo=l/Math.max(1,Math.round(l/4.05))
      for(let j=0;j<l/módulo-.01;j++){
        const a=j*módulo+.24,e=(j+1)*módulo-.22
        f.paño('solid',0x555952,a-.042,e+.042,y-.061,y+1.95,.037)
        f.paño('glass',0x657a7c,a,e,y,y+1.86,.053)
        if(principal&&calle){
          f.paño('solid',enchape,a-.10,e+.10,y-.29,y-.059,.119)
          for(const u of [a-.10,e+.044])f.paño('solid',enchape,u,u+.055,y-.055,y+1.95,.102)
        }
        if(n===2)f.paño('steel',0x616965,(a+e)*.5-.026,(a+e)*.5+.026,y,y+1.86,.079)
      }
      if(k&&(calle||principal&&oeste)){
        const d=principal?1.56:k>8?.64:k>5?1.08:1.54
        const tramos=calle?[[l*.10,l*.458],[l*.548,l*.90]]:[[l*.22,l*.70]]
        for(const [a,e] of tramos){
          const fondo=d-.26
          f.resalte('cement',enchape,a,e,y-.38,y-.15,.012,d)
          const v=[f.p(a,y-.38,.012),f.p(e,y-.38,.012),f.p(e,y-.38,d),f.p(a,y-.38,d)]
          b.face('cement',v.reverse().map(P),0xb1aa9b)
          f.resalte('solid',0x7c8057,a+.10,e-.10,y-.15,y+.036,fondo,d+.018)
          f.paño('glass',0x8a9e9d,a+.085,e-.085,y-.07,y+.74,d+.055)
          f.paño('steel',0x606b64,a+.063,e-.063,y+.72,y+.77,d+.063)
          for(let s=a+.40;s<e-.12;s+=n===2?1.54:3.08){
            const largo=.31+.17*Math.sin(s+k)
            const x=f.p(s,y+.36,fondo+.061)
            const z=f.p(s+.08,y+.26,d+.085)
            const end=f.p(s+.035,y-largo,d+.103)
            b.rod('solid',0x687951,P(x),P(z),.041,.035,7)
            b.rod('solid',0x678353,P(z),P(end),.036,.022,7)
          }
        }
      }
      if(principal&&calle)f.paño('clay',arcilla,l*.461,l*.546,y-.73,y+2.15,.092)
      if(calle||oeste){
        const junturas=[[.038,Math.min(.57,l*.12)],[Math.max(l-.56,l*.87),l-.042]]
        for(const [a,e] of junturas){
          f.paño('cement',enchape,a,e,y-.69,y+1.91,.035)
          for(let h=y-.64;h<y+1.91;h+=n===2?.34:.68)
            f.paño('solid',0x9c9586,a,e,h,h+.024,.049)
        }
        f.paño('cement',enchape,.072,l-.072,y+1.97,y+2.20,.049)
        f.paño('solid',0x9c9586,.072,l-.072,y+2.075,y+2.097,.057)
      }
    }
    f.resalte('clay',arcilla,.034,l-.031,techo-.21,techo+.09,.019,.14)
  }
  for(const tri of T.ShapeUtils.triangulateShape(pts,[])){
    const v=tri.map(i=>P([ring[i][0],techo,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa09b89)
  }
  if(principal)b.box('clay',arcilla,...P([147.21,techo+.79,76.81]),3.80,1.55,3.05)
  else for(const x of [172.82,184.82]){
    b.box('clay',arcilla,...P([x,techo+.18,85.39]),3.35,.34,.62)
    b.box('solid',0x637454,...P([x,techo+.382,85.39]),3.15,.065,.50)
  }
}

function jardínPunto34Calle92(b,n){
  for(const [a,e] of [[174.58,180.41],[186.83,192.25]]){
    b.box('clay',0xb19170,(a+e)*.5,.51,93.26,e-a,.58,1.42)
    b.box('solid',0x6c7752,(a+e)*.5,.818,93.26,e-a-.16,.044,1.24)
    for(let x=a+.31;x<e-.21;x+=n===2?.53:.88)
      for(let j=0;j<(n===2?6:4);j++){
        const t=j*2.39996,d=.28*Math.cos(t),D=.38*Math.sin(t)
        const v=[[x-.055,.83,93.24],[x+d-.035,1.18,93.24+D],[x+d,1.48,93.24+D+.13],[x+d+.046,1.16,93.24+D]]
        b.face('solid',v,0x798851)
        b.face('solid',v.slice().reverse(),0x798851)
      }
  }
  const a=196.12,e=200.77,z=92.51
  b.box('steel',0x535954,(a+e)*.5,1.16,z,e-a,1.79,.195)
  for(let y=.33;y<1.98;y+=.134)
    b.box('solid',0x906c50,(a+e)*.5,y,z+.109,e-a-.15,.073,.052)
  const adoquín=[[195.10,.219,92.22],[195.18,.222,96.22],[201.04,.222,96.44],[201.26,.219,92.22]]
  b.face('paving',adoquín,0xb6ada0,[0,0,0,2.9,3.8,2.9,3.8,0])
  const muro=plano(b,[209.24,92.64],[200.81,92.48])
  muro.resalte('clay',0x945a55,.025,muro.L-.025,.20,.80,-.181,.13)
  muro.resalte('cement',0xa5a293,.025,muro.L-.025,.78,.86,-.202,.144)
  for(const y of [.89,1.38])
    muro.paño('steel',0x626862,.11,muro.L-.14,y,y+.049,.091)
  for(let x=.19;x<muro.L-.14;x+=n===2?.192:.37)
    muro.paño('steel',0x646962,x,x+.032,.853,1.43,.106)
  for(const x of [195.93,200.88])
    b.box('clay',0x945a55,x,.92,z,.34,1.53,.34)
  b.rod('steel',0x585f59,[201.43,.21,93.73],[201.43,.89,93.73],.157,.150,10)
  b.rod('solid',0x444944,[201.43,.89,93.73],[201.43,.947,93.73],.172,.172,10)
  b.box('solid',0x525850,189.67,.953,93.24,.217,.33,.18)
  b.box('solid',0xb7b39a,189.67,1.054,93.143,.168,.066,.018)

}

function antejardinYCiclorrutaPunto35Calle92(b,n,T,mats){
  const ladrillo=0xb19170
  for(const [a,e] of [[135.81,142.67],[152.88,158.91]]){
    b.box('clay',ladrillo,(a+e)*.5,.47,92.18,e-a,.52,1.20)
    b.box('solid',0x6e7751,(a+e)*.5,.747,92.18,e-a-.15,.052,1.01)
    for(let x=a+.21;x<e-.12;x+=n===2?.47:.80){
      b.rod('solid',0x768a55,[x,.69,92.17],[x+.034,1.01,92.22],.218,.153,7)
      if(n===2&&Math.floor(x)%3===0)for(const a of [-.23,0,.23])
        b.rod('solid',0x788b5e,[x,.83,92.12],[x+a,1.19,92.14+Math.abs(a)],.085,.052,6)
    }
  }
  b.box('solid',0x555d55,157.78,.97,91.93,.37,.28,.24)
  b.box('solid',0x607551,153.94,1.09,91.99,.92,.76,.74)
  b.rod('cement',0x9b9b92,[152.08,.229,95.55],[152.08,.245,95.55],.334,.334,18)
  b.rod('steel',0x666c66,[152.08,.245,95.55],[152.08,.255,95.55],.284,.284,18)
  b.rod('cement',0xaaa99d,[145.83,.21,96.26],[146.13,6.41,96.14],.097,.059,9)
  b.rod('steel',0x6d7570,[146.13,6.41,96.14],[146.17,6.51,97.21],.042,.031,8)
  b.box('solid',0xb9bbb2,146.17,6.499,97.20,.29,.11,.38)
  const x=147.37,z=110.86
  b.rod('steel',0x747c75,[x,.19,z],[x,2.38,z],.032,.027,8)
  b.box('solid',0x325d86,x,2.15,z,.52,.52,.036)
  const clave='BicicletaPunto35Calle92'
  if(!mats||typeof document==='undefined')return
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=384
    c.height=384
    const g=c.getContext('2d')
    g.fillStyle='#325d86';g.fillRect(0,0,384,384)
    g.strokeStyle='#f7f7ef';g.lineWidth=15
    for(const x of [107,274]){g.beginPath();g.arc(x,235,53,0,Math.PI*2);g.stroke()}
    g.beginPath()
    g.moveTo(107,235);g.lineTo(159,156);g.lineTo(211,235);g.lineTo(107,235)
    g.moveTo(211,235);g.lineTo(243,147);g.lineTo(274,235)
    g.moveTo(159,156);g.lineTo(243,147);g.lineTo(235,124);g.lineTo(267,124)
    g.moveTo(159,156);g.lineTo(145,138);g.lineTo(173,138);g.stroke()
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4;mats[clave]=new T.MeshBasicMaterial({map})
  }
  const v=[[x-.253,1.897,z-.022],[x-.253,2.403,z-.022],[x+.253,2.403,z-.022],[x+.253,1.897,z-.022]]
  b.face(clave,v,0xffffff,[1,0,1,1,0,1,0,0])
}

function bloquesBlancoYSalmonP35Calle92(b,[id,pisos,,ring],n,altura,T){
  const blanco=id===5069443,techo=pisos*3.12+.18,tono=blanco?0xf3f1e9:0xb5806c
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.2)),z]
  const m='solid'
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+signo+ring.length)%ring.length]
    const f=plano({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},A,B),l=f.L
    if(l<.09)continue
    f.paño(m,tono,0,l,-.31,techo)
    if(l<2.9)continue
    const calle=blanco?A[0]-B[0]>8:B[0]-A[0]>9
    if(!blanco&&B[1]-A[1]>10){
      f.paño('solid',0xc5c7c1,.028,l-.028,.41,techo-.14,.095)
      for(let k=1;k<pisos;k++){
        const y=.67+k*3.12
        const N=Math.max(1,Math.round(l/3.48)),w=l/N
        for(let j=0;j<N;j++){
          const a=j*w+.31,e=(j+1)*w-.28
          f.paño('steel',0x5e8194,a-.066,e+.064,y-.061,y+1.88,.113)
          f.paño('glass',0x657d83,a,e,y,y+1.81,.142)
        }
      }
      continue
    }
    if(blanco){
      f.paño('solid',0x777950,.021,l-.021,-.15,2.74,.048)
      if(!calle){
        f.resalte('solid',0x555a48,.022,l-.028,techo-.21,techo+.086,.016,.31)
        continue
      }
    }
    const N=Math.max(1,Math.round(l/3.02)),w=l/N
    for(let k=0;k<pisos;k++){
      const y=.72+k*3.12
      if(blanco&&k){
        f.paño('solid',0x535a55,.28,l-.28,y-.04,y+1.76,.061)
        f.paño('glass',0x586d71,.35,l-.35,y+.05,y+1.70,.092)
        for(let a=.74;a<l-.36;a+=n===2?1.23:2.46)
          f.paño('steel',0x606663,a-.020,a+.020,y+.06,y+1.69,.113)
      }else for(let j=0;j<N;j++){
        const a=j*w+.31,e=(j+1)*w-.25
        f.paño('solid',0x515857,a-.048,e+.048,y-.053,y+1.92,.05)
        f.paño('glass',0x697b7c,a,e,y,y+1.85,.08)
        if(!blanco){
          const tono=j%4<2?0xe1ddd3:j%4===2?0xa6766b:0x929893
          f.paño('solid',tono,j*w+.015,a-.033,y-.28,y+2.12,.067)
          f.paño('solid',tono,a-.052,e+.048,y-.37,y-.095,.078)
        }
        if(n===2)f.paño('steel',0x767f7d,(a+e)*.5-.024,(a+e)*.5+.024,y,y+1.85,.102)
      }
      if(blanco&&k>0){
        const vuelo=k===3?.84:1.04
        f.resalte('solid',tono,l*.11,l*.89,y-.33,y-.11,.015,vuelo)
        f.resalte('solid',0xe6e4d9,l*.11,l*.89,y-.125,y+.19,vuelo-.19,vuelo+.016)
        f.paño('steel',0x454c47,l*.12,l*.88,y+.48,y+.525,vuelo+.035)
        for(let a=l*.13;a<l*.87;a+=n===2?.25:.48)
          f.paño('steel',0x454c47,a-.014,a+.014,y+.18,y+.51,vuelo+.036)
        f.paño('solid',0x5b6048,l*.11,l*.89,y+.49,y+.56,vuelo+.024)
      }else if(!blanco){
        if(calle&&k){
          const lamas=[0xd3d2c8,0x898d89,0xae7968,0xc3c5bd]
          f.paño('solid',lamas[k%lamas.length],.034,l-.036,y-.41,y-.094,.086)
        }else f.paño('clay',tono,.03,l-.03,y-.33,y-.08,.069)
      }
    }
    f.resalte(blanco?'solid':m,blanco?0x555a48:tono,.02,l-.02,techo-.15,techo+.07,.01,blanco?.34:.116)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],techo,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x9b9a8b)
  }
  if(blanco){
    for(const x of [108.97,112.55,116.14]){
      b.box('cement',0xc3c0ac,...P([x,techo+.19,88.94]),2.65,.39,.71)
      for(const a of [-.79,-.26,.28,.83])
        b.rod('solid',0x768253,P([x+a,techo+.39,88.95]),P([x+a+.027,techo+.68,88.95]),.141,.095,8)
    }
  }

}

function esquinaQuince92(b,n,T,mats){
  const y=.228,Z=93.96
  b.box('cement',0xd5d2c4,113.05,.375,Z,9.23,.37,.94,-.02)
  b.box('solid',0x748150,113.05,.58,Z,9.06,.075,.77,-.02)
  for(let x=108.7;x<117.51;x+=n===2?.29:.51){
    b.rod('solid',0x849157,[x,.61,Z],[x+.056,.92,Z+.03],.136,.091,8)
    b.rod('steel',0x464d43,[x,.57,Z+.51],[x,.96,Z+.51],.019,.017,6)
  }
  for(const h of [.66,.94])
    b.rod('steel',0x4f554b,[108.43,h,Z+.50],[117.67,h,Z+.50],.021,.019,7)
  const entrada=[[117.93,.16,92.02],[118.01,.22,97.62],[121.56,.22,97.77],[121.47,.16,92.02]]
  b.face('paving',entrada,0x9f9f95,[0,0,0,4,2.3,4,2.3,0])
  for(let x=118.16;x<121.35;x+=.46)
    b.box('steel',0x60675f,x,.230,95.91,.26,.026,.21,.02)
  for(const x of [118.07,121.48])
    for(let j=0;j<5;j++)b.box('solid',j%2?0x343a32:0xc5aa54,x,.221,92.49+j*.23,.13,.033,.20)
  const hidranteX=117.42,hidranteZ=96.55
  b.rod('solid',0xa7443a,[hidranteX,y,hidranteZ],[hidranteX,.85,hidranteZ],.105,.084,12)
  b.rod('solid',0xae4d42,[hidranteX,.84,hidranteZ],[hidranteX,.96,hidranteZ],.115,.052,12)
  for(const dx of [-.145,.145])
    b.rod('solid',0x9f4035,[hidranteX,.69,hidranteZ],[hidranteX+dx,.69,hidranteZ],.061,.055,10)
  const x=109.34,z=96.58
  b.rod('steel',0x737a73,[x,.211,z],[x,2.61,z],.031,.025,8)
  const centro=2.35
  b.rod('solid',0xa64b42,[x-.025,centro,z],[x+.028,centro,z],.232,.232,22)
  b.rod('solid',0xefece3,[x+.028,centro,z],[x+.032,centro,z],.194,.194,22)
  if(mats&&typeof document!=='undefined'){
    const clave='Velocidad30CarreraQuince92'
    if(!mats[clave]){
      const c=document.createElement('canvas');c.width=256;c.height=256
      const g=c.getContext('2d')
      g.fillStyle='#242724';g.textAlign='center';g.textBaseline='middle';g.font='700 143px Arial'
      g.fillText('30',128,131,213)
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
      mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.43})
    }
    b.face(clave,[[x+.035,centro-.18,z-.18],[x+.035,centro+.18,z-.18],
      [x+.035,centro+.18,z+.18],[x+.035,centro-.18,z+.18]],0xffffff,[0,0,0,1,1,1,1,0])
  }
  for(const S of [107.12,107.58]){
    b.rod('steel',0x747c76,[S,.42,95.87],[S,.86,95.87],.192,.184,14)
    b.rod('solid',0x626a63,[S,.85,95.87],[S,.91,95.87],.203,.192,14)
  }
  b.rod('steel',0x69736c,[107.34,.21,95.87],[107.34,.56,95.87],.032,.030,8)
}

function plazoletaQuince92(b,n,T,mats){
  const paño=[[106.22,.163,113.56],[106.22,.163,116.95],[120.9,.163,117.50],[120.9,.163,113.92]]
  b.face('cement',paño,0xbdbdb2,[0,0,0,1.35,5.17,1.35,5.17,0])
  for(const x of [109.12,116.08]){
    b.box('cement',0x9e9b90,x,.39,114.96,1.62,.14,.43)
    for(const a of [-.55,.55])b.box('cement',0xa29e91,x+a,.26,114.96,.22,.25,.37)
  }
  b.box('cement',0x9b9d91,112.41,.65,115.59,.79,.095,.71)
  b.box('solid',0x6d7367,112.41,.407,115.59,.24,.39,.26)
  const x=106.76,z=115.84
  b.box('solid',0x836f5a,x,.44,z,1.13,.55,.63)
  b.rod('steel',0x646863,[x,.19,z],[x,2.22,z],.034,.030,7)
  for(let j=0;j<12;j++){
    const a=j*Math.PI/6,e=(j+1)*Math.PI/6
    const p=t=>[x+1.13*Math.cos(t),1.88,z+1.13*Math.sin(t)]
    const cara=[[x,2.22,z],p(a),p(e)]
    b.face('solid',cara,0xae544c)
    b.face('solid',cara.slice().reverse(),0xae544c)
  }
  const q=(x,z)=>[x,.209,z]
  b.face('paint',[q(108.53,103.82),q(105.84,103.85),q(105.84,104.04),q(108.53,104.01)],0xd8d5c7)
  b.face('paint',[q(105.88,103.60),q(104.91,103.91),q(105.88,104.29)],0xd8d5c7)
  if(!mats||typeof document==='undefined')return
  const clave='EstenCalle92Quince'
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=512;c.height=256
    const g=c.getContext('2d')
    g.fillStyle='#ece7d7';g.font='800 147px Arial';g.textAlign='center';g.textBaseline='middle'
    g.fillText('CL 92',256,126,465)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.43})
  }
  b.face(clave,[q(114.34,100.8),q(114.34,102.19),q(117.53,102.22),q(117.53,100.83)],0xffffff,[0,0,0,1,1,1,1,0])
}

function plazoletaQuinceNoventaYDos(b,n,altura,T,mats){
  const nivel=altura(77.41,89.28)
  const P=(x,y,z)=>[x,y+nivel-altura(x,z),z]
  const esquina=[[74.37,89.00],[80.86,82.64],[84.12,85.61],[78.18,91.97]]
  const losa=esquina.map(([x,z])=>P(x,.393,z))
  b.face('paving',[...losa].reverse(),0xb5b4aa,[0,0,3,0,3,1.5,0,1.5])
  for(let i=0;i<esquina.length;i++){
    const [x,z]=esquina[i],[X,Z]=esquina[(i+1)%esquina.length]
    b.face('cement',[P(x,.18,z),P(x,.393,z),P(X,.393,Z),P(X,.18,Z)],0x999b91)
  }
  const f=plano({face(m,v,c,uv){b.face(m,v.map(([x,y,z])=>P(x,y,z)),c,uv)}},[79.1,83.75],[73.49,89.31])
  f.resalte('solid',0x606867,.028,f.L-.033,5.42,5.82,.08,.53)
  for(const q of [.16,f.L-.46]){
    f.resalte('solid',0x69716f,q,q+.30,5.83,8.56,.096,.239)
    for(const h of [6.31,7.16,8.01])f.paño('solid',0x808783,q,q+.30,h,h+.018,.256)
  }
  const a=.87,e=f.L-.83
  f.paño('glass',0x4e7583,a,e,5.90,7.80,.59)
  f.resalte('solid',0x647375,a-.06,e+.06,7.79,7.94,.10,.63)
  for(let u=a+.46;u<e-.14;u+=n===2?1.12:2.24)
    f.paño('steel',0x626e6e,u-.028,u+.028,5.91,7.78,.611)
  const tactil=[[79.64,87.81],[78.95,88.51],[76.67,90.78],[77.41,90.81]].map(([x,z])=>P(x,.416,z))
  b.face('paving',tactil,0xbba766,[0,0,0,1,4,1,4,0])
  const x=83.26,z=92.36
  b.rod('solid',0xa3453a,[x,.215,z],[x,.82,z],.103,.081,12)
  b.rod('solid',0xa94c42,[x,.818,z],[x,.928,z],.102,.052,12)
  for(const d of [-.14,.14])b.rod('solid',0xaa483d,[x,.66,z],[x+d,.66,z],.052,.047,10)
  if(!mats||typeof document==='undefined')return
  const clave='IngresoQuinceNoventaYDos'
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=512;c.height=256
    const g=c.getContext('2d')
    g.font='700 172px Arial';g.textAlign='center';g.textBaseline='middle'
    g.fillStyle='#756f63';g.fillText('15-92',256,131,468)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.43})
  }
  const texto=[[78.67,89.36],[79.49,90.15],[81.86,87.89],[81.04,87.10]].map(([x,z])=>P(x,.447,z))
  b.face(clave,texto,0xffffff,[0,0,0,1,1,1,1,0])
}

function vendedoresCarreraQuince92(b,n){
  const puesto=(x,z,c)=>{
    b.rod('steel',0x747a73,[x,.21,z],[x,2.19,z],.023,.022,7)
    const P=t=>[x+1.06*Math.cos(t),1.98,z+1.06*Math.sin(t)]
    for(let k=0;k<8;k++){
      const A=P(k*Math.PI/4),B=P((k+1)*Math.PI/4),v=[[x,2.32,z],B,A]
      b.face('solid',v,c[k%2]);b.face('solid',[...v].reverse(),c[k%2])
    }
    b.box('steel',0x7c8077,x+.34,.84,z+.12,.67,.72,.44,.03)
    b.box('cement',0xc5c2ad,x+.34,1.21,z+.12,.76,.056,.53,.03)
  }
  puesto(88.23,126.75,[0xa2514c,0xac5b52])
  puesto(100.46,132.47,[0x617853,0x6b825a])
  const x=85.83,z=126.21
  b.rod('cement',0x92978e,[x,.212,z],[x,.225,z],.33,.33,16)
  b.rod('solid',0x6c7369,[x,.225,z],[x,.236,z],.276,.276,16)
  b.box('cement',0xa4a59b,83.96,.223,125.96,.597,.037,.56)
  for(const [a,e] of [[54.28,61.76],[62.06,69.52],[69.80,76.41],[76.67,82.13]]){
    for(const x of [a,(a+e)*.5,e])
      b.rod('steel',0x737a75,[x,.21,134.41],[x,2.15,134.41],.034,.034,7)
    for(const [y,h,c,z] of [[.32,2.07,0xd6d7cc,134.412],[.46,.71,0x6686a2,134.384],[1.75,1.88,0x6686a2,134.386]]){
      const v=[[a,y,z],[a,h,z],[e,h,z],[e,y,z]]
      b.face('solid',v,c);b.face('solid',v.slice().reverse(),c)
    }
  }
  const P=(x,d,y=.195)=>[x,y,112.93-.003*(x-76.4)+d]
  for(const [a,e] of [[60.06,74.43],[86.27,93.76]]){
    b.face('paint',[P(a,-.79),P(a,.79),P(e,.79),P(e,-.79)],0x739164)
    for(const z of [-.75,.75])
      b.face('paint',[P(a,z-.023,.201),P(a,z+.024,.201),P(e,z+.024,.201),P(e,z-.023,.201)],0xe2e0d1)
  }
}

function pabellónP38Calle92(b,n,altura,T,mats){
  const base=altura(35.28,137.1)
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3)),z]
  for(const [x,radio,z,Z,claro] of [[41.77,9.98,136.3,167.4,false],[23.18,7.85,137.05,164.2,true]]){
    const piso=.66,alto=claro?4.48:5.39
    const Q=(t,d)=>P(x+radio*Math.cos(t),piso+alto*Math.sin(t),d)
    const color=claro?0xdddfd6:0x292e2f
    for(let i=0;i<18;i++){
      const a=i*Math.PI/18,e=(i+1)*Math.PI/18
      const v=[Q(a,z),Q(e,z),Q(e,Z),Q(a,Z)]
      b.face('solid',v,color)
      b.face('solid',[...v].reverse(),color)
      for(const d of n===2?[z,z+5.13,z+10.26,z+15.39,z+20.52,Z]:[z,z+10.26,z+20.52,Z])
        b.rod('steel',claro?0xb1b8b5:0xd2d5ca,Q(a,d),Q(e,d),.042,.042,7)
      b.face(claro?'solid':'glass',[P(x,.67,z),Q(e,z),Q(a,z)],claro?0xc2c8c1:0x59696b)
      if(!claro&&a>.27&&e<2.90){
          const v=[Q(a,z-.042),Q(e,z-.042)]
          const y=3.61,A=P(x+radio*Math.cos(a),y,z-.042),B=P(x+radio*Math.cos(e),y,z-.042)
          if(v[0][1]>A[1]+.08&&v[1][1]>B[1]+.08)b.face('solid',[B,v[1],v[0],A],0x292e2f)
      }
      b.face('solid',[P(x,.67,Z),Q(a,Z),Q(e,Z)],color)
    }
    b.box('steel',0xd0d2cb,...P(x,.43,z-.058),radio*2,.67,.164)
    for(let s=x-radio+.85;s<x+radio-.51;s+=n===2?1.31:2.62){
      const arriba=piso+alto*Math.sqrt(1-((s-x)/radio)**2)
      b.rod('steel',claro?0xa9afaa:0x404a4b,P(s,.69,z-.026),P(s,arriba,z-.026),.031,.031,7)
    }
  }
  const tienda=[[19.27,2.61,135.71],[26.87,2.61,135.71],[26.87,2.61,143.32],[19.27,2.61,143.32]]
  for(const x of [19.27,26.87])for(const z of [135.71,143.32])
    b.rod('steel',0x797f75,P(x,.23,z),P(x,2.61,z),.039,.039,7)
  b.box('solid',0x262a2b,...P(23.07,.34,139.51),7.69,.34,7.72)
  const [A,B,C,D]=tienda.map(v=>P(...v)),E=P(23.07,3.81,135.71),F=P(23.07,3.81,143.32)
  b.face('solid',[A,D,F,E],0xebece4);b.face('solid',[E,F,C,B],0xebece4)
  b.face('solid',[B,E,A],0xe2e4db)
  b.face('solid',[D,F,C],0xd8ddd4)
  b.box('steel',0xd8dbd1,...P(32.26,.50,135.45),6.06,.81,.10)
  b.box('solid',0x292e2b,...P(51.52,.61,136.06),3.02,1.05,.12)
  for(const [a,y,e,h] of [[.00,.60,.32,.99],[.32,.99,.59,.71],[.65,.79,.96,.54],[.96,.54,1.29,.99]])
    b.rod('solid',0xd8d8cf,P(50.39+a,y,135.99),P(50.39+e,h,135.99),.028,.025,6)
  b.rod('solid',0xe1e0d4,P(31.92,.20,134.50),P(31.92,3.74,134.50),.031,.024,8)
  for(const [x,z,h] of [[44.69,131.38,3.68],[34.08,132.29,2.10]]){
    b.rod('solid',0x776b54,P(x,.23,z),P(x+.04,h,z),.065,.021,8)
    for(const a of [-1,1])for(const k of [.58,.76,.90])
      b.rod('solid',0x75845b,P(x,k*h,z),P(x+a*.41,(k+.10)*h,z+.19*a),.060,.017,6)
  }
  for(let x=26.10;x<56.49;x+=4.85){
    const z=127.90+.013*(x-42)
    b.face('paint',[[x,.113,z],[x,.113,z+.095],[x+1.86,.113,z+.095],[x+1.86,.113,z]],0xc4aa63)
  }
  if(mats&&typeof document!=='undefined'&&typeof Path2D==='function'){
    const clave='GatoradePabellon38'
    if(!mats[clave]){
      const c=document.createElement('canvas');c.width=1024;c.height=1126
      const g=c.getContext('2d')
      g.scale(3.2,3.2)
      g.translate(22,-17)
      // Siluetas del símbolo G y su relámpago. El pabellón usa la versión blanca.
      g.fillStyle='#f3f2e9'
      g.fill(new Path2D('M 222.36914,40.548828 V 55.197266 C 203.67902,48.018815 183.13865,44.458984 160.3418,44.458984 67.136862,44.458984 0,109.38712 0,200.37695 c 0,88.34211 64.492927,149.73828 157.25,149.73828 43.72838,0 83.04019,-11.92903 117.05078,-35.33398 l -0.0137,-135.60156 h -72.625 L 147.832,234.39062 h 50.04688 v 42.4043 c -11.47758,4.85806 -18.99061,6.62305 -30.91211,6.62305 -19.35182,0 -36.84802,-6.1248 -50.51172,-16.77735 L 84.396484,298.61328 102.20117,252.71484 C 91.446437,237.92206 84.369141,216.94022 84.369141,195.51953 c 0,-46.82079 31.800079,-81.27539 75.529299,-81.27539 10.88875,0 20.84945,1.55175 30.5664,5.21875 l 62.01954,-20.171874 -21.8418,27.363284 33.24023,-11.92774 -21.63476,22.17969 -2.70117,2.79492 h 29.56835 V 40.548828 Z'))
      g.fillStyle='#e87233'
      g.fill(new Path2D('M 237.20117,109.91797 -88.17187,29.25391 -34.75196,52.88281 21.21094,-8.13477 c 0,0 -32.2006,81.15658 -36.958983,93.14258 L 243.13477,128.07227 213.54102,138.41602 Z'))
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
      mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.44})
    }
    const v=[P(40.29,2.52,136.24),P(40.29,5.46,136.24),P(43.25,5.46,136.24),P(43.25,2.52,136.24)]
    b.face('solid',v.map(([x,y,z])=>[x,y,z+.014]),0x292e2f)
    b.face(clave,v,0xffffff,[1,0,1,1,0,1,0,0])
  }
}

function petatilloP38Calle92(T,mats){
  const clave='PetatilloPlazaP38Calle92'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=256;c.height=256
    const g=c.getContext('2d'),tonos=['#ac7b66','#a3725f','#b18471','#9f6f5b']
    g.fillStyle='#9c8577';g.fillRect(0,0,256,256)
    for(let row=0;row<4;row++)for(let col=0;col<4;col++)
      for(let i=0;i<3;i++){
        g.fillStyle=tonos[(row+col*3+i)%tonos.length]
        if((row+col)%2===0)g.fillRect(col*64+1,row*64+1+i*21,62,19)
        else g.fillRect(col*64+1+i*21,row*64+1,19,62)
      }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    map.wrapS=T.RepeatWrapping;map.wrapT=T.RepeatWrapping
    mats[clave]=new T.MeshStandardMaterial({map,roughness:.93})
  }
  return clave
}

function plazaVidrioP38Calle92(b,n,altura,T,mats){
  const petatillo=petatilloP38Calle92(T,mats)
  const base=altura(45.72,91.58)
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.1)),z]
  for(const [a,e] of [[31.22,43.4],[43.4,51.6],[51.6,60.12]]){
    const v=[[a,.307,92.12],[a,.307,97.52],[e,.307,97.52],[e,.307,92.12]]
    b.face(petatillo??'paving',v,petatillo?0xffffff:0xae7c68,[a/1.54,0,a/1.54,3.51,e/1.54,3.51,e/1.54,0])
    const onda=x=>95.50+.25*Math.sin((x-31.2)*.49)
    for(let x=a;x<e-.07;x+=.64){
      const X=Math.min(e,x+.64),z=onda(x),Z=onda(X)
      b.face('cement',[[x,.316,z],[x,.316,z+.29],[X,.316,Z+.29],[X,.316,Z]],0xb8b7aa)
    }
    b.face('grass',[[a,.312,97.13],[a,.312,97.48],[e,.312,97.48],[e,.312,97.13]],0x63784f)
  }
  for(const x of [40.96,54.64]){
    b.rod('steel',0x686f65,[x,.311,96.73],[x,.329,96.73],.251,.251,15)
    b.rod('solid',0x82877b,[x,.331,96.73],[x,.338,96.73],.194,.194,15)
  }
  b.box('cement',0xc3beb2,...P(45.83,18.37,91.26),30.98,.28,.35)
  for(let x=30.82;x<60.85;x+=n===2?1.18:2.36)
    b.box('cement',0xc4c1b5,...P(x,18.42,91.22),.24,.30,2.28)
  for(const [a,e] of [[46.71,48.22],[49.32,50.47],[54.85,56.01],[57.59,58.78]]){
    const v=[P(e,.51,91.70),P(e,2.67,91.70),P(a,2.67,91.70),P(a,.51,91.70)]
    b.face('solid',v,0xd6d9d0)
    const x=(a+e)*.5
    b.rod('steel',0x707a73,P(x,.56,91.72),P(x,2.63,91.72),.032,.032,7)
  }
  b.box('steel',0x383e3a,...P(52.1,2.99,92.19),2.46,.19,1.23)
}

function nombresOficinasP39Calle92(T,mats,clave){
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas'),tinkko=clave==='TinkkoLaresP39Calle92'
  c.width=1024;c.height=240
  const g=c.getContext('2d')
  g.fillStyle='#f1eee7';g.textAlign='center';g.textBaseline='middle'
  g.font=tinkko?'850 154px Arial, sans-serif':'650 120px Arial, sans-serif'
  g.fillText(tinkko?'TINKKO':'CENTRO CHICO',tinkko?602:512,tinkko?146:134,tinkko?743:932)
  if(tinkko){
    g.fillStyle='#d47a3f'
    g.beginPath();g.arc(181,120,72,Math.PI,2*Math.PI);g.lineTo(109,120);g.fill()
    g.strokeStyle='#303836';g.lineWidth=9
    for(const y of [65,85,105]){
      const w=Math.sqrt(72**2-(120-y)**2)
      g.beginPath();g.moveTo(181-w,y);g.lineTo(181+w,y);g.stroke()
    }
  }
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.42})
  return clave
}

function oficinasPunto39Calle92(b,[id,,,ring],n,altura,T,mats){
  const tinkko=id===1592329218,pisos=tinkko?8:6,paso=tinkko?3.03:3.02,techo=pisos*paso+.27
  const claro=tinkko?0x666765:0xb4a184
  const puntos=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(puntos))
  const base=altura(...ring[0]),P=([x,y,z])=>[x,y+base-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length],l=Math.hypot(B[0]-A[0],B[1]-A[1])
    if(l<.08)continue
    const f=plano({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},A,B),p=f.p
    const calle=A[0]-B[0]>5,alturaZócalo=tinkko?3.14:4.22
    f.paño('solid',claro,0,l,calle?alturaZócalo:-.27,techo)
    if(l<2.13)continue
    if(calle){
      f.paño('solid',0x404646,.07,l-.06,.21,alturaZócalo,-.76)
      f.paño('glass',tinkko?0x526669:0x425858,.19,l-.20,.29,alturaZócalo,-.65)
      if(tinkko){
        f.paño('solid',0x414747,.29,l*.44,.27,2.53,-.53)
        f.paño('solid',0x405e86,.30,l*.44,2.59,2.83,-.49)
        f.resalte('steel',0xaaa9a1,.32,l*.43,1.15,1.24,-.43,.071)
        for(let a=.40;a<l*.43;a+=n===2?.14:.29)f.paño('steel',0x666c68,a,a+.024,.33,2.50,-.493)
      }else{
        f.resalte('solid',0x514039,.11,l-.10,4.08,4.82,-.57,.88)
        for(const a of [.14,l*.45,l-.68])f.resalte('solid',0xa3674c,a,a+.37,.25,4.13,-.61,.155)
        for(let a=1.66;a<l-.37;a+=1.66)
          f.paño('steel',0x394443,a-.024,a+.024,.31,4.07,-.613)
        f.paño('steel',0x394443,.19,l-.19,2.65,2.69,-.613)
        const patio=petatilloP38Calle92(T,mats)
        b.face(patio??'paving',[P(p(.12,.267,4.76)),P(p(.12,.267,.27)),P(p(l-.12,.267,.27)),P(p(l-.12,.267,4.76))],
          patio?0xffffff:0xae7c68,[0,0,0,3,l/1.54,3,l/1.54,0])
        for(const d of [2.91,3.40])
          b.face('cement',[P(p(.12,.278,d+.18)),P(p(.12,.278,d)),P(p(l-.12,.278,d)),P(p(l-.12,.278,d+.18))],0xb19466)
        for(const a of [l*.17,l*.78]){
          const Q=(y)=>P(p(a,y,4.1))
          b.rod('cement',0xa9a59a,Q(.27),Q(.37),.23,.29,12)
          b.rod('cement',0xa9a59a,Q(.37),Q(.51),.29,.06,12)
        }
        const mat=nombresOficinasP39Calle92(T,mats,'CentroChicoP39Calle92')
        if(mat)b.face(mat,[P(p(l*.19,4.16,.899)),P(p(l*.19,4.72,.899)),P(p(l*.81,4.72,.899)),P(p(l*.81,4.16,.899))],
          0xffffff,[1,0,1,1,0,1,0,0])
      }
    }
    for(let k=calle?(tinkko?1:2):0;k<pisos;k++){
      const y=.47+k*paso,oscuro=!tinkko&&k===pisos-1,fin=tinkko&&calle?l*.83:l-.10
      f.paño('solid',oscuro?0x3b4442:0x515f5f,.08,fin+.04,y-.08,y+2.42,.029)
      f.paño('glass',tinkko?0x607979:0x56696e,.13,fin,y,y+2.33,.059)
      f.resalte('solid',oscuro?0x464743:claro,.05,l-.05,y-.47,y-.11,.015,tinkko?.43:.26)
      for(let u=.41;u<fin-.07;u+=n===2?1.08:2.16)
        f.paño('steel',0x626d69,u-.020,u+.020,y,y+2.31,.076)
      if(tinkko&&calle){
        f.paño('solid',0x49504e,fin+.02,l-.04,y-.49,y+2.55,.081)
        for(let u=fin+.12;u<l-.07;u+=n===2?.20:.38)f.paño('steel',0x666d68,u,u+.034,y-.35,y+2.48,.105)
        f.paño('glass',0x879b99,.14,fin,y-.13,y+.77,.456)
      }
    }
    f.resalte('solid',tinkko?claro:0x454743,.021,l-.021,techo-.28,techo+.095,.022,tinkko?.53:.22)
  }
  for(const tri of T.ShapeUtils.triangulateShape(puntos,[])){
    const v=tri.map(i=>P([ring[i][0],techo,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x8f948b)
  }
}

function jardínTinkkoPunto39Calle92(b,n,T,mats){
  const x=-1.62,z=95.06
  b.box('solid',0x303736,x,.53,z,7.80,.51,.66,-.026)
  b.box('solid',0x697952,x,.818,z-.23,7.66,.078,.75,-.026)
  for(let x=-5.10;x<1.94;x+=n===2?.36:.61){
    for(const u of [-.14,0,.14])
      b.rod('solid',0x728952,[x,.79,z-.21],[x+u,1.09,z-.37+Math.abs(u)*.45],.081,.053,7)
  }
  const mat=nombresOficinasP39Calle92(T,mats,'TinkkoLaresP39Calle92')
  if(mat)b.face(mat,[[1.97,.34,95.515],[1.97,.76,95.515],[-5.23,.76,95.329],[-5.23,.34,95.329]],
    0xffffff,[1,0,1,1,0,1,0,0])
  for(const [x,z] of [[-6.66,95.71],[2.36,95.79]]){
    b.rod('cement',0xc1c1b6,[x,.22,z],[x,.53,z],.238,.273,11)
    b.rod('solid',0x687d51,[x,.48,z],[x+.053,.89,z],.192,.159,8)
  }
  const A=8.66,Z=97.12
  b.rod('steel',0x707d77,[A,.19,Z],[A,2.39,Z],.033,.028,8)
  b.box('solid',0x3c618d,A,2.18,Z,.42,.48,.044)
  if(mats&&typeof document!=='undefined'){
    const clave='ParqueoTinkkoPunto39Calle92'
    if(!mats[clave]){
      const c=document.createElement('canvas');c.width=256;c.height=256
      const g=c.getContext('2d');g.fillStyle='#f4f3ee';g.textAlign='center';g.textBaseline='middle';g.font='800 188px Arial'
      g.fillText('P',128,131,182)
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
      mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.42})
    }
    b.face(clave,[[A+.191,1.962,Z+.023],[A+.191,2.39,Z+.023],[A-.191,2.39,Z+.023],[A-.191,1.962,Z+.023]],
      0xffffff,[1,0,1,1,0,1,0,0])
  }
  const a=16.88,zV=115.41
  b.rod('steel',0x69746b,[a,.19,zV],[a,2.18,zV],.025,.021,7)
  for(let j=0;j<8;j++){
    const p=t=>[a+1.01*Math.cos(t),1.92,zV+1.01*Math.sin(t)]
    const v=[[a,2.24,zV],p((j+1)*Math.PI/4),p(j*Math.PI/4)]
    b.face('solid',v,j%2?0xe3e4d8:0x647f61)
    b.face('solid',v.slice().reverse(),j%2?0xe3e4d8:0x647f61)
  }
}

function sedesCalle92P40(b,[id,,,ring],n,altura,T,mats){
  const clínica=id===1601580237,pisos=id===1925752192?6:2
  const H=clínica?4.41:pisos*2.87+.09,arcilla=0xb97d5e,piedra=0xddd7c6
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3)),z]
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length]
    const f=plano({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},A,B),l=f.L
    if(l<.071)continue
    const calle=clínica?A[0]-B[0]>8&&Math.min(A[1],B[1])>84:B[0]-A[0]>4
    f.paño(clínica?'cement':'clay',clínica?piedra:arcilla,0,l,-.28,H)
    if(l<3.02)continue
    if(clínica){
      f.paño('glass',0x536f72,.14,l-.14,.34,3.08,.072)
      f.paño('cement',0xddddcf,.10,l-.10,1.20,1.43,.102)
      f.paño('cement',0xe7e4d8,.10,l-.10,2.72,2.86,.103)
      for(let x=.29;x<l-.14;x+=n===2?1.07:2.14)
        f.paño('steel',0x77817a,x,x+.048,.34,3.09,.112)
      if(calle){
        f.resalte('cement',piedra,.044,l-.044,3.81,4.19,.037,1.09)
        for(let u=.52;u<l-.12;u+=1.26)
          f.paño('cement',0xbab7ab,u,u+.016,3.90,4.15,1.133)
        f.paño('glass',0x4e6666,l*.37,l*.65,.26,2.84,.149)
        for(const s of [.46,.55])
          f.paño('steel',0x6d7873,l*s-.022,l*s+.022,.32,2.79,.161)
        const m=placaClínica92P40(T,mats)
        if(m){
          const a=l*.125,e=l*.91
          f.resalte('solid',0xe9ebdf,a-.048,e+.052,2.93,3.81,.095,.171)
          b.face(m,[P(f.p(a,2.95,.191)),P(f.p(a,3.79,.191)),P(f.p(e,3.79,.191)),P(f.p(e,2.95,.191))],0xffffff,[1,0,1,1,0,1,0,0])
        }
        for(let k=0;k<3;k++){
          const d=1.44-.33*k,y=.20+k*.174
          f.paño('cement',0xb9b7aa,l*.32,l*.69,y-.174,y,d)
          b.face('cement',[P(f.p(l*.32,y,d-.33)),P(f.p(l*.32,y,d)),P(f.p(l*.69,y,d)),P(f.p(l*.69,y,d-.33))],0xc4c0b1)
        }
        for(const u of [l*.33,l*.68]){
          b.rod('steel',0x8a918f,P(f.p(u,.20,1.40)),P(f.p(u,1.05,1.40)),.022,.022,7)
          b.rod('steel',0x8a918f,P(f.p(u,1.05,1.40)),P(f.p(u,1.40,.46)),.025,.025,7)
        }
      }
    }else{
      const N=Math.max(1,Math.round(l/3.37)),w=l/N
      for(let k=0;k<pisos;k++){
        const y=.62+k*2.87
        for(let j=0;j<N;j++){
          const a=j*w+.38,e=(j+1)*w-.38
          if(e-a<.18)continue
          f.paño('cement',0xcec4b2,a-.062,e+.062,y-.060,y+1.55,.051)
          f.paño('glass',0x687970,a,e,y,y+1.47,.074)

        }
        if(id===1925752192&&calle&&k>0){
          f.resalte('solid',0xc0c0b8,.12,l-.12,y-.28,y-.047,.049,.84)
          f.paño('steel',0x747e76,.17,l-.17,y+.53,y+.58,.682)
          for(let u=.19;u<l-.18;u+=n===2?.27:.49)
            f.paño('steel',0x666e64,u,u+.024,y-.045,y+.55,.682)
        }
      }
      if(calle&&id===1925752192)
        for(let a=.13;a<l-.08;a+=n===2?.14:.27)
          f.paño('steel',0x434b45,a,a+.024,.19,1.21,.61)
      if(calle)f.resalte('clay',arcilla,.19,l-.19,H-.20,H+.06,.014,.14)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x999a91)
  }
  if(id===1925752192){
    const x=-54.93,z=143.62
    for(const [a,e] of [[-63.8,-58.1],[-51.0,-42.3]]){
      for(const y of [.33,1.23])
        b.rod('steel',0x3f4642,[a,y,135.11],[e,y,135.16],.033,.032,7)
      for(let u=a;u<=e;u+=.35)
        b.rod('steel',0x3f4642,[u,.25,135.14],[u,1.32,135.14],.023,.023,6)
    }
    b.box('cement',0xbcb9ad,...P([x,H+.54,z]),1.14,1.10,1.29)
    b.rod('steel',0x767d77,P([x,H+.61,z]),P([x,H+2.86,z]),.27,.27,12)
  }
}

function placaClínica92P40(T,mats){
  const clave='FundacionSantaFeCercaChico92'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=1024;c.height=160
    const g=c.getContext('2d')
    g.fillStyle='#efeee6';g.fillRect(0,0,1024,160)
    g.fillStyle='#001698'
    if(typeof Path2D==='function'){
      // Emblema circular del archivo oficial de la Fundación (vista móvil).
      const símbolo=
        "M6.33079 11.3776C7.23048 11.3776 7.96508 12.1124 7.96508 13.0124C7.96508 13.9124 7.23048 14.6472 6.33079 14.6472C5.80254 " +
        "14.6472 5.32381 14.3912 5.02667 14.0032V14.6554L1.88191 17.3884C1.84064 17.4297 1.81587 17.5205 1.83238 17.603C1.87365 " +
        "17.7021 1.98921 17.7847 2.06349 17.7847L6.18222 17.4957L6.68571 17.9498C6.61968 17.4627 6.77651 16.9508 7.14794 " +
        "16.571C7.78349 15.9352 8.82349 15.9352 9.45905 16.571C10.0946 17.2067 10.0946 18.2471 9.45905 18.8828C9.07937 19.2626 8.56762 " +
        "19.4112 8.08064 19.3452L8.54286 19.8076L8.25397 23.9689C8.25397 24.0267 8.30349 24.1092 8.36952 24.1588C8.46857 24.2001 " +
        "8.60889 24.1835 8.65841 24.1258L11.3657 21.013L12.0425 20.98C11.6463 20.6828 11.3987 20.2121 11.3987 19.6755C11.3987 18.7755 " +
        "12.1333 18.0406 13.033 18.0406C13.941 18.0406 14.6673 18.7755 14.6673 19.6755C14.6673 20.2121 14.4114 20.6828 14.0235 " +
        "20.98H14.6756L17.4076 24.1258C17.4489 24.167 17.5397 24.1918 17.6222 24.1753C17.7213 24.134 17.8038 24.0267 17.8038 " +
        "23.9524L17.5149 19.8323L17.9689 19.3369C17.4819 19.403 16.9619 19.2461 16.5905 18.8746C15.9467 18.2388 15.9467 17.1985 " +
        "16.5905 16.5627C17.226 15.927 18.266 15.927 18.9016 16.5627C19.273 16.9425 19.4298 17.4544 19.3638 17.9416L19.826 " +
        "17.4792L23.986 17.7682C24.0438 17.7682 24.1264 17.7186 24.1759 17.6526C24.2171 17.5535 24.2006 17.4131 24.1429 " +
        "17.3636L21.0229 14.6554L20.9898 13.9784C20.6927 14.3747 20.2222 14.6224 19.6857 14.6224C18.7778 14.6224 18.0514 13.8876 " +
        "18.0514 12.9876C18.0514 12.0876 18.786 11.3528 19.6857 11.3528C20.214 11.3528 20.6927 11.6088 20.9898 11.9968V11.3446L24.1346 " +
        "8.61162C24.1759 8.57034 24.2006 8.47952 24.1924 8.39695C24.1511 8.29787 24.0356 8.2153 23.9613 8.2153L19.8425 8.50428L19.3473 " +
        "8.05017C19.4133 8.53731 19.2565 9.04922 18.8851 9.42902C18.2413 10.0648 17.2095 10.0648 16.574 9.42902C15.9384 8.79327 " +
        "15.9384 7.75294 16.574 7.11718C16.9454 6.73738 17.4654 6.58876 17.9524 6.65481L17.4902 6.19244L17.779 2.03112C17.779 1.97332 " +
        "17.7378 1.89076 17.6635 1.84122C17.5644 1.79994 17.4241 1.81645 17.3746 1.87425L14.6673 4.99524L13.9905 5.02826C14.3867 " +
        "5.3255 14.6343 5.79612 14.6343 6.3328C14.6343 7.23277 13.8997 7.96761 13 7.96761C12.1003 7.96761 11.3657 7.23277 11.3657 " +
        "6.3328C11.3657 5.80438 11.6216 5.3255 12.0095 5.02826H11.3575L8.6254 1.8825C8.58413 1.84122 8.49333 1.81645 8.41079 " +
        "1.83296C8.31175 1.87425 8.22921 1.98984 8.22921 2.06415L8.5181 6.18419L8.06413 6.67958C8.55111 6.61353 9.06286 6.7704 9.44254 " +
        "7.14195C10.0864 7.77771 10.0864 8.81804 9.44254 9.45379C8.80698 10.0896 7.76698 10.0896 7.13143 9.45379C6.75175 9.07399 " +
        "6.60318 8.56208 6.66921 8.07494L6.20698 8.53731L2.04698 8.24833C1.98921 8.24833 1.90667 8.29787 1.85714 8.36392C1.81587 8.463 " +
        "1.83238 8.60337 1.89016 8.65291L5.01016 11.3611L5.04318 12.0381C5.32381 11.6335 5.80254 11.3776 6.33079 11.3776ZM0.586032 " +
        "17.0168L3.30984 14.6554H0V11.3528H3.27683L0.586032 9.01619L1.38667 7.06764L4.9854 7.31534L2.65778 4.99524L4.99365 " +
        "2.65862L7.29651 4.96221L7.04889 1.40362L8.98857 0.586217L11.3575 3.31089V0H14.659V3.28612L17.0032 0.594474L18.9511 " +
        "1.39536L18.7035 4.99524L21.0229 2.67513L23.3587 5.01175L21.0641 7.30708L24.6216 7.05938L25.4387 8.99968L22.7149 " +
        "11.3611H26V14.6637H22.7479L25.4387 17.0003L24.6463 18.9489L21.0476 18.6929L23.367 21.013L21.0311 23.3496L18.7365 " +
        "21.0543L18.9841 24.6129L17.0444 25.4303L14.6838 22.7139V26H11.3822V22.7386L9.0381 25.4303L7.09016 24.6294L7.34603 " +
        "21.0378L5.01841 23.3661L2.68254 21.0295L4.9854 18.7259L1.42794 18.9736L0.586032 17.0168Z"
      g.save()
      g.translate(17,17);g.scale(4.70,4.70)
      g.fill(new Path2D(símbolo))
      g.restore()
    }
    g.textAlign='left';g.textBaseline='middle'
    g.font='600 49px Georgia, serif'
    g.fillText('Fundación Santa Fe de Bogotá',163,56,620)
    g.font='600 55px Arial'
    g.fillText('Cerca',827,55,167)
    g.strokeStyle='#001698';g.lineWidth=9;g.lineCap='round';g.lineJoin='round'
    g.beginPath()
    g.moveTo(772,37);g.lineTo(787,37);g.lineTo(787,26);g.lineTo(801,26)
    g.lineTo(801,37);g.lineTo(812,37);g.lineTo(812,51);g.lineTo(801,51)
    g.lineTo(801,63);g.lineTo(787,63);g.lineTo(787,51);g.lineTo(772,51)
    g.closePath();g.stroke()
    g.font='500 32px Arial'
    g.fillText('Calle 92 # 15-80',164,115,625)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function accesosCarreraDieciséisP40(b,n,T,mats){
  for(const [x,w] of [[-25.04,2.11],[-16.94,2.02]]){
    b.box('cement',0xb3b2a4,x,.35,91.19,w,.36,.69,.017)
    b.box('solid',0x75804e,x,.542,91.19,w-.13,.044,.58,.017)
    for(let s=-w*.36;s<w*.40;s+=n===2?.20:.32)
      b.rod('solid',0x75865a,[x+s,.55,91.19],[x+s+.04,.83,91.17],.121,.087,7)
  }
  for(const x of [-26.88,-13.28,-10.87])
    b.rod('solid',0xb8a144,[x,.22,95.07],[x,.87,95.07],.047,.041,8)
  b.box('cement',0xc9c8bb,-11.86,.32,92.08,.78,.23,.44)
  b.box('solid',0x2d5293,-11.86,1.36,92.08,.66,2.0,.20)
  b.box('solid',0xdce3e2,-11.86,1.86,92.197,.51,.58,.028)
  for(const [x,w] of [[-50.4,17.7],[-28.8,12.3]]){
    b.box('clay',0xb97d5e,x,.43,136.3,w,.61,.39)
    for(let u=x-w*.43;u<x+w*.45;u+=n===2?.85:1.54)
      b.rod('solid',0x626f49,[u,.69,136.47],[u+.10,1.02,136.58],.28,.14,7)
  }
  const z=92.69,a=-37.53,e=-32.84
  for(const x of [a,e]){
    b.rod('steel',0x777f77,[x,.21,z-.55],[x,2.61,z-.55],.037,.035,8)
    b.rod('steel',0x777f77,[x,2.60,z-.57],[x,2.72,z+.71],.036,.034,7)
  }
  b.box('steel',0x9eaaa5,(a+e)*.5,2.67,z+.06,4.95,.081,1.52)
  b.box('steel',0x5b6862,e-.29,1.34,z-.32,.69,1.95,.081)
  b.face('solid',[[e+.01,.53,z-.366],[e+.01,2.18,z-.366],[e-.58,2.18,z-.366],[e-.58,.53,z-.366]],0xc07d98)
  b.box('steel',0x737d74,a+1.24,.62,z-.25,1.93,.079,.36)
  const x=-33.04,Z=134.11,y=2.32
  b.rod('steel',0x7b837a,[x,.19,Z],[x,2.57,Z],.029,.027,8)
  b.rod('solid',0x4c7293,[x,y,Z-.035],[x,y,Z+.024],.239,.239,19)
  b.box('solid',0xdce7e5,x,y,Z-.038,.18,.077,.016)
  if(!mats||typeof document==='undefined')return
  const marca=(clave,txt,x,z)=>{
    if(!mats[clave]){
      const c=document.createElement('canvas');c.width=512;c.height=256
      const g=c.getContext('2d')
      g.fillStyle='#e5e1d5';g.textAlign='center';g.textBaseline='middle'
      g.font='800 151px Arial';g.fillText(txt,256,128,484)
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
      mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.47})
    }
    const q=(x,z)=>[x,.217,z]
    b.face(clave,[q(x,z-.61),q(x,z+.61),q(x+2.55,z+.61),q(x+2.55,z-.61)],0xffffff,[0,0,0,1,1,1,1,0])
  }
  marca('EsténBusP40Calle92','BUS',-29.08,99.47)
  marca('EsténZonaP40Calle92','ZONA',-25.67,99.48)
}

function edificiosP41Calle92(b,[id,,,ring],n,altura,T){
  const este=id===258524115,blanco=id===1505848434,pisos=este?11:blanco?5:10
  const tono=0xb98568,concreto=id===1890067303?0xa9aaa5:0xd7d8d4,paso=3.06,alto=pisos*paso+.28
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const medias=ring.reduce(([a,c],[x,z])=>[a+x/ring.length,c+z/ring.length],[0,0])
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.50
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.06)),z]
  const bP={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length],l=Math.hypot(B[0]-A[0],B[1]-A[1])
    if(l<.075)continue
    const f=plano(bP,A,B)
    f.paño('solid',blanco?0xe7dfcb:tono,0,l,-.28,alto)
    if(!blanco)for(let y=.15;y<alto;y+=n===2?.205:.41)
      f.paño('solid',0xc3aea0,.01,l-.01,y,y+.013,.010)
    if(l<2.18)continue
    const N=Math.max(1,Math.round(l/3.43)),ancho=l/N
    const calle=blanco?B[0]-A[0]>7:A[0]-B[0]>7,costado=Math.abs(B[1]-A[1])>9
    for(let k=0;k<pisos;k++){
      const y=.52+k*paso
      for(let j=0;j<N;j++){
        const a=j*ancho+(blanco?.32:.65),e=(j+1)*ancho-(blanco?.32:.65)
        if(e-a<.52)continue
        f.paño('steel',0x474e4a,a-.055,e+.055,y-.038,y+(blanco?1.91:1.67),.049)
        f.paño('glass',0x5b6e70,a,e,y,y+(blanco?1.83:1.58),.073)
        if(n===2)f.paño('steel',0x535a56,(a+e)*.5-.024,(a+e)*.5+.024,y,y+(blanco?1.83:1.58),.096)
      }
      if(k===0||(!calle&&!costado))continue
      const intervalos=blanco?[[l*.14,l*.87]]:este?[[l*.04,l*.31],[l*.63,l*.96]]:[[l*.12,l*.63]]
      const d=blanco?1.23-(k-1)*.19:este?(k>8?.55:1.03):k>7?.41:k>4?.76:1.04
      for(const [a,e] of intervalos){
        f.resalte('solid',concreto,a,e,y-.30,y-.055,-.018,d)
        bP.face('solid',[f.p(a,y-.30,-.018),f.p(a,y-.30,d),f.p(e,y-.30,d),f.p(e,y-.30,-.018)],concreto)
        if(!blanco)f.resalte('solid',concreto,a+.038,e-.037,y-.053,y+.38,d-.095,d+.014)
        f.paño('glass',0x8b9b96,a+.061,e-.066,y+(blanco?.01:.386),y+.785,d+.022)
        f.paño('steel',0x535e59,a+.032,e-.033,y+.786,y+.831,d+.044)
        for(let u=a+.10;u<e-.06;u+=n===2?.47:.89)f.paño('steel',0x59625e,u,u+.022,y+.37,y+.806,d+.041)
      }
    }
    f.resalte('solid',concreto,.023,l-.023,alto-.28,alto+.14,.015,.18)
    if(calle){
      f.resalte('cement',concreto,l*.31,l*.37,.19,3.07,.035,.39)
      f.paño('solid',0x414a45,l*.40,l*.63,.13,2.78,.084)
      f.paño('glass',0x465b58,l*.42,l*.60,.24,2.64,.107)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],alto,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x96998d)
  }
  const [x,z]=medias
  if(!este&&!blanco){
    for(const [a,h,w] of [[0,.22,7.1],[-1.18,.60,4.36]])
      b.box('solid',concreto,...P([x+a,alto+h,z+1.14]),w,.40,2.67)
  }
  if(este){
    for(const a of [-6,5.4])for(const d of [-2.9,3.7])
      b.rod('steel',0x6b706b,P([x+a,alto,z+d]),P([x+a,alto+2.91,z+d]),.086,.086,9)
    for(let a=-6;a<=5.4;a+=.65)
      b.box('steel',0x626b67,...P([x+a,alto+2.94,z+.4]),.085,.19,7.01)
    for(const d of [-2.9,3.7])b.box('steel',0x626b67,...P([x-.30,alto+2.83,z+d]),11.72,.25,.19)
  }
}

function antesalaP41Calle92(b,n,T,mats){
  for(const [a,e] of [[-89.8,-80.04],[-75.2,-70.54],[-62.8,-56.4],[-49.8,-43.6]]){
    const p=(x,y,d)=>[x,y,94.40+.014*(x+60)+d]
    b.face('paving',[p(a,.285,.19),p(a,.285,3.57),p(e,.285,3.57),p(e,.285,.19)],0xa8aaa0,
      [a*.43,0,a*.43,1.53,e*.43,1.53,e*.43,0])
    for(const [d,c] of [[1.04,0xb69b68],[2.08,0x7b817a]])
      b.face('paving',[p(a,.298,d),p(a,.298,d+.24),p(e,.298,d+.24),p(e,.298,d)],c,
        [a*.49,0,a*.49,.25,e*.49,.25,e*.49,0])
    b.box('cement',0xaaa79a,...p((a+e)*.5,.391,-.36),e-a-.15,.24,.62,-.014)
    for(let x=a+.24;x<e-.23;x+=n===2?.37:.59)
      b.rod('solid',0x637b50,p(x,.49,-.35),p(x+.017,.82,-.35),.255,.19,9)
  }
  for(const x of [-79.89,-78.55])b.box('cement',0x9b9b92,x,.38,96.47,.22,.29,.43)
  b.box('cement',0xb9b8ad,-79.22,.56,96.47,1.76,.14,.48)
  b.box('steel',0x4a5551,-56.90,.64,94.29,.24,.87,.30)
  b.box('steel',0x60645e,-57.91,2.66,94.32,1.86,.18,.54)
  for(let u=-58.77;u<-57.09;u+=.104)b.box('solid',0x8d9490,u,2.758,94.32,.041,.015,.49)
  b.rod('steel',0x6e736d,[-60.70,.284,96.49],[-60.70,.307,96.49],.33,.33,15)
  b.box('steel',0x797e78,-48.77,.306,95.18,.62,.037,.37)
  for(let u=-49.04;u<-48.46;u+=.083)b.box('solid',0x484c48,u,.327,95.18,.026,.015,.31)
  const x=-44.2,z=96.68
  b.box('steel',0x616863,x,1.41,z,.83,2.35,.19)
  b.box('solid',0xa96673,x,1.64,z+.101,.71,1.57,.027)
  b.box('solid',0xd2a7a4,x+.11,1.91,z+.118,.31,.62,.015)
  b.box('solid',0x764c65,x-.14,1.38,z+.119,.26,.54,.016)
  const q=(X,Z)=>[X,.217,Z]
  for(const [a,e,z] of [[-47.0,-36.3,98.11],[-47.0,-46.88,99.59],[-36.42,-36.3,99.59]]){
    const bajo=z===98.11?98.11:98.21,alto=z===98.11?98.21:z
    b.face('solid',[q(a,bajo),q(a,alto),q(e,alto),q(e,bajo)],0xdad9cd)
  }
  if(!mats||typeof document==='undefined')return
  const clave='EsténCL92P41'
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=512;c.height=256
    const g=c.getContext('2d')
    g.fillStyle='#e5e1d5';g.textAlign='center';g.textBaseline='middle'
    g.font='800 144px Arial';g.fillText('CL 92',256,128,484)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.45})
  }
  b.face(clave,[q(-44.64,98.37),q(-44.64,99.53),q(-41.62,99.53),q(-41.62,98.37)],
    0xffffff,[0,0,0,1,1,1,1,0])
}

function residenciaFrenteParqueP42Calle92(b,[id,,,ring],n,altura,T){
  const torre=id===1474347611,gris=id===1245939448,crema=id===1158936007,blanco=id===489317765
  const esquina=id===592943928,occidente=id===1765675740,largoSur=id===997005139,pardo=id===1007523926
  const blancoOeste=id===2087545777,pérgola=id===571758727,serieSur=id===1594211621
  const pisos=torre?14:pardo?9:serieSur?8:pérgola?5:esquina||occidente||blancoOeste||largoSur?4:5,paso=torre?3.11:3.14
  const color=torre?0x5a5e5e:gris?0xc3c7c6:crema||occidente?0xe5d9c5:pardo?0x8f7b6e:serieSur?0xa77255:pérgola?0xb67b5b:0xf1f4f3
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const h=pisos*paso+.24,P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.13)),z]
  const bP={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const centro=ring.reduce(([a,c],[x,z])=>[a+x/ring.length,c+z/ring.length],[0,0])
  const alta=torre?ring:ring.map(([x,z])=>[(x+centro[0]*.27)/1.27,(z+centro[1]*.28)/1.28])
  const grupos=blanco?[[ring,0,pisos-1],[alta,pisos-1,pisos]]:largoSur?[[ring,0,pisos],[alta,pisos,pisos+1]]:[[ring,0,pisos]]
  for(const [planta,k0,k1] of grupos){
    for(let i=0;i<planta.length;i++){
      const A=planta[i],B=planta[(i+giro+planta.length)%planta.length],f=plano(bP,A,B),l=f.L
      if(l<.16)continue
      const calle=torre||crema||largoSur||serieSur?B[0]-A[0]>9:A[0]-B[0]>9
      f.paño(pardo?'clay':'solid',color,0,l,k0?paso*k0:-.41,k1*paso+.22)
      if(pérgola||serieSur)for(let y=.22;y<k1*paso-.22;y+=n===2?.23:.46)
        f.paño('solid',0xc1a089,.017,l-.017,y,y+.014,.014)
      if(torre)for(let k=k0;k<k1;k++){
        const y=k*paso
        f.paño('solid',0x4b5050,.032,l-.032,y+.03,y+.22,.024)
      }
      if(l<2.1)continue
      if(pérgola&&calle&&k0===0){
        f.paño('solid',0xd4d3c9,l*.16,l*.21,1.46,1.72,.126)
        f.paño('solid',0xa1806c,.077,l-.078,.12,1.12,.057)
        for(let a=.17;a<l-.18;a+=n===2?.138:.224)
          f.paño('steel',0xd8d7ce,a,a+.023,.27,1.18,.111)
        f.paño('steel',0xd8d7ce,.17,l-.16,1.12,1.17,.115)
      }
      for(let k=k0;k<k1;k++){
        const y=.63+k*paso
        if(largoSur&&k>=pisos){
          f.paño('solid',0xd7d8cf,.051,l-.051,y-.49,y-.16,.13)
          f.paño('glass',0x596d72,.132,l-.132,y-.14,y+2.21,.161)
          for(let u=.41;u<l-.18;u+=n===2?1.05:1.83)
            f.paño('steel',0x63716f,u,u+.036,y-.12,y+2.23,.192)
          continue
        }
        if(pérgola||serieSur){
          const N=Math.max(1,Math.round(l/3.31)),w=l/N
          for(let j=0;j<N;j++){
            const a=j*w+.27,e=(j+1)*w-.33
            if(e-a<.31)continue
            f.paño('steel',0x535b56,a-.039,e+.041,y-.053,y+1.82,.066)
            f.paño('glass',0x52635f,a,e,y+.029,y+1.73,.089)
            f.paño('steel',0x646e64,(a+e)*.50-.019,(a+e)*.50+.019,y+.028,y+1.75,.113)
          }
          if(calle&&k>0){
            const a=l*.083,e=l*.90,d=pérgola?1.08:.77
            f.resalte('solid',pérgola?0xc5c7c2:0xe3e0d7,a,e,y-.31,y-.079,.031,d)
            f.paño('steel',0x707970,a+.026,e-.025,y+.54,y+.59,d+.046)
            for(let j=a+.06;j<e-.03;j+=n===2?.21:.34)
              f.paño('steel',0x767f74,j,j+.023,y-.061,y+.57,d+.041)
          }
          continue
        }
        if(blancoOeste){
          if(k>0){
            f.paño('solid',0x576869,.13,l-.14,y+.07,y+1.63,.071)
            for(let a=.57;a<l-.16;a+=n===2?1.25:2.08)f.paño('steel',0x55635e,a,a+.041,y+.08,y+1.62,.088)
            f.resalte('solid',color,.078,l-.077,y-.46,y+.062,.037,calle?.54:.27)
            if(calle)f.resalte('solid',0x7a846b,l*.16,l*.81,y+.07,y+.178,.13,.47)
          }else{
            f.paño('solid',0xd2d7d0,.11,l-.11,.16,2.75,.05)
            for(let a=.71;a+1.54<l;a+=3.71)
              f.paño('glass',0x4f6263,a,a+1.54,1.03,2.34,.089)
          }
          continue
        }
        if(esquina||occidente){
          const N=Math.max(1,Math.round(l/2.87)),w=l/N
          for(let j=0;j<N;j++){
            const a=Math.max(esquina?.40:.12,(j+.165)*w),e=Math.min(l-(esquina?.40:.12),(j+.84)*w)
            if(e-a<.20)continue
            if(occidente&&calle&&k===0){
              f.paño('solid',0x766154,a,e,y-.57,y+1.91,.105)
              if(n===2)for(let h=.25;h<2.39;h+=.15)
                f.paño('steel',0x6c5c50,a+.029,e-.031,h,h+.025,.136)
              continue
            }
            f.paño('steel',0x76807a,a-.052,e+.051,y-.05,y+1.72,.059)
            f.paño('glass',0x536463,a,e,y+.035,y+1.66,.093)
          }
          if(calle&&k>0&&occidente)
            f.resalte('solid',0xa98b70,l*.18,l*.82,y-.26,y+.08,.079,.47)
          if(occidente&&k===k1-1)
            f.resalte('cement',color,.13,l-.13,h-.37,h+.044,.028,.24)
          continue
        }
        if(gris){
          const N=Math.max(1,Math.round(l/2.63)),w=l/N
          for(let j=0;j<N;j++){
            const a=(j+.22)*w,e=(j+.81)*w
            f.paño('cement',0xf1f1ed,a-.053,e+.051,y-.065,y+1.72,.056)
            f.paño('glass',0x61706f,a,e,y+.02,y+1.63,.082)
            if(n===2)f.paño('steel',0xeceeea,(a+e)*.5-.023,(a+e)*.5+.023,y+.022,y+1.60,.101)
          }
          if(calle&&k){
            f.resalte('cement',color,l*.34,l*.68,y-.24,y-.031,.039,.47)
            f.paño('glass',0x8b9c99,l*.36,l*.65,y-.014,y+.42,.512)
            f.paño('steel',0x5e6965,l*.36,l*.65,y+.42,y+.49,.543)
            for(let u=l*.37;u<l*.65;u+=n===2?.28:.56)f.paño('steel',0x576361,u,u+.026,y-.011,y+.44,.532)
          }
          continue
        }
        f.paño('steel',0x535b58,.08,l-.08,y-.085,y+1.91,.047)
        f.paño(largoSur?'solid':'glass',largoSur?0x4e6065:torre?0x455658:blanco?0x546d75:0x59696a,.14,l-.14,y,y+1.82,.074)
        for(let a=.48;a<l-.14;a+=n===2?.82:1.58)
          f.paño('steel',0x535d59,a,a+.036,y,y+1.81,.10)
        if(torre&&k>0&&(calle||Math.abs(A[1]-B[1])>13)){
          f.resalte('solid',color,.15,l-.15,y-.32,y-.06,.029,1.03)
          f.paño('glass',0x667978,.17,l-.17,y-.037,y+.71,1.07)
          f.paño('steel',0x383f3d,.16,l-.16,y+.71,y+.78,1.10)
          f.paño('steel',0x68746f,.18,l-.18,y+.58,y+.614,1.093)
          for(let a=.20;a<l-.18;a+=n===2?.69:1.23)
            f.paño('steel',0x4c5753,a,a+.037,y-.032,y+.74,1.10)
        }else if(!torre){
          f.resalte(pardo?'cement':'solid',pardo?0xb0aaa1:color,.032,l-.032,y-.53,y+.015,.026,calle?.49:.25)
          if(calle&&largoSur&&k>0){
            f.resalte('cement',color,.21,l-.21,y-.21,y+.21,.117,.75)
            f.paño('steel',0x657168,.25,l-.25,y+.21,y+.257,.77)
          }
        }
      }
      if(torre&&calle&&k0===0){
        f.resalte('solid',0x262b2a,l*.13,l*.55,.08,3.42,.091,.375)
        f.paño('solid',0x222928,l*.16,l*.52,.24,2.98,.391)
        for(let y=.4;y<2.96;y+=n===2?.14:.27)f.paño('steel',0x3e4744,l*.17,l*.51,y,y+.019,.402)
        f.resalte('solid',0x484d49,l*.12,l*.56,3.15,3.43,.12,.69)
        const c=l*.574,y=1.84,r=.365
        for(let i=0;i<20;i++){
          const a=i*Math.PI*.1,e=(i+1)*Math.PI*.1
          bP.face('solid',[f.p(c,y,.415),f.p(c+r*Math.cos(e),y+r*Math.sin(e),.415),
            f.p(c+r*Math.cos(a),y+r*Math.sin(a),.415)],0xebe9df)
        }
      }
      if(blancoOeste&&calle&&k0===0){
        f.resalte('solid',0xd7d8d1,l*.08,l*.75,-.025,.46,.018,1.46)
        f.paño('solid',0x39433d,l*.24,l*.47,.20,2.61,.127)
        f.paño('glass',0x4c6060,l*.267,l*.43,.28,2.54,.156)
        for(const [a,e] of [[l*.07,l*.20],[l*.52,l*.91]])
          for(let u=a;u<e;u+=n===2?.36:.55)
            b.rod('solid',0x899b55,P(f.p(u,.21,.92)),P(f.p(u+.02,.91,.91)),.26,.23,9)

      }
      if(occidente&&calle&&k0===0){
        f.paño('solid',0x554a3d,.063,.32,.65,2.47,.150)
        f.paño('solid',0xa6a69a,.35,.75,1.36,1.65,.155)
        f.paño('solid',0x73766f,.43,.61,1.13,1.31,.155)
      }
      if(gris&&calle&&k0===0){
        f.resalte('solid',0xf0f0ed,l*.12,l*.42,.10,2.64,.065,.268)
        for(let y=.26;y<2.42;y+=.17)f.paño('steel',0xc8cbc6,l*.13,l*.41,y,y+.021,.281)
      }
      if(calle&&blanco&&k0===0){
        f.paño('solid',0xe5e9e7,.064,l-.064,-.31,.97,.093)
        for(let a=.57;a+1.25<l;a+=2.33){
          if(a+1.25>4.81&&a<8.62)continue
          f.paño('steel',0x676e69,a-.027,a+1.28,.09,.64,.118)
          f.paño('glass',0x5b6a67,a,a+1.25,.13,.60,.133)
        }
        for(const [a,e] of [[.17,4.72],[8.71,l-.17]]){
          f.resalte('solid',0xe6e9e6,a,e,.11,.70,.154,1.23)
          f.paño('steel',0x818982,a+.04,e-.04,1.13,1.177,1.264)
          for(let q=a+.052;q<e-.03;q+=n===2?.143:.239)
            f.paño('steel',0x868e87,q,q+.021,.72,1.15,1.267)
        }
        f.paño('solid',0x645448,4.79,8.66,-.125,1.48,.218)
        f.paño('solid',0x6e5849,4.89,8.55,.044,1.36,.249)
        for(let y=.13;y<1.34;y+=.154)f.paño('steel',0x5b4f44,4.94,8.49,y,y+.023,.276)
      }
    }
    for(const tri of T.ShapeUtils.triangulateShape(planta.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>P([planta[i][0],k1*paso+.23,planta[i][1]])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0xaaa99e)
    }
  }
  if(torre){
    for(const x of [-139.18,-136.94,-121.24,-118.99]){
      b.rod('solid',0x787e75,[x,.23,132.26],[x,.71,132.26],.053,.052,8)
    }
    for(const x of [-133.63,-124.34]){
      b.box('cement',0xa4a79d,x,.44,132.75,1.76,.33,.62,0)
      b.box('solid',0x6b7556,x,.615,132.75,1.61,.051,.50,0)
      for(const u of [-.56,0,.56])b.rod('solid',0x6e8053,[x+u,.65,132.75],[x+u,.92,132.70],.191,.145,8)
    }
  }
  if(esquina){
    const y=h-.07
    b.box('cement',0xe1e0d8,...P([-172.04,y,90.62]),14.68,.33,1.02,0)
    b.box('cement',0xe1e0d8,...P([-165.08,y,75.03]),.68,.33,30.49,0)
  }
  if(gris){
    const z=91.64
    for(const [a,e] of [[-148.30,-143.87],[-140.72,-135.21]]){
      b.box('cement',0xbabcb3,...P([(a+e)*.5,.27,z]),e-a,.29,.33,0)
      for(const y of [.53,1.65])
        b.rod('steel',0x3c443d,P([a,y,z]),P([e,y,z]),.035,.035,8)
      for(let x=a;x<=e;x+=n===2?.14:.23)
        b.rod('steel',0x404740,P([x,.39,z]),P([x,1.76,z]),.019,.018,8)
    }
  }
  if(blanco){
    const zEdificio=84.23,zTerraza=90.77,cota=h-paso
    for(const x of [-125.06,-119.84,-114.52,-109.20,-103.98]){
      b.rod('steel',0x6d7571,P([x,cota,zTerraza]),P([x,cota+2.54,zTerraza]),.058,.058,8)
      b.rod('steel',0x6d7571,P([x,cota+2.54,zEdificio]),P([x,cota+2.54,zTerraza]),.064,.064,8)
    }
    b.rod('steel',0x6d7571,P([-125.06,cota+2.54,zTerraza]),P([-103.98,cota+2.54,zTerraza]),.064,.064,8)
    for(let x=-124.88;x<-104.03;x+=n===2?.34:.68)
      b.rod('steel',0x848c88,P([x,cota+2.48,zEdificio]),P([x,cota+2.48,zTerraza]),.043,.041,7)
    b.rod('steel',0x737b77,P([-125.06,cota+1.07,zTerraza]),P([-103.98,cota+1.07,zTerraza]),.042,.040,7)
    for(let x=-124.87;x<-104.06;x+=.73)
      b.rod('steel',0x737b77,P([x,cota,zTerraza]),P([x,cota+1.07,zTerraza]),.024,.022,7)
  }
  if(pérgola){
    const [x,z]=[-226.15,85.3]
    for(const dx of [-4.81,4.81])for(const dz of [-2.32,3.97])
      b.rod('steel',0x737d79,P([x+dx,h,z+dz]),P([x+dx,h+2.41,z+dz]),.073,.070,7)
    for(const dz of [-2.32,3.97])b.box('steel',0x7d827b,...P([x,h+2.42,z+dz]),9.86,.163,.131)
    for(let dx=-4.71;dx<=4.71;dx+=n===2?.48:.81)
      b.box('steel',0x7d827b,...P([x+dx,h+2.47,z+.825]),.097,.097,6.29)
    b.face('glass',[P([x-4.75,h+2.51,z-2.27]),P([x-4.75,h+2.51,z+.72]),
      P([x+4.75,h+2.51,z+.72]),P([x+4.75,h+2.51,z-2.27])],0x9aaba4)
  }

}

function jardínResidencialP42Calle92(b,n){
  const p=(x,y,z)=>[x,y,z+.012*(x+114)]
  for(const [a,e] of [[-127.90,-119.10],[-114.04,-108.05],[-103.21,-99.02]]){
    b.box('cement',0xd9d8d0,...p((a+e)*.5,.38,93.09),e-a,.38,.84,-.012)
    b.box('solid',0x718348,...p((a+e)*.5,.58,93.09),e-a-.14,.041,.68,-.012)
    for(let x=a+.31;x<e-.23;x+=n===2?.48:.75)
      b.rod('solid',0x70874c,p(x,.59,93.09),p(x+.04,.92,93.06),.214,.142,8)
    for(const [d,c] of [[94.23,0x333937],[94.55,0xeaebe4],[95.99,0xc6a45d]])
      b.face('paving',[p(a,.298,d),p(a,.298,d+.24),p(e,.298,d+.24),p(e,.298,d)],c,
        [a*.34,0,a*.34,.20,e*.34,.20,e*.34,0])
  }
  b.face('paving',[p(-107.10,.21,91.26),p(-107.47,.255,97.48),
    p(-103.04,.254,97.48),p(-103.72,.21,91.26)],0x98988f,[0,0,0,1,1,1,1,0])
  const x=-148.65,z=94.62
  b.rod('solid',0xa94d43,p(x,.11,z),p(x,.76,z),.111,.103,8)
  b.rod('solid',0xb75a4b,p(x,.75,z),p(x,.91,z),.123,.056,8)
  b.rod('solid',0xa94d43,p(x-.166,.54,z),p(x+.166,.54,z),.069,.068,8)
  for(const x of [-121.15,-110.53,-102.62]){
    const z=93.16,y=1.53
    b.rod('solid',0x736a54,p(x,.56,z),p(x+.07,y,z),.095,.066,8)
    for(let j=0;j<9;j++){
      const a=j*2.39996
      b.rod('solid',0x687e4f,p(x+.07,y,z),p(x+.07+.66*Math.cos(a),y+.12+.23*(j%3),z+.62*Math.sin(a)),.053,.011,6)
    }
  }
  for(const x of [-126.49,-104.22]){
    const z=97.81
    b.rod('steel',0x333a38,p(x,.20,z),p(x,3.45,z),.065,.044,8)
    b.rod('steel',0x333a38,p(x,3.42,z),p(x,3.48,z-.70),.035,.028,7)
    b.box('steel',0x66706b,...p(x,3.44,z-.70),.20,.088,.34,-.012)
  }
  b.box('steel',0x434e49,...p(-118.44,.62,94.09),.24,.80,.25,-.012)
  for(const [x,z] of [[-125.48,95.07],[-117.33,94.53],[-109.92,96.29]]){
    b.box('steel',0x6f7571,...p(x,.307,z),.57,.051,.43,-.012)
    for(let d=-.19;d<.22;d+=.094)b.box('solid',0x454b49,...p(x+d,.339,z),.025,.016,.31,-.012)
  }
  const posteX=-127.91,posteZ=93.52
  b.rod('cement',0xa4a49b,p(posteX,.23,posteZ),p(posteX,7.12,posteZ),.135,.079,8)
  b.rod('steel',0x626965,p(posteX-.49,6.63,posteZ),p(posteX+.49,6.63,posteZ),.032,.032,7)
  for(const d of [-.18,.18])for(let i=0;i<6;i++){
    const w=u=>p(posteX-13*u,6.55-.47*Math.sin(Math.PI*u),posteZ+d-.70*u)
    b.rod('solid',0x454b46,w(i/6),w((i+1)/6),.018,.017,6)
  }
  for(let i=0;i<4;i++)
    b.box('cement',0xc7c6bc,...p(-116.08,.263+i*.117,93.91-i*.28),3.55,.142,.29,-.012)
  for(const x of [-117.83,-114.33]){
    b.rod('steel',0x6b756e,p(x,.20,94.06),p(x,.94,94.06),.026,.026,8)
    b.rod('steel',0x6b756e,p(x,.94,94.06),p(x,1.37,92.91),.026,.026,8)
  }
}

function cruceCarreraDieciochoP44Calle92(b,n){
  const asfalto=(x,z)=>[x,.211,z]
  const trazo=(x,z,X,Z,w,c)=>{
    const D=Math.hypot(X-x,Z-z),u=(Z-z)*w/D,v=(x-X)*w/D
    b.face('paint',[asfalto(x+u,z+v),asfalto(x-u,z-v),asfalto(X-u,Z-v),asfalto(X+u,Z+v)],c)
  }
  const amarillo=0xc9ab5c,a=-175.19,e=-169.40
  // El cajón se repite en los dos cruces de calzada, sin cubrir las cebras.
  for(const [z,Z] of [[98.24,104.08],[119.06,124.36]]){
    trazo(a,z,e,z,.042,amarillo);trazo(e,z,e,Z,.042,amarillo)
    trazo(e,Z,a,Z,.042,amarillo);trazo(a,Z,a,z,.042,amarillo)
    trazo(a,z,e,Z,.035,amarillo);trazo(a,Z,e,z,.035,amarillo)
    trazo(a,(z+Z)*.5,(a+e)*.5,z,.032,amarillo)
    trazo((a+e)*.5,Z,e,(z+Z)*.5,.032,amarillo)
  }
  for(const [a,borde] of [[97.78,104.45],[118.55,125.18]]){
    b.face('paint',[[-176.66,.203,a],[-176.66,.203,borde],
      [-175.50,.203,borde],[-175.50,.203,a]],0x568863)
    for(const x of [-176.67,-175.49])
      for(let z=a+.12;z+.78<borde;z+=1.60)
        trazo(x,z,x,z+.78,.036,0xd7d7bb)
  }
  for(const [x,z,brazo] of [[-169.23,105.16,-1],[-168.98,116.86,-1],[-169.17,96.78,-1]]){
    const norte=z<100,c=0xcdac4b
    b.rod('solid',norte?c:0x343a33,[x,.14,z],[x,1.86,z],.115,.098,10)
    for(const y of [.36,.77,1.18,1.59])
      b.rod('solid',norte?0x343a33:c,[x,y,z],[x,y+.158,z],.127,.120,10)
    b.rod('solid',c,[x,1.82,z],[x,4.65,z],.088,.068,10)
    b.rod('solid',c,[x,4.61,z],[x+brazo*.95,5.22,z],.071,.052,9)
    b.rod('solid',c,[x+brazo*.94,5.22,z],[x+brazo*2.59,5.24,z],.052,.042,8)
    const a=x+brazo*2.44
    b.box('solid',0x343a33,a,4.84,z,.36,.96,.23,0)
    for(const y of [4.56,4.84,5.10])
      b.rod('solid',0x3a3d32,[a,y,z-.11],[a,y,z-.147],.075,.078,8)
    b.box('solid',0x353d35,x,2.45,z-.18,.30,.69,.29,0)
    b.rod('solid',0x9e463e,[x,2.58,z-.326],[x,2.58,z-.354],.087,.088,8)
  }
  for(const [x,z] of [[-167.85,106.26],[-167.84,116.87],[-178.17,106.39],[-178.23,117.17]]){
    b.rod('steel',0x464c42,[x,.19,z],[x,.91,z],.065,.059,8)
    b.rod('solid',0xbca35b,[x,.72,z],[x,.80,z],.067,.064,8)
  }
  const z=92.60,verdes=[0x425e36,0x4c6940,0x557548]
  for(let x=-178.54;x<=-165.4;x+=.52){
    const y=1.76+Math.cos(x*14.23)*.16
    b.rod('solid',verdes[Math.floor((x+180)*23)%3],[x,.23,z-.27],[x+.053,y,z-.32],.32,.34,8)
    b.rod('solid',verdes[Math.floor((x+180)*17)%3],[x,y-.44,z-.43],[x+.15,2.46,z-.24],.38,.252,8)
  }
  for(let z=79.81;z<91.92;z+=.51){
    const y=1.72+Math.sin(z*16.5)*.18
    b.rod('solid',verdes[Math.floor(z*21)%3],[-164.51,.23,z],[-164.56,y,z+.06],.337,.328,8)
    b.rod('solid',verdes[Math.floor(z*18)%3],[-164.58,y-.32,z],[-164.41,2.45,z-.077],.364,.244,8)
  }
  b.face('paving',[[-178.78,.296,92.91],[-178.78,.296,94.37],
    [-164.26,.296,94.37],[-164.26,.296,92.91]],0xac7866,[0,0,0,2,15,2,15,0])
  b.rod('steel',0x697169,[-168.19,.19,108.16],[-168.19,2.86,108.16],.039,.036,8)
  b.rod('solid',0xac4d45,[-168.19,2.74,108.18],[-168.19,2.74,108.214],.256,.256,16)
  b.rod('solid',0xe4e1d3,[-168.19,2.74,108.216],[-168.19,2.74,108.230],.210,.210,16)
  for(let x=-178.74;x<=-165.28;x+=n===2?.18:.27){
    b.rod('steel',0x363e36,[x,.22,z+.23],[x,2.34,z+.23],.018,.018,6)
    const y=2.24+(Math.sin(x*4.8)+1)*.11
    b.rod('solid',verdes[Math.floor((x+180)*21)%3],[x,y,z-.65],[x+.11,y+.27,z-.13],.23,.15,7)
  }
  for(let z=79.45;z<91.64;z+=n===2?.18:.27){
    b.rod('steel',0x363e36,[-164.01,.22,z],[-164.01,2.36,z],.019,.017,6)
    b.rod('solid',verdes[Math.floor(z*9)%3],[-164.77,2.35,z],[-164.46,2.52,z+.044],.25,.17,7)
  }
  for(const y of [.45,2.22]){
    b.rod('steel',0x414740,[-178.80,y,z+.26],[-164.52,y,z+.26],.031,.031,8)
    b.rod('steel',0x414740,[-163.98,y,79.43],[-163.98,y,92.42],.031,.031,8)
  }
  for(const x of [-165.18,-164.72]){
    b.rod('steel',0x848d83,[x,.49,94.83],[x,.91,94.83],.166,.162,9)
    b.rod('steel',0x596258,[x,.89,94.83],[x,.945,94.83],.171,.158,9)
  }
  b.rod('steel',0x626b61,[-164.95,.18,94.83],[-164.95,.86,94.83],.033,.032,8)
  b.rod('steel',0x626b61,[-165.17,.73,94.83],[-164.73,.73,94.83],.036,.033,8)
}

function jardinesCalle92P45(b,n){
  const q=(x,y,z)=>[x,y,z+.009*(x+198)]
  for(const [a,e] of [[-215.14,-210.95],[-209.43,-205.11],[-198.36,-187.39]]){
    b.face('paving',[q(a,.279,93.84),q(a,.279,95.64),q(e,.279,95.64),q(e,.279,93.84)],
      0xb17e68,[0,0,0,.49,(e-a)*.52,.49,(e-a)*.52,0])
  }
  for(const [x,z] of [[-188.8,95.1],[-209.77,96.03]]){
    b.rod('steel',0x717773,q(x,.279,z),q(x,.307,z),.39,.39,17)
    b.rod('solid',0x828682,q(x,.306,z),q(x,.313,z),.324,.324,16)
  }
  for(const [a,e] of [[-217.01,-214.1],[-207.9,-205.12]]){
    const z=92.2
    b.box('cement',0xc5c5b9,...q((a+e)*.5,.36,z),e-a,.31,.64,-.009)
    for(let x=a+.21;x<e;x+=n===2?.37:.63)
      b.rod('solid',0x6e8352,q(x,.51,z),q(x+.035,.80,z),.229,.181,8)
  }
  for(const [a,e] of [[-231.7,-218.2],[-212.5,-203.1],[-199.4,-188.3]]){
    const z=132.38
    for(const y of [.33,.89])b.rod('steel',0x46534c,q(a,y,z),q(e,y,z),.030,.030,7)
    for(let x=a;x<=e;x+=n===2?.203:.32)
      b.rod('steel',0x46534c,q(x,.23,z),q(x,.92,z),.023,.022,7)
  }
  for(const [x,z] of [[-205.23,96.09],[-188.41,96.43]]){
    b.rod('cement',0xa5a59b,q(x,.20,z),q(x,7.02,z),.118,.074,9)
    b.rod('steel',0x616862,q(x-.46,6.57,z),q(x+.45,6.57,z),.034,.033,8)
  }
  for(const d of [-.24,.24])for(let i=0;i<8;i++){
    const línea=t=>q(-205.23+t*16.82,6.56-.53*Math.sin(t*Math.PI),96.09+.34*t+d)
    b.rod('steel',0x545b53,línea(i/8),línea((i+1)/8),.012,.012,6)
  }
  b.rod('steel',0x777e76,q(-205.96,.26,95.87),q(-205.96,.93,95.87),.182,.175,12)
  b.box('steel',0x8d928a,...q(-213.07,.61,116.45),.54,.78,.49,.013)
  for(const x of [-209.33,-208.64,-207.95])
    b.rod('steel',0x6a746a,q(x,.21,117.71),q(x,.83,117.71),.052,.047,8)
  const xP=-191.7,zP=93.43
  b.rod('solid',0x807457,q(xP,.25,zP),q(xP+.12,2.35,zP-.06),.106,.049,8)
  for(let j=0;j<10;j++){
    const a=j*2.39996
    b.rod('solid',0x78894e,q(xP+.11,2.31,zP-.054),q(xP+.12+.60*Math.cos(a),2.46+.20*(j%3),zP+.54*Math.sin(a)),.068,.013,6)
  }
  const x=-212.14,z=132.94
  b.box('solid',0x424e47,...q(x,.87,z),1.58,.57,.11,-.01)
  for(const d of [-.63,.63])b.rod('steel',0x686e66,q(x+d,.23,z),q(x+d,1.11,z),.032,.030,7)
}

function nomenclaturaP47Calle92(T,mats,dirección='18-36'){
  const nombre=dirección==='18-36'?'nomenclatura1836Calle92':'nomenclatura1936Calle92'
  if(!mats||typeof document==='undefined')return null
  if(!mats[nombre]){
    const canvas=document.createElement('canvas')
    canvas.width=384;canvas.height=112
    const g=canvas.getContext('2d')
    g.fillStyle='#d9d2c2';g.fillRect(0,0,384,112)
    g.fillStyle='#363732';g.font='600 72px Arial, sans-serif'
    g.textAlign='center';g.textBaseline='middle'
    g.fillText(dirección,192,58,344)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    mats[nombre]=new T.MeshBasicMaterial({map})
  }
  return nombre
}

function arquitecturaP46Calle92(b,[id,,,ring],n,altura,T,mats){
  const baseGaraje=id===207149465,sur=id===665206893
  const escalonada=id===82969186,bordeSur=id===2027065437
  const compacta=id===2047593776,torre=compacta||escalonada,blanco=id===616979096
  const pisos=escalonada?12:torre?11:sur?8:baseGaraje?4:5,paso=3.05
  const color=escalonada?0x95634f:compacta?0x9a684f:baseGaraje?0xbe7b57:sur||bordeSur?0xb57d5e:0xe9e8e0
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.06)),z]
  const bP={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},centro=ring.reduce(([a,b],[x,z])=>[a+x/ring.length,b+z/ring.length],[0,0])
  const grupos=escalonada?[[1,1,0,7],[.90,.85,7,10],[.76,.70,10,12]]:torre?[[1,1,0,10],[.93,.91,10,11]]:baseGaraje||sur||bordeSur?[[1,1,0,pisos]]:[[1,1,0,3],[.87,.84,3,4],[.75,.73,4,5]]
  for(const [u,v,k0,k1] of grupos){
    const planta=ring.map(([x,z])=>[centro[0]+(x-centro[0])*u,centro[1]+(z-centro[1])*v])
    for(let i=0;i<planta.length;i++){
      const A=planta[i],B=planta[(i+giro+planta.length)%planta.length],f=plano(bP,A,B),l=f.L
      if(l<.08)continue
      f.paño('solid',color,0,l,k0?k0*paso:-.27,k1*paso+.25)
      if(torre||baseGaraje||sur||bordeSur)for(let y=k0*paso+.19;y<k1*paso-.21;y+=torre?(n===2?.29:.58):(n===2?.23:.46))
        f.paño('solid',torre?0xaa8269:0xbfa48e,.018,l-.018,y,y+(torre?.009:.014),.016)
      if(l<2.4)continue
      const N=Math.max(1,Math.round(l/3.38)),w=l/N,calle=sur||bordeSur?B[0]-A[0]>8:A[0]-B[0]>8
      if(blanco&&calle&&k0===0){
        f.paño('solid',0x776356,l*.16,l*.88,.32,2.65,.055)
        for(let u=l*.17;u<l*.87;u+=n===2?.17:.29)
          f.paño('solid',0x827062,u,u+.061,.34,2.59,.086)
        f.paño('glass',0x424b46,l*.44,l*.64,.27,2.61,.093)
        const m=nomenclaturaP47Calle92(T,mats),p=f.p
        if(m){
          const a=l*.68,e=a+.56,y=1.93
          bP.face(m,[p(a,y,.111),p(a,y+.16,.111),p(e,y+.16,.111),p(e,y,.111)],0xffffff,[1,0,1,1,0,1,0,0])
        }
      }
      for(let k=k0;k<k1;k++){
        const y=.61+k*paso
        if(blanco&&calle&&k===0)continue
        if((baseGaraje||torre&&!escalonada)&&calle&&k===0){
          f.paño('solid',compacta?color:0x8d8a7e,.15,l-.15,.05,2.53,.077)
          if(compacta)f.resalte('cement',0xbcbdb3,.14,l-.14,2.20,2.51,.075,.192)
          for(const [a,e] of [[l*.08,l*.42],[l*.56,l*.91]]){
            f.paño('solid',torre?0x424642:0x4a3733,a,e,.15,2.21,.107)
            for(let q=a+.07;q<e-.03;q+=n===2?.139:.223)
              f.paño('solid',torre?0x626b65:0x703d37,q,q+.036,.24,2.18,.149)
            f.paño('solid',torre?0x69736e:0x75403a,a,e,1.97,2.027,.151)
          }
          continue
        }
        for(let j=0;j<N;j++){
          if(compacta&&calle&&j===N-1)continue
          const a=compacta?j*w+Math.max(.29,(w-1.49)*.50):j*w+.30
          const e=compacta?Math.min((j+1)*w-.29,a+1.49):(j+1)*w-.30
          if(e-a<.25)continue
          f.paño('steel',baseGaraje?0xdddcd3:0x56605a,a-.044,e+.044,y-.035,y+1.80,.048)
          f.paño('glass',0x536666,a,e,y+.051,y+1.72,.072)
          if(n===2&&!compacta)f.paño('steel',baseGaraje?0xd5d5cd:0x676e68,(a+e)*.50-.022,(a+e)*.50+.022,y+.052,y+1.72,.096)
        }
        if(baseGaraje&&k>0)f.resalte('cement',0xe0dfd7,.022,l-.022,k*paso-.13,k*paso+.112,.018,.145)
        if(calle&&k>0){
          const a=torre&&!escalonada?l*.63:l*.09,e=l*.90,d=escalonada?k>=10?.52:k>=7?.87:1.17:baseGaraje?1.01:sur?.62:.70
          f.resalte('solid',escalonada?0x8b918d:torre?color:0xbebfb6,a,e,y-.29,y-.062,-.012,d)
          if(escalonada)bP.face('solid',[f.p(a,y-.29,-.012),f.p(a,y-.29,d),f.p(e,y-.29,d),f.p(e,y-.29,-.012)],0x8b918d)
          if(torre&&!escalonada)for(let u=a+.06;u<e-.034;u+=n===2?.17:.30)
            f.paño('steel',0x676f69,u,u+.026,y-.042,y+.53,d+.043)
          if(compacta){
            f.paño('glass',0x4b6061,a+.052,e-.052,y+.038,y+1.81,.083)
            f.paño('steel',0x63716d,(a+e)*.50-.022,(a+e)*.50+.022,y+.02,y+1.83,.111)
          }else f.paño('glass',0x778b86,a+.026,e-.026,y-.044,y+.48,d+.027)
          f.paño('steel',0x62716a,a,e,y+.48,y+.54,d+.052)
          if((baseGaraje&&k===2)||blanco){
            f.resalte('solid',0x9b9e91,a+.24,e-.25,y-.059,y+.14,d-.33,d-.06)
            for(let q=a+.37;q<e-.35;q+=n===2?.66:1.03){
              for(const r of [-.16,0,.16])
                b.rod('solid',0x768e4e,P(f.p(q,y+.118,d-.19)),P(f.p(q+r,y+.47,d-.23)),.051,.019,6)
            }
          }
        }
      }
      f.resalte('solid',baseGaraje?0xbdbeb3:color,.029,l-.03,k1*paso-.20,k1*paso+.27,.026,.18)
      if(torre&&calle&&k0===0){
        const a=l*.46
        f.paño('solid',escalonada?0x94715b:0xb1aca2,a,a+.49,1.16,1.45,.188)
      }
    }
    for(const tri of T.ShapeUtils.triangulateShape(planta.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>P([planta[i][0],k1*paso+.23,planta[i][1]])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0xaaa99e)
    }
  }
  if(baseGaraje){
    const y=pisos*paso+.26
    for(const x of [-252.85,-248.95,-245.05,-241.15]){
      for(const z of [91.86,94.00])
        b.rod('steel',0x767b77,P([x,y,z]),P([x,y+2.28,z]),.048,.048,8)
      b.rod('steel',0x767b77,P([x,y+2.28,91.86]),P([x,y+2.28,94]),.045,.045,8)
    }
    for(const z of [91.86,92.57,93.29,94])
      b.rod('steel',0x767b77,P([-253.05,y+2.29,z]),P([-240.95,y+2.29,z]),.045,.045,8)
  }
  if(blanco){
    for(const [x,z] of [[-265.27,74.9],[-260.84,72.7]]){
      const y=pisos*paso+.24
      b.rod('steel',0x7c837b,P([x,y,z]),P([x,y+1.24,z]),.022,.013,7)
      b.rod('steel',0x8d938c,P([x-.22,y+.92,z]),P([x+.22,y+.92,z]),.017,.017,6)
    }
  }
}

function jardinesP47Calle92(b,n){
  const segmentos=[[-304.8,-296.1,93.28],[-292.4,-286.4,93.24],[-274.2,-267.1,92.72],[-263.7,-255.3,92.71]]
  for(const [a,e,z] of segmentos){
    b.box('cement',0xa6a298,(a+e)*.50,.34,z,e-a,.29,.38,0)
    for(let x=a+.07;x<e-.03;x+=n===2?.14:.21)
      b.rod('steel',0x353a36,[x,.44,z],[x,1.70,z],.017,.017,7)
    for(const y of [.51,1.62])
      b.rod('steel',0x363d38,[a,y,z],[e,y,z],.028,.028,7)
    if(a<-280)for(let x=a+.27;x<e-.21;x+=.49)
      b.rod('solid',0x72814f,[x,.23,z-.57],[x+.047,.96,z-.61],.228,.146,8)
  }
  for(const [x,z] of [[-274.2,112.65],[-273.77,112.86],[-273.28,112.94]]){
    b.rod('solid',0x847a5d,[x,.17,z],[x+.18,.26,z-.052],.37,.22,7)
  }
}

function andénP46Calle92(b,n){
  const P=(x,y,z)=>[x,y,z+.011*(x+235)]
  for(const [a,e] of [[-253.64,-243.91],[-241.60,-238.11],[-234.83,-225.16]]){
    b.face('paving',[P(a,.272,95.26),P(a,.272,95.92),P(e,.272,95.92),P(e,.272,95.26)],0xad7665,
      [0,0,0,.49,(e-a)*.47,.49,(e-a)*.47,0])
    if(a>-235){
      b.box('cement',0xa5a298,...P((a+e)*.5,.30,93.05),e-a,.21,.73,-.011)
      b.box('solid',0x6c8050,...P((a+e)*.5,.55,93.05),e-a-.13,.32,.55,-.011)
      for(let x=a+.25;x<e-.19;x+=n===2?.43:.61)
        b.rod('solid',0x77864e,P(x,.65,93.03),P(x+.04,.79,93.05),.158,.132,8)
    }
  }
  const x=-235.87,z=94.87
  b.rod('steel',0x737d76,P(x,.21,z),P(x,6.86,z),.082,.047,9)
  b.rod('steel',0x737d76,P(x,6.86,z),P(x,7.02,z+1.17),.043,.033,8)
  b.box('steel',0xa1a8a2,...P(x,6.98,z+1.16),.36,.082,.21,-.011)
  const x2=-224.04,z2=93.76
  b.rod('steel',0xc9ceca,P(x2,.22,z2),P(x2,2.77,z2),.048,.035,8)
  b.rod('steel',0xd6ddd6,P(x2,2.74,z2),P(x2,2.88,z2-.43),.036,.029,7)
  b.box('steel',0xe1e5dd,...P(x2,2.84,z2-.44),.14,.071,.23,-.011)
  const señalX=-232.92,señalZ=108.91,paso=.272
  b.rod('steel',0x7b8179,P(señalX,.22,señalZ),P(señalX,2.74,señalZ),.039,.036,8)
  const diamante=[P(señalX-paso,2.48,señalZ),P(señalX,2.48+paso,señalZ),
    P(señalX+paso,2.48,señalZ),P(señalX,2.48-paso,señalZ)]
  b.face('solid',diamante,0xcaa24d);b.face('solid',diamante.slice().reverse(),0xcaa24d)
}


function andénP47Calle92(b){
  const tira=(a,e,z,Z,material,color,y)=>b.face(material,[[a,y,z],[a,y,Z],[e,y,Z],[e,y,z]],color,
    [0,0,0,(Z-z)*.6,(e-a)*.6,(Z-z)*.6,(e-a)*.6,0])
  for(const [a,e] of [[-284.0,-273.6],[-270.2,-257.3]])
    tira(a,e,96.02,96.59,'paving',0xaa7362,.283)
  const x=-265.08,z=94.61
  b.rod('cement',0x9b9b90,[x,.24,z],[x,6.96,z],.13,.078,9)
  b.rod('steel',0x515350,[x-.35,6.28,z],[x+.39,6.28,z],.031,.031,7)
  for(const q of [-.24,.28]){
    b.rod('steel',0x4b4d48,[x+q,6.39,z],[x+q-9.14,6.15,z+.13],.014,.014,6)
    b.rod('steel',0x4b4d48,[x+q-9.14,6.15,z+.13],[x+q-18.28,6.70,z+.25],.014,.014,6)
  }
  const poste=-278.71
  b.rod('steel',0x858982,[poste,.23,96.25],[poste,2.86,96.25],.043,.037,8)
  b.box('solid',0x30749f,poste,2.65,96.25,.09,.35,.31,0)
}

function accesoYParaderoP48Calle92(b,T,mats){
  const q=(x,z)=>[x,.272,z-.003*(x+304)]
  const linca=(a,e,z,Z,c)=>b.face('paving',[q(a,z),q(a,Z),q(e,Z),q(e,z)],c,[0,0,0,.82,(e-a)*.52,.82,(e-a)*.52,0])
  linca(-307.65,-292.83,93.67,94.85,0xa77564)
  linca(-304.30,-294.45,92.86,93.64,0x9b917c)
  for(const x of [-301.5,-299.08,-296.35,-294.81]){
    for(let j=0;j<6;j++){
      const θ=j*Math.PI/3
      b.rod('solid',0x677d59,[x,.28,93.29],[x+.29*Math.cos(θ),.53+.027*(j%2),93.29+.19*Math.sin(θ)],.071,.014,7)
    }
  }
  for(let i=0;i<5;i++){
    const a=-298.9+i*1.63,e=a+.83,z=98.38,d=98.83
    const marca=(x,z,X,Z)=>b.face('paint',[[x,.208,z-.043],[x,.208,z+.043],[X,.208,Z+.043],[X,.208,Z-.043]],0xcfcfc2)
    marca(a,z,e,d)
    marca(e,d,a+1.63,z)
  }
  linca(-303.89,-295.31,94.85,96.94,0xa7aaa2)
  b.face('solid',[q(-300.96,97.53),q(-300.96,97.65),q(-289.98,97.65),q(-289.98,97.53)],0xc7a34f)
  for(const x of [-305.19,-301.67,-293.79]){
    b.rod('steel',0x646d65,[x,.21,94.25],[x,.66,94.25],.071,.066,8)
    b.rod('solid',0xe3dac1,[x,.62,94.25],[x,.70,94.25],.075,.073,8)
  }
  b.rod('steel',0x727a74,[-297.8,.269,96.31],[-297.8,.291,96.31],.362,.362,17)
  const x=-291.47,z=96.53
  b.rod('steel',0x777f78,[x,.19,z],[x,2.92,z],.034,.029,8)
  b.box('solid',0x345882,x,2.62,z,.44,.55,.052,.022)
  if(mats&&typeof document!=='undefined'){
    const clave='SeñalSITPCalle92P48'
    if(!mats[clave]){
      const c=document.createElement('canvas');c.width=192;c.height=224
      const g=c.getContext('2d')
      g.fillStyle='#365f91';g.fillRect(0,0,192,224)
      g.fillStyle='#eeeee5';g.fillRect(22,18,148,119)
      g.fillStyle='#375882';g.fillRect(41,47,111,70)
      g.fillStyle='#eeeee5';g.fillRect(52,58,89,26)
      for(const x of [64,129]){
        g.beginPath();g.arc(x,110,10,0,Math.PI*2);g.fill()
      }
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
      mats[clave]=new T.MeshBasicMaterial({map})
    }
    b.face(clave,[[x+.209,2.36,z+.031],[x+.209,2.89,z+.031],[x-.209,2.89,z+.031],[x-.209,2.36,z+.031]],
      0xffffff,[1,0,1,1,0,1,0,0])
  }
  const a=-303.17,Z=116.09
  b.box('solid',0xaf5551,a,.77,Z,1.09,.72,.52,.024)
  b.box('steel',0x828984,a,1.19,Z,1.13,.112,.55,.024)
  for(const d of [-.39,.39]){
    b.rod('steel',0x4a514d,[a+d,.28,Z-.35],[a+d,.28,Z+.33],.173,.171,9)
    b.rod('solid',0xdddcd1,[a+d-.22,.16,Z+.51],[a+d-.13,.44,Z+.57],.164,.112,8)
  }
}


function ventaCalle92P50(T,mats){
  const clave='AvisoVentaP50Calle92'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=384;c.height=176
    const g=c.getContext('2d')
    g.fillStyle='#ede6df';g.fillRect(0,0,384,176)
    g.fillStyle='#ad433f';g.fillRect(0,14,384,108)
    g.fillStyle='#faf6ee';g.textAlign='left';g.textBaseline='middle'
    g.font='900 87px Arial, sans-serif';g.fillText('SE VEN…',18,75,350)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function frentesP50Calle92(b,[id,pisos,,huella],n,altura,T,mats){
  const torre=id===395091223,norte=id===710053195,crema=id===33438148
  const esquina=id===1343471308,anexo=id===283456484,ladrillo=norte||esquina
  const tono=ladrillo?0xb17659:torre?0x9da2a0:anexo?0xdcdcd4:0xe2d5bc
  const ring=esquina?huella.flatMap(([x,z],i)=>{
    if(x!==-415||z!==92)return [[x,z]]
    const a=huella[(i+huella.length-1)%huella.length],e=huella[(i+1)%huella.length]
    return [[x+(a[0]-x)*.081,z+(a[1]-z)*.081],[x+(e[0]-x)*.137,z+(e[1]-z)*.137]]
  }):huella
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const base=ring.reduce((s,p)=>s+altura(...p),0)/ring.length
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.04)),z]
  const bP={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const [cx,cz]=ring.reduce(([a,b],[x,z])=>[a+x/ring.length,b+z/ring.length],[0,0])
  const paso=3.08
  const niveles=torre?[[1,0,8],[.87,8,10],[.68,10,11]]:anexo?[[1,0,2]]:crema?[[1,0,4],[.78,4,5]]:[[1,0,pisos]]
  for(const [escala,k0,k1] of niveles){
    const curva=ring.map(([x,z])=>[cx+(x-cx)*escala,cz+(z-cz)*escala]),H=k1*paso+.18
    for(let i=0;i<curva.length;i++){
      const A=curva[i],B=curva[(i+giro+curva.length)%curva.length],f=plano(bP,A,B),l=f.L
      if(l<.08)continue
      f.paño('solid',tono,0,l,k0?k0*paso:-.24,H)
      if(l<2.12)continue
      const calle=crema||anexo?B[0]-A[0]>5:A[0]-B[0]>5
      if(ladrillo)for(let y=k0*paso+.20;y<H-.12;y+=n===2?.23:.46)
        f.paño('solid',0xbf9b83,.018,l-.018,y,y+.014,.014)
      if(anexo){
        if(calle){
          f.paño('solid',0x52594f,l*.07,l*.89,.31,2.79,.057)
          for(let u=l*.08;u<l*.88;u+=n===2?.16:.25)
            f.paño('steel',0x404843,u,u+.028,.32,2.72,.076)
          f.paño('solid',0x9d5046,l*.07,l*.89,.30,.49,.091)
          f.paño('solid',0x9d5046,l*.07,l*.89,2.63,2.78,.091)
        }
        f.resalte('solid',tono,.04,l-.04,H-.22,H+.03,.029,.124)
        continue
      }
      const fachadaEsquina=esquina&&(calle||B[1]-A[1]>5)
      if(calle&&!k0){
        if(norte){
          f.resalte('solid',tono,l*.45,l*.54,.21,H-.07,.027,.18)
          f.paño('glass',0x45534c,l*.58,l*.70,.27,2.49,.09)
          f.resalte('solid',0xaca99c,l*.55,l*.72,.18,.28,.024,.61)
          b.rod('steel',0x555c53,P(f.p(l*.71,2.16,.049)),P(f.p(l*.73,2.16,.31)),.025,.024,8)
          b.rod('solid',0xf0ede2,P(f.p(l*.73,2.15,.30)),P(f.p(l*.73,2.39,.30)),.133,.082,12)
        }
        if(crema||torre){
          for(let j=0;j<4;j++){
            const a=l*(.074+j*.218),e=a+l*.178
            f.paño('solid',crema?0xe4e0d4:0x5b6763,a,e,.28,2.63,.075)
            for(let y=.39;y<2.56;y+=.161)f.paño('steel',crema?0xa5a9a0:0x929b91,a+.028,e-.026,y,y+.022,.107)
          }
        }
      }
      for(let k=k0;k<k1;k++){
        const y=k*paso+.53,N=Math.max(1,Math.round(l/(ladrillo?3.9:3.16))),w=l/N
        if(k||!calle||ladrillo)for(let j=0;j<N;j++){
          const a=j*w+.27,e=(j+1)*w-.27
          if(e-a<.20||norte&&calle&&(a<l*.54&&e>l*.45||!k&&a<l*.71&&e>l*.56))continue
          f.paño('steel',crema?0xa6a79d:esquina&&j%3===2?0xaaa69a:0x4f5854,a,e,y,y+1.91,.048)
          f.paño(esquina?'solid':'glass',0x566962,a+.044,e-.043,y+.061,y+1.85,.073)
          if((norte&&calle||fachadaEsquina)&&!k){
            for(let x=a+.15;x<e-.15;x+=n===2?.29:.46){
              const p=(u,h)=>P(f.p(u,h,.123))
              const v=[p(x,y+1.17),p(x+.119,y+.88),p(x,y+.59),p(x-.119,y+.88)]
              for(let i=0;i<4;i++)b.rod('steel',0x444c46,v[i],v[(i+1)%4],.015,.015,7)
            }
          }
          if(norte&&calle&&(k===1||k===2)&&j===N-1&&e-a>.54){
            const m=ventaCalle92P50(T,mats),p=f.p
            if(m)bP.face(m,[p(a+.11,y+.31,.110),p(a+.11,y+.60,.110),p(a+.74,y+.60,.110),p(a+.74,y+.31,.110)],0xffffff,[1,0,1,1,0,1,0,0])
            else f.paño('solid',0xe5ddd5,a+.11,a+.74,y+.31,y+.60,.110)
          }
        }
        if(fachadaEsquina){
          const a=l*.15,e=l*.84
          if(k===k1-1)f.resalte('solid',tono,.04,l-.043,H-.26,H+.06,.025,.26)
          for(const x0 of [l*.03,l*.91])f.paño('solid',0xcabc9f,x0,x0+l*.041,y-.39,y+2.46,.087)
          if(k&&l>5){
            for(const [u,v] of [[a,l*.40],[l*.62,e]]){
              f.resalte('solid',tono,u,v,y-.32,y+.12,.018,.60)
              f.paño('steel',0x4e5450,u+.025,v-.024,y+.77,y+.82,.627)
              for(let x=u+.07;x<v-.05;x+=n===2?.15:.23)
                f.paño('steel',0x4e5450,x,x+.026,y+.11,y+.79,.625)
            }
          }
        }
        if(torre&&k){
          f.paño('solid',0x455254,.05,l-.058,y-.27,y+.104,.103)
          if((calle||A[1]-B[1]>9)&&l>7){
            const a=l*.43,e=l*.94,x=l*.22
            f.resalte('solid',0xa0a6a2,a,e,y-.34,y-.063,.029,.79)
            f.paño('glass',0x7c918e,a+.033,e-.035,y-.048,y+.54,.821)
            const p=α=>f.p(x+.37*Math.cos(α),y+1.41+.37*Math.sin(α),.138)
            for(let j=0;j<16;j++)
              bP.face('solid',[f.p(x,y+1.41,.138),p((j+1)*Math.PI/8),p(j*Math.PI/8)],0x465257)
          }
        }
        if(calle&&crema&&k){
          f.resalte('solid',tono,.13,l-.14,y-.35,y+.20,.028,.49)
          f.paño('steel',0x6d746b,.15,l-.16,y+.63,y+.69,.531)
        }
        if(calle&&norte&&k===1){
          f.resalte('solid',tono,l*.073,l*.427,y-.32,y-.077,.022,.66)
          f.paño('steel',0x454c46,l*.079,l*.422,y+.51,y+.55,.69)
          for(let x=l*.09;x<l*.418;x+=n===2?.14:.23)
            f.paño('steel',0x454c46,x,x+.024,y-.072,y+.54,.688)
        }
      }
    }
    for(const tri of T.ShapeUtils.triangulateShape(curva.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>P([curva[i][0],H,curva[i][1]])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0x9c9f97)
    }
  }
  if(crema)for(const [x,z,h] of [[-388.8,145.1,18.2],[-383.30,149.42,17.98]]){
    b.rod('steel',0x777f76,P([x,15.59,z]),P([x,h,z]),.030,.018,8)
    b.rod('steel',0x858a83,P([x-.66,h-.27,z]),P([x+.67,h-.27,z]),.015,.015,6)
    for(const u of [-.42,-.16,.16,.42])b.rod('steel',0x8e938a,P([x+u,h-.27,z-.18]),P([x+u,h-.27,z+.21]),.010,.010,6)
  }
  if(anexo){
    const y=2*paso+.18
    b.rod('steel',0x727a74,P([cx,y,cz]),P([cx,y+2.47,cz]),.036,.019,8)
  }
  if(norte){
    const y=pisos*paso+.16
    b.box('clay',tono,...P([-375.79,y+.71,78.12]),.83,1.42,.88,.01)
    b.box('cement',0x8e8573,...P([-375.79,y+1.46,78.12]),.95,.08,.99,.01)
  }
  if(crema){
    const y=5*paso+.19
    b.box('cement',0xbbaf94,...P([-385.93,y+.57,148.60]),3.82,1.14,3.06,.017)
  }
}

function antejardínP50Calle92(b,n){
  const q=(x,y,z)=>[x,y,z+.017*(x+374)]
  for(const [a,e] of [[-381.14,-376.49],[-371.64,-367.12]]){
    b.box('clay',0xb17659,...q((a+e)*.5,.43,91.98),e-a,.42,.85,-.017)
    b.box('solid',0x797954,...q((a+e)*.5,.65,91.98),e-a-.13,.058,.72,-.017)
    for(let x=a+.24;x<e-.2;x+=n===2?.27:.44){
      b.rod('solid',0x70864f,q(x,.63,92.03),q(x+.052,.90,92.02),.154,.099,8)
      if(x<a+(e-a)*.45)b.rod('solid',0xad6352,q(x,.83,92.09),q(x+.04,.96,92.09),.072,.044,7)
    }
  }
  for(const [a,e] of [[-380.68,-376.94],[-373.28,-366.43]])
    b.face('paving',[q(a,.286,96.10),q(a,.286,96.65),q(e,.286,96.65),q(e,.286,96.10)],0xa56e59,
      [0,0,0,.5,(e-a)*.61,.5,(e-a)*.61,0])
  b.face('paving',[q(-376.36,.287,92.18),q(-376.36,.284,96.03),q(-372.20,.284,96.03),q(-372.20,.287,92.18)],0xa7a39a,
    [0,0,0,2.55,2.1,2.55,2.1,0])
  b.rod('solid',0x62804c,q(-369.6,.65,91.88),q(-369.6,1.21,91.88),.331,.23,10)
  b.rod('solid',0x66854c,q(-369.6,1.15,91.88),q(-369.6,1.40,91.88),.32,.103,10)
  b.rod('steel',0x737971,q(-370.63,.278,96.40),q(-370.63,.291,96.40),.29,.29,15)
  b.rod('steel',0x777f77,q(-375.21,.23,112.44),q(-375.21,2.72,112.44),.038,.035,8)
  b.box('solid',0xe5e3d9,...q(-375.21,2.35,112.43),.28,.74,.038,.09)
}

function edificiosCarreraDiecinueveP49Calle92(b,[id,pisos,,ring],n,altura,T,mats){
  const blanco=id===202979741,sur=id===33438148||id===665593681,tono=blanco?0xe9e9e1:sur?0xd8c5a5:0xc6b294
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const base=ring.reduce((s,p)=>s+altura(...p),0)/ring.length
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.04)),z]
  const bP={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const centro=ring.reduce(([a,b],[x,z])=>[a+x/ring.length,b+z/ring.length],[0,0])
  const paso=3.08
  const escalones=sur?[[1,1,0,pisos]]:blanco?[[1,1,0,4],[.73,.72,4,5]]:[[1,1,0,3],[.88,.79,3,4],[.74,.69,4,5]]
  const borde=blanco?ring.map(([x,z])=>[centro[0]+(x-centro[0])*.96,centro[1]+(z-centro[1])*.95]):null
  for(const [u,v,k0,k1] of escalones){
    const curva=ring.map(([x,z])=>[centro[0]+(x-centro[0])*u,centro[1]+(z-centro[1])*v])
    for(let i=0;i<curva.length;i++){
      const A=curva[i],B=curva[(i+giro+curva.length)%curva.length],f=plano(bP,A,B),l=f.L
      if(l<.09)continue
      f.paño('solid',tono,0,l,k0?k0*paso:-.22,k1*paso+.17)
      if(l<2.3)continue
      const calle=sur?B[0]-A[0]>5:A[0]-B[0]>5
      if(calle&&k0===0&&!sur){
        const zócalo=blanco?0x8b654e:0xb3a287
        f.paño('solid',zócalo,l*.10,l*.91,.21,2.61,.065)
        f.paño('glass',0x4b5a52,l*.37,l*.62,.28,2.55,.086)
        for(let x=l*.11;x<l*.90;x+=n===2?.144:.269)
          if(x<l*.36||x>l*.63)f.paño('solid',0xa17f63,x,x+.046,.24,2.57,.084)
        if(blanco&&l>14){
          const m=nomenclaturaP47Calle92(T,mats,'19-36'),p=f.p,a=l*.652,e=a+.53,y=1.92
          if(m)bP.face(m,[p(a,y,.115),p(a,y+.154,.115),p(e,y+.154,.115),p(e,y,.115)],0xffffff,[1,0,1,1,0,1,0,0])
        }
      }
      for(let k=k0;k<k1;k++){
        if(!k&&calle&&!sur)continue
        const y=k*paso+.56,N=Math.max(1,Math.round(l/(sur?3.18:3.60))),w=l/N
        for(let j=0;j<N;j++){
          const a=j*w+(sur?.51:.24),e=(j+1)*w-(sur?.52:.25)
          if(e-a<.18)continue
          f.paño('steel',sur?0xddd9ce:0x555e58,a,e,y,y+1.88,.049)
          f.paño('glass',blanco&&k===1?0x4a7b68:sur?0x535e5b:0x546763,a+.044,e-.045,y+.06,y+1.82,.071)
        }
        if(calle||sur)f.resalte('solid',tono,.032,l-.034,y-.34,y-.06,.015,sur?.19:blanco?.42:.59)
      }
      if(blanco&&calle&&k0===4){
        const h=k0*paso+.20
        const limite=plano(bP,borde[i],borde[(i+giro+borde.length)%borde.length])
        const L=limite.L
        limite.paño('glass',0x789688,.12,L-.12,h,h+.79,.03)
        limite.paño('steel',0x68776c,.10,L-.10,h+.79,h+.84,.059)
        for(let a=.25;a<L-.22;a+=n===2?.88:1.36){
          limite.paño('steel',0x68776c,a,a+.029,h,h+.80,.061)
          b.rod('solid',0x607846,P(limite.p(a,h+.12,-.27)),P(limite.p(a+.11,h+.87,-.30)),.25,.145,8)
        }
      }
    }
    for(const tri of T.ShapeUtils.triangulateShape(curva.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>P([curva[i][0],k1*paso+.16,curva[i][1]])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0xa8aba0)
    }
  }
}

function acerasDiecinueveP49Calle92(b,n){
  const q=(x,y,z)=>[x,y,z-.0052*(x+339)]
  for(const [a,e] of [[-358.81,-345.85],[-344.30,-340.93],[-336.41,-326.72]]){
    for(let x=a+.18;x<e-.29;x+=.36){
      for(const [z,g] of [[94.87,1],[95.16,-1]]){
        const x0=x+(g<0?.18:0),z1=z+g*.13
        const pol=[q(x0,.298,z),q(x0+.20,.298,z1),q(x0+.32,.298,z1),q(x0+.12,.298,z)]
        if(g<0)pol.reverse()
        b.face('paving',pol,0xa56c59)
      }
    }
    b.box('cement',0xa4a193,...q((a+e)*.5,.36,91.33),e-a,.24,.68,.005)
    b.box('solid',0x6c7c48,...q((a+e)*.5,.59,91.37),e-a-.21,.30,.50,.005)
    b.box('solid',0x858b4e,...q((a+e)*.5,.77,91.37),e-a-.33,.13,.39,.005)
  }
  for(const x of [-340.14,-337.45]){
    b.rod('steel',0x414943,q(x,.28,93.28),q(x,1.07,93.28),.029,.029,8)
    b.rod('steel',0x414943,q(x,1.07,93.28),q(x,1.49,90.66),.030,.027,8)
  }
  for(const [x,z] of [[-333.10,96.68],[-352.79,96.21]]){
    b.rod('steel',0x777d72,q(x,.275,z),q(x,.287,z),.295,.295,14)
    for(let j=-2;j<=2;j++)
      b.rod('steel',0x535951,q(x-.186,.293,z+j*.076),q(x+.187,.293,z+j*.076),.012,.012,6)
  }
  for(const [x,z] of [[-350.54,90.57],[-327.68,90.77]]){
    b.rod('solid',0x68774f,q(x,.23,z),q(x+.042,1.44,z),.25,.145,8)
    b.rod('solid',0x718554,q(x+.04,1.26,z),q(x+.062,2.23,z),.158,.032,8)
  }
  for(const [a,e] of [[-337.19,-333.96],[-333.41,-330.76]]){
    b.rod('steel',0x3e4440,q(a,.97,90.42),q(e,.97,90.42),.030,.030,8)
    for(let x=a;x<e;x+=n===2?.14:.23)
      b.rod('steel',0x3e4440,q(x,.25,90.42),q(x,1.03,90.42),.018,.015,7)
  }
  b.rod('cement',0x97958b,q(-331.92,.26,93.40),q(-331.92,6.46,93.40),.123,.078,10)
  b.rod('steel',0x4b554e,q(-329.11,.29,94.74),q(-329.11,.96,94.74),.206,.173,12)
  b.rod('solid',0x525a51,q(-329.11,.96,94.74),q(-329.11,1.025,94.74),.199,.19,12)
  for(const [x,z] of [[-339.4,91.64],[-348.6,91.91],[-335.3,91.85]]){
    for(let k=0;k<8;k++){
      const a=k*Math.PI/4
      b.rod('solid',k%2?0x778958:0x586c48,q(x,.22,z),q(x+.27*Math.cos(a),.76,z+.27*Math.sin(a)),.052,.011,6)
    }
  }

}

function jardínEsquinaP51Calle92(b,n){
  const q=(x,y,z)=>[x,y,z-(x+418)*.009]
  for(const [a,e] of [[-431.42,-425.02],[-424.02,-417.42]]){
    b.box('clay',0xb17659,...q((a+e)*.5,.43,92.08),e-a,.43,.63,.009)
    b.box('solid',0x7f8257,...q((a+e)*.5,.654,92.08),e-a-.13,.055,.51,.009)
    for(let x=a+.19;x<e-.16;x+=n===2?.27:.48)
      b.rod('solid',0x798c4d,q(x,.66,92.08),q(x+.031,1.02,92.08),.19,.119,8)
    b.face('paving',[q(a,.271,94.41),q(a,.271,94.92),q(e,.271,94.92),q(e,.271,94.41)],
      0xac7761,[0,0,0,.51,e-a,.51,e-a,0])
  }
  for(const x of [-399.90,-399.17]){
    b.rod('steel',0x626d65,q(x,.28,92.88),q(x,1.05,92.88),.21,.197,12)
    b.rod('steel',0x747d73,q(x,1.046,92.88),q(x,1.114,92.88),.222,.206,12)
  }
  for(const [x,z] of [[-398.89,92.8],[-399.51,93.86]]){
    b.rod('solid',0x864f47,q(x,.32,z),q(x+.09,.83,z),.135,.096,8)
    b.rod('solid',0x82594a,q(x,.44,z),q(x-.16,.67,z-.16),.095,.049,8)
  }
}

function cruceDiecinueveBP51Calle92(b,T,mats){
  for(const [a,e,z] of [[-424.6,-415.2,95.52],[-398.46,-389.05,94.16]]){
    b.face('paving',[[a,.274,z],[a,.274,z+.49],[e,.274,z+.49],[e,.274,z]],0xb78675,[0,0,0,.45,7,.45,7,0])
  }
  b.box('steel',0x666e64,-415.98,.43,107.62,1.83,.27,.52,.018)
  b.box('solid',0x8a7155,-415.98,.61,107.62,1.92,.105,.57,.018)
  for(const [x,c] of [[-420.36,0xc7a84d],[-419.98,0x597d99],[-419.58,0xd8d4c5]]){
    b.rod('solid',c,[x,.25,110.43],[x,.64,110.43],.181,.164,9)
    b.rod('solid',0x787d72,[x-.087,.67,110.41],[x+.087,.67,110.41],.021,.021,7)
  }
  for(const [x,z] of [[-428.94,98.24],[-410.68,82.34],[-405.32,89.42]])
    b.rod('steel',0x646962,[x,.188,z],[x,.202,z],.28,.28,16)
  if(!mats||typeof document==='undefined')return
  for(const [nombre,x,z,rot] of [['CL. 92',-427.62,98.38,Math.PI],['Cra. 19b',-410.79,77.28,-Math.PI/2]]){
    const clave=nombre==='CL. 92'?'PinturaCalle92P51':'PinturaCarrera19BP51'
    if(!mats[clave]){
      const c=document.createElement('canvas')
      c.width=512;c.height=256
      const g=c.getContext('2d')
      g.textAlign='center';g.textBaseline='middle';g.font='700 136px Arial, sans-serif'
      g.fillStyle='#e1ded2';g.fillText(nombre,256,130,475)
      const mapa=new T.CanvasTexture(c)
      mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=4
      mats[clave]=new T.MeshBasicMaterial({map:mapa,alphaTest:.47})
    }
    const p=(a,v)=>[x+a*Math.cos(rot)-v*Math.sin(rot),.217,z+a*Math.sin(rot)+v*Math.cos(rot)]
    b.face(clave,[p(-2.09,-.83),p(-2.09,.83),p(2.09,.83),p(2.09,-.83)],0xffffff,[0,0,0,1,1,1,1,0])
  }
}

function residenciasP52Calle92(b,[id,pisos,,ring],n,altura,T,mats){
  const azul=id===557856902,grafito=id===382398162,gris=grafito||id===1868811596||id===1127529365,blanco=id===1510863576,torreAcceso=id===444073950,ocre=id===290311220||torreAcceso
  const torreNorte=torreAcceso||id===1117521433
  const volados=id===1726887532||id===1782723133,casaSur=id===245616944,beigeSur=id===1831254460
  const sur=azul||gris||blanco||id===1127529365||beigeSur||casaSur
  const tono=azul?0x526971:grafito?0x6f7470:gris?0xb7b9b5:blanco?0xe1e1d7:torreNorte?0x906a53:ocre?0xba9270:casaSur?0xcbbba1:beigeSur?0xb07457:sur?0xa57056:0xac7257
  const pórticoVecino=id===1782723133
  const material=azul||gris||blanco||ocre||torreNorte||casaSur||beigeSur||pórticoVecino?'solid':'clay'
  const ático=id===1305159439,estrecho=id===1726887532
  const paso=3.04,niveles=azul?9:torreNorte?9:ocre?pisos+1:ático?pisos-1:casaSur?5:beigeSur?7:pisos,H=niveles*paso+.19
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const [mx,mz]=ring.reduce(([x,z],p)=>[x+p[0]/ring.length,z+p[1]/ring.length],[0,0])
  const base=altura(mx,mz)
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.05)),z]
  const bP={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length],f=plano(bP,A,B),L=f.L
    if(L<.08)continue
    const calle=sur?B[0]-A[0]>3:A[0]-B[0]>4||ocre&&A[1]-B[1]>7
    const pórtico=ocre&&calle&&A[0]-B[0]>8
    f.paño(material,tono,0,L,pórtico?3.02:-.26,H)
    if(blanco)f.paño('solid',0xd2d3ca,.03,L-.03,.03,2.85,.022)
    if(L<2.25)continue
    if(ocre||torreNorte||beigeSur||pórticoVecino)for(let y=pórtico?3.10:.21;y<H-.15;y+=n===2?.24:.49){
      f.paño('solid',torreNorte?0xac8b73:beigeSur?0xc59579:ocre?0xcfb397:0xba937c,.04,L-.04,y,y+.013,.014)
    }
    if(estrecho&&calle){
      f.resalte('clay',tono,L*.07,L*.14,.10,H+.64,.021,.37)
      bP.face('clay',[f.p(L*.07,H+.59,.399),f.p(L*.099,H+1.13,.399),f.p(L*.14,H+.59,.399)],tono)
    }
    if(calle)f.resalte('solid',casaSur?0xa47d62:0x8b8678,.029,L-.033,-.22,.53,.008,.128)
    if(casaSur&&calle&&L>6){
      f.paño('steel',0xaab6a6,.20,L-.21,.22,2.69,.094)
      f.paño('glass',0x78918a,.24,L-.24,.36,2.57,.114)
      for(let u=.39;u<L-.35;u+=1.44)f.paño('steel',0x56655c,u,u+.049,.38,2.57,.153)
      if(L>11){
        const m=marcaMontecarloP56Calle92(T,mats),p=f.p,a=L*.334,e=L*.70
        f.resalte('solid',0xcbbba1,a-.11,e+.11,2.57,3.28,.056,.118)
        if(m)bP.face(m,[p(a,2.65,.189),p(a,3.21,.189),p(e,3.21,.189),p(e,2.65,.189)],0xffffff,[1,0,1,1,0,1,0,0])
      }
    }
    if(pórtico){
      f.paño('glass',0x505c5a,L*.20,L-.26,.23,2.77,-.73)
      for(let u=L*.20;u<L-.32;u+=1.34)
        f.paño('steel',0x454e48,u,u+.046,.23,2.77,-.695)
      for(const a of [.065,.183,.477,.744,.948])
        {
          f.resalte('solid',tono,L*a,L*a+.41,-.16,3.15,-.63,.77)
          for(let y=.20;y<2.82;y+=n===2?.15:.25)
            f.paño('solid',0xd1c0a6,L*a+.021,L*a+.396,y,y+.011,.792)
        }
      f.resalte('solid',tono,.02,L-.02,2.90,3.19,-.61,.91)
      f.paño('solid',0x353b37,L*.057,L*.175,.25,2.47,.045)
      for(let y=.34;y<2.45;y+=n===2?.11:.16)
        f.paño('steel',0x595f56,L*.06,L*.172,y,y+.029,.061)
      for(const u of [L*.31,L*.79])
        f.paño('solid',0x4c5352,u,u+.39,3.17,H-.07,.063)
      if(mats&&typeof document!=='undefined'){
        const m=placaResidencialP54Calle92(T,mats,torreAcceso),p=f.p
        const u=L*.29,e=u+(torreAcceso?1.12:.93)
        const y=torreAcceso?2.61:.48
        if(!torreAcceso)f.resalte('cement',0xa9a799,u-.08,e+.08,y-.16,y+.38,.25,.50)
        bP.face(m,[p(u,y,.782),p(u,y+.28,.782),p(e,y+.28,.782),p(e,y,.782)],0xffffff,[1,0,1,1,0,1,0,0])
        if(!torreAcceso){
          const v=placaParcialP54Calle92(T,mats,true),A=L*.355,E=A+.71
          bP.face(v,[p(A,1.91,-.638),p(A,2.23,-.638),p(E,2.23,-.638),p(E,1.91,-.638)],0xffffff,[1,0,1,1,0,1,0,0])
        }
      }
      b.rod('steel',0x57615b,P(f.p(L*.89,2.88,.25)),P(f.p(L*.93,2.81,.48)),.030,.027,8)
      b.rod('solid',0xd8d9ce,P(f.p(L*.93,2.79,.52)),P(f.p(L*.94,2.73,.58)),.070,.055,8)
    }
    if(calle&&id===1782723133){
      const a=L*.38,e=L*.63
      if(L>12&&mats&&typeof document!=='undefined'){
        const m=placaParcialP54Calle92(T,mats,false),p=f.p,A=L*.71,E=A+1.05
        f.resalte('solid',tono,A-.075,E+.068,1.02,1.62,.17,.282)
        bP.face(m,[p(A,1.08,.294),p(A,1.58,.294),p(E,1.58,.294),p(E,1.08,.294)],0xffffff,[1,0,1,1,0,1,0,0])
      }
      for(const [A,E] of [[.025,.32],[.685,.98]]){
        f.resalte('solid',tono,L*A,L*E,.14,.77,.15,.61)
        for(let Y=.24;Y<.75;Y+=.18)f.paño('solid',0xbc9a84,L*A+.03,L*E-.035,Y,Y+.012,.628)
      }
      f.paño('steel',0x454c44,a,e,.43,2.66,.137)
      for(let u=a+.18;u<e-.09;u+=.17)
        f.paño('steel',0x686d62,u,u+.026,.48,2.61,.158)
      for(let k=0;k<5;k++){
        const y=.22+k*.154,d=1.75-k*.27
        f.resalte('cement',0xa59c8d,a-.18,e+.17,y,y+.157,.087,d)
      }
      for(const u of [a-.16,e+.16])
        b.rod('steel',0x4b5650,P(f.p(u,.87,1.83)),P(f.p(u,1.68,.53)),.030,.030,8)
    }
    if(torreNorte){
      if(!pórtico){
        f.paño('solid',0x484641,.04,L-.04,.075,2.77,.025)
        f.paño('glass',0x4c5554,.18,L-.18,.32,2.57,.057)
      }
      for(let k=1;k<niveles;k++){
        const y=k*paso,divisiones=Math.max(1,Math.round(L/4)),w=L/divisiones
        for(let j=0;j<divisiones;j++){
          const a=j*w+.29,e=(j+1)*w-.29
          f.paño('steel',0xb2afa4,a,e,y+.88,y+2.45,.047)
          f.paño('glass',0x4f595b,a+.05,e-.05,y+.94,y+2.38,.070)
          if(e-a>1.2)f.paño('steel',0x9ea09a,(a+e)/2,(a+e)/2+.047,y+.93,y+2.40,.083)
        }
        if(L>5.8){
          const a=L*.06,e=L*.94,d=(k>=niveles-2?.69:1.04)
          f.resalte('solid',tono,a,e,y-.22,y+.10,.024,d)
          f.resalte('solid',tono,a+.046,e-.046,y+.10,y+.79,d-.145,d)
          f.paño('solid',0xac8b73,a+.05,e-.05,y+.53,y+.543,d+.005)
        }
      }
      f.resalte('solid',tono,.05,L-.05,H-.03,H+.54,.025,.24)
      continue
    }
    const N=Math.max(1,Math.round(L/(gris?2.70:sur?3.30:ocre?3.01:3.64))),w=L/N
    for(let k=0;k<niveles;k++){
      if((pórtico||casaSur&&calle)&&!k)continue
      const y=k*paso+.62
      for(let j=0;j<N;j++){
        const a=j*w+(gris?.49:.29),e=(j+1)*w-(gris?.50:.29)
        if(e-a<.22)continue
        f.paño('steel',azul?0x3c4a4d:0x555950,a,e,y,y+1.71,.046)
        f.paño(calle&&!k&&(!sur||casaSur||beigeSur)?'solid':'glass',azul?0x5a7681:0x556567,a+.052,e-.052,y+.053,y+1.66,.069)
        if(ocre&&j%4===2)f.paño('solid',0xc9c7b9,a+.065,e-.059,y+.07,y+1.65,.074)
        if(azul){
          f.paño('solid',0x54727f,a,e,y-.52,y+.05,.047)
          f.paño('steel',0x414e52,a,e,y-.11,y-.057,.085)
          continue
        }
        if(calle&&!k){
          for(let u=a+.16;u<e-.12;u+=n===2?.14:.24)
            f.paño('steel',0x48504a,u,u+.023,y+.048,y+1.65,.096)
          for(let h=y+.16;h<y+1.63;h+=n===2?.15:.23)
            f.paño('steel',0x48504a,a+.051,e-.053,h,h+.017,.098)
        }
        if((calle||beigeSur&&Math.abs(A[0]-B[0])>8)&&k&&!gris&&!casaSur&&(sur||ocre||j%2===0)){
          if(beigeSur){
            const d=k>=5?.91:1.22
            f.resalte('cement',0xa7a7a0,a-.094,e+.094,y-.33,y-.04,.019,d)
            f.resalte('cement',0xb0b0aa,a-.066,e+.066,y-.04,y+.61,d-.12,d)
            continue
          }
          const d=volados?.63:ocre?.92:sur?.62:j===0?.77:.58
          f.resalte(volados||blanco?'solid':material,tono,a-.13,e+.13,y-.28,y+.12,.012,d)
          f.paño('solid',ocre?0x505854:0x798a7d,a-.09,e+.08,y+.13,y+.66,d+.008)
          for(let u=a-.04;u<e+.05;u+=n===2?.145:.235)
            f.paño('steel',0x535c54,u,u+.023,y+.126,y+.70,d+.023)
          f.paño('steel',0x535d56,a-.09,e+.08,y+.70,y+.755,d+.044)
          for(let u=a-.03;u<e+.06;u+=.81)f.paño('steel',0x505c54,u,u+.024,y+.15,y+.716,d+.049)
        }
      }
      if(calle&&!azul)f.paño('solid',grafito?0x989b91:gris?0xd0d0c9:casaSur?0xd5c8ae:0xc4b5a1,.08,L-.08,y-.28,y-.19,.067)
      if(calle&&casaSur){
        f.resalte('solid',tono,.09,L-.09,y-.40,y-.09,.017,.223)
        f.paño('steel',0x565e55,.11,L-.11,y+.035,y+.122,.073)
      }
      if(calle&&volados&&k>0)
        f.resalte('solid',tono,.06,L-.06,y-.34,y-.25,.027,.41)

      if(ocre&&k>=niveles-2)
        f.resalte('solid',0xbba88c,.046,L-.05,y+2.11,y+2.21,.022,.26-(k-(niveles-2))*.07)
      if(calle&&(blanco||gris)&&k>0){
        f.paño('solid',grafito?0x92978e:0xd8d9d0,.05,L-.05,y-.34,y+.045,.104)
        f.paño('glass',grafito?0x4e5955:0x5c6b66,.10,L-.10,y+.15,y+1.61,.081)
        for(let u=.60;u<L-.20;u+=n===2?1.10:1.76)
          f.paño('steel',0x515b53,u,u+.034,y+.15,y+1.60,.111)
      }
    }
    if(calle&&!sur){
      f.paño('steel',0x505750,.05,L-.05,H+.60,H+.65,.06)
      for(let u=.14;u<L-.12;u+=n===2?.22:.36)
        f.paño('steel',0x535b54,u,u+.022,H,H+.63,.063)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa3a399)
  }
  if(torreAcceso){
    const x=-550.15,z=71.71
    b.box('solid',tono,...P([x,H+1.42,z]),8.42,2.84,14.21,0)
    b.box('glass',0x536361,...P([x-4.238,H+1.48,z]),.081,1.58,12.51,0)
    b.box('solid',tono,...P([x,H+2.88,z]),8.63,.15,14.40,0)
    for(let u=z-6.07;u<z+6.10;u+=1.21)
      b.rod('steel',0x596157,P([x-4.291,H+.67,u]),P([x-4.291,H+2.30,u]),.032,.030,8)
  }else if(ático){
    const y=H+1.31,z=mz+1.41
    b.box('glass',0x687f7e,...P([mx,y,z]),11.05,2.45,7.64,.004)
    b.box('cement',0x999e95,...P([mx,H+2.59,z]),11.32,.135,7.91,.004)
    for(let x=mx-5.36;x<mx+5.38;x+=1.72)
      b.rod('steel',0x58635b,P([x,H+.10,z+3.83]),P([x,H+2.52,z+3.83]),.036,.036,8)
  }else if(!sur){
    b.box(material,tono,...P([mx,H+.62,mz+1.31]),4.67,1.24,4.19,.004)
    b.box('cement',0x9b9e93,...P([mx,H+1.28,mz+1.31]),4.75,.084,4.24,.004)
  }
  if(casaSur){
    const z=mz+1.4
    b.box('solid',tono,...P([mx,H+1.39,z]),10.25,2.78,7.84,.012)
    b.box('cement',0xa5a497,...P([mx,H+2.81,z]),10.52,.092,8.09,.012)
    for(let x=mx-4.41;x<mx+4.43;x+=n===2?.27:.42)
      b.rod('steel',0x6b746a,P([x,H,z-4.68]),P([x,H+1.04,z-4.68]),.024,.024,7)
    b.rod('steel',0x6b746a,P([mx-4.41,H+1.03,z-4.68]),P([mx+4.42,H+1.03,z-4.68]),.028,.028,7)
  }
  if(beigeSur){
    b.box('solid',tono,...P([mx,H+.52,mz]),7.1,1.04,4.5,0)
    b.box('cement',0xa4a59d,...P([mx,H+1.09,mz]),7.22,.11,4.63,0)
    for(const x of [mx-2.83,mx+2.63]){
      b.rod('steel',0x777e74,P([x,H,mz]),P([x,H+2.31,mz]),.033,.021,8)
      b.rod('steel',0x777e74,P([x-.44,H+2.05,mz]),P([x+.58,H+2.05,mz]),.021,.021,7)
    }
  }
  if(id===1782723133){
    const z=Math.max(...ring.map(p=>p[1]))-.11
    for(let x=mx-3.0;x<mx+1.91;x+=n===2?.24:.40){
      b.rod('solid',0x65774a,P([x,H+.26,z]),P([x+.09,H-.22,z+.27]),.113,.084,7)
      b.rod('solid',0x718451,P([x+.09,H-.22,z+.27]),P([x+.13,H-.76,z+.30]),.08,.03,7)
    }
  }

}

function bordeP52Calle92(b,n){
  const q=(x,y,z)=>[x,y,z+(x+444)*.005]
  for(const [a,e] of [[-460.56,-454.3],[-450.8,-444.4],[-441.9,-436.17]]){
    b.box('clay',0xb37659,...q((a+e)*.5,.31,92.21),e-a,.23,.52,-.005)
    b.box('solid',0x718253,...q((a+e)*.5,.43,92.19),e-a-.15,.064,.44,-.005)
    for(let x=a+.19;x<e-.13;x+=n===2?.29:.49)
      b.rod('solid',0x768950,q(x,.42,92.21),q(x+.037,.69,92.18),.158,.081,8)
    b.face('paving',[q(a,.272,94.02),q(a,.272,94.54),q(e,.272,94.54),q(e,.272,94.02)],0xaa7764,
      [0,0,0,.52,e-a,.52,e-a,0])
  }
  for(const x of [-445.8,-445.19]){
    b.rod('steel',0x686f67,q(x,.29,94.72),q(x,.94,94.72),.184,.204,12)
    b.rod('steel',0x888a82,q(x,.94,94.72),q(x,1.02,94.72),.210,.198,12)
  }
  b.rod('steel',0x5a625a,q(-446.08,.48,94.72),q(-444.91,.48,94.72),.033,.033,8)
  const x=-443.22,z=110.42
  b.rod('steel',0x747b6b,[x,.08,z],[x,.098,z],.296,.296,16)
  b.rod('steel',0x5c6458,[x-.18,.102,z],[x+.18,.102,z],.018,.018,7)
  const X=-449.11,Z=94.95
  b.rod('cement',0x9b9c93,q(X,.23,Z),q(X,7.12,Z),.110,.064,9)
  b.rod('steel',0x6d746b,q(X-.49,6.7,Z),q(X+.47,6.7,Z),.030,.028,8)
  for(const z of [Z-.11,Z+.13])for(const [a,e] of [[-461.13,-449.13],[-449.09,-434.35]]){
    b.rod('steel',0x51554e,q(a,6.66,z),q((a+e)*.5,6.27,z+.10),.012,.012,6)
    b.rod('steel',0x51554e,q((a+e)*.5,6.27,z+.10),q(e,6.66,z),.012,.012,6)
  }
  for(const x of [-457.29,-448.37,-438.26]){
    const z=92.53
    b.rod('solid',0x796951,q(x,.22,z),q(x+.07,1.65,z),.061,.036,8)
    for(let i=0;i<(n===2?9:6);i++){
      const a=i*2.39996
      b.rod('solid',0x6e894f,q(x+.07,1.65,z),q(x+.69*Math.cos(a),1.41+.20*Math.sin(a),z+.68*Math.sin(a)),.101,.024,7)
    }
  }
}

function jardinesP53Calle92(b,n,T,mats){
  const q=(x,y,z)=>[x,y,z-(x+479)*.0045]
  for(const [a,e] of [[-501.1,-486.25],[-481.6,-472.53]])
    for(const [z,Z] of [[93.03,93.64],[94.45,95.07]]){
      const pol=[q(a,.285,z),q(a,.285,Z),q(e,.285,Z),q(e,.285,z)]
      b.face('paving',pol,0xad7866,[0,0,0,Z-z,e-a,Z-z,e-a,0])
    }
  const puntos=[[-485.8,93.50],[-484.6,93.26],[-483.65,92.68],[-483.14,91.85],[-483.03,90.96]]
  for(let j=1;j<puntos.length;j++){
    const [a,z]=puntos[j-1],[e,Z]=puntos[j]
    const y=.31+(j-1)*.095,h=.31+j*.095
    const muro=[q(a,y,z),q(a,y+.38,z),q(e,h+.38,Z),q(e,h,Z)]
    b.face('solid',muro,0xaa725c);b.face('solid',muro.slice().reverse(),0xaa725c)
    const acceso=[q(a,y,z),q(a,y,z-1.68),q(e,h,Z-1.68),q(e,h,Z)]
    b.face('cement',acceso.slice().reverse(),0x96968c)
    b.rod('solid',0xb6826a,q(a,y+.38,z),q(e,h+.38,Z),.046,.046,8)
  }
  b.rod('steel',0x585f54,q(-477.83,.28,94.06),q(-477.83,1.08,94.06),.042,.033,8)
  b.rod('solid',0xdcd5b6,q(-477.83,1.08,94.06),q(-477.83,1.26,94.06),.098,.080,10)
  for(const [x,z,h] of [[-494.32,92.18,2.01],[-472.97,92.25,1.69]]){
    b.rod('solid',0x796f57,q(x,.32,z),q(x+.09,h,z),.085,.049,8)
    for(let j=0;j<7;j++){
      const a=j*2.39996
      b.rod('solid',0x6a814b,q(x+.09,h,z),q(x+.55*Math.cos(a),h-.32,z+.54*Math.sin(a)),.105,.022,7)
    }
  }
  for(const x of [-497.45,-490.88,-474.61]){
    for(let k=0;k<6;k++){
      const a=k*2.39996
      b.rod('solid',0x5e7f4b,q(x,.32,92.45),q(x+.35*Math.cos(a),.63,92.45+.32*Math.sin(a)),.056,.013,7)
    }
  }
  for(const [x,z,h] of [[-469.2,112.82,3.42],[-466.02,112.61,3.05]]){
    b.rod('solid',0x746d58,[x,.17,z],[x,h,z],.069,.031,8)
    for(const [y,w] of [[.41,.58],[.55,.48],[.68,.38],[.81,.26],[.93,.15]])
      b.rod('solid',0x5d754d,[x,h*y-.28,z],[x,h*y+.41,z],w,.038,9)
  }
  for(const [x,z] of [[-476.3,102.54],[-474.3,102.2]]){
    b.rod('steel',0x71756d,q(x,.198,z),q(x,.217,z),.30,.30,17)
    for(const d of [-.12,0,.12])
      b.rod('steel',0x51564f,q(x-.21,.220,z+d),q(x+.21,.220,z+d),.012,.012,6)
  }
  for(const [a,e] of [[-501.31,-496.27],[-494.82,-488.43],[-486.13,-480.42],[-477.22,-472.42]]){
    b.box('clay',0xac7257,...q((a+e)*.5,.31,91.98),e-a,.25,.63,.0045)
    b.box('grass',0x73824d,...q((a+e)*.5,.444,91.98),e-a-.13,.041,.46,.0045)
    b.face('paving',[q(a,.272,93.84),q(a,.272,94.45),q(e,.272,94.45),q(e,.272,93.84)],
      0xa97460,[0,0,0,.61,e-a,.61,e-a,0])
    for(const x of [a+.34,e-.32]){
      for(let j=0;j<(n===2?8:6);j++){
        const t=j*2.39996
        b.rod('solid',0x687c4b,q(x,.44,91.99),q(x+.24*Math.cos(t),.82,91.99+.24*Math.sin(t)),.046,.010,5)
      }
    }
  }
  for(const x of [-480.78,-480.16]){
    b.rod('steel',0x59675d,q(x,.28,94.52),q(x,.94,94.52),.19,.206,10)
    b.rod('steel',0x848b80,q(x,.944,94.52),q(x,1.016,94.52),.212,.204,10)
  }
  b.rod('steel',0x59675d,q(-480.95,.45,94.52),q(-480.00,.45,94.52),.044,.044,8)
  b.rod('solid',0x6b7b4d,q(-491.62,.44,92.10),q(-491.60,1.17,92.10),.215,.290,12)
  b.rod('solid',0x6b7b4d,q(-491.60,1.11,92.10),q(-491.58,1.49,92.10),.284,.120,12)
  b.rod('steel',0x727970,q(-481.23,.19,110.01),q(-481.23,.207,110.01),.29,.29,16)
  if(!mats||typeof document==='undefined')return
  const clave='EsténCL92P53'
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=512;c.height=200
    const g=c.getContext('2d')
    g.fillStyle='#e5e1d5';g.textAlign='center';g.textBaseline='middle'
    g.font='800 132px Arial, sans-serif';g.fillText('CL. 92',256,101,484)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.45})
  }
  b.face(clave,[q(-489.24,.217,98.92),q(-489.24,.217,100.12),q(-485.95,.217,100.12),q(-485.95,.217,98.92)],
    0xffffff,[0,0,0,1,1,1,1,0])
}

function placaResidencialP54Calle92(T,mats,torreAcceso=false){
  const m=torreAcceso?'Nomenclatura19C90P55':'Nomenclatura19C84P54'
  if(!mats[m]){
    const c=document.createElement('canvas');c.width=512;c.height=145
    const g=c.getContext('2d')
    if(!torreAcceso){g.fillStyle='#b2ac9f';g.fillRect(0,0,512,145)}
    g.fillStyle=torreAcceso?'#ece8db':'#4a4840';g.font='700 98px Arial, sans-serif'
    g.textBaseline='middle';g.textAlign='center';g.fillText(torreAcceso?'19C-90':'19C-84',256,77,469)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    mats[m]=new T.MeshBasicMaterial({map,transparent:torreAcceso})
  }
  return m
}

function placaParcialP54Calle92(T,mats,metal){
  const m=metal?'Letras92P54':'Calle92NomenclaturaParcialP54'
  if(!mats[m]){
    const c=document.createElement('canvas');c.width=512;c.height=244
    const g=c.getContext('2d')
    g.textBaseline='middle';g.textAlign='center'
    if(metal){
      g.font='700 170px Arial, sans-serif'
      g.fillStyle='#4d5149';g.fillText('92',320,129)
      g.fillStyle='#d0ccc0';g.fillText('92',314,124)
    }else{
      g.fillStyle='#c0b8a7';g.fillRect(0,0,512,244)
      g.fillStyle='#3d413a';g.font='700 90px Arial, sans-serif'
      g.fillText('CALLE 92',256,66,458)
      g.font='600 65px Arial, sans-serif';g.fillText('Nº 19C-',256,171,450)
    }
    const map=new T.CanvasTexture(c)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[m]=new T.MeshBasicMaterial({map,transparent:metal})
  }
  return m
}

function jardínP54Calle92(b,n){
  const p=(x,y,z)=>[x,y,z+.113*(x+514)]
  for(const [a,e,z] of [[-530.35,-525.51,92.13],[-523.18,-518.90,92.13],[-517.83,-514.13,92.58]]){
    b.box('clay',0xb79d7d,...p((a+e)*.5,.32,z),e-a,.25,.88,.113)
    b.box('grass',0x6f824e,...p((a+e)*.5,.458,z),e-a-.14,.049,.74,.113)
    for(let x=a+.33;x<e-.21;x+=n===2?.45:.68){
      const h=(x-a)%1.7+.79
      b.rod('solid',0x737157,p(x,.46,z),p(x+.05,h,z),.044,.032,8)
      for(let k=0;k<(n===2?10:8);k++){
        const t=k*2.39996
        b.rod('solid',0x657c46,p(x+.047,h,z),p(x+.54*Math.cos(t),h-.12,z+.42*Math.sin(t)),.087,.024,7)
      }
    }
  }
  for(const [a,e] of [[-530.11,-526.25],[-523.81,-518.14],[-516.85,-513.14]]){
    b.face('paving',[p(a,.270,97.45),p(a,.270,98.03),p(e,.270,98.03),p(e,.270,97.45)],0xa97663,
      [0,0,0,.58,e-a,.58,e-a,0])
  }
  const x=-512.72,z=97.72
  b.rod('solid',0xb04640,p(x,.25,z),p(x,.83,z),.112,.092,12)
  b.rod('solid',0xc2574a,p(x,.78,z),p(x,.92,z),.13,.09,11)
  b.rod('solid',0xa13e37,p(x-.177,.58,z),p(x+.166,.58,z),.048,.048,8)
  b.face('cement',[p(-514.13,.224,93.30),p(-514.13,.263,96.92),p(-510.71,.263,96.92),p(-510.71,.224,93.30)],0xada99c)
  b.rod('steel',0x727b73,p(-513.65,.22,95.18),p(-513.65,.94,95.18),.058,.052,8)
  for(const [x,z] of [[-521.67,97.56],[-514.74,97.41]]){
    b.rod('steel',0x8a8b80,p(x,.267,z),p(x,.279,z),.26,.26,15)
    b.rod('steel',0x60695f,p(x-.16,.285,z),p(x+.17,.285,z),.017,.017,7)
  }
  for(const [x,z] of [[-524.2,111.94],[-516.9,112.35],[-509.4,112.8]]){
    const q=a=>[x+.74*Math.cos(a),.228,z+.38*Math.sin(a)]
    for(let k=0;k<8;k++)b.face('solid',[[x,.228,z],q((k+1)*Math.PI/4),q(k*Math.PI/4)],0x857555)
  }
}

function accesoPuenteP55Calle92(b,n){
  const q=(x,y,z)=>[x,y,z+.115*(x+550)]
  for(const [a,e] of [[-559.10,-555.31],[-551.17,-546.82]]){
    b.box('clay',0xba9270,...q((a+e)*.5,.41,92.24),e-a,.35,.91,.114)
    b.box('grass',0x788653,...q((a+e)*.5,.598,92.24),e-a-.15,.046,.75,.114)
    for(let x=a+.24;x<e-.13;x+=n===2?.29:.46){
      b.rod('solid',0x637b49,q(x,.59,92.22),q(x+.039,.95,92.19),.206,.104,8)
    }
  }
  for(let k=0;k<5;k++){
    const y=.20+k*.145
    b.box('clay',0xba9270,...q(-553.30,y,92.65-k*.29),2.41,.162,1.45-k*.20,.114)
  }
  for(const [a,e] of [[-559.08,-555.45],[-551.51,-545.96]]){
    b.face('paving',[q(a,.282,94.07),q(a,.282,94.73),q(e,.282,94.73),q(e,.282,94.07)],
      0xb38269,[0,0,0,.65,e-a,.65,e-a,0])
  }
  for(const x of [-554.45,-552.19])
    b.rod('steel',0x778176,q(x,.27,94.61),q(x,.83,94.61),.044,.038,8)
  b.box('cement',0xa2a599,...q(-553.92,.41,102.24),.88,.54,.54,.114)
  for(const x of [-567.84,-566.38,-564.75]){
    b.rod('steel',0x545e53,[x,.23,109.10],[x,.86,109.10],.058,.048,8)
    for(const y of [.35,.61])b.rod('solid',0xc4a24d,[x,y,109.10],[x,y+.10,109.10],.060,.057,8)
  }
  for(const x of [-557.72,-549.58]){
    const z=92.19
    for(let j=0;j<(n===2?8:6);j++){
      const a=j*2.39996
      b.rod('solid',0x627d49,q(x,.58,z),q(x+.34*Math.cos(a),1.13+.17*Math.sin(a),z+.30*Math.sin(a)),.091,.021,8)
    }
  }
  for(let j=0;j<6;j++){
    const x=-555.66+j*.83
    b.face('paint',[q(x,.217,99.05),q(x,.217,100.10),q(x+.33,.217,100.10),q(x+.33,.217,99.05)],
      j%2?0xc1bcaf:0xcdc6b9)
  }
}

function marcaMontecarloP56Calle92(T,mats){
  const clave='MontecarloP56Calle92'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=1536;c.height=256
    const g=c.getContext('2d')
    g.fillStyle='#292925';g.textAlign='center';g.textBaseline='middle'
    g.font='600 178px Arial, sans-serif';g.fillText('MONTECARLO',768,132,1456)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=12
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.40})
  }
  return clave
}

function bordeRampaP56Calle92(b,n,T,mats){
  const x=-595.453,z=105.49+.351
  if(mats&&typeof document!=='undefined'){
    const clave='GrafitiPilaP56Calle92'
    if(!mats[clave]){
      const c=document.createElement('canvas');c.width=256;c.height=308
      const g=c.getContext('2d')
      g.lineWidth=21;g.strokeStyle='#62696b';g.lineCap='round';g.lineJoin='round'
      g.beginPath();g.moveTo(43,200);g.quadraticCurveTo(69,62,105,148)
      g.bezierCurveTo(177,265,154,94,217,134);g.lineTo(208,228);g.stroke()
      g.strokeStyle='#a16961';g.lineWidth=10;g.beginPath()
      g.moveTo(42,248);g.quadraticCurveTo(137,199,211,231);g.stroke()
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
      mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.45})
    }
    b.face(clave,[[x+.27,.59,z],[x+.27,1.42,z],[x-.27,1.42,z],[x-.27,.59,z]],0xffffff,[1,0,1,1,0,1,0,0])
  }
  const q=(x,y,z)=>[x,y,z+.092*(x+568)]
  for(const [a,e] of [[-572.31,-568.27],[-565.74,-560.71]]){
    b.face('paving',[q(a,.277,94.38),q(a,.277,94.96),q(e,.277,94.96),q(e,.277,94.38)],
      0xb2846c,[0,0,0,.58,e-a,.58,e-a,0])
    for(let x=a+.35;x<e-.27;x+=n===2?.39:.65)
      b.rod('solid',0x69804e,q(x,.27,92.82),q(x+.043,.67,92.82),.204,.126,8)
  }
  const X=-562.11,Z=95.24
  b.rod('steel',0x778176,q(X,.26,Z),q(X,.92,Z),.185,.182,11)
  b.rod('steel',0x899188,q(X,.88,Z),q(X,1.01,Z),.196,.189,11)
  b.rod('steel',0x7e887d,q(-568.17,.24,95.2),q(-568.17,5.86,95.2),.074,.044,8)
  b.rod('steel',0x727e73,q(-568.17,5.78,95.2),q(-568.17,5.83,96.31),.032,.026,8)
  b.box('steel',0x9b9f95,...q(-568.17,5.78,96.31),.24,.098,.29,.093)
}

function grafitiPasarelaP57Calle92(T,mats){
  const clave='GrafitiPasarelaP57Calle92'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=896;c.height=160
    const g=c.getContext('2d')
    g.textBaseline='middle';g.textAlign='center';g.lineJoin='round'
    for(const [x,y,giro,nombre,color] of [[217,85,-.08,'TOPO','#a06056'],[658,83,.055,'BUCK','#616d73']]){
      g.save();g.translate(x,y);g.rotate(giro)
      g.strokeStyle='#d9d3c6';g.lineWidth=10;g.fillStyle=color
      g.font='italic 900 94px Arial, sans-serif';g.strokeText(nombre,0,0,365);g.fillText(nombre,0,0,365)
      g.restore()
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=6
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.46})
  }
  return clave
}

function pasoElevadoP57Calle92(b,n,altura,T,mats){
  const referencia=[[-660.53,42.68],[-657.84,51.68],[-625.92,95.3],[-620.05,98.42],[-607.24,103.52]]
  const cima=Math.max(...referencia.map(([x,z])=>altura(x,z)+5.72))
  const nodos=[[-616.137,100.496,.981],[-618.704,99.131,1],[-620.047,98.418,1]]
  const m=grafitiPasarelaP57Calle92(T,mats)
  for(let j=1;j<nodos.length;j++){
    const [x,z,k]=nodos[j-1],[X,Z,K]=nodos[j],L=Math.hypot(X-x,Z-z)
    const p=(u,d,h)=>{
      const a=x+(X-x)*u,e=z+(Z-z)*u,nx=a+(Z-z)*d/L,nz=e-(X-x)*d/L
      const base=altura(a,e)+.32,f=k+(K-k)*u
      return [nx,base+(Math.max(base,cima)-base)*f+.008+h-altura(nx,nz),nz]
    }
    if(m){
      const desde=(j-1)*.5,hasta=j*.5
      b.face(m,[p(.06,1.46,-.322),p(.06,1.46,-.047),p(.94,1.46,-.047),p(.94,1.46,-.322)],
        0xffffff,[hasta,0,hasta,1,desde,1,desde,0])
    }
    for(const d of [-1.36,1.36])
      b.rod('steel',0xa79963,p(.07,d,1.095),p(.96,d,1.095),.029,.029,8)
  }
  const x=-623.31,z=105.72,y=11.02+altura(-625.8,105.25)-altura(x,z)
  b.box('steel',0x8b8b82,x,y,z,.72,.16,.38,.070)
  b.box('solid',0xcdc8ac,x,y-.086,z,.55,.031,.26,.070)
  for(const [u,v] of [[-.29,-.12],[.29,.12]])
    b.rod('steel',0x686e65,[x+u,y+.065,z+v],[x+u,y+.28,z+v],.023,.023,8)

  const X=-615.12,Z=124.67
  for(const a of [-.77,.77])for(const e of [-.62,.62])
    b.rod('steel',0x777f74,[X+a,.24,Z+e],[X+a,2.53,Z+e],.033,.030,8)
  for(const d of [-1,1]){
    const v=[[X-.82,2.53,Z+d*.70],[X-.82,2.79,Z],[X+.82,2.79,Z],[X+.82,2.53,Z+d*.70]]
    b.face('solid',v,0x618054);b.face('solid',v.slice().reverse(),0x618054)
  }
  b.box('solid',0x677862,X,.67,Z+.59,1.45,.79,.055,0)
  b.box('steel',0x657065,X,1.47,Z+.61,1.46,.10,.18,0)
  for(const dx of [-1.31,0,1.31]){
    const x=X+dx,z=Z+1.08
    b.rod('steel',0x687269,[x,.24,z],[x,.67,z],.054,.048,8)
    b.rod('solid',0xb5a05c,[x,.66,z],[x,.72,z],.048,.041,8)
  }
  b.rod('steel',0x82897c,[-609.13,.25,121.77],[-609.13,2.79,121.77],.035,.030,8)
  b.box('solid',0xdddcd1,-609.13,2.55,121.77,.32,.41,.056,.03)
  for(const [a,e] of [[-594.87,-588.77],[-605.88,-598.78]])
    b.face('paving',[[a,.273,119.36],[a,.273,120.05],[e,.273,120.05],[e,.273,119.36]],0xa97967,
      [0,0,0,.69,e-a,.69,e-a,0])
}

function paralelaP58Calle92(b,[,,,ring],n,altura,T){
  const ladrillo=0xa46f53,paso=3.04,niveles=12,H=niveles*paso+.23
  const [cx,cz]=ring.reduce(([x,z],p)=>[x+p[0]/ring.length,z+p[1]/ring.length],[0,0])
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const base=altura(cx,cz)
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.08)),z]
  const B={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const A=ring[i],E=ring[(i+giro+ring.length)%ring.length],f=plano(B,A,E),L=f.L
    if(L<.1)continue
    f.paño('clay',ladrillo,0,L,-.22,H)
    f.resalte('clay',ladrillo,.04,L-.04,H-.07,H+.35,.026,.117)
    if(L<1.9)continue
    const columnas=Math.max(1,Math.round(L/3.56)),ancho=L/columnas
    for(let k=0;k<niveles;k++){
      const y=k*paso
      for(let j=0;j<columnas;j++){
        const a=j*ancho+ancho*.17,e=(j+1)*ancho-ancho*.17
        f.paño('steel',0x504c44,a,e,y+.69,y+2.69,.052)
        f.paño('glass',0x495b5b,a+.053,e-.053,y+.76,y+2.63,.082)
        if(n===2)f.paño('steel',0x8c8c7e,(a+e)*.50-.019,(a+e)*.50+.019,y+.77,y+2.63,.096)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x999c8d)
  }
}

function bordesIntercambioP58Calle92(b,altura,T,mats){
  const clave='GrafitiRamalP58Calle92'
  if(mats&&typeof document!=='undefined'&&!mats[clave]){
    const lienzo=document.createElement('canvas');lienzo.width=1024;lienzo.height=192
    const g=lienzo.getContext('2d');g.lineCap='round';g.lineJoin='round'
    const tinta=[
      {color:'#526d99',trazo:[[32,134],[52,44],[92,24],[127,92],[177,34],[225,29],[243,123],[212,152],[180,102],[135,166],[106,162],[76,96],[72,154]]},
      {color:'#eeeae0',trazo:[[245,140],[279,108],[262,51],[302,30],[341,88],[378,27],[415,56],[397,124],[424,165],[373,169],[337,117],[322,159],[275,176]]},
      {color:'#6586ad',trazo:[[479,124],[443,69],[471,42],[512,60],[554,23],[607,56],[575,119],[634,107],[619,159],[532,173],[501,146]]},
      {color:'#e5e0d1',trazo:[[716,30],[752,38],[755,112],[796,46],[842,26],[861,90],[924,48],[966,87],[929,147],[878,166],[843,111],[821,166],[768,174],[734,126],[692,158],[672,118]]}
    ]
    for(const {color,trazo} of tinta){
      g.beginPath();g.moveTo(...trazo[0])
      for(const p of trazo.slice(1))g.lineTo(...p)
      g.closePath()
      g.strokeStyle='#222c32';g.lineWidth=13;g.stroke()
      g.fillStyle=color;g.fill()
    }
    g.strokeStyle='#f1ece2';g.lineWidth=6
    for(const [x,a,e] of [[80,43,99],[186,50,105],[485,63,116],[783,78,124]]){
      g.beginPath();g.moveTo(x,a);g.lineTo(x+23,e);g.stroke()
    }
    const map=new T.CanvasTexture(lienzo);map.colorSpace=T.SRGBColorSpace;map.anisotropy=6
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.46})
  }
  const ramal=[[-635.697,95.49,5.16],[-638.583,93.12,5.429],[-641.47,90.75,5.667],[-643.987,87.997,5.87],[-646.503,85.243,6.034],[-649.02,82.49,6.155],[-650.765,80.11,6.217],[-652.51,77.73,6.247]]
  const alto=[[-625.8,105.25,11.8],[-626.432,101.823,11.8],[-627.063,98.397,11.8],[-627.695,94.97,11.8],[-628.327,91.543,11.8],[-628.958,88.117,11.8],[-629.59,84.69,11.8],[-630.368,81.713,11.8],[-631.145,78.735,11.8],[-631.923,75.757,11.8]]
  const estación=(eje,j,d,h)=>{
    const [x,z,y]=eje[j],[a,e]=eje[j-1],[A,E]=eje[j+1],l=Math.hypot(A-a,E-e)
    const X=x-d*(E-e)/l,Z=z+d*(A-a)/l
    return [X,altura(x,z)+y+.186+h-altura(X,Z),Z]
  }
  if(mats?.[clave])for(let j=2;j<ramal.length-2;j++){
    const u=(j-2)/4,v=(j-1)/4
    b.face(clave,[estación(ramal,j,3.101,.057),estación(ramal,j,3.101,.423),
      estación(ramal,j+1,3.101,.423),estación(ramal,j+1,3.101,.057)],
      0xffffff,[u,0,u,1,v,1,v,0])
  }
  for(let j=1;j<alto.length-2;j++)for(const lado of [-1,1]){
    for(const [h,H] of [[.638,.695],[.894,.964]]){
      const v=[estación(alto,j,lado*4.928,h),estación(alto,j,lado*4.928,H),
        estación(alto,j+1,lado*4.928,H),estación(alto,j+1,lado*4.928,h)]
      b.face('steel',v,0xbda051);b.face('steel',v.slice().reverse(),0xbda051)
    }
  }
  const pilaX=-631.923-4.01*5.955/Math.hypot(5.955,1.555)
  const zPila=75.757+4.01*1.555/Math.hypot(5.955,1.555)
  const extremo=pilaX-.615,p=(u,y)=>[extremo,y,zPila+u]
  for(const [a,e,h,H,c] of [[-.57,.59,.45,.58,0x898780],[-.53,-.38,.58,.91,0x88877c],[-.24,-.10,.59,1.36,0x8d8a80]]){
    b.face('cement',[p(e,h),p(e,H),p(a,H),p(a,h)],c)
  }
  if(mats?.[clave])b.face(clave,[p(.54,1.27),p(.54,2.03),p(-.56,2.03),p(-.56,1.27)],
    0xe4e2d9,[.20,0,.20,1,.45,1,.45,0])
  const [x,y,z]=estación(ramal,4,-3.31,.48)
  b.rod('steel',0x767f76,[x,y,z],[x,y+5.17,z],.068,.044,9)
  for(const lado of [-1,1]){
    const X=x+lado*1.21,Z=z-lado*1.03
    b.rod('steel',0x767f76,[x,y+4.81,z],[X,y+5.21,Z],.043,.026,8)
    b.box('solid',0x4c534e,X,y+5.23,Z,.34,.094,.19,-.70)
    b.box('solid',0xd0c9ae,X,y+5.176,Z,.22,.018,.12,-.70)
  }
}

export function detalle({b,t,d,n,altura,T,mats}) {
  if(!n)return
  if(t.id==='-3_1')bordesIntercambioP58Calle92(b,altura,T,mats)
  for(const p of d[edificiosP49Calle92]??[]){
    if(p[0]===285892402)paralelaP58Calle92(b,p,n,altura,T)
    else if(p[0]===202979741||p[0]===679724106)edificiosCarreraDiecinueveP49Calle92(b,p,n,altura,T,mats)
    else if(p[0]===1305159439||p[0]===1726887532||p[0]===557856902||p[0]===1127529365||p[0]===1782723133||p[0]===290311220||p[0]===1868811596||p[0]===1510863576||p[0]===382398162||p[0]===444073950||p[0]===1117521433||p[0]===1831254460||p[0]===245616944)residenciasP52Calle92(b,p,n,altura,T,mats)
    else frentesP50Calle92(b,p,n,altura,T,mats)
  }
  if(d[edificiosP49Calle92]?.some(([id])=>id===1305159439))bordeP52Calle92(b,n)
  if(d[edificiosP49Calle92]?.some(([id])=>id===1782723133))jardinesP53Calle92(b,n,T,mats)
  if(d[edificiosP49Calle92]?.some(([id])=>id===290311220))jardínP54Calle92(b,n)
  if(d[edificiosP49Calle92]?.some(([id])=>id===444073950)){
    accesoPuenteP55Calle92(b,n)
    const x=-563.2,z=104.6,corteza=0x766b60
    b.rod('solid',corteza,[x,.21,z],[x+.34,6.20,z-.26],.125,.027,9)
    for(let i=0;i<7;i++){
      const giro=i*2.399,dx=Math.cos(giro),dz=Math.sin(giro),y=2.50+i*.44
      const rama=[x+dx*(1.36-i*.067),y+.94,z+dz*(1.36-i*.067)]
      b.rod('solid',corteza,[x+.12,y,z-.09],rama,.039,.012,6)
      for(const lado of [-1,1])
        b.rod('solid',corteza,rama,[rama[0]+dx*.29+dz*lado*.29,rama[1]+.48,rama[2]+dz*.29-dx*lado*.29],.012,.005,5)
    }
  }
  if(d[edificiosP49Calle92]?.some(([id])=>id===1831254460)){
    for(const z of [137.1,138.1,139.2,140.5])
      b.rod('solid',0x63734d,[-560.48,.15,z],[-560.48,.59,z+.04],.205,.123,9)
  }
  if(d[edificiosP49Calle92]?.some(([id])=>id===245616944)){
    bordeRampaP56Calle92(b,n,T,mats)
    pasoElevadoP57Calle92(b,n,altura,T,mats)
  }
  if(d[edificiosP49Calle92]?.some(([id])=>id===1343471308)){
    jardínEsquinaP51Calle92(b,n)
    cruceDiecinueveBP51Calle92(b,T,mats)
  }
  if(d[edificiosP49Calle92]?.some(([id])=>id===710053195))antejardínP50Calle92(b,n)
  if(d[edificiosP49Calle92]?.some(([id])=>id===202979741))acerasDiecinueveP49Calle92(b,n)
  for(const predio of d[edificiosP46Calle92]??[])arquitecturaP46Calle92(b,predio,n,altura,T,mats)
  if(d[edificiosP46Calle92]?.some(([id])=>id===82969186))accesoYParaderoP48Calle92(b,T,mats)
  if(d[edificiosP46Calle92]?.some(([id])=>id===207149465))andénP46Calle92(b,n)
  if(d[edificiosP46Calle92]?.some(([id])=>id===616979096)){jardinesP47Calle92(b,n);andénP47Calle92(b)}
  for(const predio of d[residenciasP42Calle92]??[])residenciaFrenteParqueP42Calle92(b,predio,n,altura,T)
  if(d[residenciasP42Calle92]?.some(([id])=>id===592943928))cruceCarreraDieciochoP44Calle92(b,n)
  if(d[residenciasP42Calle92]?.some(([id])=>id===2087545777))jardinesCalle92P45(b,n)
  if(d[residenciasP42Calle92]?.some(([id])=>id===489317765))jardínResidencialP42Calle92(b,n)
  for(const predio of d[residenciasP41Calle92]??[])edificiosP41Calle92(b,predio,n,altura,T)
  if(d[residenciasP41Calle92]?.some(([id])=>id===258524115))antesalaP41Calle92(b,n,T,mats)
  for(const predio of d[oficinasP39Calle92]??[]){
    oficinasPunto39Calle92(b,predio,n,altura,T,mats)
    if(predio[0]===1592329218)jardínTinkkoPunto39Calle92(b,n,T,mats)
  }
  if(t.id==='0_1'){
    if(d[pabellonGatoradeP38])pabellónP38Calle92(b,n,altura,T,mats)
    if(d[1].some(([id])=>id===1572823840))plazaVidrioP38Calle92(b,n,altura,T,mats)
    if(d[1].some(([id])=>id===114873490))plazoletaQuinceNoventaYDos(b,n,altura,T,mats)
    if(d[1].some(([id])=>id===494734870))vendedoresCarreraQuince92(b,n)
  }
  for(const predio of d[frentesP40Calle92]??[]){
    sedesCalle92P40(b,predio,n,altura,T,mats)
    if(predio[0]===1601580237)accesosCarreraDieciséisP40(b,n,T,mats)
  }
  for(const predio of d[frentesP35Calle92]??[]){
    bloquesBlancoYSalmonP35Calle92(b,predio,n,altura,T)
    if(predio[0]===5069443){
      esquinaQuince92(b,n,T,mats)
      plazoletaQuince92(b,n,T,mats)
    }
  }
  if(t.id==='1_1'&&d[torresCalle92P28]?.length){
    pasoCarreraTrece92(b,n,T,mats)
    antejardinTorresTrece92(b,n)
    if(d[torresCalle92P28].some(([id])=>id===371521171)){
      plazaTreceA92P32(b,n)
      if(d[torresCalle92P28].some(([id])=>id===890025513)){
        pasarelaTreceA92(b,n,altura)
        pasoCatorce92(b,n,T,mats)
        cruceSeñalesCatorce92(b,n)
      }
    }
    if(d[torresCalle92P28].some(([id])=>id===800687494))pasosJardinesP30Calle92(b,n)
    if(d[torresCalle92P28].some(([id])=>id===1049153228))escalinataSurTrece92(b,n)
  }
  for(const predio of d[torresCalle92P28]??[]){
    if(predio[0]===2014385562||predio[0]===384035609){
      torreJardinerasCatorce92(b,predio,n,altura,T)
      if(predio[0]===2014385562)jardínPunto34Calle92(b,n)
      else antejardinYCiclorrutaPunto35Calle92(b,n,T,mats)
    }else if(predio[0]===371521171)edificioClaraboyaTreceA92(b,predio,n,altura,T)
    else if(predio[0]===890025513)residencialGranateCatorce92(b,predio,n,altura,T)
    else if(predio[0]===1724962212){
      torreBalconesTreceA92(b,predio,n,altura,T)
      detalleAccesoTreceA92(b,n)
    }
    else torresNorteP28Calle92(b,predio,n,altura,T,mats)
  }
  if(t.id==='2_1'&&d[cruceCarreraOnce92]?.length){
    for(const predio of d[cruceCarreraOnce92]){
      if(predio[0]===1318661191)casaDeLaGarita92(b,predio,n,altura,T)
      else if(predio[0]===1767142201||predio[0]===2140637028||predio[0]===1503984408)conjuntosVilla92(b,predio,n,altura,T,mats)
      else if(residencialesCentroOnceA92.has(predio[0]))residencialCentroOnceA92(b,predio,n,altura,T)
      else if(predio[0]===1208492165)torreCurvaOccidental92(b,predio,n,altura,T)
      else if(predio[0]===1377427907)residencialEscalonadoOnceA92(b,predio,altura,T)
      else if(predio[0]===681066994)localesOccidentales92(b,predio,n,altura,T,mats)
      else esquinaCarreraOnce92(b,predio,n,altura,T,mats)
    }
    if(d[cruceCarreraOnce92].some(([id])=>id===2140637028))jardinesVilla92(b,n)
    if(d[cruceCarreraOnce92].some(([id])=>id===1503984408)){
      jardínBandasP27Calle92(b,n)
      tapaCalle92P27(b,n)
    }
    bordeOccidentalOnce92(b,n)
    jardinesCentroOnceA92(b,n)
    señalCruceCicloruta92(b,n,T,mats)
    if(d[1].some(([id])=>id===635646961))accesoOnceA92(b,n,T,mats,altura)
    if(d[cruceCarreraOnce92].some(([id])=>id===1377427907))terrazasOnceA92(b,altura)
    separadorCarreraOnce92(b,n)
    plazaCervantes92(b,n)
    muroAmarilloCarreraOnce92(b,n)
  }
  if(t.id==='3_1'){
    espacioOccidental92(b,n)
    accesoPañete92(b,n)
    if(d[frentesOccidentales92]?.some(([id])=>id===1046884011))marcasColina92(b,n)
    if(d[frentesOccidentales92]?.some(([id])=>id===23793165))jardinYParqueOccidental92(b,n)
    for(const predio of d[frentesOccidentales92]??[]){
      if(predio[0]===1046884011){
        terrazaBraun92(b,predio,n,altura,T)
        parasolesBraun92(b,n)
      }
      else if(predio[0]===1598547218)frentePañeteCalle92(b,predio,n,altura,T)
      else if([23793165,532462213,2039025148,471763127,1586581906].includes(predio[0]))esquinaJardinOccidental92(b,predio,n,altura,T)
      else if([1902290929,229070472,1202347268,1005581347].includes(predio[0]))residencialParqueOccidental92(b,predio,n,altura,T)
      else frenteOccidental92(b,predio,n,altura,T)
    }
    return
  }
  if(t.id==='4_1'){
    if(d[torrePaneles92])residencialPaneles92(b,d[torrePaneles92],n,altura,T)
    const torre=d[1].find(([id])=>id===1300921932)
    if(torre){
      basamentoMuseo(b,n,torre[3])
      fachadaQuintessence(b,torre,n,altura)
      accesoQuintessence92(b,torre[3],n,altura,T,mats)
    }
    if(d[vecino92])edificioRosado92(b,d[vecino92],n,altura,T)
    if(d[blanco92])fachadaBlanca92(b,d[blanco92],n,altura,T)
    if(d[bloqueBajo92])viviendaBaja92(b,d[bloqueBajo92],n,altura,T)
    if(d[portones92])pabellonPiedra92(b,d[portones92],n,altura,T)
    if(d[casaSur92]){
      casaBajaDelSur92(b,d[casaSur92],n,altura,T)
      pasoSurCarreraOcho92(b,n)
    }
    if(d[hastialAzotea92])ladrilloHastial92(b,d[hastialAzotea92],n,altura,T)
    for(const p of d[frentesCarreraNueve92]??[])frenteCarreraNueve92(b,p,n,altura,T)
    if(n===2)señalEstacionamiento92(b,n)
    esquinaNovena92(b,n)
    if(d[terracotaPost92])terracotaPosterior92(b,d[terracotaPost92],n,altura,T)
    ciclorutaMediana92(b,d,n)
    entornoCarreraNueve92(b,n)
    return
  }
  if(t.id!=='5_1')return
  if(d[bloqueCurvo92])bloqueTerracota(b,d[bloqueCurvo92],n,altura,T)
  cerramiento(b,n)
  señalIsla(b)
  bordeDelJardin(b)
  for(const predio of d[1])
    if(predio[0]===1797695499||predio[0]===1956229800)miradores(b,predio,n)
}
