// Carrera Séptima con Calle 94. La mampostería bordea el talud oriental.
const muro = [[1228.2,-242.8],[1238.7,-267.5],[1247.3,-284.5],[1255.1,-302.0],
  [1262.2,-317.4],[1268.1,-331.6],[1274.8,-348.7]]
const torreOccidental=1161340045
const conjuntoOriental=1417507129
const fachadas=Symbol('fachadas94')
const edificiosRamal=Symbol('edificios junto al ramal')
const gruposRamal=new Map([
  ['-3_-1',new Map([[986764538,'CruceTransversalP53']])],
  ['-3_0',new Map([[1706008490,'CruceTransversalP53'],[232262490,'CompensarP54'],[919300292,'ResidenciaOccidenteP54'],[352396438,'ResidenciaOccidenteP54'],[1752702677,'LoteCompensarP54'],[1103739809,'CruceTransversalP53']])],
  ['-2_-1',new Map([[800989350,'FrentesOccidenteP50'],[1264186278,'FrentesOccidenteP50'],[799038785,'FrentesOccidenteP50'],[1801979625,'FrentesOccidenteP50'],[592287792,'FrentesOccidenteP50'],[948077880,'FrentesOccidenteP50'],[1293491155,'FrentesOccidenteP50'],[965161255,'CruceTransversalP53']])],
  ['-2_0',new Map([[996250940,'FrentesOccidenteP50'],[1887428526,'FrentesOccidenteP50'],[1082105410,'FrentesOccidenteP50']])],
  ['-1_-1',new Map([[1032598255,'FrenteCuarentaYCuatro94'],[2061812665,'FrenteCuarentaYCuatro94'],
    [261035027,'FrenteCuarentaYCuatro94'],[1287364326,'FrenteCuarentaYCuatro94'],[1201128984,'FrenteCuarentaYCuatro94'],[1103045188,'FrenteCuarentaYCuatro94'],[283498111,'FrenteCuarentaYCuatro94'],
    [1217392642,'FrenteCuarentaYCuatro94'],[1417522627,'FrenteCuarentaYCuatro94'],[717988015,'TorreCortinaP47Calle94'],[1158686170,'TorreCortinaP47Calle94'],
    [1211873441,'BordeSurP48Calle94'],[1480996486,'BordeSurP48Calle94'],[672837352,'BordeSurP48Calle94']])],
  ['0_-1',new Map([[1687140704,'FrenteCuarentaYCuatro94'],[478821555,'FrenteCuarentaYCuatro94'],[911471856,'FrenteCuarentaYCuatro94'],[38741105,'ResidencialP43Calle94'],[1858265141,'ResidencialP43Calle94'],[1888712863,'CasaP43Calle94'],[1239041981,'SynlabQuince94'],[1165146570,'ResidencialSynlab94'],[1319150723,'ResidencialSynlab94'],[373176801,'ResidencialSynlab94'],[355219093,'ResidencialSynlab94'],[1545405621,'ResidencialSynlab94'],[1331053287,'KoreaBapQuince94'],[480932167,'KtronixQuince94'],[1472118551,'MarquesinaSurQuince94'],[274779875,'BlancoQuince94'],[2068133308,'CoomevaQuince94'],[2051588423,'CoomevaQuince94'],[1774142726,'TorreQuinceKtronix94'],[400514365,'TorreQuinceKtronix94'],[575467439,'BlancoQuince94']])],
  ['1_-1',new Map([[308030145,'MagentaQuince94'],[1216277282,'casasTejaP36'],[213980281,'casasTejaP36'],[740369594,'torreOesteP36'],[1828547679,'torreOesteP36'],[291250083,'bandaFucsiaP36'],[177089522,'bandaFucsiaP36'],[1374870297,'frenteLibreriaP34'],[1319924546,'institucionalFrenteLibreria94'],[2100641859,'esquinaRojaTrece94'],[11333564,'edificiosPunto32'],[1770099215,'edificiosPunto32'],[2134420069,'edificiosPunto32'],[670795740,'edificiosPunto32'],[1623046283,'torreSterenTrece94'],[1629025745,'torreAltaTrece94']])],
  ['2_-1',new Map([[1850989635,'CirculoOnceA'],[759592110,'KarenTrece94'],[1776703683,'muroSurTrece94'],[474432251,'muroSurTrece94'],[1240533427,'oficinaComercialOnce'],[1842160885,'ChicoOnce'],[1596896295,'KolberOnce'],[2083652275,'HotelOnceA'],[850341424,'ExhibicionOnceA'],[889723482,'ResidencialOnceA'],[1872017430,'ResidencialOnceA'],[129539462,'ChicoOnce'],[1302821335,'ChicoOnce'],[532352286,'ChicoOnce'],[880068932,'ChicoOnce'],[844888486,'ChicoOnce'],[1824166157,'ResidencialOnceA'],[258369988,'ResidencialOnceA'],[208312632,'ResidencialOnceA']])],
  ['3_-1',new Map([[370184976,'casaInstitucionalDecima'],[1454723581,'oficinaDecima'],[1308253652,'residenciasSurNovena'],[1434505048,'torreCurvaNovena'],[1109981214,'piedraNovena'],[1879772073,'piedraNovena'],[1272835390,'localNovena'],[1620581963,'torreRojaNovena'],[147434271,'oficinaEnRetiro'],[793979493,'residenciasSurNovena'],[1829295371,'residenciasSurNovena'],[760837798,'residenciasSurNovena'],[2004482573,'residenciasSurNovena']])],
  ['4_0',new Map([[538934895,'occidental'],[973613983,'occidental'],[31008737,'torreClara']])],
  ['4_-1',new Map([[154271075,'residencial'],[1552812746,'ladrilloConEsquina'],[1296743312,'ladrilloConEsquina'],[1021510649,'retornoPabellon'],[1841702051,'esquinaNovena'],[725701753,'franjasNovena']])],
  ['5_-1',new Map([[502312649,'antepechos'],[415252090,'ingreso'],[253028397,'pabellon']])],
])
const piedras = [0xb2aa98,0xb8ae96,0xc6bfad,0xa49c8c,0xa9a18e,0xc0b5a0]

function mamposteria(b, altura, n) {
  for(let i=1;i<muro.length;i++){
    const [x,z]=muro[i-1], [X,Z]=muro[i]
    const largo=Math.hypot(X-x,Z-z), ux=(X-x)/largo, uz=(Z-z)/largo
    const h0=altura(x,z), h1=altura(X,Z)
    const P=(s,y,d=0)=>{
      const a=x+ux*s-uz*d, c=z+uz*s+ux*d
      return [a,y+h0+(h1-h0)*(s/largo)-altura(a,c),c]
    }
    const uv = (s,y,w,h)=>[s*.43,y*.43,s*.43,(y+h)*.43,(s+w)*.43,(y+h)*.43,(s+w)*.43,y*.43]
    const frente=(m,c,s,y,w,h,d=0)=>b.face(m,[P(s,y,d),P(s,y+h,d),P(s+w,y+h,d),P(s+w,y,d)],c,uv(s,y,w,h))
    // El frente mira al andén, con zócalo de concreto y tapa de piedra clara.
    frente('cement',0x999383,0,-.17,largo,1.58)
    frente('cement',0xa6a199,0,-.14,largo,.27,-.028)
    b.face('cement',[P(0,1.41),P(0,1.41,.38),P(largo,1.41,.38),P(largo,1.41)],0xa49c8a)
    b.face('cement',[P(largo,-.2,.38),P(largo,1.41,.38),P(0,1.41,.38),P(0,-.2,.38)],0x827969)
    if(n<2)continue
    for(let fila=0;fila<5;fila++){
      let s=-.24*(fila%2), k=0
      while(s<largo){
        const paso=.33+((i*71+fila*29+k*19)%17)*.027
        const a=Math.max(0,s+.015), e=Math.min(largo,s+paso-.019)
        if(e-a>.035){
          const y=.135+fila*.25, quiebre=((k*23+fila*11)%7-3)*.011
          const p=[P(a,y+quiebre,-.019),P(a+.02,y+.229,-.019),P(e-.036,y+.218,-.019),P(e,y-quiebre,-.019)]
          b.face('cement',p,piedras[(k*5+fila+i)%piedras.length],uv(s,y,paso,.23))
        }
        s+=paso
        k++
      }
    }
  }
}

function banda(b, a, e, cruces) {
  const l=Math.hypot(e[0]-a[0],e[1]-a[1])
  const nx=(e[1]-a[1])*.105/l, nz=(a[0]-e[0])*.105/l
  for(let s=0;s<l;s+=.24){
    const p=(u,d)=>[a[0]+(e[0]-a[0])*u/l+nx*d,.202,a[1]+(e[1]-a[1])*u/l+nz*d]
    const t=Math.min(s+.24,l)
    const vertices=[p(s,-1),p(t,-1),p(t,1),p(s,1)]
    // Dejar libre la cebra y la línea de detención en ambos accesos.
    if(vertices.some(([x,,z])=>cruces.some(([X,Z,u,v,w])=>
       Math.abs((x-X)*u+(z-Z)*v)<2.54 && Math.abs((z-Z)*u-(x-X)*v)<w+.32)))continue
    b.face('paint',vertices,Math.floor(s/.72)%5===2?0xaf924f:0xc2a35a)
  }
}

const centroCiclista = [1224.1,-290]
const tramoCiclista = ([tipo,r]) =>
  tipo===7&&r.some(([x,z])=>x===centroCiclista[0]&&z===centroCiclista[1])

function nudosCruce(d) {
  const traza=d[2].find(tramoCiclista)?.[1]
  const i=traza?.findIndex(([x,z])=>x===centroCiclista[0]&&z===centroCiclista[1])??-1
  if(i<1||!traza[i+1])return
  const punto=([x,z],metros)=>{
    const [X,Z]=centroCiclista
    const l=Math.hypot(x-X,z-Z)
    return [X+(x-X)*metros/l,Z+(z-Z)*metros/l]
  }
  return {traza,i,antes:punto(traza[i-1],2.84),despues:punto(traza[i+1],2.54)}
}

const cruceNuevo=Symbol('cruce ciclista en la calzada')

function cruceCiclista94(b,d){
  if(!d[cruceNuevo])return
  const {antes,despues}=d[cruceNuevo]
  const nodos=[antes,centroCiclista,despues]
  const tangente=(a,b)=>{
    const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)
    return [dx/l,dz/l,l]
  }
  const [u,v]=tangente(antes,centroCiclista)
  const [U,V]=tangente(centroCiclista,despues)
  const interseccion=1+u*U+v*V
  const centro=[(v+V)/interseccion,-(u+U)/interseccion]
  const normales=[[v,-u],centro,[V,-U]]
  const anchos=[-1.10,1.10]
  for(let i=1;i<nodos.length;i++){
    const [[x,z],[X,Z]]=nodos.slice(i-1,i+1)
    const [nx,nz]=normales[i-1],[NX,NZ]=normales[i]
    const l=Math.hypot(X-x,Z-z)
    const P=(s,t,y)=>[x+(X-x)*s/l+t*(nx+(NX-nx)*s/l),y,z+(Z-z)*s/l+t*(nz+(NZ-nz)*s/l)]
    const plano=(m,c,a,e,u,v,y)=>b.face(m,[P(a,u,y),P(e,u,y),P(e,v,y),P(a,v,y)],c,
      [u*.17,a*.17,u*.17,e*.17,v*.17,e*.17,v*.17,a*.17])
    for(let s=0;s<l-.002;s+=.46)plano('road',0x7dcb94,s,Math.min(s+.46,l),...anchos,.204)
    for(let s=.12;s+.32<l-.065;s+=.66)for(const t of [-.98,.98])
      plano('paint',0xe8e5d7,s,s+.32,t-.10,t+.10,.218)
  }
}

export function preparar(t,d,n) {
  const tipos=gruposRamal.get(t.id)
  const adicionales=n&&tipos?d[1].filter(([id])=>tipos.has(id)):[]
  const objetivo=t.id==='4_0'?torreOccidental:t.id==='5_0'?conjuntoOriental:null
  const predio=objetivo===null?null:d[1].find(([id])=>id===objetivo)
  const nodos=t.id==='5_-1'?nudosCruce(d):null
  if(!nodos&&!predio&&!adicionales.length)return d
  const local=d.slice()
  if(predio||adicionales.length){
    const ids=new Set(adicionales.map(([id])=>id))
    if(predio){ids.add(objetivo);local[fachadas]=predio}
    local[1]=d[1].filter(([id])=>!ids.has(id))
    local[edificiosRamal]=adicionales
  }
  if(t.id==='-2_-1'&&n&&d[6]&&adicionales.some(([id])=>id===800989350))
    local[6]=d[6].filter(([x,z,,,,nombre])=>!(nombre==='Auto Pan'&&((x===-559.1&&z===-264.6)||(x===-5591&&z===-2646))))
  if(t.id==='-1_-1'&&n&&adicionales.some(([id])=>id===2061812665)){
    const árboles=[[-145.98,-347.85,8.92,7,13],[-137.94,-347.80,9.11,7,14],[-123.32,-347.90,8.76,7,13]]
    local[3]=[...d[3].filter(([x,z])=>!árboles.some(([a,b])=>
      Math.hypot(a-x,b-z)<1.64||Math.hypot(a-x/10,b-z/10)<1.64)),...árboles]
  }
  if(t.id==='0_-1'&&n&&d[6]&&adicionales.some(([id])=>id===1331053287))
    local[6]=d[6].filter(([x,z,,,,nombre])=>!(nombre==='Ramen y Katsu'&&
      ((x===112.7&&z===-359.1)||(x===1127&&z===-3591))))
  if(t.id==='1_-1'&&n&&adicionales.some(([id])=>id===1374870297)){
    local[0]=d[0].map(via=>{
      const [,clase,nombre,r]=via
      if(nombre==='Avenida Calle 94'&&clase===1&&r.length===2&&
        r.some(([x,z])=>x===192.5&&z===-340.2)&&r.some(([x,z])=>x===267.7&&z===-339.8||x===128&&z===-340.2)){
        const segmento=via.slice()
        segmento[1]=0
        return segmento
      }
      return via
    })
  }
  if(t.id==='-1_-1'&&n&&adicionales.some(([id])=>id===2061812665))
    local[3]=[...d[3],[-173.31,-348.11,7.46,7,13],[-167.66,-347.39,6.92,7,14]]
  if(t.id==='2_-1'&&n){
    const árboles=[[448.72,-343.21,3.7,3,4],[458.42,-343.19,4.1,3,4],[470.74,-343.15,3.7,3,4],[517.95,-328.0,5.4,3,1],[557.23,-347.6,6.2,7,13],[584.0,-325.62,18.3,7,15],[610.05,-328.98,10.5,4,1],[604.6,-328.99,4.70,3,1]]
    local[3]=[...d[3].filter(([x,z])=>!árboles.some(([a,b])=>Math.hypot(a-x,b-z)<2.1)),...árboles]
    // El frente norte comparte la textura del rótulo existente en el costado.
    if(d[6])local[6]=d[6].filter(([x,z,,,,nombre])=>(nombre!=='Decorceramica'||x!==613.4||z!==-308)&&(nombre!=='Koller'||x!==558.2||z!==-351.4)&&(nombre!=='Holiday Inn Express'||x!==525.2||z!==-363.2)&&(nombre!=="Karen's Pizza"||!local[edificiosRamal]?.some(([id])=>id===759592110)))
  }
  if(t.id==='4_-1'&&n){
    local[3]=[...d[3],[1052.37,-349.7,8.14,4,2],
      [1009.57,-342.79,6.73,1,2],[987.93,-343.14,6.17,1,2],
      [1001.26,-324.74,3.91,2,2],[1017.75,-325.14,3.57,2,2]]
    local[4]=d[4].flatMap(r=>{
      const i=r.findIndex(([x,z],i)=>x===1094.4&&z===-340&&r[i+1]?.[0]===1027.5&&r[i+1]?.[1]===-339.8)
      if(i<0)return [r]
      const borde=x=>[x,-339.8-(x-1027.5)*.2/66.9]
      return [[...r.slice(0,i+1),borde(1047.09)],[borde(1040.13),...r.slice(i+1)]]
    })
  }
  if(nodos){
    const {traza,i,antes,despues}=nodos
    local[cruceNuevo]={antes,despues}
    local[2]=d[2].flatMap(r=>r[1]===traza?[
      [7,[...traza.slice(0,i),antes]],
      [7,[despues,...traza.slice(i+1)]]
    ]:[r])
    // La isleta opuesta empieza por fuera del tramo pintado.
    local[4]=d[4].map(r=>r.some(([x,z])=>x===1225.9&&z===-293.6)?r.map(([x,z])=>
      x===1225.9&&z===-293.6?[1227.8,-292.1]:[x,z]):r)
  }
  return local
}

function ladrilloOccidental(b, predio, n, altura, T) {
  const [,pisos,,ring]=predio, alto=.43+pisos*3.14
  const ladrillo=0xb27b61
  const cotas=ring.map(([x,z])=>altura(x,z))
  const base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const area=ring.reduce((a,[x,z],i)=>{
    const [X,Z]=ring[(i+1)%ring.length]
    return a+x*Z-X*z
  },0)
  const signo=Math.sign(area)
  const P=(x,z,h)=>[x,h+(base-altura(x,z))*Math.min(1,Math.max(0,h/4)),z]
  for(const i of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const [a,e,f]=i.map(j=>ring[j])
    const positiva=(e[0]-a[0])*(f[1]-a[1])-(e[1]-a[1])*(f[0]-a[0])>0
    b.face('cement',(positiva?[a,f,e]:[a,e,f]).map(([x,z])=>P(x,z,alto)),0x77716b)
  }
  // Piezas técnicas sobre el cuerpo principal, dentro de la huella y bajo el remate escalonado.
  for (const [x,z,l,h,w] of [[1162,-235,3.1,1.40,2.1],[1157,-236,2.9,.76,1.8]]) {
    b.box('solid',ladrillo,...P(x,z,alto+h/2-.03),l,h,w)
  }
  const frentesAlCruce = new Set([0,1,14,16,18,20,22,24,25])
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i], [X,Z]=ring[(i+1)%ring.length]
    const l=Math.hypot(X-x,Z-z)
    if(l<.05)continue
    const u=(X-x)/l,v=(Z-z)/l
    const q=(s,h,d)=>P(x+u*s+v*d*signo,z+v*s-u*d*signo,h)
    const paño=(m,c,s,y,w,h,d)=>{
      const p=[q(s,y,d),q(s,y+h,d),q(s+w,y+h,d),q(s+w,y,d)]
      const uv=[s*.4,y*.42,s*.4,(y+h)*.42,(s+w)*.4,(y+h)*.42,(s+w)*.4,y*.42]
      b.face(m,signo>0?p:p.reverse(),c,signo>0?uv:[uv[6],uv[7],uv[4],uv[5],uv[2],uv[3],uv[0],uv[1]])
    }
    if(l<1.65 || !n) {
      paño('solid',ladrillo,0,-.45,l,alto+.45,0)
      continue
    }
    // El lado sobre el talud combina un testero de huecos aislados con
    // los miradores del prisma contiguo. Mantener el cuerpo central facetado.
    if(i===14||i===16||i===20){
      const fondo=-.26
      let anterior=-.44
      for(let piso=0;piso<pisos;piso++){
        const y=piso*3.14+1.33,hueco=piso<pisos-1?.95:.83
        const centro=l*(.45+.045*((piso+1)%3))
        const luz=Math.min(piso%4===1?1.72:.88,l*.54),a=centro-luz*.5,e=centro+luz*.5
        paño('solid',ladrillo,0,anterior,l,y-anterior,0)
        paño('solid',ladrillo,0,y,a,hueco,0)
        paño('solid',ladrillo,e,y,l-e,hueco,0)
        paño('solid',0x505a5a,a,y,luz,hueco,fondo)
        for(const [s,d,D] of [[a,fondo,0],[e,0,fondo]]){
          const puntos=[q(s,y,d),q(s,y+hueco,d),q(s,y+hueco,D),q(s,y,D)]
          b.face('solid',signo>0?puntos:puntos.reverse(),ladrillo)
        }
        paño('solid',0xb1937d,a-.042,y-.044,luz+.084,.051,.06)
        if(n===2){
          const junta=anterior+(y-anterior)*.66
          paño('solid',0xad9988,0,junta,l,.013,.014)
        }
        anterior=y+hueco
      }
      paño('solid',ladrillo,0,anterior,l,alto-anterior,0)
      paño('solid',ladrillo,0,alto-.15,l,.37,.12)
      if(i===14||i===16){
        const a=l*.62,e=l*.91
        paño('solid',ladrillo,a,alto-.14,e-a,i===14?.61:.37,.16)
        paño('solid',0xa3a597,.073,alto-.23,l*.56,.19,.166)
      }
      continue
    }
    if(i===18){
      const dist=[.17,.68,.68,.17], fraccion=[.08,.28,.72,.92]
      for(let p=1;p<pisos;p++){
        const y=.69+p*3.14
        for(let j=0;j<3;j++){
          const a=l*fraccion[j], e=l*fraccion[j+1], d=dist[j], D=dist[j+1]
          const panel=(c,y,h,vuelo=0)=>{
            const pts=[q(a,y,d+vuelo),q(a,h,d+vuelo),q(e,h,D+vuelo),q(e,y,D+vuelo)]
            b.face('solid',signo>0?pts:pts.reverse(),c)
          }
          const bandasAltas=p>=pisos-2
          panel(bandasAltas?0x61756c:0x616d6c,y+.48,y+2.47)
          panel(bandasAltas?0xa2a597:ladrillo,y,y+.47,.031)
          panel(ladrillo,y+2.47,y+3.14,.032)
          if(bandasAltas){
            panel(0x797d73,y+2.41,y+2.48,.018)
            if(p===pisos-1)panel(0xaeb0a3,alto-.269,alto-.020,.044)
          }
          if(n===2){
            panel(0x838e88,y+.54,y+.628,.018)
            const s=(a+e)*.5, centro=(d+D)*.5
            const piezas=[q(s-.029,y+.528,centro+.044),q(s-.029,y+2.46,centro+.044),
              q(s+.029,y+2.46,centro+.044),q(s+.029,y+.528,centro+.044)]
            b.face('solid',signo>0?piezas:piezas.reverse(),0x939994)
          }
        }
        const a=l*fraccion[0], e=l*fraccion[3], h=y+3.14
        const izq=[q(a,y,0),q(a,h,0),q(a,h,.17),q(a,y,.17)]
        const der=[q(e,y,.17),q(e,h,.17),q(e,h,0),q(e,y,0)]
        b.face('solid',signo>0?izq:izq.reverse(),ladrillo)
        b.face('solid',signo>0?der:der.reverse(),ladrillo)
      }
      const techo=[...fraccion.map((s,j)=>q(s*l,alto,dist[j])),q(l*.92,alto,0),q(l*.08,alto,0)]
      for(let j=1;j<techo.length-1;j++){
        const p=[techo[0],techo[j],techo[j+1]]
        const [a,e,c]=p
        const normal=(e[2]-a[2])*(c[0]-a[0])-(e[0]-a[0])*(c[2]-a[2])
        if(Math.abs(normal)>1e-5)b.face('cement',normal>0?p:p.reverse(),0xa57760)
      }
    }
    if(!frentesAlCruce.has(i)) {
      paño('solid',ladrillo,0,-.45,l,alto+.45,0)
      const vanos = Math.max(1,Math.round(l/3.1))
      const paso = l/vanos
      for(let p=0;p<pisos;p++)for(let j=0;j<vanos;j++){
        paño('solid',0x595552,(j+.19)*paso,1.33+3.14*p,paso*.62,1.36,.025)
      }
      continue
    }
    const balcones = i===1 || i===7 || i===18 || i===22 || i===25
    const vanos = Math.max(1,Math.round(l/(balcones?3.5:2.85)))
    const paso = l/vanos
    const cara = (c,p) => b.face('solid',signo>0?p:p.reverse(),c)
    paño('solid',ladrillo,0,-.45,l,1.13,0)
    for(let p=0;p<pisos;p++) {
      const y=.68+3.14*p
      const alféizar=balcones?.23:.65
      const dintel=2.13
      const ancho=paso*(balcones?.70:.67)
      const margen=(paso-ancho)/2
      const fondo=balcones?-.72:-.29
      const zocalo=Math.min(3.14,alto-y)
      paño('solid',ladrillo,0,y,l,alféizar,0)
      paño('solid',ladrillo,0,y+dintel,l,zocalo-dintel,0)
      for(let j=0;j<vanos;j++) {
        const s=j*paso+margen,e=s+ancho
        const piso=y+alféizar,techo=y+dintel
        const extremo=j===0?0:s-2*margen
        paño('solid',ladrillo,extremo,piso,s-extremo,techo-piso,0)
        if(j===vanos-1)paño('solid',ladrillo,e,piso,l-e,techo-piso,0)
        cara(ladrillo,[q(s,techo,0),q(s,techo,fondo),q(s,piso,fondo),q(s,piso,0)])
        cara(ladrillo,[q(e,techo,fondo),q(e,techo,0),q(e,piso,0),q(e,piso,fondo)])
        cara(0x917c6c,[q(s,piso,fondo),q(e,piso,fondo),q(e,piso,0),q(s,piso,0)])
        cara(0x8a7362,[q(s,techo,0),q(e,techo,0),q(e,techo,fondo),q(s,techo,fondo)])
        paño('solid',0x4e5050,s,piso,ancho,techo-piso,fondo)
        if(n===2) {
          const margenVidrio=.11
          const anchoVidrio=ancho-2*margenVidrio
          paño('solid',0x62696b,s+margenVidrio,piso+.10,anchoVidrio,techo-piso-.24,fondo+.018)
          paño('solid',0x484744,s+ancho*.51,piso+.10,.042,techo-piso-.24,fondo+.031)
        }
        if(balcones) {
          const baranda=.72
          paño('solid',0x93644e,s-.02,piso+.035,ancho+.04,baranda,.018)
          cara(0xb3937b,[q(s-.02,piso+baranda+.035,-.16),q(e+.02,piso+baranda+.035,-.16),
            q(e+.02,piso+baranda+.035,.035),q(s-.02,piso+baranda+.035,.035)])
        } else if(n===2) {
          paño('solid',0xaf8c73,s-.07,piso-.077,ancho+.14,.073,.063)
        }
      }
    }
    if(l>4)paño('solid',ladrillo,0,alto-.22,l,.49,.11)
  }
}

function ladrilloOriental(b,predio,n,altura,T) {
  const [,pisos,,ring]=predio, alto=.43+pisos*4.21
  const cotas=ring.map(([x,z])=>altura(x,z)), base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const area=ring.reduce((a,[x,z],i)=>{
    const [X,Z]=ring[(i+1)%ring.length]
    return a+x*Z-X*z
  },0)
  const signo=Math.sign(area)
  const P=(x,z,h)=>[x,h+(base-altura(x,z))*Math.min(1,Math.max(0,h/4)),z]
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const [a,e,f]=tri.map(j=>ring[j])
    const positiva=(e[0]-a[0])*(f[1]-a[1])-(e[1]-a[1])*(f[0]-a[0])>0
    b.face('solid',(positiva?[a,f,e]:[a,e,f]).map(([x,z])=>P(x,z,alto)),0x876659)
  }
  // Vanos de arco en los paños exteriores que miran hacia la Séptima.
  const carasConArcos=new Set([2,3,5,6,7,62,66])
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length], l=Math.hypot(X-x,Z-z)
    if(l<.05)continue
    const u=(X-x)/l,v=(Z-z)/l
    const a=(s,h,d=0)=>P(x+u*s+v*d*signo,z+v*s-u*d*signo,h)
    const face=(color,p)=>b.face('solid',signo>0?p:p.reverse(),color)
    const rect=(color,s,y,w,h,d=0)=>face(color,[a(s,y,d),a(s,y+h,d),a(s+w,y+h,d),a(s+w,y,d)])
    rect(0xb98572,0,-.56,l,alto+.56)
    if(l<1.8)continue
    rect(0xbe9880,0,.18,l,.65,.048)
    if(carasConArcos.has(i))for(let p=1;p<pisos;p++)rect(0xc69d85,0,p*4.21+.27,l,.16,.045)
    rect(0xcba58d,0,alto-.38,l,.37,.09)
    const modulos=Math.max(1,Math.round(l/3.05)), paso=l/modulos
    for(let p=0;p<pisos;p++){
      const y=1.11+p*4.21
      for(let j=0;j<modulos;j++){
        const c=(j+.5)*paso,r=paso*.25,h=1.59
        rect(0x624d46,c-r,y,r*2,h,.042)
        if(!carasConArcos.has(i)||n===0)continue
        rect(0xc39c83,c-r-.17,y-.12,2*r+.34,.14,.079)
        rect(0xc0977d,c-r-.10,y,.10,h,.065)
        rect(0xc0977d,c+r,y,.10,h,.065)
        const m=n===2?6:4
        for(let k=0;k<m;k++){
          const t=Math.PI*k/m,T=Math.PI*(k+1)/m
          const punto=(q,R,d)=>a(c+R*Math.cos(q),y+h+R*Math.sin(q),d)
          face(0x624d46,[a(c,y+h,.042),punto(T,r,.042),punto(t,r,.042)])
          face(0xc49d83,[punto(t,r,.074),punto(T,r,.074),punto(T,r+.10,.074),punto(t,r+.10,.074)])
        }
        if(n===2)rect(0x8c7770,c-.026,y,.052,h,.066)
      }
    }
    // El testero meridional remata el ala visible desde el cruce. El
    // paño 66 queda detrás de la arista 2 a lo largo de esa visual.
    if(i!==7)continue
    const c=l*.5,w=c-.36,y=alto,h=2.96
    const A=a(c-w,y,.10),B=a(c,y+h,.10),C=a(c+w,y,.10)
    const D=a(c-w,y,-10),E=a(c,y+h,-10),F=a(c+w,y,-10)
    face(0xb4816d,[A,B,C])
    face(0x775951,[D,F,E])
    face(0x886052,[A,D,E,B])
    face(0x81594e,[B,E,F,C])
    if(n) {
      const faldon = (d,yajuste) => [a(c-w-.12,y+yajuste,d),a(c,y+h+yajuste,d),a(c+w+.12,y+yajuste,d)]
      const [u,v,t] = faldon(.20,-.09)
      const [U,V,T] = faldon(.20,.04)
      face(0xa98570,[u,U,V,v])
      face(0xa98570,[v,V,T,t])
    }
    const o=(t,r,d)=>a(c+Math.cos(t)*r,y+.78+Math.sin(t)*r,d)
    for(let k=0;k<10;k++){
      const t=k*Math.PI/5,T=(k+1)*Math.PI/5
      face(0x69544c,[a(c,y+.78,.175),o(T,.41,.175),o(t,.41,.175)])
      face(0xcaa58d,[o(t,.41,.18),o(T,.41,.18),o(T,.53,.18),o(t,.53,.18)])
    }
  }
}

function volumenRamal(b,predio,tipo,n,altura,T){
  const [id,pisos,perfil,ring]=predio
  const este=tipo==='antepechos', ingreso=tipo==='ingreso'
  const paso=perfil===5?2.94:perfil===2?3.54:3.14, alto=.43+pisos*paso
  const cotas=ring.map(([x,z])=>altura(x,z)), base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,z,h)=>[x,h+(base-altura(x,z))*Math.min(1,Math.max(0,h/3)),z]
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const p=tri.map(i=>P(...ring[i],alto))
    const [a,e,c]=p
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))p.reverse()
    b.face('cement',p,ingreso?0x939082:0x817773)
  }
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.07)continue
    const u=(X-x)/l,v=(Z-z)/l
    const q=(s,h,d=0)=>P(x+u*s+v*d,z+v*s-u*d,h)
    const panel=(m,c,a,e,y,h,d=0)=>{
      if(e-a>.028&&h-y>.028)b.face(m,[q(a,y,d),q(a,h,d),q(e,h,d),q(e,y,d)],c)
    }
    const ladrillo=este?0x986d60:ingreso?0xb09570:id===973613983?0xc0886b:0xac775f
    const muro=este?'brick':'solid'
    const clara=tipo==='torreClara'
    const retornoSalmon=id===538934895&&(i===19||i===20)
    const ventanaSur=retornoSalmon||id===973613983&&(i===9||i===13||i===14||i===16||i===20)
    const ventanaClara=clara&&(i===6||i===12||i===14||i===18||i===22||i===24)
    const clave=este?i===5||i===7:ingreso?i===8:!clara&&(i>=20||i===0||i===2)
    if(ventanaSur||ventanaClara){
      const primero=pisos-(clara?7:4)
      const tono=clara?0x978a7b:0xb17c62
      const dintel=clara?0xa99b86:0xb78166
      const a=Math.min(l*.16,.69),e=l-a
      const ingresoBajo=clara&&i===6
      if(ingresoBajo){
        const s=l*.29,t=l*.63,y=.22,h=2.63,d=-1.45
        panel('brick',0x856f60,0,s,-.4,3.14)
        panel('brick',0x856f60,t,l,-.4,3.14)
        panel('brick',0x907965,s,t,h,3.14)
        panel('solid',0x373936,s,t,y,h,d)
        panel('solid',0x464840,s+.07,t-.07,.41,.57,d+.027)
        panel('solid',tono,0,l,3.14,primero*paso)
        b.face('old',[q(s,y,d),q(t,y,d),q(t,y,.51),q(s,y,.51)],0x7c7970)
        b.face('solid',[q(s,h,.08),q(t,h,.08),q(t,h,d),q(s,h,d)],0x695d52)
        b.face('brick',[q(s,y,.08),q(s,h,.08),q(s,h,d),q(s,y,d)],0x765c4e)
        b.face('brick',[q(t,y,d),q(t,h,d),q(t,h,.08),q(t,y,.08)],0x765c4e)
      }else panel('solid',tono,0,l,-.4,primero*paso)
      panel('solid',tono,0,a,primero*paso,alto)
      panel('solid',tono,e,l,primero*paso,alto)
      const pilares=Math.max(1,Math.round((e-a)/(clara?3.4:3.81)))
      for(let piso=primero;piso<pisos;piso++){
        const y=piso*paso,h=y+paso,arriba=h-.44
        const d=clara?i===14?-.61:-.48:i===16||retornoSalmon?-.91:-.67
        panel('solid',dintel,a,e,y,y+.72,.038)
        panel('solid',dintel,a,e,arriba,h)
        if(clara&&[6,12,18].includes(i)){
          panel('solid',0x81766c,a,e,y+.57,y+.676,.54)
          panel('solid',0xb0a28e,a,e,y+1.35,y+1.425,.74)
          b.face('solid',[q(a,y+1.425,.74),q(e,y+1.425,.74),q(e,y+1.425,.62),q(a,y+1.425,.62)],0x9c8e7a)
        }
        for(let k=0;k<pilares;k++){
          const inicio=a+k*(e-a)/pilares,fin=a+(k+1)*(e-a)/pilares
          const x= inicio+.098,X=fin-.092
          panel('solid',tono,inicio,x,y+.72,arriba)
          panel('solid',tono,X,fin,y+.72,arriba)
          panel('solid',(clara?[0x5e6c72,0x66747a,0x717e82]:[0x596569,0x687580,0x677172])[(i+k+piso)%3],x,X,y+.72,arriba,d)
          const m=(x+X)*.5
          panel('solid',clara?0x8a918d:0x797e7d,m-.044,m+.044,y+.73,arriba,d+.048)
          if(clara&&[6,12,18].includes(i)){
            const salida=.79+.24*((piso+k+i)%3)
            const A=Math.max(a,x-.043-((piso+k)%3===0?.18:.031)),E=Math.min(e,X+.039+(piso%2===1?.16:.018))
            panel('solid',0xa69884,A,E,y+.65,y+1.44,salida)
            panel('solid',0xb7aa94,A,E,y+1.33,y+1.46,salida+.052)
            b.face('old',[q(A,y+.68,d),q(E,y+.68,d),q(E,y+.68,salida),q(A,y+.68,salida)],0x938675)
            b.face('old',[q(A,y+1.44,salida),q(E,y+1.44,salida),q(E,y+1.44,salida-.135),q(A,y+1.44,salida-.135)],0xb2a18a)
            b.face('cement',[q(A,y+.65,d),q(A,y+.65,salida),q(A,y+1.44,salida),q(A,y+1.44,d)],0x8f8171)
            b.face('cement',[q(E,y+.65,salida),q(E,y+.65,d),q(E,y+1.44,d),q(E,y+1.44,salida)],0x8f8171)
          }else if(!clara){
            panel('solid',0x975f50,x-.063,X+.063,arriba-.077,arriba+.013,.149)
            panel('solid',0xa77865,x-.078,X+.078,y+.66,y+.732,.165)
            b.face('solid',[q(x-.078,y+.732,d),q(X+.078,y+.732,d),
              q(X+.078,y+.732,.165),q(x-.078,y+.732,.165)],0xa08070)
            if(i===16)for(const s of [x+.105,m,X-.109])
              panel('solid',0x777971,s-.023,s+.024,y+.732,y+1.25,.035)
          }
          b.face('solid',[q(x,arriba,0),q(X,arriba,0),q(X,arriba,d),q(x,arriba,d)],0x7e776a)
          b.face('solid',[q(x,y+.72,d),q(X,y+.72,d),q(X,y+.72,0),q(x,y+.72,0)],0x948b7b)
          b.face('solid',[q(x,y+.72,0),q(x,arriba,0),q(x,arriba,d),q(x,y+.72,d)],0x857468)
          b.face('solid',[q(X,y+.72,d),q(X,arriba,d),q(X,arriba,0),q(X,y+.72,0)],0x857468)
        }
      }
      panel('solid',tono,0,l,alto-.43,alto+.39,.031)
      panel('solid',clara?0xc3c0b3:0xa7a295,0,l,alto+.34,alto+.443,.070)
      if(clara&&i===6){
        const a=l*.08,e=l*.38,y=alto+.22
        for(let k=0;k<4;k++){
          const s=a+k*(e-a)/4,t=a+(k+1)*(e-a)/4
          b.face('old',[q(s+.015,y+.12,-.63),q(t-.014,y+.12,-.63),q(t-.014,y,1.01),q(s+.015,y,1.01)],0x778b94)
          b.rod('solid',0x53585a,q(s,y+.12,-.65),q(s,y,1.04),.042,.042,6)
        }
        b.rod('solid',0x53585a,q(a,y,1.04),q(e,y,1.04),.043,.043,6)
      }
      if(clara&&i===14){
        const a=l*.14,e=l*.46
        panel('solid',0x8b8a82,a,e,alto+.02,alto+.901,-.71)
        panel('solid',0xb7b1a1,a-.094,e+.102,alto+.883,alto+1.09,-.648)
        b.face('solid',[q(a,alto+1.09,-1.91),q(e,alto+1.09,-1.91),
          q(e,alto+1.09,-.648),q(a,alto+1.09,-.648)],0xafab9e)
        for(let j=0;j<5;j++){
          const s=l*.52+j*l*.078,e=s+l*.076
          b.face('solid',[q(s,alto+.42,-.58),q(e,alto+.42,-.58),
            q(e,alto+.37,.89),q(s,alto+.37,.89)],j%2?0x71868b:0x788b94)
          b.rod('solid',0x555e5c,q(s,alto+.43,-.58),q(s,alto+.38,.89),.032,.031,7)
        }
      }
      if(!clara)for(const [a,e,h] of [[0,Math.min(.49,l*.24),.97],[l-Math.min(.54,l*.25),l,.78]]){
        panel('solid',tono,a,e,alto+.39,alto+h,.054)
        b.face('solid',[q(a,alto+h,-.41),q(e,alto+h,-.41),q(e,alto+h,.054),q(a,alto+h,.054)],0x9a887a)
        b.face('solid',[q(a,alto+.39,-.41),q(a,alto+.39,.054),q(a,alto+h,.054),q(a,alto+h,-.41)],tono)
        b.face('solid',[q(e,alto+.39,.054),q(e,alto+.39,-.41),q(e,alto+h,-.41),q(e,alto+h,.054)],tono)
      }
      continue
    }
    if(ingreso){
      if(!clave){panel('cement',ladrillo,0,l,-.40,alto);continue}
      const a=l*.17,e=l*.77,y=.28,h=3.18,d=-2.87
      const portal=[[a,l*.388],[l*.473,e]]
      panel('cement',0xcab394,0,a,-.40,alto)
      panel('cement',0xcab394,e,l,-.40,alto)
      panel('cement',0xbfaa90,portal[0][1],portal[1][0],-.44,alto)
      for(const [indice,[s,e]] of portal.entries()){
        const D=indice===0?d:d+.24
        panel('cement',0xc2a585,s,e,h,alto)
        panel('solid',0x33312e,s,e,y,h,D)
        panel('solid',indice===0?0x3c3933:0x47433b,s+.17,e-.16,y+.14,h-.36,D+.060)
        panel('cement',0x8d765e,s,e,-.40,y)
        b.face('cement',[q(s,y,0),q(s,h,0),q(s,h,D),q(s,y,D)],0x88735d)
        b.face('cement',[q(e,y,D),q(e,h,D),q(e,h,0),q(e,y,0)],0x8a765e)
        b.face('solid',[q(s,3.12,0),q(e,3.12,0),q(e,3.12,D),q(s,3.12,D)],0x494337)
        b.face('cement',[q(s,y,D),q(e,y,D),q(e,y,.12),q(s,y,.12)],0x645e51)
        panel('solid',0xaa9274,s-.08,e+.08,h-.09,h+.16,.175)
        panel('solid',0x8c7a64,s-.07,e+.07,h+.67,h+.77,.079)
        if(n===2){
          const ancho=e-s
          for(let k=1;k<(indice===0?4:6);k++){
            const a=s+k*ancho/(indice===0?4:6)
            panel('solid',0x555045,a-.033,a+.033,y+.26,h-.36,D+.086)
          }
          if(indice===0)panel('solid',0x595244,s+.16,e-.16,1.72,1.779,D+.090)
        }
      }
      // Huellas permeables hasta el garaje y paso peatonal separado. Se
      // dejan dentro del predio visible y fuera del andén longitudinal.
      const pavimento=(m,c,a,e,s,t,y)=>{
        const p=(x,z)=>[q(x,0,z)[0],y,q(x,0,z)[2]]
        b.face(m,[p(a,s),p(e,s),p(e,t),p(a,t)],c,
          [a/1.02,s/1.02,e/1.02,s/1.02,e/1.02,t/1.02,a/1.02,t/1.02])
      }
      const garaje=(portal[1][0]+portal[1][1])*.5
      for(const a of [garaje-1.31,garaje+.61]){
        pavimento('pavers',0xb49c87,a,a+.72,.27,5.29,.203)
        if(n===2)for(let d=1.18;d<4.96;d+=.46)
          pavimento('grass',0x71875a,a+.105,a+.618,d,d+.062,.213)
      }
      const peaton=(portal[0][0]+portal[0][1])*.5
      pavimento('paving',0xc1b5a4,peaton-.56,peaton+.56,.29,4.11,.211)
      panel('solid',0xbba98f,l*.72,l,alto-.18,alto+.14,.16)
      for(let k=0;k<4;k++){
        const yy=4.15+k*.21
        panel('solid',0x91826c,l*.79,l*.93,yy,yy+.069,.061)
      }
      if(n===2){
        const s=e+.52,d=1.05
        const [a,,z]=q(s,0,d)
        const zocalo=.57
        b.box('brick',0x905e54,a,zocalo*.5,z,1.04,zocalo,.73,Math.atan2(-v,u))
        const desde=(dx,dz,h)=>[a+dx,zocalo+h,z+dz]
        for(const [dx,dz,h,c] of [[-.25,.12,1.33,0xa55448],[.24,-.16,1.49,0xb65f50],[.31,.13,.97,0x9c5449]])
          b.rod('solid',c,desde(dx,dz,0),desde(dx,dz,h),.057,.047,7)
        b.rod('solid',0xc5aa4d,desde(-.34,.01,.47),desde(.29,.08,1.21),.124,.103,7)
        b.rod('solid',0x567e8b,desde(.32,-.08,.35),desde(-.08,.03,1.14),.084,.19,7)
      }
      continue
    }
    if(este&&(i===0||i===5)){
      const corte=i===0?l*.22:l*.15, fin=l*.84, salida=.48
      const vidrio=i===0?0x536463:0x586868
      panel('brick',0xaf8978,0,corte,-.44,alto)
      panel('brick',0xa27e70,fin,l,-.44,alto+.26)
      panel('solid',0x70665c,corte,fin,-.44,3.24,-.93)
      // Cajas de mirador sobre el basamento y petos grises por piso.
      for(let piso=1;piso<pisos;piso++){
        const y=piso*paso,h=Math.min(alto,y+paso),d=piso===pisos-1?.27:salida
        panel('solid',0x6c746e,corte,fin,y,y+.62,d+.094)
        panel('solid',vidrio,corte,fin,y+.62,h-.31,d)
        panel('solid',0x646c68,corte,fin,h-.31,h,d+.077)
        for(const [a,desde,hasta] of [[corte,0,d+.093],[fin,d+.093,0]])
          b.face('solid',[q(a,y,desde),q(a,h,desde),q(a,h,hasta),q(a,y,hasta)],0x666d68)
        const modulos=Math.ceil((fin-corte)/1.46)
        for(let j=1;j<modulos;j++){
          const a=corte+j*(fin-corte)/modulos
          panel('solid',0x8d9690,a-.035,a+.035,y+.64,h-.31,d+.052)
          if(n===2&&(piso+j*3)%7===0)
            panel('solid',0x87938e,a+.036,a+(fin-corte)/modulos*.71,y+.71,h-.40,d+.02)
        }
      }
      panel('solid',0xa1a095,corte-.014,fin+.014,alto-.12,alto+.066,salida+.136)
      continue
    }
    panel(muro,ladrillo,0,l,-.40,1.01)
    const modulos=Math.max(1,Math.round(l/(este&&clave?3.15:3.02))), ancho=l/modulos
    for(let p=0;p<pisos;p++){
      const y=1.01+p*paso, h=Math.min(y+paso,alto)
      if(h-y<.31)continue
      const pretil=h-y<2.0?.25:este?.82:.62
      const cabeza=h-.32
      panel(muro,ladrillo,0,l,y,y+pretil)
      panel(muro,ladrillo,0,l,cabeza,h)
      let anterior=0
      for(let j=0;j<modulos;j++){
        const margen=este?.163:.22
        const a=j*ancho+margen*ancho,e=(j+1)*ancho-margen*ancho
        const d=clave?(este?p===pisos-1?-.96:-.57:-.40):-.09
        panel(muro,ladrillo,anterior,a,y+pretil,cabeza)
        anterior=e
        const vidrio=este?[0x53605f,0x5a6462,0x5d6765][(j+p)%3]:0x596462
        panel('solid',vidrio,a,e,y+pretil,cabeza,d)
        if(este&&clave){
          const s=a-.078,t=e+.078,base=y+.24,arriba=y+pretil+.15
          panel('solid',0x4c4e4c,s,t,base,arriba,.15)
          panel('solid',0x5f615e,s,t,arriba-.069,arriba,.166)
          b.face('solid',[q(s,arriba,.166),q(s,arriba,0),q(t,arriba,0),q(t,arriba,.166)],0x60615e)
          b.face('solid',[q(s,base,0),q(s,arriba,0),q(s,arriba,.15),q(s,base,.15)],0x555653)
          b.face('solid',[q(t,base,.15),q(t,arriba,.15),q(t,arriba,0),q(t,base,0)],0x555653)
          b.face('solid',[q(a,y+pretil,0),q(a,cabeza,0),q(a,cabeza,d),q(a,y+pretil,d)],0x6d554c)
          b.face('solid',[q(e,y+pretil,d),q(e,cabeza,d),q(e,cabeza,0),q(e,y+pretil,0)],0x6f564b)
          b.face('solid',[q(a,cabeza,0),q(e,cabeza,0),q(e,cabeza,d),q(a,cabeza,d)],0x645850)
          if(n===2)panel('solid',0x767c77,(a+e)*.5-.035,(a+e)*.5+.016,y+pretil+.16,cabeza,d+.047)
        }else if(clave&&n===2){
          b.face('solid',[q(a,y+pretil,0),q(a,cabeza,0),q(a,cabeza,d),q(a,y+pretil,d)],0x8c6554)
          b.face('solid',[q(e,y+pretil,d),q(e,cabeza,d),q(e,cabeza,0),q(e,y+pretil,0)],0x916a56)
          panel('solid',0xc09276,a-.066,e+.066,y+.48,y+.582,.13)
          if(l>4&&(j+p)%2===0){
            const a2=a-.037,e2=e+.037
            const pts=[q(a2,y+.53,.17),q(e2,y+.53,.17),q(e2,y+.53,d),q(a2,y+.53,d)]
            b.face('solid',pts,0xa57661)
            panel('solid',0x6b7674,a,e,y+.548,y+.769,.175)
          }
        }
      }
      panel(muro,ladrillo,anterior,l,y+pretil,cabeza)
    }
    panel('solid',este?0xc6c1b6:0xae7d66,0,l,alto-.12,alto+.071,este?.27:.12)
    if(id===973613983&&(i===13||i===14)){
      for(let p=pisos-2;p<pisos;p++){
        const y=1.01+p*paso,h=Math.min(y+paso,alto)
        const a=l*.24,e=l*.76
        if(h-y>.95){
          panel('solid',0x627375,a,e,y+.54,h-.32,.032)
          panel('solid',0x9c9b8f,a-.05,e+.06,y+.48,y+.55,.064)
          panel('solid',0x7b8883,(a+e)*.5-.029,(a+e)*.5+.029,y+.59,h-.36,.073)
        }
      }
      panel('solid',0xa9a996,0,l,alto-.21,alto+.037,.137)
    }
  }
}

function pabellonRamal(b,predio,n,altura,T){
  const ring=predio[3]
  const cotas=ring.map(([x,z])=>altura(x,z)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const x0=Math.min(...ring.map(([x])=>x)),x1=Math.max(...ring.map(([x])=>x))
  const alto=x=>6.46+.53*Math.max(0,1-Math.abs(2*(x-x0)/(x1-x0)-1))
  const punto=(x,y,z)=>[x,y+base-altura(x,z),z]
  const tope=ring.map(([x,z])=>punto(x,alto(x),z))
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const p=tri.map(i=>tope[i]),[a,e,c]=p
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))p.reverse()
    b.face('solid',p,0x999b92)
  }
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.08)continue
    const u=(X-x)/l,v=(Z-z)/l
    const q=(s,y,d=0)=>punto(x+s*u+v*d,y,z+s*v-u*d)
    const plano=(c,a,e,y,h,d=0)=>b.face('solid',[q(a,y,d),q(a,h,d),q(e,h,d),q(e,y,d)],c)
    const alturaFrente=s=>alto(x+s*u)
    const tramos=Math.ceil(l/2.1),ancho=l/tramos
    for(let k=0;k<tramos;k++){
      const s=k*ancho,e=s+ancho
      b.face('solid',[q(s,5.97),q(s,alturaFrente(s)),q(e,alturaFrente(e)),q(e,5.97)],0xb8b9b0)
    }
    plano(0xb3b1a5,0,l,-.82,1.14)
    plano(0xc0bcb0,0,l,1.14,2.43,.083)
    plano(0xc2bfb3,0,l,5.80,6.09,.095)
    const vanos=Math.max(1,Math.round(l/2.94)),paso=l/vanos
    for(let j=0;j<vanos;j++){
      const a=j*paso,e=(j+1)*paso,d=.21
      const frente=i===4,fondo=frente?-.42:-.20
      plano(frente?0x4c625d:0x8b938a,a+.11,e-.12,2.43,5.81,fondo)
      plano(0xc8c4b8,a,a+.15,2.40,5.90,d)
      plano(0xbcb9ac,a+.16,e-.09,2.44,3.14,.075)
      if(frente){
        const a1=a+.17,e1=e-.15
        plano(0x6d776e,a1,e1,3.32,3.40,fondo+.09)
        plano(0x7d857a,a1,e1,5.47,5.55,fondo+.095)
        if(n===2)for(let j=1;j<7;j++){
          const s=a1+j*(e1-a1)/7
          plano(0x3f4a45,s-.023,s+.023,3.17,5.56,fondo+.116)
        }
      }else if(n===2)plano(0x8f938b,a+.27,e-.23,3.45,5.44,-.166)
    }
    if(i===4){
      // Muro bajo y portillo en la cara que da al jardín, no junto al carril.
      const punto=(s,h,d=2.06)=>[q(s,0,d)[0],h,q(s,0,d)[2]]
      const frente=(c,a,e,y,h,d)=>b.face('solid',[punto(a,y,d),punto(a,h,d),punto(e,h,d),punto(e,y,d)],c)
      const a=l*.46,e=l*.54
      for(const [s,t] of [[.12,a],[e,l-.12]]){
        frente(0xb2b1a6,s,t,.18,1.29,2.06)
        b.face('cement',[punto(s,1.29,2.118),punto(t,1.29,2.118),punto(t,1.29,1.89),punto(s,1.29,1.89)],0xc5c5ba)
        if(n===2)for(let u=s+.075;u<t-.02;u+=.186)
          frente(0x3e4744,u,u+.029,1.29,1.73,2.10)
        frente(0x515651,s,t,1.54,1.588,2.103)
      }
      frente(0x8d938a,a+.025,e-.025,.24,1.22,2.079)
      frente(0xa5a69e,(a+e)*.5-.023,(a+e)*.5+.023,.24,1.22,2.091)

    }
  }
  // Tambor bajo, dentro del perímetro de la cubierta.
  const x=1168.4,z=-362.8,m=n===2?18:10,techo=8.04
  const p=(a,r,h)=>punto(x+r*Math.cos(a),h,z+r*Math.sin(a))
  for(let j=0;j<m;j++){
    const a=j*2*Math.PI/m,e=(j+1)*2*Math.PI/m
    b.face('solid',[p(a,1.86,6.53),p(a,1.86,techo),p(e,1.86,techo),p(e,1.86,6.53)],0xb4b4aa)
    b.face('solid',[p(a+.041,1.873,7.07),p(a+.041,1.873,7.75),
      p(e-.041,1.873,7.75),p(e-.041,1.873,7.07)],0x65706c)
    b.face('cement',[p(a,1.89,techo),p(0,0,techo),p(e,1.89,techo)],0xa6a69a)
  }
}

function retornoPabellon94(b,predio,n,altura,T){
  const ring=predio[3],alto=7.27
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=Math.hypot(X-x,Z-z)
    const u=(X-x)/l,v=(Z-z)/l
    const q=(s,y,d=0)=>P(x+s*u+v*d,y,z+s*v-u*d)
    const panel=(c,a,e,y,h,d=0)=>{
      if(e>a+.02&&h>y+.02)b.face('solid',[q(a,y,d),q(a,h,d),q(e,h,d),q(e,y,d)],c)
    }
    const marfil=0xc7c3b5,gris=0xafaca0,canto=0xd0cdc0,fondo=0x424e4c
    panel(gris,0,l,-.73,1.64)
    panel(marfil,0,l,6.11,alto)
    panel(canto,.04,l-.04,7.03,alto+.037,.134)
    if(i===9){
      const a=l*.33,e=l*.67,d=-2.10
      for(const [A,E] of [[0,.51],[a-.55,a],[e,e+.55],[l-.51,l]])panel(marfil,A,E,1.64,6.12)
      panel(marfil,a,e,4.47,6.12)
      panel(0x343a36,a,e,1.53,4.49,d)
      panel(0x262d29,a+.19,e-.19,1.66,4.17,d+.068)
      panel(0x5b5b51,l*.5-.026,l*.5+.026,1.71,4.14,d+.097)
      b.face('solid',[q(a,4.46,0),q(e,4.46,0),q(e,4.46,d),q(a,4.46,d)],0x66625a)
      b.face('solid',[q(a,1.6,0),q(a,4.46,0),q(a,4.46,d),q(a,1.6,d)],0x9e9a90)
      b.face('solid',[q(e,1.6,d),q(e,4.46,d),q(e,4.46,0),q(e,1.6,0)],0xa4a194)
      panel(canto,a-.12,e+.12,4.47,4.73,.165)
      panel(0x586360,a+.39,e-.39,4.96,5.97,.038)
      panel(0x869087,(a+e)*.5-.03,(a+e)*.5+.03,5.06,5.91,.052)
      for(const [s,t] of [[.56,a-.61],[e+.59,l-.56]]){
        panel(marfil,s,t,1.64,1.99)
        panel(marfil,s,t,5.98,6.12)
        panel(0x484f4a,s,t,1.99,5.98,-.19)
        b.face('solid',[q(s,1.99,-.196),q(t,1.99,-.196),q(t,1.99,.075),q(s,1.99,.075)],0xb1aea1)
        panel(0x8c948a,s,t,3.90,3.975,-.161)
        for(let k=1;k<4;k++){
          const a=s+k*(t-s)/4
          panel(0x879086,a-.028,a+.029,2.04,5.91,-.159)
        }
      }
      // Tramo inferior ancho, descanso y tramo superior estrecho.
      const escalon=(s,t,d,D,y,previo)=>{
        b.face('solid',[q(s,y,D),q(t,y,D),q(t,y,d),q(s,y,d)],0xb6afa1)
        b.face('solid',[q(s,previo,d),q(s,y,d),q(t,y,d),q(t,previo,d)],0x918a7d)
      }
      const [px,,pz]=q(l*.5,0,1.87),pie=altura(px,pz)-base+.235
      const paso=(1.603-pie)/15, descanso=pie+8*paso
      for(let j=0;j<8;j++){
        const d=1.87-j*.194,y=pie+paso*(j+1)
        escalon(l*.18,l*.82,d,d-.196,y,y-paso)
      }
      escalon(l*.18,l*.82,.316,-.31,descanso,descanso-paso)
      for(let j=0;j<7;j++){
        const d=-.31-j*.223,y=descanso+paso*(j+1)
        escalon(a-.08,e+.08,d,d-.225,y,y-paso)
      }
      b.face('solid',[q(a-.08,1.603,-1.871),q(e+.08,1.603,-1.871),
        q(e+.08,1.603,-2.13),q(a-.08,1.603,-2.13)].reverse(),0xb6afa1)
      for(const s of [l*.18,l*.82,a-.11,e+.11]){
        const ancho=s<l*.25||s>l*.75
        const desde=ancho?2.04:-.31,hasta=ancho?-.27:-1.87
        const Y=ancho?pie+paso:descanso,H=ancho?descanso:1.603
        const m=n===2?7:4
        for(let j=0;j<m;j++){
          const t=j/(m-1),d=desde+(hasta-desde)*t,y=Y+(H-Y)*t
          b.rod('solid',0xb3aea1,q(s,y,d),q(s,y+.81,d),.043,.031,n===2?8:6)
        }
        b.rod('solid',0x716a5c,q(s,Y+.81,desde),q(s,H+.81,hasta),.052,.052,n===2?8:6)
      }
    }else{
      const M=Math.max(1,Math.round(l/2.91)),w=l/M
      for(let j=0;j<M;j++){
        const a=j*w,e=a+w
        panel(marfil,a,a+w*.23,1.64,6.12)
        panel(marfil,e-w*.20,e,1.64,6.12)
        panel(marfil,a+w*.23,e-w*.20,1.64,2.24)
        panel(fondo,a+w*.23,e-w*.20,2.24,6.12,-.28)
        if(n===2&&i>=2&&i<=9&&w>1.63){
          panel(0x788078,a+w*.49,a+w*.51,2.30,6.04,-.24)
          panel(0x788078,a+w*.23,e-w*.20,4.16,4.21,-.244)
        }
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const p=tri.map(i=>P(ring[i][0],alto,ring[i][1])),[a,e,c]=p
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))p.reverse()
    b.face('solid',p,0xa19e93)
  }
}

function aparcabicisRamal94(b,n){
  if(n!==2)return
  const y=.23,x=1118.61,z=-344.78
  b.box('cement',0xa6a396,x,y-.075,z+.46,.91,.16,1.71)
  for(const d of [0,.92]){
    const zz=z+d
    const P=i=>{
      const t=Math.PI*i/10
      return [x+.345*Math.cos(t),y+.48+.35*Math.sin(t),zz]
    }
    for(const s of [-.345,.345])
      b.rod('solid',0x3c4440,[x+s,y,zz],[x+s,y+.48,zz],.027,.027,7)
    for(let i=0;i<10;i++)b.rod('solid',0x3c4440,P(i),P(i+1),.027,.027,7)
  }
}

function huellasOesteTalud94(b,n){
  if(n!==2)return
  const r=[[1114.04,-328.41],[1118.52,-326.69],[1123.18,-326.02],
    [1128.27,-323.99],[1132.83,-322.77],[1137.45,-322.42]]
  for(let i=1;i<r.length;i++){
    const [x,z]=r[i-1],[X,Z]=r[i],l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l
    const m=Math.ceil(l/.56)
    for(let j=0;j<m;j++){
      const p=(s,d)=>[x+u*s+v*d,.161,z+v*s-u*d]
      const s=j*l/m,t=(j+1)*l/m
      const ancho=s=>.022+.28*Math.sin(Math.PI*(i-1+s/l)/(r.length-1))**.86
      const a=ancho(s),e=ancho(t)
      b.face('old',[p(s,-a*.86),p(t,-e),p(t,e*.84),p(s,a)],
        [0x9d8e75,0xa39680,0x978972][(i+j)%3],[s*.62,0,t*.62,0,t*.62,e*1.5,s*.62,a*1.5])
    }
  }
  const x=1130.54,z=-328.04
  b.rod('solid',0xc6c7bc,[x,.13,z],[x,1.31,z],.029,.026,7)
  const p=(s,y,d)=>[x+s*.946+d*.325,y,z-s*.325+d*.946]
  const placa=(tono,a,e,y,h,d)=>b.face('solid',[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],tono)
  placa(0xdadbd3,-.248,.248,1.17,1.41,-.028)
  placa(0x303734,-.227,.227,1.19,1.389,-.031)
  placa(0xe4e5de,-.071,.150,1.274,1.303,-.034)
  b.face('solid',[p(-.063,1.229,-.035),p(-.161,1.289,-.035),p(-.063,1.351,-.035)],0xe4e5de)
}

function bordeVerdeTalud94(b){
  const borde=[[1123.6,-332.31],[1124.5,-332.30],[1133.4,-331.4],
    [1152,-325.6],[1155.2,-324.62]]
  for(let i=1;i<borde.length;i++){
    const [x,z]=borde[i-1],[X,Z]=borde[i]
    const largo=Math.hypot(X-x,Z-z),u=(X-x)/largo,v=(Z-z)/largo,pasos=Math.ceil(largo/.74)
    for(let j=0;j<pasos;j++){
      const a=j*largo/pasos,e=(j+1)*largo/pasos
      const q=(s,w,y)=>[x+s*u-w*v,y,z+s*v+w*u]
      const w=s=>.24+(i===1?2.31*(1-s/largo):i===borde.length-1?2.31*s/largo:0)
      const d=w(a),D=w(e)
      b.face('grass',[q(a,2.59,.310),q(e,2.59,.310),q(e,D,.310),q(a,d,.310)],0x729069,
        [(x+a)*.43,1.57,(x+e)*.43,1.57,(x+e)*.43,D*.61,(x+a)*.43,d*.61])
      b.face('grass',[q(a,2.88,.15),q(e,2.88,.15),q(e,2.59,.310),q(a,2.59,.310)],0x769267,
        [(x+a)*.43,1.73,(x+e)*.43,1.73,(x+e)*.43,1.57,(x+a)*.43,1.57])
    }
  }
  const huella=[[1132.64,-328.96,.317,.048],[1132.81,-328.21,.316,.24],
    [1133.13,-327.79,.290,.29],[1133.51,-327.43,.170,.30],
    [1134.18,-325.93,.162,.30],[1135.14,-323.97,.162,.22],[1136.39,-322.44,.163,.03]]
  for(let i=1;i<huella.length;i++){
    const [x,z,y,w]=huella[i-1],[X,Z,Y,W]=huella[i]
    b.face('old',[[x-w,y,z],[x+w,y,z],[X+W,Y,Z],[X-W,Y,Z]].reverse(),0x9c8f75,[0,0,.62,0,.62,.95,0,.95])
  }
}

function residencialDelRamal(b,predio,n,altura,T){
  const [,pisos,,ring]=predio,paso=3.54,alto=.43+pisos*paso
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.8)),z]
  const vistos=new Set([1,3,4,6,8,10,13,15,17,19])
  const tono=0xc58e76,claro=0xb8aea0
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.09)continue
    const u=(X-x)/l,v=(Z-z)/l
    const q=(s,h,d=0)=>P(x+s*u+d*v,h,z+s*v-d*u)
    const panel=(m,c,a,e,y,h,d=0)=>{
      if(e-a>.025&&h-y>.025)b.face(m,[q(a,y,d),q(a,h,d),q(e,h,d),q(e,y,d)],c)
    }
    const faja=vistos.has(i)&&l>4.15
    if(i===6){
      panel('solid',tono,0,l,-.38,alto)
      for(let piso=1;piso<pisos;piso++)for(const s of [l*.42,l*.58])for(const v of [1.43,1.87]){
        const y=piso*paso+v
        panel('solid',0x9e6955,s-.127,s+.127,y-.025,y+.216,.023)
        panel('solid',0x4b4941,s-.096,s+.096,y,y+.169,.028)
        panel('solid',tono,s-.138,s+.138,y-.049,y-.011,.079)
      }
      continue
    }
    if(!faja){
      if(i===11){
        const a=.57,e=4.73
        panel('solid',tono,0,a,-.38,alto)
        panel('solid',tono,e,l,-.38,alto)
        panel('solid',0x807364,a,e,-.38,paso)
        for(let j=1;j<pisos;j++){
          const y=j*paso,h=y+paso
          panel('solid',0x5b6765,a,e,y+.65,h-.37,-.36)
          panel('solid',tono,a,e,y,y+.62)
          panel('solid',tono,a,e,h-.37,h)
          b.face('solid',[q(a,h-.37,0),q(e,h-.37,0),q(e,h-.37,-.36),q(a,h-.37,-.36)],0x8b7467)
          b.face('solid',[q(a,y+.62,-.36),q(e,y+.62,-.36),q(e,y+.62,.44),q(a,y+.62,.44)],0xb69d87)
          panel('solid',0xb99077,a,e,y+.44,y+.62,.44)
          panel('solid',0x68716b,a+.11,e-.11,y+1.32,y+1.376,.398)
          for(let s=a+.18;s<e-.12;s+=.34)panel('solid',0x5a665f,s,s+.030,y+.62,y+1.329,.398)
          panel('solid',0x9ca29b,(a+e)*.5-.037,(a+e)*.5+.037,y+.64,h-.38,-.31)
          for(let s=e+2.04;s<l-2.1;s+=4.36){
            panel('solid',0x656d66,s,s+2.18,y+.85,h-.51,.021)
            panel('solid',0x838b81,s+1.054,s+1.106,y+.85,h-.51,.042)
          }
        }
        continue
      }
      panel('solid',tono,0,l,-.38,alto)
      if(l>5)for(let y=1.17;y<alto;y+=paso)
        panel('solid',0x666d67,l*.19,l*.84,y,y+1.64,.021)
      continue
    }
    const a=Math.max(.48,l*.14),e=l-Math.max(.49,l*.13)
    const juntas=(a,e,y,h)=>{
      if(n!==2||i!==4)return
      for(let f=0,y0=y+.025;y0<h-.041;f++,y0+=.155){
        panel('solid',0xc0a79a,a,e,y0,y0+.013,.015)
        for(let pos=a+(f%2)*.151;pos<e-.02;pos+=.302)
          panel('solid',0xc0a79a,pos,pos+.012,y0,Math.min(h,y0+.155),.015)
      }
    }
    const baseBaja=.30,tope=3.52
    if(i===4){
      const A=a+.15,E=e-.13,y=.10,h=2.76,d=-.83
      panel('solid',0x777366,a,e,h,tope)
      panel('solid',0x806655,a,A,-.24,h)
      panel('solid',0x806655,E,e,-.24,h)
      panel('solid',0x393c3c,A,E,y,h,d)
      for(let j=0;j<16;j++){
        const yy=.148+j*.155
        panel('solid',j%3===0?0x606260:0x555958,A+.036,E-.034,yy,yy+.121,d+.026)
      }
      b.face('solid',[q(A,y,0),q(A,h,0),q(A,h,d),q(A,y,d)],0x705a4c)
      b.face('solid',[q(E,y,d),q(E,h,d),q(E,h,0),q(E,y,0)],0x705a4c)
      b.face('solid',[q(A,h,0),q(E,h,0),q(E,h,d),q(A,h,d)],0x716a5f)
      const Q=(s,d)=>[q(s,0,d)[0],.216,q(s,0,d)[2]]
      const estaciones=[[-.77,A,E,.224],[.36,A,E,.240],[4.50,A+.031,E-.028,.276],
        [7.92,A-.13,E+.16,.311],[9.25,A-.28,E+.29,.296]]
      const G=(s,d,y)=>{
        const [x,,z]=Q(s,d)
        return [x,y,z]
      }
      for(let k=1;k<estaciones.length;k++){
        const [[a,s,e,y],[d,S,E,Y]]=estaciones.slice(k-1,k+1)
        b.face('solid',[G(s,a,y),G(e,a,y),G(E,d,Y),G(S,d,Y)],0xada99f)
        if(n===2)for(let t=a+.095;t<d-.024;t+=.183){
          const vertice=(t,ancho)=>{
            const f=(t-a)/(d-a)
            return G(ancho?(e+(E-e)*f-.065):(s+(S-s)*f+.065),t,y+(Y-y)*f+.009)
          }
          b.face('solid',[vertice(t,false),vertice(t,true),vertice(t+.021,true),vertice(t+.021,false)],
            (Math.round(t*17)%3===0)?0x99968b:0x9e9b91)
        }
      }
      for(const [x,sentido] of [[A-.26,-1],[E+.26,1]]){
        const lado=x+.24*sentido
        const tapia=[G(x,.23,.292),G(x,3.27,.292),G(x,3.27,.557),G(x,.23,.557)]
        b.face('solid',sentido===1?tapia.reverse():tapia,tono)
        const tapa=[G(x,.23,.581),G(lado,.23,.581),G(lado,3.27,.581),G(x,3.27,.581)]
        b.face('solid',sentido===1?tapa:tapa.reverse(),0xae7968)
        if(n===2){
          for(let d=.34;d<3.27;d+=.20){
            const varilla=[G(x,d,.581),G(x,d+.025,.581),G(x,d+.025,1.35),G(x,d,1.35)]
            b.face('solid',sentido===1?varilla.reverse():varilla,0x858d88)
          }
          const canto=[G(x,.26,1.35),G(x,3.27,1.35),G(x,3.27,1.39),G(x,.26,1.39)]
          b.face('solid',sentido===1?canto.reverse():canto,0x959b94)
        }
      }
    }else panel('solid',0x465450,a,e,baseBaja,tope,-.77)
    panel('solid',tono,0,a,-.36,alto)
    panel('solid',tono,e,l,-.36,alto)
    juntas(0,a,.36,alto)
    juntas(e,l,.36,alto)
    if(i!==4)panel('cement',0xac9f8d,a,e,-.37,baseBaja)
    if(i!==4)panel('solid',0x626960,a,e,2.39,2.45,-.746)
    if(i===4){
      const A=.11,E=a-.12,D=1.39,F=.78
      panel('solid',0x9d6955,A,E,.24,.67,D)
      panel('solid',0xac7760,A,E,.63,.72,D+.045)
      b.face('pavers',[q(A,.72,F),q(E,.72,F),q(E,.72,D),q(A,.72,D)],0xc58e73,[0,0,2.6,0,2.6,.47,0,.47])
      b.face('grass',[q(A+.14,.731,F+.09),q(E-.14,.731,F+.09),q(E-.14,.731,D-.077),q(A+.14,.731,D-.077)],
        0x7e975e,[0,0,2.6,0,2.6,.47,0,.47])
      for(const [x,giro] of [[A,-1],[E,1]]){
        const cara=[q(x,.24,F),q(x,.72,F),q(x,.72,D),q(x,.24,D)]
        b.face('solid',giro===1?cara.reverse():cara,0xa5735d)
      }
      if(n===2)for(let w=A+.11;w<E;w+=.28)
        panel('solid',0xbc8970,w,w+.022,.25,.62,D+.008)
    }
    if(n===2&&(i===1||i===8)){
      for(let s=a+.12;s<e-.09;s+=.192)
        panel('solid',0x48524d,s,s+.024,.25,1.53,.16)
      panel('solid',0x545e55,a,e,1.57,1.618,.18)
    }
    for(let j=1;j<pisos;j++){
      const y=j*paso,h=y+paso
      const balcon=i===4||j%2===0, d=balcon?-.52:-.27
      panel('solid',tono,a,e,y,y+.52)
      panel('solid',j%3===1?0x596766:0x53615f,a,e,y+.52,h-.42,d)
      panel('solid',tono,a,e,h-.42,h)
      juntas(a,e,y,y+.52)
      juntas(a,e,h-.42,h)
      b.face('solid',[q(a,y+.52,0),q(a,y+.52,d),q(a,h-.42,d),q(a,h-.42,0)].reverse(),0x927364)
      b.face('solid',[q(e,y+.52,d),q(e,y+.52,0),q(e,h-.42,0),q(e,h-.42,d)].reverse(),0x94766a)
      b.face('solid',[q(a,h-.42,0),q(e,h-.42,0),q(e,h-.42,d),q(a,h-.42,d)],0x8b7364)
      const M=Math.max(2,Math.round((e-a)/1.31))
      for(let k=1;k<M;k++){
        const s=a+k*(e-a)/M
        panel('solid',0xbcb8af,s-.032,s+.032,y+.53,h-.43,d+.039)
      }
      if(balcon){
        const D=j%4<2?.72:.41,w=(e-a)*.59
        const A=j%4<2?a+.085:e-w-.085,E=A+w
        panel('solid',claro,A,E,y+.32,y+.51,D)
        b.face('solid',[q(A,y+.51,d),q(E,y+.51,d),q(E,y+.51,D),q(A,y+.51,D)],0xafa598)
        panel('solid',i===4?0xb0b3ad:0x5c635e,A,E,y+1.42,y+1.473,D-.028)
        if(i===4){
          for(const h of [.81,1.01,1.21])
            panel('solid',0xabb0aa,A,E,y+h,y+h+.038,D-.030)
        }
        for(let s=A+.071;s<E-.02;s+=i===4?.96:n===2?.229:.456)
          panel('solid',i===4?0x8e9590:0x4e5852,s,s+.031,y+.52,y+1.43,D-.035)
        b.face('solid',[q(A,y+1.421,D-.04),q(A,y+1.421,.024),
          q(A,y+1.469,.024),q(A,y+1.469,D-.04)],0x545e57)
        b.face('solid',[q(E,y+1.421,.024),q(E,y+1.421,D-.04),
          q(E,y+1.469,D-.04),q(E,y+1.469,.024)],0x545e57)
      }
    }
    for(const s of [a,e-.21])
      panel('solid',0xc9937b,s,s+.21,3.41,alto+.04,.106)
    panel('cement',0xb4aa99,0,l,alto-.16,alto+.02,.121)
    if(i===4||i===8){
      const tramo=Math.ceil((e-a)/.48)
      for(let j=0;j<tramo;j++){
        const s=a+j*(e-a)/tramo,T=e-a
        panel('solid',tono,s,s+T*.58/tramo,alto,alto+.61,.061)
      }
      panel('solid',tono,a,e,alto+.59,alto+.74,.062)
      if(i===4&&n===2){
        const centro=(a+e)*.5, radio=Math.min(1.08,(e-a)*.24),y=alto+.89
        panel('solid',0x596365,centro-radio,centro+radio,alto+.72,y,-1.31)
        const p=(a,r,d)=>q(centro+Math.cos(a)*r,y+.72*Math.sin(a)*r/radio,d)
        for(let j=0;j<12;j++){
          const a=Math.PI*(12-j)/12,e=Math.PI*(11-j)/12
          b.face('solid',[p(a,radio,-1.31),p(e,radio,-1.31),q(centro,y,-1.31)],0x596365)
          b.face('cement',[p(a,radio+.13,-1.19),p(e,radio+.13,-1.19),
            p(e,radio,-1.19),p(a,radio,-1.19)],0xa49d91)
        }
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const p=tri.map(i=>P(ring[i][0],alto,ring[i][1])),[a,e,c]=p
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))p.reverse()
    b.face('cement',p,0x8c857b)
  }
}

function materialLadrilloResidencial94(T,mats){
  const nombre='ladrilloResidencial94'
  if(!mats||typeof document==='undefined')return 'solid'
  if(mats[nombre])return nombre
  const lienzo=document.createElement('canvas')
  lienzo.width=256
  lienzo.height=128
  const ctx=lienzo.getContext('2d')
  if(!ctx)return 'solid'
  ctx.fillStyle='#c3a590'
  ctx.fillRect(0,0,256,128)
  ctx.fillStyle='#bb7559'
  ctx.fillRect(-61,3,122,58)
  ctx.fillRect(67,3,122,58)
  ctx.fillRect(195,3,122,58)
  ctx.fillRect(3,67,122,58)
  ctx.fillRect(131,67,122,58)
  const mapa=new T.CanvasTexture(lienzo)
  mapa.wrapS=mapa.wrapT=T.RepeatWrapping
  mapa.colorSpace=T.SRGBColorSpace
  mapa.anisotropy=4
  mats[nombre]=new T.MeshPhongMaterial({map:mapa,vertexColors:true,specular:0x231f19,shininess:10})
  return nombre
}

function ladrilloConEsquina94(b,predio,n,altura,T,mats){
  const [,pisos,,ring]=predio,paso=3.12,alto=.43+pisos*paso
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3)),z]
  const segundo=predio[0]===1296743312
  const ladrillo=0xbb7559,material=materialLadrilloResidencial94(T,mats),vidrio=[0x4d5552,0x56615e,0x4d5b59,0x53625f]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=Math.hypot(X-x,Z-z)
    const u=(X-x)/l,v=(Z-z)/l
    const q=(s,h,d=0)=>P(x+s*u+d*v,h,z+s*v-d*u)
    const frente=i===1||i===2||i===3
    const cara=(c,a,e,y,h,d=0)=>{
      if(e-a<=.023||h-y<=.023)return
      const vertices=[q(a,y,d),q(a,h,d),q(e,h,d),q(e,y,d)]
      if(c===ladrillo)
        b.face(material,vertices,material==='solid'?ladrillo:0xffffff,[a/.49,y/.165,a/.49,h/.165,e/.49,h/.165,e/.49,y/.165])
      else b.face('solid',vertices,c)
    }
    const zocalo=(a,e,alto)=>cara(ladrillo,a,e,-.33,alto)
    const ceja=0xb1a393
    const vacio=(a,e,y,h,d)=>{
      b.face('solid',[q(a,h,0),q(e,h,0),q(e,h,d),q(a,h,d)],0x7b675c)
      b.face('solid',[q(a,y,d),q(e,y,d),q(e,y,0),q(a,y,0)],0x9c8878)
      b.face('solid',[q(a,y,0),q(a,h,0),q(a,h,d),q(a,y,d)],0x79584a)
      b.face('solid',[q(e,y,d),q(e,h,d),q(e,h,0),q(e,y,0)],0x79584a)
    }
    if(i===3&&!segundo){
      const a=l*.58,e=l*.76,y=.26,h=3.02,d=-1.21
      zocalo(0,a,3.24)
      zocalo(e,l,3.24)
      cara(ladrillo,a,e,h,3.31)
      cara(0x3a3f3b,a,e,y,h,d)
      vacio(a,e,y,h,d)
      for(const s of [a-.18,e])
        cara(ladrillo,s,s+.18,.13,h+.13,.24)
      cara(ladrillo,a-.18,e+.18,h,h+.21,.26)
      cara(0x898377,a+.069,a+.15,.33,2.91,d+.09)
      const Q=(s,d,y)=>[q(s,0,d)[0],y,q(s,0,d)[2]]
      const juntas=[[a-.27,e+.27,-1.18,.22],[a-.32,e+.31,2.24,.255],
        [a-.31,e+.32,5.78,.216],[a-.37,e+.38,7.61,.207]]
      for(let j=1;j<juntas.length;j++){
        const [[s,e,d,y],[S,E,D,Y]]=juntas.slice(j-1,j+1)
        b.face('pavers',[Q(s,d,y),Q(e,d,y),Q(E,D,Y),Q(S,D,Y)],j===1?0x89847d:0x97938a,
          [s*.68,d*.68,e*.68,d*.68,E*.68,D*.68,S*.68,D*.68])
        if(n===2)for(let z=d+.19;z<D-.032;z+=.33){
          const cara=(s,z)=>Q(s,z,y+(Y-y)*(z-d)/(D-d)+.009)
          b.face('solid',[cara(s+.012,z),cara(e-.012,z),cara(e-.012,z+.018),cara(s+.012,z+.018)],0x817f77)
        }
      }
    }else{
      if(!frente)cara(ladrillo,0,l,-.33,3.24)
      else{
        cara(ladrillo,0,l,-.33,.92)
        cara(ladrillo,0,l,2.53,3.24)
        let anterior=0
        for(let k=.51;k<l-1.95;k+=3.49){
          const e=k+1.81,d=-.54
          cara(ladrillo,anterior,k,.92,2.53)
          cara(0x43524d,k,e,.92,2.53,d)
          vacio(k,e,.92,2.53,d)
          cara(0x9c9384,k-.089,e+.093,.829,.932,.178)
          cara(0x69736a,(k+e)*.5-.028,(k+e)*.5+.028,.971,2.49,d+.085)
          anterior=e
        }
        cara(ladrillo,anterior,l,.92,2.53)
      }
    }
    const modulos=Math.max(2,Math.round(l/(frente?3.59:3.4))),w=l/modulos
    for(let piso=1;piso<pisos;piso++){
      const y=piso*paso,h=y+paso,H=h-.53,Y=y+.84
      const linea=piso===pisos-1&&frente?.34:0
      cara(ladrillo,0,l,y,Y,linea?-.053:0)
      cara(ladrillo,0,l,H,h)
      let previo=0
      for(let j=0;j<modulos;j++){
        const inicioVidrio=(i===2||i===3)&&j===0
        const finVidrio=(i===1||i===2)&&j===modulos-1
        const esquina=inicioVidrio||finVidrio
        const a=inicioVidrio?0:j*w+(frente?.14:.25)*w
        const e=finVidrio?l:(j+1)*w-(frente?.081:.21)*w
        cara(ladrillo,previo,a,Y,H)
        const d=esquina?0:(frente?-.43:-.11)-linea
        cara(esquina?0x536360:vidrio[(i+piso+j)%4],a,e,Y,H,d)
        if(esquina){
          for(const s of [a+(e-a)*.33,a+(e-a)*.68])
            cara(0x6d7974,s-.031,s+.031,Y+.013,H-.011,.037)
        }else vacio(a,e,Y,H,d)
        for(const s of [a+.038,e-.069,(a+e)*.5])
          cara(segundo&&frente?0xaaa99b:0x87908a,s,s+.035,Y+.02,H-.02,d+.042)
        if(frente&&!esquina&&j%3===1){
          const s=e-(e-a)*.34
          cara(segundo?0xc7c4b7:0xbab9ac,s,e-.069,Y+.063,H-.037,d+.067)
          if(n===2)for(let z=Y+.16;z<H-.029;z+=.106)
            cara(0x938f81,s+.016,e-.09,z,z+.013,d+.075)
        }
        const balcon=(i===1&&j===modulos-1||i===3&&j===modulos-2)&&piso>=2&&piso<=5
        if(balcon){
          cara(ceja,a-.08,e+.08,y+.66,y+.858,.72)
          b.face('solid',[q(a-.08,y+.858,d),q(e+.08,y+.858,d),q(e+.08,y+.858,.72),q(a-.08,y+.858,.72)],0xac9a89)
          cara(0x555a51,a-.058,e+.064,y+1.62,y+1.673,.69)
          for(const z of [1.01,1.23,1.45])cara(0x596259,a-.048,e+.054,y+z,y+z+.026,.692)
          for(let s=a+.03;s<e;s+=.803)cara(0x596259,s,s+.028,y+.854,y+1.64,.696)
          if(n===2&&piso%2===0){
            const [x,,z]=q(a+.32,0,.49)
            b.box('solid',0x806d5b,x,piso*paso+.97+base-altura(x,z),z,.36,.23,.31)
            b.rod('solid',0x737d53,[x,piso*paso+1.06+base-altura(x,z),z],
              [x-.05,piso*paso+1.38+base-altura(x,z),z+.02],.13,.08,7)
          }
        }else if(frente)cara(ceja,Math.max(0,a-.085),Math.min(l,e+.085),Y-.091,Y+.035,.186)
        if(esquina&&finVidrio)cara(0x79847c,e-.042,e,Y+.015,H-.02,.025)
        previo=e
      }
      cara(ladrillo,previo,l,Y,H)
    }
    cara(ceja,0,l,alto-.235,alto-.111,.148)
    cara(ladrillo,0,l,alto-.111,alto+.27,.058)
    if(frente&&i!==2&&l>4)for(const [a,e,h] of [[.72,1.59,1.47],[l-.87,l-.15,.83]]){
      const interior=-.72,exterior=.053,y=alto+.24,tope=alto+h
      cara(ladrillo,a,e,y,tope,exterior)
      const w=(exterior-interior)/.49,v0=y/.165,v1=tope/.165
      const color=material==='solid'?ladrillo:0xffffff
      b.face(material,[q(a,y,interior),q(a,tope,interior),q(a,tope,exterior),q(a,y,exterior)],color,[0,v0,0,v1,w,v1,w,v0])
      b.face(material,[q(e,y,exterior),q(e,tope,exterior),q(e,tope,interior),q(e,y,interior)],color,[0,v0,0,v1,w,v1,w,v0])
      b.face('solid',[q(a,tope,exterior),q(a,tope,interior),q(e,tope,interior),q(e,tope,exterior)],0x8c796d)
      cara(0x9c8d80,a-.022,e+.023,tope-.087,tope,.063)
    }
    if(l>11&&i===(segundo?2:3)){
      const a=l*.20,e=l*.66,d=-1.98,D=-5.17,arriba=alto+2.69
      cara(ladrillo,a,e,alto-.014,arriba,d)
      cara(ladrillo,e-l*.17,e,arriba,arriba+.34,d)
      const c=material==='solid'?ladrillo:0xffffff
      const w=(d-D)/.49,v0=alto/.165,v1=arriba/.165
      b.face(material,[q(a,alto,D),q(a,arriba,D),q(a,arriba,d),q(a,alto,d)],c,[0,v0,0,v1,w,v1,w,v0])
      b.face(material,[q(e,alto,d),q(e,arriba,d),q(e,arriba,D),q(e,alto,D)],c,[0,v0,0,v1,w,v1,w,v0])
      b.face('cement',[q(a,arriba,D),q(e,arriba,D),q(e,arriba,d),q(a,arriba,d)],0x9c9081)
      cara(ceja,a,e,arriba-.03,arriba+.11,d+.09)
      cara(0x4c5552,a+.37,e-.36,alto+.72,alto+2.08,d+.027)
      for(let s=a+.84;s<e-.37;s+=1.52)
        cara(0x777e75,s,s+.065,alto+.73,alto+2.062,d+.052)
    }
    if(frente&&l>4){
      const entradas=i===3&&!segundo?[[.23,l*.58-.43],[l*.76+.42,l-.28]]:[[.19,l-.21]]
      for(const [a,e] of entradas){
        const d=i===3?5.78:4.56
        const G=(s,h,d)=>{const [x,,z]=q(s,0,d);return [x,h,z]}
        b.face(material,[G(a,.182,d),G(a,.587,d),G(e,.587,d),G(e,.182,d)],material==='solid'?ladrillo:0xffffff,
          [a/.49,0,a/.49,2.455,e/.49,2.455,e/.49,0])
        b.face('solid',[G(a,.594,d-.19),G(e,.594,d-.19),G(e,.594,d+.064),G(a,.594,d+.064)],0xb2917b)
        b.rod('solid',0x3f4840,G(a,.663,d+.045),G(e,.663,d+.045),.032,.032,7)
        b.rod('solid',0x303832,G(a,1.81,d+.045),G(e,1.81,d+.045),.027,.027,7)
        b.rod('solid',0x343d35,G(a,1.36,d+.045),G(e,1.36,d+.045),.021,.021,6)
        for(let s=a+.095;s<e-.05;s+=n===2?.177:.354){
          const poste=Math.round((s-a)/.177)%10===0
          const radio=poste?.027:.016
          b.rod('solid',0x3e4740,G(s,.62,d+.036),G(s,poste?1.86:1.819,d+.036),radio,radio,6)
        }
        const alto=s=>1.38+.08*Math.sin(s*1.56+i)+.04*Math.cos(5.2*s)
        const segmentos=Math.ceil((e-a)/(n===2?.57:1.14))
        for(let j=0;j<segmentos;j++){
          const s=a+(e-a)*j/segmentos,t=a+(e-a)*(j+1)/segmentos
          const tono=j%3===0?0x586b46:0x536645
          b.face('solid',[G(s,.43,d-.092),G(s,alto(s),d-.092),G(t,alto(t),d-.092),G(t,.43,d-.092)],tono)
          b.face('solid',[G(s,alto(s),d-.092),G(s,alto(s)-.055,d-.71),G(t,alto(t)-.055,d-.71),G(t,alto(t),d-.092)],0x677a53)
        }
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const p=tri.map(i=>P(ring[i][0],alto,ring[i][1])),[a,e,c]=p
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))p.reverse()
    b.face('cement',p,0x929087)
  }
}

function terrazasBeige94(b,predio,n,altura,T){
  const ring=predio[3]
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  const paso=3.14,pisosBase=predio[1],alto=paso*pisosBase+.43
  const bloque=(anillo,pisos,inicio,escalon)=>{
    const h=inicio+paso*pisos+.43
    for(const tri of T.ShapeUtils.triangulateShape(anillo.map(p=>new T.Vector2(...p)),[])){
      const p=tri.map(i=>P(anillo[i][0],h,anillo[i][1])),[a,e,c]=p
      if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))p.reverse()
      b.face('cement',p,0x9b9485)
    }
    for(let i=0;i<anillo.length;i++){
      const [x,z]=anillo[i],[X,Z]=anillo[(i+1)%anillo.length],l=Math.hypot(X-x,Z-z)
      if(l<.052)continue
      const u=(X-x)/l,v=(Z-z)/l
      const q=(s,y,d=0)=>P(x+s*u+v*d,y,z+s*v-u*d)
      const cara=(c,a,e,y,h,d=0)=>{
        if(e-a>.025&&h-y>.025)b.face('solid',[q(a,y,d),q(a,h,d),q(e,h,d),q(e,y,d)],c)
      }
      const tapa=(c,a,e,y,d,D)=>b.face('solid',[q(a,y,D),q(a,y,d),q(e,y,d),q(e,y,D)],c)
      const libre=Math.min(1.17,l*.21),a=Math.min(.40,l*.095),e=l-a
      const frente=u>.42&&z<-243.5||escalon
      const peto=0xc2b39d,masa=0xb2a38f
      cara(masa,0,l,inicio-(escalon?.004:.39),inicio+.58)
      for(let k=0;k<pisos;k++){
        const y=inicio+k*paso,arr=y+paso-.30,d=frente?-.91:-.16
        cara(masa,0,a,y+.98,arr)
        cara(masa,e,l,y+.98,arr)
        cara(masa,0,l,arr,y+paso+.31)
        cara(0x666d6b,a,e,y+.98,arr,d)
        cara(peto,0,l,y+.34,y+1.22,frente?libre:0)
        if(frente){
          tapa(0xbdb09e,0,l,y+1.22,d,libre)
          cara(0xc9baa4,0,l,y+1.205,y+1.304,libre+.041)
          cara(0xac9e8c,0,l,y+.19,y+.37,libre+.032)
          if(n===2&&l>3.9)for(let j=.91;j<l-.71;j+=1.91)
            cara(0x848d87,j,j+.055,y+1.29,arr-.017,d+.056)
        }
      }
      cara(peto,0,l,h-.21,h+.44,.051)
    }
  }
  bloque(ring,pisosBase,0,false)
  for(const [x,X,z,Z,pisos] of [[1002.9,1013.4,-262.8,-244.0,1],[1025.1,1035.4,-250.0,-235.4,2],[1052.6,1059.4,-251.2,-227.8,1]])
    bloque([[x,z],[X,z],[X,Z],[x,Z]],pisos,alto,true)
}

function jardinesCalle94p12(b,n){
  const Z=x=>-336.2+(x-1027.5)*(.9/56.5)
  const P=(x,d,y)=>[x,y,Z(x)+d]
  const franja=(material,c,a,e,d,D,y)=>b.face(material,[P(a,d,y),P(a,D,y),P(e,D,y),P(e,d,y)],c,
    [a*.56,d*.56,a*.56,D*.56,e*.56,D*.56,e*.56,d*.56])
  for(const [a,e,d,D] of [[977.2,999.2,3.81,6.66],[1000.1,1023.5,3.81,6.66],[979.4,998.8,-5.31,-3.94],[1000.2,1024.2,-5.31,-3.94]]){
    franja('grass',0x839665,a,e,d,D,.324)
    if(D<0)franja('cement',0xa6a198,a,e,D,D+.095,.329)
    if(n===2)for(let i=0;i<22;i++){
      const x=a+.22+(e-a-.45)*i/22,z=d+.22+(D-d-.45)*(.5+.48*Math.sin(i*2.29))
      franja('solid',i%4===0?0x9c895d:0x7b6c42,x,x+.104,z,z+.059,.335)
    }
  }
  franja('paint',0xd0aa46,980.68,988.65,-3.49,-3.399,.215)
  for(const [x,d,g] of [[988.18,-5.43,1],[1018.96,-5.48,1],[999.58,5.58,-1]]){
    const z=Z(x)+d
    b.rod('solid',0x74817f,[x,.23,z],[x-.045,6.93,z],.075,.052,8)
    b.rod('solid',0x828c88,[x-.045,6.93,z],[x+.042,7.033,z+g*.81],.048,.036,7)
    b.box('solid',0x6d7774,x+.042,7.04,z+g*.83,.272,.105,.371,.02)
  }
}

function porteriaPatio94(b,n){
  const x=1037.83,z=-356.75,ancho=3.37
  b.box('brick',0xa47762,x,1.49,z,ancho,2.68,2.16)
  b.box('cement',0x928275,x,2.88,z+.14,ancho+.25,.21,2.55)
  b.box('old',0x494a44,x-.88,1.42,z+1.088,.81,2.33,.045)
  b.box('solid',0x403f3b,x+.52,1.76,z+1.088,1.37,.71,.037)
  b.box('solid',0x696a61,x+.51,1.375,z+1.14,1.49,.082,.16)
  if(n===2){
    b.box('solid',0x636a64,x+.51,1.76,z+1.12,.045,.71,.057)
    for(const [a,y] of [[x-.30,1.56],[x+1.41,1.45]])
      b.box('solid',0xc5beb0,a,y,z+1.12,.167,.093,.031)
  }
  const a=1040.13,e=1047.09,z0=-339.855,z1=-356.01
  const P=(x,z)=>{
    const f=(z0-z)/(z0-z1)
    const y=.037+.253*Math.min(1,Math.max(0,f*1.8))
    return [x,y,z]
  }
  const piso=(c,a,e,s,t,y)=>b.face('solid',[P(a,s),P(e,s),P(e,t),P(a,t)].map(([x,h,z])=>[x,h+y,z]),c)
  const colores=[0xa09e94,0xacaaa0,0x9a9890,0xb4b0a6]
  for(let j=0;j<34;j++){
    const s=z0-j*.47,t=Math.max(z1,s-.458)
    piso(colores[j%4],a,e,s,t,0)
    if(n===2)for(let x=a+.12+(j%2)*.12;x<e-.032;x+=.353)
      piso(0x908e83,x,x+.015,s,t,.006)
  }
  for(const [s,t] of [[z0-.24,z0-6.12],[z0-6.12,z0-13.67]])
    piso(0xbca768,e-.24,e-.167,s,t,.009)
  if(n===2){
    for(const [inicio,fin] of [[1030.39,a-.037],[e+.026,1052.74]]){
      const Q=(x,d)=>[x,.314,-339.82-.002*(x-1027.5)-d]
      const colores=[0xacaba0,0x9c9e94,0xb6ad9f,0xb4afa4]
      for(let k=0;k<4;k++){
        const d=.069+k*.59,D=d+.563
        for(let x=inicio-.35*(k%2),j=0;x<fin-.036;x+=.81,j++){
          const s=Math.max(inicio,x+.015),e=Math.min(fin,x+.781)
          b.face('solid',[Q(s,d),Q(e,d),Q(e,D),Q(s,D)],colores[(j+3*k)%4])
        }
      }
    }
    for(const x of [a-.71,e+.52]){
      b.box('solid',0x9e715d,x,.255,z0-3.56,.42,.307,4.12,.01)
      for(let z=z0-5.38;z<z0-1.64;z+=.31)
        b.rod('solid',0x64764e,[x,.36,z],[x,.69+.15*Math.sin(z*4.2)**2,z],.106,.137,8)
    }
    for(const [x,z] of [[1037.65,-344.66],[1048.65,-343.11]]){
      b.rod('solid',0x7a8177,[x,.189,z],[x+.035,4.70,z],.053,.039,8)
      b.rod('solid',0x7a8177,[x+.035,4.70,z],[x+.035,4.88,z+.73],.042,.040,7)
      b.box('solid',0x8f948b,x+.032,4.87,z+.72,.22,.106,.41,.047)
    }
  }
}

function gradasYSeñal94(b,altura,n){
  const x=1027.41,z=-330.75
  const piso0=altura(x,z)+.285,piso1=altura(x,z+8.00)+.307
  const y=(i,s)=>piso0+(piso1-piso0-.028)*i/6+.028*Math.min(1,Math.max(0,(s-2.37)/3.14))
  const p=(d,h,s)=>[x+d,h-altura(x+d,z+s),z+s]
  const superficie=(m,c,a,e,h,H,i,j)=>b.face(m,[p(a,h,i),p(a,H,j),p(e,H,j),p(e,h,i)],c,
    [a*.69,i*.69,a*.69,j*.69,e*.69,j*.69,e*.69,i*.69])
  const losas=[[0,1.08,0],[1.08,1.51,1],[1.51,1.94,2],[1.94,2.37,3],
    [2.37,5.51,3],[5.51,5.94,4],[5.94,6.37,5],[6.37,6.80,6],[6.80,8,6]]
  for(const [a,e,i] of losas){
    superficie('solid',0x9b7766,-.97,.97,y(i,a),y(i,e),a,e)
    const tonos=[0xa68473,0xac8b79,0xb39786,0xa98a79]
    const filas=Math.ceil((e-a)/.178),w=(e-a)/filas
    for(let j=0;j<filas;j++){
      const s=a+j*w+.006,t=a+(j+1)*w-.011
      for(let d=-.97-.108*(j%2),k=0;d<.97;d+=.248,k++){
        const L=Math.max(-.97,d+.01),E=Math.min(.97,d+.235)
        if(E-L>.019)superficie('solid',tonos[(i+j+k)%4],L,E,y(i,s)+.009,y(i,t)+.009,s,t)
      }
    }
    for(const d of [-1.04,.97])superficie('solid',0x987564,d,d+.07,y(i,a)+.052,y(i,e)+.052,a,e)
    if(e-a<.50){
      b.face('solid',[p(-1.04,y(i-1,a),a),p(-1.04,y(i,a),a),p(1.04,y(i,a),a),p(1.04,y(i-1,a),a)],0x786156)
      superficie('solid',0x876f61,-.97,.97,y(i,a)+.016,y(i,a)+.016,a,a+.065)
    }
  }
  const sx=x+.1+1.24,sz=z+.91
  const giro=.22,cos=Math.cos(giro),sen=Math.sin(giro)
  const Q=(a,h,d)=>[sx+a*cos-d*sen,h,sz+a*sen+d*cos]
  b.rod('solid',0x777a75,Q(0,.20,0),Q(0,2.13,0),.029,.028,7)
  const disco=(radio,i,altura,d)=>Q(Math.cos(i)*radio,altura+Math.sin(i)*radio,d)
  for(let i=0,N=n===2?20:12;i<N;i++){
    const a=Math.PI*2*i/N,e=Math.PI*2*(i+1)/N,h=1.97
    b.face('solid',[Q(0,h,-.032),disco(.274,e,h,-.032),disco(.274,a,h,-.032)],0xb44a42)
    b.face('solid',[Q(0,h,-.040),disco(.218,e,h,-.040),disco(.218,a,h,-.040)],0xe5e2d8)
  }
  for(const [a,e] of [[[-.029,2.023],[.009,1.936]],[[.009,1.936],[.061,1.872]],
    [[.009,1.936],[-.054,1.873]],[[-.022,1.992],[.053,1.958]]])
    b.rod('solid',0x353734,Q(...a,-.036),Q(...e,-.036),.012,.011,6)
  b.rod('solid',0x353734,Q(-.022,2.044,-.036),Q(-.019,2.061,-.036),.022,.019,7)
  b.rod('solid',0xa7463f,Q(-.132,2.086,-.061),Q(.132,1.851,-.061),.016,.016,6)
  b.box('solid',0xdedbce,sx,1.60,sz-.024,.452,.208,.042,giro)
}
function ingresoAlto94(b,n){
  const x=1041.52,z=-315.33
  const P=(s,d,y)=>[x+s,y,z+d]
  const piso=(c,a,e,s,t,y)=>b.face('solid',[P(a,t,y),P(e,t,y),P(e,s,y),P(a,s,y)],c)
  for(let j=0;j<8;j++){
    const s=-3.29+j*.885
    piso(j%2?0xb7b1a7:0xb3aea2,s,s+.873,.13,1.58,.295)
    piso(0x979385,s,s+.012,.19,1.57,.300)
  }
  piso(0xb6a15d,-3.31,3.79,.215,.288,.305)
  for(let j=0;j<7;j++){
    const s=-1.37+j*.444
    piso(0xd3d2c8,s,s+.254,.54,1.74,.308)
  }
  const puesto=[1045.69,-313.84]
  const Q=(s,y,d)=>[puesto[0]+s*.948-d*.318,y,puesto[1]+s*.318+d*.948]
  b.rod('solid',0x858982,Q(0,.22,0),Q(0,2.18,0),.038,.035,8)
  for(let j=0;j<8;j++){
    const a=(j+.5)*Math.PI/4,e=(j+1.5)*Math.PI/4
    const v=(r,t,d)=>Q(r*Math.cos(t),2.062+r*Math.sin(t),d)
    b.face('solid',[Q(0,2.062,-.025),v(.248,e,-.025),v(.248,a,-.025)],0xc2c3ba)
    b.face('solid',[Q(0,2.062,-.033),v(.216,e,-.033),v(.216,a,-.033)],0x969b95)
  }
  const [X,Z]=[1037.38,-313.90]
  b.rod('cement',0x9da096,[X,.21,Z],[X+.011,5.63,Z+.064],.112,.073,9)
  b.rod('solid',0x858c83,[X+.011,5.47,Z+.06],[X+.59,5.76,Z-.42],.032,.028,7)
  b.box('solid',0xa6aba2,X+.58,5.74,Z-.42,.261,.091,.162,.28)
  if(n===2){
    const cable=t=>[X+t*4.26,4.95-.15*Math.sin(t*Math.PI),Z+t*.83]
    for(let j=0;j<8;j++)b.rod('solid',0x5c5f54,cable(j/8),cable((j+1)/8),.015,.015,6)
    for(const [x,z] of [[1046.28,-313.68],[1038.46,-312.74]]){
      b.rod('solid',0x888d82,[x,.20,z],[x,1.91,z],.022,.021,7)
      b.box('solid',0xc3c6ba,x,1.72,z,.204,.358,.028,.26)
    }
  }
}
function pieVerdeRamal94(b){
  const x=1053.43,z=-336.30,u=.99999,v=-.00299
  const P=(s,d,y)=>[x+s*u-d*v,y,z+s*v+d*u]
  for(let s=0;s<35.9;s+=1.28){
    const e=Math.min(36.02,s+1.28)
    const d=3.858+.021*Math.sin(s*.84),D=3.858+.021*Math.sin(e*.84)
    const p=(d,t)=>P(d,t,.315)
    b.face('grass',[p(s,6.41),p(e,6.41),p(e,D),p(s,d)],
      [0x829069,0x85916b,0x7e8b65][Math.round(s/.98)%3],
      [s*.54,1.34,e*.54,1.34,e*.54,0,s*.54,0])
  }
}

function escalinataRamal94(b,altura,n){
  // El descanso mantiene la pendiente longitudinal del talud entre tramos.
  const origen=[1103.4,-331.47],fin=[1105.16,-322.43]
  const dx=fin[0]-origen[0],dz=fin[1]-origen[1],l=Math.hypot(dx,dz),u=dx/l,v=dz/l
  const punto=(s,d)=>{
    const [x,z]=origen
    return [x+s*u+d*v,z+s*v-d*u]
  }
  const real=s=>altura(...punto(s,0))
  const P=(s,d,y)=>{
    const [x,z]=punto(s,d)
    return [x,y-altura(x,z),z]
  }
  const ancho=1.21
  const tramos=[[0,1.47,0],[1.47,2.95,4],[2.95,5.60,0],[5.60,7.08,4],[7.08,l+.03,0]]
  const plataforma=(m,c,a,e,d,D,ya,ye)=>b.face(m,[P(a,d,ya),P(e,d,ye),P(e,D,ye),P(a,D,ya)],c,
    [a*.72,d*.72,e*.72,d*.72,e*.72,D*.72,a*.72,D*.72])
  const adoquin=(a,e,ya,ye)=>{
    plataforma('solid',0x90796b,a,e,-ancho,ancho,ya,ye)
    const colores=[0xb08b78,0xb89582,0xa9826f,0xb28c79,0xb09080,0xaa8674]
    const filas=Math.ceil((e-a)/.198),largo=(e-a)/filas
    for(let j=0;j<filas;j++){
      const s=a+j*largo+.008,t=a+(j+1)*largo-.009
      const Y=s=>ya+(ye-ya)*(s-a)/(e-a)+.010
      for(let d=-ancho-.143*(j%2),k=0;d<ancho;d+=.286,k++){
        const inicio=Math.max(-ancho,d+.008),fin=Math.min(ancho,d+.275)
        if(fin-inicio>.026)
          plataforma('solid',colores[(3*j+5*k+Math.round(a*7))%6],s,t,inicio,fin,Y(s),Y(t))
      }
    }
  }
  for(const [inicio,fin,pasos] of tramos){
    const rasante=s=>real(s)+.32+.19*Math.max(0,1-Math.abs(s-2.95)/1.48)-.18*Math.max(0,1-Math.abs(s-5.60)/1.48)
    const a=rasante(inicio),e=rasante(fin)
    if(!pasos)adoquin(inicio,fin,a,e)
    else for(let i=0;i<pasos;i++){
      const s=inicio+i*(fin-inicio)/pasos
      const t=s+(fin-inicio)/pasos,y=a+(i+1)*(e-a)/pasos,previa=y-(e-a)/pasos
      adoquin(s,t,y,y)
      b.face('solid',[P(s,-ancho,previa),P(s,-ancho,y),P(s,ancho,y),P(s,ancho,previa)],0x76685d)
      plataforma('solid',0x8b796d,s,s+.068,-ancho,ancho,y+.016,y+.016)
    }
    for(const d of [-ancho-.128,ancho]){
      plataforma('solid',0xa47965,inicio,fin,d,d+.128,a+.073,e+.073)
      const exterior=d<0?d:d+.128
      const labio=[P(inicio,exterior,a-.075),P(inicio,exterior,a+.073),
        P(fin,exterior,e+.073),P(fin,exterior,e-.075)]
      b.face('solid',d<0?labio.reverse():labio,0x8c6858)
    }
  }
  if(n===2){
    const [x,z]=punto(l-.61,-ancho-.38)
    b.box('solid',0x454840,x,.51,z,.40,.72,.35,Math.atan2(-u,v))
    b.box('solid',0x55574e,x,.904,z,.44,.088,.39,Math.atan2(-u,v))
    const [X,Z]=punto(3.06,ancho+.46)
    b.box('cement',0x9e988b,X,.18,Z,.37,.15,.34)
  }
}

function sendaDelTalud94(b){
  const recorrido=[[1152.3,-321.84],[1155.38,-320.65],[1158.63,-318.96],
    [1162.07,-318.16],[1165.82,-316.47],[1169.09,-314.97],[1172.19,-314.47]]
  for(let i=0;i<recorrido.length-1;i++){
    const a=recorrido[i],e=recorrido[i+1],dx=e[0]-a[0],dz=e[1]-a[1],l=Math.hypot(dx,dz)
    const u=dx/l,v=dz/l, ancho=[.027,.24,.34,.35,.37,.28,.016]
    const pasos=Math.ceil(l/.72)
    for(let j=0;j<pasos;j++){
      const x=l*j/pasos,X=l*(j+1)/pasos
      const p=(s,d)=>[a[0]+u*s+v*d,.162,a[1]+v*s-u*d]
      const xs=ancho[i]+(ancho[i+1]-ancho[i])*j/pasos
      const xs1=ancho[i]+(ancho[i+1]-ancho[i])*(j+1)/pasos
      const irregular=(s,d,k)=>d*(.76+.21*Math.sin(s*.93+k*1.7)**2)
      const d=irregular(i+x,-xs,0),D=irregular(i+X,-xs1,0)
      const w=irregular(i+x,xs,2),W=irregular(i+X,xs1,2)
      b.face('old',[p(x,d),p(X,D),p(X,W),p(x,w)],
        [0xa0927b,0xa2957d,0x9a8d76][(i+j)%3],[x*.7,0,X*.7,0,X*.7,xs1*1.4,x*.7,xs*1.4])
    }
  }
}

function pedestalJardin(b) {
  const x=1204,z=-288.5
  b.box('cement',0x9f998a,x,.18,z,1.22,.28,1.12,-.48)
  b.box('solid',0x343430,x,.91,z,.73,1.24,.67,-.48)
  b.box('solid',0x454740,x,1.53,z,.84,.14,.75,-.48)
  b.rod('solid',0x45483c,[x,1.59,z],[x,1.87,z],.22,.18,8)
  b.rod('solid',0x42473b,[x,1.84,z],[x+.015,2.12,z],.123,.083,8)
  b.face('pavers',[[1204.3,.184,-289.15],[1204.36,.184,-287.89],[1206.43,.184,-288.00],[1206.37,.184,-289.24]],
    0xe1c2ad,[0,0,.88,0,.88,1.44,0,1.44])
  // Sendero ya dibujado en la red peatonal; se reviste el tramo interno del jardín.
  for(let z=-290.7;z<-282.0;z+=1.2){
    const e=Math.min(-282.0,z+1.2), y=.198
    b.face('pavers',[[1206.27,y,z],[1206.27,y,e],[1207.93,y,e],[1207.93,y,z]],
      0xdcc1aa,[0,z*.62,0,e*.62,1.04,e*.62,1.04,z*.62])
  }
}

function remateYAcceso94(b,predio,n,altura){
  const cotas=predio[3].map(p=>altura(...p))
  const base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const ladrillo=0xa25e48
  const volumen=(x,z,y,w,h,d)=>b.box('brick',ladrillo,x,y+base-altura(x,z),z,w,h,d)
  const techo=.43+predio[1]*3.14
  volumen(972.4,-353.1,techo+.53,6.6,1.53,3.4)
  volumen(975.1,-353.4,techo+1.79,.74,1.36,.73)
  if(n===2){
    for(const x of [970.3,972.4,974.4]){
      const z=-351.12,y=techo-.13+base-altura(x,z)
      b.box('solid',0x796b5c,x,y+.09,z,.61,.26,.34)
      b.rod('solid',0x586b47,[x,y+.19,z],[x+.026,y+.54,z],.14,.22,7)
    }
  }
  const z=-346.76
  for(const [a,e] of [[963,967.6],[972.4,978.8]]){
    b.box('brick',ladrillo,(a+e)*.5,.368,z,e-a,.43,.25)
    b.rod('solid',0x3b443a,[a,.60,z],[e,.60,z],.026,.026,6)
    b.rod('solid',0x3b443a,[a,1.31,z],[e,1.31,z],.025,.025,6)
    for(let x=a+.13;x<e-.08;x+=n===2?.24:.48)
      b.rod('solid',0x39443a,[x,.57,z],[x,1.32,z],.016,.016,6)
  }
  b.box('solid',0x777a71,972.43,1.03,z+.02,.17,.12,.04)
}

function ladrilloDeLaNovena94(b,predio,n,altura,T){
  const [id,pisos,,ring]=predio,esquina=id===1841702051
  const torre=id===1620581963,torreSur=id===760837798
  const balconesDecima=id===1308253652
  const residencia=balconesDecima||torreSur||id===793979493||id===2004482573||id===1829295371
  const arcilla=residencia?'clay':'brick'
  const tono=residencia?0xc18b71:esquina?0xa6745e:torre?0xd1a081:0xb37a63,paso=3.54,alto=.43+pisos*paso
  const cotas=ring.map(v=>altura(...v)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const contorno=ring.map(v=>new T.Vector2(...v))
  const signo=Math.sign(T.ShapeUtils.area(contorno))
  const nivel=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.3)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.04)continue
    const u=(X-x)/l,v=(Z-z)/l
    const p=(a,y,d=0)=>nivel(x+a*u+d*v*signo,y,z+a*v-d*u*signo)
    const cara=(m,c,v,uv)=>b.face(m,signo===1?v:v.reverse(),c,uv)
    const paño=(m,c,a,e,y,h,d=0)=>{
      if(e-a<.03||h-y<.03)return
      const uv=signo===1?[a*.56,y*.56,a*.56,h*.56,e*.56,h*.56,e*.56,y*.56]:
        [e*.56,y*.56,e*.56,h*.56,a*.56,h*.56,a*.56,y*.56]
      cara(m,c,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],uv)
    }
    if(l<2){paño(arcilla,tono,0,l,-.37,alto+.29);continue}
    const frente=torreSur?i===0||i===1:residencia?z<-298&&Z<-298:torre?[7,9,11,13].includes(i):esquina?[15,20,21,22,23,24,25,26].includes(i):i===1||i===2||i===3
    const M=Math.max(torre&&frente&&l>6?2:1,Math.round(l/(frente&&n===2?4.85:6.2))),w=l/M
    if(frente){
      paño(arcilla,tono,0,l,-.37,.74)
      paño(arcilla,tono,0,l,2.82,3.67)
      for(let j=0;j<M;j++){
        const s=j*w,t=s+w,a=s+.16*w,e=t-.16*w
        if(torre&&i===7&&j===M-1){
          paño('solid',0x353b37,a,e,.18,2.88,.019)
          paño('solid',0xdddbcc,a-.057,a+.06,.18,2.92,.047)
          paño('solid',0xdddbcc,e-.06,e+.055,.18,2.92,.047)
          paño('solid',0xdddbcc,a-.055,e+.055,2.84,2.98,.047)
          continue
        }
        paño(arcilla,tono,s,a,.74,2.82)
        paño(arcilla,tono,e,t,.74,2.82)
        paño('glass',0x4a5857,a,e,.74,2.82,-.23)
        if(n===2)paño('solid',0x78837b,(a+e)*.5-.03,(a+e)*.5+.03,.74,2.82,-.19)
      }
    }else paño(arcilla,tono,0,l,-.37,3.67)
    for(let k=1;k<pisos;k++){
      const y=.13+k*paso,h=y+paso,Y=y+(torreSur?.87:.59),H=h-(torreSur?.61:.42)
      paño(torre||residencia&&!torreSur?'cement':arcilla,balconesDecima?0xd8d8d0:torre||residencia&&!torreSur?0xb8b3a9:tono,0,l,y,Y)
      paño(arcilla,tono,0,l,H,h)
      if(frente&&(torreSur||!esquina&&!residencia)){
        const borde=Math.min(.54,l*.15),d=-.16
        if(torreSur){
          const vuelos=i===0?[[l*.10,l*.44,.49],[l*.54,l*.90,.26]]:[[l*.18,l*.82,.31]]
          for(const [A,E,D] of vuelos){
            const retranqueo=k>=pisos-2?.13:0
            const a=A+retranqueo*l*.35,e=E-retranqueo*l*.35,g=D*(k>=pisos-2?.61:1)
            paño(arcilla,tono,a,e,y-.18,Y+.16,g)
            cara(arcilla,tono,[p(a,y-.18,0),p(a,Y+.16,0),p(a,Y+.16,g),p(a,y-.18,g)])
            cara(arcilla,tono,[p(e,y-.18,g),p(e,Y+.16,g),p(e,Y+.16,0),p(e,y-.18,0)])
            cara(arcilla,tono,[p(a,Y+.16,g),p(a,Y+.16,0),p(e,Y+.16,0),p(e,Y+.16,g)])
          }
          for(const [A,E,D] of vuelos){
            const yBaranda=Y+.16,d=D*(k>=pisos-2?.61:1)+.028
            const margen=k>=pisos-2?.0455*l:0
            const a=A+margen,e=E-margen
            paño('solid',0x655f57,a,e,yBaranda+.42,yBaranda+.46,d)
            for(let j=a+.08;j<e;j+=n===2?.29:.57)
              paño('solid',0x655f57,j,j+.026,yBaranda,yBaranda+.45,d)
          }
          const modulos=Math.max(2,Math.round(l/2.77)),ancho=l/modulos
          for(let j=0;j<modulos;j++){
            const a=j*ancho,e=(j+1)*ancho
            paño(arcilla,tono,a,a+ancho*.21,Y,H)
            paño('glass',0x596668,a+ancho*.21,e-.11,Y+.08,H-.12,d)
            paño('solid',0x726d64,e-.15,e-.11,Y+.061,H-.10,d+.032)
            paño(arcilla,tono,e-.11,e,Y,H)
          }
          continue
        }
        paño(arcilla,tono,0,borde,Y,H)
        paño(arcilla,tono,l-borde,l,Y,H)
        paño('glass',0x62737a,borde,l-borde,Y,H,d)
        for(let x=borde+.78;x<l-borde-.24;x+=n===2?1.27:2.54)
          paño('solid',torreSur?0xd0cbbd:0x7a807d,x-.031,x+.031,Y,H,d+.035)
        continue
      }
      for(let j=0;j<M;j++){
        const s=j*w,t=s+w,a=s+.14*w,e=t-.13*w,d=frente&&n===2?-.26:.015
        paño(arcilla,tono,s,a,Y,H)
        paño(arcilla,tono,e,t,Y,H)
        paño(frente?'glass':'solid',0x526560,a,e,Y,H,d)
        if(n===2&&frente){
          cara(arcilla,tono,[p(a,Y,0),p(a,H,0),p(a,H,d),p(a,Y,d)])
          cara(arcilla,tono,[p(e,Y,d),p(e,H,d),p(e,H,0),p(e,Y,0)])
          cara('cement',0x92928a,[p(a,H,0),p(e,H,0),p(e,H,d),p(a,H,d)])
          const x=(a+e)*.5
          paño('solid',0x838a80,x-.024,x+.027,Y,H,d+.029)
        }
        if(frente&&(esquina||residencia&&!balconesDecima)&&j%2===0){
          const A=a-.10,E=e+.08,d=residencia?.19:.62
          paño('cement',0xb9b5aa,A,E,Y-.17,Y+.015,d)
          cara('cement',0xb2aea3,[p(A,Y,.02),p(A,Y,d),p(E,Y,d),p(E,Y,.02)])
          b.rod('solid',0x49534b,p(A,Y+.79,d-.02),p(E,Y+.79,d-.02),.025,.027,7)
          if(n===2)for(let x=A+.12;x<E;x+=.28)
            b.rod('solid',0x576155,p(x,Y,d-.02),p(x,Y+.79,d-.02),.015,.016,6)
          paño(arcilla,tono,A+.07,A+.64,Y+.02,Y+.24,d-.09)
          if(n===2)for(let s=A+.14;s<A+.62;s+=.14)
            b.rod('solid',0x607552,p(s,Y+.23,d-.10),p(s+.03,Y-.15,d+.03),.074,.065,6)
        }
      }
    }
    paño(arcilla,tono,0,l,alto-.14,alto+.29,.045)
    if(balconesDecima&&frente&&l>8){
      const a=.35,e=l-.41,d=.52
      for(let k=1;k<pisos;k++){
        const y=k*paso+.67
        paño('cement',0xd8d8d0,a,e,y-.21,y+.42,d)
        cara('cement',0xd8d8d0,[p(a,y+.42,d),p(a,y+.42,.012),p(e,y+.42,.012),p(e,y+.42,d)])
        paño('glass',0x7c8e8b,a,e,y+.43,y+.76,d+.016)
        paño('solid',0x656c62,a,e,y+.74,y+.79,d+.026)
      }
    }
    if(residencia&&frente&&l>5){
      paño(arcilla,tono,.19,l-.19,.16,.45,.92)
      for(const y of [.51,1.25])paño('solid',0x515a52,.24,l-.24,y,y+.039,.95)
      for(let q=.31;q<l-.24;q+=n===2?.27:.59)
        paño('solid',0x515a52,q,q+.023,.49,1.26,.953)
      if(id===1829295371&&n===2){
        paño('solid',0x5e625c,.23,l-.23,alto+.96,alto+1.005,.09)
        for(let q=.33;q<l-.29;q+=.49)
          paño('solid',0x555b52,q,q+.027,alto+.29,alto+.98,.086)
      }
    }
    if(frente&&(esquina||torre)&&l>6){
      paño(arcilla,tono,.28,l-.28,.13,.54,.88)
      b.rod('solid',0x415247,p(.28,1.46,.88),p(l-.28,1.46,.88),.027,.027,7)
      if(torre){
        for(let x=.39;x<l-.34;x+=n===2?.21:.42)
          b.rod('solid',0x484f49,p(x,.54,.88),p(x,1.45,.88),.015,.015,6)
      }else for(let y=.66;y<1.45;y+=n===2?.115:.22)
        paño('solid',0x707b76,.28,l-.28,y,y+.048,.90)
      for(let x=.39;x<l-.34;x+=3.05)
        b.rod('solid',0x5a645f,p(x,.54,.88),p(x,1.45,.88),.028,.028,6)
    }
  }
  if(torre||id===2004482573){
    const [x,z]=torre?[864.0,-359.6]:[885.0,-298.8]
    const y=alto+base-altura(x,z)
    b.box(arcilla,tono,x,y+(torre?.88:1.02),z,torre?4.15:1.35,torre?1.76:2.04,torre?3.36:1.35)
    b.box(arcilla,tono,x+.15,y+(torre?2.02:2.12),z-.22,torre?2.90:1.47,torre?.56:.19,torre?2.48:1.47)
  }
  for(const tri of T.ShapeUtils.triangulateShape(contorno,[])){
    const v=tri.map(i=>nivel(ring[i][0],alto,ring[i][1])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x929186)
  }
}

function torreCurvaNovena94(b,[,pisos,,huella],n,altura,T){
  const paso=3.39,ladrillo=0xd9af98,concreto=0xc6c3b7
  const cotas=huella.map(v=>altura(...v)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const Q=(x,z,y)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.8)),z]
  const cx=huella.reduce((s,p)=>s+p[0],0)/huella.length,cz=huella.reduce((s,p)=>s+p[1],0)/huella.length
  for(const [inicio,fin,escala] of [[0,pisos-3,1],[pisos-3,pisos-1,.92],[pisos-1,pisos,.82]]){
    const h=.33+fin*paso,ring=huella.map(([x,z])=>[cx+(x-cx)*escala,cz+(z-cz)*escala])
    const contorno=ring.map(v=>new T.Vector2(...v)),signo=Math.sign(T.ShapeUtils.area(contorno))
    for(let i=0;i<ring.length;i++){
      const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=Math.hypot(X-x,Z-z)
      if(l<.07)continue
      const u=(X-x)/l,v=(Z-z)/l
      const P=(a,y,d=0)=>Q(x+u*a+signo*v*d,z+v*a-signo*u*d,y)
      const cara=(m,c,v,uv)=>{
        if(signo<0){
          v.reverse()
          if(uv)uv=[uv[6],uv[7],uv[4],uv[5],uv[2],uv[3],uv[0],uv[1]]
        }
        b.face(m,v,c,uv)
      }
      const plano=(m,c,a,e,y,Y,d=0)=>cara(m,c,[P(a,y,d),P(a,Y,d),P(e,Y,d),P(e,y,d)],
        [a*.55,y*.55,a*.55,Y*.55,e*.55,Y*.55,e*.55,y*.55])
      const calle=i===4||i===3,lobby=inicio===0&&i===4&&l>5
      if(lobby){
        const a=l*.21,e=l*.78
        plano('brick',ladrillo,0,a,-.34,3.29)
        plano('brick',ladrillo,e,l,-.34,3.29)
        plano('brick',ladrillo,0,l,3.29,h)
        plano('glass',0x42504b,a,e,.23,3.18,-.54)
        plano('cement',concreto,a,e,3.08,3.28,.21)
        for(let x=a+.17;x<e-.11;x+=n===2?1.28:2.56)
          plano('solid',0x5c665e,x-.027,x+.027,.25,3.11,-.50)
      }else plano('brick',ladrillo,0,l,inicio?inicio*paso+.33:-.34,h)
      const M=Math.max(1,Math.round(l/(calle?4.26:5.05))),w=l/M
      for(let k=lobby?1:inicio;k<fin;k++){
        const y=.58+k*paso
        plano('cement',concreto,.03,l-.03,y-.26,y-.067,.035)
        if((calle||i===5)&&k){
          plano('brick',ladrillo,.08,l-.08,y-.23,y-.045,.27)
          cara('cement',concreto,[P(.08,y-.045,.27),P(.08,y-.045,.031),P(l-.08,y-.045,.031),P(l-.08,y-.045,.27)])
        }
        for(let j=0;j<M;j++){
          const a=w*(j+.11),e=w*(j+.89)
          plano('glass',0x61726c,a,e,y+.04,y+1.86,.04)
          if(n===2&&calle)
            plano('solid',0x777f75,(a+e)*.5-.026,(a+e)*.5+.026,y+.04,y+1.85,.056)
          if(!calle||!k||(j+i)%3===0)continue
          const N=n===2?6:3
          const B=t=>[a+(e-a)*t,.17+.58*Math.sin(t*Math.PI)]
          for(let q=0;q<N;q++){
            const [x,d]=B(q/N),[X,g]=B((q+1)/N)
            cara('brick',ladrillo,[P(x,y-.16,d),P(x,y+.23,d),P(X,y+.23,g),P(X,y-.16,g)])
            cara('glass',0x718583,[P(x,y+.245,d+.018),P(x,y+.73,d+.018),P(X,y+.73,g+.018),P(X,y+.245,g+.018)])
            cara('solid',0x505c55,[P(x,y+.729,d+.024),P(x,y+.775,d+.024),P(X,y+.775,g+.024),P(X,y+.729,g+.024)])
            cara('cement',concreto,[P(x,y-.22,d),P(x,y-.22,0),P(X,y-.22,0),P(X,y-.22,g)])
          }
        }
      }
    }
    for(const tri of T.ShapeUtils.triangulateShape(contorno,[])){
      const p=tri.map(i=>Q(...ring[i],h)),[a,e,c]=p
      if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))p.reverse()
      b.face('cement',p,0xa6a095)
    }
  }
}

function piedraNovena94(b,[id,pisosCatastro,,ring],n,altura,T){
  const blanca=id===1109981214,pisos=blanca?10:pisosCatastro
  const paso=3.14,techo=.43+pisos*paso
  const cotas=ring.map(p=>altura(...p))
  const base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const forma=ring.map(p=>new T.Vector2(...p))
  const signo=Math.sign(T.ShapeUtils.area(forma))
  const piedra=blanca?0xeeeee6:0xc3b69e
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+signo+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.06)continue
    const u=(X-x)/l,v=(Z-z)/l
    const p=(s,y,d=0)=>{
      const a=x+s*u+d*v,c=z+s*v-d*u
      return [a,y+(base-altura(a,c))*Math.min(1,Math.max(0,y/3)),c]
    }
    const cara=(m,c,a,e,y,h,d=0)=>{
      if(e-a>.03&&h-y>.03)b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    }
    const frente=Math.abs(v)<.16&&u<-.8&&z>-351
    const M=Math.max(1,Math.round(l/3.5)),w=l/M
    cara(blanca?'solid':'cement',piedra,0,l,-.4,techo)
    for(let k=0;k<pisos;k++){
      const y=.57+k*paso
      cara('cement',blanca?0xcac8bf:0x9f9686,0,l,y-.20,y-.16,.032)
      if(blanca&&frente&&k>0){
        const d=n===2?.69:.42
        cara('cement',piedra,.08,l-.08,y-.16,y+.052,d)
        b.face('cement',[p(.08,y+.052,0),p(.08,y+.052,d),p(l-.08,y+.052,d),p(l-.08,y+.052,0)],0xd2d0c6)
        const baranda=0x3f4846
        cara('solid',baranda,.08,l-.08,y+.08,y+.116,d+.01)
        cara('solid',baranda,.08,l-.08,y+.78,y+.83,d+.013)
        for(let x=.18;x<l-.15;x+=n===2?.27:.55)
          cara('solid',baranda,x-.012,x+.012,y+.11,y+.79,d+.013)
      }
      for(let j=0;j<M;j++){
        const a=(j+.20)*w,e=(j+.79)*w
        const puerta=!blanca&&frente&&k===0&&j===Math.floor(M/2)
        const Y=puerta?.14:y,H=y+(k===0?2.0:1.69)
        cara(blanca?'solid':'cement',blanca?0x414a46:0xaaa08d,a-.081,e+.081,Y-.09,H+.09,.037)
        cara(blanca?'glass':'solid',puerta?0x622f32:0x4a534e,a,e,Y,H,.061)
        if(!blanca&&n===2&&frente){
          cara('cement',0xaea28f,j*w+.075,j*w+.099,y-.15,y+paso-.26,.043)
          if(!puerta&&k===0)cara('solid',0xaaa38f,a+.10,e-.10,Y+.29,H-.14,.078)
        }
        if(n===2&&!puerta)cara('solid',0x778073,(a+e)*.5-.025,(a+e)*.5+.025,Y,H,.077)
        if(puerta){
          const centro=(a+e)*.5,r=(e-a)*.5
          for(let j=0;j<10;j++){
            const punto=a=>p(centro+r*Math.cos(a),H+r*.62*Math.sin(a),.064)
            b.face('solid',[p(centro,H,.064),punto(Math.PI*(j+1)/10),punto(Math.PI*j/10)],0x622f32)
          }
        }
      }
    }
    if(frente&&blanca&&l>6){
      const a=l*.14,e=l*.87
      if(n===2)for(let r=0;r<4;r++){
        const y=.22+r*.22
        cara('solid',0xd8d7cc,.17,l-.16,y,y+.031,.12)
        for(let q=.19+(r%2)*.12;q<l-.17;q+=.30)
          cara('solid',0xcac9bf,q,q+.041,y,y+.223,.13)
      }
      cara('solid',0x414a48,a,e,.47,.51,1.34)
      cara('solid',0x414a48,a,e,1.47,1.53,1.34)
      for(let x=a+.07;x<e;x+=n===2?.24:.48)
        cara('solid',0x424b48,x-.018,x+.018,.47,1.48,1.34)
      const x=l*.44,X=l*.56
      cara('solid',0x444c49,x-.05,x+.05,.14,2.08,1.36)
      cara('solid',0x444c49,X-.05,X+.05,.14,2.08,1.36)
    }
    cara('cement',blanca?0xd8d8cb:0xa99d86,0,l,techo-.13,techo+.28,.032)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>[ring[i][0],techo+base-altura(...ring[i]),ring[i][1]]),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0xa7a093)
  }
}

function localDeLaNovena94(b,predio,n,altura,T){
  const ring=predio[3],cotas=ring.map(v=>altura(...v)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const h=9.27,claro=0xf3f2eb,verde=0x9db144
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.2)),z]
  const sentido=Math.sign(T.ShapeUtils.area(ring.map(v=>new T.Vector2(...v))))
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=Math.hypot(X-x,Z-z)
    const u=(X-x)/l,v=(Z-z)/l
    const p=(a,y,d=0)=>P(x+a*u+d*v*sentido,y,z+a*v-d*u*sentido)
    const panel=(m,c,a,e,y,h,d=0)=>{
      const v=[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)]
      b.face(m,sentido===1?v:v.reverse(),c)
    }
    if(i===0){
      const a=l*.17,e=l*.51
      panel('solid',claro,0,a,-.34,3.22)
      panel('solid',claro,e,l,-.34,3.22)
      panel('solid',claro,a,e,2.64,3.22)
      panel('solid',0x59625a,a,e,.21,2.64,-.63)
      if(n===2)for(let y=.31;y<2.62;y+=.178)panel('solid',0x6c746a,a+.04,e-.04,y,y+.023,-.608)
      panel('solid',0xe9e8df,e+.87,l-.73,2.21,2.70,.021)
      const trazos=[
        [[[0,1],[.34,0],[.68,1]]],
        [[[.65,1],[0,1],[0,0],[.65,0]],[[0,.51],[.53,.51]]],
        [[[0,0],[0,1],[.68,0],[.68,1]]],
        [[[0,0],[0,1],[.33,1],[.68,.73],[.68,.27],[.33,0],[0,0]]],
        [[[.65,1],[0,1],[0,0],[.65,0]],[[0,.51],[.53,.51]]]
      ]
      const centro=(e+.87+l-.73)*.5
      for(let j=0;j<trazos.length;j++)for(const trazo of trazos[j])for(let k=1;k<trazo.length;k++){
        const [x,y]=trazo[k-1],[X,Y]=trazo[k],a=centro+(2-j)*.213+.08
        b.rod('solid',0x383c3c,p(a-x*.22,2.33+y*.24,.029),p(a-X*.22,2.33+Y*.24,.029),.011,.011,6)
      }
    }else panel('solid',claro,0,l,-.31,3.22)
    panel('solid',claro,0,l,3.22,h)
    panel('solid',verde,0,l,3.24,3.69,.032)
    panel('solid',claro,0,l,h-.13,h+.12,.07)
    for(const y of [4.08,6.76]){
      const M=Math.max(2,Math.round(l/4.85)),w=l/M
      for(let j=0;j<M;j++){
        const a=j*w+w*.18,e=(j+1)*w-w*.20
        panel('solid',0x4e5d58,a,e,y,y+1.22,.017)
        if(n===2)panel('solid',0x9da195,(a+e)*.5-.026,(a+e)*.5+.026,y,y+1.22,.032)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(v=>new T.Vector2(...v)),[])){
    const v=tri.map(i=>P(ring[i][0],h,ring[i][1])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0xa6a69b)
  }
}

function torreónDeLaNovena94(b,predio,altura){
  const [,pisos,,ring]=predio
  const cotas=ring.map(v=>altura(...v)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const y=.43+pisos*3.54
  for(const [x,z,w,h,d] of [[909.8,-362.6,5.4,2.1,3.16],[912.0,-374.1,1.12,1.5,.98]])
    b.box('brick',0xa6745e,x,y+h*.47+base-altura(x,z),z,w,h,d)
}

function montantesDeLaNovena94(b,predio,n,altura){
  const [,pisos,,ring]=predio, paso=3.54
  const cotas=ring.map(v=>altura(...v)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const z=-305.10,extremo=926.28
  for(let k=1;k<pisos;k++){
    const y=.80+k*paso+base-altura(extremo,z)
    for(const x of n===2?[extremo-.75,extremo-.50,extremo-.25]:[extremo-.50])
      b.rod('solid',0x737d79,[x,y,z],[x,y+2.42,z],.023,.028,6)
  }
}

function andénCercaNovena94(b,n){
  const borde=x=>-341.4+(x-896)*.20/39.6
  const A=901.16,E=923.58, h=.259
  b.face('pavers',[[A,h,borde(A)-2.64],[A,h,borde(A)-.51],
    [E,h,borde(E)-.51],[E,h,borde(E)-2.64]],0xc98265,[0,0,0,1.17,13.8,1.17,13.8,0])
  if(n!==2)return
  const z=-345.56
  for(let j=0;j<10;j++){
    const x=908.23+j*.29,y=.38+(j%3)*.105
    b.rod('solid',0x68794c,[x,.17,z],[x+.027,y,z+.045],.13,.141,7)
    b.rod('solid',0xd5b955,[x+.027,y,z+.045],[x+.041,y+.062,z+.056],.062,.074,7)
  }
  const x=903.85
  const p=(s,y,d)=>[x-.146*s+d,y,z+s]
  b.rod('solid',0x757a76,p(0,.22,0),p(0,2.71,0),.031,.031,7)
  for(let j=0;j<24;j++){
    const a=Math.PI*j/12,e=Math.PI*(j+1)/12
    const q=(t,r,d)=>p(r*Math.cos(t),2.46+r*Math.sin(t),d)
    b.face('solid',[p(0,2.46,.033),q(e,.236,.033),q(a,.236,.033)],0xa44245)
    b.face('solid',[p(0,2.46,.035),q(e,.183,.035),q(a,.183,.035)],0xefeee6)
  }
  const puntos=[[-.045,-.117],[-.045,.112],[.042,.112],[.085,.064],[.042,.009],[-.045,.009],[.086,-.108]]
  for(let j=1;j<puntos.length;j++)
    b.rod('solid',0x3e4441,p(puntos[j-1][0],2.46+puntos[j-1][1],.045),p(puntos[j][0],2.46+puntos[j][1],.045),.012,.012,6)
  b.rod('solid',0xa94446,p(-.154,2.607,.057),p(.154,2.314,.057),.016,.016,7)
  b.face('solid',[p(-.23,1.82,.035),p(-.23,2.13,.035),p(.23,2.13,.035),p(.23,1.82,.035)],0xe7e6dc)
  const trazos={
    E:[[[.65,1],[0,1],[0,0],[.65,0]],[[0,.53],[.53,.53]]],
    N:[[[0,0],[0,1],[.68,0],[.68,1]]],
    S:[[[.62,.90],[.46,1],[.15,1],[0,.84],[.10,.64],[.57,.39],[.66,.17],[.48,0],[.12,0],[0,.11]]],
    T:[[[0,1],[.68,1]],[[.34,1],[.34,0]]],
    A:[[[0,0],[.33,1],[.68,0]],[[.15,.39],[.55,.39]]],
    C:[[[.67,.86],[.51,1],[.18,1],[0,.80],[0,.20],[.18,0],[.51,0],[.67,.14]]],
    U:[[[0,1],[0,.21],[.17,0],[.50,0],[.68,.21],[.68,1]]],
    D:[[[0,0],[0,1],[.33,1],[.68,.73],[.68,.27],[.33,0],[0,0]]],
    R:[[[0,0],[0,1],[.51,1],[.68,.82],[.50,.55],[0,.55]],[[.35,.55],[.70,0]]]
  }
  for(const [texto,h] of [['EN ESTA',2.003],['CUADRA',1.875]]){
    const inicio=(texto.length-1)*.0275+.023
    Array.from(texto).forEach((letra,i)=>{
      for(const trazo of trazos[letra]??[])for(let j=1;j<trazo.length;j++){
        const [x,y]=trazo[j-1],[X,Y]=trazo[j]
        b.rod('solid',0x40413e,p(inicio-i*.055-x*.063,h+y*.071,.041),
          p(inicio-i*.055-X*.063,h+Y*.071,.041),.0033,.0033,5)
      }
    })
  }
}

const mascaraManhattan94=
  '/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AXQABWwFrOwABAQF9AXo2AAFhAWZqAAEeAVQBHhsAAcsB/wESOgABLgL/AS'
  + 'U1AAHoAfQQAAFCAVQBCgMAAU8BNFIAAXQB/wF0GwABywH/ARI6AAEEAagBnAECNQAB6AH0EAABygH/AR8CAAEdAf8ByDoAAQMBBAcAAQgI'
  + 'AAEBAQcEAAF0Af8BdAYAAQoEAAEHDAABBwEBAQABywH/ARIEAAEHDAABBQEDBwABCAcAAQMBBQgAAQcIAAEDAQQLAAEIBwABBQEDCwABAw'
  + 'EEAwABAwEEBgABAwEFBwABAQEHBAAB6AH0AgABBwcAAQcBAQQAAcoB/wEfAgABHwH/AcoFAAEDAQUIAAEIKAABOwGvAfIB+AHFAUoDAAFt'
  + 'AckB/gHdAY8BCQIAAdMBvgGTAesB/gHXAUUBAAGmAfYB/wH2Ad8BOgGRAd4BhQHgAf8BQwEAAW8BxwH8AeYBoQEgBwABTQG/AfwB7wGSAd'
  + 'IB/wESAQABEgGWAeIB/AHEAV8GAAE2Ad8BmgG9AfkB9wG0ARkDAAFtAckB/gHdAY8BCQIAASIBpgHvAfsBvQF7Ad8BWgIAAW8BxwH8AeYB'
  + 'oQEgAwABOwGvAfIB+AHFAUoCAAHMAcICAAESAZgB3wH+AdABgQEDAgABSAHKAfoB9QG9AS4GAAHTAb4BmwHxAfgBqwEnAa8C9wG5ARgCAA'
  + 'E/AcQB9wH6AcoBTAIAAdMBvgGTAesB/gHXAUUCAAHoAfUBhgHmAf0BzAFIAgABAwF2AdkB/gHuAbEBGwEOAdoB+QH/AeMBxgFTAe8C/wHf'
  + 'AY0BAAE/AcQB9wH6AcoBTAIAAZEB3gF2AdUB/wHrAYMlAAEwAfEB/wHsAeoB/wH9AUoBAAFyAf8B/gHbAfcB/wGsAQEBAAH8Av8B3gH4Af'
  + '8B3gEAAZEB5wH/AecBwwEyAacC/wH4AdIBIQF6Av8B3AHzAf8B2QEUBQABOQH4Af8B6gHpA/8BEgEGAcEB/wH0Ad0C/wFaBQABUgL/AfgB'
  + '3gL/AYkCAAFyAf8B/gHbAfcB/wGsAQEBEQHYAf8B9gHbAf4C/wFnAQABegL/AdwB8wH/AdkBFAEAATAB8QH/AewB6gH/Af0BSgEAAfQB6A'
  + 'EAAQkBxQH/AfgB2gH9Af8BmQEAATEB/QH/AcQB2gH/AfABDAUAAfwB/wH+AdcB9gL/Af0B1QHyAf8BtAEAAScB/QH/Ad4B6AH/AfwBLwEA'
  + 'AfwC/wHeAfgB/wHeAgAB6AL/AeAB9gH/AfcBIAEAAXoB/wH6AdUB9gH/AdYBFwHDAv8B1gG9AVgBywH/AfMBwwFrAScB/QH/Ad4B6AH/Af'
  + 'wBLwEAAacC/wHqAesC/wE0JAABtAH/AaIBAgEBAYUB/wGzAQsB/AH6AUMBAAEeAecB/wE1AQAB/AH/AXABAAEQAd8B/wE0AQABdAH/AXQC'
  + 'AAGnAf8BwAENAQABDAL9AUsBAAEJAcsB/wF9BQABugH/AZ4CAQGTAv8BEgFcAf8B1gERAQABWwH/AeAFAAFSAf8B8AEqAQABRgH/Ad4BAA'
  + 'ELAfwB+gFDAQABHgHnAf8BNQFsAf8B1wEQAQABOwH4Af8BZwEMAv0BSwEAAQkBywH/AX0BAAG0Af8BogECAQEBhQH/AbMBAAH0AegBAAFf'
  + 'Af8B3wEUAQABMwH2Af8BKAF6Af8BnAEAAQEBmAG9ARcFAAH8Af8BYQEAATwC/wFcAQABLAH/Ae4BAAFIAb0BggEAAQEBqQH/AXQBAAH8Af'
  + '8BcAEAARAB3wH/ATQBAAHoAf8BhAEAAQwBzwH/AVsBAAGIAb0BQgEAAQ4B8AH/AR4BAAHKAf8BHwIAAR8B/wHKAgABSAG9AYIBAAEBAakB'
  + '/wF0AQABpwH/Ab4BBgEDAZcB/wGJJAAB6QH/ARACAAEFATQBIAE8Av8DXgHjAf8BaQEAAfwB+AEGAgABlQH/AWYBAAF0Af8BdAIAAacB/w'
  + 'FNAgABPgH/AbgDAAFEAf8BsgUAAesB/wEPAgABBwH5Af8BEgGVAf8BvANeAv8BFAQAAVIB/wGpAgABAQHpAf8BEQE8Av8DXgHjAf8BaQGh'
  + 'Af8BWwMAAaAB/wFnAT4B/wG4AwABRAH/AbIBAAHpAf8BEAIAAQUBNAEgAQAB9AHoAQABkwH/AWMDAAGZAf8BXAFgAf8B9QGQAUkBCwcAAf'
  + 'wB8gECAgAB8wH2AQMCAAHnAfwCAAECAS8BVAFjAc0B/wGHAQAB/AH4AQYCAAGVAf8BZgEAAegB/wETAgABgQH/AXoCAAEKAUEBWQFoAv8B'
  + 'MgEAAcoB/wEfAgABHwH/AcoDAAECAS8BVAFjAc0B/wGHAQABpwH/AVQCAAFAAf8BuyMAARAB/wHsBgABZQf/AYsBAAH8AeADAAF2Af8BZg'
  + 'EAAXQB/wF0AgABpwH/ATYCAAFlAf8BlQMAASEB/wHZBAABEAH/AesEAAHdAf8BEgHCB/8BMQQAAVIB/wGLAwABzAH/AREBZQf/AYsBuAH/'
  + 'AUUDAAGJAf8BZwFlAf8BlQMAASEB/wHZARAB/wHsBwAB9AHoAQABugH/AUADAAF3Af8BhAEHAaQB/AL/AfMBhgEBBQAB/AHgAwAB8AHsAw'
  + 'AB4AH8AQABKAHXBf8BhwEAAfwB4AMAAXYB/wFmAQAB6AH0AwABYgH/AXoBAAFeAfYF/wEyAQABygH/AR8CAAEfAf8BygIAASgB1wX/AYcB'
  + 'AAGnAf8BNgIAASEB/wG8JAAB7QH+AQwDAAEGAQIBRgH/Ad8ENQE5ARUBAAH8AeADAAF2Af8BZgEAAXQB/wF0AgABpwH/ATYCAAFFAf8BsQ'
  + 'MAAT0B/wG5BAABAQHxAf0BCQIAAQIB9gH/ARIBnAH/AYoDNQFFATQBAQQAAVIB/wGLAwABzAH/AREBRgH/Ad8ENQE5ARUBiwH/AYMCAAEC'
  + 'AccB/wFnAUUB/wGxAwABPQH/AbkBAAHtAf4BDAMAAQYBAgEAAfQB6AEAAZoB/wFbAwABkgH/AWQCAAEZAVwBrgH8Af8BSwUAAfwB4AMAAf'
  + 'AB7AMAAeAB/AEAAaMB/wHGAWEBOQGNAf8BhwEAAfwB4AMAAXYB/wFmAQAB6AH0AwABYgH/AXoBBQHyAf8BmQFOATQB3QH/ATIBAAHKAf8B'
  + 'HwIAAR8B/wHKAgABowH/AcYBYQE5AY0B/wGHAQABpwH/ATYCAAEhAf8BvCQAAbkB/wGLAgABZgH/AaYBEwH/AfIBLQIAAXEBqwE7AQAB/A'
  + 'HgAwABdgH/AWYBAAFzAf8BlwIAAacB/wE2AgABEQH/AfcBNAEAAQIBtQH/AYQFAAHBAf8BggIAAXYC/wESAWcB/wHDAQcBAAELAZ8BpgEH'
  + 'BAABUgH/AYsDAAHMAf8BEQETAf8B8gEtAgABcQGrATsBSgH/AfwBdgFXAaYC/wFnAREB/wH3ATQBAAECAbUB/wGEAQABuQH/AYsCAAFmAf'
  + '8BpgEAAfQB6AEAAWYB/wHNAQgBAAEgAewB/wEvAVgBowFBAgABrwH/AWwFAAH8AeADAAHwAewDAAHgAfwBAAHNAf8BWQEAAQgBwQH/AYcB'
  + 'AAH8AeADAAF2Af8BZgEAAegB9AMAAWIB/wF6ASIB/wH8AQcBAAEpAfYB/wEyAQAByAH/AUICAAEeAf8B6wEBAQABzQH/AVkBAAEIAcEB/w'
  + 'GHAQABpwH/ATYCAAEhAf8BvCQAAUIB+gH/AcsBwQH6Af8BXAEAAZoB/wHyAcUBxgH/AfkBJwEAAfwB4AMAAXYB/wFmAQABOgH/AfoBuAEl'
  + 'AacB/wE2AwABmAH/AfMByQHXAf8B6QEiBQABUAL+As8B/QL/ARIBFAHbAf8B3gGsAeMB/wHKBQABUgH/AYsDAAHMAf8BEQEAAZoB/wHyAc'
  + 'UBxgH/AfkBJwEAAY8G/wFnAQABmAH/AfMByQHXAf8B6QEiAQABQgH6Af8BywHBAfoB/wFcAQAB9AHoAQABEwHaAf8B4AHGAe0B/wG0AQIB'
  + 'egH/AfEBpQGrAf4B/wEnBQAB/AHgAwAB8AHsAwAB4AH8AQABlQH/AeoBrQHZAv8BhwEAAfwB4AMAAXYB/wFmAQAB6AH0AwABYgH/AXoBAQ'
  + 'HpAf8B0gGvAfAC/wEyAQABjwH/AeoBiAEAAQEB4wH/AdEBbAGVAf8B6gGtAdkC/wGHAQABpwH/ATYCAAEhAf8BvCUAAVQBzgH5AfsB6gFw'
  + 'AgABAwGVAeYB/QH/AdcBRQIAAfQB2AMAAW4B/wFeAQABAQGqAfsB9gFMAZcB/wE2AwABAwGSAeUB/QH5AcIBNAcAAWwB3gH2Af8BtQHKAf'
  + '8BEgEAASMBuwH2Af4B/QGwARgFAAFSAf8BewMAAcwB9wEJAQABAwGVAeYB/QH/AdcBRQIAAQEBNAF5AYYBTAGNAf8BZgEAAQMBkgHlAf0B'
  + '+QHCATQDAAFUAc4B+QH7AeoBcAIAAewB4AIAASEBugH1Af4B7AGkAQoBAAEJAZIB9AH+Af8B3wFPBgAB9AHYAwAB6AHkAwAB2AH0AQABEw'
  + 'G7Af0B/gHvAbMB/wF3AQAB9AHYAwABbgH/AV4BAAHgAewDAAFaAf8BcgEAAT8B4gH+Af8B0QHBAf8BIgEAASsB0QH9AfUCAAFmAesB7gGh'
  + 'ARMBuwH9Af4B7wGzAf8BdwEAAZcB/wE2AgABFAH8AbwnAAEMAREHAAERARIPAAIHCgABEQEKCwACDwcAAQcBHAEIFAABEQESAwABTQHXAb'
  + 'YBCgEAASMB7gH/ATsEAAERAQoHAAEMAREKAAEGARoBAQUAAQEBGAERFwABDQEaAQQYAAEWARUHAAELAQcDAAECAQcBBAIAAQ0BGgEEiwAB'
  + 'DwHwAf8B9wHkAv8B1QED+AABJAGrAd0B5AHOAZQBDv8A/wD/AP8A/wD/AJEA'

function materialManhattan94(T,mats){
  const clave='manhattan94'
  if(mats[clave])return clave
  const rachas=atob(mascaraManhattan94),datos=new Uint8Array(256*40*4)
  let i=0
  for(let k=0;k<rachas.length;k+=2){
    const cobertura=rachas.charCodeAt(k+1)
    for(let j=0;j<rachas.charCodeAt(k);j++){
      datos[i++]=36
      datos[i++]=46
      datos[i++]=45
      datos[i++]=cobertura
    }
  }
  const mapa=new T.DataTexture(datos,256,40)
  mapa.colorSpace=T.SRGBColorSpace
  mapa.flipY=true
  mapa.magFilter=T.LinearFilter
  mapa.minFilter=T.LinearMipmapLinearFilter
  mapa.generateMipmaps=true
  mapa.needsUpdate=true
  mats[clave]=new T.MeshBasicMaterial({map:mapa,alphaTest:.28})
  return clave
}

function oficinaEnRetiro94(b,predio,n,altura,T,mats){
  const [id,pisos,,ring]=predio,paso=3.54,alto=pisos*paso+.43
  const decima=id===1454723581
  const cotas=ring.map(v=>altura(...v)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const sentido=Math.sign(T.ShapeUtils.area(ring.map(v=>new T.Vector2(...v))))
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.3)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.05)continue
    const u=(X-x)/l,v=(Z-z)/l
    const p=(a,y,d=0)=>P(x+u*a+v*d*sentido,y,z+v*a-u*d*sentido)
    const panel=(m,c,a,e,y,h,d=0)=>{
      if(e-a<.025||h-y<.025)return
      const v=[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)]
      b.face(m,sentido===1?v:v.reverse(),c)
    }
    panel('solid',0xbec3bf,0,l,-.38,alto)
    if(l<2.6)continue
    if(decima){
      const frente=z>-352&&Z>-352
      const A=l*.31,E=l*.68,central=frente&&l>14
      for(let k=0;k<pisos;k++){
        const y=.76+k*paso,H=Math.min(y+1.61,alto-.28)
        panel('solid',0x444f4b,.20,l-.20,y-.060,H+.06,.038)
        panel('glass',0x526568,.27,l-.27,y,H,.059)
        panel('cement',0xe0e0d7,.08,l-.08,H+.075,Math.min(H+.49,alto),frente?.36:.19)
        for(let x=.96;x<l-.57;x+=n===2?1.25:2.50)
          panel('solid',0x4e5952,x-.034,x+.034,y,H,.074)
      }
      if(central){
        panel('solid',0xdedfd6,A-.19,E+.19,.18,alto-.37,.38)
        panel('glass',0x43575e,A,E,3.85,alto-.69,.61)
        panel('glass',0x475755,A+.40,E-.40,.35,2.53,.52)
        panel('solid',0x4f5f5e,(A+E)*.50-.052,(A+E)*.50+.052,.35,2.53,.54)
        panel('solid',0xe4e4db,A-.36,E+.36,2.53,3.66,.66)
        for(let x=A+.27;x<E-.13;x+=n===2?1.16:2.32)
          panel('solid',0x697471,x,x+.055,3.88,alto-.70,.635)
        const ala=[p(A,alto-.69,.61),p(A+.58,alto+.44,-.48),p(E-.53,alto+.44,-.48),p(E,alto-.69,.61)]
        b.face('glass',sentido>0?ala:ala.reverse(),0x556871)
        if(mats){
          const a=A+.74,e=E-.31,h=3.49,y=2.62,d=.679
          const letrero=[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)]
          const uv=[1,0,1,1,0,1,0,0]
          b.face(materialManhattan94(T,mats),sentido===1?letrero:letrero.reverse(),0xffffff,uv)
          for(let j=0;j<3;j++){
            const x=A+.24+j*.082
            b.rod('solid',0x465b55,p(x,2.92,.68),p(x+.045,3.15+j*.043,.68),.015,.015,6)
          }
        }
      }
      continue
    }
    const M=Math.max(1,Math.round(l/2.56)),w=l/M
    for(let j=0;j<pisos;j++)for(let k=0;k<M;k++){
      const a=k*w+.11,e=(k+1)*w-.11,y=.62+j*paso,h=y+2.32
      panel(j===0?'solid':'glass',j===0?0x686f6e:0x516e83,a,e,y,h,.021)
      if(n===2)panel('solid',0x8b9696,(a+e)*.5-.023,(a+e)*.5+.023,y,h,.044)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(v=>new T.Vector2(...v)),[])){
    const v=tri.map(i=>P(ring[i][0],alto,ring[i][1])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0xa4a6a0)
  }
}

function límiteDelTramo94(b,n){
  const x=803.1,z=-337.85
  const p=(u,v)=>[x-v*1.24,.19,z-u*.94]
  const cara=v=>{
    const [a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('paint',v,0xeae7d8)
  }
  for(let i=0,N=n===2?28:16;i<N;i++){
    const a=2*Math.PI*i/N,e=2*Math.PI*(i+1)/N
    const q=(a,r)=>p(r*Math.cos(a),r*Math.sin(a))
    cara([q(a,1),q(e,1),q(e,.91),q(a,.91)])
  }
  const tres=[[-.62,.40],[-.36,.53],[-.15,.41],[-.16,.14],[-.33,.03],[-.14,-.12],[-.12,-.39],[-.32,-.52],[-.61,-.40]]
  const cero=[[.25,-.52],[.12,-.40],[.12,.39],[.25,.52],[.46,.52],[.60,.37],[.60,-.37],[.45,-.52],[.25,-.52]]
  for(const camino of [tres,cero])for(let i=1;i<camino.length;i++){
    const [a,e]=camino[i-1],[A,E]=camino[i],l=Math.hypot(A-a,E-e)
    const u=(E-e)*.034/l,v=(a-A)*.034/l
    cara([p(a+u,e+v),p(A+u,E+v),p(A-u,E-v),p(a-u,e-v)])
  }
}

function andenesTorresNovena94(b,n){
  const P=(x,z,y)=>[x,y,z+.005*(x-812)]
  for(let x=792.4;x<820.8;x+=1.55){
    const e=Math.min(x+1.53,820.8)
    for(const [a,d,c] of [[-344.1,-345.30,0xba8c76],[-345.32,-345.76,0xa1a29b],[-345.78,-346.77,0xb48a74]])
      b.face('pavers',[P(x,a,.237),P(e,a,.237),P(e,d,.237),P(x,d,.237)],c,
        [x*.60,0,e*.60,0,e*.60,.91,x*.60,.91])
  }
  for(const [a,e] of [[800.4,804.3],[813.9,818.8]]){
    b.box('cement',0xa39f93,...P((a+e)*.5,-348.24,.38),e-a,.32,.51,.005)
    if(n===2)for(let x=a+.23;x<e-.18;x+=.43)
      b.rod('solid',0x687d53,P(x,-348.22,.47),P(x+.046,-348.23,.87),.16,.19,7)
  }
  if(n===2){
    const x=816.64,z=-344.89
    b.rod('solid',0x73776e,P(x,z,.235),P(x,z,.253),.282,.282,18)
    b.rod('solid',0x85887e,P(x,z,.252),P(x,z,.259),.224,.224,18)
    for(const [x,z,h] of [[800.32,-326.72,2.29],[817.12,-325.47,2.55]]){
      b.rod('trunk',0x736746,P(x,z,.16),P(x+.041,z,h),.048,.032,7)
      for(const d of [-.27,.27])
        b.rod('solid',0x928265,P(x+d,z,.16),P(x+d,z,1.02),.027,.027,6)
      b.rod('solid',0x8c8167,P(x-.27,z,.97),P(x+.27,z,.97),.019,.019,6)
      for(let j=0;j<5;j++){
        const a=j*Math.PI*2/5
        b.rod('oak',0x6d8055,P(x,z,h-.03),P(x+.45*Math.cos(a),z+.39*Math.sin(a),h+.24),.101,.148,7)
      }
    }
  }
}

function casaDecima94(b,[,,,ring],n,altura,T){
  const cotas=ring.map(p=>altura(...p)),base=(Math.max(...cotas)+Math.min(...cotas))*.5
  const raster=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(raster))
  const P=(x,z,y)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3)),z]
  const crema=0xd9d4c2,alto=5.47
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+signo+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    const u=(X-x)/l,v=(Z-z)/l
    const p=(a,y,d=0)=>P(x+u*a+v*d,z+v*a-u*d,y)
    const paño=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    paño('solid',crema,0,l,-.36,alto,0)
    if(l<2.3)continue
    const pasos=Math.max(1,Math.round(l/4.76)),w=l/pasos
    for(let k=0;k<2;k++){
      const y=1.02+k*2.36
      for(let j=0;j<pasos;j++){
        const a=(j+.16)*w,e=(j+.86)*w
        paño('solid',0x454b44,a,e,y,y+1.11,.025)
        paño('solid',0xa8aca1,a,e,y-.05,y+.027,.039)
        if(n===2)paño('solid',0x8a8e82,(a+e)*.5-.018,(a+e)*.5+.019,y,y+1.12,.038)
      }
    }
    paño('cement',0xc5bfad,0,l,alto-.31,alto+.12,.094)
  }
  for(const tri of T.ShapeUtils.triangulateShape(raster,[])){
    const v=tri.map(i=>P(...ring[i],alto)),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0xa6a293)
  }
  b.box('cement',0xc1b9a2,...P(724.4,-365.5,alto+.68),1.56,1.38,1.45)
  b.box('cement',0xa39880,...P(724.4,-365.5,alto+1.42),1.79,.16,1.62)
}

function esquinaDecima94(b,n){
  for(const [[x,z],[X,Z]] of [
    [[709.7,-346.87],[719.45,-346.87]], [[722.30,-346.87],[733.2,-346.87]],[[733.2,-346.87],[733.1,-358.5]]
  ]){
    const l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l
    const P=(a,y,d=0)=>[x+u*a-v*d,y,z+v*a+u*d]
    for(const d of [-.13,.13]){
      const puntos=[P(0,.12,d),P(0,.91,d),P(l,.91,d),P(l,.12,d)]
      b.face('cement',d>0?puntos.reverse():puntos,0xc0b19b)
    }
    b.face('cement',[P(0,.92,-.15),P(l,.92,-.15),P(l,.92,.15),P(0,.92,.15)],0xd1c4ac)
    for(const y of [1.02,1.68]) b.rod('solid',0x454b45,P(.08,y,.024),P(l-.08,y,.024),.022,.022,6)
    for(let q=.17;q<l-.11;q+=n===2?.19:.37)
      b.rod('solid',0x404940,P(q,.93,.026),P(q,1.71,.026),.014,.013,6)
    vetaPiedraDecima94(b,P,l)
  }
  const a=719.44,e=722.31,z=-346.83
  for(const y of [.22,1.68])
    b.rod('solid',0x363e36,[a,y,z],[e,y,z],.029,.029,6)
  for(const x of [a,(a+e)*.50,e])
    b.rod('solid',0x343931,[x,.16,z],[x,1.78,z],.048,.043,8)
  for(let x=a+.14;x<=e-.09;x+=n===2?.15:.32)
    b.rod('solid',0x343a33,[x,.23,z],[x,1.71,z],.018,.018,6)
  if(n!==2)return
  const x=731.90,Z=-349.3
  b.rod('solid',0x8d9288,[x,.22,Z],[x,5.02,Z],.036,.026,7)
  const f=(a,y)=>[x+a,4.67+y,Z-.08*Math.sin(a*5.3)]
  for(const [y,h,c] of [[0,.17,0xac4b46],[.17,.34,0x466b92],[.34,.68,0xd7b34e]]){
    const v=[f(.02,y),f(1.11,y),f(1.11,h),f(.02,h)]
    b.face('solid',v,c)
    b.face('solid',v.reverse(),c)
  }
  b.box('cement',0xa9a698,725.50,.251,-345.10,.94,.095,.42)
  for(const x of [725.27,725.72]){
    b.rod('solid',0x767e75,[x,.226,-345.1],[x,.94,-345.1],.128,.142,10)
    b.rod('solid',0x969b91,[x,.942,-345.1],[x,.986,-345.1],.145,.142,10)
  }
  avisoCiclistaDecima94(b)
}

function vetaPiedraDecima94(b,P,l){
  for(let j=0;j<3;j++){
    for(let x=.08+(j%2)*.16;x<l-.23;x+=.46){
      const a=x,e=Math.min(l-.045,x+.40),y=.19+j*.226
      b.face('cement',[P(e,y+.03,.145),P(e-.05,y+.198,.145),P(a+.046,y+.192,.145),P(a,y+.016,.145)],
        (Math.round(x*15)+j*3)%11===0?0xab856f:[0xcac0ab,0xd5c9b1,0xc1b6a0][(Math.round(x*13)+j)%3])
    }
  }
}

function avisoCiclistaDecima94(b,x=734.1,z=-343.8,lado=1){
  const P=(s,y,d=.037)=>[x+s*lado,y,z+d*lado]
  b.rod('solid',0x777f76,P(0,.20,0),P(0,2.66,0),.032,.031,7)
  b.box('solid',0x346283,x,2.40,z,.58,.67,.058)
  const blanco=0xe5e8de
  const linea=(a,y,e,h)=>b.rod('solid',blanco,P(a,y),P(e,h),.011,.011,6)
  for(const x of [-.12,.12])for(let j=0;j<10;j++){
    const a=j*Math.PI/5,e=(j+1)*Math.PI/5
    linea(x+.075*Math.cos(a),2.43+.075*Math.sin(a),x+.075*Math.cos(e),2.43+.075*Math.sin(e))
  }
  for(const [a,y,e,h] of [[-.12,2.43,-.05,2.53],[-.05,2.53,.04,2.43],[.04,2.43,-.12,2.43],[.04,2.43,.088,2.56],[.088,2.56,.15,2.56],[.088,2.56,.12,2.43]])
    linea(a,y,e,h)
  for(const t of [
    [[-.17,2.31],[-.22,2.31],[-.22,2.26],[-.17,2.26],[-.17,2.22],[-.22,2.22]],
    [[-.13,2.22],[-.13,2.31],[-.07,2.31],[-.07,2.22],[-.13,2.22]],
    [[.03,2.22],[.03,2.29],[.063,2.29],[.086,2.26],[.107,2.29],[.14,2.29],[.14,2.22]]
  ])for(let i=1;i<t.length;i++)linea(...t[i-1],...t[i])
}

function esquinasManhattan94(b,n){
  const suelo=(m,a,e,z,Z,y,c)=>b.face(m,[[a,y,Z],[e,y,Z],[e,y,z],[a,y,z]],c,
    [a*.62,Z*.61,e*.62,Z*.61,e*.62,z*.61,a*.62,z*.61])
  for(let x=660.24;x<694.70;x+=2.8){
    const e=Math.min(x+2.80,694.76)
    suelo('pavers',x,e,-350.66,-345.73,.317,0xb9907c)
    suelo('pavers',x,e,-345.73,-344.45,.318,0xb9907c)
    suelo('pavers',x,e,-345.11,-344.77,.328,0xc7ab70)
  }
  for(let x=659.01;x<672.15;x+=2.6)
    suelo('pavers',x,Math.min(x+2.6,672.2),-328.30,-324.53,.309,0xb38974)
  for(let x=660.1;x<690.40;x+=2.8)
    suelo('pavers',x,Math.min(x+2.8,690.4),-312.45,-309.69,.309,0xb38974)
  for(const [x,z,l] of [[664.61,-326.72,1.16],[665.48,-325.63,.68],[666.18,-326.87,1.35]]){
    b.box('clay',0xbb8268,x,.40,z,l,.33,.24)
  }
  for(const [a,e] of [[665.0,676.0],[678.5,690.1]]){
    const z=-308.71
    b.box('clay',0xbb8268,(a+e)*.5,.49,z,e-a,.66,.37)
    b.box('clay',0xbb8268,(a+e)*.5,.88,z,e-a,.15,.47)
  }
  const x=672.8,z=-348.03
  for(const X of [670.31,677.2,681.65,688.39,692.44]){
    b.rod('solid',0x414843,[X,.25,-344.23],[X,.78,-344.23],.073,.066,8)
    b.rod('solid',0x9b925c,[X,.66,-344.23],[X,.72,-344.23],.068,.068,8)
  }
  const X=687.76,Z=-344.38
  b.rod('cement',0x9fa198,[X,.27,Z],[X,6.38,Z],.113,.070,10)
  for(let j=0;j<5;j++){
    const y=.35+j*.20,color=j%2?0xc0a249:0x505247
    b.rod('solid',color,[X,y,Z],[X,y+.20,Z],.116-j*.001,.115-j*.001,10)
  }
  const brazo=[[X,6.37,Z],[X+.05,6.79,Z+.27],[X+.07,6.97,Z+.71],[X+.07,6.99,Z+1.22]]
  for(let j=1;j<brazo.length;j++)b.rod('solid',0x777d74,brazo[j-1],brazo[j],.043,.039,8)
  b.box('solid',0x646b5f,X+.07,6.98,Z+1.22,.25,.106,.36)
  b.rod('solid',0x607551,[691.23,.40,-347.46],[691.23,.80,-347.46],.24,.53,10)
  b.rod('solid',0x71815b,[691.23,.80,-347.46],[691.29,1.24,-347.44],.53,.23,10)
  for(const [X,Z] of [[674.34,-347.61],[675.15,-347.61]]){
    b.rod('solid',0x7b8077,[X,.23,Z],[X,.90,Z],.17,.15,10)
    b.rod('solid',0x666d64,[X,.89,Z],[X,.95,Z],.172,.160,10)
  }
  b.box('clay',0xbb8268,x,.42,z,1.86,.39,.79)
  b.box('solid',0x6e7051,x,.63,z,1.73,.09,.66)
  for(const [X,Z] of [[672.45,-348.03],[672.91,-348.24],[673.25,-347.88],[662.84,-326.0],[663.44,-325.76]]){
    for(let j=0;j<(n===2?7:4);j++){
      const a=j*2.39996,dx=Math.cos(a),dz=Math.sin(a),r=.26+.032*j
      const v=[[X-dz*.044,.27,Z+dx*.044],[X+dz*.039,.27,Z-dx*.039],
        [X+dx*r*.54,.74,Z+dz*r*.54],[X+dx*r*1.13,.57,Z+dz*r*1.13]]
      b.face('solid',v,0x71875a)
      b.face('solid',[...v].reverse(),0x71875a)
    }
  }
  if(n!==2)return
  b.box('cement',0x8c9187,661.45,.64,-326.98,.72,.86,.32)
  for(const [a,y,e,h,c] of [[661.27,.49,661.53,.80,0xa18d67],[661.62,.51,661.45,.74,0x7a8289],[661.19,.75,661.43,.60,0x94768c]])
    b.rod('solid',c,[a,y,-327.15],[e,h,-327.15],.029,.029,6)
  for(const [x,z,d] of [[663.60,-326.51,-1],[661.36,-346.1,1]]){
    const P=(a,y,s=.028)=>[x+a*d,y,z+s*d]
    b.rod('solid',0x777d74,P(0,.18,0),P(0,2.52,0),.029,.028,7)
    for(let j=0;j<18;j++){
      const a=j*Math.PI/9,e=(j+1)*Math.PI/9
      const Q=(a,r,s)=>P(r*Math.cos(a),2.29+r*Math.sin(a),s)
      b.face('solid',[P(0,2.29),Q(a,.233,.028),Q(e,.233,.028)],0xae4647)
      b.face('solid',[P(0,2.29,.031),Q(a,.184,.031),Q(e,.184,.031)],0xe4e1d9)
    }
    for(const [a,y,e,h] of [[-.048,2.19,-.048,2.35],[-.048,2.35,.092,2.35],[.092,2.35,.017,2.41],[.092,2.35,.017,2.285]])
      b.rod('solid',0x474940,P(a,y,.036),P(e,h,.036),.016,.015,6)
    b.rod('solid',0xba4849,P(-.146,2.422,.049),P(.146,2.153,.049),.020,.019,6)
  }
}

function franjaYAccesoDecima94(b,n){
  const x=690.0
  const P=(x,z,y)=>[x,y,z+.003*(x-690.0)]
  const a=673.1,e=697.57,Z=-345.53
  const piso=(material,a,e,z,Z,y,c)=>b.face(material,
    [P(a,Z,y),P(e,Z,y),P(e,z,y),P(a,z,y)],c,[a*.60,Z*.61,e*.60,Z*.61,e*.60,z*.61,a*.60,z*.61])
  piso('pavers',a,712.3,-325.96,-324.98,.241,0xac7b68)
  piso('grass',a,e,-345.55,-344.65,.232,0x778858)
  piso('grass',699.2,708.7,-345.96,-344.74,.230,0x738b57)
  for(const [a,e] of [[694.33,697.63],[700.12,703.76]]){
    piso('cement',a,e,-349.28,-346.50,.244,0x9b9d93)
    for(const [A,E] of [[a,a+.095],[e-.095,e]]){
      b.face('paint',[P(A,-346.55,.250),P(E,-346.55,.250),P(E,-349.15,.253),P(A,-349.15,.253)],0xc7a45b)
    }
    b.box('solid',0x656b60,...P((a+e)*.5,-346.87,.247),e-a-.20,.027,.16)
    if(n===2)for(let q=a+.15;q<e-.13;q+=.15)
      b.face('solid',[P(q,-346.93,.264),P(q+.031,-346.93,.264),P(q+.031,-346.81,.264),P(q,-346.81,.264)],0x95978a)
  }
  for(const [a,e] of [[675.9,681.7],[685.25,693.42],[699.4,705.1]]){
    const z=-309.53
    b.box('clay',0xbb8268,...P((a+e)*.50,z,.32),e-a,.26,.93)
    b.box('solid',0x536b4b,...P((a+e)*.50,z,.57),e-a-.10,.35,.83)
    if(n===2)for(let x=a+.34;x<e-.25;x+=.55)
      b.rod('solid',0x6b7d53,P(x,z,.63),P(x+.03,z+.01,.77),.24,.23,7)
  }
  if(n!==2)return
  const z=-344.8
  b.rod('solid',0x7d8075,P(x,z,.19),P(x,z,2.85),.029,.026,7)
  const Q=(s,y,d=.023)=>P(x+s,z+d,y)
  const rombo=[Q(-.35,2.52),Q(0,2.87),Q(.35,2.52),Q(0,2.17)]
  b.face('solid',rombo,0xd2ab57)
  for(const x of [-.119,.118])for(let i=0;i<10;i++){
    const a=i*Math.PI/5,e=(i+1)*Math.PI/5
    const R=a=>Q(x+.073*Math.cos(a),2.506+.073*Math.sin(a),.031)
    b.rod('solid',0x44463a,R(a),R(e),.010,.010,5)
  }
  for(const [a,y,e,h] of [[-.12,2.50,-.045,2.61],[-.045,2.61,.057,2.50],[.057,2.50,-.12,2.50],[.057,2.50,.08,2.64],[.08,2.64,.14,2.63],[.08,2.64,.119,2.50]])
    b.rod('solid',0x44463a,Q(a,y,.031),Q(e,h,.031),.009,.009,5)
}

function separadorDecima94(b,n){
  const z=-324.84
  const P=(x,y,z)=>[x,y,z]
  for(const [a,e] of [[711.7,719.2],[720.1,728.5],[729.2,738.8],[739.08,746.3]]){
    const Q=(x,z)=>P(x,.238,z+.33*Math.sin((x-712)*.19))
    b.face('solid',[Q(a,z+.50),Q(e,z+.50),Q(e,z-.43),Q(a,z-.43)],0x9b896d)
  }
  for(const [X,Z] of [[728.8,-327.48],[732.12,-327.70],[737.08,-326.61],[744.65,-326.68],[747.29,-327.99],[753.34,-326.09]]){
    for(let j=0;j<(n===2?10:5);j++){
      const a=j*2.3999,r=.26+.046*j,dx=Math.cos(a),dz=Math.sin(a)
      const h=.34+.22*Math.sin(j*2.24)**2
      const hoja=[P(X-dz*.032,.19,Z+dx*.032),P(X+dz*.032,.19,Z-dx*.032),
        P(X+dx*r*.64+dz*.021,h,Z+dz*r*.64-dx*.021),P(X+dx*r*1.27,.29+h*.31,Z+dz*r*1.27)]
      const color=j%2?0x647a4b:0x788e54
      b.face('solid',hoja,color)
      b.face('solid',[...hoja].reverse(),color)
      if(n===2&&j%4===1){
        b.rod('solid',0x657651,P(X,.14,Z),P(X+dx*.14,.68,Z+dz*.14),.014,.013,5)
        b.rod('solid',0x8b8cad,P(X+dx*.14,.66,Z+dz*.14),P(X+dx*.16,.75,Z+dz*.15),.079,.063,7)
      }
    }
  }
  const X=737.5,Z=-326.36
  b.rod('solid',0x766754,P(X,.18,Z),P(X+.10,3.07,Z),.052,.020,8)
  for(const d of [-.19,.21]){
    b.rod('solid',0x8b7b63,P(X+d,.17,Z+.11),P(X+d*.9,1.83,Z+.066),.029,.024,6)
    b.rod('solid',0x6b7054,P(X,1.40,Z),P(X+d,1.40,Z+.11),.018,.018,5)
  }
  for(const [dx,dz,y,r] of [[0,0,2.82,.30],[.24,.11,2.66,.25],[-.19,-.11,2.70,.24]])
    b.rod('solid',0x5e764f,P(X+dx,y-.34,Z+dz),P(X+dx+.13,y+.50,Z+dz),r,r*.54,7)
  for(const [a,e] of [[764.1,769.3],[776.2,781.0]]){
    const z=-347.10
    b.box('clay',0xbb8268,(a+e)/2,.31,z,e-a,.24,1.04)
    b.box('solid',0x596c49,(a+e)/2,.61,z,e-a-.10,.41,.88)
    if(n===2)for(let x=a+.36;x<e-.28;x+=.53)
      b.rod('solid',0x687a53,[x,.72,z],[x+.03,.86,z-.02],.33,.30,7)
  }
  if(n===2)avisoCiclistaDecima94(b,725.2,-328.32,-1)
}

function oficinaComercialOnce94(b,[,pisos,,ring],n,altura,T){
  const contorno=ring.map(([x,z])=>new T.Vector2(x,z)),signo=Math.sign(T.ShapeUtils.area(contorno))
  const cotas=ring.map(p=>altura(...p)),referencia=(Math.min(...cotas)+Math.max(...cotas))*.5
  const techo=3.35*pisos+.35
  const P=(x,z,y)=>[x,y+referencia-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+signo+ring.length)%ring.length]
    const l=Math.hypot(X-x,Z-z)
    if(l<.04)continue
    const u=(X-x)/l,v=(Z-z)/l
    const p=(s,y,d)=>P(x+s*u+v*d,z+s*v-u*d,y)
    const paño=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    paño('cement',0x4f5757,0,l,-.32,techo+.25,-.028)
    if(l<3.1)continue
    const módulos=Math.max(1,Math.round(l/2.59)),w=l/módulos
    paño('glass',0x5d706f,.13,l-.13,.38,3.10,.010)
    for(let j=0;j<módulos;j++){
      const a=j*w
      paño('solid',0x636861,a,a+.057,.36,3.14,.031)
      for(let k=1;k<pisos;k++){
        const y=k*3.35+.46,e=(j+1)*w
        paño('cement',0x6a6e68,a+.062,e-.071,y-.075,y+2.26,.009)
        paño('glass',0x58666a,a+.255,e-.237,y+.184,y+2.021,.023)
        if(n===2)paño('solid',0x899191,a+.244,e-.228,y+.17,y+.226,.041)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(contorno,[])){
    const v=tri.map(i=>P(...ring[i],techo)),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x7e827c)
  }
}

function frentesComercialesOnce94(b,n,altura,T,mats){
  const rotulo=(clave,texto,A,E,y,h,fondo,base)=>{
    if(mats&&!mats[clave]&&typeof document!=='undefined'){
      const canvas=document.createElement('canvas')
      canvas.width=1024
      canvas.height=180
      const g=canvas.getContext('2d')
      g.fillStyle=fondo
      g.fillRect(0,0,1024,180)
      g.fillStyle='#f0efea'
      g.font=clave==='decorceramica94'?'600 139px Arial, sans-serif':'600 126px Arial, sans-serif'
      g.textAlign='center'
      g.textBaseline='middle'
      g.fillText(texto,512,92,940)
      const textura=new T.CanvasTexture(canvas)
      textura.colorSpace=T.SRGBColorSpace
      textura.anisotropy=4
      mats[clave]=new T.MeshBasicMaterial({map:textura})
    }
    const H=altura((A[0]+E[0])/2,(A[1]+E[1])/2)
    const q=([x,z],cota)=>[x,cota+H-altura(x,z),z]
    b.face(mats?.[clave]?clave:'solid',[q(A,y),q(A,h),q(E,h),q(E,y)],
      mats?.[clave]?0xffffff:base,[1,0,1,1,0,1,0,0])
  }
  const z=-299.4,x=621.48
  b.box('solid',0x222324,x,3.66,z,.31,1.03,11.1)
  rotulo('decorceramica94','DECORCERAMICA',[x+.169,z-5.36],[x+.169,z+5.36],3.19,4.12,'#222324',0x222324)
  const Z=-308.19
  b.box('solid',0x222324,615.67,3.65,Z-.079,10.33,.96,.16)
  rotulo('decorceramica94','DECORCERAMICA',[610.64,Z-.175],[620.69,Z-.175],3.19,4.11,'#222324',0x222324)
  rotulo('spacesOnce94','SPACES',[x+.072,-293.09],[x+.072,-291.23],1.61,2.02,'#595b59',0x595b59)
  b.box('solid',0x656861,595.64,2.86,Z-.135,.90,.91,.09)
  rotulo('parqueaderoOnce94','P',[595.23,Z-.186],[596.06,Z-.186],2.44,3.28,'#626765',0x626765)
  for(const z of [-306.21,-304.92,-303.71]){
    const x=624.2
    b.rod('solid',0x40443e,[x,.19,z],[x,.93,z],.064,.059,7)
  }
  b.box('pavers',0x8f8980,600.4,.215,-309.13,4.5,.056,1.8)
  b.box('solid',0x484743,600.4,.227,-308.14,3.38,.075,1.02)
  for(const [a,e,c] of [[589.4,594.2,0xb39455],[597.1,603.2,0xa4493c]])
    b.box('solid',c,(a+e)*.5,3.14,Z,e-a,.51,.114)
  if(n===2){
    for(const [a,e,z] of [[614.8,619.9,-345.36],[623.3,629.6,-346.19]]){
      b.box('cement',0xd1cfc3,(a+e)*.5,.66,z,e-a,.96,.24)
      b.box('cement',0xe1dfd3,(a+e)*.5,1.16,z,e-a+.06,.08,.29)
      for(let x=a+.22;x<e-.13;x+=.64)
        b.rod('solid',0x657a54,[x,.50,z-.47],[x+.03,1.23,z-.47],.35,.31,8)
    }
  }
}

function fachadaChicoOnce94(b,[id,pisosCatastro,,ring],n,altura,T,mats){
  const torre=id===1842160885,blanco=id===129539462,hotel=id===844888486,podio=id===880068932,mansarda=hotel||podio
  const beige=id===1302821335,pisos=beige?9:pisosCatastro
  const arcilla=0xbf9581,paso=torre?3.38:3.14,bajo=.37,techo=paso*pisos+bajo
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.50
  const P=(x,z,y)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.93)),z]
  const ladoLogo=podio?ring.reduce((mejor,p,i)=>{
    const q=ring[(i+signo+ring.length)%ring.length],w=q[0]-p[0]
    return w>mejor.w&&p[1]<-304&&q[1]<-304?{i,w}:mejor
  },{i:-1,w:0}).i:-1
  const arcillaNH=0xcc987a
  for(let i=0;i<ring.length;i++){
    const j=(i+signo+ring.length)%ring.length
    const [x,z]=ring[i],[X,Z]=ring[j],l=Math.hypot(X-x,Z-z)
    if(l<.065)continue
    const u=(X-x)/l,v=(Z-z)/l
    const p=(s,y,d)=>P(x+s*u+v*d,z+s*v-u*d,y)
    const calle=torre||blanco?u<-.36:u>.36
    const paño=(m,c,a,e,y,h,d=0)=>{
      if(e<=a||h<=y)return
      b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,[a*.56,y*.56,a*.56,h*.56,e*.56,h*.56,e*.56,y*.56])
    }
    if(torre){
      const piedra=0xb4ac97
      if(l>2.1){
        paño('glass',0x526a65,.11,l-.11,.30,4.22,-.58)
        for(let s=.27;s<l-.13;s+=2.8){
          const e=Math.min(l-.06,s+.26)
          paño('cement',piedra,s,e,.23,4.31,.25)
          b.face('cement',[p(s,.23,-.58),p(s,4.31,-.58),p(s,4.31,.25),p(s,.23,.25)],piedra)
        }
      }
      paño('cement',piedra,0,l,-.21,.32,.06)
      paño('cement',piedra,0,l,4.20,4.57,.18)
      paño('glass',0x416566,.12,l-.12,4.53,techo-.33,-.027)
      paño('solid',0x566965,0,.125,4.53,techo-.30,.021)
      paño('solid',0x566965,l-.125,l,4.53,techo-.30,.021)
      for(let k=1;k<pisos;k++){
        const y=4.56+(k-1)*(techo-4.67)/(pisos-1),h=4.56+k*(techo-4.67)/(pisos-1)
        paño('solid',0x79837e,.10,l-.10,y-.053,y+.116,.281)
        if(n===2)for(let r=1;r<4;r++){
          const Y=y+(h-y)*r*.227
          paño('solid',0x75817d,.10,l-.10,Y,Y+.072,.205)
        }
      }
      for(let x=.19;x<l-.09;x+=n===2?1.46:2.91)
        paño('solid',0x6d7d79,x-.035,x+.035,4.56,techo-.29,.101)
      paño('cement',0x8e9a95,0,l,techo-.32,techo+.12,.107)
      continue
    }
    const pared=blanco?0xf1f0e6:mansarda?arcillaNH:beige?0xc4b89a:arcilla
    const tipo=blanco?'solid':beige?'cement':'clay'
    paño(tipo,pared,0,l,-.30,mansarda?techo-paso+.08:techo)
    if(l<2.1)continue
    if(blanco){
      paño('clay',arcilla,0,l,-.31,2.62,.037)
      paño('glass',0x536564,.14,l-.15,.45,2.37,.054)
      for(let k=1;k<pisos;k++){
        const y=k*paso+.61
        paño('glass',0x4e5f60,.17,l-.17,y,y+1.87,.042)
        for(let x=.30;x<l-.23;x+=n===2?1.29:2.56)
          paño('solid',0x6a7470,x-.030,x+.030,y,y+1.87,.054)
      }
      paño('glass',0x83948d,.13,l-.13,techo+.25,techo+.96,.046)
      paño('solid',0x9aaba3,.13,l-.13,techo+.95,techo+.99,.06)
      continue
    }
    const M=Math.max(1,Math.round(l/3.52)),w=l/M
    if((hotel||podio)&&calle){
      paño('glass',0x526460,.17,l-.17,.32,2.93,.077)
      for(let x=.28;x<l-.11;x+=n===2?1.39:2.78)
        paño('solid',0x777f71,x-.033,x+.033,.36,2.93,.094)
      const a=l*.41,e=l*.76
      b.face('solid',[p(a,3.16,.033),p(a,3.16,1.28),p(e,3.16,1.28),p(e,3.16,.033)],0x89998d)
      paño('solid',0x6f7970,a,e,3.03,3.17,1.28)
      if(n===2)for(const x of [a+.13,e-.11])
        b.rod('solid',0x939c8f,p(x,.24,1.23),p(x,3.15,1.23),.027,.027,7)
    }
    if(mansarda&&l>3.3){
      const y=techo-paso
      for(let k=0;k<Math.floor(y/.46);k++){
        const A=k%2?.41:.26
        paño('clay',arcillaNH,.015,A,.34+k*.46,.72+k*.46,.048)
        paño('clay',arcillaNH,l-A,l-.015,.34+k*.46,.72+k*.46,.048)
      }
    }
    const ultimo=mansarda?pisos-1:pisos
    for(let k=hotel?1:0;k<ultimo;k++){
      const y=.84+k*paso
      for(let j=0;j<M;j++){
        const a=w*(j+.13),e=w*(j+.85)
        paño('solid',(hotel||podio)?0xe9e6d9:beige?0x9c9585:0x70645a,a-.064,e+.07,y-.061,y+1.69,.03)
        paño('glass',0x596a67,a,e,y,y+1.59,.05)
        if(mansarda)paño('cement',0xe2d8c5,a-.077,e+.077,y+1.60,y+1.76,.084)
      }
      if(!mansarda&&calle&&k){
        b.face('cement',[p(.14,y-.20,0),p(.14,y-.22,.47),p(l-.15,y-.22,.47),p(l-.15,y-.20,0)],0xafaaa0)
        paño('solid',0x646c64,.17,l-.18,y+.36,y+.414,.478)
        if(n===2)for(let x=.23;x<l-.18;x+=.30)
          paño('solid',0x667067,x,x+.028,y-.19,y+.37,.479)
      }
    }
    if(mansarda){
      const y=techo-paso+.06
      b.face('solid',[p(.012,y,.071),p(.012,techo+.14,-1.79),p(l-.012,techo+.14,-1.79),p(l-.012,y,.071)],0x676e6e,
        [0,0,0,2,l*.54,2,l*.54,0])
      for(let j=0;j<M;j++){
        const a=w*(j+.22),e=w*(j+.78)
        paño('solid',0xb8b9ae,a-.055,e+.051,y+.65,techo-.93,-.166)
        paño('glass',0x546665,a,e,y+.73,techo-1.04,-.153)
        paño('solid',0x717874,a-.091,e+.091,techo-1.04,techo-.85,-.132)
      }
    }
    if(i===ladoLogo){
      const a=l*.33,e=l*.79,y=techo-paso-3.34
      paño('clay',arcillaNH,a-.12,e+.10,y-.10,y+3.35,.126)
      logotipoPavillon94(b,T,mats,[p(a,y,.142),p(a,y+3.18,.142),p(e,y+3.18,.142),p(e,y,.142)],false)
    }
  }
  const centro=ring.reduce(([x,z],[X,Z])=>[x+X/ring.length,z+Z/ring.length],[0,0])
  const cubierta=mansarda?ring.map(([x,z])=>[centro[0]+(x-centro[0])*.77,centro[1]+(z-centro[1])*.865]):ring
  const poligono=cubierta.map(p=>new T.Vector2(...p))
  for(const tri of T.ShapeUtils.triangulateShape(poligono,[])){
    const v=tri.map(i=>P(...cubierta[i],techo)),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x92958e)
  }
  if(mansarda){
    for(const dx of [-3.16,3.40]){
      const [x,z]=centro,y=techo+base-altura(x+dx,z)
      b.box('clay',arcillaNH,x+dx,y+.57,z,.78,1.25,.74)
      b.box('cement',0xbbb2a0,x+dx,y+1.20,z,.91,.14,.83)
    }
  }
  if(torre){
    const x=588.31,z=-362.14,y=techo+base-altura(x,z)
    for(const [A,E,h] of [[21.95,20.33,.29],[15.70,15.17,.35],[10.42,9.82,.43]]){
      const k=A<12?2:A<18?1:0
      b.box('cement',0x727b76,x+.39*k,y+.24+k*.44,z,A,h,E,.017)
    }
  }
  if(beige&&n===2){
    const x=608.91,z=-392.43,y=techo+base-altura(x,z)
    for(let k=0;k<5;k++){
      const h=y+.16+k*.61
      b.rod('solid',k%2?0xe0ddd4:0xa84942,[x,h,z],[x,h+.595,z],.035,.032,7)
    }
    for(const h of [.62,1.53,2.49])
      b.rod('solid',0xb9b9aa,[x-.34,y+h,z],[x+.35,y+h,z],.028,.028,7)
  }
  if(blanco){
    const x=616.72,z=-362.88,y=techo+base-altura(x,z)
    b.box('solid',0xf1f0e6,x,y+1.15,z,10.38,2.3,8.8)
    b.box('glass',0x627772,x,y+.98,z+4.44,7.7,1.51,.11)
  }
}

function calleArboladaOnce94(b,n){
  const P=(x,z,y)=>[x,y,z+.006*(x-598)]
  for(const [a,e] of [[574.45,586.94],[588.24,601.47],[603.54,619.29]]){
    b.face('pavers',[P(a,-345.68,.268),P(e,-345.68,.268),P(e,-347.68,.268),P(a,-347.68,.268)],
      0xb7a791,[0,0,(e-a)*.6,0,(e-a)*.6,1.2,0,1.2])
    b.box('clay',0xb18e78,...P((a+e)*.5,-347.91,.515),e-a,.47,.78,-.006)
    b.box('grass',0x79885b,...P((a+e)*.5,-347.91,.781),e-a-.18,.13,.57,-.006)
    for(let x=a+.26;x<e-.2;x+=n===2?.63:1.24){
      b.rod('solid',0x6b7f52,P(x,-347.91,.80),P(x+.04,-347.88,1.06+.09*Math.sin(x)),.229,.169,7)
      if(n===2&&Math.sin(x*2.73)>.08)b.rod('solid',0xcab05a,P(x,-347.80,1.01),P(x+.045,-347.82,1.14),.038,.058,6)
    }
  }
  for(const [a,e] of [[582.1,589.4],[590.4,596.58],[599.2,608.31]]){
    b.face('grass',[P(a,-328.11,.193),P(e,-328.11,.193),P(e,-329.98,.193),P(a,-329.98,.193)],0x7d8e57)
    for(let x=a+.21;x<e-.16;x+=n===2?.42:.82){
      const z=-329.0+.35*Math.sin(x*2.5)
      for(let j=0;j<(n===2?4:2);j++){
        const a=j*2.4,u=Math.cos(a),v=Math.sin(a)
        const A=(s,d,y)=>P(x+s*u+d*v,z+s*v-d*u,y)
        const hoja=[A(0,-.044,.21),A(.31,-.07,.52),A(.47,0,.44),A(.33,.07,.50)]
        b.face('solid',hoja,j%2?0x627c4e:0x719057)
        b.face('solid',[...hoja].reverse(),j%2?0x627c4e:0x719057)
      }
    }
  }
  if(n!==2)return
  b.box('solid',0xa8946c,...P(603.25,-328.44,.285),.93,.20,.58,.11)
  for(const [x,z] of [[594.07,-329.44],[615.54,-346.02]]){
    b.rod('cement',0x787f76,P(x,z,.19),P(x,z,6.27),.059,.032,8)
    b.rod('solid',0x838b80,P(x,z,6.27),P(x,z-.85,6.56),.033,.023,7)
    b.box('solid',0x747b71,...P(x,z-.94,6.52),.23,.10,.39)
  }
}

function pavimentoChicoOnce94(b,n){
  const P=(x,z,y)=>[x,y,z+.005*(x-598)]
  const paño=(x,X,z,Z,y,c)=>b.face('pavers',[P(x,z,y),P(X,z,y),P(X,Z,y),P(x,Z,y)],c,
    [0,0,(X-x)*.59,0,(X-x)*.59,(z-Z)*.62,0,(z-Z)*.62])
  for(const [a,e,g] of [[579.4,594.4,-344.81],[595.0,608.7,-344.81],[610.2,623.55,-344.81],
    [579.4,599.6,-310.90],[601.8,619.2,-311.07]]){
    paño(a,e,g,g-.92,.301,0xb48e7b)
    paño(a,e,g-.94,g-2.31,.302,0xa6a6a0)
    paño(a,e,g-2.32,g-2.76,.301,0xb29380)
  }
  // Sur: guía de losetas junto a la zona de servicio.
  paño(580.0,619.4,-311.75,-312.02,.313,0xbca873)
  for(let x=598.76;x<605.03;x+=n===2?.112:.224){
    const y=.309
    b.face('solid',[P(x,-348.18,y),P(x+.032,-348.18,y),P(x+.032,-345.28,y),P(x,-345.28,y)],0x92928c)
  }
  function flecha(x,z,s){
    const q=(a,d)=>P(x+s*a,z+d,.129)
    const v=[q(-2.01,-.098),q(.70,-.098),q(.70,.098),q(-2.01,.098)]
    const p=[q(.56,-.36),q(1.44,0),q(.56,.36)]
    b.face('paint',s>0?v.reverse():v,0xe0ddd0)
    b.face('paint',s>0?p.reverse():p,0xe0ddd0)
  }
  flecha(583.60,-337.06,-1)
  flecha(626.88,-320.72,1)
  if(n!==2)return
  const x=565.20,z=-330.31
  b.rod('solid',0xc3a54a,P(x,z,.26),P(x,z,5.66),.061,.040,8)
  b.rod('solid',0xc3a54a,P(x,z,5.66),P(x,z-2.52,5.67),.042,.033,8)
  for(const y of [.44,.78,1.10])
    b.rod('solid',0x464840,P(x,z,y),P(x,z,y+.13),.064,.062,8)
  b.rod('cement',0x777c71,P(608.21,-312.45,.298),P(608.21,-312.45,.315),.262,.261,14)
  b.rod('cement',0x9c9889,P(608.21,-312.45,.315),P(608.21,-312.45,.327),.216,.216,14)
  b.box('cement',0xa3a196,...P(595.81,-328.26,.251),.47,.087,.34,.14)
  const arbol=[604.6,-328.99]
  for(const dx of [-.40,.40])for(const d of [-.40,.40])
    b.rod('solid',0x867352,P(arbol[0]+dx,arbol[1]+d,.22),P(arbol[0]+dx,arbol[1]+d,.98),.025,.025,7)
  for(const d of [-.40,.40]){
    b.rod('solid',0x97845e,P(arbol[0]-.4,arbol[1]+d,.72),P(arbol[0]+.4,arbol[1]+d,.72),.025,.025,7)
    b.rod('solid',0x97845e,P(arbol[0]+d,arbol[1]-.4,.72),P(arbol[0]+d,arbol[1]+.4,.72),.025,.025,7)
  }
}

function logotipoPavillon94(b,T,mats,vertices,podio){
  const clave=podio?'nhRoyalPavillon94':'nhHotelsPavillon94'
  if(!mats[clave]&&typeof document!=='undefined'){
    const atlas=document.createElement('canvas')
    atlas.width=podio?768:384
    atlas.height=256
    const g=atlas.getContext('2d')
    g.fillStyle='#f1eee3'
    g.textAlign='center'
    g.textBaseline='middle'
    if(podio){
      g.font='600 73px Arial, sans-serif'
      g.fillText('NH ROYAL PAVILLON',384,132,712)
    }else{
      g.font='bold 154px Arial, sans-serif'
      g.fillText('nH',192,91,339)
      g.font='600 57px Arial, sans-serif'
      g.fillText('H O T E L S',192,205,318)
    }
    const mapa=new T.CanvasTexture(atlas)
    mapa.colorSpace=T.SRGBColorSpace
    mapa.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map:mapa,alphaTest:.43})
  }
  if(mats[clave])b.face(clave,vertices,0xffffff,[1,0,1,1,0,1,0,0])
}

function vitrinaKolber94(b,[,,,ring],n,altura,T,mats){
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,z,y)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.9)),z]
  const piedra=0xe1d6bf,cobre=0xae7659,techo=7.01
  for(let i=0;i<ring.length;i++){
    const j=(i+signo+ring.length)%ring.length
    const [x,z]=ring[i],[X,Z]=ring[j],l=Math.hypot(X-x,Z-z)
    if(l<.06)continue
    const u=(X-x)/l,v=(Z-z)/l,p=(s,y,d)=>P(x+s*u+v*d,z+s*v-u*d,y)
    const paño=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
      [a*.49,y*.49,a*.49,h*.49,e*.49,h*.49,e*.49,y*.49])
    const calle=u<-.40
    paño('cement',piedra,0,l,-.34,techo)
    for(let y=.26;y<techo-.01;y+=.78)
      paño('solid',0xbfb49d,0,l,y,y+.015,.034)
    if(n===2)for(let a=.55;a<l-.05;a+=1.38)
      paño('solid',0xbdb39e,a,a+.015,.28,techo-.12,.035)
    for(const y of [.83,3.88])for(let j=0;j<(calle?3:2);j++){
      const a=calle?l*(.26+j*.224):l*(.12+j*.43),e=a+l*(calle?.176:.34)
      paño('solid',cobre,a-.12,e+.12,y-.11,y+1.75,.055)
      paño('glass',0x5b6b65,a,e,y,y+1.62,.079)
      if(y<1)paño('solid',0xc7ab87,a,e,y-.061,y+.38,.086)
      if(n===2)paño('solid',0x6d624f,(a+e)*.5-.024,(a+e)*.5+.024,y+.10,y+1.60,.094)
    }
    if(!calle)continue
    const a=l*.752,e=l*.987,y=1.75,h=6.48
    paño('solid',0xb55c32,a,e,y,h,.076)
    const clave='kolberChico94'
    if(!mats[clave]&&typeof document!=='undefined'){
      const atlas=document.createElement('canvas')
      atlas.width=384
      atlas.height=512
      const g=atlas.getContext('2d')
      g.fillStyle='#292926'
      // Silueta basada en la descripción observada, sin atribuir detalles ilegibles.
      g.beginPath()
      g.moveTo(189,53);g.lineTo(314,161);g.lineTo(190,270);g.lineTo(64,162);g.closePath();g.fill()
      g.fillStyle='#b65c32'
      g.font='italic 900 143px Arial, sans-serif'
      g.textAlign='center'
      g.textBaseline='middle'
      g.fillText('K',188,156,138)
      g.fillStyle='#251f1d'
      g.font='bold 76px Arial, sans-serif'
      g.fillText('KOLBER',192,358,343)
      const mapa=new T.CanvasTexture(atlas)
      mapa.colorSpace=T.SRGBColorSpace
      mapa.anisotropy=4
      mats[clave]=new T.MeshBasicMaterial({map:mapa,alphaTest:.45})
    }
    if(mats[clave])b.face(clave,[p(a+.08,y+.14,.086),p(a+.08,h-.14,.086),p(e-.08,h-.14,.086),p(e-.08,y+.14,.086)],
      0xffffff,[1,0,1,1,0,1,0,0])
    const A=l*.22,E=l*.65
    b.face('glass',[p(A,techo+.82,.09),p(A,techo+.60,1.16),p(E,techo+.60,1.16),p(E,techo+.82,.09)],0x536562)
    paño('cement',piedra,A-.08,E+.08,techo+.14,techo+.53,1.16)
    paño('solid',0x555e59,A,E,techo+.56,techo+.65,1.17)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(...ring[i],techo)),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0xb0aea0)
  }
}

function plazaKolberYPavillon94(b,n,T,mats){
  const P=(x,z,y)=>[x,y,z+.004*(x-566)]
  b.face('pavers',[P(554.9,-344.88,.294),P(576.66,-344.88,.294),P(576.66,-350.11,.294),P(554.9,-350.11,.294)],
    0xaaa99d,[0,0,12.7,0,12.7,3.08,0,3.08])
  b.face('pavers',[P(555.2,-350.09,.309),P(575.11,-350.09,.309),P(575.11,-352.87,.309),P(555.2,-352.87,.309)],
    0xe6e1d3,[0,1,12,1,12,0,0,0])
  for(let x=556.35;x<575.32;x+=2.22){
    const e=Math.min(x+1.17,576.6)
    b.face('pavers',[P(x,-345.19,.300),P(x+.21,-345.19,.300),P(e+.21,-349.83,.300),P(e,-349.83,.300)],
      0xcdcabd,[0,0,.14,0,.14,2.6,0,2.6])
  }
  for(const [a,e,z] of [[556.17,559.71,-347.05],[571.54,575.13,-348.12]]){
    b.box('cement',0xa19e8d,...P((a+e)*.5,z,.39),e-a,.33,1.12,-.004)
    b.box('pavers',0xd3cfc0,...P((a+e)*.5,z,.579),e-a-.11,.074,1.0,-.004)
    for(let x=a+.31;x<e-.14;x+=n===2?.69:1.25)
      for(let j=0;j<4;j++){
        const t=j*1.57,Q=(s,y)=>P(x+Math.cos(t)*s,z+Math.sin(t)*s,y)
        const hoja=[Q(.01,.57),Q(.34,.80),Q(.39,.86),Q(.19,.83)]
        b.face('solid',hoja,0x789171)
        b.face('solid',[...hoja].reverse(),0x789171)
      }
  }
  for(let j=0;j<4;j++)
    b.box('cement',0xbdb6a2,...P(585.53,-346.59-j*.51,.31+j*.105),6.1,.15,.52,-.004)
  for(const x of [582.65,588.48]){
    b.rod('solid',0x787f76,P(x,-346.37,.31),P(x,-346.37,1.02),.033,.030,7)
    b.rod('solid',0x787f76,P(x,-348.32,.63),P(x,-348.32,1.43),.033,.030,7)
    b.rod('solid',0x787f76,P(x,-346.37,1.02),P(x,-348.32,1.43),.029,.029,7)
  }
  const z=-308.78
  b.box('cement',0xd8c9af,...P(575.3,z+.81,1.78),11.72,3.15,2.43,-.004)
  b.box('cement',0xe1d4bd,...P(575.3,z+.74,3.39),12.05,.21,2.64,-.004)
  for(const x of [571.0,579.95])b.box('glass',0x596b64,...P(x,z-.418,1.46),1.52,2.11,.079,-.004)
  logotipoPavillon94(b,T,mats,[P(570.91,z-.538,2.39),P(570.91,z-.538,3.25),
    P(579.31,z-.538,3.25),P(579.31,z-.538,2.39)],true)
  if(n!==2)return
  for(const x of [562.93,569.98,580.62]){
    b.box('cement',0x9c9b8d,...P(x,-311.20,.34),2.10,.27,.78)
    for(let j=-1;j<=1;j++)b.rod('solid',0x566e4e,P(x+j*.58,-311.18,.43),P(x+j*.58,-311.20,1.01),.25,.11,8)
  }
  for(const [x,z,h] of [[558.9,-351.35,.83],[563.2,-351.49,.68],[565.4,-351.38,.71],[574.5,-351.59,.64]]){
    b.rod('solid',0x5d7653,P(x,z,.35),P(x+.04,z,h+.27),.25,.12,8)
    b.rod('solid',0x718a60,P(x+.04,z,h+.15),P(x+.06,z,h+.48),.14,.045,7)
  }
  for(const x of [565.3,567.2,570.8,572.8,575.9,577.3]){
    b.rod('solid',0x5b714e,P(x,-326.11,.22),P(x+.05,-326.11,.68),.025,.020,6)
    b.rod('solid',0x9992b4,P(x+.05,-326.11,.67),P(x+.06,-326.11,.82),.064,.051,8)
  }
  b.box('solid',0x543e38,...P(579.25,-348.65,.90),.47,1.48,.20)
  b.box('solid',0x803d37,...P(579.25,-348.65,1.44),.47,.33,.20)
}

function hotelYPizzeriaOnceA94(b,n,altura,T,mats){
  const hotel='HolidayInnExpress94',pizza='Carpaneto94'
  if(mats&&typeof document!=='undefined'){
    for(const clave of [hotel,pizza]){
      if(mats[clave])continue
      const canvas=document.createElement('canvas')
      canvas.width=1024
      canvas.height=192
      const g=canvas.getContext('2d')
      g.fillStyle=clave===hotel?'#35464a':'#323431'
      g.fillRect(0,0,1024,192)
      g.textAlign='center'
      g.textBaseline='middle'
      if(clave===hotel){
        g.fillStyle='#609f49'
        g.beginPath()
        g.roundRect(24,23,146,146,21)
        g.fill()
        g.fillStyle='#f7f8ed'
        g.font='italic 700 121px Georgia, serif'
        g.fillText('H',98,100,133)
        g.font='italic 600 89px Arial, sans-serif'
        g.fillText('Holiday Inn',433,97,482)
        g.fillStyle='#b4e2a0'
        g.font='600 72px Arial, sans-serif'
        g.fillText('Express',825,99,340)
      }else{
        g.fillStyle='#f1ebe0'
        g.font='600 50px Georgia, serif'
        g.fillText('PIZZERIA',512,46,930)
        g.font='600 110px Georgia, serif'
        g.fillText('CARPANETO',512,124,933)
      }
      const map=new T.CanvasTexture(canvas)
      map.colorSpace=T.SRGBColorSpace
      map.anisotropy=4
      mats[clave]=new T.MeshBasicMaterial({map})
    }
  }
  const rotulo=(clave,A,E,y,h)=>{
    const base=altura((A[0]+E[0])*.5,(A[1]+E[1])*.5)
    const p=([x,z],y)=>[x,y+base-altura(x,z),z]
    b.face(mats?.[clave]?clave:'solid',[p(A,y),p(A,h),p(E,h),p(E,y)],mats?.[clave]?0xffffff:0x35464a,
      [1,0,1,1,0,1,0,0])
  }
  const x=512.45,z=-351.16
  b.box('glass',0x637772,x,3.59,z+.57,15.91,.17,1.04)
  b.box('solid',0x35464a,x,3.75,z+.98,13.06,.89,.103)
  rotulo(hotel,[518.74,z+1.041],[506.08,z+1.041],3.33,4.16)
  b.box('solid',0x323431,525.22,2.84,-357.93,.29,.97,7.12)
  rotulo(pizza,[525.376,-361.26],[525.376,-354.61],2.39,3.30)
  const zObra=-347.92
  for(const [a,e] of [[508.66,514.2],[514.4,521.45]]){
    b.box('solid',0x3f6586,(a+e)*.5,.89,zObra,e-a,1.39,.09)
    if(n===2)for(let x=a+.30;x<e;x+=.79)
      b.box('solid',0x486f92,x,.90,zObra+.05,.018,1.39,.024)
  }
  for(const [x,bandas] of [[522.06,[[0xd6af45,.50],[0x395c91,.25],[0xa54743,.25]]],
    [523.29,[[0xe4e2d7,1]]],[524.55,[[0x557751,.34],[0xe2e0d5,.33],[0xa44844,.33]]]]){
    const z=-349.07
    b.rod('steel',0xb2b8af,[x,.21,z],[x,5.57,z],.025,.019,7)
    let u=0
    for(const [color,parte] of bandas){
      const a=u,e=u+parte;u=e
      const vertical=bandas.length!==3||bandas[0][1]!==.50
      const s=vertical?a:0,t=vertical?e:1,y=vertical?5.20:5.20-a*.63,h=vertical?4.57:5.20-e*.63
      const v=[[x+s,y,z],[x+t,y,z+.08*t],[x+t,h,z+.08*t],[x+s,h,z]]
      b.face('solid',v,color)
      b.face('solid',[...v].reverse(),color)
      if(x===524.55&&color===0xe2e0d5){
        const material='banderaMexicoOnceA94'
        if(!mats[material]&&typeof document!=='undefined'){
          const mapa=document.createElement('canvas')
          mapa.width=128
          mapa.height=192
          const g=mapa.getContext('2d')
          g.fillStyle='#e2e0d5';g.fillRect(0,0,128,192)
          g.strokeStyle='#63774b';g.lineWidth=7;g.beginPath()
          g.ellipse(64,105,37,28,.18,.20,Math.PI*.96);g.stroke()
          g.fillStyle='#785b36';g.beginPath()
          g.moveTo(58,105);g.lineTo(48,77);g.lineTo(52,53);g.lineTo(76,73);g.lineTo(96,72)
          g.lineTo(77,88);g.lineTo(66,115);g.closePath();g.fill()
          g.fillStyle='#64734d';g.fillRect(56,109,13,20)
          const tex=new T.CanvasTexture(mapa)
          tex.colorSpace=T.SRGBColorSpace
          mats[material]=new T.MeshBasicMaterial({map:tex,side:T.DoubleSide})
        }
        if(mats[material])for(const d of [-.008,.008])
          b.face(material,v.map(([x,y,z])=>[x,y,z+d]),0xffffff,[0,1,1,1,1,0,0,0])
      }
    }
  }
}

function romboOnceA94(b,n){
  const x=515.3,z=-308.16
  b.box('solid',0x424948,513.82,4.12,z+.04,15.10,1.46,.135)
  const P=(s,y,d=0)=>[x+s,y,z-.042+d]
  const rombo=(a,e,c)=>{
    const fuera=[P(0,4.10+a),P(a*.72,4.10),P(0,4.10-a),P(-a*.72,4.10)]
    const dentro=[P(0,4.10+e),P(e*.72,4.10),P(0,4.10-e),P(-e*.72,4.10)]
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      b.face('solid',[fuera[i],fuera[j],dentro[j],dentro[i]],c)
      b.face('solid',[dentro[i],dentro[j],fuera[j],fuera[i]],c)
    }
  }
  rombo(.51,.43,0xefeee5)
  rombo(.37,.32,0xdfe1d9)
  if(n===2)b.box('solid',0xd6d6c8,517.05,3.99,z-.067,.47,.29,.036)
}

function antejardinHotelOnceA94(b,n,altura){
  const x=511.01,z=-349.26,base=altura(x,z)
  const P=(a,h,d)=>[x+a,h+base-altura(x+a,z+d),z+d]
  for(let k=0;k<4;k++)
    b.box('cement',0xb9b8ab,...P(0,.21+k*.092,-k*.30),3.38,.16,.34)
  for(const a of [-1.73,1.73]){
    for(const [h,d] of [[.27,.17],[.51,-.44],[.63,-.93]])
      b.rod('solid',0x444c49,P(a,h,d),P(a,h+.85,d),.027,.025,8)
    b.rod('solid',0x444c49,P(a,1.12,.17),P(a,1.48,-.93),.025,.025,8)
  }
  b.box('cement',0xd3d1c4,...P(-4.76,.62,.06),1.52,.15,.43)
  for(const a of [-5.34,-4.20])b.box('cement',0xc5c2b7,...P(a,.33,.06),.13,.51,.34)
  if(n===2)for(const a of [-2.47,2.49]){
    b.rod('cement',0x939386,P(a,.23,-.79),P(a,.88,-.79),.227,.286,11)
    b.rod('solid',0x64764e,P(a,.79,-.79),P(a,1.71,-.79),.265,.090,9)
  }
}

function terrazasArboladasCupertino94(b,id,alto,base,altura,n,arcilla){
  const retiros=id===258369988?[[441.5,-296.7,16.31,12.4],[449.04,-282.65,7.8,7.5]]:
    id===1824166157?[[467.6,-293.1,11.1,10.7]]:[[484.4,-286.9,10.1,9.0]]
  for(const [x,z,a,d] of retiros){
    const y=alto+base-altura(x,z)
    b.box('clay',arcilla,x,y+.64,z,a,1.26,d)
    b.box('cement',0xb3ada0,x,y+1.30,z,a+.12,.087,d+.20)
    if(n===2)for(let u=x-a*.43;u<x+a*.45;u+=1.32){
      b.box('clay',arcilla,u,y+.21,z-d*.61,.83,.40,.52)
      b.rod('solid',0x71805a,[u,y+.41,z-d*.61],[u+.047,y+.79,z-d*.61],.195,.134,7)
    }
  }
}

function jardinNorteCupertino94(b,n){
  const Z=x=>-343.18+.003*(x-461)
  for(const [a,e] of [[441.21,450.09],[451.44,465.92],[467.82,474.66]]){
    const x=(a+e)*.5,z=Z(x)
    b.box('cement',0xa6a49b,x,.26,z,e-a,.26,.83,-.003)
    b.box('grass',0x687d55,x,.406,z-.01,e-a-.07,.067,.72,-.003)
    for(let u=a+.26;u<e-.16;u+=n===2?.36:.71)
      b.rod('solid',0x687d56,[u,.40,Z(u)],[u+.023,.60+.05*Math.cos(u*3.9),Z(u)-.055],.19,.185,7)
  }
  for(const [a,e] of [[442.06,452.03],[452.42,466.18],[466.59,473.81]]){
    const z=-344.86
    b.face('solid',[[a,.288,z+.13],[e,.288,z+.13],[e,.288,z-.14],[a,.288,z-.14]],0xc4a24e)
    if(n===2)for(let x=a+.06;x<e-.10;x+=.27)
      b.box('solid',0xd2b462,x,.290,z,.105,.012,.186)
  }
}

function fachadasHotelOnceA94(b,[id,pisosCatastro,,ring],altura,n,T){
  const hotel=id===2083652275,exhibicion=id===850341424
  const norte=id===1872017430,sur=[1824166157,258369988,208312632].includes(id)
  const pisos=hotel?13:pisosCatastro,paso=hotel?3.28:3.54,techo=pisos*paso+.38
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,z,y)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/4.12)),z]
  const arcilla=norte?0xb5846b:sur?0xcd987c:0xbc8e72
  for(let i=0;i<ring.length;i++){
    const j=(i+signo+ring.length)%ring.length,[x,z]=ring[i],[X,Z]=ring[j]
    const l=Math.hypot(X-x,Z-z)
    if(l<.065)continue
    const u=(X-x)/l,v=(Z-z)/l,p=(s,y,d)=>P(x+s*u+d*v,z+s*v-d*u,y)
    const paño=(m,c,a,e,y,h,d=0)=>{
      if(e<=a||h<=y)return
      b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,[a*.58,y*.58,a*.58,h*.58,e*.58,h*.58,e*.58,y*.58])
    }
    const calle=exhibicion?u>.50:u<-.47
    if(exhibicion){
      paño('solid',0x545d5a,0,l,-.29,techo)
      if(l>3.45){
        paño('glass',0x4b6963,.14,l-.16,.42,3.24,.043)
        paño('solid',0x515d57,.08,l-.08,3.19,3.77,.084)
        paño('glass',0x54716b,.15,l-.16,4.47,6.62,.049)
        for(let x=.33;x<l-.23;x+=n===2?1.38:2.77){
          paño('solid',0x6d7770,x,x+.051,.43,3.25,.054)
          paño('solid',0x6d7770,x,x+.047,4.51,6.59,.061)
        }
      }
      if(calle&&l>10){
        b.face('solid',[p(.01,3.43,.115),p(.01,3.46,1.02),p(l-.02,3.46,1.02),p(l-.02,3.43,.115)],0x525c57)
        paño('solid',0x454d49,0,l,3.33,3.51,1.022)
      }
      continue
    }
    const ladrillo=!hotel||(!calle&&Math.abs(v)>.5&&x>519)
    const color=ladrillo?arcilla:0x899893
    paño(ladrillo?'clay':'solid',color,0,l,-.31,techo)
    if(l<2.38)continue
    if(hotel)paño('glass',0x536460,.17,l-.15,.42,3.29,.064)
    if(norte&&calle&&l>8){
      paño('cement',0x85786c,0,l,.14,.54,.038)
      for(const [a,e] of [[.23,l*.32],[l*.37,l*.67],[l*.73,l-.24]]){
        paño('solid',0x574539,a,e,.40,2.95,.060)
        for(let s=a+.12;s<e-.13;s+=n===2?.17:.34)
          paño('solid',0x836c56,s,s+.091,.42,2.92,.071)
        paño('cement',0xaba395,a-.07,e+.08,2.92,3.16,.133)
      }
      b.face('cement',[p(l-.06,.31,.07),p(l-.06,.19,2.07),p(.06,.19,2.07),p(.06,.31,.07)],0x9b9589)
    }
    if(sur&&u>.48&&l>8){
      paño('clay',arcilla,0,l,.22,.93,1.06)
      paño('cement',0xa49a8b,0,l,.91,1.04,1.10)
    }
    for(let k=hotel?1:0;k<pisos;k++){
      const y=.54+k*paso
      const A=.13,E=l-.15
      if(ladrillo){
        if(norte&&calle&&l>8&&k===0)continue
        if((norte&&calle||sur&&u>.48)&&l>3.75){
          paño('cement',0xb9afa4,0,l,y-.30,y-.082,.22)
          const divisiones=Math.max(2,Math.round(l/3.0)),ancho=l/divisiones
          for(let j=0;j<divisiones;j++){
            const a=j*ancho+.21,e=(j+1)*ancho-.26
            paño('solid',0x67625a,a-.049,e+.046,y+.28,y+2.12,.047)
            if(norte&&k){
              const d=.288,h=y+2.17
              const c=0x737c73
              b.face('cement',[p(a,y+.27,.028),p(a,h,.028),p(a,h,d),p(a,y+.27,d)],c)
              b.face('cement',[p(e,y+.27,d),p(e,h,d),p(e,h,.028),p(e,y+.27,.028)],c)
              b.face('cement',[p(a,h,d),p(a,h,.028),p(e,h,.028),p(e,h,d)],c)
              paño('solid',0x626964,a-.025,e+.025,y+.22,y+.29,d+.016)
              paño('glass',0x465853,a+.055,e-.054,y+.31,h-.058,d+.006)
            }else paño('glass',0x576c67,a+.028,e-.028,y+.34,y+2.055,.068)
            const m=(a+e)*.5,d=norte&&k?.306:.084
            paño('solid',0x6f7671,m-.026,m+.026,y+.35,y+2.08,d)
            if(sur&&k&&j%3!==1&&!(id===258369988&&k===pisos-1&&j%2)){
              const izq=a+.042,der=e-.037,salida=k%2?1.32:1.10
              b.face('cement',[p(der,y-.075,.047),p(der,y-.075,salida),p(izq,y-.075,salida),p(izq,y-.075,.047)],0xbeafa0)
              paño('cement',0xbeafa0,izq,der,y-.205,y-.075,salida)
              paño('glass',0x788f8c,izq,der,y-.074,y+.62,salida+.016)
              paño('solid',0x656f68,izq,der,y+.60,y+.64,salida+.028)
              if(n===2){
                for(const x of [izq,der]){
                  const cara=[p(x,y-.074,.061),p(x,y+.60,.061),p(x,y+.60,salida),p(x,y-.074,salida)]
                  b.face('glass',x===izq?cara:cara.reverse(),0x79918e)
                }
                if(k>3&&j%2===0){
                  paño('clay',arcilla,izq+.27,der-.21,y-.068,y+.24,salida-.068)
                  b.rod('solid',0x74825c,p(m,y+.20,salida-.27),p(m+.05,y+.56,salida-.25),.18,.15,7)
                }
              }
            }
          }
          continue
        }
        paño('glass',0x596965,A,E,y+.34,y+2.10,.037)
        if(n===2)for(let x=A+.28;x<E-.08;x+=1.44)
          paño('solid',0x848d82,x-.027,x+.027,y+.35,y+2.10,.048)
      }else{
        paño('glass',0x557f73,A,E,y+.23,y+2.70,.058)
        paño('cement',0xb3b7ac,0,l,y-.13,y+.21,.095)
        for(let x=.19;x<l-.14;x+=n===2?1.26:2.52)
          paño('steel',0x919f96,x-.032,x+.032,y+.217,y+2.70,.076)
      }
    }
    paño('cement',hotel?0xc0c2b8:0xacaea3,0,l,techo-.18,techo+.18,hotel?.205:.123)
    if(hotel&&calle){
      const c=0xadb2a8
      paño('cement',c,.055,.285,3.31,techo-.07,.207)
      paño('cement',c,l-.285,l-.052,3.31,techo-.07,.207)
      paño('cement',c,.10,l-.10,techo-.34,techo+.105,.231)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(...ring[i],techo)),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,hotel?0xa4a89e:0x90938a)
  }
  if(sur)terrazasArboladasCupertino94(b,id,techo,base,altura,n,arcilla)
  if(!hotel&&!exhibicion&&!sur&&!norte){
    for(const [x,z] of [[506.7,-283.8],[519.16,-281.99]]){
      const y=techo+base-altura(x,z)
      b.rod('solid',0x939a90,[x,y,z],[x,y+1.25,z],.042,.036,7)
      if(n===2)b.rod('solid',0xb2b4a8,[x,y+1.14,z],[x+.26,y+1.51,z+.26],.312,.070,13)
    }
  }
}

function franjaHolidayOnceA94(b,n){
  const P=(x,z,y)=>[x,y,z-.0017*(x-522)]
  for(const [a,e] of [[493.93,503.75],[505.67,513.34],[514.56,523.46]]){
    b.face('grass',[P(a,-343.05,.283),P(e,-343.05,.283),P(e,-344.55,.283),P(a,-344.55,.283)],
      0x849465,[0,0,(e-a)*.58,0,(e-a)*.58,.89,0,.89])
    b.box('grass',0x72845b,...P((a+e)*.5,-344.21,.63),e-a,.54,.66,.002)
    if(n===2)for(let x=a+.26;x<e-.16;x+=.53)
      b.rod('solid',0x7c8b5f,P(x,-344.17,.72),P(x+.07,-344.26,1.02+.067*Math.sin(x)),.228,.198,7)
  }
  for(const [a,e] of [[497.0,506.1],[506.1,514.21]]){
    b.face('pavers',[P(a,-342.61,.289),P(e,-342.61,.289),P(e,-343.00,.289),P(a,-343.00,.289)],0xb8a36d,
      [0,0,(e-a)*.64,0,(e-a)*.64,.25,0,.25])
    b.face('paint',[P(a,-342.28,.115),P(e,-342.28,.115),P(e,-342.36,.115),P(a,-342.36,.115)],0xcaa846)
  }
  const x=519.72,z=-344.1
  b.rod('solid',0xb04d43,P(x,z,.21),P(x,z,.88),.129,.124,9)
  b.rod('solid',0xb54f43,P(x,z,.88),P(x,z,1.04),.149,.092,9)
  for(const d of [-1,1])b.rod('solid',0xa7453c,P(x,z,.68),P(x+d*.192,z,.68),.059,.060,8)
  b.rod('cement',0x8b9289,P(505.68,-342.95,.26),P(505.68,-342.95,6.67),.061,.035,8)
  b.rod('solid',0x7e877d,P(505.68,-342.95,6.63),P(505.78,-341.88,6.92),.036,.024,8)
  b.box('solid',0x757e73,...P(505.82,-341.71,6.89),.21,.095,.39)
  if(n!==2)return
  b.box('solid',0x50584f,...P(508.35,-344.84,1.37),.89,2.04,.147,.002)
  b.box('solid',0xcbac5c,...P(508.35,-344.76,1.44),.78,1.69,.018,.002)
  b.box('solid',0xb79955,...P(508.35,-344.73,1.01),.49,.10,.019,.002)
  for(const x of [518.58,522.3,525.63])b.rod('solid',0x757e72,P(x,-313.64,.28),P(x,-313.64,.91),.063,.055,8)
}

function separadorOnceA94(b,n){
  const P=(x,z,y)=>[x,y,z+.005*(x-520)]
  for(const [a,e] of [[498.0,504.45],[506.07,514.46],[515.9,523.69],[526.24,535.79]]){
    b.face('pavers',[P(a,-330.49,.269),P(e,-330.49,.269),P(e,-331.45,.269),P(a,-331.45,.269)],
      0xb58774,[0,0,(e-a)*.66,0,(e-a)*.66,.64,0,.64])
    const x=(a+e)*.5
    b.face('solid',[P(x-1.09,-327.44,.224),P(x+1.04,-327.44,.224),P(x+1.16,-328.27,.224),P(x-1.21,-328.27,.224)],0xa49475)
    for(let x=a+.23;x<e-.14;x+=n===2?.57:1.14){
      const z=-329.12+.13*Math.cos(x*2.8)
      for(let i=0;i<4;i++){
        const t=i*Math.PI*.5+.5
        const Q=(s,v,y)=>P(x+s*Math.cos(t)-v*Math.sin(t),z+s*Math.sin(t)+v*Math.cos(t),y)
        const hoja=[Q(0,-.03,.21),Q(.24,-.061,.52),Q(.47,0,.38),Q(.27,.068,.51)]
        b.face('solid',hoja,0x668353)
        b.face('solid',[...hoja].reverse(),0x668353)
      }
      if(n===2&&Math.cos(x*2.31)>.20)b.rod('solid',0x9697b3,P(x,z,.26),P(x+.038,z,.81),.021,.040,7)
    }
  }
}

function accesoComparteOnceA94(b,n,altura){
  const x=492.13,z=-307.84,y=altura(492.1,-306.9)-altura(x,z)
  b.box('cement',0x666862,x,y+1.40,z+.48,2.61,2.91,1.01,-.010)
  b.box('solid',0x3e4440,x,y+1.33,z-.084,2.27,2.27,.103,-.010)
  b.box('solid',0xa5a397,x,y+2.61,z-.148,1.09,.22,.085,-.010)
  if(n===2)for(let h=.29;h<2.43;h+=.083)
    b.box('solid',0x535952,x,y+h,z-.147,2.21,.019,.041,-.010)
  const xN=496.34,zN=-351.79
  b.box('cement',0x868b85,xN,1.93,zN,4.78,4.11,3.42,.012)
  b.box('glass',0x52695f,xN,1.42,zN+1.722,2.88,2.75,.074,.012)
  b.box('solid',0x467653,xN-1.94,2.48,zN+1.78,.29,1.54,.071,.012)
  b.box('cement',0xc2c2b5,xN,4.00,zN,4.96,.18,3.59,.012)
  b.box('solid',0xbebcb0,499.28,.59,-348.68,2.51,.16,.62,.012)
  for(const x of [498.36,500.13])
    b.box('cement',0xa8a89d,x,.40,-348.68,.20,.34,.42,.012)
}

function encuentroHotelCalle94(b,n){
  const P=(x,z,y)=>[x,y,z+.009*(x-496)]
  for(const [a,e] of [[479.38,488.82],[489.02,499.36],[499.44,504.32]])
    b.face('pavers',[P(a,-342.67,.297),P(e,-342.67,.297),P(e,-346.38,.297),P(a,-346.38,.297)],
      0xaeb0aa,[0,0,(e-a)*.63,0,(e-a)*.63,2.33,0,2.33])
  for(const [a,e,z,Z] of [[479.6,489.03,-343.0,-343.28],[488.75,489.03,-343.28,-346.18]]){
    b.face('pavers',[P(a,z,.313),P(e,z,.313),P(e,Z,.313),P(a,Z,.313)],0xbba768,
      [0,0,(e-a)*.65,0,(e-a)*.65,(z-Z)*.66,0,(z-Z)*.66])
  }
  for(let j=0;j<7;j++){
    const x=484.21+j*.46
    b.face('paint',[P(x,-346.59,.335),P(x+.26,-346.59,.335),P(x+.26,-347.91,.335),P(x,-347.91,.335)],
      j%2?0xd9d6ca:0xc8b26b)
  }
  for(const x of [497.73,498.21])b.box('clay',0xbc8e72,...P(x,-345.24,.52),.29,.48,.31,-.009)
  for(let j=0;j<3;j++)
    b.box('cement',0xc4c1b6,...P(500.18,-345.86-j*.33,.329+j*.098),3.49,.148,.34,-.009)
  if(n!==2)return
  for(const x of [498.51,501.82]){
    b.rod('solid',0x4c534b,P(x,-345.75,.28),P(x,-345.75,1.04),.031,.027,7)
    b.rod('solid',0x4c534b,P(x,-346.77,.56),P(x,-346.77,1.35),.031,.027,7)
    b.rod('solid',0x4c534b,P(x,-345.75,1.04),P(x,-346.77,1.35),.028,.028,7)
  }
  for(const [x,z] of [[483.61,-344.46],[488.17,-345.26],[500.94,-344.28]]){
    b.rod('cement',0x8d918a,P(x,z,.295),P(x,z,.313),.258,.258,16)
    b.rod('solid',0x646d66,P(x,z,.313),P(x,z,.323),.212,.212,15)
  }
  for(const x of [498.77,502.86]){
    b.rod('cement',0xa2a496,P(x,-347.21,.23),P(x,-347.21,.67),.173,.228,10)
    b.rod('solid',0x728066,P(x,-347.22,.63),P(x+.04,-347.19,1.04),.184,.251,8)
  }
}

function localesCupertino94(b,n,T,mats,altura){
  const zBase=-350.37
  const P=(x,z,y)=>[x,y+altura(458,zBase)-altura(x,z),z]
  for(const [x,e,z,clave,texto,fondo] of [
    [457.92,467.21,zBase,'Cupertino94','cupertino','#efede5'],
    [448.13,453.45,zBase-.082,'Anto94','ANTO','#e4e2d8'],
    [453.64,457.45,zBase-.035,'localVerde94','','#678374']
  ]){
    b.box('glass',0x526762,...P((x+e)*.5,z+.077,1.492),e-x,2.33,.07)
    b.box('solid',0xc6bdb0,...P((x+e)*.5,z+.131,2.935),e-x, .54,.166)
    if(n===2)for(let a=x+.61;a<e-.17;a+=1.34)
      b.rod('steel',0x717972,P(a,z+.137,.39),P(a,z+.137,2.64),.024,.023,7)
    if(mats&&!mats[clave]&&typeof document!=='undefined'){
      const canvas=document.createElement('canvas')
      canvas.width=1024
      canvas.height=160
      const g=canvas.getContext('2d')
      g.fillStyle=fondo
      g.fillRect(0,0,1024,160)
      g.fillStyle='#3e4444'
      g.font=clave==='Cupertino94'?'300 133px Arial, sans-serif':'600 107px Arial, sans-serif'
      g.textAlign=clave==='Anto94'?'left':'center'
      g.textBaseline='middle'
      g.fillText(texto,clave==='Anto94'?64:512,82,920)
      const map=new T.CanvasTexture(canvas)
      map.colorSpace=T.SRGBColorSpace
      map.anisotropy=4
      mats[clave]=new T.MeshBasicMaterial({map})
    }
    if(n===2&&clave==='Anto94'){
      const xV=(x+e)*.5,y=1.66,fondo=z+.130
      const Q=(r,t)=>P(xV+r*Math.cos(t),fondo,y+r*Math.sin(t))
      for(let i=0;i<20;i++){
        const a=i*Math.PI/10,e=a+Math.PI/10
        b.face('solid',[P(xV,fondo,y),Q(a<1.65||a>4.8?.57:.60,a),Q(.59,e)],
          i<6||i>15?0xc3ad9c:i%4===0?0xae816c:0x6f6b65)
      }
    }
    if(n===2&&clave==='localVerde94'){
      for(const [a,c] of [[x+.82,0xa97870],[x+1.52,0xb49b87],[x+2.42,0x65787b],[x+2.93,0x867574]]){
        const F=(dx,y)=>P(a+dx,z+.119,y)
        b.face('solid',[F(.13,1.51),F(.29,1.95),F(-.28,1.98),F(-.14,1.51)],c)
        b.face('solid',[F(.21,.69),F(.13,1.51),F(-.14,1.51),F(-.22,.69)],c)
      }
    }
    if(mats?.[clave])
      b.face(clave,[P(e,z+.22,2.684),P(e,z+.22,3.192),P(x,z+.22,3.192),P(x,z+.22,2.684)],
        0xffffff,[1,0,1,1,0,1,0,0])
  }
}

function jardinFrenteCupertino94(b,n){
  for(const [a,e,z] of [[439.4,446.6,-312.2],[464.8,474.1,-311.8],[480.4,486.0,-313.0]]){
    b.box('cement',0xc1b6a3,(a+e)*.5,.38,z,e-a,.34,.92)
    b.box('grass',0x71845f,(a+e)*.5,.57,z,e-a-.10,.059,.79)
    for(let x=a+.26;x<e-.20;x+=n===2?.41:.81){
      b.rod('solid',0x667b58,[x,.51,z],[x+.035,.76,z+.03],.152,.143,7)
      b.rod('solid',0xb67890,[x+.03,.73,z-.017],[x+.035,.84,z+.03],.057,.058,6)
    }
  }
}

function viviendaYEclektico94(b,[id,pisos,,ring],n,altura,T,mats){
  const comercio=id===1850989635
  const material='clay',muro=0xca967b
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const techo=pisos*3.12+.39
  const P=(x,z,y)=>[x,y+base-altura(x,z),z]
  const clave='Eclektico94'
  if(comercio&&mats&&!mats[clave]&&typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=1024
    canvas.height=160
    const g=canvas.getContext('2d')
    g.fillStyle='#303735'
    g.fillRect(0,0,1024,160)
    g.fillStyle='#f2f0e8'
    g.textAlign='center'
    g.textBaseline='middle'
    g.font='700 109px Arial, sans-serif'
    g.fillText('ECLEKTICO',512,85,923)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  const principal=ring.reduce((mejor,p,i)=>{
    const q=ring[(i+signo+ring.length)%ring.length],ancho=p[0]-q[0]
    return ancho>mejor.ancho&&p[1]>-354&&q[1]>-354?{i,ancho}:mejor
  },{i:-1,ancho:0}).i
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+signo+ring.length)%ring.length]
    const l=Math.hypot(X-x,Z-z)
    if(l<.035)continue
    const u=(X-x)/l,v=(Z-z)/l
    const p=(s,y,d=0)=>P(x+s*u+v*d,z+s*v-u*d,y)
    const cara=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
      [a*.45,y*.45,a*.45,h*.45,e*.45,h*.45,e*.45,y*.45])
    const frente=u<-.55&&z>-354&&Z>-354
    cara(material,muro,0,l,frente&&comercio?3.36:-.23,techo)
    if(l<2.91)continue
    for(let k=frente&&comercio?1:0;k<pisos;k++){
      const y=k*3.12+.53
      cara('solid',0x434d4a,.24,l-.24,y-.051,y+1.71,.032)
      cara('glass',0x5b6e70,.30,l-.28,y,y+1.65,.052)
      for(let a=.66;a<l-.30;a+=n===2?1.15:2.26)
        cara('solid',0x747d75,a-.028,a+.028,y,y+1.65,.065)
      if(comercio&&(k%3===1)){
        for(let a=.64;a<l-1.16;a+=3.24){
          cara('solid',0x899089,a,a+.88,y+.11,y+1.55,.062)
          if(n===2)for(let h=y+.19;h<y+1.53;h+=.102)
            cara('solid',0x777e75,a,a+.88,h,h+.013,.069)
        }
      }
    }
    if(comercio&&frente){
      cara('glass',0x506562,.10,l-.10,.32,2.44,-.34)
      cara(material,muro,0,l,-.21,.26,-.31)
      cara(material,muro,0,l,3.11,3.39,.49)
      for(let x=.21;x<l-.09;x+=n===2?1.13:2.21)
        cara('steel',0x68766f,x-.028,x+.028,.33,2.42,-.32)
      if(i===principal){
        const a=l*.25,e=l*.61,y=2.51,h=2.94,d=-.266
        cara('solid',0x5e635e,.13,a-.25,.28,2.96,-.289)
        cara('cement',0xccae93,e+.14,e+.47,.25,3.13,-.261)
        cara('solid',0x92968f,l-.92,l-.12,.22,2.79,-.272)
        for(let y=.37;y<2.77;y+=.19)
          cara('solid',0x666d66,l-.91,l-.13,y,y+.025,-.258)
        cara('solid',0x303735,a-.06,e+.06,y-.039,h+.042,d)
        b.face(mats?.[clave]?clave:'solid',[p(a,y,d+.012),p(a,h,d+.012),p(e,h,d+.012),p(e,y,d+.012)],
          mats?.[clave]?0xffffff:0x303735,[1,0,1,1,0,1,0,0])
        cara('solid',0x557360,e+.66,e+1.69,y-.085,h-.09,-.249)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(...ring[i],techo)),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x8f9085)
  }
  if(comercio){
    const x=421.6,z=-357.9,y=techo+base-altura(x,z)
    for(const [u,v] of [[-3.2,-1.65],[-3.2,1.65],[3.2,-1.65],[3.2,1.65]])
      b.rod('steel',0x777f78,[x+u,y,z+v],[x+u,y+1.68,z+v],.032,.030,7)
    if(n===2)for(let u=-3.2;u<3.21;u+=.54)
      b.rod('steel',0x7d8379,[x+u,y+1.69,z-1.77],[x+u,y+1.69,z+1.77],.027,.026,6)
  }
}

function bordeCiclorutaGiro94(b,n){
  for(const [a,e] of [[408.9,414.5],[418.3,423.2]]){
    b.box('cement',0xaea493,(a+e)*.5,.35,-312.6,e-a,.25,.22)
    for(const y of [.59,1.55])b.rod('solid',0x3d443c,[a,y,-312.6],[e,y,-312.6],.020,.020,6)
    for(let x=a+.16;x<e-.10;x+=n===2?.22:.43)
      b.rod('solid',0x414840,[x,.45,-312.6],[x,1.62,-312.6],.012,.010,5)
  }
  b.box('solid',0x93564f,415.01,1.07,-312.56,.47,.41,.13)
  for(const [a,e,z,c] of [[412.2,434.0,-348.82,0xab8977],[412.2,434.0,-347.96,0xb6b2a6],
    [412.2,434.0,-347.40,0x92938a],[412.2,434.0,-346.54,0xc4bfb4]]){
    b.face('pavers',[[a,.244,z+.53],[e,.244,z+.53],[e,.244,z],[a,.244,z]],c,[a*.71,.38,e*.71,.38,e*.71,0,a*.71,0])
  }
  for(const [a,e,z] of [[388.9,397.3,-344.94],[419.1,429.8,-345.22]]){
    b.box('grass',0x778660,(a+e)*.5,.255,z,e-a,.067,.71)
    if(n===2)for(let x=a+.31;x<e-.17;x+=.46)
      b.rod('solid',0x71835e,[x,.27,z],[x+.047,.62,z+.023],.072,.089,7)
  }
  b.rod('solid',0xa04572,[395.21,.24,-344.21],[395.21,.68,-344.21],.102,.091,8)
  b.rod('steel',0x767d73,[395.21,.68,-344.21],[395.21,6.77,-344.21],.073,.047,8)
  b.rod('steel',0x767d73,[395.21,6.70,-344.21],[395.10,6.98,-343.17],.041,.032,7)
}

function letreroKarenTrece94(T,mats,clave){
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=1024
    c.height=512
    const g=c.getContext('2d')
    if(clave==='KarenTrece94'){
      g.strokeStyle='#ed8942'
      g.fillStyle='#ed8942'
      g.lineWidth=18
      g.beginPath()
      g.ellipse(511,254,447,183,-.13,0,Math.PI*2)
      g.stroke()
      g.font='italic 700 178px Georgia, serif'
      g.textAlign='center'
      g.fillText("Karen’s",516,282,832)
      g.font='italic 700 79px Georgia, serif'
      g.fillText('Pizza',705,364,288)
    }else{
      g.fillStyle='#181a1b';g.fillRect(0,0,1024,512)
      g.fillStyle='#e5e4dd';g.fillRect(286,54,684,404)
      g.fillStyle='#a90613';g.fillRect(85,105,39,300);g.fillRect(205,105,39,300)
      g.fillStyle='#e21d2b';g.beginPath()
      g.moveTo(85,105);g.lineTo(128,105);g.lineTo(244,405);g.lineTo(201,405)
      g.closePath();g.fill()
      g.fillStyle='#282826'
      g.font='800 60px Arial, sans-serif'
      g.textAlign='center'
      g.fillText('MONSTRUO',628,235,584)
      g.font='700 42px Arial, sans-serif'
      g.fillText('ED GEIN',628,318,578)
    }
    const map=new T.CanvasTexture(c)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.42})
  }
  return clave
}

function celosiaTrece94(b,n){
  const x=334.66,z=-288.54
  const P=(a,d,y)=>[x+a,y,z+d]
  const colores=[0xc1bfb2,0xa26759]
  for(let k=0;k<12;k++){
    const y=.23+k*2.09,h=y+2.09,c=colores[Math.floor(k/2)%2]
    const r=.72-k*.030,e=r-.030
    const A=[[-r,-r],[r,-r],[r,r],[-r,r]],B=[[-e,-e],[e,-e],[e,e],[-e,e]]
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      b.rod('solid',c,P(...A[i],y),P(...B[i],h),.029,.027,7)
      b.rod('solid',c,P(...A[i],y),P(...A[j],y),.022,.022,6)
      if(n===2||k%2===0)b.rod('solid',c,P(...A[i],y),P(...B[j],h),.017,.017,6)
    }
  }
  const y=24.9
  b.rod('solid',0xbfc1b8,P(0,0,y),P(0,0,y+3.2),.035,.027,7)
  if(n===2)for(const a of [-.72,.72]){
    b.rod('solid',0x9c9e93,P(a,0,y+.43),P(-a,0,y+.43),.025,.025,7)
    b.box('solid',0xb2b4aa,...P(a,0,y+.63),.12,.73,.098)
  }
}

function adoquinDiagonalTrece94(b,n){
  const P=(x,d)=>[x,.276,-343.91+.019*(x-388)+d]
  const a=385.8,e=407.5
  b.face('paving',[P(a,1.03),P(e,1.03),P(e,-1.03),P(a,-1.03)],0xb8b8ae,
    [0,0,15,0,15,1.5,0,1.5])
  for(let x=a+.83;x<e-1.14;x+=n===2?1.48:2.96)
    b.face('paving',[P(x+.85,1.03),P(x+1.39,1.03),P(x+.55,-1.03),P(x,-1.03)].map(p=>[p[0],p[1]+.007,p[2]]),
      0x939a92,[0,0,1,0,1,1,0,1])
}

function edificioCurvoTrece94(b,[,,,ring],n,altura,T,mats){
  const madera=0xe1e2dc,base=altura(384.25,-350.4),techo=8.56
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const P=(x,z,y)=>[x,y+base-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+signo+ring.length)%ring.length]
    if(Math.hypot(X-x,Z-z)<.06)continue
    const frente=X-x<-2.0&&Math.min(z,Z)>-354
    const paño=(m,c,y,h)=>b.face(m,[P(x,z,y),P(x,z,h),P(X,Z,h),P(X,Z,y)],c)
    paño('cement',0xc7c7bd,-.31,techo)
    if(frente||Math.max(x,X)<372){
      const l=Math.hypot(X-x,Z-z),d=.096
      const p=(a,y)=>P(x+(X-x)*a/l+(Z-z)*d/l,z+(Z-z)*a/l-(X-x)*d/l,y)
      for(const [a,e] of [[.38,3.09],[3.39,6.51],[6.83,7.70]])
        b.face('glass',[p(.07,a),p(.07,e),p(l-.07,e),p(l-.07,a)],0x4d6165)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(...ring[i],techo)),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa8a89f)
  }
  const frente=[[401.8,-350.26],[398.65,-349.77],[395.7,-348.53],[392.85,-347.23],[390.22,-346.48],
    [387.49,-346.32],[384.60,-346.45],[381.55,-346.66],[378.40,-346.99],[375.30,-347.15],[372.4,-347.27],[368.20,-349.83]]
  for(let i=1;i<frente.length;i++){
    const [x,z]=frente[i-1],[X,Z]=frente[i]
    const v=(y,h,d)=>[P(x,z+d,y),P(x,z+d,h),P(X,Z+d,h),P(X,Z+d,y)]
    b.face('glass',v(.37,3.04,.11),0x53676a)
    b.face('glass',v(3.39,6.52,.14),0x546a6d)
    b.face('glass',v(6.74,7.69,.14),0x5e7477)
    b.face('cement',v(3.05,3.37,.23),0xe2e0d6)
    b.face('cement',v(6.49,6.93,.36),0xe7e3d6)
    b.face('solid',v(7.68,8.53,.46),madera)
    b.face('solid',[P(x,z-.18,7.68),P(x,z+.46,7.68),P(X,Z+.46,7.68),P(X,Z-.18,7.68)],madera)
    b.face('solid',[P(x,z+.46,8.53),P(x,z-.52,8.53),P(X,Z-.52,8.53),P(X,Z+.46,8.53)],madera)
    for(const [a,e] of [[.36,3.04],[3.39,6.52],[6.77,7.68]])
      b.rod('steel',0x575e5a,P(x,z+.17,a),P(x,z+.17,e),.040,.040,8)
  }
  for(const [x,z,w,d,h] of [[376.02,-353.18,9.4,5.1,1.29],[387.85,-350.88,8.8,4.0,2.19]]){
    const y=8.54+h*.5
    b.box('cement',0xe0dfd5,...P(x,z,y),w,h,d)
    b.box('solid',0x777f7a,...P(x+.16,z+d*.5+.025,y+.12),w-.94,h-.50,.09)
    for(let y=8.93;y<8.34+h;y+=n===2?.14:.29)
      b.box('solid',0xb5bcb7,...P(x+.16,z+d*.5+.080,y),w-.92,.048,.077)
  }
  const marcoValla=[[381.63,-346.56],[372.48,-347.17]]
  const pantalla=[[373.47,-345.84],[367.66,-347.53]]
  const [a,e]=pantalla
  b.face('solid',[P(...a,6.46),P(...a,9.57),P(...e,9.57),P(...e,6.46)],0x262f32)
  for(const [x,z] of pantalla)b.rod('steel',0x42494a,P(x,z,6.52),P(x,z-.87,6.52),.090,.090,8)
  for(const [x,z] of [[371.11,-345.40],[377.09,-344.08]]){
    b.rod('steel',0x41494a,P(x,z,.27),P(x,z,3.17),.038,.030,8)
    b.box('solid',0x4c5554,...P(x,z+.047,3.18),.27,.13,.20)
  }
  for(let x=370.3;x<375;x+=.56)
    b.rod('steel',0x555e5e,P(x,-345.78,.25),P(x,-345.78,1.17),.022,.022,7)
  b.rod('steel',0x555e5e,P(370.3,-345.78,1.14),P(374.78,-345.78,1.14),.028,.028,8)
  for(const [x,z] of marcoValla)
    b.rod('solid',0x414948,P(x,z,3.46),P(x,z,7.46),.064,.055,8)
  const [A,E]=marcoValla
  for(const y of [3.50,7.42])b.rod('solid',0x3b4443,P(...A,y),P(...E,y),.095,.093,8)
  adoquinDiagonalTrece94(b,n)
  for(const [clave,a,e,z,Z,y,h] of [['KarenTrece94',395.88,385.34,-346.85,-345.86,3.79,6.37],
    ['PanelTrece94',381.53,372.6,-346.47,-347.08,3.75,7.40]]){
    const mat=letreroKarenTrece94(T,mats,clave)
    if(mat)b.face(mat,[P(a,z,y),P(a,z,h),P(e,Z,h),P(e,Z,y)],0xffffff,[1,0,1,1,0,1,0,0])
  }
  for(const [x,z] of [[387.8,-347.94],[392.21,-348.49],[395.13,-349.30]]){
    b.box('cement',0xb1ab99,...P(x,z,6.79),1.60,.39,.63)
    if(n===2)for(const d of [-.46,0,.46])
      b.rod('solid',0x718156,P(x+d,z,6.86),P(x+d+.041,z,7.37),.19,.17,8)
  }
}

function bloqueSurTrece94(b,[id,pisos,,ring],n,altura,T){
  const esquina=id===2100641859,ventanas=id===474432251
  const tono=esquina?0x5b5143:0xbb846d,techo=(esquina||ventanas?pisos:3)*3.14+.20
  const plano=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(plano))
  const alturas=ring.map(p=>altura(...p)),base=(Math.max(...alturas)+Math.min(...alturas))*.5
  const P=(x,z,y)=>[x,y+base-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length]
    const l=Math.hypot(X-x,Z-z)
    if(l<.06)continue
    const p=(s,y,d)=>P(x+s*(X-x)/l+d*(Z-z)/l,z+s*(Z-z)/l-d*(X-x)/l,y)
    const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    b.face('clay',[p(0,-.28,0),p(0,techo,0),p(l,techo,0),p(l,-.28,0)],tono,
      [0,0,0,techo*.42,l*.42,techo*.42,l*.42,0])
    if(l<2.8)continue
    if(!esquina){
      f('cement',0xb5ac9e,0,l,-.20,.69,.056)
      f('clay',tono,0,l,techo-.24,techo+.14,.078)
      if(ventanas)for(let k=0;k<pisos;k++){
        const y=.75+k*3.14
        f('glass',0x576762,.20,l-.18,y,y+1.38,.047)
        for(let a=.45;a<l-.21;a+=n===2?1.29:2.58)
          f('solid',0x69756e,a-.025,a+.025,y,y+1.38,.061)
      }
      continue
    }
    if(z<-305||Z<-305||Math.max(x,X)>344){
      f('solid',0x6e5840,.04,l-.04,2.35,techo-.20,.115)
      f('solid',0xe1e0d9,0,l,-.16,2.30,.21)
    }
    for(let k=0;k<pisos;k++){
      const y=Math.max(2.38,.72+k*3.14),h=2.32+k*3.14
      if(h>y)f('glass',0x4a5c5a,.16,l-.16,y,h,.15)
    }
    for(let j=.20;j<l-.09;j+=n===2?.32:.49){
      f('solid',0xb38a58,j-.052,j+.052,2.38,techo-.14,.24)
      if(n===2)f('solid',0x7f603e,j+.052,j+.065,2.38,techo-.14,.25)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(plano,[])){
    const v=tri.map(i=>P(...ring[i],techo)),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x858277)
  }
}

function cerramientoLoteSurTrece94(b,n){
  const p=(x,y)=>[x,y,-303.64-.023*(x-394)]
  for(const [a,e] of [[370.72,389.41],[393.81,413.89]]){
    for(const y of [.37,1.67])b.rod('solid',0x5a645d,p(a,y),p(e,y),.027,.027,7)
    for(let x=a+.07;x<e-.06;x+=n===2?.23:.46)
      b.rod('solid',0x5c685f,p(x,.23),p(x,1.73),.015,.015,6)
  }
}

function lindeSurTrece94(b,n){
  const p=(x,y,d=0)=>[x,y,-311.45-.036*(x-337)+d]
  for(const [a,e] of [[318.6,334.0],[336.7,350.5]]){
    for(const y of [.44,1.77])b.rod('solid',0x454e48,p(a,y),p(e,y),.025,.025,7)
    for(let x=a;x<e;x+=n===2?.21:.40)b.rod('solid',0x525b54,p(x,.31),p(x,1.82),.016,.016,6)
  }
  b.rod('cement',0x9d9785,p(349.7,.17,-.81),p(349.88,.64,-.87),.44,.26,9)
  for(const x of [347.0,348.02]){
    b.box('solid',0x59564e,...p(x,.17,-1.25),.29,.08,.29)
    b.rod('solid',0xba5c3c,p(x,.21,-1.25),p(x,.56,-1.25),.113,.031,8)
  }
}

function torreSterenTrece94(b,[,,,anillo],n,altura,T,mats){
  const ring=anillo.flatMap(([x,z])=>x>346&&z>-353?[[x,z-2.12],[x-2.12,z]]:[[x,z]])
  const base=altura(335.6,-351.58),techo=23.94,ladrillo=0xb47759
  const plano=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(plano))
  const P=(x,z,y)=>[x,base+y-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length]
    const l=Math.hypot(X-x,Z-z)
    if(l<.07)continue
    const p=(s,y,d=0)=>P(x+(s*(X-x)+d*(Z-z))/l,z+(s*(Z-z)-d*(X-x))/l,y)
    const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
      m==='clay'?[a*.42,y*.42,a*.42,h*.42,e*.42,h*.42,e*.42,y*.42]:undefined)
    f('clay',ladrillo,0,l,-.2,techo)
    if(l<2.65)continue
    f('solid',0x303837,.03,l-.03,.22,3.21,.028)
    const pasos=Math.max(1,Math.round(l/3.30)),ancho=l/pasos
    for(let j=0;j<pasos;j++){
      const a=j*ancho+.16,e=(j+1)*ancho-.14
      f('glass',0x50605d,a,e,.29,2.66,.05)
      for(let k=1;k<8;k++){
        const y=k*2.94+.33,inicio=a+.08,fin=e-.08
        f('solid',0x5c615c,a,e,y-.08,y+2.12,.04)
        f('glass',0x506468,inicio,fin,y+.013,y+1.93,.054)
        if(n===2)f('solid',0x676b64,(inicio+fin)*.5-.019,(inicio+fin)*.5+.019,y,y+1.96,.067)
        f('steel',0x545854,a,e,y+.54,y+.60,.08)
        f('clay',ladrillo,a,e,y-.10,y+.09,.10)
      }
    }
    f('clay',ladrillo,0,l,techo-.42,techo+.22,.076)
  }
  for(const tri of T.ShapeUtils.triangulateShape(plano,[])){
    const v=tri.map(i=>P(...ring[i],techo)),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x929088)
  }
  for(const [x,z] of [[332.3,-374.2],[343.2,-366.2]]){
    b.box('clay',ladrillo,...P(x,z,techo+.53),1.2,1.06,.91)
  }
  frenteSterenTrece94(b,altura,T,mats)
  b.box('clay',ladrillo,341.03,.46,-349.39,2.43,.49,1.02)
  b.box('solid',0x625b45,341.03,.718,-349.39,2.24,.034,.83)
  for(const dx of [-.82,-.41,0,.42,.83])
    b.rod('solid',0x72794d,[341.03+dx,.70,-349.39],[341.08+dx,1.00,-349.41],.18,.12,7)
}

function frenteSterenTrece94(b,altura,T,mats){
  const x=335.6,z=-351.58,base=altura(x,z)
  const p=(X,y,d)=>[X,y+base-altura(X,z+d),z+d]
  const paño=(m,c,a,e,y,h,d,uv)=>b.face(m,[p(e,y,d),p(e,h,d),p(a,h,d),p(a,y,d)],c,uv)
  paño('glass',0x475657,332.5,340.5,.26,2.54,.12)
  paño('solid',0x262b2a,332.5,340.5,2.53,3.21,.18)
  for(const a of [332.57,334.51,336.51,338.49,340.43])
    paño('steel',0x656866,a-.043,a+.043,.25,2.54,.17)
  if(!mats||typeof document==='undefined')return
  const clave='SterenTrece94'
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=768
    c.height=128
    const g=c.getContext('2d')
    g.font='600 95px Arial, sans-serif'
    g.fillStyle='#f2f2ef'
    g.textAlign='center'
    g.textBaseline='middle'
    g.fillText('Steren',384,68,716)
    const map=new T.CanvasTexture(c)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.42})
  }
  paño(clave,0xffffff,334.52,338.48,2.62,3.14,.194,[1,0,1,1,0,1,0,0])
}

function torreAltaTrece94(b,[,,,ring],n,altura,T){
  const base=altura(307.3,-364.6),techo=32.6
  const plano=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(plano))
  const P=(x,z,y)=>[x,y+base-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+signo+ring.length)%ring.length]
    const l=Math.hypot(X-x,Z-z)
    if(l<.08)continue
    const p=(s,y,d=0)=>P(x+(s*(X-x)+d*(Z-z))/l,z+(s*(Z-z)-d*(X-x))/l,y)
    const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
      m==='clay'?[a*.44,y*.44,a*.44,h*.44,e*.44,h*.44,e*.44,y*.44]:undefined)
    const a=l*.39,e=l*.60,frente=X-x<-10
    f('clay',0x9e674f,0,l,-.28,techo)
    f('glass',0x4c5b5e,.12,l-.12,.31,3.29,.055)
    for(let k=1;k<11;k++){
      const y=k*2.91+.54
      for(const [ini,fin] of frente?[[.15,a],[e,l-.14]]:[[.15,l-.14]]){
        const N=Math.max(1,Math.round((fin-ini)/3.45)),w=(fin-ini)/N
        for(let j=0;j<N;j++){
          const a=ini+j*w+.16,e=ini+(j+1)*w-.14
          f('glass',0x596c72,a,e,y+.13,y+1.97,.068)
          if(n===2)f('steel',0x515956,(a+e)*.5-.025,(a+e)*.5+.025,y+.13,y+1.97,.080)
        }
        f('clay',0x9e674f,ini,fin,y-.55,y+.12,.099)
        if(frente||i===1){
          const a=ini+.04,e=Math.min(fin-.05,a+3.85),d=.51
          if(e>a+.25){
            f('glass',0x758a8a,a,e,y-.04,y+.76,d)
            f('steel',0x676e6c,a,e,y+.76,y+.81,d+.03)
            b.face('clay',[p(a,y-.12,.04),p(a,y-.12,d),p(e,y-.12,d),p(e,y-.12,.04)],0x9e674f)
          }
        }
      }
    }
    f('cement',0xa69e90,0,l,techo-.26,techo+.11,.13)
  }
  for(const tri of T.ShapeUtils.triangulateShape(plano,[])){
    const v=tri.map(i=>P(...ring[i],techo)),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x9b998f)
  }
  b.box('cement',0x918e83,...P(306.04,-364.66,techo+.72),7.10,1.44,6.32)
  b.box('clay',0x9e674f,306.12,.38,-350.68,6.18,.41,1.19)
  b.box('solid',0x686857,306.12,.60,-350.68,5.99,.043,.95)
}

function rotuloCalleTrece94(T,mats,clave){
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  const col=clave==='ColpensionesTrece94',aviso=clave==='LiquidacionTrece94'
  c.width=col?2048:1024
  c.height=256
  const g=c.getContext('2d')
  g.fillStyle=col?'#225eaa':aviso?'#6f3f86':'#eeeae1'
  g.fillRect(0,0,c.width,c.height)
  g.textAlign='center'
  g.textBaseline='middle'
  g.fillStyle=col?'#fff':aviso?'#f5e251':'#38332b'
  g.font=col?'650 180px Arial, sans-serif':aviso?'900 154px Arial, sans-serif':'700 154px Arial, sans-serif'
  g.fillText(col?'Colpensiones':aviso?'LIQUIDACIÓN':'SUMAK',c.width*.50,132,c.width*.9)
  if(aviso){
    g.fillStyle='#f591bb'
    g.fillRect(108,195,808,13)
  }
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  mats[clave]=new T.MeshBasicMaterial({map})
  return clave
}

function frentesPunto32Trece94(b,n,altura,T,mats){
  const sumak=(x,y)=>[x,y+altura(325.1,-351.52)-altura(x,-351.52),-351.52]
  const col=(x,y)=>[x,y+altura(306.3,-308.78)-altura(x,-308.78),-308.78]
  const rótulo=(clave,p,a,e,y,h)=>{
    const m=rotuloCalleTrece94(T,mats,clave)
    if(m)b.face(m,[p(a,y),p(a,h),p(e,h),p(e,y)],0xffffff,[1,0,1,1,0,1,0,0])
  }
  rótulo('SumakTrece94',sumak,330.92,321.50,2.78,3.26)
  rótulo('LiquidacionTrece94',sumak,329.25,325.39,.72,1.63)
  rótulo('ColpensionesTrece94',col,301.9,315.65,2.60,3.60)
  const frente=(x,y,d=0)=>[x,y+altura(308.7,-308.83)-altura(x,-308.83-d),-308.83-d]
  const panel=(m,c,a,e,y,h,d)=>b.face(m,[frente(a,y,d),frente(a,h,d),frente(e,h,d),frente(e,y,d)],c)
  panel('glass',0x4e6060,301.83,315.77,.28,2.57,.057)
  for(let x=302.02;x<315.7;x+=n===2?.91:1.82)panel('steel',0x929b95,x,x+.036,.29,2.57,.068)
  for(const x of [305.62,307.44,312.05]){
    const g=(s,y)=>frente(x+s,y,.095)
    b.face('solid',[g(-.36,1.15),g(-.42,1.48),g(.02,1.83),g(.41,1.51)],0x54936d)
    b.face('solid',[g(-.36,1.15),g(.41,1.51),g(.23,1.20)],0x54936d)
    b.face('solid',[g(-.17,.91),g(-.17,1.18),g(.24,1.20),g(.29,.95)],0x83ac75)
  }
}

function casaModernaP33Calle94(b,[,,,ring],n,altura,T){
  const base=altura(288.43,-355.25)
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  const blanco=0xe2e0d8,pizarra=0x666f70
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const techo=5.56
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+signo+ring.length)%ring.length]
    const l=Math.hypot(X-x,Z-z)
    if(l<.07)continue
    const u=(X-x)/l,v=(Z-z)/l
    const p=(s,y,d)=>P(x+s*u+d*v,y,z+s*v-d*u)
    const f=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    const calle=u<-.50&&Math.min(z,Z)>-356.8
    f('solid',0xf5f3e9,0,l,-.31,techo,0)
    if(calle){
      const a=.37,e=l-.37
      f('glass',0x516564,a,e,.57,2.84,.058)
      f('glass',0x627271,a,l*.66,3.30,4.98,.055)
      f('solid',pizarra,.07,l-.07,5.07,5.59,.32)
      f('solid',pizarra,.10,l-.10,4.95,5.14,.54)
      f('solid',0xa9896c,l*.72,l*.87,.40,3.06,.095)
      if(n===2)for(let a=l*.724;a<l*.863;a+=.11)
        f('solid',0xbd9f7f,a,a+.026,.43,3.04,.106)
      for(let x=.48;x<l-.41;x+=n===2?1.29:2.60)
        f('solid',0x666f67,x,x+.048,.58,2.84,.076)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(ring[i][0],techo,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x9a9b94)
  }
  b.box('solid',pizarra,...P(287.72,5.63,-353.69),18.5,.29,1.18)
  b.box('solid',0xf5f3e9,...P(288.7,6.06,-362.45),8.29,.98,4.18)
  for(const [a,e] of [[279.26,284.92],[291.32,296.60]]){
    b.box('solid',0x929793,...P((a+e)*.5,.53,-350.8),e-a,.67,.45)
    for(let k=0;k<4;k++){
      const y=.245+k*.155
      for(let x=a+(k%2)*.19;x<e-.056;x+=.42){
        const X=Math.min(x+.391,e-.027)
        if(X>x+.038)b.face('cement',[P(X,y,-350.562),P(X,y+.133,-350.562),
          P(x,y+.141,-350.562),P(x,y,-350.562)],0xa0a19a,[0,0,0,1,1,1,1,0])
      }
    }
    for(const y of [.91,1.34])
      b.rod('steel',0xb0b7ac,P(a,y,-350.79),P(e,y,-350.79),.020,.019,7)
    if(n===2)for(let x=a+.21;x<e-.14;x+=.21)
      b.rod('steel',0xb0b7ac,P(x,.86,-350.79),P(x,1.36,-350.79),.012,.012,6)
    for(let x=a+.38;x<e-.23;x+=n===2?.50:.85)
      b.rod('solid',0x667a58,P(x,.79,-350.98),P(x+.035,1.11,-351.01),.16,.14,7)
  }
  b.rod('steel',0x777e76,P(283.2,.23,-348.47),P(283.2,2.59,-348.47),.030,.026,8)
  for(const [x,z] of [[275.83,-347.36],[292.62,-348.04]]){
    b.rod('solid',0x777360,P(x,.24,z),P(x+.04,3.52,z),.066,.042,8)
    for(const [dx,y,r] of [[-.31,2.74,.40],[.38,2.97,.38],[.0,3.49,.34]])
      b.rod('solid',0x667850,P(x+dx,y,z),P(x+dx,y+.37,z),r,r*.66,8)
  }
  b.box('solid',0x536d85,...P(283.2,2.32,-348.47),.34,.54,.064)
}

function pañoCurvoP33Calle94(b,n,altura){
  const medio=279.31,base=altura(medio,-309.2)
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  for(let i=0;i<10;i++){
    const a=-1.12+i*.224,e=a+.224
    const Q=(t,y)=>P(medio+4.85*Math.sin(t),y,-308.79-.68*Math.cos(t))
    const remate=t=>22.03+.99*Math.cos(t*1.39)
    b.face('glass',[Q(a,1.65),Q(a,remate(a)),Q(e,remate(e)),Q(e,1.65)],0x577d88)
    b.rod('steel',0xb8bcb9,Q(a,remate(a)),Q(e,remate(e)),.093,.093,8)
    b.face('steel',[Q(e,remate(e)),Q(a,remate(a)),P(medio,22.08,-306.18)],0xb6b9b5)
    if(n===2){
      b.rod('steel',0x879793,Q(a,1.68),Q(a,22.07),.036,.036,7)
      for(let y=3.45;y<21.95;y+=3.09)
        b.rod('steel',0x8b9693,Q(a,y),Q(e,y),.025,.025,6)
    }
  }
}

function edificiosPunto32Trece94(b,[id,,,ring],n,altura,T){
  if(id===2134420069){
    casaModernaP33Calle94(b,[id,,,ring],n,altura,T)
    return
  }
  const col=id===1770099215,anexo=id===670795740
  const tono=col?0xf3f1e7:anexo?0xd9d7cc:0xb98366,techo=col?9.24:anexo?5.92:22.01
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+signo+ring.length)%ring.length]
    const l=Math.hypot(X-x,Z-z)
    if(l<.065)continue
    const u=(X-x)/l,v=(Z-z)/l
    const p=(s,y,d)=>P(x+s*u+d*v,y,z+s*v-d*u)
    const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
      m==='clay'?[a*.45,y*.45,a*.45,h*.45,e*.45,h*.45,e*.45,y*.45]:undefined)
    const calle=u>.62&&z<-300&&Z<-300
    f(col||anexo?'solid':'clay',tono,0,l,-.26,techo)
    if(anexo){
      if(X-x<-4){
        f('solid',0x5e574f,.24,l-.24,.17,2.47,.077)
        for(let y=.31;y<2.46;y+=.118)
          f('steel',0x535953,.31,l-.31,y,y+.055,.094)
        f('glass',0x657372,.41,l-.48,3.28,4.93,.077)
        for(let x=.46;x<l-.65;x+=1.43)
          f('solid',0x434c4c,x,x+.31,3.33,4.90,.088)
      }
      continue
    }
    if(l<3.0)continue
    if(col&&calle){
      f('glass',0x566765,.16,l-.16,.27,2.58,.037)
      f('solid',0xcfd2cb,.18,l*.32,3.63,7.71,.065)
      f('solid',0x82654c,.21,l*.31,.22,2.52,.076)
      if(n===2)for(let s=.48;s<l*.29;s+=.145)
        f('solid',0x625143,s-.018,s+.018,.26,2.49,.089)
      f('glass',0x5b6c6c,l*.35,l-.25,4.43,5.86,.094)
      f('glass',0x63757a,l*.35,l-.25,6.68,8.57,.094)
      f('cement',tono,l*.34,l-.18,6.06,6.40,.165)
      for(let s=l*.39;s<l-.17;s+=1.33)
        f('solid',0x66746d,s-.019,s+.019,4.48,5.81,.105)
      continue
    }
    const pisos=col?2:7
    const paso=col?3.86:3.10
    for(let k=0;k<pisos;k++){
      const y=.84+k*paso
      f('glass',0x58676a,.19,l-.19,y,y+1.69,.042)
      const repetición=col?2.14:3.02
      for(let s=.48;s<l-.29;s+=repetición){
        f('solid',0x68716a,s-.030,s+.030,y,y+1.69,.061)
        if(!col)f('clay',tono,s-.13,s+.13,y+.012,y+1.67,.074)
      }
      if(!col&&calle&&k>0){
        const a=.18,e=l*.29,d=.61
        f('glass',0x5f7478,a,e,y-.04,y+1.71,d)
        f('cement',0xb7afa3,a-.04,e+.04,y-.24,y-.09,d+.047)
        for(const s of [a+.045,(a+e)*.50,e-.044])
          f('steel',0x727a74,s-.022,s+.022,y,y+1.68,d+.022)
        b.face('glass',[p(e,y-.04,d),p(e,y+1.71,d),p(e,y+1.71,.032),p(e,y-.04,.032)],0x687b7c)
      }
    }
  }
  {
    for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
      const v=tri.map(i=>P(ring[i][0],techo,ring[i][1])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0x92938a)
    }
    if(col){
      for(const x of [302.62,314.81])for(const z of [-305.2,-300.51])
        b.rod('steel',0x656f69,P(x,techo,z),P(x,techo+1.78,z),.048,.043,8)
      for(let x=302.61;x<314.93;x+=n===2?.67:1.34)
        b.rod('steel',0x77817b,P(x,techo+1.77,-305.33),P(x,techo+1.77,-300.41),.033,.033,7)
    }
  }
  if(id===11333564)pañoCurvoP33Calle94(b,n,altura)
}

function jardínYRegistrosTrece94(b,n){
  const ladrillo=0xb47759
  b.box('clay',ladrillo,329.04,.42,-350.02,5.80,.55,.93)
  b.box('cement',0xaaa89c,329.04,.697,-350.02,5.89,.087,.97)
  for(const x of [326.63,327.79,329.14,330.53,331.37]){
    b.rod('solid',0x637953,[x,.73,-350.01],[x+.046,1.04,-350.05],.26,.23,8)
    if(n===2)for(let j=0;j<7;j++){
      const a=j*2.39,u=Math.cos(a),v=Math.sin(a)
      const pts=[[x,.94,-350.01],[x+u*.24-v*.041,1.22,-350.01+v*.24+u*.041],
        [x+u*.53,1.13,-350.01+v*.53],[x+u*.22+v*.039,1.17,-350.01+v*.21-u*.039]]
      b.face('solid',pts,0x79906a)
      b.face('solid',[...pts].reverse(),0x79906a)
    }
  }
  b.rod('solid',0x535c55,[303.21,.21,-349.86],[303.21,.88,-349.86],.058,.055,8)
  for(const [x,z] of [[315.16,-328.88],[320.40,-326.29]]){
    b.rod('cement',0xaaa99e,[x,.23,z],[x,.252,z],.31,.31,20)
    b.rod('solid',0x696e65,[x,.251,z],[x,.263,z],.253,.253,20)
  }
}

function cartelFrentesP34Calle94(T,mats,clave){
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=1024
  c.height=clave==='AccesoCP34Calle94'?512:224
  const g=c.getContext('2d')
  const librería=clave==='LibreriaCentralP34Calle94',acceso=clave==='AccesoCP34Calle94'
  const cruz=clave==='CruzVerdeP35Calle94',óptica=clave==='OpticaEuropeaP35Calle94'
  g.fillStyle=librería?'#edeae3':acceso?'#42494a':cruz?'#26733d':óptica?'#244d43':'#1c3149'
  g.fillRect(0,0,c.width,c.height)
  g.fillStyle=librería?'#9b3d35':'#f1f2ed'
  g.font=librería?'700 116px Arial, sans-serif':acceso?'600 416px Arial, sans-serif':cruz?'700 144px Arial, sans-serif':óptica?'650 101px Arial, sans-serif':'italic 900 164px Arial, sans-serif'
  g.textAlign='center'
  g.textBaseline='middle'
  g.fillText(librería?'LIBRERIA CENTRAL':acceso?'C':cruz?'Cruz Verde':óptica?'ÓPTICA EUROPEA':'KAFITT',512,c.height*.51,924)
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  mats[clave]=new T.MeshBasicMaterial({map})
  return clave
}

function tiendasYJardinP34Calle94(b,n,altura,T,mats){
  const p=(x,y,d=0)=>{
    const z=-351.62+.017*(x-221.6)+d
    return [x,y+altura(221.6,-351.62)-altura(x,z),z]
  }
  const panel=(m,c,a,e,y,h,d)=>b.face(m,[p(e,y,d),p(e,h,d),p(a,h,d),p(a,y,d)],c,
    [1,0,1,1,0,1,0,0])
  const tramo=(z,y,d=0)=>[211.6-d,y+altura(211.6,-355.9)-altura(211.6-d,z),z]
  const muro=(m,c,a,e,y,h,d)=>b.face(m,[tramo(e,y,d),tramo(e,h,d),tramo(a,h,d),tramo(a,y,d)],c,
    [1,0,1,1,0,1,0,0])
  muro('glass',0x5b6661,-360.76,-352.17,.39,2.54,.076)
  muro('solid',0x26733d,-360.82,-351.68,3.30,4.02,.46)
  if(mats){
    const cruz=cartelFrentesP34Calle94(T,mats,'CruzVerdeP35Calle94')
    if(cruz){
      muro(cruz,0xffffff,-359.67,-352.33,3.33,3.989,.473)
      panel('solid',0x26733d,211.12,215.75,3.31,4.01,.49)
      panel(cruz,0xffffff,211.18,215.67,3.35,3.98,.507)
    }
  }
  for(let z=-360.70;z<-352.20;z+=n===2?.90:1.80)
    muro('steel',0x4c5650,z,z+.067,.38,2.51,.097)
  for(const [a,e,tono,clave] of [
    [212.03,216.11,0x244d43,'OpticaEuropeaP35Calle94'],
    [221.02,226.42,0xe9e6dd,'LibreriaCentralP34Calle94'],
    [226.57,233.28,0x25384c,'KafittP34Calle94']
  ]){
    const librería=clave==='LibreriaCentralP34Calle94'
    panel('glass',0x4e5b5c,a,e,.28,2.47,.19)
    if(librería){
      panel('solid',0xe6e3d9,a,e,.29,.57,.247)
      panel('solid',0xe6e3d9,a,a+.57,.57,2.48,.247)
      panel('solid',0xe6e3d9,e-.62,e,.57,2.48,.247)
      for(const [x,y,X,Y] of [[221.15,.74,221.33,1.03],[221.33,1.03,221.54,.86],[221.19,1.42,221.47,1.63],[225.92,.83,226.16,1.24],[226.16,1.24,226.25,.97]]){
        b.rod('solid',0x353835,p(x,y,.261),p(X,Y,.261),.032,.025,6)
      }
    }
    panel('solid',tono,a,e,2.44,3.27,.244)
    const m=cartelFrentesP34Calle94(T,mats,clave)
    if(m){
      if(librería)panel(m,0xffffff,a-.05,e+.04,2.55,3.46,.289)
      else panel(m,0xffffff,a+.12,e-.12,2.53,3.18,.258)
    }
    for(let x=a+.23;x<e-.15;x+=n===2?1.02:2.04)
      panel('steel',0x5d6461,x,x+.034,.31,2.46,.217)
  }
  panel('solid',0x9e4039,216.23,220.79,2.57,2.82,1.28)
  const lona=[p(216.23,2.82,1.28),p(216.23,3.24,.24),p(220.79,3.24,.24),p(220.79,2.82,1.28)]
  b.face('solid',[...lona].reverse(),0x693e38)
  for(let j=0;j<17;j++){
    const a=216.23+4.56*j/17,e=216.23+4.56*(j+1)/17
    b.face('solid',[p(a,2.832,1.28),p(a,3.252,.24),p(e,3.252,.24),p(e,2.832,1.28)],j%2?0xe7e0d3:0xa4443c)
  }
  for(const x of [216.29,220.73])
    b.rod('steel',0x564940,p(x,2.79,.29),p(x,2.65,1.25),.026,.026,7)
  for(let j=0;j<(n===2?19:10);j++){
    const t=j*2.39996,r=.28+.029*j,x=242.2+Math.cos(t)*r,z=-350.82+.60*Math.sin(t)*r,y=.89+j*.072
    b.rod('solid',0x708451,[242.61,.68,-351.05],[x,y,z],.039,.027,7)
    b.rod('solid',j%2?0xab507a:0xb35b81,[x,y-.10,z],[x+.04,y+.13,z],.113,.065,7)
  }
  for(const [a,e] of [[247.20,248.44],[251.26,252.09]]){
    for(let x=a;x<e-.013;x+=n===2?.103:.206)
      b.rod('steel',0x5a5c54,[x,.28,-351.13],[x,1.24,-351.13],.019,.019,6)
    for(const y of [.39,1.17])b.rod('steel',0x797970,[a,y,-351.13],[e,y,-351.13],.026,.023,7)
  }
  for(const [x,z,w] of [[253.41,-350.04,2.63],[257.49,-350.26,2.42],[242.98,-351.06,1.20]]){
    b.box('clay',0xb47759,x,.41,z,w,.52,.86)
    b.box('solid',0x707451,x,.683,z,w-.14,.052,.72)
    for(let u=-w*.36;u<w*.40;u+=n===2?.22:.41){
      b.rod('solid',0x77895a,[x+u,.67,z],[x+u+.037,1.02,z-.031],.15,.121,7)
      if(x<244&&n===2)b.rod('solid',0xb4547d,[x+u,.95,z],[x+u+.026,1.16,z+.016],.070,.056,7)
    }
  }
  for(let k=0;k<4;k++)
    b.box('clay',0xb47759,250.00,.243+k*.117,-350.08-k*.28,1.53,.135,.32)
}

function accesoOP34Calle94(b,n,altura,T,mats){
  const p=(x,y,d=0)=>{
    const z=-308.16+.007*(x-242.6)-d
    return [x,y+altura(242.6,-308.16)-altura(x,z),z]
  }
  const panel=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,[1,0,1,1,0,1,0,0])
  panel('solid',0x565c5b,241.16,246.53,.24,3.62,.046)
  panel('glass',0x526667,241.31,246.36,.33,2.58,.078)
  for(let x=241.45;x<246.32;x+=n===2?.86:1.72)panel('steel',0x777e7a,x,x+.038,.33,2.58,.093)
  const m=cartelFrentesP34Calle94(T,mats,'AccesoCP34Calle94')
  if(m)panel(m,0xffffff,242.57,244.44,2.58,3.54,.097)
}

function ladrilloLibreriaP34Calle94(b,[,,,ring],n,altura,T){
  const ladrillo=0xd0b987,techo=21.06
  const planta=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(planta))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+signo+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.07)continue
    const p=(s,y,d)=>P(x+(s*(X-x)+d*(Z-z))/l,y,z+(s*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
      m==='clay'?[a*.44,y*.44,a*.44,h*.44,e*.44,h*.44,e*.44,y*.44]:undefined)
    f('clay',ladrillo,0,l,-.25,techo,0)
    f('clay',ladrillo,.034,l-.034,techo-.15,techo+.064,.079)
    if(l<3.25)continue
    const frente=X<x-4&&z>-354&&Z>-354
    const N=Math.max(1,Math.round(l/3.07)),w=l/N
    for(let k=1;k<7;k++){
      const y=.84+k*2.86
      for(let j=0;j<N;j++){
        const a=j*w+.29,e=(j+1)*w-.29
        f('cement',0xbaaa9a,a-.052,e+.052,y-.07,y+1.68,.036)
        f('glass',0x61716f,a,e,y,y+1.57,.064)
        if(n===2)f('steel',0x8d9089,(a+e)*.5-.024,(a+e)*.5+.024,y,y+1.58,.077)
        if(k&&frente&&(j===0||j===N-1)){
          const d=.69
          f('cement',0xc3b8a8,a-.12,e+.12,y-.24,y-.071,d)
          const v=[p(a-.12,y-.071,.015),p(a-.12,y-.071,d),p(e+.12,y-.071,d),p(e+.12,y-.071,.015)]
          b.face('cement',v,0xc3b8a8)
          for(let q=a-.09;q<e+.09;q+=n===2?.15:.30)
            f('steel',0x535951,q,q+.028,y-.062,y+.49,d+.019)
          f('steel',0x5d655f,a-.11,e+.11,y+.48,y+.53,d+.028)
        }
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(planta,[])){
    const v=tri.map(i=>P(ring[i][0],techo,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa3a195)
  }
  const retraído=[[212.32,-361.10],[223.33,-360.98],[223.33,-364.81],[240.20,-364.64],
    [240.13,-353.57],[232.65,-353.57],[232.65,-352.59],[212.32,-352.76]]
  const forma=retraído.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(forma)),H=23.94
  for(let i=0;i<retraído.length;i++){
    const [x,z]=retraído[i],[X,Z]=retraído[(i+sentido+retraído.length)%retraído.length],l=Math.hypot(X-x,Z-z)
    const p=(s,y,d)=>P(x+(s*(X-x)+d*(Z-z))/l,y,z+(s*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
      [a*.44,y*.44,a*.44,h*.44,e*.44,h*.44,e*.44,y*.44])
    f('clay',ladrillo,0,l,techo,H,0)
    f('solid',0x585850,.018,l-.018,H-.109,H+.081,.091)
    const N=Math.max(1,Math.round(l/3.47)),w=l/N
    for(let j=0;j<N;j++){
      const a=j*w+.29,e=(j+1)*w-.29
      if(e-a<.28)continue
      f('solid',0x64675f,a-.044,e+.044,techo+.44,H-.51,.040)
      f('glass',0x697776,a,e,techo+.50,H-.58,.061)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(retraído[i][0],H,retraído[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x999990)
  }

}

function separadorP34Calle94(b,n){
  const z=x=>-333.67+.005*(x-251.0)
  for(let a=222.0;a<281;a+=2.94){
    const e=Math.min(a+2.94,281)
    const v=[[a,.224,z(a)-.81],[a,.224,z(a)+.81],[e,.224,z(e)+.81],[e,.224,z(e)-.81]]
    b.face('paving',v,0xcac9c1,[a/2.9,0,a/2.9,.56,e/2.9,.56,e/2.9,0])
  }
  for(const x of [269.07,271.24,273.48,275.56]){
    b.box('cement',0xa69b8a,x,.31,-309.87,1.85,.25,.72)
    for(let j=0;j<5;j++){
      const X=x+(j-2)*.30
      b.rod('solid',0x768355,[X,.44,-309.83],[X,.81,-309.83],.137,.101,7)
      b.rod('solid',0xa64649,[X,.76,-309.83],[X+.039,.92,-309.80],.063,.041,7)
    }
  }
  const x=254.16,zB=-330.64
  const P=(s,y,t)=>[x+s*.988-t*.153,.24+y,zB+s*.153+t*.988]
  for(const s of [-.51,.51]){
    for(let k=0;k<12;k++){
      const Q=i=>P(s+.258*Math.cos(i*Math.PI/6),.065,.258*Math.sin(i*Math.PI/6))
      b.rod('solid',0x3d433e,Q(k),Q(k+1),.017,.017,5)
    }
    for(const t of [-.258,.258])b.rod('steel',0x6f766d,P(s,.066,0),P(s,.066,t),.009,.009,5)
  }
  for(const [s,t,S,U] of [[-.51,0,-.12,-.20],[-.12,-.20,.16,.16],[.16,.16,-.51,0],[.16,.16,.27,-.19],[.27,-.19,-.12,-.20],[.27,-.19,.51,0]])
    b.rod('steel',0x667b71,P(s,.087,t),P(S,.087,U),.019,.019,6)
}

function institucionalFrenteLibreria94(b,[,,,ring],n,altura,T){
  const forma=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const H=25.56
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+sentido+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.08)continue
    const p=(s,y,d)=>P(x+(s*(X-x)+d*(Z-z))/l,y,z+(s*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
      [a*.44,y*.44,a*.44,h*.44,e*.44,h*.44,e*.44,y*.44])
    f('clay',0xa76c57,0,l,-.29,H,0)
    if(l<3.18)continue
    const calle=X-x>8&&z<-309&&Z<-309,vanos=Math.max(1,Math.round(l/3.77)),w=l/vanos
    for(let j=0;j<vanos;j++)for(let k=0;k<8;k++){
      const a=j*w+w*.20,e=j*w+w*.80,y=.67+k*3.09
      f('solid',0x5c625a,a-.05,e+.05,y-.06,y+1.92,.029)
      f('glass',k===0?0x5a716e:0x566865,a,e,y,y+1.82,.053)
      if(n===2)f('steel',0x6b7470,(a+e)*.5-.024,(a+e)*.5+.024,y,y+1.82,.070)
    }
    if(calle){
      f('solid',0x4b524e,l*.19,l*.81,.19,2.67,.073)
      f('glass',0x5a7171,l*.21,l*.79,.27,2.59,.091)
      f('glass',0x516565,l*.39,l*.61,.21,2.54,.110)
      for(let s=l*.21+.49;s<l*.79-.18;s+=n===2?.79:1.58)
        f('steel',0x444f4c,s-.026,s+.026,.26,2.59,.124)
      for(let k=0;k<4;k++){
        const a=l*.34,e=l*.66,d=1.62-k*.29,y=.34+k*.17
        f('cement',0xb1ab9c,a,e,y-.17,y,d)
        b.face('cement',[p(a,y,d-.29),p(e,y,d-.29),p(e,y,d),p(a,y,d)],0xada997)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(ring[i][0],H,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x908981)
  }
  b.box('cement',0xa29a8d,...P(225.2,H+.68,-301.3),4.12,1.34,3.81,-.006)
}

function esquinaFrenteLibreriaP35(b,n){
  const tierra=0x8c865a, z=-350.02
  b.box('clay',0xd0b987,210.33,.46,z,2.23,.56,1.42)
  b.box('cement',0xc0b29b,210.33,.738,z,2.29,.075,1.48)
  b.box('solid',tierra,210.33,.780,z,2.03,.035,1.22)
  for(let x=209.49;x<211.24;x+=n===2?.24:.43){
    b.rod('solid',0x859157,[x,.80,z],[x+.04,1.13,z+.08],.126,.123,7)
    b.rod('solid',0xbbac5e,[x,.99,z+.061],[x+.02,1.19,z+.115],.093,.068,7)
  }
  b.rod('cement',0xa3a093,[215.16,.22,-347.06],[215.34,7.42,-346.97],.126,.076,9)
  for(let k=0;k<5;k++){
    const x=215.31+k*1.67,y=6.32+.35*(1-k/4)**2
    b.rod('solid',0x555952,[x,y,-346.95],[x+1.67,6.32+.35*(1-(k+1)/4)**2,-346.91],.012,.012,5)
  }
  b.rod('steel',0x757d76,[209.03,.21,-347.27],[209.03,2.64,-347.27],.027,.026,7)
  b.box('solid',0x466f9a,209.03,2.41,-347.26,.311,.50,.038,.05)
  for(const x of [218.95,220.29,221.64]){
    b.face('paint',[[x,.304,-348.66],[x,.304,-348.01],[x+.065,.304,-348.01],[x+.065,.304,-348.66]],0xc5a64f)
  }
  for(const dz of [0,.28])
    b.rod('steel',0x6c6a5e,[224.1,.31,-349.57+dz],[224.18,.92,-349.45],.031,.024,7)
  b.box('solid',0x747267,224.14,.67,-349.46,.35,.42,.064,.14)
}

function separadorFrenteInstitucionalP35(b,n){
  const z=x=>-333.86+.005*(x-216.13)
  for(let a=187.0;a<222;a+=2.95){
    const e=Math.min(a+2.95,222)
    b.face('paving',[[a,.224,z(a)-.82],[a,.224,z(a)+.82],[e,.224,z(e)+.82],[e,.224,z(e)-.82]],
      0xa66c5c,[a/2.9,0,a/2.9,.565,e/2.9,.565,e/2.9,0])
  }
  b.rod('solid',0x776650,[235.8,.21,-314.03],[236.17,4.83,-313.93],.12,.08,9)
  for(let j=0;j<(n===2?8:5);j++){
    const a=j*2.4,X=236.17+1.34*Math.cos(a),Z=-313.93+1.34*Math.sin(a)
    b.rod('solid',0x708451,[236.17,4.81,-313.93],[(236.17+X)/2,5.17,(-313.93+Z)/2],.115,.071,7)
    b.rod('solid',0x6b7e51,[(236.17+X)/2,5.17,(-313.93+Z)/2],[X,4.66,Z],.081,.028,7)
  }
  const x=211.87,zA=-330.36
  b.rod('solid',0x81735b,[x,.18,zA],[x+.082,2.56,zA+.05],.055,.027,7)
  for(const d of [-.32,.32]){
    b.rod('solid',0x897459,[x+d,.20,zA],[x+d,1.12,zA],.033,.032,7)
    b.rod('solid',0x948063,[x+d,1.12,zA],[x,1.13,zA],.022,.020,6)
  }
}

function casasTejaP36Calle94(b,[id,pisos,,ring],n,altura,T){
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const xCentro=(Math.min(...ring.map(([x])=>x))+Math.max(...ring.map(([x])=>x)))*.5
  const mínimo=Math.min(...ring.map(([,z])=>z)),máximo=Math.max(...ring.map(([,z])=>z))
  const medio=(mínimo+máximo)*.5,alero=pisos*2.87+.25
  const H=z=>alero+2.13*(1-Math.abs((z-medio)/((máximo-mínimo)*.5)))
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.075)continue
    const p=(s,y,d=0)=>P(x+(s*(X-x)+d*(Z-z))/l,y,z+(s*(Z-z)-d*(X-x))/l)
    b.face('solid',[p(0,-.25),p(0,alero),p(l,alero),p(l,-.25)],0xe0dcd0)
    if(X-x<-3&&Math.max(z,Z)>-363){
      b.face('solid',[p(0,.10,.045),p(0,.69,.045),p(l,.69,.045),p(l,.10,.045)],0x893f36)
      b.face('solid',[p(0,alero-.19,.108),p(0,alero+.03,.108),p(l,alero+.03,.108),p(l,alero-.19,.108)],0x695041)
      b.face('clay',[p(l,alero,.103),p(l,alero,.54),p(0,alero,.54),p(0,alero,.103)],0xa16446,[0,0,l*.5,0,l*.5,1,0,1])
      for(let k=0;k<pisos;k++){
        const y=.67+k*2.87
        for(let a=.38;a<l-1.44;a+=2.73){
          const e=Math.min(l-.16,a+1.64)
          b.face('solid',[p(a-.08,y-.07,.051),p(a-.08,y+1.33,.051),p(e+.08,y+1.33,.051),p(e+.08,y-.07,.051)],0x74513c)
          b.face('glass',[p(a,y,.072),p(a,y+1.28,.072),p(e,y+1.28,.072),p(e,y,.072)],0x586c6a)
          b.rod('steel',0xa2a497,p((a+e)*.5,y,.087),p((a+e)*.5,y+1.28,.087),.024,.024,6)
        }
      }
    }
    const partes=(x-medio)*(X-medio)<0?[0,l*(medio-x)/(X-x),l]:[0,l]
    for(let j=1;j<partes.length;j++){
      const a=partes[j-1],e=partes[j],y=H(x+(X-x)*a/l),h=H(x+(X-x)*e/l)
      if(Math.max(y,h)<alero+.008)continue
      const v=[p(a,alero),p(a,y),p(e,h),p(e,alero)]
      if(y<alero+.008)v.splice(1,1)
      else if(h<alero+.008)v.splice(2,1)
      b.face('solid',v,0xe0dcd0)
    }
  }
  for(const lado of [-1,1]){
    const faldón=[]
    for(let i=0;i<ring.length;i++){
      const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length]
      const dentro=(z-medio)*lado>=0,siguiente=(Z-medio)*lado>=0
      if(dentro)faldón.push([x,z])
      if(dentro!==siguiente)faldón.push([x+(X-x)*(medio-z)/(Z-z),medio])
    }
    const contorno=faldón.map(p=>new T.Vector2(...p))
    for(const tri of T.ShapeUtils.triangulateShape(contorno,[])){
      const v=tri.map(i=>{const [x,z]=faldón[i];return P(x,H(z),z)}),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('clay',v,0xb67553,v.flatMap(([x,,z])=>[x*.52,z*.46]))
    }
  }
  if(n===2){
    const z=id===1216277282?-379.1:-368.75
    b.box('clay',0xa57057,...P(xCentro,H(z)+.43,z),.71,.86,.63)
  }
}

function rejaYJardínP36Calle94(b,n){
  const P=(x,y,d)=>[x,y,-346.80+.014*(x-175.5)+d]
  for(const [a,e] of [[149.51,163.45],[164.38,173.33],[176.08,194.51]]){
    b.box('cement',0xa8a9a0,...P((a+e)*.5,.351,0),e-a,.36,.35,-.014)
    for(const y of [.59,1.77])
      b.rod('steel',0x333c3a,P(a,y,.018),P(e,y,.018),.026,.026,7)
    for(let x=a+.12;x<e;x+=n===2?.17:.34)
      b.rod('steel',0x353c3a,P(x,.501,.02),P(x,1.86,.02),.016,.015,6)
  }
  for(const x of [173.53,175.85])
    b.box('solid',0x505954,...P(x,1.13,.03),.19,1.58,.21,-.014)
  b.box('steel',0x48504b,...P(174.69,1.00,-.012),2.10,1.21,.080,-.014)
  for(const [a,e] of [[153.62,163.16],[178.26,190.33]]){
    b.box('cement',0xaead9f,...P((a+e)*.5,.36,.47),e-a,.31,.73,-.014)
    b.box('solid',0x6a704a,...P((a+e)*.5,.523,.47),e-a-.13,.035,.60,-.014)
    for(let x=a+.23;x<e-.13;x+=n===2?.30:.54){
      const tonos=[0x7f8e4a,0xa88f49,0xaf634b,0x9c5759]
      b.rod('solid',tonos[Math.floor(x*3)%tonos.length],P(x,.51,.46),P(x+.035,.80,.53),.159,.126,8)
    }
  }
}

function torreOesteP36Calle94(b,[id,pisos,,ring],n,altura,T){
  const vidrio=id===1828547679,arcilla=0xb77f66,paso=vidrio?3.30:3.08,alturaMuro=.27+paso*pisos
  const pts=ring.map(p=>new T.Vector2(...p)),sgn=Math.sign(T.ShapeUtils.area(pts))
  const cotas=ring.map(p=>altura(...p)),base=(Math.max(...cotas)+Math.min(...cotas))*.5
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.14)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+sgn+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.073)continue
    const p=(s,y,d)=>P(x+(s*(X-x)+d*(Z-z))/l,y,z+(s*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
      [a*.43,y*.43,a*.43,h*.43,e*.43,h*.43,e*.43,y*.43])
    const calle=X<x-6
    f(vidrio?'solid':'clay',vidrio?0x6d777a:arcilla,0,l,-.26,alturaMuro,0)
    if(l<3.16)continue
    const N=Math.max(1,Math.round(l/(vidrio?2.79:3.33))),w=l/N
    if(id===740369594&&calle){
      f('solid',0x484d48,.26,l-.25,.24,3.01,-.33)
      f('glass',0x536566,.31,l-.31,.39,2.78,.107)
      for(let a=.49;a<l-.24;a+=n===2?.98:1.96)
        f('steel',0x858b83,a-.023,a+.023,.39,2.77,.135)
      const largo=Math.min(l-.38,9.04)
      if(largo>1.19){
        const a=(l-largo)*.50,e=a+largo
        for(let j=0;j<3;j++){
          const d=.26+j*.21,y=.33-j*.06
          b.face('cement',[p(a,y,d),p(e,y,d),p(e,y,d-.23),p(a,y,d-.23)],0xb0aea1)
        }
      }
    }
    for(let k=id===740369594&&calle?1:0;k<pisos;k++){
      const y=.76+k*paso
      for(let j=0;j<N;j++){
        const a=j*w+(vidrio?.046:.29),e=(j+1)*w-(vidrio?.046:.29)
        f('solid',0x525d5a,a-.023,e+.023,y-.065,y+(vidrio?2.29:1.80),.034)
        f('glass',vidrio?0x718793:0x64716d,a,e,y,y+(vidrio?2.23:1.72),.052)
        if(n===2)f('steel',0x999e98,(a+e)*.5-.020,(a+e)*.5+.020,y,y+(vidrio?2.22:1.71),.071)
      }
      if(calle&&!vidrio&&k){
        const a=.17,e=l-.17,d=.76
        f('clay',arcilla,a,e,y-.28,y-.07,d)
        b.face('cement',[p(a,y-.07,.013),p(a,y-.07,d),p(e,y-.07,d),p(e,y-.07,.013)],0xb5a594)
        f('glass',0x84918b,a+.035,e-.035,y-.051,y+.41,d+.031)
        f('steel',0x4a534b,a,e,y+.40,y+.45,d+.045)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(pts,[])){
    const v=tri.map(i=>P(ring[i][0],alturaMuro,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x92938c)
  }
  if(vidrio){
    b.box('cement',0xa3a5a0,...P(166.27,alturaMuro+.57,-397.4),5.08,1.14,4.14)
    for(let k=0;k<(n===2?8:4);k++){
      const N=n===2?8:4,y=alturaMuro+1.17+k*3.10/N,H=y+3.10/N
      const r=.38-.18*k/N,R=.38-.18*(k+1)/N,c=Math.floor(k*4/N)%2?0xa35f55:0xd5d6cf
      for(let j=0;j<3;j++){
        const a=j*Math.PI*2/3,e=(j+1)*Math.PI*2/3
        const Q=(t,y,d)=>P(165.82+d*Math.cos(t),y,-397.85+d*Math.sin(t))
        b.rod('steel',c,Q(a,y,r),Q(a,H,R),.020,.017,7)
        b.rod('steel',c,Q(a,y,r),Q(e,y,r),.014,.014,6)
        if(n===2)b.rod('steel',c,Q(a,y,r),Q(e,H,R),.013,.013,6)
      }
    }
  }
}

function bandaFucsiaP36Calle94(b,[id,,,ring],n,altura,T){
  const pabellón=id===177089522
  const techo=3.89,base=altura(151.7,-313.0)
  const pts=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(pts))
  const P=(x,y,z)=>[x,base+y-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.072)continue
    const p=(s,y,d=0)=>P(x+(s*(X-x)+d*(Z-z))/l,y,z+(s*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    f('solid',pabellón?0x8f9792:0xc2b9ab,0,l,-.26,techo)
    if(X-x>4&&Math.min(z,Z)<-310){
      f('glass',0x4f6464,.14,l-.14,.32,pabellón?3.47:2.51,.071)
      if(pabellón){
        f('solid',0x444d4b,.07,l-.07,3.40,3.82,.151)
        for(let k=0;k<3;k++){
          const a=.31,e=l-.29,d=.35+k*.24,y=.37-k*.062
          if(e>a+.08)b.face('cement',[p(a,y,d),p(e,y,d),p(e,y,d-.25),p(a,y,d-.25)],0xa9a89b)
        }
        for(let u=.22;u<l-.18;u+=n===2?.78:1.56)f('solid',0x444d4b,u,u+.044,.35,3.45,.159)
      }
      else f('solid',0xab3e6d,.16,l-.16,2.54,3.28,.142)
      for(let u=.31;u<l-.20;u+=n===2?.89:1.78)
        f('steel',0x68716c,u,u+.035,.35,pabellón?3.44:2.49,.099)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(pts,[])){
    const v=tri.map(i=>P(ring[i][0],techo,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x949389)
  }
}

function ambosFrentesP36Calle94(b,n){
  const z=x=>-331.87+.004*(x-181.1)
  for(let x=156.5;x<197.5;x+=3.05){
    const X=Math.min(x+3.05,197.5)
    b.face('paving',[[x,.174,z(x)-.71],[x,.174,z(x)+.71],[X,.174,z(X)+.71],[X,.174,z(X)-.71]],
      0xaa9185,[x/2.9,0,x/2.9,.53,X/2.9,.53,X/2.9,0])
  }
  for(const [x,Z,a,e] of [[168.97,-329.88,1.38,.51],[174.83,-328.55,1.46,.68],[188.3,-328.12,1.26,.67]]){
    const v=[[x-a,.139,Z-e],[x-a,.139,Z+e],[x+a,.139,Z+e],[x+a,.139,Z-e]]
    b.face('solid',v,0x807363)
  }
  b.box('cement',0x9c9a91,176.62,.159,-329.08,.54,.055,.48)
  for(const X of [146.09,149.6]){
    b.rod('steel',0x808984,[X,.21,-314.17],[X,2.84,-314.17],.045,.041,7)
    b.rod('steel',0x808984,[X,2.84,-314.17],[X,2.94,-312.25],.039,.038,7)
  }
  for(let x=146.11;x<149.64;x+=n===2?.26:.51)
    b.rod('steel',0x9a9e97,[x,2.85,-314.13],[x,2.94,-312.24],.023,.023,6)
  const x=173.2,zA=-316.49
  b.rod('steel',0x757a6f,[x,.23,zA],[x,2.52,zA],.028,.025,7)
  for(let j=0;j<8;j++){
    const a=j*Math.PI/4,e=(j+1)*Math.PI/4
    const p=t=>[x+1.02*Math.cos(t),2.22,zA+1.02*Math.sin(t)]
    const v=[[x,2.51,zA],p(e),p(a)]
    b.face('solid',v,j%2?0x446b8b:0x4e7593)
    b.face('solid',[...v].reverse(),0x445f73)
  }
  for(const x of [196.24,199.46]){
    b.rod('steel',0x747c76,[x,.25,-345.32],[x,2.59,-345.32],.037,.033,8)
    b.rod('steel',0x747c76,[x,2.59,-345.32],[x,2.71,-344.19],.035,.034,7)
  }
  b.box('steel',0x747a70,197.85,2.69,-344.83,3.41,.077,1.28,-.015)
  b.box('solid',0xbca34e,199.25,1.34,-345.27,.50,1.69,.11,-.015)
}

function jardínPunto37Calle94(b,n,T,mats){
  for(const [x,z] of [[138.71,-331.42],[144.83,-331.28],[150.02,-331.27]]){
    for(let j=0;j<(n===2?9:5);j++){
      const t=j*2.39996,u=Math.cos(t),v=Math.sin(t),X=x+.62*u,Z=z+.30*v
      b.rod('solid',0x637e51,[X,.18,Z],[X+.14*u,.60,Z+.14*v],.030,.016,6)
      if(j%2===0)b.rod('solid',0x8273a2,[X+.14*u,.60,Z+.14*v],[X+.14*u,.68,Z+.14*v],.047,.044,6)
    }
  }
  b.box('cement',0x919388,149.21,.15,-330.13,.55,.048,.43)
  b.box('grass',0x76844e,153.86,.154,-354.76,5.66,.060,4.81)
  for(let k=0;k<4;k++)b.box('cement',0xb3aba0,151.22+.06*k,.203,-350.29-k*.792,1.19,.058,.61,.017)
  for(const x of [132.58,135.65,140.44]){
    const z=-352.96
    b.rod('solid',0xd4c7af,[x,.35,z],[x,1.42,z],.108,.094,8)
    b.rod('solid',0xdac8ad,[x,1.40,z],[x+.014,1.68,z],.120,.104,9)
    b.box('solid',0xc4b5a1,x,1.10,z,.44,.61,.24)
  }
  const y=1.71,zA=-312.04
  b.rod('steel',0x545956,[142.6,.22,zA],[142.6,2.69,zA],.044,.042,8)
  b.box('solid',0xc4a751,142.60,y+.68,zA,1.32,.76,.132)
  const x=157.43,z=-348.95
  b.rod('cement',0x888c81,[x,.22,z],[x+.035,7.64,z],.066,.047,9)
  b.rod('steel',0x676c67,[x+.028,7.62,z],[x+.026,7.86,z+1.34],.034,.026,8)
  const clave='AvisoSeVendeP37Calle94'
  if(!mats||typeof document==='undefined')return
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=768;c.height=256
    const g=c.getContext('2d')
    g.fillStyle='#b1453f';g.fillRect(0,0,768,256)
    g.fillStyle='#f3edde';g.font='700 125px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle'
    g.fillText('SE VENDE',384,129,696)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  b.face(clave,[[160.19,10.88,-385.34],[160.19,12.01,-385.34],[156.17,12.01,-385.34],[156.17,10.88,-385.34]],
    0xffffff,[1,0,1,1,0,1,0,0])
}

function rótulosCarreraQuince94(T,mats,clave){
  if(!mats||typeof document==='undefined')return null
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=1024;c.height=320
  const g=c.getContext('2d'),coreano=clave==='KoreaBapQuince94'
  g.fillStyle=coreano?'#e4bd5a':'#093953';g.fillRect(0,0,1024,320)
  g.textAlign='center';g.textBaseline='middle'
  g.fillStyle=coreano?'#352c23':'#f1f3ee'
  if(coreano){
    g.font='650 114px Arial, sans-serif';g.fillText('Korea',267,157,385)
    g.font='900 185px Arial, sans-serif';g.fillText('BAP',683,163,484)
  }else{
    g.fillStyle='#f0eee4';g.fillRect(750,0,274,320)
    g.fillStyle='#f0f1ed';g.font='900 160px Arial, sans-serif'
    g.fillText('K',112,159,119)
    g.fillText('TRONIX',466,159,520)
    g.fillStyle='#dc5d49';g.beginPath();g.arc(183,156,13,0,2*Math.PI);g.fill()
    g.fillStyle='#f38770';g.beginPath();g.arc(179,153,4.3,0,2*Math.PI);g.fill()
    g.fillStyle='#ae4543';g.font='italic 600 55px Georgia, serif'
    g.fillText('pasión tecno',885,158,250)
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  mats[clave]=new T.MeshBasicMaterial({map})
  return clave
}

function comerciosCarreraQuince94(b,[id,pisos,,ring],n,altura,T,mats){
  const coreano=id===1331053287,tecno=id===480932167,techo=tecno?5.28:pisos*3.05+.21
  const pts=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(pts))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.074)continue
    const p=(a,y,d=0)=>P(x+(a*(X-x)+d*(Z-z))/l,y,z+(a*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
      [1,0,1,1,0,1,0,0])
    const frente=coreano||tecno?X-x<-6&&Math.max(z,Z)>-354.2:X-x>5&&Math.min(z,Z)<-305
    const lado=coreano&&Z-z<-10&&Math.max(x,X)<115
    const lateralTienda=tecno&&Z-z>12&&Math.min(x,X)>80
    f('solid',coreano?0x942f34:tecno?0xe7e5db:0xc6c7bc,0,l,-.29,techo)
    if(l<2.77)continue
    if(frente||lado||lateralTienda){
      f('glass',0x4e6468,.20,l-.19,.29,tecno?3.05:2.65,.062)
      for(let a=.36;a<l-.23;a+=n===2?1.08:2.16)
        f('steel',0x575b56,a-.023,a+.023,.28,tecno?3.01:2.63,.082)
      if(coreano){
        f('solid',0x302d2c,.16,l-.15,2.58,techo-.20,.09)
        const m=Math.max(1,Math.round(l/.71)),w=l/m
        for(let j=0;j<m;j++)for(let k=0;k<4;k++){
          const a=j*w+.029,e=(j+1)*w-.026,y=2.66+k*.82
          f('solid',0xa94241,a,e,y,y+.753,.135)
        }
        const a=l*.08,e=l*.74,d=.92
        f('solid',0x2e2e2c,a,e,2.64,2.85,d)
        b.face('solid',[p(a,2.85,.056),p(a,2.85,d),p(e,2.85,d),p(e,2.85,.056)],0x2e2e2c)
        b.face('solid',[p(e,2.64,.056),p(e,2.64,d),p(a,2.64,d),p(a,2.64,.056)],0x292c2b)
      }
      if(tecno){
        f('glass',0x536d71,.13,l-.13,3.05,4.20,.089)
        f('steel',0xc7c8bc,.10,l-.10,3.01,3.12,.121)
        for(let a=.36;a<l-.23;a+=n===2?1.08:2.16)
          f('steel',0x6f7770,a-.023,a+.023,3.13,4.19,.111)
      }
      if(coreano||tecno){
        const clave=coreano?'KoreaBapQuince94':'KtronixQuince94'
        const mat=rótulosCarreraQuince94(T,mats,clave)
        if(mat&&(frente||lateralTienda)){
          const a=l*(coreano?.17:frente?.12:.57),e=l*(coreano?.70:frente?.88:.985),y=coreano?3.25:4.30
          f(mat,0xffffff,a,e,y,y+(coreano?1.02:.99),.247)
        }
      }else f('solid',0xcaa752,l*.14,l*.85,2.75,3.43,.126)
    }
    f('cement',0xc8c7bc,.028,l-.028,techo-.16,techo+.091,.094)
  }
  for(const tri of T.ShapeUtils.triangulateShape(pts,[])){
    const v=tri.map(i=>P(ring[i][0],techo,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x92968e)
  }
  if(!coreano&&!tecno){
    for(const x of [117.95,121.48])
      b.box('cement',0xc5c4b8,...P(x,techo+.97,-296.20),.47,1.94,.61)
    b.box('solid',0xac4d68,...P(119.10,techo+.18,-306.1),8.61,.32,.48)
  }
}

function escalinataKoreaQuince94(b,n){
  for(let k=0;k<4;k++)b.box('cement',0xb8b6ac,119.91,.23+k*.12,-351.18-k*.285,9.72,.14,.33,-.012)
  for(const x of [115.23,123.78]){
    b.rod('steel',0x68706b,[x,.26,-351.03],[x,1.08,-351.03],.032,.032,8)
    b.rod('steel',0x68706b,[x,.64,-352.07],[x,1.52,-352.07],.032,.032,8)
    b.rod('steel',0x68706b,[x,1.08,-351.03],[x,1.52,-352.07],.025,.025,7)
  }
  for(const [x,z] of [[112.86,-349.14],[108.31,-332.92]]){
    b.rod('cement',0xa4a39b,[x,.17,z],[x,.20,z],.284,.284,16)
    b.rod('solid',0x737971,[x,.20,z],[x,.209,z],.248,.248,16)
    if(n===2)for(const a of [-.13,0,.13])
      b.rod('steel',0x8c9087,[x-.086,.211,z+a],[x+.086,.211,z+a],.013,.013,5)
  }
}

function edificiosSurQuince94(b,[id,,,ring],n,altura,T){
  const agua=id===575467439,frenteBlanco=id===274779875,blanco=frenteBlanco||agua,magenta=id===308030145,pisos=magenta?5:frenteBlanco?3:4,paso=3.10,alto=pisos*paso+.16
  const pts=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(pts))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.04)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.08)continue
    const p=(s,y,d=0)=>P(x+(s*(X-x)+d*(Z-z))/l,y,z+(s*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    const color=magenta?0xb9beb9:0xe0ded3,calle=X-x>7.1
    f('cement',color,0,l,-.27,alto,0)
    if(l<3.1)continue
    if(agua&&calle)f('solid',0x8aa99b,.077,l-.083,.25,2.54,.126)
    if(magenta){
      f('solid',0xa73f58,.052,l-.054,alto-.44,alto+.08,.096)
      if(calle){
        for(const a of [l*.17,l*.84])f('cement',0xc8c9c0,a-.11,a+.14,.21,alto-.27,.138)
        f('solid',0x627663,l*.19,l*.81,2.72,3.16,.162)
        f('glass',0x576965,l*.20,l*.80,.36,2.61,.141)
      }
    }else if(blanco){
      const N=Math.max(1,Math.round(l/2.43)),w=l/N
      const esquina=X<x-9||Z-z>10&&Math.min(x,X)>79
      if(esquina)
        f('cement',0xa5a6a0,l*.08,l*.53,.28,alto-.07,.093)
      for(let k=0;k<pisos;k++){
        const y=.64+k*paso
        if(frenteBlanco&&calle&&k===0){
          f('solid',0xb9754e,.035,l-.036,2.49,3.11,.116)
          f('glass',0x536864,.17,l-.17,.29,2.42,.094)
          for(let a=.42;a<l-.16;a+=n===2?1.08:2.16)
            f('steel',0x424f4a,a-.028,a+.028,.33,2.39,.124)
        }else if(!agua||k){
          for(let j=0;j<N;j++){
            const a=j*w+.22,e=(j+1)*w-.22
            f('solid',0x4d5855,a-.015,e+.014,y-.07,y+1.79,.118)
            f('glass',0x65797a,a+.046,e-.045,y,y+1.71,.136)
          }
        }
      }
    }else{
      for(let k=0;k<pisos;k++){
        const y=.58+k*paso
        f('solid',0x596260,.18,l-.18,y,y+1.79,.051)
        f('glass',0x687d80,.24,l-.24,y+.047,y+1.75,.066)
        if(k&&calle){
          f('cement',color,l*.18,l*.81,y-.29,y-.04,.39)
          b.face('cement',[p(l*.18,y-.04,.025),p(l*.18,y-.04,.39),
            p(l*.81,y-.04,.39),p(l*.81,y-.04,.025)],color)
        }
        for(let a=.31;a<l-.29;a+=n===2?1.21:2.42)
          f('steel',0x474f4c,a,a+.045,y+.02,y+1.76,.084)
      }
    }
    f('cement',color,.035,l-.035,alto-.21,alto+.068,.126)
  }
  for(const tri of T.ShapeUtils.triangulateShape(pts,[])){
    const v=tri.map(i=>P(ring[i][0],alto,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x9b9d91)
  }
  if(frenteBlanco){
    b.rod('steel',0x898b83,P(77.93,alto+.01,-306.74),P(77.93,alto+1.16,-306.74),.046,.042,8)
    b.rod('steel',0x8c8e86,P(77.46,alto+.77,-306.74),P(78.40,alto+.77,-306.74),.036,.035,8)
  }
  if(magenta){
    for(const [x,z] of [[117.98,-274.32],[135.79,-273.94]])
      b.box('cement',0xced0c5,...P(x,alto+.91,z),.57,1.82,.81,-.02)
  }
}

function mobiliarioQuinceP38Calle94(b,n){
  const x=108.74,z=-348.57
  for(let k=0;k<8;k++)
    b.rod('steel',k%2?0xbca347:0x303632,[x,.20+k*.37,z],[x,.57+k*.37,z],.067,.065,8)
  b.rod('steel',0xc18b49,[x,3.15,z],[x-2.66,3.88,z+.14],.044,.038,8)
  b.box('solid',0x343a35,x-2.45,3.91,z+.13,.25,.53,.18)
  for(const [k,c] of [0x66613f,0x6c6643,0x616f4a].entries())
    b.rod('solid',c,[x-2.44,3.73+k*.15,z+.227],[x-2.44,3.73+k*.15,z+.240],.052,.052,9)
  b.box('solid',0x477957,125.24,1.10,-350.02,.34,1.88,.16,-.018)
  b.box('solid',0x748a69,125.24,1.49,-349.932,.28,.77,.016,-.018)
  b.rod('cement',0xa4a89c,[115.13,.20,-350.61],[115.13,3.27,-350.61],.073,.056,8)
  for(const [y,c] of [[1.54,0xb29878],[1.87,0x8d7469]])
    b.box('solid',c,115.13,y,-350.54,.14,.19,.025)
  for(const x of [118.12,123.07]){
    const Z=-326.51
    b.rod('steel',0x5b644d,[x,.26,Z],[x,2.02,Z],.032,.031,7)
    const cima=[x,2.18,Z]
    for(let j=0;j<9;j++){
      const Q=k=>[x+.83*Math.cos(k*2*Math.PI/9),1.86,Z+.83*Math.sin(k*2*Math.PI/9)]
      b.face('solid',[cima,Q(j),Q(j+1)],j%2?0xba6c83:0xca8596)
    }
  }
}

function marcaCoomevaQuince94(T,mats){
  const clave='CoomevaQuince94'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=1024;c.height=260
    const g=c.getContext('2d')
    g.fillStyle='#39845d';g.fillRect(0,0,1024,260)
    g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f1f1e8'
    g.font='650 124px Arial, sans-serif';g.fillText('Grupo Coomeva',512,135,948)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function ladrilloSynlabP41Calle94(T,mats,juntaClara=false){
  const clave=juntaClara?'LadrilloJuntaClaraCalle94':'LadrilloMateSynlab94'
  if(!mats||typeof document==='undefined')return 'solid'
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=128;c.height=128
    const g=c.getContext('2d')
    g.fillStyle=juntaClara?'#ffffff':'#e9e4db';g.fillRect(0,0,128,128)
    g.fillStyle=juntaClara?'#e2dbd1':'#fff'
    for(let k=0;k<8;k++){
      const x=k%2?32:0
      for(let u=x-64;u<128;u+=64)g.fillRect(u+1,k*16+1,62,14)
    }
    const map=new T.CanvasTexture(c)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    map.wrapS=map.wrapT=T.RepeatWrapping
    mats[clave]=new T.MeshStandardMaterial({map,vertexColors:true,roughness:.91})
  }
  return clave
}

function nombreCentenario94(T,mats){
  if(!mats||typeof document==='undefined')return null
  const clave='Centenario94'
  if(mats[clave])return clave
  const c=document.createElement('canvas')
  c.width=1024;c.height=144
  const g=c.getContext('2d')
  g.textBaseline='middle';g.textAlign='center'
  g.font='600 96px Georgia, serif'
  g.fillStyle='#5c4f42';g.fillText('CENTENARIO',514,78,974)
  g.fillStyle='#d9cbb5';g.fillText('CENTENARIO',511,73,974)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  map.anisotropy=6
  mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.46})
  return clave
}

function arcoResidencial94(b,p,centro,y,radio,alto,d){
  const pie=y-alto
  const v=[[centro-radio,pie],[centro-radio,y]]
  for(let k=1;k<12;k++){
    const q=Math.PI*(1-k/12)
    v.push([centro+radio*Math.cos(q),y+radio*Math.sin(q)])
  }
  v.push([centro+radio,y],[centro+radio,pie])
  const C=p(centro,(pie+y)*.5,d)
  for(let k=0;k<v.length;k++){
    const a=v[k],e=v[(k+1)%v.length]
    b.face('glass',[C,p(...a,d),p(...e,d)],0x52605d)
    if(k>0&&k<v.length-2){
      const X=[centro+(a[0]-centro)*1.08,y+(a[1]-y)*1.08]
      const Z=[centro+(e[0]-centro)*1.08,y+(e[1]-y)*1.08]
      b.face('steel',[p(...a,d+.021),p(...X,d+.021),p(...Z,d+.021),p(...e,d+.021)],0x827b6a)
    }
  }
}

function edificiosQuinceP39Calle94(b,[id,,,ring],n,altura,T,mats){
  const centenario=id===1319150723,vecinoCentenario=id===373176801
  const frenteSurChimenea=id===355219093,frenteSurAncho=id===1165146570,remateSurOeste=id===1545405621
  const norteSynlab=centenario||vecinoCentenario,surSynlab=frenteSurAncho||frenteSurChimenea||remateSurOeste
  if(centenario)ring=ring.flatMap(([x,z])=>Math.abs(x+19.6)<.015&&Math.abs(z+350.8)<.015?
    [[x,z-2.42],[x-2.42,z-.019]]:[[x,z]])
  const torreNorte=id===400514365||norteSynlab,grupos=id===2068133308
  const ladrillo=norteSynlab||surSynlab?ladrilloSynlabP41Calle94(T,mats,surSynlab):'clay'
  const listones=id===2051588423,institución=grupos||listones
  const total=vecinoCentenario?6:torreNorte?7:listones?10:remateSurOeste?9:8
  const color=listones?0xd0c5af:institución?0xc9c1ad:norteSynlab?0x995d47:torreNorte?0xb78065:surSynlab?0xb47b61:0xb1997b
  const base=(Math.min(...ring.map(p=>altura(...p)))+Math.max(...ring.map(p=>altura(...p))))*.5
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.2)),z]
  const [mx,mz]=[ring.reduce((a,[x])=>a+x,0)/ring.length,ring.reduce((a,[,z])=>a+z,0)/ring.length]
  const ático=centenario?ring:ring.map(([x,z])=>[x*.82+mx*.18,z*.80+mz*.20])
  const giro=Math.sign(T.ShapeUtils.area(ring.map(p=>new T.Vector2(...p))))
  for(const [planta,k0,k1] of [[ring,0,total-1],[ático,total-1,total]]){
    for(let i=0;i<planta.length;i++){
      const [x,z]=planta[i],[X,Z]=planta[(i+giro+planta.length)%planta.length],l=Math.hypot(X-x,Z-z)
      if(l<.09)continue
      const p=(a,y,d=0)=>P(x+(a*(X-x)+d*(Z-z))/l,y,z+(a*(Z-z)-d*(X-x))/l)
      const f=(m,c,a,e,y,h,d)=>b.face(m==='clay'?ladrillo:m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
        m==='clay'&&ladrillo!=='clay'?[a/.54,y/.56,a/.54,h/.56,e/.54,h/.56,e/.54,y/.56]:undefined)
      const calle=institución||surSynlab?X-x>5:X-x<-5,mero=institución?'cement':'clay'
      const arcoCentenario=centenario&&calle&&l>12&&k1===total
      f(mero,color,0,l,k0===0?-.31:k0*3.07,k1*3.07+.12,0)
      if(l<2.65)continue
      const N=Math.max(1,Math.round(l/3.39)),w=l/N
      if(arcoCentenario)arcoResidencial94(b,p,l*.49,k0*3.07+1.74,1.09,1.22,.112)
      for(let k=k0;k<k1;k++){
        const y=.48+k*3.07
        if(calle&&k>0&&(frenteSurChimenea||remateSurOeste)){
          const ático=remateSurOeste&&k>=total-2
          f('glass',ático?0x668086:0x394c4d,l*.10,l*.90,ático?y-.29:y+.30,y+(ático?2.19:1.65),.112)
          for(let a=l*.18;a<l*.89;a+=n===2?.95:1.90)
            f('steel',0x56615b,a,a+.039,y+.32,y+(ático?2.17:1.64),.128)
        }
        for(let j=0;j<N;j++){
          if(arcoCentenario&&Math.abs((j+.5)*w-l*.49)<1.9)continue
          if(frenteSurChimenea&&calle&&k===0)continue
          const margen=institución?.17:centenario?1.05:vecinoCentenario?.52:torreNorte?.64:.43
          const a=j*w+margen,e=(j+1)*w-margen
          const estrecho=!institución&&!torreNorte&&(j===0||j===N-1)
          if(e-a<.16)continue
          f('solid',institución?0xb2b7b1:0x586560,a-.051,e+.049,y-.081,y+(estrecho?2.37:norteSynlab?1.52:1.89),.043)
          f('glass',institución?0x708d9e:estrecho?0x596e79:0x677575,a,e,y,y+(estrecho?2.29:norteSynlab?1.45:1.82),.072)
          if(centenario){
            f('steel',0xd4d2c7,a-.046,a+.029,y-.027,y+1.49,.101)
            f('steel',0xd4d2c7,e-.027,e+.043,y-.027,y+1.49,.101)
            f('steel',0xd4d2c7,a,e,y+1.40,y+1.48,.101)
            f('steel',0xd4d2c7,a,e,y-.029,y+.044,.101)
            if((j+k)%3===0)for(let h=y+.94;h<y+1.34;h+=.071)
              f('solid',0x9b9e94,a+.029,e-.027,h,h+.028,.095)
          }
          if(n===2)f('steel',centenario?0xc2c6bd:institución?0xbabfb6:0x69746e,(a+e)*.5-.027,(a+e)*.5+.027,y,y+(estrecho?2.27:norteSynlab?1.42:1.79),.107)
        }
        if(institución){
          f('cement',0xd2cabb,.028,l-.028,y+2.12,y+2.49,.103)
          if(calle&&listones&&k>0){
            f('solid',0x796555,l*.412,l*.565,y-.34,y+2.73,.183)
            for(let a=l*.425;a<l*.553;a+=n===2?.149:.283)
              f('solid',0xa28368,a,a+.068,y-.33,y+2.73,.207)
          }
          if(calle&&k>0){
            f('cement',color,.09,l-.09,y-.32,y-.10,.49)
            b.face('cement',[p(.09,y-.10,.02),p(.09,y-.10,.49),p(l-.09,y-.10,.49),p(l-.09,y-.10,.02)],color)
            if(listones){
              f('glass',0x879a98,.13,l*.399,y-.082,y+.49,.507)
              f('glass',0x879a98,l*.573,l-.14,y-.082,y+.49,.507)
              f('steel',0xa3aa9f,.131,l-.141,y+.47,y+.53,.519)
            }
          }
        }else if(vecinoCentenario&&calle&&k>0){
          const a=l*.074,e=l*.923,d=k>=4?.58:1.03
          f('clay',color,a,e,y-.30,y+.37,d)
          b.face(ladrillo,[p(a,y+.37,.03),p(a,y+.37,d),p(e,y+.37,d),p(e,y+.37,.03)],color)
          f('steel',0xceccc0,a+.052,e-.052,y+.38,y+.43,d+.019)
        }else if(torreNorte&&!norteSynlab&&k&&l>5.2&&(calle||Z-z>8)){
          for(const [a,e] of [[l*.12,l*.39],[l*.62,l*.88]]){
            const d=k>=5?.62:.91
            f('clay',color,a-.059,e+.060,y-.27,y-.091,d)
            b.face('cement',[p(a-.06,y-.091,.028),p(a-.06,y-.091,d),p(e+.06,y-.091,d),p(e+.06,y-.091,.028)],0xcbbaa5)
            f('steel',0x555a52,a,e,y+.46,y+.50,d+.045)
            for(let s=a;s<e;s+=n===2?.133:.26)
              f('steel',0x555a52,s,s+.026,y-.079,y+.49,d+.036)
            if(k%2===0){
              const m=(a+e)*.5
              b.rod('solid',0x738453,p(m,y+.05,d-.28),p(m+.022,y+.34,d-.27),.113,.080,7)
            }
          }
        }else if(calle&&!norteSynlab&&k>0){
          const a=l*.29,e=l*.74,d=k>5?.53:.88
          f('clay',color,a,e,y-.29,y-.09,d)
          b.face('cement',[p(a,y-.09,.029),p(a,y-.09,d),p(e,y-.09,d),p(e,y-.09,.029)],0xc0b5a4)
          if(frenteSurChimenea||remateSurOeste)
            f('clay',color,a+.055,e-.053,y-.072,y+.62,d+.027)
          else if(surSynlab){
            for(let q=a+.065;q<e-.047;q+=n===2?.15:.31)
              f('steel',0x535754,q,q+.031,y-.078,y+.68,d+.048)
          }else f('glass',0x82918d,a+.055,e-.053,y-.072,y+.43,d+.027)
          f('steel',0x515b57,a+.046,e-.044,y+(surSynlab?.67:.41),y+(surSynlab?.72:.46),d+.046)
        }
      }
      if(frenteSurChimenea&&calle&&k0===0&&l>12){
        f('clay',color,.07,l-.07,2.62,3.01,.68)
        for(const q of [.18,.42,.66,.87])arcoResidencial94(b,p,l*q,1.73,1.11,1.56,.203)
        for(const a of [l*.07,l*.295,l*.54,l*.77,l*.974])
          f('clay',color,a-.13,a+.13,.19,2.65,.671)
      }
      if(torreNorte&&calle&&k0===0){
        f('cement',0xc0b3a4,.11,l-.11,.09,.48,.161)
        f('solid',0x4a524b,l*.32,l*.53,.19,2.52,.091)
        f('glass',0x5c6d65,l*.36,l*.49,.31,2.41,.111)
        if(centenario&&l>12){
          f('clay',color,l*.28,l*.62,2.51,3.09,.175)
          const m=nombreCentenario94(T,mats)
          if(m)b.face(m,[p(l*.31,2.62,.196),p(l*.31,3.00,.196),p(l*.60,3.00,.196),p(l*.60,2.62,.196)],0xffffff,[1,0,1,1,0,1,0,0])
          for(let k=0;k<3;k++){
            const y=.19+k*.151,d=1.12-k*.23
            f('clay',color,l*.24,l*.67,y-.15,y,d)
            b.face(ladrillo,[p(l*.24,y,d-.23),p(l*.24,y,d),p(l*.67,y,d),p(l*.67,y,d-.23)],color)
          }
          f('solid',0x745340,l*.72,l*.90,.22,2.31,.14)
          for(let a=l*.725;a<l*.893;a+=.13)
            f('solid',0x604d3d,a,a+.018,.31,2.25,.164)
        }
      }
      if(vecinoCentenario&&calle&&k0===0&&l>10){
        for(let k=0;k<4;k++){
          const y=.19+k*.146,d=1.47-k*.289
          f('cement',0xb0ada1,l*.34,l*.66,y-.15,y,d)
          b.face('cement',[p(l*.34,y,d-.29),p(l*.34,y,d),p(l*.66,y,d),p(l*.66,y,d-.29)],0xc0beb3)
        }
        for(const [a,e] of [[l*.077,l*.30],[l*.70,l*.919]]){
          f('clay',color,a,e,.11,.59,.91)
          b.face('solid',[p(a,.62,.28),p(a,.62,.83),p(e,.62,.83),p(e,.62,.28)],0x767f4d)
          for(let q=a+.22;q<e-.17;q+=n===2?.35:.61)
            b.rod('solid',0x8e9956,p(q,.63,.61),p(q,.95,.64),.142,.108,7)
        }
        for(let a=l*.65;a<l*.80;a+=.085)
          f('steel',0xe5e4dc,a,a+.026,.67,2.61,.374)
      }
      if(listones&&calle&&k0===0){
        f('cement',0xd0c8b8,l*.12,l*.88,.20,.57,.27)
        f('glass',0x647a75,l*.38,l*.67,.33,2.54,.109)
        for(const a of [l*.14,l*.81])f('solid',0x777e5d,a,a+.67,.36,.71,.41)
      }

      if(calle&&!institución&&!torreNorte&&k0===0){
        for(const [a,e,c] of [[l*.10,l*.37,0xd2c8b4],[l*.58,l*.91,0xb47d56]]){
          f('solid',0x464f4d,a,e,.26,2.29,.113)
          f('glass',0x5a6e6a,a+.062,e-.055,.37,2.20,.141)
          f('solid',c,a,e,2.36,2.73,.161)
        }
        for(let k=0;k<3;k++){
          const Y=.28+k*.155,d=1.12-k*.25
          f('clay',color,l*.39,l*.57,Y-.155,Y,d)
          b.face('cement',[p(l*.39,Y,d-.25),p(l*.57,Y,d-.25),p(l*.57,Y,d),p(l*.39,Y,d)],0xbfb4a1)
        }
      }
      if(calle&&grupos&&k0===0){
        const m=marcaCoomevaQuince94(T,mats)
        f('cement',0xb6b3a5,l*.055,l*.93,.20,.85,.118)
        f('glass',0x596e70,l*.09,l*.86,.38,2.75,.157)
        f('solid',0x3b805c,l*.075,l*.92,2.75,4.13,.24)
        if(m)b.face(m,[p(l*.089,2.83,.271),p(l*.089,4.05,.271),p(l*.906,4.05,.271),p(l*.906,2.83,.271)],0xffffff,[1,0,1,1,0,1,0,0])
        for(let k=0;k<4;k++){
          const d=1.61-k*.32,y=.24+k*.14
          f('cement',0xb5b2a4,l*.08,l*.86,y-.14,y,d)
          b.face('cement',[p(l*.08,y,d-.32),p(l*.86,y,d-.32),p(l*.86,y,d),p(l*.08,y,d)],0xb5b2a4)
        }
      }
    }
    const contorno=planta.map(x=>new T.Vector2(...x))
    for(const tri of T.ShapeUtils.triangulateShape(contorno,[])){
      const v=tri.map(i=>P(planta[i][0],k1*3.07+(k1===total?.15:.12),planta[i][1])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0x9b9b90)
    }
  }
  if(centenario){
    for(const [x,z] of [[-40.74,-349.79],[-23.50,-349.90]]){
      b.box('clay',color,x,.355,z,2.30,.44,.65,.007)
      b.box('solid',0x6e774d,x,.59,z,2.18,.08,.54,.007)
      for(const a of [-.66,0,.66])
        b.rod('solid',0x9b9a54,[x+a,.59,z],[x+a+.035,.89,z+.043],.164,.126,8)
    }
    const px=-28.47,pz=-348.14
    b.rod('steel',0x353a36,[px,.18,pz],[px,.64,pz],.058,.054,8)
    b.face('paving',[[-42.49,.264,-347.93],[-42.49,.264,-347.55],[-21.05,.264,-347.66],[-21.05,.264,-348.04]],0x9e725c,
      [0,0,0,1,8,1,8,0])
    const x=-44.29,z=-347.87
    b.rod('solid',0xa4423a,[x,.11,z],[x,.77,z],.112,.102,10)
    b.rod('solid',0xb64a3f,[x,.75,z],[x,.90,z],.13,.055,10)
    b.rod('solid',0xa4423a,[x-.18,.59,z],[x+.18,.59,z],.065,.065,8)
  }
  if(frenteSurChimenea||vecinoCentenario){
    const [x,z]=frenteSurChimenea?[-40.15,-296.47]:[-32.73,-383.43],y=total*3.07
    const chimenea=frenteSurChimenea?3.57:2.33
    b.box('clay',color,...P(x,y+chimenea*.50,z),1.09,chimenea,.98,.013)
    b.box('cement',0x7f7569,...P(x,y+chimenea+.045,z),1.18,.13,1.09,.013)
    if(vecinoCentenario){
      const z=-379.13
      for(const x of [-35.24,-27.94]){
        for(const d of [-1.69,1.69])
          b.rod('steel',0xc4c6bb,P(x,y,z+d),P(x,y+1.85,z+d),.06,.06,8)
        b.rod('steel',0xc4c6bb,P(x,y+1.83,z-1.80),P(x,y+1.83,z+1.80),.083,.083,8)
      }
      for(const d of [-1.65,-.50,.61,1.71])
        b.rod('steel',0xbfc1b5,P(-35.45,y+1.91,z+d),P(-27.73,y+1.91,z+d),.067,.067,8)
    }
  }
}

function jardinesP39Calle94(b,n){
  for(const [x,z,l] of [[68.47,-349.86,3.40],[76.21,-350.12,3.61],[52.79,-348.13,2.96]]){
    b.box('cement',0xb3ad9c,x,.32,z,l,.26,.68,-.022)
    b.box('solid',0x6d7654,x,.462,z,l-.13,.047,.57,-.022)
    for(let d=-l*.43;d<l*.45;d+=n===2?.28:.48)
      b.rod('solid',0x718651,[x+d,.47,z],[x+d+.017,.876,z-.024],.164,.139,7)
  }
  for(const [x,z] of [[63.13,-328.80],[75.84,-329.14],[80.22,-329.08]]){
    b.rod('solid',0x73814f,[x,.21,z],[x,.68,z],.31,.27,8)
    for(const [dx,dz] of [[-.18,.10],[.18,-.10],[.04,.17]])
      b.rod('solid',0xb76b86,[x+dx,.66,z+dz],[x+dx,.81,z+dz],.071,.064,7)
  }
  b.box('solid',0x6d746b,83.05,.51,-330.11,.59,.67,.41)
  b.box('cement',0xa7a596,83.05,.185,-330.11,.74,.12,.56)
  for(let x=64.4;x<80.6;x+=.34)
    b.box('solid',0xc4a765,x,.312,-347.42+.019*(x-64.4),.115,.027,.21,.02)
  const x=86.92
  for(let k=0;k<9;k++){
    const z=-335.96+k*.59
    b.face('paving',[[x-.74,.168,z],[x-.74,.168,z+.31],[x+.77,.168,z+.31],[x+.77,.168,z]],
      0xd9d5c6,[0,0,0,.3,1.4,.3,1.4,0])
  }
  b.box('cement',0x9f9f92,85.11,.46,-331.33,.79,.57,.52)
  for(let q=.07;q<.72;q+=n===2?.105:.21)
    b.rod('steel',0x6d776c,[84.71+q,.24,-331.06],[84.71+q,.68,-331.06],.011,.011,6)
  for(const [x,z,col] of [[54.71,-310.18,0xb55d58],[61.17,-310.63,0x567e95]]){
    b.rod('steel',0x7b8379,[x,.21,z],[x,2.39,z],.025,.025,8)
    const Q=t=>[x+1.03*Math.cos(t),2.04,z+1.03*Math.sin(t)]
    for(let k=0;k<8;k++){
      const v=[[x,2.49,z],Q((k+1)*Math.PI/4),Q(k*Math.PI/4)]
      b.face('solid',v,col);b.face('solid',[...v].reverse(),col)
    }
  }

}

function antejardinesP40Calle94(b,n){
  const z=x=>-333.41+.015*(x-41.14)
  for(const [a,e] of [[21.2,31.6],[31.6,43.7],[43.7,53.2]]){
    b.face('paving',[[a,.227,z(a)-.78],[a,.227,z(a)+.82],[e,.227,z(e)+.82],[e,.227,z(e)-.78]],
      0xbca794,[a/2.9,0,a/2.9,.55,e/2.9,.55,e/2.9,0])
  }
  for(const [x,Z] of [[34.16,-330.19],[46.25,-330.28]]){
    b.box('cement',0xa8a498,x,.211,Z,.62,.13,.56)
    b.rod('solid',0x756c56,[x,.26,Z],[x+.049,2.88,Z+.031],.049,.031,8)
    for(const d of [-.26,.26]){
      b.rod('solid',0x897b61,[x+d,.263,Z],[x+d,1.28,Z],.029,.028,7)
      b.rod('solid',0x8c8069,[x+d,1.11,Z],[x,1.16,Z],.020,.020,6)
    }
    for(let j=0;j<6;j++){
      const a=j*2.39996,u=.47*Math.cos(a),v=.39*Math.sin(a)
      b.rod('solid',0x718456,[x+.05,2.43,Z],[x+u,2.77+(j%3)*.16,Z+v],.151,.059,8)
    }
  }
  for(const [x,Z] of [[22.79,-310.48],[27.84,-310.49]]){
    b.box('cement',0xafab9c,x,.42,Z,4.12,.41,.67,-.028)
    b.box('solid',0x778355,x,.634,Z,3.98,.047,.54,-.028)
    for(let d=-1.79;d<1.82;d+=n===2?.36:.57)
      b.rod('solid',0x738453,[x+d,.66,Z],[x+d+.048,.98,Z+.018],.135,.101,7)
  }
  for(const [x,Z] of [[36.53,-347.98],[49.92,-348.51]]){
    b.rod('cement',0x96998d,[x,.20,Z],[x+.055,6.68,Z+.043],.081,.057,9)
    b.rod('steel',0x5b6259,[x-.279,6.46,Z+.05],[x+.31,6.46,Z+.05],.032,.030,7)
  }
  for(const d of [-.17,.17])
    for(let i=0;i<7;i++){
      const t=i/7,e=(i+1)/7, p=f=>[36.53+13.39*f,6.44-.36*Math.sin(Math.PI*f),-347.93-.53*f+d]
      b.rod('solid',0x50584f,p(t),p(e),.009,.009,5)
    }
}

function marcaSynlabP41Calle94(T,mats){
  if(!mats||typeof document==='undefined')return null
  const clave='SynlabP41Calle94'
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=1024;c.height=225
    const g=c.getContext('2d')
    g.fillStyle='#132d60'
    g.font='800 150px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle'
    g.fillText('SYNLAB',432,116,803)
    g.beginPath();g.moveTo(899,36)
    g.bezierCurveTo(935,108,893,129,862,178)
    g.bezierCurveTo(865,116,891,92,899,36);g.fill()
    g.fillStyle='#2d8c9a'
    g.beginPath();g.moveTo(939,48)
    g.bezierCurveTo(980,102,944,155,887,186)
    g.bezierCurveTo(906,136,944,111,939,48);g.fill()
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map,alphaTest:.42})
  }
  return clave
}

function laboratorioQuinceP41Calle94(b,[,,,ring],n,altura,T,mats){
  const H=4.18,forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const base=altura(5.16,-303.48)
  const Q=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/2.7)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.09)continue
    const p=(a,y,d=0)=>Q(x+(a*(X-x)+d*(Z-z))/l,y,z+(a*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    f('solid',0xf5f5f0,0,l,-.24,H,0)
    const norte=X-x>9&&z<-303
    if(norte){
      f('steel',0x4c5d60,.09,l-.09,.24,2.69,.081)
      f('glass',0x566e72,.17,l-.17,.34,2.58,.111)
      for(let a=.49;a<l-.17;a+=n===2?.82:1.56)
        f('steel',0x788383,a,a+.039,.34,2.59,.132)
      f('solid',0xf4f4ef,.15,l-.14,2.71,3.87,.634)
      for(const [a,e] of [[.15,.45],[l-.44,l-.14]])f('solid',0xf4f4ef,a,e,.11,3.89,.634)
      b.face('cement',[p(.15,3.86,.046),p(.15,3.86,.634),p(l-.14,3.86,.634),p(l-.14,3.86,.046)],0xe3e3db)
      const clave=marcaSynlabP41Calle94(T,mats)
      if(clave)b.face(clave,[p(l*.19,2.87,.659),p(l*.19,3.67,.659),p(l*.81,3.67,.659),p(l*.81,2.87,.659)],0xffffff,[1,0,1,1,0,1,0,0])
      for(const a of [l*.1,l*.19,l*.83,l*.91])b.rod('steel',0x737d76,p(a,.225,1.46),p(a,.88,1.46),.045,.042,8)
    }else if(l>4){
      for(let a=.97;a+1.25<l;a+=2.62){
        f('steel',0x59635f,a-.04,a+1.26,1.38,2.54,.026)
        f('glass',0x596b6f,a,a+1.22,1.42,2.50,.040)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>Q(ring[i][0],H,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0xa09f96)
  }
}

function jardinesSynlabP41Calle94(b,n){
  for(const [a,e,z] of [[-21.04,-5.90,-350.93],[6.28,14.70,-351.50]]){
    b.box('cement',0xa9a89f,(a+e)*.5,.318,z,e-a,.21,.87,-.017)
    for(let x=a+.26;x<e-.14;x+=n===2?.43:.64){
      const Z=z+.017*(x-(a+e)*.5),r=.23+(Math.abs(Math.sin(x*9.4))*.078)
      b.rod('solid',0x647c50,[x,.44,Z],[x,.77,Z],r,r*.77,8)
    }
  }
  for(const x of [-7.85,-6.79])
    b.rod('steel',0x666d64,[x,.23,-349.77],[x,.54,-349.77],.038,.035,8)
  b.box('solid',0x96775d,-7.36,.56,-349.77,1.61,.085,.37,-.012)
  b.box('solid',0x96775d,-7.36,.85,-349.96,1.61,.16,.067,-.012)
  for(const y of [0,1]){
    const x=-5.22+y*.49,z=-349.68+y*.24
    const A=[x,.54,z],E=[x+.93,.54,z+.21],M=[x+.50,.81,z+.11],S=[x+.35,.92,z+.078]
    for(const p of [A,E]){
      const q=t=>[p[0]+.29*Math.cos(t),p[1]+.29*Math.sin(t),p[2]+.064*Math.cos(t)]
      for(let j=0;j<12;j++)
        b.rod('solid',0x303635,q(j*Math.PI/6),q((j+1)*Math.PI/6),.026,.026,6)
    }
    for(const [a,e] of [[A,S],[S,M],[M,A],[M,E],[S,E]])
      b.rod('steel',0x747d79,a,e,.027,.027,6)
  }
  b.box('solid',0xb3b1a6,25.6,1.04,-309.08,11.9,1.80,.23)
  for(const [x,y,c] of [[21.1,.88,0x7d7f9b],[23.7,1.22,0xbfa09b],[26.2,.83,0x516962],[29.1,1.08,0x866a7b]]){
    for(let k=0;k<9;k++){
      const X=x+k*.21,Y=y+.28*Math.sin(k*1.8+x)
      b.rod('solid',c,[X,Y,-309.21],[X+.21,y+.28*Math.sin((k+1)*1.8+x),-309.21],.081,.074,6)
    }
  }
  const x=61.6,z=-277.2
  const torre=y=>[x,y,z]
  for(const dx of [-.51,.51])for(const dz of [-.51,.51])
    b.rod('steel',0xa99e71,[x+dx,.25,z+dz],[x+dx,31.1,z+dz],.052,.046,6)
  for(let y=.6;y<30;y+=2.46){
    b.rod('steel',0xa99e71,[x-.51,y,z-.51],[x+.51,y+2.34,z-.51],.047,.043,6)
    b.rod('steel',0xa99e71,[x-.51,y,z-.51],[x-.51,y+2.34,z+.51],.047,.043,6)
    b.rod('steel',0xa99e71,[x-.51,y,z-.51],[x+.51,y,z-.51],.049,.043,6)
  }
  for(const dz of [-.35,.35]){
    b.rod('steel',0xa99e71,[x-14,30.1,z+dz],[x+11,30.1,z+dz],.059,.044,6)
    for(let a=-14;a<9;a+=2.4)
      b.rod('steel',0xa99e71,[x+a,30.1,z+dz],[x+a+1.2,31.02,z],.049,.041,6)
  }
  b.rod('steel',0xa99e71,[x-14,31.02,z],[x+11,31.02,z],.051,.044,6)
  b.rod('steel',0x8d896d,torre(30.18),[x+10,30.18,z],.039,.033,6)
  b.box('solid',0x888477,x+9.8,29.66,z,2.16,.89,1.37)

}

function frentesResidencialesP43Calle94(b,[id,,,ring],n,altura,T,mats){
  const casa=id===1888712863,norte=id===38741105,total=casa?1:norte?8:7,paso=casa?3.61:3.06
  const tono=norte?0xb77b5d:0xb47b61,claro=0xe0dfd7,H=total*paso+.28
  const ladrillo=ladrilloSynlabP41Calle94(T,mats,true)
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.05)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.09)continue
    const p=(a,y,d=0)=>P(x+(a*(X-x)+d*(Z-z))/l,y,z+(a*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
      m===ladrillo?[a/.54,y/.56,a/.54,h/.56,e/.54,h/.56,e/.54,y/.56]:undefined)
    const calle=norte||casa?X-x<-6:X-x>6
    f(casa?'solid':ladrillo,casa?claro:tono,0,l,-.26,H,0)
    if(l<1.4)continue
    if(casa){
      if(calle){
        f('solid',0x373e3d,.195,l-.19,.27,2.95,.061)
        f('glass',0x34474a,l*.31,l-.24,.41,2.72,.088)
        f('solid',0x6c736e,l*.055,l*.276,.29,2.43,.103)
        for(let y=.42;y<2.39;y+=.146)f('solid',0x555e59,l*.062,l*.27,y,y+.019,.126)
        for(const a of [l*.45,l*.80]){
          b.rod('cement',0xa39f94,p(a,.20,.97),p(a,.49,.97),.228,.257,9)
          b.rod('solid',0x667d4f,p(a,.47,.97),p(a+.027,.98,.99),.196,.052,9)
        }
        for(let a=.63;a<l-.23;a+=n===2?.91:1.49)f('steel',0x515b56,a,a+.046,.42,2.75,.106)
      }
      f('cement',claro,.01,l-.01,H-.23,H+.044,.26)
      continue
    }
    const módulos=Math.max(1,Math.round(l/(norte?2.76:3.16))),w=l/módulos
    for(let k=0;k<total;k++){
      const y=.54+k*paso
      for(let j=0;j<módulos;j++){
        if(norte&&calle&&k===total-1&&j===Math.floor(módulos/2))continue
        const a=j*w+.30,e=(j+1)*w-.30
        if(e-a<.44)continue
        f('steel',0x454c46,a-.087,e+.088,y-.083,y+1.85,.087)
        f('glass',0x4f5f5b,a,e,y+.025,y+1.74,.109)
        if(n===2)f('steel',0x686c64,(a+e)*.50-.023,(a+e)*.50+.023,y+.025,y+1.75,.130)
        if(norte&&calle&&k===0)
          for(let d=a+.04;d<e-.02;d+=n===2?.092:.153)
            f('steel',0xb3b8ac,d,d+.019,y+.036,y+1.68,.172)
      }
      if(calle&&!norte&&k>0){
        f(ladrillo,tono,.20,l-.21,y-.23,y+.33,.68)
        b.face('cement',[p(.20,y+.34,.037),p(.20,y+.34,.68),p(l-.21,y+.34,.68),p(l-.21,y+.34,.037)],0xc3b7a5)
        f('steel',0x535b55,.21,l-.22,y+.34,y+.39,.706)
      }
    }
    f(ladrillo,tono,.04,l-.04,H-.43,H+.078,.096)
    if(norte&&calle&&l>8){
      arcoResidencial94(b,p,l*.50,H-1.31,1.09,1.62,.128)
      const a=l*.075,e=l*.57,alto=6.21,d=1.51
      f(ladrillo,tono,a,e,0,alto,d)
      b.face('cement',[p(a,alto,.026),p(a,alto,d),p(e,alto,d),p(e,alto,.026)],0xb8ada0)
      for(const u of [a,e]){
        const v=[p(u,0,.01),p(u,alto,.01),p(u,alto,d),p(u,0,d)]
        b.face(ladrillo,u===a?v:v.reverse(),tono)
      }
      for(let k=0;k<2;k++){
        const y=.58+k*paso
        f('steel',0x5d645d,a+.19,e-.19,y-.031,y+1.91,d+.061)
        f('glass',0x5a6d69,a+.26,e-.26,y+.018,y+1.82,d+.092)
        for(let u=a+.28;u<e-.20;u+=n===2?.15:.32)
          f('steel',0xa6ada0,u,u+.023,y+.016,y+1.85,d+.123)
      }
      f('steel',0x6e776d,a,e,alto+.62,alto+.67,d+.025)
      for(let u=a;u<e;u+=n===2?.157:.29)
        f('steel',0x6e776d,u,u+.022,alto+.02,alto+.65,d+.021)
      for(const u of [a+.56,(a+e)*.50,e-.52]){
        b.rod('clay',tono,p(u,alto+.03,1.10),p(u,alto+.28,1.10),.204,.239,9)
        b.rod('solid',0x7b8b53,p(u,alto+.24,1.10),p(u,alto+.59,1.09),.171,.110,8)
      }
      f(ladrillo,tono,.13,l-.13,.03,.62,2.62)
      b.face('paving',[p(.13,.62,.10),p(.13,.62,2.62),p(l-.13,.62,2.62),p(l-.13,.62,.10)],
        tono,[0,0,0,2,l*.43,2,l*.43,0])
      f(ladrillo,tono,.22,l*.38,.62,.97,2.43)
      b.face('cement',[p(.22,.97,2.03),p(.22,.97,2.43),p(l*.38,.97,2.43),p(l*.38,.97,2.03)],0xb4a596)
      for(let k=0;k<3;k++){
        const y=.20+k*.15,d=3.24-k*.24
        f(ladrillo,tono,l*.63,l*.93,y-.15,y,d)
        b.face('paving',[p(l*.63,y,d-.24),p(l*.63,y,d),p(l*.93,y,d),p(l*.93,y,d-.24)],tono)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>P(ring[i][0],H,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,casa?0xc1c2b9:0x96978e)
  }
}

function antejardinesP43Calle94(b,n){
  for(const [x,z] of [[-61.17,-348.35],[-61.17,-329.82]]){
    for(const a of [-.27,.27]){
      b.rod('steel',0x8c9590,[x+a,.41,z],[x+a,.79,z],.184,.188,12)
      b.rod('steel',0x575f57,[x+a,.79,z],[x+a,.836,z],.191,.181,12)
    }
    b.rod('steel',0x515951,[x,.20,z],[x,.76,z],.036,.032,8)
    b.rod('steel',0x515951,[x-.30,.56,z],[x+.30,.56,z],.030,.030,8)
  }
  const zSeto=x=>-351.79+.013*(x+78),Y=(x)=>1.65+.067*Math.sin(x*2.12)
  const a=-94.47,e=-69.16
  b.box('solid',0x4a633d,(a+e)*.5,.84,zSeto((a+e)*.5),e-a,1.29,.52,-.013)
  for(let x=a;x<e;x+=n===2?.28:.44){
    const X=Math.min(e,x+(n===2?.28:.44)),z=zSeto(x),Z=zSeto(X),y=Y(x),H=Y(X)
    const tinte=[0x63794b,0x597545,0x536b40][Math.floor((x-a)*8)%3]
    b.face('solid',[[x,.24,z+.26],[X,.24,Z+.26],[X,H,Z+.23],[x,y,z+.23]],tinte)
    b.face('solid',[[x,y,z+.23],[X,H,Z+.23],[X,H-.09,Z-.22],[x,y-.09,z-.22]],0x617849)
    for(const q of [.94,1.32])
      b.rod('solid',tinte,[x,q,z+.25],[X,q+.09,Z+.31],.071,.032,6)
  }
  for(let x=a;x<=e;x+=1.28)
    b.rod('steel',0x344b3c,[x,.13,zSeto(x)+.31],[x,1.24,zSeto(x)+.31],.019,.019,7)
  const tx=-81.73,tz=-356.49
  b.rod('solid',0x736959,[tx,.15,tz],[tx+.15,4.05,tz],.132,.074,9)
  for(let j=0;j<(n===2?20:13);j++){
    const a=j*2.39996,r=1.5+.90*((j%5)/4),x=tx+Math.cos(a)*r,z=tz+Math.sin(a)*r
    const y=4.21+(j%4)*.66
    b.rod('solid',0x756855,[tx+.15,3.05+(.084*j),tz],[x,y,z],.041,.021,7)
    b.rod('solid',j%3?0x797390:0x687758,[x-.43,y-.19,z-.29],[x+.33,y+.43,z+.28],.51,.33,7)
  }
  const X=-54.62,Z=-348.04
  b.rod('steel',0x808580,[X,.14,Z],[X,7.65,Z],.097,.061,9)
  b.rod('steel',0x7c827c,[X,7.60,Z],[X-.15,7.77,Z+1.22],.042,.031,8)
  b.box('steel',0x999d94,X-.15,7.73,Z+1.24,.28,.13,.41,.032)
  const xH=-50.22,zH=-348.76
  b.rod('solid',0xa34740,[xH,.18,zH],[xH,.86,zH],.119,.106,9)
  b.rod('solid',0xb35044,[xH,.84,zH],[xH,.98,zH],.129,.054,8)
  b.rod('solid',0xa34740,[xH-.18,.57,zH],[xH+.18,.57,zH],.072,.070,8)
  for(const [x,z] of [[-77.52,-331.75],[-71.29,-331.65],[-58.23,-331.50],[-52.32,-331.48]]){
    for(let k=0;k<(n===2?12:8);k++){
      const a=k*2.39996
      b.rod('solid',k%3?0x718653:0x8a9b61,[x,.21,z],[x+.39*Math.cos(a),.59+k%3*.064,z+.38*Math.sin(a)],.032,.010,6)
    }
    b.rod('solid',0x7b86a0,[x,.22,z],[x+.044,.83,z+.031],.015,.040,6)
  }
  const sendero=x=>-335.66+.009*(x+64),carril=x=>-327.01+.0076*(x+64)
  for(let x=-80.25;x<-48.3;x+=5.34){
    const e=x+5.34,z=sendero(x),Z=sendero(e)
    b.face('paving',[[x,.272,z-.57],[x,.272,z+.57],[e,.272,Z+.57],[e,.272,Z-.57]],
      0xa76d56,[x*.86,0,x*.86,2,e*.86,2,e*.86,0])
    const c=carril(x),C=carril(e)
    b.face('paint',[[x,.111,c],[x,.111,c+.10],[e,.111,C+.10],[e,.111,C]],0xcaa34b)
  }
  for(const x of [-66.11,-64.51,-62.91]){
    const z=-348.28
    b.rod('steel',0x59645d,[x-.34,.23,z],[x-.30,.82,z],.028,.028,8)
    b.rod('steel',0x59645d,[x-.30,.82,z],[x+.30,.82,z],.028,.028,8)
    b.rod('steel',0x59645d,[x+.30,.82,z],[x+.34,.23,z],.028,.028,8)
  }
}

function edificiosP44Calle94(b,[id,,,ring],n,altura,T,mats){
  const casa=id===1687140704,gris=id===911471856,ladrillo=!casa&&!gris
  const planta=ladrillo?ladrilloSynlabP41Calle94(T,mats,true):'solid'
  const terraza=id===283498111||id===1217392642||id===1417522627
  const conjunto=id===2061812665||id===261035027
  const residencialP49=terraza
  const escalonado=id===1417522627
  const hilera=terraza||id===1103045188
  const tono=casa?0xecece4:gris?0x626a67:conjunto?0xae7558:residencialP49?0x855644:hilera?0xa36a52:0xb47a5d
  const fondo=id===478821555,norteNuevo=terraza||id===2061812665||id===261035027||id===1103045188
  const surNuevo=id===1287364326||id===1201128984,pisos=casa?2:gris?8:fondo||norteNuevo?6:surNuevo?7:5,paso=3.08
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const [mx,mz]=ring.reduce(([x,z],p)=>[x+p[0]/ring.length,z+p[1]/ring.length],[0,0])
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const Q=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.07)),z]
  const alta=ring.map(([x,z])=>[x*.75+mx*.25,z*.71+mz*.29])
  const ático=id===261035027?alta.map(([x,z])=>[x*.83+mx*.17,z*.86+mz*.14]):alta
  const intermedio=ring.map(([x,z])=>[x*.90+mx*.10,z*.89+mz*.11])
  const tramos=escalonado?[[ring,0,4],[intermedio,4,5],[ático,5,6]]:
    ladrillo&&!fondo?[[ring,0,pisos],[ático,pisos,pisos+1]]:[[ring,0,pisos]]
  for(const [anillo,desde,hasta] of tramos){
    for(let i=0;i<anillo.length;i++){
      const [x,z]=anillo[i],[X,Z]=anillo[(i+giro+anillo.length)%anillo.length],l=Math.hypot(X-x,Z-z)
      if(l<.08)continue
      const P=(a,y,d=0)=>Q(x+(a*(X-x)+d*(Z-z))/l,y,z+(a*(Z-z)-d*(X-x))/l)
      const f=(m,c,a,e,y,H,d=0)=>b.face(m,[P(a,y,d),P(a,H,d),P(e,H,d),P(e,y,d)],c,
        m===planta&&ladrillo?[a/.54,y/.56,a/.54,H/.56,e/.54,H/.56,e/.54,y/.56]:undefined)
      const calle=gris||surNuevo?X-x>5:x-X>5
      if(hilera&&calle&&l>5.2){
        const bajo=desde*paso,alto=hasta*paso+.14
        const marco=residencialP49?0x99958b:0x3e4544,vidrio=id===283498111?0x344649:0x455456
        if(desde===0){
          f(planta,tono,0,l,-.27,2.68,-.48)
          if(escalonado){
            for(const u of [.18,.37,.56,.74]){
              f('steel',marco,l*u,l*u+.98,.81,2.23,-.427)
              f('glass',0x52625d,l*u+.05,l*u+.93,.87,2.17,-.388)
            }
          }else{
            f('glass',0x353f3d,l*.14,l*.83,.58,2.33,-.447)
            for(let u=l*.15;u<l*.82;u+=1.44)
              f('steel',marco,u,u+.050,.58,2.33,-.423)
          }
          for(const [a,e] of [[0,l*.11],[l*.44,l*.49],[l*.88,l]])
            f(planta,tono,a,e,-.25,2.70,.067)
          b.face('solid',[P(0,2.69,-.48),P(0,2.69,.073),P(l,2.69,.073),P(l,2.69,-.48)],0x81776b)
        }
        f(planta,tono,0,l,desde?bajo:2.70,alto)
        for(let k=Math.max(1,desde);k<hasta;k++){
          const y=k*paso
          const A=id===283498111?.073:.13,E=id===283498111?.92:.85
          if(escalonado){
            const N=Math.max(2,Math.round(l/2.69)),w=l/N
            for(let i=0;i<N;i++){
              const a=i*w+.26,e=(i+1)*w-.23
              f('steel',marco,a,e,y+.77,y+2.37,.078)
              f('solid',0x5d6b65,a+.052,e-.049,y+.82,y+2.30,.106)
              if(i%3===0)f('solid',0xaaa99a,a+.075,a+.34,y+.92,y+2.24,.119)
            }
          }else{
            f('steel',marco,l*A,l*E,y+.61,y+2.41,.064)
            f('glass',vidrio,l*A+.042,l*E-.046,y+.67,y+2.37,.104)
          }
          if(residencialP49){
            f(planta,tono,.04,l-.04,y+.22,y+.53,.117)
            f('steel',0x504943,l*A,l*E,y+.54,y+.595,.123)
          }
          if(!escalonado)for(let u=l*A+.79;u<l*E-.10;u+=n===2?1.02:1.69)
            f('steel',marco,u,u+.045,y+.67,y+2.38,.131)
          if(id===1217392642)f(planta,tono,l*.47,l*.56,y-.37,y+2.71,.151)
          if(l>8){
            const a=l*.59,e=l*.97,d=desde?.40:id===1417522627?1.08:.77
            f(planta,tono,a,e,y+.08,y+.63,d)
            b.face('solid',[P(a,y+.63,.013),P(a,y+.63,d),P(e,y+.63,d),P(e,y+.63,.013)],tono)
            f('steel',residencialP49?0x3d403b:marco,a+.038,e-.034,y+.94,y+.99,d+.024)
            for(let u=a+.10;u<e-.07;u+=n===2?.17:.26)
              f('steel',residencialP49?0x3d403b:marco,u,u+.024,y+.62,y+.95,d+.024)
            if(terraza&&(k===3||k>=5))for(let u=a+.24;u<Math.min(a+1.9,e-.12);u+=.32)
              b.rod('solid',0x687c4c,P(u,y+.62,d-.17),P(u+.03,y+.91,d-.17),.172,.105,7)
          }
        }
        if(id===1103045188&&desde===0){
          f('steel',marco,l*.85,l*.98,2.78,alto-.20,.144)
          f('glass',vidrio,l*.871,l*.959,2.86,alto-.28,.177)
          for(let k=1;k<hasta;k++)
            f('steel',marco,l*.86,l*.969,k*paso+.23,k*paso+.32,.202)
        }
        f('steel',marco,.11,l-.11,alto+.50,alto+.56,.106)
        for(let u=.16;u<l-.12;u+=n===2?.22:.33)
          f('steel',marco,u,u+.022,alto,alto+.51,.107)
        continue
      }
      f(planta,tono,0,l,desde?desde*paso:-.29,hasta*paso+.14)
      if(l<1.8)continue
      if(gris&&calle){
        f('clay',0xa77d67,.12,l*.29,.08,hasta*paso-.16,.17)
        for(const a of [.04,l*.30,l*.94])f('steel',0x293131,a,a+.12,.11,hasta*paso,.246)
        for(let k=1;k<hasta;k++)f('steel',0x313837,.057,l*.96,k*paso-.06,k*paso+.12,.224)
      }
      if(surNuevo&&calle&&l>8){
        f('steel',0x56615e,l*.32,l*.49,.24,hasta*paso-.23,.078)
        f('glass',0x4c6571,l*.336,l*.476,.30,hasta*paso-.30,.126)
        for(let k=1;k<hasta;k++)f('steel',0x687872,l*.335,l*.48,k*paso,k*paso+.094,.15)
      }
      for(let k=desde;k<hasta;k++){
        const y=.58+k*paso
        const N=gris?1:Math.max(1,Math.round(l/(casa?3.6:3.05))),w=l/N
        for(let j=0;j<N;j++){
          const a=j*w+(gris?.14:.32),e=(j+1)*w-(gris?.14:.32)
          if(e-a<.18)continue
          if(casa&&calle&&k===0){
            f('solid',0x6e756e,a,e,.21,2.39,.081)
            for(let h=.35;h<2.33;h+=.145)f('solid',0x59635d,a+.018,e-.018,h,h+.019,.103)
          }else{
            f('steel',gris?0x303e3f:conjunto?0x484f4a:norteNuevo||surNuevo?0xb8b9ad:0x626963,a-.05,e+.052,y-.054,y+1.76,.052)
            f('glass',gris?0x455c65:0x647471,a,e,y,y+1.67,.073)
            if(ladrillo&&calle&&k>0&&!fondo&&!conjunto&&l>9)f('glass',0x596c6b,a-.16,e+.17,y+.09,y+1.73,.099)
            for(let u=a+.65;u<e-.11;u+=n===2?1.17:2.16)
              f('steel',0x565f59,u,u+.032,y,y+1.66,.094)
          }
        }
        if(calle&&(gris||ladrillo)&&k>0){
          const a=gris?l*.33:surNuevo?l*.57:l*.24,e=gris?l-.10:l*.86,d=gris?.64:desde?.36:.79
          const borde=gris?0x676e69:norteNuevo||surNuevo?tono:0xc6c1b4
          f(norteNuevo||surNuevo?planta:'solid',borde,a,e,y-.28,y-.044,d)
          b.face('solid',[P(a,y-.045,.018),P(a,y-.045,d),P(e,y-.045,d),P(e,y-.045,.018)],gris?0x949a93:0xc6c6bc)
          if(conjunto){
            for(let q=a+.06;q<e-.06;q+=n===2?.135:.213)
              f('steel',0x494f49,q,q+.025,y-.035,y+.48,d+.046)
          }else f('glass',gris?0x748885:0x81918e,a+.053,e-.051,y-.04,y+.45,d+.016)
          f('steel',gris?0x353d38:0x535e59,a+.05,e-.05,y+.459,y+.507,d+.057)
        }
        if(surNuevo&&id===1287364326&&calle&&l>9&&k>0){
          f('steel',0x48544e,l*.42,l*.56,y-.43,y+2.16,.157)
          f('glass',0x3f5558,l*.427,l*.553,y-.38,y+2.12,.189)
          f('steel',0x77807a,l*.49,l*.492,y-.371,y+2.11,.208)
        }
        if(id===1103045188&&calle&&l>9&&k>1){
          f('glass',0x42595c,l*.68,l*.89,y-.10,y+1.81,.131)
          f('steel',0x697975,l*.74,l*.744,y-.099,y+1.80,.154)
        }
        if(norteNuevo&&!conjunto&&calle&&k){
          const a=l*.12,e=l*.86
          f('steel',0x89908b,a,e,y-.21,y-.15,.222)
          f('glass',0x647474,a,e,y+.11,y+1.57,.127)
          for(let u=a+.85;u<e-.10;u+=n===2?1.04:1.68)
            f('steel',0xd1cfc4,u,u+.039,y+.12,y+1.55,.157)
        }
      }
      f(ladrillo?planta:'solid',ladrillo?tono:0xc4c7c1,.024,l-.027,hasta*paso-.11,hasta*paso+.16,.126)
      if(ladrillo&&calle&&l>7&&desde===0&&!fondo&&!norteNuevo&&!surNuevo){
        f('solid',0x4e534e,l*.43,l*.75,.18,2.39,.137)
        for(let y=.37;y<2.29;y+=.137)f('solid',0x62695e,l*.44,l*.74,y,y+.019,.166)
        f('glass',0x455756,l*.18,l*.32,.26,2.39,.124)
        for(const a of [l*.07,l*.78]){
          const e=a+l*.155
          f(planta,tono,a,e,.104,.56,.86)
          b.face('solid',[P(a,.566,.17),P(a,.566,.86),P(e,.566,.86),P(e,.566,.17)],0x797753)
          for(let u=a+.19;u<e-.12;u+=.27)
            b.rod('solid',0x73834f,P(u,.56,.53),P(u+.023,.84,.54),.119,.096,8)
        }
        const Y=hasta*paso+.14
        f('glass',0x869a97,l*.13,l*.89,Y+.018,Y+.68,.244)
        f('steel',0x6b7772,l*.13,l*.89,Y+.69,Y+.736,.263)
        for(const a of [l*.17,l*.45,l*.82]){
          b.rod('steel',0x67756e,P(a,Y,.06),P(a,Y+2.12,.06),.038,.039,8)
          b.rod('steel',0x67756e,P(a,Y+2.12,.08),P(a,Y+2.12,-1.12),.050,.048,8)
        }
        b.rod('steel',0x67756e,P(l*.14,Y+2.12,.07),P(l*.87,Y+2.12,.07),.051,.051,8)
      }
      if(norteNuevo&&calle&&desde>0&&l>4){
        const Y=hasta*paso+.17
        if(id===261035027){
          const p0=P(.05,Y+.30,.36),p1=P(.05,Y+.63,-1.10),p2=P(l-.05,Y+.63,-1.10),p3=P(l-.05,Y+.30,.36)
          b.face('clay',[p0,p1,p2,p3],0x9c6854,[0,0,0,3,l*.72,3,l*.72,0])
          f('solid',0x8e604d,.045,l-.046,Y+.18,Y+.31,.371)
        }
        f('steel',0x55605a,.10,l-.11,Y+.61,Y+.66,.102)
        for(let a=.16;a<l-.12;a+=n===2?.13:.22)
          f('steel',0x5b675f,a,a+.027,Y+.019,Y+.62,.097)
      }
      if(gris&&calle&&l>5&&desde===0){
        f('solid',0x262a28,l*.30,l*.65,.18,2.63,.178)
        for(let y=.33;y<2.55;y+=.148)f('solid',0x414744,l*.312,l*.639,y,y+.015,.205)
      }
      if(casa&&calle&&l>7){
        f('solid',0xc6c7bc,l*.67,l*.81,1.34,1.69,.174)
        for(const a of [l*.085,l*.90]){
          b.rod('cement',0x96988e,P(a,.23,.85),P(a,.54,.85),.27,.29,8)
          b.rod('solid',0x667b4d,P(a,.49,.85),P(a,1.31,.85),.224,.078,9)
        }
      }
    }
    for(const tri of T.ShapeUtils.triangulateShape(anillo.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>Q(anillo[i][0],hasta*paso+.14,anillo[i][1])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0xa8aa9f)
    }
  }
  if(gris){
    b.box('cement',0x777f78,...Q(-110.43,pisos*paso+.74,-292.23),4.21,1.21,4.97,.014)
    b.box('cement',0x7c817b,...Q(-113.92,pisos*paso+.58,-287.52),2.34,.88,2.61,.014)
    b.box('steel',0x505957,...Q(-113.92,pisos*paso+1.09,-287.52),2.51,.163,2.81,.014)
  }
  if(id===1217392642){
    const y=(pisos+1)*paso+.14
    for(const x of [-241.26,-232.29]){
      for(const z of [-357.40,-361.14])
        b.rod('steel',0x555a51,Q(x,y,z),Q(x,y+2.33,z),.049,.045,8)
      b.rod('steel',0x555a51,Q(x,y+2.30,-357.28),Q(x,y+2.30,-361.26),.055,.052,8)
    }
    for(let z=-361.16;z<-357.26;z+=n===2?.31:.53)
      b.rod('steel',0x686c60,Q(-241.36,y+2.32,z),Q(-232.19,y+2.32,z),.036,.036,7)
    for(const x of [-240.8,-237.0,-233.2]){
      b.box('clay',tono,...Q(x,y+.17,-360.97),1.48,.31,.48)
      b.rod('solid',0x566d44,Q(x,y+.30,-360.97),Q(x+.04,y+.76,-360.97),.255,.154,8)
    }
  }
  if(terraza){
    const y=(escalonado?6:pisos+1)*paso+.14
    const z=mz-3.4
    for(const x of [mx-2.5,mx+1.6]){
      b.box('clay',tono,...Q(x,y+.98,z),1.04,1.96,1.20,.018)
      b.box('cement',0x867d6d,...Q(x,y+2.00,z),1.12,.093,1.27,.018)
    }
  }
  if(id===1287364326||id===1103045188){
    const [x,z]=id===1287364326?[-153.96,-300.24]:[-198.74,-357.74]
    const y=(pisos+1)*paso+.16
    const altura=id===1103045188?2.95:2.28
    b.box('solid',tono,...Q(x,y+altura*.50,z),.94,altura,.88,.016)
    b.box('cement',0x817a6b,...Q(x,y+altura+.06,z),1.07,.116,.99,.016)
  }
}

function acerasP44Calle94(b,n){
  const Q=(x,y,d)=>[x,y,-347.32+.0103*(x+99)+d]
  for(const [a,e] of [[-117.02,-112.18],[-107.49,-96.50],[-93.65,-86.37]]){
    b.face('paving',[Q(a,.285,-1.48),Q(a,.285,-.24),Q(e,.285,-.24),Q(e,.285,-1.48)],0xa79890,[0,0,0,1,5,1,5,0])
    b.face('solid',[Q(a,.133,-.19),Q(a,.133,-.103),Q(e,.133,-.103),Q(e,.133,-.19)],0xc6a049)
  }
  for(const x of [-109.32,-107.99,-104.12]){
    const z=-349.03
    b.rod('steel',0x717976,[x-.28,.23,z],[x-.25,.80,z],.031,.031,7)
    b.rod('steel',0x717976,[x-.25,.80,z],[x+.25,.80,z],.031,.031,7)
    b.rod('steel',0x717976,[x+.25,.80,z],[x+.28,.23,z],.031,.031,7)
  }
  for(let x=-94.94;x<-82.31;x+=n===2?.33:.58){
    const z=-353.47+.03*(x+94),h=1.63+.10*Math.sin(x*2.1)
    b.rod('solid',0x657b50,[x,.25,z],[x+.035,h,z],.235,.200,8)
  }
  const x=-103.77,z=-347.80
  b.rod('steel',0x848b82,[x,.20,z],[x,7.82,z],.096,.055,9)
  b.rod('steel',0x818a80,[x,7.76,z],[x-.18,8.01,z+1.36],.044,.029,8)
  b.box('steel',0xa0a49a,x-.18,7.99,z+1.35,.26,.10,.40,.038)
  for(const [x,z] of [[-88.30,-333.07],[-106.15,-333.03],[-117.04,-333.04]]){
    const C=[x,.222,z],p=a=>[x+Math.cos(a)*.63,.222,z+Math.sin(a)*.63]
    for(let i=0;i<12;i++)b.face('solid',[C,p((i+1)*Math.PI/6),p(i*Math.PI/6)],0x827159)
  }
  for(const [x,z] of [[-99.91,-313.17],[-114.05,-312.84]]){
    b.rod('solid',0x655f4c,[x,.22,z],[x+.025,5.18,z],.105,.044,8)
    for(let k=0;k<4;k++){
      const y=2.19+k*.89,r=1.43-k*.28
      for(let i=0;i<(n===2?10:7);i++){
        const a=i*2.39996
        b.rod('solid',i%3?0x4b6348:0x52694d,[x,y,z],
          [x+Math.cos(a)*r,y+.31,z+Math.sin(a)*r],.128,.051,8)
      }
    }
  }
}

function murosYBanderaP45Calle94(b,n,T,mats){
  const Z=x=>-349.10+.010*(x+148)
  const P=(x,y,d=0)=>[x,y,Z(x)+d]
  for(const [a,e] of [[-166.82,-157.69],[-153.54,-143.64],[-139.21,-133.25]]){
    b.face('cement',[P(e,.23),P(e,1.18),P(a,1.18),P(a,.23)],0xa89b81)
    b.face('cement',[P(a,1.17,-.41),P(a,1.17),P(e,1.17),P(e,1.17,-.41)],0xb7aa91)
    for(let k=0;k<3;k++){
      const y=.31+k*.272
      for(let x=a+.09+(k%2)*.28;x<e-.22;x+=.51){
        const X=Math.min(x+.47,e-.06),c=[0xbeb096,0xb1a186,0x9c9078,0xc4b599][Math.floor((x-a)*11+k)%4]
        b.face('cement',[P(X,y+.027,.017),P(X-.041,y+.23,.026),P(x+.025,y+.210,.021),P(x,y+.006,.017)],c)
      }
    }
    for(let x=a+.10;x<e-.06;x+=n===2?.124:.205){
      b.rod('steel',0x2d3330,P(x,1.18,-.12),P(x,2.03,-.12),.015,.013,6)
    }
    b.rod('steel',0x2d3330,P(a,2.00,-.12),P(e,2.00,-.12),.028,.026,7)
    b.rod('steel',0x2d3330,P(a,1.27,-.12),P(e,1.27,-.12),.026,.026,7)
  }
  for(const [a,e] of [[-157.55,-153.72],[-143.51,-139.39]]){
    for(let k=0;k<5;k++){
      const y=.24+k*.171,d=.38-k*.28
      b.face('cement',[P(e,y-.17,d),P(e,y,d),P(a,y,d),P(a,y-.17,d)],0x9d998c)
      b.face('cement',[P(a,y,d-.28),P(a,y,d),P(e,y,d),P(e,y,d-.28)],0xb7b1a0)
    }
    for(const x of [a+.11,e-.11]){
      b.rod('steel',0x536055,P(x,.34,.36),P(x,1.13,.36),.029,.028,8)
      b.rod('steel',0x536055,P(x,1.13,.36),P(x,1.87,-.93),.029,.028,8)
    }
  }
  for(const x of [-149.46,-148.94]){
    b.rod('steel',0x8c9791,P(x,.48,1.62),P(x,.96,1.62),.181,.174,10)
    b.rod('steel',0x727b73,P(x,.93,1.62),P(x,1.00,1.62),.188,.167,10)
  }
  b.rod('steel',0x68746b,P(-149.22,.20,1.63),P(-149.22,.94,1.63),.047,.043,8)
  for(const x of [-146.21,-144.74])
    for(const [a,y,e,h] of [[-.28,.23,-.24,.80],[-.24,.80,.24,.80],[.24,.80,.28,.23]])
      b.rod('steel',0x747e75,P(x+a,y,1.54),P(x+e,h,1.54),.027,.027,8)
  const x=-151.12
  b.rod('steel',0x7e8982,[x,.17,-348.53],[x,7.96,-348.53],.086,.051,10)
  b.rod('steel',0x7e8982,[x,7.89,-348.53],[x+.05,8.10,-347.13],.035,.029,8)
  b.box('steel',0xa2a59d,x+.05,8.07,-347.14,.22,.095,.39,0)
  for(const x of [-135.42,-134.91]){
    b.rod('steel',0x8c9791,[x,.44,-333.96],[x,.92,-333.96],.177,.172,10)
    b.rod('steel',0x69766d,[x,.90,-333.96],[x,.965,-333.96],.182,.167,10)
  }
  b.rod('steel',0x647267,[-135.16,.19,-333.96],[-135.16,.88,-333.96],.043,.041,8)
  const final=-132.82
  b.box('cement',0xa69b86,...P(final,.67,-.19),.44,.86,.52,-.01)
  for(const x of [-138.69,-138.04]){
    b.rod('steel',0x8d9894,P(x,.32,1.52),P(x,.94,1.52),.221,.215,12)
    b.rod('steel',0x5d6862,P(x,.94,1.52),P(x,1.01,1.52),.227,.208,12)
  }
  for(const x of [-135.7,-134.32,-130.28]){
    const q=t=>P(x+.34*Math.cos(t),.67+.198*Math.sin(t),1.51)
    b.rod('steel',0xa4afa9,P(x-.34,.20,1.51),q(Math.PI),.031,.030,8)
    b.rod('steel',0xa4afa9,P(x+.34,.20,1.51),q(0),.031,.030,8)
    for(let i=0;i<8;i++)b.rod('steel',0xa4afa9,q(i*Math.PI/8),q((i+1)*Math.PI/8),.031,.030,8)
  }
  for(const x of [-140.85,-137.60,-130.98])
    b.rod('solid',0xa48d48,[x,.19,-318.24],[x,.85,-318.24],.055,.053,8)
  const q=(x,z)=>[x,.154,z]
  for(const [a,e] of [[-147.41,-145.80],[-141.31,-139.70],[-126.80,-125.15]])
    b.face('solid',[q(a,-325.76),q(a,-325.64),q(e,-325.64),q(e,-325.76)],0xdfdcd2)
  const flecha=[[-143.15,-324.25],[-143.15,-324.58],[-141.05,-324.58],[-141.05,-324.92],
    [-139.81,-324.42],[-141.05,-323.92],[-141.05,-324.25]]
  const puntos=flecha.map(([x,z])=>q(x,z))
  for(const indices of [[0,6,2,1],[5,4,3]])b.face('solid',indices.map(i=>puntos[i]),0xdfdcd2)
  const poste=-131.95,zPoste=-318.73
  b.rod('cement',0x9fa091,[poste,.21,zPoste],[poste,6.29,zPoste],.127,.086,8)
  b.rod('steel',0x656c62,[poste-.54,5.82,zPoste],[poste+.54,5.82,zPoste],.031,.029,7)
  const t=-152.80
  const V=(z,y)=>[t+.034*(z+342.3),y,z]
  b.rod('steel',0x82867b,V(-348.27,.17),V(-348.27,6.74),.078,.043,8)
  b.rod('steel',0x82867b,V(-336.22,.18),V(-336.22,6.46),.076,.042,8)
  b.rod('steel',0x787c72,V(-348.27,6.64),V(-336.22,6.37),.015,.015,6)
  b.rod('steel',0x787c72,V(-348.27,5.59),V(-336.22,5.32),.015,.015,6)
  const p=[V(-346.48,5.58),V(-346.48,6.59),V(-337.66,6.39),V(-337.66,5.40)]
  if(!mats||typeof document==='undefined'){
    b.face('solid',p,0xbe397d)
    return
  }
  const clave='DesvioCarreraOctubreCalle94'
  if(!mats[clave]){
    const c=document.createElement('canvas');c.width=1024;c.height=256
    const g=c.getContext('2d')
    g.fillStyle='#b91f75';g.fillRect(0,0,1024,256)
    g.fillStyle='#fff4ec';g.textAlign='center';g.textBaseline='middle'
    g.font='700 56px Arial, sans-serif';g.fillText('CARRERA ATLÉTICA · 19 DE OCTUBRE',478,54,919)
    g.font='800 67px Arial, sans-serif';g.fillText('AV. NQS CERRADA',481,125,863)
    g.font='700 48px Arial, sans-serif';g.fillText('DESVÍO AL SUR · AUTONORTE – AC. 100',459,199,888)
    g.beginPath();g.moveTo(943,102);g.lineTo(975,67);g.lineTo(1008,102)
    g.lineTo(989,102);g.lineTo(989,171);g.lineTo(962,171);g.lineTo(962,102);g.closePath();g.fill()
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  b.face(clave,p,0xffffff,[1,0,1,1,0,1,0,0])
}

function andenesCarreraDieciochoP46Calle94(b,n){
  const N=(x,y,z)=>[x,y,z+.010*(x+169)]
  for(const [a,e] of [[-174.16,-171.89],[-169.11,-167.08]]){
    b.face('paving',[N(a,.295,-348.72),N(a,.295,-347.44),N(e,.295,-347.44),N(e,.295,-348.72)],
      0xaba89f,[0,0,0,2,2,2,2,0])
  }
  for(const [x,z] of [[-173.31,-348.11],[-167.66,-347.39]]){
    b.box('cement',0xa9a697,...N(x,.274,z),1.33,.091,1.21,-.01)
    b.box('solid',0x71674f,...N(x,.329,z),1.145,.035,1.02,-.01)
    for(let a=-.53;a<=.53;a+=n===2?.091:.147){
      if(Math.abs(a)>.22){
        b.rod('steel',0x484f47,N(x+a,.354,z-.50),N(x+a,.354,z+.50),.017,.017,6)
        continue
      }
      for(const q of [-1,1])
        b.rod('steel',0x484f47,N(x+a,.354,z+q*.19),N(x+a,.354,z+q*.50),.017,.017,6)
    }
  }
  const X=-172.98,Z=-346.05
  b.rod('steel',0x535951,[X,.202,Z],[X,.215,Z],.31,.31,16)
  for(let k=-2;k<=2;k++)
    b.rod('steel',0x454b45,[X-.225,.219,Z+k*.089],[X+.225,.219,Z+k*.089],.015,.015,6)
  const z=-342.48
  b.face('paint',[[-169.42,.211,z-.068],[-169.42,.211,z+.068],[-166.84,.211,z+.068],[-166.84,.211,z-.068]],0xe1ded3)
  b.face('paint',[[-170.10,.211,z],[-169.29,.211,z+.32],[-169.29,.211,z-.32]],0xe1ded3)
  const x=-166.21,Z0=-341.13
  b.rod('solid',0x6d7069,[x,.189,Z0],[x,.200,Z0],.53,.53,16)
  b.rod('steel',0x727771,[x,.200,Z0],[x,.207,Z0],.296,.296,18)
  for(const [a,e] of [[-168.41,-162.25],[-157.66,-149.22]]){
    const z=-312.85
    b.box('clay',0xb47a5d,(a+e)*.5,.45,z,e-a,.46,.64,.021)
    b.box('solid',0x768050,(a+e)*.5,.71,z,e-a-.15,.065,.51,.021)
    for(let x=a+.22;x<e-.19;x+=n===2?.30:.48)
      b.rod('solid',0x6f8452,[x,.72,z],[x+.047,.97,z+.025],.15,.116,8)
  }
  const árbol=(x,y,z)=>[x,y,z]
  b.rod('solid',0x6f6450,árbol(-174.28,.20,-333.40),árbol(-174.07,4.38,-333.62),.075,.031,8)
  for(const [x,y,z] of [[-174.72,4.26,-333.58],[-173.60,4.58,-333.43],[-174.10,4.92,-333.88]])
    b.rod('solid',0x6b644f,árbol(-174.10,3.39,-333.61),árbol(x,y,z),.030,.011,7)
  for(const [x,z] of [[-172.9,-333.43],[-168.32,-332.88],[-165.31,-333.47]]){
    const p=a=>[x+.54*Math.cos(a),.225,z+.39*Math.sin(a)]
    for(let j=0;j<9;j++)b.face('solid',[[x,.225,z],p((j+1)*Math.PI*2/9),p(j*Math.PI*2/9)],0x8a765c)
  }
  const xP=-165.98,zP=-317.96
  b.box('solid',0x747b6a,xP,.67,zP,1.46,.58,.71,.014)
  b.rod('steel',0x768177,[xP,.21,zP],[xP,2.48,zP],.036,.033,8)
  for(let j=0;j<10;j++){
    const p=a=>[xP+1.07*Math.cos(a),2.20,zP+.94*Math.sin(a)]
    const v=[[xP,2.52,zP],p((j+1)*Math.PI/5),p(j*Math.PI/5)]
    const c=j%2?0xe3e3d9:0x648654
    b.face('solid',v,c);b.face('solid',v.slice().reverse(),c)
  }
}

function torreCortinaP47Calle94(b,[id,pisos,,ring],n,altura,T){
  const franjas=id===1158686170
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const base=ring.reduce((s,p)=>s+altura(...p),0)/ring.length
  const paso=3.28,H=pisos*paso+.27
  const Q=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.07)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.08)continue
    const p=(a,y,d=0)=>Q(x+(a*(X-x)+d*(Z-z))/l,y,z+(a*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    f('solid',0xc8bfab,0,l,-.22,H,0)
    if(l<3)continue
    const frente=X-x>10 && (z+Z)*.5 < (franjas?-265:-264)
    const a=l*(frente?.174:.30),e=l*(frente?.837:.70)
    const columnas=Math.max(2,Math.round((e-a)/(n===2?1.38:2.38)))
    for(let k=0;k<pisos;k++){
      const y=k*paso+.24
      f('glass',frente?0x305953:0x536962,a,e,y,y+2.79,.119)
      f('steel',franjas?0xcdd4cc:0x465956,a,e,y+2.74,y+(franjas?2.99:2.85),.143)
      for(let j=0;j<=columnas;j++){
        const x=a+(e-a)*j/columnas
        f('steel',0x626f69,x-.022,x+.022,y,y+2.81,.147)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>Q(ring[i][0],H,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x94958a)
  }
  if(franjas)return
  b.box('cement',0xa5a397,...Q(-205.2,H+.53,-254.4),3.4,1.06,3.2,.014)
  b.rod('steel',0x8e9488,Q(-205.3,H+.99,-254.4),Q(-205.3,H+2.64,-254.4),.030,.018,7)
  b.box('steel',0x888a80,...Q(-200.6,H+.41,-256.8),2.21,.82,1.47,.014)
}

function bordeSurP48Calle94(b,[id,pisos,,ring],n,altura,T){
  const pabellon=id===1480996486,largo=id===672837352
  const niveles=largo?10:pabellon?pisos:5,paso=largo?2.94:3.05
  const H=niveles*paso+.26
  const tiza=largo?0x98634e:pabellon?0x797166:0xd0c3a8
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const base=ring.reduce((s,p)=>s+altura(...p),0)/ring.length
  const Q=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.07)),z]
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.08)continue
    const p=(a,y,d=0)=>Q(x+(a*(X-x)+d*(Z-z))/l,y,z+(a*(Z-z)-d*(X-x))/l)
    const f=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    f('solid',tiza,0,l,-.23,H,0)
    if(largo)for(let y=.18;y<H-.12;y+=n===2?.227:.454)
      f('solid',0xc39d85,.012,l-.016,y,y+.015,.025)
    if(l<2.2)continue
    if(pabellon&&X-x>5){
      f('steel',0x5a5148,.13,l-.13,.23,H-.62,.094)
      for(let y=.37;y<H-.65;y+=n===2?.16:.24)
        f('solid',0x766452,.16,l-.17,y,y+.095,.133)
      f('solid',0x8d8375,.04,l-.04,H-.56,H-.20,.40)
      b.face('solid',[p(.04,H-.55),p(.04,H-.55,.40),p(l-.04,H-.55,.40),p(l-.04,H-.55)],0x8d8375)
    }else{
      if(largo&&X-x>8)for(let a=.56;a+1.88<l;a+=3.26){
        f('solid',0x5c5249,a,a+1.88,.26,2.42,.124)
        f('glass',0x4f5e5d,a+.15,a+1.74,.35,2.31,.144)
      }
      const N=Math.max(1,Math.round(l/3.22))
      for(let k=0;k<niveles;k++){
        const y=k*paso+.52
        for(let j=0;j<N;j++){
          const a=j*l/N+.33,e=(j+1)*l/N-.31
          if(e-a<.22)continue
          if(largo&&k<2&&X-x>8)f('solid',0xd6c8af,a-.06,e+.06,y-.14,y+1.98,.13)
          f('steel',largo?0xe0dbcf:0x766e5e,a,e,y,y+1.80,largo?.145:.045)
          f('glass',0x576462,a+.048,e-.045,y+.06,y+1.72,largo?.178:.073)
          if(largo)f('solid',0xc9c1b3,a-.065,e+.065,y-.17,y-.05,.214)
        }
        if(largo&&k===1)f('solid',0xdbd8ca,.06,l-.064,y+2.30,y+2.57,.12)
        if(!largo&&k>0&&X-x>5){
          f('solid',0xd2c8b0,.13,l-.15,y-.29,y+.17,.36)
          f('steel',0x5a5b53,.16,l-.17,y+.59,y+.64,.38)
          for(let a=.20;a<l-.19;a+=n===2?.20:.34)
            f('steel',0x5c5d55,a,a+.029,y+.16,y+.61,.38)
        }
      }
    }
    f('solid',largo?0xc3bda7:tiza,.04,l-.04,H-.17,H+.095,.13)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>Q(ring[i][0],H,ring[i][1])),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x94958a)
  }
  if(largo)for(const [x,z] of [[-278.6,-291.4],[-289.2,-287.5]])
    b.rod('steel',0x7b8277,Q(x,H,z),Q(x,H+1.83,z),.029,.017,7)
}

function accesoSerrezuelaP48Calle94(b,n,T,mats){
  const p=(x,y,z)=>[x,y,z+.012*(x+237)]
  for(const [a,e] of [[-243.5,-238.45],[-234.46,-229.73]]){
    b.box('clay',0xa36a52,...p((a+e)*.50,.59,-349.58),e-a,.71,.61,-.012)
    b.box('solid',0x757d5a,...p((a+e)*.50,.95,-349.57),e-a-.16,.095,.45,-.012)
    for(let x=a+.27;x<e-.20;x+=n===2?.31:.51)
      b.rod('solid',0x728554,p(x,.94,-349.55),p(x+.042,1.23,-349.56),.147,.092,8)
  }
  for(let k=0;k<3;k++)
    b.box('cement',0xa7a395,...p(-236.42,.29+k*.095,-349.44-k*.29),3.67,.14,.37,-.012)
  if(!mats||typeof document==='undefined')return
  const clave='EdificioSerrezuelaP48Calle94'
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=1024;c.height=180
    const g=c.getContext('2d')
    g.fillStyle='#413a34';g.font='600 86px Arial, sans-serif'
    g.textAlign='center';g.textBaseline='middle'
    g.fillText('EDIFICIO SERREZUELA',512,61,982)
    g.font='600 55px Arial, sans-serif';g.fillText('GALERÍA',512,135,982)
    const mapa=new T.CanvasTexture(c)
    mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map:mapa,transparent:true})
  }
  const z=-349.19
  b.face(clave,[p(-230.21,.48,z),p(-230.21,.99,z),p(-233.06,.99,z),p(-233.06,.48,z)],
    0xffffff,[1,0,1,1,0,1,0,0])
}


function señalAlturaP48Calle94(b,T,mats){
  const x=-255.89,z=-332.90,y=2.43,r=.42
  b.rod('steel',0x737872,[x,.23,z],[x,2.85,z],.040,.036,8)
  const v=[[x,y+r,z],[x,y,z-r],[x,y-r,z],[x,y,z+r]]
  b.face('solid',v,0x937339)
  if(!mats||typeof document==='undefined')return
  const nombre='altura450P48Calle94'
  if(!mats[nombre]){
    const c=document.createElement('canvas')
    c.width=384;c.height=384
    const g=c.getContext('2d')
    g.fillStyle='#d4ac4d';g.fillRect(0,0,384,384)
    g.strokeStyle='#27281f';g.lineWidth=10
    g.beginPath();g.moveTo(192,20);g.lineTo(364,192);g.lineTo(192,364);g.lineTo(20,192);g.closePath();g.stroke()
    g.fillStyle='#27281f';g.font='700 81px Arial, sans-serif'
    g.textAlign='center';g.textBaseline='middle';g.fillText('4.50',192,198)
    const map=new T.CanvasTexture(c)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    mats[nombre]=new T.MeshBasicMaterial({map})
  }
  b.face(nombre,v.slice().reverse().map(([a,b,c])=>[a+.014,b,c]),0xffffff,[0,.5,.5,0,1,.5,.5,1])
}

function antejardinesP47Calle94(b,n){
  const p=(x,y,z)=>[x,y,z-.054*(x+205)]
  for(const [a,e] of [[-230.2,-218.5],[-216.1,-205.3],[-204.5,-190.2]]){
    b.face('paving',[p(a,.288,-347.02),p(a,.288,-348.35),p(e,.288,-348.35),p(e,.288,-347.02)],0xaea99f,
      [0,0,0,1,(e-a)*.57,1,(e-a)*.57,0])
  }
  const X=-191.87,Z=-346.79
  b.rod('solid',0x942e28,p(X,.28,Z),p(X,.89,Z),.113,.103,10)
  b.rod('solid',0xb84233,p(X,.87,Z),p(X,.99,Z),.102,.039,10)
  b.rod('solid',0xa73529,p(X-.19,.67,Z),p(X+.15,.67,Z),.061,.063,8)
  const poste=-214.28
  b.rod('steel',0x79817c,p(poste,.24,-346.78),p(poste,6.84,-346.78),.083,.046,8)
  b.rod('steel',0x79817c,p(poste,6.84,-346.78),p(poste,7.03,-345.04),.046,.032,8)
  b.box('steel',0xa6aba6,...p(poste,6.97,-345.03),.24,.107,.46,.014)
  const z=-349.23
  for(let x=-210.8;x<-205.45;x+=n===2?.12:.18)
    b.rod('steel',0x353c39,p(x,.28,z),p(x,2.06,z),.018,.018,7)
  for(const y of [.38,1.93])b.rod('steel',0x3d4540,p(-210.8,y,z),p(-205.45,y,z),.038,.037,8)
  for(const [a,e] of [[-226.1,-218.5],[-211.2,-205.3],[-204.5,-197.9]]){
    b.box('clay',0xb47a5d,...p((a+e)*.50,.56,-349.46),e-a,.69,.44,-.054)
    for(let x=a+.22;x<e-.21;x+=n===2?.29:.52)
      b.rod('solid',0x71814f,p(x,.88,-349.46),p(x+.032,1.17,-349.47),.18,.111,8)
  }
  for(const x of [-218.11,-210.66,-201.84])for(const z of [-346.50,-347.57]){
    for(const a of [-.55,.55])
      b.rod('steel',0x6a736b,p(x+a,.28,z),p(x+a,.67,z),.033,.033,7)
    b.rod('steel',0x6a736b,p(x-.55,.67,z),p(x+.55,.67,z),.033,.033,7)
  }
}

function jardinesP49Calle94(b,n){
  const p=(x,y,z)=>[x,y,z+(x+266)*.064]
  for(let a=-298;a<-265;a+=3){
    const e=a+3
    b.face('grass',[p(a,.245,-346.19),p(e,.245,-346.19),p(e,.245,-350.0),p(a,.245,-350.0)],0x738950)
    b.rod('steel',0xc49340,p(a,.90,-345.98),p(e,.90,-345.98),.041,.041,8)
    b.rod('steel',0xc49340,p(a,.49,-345.98),p(e,.49,-345.98),.025,.025,7)
    b.rod('steel',0xb98939,p(a,.16,-346.21),p(a+.28,.95,-345.98),.039,.039,8)
  }
  b.box('cement',0x979489,...p(-266.80,.29,-348.31),1.41,.58,1.04,-.064)
  for(const x of [-291.8,-286.2,-280.5,-266.8]){
    const z=x===-266.8?-348.31:-348.65,y=x===-266.8?.53:.14
    const N=n===2?9:6
    for(let k=0;k<N;k++){
      const a=2*Math.PI*k/N
      b.rod('solid',0x577246,p(x,y,z),p(x+.36*Math.cos(a),y+.54+.1*Math.sin(a),z+.36*Math.sin(a)),.062,.012,5)
    }
  }
  const sur=(x,y,z)=>[x,y,z-.030*(x+281)]
  for(const [a,e] of [[-300.2,-292.8],[-290.5,-283.5],[-281.1,-272.7]]){
    b.face('grass',[sur(a,.253,-304.73),sur(a,.253,-302.70),sur(e,.253,-302.70),sur(e,.253,-304.73)],0x788850)
    for(let x=a+.22;x<e-.19;x+=n===2?.38:.56)
      b.rod('solid',0x6f824e,sur(x,.21,-302.94),sur(x+.05,.76,-302.96),.212,.14,8)
  }
  const X=-284.56,Z=-349.26
  b.rod('solid',0x584f40,p(X,.21,Z),p(X+.20,10.12,Z),.185,.058,9)
  for(let k=0;k<6;k++){
    const y=4.11+k*.92,r=1.46-k*.17
    for(let j=0;j<6;j++){
      const a=2*Math.PI*j/6+k*.31
      const u=Math.cos(a),v=Math.sin(a)
      b.rod('solid',0x485d3f,p(X+.12,y,Z),p(X+r*u,y-.15,Z+r*v),.141,.041,8)
      for(const d of [-.52,.52])
        b.rod('solid',0x536746,p(X+.64*r*u,y-.10,Z+.64*r*v),
          p(X+r*Math.cos(a+d),y-.23,Z+r*Math.sin(a+d)),.083,.024,7)
    }
  }
  const A=-292.18,C=-350.12
  b.rod('solid',0x756754,p(A,.22,C),p(A-.18,6.85,C+.17),.136,.036,9)
  for(const [dx,y,dz] of [[-.9,7.3,.73],[1.2,6.7,-.71],[-1.35,6.18,-.62],[.88,7.47,.55]])
    b.rod('solid',0x736550,p(A,4.50,C),p(A+dx,y,C+dz),.070,.013,7)
}


function sportfitnessP50Calle94(T,mats){
  const clave='SportfitnessP50Calle94'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=1024;c.height=256
    const g=c.getContext('2d')
    g.fillStyle='#285881';g.fillRect(0,0,1024,180)
    g.fillStyle='#f1f0e5';g.textAlign='center';g.textBaseline='middle'
    g.font='italic 800 136px Arial, sans-serif';g.fillText('sportfitness',512,92,984)
    g.fillStyle='#b5ae9f';g.fillRect(0,183,1024,73)
    g.fillStyle='#2b302c';g.font='700 58px Arial, sans-serif';g.fillText('21 50',512,219)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function rótulosComercialesP52Calle94(T,mats,farmacia){
  const clave=farmacia?'FarmaSGP52Calle94':'CapitalWorkP52Calle94'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=1024;c.height=240
    const g=c.getContext('2d')
    g.textAlign='center';g.textBaseline='middle'
    if(farmacia){
      g.fillStyle='#e9e6da';g.fillRect(0,0,1024,240)
      g.fillStyle='#54926c'
      g.fillRect(119,38,50,155);g.fillRect(68,91,152,48)
      g.fillStyle='#273a32';g.font='700 140px Arial, sans-serif'
      g.fillText('FARMA SG',618,124,728)
    }else{
      g.fillStyle='#272d2a';g.fillRect(0,0,1024,240)
      g.fillStyle='#f2efe7';g.font='800 128px Arial, sans-serif'
      g.fillText('CAPITAL WORK',512,101,950)
      g.fillStyle='#dcdacf';g.font='500 37px Arial, sans-serif'
      g.fillText('CALLE 94 Nº 21-76',512,190,650)
    }
    const mapa=new T.CanvasTexture(c);mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map:mapa})
  }
  return clave
}

function rótuloParcialP52Calle94(T,mats){
  const clave='LocalHattP52Calle94'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=600;c.height=160
    const g=c.getContext('2d')
    g.fillStyle='#303631';g.fillRect(0,0,600,160)
    g.fillStyle='#e4dfd2';g.font='italic 600 117px Georgia, serif'
    g.textAlign='left';g.textBaseline='middle'
    g.fillText('Hatt',79,83,438)
    const mapa=new T.CanvasTexture(c)
    mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map:mapa})
  }
  return clave
}

function frentesOccidenteP50Calle94(b,[id,pisos,,ring],n,altura,T,mats){
  const tienda=id===800989350,torre=id===1264186278,escalonada=id===996250940
  const angosta=id===799038785,local=id===1801979625,torreSur=id===1082105410
  const farmacia=id===948077880,vecino=id===1293491155
  const fondo=id===592287792,sur=!tienda&&!torre&&!angosta&&!local&&!fondo&&!farmacia&&!vecino
  const paso=3.10,niveles=torre?10:tienda?1:pisos,tono=torre?0xb7aa92:torreSur?0xb8957b:tienda?0x413731:local?0x343936:0xa46c52
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const base=ring.reduce((s,p)=>s+altura(...p),0)/ring.length
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/paso)),z]
  const [mx,mz]=ring.reduce(([a,b],[x,z])=>[a+x/ring.length,b+z/ring.length],[0,0])
  const reduce=(x,z)=>ring.map(([u,v])=>[mx+(u-mx)*x,mz+(v-mz)*z])
  const grupos=torre?[[ring,0,9],[reduce(.78,.80),9,niveles]]:escalonada?[[ring,0,6],[reduce(.91,.87),6,7],[reduce(.77,.73),7,8]]:farmacia?[[ring,0,5],[reduce(.96,.94),5,6],[reduce(.76,.73),6,7]]:torreSur?[[ring,0,9],[reduce(.84,.79),9,niveles]]:[[ring,0,niveles]]
  for(const [planta,k0,k1] of grupos){
    const H=tienda?4.34:k1*paso+.20
    for(let i=0;i<planta.length;i++){
      const [x,z]=planta[i],[X,Z]=planta[(i+giro+planta.length)%planta.length],l=Math.hypot(X-x,Z-z)
      if(l<.12)continue
      const p=(a,y,d=0)=>P(x+(a*(X-x)+d*(Z-z))/l,y,z+(a*(Z-z)-d*(X-x))/l)
      const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
        m==='clay'?[a/.60,y/.43,a/.60,h/.43,e/.60,h/.43,e/.60,y/.43]:undefined)
      const calle=sur?X-x>7:x-X>10
      const muro=sur&&!torreSur||tienda||fondo?'clay':'solid'
      if(sur&&!escalonada&&!torreSur&&calle){
        const a=l*.30,e=l*.67,Y=(k1-1)*paso+.62
        f(muro,tono,0,l,k0?k0*paso:-.27,Y)
        for(const [u,v] of [[0,a],[e,l]])f(muro,tono,u,v,Y,H)
        f(muro,tono,a,e,H-.43,H)
      }else f(muro,tono,0,l,k0?k0*paso:-.27,H)
      if(l<2.3)continue
      if(angosta||fondo||farmacia||vecino)for(let y=k0*paso+.231;y<H-.14;y+=n===2?.236:.472)
        f('solid',torreSur?0xc3997d:0xbe947b,.02,l-.02,y,y+.013,.017)
      if(torreSur&&calle){
        f('solid',0xcecfc4,l*.415,l*.565,k0?k0*paso+.035:.53,H-.048,.081)
        for(const a of [l*.412,l*.553])
          f('solid',0xd1d1c7,a,a+l*.016,k0?k0*paso+.03:.53,H-.046,.151)
      }
      if(farmacia&&calle&&k0>0&&l>5){
        const a=.14,e=l-.15,D=k0===6?.39:.62
        b.face('solid',[p(a,H-.23,D),p(a,H+.42,-.59),p(e,H+.42,-.59),p(e,H-.23,D)],0x786153)
        f('steel',0x695d51,a,e,H-.29,H-.21,D+.019)
      }
      if(torre&&calle&&k0===0&&l>18)
        f('solid',0x9d473e,l*.85,l*.886,6.76,14.25,.337)
      if(tienda&&calle){
        f('solid',0x333731,.025,l-.025,.20,4.12,.037)
        f('glass',0x485a54,l*.18,l*.86,.27,2.62,.054)
        for(let a=l*.18;a<l*.85;a+=1.24)f('steel',0x535955,a,a+.055,.26,2.57,.075)
        const m=sportfitnessP50Calle94(T,mats),a=l*.17,e=l*.76
        if(m){
          b.face(m,[p(a,3.09,.119),p(a,3.89,.119),p(e,3.89,.119),p(e,3.09,.119)],0xffffff,[1,.30,1,1,0,1,0,.30])
          b.face(m,[p(l*.473,2.58,.129),p(l*.473,2.93,.129),p(l*.537,2.93,.129),p(l*.537,2.58,.129)],0xffffff,[.587,.016,.587,.28,.413,.28,.413,.016])
        }
        continue
      }
      for(let k=k0;k<k1;k++){
        const y=k*paso+.58
        if(farmacia&&calle&&k===0&&l>18){
          f('glass',0x56645a,l*.40,l*.84,.44,2.56,.075)
          f('steel',0x656d62,l*.583,l*.601,.46,2.57,.098)
          f('solid',0x8d4138,l*.81,l*.96,2.63,3.02,.121)
          for(let u=l*.825;u<l*.938;u+=.24)f('solid',0xd8c7b2,u,u+.087,2.75,2.86,.134)
          const m=rótulosComercialesP52Calle94(T,mats,true)
          if(m)b.face(m,[p(l*.50,2.58,.152),p(l*.50,3.20,.152),p(l*.79,3.20,.152),p(l*.79,2.58,.152)],0xffffff,[1,0,1,1,0,1,0,0])
          const parcial=rótuloParcialP52Calle94(T,mats)
          if(parcial)b.face(parcial,[p(l*.15,2.59,.151),p(l*.15,3.04,.151),p(l*.334,3.04,.151),p(l*.334,2.59,.151)],
            0xffffff,[1,0,1,1,0,1,0,0])
          for(let j=0;j<3;j++){
            const y=.19+j*.103,d=1.16-.27*j
            b.face('cement',[p(l*.50,y,.026),p(l*.50,y,d),p(l*.81,y,d),p(l*.81,y,.026)],0xb3afa2)
          }
          for(const u of [l*.52,l*.80]){
            b.rod('steel',0x646f66,p(u,.24,1.25),p(u,1.13,1.25),.029,.028,8)
            b.rod('steel',0x646f66,p(u,1.12,1.25),p(u,1.39,.46),.029,.029,8)
          }
          for(const u of [l*.46,l*.85]){
            b.box('clay',tono,...p(u,.46,1.13),.68,.52,.60,-.29)
            b.rod('solid',0x6d8750,p(u,.74,1.14),p(u+.05,1.08,1.13),.24,.16,8)
          }
          continue
        }
        if(local&&calle&&!k){
          f('solid',0x393e39,l*.055,l*.95,2.29,2.73,.089)
          f('glass',0x4c5a51,l*.08,l*.94,.33,2.26,.075)
          for(let u=l*.11;u<l*.92;u+=1.21)f('steel',0x4d5b54,u,u+.044,.34,2.25,.097)
          if(l>13){
            const m=rótulosComercialesP52Calle94(T,mats,false)
            if(m)b.face(m,[p(l*.39,2.89,.181),p(l*.39,3.73,.181),p(l*.94,3.73,.181),p(l*.94,2.89,.181)],0xffffff,[1,0,1,1,0,1,0,0])
            f('solid',0x4a4f4a,l*.085,l*.94,4.06,5.49,.077)
            for(let u=l*.115;u<l*.93;u+=n===2?.125:.204)
              f('steel',0x262d29,u,u+.032,3.95,5.66,.122)
          }
          continue
        }
        if(torreSur&&calle&&k===0){
          f('solid',0x444743,l*.07,l*.94,.21,.62,.19)
          for(let a=l*.07;a<l*.94;a+=n===2?.175:.27)
            f('steel',0x494f47,a,a+.025,.22,.78,.938)
          f('steel',0x494f47,l*.069,l*.94,.756,.794,.941)
          for(let u=l*.08;u<l*.90;u+=.42)b.rod('solid',0x60764c,p(u,.22,.89),p(u+.027,.66,.92),.22,.16,8)
        }
        if(sur&&!torreSur&&calle&&k===0){
          f('solid',0x9d775b,l*.15,l*.54,.19,2.60,.083)
          for(let u=l*.18;u<l*.49;u+=.20)
            b.rod('steel',0xa98a69,p(u,.25,.115),p(Math.min(u+.58,l*.53),2.56,.115),.019,.019,7)
          if(!escalonada)f('solid',0x506c80,l*.055,l*.91,2.61,2.78,.098)
          continue
        }
        if(torre&&calle&&k===0){
          f('clay',0xa37157,.023,l-.025,.12,2.61,.053)
          f('glass',0x44544e,l*.07,l*.83,.28,2.36,.093)
          f('solid',0x9f425b,l*.09,l*.79,1.98,2.34,.127)
          for(let u=l*.16;u<l*.76;u+=.97)f('solid',0xc48089,u,u+.16,2.04,2.28,.145)
          for(let j=0;j<4;j++){
            const a=l*.41,e=l*.61,Y=.15+j*.10,d=.98-.20*j
            b.face('cement',[p(a,Y,0),p(a,Y,d),p(e,Y,d),p(e,Y,0)],0xafada1)
          }
          continue
        }
        const N=Math.max(1,Math.round(l/(torre?3.8:3.22))),w=l/N
        for(let j=0;j<N;j++){
          const margen=angosta?Math.max(.33,w*.255):torreSur?Math.max(.27,w*.205):.24
          const a=j*w+margen,e=(j+1)*w-margen
          if(e-a<.22)continue
          if(!escalonada&&!torreSur&&sur&&calle&&k===k1-1&&a<l*.68&&e>l*.29)continue
          if(torre){
            f('solid',0x484e4d,a-.078,e+.078,y-.45,y+2.05,.071)
            f('glass',0x536462,a+.11,e-.14,y+.25,y+1.72,.102)
            if(calle){
              const A=a-.095,E=e+.095
              f('solid',0xbab09b,A,A+.138,y-.48,y+2.10,.263)
              f('solid',0xbab09b,E-.138,E,y-.48,y+2.10,.263)
              f('solid',0xbab09b,A,E,y+1.86,y+2.10,.267)
              f('solid',0xbab09b,A,E,y-.46,y-.26,.269)
              f('glass',0x82948d,A+.159,E-.158,y-.25,y+.46,.217)
              f('steel',0x64716a,A+.159,E-.158,y+.45,y+.495,.243)
            }
          }else{
            f('solid',0x535853,a-.055,e+.055,y-.07,y+1.91,.077)
            f(angosta||fondo||torreSur?'solid':'glass',angosta?0x485552:torreSur?0x535b56:fondo?0x52615c:0x596865,a,e,y+.033,y+1.78,.102)
            if(angosta&&k){
              f('clay',tono,a-.176,a-.094,y-.43,y+2.24,.127)
              f('steel',0x777d75,a+.045,e-.045,y+.9,y+.928,.119)
            }
          }
        }
        if(torreSur&&calle&&k){
          const a=l*.132,e=l*.851,d=.79
          f('solid',0xc6c7bf,a,e,y-.29,y-.054,d)
          b.face('solid',[p(a,y-.054,.017),p(a,y-.054,d),p(e,y-.054,d),p(e,y-.054,.017)],0xc6c7bf)
          f('glass',0x84958d,a+.035,e-.037,y-.05,y+.39,d+.023)
          f('steel',0x586663,a+.034,e-.038,y+.39,y+.44,d+.043)
        }
        if((farmacia||vecino)&&calle&&k){
          const a=l*.11,e=l*.68,d=.58
          f('clay',tono,a,e,y-.30,y-.057,d)
          f('steel',0x53594e,a,e,y+.49,y+.55,d+.035)
          for(let u=a+.08;u<e-.06;u+=n===2?.18:.29)
            f('steel',0x53594e,u,u+.028,y-.05,y+.50,d+.032)
        }
        if(sur&&calle&&k&&escalonada){
          const a=l*.14,e=l*.86,d=k0?.43:.56
          f('clay',tono,a,e,y-.22,y+.35,d)
          b.face('clay',[p(a,y+.35,.023),p(a,y+.35,d),p(e,y+.35,d),p(e,y+.35,.023)],tono)
          f('steel',0x525a50,a,e,y+.44,y+.49,d+.031)
          for(let u=a+.1;u<e-.035;u+=n===2?.175:.31)f('steel',0x525a50,u,u+.025,y+.18,y+.46,d+.033)
        }
      }
    }
    if(angosta)for(const [dx,dz,w,h] of [[-4.1,-3.4,1.11,1.72],[2.32,.75,.91,1.38],[4.82,-5.18,.95,1.61]])
      b.box('clay',tono,...P(mx+dx,H+h*.47,mz+dz),w,h,1.21,-.28)
    if(torreSur){
      b.box('clay',tono,...P(mx-4.3,H+.79,mz-1.6),4.81,1.54,3.95,-.29)
      b.box('cement',0x938879,...P(mx-4.3,H+1.59,mz-1.6),4.91,.11,4.06,-.29)
    }
    for(const tri of T.ShapeUtils.triangulateShape(planta.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>P(planta[i][0],H,planta[i][1])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0xa39d8f)
    }
  }
}
function detallesP50Calle94(b,n,lado){
  if(lado==='norte'){
    const p=(x,y,z)=>[x,y,z-.30*(x+539)]
    const poste=-541.08,z=-265.05
    b.rod('steel',0x838b84,p(poste,.23,z),p(poste,7.37,z),.077,.053,8)
    b.rod('steel',0x838b84,p(poste,7.28,z),p(poste,7.52,z+1.39),.048,.038,8)
    b.box('steel',0xa0a79e,...p(poste,7.47,z+1.40),.23,.096,.41,.015)
    for(const x of [-550.12,-544.60,-533.04]){
      const Z=-268.20
      b.box('cement',0xaca69a,...p(x,.35,Z),1.64,.24,.86,-.28)
      b.box('solid',0x77785a,...p(x,.47,Z),1.52,.051,.72,-.28)
      for(let j=-2;j<=2;j++)
        b.rod('solid',0x75884f,p(x+j*.26,.45,Z),p(x+j*.25+.03,.83,Z),.15,.10,8)
      for(const u of [-.26,.26])b.rod('solid',0x867660,p(x+u,.22,Z-.04),p(x+.033,1.63,Z),.037,.028,7)
    }
    for(const x of [-570.81,-568.98]){
      const Z=-258.79
      const q=(a,y,z)=>[x+a,y,Z+z]
      for(const a of [-.57,.57])for(let j=0;j<(n===2?16:10);j++){
        const k=n===2?16:10,p=t=>q(a+.287*Math.cos(t),.50+.29*Math.sin(t),0)
        b.rod('steel',0x424845,p(j*2*Math.PI/k),p((j+1)*2*Math.PI/k),.020,.018,6)
      }
      for(const [u,v] of [[[-.57,.50],[.04,.96]],[[.04,.96],[.57,.50]],[[.57,.50],[-.18,.54]],[[-.18,.54],[-.57,.50]],
        [[-.18,.54],[-.04,1.03]],[[.57,.50],[.46,1.06]]])
        b.rod('steel',0x647066,q(...u,0),q(...v,0),.021,.019,6)
    }
    return
  }
  const p=(x,y,z)=>[x,y,z-.266*(x+542)]
  for(const [a,e] of [[-553.9,-545.3],[-542.16,-534.93],[-531.4,-523.9]]){
    b.face('grass',[p(a,.246,-225.35),p(a,.246,-222.78),p(e,.246,-222.78),p(e,.246,-225.35)],0x798951)
    for(let x=a+.22;x<e-.19;x+=.54)
      b.rod('solid',0x6d824a,p(x,.25,-224.1),p(x+.04,.70,-224.16),.191,.115,8)
  }
  const x=-550.65,z=-221.80
  b.rod('solid',0x7a6a52,p(x,.22,z),p(x+.15,5.81,z-.07),.129,.071,10)
  for(let j=0;j<(n===2?10:7);j++){
    const a=j*2.39996,u=Math.cos(a),v=Math.sin(a),y=5.61+.22*(j%3)
    b.rod('solid',0x64804d,p(x+.11,5.77,z),p(x+u*.74,y+.31,z+v*.69),.096,.068,8)
    b.rod('solid',0x6d8c53,p(x+u*.74,y+.31,z+v*.69),p(x+u*1.77,y-.37,z+v*1.69),.083,.019,8)
  }
}



function vegetaciónOccidenteP51Calle94(b,n){
  const p=(x,y,z)=>[x,y,z-.363*(x+566)]
  const x=-568.67,z=-229.98
  for(let i=0;i<(n===2?8:5);i++){
    const a=i*2.39996,r=.36+(i%3)*.12
    b.rod('solid',0x60734d,p(x,.25,z),p(x+r*Math.cos(a),.88+r*.53,z+r*Math.sin(a)),.36,.22,9)
  }
  const X=-577.51,Z=-230.77
  b.rod('solid',0x746653,p(X,.23,Z),p(X+.11,2.57,Z-.09),.078,.045,8)
  for(const d of [-.28,.28])
    b.rod('solid',0x8a795d,p(X+d,.22,Z+.09),p(X+d,1.31,Z+.09),.038,.036,7)
  b.rod('solid',0x80735a,p(X-.28,1.11,Z+.10),p(X+.28,1.11,Z+.10),.020,.020,6)
  for(let i=0;i<9;i++){
    const a=i*2.39996
    b.rod('solid',0x657f56,p(X+.10,2.09,Z-.09),p(X+.1+.55*Math.cos(a),2.34+.17*(i%4),Z+.55*Math.sin(a)),.159,.063,7)
  }
  for(const [a,e] of [[-588.07,-583.36],[-582.95,-578.12],[-577.70,-573.17]]){
    const z=-234.28
    b.face('solid',[p(a,.261,z),p(a,.262,z+.085),p(e,.262,z+.085),p(e,.261,z)],0xbfa350)
  }
  for(const [x,z] of [[-588.1,-228.74],[-590.2,-229.63]]){
    b.rod('solid',0x73665a,p(x,.22,z),p(x+.16,3.42,z-.05),.107,.049,8)
    for(let i=0;i<(n===2?10:7);i++){
      const θ=i*2.39996,r=.51+.22*(i%3)
      const [X,Y,Z]=[x+.12+r*Math.cos(θ),3.43+.185*(i%4),z+r*Math.sin(θ)]
      b.rod('solid',0x667c59,p(x+.12,2.89,z),p(X,Y,Z),.21,.114,8)
      b.rod('solid',0x8a7390,p(X,Y-.02,Z),p(X+.07,Y+.28,Z-.06),.184,.087,8)
    }
  }

}
function andenesP52Calle94(b,n){
  const p=(x,y,z)=>[x,y,z-.295*(x+619)]
  for(const [a,e] of [[-631.4,-625.8],[-624.7,-618.4],[-616.9,-610.2]]){
    b.face('paving',[p(a,.277,-240.67),p(a,.277,-240.13),p(e,.277,-240.13),p(e,.277,-240.67)],0xae745d,
      [0,0,0,.5,(e-a)*.6,.5,(e-a)*.6,0])
  }
  for(const x of [-628.49,-626.02,-620.81,-618.57]){
    const z=-242.33
    b.rod('steel',0x6d7870,p(x,.20,z),p(x,.87,z),.035,.035,8)
    b.rod('steel',0x6d7870,p(x+.34,.20,z),p(x+.34,.87,z),.035,.035,8)
    b.rod('steel',0x6d7870,p(x,.86,z),p(x+.34,.86,z),.035,.035,8)
  }
  for(const [a,e] of [[-633.2,-629.3],[-620.18,-617.25]]){
    b.box('clay',0xa46c52,...p((a+e)*.50,.44,-243.43),e-a,.48,.68,-.29)
    for(let x=a+.29;x<e-.21;x+=n===2?.31:.48)
      b.rod('solid',0x69854c,p(x,.66,-243.43),p(x+.036,1.02,-243.47),.18,.115,8)
  }
  const X=-625.93,Z=-242.68
  const q=(x,y,z)=>p(X+x,y,Z+z)
  for(const u of [-.52,.52])for(let j=0;j<12;j++){
    const t=a=>q(u+.239*Math.cos(a),.47+.242*Math.sin(a),0)
    b.rod('steel',0x434a46,t(j*Math.PI/6),t((j+1)*Math.PI/6),.019,.018,7)
  }
  for(const [u,v] of [[[.52,.48],[.32,.92]],[[.32,.92],[-.19,.83]],[[-.19,.83],[-.52,.48]],[[-.52,.48],[.52,.48]]])
    b.rod('steel',0x626f64,q(...u,0),q(...v,0),.021,.020,7)
  for(const [x,z] of [[-646.80,-182.41],[-646.24,-179.22]]){
    b.rod('solid',0x776750,[x,.21,z],[x+.17,4.57,z+.11],.122,.042,8)
    for(let j=0;j<(n===2?9:6);j++){
      const a=2.39996*j
      b.rod('solid',0x826154,[x+.16,3.97,z+.08],[x+1.31*Math.cos(a),4.71+.34*(j%3),z+1.12*Math.sin(a)],.48,.29,8)
    }
  }
}


function edificiosTransversalP53Calle94(b,[id,pisos,,ring],n,altura,T){
  const cristal=id===986764538,oscuro=id===965161255,torreGris=id===1103739809
  const tono=cristal?0x848d89:oscuro?0x434d51:torreGris?0x8c9692:0x8d584b,paso=3.16
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const base=ring.reduce((s,p)=>s+altura(...p),0)/ring.length
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/paso)),z]
  const [cx,cz]=ring.reduce(([a,b],[x,z])=>[a+x/ring.length,b+z/ring.length],[0,0])
  const grupos=cristal||oscuro||torreGris?[[ring,0,cristal?10:pisos]]:[[ring,0,5],[ring.map(([x,z])=>[cx+(x-cx)*.84,cz+(z-cz)*.83]),5,pisos]]
  for(const [planta,k0,k1] of grupos){
    const H=k1*paso+.19
    for(let i=0;i<planta.length;i++){
      const [x,z]=planta[i],[X,Z]=planta[(i+giro+planta.length)%planta.length],l=Math.hypot(X-x,Z-z)
      if(l<.08)continue
      const p=(a,y,d=0)=>P(x+(a*(X-x)+d*(Z-z))/l,y,z+(a*(Z-z)-d*(X-x))/l)
      const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
      const calle=cristal?x-X>8:X-x>8
      f('solid',tono,0,l,k0?k0*paso:-.23,H)
      if(l<2.2)continue
      if(!cristal&&!oscuro&&!torreGris)for(let y=k0*paso+.21;y<H-.13;y+=n===2?.25:.50)
        f('solid',0xa47a67,.02,l-.02,y,y+.011,.013)
      for(let k=k0;k<k1;k++){
        const y=k*paso+.38
        if(cristal||oscuro||torreGris){
          f('solid',oscuro?0x354149:0x496b68,.07,l-.06,y,y+2.49,.072)
          for(let a=.19;a<l-.085;a+=n===2?.86:1.54){
            f('steel',oscuro?0x505c5d:0x71827a,a,a+.033,y,y+2.48,.098)
            if(!oscuro)f('glass',0x537678,a+.040,Math.min(a+.69,l-.015),y+.048,y+2.40,.093)
          }
          f('solid',oscuro?0x58625e:0xa8ada3,.08,l-.07,y-.30,y-.039,.109)
          if(cristal&&calle){
            f('steel',0x9da8a0,l*.417,l*.57,y-.39,y+2.72,.151)
            if(k%3!==0)f('solid',0x9b534a,l*.458,l*.535,y-.22,y+1.68,.176)
            f('steel',0x626f68,l*.565,l*.584,y-.34,y+2.73,.170)
          }
          if(torreGris&&calle&&k){
            const a=l*.13,e=l*.89,d=.56
            f('solid',0xb5b9b2,a,e,y-.33,y-.08,d)
            b.face('solid',[p(a,y-.08,.016),p(a,y-.08,d),p(e,y-.08,d),p(e,y-.08,.016)],0xb5b9b2)
            f('steel',0x656f6a,a,e,y+.42,y+.46,d+.036)
            for(let u=a+.08;u<e-.04;u+=n===2?.162:.27)f('steel',0x656f6a,u,u+.024,y-.07,y+.45,d+.034)
          }
        }else{
          const N=Math.max(1,Math.round(l/3.08)),w=l/N
          for(let j=0;j<N;j++){
            const a=j*w+.33,e=(j+1)*w-.30
            if(e-a<.18)continue
            f('steel',0x373d3a,a,e,y+.22,y+1.93,.063)
            f('glass',0x536460,a+.044,e-.053,y+.28,y+1.84,.086)
          }
          if(k&&(calle||Math.abs(Z-z)>9)){
            const a=l*.12,e=l*(calle?.79:.59),d=k0?.48:.68
            f('solid',tono,a,e,y-.25,y+.13,d)
            b.face('solid',[p(a,y+.13,.04),p(a,y+.13,d),p(e,y+.13,d),p(e,y+.13,.04)],tono)
            f('steel',0x5f6760,a,e,y+.55,y+.61,d+.028)
            for(let u=a+.07;u<e-.07;u+=n===2?.16:.27)
              f('steel',0x5f6760,u,u+.023,y+.15,y+.56,d+.029)
          }
        }
      }
      f('steel',cristal?0x898f87:tono,.041,l-.037,H-.19,H+.075,.112)
    }
    if(torreGris)b.box('cement',0x969d95,...P(cx-1.52,H+.75,cz+.92),4.82,1.43,3.94,-.29)
    for(const tri of T.ShapeUtils.triangulateShape(planta.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>P(planta[i][0],H,planta[i][1])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0x959993)
    }
  }
}

function esquinaTransversalP53Calle94(b,n){
  const p=(x,y,z)=>[x,y,z-.314*(x+638)]
  for(const [a,e] of [[-636.62,-634.31],[-632.99,-630.76]]){
    b.box('clay',0xa36c55,...p((a+e)*.5,.41,-235.11),e-a,.40,.68,-.31)
    b.box('solid',0x797c54,...p((a+e)*.5,.62,-235.09),e-a-.12,.08,.50,-.31)
    for(let x=a+.24;x<e-.19;x+=n===2?.29:.42)
      b.rod('solid',0x69834d,p(x,.65,-235.10),p(x+.043,.93,-235.07),.162,.095,8)
  }
  for(const x of [-632.23,-631.34,-630.46])
    for(const [a,y,e,h] of [[-.31,.23,-.28,.68],[-.28,.68,.28,.68],[.28,.68,.31,.23]])
      b.rod('steel',0x767f75,p(x+a,y,-233.53),p(x+e,h,-233.53),.026,.025,8)
  for(const [x,z,c] of [[-649.66,-235.06,0x486d91],[-651.13,-234.88,0xaa685d]]){
    b.rod('steel',0x77786d,p(x,.23,z),p(x,2.31,z),.031,.030,8)
    b.box('solid',0x84775e,...p(x,.74,z),.87,.62,.55,-.31)
    const q=a=>p(x+.83*Math.cos(a),2.04,z+.80*Math.sin(a))
    for(let j=0;j<8;j++){
      const v=[p(x,2.37,z),q((j+1)*Math.PI/4),q(j*Math.PI/4)]
      b.face('solid',v,c);b.face('solid',v.slice().reverse(),c)
    }
  }
  const x=-652.29,z=-236.11
  for(let u=x-13.83;u<x-1;u+=1.52){
    const v=[p(u,.26,z),p(u,1.73,z),p(u+1.52,1.73,z),p(u+1.52,.26,z)]
    b.face('solid',v,0x717d70);b.face('solid',v.slice().reverse(),0x717d70)
    b.rod('steel',0x555f57,p(u,.21,z),p(u,1.79,z),.027,.027,7)
  }
  for(const [x,z,rombo] of [[-639.17,-232.19,false],[-649.10,-235.09,true],[-653.70,-235.61,false]]){
    b.rod('steel',0x737b74,p(x,.24,z),p(x,2.88,z),.034,.033,8)
    const y=2.54,r=.33
    if(rombo){
      const v=[p(x-r,y,z),p(x,y+r,z),p(x+r,y,z),p(x,y-r,z)]
      b.face('solid',v,0xca9b4c);b.face('solid',v.slice().reverse(),0xba9149)
      b.rod('steel',0x4c4c42,p(x-.06,y-.12,z+.011),p(x+.062,y+.095,z+.011),.021,.021,6)
    }else{
      b.rod('solid',0xaa4c40,p(x,y,z-.043),p(x,y,z+.048),r,r,22)
      b.rod('solid',0xe5ded0,p(x,y,z+.045),p(x,y,z+.064),r-.061,r-.061,22)
      b.box('solid',0xa94c42,...p(x,y,z+.073),.32,.070,.021,-.31)
    }
  }
  const A=-648.30,Z=-235.61
  b.rod('cement',0xa1a094,p(A,.24,Z),p(A,6.91,Z),.105,.070,8)
  for(const k of [-.32,.31]){
    b.rod('steel',0x626761,p(A+k,6.09,Z),p(A+k,6.45,Z),.029,.029,7)
    for(let i=0;i<5;i++){
      const q=t=>p(A+k+t*16.08,6.47-.50*Math.sin(Math.PI*t),Z+t*1.14)
      b.rod('steel',0x525953,q(i/5),q((i+1)/5),.015,.015,6)
    }
  }

}


function separadorTransversalP53Calle94(b,n){
  const q=(x,y,z)=>[x,y,z-.317*(x+638)]
  const X=-641.80,Z=-213.95
  b.rod('solid',0x756955,q(X,.22,Z),q(X+.93,3.98,Z-.30),.151,.078,9)
  for(let i=0;i<9;i++){
    const a=i*2.39996
    b.rod('solid',0x6e8058,q(X+.77,3.44,Z-.21),q(X+1.03+.77*Math.cos(a),4.12+.20*(i%4),Z-.20+.70*Math.sin(a)),.334,.18,8)
  }
  for(let i=0;i<(n===2?9:6);i++){
    const a=i*2.39996,r=.27+.086*(i%3),x=-632.34+r*Math.cos(a),z=-213.28+r*Math.sin(a)
    b.rod('solid',0x657d4e,q(-632.34,.24,-213.28),q(x,.73,z),.211,.115,8)
    b.rod('solid',0xdad9bd,q(x,.60,z),q(x+.048,.79+.036*(i%4),z+.031),.114,.072,7)
  }
  b.box('cement',0x9a998a,...q(-635.57,.20,-213.17),.82,.13,.57,-.31)
  b.rod('steel',0x828479,q(-637.29,.21,-213.01),q(-637.29,.249,-213.01),.31,.30,15)
}


function logoCompensarP54Calle94(T,mats){
  const clave='CompensarSedeP54Calle94'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=1024;c.height=248
    const g=c.getContext('2d')
    const fondo=()=>{g.fillStyle='#edece4';g.fillRect(0,0,1024,248)}
    fondo()
    g.fillStyle='#f26724'
    for(const [x,y] of [[150,48],[225,48],[76,124],[150,124],[150,200],[225,200]]){
      g.beginPath();g.arc(x,y,36.8,0,Math.PI*2);g.fill()
    }
    g.fillStyle='#333333';g.textBaseline='middle';g.textAlign='left'
    g.font='700 132px Arial, sans-serif';g.fillText('compensar',271,130,677)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=12
    if(typeof Image==='function'){
      const imagen=new Image()
      imagen.onload=()=>{fondo();g.drawImage(imagen,106,10,812,228);map.needsUpdate=true}
      // Marca histórica consignada en Wikimedia Commons (2017).
      imagen.src='data:image/png;base64,'+[
        'iVBORw0KGgoAAAANSUhEUgAAAZAAAABwCAMAAAAHUtbIAAAACXBIWXMAAAAAAAAAAQCEeRdzAAAAXGVYSWZJSSoACAAAAAMAaYcN',
        'AAEAAAAyAAAAAAEEAAEAAACQAQAAAQEEAAEAAABwAAAAAAAAAAMAAaADAAEAAAABAAAAAqADAAEAAACQAQAAA6ADAAEAAABwAAAA',
        'XAAAAM5XSBEAAAABc1JHQgHZySx/AAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAEZ0FNQQAA',
        'sY8L/GEFAAADAFBMVEUAAAAAAAABAAEBAQECAgIDAgIHBgUMCwoUExIaGhojHBklIiApJyctLS0xMTEzMzMzMzM0NDQ2NjY3NzdA',
        'LSNBMitUGgBnJgCCMgChPAC2RQDZUwD0WQD+ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/',
        'ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/',
        'ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/',
        'ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/',
        'ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/',
        'ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/',
        'ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/',
        'ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/',
        'ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/',
        'ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgD/ZgAA/wB4B41vAAABAHRSTlP/////////////////////////////////////////',
        '////////////////////////////////////////////////////////////////////////////////////////////////////',
        '////////////////////////////////////////////////////////////////////////////////////////////////////',
        '//////////////////////////////////////////////////////////////////////////////////////////////////8A',
        'U/cHJQAAC85JREFUeJztXVtzo7gSlgSOUzVJ7MJ+2pqN///P8mTOeRq7nMSp2iRGLFJLoCs0NvFSFX0PGQYaXfprta5taEUSpoT8',
        'zPc2ZIuQQQgl2DiDkA3880gJqX51y0ihRMoQDCXkZ0YqKq/EXxpsKK2MEKo2pPx9URm/FQYSssmACeOOR4kjU19mm9RKsBhEyCZ8',
        'd4uQSY4LiSGEhHVtMxKTIamR4DCAkE3TMzioWmXHZWhiBAU8IVFdE9ow0iUTeZBgY4jLiqqUtg4JI5PQATQh0c5BPd4iZRK6ce5M',
        'PeGLgCWkx/jr2eBvlExCD0ZrIdlIMt8dSEJ+InSJkUnoA5KQrHfUWm36ZchjbDEyQQPrsnp1TREyaS7Sj6uOshIf/UjD3okhETIx',
        'JEImhkTIxJAImRiwhPTPQyhiVMuRuX1jIAnp1zXd/s16k3nC5fadgSTkV9/CYc3YE0ImoQ9j9SEU4Y0wMt8eWEK2feb/hJNJ6EEa',
        'ZU0MaEI6zb+iW6xMQjfwLaRD242uMTIJnRjFZWF0nfjAYQAhcfPfDpJJ6MKQFrINnoOzfRFGJqEDg1zWNnSwxNE1RiYhjoF9iFS3',
        '1QR8VWNkEmIY3KlvSbtmxfn/emVStM4wnDHKetJOqcPw5Zz8r/+fU6JvDocQoWrlbaKWvdHu6JF2W3/i4wyYhKjYQFB3lYWjnoxR',
        'FI3JJJwPgxA7NlBcBeIHSb8MGgvx57lPoEfmvGw7U1x8Va6YVBtCLogfPIuRQjG7ZIQfghLrE21kbZE1J+zjpa5kbUK8Hj6w91f1',
        '5H7O5R37BSFHd/L5TcVFqkvC4EagXFxlu7RE6jwJ+wMFh1zJ3n13AYdpAyl7dZHJQbHvbjmU92FW0Z0m5JL4wTMYWbe7ufXFWmjX',
        'QWHs99ZXxcexfcbrG5WoP4eHfLYWqqqrNjsRtVG8/jRsUdwp9uJ52d4q6KeX7cOMm28VZZOIyLNW6jLnTYqrk23uK73hU0jmonVZ',
        '1flW7Z2qguqs85Iw3UIuix8cysj9zN6qOuWrj1frzkPu7L/z+dJqJLWJrrKWVF6rmxTzk5FmtrDVVZKF+VyoJndEyCovrf/zrDCb',
        'QflAMyOJMrPKVDjF0VjkzsZcmS8qb7v7QUkBIZj4wfgWLB3ISMNH3cLBUjiZ3ZuMNHVgVNtSyQrbRSyt57UK7uYlUSEP4oI7jNAl',
        'tbUt9V2aMoWjOdlITkYzcsyEE6NM8HIm8ya8zXuZudnWTtHTJNXWpV1WPDZQa3uDkEFB8cEY/6fOf8ZBoSYjS9X2M/JR9xZzIq3S',
        'qj0UmLF38RweL2/qijPyfiQ/6BwYefA9oaSQAmUiTVNG8SEkCKVc+SazGamC14+5yx3YB3knt/JRE5qxoIZtiUJ79BhJa5fVufVK',
        'EfGDQyI6729kkdinJmAlbZzfNBLQNxBW6s5xyaC4ttciTBGkWnv9J3sXPc2b0i2f+bnrd1SuZrZr5TO0/19BR8yp3TThuc5TF0n+',
        'H+oEBqftS1lxO0BYe1y2hav7nutv4UK/ytpK7qAGZVPv3JU4gPo4s0y+EXjRtg18COzhzp0xEhBv8KpJdKdeapzLg1QFK5v+eLfU',
        'iQUyfVFWoosEv3IlSXhdtJ1b3b9LKd6m8SfgGXU1Cbisq8YPQi2ZWclXYITHJcgOBpuWyZs9ONhr2er/UyRZ3pjytZVaLQxI49q5',
        'yCTadiucjXzJHnEbViL1zpVFz2QDgeuq9k5kLi+hX3PTWAXcFlO9GaqFjBk/KC0m+7DuKUaUreZC08wZ5IP2SsN75MbQ8mUlk/40',
        'kpTqtMcy7nxHMQJpgrzBxyrEh5ngs2SE+k+NZnx78tOozSvEiGqo+ZXjB+XciTmDXPK6Fn9V3aSlepOu0hlSsHc/8Vf/lgnvx/P2',
        'hvMAN2MMLFRhbD6sYkHj+vEmr4k/rlO3SenNzt9vXK/FdHvPR4sf/Bt16gr6B09zhrWvwx72Gcy5qbJ96k7q2jc7iwKfZIDsmO+F',
        'N8zaKbb2/bZt20p4FX60AlMtRRv3GIn1FsciWtTcyyYAVPxg/8neGj9uiWENQYQbiF+CN/M/H3OXjeelcyOU5l4KNbS1acDc2vM1',
        'ThlEq1WdCDzh2dJfBgpl7JdX2+hooyzcuV0mKs8D0wNHLHBvFzM3AcRPeQYLmJ+Mp20ftIJxt8sHs7s+M90XsHkulroiLdHEcRV7',
        'cuVhr5zEdWsvPkr/gqPBTVGs5Q1Fvef7vam+Ad0fiXU3Flibw2KaR0mDlF34g7bdr58MRgrVPgauvzcGw7m3SIYvzZUJ+Q9/JTjo',
        'spqbRsEUH/7YqBt7ssz0Gi4/f1A6zRYSxFdEl9gGInM4kw8iZtr380otkvU2kRimRwjjEd1/ReuyMpLrWqorQHTMAbw262591hN9',
        'Lgi5YvxgR69opRVYp334Attp04Q5xY83xUd4DxODA5HTcGPZLaSYu3ns/fy68YMnMf7ud7A8oHzodc/f6C4DU4S8nfSIOUWZwwKK',
        'tQfrLFD2Y9fOgICLgPu6iVpmft34waNcI/HtX66ogB7k+NH3wbDUd0kr8W3KnNnQ5o+9J74a7ikPdbpgUofC2htpcHfj3dLA1HDM',
        '+MGPnIfsX64kqapLJ+xvqclHf9zbA8CLcMegnFTDDrP4wKUt7cwqHFQAOhTPurx5eguhm2vGD8oZracamBkrQv6RxV3ZRzdWI0wL',
        '3WzVpqvKSM/sjAUtsVWGHMBGVoNkXZyd+fgSl8DVR1l6B9y8B+4oUz7+KAcqpbXdDWOXLHxyB5+3dfaASh/WLqxx4Lxs7dncaULA',
        'agjQBo7q0JD56M5b6jUhCblm/OBBDkIs1aidh0bbB6hFu3UqfDLpW5TEgBfNeLagav2wUdVBj1iXTEiJA1poPoQnbtxsYWxWqT0X',
        'umyMad3JB6KFjB2v9g4nEIpTKddr7+Zqemv0GmpLjRfQ0zY8XH6WkJNCrm+2aRpDr8OylepatgrgRW4awAkVSEWv3mpPWBaqgj0J',
        'AyFd5q91jZHB4AjbmjyfyQ5TDwCtrnSnDj6Y77HyvMmakYJM00yU2RNA3UaMnJm9zB+FbCI8X+mesFX7yThaZ5UkDNVCYto2fRFG',
        'BgPNiHnP0QzZFe5pJnN39SxUz16XkJXO1ORQNw3jTCFh6HVb2ERueWyr82IdXJQPxbpXLCHtsq4ZP3jUZ3AaZO6eLtnf3Zq2HDuJ',
        'q0Fp7k6JXWec1R7PypeRQJp7cj8nsCCVETpgGf3dHMrao499kdn57oUtRNJpin3V+MHdvTlVDWrmKA5Oq9Nj1PVW3hwvMJsOTVl2',
        'YgaqEo3NaYRpLOscuF0oMSajjvuSQ2KqS9AeuGJOffbykLd6B04iySEeWOHb2qyOYUdbI1oHLgLxgwgZDF7l+fwMfG2kbxDFDYcO',
        'XNCZPEcTNRFYygq1ULscf+qEKeNVKG2p+oWRrWkNlmWYDbvWbbtmRXlwqidlFCNVRAYH1JBp3BiNr0wUkTAqX8fTCgX/Rbqj0Z70',
        '0br0M9VfgMA8pDc0UDejTUeI4aN2a5c0ou+IwUsnPzPSuKxYiGEtoz9xVLEUhjgIQ79jKEcWyvojIYYYmYQYhhESmhq66sbIJEQx',
        '7MOS4W0oKzYEI5MQx6APS8a2BQ1tY2QSOjDkw5LxbdpG2xiZ6yMTh5M/++WmgAEfluzaNtdxiAiZ/wCXLhNfEwO+Y9h/jAEjk9CN',
        'sbZwMeafuhEEsIQ8Imw/faZtBIz2UbDHX/0H4FIT6cdo3zFMvcc4GO07hubSfRTpN+Z6MZrLqjasn7TATysk2BgzxjB5rREwvfiQ',
        'b45EyMSQCJkYEiETQyJkYrjudwwTenHd7ximpZNepO8YTgzpO4YTA5aQsm918Qknk9ADLCG/e390ESeT0INxvmOoumuMTEI30jxk',
        'Yhjlw5KN8WNkEjoxyncMW11jZBK6MPA7hpEHw2QSOjDsO4ZBbW8RMokPLIZ16u4nCkNBhhiZhCiGjrKMTxTWmg4HGWJkEiIYPuxt',
        'QgzpKfxZSZB5pD0yCUGcNQ/BeKAUEXoe0sRwYvgXk+9n1dwDmKUAAAAASUVORK5CYII=',
      ].join('')
    }
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  return clave
}

function placaMilanoP55Calle94(T,mats){
  const clave='EdificioMilanoP55Calle94'
  if(!mats||typeof document==='undefined')return null
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=768;c.height=224
    const g=c.getContext('2d')
    g.textAlign='center';g.textBaseline='middle'
    g.font='700 144px Georgia, serif'
    g.fillStyle='#8e7864';g.fillText('MILANO',386,91,714)
    g.fillStyle='#343531';g.fillText('MILANO',382,86,714)
    g.fillStyle='#4d463c';g.fillRect(300,172,168,4)
    const mapa=new T.CanvasTexture(c)
    mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=8
    mats[clave]=new T.MeshBasicMaterial({map:mapa,transparent:true})
  }
  return clave
}

function edificiosCompensarP54Calle94(b,[id,pisos,,ring],n,altura,T,mats){
  const compensar=id===232262490,milano=id===919300292,paso=3.17,tono=compensar?0xb27759:0xb2795f
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const [cx,cz]=ring.reduce(([a,b],[x,z])=>[a+x/ring.length,b+z/ring.length],[0,0])
  const reduce=(u,v)=>ring.map(([x,z])=>[cx+(x-cx)*u,cz+(z-cz)*v])
  const base=ring.reduce((s,p)=>s+altura(...p),0)/ring.length
  const P=(x,y,z)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/paso)),z]
  const niveles=compensar?[[ring,0,5],[reduce(.92,.78),5,6]]:milano?[[ring,0,7],[reduce(.81,.81),7,8]]:[[ring,0,pisos-1],[reduce(.82,.84),pisos-1,pisos]]
  for(const [planta,k0,k1] of niveles){
    const H=k1*paso+.23
    for(let i=0;i<planta.length;i++){
      const [x,z]=planta[i],[X,Z]=planta[(i+giro+planta.length)%planta.length],l=Math.hypot(X-x,Z-z)
      if(l<.08)continue
      const p=(a,y,d=0)=>P(x+(a*(X-x)+d*(Z-z))/l,y,z+(a*(Z-z)-d*(X-x))/l)
      const f=(m,c,a,e,y,h,d=0)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
      const calle=compensar?Z-z<-7&&X-x>18:x-X>7
      f('solid',tono,0,l,k0?k0*paso:-.25,H)
      if(l<2.3)continue
      for(let y=k0*paso+.17;y<H-.12;y+=n===2?.236:.472)
        f('solid',0xc0977e,.02,l-.02,y,y+.011,.014)
      if(compensar&&!k0){
        f('cement',0xb4b6af,.02,l-.02,.09,.74,.027)
        if(calle){
          const a=l*.073,e=l*.73,d=1.48
          f('glass',0x445a59,a,e,.42,5.47,.067)
          for(let u=a+.12;u<e;u+=1.67)
            f('steel',0x5e6864,u,u+.052,.44,5.48,.095)
          f('cement',0xb8b9af,a,e,5.47,5.84,d)
          const alero=[p(a,5.48,.09),p(a,5.48,d),p(e,5.48,d),p(e,5.48,.09)]
          b.face('cement',alero,0xb8b9af)
          b.face('cement',alero.slice().reverse(),0xb8b9af)
          for(const u of [.105,.302,.499,.696])
            b.rod('cement',0xc3c3b8,p(l*u,.21,d-.23),p(l*u,5.51,d-.23),.25,.23,n===2?16:10)
        }
      }
      for(let k=k0;k<k1;k++){
        const y=k*paso+.41
        if(compensar){
          if(calle&&k<2)continue
          const a=l*.055,e=l*(calle?.66:.80)
          f('steel',0x616d66,a,e,y,y+2.44,.067)
          f('glass',0x657e7f,a+.037,e-.04,y+.042,y+2.38,.092)
          for(let q=a+.18;q<e-.08;q+=n===2?1.15:2.02)
            f('steel',0x75827a,q,q+.046,y+.025,y+2.40,.119)
          f('steel',0x89928a,a,e,y-.075,y+.044,.132)
        }else{
          const N=Math.max(1,Math.round(l/2.82)),w=l/N
          for(let j=0;j<N;j++){
            const a=j*w+.32,e=(j+1)*w-.32
            if(e-a<.18)continue
            f('steel',milano?0x535952:0x858177,a-.084,e+.085,y+.13,y+1.89,.065)
            f('glass',0x4a5b56,a+.088,e-.09,y+.265,y+1.755,.092)
            if(n===2)f('steel',milano?0x62685e:0x888d81,(a+e)*.5-.027,(a+e)*.5+.027,y+.272,y+1.74,.104)
            f('solid',tono,a-.073,e+.074,y-.11,y+.114,.116)
            if(milano&&calle&&(j+2*k)%4===1)
              for(let Y=y+1.03;Y<y+1.78;Y+=n===2?.094:.156)
                f('solid',0xb1aea1,a+.104,e-.106,Y,Y+.032,.106)

          }
        }
      }
      if(!compensar&&k0&&l>8){
        const a=l*.19,e=l*.83,y=k0*paso+.54
        f('steel',0x626961,a,e,y,H-.24,.133)
        f('glass',0x526761,a+.08,e-.09,y+.08,H-.32,.156)
        for(let u=a+.14;u<e;u+=n===2?.83:1.47)
          f('steel',0x6c7168,u,u+.045,y+.069,H-.30,.177)
        f('solid',tono,a-.08,e+.10,y-.18,y+.011,.191)
      }
      if(milano&&calle&&l>27&&!k0){
        for(const u of [l*.072,l*.848]){
          f('solid',tono,u,u+l*.081,.24,H-.42,.125)
          f('glass',0x53645d,u+.13,u+l*.081-.18,4.08,5.76,.325)
          f('glass',0x53645d,u+.13,u+l*.081-.18,7.22,8.90,.325)
          f('glass',0x53645d,u+.13,u+l*.081-.18,10.38,12.07,.325)
          f('glass',0x53645d,u+.13,u+l*.081-.18,13.51,15.18,.325)
        }
        const a=l*.398,e=l*.594
        f('solid',tono,a-.06,e+.059,.15,3.47,.108)
        f('solid',0x3a423a,a,e,.26,2.33,.149)
        for(let u=a+.075;u<e-.056;u+=n===2?.122:.187)
          f('steel',0x555b50,u,u+.023,.36,2.25,.176)
        f('steel',0x63685c,a+.09,e-.085,1.26,1.31,.188)
        f('solid',0xd5c7b1,l*.492,l*.511,3.60,H-.29,.132)
        f('solid',0x7a7669,a-.11,e+.12,2.39,2.59,.527)
        b.face('solid',[p(a-.11,2.59,.025),p(a-.11,2.59,.527),p(e+.12,2.59,.527),p(e+.12,2.59,.025)],0x7a7669)
        const m=placaMilanoP55Calle94(T,mats),A=l*.438,E=l*.559
        if(m)b.face(m,[p(A,2.79,.190),p(A,3.39,.190),p(E,3.39,.190),p(E,2.79,.190)],0xffffff,[1,0,1,1,0,1,0,0])
        for(const u of [l*.06,l*.91]){
          f('solid',tono,u,u+.68,H-.18,H+.86,.22)
          f('solid',tono,u-.03,u+.71,H+.83,H+.963,.27)
        }
      }
      if(compensar&&calle&&!k0){
        const a=l*.125,e=l*.735,m=logoCompensarP54Calle94(T,mats)
        f('solid',0xe8e7df,a,e,9.80,13.72,.176)
        if(m)b.face(m,[p(a+.22,10.15,.235),p(a+.22,13.46,.235),p(e-.22,13.46,.235),p(e-.22,10.15,.235)],0xffffff,[1,0,1,1,0,1,0,0])
        for(const u of [.18,l*.17,l*.35,l*.55,l*.70,l*.91])
          b.rod('steel',0x737e76,p(u,H,.025),p(u,H+1.07,1.05),.055,.051,8)
        for(const d of [-.88,-.59,-.29,.0,.31,.64,.97,1.32])
          b.rod('steel',0x74817a,p(.13,H+1.43-.21*d,d),p(l-.12,H+1.43-.21*d,d),.058,.055,8)
      }
      f('steel',compensar?0x929b92:tono,.036,l-.036,H-.12,H+.09,.119)
    }
    for(const tri of T.ShapeUtils.triangulateShape(planta.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>P(planta[i][0],H,planta[i][1])),[a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0xabab9e)
    }
    if(!compensar&&k0)b.box('solid',tono,...P(cx-1.19,H+.77,cz+1.06),5.16,1.48,3.39,-.30)
  }
}

function mobiliarioCompensarP54Calle94(b,n){
  const p=(x,y,z)=>[x,y,z-.315*(x+681)]
  const x=-678.45,z=-190.57
  b.rod('steel',0x777f77,p(x,.23,z),p(x,2.74,z),.044,.036,8)
  const tri=[p(x-.31,2.61,z),p(x+.31,2.61,z),p(x,2.09,z)]
  b.face('solid',tri,0xaa4a42);b.face('solid',tri.slice().reverse(),0x9d4f42)
  b.face('solid',[p(x-.214,2.555,z+.025),p(x+.214,2.555,z+.025),p(x,2.204,z+.025)],0xe4ded1)
  for(const a of [-685.17,-683.84,-682.55])
    b.rod('steel',0x656f68,p(a,.23,-186.86),p(a,.86,-186.86),.058,.055,8)
  for(const [a,e] of [[-678.14,-675.47],[-674.97,-672.11]])
    b.face('solid',[p(a,.255,-199.88),p(a,.255,-199.76),p(e,.255,-199.76),p(e,.255,-199.88)],0xbba053)
  const q=(u,y,z)=>[u,y,z-.315*(u+683)]
  const poste=-679.58,w=-234.64
  b.rod('steel',0x717a70,q(poste,.23,w),q(poste,1.24,w),.039,.036,8)
  for(const d of [-.29,.29]){
    b.rod('steel',0x89928a,q(poste+d,.40,w),q(poste+d,.93,w),.161,.156,11)
    b.rod('steel',0x5f6d64,q(poste+d,.94,w),q(poste+d,.99,w),.177,.165,11)
  }
  for(let i=0;i<(n===2?11:7);i++){
    const a=i*2.39996,r=.29+.085*(i%3)
    b.rod('solid',0x6b8050,q(-679.1,.23,-235.67),q(-679.1+r*Math.cos(a),.78+.084*(i%5),-235.67+r*Math.sin(a)),.20,.103,8)
  }
}


function loteCompensarP54Calle94(b,[,,,ring],n,altura,T){
  const forma=ring.map(p=>new T.Vector2(...p)),giro=Math.sign(T.ShapeUtils.area(forma))
  const y=.233
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>[ring[i][0],y,ring[i][1]]),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('solid',v,0x8a8971)
  }
  for(let i=0;i<ring.length;i++){
    const [x,z]=ring[i],[X,Z]=ring[(i+giro+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
    if(l<.11)continue
    const p=(a,y,d=0)=>[x+(a*(X-x)+d*(Z-z))/l,y,z+(a*(Z-z)-d*(X-x))/l]
    b.face('steel',[p(0,.20),p(0,1.92),p(l,1.92),p(l,.20)],0x7a8279)
    for(let a=.055;a<l-.04;a+=n===2?.169:.28){
      b.face('steel',[p(a,.24,.026),p(a,1.90,.026),p(a+.054,1.90,.026),p(a+.054,.24,.026)],0x929a8f)
    }
    for(let a=.08;a<l-.04;a+=2.04)b.rod('steel',0x687469,p(a,.23,.017),p(a,1.94,.017),.030,.027,7)
    if(x-X>7){
      for(const [a,e,h,c] of [[.09,.25,.78,0xa68292],[.28,.45,.89,0xc2bcb5],[.53,.65,.69,0x525961]]){
        b.face('solid',[p(a*l,.51,.058),p((a+.02)*l,h,.058),p(e*l,h+.22,.058),p((e-.016)*l,.54,.058)],c)
      }
      b.face('solid',[p(l*.68,1.17,.058),p(l*.68,1.61,.058),p(l*.87,1.61,.058),p(l*.87,1.17,.058)],0xc0a45d)
    }
  }
  const [A,Z]=ring.reduce(([x,z],[u,v])=>[x+u/ring.length,z+v/ring.length],[0,0])
  const x=A+.89,z=Z+5.14
  b.box('solid',0x3e4540,x,.27,z,1.84,.08,.98,-.31)
  b.box('solid',0x7d7766,x,.63,z,1.42,.77,.63,-.31)
  b.rod('steel',0x758279,[x,.23,z],[x,2.42,z],.033,.030,8)
  const N=n===2?10:8
  for(let i=0;i<N;i++){
    const p=a=>[x+1.05*Math.cos(a),2.05,z+.98*Math.sin(a)]
    const v=[[x,2.45,z],p((i+1)*2*Math.PI/N),p(i*2*Math.PI/N)]
    b.face('solid',v,0x496f91);b.face('solid',v.slice().reverse(),0x496f91)
  }
}

function entornoMilanoP55Calle94(b,n,T,mats){
  const p=(x,y,z)=>[x,y,z-.336*(x+707)]
  const endurecer=(a,e,z,w,Y,H)=>{
    const A=p(a,Y,z),B=p(a,H,z),C=p(e,H,z),D=p(e,Y,z)
    const A0=p(a,Y,z-w),B0=p(a,H,z-w),C0=p(e,H,z-w),D0=p(e,Y,z-w)
    for(const v of [[A,B,C,D],[D0,C0,B0,A0],[B,B0,C0,C],[A0,B0,B,A],[D,C,C0,D0]])
      b.face('solid',v,0xb2795f)
  }
  for(const [a,e] of [[-716.22,-709.84],[-706.45,-701.5],[-701.31,-690.13]]){
    endurecer(a,e,-212.27,.31,.22,.64)
    for(let x=a+.115;x<e-.051;x+=n===2?.128:.182)
      b.rod('steel',0x434943,p(x,.63,-212.37),p(x,1.78,-212.37),.017,.017,8)
    b.rod('steel',0x434943,p(a,1.73,-212.37),p(e,1.73,-212.37),.031,.028,8)
    for(const x of [a,e])endurecer(x-.15,x+.15,-212.24,.40,.21,1.74)
    for(let x=a+.25;x<e-.21;x+=.51)
      b.rod('solid',0x6f864f,p(x,.44,-212.46),p(x+.06,.88,-212.46),.17,.12,8)
    b.face('paving',[p(a,.273,-210.67),p(a,.273,-210.18),p(e,.273,-210.18),p(e,.273,-210.67)],0xa7745e,
      [0,0,0,.49,(e-a)*.60,.49,(e-a)*.60,0])
  }
  const q=(x,y,z)=>[x,y,z-2.76-.301*(x+706)]
  const sección=(x,k)=>{
    const b=k*Math.PI*.25
    return q(x,1.26+.99*Math.sin(b)+.053*Math.sin(x*.6+k),-190.05+.53*Math.cos(b))
  }
  for(let a=-714.20;a<-681.9;a+=n===2?.40:.67){
    const e=a+(n===2?.40:.67)
    for(let j=0;j<8;j++){
      const v=[sección(a,j),sección(a,j+1),sección(e,j+1),sección(e,j)]
      b.face('solid',v,[0x5c7047,0x64764c,0x687c4f][Math.floor(-a*13+j)%3])
      b.face('solid',v.slice().reverse(),0x586d46)
    }
  }
  const s=-713.56,z=-210.02
  b.rod('steel',0x707a73,p(s,.23,z),p(s,2.65,z),.040,.036,8)
  const v=[p(s-.27,2.28,z+.029),p(s,2.58,z+.029),p(s+.27,2.28,z+.029),p(s,1.99,z+.029)]
  b.face('solid',v,0xba9746);b.face('solid',v.slice().reverse(),0xc4a653)
  for(let j=-3;j<=3;j++){
    const x=-703.08,zr=-208.47
    b.rod('steel',0x525a53,p(x-.22,.219,zr+.073*j),p(x+.22,.219,zr+.073*j),.012,.012,6)
  }
  for(const [x,z] of [[-721.14,-209.03],[-714.82,-196.37]]){
    const t=(a)=>[x+.30*Math.cos(a),2.20+.30*Math.sin(a),z+.033]
    b.rod('steel',0x768077,[x,.24,z],[x,2.56,z],.040,.037,8)
    for(let j=0;j<8;j++){
      const a=(j+.50)*Math.PI/4,e=a+Math.PI/4
      const v=[[x,2.20,z+.033],t(a),t(e)]
      b.face('solid',v,0x9d4941);b.face('solid',v.slice().reverse(),0x9d4941)
    }
  }
  for(let j=0;j<6;j++){
    const x=-717.68+j*.47
    b.face('paint',[p(x,.217,-206.41),p(x,.217,-202.92),p(x+.42,.217,-202.92),p(x+.42,.217,-206.41)],0xc4a04d)
    b.face('paint',[p(x+.06,.221,-205.68),p(x+.21,.221,-204.49),p(x+.36,.221,-205.68)],0xe4dfcf)
  }
  b.face('paint',[p(-707.61,.217,-204.56),p(-707.61,.217,-204.31),p(-705.95,.217,-204.31),p(-705.95,.217,-204.56)],0xe3dfd1)
  b.face('paint',[p(-707.63,.217,-204.56),p(-708.35,.217,-203.98),p(-708.15,.217,-203.85),p(-707.51,.217,-204.34)],0xe3dfd1)
  if(!mats||typeof document==='undefined')return
  const pare='PareMilanoP55'
  if(!mats[pare]){
    const c=document.createElement('canvas')
    c.width=512;c.height=270
    const g=c.getContext('2d')
    g.fillStyle='#f2ede1';g.font='700 188px Arial, sans-serif'
    g.textAlign='center';g.textBaseline='middle';g.fillText('PARE',256,138,470)
    const mapa=new T.CanvasTexture(c)
    mapa.colorSpace=T.SRGBColorSpace
    mats[pare]=new T.MeshBasicMaterial({map:mapa,transparent:true,side:T.DoubleSide})
  }
  for(const [x,z] of [[-721.14,-209.03],[-714.82,-196.37]]){
    const d=.241
    b.face(pare,[[x-d,2.07,z+.042],[x-d,2.33,z+.042],[x+d,2.33,z+.042],[x+d,2.07,z+.042]],
      0xffffff,[0,0,0,1,1,1,1,0])
  }
  const clave='PinturaCL94MilanoP55'
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=560;c.height=256
    const g=c.getContext('2d')
    g.fillStyle='#e1ded6';g.font='700 144px Arial, sans-serif'
    g.textAlign='center';g.textBaseline='middle'
    g.fillText('CL 94',280,130,500)
    const mapa=new T.CanvasTexture(c)
    mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map:mapa,alphaTest:.47})
  }
  b.face(clave,[p(-713.32,.214,-205.58),p(-713.32,.214,-203.71),p(-708.41,.214,-203.71),p(-708.41,.214,-205.58)],
    0xffffff,[1,1,1,0,0,0,0,1])
}

function jardinYDesagueP56Calle94(b,n,T,mats){
  const q=(x,y,z)=>[x,y,z-2.76-.301*(x+706)]
  for(let i=0;i<(n===2?19:10);i++){
    const x=-712.49+i*(n===2?.40:.75)
    const z=-189.71+.09*Math.cos(i*2.4)
    const y=1.72+.10*Math.sin(i*1.71)
    b.rod('solid',0x687949,q(x,y-.24,z-.13),q(x+.047,y,z),.016,.012,6)
    b.rod('solid',0xe1dfc8,q(x,y-.05,z),q(x+.052,y+.037,z+.03),.043,.021,6)
  }
  for(const x of [-711.04,-709.70,-708.34,-707.01,-705.70]){
    b.rod('solid',0xa48339,q(x,.24,-188.96),q(x,.62,-188.96),.051,.044,8)
    b.rod('solid',0xcbb25e,q(x,.60,-188.96),q(x,.657,-188.96),.046,.036,8)
  }
  const cerca=(x,y,z)=>[x,y,z-.336*(x+707)]
  for(const [a,e,z,color] of [
    [-716.12,-709.95,-212.298,0x507d68],[-706.36,-701.56,-212.298,0x508d88],
    [-701.21,-690.21,-212.298,0x5a9189]
  ]){
    const v=[cerca(a,.67,z),cerca(a,1.57,z),cerca(e,1.57,z),cerca(e,.67,z)]
    b.face('solid',v,color);b.face('solid',v.slice().reverse(),color)
    for(let u=a+.47;u<e;u+=.67)
      b.rod('steel',0x627d70,cerca(u,.67,z+.016),cerca(u,1.57,z+.016),.016,.016,7)
  }
  for(const x of [-714.72,-713.28,-711.84]){
    const z=-211.45
    const ancho=(y,w)=>[cerca(x-w,y,z-.21),cerca(x-w,y,z+.21),cerca(x+w,y,z+.21),cerca(x+w,y,z-.21)]
    const A=ancho(.23,.63),B=ancho(.96,.49)
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      b.face('solid',[A[i],A[j],B[j],B[i]],0xd88246)
    }
    b.face('solid',B,0xe18c52)
  }
  const x=-712.84,z=-211.62
  for(const u of [x-.38,x+.38])
    b.rod('steel',0x747b72,cerca(u,.22,z),cerca(u,2.01,z),.026,.024,7)
  const panel=[cerca(x-.54,1.49,z),cerca(x-.54,2.03,z),cerca(x+.54,2.03,z),cerca(x+.54,1.49,z)]
  b.face('solid',panel,0xd77a3f);b.face('solid',panel.slice().reverse(),0xd77a3f)
  const clave='SenderoPeatonalP56Calle94'
  if(mats&&typeof document!=='undefined'){
    if(!mats[clave]){
      const c=document.createElement('canvas')
      c.width=512;c.height=256
      const g=c.getContext('2d')
      g.fillStyle='#c96530';g.fillRect(0,0,512,256)
      g.fillStyle='#f4efdd';g.font='bold 81px Arial, sans-serif'
      g.textAlign='center';g.textBaseline='middle'
      g.fillText('SENDERO',256,83,465);g.fillText('PEATONAL',256,173,465)
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
      mats[clave]=new T.MeshBasicMaterial({map})
    }
    b.face(clave,panel.map(([x,y,z])=>[x,y,z+.023]),0xffffff,[1,0,1,1,0,1,0,0])
  }
  const p=(u,y,v)=>[-735.34-.307*u+.952*v,y,-204.58-.952*u-.307*v]
  b.face('solid',[p(-.64,.215,-.22),p(.64,.215,-.22),p(.64,.215,.22),p(-.64,.215,.22)],0x5f6059)
  for(let u=-.57;u<.58;u+=.102)
    b.rod('steel',0x52574f,p(u,.223,-.177),p(u,.223,.177),.016,.016,6)
}

function acabadoViaductoP56Calle94(b,altura){
  // Tramo de Avenida Carrera 30 en tableros.js, con cota y borde del tablero vigente.
  const eje=[
    [-731.289,-173.371,4.501],[-732.394,-177.126,4.134],[-733.500,-180.880,3.775],
    [-734.614,-184.550,3.430],[-735.729,-188.220,3.094],[-736.843,-191.890,2.768],
    [-737.958,-195.560,2.454],[-739.072,-199.230,2.153],[-740.187,-202.900,1.866],
    [-741.301,-206.570,1.594],[-742.416,-210.240,1.339],[-743.530,-213.910,1.102]
  ]
  for(let i=1;i<eje.length;i++){
    const [x,z,h]=eje[i-1],[X,Z,H]=eje[i],L=Math.hypot(X-x,Z-z)
    const dx=(Z-z)/L,dz=(X-x)/L,base=altura(x,z)+h+.186,alta=altura(X,Z)+H+.186
    const punto=(u,y,d)=>[x+(X-x)*u-d*dx,base+(alta-base)*u+y,z+(Z-z)*u+d*dz]
    for(const [y,Y] of [[.895,.960],[.641,.694]])
      b.face('solid',[punto(1,y,4.943),punto(1,Y,4.943),punto(0,Y,4.943),punto(0,y,4.943)],0xad8a46)
    for(const u of [.18,.61]){
      const a=u+.034
      b.face('solid',[punto(a,-.65,4.982),punto(a,-.24,4.982),punto(u,-.17,4.982),punto(u,-.70,4.982)],
        i%3===0?0x737970:0x878a81)
    }
  }
}

export function detalle({b,t,d,n,altura,T,mats}) {
  if(n&&d[edificiosRamal]?.some(([id])=>id===352396438)){
    jardinYDesagueP56Calle94(b,n,T,mats)
    acabadoViaductoP56Calle94(b,altura)
  }
  if(n&&d[edificiosRamal]?.some(([id])=>id===919300292))entornoMilanoP55Calle94(b,n,T,mats)
  if(n&&d[edificiosRamal]?.some(([id])=>id===232262490))mobiliarioCompensarP54Calle94(b,n)
  if(n&&d[edificiosRamal]?.some(([id])=>id===948077880))esquinaTransversalP53Calle94(b,n)
  if(n&&d[edificiosRamal]?.some(([id])=>id===1706008490))separadorTransversalP53Calle94(b,n)
  if(n&&d[edificiosRamal]?.some(([id])=>id===948077880))andenesP52Calle94(b,n)
  if(n&&t.id==='-2_0'&&d[edificiosRamal]?.some(([id])=>id===1082105410))vegetaciónOccidenteP51Calle94(b,n)
  if(n&&t.id==='-2_-1'&&d[edificiosRamal]?.some(([id])=>id===1264186278))detallesP50Calle94(b,n,'norte')
  if(n&&t.id==='-2_0'&&d[edificiosRamal]?.some(([id])=>id===996250940))detallesP50Calle94(b,n,'sur')
  if(n&&t.id==='-1_-1'&&d[edificiosRamal]?.some(([id])=>id===2061812665)){
    murosYBanderaP45Calle94(b,n,T,mats)
    andenesCarreraDieciochoP46Calle94(b,n)
    antejardinesP47Calle94(b,n)
  }
  if(n&&t.id==='-1_-1'&&d[edificiosRamal]?.some(([id])=>id===1217392642)){
    accesoSerrezuelaP48Calle94(b,n,T,mats)
    señalAlturaP48Calle94(b,T,mats)
    jardinesP49Calle94(b,n)
  }
  if(n&&t.id==='0_-1'&&d[edificiosRamal]?.some(([id])=>id===38741105))antejardinesP43Calle94(b,n)
  if(n&&t.id==='0_-1'&&d[edificiosRamal]?.some(([id])=>id===1687140704)){
    acerasP44Calle94(b,n)
    b.box('clay',0xb47b61,-93.16,21.98,-293.07,1.26,1.36,1.07,.026)
    b.box('steel',0x696f65,-93.16,22.68,-293.07,1.43,.086,1.21,.026)
  }
  if(n&&t.id==='0_-1'&&d[edificiosRamal]?.some(([id])=>id===1239041981))jardinesSynlabP41Calle94(b,n)
  if(n&&t.id==='0_-1'&&d[edificiosRamal]?.some(([id])=>id===480932167))jardinesP39Calle94(b,n)
  if(n&&t.id==='0_-1'&&d[edificiosRamal]?.some(([id])=>id===400514365))antejardinesP40Calle94(b,n)
  if(n&&t.id==='1_-1'){
    if(d[edificiosRamal]?.some(([id])=>id===740369594))jardínPunto37Calle94(b,n,T,mats)
    if(d[edificiosRamal]?.some(([id])=>id===1216277282)){
      rejaYJardínP36Calle94(b,n)
      ambosFrentesP36Calle94(b,n)
    }
    const librería=d[edificiosRamal]?.find(([id])=>id===1374870297)
    if(librería){
      ladrilloLibreriaP34Calle94(b,librería,n,altura,T)
      tiendasYJardinP34Calle94(b,n,altura,T,mats)
      separadorP34Calle94(b,n)
      esquinaFrenteLibreriaP35(b,n)
      separadorFrenteInstitucionalP35(b,n)
    }
    if(d[1].some(([id])=>id===1815793868))accesoOP34Calle94(b,n,altura,T,mats)
  }
  if(n&&t.id==='1_-1'&&d[edificiosRamal]?.some(([id])=>id===2100641859)){
    frentesPunto32Trece94(b,n,altura,T,mats)
    jardínYRegistrosTrece94(b,n)
    lindeSurTrece94(b,n)
    celosiaTrece94(b,n)
  }
  if(n&&t.id==='2_-1'&&d[edificiosRamal]?.some(([id])=>id===1776703683))cerramientoLoteSurTrece94(b,n)
  if(n&&t.id==='2_-1'&&d[edificiosRamal]?.some(([id])=>id===1850989635))bordeCiclorutaGiro94(b,n)
  if(n&&t.id==='2_-1'&&d[1].some(([id])=>id===1946202771)){
    localesCupertino94(b,n,T,mats,altura)
    jardinFrenteCupertino94(b,n)
    jardinNorteCupertino94(b,n)
  }

  if(n&&t.id==='2_-1'){
    if(d[edificiosRamal]?.some(([id])=>id===2083652275)){
      hotelYPizzeriaOnceA94(b,n,altura,T,mats)
      franjaHolidayOnceA94(b,n)
      antejardinHotelOnceA94(b,n,altura)
      encuentroHotelCalle94(b,n)
      accesoComparteOnceA94(b,n,altura)
    }
    if(d[edificiosRamal]?.some(([id])=>id===850341424)){
      romboOnceA94(b,n)
      separadorOnceA94(b,n)
    }
  }

  if(n&&t.id==='2_-1'&&d[edificiosRamal]?.some(([id])=>id===1240533427)){
    frentesComercialesOnce94(b,n,altura,T,mats)
    calleArboladaOnce94(b,n)
    pavimentoChicoOnce94(b,n)
    plazaKolberYPavillon94(b,n,T,mats)
  }
  for(const predio of d[edificiosRamal]??[]){
    if(predio[0]===1374870297)continue
    const tipo=gruposRamal.get(t.id).get(predio[0])
    if(tipo==='KoreaBapQuince94'||tipo==='KtronixQuince94'||tipo==='MarquesinaSurQuince94'){
      comerciosCarreraQuince94(b,predio,n,altura,T,mats)
      if(tipo==='KoreaBapQuince94'){
        escalinataKoreaQuince94(b,n)
        mobiliarioQuinceP38Calle94(b,n)
      }
    }else if(tipo==='LoteCompensarP54')loteCompensarP54Calle94(b,predio,n,altura,T)
    else if(tipo==='CompensarP54'||tipo==='ResidenciaOccidenteP54')edificiosCompensarP54Calle94(b,predio,n,altura,T,mats)
    else if(tipo==='CruceTransversalP53')edificiosTransversalP53Calle94(b,predio,n,altura,T)
    else if(tipo==='FrentesOccidenteP50')frentesOccidenteP50Calle94(b,predio,n,altura,T,mats)
    else if(tipo==='TorreCortinaP47Calle94')torreCortinaP47Calle94(b,predio,n,altura,T)
    else if(tipo==='BordeSurP48Calle94')bordeSurP48Calle94(b,predio,n,altura,T)
    else if(tipo==='FrenteCuarentaYCuatro94')edificiosP44Calle94(b,predio,n,altura,T,mats)
    else if(tipo==='CasaP43Calle94'||tipo==='ResidencialP43Calle94')frentesResidencialesP43Calle94(b,predio,n,altura,T,mats)
    else if(tipo==='SynlabQuince94')laboratorioQuinceP41Calle94(b,predio,n,altura,T,mats)
    else if(tipo==='CoomevaQuince94'||tipo==='TorreQuinceKtronix94'||tipo==='ResidencialSynlab94')edificiosQuinceP39Calle94(b,predio,n,altura,T,mats)
    else if(tipo==='BlancoQuince94'||tipo==='MagentaQuince94')edificiosSurQuince94(b,predio,n,altura,T)
    else if(tipo==='casasTejaP36')casasTejaP36Calle94(b,predio,n,altura,T)
    else if(tipo==='bandaFucsiaP36')bandaFucsiaP36Calle94(b,predio,n,altura,T)
    else if(tipo==='torreOesteP36')torreOesteP36Calle94(b,predio,n,altura,T)
    else if(tipo==='institucionalFrenteLibreria94')institucionalFrenteLibreria94(b,predio,n,altura,T)
    else if(tipo==='oficinaComercialOnce')oficinaComercialOnce94(b,predio,n,altura,T)
    else if(tipo==='HotelOnceA'||tipo==='ExhibicionOnceA'||tipo==='ResidencialOnceA')fachadasHotelOnceA94(b,predio,altura,n,T)
    else if(tipo==='KolberOnce')vitrinaKolber94(b,predio,n,altura,T,mats)
    else if(tipo==='torreAltaTrece94')torreAltaTrece94(b,predio,n,altura,T)
    else if(tipo==='edificiosPunto32')edificiosPunto32Trece94(b,predio,n,altura,T)
    else if(tipo==='torreSterenTrece94')torreSterenTrece94(b,predio,n,altura,T,mats)
    else if(tipo==='KarenTrece94')edificioCurvoTrece94(b,predio,n,altura,T,mats)
    else if(tipo==='esquinaRojaTrece94'||tipo==='muroSurTrece94')bloqueSurTrece94(b,predio,n,altura,T)
    else if(tipo==='CirculoOnceA')viviendaYEclektico94(b,predio,n,altura,T,mats)
    else if(tipo==='ChicoOnce')fachadaChicoOnce94(b,predio,n,altura,T,mats)
    else if(tipo==='oficinaEnRetiro'||tipo==='oficinaDecima')oficinaEnRetiro94(b,predio,n,altura,T,mats)
    else if(tipo==='torreRojaNovena'||tipo==='residenciasSurNovena')ladrilloDeLaNovena94(b,predio,n,altura,T)
    else if(tipo==='casaInstitucionalDecima'){
      casaDecima94(b,predio,n,altura,T)
      esquinaDecima94(b,n)
    }
    else if(tipo==='torreCurvaNovena')torreCurvaNovena94(b,predio,n,altura,T)
    else if(tipo==='piedraNovena')piedraNovena94(b,predio,n,altura,T)
    else if(tipo==='localNovena')localDeLaNovena94(b,predio,n,altura,T)
    else if(tipo==='esquinaNovena'||tipo==='franjasNovena'){
      ladrilloDeLaNovena94(b,predio,n,altura,T)
      if(tipo==='esquinaNovena')torreónDeLaNovena94(b,predio,altura)
      else montantesDeLaNovena94(b,predio,n,altura)
    }
    else if(tipo==='pabellon')pabellonRamal(b,predio,n,altura,T)
    else if(tipo==='residencial')residencialDelRamal(b,predio,n,altura,T)
    else if(tipo==='torreClara')terrazasBeige94(b,predio,n,altura,T)
    else if(tipo==='ladrilloConEsquina')ladrilloConEsquina94(b,predio,n,altura,T,mats)
    else if(tipo==='retornoPabellon')retornoPabellon94(b,predio,n,altura,T)
    else volumenRamal(b,predio,tipo,n,altura,T)
  }
  if(t.id==='3_-1'&&n){
    b.rod('solid',0x7e8179,[735.5,.20,-345.1],[735.5,8.38,-345.1],.088,.047,8)
    b.rod('solid',0x7e8179,[735.5,8.38,-345.1],[735.9,8.69,-343.97],.036,.028,7)
    b.box('solid',0x73756e,735.94,8.69,-343.81,.23,.113,.55)
    for(const [x,z,h] of [[711.0,-350.0,1.91],[717.4,-349.3,1.54],[731.4,-349.3,.59]]){
      b.rod('solid',0x6f604c,[x,.15,z],[x+.10,h,z],.062,.034,7)
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4,dx=Math.cos(a),dz=Math.sin(a)
        b.rod('solid',0x657853,[x+.10,h,z],[x+.10+dx*.62,h+.34+(j%3)*.09,z+dz*.62],.062,.008,5)
      }
    }
    límiteDelTramo94(b,n)
    andenesTorresNovena94(b,n)
    separadorDecima94(b,n)
    franjaYAccesoDecima94(b,n)
    esquinasManhattan94(b,n)
  }
  if(t.id==='4_-1'){
    if(n)andénCercaNovena94(b,n)
    const esquina=n&&d[1].find(([id])=>id===853163890)
    if(esquina)remateYAcceso94(b,esquina,n,altura)
    aparcabicisRamal94(b,n)
    huellasOesteTalud94(b,n)
    if(n){
      escalinataRamal94(b,altura,n)
      pieVerdeRamal94(b)
      gradasYSeñal94(b,altura,n)
      ingresoAlto94(b,n)
      porteriaPatio94(b,n)
      jardinesCalle94p12(b,n)
    }
    if(n===2)bordeVerdeTalud94(b)
  }
  if(t.id==='4_0'&&d[fachadas]) ladrilloOccidental(b,d[fachadas],n,altura,T)
  if(t.id==='5_0'&&d[fachadas]) ladrilloOriental(b,d[fachadas],n,altura,T)
  if(t.id!=='5_-1')return
  mamposteria(b,altura,n)
  if(n!==2)return
  pedestalJardin(b)
  sendaDelTalud94(b)
  const cruces=(d[7]??[]).map(([x,z,a,w])=>[x,z,Math.cos(a),Math.sin(a),w])
  cruceCiclista94(b,d)
  // La retícula queda entre los dos pasos de la calzada oriental.
  const a=[1228.26,-276.64], e=[1235.84,-272.81], p=[1238.54,-278.16], q=[1230.96,-281.99]
  for(const [inicio,fin] of [[a,e],[e,p],[p,q],[q,a],[a,p],[e,q]]) banda(b,inicio,fin,cruces)
}
