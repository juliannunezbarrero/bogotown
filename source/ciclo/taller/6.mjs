// Calle 116 con carrera 7. Los paños se apoyan en las huellas del mapa.
const torreCurva=Symbol('torreCurva116')
const torreEsbelta=Symbol('torreEsbelta116')
const estacionamiento=Symbol('estacionamiento de la 116')
const bloquesParque116=Symbol('bloques de ladrillo frente al parque')
const ladrilloParque116=0xa57860
const ladrilloSurColina116=0xc18a70
const frentesOesteSamsung=Symbol('locales al occidente del Samsung')
const frentesP57Calle116=Symbol('frentes entre carreras 18 y 18B')
const tiendaSamsungPepeSierraP45=Symbol('Samsung Smart Center de Pepe Sierra')
const localesVentaPepeSierraP44=Symbol('local y pabellón en venta')
const frentesP43Calle116=Symbol('oficinas y Propartes de Pepe Sierra')
const frentesP42Calle116=Symbol('fachadas del tramo occidental de Pepe Sierra')
const esquinaQuinceP37Calle116=Symbol('frentes de la carrera 15')
const mercadoPepeSierra=Symbol('Carulla FreshMarket de Pepe Sierra')
const terrazaBlancaP36Calle116=Symbol('terraza blanca junto a la ciclorruta')
const edificiosP35Calle116=Symbol('bloques del cruce de la carrera 14B')
const mansardaP35Calle116=Symbol('mansarda al sur del punto 35')
const frenteSurP34Calle116=Symbol('bloque naranja al sur del punto 34')
const residencialP34Calle116=Symbol('residencial del punto 34 de la 116')
const institucional=Symbol('cuerpo institucional de la 116')
// Tinte y material del cuerpo institucional contiguo 379198020 del juego.
const ladrilloClinica=0xb68365

export function preparar(t,d,n){
  if(n&&t.id==='0_-9'){
    const local=d.slice()
    local[residencialP34Calle116]=d[1].find(([id])=>id===1588628798)
    local[frenteSurP34Calle116]=d[1].find(([id])=>id===851562252)
    local[terrazaBlancaP36Calle116]=d[1].find(([id])=>id===811015408)
    local[mansardaP35Calle116]=d[1].filter(([id])=>id===1779714933||id===33108106)
    local[edificiosP35Calle116]=d[1].filter(([id])=>[449877073,1479618813,1698208490,1783122350,1634120958].includes(id))
    local[mercadoPepeSierra]=d[1].find(([id])=>id===1355228108)
    local[esquinaQuinceP37Calle116]=d[1].filter(([id])=>[1867500465,1904181683,1924960144,1432647719,540889474,424566849,251983489,387478192,1567398467,1379974013].includes(id))
    const elegidos=new Set([
      local[residencialP34Calle116],local[frenteSurP34Calle116],local[terrazaBlancaP36Calle116],
      ...local[mansardaP35Calle116],...local[edificiosP35Calle116],...local[esquinaQuinceP37Calle116],local[mercadoPepeSierra]
    ].filter(Boolean))
    if(elegidos.size){
      local[1]=d[1].filter(p=>!elegidos.has(p))
      if(local[esquinaQuinceP37Calle116].some(([id])=>id===1867500465))
        local[6]=d[6].filter(([_x,_z,_a,_w,_k,nombre])=>!['Starco Centro Comercial','Colombia Farma'].includes(nombre))
      if(local[esquinaQuinceP37Calle116].some(([id])=>id===1379974013)){
        local[6]=(local[6]??d[6]).filter(([x,z,,,,nombre])=>nombre!=='Ara'||
          !((x===-78.1&&z===-2388.2)||(x===-781&&z===-23882)))
        const árboles=[[-75,-2379.3],[-89.5,-2378.1],[-105.2,-2376.7],[-120.3,-2375.2]]
        local[3]=d[3].filter(([x,z])=>!árboles.some(([a,b])=>(x===a&&z===b)||(x===Math.round(a*10)&&z===Math.round(b*10))))
      }
      if(local[mansardaP35Calle116].length)
        local[3]=(local[3]??d[3]).filter(([x,z])=>!((x===77.3&&z===-2422.3)||(x===773&&z===-24223)))
      return local
    }
  }
  if(n&&t.id==='-1_-8'){
    const frentes=d[1].filter(([id])=>id===1935858095||id===1843695907)
    if(frentes.length){
      const local=d.slice()
      local[frentesP43Calle116]=frentes
      local[1]=d[1].filter(p=>!frentes.includes(p))
      return local
    }
  }
  if(n&&t.id==='-2_-9'){
    const ids=new Set([1683088011,569130317,569404161,1727847063,2042322939,1540779248,1074682139,1610419966,139061574,1845012018,1822551982,1577972989,2041421901,557807588])
    const locales=d[1].filter(([id])=>ids.has(id))
    if(locales.length){
      const local=d.slice()
      local[frentesOesteSamsung]=locales
      if(locales.some(([id])=>id===1610419966))local[6]=d[6].filter(([x,z,,,,nombre])=>!(nombre==='Oxxo'&&x<-5420&&x>-5475&&z>-23370&&z<-23280))
      local[1]=d[1].filter(([id])=>!ids.has(id))
      if(d[6]&&locales.some(([id])=>id===569404161))
        local[6]=d[6].filter(([x,z,,,,nombre])=>!(nombre==='Cuatro Cuervos Bogota'&&((x===-430.7&&z===-2339.8)||(x===-4307&&z===-23398))))
      if(d[6]&&locales.some(([id])=>id===139061574))
        local[6]=(local[6]??d[6]).filter(([x,z,,,,nombre])=>!(nombre==='Wingz and Beer'&&
          ((x===-5804&&z===-23203)||(x===-580.4&&z===-2320.3))))
      if(d[5]&&locales.some(([id])=>id===569404161))
        local[5]=d[5].filter(([k,x,z])=>!(k===2&&((x===-432.2&&z===-2331.5)||(x===-4322&&z===-23315))))
      return local
    }
  }
  if(n&&t.id==='-3_-8'){
    const predios=d[1].filter(([id])=>id===1751027013||id===27506566||id===1228433544||id===900997344||id===1382636433||id===1990857427||id===427264212||id===183062367||id===1901583277||id===751111920||id===721643327||id===1579362694||id===1973375066||id===1832043109)
    if(predios.length){
      const local=d.slice()
      local[1]=d[1].filter(p=>!predios.includes(p))
      local[frentesP57Calle116]=predios
      if(d[3]&&predios.some(([id])=>id===427264212))
        local[3]=d[3].map(p=>p[0]===-780.6&&p[1]===-2256.9&&p[3]===6?
          [p[0],p[1],7.2,0,...p.slice(4)]:p)
      if(d[6]&&predios.some(([id])=>id===1382636433))
        local[6]=d[6].filter(([x,z,,,,nombre])=>!(nombre==='El Corral'&&
          ((x===-7726&&z===-22372)||(x===-772.6&&z===-2237.2))))
      if(d[6]&&predios.some(([id])=>id===751111920))
        local[6]=(local[6]??d[6]).filter(([x,z,,,,nombre])=>!(nombre==='Davivienda'&&
          ((x===-8636&&z===-22704)||(x===-863.6&&z===-2270.4))))
      return local
    }
  }
  if(n&&t.id==='-4_-8'){
    const predios=d[1].filter(([id])=>id===936978996||id===775012600||frentesP65PepeSierra.has(id))
    if(predios.length){
      const local=d.slice()
      local[1]=d[1].filter(p=>!predios.includes(p))
      local[frentesP57Calle116]=predios
      return local
    }
  }
  if(n&&t.id==='-3_-9'){
    const locales=d[1].filter(([id])=>id===651785828||id===115845219||id===1711651712||id===1301350183||id===928632638||id===1643666012||id===2000448703)
    if(locales.length){
      const local=d.slice()
      local[1]=d[1].filter(p=>!locales.includes(p))
      local[frentesOesteSamsung]=locales
      if(d[6]&&locales.some(([id])=>id===928632638))
        local[6]=(local[6]??d[6]).filter(([x,z,,,,nombre])=>!(nombre==='Emove'&&
          ((x===-7570&&z===-22908)||(x===-757&&z===-2290.8))))
      if(d[6]&&locales.some(([id])=>id===115845219))
        local[6]=(local[6]??d[6]).filter(([x,z,,,,nombre])=>!(nombre==='Running Balboa'&&
          ((x===-6616&&z===-23169)||(x===-661.6&&z===-2316.9))))
      if(d[3]&&locales.some(([id])=>id===1643666012))
        local[3]=[...d[3].filter(([x,z])=>Math.hypot(x+712,z+2319)>2.6&&Math.hypot(x+707,z+2324)>2.6),
          [-712,-2319,13.2,5,5],[-707,-2324,12.4,5,4]]
      return local
    }
  }
  if(n&&(t.id==='-1_-8'||t.id==='-2_-8')){
    const ids=t.id==='-2_-8'?new Set([2015219181,1302921881,628797055,221665747,666077963,730565624,1864398735,1367015576,1884059794,1972986874,424183547]):new Set([987730492,249230391,1924231794,1098340837])
    const locales=d[1].filter(([id])=>ids.has(id))
    if(locales.length){
      const local=d.slice()
      local[frentesOesteSamsung]=locales
      local[1]=d[1].filter(([id])=>!ids.has(id))
      if(t.id==='-2_-8'&&d[6]&&ids.has(2015219181))
        local[6]=d[6].filter(([x,z,,,,nombre])=>!(nombre==='Starbucks'&&((x===-396.1&&z===-2294.9)||(x===-3961&&z===-22949))))
      return local
    }
  }
  if(n&&t.id==='-1_-9'){
    const frentes=d[1].filter(([id])=>id===768141802||id===1248893948)
    const adicionales=d[1].filter(([id])=>id===1605926895||id===166807297||id===1111521984||id===626454184)
    const punto43=d[1].filter(([id])=>id===1357099249||id===783290798||id===972787822||id===1479791076||id===832558391||id===1331614504)
    const locales=d[1].filter(([id])=>id===1983482892||id===217363444)
    const samsung=d[1].find(([id])=>id===1723446231)
    const oeste=d[1].filter(([id])=>id===145230144||id===541335806||id===1768700||id===37643958||id===1790722940||id===1465908602||id===995429229)
    if(frentes.length||adicionales.length||punto43.length||locales.length||samsung||oeste.length){
      const local=d.slice()
      local[esquinaQuinceP37Calle116]=frentes
      local[frentesP42Calle116]=adicionales
      local[frentesP43Calle116]=punto43
      local[localesVentaPepeSierraP44]=locales
      local[tiendaSamsungPepeSierraP45]=samsung
      local[frentesOesteSamsung]=oeste
      local[1]=d[1].filter(p=>!frentes.includes(p)&&!adicionales.includes(p)&&!punto43.includes(p)&&!locales.includes(p)&&!oeste.includes(p)&&p!==samsung)
      if(adicionales.some(([id])=>id===166807297)){
        const árboles=[[-140.9,-2374.3],[-162.6,-2373.0]]
        local[3]=d[3].filter(([x,z])=>!árboles.some(([a,b])=>(x===a&&z===b)||(x===Math.round(a*10)&&z===Math.round(b*10))))
      }
      if(punto43.some(([id])=>id===783290798))
        local[3]=[...(local[3]??d[3]),[-190.91,-2374.49,12.31,7,13]]
      return local
    }
  }
  const idsOnce=t.id==='2_-9'?[246685468,570623123,1632387139,1154576215,1991616215,2012234661,203176475,757109956,932956972,515402265,1770385585,938366606,180034310]:t.id==='1_-9'?[348682624,1249852437,342439799,1628240971,427346851,1844311424,953568727,861931800,958224958,586568808,1615508608,107084153,1775406588,452979293,326342636,1956963599]:t.id==='2_-10'?[708248903,456867831,474640427,50598416]:[]
  if(n&&idsOnce.length){
    const elegidos=d[1].filter(([id])=>idsOnce.includes(id))
    if(!elegidos.length)return d
    const local=d.slice()
    local[1]=d[1].filter(([id])=>!idsOnce.includes(id))
    local[bloquesParque116]=elegidos
    if(t.id==='1_-9'&&elegidos.some(([id])=>id===1249852437)&&d[6]){
      local[6]=d[6].filter(([x,z,,,,nombre])=>nombre!=='WMV Peluquería Unisex'||(x!==3383||z!==-24884)&&(x!==338.3||z!==-2488.4))
    }
    const árboles=t.id==='2_-9'?[[391.6,-2479.8,10.2,7,13],[401.3,-2481.4,10.9,7,14],[415.8,-2482.6,11.7,7,13],[431.3,-2485.7,12.4,7,14],[444.5,-2488.2,13.8,7,14],[527.1,-2513.9,13.3,7,14],[546.9,-2513.0,15.2,7,15],[575.89,-2523.2,14.2,7,13],[607.4,-2532.2,15.0,7,14]]:t.id==='2_-10'?[[590.4,-2548.1,7.5,3,9]]:t.id==='1_-9'?[[251.23,-2447.72,5.6,3,13],[166.82,-2445.39,10.0,7,13],[177.21,-2447.72,11.4,7,14],[188.44,-2450.23,10.9,7,13],[179.51,-2428.52,12.0,7,14],[190.25,-2431.20,12.7,7,13]]:[]
    local[3]=[...d[3].filter(([x,z])=>!árboles.some(([a,b])=>Math.hypot(a-x,b-z)<1.89)),...árboles]
    return local
  }
  if(n&&(t.id==='3_-10'||t.id==='3_-9')){
    const ids=new Set(t.id==='3_-10'?[785322586,853667167,429715279,278952903,837464743,649921283,1997431751,1690292790,1669336885,360607753,185611857,640740082]:[1687150079,2062177863,1015605713,790275089,473495762,622185086,678538154,1415377315])
    const bloques=d[1].filter(([id])=>ids.has(id))
    if(bloques.length){
      const local=d.slice()
      local[1]=d[1].filter(([id])=>!ids.has(id))
      local[bloquesParque116]=bloques
      if(t.id==='3_-10')
        local[6]=d[6]?.filter(([x,z,,,tipo,nombre])=>nombre!=='Drogueria Olimpica'||x!==741.6||z!==-2593.5)
      const árboles=t.id==='3_-10'?[[862.3,-2617.6,16.0,7,13],[681.1,-2576.6,6.3,7,13]]:[[845.0,-2543.0,11.7,7,13],[836.1,-2545.3,9.5,6,16],[687.9,-2536.6,8.9,6,16]]
      local[3]=[...d[3].filter(([x,z])=>!árboles.some(([a,b])=>Math.hypot(a-x,b-z)<2.05)),...árboles]
      return local
    }
  }
  const id=n?(t.id==='4_-10'?1076446467:t.id==='4_-9'?1841493813:null):null
  if(id===null&&t.id!=='4_-10')return d
  const predio=id===null?null:d[1].find(([idLocal])=>idLocal===id)
  const parqueo=t.id==='4_-10'?d[1].find(([idLocal])=>idLocal===32846800):null
  const lamas=t.id==='4_-10'?d[1].find(([idLocal])=>idLocal===1772209517):null
  if(!predio&&!parqueo&&!lamas)return d
  const local=d.slice()
  local[1]=d[1].filter(p=>p!==predio&&p!==parqueo&&p!==lamas)
  if(t.id==='4_-10'&&d[6])
    local[6]=d[6].filter(([x,z,,,tipo,nombre])=>nombre!=='El Corral'||Math.abs(x-966.5)>.15||Math.abs(z+2568.8)>.15)
  if(lamas)local[institucional]=lamas
  if(predio)local[id===1076446467?torreCurva:torreEsbelta]=predio
  if(parqueo)local[estacionamiento]=parqueo
  return local
}

function frente(b, [x,z], [X,Z]) {
  const largo = Math.hypot(X-x, Z-z)
  const u = (X-x)/largo, v = (Z-z)/largo
  const p = (s,y,d) => [x+s*u+d*v, y, z+s*v-d*u]
  function plano(material, color, a, e, y, h, d) {
    const escala=material==='clay'?2.52:2
    b.face(material,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],color,
      [a/escala,y/escala,a/escala,h/escala,e/escala,h/escala,e/escala,y/escala])
  }
  function perfil(color, a, e, y, h, d, g, material='solid') {
    plano(material,color,a,e,y,h,g)
    const A=p(a,y,g), B=p(a,h,g), C=p(e,h,g), D=p(e,y,g)
    b.face(material,[p(a,y,d),p(a,h,d),B,A],color)
    b.face(material,[D,C,p(e,h,d),p(e,y,d)],color)
    b.face(material,[B,p(a,h,d),p(e,h,d),C],color)
    b.face(material,[p(a,y,d),A,D,p(e,y,d)],color)
  }
  function barra(color,a,y,e,h,d,ancho) {
    const l=Math.hypot(e-a,h-y)
    const du=(h-y)*ancho/(2*l), dv=(a-e)*ancho/(2*l)
    b.face('solid',[p(a-du,y-dv,d),p(a+du,y+dv,d),p(e+du,h+dv,d),p(e-du,h-dv,d)],color)
  }
  return {p,plano,perfil,barra,largo}
}

function hacienda(b, nivel, mats) {
  const f = frente(b,[1114.65,-2581.15],[1108.26,-2644.35])
  const hierro=0x282320, madera=0x854935, piedra=0x6f6a5d
  const teja=mats.tejaUsaquen?'tejaUsaquen':'solid'
  const yAlero=7.16
  f.perfil(piedra,.25,31.18,.17,.64,.01,.10,'cement')
  f.perfil(0xd9cfc0,.25,31.18,3.18,3.33,.012,.125)
  f.perfil(0x6f382b,.25,31.18,6.96,7.12,.12,.62)
  for(const s of [2.7,7.6,12.55,17.6,22.7,27.8]) {
    for(const [y,h,w] of [[3.44,5.77,1.36],[.65,2.69,1.03]]) {
      const a=s-w/2, e=s+w/2, j=.105
      f.plano('solid',0x333938,a,e,y,h,.095)
      f.perfil(madera,a-j,a+j,y,h,.085,.19)
      f.perfil(madera,e-j,e+j,y,h,.085,.19)
      f.perfil(madera,a-j,e+j,h-j,h+j,.085,.19)
      f.perfil(madera,a-j,e+j,y-j,y+j,.085,.20)
      f.perfil(0x52483c,a-.23,e+.23,y-.16,y-.085,.08,.25,'cement')
      const hs=y+(y>3?.68:h-y-.16)
      for(let x=a+.20;x<e-.12;x+=.17)
        f.perfil(hierro,x-.013,x+.013,y+.09,hs,.183,.215)
      f.perfil(hierro,a+.07,e-.07,hs-.022,hs+.019,.183,.215)
    }
  }
  for(const s of [5.1,10.12,15.16,20.15,25.23,30.29])
    f.perfil(madera,s-.077,s+.077,5.27,6.99,.02,.13)
  // El faldón exterior sobresale con la caída de la cubierta existente.
  const a=.2, e=31.22
  b.face(teja,[f.p(a,yAlero,.57),f.p(a,7.43,-.35),f.p(e,7.43,-.35),f.p(e,yAlero,.57)],
    0xc18567,[0,0,0,.78,(e-a)/1.85,.78,(e-a)/1.85,0])
  // Ala baja al norte del portón, con vanos más bajos y ritmo irregular.
  f.perfil(0x7d7465,36.77,62.9,.17,.61,.01,.096,'cement')
  f.perfil(0x76503d,36.76,62.9,3.55,3.69,.12,.59)
  b.face(teja,[f.p(36.76,3.75,.72),f.p(36.76,4.07,-.36),
    f.p(62.9,4.07,-.36),f.p(62.9,3.75,.72)],0xbc8267,[0,0,0,.87,14.13,.87,14.13,0])
  const vanos=[[39.18,1.08,false],[43.10,1.27,false],[47.31,1.09,true],
    [51.98,.89,false],[55.53,1.08,true],[59.34,1.06,false]]
  for(const [s,w,puerta] of vanos) {
    const a=s-w/2,e=s+w/2,y=puerta?.22:1.10,h=puerta?2.56:2.31
    f.plano('solid',puerta?0x6f3527:0x363f3d,a,e,y,h,.11)
    f.perfil(madera,a-.075,a+.085,y,h,.092,.178)
    f.perfil(madera,e-.085,e+.075,y,h,.092,.178)
    f.perfil(madera,a-.075,e+.075,h-.081,h+.072,.092,.178)
    f.perfil(madera,a-.075,e+.075,y-.041,y+.077,.092,.184)
    if(puerta) {
      for(let i=1;i<7;i++) {
        const s=a+w*i/7
        f.perfil(0x7d4632,s-.012,s+.012,y+.074,h-.071,.109,.134)
      }
      f.perfil(0xab9372,e-.27,e-.21,1.14,1.205,.122,.152)
      f.perfil(0x7a6b58,a-.12,e+.14,.146,.204,.021,.205,'cement')
    } else {
      f.perfil(0x9a8576,a-.12,e+.13,y-.11,y-.041,.055,.235,'cement')
      for(let s=a+.15;s<e-.1;s+=.154)
        f.perfil(hierro,s-.014,s+.014,y+.077,h-.081,.166,.207)
      f.perfil(hierro,a+.08,e-.08,y+.55,y+.578,.166,.207)
    }
  }

  // Hierro fijo de la sobrepuerta. El vano inferior conserva el paso.
  const centro=34.075
  f.perfil(hierro,32.29,35.86,3.16,3.215,.27,.32)
  f.perfil(hierro,32.29,35.86,3.53,3.575,.27,.32)
  if(nivel===2) {
    for(const [a,e] of [[32.32,32.92],[35.23,35.83]]) {
      f.perfil(hierro,a,a+.039,.21,3.19,.27,.32)
      f.perfil(hierro,e-.039,e,.21,3.19,.27,.32)
      for(const y of [.33,1.22,2.11]) {
        f.barra(hierro,a,y,e,y+.85,.321,.036)
        f.barra(hierro,e,y,a,y+.85,.321,.036)
      }
    }
    for(let i=0;i<8;i++) {
      const a=centro+(i-4)*.43, e=a+.43
      f.barra(hierro,a,3.2,e,3.54,.315,.028)
      f.barra(hierro,e,3.2,a,3.54,.315,.028)
    }
  }
}

function esquinaLadrillo(b,predio,n,altura,T) {
  const [,pisos,,ring]=predio,paso=3.52,alto=.36+pisos*paso
  const cotas=ring.map(r=>altura(...r)),base=(Math.max(...cotas)+Math.min(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/4)),z]
  const lote={face(m,p,c,uv){b.face(m,p.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const f=frente(lote,ring[i],ring[(i+1)%ring.length]),l=f.largo
    if(l<.07)continue
    f.plano('clay',ladrilloClinica,0,l,-.38,alto,0)
    f.perfil(0x9c9d95,0,l,alto-.49,alto,-.16,.32,'cement')
    if(!n){
      for(let k=0;k<pisos;k++){
        const y=.75+k*paso
        f.plano('solid',0x4e5755,.39,l-.39,y,y+.81,.025)
      }
      continue
    }
    if(i===2){
      const a=2.84,e=l-3.46
      f.perfil(0x5a5149,a-.19,e+.19,4.13,alto-1.02,.025,.158)
      f.plano('solid',0x2c3333,a,e,4.33,alto-1.23,.167)
      // Una sola cara mate por lama evita los dos bordes especulares en la misma fila.
      const tramo=n===2?.274:.408
      for(let y=4.42;y<alto-1.29;y+=tramo)
        f.plano('solid',0x38413e,a,e,y,y+tramo*.55,.232)
      for(let s=a+.21;s<e-.12;s+=1.88)
        f.perfil(0x505854,s-.036,s+.036,4.38,alto-1.22,.168,.317)
      f.perfil(0x706a5d,a-.08,e+.083,4.19,4.32,.039,.295)
      for(let k=0;k<6;k++){
        const y=2.34+k*2.93
        f.perfil(0x5b615d,.49,2.16,y,y+.84,.018,.037)
        f.perfil(0xb0a498,.46,2.19,y-.11,y+.026,.03,.131)
      }
      f.perfil(0x8f8272,e+.44,l-.34,.22,3.86,.026,.18)
      f.plano('solid',0x39413f,e+.58,l-.53,.46,3.13,.189)
      // Emblema radial sin transcribir las líneas que no son legibles.
      if(n===2){
        const centro=l-1.31
        for(let j=0;j<14;j++){
          const a=j*Math.PI/7,u=Math.cos(a),v=Math.sin(a)
          f.barra(0x45433e,centro+u*.12,3.37+v*.12,centro+u*.31,3.37+v*.31,.194,.039)
        }
      }
    }else if(i===4){
      f.perfil(0x514c46,.18,l-.19,.16,alto-.76,.013,.18)
      f.plano('solid',0x313633,.27,l-.28,.28,alto-.96,.183)
      for(let y=.43;y<alto-1.04;y+=n===2?.279:.409)
        f.plano('solid',0x3d4642,.28,l-.29,y,y+(n===2?.13:.19),.198)
      for(let k=0;k<6;k++){
        const y=k*3.17+.34, p=f.p
        lote.face('solid',[p(.38,y,.203),p(l-.33,y+1.23,.203),
          p(l-.33,y+1.36,.203),p(.38,y+.12,.203)],0x71746a)
      }
      f.perfil(0x777b72,.16,l-.17,alto-.92,alto-.75,.03,.274)
    }else if(l>6){
      const desde=i===1?2.03:.53,fin=i===1?l-.48:l-.53
      for(let k=0;k<pisos;k++){
        const y=.29+k*paso
        const c=i===1?0xb5ab9d:0xb68f79
        f.perfil(c,desde,fin,y+.24,y+.59,.015,.218,'cement')
        f.plano('solid',i===1?0x556663:0x62706e,desde+.09,fin-.10,y+.59,y+1.91,.02)
        const M=Math.ceil((fin-desde)/2.19)
        for(let j=1;j<M;j++){
          const a=desde+j*(fin-desde)/M
          f.plano('solid',0x84867d,a-.045,a+.041,y+.59,y+1.91,.057)
        }
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const p=tri.map(j=>P([ring[j][0],alto,ring[j][1]])),[a,e,c]=p
    if((e[0]-a[0])*(c[2]-a[2])>(e[2]-a[2])*(c[0]-a[0]))p.reverse()
    b.face('cement',p,0x8b8881)
  }
}

function avisoClinica(b,mats,f,cara,a,e,y,h,d){
  if(!mats.rotuloSantafe||e-a<.3)return
  const u=(cara%2)*.5+.005
  const v=1-Math.floor(cara/2)*96/1024
  const p=f.p
  b.face('rotuloSantafe',[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],0xffffff,
    [u+.49,v-.089,u+.49,v-.004,u,v-.004,u,v-.089])
}

function accesoGaraje116(b,f,a,e,n){
  const p=(s,d,y)=>f.p(s,y,d)
  for(let d=-.98;d<3.68;d+=.57){
    const D=Math.min(d+.57,3.68)
    b.face('cement',[p(a,d,.309),p(e,d,.309),p(e,D,.309),p(a,D,.309)],0x9d9d95,
      [a/2,d/2,e/2,d/2,e/2,D/2,a/2,D/2])
  }
  if(n!==2)return
  const centro=(a+e)*.5
  for(const s of [a+.45*(centro-a),centro+.58*(e-centro)]){
    b.face('paint',[p(s-.041,3.12,.322),p(s+.043,3.12,.322),
      p(s+.043,2.52,.322),p(s-.041,2.52,.322)].reverse(),0xd8d7cc)
    b.face('paint',[p(s-.164,2.59,.323),p(s,2.22,.323),p(s+.169,2.59,.323)],0xd8d7cc)
  }
  const [x,,z]=p(centro,1.73,0)
  b.box('solid',0x77816c,x,.71,z,.214,.79,.227)
  b.box('solid',0x363c38,x,.96,z,.226,.11,.241)
}

function ingresoEntreCuerpos116(b,n,mats){
  const f=frente(b,[1009.72,-2627.03],[1004.31,-2625.47]),l=f.largo
  f.plano('solid',0x303431,.04,l-.05,.24,2.98,-2.29)
  f.perfil(0x343836,.02,l-.02,2.82,3.26,-1.84,.78)
  f.plano('solid',0x717367,.09,l-.09,2.815,2.87,.784)
  avisoClinica(b,mats,f,4,l*.5-1.15,l*.5+1.15,2.88,3.22,.796)
  const andén=f.p
  for(let t=-.14;t<3.97;t+=.68){
    const e=Math.min(t+.68,3.97)
    b.face('cement',[andén(.14,.206,t),andén(l-.14,.206,t),
      andén(l-.14,.206,e),andén(.14,.206,e)],0x8f8d84,
      [.07,t*.5,(l-.14)*.5,t*.5,(l-.14)*.5,e*.5,.07,e*.5])
  }
  if(n!==2)return
  const flecha=(s,t)=>{
    const p=(x,z)=>f.p(s+x,.214,t+z)
    b.face('paint',[p(-.042,-.74),p(.042,-.74),p(.042,0),p(-.042,0)],0xd9d7cb)
    b.face('paint',[p(-.195,-.66),p(0,-1.02),p(.195,-.66)],0xd9d7cb)
  }
  for(const s of [l*.28,l*.73])flecha(s,2.94)
  const s=l*.5,p=f.p
  b.face('paint',[p(s-.033,.214,1.98),p(s+.033,.214,1.98),
    p(s+.033,.214,3.65),p(s-.033,.214,3.65)],0xc8c9bd)
  for(const s of [1.13,l-1.18]){
    f.barra(0xd8d9cf,s-.065,2.942,s+.075,3.092,.799,.037)
    f.barra(0xd8d9cf,s-.079,3.092,s+.066,2.942,.799,.037)
  }
}

// Frente de Séptima y costado corto del remate de Flormorado.
const letras={
  F:['111','100','100','110','100'],
  L:['100','100','100','100','111'],
  O:['111','101','101','101','111'],
  R:['110','101','110','101','101'],
  M:['101','111','111','101','101'],
  A:['010','101','111','101','101'],
  D:['110','101','101','101','110']
}

function oficinaFlormorado(b,nivel,ring) {
  const piedra=0xb9a999, aluminio=0x7b8685
  for(const [A,B,rotulo] of [[ring[9],ring[0],false],[ring[8],ring[9],true]]) {
    const f=frente(b,A,B)
    const a=rotulo?3.1:1.35, e=f.largo-.59
    for(let piso=1;piso<=5;piso++) {
      const y=.16+piso*3.14,h=y+3.14
      f.plano('solid',piedra,.18,f.largo-.22,y,h,.21)
      if(rotulo&&piso===5)continue
      f.perfil(0x4f5757,a,e,y+.22,h-.41,.22,.285)
      f.plano('glass',piso%2?0x82999d:0x73898e,a+.09,e-.09,y+.31,h-.52,.305)
      f.perfil(aluminio,a,e,y+1.48,y+1.54,.296,.334)
      f.perfil(piedra,a-.11,e+.12,y+.13,y+.24,.22,.39)
      if(nivel===2)
        for(let s=a+1.6;s<e-.5;s+=1.6)f.perfil(aluminio,s-.026,s+.026,y+.26,h-.44,.292,.344)
    }
    f.perfil(0xb7a697,.1,f.largo-.12,18.48,19.22,.19,.4)
    if(rotulo) {
      const nombre='FLORMORADO', paso=.135
      for(const [i,c] of Array.from(nombre).entries())
        for(const [fila,cols] of letras[c].entries())
          for(const [j,trazo] of Array.from(cols).entries()) {
            if(trazo==='0')continue
            const x=4.6+(i*4+j)*paso,y=17.68+(4-fila)*paso
            f.perfil(0x4a4139,x,x+paso+.002,y,y+paso+.002,.22,.28)
          }
    }
  }
}

function cajaDeCruce(b) {
  const poligono=[[1075.50,-2614.10],[1095.20,-2616.70],[1096.55,-2605.90],[1076.85,-2603.30]]
  function linea(a,e,ancho) {
    const dx=e[0]-a[0], dz=e[1]-a[1], L=Math.hypot(dx,dz)
    const u=-dz*ancho/(2*L), v=dx*ancho/(2*L)
    for(let s=0;s<L;s+=2.4) {
      const t=Math.min((s+2.4)/L,1), r=s/L
      const p=(q,signo)=>[a[0]+q*dx+signo*u,.208,a[1]+q*dz+signo*v]
      b.face('paint',[p(r,-1),p(r,1),p(t,1),p(t,-1)],0xae996a)
    }
  }
  for(let i=0;i<4;i++)linea(poligono[i],poligono[(i+1)%4],.23)
  linea(poligono[0],poligono[2],.18)
  linea(poligono[1],poligono[3],.18)
}

function brazoDelRefugio(b, nivel) {
  // El pie está dentro del refugio de la Séptima, fuera de las franjas blancas.
  const x=1092.4, z=-2600.5
  const amarillo=0xb69439, negro=0x2c2c28
  const lados=nivel===2?10:7
  function tubo(z0,y0,z1,y1,r,a,color) {
    const L=Math.hypot(z1-z0,y1-y0)
    const yz=(z1-z0)/L, zz=(y0-y1)/L
    const punto=(i,z,y,r)=>{
      const ang=i*Math.PI*2/lados, q=r*Math.sin(ang)
      return [x+r*Math.cos(ang), y+q*yz, z+q*zz]
    }
    for(let i=0;i<lados;i++)
      b.face('solid',[punto(i,z0,y0,r),punto(i+1,z0,y0,r),
        punto(i+1,z1,y1,a),punto(i,z1,y1,a)],color)
  }
  tubo(z,.13,z,.36,.17,.11,negro)
  const tramos=[.35,.74,1.06,1.43,1.78,2.10,2.43,4.04]
  for(let i=0;i<tramos.length-1;i++)
    tubo(z,tramos[i],z,tramos[i+1],.074,.074,i%2?negro:amarillo)
  const r=1.22
  const arco=Array.from({length:9},(_,i)=>{
    const theta=i*Math.PI/16
    return [z-r*(1-Math.cos(theta)),4.04+r*Math.sin(theta)]
  })
  for(let i=1;i<arco.length;i++)tubo(...arco[i-1],...arco[i],.074,.074,amarillo)
  tubo(...arco.at(-1),z-6.25,5.26,.074,.060,amarillo)
  const caja=frente(b,[x,z-7],[x,z+1])
  // Cabezal orientado a la aproximación de la Séptima, con lentes apagadas.
  caja.perfil(negro,.98,1.28,5.03,5.86,-.11,.14)
  caja.perfil(negro,6.87,7.15,2.29,3.05,-.12,.18)
  if(nivel===2)for(const [s,y] of [[1.13,5.21],[7.01,2.47]])
    for(let k=0;k<3;k++){
      caja.perfil(0x202727,s-.077,s+.077,y+k*.207,y+k*.207+.123,.16,.193)
      caja.perfil(0x262824,s-.101,s+.101,y+k*.207+.11,y+k*.207+.149,.137,.26)
    }
}

function explanadaTorre(b,anillo,altura,n){
  const borde = anillo.slice(3,6)
  const normales = borde.slice(1).map(([X,Z],i)=>{
    const [x,z] = borde[i]
    const l = Math.hypot(X-x,Z-z)
    return [(Z-z)/l,(x-X)/l]
  })
  const [a,c] = normales
  const union = (a[0]*c[0]+a[1]*c[1]+1)/2
  const quiebre = [(a[0]+c[0])/(2*union),(a[1]+c[1])/(2*union)]
  const franjasExplanada = [
    [3.28,2.72,.435],
    [2.72,2.17,.580],
    [2.17,1.59,.725],
    [1.59,-.70,.870]
  ]
  for(let i=0;i<2;i++){
    const [x,z]=borde[i],[X,Z]=borde[i+1]
    const l=Math.hypot(X-x,Z-z), u=(X-x)/l,v=(Z-z)/l
    const desplazamiento=(s,t)=>{
      const q=i===0?Math.max(0,1-(l-s)/2.2):Math.max(0,1-s/2.2)
      const [nx,nz]=normales[i]
      return [x+u*s+t*(nx+q*(quiebre[0]-nx)),z+v*s+t*(nz+q*(quiebre[1]-nz))]
    }
    const P=(s,t,y)=>{
      const [x,z]=desplazamiento(s,t)
      const base=altura(...desplazamiento(s,3.28))
      return [x,y+base-altura(x,z),z]
    }
    const a=i===0?.85:0,e=i===0?l:l-.80
    const muestras=Math.ceil((e-a)/1.18)
    for(let j=0;j<muestras;j++){
      const s=a+(e-a)*j/muestras, f=a+(e-a)*(j+1)/muestras
      for(const [t,T,y] of franjasExplanada){
        b.face('cement',[P(s,t,y),P(s,T,y),P(f,T,y),P(f,t,y)],0xc5c0b3,
          [s*.43,t*.43,s*.43,T*.43,f*.43,T*.43,f*.43,t*.43])
        b.face('cement',[P(s,t,t===3.28?.14:y-.145),P(s,t,y),P(f,t,y),P(f,t,t===3.28?.14:y-.145)],0x969287)
        if(n===2){
          b.face('solid',[P(s,t,y+.004),P(s,t-.068,y+.004),P(f,t-.068,y+.004),P(f,t,y+.004)],0xa9a79b)
        }
      }
    }
    for (const [t,T,y] of franjasExplanada) {
      const s=i===0?a:e
      const costado=[P(s,t,.09),P(s,T,.09),P(s,T,y),P(s,t,y)]
      b.face('cement',i===0?costado:costado.reverse(),0xa9a496)
    }
  }
  if(n!==2)return
  const a0=anillo[6],a1=anillo[7]
  const f=frente(b,a0,a1), base=(altura(...a0)+altura(...a1))*.5
  const p=(s,h,d)=>{
    const [x,y,z]=f.p(s,h,d)
    return [x,y+base-altura(x,z),z]
  }
  const s0=1.06,s1=f.largo*.51,d=.34
  // Aplacado gris verdoso de la cara recta, junto a las bandas de vidrio.
  const franjas=[4.1,19.8,35.6,51.1]
  for(let i=0;i<franjas.length-1;i++){
    const a=franjas[i],e=franjas[i+1], color=[0x83928d,0x86958e,0x899690][i]
    b.face('solid',[p(s0,a,d),p(s0,e,d),p(s1,e,d),p(s1,a,d)],color)
    b.face('solid',[p(s0,a,.035),p(s0,e,.035),p(s0,e,d),p(s0,a,d)],0x6e7e77)
    b.face('solid',[p(s1,a,d),p(s1,e,d),p(s1,e,.035),p(s1,a,.035)],0x718079)
    if(i)b.face('solid',[p(s0,a-.017,d+.009),p(s0,a+.018,d+.009),
      p(s1,a+.018,d+.009),p(s1,a-.017,d+.009)],0x74817b)
  }
}

const trazosDireccion=[
  [[.03,.52],[.35,.52],[.12,.05]],
  [[.45,.27],[.63,.27]],
  [[.74,.39],[.855,.52],[.855,.05]],
  [[1.28,.52],[1.07,.52],[1.06,.30],[1.23,.29],[1.30,.20],[1.24,.05],[1.04,.05]]
]

function direccionPlinto(b,f,yTerreno) {
  const s=f.largo-.97
  const x=(valor,y)=>yTerreno(f.p(s+(.62-valor)*.71,y+3.12,.298))
  for(const forma of trazosDireccion)for(let i=1;i<forma.length;i++)
    b.rod('solid',0xe0dfd4,x(...forma[i-1]),x(...forma[i]),.017,.017,6)
}

function jardineraRampa(b,anillo){
  const [a,e]=[anillo[3],anillo[4]],u=(e[0]-a[0]),v=(e[1]-a[1]),l=Math.hypot(u,v)
  const P=(s,d,h)=>[a[0]+s*u/l+d*v/l,h,a[1]+s*v/l-d*u/l]
  for(const [inicio,fin,d0,d1] of [[1.25,4.22,4.44,5.37],[12.63,16.41,4.06,4.93]]){
    const tramos=8
    for(let j=0;j<tramos;j++){
      const a=inicio+(fin-inicio)*j/tramos,e=inicio+(fin-inicio)*(j+1)/tramos
      const borde=s=>Math.pow((s-(inicio+fin)/2)/(fin-inicio),2)*1.74
      const p=(s,t,h)=>P(s,t-borde(s),h)
      b.face('cement',[p(a,d1,.14),p(a,d1,.54),p(e,d1,.54),p(e,d1,.14)],0xb7b1a3)
      b.face('cement',[p(a,d1,.54),p(a,d1-.13,.54),p(e,d1-.13,.54),p(e,d1,.54)],0xc7c0b2)
      b.face('cement',[p(e,d0,.14),p(e,d0,.54),p(a,d0,.54),p(a,d0,.14)],0xaaa698)
      b.face('grass',[p(a,d1-.13,.49),p(a,d0+.1,.49),p(e,d0+.1,.49),p(e,d1-.13,.49)],0x648156)
      b.face('oak',[p(a,d1-.20,.51),p(a,d1-.29,.78),p(e,d1-.29,.76),p(e,d1-.20,.51)],0x617b50)
    }
  }
}

function filaMateras116(b,anillo,n){
  if(n!==2)return
  const f=frente(b,anillo[2],anillo[3])
  const a=f.largo*.48,paso=(f.largo-a)/6
  for(let j=0;j<4;j++){
    const s=a+paso*j+.72,e=a+paso*(j+1)-.32
    for(let x=s;x<e-.28;x+=.81){
      if([a+.46,a+7.81,a+9.21].some(c=>x+ .53>c&&x-.07<c+.98))continue
      const [tx,,tz]=f.p(x,.11,-.49)
      b.box('solid',0x9c9d94,tx,.326,tz,.58,.456,.58,-.094)
      b.box('solid',0xc0c0b3,tx,.568,tz,.615,.096,.612,-.094)
      const hojas=[0x8d8d55,0x84844c,0x6e7848]
      for(let k=0;k<5;k++){
        const q=2.4*k
        const u=.28*Math.cos(q),v=.28*Math.sin(q)
        b.rod('solid',hojas[k%3],[tx,.56,tz],[tx+u,.78+.052*(k%2),tz+v],.081,.056,6)
      }
    }
  }
}

function dibujarTorreCurva(b,predio,altura,T,n){
  const [,pisos,,anillo]=predio, paso=3.54, alto=pisos*paso+.43
  const cotas=anillo.map(([x,z])=>altura(x,z)), base=(Math.max(...cotas)+Math.min(...cotas))*.5
  const yTerreno=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/4)),z]
  const lote={face(m,p,c,uv){b.face(m,p.map(yTerreno),c,uv)}}
  const abierto=new Set([3,4,6,8,10])
  for(let i=0;i<anillo.length;i++){
    const f=frente(lote,anillo[i],anillo[(i+1)%anillo.length])
    if(f.largo<.08)continue
    const retirar=abierto.has(i)
    const d=retirar?-1.76:0
    if(i===2){
      const a=f.largo*.48
      f.plano('solid',0x475450,0,a,-.48,4.76,-2.16)
      for(let s=.52;s<a-.40;s+=3.7)
        f.perfil(0x959e98,s,s+.51,.09,4.58,-1.25,-.71,'cement')
      f.plano('solid',0x3c4543,a,f.largo,.19,4.76,-2.16)
      f.perfil(0xc1beb2,a,f.largo,4.59,4.97,-2.14,.56)
      for(let j=0;j<3;j++){
        const s=a+(j+.10)*(f.largo-a)/3,e=a+(j+.91)*(f.largo-a)/3
        const d=[-.70,-.87,-.74][j]
        f.perfil(0xd3d0c4,s,e,4.36,4.64,-1.62,d)
        f.perfil(0xb4b4a8,s+.09,e-.09,4.28,4.37,-1.48,d-.083)
        if(n===2)for(let x=s+1.45;x<e-.08;x+=1.66)
          f.plano('solid',0xa9aa9f,x-.018,x+.018,4.38,4.62,d+.009)
      }
      const paso=(f.largo-a)/6
      for(let j=0;j<6;j++){
        const s=a+j*paso,e=s+paso
        f.perfil(0xb4b5ab,s,s+.52,.20,4.31,-1.48,-.33)
        if(n===2)for(let y=.62;y<4.17;y+=.57){
          f.plano('solid',0x92978d,s+.018,s+.496,y,y+.030,-.324)
          const x=s+.24+(Math.round(y*8)%2)*.11
          f.plano('solid',0xa1a398,x-.013,x+.013,y+.026,y+.55,-.321)
        }
        f.plano('solid',j%2?0x3e514f:0x4d5e58,s+.61,e-.18,.43,3.99,-2.12)
        f.plano('solid',0x82918c,(s+e)*.5-.045,(s+e)*.5+.045,.47,3.99,-2.061)
        const p=f.p
        lote.face('solid',[p(s+.61,3.97,-.29),p(e-.18,3.97,-.29),
          p(e-.18,3.97,-2.114),p(s+.61,3.97,-2.114)],0x737870)
        lote.face('solid',[p(s+.61,.435,-2.114),p(e-.18,.435,-2.114),
          p(e-.18,.435,-.25),p(s+.61,.435,-.25)],0x9e9d91)
      }
      for(const a1 of [a+.46,a+7.81,a+9.21]){
        const e=a1+.98
        f.perfil(0xc0baad,a1,e,.15,.71,-1.10,-.42)
        f.perfil(0xd2cbbd,a1-.026,e+.026,.646,.753,-1.12,-.393)
        f.perfil(0x777b61,a1+.06,e-.06,.68,.728,-1.05,-.48)
        if(n===2)for(let j=0;j<5;j++){
          const s=a1+.13+j*.173,y=.91+.12*(j%2),q=f.p
          lote.face('oak',[q(s-.077,.70,-.48),q(s-.072,y,-.53),
            q(s+.077,y+.025,-.53),q(s+.079,.70,-.48)],j%2?0x7c8768:0x687f56,[0,0,0,1,1,1,1,0])
        }
      }
    }else f.plano('solid',retirar?0x474e4b:0xc2bdb3,0,f.largo,-.48,retirar?4.58:4.76,d)
    if(retirar){
      f.perfil(0xb5b2a8,0,f.largo,4.57,4.92,-1.83,.14)
      const M=Math.max(1,Math.round(f.largo/3.88))
      for(let k=0;k<M;k++){
        const s=(k+.34)*f.largo/M
        if(i===3||i===4||i===6){
          const inclinado=i===4&&k===M-1
          const a=f.p(s+.22,.06,inclinado?-1.29:-.97)
          const e=f.p(s+.22+(inclinado?.83:0),4.57,inclinado?-.14:-.97)
          if(inclinado)b.rod('cement',0xd9d2c5,yTerreno(a),yTerreno(e),.294,.263,n===2?10:7)
          else f.perfil(0xbcbcb2,s-.032,s+.48,.06,4.57,-1.23,-.71,'cement')
        } else f.perfil(0xd0cbbd,s,s+.61,.04,4.57,-1.31,-.62,'cement')
        const a=s+.67,e=Math.min(f.largo,(k+1)*f.largo/M-.16)
        if(e>a) f.plano('solid',0x657371,a,e,.45,3.64,d+.035)
      }
      f.perfil(0xbcb8ac,0,f.largo,4.92,5.28,-1.80,.22)
      if(i===3||i===4){
        for(let k=0;k<M;k++){
          const s=k*f.largo/M+.32,e=(k+1)*f.largo/M-.44
          // Cada marquesina vuela sobre la explanada y deja sombra antes de la siguiente.
          const vuelo=i===3?2.84:2.64
          f.perfil(0xdad9cf,s,e,4.47,4.74,-1.71,vuelo)
          f.perfil(0xb6b4aa,s+.035,e-.035,4.41,4.48,-1.60,vuelo-.070)
          if(n===2){
            f.perfil(0xe4e2d9,s+.04,e-.04,4.58,4.72,vuelo-.09,vuelo+.017)
            f.perfil(0x9d9d94,s+.16,e-.16,4.39,4.43,-1.32,1.68)
          }
        }
      }
      if(i===4){
        const a=f.largo-1.56,e=f.largo-.17
        f.perfil(0x7f8b85,a,e,.20,5.01,-1.18,.274)
        for(let k=1;k<=7;k++){
          const y=.20+k*.586
          f.plano('solid',0x939c93,a+.013,e-.016,y,y+.024,.284)
          const x=a+(k%2?.46:.93)
          f.plano('solid',0x687970,x,x+.016,y-.55,y,.282)
        }
        if(n===2)direccionPlinto(b,f,yTerreno)
      }
    }
    const frontal=i===2||i===3||i===4
    const faja=frontal?6.03:5.32
    f.plano('solid',frontal?0xb6b9b3:0x9a9e95,0,f.largo,retirar?4.92:4.76,faja,.014)
    if(n===2&&f.largo>2){
      for(let s=.57;s<f.largo-.21;s+=2.45)
        f.plano('solid',0x818a85,s-.012,s+.012,4.98,faja-.05,.026)
    }
    for(let k=1;k<pisos;k++){
      const y=k===1?faja:paso*k+1.22, h=Math.min(alto-.12,paso*(k+1)+1.22)
      if(h-y<.53)continue
      // El tinte difuso conserva la banda gris verdosa. El material
      // especular empleado antes devolvía la calle como un espejo.
      f.plano('solid',frontal?(k%4===2?0x66808b:0x617985):k%4===2?0x60737b:0x697c85,0,f.largo,y,h,-.074)
      f.perfil(0x505f5a,0,f.largo,y,y+.083,-.05,.104)
      f.perfil(frontal?0xbac0bb:0xa9b2b1,0,f.largo,y+.083,y+(frontal?.557:.324),.015,.137)
      const canto=frontal?.557:.324
      f.plano('solid',0x505f5a,0,f.largo,y+canto,y+canto+.075,.144)
      const M=Math.max(1,Math.round(f.largo/(n===2?1.68:2.75)))
      for(let j=1;j<M;j++){
        const a=j*f.largo/M
        f.plano('solid',0xa1aba6,a-.049,a+.049,y+canto+.076,h-.015,.065)
        if(n===2&&frontal){
          f.plano('solid',0x878e88,a-.017,a+.017,y+.083,y+canto-.01,.145)
          if(k<6&&(i+j+k)%6===0)
            f.plano('solid',0x738990,a-.76,a-.057,y+canto+.085,h-.079,-.061)
        }
        if(n===2&&(i+j+k)%7===0&&h-y>1.8)
          f.plano('solid',frontal?0x869797:0x7e8e83,a+.09,a+.53,y+canto+.084,h-.16,-.045)
      }
    }
    // El remate opaco respeta la cota de la envolvente cartográfica.
    f.perfil(0xbfc2b8,0,f.largo,alto-.62,alto,.012,.13)
    f.plano('solid',0x64716a,0,f.largo,alto-.676,alto-.620,.106)
  }
  const contorno=anillo.map(p=>new T.Vector2(...p))
  for(const tri of T.ShapeUtils.triangulateShape(contorno,[])){
    const a=tri.map(j=>yTerreno([anillo[j][0],alto,anillo[j][1]]))
    const [p,e,f]=a
    if((e[0]-p[0])*(f[2]-p[2])>(e[2]-p[2])*(f[0]-p[0]))a.reverse()
    b.face('cement',a,0xa19f96)
  }
}

function dibujarTorreEsbelta(b,predio,altura,T,n){
  const [,pisos,,anillo]=predio, paso=3.62, alto=.16+pisos*paso
  const cotas=anillo.map(([x,z])=>altura(x,z))
  const base=(Math.max(...cotas)+Math.min(...cotas))*.5
  const pendiente=Math.max(3.4,Math.max(...cotas)-Math.min(...cotas)+1.4)
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,(y-.16)/pendiente)),z]
  const lote={face(m,p,c,uv){b.face(m,p.map(P),c,uv)}}
  const frentes=new Set([1,6,7,9])
  for(let i=0;i<anillo.length;i++){
    const f=frente(lote,anillo[i],anillo[(i+1)%anillo.length])
    const L=f.largo
    if(L<.08)continue
    if(L<2.7){
      f.plano('solid',0x785446,0,L,-.38,alto,0)
      continue
    }
    const principal=frentes.has(i)
    const naves=Math.max(1,Math.round(L/(principal?3.12:3.56)))
    const ancho=L/naves
    const ladrillo=0x815748
    const metal=0x3b4447
    const vidrio=[0x4d6065,0x55666a,0x516468,0x4b5e64]
    const d=principal?-.34:-.11
    f.plano('solid',0x6c716e,0,L,-.42,.37,0)
    for(let j=0;j<naves;j++){
      const s=j*ancho,e=s+ancho,margen=Math.min(.32,ancho*.17)
      const a=s+margen,c=e-margen
      const vuelo=principal?.42+(j%3)*.12:.11
      const remate=principal&&j%3===1?.64:.17
      f.perfil(ladrillo,s,a,.28,alto+remate,-.05,vuelo,'brick')
      if(j===naves-1)f.perfil(ladrillo,c,e,.28,alto+.17,-.05,vuelo,'brick')
      f.plano('steel',0x526362,a,c,.37,3.32,d)
      f.perfil(metal,a,c,3.32,3.66,d,.08)
      for(let k=1;k<pisos;k++){
        const y=.16+k*paso, h=y+paso
        f.plano('steel',vidrio[(i+j+k)%vidrio.length],a,c,y+.52,h-.31,d)
        if(n===2&&principal)f.perfil(metal,a,c,y,y+.52,d,.045)
        else f.plano('solid',metal,a,c,y,y+.52,.045)
        f.plano('solid',metal,a,c,h-.31,h,.023)
        if(n===2&&principal&&c-a>1.35){
          const s=(a+c)*.5
          f.plano('solid',0x62696a,s-.030,s+.030,y+.52,h-.31,d+.092)
        }
      }
    }
    f.perfil(0x4e5250,0,L,alto-.24,alto+.14,-.07,principal?.48:.20)
  }
  const puntos=anillo.map(([x,z])=>new T.Vector2(x,z))
  for(const tri of T.ShapeUtils.triangulateShape(puntos,[])){
    const p=tri.map(j=>P([anillo[j][0],alto,anillo[j][1]]))
    const [a,e,c]=p
    if((e[0]-a[0])*(c[2]-a[2])>(e[2]-a[2])*(c[0]-a[0]))p.reverse()
    b.face('cement',p,0x777972)
  }
}

function estacionamientoNorte(b,predio,n,altura,T,mats){
  const [,pisos,,anillo]=predio, paso=3.14, alto=.31+pisos*paso
  const cotas=anillo.map(([x,z])=>altura(x,z))
  const base=(Math.min(...cotas)+Math.max(...cotas))/2
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.8)),z]
  const lote={face(m,p,c,uv){b.face(m,p.map(P),c,uv)}}
  const cuerpoAbierto=new Set([12,13,15,16])
  for(let i=0;i<anillo.length;i++){
    const f=frente(lote,anillo[i],anillo[(i+1)%anillo.length])
    const L=f.largo
    if(L<.07)continue
    const abierto=cuerpoAbierto.has(i)
    const esquinaOeste=i>=16&&i<=21
    const hiladas=(a,e,bajo,alto)=>{
      if(e-a>.02&&alto-bajo>.02)f.plano('clay',ladrilloClinica,a,e,bajo,alto,0)
    }
    if(!n){
      hiladas(0,L,-.41,alto)
      if(esquinaOeste||abierto){
        for(let k=1;k<=5;k++){
          const y=k*paso+.42
          f.plano('solid',0x343938,.05,L-.05,y,y+.78,.025)
        }
      }
      if(i===18)avisoClinica(lote,mats,f,7,Math.max(.05,L-6.15),L-.53,alto-1.77,alto-.71,.074)
      continue
    }
    if(esquinaOeste){
      // Misma arcilla continua; el relieve de jambas conserva sus sombras.
      if(i===16){
        const a=L*.34,e=L*.82
        hiladas(0,a,-.41,3.23)
        hiladas(e,L,-.41,3.23)
        f.plano('solid',0x323839,a,e,.09,2.61,-1.56)
        f.perfil(0x69685e,a-.076,e+.078,2.58,3.15,-1.59,.19,'cement')
      }else hiladas(0,L,-.41,3.23)
      const a=i===16?.91:i===17?.81:0,e=i===16?L-.76:L
      for(let k=1;k<=5;k++){
        const y=k*paso,h=Math.min(alto-.39,y+paso),arranque=y+.42,dintel=Math.min(h-.21,y+1.32)
        const p=f.p,d=-.83
        hiladas(0,L,y,arranque)
        hiladas(0,L,dintel,h+.006)
        hiladas(0,a,arranque,dintel)
        hiladas(e,L,arranque,dintel)
        f.plano('solid',0x272b29,a,e,arranque,dintel,d)
        lote.face('solid',[p(a,arranque,d),p(e,arranque,d),p(e,arranque,0),p(a,arranque,0)],0x746958)
        lote.face('solid',[p(a,dintel,0),p(e,dintel,0),p(e,dintel,d),p(a,dintel,d)],0x564b41)
        if(i<18){
          lote.face('solid',[p(a,arranque,0),p(a,dintel,0),p(a,dintel,d),p(a,arranque,d)],0x706152)
          if(i===16)lote.face('solid',[p(e,arranque,d),p(e,dintel,d),p(e,dintel,0),p(e,arranque,0)],0x706152)
        }
        for(let s=a+1.46;s<e-.06;s+=2.84){
          f.plano('solid',0x746d60,s,s+.19,arranque+.017,dintel,-.59)
          if(n===2)f.plano('solid',0xb7b5a7,s+.32,Math.min(e,s+1.06),dintel-.152,dintel-.094,-.66)
        }
      }
      hiladas(0,L,alto-.39,alto)
      f.plano('clay',ladrilloClinica,0,L,alto-.137,alto+.069,.016)
      if(i===18){
        const x=L-1.30
        avisoClinica(lote,mats,f,7,Math.max(.05,L-6.15),L-.53,alto-1.77,alto-.71,.074)
        if(n===2)for(const s of [x-.31,x-3.32]){
          const p=f.p
          b.rod('solid',0x555852,P(p(s,alto+.02,.11)),P(p(s,alto+.43,.79)),.030,.027,7)
          f.perfil(0x555852,s-.10,s+.10,alto+.37,alto+.46,.73,.94)
        }
      }
    }else if(abierto){
      const sectores=Math.max(1,Math.round(L/7.5)), w=L/sectores
      const ancho= Math.min(4.64,L*.58)
      const a=i===15?L*.16:0,e=a+ancho
      if(i===15){
        f.plano('clay',ladrilloClinica,0,a,-.41,3.14,0)
        f.plano('clay',ladrilloClinica,e,L,-.41,3.14,0)
        f.plano('solid',0x222a29,a,e,-.14,2.64,-1.13)
        f.perfil(0x5d5b51,a-.07,e+.08,2.62,3.14,-1.09,.27,'solid')
        const p=f.p
        lote.face('solid',[p(a,-.08,-1.14),p(a,2.67,-1.14),p(a,2.67,.026),p(a,-.08,.026)].reverse(),0x48413a)
        lote.face('solid',[p(e,-.08,.026),p(e,2.67,.026),p(e,2.67,-1.14),p(e,-.08,-1.14)].reverse(),0x514941)
        lote.face('solid',[p(a,2.65,-1.14),p(e,2.65,-1.14),p(e,2.65,.024),p(a,2.65,.024)].reverse(),0x3f3e36)
        // La placa da al ramal en el costado occidental, junto al vano.
        const centro=a+.93
        f.perfil(0x3f5f79,centro-.38,centro+.38,2.75,3.46,.27,.586)
        f.perfil(0x527057,centro-.38,centro+.38,2.57,2.71,.27,.571)
        const d=.601
        const barra=(a,y,e,h,w)=>{
          const l=Math.hypot(e-a,h-y), dx=(h-y)*w/(2*l), dy=(a-e)*w/(2*l), p=f.p
          lote.face('solid',[p(a+dx,y+dy,d),p(a-dx,y-dy,d),
            p(e-dx,h-dy,d),p(e+dx,h+dy,d)],0xe4e6dc)
        }
        barra(centro+.115,2.84,centro+.115,3.34,.067)
        barra(centro+.115,3.34,centro-.094,3.34,.061)
        barra(centro-.094,3.34,centro-.151,3.26,.056)
        barra(centro-.151,3.26,centro-.151,3.14,.057)
        barra(centro-.151,3.14,centro-.088,3.083,.056)
        barra(centro-.088,3.083,centro+.115,3.083,.058)
        if(n===2)avisoClinica(lote,mats,f,7,Math.max(.05,a*.51-1.05),a*.51+1.05,1.87,2.43,.071)
        accesoGaraje116(b,frente(b,anillo[i],anillo[(i+1)%anillo.length]),a,e,n)
      }else if(i===16){
        const a=L*.34,e=L*.82
        f.plano('clay',ladrilloClinica,0,a,-.41,3.14,0)
        f.plano('clay',ladrilloClinica,e,L,-.41,3.14,0)
        f.plano('solid',0x323839,a,e,.09,2.61,-1.56)
        f.perfil(0x69685e,a-.076,e+.078,2.58,3.15,-1.59,.19,'cement')
      }else f.plano('clay',ladrilloClinica,0,L,-.41,3.14,0)
      for(let k=1;k<=5;k++){
        const y=k*paso,h=Math.min(alto-.46,y+paso)
        f.plano('solid',0x2d3433,0,L,y+.106,h-.087,-1.19)
        const p=f.p
        lote.face('solid',[p(0,h-.087,-1.20),p(L,h-.087,-1.20),
          p(L,h-.087,.12),p(0,h-.087,.12)].reverse(),0x413f38)
        f.perfil(0xa9a297,0,L,y-.10,y+.25,-1.21,.29,'cement')
        f.perfil(0x6d746f,0,L,y+.28,y+.78,-.042,.182)
        if(i===12||i===13)for(let fila=0;fila<(n===2?4:2);fila++){
          const yLama=y+.93+fila*(n===2?.20:.40)
          f.perfil(0x929994,.19,L-.20,yLama,yLama+.047,-.05,.27)
        }
        if(n===2)for(let s=w*.43;s<L-.28;s+=w)
          f.plano('solid',0x827b63,s-.087,s+.087,h-.33,h-.281,-1.178)
        if(i===15){
          const a=L-6.25
          f.plano('clay',ladrilloClinica,a,L,y-.11,y+.42,.312)
          f.plano('clay',ladrilloClinica,a,L,y+1.30,h-.071,.312)
          f.plano('clay',ladrilloClinica,a,a+.77,y+.41,y+1.303,.313)
          f.plano('clay',ladrilloClinica,L-.67,L,y+.41,y+1.303,.313)
        }
        for(let j=0;j<sectores;j++){
          const s=j*w,e=s+Math.min(i===15&&j>0?.48:.63,w*.26)
          if(i===15&&j>0)
            f.perfil(0x4c4b44,s,e,y+.25,h-.09,-1.17,-.88)
          else f.perfil(ladrilloClinica,s,e,y+.19,h-.09,-.39,.20,'clay')
          if(n===2){
            for(let a=s+1.51;a<s+w-.24;a+=1.55)
              f.plano('solid',0x8a8478,a-.014,a+.018,y-.074,y+.233,.294)

            const A=s+.71,E=Math.min(L-.14,s+w-.14)
            for(let x=A;x<E;x+=.46)f.plano('solid',0x666e6b,x-.022,x+.022,y+.77,y+1.16,.15)
            f.plano('solid',0x727a75,A,E,y+1.16,y+1.21,.16)
          }
        }
      }
      if(i===15){
        const extremo=L*.105
        for(let k=1;k<=5;k++){
          const Y=k*paso,H=k===5?alto:(k+1)*paso
          const x=extremo*(k%2?.51:.44),y=Y+.84,A=x-.34,E=x+.34,h=y+.61
          f.plano('clay',ladrilloClinica,0,A,Y,H,.026)
          f.plano('clay',ladrilloClinica,E,extremo,Y,H,.026)
          f.plano('clay',ladrilloClinica,A,E,Y,y,.026)
          f.plano('clay',ladrilloClinica,A,E,h,H,.026)
          f.plano('solid',0x333a37,A,E,y,h,-.146)
          const p=f.p
          lote.face('solid',[p(A,y,.026),p(E,y,.026),p(E,y,-.146),p(A,y,-.146)].reverse(),0x776f61)
          lote.face('solid',[p(A,y,.026),p(A,y,-.146),p(A,h,-.146),p(A,h,.026)].reverse(),0x675e51)
          lote.face('solid',[p(E,y,-.146),p(E,y,.026),p(E,h,.026),p(E,h,-.146)].reverse(),0x70685a)
        }
      }
      f.perfil(ladrilloClinica,0,L,alto-.74,alto,-.51,-.03,'clay')
      f.perfil(ladrilloClinica,0,L,alto-.24,alto+.19,-.29,.21,'clay')
    }else{
      f.plano('clay',ladrilloClinica,0,L,-.41,alto,0)
      if(L>3.1)for(let k=1;k<5;k++){
        const y=k*paso+1.18
        f.plano('solid',0x515554,L*.34,L*.52,y,y+.58,.029)
      }
    }
  }
  const contorno=anillo.map(p=>new T.Vector2(...p))
  for(const indices of T.ShapeUtils.triangulateShape(contorno,[])){
    const p=indices.map(i=>P([anillo[i][0],alto,anillo[i][1]]))
    const [a,e,c]=p
    if((e[0]-a[0])*(c[2]-a[2])>(e[2]-a[2])*(c[0]-a[0]))p.reverse()
    b.face('cement',p,0x88837a)
  }
}

function viviendaParqueNovena116(b,[id,pisosCatastro,,ring],altura,T,n){
  const cotas=ring.map(([x,z])=>altura(x,z))
  const base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const edificioBlancoOnce=id===246685468,miradoresOnce=id===708248903,edificioGrisOnce=id===570623123,grisAvenida=id===1632387139,cremaAvenida=id===50598416
  const blanco=edificioBlancoOnce||id===1687150079||id===360607753||id===185611857,crema=id===1015605713,bandas=id===2062177863
  const frentePuente=id===785322586
  const mercurio=id===837464743||id===278952903,oficina=id===649921283
  const esquinaSur=id===1415377315
  const bloqueSur=esquinaSur||[473495762,622185086,678538154].includes(id)
  const norte=[853667167,429715279,278952903,837464743].includes(id)
  const accesoComercial=id===429715279
  const pisos=oficina?9:id===429715279?pisosCatastro-1:pisosCatastro
  const paso=3.14,alto=pisos*paso+.43
  const material=blanco||crema||oficina||edificioGrisOnce||grisAvenida||cremaAvenida?'solid':'clay'
  const grupoOcre=[1154576215,1991616215,2012234661,203176475,757109956,932956972,1844311424].includes(id)
  const muro=blanco?0xf0efe7:crema?0xe7e6de:oficina?0xadb3b4:edificioGrisOnce?0x62625b:grisAvenida?0xb7b8af:cremaAvenida?0xddd5c1:grupoOcre?0xcf9b7b:miradoresOnce?ladrilloSurColina116:bloqueSur?ladrilloSurColina116:bandas||id===790275089?0xcb9c83:ladrilloParque116
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.8)),z]
  const contorno=ring.map(v=>new T.Vector2(...v))
  const signo=Math.sign(T.ShapeUtils.area(contorno))
  for(let i=0;i<ring.length;i++){
    const f=frente({face(m,v,c,uv){
      b.face(m,v.map(P),c,uv)
    }},ring[i],ring[(i+signo+ring.length)%ring.length])
    const l=f.largo
    if(l<.08)continue
    const acceso=frentePuente&&i===3
    const fA=ring[i],fB=ring[(i+signo+ring.length)%ring.length]
    const fachadaPrincipal=norte||oficina?fB[0]<fA[0]-.71:fB[0]>fA[0]+.71
    const torreBlanca=id===360607753||id===185611857
    const balconEsquina=esquinaSur&&(fachadaPrincipal||fB[1]<fA[1]-.6)
    const mirador=id===278952903&&fachadaPrincipal&&l>3.8||miradoresOnce&&l>4.2
    const centroSur=id===622185086&&fachadaPrincipal&&l>5
    const nucleo=mercurio&&i===12&&fachadaPrincipal&&l>3.7
    const balcones=(edificioBlancoOnce||edificioGrisOnce||cremaAvenida)&&l>6||blanco&&(i===5||i===9||i===11||i===13)||
      (crema||bandas||norte||bloqueSur)&&fachadaPrincipal
    if(acceso){
      const a=l*.52,e=l*.78
      f.plano(material,muro,0,a,-.42,3.38,0)
      f.plano(material,muro,e,l,-.42,3.38,0)
      f.plano(material,muro,0,l,3.38,alto+.23,0)
      f.plano('solid',0x50584f,a,e,.15,2.27,-.59)
      f.perfil(0x9c9c90,a,e,2.28,2.44,-.59,.43,'cement')
      for(let k=0;k<3;k++){
        const d=1.23-k*.30,y=.20+k*.113
        f.perfil(0xada99b,a-.15,e+.08,y-.10,y,d-.30,d,'cement')
      }
      for(let s=.72;s<a-.51;s+=.43)
        if(n===2){
          b.rod('solid',0x65784e,P(f.p(s,.21,.75)),P(f.p(s+.062,.63,.80)),.19,.22,7)
          b.rod('solid',0xd1b950,P(f.p(s+.05,.48,.82)),P(f.p(s+.062,.67,.82)),.053,.054,7)
        }
      const q=f.p, inicio=e+.18, fin=e+1.12
      loteRampa116({face(m,v,c){b.face(m,v.map(P),c)},rod(m,c,a,e,r,R,s){b.rod(m,c,P(a),P(e),r,R,s)}},q,inicio,fin)
      if(n===2)accesibilidadFrente116(b,q,a-.26)
    }else if(nucleo){
      const a=l*.26,e=l*.73
      f.plano('clay',muro,0,a,-.35,alto+.23,0)
      f.plano('clay',muro,e,l,-.35,alto+.23,0)
      f.plano('glass',0x3d4a50,a,e,.16,alto-.45,-.08)
      f.perfil(muro,a-.085,e+.085,2.67,3.10,-.08,.12,'clay')
      for(let y=3.35;y<alto-.56;y+=paso)
        f.plano('solid',0x5b625d,a,e,y,y+.15,.044)
      if(n===2){
        for(const x of [a+.082,(a+e)*.50,e-.075])
          f.plano('solid',0x626c69,x-.025,x+.025,.32,alto-.56,.057)
        if(id===837464743)rotuloMercurio116(b,P,f,(a+e)*.5)
      }
      for(let j=0;j<3;j++){
        const d=.97-j*.25,y=.22+j*.11
        f.perfil(0xaead9e,a-.16,e+.16,y-.10,y,d-.23,d,'cement')
      }
      if(n===2)for(const x of [a-.17,e+.17]){
        const p=f.p
        b.rod('solid',0x81867d,P(p(x,.36,.98)),P(p(x,1.02,.98)),.023,.023,7)
        b.rod('solid',0x81867d,P(p(x,1.02,.98)),P(p(x,1.32,.24)),.023,.023,7)
      }
      continue
    }else if(accesoComercial&&fachadaPrincipal&&l>4){
      f.plano(material,muro,0,l,3.47,alto+.23,0)
      f.plano('glass',0x495550,.21,l-.21,.21,3.21,-.35)
      for(const x of [.23,l*.34,l*.68,l-.27])
        f.perfil(ladrilloParque116,x-.085,x+.087,-.22,3.5,-.36,.18,'clay')
      f.perfil(ladrilloParque116,0,l,3.12,3.55,-.31,.58,'clay')

    }else f.plano(material,muro,0,l,-.42,alto+.23,0)
    if(cremaAvenida){
      f.perfil(ladrilloSurColina116,.03,l-.04,-.18,.48,-.021,.09,'clay')
      f.perfil(0xd7d2c4,.02,l-.04,alto-.20,alto+.26,-.02,.21,'cement')
      if(l>2.7){
        for(const y of [alto+.37,alto+.98])f.plano('solid',0x616b62,.08,l-.08,y,y+.035,.048)
        for(let x=.14;x<l-.09;x+=n===2?.60:1.18)
          f.plano('solid',0x616b62,x-.014,x+.014,alto+.28,alto+1.00,.071)
      }
    }
    if(grisAvenida)f.perfil(0xbfc0b7,.035,l-.035,alto-.20,alto+.24,.014,.115,'cement')
    if(grupoOcre&&id!==757109956&&l>5.2&&fachadaPrincipal){
      for(let k=0;k<pisos;k++){
        const y=.71+k*paso,h=y+1.52
        f.plano('solid',0x514e49,.21,l-.21,y-.035,h+.062,.032)
        f.plano('glass',0x56686a,.27,l-.27,y+.05,h,.046)
        for(let x=.92;x<l-.31;x+=n===2?1.24:2.47)
          f.plano('solid',0x59625d,x-.025,x+.025,y+.06,h,.060)
        if(k){
          f.plano('cement',0xd0cbc1,.26,l-.25,y-.25,y-.06,.30)
          f.plano('glass',0x78877f,.28,l-.27,y-.05,y+.54,.322)
        }
      }
      f.perfil(muro,.05,l-.05,-.22,.48,.023,.11,'clay')
      for(let x=.18;x<l-.21;x+=n===2?.35:.69)
        f.plano('solid',0x655d52,x,x+.10,.41,.62,.119)
      if(id===1154576215&&l>8.0&&fA[1]<-2490&&fB[1]<-2490){
        const a=l*.38,e=l*.63
        f.perfil(muro,a-.25,e+.22,.29,alto+.47,.011,.34,'clay')
        f.perfil(0x4c5c5d,a,e,.44,alto+.30,.28,.39,'glass')
        for(let k=1;k<pisos;k++){
          const y=k*paso+.44
          f.plano('solid',0x636d66,a,e,y,y+.092,.404)
        }
        if(n===2)for(let x=a+.28;x<e-.19;x+=.57)
          f.plano('solid',0x65716a,x-.026,x+.026,.52,alto+.25,.410)
        for(let k=0;k<3;k++){
          const d=.30+.25*(3-k),y=.16+k*.098
          f.perfil(0xb0ab98,a-.28,e+.24,y-.082,y+.021,d-.23,d,'cement')
        }
      }
      if(id===203176475&&l>15&&fA[1]<-2465&&fB[1]<-2465){
        const a=l*.24,e=l*.48
        f.perfil(0x36454b,a,e,3.04,alto-.30,.018,.63,'glass')
        for(let y=3.3;y<alto-.5;y+=1.58)
          f.plano('solid',0x676f6a,a,e,y,y+.062,.64)
        f.perfil(0x555a53,a,e,.18,2.87,.031,.28,'glass')
        f.perfil(0xc1b8a8,a-.23,e+.23,2.68,3.03,.28,1.72,'cement')
        f.plano('solid',0x645e53,a+.17,e-.19,2.81,2.99,1.732)
        for(let k=0;k<4;k++){
          const d=1.67-k*.32,y=.23+k*.111
          f.perfil(0xafaa9c,a-.14,e+.14,y-.111,y,d-.32,d,'cement')
        }
      }
      if(id===2012234661&&l>6.0){
        const a=.165,e=l*.24
        f.perfil(0x324448,a,e,.29,alto-.21,.025,.205,'glass')
        for(let k=1;k<pisos;k++){
          const y=k*paso+.34
          f.plano('solid',0x636f68,a,e,y,y+.074,.211)
        }
      }
      continue
    }
    if(l<2.7)continue
    if(torreBlanca){
      for(let k=0;k<pisos;k++){
        const y=.62+k*paso,H=y+1.58
        f.plano('solid',0xb2b6af,.17,l-.17,y-.07,H+.074,.023)
        f.plano('glass',0x5e7176,.22,l-.22,y,H,.047)
        for(let x=1.17;x<l-.31;x+=n===2?1.26:2.52)
          f.plano('solid',0xc0c3bc,x-.025,x+.025,y,H,.064)
      }
      continue
    }
    if(edificioBlancoOnce&&l>3.3&&(fachadaPrincipal||i===27)){
      const a=.12,e=l-.12,junta=0x665648
      for(let k=0;k<pisos;k++){
        const y=.64+k*paso
        f.plano('solid',0x4f5755,a,e,y,y+1.83,.045)
        f.plano('glass',0x5d6e71,a+.093,e-.092,y+.083,y+1.75,.072)
        f.perfil(0xd9d9d0,a,e,y-.23,y+.28,.05,.36,'cement')
        if(n===2)for(let x=.94;x<e-.23;x+=1.65)
          f.plano('solid',0x5a625b,x-.025,x+.025,y+.31,y+1.74,.081)
      }
      if(i===27){
        const x=l*.19
        f.perfil(junta,x-.66,x+.61,-.18,alto-.09,.04,.45)
        f.plano('glass',0x56696a,x-.31,x+.29,1.31,alto-.39,.462)
      }
      continue
    }
    if(centroSur){
      const a=l*.25,e=l*.73
      f.plano('glass',0x465557,a,e,.64,alto-.71,.089)
      for(let k=1;k<pisos;k++){
        const y=.37+k*paso
        f.plano('solid',0x727b77,a,e,y,y+.131,.101)
      }
      if(n===2)for(let k=a+.38;k<e-.20;k+=.78)
        f.plano('solid',0x697571,k-.022,k+.022,.64,alto-.71,.109)
      continue
    }
    const M=Math.max(1,Math.round(l/3.36)),w=l/M
    for(let k=acceso||accesoComercial&&fachadaPrincipal&&l>4?1:0;k<pisos;k++){
      const y=.82+k*paso,h=y+1.70
      if(acceso||balcones&&l>5||oficina&&fachadaPrincipal)
        f.plano('solid',oficina?0x616d6a:0x544f49,.23,l-.24,y-.085,h+.071,.029)
      if(oficina&&fachadaPrincipal&&k>0)
        f.perfil(0xe3e3de,.12,l-.11,y-.38,y-.16,-.04,.71,'cement')
      if(oficina&&!fachadaPrincipal&&n===2&&k>0)for(let x=.29;x<l-.21;x+=.51)
        f.plano('solid',0x4e5859,x-.023,x+.023,y-.08,h+.16,.076)

      if((grisAvenida||cremaAvenida)&&k>0&&l>6){
        f.perfil(0xcccac0,.16,l-.17,y-.31,y-.15,-.021,.57,'cement')
        f.plano('solid',0xe0ddd0,.17,l-.18,y-.13,y+.31,.581)
        f.plano('glass',0x687a79,.19,l-.19,y+.32,y+.62,.584)
      }
      if((crema||bandas||bloqueSur)&&fachadaPrincipal&&!esquinaSur&&k>0)
        f.perfil(bandas?0xe1e1d5:0xc7c5b9,.15,l-.15,y-.39,y-.12,0,.48,'cement')
      for(let j=0;j<M;j++){
        const a=(j+(acceso?.041:.21))*w,e=(j+(acceso?.961:.79))*w
        const centroOscuro=oficina&&fachadaPrincipal&&Math.abs(j-(M-1)*.5)<=M*.25
        f.plano('solid',centroOscuro?0x3d4545:0x77746a,a-.082,e+.082,y-.081,h+.067,.032)
        f.plano('glass',centroOscuro?0x46565e:0x65716c,a,e,y,h,.048)
        if(mirador&&(miradoresOnce?j%2===0:j===0)&&k>0){
          f.perfil(muro,a-.10,e+.10,y-.18,y,.016,.38,'clay')
          f.perfil(0x7c8986,a,e,y,h,.01,.35,'glass')
          if(n===2)f.plano('solid',0x525b58,(a+e)*.5-.022,(a+e)*.5+.022,y,h,.376)
        }
        if(balconEsquina&&k>0&&j%2===0){
          f.perfil(0xd8d6ca,a-.20,e+.20,y-.25,y-.09,.017,.83,'cement')
          f.perfil(muro,a-.13,e+.12,y-.10,y+.44,.07,.824,'clay')
          f.perfil(0xe0dbcc,a-.15,e+.14,y+.44,y+.50,.07,.853,'cement')
        }else if(balcones&&k>0&&j%2===0){
          const avance=norte?.37:edificioGrisOnce?.73:.49
          f.perfil(norte?ladrilloParque116:0xcdcabf,a-.12,e+.12,y-.19,y-.04,.01,avance,norte?'clay':'cement')
          f.plano(edificioBlancoOnce||edificioGrisOnce?'glass':'solid',0x778a86,a-.07,e+.07,y-.04,y+.66,avance+.004)
        }
        if(n===2)f.plano('solid',0x555951,(a+e)*.5-.026,(a+e)*.5+.026,y,h,.062)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(contorno,[])){
    const v=tri.map(i=>P([ring[i][0],alto,ring[i][1]])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x85837b)
  }
  if(edificioBlancoOnce||miradoresOnce){
    const [x,z]=edificioBlancoOnce?[608.3,-2495.3]:[606.5,-2607.0]
    const y=alto+base-altura(x,z)
    b.box(material,muro,x,y+.55,z,edificioBlancoOnce?9.2:5.8,1.1,4.2)
    if(edificioBlancoOnce){
      b.box('cement',0xc8c9c1,x+1.35,y+1.30,z-.53,5.9,.43,2.9)
      for(const lado of [-1,1]){
        const a=x-4.75,e=x+4.75,d=z+lado*3.08
        b.rod('solid',0x626d68,[a,y+.85,d],[e,y+.85,d],.025,.025,6)
        for(let q=a;q<=e;q+=.61)
          b.rod('solid',0x626d68,[q,y+.10,d],[q,y+.85,d],.015,.015,5)
      }
      b.rod('solid',0x777c75,[x+2.80,y+1.26,z+.57],[x+2.80,y+3.36,z+.57],.026,.021,7)
    }
    if(miradoresOnce)b.box(material,muro,x+1.2,y+1.28,z-.31,3.4,.43,2.7)
    if(edificioBlancoOnce)for(const dx of [-3.0,-.40,2.2]){
      const bajo=[x+dx,y+1.22,z-1.27],alto=[x+dx,y+1.55,z-.12]
      const ancho=1.43
      b.face('glass',[bajo,alto,[alto[0]+ancho,alto[1],alto[2]],[bajo[0]+ancho,bajo[1],bajo[2]]],0x485c68)
      for(const extremo of [bajo,alto])
        b.rod('solid',0xa9b1ac,extremo,[extremo[0]+ancho,extremo[1],extremo[2]],.019,.019,5)
    }
  }
  if(id===1844311424){
    const x=324.1,z=-2428.7,y=alto+base-altura(x,z)
    for(const dx of [-2.49,2.44]){
      b.box('clay',muro,x+dx,y+.86,z,.92,1.72,.88)
      b.box('cement',0xc2baac,x+dx,y+1.75,z,1.04,.11,1.00)
    }
    for(const dx of [-3.65,3.65])for(const dz of [-2.36,2.39])
      b.rod('steel',0x6c726c,[x+dx,y+.02,z+dz],[x+dx,y+2.78,z+dz],.045,.044,8)
    for(let dx=-3.65;dx<3.72;dx+=n===2?.92:1.84)
      b.rod('steel',0x737975,[x+dx,y+2.78,z-2.38],[x+dx,y+2.78,z+2.42],.045,.045,7)
    for(const d of [-2.38,2.42])
      b.rod('steel',0x737975,[x-3.68,y+2.79,z+d],[x+3.67,y+2.79,z+d],.055,.055,7)
  }
  if(id===1154576215){
    const x=537.5,z=-2488.8,y=alto+base-altura(x,z)
    b.box('clay',muro,x,y+1.00,z,4.51,2.02,4.21,-.244)
    b.box('glass',0x58676a,x-.51,y+1.09,z-2.04,2.07,1.31,.084,-.244)
    b.box('cement',0xa59d89,x,y+2.05,z,4.68,.15,4.38,-.244)
    if(n===2)for(const dx of [-1.17,1.22]){
      b.rod('solid',0x657067,[x+dx,y+2.06,z],[x+dx,y+3.92,z],.025,.020,7)
      b.rod('solid',0x899081,[x+dx-.34,y+3.66,z],[x+dx+.35,y+3.66,z],.018,.017,6)
    }
  }
  if(id===757109956){
    const x=486.3,z=-2439.7,y=alto+base-altura(x,z)
    b.box('clay',muro,x,y+.50,z,10.1,.96,6.17,-.25)
    b.box('cement',0xc9c2b0,x-1.61,y+1.12,z,4.99,.34,3.12,-.25)
    for(const dx of [-3.61,3.63])for(const dz of [-2.29,2.27])
      b.rod('solid',0xc8c4b5,[x+dx,y+.96,z+dz],[x+dx,y+2.20,z+dz],.043,.039,7)
    for(let dx=-3.61;dx<3.71;dx+=1.18)
      b.rod('solid',0xbfbeaf,[x+dx,y+2.19,z-2.42],[x+dx,y+2.19,z+2.42],.029,.028,6)
  }
  if(id===2012234661){
    const x=508.1,z=-2472.6,y=alto+base-altura(x,z)
    b.box('clay',muro,x,y+.82,z,13.24,1.61,7.09,-.249)
    b.box('clay',muro,x+2.98,y+1.91,z+.63,6.14,.62,4.22,-.249)
    if(n===2){
      for(const dx of [-5.60,5.61])for(const dz of [-2.67,2.67])
        b.rod('solid',0x6c7366,[x+dx,y+1.52,z+dz],[x+dx,y+2.93,z+dz],.042,.040,6)
      for(let dx=-5.6;dx<5.65;dx+=1.04)
        b.rod('solid',0x7c7f71,[x+dx,y+2.91,z-2.68],[x+dx,y+2.91,z+2.68],.026,.026,6)
    }
  }
  if(id===360607753||id===185611857){
    const [x,z]=id===360607753?[675.02,-2601.3]:[674.9,-2619.8]
    const y=alto+base-altura(x,z)
    b.box('solid',0xd4d6cf,x,y+.40,z,5.3,.82,4.1)
    if(n===2)for(const dx of [-1.42,1.77]){
      b.rod('solid',0x757e75,[x+dx,y+.70,z],[x+dx,y+2.65,z],.023,.022,6)
      b.rod('solid',0x959c94,[x+dx-.31,y+2.27,z],[x+dx+.39,y+2.27,z],.018,.016,6)
    }
  }
  if(id===1669336885){
    const x=697.8,z=-2592.0,y=alto+base-altura(x,z)
    b.box('solid',0xc7cac4,x,y+1.05,z,8.29,2.13,6.45)
    b.box('glass',0x687b7c,x,y+1.08,z+3.234,6.89,.88,.066)
    b.box('cement',0xacb0a8,x,y+2.12,z,8.49,.20,6.65)
  }
  if(mercurio){
    const z=ring.reduce((s,p)=>s+p[1]/ring.length,0)+1.24
    const x=ring.reduce((s,p)=>s+p[0]/ring.length,0)
    const y=alto+base-altura(x,z)
    b.box('clay',muro,x,y+.44,z,2.62,.91,1.96)
    b.box('clay',muro,x+.19,y+1.04,z-.19,1.46,.61,1.46)
  }
  if(crema){
    const x=795.8,z=-2530.7,y=alto+base-altura(x,z)
    b.box('solid',muro,x,y+.40,z,2.15,.82,2.46)
    if(n===2)for(let a=-.95;a<=.94;a+=.27)
      b.rod('solid',0x757f7a,[x+a,y,z+2],[x+a,y+.87,z+2],.022,.021,6)
  }
  if(id===1687150079)for(const [x,z] of [[828.9,-2527.2],[833.5,-2527.4]])
    b.box('solid',0xd3d2ca,x,alto+.35+base-altura(x,z),z,1.75,.66,1.12)
  if(frentePuente)for(const [x,z] of [[825.80,-2615.47],[836.63,-2619.10]]){
    const y=alto+base-altura(x,z)
    b.box('clay',muro,x,y+.87,z,2.05,1.74,1.04)
    if(n===2)b.rod('solid',0x6e7269,[x,y+1.37,z],[x,y+2.86,z],.026,.021,7)
  }
  if(norte&&n===2)for(const [x,z] of id===429715279?[[788.2,-2615.9],[792.4,-2616.4]]:id===853667167?[[810.1,-2619.1]]:[]){
    const y=alto+base-altura(x,z)
    b.box('clay',ladrilloParque116,x,y+.28,z,.81,.54,.82)
    b.box('solid',0x71825b,x,y+.63,z,.72,.17,.72)
    b.rod('solid',0x5e744d,[x,y+.61,z],[x+.10,y+.98,z+.05],.16,.19,7)
  }
  if(id===473495762)for(const [x,z] of [[750.5,-2528.4],[755.0,-2525.7]]){
    const y=alto+base-altura(x,z)
    b.box('clay',muro,x,y+.49,z,1.47,.97,1.40)
    if(n===2)b.rod('solid',0x73786d,[x,y+.81,z],[x+.05,y+1.82,z],.025,.020,7)
  }
  if(id===622185086)for(const [x,z] of [[719.5,-2521.1],[729.0,-2515.3]]){
    const y=alto+base-altura(x,z)
    b.box('clay',muro,x,y+.64,z,1.94,1.26,1.33)
    if(n===2)b.rod('solid',0x7c7f76,[x,y+1.15,z],[x+.034,y+2.29,z],.026,.018,7)
  }
  if(id===790275089)for(const [x,z] of [[770.7,-2525.7],[775.1,-2524.8]]){
    const y=alto+base-altura(x,z)
    b.box('clay',muro,x,y+.36,z,1.33,.71,1.14)
    b.box('clay',muro,x,y+.68,z,.72,.58,.81)
    if(n===2)b.rod('solid',0x737871,[x,y+.77,z],[x,y+1.57,z+.09],.024,.021,7)
  }
  if(id===1997431751)for(const [x,z] of [[862.9,-2646.07],[867.2,-2656.2]]){
    const y=alto+base-altura(x,z)
    b.box('clay',ladrilloParque116,x,y+.30,z,.63,1.43,.61)
    b.box('clay',ladrilloParque116,x,y+1.015,z,.71,.14,.69)
  }
}

function rotuloMercurio116(b,P,f,centro){
  const p=f.p
  const trazos={
    e:[[[.05,.39],[.59,.39],[.58,.58],[.45,.70],[.20,.70],[.05,.55],[.05,.20],[.19,.06],[.47,.06],[.60,.14]]],
    d:[[[.55,.07],[.55,1]],[[.55,.57],[.45,.70],[.18,.70],[.05,.56],[.05,.20],[.20,.06],[.46,.07],[.55,.17]]],
    '.':[[[.29,.06],[.29,.12]]],
    m:[[[.03,.06],[.03,.67],[.14,.70],[.33,.64],[.35,.06]],[[.35,.55],[.47,.69],[.62,.69],[.72,.56],[.72,.06]]],
    r:[[[.11,.06],[.11,.70],[.23,.70],[.49,.70]]],
    c:[[[.60,.61],[.46,.70],[.18,.70],[.05,.53],[.05,.20],[.19,.06],[.47,.06],[.60,.14]]],
    u:[[[.05,.70],[.05,.20],[.19,.06],[.43,.06],[.58,.20],[.58,.70]],[[.58,.20],[.58,.06]]],
    i:[[[.31,.06],[.31,.68]],[[.31,.82],[.31,.91]]],
    o:[[[.20,.06],[.05,.20],[.05,.55],[.19,.70],[.44,.70],[.59,.55],[.59,.21],[.44,.06],[.20,.06]]]
  }
  const texto='ed. mercurio'
  for(let i=0;i<texto.length;i++){
    const q=centro+(texto.length*.5-i)*.182
    const Q=([x,y])=>P(p(q-x*.193,2.749+y*.271,.145))
    for(const tramo of trazos[texto[i]]??[])for(let j=1;j<tramo.length;j++)
      b.rod('solid',0xe0dbcf,Q(tramo[j-1]),Q(tramo[j]),.016,.016,6)
  }
}

function plazaPuente116(b,n){
  const P=(x,z,y)=>[x,y,z+.058*(x-798)]
  const tonos=[0xb5856d,0xb4866e,0xad7b65,0xb7836a]
  for(let x=785.5;x<813.35;x+=.93){
    const t=Math.min(x+.90,813.4)
    for(let j=0;j<5;j++){
      const a=-2602.48-j*.60,e=a-.574
      b.face('pavers',[P(x,a,.224),P(t,a,.224),P(t,e,.224),P(x,e,.224)],j===3?0xa6a49a:tonos[(Math.round(x*3)+j)%4],
        [x*.66,0,t*.66,0,t*.66,.63,x*.66,.63])
    }
  }
  for(const x of [790.54,806.72]){
    for(let j=0;j<3;j++)
      b.box('clay',ladrilloParque116,...P(x,-2605.93-j*.23,.224+j*.073),1.83,.15,.37,.058)
    b.box('clay',ladrilloParque116,...P(x+1.71,-2604.77,.49),.68,.46,1.63,.058)
    for(let j=0;j<4;j++){
      const z=-2605.27+j*.32
      b.rod('solid',j%2?0x7c8554:0x68805b,P(x+1.73,z,.65),P(x+1.78,z,.95),.13,.16,7)
    }
  }
  for(const x of [790.77,806.44]){
    b.box('cement',0xa5a49a,...P(x,-2603.69,.65),1.63,.15,.51,.058)
    for(const a of [-.61,.61])b.box('cement',0x94978e,...P(x+a,-2603.69,.44),.18,.36,.39,.058)
  }
  if(n!==2)return
  for(const [x,z] of [[795.21,-2603.93],[795.65,-2603.93]]){
    b.rod('solid',0x767c76,P(x,z,.31),P(x,z,.94),.151,.169,9)
    b.rod('solid',0x999c90,P(x,z,.94),P(x,z,.98),.175,.171,9)
  }
  for(const X of [797.12,797.66,798.20]){
    const Z=-2604.36
    const Q=(s,h)=>P(X,Z+s,h)
    for(const a of [-.27,.27])b.rod('solid',0x858b83,Q(a,.23),Q(a,.66),.027,.027,7)
    for(let j=0;j<6;j++){
      const a=j*Math.PI/6,e=(j+1)*Math.PI/6
      b.rod('solid',0x858b83,Q(.27*Math.cos(a),.66+.21*Math.sin(a)),Q(.27*Math.cos(e),.66+.21*Math.sin(e)),.027,.027,7)
    }
  }
  const x=806.8,z=-2604.69
  b.rod('solid',0x6f766b,P(x,z,.23),P(x,z,2.33),.029,.028,7)
  b.rod('solid',0xddded0,P(x,z,2.30),P(x,z,2.56),.083,.052,10)
}

function loteRampa116(b,p,a,e){
  const cara=[p(a,.48,.21),p(e,.48,.21),p(e,.207,2.13),p(a,.207,2.13)]
  const [A,E,C]=cara
  if((E[2]-A[2])*(C[0]-A[0])<(E[0]-A[0])*(C[2]-A[2]))cara.reverse()
  b.face('cement',cara,0xb9b7ae)
  for(const x of [a,e])
    b.rod('solid',0x858a83,p(x,1.18,.22),p(x,.90,2.09),.022,.024,7)
}

function accesibilidadFrente116(b,p,x){
  const q=(a,y,d=.050)=>p(x+a,y+1.46,d)
  b.face('solid',[q(-.15,-.15),q(-.15,.15),q(.15,.15),q(.15,-.15)],0x276289)
  const c=0xe8efec
  for(let k=0;k<10;k++){
    const a=(.18+1.65*k/10)*Math.PI,e=(.18+1.65*(k+1)/10)*Math.PI
    const arco=t=>q(-.015+.064*Math.cos(t),-.035+.064*Math.sin(t),.058)
    b.rod('solid',c,arco(a),arco(e),.008,.009,6)
  }
  b.rod('solid',c,q(-.019,.101,.058),q(-.019,.099,.076),.016,.016,7)
  const camino=[[-.024,.065],[-.018,.008],[.051,.01],[.083,-.053],[.118,-.041]]
  for(let k=1;k<camino.length;k++)
    b.rod('solid',c,q(...camino[k-1],.058),q(...camino[k],.058),.009,.009,6)
}

function oficinaGrisColina116(b,[,,,ring],altura,n,T){
  const cotas=ring.map(p=>altura(...p)),base=(Math.max(...cotas)+Math.min(...cotas))*.5
  const contorno=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(contorno))
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/4.12)),z]
  const lote={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const gris=0xb9bdb8,oscuro=0x4c5c5f,techo=31.08
  for(let i=0;i<ring.length;i++){
    const f=frente(lote,ring[i],ring[(i+signo+ring.length)%ring.length]),l=f.largo
    const calle=i===1||i===2,a=l*.34,e=l*.62
    if(calle){
      const fondo=-.88
      f.plano('cement',gris,0,l,5.34,techo,fondo)
      f.perfil(gris,0,.27,5.34,techo,fondo,.29,'cement')
      f.perfil(gris,l-.27,l,5.34,techo,fondo,.29,'cement')
    }else f.plano('solid',gris,0,l,5.34,techo,0)
    if(calle){
      f.plano('glass',0x576c67,a,e,.32,5.29,-.56)
      f.plano('solid',0x3d4643,.19,a-.14,.14,3.16,-.89)
      f.plano('solid',0x778b72,.18,a-.16,3.16,3.58,-.82)
      f.plano('cement',gris,.18,a-.16,3.58,5.27,-.82)
      f.plano('cement',gris,e,l,.0,5.34,.0)
      for(const q of [a-.11,e+.11]){
        const A=P(f.p(q,.14,.218)),B=P(f.p(q,5.28,.218))
        b.rod('cement',0xa5aaa2,A,B,.26,.26,10)
      }
      if(n===2)for(let q=a+.62;q<e-.40;q+=1.44)
        f.plano('solid',0x808d86,q-.028,q+.028,.39,5.14,-.51)
    }else f.plano('cement',gris,0,l,-.39,5.34,0)
    for(let k=0;k<8;k++){
      const y=5.38+k*3.18
      const x=calle?a:.26,X=calle?e:l-.25
      f.plano('glass',oscuro,x,X,y+.36,y+2.52,.047)
      f.plano('solid',0x6f7773,x,X,y+2.54,y+2.66,.061)
      if(calle){
        f.perfil(gris,.26,l-.25,y-.013,y+.25,-.86,.69,'cement')
        if(n===2)for(let h=y+.70;h<y+2.55;h+=.34)
          f.plano('solid',0x68716d,a,e,h,h+.069,.088)
        for(const [A,E] of [[.25,a-.39],[e+.38,l-.26]]){
          const M=Math.max(2,Math.round((E-A)/2.88)),w=(E-A)/M
          for(let j=0;j<M;j++){
            const q=A+j*w
            f.perfil(gris,q,q+.14,y+.21,y+3.17,-.84,.62,'cement')
            f.plano('glass',0x6e807e,q+w*.16,q+w*.84,y+.43,y+2.26,-.855)
            if(k<7)f.plano('glass',0x85948e,q+.16,q+w-.11,y+.26,y+.93,.64)
          }
        }
      }
    }
    f.perfil(gris,0,l,techo-.34,techo+.42,-.05,calle?.42:.14,'cement')
    if(calle)f.plano('solid',0x5c6562,a-.12,e+.13,techo-.93,techo-.35,.075)
    if(i===1&&n===2)for(const offset of [-.82,-.56,-.30,-.03,.25,.56,.80]){
      const q=l*.77+offset
      f.plano('solid',0xe0e0d9,q,q+.11,techo-.275,techo-.10,.424)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(contorno,[])){
    const v=tri.map(i=>P([ring[i][0],techo,ring[i][1]])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x9fa09a)
  }
}

function plazaTorreGris116(b,n){
  const P=(x,z,y)=>[x,y,z-.20*(x-725)]
  for(let x=715.2;x<737.9;x+=1.25){
    const e=Math.min(x+1.22,737.9)
    for(let j=0;j<4;j++){
      const z=-2585.93-j*.66
      b.face(j===1?'cement':'pavers',[P(x,z,.238),P(e,z,.238),P(e,z-.63,.238),P(x,z-.63,.238)],
        j===1?0xa9a8a0:0xb58e79,[x*.54,0,e*.54,0,e*.54,.79,x*.54,.79])
    }
  }
  for(const x of [718.25,736.27]){
    b.box('cement',0xa5a49a,...P(x,-2587.78,.62),1.42,.135,.53,.197)
    for(const a of [-.49,.49])b.box('cement',0x9a9d92,...P(x+a,-2587.78,.41),.17,.36,.41,.197)
  }
  if(n!==2)return
  for(const x of [719.91,721.34,722.77,733.88,735.41])
    b.rod('solid',0xc5a55a,P(x,-2585.69,.22),P(x,-2585.69,.77),.069,.066,7)
  const x=734.6,z=-2587.72
  b.rod('solid',0x7d837a,P(x,z,.22),P(x,z,2.60),.030,.028,7)
  const S=(a,h,d)=>P(x+a,z+d,h)
  b.face('solid',[S(-.32,2.58,.026),S(0,2.06,.026),S(.32,2.58,.026)],0x9e4841)
  b.face('solid',[S(-.249,2.53,.032),S(0,2.13,.032),S(.249,2.53,.032)],0xdddcd0)
}

function retirosSurColina116(b,n){
  const P=(x,z,y)=>[x,y,z-.083*(x-729)]
  for(const [a,e] of [[719.04,725.75],[730.72,737.81]]){
    b.box('clay',0xb78b73,...P((a+e)*.5,-2532.75,.35),e-a,.37,.41,.084)
    if(n===2)for(let x=a+.28;x<e-.16;x+=.48)
      b.rod('solid',0x73835b,P(x,-2532.71,.47),P(x+.08,-2532.66,.83),.16,.19,7)
  }
  if(n!==2)return
  const x=733.15,z=-2536.20
  b.rod('solid',0x868a80,P(x,z,.24),P(x,z,5.63),.047,.029,7)
  for(const d of [-1,1]){
    b.rod('solid',0x868a80,P(x,z,5.60),P(x+.032,z+d*.73,5.91),.029,.024,7)
    b.box('solid',0x737970,...P(x+.032,z+d*.82,5.90),.23,.095,.39)
  }
}

function rotuloPanaderia116(T,mats){
  const material='panaderiaColina116'
  if(mats[material])return material
  if(typeof document==='undefined')return null
  const atlas=document.createElement('canvas')
  atlas.width=512
  atlas.height=256
  const c=atlas.getContext('2d')
  function marca(x,y,r){
    for(const [f,color] of [[1,'#e8ae40'],[.87,'#ba2430'],[.76,'#e9b949']]){
      c.beginPath()
      c.fillStyle=color
      c.arc(x,y,r*f,0,Math.PI*2)
      c.fill()
    }
    c.fillStyle='#8e1b25'
    c.font=`bold italic ${r*.82}px Georgia, serif`
    c.textAlign='center'
    c.textBaseline='middle'
    c.fillText('Pan',x,y+1,r*1.52)
  }
  c.fillStyle='#b51c2b'
  c.fillRect(0,0,512,112)
  c.font='bold italic 68px Georgia, serif'
  c.textAlign='center'
  c.textBaseline='middle'
  c.fillStyle='#fff5e8'
  c.fillText('Pan Pa’ Ya!',204,53,343)
  marca(429,56,44)
  marca(65,180,57)
  const mapa=new T.CanvasTexture(atlas)
  mapa.colorSpace=T.SRGBColorSpace
  mapa.anisotropy=4
  mats[material]=new T.MeshBasicMaterial({map:mapa,alphaTest:.45})
  return material
}

function accesoPanaderia116(b,n,material){
  const Q=(x,y,z)=>[x,y,z+.018*(x-668)]
  b.face('pavers',[Q(660.0,.341,-2563.52),Q(675.3,.341,-2563.52),Q(675.3,.341,-2567.25),
    Q(660.0,.341,-2567.25)],0xb48d77,[0,0,9.1,0,9.1,2.2,0,2.2])
  for(const x of [661.41,664.30,669.03,673.03])
    b.rod('solid',0x818781,Q(x,.29,-2561.89),Q(x,.84,-2561.89),.067,.066,8)
  for(let j=0;j<3;j++)
    b.box('pavers',0xb38e7a,...Q(666.51,.281+j*.054,-2563.23-j*.243),2.3,.074,.24,.018)
  for(let k=0;k<3;k++)for(let j=0;j<8;j++)
    b.box('solid',j%2?0x41403b:0xd4aa47,...Q(665.50+j*.285,.323+k*.054,-2563.11-k*.243),.284,.021,.035,.018)
  for(const [a,e] of [[660.8,663.35],[669.65,671.84],[673.75,675.45]]){
    const z=-2566.75
    b.box('cement',0xa09882,...Q((a+e)*.5,.43,z),e-a,.23,.53,.018)
    b.box('solid',0x5c7050,...Q((a+e)*.5,.66,z),e-a-.09,.25,.43,.018)
    if(n===2)for(let x=a+.18;x<e-.14;x+=.34)
      b.rod('solid',0x6b8056,Q(x,.70,z),Q(x+.06,.88,z+.019),.158,.17,7)
  }
  b.face('pavers',[Q(657.2,.317,-2561.8),Q(659.1,.317,-2561.8),
    Q(659.1,.317,-2562.23),Q(657.2,.317,-2562.23)],0xc9a647)
  for(const [x,z,r] of [[660.87,-2563.02,.25],[669.13,-2563.24,.31]]){
    b.rod('solid',0x6b7067,Q(x,.344,z),Q(x,.356,z),r,r,16)
    b.rod('solid',0x96978b,Q(x,.356,z),Q(x,.363,z),r-.027,r-.026,16)
  }
  b.box('solid',0x767b71,...Q(664.0,.348,-2562.7),.62,.047,.34,.018)
  const x=659.90,z=-2563.63
  b.rod('cement',0x828681,Q(x,.33,z),Q(x,3.09,z),.050,.037,8)
  if(material){
    const f=frente(b,[x+.55,z+.037],[x-.55,z+.037])
    const p=f.p
    b.face(material,[p(.02,2.55,.020),p(.02,3.65,.020),p(1.08,3.65,.020),p(1.08,2.55,.020)],
      0xffffff,[.25,.075,.25,.52,.004,.52,.004,.075])
  }
  if(n!==2)return
  for(const x of [657.01,658.02]){
    const z=-2564.39
    b.box('solid',0x746047,x,.63,z,.77,.38,.79,.12)
    b.box('solid',0x8b7153,x,.86,z,.82,.078,.84,.12)
    for(const dx of [-.33,.33]){
      b.rod('solid',0x4d4e42,[x+dx,.51,z-.105],[x+dx,.51,z+.105],.204,.204,10)
      b.rod('solid',0x8b8472,[x+dx,.51,z-.108],[x+dx,.51,z-.136],.051,.051,7)
    }
    for(let j=0;j<5;j++){
      const d=x+(j-2)*.14,a=z+.16*Math.sin(j*2.4),h=1.15+.12*Math.sin(j*2.2)
      b.rod('solid',0x597149,[d,.84,a],[d+.051,h,a-.036],.015,.017,6)
      b.rod('solid',0xd3a438,[d+.051,h,a-.035],[d+.051,h,a+.019],.085,.081,8)
      b.rod('solid',0x785637,[d+.051,h,a+.02],[d+.051,h,a+.030],.037,.036,8)
    }
  }
  b.rod('solid',0x777d74,Q(654.9,.26,-2557.31),Q(654.9,1.11,-2557.31),.228,.231,10)
  b.rod('solid',0x515951,Q(654.9,1.11,-2557.31),Q(654.9,1.14,-2557.31),.204,.204,10)
  b.box('solid',0x858980,...Q(657.04,.83,-2559.27),.79,1.2,.47,.018)
  const gabinete=frente(b,[657.43,-2559.01],[656.66,-2559.01])
  gabinete.barra(0x577384,.12,.73,.51,1.17,.018,.037)
  gabinete.barra(0x965f67,.22,.70,.59,1.03,.020,.044)
  gabinete.barra(0xb5a057,.26,.91,.69,.82,.022,.039)
}

function cerramientoSurColina116(b,n){
  const T=(x,z,y)=>[x,y,z-.266*(x-660)]
  for(const [a,e] of [[658.1,664.6],[666.5,672.5],[674.32,679.45]]){
    b.box('clay',ladrilloSurColina116,...T((a+e)*.5,-2529.68,.43),e-a,.61,.52,-.26)
    b.box('cement',0xbcb5a7,...T((a+e)*.5,-2529.68,.771),e-a,.074,.57,-.26)
    if(n===2)for(let x=a+.24;x<e-.15;x+=.47)
      b.rod('solid',0x687b4e,T(x,-2528.87,.26),T(x+.035,-2528.77,1.01),.21,.28,7)
  }
  if(n!==2)return
  const x=673.76,z=-2530.07
  b.rod('solid',0x737e78,[x,.25,z],[x,2.71,z],.040,.036,7)
  const f=frente(b,[x-.67,z-.068],[x+.62,z-.018])
  f.perfil(0x426f57,.004,1.27,2.29,2.76,-.024,.029)
  f.barra(0xe1e3d3,.81,2.53,1.14,2.53,.034,.045)
  f.barra(0xe1e3d3,.99,2.64,1.15,2.53,.034,.037)
  f.barra(0xe1e3d3,.99,2.42,1.15,2.53,.034,.037)
}

function localColina116(b,[,,,ring],n,T,mats){
  const material=rotuloPanaderia116(T,mats)
  const forma=ring.map(p=>new T.Vector2(...p))
  const signo=Math.sign(T.ShapeUtils.area(forma))
  for(let i=0;i<ring.length;i++){
    const cara=frente(b,ring[i],ring[(i+signo+ring.length)%ring.length])
    const l=cara.largo
    if(l<.1)continue
    cara.plano('solid',0xa7a291,0,l,-.38,3.77,0)
    cara.perfil(0x787367,0,l,3.53,3.77,-.013,.141,'cement')
    const fachada=i===0||i>=2
    if(fachada){
      cara.perfil(0xb51c2b,0,l,2.72,3.45,.052,.188)
      if(l>2){
        const P=cara.p,a=.09,e=l-.09
        cara.plano('solid',0x3c403b,a,e,2.37,2.55,.88)
        b.face('solid',[P(a,2.54,.88),P(a,2.70,.16),P(e,2.70,.16),P(e,2.54,.88)],0x4a4f47)
        b.face('solid',[P(e,2.37,.88),P(e,2.57,.16),P(a,2.57,.16),P(a,2.37,.88)],0x3a4039)
      }
      if((i===0||i===5)&&material){
        const p=cara.p,a=l*.44-1.62,e=a+3.24
        b.face(material,[p(a,2.739,.194),p(a,3.414,.194),p(e,3.414,.194),p(e,2.739,.194)],
          0xffffff,[.976,.567,.976,.993,.01,.993,.01,.567])
      }
    }
    if(fachada&&l>2){
      const paños=Math.max(1,Math.round(l/2.52)),paso=l/paños
      for(let j=0;j<paños;j++){
        const a=(j+.17)*paso,e=(j+.86)*paso
        cara.plano('solid',0x747065,a-.08,e+.08,.39,2.52,.024)
        cara.plano('glass',0x67726e,a,e,.46,2.44,.032)
        if(n===2)cara.plano('solid',0x8c8a7d,(a+e)*.5-.026,(a+e)*.5+.026,.46,2.44,.039)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>[ring[i][0],3.77,ring[i][1]]),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x8e897e)
  }
  accesoPanaderia116(b,n,material)
}

function andenesColina116(b,n,norte){
  function suelo(material,color,[x,z],[X,Z],a,e,y){
    b.face(material,[[x,y,z+a],[X,y,Z+a],[X,y,Z+e],[x,y,z+e]],color,
      [0,0,(X-x)*.6,0,(X-x)*.6,(a-e)*.6,0,(a-e)*.6])
  }
  function serie(m,c,pares,a,e,y){
    for(let j=1;j<pares.length;j++)suelo(m,c,pares[j-1],pares[j],a,e,y)
  }
  if(norte){
    const anden=[[661,-2557.9],[683,-2563.1],[692.1,-2568.7],[730.7,-2583.9]]
    serie('pavers',0xc3977e,anden,1.96,.24,.301)
    const med=[[689,-2553.7],[713,-2559.4],[742.4,-2566.5]]
    serie('grass',0x7d8d57,med,4.02,2.19,.304)
    serie('pavers',0xc4b8a4,med,4.23,4.01,.31)
    serie('pavers',0xc4b8a4,med,2.18,1.98,.31)
    serie('road',0x826755,med,1.96,.36,.301)
    if(n===2)serie('solid',0xd3cbbb,med,1.93,1.87,.311)
    suelo('pavers',0xa8a6a0,[669.2,-2568.6],[675.1,-2570.0],.82,-.73,.32)
    for(let j=0;j<3;j++)
      b.box('clay',0xb98f74,677.82,.30+j*.09,-2569.8-j*.26,1.97,.15,.26,-.25)
    for(const x of [690.6,694.8,700.3]){
      const z=-2570.1-.37*(x-694.8)
      b.box('clay',0xb98f74,x,.42,z,2.02,.29,.67,-.35)
      b.box('grass',0x798257,x,.57,z,1.83,.10,.49,-.35)
      for(let j=-2;j<3;j++)b.rod('solid',x===690.6?0xa9ac5c:0x536b45,
        [x+j*.34,.58,z],[x+j*.34,.85+(x===700.3?.21:0),z-.12*j],.19,.21,7)
    }
    if(n!==2)return
    for(const x of [675.2,678.1,680.9])
      b.rod('cement',0x898e8a,[x,.30,-2565.6],[x,.87,-2565.6],.085,.085,9)
    const post=[703.3,-2575.08],q=(x,y,z)=>[post[0]+x,y,post[1]+z]
    b.rod('solid',0x717a72,q(0,.30,0),q(0,2.51,0),.034,.031,7)
    const f=frente(b,[post[0]+.24,post[1]],[post[0]-.24,post[1]+.11])
    f.perfil(0x245c85,0,f.largo,2.05,2.53,-.024,.027)
    f.plano('solid',0xe1e7df,.151,.20,2.14,2.45,.030)
    for(const [x,y,e,h] of [[.20,2.41,.318,2.45],[.20,2.28,.318,2.32],[.28,2.31,.318,2.42]])
      f.plano('solid',0xe1e7df,x,e,y,h,.030)
    for(const x of [690.1,690.72]){
      const f=frente(b,[x+.31,-2567.25],[x-.31,-2567.25])
      const p=f.p
      for(const s of [.08,.54])b.rod('solid',0x747d78,p(s,.32,0),p(s,.68,0),.026,.026,7)
      b.rod('solid',0x747d78,p(.08,.68,0),p(.54,.68,0),.026,.026,7)
    }
    const x=666.45,z=-2562.5
    b.box('solid',0x454d49,x,.68,z,.84,.52,.59,-.25)
    b.box('solid',0x765e4a,x,.97,z,.89,.10,.65,-.25)
    for(const a of [-.40,.40])for(const d of [-.26,.26])
      b.rod('solid',0x646761,[x+a,.97,z+d],[x+a,1.93,z+d],.016,.017,6)
    b.box('solid',0xb13e37,x,1.94,z,1.20,.08,.86,.12)
    return
  }
  const anden=[[660,-2533.2],[690.5,-2541.5],[721.4,-2544.6],[732.8,-2546.9]]
  serie('pavers',0xc3977e,anden,2.13,.27,.301)
  if(n===2)for(const x of [678.6,681.0,683.3,694.5,697.1]){
    const z=-2533.50-.25*(x-681.0)
    b.rod('solid',0x667650,[x,.24,z],[x,.64,z],.18,.37,9)
    b.rod('solid',0x73865a,[x,.64,z],[x+.03,.95,z],.37,.18,9)
  }
}

function ciclorrutaOnce116(b,n){
  for(let z=-2575.3;z<-2554.35;z+=2.6){
    const Z=Math.min(z+1.86,-2554.35),x=646.77+(z+2565)*.011,X=x+(Z-z)*.011
    b.face('paint',[[x-.67,.163,z],[x-.67,.163,Z],[X+.67,.163,Z],[X+.67,.163,z]],0x6f9164)
    if(n===2)for(const a of [-.683,.683])
      b.face('paint',[[x+a-.024,.169,z],[X+a-.024,.169,Z],[X+a+.025,.169,Z],[x+a+.025,.169,z]],0xc6ad5d)
  }
}

function señalesSurOnce116(b,n){
  for(const [x,z,lado] of [[656.30,-2531.37,1],[665.83,-2530.66,1],[680.92,-2534.67,-1]]){
    const P=(s,y,d=0)=>[x+s,y,z+d]
    b.rod('solid',0xcdcec3,P(0,.23),P(0,2.71),.035,.031,7)
    for(let i=0;i<(n===2?16:10);i++){
      const N=n===2?16:10,a=i*2*Math.PI/N,e=(i+1)*2*Math.PI/N
      const Q=(a,r,d)=>P(r*Math.cos(a),2.48+r*Math.sin(a),d*lado)
      const v=[P(0,2.48,.020*lado),Q(a,.239,.020),Q(e,.239,.020)]
      const w=[P(0,2.48,.023*lado),Q(a,.202,.023),Q(e,.202,.023)]
      b.face('solid',lado>0?v:v.reverse(),0xb64945)
      b.face('solid',lado>0?w:w.reverse(),lado>0?0x537d9d:0xe6e3d6)
    }
    if(n===2)b.rod('solid',0xae4141,P(-.153,2.618,.038*lado),P(.153,2.341,.038*lado),.017,.017,6)
  }
}

function andenOnce116(b){
  const y=.239
  for(const [x,z] of [[622.5,-2557.82],[623.4,-2556.75],[624.4,-2555.68]])
    b.rod('solid',0x70746a,[x,y,z],[x,y+.63,z],.074,.058,8)
  b.rod('cement',0x9e9989,[623.8,y,-2559.2],[623.8,y+.006,-2559.2],.278,.278,16)
  b.rod('solid',0x77786d,[623.8,y+.007,-2559.2],[623.8,y+.014,-2559.2],.247,.247,16)
}

function pabellonYOficina116(b,[id,pisos,,ring],n,altura,T){
  const pabellon=id===474640427,alturaPlanta=pabellon?3.92:3.28
  const techo=pisos*alturaPlanta+.27,terracota=0x826250
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.50
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.65)),z]
  const lote={face(m,pts,c,uv){b.face(m,pts.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const j=(i+signo+ring.length)%ring.length
    const f=frente(lote,ring[i],ring[j]),l=f.largo
    if(l<.09)continue
    const calle=ring[i][1]>-2558&&ring[j][1]>-2558
    if(pabellon){
      if(l>2.1){
        f.plano('glass',0x5c7672,.10,l-.10,.32,2.55,-.11)
        for(let s=.11;s<l-.09;s+=n===2?1.15:2.30)
          f.plano('solid',0x7a8279,s-.032,s+.032,.31,2.58,-.057)
        for(const x of [0,l-.132])f.perfil(0xbcbeb5,x,x+.13,.14,2.63,-.17,.04,'cement')
      }else f.plano('cement',0xb9bdb3,0,l,.13,2.64,0)
      f.perfil(0x9b9f96,0,l,.04,.31,-.12,.013,'cement')
      f.plano('cement',0xb7b8af,0,l,2.53,3.32,.016)
      if(l>2.1&&n===2)f.plano('solid',0x929b91,.12,l-.12,2.83,2.852,.028)
      f.perfil(0x617e58,0,l,3.21,3.83,-.06,.16)
      f.perfil(0xc0c0b5,0,l,3.83,techo,-.065,.19,'cement')
      continue
    }
    f.plano('clay',terracota,0,l,-.27,techo,0)
    if(calle&&l>5.7){
      for(const s of [l*.21,l*.76])
        f.perfil(0x5e554d,s-.14,s+.14,.32,techo-.31,.021,.149)
      for(let s=.53;s<l-.44;s+=n===2?.24:.48)
        f.plano('solid',0x4b5048,s-.011,s+.011,.70,2.27,.211)
    }
    if(l<2.05)continue
    const esquina=l<6.1&&calle
    const M=Math.max(1,Math.round(l/3.03)),w=l/M
    for(let k=0;k<pisos;k++){
      const y=.70+k*alturaPlanta,h=y+1.76
      if(esquina){
        f.plano('glass',0x58706e,.16,l-.17,y-.37,h+.65,.041)
        f.plano('solid',0x7c8379,.17,l-.18,h+.49,h+.57,.052)
      }else for(let j=0;j<M;j++){
        const a=w*(j+.18),e=w*(j+.79)
        f.perfil(0x735d52,a-.09,e+.09,y-.067,h+.071,.018,.183,'cement')
        f.plano('glass',0x576560,a,e,y,h,.186)
        if(n===2)f.plano('solid',0x494f49,(a+e)*.5-.029,(a+e)*.5+.029,y,h,.195)
      }
      if(calle&&k>0&&(i===5||i===8))
        f.perfil(0x555c55,.21,l-.20,h+.30,h+.391,.035,k===1?.94:.60)
    }
    f.perfil(0x696e67,0,l,techo-.17,techo+.14,-.08,.14)
    if(calle&&n===2)for(let x=.24;x<l-.17;x+=.62){
      const p=f.p
      b.rod('solid',0x5f655d,P(p(x,techo-.016,.05)),P(p(x,techo-.016,.86)),.023,.023,6)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],techo,ring[i][1]])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x9e9e90)
  }
  if(!pabellon){
    const [X,Z]=ring.reduce(([x,z],[a,e])=>[x+a/ring.length,z+e/ring.length],[0,0])
    const apoyo=(x,z)=>techo+.15+.078*(z+2565.7)
    const vuelo=ring.map(([x,z])=>[X+(x-X)*1.038,Z+(z-Z)*1.052])
    const F=([x,z])=>P([x,apoyo(x,z),z])
    for(const tri of T.ShapeUtils.triangulateShape(vuelo.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>F(vuelo[i])),[a,e,c]=v
      if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
      b.face('steel',v,0x585f5a,v.flatMap(([x,,z])=>[x*.54,z*.65]))
    }
    for(let i=0;i<ring.length;i++){
      const [x,z]=ring[i],[e,Z]=ring[(i+1)%ring.length]
      const v=[P([x,techo-.015,z]),P([e,techo-.015,Z]),P([e,apoyo(e,Z),Z]),P([x,apoyo(x,z),z])]
      b.face('solid',v,0x565a55)
      b.face('solid',[...v].reverse(),0x565a55)
      b.rod('steel',0x636a61,F(vuelo[i]),F(vuelo[(i+1)%vuelo.length]),.048,.047,7)
    }
  }
}

function plazaOficinaOnce116(b,n){
  const P=(x,z,y)=>[x,y,z-.229*(x-594)]
  for(const [a,e,z,Z,c] of [[584,603.62,-2542.97,-2545.43,0xb5b6af],[584,603.62,-2545.43,-2546.03,0xa4a69d],
    [584,600.0,-2546.03,-2553.98,0x9c9e98],[603.65,619.11,-2544.31,-2550.23,0xa9aba4]])
    for(let x=a;x<e-.04;x+=2.23){
      const X=Math.min(e,x+2.23)
      b.face('cement',[P(x,z,.317),P(X,z,.317),P(X,Z,.317),P(x,Z,.317)],c,
        [x*.62,z*.62,X*.62,z*.62,X*.62,Z*.62,x*.62,Z*.62])
      if(n===2)b.face('solid',[P(x,z,.321),P(x+.021,z,.321),P(x+.021,Z,.321),P(x,Z,.321)],0x82857e)
    }
  for(let x=585.17;x<614.8;x+=.41){
    const y=.329,z=-2545.51
    b.face('solid',[P(x,z,.329),P(x+.36,z,.329),P(x+.36,z-.25,y),P(x,z-.25,y)],0xc3a454)
    if(n===2)for(let q=.081;q<.32;q+=.095)
      b.rod('solid',0xc9ab5d,P(x+q,z-.027,.339),P(x+q,z-.222,.339),.011,.011,5)
  }
  for(const [a,e] of [[584.41,589.68],[590.42,593.31]]){
    b.box('cement',0x9e9d92,...P((a+e)*.5,-2548.24,.49),e-a,.47,.92,-.225)
    b.box('grass',0x788655,...P((a+e)*.5,-2548.24,.749),e-a-.14,.062,.78,-.225)
    for(let x=a+.31;x<e-.15;x+=n===2?.52:.94)
      for(let j=0;j<4;j++){
        const a=j*Math.PI*.5,r=.17+.024*j,dx=Math.cos(a),dz=Math.sin(a),z=-2548.27
        const hoja=[P(x+dz*.043,z-dx*.043,.75),P(x+dx*.14-dz*.039,z+dz*.13+dx*.052,1.03),
          P(x+dx*r*1.66,z+dz*r*1.66,.89),P(x+dx*.12+dz*.04,z+dz*.13-dx*.045,.99)]
        const c=j%2?0x71835a:0x627b52
        b.face('solid',hoja,c)
        b.face('solid',[...hoja].reverse(),c)
      }
  }
  const ficusX=596.95,ficusZ=-2547.90
  b.rod('solid',0x776952,P(ficusX,ficusZ,.25),P(ficusX+.035,ficusZ,2.91),.107,.050,9)
  for(const [a,d,y,r] of [[0,0,2.44,.55],[.32,0,2.47,.42],[-.34,.05,2.47,.44],[0,-.31,2.42,.44],[.01,.32,2.38,.39],[0,0,2.83,.44]])
    b.rod('solid',0x627950,P(ficusX+a,ficusZ+d,y-.28),P(ficusX+a,ficusZ+d,y+.32),r,r*.73,10)
  b.box('solid',0x5d714f,...P(593.47,-2552.64,.90),4.17,.68,.72,-.225)
  if(n===2)for(let x=591.69;x<595.32;x+=.48)
    b.rod('solid',0x697f57,P(x,-2552.65,1.04),P(x+.03,-2552.66,1.29),.26,.18,8)
  for(const x of [613.8,622.12])for(const z of [-2552.81,-2556.11])
    b.rod('solid',0x8a9588,P(x,z,.26),P(x,z,2.98),.059,.050,8)
  for(const z of [-2552.82,-2556.13])
    b.rod('solid',0x7c897a,P(613.8,z,2.99),P(622.12,z,2.99),.076,.076,8)
  for(let x=613.8,i=0;x<622.2;x+=1.04,i++){
    const e=x+.94
    b.face('solid',[P(x,-2552.83,3.083),P(e,-2552.83,3.083),P(e,-2556.14,3.17),P(x,-2556.14,3.17)],
      i%3?0xbec2b7:0x758e62)
  }
  if(n!==2)return
  for(const x of [596.41,597.62,609.74,610.97,612.15])
    b.rod('solid',x===597.62?0xb59746:0x414744,P(x,-2544.92,.295),P(x,-2544.92,.92),.071,.067,8)
  for(let j=0;j<7;j++){
    const x=598.15+j*.335,e=x+.316
    b.face('solid',[P(x,-2544.22,.334),P(e,-2544.22,.334),P(e,-2544.52,.334),P(x,-2544.52,.334)],
      j%2?0x484942:0xc9aa59)
  }
}

function medianaOccidentalOnce116(b,n){
  const P=(x,z,y)=>[x,y,z-.248*(x-594)]
  for(const [a,e] of [[560.8,579.05],[581.0,601.4],[603.9,626.2]]){
    b.face('road',[P(a,-2529.65,.245),P(e,-2529.65,.245),P(e,-2531.42,.245),P(a,-2531.42,.245)],
      0x757875,[0,0,(e-a)*.57,0,(e-a)*.57,1.01,0,1.01])
    for(let x=a+.17;x<e-1.15;x+=3.81)
      b.face('paint',[P(x,-2530.45,.252),P(x+1.18,-2530.45,.252),P(x+1.18,-2530.53,.252),P(x,-2530.53,.252)],0xf0eee3)
  }
  for(const x of [575.9,597.17,612.89]){
    b.box('cement',0xa3a398,...P(x,-2527.30,.63),1.71,.137,.49,-.244)
    for(const d of [-.62,.62])b.box('cement',0x8e9587,...P(x+d,-2527.29,.43),.17,.34,.30,-.244)
  }
  for(const [a,e] of [[577.32,596.31],[599.34,616.43]]){
    const z=-2513.64
    b.box('clay',ladrilloSurColina116,...P((a+e)*.5,z,.45),e-a,.52,.33,-.245)
    b.box('grass',0x7b8c60,...P((a+e)*.5,z+1.61,.244),e-a,.083,2.70,-.245)
  }
  if(n!==2)return
  for(const [x,z] of [[585.75,-2526.57],[599.20,-2527.04],[609.71,-2527.84]]){
    b.rod('solid',0x756b54,P(x,z,.23),P(x+.048,z,2.46),.045,.022,7)
    for(const dx of [-.22,.21]){
      b.rod('solid',0x97866a,P(x+dx,z,.23),P(x+dx*.82,z,1.49),.027,.023,6)
      b.rod('solid',0x858267,P(x+dx*.82,z,1.41),P(x+.016,z,1.41),.019,.018,6)
    }
    b.rod('solid',0x6e8258,P(x,z,1.74),P(x+.11,z,2.57),.26,.22,9)
  }
  const x=607.25,z=-2526.55
  b.box('solid',0xc4a04c,...P(x,z,.95),1.29,.62,.79,-.245)
  b.box('solid',0xd7ad50,...P(x,z,1.75),1.57,.112,1.02,-.245)
  for(const dx of [-.60,.59])for(const dz of [-.33,.33])
    b.rod('solid',0x817055,P(x+dx,z+dz,1.12),P(x+dx,z+dz,1.71),.026,.023,7)
  for(const dx of [-.48,.47])
    b.rod('solid',0x474c40,P(x+dx,z-.455,.52),P(x+dx,z-.398,.52),.25,.25,12)
  for(const [x,z] of [[566.8,-2526.99],[604.88,-2525.87]]){
    b.rod('solid',0x81897f,P(x,z,.239),P(x,z,6.56),.050,.031,8)
    b.rod('solid',0x81897f,P(x,z,6.56),P(x,z-.93,6.87),.032,.023,7)
    b.box('solid',0x767e74,...P(x,z-1.01,6.83),.22,.094,.43)
  }
}

function adoquinGrisOnceA116(T,mats){
  if(!mats)return 'cement'
  const clave='adoquinGrisOnceA116'
  if(mats[clave])return clave
  const W=128,P=32,datos=new Uint8Array(W*W*4)
  for(let y=0;y<W;y++)for(let x=0;x<W;x++){
    const i=Math.floor(x/P),j=Math.floor(y/P),s=(i-j+4)%4
    const a=s===1?i-1:i,e=s===3?j+1:j
    const u=x%P,v=y%P
    const junta=s<2?v<2||s===0&&u<2:u<2||s===3&&v<2
    const ruido=(x*17+y*31+x*y*3)%11-5
    const c=(junta?104:157+((a*11+e*17+64)%5)*7)+ruido
    const k=(y*W+x)*4
    datos[k]=c;datos[k+1]=c+1;datos[k+2]=c-2;datos[k+3]=255
  }
  const mapa=new T.DataTexture(datos,W,W)
  mapa.colorSpace=T.SRGBColorSpace
  mapa.wrapS=mapa.wrapT=T.RepeatWrapping
  mapa.minFilter=T.LinearMipmapLinearFilter
  mapa.magFilter=T.LinearFilter
  mapa.generateMipmaps=true
  mapa.anisotropy=4
  mapa.needsUpdate=true
  mats[clave]=new T.MeshStandardMaterial({map:mapa,vertexColors:true,roughness:.88})
  return clave
}

function antejardinOnceA116(b,n,T,mats){
  const arco=Array.from({length:13},(_,i)=>{
    const x=559.8+i*.859,z=-2539.48-.047*(x-564)**2
    return [x,z]
  })
  for(let i=1;i<arco.length;i++){
    const [x,z]=arco[i-1],[X,Z]=arco[i]
    const l=Math.hypot(X-x,Z-z),a=Math.atan2(Z-z,X-x)
    b.box('cement',0xa19c8c,(x+X)*.5,.49,(z+Z)*.5,l+.014,.56,.28,a)
    b.box('cement',0xb0a897,(x+X)*.5,.80,(z+Z)*.5,l+.027,.12,.35,a)
  }
  const adoquin=adoquinGrisOnceA116(T,mats)
  const P=(x,z,y)=>[x,y,z-.22*(x-560)]
  for(let x=550.35;x<574.81;x+=2.52){
    const X=Math.min(574.81,x+2.52),y=.321
    const puntos=[P(x,-2535.24,y),P(X,-2535.24,y),P(X,-2541.11,y),P(x,-2541.11,y)]
    b.face(adoquin,puntos,0xffffff,puntos.flatMap(([x,,z])=>[(x+z)*1.17,(z-x)*1.17]))
  }
  for(let x=553.77;x<572.94;x+=.47){
    const X=x+.39,z=-2536.06
    b.face('solid',[P(x,z,.339),P(X,z,.339),P(X,z-.27,.339),P(x,z-.27,.339)],0xc9aa55)
  }
  const a=555.99,e=558.27
  b.face('cement',[P(a,-2537.85,.314),P(e,-2537.85,.314),P(e,-2542.78,.54),P(a,-2542.78,.54)],0xa9a79c)
  for(const x of [a+.064,e-.067]){
    b.rod('solid',0x626d64,P(x,-2537.85,1.08),P(x,-2542.78,1.29),.030,.028,7)
    for(let i=0;i<4;i++){
      const t=i/3,z=-2537.85-4.93*t,y=.314+.226*t
      b.rod('solid',0x606c63,P(x,z,y),P(x,z,y+.75),.025,.021,7)
    }
  }
  for(const [x,z] of [[561.23,-2540.98],[564.94,-2540.53],[567.41,-2541.29]]){
    b.rod('cement',0x92968a,[x,.43,z],[x,.82,z],.28,.34,9)
    for(let i=0;i<(n===2?7:4);i++){
      const a=i*Math.PI*2/7
      b.rod('solid',i%3?0x617653:0x815851,[x,.81,z],
        [x+Math.cos(a)*.42,1.19+Math.sin(a)*.094,z+Math.sin(a)*.42],.062,.016,6)
    }
  }
  b.rod('solid',0x7d8379,[556.17,.22,-2538.93],[556.17,.90,-2538.93],.19,.23,12)
  for(const x of [557.74,563.21,569.62])
    b.rod('solid',0x434842,P(x,-2535.62,.27),P(x,-2535.62,.91),.071,.067,8)
  for(const x of [560.31,561.1,561.93,562.77,563.53,564.4])
    b.rod('solid',0x697e58,P(x,-2536.91,.31),P(x+.059,-2536.91,.62),.21,.23,7)
  b.rod('cement',0x9d9f94,P(560.09,-2537.73,.322),P(560.09,-2537.73,.334),.27,.27,15)
  b.rod('solid',0x747970,P(560.09,-2537.73,.335),P(560.09,-2537.73,.344),.243,.243,15)
}

function bancasOnceA116(b,n){
  for(const [x,z] of [[546.2,-2516.36],[557.13,-2519.33]]){
    b.box('cement',0xb2b4a7,x,.62,z,1.81,.15,.52,-.235)
    b.box('cement',0xa5a99d,x-.035,.88,z-.20,1.78,.38,.14,-.235)
    for(const d of [-.65,.65])
      b.box('cement',0x9b9f93,x+d,.41,z-d*.23,.19,.39,.43,-.235)
  }
}

function jardinCremaOnceA116(b,n,T,mats){
  const P=(x,z,y)=>[x,y,z-.228*(x-525.90)]
  const arcilla=0xb86d57,adoquin=adoquinGrisOnceA116(T,mats)
  for(const [a,e] of [[510.5,521.17],[522.01,536.77]]){
    for(let x=a;x<e-.03;x+=2.84){
      const X=Math.min(x+2.84,e)
      const v=[P(x,-2526.68,.301),P(X,-2526.68,.301),P(X,-2529.01,.301),P(x,-2529.01,.301)]
      b.face(adoquin,v,0xffffff,v.flatMap(([x,,z])=>[(x+z)*1.17,(z-x)*1.17]))
      const césped=[P(x,-2525.83,.267),P(X,-2525.83,.267),P(X,-2526.54,.267),P(x,-2526.54,.267)]
      b.face('grass',césped,0x78875d)
    }
    b.box('clay',arcilla,...P((a+e)*.5,-2530.65,.47),e-a,.57,.33,-.224)
    b.box('clay',arcilla,...P((a+e)*.5,-2530.65,.78),e-a+.12,.12,.44,-.224)
    b.box('cement',0xa69c85,...P((a+e)*.5,-2531.35,.63),e-a-.23,.29,1.03,-.224)
    for(let x=a+.22;x<e-.19;x+=.43){
      const X=x+.31
      b.face('solid',[P(x,-2527.86,.317),P(X,-2527.86,.317),P(X,-2528.14,.317),P(x,-2528.14,.317)],0xc3a653)
    }
  }
  for(const x of [512.51,517.07,526.12,533.45]){
    const z=-2531.28
    b.rod('solid',0x4e564e,P(x,z,.70),P(x,z,2.35),.035,.024,8)
    b.rod('solid',0xe0dfd1,P(x,z,2.25),P(x,z,2.41),.107,.165,10)
    b.rod('solid',0xe5e3d6,P(x,z,2.41),P(x,z,2.59),.165,.035,10)
    if(n===2){
      b.rod('clay',0xb57d61,P(x+.83,z+.26,.79),P(x+.83,z+.26,1.12),.123,.225,9)
      b.rod('solid',0x728355,P(x+.83,z+.26,1.08),P(x+.88,z+.26,1.44),.14,.192,8)
    }
  }
  const s=527.24,Z=-2527.19
  b.box('solid',0x4f5a55,...P(s,Z,1.28),.72,1.73,.20,-.224)
  b.box('solid',0xd8cb9e,...P(s,Z+.111,1.35),.60,1.43,.039,-.224)
  if(n===2)for(const [x,z] of [[513.0,-2530.96],[520.9,-2531.03],[526.8,-2531.07],[535.1,-2531.33]])
    b.rod('solid',0x687e55,P(x,z,.77),P(x+.055,z,1.20),.22,.26,8)
  const x=534.93,z=-2527.8
  b.rod('solid',0xa9503d,P(x,z,.24),P(x,z,.86),.101,.090,10)
  b.rod('solid',0xc3a04b,P(x,z,.86),P(x,z,.99),.102,.072,10)
  for(const dx of [-.12,.12])b.box('solid',0xa9503d,...P(x+dx,z,.72),.15,.12,.13)
  for(const x of [531.86,537.28])
    b.rod('solid',0x515950,P(x,-2526.12,.26),P(x,-2526.12,.83),.061,.054,8)
}

function esquinaOnceC116(b,[id,pisos,,ring],altura,T,n){
  const esquina=id===515402265
  const altitudes=ring.map(([x,z])=>altura(x,z))
  const base=(Math.min(...altitudes)+Math.max(...altitudes))*.5
  const P=([x,y,z])=>[x,y+base-altura(x,z),z]
  const forma=ring.map(p=>new T.Vector2(...p))
  const orientación=Math.sign(T.ShapeUtils.area(forma))
  const muro=esquina?0xddd5c1:0xf0eee5
  const marco=esquina?0x645649:0x454d50
  const alto=(esquina?7:pisos)*2.98+.28
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+orientación+ring.length)%ring.length]
    const f=frente({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},A,B)
    const l=f.largo
    if(l<.06)continue
    f.plano('solid',muro,0,l,-.42,alto,0)
    if(l<2.15)continue
    const calle=esquina?A[1]>-2531.8&&B[1]>-2532.0:Math.max(A[0],B[0])>453&&Math.max(A[1],B[1])>-2522
    const cristal=!esquina&&calle&&l>=4.0
    const módulo=calle?4.10:n===2?5.60:9.80
    const ancho=l/Math.max(1,Math.round(l/módulo))
    f.perfil(0x7c746b,.035,l-.035,-.32,.62,.012,.077,'cement')
    f.perfil(muro,.02,l-.02,alto-.17,alto+.085,.015,.195)
    if(cristal&&l>6.0){
      const a=Math.max(.16,l*.14),e=Math.min(l-.13,l*.42)
      f.perfil(0x364b52,a,e,.69,alto-.22,.024,.155,'glass')
      if(n===2)for(let x=a+.24;x<e-.12;x+=.76)
        f.plano('solid',0x536267,x-.025,x+.025,.71,alto-.31,.170)
      for(let k=1;k<pisos;k++){
        const y=.28+k*2.98
        f.plano('solid',0x4e5b5f,a,e,y,y+.12,.168)
      }
    }
    for(let a=0;a<l-.04;a+=ancho){
      const e=Math.min(l,a+ancho)
      if(esquina&&calle)f.plano('solid',marco,a+.018,a+.19,.64,alto-.145,.080)
      for(let k=0;k<(esquina?7:pisos);k++){
        const y=k*2.98+.85,h=y+1.53
        const inicio=a+(cristal?.10:.28),fin=e-(cristal?.10:.29)
        if(fin<=inicio)continue
        if(calle||n===2)f.plano('solid',marco,inicio-.024,fin+.024,y-.06,h+.072,.023)
        f.plano('glass',cristal?0x47565a:0x677271,inicio,fin,y,h,.051)
        const medio=(inicio+fin)*.5
        if(calle)f.plano('solid',marco,medio-.028,medio+.028,y,h,.063)
        if(cristal)f.plano('solid',0x455154,inicio,fin,h,h+.42,.057)
        if(n===2&&esquina&&calle&&(k+Math.floor(a))%4!==0)
          f.plano('solid',0xa4a598,inicio+.05,medio-.048,y+.082,h-.085,.023)
        if(n===2&&esquina&&calle&&i===14&&a<.01&&k===3)
          f.plano('solid',0xd6ccc3,medio+.18,medio+.59,y+.21,y+.59,.066)
      }
    }
    if(esquina&&calle){
      for(const y of [alto+.26,alto+.79])f.plano('solid',marco,.06,l-.06,y,y+.047,.102)
      if(n===2)for(let a=.16;a<l-.15;a+=1.08)f.plano('solid',marco,a,a+.035,alto+.20,alto+.80,.101)
      if(i===14)f.plano('solid',0x3e674f,.26,.85,2.77,2.99,.196)
    }
  }
  for(const ids of T.ShapeUtils.triangulateShape(forma,[])){
    const v=ids.map(i=>P([ring[i][0],alto-.072,ring[i][1]]))
    const [a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x9b978d)
  }
  if(!esquina){
    const x=451.1,z=-2530.3,y=alto+base-altura(x,z)
    b.box('glass',0x526970,x,y+.79,z,14.4,1.59,7.74,.318)
    b.box('cement',0xd3d4c9,x,y+1.61,z,14.7,.18,7.98,.318)
    for(let d=-6.62;d<6.7;d+=.97)
      b.rod('steel',0x707a74,[x+d,y+.06,z+3.87],[x+d,y+1.58,z+3.87],.025,.025,6)
    for(const [x,z,w,d,h] of [[444.7,-2532.7,12.7,10.8,.91],[445.1,-2533.4,7.3,6.1,1.93]])
      b.box('solid',muro,x,alto+h*.5+base-altura(x,z),z,w,h,d,-.408)
  }
}

function jardinEsquinaOnceC116(b,n){
  const f=frente(b,[506.2,-2527.33],[488.55,-2523.03])
  const piedra=0xa59a96
  f.perfil(piedra,.16,f.largo-.23,.135,.81,.02,.32,'cement')
  f.perfil(0xaaa095,.15,f.largo-.22,.80,.88,.018,.38,'cement')
  const x=7.61
  b.rod('steel',0x777e77,f.p(x,.25,1.92),f.p(x,.96,1.92),.144,.184,10)
  b.rod('steel',0x92988f,f.p(x,.94,1.92),f.p(x,1.01,1.92),.193,.188,10)
  for(const s of [3.38,7.82,12.58]){
    const x=f.p(s,.88,-.27)
    const Q=(u,y,d)=>f.p(s+u,y,d-.27)
    b.rod('solid',0xa1745e,x,Q(0,1.30,0),.25,.32,10)
    b.rod('solid',0x716247,Q(0,1.30,0),Q(.09,1.98,.01),.052,.041,7)
    for(let i=0;i<(n===2?9:6);i++){
      const a=i*Math.PI*.724,u=Math.cos(a)*.60,d=Math.sin(a)*.60
      const v=[Q(.09,1.94,.01),Q(u*.71,2.29,d*.71),Q(u,2.17,d),Q(u*.59,2.18,d*.71+.074)]
      b.face('solid',v,0x637050)
      b.face('solid',[...v].reverse(),0x637050)
    }
    b.rod('solid',0x58605d,f.p(s,.15,.94),f.p(s,.81,.94),.047,.046,8)
  }
}

function basamentoOnceC116(b,n){
  const z=x=>-2509.05-(x-437)*.334-.82*Math.sin((x-437)*.137)
  const P=(x,y,d=0)=>[x,y,z(x)+d]
  for(let x=437.4;x<462.1;x+=.84){
    const e=Math.min(462.15,x+.84),l=Math.hypot(e-x,z(e)-z(x)),a=Math.atan2(z(e)-z(x),e-x)
    const frente=[P(e,.087,.225),P(e,.77,.225),P(x,.77,.225),P(x,.087,.225)]
    b.face('cement',frente,0x373b37)
    b.face('cement',[...frente].reverse(),0x373b37)
    b.box('cement',0x535953,...P((x+e)*.5,.782),l+.018,.091,.47,a)
    for(const y of [.27,.36,.47,.57])
      b.rod('steel',0x626a62,P(x+.012,y,.241),P(e-.012,y,.241),.016,.016,6)
    b.face('pavers',[P(x,.238,1.29),P(e,.238,1.29),P(e,.238,.36),P(x,.238,.36)],0x9fa098,
      [x*.7,1,e*.7,1,e*.7,0,x*.7,0])
    const d=2.34
    b.face('pavers',[P(x,.295,d+.29),P(e,.295,d+.29),P(e,.295,d),P(x,.295,d)],0xd8b854,
      [x*.7,.18,e*.7,.18,e*.7,0,x*.7,0])
  }
  for(const [a,e] of [[438.9,444.0],[455.8,461.9]]){
    b.face('pavers',[P(a,.246,-.28),P(e,.246,-.28),P(e,.246,-.93),P(a,.246,-.93)],0xc0bdb0,
      [a*.7,1,e*.7,1,e*.7,0,a*.7,0])
    for(let x=a+.28;x<e;x+=n===2?.44:.73)
      b.rod('solid',0x6e805a,P(x,.28,-.60),P(x+.027,.63,-.60),.16,.18,8)
  }
  for(const [a,e] of [[439.51,444.14],[447.86,453.5],[456.2,459.92]]){
    const d=3.30
    b.face('grass',[P(a,.252,d),P(e,.252,d),P(e,.252,d+.73),P(a,.252,d+.73)],0x687d58)
    for(let x=a+.23;x<e-.18;x+=n===2?.49:.88)
      b.rod('solid',0x5e7650,P(x,.25,d+.38),P(x+.022,.43,d+.38),.19,.21,7)
  }
  b.rod('solid',0x687166,P(447.91,.24,1.34),P(447.91,2.51,1.34),.034,.027,7)
  b.rod('solid',0xe7e2cf,P(447.91,2.47,1.34),P(447.91,2.69,1.34),.149,.097,10)
  b.box('solid',0xaaa9a0,...P(449.2,1.58,-1.80),.51,.21,.056)
}

function letreroArcos116(T,mats,texto){
  if(!mats||typeof document==='undefined')return 'solid'
  const clave='arcos116 '+texto
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=1024
    c.height=160
    const g=c.getContext('2d')
    g.fillStyle=texto==='SE ARRIENDA'?'#ab393a':'#faf8ee'
    g.fillRect(0,0,1024,160)
    if(texto==='VISIÓN 2000'){
      g.fillStyle='#c53f83'
      g.fillRect(0,103,1024,57)
    }
    g.fillStyle=texto==='SE ARRIENDA'?'#f6f3e7':'#223c6a'
    g.font=texto==='Niebla'?'600 122px Georgia, serif':'700 107px Arial, sans-serif'
    g.textAlign='center'
    g.textBaseline='middle'
    if(texto==='VISIÓN 2000'){
      g.fillText('DROGU',198,63,339)
      g.fillText('VISIÓN 2000',698,63,570)
    }else g.fillText(texto,512,83,957)
    const map=new T.CanvasTexture(c)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function bordeJardines1298(b,n){
  const f=frente(b,[377.1,-2493.44],[335.43,-2482.21])
  const P=f.p
  for(const [a,e] of [[.62,10.72],[12.82,23.90],[25.33,37.12]]){
    f.perfil(0xe7e6dc,a,e,.16,.53,.011,.20,'cement')
    const v=[P(e,.54,.013),P(a,.54,.013),P(a,.54,-.70),P(e,.54,-.70)]
    b.face('grass',v,0x778754,[0,0,(e-a)*.72,0,(e-a)*.72,1,0,1])
    if(n===2)for(let x=a+.42;x<e-.29;x+=.83)
      b.rod('solid',0x6e7f56,P(x,.55,-.35),P(x+.031,.80,-.35),.20,.18,7)
  }
  b.rod('solid',0x697d57,P(10.19,.52,-.37),P(10.28,1.68,-.37),.60,.52,13)
  for(const x of [5.06,15.24,31.25]){
    b.rod('solid',0x57615b,P(x,.24,.58),P(x,.89,.58),.024,.024,7)
    b.rod('solid',0xd8d9ca,P(x,.86,.58),P(x,1.02,.58),.088,.082,10)
  }
  for(let s=3.2;s<36.96;s+=n===2?.43:.86)
    b.face('solid',[P(s,.265,1.10),P(s+.34,.265,1.10),P(s+.34,.265,1.33),P(s,.265,1.33)],0xbc9c45)
}

function residencia1298Once116(b,[id,,,ring],n,altura,T,mats){
  const anexo=id===342439799,ladrillo=0xc5967d,gris=0xb7b6aa
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+base-altura(x,z),z]
  const pisos=anexo?3:5,techo=pisos*3.08+.40
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+signo+ring.length)%ring.length]
    const f=frente({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},A,B)
    const l=f.largo
    if(l<.06)continue
    const calle=A[0]-B[0]>.8&&Math.min(A[1],B[1])>-2497
    f.plano('clay',ladrillo,0,l,-.29,techo,0)
    if(l<2.65)continue
    const ancho=l/Math.max(1,Math.round(l/(calle?3.76:5.62)))
    if(calle)for(let k=1;k<pisos;k++){
      const y=k*3.08
      f.plano('cement',anexo?0xeeede5:gris,.04,l-.04,y-.30,y+(anexo?.50:.074),.114)
    }
    for(let k=0;k<pisos;k++)for(let a=.22;a<l-.50;a+=ancho){
      const e=Math.min(l-.18,a+ancho*.74),y=.80+3.08*k,h=y+(anexo?1.52:1.65)
      if(e<a+.34)continue
      const medio=(e+a)*.5,r=(e-a)*.5
      f.plano('solid',anexo?0x343e3d:0x525c57,a-.048,e+.048,y-.053,h+.055,.047)
      f.plano('glass',0x586462,a,e,y,h,.057)
      if(calle||n===2)f.plano('solid',0x626964,medio-.033,medio+.034,y,h,.065)
      if(anexo&&!calle&&k===1){
        for(let j=0;j<(n===2?10:6);j++){
          const pasos=n===2?10:6,a=Math.PI*j/pasos,e=Math.PI*(j+1)/pasos
          const Q=(t,ancho,d)=>P(f.p(medio+ancho*Math.cos(t),h+ancho*.39*Math.sin(t),d))
          b.face('glass',[P(f.p(medio,h,.056)),Q(e,r,.056),Q(a,r,.056)],0x566662)
          b.face('clay',[Q(a,r,.08),Q(a,r+.12,.08),Q(e,r+.12,.08),Q(e,r,.08)],ladrillo)
        }
      }else if(calle)f.plano('cement',gris,a-.096,e+.079,y-.25,y-.085,.136)
    }
    if(!calle)continue
    if(!anexo)f.perfil(ladrillo,.029,l-.028,techo-.16,techo+.105,.02,.174,'clay')
    if(anexo){
      f.perfil(0xe8e6da,.025,l-.025,techo-.29,techo+.083,.023,.20,'cement')
      f.plano('glass',0x596968,.12,l-.12,.24,2.30,.15)
      f.plano('solid',0xa24940,.055,l-.055,2.31,2.76,.20)
      if(n===2){
        for(let x=.28;x<l-.13;x+=.17)f.plano('solid',0xd3d4ca,x,x+.022,.30,2.28,.225)
        for(const y of [.31,.97,1.63,2.26])f.plano('solid',0xd3d4ca,.12,l-.11,y,y+.021,.231)
      }
      f.perfil(0x606664,.042,.39,.22,techo-.28,.028,.17,'cement')
      continue
    }
    if(l<7.1)continue
    const centro=l*.26,a=centro-1.08,e=centro+1.08
    f.perfil(0x4d5652,a-.035,e+.035,.19,2.83,.048,.238)
    f.plano('glass',0x516664,a+.072,e-.072,.27,2.76,.251)
    for(const x of [a+.15,centro,e-.15])
      f.plano('solid',0x47514b,x-.020,x+.020,.31,2.73,.271)
    f.plano('solid',0x8d9688,centro-.092,centro+.067,1.20,1.244,.278)
    f.perfil(gris,a-.29,e+.33,2.84,3.051,.021,1.16,'cement')
    if(l>10){
      const inicio=l*.64,fin=l*.91
      f.plano('solid',0xe1dfd4,inicio,fin,.24,2.35,.211)
      if(n===2)for(let y=.38;y<2.34;y+=.128)
        f.plano('solid',0xb6b6ad,inicio+.04,fin-.04,y,y+.018,.229)
    }
    f.perfil(ladrillo,a-.95,a-.29,.15,.63,.081,.54,'clay')
    const clave='placa1298Once116'
    if(!mats[clave]&&typeof document!=='undefined'){
      const atlas=document.createElement('canvas')
      atlas.width=256
      atlas.height=112
      const g=atlas.getContext('2d')
      g.fillStyle='#d6d2c3'
      g.fillRect(0,0,256,112)
      g.fillStyle='#393e38'
      g.font='600 76px Arial, sans-serif'
      g.textAlign='center'
      g.textBaseline='middle'
      g.fillText('1298',128,56,235)
      const map=new T.CanvasTexture(atlas)
      map.colorSpace=T.SRGBColorSpace
      mats[clave]=new T.MeshBasicMaterial({map})
    }
    if(mats[clave]&&B[0]>331&&A[0]<352){
      const a=e+.14,h=1.96
      b.face(clave,[P(f.p(a,1.73,.129)),P(f.p(a,h,.129)),P(f.p(a+.44,h,.129)),P(f.p(a+.44,1.73,.129))],
        0xffffff,[1,0,1,1,0,1,0,0])
    }
  }
  for(const ids of T.ShapeUtils.triangulateShape(forma,[])){
    const v=ids.map(i=>P([ring[i][0],techo-.055,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x999187)
  }
  if(!anexo){
    b.box('clay',ladrillo,...P([337.1,techo+1.18,-2498.19]),11.85,2.28,7.83,-.38)
    b.box('glass',0x546564,...P([338.1,techo+1.11,-2494.41]),6.26,1.22,.05,-.38)
    for(const [x,z] of [[335.3,-2492.28],[344.5,-2495.76]]){
      b.box('clay',ladrillo,...P([x,techo+.88,z]),.83,1.76,1.05,-.38)
      b.box('cement',gris,...P([x,techo+1.79,z]),.96,.085,1.19,-.38)
    }
  }
}

function jardín1298Once116(b,n){
  const f=frente(b,[349.09,-2489.54],[334.04,-2485.53])
  for(const [a,e] of [[.50,3.44],[7.48,13.65]]){
    f.perfil(0xbb896f,a,e,.161,.51,.060,.46,'clay')
    f.perfil(0xb9ad9c,a,e,.49,.57,.045,.48,'cement')
    for(let a1=a+.42;a1<e-.35;a1+=n===2?.69:1.27)
      b.rod('solid',0x6f8158,f.p(a1,.48,.065),f.p(a1+.037,.78,.024),.21,.19,8)
  }
  for(const x of [1.0,10.57]){
    const p=f.p
    for(let j=0;j<7;j++){
      const a=j*2.38,u=.65*Math.cos(a),d=.58*Math.sin(a)
      const v=[p(x,.51,.11),p(x+u*.48,.94,.11+d*.48),p(x+u,1.04,.11+d),p(x+u*.49,.79,.15+d*.48)]
      b.face('solid',v,0x708362)
      b.face('solid',[...v].reverse(),0x708362)
    }
  }
}


function pabellonesOnceD116(b,[id,,,ring],n,altura,T){
  const norte=id===348682624,terraza=id===1628240971
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+base-altura(x,z),z]
  const blanco=0xf2f1ea,paso=2.94,techo=5*paso+.29
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+signo+ring.length)%ring.length]
    const f=frente({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},A,B),l=f.largo
    if(l<.075)continue
    const calle=norte?A[0]>B[0]+.9&&Math.min(A[1],B[1])>-2507:B[0]>A[0]+.9&&Math.min(A[1],B[1])<(terraza?-2443:-2447)
    f.plano('cement',blanco,0,l,-.31,techo,0)
    if(l<2.3)continue
    f.plano('cement',norte?0x9b9e97:0xdddcd3,.028,l-.028,-.28,.71,.046)
    if(norte&&calle)f.plano('solid',0x666d68,.045,l-.045,3.03,3.55,.085)
    for(let k=0;k<5;k++){
      const y=.76+k*paso
      f.plano('glass',0x4f5e5f,.14,l-.14,y,y+1.54,.058)
      const pasoMontante=id===1628240971&&!calle?5.08:n===2?1.28:2.54
      for(let a=.40;a<l-.14;a+=pasoMontante)
        f.plano('solid',0x707872,a-.026,a+.027,y,y+1.54,.071)
      if(calle&&k&&norte){
        const retiro=norte?.89+.21*(4-k):terraza?1.09:.46
        f.perfil(blanco,.065,l-.055,y-.33,y-.14,.024,retiro,'cement')
        f.plano(norte?'glass':'solid',norte?0x919c97:0xe6e5df,.085,l-.080,y-.123,y+(terraza?.57:.40),retiro+.029)
        if(n===2&&norte)f.plano('solid',0x879089,.086,l-.081,y+.40,y+.44,retiro+.04)
      }
    }
  }
  for(const ids of T.ShapeUtils.triangulateShape(forma,[])){
    const v=ids.map(i=>P([ring[i][0],techo-.04,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x9c9e95)
  }
  for(const [x,z,w,d,h] of norte?[[365.4,-2513.9,7.86,6.4,1.21],[363.95,-2515.0,4.23,3.45,2.42]]:
    id===1628240971?[[370.2,-2439.4,5.04,4.82,1.02]]:id===427346851?[[355.4,-2436.5,5.12,4.90,.91]]:[[392.12,-2440.8,7.01,5.79,1.11]]){
    b.box('cement',blanco,...P([x,techo+h*.5,z]),w,h,d,norte?-.36:-.22)
  }
}

function jardínOnceD116(b,n){
  const f=frente(b,[377.2,-2497.93],[365.4,-2494.86])
  const P=f.p
  f.perfil(0xa4a597,.15,f.largo-.1,.17,.43,.064,.48,'cement')
  for(let a=.54;a<f.largo-.35;a+=n===2?.59:.94)
    b.rod('solid',0x718057,P(a,.40,.16),P(a+.07,.74,.14),.22,.19,8)
  for(const a of [2.18,5.87,8.88]){
    for(const [dx,d,h] of [[0,.02,2.15],[-.22,-.23,1.64],[.21,-.21,1.84]]){
      const x=a+dx
      b.rod('solid',0x746c52,P(x,.43,d),P(x+.10,h,d),.057,.036,7)
      for(let k=0;k<(n===2?7:4);k++){
        const t=k*2.31,u=.59*Math.cos(t),v=.59*Math.sin(t)
        const hoja=[P(x+.10,h,d),P(x+u*.53,h+.32,d+v*.53),
          P(x+u,h+.12,d+v),P(x+u*.51,h+.215,d+v*.53+.061)]
        b.face('solid',hoja,0x718450)
        b.face('solid',[...hoja].reverse(),0x718450)
      }
    }
  }
  if(n===2)for(const [x,z] of [[378.8,-2492.3],[380.01,-2492.52],[381.17,-2492.80]])
    b.rod('solid',0x545a55,[x,.23,z],[x,.80,z],.048,.046,7)
}

function edificioTresArcos116(b,[,,,ring],n,altura,T,mats){
  const arcilla=0xcb9579,hierro=0x484746,base=altura(420.5,-2518.1),techo=21.45
  const puntos=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(puntos))
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/2.9)),z]
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+sentido+ring.length)%ring.length]
    const f=frente({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},A,B),l=f.largo
    if(l<.06)continue
    const calle=A[0]>435&&B[0]<405&&B[1]>-2510
    f.plano('clay',arcilla,0,l,-.45,techo,0)
    if(l<2.9)continue
    const esquinaOeste=A[0]<405&&B[0]<407&&l>13
    if(esquinaOeste)f.plano('cement',0xc3c1b7,.07,l-.07,-.19,.74,.059)
    const plazas=calle?8:Math.max(1,Math.round(l/4.40)),paso=l/plazas
    for(let k=0;k<7;k++){
      const y=.63+k*2.93,h=y+1.62
      if(calle)f.perfil(arcilla,.018,l-.018,h+.42,h+.58,.019,.13,'clay')
      for(let j=0;j<plazas;j++){
        const a=paso*(j+.13),e=paso*(j+.88)
        f.plano('solid',hierro,a-.05,e+.05,y-.05,h+.07,.042)
        f.plano('glass',k===0?0x526164:0x63706d,a,e,y,h,.06)
        if(k&&calle&&(j+k)%3!==1){
          const s=a+(e-a)*.47
          f.plano('solid',0xd1d1c6,s,e-.047,y+.077,h-.04,.073)
          if(n===2)for(let k=y+.13;k<h-.081;k+=.112)
            f.plano('solid',0xadada5,s,e-.047,k,k+.012,.077)
        }
        if(esquinaOeste&&k>0){
          f.perfil(0xbab6aa,a-.04,e+.04,y-.11,y-.035,.050,.24,'cement')
          for(const h of [y+.085,y+.78])f.plano('solid',hierro,a,e,h,h+.041,.253)
          if(n===2)for(let x=a+.12;x<e-.08;x+=.172)
            f.plano('solid',hierro,x-.011,x+.011,y+.09,y+.81,.258)
        }
        if(calle){
          const x=paso*j
          if(k===0)f.perfil(arcilla,x+.04,x+.31,.04,techo-.17,0,.19,'clay')
          if(k>0||j>=5)for(const s of [a+(e-a)*.42,a+(e-a)*.71])
            f.plano('solid',hierro,s-.023,s+.023,y,h,.080)
          if(k===0&&j>=5&&n===2)for(let s=a+.13;s<e-.08;s+=.18)
            f.plano('solid',hierro,s-.011,s+.011,y,h,.092)
        }
      }
    }
    if(esquinaOeste){
      const s=l*.34,r=1.30,y=2.70
      f.perfil(0xb0a99b,s-r-.22,s+r+.22,.135,y+.055,.018,.123,'cement')
      f.plano('glass',0x4c5957,s-r,s+r,.32,y,.145)
      for(let j=0;j<14;j++){
        const a=Math.PI*(1-j/14),e=Math.PI*(1-(j+1)/14)
        const Q=(t,R,d)=>P(f.p(s+R*Math.cos(t),y+R*Math.sin(t),d))
        b.face('glass',[P(f.p(s,y,.145)),Q(a,r,.145),Q(e,r,.145)],0x4c5957)
        b.face('clay',[Q(a,r,.178),Q(a,r+.22,.178),Q(e,r+.22,.178),Q(e,r,.178)],arcilla)
      }
      f.plano('solid',hierro,s-.032,s+.032,.40,y+1.13,.166)
      const centro=l*.21,arranque=techo-.02
      for(let j=0;j<14;j++){
        const a=Math.PI*(1-j/14),e=Math.PI*(1-(j+1)/14),radio=1.30
        const Q=(t,R,d)=>P(f.p(centro+R*Math.cos(t),arranque+R*Math.sin(t),d))
        b.face('glass',[P(f.p(centro,arranque,.144)),Q(a,radio,.144),Q(e,radio,.144)],0x546365)
        b.face('clay',[Q(a,radio,.18),Q(a,radio+.24,.18),Q(e,radio+.24,.18),Q(e,radio,.18)],arcilla)
      }
    }
    if(!calle)continue
    const óptica=l*.48
    f.perfil(0x426b90,óptica-2.11,óptica+2.11,.50,1.42,.047,.181)
    for(const s of [óptica-1.65,óptica+.57])
      f.plano('solid',0xe8e9df,s,s+.92,.69,1.16,.196)
    f.plano('solid',0x497d61,óptica+1.54,óptica+2.12,.98,1.10,.205)
    f.plano('solid',0x497d61,óptica+1.77,óptica+1.91,.77,1.30,.205)
    const m=l*.65,y=2.39
    for(let j=0;j<16;j++){
      const a=j*Math.PI/8,e=a+Math.PI/8
      const p=t=>P(f.p(m+.52*Math.cos(t),y+.29*Math.sin(t),.194))
      b.face('glass',[P(f.p(m,y,.194)),p(a),p(e)],0x3c4c51)
      b.rod('solid',0x77786e,p(a),p(e),.021,.021,5)
    }
    for(const [s,w,y,h,texto] of [[.35,3.74,2.19,2.91,'Niebla'],[.49,5.84,2.36,3.13,'VISIÓN 2000'],[.63,1.83,1.41,1.87,'SE ARRIENDA']]){
      const a=s*l-w*.5,e=a+w
      const material=letreroArcos116(T,mats,texto)
      b.face(material,[P(f.p(a,y,.274)),P(f.p(a,h,.274)),P(f.p(e,h,.274)),P(f.p(e,y,.274))],
        0xffffff,[1,0,1,1,0,1,0,0])
    }
    for(const c of [.29,.50,.71]){
      const s=c*l,y=techo+.55,r=1.53
      f.perfil(arcilla,s-r-.23,s+r+.23,techo-.03,y,.04,.30,'clay')
      for(let j=0;j<16;j++){
        const a=Math.PI*(1-j/16),e=Math.PI*(1-(j+1)/16)
        const Q=(t,R,d)=>P(f.p(s+R*Math.cos(t),y+R*Math.sin(t),d))
        b.face('glass',[P(f.p(s,y,.205)),Q(a,r,.205),Q(e,r,.205)],0x586362)
        b.face('clay',[Q(a,r,.28),Q(a,r+.26,.28),Q(e,r+.26,.28),Q(e,r,.28)],arcilla)
        if(n===2&&j%3===1)f.barra(hierro,s,y,s+r*Math.cos(a),y+r*Math.sin(a),.222,.042)
      }
      f.plano('solid',hierro,s-r,s+r,y-.048,y+.033,.227)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(puntos,[])){
    const v=tri.map(i=>P([ring[i][0],techo,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x8c8981)
  }
  for(const x of [411.4,427.1]){
    const z=-2520.1
    b.box('clay',arcilla,...P([x,techo+.46,z]),.83,.92,.81)
  }
}

function alamedaP25Calle116(b,n){
  const f=frente(b,[439.26,-2508.38],[407.6,-2500.43])
  for(let s=2.4;s<f.largo-1.0;s+=1.2)
    b.face('solid',[f.p(s,.24,.58),f.p(s,.24,.72),f.p(s+.37,.24,.72),f.p(s+.37,.24,.58)],0xc4a349)
  const p=f.p
  b.face('solid',[p(14.22,.242,1.02),p(14.22,.242,1.64),p(14.84,.242,1.64),p(14.84,.242,1.02)],0x797a76)
  if(n===2)for(let s=14.29;s<14.80;s+=.086)
    b.rod('solid',0x666965,p(s,.246,1.07),p(s,.246,1.59),.013,.013,4)
  for(let a=3.7;a<11.4;a+=1.56){
    const e=a+1.56
    const v=[p(a,.259,.34),p(e,.259,.34),p(e,.259,1.18),p(a,.259,1.18)]
    b.face('pavers',v,0xb09482,[a*.6,0,e*.6,0,e*.6,.54,a*.6,.54])
    b.rod('cement',0x8a7e72,p(a+.59,.265,.78),p(a+.59,.271,.78),.25,.25,13)
  }
  f.perfil(0xcb9579,11.8,15.23,.145,.43,.09,.48,'clay')
  if(n===2)for(let s=12.04;s<15.11;s+=.32){
    b.rod('solid',0x657c52,p(s,.43,.24),p(s+.021,.79,.24),.110,.138,7)
    b.rod('solid',0xc5ab61,p(s,.75,.24),p(s+.029,.88,.24),.047,.053,6)
  }
  const x=427.26,z=-2502.06
  b.box('solid',0x866445,x,.61,z,1.70,.11,.45,-.22)
  b.box('solid',0x896849,x-.045,.87,z-.183,1.70,.25,.074,-.22)
  for(const d of [-.62,.62])b.box('steel',0x484d47,x+d,.40,z-d*.22,.070,.36,.39,-.22)
}

function pasoCarreraDoce116(b,n){
  const canto=x=>-2484.29-(x-384)*.238
  for(const [a,e] of [[385.45,399.0],[403.18,420.8]]){
    b.face('paint',[[a,.103,canto(a)],[a,.103,canto(a)+.115],
      [e,.103,canto(e)+.115],[e,.103,canto(e)]],0xdddacf)
  }
  for(let j=0;j<7;j++){
    const x=388.82+j*.98,z=-2504.1+.225*(x-388.82)
    b.face('paint',[[x,.105,z],[x+.14,.105,z+2.58],[x+.64,.105,z+2.69],
      [x+.50,.105,z+.11]],0xe2ded1)
  }
  for(const [x,z,color] of [[381.2,-2494.2,0xb23c36],[377.66,-2493.05,0x456c94],
    [389.1,-2482.69,0xaf4139]]){
    b.rod('steel',0x7b827a,[x,.18,z],[x,2.93,z],.031,.030,8)
    b.rod('solid',color,[x,2.66,z-.04],[x,2.66,z+.038],.239,.239,16)
    if(color!==0x456c94)b.rod('solid',0xeae8db,[x,2.66,z+.039],[x,2.66,z+.048],.194,.194,16)
  }
  for(const x of [392.5,396.1,399.7,404.0]){
    const z=-2472.05-(x-392.5)*.16
    b.rod('solid',0x464d47,[x,.20,z],[x,.86,z],.072,.069,8)
  }
}

function accesoPeluqueriaTrece116(b,n,T,mats){
  const p=(x,y,d=0)=>[x,y,-2488.38-(x-338.21)*.235+d]
  const a=335.67,e=341.11
  b.face('solid',[p(e,.18,.107),p(e,8.48,.107),p(a,8.48,.107),p(a,.18,.107)],0x333a39)
  b.face('solid',[p(e-.19,.28,.127),p(e-.19,2.41,.127),p(a+.19,2.41,.127),p(a+.19,.28,.127)],0x5d6462)
  if(n===2)for(let y=.49;y<2.36;y+=.142)
    b.face('steel',[p(e-.19,y,.152),p(e-.19,y+.031,.152),p(a+.19,y+.031,.152),p(a+.19,y,.152)],0x737a75)
  const clave='PeluqueriaTrece116'
  if(mats&&!mats[clave]&&typeof document!=='undefined'){
    const c=document.createElement('canvas')
    c.width=384;c.height=768
    const g=c.getContext('2d')
    g.fillStyle='#282c2c';g.fillRect(0,0,384,768)
    g.strokeStyle='#d6d4c9';g.lineWidth=4;g.strokeRect(24,23,336,722)
    g.fillStyle='#eeeae0';g.textAlign='center';g.textBaseline='middle'
    g.font='italic 700 325px Georgia, serif';g.fillText('V',186,372,306)
    g.font='900 58px Arial, sans-serif';g.fillText('PELUQUERÍAS',190,566,347)
    for(const y of [65,706]){
      g.beginPath()
      g.moveTo(94,y);g.bezierCurveTo(143,y-31,154,y+37,192,y)
      g.bezierCurveTo(223,y-34,249,y+26,290,y);g.stroke()
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  if(mats?.[clave]){
    const v=[p(339.34,3.31,.164),p(339.34,8.02,.164),p(337.30,8.02,.164),p(337.30,3.31,.164)]
    b.face(clave,v,0xffffff,[1,0,1,1,0,1,0,0])
  }
  b.face('cement',[p(e-.12,2.56,.167),p(e-.12,2.92,.167),p(a+.12,2.92,.167),p(a+.12,2.56,.167)],0xe6e4dc)
  if(n===2)for(const x of [a+.23,e-.23])for(let y=.36;y<8.03;y+=.30){
    b.rod('steel',0x525a56,p(x-.12,y,.156),p(x+.11,y+.17,.156),.017,.017,6)
    b.rod('steel',0x525a56,p(x+.11,y+.17,.156),p(x-.12,y+.30,.156),.017,.017,6)
  }
  for(const x of [a+.09,e-.09]){
    b.rod('steel',0x68716b,p(x,8.33,.12),p(x,8.33,.74),.040,.034,7)
    b.box('solid',0xa2a59b,...p(x,8.27,.72),.18,.14,.31,-.241)
  }
}

function cruceVerdeTrece116(b,n){
  const p=(x,z,y=.108)=>[x,y,z-.229*(x-317.6)]
  for(const [a,e] of [[314.9,318.4],[319.34,322.74],[323.68,326.94]]){
    b.face('paint',[p(a,-2467.12),p(a,-2465.48),p(e,-2465.48),p(e,-2467.12)],0x4b875b)
    b.face('paint',[p(a,-2467.13,.110),p(a,-2467.02,.110),p(e,-2467.02,.110),p(e,-2467.13,.110)],0xddd8c6)
  }
  const q=(x,y,d=0)=>[x,y,-2479.02-.232*(x-320.8)+d]
  for(const [a,e] of [[321.4,324.47],[326.72,331.19],[331.33,335.87]]){
    b.face('pavers',[q(a,.263,-2.69),q(a,.263,-1.74),q(e,.263,-1.74),q(e,.263,-2.69)],0xb48a7a,
      [a*.6,0,a*.6,.72,e*.6,.72,e*.6,0])
    b.face('grass',[q(a,.259,-.84),q(a,.259,-.56),q(e,.259,-.56),q(e,.259,-.84)],0x79865b)
    for(let x=a+.22;x<e-.05;x+=1.46)
      b.rod('solid',0x484e49,q(x,.24,-.44),q(x,.80,-.44),.056,.048,8)
  }
  for(const x of [318.3,319.12,320.04]){
    const z=-2462.17
    b.rod('solid',0x4d554f,p(x,z,.19),p(x,z,.71),.054,.052,8)
  }
  const x=321.87,z=-2480.82
  b.rod('cement',0xacac9f,p(x,z,.17),p(x,z,.47),.51,.56,16)
  b.rod('solid',0x667b53,p(x,z,.45),p(x+.06,z,.92),.42,.34,14)
}

function anexoOscuroTrece116(b,[,,,ring],n,altura,T){
  const plano=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(plano))
  const cotas=ring.map(p=>altura(...p)),base=(Math.max(...cotas)+Math.min(...cotas))*.5,techo=9.18
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length]
    const l=Math.hypot(X-x,Z-z)
    if(l<.06)continue
    const u=(X-x)/l,v=(Z-z)/l
    const p=(s,y,d)=>P(x+s*u+d*v,y,z+s*v-d*u)
    const panel=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    panel('solid',0x3c4442,0,l,-.25,techo,0)
    if(l<2.54)continue
    for(const y of [.61,3.53,6.42]){
      panel('glass',0x53605e,.19,l-.19,y,y+1.55,.041)
      for(let s=.51;s<l-.17;s+=n===2?.69:1.38)
        panel('steel',0x606963,s-.025,s+.025,y,y+1.55,.075)
    }
    panel('solid',0x383e3d,.035,l-.035,techo-.33,techo+.12,.081)
  }
  for(const tri of T.ShapeUtils.triangulateShape(plano,[])){
    const v=tri.map(i=>P(ring[i][0],techo,ring[i][1])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x81837a)
  }
}

function bordesOnceTrece116(b){
  const sur=(x,y,d)=>[x,y,-2452.86-.225*(x-287.3)+d]
  for(const [a,e] of [[279.51,280.12],[281.24,281.85],[282.97,283.60]]){
    for(const x of [a,e])
      b.rod('steel',0xc1c5bb,sur(x,.215,.58),sur(x,.832,.58),.025,.025,7)
    b.rod('steel',0xc1c5bb,sur(a,.831,.58),sur(e,.831,.58),.026,.026,7)
  }
}

const ladrilloP30Calle116=0xbb856b

function viviendasOlivares116(b,[id,pisos,,ring],n,altura,T){
  const olivares=id===861931800,ladrillo=ladrilloP30Calle116,techo=pisos*3.03+.26
  const plano=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(plano))
  const alturas=ring.map(p=>altura(...p)),base=(Math.min(...alturas)+Math.max(...alturas))*.5
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+signo+ring.length)%ring.length]
    const l=Math.hypot(X-x,Z-z)
    if(l<.07)continue
    const p=(s,y,d)=>P(x+(s*(X-x)+d*(Z-z))/l,y,z+(s*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
      m==='clay'?[a*.48,y*.45,a*.48,h*.45,e*.48,h*.45,e*.48,y*.45]:undefined)
    const frente=olivares?X-x<-10:X-x>7
    f('clay',ladrillo,0,l,-.30,techo)
    if(l<2.72)continue
    for(let k=0;k<pisos;k++){
      const y=.74+k*3.03,N=Math.max(1,Math.round(l/3.28)),w=l/N
      for(let j=0;j<N;j++){
        if(olivares&&frente&&j===Math.floor(N*.5))continue
        const a=j*w+.30,e=(j+1)*w-.30
        f('solid',0x534e4a,a,e,y-.046,y+1.87,.045)
        f('glass',0x597071,a+.07,e-.07,y+.036,y+1.80,.065)
        if(n===2)f('steel',0x576260,(a+e)*.5-.021,(a+e)*.5+.021,y+.04,y+1.79,.079)
      }
      if(!olivares&&frente){
        f('glass',0x5e6c6b,.16,l-.16,y+.18,y+1.74,.091)
        f('cement',0xc4b8aa,.11,l-.12,y-.44,y+.03,.107)
        for(let s=.51;s<l-.22;s+=n===2?1.29:2.58)
          f('steel',0x747d77,s-.022,s+.022,y+.20,y+1.74,.109)
      }
      if(olivares&&frente&&k>0&&k<=3&&l>9){
        for(const [a,e] of [[.14,l*.31],[l*.70,l-.14]]){
          const d=.84
          f('clay',ladrillo,a,e,y-.32,y-.055,d)
          b.face('clay',[p(a,y-.045,.07),p(a,y-.045,d),p(e,y-.045,d),p(e,y-.045,.07)],ladrillo)
          f('steel',0x555d57,a,e,y+.47,y+.52,d+.025)
          for(let s=a+.14;s<e-.09;s+=n===2?.19:.38)
            f('steel',0x626a61,s-.012,s+.012,y-.042,y+.52,d+.038)
        }
      }
    }
    if(olivares&&frente){
      const a=l*.34,e=l*.67
      f('solid',0x393c3a,a-.12,e+.12,.20,techo-.46,.094)
      f('glass',0x354951,a,e,.37,techo-.55,.125)
      for(const s of [a-.23,e+.022])f('clay',ladrillo,s,s+.19,.29,techo-.34,.181)
      for(let y=2.80;y<techo-.66;y+=3.03)f('steel',0x4d5554,a,e,y,y+.055,.151)
      for(let s=a+.51;s<e-.27;s+=n===2?.81:1.62)f('steel',0x4d5554,s,s+.042,.42,techo-.58,.152)
    }
    f('clay',ladrillo,0,l,techo-.30,techo+.12,.084)
  }
  for(const tri of T.ShapeUtils.triangulateShape(plano,[])){
    const v=tri.map(i=>P(ring[i][0],techo,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x8b897e)
  }
  if(olivares){
    b.box('clay',ladrillo,...P(245.53,techo+.91,-2484.74),8.64,1.82,7.01,-.416)
    b.box('glass',0x506164,...P(246.96,techo+1.01,-2481.51),7.56,1.30,.075,-.416)
    b.box('cement',0x9e9e91,...P(245.53,techo+1.89,-2484.74),8.99,.133,7.29,-.416)
  }else{
    b.box('clay',ladrillo,...P(252.08,techo+.68,-2415.44),6.86,1.36,4.50,-.24)
    b.box('cement',0x575b55,...P(252.08,techo+1.38,-2415.44),7.02,.10,4.68,-.24)
  }
}

function entradaOlivares116(b,n,T,mats){
  const P=(s,y,d)=>[252.04+s*.916+d*.401,y,-2469.59-s*.401+d*.916]
  for(let k=0;k<5;k++)
    b.box('clay',ladrilloP30Calle116,...P(-.35,.30+k*.134,2.25-k*.296),3.12,.145,.344,.413)
  b.box('clay',ladrilloP30Calle116,...P(3.41,.52,2.24),3.26,.67,.43,.413)
  b.box('cement',0xbdb2a1,...P(3.41,.875,2.24),3.35,.087,.52,.413)
  const clave='PlacaLosOlivares116'
  if(mats&&!mats[clave]&&typeof document==='undefined')return
  if(mats&&!mats[clave]){
    const c=document.createElement('canvas')
    c.width=1024
    c.height=192
    const g=c.getContext('2d')
    g.fillStyle='#dcd6c7'
    g.fillRect(0,0,1024,192)
    g.fillStyle='#373730'
    g.font='800 133px Arial, sans-serif'
    g.textAlign='center'
    g.textBaseline='middle'
    g.fillText('LOS OLIVARES',512,99,932)
    const map=new T.CanvasTexture(c)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  if(mats?.[clave])b.face(clave,[P(4.91,.39,2.732),P(4.91,.81,2.732),
    P(1.93,.81,2.732),P(1.93,.39,2.732)],0xffffff,[1,0,1,1,0,1,0,0])
  for(const [a,e,d] of [[-5.31,-2.71,1.46],[1.80,5.02,1.80]]){
    b.box('solid',0x6c7d47,...P((a+e)*.5,.42,d),e-a,.49,.56,.413)
    for(let s=a+.14;s<e-.10;s+=n===2?.24:.46){
      b.rod('solid',0x8b9448,P(s,.49,d),P(s+.06,.76,d),.15,.13,7)
      if(n===2&&s%1<.34)b.rod('solid',0xb45379,P(s,.58,d+.13),P(s,.76,d+.15),.053,.039,6)
    }
  }
  for(const [s,d] of [[-6.98,3.0],[6.27,3.26]]){
    b.rod('solid',0x796650,P(s,.19,d),P(s+.11,2.87,d),.088,.057,9)
    for(let j=0;j<(n===2?12:7);j++){
      const t=j*2.39996,u=Math.cos(t),v=Math.sin(t)
      const r=.51+.48*(j%5)/4,y=2.82+.12*(j%6)
      const x=s+.11+u*r,Z=d+v*r
      b.rod('solid',0x826a52,P(s+.08,1.93+j*.024,d),P(x,y,Z),.019,.010,6)
      b.rod('solid',0x959a52,P(x,y-.13,Z),P(x+.07*u,y+.31,Z+.07*v),.34,.28,9)
      for(const [o,h] of [[-.15,.13],[.12,.23]]){
        const color=[0xc8ae4b,0xd6bd58,0xd0b756][(j+(o>0?1:0))%3]
        b.rod('solid',color,P(x+o*u,y+h,Z+o*v),P(x+(o+.07)*u,y+h+.24,Z+(o+.07)*v),.205,.144,8)
      }
    }
  }
  for(const [a,e,d] of [[-8.2,-2.3,3.53],[2.1,7.6,3.54]]){
    const v=[P(a,.266,d),P(a,.266,d+.44),P(e,.266,d+.44),P(e,.266,d)]
    b.face('pavers',v,0xbaa487,[0,0,0,.35,(e-a)*.6,.35,(e-a)*.6,0])
  }
  for(const [x,z] of [[245.77,-2464.18],[251.92,-2466.71]]){
    b.rod('cement',0x9d9e94,[x,.212,z],[x,.229,z],.269,.269,16)
    b.rod('solid',0x6d726b,[x,.229,z],[x,.238,z],.232,.232,16)
  }
  for(const dx of [-.22,.22]){
    b.rod('solid',0x8e8167,[251.23+dx,.23,-2447.72],[251.23+dx,1.67,-2447.72],.029,.029,7)
  }
  b.rod('solid',0x968871,[251.01,1.08,-2447.72],[251.45,1.08,-2447.72],.024,.024,7)
}

function esquinasCarreraCatorce116(b,[id,pisos,,ring],n,altura,T){
  const oriental=id===1615508608,vecino=id===586568808,ladrillo=0xc49072,techo=.38+pisos*3.02
  const huella=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(huella))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/2.78)),z]
  const central=ring.reduce((r,A,i)=>{
    const B=ring[(i+sentido+ring.length)%ring.length]
    return A[0]-B[0]>r.l&&Math.min(A[1],B[1])>-2483?{i,l:A[0]-B[0]}:r
  },{i:-1,l:0}).i
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+sentido+ring.length)%ring.length]
    const f=frente({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},A,B),l=f.largo,p=f.p
    const calle=A[0]>B[0]+1.30&&Math.min(A[1],B[1])>-2478
    if(l<.07)continue
    f.plano('clay',ladrillo,0,l,-.31,techo,0)
    f.perfil(ladrillo,.019,l-.019,techo-.26,techo+.072,.013,.21,'clay')
    if(l<2.28)continue
    for(let k=0;k<pisos;k++){
      const y=.80+k*3.02
      if(calle&&oriental){
        f.plano('solid',0x4d5553,.10,l-.10,y-.044,y+1.65,.037)
        f.plano('glass',0x56696a,.15,l-.15,y,y+1.55,.056)
        if(k)f.perfil(ladrillo,.06,l-.06,y-.37,y-.08,.018,k>=5?.21:.45,'clay')
        for(let s=.37;s<l-.14;s+=n===2?1.41:2.82)
          f.plano('steel',0x696f6a,s-.025,s+.025,y+.03,y+1.54,.074)
      }else{
        const w=l/Math.max(1,Math.round(l/3.62))
        for(let a=.14;a<l-.40;a+=w){
          const e=Math.min(l-.12,a+w*.79)
          f.perfil(ladrillo,a-.05,e+.05,y-.14,y+.012,.019,.17,'clay')
          f.plano('solid',0x554b42,a-.041,e+.041,y-.012,y+1.60,.041)
          f.plano('glass',0x566765,a,e,y+.023,y+1.55,.061)
          if(vecino&&calle&&k>0){
            f.perfil(ladrillo,a-.02,e+.02,y-.32,y+.16,.02,.36,'clay')
            f.plano('solid',0x4b514a,a,e,y+.16,y+.27,.378)
          }
          if(n===2)f.plano('solid',0x777d73,(a+e)*.5-.025,(a+e)*.5+.025,y+.029,y+1.54,.077)
        }
      }
    }
    for(const y of [techo+.28,techo+.93])f.plano('steel',0x686e67,.053,l-.049,y,y+.039,.089)
    if(n===2)for(let s=.11;s<l-.08;s+=.37)f.plano('steel',0x626963,s-.012,s+.012,techo+.15,techo+.95,.095)
    if(oriental&&central===i){
      const s=l*.71,r=1.04,y=techo-2.80
      f.perfil(ladrillo,s-r-.41,s+r+.41,.20,y+.39,.09,.47,'clay')
      f.plano('glass',0x435459,s-r,s+r,3.25,y,.498)
      f.plano('solid',0x757d77,s-.026,s+.026,3.27,y+.52,.52)
      for(let j=0;j<14;j++){
        const a=Math.PI*(1-j/14),e=Math.PI*(1-(j+1)/14)
        const Q=(t,R,d)=>P(p(s+R*Math.cos(t),y+R*Math.sin(t),d))
        b.face('glass',[P(p(s,y,.532)),Q(a,r,.532),Q(e,r,.532)],0x435459)
        b.face('clay',[Q(a,r,.53),Q(a,r+.20,.53),Q(e,r+.20,.53),Q(e,r,.53)],ladrillo)
      }
      f.plano('solid',0x414a46,s-r-.18,s+r+.18,.32,2.33,.502)
      const visera=[p(s-r-.23,2.40,.51),p(s-r-.23,2.61,1.14),p(s+r+.23,2.61,1.14),p(s+r+.23,2.40,.51)]
      b.face('clay',visera.map(P),ladrillo,[0,0,0,1,2,1,2,0])
      f.perfil(ladrillo,s-r-.22,s+r+.22,2.45,2.64,.63,1.15,'clay')
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(huella,[])){
    const v=tri.map(i=>P([ring[i][0],techo,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x96968b)
  }
  if(vecino){
    for(const x of [181.8,186.2]){
      const z=-2458.9-.43*(x-181.8)
      b.box('clay',ladrillo,...P([x,techo+.24,z]),1.95,.44,.60,-.43)
      for(const a of [-.64,0,.64])b.rod('solid',0x6b7d54,P([x+a,techo+.43,z]),P([x+a+.05,techo+.78,z]),.14,.11,7)
      b.rod('steel',0x545b53,P([x,techo,z-1.75]),P([x,techo+2.36,z-1.75]),.048,.045,7)
    }
    for(let x=181.8;x<186.23;x+=1.10){
      const z=-2458.9-.43*(x-181.8)
      b.rod('steel',0x545b53,P([x,techo+2.36,z-1.75]),P([x,techo+2.36,z-4.19]),.043,.042,7)
    }
    b.rod('steel',0x545b53,P([181.8,techo+2.36,-2460.65]),P([186.2,techo+2.36,-2462.54]),.045,.045,7)
  }
  if(oriental){
    b.box('glass',0x647977,...P([229.71,techo+.92,-2475.7]),6.33,1.84,6.10,-.43)
    b.box('cement',0xa6a59a,...P([229.71,techo+1.88,-2475.7]),6.51,.16,6.23,-.43)
  }
}

function esquinaVerdeCatorce116(b,n){
  const p=(x,y,d=0)=>[x,y,-2451.77-.229*(x-208)+d]
  for(const [a,e] of [[186.2,198.56],[227.2,237.42]]){
    b.box('clay',0xbb886d,...p((a+e)*.5,.42,-2.62),e-a,.52,.42,-.225)
    const v=[p(a,.657,-2.40),p(a,.657,-3.44),p(e,.657,-3.44),p(e,.657,-2.40)]
    b.face('grass',v,0x718559,[a*.4,0,a*.4,.55,e*.4,.55,e*.4,0])
    b.box('solid',0x68794f,...p((a+e)*.5,.71,-2.93),e-a-.14,.32,.41,-.225)
    for(let x=a+.32;x<e-.28;x+=n===2?.44:.88)
      b.rod('solid',0x718355,p(x,.68,-2.97),p(x+.036,.962,-2.97),.243,.173,8)
    for(let x=a+.27;x<e-.25;x+=2.24)
      b.rod('solid',0x454d48,p(x,.24,.19),p(x,.82,.19),.058,.053,8)
  }
  const x=218.90
  b.rod('solid',0x736256,p(x,.18,-.93),p(x,1.07,-.93),.057,.054,8)
  b.rod('steel',0x646e64,p(x,2.61,-.95),p(x,2.61,-.87),.226,.226,21)
  b.rod('solid',0xaa4239,p(x,2.61,-.87),p(x,2.61,-.841),.218,.218,21)
  b.rod('solid',0xe8e6d9,p(x,2.61,-.835),p(x,2.61,-.804),.174,.174,21)
  b.rod('steel',0x687e70,p(x,.21,-.95),p(x,2.78,-.95),.029,.024,8)
  for(let y=.29;y<1.22;y+=.16)
    b.rod('solid',Math.round(y/.16)%2?0x313633:0xc5a344,p(226.90,y,-1.49),p(226.90,y+.16,-1.49),.053,.053,8)
  b.rod('steel',0x717974,p(226.90,1.22,-1.49),p(226.90,2.64,-1.49),.032,.029,8)
  b.rod('steel',0x616962,p(226.14,.23,-.79),p(226.14,.88,-.79),.188,.188,12)
  b.rod('solid',0x555e58,p(226.14,.88,-.79),p(226.14,.93,-.79),.204,.204,12)
  const X=210.42,z=-2450.4
  b.rod('cement',0x9d9e94,[X,.012,z],[X,.028,z],.297,.297,18)
  b.rod('solid',0x686d65,[X,.028,z],[X,.039,z],.262,.262,18)
}

function carrilYConiferaCatorce116(b,n){
  const u=-.34,v=-.9404
  const p=(s,d)=>[216.47+u*s-v*d,.021,-2465.28+v*s+u*d]
  for(const a of [-.11,.10])
    b.face('paint',[p(2.32,a+.045),p(15.10,a+.045),p(15.10,a-.045),p(2.32,a-.045)],0xc6a454)
  const P=([s,d])=>p(s+5.3,d+2.18)
  b.face('paint',[[0,.072],[1.37,.072],[1.37,-.072],[0,-.072]].map(P),0xe2ded1)
  b.face('paint',[[1.24,.25],[1.65,0],[1.24,-.24]].map(P),0xe2ded1)
  const x=202.54,z=-2455.38,y=.16
  b.rod('solid',0x756950,[x,y,z],[x-.18,8.92,z+.081],.131,.029,9)
  for(let i=0;i<5;i++){
    const h=3.22+i*1.13,r=1.96-.29*i
    for(let j=0;j<(n===2?6:4);j++){
      const t=j*2*Math.PI/(n===2?6:4)+i*.89,X=x+r*Math.cos(t),Z=z+r*Math.sin(t)
      b.rod('solid',0x73865e,[x,h,z],[X,h+.24,Z],.082,.051,7)
      b.rod('solid',0x61784e,[(x+X)*.5,h+.27,(z+Z)*.5],[X,h+.42,Z],.168,.079,8)
    }
  }
}

function bordeCiclorrutaPunto32Calle116(b,n){
  // Eje de la ciclorruta de la celda, entre los nodos 1280 y 2098.
  const z=x=>-2419-(x-128)*17.9/81.8
  const p=(x,d)=>[x,.224,z(x)+d]
  const marca=(a,e,d,w)=>{
    const v=[p(a,d-w),p(a,d+w),p(e,d+w),p(e,d-w)]
    b.face('paint',v,0xdfded3)
  }
  for(const d of [-.78,.78])marca(173.76,194.53,d,.026)
  for(let x=175.08;x<194.19;x+=2.54)marca(x,x+.76,0,.029)
  for(const x of [176.71,191.93]){
    const z0=z(x)-1.82
    b.rod('cement',0x9a9a8c,[x,.187,z0],[x,.206,z0],.207,.207,14)
    b.rod('solid',0x73776c,[x,.206,z0],[x,.214,z0],.169,.169,14)
  }
  if(n===2){
    const x=184.16,z0=z(x)+1.70
    for(const a of [-.182,.182])
      b.rod('solid',0x81745e,[x+a,.20,z0],[x+a,1.10,z0],.020,.020,7)
    b.rod('solid',0x8b7c65,[x-.182,.84,z0],[x+.182,.84,z0],.017,.017,6)
  }
}

function remateContiguoPunto32Calle116(b,n,altura){
  const x=153.56,z=-2461.10,base=altura(x,z)
  const P=(X,y,Z)=>[X,y+base-altura(X,Z),Z]
  b.box('clay',0xc49072,...P(x,22.05,z),3.32,1.14,2.28,-.437)
  if(n===2){
    b.box('cement',0x929287,...P(x,22.64,z),3.41,.12,2.37,-.437)
    b.rod('solid',0x6c6e66,P(x,22.72,z),P(x,23.92,z),.024,.019,7)
  }
}

function torrePilastrasPunto33Calle116(b,[,,,ring],n,altura,T){
  const ladrillo=0xc49072,blanco=0xe8e6db,paso=3.04,techo=7*paso+.23
  const pts=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(pts))
  const base=altura(149.30,-2455.28)
  const P=([x,y,z])=>[x,base+y-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length]
    const f=frente({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},A,B),l=f.largo
    if(l<.073)continue
    const calle=A[0]-B[0]>13&&Math.max(A[1],B[1])>-2457.1
    f.plano('clay',ladrillo,0,l,-.34,techo,0)
    if(l<2.8)continue
    for(let k=1;k<7;k++){
      const y=.65+k*paso
      f.plano('solid',0x4b5352,.19,l-.18,y-.05,y+1.79,.073)
      f.plano('glass',0x526c73,.24,l-.22,y,y+1.73,.093)
      f.perfil(ladrillo,.09,l-.085,y-.39,y-.04,.013,.14,'clay')
      for(let a=.54;a<l-.33;a+=n===2?1.19:2.38)
        f.plano('steel',0x626c68,a-.023,a+.023,y,y+1.72,.113)
    }
    if(calle){
      for(const a of [l*.334,l*.656])
        f.perfil(blanco,a-.153,a+.153,.81,techo+.27,.10,.31,'solid')
      for(const [a,e] of [[.82,l*.25],[l*.75,l-.81]]){
        f.plano('solid',0x444b47,a,e,1.15,1.98,.083)
        for(let y=1.18;y<1.96;y+=.086)f.plano('steel',0x696f67,a+.024,e-.024,y,y+.041,.104)
      }
    }
    f.perfil(ladrillo,.032,l-.032,techo-.21,techo+.096,.018,.097,'clay')
  }
  for(const tri of T.ShapeUtils.triangulateShape(pts,[])){
    const v=tri.map(i=>P([ring[i][0],techo,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x969185)
  }
  b.box('clay',ladrillo,...P([153.56,techo+.59,-2461.10]),3.32,1.14,2.28,-.437)
}

function antejardínYMedianaPunto33Calle116(b,n){
  const z=x=>-2447.41-.236*(x-150.41)
  for(const [a,e] of [[139.63,143.58],[153.31,157.77]]){
    b.box('clay',0xc49072,(a+e)*.5,.413,z((a+e)*.5),e-a,.47,.69,-.232)
    b.box('solid',0x748357,(a+e)*.5,.674,z((a+e)*.5),e-a-.11,.061,.54,-.232)
    for(let x=a+.27;x<e-.15;x+=n===2?.36:.65)
      b.rod('solid',0x829452,[x,.65,z(x)],[x+.034,.988,z(x)-.026],.169,.13,7)
  }
  for(let k=0;k<5;k++)b.box('clay',0xc49072,147.42,.263+k*.122,z(147.42)-k*.267,2.72,.139,.302,-.232)
  for(const x of [146.16,148.67]){
    const a=[x,.25,z(x)+.19],e=[x,.74,z(x)-1.15]
    b.rod('steel',0x444d49,a,[a[0],a[1]+.81,a[2]],.027,.027,7)
    b.rod('steel',0x444d49,e,[e[0],e[1]+.82,e[2]],.027,.027,7)
    b.rod('steel',0x444d49,[a[0],a[1]+.81,a[2]],[e[0],e[1]+.82,e[2]],.026,.026,7)
  }
  const x=154.86,Z=z(x)+2.21
  b.rod('steel',0x757e77,[x,.22,Z],[x,.884,Z],.170,.164,12)
  b.rod('steel',0x535c55,[x,.884,Z],[x,.931,Z],.184,.178,12)
  if(n===2)for(let k=0;k<12;k++){
    const t=k*Math.PI/6,c=Math.cos(t),s=Math.sin(t)
    for(const y of [.42,.54,.66,.78])
      b.rod('solid',0x444a46,[x+.167*c,y,Z+.167*s],[x+.176*c,y,Z+.176*s],.017,.017,6)
  }
  const p=(a,y,d=0)=>[a,y,-2423.13-.2188*(a-149.4)+d]
  b.box('solid',0x8b7762,...p(147.82,.63,-1.07),1.82,.093,.37,-.215)
  for(const a of [147.23,148.41])b.box('cement',0xabaaa0,...p(a,.404,-1.07),.17,.376,.30,-.215)
  for(const a of [151.63,152.63,153.63])b.rod('steel',0x767d72,p(a,.23,1.17),p(a,.86,1.17),.024,.023,7)
  b.rod('steel',0x767d72,p(151.63,.82,1.17),p(153.63,.82,1.17),.024,.024,7)
}

function ladrilloSurPunto33Calle116(b,[id,pisos,,ring],n,altura,T){
  const huella=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(huella))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.12)),z]
  const frenteOpuesto=id===851562252,niveles=frenteOpuesto?4:pisos
  const ladrillo=frenteOpuesto?0xb77f5f:id===326342636?0xad7761:0xa86e59,techo=niveles*3.08+.18
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+sentido+ring.length)%ring.length]
    const f=frente({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},A,B),l=f.largo
    if(l<.079)continue
    f.plano('clay',ladrillo,0,l,-.29,techo,0)
    if(l<2.47)continue
    const w=l/Math.max(1,Math.round(l/3.38)),calle=B[0]>A[0]+3&&A[1]<-2394
    for(let k=0;k<niveles;k++){
      const y=.71+k*3.08
      if(frenteOpuesto&&k>0)f.plano('cement',0xc6bcac,.03,l-.03,y-.27,y-.04,.097)
      for(let s=.26;s<l-.47;s+=w){
        const e=Math.min(l-.14,s+w-.43)
        if(e<=s)continue
        f.plano('cement',0xbcb4a5,s-.043,e+.043,y-.043,y+1.88,.031)
        f.plano('glass',0x657570,s,e,y,y+1.78,.063)
        if(n===2)f.plano('steel',0xc0b9aa,(s+e)*.5-.021,(s+e)*.5+.021,y,y+1.78,.091)
        if(calle&&k>0)f.perfil(ladrillo,s-.09,e+.08,y-.32,y+.11,.02,.55,'clay')
      }
    }
    f.perfil(ladrillo,.026,l-.026,techo-.14,techo+.072,.011,.127,'clay')
  }
  for(const tri of T.ShapeUtils.triangulateShape(huella,[])){
    const v=tri.map(i=>P([ring[i][0],techo,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x8e897c)
  }
}

function pisoYMobiliarioPunto33Calle116(b,n){
  const p=(x,y,d)=>[x,y,-2447.48-.231*(x-148.0)+d]
  for(const [a,e,d,D,c] of [[143.97,151.27,.16,2.16,0xad8071],[138.2,158.0,2.37,2.57,0xbcbab0],
    [138.2,158.0,2.59,2.80,0x6a6d68],[138.2,158.0,3.02,3.25,0xbba577]]){
    b.face('pavers',[p(a,.255,d),p(a,.255,D),p(e,.255,D),p(e,.255,d)],c,[0,0,0,1,(e-a)*.50,1,(e-a)*.50,0])
  }
  for(const x of [135.80,136.60,138.20])
    b.rod('steel',0x353e3b,p(x,.20,3.38),p(x,.81,3.38),.06,.055,8)
  const x=137.32,d=3.75
  b.rod('steel',0xb54638,p(x,.20,d),p(x,.92,d),.114,.103,11)
  b.rod('solid',0xb64a3a,p(x,.91,d),p(x,1.03,d),.14,.075,11)
  b.rod('steel',0xa74035,p(x-.21,.74,d),p(x+.21,.74,d),.056,.056,9)
  const X=151.72,Z=-2422.94
  b.rod('solid',0x847660,[X,.22,Z],[X+.23,5.84,Z+.08],.138,.082,9)
  for(let j=0;j<(n===2?10:6);j++){
    const a=j*2.39996,u=Math.cos(a),v=Math.sin(a),M=[X+.23+u*1.03,6.24,Z+.08+v*1.03]
    b.rod('solid',0x748256,[X+.23,5.84,Z+.08],M,.122,.10,7)
    b.rod('solid',0x718054,M,[X+.23+u*1.85,5.59,Z+.08+v*1.85],.10,.016,7)
  }
}

function residencialEscalinataP34Calle116(b,[,,,ring],n,altura,T){
  const arcilla=0xb58466,claro=0xd0c5b1,techo=15.89
  const forma=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.22)),z]
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+sentido+ring.length)%ring.length]
    const marco={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
    const f=frente(marco,A,B),l=f.largo
    if(l<.065)continue
    const calle=A[0]-B[0]>2.85&&A[1]>-2444&&B[1]>-2444
    f.plano('clay',arcilla,0,l,calle?3.22:-.27,techo,0)
    if(l<2.01)continue
    if(calle){
      f.plano('clay',arcilla,.043,l-.043,.16,3.16,-.94)
      f.plano('glass',0x566361,.16,l-.16,1.16,1.93,-.876)
      f.perfil(claro,.018,l-.026,3.07,3.31,-.88,.15,'cement')
      const a=P(f.p(.26,.17,-.13)),e=P(f.p(.26,3.19,-.13))
      b.rod('cement',0xa9a394,a,e,.135,.135,11)
    }
    const N=Math.max(1,Math.round(l/2.87)),w=l/N
    for(let k=calle?1:0;k<5;k++){
      const y=.78+k*3.08
      for(let j=0;j<N;j++){
        const a=j*w+.22,e=(j+1)*w-.22
        if(e-a<.23)continue
        f.plano('cement',claro,a-.048,e+.048,y-.072,y+1.76,.046)
        f.plano('glass',0x667976,a,e,y,y+1.67,.069)
        if(n===2)f.plano('steel',0xc3c3b3,(a+e)*.5-.022,(a+e)*.5+.022,y,y+1.69,.093)
      }
      if(calle&&k&&l>3.37){
        f.perfil(arcilla,.15,l-.18,y-.29,y+.42,.015,.77,'clay')
        f.plano('solid',0x756f61,.14,l-.16,y+.43,y+.48,.792)
      }
    }
    f.perfil(arcilla,.028,l-.028,techo-.21,techo+.115,.009,.14,'clay')
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],techo,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa2a091)
  }
  const terraza=[[103.1,-2445.16],[112.42,-2446.71],[113.2,-2442.68],[103.90,-2441.13]]
  const H=techo+2.81
  for(let i=0;i<terraza.length;i++){
    const f=frente({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},terraza[i],terraza[(i+1)%terraza.length]),l=f.largo
    f.plano('clay',arcilla,0,l,techo,H,0)
    if(l>5)f.plano('glass',0x677d7b,.25,l-.25,techo+.49,H-.35,.047)
    f.perfil(claro,.035,l-.035,H-.17,H+.03,.021,.14,'cement')
  }
  b.face('cement',terraza.map(([x,z])=>P([x,H,z])).reverse(),0xa9a393)
  const z=x=>-2439.52-.174*(x-106)
  for(const [a,e] of [[103.90,107.14],[107.45,112.30]]){
    const p=(x,y)=>P([x,y,z(x)])
    const v=[p(e,techo+.13),p(e,techo+1.02),p(a,techo+1.02),p(a,techo+.13)]
    b.face('glass',v,0x819391)
    b.rod('steel',0x797b70,p(a,techo+1.03),p(e,techo+1.03),.027,.027,7)
    for(const x of [a,(a+e)*.5,e])
      b.rod('steel',0x797b70,p(x,techo+.07),p(x,techo+1.04),.028,.025,6)
    b.box('clay',arcilla,...P([(a+e)*.5,techo+.20,z((a+e)*.5)-.43]),e-a-.34,.37,.45,.17)
    for(let x=a+.27;x<e-.11;x+=n===2?.48:.88)
      b.rod('solid',0x697f50,P([x,techo+.37,z(x)-.42]),P([x+.03,techo+.75,z(x)-.45]),.152,.102,7)
  }
}

function estanciaP34Calle116(b,n){
  for(let k=0;k<4;k++)
    b.box('cement',0xb8b0a1,108.84,.277+k*.123,-2435.97-k*.30,2.44,.15,.36,-.299)
  for(const x of [107.50,110.10]){
    b.rod('steel',0x686b61,[x,.29,-2435.86],[x,.99,-2435.86],.027,.024,7)
    b.rod('steel',0x686b61,[x,.61,-2436.94],[x,1.33,-2436.94],.027,.024,7)
    b.rod('steel',0x74796d,[x,.99,-2435.86],[x,1.33,-2436.94],.029,.026,7)
  }
  b.box('clay',0xb58466,105.76,.36,-2436.02,1.47,.34,.69,-.28)
  b.box('solid',0x758251,105.76,.552,-2436.02,1.32,.048,.57,-.28)
  for(const a of [-.48,-.22,0,.24,.49])
    b.rod('solid',0x7c895d,[105.76+a,.56,-2436.02],[105.76+a+.035,.81,-2436.03],.111,.086,7)
  const borde=x=>-2434.78-.290*(x-111.34)
  for(const [a,e] of [[99.70,105.72],[106.17,114.78]]){
    for(const [d,D,c] of [[-.20,.38,0xb0aba0],[.38,.88,0x8c9089],[.88,1.23,0xb8b3a9]]){
      const v=[[a,.304,borde(a)+d],[a,.304,borde(a)+D],[e,.304,borde(e)+D],[e,.304,borde(e)+d]]
      b.face('paving',v,c,[a/2.9,0,a/2.9,.34,e/2.9,.34,e/2.9,0])
    }
    for(let x=a;x<e-.11;x+=n===2?.19:.34)
      b.box('solid',0xbb9f61,x,.313,borde(x)+.57,.107,.021,.24,-.28)
  }
}

function frenteOpuestoP34Calle116(b,n){
  const a=114.27,e=119.31,z=x=>-2391.71-.27*(x-114.27)
  const pCarpa=(x,y,d)=>[x,y,z(x)+d]
  const tela=[pCarpa(e,2.82,-.019),pCarpa(a,2.82,-.019),pCarpa(a,2.27,-1.33),pCarpa(e,2.27,-1.33)]
  b.face('solid',tela,0x466f92)
  b.face('solid',[...tela].reverse(),0x3c607d)
  for(const x of [a,e]){
    b.rod('steel',0x6e736c,pCarpa(x,.20,-1.29),pCarpa(x,2.29,-1.29),.027,.024,7)
    b.rod('steel',0x6e736c,pCarpa(x,2.29,-1.29),pCarpa(x,2.79,-.045),.031,.025,7)
  }
  b.face('solid',[pCarpa(a,1.51,-.05),pCarpa(a,2.04,-.05),pCarpa(e,2.04,-.05),pCarpa(e,1.51,-.05)],0x5a7790)
  const x=102.01,Z=-2415.15
  b.rod('solid',0x756e5b,[x,.18,Z],[x,11.51,Z],.159,.028,8)
  for(const [k,H] of [4.43,6.32,8.01,9.66,10.78].entries())for(let j=0;j<5;j++){
    const u=Math.cos(j*1.256+k*.29),v=Math.sin(j*1.256+k*.29),r=1.52-.23*k
    b.rod('solid',0x647a51,[x,H,Z],[x+u*r,H-.22,Z+v*r],.079,.023,7)
    b.rod('solid',0x60784e,[x+u*r,H-.22,Z+v*r],[x+u*r*.64,H+.13,Z+v*r*.64],.104,.038,7)
  }
  for(const x of [108.83,115.81]){
    const Z=-2417.21-.252*(x-108.83)
    b.box('solid',0x806c55,x,.66,Z,1.75,.096,.37,-.247)
    for(const d of [-.59,.59])b.box('cement',0xa3a196,x+d,.404,Z-.25*d,.13,.43,.32,-.247)
  }
  const sx=111.52,sz=-2420.91,h=1.86
  b.rod('steel',0x7b837b,[sx,.21,sz],[sx,2.18,sz],.031,.027,8)
  b.rod('solid',0xa64a41,[sx,h,sz-.011],[sx,h,sz+.029],.218,.218,22)
  b.rod('solid',0xeeeae0,[sx,h,sz+.026],[sx,h,sz+.039],.181,.181,22)
  const p=(a,y,d=.045)=>[sx+a,h+y,sz+d]
  b.rod('solid',0x484c45,p(0,.073),p(0,.093),.028,.028,10)
  for(const [a,y,e,H] of [[0,.043,-.019,-.036],[-.019,-.036,-.079,-.125],[-.019,-.036,.053,-.117],[-.003,.029,-.073,-.023],[.003,.029,.060,-.035]])
    b.rod('solid',0x484c45,p(a,y),p(e,H),.012,.012,6)
  b.rod('solid',0xa64a41,p(-.124,.124,.061),p(.124,-.124,.061),.014,.014,8)
  for(const x of [122.56,123.76,124.94]){
    const z=-2441.34-.246*(x-122.56)
    b.rod('steel',0x474c47,[x,.23,z],[x,.82,z],.059,.056,8)
  }
  b.box('steel',0x858781,113.88,.435,-2437.72,.43,.49,.31,-.25)
  const xP=106.08,zP=-2433.68
  b.rod('steel',0x7c837b,[xP,.22,zP],[xP,6.12,zP],.062,.043,9)
  b.rod('steel',0x7c837b,[xP,6.06,zP],[xP-.19,6.22,zP+.92],.041,.032,7)
  b.box('solid',0x989b93,xP-.19,6.19,zP+.93,.29,.09,.33,.23)
  b.rod('solid',0x416c98,[xP,2.44,zP+.074],[xP,2.44,zP+.089],.187,.187,20)
}

function mansardaSurP35Calle116(b,[id,pisos,,ring],n,altura,T){
  const arcilla=0xc08e78,teja=0x955d4b,listón=0xd4cbbe,H=pisos*3.12+.23
  const pts=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(pts))
  const cotas=ring.map(p=>altura(...p)),centro=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(centro-altura(x,z))*Math.min(1,Math.max(0,y/3.1)),z]
  const Cara=(m,v,c,uv)=>b.face(m,v.map(P),c,uv)
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+sentido+ring.length)%ring.length],f=frente({face:Cara},A,B),l=f.largo
    if(l<.066)continue
    f.plano('clay',arcilla,0,l,-.26,H,0)
    if(l<2.19)continue
    const calle=B[0]-A[0]>6&&Math.max(A[1],B[1])<-2370
    const N=Math.max(1,Math.round(l/3.24)),w=l/N
    for(let k=0;k<pisos;k++){
      const y=.79+k*3.12
      for(let j=0;j<N;j++){
        const a=j*w+.21,e=(j+1)*w-.21
        f.plano('cement',listón,a-.044,e+.044,y-.067,y+1.82,.042)
        f.plano('glass',0x697875,a,e,y,y+1.73,.060)
        if(n===2)f.plano('steel',0x8e9285,(a+e)*.5-.021,(a+e)*.5+.021,y,y+1.72,.080)
      }
      if(calle&&k){
        f.perfil(listón,.16,l-.16,y-.34,y-.115,.023,.82,'cement')
        f.plano('cement',0xd5cec4,.21,l-.21,y-.11,y+.41,.85)
        f.plano('steel',0x898c82,.20,l-.20,y+.38,y+.44,.86)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(pts,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa49e92)
  }
  const [x,z,w,d]=id===33108106?[94.02,-2371.03,2.87,4.67]:[78,-2375.56,4.72,2.59]
  const q=(w,d,y)=>[[x-w,y,z-d],[x-w,y,z+d],[x+w,y,z+d],[x+w,y,z-d]]
  const baja=q(w,d,H),alta=q(w*.73,d*.64,H+1.83)
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    Cara('clay',[baja[j],alta[j],alta[i],baja[i]],teja,[0,0,0,1.8,4,1.8,4,0])
  }
  Cara('cement',alta,0x8b8277)
}

function antejardinesP35Calle116(b,n){
  const x=77.3,z=-2422.3
  b.rod('solid',0x685646,[x,.16,z],[x+.08,13.1,z-.076],.177,.037,12)
  for(const [k,h] of [4.72,6.20,7.76,9.19,10.56,11.79,12.64].entries()){
    for(let j=0;j<6;j++){
      const t=(j+k*.26)*Math.PI/3,c=Math.cos(t),s=Math.sin(t),r=2.18-.23*k
      const A=[x,h,z],B=[x+c*r*.55,h-.25,z+s*r*.55],C=[x+c*r,h+.09,z+s*r]
      b.rod('solid',0x5e634a,A,B,.057,.032,7)
      b.rod('solid',0x5e6d4d,B,C,.076,.025,7)
      for(let j=0;j<(n===2?4:2);j++){
        const t=.29+j*.19,px=B[0]+(C[0]-B[0])*t,pz=B[2]+(C[2]-B[2])*t,py=B[1]+(C[1]-B[1])*t
        for(const d of [-1,1])b.rod('solid',0x6d8157,[px,py,pz],[px+c*.14-d*s*.19,py+.09,pz+s*.14+d*c*.19],.037,.008,6)
      }
      if(n===2){
        b.rod('solid',0x687e5a,B,[B[0]+c*.31-s*.23,h+.09,B[2]+s*.31+c*.23],.081,.031,6)
        b.rod('solid',0x687e5a,B,[B[0]+c*.31+s*.23,h+.09,B[2]+s*.31-c*.23],.081,.031,6)
      }
    }
  }
  const Z=x=>-2429.4-.273*(x-78.33)
  for(const [a,e] of [[72.14,76.47],[79.16,83.3]]){
    b.box('clay',0xb4876b,(a+e)*.5,.34,Z((a+e)*.5),e-a,.32,.56,-.267)
    for(let x=a+.21;x<e-.04;x+=n===2?.19:.36){
      b.rod('steel',0x464b43,[x,.51,Z(x)],[x,.95,Z(x)],.016,.016,6)
      b.rod('solid',0x72804f,[x,.49,Z(x)-.16],[x+.04,.73,Z(x)-.18],.112,.085,7)
      if(n===2)b.rod('solid',0xac5651,[x,.68,Z(x)-.20],[x,.79,Z(x)-.20],.068,.042,7)
    }
    for(const h of [.62,.94])
      b.rod('steel',0x535950,[a,h,Z(a)],[e,h,Z(e)],.022,.020,7)
  }
  for(let k=0;k<3;k++)
    b.box('clay',0xb4876b,76.96,.27+k*.112,Z(76.96)-.14-k*.30,1.52,.14,.33,-.267)
  const rampa=[[84.07,.213,Z(84.07)+1.60],[85.61,.218,Z(85.61)+1.59],[85.59,.073,Z(85.59)-.49],[84.02,.07,Z(84.02)-.54]]
  b.face('paving',rampa,0xa5a195,[0,0,0,2,1.2,2,1.2,0])
  for(const x of [84.08,85.63])
    b.box('cement',0xb2826c,x,.355,Z(x)-.14,.18,.30,2.31,-.267)
  for(const x of [70.84,79.52,83.55])
    b.rod('steel',0x494e48,[x,.21,Z(x)+1.23],[x,.77,Z(x)+1.23],.055,.052,8)
  b.rod('steel',0x747a70,[81.07,.21,Z(81.07)+1.54],[81.07,.82,Z(81.07)+1.54],.182,.180,11)
  b.rod('solid',0x666d63,[81.07,.82,Z(81.07)+1.54],[81.07,.879,Z(81.07)+1.54],.192,.189,11)
  const bancoX=87.91,bancoZ=-2407.86
  b.box('cement',0xb2ada2,bancoX,.58,bancoZ,1.61,.12,.43,-.267)
  for(const x of [87.36,88.46])b.box('cement',0xa29e94,x,.40,bancoZ,.20,.27,.33,-.267)
  const yucaX=81.90,yucaZ=-2407.33
  b.rod('solid',0x776c54,[yucaX,.18,yucaZ],[yucaX,1.18,yucaZ],.073,.044,8)
  for(let j=0;j<7;j++){
    const t=j*2.40,X=yucaX+.39*Math.cos(t),Z=yucaZ+.43*Math.sin(t)
    b.rod('solid',0x6d814d,[yucaX,1.17,yucaZ],[X,1.48,Z],.047,.012,7)
  }
  for(const x of [65.82,67.02,68.25,87.10,89.13]){
    const z=Z(x)+1.13
    b.rod('steel',0x454942,[x,.21,z],[x,.79,z],.060,.056,8)
  }
  const a=69.03,e=83.92
  b.face('paving',[[a,.267,Z(a)+1.37],[a,.267,Z(a)+1.62],[e,.267,Z(e)+1.62],[e,.267,Z(e)+1.37]],0xc0a56b,
    [0,0,0,.38,9,.38,9,0])
  for(const x of [63.63,91.37]){
    const z=Z(x)+.69
    b.box('cement',0xada99c,x,.42,z,.80,.44,.68,-.27)
    b.box('solid',0x67744a,x,.661,z,.66,.046,.55,-.27)
    for(let j=0;j<5;j++)
      b.rod('solid',0xa94542,[x+.12*(j-2),.69,z],[x+.12*(j-2),.94,z-.023],.048,.034,7)
  }
  const X=64.63,zC=Z(X)+.50
  b.rod('solid',0x7a6d54,[X,.20,zC],[X-.02,2.85,zC],.089,.045,8)
  for(const [u,v] of [[-.53,0],[.48,-.25],[.20,.48],[-.12,-.47]]){
    b.rod('solid',0x756951,[X,2.18,zC],[X+u,2.77,zC+v],.044,.030,7)
    b.rod('solid',0x718355,[X+u,2.72,zC+v],[X+u,3.19,zC+v],.282,.17,8)
  }

}

function frentesAvenidaP35Calle116(b,[id,,,ring],n,altura,T){
  const crema=id===1698208490,vidrio=id===1783122350,blanco=id===449877073
  const pisos=crema?3:blanco?6:7,paso=3.08,H=pisos*paso+.18
  const arcilla=0xaa745e,cemento=crema?0xcac4ac:0xd5d1c4
  const forma=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),centro=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(centro-altura(x,z))*Math.min(1,Math.max(0,y/3.08)),z]
  const bP={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+sentido+ring.length)%ring.length],f=frente(bP,A,B),l=f.largo
    if(l<.09)continue
    const m=crema||blanco||vidrio?'cement':'clay',tono=m==='cement'?cemento:arcilla
    f.plano(m,tono,0,l,-.27,H,0)
    if(l<2.48)continue
    const w=l/Math.max(1,Math.round(l/3.34))
    for(let k=0;k<pisos;k++){
      const y=.53+k*paso
      if(vidrio||blanco){
        f.plano('glass',vidrio?0x567484:0x59696c,.17,l-.17,y,y+2.04,.079)
        for(let s=.22;s<l-.17;s+=n===2?.94:1.88)
          f.plano('steel',0x7c8887,s,s+.046,y,y+2.04,.102)
        f.plano('cement',cemento,.08,l-.08,y+2.03,y+2.31,.129)
      }else{
        for(let s=.23;s<l-.32;s+=w){
          const e=Math.min(s+w-.46,l-.18)
          if(e<=s+.055)continue
          f.plano('glass',0x597371,s,e,y,y+1.82,.061)
          if(crema){
            for(let d=s+.052;d<e-.025;d+=n===2?.16:.32)
              f.plano('steel',0x4f5750,d,d+.027,y,y+1.82,.083)
          }else if(k>0&&A[0]-B[0]>3.1){
            const d=k>4?.49:.74
            f.perfil(arcilla,s-.08,e+.07,y-.26,y+.08,.021,d,'clay')
            f.plano('steel',0x575d56,s-.05,e+.05,y+.09,y+.50,d+.022)
          }
        }
        if(crema&&A[0]-B[0]>3.0){
          for(const x of [l*.17,l*.83])f.plano('clay',arcilla,x-.082,x+.082,y-.38,y+2.19,.091)
        }
      }
    }
    f.perfil(tono,.02,l-.02,H-.16,H+.08,.013,.11,m)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x979387)
  }
}

function terrazasBlancasPunto36Calle116(b,[,,,ring],n,altura,T){
  const blanco=0xeeeae0,vidrio=0x52666d,paso=2.91,alto=.41+6*paso
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const base=altura(26.03,-2428.39)
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  const centro=[ring.reduce((sum,[x])=>sum+x,0)/ring.length,ring.reduce((sum,[,z])=>sum+z,0)/ring.length]
  const retiro=k=>[0,0,0,.064,.145,.235,.235][k]
  const nivel=(i,k)=>ring[i].map((x,j)=>x+(centro[j]-x)*retiro(k))
  const cara=(m,c,v)=>b.face(m,v,c)
  for(let i=0;i<ring.length;i++){
    const j=(i+giro+ring.length)%ring.length
    for(let k=0;k<6;k++){
      const [x,z]=nivel(i,k),[X,Z]=nivel(j,k),l=Math.hypot(X-x,Z-z)
      if(l<.075)continue
      const y=k*paso+.41,h=y+paso,frente=X-x<-4.0
      const p=(s,y,d=0)=>P(x+(s*(X-x)+d*(Z-z))/l,y,z+(s*(Z-z)-d*(X-x))/l)
      const f=(m,c,a,e,Y,H,d=0)=>cara(m,c,[p(a,Y,d),p(a,H,d),p(e,H,d),p(e,Y,d)])
      f('solid',blanco,0,l,k?y:-.28,h)
      if(l>2.3){
        f('solid',0x505957,.077,l-.076,y+.11,y+2.10,.043)
        f('glass',vidrio,.102,l-.098,y+.20,y+2.06,.071)
        for(let s=.24;s<l-.18;s+=n===2?.94:1.88)
          f('steel',0x66736e,s-.020,s+.020,y+.22,y+2.04,.090)
        f('solid',blanco,.025,l-.023,y+2.07,h,.155)
        if(frente&&k>=3){
          f('glass',0x92a2a0,.14,l-.14,h-.045,h+.58,.093)
          f('steel',0x77837e,.13,l-.13,h+.56,h+.61,.108)
          for(let q=.43;q<l-.23;q+=n===2?1.37:2.74)
            f('steel',0x7d8880,q-.022,q+.022,h+.035,h+.574,.111)
        }
      }
      if(retiro(k)!==retiro(k+1)){
        const [a,b0]=nivel(i,k+1),[e,d]=nivel(j,k+1)
        cara('cement',0xc3c1b6,[P(X,h,Z),P(x,h,z),P(a,h,b0),P(e,h,d)])
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>{const [x,z]=nivel(i,5);return P(x,alto,z)}),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    cara('cement',0xadaca0,v)
  }
  b.box('cement',blanco,...P(24.52,alto+2.54,-2433.13),8.20,5.08,6.12,-.080)
  b.box('glass',vidrio,...P(24.28,alto+2.42,-2430.055),7.59,3.43,.054,-.080)
  b.box('cement',blanco,...P(24.52,alto+5.13,-2433.13),8.36,.101,6.29,-.080)
  for(const x of [22.13,24.29,26.48])
    b.rod('steel',0x7b8680,P(x,alto+.72,-2430.00),P(x,alto+4.17,-2430.028),.026,.026,7)
  const a=[23.50,-2410.65],e=[31.94,-2414.57],L=Math.hypot(e[0]-a[0],e[1]-a[1])
  const p=(s,y,d=0)=>P(a[0]+(e[0]-a[0])*s/L-(e[1]-a[1])*d/L,y,a[1]+(e[1]-a[1])*s/L+(e[0]-a[0])*d/L)
  for(let s=0;s<L-.08;s+=n===2?.39:.68){
    const t=Math.min(L,s+(n===2?.39:.68))
    cara('glass',0x8c9b9b,[p(s,3.23),p(s,3.27,1.28),p(t,3.27,1.28),p(t,3.23)])
    b.rod('steel',0x6c7876,p(s,3.23),p(s,3.27,1.28),.031,.031,7)
  }
  for(const s of [.52,L-.52])b.rod('steel',0x626b65,p(s,.25,1.16),p(s,3.24,1.16),.041,.039,8)
}

function jardinesYMedianaPunto36Calle116(b,n){
  const p=(x,y,d=0)=>[x,y,-2410.54-.393*(x-23.81)+d]
  for(let j=0;j<4;j++)b.box('clay',0xb9846a,...p(28.18,.29+j*.133,2.04-j*.30),3.18,.155,.38,-.375)
  for(const x of [26.58,29.76]){
    b.rod('steel',0x535e59,p(x,.24,2.18),p(x,1.11,2.18),.028,.028,7)
    b.rod('steel',0x535e59,p(x,.74,.86),p(x,1.61,.86),.028,.028,7)
    b.rod('steel',0x535e59,p(x,1.11,2.18),p(x,1.61,.86),.027,.027,7)
  }
  for(const x of [24.43,33.21]){
    b.rod('steel',0x637169,p(x,.21,1.77),p(x,1.05,1.77),.038,.035,8)
    b.rod('solid',0xe4e3d8,p(x,1.02,1.77),p(x,1.32,1.77),.165,.131,12)
    for(const a of [-.61,-.22,.18,.61]){
      b.rod('solid',0x778653,p(x+a,.20,1.10),p(x+a+.03,.56,1.13),.141,.103,8)
      b.rod('solid',0xbda75a,p(x+a+.02,.46,1.13),p(x+a+.05,.63,1.17),.059,.036,7)
    }
  }
  for(const [x,z] of [[46.61,-2395.87],[53.64,-2398.09]]){
    b.rod('cement',0x9b9e95,[x,.16,z],[x,.191,z],.281,.278,14)
    b.rod('solid',0x70776b,[x,.191,z],[x,.202,z],.238,.232,14)
  }
  const x=43.67,z=-2397.49
  b.rod('solid',0x807558,[x,.16,z],[x+.13,3.62,z+.07],.095,.053,8)
  for(let i=0;i<(n===2?8:5);i++){
    const a=i*2.39996,u=Math.cos(a),v=Math.sin(a),c=[x+.63*u,3.94,z+.62*v]
    b.rod('solid',0x718353,[x+.13,3.54,z+.07],c,.088,.063,7)
    b.rod('solid',0x6b8050,c,[x+1.31*u,3.44,z+1.27*v],.073,.014,7)
  }
  const a=32.14,e=34.43
  const rampa=[p(a,.234,2.33),p(a,-.19,-1.78),p(e,-.19,-1.78),p(e,.234,2.33)]
  b.face('paving',[...rampa].reverse(),0xa2a298,[0,0,0,3,1.4,3,1.4,0])
  for(const x of [a,e])
    b.box('clay',0xb9846a,...p(x,.38,.32),.19,.38,4.27,-.363)
  for(const x of [22.72,42.02]){
    const zC=x<30?-2407.84:-2414.59,h=x<30?2.95:4.46
    b.rod('solid',0x796e5a,[x,.21,zC],[x+.053,h,zC-.052],.09,.056,8)
    const r=x<30?.86:1.07
    for(let i=0;i<10;i++){
      const t=i*2.39996, X=x+r*Math.cos(t),Z=zC+r*Math.sin(t)
      b.rod('solid',0x657b57,[x,h-.28,zC],[X,h+(i%4)*.13,Z],.25,.14,8)
    }
  }
  const xC=57.24,eC=60.47
  const f=x=>-2388.84-.262*(x-58.9)
  for(let y=-3.04;y<3.0;y+=.91){
    b.face('paint',[[xC,.211,f(xC)+y],[xC,.211,f(xC)+y+.42],[eC,.211,f(eC)+y+.42],[eC,.211,f(eC)+y]],0xd4d0c2)
  }
  const S=55.89,Z=-2383.22
  b.rod('steel',0x7a8077,[S,.21,Z],[S,2.39,Z],.031,.028,8)
  b.rod('solid',0xd5d4c8,[S,2.21,Z-.021],[S,2.21,Z+.024],.174,.174,18)
  const ax=67.18,az=-2397.7
  b.rod('solid',0x6e6752,[ax,.21,az],[ax+.07,10.43,az],.14,.038,9)
  for(const [k,h] of [4.22,5.65,6.94,8.16,9.26].entries()){
    for(let j=0;j<6;j++){
      const ang=(j+k*.27)*Math.PI/3,r=1.83-k*.23
      const p=[ax+.07+r*Math.cos(ang),h-.12,az+r*Math.sin(ang)]
      b.rod('solid',0x617552,[ax+.07,h,az],p,.13,.04,8)
    }
  }

}

function anexoBlancoP36Calle116(b,[,,,ring],n,altura,T){
  const forma=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(forma))
  const H=9.53,blanco=0xe7e5dc,base=altura(47.8,-2429.3)
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3)),z]
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+sentido+ring.length)%ring.length]
    const f=frente({face(m,v,c,uv){b.face(m,v.map(P),c,uv)}},A,B),l=f.largo
    if(l<.075)continue
    f.plano('cement',blanco,0,l,-.27,H,0)
    if(l<2.95)continue
    const calle=A[0]-B[0]>3.1&&Math.min(A[1],B[1])>-2431.8
    const N=Math.max(1,Math.round(l/3.03)),w=l/N
    for(let k=0;k<3;k++){
      const y=.68+k*3.1
      for(let j=0;j<N;j++){
        const a=j*w+.24,e=(j+1)*w-.26
        f.plano('steel',0x4f5856,a-.063,e+.063,y-.09,y+1.86,.048)
        f.plano('glass',0x657474,a,e,y,y+1.76,.074)
        if(n===2)f.plano('steel',0x7d8680,(a+e)*.5-.026,(a+e)*.5+.026,y,y+1.76,.096)
      }
    }
    if(calle){
      f.perfil(0x424d49,l*.25,l*.68,2.64,2.79,.034,.77,'steel')
      f.plano('steel',0x363e3d,l*.31,l*.60,.17,2.61,.099)
      f.plano('glass',0x586a67,l*.35,l*.56,.26,2.47,.124)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa6a59a)
  }
}

function remateBlancoOpuestoP36Calle116(b,altura){
  const x=36.00,z=-2357.00,h=19.27
  b.box('cement',0xc3c4ba,x,h+.20,z,5.41,.39,4.36,.021)
  b.box('glass',0x798d91,x,h+.82,z,5.20,1.07,4.11,.021)
  b.box('steel',0xb2b7ae,x,h+1.40,z,5.34,.093,4.24,.021)
  for(const a of [-2.12,-.93,.35,1.65]){
    const X=x+a,p=(y)=>[X,y+altura(x,z)-altura(X,z-2.05),z-2.05]
    b.rod('steel',0x8d9994,p(h+.3),p(h+1.39),.032,.031,7)
  }
}

function rótulosCrucePepeSierra(T,mats,clave){
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=1024;c.height=272
  const g=c.getContext('2d')
  g.textAlign='center';g.textBaseline='middle'
  if(clave==='CoronaStarcoP38Calle116'){
    g.fillStyle='#b52b35';g.font='800 242px Arial, sans-serif'
    g.fillText('STARCO',686,136,465)
    g.font='italic 98px Georgia, serif'
    g.fillText('centro comercial',203,164,345)
  }else if(clave==='ColombiaFarmaP38Calle116'){
    g.fillStyle='#ffe45a';g.fillRect(0,0,1024,272)
    g.fillStyle='#164928';g.fillRect(0,224,1024,48)
    g.font='900 140px Arial, sans-serif';g.fillText('COLOMBIA FARMA',512,133,984)
  }else if(clave==='SantafeBoutiquePepeSierra'){
    g.fillStyle='#263e76'
    g.font='italic 700 155px Georgia, serif';g.fillText('Santafé',596,94,793)
    g.font='italic 600 86px Georgia, serif';g.fillText('Boutique Hotel',598,213,770)
    g.fillStyle='#e3dfc7';g.beginPath();g.arc(123,134,98,0,Math.PI*2);g.fill()
    g.strokeStyle='#53658b';g.lineWidth=8;g.beginPath();g.arc(123,134,76,0,Math.PI*2);g.stroke()
    g.beginPath();g.moveTo(123,82);g.lineTo(123,135);g.lineTo(155,145);g.stroke()
  }else if(clave==='LaTaqueriaPepeSierra'){
    g.fillStyle='#834b3d';g.fillRect(0,0,1024,272)
    g.fillStyle='#f5ebd8';g.font='700 149px Georgia, serif'
    g.fillText('LA TAQUERÍA',512,138,961)
  }else if(clave==='ActionBlackPepeSierra'){
    c.width=512;c.height=768
    g.textAlign='center';g.textBaseline='middle'
    const fondo=g.createLinearGradient(0,0,512,768)
    fondo.addColorStop(0,'#111212');fondo.addColorStop(.60,'#252525');fondo.addColorStop(1,'#151718')
    g.fillStyle=fondo;g.fillRect(0,0,512,768)
    g.fillStyle='#eaeae7';g.font='900 98px Arial, sans-serif'
    g.fillText('ACTION',256,626,449)
  }else if(clave==='TotemCarullaPepeSierra'){
    c.height=640
    g.textAlign='center';g.textBaseline='middle'
    g.fillStyle='#608b42'
    g.beginPath();g.ellipse(512,215,447,177,0,0,Math.PI*2);g.fill()
    // Silueta cursiva del kit de prensa de Grupo Éxito, adaptada al óvalo del tótem.
    g.save()
    g.translate(68,22);g.scale(2.31,1.85)
    g.strokeStyle='#fffbed';g.lineWidth=6;g.lineCap='round';g.lineJoin='round'
    g.beginPath()
    g.moveTo(88,96);g.bezierCurveTo(110,70,73,52,55,85)
    g.bezierCurveTo(30,131,72,157,99,123)
    g.bezierCurveTo(105,96,119,95,125,108)
    g.bezierCurveTo(126,128,103,138,100,122)
    g.moveTo(129,99);g.bezierCurveTo(115,130,142,140,147,108)
    g.lineTo(146,96);g.bezierCurveTo(146,111,163,104,167,103)
    g.bezierCurveTo(161,126,177,140,190,122)
    g.quadraticCurveTo(193,116,193,103);g.quadraticCurveTo(193,140,208,127)
    g.bezierCurveTo(213,124,211,106,208,100);g.bezierCurveTo(203,124,219,135,233,120)
    g.bezierCurveTo(248,103,255,66,245,62);g.bezierCurveTo(233,60,222,125,244,140)
    g.bezierCurveTo(273,162,296,113,292,78);g.bezierCurveTo(288,40,270,63,275,109)
    g.bezierCurveTo(278,143,307,128,310,110)
    g.bezierCurveTo(319,89,337,101,333,118);g.bezierCurveTo(329,134,305,133,310,113)
    g.moveTo(335,100);g.bezierCurveTo(325,124,340,136,351,122)
    g.stroke();g.restore()
    g.fillStyle='#f2f1e8';g.font='500 126px Arial, sans-serif'
    g.fillText('FreshMarket',512,472,943)
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.46})
  return clave
}

function avisoPepeSierra(b,f,m,a,e,y,h,d){
  if(m)b.face(m,[f.p(a,y,d),f.p(a,h,d),f.p(e,h,d),f.p(e,y,d)],0xffffff,[1,0,1,1,0,1,0,0])
}

function supermercadoPepeSierra(b,[,,,ring],n,altura,T,mats){
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma)),H=7.39
  const base=altura(-60.5,-2310)
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3)),z]
  const bP={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length],f=frente(bP,A,B),l=f.largo
    if(l<.06)continue
    f.plano('solid',0x3f4945,0,l,-.27,H,0)
    f.plano('solid',0x557140,0,l,5.88,6.36,.062)
    f.plano('solid',0x53773b,0,l,3.23,3.76,.085)
    f.plano('steel',0x51463e,0,l,H-.26,H+.026,.077)
    for(let a=1.2;a<l-.06;a+=1.18)
      f.plano('steel',0x51443e,a,a+.017,3.14,5.86,.024)
    const frenteCarrera=A[0]>-32&&B[0]>-34&&l>11
    const frenteCalle=A[1]<-2329&&B[1]<-2331&&l>15
    if(frenteCarrera||frenteCalle){
      f.plano('steel',0x363f39,.29,l-.28,.29,3.34,.047)
      f.plano('glass',0x435b54,.42,l-.43,.42,3.19,.069)
      for(let a=1.24;a<l-.24;a+=n===2?1.07:1.65)
        f.plano('steel',0x5b645b,a,a+.045,.42,3.23,.087)
      f.plano('glass',0x5d786e,.28,l-.27,3.99,5.87,.089)
      f.plano('solid',0x628347,.12,l-.11,5.84,6.39,.109)
      for(let a=.83;a<l-.21;a+=n===2?1.09:1.79)
        f.plano('steel',0x596763,a,a+.056,4.02,5.84,.114)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x828079)
  }
}

function tótemEIslaPepeSierra(b,n,T,mats){
  const x=-51.92,z=-2340.12
  const f=frente(b,[x-1.84,z-.36],[x+1.84,z+.36])
  b.box('cement',0x8d8e82,x,.31,z+.20,3.87,.44,.82,-.19)
  f.perfil(0x4e4038,0,f.largo,.53,8.43,-.61,.88)
  for(let y=.84;y<8.3;y+=.48)f.plano('solid',0x66574d,.045,f.largo-.048,y,y+.025,.283)
  const mat=rótulosCrucePepeSierra(T,mats,'TotemCarullaPepeSierra')
  // La cara norte se lee desde la esquina y desde las dos aproximaciones.
  if(mat)b.face(mat,[f.p(.12,4.19,.306),f.p(.12,7.83,.306),f.p(f.largo-.12,7.83,.306),
    f.p(f.largo-.12,4.19,.306)],0xffffff,[1,0,1,1,0,1,0,0])
  const hx=-43.19,hz=-2339.05
  const P=(x,y,z)=>[x,y,z]
  b.rod('solid',0x9b3d37,P(hx,.20,hz),P(hx,.84,hz),.124,.116,12)
  b.rod('solid',0xb15044,P(hx,.84,hz),P(hx,.99,hz),.149,.069,12)
  for(const dx of [-.22,.22])
    b.rod('solid',0xa9443c,P(hx,.57,hz),P(hx+dx,.57,hz),.077,.074,9)
  for(const [x,z] of [[-46.0,-2339.03],[-44.63,-2339.15],[-42.12,-2339.52]]){
    b.rod('steel',0x606962,P(x,.18,z),P(x,.80,z),.063,.057,n===2?10:8)
  }
}

function coronaStarcoPepeSierra(b,ring,P,H,T,mats){
  const m=rótulosCrucePepeSierra(T,mats,'CoronaStarcoP38Calle116')
  if(!m)return
  const arco=ring.slice(8,13)
  const longitudes=arco.slice(1).map(([x,z],i)=>Math.hypot(x-arco[i][0],z-arco[i][1]))
  const total=longitudes.reduce((a,b)=>a+b,0)
  let avance=0
  for(let i=0;i<longitudes.length;i++){
    const f=frente(b,arco[i],arco[i+1]),l=longitudes[i]
    const a=1-avance/total,e=1-(avance+l)/total,Y=H-1.03,J=H+.12
    b.face(m,[f.p(0,Y,.263),f.p(0,J,.263),f.p(l,J,.263),f.p(l,Y,.263)].map(P),0xffffff,
      [a,0,a,1,e,1,e,0])
    avance+=l
  }
}

function construccionesOccidentePepeSierra(b,[id,,,ring],n,altura,T,mats){
  const torre=id===540889474,pantallas=id===251983489||id===424566849
  const action=id===768141802,comercial=id===387478192,vivienda=comercial||id===1248893948||id===1567398467
  const paso=3.12,pisos=torre?8:comercial?4:id===1248893948?2:3,H=torre||vivienda?pisos*paso+.16:action?8.34:pantallas?6.49:4.58
  const color=torre?0xb77c60:comercial?0xcac2b1:id===1248893948?0xc7bba5:vivienda?0xb98669:pantallas?0xe7e7e2:action?0xc5bba9:0x999d98
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.02)),z]
  const bP={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length],f=frente(bP,A,B),l=f.largo
    if(l<.09)continue
    f.plano(torre||vivienda?'solid':pantallas?'cement':action?'solid':'steel',color,0,l,-.20,H,0)
    if(l<2.60)continue
    if(action){
      if(A[0]-B[0]>8&&A[1]>-2390&&B[1]>-2390){
        f.perfil(0x252726,.075,l*.54,.16,H-.49,.057,.39,'solid')
        f.plano('glass',0x3b4b49,.19,l*.49,.32,2.51,.427)
        const m=rótulosCrucePepeSierra(T,mats,'ActionBlackPepeSierra')
        avisoPepeSierra(bP,f,m,l*.10,l*.50,2.75,7.43,.445)
        f.plano('steel',0x787c74,l*.68,l*.89,4.00,5.42,.089)
        f.plano('glass',0x465657,l*.69,l*.88,4.09,5.30,.124)
        f.perfil(0x333735,.045,l-.047,H-.31,H+.067,.04,.341,'steel')
        f.plano('glass',0x5e7473,.193,l*.48,3.38,5.61,.428)
        for(let y=.46;y<H-.54;y+=.47)
          f.plano('steel',0x424746,.066,l*.102,y,y+.017,.451)
        for(const u of [l*.11,l*.49]){
          b.rod('steel',0x575f5b,P(f.p(u,H-.34,.34)),P(f.p(u,H+1.06,1.47)),.053,.050,8)
          b.rod('steel',0x575f5b,P(f.p(u,H-.32,1.47)),P(f.p(u,H+1.06,1.47)),.048,.043,8)
        }
        for(let u=l*.12;u<l*.49;u+=n===2?.29:.51)
          b.rod('steel',0x535b58,P(f.p(u,H+.38,.12)),P(f.p(u,H+1.06,1.47)),.029,.026,7)
        f.plano('solid',0xe4e0d4,l*.19,l*.31,1.31,1.89,.448)
        f.plano('solid',0xb65456,l*.19,l*.31,1.71,1.89,.459)
      }
    }else if(pantallas){
      if(A[0]-B[0]>7.0){
        f.plano('solid',0x343b39,.18,l*.83,.16,H-.55,.089)
        for(let y=.25;y<H-.62;y+=n===2?.133:.239)
          f.perfil(0x4b514e,.22,l*.80,y,y+.062,.094,.179,'steel')
        f.perfil(0x8e948d,.08,l*.84,H-.54,H-.36,.054,.18,'steel')
        if(id===424566849&&l>15){
          f.plano('glass',0x4d625c,l*.63,l*.97,.28,2.62,.197)
          const m=rótulosCrucePepeSierra(T,mats,'LaTaqueriaPepeSierra')
          avisoPepeSierra(bP,f,m,l*.66,l*.97,2.65,3.29,.218)
          for(const u of [l*.64,l*.97])b.rod('steel',0xe1ded0,P(f.p(u,.22,.94)),P(f.p(u,2.53,.94)),.042,.041,8)
          for(let u=l*.64;u<=l*.978;u+=.44)
            b.rod('steel',0xe5e1d4,P(f.p(u,2.59,.18)),P(f.p(u,2.59,1.09)),.033,.033,8)
          b.rod('steel',0xe5e1d4,P(f.p(l*.62,2.58,.96)),P(f.p(l*.985,2.58,.96)),.053,.053,8)
          f.perfil(0xa7a195,l*.645,l*.93,.17,.51,.97,1.23,'cement')
          for(const a of [l*.675,l*.78,l*.88])
            b.rod('solid',0x688250,P(f.p(a,.52,1.12)),P(f.p(a+.025,.87,1.14)),.169,.121,8)
        }
      }
    }else if(vivienda){
      const N=Math.max(1,Math.round(l/2.83)),w=l/N
      for(let k=0;k<pisos;k++){
        const y=k*paso+.65
        if(comercial){
          f.plano('solid',0x455251,.12,l-.12,y-.12,y+1.91,.054)
          for(let a=.37;a<l-.23;a+=n===2?.87:1.58)
            f.plano('steel',0x70756e,a,a+.037,y-.11,y+1.89,.085)
          if(k===0&&B[0]-A[0]>6)f.perfil(0xbab3a4,.045,l-.046,2.77,3.05,.028,.65,'cement')
          continue
        }
        for(let j=0;j<N;j++){
          const a=(j+.20)*w,e=(j+.80)*w
          f.plano('steel',0x626760,a,e,y,y+1.40,.039)
          f.plano('glass',0x617270,a+.077,e-.077,y+.052,y+1.34,.061)
        }
      }
      f.perfil(color,.024,l-.024,H-.31,H+.025,.018,.181,'solid')
    }else if(torre){
      for(let y=.13;y<H;y+=n===2?.225:.45)f.plano('solid',0xbc9f8f,.018,l-.018,y,y+.017,.013)
      const calle=A[0]-B[0]>3.0||A[1]-B[1]>12
      const ancho=calle?Math.max(2,Math.round(l/3.26)):Math.max(1,Math.round(l/4.02)),w=l/ancho
      for(let j=0;j<ancho;j++){
        const a=j*w+w*.19,e=(j+1)*w-w*.20
        if(!calle&&j%2===1)continue
        for(let k=0;k<pisos;k++){
          const y=k*paso+.55
          f.plano('steel',0x61635b,a,e,y,y+1.66,.059)
          f.plano('glass',0x566967,a+.068,e-.068,y+.075,y+1.57,.081)
        }
      }
      f.perfil(color,.03,l-.03,H-.27,H+.018,.018,.16,'solid')
      if(A[0]<-114&&A[0]>-116&&B[0]<-122&&B[0]>-124&&A[1]>-2385){
        const hotel=rótulosCrucePepeSierra(T,mats,'SantafeBoutiquePepeSierra')
        f.plano('solid',0xe2d5bb,l*.078,l*.59,H-2.77,H-1.63,.116)
        avisoPepeSierra(bP,f,hotel,l*.10,l*.568,H-2.72,H-1.68,.143)

        f.perfil(0xe3d7bd,l*.63,l*.978,.29,H+2.40,.116,.58,'solid')
        f.perfil(0xe7ddc7,l*.60,l*.99,H+2.36,H+2.59,.104,.72,'solid')
        const aF=l*.607,eF=l*.984,dF=.749
        const frente=[f.p(aF,H+2.57,dF),f.p((aF+eF)*.50,H+3.10,dF),f.p(eF,H+2.57,dF)]
        bP.face('solid',frente,0xe4d8c0)
        for(const u of [l*.656,l*.950])
          f.perfil(0xe9ddc3,u-.027,u+.027,2.84,H+2.35,.587,.665,'solid')
        const a=l*.662,e=l*.949
        for(let k=1;k<pisos;k++){
          const y=k*paso+.54
          f.plano('steel',0x777d72,a,e,y-.06,y+1.86,.617)
          f.plano('glass',0x526865,a+.104,e-.103,y+.044,y+1.73,.646)
          f.perfil(0xd6ceb8,a-.099,e+.087,y-.23,y-.039,.63,1.03,'solid')
          for(const u of [a+.10,e-.10]){
            b.rod('solid',0x7b654d,P(f.p(u,y-.035,.91)),P(f.p(u,y+.15,.91)),.078,.091,8)
            b.rod('solid',0x788b58,P(f.p(u,y+.13,.91)),P(f.p(u+.018,y+.37,.90)),.076,.051,8)
          }
          f.plano('steel',0x4f6750,a-.08,e+.074,y+.62,y+.68,1.069)
          for(let u=a;u<e;u+=n===2?.124:.217)
            f.plano('steel',0x50805f,u,u+.026,y-.03,y+.65,1.068)
        }
        const C=l*.81,Y=H+1.26,r=.71
        for(let j=0;j<32;j++){
          const a=j*Math.PI/16,e=(j+1)*Math.PI/16
          const q=(a,r,d)=>f.p(C+Math.cos(a)*r,Y+Math.sin(a)*r,d)
          bP.face('solid',[f.p(C,Y,.607),q(a,r,.607),q(e,r,.607)].reverse(),0x72715e)
          bP.face('solid',[f.p(C,Y,.624),q(a,r*.83,.624),q(e,r*.83,.624)].reverse(),0xf0ebd8)
        }
        f.barra(0x302c23,C,Y,C-.21,Y+.31,.667,.054)
        f.barra(0x302c23,C,Y,C+.33,Y+.059,.667,.039)
        f.plano('glass',0x465c5a,l*.14,l*.86,.29,2.46,.683)
        for(let a=l*.10,i=0;a<l*.87;i++){
          const e=Math.min(l*.87,a+.25)
          const p=(u,y,d)=>P(f.p(u,y,d))
          b.face('solid',[p(e,2.97,.49),p(e,2.58,1.19),p(a,2.58,1.19),p(a,2.97,.49)],
            i%2?0xdce0cf:0x62795f)
          a=e
        }
        f.perfil(0x4f6750,l*.10,l*.87,2.48,2.57,.54,1.20,'solid')
        const med=l*.793
        for(let i=0;i<24;i++){
          const p=t=>f.p(med+.41*Math.cos(t),3.62+.245*Math.sin(t),.747)
          bP.face('solid',[f.p(med,3.62,.747),p((i+1)*Math.PI/12),p(i*Math.PI/12)],0x496d4d)
        }
        for(const u of [l*.684,l*.898])
          f.plano('solid',0x74756a,u-.10,u+.10,3.11,3.36,.660)
        for(const u of [l*.12,l*.56]){
          b.rod('steel',0x3d4942,P(f.p(u,.19,1.40)),P(f.p(u,2.18,1.40)),.036,.034,8)
          b.rod('solid',0xe8e1c9,P(f.p(u,2.14,1.40)),P(f.p(u,2.34,1.40)),.127,.114,10)
        }
      }
    }else{
      f.plano('cement',0x93968f,.026,l-.026,.21,.81,.094)
      f.perfil(0xbd7851,.026,l-.026,H-.48,H-.15,.014,.164,'solid')
      if(A[1]-B[1]<1.4&&B[0]-A[0]>4)
        f.plano('steel',0x656d69,l*.27,l*.78,.46,3.49,.107)
      for(let a=.32;a<l-.15;a+=n===2?.41:.83)
        f.plano('steel',0x858c85,a,a+.037,.83,H-.49,.113)
      if(A[0]-B[0]>15&&Math.min(A[1],B[1])>-2400){
        const a=l*.37,e=l*.68
        f.plano('steel',0x5a635f,a,e,.25,3.76,.159)
        for(let y=.34;y<3.73;y+=n===2?.127:.235)
          f.plano('steel',0x79817a,a+.03,e-.03,y,y+.033,.187)
        f.plano('steel',0x686f6b,l*.78,l*.83,.26,2.37,.174)
        f.plano('solid',0xa35250,l*.14,l*.23,2.38,2.70,.177)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face(torre?'cement':'steel',v,torre?0xa59e8f:0x8e938c)
  }
  if(action)b.box('steel',0x303432,...P([-144.24,H+.57,-2391.43]),9.32,1.09,11.84,-.035)
  if(torre){
    b.box('solid',color,...P([-122.67,H+1.48,-2402.65]),10.03,2.94,18.6,-.035)
    b.box('cement',0xa39e91,...P([-122.67,H+3.01,-2402.65]),10.21,.12,18.73,-.035)
    for(const [x,z] of [[-129.54,-2408.3],[-118.44,-2412.61]]){
      b.box('solid',color,...P([x,H+.81,z]),1.08,1.56,1.10,-.035)
      b.box('cement',0xa39e91,...P([x,H+1.63,z]),1.18,.13,1.19,-.035)
    }
  }
}

function edificiosQuinceP37Calle116(b,predio,n,altura,T,mats){
  const [id,,,ring]=predio
  if([540889474,424566849,251983489,387478192,1379974013,768141802,1248893948,1567398467].includes(id)){
    construccionesOccidentePepeSierra(b,predio,n,altura,T,mats)
    return
  }
  const starco=id===1867500465,ladrillo=id===1904181683,oficina=id===1924960144,rojo=0xac755b
  const pisos=5,paso=3.12,H=pisos*paso+.27
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.02)),z]
  const bP={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length]
    const f=frente(bP,A,B),l=f.largo
    if(l<.095)continue
    f.plano(ladrillo?'clay':'cement',ladrillo?rojo:starco?0x465d68:oficina?0xf5f4ef:0xefeee8,0,l,-.29,H,0)
    if(l<.38)continue
    for(let k=0;k<pisos;k++){
      const y=.48+k*paso
      if(ladrillo){
        const N=Math.max(1,Math.round(l/3.12)),w=l/N
        for(let j=0;j<N;j++){
          const a=j*w+.22,e=(j+1)*w-.22
          if(e-a<.28)continue
          f.plano('steel',0x444742,a-.048,e+.048,y-.045,y+1.72,.061)
          f.plano('glass',0x536768,a,e,y+.035,y+1.65,.079)
          const centro=(a+e)*.50
          f.plano('steel',0x484f4c,centro-.020,centro+.020,y,y+1.68,.091)
          f.perfil(rojo,a-.065,e+.065,y-.20,y-.060,.025,.176,'clay')
        }
      }else{
        const alto=starco?(k===0?2.04:2.50):1.83
        f.plano('glass',starco?(k===0?0x384a4f:0x456577):0x5b6d71,.056,l-.056,y,y+alto,.048)
        for(let j=.085;j<l-.078;j+=n===2?.99:1.82)
          f.plano('steel',starco?0x465254:0x5e6563,j,j+.036,y,y+alto,.073)
        if(oficina&&l>1.8){
          const vuelo=[.24,.74,.74,.51,.32][k]
          f.perfil(0xf5f4ef,.027,l-.027,y-.42,y+.07,.021,vuelo,'cement')
          if(k>=2)f.plano('steel',0x657479,.036,l-.036,y+.081,y+.132,vuelo+.013)
        }else if(!starco&&l>5&&A[0]-B[0]>4)
          f.perfil(0xefeee8,.075,l-.075,y-.37,y+.045,.022,k>3?.47:.76,'cement')
      }
    }
    f.plano(ladrillo?'clay':'cement',ladrillo?rojo:starco?0xd6d8d4:0xefeee8,.026,l-.026,H-.91,H+.081,.084)
    if(starco){
      for(const k of [1,2,3,4]){
        const y=k*paso
        f.perfil(0xf6f5f0,0,l,y-.23,y+.27,.031,.183,'cement')
      }
      f.perfil(0xf7f7f2,0,l,H-1.04,H+.18,.026,.23,'cement')
      if(A[0]-B[0]>5.1&&A[1]>-2410)
        f.plano('solid',0x363b3b,.08,l-.08,2.48,3.04,.081)
    }
    if(starco&&A[0]<-19&&A[0]>-20&&B[0]<-23&&B[0]>-24){
      const farma=rótulosCrucePepeSierra(T,mats,'ColombiaFarmaP38Calle116')
      avisoPepeSierra(bP,f,farma,l*.035,l*.965,2.38,3.27,.179)
    }
    if(ladrillo&&A[0]-B[0]>7){
      f.plano('solid',0x474541,l*.57,l*.78,1.48,1.83,.123)
      f.perfil(rojo,.22,l*.33,.12,.53,.04,.63,'clay')
      f.plano('solid',0x73845a,.28,l*.32,.54,.58,.615)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x969b91)
  }
  if(starco)coronaStarcoPepeSierra(b,ring,P,H,T,mats)
  if(!ladrillo&&!starco){
    const x=id===1924960144?14.50:37.52,z=id===1924960144?-2347.34:-2353.37
    b.box('cement',0xecece5,...P([x,H+.65,z]),3.9,1.30,2.74,-.24)
    b.box('solid',0xc9c9c0,...P([x+.34,H+1.39,z+.42]),.47,.47,.47)
    if(oficina)for(const a of [-1.34,1.54]){
      b.rod('steel',0x737d78,P([x+a,H+1.25,z]),P([x+a,H+3.11,z]),.045,.031,8)
      b.rod('steel',0x737d78,P([x+a-.42,H+2.89,z]),P([x+a+.43,H+2.89,z]),.021,.020,7)
    }
  }
}

function bordeQuinceP37Calle116(b,n){
  const Z=x=>-2399.92-.335*(x-13.4)
  const p=(x,y,d)=>[x,y,Z(x)+d]
  for(const [a,e] of [[-2.76,8.03],[8.30,20.48],[20.74,30.79]]){
    b.face('grass',[p(a,.232,-.70),p(a,.232,.022),p(e,.232,.022),p(e,.232,-.70)],0x718353)
    for(const [d,c] of [[-1.16,0xb89c67],[-1.94,0xab8580]])
      b.face('paving',[p(a,.262,d),p(a,.262,d+.22),p(e,.262,d+.22),p(e,.262,d)],c,
        [a*.44,0,a*.44,.22,e*.44,.22,e*.44,0])
  }
  for(const x of [4.98,10.73,17.18,24.01,29.11]){
    const d=-.37
    for(const [dx,dy] of [[-.19,2.21],[.10,3.08],[.37,2.62]]){
      const X=x+dx,Z0=Z(x)+d
      b.rod('solid',0x766b55,[x,.24,Z0],[X,dy,Z0-.056],.109,.037,8)
      for(let j=0;j<(n===2?8:5);j++){
        const a=j*2.39996,u=Math.cos(a),v=Math.sin(a)
        b.rod('solid',0x6e8952,[X,dy-.07,Z0],[X+u*.45,dy-.22+.28*(j%3),Z0+v*.46],.066,.012,6)
      }
    }
  }
  for(const x of [-17.46,-12.12]){
    const z=-2394.81-.285*(x+17.46)
    b.box('cement',0xb1aca1,x,.37,z,2.46,.36,.64,-.272)
    b.box('solid',0x67774a,x,.56,z,2.29,.056,.51,-.272)
    for(let j=-.93;j<=.96;j+=n===2?.26:.42)
      b.rod('solid',0x71864a,[x+j,.57,z-.278*j],[x+j,.82,z-.278*j],.141,.099,7)
  }
  b.rod('steel',0x949b98,[-20.41,.25,-2393.75],[-20.41,.99,-2393.75],.175,.187,13)
  for(const [x,z] of [[-16.02,-2394.64],[-7.94,-2397.24]]){
    b.rod('steel',0x343937,[x,.24,z],[x,3.35,z],.066,.039,8)
    for(const a of [-1,1]){
      b.rod('steel',0x343937,[x,3.08,z],[x+a*.47,3.36,z],.029,.021,7)
      b.box('glass',0xc6c3a9,x+a*.49,3.30,z,.17,.24,.17)
      b.rod('steel',0x343937,[x+a*.49,3.42,z],[x+a*.49,3.53,z],.122,.025,9)
    }
  }
  const z=-2408.56
  for(let k=0;k<4;k++)
    b.box('clay',0xac755b,11.40,.25+k*.127,z-k*.29,2.76,.145,.35,-.418)
  for(const x of [9.97,12.74]){
    const z0=z+.11
    b.rod('steel',0x626a61,[x,.26,z0],[x,.98,z0],.031,.028,7)
    b.rod('steel',0x626a61,[x,.62,z0-1.13],[x,1.33,z0-1.13],.031,.028,7)
    b.rod('steel',0x626a61,[x,.98,z0],[x,1.33,z0-1.13],.030,.027,7)
  }
  b.box('cement',0xd3d1c6,20.79,.43,Z(20.79)-1.27,.32,.47,.34,-.33)
  b.box('solid',0x6d6457,29.82,.97,-2362.13,3.18,1.64,.13,-.269)
  for(let x=28.44;x<31.24;x+=n===2?.15:.30)
    b.rod('steel',0x5e5650,[x,.22,-2362.13],[x,1.75,-2362.13],.024,.024,6)
  const x=20.45,Z0=-2382.74
  b.rod('steel',0x6e756a,[x,.21,Z0],[x,1.99,Z0],.029,.025,8)
  b.box('solid',0xc5a04d,x,1.75,Z0,.31,.38,.041,-.18)
}

function esquinaPepeSierraP39(b,n){
  const postes=[[-65.10,-2384.88],[-38.95,-2388.44]]
  for(const [x,z] of postes)b.rod('steel',0x777870,[x,.18,z],[x,7.14,z],.087,.052,8)
  for(const d of [-.24,.24])
    for(let k=0;k<8;k++){
      const p=u=>[-65.10+26.15*u,6.97-.78*Math.sin(Math.PI*u),-2384.88-3.56*u+d]
      b.rod('solid',0x474d49,p(k/8),p((k+1)/8),.012,.011,6)
    }
  const x=-65.92,z=-2327.86
  b.rod('solid',0x746752,[x,.25,z],[x,13.85,z],.17,.062,9)
  for(let h=4;h<13.6;h+=1.28){
    const r=1.72-(h-4)*.142
    for(let i=0;i<(n===2?7:5);i++){
      const o=i*Math.PI*2/(n===2?7:5)+h
      const U=[x+Math.cos(o)*r,h+.38,z+Math.sin(o)*r]
      b.rod('solid',0x64774f,[x,h,z],U,.12,.061,7)
      b.rod('solid',0x6e8057,U,[U[0]*.91+x*.09,U[1]+.36,U[2]*.91+z*.09],.086,.034,7)
    }
  }
  for(const [x,z,tono] of [[-40.6,-2394.32,0xad5152],[-43.32,-2393.97,0x54768b]]){
    b.rod('steel',0x727a73,[x,.21,z],[x,2.41,z],.034,.032,7)
    b.box('solid',0xa4a797,x,.71,z,1.31,.76,.80,.05)
    for(let j=0;j<10;j++){
      const p=t=>[x+1.02*Math.cos(t),2.05,z+1.02*Math.sin(t)]
      const v=[[x,2.50,z],p((j+1)*Math.PI/5),p(j*Math.PI/5)]
      b.face('solid',v,tono);b.face('solid',v.slice().reverse(),tono)
    }
  }
  const A=[-44.40,-2375.75],B=[-27.20,-2379.65],C=[-20.76,-2364.70],D=[-35.59,-2358.55]
  const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
  const tira=(a,fin)=>{
    const L=Math.hypot(fin[0]-a[0],fin[1]-a[1]),x=(fin[1]-a[1])*.071/L,z=(a[0]-fin[0])*.071/L
    b.face('solid',[[a[0]+x,.22,a[1]+z],[a[0]-x,.22,a[1]-z],[fin[0]-x,.22,fin[1]-z],[fin[0]+x,.22,fin[1]+z]],0xc5a34a)
  }
  for(const [a,b] of [[A,B],[B,C],[C,D],[D,A]])tira(a,b)
  for(const u of [.25,.50,.75]){tira(lerp(A,B,u),lerp(D,C,1-u));tira(lerp(A,D,u),lerp(B,C,1-u))}
}

function bordesOccidentePepeSierraP40(b){
  const p=(x,d)=>[x,.29,-2376.55-.088*(x+112)+d]
  for(const d of [-.72,.53]){
    const a=-117.20,e=-66.72
    b.face('paving',[p(a,d),p(a,d+.24),p(e,d+.24),p(e,d)],0xad7461,[0,0,0,.25,25,.25,25,0])
  }
  {
    for(const [x,z] of [[-121.54,-2380.82],[-116.94,-2381.78]]){
      b.box('cement',0xb0aa9c,x,.376,z,2.20,.37,.62,.21)
      for(const a of [-.78,-.39,0,.39,.78]){
        b.rod('solid',0x758751,[x+a,.57,z],[x+a,.88,z],.157,.124,8)
        if(Math.abs(a)>.3)b.rod('solid',0xb67a71,[x+a,.82,z],[x+a,.92,z],.045,.031,6)
      }
    }
    const x=-118.46,z=-2379.40
    b.rod('solid',0xbd9f4e,[x,.20,z],[x,.62,z],.068,.064,8)
  }
}

function arquitecturaP42Calle116(b,[id,pisos,,ring],n,altura,T){
  const norte=id===1605926895,bajo=id===166807297,vidrio=id===1111521984
  const ladrillo=norte||id===626454184,paso=3.15,H=pisos*paso+.27
  const c=norte?0xae7557:ladrillo?0xb7876a:bajo?0xe8e4d7:0x4d5d63
  const v=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(v))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const Q=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.01)),z]
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length],f=frente({face(m,v,c,uv){b.face(m,v.map(Q),c,uv)}},A,B),L=f.largo
    if(L<.09)continue
    const calle=norte||bajo?A[0]-B[0]>6:B[0]-A[0]>6
    f.plano('solid',c,0,L,-.28,H,0)
    if(L<1.5)continue
    if(ladrillo)for(let y=.18;y<H;y+=n===2?.242:.484)
      f.plano('solid',0xc4a08b,.031,L-.032,y,y+.016,.014)
    if(bajo){
      const N=calle?2:Math.max(1,Math.round(L/4.15)),w=L/N
      for(let k=0;k<pisos;k++)for(let j=0;j<N;j++){
        const ancho=Math.min(1.56,w*.67),a=(j+.5)*w-ancho*.5,e=a+ancho,y=.75+k*paso
        if(e-a<.25)continue
        f.plano('steel',0x505754,a-.05,e+.051,y-.066,y+1.58,.044)
        f.plano('glass',0x5b716c,a,e,y,y+1.52,.067)
      }
      if(calle){
        f.perfil(0x3a4140,L*.69,L*.89,.22,H-.28,.027,.225,'solid')
        f.plano('glass',0x4f625f,L*.72,L*.85,.30,2.50,.252)
      }
    }else{
      for(let k=0;k<pisos;k++){
        const y=.66+k*paso,fin=norte&&calle?L*.78:L-.16,alto=norte?1.51:1.89
        f.plano(norte?'solid':'glass',vidrio?0x435a60:norte?0x536062:0x51656b,.14,fin,y,y+alto,.061)
        for(let u=.64;u<fin-.10;u+=n===2?1.34:2.66)
          f.plano('steel',0x4d5856,u,u+.048,y,y+alto,.085)
        if(vidrio)f.plano('steel',0x89918c,.041,L-.044,y-.16,y+.015,.101)
        if(ladrillo&&calle&&k>0){
          const a=L*.10,e=norte?L*.76:L*.89,d=norte?.28:.40
          f.perfil(norte?c:0xdad8cc,a,e,y-.36,y-.073,.024,d,'solid')
          if(!norte){
            f.plano('glass',0x8a9c9c,a+.035,e-.035,y-.05,y+.47,d+.037)
            f.plano('steel',0x5a6665,a+.034,e-.033,y+.47,y+.535,d+.051)
          }
        }
      }
      if(norte&&calle){
        f.plano('glass',0x466373,L*.79,L-.06,.32,H-.41,.102)
        for(let y=.32;y<H-.72;y+=1.59)f.plano('steel',0x6a7b7d,L*.84,L-.06,y,y+.041,.122)
        for(const a of [L*.19,L*.42,L*.67]){
          b.rod('cement',0xdbddd6,Q(f.p(a,.24,.74)),Q(f.p(a,3.08,.74)),.193,.184,13)
        }
        f.perfil(0xddded5,.10,L-.10,2.88,3.14,.02,.89,'solid')
      }
    }
    f.perfil(vidrio?0x666e68:c,.02,L-.021,H-.22,H+.06,.013,.113,'solid')
  }
  for(const tri of T.ShapeUtils.triangulateShape(v,[])){
    const face=tri.map(i=>Q([ring[i][0],H,ring[i][1]])),[a,c,e]=face
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))face.reverse()
    b.face('cement',face,0xa3a49e)
  }
}

function andenesP42Calle116(b){
  const q=(x,d)=>[x,.284,-2375.19-.075*(x+155)+d]
  for(const [a,e] of [[-177.85,-167.78],[-164.11,-148.61],[-146.39,-137.13]]){
    b.face('paving',[q(a,-.22),q(a,.22),q(e,.22),q(e,-.22)],0xb37f69,[0,0,0,.23,9,.23,9,0])
    b.face('paving',[q(a,-.94),q(a,-.69),q(e,-.69),q(e,-.94)],0xb37f69,[0,0,0,.19,9,.19,9,0])
  }
  b.rod('steel',0x747b75,[-157.82,.275,-2374.22],[-157.82,.304,-2374.22],.38,.38,19)
  b.rod('steel',0x505953,[-153.48,.276,-2374.34],[-153.48,.96,-2374.34],.049,.045,8)
  for(const [x,z] of [[-163.84,-2352.73],[-153.93,-2349.87]]){
    b.box('cement',0xafafa2,x,.11,z,.94,.062,.67,-.057)
    b.box('solid',0x83867d,x,.146,z,.66,.038,.46,-.057)
  }
  for(const [x,z,c] of [[-157.8,-2326.15,0xc49e51],[-165.7,-2325.70,0x54758e]]){
    b.box('steel',0x535a52,x,.46,z,1.48,.48,.64,-.051)
    b.box('solid',c,x,.90,z,1.61,.39,.69,-.051)
    for(const d of [-.44,.45])b.rod('steel',0x4d514a,[x+d,.18,z-.31],[x+d,.18,z+.35],.174,.174,10)
    b.rod('steel',0x777e75,[x,.86,z],[x,2.30,z],.042,.040,8)
    for(let j=0;j<8;j++){
      const p=u=>[x+1.06*Math.cos(u),2.12,z+1.06*Math.sin(u)]
      const v=[[x,2.51,z],p((j+1)*Math.PI/4),p(j*Math.PI/4)]
      b.face('solid',v,c);b.face('solid',v.slice().reverse(),c)
    }
  }
}

function rótulosPropartesP43Calle116(T,mats,clave){
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  const liqui=clave==='LiquiMolyPepeSierra'
  c.width=liqui?480:1024;c.height=liqui?416:216
  const g=c.getContext('2d')
  g.textAlign='center';g.textBaseline='middle'
  if(liqui){
    g.fillStyle='#f7f5ea';g.fillRect(0,0,480,416)
    g.fillStyle='#174b92';g.fillRect(13,14,454,194)
    g.fillStyle='#c82b3e';g.fillRect(13,208,454,194)
    g.font='900 142px Arial, sans-serif';g.fillStyle='#f8f5ed'
    g.fillText('LIQUI',240,119,406);g.fillText('MOLY',240,308,406)
  }else{
    g.fillStyle='#f4f1ea';g.font='italic 700 166px Georgia, serif'
    g.fillText('Propartes',512,116,978)
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=6
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.48})
  return clave
}

function frentesComercialesPepeSierraP43(b,[id,pisos,,ring],n,altura,T,mats){
  const repuestos=id===1357099249,oficina=id===783290798,surNuevo=id===1935858095||id===1843695907||id===1479791076
  const residencial=id===832558391,vidrioSur=id===1331614504,total=oficina?8:repuestos?2:pisos,paso=repuestos?3.15:3.09,H=total*paso+.24
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.03)),z]
  const bP={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const color=residencial?0xeaebe4:vidrioSur?0xb7c0bd:oficina?0xc2cad5:repuestos?0xb0b6b7:surNuevo?0xb48265:0xb37e60
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length],f=frente(bP,A,B),l=f.largo
    if(l<.08)continue
    if((id===1331614504||id===1479791076)&&B[0]-A[0]>6){
      const colores=id===1331614504?[0xc6a64c,0xa96354,0x517486]:[0xd0aa4d,0xb68e46,0x5b7882]
      for(let i=0;i<colores.length;i++){
        const a=l*(.035+i*.31),e=a+l*.295
        f.plano('solid',colores[i],a,e,2.34,2.75,.122)
      }
    }
    f.plano(oficina?'cement':repuestos?'steel':'solid',color,0,l,-.30,H,0)
    if(!oficina&&!repuestos&&!residencial&&!vidrioSur)for(let y=.21;y<H-.11;y+=n===2?.23:.46)
      f.plano('solid',0xc3a38c,.024,l-.024,y,y+.013,.014)
    if(l<1.9)continue
    const calle=oficina||repuestos||residencial?A[0]-B[0]>8.5:B[0]-A[0]>8.5
    for(let k=0;k<total;k++){
      const y=k*paso+.55
      if(residencial){
        const a=.12,e=l-.13
        f.plano('solid',0x535b5d,l*.68,e,y-.24,y+2.50,.045)
        f.plano('glass',0x5e777d,a,l*.668,y+.03,y+1.98,.072)
        for(let u=a+.65;u<l*.66;u+=n===2?1.31:2.11)
          f.plano('steel',0x697575,u,u+.044,y+.05,y+1.95,.094)
        if(calle||A[1]-B[1]<-4){
          const d=k>10?.57:.86
          f.perfil(color,a,e,y-.26,y-.046,.012,d,'solid')
          f.plano('glass',0x8b9b9b,a+.033,e-.031,y-.030,y+.55,d+.022)
          f.plano('steel',0x596666,a+.023,e-.019,y+.55,y+.597,d+.034)
        }
      }else if(repuestos){
        if(calle&&k===0){
          f.plano('steel',0x535d59,.10,l-.10,.22,2.83,.077)
          f.plano('glass',0x5c6e6d,.16,l-.16,.31,2.71,.098)
          for(let a=.72;a<l-.20;a+=n===2?.92:1.73)
            f.plano('steel',0x74817d,a,a+.042,.32,2.73,.121)
          f.perfil(0xa4adb1,.052,l-.052,2.82,3.07,.033,.67,'steel')
          f.plano('solid',0x262a29,.081,l-.079,3.18,4.39,.146)
          const pro=rótulosPropartesP43Calle116(T,mats,'PropartesPepeSierra')
          const liqui=rótulosPropartesP43Calle116(T,mats,'LiquiMolyPepeSierra')
          avisoPepeSierra(bP,f,pro,l*.27,l*.77,3.27,4.24,.178)
          avisoPepeSierra(bP,f,liqui,l*.063,l*.233,4.03,6.17,.155)
        }else{
          for(let a=.33;a<l-.21;a+=1.18)f.plano('steel',0x868f91,a,a+.021,y-.28,y+2.16,.064)
        }
      }else if(oficina||vidrioSur){
        const blanco=k===0&&calle
        f.plano('glass',blanco?0x3e5052:0x547183,.06,l-.06,y+.05,y+2.24,.077)
        f.plano('steel',0x84969f,.032,l-.032,y-.13,y+.047,.107)
        for(let a=.31;a<l-.13;a+=n===2?.84:1.28)
          f.plano('steel',0x687e8a,a,a+.043,y+.059,y+2.23,.111)
        if(vidrioSur&&k===0&&calle)f.perfil(0xb6a059,.14,l-.14,2.43,2.72,.044,.325,'solid')
        if(blanco){
          f.perfil(0xe4e6df,.09,l-.11,y+2.24,y+2.63,.023,.34,'cement')
          f.perfil(0xe4e6df,.08,l*.16,.17,2.91,.048,.181,'solid')
        }
      }else{
        const N=Math.max(1,Math.round(l/3.21)),w=l/N
        for(let j=0;j<N;j++){
          const a=j*w+w*.19,e=(j+1)*w-w*.20
          f.plano('steel',0x60665f,a-.027,e+.042,y-.06,y+1.82,.053)
          f.plano('glass',calle&&k===0?0x526763:0x5a6b68,a,e,y+.039,y+1.72,.087)
          if(calle&&surNuevo&&k>0){
            f.perfil(0xcac0ac,a-.12,e+.13,y-.26,y-.046,.022,.72,'solid')
            f.plano('steel',0x606962,a-.10,e+.11,y+.48,y+.53,.755)
            for(let q=a;q<e;q+=n===2?.21:.36)
              f.plano('steel',0x606962,q,q+.027,y-.024,y+.49,.753)
          }
        }
        if(!surNuevo&&k===0&&l>5){
          f.perfil(0x526c86,l*.16,l*.72,2.65,2.87,.032,.58,'solid')
          for(const a of [l*.16,l*.72])
            b.rod('solid',0xe9e7df,P(f.p(a,.17,.62)),P(f.p(a,2.67,.62)),.103,.099,10)
        }
        if(calle&&k===0){
          f.perfil(0x8b8580,l*.07,l*.91,2.58,2.80,.026,.38,'solid')
          for(const [a,e,color] of [[.1,.34,0x615e5c],[.41,.62,0x7b6556],[.68,.87,0x61716b]])
            f.plano('solid',color,l*a,l*e,2.84,3.12,.112)
        }
      }
    }
    f.perfil(oficina?0xdddfdb:color,.041,l-.046,H-.37,H+.043,.021,.16,oficina?'cement':repuestos?'steel':'solid')
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x9a9f96)
  }
}

function plazoletaTorrePepeSierraP43(b,n){
  const Z=x=>-2378.23+.035*(x+189.4),p=(x,y,d=0)=>[x,y,Z(x)+d]
  const a=-193.11,e=-186.14
  for(const [d,D,c] of [[.60,.94,0xba8d78],[1.88,2.28,0xad8a77]]){
    b.face('paving',[p(a-3,.284,d),p(a-3,.284,D),p(e+2,.284,D),p(e+2,.284,d)],c,[0,0,0,1,11,1,11,0])
  }
  b.box('cement',0xb1afa0,...p((a+e)*.5,.49,.47),e-a,.49,.72,-.035)
  b.box('solid',0x7a7758,...p((a+e)*.5,.75,.47),e-a-.15,.055,.59,-.035)
  for(let x=a+.16;x<e-.17;x+=n===2?.225:.39)
    b.rod('solid',Math.floor((x-a)*8)%5?0x73845e:0x9a7596,p(x,.76,.47),p(x+.043,1.06,.49),.13,.096,7)
  for(const x of [-195.76,-193.96,-186.63,-184.92]){
    b.rod('steel',0x717d75,p(x,.23,3.86),p(x,.83,3.86),.057,.051,8)
    b.rod('solid',0x959986,p(x,.70,3.86),p(x,.78,3.86),.059,.057,8)
  }
  for(const [x,z] of [[-188.10,-2356.81],[-212.79,-2350.74]]){
    b.box('cement',0xaaa79b,x,.28,z,1.78,.28,.51,.04)
    b.box('steel',0x727a70,x,.48,z,1.81,.09,.52,.04)
  }
}

function rotuloVentaPepeSierraP44(T,mats){
  if(!mats||typeof document==='undefined')return null
  const clave='VentaFrente36P44Calle116'
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=1024;c.height=320
  const g=c.getContext('2d')
  g.fillStyle='#f2efe6';g.fillRect(0,0,1024,320)
  g.textAlign='center';g.textBaseline='middle'
  g.fillStyle='#a73938';g.font='900 111px Arial, sans-serif'
  g.fillText('SE VENDE',512,62,962)
  g.fillStyle='#262b28';g.font='800 78px Arial, sans-serif'
  g.fillText('FRENTE 36 MTS',512,160,960)
  g.font='700 63px Arial, sans-serif'
  g.fillText('310 6791743',273,260,438)
  g.fillText('–',513,260,54)
  g.fillStyle='#ae3c3c';g.fillText('313 2114812',749,260,438)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=6
  mats[clave]=new T.MeshBasicMaterial({map})
  return clave
}

function localVentaPepeSierraP44(b,[id,,,ring],n,altura,T,mats){
  const pabellón=id===1983482892,H=pabellón?4.13:3.69
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.02)),z]
  const bP={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const frentePrincipal=ring.reduce((a,B,i)=>{
    const A=ring[(i-giro+ring.length)%ring.length]
    return Math.max(a,A[0]-B[0])
  },0)
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length],f=frente(bP,A,B),l=f.largo
    if(l<.07)continue
    f.plano('solid',pabellón?0xe1e0d7:0xe5e2d8,0,l,-.29,H,0)
    if(A[0]-B[0]>2.8){
      f.plano('steel',0x646b64,.05,l-.06,.25,2.85,.052)
      for(let a=.21;a<l-.18;a+=n===2?.76:1.08){
        const e=Math.min(a+.69,l-.12)
        f.plano('solid',0xe1e0d8,a,e,.51,2.81,.098)
        f.plano('steel',0x929890,e,e+.027,.27,2.88,.108)
        if(l>6){
          const y=.94+.11*Math.sin(a*4),c=Math.floor(a*1.3)%3===0?0xa65049:0x454944
          const trazo=[[a,y],[a+.29,y+.31],[a+.43,y+.22],[a+.65,y+.55]]
          for(let i=1;i<trazo.length;i++)
            b.rod('solid',c,P(f.p(...trazo[i-1],.117)),P(f.p(...trazo[i],.117)),.037,.033,6)
        }
      }
      f.perfil(pabellón?0x8e9694:0xc7c8be,.026,l-.026,2.94,3.29,.04,pabellón?.44:.86,'solid')
      if(A[0]-B[0]>=frentePrincipal-.001){
        const m=rotuloVentaPepeSierraP44(T,mats)
        const a=l*(pabellón?.21:.105),e=l*(pabellón?.75:.91)
        avisoPepeSierra(bP,f,m,a,e,2.45,3.72,pabellón?.493:.947)
      }
      if(!pabellón){
        f.perfil(0xd4c6ad,.11,l-.10,.120,.213,.37,.245,'cement')
        f.perfil(0xd4c6ad,.11,l-.10,.605,.685,.37,.245,'cement')
        for(let a=.34;a<l-.26;a+=.54){
          const Y=.408,rx=Math.round(a*3)%2===0?.172:.144,ry=.171
          const c=[0xa87480,0x778988,0xaaa077][Math.floor(a*13)%3]
          for(let j=0;j<12;j++){
            const u=j*Math.PI/6,v=(j+1)*Math.PI/6
            const q=(t,x,y,d)=>f.p(a+x*Math.cos(t),Y+y*Math.sin(t),d)
            bP.face('cement',[q(u,rx,ry,.621),q(v,rx,ry,.621),q(v,.266,.220,.621),q(u,.266,.220,.621)],0xd4c6ad)
            bP.face('solid',[q(v,rx,ry,.621),q(u,rx,ry,.621),q(u,rx*.84,ry*.84,.496),q(v,rx*.84,ry*.84,.496)],c)
          }
        }
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('steel',v,0xa1a8a4)
  }
  if(pabellón){
    const x=-228.59,z=-2392.42
    const p=(x,y,z)=>P([x,y,z])
    b.face('steel',[p(x-8.2,H+.13,z-5.36),p(x-8.2,H+1.71,z+11.37),
      p(x+9.12,H+1.71,z+11.37),p(x+9.12,H+.13,z-5.36)],0xbfc7c3)
  }else{
    const x=-242.37,z=-2381.45
    for(const a of [-2.48,1.94])for(const d of [-2.46,2.35])
      b.rod('steel',0xc7cbc5,P([x+a,H,z+d]),P([x+a,H+5.30,z+d]),.057,.055,7)
    for(const y of [H+2.59,H+5.28])for(const d of [-2.46,2.35])
      b.rod('steel',0xc7cbc5,P([x-2.48,y,z+d]),P([x+1.94,y,z+d]),.081,.078,7)
    for(const y of [H+2.59,H+5.28])for(const a of [-2.48,1.94])
      b.rod('steel',0xc7cbc5,P([x+a,y,z-2.46]),P([x+a,y,z+2.35]),.081,.078,7)
  }
}

function bordesP44Calle116(b,n,T,mats){
  const P=(x,y,d)=>[x,y,-2373.39-.032*(x+224)+d]
  for(const [a,e] of [[-243.3,-232.8],[-230.1,-216.7],[-213.5,-204.2]]){
    b.face('paving',[P(a,.286,-1.20),P(a,.286,-.52),P(e,.286,-.52),P(e,.286,-1.20)],
      0xb3836f,[0,0,0,.47,(e-a)*.61,.47,(e-a)*.61,0])
    b.face('paving',[P(a,.281,-2.40),P(a,.281,.20),P(e,.281,.20),P(e,.281,-2.40)],
      0xb58372,[0,0,0,1.62,(e-a)*.61,1.62,(e-a)*.61,0])
    b.face('solid',[P(a,.175,.28),P(a,.175,.41),P(e,.175,.41),P(e,.175,.28)],0x494640)
    for(let u=a;u+.54<e;u+=1.08)
      b.face('solid',[P(u,.174,.276),P(u,.174,.387),P(u+.54,.174,.387),P(u+.54,.174,.276)],0xbc9947)
  }
  for(const [x,z] of [[-225.53,-2373.25],[-213.70,-2373.61]]){
    b.box('steel',0x77817c,x,.282,z,.72,.073,.47,-.032)
    for(let u=x-.29;u<x+.32;u+=n===2?.074:.102)
      b.box('solid',0x4d5652,u,.327,z,.027,.021,.362,-.032)
  }
  const panelX=-231.62,panelZ=-2372.09
  b.box('steel',0x59645d,panelX,1.31,panelZ,1.02,2.32,.133,-.032)
  b.box('solid',0xe6bab0,panelX,1.50,panelZ+.086,.87,1.60,.044,-.032)
  b.box('solid',0x534e61,panelX,1.18,panelZ+.099,.455,.77,.018,-.032)
  b.rod('solid',0xc0a093,[panelX,1.80,panelZ+.101],[panelX,1.80,panelZ+.118],.136,.136,16)
  const x=-208.18,z=-2372.60
  b.rod('steel',0x6d766e,[x,.19,z],[x,2.93,z],.054,.048,8)
  b.box('solid',0x345c86,x,2.68,z,.47,.51,.071,-.029)
  b.box('solid',0xcead52,x,2.84,z+.041,.42,.137,.026,-.029)
  for(const [x,z] of [[-224.2,-2350.7],[-230.7,-2349.8]]){
    for(const a of [-.61,.61])b.box('cement',0xa3a79b,x+a,.35,z,.26,.32,.52,-.035)
    b.box('solid',0x97765a,x,.54,z,1.63,.102,.58,-.035)
    b.box('solid',0x927057,x,.78,z-.22,1.63,.135,.076,-.035)
  }
  for(const [a,e] of [[-211.27,-206.89],[-205.54,-202.73]]){
    b.box('cement',0xaead9f,...P((a+e)*.5,.31,-3.13),e-a,.25,.62,-.032)
    for(let x=a+.18;x<e-.21;x+=n===2?.29:.49)
      b.rod('solid',0x698053,P(x,.45,-3.13),P(x+.03,.76,-3.12),.187,.147,8)
  }
  const parque=(x,y,z)=>[x,y,z-.047*(x+226)]
  const paso=(x,z,X,Z)=>{
    const L=Math.hypot(X-x,Z-z),a=(Z-z)*.63/L,d=(x-X)*.63/L
    const v=[parque(x+a,.104,z+d),parque(x-a,.104,z-d),parque(X-a,.104,Z-d),parque(X+a,.104,Z+d)]
    b.face('paving',v,0xa5a29a,[0,0,0,1,L*.58,1,L*.58,0])
  }
  paso(-234.8,-2355.87,-225.76,-2353.34);paso(-225.76,-2353.34,-214.45,-2351.62)
  for(const x of [-224.75,-223.44]){
    const z=-2351.83,w=.96,p=(s,y)=>parque(x+s,y,z+s*.15)
    const A=p(0,.48),B=p(w,.48),C=p(.32,.86),D=p(.59,.79)
    for(const a of [0,w]){
      const q=t=>p(a+.26*Math.cos(t),.48+.26*Math.sin(t))
      for(let i=0;i<12;i++)b.rod('solid',0x454b47,q(i*Math.PI/6),q((i+1)*Math.PI/6),.023,.023,6)
    }
    for(const [a,e] of [[A,C],[C,D],[D,A],[D,B],[C,B]])
      b.rod('steel',0x788983,a,e,.024,.022,6)
  }
  if(!mats||typeof document==='undefined')return
  const clave='Ac116P44PepeSierra'
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=512;c.height=256
    const g=c.getContext('2d')
    g.fillStyle='#eeeae0';g.textAlign='center';g.textBaseline='middle'
    g.font='800 145px Arial, sans-serif';g.fillText('Ac 116',256,128,486)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.46})
  }
  const carretera=(x,d)=>[x,.156,-2366.25-.047*(x+225)+d]
  b.face(clave,[carretera(-241.16,-1.52),carretera(-241.16,.61),carretera(-235.63,.61),carretera(-235.63,-1.52)],
    0xffffff,[0,0,0,1,1,1,1,0])
  const flecha=[[-248.59,-.19],[-246.51,-.84],[-246.51,-.48],[-244.60,-.48],[-244.60,-.03],[-246.51,-.03],[-246.51,.36]]
  const puntos=flecha.map(([x,d])=>carretera(x,d))
  for(const indices of [[6,1,0],[5,4,3,2]])b.face('solid',indices.map(i=>puntos[i]),0xddd9ce)

}

function placasSamsungPepeSierraP45(T,mats,clave){
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=1024;c.height=280
  const g=c.getContext('2d')
  g.textAlign='center';g.textBaseline='middle'
  if(clave==='SamsungSmartCenterP45Calle116'){
    g.fillStyle='#f5f4ef'
    if(typeof Path2D==='function'){
      // Trazado del logotipo de Samsung publicado en Wikimedia Commons.
      const palabra=[
      "m 0,0 v -11.358 h 7.982 v -11.269 c 0.025,-1.007 -0.03,-2.093 -0.203,-2.962 -0.317,-2.102 -2.314,-5.681 ",
      "-7.98,-5.681 -5.632,0 -7.593,3.579 -7.933,5.681 -0.143,0.869 -0.204,1.955 -0.204,2.962 v 35.593 c 0,1.25",
      "9 0.085,2.637 0.352,3.68 0.387,1.897 2.068,5.638 7.743,5.638 5.957,0 7.444,-3.944 7.785,-5.638 0.224,-1.",
      "122 0.237,-3.004 0.237,-3.004 V 9.32 h 19.613 v 2.555 c 0,0 0.089,2.666 -0.149,5.154 C 25.769,31.638 13.",
      "732,36.26 -0.07,36.26 c -13.827,0 -25.62,-4.665 -27.338,-19.231 -0.155,-1.332 -0.392,-3.728 -0.392,-5.15",
      "4 v -32.742 c 0,-1.426 0.046,-2.53 0.31,-5.136 1.28,-14.207 13.593,-19.243 27.365,-19.243 13.857,0 26.08",
      "5,5.036 27.387,19.243 0.231,2.606 0.255,3.71 0.286,5.136 V 0 Z m -135.235,34.165 h -19.696 v -57.613 c 0",
      ".031,-1.004 0,-2.132 -0.173,-2.959 -0.411,-1.934 -2.05,-5.656 -7.484,-5.656 -5.364,0 -7.046,3.722 -7.426",
      ",5.656 -0.197,0.827 -0.222,1.955 -0.197,2.959 v 57.613 h -19.69 V -21.66 c -0.025,-1.439 0.088,-4.379 0.",
      "173,-5.149 1.359,-14.547 12.824,-19.27 27.14,-19.27 14.344,0 25.802,4.723 27.186,19.27 0.109,0.77 0.252,",
      "3.71 0.167,5.149 z m -180.97,0 -9.825,-60.876 -9.819,60.876 h -31.771 l -1.685,-77.878 h 19.464 l 0.527,",
      "72.094 13.392,-72.094 h 19.748 l 13.404,72.094 0.529,-72.094 h 19.513 l -1.742,77.878 z m -117.631,0 -14",
      ".426,-77.878 h 21.037 l 10.871,72.094 10.61,-72.094 h 20.891 l -14.366,77.878 z m 367.435,-62.701 -18.34",
      ",62.701 h -28.9 v -77.066 h 19.118 l -1.11,64.707 19.696,-64.707 h 27.717 v 77.066 h -19.243 z m -176.83",
      "8,42.433 c -0.346,1.538 -0.246,3.172 -0.067,4.026 0.557,2.493 2.232,5.212 7.058,5.212 4.498,0 7.135,-2.8",
      "04 7.135,-7.012 v -4.762 h 19.2 v 5.428 c 0,16.78 -15.044,19.416 -25.936,19.416 -13.718,0 -24.921,-4.522",
      " -26.967,-17.148 -0.541,-3.436 -0.675,-6.486 0.186,-10.378 3.336,-15.743 30.743,-20.31 34.721,-30.266 0.",
      "702,-1.886 0.501,-4.291 0.143,-5.708 -0.596,-2.591 -2.339,-5.197 -7.506,-5.197 -4.846,0 -7.763,2.786 -7.",
      "763,6.985 l -0.006,7.474 h -20.666 v -5.941 c 0,-17.215 13.484,-22.409 28.007,-22.409 13.909,0 25.397,4.",
      "753 27.24,17.637 0.879,6.657 0.216,10.993 -0.137,12.626 -3.22,16.147 -32.431,21.004 -34.642,30.017 m -25",
      "3.273,0.191 c -0.377,1.57 -0.289,3.227 -0.079,4.091 0.532,2.481 2.217,5.248 7.128,5.248 4.555,0 7.237,-2",
      ".831 7.237,-7.073 v -4.82 h 19.425 v 5.471 c 0,16.941 -15.274,19.641 -26.285,19.641 -13.833,0 -25.136,-4",
      ".592 -27.204,-17.309 -0.566,-3.491 -0.663,-6.562 0.155,-10.497 3.372,-15.922 31.05,-20.526 35.077,-30.60",
      "1 0.754,-1.873 0.526,-4.278 0.152,-5.75 -0.639,-2.618 -2.396,-5.261 -7.606,-5.261 -4.865,0 -7.775,2.834 ",
      "-7.775,7.091 l -0.027,7.494 h -20.898 v -5.955 c 0,-17.412 13.675,-22.648 28.311,-22.648 14.071,0 25.626",
      ",4.795 27.511,17.828 0.937,6.718 0.234,11.09 -0.082,12.748 -3.287,16.345 -32.823,21.186 -35.04,30.302",
      ].join('')
      g.save();g.translate(46,21);g.scale(.132,.132)
      g.transform(12.944053,0,0,-12.944053,-540.03625,1620.0233)
      g.translate(558.9328,88.5098)
      g.fill(new Path2D(palabra));g.restore()
    }else{
      g.font='900 154px Arial, sans-serif';g.fillText('SAMSUNG',512,96,938)
    }
    g.font='500 79px Arial, sans-serif';g.fillText('Smart Center',512,217,981)
  }else if(clave==='CampañaSamsungP45Calle116'){
    const trazo=(a,b,e,h,c)=>{
      g.strokeStyle=c;g.lineWidth=51;g.beginPath();g.moveTo(a,b);g.lineTo(e,h);g.stroke()
    }
    trazo(66,21,324,251,'#2a78b8');trazo(324,22,70,252,'#407fc5')
    g.fillStyle='#e8eef3';g.textAlign='left';g.font='700 62px Arial, sans-serif'
    g.fillText('Compre aquí y reciba',371,91,632);g.fillText('donde quiera',372,178,611)
  }else{
    g.fillStyle='#eeece2';g.fillRect(0,0,1024,280)
    g.fillStyle='#272d2d';g.fillRect(0,210,1024,70)
    g.fillStyle='#d6b143';g.fillRect(0,245,1024,12)
    g.fillStyle='#2a2d2c';g.font='800 159px Arial, sans-serif'
    g.fillText('Parqueadero',512,126,900)
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.44})
  return clave
}

function samsungPepeSierraP45(b,[,,,ring],n,altura,T,mats){
  const H=6.82,forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.50
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/2.7)),z]
  const bP={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length],f=frente(bP,A,B),l=f.largo
    if(l<.07)continue
    f.plano('solid',0x30383a,0,l,-.19,H,0)
    if(l<1.8)continue
    f.plano('glass',0x404e55,.049,l-.044,3.17,5.88,.091)
    for(let a=.33;a<l-.10;a+=n===2?.84:1.49)
      f.plano('steel',0x3b474b,a,a+.055,3.15,5.91,.113)
    f.perfil(0x282d2e,.006,l-.006,5.84,6.89,.028,.14)
    if(A[0]-B[0]>12&&A[1]>-2380){
      f.plano('glass',0x51636b,.095,l-.10,.69,3.01,.093)
      for(let a=.57;a<l-.18;a+=n===2?.89:1.62)
        f.plano('steel',0x465555,a,a+.052,.70,3.03,.121)
      const logo=placasSamsungPepeSierraP45(T,mats,'SamsungSmartCenterP45Calle116')
      const campaña=placasSamsungPepeSierraP45(T,mats,'CampañaSamsungP45Calle116')
      avisoPepeSierra(bP,f,logo,l*.30,l*.72,5.92,6.75,.186)
      avisoPepeSierra(bP,f,campaña,l*.13,l*.77,.89,2.77,.135)
      for(let k=0;k<4;k++){
        const y=.19+k*.145,d=2.17-k*.41
        f.perfil(0xb7b8ad,l*.11,l*.93,y-.145,y,d-.42,.42,'cement')
      }
      for(const u of [l*.13,l*.89]){
        b.rod('steel',0x404844,P(f.p(u,.21,2.17)),P(f.p(u,.97,2.17)),.038,.037,8)
        b.rod('steel',0x404844,P(f.p(u,.97,2.17)),P(f.p(u,1.49,.53)),.036,.035,8)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x8a8d87)
  }
  const f=frente(b,[-246.91,-2377.53],[-254.52,-2377.13])
  f.perfil(0x8e8e85,.055,f.largo-.05,2.14,2.91,.027,.176)
  avisoPepeSierra(b,f,placasSamsungPepeSierraP45(T,mats,'ParqueaderoSamsungP45'),.12,f.largo-.13,2.24,2.86,.224)
  for(const x of [-253.84,-247.74])b.rod('steel',0x747a74,[x,.21,-2377.37],[x,2.18,-2377.37],.058,.054,8)
  const p=(x,z,y)=>[x,y,z-.038*(x+260)]
  for(const [a,e] of [[-273.63,-266.93],[-264.87,-256.11],[-251.95,-245.91]])
    b.face('paving',[p(a,-2372.27,.286),p(a,-2371.73,.286),p(e,-2371.73,.286),p(e,-2372.27,.286)],
      0xb47d69,[0,0,0,.27,6,.27,6,0])
  for(const [a,e,z,Z] of [[-273.53,-258.34,-2352.09,-2350.71],[-260.15,-248.43,-2352.82,-2351.37]]){
    b.face('paving',[p(a,z,.248),p(a,Z,.248),p(e,Z,.248),p(e,z,.248)],0xa87566,[0,0,0,1,9,1,9,0])
    const x=(a+e)*.5
    for(const dx of [-.92,.92])b.box('cement',0x8b9ba3,...p(x+dx,z+.22,.32),.31,.40,.54,-.038)
    b.box('cement',0x4d758d,...p(x,z+.22,.55),2.41,.155,.55,-.038)
  }
  for(const x of [-270.3,-268.9,-256.1,-254.7])
    b.rod('cement',0xa9aaa1,p(x,-2373.03,.23),p(x,-2373.03,.73),.105,.091,8)
  for(const x of [-275.9,-275.3,-274.8])
    b.rod('solid',0x627845,p(x,-2374.05,.23),p(x+.12,-2374.28,1.22),.30,.22,9)
  for(const [x,z] of [[-272.38,-2346.77],[-272.03,-2347.01],[-271.74,-2346.55]])
    b.rod('solid',0x766f49,p(x,z,.16),p(x+.27,z-.11,.33),.19,.104,7)
  const x=-261.55,z=-2355.38,y=2.24,radio=.355
  b.rod('steel',0x6e7771,[x,.20,z],[x,2.67,z],.038,.034,8)
  const D=(a,r,d)=>[x+r*Math.cos(a),y+r*Math.sin(a),z+d]
  for(let i=0;i<28;i++){
    const a=i*Math.PI/14,e=(i+1)*Math.PI/14
    b.face('solid',[[x,y,z-.039],D(e,radio,-.039),D(a,radio,-.039)],0xa63836)
    b.face('solid',[[x,y,z-.047],D(e,radio*.82,-.047),D(a,radio*.82,-.047)],0xf7f4e8)
  }
  if(!mats||typeof document==='undefined')return
  const clave='PeatonProhibidoP45Calle116'
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=c.height=512
    const g=c.getContext('2d')
    g.lineCap='round';g.lineJoin='round'
    g.fillStyle='#292e2b';g.beginPath();g.arc(268,120,35,0,Math.PI*2);g.fill()
    g.strokeStyle='#292e2b';g.lineWidth=42
    for(const puntos of [[[256,188],[249,277],[215,326],[190,382]],[[249,277],[286,324],[321,379]],
      [[251,186],[204,226],[166,225]],[[252,192],[292,233],[341,244]]]){
      g.beginPath();g.moveTo(...puntos[0])
      for(const punto of puntos.slice(1))g.lineTo(...punto)
      g.stroke()
    }
    g.strokeStyle='#ac3937';g.lineWidth=34
    g.beginPath();g.moveTo(105,100);g.lineTo(403,407);g.stroke()
    const mapa=new T.CanvasTexture(c)
    mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map:mapa,transparent:true})
  }
  const R=radio*.9,d=z-.058
  b.face(clave,[[x-R,y-R,d],[x-R,y+R,d],[x+R,y+R,d],[x+R,y-R,d]],0xffffff,[1,0,1,1,0,1,0,0])
}

function marcasOccidentePepeSierraP46(T,mats,clave){
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=768;c.height=clave==='IlusionesP46PepeSierra'?560:212
  const g=c.getContext('2d')
  g.textAlign='center';g.textBaseline='middle'
  g.fillStyle='#faf6ee'
  if(clave==='PetplusP47PepeSierra'){
    g.fillStyle='#235782';g.fillRect(0,0,768,212)
    g.fillStyle='#ed575a'
    g.beginPath();g.moveTo(409,56);g.lineTo(353,56);g.lineTo(339,43)
    g.quadraticCurveTo(316,42,320,33);g.lineTo(343,9);g.lineTo(343,2);g.closePath();g.fill()
    g.beginPath();g.moveTo(415,54);g.lineTo(376,14);g.lineTo(377,0)
    g.lineTo(397,5);g.lineTo(440,0);g.lineTo(439,14);g.lineTo(425,24);g.closePath();g.fill()
    g.fillStyle='#f9f7f1';g.font='700 114px Arial, sans-serif';g.fillText('Petplus',384,114,713)
    g.fillStyle='#e0dfe4';g.font='500 28px Arial, sans-serif';g.fillText('CLÍNICA VETERINARIA',384,182,704)
  }else if(clave==='WorldBikesP47PepeSierra'){
    g.fillStyle='#242826';g.fillRect(0,0,768,212)
    g.fillStyle='#f5f3e8';g.font='900 80px Arial, sans-serif'
    g.fillText('WORLD',154,108,270);g.fillText('TOUR',619,108,266)
    g.strokeStyle='#f5f3e8';g.lineWidth=7
    g.beginPath();g.arc(384,106,74,0,Math.PI*2);g.stroke()
    g.font='900 44px Arial, sans-serif';g.fillText('BIKES',384,107,128)
  }else if(clave==='IlusionesP46PepeSierra'){
    g.beginPath();g.ellipse(384,240,317,213,0,0,Math.PI*2);g.fill()
    for(const [x,y,tono] of [[351,183,'#b987b0'],[325,218,'#80a4bd'],[326,253,'#e3b580'],[344,280,'#a88ab7']]){
      g.fillStyle=tono;g.beginPath();g.ellipse(x,y,74,39,-.47,0,Math.PI*2);g.fill()
    }
    g.fillStyle='#efdecc';g.beginPath();g.moveTo(355,300)
    g.bezierCurveTo(346,245,381,211,399,167);g.lineTo(395,111);g.lineTo(430,161)
    g.bezierCurveTo(475,158,479,212,523,235);g.quadraticCurveTo(560,292,462,289)
    g.lineTo(413,307);g.closePath();g.fill()
    g.fillStyle='#d5b56e';g.beginPath();g.moveTo(432,173);g.lineTo(467,89);g.lineTo(469,198);g.closePath();g.fill()
    g.fillStyle='#584854';g.beginPath();g.arc(466,231,8,0,Math.PI*2);g.fill()
    g.font='italic 700 68px Georgia, serif';g.fillText('Un Millón de Ilusiones',384,352,602)
    g.fillStyle='#3f7099';g.fillRect(0,473,768,87)
    g.fillStyle='#f7f4ee';g.font='700 45px Arial, sans-serif';g.fillText('@unmillondeilusiones',429,518,622)
    g.lineWidth=4;g.strokeStyle='#f7f4ee';g.strokeRect(27,496,43,43)
    g.beginPath();g.arc(49,517,10,0,Math.PI*2);g.stroke()
    g.font='700 45px Arial, sans-serif';g.fillText('f',101,520)
  }else if(clave==='GymShopP46PepeSierra'){
    g.font='900 156px Arial, sans-serif';g.fillText('GYM',326,104,610)
    g.fillStyle='#f5f1e7';g.beginPath();g.arc(658,46,22,0,Math.PI*2);g.fill()
    g.strokeStyle='#f5f1e7';g.lineWidth=15;g.lineCap='round'
    for(const [x,y,X,Y] of [[653,78,650,133],[653,85,617,113],[653,85,689,69],[650,128,614,172],[650,128,687,170]]){
      g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
    }
    g.fillStyle='#c34858';g.fillRect(124,171,512,13)
  }else if(clave==='MubaNailsP46PepeSierra'){
    g.font='700 112px Arial, sans-serif';g.fillText('MUBA NAILS',384,108,703)
  }else{
    g.font='italic 900 152px Arial, sans-serif';g.fillText('Ta-Da',445,107,632)
    g.fillStyle='#f2cf4c';g.beginPath()
    g.moveTo(26,71);g.lineTo(161,71);g.lineTo(181,176);g.lineTo(16,176);g.closePath();g.fill()
    g.strokeStyle='#f2cf4c';g.lineWidth=12
    g.beginPath();g.arc(94,72,31,Math.PI,2*Math.PI);g.stroke()
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=6
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.43})
  return clave
}

function placasGaleriaP48Calle116(T,mats,marca){
  const clave='Galeria1678P48'+marca
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas');c.width=768;c.height=220
  const g=c.getContext('2d')
  const fondos={BBC:'#383936',Totos:'#252624',Jade:'#c7b7d0',Mochi:'#242622',Bruder:'#503e38',Cooking:'#e3b74f',Reposteria:'#343a36',Arriendo:'#efede5'}
  g.fillStyle=fondos[marca];g.fillRect(0,0,768,220)
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f5f1e6'
  if(marca==='BBC'){
    g.font='900 159px Georgia, serif';g.fillText('BBC',384,107,615)
  }else if(marca==='Totos'){
    g.strokeStyle='#f7f2e9';g.lineWidth=10;g.lineJoin='round'
    g.beginPath();g.moveTo(95,154);g.lineTo(91,101);g.bezierCurveTo(54,94,62,57,96,60)
    g.bezierCurveTo(96,18,161,17,166,60);g.bezierCurveTo(210,52,213,97,171,104)
    g.lineTo(174,152);g.moveTo(98,129);g.lineTo(169,129);g.stroke()
    g.fillStyle='#cb5148';g.font='900 138px Georgia, serif';g.fillText('TOTOS',477,113,545)
  }else if(marca==='Jade'){
    g.fillStyle='#433750';g.strokeStyle='#57485f';g.lineWidth=5
    g.beginPath();g.arc(115,110,70,0,Math.PI*2);g.stroke()
    g.font='italic 600 72px Georgia, serif';g.fillText('JP',115,114,115)
    g.font='italic 700 83px Georgia, serif';g.fillText('Jade Pimont',466,84,529)
    g.font='500 34px Georgia, serif';g.fillText('PÂTISSERIE FRANÇAISE',466,159,516)
  }else if(marca==='Mochi'){
    g.font='700 91px Arial, sans-serif';g.fillText('M O C H I   M O C H I',384,91,727)
    g.font='500 45px Arial, sans-serif';g.fillText('I C E   C R E A M',384,162,513)
  }else if(marca==='Cooking'){
    g.fillStyle='#292522';g.font='900 86px Arial, sans-serif';g.fillText('COOKING',384,72,693)
    g.font='900 83px Arial, sans-serif';g.fillText('BROTHERS',384,154,693)
  }else if(marca==='Reposteria'){
    g.font='700 51px Arial, sans-serif';g.fillText('REPOSTERÍA',384,38,629)
    g.fillStyle='#345985';g.beginPath();g.ellipse(384,137,268,61,0,0,Math.PI*2);g.fill()
  }else if(marca==='Arriendo'){
    g.fillStyle='#a9403b';g.font='700 110px Arial, sans-serif';g.fillText('ARRIENDO',384,110,706)
  }else{
    for(const [x,y,w,h,color] of [[5,118,211,95,'#628672'],[171,19,220,98,'#a05d79'],[495,113,271,82,'#3a888a'],[412,14,213,90,'#ba8247']]){
      g.fillStyle=color;g.beginPath();g.ellipse(x+w/2,y+h/2,w/2,h/2,-.25,0,Math.PI*2);g.fill()
      g.fillStyle='#d7c0a6';g.beginPath();g.ellipse(x+w*.41,y+h*.48,13,7,-.39,0,Math.PI*2);g.fill()
    }
    g.strokeStyle='#d5846e';g.lineWidth=9;g.beginPath()
    g.moveTo(25,191);g.bezierCurveTo(197,174,256,244,410,185);g.quadraticCurveTo(537,130,743,173);g.stroke()

  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  if(marca==='Bruder'&&typeof Image!=='undefined'){
    const imagen=new Image()
    imagen.onload=()=>{g.drawImage(imagen,60,12,650,198);map.needsUpdate=true}
    imagen.src='data:image/png;base64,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'
  }
  mats[clave]=new T.MeshBasicMaterial({map})
  return clave
}

function galeriaDieciseisP48Calle116(b,f,n,T,mats,inicio,fin){
  const locales=[
    ['Cooking',0xe0b64d],['Bruder',0x524440],[null,0x35485f],['Arriendo',0x333430],
    ['Mochi',0x292a27],['Jade',0xafa0bc],['Reposteria',0x9c6750],['Totos',0x292927],['BBC',0x42433f]
  ]
  const w=(fin-inicio)/locales.length
  for(const [j,[marca,color]] of locales.entries()){
    const a=inicio+j*w+.033,e=inicio+(j+1)*w-.033
    const m=marca==='Reposteria'?'clay':'solid'
    f.perfil(color,a,e,.14,3.16,.016,.20,m)
    f.plano('glass',marca==='Arriendo'?0x393d34:0x4e5c59,a+.12,e-.14,.34,2.24,.229)
    for(let u=a+.16;u<e-.12;u+=marca==='Mochi'?(n===2?.12:.18):.57)
      f.plano('steel',0x383d39,u,u+.032,.33,2.25,.251)
    if(marca==='Bruder'){
      avisoPepeSierra(b,f,placasGaleriaP48Calle116(T,mats,marca),a+.07,e-.07,.68,2.19,.272)
    }else if(marca==='Arriendo'){
      avisoPepeSierra(b,f,placasGaleriaP48Calle116(T,mats,marca),a+.48,e-.40,1.21,1.63,.257)
    }else if(marca){
      const alto=marca==='Cooking'?3.39:3.50,panel=marca==='Cooking'||marca==='Jade'||marca==='Reposteria'?color:0x292a27
      f.perfil(panel,a+.043,e-.043,2.47,alto,.224,.63,m)
      avisoPepeSierra(b,f,placasGaleriaP48Calle116(T,mats,marca),a+.09,e-.09,2.56,alto-.06,.673)
      if(marca==='Mochi')for(let u=a+.14;u<e-.12;u+=n===2?.12:.18)
        f.plano('steel',0x282e2a,u,u+.030,.34,2.38,.50)
    }else{
      f.plano('solid',0x435871,a+.20,a+.49,.78,2.89,.247)
      for(let y=.91;y<2.69;y+=.294)f.plano('solid',0x95a1a3,a+.25,a+.43,y,y+.026,.262)
    }
    if(marca==='BBC'){
      const cubierta=[f.p(a-.07,2.56,.44),f.p(a-.07,2.26,1.63),f.p(e+.04,2.26,1.63),f.p(e+.04,2.56,.44)]
      b.face('solid',cubierta,0x353933);b.face('solid',cubierta.slice().reverse(),0x353933)
      f.perfil(0x353933,a-.07,e+.04,2.19,2.27,1.54,1.63)
      for(const u of [a+.08,e-.09])f.plano('steel',0x3a403a,u,u+.072,.20,2.33,1.58)
    }
    if(marca==='Jade'){
      const p=(u,y,h)=>f.p(u,y,h)
      f.perfil(0x7a7969,a+.14,e-.12,.24,.52,.36,1.17)
      for(let u=a+.25;u<e-.18;u+=.32){
        b.face('solid',[p(u,.49,1.18),p(u,.79,1.18),p(u+.23,.80,1.18),p(u+.25,.49,1.18)],0x647747)
      }
      const centro=(a+e)*.5
      f.perfil(0xedece4,centro-.37,centro+.37,.72,.78,1.23,1.93)
      f.perfil(0xedece4,centro-.065,centro+.065,.21,.73,1.50,1.57)
      for(const u of [a+.29,e-.33]){
        f.perfil(0xe5e4db,u-.13,u+.13,.58,.64,1.22,1.51)
        f.plano('solid',0xe5e4db,u-.10,u+.09,.19,.59,1.42)
      }
    }
  }
}

function calleOesteSamsungP45(b,[id,pisos,,ring],n,altura,T,mats){
  const mural=id===145230144,gimnasio=id===541335806,tada=id===1768700,alto=id===37643958,amarillo=id===1790722940,arco=id===1465908602
  const petplus=id===995429229
  const niveles=tada?2:pisos,H=niveles*3.03+.25
  const tono=petplus?0xe8e6dc:mural?0x785159:gimnasio?0x575767:alto?0xad775c:amarillo?0xb7a98e:arco?0xe7e6de:0x484957
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const base=ring.reduce((s,p)=>s+altura(...p),0)/ring.length
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.02)),z]
  const bP={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length],f=frente(bP,A,B),l=f.largo
    if(l<.08)continue
    f.plano('solid',tono,0,l,-.24,H,0)
    if(l<2.8)continue
    const calle=alto||amarillo?B[0]-A[0]>2.6:A[0]-B[0]>6
    for(let k=alto?0:1;k<niveles;k++){
      if(mural&&calle)continue
      const y=k*3.03+.62,N=Math.max(1,Math.round(l/3.11))
      for(let j=0;j<N;j++){
        const a=j*l/N+.29,e=(j+1)*l/N-.27
        if(e-a<.2)continue
        f.plano('steel',0x6d7166,a,e,y,y+1.74,.053)
        f.plano('glass',0x536767,a+.038,e-.034,y+.057,y+1.68,.081)
      }
    }
    if(petplus&&calle&&l>25){
      const a=l*.017,e=l*.32
      f.perfil(tono,a,e,.13,3.10,-.20,.36)
      f.perfil(tono,a+.23,e-.23,3.04,5.84,-4.32,-.49)
      f.perfil(tono,a+.10,e-.10,5.55,5.92,-4.49,-.31)
      f.plano('steel',0x566866,a+.46,e-.48,3.93,5.43,-.478)
      f.plano('glass',0x637976,a+.53,e-.54,3.99,5.39,-.455)
      for(let u=a+.56;u<e-.56;u+=1.31)
        f.plano('steel',0x4f605e,u,u+.041,4.02,5.37,-.428)
      f.plano('glass',0x78948f,a+.06,e-.07,3.12,4.13,.72)
      f.plano('steel',0x5e6965,a+.05,e-.06,4.10,4.15,.753)
      for(let u=a+.12;u<e-.12;u+=1.68)
        f.plano('steel',0x596965,u,u+.036,3.10,4.12,.751)
      f.perfil(tono,a+.95,e-2.00,5.88,7.76,-6.47,-2.72)
      f.perfil(tono,a+.83,e-1.89,7.61,7.89,-6.57,-2.58)
      f.plano('glass',0x607370,a+1.22,e-2.22,6.21,7.46,-2.68)
      f.plano('solid',0x973e40,a,e,.18,.47,.413)
      f.plano('glass',0x555c53,a+.05,e-.08,.53,2.68,.394)
      for(let u=a+.12;u<e-.10;u+=.227)f.plano('steel',0x5e635d,u,u+.018,.51,2.37,.441)
      for(let u=a+.47;u<e-.57;u+=1.17){
        const p=(x,y)=>P(f.p(u+x,y,.515))
        b.rod('solid',0xdad7cc,p(0,1.02),p(.04,1.54),.30,.22,9)
        for(const x of [-.16,.16])b.rod('solid',0x7c7770,p(x,1.43),p(x*1.46,1.71),.103,.026,8)
        b.rod('solid',0x848078,p(-.07,1.14),p(.016,1.27),.102,.097,8)
      }
      const logo=marcasOccidentePepeSierraP46(T,mats,'PetplusP47PepeSierra')
      avisoPepeSierra(bP,f,logo,a+.38,a+5.18,4.21,5.53,.025)
      const p=(y,d)=>P(f.p(a+5.79,y,d))
      b.rod('solid',0xa64348,p(4.85,.018),p(4.85,.18),.32,.32,24)
      f.plano('solid',0xe1d9ce,a+5.67,a+5.90,4.79,4.89,.186)
      const toldo=[f.p(e+.13,2.85,.04),f.p(e+.13,2.52,1.12),f.p(e+1.16,2.52,1.12),f.p(e+1.16,2.85,.04)]
      bP.face('solid',toldo,0x457d75);bP.face('solid',toldo.slice().reverse(),0x457d75)
      galeriaDieciseisP48Calle116(bP,f,n,T,mats,e+1.22,l-.10)
    }
    if(petplus&&l>18&&A[0]<-380&&A[1]>-2354&&B[1]<A[1]-12){
      const a=.39,e=Math.min(9.3,l-.52)
      f.perfil(0x686b65,a,e,2.58,4.64,.012,.47)
      f.plano('glass',0x58635c,a+.11,e-.16,.43,2.49,.175)
      for(let u=a+.24;u<e-.18;u+=1.13)f.plano('steel',0x3d433e,u,u+.074,.40,2.52,.202)
      for(const [u,v] of [[a-.04,a+3.42],[a+3.65,e+.14]]){
        const lona=[f.p(u,2.80,.24),f.p(u,2.44,1.66),f.p(v,2.44,1.66),f.p(v,2.80,.24)]
        bP.face('solid',lona,0x2b302c);bP.face('solid',lona.slice().reverse(),0x2b302c)
        f.plano('solid',0x252925,u,v,2.28,2.45,1.665)
      }
      avisoPepeSierra(bP,f,placasGaleriaP48Calle116(T,mats,'BBC'),a+.48,a+3.70,3.12,4.14,.513)
      for(const [u,v] of [[a+.12,a+1.57],[e-1.98,e-.12]]){
        f.perfil(0x797e71,u,v,.29,.61,.53,1.12)
        for(let x=u+.16;x<v-.09;x+=.29)
          b.rod('solid',0x697f50,P(f.p(x,.58,.93)),P(f.p(x+.035,.93,.91)),.153,.091,8)
      }
    }
    if(!alto&&calle&&!petplus){
      f.plano('glass',0x425651,l*.15,l*.88,.32,2.36,.082)
      if(mural&&l>9){
        for(const [y,c] of [[.39,0xe7b0bf],[.70,0xe9e1d0],[1.01,0x88b5c6],[1.32,0xdab779]])
          f.plano('solid',c,l*.026,l*.52,y,y+.23,.109)
        for(let k=0;k<7;k++){
          const y=2.52+.44*k
          f.plano('solid',k%2?0x793d4c:0x8f4956,l*.015,l*.52,y,y+.39,.102)
        }
        const m=marcasOccidentePepeSierraP46(T,mats,'IlusionesP46PepeSierra')
        avisoPepeSierra(bP,f,m,l*.077,l*.47,2.23,5.58,.138)
        f.plano('solid',0xc8aa5d,l*.525,l*.699,.13,5.71,.156)
        f.plano('glass',0x59665c,l*.552,l*.672,1.02,2.44,.193)
        f.plano('glass',0x687164,l*.555,l*.675,3.41,4.86,.193)
        f.plano('solid',0xb94e80,l*.707,l*.984,.14,5.72,.173)
        f.plano('glass',0x665963,l*.738,l*.959,.37,2.88,.209)
        f.plano('glass',0x7a6675,l*.746,l*.951,3.95,5.42,.204)
        for(let u=l*.73;u<l*.975;u+=n===2?.143:.22)
          f.plano('steel',0x524750,u,u+.029,.32,2.89,.231)
        f.perfil(0xc16d98,l*.715,l*.975,3.05,3.89,.20,.215,'solid')
        const uñas=marcasOccidentePepeSierraP46(T,mats,'MubaNailsP46PepeSierra')
        avisoPepeSierra(bP,f,uñas,l*.728,l*.963,3.16,3.76,.465)
        for(let u=l*.734;u<l*.975;u+=.17)
          f.plano('steel',0xb86591,u,u+.028,.27,.92,.78)
        f.plano('steel',0xb86591,l*.72,l*.98,.85,.91,.79)
        const centro=l*.292
        const P0=(a,r)=>P(f.p(centro+1.32*Math.cos(a)*r,.33+2.43*Math.sin(a)*r,.74))
        for(let j=0;j<20;j++){
          const a=j*Math.PI/20,e=(j+1)*Math.PI/20
          const c=j%4<2?0xe5d1ac:0xc39f57
          b.rod('solid',c,P0(a,1),P0(e,1),.159,.159,9)
        }
        const cuerno=(a,y,d)=>P(f.p(centro+a,y,d))
        b.rod('solid',0xe0c796,cuerno(.03,2.70,.74),cuerno(.16,3.32,.74),.30,.154,10)
        b.rod('solid',0xd1b173,cuerno(.16,3.32,.74),cuerno(.35,3.71,.75),.154,.018,10)
        for(const [a,y,d,r] of [[-1.39,1.83,.83,.27],[-1.08,2.03,.94,.23],[1.08,2.08,.93,.25],[1.35,1.71,.71,.24]])
          b.rod('solid',0x6498b4,cuerno(a,y-r,d),cuerno(a+.05,y+r,d+.035),r,.046,10)
      }else if(gimnasio&&l>10){
        f.plano('solid',0x474c82,l*.015,l*.99,2.61,5.44,.102)
        const gym=marcasOccidentePepeSierraP46(T,mats,'GymShopP46PepeSierra')
        avisoPepeSierra(bP,f,gym,l*.28,l*.79,3.23,4.72,.144)
        for(const u of [l*.23,l*.43,l*.66,l*.83]){
          const p=(a,y)=>P(f.p(u+a,y,.123))
          b.rod('solid',0x9ba7a6,p(0,.77),p(.04,1.60),.096,.064,8)
          b.rod('solid',0xb7bfbb,p(.04,1.57),p(.035,1.90),.092,.082,8)
          b.rod('solid',0x9ba7a6,p(-.27,1.45),p(.28,1.52),.040,.042,8)
          b.rod('solid',0x9ba7a6,p(-.21,.40),p(.03,.99),.041,.045,8)
          b.rod('solid',0x9ba7a6,p(.25,.40),p(.03,.99),.041,.045,8)
        }
      }else if(tada&&l>10){
        f.plano('glass',0x414958,l*.10,l*.92,3.07,5.61,.086)
        f.perfil(0x41334f,.13,l-.13,2.57,3.35,.044,.28,'solid')
        const m=marcasOccidentePepeSierraP46(T,mats,'TaDaP46PepeSierra')
        avisoPepeSierra(bP,f,m,l*.19,l*.73,2.63,3.28,.337)
        f.plano('glass',0x504b3b,l*.74,l*.94,.47,2.27,.156)
        f.perfil(0xd9af4a,l*.72,l*.96,2.32,2.53,.13,.87,'solid')
        f.plano('solid',0xd7b951,l*.75,l*.94,2.44,2.73,.921)
        for(let j=0;j<5;j++){
          const u=l*.753+j*l*.038
          bP.face('solid',[f.p(u,2.27,.898),f.p(u+.19,2.04,.914),f.p(u+.38,2.27,.898)],j%2?0xd4bc70:0x9e5050)
        }
      }else if(arco&&l>7){
        const a=l*.17,e=l*.83,centro=l*.50,r=l*.33
        f.plano('glass',0x465b5c,a,e,.43,2.62,.110)
        f.plano('glass',0x45595f,a,e,3.30,4.65,.123)
        f.perfil(0x535857,l*.11,l*.89,2.66,3.26,.069,.19)
        const p=(α,d)=>P(f.p(centro+r*Math.cos(α),3.30+2.51*Math.sin(α),d))
        for(let j=0;j<18;j++){
          const α=j*Math.PI/18,β=(j+1)*Math.PI/18
          const v=[p(α,.154),p(β,.154),p(β,-1.31),p(α,-1.31)]
          b.face('glass',v,0x586d70);b.face('glass',v.slice().reverse(),0x586d70)
          b.rod('solid',0xe7e6de,p(α,.21),p(β,.21),.138,.138,9)
          if(j%3===0)b.rod('steel',0x899294,p(α,.16),p(α,-1.33),.033,.033,7)
        }
        for(let u=a+.11;u<e-.14;u+=n===2?1.04:1.60){
          const max=3.30+2.48*Math.sqrt(Math.max(0,1-((u-centro)/r)**2))
          f.plano('steel',0x8e9691,u,u+.044,.36,2.58,.134)
          f.plano('steel',0x8e9691,u,u+.046,3.28,max,.155)
        }
        f.plano('solid',0x9d876f,l*.62,l*.80,.52,2.32,.161)
        avisoPepeSierra(bP,f,marcasOccidentePepeSierraP46(T,mats,'WorldBikesP47PepeSierra'),l*.25,l*.75,2.68,3.24,.212)
      }else if(amarillo){
        f.perfil(0xc0a354,.10,l-.09,2.49,2.76,.073,.54,'solid')
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x96968b)
  }
}

function parqueLinealP46Calle116(b,n){
  const p=(x,y,d)=>[x,y,-2342.38-.064*(x+294)+d]
  for(const [a,e,d,D] of [[-308.37,-293.82,-1.47,1.02],[-293.82,-285.29,-.73,1.02]]){
    b.face('paving',[p(a,.242,d),p(a,.242,D),p(e,.242,D),p(e,.242,d)],
      0xaa7f6b,[0,0,0,1,(e-a)*.56,1,(e-a)*.56,0])
  }
  for(const x of [-301.45,-291.97]){
    b.box('cement',0xa8a89c,...p(x,.43,.71),2.88,.33,.59,-.064)
    b.box('solid',0xccccc1,...p(x,.615,.71),2.96,.093,.66,-.064)
  }
  const q=(x,y,z)=>[x,y,z-.184*(x+294)]
  for(const [a,e] of [[-310.3,-300.4],[-298.5,-291.4],[-289.3,-282.8]]){
    for(const [z,c] of [[-2366.71,0xa66758],[-2367.24,0xbb806e]])
      b.face('paving',[q(a,.283,z),q(a,.283,z+.36),q(e,.283,z+.36),q(e,.283,z)],c,[0,0,0,.5,7,.5,7,0])
  }
  for(const x of [-307.07,-302.44,-295.37,-288.11])
    b.rod('steel',0x7d8580,q(x,.22,-2365.93),q(x,.74,-2365.93),.046,.041,8)
  const x=-290.9
  b.rod('cement',0xa5a69a,q(x,.22,-2366.17),q(x,7.84,-2366.17),.117,.070,9)
  b.rod('steel',0x8e9690,q(x,7.70,-2366.17),q(x,7.85,-2364.57),.049,.039,8)
  b.box('steel',0x989d96,...q(x,7.81,-2364.59),.218,.084,.42,.019)
  b.box('solid',0x8a8d85,...q(x,2.19,-2366.09),.13,.24,.06,.019)
  const p0=(x,y,z)=>[x,y,z-.072*(x+280)]
  b.box('steel',0x818f87,...p0(-278.24,1.68,-2378.87),4.62,2.88,.097,-.072)
  b.face('glass',[p0(-280.43,.36,-2378.80),p0(-280.43,2.97,-2378.80),p0(-276.06,2.97,-2378.80),p0(-276.06,.36,-2378.80)],0x637778)
  for(let i=0;i<10;i++){
    const a=-280.45+i*.443,e=a+.443
    const v=[p0(a,3.35,-2378.83),p0(a,3.07,-2377.71),p0(e,3.07,-2377.71),p0(e,3.35,-2378.83)]
    b.face('solid',v,i%2?0xe8e6df:0x54988a)
    b.face('solid',v.slice().reverse(),i%2?0xe1e1da:0x4c887d)
  }
  for(const x of [-278.83,-277.83])
    b.rod('solid',0xe0b852,p0(x,.35,-2378.13),p0(x,1.22,-2378.13),.14,.113,8)
  b.rod('solid',0xe4ba56,p0(-278.83,1.18,-2378.13),p0(-277.83,1.18,-2378.13),.11,.108,8)
  for(let j=0;j<(n===2?9:6);j++){
    const x=-288.44,z=-2373.29,a=j*2.39996
    if(j===0)b.rod('solid',0x77694e,[x,.27,z],[x+.14,3.94,z+.13],.13,.074,9)
    b.rod('solid',0x637c4f,[x+.13,3.76,z+.13],[x+1.11*Math.cos(a),4.17+.39*(j%3),z+1.09*Math.sin(a)],.46,.24,9)
  }
}

function bordeYParqueP47Calle116(b){
  const p=(x,y,z)=>[x,y,z-.218*(x+335)]
  for(const [a,e,z] of [[-355.3,-345.22,-2356.83],[-343.65,-332.24,-2356.83],[-330.96,-318.36,-2356.83]]){
    b.face('paving',[p(a,.276,z),p(a,.276,z+.68),p(e,.276,z+.68),p(e,.276,z)],0xb27f69,
      [0,0,0,.62,(e-a)*.52,.62,(e-a)*.52,0])
  }
  b.box('solid',0x72854f,...p(-340.24,.33,-2357.40),2.72,.16,1.15,-.218)
  b.box('cement',0xb6b5aa,...p(-340.26,.258,-2357.41),2.86,.15,1.29,-.218)
  b.rod('steel',0x70756e,p(-339.10,.27,-2357.42),p(-339.10,.82,-2357.42),.061,.058,8)
  for(const [x,z,c] of [[-337.04,-2356.79,0x7c3b36],[-335.02,-2356.59,0x495b62]]){
    const q=(a,y,d=0)=>p(x+a,y,z+d)
    for(const a of [-.67,.67]){
      b.rod('solid',0x323433,q(a,.525,-.054),q(a,.525,.054),.260,.260,10)
      b.rod('steel',0x939992,q(a,.525,-.062),q(a,.525,.062),.132,.132,9)
    }
    b.rod('steel',0x4c524e,q(-.65,.52),q(.08,.80),.059,.068,8)
    b.rod('steel',0x565f5a,q(.67,.53),q(.39,1.02),.045,.038,8)
    b.box('solid',c,...q(.04,.80),.85,.29,.29,-.218)
    b.box('solid',0x343a36,...q(-.23,.96),.63,.091,.24,-.218)
    b.rod('steel',0x6b746e,q(.37,1.02,-.27),q(.37,1.02,.27),.027,.027,7)
  }
  for(const x of [-330.1,-331.7]){
    b.box('cement',0xa9a599,x,.51,-2329.45,1.45,.29,.41,.013)
    b.box('steel',0x727870,x,.68,-2329.45,1.49,.083,.43,.013)
  }
  b.rod('steel',0x606b64,[-325.16,.23,-2324.38],[-325.16,2.16,-2324.38],.061,.053,8)
  b.box('solid',0x5b665e,-325.16,1.45,-2324.38,.85,1.45,.13,.31)
  b.box('solid',0xbebcb1,-325.16,1.45,-2324.38,.73,1.24,.148,.31)
}

function señalRetornoP48Calle116(b,T,mats){
  const q=(x,y,z)=>[x,y,z-.218*(x+335)]
  for(const [a,e] of [[-380.45,-372.68],[-371.05,-364.22],[-363.47,-357.22]]){
    b.face('paving',[q(a,.278,-2356.83),q(a,.278,-2356.11),q(e,.278,-2356.11),q(e,.278,-2356.83)],
      0xb27f69,[0,0,0,.63,(e-a)*.52,.63,(e-a)*.52,0])
  }
  for(const x of [-375.23,-373.97,-372.73]){
    b.rod('steel',0x434845,[x,.21,-2334.83],[x,.76,-2334.83],.064,.060,8)
    for(const y of [.31,.54])b.rod('solid',0xd5b14f,[x,y,-2334.83],[x,y+.105,-2334.83],.066,.064,8)
  }
  b.face('paving',[[-367.1,.263,-2336.41],[-367.1,.263,-2332.53],[-363.37,.263,-2332.53],[-363.37,.263,-2336.41]],
    0x858681,[0,0,0,3.88,3.73,3.88,3.73,0])
  for(const [x,z,h] of [[-351.2,-2329.15,6.81],[-345.2,-2326.69,7.62]]){
    const p=(a,y,d)=>[x+a,y,z+d]
    b.rod('solid',0x786d52,p(0,.11,0),p(.18,h,0),.146,.091,9)
    for(let j=0;j<8;j++){
      const a=j*Math.PI*.25,u=Math.cos(a),v=Math.sin(a)
      b.rod('solid',0x657e4d,p(.18,h,0),p(.18+u*.74,h+.44,v*.74),.140,.085,7)
      b.rod('solid',0x5c7848,p(.18+u*.74,h+.44,v*.74),p(.18+u*1.57,h-.27,v*1.57),.131,.024,7)
    }
  }
  for(const [x,z] of [[-357.09,-2331.04],[-356.59,-2330.72],[-356.11,-2330.97]]){
    b.rod('solid',0x67834a,[x,.17,z],[x+.09,.92,z+.07],.31,.17,9)
    for(const [u,v] of [[-.10,.10],[.13,-.12]])
      b.rod('solid',0xb76d83,[x+u,.78,z+v],[x+u*1.15,.96,z+v*.90],.083,.041,8)
  }
  const x=-362.17,z=-2334.63,clave='ProhibidoRetornoP48PepeSierra'
  b.rod('steel',0xcccdc5,[x,.22,z],[x,2.86,z],.034,.034,8)
  if(!mats||typeof document==='undefined')return
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=c.height=256
    const g=c.getContext('2d')
    g.beginPath();g.arc(128,128,122,0,2*Math.PI);g.fillStyle='#f9f6ed';g.fill()
    g.lineCap='round';g.strokeStyle='#262929';g.lineWidth=17
    g.beginPath();g.moveTo(83,179);g.lineTo(83,109);g.bezierCurveTo(83,49,169,49,169,109);g.lineTo(169,154);g.stroke()
    g.beginPath();g.moveTo(146,142);g.lineTo(169,181);g.lineTo(191,142);g.closePath();g.fillStyle='#262929';g.fill()
    g.strokeStyle='#b83936';g.lineWidth=19;g.beginPath();g.arc(128,128,113,0,2*Math.PI);g.stroke()
    g.beginPath();g.moveTo(49,49);g.lineTo(207,207);g.stroke()
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.48})
  }
  const v=[[x-.37,2.21,z-.11],[x-.37,2.95,z-.11],[x+.37,2.95,z-.11],[x+.37,2.21,z-.11]]
  b.face(clave,v,0xffffff,[1,0,1,1,0,1,0,0])
}


function marcaParcialP49Calle116(T,mats,tipo){
  const clave=tipo+'P49Calle116'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=tipo==='Remate'?256:896;c.height=206
    const g=c.getContext('2d')
    if(tipo==='Starbucks'){
      g.fillStyle='#303733';g.fillRect(0,0,896,206)
      g.fillStyle='#207356';g.beginPath();g.arc(100,102,76,0,2*Math.PI);g.fill()
      g.strokeStyle='#edf0e5';g.lineWidth=4;g.beginPath();g.arc(100,102,64,0,2*Math.PI);g.stroke()
      g.fillStyle='#f0f0e7';g.textAlign='center';g.textBaseline='middle'
      g.font='600 110px Georgia, serif';g.fillText('★',100,103)
      g.font='700 87px Arial, sans-serif';g.fillText('STARBUCKS',529,105,682)
    }else{
      g.fillStyle='#f4f1e8';g.textAlign='center';g.textBaseline='middle'
      g.font='900 177px Arial, sans-serif';g.fillText('S',144,103)
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=6
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.43})
  }
  return clave
}

function frenteSurP47Calle116(b,[id,pisos,,ring],T,altura,mats){
  const nuevo=id===1098340837||id===2015219181
  const corona=id===1302921881,torre=id===628797055,pabellon=id===987730492
  const blanco=id===1924231794||id===1098340837||torre
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const H=torre?pisos*3.11+.20:blanco||corona?6.65:3.24,tono=corona?0x225887:blanco?0xe0e0d7:pabellon?0xb9ad9b:0xa16e56
  const centro=ring.reduce(([a,z],[x,y])=>[a+x/ring.length,z+y/ring.length],[0,0])
  const base=altura(...centro),P=([x,y,z])=>[x,y+base-altura(x,z),z]
  const local={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+signo+ring.length)%ring.length],f=frente(local,A,B),l=f.largo
    if(l<.09)continue
    f.plano(blanco||pabellon||corona?'solid':'clay',tono,0,l,-.40,H,0)
    if(l>3.5){
      for(const y of corona?[.44,3.16]:torre?Array.from({length:pisos},(_,k)=>.59+k*3.11):blanco?[.59,3.69]:[.44]){
        f.plano('steel',torre?0x4e5c56:0x757a75,.15,l-.15,y,y+2.22,.044)
        f.plano('glass',0x5d7072,.22,l-.22,y+.052,y+2.17,.079)
        for(let u=.58;u<l-.33;u+=1.45)f.plano('steel',0xb1b5ad,u,u+.041,y,y+2.20,.102)
      }
      if(corona&&B[0]-A[0]>9&&Math.min(A[1],B[1])<-2280){
        f.perfil(0x275d8f,.05,l-.05,4.82,6.52,.028,.31)
        avisoPepeSierra(local,f,marcaP50PepeSierra(T,mats,'Corona'),l*.15,l*.84,5.03,6.35,.342)
      }
      if(nuevo&&B[0]-A[0]>5){
        f.perfil(0x383e3d,.12,l-.13,2.42,2.64,.07,.73)
        if(id===2015219181){
          f.perfil(0x2f6590,l*.04,l*.18,.18,2.88,.034,.79)
          f.perfil(0x4f5754,l*.19,l*.91,2.58,2.77,.062,.81)
          const rotulo=marcaParcialP49Calle116(T,mats,'Starbucks')
          if(l>30){
            avisoPepeSierra(local,f,rotulo,l*.55,l*.75,2.90,3.36,.236)
            f.perfil(0xe2dfd3,l*.215,l*.433,2.40,3.83,.102,.447)
            avisoPepeSierra(local,f,marcaP50PepeSierra(T,mats,'Challenger'),l*.221,l*.424,2.61,3.63,.472)
          }
          f.plano('steel',0x454c47,l*.20,l*.95,.35,.50,.108)
          for(let u=l*.26;u<l*.92;u+=4.2)
            f.plano('steel',0x626e68,u,u+.083,.43,2.46,.124)
        }
      }
      if(B[0]-A[0]>3.5&&blanco&&!nuevo){
        const p=d=>P(f.p(l*.59,H-.36,d))
        b.rod('solid',0x8a8d84,p(.066),p(.182),.40,.40,22)
      }
      if(B[0]-A[0]>3.5&&!blanco&&!pabellon)f.perfil(0x436780,.52,l-.48,2.35,2.57,.08,.90)
    }
    if(!blanco&&!corona){
      const y=H+1.17,c=pabellon?0x856353:0x8c6353
      local.face('solid',[f.p(0,H,-.02),[centro[0],y,centro[1]],f.p(l,H,-.02)],c)
    }
  }
  if(blanco||corona)for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xafb0a6)
  }
}


function marcaP50PepeSierra(T,mats,marca){
  const nombre=marca+'P50PepeSierra'
  if(!mats||typeof document==='undefined')return null
  if(!mats[nombre]){
    const c=document.createElement('canvas')
    c.width=marca==='DoradoCuervos'?288:1024;c.height=marca==='DoradoCuervos'?512:marca==='MuralDiecisiete'?384:206
    const g=c.getContext('2d')
    const letras=(texto,x,y,peso,tamaño,fuente='Arial, sans-serif')=>{
      g.textAlign='center';g.textBaseline='middle';g.font=peso+' '+tamaño+'px '+fuente;g.fillText(texto,x,y,1006)
    }
    if(marca==='Corona'||marca==='Challenger'){
      g.fillStyle=marca==='Corona'?'#245c91':'#356d9a';g.fillRect(0,0,1024,206)
      g.fillStyle='#f7f2e7'
      letras(marca==='Corona'?'CENTRO corona':'CHALLENGER',512,111,'700',marca==='Corona'?117:103)
    }else if(marca==='CuatroCuervos'){
      g.fillStyle='#252823';g.fillRect(0,0,1024,206)
      g.fillStyle='#eae2d0'
      g.beginPath();g.moveTo(512,40);g.quadraticCurveTo(458,11,422,45);g.quadraticCurveTo(460,38,512,93)
      g.quadraticCurveTo(548,40,603,23);g.quadraticCurveTo(551,20,512,40);g.closePath();g.fill()
      letras('CUATRO CUERVOS',512,137,'700',85,'Georgia, serif')
    }else if(marca==='DoradoCuervos'){
      g.fillStyle='#292b25';g.fillRect(0,0,288,512)
      g.fillStyle='#c1a36b';g.beginPath();g.moveTo(42,457);g.bezierCurveTo(32,372,76,288,124,274)
      g.lineTo(164,274);g.bezierCurveTo(212,302,252,368,246,457);g.closePath();g.fill()
      g.beginPath();g.ellipse(146,227,52,69,-.08,0,2*Math.PI);g.fill()
      g.beginPath();g.ellipse(145,167,114,21,-.05,0,2*Math.PI);g.fill()
      g.beginPath();g.moveTo(78,164);g.lineTo(91,94);g.quadraticCurveTo(141,62,199,94);g.lineTo(211,164);g.closePath();g.fill()
      g.fillStyle='#393329';g.fillRect(87,145,116,15)
      g.beginPath();g.moveTo(141,263);g.lineTo(119,288);g.lineTo(144,349);g.lineTo(168,287);g.closePath();g.fill()
      g.beginPath();g.arc(131,218,5,0,2*Math.PI);g.arc(165,218,5,0,2*Math.PI);g.fill()
    }else if(marca==='SITPTerra'){
      g.fillStyle='#385f8a';g.fillRect(0,0,1024,206)
      g.fillStyle='#f2efe5';letras('SITP',283,107,'800',146)
      g.fillRect(597,38,311,119)
      g.fillStyle='#385f8a';g.fillRect(628,59,249,42)
      g.beginPath();g.arc(646,151,24,0,2*Math.PI);g.arc(857,151,24,0,2*Math.PI);g.fill()
    }else if(marca==='MuralDiecisiete'){
      g.fillStyle='#799276';g.fillRect(0,0,1024,384)
      for(const [x,y,c,r] of [[126,168,'#318aa4',139],[283,80,'#e8ae46',73],[694,178,'#2c657e',173],[873,265,'#728c53',132],[950,73,'#dca65a',80]]){
        g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,r*.73,-.42,0,2*Math.PI);g.fill()
      }
      g.fillStyle='#b89c77';g.beginPath();g.ellipse(486,209,90,142,.16,0,2*Math.PI);g.fill()
      g.strokeStyle='#243e43';g.lineWidth=13
      g.beginPath();g.moveTo(432,168);g.quadraticCurveTo(489,129,541,174);g.moveTo(469,228)
      g.quadraticCurveTo(495,261,524,228);g.stroke()
      for(const x of [459,512]){g.fillStyle='#22393e';g.beginPath();g.arc(x,180,10,0,2*Math.PI);g.fill()}
    }else{
      g.fillStyle=marca==='Terra116'?'#4b5352':'#4a3931';g.fillRect(0,0,1024,206)
      g.fillStyle='#f3ecdb';letras(marca==='Terra116'?'Terra 116':'Kimona',512,110,marca==='Terra116'?'500':'700',123,marca==='Kimona'?'Georgia, serif':'Arial, sans-serif')
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=6
    mats[nombre]=new T.MeshBasicMaterial({map})
  }
  return nombre
}

function localesTerraP50PepeSierra(b,[id,pisos,,ring],n,T,altura,mats){
  const terra=id===2042322939,cuervos=id===569404161,marca=terra?'Terra116':cuervos?'CuatroCuervos':'Kimona'
  const H=terra?pisos*3.12+.22:3.26,tono=terra?0x666d69:cuervos?0x323633:0x967766
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const base=ring.reduce((a,p)=>a+altura(...p)/ring.length,0)
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.02)),z]
  const bP={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length],f=frente(bP,A,B),l=f.largo
    if(l<.10)continue
    const calle=A[0]-B[0]>(terra?8:7)
    f.plano('solid',tono,0,l,-.23,H,0)
    if(l<2.4)continue
    if(terra){
      for(let k=0;k<pisos;k++){
        const y=k*3.12+.34
        f.plano('steel',0x464f4e,.063,l-.061,y,y+2.59,.046)
        f.plano('glass',0x4e6165,.086,l-.087,y+.061,y+2.53,.076)
        for(let u=.62;u<l-.10;u+=n===2?.87:1.72)
          f.plano('steel',0x69726c,u,u+.043,y+.06,y+2.53,.103)
      }
      continue
    }
    if(calle){
      f.plano('glass',0x4f605a,.16,l-.14,.32,2.51,.083)
      for(let u=.35;u<l-.18;u+=cuervos?.62:1.32)
        f.plano('steel',cuervos?0x282c28:0x655144,u,u+(cuervos?.062:.051),.34,2.48,.112)
      f.perfil(cuervos?0x2d302e:0x796052,.10,l-.08,2.52,3.08,.052,.25)
      avisoPepeSierra(bP,f,marcaP50PepeSierra(T,mats,marca),l*.22,l*.81,2.61,3.055,.273)
      if(cuervos)avisoPepeSierra(bP,f,marcaP50PepeSierra(T,mats,'DoradoCuervos'),l*.045,l*.168,.47,2.47,.171)
      else for(let u=.18;u<l-.09;u+=n===2?.317:.52)
        b.rod('solid',0x6f4938,P(f.p(u,3.095,.09)),P(f.p(u,2.94,.62)),.058,.051,8)
    }
  }
  const azotea=terra?H:H+.56
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa2a59b)
  }
  if(!terra&&!cuervos){
    const [x,z]=ring.reduce(([a,b],[x,z])=>[a+x/ring.length,b+z/ring.length],[0,0])
    for(const d of [-1,1]){
      const v=[P([x-5.1,azotea,z]),P([x-5.1,H+.05,z+d*5.4]),P([x+5.1,H+.05,z+d*5.4]),P([x+5.1,azotea,z])]
      b.face('solid',d>0?v:v.reverse(),0x955b46)
    }
  }
}

function bordesTerraP50PepeSierra(b,n,T,mats){
  const p=(x,y,z)=>[x,y,z-.272*(x+431)]
  const a=-454.36,e=-442.38,z=-2339.85
  b.box('cement',0x95948a,...p((a+e)*.5,1.17,z),e-a,2.16,.24,.271)
  const mural=marcaP50PepeSierra(T,mats,'MuralDiecisiete')
  if(mural)b.face(mural,[p(e-.12,.50,z+.135),p(e-.12,2.12,z+.135),p(a+.13,2.12,z+.135),p(a+.13,.50,z+.135)],
    0xffffff,[1,0,1,1,0,1,0,0])
  for(let x=a+.14;x<e-.12;x+=n===2?.23:.43)
    b.rod('steel',0x727b73,p(x,2.27,z),p(x+.10,2.56,z+.14),.018,.018,6)
  for(const x of [-438.1,-432.1,-426.2]){
    const e=x+4.05
    b.face('paving',[p(x,.291,-2337.25),p(x,.291,-2336.28),p(e,.291,-2336.28),p(e,.291,-2337.25)],0xaf7a68,
      [0,0,0,.64,2.3,.64,2.3,0])
  }
  const Z=-2335.64
  for(const x of [-455.95,-450.16])for(const d of [-.67,.67])
    b.rod('steel',0x74847e,p(x,.22,Z+d),p(x,2.63,Z+d),.046,.042,8)
  const cubierta=[p(-456.25,2.70,Z-.74),p(-456.25,2.70,Z+.84),p(-449.86,2.70,Z+.84),p(-449.86,2.70,Z-.74)]
  b.face('glass',cubierta,0x788d8a);b.face('glass',cubierta.slice().reverse(),0x788d8a)
  b.box('steel',0x647472,...p(-454.63,1.29,Z-.72),.94,2.12,.11,.272)
  for(const x of [-435.01,-432.22,-427.16])
    b.rod('steel',0x434c46,p(x,.23,-2336.08),p(x,.78,-2336.08),.049,.046,8)
  const x=-432.2,zS=-2331.5
  b.rod('steel',0x777f78,[x,.22,zS],[x,2.89,zS],.037,.033,8)
  b.box('solid',0x8c9990,x,2.63,zS,.58,.40,.053,.03)
  const señal=marcaP50PepeSierra(T,mats,'SITPTerra')
  if(señal)b.face(señal,[[x+.28,2.44,zS+.036],[x+.28,2.82,zS+.036],[x-.28,2.82,zS+.036],[x-.28,2.44,zS+.036]],
    0xffffff,[1,0,1,1,0,1,0,0])
  const camino=(x,y,d)=>p(x,y,-2312.63+d)
  for(const [a,e] of [[-444.35,-439.92],[-439.91,-435.13]]){
    b.face('paving',[camino(a,.267,0),camino(a,.267,1.15),camino(e,.267,1.15),camino(e,.267,0)],0xaf7b66,
      [0,0,0,.92,(e-a)*.53,.92,(e-a)*.53,0])
  }
}

function esquinaDiecisieteP49Calle116(b,[id,pisos,,ring],n,T,altura,mats){
  const esquina=id===1683088011,tono=esquina?0xe4e4db:0xb29c75
  const niveles=esquina?2:pisos,H=niveles*3.12+.21
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const base=ring.reduce((a,p)=>a+altura(...p)/ring.length,0)
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.02)),z]
  const bP={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length],f=frente(bP,A,B),l=f.largo
    if(l<.10)continue
    f.plano('solid',tono,0,l,-.31,H,0)
    const calle=A[0]-B[0]>8||A[1]-B[1]>10&&A[0]>-407
    if(esquina&&calle){
      const a=l*.15,e=l*.77,y=.89,h=5.70
      f.perfil(0x424a46,a,e,y,h,.026,.33)
      f.plano('solid',0x353e3c,a+.13,e-.13,y+.15,h-.14,.358)
      for(let u=a+.21;u<e-.15;u+=n===2?.19:.30)
        f.plano('steel',0x656b65,u,u+.032,y+.16,h-.15,.390)
      for(let Y=y+.19;Y<h-.16;Y+=n===2?.24:.37)
        f.plano('steel',0x656b65,a+.15,e-.15,Y,Y+.026,.391)
      for(const [u,v] of [[a+.17,e-.17],[e-.17,a+.17]])
        b.rod('steel',0x92958b,P(f.p(u,y+.18,.421)),P(f.p(v,h-.17,.421)),.073,.073,8)
      f.perfil(0xdcded3,.04,l-.04,5.95,6.21,.015,.22)
      f.plano('glass',0x5a685f,l*.82,l*.95,.41,2.38,.074)
    }
    if(!esquina&&l>2.8){
      for(let y=.22;y<H-.18;y+=n===2?.246:.492)
        f.plano('solid',0xc3b08b,.021,l-.021,y,y+.012,.014)
      const N=Math.max(1,Math.round(l/3.4))
      for(let k=0;k<niveles;k++){
        const y=k*3.12+.61
        for(let j=0;j<N;j++){
          const a=j*l/N+.22,e=(j+1)*l/N-.21
          if(e-a<.25)continue
          f.plano('steel',0x535950,a,e,y,y+1.77,.046)
          f.plano('glass',calle?0x405861:0x47595b,a+.055,e-.055,y+.061,y+1.70,.075)
        }
      }
      f.plano('steel',0x484e48,.06,l-.06,H-.07,H+1.02,.104)
      for(let y=H+.12;y<H+.98;y+=.181)f.plano('steel',0x5a635a,.11,l-.11,y,y+.04,.147)
      if(A[0]-B[0]>18){
        avisoPepeSierra(bP,f,marcaParcialP49Calle116(T,mats,'Remate'),l*.78,l*.87,H+.13,H+.94,.181)
      }
      for(let u=.16;u<l-.09;u+=n===2?.16:.24)
        f.plano('steel',0x69716a,u,u+.035,H-.04,H+1.04,.145)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa2a59b)
  }
}

function puestoDiecisieteP49Calle116(b,n){
  const p=(x,y,z)=>[x,y,z-.25*(x+406)]
  for(const [x,z,c] of [[-405.98,-2343.93,0x427c99],[-409.31,-2343.63,0x6f8c50]]){
    const q=(a,y,d)=>p(x+a,y,z+d)
    b.rod('steel',0x636e63,q(0,.26,0),q(0,2.44,0),.029,.022,8)
    for(let j=0;j<10;j++){
      const a=j*Math.PI*.20,e=(j+1)*Math.PI*.20
      const v=[q(0,2.53,0),q(1.23*Math.cos(e),2.12,1.23*Math.sin(e)),q(1.23*Math.cos(a),2.12,1.23*Math.sin(a))]
      b.face('solid',v,c);b.face('solid',v.slice().reverse(),c)
    }
    b.box('solid',0xbab9a8,...q(0,.78,0),1.13,.103,.69,-.21)
    for(const a of [-.42,.43])b.rod('steel',0x535c52,q(a,.25,0),q(a,.78,0),.029,.028,8)
    for(const a of [-.70,.72]){
      b.box('solid',0xadad9b,...q(a,.44,.42),.35,.069,.37,.018)
      b.rod('steel',0x535c52,q(a,.24,.42),q(a,.44,.42),.03,.030,8)
    }
  }
  const x=-403.62,z=-2343.64
  b.rod('steel',0x47738b,p(x,.25,z),p(x,8.17,z),.117,.066,10)
  b.box('steel',0x6b746d,...p(x,6.11,z),.52,1.04,.48,.039)
  for(const u of [-.18,.18])b.rod('steel',0x404843,p(x+u,6.50,z),p(x+u,7.74,z-.22),.021,.019,7)
  for(const [a,e] of [[-418.87,-413.03],[-412.12,-407.04]]){
    for(let x=a;x<e-.28;x+=.31)
      for(const [z,j] of [[-2340.25,1],[-2340.53,-1]]){
        const v=[p(x,.271,z),p(x+.14,.271,z+j*.13),p(x+.26,.271,z+j*.13),p(x+.12,.271,z)]
        if(j<0)v.reverse()
        b.face('paving',v,0xa97560)
      }
  }
  for(const [x,z] of [[-393.2,-2325.71],[-393.62,-2325.85],[-394.05,-2325.60]])
    b.rod('solid',0x383e39,[x,.20,z],[x+.064,.59,z+.075],.235,.134,9)
  for(const d of [-.62,.29,.61])for(let i=0;i<7;i++){
    const a=i/7,beta=(i+1)/7
    const c=u=>p(x-15.20*u,7.77+Math.sin(Math.PI*u)*(-.62+d),z+d+u*.69)
    b.rod('steel',0x484e47,c(a),c(beta),.016,.016,6)
  }
  for(const [a,e] of [[-409.01,-405.5],[-405.02,-401.38]]){
    b.face('paving',[p(a,.278,-2342.13),p(a,.278,-2340.79),p(e,.278,-2340.79),p(e,.278,-2342.13)],0xb47b60,
      [0,0,0,1.12,(e-a)*.57,1.12,(e-a)*.57,0])
  }
  for(const u of [-402.1,-403.73,-405.16])
    b.rod('steel',0x818a83,p(u,.22,-2341.01),p(u,.78,-2341.01),.052,.049,8)
  for(const u of [-400.68,-404.22])
    b.box('cement',0xa6a597,u,.49,-2321.84,1.42,.29,.51,.016)
  b.face('paint',[[-397.15,.275,-2328.02],[-397.15,.275,-2326.45],[-395.83,.275,-2326.45],[-395.83,.275,-2328.02]],0x627f9b)

}


function comercioTerraP52Calle116(T,mats,marca){
  const clave=marca+'P52Calle116'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=marca==='BW'?256:1024;c.height=marca==='BW'?256:230
    const g=c.getContext('2d')
    g.textAlign='center';g.textBaseline='middle'
    if(marca==='BuffaloWings'){
      g.fillStyle='#d3c2a6';g.fillRect(0,0,1024,230)
      g.fillStyle='#aa4837';g.font='900 111px Arial, sans-serif'
      g.fillText('BUFFALO',219,122,426);g.fillText('WINGS',814,122,387)
      g.beginPath();g.moveTo(507,75);g.bezierCurveTo(477,75,446,49,454,27)
      g.bezierCurveTo(477,44,486,44,511,63);g.bezierCurveTo(536,44,545,44,568,27)
      g.bezierCurveTo(576,49,547,75,519,75);g.lineTo(541,130);g.lineTo(511,190)
      g.lineTo(481,130);g.closePath();g.fill()
    }else if(marca==='BW'){
      g.fillStyle='#aa4038';g.fillRect(0,0,256,256)
      g.fillStyle='#f5ede1';g.font='800 133px Arial, sans-serif';g.fillText('BW',128,137,226)
    }else{
      g.fillStyle='#f2ede1';g.font='700 45px Arial, sans-serif';g.fillText('BARBERÍA',512,47,852)
      g.font='italic 700 126px Georgia, serif';g.fillText('Fidele',512,147,912)
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.44})
  }
  return clave
}

function terrazaBuffaloP52Calle116(b,f,n,T,mats,l){
  f.perfil(0xd3c2a6,l*.246,l*.721,2.58,3.18,.111,.524)
  avisoPepeSierra(b,f,comercioTerraP52Calle116(T,mats,'BuffaloWings'),l*.26,l*.713,2.62,3.14,.557)
  avisoPepeSierra(b,f,comercioTerraP52Calle116(T,mats,'BW'),l*.486,l*.486+.47,1.11,1.58,.144)
  for(const [a,e] of [[.25,.50],[.520,.714]]){
    const v=[f.p(l*a,2.56,.535),f.p(l*a,2.24,1.59),f.p(l*e,2.24,1.59),f.p(l*e,2.56,.535)]
    b.face('solid',v,0x2d3430);b.face('solid',v.slice().reverse(),0x2d3430)
  }
  f.plano('glass',0x536967,l*.25,l*.80,3.41,5.85,.121)
  for(const [a,e] of [[.28,.48],[.606,.792]])
    avisoPepeSierra(b,f,comercioTerraP52Calle116(T,mats,'Fidele'),l*a,l*e,3.87,5.01,.168)
  for(let a=l*.27;a<l*.805;a+=n===2?.93:1.53)
    f.plano('steel',0x586861,a,a+.037,3.38,5.81,.149)
  f.plano('solid',0x384340,l*.084,l*.217,.07,2.29,.147)
  for(let y=.16;y<2.14;y+=.133)f.plano('steel',0x58655f,l*.099,l*.213,y,y+.029,.168)
  b.face('cement',[f.p(l*.084,-.09,.158),f.p(l*.084,.22,1.96),f.p(l*.217,.22,1.96),f.p(l*.217,-.09,.158)],0x9b9c92)
  const marquesina=[f.p(l*.75,2.71,.18),f.p(l*.75,2.36,1.36),f.p(l*.94,2.36,1.36),f.p(l*.94,2.71,.18)]
  b.face('solid',marquesina,0x72574a);b.face('solid',marquesina.slice().reverse(),0x685147)
  f.perfil(0x755b4c,l*.75,l*.94,2.29,2.43,.114,1.24)
  f.perfil(0xdad2c3,l*.767,l*.917,2.90,3.42,.084,.243)
  f.plano('solid',0xa74d42,l*.781,l*.81,3.00,3.34,.365)
  f.plano('solid',0xa74d42,l*.812,l*.903,3.036,3.10,.365)
  f.plano('solid',0xa74d42,l*.825,l*.915,3.20,3.28,.365)
  const centro=l*.075,y=3.23
  const p=(a,r)=>f.p(centro+.56*Math.cos(a)*r,y+.246*Math.sin(a)*r,.190)
  for(let j=0;j<24;j++){
    const a=j*Math.PI/12,e=(j+1)*Math.PI/12
    b.face('solid',[f.p(centro,y,.188),p(e,1),p(a,1)],0xa44742)
    b.face('solid',[p(a,.84),p(e,.84),p(e,.92),p(a,.92)],0xe4ded1)
  }
  f.plano('solid',0xece4d8,centro-.33,centro+.33,y-.029,y+.024,.211)
  f.perfil(0xc6beb0,l*.25,l*.80,3.18,3.31,.097,.47)
  f.plano('glass',0x728982,l*.252,l*.795,3.27,3.93,.56)
  f.plano('steel',0x515f57,l*.251,l*.798,3.90,3.95,.595)
  for(let u=l*.26;u<l*.792;u+=n===2?.88:1.23)
    f.plano('steel',0x515f57,u,u+.028,3.27,3.93,.595)
}

function esquinaTerraP51Calle116(b,[id,pisos,,huella],n,T,altura,mats){
  const terra=id===1540779248,restaurante=id===1074682139,verde=id===221665747,salmón=id===1864398735,casa=id===666077963,bodega=id===1367015576
  const niveles=terra?7:restaurante?2:verde||salmón||casa||bodega?pisos:1
  const tono=terra?0x5a6966:restaurante?0x414139:verde?0xaf775b:salmón?0xb99079:bodega?0x577389:0xe2e1d8
  const paso=3.08,H=niveles*paso+.19
  const ring=terra?huella.flatMap(([x,z],i)=>{
    if(x!==-483.8||z!==-2332.4)return [[x,z]]
    const a=huella[(i+huella.length-1)%huella.length],e=huella[(i+1)%huella.length]
    return [[x+(a[0]-x)*.23,z+(a[1]-z)*.23],[x+(e[0]-x)*.37,z+(e[1]-z)*.37]]
  }):huella
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const base=ring.reduce((a,p)=>a+altura(...p)/ring.length,0)
  const P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.04)),z]
  const bP={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+giro+ring.length)%ring.length],f=frente(bP,A,B),l=f.largo
    if(l<.086)continue
    const ochava=terra&&A[0]>-486&&B[0]<A[0]&&l<5&&A[1]<B[1]
    const calzada=verde||salmón||!terra&&!restaurante?B[0]-A[0]>6:A[0]-B[0]>6
    f.plano('solid',tono,0,l,-.26,H,0)
    if(verde||salmón)for(let y=.20;y<H-.08;y+=n===2?.231:.463)
      f.plano('solid',verde?0xbe987e:0xc5a58e,.03,l-.036,y,y+.014,.022)
    if(ochava){
      f.perfil(0x454e4b,.018,l-.019,-.13,H+1.26,.016,.175)
      for(let u=.09;u<l-.09;u+=n===2?.14:.23)
        f.plano('steel',0x545f59,u,u+.025,.06,H+1.22,.195)
      avisoPepeSierra(bP,f,marcaP50PepeSierra(T,mats,'Terra116'),.17,l-.18,H+.091,H+1.11,.226)
      continue
    }
    if(l<2.31)continue
    const galería=terra&&calzada&&l>19&&Math.min(A[1],B[1])>-2347
    if(terra&&A[0]>-487.0&&B[0]>-487.5&&Math.min(A[1],B[1])<-2334){
      f.perfil(0x484f4b,.021,l-.021,.23,H+.29,.013,.19)
      for(let u=.10;u<l-.08;u+=n===2?.12:.21)
        f.plano('steel',0x5a6561,u,u+.031,.33,H+.24,.224)
      f.plano('solid',0xcfcac0,l*.22,l*.30,H-3.13,H-1.28,.257)
      continue
    }
    for(let k=0;k<niveles;k++){
      const y=k*paso+.43
      if(terra){
        f.plano('steel',0x44504f,.09,l-.083,y,y+2.36,.057)
        f.plano('glass',0x587678,.14,l-.13,y+.091,y+2.26,.087)
        f.perfil(0xcac3ad,.030,l-.033,y-.27,y+.029,.021,.16)
        for(let u=.26;u<l-.11;u+=n===2?.98:1.46)
          f.plano('steel',0x4c605b,u,u+.038,y+.07,y+2.28,.104)
        if(k===0&&calzada&&!galería){
          f.perfil(0x8e5e4f,.20,l-.22,2.47,2.84,.026,.46)
          f.plano('solid',0xae775f,l*.21,l*.83,2.71,2.85,.496)
        }
        if(galería&&!k)terrazaBuffaloP52Calle116(bP,f,n,T,mats,l)
      }else if(bodega&&calzada){
        f.plano('solid',0x335878,.08,l-.10,y-.23,y+2.07,.071)
        f.plano('glass',0x526b75,l*.089,l*.92,y+.01,y+1.69,.109)
        for(let u=.29;u<l-.11;u+=n===2?.65:1.04)
          f.plano('steel',0x526875,u,u+.041,y+.03,y+1.68,.142)
      }else if(casa&&calzada&&!k){
        f.perfil(0x3b6383,l*.055,l*.94,.18,2.64,.027,.126)
        f.plano('glass',0x536967,l*.13,l*.85,.34,2.42,.151)
        for(let u=l*.15;u<l*.84;u+=1.12)f.plano('steel',0xc7c8bc,u,u+.041,.35,2.40,.169)
      }else if(restaurante&&calzada){
        if(k===0){
          f.plano('solid',0x2e3430,.09,l-.092,.12,2.53,.072)
          f.plano('glass',0x475651,l*.45,l*.81,.27,2.33,.126)
          for(let u=.43;u<l-.38;u+=.37){
            const y=.81+.24*Math.sin(u*.85),c=[0xb48d54,0x587775,0xb39381][Math.floor(u*4)%3]
            b.rod('solid',c,P(f.p(u,y,.117)),P(f.p(u+.31,y+.40*Math.sin(u*5)+.46,.120)),.045,.030,6)
          }
        }else{
          f.plano('solid',0xc6a14f,.13,l-.14,y-.24,y+2.18,.072)
          f.plano('glass',0x56625a,l*.32,l*.64,y+.043,y+1.91,.122)
          for(let u=.41;u<l-.25;u+=1.27)
            f.plano('solid',0x493f34,u,u+.11,y-.19,y+2.24,.146)
        }
      }else if(!restaurante){
        const N=Math.max(1,Math.round(l/3.29)),w=l/N
        for(let j=0;j<N;j++){
          const a=j*w+.28,e=(j+1)*w-.27
          if(e-a<.22)continue
          f.plano('steel',0x5d6057,a,e,y,y+1.79,.057)
          f.plano('glass',0x576662,a+.044,e-.042,y+.062,y+1.74,.081)
          if((verde||salmón)&&k>0&&calzada){
            f.perfil(tono,a-.12,e+.13,y-.33,y+.11,.032,.62)
            f.plano('steel',0x555d53,a-.08,e+.10,y+.54,y+.596,.652)
            for(let u=a-.061;u<e+.09;u+=n===2?.17:.27)
              f.plano('steel',0x555d53,u,u+.026,y+.09,y+.56,.649)
          }
        }
      }
    }
    if(terra&&calzada&&l>7){
      f.plano('solid',0x404b46,.035,l-.038,H-.03,H+.88,.071)
      for(let u=.10;u<l-.08;u+=n===2?.14:.23)
        f.plano('steel',0x515c56,u,u+.034,H-.008,H+.897,.095)

    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa4a69a)
  }
  if(restaurante){
    const q=(x,y,z)=>P([x,y,z])
    const frente=-2336.06,fondo=-2344.34,x=-459.92,w=3.31
    for(const d of [-1,1]){
      const v=[q(x,H+1.98,frente),q(x,H+1.98,fondo),q(x+d*w,H+.14,fondo),q(x+d*w,H+.14,frente)]
      b.face('solid',v,0x42453e);b.face('solid',v.slice().reverse(),0x42453e)
      b.rod('solid',0x54473a,q(x+d*w,H+.13,frente),q(x,H+1.96,frente),.081,.081,8)
      b.rod('solid',0x51453a,q(x+d*w,.19,frente-.17),q(x+d*w,H+.13,frente-.17),.105,.105,8)
    }
    b.rod('solid',0x55473a,q(x-w,H+.13,frente),q(x+w,H+.13,frente),.075,.075,8)
    b.rod('solid',0x55473a,q(x,H+.13,frente),q(x,H+1.93,frente),.077,.077,8)
  }
  if(!terra&&!restaurante&&!salmón&&!bodega){
    const [x,z]=ring.reduce(([a,b],[x,z])=>[a+x/ring.length,b+z/ring.length],[0,0])
    const W=verde?5.8:restaurante?4.25:7.48,D=verde?6.45:restaurante?4.78:3.82,c=verde?0x62765e:casa?0x98604d:0x494c48
    for(const d of [-1,1]){
      const v=[P([x-W,H+.04,z+d*D]),P([x-W,H+1.91,z]),P([x+W,H+1.91,z]),P([x+W,H+.04,z+d*D])]
      b.face('solid',v,c);b.face('solid',v.slice().reverse(),c)
      const e=[P([x+d*W,H+.04,z-D]),P([x+d*W,H+1.91,z]),P([x+d*W,H+.04,z+D])]
      b.face('solid',e,c);b.face('solid',e.slice().reverse(),c)
    }
  }
}

function bordeTerraP51Calle116(b,n,T,mats){
  const p=(x,y,z)=>[x,y,z-.14*(x+468)]
  for(const [a,e] of [[-500.8,-487.3],[-459.9,-452.1]]){
    b.face('paving',[p(a,.275,-2330.08),p(a,.275,-2328.98),p(e,.275,-2328.98),p(e,.275,-2330.08)],0xa7715c,
      [0,0,0,.57,(e-a)*.60,.57,(e-a)*.60,0])
  }
  for(const x of [-492.91,-491.91,-490.86]){
    for(const d of [-.25,.25])b.rod('steel',0x747e74,p(x+d,.24,-2328.5),p(x+d,.89,-2328.5),.034,.034,8)
    b.rod('steel',0x747e74,p(x-.25,.89,-2328.5),p(x+.25,.89,-2328.5),.035,.035,8)
  }
  pinoP51Calle116(b,-464.42,-2331.34,6.94,n)
  const centro=z=>-467.6+(z+2321.8)*.3221
  for(const lado of [-.14,.14]){
    const q=(z,a)=>[centro(z)+lado+a,.217,z]
    b.face('solid',[q(-2345,-.047),q(-2333.61,-.047),q(-2333.61,.052),q(-2345,.052)],0xcdb454)
  }
  b.face('solid',[[centro(-2334)+.15,.221,-2334],[centro(-2334)+2.03,.221,-2334],
    [centro(-2334)+2.14,.221,-2334.22],[centro(-2334)+.15,.221,-2334.22]],0xd9d8d0)
  for(const [x,z] of [[-486.47,-2330.36],[-464.01,-2335.72]]){
    b.rod('cement',0xa0a297,[x,.25,z],[x,7.62,z],.119,.059,10)
    b.box('steel',0x818a7e,x,6.08,z,.52,.82,.49,.012)
    for(let i=0;i<8;i++){
      const q=u=>[x-4+u*9,7.11-Math.sin(Math.PI*u)*.48,z-.38+u*.63]
      b.rod('steel',0x505951,q(i/8),q((i+1)/8),.016,.016,6)
    }
  }
  const x=-481.92,z=-2328.82
  b.rod('steel',0x808779,[x,.26,z],[x,2.82,z],.036,.035,8)
  const m=señalTerraP51Calle116(T,mats,false)
  if(m)b.face(m,[[x+.23,2.00,z+.028],[x+.23,2.67,z+.028],[x-.23,2.67,z+.028],[x-.23,2.00,z+.028]],0xffffff,[1,0,1,1,0,1,0,0])
  const q=(x,y,z)=>[x,y,z-.216*(x+501)]
  for(const x of [-508.22,-499.41,-491.87]){
    b.box('cement',0x9f9e8f,...q(x,.44,-2329.71),1.33,.41,.69,.216)
    const N=n===2?8:5
    for(let i=0;i<N;i++){
      const a=i*2.39996
      b.rod('solid',0x6a7f56,q(x,.59,-2329.71),q(x+.28*Math.cos(a),.89+.098*(i%3),-2329.71+.25*Math.sin(a)),.087,.023,7)
    }
  }
  for(const [a,e] of [[-513.23,-507.54],[-506.72,-500.85],[-497.55,-493.24]]){
    const z=-2330.25
    b.face('paving',[q(a,.278,z),q(a,.278,z+.56),q(e,.278,z+.56),q(e,.278,z)],0xad7765,
      [0,0,0,.52,(e-a)*.51,.52,(e-a)*.51,0])
  }

}

function pinoP51Calle116(b,x,z,H,n){
  b.rod('solid',0x736a54,[x,.24,z],[x+.052,H,z],.127,.032,8)
  const niveles=[[.24,.18],[.32,.97],[.42,.82],[.52,.70],[.63,.51],[.74,.40],[.86,.21],[1,.015]]
  const N=n===2?13:10
  for(let j=1;j<niveles.length;j++)for(let i=0;i<N;i++){
    const a=i*2*Math.PI/N,e=(i+1)*2*Math.PI/N
    const p=(t,k)=>[x+niveles[k][1]*Math.cos(t),H*niveles[k][0],z+niveles[k][1]*Math.sin(t)]
    const v=[p(a,j-1),p(a,j),p(e,j),p(e,j-1)]
    b.face('solid',v,0x496a4d);b.face('solid',v.slice().reverse(),0x496a4d)
  }
}

function señalTerraP51Calle116(T,mats,peatonal){
  const m=peatonal?'NoPeatónP51PepeSierra':'ParqueaderoTerraP51'
  if(!mats||typeof document==='undefined')return null
  if(!mats[m]){
    const c=document.createElement('canvas');c.width=240;c.height=peatonal?240:320
    const g=c.getContext('2d')
    if(peatonal){
      g.beginPath();g.arc(120,120,113,0,2*Math.PI);g.fillStyle='#f1eee3';g.fill()
      g.fillStyle='#353733';g.beginPath();g.arc(123,65,16,0,2*Math.PI);g.fill()
      g.lineCap='round';g.lineWidth=12;g.strokeStyle='#353733';g.beginPath()
      g.moveTo(117,92);g.lineTo(112,136);g.lineTo(142,172)
      g.moveTo(112,136);g.lineTo(83,174);g.moveTo(117,92);g.lineTo(149,113)
      g.moveTo(117,92);g.lineTo(88,122);g.stroke()
      g.strokeStyle='#b44742';g.lineWidth=18;g.beginPath();g.arc(120,120,106,0,2*Math.PI);g.stroke()
      g.beginPath();g.moveTo(49,49);g.lineTo(191,191);g.stroke()
    }else{
      g.fillStyle='#396890';g.fillRect(0,0,240,320)
      g.fillStyle='#f0eee5';g.textAlign='center';g.textBaseline='middle'
      g.font='700 156px Arial, sans-serif';g.fillText('P',120,119);g.font='700 94px Arial, sans-serif';g.fillText('←',120,233)
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    mats[m]=new T.MeshBasicMaterial({map,alphaTest:.48})
  }
  return m
}

function medianaTerraP51Calle116(b,n,T,mats){
  const x=-461.17,z=-2311.86
  b.rod('steel',0xadb1a5,[x,.22,z],[x,2.83,z],.035,.034,8)
  const m=señalTerraP51Calle116(T,mats,true)
  if(m)b.face(m,[[x-.32,2.10,z-.027],[x-.32,2.74,z-.027],[x+.32,2.74,z-.027],[x+.32,2.10,z-.027]],0xffffff,[1,0,1,1,0,1,0,0])
  pinoP51Calle116(b,-455.21,-2313.48,3.65,n)
  for(const [X,Z] of [[-463.79,-2314.37],[-472.52,-2310.97]]){
    b.box('cement',0xa9a697,X,.45,Z,1.82,.31,.47,-.14)
    for(const a of [-.64,.64])b.box('cement',0x908e83,X+a,.25,Z,.20,.20,.41,-.14)
  }
}
function acerasTerraP52Calle116(b,n){
  const q=(x,y,z)=>[x,y,z-.095*(x+502)]
  for(const [a,e] of [[-513.70,-508.39],[-505.77,-499.82],[-496.72,-491.70]]){
    b.face('paving',[q(a,.28,-2327.70),q(a,.28,-2326.81),q(e,.28,-2326.81),q(e,.28,-2327.70)],0xa97564,
      [0,0,0,.89,e-a,.89,e-a,0])
    b.box('cement',0xa19d8d,...q((a+e)*.50,.40,-2329.56),e-a,.34,.59,-.095)
    for(let x=a+.25;x<e-.13;x+=n===2?.29:.47)
      b.rod('solid',0x6c824e,q(x,.54,-2329.57),q(x+.049,.82,-2329.57),.19,.116,8)
  }
  for(const x of [-506.63,-503.27,-500.13])
    b.rod('steel',0x7e857b,q(x,.25,-2326.72),q(x,.81,-2326.72),.053,.044,8)
}

function separadorP52PepeSierra(b,n){
  const q=(x,y,z)=>[x,y,z-.116*(x+502)]
  for(const [a,e] of [[-512.52,-507.41],[-505.77,-498.82],[-497.03,-491.86]])
    b.face('paving',[q(a,.267,-2304.46),q(a,.267,-2303.82),q(e,.267,-2303.82),q(e,.267,-2304.46)],0xaa7967,
      [0,0,0,.64,e-a,.64,e-a,0])
  pinoP51Calle116(b,-490.61,-2305.63,5.52,n)
  b.rod('steel',0x7b847a,q(-498.74,.27,-2306.4),q(-498.74,2.61,-2306.4),.039,.037,8)
  b.rod('solid',0x9da198,q(-498.74,2.43,-2306.45),q(-498.74,2.43,-2306.36),.252,.252,16)
}

function rótulosP53PepeSierra(T,mats,marca){
  const clave=marca+'P53PepeSierra'
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas');c.width=768;c.height=marca==='Oxxo'?389:180
  const g=c.getContext('2d')
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  if(marca==='Oxxo'){
    if(typeof Path2D==='undefined')return null
    g.scale(768/885.83,389/448.9);g.translate(827.88999-35.43,968.22013-35.45)
    const trazos=[
      ["#ffffff", "M -792.45694,-878.04836 C -792.45694,-907.6486 -768.68375,-931.6666 -739.32839,-931.6666 L 40.118862,-931.6666 C 69.449742,-931.6666 93.247422,-907.6486 93.247422,-878.04836 L 93.247422,-538.88255 C 93.247422,-509.28235 69.449742,-485.28882 40.118862,-485.28882 L -739.32839,-485.28882 C -768.68375,-485.28882 -792.45694,-509.28235 -792.45694,-538.88255 L -792.45694,-878.04836"],
      ["#fbb110", "M -791.84486,-883.45915 C -791.84486,-910.6845 -769.95688,-932.7683 -742.97638,-932.7683 L 44.525842,-932.7683 C 71.506332,-932.7683 93.369832,-910.6845 93.369832,-883.45915 L 93.369832,-881.89222 L -791.84486,-881.89222 L -791.84486,-883.45915"],
      ["#fbb110", "M 93.369832,-534.40212 L 93.369832,-533.17796 C 93.369832,-505.95264 71.506332,-483.86879 44.525842,-483.86879 L -742.97638,-483.86879 C -769.95688,-483.86879 -791.84486,-505.95264 -791.84486,-533.17796 L -791.84486,-534.40212 L 93.369832,-534.40212"],
      ["#e70020", "M -179.20167,-708.84494 C -179.20167,-639.92473 -123.84515,-584.05406 -55.537008,-584.05406 C 12.746642,-584.05406 68.127652,-639.92473 68.127652,-708.84494 C 68.127652,-777.78964 12.746642,-833.66031 -55.537008,-833.66031 C -123.84515,-833.66031 -179.20167,-777.78964 -179.20167,-708.84494 z M -768.80617,-708.84494 C -768.80617,-639.92473 -713.42516,-584.05406 -645.11702,-584.05406 C -576.83337,-584.05406 -521.45236,-639.92473 -521.45236,-708.84494 C -521.45236,-777.78964 -576.83337,-833.66031 -645.11702,-833.66031 C -713.42516,-833.66031 -768.80617,-777.78964 -768.80617,-708.84494 z M 93.369832,-558.02841 L -516.38434,-558.02841 C -505.39138,-565.81407 -495.1574,-576.46426 -483.99306,-590.8359 L -421.87918,-670.82253 L -394.75179,-636.22776 L -364.564,-676.74746 L -390.95689,-710.6567 L -327.74126,-792.08783 C -307.66504,-817.91761 -346.0547,-848.27679 -366.13092,-822.44701 L -422.00159,-750.46639 L -478.80262,-823.40185 C -498.90333,-849.15818 -537.21955,-818.72556 -517.11884,-792.94475 L -452.92388,-710.63222 L -522.38273,-621.19508 C -547.0618,-589.41588 -571.6919,-560.28087 -620.58485,-558.02841 L -791.84486,-558.02841 L -791.84486,-858.26593 L -185.29799,-858.26593 C -195.72783,-850.57821 -205.57008,-840.27078 -216.24475,-826.51122 L -278.33416,-746.54908 L -305.48603,-781.11936 L -335.64934,-740.59966 L -309.25644,-706.7149 L -372.49656,-625.28377 C -392.5483,-599.45399 -354.15864,-569.09482 -334.10689,-594.9246 L -278.21174,-666.88073 L -221.41071,-593.96975 C -201.31,-568.18894 -162.99379,-598.62156 -183.0945,-624.40238 L -247.28946,-706.73939 L -177.83061,-796.15205 C -155.15916,-825.38499 -132.5122,-852.36548 -91.037651,-858.26593 L 93.369832,-858.26593 L 93.369832,-558.02841 z M -129.57422,-708.84494 C -129.57422,-750.12362 -96.423961,-783.56768 -55.537008,-783.56768 C -14.650058,-783.56768 18.475712,-750.12362 18.475712,-708.84494 C 18.475712,-667.59075 -14.650058,-634.14669 -55.537008,-634.14669 C -96.423961,-634.14669 -129.57422,-667.59075 -129.57422,-708.84494 z M -719.15423,-708.84494 C -719.15423,-750.12362 -686.00397,-783.56768 -645.11702,-783.56768 C -604.25456,-783.56768 -571.1043,-750.12362 -571.1043,-708.84494 C -571.1043,-667.59075 -604.25456,-634.14669 -645.11702,-634.14669 C -686.00397,-634.14669 -719.15423,-667.59075 -719.15423,-708.84494"]
    ]
    for(const [color,trazo] of trazos){g.fillStyle=color;g.fill(new Path2D(trazo))}
  }else if(marca==='Klim'){
    g.fillStyle='#e7a13f';g.fillRect(0,0,768,180)
    g.strokeStyle='#242420';g.lineWidth=7
    g.beginPath();g.moveTo(119,25);g.lineTo(665,25);g.quadraticCurveTo(688,25,680,48)
    g.lineTo(650,137);g.quadraticCurveTo(638,156,617,156);g.lineTo(78,156)
    g.quadraticCurveTo(53,156,63,132);g.lineTo(91,46);g.quadraticCurveTo(98,25,119,25);g.stroke()
    g.fillStyle='#242420';g.font='italic 900 125px Arial, sans-serif'
    g.textAlign='center';g.textBaseline='middle';g.fillText('KLIM',377,92,553)
  }else{
    g.textAlign='center';g.textBaseline='middle'
    g.fillStyle='#eef0e7';g.fillRect(0,0,768,180)
    g.font='900 77px Nunito, Arial, sans-serif'
    const colores=['#528581','#db8e52','#ad78a1','#7f9a57','#516f93']
    for(const [i,l] of [...'Little Explorers'].entries()){
      g.fillStyle=colores[i%colores.length];g.fillText(l,70+i*42,88+4*Math.sin(i*1.3),53)
    }
    for(const [x,y,c] of [[127,135,'#d8a75a'],[646,128,'#729e88'],[685,49,'#ad7c9a']]){
      g.fillStyle=c;g.beginPath();g.arc(x,y,11,0,Math.PI*2);g.fill()
    }
  }
  mats[clave]=new T.MeshBasicMaterial({map})
  return clave
}

function esquinasP53PepeSierra(b,[id,pisos,,ring],n,T,altura,mats){
  const norte=id===1610419966,trasera=id===2041421901
  const tono=norte?0xc9c1a9:trasera?0xa87153:0xb1795b,paso=3.12
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const [mx,mz]=ring.reduce(([x,z],p)=>[x+p[0]/ring.length,z+p[1]/ring.length],[0,0])
  const base=altura(mx,mz),P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.10)),z]
  const B={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const partes=norte?[[1,0,3],[.86,3,4]]:[[1,0,pisos]]
  for(const [escala,k0,k1] of partes){
    const r=ring.map(([x,z])=>[mx+(x-mx)*escala,mz+(z-mz)*escala]),H=k1*paso+.20
    for(let i=0;i<r.length;i++){
      const A=r[i],E=r[(i+giro+r.length)%r.length],f=frente(B,A,E),l=f.largo
      if(l<.08)continue
      f.plano('solid',tono,0,l,k0?k0*paso:-.22,H,0)
      if(l<1.85)continue
      const calle=norte?A[0]-E[0]>3.2||E[1]-A[1]>9&&A[0]<-542:E[0]-A[0]>4.2
      if(!norte&&!trasera)for(let y=.24;y<H-.14;y+=n===2?.236:.47)
        f.plano('solid',0xbc987f,.05,l-.05,y,y+.011,.014)
      if(!norte&&!trasera&&calle&&l>10){
        f.plano('solid',0x383e39,.08,l-.08,.24,3.11,.061)
        for(let u=.16;u<l-.45;u+=2.06){
          f.plano('glass',0x45594f,u,Math.min(u+1.95,l-.16),.34,2.69,.092)
          f.plano('steel',0x59615a,u,u+.056,.34,2.75,.122)
        }
        if(id===1884059794)f.plano('solid',0xbda24d,l*.22,l*.318,2.65,2.98,.16)
        if(id===1972986874){
          const a=l*.78,e=l*.964
          f.plano('solid',0x7c817a,a,e,.23,2.62,.136)
          for(let y=.27;y<2.58;y+=.134)f.plano('steel',0x656b65,a+.035,e-.035,y,y+.023,.164)
        }
      }
      for(let k=k0;k<k1;k++){
        if(!norte&&!trasera&&calle&&l>10&&k===0)continue
        const y=k*paso+.52
        if(trasera){
          const nVentanas=Math.max(1,Math.round(l/3.22)),ancho=l/nVentanas
          for(let j=0;j<nVentanas;j++){
            const a=j*ancho+.56,e=(j+1)*ancho-.56
            if(e<=a+.19)continue
            f.plano('steel',0x544e47,a,e,y,y+1.62,.071)
            f.plano('glass',0x566761,a+.05,e-.05,y+.051,y+1.57,.091)
            f.plano('steel',0x65625a,(a+e)*.50-.019,(a+e)*.50+.019,y+.04,y+1.59,.105)
          }
        }else if(norte){
          f.plano('steel',0x474e4a,.11,l-.12,y,y+1.82,.045)
          f.plano('glass',0x506563,.15,l-.16,y+.06,y+1.76,.083)
          for(let u=.35;u<l-.13;u+=n===2?1.09:1.56)
            f.plano('steel',0x515e59,u,u+.043,y+.06,y+1.78,.108)
          f.perfil(tono,.028,l-.03,y-.31,y-.028,.052,calle?.33:.17)
        }else{
          const N=Math.max(1,Math.round(l/3.21)),w=l/N
          for(let j=0;j<N;j++){
            const a=j*w+.20,e=(j+1)*w-.22
            if(e-a<.22)continue
            const remateArco=k===k1-1
            f.plano('steel',0xd1cfc6,a,e,y,y+(remateArco?1.26:1.73),.048)
            f.plano('glass',0x587073,a+.049,e-.051,y+.059,y+(remateArco?1.26:1.672),.075)
            if(remateArco){
              const centro=f.p((a+e)*.5,y+1.26,.076)
              const arco=t=>f.p((a+e)*.5+(e-a-.092)*.5*Math.cos(t),y+1.26+.439*Math.sin(t),.076)
              for(let i=0;i<9;i++)B.face('glass',[centro,arco((i+1)*Math.PI/9),arco(i*Math.PI/9)],0x587073)
              for(let u=0;u<9;u++){
                const p=t=>f.p((a+e)*.50+(e-a)*.5*Math.cos(t),y+1.26+.47*Math.sin(t),.104)
                b.rod('solid',0xd6cabc,P(p(u*Math.PI/9)),P(p((u+1)*Math.PI/9)),.036,.035,7)
              }
            }else if(calle&&k>0&&j%2===0){
              f.perfil(0xe0ddd0,a-.11,e+.109,y-.27,y+.11,.025,1.02)
              f.plano('glass',0xa2aeaa,a-.075,e+.079,y+.13,y+.66,1.071)
              f.plano('solid',0xe3e1d6,a-.087,e+.078,y+.11,y+.327,1.086)
              f.plano('steel',0xd7d7cc,a-.083,e+.072,y+.66,y+.711,1.088)
              for(const u of [a-.076,e+.073]){
                const v=[f.p(u,y+.10,.092),f.p(u,y+.66,.092),f.p(u,y+.66,1.064),f.p(u,y+.10,1.064)]
                B.face('glass',v,0xa2aeaa);B.face('glass',v.slice().reverse(),0xa2aeaa)
              }
            }
          }
        }
      }
      if(!norte&&!trasera&&calle&&l>21){
        for(const centro of [l*.25,l*.76]){
          const sectores=n===2?10:7
          const perfil=(j,y)=>{const t=j/sectores;return f.p(centro+4.55*(t-.5),y,.15+.94*Math.sin(Math.PI*t))}
          for(let k=1;k<k1;k++){
            const y=k*paso
            for(let j=0;j<sectores;j++){
              const panel=(bajo,alto,material,color)=>{
                B.face(material,[perfil(j,bajo),perfil(j,alto),perfil(j+1,alto),perfil(j+1,bajo)],color)
              }
              panel(.24+y,.67+y,'solid',0xe4dfd2)
              panel(.67+y,1.28+y,'glass',0x9eaca9)
              panel(1.28+y,2.65+y,'glass',0x526866)
              if(k===k1-1)panel(2.65+y,H,'solid',0xe4dfd2)
              b.rod('solid',0xe3ddce,P(perfil(j,.65+y)),P(perfil(j,2.66+y)),.038,.037,7)
              b.rod('steel',0xc8cdbe,P(perfil(j,1.26+y)),P(perfil(j+1,1.26+y)),.023,.023,7)
            }
            for(const j of [0,sectores]){
              const v=[perfil(j,.24+y),perfil(j,2.66+y),f.p(centro+4.55*(j/sectores-.5),2.66+y,0),f.p(centro+4.55*(j/sectores-.5),.24+y,0)]
              B.face('solid',v,0xe4dfd2);B.face('solid',v.slice().reverse(),0xe4dfd2)
            }
          }
        }
        f.plano('solid',0xe2dccd,.04,l-.04,H-.21,H,.094)
        for(const u of [l*.30,l*.52]){
          const punto=(j,R=.95)=>f.p(u+Math.cos(j)*R,2.12,.87+Math.sin(j)*R)
          b.rod('steel',0x8f8e7e,P(f.p(u,.24,.87)),P(f.p(u,2.42,.87)),.027,.025,8)
          for(let i=0;i<8;i++){
            const v=[f.p(u,2.43,.87),punto((i+1)*Math.PI/4),punto(i*Math.PI/4)]
            B.face('solid',v,0xe6e4d7);B.face('solid',v.slice().reverse(),0xe6e4d7)
          }
        }
      }
      if(norte&&!k0&&calle&&A[0]>-537&&A[0]<-535&&E[0]<-542){
        f.perfil(0xc53735,.037,l-.037,2.43,2.91,.040,.39)
        for(const y of [2.446,2.862])f.plano('solid',0xe3a741,.061,l-.058,y,y+.035,.446)
        avisoPepeSierra(B,f,rótulosP53PepeSierra(T,mats,'Oxxo'),l*.20,l*.77,2.25,3.39,.470)
        avisoPepeSierra(B,f,rótulosP53PepeSierra(T,mats,'LittleExplorers'),l*.083,l*.90,4.15,5.07,.213)
        f.plano('solid',0xdcb05e,.34,.86,.42,2.02,.146)
        f.plano('solid',0x9b664c,.42,.65,1.08,1.64,.159)
      }
      if(norte&&!k0&&calle&&A[0]>-530&&A[0]<-528&&E[0]<-533){
        f.plano('solid',0x56794d,.11,l-.11,.21,2.68,.123)
        f.plano('glass',0x4a6058,.21,l-.22,.39,2.46,.158)
        avisoPepeSierra(B,f,rótulosP53PepeSierra(T,mats,'Klim'),l*.125,l*.873,2.57,3.26,.308)
      }
      if(norte&&!k0&&calle&&A[0]>-528&&E[0]<-525){
        const a=l*.10,e=l*.88
        const v=[f.p(a,2.98,.07),f.p(a,2.49,1.02),f.p(e,2.49,1.02),f.p(e,2.98,.07)]
        B.face('solid',v,0x282d29);B.face('solid',v.slice().reverse(),0x282d29)
        f.plano('solid',0x303431,a,e,2.31,2.49,1.021)
        const p=(t,r)=>f.p(l*.50+.70*Math.cos(t)*r,2.80+.30*Math.sin(t)*r,1.072)
        for(let j=0;j<20;j++){
          const a=j*Math.PI/10,e=(j+1)*Math.PI/10
          B.face('solid',[f.p(l*.50,2.80,1.071),p(e,1),p(a,1)],0x9f4b46)
          b.rod('solid',0x688163,P(p(a,.94)),P(p(e,.94)),.021,.021,6)
        }
      }
    }
    for(const tri of T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>P([r[i][0],H,r[i][1]])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0xa4aa9f)
    }
  }
}

function plazoletaP53PepeSierra(b,n,T,mats){
  const q=(x,y,z)=>[x,y,z-.087*(x+537)]
  for(const [a,e] of [[-545.11,-541.91],[-539.26,-534.45],[-532.61,-528.39]]){
    for(const [v,w,c] of [[-2326.30,-2325.89,0x999991],[-2325.89,-2323.71,0xab7564],[-2323.71,-2323.32,0x999991]]){
      b.face('paving',[q(a,.275,v),q(a,.275,w),q(e,.275,w),q(e,.275,v)],c,
        [0,0,0,w-v,e-a,w-v,e-a,0])
    }
  }
  for(const [a,e] of [[-532.96,-530.47],[-528.32,-525.81]]){
    b.box('cement',0x9d9a8b,...q((a+e)*.5,.40,-2328.41),e-a,.36,.56,-.087)
    for(let x=a+.26;x<e-.16;x+=n===2?.31:.48){
      const h=.93+.12*Math.sin(x*4.51)
      for(const dz of [-.10,.10])
        b.rod('solid',0x6b834c,q(x,.58,-2328.41),q(x+.07,h,-2328.41+dz),.176,.102,8)
      b.rod('solid',0x778b59,q(x,.66,-2328.41),q(x+.03,h+.22,-2328.41),.137,.065,8)
    }
  }
  const x=-541.02,z=-2324.87
  b.rod('steel',0x80877e,q(x,.27,z),q(x,2.64,z),.039,.034,8)
  const m=señalTerraP51Calle116(T,mats,false)
  if(m)b.face(m,[q(x+.23,1.99,z+.035),q(x+.23,2.64,z+.035),q(x-.23,2.64,z+.035),q(x-.23,1.99,z+.035)],0xffffff,[1,0,1,1,0,1,0,0])
  for(const x of [-530.46,-528.89])b.box('solid',0xd3ad4e,...q(x,.219,-2325.12),1.18,.021,.047,-.087)
}

function marcasP54PepeSierra(T,mats,tipo){
  const clave=tipo+'PepeSierraP54'
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas');c.width=768;c.height=320
  const g=c.getContext('2d')
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=12
  g.textAlign='center';g.textBaseline='middle'
  if(tipo==='ColomBikes'){
    g.fillStyle='#f1efea';g.fillRect(0,0,768,320)
    for(const [x,y,w,h,color] of [
      [83,19,193,66,'#c7b137'],[294,19,155,66,'#172753'],[575,218,122,67,'#a93958']
    ]){
      g.fillStyle=color;g.fillRect(x,y,w,h)
    }
    g.fillStyle='#1b2431';g.font='700 113px Arial, sans-serif'
    g.fillText('COLOM',294,132,427);g.fillText('BIKES',361,231,340)
    g.strokeStyle='#30323a';g.lineWidth=3
    g.beginPath();g.moveTo(593,76);g.lineTo(655,89);g.moveTo(625,82);g.lineTo(618,207)
    g.moveTo(620,171);g.lineTo(637,172);g.stroke()
  }else if(tipo==='MuralVerde'){
    g.fillStyle='#386951';g.fillRect(0,0,768,320)
    for(const [i,x,y,escala] of [[0,160,176,1.04],[1,377,151,1.23],[2,612,181,.99]]){
      g.save();g.translate(x,y);g.scale(escala,escala)
      const silueta=(a,b,w,h,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(a,b,w,h,.04,0,Math.PI*2);g.fill()}
      silueta(0,104,94,49,'#262b27')
      silueta(-3,-8,55,82,'#323638')
      silueta(5,3,43,61,'#d3cec0')
      silueta(-11,-24,35,43,'#9f9d91')
      silueta(-12,-9,9,4,'#373b38');silueta(22,-9,8,4,'#373b38')
      silueta(5,34,14,4,'#44453e')
      if(i===1)silueta(-16,-51,33,15,'#323638')
      g.restore()
    }
  }else if(tipo==='Mercagán'){
    g.strokeStyle='#25211d';g.lineWidth=12
    g.beginPath();g.moveTo(174,144);g.quadraticCurveTo(312,89,485,114);g.stroke()
    g.strokeStyle='#aa2934';g.lineWidth=15
    g.beginPath();g.moveTo(236,111);g.quadraticCurveTo(240,47,247,48)
    g.quadraticCurveTo(271,72,302,27);g.quadraticCurveTo(324,27,335,70);g.stroke()
    g.fillStyle='#28231d';g.font='bold 105px Georgia, serif';g.fillText('merca',315,205,263)
    g.fillStyle='#a82c38';g.fillText('gán',526,205,158)
    g.fillStyle='#28231d';g.font='bold 38px Arial, sans-serif';g.fillText('PARRILLA',281,267,197)
    if(typeof Image==='function'){
      const imagen=new Image()
      imagen.onload=()=>{g.clearRect(0,0,768,320);g.drawImage(imagen,46,3,676,311);map.needsUpdate=true}
      // Forma y tipografía de la carta Pepe Sierra del titular.
      imagen.src='data:image/png;base64,'+[
        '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',
      ].join('')
    }
  }else{
    const carnes=tipo==='CarnesHamburguesas'
    g.fillStyle=carnes?'#f0ece1':'#5d4c3e'
    g.font='bold 95px Georgia, serif'
    g.fillText(carnes?'Carnes & Hamburguesas':'ÁRABE INTERNACIONAL',384,159,716)
  }
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.38})
  return clave
}

function localesP54PepeSierra(b,[id,pisos,,ring],n,T,altura,mats){
  const merca=id===139061574,mixto=id===1845012018,quiosco=id===1822551982
  const tono=merca?0xa47456:mixto?0xe3d9c0:quiosco?0xe6e3d9:0xb17b5e,H=merca?4.48:quiosco?4.57:pisos*3.06
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const [mx,mz]=ring.reduce(([x,z],p)=>[x+p[0]/ring.length,z+p[1]/ring.length],[0,0])
  const base=altura(mx,mz),P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.06)),z]
  const B={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const A=ring[i],E=ring[(i+giro+ring.length)%ring.length],f=frente(B,A,E),l=f.largo
    if(l<.08)continue
    f.plano('solid',tono,0,l,-.21,H,0)
    if(l<2.4)continue
    const calle=A[0]-E[0]>5&&Math.min(A[1],E[1])>-2325
    if(calle||merca&&A[1]-E[1]>5){
      f.plano('steel',0x454943,.13,l-.14,.23,2.95,.031)
      f.plano('glass',0x4a5953,.21,l-.23,.41,2.81,.056)
      for(let u=.48;u<l-.2;u+=1.83)
        f.plano('steel',0x534f43,u,u+.047,.36,2.88,.075)
      f.plano('cement',0x9e9b8d,.063,l-.064,.16,.42,.072)
      if(calle){
        for(const [a,e,color] of [[.46,.73,0xada79a],[.73,1.55,0xad7965],[1.55,1.87,0xb4aea4],[1.87,2.34,0xa67667],[2.34,2.54,0xaaab9e]]){
          const v=[f.p(.13,.267,a),f.p(.13,.267,e),f.p(l-.16,.267,e),f.p(l-.16,.267,a)]
          B.face('paving',v,color,[0,0,0,e-a,l-.29,e-a,l-.29,0])
        }
      }
    }
    if(!calle)continue
    if(merca&&l<9&&A[0]>-574&&E[0]>-574){
      f.plano('solid',0x4b6253,.08,l-.07,2.87,4.43,.092)
      avisoPepeSierra(B,f,marcasP54PepeSierra(T,mats,'MuralVerde'),.11,l-.11,2.91,4.40,.113)
      f.plano('steel',0x555e54,.13,l-.13,2.75,2.83,.126)
      f.plano('steel',0x555e54,.13,l-.13,.37,.43,.096)
    }else if(merca&&l>9){
      const a=.22,e=l-.19
      f.plano('solid',0x332e2a,a,e,3.86,4.35,.092)
      avisoPepeSierra(B,f,marcasP54PepeSierra(T,mats,'CarnesHamburguesas'),a+.47,e-.41,3.51,4.61,.102)
      f.plano('solid',0x977052,l*.30,l*.77,2.56,3.83,.105)
      for(let u=l*.30;u<l*.765;u+=n===2?.126:.210)
        f.plano('solid',0x7d5947,u,u+.032,2.57,3.82,.117)
      avisoPepeSierra(B,f,marcasP54PepeSierra(T,mats,'Mercagán'),l*.297,l*.786,2.67,3.85,.196)
      const cubierta=[f.p(a,2.60,.08),f.p(a,2.20,1.18),f.p(e,2.20,1.18),f.p(e,2.60,.08)]
      B.face('solid',cubierta,0xaf3f40);B.face('solid',cubierta.slice().reverse(),0x943739)
      f.plano('solid',0xa53537,a,e,2.02,2.23,1.19)
      for(const u of [a+.10,e-.10]){
        b.rod('steel',0x5b5850,P(f.p(u,.26,1.18)),P(f.p(u,2.23,1.18)),.033,.033,8)
        b.box('cement',0x918676,...P(f.p(u,.41,1.18)),.75,.35,.35,0)
        b.rod('solid',0x657d4a,P(f.p(u,.62,1.18)),P(f.p(u+.10,.95,1.19)),.220,.087,9)
      }
      f.plano('glass',0xa6b2a0,a+.24,e-.24,.40,.95,1.18)
    }else if(mixto&&l>8){
      const bicicletas=A[0]>-590
      if(bicicletas){
        f.plano('solid',0xb33138,.03,l-.03,2.81,4.14,.11)
        avisoPepeSierra(B,f,marcasP54PepeSierra(T,mats,'ColomBikes'),l*.28,l*.70,2.92,4.04,.122)
        const a=l*.62,p=(y,d)=>P(f.p(a,y,d))
        b.rod('cement',0x88877d,p(.26,2.82),p(4.94,2.82),.113,.084,10)
        b.rod('steel',0x545b54,p(4.74,2.82),p(5.04,3.79),.045,.030,8)
        b.box('steel',0x565c55,...p(5.03,3.79),.34,.12,.23,0)
        b.box('solid',0xd4cdad,...p(4.964,3.79),.27,.026,.17,0)
      }else{
        avisoPepeSierra(B,f,marcasP54PepeSierra(T,mats,'ÁrabeInternacional'),l*.46,l*.97,2.84,3.63,.118)
        f.plano('solid',0x194a71,l*.65,l-.047,.26,2.84,.121)
        f.plano('glass',0x425b61,l*.681,l*.958,.53,2.24,.153)
        for(const u of [l*.685,l*.784,l*.899,l*.951])
          f.plano('steel',0x345367,u,u+.038,.47,2.75,.175)
        f.plano('solid',0xe8e3d8,l*.23,l*.617,.31,2.84,.124)
        f.plano('glass',0x5a6357,l*.256,l*.595,.57,1.94,.162)
        f.plano('solid',0xa54036,l*.239,l*.615,1.94,2.11,.202)
        avisoPepeSierra(B,f,marcasP55PepeSierra(T,mats,'Mercatus9'),l*.237,l*.613,2.12,2.80,.225)
        avisoPepeSierra(B,f,cartelComercioP55PepeSierra(T,mats,false),l*.716,l*.813,.75,1.39,.196)
        for(const u of [l*.26,l*.72]){
          const perfil=t=>f.p(u+.91*Math.cos(t),1.81+.73*Math.sin(t),.105)
          for(let k=0;k<12;k++)
            b.rod('solid',0xc1ac92,P(perfil(k*Math.PI/12)),P(perfil((k+1)*Math.PI/12)),.055,.055,8)
        }
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa0a195)
  }
}

function marcasP55PepeSierra(T,mats,tipo){
  const clave=tipo+'PepeSierraP55'
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas');c.width=768;c.height=180
  const g=c.getContext('2d');g.textAlign='center';g.textBaseline='middle'
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=10
  if(tipo==='Triumph'||tipo==='PizzaHut'){
    g.fillStyle='#eae9e2'
    if(tipo==='Triumph'){
      g.font='bold 47px Arial';g.fillText('BOGOTÁ',638,91,215)
    }
    if(typeof Image==='function'){
      const im=new Image()
      im.onload=()=>{
        if(tipo==='Triumph')g.drawImage(im,18,38,464,102)
        else{
          g.drawImage(im,24,14,720,151)
          g.globalCompositeOperation='source-in'
          g.fillStyle='#f2efea';g.fillRect(0,0,c.width,c.height)
          g.globalCompositeOperation='source-over'
        }
        map.needsUpdate=true
      }
      im.src=tipo==='Triumph'?
        'data:image/png;base64,'+[
          'iVBORw0KGgoAAAANSUhEUgAAAa4AAABeCAYAAAB7EPA3AAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAA',
          'GgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAABrqADAAQAAAABAAAAXgAAAAD+nrnCAAABZGlUWHRYTUw6Y29tLmFkb2JlLnht',
          'cAAAAAAAPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNi4wLjAiPgogICA8cmRm',
          'OlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPgogICAgICA8cmRmOkRl',
          'c2NyaXB0aW9uIHJkZjphYm91dD0iIgogICAgICAgICAgICB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8i',
          'PgogICAgICAgICA8eG1wOkNyZWF0b3JUb29sPkFkb2JlIEltYWdlUmVhZHk8L3htcDpDcmVhdG9yVG9vbD4KICAgICAgPC9yZGY6',
          'RGVzY3JpcHRpb24+CiAgIDwvcmRmOlJERj4KPC94OnhtcG1ldGE+CgQ+9BsAADJrSURBVHgB7Z0HnFXF9cdnlyIIAgKhV0EFFBRF',
          'aQpSVUQsKCoSBKMg1UQxMeZvNJqYxPaxQeyiKbaoKGJHUBEQBKOggnSQJr3tUnZ5/+/v7ru4LFvmvrbv7c75fH7v3nfvlDNn5s6Z',
          'c2buXGMcOQk4CTgJOAk4CaSQBNJSiFfHqpOAk4CTQImVQCgUKvX9cVpaWsimgku9oGyE5MI4CTgJOAnEWgIoqmqkWR1UBkeB0t4f',
          'q/z7wT6wA2xGken8CCrtgjpCIO6Ck4CTgJNAPCWAwpKSOh70Au3BceAYUNr7Y5VfimoTWACmgbkor3UcD6PSLqjDhOH+OAk4CTgJ',
          'xFMCKK0KpN8T/A6cpbyys7NNVlaWOXjwIKqrlHbJOAhV9DJlyphy5cpJLKLN4N/gYZTXCl3wqZRKyS++OzoJOAk4CSRGAuE5LCmt',
          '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'
        ].join(''):
        'data:image/svg+xml;base64,'+[
          'PHN2ZyB3aWR0aD0iMjQyIiBoZWlnaHQ9IjUwIiB2aWV3Qm94PSIwIDAgMjQyIDUwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDov',
          'L3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTIy',
          'Mi4zNyAzNy40MDU1SDIyMy4zNUwyMjQuMjcxIDQwLjAxODFIMjI0LjI5TDIyNS4yMDIgMzcuNDA1NUgyMjYuMTkyVjQwLjgxMDdI',
          'MjI1LjU0OFYzNy45Njk2SDIyNS41MjlMMjI0LjUzNSA0MC44MTA3SDIyNC4wMkwyMjMuMDMxIDM3Ljk2OTZIMjIzLjAxM1Y0MC44',
          'MTA3SDIyMi4zN1YzNy40MDU1Wk0yMTkuMTg4IDM3LjQwNTVIMjIxLjg3VjM3Ljk1NEgyMjAuODUxVjQwLjgxMDdIMjIwLjIwN1Yz',
          'Ny45NTRIMjE5LjE4OFYzNy40MDU1WiIgZmlsbD0iIzIzMUYyMCIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVs',
          'ZT0iZXZlbm9kZCIgZD0iTTE4LjEwNTkgMjYuOTY3OUMxOS41NjExIDI1LjM0MzcgMjIuMTQzNSAyNS42NTY0IDI0LjQwMzEgMjUu',
          'MDI5M0MyOC4zNDc1IDIzLjkzNTkgMzQuNDk4NyAyMS4wNjU2IDM0LjMzMjMgMTYuMDI5M0MzNC4xODQzIDExLjYzNjIgMjkuOTQ3',
          'NSA5LjA1MDEyIDI0Ljk4OTkgOC4zMDE5NkMyMS40OTgzIDIwLjI4MjEgMTUuNjI4MyAzMC45NDg0IDEwLjAyNTEgNDEuMzY2MkM4',
          'LjMzMTQ5IDQ0LjUyMTIgNi42NjY2OSA0OS4xNjU3IDIuMjczNDkgNDkuNTMxQzAuMTAzODkxIDQ3LjY1NjYgMC44Mzc4ODkgNDQu',
          'OTM5NCAxLjE3Mzg5IDQzLjAwMkMyLjE2MzA5IDM3LjM1NDcgNC43OTU0OSAzMS4yMzMxIDcuMTA0MjkgMjYuMzE5MUMxMC4zNDY3',
          'IDE5LjQwMTMgMTQuODI3MSAxMi45MzI5IDE5LjM1MzkgNy45Nzc1OUMxNy4zMTM5IDguMDQxMzQgMTYuMDMzMSA4LjMyNjAxIDE0',
          'LjUyODcgNy4zNzQ1N0MxMy4yMDc5IDEuNTY2OTEgMTkuMjg2MyAwLjMzMTIwMSAyMy40NzQzIDAuMDcwOTg5MUMzMy4xNTM5IC0w',
          'LjUzNDQzNSA0Mi45MDk5IDQuOTgyNTUgNDIuNjY3MSAxNC45NThDNDIuNDcwMyAyMy4wMzc0IDMzLjc4MzEgMjguMzM5NSAyNS41',
          'NzIzIDI5LjAwNTlDMjMuMjY3MSAyOS4xOTUxIDE5LjcxNTkgMjkuNDgzIDE4LjEwNTkgMjYuOTY3OVpNMTYwLjE0MiAxOS43OTc4',
          'QzE2MS42MTQgMTYuOTE3IDE2Mi41OTMgMTQuMzEzNyAxNjQuMTcxIDEwLjc1NTNDMTY0Ljg2NCA5LjE4NzI0IDE2OC43NzEgMi4w',
          'MjYzOSAxNjUuMDYzIDEuMTIxODZDMTY1LjAwNSAxLjEwNTgyIDE2NC44MzcgMS4xMDEwMSAxNjQuNzggMS4xMjE4NkMxNTguNDgg',
          'Mi44OTQ0MyAxNTMuOTY3IDE0Ljk5MjEgMTUwLjA1NSAyMC4wMDc5QzE0NS4yNDUgMTkuODkxNiAxMzkuMzkgMTkuNTA3OSAxMzku',
          'NjM1IDIzLjA0ODdDMTM5LjgzMSAyNS45Mzg3IDE0NC4wNDkgMjYuNTA4NCAxNDYuNDkgMjcuOTE5M0MxNDUuNTkzIDMwLjczNzEg',
          'MTQwLjIxMiA0Mi4wMTczIDE0NC44MDIgNDQuOTE5N0MxNDkuNjE0IDQ3Ljk2MTcgMTUyLjEyMyA0MC44NzYyIDE1My4yMTEgMzcu',
          'ODk1NkMxNTQuNTc0IDM0LjE0ODQgMTU1LjU5NCAzMC44MjA1IDE1Ny4xNzEgMjcuOTk5MUMxNjAuOTY3IDI3LjcyNTMgMTY1LjE1',
          'NSAyNi40MjYyIDE2OC4yNjIgMjYuMzgwOUMxNjcuNDMxIDI5LjY4NjMgMTY1LjU5NSAzNC4yOTE5IDE2Ny41OCAzOC41NjJDMTcx',
          'LjEwNCA0MC44MjkzIDE3My43MyAzOC4zNTI3IDE3NC45NTcgMzYuMDY5N0MxNzYuOTA3IDMyLjQzNzEgMTc3LjIwMSAyNS45Njk1',
          'IDE3OC42NTYgMjMuMDU1NUMxODAuOTI0IDIxLjY5MTUgMTg0LjQ3MyAyMS41MzM5IDE4NS4wMjYgMTguNTY0MUMxODMuNzI1IDE3',
          'LjI4ODMgMTgxLjY5OSAxOC42MDE4IDE3OS45NjkgMTguNTNDMTgwLjQ0MSAxNi4xNDg0IDE4MS42MzEgMTMuNjMyOSAxODIuNDU0',
          'IDExLjE3NzFDMTgzLjI2NCA4Ljc0NzQgMTg0Ljg1NyA1Ljc2ODM5IDE4Mi45MjMgMy4yMzkyNEMxNzguOTkgMy45MDUyMSAxNzcu',
          'MzE0IDcuNDg4ODQgMTc1LjY0NCAxMC4yNzFDMTczLjgwMSAxMy4zMzk0IDE3Mi4zMjcgMTYuNjQ5NiAxNzAuNTEzIDE5LjU5MDlD',
          'MTY3LjAxOSAxOS42MjYyIDE2My44ODYgMTkuOTk3OSAxNjAuMTQyIDE5Ljc5NzhaTTYyLjM4MzEgMi4wNjE2N0M1OC4xMDg3IDAu',
          'NjYyMzgxIDUxLjA1NzkgNC4wMjMwOSA0OC43ODExIDcuMzQzN0M0Ny4zMTkxIDkuNDc2MzIgNDYuODExOSAxMy42NjM4IDQ5LjY0',
          'MDMgMTQuNDQxNkM1My4xOTU5IDE1LjQxNzEgNTUuODgxOSAxMS4zMzExIDU3LjM5MzEgOS42Nzk2QzU5LjcwNTEgNy4xNTQ4NiA2',
          'MS43Mjc5IDUuNDA5NTUgNjIuMzgzMSAyLjA2MTY3Wk0yMjYuNTYxIDguMDk5ODhDMjIzLjA4MyA3LjE5Mjk1IDIyMS42NDcgOS44',
          'NTY0MSAyMTkuNjA5IDEyLjMwMDJDMjE3Ljk2NyAxNC4yNjggMjE2Ljk2NCAxNi4yNTExIDIxNi4wMjQgMTYuNTI2NUMyMTMuNzA1',
          'IDE3LjIxNDkgMjEwLjA3MSAxNS4wNDM4IDIwOC4wOSAxNS42MTg0QzIwNy40MjIgMTUuODA4OCAyMDYuMzM0IDE2LjcxMzcgMjA2',
          'LjMwOCAxNy44NzI5QzIwNi4yMzYgMjAuOTA0NCAyMDkuOTA5IDIxLjM2ODMgMjEyLjg2NCAyMi40NTczQzIxMS41NTIgMjUuMzA1',
          'NiAyMDkuODQyIDI4Ljc4OTggMjA4LjkyNSAzMi42MzU2QzIwOC4wODQgMzYuMTgyNCAyMDcuMTM5IDQxLjM4NjYgMjA5LjExNCA0',
          'NS4xMTVDMjExLjUyNyA0NC43MiAyMTIuMDk3IDQxLjg0NjEgMjEyLjkwNiA0MC4wMzQyQzIxNS42OTggMzMuNzk1MSAyMTguMzE5',
          'IDI3LjMxNTEgMjIxLjgwNyAyMS45NTY1QzIyNy4yOTEgMjEuNTg1NiAyMzIuOTQ3IDIwLjA0MzIgMjM3LjI4MSAxOC45NTAyQzIz',
          'OC44MzcgMTguNTYxNyAyNDEuMDUzIDE4LjcyMDUgMjQxLjYxMiAxNi45OTkyQzI0MC40ODcgMTUuNjYwNSAyMzguMjg0IDE2LjEz',
          'MTIgMjM2LjQ4NiAxNi4xMTI3QzIzMi4yMTcgMTYuMDU3IDIyNy42MTEgMTYuMzYwNSAyMjQuNzEgMTYuMzA2QzIyNS43MyAxNC4x',
          'NDEzIDIyOC42NjQgMTEuNTE0MyAyMjYuNTYxIDguMDk5ODhaTTExMS40NDUgMjguNTExMUMxMTIuNDgxIDI0LjI0NzkgMTE2LjMx',
          'MyAyMi42MTEyIDEyMC42OTUgMjEuNDkxOEMxMjEuODg0IDIxLjU0MzEgMTIwLjE4MSAyMi43NTk2IDEyMC4yOTUgMjMuNDcyNUMx',
          'MjAuMDExIDI0LjI1MjcgMTE5LjU5NiAyNC45MDU4IDExOS42NjQgMjYuMDE2QzExNi45NDcgMjYuODcyOSAxMTUuMDQ3IDI4LjQ4',
          'OTEgMTExLjQ0NSAyOC41MTExWk04OS4yOTY3IDMyLjMxNTdDOTEuODUxNSAzMC4wMDM4IDkzLjkzNDcgMjcuNzUxMyA5Ni44Mzcx',
          'IDI1LjAwMDhDOTguNzk2MyAyMy4xNDEzIDEwNC4wNjkgMTkuOTM5MyAxMDIuNTUzIDE1Ljk2NzZDMTAxLjcyOSAxMy44MTMzIDk3',
          'Ljk4MjMgMTMuMzY0NyA5NS4zMTgzIDEzLjM2MTFDOTEuNTExMSAxMy4zNTc5IDg2LjY1OTkgMTQuNTQxIDgyLjc3MDMgMTQuNDAz',
          'OUM4MS4zOTUxIDE0LjM1NSA4MC4xNTAzIDEzLjIzNDQgNzkuMDk2MyAxNC4wOTMyQzc1LjU0ODcgMjEuNTI5NSA4Ni43NTQzIDIx',
          'LjAzNzEgOTIuMjUxNSAyMC40MzA1Qzg4LjI2NzUgMjQuNzQyNiA4MS4yNDk5IDI3LjM3NTYgNzcuNzc5MSAzMi4yMzExQzc2Ljg3',
          'MDcgMzMuNDk0OCA3NS43MjY3IDM1LjUwODQgNzYuNTM5MSAzNy42MDY5Qzc4LjAyMjcgMzguNzkxNyA3OS43MTE5IDM3Ljk3NyA4',
          'MS4zMzU1IDM3LjkyMTJDODguNzA3NSAzNy42OTU5IDk3LjE1NTEgNDAuMTE4OCAxMDIuNjQxIDM3LjUyMDNDMTAzLjc2MyAzNi45',
          'ODc5IDEwNC40NTkgMzYuMDEzNiAxMDUuNTQxIDM1LjI2OUMxMTIuMjYxIDM3LjQyNjEgMTE3LjAzMSAzMy41OTY3IDEyMC45NDkg',
          'MzEuNDE0N0MxMjMuMzIzIDM0LjYxNDMgMTMzLjAwMyAzNC44MjMyIDEzMy43OTkgMzAuNjU5OEMxMzIuMjcgMjguMDYwOCAxMjgu',
          'MDczIDI5LjUyNzUgMTI3LjI5NyAyNi42NDM1QzEyNi40ODggMjMuNjYwMSAxMzEuNTggMTkuMzc0IDEyOC40IDE2LjE2MjFDMTI3',
          'LjE1NiAxNS4zMDg0IDEyNS43OTcgMTYuNjI3OSAxMjUuMDI3IDE2LjEzMzZDMTE1LjM5NyAxNC45MjU5IDEwNS4zNjYgMjAuMTc3',
          'OSAxMDIuOTI2IDI3LjMxNTFDMTAyLjI3MyAyOS4yMDQzIDEwMi43NCAzMS42MTU2IDEwMy4xMzIgMzMuMjY5NUM5OS4wNDM1IDM0',
          'Ljk2NTEgOTMuNzU5NSAzMi45MjIzIDg5LjI5NjcgMzIuMzE1N1pNNTAuMTU4NyAxNy4yODE1QzQ4Ljg0NjMgMTYuNjc4MSA0OC4y',
          'ODkxIDE3LjA4MjYgNDcuNjc2NyAxNy44MzA4QzQzLjczMTUgMjIuNjE4IDM0Ljc1NTEgMzAuMDcwNCAzNS41NjU1IDM3Ljg3MDdD',
          'MzUuODU5NSA0MC42NjI1IDM3LjQ1OTUgNDQuMjAzNiA0MS4wNDU5IDQzLjAxNTZDNDIuMTAxOSA0Mi4wODAyIDQxLjY3NTkgNDAu',
          'ODIyNSA0Mi4xNzAzIDM5LjYyMkM0NS4wMzk5IDMyLjU4NjcgNTMuMzQwNyAyNy42NTU1IDUwLjE1ODcgMTcuMjgxNVpNNzYuNzI1',
          'OSAxOS40NjNDNzMuNDg3MSAxOC4zMDM5IDY4LjAxNTkgMTkuMDQ5NiA2My4xOTcxIDE4Ljc5NjJDNTguODgwMyAxOC41NjQxIDUz',
          'LjI1MjcgMTYuOTg1NiA1My41Mjk5IDIwLjcwODNDNTMuODU1OSAyNS4xMTI3IDYyLjY3MzkgMjQuNjQ4OCA2Ny4yOTAzIDI0LjIx',
          'MDZDNjQuMDQxMSAyNy4yMjM3IDYwLjE5NTEgMzAuMTQ1OCA1Ni41MjIzIDMzLjIwODJDNTMuMzE0MyAzNS44Nzk2IDQ3LjQ3ODcg',
          'MzkuMDQ4MyA0OS4wNzE5IDQ1LjA1OEM1Mi42NzE5IDQ3LjEwNDkgNTYuOTQxNSA0NS4wNDc2IDYxLjY5MjcgNDQuODY4NEM3MC42',
          'NDI3IDQ0LjUzNzIgNzguMjgzNSA0Ny4yMjAzIDg2LjgxMTUgNDYuNDc1OEM5MC4xNDIzIDQ2LjE4MTkgOTUuMzYzOSA0NS4wNjY5',
          'IDk1LjEwMjcgNDEuNDMwM0M5My4yMTIzIDQwLjMxNzMgOTEuNjEwMyA0MS40ODI4IDg5Ljc5MDMgNDEuNjc1N0M4MS4wMzkxIDQy',
          'LjYwNjcgNzIuNzkyMyAzNy43MDk5IDYyLjgzOTkgMzguMzU1MUM2NS40MDMxIDM1LjY4MjQgNjguNzc3NSAzMy4wMTA1IDcxLjcx',
          'NTEgMzAuMjAwN0M3NC4zOTExIDI3LjYzNzEgNzguMzcyNyAyNC40MDY2IDc2LjcyNTkgMTkuNDYzWk0xODguNjU2IDM1LjMyMTFD',
          'MTg5Ljc5NSAzMS45ODQ5IDE5MS4yMDggMjQuMjc4OCAxODYuNTI2IDIzLjExMDRDMTg0LjkyOSAyMi43MTMxIDE4Mi43MzEgMjMu',
          'MTcyMSAxODEuNTYxIDI0LjIwNThDMTgxLjU2NCAyNS45NTkxIDE4My40OTkgMjUuNTkyNiAxODMuNTA1IDI3LjM0MzZDMTgyLjMw',
          'NyAzMC45MDI3IDE3Ny4yNzMgMzcuNTQ0IDE4MS41ODIgNDEuNTA1M0MxODUuNDUxIDQ1LjA2NDkgMTkxLjgwMSA0MC43ODU2IDE5',
          'My43NTIgMzkuMzI4NkMxOTUuMjQgMzguMjIxNiAxOTYuNTIxIDM2LjcyMDggMTk3LjczNSAzNi41MjMyQzE5OC4xOTMgNDEuMDc0',
          'NyAxOTkuOTM5IDQ0LjIxNDkgMjA0LjAzNCA0NC43OTA2QzIwNS4yNDcgNDMuNDY0MyAyMDQuMjExIDQxLjk1NzUgMjA0LjIyMSA0',
          'MC4yNTU5QzIwNC4yNDMgMzcuNTQ4OCAyMDUuMTY5IDM0LjQxOTggMjA1Ljc2OSAzMS43NjRDMjA2LjM5NiAyOC45NTkgMjA3Ljk5',
          'NyAyNS44NzEzIDIwNS45MDggMjMuMjU5MkMyMDMuNDcxIDIyLjcxNzUgMjAyLjQ0MiAyNC43NjIzIDIwMS4zNjUgMjYuMDU2NUMx',
          'OTcuOTQ2IDMwLjE2NSAxOTQuMjI0IDMzLjMzNTcgMTg4LjY1NiAzNS4zMjExWiIgZmlsbD0iIzIzMUYyMCIvPgo8L3N2Zz4K'
        ].join('')
    }
  }else{
    g.fillStyle='#ede8db';g.fillRect(0,0,768,180)
    g.fillStyle='#a53330';g.fillRect(0,151,768,29)
    g.font='900 105px Arial, sans-serif';g.fillText('MERCATUS9',397,84,668)
  }
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.38})
  return clave
}

function marcasComplementariasP56(T,mats,pizza){
  const clave=pizza?'PizzaHutDiscoPepeSierraP56':'RunningBalboaPepeSierraP56'
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas');c.width=pizza?320:576;c.height=pizza?320:220
  const g=c.getContext('2d')
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=10
  if(pizza){
    g.fillStyle='#ba2d35';g.beginPath();g.arc(160,160,147,0,Math.PI*2);g.fill()
    g.fillStyle='#f0ece1';g.beginPath();g.moveTo(60,178);g.bezierCurveTo(86,159,112,149,127,116)
    g.bezierCurveTo(153,108,168,112,195,101);g.bezierCurveTo(194,117,203,136,215,139)
    g.bezierCurveTo(238,139,246,145,258,149);g.bezierCurveTo(199,157,141,173,68,200);g.closePath();g.fill()
  }else if(typeof Image==='function'){
    const im=new Image()
    im.onload=()=>{
      g.drawImage(im,19,9,538,202)
      g.globalCompositeOperation='source-in';g.fillStyle='#eceae0';g.fillRect(0,0,576,220)
      g.globalCompositeOperation='source-over';map.needsUpdate=true
    }
    im.src='data:image/svg+xml;base64,'+[
      'PHN2ZyB3aWR0aD0iMTE4IiBoZWlnaHQ9IjQ1IiB2aWV3Qm94PSIwIDAgMTE4IDQ1IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDov',
      'L3d3dy53My5vcmcvMjAwMC9zdmciPgo8ZyBjbGlwLXBhdGg9InVybCgjY2xpcDBfNDAyXzEwOTgpIj4KPHBhdGggZD0iTTQwLjAw',
      'MjEgMzYuNTk3NEMzOS41MzkgMzcuMDc5MyAzOC45MDY5IDM3LjQ0MjMgMzguMTA1OCAzNy42ODk1QzM5LjEzODQgMzcuODY3OCAz',
      'OS44Njc1IDM4LjE5OTUgNDAuMjk2MiAzOC42ODc3QzQwLjcyNDkgMzkuMTc1OCA0MC44NjI1IDM5LjkwNDkgNDAuNzEyNCA0MC44',
      'Njg2QzQwLjYxODUgNDEuNTA2OSA0MC40MjEzIDQyLjA1NzYgNDAuMTIxIDQyLjUyMDhDMzkuODIwNiA0Mi45ODM5IDM5LjQwNzUg',
      'NDMuMzY1NiAzOC44Nzg3IDQzLjY3MjJDMzguMzQ5OSA0My45Nzg5IDM3LjY5NTkgNDQuMjAxMSAzNi45MjMxIDQ0LjM0NUMzNi4x',
      'NDcxIDQ0LjQ4ODkgMzUuMjM2NSA0NC41NTc4IDM0LjE5MTQgNDQuNTU3OEgyNi41MjgzTDI4LjYyNzkgMzEuMzA5M0gzNi4yNTAz',
      'QzM4LjAxNTEgMzEuMzA5MyAzOS4yNzYxIDMxLjU4NDcgNDAuMDMwMiAzMi4xMzU0QzQwLjc4NDMgMzIuNjg2MSA0MS4wNTk3IDMz',
      'LjU3MTYgNDAuODU2MyAzNC43OTUxQzQwLjc0NjggMzUuNTE0OCA0MC40NjIgMzYuMTE4NyA0MC4wMDIxIDM2LjU5NzRaTTM0LjYw',
      'MTMgNDIuMDA3NkMzNS40MzA1IDQyLjAwNzYgMzYuMDY4OCA0MS44NzYyIDM2LjUxNjMgNDEuNjEwMkMzNi45NjM3IDQxLjM0NDIg',
      'MzcuMjM2IDQwLjkyMTggMzcuMzMzIDQwLjMzNjdDMzcuNDE0MyAzOS43Nzk3IDM3LjI3NjYgMzkuMzc5MiAzNi45MTM3IDM5LjEz',
      'NTFDMzYuNTUzOCAzOC44OTEgMzUuOTUzMSAzOC43NjkgMzUuMTExMyAzOC43NjlIMzAuNzcxM0wzMC4yNjEzIDQyLjAwNzZIMzQu',
      'NjAxM1pNMzUuMTMwMSAzNi44MzIxQzM1LjQxNDkgMzYuODMyMSAzNS42ODA4IDM2LjgwMDggMzUuOTI0OSAzNi43NDE0QzM2LjE2',
      'OSAzNi42ODE5IDM2LjM4OCAzNi41ODgxIDM2LjU3NTcgMzYuNDY2QzM2Ljc2NjYgMzYuMzQ0IDM2LjkyNjIgMzYuMTkwNyAzNy4w',
      'NTQ1IDM2LjAwNkMzNy4xODI4IDM1LjgyMTQgMzcuMjYxIDM1LjYwMjQgMzcuMjg5MiAzNS4zNDI3QzM3LjM4MyAzNC44MTM5IDM3',
      'LjI2NzMgMzQuNDMyMSAzNi45NDE4IDM0LjIwMDZDMzYuNjE2NCAzMy45NjkgMzYuMTc1MiAzMy44NTMzIDM1LjYxODIgMzMuODUz',
      'M0gzMS41NjNMMzEuMDc0OCAzNi44MjlIMzUuMTMwMVYzNi44MzIxWiIgZmlsbD0iYmxhY2siPjwvcGF0aD4KPHBhdGggZD0iTTQw',
      'LjU1MjQgNDQuNTU0Nkw0OC44ODgzIDMxLjMwNjJINTIuNjU4OEw1Ni43OTU0IDQ0LjU1NDZINTMuMzA5Nkw1Mi41Nzc0IDQyLjEy',
      'OTZINDUuNTI0NUw0NC4wMzUxIDQ0LjU1NDZINDAuNTQ5M0g0MC41NTI0Wk01MS44ODI4IDM5Ljc0NTJMNTAuMjUyNSAzNC40NDc3',
      'TDQ2Ljk5MjEgMzkuNzQ1Mkg1MS44ODI4WiIgZmlsbD0iYmxhY2siPjwvcGF0aD4KPHBhdGggZD0iTTYwLjM0MDYgMzEuMzA5M0g2',
      'My42NDQ5TDYxLjk5MjggNDEuNzg1NEg2OS45NDA2TDY5LjUxNSA0NC41NTc4SDU4LjI0NDFMNjAuMzQwNiAzMS4zMDkzWiIgZmls',
      'bD0iYmxhY2siPjwvcGF0aD4KPHBhdGggZD0iTTg0LjkwMSAzNi41OTc0Qzg0LjQzNzkgMzcuMDc5MyA4My44MDU4IDM3LjQ0MjMg',
      'ODMuMDA0OCAzNy42ODk1Qzg0LjAzNzQgMzcuODY3OCA4NC43NjY0IDM4LjE5OTUgODUuMTk1MSAzOC42ODc3Qzg1LjYyMzggMzku',
      'MTc1OCA4NS43NjE1IDM5LjkwNDkgODUuNjExMyA0MC44Njg2Qzg1LjUxNzQgNDEuNTA2OSA4NS4zMjAzIDQyLjA1NzYgODUuMDE5',
      'OSA0Mi41MjA4Qzg0LjcxOTUgNDIuOTgzOSA4NC4zMDY1IDQzLjM2NTYgODMuNzc3NiA0My42NzIyQzgzLjI0ODggNDMuOTc4OSA4',
      'Mi41OTQ5IDQ0LjIwMTEgODEuODIyIDQ0LjM0NUM4MS4wNDYgNDQuNDg4OSA4MC4xMzU0IDQ0LjU1NzggNzkuMDkwMyA0NC41NTc4',
      'SDcxLjQyNzJMNzMuNTI2OCAzMS4zMDkzSDgxLjE0OTJDODIuOTE0IDMxLjMwOTMgODQuMTc1IDMxLjU4NDcgODQuOTI5MSAzMi4x',
      'MzU0Qzg1LjY4MzIgMzIuNjg2MSA4NS45NTg2IDMzLjU3MTYgODUuNzU1MiAzNC43OTUxQzg1LjY0NTcgMzUuNTE0OCA4NS4zNjA5',
      'IDM2LjExODcgODQuOTAxIDM2LjU5NzRaTTc5LjUwMDIgNDIuMDA3NkM4MC4zMjk0IDQyLjAwNzYgODAuOTY3OCA0MS44NzYyIDgx',
      'LjQxNTIgNDEuNjEwMkM4MS44NjI3IDQxLjM0NDIgODIuMTM0OSA0MC45MjE4IDgyLjIzMTkgNDAuMzM2N0M4Mi4zMTMyIDM5Ljc3',
      'OTcgODIuMTc1NiAzOS4zNzkyIDgxLjgxMjYgMzkuMTM1MUM4MS40NTI4IDM4Ljg5MSA4MC44NTIgMzguNzY5IDgwLjAxMDMgMzgu',
      'NzY5SDc1LjY3MDNMNzUuMTYwMiA0Mi4wMDc2SDc5LjUwMDJaTTgwLjAyOSAzNi44MzIxQzgwLjMxMzggMzYuODMyMSA4MC41Nzk3',
      'IDM2LjgwMDggODAuODIzOCAzNi43NDE0QzgxLjA2NzkgMzYuNjgxOSA4MS4yODY5IDM2LjU4ODEgODEuNDc0NyAzNi40NjZDODEu',
      'NjY1NSAzNi4zNDQgODEuODI1MSAzNi4xOTA3IDgxLjk1MzQgMzYuMDA2QzgyLjA4MTcgMzUuODIxNCA4Mi4xNTk5IDM1LjYwMjQg',
      'ODIuMTg4MSAzNS4zNDI3QzgyLjI4MiAzNC44MTM5IDgyLjE2NjIgMzQuNDMyMSA4MS44NDA4IDM0LjIwMDZDODEuNTE1MyAzMy45',
      'NjkgODEuMDc0MSAzMy44NTMzIDgwLjUxNzIgMzMuODUzM0g3Ni40NjE5TDc1Ljk3MzggMzYuODI5SDgwLjAyOVYzNi44MzIxWiIg',
      'ZmlsbD0iYmxhY2siPjwvcGF0aD4KPHBhdGggZD0iTTEwMS42NzIgMzIuODQ4OUMxMDIuNzc0IDMzLjk5NzMgMTAzLjE0NiAzNS42',
      'OTMyIDEwMi43OTMgMzcuOTMzNkMxMDIuNDM5IDQwLjE3NCAxMDEuNTI4IDQxLjg3IDEwMC4wNjEgNDMuMDE4NEM5OC41OTM0IDQ0',
      'LjE2NjcgOTYuNTY4OSA0NC43MzkzIDkzLjk4NzQgNDQuNzM5M0M5MS40MDU5IDQ0LjczOTMgODkuNTgxNyA0NC4xNjY3IDg4LjQ3',
      'NCA0My4wMTg0Qzg3LjM2NjMgNDEuODcgODYuOTkwOCA0MC4xNzQgODcuMzQ0NCAzNy45MzM2Qzg3LjcxMDUgMzUuNjkzMiA4OC42',
      'MjczIDMzLjk5NzMgOTAuMDk0OCAzMi44NDg5QzkxLjU2MjQgMzEuNzAwNSA5My41ODY5IDMxLjEyNzkgOTYuMTY4MyAzMS4xMjc5',
      'Qzk4Ljc0OTggMzEuMTI3OSAxMDAuNTcxIDMxLjcwMzcgMTAxLjY3MiAzMi44NDg5Wk05Mi4zMzg0IDM0Ljk5ODZDOTEuNTM3MyAz',
      'NS42Nzc2IDkxLjAyNzMgMzYuNjU3IDkwLjgxMTQgMzcuOTMzNkM5MC42MjA1IDM5LjIxMDMgOTAuODIwOCA0MC4xODk3IDkxLjQx',
      'MjIgNDAuODY4N0M5Mi4wMDM2IDQxLjU0NzcgOTMuMDIwNSA0MS44ODg4IDk0LjQ1OTkgNDEuODg4OEM5NS44OTkyIDQxLjg4ODgg',
      'OTcuMDAwNyA0MS41NTA4IDk3LjgwMTcgNDAuODY4N0M5OC42MDI3IDQwLjE4OTcgOTkuMTA2NSAzOS4yMTAzIDk5LjMwOTkgMzcu',
      'OTMzNkM5OS41MjU4IDM2LjY1NyA5OS4zNDEyIDM1LjY3NzYgOTguNzQ5OCAzNC45OTg2Qzk4LjE1ODQgMzQuMzE5NiA5Ny4xNDE1',
      'IDMzLjk3ODUgOTUuNzAyMSAzMy45Nzg1Qzk0LjI2MjcgMzMuOTc4NSA5My4xMzk0IDM0LjMxOTYgOTIuMzM4NCAzNC45OTg2WiIg',
      'ZmlsbD0iYmxhY2siPjwvcGF0aD4KPHBhdGggZD0iTTEwMS43NTcgNDQuNTU0NkwxMTAuMDkzIDMxLjMwNjJIMTEzLjg2M0wxMTgg',
      'NDQuNTU0NkgxMTQuNTE0TDExMy43NzkgNDIuMTI5NkgxMDYuNzI2TDEwNS4yNCA0NC41NTQ2SDEwMS43NTRIMTAxLjc1N1pNMTEz',
      'LjA4NyAzOS43NDUyTDExMS40NTcgMzQuNDQ3N0wxMDguMTk3IDM5Ljc0NTJIMTEzLjA4N1oiIGZpbGw9ImJsYWNrIj48L3BhdGg+',
      'CjxwYXRoIGQ9Ik0yOS4xNTk2IDI3Ljk5MjZMMzAuNzMwNCAxOC4wNzAzSDM2LjMwMDFDMzYuOTMyMiAxOC4wNzAzIDM3LjQ3NjYg',
      'MTguMTM2IDM3LjkzMzUgMTguMjY3NEMzOC4zOTAzIDE4LjM5ODkgMzguNzU2NCAxOC42MDIzIDM5LjAzMTggMTguODc3NkMzOS4z',
      'MDcxIDE5LjE1MyAzOS40OTE3IDE5LjUwMDMgMzkuNTgyNSAxOS45MjI3QzM5LjY3MzIgMjAuMzQ1MSAzOS42NzMyIDIwLjg0NTgg',
      'MzkuNTgyNSAyMS40Mjc4QzM5LjQ1MTEgMjIuMjkxNCAzOS4xMTk0IDIyLjk3MDQgMzguNTkwNiAyMy40NjQ4QzM4LjA2MTggMjMu',
      'OTU5MiAzNy4zNzAyIDI0LjI4MTUgMzYuNTE2IDI0LjQzNDhMMzguMjI0NSAyNy45OTI2SDM2LjYyMjRMMzUuMDMyOCAyNC42MDM4',
      'SDMxLjA5MzNMMzAuNTU4MyAyNy45OTI2SDI5LjE1MzNIMjkuMTU5NlpNMzUuMzU4MiAyMy40NTg2QzM2LjA5MDQgMjMuNDU4NiAz',
      'Ni43MDY5IDIzLjI5OSAzNy4yMDQ0IDIyLjk3NjdDMzcuNzAxOSAyMi42NTQ0IDM4LjAwODYgMjIuMTQxMiAzOC4xMjEyIDIxLjQy',
      'NzhDMzguMjMzOSAyMC43MDUgMzguMDk2MiAyMC4xNjk5IDM3LjcwODIgMTkuODE2M0MzNy4zMjAyIDE5LjQ2NTkgMzYuNzU2OSAx',
      'OS4yOTA2IDM2LjAxNTQgMTkuMjkwNkgzMS45NDEzTDMxLjI4NDIgMjMuNDU4NkgzNS4zNTgyWiIgZmlsbD0iYmxhY2siPjwvcGF0',
      'aD4KPHBhdGggZD0iTTQ0LjI5NTEgMjguMDk5QzQyLjcxOCAyOC4wOTkgNDEuNjE2NiAyNy43NDg1IDQwLjk5MDggMjcuMDQ0NUM0',
      'MC4zNjUgMjYuMzQzNSA0MC4xNjQ3IDI1LjI3MDMgNDAuMzg2OSAyMy44MjQ3TDQxLjMwMzcgMTguMDcwM0g0Mi42OTNMNDEuNzc2',
      'MiAyMy44ODQxQzQxLjYxMzUgMjQuOTAxMSA0MS43NDggMjUuNjU1MiA0Mi4xNzk4IDI2LjE0MzNDNDIuNjExNyAyNi42MzE0IDQz',
      'LjM4MTQgMjYuODc1NSA0NC40OTIyIDI2Ljg3NTVDNDUuNjAzIDI2Ljg3NTUgNDYuNDQ3OSAyNi42MzE0IDQ3LjAzMyAyNi4xNDMz',
      'QzQ3LjYxODEgMjUuNjU1MiA0Ny45OTM2IDI0LjkwMTEgNDguMTU2MyAyMy44ODQxTDQ5LjA3MzIgMTguMDcwM0g1MC40NzgxTDQ5',
      'LjU2MTMgMjMuODI0N0M0OS4zMzYgMjUuMjcwMyA0OC43OTc4IDI2LjM0MzUgNDcuOTQzNiAyNy4wNDQ1QzQ3LjA4OTMgMjcuNzQ1',
      'NCA0NS44NzIxIDI4LjA5OSA0NC4yOTUxIDI4LjA5OVoiIGZpbGw9ImJsYWNrIj48L3BhdGg+CjxwYXRoIGQ9Ik01MC40NTMxIDI3',
      'Ljk5MjZMNTIuMDIzOSAxOC4wNzAzSDUzLjc5NUw1OS4wMjk5IDI2LjQwM0w2MC4zNTY2IDE4LjA3MDNINjEuNzQ1OUw2MC4xNzUx',
      'IDI3Ljk5MjZINTguNDA0MUw1My4xNjkxIDE5LjY1NjdMNTEuODU4MSAyNy45OTI2SDUwLjQ1MzFaIiBmaWxsPSJibGFjayI+PC9w',
      'YXRoPgo8cGF0aCBkPSJNNjEuODQ1NyAyNy45OTI2TDYzLjQxNjUgMTguMDcwM0g2NS4xODc1TDcwLjQyMjUgMjYuNDAzTDcxLjc1',
      'MjMgMTguMDcwM0g3My4xNDE2TDcxLjU2NzcgMjcuOTkyNkg2OS43OTY2TDY0LjU2MTcgMTkuNjU2N0w2My4yNTA3IDI3Ljk5MjZI',
      'NjEuODQ1N1oiIGZpbGw9ImJsYWNrIj48L3BhdGg+CjxwYXRoIGQ9Ik03My4yMzg4IDI3Ljk5MjZMNzQuODEyNyAxOC4wNzAzSDc2',
      'LjIxNDVMNzQuNjQzNyAyNy45OTI2SDczLjIzODhaIiBmaWxsPSJibGFjayI+PC9wYXRoPgo8cGF0aCBkPSJNNzYuMzE0NSAyNy45',
      'OTI2TDc3Ljg4NTIgMTguMDcwM0g3OS42NTYzTDg0Ljg5MTIgMjYuNDAzTDg2LjIyMTEgMTguMDcwM0g4Ny42MTA0TDg2LjAzNjQg',
      'MjcuOTkyNkg4NC4yNjU0TDc5LjAzMDUgMTkuNjU2N0w3Ny43MTk0IDI3Ljk5MjZINzYuMzE0NVoiIGZpbGw9ImJsYWNrIj48L3Bh',
      'dGg+CjxwYXRoIGQ9Ik05MC44OTkzIDIwLjE2OTlDOTAuMDYzOSAyMC44MTc3IDg5LjU1MDcgMjEuNzY1OCA4OS4zNTY3IDIzLjAx',
      'NzRDODkuMTUzMyAyNC4yNDcxIDg5LjM3MjQgMjUuMTk4MyA5MC4wMTM4IDI1Ljg2NDhDOTAuNjU1MyAyNi41MzEzIDkxLjcyMjMg',
      'MjYuODY2MSA5My4yMTggMjYuODY2MUM5My4zNzEzIDI2Ljg2NjEgOTMuNTUyOCAyNi44NjYxIDkzLjc1OTMgMjYuODU5OUM5My45',
      'NjkgMjYuODU2NyA5NC4xNzg2IDI2Ljg1MDUgOTQuMzkxNCAyNi44NDQyQzk0LjYwNDIgMjYuODM4IDk0LjgyMDEgMjYuODI4NiA5',
      'NS4wNDIyIDI2LjgxMjlDOTUuMjYxMiAyNi43OTczIDk1LjQ2MTUgMjYuNzg0OCA5NS42NDYxIDI2Ljc3NTRMOTYuMjU2MyAyMi44',
      'ODI4SDk3LjY2MTJMOTYuODUwOCAyNy45NTE5Qzk2LjYzOCAyNy45NzM4IDk2LjM2NTggMjcuOTkyNiA5Ni4wMzQxIDI4LjAxMTRD',
      'OTUuNzAyNSAyOC4wMzMzIDk1LjM1ODMgMjguMDQ4OSA5NC45OTUzIDI4LjA2NDZDOTQuNjMyMyAyOC4wODAyIDk0LjI3ODcgMjgu',
      'MDg5NiA5My45MzQ1IDI4LjA5NTlDOTMuNTg3MiAyOC4xMDIxIDkzLjMwMjUgMjguMTAyMSA5My4wODAzIDI4LjEwMjFDOTEuMDg3',
      'MSAyOC4xMDIxIDg5LjY1NzEgMjcuNjczNCA4OC43OTA0IDI2LjgxMjlDODcuOTIzNiAyNS45NTI0IDg3LjYyMDEgMjQuNjk0NiA4',
      'Ny44NzM1IDIzLjAzNjJDODguMTQ4OSAyMS4zNTkgODguODQwNCAyMC4wOTE3IDg5Ljk0ODEgMTkuMjQzN0M5MS4wNTU4IDE4LjM5',
      'NTggOTIuNTgyOCAxNy45NzAyIDk0LjUyNTkgMTcuOTcwMkM5NC43Mzg3IDE3Ljk3MDIgOTUuMDA0NyAxNy45NzY1IDk1LjMxNzYg',
      'MTcuOTg1OUM5NS42MzM2IDE3Ljk5NTIgOTUuOTU1OSAxOC4wMDc4IDk2LjI4NzYgMTguMDIzNEM5Ni42MTkzIDE4LjAzOTEgOTYu',
      'OTM1MyAxOC4wNTQ3IDk3LjI0MTkgMTguMDcwM0M5Ny41NDU1IDE4LjA4NiA5Ny44MDIgMTguMTA0OCA5OC4wMDU0IDE4LjEyMzVM',
      'OTcuODI0IDE5LjM1OTVDOTcuNjExMiAxOS4zMzc2IDk3LjM0ODMgMTkuMzIyIDk3LjAzODYgMTkuMzA2M0M5Ni43Mjg4IDE5LjI5',
      'MDcgOTYuNDA2NSAxOS4yNzUgOTYuMDc3OSAxOS4yNTk0Qzk1Ljc0NjMgMTkuMjQzNyA5NS40MjA4IDE5LjIzMTIgOTUuMTAxNyAx',
      'OS4yMjE4Qzk0Ljc3OTQgMTkuMjEyNSA5NC41MDQgMTkuMjA2MiA5NC4yNjkzIDE5LjIwNjJDOTIuODU1IDE5LjIwNjIgOTEuNzMx',
      'NyAxOS41Mjg1IDkwLjg5NjIgMjAuMTc2MiIgZmlsbD0iYmxhY2siPjwvcGF0aD4KPHBhdGggZD0iTTI4LjI4OTkgNS4wMzc3OUMy',
      'OC4yODk5IDcuODE5NTIgMjYuMDMzOSAxMC4wNzU2IDIzLjI1MjEgMTAuMDc1NkMyMC40NzA0IDEwLjA3NTYgMTguMjE0NCA3Ljgx',
      'OTUyIDE4LjIxNDQgNS4wMzc3OUMxOC4yMTQ0IDIuMjU2MDUgMjAuNDcwNCAwIDIzLjI1MjEgMEMyNi4wMzM5IDAgMjguMjg5OSAy',
      'LjI1NjA1IDI4LjI4OTkgNS4wMzc3OVoiIGZpbGw9IiNGRjAwMDAiPjwvcGF0aD4KPHBhdGggZD0iTTIzLjEzNjEgMjEuMTM2OUMy',
      'My41NzczIDE4LjE1MTcgMjIuNzI2MiAxNS4yMzU1IDIwLjczMyAxMi45MjYyQzE4LjEzOSA5LjkxOTE4IDEzLjkxMTYgOC4xOTUw',
      'NyA5LjEzOTc5IDguMTk1MDdDNy40NDA3MSA4LjE5NTA3IDUuNzMyMjQgOC40MTQxIDQuMDYxMzIgOC44NDkwNEwzLjk4OTM1IDgu',
      'ODY3ODJMMy42MjAxMiAxMS4yMjA5TDMuOTQ4NjcgMTEuMjM5NkM3LjM5Mzc3IDExLjQ0NjIgMTAuNDAzOSAxMi44MzU1IDEyLjIg',
      'MTUuMDQ3N0MxMy41OTI0IDE2Ljc2MjQgMTQuMTU1NyAxOC44MTgyIDEzLjgzNjUgMjAuOTg5OEMxMy4wNjk5IDI2LjE1NTkgNy4z',
      'ODc1MSAzMC41MDIxIDAuODk0NzEyIDMwLjg4N0wwLjUyMjM1NCAzMC45MDg5TDAuMDAyOTI5NjkgMzQuMjAwN0wwLjU0NDI1NyAz',
      'NC4yMzJDMy45OTI0OCAzNC40Mzg1IDYuOTk5NTEgMzUuODI3OCA4Ljc5NTU5IDM4LjA0QzEwLjE4OCAzOS43NTQ4IDEwLjc1MTMg',
      'NDEuODA3NCAxMC40MzIxIDQzLjk4MjFMMTAuMzQ3NiA0NC41NTE2SDE5LjY3MjJMMTkuNzM0OCA0NC4xMjYxQzIwLjE3NiA0MS4x',
      'NDA5IDE5LjMyNDkgMzguMjI0NyAxNy4zMzE3IDM1LjkxNTRDMTYuMTE0NSAzNC41MDQyIDE0LjUzNDMgMzMuMzc3NyAxMi43MDY5',
      'IDMyLjU3OThDMTguMTkyMiAzMC40ODAyIDIyLjM5NzYgMjYuMTM3MSAyMy4xMzkyIDIxLjEzMDYiIGZpbGw9IiNGRjAwMDAiPjwv',
      'cGF0aD4KPC9nPgo8ZGVmcz4KPGNsaXBQYXRoIGlkPSJjbGlwMF80MDJfMTA5OCI+CjxyZWN0IHdpZHRoPSIxMTgiIGhlaWdodD0i',
      'NDQuNzM5MyIgZmlsbD0id2hpdGUiPjwvcmVjdD4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4K'
    ].join('')
  }
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.38})
  return clave
}

function logoPepeSierraP56(T,mats,qualitas){
  const clave=qualitas?'QualitasPepeSierraP56':'CruzVerdePepeSierraP56'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=896;c.height=198
    const g=c.getContext('2d')
    g.fillStyle=qualitas?'#745477':'#246238';g.fillRect(0,0,896,198)
    g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f4f0e7'
    if(qualitas){
      g.font='700 143px Arial, sans-serif';g.fillText('quálitas.',448,100,793)
    }else{
      g.font='700 105px Arial, sans-serif';g.fillText('Cruz Verde',391,102,677)
      g.fillRect(753,44,101,106);g.fillStyle='#348249'
      g.fillRect(787,57,33,81);g.fillRect(763,82,82,32)
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function edificiosP56PepeSierra(b,[id,pisos,,ring],n,T,altura,mats){
  const qualitas=id===651785828,cruz=id===424183547
  const tono=qualitas?0x75567a:cruz?0xc3b9a3:0xc0a486
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const [cx,cz]=ring.reduce(([a,e],[x,z])=>[a+x/ring.length,e+z/ring.length],[0,0])
  const base=altura(cx,cz),P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.10)),z]
  const B={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const etapas=qualitas?[[1,0,2]]:cruz?[[1,0,5],[.88,5,6]]:[[1,0,6],[.84,6,7]]
  for(const [escala,k0,k1] of etapas){
    const r=ring.map(([x,z])=>[cx+(x-cx)*escala,cz+(z-cz)*escala]),H=k1*3.11+.18
    for(let i=0;i<r.length;i++){
      const A=r[i],E=r[(i+giro+r.length)%r.length],f=frente(B,A,E),l=f.largo
      if(l<.08)continue
      const calle=cruz?E[0]-A[0]>8:A[0]-E[0]>9
      f.plano('solid',tono,0,l,k0?k0*3.11:-.24,H,0)
      if(l<2.28)continue
      if(qualitas){
        const u=calle?l*.17:.20,e=calle?l*.84:l-.24
        f.plano('glass',0x57656a,u,e,.45,2.54,.074)
        f.plano('steel',0xebebdf,u,e,2.45,2.54,.112)
        const ancho=(e-u)/4
        for(let j=0;j<4;j++){
          const a=u+j*ancho+.18,z=u+(j+1)*ancho-.18
          if(z-a<.12)continue
          f.plano('solid',0xe6e6dc,a,z,3.48,5.58,.125)
          f.plano('glass',0x566a68,a+.085,z-.086,3.58,5.48,.151)
          f.plano('solid',0xe8e8dd,(a+z)*.5-.027,(a+z)*.5+.027,3.59,5.49,.164)
        }
        if(calle){
          avisoPepeSierra(B,f,logoPepeSierraP56(T,mats,true),l*.35,l*.69,2.57,3.42,.177)
          const a=l*.05,e=l*.21
          f.perfil(0x4b9690,a,e,.19,2.54,.18,1.389)
          const v=[f.p(a,2.81,.15),f.p(a,2.54,1.51),f.p(e,2.54,1.51),f.p(e,2.81,.15)]
          B.face('steel',v,0x7e8c87);B.face('steel',v.slice().reverse(),0x7e8c87)
          f.plano('glass',0x4d6260,a+.13,e-.12,.48,1.84,1.401)
          b.box('cement',0x595c52,...P(f.p(a-.34,.39,1.09)),.51,.32,.41,0)
          b.rod('solid',0x687c53,P(f.p(a-.34,.56,1.09)),P(f.p(a-.30,.91,1.09)),.165,.085,8)
        }
        continue
      }
      if(!cruz&&calle&&!k0){
        const a=l*.745,e=l-.025
        f.plano('solid',0xa77b5e,a,e,3.11,H,.067)
        for(let y=3.31;y<H-.04;y+=n===2?.25:.48)
          f.plano('solid',0xc0a28a,a+.04,e-.037,y,y+.014,.081)
        for(let k=1;k<k1;k++){
          const y=k*3.11
          f.perfil(0xac9d87,l*.77,l*.925,y+.16,y+.33,.055,.65)
          f.plano('glass',0x647974,l*.78,l*.92,y+.33,y+.99,.671)
          f.plano('steel',0x93998a,l*.78,l*.92,y+.97,y+1.01,.686)
        }
        f.perfil(0xc1ae91,.18,l-.09,3.02,3.18,.060,.59)
        f.plano('solid',0x383c36,l*.34,l*.58,2.05,3.01,.176)
        avisoPepeSierra(B,f,marcasComplementariasP56(T,mats,false),l*.35,l*.57,2.08,2.96,.205)
      }
      for(let k=k0;k<k1;k++){
        const y=k*3.11+.31,a=l*.076,e=l*(cruz?.94:.728)
        f.plano('steel',0x67766c,a,e,y,y+2.42,.059)
        f.plano('glass',cruz?0x45675b:k===0?0x526764:0x3e5658,a+.049,e-.041,y+.11,y+2.34,.086)
        if(!cruz){
          for(const u of [a,e])f.perfil(0xc1b29a,u-.066,u+.066,y+.03,y+2.60,.046,.282)
        }
        for(let u=a+.36;u<e-.10;u+=n===2?1.25:2.02)
          f.plano('steel',0x81877a,u,u+.051,y+.10,y+2.37,.120)
        f.perfil(tono,a-.03,e+.027,y+2.41,y+2.64,.039,cruz?.26:.40)
        if(cruz&&calle&&k>0){
          const desde=l*.54,hasta=l*.965,p=(u,h)=>f.p(u,h,.125+.40*Math.sin(Math.PI*(u-desde)/(hasta-desde)))
          for(let j=0;j<7;j++){
            const u=desde+(hasta-desde)*j/7,U=desde+(hasta-desde)*(j+1)/7
            B.face('glass',[p(u,y+.12),p(u,y+2.32),p(U,y+2.32),p(U,y+.12)],0x496f61)
            b.rod('steel',0xa0a995,P(p(u,y+.15)),P(p(u,y+2.28)),.029,.026,7)
          }
        }
      }
      if(cruz&&calle&&!k0){
        f.plano('solid',0x275a3b,l*.14,l*.87,2.33,3.25,.293)
        avisoPepeSierra(B,f,logoPepeSierraP56(T,mats,false),l*.23,l*.78,2.43,3.17,.322)
      }
      if(calle&&k0)for(let u=.31;u<l-.32;u+=2.42)
        b.rod('steel',0x737e73,P(f.p(u,H,.22)),P(f.p(u,H+.92,.22)),.038,.036,8)
      if(calle&&k0){
        const borde=u=>cruz?.22+.48*Math.sin(Math.PI*u/l):.22
        for(let u=.33;u<l-.32;u+=.80){
          const v=Math.min(u+.80,l-.32)
          b.rod('steel',0x737e73,P(f.p(u,H+.91,borde(u))),P(f.p(v,H+.91,borde(v))),.044,.042,8)
        }
        if(!cruz){
          for(const u of [l*.16,l*.83]){
            b.rod('steel',0x6f786d,P(f.p(u,H,.25)),P(f.p(u,H+1.82,.25)),.051,.047,8)
            b.rod('steel',0x6f786d,P(f.p(u,H+1.83,.38)),P(f.p(u,H+1.83,-1.81)),.046,.046,8)
          }
          for(const d of [.35,-.17,-.72,-1.26,-1.79])
            b.rod('steel',0x757d71,P(f.p(l*.16,H+1.83,d)),P(f.p(l*.83,H+1.83,d)),.038,.038,8)
        }
      }
    }
    for(const tri of T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>P([r[i][0],H,r[i][1]])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0x9ca197)
    }
  }
}

function cartelComercioP55PepeSierra(T,mats,triumph){
  const clave=triumph?'CartelTriumphP55PepeSierra':'PromocionDominosP55PepeSierra'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=triumph?1280:432;c.height=triumph?576:512
    const g=c.getContext('2d')
    g.fillStyle=triumph?'#292f31':'#124874';g.fillRect(0,0,c.width,c.height)
    g.textAlign='center';g.textBaseline='middle';g.fillStyle='#efebdf'
    if(triumph){
      g.font='900 76px Arial, sans-serif';g.fillText('EL ÍCONO BRITÁNICO',640,77,1189)
      g.font='bold 52px Arial, sans-serif';g.fillText('YA ESTÁ EN COLOMBIA',640,151,1175)
      for(const [x,modelo,color] of [[320,'SPEED 400','#a64239'],[960,'SCRAMBLER 400 X','#6e7967']]){
        g.fillStyle='#a1a49d'
        for(const u of [x-116,x+116]){
          g.beginPath();g.arc(u,388,43,0,2*Math.PI);g.fill()
          g.fillStyle='#3e4545';g.beginPath();g.arc(u,388,31,0,2*Math.PI);g.fill();g.fillStyle='#a1a49d'
        }
        g.strokeStyle='#c6c6bd';g.lineWidth=18
        g.beginPath();g.moveTo(x-116,391);g.lineTo(x+14,369);g.lineTo(x+87,294);g.lineTo(x+116,388);g.stroke()
        g.fillStyle=color;g.beginPath();g.moveTo(x-49,319);g.lineTo(x+65,309);g.lineTo(x+55,352)
        g.lineTo(x-24,366);g.closePath();g.fill()
        g.font='900 52px Arial, sans-serif';g.fillStyle='#e6e2d6';g.fillText(modelo,x,495,522)
      }
    }else{
      g.fillStyle='#ad403b';g.fillRect(0,51,432,75)
      g.font='bold 35px Arial, sans-serif';g.fillStyle='#f6eee2';g.fillText('PIZZAS MEDIANAS',216,92,407)
      g.fillStyle='#c7924f';g.beginPath();g.arc(216,247,95,0,2*Math.PI);g.fill()
      g.fillStyle='#af573e';for(const [x,y] of [[201,179],[251,211],[169,241],[229,247],[192,297],[265,289]]){
        g.beginPath();g.arc(x,y,15,0,2*Math.PI);g.fill()
      }
      g.font='900 93px Arial, sans-serif';g.fillStyle='#f6eee2';g.fillText('19.900',216,411,394)
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function salónP55PepeSierra(b,[id,, ,ring],n,T,altura,mats){
  const triumph=id===1822551982,H=triumph?5.74:5.29
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const [x,z]=ring.reduce(([a,e],p)=>[a+p[0]/ring.length,e+p[1]/ring.length],[0,0])
  const base=altura(x,z),P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3)),z]
  const B={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const a=ring[i],e=ring[(i+giro+ring.length)%ring.length],f=frente(B,a,e),l=f.largo
    if(l<.08)continue
    const calle=a[0]-e[0]>6&&Math.min(a[1],e[1])>-2325
    f.plano(triumph||calle?'solid':'clay',triumph?0x313736:0xa76e4e,0,l,-.20,H,0)
    if(!calle)continue
    const inicio=triumph?l*.21:l*.11,fin=l*.95,bandera=H-1.13
    f.perfil(0x252a28,.03,l-.04,bandera,H,.067,triumph?.84:.36)
    f.plano('glass',triumph?0x425b65:0x53625c,inicio,fin,.37,bandera-.056,.141)
    f.plano('solid',0x242926,.06,inicio,.24,bandera,.174)
    for(const u of [inicio,fin])f.plano('steel',0x333935,u-.055,u+.059,.34,bandera,.195)
    for(let u=inicio+1.28;u<fin-.30;u+=1.47)
      f.plano('steel',0x4c5450,u,u+.047,.39,bandera-.081,.192)
    f.plano('steel',0x434a45,inicio,fin,2.67,2.72,.211)
    f.plano('cement',0x827c71,.06,l-.07,.16,.39,.163)
    if(triumph){
      for(let y=bandera+.16;y<H-.09;y+=.16)
        f.plano('steel',0x424846,.10,l-.11,y,y+.022,.858)
      avisoPepeSierra(B,f,marcasP55PepeSierra(T,mats,'Triumph'),l*.19,l*.94,bandera+.09,H-.075,.882)
      f.perfil(0x262b29,.04,l-.04,bandera-.24,bandera-.058,.06,1.16)
      f.plano('solid',0x363b36,l*.22,l*.61,2.46,4.13,.219)
      avisoPepeSierra(B,f,cartelComercioP55PepeSierra(T,mats,true),l*.24,l*.59,2.53,4.06,.241)
      f.perfil(0x383e39,l*.095,l*.142,.23,2.94,.53,.82)
      const u=l*.118
      const tri=[[u-.24,2.71],[u+.23,2.71],[u,2.30]]
      for(let i=0;i<tri.length;i++){
        const [a,y]=tri[i],[e,h]=tri[(i+1)%tri.length]
        b.rod('steel',0xbbc0b6,P(f.p(a,y,.836)),P(f.p(e,h,.836)),.023,.021,7)
      }
      f.plano('steel',0xd0d2cb,u-.11,u+.11,2.58,2.614,.852)
      f.plano('steel',0xd0d2cb,u-.018,u+.018,2.40,2.60,.851)
      const pozo=(j)=>f.p(l*.67+.28*Math.cos(j),.271,2.33+.28*Math.sin(j))
      for(let j=0;j<16;j++){
        const v=[f.p(l*.67,.271,2.33),pozo(j*Math.PI/8),pozo((j+1)*Math.PI/8)]
        B.face('steel',v,0x666b64);B.face('steel',v.slice().reverse(),0x666b64)
      }
      for(const [a,e] of [[.48,.72],[1.14,2.01],[2.06,2.29]]){
        const v=[f.p(.13,.265,a),f.p(.13,.265,e),f.p(l-.14,.265,e),f.p(l-.14,.265,a)]
        B.face('paving',v,a===1.14?0xa8735e:0xa8a397,[0,0,0,e-a,l-.27,e-a,l-.27,0])
      }
    }else{
      f.plano('clay',0xa76e4e,.10,l*.22,.31,bandera,.203)
      avisoPepeSierra(B,f,marcasP55PepeSierra(T,mats,'PizzaHut'),l*.35,l*.82,bandera+.14,H-.12,.385)
      f.perfil(0x232823,l*.092,l*.23,.30,H+.41,.07,.31)
      avisoPepeSierra(B,f,marcasComplementariasP56(T,mats,true),l*.109,l*.216,3.23,4.57,.343)
      for(let u=l*.27;u<=l*.92;u+=.83)
        b.rod('steel',0x555f56,P(f.p(u,2.85,.218)),P(f.p(u,3.44,.218)),.025,.023,8)
      b.rod('steel',0x555f56,P(f.p(l*.26,3.44,.218)),P(f.p(l*.93,3.44,.218)),.030,.030,8)
      const a=l*.30,centro=f.p(a,3.36,.645),disco=(j)=>f.p(a,3.36+.26*Math.sin(j),.645+.26*Math.cos(j))
      b.rod('steel',0x4c4a40,P(f.p(a,3.63,.06)),P(f.p(a,3.63,.645)),.024,.022,8)
      for(let j=0;j<18;j++){
        const v=[centro,disco(j*Math.PI/9),disco((j+1)*Math.PI/9)]
        B.face('solid',v,0xa94139);B.face('solid',v.slice().reverse(),0xa94139)
      }
      b.box('cement',0x414740,...P(f.p(l*.14,.41,1.42)),1.12,.36,.44,-.088)
      for(const u of [l*.12,l*.145,l*.169])
        b.rod('solid',0x647b52,P(f.p(u,.55,1.40)),P(f.p(u+.03,.89,1.42)),.146,.073,8)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x7c7c71)
  }
}

function rejaPepeSierraP56(b){
  const z=-2320.45,a=-637.78,e=-634.25
  b.box('cement',0xd4cfc2,(a+e)*.5,.41,z,e-a,.38,.26,0)
  for(const x of [a,e])b.box('cement',0xcfcabc,x,1.10,z,.24,1.79,.31,0)
  for(let x=a+.14;x<e;x+=.165)
    b.rod('steel',0x3d443e,[x,.54,z],[x,1.92,z],.020,.015,7)
  for(const h of [.65,1.64,1.78])b.rod('steel',0x3d443e,[a,h,z],[e,h,z],.031,.031,8)
  b.rod('cement',0x8a8b7e,[a-.78,.22,z+.94],[a-.78,5.81,z+.94],.105,.075,10)
  b.rod('steel',0x555953,[a-1.04,5.78,z+.94],[a-.48,5.78,z+.94],.038,.038,8)
}

function pinturaP57PepeSierra(T,mats,mural){
  const clave=mural?'MuralAzulPepeSierraP57':'BurgerKingPepeSierraP57'
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas');c.width=mural?640:284;c.height=mural?280:310
  const g=c.getContext('2d')
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  if(mural){
    g.fillStyle='#28587a';g.fillRect(0,0,640,280)
    const paño=(color,...p)=>{
      g.beginPath();g.moveTo(...p[0]);for(const q of p.slice(1))g.lineTo(...q)
      g.closePath();g.fillStyle=color;g.fill()
    }
    paño('#3d7292',[0,207],[141,122],[229,189],[307,97],[392,166],[509,111],[640,150],[640,280],[0,280])
    paño('#7b382e',[196,234],[246,166],[328,153],[406,186],[458,258],[390,280],[187,280])
    paño('#bd542c',[233,147],[239,80],[294,34],[369,50],[404,105],[386,161],[347,190],[273,184])
    paño('#df8852',[259,142],[254,87],[301,61],[357,70],[377,111],[349,157],[298,182])
    paño('#513736',[261,111],[276,102],[298,113],[274,119])
    paño('#513736',[322,111],[337,101],[352,111],[335,120])
    paño('#c96546',[279,145],[329,147],[313,166],[292,164])
  }else if(typeof Image==='function'){
    const im=new Image()
    im.onload=()=>{g.drawImage(im,0,0,284,310);map.needsUpdate=true}
    im.src='data:image/svg+xml;base64,'+[
      'PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4NCjwhLS0gR2VuZXJhdG9yOiBBZG9iZSBJbGx1c3RyYXRvciAx',
      'Ni4wLjMsIFNWRyBFeHBvcnQgUGx1Zy1JbiAuIFNWRyBWZXJzaW9uOiA2LjAwIEJ1aWxkIDApICAtLT4NCjxzdmcgdmVyc2lvbj0i',
      'MS4xIiBpZD0iQnVyZ2VyX0tpbmdfTG9nb18yMDIwIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhs',
      'aW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIg0KCSB4PSIwcHgiIHk9IjBweCIgd2lkdGg9IjU2OS4yMjFweCIgaGVp',
      'Z2h0PSI2MjBweCIgdmlld0JveD0iMCAwIDU2OS4yMjEgNjIwIiBlbmFibGUtYmFja2dyb3VuZD0ibmV3IDAgMCA1NjkuMjIxIDYy',
      'MCINCgkgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+DQo8cGF0aCBmaWxsPSIjRjVFQkRDIiBkPSJNMjg0LjYwOCw2MTBjLTExNy4yMTYs',
      'MC0xODIuMDUyLTkuNjYtMjI0LjI2Mi0zMy41NThDMjkuMzIxLDU1OC44OTgsMTAsNTMyLjQ2MiwxMCw1MDcuNTQ0VjE3Ni43ODIN',
      'CgljMC0zNy4xMjIsMjcuMjA0LTc5LjU3OCw3MC42ODctMTEwLjU5OEMxMTYuOCw0MC41MDQsMTgxLjYzLDEwLDI4NC42MDgsMTBj',
      'MTc5LjI2MSwwLDI3NC42MTQsOTYuODY0LDI3NC42MTQsMTY2Ljc4MlY1MDcuMjgNCgljMCwyNS4xNzEtMTkuMzI2LDUxLjYxMi01',
      'MC42MDQsNjkuMTU1QzQ2Ni42NjcsNjAwLjM0LDQwMS44Myw2MTAsMjg0LjYwOCw2MTAiLz4NCjxwYXRoIGZpbGw9IiNGRjg3MzIi',
      'IGQ9Ik00OTQuMTg4LDU1MC4zMThDNDUzLjI5Miw1NzMuNCwzODMuMTI5LDU4MCwyODYuMDc4LDU4MGMtOTcuMDUsMC0xNjcuMjE0',
      'LTYuNi0yMDguMTA0LTI5LjY4Mg0KCWMtMjQuNTUzLTEzLjgyNC0zNi45NzMtMzIuNjctMzYuOTczLTQ2LjE4NGMwLTcuNjksNC4w',
      'OTMtMTIuMDk2LDEzLjIwNi0xMi4wOTZoNDYzLjczM2M5LjEyLDAsMTMuMjEzLDQuNDA0LDEzLjIxMywxMi4wOTYNCgljMC4wMDYs',
      'MTMuNTE0LTEyLjQyMSwzMi4zNTgtMzYuOTYxLDQ2LjE4NEg0OTQuMTg4IE01MTcuOTQyLDE5Mi4xOTZINTQuMjA4Yy05LjEyLDAt',
      'MTMuMjA2LTQuNzEtMTMuMjA2LTEzLjE4OA0KCUM0MS4wMDIsMTI4Ljc0LDExNi42NjIsNDAsMjg2LjA3OCw0MGMxNjcuODUxLDAs',
      'MjQ1LjA4Miw4OC43NCwyNDUuMDgyLDEzOS4wMDhDNTMxLjE2LDE4Ny40ODYsNTI3LjA2OCwxOTIuMTk2LDUxNy45NDIsMTkyLjE5',
      'Ng0KCUw1MTcuOTQyLDE5Mi4xOTYiLz4NCjxwYXRoIGZpbGw9IiNENjIzMDAiIGQ9Ik0xMzkuNzgsMzk5LjUzMmMtMS40MTYtMi4x',
      'OTYtMS41NjYtMy42MTItMS41NjYtNC4yMzZjMC0xLjcyOCwwLjk0Mi0yLjk4MSwyLjgyNi00LjcxDQoJYzQuNDA1LTQuMDkyLDE1',
      'LjI2NS0xNC4yOTgsMjEuMjQtMjMuNTYzYzQuNTYtNy4wNjcsNi40NDQtMTMuNTA2LDYuNDQ0LTE4Ljg0YzAtMTMuNjY2LTEyLjQy',
      'LTI0LjM1NC0yNS45NTctMjQuMzU0DQoJYy04LjY1MiwwLTE2LjgzLDQuODcyLTIyLjMzMiwxMy44MjRjLTcuMzkzLDExLjkzNC0x',
      'Ni4yMDYsMjUuNzU4LTIxLjg2MywzMS4yNmMtMS40MTcsMS40MTctMi4yMDIsMS43MjktMy4zLDEuNzI5DQoJYy0xLjg5MSwwLTIu',
      'Njc2LTEuMjYtMi42NzYtMy4yOTl2LTE1LjcwM2MwLTE1LjM5MS05LjEyLTI3LjgwNS0yNS42MzktMjcuODA1Yy0xNi42NzQsMC0y',
      'NS42NDUsMTIuNDA4LTI1LjY0NSwyNy44MDV2OTYuNzU2DQoJYzAsMTUuMzksOC45NjQsMjcuODEsMjUuNjQ1LDI3LjgxYzE2LjUx',
      'OSwwLDI1LjYzOS0xMi40MDgsMjUuNjM5LTI3LjgxVjQyNi4xYzAtMS44OSwwLjc4NS0zLjMsMi42NzYtMy4zDQoJYzIuNTIsMCwz',
      'LjE0OSwyLjUxNiwzLjc4LDMuNzdjMy42MTcsOC42NCwxNC4xNDcsMjcuMDEyLDIzLjkwOSwzNy44NTRjNi42MDUsNy4yMjUsMTQu',
      'Nzg0LDExLjc4NCwyMy40MzcsMTEuNzg0DQoJYzE0LjYyOCwwLDI2LjkwNC0xMi43MjYsMjYuOTA0LTI2LjM5NGMwLTguNDc5LTMu',
      'NjI0LTE0Ljc2Mi0xMC41NDItMjIuMjk3Yy04LjgxMy05LjYtMTkuMi0yMi4xNjktMjIuOTgtMjcuOTc4VjM5OS41MzINCgkgTTMz',
      'NS45NSwzMTQuODcyYzI0LjY5NSwwLDQwLjI3MS0xNS43MDgsNDAuMjcxLTM4LjY0YzAtMTQuNjA0LTguODItMjQuNjYtMjYuNDMt',
      'MjQuNjZoLTUuMDI4Yy05LjI4OCwwLTE2LjUyNCw0LjQwNC0xNi41MjQsMTQuMjk4DQoJYzAsOC43OTYsNy43MSwxMy4wMzgsMTMu',
      'NTMsMTMuMDM4YzIuOTg4LDAsNC44ODQsMC45NDIsNC44ODQsMy4xNDRjMCwyLjgyLTMuMyw0LjcxLTcuMDgxLDQuNzENCgljLTEx',
      'LjgwMiwwLTE5LjgyMy04LjMyOS0xOS44MjMtMjMuODhjMC0xNy4yNzQsMTEuMDE3LTIzLjU1LDE5LjUwNy0yMy41NWMxMC4zOCww',
      'LDEyLjExMyw1LjM0LDE5LjM1LDUuMzQNCgljOC4zMzksMCwxNC4wMDQtNi45MTIsMTQuMDA0LTE0LjEzNmMwLTUuMzQtMi4zNjQt',
      'OS40Mi01Ljk4MS0xMi4yNTJjLTYuNjA2LTQuODcyLTE1Ljg4My04LjQ3OC0yOS43MjUtOC40NzgNCgljLTI0LjM5LDAtNDguMTM4',
      'LDE2LjAyLTQ4LjEzOCw1My4wODhDMjg4Ljc1NCwyOTguMzc4LDMxMi41MDksMzE0Ljg3MiwzMzUuOTUsMzE0Ljg3MkwzMzUuOTUs',
      'MzE0Ljg3MiBNNTkuMzk4LDMxMy45M2gyMi4xODgNCgljMjAuOTIyLDAsMzMuNjYtMTMuOTc5LDMzLjY2LTMxLjQxNmMwLTEzLjk4',
      'LTguMzQtMjAuNDE4LTEwLjIyNC0yMS45OWMtMC43OC0wLjYzLTEuNTY2LTEuMjU0LTEuNTY2LTEuODg0DQoJYzAtMC43OCwwLjQ2',
      'OC0xLjA5OCwxLjI2LTIuMDRjMi45ODItMy40NTYsNS45NzEtOC45NTIsNS45NzEtMTYuOTY4YzAtMTguODQtMTIuNzQ0LTI4Ljkw',
      'Mi0zMi41NjMtMjguOTAyaC0xOC43Mg0KCWMtMTIuNDI2LDAtMTguNDAyLDcuMjM2LTE4LjQwMiwxNi45Njh2NjkuMjY0QzQxLjAw',
      'MiwzMDYuNzA2LDQ2Ljk3OCwzMTMuOTMsNTkuMzk4LDMxMy45M0w1OS4zOTgsMzEzLjkzIE02OC42ODYsMjM3Ljc1NA0KCWMwLTIu',
      'MDQsMS4yNjEtMy42MTgsMy45My0zLjYxOGgyLjA0NmM2Ljc2MiwwLDguODE0LDQuNzEsOC44MTQsOC44MDJjMCwzLjc2OC0yLjA0',
      'MSw5LjEwOC04LjgxNCw5LjEwOGgtMi4wNA0KCWMtMi42NzYsMC0zLjkzNy0xLjU2Ni0zLjkzNy0zLjYxMkw2OC42ODYsMjM3Ljc1',
      'NEw2OC42ODYsMjM3Ljc1NCBNNjguNjg2LDI3NC41MWMwLTIuMDQsMS4yNjEtMy42MTgsMy45My0zLjYxOGgyLjgzMw0KCWM3LjU1',
      'NCwwLDkuNzUsNS4wMjIsOS43NSw5LjU4MmMwLDQuMDkyLTIuMjAyLDkuOS05Ljc1LDkuOWgtMi44MjZjLTIuNjc2LDAtMy45Mzct',
      'MS41NzItMy45MzctMy42MThWMjc0LjUxIE00NzAuMTI5LDMxNC43MQ0KCWMxMC4wNjYsMCwxNS41NjktNy41NDIsMTUuNTY5LTE2',
      'Ljk2MnYtMTYuNjVjMC0yLjA0MSwwLjk0Ny0yLjk4MiwyLjUyMS0yLjk4MmMxLjg4NCwwLDIuNTA4LDEuMDk4LDIuODE5LDIuOTgy',
      'DQoJYzEuNDIyLDguMDEsNS4xOTUsMTguODQ2LDkuNDM4LDI0LjM0OGM1LjM1Myw3LjA3NCwxMC4zOCw5LjI3NywxNS40Miw5LjI3',
      'N2M4LjE3MiwwLDE1LjI1OS02LjQ0NSwxNS4yNTktMTQuNDYxDQoJYzAtNS4zNC0yLjIwMi05LjI3LTUuMDM1LTEyLjg3NmMtNS4z',
      'NTItNi43NS04LjY1LTExLjE0Ni0xMC42OS0xNi42NDRjLTAuNDc1LTEuMjYtMC4xNjItMi4zNjQsMS4yNi0zLjQ1Nw0KCWM0Ljg3',
      'OC0zLjc2OCwxMC41NDItMTIuMDk2LDEwLjU0Mi0yNS4yODRjMC0xOS45NS0xNi41MjMtMzEuMjYtMzYuNTA0LTMxLjI2SDQ3Mi45',
      'NmMtMTIuNDI3LDAtMTguNDAxLDcuMjE4LTE4LjQwMSwxNi45NjJ2NzAuMDU2DQoJYzAsOS40Miw1LjUwMiwxNi45NSwxNS41NzYs',
      'MTYuOTVMNDcwLjEyOSwzMTQuNzEgTTQ4My45NywyNDAuNDNjMC0yLjA0LDEuMjYtMy42MjQsMy45MzEtMy42MjRoMi4yMDENCglj',
      'Ni42MTIsMCw4LjY1Miw0LjcxNiw4LjY1Miw4LjgwMmMwLDMuOTMtMi4wNCw5LjEwOC04LjY1Miw5LjEwOGgtMi4yMDFjLTIuNjc3',
      'LDAtMy45MzEtMS41Ni0zLjkzMS0zLjYxMnYtMTAuNjhWMjQwLjQzDQoJIE0yMTEuNTE2LDMyMy44MjRjLTE3LjYxNiwwLTI3LjIx',
      'NywxMy4xODgtMjcuMjE3LDI5LjY4MlY0NDYuNWMwLDE2LjUsOS42MDEsMjkuNjg4LDI3LjIxNywyOS42ODgNCgljMTcuNjE1LDAs',
      'MjcuMjEtMTMuMTkzLDI3LjIxLTI5LjY4OHYtOTIuOTk0QzIzOC43MjYsMzM3LjAyMywyMjkuMTM4LDMyMy44MjQsMjExLjUxNiwz',
      'MjMuODI0IE00OTEuMiwzODQuMjk4aC03LjcwNQ0KCWMtMTMuODQxLDAtMjQuNTM5LDYuNDM4LTI0LjUzOSwyMC41NjhjMCwxMi44',
      'ODIsMTEuNjQxLDE5LjAwOCwyMC4yOTEsMTkuMDA4YzQuMjQ4LDAsNy4yMzYsMS4yNiw3LjIzNiw0LjU1NA0KCWMwLDQuMDgtNS4w',
      'MzQsNi43NS0xMC4zOCw2Ljc1Yy0xNy43NzgsMC0yOS44OTItMTIuMDk2LTI5Ljg5Mi0zNC41NmMwLTI0Ljk3MiwxNi41MTktMzQu',
      'MDgsMjkuMjU2LTM0LjA4DQoJYzE1LjU3NiwwLDE4LjA5LDcuODYsMjguOTQzLDcuODZjMTIuNTgxLDAsMjEuMDc3LTEwLjIxMywy',
      'MS4wNzctMjAuNThjMC03LjY5Mi0zLjQ2MS0xMy42NjQtOC45NjQtMTcuNzQ4DQoJYy05LjYtNy4wNzQtMjQuMDY0LTEyLjI2LTQ0',
      'LjUyLTEyLjI2Yy0zNi42NDgsMC03Mi4zNiwyMy4wODgtNzIuMzYsNzYuODA4YzAsNTEuMzU5LDM1LjcsNzUuMzk2LDcwLjk0NCw3',
      'NS4zOTYNCgljMzYuOTYsMCw2MC40LTIyLjc3NSw2MC40LTU2LjA3NkM1MzAuOTk3LDM5OC45MDIsNTE3Ljc5MiwzODQuMjk4LDQ5',
      'MS4yLDM4NC4yOTggTTQzMS43NCwzMTMuOTNjOC44MiwwLDE1LjczOC01LjE4NCwxNS43MzgtMTQuNjA5DQoJYzAtOS4yNzEtNi45',
      'MjQtMTQuNDU0LTE1LjczMi0xNC40NTRoLTE0LjE1OWMtMi42NywwLTMuOTMxLTEuNTY2LTMuOTMxLTMuNjEydi0yLjk4OGMwLTIu',
      'MDQsMS4yNjEtMy42MTIsMy45MzctMy42MTJoMTAuODU0DQoJYzcuNTU1LDAsMTMuNTMxLTQuNTU0LDEzLjUzMS0xMi41N2MwLTgu',
      'MDA0LTUuOTc3LTEyLjU2NC0xMy41MzEtMTIuNTY0aC0xMC44NThjLTIuNjcxLDAtMy45MzEtMS41NzItMy45MzEtMy42MTh2LTIu',
      'NTE0DQoJYzAtMi4wNCwxLjI2LTMuNjEyLDMuOTM3LTMuNjEyaDE0LjE1M2M4LjgwOSwwLDE1LjczMi01LjE4NCwxNS43MzItMTQu',
      'NjA0YzAtOS4yNzYtNi45MjQtMTQuNDYtMTUuNzMyLTE0LjQ2aC0yOS43MjkNCgljLTEyLjQxOSwwLTE4LjQwMiw3LjIyNC0xOC40',
      'MDIsMTYuOTY4djY5LjI2NWMwLDkuNzM3LDUuOTc3LDE2Ljk2NywxOC40MDIsMTYuOTY3aDI5LjcyOXYwLjAxOWgtMC4wMDcgTTE2',
      'MS40OTQsMzE0LjcxDQoJYzI1LjQ4MiwwLDM5LjAxMi0xNS4yNCwzOS4wMTItMzQuMzkyVjIyNy4zOGMwLTkuNDItNS41MDItMTYu',
      'OTY4LTE1LjU3NS0xNi45NjhjLTEwLjA2OCwwLTE1LjU3LDcuNTQ4LTE1LjU3LDE2Ljk2OHY1MS4yMDQNCgljMCwzLjc2Mi0yLjIw',
      'Miw4LjE2LTcuODY2LDguMTZzLTcuNTYtNC4zOTgtNy41Ni04LjE2VjIyNy4zOGMwLTkuNDItNS42NTgtMTYuOTY4LTE1LjczMS0x',
      'Ni45NjgNCgljLTEwLjA2NywwLTE1LjU3LDcuNTQ4LTE1LjU3LDE2Ljk2OHY1Mi45MzJjMC4wMDcsMTkuMTY1LDEzLjM4MSwzNC4z',
      'OTMsMzguODYyLDM0LjM5M0wxNjEuNDk0LDMxNC43MSBNMjcxLjkyNCwzMTQuNzENCgljOC4xOCwwLDE1LjI2NS02LjQzOCwxNS4y',
      'NjUtMTQuNDU0YzAtNS4zNC0yLjIwMi05LjI3LTUuMDM0LTEyLjg3NmMtNC41Ni01Ljk3LTguNjUyLTExLjE1NC0xMC42OTItMTYu',
      'NjQ0DQoJYy0wLjQ3NC0xLjI2LTAuMTYxLTIuMzY0LDEuMjYxLTMuNDYyYzQuODc4LTMuNzYyLDEwLjU0Mi0xMi4wOSwxMC41NDIt',
      'MjUuMjg0YzAtMTkuOTUtMTYuNTI0LTMxLjI2LTM2LjUwNC0zMS4yNmgtMTcuNzg0DQoJYy0xMi40MiwwLTE4LjQwMiw3LjIyNC0x',
      'OC40MDIsMTYuOTY4djcwLjA1NmMwLDkuNDIsNS41MDksMTYuOTY5LDE1LjU3NiwxNi45NjljMTAuMDY4LDAsMTUuNTc2LTcuNTQ5',
      'LDE1LjU3Ni0xNi45NjlWMjgxLjExDQoJYzAtMi4wNCwwLjk0MS0yLjk4OCwyLjUxNC0yLjk4OGMxLjg5LDAsMi41MTQsMS4wOTgs',
      'Mi44MjYsMi45ODhjMS40MTcsOC4wMDQsNS4xODksMTguODQsOS40MzgsMjQuMzQ4DQoJQzI2MS44NTYsMzEyLjUxNCwyNjYuODg0',
      'LDMxNC43MSwyNzEuOTI0LDMxNC43MUwyNzEuOTI0LDMxNC43MSBNMjQ2LjEyNCwyNTQuNzFoLTIuMjA4Yy0yLjY3NiwwLTMuOTMt',
      'MS41NjYtMy45My0zLjYxMnYtMTAuNjc0DQoJYzAtMi4wNCwxLjI2LTMuNjE4LDMuOTMtMy42MThoMi4yMDJjNi42MTIsMCw4LjY1',
      'Miw0LjcxNiw4LjY1Miw4LjgwMmMwLDMuOTE4LTIuMDQsOS4xMDItOC42NTIsOS4xMDJIMjQ2LjEyNCBNMzYyLjM2OCwzMjMuODI0',
      'DQoJYy0xNi4xOTksMC0yNS4wMDgsMTIuMDktMjUuMDA4LDI3LjMzdjMzLjkyNGMwLDIuODItMC45NDgsNC4wODYtMi42NzYsNC4w',
      'ODZjLTEuMjYsMC0yLjIwMi0wLjc4LTMuMy0yLjk4MmwtMjEuODY0LTQyLjQwMg0KCWMtOC4zNC0xNi4xODItMTYuOTkyLTE5Ljk0',
      'OS0yNi44OTgtMTkuOTQ5Yy0xNi41MTgsMC0yNS42NDQsMTIuNDAyLTI1LjY0NCwyNy45NnY5Ny4wNzRjMCwxNS4yMzksOC44MDgs',
      'MjcuMzMxLDI1LjAwOCwyNy4zMzENCgljMTYuMjA2LDAsMjUuMDA4LTEyLjA5NywyNS4wMDgtMjcuMzMxdi0zMy45MjVjMC0yLjgx',
      'OSwwLjk0OC00LjA5MiwyLjY3Ny00LjA5MmMxLjI2LDAsMi4yMDgsMC43ODYsMy4zLDIuOTg4bDIxLjg2Myw0Mi40MDgNCgljOC4z',
      'NCwxNi4xODIsMTcuMzA1LDE5Ljk1LDI2LjkwNCwxOS45NWMxNi41MTksMCwyNS42NDUtMTIuNDA5LDI1LjY0NS0yNy45NlYzNTEu',
      'MTZjMC0xNS4yNC04LjgxLTI3LjMzLTI1LjAxNS0yNy4zM1YzMjMuODI0Ii8+DQo8L3N2Zz4NCg=='
    ].join('')
  }
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.38})
  return clave
}

function rótuloCartersP58(T,mats){
  const clave='CartersPepeSierraP58'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=1056;c.height=298
    const g=c.getContext('2d')
    g.fillStyle='#efeee7';g.fillRect(0,0,1056,298)
    g.fillStyle='#317faa';g.font='bold 197px "Arial Rounded MT Bold", Arial, sans-serif'
    g.textAlign='center';g.textBaseline='middle';g.fillText("carter’s",528,147,964)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function frentesP57PepeSierra(b,[id,, ,ring],n,T,altura,mats){
  const burger=id===1751027013,mural=id===27506566,residencia=!burger&&!mural
  const paso=3.07,H=residencia?24.76:burger?5.28:6.82,tono=residencia?0xb8aa91:burger?0xa87251:0xd3cbb9
  const f2=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(f2))
  const [cx,cz]=ring.reduce(([x,z],p)=>[x+p[0]/ring.length,z+p[1]/ring.length],[0,0])
  const base=altura(cx,cz),P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.06)),z]
  const B={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const A=ring[i],E=ring[(i+giro+ring.length)%ring.length],f=frente(B,A,E),l=f.largo
    if(l<.08)continue
    const calle=residencia?A[0]-E[0]>10&&Math.max(A[1],E[1])>-2315:E[0]-A[0]>8.5&&Math.max(A[1],E[1])<-2260
    f.plano(burger?'clay':'solid',tono,0,l,-.21,H,0)
    if(l<2.9)continue
    if(residencia){
      f.plano('solid',0x575b54,.05,l-.05,.12,3.34,.085)
      for(let y=3.54;y<H-.13;y+=paso){
        f.plano('solid',0x626a64,l*.055,l*.945,y-.14,y+2.31,.066)
        f.plano('glass',0x5c6c68,l*.08,l*.92,y+.13,y+1.82,.107)
        for(let u=l*.08+.43;u<l*.92;u+=n===2?1.24:1.96)
          f.plano('steel',0xa39f8e,u,u+.038,y+.11,y+1.84,.129)
        f.perfil(tono,l*.041,l*.958,y+2.21,y+2.47,.05,.23)
      }
      if(calle){
        for(const u of [l*.21,l*.49,l*.77]){
          f.perfil(0x555e5a,u-l*.024,u+l*.024,3.30,H-.14,.049,.39)
          f.plano('steel',0x737870,u-.07,u+.086,3.43,H-.25,.415)
        }
        f.perfil(0x676e64,.13,l-.13,.19,.45,.04,.37)
      }
      if(calle)for(const u of [l*.19,l*.36,l*.67,l*.87]){
        const x=u,d=.96
        b.box('cement',0x777b6a,...P(f.p(x,.42,d)),1.41,.36,.65,0)
        for(const a of [-.30,0,.30])
          b.rod('solid',0x688052,P(f.p(x,.56,d)),P(f.p(x+a,.94,d-.08)),.057,.021,8)
      }
    }else if(calle){
      if(burger){
        f.perfil(0x523f35,.065,l-.06,3.12,4.58,.05,.27)
        f.plano('glass',0x4b5952,.28,l-.29,.40,2.91,.086)
        for(let u=.38;u<l-.32;u+=1.48)
          f.plano('steel',0x59564e,u,u+.05,.38,2.96,.121)
        const a=l*.44
        avisoPepeSierra(B,f,pinturaP57PepeSierra(T,mats,false),a-.65,a+.65,3.29,4.68,.309)
        for(const u of [l*.30,l*.69]){
          b.rod('steel',0x625f58,P(f.p(u,.26,1.18)),P(f.p(u,2.44,1.18)),.037,.027,8)
          const anillo=j=>f.p(u+.72*Math.cos(j),2.14,1.18+.72*Math.sin(j))
          for(let j=0;j<10;j++){
            const v=[f.p(u,2.51,1.18),anillo(j*Math.PI/5),anillo((j+1)*Math.PI/5)]
            B.face('solid',v,0xaa3e40);B.face('solid',v.slice().reverse(),0x8e3638)
          }
        }
      }else{
        f.plano('glass',0x525e55,.17,l-.15,.45,2.71,.079)
        for(let u=.48;u<l-.25;u+=2.04)f.plano('steel',0x585d53,u,u+.07,.43,2.75,.103)
        const a=l*.284,e=l-.23
        f.plano('solid',0xe3e1d8,.12,a-.066,.23,6.80,.111)
        f.plano('glass',0x657477,.30,a-.24,.43,2.75,.153)
        avisoPepeSierra(B,f,rótuloCartersP58(T,mats),.25,a-.20,3.60,5.24,.154)
        f.plano('solid',0x75647b,a-.075,a+.041,.19,6.82,.156)
        avisoPepeSierra(B,f,pinturaP57PepeSierra(T,mats,true),a+.06,e,3.26,6.49,.102)
        const frontón=[f.p(a,6.78,.083),f.p((a+e)*.5,8.01,.083),f.p(e,6.78,.083)]
        B.face('solid',frontón,0xcac5b4)
        for(const u of [a,e])
          b.rod('steel',0x747b74,P(f.p(u,6.79,.147)),P(f.p((a+e)*.5,8.02,.147)),.069,.064,8)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(f2,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x8c9083)
  }
}

function rótuloOne116(T,mats){
  const clave='One116PepeSierraP57'
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas');c.width=640;c.height=392
  const g=c.getContext('2d'),map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=10
  if(typeof Image==='function'){
    const im=new Image()
    im.onload=()=>{g.drawImage(im,0,0,640,392);map.needsUpdate=true}
    im.src='data:image/webp;base64,'+[
      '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'
    ].join('')
  }
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.36})
  return clave
}

function hotelOne116(b,[,,,ring],n,T,altura,mats){
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma)),pisos=7,paso=2.86,H=pisos*paso+.27
  const base=altura(-745,-2307),P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3)),z]
  const B={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const A=ring[i],E=ring[(i+giro+ring.length)%ring.length],f=frente(B,A,E),l=f.largo
    if(l<.08)continue
    f.plano('solid',0x4b4e4a,0,l,-.26,H,0)
    const avenida=A[0]-E[0]>9&&Math.min(A[1],E[1])>-2304
    if(l<3.9)continue
    for(let k=0;k<pisos;k++){
      const y=k*paso
      const desde=avenida?k===0?.20:l*.67:l*.075
      const hasta=avenida?k===0?l*.92:l*.963:l*.43
      f.plano('glass',0x495e5d,desde,hasta,y+.42,y+2.45,.072)
      for(let u=desde+.13;u<hasta-.12;u+=n===2?1.09:1.58)
        f.plano('steel',0x69746d,u,u+.046,y+.43,y+2.44,.11)
      f.perfil(0x424741,desde,hasta,y+2.46,y+2.74,.043,.178)
      if(avenida&&k>0)f.plano('solid',0x676962,.14,desde-.12,y+2.37,y+2.403,.026)
    }
    if(avenida){
      f.perfil(0x4c5350,l*.12,l*.56,2.92,H+.24,.07,.277)
      const a=l*.153,e=l*.53
      f.perfil(0xd2cfc0,a-.14,e+.14,H-4.10,H-.47,.279,.371)
      avisoPepeSierra(B,f,rótuloOne116(T,mats),a,e,H-3.90,H-.68,.392)
      f.perfil(0x585d57,l*.36,l*.89,2.87,3.10,.11,.79)
      for(let y=3.29;y<H-.22;y+=.236)f.plano('steel',0x747c76,l*.42,l*.53,y,y+.043,.126)
      const banderas=[[0xdbc64e,0x4d6392,0xa74745],[0xd9ba4e,0xa84842],[]]
      for(const [j,colores] of banderas.entries()){
        const u=l*(.43+.12*j),d=.99
        b.rod('steel',0x626d66,P(f.p(u,.22,d)),P(f.p(u,4.42,d)),.039,.029,9)
        for(const [k,c] of colores.entries()){
          const a=4.30-.90*k/colores.length,e=4.30-.90*(k+1)/colores.length
          const v=[f.p(u,a,d),f.p(u,e,d),f.p(u+.83,e-.07,d+.25),f.p(u+.83,a-.07,d+.25)]
          B.face('solid',v,c);B.face('solid',v.slice().reverse(),c)
        }
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x777d72)
  }
}

function loteMallaP58PepeSierra(b,[,,,ring],n,T){
  const punto=ring.map(([x,z])=>new T.Vector2(x,z))
  for(const tri of T.ShapeUtils.triangulateShape(punto,[])){
    const v=tri.map(i=>[ring[i][0],.251,ring[i][1]]),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('paving',v,0x99907b,v.flatMap(([x,,z])=>[x*.7,z*.7]))
  }
  const giro=Math.sign(T.ShapeUtils.area(punto))
  for(let i=0;i<ring.length;i++){
    const A=ring[i],E=ring[(i+giro+ring.length)%ring.length],f=frente(b,A,E),l=f.largo
    if(l<1.7||A[0]-E[0]<.5&&Math.max(A[1],E[1])<-2315)continue
    f.plano('solid',0x4d775e,.03,l-.03,.28,1.87,.021)
    f.plano('steel',0x65746a,.03,l-.03,1.85,1.92,.046)
    for(let u=.10;u<l-.07;u+=n===2?1.28:1.77)
      b.rod('steel',0x667c6e,f.p(u,.21,.08),f.p(u,1.96,.08),.030,.026,8)
  }
  const x=-711.8,z=-2327.2
  b.box('cement',0xd5cab0,x,2.48,z,6.36,4.96,3.15,-.14)
  b.box('solid',0xa7a497,x,5.02,z,6.59,.12,3.38,-.14)
}

function marcaP59PepeSierra(T,mats,tipo){
  const clave=tipo+'PepeSierraP59'
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas');c.width=960;c.height=tipo==='Emove'?64:192
  const g=c.getContext('2d'),map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=10
  if(typeof Image==='function'){
    const im=new Image()
    im.onload=()=>{
      g.drawImage(im,0,0,c.width,c.height)
      if(tipo==='Farmatodo'){
        g.globalCompositeOperation='source-in';g.fillStyle='#f1f3ec';g.fillRect(0,0,c.width,c.height)
        g.globalCompositeOperation='source-over'
      }
      map.needsUpdate=true
    }
    im.src=tipo==='Emove'?'data:image/jpeg;base64,'+[
      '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'
    ].join(''):tipo==='Patinetas'?'data:image/jpeg;base64,'+[
      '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'
    ].join(''):'data:image/svg+xml;base64,'+[
      'PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iODU2cHgiIGhlaWdodD0iMTY3cHgiIHZp',
      'ZXdCb3g9IjAgMCA4NTYgMTY3IiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6',
      'eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPHRpdGxlPmxvZ29fd2ViX0F6dWxfdmY8L3RpdGxlPgog',
      'ICAgPGcgaWQ9IlBhZ2UtMSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZl',
      'bm9kZCI+CiAgICAgICAgPGcgaWQ9ImxvZ29fd2ViX0F6dWxfdmYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAuMDAwMDAwLCAwLjAw',
      'MDAwMCkiIGZpbGw9IiM0MThGREUiIGZpbGwtcnVsZT0ibm9uemVybyI+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik02NTguNTg1LDgy',
      'LjI2MzExMyBDNjgxLjIzMzMzMyw4Mi4yNjMxMTMgNjk5LjYwMTY2NywxMDAuOTU5MzE2IDY5OS42MDE2NjcsMTI0LjI4NTA1NCBD',
      'Njk5LjYwMTY2NywxNDcuNDMyNzMzIDY4MS4yMzMzMzMsMTY2LjMwNjk5NSA2NTguNTg1LDE2Ni4zMDY5OTUgQzYzNS45MzY2Njcs',
      'MTY2LjMwNjk5NSA2MTcuNTY4MzMzLDE0Ny40MzI3MzMgNjE3LjU2ODMzMywxMjQuMjg1MDU0IEM2MTcuNTY4MzMzLDEwMS4xMzcz',
      'NzUgNjM1LjkzNjY2Nyw4Mi4yNjMxMTMgNjU4LjU4NSw4Mi4yNjMxMTMgWiBNODE0Ljk4MzMzMyw4Mi4yNjMxMTMgQzgzNy42MzE2',
      'NjcsODIuMjYzMTEzIDg1NiwxMDAuOTU5MzE2IDg1NiwxMjQuMjg1MDU0IEM4NTYsMTQ3LjQzMjczMyA4MzcuNjMxNjY3LDE2Ni4z',
      'MDY5OTUgODE0Ljk4MzMzMywxNjYuMzA2OTk1IEM3OTIuMzM1LDE2Ni4zMDY5OTUgNzczLjk2NjY2NywxNDcuNDMyNzMzIDc3My45',
      'NjY2NjcsMTI0LjI4NTA1NCBDNzczLjk2NjY2NywxMDEuMTM3Mzc1IDc5Mi4zMzUsODIuMjYzMTEzIDgxNC45ODMzMzMsODIuMjYz',
      'MTEzIFogTTQwMy43NDY2NjcsODIuMjYzMTEzIEM0MTguMTQ1MDI2LDgyLjQzODQzMjcgNDI2LjMxOTQwMyw4My4xMzE2MTk5IDQy',
      'OS45NzIwODYsOTQuODgwNjEyNiBMNDMwLjE0LDk1LjQzOTQ4NDQgTDQzMC4zMTgzMzMsOTUuNzk1NjAyNiBDNDMzLjg4NSw4My4z',
      'MzE0Njc2IDQ0MS4wMTgzMzMsODIuMjYzMTEzIDQ1NS42NDE2NjcsODIuMjYzMTEzIEw0NzQuNzIzMzMzLDgyLjI2MzExMyBMNDc0',
      'LjcyMzMzMywxNjMuNDU4MDUgTDQ1NS42NDE2NjcsMTYzLjQ1ODA1IEw0NTUuNjQxNjY3LDEwMS4zMTU0MzQgQzQ0OS4xMzQ5Nzcs',
      'OTkuOTEwNzQ1NSA0NDAuMDI3MDc2LDEwMi4xNDIxNTEgNDM5Ljc3NTMzNSwxMTYuNzE3NTE5IEw0MzkuNzcsMTE3LjM0MDc1IEw0',
      'MzkuNzcsMTYzLjYzNjEwOCBMNDE5LjYxODMzMywxNjMuNjM2MTA4IEw0MTkuNjE4MzMzLDExNy4zNDA3NSBDNDE5LjYxODMzMywx',
      'MDIuNDE1OTM4IDQxMC42MDA4MDQsOTkuOTU3NzMzMyA0MDQuMDIzMTEzLDEwMS4yNTgyNjkgTDQwMy43NDY2NjcsMTAxLjMxNTQz',
      'NCBMNDAzLjc0NjY2NywxNjMuNDU4MDUgTDM4NC42NjUsMTYzLjQ1ODA1IEwzODQuNjY1LDgyLjI2MzExMyBMNDAzLjc0NjY2Nyw4',
      'Mi4yNjMxMTMgWiBNNjIxLjQ5MTY2Nyw4Mi4yNjMxMTMgTDYyMS40OTE2NjcsOTkuNTM0ODQzMSBMNTk4LjY2NSw5OS41MzQ4NDMx',
      'IEw1OTguNjY1LDE2My40NTgwNSBMNTc5LjU4MzMzMywxNjMuNDU4MDUgTDU3OS41ODMzMzMsOTkuNTM0ODQzMSBMNTU0LjQzODMz',
      'Myw5OS41MzQ4NDMxIEw1NTQuNDM4MzMzLDgyLjI2MzExMyBMNjIxLjQ5MTY2Nyw4Mi4yNjMxMTMgWiBNNzI1LjgxNjY2Nyw4Mi4y',
      'NjMxMTMgTDcyNS44MTY2NjcsODIuNDQxMTcyMSBDNzI2Ljg4NjY2Nyw4Mi4yNjMxMTMgNzI3Ljk1NjY2Nyw4Mi4yNjMxMTMgNzI5',
      'LjIwNSw4Mi4yNjMxMTMgQzc1MS4zMTgzMzMsODIuMjYzMTEzIDc2OS4zMywxMDAuNDI1MTM4IDc2OS4xNTE2NjcsMTIyLjg2MDU4',
      'MSBDNzY5LjE1MTY2NywxNDUuMjk2MDI1IDc1MS4xNCwxNjMuNDU4MDUgNzI5LjAyNjY2NywxNjMuNDU4MDUgQzcyOC4yMjQxNjcs',
      'MTYzLjQ1ODA1IDcyNy4zMjEzNTUsMTYzLjM1Nzg5MSA3MjYuNDY4Njk4LDE2My4zMDc4MTMgTDcyNS42MzgzMzMsMTYzLjI3OTk5',
      'MSBMNzA2LjU1NjY2NywxNjMuNDU4MDUgTDcwNi41NTY2NjcsODIuMjYzMTEzIEw3MjUuODE2NjY3LDgyLjI2MzExMyBaIE01NDku',
      'MDg4MzMzLDgyLjI2MzExMyBMNTQ5LjA4ODMzMywxNjMuNDU4MDUgTDUzMC4wMDY2NjcsMTYzLjQ1ODA1IEw1MzAuMDA2NjY3LDE0',
      'MS45MTI5MDEgTDUwOC4yNSwxNDEuOTEyOTAxIEw1MDguMjUsMTYzLjQ1ODA1IEw0ODguNjMzMzMzLDE2My40NTgwNSBMNDg4LjYz',
      'MzMzMywxMjMuOTI4OTM2IEM0ODguNjMzMzMzLDEwMy4zMDQzNTQgNTAzLjMxNTIzMiw4Mi42Nzk3NzEyIDUyNy40ODc5MjcsODIu',
      'MjY5MzQyMSBMNTI4LjIyMzMzMyw4Mi4yNjMxMTMgTDU0OS4wODgzMzMsODIuMjYzMTEzIFogTTMwMS4yMDUsODIuMjYzMTEzIEwz',
      'MDEuMjA1LDE2My40NTgwNSBMMjgyLjEyMzMzMywxNjMuNDU4MDUgTDI4Mi4xMjMzMzMsMTQxLjkxMjkwMSBMMjYwLjM2NjY2Nywx',
      'NDEuOTEyOTAxIEwyNjAuMzY2NjY3LDE2My40NTgwNSBMMjQwLjc1LDE2My40NTgwNSBMMjQwLjc1LDEyMy45Mjg5MzYgQzI0MC43',
      'NSwxMDMuMzA0MzU0IDI1NS40MzE4OTksODIuNjc5NzcxMiAyNzkuNjA0NTk1LDgyLjI2OTM0MjEgTDI4MC4zNCw4Mi4yNjMxMTMg',
      'TDMwMS4yMDUsODIuMjYzMTEzIFogTTIzOC4yNTMzMzMsODIuMDg1MDU0IEwyMzguMjUzMzMzLDEwMS4zMTU0MzQgTDE5OC4xMjgz',
      'MzMsMTAxLjMxNTQzNCBMMTk4LjEyODMzMywxMTUuMDI1OTgyIEwyMjkuMzM2NjY3LDExNS4wMjU5ODIgTDIyOS4zMzY2NjcsMTMz',
      'LjcyMjE4NSBMMTk4LjEyODMzMywxMzMuNzIyMTg1IEwxOTguMTI4MzMzLDE2My40NTgwNSBMMTc4LjE1NSwxNjMuNDU4MDUgTDE3',
      'OC4xNTUsODIuMDg1MDU0IEwyMzguMjUzMzMzLDgyLjA4NTA1NCBaIE0zMTQuNTgsODIuMjYzMTEzIEwzMzUuMjQ4NzI2LDgyLjI2',
      'MzExMyBDMzQ0LjM3MTMxNiw4Mi4yNzQ5NzE0IDM0OS42ODI5MDQsODIuNDQ2OTE2IDM1Ny4wMjMzMzMsODUuMTEyMDU4MiBDMzY4',
      'LjA4LDg5LjIwNzQxNjkgMzc1LjAzNSw5Ny45MzIzMTEzIDM3NS4wMzUsMTEwLjA0MDMyOCBDMzc1LjAzNSwxMjQuNDYzMTEzIDM3',
      'MC4zOTgzMzMsMTI5Ljk4Mjk0NCAzNjcuMDEsMTMzLjkwMDI0NCBDMzcxLjE5ODkzNiwxMzcuMDM3MTE0IDM3NC4wMjEyNjksMTQw',
      'LjUxNTExIDM3NC4xMzk0NzIsMTUwLjg0NDY0NiBMMzc0LjE0MzMzMywxNTEuNTI4MDkzIEwzNzQuMTQzMzMzLDE2My40NTgwNSBM',
      'MzU1Ljk1MzMzMywxNjMuNDU4MDUgTDM1NS45NTMzMzMsMTU0LjU1NTA5NyBDMzU1Ljk1MzMzMywxNDguNDUyODY0IDM1Mi4xOTE3',
      'NywxNDIuMDA5MTk2IDM0NS4wMDM0NzcsMTQxLjc0MzM1OCBMMzQ0LjU0LDE0MS43MzQ4NDMgTDMzMy4zMDUsMTQxLjczNDg0MyBM',
      'MzMzLjMwNSwxNjMuNDU4MDUgTDMxNC41OCwxNjMuNDU4MDUgTDMxNC41OCw4Mi4yNjMxMTMgWiBNMTU4LjAwMzMzMywxLjQyMTA4',
      'NTQ3ZS0xNCBMMTU4LjAwMzMzMywxNjMuNDU4MjI4IEwwLDE2My40NTgyMjggTDAsMS40MjEwODU0N2UtMTQgTDE1OC4wMDMzMzMs',
      'MS40MjEwODU0N2UtMTQgWiBNMjcuODIsNTMuNTk1NzgwNiBDMjAuMjQwODMzMyw1My41OTU3ODA2IDEyLjgyMDczNTYsNTQuNTQ4',
      'NzI2MyA1Ljg2MDE3MDQxLDU2LjYwNDYxODYgTDQuNjM2NjY2NzIsNTYuOTc4OTAzIEw0LjYzNjY2NjcyLDE1OS4wMDY3NTEgTDEw',
      'NywxNTkuMDA2NzUxIEMxMDkuMTQsMTUxLjcwNjMyOCAxMTAuMjExMjgyLDE0My44NzE3MjkgMTEwLjIxMTI4MiwxMzUuODU5MDcy',
      'IEMxMTAuMzg4MzMzLDkwLjQ1NDAwODUgNzMuNDczMzMzMyw1My41OTU3ODA2IDI3LjgyLDUzLjU5NTc4MDYgWiBNOTAuMzk1MDgw',
      'Miw5MS4xNjUwNTc4IEw5MC40MTUsOTEuMTY2MDY2NyBDOTEuMTI4MzMzMyw5MC45ODgwMDc3IDg4LjYzMTY2NjcsMTMwLjY5NTE4',
      'MSA4MC45NjMzMzMzLDEzOS43NzYxOTMgQzczLjgzLDE0OC4xNDQ5NjkgNjAuNDU1LDE1MC4xMDM2MiA1Mi4wNzMzMzMzLDE0Mi45',
      'ODEyNTcgQzQzLjY5MTY2NjcsMTM1Ljg1ODg5NCA0Mi42MjE2NjY3LDEyMy4zOTQ3NTkgNDkuNzU1LDExNS4wMjU5ODIgQzUzLjE0',
      'MzMzMzMsMTExLjA1NDQ5MSA2MC42MDg1NTU0LDEwNi4yNjI4IDY4LjIyOTg2ODgsMTAyLjAxODU2OSBMNjkuNDMzOTU5NCwxMDEu',
      'MzUzMTc2IEM3OS42ODc2NDUyLDk1LjcyOTc0MjggODkuODUwNDc2Niw5MS4yMjU5MTg0IDkwLjM5NTA4MDIsOTEuMTY1MDU3OCBa',
      'IE02NTguNTg1LDEwMy4wOTYwMjUgQzY0Ny41MjgzMzMsMTAzLjA5NjAyNSA2MzguNDMzMzMzLDExMi41MzMxNTUgNjM4LjQzMzMz',
      'MywxMjQuMTA2OTk1IEM2MzguNDMzMzMzLDEzNS42ODA4MzUgNjQ3LjUyODMzMywxNDUuMTE3OTY1IDY1OC41ODUsMTQ1LjExNzk2',
      'NSBDNjY5LjgyLDE0NS4xMTc5NjUgNjc4LjczNjY2NywxMzUuODU4ODk0IDY3OC43MzY2NjcsMTI0LjEwNjk5NSBDNjc4LjczNjY2',
      'NywxMTIuNTMzMTU1IDY2OS42NDE2NjcsMTAzLjA5NjAyNSA2NTguNTg1LDEwMy4wOTYwMjUgWiBNODE0Ljk4MzMzMywxMDMuMDk2',
      'MDI1IEM4MDMuOTI2NjY3LDEwMy4wOTYwMjUgNzk0LjgzMTY2NywxMTIuNTMzMTU1IDc5NC44MzE2NjcsMTI0LjEwNjk5NSBDNzk0',
      'LjgzMTY2NywxMzUuNjgwODM1IDgwMy45MjY2NjcsMTQ1LjExNzk2NSA4MTQuOTgzMzMzLDE0NS4xMTc5NjUgQzgyNi4wNCwxNDUu',
      'MTE3OTY1IDgzNS4xMzUsMTM1Ljg1ODg5NCA4MzUuMTM1LDEyNC4xMDY5OTUgQzgzNS4xMzUsMTEyLjUzMzE1NSA4MjYuMDQsMTAz',
      'LjA5NjAyNSA4MTQuOTgzMzMzLDEwMy4wOTYwMjUgWiBNNzI5LjIwNSwxMDEuMTM3Mzc1IEM3MjguMzQ5LDEwMS4xMzczNzUgNzI3',
      'LjM3ODg2NywxMDEuMjUxMzMyIDcyNi40NzcyMTMsMTAxLjM4ODA4MiBMNzI1LjgxNjY2NywxMDEuNDkzNDkzIEw3MjUuODE2NjY3',
      'LDE0NC41ODM3ODggQzcyNi44ODY2NjcsMTQ0LjU4Mzc4OCA3MjcuOTU2NjY3LDE0NC43NjE4NDggNzI5LjIwNSwxNDQuNzYxODQ4',
      'IEM3NDEuMTUzMzMzLDE0NC43NjE4NDggNzUwLjk2MTY2NywxMzQuOTY4NTk4IDc1MS4xNCwxMjMuMDM4NjQxIEM3NTEuMTQsMTEw',
      'LjkzMDYyNCA3NDEuMzMxNjY3LDEwMS4xMzczNzUgNzI5LjIwNSwxMDEuMTM3Mzc1IFogTTUzMC4wMDY2NjcsMTAwLjc4MTI1NyBM',
      'NTI4LjIyMzMzMywxMDAuNzgxMjU3IEM1MTguMjI0OTczLDEwMC43ODEyNTcgNTA4LjkxNjc0OSwxMDcuMzI3NDc2IDUwOC42MTQy',
      'NDksMTE3LjIwMDQ2MiBMNTA4LjYwNjY2NywxMTcuNjk2ODY4IEw1MDguNjA2NjY3LDEyNS4xNzUzNDkgTDUzMC4wMDY2NjcsMTI1',
      'LjE3NTM0OSBMNTMwLjAwNjY2NywxMDAuNzgxMjU3IFogTTI4Mi4xMjMzMzMsMTAwLjc4MTI1NyBMMjgwLjM0LDEwMC43ODEyNTcg',
      'QzI3MC4zNDE2MzksMTAwLjc4MTI1NyAyNjEuMDMzNDE2LDEwNy4zMjc0NzYgMjYwLjczMDkxNCwxMTcuMjAwNDYyIEwyNjAuNzIz',
      'MzMzLDExNy42OTY4NjggTDI2MC43MjMzMzMsMTI1LjE3NTM0OSBMMjgyLjEyMzMzMywxMjUuMTc1MzQ5IEwyODIuMTIzMzMzLDEw',
      'MC43ODEyNTcgWiBNMzQxLjUwODMzMywxMDAuNjAzMTk3IEwzMzMuMzA1LDEwMC42MDMxOTcgTDMzMy4zMDUsMTI1LjE3NTM0OSBM',
      'MzQyLjQsMTI1LjE3NTM0OSBDMzUwLjc4MTY2NywxMjUuMTc1MzQ5IDM1Ni4zMSwxMjAuNzIzODczIDM1Ni4zMSwxMTIuODg5Mjcz',
      'IEMzNTYuMzEsMTA2LjgzNTI2NSAzNTEuODUxNjY3LDEwMC42MDMxOTcgMzQxLjUwODMzMywxMDAuNjAzMTk3IFogTTQ3LjI1ODMz',
      'MzMsNjIuMTQyNDM4IEM2MC4wOTgzMzMzLDY0LjQ1NzIwNiA4OS4xNjY2NjY3LDg1LjY0NjIzNTQgODkuMzQ2Mjg5NCw4Ni4wMDIz',
      'NTM1IEM4OS41MjMzMzMzLDg2LjcxNDU5IDUyLjc4NjY2NjcsMTA0LjY5ODU1NiA0MC44MzgzMzMzLDEwMi41NjE4NDcgQzI5Ljc4',
      'MTY2NjcsMTAwLjQyNTEzOCAyMS4yMjE2NjY3LDg5LjU2MzUzNSAyMy4zNjE2NjY3LDc4LjUyMzg3MjUgQzI1LjUwMTY2NjcsNjcu',
      'NDg0MjEgMzYuMDIzMzMzMyw2MC4xODM3ODgzIDQ3LjI1ODMzMzMsNjIuMTQyNDM4IFogTTY1LjYyNjY2NjcsMTYuNTU5NDkzNiBD',
      'NTQuOTI2NjY2NywyMS4wMTA5NzA0IDUwLjExMTY2NjcsMzQuMTg3MzQxOCA1NC41Nyw0NC44NzA4ODYxIEM1OS4yMDY2NjY3LDU2',
      'LjQ0NDcyNTggOTUuNTg2NjY2Nyw3Ny45ODk4NzM0IDk1Ljk0MzMzMzMsNzcuNDU1Njk2MiBDOTUuOTUwNzYzOSw3Ny40NDA4NTgg',
      'OTUuOTYwNjcxMyw3Ny4zNjI5NTcxIDk1Ljk3MjQ3NSw3Ny4yMjYzODU5IEw5NS45OTE1MzAzLDc2Ljk3ODA3NTMgQzk2LjA5OTk3',
      'MDEsNzUuNDI0OTI3MiA5Ni4zMTExOTkxLDcwLjI1NzQyNzMgOTYuMzI3OTk1Miw2My43MjQzOTU2IEw5Ni4zMjg3OTM0LDYyLjQ4',
      'Mzk5OSBDOTYuMzI0NDU4OSw1OS4xMzY1Mjk3IDk2LjI2Njg3MjEsNTUuNDgyODE1MiA5Ni4xMTg4ODAyLDUxLjgwMzk1ODEgTDk2',
      'LjA1OTA3MjksNTAuNDIzNzU3MyBDOTYuMDQ4Mzc0Niw1MC4xOTM3MTAyIDk2LjAzNzMwNSw0OS45NjM3MDI1IDk2LjAyNTg1NSw0',
      'OS43MzM4MDIzIEw5NS45NTI1MTgyLDQ4LjM1NjI0MjIgQzk1LjQ5NzI0ODQsNDAuMzM0NDE3NyA5NC41NTM4MTk0LDMyLjYxMjYz',
      'MTkgOTIuNzMzMzMzMywyOC4xMzMzMzMzIEM4OC40NTMzMzMzLDE3LjQ0OTc4OTEgNzYuMzI2NjY2NywxMi4yODYwNzU5IDY1LjYy',
      'NjY2NjcsMTYuNTU5NDkzNiBaIE0xMDUuMzk1LDI4LjEzMzMzMzMgQzEwMC40MDE2NjcsNDAuNDE5NDA5NCAxMDIuMDA2NjY3LDc3',
      'LjA5OTU3OCAxMDIuMTg1LDc3LjQ1NTY5NjIgQzEwMi4zNjg5MzgsNzcuNzMxMTc5IDExMi4xMzM2ODYsNzIuMTM0NDE3NiAxMjIu',
      'MTg0MzY4LDY1LjA2MTQ3NjcgTDEyMy4yNDI5ODksNjQuMzExNjk0MyBDMTIzLjk0ODkwNSw2My44MDg0NTc5IDEyNC42NTQ2MjMs',
      'NjMuMjk4NzExMyAxMjUuMzU2OTMxLDYyLjc4Mzk3NCBMMTI2LjUxNzYxNyw2MS45MjYyNzc5IEMxMzQuNDIwMjEyLDU2LjAzNzYx',
      'MTQgMTQxLjY1NzMsNDkuNjE2MTYwMyAxNDMuNTU4MzMzLDQ0Ljg3MDg4NjEgQzE0Ny44MzgzMzMsMzQuMTg3MzQxOCAxNDMuMjAx',
      'NjY3LDIxLjAxMDk3MDQgMTMyLjUwMTY2NywxNi41NTk0OTM2IEMxMjEuODAxNjY3LDEyLjI4NjA3NTkgMTA5LjY3NSwxNy40NDk3',
      'ODkxIDEwNS4zOTUsMjguMTMzMzMzMyBaIiBpZD0ibG9nbyI+PC9wYXRoPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+'
    ].join('')
  }
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.38})
  return clave
}

function vitrinaEmoveP59(b,[,,,ring],n,T,altura,mats){
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma)),H=6.94
  const base=altura(-757,-2299),P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.10)),z]
  const B={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const a=ring[i],e=ring[(i+giro+ring.length)%ring.length],f=frente(B,a,e),l=f.largo
    if(l<.08)continue
    f.plano('solid',0xd0cfc2,0,l,-.28,H,0)
    if(a[0]-e[0]<10||Math.max(a[1],e[1])<-2300)continue
    f.plano('glass',0x475d57,l*.16,l*.95,.32,3.04,.067)
    for(let u=l*.17;u<l*.96;u+=l*.104)f.plano('steel',0xd1d0c5,u,u+.069,.28,3.18,.100)
    f.plano('solid',0xbabbb1,.11,l*.149,.19,2.83,.097)
    for(let y=.39;y<2.78;y+=.20)f.plano('steel',0x898f87,.15,l*.141,y,y+.055,.118)
    for(const [a,e] of [[l*.15,l*.32],[l*.58,l*.75]]){
      f.plano('solid',0xcecec3,a,e,2.59,3.13,.106)
      for(let y=2.62;y<3.10;y+=.084)f.plano('steel',0xa6a99e,a+.028,e-.029,y,y+.018,.125)
    }
    f.plano('solid',0x816959,l*.93,l*.973,.23,2.91,.139)
    f.plano('steel',0x808478,l*.952,l*.976,1.18,1.68,.168)
    for(const u of [l*.956,l*.968])f.plano('solid',0xaaa99d,u,u+.062,1.28,1.45,.184)
    f.perfil(0xe0ddd0,.04,l-.061,6.63,H,.022,.30)
    f.plano('solid',0xc1c5b9,.13,l-.13,3.19,4.07,.117)
    avisoPepeSierra(B,f,marcaP59PepeSierra(T,mats,'Emove'),.14,l-.14,3.22,4.01,.148)
    avisoPepeSierra(B,f,marcaP59PepeSierra(T,mats,'Patinetas'),.18,l-.18,4.10,6.61,.136)
    for(const u of [l*.17,l*.50,l*.86]){
      b.rod('steel',0x717770,P(f.p(u,H-.12,.30)),P(f.p(u,H-.31,.63)),.028,.026,8)
      b.box('solid',0x656b61,...P(f.p(u,H-.35,.65)),.18,.09,.126,0)
    }
    for(const [a,e] of [[.43,.68],[.69,1.61],[1.62,1.92]]){
      const v=[f.p(.16,.262,a),f.p(.16,.262,e),f.p(l-.14,.262,e),f.p(l-.14,.262,a)]
      B.face('paving',v,a===.69?0xa57865:0xa3a094,[0,0,0,e-a,l-.3,e-a,l-.3,0])
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x96988d)
  }
}

function rótulosSurP59(T,mats,corral){
  const clave=corral?'CorralPepeSierraP59':'Ko116PepeSierraP59'
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas');c.width=corral?340:640;c.height=corral?302:371
  const g=c.getContext('2d'),map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  if(typeof Image==='function'){
    const im=new Image()
    im.onload=()=>{
      g.drawImage(im,0,0,c.width,c.height)
      if(!corral){
        g.globalCompositeOperation='source-in';g.fillStyle='#ecebe2';g.fillRect(0,0,c.width,c.height)
        g.globalCompositeOperation='source-over'
      }
      map.needsUpdate=true
    }
    im.src=corral?'data:image/jpeg;base64,'+[
      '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',
      'iMJeEWxWL//Z'
    ].join(''):'data:image/png;base64,'+[
      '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'
    ].join('')
  }
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.39})
  return clave
}

function andénPanQbanoP60(b){
  const x=-782.68,z=-2283.54
  b.rod('cement',0x86897e,[x,.21,z],[x,5.52,z],.111,.079,10)
  b.box('solid',0xb1a894,x+.095,1.66,z,.022,.36,.26,-.304)
  b.box('solid',0xd8d0bb,x+.098,1.10,z+.04,.024,.23,.17,-.304)
  const X=-795.72,Z=-2276.97
  b.box('steel',0x575f57,X,1.28,Z,.211,2.08,.93,-.302)
  b.box('glass',0x516563,X+.127,1.52,Z,.042,1.54,.69,-.302)
  for(const d of [-.72,.72])b.rod('steel',0x626b60,[X-.26,.23,Z+d],[X-.26,.98,Z+d],.038,.036,8)
  b.rod('steel',0x626b60,[X-.26,.98,Z-.74],[X-.26,.98,Z+.74],.044,.044,8)

  for(const [a,e,x0,z] of [[-800.2,-787.7,-787.1,-2280.4],[-773.9,-766.2,-774.1,-2288.8]]){
    const q=(x,y,d)=>[x,y,z-.317*(x-x0)+d]
    for(const [u,v,color] of [[.72,1.12,0xa29c92],[1.12,1.78,0xa57564],[1.78,2.19,0xaaa598]]){
      b.face('paving',[q(a,.265,u),q(a,.265,v),q(e,.265,v),q(e,.265,u)],color,[0,0,0,v-u,e-a,v-u,e-a,0])
    }
    for(const x of [a+.42,e-.48])
      b.rod('steel',0x777d74,q(x,.24,2.12),q(x,.76,2.12),.050,.042,8)
    const c=q((a+e)*.5,.272,1.59),p=j=>q((a+e)*.5+.235*Math.cos(j),.272,1.59+.235*Math.sin(j))
    for(let j=0;j<12;j++)b.face('steel',[c,p((j+1)*Math.PI/6),p(j*Math.PI/6)],0x777870)
  }
}

function rótuloPanQbanoP60(T,mats,pan){
  const clave=pan?'AutoPanPepeSierraP60':'QbanoPepeSierraP60'
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas');c.width=768;c.height=280
  const g=c.getContext('2d'),map=new T.CanvasTexture(c)
  g.textAlign='center';g.textBaseline='middle'
  if(pan){
    g.fillStyle='#f0ece1';g.fillRect(0,0,768,280)
    g.fillStyle='#40352f';g.font='600 117px Georgia, serif';g.fillText('Auto Pan',482,142,520)
  }else{
    g.fillStyle='#efb42f';g.font='900 194px Arial Rounded MT Bold, Arial, sans-serif';g.fillText('Q',222,148,177)
    g.fillStyle='#f3e7d3';g.font='900 165px Arial Rounded MT Bold, Arial, sans-serif';g.fillText('BANO',470,145,466)
  }
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=12
  if(typeof Image==='function'){
    const imagen=new Image()
    imagen.onload=()=>{
      if(pan)g.drawImage(imagen,24,51,177,177)
      else{g.clearRect(0,0,768,280);g.drawImage(imagen,115,10,539,257)}
      map.needsUpdate=true
    }
    // Emblema de Autopan y wordmark QBANO de sus catálogos oficiales.
    const imagenLocal=pan?[
        'iVBORw0KGgoAAAANSUhEUgAAAK8AAAClCAMAAAAd110hAAAACXBIWXMAAAAAAAAAAQCEeRdzAAADAFBMVEUAAAACAQEEAwIGBQQJ',
        'BwUOCggSDgoYEw4cFhEhGRQkHBYrIhowJRwxJh0zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4z',
        'Jx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4z',
        'Jx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4z',
        'Jx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4z',
        'Jx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4z',
        'Jx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4z',
        'Jx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4z',
        'Jx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4z',
        'Jx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4z',
        'Jx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4zJx4z',
        'Jx4A/wA5ig6vAAABAHRSTlP/////////////////////////////////////////////////////////////////////////////',
        '////////////////////////////////////////////////////////////////////////////////////////////////////',
        '////////////////////////////////////////////////////////////////////////////////////////////////////',
        '//////////////////////////////////////////////////////////////8AU/cHJQAACmhJREFUeJztnO2SmzoMhjGwZ6Yh',
        'Cfd/mUlI+6MbfLBkQwBJ/kz2nJm8M91pmw08CFm2ZdlKV/8rtT8NEKkP72v14X2tPryv1Yf3tSrN2+m6fu4y1Tj+Lnn9grzHqoHr',
        'afX8v03TTz8f1VDmJoV4T0pNtNRYBP+vqfpKjwWYC/Aea1XVemZVm4/1/GOytH7c826Wy3toVeNYkfRhfqAlj+ZHA3/V9k/bj7ec',
        '++XxHpsvCzux6se2ac3v/1DXyjGrvnqkO0YO76luHKyWEeA5jN8gctMnE6fz9pUCWlWNYU45IXZ1bZANcXVJumsqb19ZWI9l17o7',
        'K2tzhRTiNN5TbWnj3+tgvo1GTml6KbzHBnBTaEG36QpAXMf7cQJv3yDtd3ooHZDY+HGkU0TzHpss2zoN6BWTU8RdKJbXGjeT1uiG',
        'rUDHmTiO1xk3LRZtdYMoE2fiKN5zMeNaXayJT8GBIoa3Nx1EKeOiJhNjoAi9aARvD8ZNGa50QiS5nBX4RCBwMG/XAm5CEDs27UIz',
        'xbFNILzClXUgcCjvCXETfAFwZhoTdtvDahx3R58Ia3WBvNAu0lwXcGbzXaYQo782v3IB4OYYABzGm4E76bt9migNZjq3JbtAYAsB',
        'DuJF3OSJwd0gzj4wbidMRtjqAoBDeKGXyI26nln91dxEN1IkAQXwHr4K4C4y74q41gDAXpwA3mxcE8NmDz5sG5vTYLzOG9b8vD00',
        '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',
    ]:[
        'iVBORw0KGgoAAAANSUhEUgAAAZIAAADACAMAAAAZbRWAAAAADFBMVEUAAABtNzT/wSH68uEqCo9rAAAABHRSTlMA////sy1AiAAA',
        'CRBJREFUeNrt3dl2wygQBNDC/P8/z5zJJLEtluoFRJLiMbFsi+tGCBoEqKioqKio3F7KW1GNHMUhlBM9hHIiiFDuB2n9XXV0Gwjw',
        'eCmQya0gbxyvKKqp7SBNj2cUVdZekT7Il4lq6xgQmewXmYH8W0SyVeRBFIXJRhE8qCKSo0LkK0xUbceEiMLkRBGRbBF5PETyg0V0',
        'MTlORCTLRWAUUcN1nMj/JHI5R+ShWcbTRJS5cprIQ9PxK0k8IlCKxMog8Yt8TMxDU7+niEBTv6eItA6Uyd4LyX+vfr+KKEXiJpFu',
        '2qPmGW9ptgZZqOh1i1WxQRInSPtAmSxutsZZ2kqR2N5sTTLnlbayvdmarWXQgP3uZqsUH4nCZFWzVbwkCpNFQVL8JAqTLSKvoQUi',
        'wFTDudd2TAbcxyQKk/wgwWwGZNJXO5ZkwcxO3oTR/AI9+gRqhRZ1Bu4TsS0z5l9r+Gq5a52HdTp/79lt/+XYwpWIRf9N2NeavldJ',
        'XoFO3FgM33ZGgt6y7DiL/R3YlxreM+33xTVboEOWzbkr1hIToX/7pt8NPL+w7GYLSSTFUUIixdPA0O9p+sBtQWJruZ7fr7YL3XOx',
        'i37/8fqxplDuXv1bp2NFCQcJO6z/9NpKFPDX1D5uj6T56lYsD194AemeC+x9llmQxMb1XSSf5z65RR2/mYmkXknmX2vu8fYLSwqS',
        '4FTLU8tVTCQvsdL5WMxNDSSFCJJqB3k+lR1BQiStltdYr9WDYg+S9zCZVPWnSTGTwBL0G4LEcjGxkzzVwBaSl8K9DNafVzhI4pPE',
        '3y2Xh6SOupdgDmVJqosE9lNZHiSrSeqgP0sdupQEjlMJjjcmpFJ8t1w+ktq/v84lqXYS36mM6xLhdstwMXGS1O5ts6kGiHq0knhP',
        'ZXGQECQIkqAz5EHWwDIS1GSTn0NSd5FUE4lHpI7y15nJxJQEl++WK4uk2EjKGhKXSGOcZ0GQEPnEUZLaHPBDNYUJdQUwkFRnGU9j',
        'TtJScBxJsQWJnaTSJKjZJnntFpt1n0Ji7e88nUgyiVuk23QxmULnkKCEhpYMJJUkqYEyGElNarfmJE/beQxmIUZzDs4geTr9kkqC',
        'CEk7TJgs4P0k3VONklgOpEhqTQ+TU0k6Jn6Sup/ko1LMYTJst6xpo+QyR4qksCR1FUklSEBN8ZhIcjN5WRKsJim7SLh+CCwt1x8i',
        'qfb4mk8Is90QQ5i4E3lvIuG6wCglhaROM1TYjiGdPRPIrX5P2CFJnq/vSCHpvGoPCd9VB9tyRVYgNDKsiH0laJKaTlIdHQMfiWGI',
        'IZOklfrHkpQpCX9b0kvF2kEy+5YvDQnZclkXIEyyYBNIxl15TgSFa7norrORpJ19wU2bFC/Jtb2ariC9ruZyjEXQQUK1XEtJLrXF',
        'tVym9QeNVJ3WqrmVJGU/SR2RDH74jdH2FBIM03DRTIlcSMJ2ZLr/+SEkMJM06x7rSdjxLRQyTOjQtJH0hq3WkXSqntx/0E+CYmm3',
        'ziMpTJeLnXHich7I/QdjCYI3kFQHCfaTdCt7GQkvUscjLWeSFLLdanW5BrEAat9Ud8NlDBIiTOhPNpHgFpJuUGEhiemuJJWknkQC',
        '29Axs5Nt5L4EdBd40hs7lYToIRlJHotJqOszCbaMpK4leTTHBm4kqXy7NW+5DBcOkZBtl4MEt5GAJLE+mvp2kgq23XL/P4GkLCR5',
        'pJMgSFKD14L1JGgnnaSRoLXsaSUJxls9PIfJIhJ+oAWWYUdmcN5wt72RZB4Ea6PMMkQMruUqJhL6MTH0fgN5JLOZ7XoqSXPrMSYf',
        'gv29t6YtU0jmOSjjlmsdCT3fyP7yp8ksNpJHY+ETMnpccxLYU3ksJstIDElDPhI0Vj7hfpK6kIRNXkFoNO552NpG0tz8/5eTlBgJ',
        'nwxjTU0c7G2On0uCPBJ2g4nZd/EMICItTEr48l4jXeBpl82Ww83cPo2+avGTNFDWkwwvifVwks+NA2HYvc3c/LxtBh7uA89IxisF',
        'AiSgPp9zjQ3wI0jyCZM0xOVbrGjqp3qq00gSWj5aSwpJsCBhCin86+SiNND6+YLkJpLyc0i4rQqQFyR/mQSJJCUvSO4hQRJJrAmv',
        'sU44McXvCpI7SRAiAb/8CRtI3CbtnSpxT7uF8FBucGiJXQ0ZmAqju+Km5bdnkiCBpLILVCkSJIncQoIEEtOyTewgiWSk4W6SEt4j',
        'bXjrblxIy7wHN67oX1D2G0iI6UaiSpFLYjYZ7NZ+T7sV3bYOdJAUc/NnnHuKLZaxbiG77D4xvAUq324NX5tJYjHpPuviNhL/RsEo',
        '+0n4DzOLHECCIAlZS9Qewojt0uJ9ogzzeJxb2i0XCfmMF/C7MmSTMChlILL/+o73PBefx9cJeUkwncJ62/KCJ5mgYAyyn+SSegS3',
        'x3VHHXQfDIfafCLgpbpb2yb1SMZfZjTvOxTZfTFBYx/s61d8PYnQU0qLuwQPv7K098q6naR58U0vGST08dTjfiff8sbrO7aQeJ5L',
        '2n2TNDoSZDMJgqfxco95Bon3g0IPQlwwwRuoLvPzvhGNNMNnZYDsvZhcxxBWtEj0I5XZ9zDVbBxkZ8uF2E+Le9j7dMPDeR2y1ex7',
        '0Dn9oCRsbLbIR5iazmJxMX8hv8dWEhxTw3dA2g/cOgasclaYqMbZ8FKYHEeCbSaq8oNaLjVd57VcarpsfTWFyd+8msjkuDBR03Vq',
        'mMiEDBM1XWq6VOYDZDL5mya6nNjGkWVynsnG2SxV+yYTQJeTZJL45qYyyTdB7CJRdDnJN3FtP2Q6WiZmk2LZ3+lysLpdS0w4FTQz',
        'ZCCTRSYfNdajGCYCymSdiTOPV7eM602s+bvKtjvORBmQ56HI5BAU84SYTJaavB7tXAikkqXSOFQp9fepdA6EdShGdZ6gMj4KxgkU',
        'oQRGWsjXO8YsVduLDR9COY3E9yQOVeAhJkI50EQoe3oEKavjVW400Z3jiSaaRzmu7RLJhhtMXU1+sIn6XNtMYPQQyQkm5+0w9NtN',
        'hiiAc6cklZBJT6WXQKayw+Q1Wa/5f4nsN8nY/1Blt4kq7TAT1dhhJqqus0xUVYehqJrOQlENnYWiyjmJRXWioqKioqKSVv4BYTUm',
        'fPdh/7wAAAAASUVORK5CYII=',
    ]
    imagen.src='data:image/png;base64,'+imagenLocal.join('')
  }
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:pan?0:.37})
  return clave
}

function localesPanQbanoP60(b,[id,,,ring],n,T,altura,mats){
  const pan=id===427264212,tono=pan?0xe1dbca:0xc7c2b2,H=pan?4.63:5.49
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const [x,z]=ring.reduce(([a,e],[x,z])=>[a+x/ring.length,e+z/ring.length],[0,0])
  const base=altura(x,z),P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.03)),z]
  const B={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const A=ring[i],E=ring[(i+giro+ring.length)%ring.length],f=frente(B,A,E),l=f.largo
    if(l<.08)continue
    const calle=A[0]-E[0]>4.2&&Math.min(A[1],E[1])>-2297
    f.plano('solid',tono,0,l,-.24,H,0)
    if(l<3.8)continue
    if(calle&&(pan?l>9:A[0]>-767&&E[0]<-773)){
      const a=.14,e=l-.16,umbral=pan?.42:.52
      f.plano('steel',0x625f55,a,e,umbral,3.30,.055)
      f.plano('glass',0x515f54,a+.12,e-.12,umbral+.08,3.21,.085)
      for(let u=a+.22;u<e-.062;u+=pan?1.35:n===2?.22:.35)
        f.plano('solid',pan?0x747267:0x594436,u,u+(pan?.052:.077),umbral+.07,3.21,.129)
      if(pan){
        const v=[f.p(a,4.69,.08),f.p(a,3.92,1.51),f.p(e,3.92,1.51),f.p(e,4.69,.08)]
        B.face('solid',v,0x55554b);B.face('solid',v.slice().reverse(),0x55554b)
        f.perfil(0x55584f,a,e,3.72,3.94,1.39,1.53)
        f.perfil(0xf0ece2,l*.19,l*.77,3.89,4.57,1.42,1.58)
        avisoPepeSierra(B,f,rótuloPanQbanoP60(T,mats,true),l*.202,l*.756,3.93,4.53,1.596)
        for(const u of [l*.12,l*.82]){
          b.box('solid',0x9d6950,...P(f.p(u,.40,1.54)),1.31,.37,.49,0)
          for(const h of [-.40,0,.40])
            b.rod('solid',0x6f824d,P(f.p(u+h,.52,1.54)),P(f.p(u+h+.03,.88,1.54)),.174,.103,8)
        }
      }else{
        f.perfil(0xcf773b,.08,l-.08,3.10,4.17,.065,1.13)
        avisoPepeSierra(B,f,rótuloPanQbanoP60(T,mats,false),l*.19,l*.78,3.19,4.11,1.148)
        for(const u of [.28,l-.33]){
          b.rod('cement',0xdfdccf,P(f.p(u,.31,1.05)),P(f.p(u,3.11,1.05)),.074,.070,8)
          b.box('solid',0x979184,...P(f.p(u,.52,1.11)),.56,.45,.65,0)
          b.rod('solid',0x697d4c,P(f.p(u,.76,1.11)),P(f.p(u+.03,1.01,1.12)),.15,.092,8)
        }
        for(let k=0;k<3;k++){
          const d=1.18-k*.18,y=.30+k*.105
          const huella=[f.p(a,y,d),f.p(a,y,d-.18),f.p(e,y,d-.18),f.p(e,y,d)]
          B.face('cement',huella,0xaaa497)
          f.plano('cement',0x979186,a,e,y-.104,y,d)
        }
      }
    }else if(!pan&&calle){
      f.plano('solid',0xe5e1d5,.15,l-.17,.22,2.74,.086)
      for(let u=.37;u<l-.34;u+=.301)f.plano('steel',0xcac7bb,u,u+.019,.39,2.63,.112)
      f.plano('steel',0xa5a69b,l*.47,l*.50,.38,2.66,.123)
      f.plano('solid',0xd0cdbf,.16,l-.16,3.18,5.19,.12)
      for(let y=3.38;y<4.93;y+=.15)f.plano('steel',0x8f948c,.31,l-.31,y,y+.047,.139)
    }else if(pan){
      if(A[0]-E[0]>9||E[0]-A[0]>11)f.plano('clay',0xa57556,.05,l-.06,.21,3.68,.049)
      if(l>18&&A[1]-E[1]>18&&A[0]<-797){
        f.plano('clay',0xa57556,.064,l-.065,.23,3.68,.093)
        f.plano('glass',0x516460,l*.15,l*.86,.70,3.04,.124)
        for(let u=l*.17;u<l*.86;u+=1.72)f.plano('steel',0x52584d,u,u+.049,.68,3.06,.156)
        f.perfil(0xd9d4c5,.19,l-.17,3.21,3.70,.055,.42)
        for(const u of [l*.25,l*.71]){
          b.box('cement',0x929184,...P(f.p(u,.44,1.25)),1.33,.39,.58,-.31)
          for(const x of [-.32,.04,.35])
            b.rod('solid',0x65794e,P(f.p(u+x,.59,1.25)),P(f.p(u+x+.02,.90,1.25)),.159,.102,8)
          b.rod('steel',0x77776c,P(f.p(u,.29,1.99)),P(f.p(u,2.71,1.99)),.038,.034,8)
          const q=j=>f.p(u+.77*Math.cos(j),2.45,1.99+.77*Math.sin(j))
          for(let j=0;j<10;j++){
            const v=[f.p(u,2.81,1.99),q(j*Math.PI/5),q((j+1)*Math.PI/5)]
            B.face('solid',v,0xb9b6aa);B.face('solid',v.slice().reverse(),0x9f9c8f)
          }
        }
      }else{
      f.perfil(0xbab9ad,l*.37,l*.80,1.24,2.48,.011,.079)
      f.plano('glass',0x4f625b,l*.397,l*.775,1.31,2.41,.091)
      for(let u=l*.41;u<l*.77;u+=1.05)f.plano('steel',0x9a9e91,u,u+.045,1.30,2.42,.108)
      f.plano('cement',0x9d998c,.06,l-.05,.19,.45,.055)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,pan?0x67675f:0xa0a399)
  }
  if(pan)b.box('cement',0xe5dfcf,...P([x+.58,H+.48,z-3.2]),8.28,.96,6.21,-.312)
}

function letrasCorralP61(T,mats){
  const clave='CorralFasciaPepeSierraP61'
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas');c.width=512;c.height=192
  const g=c.getContext('2d'),map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  if(typeof Image==='function'){
    const im=new Image()
    im.onload=()=>{g.drawImage(im,0,0,512,192);map.needsUpdate=true}
    // Detalle de la propia sede, archivo Restaurante El Corral Av PS Bogotá de Wikimedia Commons.
    im.src='data:image/jpeg;base64,'+[
      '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',
      'DOr1c4lenWT90U6SXAq/nOs6usPyReI3atZlcmxtVTLX2lK/eNPBn07fcPLV6vJeoHbuOtZ9lGxXillH2pk+JfmOZ8C3fp/Q9n49',
      'EVjlmnQqO4Nqr3gi+GJZ3kAV6fBgmYvNWfTr+p9lGKveCU9mJKd5r0NmrHbxWhjTuSfaWOV5XwF369PoOdLKsUu1azK5KDoDZru5',
      'ln0pZD+otlV5Z46z4gcqcmQnWp63nM4avjrAZS5nwl4dLIO1dq8+TrJdq6+PlRzsFurtXHUPmcMlI+1PO4s4ec4aD65dddfnt1o9',
      '0Dy5GlyjtHo6NMl0YJ8opGpA5XCZ4U6yIHKxe44sbn7Z3NHD0dWIWiNZU9bZrxqyTosq3PzRuOAariOVY/bjsoWfBsJcfJoUQ6aV',
      'IYmdDudGnK0eMECseuflSn+dzbKxm6UPrUjdT2tEl7JY5L8W9s8nxPgYrxWX4rqm4hp0mLQfFdV/WfZxfmk3aVvcQ7S+T/c9Z/PP',
      'ynP49BVjVmPjUqnkqvi2isfgHZjWeSjCjoOR5enqn3U86Ll+8B+GIeVS2qsfuNEpQNu/l0YydXwauvXqnnS4vGbxXx5dw29banEb',
      'tR2zr3eiOgVaZzPrrhr9J5U6NzKo7Vr/AHi4FLza7d+3pcf0OnVnEnxAzW8xLoU4UvQ1dAkqXavg1O53m/ni0u1dJeU69b40tvjr',
      'z8XV0hpadqODwdS+HgyW6vtQ4D/PW8DUtJzmDucNrz73n+fFgnWcPPeBtjw3uRWqd7Sk70PucngeRyR6FuBorcegsDgzBWdEl9/E',
      'PI3P8A+s+x/WDlYyODbJJ5B7EUh2cfJKj0CjXYu3FvU1yPRzd8K4gwWcx+FZ/SXKnDpzT8Nfh7SH6CH0vP2fg8IBE4VcH+H1q/s3',
      'CcHm5oxyk/R0sydc+2q4QJJwaTNtVGNwPnvcn+Fk/wD0T+4GUDVyt9mx4R//2Q=='
    ].join('')
  }
  mats[clave]=new T.MeshBasicMaterial({map})
  return clave
}

function esquinaCorralP59(b,[id,pisos,,ring],n,T,altura,mats){
  const corral=id===1382636433,tono=corral?0xc3b69a:0xa46c52,H=corral?6.62:pisos*3.12+.20
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const [x,z]=ring.reduce(([a,e],[x,z])=>[a+x/ring.length,e+z/ring.length],[0,0])
  const base=altura(x,z),P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.08)),z]
  const B={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const a=ring[i],e=ring[(i+giro+ring.length)%ring.length],f=frente(B,a,e),l=f.largo
    if(l<.08)continue
    if(corral&&e[0]-a[0]>13&&Math.min(a[1],e[1])<-2236){
      f.plano('solid',tono,0,l,-.23,H,0)
      f.perfil(0x443d34,.047,l-.055,5.34,H,.045,.38)
      f.plano('glass',0x495850,.18,l-.18,3.22,5.32,.102)
      f.plano('glass',0x515d53,.23,l-.21,.42,2.92,.102)
      for(let u=.33;u<l-.19;u+=1.43){
        f.plano('steel',0x52544a,u,u+.046,.43,2.93,.141)
        f.plano('steel',0x52544a,u,u+.046,3.27,5.35,.141)
      }
      f.plano('glass',0x92a39b,.20,l-.19,5.39,5.95,.572)
      f.plano('steel',0x777d72,.19,l-.18,5.95,5.995,.584)
      for(let u=.39;u<l-.20;u+=1.30)
        f.plano('steel',0x7e847a,u,u+.037,5.39,5.97,.600)
      const logo=rótulosSurP59(T,mats,true)
      f.plano('solid',0x4b3a31,l*.19,l*.88,5.34,6.58,.587)
      avisoPepeSierra(B,f,logo,l*.24,l*.24+1.73,5.41,6.55,.613)
      avisoPepeSierra(B,f,letrasCorralP61(T,mats),l*.24+1.83,l*.85,5.40,6.54,.613)
      avisoPepeSierra(B,f,logo,l*.70,l*.70+1.41,2.71,3.64,.168)
      const v=[f.p(.12,3.06,.07),f.p(.12,2.84,1.16),f.p(l-.12,2.84,1.16),f.p(l-.12,3.06,.07)]
      B.face('solid',v,0xc4bda9);B.face('solid',v.slice().reverse(),0xa79e87)
      for(const u of [l*.13,l*.40,l*.68,l*.90]){
        b.rod('steel',0x51564b,P(f.p(u,3.82,.17)),P(f.p(u,2.87,1.18)),.038,.034,8)
        b.rod('steel',0x51564b,P(f.p(u,.25,2.19)),P(f.p(u,1.14,2.19)),.036,.031,8)
      }
      b.rod('steel',0x51564b,P(f.p(l*.13,1.14,2.19)),P(f.p(l*.90,1.14,2.19)),.039,.037,8)
    }else f.plano(corral?'solid':'clay',tono,0,l,-.23,H,0)
    if(corral||l<3)continue
    const columnas=Math.max(1,Math.round(l/3.16)),w=l/columnas
    for(let k=0;k<pisos;k++){
      const y=k*3.12
      f.perfil(0xb7ad9d,.044,l-.052,y+.31,y+.53,.032,.22)
      for(let j=0;j<columnas;j++){
        const a=j*w+.27,e=(j+1)*w-.27
        f.plano('steel',0x605e55,a,e,y+.68,y+2.58,.064)
        f.plano('glass',0x536663,a+.052,e-.052,y+.735,y+2.52,.093)
        if(n===2)f.plano('steel',0x8b8b7a,(a+e)*.50-.024,(a+e)*.50+.024,y+.73,y+2.52,.128)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa3a193)
  }
  if(!corral){
    b.box('cement',0xbeb49e,...P([x-1.14,H+1.33,z-1.71]),7.80,2.66,6.14,.23)
    b.box('cement',0xa9a18d,...P([x-1.14,H+2.69,z-1.71]),8.10,.15,6.42,.23)
    const cx=x+.73,cz=z-2.24
    b.rod('steel',0x858477,P([cx,H+2.74,cz]),P([cx,H+4.00,cz]),.57,.56,12)
    b.rod('steel',0x999789,P([cx,H+3.94,cz]),P([cx,H+4.10,cz]),.57,.41,12)
  }
}

function marcaCruceP62PepeSierra(T,mats,clave){
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas'),g=c.getContext('2d')
  const casa=clave==='HomeSentryPepeSierraP62',banco=clave==='CajaSocialPepeSierraP62'
  c.width=casa?192:banco?512:760
  c.height=casa?192:banco?110:176
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=8
  if(casa){
    // Emblema del vigía y la estrella tal como figura en la fachada oficial.
    g.scale(4,4)
    for(const [color,trazo] of [
  [
    "white",
    "M6.50862 0H41.3264C44.4585 0 47.0001 2.5442 47.0001 5.67948V39.7421C47.0001 42.8774 44.4585 45.4216 41.3264 45.4216H6.50862C3.37655 45.4216 0.834961 42.8774 0.834961 39.7421V5.67948C0.834961 2.5442 3.37655 0 6.50862 0Z"
  ],
  [
    "#034EA2",
    "M16.5123 36.6325L8.55953 41.9579L11.723 33.029L4.29502 27.4409H13.7026L15.5568 22.2068L7.57256 2.13019H6.50857C4.54889 2.13019 2.96289 3.72067 2.96289 5.67951V39.7421C2.96289 41.7038 4.55174 43.2914 6.50857 43.2914H23.946L23.3413 41.7695L16.5095 36.6297L16.5123 36.6325Z"
  ],
  [
    "#FF0000",
    "M11.0898 4.603L10.1057 2.13019H31.7107C28.2449 2.99253 25.2611 5.097 23.9119 6.24488C22.8422 7.15577 22.1861 7.77826 20.6543 7.77826C17.6563 7.77826 16.3556 4.51734 12.2793 4.51734C11.8315 4.51734 11.435 4.55161 11.0898 4.60586V4.603ZM41.3265 2.13019H37.3843C41.4834 3.28093 44.5384 6.60467 44.5384 6.60467L37.7865 16.219L38.9076 18.9059C38.9076 18.9059 39.1557 19.4942 38.8106 19.9567C38.3428 20.5792 38.454 20.7877 38.6851 21.5187C38.9161 22.2497 40.1627 25.3535 40.1627 25.3535C40.1627 25.3535 40.8644 26.6242 39.441 26.6242C38.0176 26.6242 38.3627 27.4266 38.377 27.6893C38.3941 27.9805 38.4797 28.4974 38.4455 28.2404C38.4455 28.2404 38.5995 28.8058 37.9463 29.0114C37.293 29.2169 37.2759 29.4425 37.7751 29.5967C38.2743 29.7509 38.2743 30.0821 38.1374 30.4391C38.0005 30.7989 38.0318 31.0073 38.0005 31.2814C37.9662 31.5898 37.9149 32.1067 37.9149 32.1067C37.9149 32.1067 37.9491 33.3973 36.0265 33.3973H34.0241C34.0241 33.3973 32.8631 33.2488 32.8631 34.5852V36.1414L36.1863 37.0837L34.5746 43.2971H41.3265C43.2862 43.2971 44.8722 41.7067 44.8722 39.7478V5.67951C44.8722 3.71782 43.2833 2.13019 41.3265 2.13019ZM34.3749 38.2773L32.923 43.2943H26.482L12.0055 6.90449C15.845 7.05869 17.2883 10.0626 20.6515 10.0626C22.1833 10.0626 23.5667 9.30878 24.6621 8.42645C26.8443 6.67035 30.0362 3.92912 34.6973 3.92912C35.0852 3.92912 35.4674 3.95767 35.8383 4.00907V6.40765C34.9797 6.57897 34.335 7.33852 34.335 8.24655C34.335 9.28308 35.1736 10.1226 36.2091 10.1226C37.2446 10.1226 38.086 9.28308 38.086 8.24655C38.086 7.42133 37.5526 6.72174 36.8138 6.46761V4.20039C38.7079 4.69152 40.3509 5.76231 41.5946 6.8017L35.3476 15.9591H28.5729C28.7783 16.7729 28.8867 17.6238 28.8867 18.5005C28.8867 22.4296 26.7102 25.8475 23.4983 27.615L26.8471 36.15L34.3749 38.2687V38.2773ZM22.7737 25.7761C25.2583 24.3084 26.927 21.6015 26.927 18.5062C26.927 17.621 26.7901 16.7672 26.5391 15.9648H18.9257L22.7737 25.779V25.7761ZM33.4849 22.1554C34.1182 22.3467 35.2849 22.5895 35.2849 22.5895C35.2849 22.5895 35.7555 22.7208 36.0551 22.5495C36.3546 22.3782 36.2433 22.1126 36.249 21.9184C36.2576 21.6557 36.2176 21.3502 36.8024 20.7477C36.8024 20.7477 36.8024 19.9139 36.152 19.9139C35.5017 19.9139 35.476 20.5649 34.6773 21.0018C33.9299 21.4102 33.5021 21.6414 33.5021 21.6414C33.5021 21.6414 32.8545 21.967 33.4878 22.1583L33.4849 22.1554Z"
  ]
]){
      g.fillStyle=color
      g.fill(new Path2D(trazo))
    }
  }else if(banco){
    g.fillStyle='#1478bb'
    g.fillRect(0,0,c.width,c.height)
    g.save()
    g.translate(125,1)
    g.scale(1.02,.96)
    g.fillStyle='#fff'
    for(const trazo of [
  "m87.57,92.76c.29.11.59.2.9.27.31.08.7.12,1.15.12.71,0,1.25-.15,1.6-.44.35-.29.53-.69.53-1.19,0-.24-.04-.45-.11-.63-.07-.17-.18-.32-.33-.45-.15-.13-.33-.24-.55-.35-.22-.1-.48-.22-.78-.34l-.75-.3c-.25-.1-.49-.22-.69-.35-.21-.13-.39-.28-.54-.47-.15-.18-.27-.39-.36-.63-.09-.24-.13-.52-.13-.86,0-.79.27-1.41.81-1.86.54-.45,1.3-.67,2.28-.67.42,0,.82.04,1.19.11.38.07.71.16,1,.26-.04.37-.14.73-.29,1.09-.24-.09-.51-.17-.82-.24-.31-.07-.66-.1-1.05-.1-.55,0-.97.11-1.27.33-.3.22-.45.56-.45,1,0,.18.04.35.11.49.07.14.17.27.29.38.12.11.27.21.43.3.16.09.34.17.52.24l.73.29c.35.14.66.28.93.44.27.15.5.33.69.54.19.21.34.45.44.73.1.28.15.6.15.98,0,.9-.31,1.61-.93,2.13-.62.52-1.49.78-2.6.78-.27,0-.52,0-.73-.03-.22-.02-.42-.04-.61-.08-.19-.03-.37-.08-.54-.13-.17-.05-.35-.11-.54-.17.02-.19.06-.39.12-.59.06-.2.13-.4.2-.59",
  "m95.15,87.47c.1-.02.2-.03.33-.04.12,0,.23-.01.32-.01.09,0,.2,0,.33.01.12,0,.23.02.33.04v3.68c0,.42.04.77.12,1.04.08.27.2.49.35.65.16.16.35.27.58.33.23.06.49.09.79.09.45,0,.82-.05,1.14-.14v-5.64c.09-.02.2-.03.32-.04.12,0,.22-.01.32-.01s.2,0,.32.01c.12,0,.22.02.32.04v6.51c-.31.09-.67.17-1.09.25-.42.08-.86.12-1.31.12-.43,0-.83-.04-1.21-.11-.38-.07-.71-.22-1-.45-.29-.23-.51-.55-.68-.96-.17-.41-.25-.95-.25-1.62v-3.73Z",
  "m106.61,84.59c.09-.02.2-.03.32-.04.12,0,.22-.01.32-.01s.2,0,.33.01c.12,0,.23.02.33.04v3.69c.16-.26.4-.49.73-.68.33-.19.73-.29,1.2-.29.4,0,.77.07,1.11.2.34.13.63.33.88.61.24.28.43.63.57,1.05.13.42.2.92.2,1.5,0,1.15-.32,2.05-.97,2.7-.65.65-1.59.98-2.81.98-.38,0-.78-.04-1.18-.11-.41-.07-.75-.16-1.03-.25v-9.38Zm1.29,8.51c.16.05.32.09.5.11.18.02.36.03.56.03.32,0,.62-.05.9-.15.27-.1.51-.25.71-.46.2-.2.36-.46.48-.78.12-.32.18-.7.18-1.13,0-.73-.13-1.29-.38-1.69-.25-.4-.67-.6-1.26-.6-.2,0-.4.03-.59.1-.2.07-.38.17-.54.31-.17.14-.3.34-.4.58-.1.24-.15.53-.15.87v2.81Z",
  "m118.02,89.76c0-.52-.13-.87-.39-1.07-.26-.2-.64-.3-1.14-.3-.3,0-.59.03-.86.07-.27.05-.53.11-.78.19-.16-.29-.25-.63-.25-1.03.3-.1.62-.17.98-.22.36-.05.7-.08,1.03-.08.87,0,1.54.2,1.99.6.45.4.68,1.03.68,1.91v4.2c-.31.07-.68.14-1.11.22-.44.07-.88.11-1.33.11-.43,0-.81-.04-1.16-.12-.34-.08-.64-.21-.88-.38-.24-.17-.43-.4-.55-.67-.13-.27-.2-.6-.2-.98s.08-.71.23-.99c.15-.28.36-.52.62-.71.26-.19.56-.33.9-.42.34-.09.7-.14,1.07-.14.28,0,.51,0,.69.02.18.01.33.03.45.05v-.25Zm0,1.27c-.13-.02-.3-.03-.5-.05-.2-.01-.37-.02-.51-.02-.54,0-.95.1-1.24.3-.28.2-.43.51-.43.91,0,.26.05.47.14.62.1.15.22.26.36.34.14.08.3.13.48.14.17.02.34.03.5.03.2,0,.41-.01.62-.03.21-.02.4-.05.57-.1v-2.13Z",
  "m121.37,87.47c.1-.02.19-.03.28-.04.09,0,.19-.01.28-.01s.19,0,.27.01c.08,0,.17.02.27.04.03.13.05.31.08.53.03.22.04.41.04.56.09-.15.2-.3.33-.45.14-.15.29-.28.46-.4.17-.12.38-.21.6-.29.23-.08.48-.11.75-.11.77,0,1.33.22,1.7.66.37.44.55,1.09.55,1.96v4.25c-.1.02-.21.03-.33.04-.12,0-.23.01-.33.01s-.2,0-.32-.01c-.12,0-.22-.02-.32-.04v-3.9c0-.62-.1-1.08-.29-1.37-.19-.29-.5-.44-.92-.44-.24,0-.47.04-.69.13-.22.09-.41.22-.58.41-.17.18-.3.42-.4.71-.1.29-.15.64-.15,1.05v3.4c-.1.02-.2.03-.32.04-.12,0-.22.01-.32.01s-.2,0-.33-.01c-.12,0-.23-.02-.33-.04v-6.71Z",
  "m134.06,93.02c.07.12.13.27.18.46.05.18.08.37.09.56-.51.2-1.1.3-1.77.3-1.12,0-1.96-.32-2.53-.95-.57-.63-.85-1.48-.85-2.56,0-.5.07-.96.21-1.38.14-.43.35-.8.62-1.11.27-.31.62-.56,1.03-.74.41-.18.89-.28,1.43-.28.37,0,.69.02.97.07.28.04.54.11.8.21,0,.15-.02.32-.06.52-.04.2-.09.37-.16.52-.43-.15-.92-.22-1.47-.22-.67,0-1.17.22-1.5.67-.33.44-.5,1.03-.5,1.77,0,.84.19,1.45.56,1.84.37.39.89.58,1.54.58.26,0,.5-.02.73-.05.22-.03.45-.1.67-.18",
  "m138.76,94.35c-.52,0-.98-.09-1.37-.27-.39-.18-.72-.42-.98-.74-.26-.31-.46-.68-.58-1.11-.13-.43-.19-.89-.19-1.39s.06-.96.19-1.38c.13-.43.32-.8.58-1.11.26-.31.59-.56.98-.75.39-.18.85-.27,1.37-.27s.98.09,1.37.27c.39.18.72.43.98.75.26.31.46.69.58,1.11.13.43.19.89.19,1.38s-.06.96-.19,1.39c-.13.43-.32.8-.58,1.11-.26.32-.59.56-.98.74-.39.18-.85.27-1.37.27m0-1.03c.6,0,1.05-.22,1.33-.65.29-.44.43-1.04.43-1.82s-.15-1.38-.43-1.81c-.29-.43-.73-.65-1.33-.65s-1.04.22-1.33.65c-.28.43-.43,1.04-.43,1.81s.14,1.38.43,1.82c.28.44.73.65,1.33.65",
  "m151.02,89.76c0-.52-.13-.87-.39-1.07-.26-.2-.64-.3-1.14-.3-.31,0-.59.03-.86.07-.27.05-.53.11-.78.19-.16-.29-.25-.63-.25-1.03.3-.1.62-.17.98-.22.36-.05.7-.08,1.03-.08.87,0,1.54.2,1.99.6.45.4.68,1.03.68,1.91v4.2c-.31.07-.68.14-1.11.22-.44.07-.88.11-1.33.11-.43,0-.81-.04-1.16-.12-.34-.08-.64-.21-.88-.38-.24-.17-.43-.4-.56-.67-.13-.27-.2-.6-.2-.98s.08-.71.23-.99c.15-.28.36-.52.62-.71.26-.19.56-.33.9-.42.34-.09.7-.14,1.07-.14.28,0,.51,0,.69.02.18.01.33.03.45.05v-.25Zm0,1.27c-.13-.02-.3-.03-.5-.05-.2-.01-.37-.02-.51-.02-.54,0-.95.1-1.24.3-.28.2-.43.51-.43.91,0,.26.05.47.15.62.1.15.21.26.36.34.14.08.3.13.48.14.17.02.34.03.5.03.2,0,.41-.01.62-.03.21-.02.4-.05.57-.1v-2.13Z",
  "m154.63,87.47c.1-.02.19-.03.28-.04.09,0,.19-.01.28-.01s.18,0,.27.01c.08,0,.17.02.27.04.03.13.05.3.08.52.03.21.04.39.04.54.08-.16.18-.31.29-.45.12-.14.26-.27.42-.38.16-.11.35-.21.55-.27.21-.07.44-.11.69-.11.52,0,.93.11,1.21.32.28.21.5.51.65.9.09-.15.19-.3.32-.45.13-.15.27-.28.43-.39.16-.11.34-.21.54-.27.2-.07.43-.11.68-.11.78,0,1.34.22,1.69.66.35.44.53,1.08.53,1.94v4.28c-.1.02-.21.03-.33.04-.12,0-.23.01-.33.01s-.2,0-.32-.01c-.12,0-.23-.02-.32-.04v-3.9c0-.6-.09-1.05-.27-1.36-.18-.3-.48-.45-.9-.45-.45,0-.8.16-1.08.48-.27.32-.41.8-.41,1.43v3.79c-.1.02-.2.03-.32.04-.12,0-.23.01-.32.01s-.2,0-.32-.01-.22-.02-.32-.04v-3.99c0-.58-.09-1.02-.26-1.32-.17-.29-.45-.44-.84-.44-.22,0-.42.05-.62.15-.19.09-.36.24-.5.43-.14.19-.26.43-.34.73-.08.29-.12.63-.12,1.01v3.43c-.1.02-.2.03-.32.04-.12,0-.22.01-.32.01s-.21,0-.33-.01c-.12,0-.23-.02-.33-.04v-6.71Z",
  "m166.59,88.5h-.85c-.02-.07-.03-.15-.04-.24,0-.09-.01-.18-.01-.27s0-.18.01-.27c0-.09.02-.17.04-.24h2.12v6.71c-.1.02-.2.03-.32.04-.12,0-.22.01-.32.01-.09,0-.19,0-.31-.01-.12,0-.22-.02-.32-.04v-5.69Zm-.29-2.5c-.02-.11-.03-.22-.03-.34,0-.12,0-.23,0-.32s0-.21,0-.33c0-.12.01-.23.03-.33.11-.02.24-.03.37-.04.13,0,.24-.01.34-.01s.21,0,.34.01c.13,0,.25.02.35.04.02.1.03.21.03.33,0,.12,0,.23,0,.33s0,.2,0,.32c0,.12-.02.24-.03.34-.1.02-.22.03-.35.04-.13,0-.24.01-.33.01-.1,0-.22,0-.35-.01-.13,0-.25-.02-.37-.04",
  "m173.96,93.32c.78.02,1.34.18,1.69.5.35.31.52.74.52,1.3,0,.36-.09.68-.27.96-.18.28-.44.53-.76.73-.32.21-.7.36-1.15.47-.44.11-.92.16-1.43.16-.9,0-1.58-.14-2.05-.42-.47-.28-.71-.72-.71-1.32,0-.36.1-.68.29-.96.19-.29.44-.51.75-.68-.18-.11-.32-.25-.44-.42-.12-.17-.18-.38-.18-.64,0-.32.07-.6.22-.84.14-.23.34-.44.58-.63-.29-.2-.52-.46-.69-.78-.17-.32-.26-.68-.26-1.08,0-.33.06-.64.18-.93.12-.29.3-.54.53-.75.23-.21.52-.38.86-.5.34-.12.73-.18,1.17-.18.39,0,.75.06,1.07.17.32.11.59.26.82.43.17-.14.41-.25.71-.35.3-.09.62-.14.98-.14.03.16.05.35.05.55,0,.1,0,.2-.01.3,0,.11-.02.21-.04.32h-1.18c.1.15.17.31.22.48.05.18.08.38.08.6,0,.36-.07.68-.2.97-.13.29-.32.53-.56.74-.24.21-.53.36-.86.47-.33.11-.69.16-1.09.16-.36,0-.68-.04-.97-.12-.12.07-.24.18-.36.32-.12.14-.18.3-.18.47,0,.16.06.29.17.41.11.12.37.18.76.19l1.74.03Zm-1.77,1.03c-.39,0-.69.1-.88.31s-.29.48-.29.79c0,.19.04.35.12.47.08.12.19.22.33.29.14.07.31.13.51.16.2.03.41.04.65.04.7,0,1.24-.11,1.64-.35.39-.23.59-.52.59-.87,0-.26-.08-.46-.25-.6-.17-.14-.47-.21-.92-.22l-1.49-.03Zm.6-3.27c.47,0,.82-.13,1.05-.39.23-.26.34-.6.34-1.01s-.11-.76-.34-1.03c-.23-.27-.57-.4-1.05-.4s-.82.13-1.04.4c-.22.27-.33.61-.33,1.03s.11.74.33,1.01c.22.26.57.39,1.04.39",
  "m180.58,94.35c-.52,0-.98-.09-1.37-.27-.39-.18-.72-.42-.98-.74-.26-.31-.46-.68-.58-1.11-.13-.43-.19-.89-.19-1.39s.06-.96.19-1.38c.13-.43.32-.8.58-1.11.26-.31.59-.56.98-.75.39-.18.85-.27,1.37-.27s.98.09,1.37.27c.39.18.72.43.98.75.26.31.46.69.58,1.11.13.43.19.89.19,1.38s-.06.96-.19,1.39c-.13.43-.32.8-.58,1.11-.26.32-.59.56-.98.74-.39.18-.85.27-1.37.27m0-1.03c.6,0,1.05-.22,1.34-.65.29-.44.43-1.04.43-1.82s-.14-1.38-.43-1.81c-.29-.43-.73-.65-1.34-.65s-1.04.22-1.33.65c-.28.43-.43,1.04-.43,1.81s.14,1.38.43,1.82c.28.44.73.65,1.33.65",
  "m185.54,94.19c-.02-.12-.03-.24-.05-.36-.01-.12-.02-.24-.02-.36s0-.24.02-.37c.01-.13.03-.25.05-.37.12-.02.24-.03.36-.04.12,0,.24-.01.36-.01s.24,0,.37.01c.12.01.24.02.37.04.02.12.03.24.05.37.01.12.02.24.02.37s0,.24-.02.37c-.01.12-.03.24-.05.37-.12.02-.24.03-.36.04-.12,0-.24.01-.36.01s-.25,0-.37-.01c-.12,0-.24-.02-.37-.04",
  "m89.19,103.82c-.34,0-.62-.26-.64-.6-.02-.36.25-.66.6-.69.44-.03,43.95-2.88,61.4-2.56,17.43.32,24.73.59,24.8.59.36.01.63.31.62.67-.01.36-.31.63-.67.62-.07,0-7.37-.27-24.78-.59-17.39-.32-60.86,2.53-61.3,2.56-.01,0-.03,0-.04,0",
  "m183.36,102.05h-.03l-4.38-.18c-.36-.01-.63-.32-.62-.67.01-.36.31-.63.67-.62l4.38.18c.36.01.63.32.62.67-.01.35-.3.62-.64.62",
  "m187.02,102.27s-.03,0-.05,0l-1.29-.09c-.36-.03-.62-.34-.6-.69.03-.36.34-.62.69-.6l1.29.09c.36.03.62.33.6.69-.02.34-.31.6-.64.6",
  "m89.86,44.35c.92.07,1.77.1,2.55.1,1.25,0,2.44-.11,3.54-.34,1.12-.23,2.11-.61,2.94-1.14.84-.53,1.52-1.24,2.01-2.11.5-.87.75-1.94.75-3.17,0-1.02-.16-1.89-.47-2.61-.31-.72-.72-1.32-1.21-1.8-.5-.47-1.06-.84-1.67-1.1-.21-.09-.43-.17-.64-.24.1-.06.19-.11.29-.17.46-.3.87-.67,1.21-1.11.35-.45.63-.96.83-1.53.2-.57.31-1.2.31-1.87,0-1.08-.2-2.03-.61-2.79-.4-.77-.97-1.4-1.69-1.89-.71-.48-1.57-.83-2.57-1.04-1.76-.38-3.98-.36-6.01-.22-.92.07-1.65.15-2.17.25l-.29.06v22.41l.31.04c.82.1,1.68.18,2.6.26m.88-13.68v-6.2c.18-.02.38-.04.61-.05.37-.01.75-.03,1.15-.03,1.25,0,2.24.26,2.96.78.68.5,1.02,1.24,1.02,2.28s-.32,1.87-.96,2.4c-.66.54-1.64.81-2.92.81h-1.85Zm6.59,5.18c.23.46.35,1.05.35,1.73s-.13,1.28-.38,1.71c-.26.44-.6.8-1.03,1.06-.44.27-.97.46-1.56.57-.98.19-2.1.2-3.26.15-.27-.01-.51-.03-.72-.05v-7.08h2.18c.7,0,1.36.06,1.96.19.58.13,1.08.33,1.49.61.41.28.72.64.96,1.11",
  "m105.64,43.24c.59.43,1.32.74,2.16.94.81.19,1.74.28,2.76.28s2.12-.09,3.16-.26c1.03-.18,1.88-.34,2.6-.5l.28-.07v-10.02c0-2.12-.57-3.69-1.7-4.68-1.12-.97-2.74-1.47-4.85-1.47-.77,0-1.6.06-2.45.18-.85.12-1.63.3-2.33.53l-.25.08v.26c0,.99.21,1.86.63,2.58l.14.25.28-.09c.56-.17,1.16-.32,1.76-.43.59-.11,1.24-.16,1.92-.16,1.06,0,1.88.21,2.42.63.51.39.76,1.13.76,2.2v.16c-.2-.02-.41-.04-.66-.06-.42-.03-.96-.05-1.62-.05-.89,0-1.75.11-2.58.33-.83.22-1.57.57-2.21,1.02-.65.47-1.17,1.06-1.55,1.76-.38.71-.57,1.54-.57,2.46s.17,1.76.49,2.43c.33.68.8,1.24,1.4,1.68m1.83-4.18c0-.83.28-1.43.83-1.82.59-.42,1.49-.63,2.65-.63.32,0,.7.02,1.15.06.31.03.58.05.82.08v4.33c-.3.07-.63.12-.99.16-.87.08-1.63.1-2.52.01-.36-.04-.68-.13-.97-.29-.28-.15-.51-.37-.7-.67-.18-.28-.28-.7-.28-1.23",
  "m129.79,31.73c.4.61.61,1.62.61,2.97v9.33l.3.06c.23.04.5.07.78.09.28.02.54.03.77.03s.48-.01.78-.03c.29-.02.56-.05.8-.09l.29-.06v-10.15c0-2.08-.45-3.68-1.35-4.76-.91-1.1-2.34-1.66-4.22-1.66-.66,0-1.27.09-1.84.28-.55.18-1.05.42-1.49.71-.42.28-.8.62-1.14.98-.07.08-.13.16-.2.23-.01-.09-.02-.19-.03-.29-.07-.53-.13-.94-.19-1.25l-.05-.24-.24-.05c-.23-.04-.44-.07-.65-.09-.41-.04-.9-.04-1.34,0-.22.02-.45.05-.68.09l-.3.05v16.16l.3.06c.23.04.5.07.8.09.59.04.99.04,1.55,0,.29-.02.55-.05.79-.09l.3-.06v-8.18c0-.9.11-1.69.33-2.32.21-.63.5-1.14.85-1.53.35-.38.76-.67,1.2-.84.46-.19.95-.28,1.48-.28.84,0,1.44.28,1.82.85",
  "m149.41,42c-.13-.45-.29-.84-.46-1.14l-.16-.27-.29.11c-.5.19-1,.33-1.49.4-.48.08-1.03.12-1.62.12-1.43,0-2.52-.41-3.32-1.24-.8-.82-1.21-2.17-1.21-4.01,0-1.61.37-2.92,1.08-3.88.7-.94,1.75-1.4,3.19-1.4,1.23,0,2.32.16,3.28.5l.3.11.14-.29c.18-.37.31-.8.41-1.28.1-.48.14-.9.14-1.27v-.25l-.24-.09c-.6-.23-1.25-.4-1.92-.51-.66-.1-1.43-.16-2.3-.16-1.3,0-2.46.22-3.45.67-.99.45-1.84,1.06-2.5,1.82-.67.76-1.18,1.67-1.51,2.7-.34,1.02-.51,2.14-.51,3.33,0,2.57.7,4.64,2.07,6.17,1.37,1.53,3.43,2.32,6.11,2.32,1.57,0,3-.24,4.23-.72l.24-.1v-.26c-.03-.47-.11-.94-.23-1.39",
  "m164.8,29.95c-.64-.77-1.44-1.38-2.4-1.83-.95-.44-2.07-.67-3.33-.67s-2.38.23-3.33.67c-.95.45-1.76,1.06-2.4,1.83-.63.76-1.11,1.67-1.42,2.71-.3,1.02-.45,2.14-.45,3.32s.15,2.3.45,3.32c.31,1.03.79,1.94,1.42,2.7.64.77,1.45,1.38,2.4,1.82.95.43,2.07.65,3.33.65s2.38-.22,3.33-.65c.96-.44,1.76-1.05,2.4-1.82.63-.76,1.12-1.67,1.42-2.7.3-1.02.46-2.14.46-3.32s-.16-2.29-.46-3.32c-.3-1.04-.79-1.94-1.42-2.71m-5.73,11.39c-1.28,0-2.18-.44-2.77-1.35-.62-.94-.93-2.29-.93-4.01s.31-3.07.93-4c.59-.9,1.49-1.34,2.77-1.34s2.19.44,2.79,1.34c.62.93.94,2.28.94,4s-.31,3.07-.94,4.01c-.61.91-1.51,1.35-2.79,1.35",
  "m101.52,70.27l-.16-.3-.31.14c-.58.25-1.2.44-1.87.58-.66.14-1.42.21-2.23.21-1.04,0-1.99-.17-2.83-.49-.82-.32-1.54-.81-2.12-1.45-.59-.65-1.05-1.48-1.38-2.47-.33-1.01-.5-2.23-.5-3.62,0-2.71.59-4.8,1.75-6.23,1.16-1.42,2.75-2.11,4.85-2.11.5,0,.94.02,1.32.04.38.04.72.08,1.04.13.31.06.61.13.88.2.28.08.56.17.86.27l.32.11.13-.31c.18-.45.35-.88.48-1.28.14-.42.23-.88.27-1.37l.03-.28-.27-.09c-.65-.23-1.4-.42-2.26-.59-.85-.16-1.87-.25-3.04-.25-1.6,0-3.06.28-4.35.83-1.3.56-2.41,1.36-3.31,2.39-.9,1.02-1.59,2.27-2.07,3.72-.47,1.44-.71,3.06-.71,4.83s.24,3.35.71,4.75c.48,1.42,1.18,2.64,2.08,3.63.9,1,2.02,1.77,3.33,2.31,1.3.53,2.78.8,4.4.8,1.04,0,2.03-.08,2.94-.25.92-.16,1.82-.44,2.69-.81l.26-.11-.04-.28c-.13-.84-.43-1.73-.89-2.63",
  "m110.75,57.34c-.78,0-1.6.06-2.45.18-.84.12-1.63.3-2.33.53l-.25.08v.26c0,.99.21,1.86.63,2.58l.14.25.28-.09c.56-.17,1.16-.32,1.76-.43.59-.11,1.24-.16,1.92-.16,1.06,0,1.88.21,2.41.62.51.39.77,1.13.77,2.2v.17c-.2-.02-.41-.04-.66-.06-.42-.04-.96-.05-1.62-.05-.89,0-1.76.11-2.58.33-.83.22-1.57.57-2.21,1.03-.65.47-1.17,1.06-1.55,1.76-.38.71-.57,1.53-.57,2.46s.16,1.75.49,2.42c.33.68.8,1.25,1.4,1.69.59.43,1.32.74,2.16.93.82.19,1.75.28,2.77.28s2.12-.09,3.15-.26c1.04-.18,1.89-.34,2.59-.5l.29-.07v-10.02c0-2.12-.57-3.7-1.7-4.68-1.12-.98-2.75-1.47-4.85-1.47m2.88,9.29v4.33c-.3.06-.63.12-.99.16-.87.09-1.63.1-2.52.02-.36-.04-.68-.13-.97-.3-.28-.15-.51-.37-.7-.67-.18-.28-.28-.69-.28-1.22,0-.83.27-1.43.83-1.83.59-.42,1.49-.63,2.65-.63.32,0,.7.02,1.15.06.32.03.59.05.82.08",
  "m120.13,57.98c-.04.18-.08.38-.1.62-.02.22-.03.44-.03.66s.01.43.03.66c.02.23.06.44.1.62l.07.27h1.88v13.49c0,.55-.07.98-.21,1.27-.14.29-.3.5-.49.63-.2.14-.4.22-.63.26-.92.13-1.73.04-2.35-.17l-.32-.11-.13.31c-.15.35-.27.74-.36,1.16-.08.42-.14.84-.16,1.24l-.02.27.26.09c.78.28,1.75.42,2.87.42.72,0,1.39-.09,2.01-.26.63-.17,1.2-.47,1.67-.87.47-.41.85-.96,1.12-1.61.25-.64.38-1.46.38-2.41v-16.79h-5.55l-.07.27Z",
  "m121.4,54.93l.27.04c.27.04.56.08.86.11.32.03.59.05.83.05s.51-.01.81-.05c.3-.03.58-.07.83-.11l.26-.04.04-.27c.04-.29.07-.56.1-.82.02-.27.03-.51.03-.74s-.01-.48-.03-.74c-.02-.26-.06-.53-.1-.8l-.04-.26-.26-.04c-.25-.04-.52-.07-.83-.11-.61-.06-.99-.06-1.63,0-.31.03-.6.07-.86.11l-.26.04-.04.27c-.05.27-.08.54-.1.8-.02.26-.03.51-.03.74s.01.48.03.74c.02.26.04.53.09.82l.04.26Z",
  "m135.21,57.34c-.78,0-1.6.06-2.45.18-.84.12-1.63.3-2.33.53l-.25.08v.26c0,.99.21,1.86.62,2.58l.14.25.28-.09c.56-.17,1.16-.32,1.75-.43.59-.11,1.25-.16,1.92-.16,1.07,0,1.88.21,2.42.62.5.39.77,1.13.77,2.2v.17c-.2-.02-.42-.04-.66-.06-.42-.04-.96-.05-1.62-.05-.89,0-1.76.11-2.58.33-.82.22-1.57.57-2.2,1.03-.65.47-1.18,1.06-1.55,1.76-.38.71-.58,1.53-.58,2.46s.16,1.75.49,2.42c.33.68.8,1.25,1.41,1.69.59.43,1.32.74,2.16.93.82.19,1.75.28,2.76.28s2.12-.09,3.15-.26c1.04-.18,1.89-.34,2.6-.5l.28-.07v-10.02c0-2.12-.57-3.7-1.7-4.68-1.12-.98-2.74-1.47-4.84-1.47m2.88,9.29v4.33c-.3.06-.63.12-.99.16-.87.09-1.63.1-2.52.02-.36-.04-.68-.13-.97-.3-.29-.15-.51-.37-.7-.67-.19-.28-.28-.69-.28-1.22,0-.83.27-1.43.83-1.83.59-.42,1.49-.63,2.65-.63.32,0,.7.02,1.15.06.32.03.59.05.82.08",
  "m164.76,63.05c-.47-.5-1.04-.95-1.69-1.31-.65-.36-1.38-.71-2.2-1.03l-1.7-.67c-.42-.17-.81-.34-1.17-.53-.36-.18-.66-.4-.93-.63-.25-.22-.45-.48-.61-.77-.14-.28-.21-.61-.21-.97,0-.92.29-1.58.89-2.03.62-.47,1.53-.7,2.72-.7.88,0,1.67.08,2.36.23.71.16,1.32.34,1.85.53l.33.12.14-.32c.35-.86.59-1.74.69-2.61l.04-.28-.27-.1c-.68-.25-1.47-.46-2.36-.62-.89-.16-1.84-.25-2.83-.25-2.34,0-4.19.55-5.5,1.65-1.33,1.11-2.01,2.66-2.01,4.6,0,.81.11,1.52.32,2.11.22.59.52,1.12.9,1.57.37.46.83.84,1.35,1.16.51.3,1.06.58,1.66.83l1.73.7c.68.28,1.28.54,1.79.78.48.23.89.48,1.21.75.3.25.53.56.67.91.15.36.23.8.23,1.31,0,1.05-.36,1.85-1.1,2.47-.75.61-1.91.93-3.48.93-1.01,0-1.88-.09-2.58-.26-.71-.18-1.4-.39-2.05-.63l-.35-.12-.12.34c-.17.45-.32.91-.46,1.38-.15.48-.24.96-.29,1.43l-.03.29.27.09c.43.14.85.28,1.25.4.42.12.86.23,1.3.31.45.09.94.15,1.45.19.51.04,1.09.06,1.72.06,2.66,0,4.77-.64,6.27-1.89,1.51-1.27,2.29-3.02,2.29-5.21,0-.91-.13-1.71-.38-2.39-.24-.69-.61-1.3-1.09-1.81",
  "m181.65,59.84c-.64-.77-1.44-1.38-2.4-1.82-.95-.45-2.07-.67-3.33-.67s-2.38.22-3.34.67c-.95.45-1.76,1.06-2.4,1.82-.63.77-1.11,1.67-1.42,2.71-.3,1.02-.45,2.13-.45,3.32s.16,2.3.45,3.31c.31,1.03.79,1.94,1.42,2.7.64.77,1.45,1.38,2.4,1.81.95.44,2.07.65,3.33.65s2.38-.22,3.33-.65c.95-.44,1.76-1.05,2.4-1.81.64-.76,1.12-1.67,1.42-2.7.3-1.02.46-2.14.46-3.31s-.15-2.3-.46-3.32c-.31-1.03-.78-1.95-1.42-2.71m-5.73,11.39c-1.28,0-2.18-.44-2.77-1.35-.62-.94-.93-2.29-.93-4.01s.31-3.07.93-4c.59-.9,1.49-1.34,2.77-1.34s2.19.44,2.79,1.34c.62.93.94,2.28.94,4s-.32,3.07-.94,4.01c-.6.91-1.51,1.35-2.79,1.35",
  "m198.25,71.89c-.13-.45-.29-.84-.46-1.14l-.16-.27-.28.12c-.5.19-1,.33-1.49.41-.49.08-1.03.12-1.63.12-1.42,0-2.51-.41-3.32-1.24-.8-.82-1.2-2.17-1.2-4.01,0-1.61.36-2.92,1.08-3.88.7-.94,1.75-1.4,3.19-1.4,1.22,0,2.32.16,3.28.49l.31.11.14-.29c.18-.37.31-.8.41-1.28.1-.49.14-.9.14-1.27v-.25l-.24-.09c-.6-.23-1.25-.39-1.92-.5-.66-.1-1.44-.15-2.3-.15-1.3,0-2.46.22-3.45.67-.99.45-1.83,1.05-2.5,1.82-.67.76-1.18,1.67-1.51,2.7-.33,1.02-.51,2.14-.51,3.33,0,2.57.69,4.64,2.07,6.17,1.38,1.54,3.43,2.32,6.12,2.32,1.57,0,3-.24,4.23-.72l.24-.1v-.26c-.04-.47-.11-.94-.24-1.39",
  "m200.19,57.98c-.05.18-.08.38-.1.62-.02.22-.04.44-.04.66s.01.43.04.66c.02.23.05.44.1.61l.07.28h1.89v13.13l.3.06c.23.04.49.08.78.1.29.02.53.03.74.03.23,0,.49,0,.77-.03.29-.02.55-.06.78-.1l.3-.06v-16.22h-5.56l-.07.27Z",
  "m201.49,54.7l.04.26.26.04c.27.04.57.08.88.1.31.02.59.03.84.03.23,0,.49-.01.79-.03.31-.02.59-.05.84-.1l.26-.04.04-.25c.05-.25.07-.54.08-.83.01-.29.02-.54.02-.77s0-.48-.02-.77c0-.3-.03-.57-.08-.81l-.04-.25-.26-.04c-.25-.04-.53-.08-.85-.1-.62-.04-1-.04-1.62,0-.31.02-.61.05-.88.09l-.26.04-.04.26c-.04.24-.07.51-.08.81-.01.29-.02.55-.02.77s0,.48.02.77c.01.3.04.58.08.83",
  "m214.69,57.34c-.78,0-1.6.06-2.45.18-.84.12-1.63.3-2.33.53l-.25.08v.26c0,.99.21,1.86.62,2.58l.14.25.28-.09c.56-.17,1.16-.32,1.76-.43.6-.11,1.25-.16,1.92-.16,1.06,0,1.88.21,2.42.62.51.39.77,1.13.77,2.2v.17c-.19-.02-.42-.04-.65-.06-.43-.04-.96-.05-1.62-.05-.89,0-1.76.11-2.58.33-.82.22-1.57.57-2.21,1.03-.65.47-1.17,1.06-1.54,1.76-.39.71-.58,1.53-.58,2.46s.17,1.75.49,2.42c.33.68.8,1.25,1.4,1.69.59.43,1.32.74,2.17.93.81.19,1.74.28,2.76.28s2.12-.09,3.15-.26c1.03-.18,1.88-.34,2.6-.5l.28-.07v-10.02c0-2.12-.57-3.7-1.7-4.68-1.12-.98-2.75-1.47-4.85-1.47m2.88,9.29v4.33c-.3.06-.63.12-.99.16-.87.09-1.63.1-2.52.02-.36-.04-.68-.13-.97-.3-.28-.15-.51-.37-.7-.67-.18-.28-.28-.69-.28-1.22,0-.83.27-1.43.83-1.83.59-.42,1.48-.63,2.66-.63.31,0,.69.02,1.15.06.32.03.59.05.82.08",
  "m36.12,14.05c-2.3-.03-4.1,2.89-4.01,6.3.08,3.43,1.88,6.09,4.02,6.12,2.14.01,3.93-2.65,4.01-6.06.08-3.41-1.71-6.34-4.01-6.35",
  "m69.9,47.89c.03-2.3-2.89-4.09-6.3-4.01-3.43.08-6.09,1.87-6.12,4.02-.01,2.14,2.65,3.92,6.07,4.01,3.41.08,6.34-1.72,6.35-4.02",
  "m36.07,81.68c2.3.03,4.09-2.88,4.01-6.3-.08-3.43-1.87-6.09-4.02-6.12-2.14-.01-3.92,2.66-4.01,6.07-.08,3.41,1.72,6.34,4.02,6.35",
  "m2.28,47.84c-.02,2.3,2.89,4.09,6.3,4.01,3.43-.08,6.09-1.87,6.12-4.02.01-2.14-2.66-3.92-6.07-4-3.41-.08-6.34,1.71-6.35,4.01",
  "m58.28,25.77c-1.54-1.57-4.3-1.23-6.26.84-1.97,2.08-2.5,5.03-1.07,6.5,1.43,1.45,4.39.91,6.46-1.04,2.07-1.96,2.42-4.73.87-6.29",
  "m58.28,69.98c1.57-1.54,1.23-4.3-.84-6.26-2.08-1.97-5.03-2.5-6.49-1.08-1.45,1.43-.91,4.4,1.05,6.47,1.96,2.07,4.72,2.42,6.28.87",
  "m14.08,69.98c1.54,1.57,4.3,1.23,6.26-.84,1.97-2.08,2.51-5.03,1.07-6.5-1.44-1.45-4.39-.91-6.47,1.05-2.07,1.96-2.41,4.73-.87,6.29",
  "m14.08,25.77c-1.57,1.54-1.23,4.3.84,6.26,2.08,1.97,5.03,2.5,6.49,1.07,1.45-1.44.91-4.4-1.04-6.47-1.96-2.07-4.73-2.41-6.29-.87",
  "m36.18,33.31c-1.06,0-1.88,1.06-1.84,2.28.04,1.23.86,2.16,1.84,2.17.98,0,1.8-.93,1.84-2.16.04-1.22-.78-2.29-1.84-2.29",
  "m50.75,47.88c0-1.05-1.06-1.87-2.28-1.84-1.24.04-2.16.86-2.17,1.84,0,.98.93,1.8,2.16,1.83,1.22.04,2.29-.78,2.29-1.83",
  "m36.18,62.45c1.05,0,1.88-1.06,1.84-2.28-.04-1.23-.86-2.16-1.84-2.17-.98,0-1.8.94-1.83,2.16-.04,1.23.78,2.29,1.83,2.3",
  "m21.61,47.88c0,1.05,1.06,1.88,2.28,1.83,1.23-.03,2.16-.85,2.17-1.83,0-.98-.93-1.8-2.16-1.84-1.22-.04-2.29.78-2.3,1.84",
  "m25.88,37.58c-.75.74-.58,2.07.31,2.91.9.84,2.13.92,2.83.24.7-.69.61-1.93-.22-2.82-.84-.89-2.17-1.07-2.92-.32",
  "m46.48,37.58c-.74-.75-2.07-.58-2.91.31-.84.9-.92,2.14-.24,2.84.69.69,1.93.61,2.82-.23.89-.84,1.07-2.17.32-2.92",
  "m46.48,58.18c.75-.74.58-2.07-.31-2.92-.9-.84-2.14-.92-2.83-.23-.7.69-.61,1.93.23,2.82.84.89,2.18,1.07,2.92.32",
  "m25.89,58.18c.74.75,2.07.57,2.91-.32.84-.9.92-2.13.23-2.83-.69-.7-1.93-.61-2.82.23-.89.84-1.07,2.17-.32,2.92",
  "m45.07,26.4c-1.5-.64-3.38.57-4.13,2.53-.75,1.97-.19,3.94,1.21,4.54,1.4.59,3.19-.42,4.05-2.34.86-1.92.38-4.11-1.13-4.73",
  "m57.65,38.98c-.61-1.51-2.79-1.99-4.71-1.13-1.93.86-2.92,2.65-2.35,4.07.57,1.4,2.55,1.96,4.52,1.21,1.96-.75,3.17-2.64,2.55-4.15",
  "m57.66,56.77c.64-1.51-.57-3.38-2.53-4.14-1.98-.75-3.94-.19-4.54,1.21-.59,1.4.41,3.19,2.33,4.05,1.92.85,4.11.38,4.73-1.13",
  "m45.08,69.35c1.51-.62,1.99-2.8,1.13-4.71-.86-1.93-2.65-2.92-4.07-2.36-1.41.57-1.96,2.55-1.21,4.52.75,1.96,2.64,3.17,4.15,2.55",
  "m27.29,69.35c1.51.63,3.38-.57,4.13-2.53.76-1.97.19-3.94-1.21-4.54-1.4-.59-3.19.41-4.05,2.33-.86,1.92-.38,4.11,1.12,4.74",
  "m14.71,56.78c.62,1.52,2.8,1.99,4.72,1.13,1.93-.86,2.92-2.65,2.35-4.06-.58-1.41-2.55-1.97-4.52-1.22-1.96.75-3.17,2.63-2.55,4.15",
  "m14.71,38.99c-.64,1.51.57,3.39,2.53,4.13,1.97.76,3.94.19,4.54-1.21.59-1.4-.41-3.2-2.34-4.05-1.91-.86-4.1-.38-4.73,1.13",
  "m27.28,26.4c-1.52.62-1.99,2.79-1.13,4.71.86,1.93,2.65,2.92,4.06,2.35,1.41-.58,1.97-2.55,1.21-4.51-.75-1.96-2.63-3.17-4.14-2.55",
  "m50.91,12.3c-1.22-.52-2.84.69-3.56,2.55-.71,1.87-.34,3.67.8,4.16,1.14.48,2.67-.54,3.47-2.36.8-1.82.51-3.83-.72-4.34",
  "m71.75,33.13c-.5-1.23-2.5-1.52-4.32-.71-1.83.81-2.84,2.35-2.37,3.5.46,1.14,2.27,1.51,4.13.79,1.86-.72,3.06-2.35,2.57-3.58",
  "m71.76,62.6c.52-1.22-.69-2.84-2.55-3.56-1.88-.72-3.68-.34-4.16.8-.48,1.14.54,2.67,2.36,3.48,1.83.8,3.83.5,4.35-.72",
  "m50.92,83.45c1.23-.5,1.52-2.5.71-4.32-.81-1.83-2.36-2.83-3.5-2.37-1.14.47-1.51,2.27-.79,4.13.72,1.86,2.36,3.06,3.58,2.56",
  "m21.46,83.46c1.23.52,2.84-.69,3.55-2.55.72-1.87.34-3.67-.8-4.16-1.14-.47-2.67.54-3.48,2.36-.8,1.82-.5,3.83.72,4.34",
  "m.62,62.62c.5,1.23,2.49,1.52,4.32.71,1.83-.81,2.83-2.35,2.37-3.51-.46-1.14-2.27-1.51-4.13-.79-1.86.73-3.06,2.35-2.56,3.58",
  "m.61,33.15c-.52,1.22.69,2.84,2.55,3.56,1.87.72,3.67.34,4.16-.8.48-1.14-.54-2.67-2.36-3.48-1.82-.8-3.83-.5-4.34.72",
  "m21.44,12.31c-1.24.5-1.53,2.5-.71,4.32.82,1.83,2.36,2.83,3.5,2.37,1.14-.47,1.51-2.27.79-4.13-.72-1.86-2.35-3.07-3.58-2.56",
])g.fill(new Path2D(trazo))
    g.restore()
    g.fillStyle='#f8fbf7'
    for(let i=0;i<13;i++){
      const ángulo=i*2.39996323,radio=6+6.1*Math.sqrt(i)
      g.beginPath()
      g.arc(463+Math.cos(ángulo)*radio,55+Math.sin(ángulo)*radio,1.4+.32*(i%3),0,2*Math.PI)
      g.fill()
    }
  }else{
    g.fillStyle='#e7e4d9'
    g.fillRect(0,0,c.width,c.height)
    if(typeof Image==='function'){
      const imagen=new Image()
      imagen.onload=()=>{g.drawImage(imagen,0,0,c.width,c.height);map.needsUpdate=true}
      // Frente físico de la sede, en la sección Tiendas de Pescuezo.
      imagen.src='data:image/jpeg;base64,'+[
        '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',
        'dXHss/RiX9oyvLwtWHtlltTVwh75VK1qc5qCnalWUAJBGqaVFdpjg4hu9a44w1dArt3jatZEihbFEVSlSaV0rlrXZGww4NOX1ql4',
        'Zm1PNJWOlJUAQeqP0kAaAAAVTQbABpSMdx87mFtCnFoQkVUtSUpHSVGgic8JY+er3jNGH/h1p9YZ+kTAlOKbnu4bhyroXHNW1QvN',
        'hNEpSdCUKrU5TtqNRrIZH2x3XCcR+rPe6Yw42CWYRO9xropubq1PguNh5PUps5T40qHijhOeAr2T6I1W56qY031svD+zX9EdZew9',
        'hlx0WHNvwU9g9E6Tk34CeweidJuFM7/y472NPHos1+txEedUZ3/lskfja6I4WZ9bqY8Ktk1nqkKjZDFFMtA601cNLZeQHG3AUqSd',
        'hH5eg8DG5favd0L8OslTtq6aCvguJ/dOcA4n4CuPjEcgTlc27N6wu3fQFtuChHoIO0KG0EbJJhAZfssbscyaOsPJyrSdqTxSofBU',
        'k/lEi6dy7RD2ZV08tqteXlSlRHxVOA1p0kAEzvgWA3GEXlws3JUwoZW0D+KOC3R8FaNgy7fVJSTJRoLYS2lKEgJSkBKQNgA0AEjV',
        'nzWLlyxL62LhIU42VVdYu2M331KVq7rqK5XUoUKHvUoZI54O8b1oxaoU8pabgLzWZZ1fDwGhbHFOtFg91STlO2Wdh1v7q6s+Wt1t',
        'FxbjVxTdW1NqGoUtK1KSUfnAA6nSC3dbus7lg8ELQflbZwEJBOvfb8Jsq+C4junb3pbC8RdukJZvWDa3gbClsqHddSf4rWpBT8ZP',
        'hNnRU8m9wddo55zZ8wJRUhLJ/qLaupNuD3XmSdV2jndO1uhmUeirza/fyqC7K/QnuqSQl7KOLa6ZLhnpSQodKQZpF67a0TfJAGwX',
        'TYPJP3VOpZJ6alHzhMTTrGJtNNXiW1KX3mXmypLbpT8O3Xo406n4TRIcRrtETlzeYTXzlLl7Z01uEJzXLA/v2kD5ZA4uNjMB4STt',
        'lRINuo1B1BGwg8RLCeOwkBtFxhzrbrDgzBrNVhYO0srFeUrq1RXakT07V9FwaJqlaaZ216LR2jiOhQqk8DNRIjFrS73qv1KSFJYY',
        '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'
      ].join('')
    }
  }
  mats[clave]=new T.MeshStandardMaterial({map,roughness:.86,transparent:casa,alphaTest:casa?.25:0})
  return clave
}

function localesCruceP62PepeSierra(b,[id,,,ring],n,T,altura,mats){
  const banco=id===1901583277,H=banco?7.56:7.32
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const [x,z]=ring.reduce(([a,e],p)=>[a+p[0]/ring.length,e+p[1]/ring.length],[0,0])
  const base=altura(x,z),P=([X,y,Z])=>[X,y+(base-altura(X,Z))*Math.min(1,Math.max(0,y/2.8)),Z]
  const B={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const a=ring[i],e=ring[(i+giro+ring.length)%ring.length],f=frente(B,a,e),l=f.largo
    if(l<.10)continue
    const calle=a[0]-e[0]>3&&Math.abs(e[1]-a[1])<.48*(a[0]-e[0])&&(a[1]+e[1])*.5>z
    const esquina=banco&&e[1]-a[1]>5&&Math.max(a[0],e[0])>-847
    f.plano('cement',banco?0xb8ad98:0x777d7d,0,l,-.23,H,.003)
    if(!calle&&!esquina)continue
    f.plano('glass',0x647c86,.10,l-.10,4.11,H-.43,.104)
    f.perfil(0xc4ccc9,.02,l-.02,H-.42,H-.19,.03,.38)
    f.perfil(0xa9b2ae,.03,l-.03,4.06,4.18,.03,.263)
    f.plano('glass',0x374c50,.27,l-.26,.28,2.76,.075)
    for(let u=.27;u<l-.22;u+=n===2?1.46:2.92){
      f.plano('steel',0x767978,u,u+.047,.28,2.79,.147)
      f.plano('steel',0xa2a8a6,u,u+.052,4.12,H-.37,.182)
    }
    if(banco){
      f.perfil(0x187ac1,.06,l-.06,2.79,4.01,.039,.324)
      if(calle){
        avisoPepeSierra(B,f,marcaCruceP62PepeSierra(T,mats,'CajaSocialPepeSierraP62'),l*.13,l*.90,2.85,3.94,.329)
        f.perfil(0xb5a38d,.07,l-.07,.23,.52,.035,.20)
        f.perfil(0xc2ae97,.068,l-.065,2.57,2.78,.057,.229)
        for(const u of [.12,l*.47,l-.45])
          f.perfil(0xa9947d,u,u+.23,.35,2.59,.052,.15)
        f.perfil(0x666e6b,l*.79,l*.89,.34,2.35,.07,.208)
        f.plano('solid',0x343c40,l*.81,l*.875,1.06,1.61,.22)
        for(let u=.36;u<2.10;u+=.29){
          const v=[f.p(u,.232,1.02),f.p(u,.232,1.55),f.p(u+.269,.232,1.55),f.p(u+.269,.232,1.02)]
          B.face('paving',v,0xcaa65b,[0,0,0,.53,.269,.53,.269,0])
        }
        for(const u of [.38,1.52,2.66])
          b.rod('steel',0x777a72,P(f.p(u,.18,3.22)),P(f.p(u,.86,3.22)),.047,.043,8)
      }
      for(let u=.40;u<l-.18;u+=n===2?1.18:2.35){
        b.rod('steel',0xc2c4bd,P(f.p(u,H-.23,.07)),P(f.p(u,H+.49,.41)),.035,.034,6)
        b.rod('steel',0xc3c6bf,P(f.p(u,H+.49,-.66)),P(f.p(u,H+.49,.41)),.033,.032,6)
      }
    }else if(calle){
      const u=l*.05,v=l*.95
      f.perfil(0xe1ded5,u,v,2.99,4.01,.063,.325)
      avisoPepeSierra(B,f,marcaCruceP62PepeSierra(T,mats,'PescuezoPepeSierraP62'),u+.08,v-.08,3.045,3.95,.332)
      const toldo=[f.p(u,3.03,.31),f.p(v,3.03,.31),f.p(v,2.63,.91),f.p(u,2.63,.91)]
      B.face('solid',toldo,0x484d50)
      B.face('solid',toldo.slice().reverse(),0x484d50)
      f.perfil(0x45484b,u,v,2.54,2.63,.89,.94)
      for(const s of [l*.19,l*.83])f.perfil(0xaf9f83,s,s+.165,.23,2.55,.055,.161)
    }
    if(calle){
      for(let u=.55;u<l-.61;u+=1.50){
        const y=.226,w=.41
        const v=[f.p(u,y,1.32),f.p(u+.53,y,2.93),f.p(u+.53+w,y,2.93),f.p(u+w,y,1.32)]
        B.face('paving',v,0xc4c1b4,[0,0,0,1,w,1,w,0])
      }
    }
  }
  if(!banco){
    // Davivienda ocupa el extremo contiguo del mismo conjunto. Se conserva Pescuezo sobre su vano.
    const f=frente(B,[-867.57,-2253.73],[-869.43,-2253.13]),l=f.largo
    f.perfil(0xefede5,-.54,l+.42,.22,7.38,-.16,.14)
    f.plano('glass',0x54676b,-.44,l+.33,.36,2.87,.152)
    f.perfil(0xe9e9e2,-.53,l+.42,3.04,3.26,.143,.36)
    f.plano('glass',0x839296,-.34,l+.19,5.34,6.68,.156)
    b.rod('cement',0xe9e8df,P(f.p(l+.39,.29,.06)),P(f.p(l+.39,7.37,.06)),.22,.22,12)
    avisoPepeSierra(B,f,marcasVerificadasP63PepeSierra(T,mats,'DaviviendaPepeSierraP63'),-.45,l+.27,3.51,4.75,.327)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x9d9c92)
  }
}

function marcasVerificadasP63PepeSierra(T,mats,clave){
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas'),g=c.getContext('2d')
  const smart=clave==='SmartFitPepeSierraP63'
  c.width=smart?642:544;c.height=smart?250:258
  if(smart){g.translate(12,12);g.scale(.4,.4)}
  else{g.scale(.8,.8);g.translate(-14.18,-193.35)}
  for(const [color,trazo] of (smart?[
  [
    "#f5f4ee",
    "M1010.65,401.58V105.18c0-100.59,105.71-122.19,181.17-93.5V68c-51.86-21.13-110.13-16.26-110.13,49.33H1166V173.6h-84.31V400.48Z"
  ],
  [
    "#f5f4ee",
    "M1345.34,73.37h52.5l10.78,44h65.3V173.6h-57.51v131q0,39.36,34,39.4h36v56.24h-70.28q-70.78,0-70.78-75.81Z"
  ],
  [
    "#f5f4ee",
    "M1546,400.28c-62.42,98.42-172.33,163.78-297.49,163.78s-235-65.36-297.45-163.79c73.35,67.56,179.46,110,297.45,110s224.13-42.47,297.49-110"
  ],
  [
    "#f5f4ee",
    "M8.77,335.21V296.57q30.72,12.3,70.93,12.29,30,0,30-19.29c0-11.74-6.77-17.55-20.19-17.55H56.14Q0,272,0,215.8,0,158,82,158a201.1,201.1,0,0,1,65.48,10.48v38.64c-20.5-8.21-42.69-12.27-66.72-12.27-25.18,0-37.7,6.41-37.7,19.29Q43,231.61,65,231.63H94.77q61.38,0,61.42,56.13,0,58-78.25,57.94-38.46,0-69.17-10.49M188.65,344V159.68h36l5.44,23.18c21.14-15.45,42.18-23.18,63-23.18q34.79,0,49.36,25.28,35.22-25.32,66.12-25.28,58.32,0,58.31,70V344H420.31v-116q0-30.64-25.93-30.68-20.76,0-43.39,23.85V344H304.52V228.46q0-31.19-25.63-31.22-22.14,0-43.67,23.85V344Zm311.89-57.39q0-56.68,80-56.66a236.5,236.5,0,0,1,42.85,3.46v-12.1q0-24.71-47.93-24.73a211.31,211.31,0,0,0-60,8.79v-36.9a212.69,212.69,0,0,1,60-8.75q94.46,0,94.4,60.7V344H646.34l-20-13a105.4,105.4,0,0,1-51.2,13q-74.61,0-74.58-57.39m122.86-18.1c-11.75-2.33-26-3.46-42.85-3.46Q547,265,547,286t28.11,21.09q28.38,0,48.28-14.38ZM715.17,344V159.68h36l5.74,23.49q24.29-23.44,51.3-23.49v37.56q-26,0-46.5,23.3V344ZM837,129.85H871.4l7.07,29.83h42.78v36.86H883.57V281.3q0,25.79,22.28,25.82h15.4V344H883.4Q837,344,837,294.29Z"
  ]
]:[
  [
    "#c51824",
    "m356.15 193.39c3.9.93 7.87 1.58 11.7 2.81 12.08 3.89 23.52 9.26 34.7 15.19 2.77 1.47 5.52 2.96 8.5 4.56-.22-2.16-1-3.9-1.06-5.8-.16-4.81 2.34-8.24 7.09-8.56 9.27-.62 18.58-.69 27.85.03 4.57.36 6.86 3.29 6.95 7.95.09 4.76-1.63 9.18-2.5 13.75-.89 4.67-1.55 9.36-2.06 14.08-.13 1.25.24 2 1.3 2.79 9.35 7.03 18.81 13.92 27.63 21.63 3.77 3.29 7.15 6.93 9.83 11.18 6.82 10.8 3.6 20.51-8.33 25.23-8.51 3.37-17.37 3.43-26.3 2.84-4.54-.3-4.43-.39-3.9 4.27 1.66 14.66 7.78 27.41 16.7 38.92 6.11 7.89 10.32 16.52 10.69 26.62.54 14.94-6.08 26.63-17.2 36-10.45 8.81-22.75 13.33-36.22 15.07-10.3 1.33-20.47.7-30.6-1.39-1.04-.21-2.03-.28-3.1.02-12.89 3.63-26.05 5.04-39.41 4.56-10.35-.37-20.59-1.67-30.57-4.6-2.09-.61-4.02.32-5.99.65-19.17 3.25-37.66 1.58-54.82-8.14-12.85-7.28-22.22-17.63-25.31-32.54-2.8-13.51 1.41-25.31 9.67-35.92 7.27-9.33 12.71-19.56 15.52-31.11.88-3.6 1.37-7.25 1.7-10.94.13-1.45-.3-1.76-1.73-1.66-6.1.44-12.21.8-18.32-.05-5.81-.8-11.38-2.27-16.2-5.82-5.7-4.19-7.56-10.45-5.04-17.05 2.38-6.23 6.61-11.14 11.53-15.45 15.89-13.89 32.95-26.2 50.82-37.41 15.34-9.63 31.14-18.41 47.98-25.17 6.92-2.78 13.94-5.28 21.39-6.26.1-.01.18-.21.27-.32 2.3.04 4.57.04 6.84.04zm-105.38 104.3c9.98-.61 20.68-1.19 31.38-1.94 19.96-1.39 39.94-2.47 59.94-3.02 17.46-.48 34.9.35 52.33 1.24 19 .97 37.98 2.3 56.97 3.53 6.75.44 13.41.33 19.8-2.46 7.66-3.34 11.56-10.11 9.6-17.56-1.27-4.81-4.5-8.46-7.96-11.89-11.47-11.37-24.47-20.81-37.72-29.92-11.37-7.82-23.12-15.08-35.31-21.58-9.67-5.15-19.46-10.01-29.88-13.49-5.81-1.94-11.69-3.73-17.89-3.46-6.54.29-12.75 2.19-18.86 4.44-8.8 3.25-17.18 7.38-25.48 11.72-12.44 6.51-24.34 13.92-35.97 21.76-10.13 6.84-19.99 14.05-29.29 21.99-5.23 4.46-10.52 8.89-14.51 14.57-6.37 9.06-3.19 19.27 7.09 23.47 4.85 2 9.86 2.7 15.76 2.6zm59.17 120.13c-.65-.36-1.09-.65-1.56-.85-5.97-2.53-11.2-6.05-15.57-10.93-5.84-6.53-3.92-15.24 4.22-18.29 6.77-2.53 13.53-5.1 20.36-7.48 1.97-.69 2.33-1.71 1.99-3.55-1.77-9.39-1.78-18.8-.46-28.26 1.63-11.71 4.77-22.77 12.56-32.07 5.18-6.18 11.62-9.97 19.74-10.42 13.56-.76 22.23 6.89 28.3 17.73 5.36 9.58 7.55 20.28 8.21 31.25.46 7.57.1 15.08-1.15 22.55-.28 1.65.26 2.56 1.8 3.02 1.72.51 3.46 1 5.16 1.6 5.04 1.79 10.08 3.56 15.07 5.49 3.85 1.49 8.61 4.96 7.84 11.06-.81 6.5-5.57 10.21-10.21 13.81-2.39 1.86-5.38 2.95-8.08 4.4-.49.26-1.36.31-1.19 1.12.18.84.94 1.06 1.75 1.14 7.62.77 15.22.78 22.79-.45 11.98-1.94 22.74-6.67 31.5-15.08 7.99-7.66 13.42-16.91 14.95-28.17 1.19-8.82-.09-17.1-4.71-24.75-5.38-8.91-10.77-17.81-14.13-27.74-2.2-6.49-4.14-13.05-4.54-19.94-.11-2-1.33-2.48-3.02-2.57-5.58-.29-11.15-.64-16.73-.93-12.43-.64-24.86-1.33-37.29-1.88-14.4-.64-28.78-1.57-43.22-1.03-13.65.51-27.29 1.12-40.93 1.76-12.96.61-25.89 1.82-38.87 2.01-1.8.03-2.91.57-3.1 2.46-.5 5.17-1.49 10.22-3.03 15.2-3.45 11.17-8.46 21.57-14.96 31.26-3 4.48-4.87 9.48-5.52 14.7-1.54 12.31 1.84 23.46 9.39 33.26 7.08 9.19 16.32 15.43 27.31 19.1 9.52 3.18 19.35 3.76 29.25 3.11 1.91-.14 4.31.54 6.08-1.64zm72.23-54.98c-.04-2.16-.11-6.01-.62-9.83-1.34-10.13-3.91-19.83-10.26-28.12-4.52-5.89-10.2-9.85-17.92-9.99-8.2-.14-14.25 3.92-18.94 10.23-7 9.42-9.59 20.39-10.43 31.82-1.04 14.09.97 27.84 5.26 41.29.56 1.74 1.22 2.18 2.99 1.92 13.76-2.05 27.53-2.16 41.29-.01 1.85.29 2.63-.2 3.19-2 3.4-10.96 5.4-22.13 5.44-35.31zm-72.3 52.78c-2.12-4.16-1.66-5.9 1.71-8.49 3.92-3.02 8.6-4.23 13.22-5.49 4.01-1.1 4-.96 2.73-4.98-5.13-16.27-6.71-32.85-3.59-49.67 1.73-9.34 4.89-18.18 11.51-25.37 6.22-6.75 13.66-9.97 22.9-7.74 7.3 1.76 12.06 6.84 15.93 12.81 6.11 9.41 8.42 20.08 9.12 31.05.89 14.04-1.27 27.76-5.64 41.13-.45 1.37-.19 1.92 1.18 2.19 3.26.64 6.4 1.72 9.54 2.8 7.13 2.46 9.16 5.08 8.4 11.02.48.26.87-.01 1.26-.22 5.27-2.73 10.08-6.18 13.16-11.28 3.13-5.19 3.41-11.9-4.78-15.03-6.75-2.58-13.53-5.08-20.34-7.52-1.09-.39-1.28-.68-1.08-1.86.59-3.48 1.18-6.99 1.31-10.51.3-7.9.27-15.81-1.26-23.64-1.96-10.01-5.15-19.42-11.97-27.33-8.98-10.39-23.07-12.25-34.32-5.3-6.45 3.98-10.42 10.14-13.42 16.91-3.23 7.28-4.88 15-5.65 22.9-.83 8.52-.6 17.03.84 25.46.36 2.1-.02 2.99-1.98 3.69-6.52 2.33-12.98 4.81-19.46 7.24-6.97 2.6-7.85 9.35-4.8 14.63 3.46 6 8.84 9.66 15.48 12.6zm44.16 7.66c6.73.14 13.96-.41 21.11-1.56 6.17-.99 12.34-2.19 17.8-5.55 4.26-2.62 4.24-6.13-.02-8.76-.32-.2-.67-.34-1.01-.51-6.63-3.4-13.82-4.55-21.11-5.37-15.77-1.77-31.46-1.48-47.01 1.86-4.2.9-8.34 2.16-11.81 4.88-3 2.35-2.96 4.85.04 7.25 2.66 2.12 5.84 3.13 9.02 4.03 10.61 3.01 21.49 3.8 32.99 3.73zm60.13-212.24c.66 6.01.31 7.33 5.53 10.21 7.82 4.33 15.16 9.47 22.58 14.47 1.85 1.24 2.28 1.13 2.42-1.12.45-7.07 1.6-14.02 2.94-20.96 1.05-5.47-1.33-8.66-6.51-8.77-7.02-.14-14.05-.1-21.07 0-3.46.05-6.28 1.48-5.89 6.17z"
  ],
  [
    "#f7a600",
    "m250.77 297.69c-5.9.1-10.91-.6-15.76-2.58-10.28-4.2-13.46-14.4-7.09-23.47 3.99-5.67 9.28-10.11 14.51-14.57 9.3-7.94 19.16-15.15 29.29-21.99 11.63-7.84 23.52-15.25 35.97-21.76 8.3-4.34 16.69-8.47 25.48-11.72 6.11-2.25 12.32-4.16 18.86-4.44 6.2-.27 12.08 1.52 17.89 3.46 10.42 3.48 20.21 8.34 29.88 13.49 12.2 6.5 23.94 13.76 35.31 21.58 13.24 9.11 26.25 18.55 37.72 29.92 3.46 3.43 6.69 7.08 7.96 11.89 1.96 7.45-1.94 14.22-9.6 17.56-6.39 2.78-13.05 2.9-19.8 2.46-18.99-1.24-37.97-2.56-56.97-3.53-17.44-.89-34.87-1.72-52.33-1.24-20 .55-39.98 1.63-59.94 3.02-10.69.72-21.4 1.3-31.38 1.92z"
  ],
  [
    "#e30613",
    "m309.94 417.82c-1.78 2.18-4.18 1.51-6.09 1.63-9.9.65-19.73.07-29.25-3.11-10.98-3.67-20.22-9.91-27.31-19.1-7.55-9.8-10.93-20.95-9.39-33.26.65-5.22 2.52-10.22 5.52-14.7 6.5-9.69 11.5-20.09 14.96-31.26a75.948 75.948 0 0 0 3.03-15.2c.18-1.89 1.29-2.44 3.1-2.46 12.98-.18 25.91-1.4 38.87-2.01 13.64-.64 27.28-1.25 40.93-1.76 14.44-.54 28.83.39 43.22 1.03 12.43.55 24.86 1.24 37.29 1.88 5.58.29 11.15.64 16.73.93 1.7.09 2.91.57 3.02 2.57.4 6.9 2.34 13.46 4.54 19.94 3.37 9.92 8.75 18.83 14.13 27.74 4.62 7.65 5.9 15.93 4.71 24.75-1.52 11.26-6.96 20.51-14.95 28.17-8.76 8.4-19.53 13.13-31.5 15.08-7.58 1.23-15.18 1.22-22.79.45-.81-.08-1.57-.31-1.75-1.14-.17-.81.7-.85 1.19-1.12 2.71-1.46 5.69-2.55 8.08-4.4 4.64-3.6 9.4-7.31 10.21-13.81.76-6.1-3.99-9.56-7.84-11.06-4.98-1.93-10.03-3.7-15.07-5.49-1.69-.6-3.43-1.09-5.16-1.6-1.54-.46-2.08-1.38-1.8-3.02 1.26-7.47 1.61-14.98 1.15-22.55-.66-10.97-2.84-21.66-8.21-31.25-6.07-10.84-14.74-18.49-28.3-17.73-8.13.45-14.56 4.24-19.74 10.42-7.79 9.29-10.94 20.36-12.56 32.07-1.32 9.46-1.31 18.87.46 28.26.35 1.84-.02 2.86-1.99 3.55-6.83 2.38-13.59 4.95-20.36 7.48-8.15 3.05-10.06 11.76-4.22 18.29 4.37 4.88 9.6 8.4 15.57 10.93.49.21.92.5 1.57.86zm109.48-100.28v.01c-4.69 0-9.38.19-14.05-.05-5.31-.27-10.04 3.88-9.85 9.65.2 6.34-.06 12.68-.07 19.03-.01 4.98 3.84 9.42 8.5 9.47 10.2.12 20.4.14 30.6-.01 5.01-.07 8.67-4.18 8.67-9.19 0-6.5-.12-13 .03-19.49.11-4.77-3.63-9.64-9.32-9.46-4.84.16-9.68.04-14.51.04zm-132.69 38.17c4.83 0 9.67.06 14.5-.02 4.94-.08 8.98-3.84 9.07-8.58.12-7.02.14-14.05.01-21.07-.08-4.52-4.18-8.45-8.7-8.47-9.97-.05-19.94-.06-29.92.02-5.41.04-8.88 3.52-8.97 8.93-.11 6.42.2 12.85-.14 19.25-.3 5.68 4.2 10.1 10.08 9.96 4.7-.11 9.39-.02 14.07-.02z"
  ],
  [
    "#f7a600",
    "m382.17 362.84c-.05 13.18-2.05 24.34-5.45 35.29-.56 1.8-1.34 2.29-3.19 2-13.76-2.15-27.53-2.03-41.29.01-1.77.26-2.43-.18-2.99-1.92-4.29-13.45-6.3-27.2-5.26-41.29.84-11.42 3.43-22.4 10.43-31.82 4.69-6.31 10.74-10.37 18.94-10.23 7.73.13 13.41 4.09 17.92 9.99 6.35 8.29 8.92 17.99 10.26 28.12.52 3.85.59 7.7.63 9.85zm-12.01 6.22c.04 2.39 1.8 4.11 4.15 4.06 2.27-.05 4.07-1.98 3.99-4.28-.07-2.31-1.95-4.11-4.22-4.07-2.33.06-3.96 1.84-3.92 4.29z"
  ],
  [
    "#2581c4",
    "m309.87 415.62c-6.64-2.94-12.02-6.59-15.49-12.6-3.05-5.29-2.17-12.03 4.8-14.63 6.48-2.42 12.95-4.9 19.46-7.24 1.96-.7 2.34-1.58 1.98-3.69-1.45-8.43-1.68-16.94-.84-25.46.77-7.9 2.42-15.62 5.65-22.9 3-6.77 6.97-12.93 13.42-16.91 11.26-6.94 25.34-5.09 34.32 5.3 6.83 7.9 10.01 17.31 11.97 27.33 1.53 7.83 1.56 15.73 1.26 23.64-.13 3.52-.72 7.03-1.31 10.51-.2 1.17-.01 1.46 1.08 1.86 6.8 2.44 13.59 4.94 20.34 7.52 8.2 3.13 7.92 9.84 4.78 15.03-3.08 5.1-7.88 8.55-13.16 11.28-.39.2-.79.47-1.26.22.77-5.94-1.26-8.56-8.4-11.02-3.14-1.08-6.27-2.17-9.54-2.8-1.38-.27-1.63-.81-1.18-2.19 4.37-13.36 6.53-27.08 5.64-41.13-.7-10.98-3.01-21.64-9.12-31.05-3.87-5.97-8.63-11.05-15.93-12.81-9.24-2.23-16.68.99-22.9 7.74-6.63 7.19-9.78 16.04-11.51 25.37-3.12 16.83-1.53 33.4 3.59 49.67 1.26 4.02 1.28 3.88-2.73 4.98-4.63 1.27-9.3 2.47-13.22 5.49-3.36 2.59-3.82 4.33-1.7 8.49z"
  ],
  [
    "#f7a600",
    "m354.03 423.28c-11.5.07-22.38-.72-32.99-3.73-3.18-.9-6.36-1.91-9.02-4.03-3-2.4-3.04-4.89-.04-7.25 3.47-2.73 7.61-3.98 11.81-4.88 15.55-3.33 31.24-3.63 47.01-1.86 7.29.82 14.48 1.97 21.11 5.37.34.17.69.32 1.01.51 4.26 2.64 4.27 6.15.02 8.76-5.46 3.36-11.63 4.56-17.8 5.55-7.15 1.14-14.37 1.7-21.11 1.56z"
  ],
  [
    "#e30613",
    "m414.16 211.04c-.39-4.69 2.43-6.12 5.89-6.17 7.02-.11 14.05-.15 21.07 0 5.18.1 7.56 3.3 6.51 8.77-1.34 6.94-2.49 13.9-2.94 20.96-.14 2.25-.58 2.37-2.42 1.12-7.42-5-14.76-10.14-22.58-14.47-5.22-2.89-4.87-4.2-5.53-10.21zm113.35 249.76c-1.69-1.6-3.66-2.09-5.84-1.27-2.15.82-3.09 2.49-3.09 4.77.02 7.63.84 15.22 1.1 22.83.16 4.6.43 9.24-1.32 13.63-1.97 4.93-6.26 5.73-9.86 1.92-.78-.82-1.49-1.7-2.15-2.62-3.88-5.41-6.9-11.32-10.07-17.15-3.83-7.02-7.61-14.1-13.23-19.89-6.06-6.25-15.6-5.54-20.79 1.49-3.41 4.62-4.17 10.11-4.53 15.65-.58 8.83.11 17.66.1 26.49 0 3.32.11 6.44 3.09 8.61h4.53c2.18-1.76 2.89-4 2.8-6.83-.27-8.37-1.09-16.72-1-25.1.03-3.1.2-6.18 1.11-9.17.61-2.01 1.66-3.76 3.58-4.73 2.43-1.23 4.86-.4 6.91 2.13 4.41 5.43 7.39 11.71 10.63 17.83 4.14 7.8 8.39 15.51 14.68 21.87 1.78 1.8 3.95 2.94 6.2 4h6.35c1.7-1.46 4.04-1.66 5.78-3.17 4.66-4.06 5.9-9.54 6.5-15.22 1.16-10.86-.06-21.73-.09-32.59-.02-1.3-.39-2.53-1.39-3.48zm-444.15 14.96c-3.39-5.17-8.12-8.67-13.65-11.1-12.62-5.56-25.94-6.48-39.45-5.33-5.68.48-11.65.6-16.08 5.17v3.17c1.73 1.56 3.66 2.11 5.99 1.49 10.53-2.79 21.13-3.16 31.84-1.03 6.79 1.35 12.99 3.81 18.24 8.46 6.19 5.49 7.29 12.59 2.81 19.45-2.31 3.53-5.69 5.8-9.54 7.36-10.16 4.15-20.69 4.4-31.39 2.93-1.42-.2-1.64-.8-1.63-2.05.05-7.86.02-15.71.02-23.57 0-2.11-.57-3.91-2.7-4.79-3.25-1.34-6.37.7-6.4 4.31-.06 8.69-.03 17.38 0 26.06.01 3.88 1.74 6.23 5.5 7.28 3.5.97 7.09 1.45 10.74 1.31.03.13.07.26.12.39h12.7c2.06-.45 4.11-.98 6.19-1.34 7.67-1.33 14.95-3.61 21.13-8.57 8.06-6.49 12.83-18.52 5.56-29.6zm72.06 4.02c-4.92-6.7-10.04-13.22-17.15-17.82-6.67-4.31-12.96-3.93-19.25.87-6.37 4.86-11.43 10.9-16.04 17.37a171.303 171.303 0 0 0 -15.32 26.08c-1.76 3.71-1.19 5.88 2.01 8.17.28.2.47.55.7.83h3.17c1.41-.98 2.73-1.99 3.48-3.66 3.59-8 7.93-15.59 12.68-22.94 3.98-6.15 8.19-12.13 13.94-16.83 3.7-3.02 6.75-3.2 10.74-.61 2.44 1.58 4.43 3.66 6.25 5.87 7.71 9.36 13.78 19.75 19.19 30.56 1.35 2.7 2.26 5.73 4.93 7.6h3.63c.23-.29.41-.64.68-.87 3.2-2.61 3.76-4.66 2.01-8.22-4.53-9.2-9.57-18.11-15.65-26.4zm537.48 25.26c-2.79-5.77-5.91-11.36-9.33-16.77-5.62-8.87-11.71-17.36-19.85-24.18-7.27-6.1-13.73-6.75-21.28-1.94-2.17 1.38-4.09 3.1-5.91 4.9-11.1 11.04-18.98 24.28-25.9 38.15-2.6 5.2-2 6.99 2.68 10.07h2.27c2.1-.9 3.31-2.5 4.31-4.57 5.8-11.96 12.24-23.54 20.93-33.71 2.16-2.53 4.48-4.9 7.41-6.56 2.43-1.37 4.9-1.48 7.29.06 4.62 2.98 8.15 7.04 11.37 11.43 5.27 7.19 9.69 14.89 13.9 22.72 1.96 3.65 3.01 7.87 6.44 10.63h3.18c1.53-1.36 3.65-2.19 4.08-4.53v-3.63c-1.01-.32-1.21-1.3-1.59-2.07zm-85.9-27.2c-3.71-7.16-9.93-11.48-17.23-14.18-14.74-5.45-29.91-5.93-45.25-3.16-2.06.37-4.18.82-5.89 2.19-1.42 1.13-2.54 2.6-1.84 4.5.74 2.01 2.65 2.59 4.5 2.17 4.48-1.01 9.01-1.71 13.52-2.54 3.76-.01 7.53-.01 11.29-.02 1.85.3 3.71.63 5.57.9 7.52 1.09 14.49 3.41 20.43 8.39 5.42 4.55 7.33 9.82 5.28 16.01-1.98 6-6.58 9.45-12.19 11.63-9.82 3.82-20 4.06-30.32 2.69-1.71-.23-1.97-1.01-1.96-2.51.06-7.7.03-15.41.02-23.11 0-2.17-.54-4.07-2.83-4.9-3.36-1.22-6.22.79-6.24 4.51-.05 8.61-.04 17.22-.01 25.83.01 4.13 1.79 6.56 5.79 7.49 3.45.8 6.97 1.36 10.54 1.15.03.13.05.27.06.4h9.07a.89.89 0 0 1 .12-.39c2.13.19 4.22-.24 6.31-.5 8.79-1.07 17.18-3.32 24.31-8.92 7.56-5.93 12.46-16.98 6.95-27.63zm-257.76-18.45c-2.93-1.25-5.35-.11-6.91 3.11-5.79 11.94-12.33 23.43-20.65 33.84-1.21 1.23-2.37 2.52-3.64 3.69-5.95 5.48-9.35 6.49-16.02.28-3.33-3.1-6.03-6.73-8.66-10.4-3.95-5.5-7.2-11.44-10.7-17.23v-.01c-1.06-2.35-2.18-4.67-3.58-6.84-.6-1.36-1.11-2.76-1.82-4.06-2.14-3.9-6.71-3.88-9.12-.01-1.42 1.7-1.03 3.5-.21 5.26 5.68 12.21 12.61 23.66 21.21 34.04 5.15 6.22 10.77 11.93 18.92 14.22h4.08c9.22-3.02 15.28-9.89 20.98-17.2 1.69-2.3 3.43-4.55 5.05-6.9 5.29-7.7 9.97-15.77 13.86-24.27 1.44-3.15.19-6.25-2.79-7.52zm-93.83-.43c-3.19.01-5.01 1.98-5.01 5.64-.01 15.02.01 30.03.05 45.05.01 3.11 2.23 5.23 5.29 5.21 2.94-.02 4.78-1.92 4.79-5.1.03-7.55.01-15.09.01-22.64h.05c0-7.54.06-15.09-.03-22.63-.05-3.67-1.92-5.54-5.15-5.53zm113.94 5.86c-.01-3.27-1.45-5.34-3.94-5.81-3.69-.69-6.43 1.58-6.44 5.58-.04 14.96-.01 29.91.04 44.87.01 3.34 2.23 5.47 5.35 5.44 3.18-.04 5-2.08 5.01-5.65.01-7.33 0-14.65 0-21.98h-.01c-.01-7.49.01-14.97-.01-22.45zm77.09 39.93c-1.29-.32-2.56-.16-3.81.16-11.57 3.01-23.14 2.81-34.67-.13-6.95-1.77-13.07-5-17.53-10.84-.43-.56-1.19-1.2-.81-1.92.33-.63 1.25-.28 1.9-.28 8.53-.01 17.06.01 25.6 0 2.77 0 4.18-1.4 4.27-4.15.09-2.56-1.42-4.22-4.07-4.39-1.2-.08-2.42-.04-3.62-.04-7.55 0-15.1-.04-22.65.02-1.88.01-2.43-.48-1.66-2.35.97-2.35 2.57-4.23 4.11-6.18l.03-.01c3.42-2.79 7.21-4.83 11.49-6.03 9.49-2.64 19.09-2.4 28.73-1.22 1.46.18 2.86.19 4.22-.37 2.57-1.06 3.03-4.05.91-5.84-.88-.75-1.92-1.15-3.08-1.3-11.23-1.46-22.42-1.47-33.52 1.07-5.24 1.2-10.29 2.88-14.64 6.19l-.15.1c-4.92 3.08-8.2 7.38-9.71 13l.01.01c-1.29 3.29-1.75 6.65-.77 10.12 1.31 6.28 4.77 11.12 9.83 14.95 8.25 6.26 18.05 8.21 27.91 9.38 6.7.8 13.58.65 20.35-.3 3.86-.54 7.79-.83 11.36-2.65.46-.24.95-.43 1.37-.73 1.26-.9 1.93-2.12 1.67-3.68-.31-1.66-1.6-2.23-3.07-2.59zm-206.07-45.46c-2.69-1.13-5.21-.05-6.7 2.89-.41.81-.72 1.66-1.13 2.46-5.83 11.77-12.44 23.05-20.88 33.18-.38.36-.78.7-1.14 1.08-6.95 7.43-11.75 7.38-18.67-.04-4.71-5.05-8.52-10.73-12.16-16.54-4.09-6.52-7.61-13.34-10.97-20.25-1.42-2.91-4.1-3.89-6.76-2.72-2.78 1.23-4 3.94-3.05 6.92.3.93.74 1.81 1.17 2.69 3.45 7.13 7.3 14.05 11.82 20.56 7.21 10.38 14.33 20.9 26.86 25.75h4.08c5.9-1.55 10.66-4.86 14.64-9.39.55-.51 1.13-.98 1.64-1.53 8.25-8.91 14.66-19.08 20.41-29.71 1.47-2.71 2.89-5.47 4.02-8.34 1.19-2.95-.25-5.78-3.18-7.01z"
  ],
  [
    "#c51824",
    "m419.42 317.54c4.84 0 9.68.12 14.51-.03 5.69-.18 9.43 4.69 9.32 9.46-.15 6.49-.04 12.99-.03 19.49 0 5.01-3.66 9.12-8.67 9.19-10.2.14-20.4.12-30.6.01-4.66-.05-8.51-4.49-8.5-9.47.01-6.34.27-12.69.07-19.03-.19-5.76 4.54-9.92 9.85-9.65 4.67.24 9.37.05 14.05.05zm-.24 36.73v.03c4.98 0 9.97.03 14.95-.01 4.23-.03 7.59-3.36 7.63-7.59.06-6.64-.05-13.29.09-19.93.09-4.32-3.2-7.89-7.8-7.92-10.04-.06-20.09-.02-30.13.09-3.57.04-6.86 3.45-6.89 7.02-.07 7.02-.06 14.04 0 21.06.03 3.87 3.51 7.22 7.43 7.25 4.9.03 9.81 0 14.72 0zm-132.45 1.44c-4.68 0-9.37-.09-14.05.02-5.88.14-10.38-4.28-10.08-9.96.34-6.4.03-12.83.14-19.25.09-5.41 3.56-8.89 8.97-8.93 9.97-.08 19.94-.07 29.92-.02 4.52.02 8.62 3.95 8.7 8.47.12 7.02.11 14.05-.01 21.07-.08 4.74-4.12 8.5-9.07 8.58-4.85.08-9.68.02-14.52.02zm-.09-1.44v-.07c4.98 0 9.96.1 14.94-.03 4.36-.12 7.31-3.2 7.34-7.5.04-6.56-.2-13.14.06-19.69.16-4.16-2.76-8.2-7.95-8.26-9.96-.12-19.92-.01-29.87.23-4.26.1-7.02 3.22-7.08 7.55-.09 6.56-.12 13.13-.05 19.69.05 4.87 3.26 8.01 8.12 8.07 4.82.06 9.65.01 14.49.01zm83.52 14.79c-.04-2.45 1.59-4.24 3.92-4.28 2.27-.05 4.15 1.76 4.22 4.07.07 2.3-1.72 4.23-3.99 4.28-2.35.05-4.11-1.68-4.15-4.07z"
  ],
  [
    "#2581c4",
    "m419.18 354.27c-4.91 0-9.82.03-14.73-.01-3.92-.03-7.4-3.37-7.43-7.25-.06-7.02-.07-14.04 0-21.06.03-3.57 3.33-6.98 6.89-7.02 10.04-.11 20.09-.15 30.13-.09 4.61.03 7.89 3.6 7.8 7.92-.13 6.64-.03 13.28-.09 19.93-.04 4.23-3.39 7.56-7.63 7.59-4.98.04-9.97.01-14.95.01.01 0 .01-.01.01-.02zm-2.32-31.08c-3.14-.44-6.3-.32-9.45-.17-2.81.14-5.59 2.39-5.73 5.13-.21 4.03-.49 8.09.23 12.12-.44 1.69-.21 3.42.09 5.06.49 2.69 2.73 4.47 5.41 4.6 8.22.4 16.44.02 24.66-.06 1.95-.02 3.5-.84 4.49-2.54 1.31-2.24 1.5-4.63.85-7.12.53-.79.6-1.65.56-2.58-.11-2.78-.35-5.57-.17-8.33.23-3.48-2.73-6.05-5.02-6.31-3.32-.37-6.72-.53-10.05.25-1.96-.56-3.92-.32-5.87-.05zm-130.22 31.08c-4.83 0-9.66.04-14.49-.01-4.86-.06-8.07-3.2-8.12-8.07-.07-6.56-.04-13.13.05-19.69.06-4.33 2.82-7.45 7.08-7.55 9.95-.24 19.92-.35 29.87-.23 5.19.06 8.11 4.1 7.95 8.26-.25 6.55-.02 13.13-.06 19.69-.03 4.3-2.97 7.39-7.34 7.5-4.98.13-9.96.03-14.94.03zm3.22-30.94c-1.96-.52-3.93-.6-5.91-.07-3.3-.57-6.63-.53-9.92-.15-3.16.36-5.14 2.88-5.23 6.14-.08 2.87-.06 5.74-.13 8.61-.02.86.11 1.65.58 2.37-.76 1.28-.19 2.64-.2 3.95-.01 3.47 2.12 5.65 5.62 5.69 7.83.1 15.67-.06 23.5.18 5.4.16 7.81-5.83 6.27-9.84.78-4.17.64-8.36.18-12.53-.26-2.4-2.06-4.08-4.28-4.45-3.44-.57-6.99-.61-10.48.1z"
  ],
  [
    "#c51824",
    "m437.4 340.21c.64 2.48.46 4.88-.85 7.12-1 1.71-2.54 2.53-4.49 2.54-8.22.08-16.44.46-24.66.06-2.69-.13-4.92-1.91-5.41-4.6-.3-1.63-.53-3.37-.09-5.06 3.61-.35 6.69-1.81 9.09-4.53 3.17-3.6 4.86-7.92 5.87-12.55 1.96-.27 3.92-.51 5.87.04.39 2 1.05 3.92 1.89 5.77 2.58 5.63 6.17 10.15 12.78 11.21z"
  ],
  [
    "#f7a600",
    "m437.4 340.21c-6.62-1.05-10.21-5.57-12.79-11.21-.84-1.84-1.5-3.77-1.89-5.77 3.33-.78 6.73-.62 10.05-.24 2.29.26 5.26 2.83 5.02 6.31-.19 2.76.06 5.55.17 8.33.04.92-.03 1.79-.56 2.58zm-20.54-17.02c-1 4.63-2.7 8.95-5.87 12.55-2.39 2.72-5.48 4.18-9.09 4.53-.72-4.03-.44-8.09-.23-12.12.14-2.74 2.92-5 5.73-5.13 3.15-.15 6.31-.27 9.46.17z"
  ],
  [
    "#c51824",
    "m283.95 323.26c1.98-.53 3.94-.45 5.91.07.35 1.23.62 2.49 1.08 3.68 2.51 6.43 6.05 11.82 13.51 13.21 1.54 4.01-.86 10-6.27 9.84-7.83-.24-15.67-.08-23.5-.18-3.49-.04-5.63-2.23-5.62-5.69 0-1.31-.56-2.68.2-3.95 3.78-.38 6.83-2.09 9.26-5 2.92-3.5 4.49-7.6 5.43-11.98z"
  ],
  [
    "#f7a600",
    "m283.95 323.26c-.95 4.38-2.51 8.48-5.43 11.97-2.43 2.9-5.48 4.62-9.26 5-.47-.72-.6-1.51-.58-2.37.07-2.87.05-5.74.13-8.61.09-3.26 2.07-5.78 5.23-6.14 3.28-.38 6.61-.42 9.91.15zm20.49 16.96c-7.45-1.39-11-6.78-13.51-13.21-.46-1.19-.72-2.45-1.08-3.68 3.49-.71 7.04-.67 10.49-.09 2.22.37 4.01 2.06 4.28 4.45.46 4.16.61 8.36-.18 12.53z"
  ]
])){
    g.fillStyle=color;g.fill(new Path2D(trazo))
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  mats[clave]=new T.MeshStandardMaterial({map,transparent:true,alphaTest:.3,roughness:.87})
  return clave
}

function rótuloLocalesP63PepeSierra(T,mats,nombre){
  const clave=nombre+'PepeSierraP63'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=1008;c.height=nombre==='Netflix'?460:224
    const g=c.getContext('2d');g.textAlign='center';g.textBaseline='middle'
    const texto=(s,x,y,w,color,fuente)=>{
      g.fillStyle=color;g.font=fuente;g.fillText(s,x,y,w)
    }
    if(nombre==='Netflix'){
      g.fillStyle='#252b2e';g.fillRect(0,0,1008,460)
      g.fillStyle='#323c41';g.fillRect(495,0,513,460)
      g.fillStyle='#404c4e'
      for(let x=509;x<990;x+=112)g.fillRect(x,111,65,252)
      g.fillStyle='#9c111e';g.fillRect(43,25,18,71);g.fillRect(79,25,18,71)
      g.fillStyle='#e50914';g.beginPath();g.moveTo(43,25);g.lineTo(61,25)
      g.lineTo(98,97);g.lineTo(79,97);g.closePath();g.fill()
      texto('NETFLIX',242,64,261,'#e83442','900 68px Arial, sans-serif')
      texto('ROBERT DE NIRO · JESSE PLEMONS · LIZZY CAPLAN',250,133,432,'#dddcd5','bold 26px Arial, sans-serif')
      texto('DÍA CERO',268,236,469,'#edeae0','900 105px Arial, sans-serif')
      texto('20 DE FEBRERO',257,329,413,'#e9e6dc','bold 46px Arial, sans-serif')
      texto('PLANES DESDE COP $ 18.900/MES',270,415,437,'#eee9dc','bold 34px Arial, sans-serif')
    }else if(nombre==='Plaza59'){
      g.fillStyle='#3a5f78';g.fillRect(0,0,1008,224)
      g.fillStyle='#a24a42';g.fillRect(12,13,984,198)
      texto('PLAZA 59 MIX',504,109,891,'#eee2c7','bold 112px Georgia, serif')
    }else{
      g.fillStyle='#282d29';g.fillRect(0,0,1008,224)
      texto(nombre==='Cacik'?'La Caci-K':'La Chula',504,109,914,'#c8ae7a','italic bold 140px Georgia, serif')
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function localesNorteP63PepeSierra(b,[id,,,ring],n,T,altura,mats){
  const plaza=id===1973375066,cacik=id===1579362694,H=plaza?6.54:4.59,tono=plaza?0xa76a51:0x3e413a
  const v2=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(v2))
  const [x,z]=ring.reduce(([a,e],[x,z])=>[a+x/ring.length,e+z/ring.length],[0,0])
  const base=altura(x,z),P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.11)),z]
  const B={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const A=ring[i],E=ring[(i+giro+ring.length)%ring.length],f=frente(B,A,E),L=f.largo
    if(L<.08)continue
    const calle=A[0]-E[0]>7.5&&Math.min(A[1],E[1])>-2263
    f.plano('solid',tono,0,L,-.23,H,0)
    if(!calle)continue
    const a=L*.11,e=L*.89
    f.plano('glass',0x424e4a,a,e,.42,plaza?2.81:3.06,.108)
    for(let u=a+.23;u<e-.05;u+=1.43)
      f.plano('steel',0x60645a,u,u+.058,.43,plaza?2.83:3.05,.145)
    if(plaza){
      const arco=(a,y)=>f.p(L*.50+1.13*Math.cos(a),y+1.00*Math.sin(a),.224)
      for(const u of [L*.50-1.13,L*.50+1.13])
        f.perfil(0xd6c1a0,u-.12,u+.12,.23,1.97,.111,.238)
      for(let j=0;j<15;j++)b.rod('solid',0xd6c1a0,P(arco(Math.PI*j/15,1.97)),P(arco(Math.PI*(j+1)/15,1.97)),.113,.113,8)
      f.perfil(0xd5c5aa,.13,L-.14,3.04,3.30,.09,.29)
      for(const u of [L*.26,L*.68]){
        f.perfil(0xd9c8aa,u-.68,u+.71,3.67,5.38,.032,.122)
        f.plano('glass',0x5e594d,u-.58,u+.59,3.8,5.27,.138)
        f.perfil(0x817e6e,u-.73,u+.75,3.62,3.79,.11,.47)
        for(let v=u-.64;v<u+.67;v+=.173)
          b.rod('steel',0x494d43,P(f.p(v,3.77,.47)),P(f.p(v,4.17,.47)),.020,.018,7)
      }
      const q=(u,y,d)=>f.p(L*(.10+.8*u),y+.96*Math.sin(Math.PI*u),d)
      for(let j=0;j<18;j++){
        const u=j/18,v=(j+1)/18
        B.face('solid',[f.p(L*(.10+.8*u),H-.09,.054),q(u,H,.054),q(v,H,.054),f.p(L*(.10+.8*v),H-.09,.054)],tono)
        b.rod('solid',0xd4c6a9,P(q(u,H,.101)),P(q(v,H,.101)),.077,.064,8)
      }
      avisoPepeSierra(B,f,rótuloLocalesP63PepeSierra(T,mats,'Plaza59'),L*.20,L*.81,5.67,6.58,.224)
    }else{
      f.perfil(0x343a33,.03,L-.032,2.99,3.30,.051,.51)
      avisoPepeSierra(B,f,rótuloLocalesP63PepeSierra(T,mats,cacik?'Cacik':'LaChula'),L*.15,L*.88,3.37,4.28,.19)
      if(cacik){
        for(const u of [L*.13,L*.86]){
          b.rod('steel',0x5a6259,P(f.p(u,4.22,.10)),P(f.p(u,8.38,.10)),.056,.049,8)
          b.rod('steel',0x626a62,P(f.p(u,4.40,-.81)),P(f.p(u,8.19,.105)),.039,.037,8)
          b.box('cement',0x8e8b7b,...P(f.p(u,.48,1.25)),.74,.51,.55,-.31)
          for(const v of [-.18,0,.18])
            b.rod('solid',0x658059,P(f.p(u,.62,1.25)),P(f.p(u+v,1.15+.27*Math.abs(v),1.29)),.055,.025,8)
        }
        for(const u of [L*.23,L*.50,L*.76]){
          b.rod('steel',0x646962,P(f.p(u,8.43,.09)),P(f.p(u,8.62,.64)),.029,.026,7)
          b.box('steel',0x777e75,...P(f.p(u,8.60,.73)),.28,.096,.21,.31)
          b.rod('steel',0x565d56,P(f.p(u-.26,4.53,-.76)),P(f.p(u+.44,7.41,.11)),.037,.028,7)
        }
        f.perfil(0x3f4240,L*.105,L*.896,4.69,8.57,.07,.276)
        avisoPepeSierra(B,f,rótuloLocalesP63PepeSierra(T,mats,'Netflix'),L*.119,L*.883,4.81,8.45,.296)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(v2,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x8d9186)
  }
}

function tiendaAzulP61PepeSierra(b,[id,,,huella],n,T,altura,mats){
  const tienda=id===183062367
  const ring=huella.flatMap(([x,z],i)=>{
    if(x!==-829.8||z!==-2220.7)return [[x,z]]
    const prev=huella[i-1],next=huella[i+1]
    return [[x+(prev[0]-x)*.094,z+(prev[1]-z)*.094],[x+.49,z+1.77],
      [x+(next[0]-x)*.119,z+(next[1]-z)*.119]]
  })
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const [x,z]=ring.reduce(([a,e],[x,z])=>[a+x/ring.length,e+z/ring.length],[0,0])
  const base=altura(x,z),P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.08)),z]
  const B={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  const H=tienda?16.03:18.95,cantidad=tienda?5:6
  for(let i=0;i<ring.length;i++){
    const a=ring[i],e=ring[(i+giro+ring.length)%ring.length],f=frente(B,a,e),l=f.largo
    if(l<.08)continue
    const visible=a[1]<-2206||e[1]<-2206||Math.min(a[0],e[0])>-835
    f.plano('solid',0xc8cbc6,0,l,-.25,H,0)
    if(l<.53)continue
    for(let k=0;k<cantidad;k++){
      const y=.38+k*3.03,u=l<2.4?.04:.22,v=l-u
      f.plano('glass',visible?0x5c838d:0x677d7d,u,v,y,y+2.57,.085)
      f.plano('steel',0x828f8e,u,v,y+2.51,y+2.59,.117)
      for(let j=u+.69;j<v-.04;j+=n===2?1.44:2.10)
        f.plano('steel',0x7c8f91,j,j+.048,y+.06,y+2.52,.114)
    }
    if(!tienda&&a[0]===-887.2&&e[0]===-872.6){
      f.perfil(0x536e77,.14,l-.15,H-.34,H,.09,.43)
      avisoPepeSierra(B,f,marcasVerificadasP63PepeSierra(T,mats,'SmartFitPepeSierraP63'),l*.162,l*.516,13.62,15.70,.227)
      f.perfil(0x546775,l*.55,l*.90,.21,5.88,.10,.39)
      f.plano('glass',0x476472,l*.57,l*.88,.28,5.78,.406)
      f.perfil(0xe0cf83,l*.59,l*.87,3.46,3.83,.400,.445)
      f.plano('solid',0xebe7d5,l*.66,l*.85,3.54,3.70,.452)
      for(const y of [3.15,6.28,9.32])
        f.perfil(0xd6d8ce,.08,l-.11,y,y+.24,.098,.197)
    }
    if(visible&&tienda){
      f.perfil(0xe0ddd1,.03,l-.03,H-.13,H+.12,.033,.61)
      f.perfil(0x375b7f,.03,l-.03,H-.81,H-.26,.032,.423)
      f.perfil(0x385f87,.04,l-.04,3.07,3.41,.049,.383)
      if(l>3.5)for(const u of [l*.085,l*.942])
        f.perfil(0x365d85,u-.195,u+.181,3.22,H-.38,.028,.375)
      if(l>25&&a[0]-e[0]<-25){
        const u=l*.54
        avisoPepeSierra(B,f,marcaCruceP62PepeSierra(T,mats,'HomeSentryPepeSierraP62'),u,u+3.52,8.24,11.76,.270)
        for(const x of [l*.19,l*.37,l*.76]){
          f.perfil(0xa24945,x,x+.81,3.49,5.56,.119,.23)
          f.plano('solid',0xe5ddd1,x+.052,x+.76,4.11,4.47,.246)
        }
      }
      if(l>20&&Math.abs(e[1]-a[1])>18&&Math.min(a[0],e[0])<-855){
        for(let k=0;k<cantidad;k++){
          const y=3.04*k+.43
          f.plano('solid',0xd1d1c5,l*.68,l-.08,y,y+2.44,.172)
          f.plano('steel',0x9ca69e,l*.68,l-.08,y+2.46,y+2.49,.192)
        }
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x929990)
  }
}

function carpaCruceP61PepeSierra(b){
  const x=-800.37,z=-2274.19
  for(const a of [-.83,.83])for(const e of [-.61,.61])
    b.rod('steel',0x777972,[x+a,.24,z+e],[x+a,2.36,z+e],.030,.027,8)
  for(const lado of [-1,1]){
    const v=[[x-.89,2.36,z+lado*.69],[x-.89,2.64,z],[x+.89,2.64,z],[x+.89,2.36,z+lado*.69]]
    b.face('solid',v,0x446581);b.face('solid',v.slice().reverse(),0x446581)
  }
  b.box('solid',0x9f9179,x,.82,z,1.38,.085,.57,-.29)
}

function caféEsquinaP58PepeSierra(b,[id,,,ring],n,T,altura,mats){
  const café=id===1228433544,tono=café?0x606765:0xd7d6c7,H=café?8.47:6.59
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  for(let i=0;i<ring.length;i++){
    const A=ring[i],E=ring[(i+giro+ring.length)%ring.length],f=frente(b,A,E),l=f.largo
    if(l<.08)continue
    f.plano('solid',tono,0,l,-.23,H,0)
    if(l<2.2)continue
    const avenida=E[0]-A[0]>4&&Math.max(A[1],E[1])<-2247
    for(let k=0;k<(café?3:2);k++){
      const y=k*(café?2.7:3.11),a=l*.075,e=l*.925
      f.plano('glass',café?0x526460:0x566c70,a,e,y+.32,y+2.44,.064)
      for(let u=a+.32;u<e-.07;u+=n===2?1.09:1.73)
        f.plano('steel',0x8a9490,u,u+.054,y+.34,y+2.43,.095)
      if(café)f.perfil(0x92958b,.068,l-.069,y+2.40,y+2.63,.033,.149)
    }
    if(!café&&avenida&&l>9){
      f.perfil(0x214976,.06,l-.06,3.86,5.07,.073,.172)
      avisoPepeSierra(b,f,marcaP59PepeSierra(T,mats,'Farmatodo'),l*.22,l*.82,4.02,4.97,.190)
      f.plano('solid',0x2c5890,.06,l-.06,6.03,6.26,.148)
      const u=l*.17
      b.rod('steel',0x667370,f.p(u,.24,1.50),f.p(u,4.56,1.50),.042,.035,8)
      f.plano('solid',0x204578,u,u+.78,2.01,4.49,1.52)
      avisoPepeSierra(b,f,marcaP59PepeSierra(T,mats,'Farmatodo'),u+.04,u+.73,3.00,3.19,1.537)
    }
    if(!café||!avenida||A[0]>-746)continue
    const a=l*.12,e=l*.91
    avisoPepeSierra(b,f,rótulosSurP59(T,mats,false),l*.44,l*.82,1.11,2.50,.132)
    f.perfil(0x414b48,a,e,3.06,4.23,.105,.197)
    const clave='CoffeeParcialP58PepeSierra'
    if(mats&&typeof document!=='undefined'){
      if(!mats[clave]){
        const c=document.createElement('canvas');c.width=768;c.height=256
        const g=c.getContext('2d')
        g.strokeStyle='#ded9c9';g.lineWidth=11;g.beginPath();g.arc(120,128,72,0,2*Math.PI);g.stroke()
        g.fillStyle='#eee8db';g.textAlign='center';g.textBaseline='middle'
        g.font='600 126px Georgia, serif';g.fillText('COFFEE',470,128,490)
        const mapa=new T.CanvasTexture(c);mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=10
        mats[clave]=new T.MeshBasicMaterial({map:mapa,alphaTest:.35})
      }
      avisoPepeSierra(b,f,clave,a+.079,e-.08,3.12,4.15,.211)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>[ring[i][0],H,ring[i][1]]),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x8c9289)
  }
}

function andenesP58PepeSierra(b,n,norte){
  const pendiente=norte?.20:.214,x0=norte?-730.1:-722.02
  const a=x0-12,e=norte?-699.8:-704.7,z=norte?-2300.48:-2258.7
  const q=(x,y,d)=>[x,y,z+d-pendiente*(x-x0)]
  for(const [u,v] of [[a,x0-.6],[x0+.35,e]]){
    for(const [desde,hasta,color] of [[-1.09,-.52,0xaaa49b],[-.52,.74,0xa77b68],[.74,1.17,0xaea89b]]){
      b.face('paving',[q(u,.272,desde),q(u,.272,hasta),q(v,.272,hasta),q(v,.272,desde)],color,
        [0,0,0,hasta-desde,v-u,hasta-desde,v-u,0])
    }
  }
  if(norte){
    for(const u of [-735.2,-728.2,-721.2,-714.2,-707.1])
      b.rod('steel',0x7d857f,q(u,.241,.91),q(u,.80,.91),.047,.04,8)
    for(const u of [-721,-703.7]){
      b.rod('cement',0x8c9287,q(u,.245,.31),q(u,6.62,.31),.128,.072,9)
      b.rod('steel',0x5c655d,q(u-.43,6.36,.29),q(u+.43,6.36,.29),.028,.027,7)
    }
    for(const d of [.04,.47]){
      for(let i=0;i<8;i++){
        const p=t=>q(-721+17.3*t,6.38-.56*Math.sin(Math.PI*t),d)
        b.rod('steel',0x565c54,p(i/8),p((i+1)/8),.016,.015,6)
      }
    }
    return
  }
  for(const u of [-727.1,-718.68]){
    b.rod('steel',0x72746a,q(u,.24,-.65),q(u,2.32,-.65),.034,.028,8)
    const P=i=>q(u+.72*Math.cos(i),2.09,-.65+.72*Math.sin(i))
    for(let k=0;k<(n===2?14:10);k++){
      const v=[q(u,2.36,-.65),P(k*Math.PI*(n===2?1/7:1/5)),P((k+1)*Math.PI*(n===2?1/7:1/5))]
      b.face('solid',v,0xab4743);b.face('solid',v.slice().reverse(),0x954240)
    }
  }
  const s=-715.68
  for(const x of [s-1.60,s+1.65])
    b.rod('steel',0x647770,q(x,.26,.60),q(x,2.69,.60),.055,.044,8)
  const techo=[q(s-1.78,2.67,-.16),q(s-1.78,2.76,1.01),q(s+1.80,2.76,1.01),q(s+1.80,2.67,-.16)]
  b.face('steel',techo,0x747e76);b.face('steel',techo.slice().reverse(),0x747e76)
  b.box('steel',0x777e71,...q(s,.57,.52),2.24,.104,.324,-.211)
}

function senderoP57PepeSierra(b){
  const a=-677.98,e=-671.58,z=-2313.58
  b.face('paving',[[a,.271,z-10],[a,.271,z],[e,.271,z],[e,.271,z-10]],0xa87360,
    [0,0,0,10,e-a,10,e-a,0])
  for(const x of [a+.37,e-.36]){
    b.rod('steel',0x4e574f,[x,.25,z-1.11],[x,1.06,z-1.11],.050,.042,8)
    b.rod('solid',0xc0a24d,[x,.72,z-1.11],[x,.87,z-1.11],.052,.052,8)
  }
  const x=a+.32,Z=z-3.7
  for(const X of [e-.41,e-.95,e-1.49]){
    const p=k=>[X,.31+.58*Math.sin(k),z-5.36+.37*Math.cos(k)]
    for(let j=0;j<8;j++)b.rod('steel',0x6b7368,p(j*Math.PI/8),p((j+1)*Math.PI/8),.037,.037,8)
  }
  b.rod('steel',0x596259,[e-.45,.31,z-6.78],[e-.45,1.04,z-6.78],.188,.167,12)
  b.rod('steel',0x788175,[e-.45,.99,z-6.78],[e-.45,1.037,z-6.78],.187,.187,12)
  for(const [j,X] of [a+.41,a+.72,a+1.02].entries()){
    const Z=z-6.02+j*.39
    b.rod('solid',0x647d51,[X,.28,Z],[X,.55,Z],.043,.037,8)
    b.rod('solid',0x775476,[X,.54,Z],[X+.041,.60,Z],.052,.036,8)
  }
  b.rod('solid',0xa74036,[x,.26,Z],[x,.81,Z],.111,.101,10)
  b.rod('solid',0xaa4237,[x-.162,.58,Z],[x+.156,.58,Z],.071,.071,8)
  for(const X of [x-.172,x+.162])b.rod('steel',0x6d7068,[X,.53,Z],[X,.63,Z],.045,.042,8)
}

function señalAvenidaDiecinueveP64(T,mats){
  const clave='Avenida19AlSurPepeSierraP64'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=1024;c.height=272
    const g=c.getContext('2d')
    g.fillStyle='#407557';g.fillRect(0,0,c.width,c.height)
    g.strokeStyle='#e9e9dd';g.lineWidth=10;g.strokeRect(14,14,996,244)
    g.fillStyle='#e9e9dd';g.font='bold 78px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle'
    g.fillText('AVENIDA 19',447,80,790);g.fillText('AL SUR',447,190,790)
    g.fillRect(804,125,105,19)
    g.beginPath();g.moveTo(948,134);g.lineTo(895,99);g.lineTo(895,169);g.closePath();g.fill()
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function esquinaP64PepeSierra(b,[,,,ring],n,T,altura,mats){
  const H=5.81,tono=0xa36e53
  const f2=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(f2))
  const [x,z]=ring.reduce(([a,e],[x,z])=>[a+x/ring.length,e+z/ring.length],[0,0])
  const base=altura(x,z),P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.08)),z]
  const B={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const a=ring[i],e=ring[(i+giro+ring.length)%ring.length],f=frente(B,a,e),l=f.largo
    if(l<.08)continue
    f.plano('clay',tono,0,l,-.26,H,0)
    if(l<2.17)continue
    for(let y=.25;y<H-.14;y+=n===2?.236:.472)f.plano('solid',0xa9785e,.02,l-.02,y,y+.007,.013)
    for(const y of [.57,3.52]){
      const N=Math.max(1,Math.round(l/2.93)),w=l/N
      for(let j=0;j<N;j++){
        const a=j*w+.28,e=(j+1)*w-.31
        if(e-a<.14)continue
        f.plano('steel',0x53564e,a,e,y,y+1.44,.075)
        f.plano('glass',0x566763,a+.043,e-.052,y+.087,y+1.36,.117)
        f.plano('cement',0xc3baaa,a-.052,e+.05,y-.12,y-.06,.139)
      }
    }
    if(a[0]===-897&&e[0]===-906.4){
      f.perfil(0xc8b664,.58,1.14,2.06,2.39,.025,.072)
      const hierro=0x343933
      for(const y of [.37,1.40])f.plano('steel',hierro,.11,l-.11,y,y+.043,1.27)
      for(let u=.12;u<l-.12;u+=.20)
        f.plano('steel',hierro,u,u+.031,.35,1.46,1.276)
      f.perfil(0x55613d,1.52,l-.20,.26,.84,.60,1.06)
    }
    f.perfil(0xe1ddd2,.038,l-.043,H-.14,H+.037,.022,.32)
  }
  for(const tri of T.ShapeUtils.triangulateShape(f2,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xb7aea0)
  }
  const t=(u,y,v)=>P([x+.952*u+.304*v,y,z-.304*u+.952*v])
  for(const d of [-1,1]){
    const v=[t(d*4.2,H,-10.04),t(0,H+2.04,-10.04),t(0,H+2.04,9.14),t(d*4.2,H,9.14)]
    b.face('clay',v,0x804740);b.face('clay',v.slice().reverse(),0x804740)
    for(let u=.19;u<4.12;u+=n===2?.232:.438)
      b.rod('clay',0x95564c,t(d*u,H+2.05*(1-u/4.2),-10.02),t(d*u,H+2.05*(1-u/4.2),9.12),.025,.023,6)
  }
  const q=(u,y,v)=>[-911.05+u*.95+v*.312,y,-2238.51-u*.312+v*.95]
  b.rod('cement',0xd0d1c7,q(0,.24,0),q(0,3.47,0),.044,.039,8)
  const m=señalAvenidaDiecinueveP64(T,mats)
  if(m)b.face(m,[q(.73,2.66,.033),q(.73,3.27,.033),q(-.73,3.27,.033),q(-.73,2.66,.033)],
    0xffffff,[1,0,1,1,0,1,0,0])
  for(const [u,y,v] of [[-2.12,.24,-1.28],[-3.65,.24,-1.55]]){
    b.rod('steel',0x6d746b,q(u,y,v),q(u,.91,v),.045,.042,8)
    b.rod('solid',0xb1ad9d,q(u,.88,v),q(u,.96,v),.046,.043,8)
  }
}

function viviendaP63PepeSierra(b,[,,,ring],n,T,altura){
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma)),H=18.35,caliza=0xeae8de,ocre=0xcead58
  const base=altura(-894.5,-2177.4),P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3)),z]
  const B={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const a=ring[i],e=ring[(i+giro+ring.length)%ring.length],f=frente(B,a,e),l=f.largo
    const calle=a[0]===-910.9&&e[0]===-894.4
    if(l<.09)continue
    f.plano('cement',caliza,0,l,-.23,H,.01)
    f.plano('cement',0xa49e90,.03,l-.03,-.22,2.82,.034)
    if(l<.64)continue
    if(calle){
      for(let u=.25;u<l-.55;u+=4.84){
        f.perfil(ocre,u,Math.min(u+1.08,l-.24),2.90,H-.14,.025,.157)
      }
      f.perfil(0x637044,.48,l-.48,.17,.72,.77,1.24)
    }
    for(let k=0;k<6;k++){
      const y=k*3.01
      if(k&&calle)f.perfil(caliza,.74,l-.74,y+.22,y+.47,.155,.99)
      for(let u=calle?1.02:.39;u<l-.56;u+=calle?2.42:n===2?1.65:2.42){
        const v=Math.min(u+1.46,l-.19)
        f.plano('solid',0xe3e0d4,u-.054,v+.063,y+.76,y+2.40,.170)
        f.plano('glass',0x74898d,u,v,y+.83,y+2.32,.187)
        if(!k||!calle)continue
        f.plano('glass',0x9baeb0,u,v,y+.47,y+1.15,.993)
        f.plano('steel',0x414b4a,u-.022,v+.022,y+1.15,y+1.188,1.007)
        for(const x of [u,u+.5*(v-u),v])f.plano('steel',0x414b4a,x,x+.026,y+.47,y+1.16,1.007)
      }
    }
    f.perfil(0xdedbce,.035,l-.035,H-.29,H+.06,.06,.36)
  }
  const centro=ring.reduce(([x,z],p)=>[x+p[0]/ring.length,z+p[1]/ring.length],[0,0])
  const remate=ring.map(([x,z])=>[centro[0]+(x-centro[0])*.66,centro[1]+(z-centro[1])*.66])
  const remateAlto=H+2.38
  for(let i=0;i<remate.length;i++){
    const f=frente(B,remate[i],remate[(i+giro+remate.length)%remate.length]),l=f.largo
    f.plano('cement',caliza,0,l,H-.02,remateAlto,.011)
    if(l<2)continue
    f.perfil(ocre,.16,l-.16,H+.28,remateAlto-.09,.013,.18)
    f.plano('glass',0x6c858c,.46,l-.46,H+.51,remateAlto-.37,.192)
  }
  for(const tri of T.ShapeUtils.triangulateShape(remate.map(p=>new T.Vector2(...p)),[])){
    const v=tri.map(i=>P([remate[i][0],remateAlto,remate[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xb8b4a8)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],H,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa7a18f)
  }
}

function callesCruceP63PepeSierra(b){
  const q=(x,y,d)=>[x,y,-2247.2-.319*(x+885)+d]
  for(let x=-899;x<-872;x+=1.67){
    const v=[q(x,.247,.15),q(x+.62,.247,1.81),q(x+1.08,.247,1.81),q(x+.46,.247,.15)]
    b.face('paving',v,0xc7c5b9,[0,0,0,1.66,.46,1.66,.46,0])
  }
  for(const [a,e] of [[-899.0,-892.4],[-891.1,-884.5],[-882.7,-873.4]]){
    b.face('paving',[q(a,.25,2.13),q(a,.25,4.31),q(e,.25,4.31),q(e,.25,2.13)],0x758454,[0,0,0,2.18,e-a,2.18,e-a,0])
    for(let u=a+.70;u<e-.36;u+=2.85)
      b.rod('solid',0x68794e,q(u,.26,2.58),q(u+.07,.68,2.56),.38,.21,8)
  }
  b.rod('cement',0x89887a,q(-882.2,.23,1.38),q(-882.2,6.88,1.38),.139,.106,9)
  for(const [y,c] of [[1.14,0xd2c8ac],[1.36,0xe3d6c1],[1.58,0x9b9d88]])
    b.box('solid',c,...q(-882.2,y,1.525),.18,.18,.018,-.31)
  const sur=(x,y,d)=>[x,y,-2225.38-.319*(x+887)+d]
  const x=-891.50,z=1.64
  const panel=[sur(x,.57,z),sur(x,2.54,z),sur(x+.93,2.54,z),sur(x+.93,.57,z)]
  b.face('solid',panel,0xe38e43);b.face('solid',panel.slice().reverse(),0xd88743)
  for(const u of [x-.06,x+.99])b.rod('steel',0x656b66,sur(u,.25,z),sur(u,2.64,z),.038,.034,8)
  const ini=-895.82,fin=-892.70,a=1.75,e=2.98
  for(const u of [ini,fin])for(const d of [a,e])
    b.rod('steel',0x737f78,sur(u,.23,d),sur(u,2.61,d),.037,.035,8)
  const vidrio=[sur(ini,.53,e),sur(ini,2.46,e),sur(fin,2.46,e),sur(fin,.53,e)]
  b.face('glass',vidrio,0x829492);b.face('glass',vidrio.slice().reverse(),0x829492)
  const cubierta=[sur(ini-.12,2.61,a-.13),sur(ini-.12,2.69,e+.10),sur(fin+.11,2.69,e+.10),sur(fin+.11,2.61,a-.13)]
  b.face('steel',cubierta,0x7b8079);b.face('steel',cubierta.slice().reverse(),0x767d76)
  b.box('steel',0x626c64,...sur(-894.25,.71,2.57),2.21,.085,.28,-.31)
  const y=.053
  b.face('solid',[sur(-902,y,-2.15),sur(-902,y,-2.03),sur(-867,y,-2.03),sur(-867,y,-2.15)],0xc6ac4c)
}

const frentesP65PepeSierra=new Map([
  [88730816,{h:6.13,frente:[-940.4,-943.6],color:0xf4f3ed,mat:'solid',aviso:'Renata'}],
  [778984214,{h:8.06,frente:[-924.4,-942],color:0x9e624c,mat:'clay'}],
  [2022118776,{h:6.81,frente:[-950.8,-962.1],color:0xe4e6db,mat:'cement',aviso:'BestSport'}],
  [2091329048,{h:6.52,frente:[-946.4,-935],color:0xd1bda0,mat:'solid',aviso:'Bancolombia'}],
  [2058627581,{h:4.68,frente:[-965.6,-946.2],color:0xd3c4b3,mat:'cement'}]
])

function marcaP65PepeSierra(T,mats,nombre){
  if(!mats||typeof document==='undefined')return null
  const clave=nombre+'PepeSierraP65'
  if(!mats[clave]){
    const c=document.createElement('canvas'),g=c.getContext('2d'),renata=nombre==='Renata',deporte=nombre==='BestSport'
    c.width=1024;c.height=renata?224:174
    g.fillStyle=renata?'#20304b':deporte?'#264665':'#323b42'
    g.fillRect(0,0,c.width,c.height)
    g.fillStyle='#f4f1e6';g.textAlign='center';g.textBaseline='middle'
    g.font=renata?'900 116px Arial, sans-serif':deporte?'italic 800 133px Arial, sans-serif':'bold 128px Arial, sans-serif'
    g.fillText(renata?'RENATA':nombre,512,renata?81:91,884)
    if(renata){
      g.font='bold 62px Arial, sans-serif'
      g.fillText('®',797,60)
      g.font='600 34px Arial, sans-serif'
      g.fillText('TACOS · CERVEZA · LICORES',512,174,900)
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function fachadaP65PepeSierra(b,[id,,,ring],n,T,altura,mats){
  const datos=frentesP65PepeSierra.get(id),{h,color,mat,aviso,frente:calle}=datos
  const casa=id===778984214,plaza=id===2058627581,banco=aviso==='Bancolombia',renata=aviso==='Renata',deporte=aviso==='BestSport'
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const [x,z]=ring.reduce(([x,z],p)=>[x+p[0]/ring.length,z+p[1]/ring.length],[0,0])
  const base=altura(x,z),P=([x,y,z])=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3)),z]
  const B={face(m,v,c,uv){b.face(m,v.map(P),c,uv)}}
  for(let i=0;i<ring.length;i++){
    const a=ring[i],e=ring[(i+giro+ring.length)%ring.length],f=frente(B,a,e),l=f.largo
    if(l<.09)continue
    f.plano(mat,color,0,l,-.25,h,.01)
    if(l<1.1)continue
    f.perfil(plaza?0xa83230:0xd8d6ca,.05,l-.05,h-.28,h+.08,.017,plaza?.78:.23)
    const visible=a[0]===calle[0]&&e[0]===calle[1]
    if(!visible){
      if(!plaza)for(let u=.68;u<l-.63;u+=n===2?2.47:3.47){
        f.perfil(0x6d7169,u,Math.min(u+1.19,l-.08),3.77,5.16,.019,.080)
        f.plano('glass',0x526364,u+.058,Math.min(u+1.14,l-.14),3.85,5.09,.088)
      }
      continue
    }
    if(casa){
      for(let u=1.05;u<l-1.61;u+=2.89)for(const y of [.92,3.62,6.10]){
        f.perfil(0x4a4840,u,u+1.52,y,y+1.32,.018,.17)
        f.plano('glass',0x627172,u+.065,u+1.455,y+.065,y+1.25,.180)
        for(let j=.14;j<1.45;j+=.19)f.plano('steel',0x343c36,u+j,u+j+.024,y+.05,y+1.24,.197)
      }
      f.perfil(0x54564e,.18,l-.25,.16,.50,1.64,1.91)
      for(const y of [.53,1.61])f.plano('steel',0x313532,.18,l-.25,y,y+.046,1.925)
      for(let u=.21;u<l-.25;u+=.205)f.plano('steel',0x313532,u,u+.027,.49,1.65,1.927)
      f.perfil(0x536342,l*.48,l*.83,.27,.88,.89,1.46)
      continue
    }
    const borde=renata?.17:.48
    f.perfil(banco?0x666763:0x48534f,borde,l-borde,.24,renata?2.83:3.08,.018,.18)
    f.plano('glass',0x657c7c,borde+.075,l-borde-.075,.36,renata?2.74:2.94,.192)
    for(let u=borde+.59;u<l-borde-.11;u+=renata?.74:1.48)
      f.plano('steel',0x465550,u,u+.045,.33,renata?2.77:3,.217)
    if(renata){
      f.perfil(0x20304b,.05,l-.05,2.90,3.59,.020,.59)
      avisoPepeSierra(B,f,marcaP65PepeSierra(T,mats,aviso),.09,l-.09,2.93,3.55,.60)
      f.plano('glass',0x617277,.27,l-.27,4.12,5.43,.094)
      f.perfil(0x34567a,l-.52,l-.21,1.14,1.57,.18,.226)
      f.perfil(0x5d744d,.26,l-.27,.08,.54,1.36,1.81)
      for(let u=.26;u<l-.26;u+=.117)f.plano('steel',0xf1f0e6,u,u+.023,4.09,5.47,.129)
      for(const y of [4.10,4.74,5.43])f.plano('steel',0xf1f0e6,.26,l-.26,y,y+.037,.132)
    }else if(deporte){
      f.perfil(0x467451,.14,l-.14,3.51,5.88,.025,.20)
      for(let u=.37;u<l-1.10;u+=.77)for(const y of [3.67,4.42,5.17]){
        const v=[[u,y+.29],[u+.32,y+.58],[u+.64,y+.29],[u+.32,y]].map(([x,h])=>f.p(x,h,.215))
        B.face('solid',v,0xdce5d8)
      }
      const estudio=[f.p(.88,h,-5.63),f.p(l-.94,h,-5.63),f.p(l-.94,h,-17.0),f.p(.88,h,-17.0)]
      const H=h+7.95
      for(let j=0;j<estudio.length;j++){
        const A=estudio[j],E=estudio[(j+1)%estudio.length],g=frente(B,[A[0],A[2]],[E[0],E[2]])
        g.plano('solid',0xefeee5,0,g.largo,h,H,.008)
        for(let y=h+.61;y<H-.9;y+=2.52){
          g.perfil(0xf4f2e7,.20,g.largo-.20,y-.23,y,.02,.44)
          for(let u=.68;u<g.largo-1.18;u+=1.83)g.plano('glass',0x657676,u,u+1.06,y,y+1.39,.034)
          g.plano('steel',0x666d67,.24,g.largo-.24,y+.79,y+.84,.42)
        }
        g.perfil(0xdfe0d7,.03,g.largo-.03,H-.13,H+.22,.02,.16)
      }
      B.face('cement',estudio.map(([x,,z])=>[x,H,z]).reverse(),0xd1d0c5)
      f.perfil(0x467451,l*.28,l*.74,2.23,2.95,.19,.31)
      for(let k=0;k<5;k++){
        const centro=l*(.34+.08*k),r=.14
        const círculo=Array.from({length:10},(_,i)=>f.p(centro+r*Math.cos(i*Math.PI/5),2.61+r*Math.sin(i*Math.PI/5),.314))
        círculo.reverse()
        for(let j=1;j<círculo.length-1;j++)B.face('solid',[círculo[0],círculo[j],círculo[j+1]],[0xe2ddd0,0xdfa36d,0xb2c3b0,0xe5ce7d,0xd5d4d1][k])
      }
      f.perfil(0x264665,l*.26,l*.76,2.94,3.78,.20,.34)
      avisoPepeSierra(B,f,marcaP65PepeSierra(T,mats,aviso),l*.28,l*.74,3.00,3.70,.347)
    }else if(banco){
      for(let y=.07;y<h-.08;y+=.24)
        f.plano('solid',0xbeb099,.015,l-.015,y,y+.013,.015)
      f.perfil(0x323b42,.40,l-.40,3.54,4.53,.018,.303)
      avisoPepeSierra(B,f,marcaP65PepeSierra(T,mats,aviso),l*.27,l*.73,3.59,4.46,.311)
      f.plano('glass',0x646f6d,.67,l-.67,4.92,5.92,.12)
    }else if(plaza){
      f.perfil(0xa83230,.04,l-.04,3.08,4.57,.18,1.18)
      for(let u=borde;u<l-borde;u+=3.36)
        f.perfil(0xb53735,u,Math.min(u+.30,l-.05),.24,3.18,.80,1.07)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P([ring[i][0],h,ring[i][1]])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa49d94)
  }
  if(casa){
    const q=(u,y,v)=>P([x+u*.953+v*.303,y,z-u*.303+v*.953])
    for(const d of [-1,1]){
      const faldón=[q(d*5.24,h,-7.92),q(0,h+1.75,-7.92),q(0,h+1.75,9.28),q(d*5.24,h,9.28)]
      b.face('solid',d===1?faldón:faldón.slice().reverse(),0x854b43)
      for(const v of [-7.92,9.28]){
        const extremos=[q(d*5.24,h-.10,v),q(0,h+1.75,v),q(0,h-.10,v)]
        b.face('clay',extremos,datos.color)
        b.face('clay',extremos.slice().reverse(),datos.color)
      }
      b.box('solid',0x673b33,...q(d*5.24,h-.04,.68),.12,.14,17.2,-.308)
    }
  }
  if(renata)b.box('cement',0xd7d4ca,...P([x,h+.45,z-1.10]),.44,.91,.54,-.31)
}

export function detalle({b,t,d,n,mats,altura,T}) {
  if(n&&d[frentesOesteSamsung]?.some(([id])=>id===2000448703))andénPanQbanoP60(b)
  if(n&&d[frentesP57Calle116]?.some(([id])=>id===1228433544))andenesP58PepeSierra(b,n,false)
  if(n&&d[frentesOesteSamsung]?.some(([id])=>id===1643666012))andenesP58PepeSierra(b,n,true)
  if(n&&d[frentesP57Calle116]?.some(([id])=>id===1579362694))callesCruceP63PepeSierra(b)
  if(n)for(const p of d[frentesP57Calle116]??[]){
    if(p[0]===427264212){
      localesPanQbanoP60(b,p,n,T,altura,mats)
      carpaCruceP61PepeSierra(b)
    }
    else if(p[0]===936978996)viviendaP63PepeSierra(b,p,n,T,altura)
    else if(p[0]===775012600)esquinaP64PepeSierra(b,p,n,T,altura,mats)
    else if(frentesP65PepeSierra.has(p[0]))fachadaP65PepeSierra(b,p,n,T,altura,mats)
    else if([721643327,1579362694,1973375066].includes(p[0]))localesNorteP63PepeSierra(b,p,n,T,altura,mats)
    else if(p[0]===183062367||p[0]===1832043109)tiendaAzulP61PepeSierra(b,p,n,T,altura,mats)
    else if(p[0]===1901583277||p[0]===751111920)localesCruceP62PepeSierra(b,p,n,T,altura,mats)
    else if(p[0]===1228433544||p[0]===900997344)caféEsquinaP58PepeSierra(b,p,n,T,altura,mats)
    else if(p[0]===1382636433||p[0]===1990857427)esquinaCorralP59(b,p,n,T,altura,mats)
    else frentesP57PepeSierra(b,p,n,T,altura,mats)
  }
  if(n&&t.id==='-3_-9')senderoP57PepeSierra(b)
  if(n&&t.id==='-3_-9')rejaPepeSierraP56(b)
  if(n)for(const p of d[frentesOesteSamsung]??[]){
    if(p[0]===1540779248||p[0]===1074682139||p[0]===221665747||p[0]===730565624||p[0]===1864398735||p[0]===666077963||p[0]===1367015576)
      esquinaTerraP51Calle116(b,p,n,T,altura,mats)
    else if(p[0]===1610419966||p[0]===1884059794||p[0]===1972986874||p[0]===2041421901)esquinasP53PepeSierra(b,p,n,T,altura,mats)
    else if(p[0]===928632638)vitrinaEmoveP59(b,p,n,T,altura,mats)
    else if(p[0]===2000448703)localesPanQbanoP60(b,p,n,T,altura,mats)
    else if(p[0]===1301350183)hotelOne116(b,p,n,T,altura,mats)
    else if(p[0]===1643666012)loteMallaP58PepeSierra(b,p,n,T)
    else if(p[0]===1711651712)frentesP57PepeSierra(b,p,n,T,altura,mats)
    else if(p[0]===651785828||p[0]===115845219||p[0]===424183547)edificiosP56PepeSierra(b,p,n,T,altura,mats)
    else if(p[0]===1822551982||p[0]===557807588)salónP55PepeSierra(b,p,n,T,altura,mats)
    else if(p[0]===139061574||p[0]===1845012018||p[0]===1577972989)
      localesP54PepeSierra(b,p,n,T,altura,mats)
    else if(t.id.endsWith('_-8'))frenteSurP47Calle116(b,p,T,altura,mats)
    else if(t.id==='-2_-9'){
      if(p[0]===1683088011||p[0]===569130317)esquinaDiecisieteP49Calle116(b,p,n,T,altura,mats)
      else localesTerraP50PepeSierra(b,p,n,T,altura,mats)
    }
    else calleOesteSamsungP45(b,p,n,altura,T,mats)
  }
  if(n&&d[frentesOesteSamsung]?.some(([id])=>id===1540779248)){
    bordeTerraP51Calle116(b,n,T,mats)
    acerasTerraP52Calle116(b,n)
  }
  if(n&&d[frentesOesteSamsung]?.some(([id])=>id===1972986874)){
    const q=(x,y,z)=>[x,y,z-.096*(x+609)]
    for(const [a,e] of [[-624.83,-617.75],[-614.95,-607.52],[-605.46,-599.63]]){
      const z=-2303.12
      b.face('paving',[q(a,.269,z),q(a,.269,z+.63),q(e,.269,z+.63),q(e,.269,z)],0xa97766,
        [0,0,0,.63,e-a,.63,e-a,0])
    }
    for(let i=0;i<10;i++){
      const ángulo=i*2.39996323,x=-608.8+.66*Math.cos(ángulo),z=-2292.4+.66*Math.sin(ángulo)
      b.rod('solid',0xb98190,[x,3.02,z],[x+.18*Math.cos(ángulo),3.44+.15*(i%3),z+.18*Math.sin(ángulo)],.18,.105,7)
    }
  }
  if(n&&d[frentesOesteSamsung]?.some(([id])=>id===1367015576))separadorP52PepeSierra(b,n)
  if(n&&d[frentesOesteSamsung]?.some(([id])=>id===1610419966))plazoletaP53PepeSierra(b,n,T,mats)
  if(n&&d[frentesOesteSamsung]?.some(([id])=>id===221665747))medianaTerraP51Calle116(b,n,T,mats)
  if(n&&d[frentesOesteSamsung]?.some(([id])=>id===1465908602))bordeYParqueP47Calle116(b)
  if(n&&d[frentesOesteSamsung]?.some(([id])=>id===995429229))señalRetornoP48Calle116(b,T,mats)
  if(n&&d[frentesOesteSamsung]?.some(([id])=>id===569404161))bordesTerraP50PepeSierra(b,n,T,mats)
  if(n&&d[frentesOesteSamsung]?.some(([id])=>id===1683088011))puestoDiecisieteP49Calle116(b,n)
  if(n&&d[frentesOesteSamsung]?.some(([id])=>id===145230144))parqueLinealP46Calle116(b,n)
  if(n&&d[tiendaSamsungPepeSierraP45])samsungPepeSierraP45(b,d[tiendaSamsungPepeSierraP45],n,altura,T,mats)
  if(n&&d[localesVentaPepeSierraP44]?.length){
    for(const predio of d[localesVentaPepeSierraP44])localVentaPepeSierraP44(b,predio,n,altura,T,mats)
    bordesP44Calle116(b,n,T,mats)
  }
  if(n&&d[frentesP43Calle116]?.length){
    for(const predio of d[frentesP43Calle116])frentesComercialesPepeSierraP43(b,predio,n,altura,T,mats)
    if(d[frentesP43Calle116].some(([id])=>id===783290798))plazoletaTorrePepeSierraP43(b,n)
  }
  if(n&&d[frentesP42Calle116]?.length){
    for(const predio of d[frentesP42Calle116])arquitecturaP42Calle116(b,predio,n,altura,T)
    if(d[frentesP42Calle116].some(([id])=>id===166807297))andenesP42Calle116(b)
  }
  if(n&&d[mercadoPepeSierra]){
    supermercadoPepeSierra(b,d[mercadoPepeSierra],n,altura,T,mats)
    tótemEIslaPepeSierra(b,n,T,mats)
    esquinaPepeSierraP39(b,n)
  }
  if(n&&d[esquinaQuinceP37Calle116]?.length){
    for(const predio of d[esquinaQuinceP37Calle116])edificiosQuinceP37Calle116(b,predio,n,altura,T,mats)
    if(t.id==='0_-9')bordeQuinceP37Calle116(b,n)
    if(d[esquinaQuinceP37Calle116].some(([id])=>id===1379974013))bordesOccidentePepeSierraP40(b)
  }
  if(n&&d[terrazaBlancaP36Calle116]){
    terrazasBlancasPunto36Calle116(b,d[terrazaBlancaP36Calle116],n,altura,T)
    jardinesYMedianaPunto36Calle116(b,n)
    if(d[1].some(([id])=>id===1432647719))remateBlancoOpuestoP36Calle116(b,altura)
  }
  if(n){
    for(const predio of d[edificiosP35Calle116]??[]){
      if(predio[0]===1634120958)anexoBlancoP36Calle116(b,predio,n,altura,T)
      else frentesAvenidaP35Calle116(b,predio,n,altura,T)
    }
    if(d[mansardaP35Calle116]?.length){
      for(const predio of d[mansardaP35Calle116])mansardaSurP35Calle116(b,predio,n,altura,T)
      antejardinesP35Calle116(b,n)
    }
  }
  if(n&&d[residencialP34Calle116]){
    residencialEscalinataP34Calle116(b,d[residencialP34Calle116],n,altura,T)
    estanciaP34Calle116(b,n)
    frenteOpuestoP34Calle116(b,n)
    if(d[frenteSurP34Calle116])ladrilloSurPunto33Calle116(b,d[frenteSurP34Calle116],n,altura,T)
  }
  if(t.id==='4_-10'){
    if(d[estacionamiento])estacionamientoNorte(b,d[estacionamiento],n,altura,T,mats)
    if(d[institucional])esquinaLadrillo(b,d[institucional],n,altura,T)
  }
  if(!n)return
  if(t.id==='1_-9'&&d[bloquesParque116]?.some(([id])=>id===586568808)){
    bordeCiclorrutaPunto32Calle116(b,n)
    if(d[1].some(([id])=>id===452979293))remateContiguoPunto32Calle116(b,n,altura)
  }
  if(t.id==='1_-9'&&d[bloquesParque116]?.some(([id])=>id===1615508608)){
    esquinaVerdeCatorce116(b,n)
    carrilYConiferaCatorce116(b,n)
  }
  if(t.id==='1_-9'&&d[1].some(([id])=>id===877934441))bordesOnceTrece116(b)
  if(t.id==='1_-9'&&d[bloquesParque116]?.some(([id])=>id===342439799))cruceVerdeTrece116(b,n)
  if(t.id==='2_-10'&&d[bloquesParque116]){
    andenOnce116(b)
    plazaOficinaOnce116(b,n)
    antejardinOnceA116(b,n,T,mats)
    jardinCremaOnceA116(b,n,T,mats)
  }
  if(t.id==='2_-9'&&d[bloquesParque116]){
    if(d[bloquesParque116].some(([id])=>id===180034310))pasoCarreraDoce116(b,n)
    if(d[bloquesParque116].some(([id])=>id===515402265))jardinEsquinaOnceC116(b,n)
    if(d[bloquesParque116].some(([id])=>id===1770385585))basamentoOnceC116(b,n)
    medianaOccidentalOnce116(b,n)
    if(d[bloquesParque116].some(([id])=>id===515402265)){
      const x=491.14,z=-2508.10
      b.rod('steel',0x777d76,[x,.19,z],[x,2.78,z],.029,.026,7)
      b.rod('solid',0xdddcd2,[x-.027,2.57,z],[x+.027,2.57,z],.235,.235,18)
    }
    bancasOnceA116(b,n)
  }
  if(t.id==='3_-10'&&d[bloquesParque116]){
    plazaPuente116(b,n)
    ciclorrutaOnce116(b,n)
  }
  if(t.id==='3_-9'&&d[bloquesParque116]){
    retirosSurColina116(b,n)
    señalesSurOnce116(b,n)
  }
  if(d[bloquesParque116]?.some(([id])=>id===1415377315))cerramientoSurColina116(b,n)
  if(d[bloquesParque116]?.some(([id])=>id===640740082||id===1415377315))
    andenesColina116(b,n,t.id==='3_-10')
  for(const predio of d[bloquesParque116]??[]){
    if(predio[0]===452979293){
      torrePilastrasPunto33Calle116(b,predio,n,altura,T)
      antejardínYMedianaPunto33Calle116(b,n)
      pisoYMobiliarioPunto33Calle116(b,n)
    }else if(predio[0]===326342636||predio[0]===1956963599)ladrilloSurPunto33Calle116(b,predio,n,altura,T)
    else if(predio[0]===1615508608||predio[0]===586568808)esquinasCarreraCatorce116(b,predio,n,altura,T)
    else if([861931800,958224958,107084153,1775406588].includes(predio[0])){
      viviendasOlivares116(b,predio,n,altura,T)
      if(predio[0]===861931800)entradaOlivares116(b,n,T,mats)
    }else if(predio[0]===953568727)anexoOscuroTrece116(b,predio,n,altura,T)
    else if(predio[0]===1249852437||predio[0]===342439799){
      residencia1298Once116(b,predio,n,altura,T,mats)
      if(predio[0]===1249852437){
        accesoPeluqueriaTrece116(b,n,T,mats)
        jardín1298Once116(b,n)
        bordeJardines1298(b,n)
      }
    }else if(predio[0]===348682624||predio[0]===180034310||predio[0]===1628240971||predio[0]===427346851){
      pabellonesOnceD116(b,predio,n,altura,T)
      if(predio[0]===348682624)jardínOnceD116(b,n)
    }else if(predio[0]===938366606){
      edificioTresArcos116(b,predio,n,altura,T,mats)
      alamedaP25Calle116(b,n)
    }else if(predio[0]===640740082){
      localColina116(b,predio,n,T,mats)
    }else if(predio[0]===456867831||predio[0]===474640427){
      pabellonYOficina116(b,predio,n,altura,T)
    }else if(predio[0]===649921283){
      oficinaGrisColina116(b,predio,altura,n,T)
      plazaTorreGris116(b,n)
    }else if(predio[0]===515402265||predio[0]===1770385585){
      esquinaOnceC116(b,predio,altura,T,n)
    }else viviendaParqueNovena116(b,predio,altura,T,n)
  }
  if(t.id==='4_-9'&&d[torreEsbelta])dibujarTorreEsbelta(b,d[torreEsbelta],altura,T,n)
  if(t.id==='5_-10'&&d[1].some(([id])=>id===676571458))hacienda(b,n,mats)
  if(t.id==='4_-10') {
    const torre=d[torreCurva]
    if(torre){
      dibujarTorreCurva(b,torre,altura,T,n)
      explanadaTorre(b,torre[3],altura,n)
      jardineraRampa(b,torre[3])
      filaMateras116(b,torre[3],n)
    }
    if(d[institucional])ingresoEntreCuerpos116(b,n,mats)
    const oficina=d[1].find(([id])=>id===931577910)
    if(oficina)oficinaFlormorado(b,n,oficina[3])
    cajaDeCruce(b)
    brazoDelRefugio(b,n)
  }
}
