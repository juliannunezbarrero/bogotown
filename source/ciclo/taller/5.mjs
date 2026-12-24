// Calle 72 con Séptima. Observación de febrero de 2025.
const sectores = {
  '3_9': [422748945, 'hdi', 39.45, [1,2,3,4,5,6]],
  '3_10': [1600323499, 'piedra', 72.56, [2,3,4,7]],
  '4_10': [528019599, 'ladrillo', 68.94, [1,2,3,16]]
}

const bloqueSurCaracas72 = Symbol('bloque sur de la Caracas')
const volumen = Symbol('predio de la esquina')
const templo = Symbol('planta del templo')
const torreRoja = Symbol('torre roja al oeste de HDI')
const torreTerrazas = Symbol('torre de terrazas')
const torrePiedra = Symbol('banco entre torres')
const torreOficinasRoja = Symbol('oficinas de ladrillo y vidrio verde')
const caiMediana = Symbol('CAI de la mediana')
const conjuntoDeLadrillo = Symbol('cuerpo institucional de ladrillo')
const vitrinasSur72=Symbol('tres frentes de la Calle 72 al oeste de la Novena')
const predioDunkin72=Symbol('local de Dunkin en la Calle 72')
const predioBBVA72=Symbol('torre BBVA en la carrera novena')
const casasPedagogica72=Symbol('casas de teja al sur de la Pedagógica')
const idsCasasPedagogica72=new Set([999958555,1404702738,855051729,1129319637,1209007116,623872582])
const prediosCruceTrece72=Symbol('predios de la Carrera 13')
const idsTrece72=new Set([217609003,917391452,1367616268,612595920,831170469,838529281,1236222944,1424078537])
const predioMuralPedagogica72=Symbol('predio del mural de la 72')
const torresSurPedagogica72=Symbol('torres al sur de la Pedagógica')
const institucionalOnce72=Symbol('frente de concreto en la carrera once')
const torreLocalesPorciuncula72=Symbol('torre con locales frente a la Porciúncula')
const temploAvenidaChile72=Symbol('predio del templo junto a Avenida Chile')
const oficinasLadrilloChile72=Symbol('oficinas de ladrillo frente a Avenida Chile')
const frenteDecima72=Symbol('predio principal en la carrera décima')
const casaDeTeja72=Symbol('casona contigua del costado sur')
const casonaNovena72=Symbol('casona en la esquina sur de la Novena')

// Paso peatonal sobre el conector, centrado en el tramo de sardinel.
const vado = {x: 836.3, z: 2310.4, a: Math.atan2(1.2, -3.4), ancho: 2.30}

export function preparar(t, d, n) {
  if(n&&t.id==='0_9'){
    const local=d.slice()
    local[bloqueSurCaracas72]=d[1].find(([id])=>id===1335239265)
    local[1]=d[1].filter(p=>p!==local[bloqueSurCaracas72])
    const árboles=[[93.65,2236.87,12.1,7,14],[104.9,2239.6,17.3,7,14],
      [114.87,2219.36,12.9,7,13],[124.9,2220.41,10.2,7,14]]
    local[3]=[...d[3].filter(([x,z])=>!árboles.some(([a,b])=>Math.hypot(a-x,b-z)<2.15)),...árboles]
    return local
  }
  if(n&&t.id==='1_9'){
    const instituto=d[1].find(([id])=>id===1913209788)
    if(instituto){
      const local=d.slice()
      local[institucionalOnce72]=instituto
      local[prediosCruceTrece72]=d[1].filter(([id])=>idsTrece72.has(id))
      local[predioMuralPedagogica72]=d[1].find(([id])=>id===1686876439)
      local[torresSurPedagogica72]=d[1].filter(([id])=>[232679307,2024915675,686431248,1775247166].includes(id))
      local[casasPedagogica72]=d[1].filter(([id])=>idsCasasPedagogica72.has(id))
      local[1]=d[1].filter(p=>p!==instituto&&p[0]!==1686876439&&!idsTrece72.has(p[0])&&![232679307,2024915675,686431248,1775247166].includes(p[0])&&!idsCasasPedagogica72.has(p[0]))
      if(local[prediosCruceTrece72].some(([id])=>id===831170469))
        local[6]=d[6].filter(([,,,,,nombre])=>nombre!=='Olímpica supermercado')
      local[5]=d[5].filter(([tipo,x,z])=>tipo!==2||x!==355.3||z!==2246.9)
      const árboles=[[344.8,2243.6,9.1,3,12],[351.3,2244.4,8.4,3,12],[368.9,2247.0,8.8,3,12]]
      local[3]=[...d[3].filter(([x,z])=>!árboles.some(([a,b])=>Math.hypot(a-x,b-z)<2.1)),...árboles]
      return local
    }
  }
  if(n&&t.id==='1_10'){
    const local=d.slice()
    local[torresSurPedagogica72]=d[1].filter(([id])=>[1110843337,292825571,46197125].includes(id))
    local[casasPedagogica72]=d[1].filter(([id])=>idsCasasPedagogica72.has(id))
    local[1]=d[1].filter(([id])=>![1110843337,292825571,46197125].includes(id)&&!idsCasasPedagogica72.has(id))
    return local
  }
  if(n&&t.id==='2_10'){
    const predio=d[1].find(([id])=>id===1998726026)
    if(!predio)return d
    const local=d.slice()
    local[casonaNovena72]=predio
    local[oficinasLadrilloChile72]=d[1].find(([id])=>id===931280473)
    local[frenteDecima72]=d[1].find(([id])=>id===2013829706)
    local[casaDeTeja72]=d[1].find(([id])=>id===1611310399)
    local[1]=d[1].filter(p=>p!==predio&&p!==local[casaDeTeja72]&&p!==local[frenteDecima72]&&p!==local[oficinasLadrilloChile72])
    // Una sola vitrina, con su rótulo del atlas, en el paño hacia la avenida.
    local[6]=d[6]?.map(l=>l[0]===625.7&&l[1]===2332.6&&l[5]==='Starbucks'
      ?[622.18,2321.08,Math.atan2(2.3,13.6),5.8,...l.slice(4)]:l)
    return local
  }
  if(n&&t.id==='2_9'){
    const bbva=d[1].find(([id])=>id===644000941)
    if(!bbva)return d
    const local=d.slice()
    local[predioBBVA72]=bbva
    local[temploAvenidaChile72]=d[1].find(([id])=>id===2033549628)
    local[torreLocalesPorciuncula72]=d[1].find(([id])=>id===92634670)
    if(n===2&&local[torreLocalesPorciuncula72]&&!(d[6]??[]).some(([x,z,,,,nombre])=>nombre==="Dunkin'"&&Math.hypot(x-424.0,z-2305.5)<8)){
      const [[x,z],[X,Z]]=local[torreLocalesPorciuncula72][3].slice(3,5)
      const a=Math.atan2(Z-z,X-x)
      local[6]=[...(d[6]??[]),[x+(X-x)*.29,z+(Z-z)*.29-.18,a,4.52,1,"Dunkin'",16]]
    }
    local[frenteDecima72]=d[1].find(([id])=>id===1997198572)
    local[1]=d[1].filter(p=>p!==bbva&&p!==local[frenteDecima72]&&p!==local[temploAvenidaChile72]&&p!==local[torreLocalesPorciuncula72])
    return local
  }
  const sector = sectores[t.id]
  if (!sector) return d
  const predio = d[1].find(([id]) => id === sector[0])
  if (!predio) return d
  // Solo sustituye el volumen dibujado. El sector original conserva colisiones y huellas.
  const local = d.slice()
  local[1] = d[1].filter(([id]) => id !== sector[0])
  if (t.id === '3_9') {
    const vecino = n ? d[1].find(([id])=>id===1189523696) : null
    if(vecino){
      local[1]=local[1].filter(p=>p!==vecino)
      local[torreRoja]=vecino[3]
    }
    const terrazas=n?d[1].find(([id])=>id===126575954):null
    if(terrazas){
      local[1]=local[1].filter(p=>p!==terrazas)
      local[torreTerrazas]=terrazas
    }
    const piedra=n?d[1].find(([id])=>id===816630619):null
    if(piedra){
      local[1]=local[1].filter(p=>p!==piedra)
      local[torrePiedra]=piedra
      // Reutilizar la vitrina y el rótulo del atlas de comercios, libres del
      // poste del paradero a 45°. Desplazamiento sobre el mismo paño del banco.
      if(n===2&&d[6])local[6]=d[6].map(local=>{
        const [x,z,a,,tipo,nombre]=local
        if(x!==727.8||z!==2287.6||tipo!==3||nombre!=='Bancolombia')return local
        const [X,Z]=piedra[3][13]
        return [X+4.76*Math.cos(a),Z+4.76*Math.sin(a),a,4.5,...local.slice(4)]
      })
    }
    const localDunkin=n?d[1].find(([id])=>id===1708292935):null
    if(localDunkin){
      local[1]=local[1].filter(p=>p!==localDunkin)
      local[predioDunkin72]=localDunkin
      if(n===2&&d[6])local[6]=(local[6]??d[6]).map(negocio=>{
        const [x,z,,,tipo,nombre]=negocio
        if(x!==680.1||z!==2282.7||tipo!==1||nombre!=="Dunkin'")return negocio
        const [[X,Z],[Y,W]]=localDunkin[3].slice(2,4)
        return [X+(Y-X)*.45,Z+(W-Z)*.45,Math.atan2(W-Z,Y-X),4.78,...negocio.slice(4)]
      })
    }
    const oficinas=n?d[1].find(([id])=>id===844588075):null
    if(oficinas){
      local[1]=local[1].filter(p=>p!==oficinas)
      local[torreOficinasRoja]=oficinas
    }
    const {x, z, a, ancho} = vado
    local[7] = [...(d[7] || []), [
      x + Math.sin(a) * ancho, z - Math.cos(a) * ancho, a, ancho
    ]]
  }
  if (t.id === '3_10') {
    const temploLocal = d[1].find(([id])=>id===40062360)
    if (temploLocal) {
      local[1] = local[1].filter(([id])=>id!==40062360)
      local[templo] = temploLocal[3]
    }
    if(n){
      const ids=new Set([1533496965,730587837,869828641])
      local[vitrinasSur72]=local[1].filter(([id])=>ids.has(id))
      local[1]=local[1].filter(([id])=>!ids.has(id))
    }
    const institucional=n?d[1].find(([id])=>id===1382799443):null
    if(institucional){
      local[1]=local[1].filter(p=>p!==institucional)
      local[conjuntoDeLadrillo]=institucional
    }
    const cai=d[1].find(([id])=>id===422134055)
    if(cai){
      local[1]=local[1].filter(p=>p!==cai)
      local[caiMediana]=cai[3]
    }
    local[3] = d[3].filter(([x,z])=>x!==831.5||z!==2325.7).map(arbol => {
      const [x,z] = arbol
      if (x === 845.9 && z === 2366.6) return [x,z,12.4,4,2]
      if (x === 839.3 && z === 2355.6) return [x,z,11.8,4,2]
      return arbol
    })
  }
  local[volumen] = predio[3]
  return local
}

const letras = {
  H: ['101', '101', '111', '101', '101'],
  D: ['110', '101', '101', '101', '110'],
  I: ['111', '010', '010', '010', '111'],
  S: ['111', '100', '111', '001', '111'],
  E: ['111', '100', '110', '100', '111'],
  G: ['111', '100', '101', '101', '111'],
  U: ['101', '101', '101', '101', '111'],
  R: ['110', '101', '110', '101', '101'],
  O: ['111', '101', '101', '101', '111'],
  C: ['111', '100', '100', '100', '111'],
  A: ['010', '101', '111', '101', '101'],
  P: ['110', '101', '110', '100', '100'],
  L: ['100', '100', '100', '100', '111'],
  N: ['101', '111', '111', '101', '101'],
  V: ['101', '101', '101', '101', '010'],
  B: ['110', '101', '110', '101', '110'],
  M: ['101', '111', '111', '101', '101']
}

function alzado(b, altura, anillo, i, signo, referencia) {
  const [x, z] = anillo[i]
  const [X, Z] = anillo[(i + 1) % anillo.length]
  const largo = Math.hypot(X - x, Z - z)
  const u = (X - x) / largo
  const v = (Z - z) / largo
  const p = (s, h, d) => {
    const a = x + u * s + signo * v * d
    const c = z + v * s - signo * u * d
    const desnivel = (referencia - altura(a, c)) * Math.min(1, Math.max(0, h / 5))
    return [a, h + desnivel, c]
  }
  function cara(m, color, vertices, uv) {
    if (signo < 0) {
      vertices.reverse()
      if (uv) uv = [uv[6], uv[7], uv[4], uv[5], uv[2], uv[3], uv[0], uv[1]]
    }
    b.face(m, vertices, color, uv)
  }
  function paño(m, color, s, e, y, h, d = 0) {
    const escala = m === 'brick' ? 1.8 : 2.6
    cara(m, color, [p(s, y, d), p(s, h, d), p(e, h, d), p(e, y, d)],
      [s / escala, y / escala, s / escala, h / escala, e / escala, h / escala, e / escala, y / escala])
  }
  function relieve(m, color, s, e, y, h, fondo, frente) {
    paño(m, color, s, e, y, h, frente)
    cara(m, color, [p(s, y, fondo), p(s, h, fondo), p(s, h, frente), p(s, y, frente)])
    cara(m, color, [p(e, y, frente), p(e, h, frente), p(e, h, fondo), p(e, y, fondo)])
    cara(m, color, [p(s, h, frente), p(s, h, fondo), p(e, h, fondo), p(e, h, frente)])
    cara(m, color, [p(s, y, fondo), p(s, y, frente), p(e, y, frente), p(e, y, fondo)])
  }
  return {largo, paño, relieve, signo, p, cara}
}

function rotulo(f, texto, s, y, unidad, fondo, color) {
  for (const letra of texto) {
    const filas = letras[letra]
    if (filas) filas.forEach((fila, j) => {
      for (let i = 0; i < fila.length; i++) {
        if (fila[i] === '0') continue
        const x = s + i * unidad
        const h = y + (4 - j) * unidad
        const a = f.signo > 0 ? f.largo - x - unidad : x
        f.relieve('solid', color, a, a + unidad, h, h + unidad, fondo, fondo + .065)
      }
    })
    s += unidad * 4
  }
}

function aseguradora(f, i, n) {
  const {largo, paño, relieve} = f
  const piedra = 0xe0d2af
  const oscuro = 0x585d55
  const arranque = 5.6
  const altura = 39.45
  const pisos = 10
  const paso = (altura - arranque - 1.34) / pisos
  const vanos = Math.max(1, Math.round(largo / 1.48))
  const ancho = largo / vanos
  const fondo = largo >= 4 ? -1.15 : 0
  paño('solid', 0x928574, 0, largo, .06, arranque, fondo)
  relieve('solid', piedra, 0, largo, arranque - .48, arranque + .24, fondo, .72)
  paño('solid', oscuro, 0, largo, arranque, altura, 0)
  for (let fila = 0; fila < pisos; fila++) {
    const y = arranque + fila * paso
    relieve('solid', piedra, 0, largo, y, y + .67, .43, .64)
    for (let k = 0; k < vanos; k++) {
      const x = k * ancho
      const tono = [piedra, 0xd6c7a6, 0xe5d6b8][(k + fila * 2) % 3]
      if (n === 2) paño('solid', tono, x + .018, x + ancho - .018, y + .06, y + .63, .642)
      if (n) {
        paño('glass', k % 3 ? 0x809494 : 0x677f8a, x + .29, x + ancho - .075, y + .75, y + paso - .08, .456)
        paño('solid', 0x727473, x + .30, x + .35, y + .74, y + paso - .08, .473)
      }
      if (n === 2) relieve('solid', tono, x, x + Math.min(.28, ancho * .25), y + .65, y + paso, .43, .635)
      else paño('solid', tono, x, x + Math.min(.28, ancho * .25), y + .65, y + paso, .635)
    }
  }
  relieve('solid', piedra, 0, largo, altura - 1.34, altura, .26, .65)
  if (largo < 4) return
  const accesos = Math.max(2, Math.round(largo / 5.4))
  const modulo = largo / accesos
  for (let k = 0; k < accesos; k++) {
    const pilar = Math.min(.92, modulo*.29)
    const x = k * modulo + pilar
    const e = (k + 1) * modulo - .22
    relieve('solid', 0xc0b29a, k * modulo, x, .10, arranque - .46, fondo, -.07)
    paño('solid', 0x332f29, x, e, .28, 4.03, fondo+.025)
    paño('glass', 0x78877d, x + .12, e - .12, .42, 3.7, fondo+.04)
    if (n === 2) {
      const madera = i === 2 && k === 1
      for (let j = 1; j < (madera ? 6 : 4); j++) {
        const vano = x + (e - x) * j / (madera ? 6 : 4)
        const vanoFrente = madera ? -.25 : fondo + .09
        relieve('solid', madera ? 0xa27752 : 0x585854, vano, vano + .066, .44, 3.77, fondo + .05, vanoFrente)
      }
    }
  }
  if (i === 2 && n) {
    // La lectura desde Séptima comienza en la esquina con la 72.
    rotulo(f, 'HDI', .9, altura - 1.12, .187, .675, 0x307849)
    rotulo(f, 'SEGUROS', 3.66, altura - .99, .128, .675, 0x3c4542)
  }
}

// Las dos aperturas se modelan dentro de la franja de antejardín de la 72.
const accesosHDI=[[.24,.43],[.68,.85]]

function accesosHdiNorte(f,n) {
  if(!n)return
  const {largo,paño,relieve,cara,p}=f
  const [[g,G],[a,e]]=accesosHDI.map(([a,e])=>[a*largo,e*largo])
  paño('solid',0x393a36,g,G,.055,2.33,-1.071)
  relieve('brick',0xcb9d82,g-.14,g,.22,.74,-1.05,1.94)
  relieve('brick',0xcb9d82,G,G+.14,.22,.74,-1.05,1.94)
  cara('cement',0x827c70,[p(g,.205,-.97),p(G,.205,-.97),p(G,.312,2.16),p(g,.312,2.16)])
  // La placa entera se inscribe entre los machones de la segunda luz.
  const inicio=largo*.372
  relieve('solid',0xbfb39b,largo-inicio-3.93,largo-inicio+.21,4.20,5.16,-.51,-.39)
  rotulo(f,'HDI',inicio,4.42,.123,-.366,0x33764a)
  rotulo(f,'SEGUROS',inicio+1.58,4.48,.082,-.366,0x3b4440)
  const acento=largo-inicio-.40
  relieve('solid',0xa34740,acento,acento+.17,5.04,5.125,-.367,-.304)
  const señal=largo*.72,vertical=largo-señal
  if(n===2){
    relieve('solid',0xdad1bc,vertical-.37,vertical+.32,1.41,4.19,.134,.229)
    for(const [j,letra] of [...'HDI'].entries())
      rotulo(f,letra,señal-.187,3.61-j*.66,.122,.247,0x2b6244)
    relieve('solid',0xa34740,vertical-.13,vertical+.094,4.035,4.103,.229,.258)
  }
  const fondo = 2.30
  for(let k=0;k<4;k++){
    const d=fondo-k*.37, y=.342+k*.16
    cara('cement',0xbbb0a0,[p(a,y,d-.37),p(e,y,d-.37),p(e,y,d),p(a,y,d)])
    cara('cement',0x9e9383,[p(a,y-.16,d),p(a,y,d),p(e,y,d),p(e,y-.16,d)])
  }
  cara('cement',0xc5b69e,[p(a,.822,-.94),p(e,.822,-.94),p(e,.822,.82),p(a,.822,.82)])
}

function bordeJardineraHDI(b, anillo, n) {
  if (!n) return
  // En el lado de la 72 se ve un antepecho de ladrillo bajo la jardinera del vestíbulo.
  const [x,z]=anillo[3]
  const [X,Z]=anillo[4]
  const L=Math.hypot(X-x,Z-z)
  const u=(X-x)/L
  const v=(Z-z)/L
  const angulo=Math.atan2(v,u)
  const p=(s,d)=>[x+u*s+v*d,z+v*s-u*d]
  const comienzo=L*.21
  const fin=L*.91
  const paños=Math.ceil((fin-comienzo)/1.6)
  const paso=(fin-comienzo)/paños
  for(let j=0;j<paños;j++){
    const s=comienzo+(j+.5)*paso
    if(accesosHDI.some(([a,e])=>s+paso*.5>a*L&&s-paso*.5<e*L))continue
    const [a,c]=p(s,1.73)
    const tono=[0xb58b79,0xb29381,0xb98c79][j%3]
    b.box('brick',tono,a,.52,c,paso,.81,.38,angulo)
    b.box('solid',0xb2a18d,a,.95,c,paso,.085,.48,angulo)
    const [e,f]=p(s,1.44)
    b.box('solid',j%2?0x65754a:0x778558,e,1.09,f,paso-.065,.27,.42,angulo)
  }
}

function oficinaSur(b, f, n, arista,T,mats) {
  const {largo, paño, relieve, cara, p} = f
  const alto = 72.56
  const frente=n&&(arista===2||arista===3||arista===6)
  const base=frente?6.16:.1
  const piedra = frente ? 0x9d7460 : 0x676762
  const ventanaAlta = largo >= 8
  const margenAlto = largo * .225
  if (ventanaAlta) {
    // El remate es un pórtico: desde la esquina se ve el cielo a través del hueco.
    paño('solid', piedra, 0, largo, base, frente?55.84:65.7, 0)
    if(frente)paño('solid',0x545857,0,largo,55.84,65.7,0)
    relieve('solid', piedra, 0, margenAlto, 65.7, 70.81, -.87, 0)
    relieve('solid', piedra, largo - margenAlto, largo, 65.7, 70.81, -.87, 0)
    relieve('solid', piedra, 0, largo, 70.81, alto, -.87, 0)
    relieve('solid', 0x5c5d58, margenAlto, largo - margenAlto, 65.7, 65.99, -.84, .015)
    if(arista===2&&n===2){
      paño('solid',0x464b49,0,largo,70.81,alto,.016)
      const medio=largo*.69,a=medio-6.2,e=medio+6.2
      marcaEnPlano72(b,T,mats,'Davivienda72',[p(a,70.94,.062),p(a,72.35,.062),
        p(e,72.35,.062),p(e,70.94,.062)],f.signo,'DAVIVIENDA','#464b49',false)
    }
    paño('solid', 0x262b2c, margenAlto, largo - margenAlto, 55.9, 58.75, .082)
    if (n === 2) for (let s = margenAlto+.14; s < largo-margenAlto-.1; s+=.22) {
      paño('solid', 0x464b4b, s, s+.045, 56.01, 58.65, .095)
    }
  }else paño('solid', piedra, 0, largo, base, alto, 0)
  const paso = (65.7 - 6.3) / 18
  for (let fila = 0; fila < 18; fila++) {
    const y = 5.7 + fila * paso
    if (ventanaAlta && y + 2.11 > 55.9 && y + .76 < 58.75) continue
    const margen = largo * .1
    paño(frente?'solid':n?'glass':'solid',frente?0x4e6b7e:0x7d969e,margen,largo-margen,y+.76,y+2.11,.54)
    if (n === 2) {
      const paneles = Math.max(2, Math.round(largo / 1.6))
      for (let j = 1; j < paneles; j++) {
        const x = largo * j / paneles
        if (x > margen && x < largo - margen) {
          paño('solid',0x565d5d,x,x+.05,y+.76,y+2.11,.555)
        }
      }
      paño('solid', 0x686866, 0, largo, y + .32, y + .355, .535)
    }
  }
  if(frente&&largo>8){
    const pilas=Math.max(2,Math.round(largo/6.2))
    const ancho=largo/pilas
    for(let i=0;i<=pilas;i++){
      const s=i*ancho,a=Math.max(0,s-ancho*.145),e=Math.min(largo,s+ancho*.145)
      relieve('brick',0xad846e,a,e,6.40,55.32,.021,.69)
    }
  }
  if(frente){
    const inicio=largo*.082, fin=largo*.918
    const fondo=-3.59
    relieve('solid',0xb8b8ae,0,largo,5.60,6.39,-1.88,.37)
    paño('solid',0x999b92,0,largo,5.52,5.61,.366)
    for(const [a,e] of [[0,inicio],[fin,largo]]){
      relieve('solid',0xa8a69b,a,e,.055,5.61,-.89,.26)
      if(n===2)for(let y=.57;y<5.56;y+=.61)
        paño('solid',0x888b84,a+.035,e-.035,y,y+.033,.272)
    }
    cara('solid',0xb79a71,[p(inicio,5.58,.36),p(fin,5.58,.36),
      p(fin,5.58,fondo),p(inicio,5.58,fondo)])
    paño('solid',0x394442,inicio,fin,.10,5.58,fondo)
    const etapas=Math.max(2,Math.round((fin-inicio)/5.28))
    const paso=(fin-inicio)/etapas
    for(let i=0;i<etapas;i++){
      const s=inicio+paso*i+.36,e=inicio+paso*(i+1)-.20
      paño('solid',i%3===2?0x4c6267:0x516866,s+.17,e,.29,5.12,fondo+.040)
      paño('solid',0x828b7f,s+.19,e,3.89,3.97,fondo+.087)
      paño('solid',0x878f86,(s+e)*.5-.046,(s+e)*.5+.046,.32,5.08,fondo+.081)
      if(i%2===0){
        b.rod('solid',0x888d83,p(s+.75,.19,-1.65),p(s+.75,5.59,-1.65),.089,.084,n===2?8:6)
        paño('solid',0x34403e,s+.80,e-.132,.39,2.88,fondo+.126)
        paño('solid',0x9ca293,s+.818,e-.144,2.84,2.93,fondo+.157)
      }
      const frente=.20,radio=.49
      b.rod('cement',0xcfcbba,p(s,.065,frente),p(s,5.59,frente),radio,.435,n===2?12:8)
      if(n===2)b.rod('solid',0x9c9989,p(s,.143,frente),p(s,.28,frente),radio+.023,radio,10)
      cara('solid',i%2?0xb49882:0xad927e,[p(s,.144,fondo),p(e,.144,fondo),
        p(e,.144,.22),p(s,.144,.22)])
    }
    return
  }
  const hueco = largo * .22
  relieve('cement', 0x565551, 0, hueco, .06, 5.1, .49, .69)
  relieve('cement', 0x565551, largo - hueco, largo, .06, 5.1, .49, .69)
  paño(n ? 'glass' : 'solid', 0x5e8076, hueco, largo - hueco, .16, 4.55, .565)
  const paños = Math.max(2, Math.round((largo - 2 * hueco) / 1.8))
  for (let j = 1; j < paños; j++) {
    const a = hueco + j * (largo - 2 * hueco) / paños
    paño('solid', 0x202928, a, a + .075, .16, 4.55, .579)
  }
}

function ladrilloSur(f, n) {
  const {largo, paño, relieve} = f
  const alto = 68.94
  const paso = (alto - 5.8) / 18
  const cuenta = Math.max(1, Math.round(largo / 2.8))
  const vano = largo / cuenta
  paño('brick', 0xdab18f, 0, largo, .09, alto, 0)
  relieve('cement', 0xb6a082, 0, largo, alto - 2.2, alto, .52, .68)
  for (let fila = 0; fila < 18; fila++) {
    const y = 4.5 + fila * paso
    for (let j = 0; j < cuenta; j++) {
      const s = vano * (j + .20)
      const e = vano * (j + .80)
      if (n) paño('solid', 0x8c8070, s, e, y, y + 1.62, .565)
      paño(n ? 'glass' : 'solid', (j + fila) % 4 ? 0x91a5a8 : 0x778e93, s + .10, e - .10, y + .11, y + 1.52, .578)
      if (n === 2) paño('cement', 0x978b7c, s - .05, e + .05, y - .05, y + .045, .63)
    }
  }
}

function marcar(b, sobreCalzada, x, z, dx, dz, ancho, color, altura = .217) {
  const r = ancho / (2 * Math.hypot(dx, dz))
  const u = -dz * r
  const v = dx * r
  const pasos = Math.ceil(Math.hypot(dx, dz) / .54)
  for (let i = 0; i < pasos; i++) {
    const a = x + dx*i/pasos
    const c = z + dz*i/pasos
    const e = x + dx*(i+1)/pasos
    const f = z + dz*(i+1)/pasos
    const vertices = [[a+u,altura,c+v],[e+u,altura,f+v],[e-u,altura,f-v],[a-u,altura,c-v]]
    if (vertices.every(([x,,z]) => sobreCalzada(x,z))) b.face('paint',vertices,color)
  }
}

function calzada(b, vias) {
  const candidatas = vias.filter(([, , nombre, puntos]) =>
    (nombre === 'Avenida Calle 72' || nombre === 'Avenida Carrera 7') &&
    puntos.some(([x,z]) => x > 829 && x < 897 && z > 2315 && z < 2360))
  const segmentos = candidatas.flatMap(([ancho,,,puntos]) => puntos.slice(1).map(([x,z],i) => {
    const [a,b] = puntos[i]
    const dx = x-a
    const dz = z-b
    return {a,b,dx,dz,cuadrado:dx*dx+dz*dz,borde:ancho/100-.48}
  }))
  const sobreCalzada = (x,z) => segmentos.some(({a,b,dx,dz,cuadrado,borde}) => {
    if (!cuadrado) return false
    const t = Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/cuadrado))
    return (x-a-t*dx)**2+(z-b-t*dz)**2 < borde*borde
  })
  const cebra = (x, z) => {
    for (let k = -4; k <= 4; k++) {
      marcar(b, sobreCalzada, x - .14 * k, z + .82 * k, 3.55, .53, .43, 0xe0ded3)
    }
  }
  cebra(844.1, 2320.4)
  cebra(845.2, 2338.1)
  cebra(886.8, 2329.0)
  cebra(890.3, 2344.9)
  const caja = [[853.3,2318.0], [879.4,2322.9], [882.4,2343.8], [857.2,2339.2]]
  for (const [j, k] of [[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]]) {
    const [x, z] = caja[j]
    const [X, Z] = caja[k]
    marcar(b, sobreCalzada, x, z, X - x, Z - z, .29, 0xd9ab42)
  }
  marcar(b, sobreCalzada, 871.2, 2320.1, 3.3, 23.2, 1.8, 0x818e5e, .214)
  for (let i = 0; i < 11; i++) {
    const x = 871.2 + i * .30
    const z = 2320.1 + i * 2.08
    for (const lado of [-1, 1]) marcar(b, sobreCalzada, x + lado * 1.04, z - lado * .14, .111, .78, .17, 0xe2dfd5, .220)
  }
}

function nave(b, a, c, fondo, altura, n, principal=false) {
  const dx = c[0]-a[0]
  const dz = c[1]-a[1]
  const largo = Math.hypot(dx,dz)
  const u = dx/largo
  const v = dz/largo
  const centro = altura((a[0]+c[0])*.5,(a[1]+c[1])*.5)
  const p = (s,y,t=0) => {
    const x = a[0]+s*u-t*v
    const z = a[1]+s*v+t*u
    return [x,y + centro-altura(x,z),z]
  }
  const curva = f => 3.12 + 4.7*Math.sqrt(Math.max(0,1-(2*f-1)**2))
  const segmentos = n === 2 ? 26 : 14
  for (let j = 0; j < segmentos; j++) {
    const f = j/segmentos
    const g = (j+1)/segmentos
    const x = f*largo
    const X = g*largo
    const y = curva(f)
    const Y = curva(g)
    const base=principal?2.39:1.2
    const tonos=[0x384a48,0x445653,0x4a5b57,0x455653,0x52615e]
    b.face('solid',[p(x,base,.239),p(x,y-.20,.239),p(X,Y-.20,.239),p(X,base,.239)],tonos[(Math.floor(j*.77)+2)%5])
    const labio=principal?.49:.24,proyectado=principal?-.325:-.081
    b.face('solid',[p(x,y-labio,proyectado),p(x,y+.031,proyectado),
      p(X,Y+.031,proyectado),p(X,Y-labio,proyectado)],0xd0c9b5)
    if(principal){
      b.face('solid',[p(x,y-labio,proyectado),p(X,Y-labio,proyectado),
        p(X,Y-.21,.239),p(x,y-.21,.239)],0xa5a393)
      b.face('cement',[p(x,y+.031,proyectado),p(x,y,.012),p(X,Y,.012),
        p(X,Y+.031,proyectado)],0xbdb9a8)
    }
    const tono = j%3 ? 0xb7b6a9 : 0xbdbcae
    b.face('solid',[p(x,y,-.055),p(x,y,fondo),p(X,Y,fondo),p(X,Y,-.055)],tono)
  }
  const bajo=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
    [a/1.8,y/1.8,a/1.8,h/1.8,e/1.8,h/1.8,e/1.8,y/1.8])
  if(principal){
    const centro=largo*.5, vano=1.04
    bajo('solid',0x343f3d,centro-vano,centro+vano,.21,2.32,-.142)
    bajo('brick',0xcfa286,0,centro-vano,.18,2.43,-.081)
    bajo('brick',0xcfa286,centro+vano,largo,.18,2.43,-.081)
    bajo('solid',0xc3b9a4,.28,largo-.28,2.20,2.42,-.249)
    b.face('cement',[p(.28,2.43,-.249),p(.28,2.43,-.06),
      p(largo-.28,2.43,-.06),p(largo-.28,2.43,-.249)],0xbcb19b)
    bajo('solid',0xd7cdb7,centro-1.32,centro+1.32,2.27,2.58,-.497)
    bajo('solid',0x798378,centro-.041,centro+.041,.24,2.26,-.151)
    b.face('cement',[p(centro-1.32,2.58,-.497),p(centro-1.32,2.58,-.075),
      p(centro+1.32,2.58,-.075),p(centro+1.32,2.58,-.497)],0xc8c1ad)
    b.face('solid',[p(centro-1.32,2.27,-.497),p(centro+1.32,2.27,-.497),
      p(centro+1.32,2.27,-.075),p(centro-1.32,2.27,-.075)],0x8a8477)
    if(n){
      const paso=n===2?.38:.62
      for(let j=.38;j<largo-.26;j+=paso){
        if(Math.abs(j-centro)<1.16)continue
        for(const y of [.71,1.11,1.51,1.91])
          bajo('solid',0x644a40,j-.105,j+.115,y,y+.135,-.092)
      }
      const cima=curva(.5)
      b.rod('cement',0xcac4b4,p(centro,cima-.06,-.08),p(centro,cima+.94,-.08),.031,.028,7)
      b.rod('cement',0xcac4b4,p(centro-.33,cima+.64,-.08),p(centro+.33,cima+.64,-.08),.028,.028,7)
    }
  }else bajo('brick',0xd5a991,0,largo,.18,1.28,-.075)
  const hojas = Math.round(largo / 1.19)
  for (let j = 1; j < hojas; j++) {
    const f = j/hojas
    const x = f*largo
    const y = curva(f)-.17
    const cota=principal?2.42:1.23
    bajo('solid',0xc4c6ba,x-.058,x+.058,cota,y,-.082)
    if(principal&&n===2){
      for(const h of [2.93,4.02,4.91,5.83]){
        if(h+.045>Math.min(y,curva((j+.9)/hojas)-.21))continue
        bajo('solid',0x93998f,x+.059,x+largo/hojas-.059,h,h+.058,-.061)
      }
    }
  }
}

function edificioTemplo(b, anillo, T, altura) {
  const base = Math.min(...anillo.map(([x,z]) => altura(x,z)))
  const p = (x,z,h) => [x,h ? h+base-altura(x,z) : 0,z]
  const cubierta = anillo.map(([x,z])=>p(x,z,3.4))
  for (let i=0;i<anillo.length;i++) {
    const j=(i+1)%anillo.length
    const [x,z]=anillo[i]
    const [X,Z]=anillo[j]
    const l=Math.hypot(X-x,Z-z)
    b.face('brick',[p(x,z,0),cubierta[i],cubierta[j],p(X,Z,0)],0xc9a586,
      [0,0,0,1.8,l/2,1.8,l/2,0])
  }
  const contorno = anillo.map(([x,z])=>new T.Vector2(x,z))
  for (const indices of T.ShapeUtils.triangulateShape(contorno,[])) {
    const [a,c,e]=indices.map(i=>cubierta[i])
    const y=(c[2]-a[2])*(e[0]-a[0])-(c[0]-a[0])*(e[2]-a[2])
    b.face('cement',y>0?[a,c,e]:[a,e,c],0x899087)
  }
}

function araucaria(b,n) {
  const x=831.5
  const z=2325.7
  b.rod('trunk',0xb4a284,[x,.12,z],[x+.045,13.75,z],.19,.028,n?8:5)
  const capas=n===2?12:8
  for (let k=0;k<capas;k++) {
    const t=k/(capas-1)
    const y=4.6+8.62*t
    const radio=2.95*(1-t)**.92+.24
    const ramas=n===2?7:5
    for (let j=0;j<ramas;j++) {
      const a=j*2*Math.PI/ramas+.59*k
      const u=Math.cos(a)
      const v=Math.sin(a)
      const punta=[x+u*radio,y+.15,z+v*radio]
      if(n) b.rod('trunk',0xa09478,[x,y-.18,z],punta,.046,.012,4)
      const mitad=radio*.35
      const ancho=.21+radio*.062
      const exteriores=[
        [x+u*mitad-v*ancho,y+.08,z+v*mitad+u*ancho],
        [x+u*mitad+v*ancho,y+.08,z+v*mitad-u*ancho],
        [x+u*radio+v*.11,y+.49,z+v*radio-u*.11],
        [x+u*radio-v*.11,y+.52,z+v*radio+u*.11]
      ]
      b.face('oak',exteriores,j%2?0x748d67:0x8a9e76)
      if(n===2) b.face('oak',[
        [x+u*mitad,y-.15,z+v*mitad],
        [x+u*radio,y+.03,z+v*radio],
        [x+u*radio,y+.62,z+v*radio],
        [x+u*mitad,y+.45,z+v*mitad]
      ],0x819570)
    }
  }
}

function celosiaDeLasNaves(b,altura,n) {
  const x=768.38,z=2346.54, cota=altura(x,z), a=-.34
  const u=Math.cos(a),v=Math.sin(a)
  const punto=(s,h,d)=>{
    const X=x+u*s+v*d,Z=z+v*s-u*d
    return [X,h+cota-altura(X,Z),Z]
  }
  const tramo=(m,c,y,h,d)=>b.face(m,[punto(-1.16,y,d),punto(-1.16,h,d),
    punto(1.16,h,d),punto(1.16,y,d)],c)
  tramo('brick',0xc29e85,.17,2.79,.04)
  tramo('solid',0x524840,2.79,5.22,-.039)
  tramo('solid',0xc9c3b5,5.22,5.45,.093)
  const paso=.278,m=n===2?8:6
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){
    const xx=(i-3.5)*paso, yy=2.95+j*paso
    const P=(a,r,d)=>punto(xx+r*Math.cos(a),yy+r*Math.sin(a),d)
    for(let k=0;k<m;k++){
      const a=k*2*Math.PI/m,e=(k+1)*2*Math.PI/m
      const r=t=>paso*.501/Math.max(Math.abs(Math.cos(t)),Math.abs(Math.sin(t)))
      b.face('solid',[P(e,.083,.086),P(e,r(e),.086),P(a,r(a),.086),P(a,.083,.086)],0xd4cdbb)
      if(n===2)b.face('solid',[P(a,.083,-.018),P(e,.083,-.018),
        P(e,.083,.086),P(a,.083,.086)],0xa7a193)
    }
  }
  const [X,,Z]=punto(.33,0,-.43)
  b.rod('cement',0xb8ad9a,[X,5.19+cota-altura(X,Z),Z],
    [X,6.18+cota-altura(X,Z),Z],.40,.40,n===2?12:7)
}

function casetaMediana72(b,anillo,altura,n,T,mats){
  const alturas=anillo.map(p=>altura(...p)),base=(Math.min(...alturas)+Math.max(...alturas))*.5
  const alto=3.09, alero=3.48
  if(n&&!mats.vidrioCai72)mats.vidrioCai72=new T.MeshPhongMaterial({
    vertexColors:true,transparent:true,opacity:.53,depthWrite:false,
    envMap:mats.env??null,combine:T.MixOperation,reflectivity:.11,specular:0x313936,shininess:25
  })
  const punto=([x,z],y)=>[x,y+base-altura(x,z),z]
  const A=anillo[0],E=anillo[2],centro=[(A[0]+E[0])*.5,(A[1]+E[1])*.5]
  const cubierta=anillo.map(([x,z])=>[centro[0]+1.115*(x-centro[0]),centro[1]+1.155*(z-centro[1])])
  b.face('cement',cubierta.slice().reverse().map(p=>punto(p,alero)),0xb8b7ad)
  b.face('cement',cubierta.map(p=>punto(p,alto)),0x9b9c93)
  for(let i=0;i<anillo.length;i++){
    const f=alzado(b,altura,anillo,i,1,base)
    const g=alzado(b,altura,cubierta,i,1,base)
    const {largo,paño,relieve,p}=f
    paño('cement',0x858982,0,largo,-.19,.64,0)
    paño('solid',0xb8b9ab,.04,largo-.04,2.61,3.08,.025)
    g.paño('cement',0xadada5,0,g.largo,alto-1e-3,alero,0)
    const modulos=Math.ceil(largo/1.34),w=largo/modulos
    const frente=i===0||i===1
    for(let j=0;j<modulos;j++){
      const a=j*w,e=a+w
      paño(n&&frente?'vidrioCai72':'solid',frente?0x64827b:0x999990,a+.034,e-.033,.64,2.61,-.06)
      relieve('solid',0x5c6965,a,a+.071,.59,2.67,-.073,.037)
      if(n&&j%2===0)paño('solid',0x939d94,a+.14,e-.16,1.11,1.25,-.109)
    }
    for(const s of [.12,largo-.13])
      b.rod('cement',0xb4b3aa,p(s,.13,.18),p(s,3.10,.18),.109,.106,n===2?10:6)
    if(n&&frente){
      const letrero=.145, x=largo*.50-6*letrero
      rotulo(f,'CAI',x,2.68,letrero,.035,0x373e3b)
    }
  }
}

function bancosMediana72(b,n){
  const bancos=[[784.06,2327.56,.15],[780.78,2327.14,.15]]
  for(const [x,z,a] of bancos){
    b.box('cement',0xbeae95,x,.54,z,1.90,.15,.56,a)
    b.box('solid',0x474d49,x+.02,.88,z+.28,1.88,.42,.085,a)
    for(const d of [-.68,.68]){
      b.box('cement',0xb2a692,x+d,.26,z,.20,.48,.41,a)
      if(n===2)b.rod('solid',0x6a6f67,[x+d,.53,z+.21],[x+d,.97,z+.29],.026,.026,7)
    }
  }
  const planos=[[795.90,2325.25,2.61],[794.19,2326.05,2.49]]
  for(const [x,z,angulo] of planos){
    const p=(a,y,d=0)=>[x+Math.cos(angulo)*a-Math.sin(angulo)*d,y,z+Math.sin(angulo)*a+Math.cos(angulo)*d]
    const cara=(m,c,a,e,y,h,d)=>b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c)
    cara('solid',0x2c5b82,-.79,.79,.44,1.36,0)
    cara('solid',0x2c5b82,.79,-.79,.44,1.36,.012)
    for(const a of [-.84,.84])
      b.rod('solid',0x445f78,p(a,.048,.02),p(a,1.46,.02),.028,.027,7)
    for(const y of [.43,1.37])b.rod('solid',0x526d86,p(-.84,y,.02),p(.84,y,.02),.028,.027,7)
    if(n===2){
      for(let j=0;j<16;j++){
        const s=-.75+j*.094
        cara('solid',j%2?0xc7d1ce:0x4e748f,s,s+.068,.47,.54,-.011)
        cara('solid',j%2?0xc7d1ce:0x4e748f,s+.068,s,.47,.54,.024)
      }
      for(const d of [-.015,.029]){
        const r=(a,e,y,h)=>d<0?cara('solid',0xd5d9d2,a,e,y,h,d):cara('solid',0xd5d9d2,-a,-e,y,h,d)
        const paso=.038
        for(const [k,letra] of [...'POLICIA'].entries())for(const [fila,linea] of letras[letra].entries()){
          for(let j=0;j<linea.length;j++)if(linea[j]==='1'){
            const a=-.53+(4*k+j)*paso,y=.82+(4-fila)*paso
            r(a,a+paso*.89,y,y+paso*.90)
          }
        }
      }
    }
  }
}

function placitaMediana72(b,n){
  const x=732.7,z=2314.6,u=.9904,v=.1380
  const P=(s,d,y)=>[x+u*s-v*d,y,z+v*s+u*d]
  const plato=(m,c,a,e,p,q,y)=>b.face(m,[P(a,q,y),P(e,q,y),P(e,p,y),P(a,p,y)],c,
    [a*.52,q*.51,e*.52,q*.51,e*.52,p*.51,a*.52,p*.51])
  const ancho=2.55
  // Cuatro rectángulos unidos dejan el alcorque cuadrado abierto.
  const m=.62
  for(const [a,e,p,q] of [[-ancho,-m,-4.29,4.34],[m,ancho,-4.29,4.34],[-m,m,-4.29,-m],[-m,m,m,4.34]])
    plato('paving',0xb7b1a5,a,e,p,q,.343)
  const punto=(a,r,y)=>P(Math.cos(a)*r,Math.sin(a)*r,y)
  for(let j=0;j<46;j++){
    const a=j*Math.PI/23,e=(j+1)*Math.PI/23
    const r=1.69,E=2.17
    const tintes=[0x92705c,0x997762,0x936b55,0xa17d6a]
    b.face('pavers',[punto(a+.007,r,.365),punto(e-.007,r,.365),punto(e-.007,E,.365),punto(a+.007,E,.365)],
      tintes[j%4],[j*.127,0,(j+1)*.127,0,(j+1)*.127,.44,j*.127,.44])
  }
  for(const lado of [-1,1]){
    const p=lado<0?-4.26:2.67,q=lado<0?-2.67:4.31
    for(const [a,e] of [[-2.41,-.17],[.17,2.41]]){
      plato('pavers',0x9b775e,a,e,p,q,.361)
      plato('cement',0xb8b1a4,(a+e)*.5-.22,(a+e)*.5+.22,(p+q)*.5-.19,(p+q)*.5+.19,.374)
    }
    plato('pavers',0xa07a60,-.12,.12,p,q,.363)
    // Remate curvo al encuentro del cantero elevado con el descansillo.
    for(let j=0;j<7;j++){
      const q=-1.62+j*.235,Q=q+.235
      const A=lado*(2.84+(j/7)**2*.91),E=lado*(2.84+((j+1)/7)**2*.91)
      const v=[P(A,q,.15),P(A,q,.429),P(E,Q,.429),P(E,Q,.15)]
      b.face('cement',lado<0?v:v.reverse(),0x76786a)
      const tapa=[P(A,q,.429),P(E,Q,.429),P(E+lado*.21,Q,.429),P(A+lado*.21,q,.429)]
      b.face('cement',lado<0?tapa.reverse():tapa,0x999a85)
    }
    for(let j=0;j<5;j++){
      const a=lado*(2.92+j*.46),e=a+lado*.47,p=-.87-.13*j,q=1.06+.26*j
      plato('grass',j%2?0x6c8057:0x778650,Math.min(a,e),Math.max(a,e),p,q,.383)
      if(n===2)for(let k=0;k<6;k++){
        const x=(a+e)*.5,w=p+k*(q-p)/6+.16,h=.49+.21*((j+k)%5)/4
        for(let j=0;j<5;j++){
          const d=2.41*j,g=x+.21*Math.cos(d),z=w+.19*Math.sin(d)
          const v=[P(x-.032,w,.372),P(g,z,h+.08*(j%2)),P(x+.025,w+.014,.372)]
          b.face('solid',v,j%2?0x5b7547:0x6f834e)
          b.face('solid',[v[0],v[2],v[1]],0x627346)
        }
      }
    }
    const [x,,z]=P(lado*2.49,-.26,.32)
    const giro=lado>0?Math.atan2(-u,-v):Math.atan2(u,v)
    const eje=(a,d,y)=>[x+a*Math.cos(giro)-d*Math.sin(giro),y,z+a*Math.sin(giro)+d*Math.cos(giro)]
    b.box('cement',0xa8a69c,x,.64,z,1.68,.136,.49,-giro)
    const [X,,Z]=eje(0,lado*.228,0)
    b.box('cement',0x9b9b90,X,.88,Z,1.66,.364,.116,-giro)
    for(const a of [-.56,.56]){
      const [X,,Z]=eje(a,0,0)
      b.box('cement',0x8e9086,X,.427,Z,.21,.43,.36,-giro)
    }
  }
  if(n===2)for(const lado of [-1,1]){
    for(let j=0;j<7;j++){
      const a=lado*(3.17+j*.43),d=1.71+.39*Math.sin(j*.87)
      const [x,,z]=P(a,d,.27)
      b.rod('solid',j%3?0x697958:0x778356,[x,.18,z],[x,.43,z],.202,.246,8)
    }
  }
}

function senderoMediana72(b,n){
  // Sigue el mismo sardinel de la red y llega al sendero que se acerca a la caseta.
  const x=748.6,z=2317+(x-789.7)*18.8/135.2
  const rumbo=Math.atan2(18.8,135.2),u=Math.cos(rumbo),v=Math.sin(rumbo)
  const p=(s,w,y)=>[x+s*u-w*v,y,z+s*v+w*u]
  const plato=(m,c,a,e,w,W,y)=>b.face(m,[p(a,W,y),p(e,W,y),p(e,w,y),p(a,w,y)],c,
    [a*.68,W*.69,e*.68,W*.69,e*.68,w*.69,a*.68,w*.69])
  for(let j=0;j<13;j++){
    const a=j*2.50,e=a+2.50
    plato('solid',n===2?0x91776b:0xb18b7a,a,e,.248,2.54,.311)
    const tonos=[0xb28b77,0xb8937f,0xb78d79,0xa98172,0xbb9683,0xad8977]
    if(n===2)for(let fila=0;fila<12;fila++){
      const w=.352+.17*fila,W=w+.154
      for(let i=0;i<9;i++){
        const s=Math.max(a+.139,a+.139+.254*i-.13*(fila%2)),t=Math.min(e,a+.378+.254*i-.13*(fila%2))
        if(t-s>.021)plato('solid',tonos[(j+3*fila+5*i+(j%2?fila:0))%6],s,t,w,W,.319)
      }
    }
    plato('solid',0xc7c0ad,a,a+.133,.268,2.48,.329)
    plato('solid',0xd0c6b4,a+.98,a+1.43,1.018,1.42,.335)
    plato('solid',0xc8c0af,a,e,.257,.337,.329)
    plato('cement',0x8e8d77,a,e,2.43,2.66,.475)
    b.face('cement',[p(a,2.43,.28),p(a,2.43,.475),p(e,2.43,.475),p(e,2.43,.28)],0x727660)
    if(n===2){
      const verdor=[0x637849,0x718053,0x556e44]
      for(let k=0;k<4;k++){
        const t=a+.51*k+.23,w=3.03+((j+k)%3)*.79
        if((j*3+k)%5===0){
          plato('solid',0x7f7159,t-.18,t+.42,w-.11,w+.24,.163)
          continue
        }
        for(let f=0;f<7;f++){
          const l=t+.11*(f-3),Y=.43+.16*((f+j)%4),g=(f%3-1)*.16
          const cara=[p(l-.043,w,.158),p(l+g,w+.21,Y),p(l+.046,w+.02,.158)]
          b.face('solid',cara,verdor[(j+k)%3])
          b.face('solid',[cara[0],cara[2],cara[1]],verdor[(j+k+1)%3])
        }
      }
    }
  }
}

function pavimentoCai72(b,n){
  const z=x=>2317+(x-789.7)*(3.7/26.3)
  const pieza=(a,e,s,t,y,c,m)=>b.face(m,[[a,y,z(a)+s],[a,y,z(a)+t],
    [e,y,z(e)+t],[e,y,z(e)+s]],c,[a/1.9,s/1.9,a/1.9,t/1.9,e/1.9,t/1.9,e/1.9,s/1.9])
  // Paños al este de la caseta, dentro del borde del separador.
  const inicio=795.15,fin=809.60
  pieza(inicio,fin,.24,2.18,.309,0xc7bfb1,'paving')
  for(let s=inicio+.16;s<fin-.45;s+=1.26){
    pieza(s,s+.46,.34,1.04,.314,0xbaafa0,'paving')
    if(n===2){
      for(let j=0;j<4;j++){
        const a=s+.048+.094*j,t=.36+.14*j
        pieza(a,a+.132,t,t+.145,.322,j%2?0xa86d55:0xbb8067,'pavers')
      }
      pieza(s-.056,s+.039,1.08,2.09,.320,0xb18068,'pavers')
    }
  }
  pieza(inicio,fin,1.04,1.19,.322,0xb5775b,'pavers')
}

function institucional72(b,predio,n,altura,T){
  const ladrillo=0xaf806a
  const anillo=predio[3],altos=anillo.map(p=>altura(...p))
  const base=(Math.min(...altos)+Math.max(...altos))*.5,alto=9.85
  for(let i=0;i<anillo.length;i++){
    const f=alzado(b,altura,anillo,i,1,base),l=f.largo
    const {p,cara,paño,relieve}=f
    if(l<.10)continue
    const frente=i===1||i===2||i===5||i===12
    const ejePuerta=i===1&&l>5?l-(l/Math.max(2,Math.round(l/3.22)))*.5:null
    if(ejePuerta===null){
      paño('brick',ladrillo,0,l,-.24,alto,0)
      paño('solid',0xbaad95,0,l,-.34,.83,.095)
    }else{
      for(const [a,e] of [[0,ejePuerta-.96],[ejePuerta+.96,l]]){
        paño('brick',ladrillo,a,e,-.24,4.03,0)
        paño('solid',0xbaad95,a,e,-.34,.83,.095)
      }
      paño('brick',ladrillo,0,l,4.03,alto,0)
      paño('solid',0x594840,ejePuerta-.97,ejePuerta+.97,.27,4.03,-.94)
    }
    if(!frente)continue
    for(const [a,e] of ejePuerta===null?[[0,l]]:[[0,ejePuerta-.96],[ejePuerta+.96,l]])
      relieve('solid',0xcabea6,a,e,.79,.98,.025,.205)
    if(n===2){
      for(let j=0;j<3;j++)for(let s=.12+j*.34;s<l-.12;s+=1.05){
        const y=.055+j*.226
        if(ejePuerta===null||Math.abs(s-ejePuerta)>1.02)paño('solid',0xaaa08b,s,s+.024,y,y+.222,.112)
      }
    }
    relieve('brick',ladrillo,0,l,alto-.28,alto-.07,.025,.13)
    const M=Math.max(2,Math.round(l/3.22)), w=l/M
    for(let j=0;j<M;j++){
      const s=(j+.5)*w
      if(ejePuerta!==null&&j===M-1){
        const radio=.84,salida=.47
        paño('solid',0x4d3a33,s-radio,s+radio,.23,2.98,-.888)
        for(const [a,e] of [[s-radio-.176,s-radio],[s+radio,s+radio+.176]])
          relieve('solid',0xad846e,a,e,.30,2.97,-.885,salida)
        cara('solid',0xb1a290,[p(s-radio,.295,-.886),p(s+radio,.295,-.886),p(s+radio,.295,.452),p(s-radio,.295,.452)])
        if(n===2)paño('solid',0x7b6558,s-.031,s+.031,.31,2.86,-.872)
        relieve('solid',0xbfb097,s-.63,s+.63,2.30,2.46,-.833,-.654)
        relieve('solid',0xa79275,s-.168,s+.168,2.46,2.67,-.831,-.714)
        for(const x of [s-.56,s+.50])
          relieve('solid',0xaf9e83,x,x+.066,.36,2.31,-.833,-.74)
        if(n===2)for(const d of [-.41,-.26,-.11,.12,.27,.42])
          paño('solid',0x5f4f41,s+d-.013,s+d+.013,.42,2.277,-.806)
        const q=(a,r,d)=>p(s+r*Math.cos(a),2.88+r*Math.sin(a),d)
        for(let k=0;k<(n===2?12:8);k++){
          const m=n===2?12:8,a=Math.PI*(m-k)/m,b=Math.PI*(m-k-1)/m
          cara('solid',0x4d3a33,[q(a,radio,-.888),q(b,radio,-.888),p(s,2.88,-.888)])
          cara('solid',0x8b6e5e,[q(a,radio,salida),q(b,radio,salida),q(b,radio,-.888),q(a,radio,-.888)])
          cara('solid',0xc09881,[q(a,radio+.21,salida),q(b,radio+.21,salida),q(b,radio,salida),q(a,radio,salida)])
          const fa=q(a,radio+.08,.012),fb=q(b,radio+.08,.012)
          cara('solid',0xaf806a,[fa,p(s+Math.cos(a)*(radio+.08),4.04,.012),
            p(s+Math.cos(b)*(radio+.08),4.04,.012),fb])
        }
        const faldon=(a,b,y,h)=>cara('cement',0xc0ac92,[p(a,y,.73),p(a,y,.09),p(b,h,.09),p(b,h,.73)])
        faldon(s-1.15,s,3.94,4.49)
        faldon(s,s+1.15,4.49,3.94)
        cara('solid',0xbdb39b,[p(s-1.16,3.92,.733),p(s,4.49,.733),p(s+1.16,3.92,.733)])
        continue
      }
      paño('solid',0x51514a,s-.58,s+.62,1.16,2.47,.034)
      paño('solid',0xa49281,s-.65,s+.69,1.10,1.18,.072)
      paño('solid',0x7d7060,s-.023,s+.024,1.19,2.44,.054)
      if(j>0&&l>8&&(i===1||i===2))
        relieve('solid',0xb98d72,s-w*.5-.098,s-w*.5+.098,.96,8.74,.014,.158)
      for(const x of [s-.48,s+.48]){
        const radio=.32, arranque=6.67,y=4.80
        paño('brick',ladrillo,x-radio-.124,x+radio+.124,y-.07,arranque,.081)
        paño('solid',0x514b45,x-radio,x+radio,y,arranque,.099)
        const q=(a,r,d)=>p(x+r*Math.cos(a),arranque+r*Math.sin(a),d)
        const pasos=n===2?10:6
        for(let k=0;k<pasos;k++){
          const a=Math.PI*(pasos-k)/pasos,b=Math.PI*(pasos-k-1)/pasos
          cara('solid',0x514b45,[q(a,radio,.099),q(b,radio,.099),p(x,arranque,.099)])
          cara('brick',ladrillo,[q(a,radio+.13,.126),q(b,radio+.13,.126),q(b,radio,.126),q(a,radio,.126)])
        }
        if(n===2)paño('solid',0x766b5e,x-.025,x+.025,y,arranque,.118)
      }
      if(n===2)b.rod('solid',0x5e5047,p(s,7.32,.014),p(s,7.32,.046),.108,.112,10)
    }
  }
  const puntos=anillo.map(p=>new T.Vector2(...p))
  for(const tri of T.ShapeUtils.triangulateShape(puntos,[])){
    const p=tri.map(i=>[anillo[i][0],alto+base-altura(...anillo[i]),anillo[i][1]]),[a,e,c]=p
    if((e[0]-a[0])*(c[2]-a[2])>(e[2]-a[2])*(c[0]-a[0]))p.reverse()
    b.face('cement',p,0x888177)
  }
}

function ladoSur(b,d,altura,n,T,mats) {
  if(d[caiMediana])casetaMediana72(b,d[caiMediana],altura,n,T,mats)
  if(n){
    bancosMediana72(b,n)
    pavimentoCai72(b,n)
    senderoMediana72(b,n)
    placitaMediana72(b,n)
  }
  if(d[conjuntoDeLadrillo])institucional72(b,d[conjuntoDeLadrillo],n,altura,T)
  if (!d[templo]) return
  edificioTemplo(b,d[templo],T,altura)
  araucaria(b,n)
  // Los dos hastiales visibles siguen la fachada escalonada del predio.
  nave(b,[755.8,2358.1],[765.3,2353.8],4.7,altura,n)
  nave(b,[767.8,2344.92],[784.4,2346.61],5.28,altura,n,true)
  if(n)celosiaDeLasNaves(b,altura,n)
  if (!n) return
  // La caja sustituye el volumen claro que ocupaba la misma posición en la mediana.
  const x = 838.6, z = 2327.4
  b.box('cement',0xa8a9a1,x,.27,z,1.42,.24,1.07,.145)
  b.box('solid',0x687674,x,.98,z,1.20,1.30,.92,.145)
  b.box('solid',0x566561,x,1.66,z,1.27,.075,.98,.145)
  const cos = Math.cos(.145)
  const sin = Math.sin(.145)
  const punto = (s, y, profundidad) => [
    x + cos * s - sin * profundidad, y, z + sin * s + cos * profundidad
  ]
  const pegatina = (s,y,w,h,c) => {
    const p = (u,v) => punto(u,v,-.467)
    b.face('solid',[p(s+w,y),p(s,y),p(s,y+h),p(s+w,y+h)],c)
  }
  for (const [s,y,w,h,c] of [
    [-.49,.46,.27,.26,0xb6a17e],[-.15,.51,.30,.17,0xd8d2b7],[.21,.53,.26,.32,0xcbc5ac],
    [-.48,.84,.34,.36,0xe1d8bb],[-.08,.79,.23,.36,0x6c8290],[.24,.92,.24,.32,0xafa275],
    [-.39,1.25,.21,.21,0xc0b08d],[-.09,1.30,.34,.22,0xddd4bb],[.31,1.34,.17,.19,0xb28c70],
    [-.42,.91,.23,.034,0x79786e],[-.35,1.02,.13,.033,0x828075],[.275,1.04,.15,.045,0xd6cdb2],
  ]) pegatina(s,y,w,h,c)

  // El mástil con base de hormigón se mantiene fuera de las dos calzadas.
  const X = 848.1
  const Z = 2329.9
  b.box('cement',0xa7a398,X,.26,Z,.89,.24,.83,.15)
  b.rod('cement',0xb6b2a3,[X,.37,Z],[X+.06,8.75,Z-.06],.146,.087,8)
  b.rod('steel',0x6c6d63,[X+.05,7.77,Z-.06],[X+.69,8.84,Z+.14],.032,.028,6)
  b.box('solid',0x5e605c,X+.77,8.86,Z+.16,.36,.13,.24,.18)
  b.box('solid',0xc6c3a6,X+.77,8.789,Z+.16,.28,.028,.15,.18)
}

function vadoAzul(b) {
  const {x, z, a} = vado
  const u = Math.cos(a)
  const v = Math.sin(a)
  const P = (s,t,relieve = 0) => [
    x + s * u - t * v, .207 + (t - .22) * .068 + relieve,
    z + s * v + t * u
  ]
  b.face('paint',[P(-.77,1.35),P(.77,1.35),P(.77,.22),P(-.77,.22)],0x4b7179)
  for (const t of [.71,1.03]) {
    for (const s of [-.50,-.25,0,.25,.50]) {
      const centro = P(s,t,.006)
      const punto = a => P(s+.068*Math.cos(a),t+.068*Math.sin(a),.006)
      for (let k=0;k<8;k++) b.face('paint',[centro,punto((k+1)*Math.PI/4),punto(k*Math.PI/4)],0xc2a660)
    }
  }
}

function edificioRojoNorte(b,anillo,n,altura,T){
  const alto=46.32
  const alturas=anillo.map(([x,z])=>altura(x,z))
  const base=(Math.min(...alturas)+Math.max(...alturas))/2
  const paso=(alto-6.76)/12
  const barro=[0x95644f,0x996754,0x97604e]
  for(let i=0;i<anillo.length;i++){
    const f=alzado(b,altura,anillo,i,1,base)
    const {largo,paño,relieve,p,cara}=f
    const junta=(a,e,y,h)=>{
      if(n!==2||i!==7&&i!==9||e-a<.13)return
      const pasoJunta=y<16?.146:.236
      for(let z=y+.081,k=0;z<h-.022;z+=pasoJunta,k++){
        paño('solid',0x805343,a,e,z,z+.014,.012)
        if(z<=15&&k%2===0)for(let x=a+.32+(k%2)*.22;x<e-.017;x+=.82){
          paño('solid',0x805343,x,x+.012,Math.max(y+.012,z-.118),z,.013)
          if(z<10&&(k+Math.round(x*7))%4===0)
            paño('solid',0xa36d57,x-.263,x-.014,Math.max(y,z-.121),z-.020,.014)
        }
      }
    }
    if(largo<1.5){
      paño('solid',barro[i%3],0,largo,-.31,alto,0)
      continue
    }
    const galeria=i===7||i===5||i===6
    if(galeria){
      const modulos=Math.max(1,Math.round(largo/3.62))
      const w=largo/modulos
      if(i===7){
        const s=.32,e=largo-.31
        for(let j=0;j<6;j++){
          const ts=2.31-j*.299,tf=ts-.301,y=.405+j*.116, tono=j%3===1?0xb5917d:0xc19d83
          cara('solid',tono,[p(s,y,tf),p(e,y,tf),p(e,y,ts),p(s,y,ts)])
          cara('solid',0x8c6e5c,[p(s,y-.114,ts),p(s,y,ts),p(e,y,ts),p(e,y-.114,ts)])
          cara('solid',0xd2cab8,[p(s,y-.038,ts+.034),p(s,y+.011,ts+.034),p(e,y+.011,ts+.034),p(e,y-.038,ts+.034)])
          cara('solid',0xc7bda7,[p(s,y+.011,ts-.071),p(e,y+.011,ts-.071),p(e,y+.011,ts+.034),p(s,y+.011,ts+.034)])
          if(n===2)for(let x=s+(.21+j%2*.18);x<e-.018;x+=.401)
            cara('solid',0xa18371,[p(x,y+.005,tf),p(x+.014,y+.005,tf),p(x+.014,y+.005,ts-.073),p(x,y+.005,ts-.073)])
        }
        cara('pavers',0xb99682,[p(s,.985,-.40),p(e,.985,-.40),p(e,.985,.815),p(s,.985,.815)],
          [s*.55,0,e*.55,0,e*.55,.55,s*.55,.55])
        const losa=(a,e,inicio,fin,y,c)=>cara('pavers',c,
          [p(a,y,inicio),p(e,y,inicio),p(e,y,fin),p(a,y,fin)],
          [a/1.36,inicio/1.36,e/1.36,inicio/1.36,e/1.36,fin/1.36,a/1.36,fin/1.36])
        losa(s,e,2.31,3.39,.31,0xb7a087)
        if(n===2)for(let j=s+.04;j<e-.13;j+=1.42)
          losa(j,j+.042,2.36,3.25,.316,0x9e7462)
      }
      const fondo=i===7?-2.43:-1.62
      relieve('solid',0x94604e,0,largo,6.04,6.76,fondo,.19)
      cara('cement',0x786c60,[p(0,6.03,.19),p(largo,6.03,.19),p(largo,6.03,fondo),p(0,6.03,fondo)])
      paño('solid',0x48443d,0,largo,-.23,6.04,fondo)
      for(let j=0;j<modulos;j++){
        const s=j*w
        relieve('solid',0x965f4c,s,s+w*.22,-.19,6.06,-.23,.12)
        const vidrio=j%3===1?0x303a38:0x48504a
        const a=s+w*.28,e=s+w*.90
        paño('solid',vidrio,a,e,.35,4.89,fondo+.064)
        paño('solid',0x78796d,a,e,3.58,3.68,fondo+.10)
        const medio=(a+e)*.5
        paño('solid',0x71756a,medio-.049,medio+.049,.35,3.68,fondo+.101)
        if(i===7){
          relieve('solid',0x905d4b,s+w*.009,s+w*.19,.31,6.04,-.32,.16)
          relieve('solid',0x936e58,a-.13,e+.12,4.94,5.80,-.42,.012)
          cara('pavers',0xa88a77,[p(a,.559,fondo),p(e,.559,fondo),p(e,.559,.13),p(a,.559,.13)])
        }
        if(i===5){
          const a=s+w*.34,e=s+w*.84
          paño('solid',0x4c5551,a,e,.57,3.13,fondo+.177)
          paño('solid',0xa2694f,a,e,2.67,2.86,fondo+.184)
        }
      }
    }else if(i===9){
      const a=1.37,e=largo-.67
      paño('solid',barro[0],0,a,-.31,6.76,0)
      paño('solid',barro[1],e,largo,-.31,6.76,0)
      relieve('solid',0xaa846c,a,e,2.70,3.31,-.98,.38)
      paño('solid',0x3a3530,a,e,-.34,2.67,-1.33)
      paño('solid',0x4f5750,a+.15,e-.15,3.39,5.92,-.52)
      paño('solid',0x7a8173,(a+e)*.5-.042,(a+e)*.5+.042,3.39,5.92,-.48)
      paño('solid',barro[1],a,e,5.94,6.76,0)
      // El umbral queda detrás del jardín de ladrillo, con marcas solo en el delantal.
      const q=(s,d,y)=>{const [x,,z]=p(s,0,d);return [x,y,z]}
      cara('solid',0xa5826e,[q(a,-1.31,.195),q(e,-1.31,.195),q(e,5.20,.307),q(a,5.20,.307)])
      cara('solid',0xa68b76,[q(a,5.20,.307),q(e,5.20,.307),q(e+.24,11.35,.306),q(a-.28,11.35,.306)])
      for(const [x,S] of [[a,-1],[e,1]]){
        const retorno=[q(x,-1.31,.195),q(x,-1.31,2.64),q(x,0,2.64),q(x,0,.28)]
        cara('solid',0x795547,S===1?retorno.reverse():retorno)
      }
      if(n===2)for(const d of [6.91,8.34,10.11]){
        cara('solid',0x92786b,[q(a,d,.312),q(e,d,.312),q(e,d+.033,.312),q(a,d+.033,.312)])
      }
      for(let j=1;j<=5;j++){
        const x=a+j*(e-a)/6
        cara('paint',0xc8a355,[q(x-.067,.63,.240),q(x+.067,.63,.240),
          q(x+.067,4.77,.314),q(x-.067,4.77,.314)])
      }
      const [x,,z]=p(a-.47,0,1.45)
      b.box('solid',0xc2763f,x,.67,z,.26,.84,.24,.13)
    }else paño('solid',barro[i%3],0,largo,-.31,6.76,0)
    const principal=i===7||i===9
    const lienzos=principal?Math.max(1,Math.round(largo/(i===7?4.12:2.52))):1
    const w=largo/lienzos
    for(let j=0;j<12;j++){
      const y=6.76+j*paso,h=y+paso
      const inicio=y+.47,fin=Math.min(h-.34,inicio+(principal?2.27:1.72))
      paño('solid',barro[(j+1)%3],0,largo,y,inicio,0)
      paño('solid',barro[j%3],0,largo,fin,h,0)
      junta(0,largo,y,inicio)
      junta(0,largo,fin,h)
      let anterior=0
      for(let k=0;k<lienzos;k++){
        const ancho=Math.min(principal?w*.66:largo*.24,i===7?2.45:1.54)
        const s=(k+.5)*w-ancho*.5,e=s+ancho,d=i===7?-.56:-.36
        paño('solid',barro[i%3],anterior,s,inicio,fin,0)
        junta(anterior,s,inicio,fin)
        paño('solid',i===7?(k%4===0?0x4e574f:0x333b3b):0x566264,s,e,inicio,fin,d)
        const marco=i===7?0x4b3e36:0x574b42
        if(principal){
          paño('solid',marco,s,s+.079,inicio,fin,d+.082)
          paño('solid',marco,e-.079,e,inicio,fin,d+.082)
          paño('solid',marco,s,e,fin-.092,fin,d+.083)
          paño('solid',0x96755e,s-.08,e+.08,fin+.039,fin+.100,.031)
          if(n===2){
            paño('solid',0x8b6753,s-.11,e+.11,fin+.14,fin+.177,.042)
          }
        }
        cara('brick',0xad7d66,[p(s,inicio,0),p(s,fin,0),p(s,fin,d),p(s,inicio,d)])
        cara('brick',0xa47764,[p(e,inicio,d),p(e,fin,d),p(e,fin,0),p(e,inicio,0)])
        cara('solid',0x8b7061,[p(s,inicio,d),p(e,inicio,d),p(e,inicio,0),p(s,inicio,0)])
        if(n===2){
          paño('solid',0x827b6e,s-.035,e+.035,inicio-.067,inicio+.017,.077)
          if(i===7){
            cara('solid',0x65544a,[p(s,fin,0),p(e,fin,0),p(e,fin,d),p(s,fin,d)])
            paño('solid',0x524b45,s+.088,e-.088,fin-.135,fin-.062,-.26)
            paño('brick',0x996b56,s+.079,e-.079,fin-.097,fin,-.19)
            paño('solid',0x8b9288,(s+e)*.5-.028,(s+e)*.5+.029,inicio+.035,fin-.105,d+.047)
          }
        }
        anterior=e
      }
      paño('solid',barro[i%3],anterior,largo,inicio,fin,0)
      junta(anterior,largo,inicio,fin)
    }
    relieve('solid',0xb0866e,0,largo,alto-.18,alto+.14,0,.106)
  }
  for(const tri of T.ShapeUtils.triangulateShape(anillo.map(p=>new T.Vector2(...p)),[])){
    const p=tri.map(i=>[anillo[i][0],alto+base-altura(...anillo[i]),anillo[i][1]])
    const [a,e,c]=p
    if((e[0]-a[0])*(c[2]-a[2])>(e[2]-a[2])*(c[0]-a[0]))p.reverse()
    b.face('cement',p,0x827b73)
  }
}

function edificioTerrazas72(b,predio,altura,T,n){
  const [,pisos,,ring]=predio,paso=3.54,alto=.4+pisos*paso
  const alturas=ring.map(p=>altura(...p)),base=(Math.min(...alturas)+Math.max(...alturas))*.5
  const haciaCalle=new Set([0,2,3])
  for(let i=0;i<ring.length;i++){
    const f=alzado(b,altura,ring,i,1,base)
    const {largo,paño,relieve,p,cara}=f
    const frente=haciaCalle.has(i)
    if(largo<1.7){paño('solid',0xa69d8b,0,largo,-.4,alto,0);continue}
    const lateralBeige=i===0?Math.min(1.47,largo*.17):Math.min(.92,largo*.17)
    const laterales=lateralBeige,d=frente?-.72:-.18
    paño('solid',0xaaa18f,0,largo,-.45,.43,0)
    paño('solid',0xc3b9a3,0,laterales,.43,alto,0)
    paño('solid',0xbaaf99,largo-laterales,largo,.43,alto,0)
    const partes=Math.max(1,Math.round((largo-2*laterales)/1.62)),pasoFrente=(largo-2*laterales)/partes
    for(let k=0;k<pisos;k++){
      const y=.43+k*paso, vuelo=frente&&i===3?.47+(k<3?.24:k<7?.16:0):.24
      const oscuro=i===0||i===2||i===3
      paño('solid',oscuro?(k%4?0x2e3d43:0x394b51):0x536267,laterales,largo-laterales,y+.006,y+paso+.006,d)
      if(oscuro&&n===2)for(let j=0;j<partes;j++){
        const a=laterales+j*pasoFrente,e=a+pasoFrente
        paño('solid',j%3?0x37454b:0x47575d,a+.104,e-.051,y+.265,y+paso-.25,d+.009)
      }
      if(oscuro)paño('solid',0x4c595b,laterales,largo-laterales,y+.012,y+.135,d+.036)
      else relieve('solid',0xb5ae9b,0,largo,y-.06,y+.25,-.45,vuelo)
      for(let j=0;j<partes;j++){
        const a=laterales+j*pasoFrente
        if(!oscuro)paño('solid',0x3d4949,a-.027,a+.038,y+.19,y+paso-.07,d+.08)
      }

    }
    if(i===0||i===2||i===3){
      for(let j=1;j<partes;j++){
        const a=laterales+j*pasoFrente
        paño('solid',j%3===0?0x46504e:0x303a3d,a-.043,a+.042,.57,alto-.007,d+.065)
      }
    }
    if(i===2){
      const a=laterales+.06,e=largo-laterales-.06
      relieve('solid',0xb9aa92,.014,largo-.014,4.73,5.17,-.41,.225)
      paño('solid',0x303d3f,a,e,.42,4.66,-.49)
      for(const x of [a,(a+e)*.5,e-.08])
        paño('solid',0x687069,x,x+.072,.43,4.65,-.42)
      paño('solid',0x526d80,a+.12,(a+e)*.52,.62,2.34,-.369)
      paño('solid',0x72775f,(a+e)*.54,e-.08,.62,2.22,-.368)
      if(n===2){
        const s=largo*.49
        paño('solid',0x384a58,s-.11,Math.min(e-.067,s+1.25),.74,1.95,-.330)
        rotulo(f,'UNIR',s+.045,.98,.069,-.310,0xe6e9de)
      }
    }
    if(i===3){
      const a=largo*.092,e=largo*.918
      relieve('solid',0xc6c0ae,a,e,4.43,4.86,-.42,.67)
      paño('solid',0x343d3c,a,e,.32,4.45,-.475)
      for(const s of [a,a+(e-a)*.41,a+(e-a)*.57,e-.091])
        relieve('solid',0x898e83,s,s+.091,.34,4.42,-.461,-.408)
      for(let s=a+.43;s<e-.33;s+=1.61)
        paño('solid',0x616d68,s,s+.033,.63,4.11,-.412)
      // El rótulo confirmado queda en la caja angulada de la esquina.
      for(const s of [a,a+.57])
        relieve('solid',0xb6b2a5,s,s+.119,.18,3.97,-.23,.051)
    }
    if(i===0&&n===2)
      relieve('cement',0xbeb29a,largo-laterales-.096,largo-.035,.44,alto-.19,-.11,.193)
    relieve('solid',i===0?0x8a8b7e:0xc0b7a2,0,largo,alto-.25,alto+.17,-.15,.27)
  }
  const p=ring.map(([x,z])=>[x,alto+base-altura(x,z),z])
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(v=>new T.Vector2(...v)),[])){
    const [a,e,f]=tri.map(j=>p[j])
    const orden=(e[2]-a[2])*(f[0]-a[0])>(e[0]-a[0])*(f[2]-a[2])
    b.face('cement',orden?[a,e,f]:[a,f,e],0x938f83)
  }
}

function marcaEnPlano72(b,T,mats,material,vertices,sentido,texto,fondo,simbolo){
  if(!mats[material]&&typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=1024
    canvas.height=simbolo==='botella'?384:180
    const g=canvas.getContext('2d')
    g.fillStyle=fondo
    g.fillRect(0,0,1024,180)
    g.fillStyle=texto==='Torre de la Porciúncula'?'#56574f':texto==='inDrive'?'#272b21':texto==='BBVA'?'#164a85':texto==='suramericana'?'#535b5b':texto==='8-56'?'#a94035':'#f5f3ee'
    const centro=simbolo?589:512
    g.textAlign='center'
    g.textBaseline='middle'
    g.font=(texto==='AV'||texto==='BBVA'?'800 138px ':texto==='sura'?'700 124px ':texto==='suramericana'?'600 112px ':'700 130px ')+'Arial, sans-serif'
    if(simbolo==='botella'){
      g.fillStyle='#161d18'
      g.fillRect(0,0,1024,384)
      g.fillStyle='#263529'
      g.fillRect(29,22,702,340)
      g.save()
      g.translate(160,13)
      g.scale(2,2)
      g.fillStyle='#51734b'
      g.beginPath()
      g.moveTo(122,153);g.lineTo(122,70);g.quadraticCurveTo(122,52,151,43)
      g.lineTo(155,18);g.lineTo(185,18);g.lineTo(188,43)
      g.quadraticCurveTo(215,52,218,70);g.lineTo(218,153)
      g.quadraticCurveTo(218,164,205,166);g.lineTo(135,166)
      g.quadraticCurveTo(122,164,122,153);g.fill()
      g.fillStyle='#ccb785'
      g.fillRect(155,15,30,16);g.fillRect(131,82,78,38)
      g.restore()
      g.fillStyle='#fcf9ec'
      g.font='bold 76px Georgia, serif'
      g.save()
      g.translate(847,192)
      g.rotate(-Math.PI*.5)
      g.fillText(texto,0,0,365)
      g.restore()
    }else g.fillText(texto,centro,92,simbolo?770:931)
    if(simbolo==='barras'){
      for(let j=0;j<3;j++){
        g.save()
        g.translate(121+7*j,53+31*j)
        g.rotate(-.172)
        g.fillRect(-30,0,63-6*j,13)
        g.restore()
      }
    }else if(simbolo&&simbolo!=='botella'){
      // Símbolo separado del nombre: S en negativo sobre un globo blanco.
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
      g.lineCap='butt'
    }
    const textura=new T.CanvasTexture(canvas)
    textura.colorSpace=T.SRGBColorSpace
    textura.anisotropy=4
    mats[material]=new T.MeshPhongMaterial({map:textura,emissiveMap:textura,emissive:material==='Fiduprevisora72'?0x090909:0x303234,specular:0x101010})
  }
  const uv=sentido>0?[1,0,1,1,0,1,0,0]:[0,0,0,1,1,1,1,0]
  b.face(mats[material]?material:'solid',sentido>0?vertices:vertices.reverse(),0xffffff,uv)
}

function sucursalMedianaNorte72(b,n,T,mats){
  const x=719.29,z=2291.02,w=4.43,h=3.33,a=.121
  const u=Math.cos(a),v=Math.sin(a)
  const P=(s,d,y)=>[x+s*u-v*d,y,z+s*v+u*d]
  const cajon=(c,s,d,y,w,h,l)=>b.box('solid',c,...P(s,d,y),w,h,l,-a)
  const placa=(m,c,s,e,y,h,d)=>b.face(m,[P(e,d,y),P(e,d,h),P(s,d,h),P(s,d,y)],c)
  cajon(0x293030,0,-.25,1.60,w-.17,2.87,2.25)
  cajon(0xaaa99b,0,0,.265,w+.12,.176,2.97)
  cajon(0x242626,0,0,h,w+.25,.512,3.05)
  const d=1.427,A=-w*.46,E=w*.46
  placa('glass',0x283534,A,E,.36,2.88,d)
  const W=-w*.5-.049
  b.face('glass',[P(W,1.33,.36),P(W,1.33,2.88),P(W,-1.30,2.88),P(W,-1.30,.36)],0x303d3a)
  for(const z of [-1.24,-.39,.48,1.30])
    b.rod('solid',0x656e69,P(W-.014,z,.34),P(W-.014,z,2.886),.027,.027,7)
  for(let j=0;j<6;j++){
    const s=A+j*(E-A)/6
    placa('solid',0x87928a,s,s+.055,.361,2.862,d+.041)
  }
  placa('solid',0x71817a,-.073,.073,.541,2.74,d+.039)
  if(n===2){
    const colores=[0x5f94b3,0xc19d52,0xb86e64,0x689267,0x9b7595]
    for(let k=0;k<5;k++){
      const y=s=>1.08+.163*k+.121*Math.sin(s*1.33+k*.73)
      for(let j=0;j<19;j++){
        const s=A+.14+j*(E-A-.28)/19,e=s+(E-A-.28)/19
        const p=(x,y)=>P(x,d+.062,y)
        b.face('solid',[p(e,y(e)),p(e,y(e)+.049),p(s,y(s)+.049),p(s,y(s))],colores[k])
      }
    }
    marcaEnPlano72(b,T,mats,'BancolombiaKiosco72',[P(E,1.566,3.095),P(E,1.566,3.554),
      P(A,1.566,3.554),P(A,1.566,3.095)],1,'Bancolombia','#242626','barras')
    const x=-w*.5-.143
    marcaEnPlano72(b,T,mats,'BancolombiaKiosco72',[P(x,1.414,3.095),P(x,1.414,3.554),
      P(x,-1.412,3.554),P(x,-1.412,3.095)],1,'Bancolombia','#242626','barras')
    for(const s of [-1.8,-1.13,-.41,.76,1.47,2.03])
      b.rod('solid',0x627453,P(s,2.04,.32),P(s+.04,2.04,.58+.08*Math.sin(s*4.0)),.106,.125,7)
  }
}

function logosLocales72(b,n,T,mats){
  if(n!==2)return
  const x=676.2,z=2331.4,a=.113,u=Math.cos(a),v=Math.sin(a)
  const P=(s,y,d)=>[x+s*u+d*v,y,z+s*v-d*u]
  marcaEnPlano72(b,T,mats,'ScotiabankColpatria72',[P(-1.62,2.641,.938),P(-1.62,3.348,.938),
    P(1.62,3.348,.938),P(1.62,2.641,.938)],1,'Scotiabank Colpatria','#bf2632',true)

}

function oficinaLadrilloCristal72(b,predio,altura,T,n,mats){
  const [,pisos,,ring]=predio,paso=3.31,alto=.34+pisos*paso
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  for(let i=0;i<ring.length;i++){
    const f=alzado(b,altura,ring,i,1,base),l=f.largo,{paño,relieve,p,cara}=f
    if(l<.055)continue
    const ladrillo=0xb28a72,claro=0xb8b1a5
    const visible=i===7||i===9||i===11||i===13
    if(l<1.85){paño('solid',ladrillo,0,l,-.41,alto,0);continue}
    const a=visible?.42:.24,e=l-a
    paño('solid',ladrillo,0,a,-.43,alto,0)
    paño('solid',ladrillo,e,l,-.43,alto,0)
    if(visible){
      if(i===13){
        relieve('cement',0xb8b4a8,.18,l-.18,3.68,4.11,-.092,.24)
        if(n===2)marcaEnPlano72(b,T,mats,'Numero85672',[p(.63,3.715,.258),p(.63,4.051,.258),
          p(1.98,4.051,.258),p(1.98,3.715,.258)],1,'8-56','#b7b4a8',false)
      }
      if(!mats.vitrinaVerde72)mats.vitrinaVerde72=new T.MeshPhongMaterial({
        color:0x5d827b,transparent:true,opacity:.47,depthWrite:false,specular:0x455650,
        shininess:43,envMap:mats.env??null,reflectivity:.12,vertexColors:true
      })
      paño('solid',0x434a41,a,e,-.25,4.22,-1.51)
      paño('vitrinaVerde72',0xa1b4aa,a,e,.20,4.17,-.198)
      cara('old',0x86877b,[p(a,.205,-1.5),p(e,.205,-1.5),p(e,.205,-.2),p(a,.205,-.2)])
    }else paño('solid',0x435952,a,e,-.25,4.22,-.094)
    for(let s=a+.191;s<e-.071;s+=1.23)
      paño('solid',0x8a9890,s,s+.064,-.12,4.20,visible?-.16:-.06)
    for(let j=1;j<pisos;j++){
      const y=.71+j*paso,h=Math.min(y+paso,alto),d=visible?-.431:-.11
      if(h-y<.813)continue
      const Y=y+.742,H=h-.325
      paño('solid',ladrillo,a,e,y,Y,0)
      paño('solid',ladrillo,a,e,H,h,0)
      paño(visible&&(i===9||i===11)?'glass':'solid',[0x4f6a69,0x597575,0x54716f][(i+j)%3],a,e,Y,H,d)
      relieve('solid',claro,a-.071,e+.072,y+.57,Y+.035,-.038,visible?.183:.080)
      if(visible){
        cara('solid',0x7b736a,[p(a,H,0),p(e,H,0),p(e,H,d),p(a,H,d)])
        cara('solid',0x8f6c5a,[p(a,Y,0),p(a,H,0),p(a,H,d),p(a,Y,d)])
        cara('solid',0x8f6c5a,[p(e,Y,d),p(e,H,d),p(e,H,0),p(e,Y,0)])
      }
      if(n===2&&visible)for(let s=a+.128;s<e-.035;s+=1.10){
        paño('solid',0x849591,s,s+.051,Y+.025,H-.02,d+.081)
        if(j%4===2)paño('solid',0x9daba1,s+.081,Math.min(e-.02,s+.411),Y+.18,H-.21,d+.041)
      }
    }
    relieve('solid',0x837b71,0,l,alto-.151,alto+.16,-.041,visible?.215:.085)
  }
  for(const indices of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const [a,e,c]=indices.map(i=>[ring[i][0],alto+base-altura(...ring[i]),ring[i][1]])
    const frente=(e[2]-a[2])*(c[0]-a[0])>(e[0]-a[0])*(c[2]-a[2])
    b.face('cement',frente?[a,e,c]:[a,c,e],0x91877c)
  }
}

function aleroHistorico72(b,d,n,altura){
  if(!d[conjuntoDeLadrillo])return
  const x=710.48,z=2353.61,t=X=>altura(X[0],X[1])
  const A=[x,z],E=[x+16.31,z+2.11],M=[x+.96,z-6.96],N=[x+17.27,z-4.85]
  const base=altura(x,z)
  const P=([x,z],h)=>[x,h+base-t([x,z]),z]
  const A1=[A[0]+.45,A[1]-3.57],E1=[E[0]+.45,E[1]-3.57]
  b.face('solid',[P(E,9.99),P(E1,11.38),P(A1,11.38),P(A,9.99)],0xa3a49c)
  b.face('solid',[P(E1,11.38),P(N,9.94),P(M,9.94),P(A1,11.38)],0x999b93)
  for(const [a,e] of [[A,E],[A1,E1],[M,N]]){
    const y=a===A1?11.41:10.04
    b.rod('solid',0xa9a9a0,P(a,y),P(e,y),.065,.064,7)
  }
  if(n===2)for(let j=1;j<25;j++){
    const f=j/25
    const q=(a,e)=>[a[0]+f*(e[0]-a[0]),a[1]+f*(e[1]-a[1])]
    b.rod('solid',0x858a82,P(q(A,E),10.02),P(q(A1,E1),11.41),.022,.022,6)
    b.rod('solid',0x82867c,P(q(A1,E1),11.41),P(q(M,N),9.98),.022,.022,6)
  }
}

function bancoDePiedra72(b,predio,altura,T,n,mats){
  const [,pisos,,ring]=predio,paso=3.17,alto=pisos*paso+.42
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const principales=new Set([13,15,16,17,18,19])
  for(let i=0;i<ring.length;i++){
    const f=alzado(b,altura,ring,i,1,base),l=f.largo
    if(l<.05)continue
    const {paño,relieve,p,cara}=f,principal=principales.has(i)
    const placas=[0xb7ac97,0xc1b7a4,0xbfb39f,0xc5bcad]
    const anchoPilar=l>3.2?.39:.17
    const a=anchoPilar,e=l-anchoPilar
    if(l<2){
      paño('solid',placas[i%4],0,l,-.36,alto,0)
      continue
    }
    relieve('solid',placas[i%4],0,a,-.32,alto,.027,principal?.187:.089)
    relieve('solid',placas[(i+1)%4],e,l,-.32,alto,.027,principal?.187:.089)
    paño('solid',0x37403f,a,e,-.35,4.18,principal?-.46:-.18)
    if(i===13){
      relieve('solid',0x272b2c,a-.115,e+.115,2.91,3.78,-.086,.289)
      paño('solid',0xcdb544,a,e,2.976,3.037,.3)
      if(n===2)
        marcaEnPlano72(b,T,mats,'Sura72',[p(7.68,2.994,.312),p(7.68,3.566,.312),
          p(9.59,3.566,.312),p(9.59,2.994,.312)],1,'sura','#155287',false)
      const y=.325
      cara('old',0xaead9f,[p(a,y,-.52),p(e,y,-.52),p(e,y,1.19),p(a,y,1.19)])
      for(let s=a+.33;s<e-.35;s+=1.11)
        paño('solid',0x8e968c,s,s+.067,.39,2.89,-.353)
      const entrada=l*.77, salida=l*.92
      relieve('solid',0xa5a097,entrada-.061,salida+.063,.348,2.82,-.411,-.342)
      paño('solid',0x3d4c4a,entrada,salida,.40,2.72,-.318)
      paño('solid',0x9da096,(entrada+salida)*.5-.031,(entrada+salida)*.5+.031,.38,2.72,-.277)
      const colores=[0xd1ad4f,0xc1885e,0x829fb4,0x9374a0,0x7f9b73]
      for(let k=0;k<2;k++)for(let j=0;j<26;j++){
        const w=(2.51-a-.16)/26
        const x=a+.08+j*w,e=x+w,y=1.24+k*.183+.14*Math.sin(j*.29+k),h=1.24+k*.183+.14*Math.sin((j+1)*.29+k)
        cara('solid',colores[(Math.floor(j/4)+k)%5],[p(x,y,-.302),p(x,y+.128,-.302),
          p(e,h+.128,-.302),p(e,h,-.302)])
      }
    }
    const modulos=Math.max(1,Math.round((e-a)/1.24))
    for(let k=1;k<pisos;k++){
      const y=k*paso+.71,h=y+paso
      const inicio=y+.55,fin=h-.34,D=principal?-.47:-.115
      paño('solid',[0x4c5855,0x54615c,0x62706c][(i+3*k)%3],a,e,inicio,fin,D)
      relieve('solid',placas[(i+k)%4],a,e,y-.29,inicio,D,principal?.54:.174)
      relieve('solid',placas[(i+k+2)%4],a,e,fin,h-.29,D,principal?.24:.116)
      for(let j=1;j<modulos;j++){
        const s=a+j*(e-a)/modulos
        paño('solid',0x7f8881,s-.031,s+.031,inicio+.02,fin-.022,D+.09)
        if(n===2&&principal){
          paño('solid',0x9f9788,s-.015,s+.015,y-.278,inicio-.021,.548)
          if((j+k)%4===0)
            paño('solid',0x938774,s+.19,s+.27,y-.18,inicio-.13,.546)
        }
      }
    }
    relieve('solid',placas[(i+2)%4],0,l,alto-.25,alto+.174,-.102,principal?.229:.112)
    if(i===13&&n===2){
      const a=l*.23,e=l*.77
      paño('solid',0xc2b8a5,a-.09,e+.09,alto-.19,alto+.642,.24)
      marcaEnPlano72(b,T,mats,'Suramericana72',[p(a,alto-.09,.253),p(a,alto+.52,.253),
        p(e,alto+.52,.253),p(e,alto-.09,.253)],1,'suramericana','#c2b8a5',false)
    }
  }
  if(n===2){
    const x=732.14,z=2284.42
    const y=alto+base-altura(x,z)
    const P=(s,h,d)=>[x+s,y+h,z+d]
    const esquinas=[[-.42,-.26],[.42,-.26],[.42,.26],[-.42,.26]]
    for(const [s,d] of esquinas)b.rod('solid',0x747c77,P(s,.075,d),P(s*.58,4.19,d*.58),.031,.025,7)
    for(let j=0;j<6;j++){
      const a=.13+j*.648,e=a+.644,f=1-a*.092,F=1-e*.092
      for(let i=0;i<4;i++){
        const [s,d]=esquinas[i],[S,D]=esquinas[(i+1)%4]
        b.rod('solid',0x6b736d,P(s*f,a,d*f),P(S*F,e,D*F),.018,.017,6)
        b.rod('solid',0x7a807b,P(s*f,a,d*f),P(S*f,a,D*f),.019,.019,6)
      }
    }
  }
  const posiciones=ring.map(([x,z])=>[x,alto+base-altura(x,z),z])
  for(const indices of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const [a,c,e]=indices.map(i=>posiciones[i])
    const arriba=(c[2]-a[2])*(e[0]-a[0])>(c[0]-a[0])*(e[2]-a[2])
    b.face('cement',arriba?[a,c,e]:[a,e,c],0x999589)
  }
}

function pasoEntreTorres72(b,n){
  const vertices=[[737.15,2287.2],[741.20,2287.96],[743.2,2294.36],[738.47,2293.71]]
  const P=([x,z],h)=>[x,h,z]
  b.face('old',vertices.map(p=>P(p,.301)).reverse(),0xb2b2a9,[0,0,1.4,0,1.4,2.2,0,2.2])
  if(n===2){
    const [[x,z],[X,Z],,E]=vertices
    const dx=E[0]-x,dz=E[1]-z
    for(const [a,y] of [[.27,.312],[.74,.312]]){
      const s=x+a*(X-x),t=z+a*(Z-z)
      b.face('paint',[[s-.051,y,t],[s+.051,y,t],[s+dx+.051,y,t+dz],[s+dx-.051,y,t+dz]].reverse(),0xb7a55c)
    }
    b.box('solid',0xb4b5aa,736.69,1.56,2290.02,1.07,2.41,1.17)
    b.box('solid',0x686d64,736.69,1.79,2290.608,.83,1.21,.044)
    b.box('solid',0xc4c3b7,736.69,2.80,2290.02,1.19,.092,1.27)
  }
}

function frenteSurNovena72(b,predio,n,altura,T){
  const [id,pisos,,ring]=predio,vidrio=id===730587837,rojas=id===869828641
  const paso=3.54,alto=.35+paso*pisos
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  for(let i=0;i<ring.length;i++){
    const {p,cara,paño,relieve,largo:l}=alzado(b,altura,ring,i,1,base)
    if(l<.08)continue
    const frente=vidrio?i===1||i===0:id===869828641?i===0||i===6:i===1||i===2
    const ladrillo=rojas?0x9a594e:0x986950
    paño('brick',ladrillo,0,l,-.37,3.2,0)
    if(!frente||l<2.0){
      paño('brick',ladrillo,0,l,3.2,alto,0)
      for(let j=1;j<pisos&&l>4.4;j++)
        paño('solid',0x545958,l*.22,l*.77,j*paso+.84,j*paso+2.68,.013)
      continue
    }
    const M=Math.max(2,Math.round(l/3.71)),w=l/M
    for(let k=1;k<pisos;k++){
      const y=.23+k*paso,h=y+paso,Y=y+.68,H=h-.46
      const banda=vidrio?0x6c7777:rojas?0x9e5349:0xa07a60
      paño(vidrio?'solid':'brick',banda,0,l,y,Y,0)
      paño(vidrio?'solid':'brick',banda,0,l,H,h,0)
      for(let j=0;j<M;j++){
        const s=j*w,t=s+w,a=s+w*(vidrio?.065:.16),e=t-w*.10,d=vidrio?.035:-.32
        paño(vidrio?'solid':'brick',banda,s,a,Y,H,0)
        paño(vidrio?'solid':'brick',banda,e,t,Y,H,0)
        paño(vidrio?'glass':'solid',vidrio?0x547d97:0x4f5956,a,e,Y,H,d)
        paño('solid',vidrio?0x848e8d:0x6c6860,(a+e)*.5-.029,(a+e)*.5+.029,Y,H,d+.046)
        if(!vidrio){
          const c=rojas?0x9d5b50:0xa8876b
          const vuelo=(j+k)%3===0?.58:.46
          relieve('cement',c,a-.083,e+.083,y+.31,y+1.07,.017,vuelo)
          paño('solid',0xb19b84,a-.083,e+.083,y+1.016,y+1.082,vuelo+.013)
          cara('old',0x78695d,[p(a,H,0),p(e,H,0),p(e,H,d),p(a,H,d)])
        }
      }
    }
    if(vidrio){
      paño('glass',0x456677,.17,l-.17,.22,3.17,.031)
      for(let a=.24;a<l-.1;a+=1.17)paño('solid',0x737d76,a-.027,a+.025,.36,3.15,.057)
    }
    relieve('cement',vidrio?0x82877c:0xad9176,0,l,alto-.22,alto+.13,-.055,.132)
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const v=tri.map(i=>[ring[i][0],alto+base-altura(...ring[i]),ring[i][1]])
    const [a,b0,c]=v
    if((b0[0]-a[0])*(c[2]-a[2])>(b0[2]-a[2])*(c[0]-a[0]))v.reverse()
    b.face('cement',v,0x8f8376)
  }
}

function muroHistoricoNovena72(b,n){
  const x=704.64,z=2341.15,u=.989,v=.148
  const P=(s,y,d=0)=>[x+s*u-v*d,y,z+s*v+u*d]
  for(const [a,e] of [[0,10.34],[14.50,21.05]]){
    const l=e-a
    b.box('brick',0x9c6d58,...P((a+e)*.5,.73,.17),l,1.18,.36,.149)
    b.box('cement',0xb4a18c,...P((a+e)*.5,1.37,.17),l,.12,.48,.149)
    for(let s=a+.05;s<e+.03;s+=l/Math.round(l/2.75)){
      b.box('brick',0x9e715d,...P(s,.87,.15),.42,1.45,.53,.149)
      b.box('cement',0xc0b19a,...P(s,1.65,.15),.56,.125,.64,.149)
    }
  }
  for(const s of [10.34,14.50]){
    b.box('brick',0x966650,...P(s,1.30,.19),.61,2.41,.69,.149)
    b.box('cement',0xb5a18a,...P(s,2.55,.19),.72,.15,.75,.149)
  }
  b.box('solid',0x4a6550,...P(12.42,2.35,.24),3.74,.285,.71,.149)
  if(n!==2)return
  for(const [a,e] of [[10.75,12.37],[12.48,14.1]]){
    for(const y of [.66,1.84])b.rod('solid',0x405249,P(a,y,.27),P(e,y,.27),.026,.026,7)
    for(let s=a+.09;s<e-.055;s+=.175)b.rod('solid',0x475850,P(s,.36,.29),P(s,2.035,.29),.018,.018,6)
  }
}

function separadorCercaNovena72(b,n){
  const centro=x=>2308.8+(x-686)*.138
  const P=(x,d,y)=>[x,y,centro(x)+d]
  const tira=(m,c,s,t,a,e,h)=>b.face(m,[P(s,a,h),P(s,e,h),P(t,e,h),P(t,a,h)],c,
    [s*.55,a*.55,s*.55,e*.55,t*.55,e*.55,t*.55,a*.55])
  for(let x=683.1;x<740;x+=1.42){
    const t=Math.min(x+1.42,740.0)
    tira('pavers',0xa67f6a,x,t,-1.10,1.10,.236)
    for(const a of [-1.22,1.1])tira('old',0x97958c,x,t,a,a+.12,.249)
    if(n===2){
      for(const a of [-1.04,.99])tira('paint',0xe2dbc8,x,t,a,a+.043,.246)
      if(Math.round(x/1.42)%3===0)tira('paint',0xd8cba8,x+.07,Math.min(x+.77,t),-.034,.034,.249)
    }
  }
  const andén=(x,d)=>2330.35+(x-686)*.135+d
  for(let x=671.7;x<703.4;x+=1.8){
    const e=Math.min(x+1.8,703.4),y=.237
    b.face('pavers',[[x,y,andén(x,-2.25)],[x,y,andén(x,-.79)],[e,y,andén(e,-.79)],[e,y,andén(e,-2.25)]],
      0xa87f68,[x*.68,0,x*.68,1,e*.68,1,e*.68,0])
  }
  if(n===2)for(const [x,d] of [[685,2.22],[693,2.61],[706,2.35],[720,2.66],[734,2.31]])
    for(let k=0;k<6;k++){
      const D=d+.32*Math.cos(k*1.88)
      b.rod('oak',0x788952,P(x+.29*Math.sin(k*1.47),D,.15),P(x+.36*Math.cos(k),D,.57+.09*Math.sin(k*1.72)),.137,.158,7)
    }
}

function aceraNovenaNorte72(b,vias,n){
  const via=vias.find(([, ,nombre,puntos])=>nombre==='Avenida Calle 72'&&puntos.some(([x,z])=>x===650&&z===2292.3))
  if(!via)return
  const eje=x=>2292.3+(x-650)*(2315.5-2292.3)/(816.7-650)
  const bordillo=x=>eje(x)-5.62
  for(let x=692;x<739.3;x+=2.35){
    const t=Math.min(x+2.35,739.3),y=.227,z=bordillo(x),Z=bordillo(t)
    b.face('pavers',[[x,y,z-1.88],[x,y,z-.36],[t,y,Z-.36],[t,y,Z-1.88]],0x9e7b69,
      [x*.65,0,x*.65,1,t*.65,1,t*.65,0])
    if(n!==2)continue
    b.face('old',[[x,y+.006,z-1.93],[x,y+.006,z-.37],[x+.079,y+.006,z-.36],[x+.079,y+.006,z-1.92]],0xb5b0a3)
  }
  if(n!==2)return
  const alCostado=(x,z)=>Math.abs(z-eje(x))<4.98
  for(let x=690;x<728;x+=2.0)marcar(b,alCostado,x,eje(x)+4.67,2.0,eje(x+2)-eje(x),.073,0xc6a458)
  for(const [x,d,dirección] of [[694,2.61,.66],[700,-2.60,-.71]]){
    const z=eje(x)+d
    marcar(b,alCostado,x+1.48,z+.19,-1.55,-.22,.138,0xe4e0d7)
    marcar(b,alCostado,x-.07,z-.03,-.76,dirección,.134,0xe4e0d7)
    marcar(b,alCostado,x-.82,z-.03+dirección,.40,-.07,.126,0xe4e0d7)
    marcar(b,alCostado,x-.82,z-.03+dirección,-.08,-.39*Math.sign(dirección),.126,0xe4e0d7)
  }
  b.box('cement',0x9c998f,709.44,.34,bordillo(709.44)-2.47,1.81,.34,.50,.136)
  b.box('old',0xa5a298,709.44,.515,bordillo(709.44)-2.47,1.91,.104,.57,.136)
  for(const x of [705.13,710.84,713.15]){
    const z=bordillo(x)-.96
    b.rod('steel',0x6c716a,[x,.20,z],[x,.72,z],.053,.043,8)
  }
}

function avisoParaderoNovena72(b,n,T,mats){
  if(n!==2)return
  const x=737.245,z=2290.615
  // Panel de refugio: una sola gráfica, sin rebautizar los locales próximos.
  marcaEnPlano72(b,T,mats,'InDriveNovena72',[[x+.30,1.61,z],[x+.30,1.96,z],
    [x-.38,1.96,z],[x-.38,1.61,z]],1,'inDrive','#aac84d',false)
}

function remateRojoNovena72(b,ring,altura,n,T,mats){
  if(n!==2)return
  const base=(Math.min(...ring.map(p=>altura(...p)))+Math.max(...ring.map(p=>altura(...p))))*.5
  const {p,largo:l,relieve}=alzado(b,altura,ring,7,1,base)
  const alturaActual=46.39,a=l*.22,e=a+4.6
  relieve('brick',0x9c6753,a-.12,e+.11,alturaActual-.18,alturaActual+1.64,-.49,.061)
  marcaEnPlano72(b,T,mats,'AVRemate72',[p(a,alturaActual+.06,.086),p(a,alturaActual+1.34,.086),
    p(e,alturaActual+1.34,.086),p(e,alturaActual+.06,.086)],1,'AV','#9b6754',false)
}

function baseDunkinFidelidad72(b,predio,altura,n,T){
  const [,pisos,,ring]=predio,paso=3.11,alto=.40+pisos*paso
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const ladrillo=0xc1a88f
  for(let i=0;i<ring.length;i++){
    const {p,paño,relieve,cara,largo:l}=alzado(b,altura,ring,i,1,base)
    const frente=i===2,retorno=i===3
    if(frente){
      const centro=l*.45,a=centro-2.48,e=centro+2.48
      paño('brick',ladrillo,0,a,-.32,3.65,0)
      paño('brick',ladrillo,e,l,-.32,3.65,0)
      paño('solid',0x544b43,a,e,.17,3.51,-.86)
      relieve('cement',0xa8a098,a-.11,e+.11,3.46,3.68,-.09,.41)
      const piso=(a,e,d,D,h,m,c)=>cara(m,c,[p(a,h,d),p(e,h,d),p(e,h,D),p(a,h,D)])
      piso(a-.17,e+.2,.26,1.82,.251,'pavers',0xad8b77)
      piso(a-.18,e+.2,1.82,2.03,.238,'old',0xb1aa9c)
      if(n===2)for(const s of [a-.31,e+.37]){
        relieve('brick',ladrillo,s-.20,s+.2,.208,.565,.28,1.74)
        piso(s-.158,s+.158,.29,1.69,.571,'grass',0x71805c)
      }
    }else paño('brick',ladrillo,0,l,-.34,3.67,0)
    const M=Math.max(1,Math.round(l/(frente?4.4:3.77))),w=l/M
    for(let k=1;k<pisos;k++){
      const y=k*paso+.56,h=y+paso,Y=y+.54,H=h-.46
      const vuelo=frente&&k===2?.58:0
      paño(frente&&k===2?'cement':'brick',frente&&k===2?0xa8a6a0:ladrillo,0,l,y,Y,vuelo)
      paño('brick',ladrillo,0,l,H,h,0)
      for(let j=0;j<M;j++){
        const s=j*w,t=s+w,a=s+w*(frente?.16:.23),e=t-w*.15,d=frente&&k===2?.48:-.23
        paño('brick',ladrillo,s,a,Y,H,0)
        paño('brick',ladrillo,e,t,Y,H,0)
        paño(frente||retorno?'glass':'solid',0x526466,a,e,Y,H,d)
        cara('solid',0x817c72,[p(a,H,vuelo),p(e,H,vuelo),p(e,H,d),p(a,H,d)])
        if(n===2)for(const u of [a+.08,(a+e)*.5,e-.069])
          paño('solid',0x696d63,u-.025,u+.027,Y+.04,H-.04,d+.039)
      }
    }
    relieve('cement',0xa9a6a0,0,l,alto-.25,alto+.08,-.05,.143)
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const v=tri.map(i=>[ring[i][0],alto+base-altura(...ring[i]),ring[i][1]])
    const [a,e,c]=v
    if((e[0]-a[0])*(c[2]-a[2])>(e[2]-a[2])*(c[0]-a[0]))v.reverse()
    b.face('cement',v,0x96958a)
  }
}

function torreBBVA72(b,predio,altura,n,T,mats){
  const [,,,ring]=predio,pisos=15,paso=3.54,alto=.41+paso*pisos
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  for(let i=0;i<ring.length;i++){
    const {p,paño,relieve,cara,largo:l}=alzado(b,altura,ring,i,1,base)
    const frente=i===3||i===4
    const a=.32,e=l-.32
    if(l<1.7){paño('cement',0xc3c1b8,0,l,-.32,alto,0);continue}
    paño('cement',0xc8c5bc,0,a,-.32,alto,0)
    paño('cement',0xc8c5bc,e,l,-.32,alto,0)
    paño('glass',0x536e89,a,e,.14,4.51,frente?-2.12:-.94)
    const M=Math.max(2,Math.round(l/3.25))
    for(let j=0;j<=M;j++){
      const x=l*j/M
      if(frente&&x>a&&x<e){
        relieve('cement',0x96999e,x-.23,x+.23,.11,4.48,-.40,.12)
        if(n===2)for(const y of [.85,1.69,2.53,3.37,4.21])
          paño('solid',0x75787c,x-.215,x+.215,y,y+.013,.126)
      }
    }
    if(frente){
      relieve('cement',0xd1cfc4,0,l,4.48,4.79,-2.15,.32)
      const d=-2.08
      for(let x=a+.62;x<e-.42;x+=2.16){
        paño('solid',0x454f56,x-.025,x+.025,.29,4.47,d)
        if(n===2)paño('solid',0x767d7a,x-.014,x+.015,.91,2.05,d+.017)
      }
      paño('solid',0x535a5b,a,e,3.19,3.25,d)
      if(i===4&&l>4){
        const a=l*.36,e=l*.58
        cara('cement',0xa6a69c,[p(a,.28,-2.03),p(a,.28,-1.37),p(e,.28,-1.37),p(e,.28,-2.03)])
        paño('cement',0x9a9a92,a,e,.15,.28,-1.37)
      }
    }
    for(let j=1;j<pisos;j++){
      const y=1.13+j*paso,h=Math.min(alto,y+paso)
      if(y>=alto-.41)continue
      const Y=y+.39,H=Math.min(h-.39,alto-.27)
      relieve('solid',0xceccc4,0,l,y-.19,Y,-.096,.213)
      paño('glass',0x546f88,a,e,Y,H,-.143)
      if(n===2&&frente)for(let x=.83;x<l-.55;x+=1.36)
        paño('solid',0x626d73,x-.022,x+.027,Y,H,-.103)
      cara('solid',0x9b9e97,[p(a,H,.02),p(e,H,.02),p(e,H,-.15),p(a,H,-.15)])
    }
    relieve('cement',0xcecdc4,0,l,alto-.24,alto+.39,-.057,.23)
    if(n===2&&i===3){
      const a=l*.24,e=l*.75
      relieve('cement',0xcecdc4,a-.14,e+.14,alto+.11,alto+1.53,-.49,.23)
      marcaEnPlano72(b,T,mats,'BBVACoronacion72',[p(a,alto+.27,.246),p(a,alto+1.38,.246),
        p(e,alto+1.38,.246),p(e,alto+.27,.246)],1,'BBVA','#cecdc4',false)
      const s=l*.83
      b.rod('steel',0x777c7d,p(s,alto+.09,-.81),p(s,alto+2.63,-.81),.044,.027,7)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    const v=tri.map(i=>[ring[i][0],alto+base-altura(...ring[i]),ring[i][1]])
    const [a,e,c]=v
    if((e[0]-a[0])*(c[2]-a[2])>(e[2]-a[2])*(c[0]-a[0]))v.reverse()
    b.face('cement',v,0xa3a29a)
  }
}

function plazoletaOccidenteNovena72(b,n){
  const eje=x=>2308.8+(x-686)*.138
  const Q=(x,d,y)=>[x,y,eje(x)+d]
  for(let x=659.28;x<683.1;x+=1.2){
    const t=Math.min(683.1,x+1.2)
    b.face('pavers',[Q(x,-1.10,.236),Q(x,1.10,.236),Q(t,1.10,.236),Q(t,-1.10,.236)],0xa67f6a,
      [x*.61,0,x*.61,1.42,t*.61,1.42,t*.61,0])
    if(n===2&&Math.round(x/1.2)%3===0)
      b.face('old',[Q(x,-1.14,.242),Q(x,1.14,.242),Q(x+.16,1.14,.242),Q(x+.16,-1.14,.242)],0xa5a29a)
  }
  if(n!==2)return
  const x=670.6,z=eje(x)+3.41
  const P=(a,r,y)=>[x+r*Math.cos(a),y,z+r*Math.sin(a)]
  for(const [r,h,Y] of [[1.16,.184,.336],[.93,.336,.49],[.67,.49,.648]])
    for(let j=0;j<18;j++){
      const a=j*Math.PI/9,e=(j+1)*Math.PI/9
      b.face('cement',[P(e,r,h),P(e,r,Y),P(a,r,Y),P(a,r,h)],0x85847b)
      b.face('old',[P(e,r,Y),P(e,0,Y),P(a,r,Y)],0xa4a195)
    }
  b.box('cement',0x555957,x,1.05,z,.55,.82,.53)
  b.box('cement',0x797970,x,1.48,z,.67,.12,.62)
  b.rod('solid',0x544f40,[x,1.54,z],[x+.026,1.88,z-.018],.31,.176,9)
  b.rod('solid',0x655f4f,[x+.024,1.82,z-.018],[x+.044,2.10,z-.037],.113,.14,9)
  b.rod('solid',0x6b6556,[x+.044,2.10,z-.037],[x+.036,2.24,z-.032],.14,.052,9)
  for(const [X,d] of [[666.67,-2.02],[676.72,2.57]]){
    const Z=eje(X)+d
    for(const a of [-.67,.67])b.box('cement',0x969389,X+a,.348,Z,.21,.302,.52,.136)
    for(let j=0;j<5;j++)b.box('solid',0x88745e,X,.53,Z-.22+j*.10,1.83,.093,.079,.136)
  }
}

function casonaDeLaNovena72(b,ring,altura,n,T){
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const puntos=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(puntos))
  const pared=0xe5e2d9,teja=0x946351,zocalo=0x84857b
  const alero=6.93
  for(let i=0;i<ring.length;i++){
    const {p,paño,relieve,cara,largo:l}=alzado(b,altura,ring,i,sentido,base)
    if(l<.12)continue
    if(i===1){
      const a=l*.50-2.94,e=l*.50+2.94
      paño('cement',zocalo,0,a,-.23,.52,0)
      paño('cement',zocalo,e,l,-.23,.52,0)
      paño('cement',pared,0,a,.52,3.21,0)
      paño('cement',pared,e,l,.52,3.21,0)
      paño('solid',0x4d5551,a,e,.18,3.21,-.28)
    }else paño('cement',pared,0,l,-.36,3.21,0)
    paño('cement',pared,0,l,3.21,alero,0)
    relieve('cement',0xebe7dd,0,l,3.31,3.48,0,.12)
    if(n===2&&(i===1||i===2))
      paño('cement',0xf0ede4,.07,l-.07,3.55,3.63,.13)
    if(i===1||i===2)for(let j=0,M=Math.max(1,Math.floor(l/2.8));j<M;j++){
      const centro=(j+.5)*l/M,r=Math.min(.68,l/(M*4)),y=4.25,h=5.51
      paño('solid',0x465250,centro-r,centro+r,y,h,.021)
      paño('solid',0x7b8279,centro-.032,centro+.032,y,h,.042)
      relieve('cement',0xe4ddcc,centro-r-.16,centro+r+.16,y-.11,y,0,.19)
      const q=(a,r)=>p(centro+r*Math.cos(a),h+r*Math.sin(a),.022)
      for(let k=0,K=n===2?12:8;k<K;k++){
        const a=k*Math.PI/K,e=(k+1)*Math.PI/K
        cara('solid',0x465250,[p(centro,h,.022),q(e,r),q(a,r)])
        b.rod('cement',0xe6ddce,q(a,r+.066),q(e,r+.066),.062,.062,6)
      }
    }
    relieve('cement',0xe1d8c7,0,l,alero-.16,alero,.00,.19)
    const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length]
    const Q=(x,y,z)=>[x,y+base-altura(x,z),z]
    const alza=(x,z)=>Q(x+(621.4-x)*.35,alero+1.40,z+(2328.7-z)*.64)
    const v=[Q(x,alero,z),Q(X,alero,Z),alza(X,Z),alza(x,z)]
    if(new T.Vector3(...v[1]).sub(new T.Vector3(...v[0])).cross(new T.Vector3(...v[2]).sub(new T.Vector3(...v[0]))).y<0)v.reverse()
    b.face('brick',v,teja,[0,0,l*.77,0,l*.77,1.5,0,1.5])
  }
  const remate=ring.map(([x,z])=>[x+(621.4-x)*.35,z+(2328.7-z)*.64])
  for(const tri of T.ShapeUtils.triangulateShape(remate.map(v=>new T.Vector2(...v)),[])){
    const v=tri.map(i=>[remate[i][0],alero+1.40+base-altura(...remate[i]),remate[i][1]])
    const [a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('brick',v,teja)
  }
}

function casaDeTejaDelSur72(b,ring,altura,n,T){
  const puntos=ring.map(p=>new T.Vector2(...p)),sentido=Math.sign(T.ShapeUtils.area(puntos))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const claro=0xe5e2d8,teja=0x975e4c,h=6.36
  const P=(x,y,z)=>[x,y+base-altura(x,z),z]
  const techo=ring.map(([x,z])=>[x+(564.4-x)*.55,z+(2344.7-z)*.37])
  for(let i=0;i<ring.length;i++){
    const j=(i+1)%ring.length,{p,paño,relieve,largo:l}=alzado(b,altura,ring,i,sentido,base)
    if(l<.08)continue
    paño('cement',claro,0,l,-.32,3.10,0)
    paño('cement',claro,0,l,3.10,h,0)
    relieve('solid',0x594e42,0,l,h-.19,h+.05,-.06,.28)
    const M=Math.max(1,Math.round(l/4.04)),w=l/M
    if(l>2.15)for(let j=0;j<M;j++)for(const y of [.84,3.74]){
      const a=j*w+w*.18,e=(j+1)*w-w*.19
      paño('solid',0x545e57,a,e,y,y+1.49,.023)
      paño('cement',claro,a-.06,e+.06,y-.084,y-.011,.09)
      if(n===2)paño('solid',0x90978b,(a+e)*.5-.024,(a+e)*.5+.024,y,y+1.49,.041)
    }
    const v=[P(ring[i][0],h,ring[i][1]),P(ring[j][0],h,ring[j][1]),
      P(techo[j][0],h+1.41,techo[j][1]),P(techo[i][0],h+1.41,techo[i][1])]
    const [a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('brick',v,teja,[0,0,l*.72,0,l*.72,1.4,0,1.4])
    if((i===2||i===4||i===6)&&l>3){
      fajaJardinCasa72(b,p,l,n)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(techo.map(p=>new T.Vector2(...p)),[])){
    const v=tri.map(i=>P(techo[i][0],h+1.41,techo[i][1])),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('brick',v,teja)
  }
  const x=567.0,z=2334.0,y=h+1.2+base-altura(x,z)
  b.box('cement',claro,x,y+.55,z,2.10,2.32,2.12)
  b.box('brick',teja,x,y+1.76,z,2.53,.23,2.57)
  const puntal=[x,y+2.67,z]
  const alero=[[x-1.27,y+1.86,z-1.28],[x-1.27,y+1.86,z+1.28],
    [x+1.27,y+1.86,z+1.28],[x+1.27,y+1.86,z-1.28]]
  for(let i=0;i<alero.length;i++)
    b.face('brick',[alero[i],alero[(i+1)%alero.length],puntal],teja,[0,0,1.3,0,.65,.75])

}

function fajaJardinCasa72(b,p,l,n){
  const a=.34,e=l-.31
  for(const y of [.53,1.13])
    b.rod('solid',0x4b5649,p(a,y,1.04),p(e,y,1.04),.022,.021,6)
  for(let x=a;x<e;x+=n===2?.24:.48)
    b.rod('solid',0x465347,p(x,.18,1.04),p(x,1.16,1.04),.016,.016,6)
}

function torreFrenteDecima72(b,predio,altura,n,T,mats){
  const [id,pisos,,huella]=predio
  const norte=id===1997198572,paso=norte?3.29:3.54
  const cotas=huella.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.50
  const centro=huella.reduce(([x,z],[X,Z])=>[x+X/huella.length,z+Z/huella.length],[0,0])
  const color=norte?0xd0c5ac:0xdbddd8
  for(const [inicio,fin,escala] of norte?[[0,pisos-2,1],[pisos-2,pisos-1,.91],[pisos-1,pisos,.79]]:[[0,pisos,1]]){
    const ring=huella.map(([x,z])=>[centro[0]+(x-centro[0])*escala,centro[1]+(z-centro[1])*escala])
    const signo=Math.sign(T.ShapeUtils.area(ring.map(p=>new T.Vector2(...p))))
    const alto=.42+fin*paso
    for(let i=0;i<ring.length;i++){
      const f=alzado(b,altura,ring,i,signo,base)
      const {p,paño,relieve,largo:l}=f
      const principal=norte?i===3:i===8
      if(l<1.1){paño('cement',color,0,l,inicio?inicio*paso+.42:-.32,alto,.0);continue}
      if(!inicio){
        const entrada=principal?l*.32:l*.12,fin=principal?l*.72:l*.90
        paño('cement',color,0,entrada,-.43,3.95,0)
        paño('cement',color,fin,l,-.43,3.95,0)
        paño('glass',0x4d5b58,entrada,fin,.18,3.53,-.41)
        relieve('cement',color,0,l,principal&&!norte?3.12:3.50,3.96,-.12,principal?.58:.15)
        if(principal&&n===2){
          const [a,e]=[l*.21,l*.79],y=norte?3.573:3.21,H=norte?3.91:3.86
          marcaEnPlano72(b,T,mats,norte?'Porciuncula72':'Fiduprevisora72',
            [p(a,y,.598),p(a,H,.598),p(e,H,.598),p(e,y,.598)],signo,
            norte?'Torre de la Porciúncula':'fiduprevisora',norte?'#c8c0ab':'#ad303b',false)
          if(!norte){
            const a=l*.054,e=l*.235
            relieve('cement',0xa5a6a0,a,e,2.70,3.22,.03,.28)
            marcaEnPlano72(b,T,mats,'PorvenirDecima72',
              [p(a,2.74,.296),p(a,3.18,.296),p(e,3.18,.296),p(e,2.74,.296)],signo,'porvenir','#20536a',false)
          }
        }
      }
      const M=Math.max(1,Math.round(l/(norte?3.6:3.0))),w=l/M
      for(let k=Math.max(1,inicio);k<fin;k++){
        const y=.42+k*paso,h=y+paso
        paño('cement',color,0,l,y,y+(norte?.82:.38),0)
        paño('cement',color,0,l,h-.39,h,0)
        for(let j=0;j<M;j++){
          const a=j*w,e=a+w,margen=w*(norte?.038:.17),Y=y+(norte?.82:.38),H=h-.39
          paño('cement',color,a,a+margen,Y,H,0)
          paño('cement',color,e-margen,e,Y,H,0)
          paño('glass',norte?0x68746f:0x252d31,a+margen,e-margen,Y,H,-.135)
          if(!norte&&principal)relieve('solid',0xd9dbd6,a,a+margen,Y,H,-.05,.18)
          if(n===2&&principal)
            paño('solid',norte?0xb4b6a9:0x686d69,(a+e)*.5-.023,(a+e)*.5+.023,Y,H,-.109)
        }
      }
      relieve('cement',color,0,l,alto-.20,alto+.24,-.048,.14)
    }
    for(const tri of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
      const v=tri.map(i=>[ring[i][0],alto+base-altura(...ring[i]),ring[i][1]])
      const [a,c,e]=v
      if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
      b.face('cement',v,0xa19d8d)
    }
  }
}

function vallaAvenidaChile72(b,ring,altura,n,T,mats){
  if(n!==2)return
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.50
  const signo=Math.sign(T.ShapeUtils.area(ring.map(p=>new T.Vector2(...p))))
  const {p,relieve,largo:l}=alzado(b,altura,ring,15,signo,base)
  const a=l*.30,e=l*.71,y=7.10,h=11.16
  relieve('solid',0x313834,a-.16,e+.16,y-.14,h+.13,-.12,.42)
  marcaEnPlano72(b,T,mats,'VallaAvenidaChile72',[p(a,y,.445),p(a,h,.445),p(e,h,.445),p(e,y,.445)],signo,
    "BUCHANAN’S",'#161d18','botella')
}

// Máscaras alfa antialias creadas a partir de fuentes vectoriales.
const cartelesAvenidaChile72=[
  '/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AGQABIAFiAZABqQGJAV0BCAMAATYCdAE9AQABKQJ0AVsEAAFAAnQBHQEAASwJ'
    + 'dAFACQABIAFiAZABqQGJAV0BCAYAASIBWwGKAaoBjQFhASIEAAEZAlkBOQoAASIBWwGKAaoBjQFhASIEAAEwA3QBcwECAgABAwFz'
    + 'A3QBMAEAASsFdAFxAWYBTAEGAwABNgJ0AT0FAAFjAnQBSlQAAQEBbQH2Bf8B3AE/AgABjQL/AZ0BAAFyAv8B/gE8AwABpAL/AVcB'
    + 'AAF5Cf8BpQcAAQEBbQH2Bf8B3AE/AwABBAGAAfsF/wH4AXkBBAIAAWcC/wHECAABBAGAAfsF/wH4AXkBBAIAAYIE/wE0AgABNwT/'
    + 'AYEBAAF3CP8B6QEzAgABjQL/AZ0EAAEkAf4C/wHpAQVTAAF9CP8B8gEiAQABjQL/AZ0BAAFyA/8B0wEEAgABpAL/AVcBAAF5Cf8B'
    + 'pQcAAX0I/wHyASICAAGKCf8BlwIAAWcC/wHECAABign/AZcCAAGCBP8BeAIAAXoE/wGBAQABdwn/AeQBAQEAAY0C/wGdBAABhwT/'
    + 'AVZSAAEbAfQC/wHnAV4BWQG3A/8BjwEAAY0C/wGdAQABcgT/AXMCAAGkAv8BVwEAAXkC/wHWBlEBKQYAARsB9AL/AecBXgFZAbcD'
    + '/wGPAQABMwH8Av8B8wFxAUABaAHtAv8B/QEyAQABZwL/AcQHAAEzAfwC/wHzAXEBQAFoAe0C/wH9ATIBAAGCBP8BvAIAAb0E/wGB'
    + 'AQABdwL/AdQBRwFJAVABrAP/ASsBAAGNAv8BnQMAAQQB5gT/AbxSAAGGAv8B+QEjAgABAwHSAv8BtQEAAY0C/wGdAQABcgT/AfMB'
    + 'HAEAAaQC/wFXAQABeQL/AbINAAGGAv8B+QEjAgABAwHSAv8BtQEAAYgC/wH8ATIDAAEkAfYC/wGoAQABZwL/AcQHAAGIAv8B/AEy'
    + 'AwABJAH2Av8BqAEAAYIE/wH3AggB9wT/AYEBAAF3Av8BtAMAAQkD/wE4AQABjQL/AZ0DAAFOBf8B/gEkUQABsAL/AZ4EAAEpAVAB'
    + 'FgIAAY0C/wGdAQABcgX/AawBAAGkAv8BVwEAAXkC/wHVBVMBUQEFBgABsAL/AZ4EAAEpAVABFgIAAbUC/wGeBQABjQL/AdMBAAFn'
    + 'Av8BxAcAAbUC/wGeBQABjQL/AdMBAAGCBf8CQwX/AYEBAAF3Av8B0AE8AT4BSAGlAv8B8AEEAQABjQL/AZ0DAAGyAv8BswHrAv8B'
    + 'iVEAAdUC/wFvCQABjQL/AZ0BAAFyBv8BSAGkAv8BVwEAAXkJ/wEqBgAB1QL/AW8JAAHjAv8BYwUAAVQC/wH3AQIBZwL/AcQHAAHj'
    + 'Av8BYwUAAVQC/wH3AQIBggL/AesC/wGHAYYC/wHqAv8BgQEAAXcJ/wFWAgABjQL/AZ0CAAEZAfwC/wFPAZEC/wHqAQZQAAHsAv8B'
    + 'YwkAAY0C/wGdAQABcgL/AZIB3QL/AdwBrAL/AVcBAAF5Cf8BKgYAAewC/wFjCQAB6QL/AWgFAAFHA/8BDQFnAv8BxAcAAekC/wFo'
    + 'BQABRwP/AQ0BggL/AaoC/wHLAckC/wGpAv8BgQEAAXcJ/wGrARMBAAGNAv8BnQIAAXkC/wHrAQUBMAP/AVZQAAHQAv8BegQAAQ0B'
    + 'IgEBAgABjQL/AZ0BAAFyAv8BiQFGBv8BVwEAAXkC/wHZBWABXgEHBgAB0AL/AXoEAAENASIBAQIAAeAC/wFwBQABYgL/Ae4BAAFn'
    + 'Av8BxAcAAeAC/wFwBQABYgL/Ae4BAAGCAv8BfAHtBP8B6wF8Av8BgQEAAXcC/wHfAW8BcgF7AasD/wF9AQABjQL/AZ0BAAEBAdwD'
    + '/wKcA/8BvVAAAakC/wHBBAABoAH/AeQBhQEAAY0C/wGdAQABcgL/AYkBAAGmBf8BVwEAAXkC/wGyDQABqQL/AcEEAAGgAf8B5AGF'
    + 'AQABuAL/AcwBAQQAAb0C/wHGAQABZwL/AcQHAAG4Av8BzAEBBAABvQL/AcYBAAGCAv8BeQGvBP8BrAF7Av8BgQEAAXcC/wG0BAAB'
    + 'mgL/Ac4BAAGNAv8BnQEAAUAJ/wH+ASRPAAFtA/8BYQIAATcB/QL/Aa8BAAGNAv8BnQEAAXIC/wGJAQABFwHvBP8BVwEAAXkC/wGy'
    + 'DQABbQP/AWECAAE3Af0C/wGvAQABewP/AYgBAwEAAQEBdgP/AYgBAAFnAv8BxAcAAXsD/wGIAQMBAAEBAXYD/wGIAQABggL/AXkB'
    + 'bgT/AWsBewL/AYEBAAF3Av8BtAMAAQYBtwL/AdUBAAGNAv8BnQEAAaQK/wGKTwABBQHXA/8BxgHNBP8BQgEAAY0C/wGdAQABcgL/'
    + 'AYkCAAFmBP8BVwEAAXkC/wH1BroBnAYAAQUB1wP/AcYBzQT/AUIBAAEJAd0D/wHaAa8B1AP/AeYBDgEAAWcC/wH5BroBIQEJAd0D'
    + '/wHaAa8B1AP/AeYBDgEAAYIC/wF5AS0E/wEqAXsC/wGBAQABdwL/AfUCugG/AeUD/wGaAQABjQL/AZ0BEQH3Av8BfQQWAaoC/wHq'
    + 'AQZPAAE5AesH/wGOAgABjQL/AZ0BAAFyAv8BiQIAAQEBxAP/AVcBAAF5Cf8B5AcAATkB6wf/AY4DAAE9AeoH/wHvAUcCAAFnCf8B'
    + 'PAEAAT0B6gf/Ae8BRwIAAYIC/wF5AQEB6wL/AegBAAF7Av8BgQEAAXcJ/wHqASABAAGNAv8BnQFrAv8B/QEaBAABQwP/AVdQAAEX'
    + 'AasB8QP/AeIBaQEBAgABgwL/AZMBAAFoAv8BfwMAASwB+gL/AU0BAAFvCf8B2ggAARcBqwHxA/8B4gFpAQEEAAEVAaIB6wP/Ae4B'
    + 'qgEaAwABXQn/ATICAAEVAaIB6wP/Ae4BqgEaAwABeAL/AW8BAAGrAv8BqAEAAXEC/wF2AQABbQX/AfwB9wHoAa8BLgIAAYMC/wGT'
    + 'AaoC/wG6BQABAQHfAv8BmFIAAQEBIwE0ARUsAAEBASMBNAEVCgABFwE2ARoWAAEXATYBGv8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/'
    + 'AP8A/wBpAA==',
  '/wD/AP8A/wC3AAE3AWwBiAGVAYEBYQER1wABPQHVAf8B7QGpAaQB/QH/AfcBetUAAUoB9gH/AZQBAwIAAWsD/wFi0wABWQH6Af8B'
    + 'uwEDAwABEQH6Av8BttIAAR4B+wL/ASwFAAHdAv8B4tIAAYoC/wHUBQABCAH4Av8BuR4AAQEBIQEcsAABCwHuAv8BfwUAAWsC/wH7'
    + 'AYYBYAFrAWAaAAEUAdsB/wH9AWmvAAFqA/8BSQUAAXYBxgGdAdMD/wHiAQoZAAF7A/8B0q8AAa8D/wEfBwABZQT/AUkaAAFuA/8B'
    + 'qK8AAdQC/wH0AQEGAAEUAe0D/wGhGwABDQGqAekBtAEkrgABAgH3Av8B1AcAAZ4D/wHnARHOAAEfA/8BugYAATwB/gP/AVHPAAFD'
    + 'A/8BoAUAAQQB0gP/AanQAAFZA/8BhgUAAXMD/wHrASUBYgGhAdQBwAFiBgABPQFRAVkBYgE5AQABGAGKAb4BzwGqAwABBwEhAS0B'
    + 'OQEnBQABOAFQAVkBYgFBAQABLwGaAckBzAF4ARIHAAEUAXEBsAHQAdMBmwE/AQEBFwEmATUBMI4AAWwD/wFtBAABHAHzA/8BlgHh'
    + 'Bf8BPQQAATkB/gP/Aa8BOAHjA/8BjwMAAaMD/wHYBAABKwH7A/8BxgGMAf8B3wH5Av8BhwYAAW8B+AH/AfoBjwFTAboB+wGXA/8B'
    + '9QEMjQABgQP/AVMEAAGsBP8B+wGJASUBpQP/AZgDAAECAc0D/wHrAYsE/wHmAQwCAAFIBP8BTAQAAb4E/wHkAeABOgEAAeAC/wHZ'
    + 'BAABEgGxAv8B7QEvAgABPAX/AYZ/AAFBAX4BbwEbCwABpQP/AToDAAFJBf8BVAIAAUYD/wHXAwABZgT/Ae4B9gHzA/8BlQIAAQsB'
    + '4gP/AagEAAFYBf8BxgEWAQABOQP/AcADAAEmAeIC/wH0ATgDAAFCBP8B5wEMBAABIQEDeAABfAP/AdABAQoAAc0D/wEVAgABCAHc'
    + 'BP8BXgMAAVUD/wGyAgABEQHrBP8B4gEyAbQD/wFgAgABoQP/Ae0BFgMAAQsB8wT/AcUBCQEAAQYBzQP/AXACAAEFAcwC/wH9AUcE'
    + 'AAF1BP8BYgQAAUAB8gETdwABGAH5BP8BGgkAAQMB9AL/AdYDAAGBBP8BgwQAAX4D/wF4AgABlAT/Ae4BHgEAAY0D/wGiASQBhwH+'
    + 'A/8BYAQAAb8E/wHjARECAAGOA/8B+QEfAgABiQP/AaAFAAHRA/8BzgECAwABHQHqAWF4AAFOBP8B0QEDCQABPgP/AZYCAAElAfgD'
    + '/wHXAQIEAAHSA/8BPgEAATkB/gT/ASwCAAEbAdoE/wH0A/8BvwQAAXQB/gT/ARsCAAFFAf4D/wF7AgABQAH+Av8B+AEeBAABOAT/'
    + 'AT4DAAEIAcwBnXkAAUkC/wHwAYwBHQoAAY8D/wFOAgABugP/AesBFQQAAToD/wHWAQYBQQH1BP8BPQUAATEBdgFYAW4D/wH5AScD'
    + 'AAFIAf0E/wE8AgABDgHiA/8BzAEEAgABxQP/AY4FAAG/A/8BrAMAAQQBrwHPAQh5AAEyAv8BoQsAAQQB4QL/AcQCAAFXBP8BVgUA'
    + 'AcEC/wH9AXEBqgH8BP8BbwgAAQcB5QP/AYIDAAE9AfgE/wFwAwABmgP/AfcBKgIAATQB/gP/ATcEAAFPA/8B9wEhAgABAwGnAdsB'
    + 'GnoAAQMB8gH/AaILAAFyAv8B/QExAQABDgHlA/8BqwQAAQkBbgT/AfMBrQHpA/8BuAEBCAABZgP/AeQBCAIAATkB8QH0A/8BsgMA'
    + 'AQsB9wP/AW8CAAEZAeMD/wH2AQUDAAEZAekD/wGBAgABAQGfAd4BHXwAAbIB/wHmCgABGwHzAv8BmAIAAZED/wHqARUBEQFrAacB'
    + '3gT/AccBSQEHAYkD/wHrARgJAAG1A/8BZQIAAUIB9AHVA/8B6wEXAwABUgP/AcMBAQEAARoB2QHXA/8B8wMAAQgB5QP/AeEBCQEA'
    + 'AREBsgHhASB9AAEaAeIB/wFxCAABHgHLAv8BsgEIAQABMgH8A/8BVQF7AfUB+AGfAWsB8AL/AaUBCAEAASYB+QP/AWIKAAHcAv8B'
    + '6gEEAQABaAH4AaQB+wP/AVUEAAGLA/8BXAEAASsB3QHDATID/wH7AQwBAAERAcUE/wFUAQABNwHgAcABG38AASwB7gH/AZMBHQQA'
    + 'AQEBSQHsAf8B+wGKAQQBAAECAcoD/wGzASgC/wEsATQB2wH/AfMBYgMAAbgD/wHKAQEKAAGxAv8BzQE0AbMB+QFxAcQD/wG5BQAB'
    + 'UwP/ATABdgHzAbIBCwEAAdQD/wHMAagB7wT/Ab0BEQF+AfcBfwECgQABEQF+AewB/gHDAZgBjwG7Ae8B/wHyAaYBKwMAAWkD/wH3'
    + 'ASEBFgH1Af8B2gH9AfkBmQEeAwABFQHuAfcB7wHoATgLAAFEAfAD/wG7AS8BIgH0AfYB7wHmASkFAAEGAb8D/wHrAXEBAQIAAVUB'
    + '+AP/Ad4BhAH0A/8BwQH0Ac4BPoUAAQsBPgFgAYMBkQF9AWcBRwEIBAABFwHvA/8BfQIAAT4ChgFWARkXAAEHAUsBTwEhDwABIwFZ'
    + 'AT0BCgUAARsBUAFRASgBAwG4BP8BqwE9lAABpAP/AdsBBzAAAQ0BJQEZAQMKAAFhA/8B4gEflQABQgT/AUguAAEGAW4B3gP/AbUJ'
    + 'AAEkAfEC/wH9AT6VAAEGAdgD/wGuLgABAQGqAv8B/AGJARcJAAEIAc8D/wGDlgABfAP/AfcBIS4AAVMD/wGNCwABmQP/AcYBBJUA'
    + 'ASMB9wP/AYIvAAGTA/8BIAoAAXYD/wHbAR6WAAG3A/8B4gEKLwABqAP/AQgJAAFxA/8BxgEUlgABVAT/AVYwAAFyA/8BMwcAAQEB'
    + 'dAP/AawBCJYAAQ0B5AP/Ab8xAAEuAf0C/wG2BgABJQHAAv8B7wF7AQKXAAGPA/8B+wEsMgABXwH9Av8BrQEgAQABFAFKAYoB9wH/'
    + 'AekBeAEOmAABMAH8A/8BizQAATgBnQHxAv8B9gH/AecBwgGcAWcBCZoAASsBpQGcAZIBhgEKNwABDwEnAS4BDv8A/wD/ANsA',
  '/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AHwABPAJrAT0FAAFiBmsBVQEMAgABRQprASgCawErBQABUgJrAQYBAAFiBmsB'
    + 'VQEMBgABJgFmAZwBtgGLAVUBEQwAASYBZgGcAbcBmQFuARAGAAEGA2sBBwQAASwCawErBgABLAJrASsHAAFiCGsBOlwAAdUC/wHW'
    + 'BQAB6gf/AfYBqgEUAaMK/wFfAv8BvwUAAcMC/wEOAQAB6gf/AfYBqgEUAgABAQF0AfsF/wHjATsJAAEBAXQB+wX/Ae8BXAUAAVUD'
    + '/wFXBAABagL/AWcGAAFqAv8BZwcAAeoI/wHkWwABNwT/ATkEAAHqAv8D+wT/AacBmgr/AV8C/wHCBQABwwL/AQ4BAAHqAv8D+wT/'
    + 'AacCAAGOA/8B7wHoAfoC/wH7AUEIAAGOA/8B7wHKAfAC/wH7AUMEAAG3A/8BuQQAAWoC/wFnBgABagL/AWcHAAHqCP8B51sAAZkE'
    + '/wGcBAAB6gH/AecDAAEIAXMC/wHsAQQDFwGcAv8BUQMXARYC/wHCBQABwwL/AQ4BAAHqAf8B5wMAAQgBcwL/AewBAAEkAfoC/wF1'
    + 'AQEBAAEMAbwC/wHMAQEGAAEkAfoC/wF1AQEBAAETAb8C/wG3AwABHAH9A/8B/QEeAwABagL/AWcGAAFqAv8BZwcAAeoB/wHpBhcB'
    + 'FVoAAQoB8QH/AdwB4gH/AfIBCwMAAeoB/wHnBQAB7QL/AQcDAAGSAv8BPwMAAQ8C/wHCBQABwwL/AQ4BAAHqAf8B5wUAAe0C/wEH'
    + 'AZ4C/wGWBAABCgHeAv8BTAYAAZ4C/wGWBAABHAH6Af8B9gEEAgABewL/Ab4C/wF+AwABagL/AWcGAAFqAv8BZwcAAeoB/wHnYQAB'
    + 'XgL/AYEBigL/AWEDAAHqAf8B5wQAASYC/wHmBAABkgL/AT8DAAEPAv8BwgUAAcMC/wEOAQAB6gH/AecEAAEmAv8B5gEAAdYB/wH9'
    + 'ASAFAAFvAv8BhAYAAdYB/wH9ASAFAAFHAVcBTQIAAQEB3AH/AfUBHAH5Af8B3wEBAgABagL/AWcGAAFqAv8BZwcAAeoB/wHnBgMB'
    + 'AVoAAcAC/wEnATEC/wHDAwAB6gH/AfMDewGgAewC/wGVBAABkgL/AT8DAAEPAv8BwgUAAcMC/wEOAQAB6gH/AfMDewGgAewC/wGV'
    + 'AQUB+wH/Ad0GAAEvAv8BrgUAAQUB+wH/Ad0LAAFAAv8BpwEAAbEC/wFDAgABagL/AWcGAAFqAv8BZwcAAeoI/wFhWQABIwH+Af8B'
    + 'zQIAAdgC/wEmAgAB6gn/AQwEAAGSAv8BPwMAAQ8C/wHCBQABwwL/AQ4BAAHqCf8BDAEXAv8BzAYAAR4C/wHFBQABFwL/AcwLAAGi'
    + 'Av8BTQEAAVgC/wGmAgABagL/AWcGAAFqAv8BZwcAAeoI/wFhWQABhAL/AeMCngP/AYgCAAHqAf8B+gLDAcUB5QP/AW0EAAGSAv8B'
    + 'PwMAAQ8C/wHGBQABxwL/AQ4BAAHqAf8B+gLDAcUB5QP/AW0BAQH0Af8B5gYAATgC/wGjBQABAQH0Af8B5gYAAUoCaAEKAQ4B9QL/'
    + 'AaQBngGpAv8B9wERAQABagL/AWcGAAFqAv8BZwcAAeoB/wHvBloBIlgAAQMB4wj/AecBBAEAAeoB/wHnBAABeQL/AbsEAAGSAv8B'
    + 'PwMAAQkB/gH/Ad4FAAHfAf8B/gEIAQAB6gH/AecEAAF5Av8BuwEAAcsC/wE7BQABjQL/AXkGAAHLAv8BOwUAAeIB/wH5AQgBZgn/'
    + 'AWsBAAFqAv8BZwYAAWoC/wFnBwAB6gH/AedfAAFIAv8B2wSfAeEC/wFOAQAB6gH/AecEAAEGAfIB/wHbBAABkgL/AT8EAAHeAv8B'
    + 'NQMAATYC/wHdAgAB6gH/AecEAAEGAfIB/wHbAQABgAL/AcEBCgMAASsB8QH/Af4BMQYAAYAC/wHBAQoDAAFaAv8BxgEAAckC/wGq'
    + 'A58BsQL/Ac4BAAFqAv8BZwYAAWoC/wFnBwAB6gH/AedfAAGrAv8BXwQAAXAC/wGwAQAB6gH/AecFAAHXAf8B8QQAAZIC/wE/BAAB'
    + 'ogL/AewBdQFTAXUB7AL/AaECAAHqAf8B5wUAAdcB/wHxAQABCwHkAv8ByQFaAT4BcAHvAv8BngcAAQsB5AL/AckBWgE6AXkB+AL/'
    + 'AWUBKwL/Ad4EAAEFAesC/wEwAWoC/wG0BYABeAFqAv8BtAWAAXgBAAHqAf8B8weAAQNWAAEUAfkB/wH2AQ0EAAEYAfwB/wH7ARcB'
    + '6gH/AecFAAHHAv8BJwMAAZIC/wE/BAABGAHrB/8B6gEXAgAB6gH/AecFAAHHAv8BJwEAAUMB7Qf/AckBFQgAAUMB7Qf/AbIBAAGN'
    + 'Av8BhAUAAZUC/wGTAWoI/wHvAWoI/wHvAQAB6gn/AQdWAAFLAv8BqAYAAbkC/wFRAeAB/wHSBQABngL/AWgDAAGSAv8BPwUAASYB'
    + 'sQX/AbABJgMAAeAB/wHSBQABngL/AWgCAAEeAbgB9wP/AesBiwEFCgABHgG4AfcD/wHzAXYBBAEAAcsC/wEoBQABOQL/AdEBYAj/'
    + 'AdsBYAj/AdsBAAHgCP8B7wEDfgABEAE0AUwBNAEQFQABBAExAUoBIA8AAQQBMQFLASYBAv8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/'
    + 'AP8A/wBpAA==',
  '/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AegABYwFzAV0sAAEfAXMBUgwAATwBcwFKGQABAgEwAWUBmgHKAcYBoAF0ARMFAAFfAXMB'
    + 'EgoAAR8BcwFSAgABQwFzARhiAAEpAv8B/AEcKwABRgH/AeQMAAGGAf8BphgAARYBvwf/AfMBgwEEAwAB0wH/AVgKAAFGAf8B5AIA'
    + 'AcUB/wFlYgABjwP/AX0rAAFGAf8B5gwAAYYB/wGmFwABOgHlAv8B0gGYAWMBXwGUAfYC/wGfAwAB0wH/AVkKAAFGAf8B5gIAAcYB'
    + '/wFmYQABCAHtA/8B3wECKgABDwGfAZsMAAGGAf8BphYAARQB8QH/Af0BbwUAARkBwwL/AXQCAAHTAf8BWQoAAQ8BnwGbAgABxgH/'
    + 'AWZhAAFdAf8B+QFbAv8BRjkAAYYB/wGmFgABjQH/AfwBTQcAARAB1wH/AdsCAAHTAf8BWQ8AAcYB/wFmYQABwwH/AaoBAgHjAf8B'
    + 'qgMAAUkBgAFYBgABAgF8AYABKQIAAQEBVAGRAcoB1wGiAWUBEQMAASkBgAFWAQcBVQGdAdkB2AGtAVwDAAEjAYABXAUAAU0BkAHH'
    + 'AdwBwQF5AREBhgH/AaYDAAEUAYABuAHWAdsBxAGKASMKAAEdAfgB/wGmCQABXwL/ATIBAAHTAf8BWQEoAXkBwQHfAcYBkQEbAwAB'
    + 'IwGAAVwCAAHGAf8BZgQAASEBdQGuAdsBwAGDATxVAAErAv8BRgEAAYYB/wH5ARUCAAGXAf8B7gEGBQABQQL/ASwBAAEHAacG/wHV'
    + 'ARwCAAFTAf8B2gGoBv8BqQIAAUYB/wHlAwABBQGYBv8B3wGsAf8BpgIAATQB8wb/AfEBLQkAAWgB/wH+AS0JAAEJAXUBjAExAQAB'
    + '0wH/AY0B9QX/Ae8BOgIAAUYB/wHlAgABxgH/AWYDAAFAAe4F/wH+AXJUAAGRAf8B4AECAQABJgL/AXMCAAE1Av8BUAUAAZsB/wHN'
    + 'AgABqgL/AacBRQE3AXgB+AH/AeABCQEAAVMD/wHcAVcBLQFHAc8C/wFDAQABRgH/AeYDAAGVAv8BsgFRAT4BaAHaA/8BpgEAAQUB'
    + '4gH/AeYBiQFFASUBZgHvAf8BwgkAAY4B/wHNDwAB0wL/Af4BkQE7ATIBfQH8Af8BwwIAAUYB/wHmAgABxgH/AWYCAAEvAfoB/wHr'
    + 'AWYBMwFOAcIC/wFpUgABCQHvAf8BfgMAAcUB/wHXAwAB0gH/AawEAAEGAe8B/wFtAQABKwH+Af8BhgQAATkB+gH/AWIBAAFTAv8B'
    + '1gEOAwABDAHtAf8BkwEAAUYB/wHmAgABHAH5Af8BoAECAwABFAHNAv8BpgEAATgB/wH9AS8EAAFXAf8B9QEDCAABtAH/AakPAAHT'
    + 'Av8BZAQAAXkC/wETAQABRgH/AeYCAAHGAf8BZgIAAakB/wHnAR8DAAEFAa4B/wHfAQJRAAFfAf8B/QEcAwABZAL/ATwCAAFwAf8B'
    + '+AEPAwABUAH/AfkBEwEAAZUB/wHcAQYFAAGTAf8BywEAAVMC/wFMBQABmAH/Aa8BAAFGAf8B5gIAAYAB/wH0AQ8FAAE6Av8BpgEA'
    + 'AUcB/gHWBQABKgL/AR4IAAHVAf8Biw8AAdMB/wHLAQEEAAEYAv8BLwEAAUYB/wHmAgABxgH/AWYBAAEYAf0B/wFjBQABHAH2Af8B'
    + 'S1EAAcYB/wG2BAABDgH1Af8BoAIAARQB+QH/AWMDAAGqAf8BrQIAAcEB/wGABgABOwH/AfgBAAFTAf8B/AEIBQABeAH/Ab8BAAFG'
    + 'Af8B5gIAAacB/wGeBwAB0gH/AaYCAAELAQkCAAEBARgBPAGvAv8BIAgAAckB/wGWDwAB0wH/AYUGAAH3Af8BPwEAAUYB/wHmAgAB'
    + 'xgH/AWYBAAFBAf8B+AEHBgABuwH/AXlQAAEtAv8B5wWZAv8B9QEPAgABqgH/Ab4CAAEOAfcB/wFOAgAB4wL/BvMD/wERAVMB/wHe'
    + 'BgABbAH/Ab8BAAFGAf8B5gIAAcoB/wFzBwABpgH/AaYCAAEDAWABpQHXAfcF/wEgCAABowH/AbkLAAFNAWYBFAEAAdMB/wFeBgAB'
    + '7AH/AT8BAAFGAf8B5gIAAcYB/wFmAQABYwL/B/MC/wGRUAABlAv/AWkCAAFIAf8B/QEcAQABXwH/AekBBAIAAe8C/wj5Ad8BDwFT'
    + 'Af8B2QYAAWwB/wHAAQABRgH/AeYCAAHWAf8BfwcAAZsB/wGmAQABGwHCA/8B9AHHAaABfwL/ASAIAAF9Af8B6AEGCQABAQHsAf8B'
    + 'fwEAAdMB/wFZBgAB7AH/AUABAAFGAf8B5gIAAcYB/wFmAQABbwL/CfkBck8AAQoB8AH/AbgHcwHfAf8BzQIAAQIB4gH/AXUBAAG5'
    + 'Af8BjgMAAdMB/wFgCgABUwH/AdkGAAFsAf8BwAEAAUYB/wHmAgABuQH/AYIHAAG2Af8BpgEAAZIB/wH9AZ4BLwEDAgABFgL/ASAI'
    + 'AAFPAv8BYwkAATEC/wFCAQAB0wH/AVkGAAHsAf8BQAEAAUYB/wHmAgABxgH/AWYBAAFTAf8B4FkAAWEC/wExBwABdgL/ATECAAGC'
    + 'Af8B0QEXAfwB/wEuAwABsgH/AaIGAAFEAdkBzwEGAVMB/wHZBgABbAH/AcABAAFGAf8B5gIAAZYB/wHNBgABDwHzAf8BpgEAAdsB'
    + '/wGPBQABSAL/ASAIAAEDAdUB/wHaAQQIAAG0Af8B9wEIAQAB0wH/AVkGAAHsAf8BQAEAAUYB/wHmAgABxgH/AWYBAAEyAf8B/gEk'
    + 'BgABsAHZAWhPAAHIAf8BzggAARcB+gH/AZYCAAEhAf4B/wGbAf8BzwQAAXIB/wH6ASIEAAEDAdIB/wHTAQABUwH/AdkGAAFsAf8B'
    + 'wAEAAUYB/wHmAgABVAL/AUEFAAF6Av8BpgEAAfsB/wFbBAABAQG2Av8BHwkAAU8C/wG5AQ4GAAFmAv8BmAIAAdMB/wFZBgAB7AH/'
    + 'AUABAAFGAf8B5gIAAcYB/wFmAQABCAHpAf8BnQUAAVUC/wFTTgABLwL/AWsJAAGuAf8B8AEKAgABvQP/AW8EAAEMAe0B/wHfASYC'
    + 'AAEDAYAC/wFxAQABUwH/AdkGAAFsAf8BwAEAAUYB/wHmAgABAQHUAf8B7gE2AwABbwH+Av8BpgEAAdIB/wHOARACAAESAZwD/wFJ'
    + 'CgABsgL/AdMBRQEOAgABEgGaAv8B3QEMAgAB0wH/AVkGAAHsAf8BQAEAAUYB/wHmAgABxgH/AWYCAAF5Av8BhQMAASQB3wH/AeoB'
    + 'B04AAZYB/wH3ARAJAAFJAv8BXwIAAVoC/wH6ARUFAAFbAfoB/wH8AcoBqwHZAv8BwAEEAQABUwH/AdkGAAFsAf8BwAEAAUYB/wHm'
    + 'AwABPgHwAf8B/gHRAc4B6AL/AekB/wGmAQABeAL/AewBvQG7AfAB/wHrAfoC/wF5CQABAgGEAf4C/wH9Ae0B3wP/Ad8BNAMAAdMB'
    + '/wFZBgAB7AH/AUABAAFGAf8B5gIAAcYB/wFmAgABDgHHAv8B6QGyAbcB+QH/Af0BR08AAdMB/wGkCgABAgHiAf8BmgIAAQgB7wH/'
    + 'Aa8HAAE8AdkB/wH6Af4B/wH7AZMBEQIAATwB/wHZBgABYQH/AcABAAEvAf8B5gQAASYBygH9A/8B5wFpAWYB/wGPAQABAQGNAfcE'
    + '/wHIASYBZgHyAf4BhAsAAUoBtgHrBP8B8AGOAQsEAAG8Af8BWQYAAeEB/wFAAQABLwH/AeYCAAHGAf8BZgMAAQcBmQH0Af8B+AL/'
    + 'AdYBSHAAARICOgE1ARAaAAENAT0BQgE3AQUHAAETAT8BQAFJAScUAAEgATsBSAEeIQABAwErAS8BRwEjAQP/AP8A/wD/AP8A/wD/'
    + 'AP8A/wD/AP8A/wB2AA==',
  '/wD/AP8A/wD/AP8A/wD/AP8A/wD/APwAAREBTwGGAbIBogF6AVMBEQRbARXBAAECAWQB0AEKDQABJgHhBv8BRQT/AVwFAAEhAa4B'
    + 'cLgAATsBzAL/AQ8NAAHZB/8BNwT/AVwDAAELAYQB+AH/AY+3AAFrBP8BDwwAAR0H/wHmATcE/wFcAgABBQHkA/8Bj7cAAYgE/wEP'
    + 'DAABNQT/Ab0BGQEWASIBKQHrA+wBSQIAAQgE/wGPtwABiAT/AQ8MAAFABP8BbQsAAQgE/wGPcwABBwFrAbYB1AHxAfcB5wHKAXgB'
    + 'IQQAAQEBmQOjAR0BKgGLAccB9gHYAZsBRAIAATMBkgHQAfcBzQGQAUIHAAFAAaYBzwHpAfkB7AHZAbUBZAEBBAABhQOjATcBaAHF'
    + 'AfcByQGAAaMB4AT/AawBowFzCAABPwGjAcUE/wHNAqMBJQEZAaIDowEvAQABgQGpBP8B4gKjASFvAAEwAeIJ/wFuAwABBAT/AY0B'
    + '8gX/AfsBUQFbAfgF/wH8AUoEAAECAacJ/wGpAQgDAAHjA/8B3w3/AccIAAF1Cf8BTQE3BP8BXAEAAdwI/wFHbgABDQHhC/8BTQIA'
    + 'AQQV/wHzASgDAAGHC/8BmQMAAeMI/wH6CP8BxwgAAXUJ/wFNATcE/wFcAQAB3Aj/AUduAAFYBP8BzwGQAacB5AT/AcgCAAEEBv8B'
    + '9QHZAf0G/wH4AdQB/QT/AX4CAAEOAfIE/wHpAcAB6AT/AecDAAHjCP8Bsgj/AcMIAAFwCf8BRwE3BP8BXAEAAdgI/wFDbgABjgT/'
    + 'ARMCAAEIAdcC/wHhAbIBAgEAAQQF/wGwAQgBAAFvBf8BygEOAQABZgT/AaECAAFPBP8BjQIAAQYB3QP/Af4BAwIAAeME/wHxAXoB'
    + 'eAHGAVABIgGgBP8BMQEiARIIAAEEARcBVwT/AWkCFwEBATcE/wFcAQABFQErBP8BpgIiAQFuAAGABP8B8wGiAV8BHgEgAT4BEQQA'
    + 'AQQE/wHtARECAAENBP8B+wElAgABCQH8A/8BrwMAAQ4BOwFpAXABCQIAARYBtwT/ARECAAHjBP8BeAUAAYgE/wEPDAABQAT/AVMD'
    + 'AAE3BP8BXAIAAQgE/wGPcQABRgj/AdUBiQE2BAABBAT/AbUEAAH2A/8B0QQAAe0D/wGzBgABKAFjAZoB0QH9Bf8BFgIAAeMD/wH7'
    + 'AQkFAAGIBP8BDwwAAUAE/wFTAwABNwT/AVwCAAEIBP8Bj3EAAQgBxgr/AbEBHgIAAQQE/wGdBAAB7wP/AbUEAAHhA/8BswQAAWgB'
    + '2Ar/ARMCAAHjA/8B3QYAAYgE/wEPDAABQAT/AVMDAAE3BP8BXAIAAQgE/wGPcgABEQHBCv8BzwEHAQABBAT/AZIEAAHsA/8BqgQA'
    + 'AeAD/wGzAgABAgGRDP8BEQIAAeMD/wHEBgABiAT/AQ8MAAFABP8BUwMAATcE/wFcAgABCAT/AY90AAE2AY0B3Aj/AU4BAAEEBP8B'
    + 'kAQAAewD/wGnBAAB4AP/AbMCAAFJBP8B/QG4AXQBNwF1BP8BDwIAAeMD/wG9BgABiAT/AQ8MAAFABP8BUwMAATcE/wFcAgABCAT/'
    + 'AY9xAAEDASMBSgFwAU8BAAEcAVwBpAH2BP8BewEAAQQE/wGQBAAB7AP/AacEAAHgA/8BswIAAY0E/wFdAwABhAT/AQ4CAAHjA/8B'
    + 'tgYAAYgE/wESDAABQAT/AVMDAAE3BP8BXAIAAQgE/wGScAABCAHwA/8B9AEbAwABWQT/AYIBAAEEBP8BkAQAAewD/wGnBAAB4AP/'
    + 'AbMCAAHBBP8BGwIAARcB6AT/ARICAAHjA/8BsQYAAYUE/wEjDAABQAT/AVMDAAE3BP8BXAIAAQUE/wGjcQABwwT/AdEBdgFNAXoB'
    + '1QT/AUgBAAEEBP8BkAQAAewD/wGnBAAB4AP/AbMCAAGmBP8BuwFSAW8B1QX/ASICAAHjA/8BsAYAAX0E/wHTAsMKAAFABP8BUwMA'
    + 'ATcE/wFcAwAB/AP/AfoBswHhAUxuAAFIAf4L/wHcAQUBAAEEBP8BkAQAAewD/wGnBAAB4AP/AbMCAAFuDf8BSwIAAeMD/wGwBgAB'
    + 'Xwb/AewKAAFABP8BUwMAATcE/wFcAwAB3wb/AWxvAAFiAf0J/wHtASgCAAEEBP8BkAQAAewD/wGnBAAB4AP/AbMCAAEGAc8H/wHz'
    + 'BP8BoQIAAeMD/wGwBgABEQH5Bv8BCAkAAUAE/wFTAwABNwT/AVwDAAGLBv8BiHAAATYBqgH8Bf8B9AGHAREDAAECAfUD/wGEBAAB'
    + '4QP/AZsEAAHUA/8BqAMAARcBogH+A/8B+gGxARoBvwP/AdUCAAHXA/8BpQcAAU0B7AP/Af4B3AETCQABNQT/AUgDAAEtBP8BUAMA'
    + 'AQ8BqgT/AfIBe3IAAQoBKQFJAVUBPAEcAQIiAAETAToBVQE0AQcWAAEFAS4BUwE8AQ0fAAEWAUUBTwEkAQH/AP8A/wD/AP8A/wD/'
    + 'AP8A/wD/AMIA',
  '/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wBpAAEcAVIBZQFFASABASsAAwUBAwcAAQMCBQECHAABBAEFAQR+AAEJAZUB5wX/AdYB'
    + 'VQEBKQAB4gL/AdcHAAG5Av8BxRwAAdcB/wH+AU98AAEoAdMJ/wGmAQEoAAGbA/8BKAUAAREB+gL/AaYcAAHXAv8BYXsAARcB8AP/'
    + 'AfkBxgGnAdEE/wGBKAABRgP/AXkFAAFeA/8BTxwAAdcC/wFhewABmgP/Ab0BDwMAAV4B/AL/AfYBCScAAQQB7AL/AcoFAAGxAv8B'
    + '8AEHHAAB1wL/AWF6AAEuAf0C/wHCAQcFAAGEA/8BTAEAAVwCfQESAVoBtAHPAYEBDAF5AX0BZAQAAR4CfQFOAQABUQl9ATUHAAGb'
    + 'Av8B/gEcAwABDAH3Av8BoAIAARsBcQGnAc0BqQFuASEEAAFcAn0BEgFaAbQBzwGBAQABDwF8AbABzgG+AYYBHQHXAv8BYQQAAUwB'
    + 'jAHAAcMBjAFPAQJvAAF8A/8BRQYAARkDzAFPAQAB6wL/Ab8D/wGmAWoC/wHNBAABmAL/AZ8BAAHVCf8BbQcAAUYD/wFsAwABVwP/'
    + 'AUkBAAFIAesF/wHyAUsDAAHrAv8BvwP/AaYBOQHiBf8B9AP/AWECAAEMAaYG/wGxAQxuAAGmAv8B3g0AAesG/wGmAWsC/wHNBAAB'
    + 'mQL/AZ8BAAHVCf8BbAcAAQQB7AL/Ab0DAAGqAv8B7AEEATMB/QP/AfwD/wH9AUgCAAHrBv8BqAHeBP8B/gX/AWECAAGxA/8C/gP/'
    + 'AcRuAAHQAv8BtQ0AAesD/wH0AYEBWAFAAWsC/wHNBAABmQL/AZ8BAAEmBC0BpwP/Ad4BFQgAAZsC/wH7ARIBAAEJAfQC/wGaAQAB'
    + 'xAL/AdkBNQEAATQB3AL/AcoCAAHrA/8B9AGBAVgBmQP/AbMBHQECAU4B7gP/AWEBAAFFA/8BhQEJAQoBiAP/AUptAAHrAv8BoQ0A'
    + 'AesC/wH8ATIDAAFrAv8BzQQAAZkC/wGfBQABTgH+Av8B8AEqCQABRgP/AV8BAAFQA/8BQgEqAv8B/gEuAwABNgP/AToBAAHrAv8B'
    + '/AEyAgABswL/AdoBBQMAAV0D/wFhAQABqgL/AawEAAG2Av8Bum0AAc8C/wG2DQAB6wL/AaMEAAFrAv8BzQQAAZkC/wGfBAABLAHz'
    + 'Av8B+wFECgABBAHsAv8BsAEAAaMC/wHoAQMBVQP/BZcD/wFbAQAB6wL/AaMDAAHbAv8BdwQAAQMB8gL/AWEBAAHVAv8B4ASXAeUC'
    + '/wHbbQABpgL/Ad8BAQYAAQMB0gHbAdoBRQEAAesC/wFsBAABawL/Ac0EAAGZAv8BnwMAARQB3gP/AWUMAAGbAv8B9gERAe8C/wGT'
    + 'AQABegv/AWwBAAHrAv8BbAMAAfwC/wFhBQAB1gL/AWEBAAH6Cv8B7G0AAXwD/wFIBgABMgP/AVoBAAHrAv8BTwQAAWsC/wHOBAAB'
    + 'ngL/AZ8CAAEFAcAD/wGLDQABRgP/AZsD/wE8AQABbgP/CLsBQAEAAesC/wFPAwAB7AL/AV0FAAHiAv8BYQEAAe0C/wHuB7sBnm0A'
    + 'AS4B/QL/AcUBCAUAAawD/wEeAQAB6wL/AU0EAAFpAv8B4QQAAb4C/wGfAgABmAP/Aa4BAg0AAQQB7AX/AeMBAQEAAUcC/wHxAQkE'
    + 'AAFKAVMBSAIAAesC/wFNAwAByAL/AZ4EAAEuA/8BYQEAAccC/wF7BAABIAJTAR5uAAGaA/8BwQESAgABAwGEA/8BzwIAAesC/wFN'
    + 'BAABTwL/Af0BJwIAAS4B/QL/AZ8BAAFrA/8BzAEKDwABmwX/AY0CAAEbAf0C/wGFAwABXAP/ASgBAAHrAv8BTQMAAZcC/wH5ATgC'
    + 'AAEIAbwD/wFhAQABmAL/AekBHAIAAQgB1AL/AahuAAEXAfAD/wH8AcwBsgHhA/8B+QEvAgAB6wL/AU0EAAEqA/8B7QGYAYoB8QP/'
    + 'AZ8BLgH7A/8BxAWrAYQKAAFGBf8BNgMAAZkD/wG0AX4BqQH1Av8BzAIAAesC/wFNAwABIwH7Av8B9QGWAYUB0AT/AWEBAAEhAfgC'
    + '/wHqAYkBiwHSA/8BTG8AASgB0gj/AfkBZgMAAesC/wFNBQABugn/AZ8BSwr/AcUKAAEEAewD/wHdBAABFgHdB/8B7gEuAgAB6wL/'
    + 'AU0EAAGACv8BYQIAAXUB/gf/AZwBAXAAAQkBkgHjBP8B/gG/ASkEAAHgAv8BTQUAAR0BvgP/Af4BugGFAv8BkwE0Cv8BxQsAAZsD'
    + '/wGHBQABDQGdAfcE/wG0ASwDAAHgAv8BTQUAAVgB5gP/Af0BqgGlAv8BVgMAAUYB3AT/AegBdAECdAABGAFMAV8BOAEMEQABGgFI'
    + 'AU0BFSgAAQQBKwFPAT0BFxAAARsBSQFAAQ0KAAETAUIBTAErAQb/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wCGAA=='
]

function rótuloAvenidaChile72(b,T,mats,f,indice,a,e,y,h,d,calado=false){
  const clave=['cineAvenidaChile72','springAvenidaChile72','arturoAvenidaChile72','avenidaChile72','smartFitChile72','cruzVerdeChile72'][indice]+(calado?'Calado':'')
  const tinta=indice===1?[161,45,53]:[246,245,239],fondo=indice===1?[238,237,224]:indice===3?[81,53,108]:indice===5?[33,122,75]:[41,43,45]
  if(!mats[clave]){
    const rachas=atob(cartelesAvenidaChile72[indice]),ancho=224,alto=48
    const pixeles=new Uint8Array(ancho*alto*4)
    let k=0
    for(let i=0;i<rachas.length;i+=2){
      const cantidad=rachas.charCodeAt(i),alfa=rachas.charCodeAt(i+1)/255
      for(let j=0;j<cantidad;j++){
        const color=indice===4&&k/4%ancho>143?[241,202,48]:tinta
        for(let c=0;c<3;c++)pixeles[k++]=Math.round(fondo[c]+alfa*(color[c]-fondo[c]))
        pixeles[k++]=calado?Math.round(alfa*255):255
      }
    }
    const mapa=new T.DataTexture(pixeles,ancho,alto)
    mapa.colorSpace=T.SRGBColorSpace
    mapa.magFilter=T.LinearFilter
    mapa.minFilter=T.LinearMipmapLinearFilter
    mapa.generateMipmaps=true
    mapa.flipY=true
    mapa.needsUpdate=true
    mats[clave]=new T.MeshBasicMaterial({map:mapa,alphaTest:calado?.24:0})
  }
  const p=f.p
  f.cara(clave,0xffffff,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],
    f.signo>0?[1,0,1,1,0,1,0,0]:[0,0,0,1,1,1,1,0])
}

function avenidaChile72(b,predio,altura,n,T,mats){
  const [,pisos,,ring]=predio,alto=pisos*3.54+.39
  const cotas=ring.map(v=>altura(...v)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const signo=Math.sign(T.ShapeUtils.area(ring.map(v=>new T.Vector2(...v))))
  const f=alzado(b,altura,ring,16,signo,base),{p,paño,largo:l}=f
  for(let j=0,M=Math.round(l/3.5);j<M;j++){
    const a=j*l/M+.11,e=(j+1)*l/M-.11
    paño('glass',0x677b80,a,e,4.61,alto-1.05,.31)
    paño('brick',0xb99075,a,e,3.03,3.89,1.03)
    if(n===2)for(let y=5.1;y<alto-4.1;y+=3.26){
      b.rod('solid',0xd6d7d1,p(a,y,.41),p((a+e)*.5,y+1.63,.53),.069,.071,6)
      b.rod('solid',0xd6d7d1,p((a+e)*.5,y+1.63,.53),p(e,y,.41),.069,.071,6)
    }
  }
  f.relieve('solid',0x873c3b,0,l,alto-.46,alto-.18,.19,.51)
  if(n!==2)return
  const a=l*.26,e=a+4.12
  paño('solid',0x292b2d,a,e,6.03,8.64,.59)
  rótuloAvenidaChile72(b,T,mats,f,0,a+.15,e-.15,6.18,6.99,.61)
  for(const centro of [(a+e)*.5-.37,(a+e)*.5+.42])for(let j=0;j<22;j++){
    const ángulo=j=>(signo===1?Math.PI:0)+.19*Math.PI+j*1.62*Math.PI/22
    const q=j=>p(centro+.47*Math.cos(ángulo(j)),7.70+.47*Math.sin(ángulo(j)),.62)
    b.rod('solid',0xefefe9,q(j),q(j+1),.065,.065,7)
  }
  firmaYGloboAvenidaChile72(b,T,mats,f,l)
  const s=l*.59,t=l*.09,fit=l*.94
  f.relieve('solid',0x292b2d,fit-4.20,fit,4.29,5.29,.16,.64)
  rótuloAvenidaChile72(b,T,mats,f,4,fit-4.11,fit-.09,4.30,5.27,.653)
  f.relieve('solid',0xc597a6,fit-2.96,fit-.31,1.02,2.96,.21,.58)
  f.paño('solid',0xe8d5d6,fit-2.91,fit-1.16,1.19,2.78,.588)

  const laMarquesina=.98
  f.relieve('solid',0xe6e4da,s-.045,s+3.54,3.42,4.24,.45,laMarquesina)
  rótuloAvenidaChile72(b,T,mats,f,1,s,s+3.49,3.455,4.206,laMarquesina+.016)
  rótuloAvenidaChile72(b,T,mats,f,2,t,t+3.28,3.48,4.18,.43)
}

function firmaYGloboAvenidaChile72(b,T,mats,f,l){
  const p=f.p,a=l*.73,e=Math.min(a+7.72,l-1.64),h=10.83
  rótuloAvenidaChile72(b,T,mats,f,3,a,e,h,h+1.74,.71,true)
  const icono=(s,base,d,escala)=>{
    f.cara('solid',0xf3f1eb,[p(s,base,d),p(s+.39*escala,base+.55*escala,d),p(s+.78*escala,base,d)])
    for(const [a,e,y,h] of [[.43,.77,.14,.72],[.84,1.17,0,.42]])
      f.paño('solid',0xf3f1eb,s+a*escala,s+e*escala,y*escala+base,h*escala+base,d)
  }
  icono(e+.12,h+.43,.72,1.12)
  const s=l*.81,y=7.25,d=2.07,r=1.46
  const punto=(a,t)=>p(s+r*Math.cos(a)*Math.cos(t),y+r*Math.sin(a),d+r*Math.cos(a)*Math.sin(t))
  for(let k=0;k<10;k++)for(let j=0;j<18;j++){
    const a=-Math.PI/2+Math.PI*k/10,A=a+Math.PI/10,t=j*Math.PI/9,T=t+Math.PI/9
    const cara=[punto(a,t),punto(A,t),...(k===9?[]:[punto(A,T)]),...(k===0?[]:[punto(a,T)])]
    const centro=cara.map(v=>v.map((x,i)=>x-p(s,y,d)[i])).reduce((a,v)=>a.map((x,i)=>x+v[i]),[0,0,0])
    const u=cara[1].map((x,i)=>x-cara[0][i]),v=cara[2].map((x,i)=>x-cara[0][i])
    const normal=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]
    if(normal.reduce((a,x,i)=>a+x*centro[i],0)<0)cara.reverse()
    b.face('solid',cara,0xbc3c44)
  }
  rótuloAvenidaChile72(b,T,mats,f,3,s-1.0,s+.70,y-.26,y+.18,d+r+.037)
  icono(s+.74,y-.23,d+r+.047,.43)
  b.rod('solid',0x585f59,p(s,y+.16,.27),p(s,y+.35,d-r+.04),.037,.037,6)
}

function oficinasFrenteChile72(b,[,pisos,,ring],altura,n,T){
  const cotas=ring.map(v=>altura(...v)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const puntos=ring.map(v=>new T.Vector2(...v)),signo=Math.sign(T.ShapeUtils.area(puntos))
  const tono=0xb98368,paso=3.54,alto=.43+paso*pisos
  for(let i=0;i<ring.length;i++){
    const f=alzado(b,altura,ring,i,signo,base),{largo:l,paño,p}=f
    if(l<.08)continue
    const M=Math.max(1,Math.round(l/(i===1?3.75:5.80))),w=l/M
    paño('solid',0x525751,0,l,-.34,3.16,i===1?-.89:0)
    if(i===1)for(let s=.44;s<l-.44;s+=4.50)
      f.relieve('brick',tono,s-.18,s+.18,.13,3.22,-.85,.21)
    paño('brick',tono,0,l,3.16,alto,0)
    if(l<2)continue
    for(let k=0;k<pisos;k++){
      const y=.64+paso*k,h=y+2.04
      for(let j=0;j<M;j++){
        const a=j*w+.14,e=(j+1)*w-.14
        paño('glass',0x4e6478,a,e,y,h,.034)
        if(n===2&&i===1)paño('solid',0x535c5f,(a+e)*.5-.028,(a+e)*.5+.028,y,h,.059)
      }
    }
    paño('brick',tono,0,l,alto-.15,alto+.20,.048)
  }
  for(const tri of T.ShapeUtils.triangulateShape(puntos,[])){
    const v=tri.map(i=>[ring[i][0],alto+base-altura(...ring[i]),ring[i][1]]),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x93948d)
  }
}

function oficinasGrisesPorciuncula72(b,[,pisos,,ring],altura,n,T){
  const cotas=ring.map(v=>altura(...v)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const puntos=ring.map(v=>new T.Vector2(...v)),signo=Math.sign(T.ShapeUtils.area(puntos))
  const paso=3.49,alto=.39+pisos*paso,arcilla=0xc29173,gris=0x888d88,claro=0xa7a9a1
  for(let i=0;i<ring.length;i++){
    const f=alzado(b,altura,ring,i,signo,base),{p,paño,largo:l}=f
    if(l<.07)continue
    const frente=i===2||i===3
    if(frente){
      paño('clay',arcilla,0,l,-.31,.24)
      paño('glass',0x394d4c,.29,l-.28,.24,3.30,-.31)
      f.relieve('cement',claro,0,l,3.32,3.80,-.10,.29)
      if(n===2)for(let q=.71;q<l-.42;q+=1.13)
        paño('solid',0x465552,q-.03,q+.03,.29,3.27,-.25)
    }else paño('clay',arcilla,0,l,-.31,3.80,0)
    if(i===2||i===3){
      const x=l*.66,w=Math.min(l*.24,3.3)
      for(let k=1;k<pisos;k++){
        const y=.39+k*paso
        for(let j=0;j<5;j++){
          const A=x+w*j*.20,E=x+w*(j+1)*.20,D=.27+.39*Math.sin(Math.PI*j*.20),G=.27+.39*Math.sin(Math.PI*(j+1)*.20)
          f.cara('clay',arcilla,[p(A,y,D),p(A,y+.64,D),p(E,y+.64,G),p(E,y,G)])
        }
      }
    }
    const M=Math.max(1,Math.round(l/(frente?3.09:4.35))),w=l/M
    for(let k=1;k<pisos;k++){
      const y=.40+k*paso,h=y+paso,Y=y+.67,H=h-.42
      paño('clay',arcilla,0,l,y,Y,0)
      paño('clay',arcilla,0,l,H,h,0)
      if(frente&&k>0&&l>6){
        f.relieve('cement',claro,.32,l-.35,Y-.19,Y,-.10,.75)
        paño('solid',0x8e938d,.36,l-.39,Y+.09,Y+.64,.732)
        paño('solid',0xc3c2b5,.36,l-.39,Y+.64,Y+.71,.742)
      }
      for(let j=0;j<M;j++){
        const a=j*w,e=a+w,d=w*.16
        paño('clay',arcilla,a,a+d,Y,H,0)
        paño('clay',arcilla,e-d,e,Y,H,0)
        paño('glass',0x4c6064,a+d,e-d,Y,H,-.16)
        if(frente&&l<=6&&j%3===1){
          f.relieve('cement',gris,a+.13,e-.11,Y-.20,Y,0,.39)
          b.rod('solid',0x545c55,p(a+.16,Y+.60,.37),p(e-.14,Y+.60,.37),.024,.024,6)
        }
      }
    }
    f.relieve('cement',claro,0,l,alto-.18,alto+.21,-.03,.17)
  }
  for(const tri of T.ShapeUtils.triangulateShape(puntos,[])){
    const v=tri.map(i=>[ring[i][0],alto+base-altura(...ring[i]),ring[i][1]]),[a,c,e]=v
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))v.reverse()
    b.face('cement',v,0x93968c)
  }
}

function farmaciaFrenteChile72(b,predio,altura,T,mats){
  const ring=predio[3],cotas=ring.map(v=>altura(...v)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const signo=Math.sign(T.ShapeUtils.area(ring.map(v=>new T.Vector2(...v))))
  const f=alzado(b,altura,ring,3,signo,base),{largo:l,p,paño}=f
  const a=l*.54,e=Math.min(l-.12,a+4.48)
  f.relieve('solid',0x217a4b,a-.11,e+.07,2.61,3.45,.21,.92)
  rótuloAvenidaChile72(b,T,mats,f,5,a,e-.13,2.65,3.42,.934)
  const x=e-.19
  paño('solid',0xf4f4ed,x-.052,x+.052,2.82,3.23,.943)
  paño('solid',0xf4f4ed,x-.163,x+.163,2.97,3.08,.945)
}

function rematesTemploChile72(b,n){
  const base=4.39,claro=0xdad7c8,cobre=0x617b70
  b.box('solid',claro,457.5,2.32,2237.31,15.4,4.47,30.44)
  const y=4.52,zInicio=2222.17,zFin=2251.61
  b.face('solid',[[449.64,y,zInicio],[449.64,y,zFin],[457.55,y+3.24,zFin],[457.55,y+3.24,zInicio]],cobre)
  b.face('solid',[[457.55,y+3.24,zInicio],[457.55,y+3.24,zFin],[465.30,y,zFin],[465.30,y,zInicio]],cobre)
  for(const x of [449.59,465.37]){
    const s=x<457?1:-1
    for(const q of [2225.2,2230.17,2235.3,2240.54,2245.9]){
      const F=(a,h)=>[x-.049*s,h,q+a*s]
      b.face('solid',[F(-.51,.97),F(.51,.97),F(.51,2.98),F(-.51,2.98)],0x646f65)
      b.face('solid',[F(-.51,2.98),F(.51,2.98),F(0,3.74)],0x646f65)
      b.rod('cement',0xd9d6c7,F(-.56,2.98),F(0,3.80),.035,.034,6)
      b.rod('cement',0xd9d6c7,F(0,3.80),F(.56,2.98),.035,.034,6)
      b.box('cement',claro,x-.23*s,1.49,q+1.38*s,.49,2.96,.40)
    }
  }
  b.box('solid',0xa3a195,457.6,.28,2237.28,15.46,.30,30.52)
  b.box('solid',claro,455.2,2.34,2254.60,15.1,4.53,2.11)
  for(const x of [448.7,454.9,461.35]){
    const y=2.53,w=x===454.9?1.39:.95,d=2255.67,cuña=y+.86
    const q=(u,v)=>[x+u,v,d]
    b.face('solid',[q(-w,.19),q(w,.19),q(w,y),q(-w,y)],0x734b38)
    b.face('solid',[q(-w,y),q(w,y),q(0,cuña)],0x734b38)
    b.rod('cement',0xd9d7cb,q(-w-.07,.23),q(-w-.07,y+.04),.066,.065,6)
    b.rod('cement',0xd9d7cb,q(w+.07,.23),q(w+.07,y+.04),.066,.065,6)
    b.rod('cement',0xd9d7cb,q(-w-.07,y+.04),q(0,cuña+.11),.066,.065,6)
    b.rod('cement',0xd9d7cb,q(0,cuña+.11),q(w+.07,y+.04),.066,.065,6)
    for(const a of [-w-.43,w+.43])
      b.box('solid',claro,x+a,1.42,d+.030,.30,2.72,.55)
  }
  if(n===2){
    const v=[[448.7,.226,2256.10],[448.7,.226,2257.77],[464.1,.226,2257.77],[464.1,.226,2256.10]]
    b.face('pavers',v,0xb88c76,[0,0,0,1,9.3,1,9.3,0])
  }
  for(const [x,z] of [[447.9,2254.12],[462.05,2253.07]]){
    b.box('solid',claro,x,base+3.27,z,2.90,6.54,3.27)
    b.box('cement',0xcecbba,x,base+6.47,z,3.17,.18,3.44)
    b.box('solid',0x675d52,x,base+4.62,z+1.646,.67,2.16,.032)
    const anillo=[[x-1.48,z-1.62],[x-1.48,z+1.62],[x+1.48,z+1.62],[x+1.48,z-1.62]]
    for(let i=0;i<anillo.length;i++){
      const [a,d]=anillo[i],[e,D]=anillo[(i+1)%anillo.length]
      b.face('solid',[[a,base+6.56,d],[e,base+6.56,D],[x,base+13.16,z]],cobre)
    }
    if(n===2){
      for(const [a,e] of anillo)
        b.rod('solid',0x8a8774,[a,base+5.86,e],[a,base+7.22,e],.085,.048,7)
      b.rod('solid',0x777d72,[x,base+13.16,z],[x,base+14.20,z],.041,.037,7)
      b.rod('solid',0x777d72,[x-.28,base+13.88,z],[x+.28,base+13.88,z],.037,.037,7)
    }
  }
  const x=455.19,Z=2255.55
  b.box('solid',claro,x,base+1.9,Z-1.59,8.13,3.91,2.51)
  b.face('solid',[[x-4.07,base+3.83,Z-.32],[x+4.06,base+3.83,Z-.32],
    [x,base+6.36,Z-.32]],claro)
  const p=(s,y)=>[x+s,base+y,Z+.16]
  for(let i=0,N=n===2?20:12;i<N;i++){
    const a=i*2*Math.PI/N,e=(i+1)*2*Math.PI/N
    const q=a=>p(1.02*Math.cos(a),2.67+1.02*Math.sin(a))
    b.face('solid',[p(0,2.67),q(a),q(e)],0x5f6a64)
    b.rod('cement',0xdddbca,q(a),q(e),.059,.059,6)
    if(n===2&&i%2===0){
      const R=[x+.98*Math.cos(a),base+2.67+.98*Math.sin(a),Z+.18]
      b.rod('cement',0xcecec0,[x,base+2.67,Z+.18],R,.031,.027,6)
    }
  }
}

function edificioOnce72(b,[,,,ring],altura,n,T){
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.50
  const contorno=ring.map(v=>new T.Vector2(...v)),signo=Math.sign(T.ShapeUtils.area(contorno))
  const pisos=4,paso=3.03,alto=pisos*paso+.38
  const concreto=0xe5e6dd,vidrio=0x425655
  for(let i=0;i<ring.length;i++){
    const f=alzado(b,altura,ring,i,signo,base),{p,paño,relieve,largo:l}=f
    if(l<.07)continue
    const frente=i===0||i===7
    const a=Math.min(l*.18,.72),e=l-a
    if(l<2.1){paño('cement',concreto,0,l,-.32,alto);continue}
    paño('cement',concreto,0,l,-.38,.36)
    paño('cement',concreto,0,l,2.70,3.41)
    paño(frente?'glass':'cement',frente?0x455653:concreto,0,l,.36,2.70,frente?-.36:0)
    if(frente){
      const corte=l*.60
      for(let x=.42;x<corte-.19;x+=n===2?.24:.51)
        paño('solid',0x49564f,x-.018,x+.018,.38,2.67,-.301)
      for(let x=corte;x<l-.34;x+=4.13){
        const X=Math.min(x+3.84,l-.04)
        paño('cement',0xd0d0c0,x,X,.28,2.53,.022)
        if(n===2)for(let j=0;j<4;j++){
          const a=x+(X-x)*j/4,e=x+(X-x)*(j+.86)/4
          f.cara('solid',[0x667c53,0x9d8751,0x3f5148,0x313638][(i+j)%4],
            [p(a,.47,.041),p(a+.15,1.5+.44*Math.sin(x+j),.041),p(e,1.9,.041),p(e,.72,.041)])
        }
      }
    }
    for(let k=1;k<pisos;k++){
      const y=.37+paso*k,h=y+paso
      relieve('cement',concreto,0,l,y,y+.63,-.08,frente?.43:.12)
      paño('cement',concreto,0,a,y+.63,h-.36)
      paño('cement',concreto,e,l,y+.63,h-.36)
      paño('solid',0x3c4d4e,a,e,y+.63,h-.36,-.184)
      paño('glass',vidrio,a,e,y+.63,h-.36,-.16)
      paño('solid',0x828984,a,e,y+.57,y+.64,-.108)
      paño('cement',concreto,0,l,h-.36,h)
      for(let x=a+1.05;x<e-.29;x+=n===2?1.48:2.88)
        paño('solid',0x687e70,x-.087,x+.087,y+.65,h-.37,-.107)
    }
    relieve('cement',0xcbcdc2,0,l,alto-.21,alto+.20,-.04,.28)
    if(frente)paño('solid',0x5d795d,.09,l-.09,alto+.072,alto+.198,.291)
    if(frente&&n===2){
      for(const [A,E,y,h,c] of [[.9,2.83,.46,1.00,0x89678f],[3.10,4.33,.43,.86,0x678367],[4.70,6.63,.41,.70,0xb7a45e]]){
        if(E>l-.15)continue
        const B=(s,y)=>p(s,y,.073)
        for(const tramo of [[A+.08,y,E-.14,y+.055],[A,y+.14,A+.10,h],[A+.12,h,E-.15,h-.09],[E-.10,h-.14,E,y+.11]])
          b.rod('solid',c,B(tramo[0],tramo[1]),B(tramo[2],tramo[3]),.042,.038,6)
      }
    }
    if(i===7){
      const e=Math.min(l-1.0,5.21)
      relieve('cement',0xd2d4ca,0,e,-.24,alto-.25,-.02,.44)
      if(n===2)for(const [a,y,w,h,c] of [[.38,.56,1.26,.4,0x607c6c],[1.52,.87,1.36,.49,0x88748e],[3.23,.58,.86,.44,0xa99a71]]){
        const P=(s,h)=>p(s,h,.455)
        f.cara('solid',c,[P(a,y),P(a+w*.18,y+h),P(a+w,y+h*.68),P(a+w*.86,y+.021)])
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(contorno,[])){
    const v=tri.map(i=>[ring[i][0],alto+base-altura(...ring[i]),ring[i][1]]),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x9c9a91)
  }
}

function bordeInstitucionalOnce72(b,n){
  const P=(x,z,y)=>[x,y,z+.126*(x-389.3)]
  for(const [a,e] of [[371.1,383.9],[386.34,392.23]]){
    b.box('cement',0xa5a69a,...P((a+e)*.5,2250.06,.41),e-a,.44,.23,-.126)
    for(const y of [.62,1.85])
      b.rod('solid',0x56705d,P(a,2250.07,y),P(e,2250.07,y),.025,.025,6)
    for(let x=a+.08;x<e-.04;x+=n===2?.21:.42)
      b.rod('solid',0x5c7462,P(x,2250.07,.63),P(x,2250.07,1.84),.014,.013,6)
  }
  if(n!==2)return
  const puesto=(x,z,tinta)=>{
    b.box('solid',0x7b8075,...P(x,z,.96),1.26,.096,.64)
    b.box('solid',0x716358,...P(x,z,.60),1.12,.66,.54)
    for(const [a,d] of [[-.47,-.22],[-.47,.22],[.47,-.22],[.47,.22]])
      b.rod('solid',0x71796e,P(x+a,z+d,.93),P(x+a,z+d,2.08),.025,.025,6)
    for(const d of [-.33,.33]){
      b.face('solid',[P(x-.67,z,2.24),P(x+.67,z,2.24),P(x+.67,z+d,2.04),P(x-.67,z+d,2.04)],tinta)
      b.face('solid',[P(x-.67,z+d,2.04),P(x+.67,z+d,2.04),P(x+.67,z,2.24),P(x-.67,z,2.24)],tinta)
    }
  }
  puesto(384.46,2251.08,0xb36f82)
  for(const [a,e,tinta] of [[371.35,376.84,0x2e2d31],[380.18,383.73,0x47313c],[386.58,390.80,0xb06749]]){
    const Q=(x,y)=>P(x,2250.185,y)
    b.face('solid',[Q(a,.22),Q(e,.22),Q(e,.58),Q(a,.58)],tinta)
    for(let x=a+.23,j=0;x<e-.33;x+=.53,j++){
      const y=.29+(j%3)*.025
      b.face('solid',[Q(x,y),Q(x+.39,y-.04),Q(x+.46,y+.18),Q(x+.08,y+.21)],j%3===0?0xb34c78:0xd6c4a7)
    }
  }
  const F=(a,y)=>P(a,2251.05,y)
  const señal=[F(383.85,2.49),F(384.13,2.77),F(384.41,2.49),F(384.13,2.21)]
  b.face('solid',señal,0xca8741)
  b.face('solid',[...señal].reverse(),0xca8741)
  b.box('solid',0xcf9b66,...P(384.13,2251.04,2.05),.47,.15,.033)
  b.rod('solid',0x777e73,F(384.13,.16),F(384.13,2.72),.023,.023,7)
  const poste=380.64
  const R=(s,y,d=.018)=>P(poste+s,2251.31+d,y)
  b.rod('solid',0x797f79,R(0,.19),R(0,2.96),.030,.029,7)
  b.face('solid',[R(-.30,2.64),R(0,2.95),R(.30,2.64),R(0,2.34)],0xd2aa52)
  for(const [s,h] of [[-.076,2.66],[.092,2.73]]){
    b.rod('solid',0x494840,R(s,h,.045),R(s,h+.079,.045),.034,.030,6)
    b.rod('solid',0x494840,R(s,h-.135,.045),R(s,h,.045),.018,.018,6)
    for(const d of [-.05,.05])b.rod('solid',0x494840,R(s,h-.115,.046),R(s+d,h-.195,.046),.012,.012,6)
  }
  for(let j=0;j<20;j++){
    const a=j*Math.PI/10,e=(j+1)*Math.PI/10
    const Q=(a,r,d)=>R(r*Math.cos(a),2.04+r*Math.sin(a),d)
    b.face('solid',[R(0,2.04),Q(a,.22,.019),Q(e,.22,.019)],0xb44744)
    b.face('solid',[R(0,2.04,.023),Q(a,.171,.023),Q(e,.171,.023)],0xeeeade)
  }
  for(const t of [
    [[-.111,.08],[-.047,.08],[-.023,.046],[-.058,.005],[-.025,-.039],[-.049,-.083],[-.114,-.083]],
    [[.034,-.083],[.021,-.065],[.021,.059],[.035,.08],[.085,.08],[.099,.058],[.099,-.062],[.084,-.083],[.034,-.083]]
  ])for(let j=1;j<t.length;j++)b.rod('solid',0x54564d,
    R(t[j-1][0],2.04+t[j-1][1],.039),R(t[j][0],2.04+t[j][1],.039),.009,.009,6)
  puesto(391.90,2250.10,0x477da2)
  b.rod('solid',0x404844,P(392.48,2251.12,.22),P(392.48,2251.12,.92),.17,.19,10)
  b.rod('solid',0x747c72,P(392.48,2251.12,.91),P(392.48,2251.12,.99),.21,.18,10)
  b.rod('solid',0x737970,P(394.85,2254.76,.220),P(394.85,2254.76,.237),.31,.31,16)
  for(const q of [389.67,394.93])
    b.rod('solid',0x646a60,P(q,2253.06,.19),P(q,2253.06,.95),.051,.044,8)
  const x=390.68,z=2251.25
  b.rod('solid',0x797e75,P(x,z,.23),P(x,z,2.30),.028,.024,7)
  for(let j=0;j<12;j++){
    const a=j*Math.PI/6,e=(j+1)*Math.PI/6
    const Q=t=>P(x+.68*Math.cos(t),z+.68*Math.sin(t),1.99)
    b.face('solid',[P(x,z,2.28),Q(e),Q(a)],j%2?0x508563:0x66936b)
  }
}

function montantesOnce72(b,ring,altura,n,T){
  if(n!==2)return
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const signo=Math.sign(T.ShapeUtils.area(ring.map(p=>new T.Vector2(...p))))
  for(const i of [0,5]){
    const f=alzado(b,altura,ring,i,signo,base)
    const alto=40.4,l=f.largo
    f.relieve('solid',0x545d5c,.02,l-.03,3.36,5.72,.146,.24)
    f.paño('solid',0x383f3f,.07,l-.08,3.50,3.98,.248)
    if(i===0)f.relieve('solid',0x424c4d,.30,l-.26,39.03,40.41,.06,.24)
    f.relieve('solid',0x586661,.10,f.largo-.11,alto,alto+.36,-.08,.18)
    for(let x=.68;x<f.largo-.5;x+=2.22)
      f.paño('solid',0x8f9188,x-.036,x+.037,4.25,alto,.091)
  }
  for(const [x,z,w,l] of [[376.94,2309.20,3.4,3.83],[381.28,2314.77,2.25,2.40]]){
    const y=40.65+base-altura(x,z)
    b.box('solid',0x495352,x,y+.67,z,w,1.51,l,.126)
    b.box('solid',0x79827c,x,y+1.47,z,w+.09,.13,l+.12,.126)
  }
  for(const [x,z,h] of [[377.8,2310.33,2.45],[382.5,2315.9,3.07]]){
    const baseTecho=40.65+base-altura(x,z)
    b.rod('solid',0x778480,[x,baseTecho,z],[x,baseTecho+h,z],.037,.025,7)
    b.rod('solid',0xa3aaa3,[x-.29,baseTecho+h-.48,z],[x+.38,baseTecho+h-.48,z],.024,.021,7)
  }
}

function cruceOnce72(b,n,celda){
  const P=(x,z,y)=>[x,y,z+.122*(x-405.0)]
  const mediana=celda==='1_9'
  if(mediana){
    for(const [x,z] of [[379.1,2270.8],[383.1,2271.5],[389.4,2270.10],[393.2,2271.35]]){
      for(let j=0;j<(n===2?9:5);j++){
        const a=j*2.399963,r=.38+.029*j,dx=Math.cos(a),dz=Math.sin(a)
        const F=(d,e,y)=>P(x+d,z+e,y)
        const hoja=[F(-dz*.039,dx*.039,.26),F(dz*.046,-dx*.046,.26),
          F(dx*r*.76+dz*.035,dz*r*.76,.67),F(dx*r*1.26,dz*r*1.26,.58)]
        b.face('solid',hoja,j%2?0x587348:0x718650)
        b.face('solid',[...hoja].reverse(),j%2?0x587348:0x718650)
      }
    }
    return
  }
  for(let i=0;i<11;i++){
    const x=406.4+i*1.18,X=x+.57
    const z=2249.4,Z=2253.15
    b.face('paint',[P(x,Z,.100),P(X,Z,.10),P(X,z,.10),P(x,z,.10)],0xe5e4d9)
  }
  if(n!==2)return
  const x=407.21,z=2267.7
  b.rod('solid',0xba9b46,P(x,z,.16),P(x,z,4.48),.054,.042,8)
  b.box('solid',0x363c37,...P(x,z,3.76),.28,.78,.21)
  for(const [y,c] of [[4.00,0x9e4643],[3.76,0xa88945],[3.53,0x546a43]])
    b.rod('solid',c,P(x,z-.12,y),P(x,z-.15,y),.078,.075,8)
}

function paraderoInstitucionalOnce72(b,n,T,mats){
  const P=(x,z,y)=>[x,y,z+.127*(x-361)]
  for(let x=341.40,i=0;x<359.1;x+=1.18,i++){
    const z=i%2===0?2253.52:2254.25,Z=i%2===0?2254.25:2253.52
    b.face('paint',[P(x,z+.052,.110),P(x+1.18,Z+.052,.110),P(x+1.18,Z-.052,.110),P(x,z-.052,.110)],0xe3e1d6)
  }
  for(const [a,e] of [[333.4,347.4],[349.7,367.9]]){
    const z=2247.69
    b.box('cement',0x98978b,...P((a+e)*.50,z,.45),e-a,.54,.43,-.127)
    for(let x=a+.15;x<e-.1;x+=n===2?.24:.48)
      b.rod('solid',0x535e54,P(x,z,.70),P(x,z,1.70),.018,.016,6)
    b.rod('solid',0x535e54,P(a,z,1.71),P(e,z,1.71),.026,.026,6)
  }
  if(n!==2)return
  const obras=[[335.5,343.80,'TERRITORIOS INSU…','#52534e','MuralTerritorios72'],
    [352.69,358.95,'MEMORIA','#675555','MuralMemoria72'],[361.42,365.03,'SKON','#626951','MuralSkon72']]
  for(const [a,e,texto,fondo,material] of obras)
    marcaEnPlano72(b,T,mats,material,[P(e,2247.926,.26),P(e,2247.926,.66),P(a,2247.926,.66),P(a,2247.926,.26)],1,texto,fondo,null)
  for(const x of [356.24,357.04,357.84]){
    const Q=(s,y)=>P(x,2250.1+s,y)
    for(const a of [-.25,.25])b.rod('solid',0x838782,Q(a,.30),Q(a,.65),.025,.024,7)
    for(let j=0;j<6;j++){
      const a=j*Math.PI/6,e=a+Math.PI/6
      b.rod('solid',0x838782,Q(.25*Math.cos(a),.65+.25*Math.sin(a)),Q(.25*Math.cos(e),.65+.25*Math.sin(e)),.024,.024,7)
    }
  }
  b.rod('solid',0x383d38,P(350.1,2251,.29),P(350.1,2251,1.03),.178,.204,10)
  b.rod('solid',0x5a6057,P(350.1,2251,1.03),P(350.1,2251,1.10),.219,.211,10)
  const poste=(y,z=2250.93)=>P(361.81,z,y)
  b.rod('cement',0xa2a397,poste(.29),poste(6.42),.073,.043,8)
  b.rod('solid',0x81877e,poste(6.42),poste(6.68,2251.71),.044,.030,8)
  b.rod('solid',0x81877e,poste(6.68,2251.71),poste(6.65,2252.13),.030,.027,8)
  b.box('solid',0x777f74,...poste(6.62,2252.37),.212,.126,.52)
  for(const [x,y,c] of [[361.70,1.31,0xd2c6a7],[361.82,1.53,0x827c69],[361.83,1.75,0xad865e]]){
    b.face('solid',[P(x+.054,2251.014,y),P(x+.054,2251.014,y+.19),
      P(x-.065,2251.014,y+.19),P(x-.065,2251.014,y)],c)
  }
}

function jardinInstitucionalOnce72(b,n){
  const P=(x,z,y)=>[x,y,z+.123*(x-361)]
  for(const [a,e] of [[326.3,337.90],[339.10,350.88],[352.06,367.72],[369.0,376.23]]){
    b.box('cement',0xa5a496,...P((a+e)*.5,2267.92,.39),e-a,.39,2.85,-.123)
    b.box('clay',0xb4846d,...P((a+e)*.5,2266.60,.603),e-a,.14,.22,-.123)
    b.face('grass',[P(a,2269.29,.62),P(e,2269.29,.62),P(e,2266.72,.62),P(a,2266.72,.62)],0x6f7954,
      [0,0,(e-a)*.69,0,(e-a)*.69,1.77,0,1.77])
    for(let x=a+.29;x<e-.17;x+=n===2?.64:1.30){
      const z=2267.70+.42*Math.sin(x*1.83),h=1.22+.23*Math.sin(x*.77)
      for(let j=0;j<(n===2?5:3);j++){
        const a=j*2.39996,xv=Math.cos(a),zv=Math.sin(a),r=.39+.08*(j%3)
        const d=(s,v,y)=>P(x+s*xv+v*zv,z+s*zv-v*xv,y)
        const hoja=[d(.01,-.056,.67),d(r*.55,-.115,h),d(r,.006,h-.108),d(r*.57,.118,h-.025)]
        b.face('solid',hoja,j%2?0x4d683d:0x60764b)
        b.face('solid',[...hoja].reverse(),j%2?0x4d683d:0x60764b)
      }
    }
    b.face('paint',[P(a,2263.08,.111),P(e,2263.08,.111),P(e,2262.97,.111),P(a,2262.97,.111)],0xd7b750)
  }
  if(n!==2)return
  const x=371.64,z=2267.53
  b.rod('solid',0x7b8172,P(x,z,.31),P(x,z,2.64),.032,.027,7)
  const q=(a,y)=>P(x+a,z-.037,y)
  const señal=[q(-.27,2.32),q(0,2.59),q(.27,2.32),q(0,2.05)]
  b.face('solid',señal,0xd6a942)
  b.face('solid',[...señal].reverse(),0xd6a942)
  for(const [x,z] of [[343.3,2268.3],[363.5,2268.1]]){
    b.rod('solid',0x6f6154,P(x,z,.60),P(x+.24,z,3.55),.103,.057,8)
    for(let j=0;j<13;j++){
      const a=j*2.39996,X=x+.94*Math.cos(a),Z=z+.73*Math.sin(a),h=4.33+.34*Math.sin(j*1.78)
      b.rod('solid',j%2?0x936f61:0x856755,P(X,Z,h-.24),P(X+.26,Z+.14,h+.19),.29,.405,8)
    }
  }
}

// Emblema anterior a 2025, utilizado en la banda y el tótem.
const emblemaPedagogica72=[
  'M 800,1818 C 327,1726 7,1190 159,743 442,-93 1641,-42 1832,814 1964,1409 1419,1939 800,1818 Z m 488,-165 C 1803,1418 1885,737 1438,409 969,64 291,358 245,927 c -44,551 539,957 1043,726 z',
  'm 760,1627 c -97,-34 -228,-118 -287,-183 -36,-40 -35,-42 20,-76 31,-19 91,-55 132,-81 93,-59 85,-60 159,24 148,169 416,196 416,42 0,-99 -140,-148 -235,-82 -36,25 -51,26 -84,5 -161,-100 299,-279 478,-186 429,222 -112,707 -599,537 z',
  'M 358,1277 C 159,892 442,383 895,310 l 86,-14 -6,365 -5,365 -78,49 -78,49 15,-47 c 60,-195 30,-557 -46,-557 -136,0 -201,377 -108,620 18,46 12,54 -73,101 -50,28 -116,67 -146,86 l -54,36 -44,-86 z',
  'm 1555,1266 c -9,-76 -25,-108 -84,-161 -71,-66 -73,-71 -78,-231 -12,-375 -147,-403 -234,-48 -21,84 -77,154 -123,154 -9,0 -16,-154 -16,-342 l 0,-343 45,12 c 25,7 56,13 70,13 16,0 25,32 25,94 l 0,94 69,-67 68,-66 70,43 c 238,147 363,479 284,753 -54,183 -83,212 -96,95 z',
]

function pabellonPedagogica72(b,n,T,mats){
  const P=(x,z,y)=>[x,y,z+.129*(x-312)]
  const z=2238.38
  b.box('cement',0xb5b4a8,...P(304.86,z-2.22,1.32),14.16,2.93,4.48,-.129)
  b.box('cement',0xcbcac0,...P(304.86,z-2.15,3.08),14.66,.61,5.02,-.129)
  b.box('solid',0x5e6660,...P(304.86,z+.16,3.45),14.29,.091,.34,-.129)
  b.box('cement',0x77796d,...P(305.45,z+.073,.42),13.1,.60,.15,-.129)
  for(const [a,e] of [[298.45,302.41],[303.04,307.20],[307.95,311.50]]){
    const Q=(x,y)=>P(x,z+.052,y)
    b.face('glass',[Q(e,.55),Q(e,2.53),Q(a,2.53),Q(a,.55)],0x57645e)
    for(let x=a+.08;x<e-.02;x+=n===2?.19:.40)
      b.rod('solid',0x5c655a,P(x,z+.072,.57),P(x,z+.072,2.57),.015,.016,6)
  }
  const material='PedagogicaNacional72'
  if(!mats[material]&&typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=1536
    canvas.height=128
    const c=canvas.getContext('2d')
    c.fillStyle='#244a78'
    c.fillRect(0,0,1536,128)
    c.fillStyle='#f3f1e7'
    c.font='bold 68px Arial, sans-serif'
    c.textBaseline='middle'
    c.fillText('UNIVERSIDAD PEDAGÓGICA NACIONAL',171,66,1333)
    if(typeof Path2D!=='undefined'){
      c.save()
      c.transform(.056,0,0,-.056,16,115)
      for(const trazado of emblemaPedagogica72)c.fill(new Path2D(trazado))
      c.restore()
    }
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    mats[material]=new T.MeshPhongMaterial({map,specular:0x111111})
  }
  if(mats[material]){
    const Q=(x,y)=>P(x,z+.565,y)
    b.face(material,[Q(311.69,2.87),Q(311.69,3.48),Q(298.00,3.48),Q(298.00,2.87)],0xffffff,
      [1,0,1,1,0,1,0,0])
  }
  const cand=[ [299.29,302.34,0x454240],[303.21,307.11,0x647356],[308.19,311.43,0x50434c] ]
  for(const [a,e,c] of cand){
    const Q=(x,y)=>P(x,z+.159,y)
    b.face('solid',[Q(e,.28),Q(e,1.21),Q(a,1.21),Q(a,.28)],c)
    if(n===2)for(let x=a+.22;x<e-.22;x+=.48){
      const Q=(u,y)=>P(u,z+.175,y)
      b.face('solid',[Q(x+.31,.53),Q(x+.24,.88),Q(x,.78),Q(x-.09,.47)],
        Math.sin(x*3)>.12?0xbba36d:0x7c7c88)
    }
  }
  if(n!==2)return
  for(const [x,c] of [[308.71,0xb07682],[311.70,0x617d5b]]){
    const z=2242.29
    b.rod('solid',0x626860,P(x,z,.29),P(x,z,2.27),.026,.023,7)
    b.box('solid',0x79776b,...P(x,z,.63),.91,.65,.58,-.129)
    for(let j=0;j<12;j++){
      const a=j*Math.PI/6,e=a+Math.PI/6
      const Q=t=>P(x+.83*Math.cos(t),z+.83*Math.sin(t),1.97)
      b.face('solid',[P(x,z,2.29),Q(e),Q(a)],c)
    }
  }

}

function artePedagogicaOeste72(T,mats,clave){
  if(!mats||typeof document==='undefined'||mats[clave])return mats?.[clave]?clave:null
  const lienzo=document.createElement('canvas')
  const mural=clave==='amarPedagogica72'
  lienzo.width=mural?1536:768
  lienzo.height=mural?432:128
  const g=lienzo.getContext('2d'),W=lienzo.width,H=lienzo.height
  g.fillStyle=mural?'#755276':clave==='educacionPedagogica72'||clave==='OlimpicaTrece72'?'#a23438':'#29343a'
  g.fillRect(0,0,W,H)
  g.textAlign='center'
  g.textBaseline='middle'
  if(mural){
    for(const [a,e,c] of [[0,40,'#9c6a93'],[40,52,'#dfb4bf'],[52,65,'#e4d8d1'],[365,432,'#5e465c']]){
      g.fillStyle=c
      g.fillRect(0,a,W,e-a)
    }
    for(const [x,y,w,h,c,d] of [[76,297,76,133,'#b889a0',1],[158,330,52,115,'#655075',-1],
      [233,325,83,142,'#c6a7ad',1],[960,328,71,140,'#b885a5',-1],[1059,318,80,152,'#d2a8ac',1],
      [1174,334,77,161,'#635379',-1],[1301,307,87,157,'#b391b2',1],[1431,324,78,141,'#d3a7aa',-1]]){
      const a=x+w*.50
      g.fillStyle=c
      g.beginPath()
      g.ellipse(a,y-h*.47,w*.23,w*.27,d*.21,0,2*Math.PI)
      g.fill()
      g.beginPath()
      g.moveTo(a-w*.11,y-h*.22)
      g.bezierCurveTo(a-w*.38,y-h*.18,a-w*.60,y+h*.18,a-w*.45,y+h*.46)
      g.lineTo(a+w*.43,y+h*.39)
      g.bezierCurveTo(a+w*.60,y+h*.20,a+w*.26,y-h*.20,a+w*.08,y-h*.21)
      g.closePath()
      g.fill()
      const mano=a+d*w*.64,alto=y-h*.81
      g.lineWidth=15
      g.lineCap='round'
      g.strokeStyle=c
      g.beginPath()
      g.moveTo(a+d*w*.17,y-h*.10)
      g.lineTo(a+d*w*.46,y-h*.52)
      g.lineTo(mano,alto)
      g.stroke()
      g.fillRect(mano-w*.16,alto-w*.19,w*.31,w*.23)
      for(let j=0;j<4;j++){
        g.beginPath()
        g.arc(mano-w*.123+j*w*.079,alto-w*.20,w*.052,0,Math.PI*2)
        g.fill()
      }
    }
    for(const [x,y,w,h,c] of [[178,248,156,48,'#8f576b'],[1194,222,187,53,'#ded2cf']]){
      g.fillStyle=c
      g.beginPath()
      g.moveTo(x,y);g.lineTo(x+w,y-12);g.lineTo(x+w+9,y+h);g.lineTo(x+7,y+h+12)
      g.closePath()
      g.fill()
      g.strokeStyle='#bc9ab0'
      g.lineWidth=4
      g.beginPath();g.moveTo(x+w*.66,y+15);g.lineTo(x+w*.64,y+h+28);g.stroke()
    }
    g.fillStyle='#eedce2'
    g.font='italic 29px Georgia, serif'
    g.fillText('Eduardo Galeano',330,22)
    g.lineWidth=8
    g.strokeStyle='#f0e3df'
    g.fillStyle='#d5a4ba'
    g.font='900 137px Arial, sans-serif'
    g.strokeText('AMAR',670,299)
    g.fillText('AMAR',670,299)
    g.fillStyle='#eedce2'
    g.fillRect(963,277,318,65)
    g.fillStyle='#59445a'
    g.font='700 29px Arial, sans-serif'
    g.fillText('PÚBLICA Y GRATUITA',1120,311,292)
  }else{
    g.fillStyle='#f3eee6'
    const textos={educacionPedagogica72:'EDUCACIÓN',OlimpicaTrece72:'Olímpica',digitalWare72:'DigitalWare'}
    g.font=clave==='digitalWare72'?'600 79px Arial, sans-serif':clave==='OlimpicaTrece72'?
      'italic 800 111px Georgia, serif':'800 81px Arial, sans-serif'
    g.fillText(textos[clave],W*.50,H*.51,W*.90)
  }
  const mapa=new T.CanvasTexture(lienzo)
  mapa.colorSpace=T.SRGBColorSpace
  mapa.anisotropy=4
  mats[clave]=new T.MeshBasicMaterial({map:mapa})
  return clave
}

function fachadaMuralOeste72(b,altura,T,mats,ring,base,n){
  const [a,e]=[ring[16],ring[17]]
  const normal=new T.Vector2(e[1]-a[1],a[0]-e[0]).normalize()
  const f=(t,y,d)=>[a[0]+(e[0]-a[0])*t+normal.x*d,y+base-altura(a[0]+(e[0]-a[0])*t,a[1]+(e[1]-a[1])*t),a[1]+(e[1]-a[1])*t+normal.y*d]
  const clave=artePedagogicaOeste72(T,mats,'amarPedagogica72')
  b.face(clave??'solid',[f(.015,.18,.086),f(.015,6.25,.086),f(.985,6.25,.086),f(.985,.18,.086)],
    clave?0xffffff:0x755276,[1,0,1,1,0,1,0,0])
  for(let x=.031;x<.940;x+=.071){
    const e=x+.053
    b.face('glass',[f(x,3.12,.134),f(x,5.30,.134),f(e,5.30,.134),f(e,3.12,.134)],0x52636a)
    if(n===2)b.face('solid',[f(x+.026,3.16,.151),f(x+.026,5.29,.151),f(x+.028,5.29,.151),f(x+.028,3.16,.151)],0x50575e)
  }
  for(const t of [.12,.39,.71]){
    const [x,,z]=f(t,.24,.82)
    b.box('cement',0x9f9f91,x,.43,z,2.34,.41,.67,-.134)
    b.box('solid',0x647953,x,.72,z,2.20,.18,.55,-.134)
    if(n===2)for(let i=-2;i<=2;i++)
      b.rod('solid',0x758351,[x+i*.38,.72,z],[x+i*.38+.03,1.01,z+.03],.13,.17,6)
  }
}

function hitoYMuralPedagogica72(b,n,T,mats,altura,predio){
  const totem='PedagogicaTotem72',mural='MuralPedagogica72'
  if(typeof document!=='undefined'){
    for(const [clave,ancho,alto,fondo] of [[totem,384,512,'#ebe9df'],[mural,1200,480,'#201f1c']]){
      if(mats[clave])continue
      const canvas=document.createElement('canvas')
      canvas.width=ancho
      canvas.height=alto
      const c=canvas.getContext('2d')
      c.fillStyle=fondo
      c.fillRect(0,0,ancho,alto)
      if(clave===totem){
        c.fillStyle='#244a78'
        c.beginPath()
        c.arc(192,164,143,0,Math.PI*2)
        c.fill()
        c.fillStyle='#f4f2e9'
        if(typeof Path2D!=='undefined'){
          c.save()
          c.transform(.132,0,0,-.132,60,290)
          for(const trazado of emblemaPedagogica72)c.fill(new Path2D(trazado))
          c.restore()
        }
      }else{
        c.fillStyle='#d9bc45'
        c.font='900 160px Arial Black, Arial, sans-serif'
        c.textAlign='center'
        c.textBaseline='middle'
        c.fillText('LAS CUCHAS',600,135,858)
        c.fillText('TIENEN LA RAZON',600,336,993)
      }
      const map=new T.CanvasTexture(canvas)
      map.colorSpace=T.SRGBColorSpace
      map.anisotropy=4
      mats[clave]=new T.MeshBasicMaterial({map})
    }
  }
  const panel=(clave,[x,z],[X,Z],y,h,c)=>{
    const cota=altura((x+X)*.5,(z+Z)*.5)
    const Q=(x,z,y)=>[x,y+cota-altura(x,z),z]
    b.face(mats[clave]?clave:'solid',[Q(X,Z,y),Q(X,Z,h),Q(x,z,h),Q(x,z,y)],
      mats[clave]?0xffffff:c,[1,0,1,1,0,1,0,0])
  }
  const muralOeste='MuralRostroTrece72'
  if(!mats[muralOeste]&&typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=768
    canvas.height=512
    const g=canvas.getContext('2d')
    g.fillStyle='#63709a';g.fillRect(0,0,768,512)
    g.fillStyle='#c4a455';g.fillRect(0,0,407,512)
    const rostro=(color,x,y,w,h)=>{g.fillStyle=color;g.beginPath();g.ellipse(x,y,w,h,-.11,0,2*Math.PI);g.fill()}
    rostro('#52465b',435,213,123,161)
    rostro('#d0a182',451,266,94,128)
    rostro('#b67e70',466,285,53,78)
    rostro('#614c5a',417,255,18,7)
    rostro('#614c5a',476,252,18,8)
    rostro('#885660',458,323,30,7)
    g.fillStyle='#876990';g.fillRect(0,411,768,101)
    g.font='700 35px Arial, sans-serif'
    g.textAlign='center';g.textBaseline='middle'
    g.fillStyle='#eee5d9';g.fillText('Cambiamos el final de la historia',384,459,698)
    const mapa=new T.CanvasTexture(canvas)
    mapa.colorSpace=T.SRGBColorSpace
    mats[muralOeste]=new T.MeshBasicMaterial({map:mapa})
  }
  const x=313.19,z=2239.66
  b.box('solid',0xe1dfd2,x,1.15,z,.74,1.96,.22,-.129)
  panel(totem,[x-.39,z+.231],[x+.39,z+.335],.63,2.23,0xedeadf)
  panel(totem,[x+.39,z-.173],[x-.39,z-.285],.63,2.23,0xedeadf)
  if(predio){
    const ring=predio[3],contorno=ring.map(v=>new T.Vector2(...v)),signo=Math.sign(T.ShapeUtils.area(contorno))
    const base=altura(258.7,2224.2)
    const P=([x,z],h)=>[x,h+base-altura(x,z),z]
    const pintar=(a,e,h,c)=>b.face('solid',[P(a,.13),P(a,h),P(e,h),P(e,.13)],c)
    for(let i=0;i<ring.length;i++){
      const a=ring[i],e=ring[(i+signo+ring.length)%ring.length]
      pintar(a,e,6.28,0xb8b8ad)
    }
    for(const tri of T.ShapeUtils.triangulateShape(contorno,[])){
      const v=tri.map(i=>P(ring[i],6.29)),[a,e,c]=v
      if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
      b.face('cement',v,0x6b6b60)
    }
    fachadaMuralOeste72(b,altura,T,mats,ring,base,n)
    const cara=alzado(b,altura,ring,17,signo,base),q=cara.p,l=cara.largo
    if(mats[muralOeste])cara.cara(muralOeste,0xffffff,[q(.18,.26,.043),q(.18,5.94,.043),q(l-.18,5.94,.043),q(l-.18,.26,.043)],[1,0,1,1,0,1,0,0])
    const z=x=>2226.99+(x-244.3)*.133
    const f=(x,y,d=0)=>P([x,z(x)+d],y)
    for(const [a,e,m,c,y,h] of [
      [244.3,266.3,'solid',0x9c534e,2.88,3.46],
      [244.3,266.3,'cement',0x8e938c,5.48,6.25]
    ])b.face(m,[f(e,y,.28),f(e,h,.28),f(a,h,.28),f(a,y,.28)],c)
    for(let x=245.0;x<266.0;x+=2.38){
      const e=Math.min(266.3,x+1.91)
      b.face('glass',[f(e,3.50,.30),f(e,5.34,.30),f(x,5.34,.30),f(x,3.50,.30)],0x4b585b)
      const c=[0x60757b,0x9b6659,0xa98b57,0x718575][Math.round(x)%4]
      b.face('solid',[f(e,.18,.28),f(e,2.71,.28),f(x,2.65,.28),f(x,.18,.28)],c)
      const y=2.91+.10*Math.sin(x)
      b.rod('solid',0xd7d5cb,f(x+.08,y,.295),f(x+.69,y+.37,.295),.033,.027,6)
      b.rod('solid',0xd7d5cb,f(x+.69,y+.37,.295),f(e-.16,y+.11,.295),.033,.027,6)
    }
    b.box('cement',0x8c8e83,255.80,7.07+base-altura(255.8,2222),2222.0,15.1,1.60,4.8,-.126)
    b.box('steel',0x737972,255.80,7.92+base-altura(255.8,2222),2222.0,15.48,.15,5.11,-.126)
    panel(mural,[266.72,2230.34],[277.26,2231.80],2.35,5.47,0x201f1c)
  }
  const Z=x=>2233.8+(x-259)*.128
  for(const [a,e] of [[266.9,279.3]]){
    for(const y of [.33,2.26])b.rod('solid',0x353d37,[a,y,Z(a)],[e,y,Z(e)],.025,.025,6)
    for(let x=a+.04;x<e;x+=n===2?.19:.39)
      b.rod('solid',0x353d37,[x,.25,Z(x)],[x,2.34,Z(x)],.014,.013,5)
  }
}

function plazoletaOccidentalPedagogica72(b,n){
  const p=(x,y,z)=>[x,y,z+.126*(x-220)]
  b.face('pavers',[p(206.1,.321,2233.12),p(266.3,.321,2233.12),p(266.3,.321,2227.75),p(206.1,.321,2227.75)],0xb8b8b0,
    [0,3.1,31,3.1,31,0,0,0])
  for(let x=207.1;x<265.3;x+=1.90){
    const e=x+.038
    b.face('solid',[p(x,.332,2232.97),p(e,.332,2232.97),p(e,.332,2227.95),p(x,.332,2227.95)],0x979d98)
  }
  for(const [x,z] of [[219.6,2229.42],[240.5,2229.64],[261.9,2229.15]]){
    b.rod('cement',0x84847b,p(x,.29,z),p(x,5.84,z),.063,.042,7)
    b.rod('solid',0x707970,p(x,5.78,z),p(x-.11,6.08,z+.87),.031,.027,7)
    b.box('solid',0x687467,...p(x-.11,6.07,z+.98),.19,.12,.39,-.126)
  }
  for(const [x,z] of [[221.61,2228.32],[222.73,2228.49]]){
    for(const d of [-.31,.31])b.rod('steel',0x7d8581,p(x+d,.23,z),p(x+d,.79,z),.028,.028,7)
    b.rod('steel',0x7d8581,p(x-.31,.79,z),p(x+.31,.79,z),.028,.028,7)
  }
  b.rod('solid',0x4b514e,p(224.13,.24,2228.26),p(224.13,.97,2228.26),.17,.20,9)
}

function pasacalleNorte72(b,T,mats){
  const material='pasacalleNorte72',x=198.5
  if(!mats[material]&&typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=1024
    canvas.height=128
    const g=canvas.getContext('2d')
    g.fillStyle='#df7836'
    g.fillRect(0,0,1024,128)
    g.fillStyle='#252722'
    g.font='900 102px Arial, sans-serif'
    g.textAlign='center'
    g.textBaseline='middle'
    g.fillText('AL NORTE',508,64,686)
    g.beginPath()
    g.moveTo(815,52);g.lineTo(911,52);g.lineTo(911,29);g.lineTo(972,64)
    g.lineTo(911,99);g.lineTo(911,76);g.lineTo(815,76);g.fill()
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    mats[material]=new T.MeshBasicMaterial({map})
  }
  const z=2239.9,Z=2252.3,y=6.48,h=7.81
  const cara=[[x,y,z],[x,h,z],[x,h,Z],[x,y,Z]]
  if(mats[material])
    b.face(material,cara,0xffffff,[1,0,1,1,0,1,0,0])
  const dorso=[[x-.006,y,Z],[x-.006,h,Z],[x-.006,h,z],[x-.006,y,z]]
  b.face(mats[material]?material:'solid',dorso,mats[material]?0xffffff:0xe5a156,[1,0,1,1,0,1,0,0])
  for(const y of [6.50,7.73])
    b.rod('solid',0x6a6e66,[x,y-.04,2231.7],[x,y+.02,2260.6],.015,.015,5)
  for(const z of [2231.7,2260.6])
    b.rod('solid',0x666b61,[x,.22,z],[x,7.78,z],.068,.047,8)
}

function cruceTrece72(b,n,T,mats){
  const clave='OficinasTrece72'
  if(!mats[clave]&&typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=768
    canvas.height=160
    const g=canvas.getContext('2d')
    g.fillStyle='#2e4c78'
    g.fillRect(0,0,768,160)
    g.fillStyle='#f0f1e9'
    g.font='700 98px Arial, sans-serif'
    g.textAlign='center'
    g.textBaseline='middle'
    g.fillText('OFICINAS',384,82,701)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map})
  }
  const z=2269.88
  b.box('solid',0x2e4c78,179.58,3.86,z+.014,11.29,.75,.14,-.014)
  if(mats[clave])b.face(clave,[[173.95,3.55,z-.085],[173.95,4.13,z-.085],[185.21,4.13,z+.07],[185.21,3.55,z+.07]],0xffffff,
    [1,0,1,1,0,1,0,0])
  const p=(x,z,y)=>[x,y,z+.129*(x-172.0)]
  const acceso='ingresoResidentesTrece72'
  if(!mats[acceso]&&typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=512
    canvas.height=236
    const g=canvas.getContext('2d')
    g.fillStyle='#cd8a50'
    g.fillRect(0,0,512,236)
    g.fillStyle='#27281e'
    g.textAlign='center'
    g.textBaseline='middle'
    g.font='bold 52px Arial, sans-serif'
    g.fillText('INGRESO EXCLUSIVO',256,51,412)
    g.font='bold 46px Arial, sans-serif'
    g.fillText('A RESIDENTES Y',256,115,414)
    g.fillText('COMERCIANTES',256,191,452)
    const mapa=new T.CanvasTexture(canvas)
    mapa.colorSpace=T.SRGBColorSpace
    mapa.anisotropy=4
    mats[acceso]=new T.MeshBasicMaterial({map:mapa})
  }
  b.box('solid',0xc58b4a,...p(184.4,2224.30,.70),1.47,.68,.081,-.129)
  for(const x of [184.10,184.70])b.rod('solid',0x696d61,p(x,2224.30,.16),p(x,2224.30,.37),.023,.023,7)
  const P=(x,y)=>p(x,2224.356,y)
  if(mats[acceso]){
    const frente=[P(185.10,.375),P(185.10,1.025),P(183.70,1.025),P(183.70,.375)]
    b.face(acceso,frente,0xffffff,[1,0,1,1,0,1,0,0])
  }
  if(n===2){
    const x=174.1,z=2223.65
    b.rod('solid',0x6e7369,p(x,z,.21),p(x,z,2.26),.026,.022,6)
    b.box('solid',0x8a8980,...p(x,z,.58),.83,.63,.60,-.129)
    for(let j=0;j<12;j++){
      const a=j*Math.PI/6,e=a+Math.PI/6
      const q=t=>p(x+.92*Math.cos(t),z+.87*Math.sin(t),1.97)
      b.face('solid',[p(x,z,2.31),q(e),q(a)],0x9d4948)
    }
    b.box('solid',0xc58b4a,...p(181.3,2224.3,.55),.85,.44,.21,-.129)
  }
}

function torresPedagogicaSur72(b,[id,pisos,,ring],n,altura,T,mats){
  const digital=id===1775247166,vidrio=digital||id===1110843337,grupo=[2024915675,292825571,46197125,686431248,612595920].includes(id),esquinaAlta=id===686431248
  const cotas=ring.map(p=>altura(...p)),base=(Math.max(...cotas)+Math.min(...cotas))*.5
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const material=vidrio?'cement':'clay',muro=vidrio?0x9baba7:grupo?0xcc9274:0xb98870
  const paso=3.29,alto=pisos*paso+.41
  for(let i=0;i<ring.length;i++){
    const f=alzado(b,altura,ring,i,signo,base),{largo:l,paño,relieve}=f
    if(l<.08)continue
    const avenida=i===0||i===1||i===2
    if(vidrio){
      paño('solid',0x5c6f70,0,l,-.33,alto)
      const divisiones=Math.max(1,Math.round(l/2.39))
      for(let k=0;k<pisos;k++){
        const y=.34+k*paso
        paño('glass',digital?0x4d616a:0x527483,.055,l-.055,y+.24,y+paso-.21,.038)
        paño(material,0x96a29d,0,l,y-.112,y+.11,.054)
        for(let j=0;j<=divisiones;j++){
          const x=Math.min(l-.05,Math.max(.054,l*j/divisiones))
          paño('solid',0x839290,x-.027,x+.027,y+.093,y+paso-.114,.069)
        }
      }
      relieve(material,muro,0,l,alto-.17,alto+.29,-.05,.19)
      if(digital&&i===0){
        const a=l*.15,e=l*.85,y=alto-1.87,h=alto-.31
        paño('solid',0x29343a,a-.058,e+.060,y-.08,h+.077,.18)
        const rótulo=artePedagogicaOeste72(T,mats,'digitalWare72')
        const P=(s,y)=>f.p(s,y,.198)
        if(rótulo)f.cara(rótulo,0xffffff,[P(a,y),P(a,h),P(e,h),P(e,y)],[1,0,1,1,0,1,0,0])
      }
      continue
    }
    paño(material,muro,0,l,-.35,alto)
    if(l<1.6)continue
    const d=avenida&&(!grupo||esquinaAlta)?Math.min(l*.28,3.15):.20
    if(avenida&&(!grupo||esquinaAlta)&&l>4){
      paño('glass',esquinaAlta?0x425862:0x556f77,.25,d,.52,alto-.55,.035)
      if(n===2)
        for(let x=.62;x<d-.16;x+=.69)paño('solid',0x939c97,x-.031,x+.031,.58,alto-.57,.068)
      for(let y=.69;y<alto-.6;y+=paso)
        paño('solid',0x949d97,.25,d,y,y+.075,.060)
    }
    if(grupo&&l>5){
      const módulos=Math.max(1,Math.round(l/4.1)),w=l/módulos
      for(let j=0;j<módulos;j++){
        const a=(j+.13)*w,e=(j+.88)*w
        paño('glass',0x4b5f5b,a,e,.32,2.74,.081)
        relieve('solid',0x6c7473,a-.06,e+.06,2.65,2.88,.069,.49)
        if(n===2)paño('solid',0x6b746e,(a+e)*.5-.028,(a+e)*.5+.028,.35,2.66,.093)
      }
    }
    const a=d+.22,e=l-.18,M=Math.max(1,Math.round((e-a)/3.23)),w=(e-a)/M
    for(let k=grupo?1:0;k<pisos;k++){
      const y=.99+k*paso
      if((esquinaAlta||id===612595920)&&l>5.1){
        paño('glass',0x536461,.22,l-.19,y,y+1.75,.043)
        paño('clay',muro,0,l,y-.39,y-.052,.069)
        for(let j=.40;j<l-.22;j+=n===2?1.57:3.15)
          paño('solid',0x646963,j-.025,j+.025,y,y+1.75,.061)
        continue
      }
      for(let j=0;j<M;j++){
        const x=a+(j+.15)*w,X=a+(j+.83)*w
        paño('solid',0x5a5149,x-.052,X+.052,y-.065,y+1.83,.027)
        paño('glass',0x53625f,x,X,y,y+1.76,.045)
        if(n===2)paño('solid',0x565d55,(x+X)*.5-.025,(x+X)*.5+.025,y,y+1.76,.059)
      }
    }
    relieve(material,muro,0,l,alto-.20,alto+.13,-.04,.17)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>[ring[i][0],alto+base-altura(...ring[i]),ring[i][1]]),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x95998f)
  }
  if(vidrio&&!digital){
    for(const [x,z,w,l] of [[312.13,2314.4,3.16,6.3],[314.74,2320.7,4.08,2.52]]){
      const h=alto+base-altura(x,z)
      b.box('cement',0xd4d7cd,x,h+.95,z,w+1.15,1.78,l+.68,.128)
      b.box('solid',0xa0a99f,x,h+1.92,z,w+1.32,.16,l+.81,.128)
    }
  }else if(esquinaAlta){
    for(const [x,z,w,l,h] of [[231.9,2288.8,12.8,8.8,1.48],[240.4,2295.8,7.3,5.5,.87]]){
      const y=alto+base-altura(x,z)
      b.box('clay',muro,x,y+h*.50,z,w,h,l,-.13)
      b.box('cement',0xa29f94,x,y+h+.09,z,w+.17,.16,l+.16,-.13)
    }
  }else if(id===2024915675){
    const x=255.6,z=2284.01,y=alto+base-altura(x,z)
    b.box('glass',0x596f70,x,y+1.14,z,12.2,2.26,6.43,-.125)
    b.box('solid',0x525b56,x,y+2.35,z,12.84,.21,6.98,-.125)
  }else if(id===232679307){
    const x=292.9,z=2288.8,h=alto+base-altura(x,z)
    b.box('glass',0x66848c,x,h+1.21,z,11.2,2.52,6.48,-.13)
    b.box('cement',0x969f99,x,h+2.49,z,11.35,.16,6.68,-.13)
  }
}

function casaTejaPedagogica72(b,[,,,ring],n,altura,T,mats){
  const arcilla=0xb58870,alto=6.41
  const cotas=ring.map(v=>altura(...v)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const forma=ring.map(v=>new T.Vector2(...v)),signo=Math.sign(T.ShapeUtils.area(forma))
  const limites=[0,1].map(i=>[Math.min(...ring.map(v=>v[i])),Math.max(...ring.map(v=>v[i]))])
  const [X,Z]=limites.map(([a,e])=>e-a),i=X<Z?0:1,[a,e]=limites[i],centro=(a+e)*.5
  const techo=x=>alto+1.52*Math.max(0,1-Math.abs(x-centro)/((e-a)*.5))
  const P=([x,z])=>[x,techo(i===0?x:z)+base-altura(x,z),z]
  const material=mats.tejaUsaquen?'tejaUsaquen':'solid'
  for(let j=0;j<ring.length;j++){
    const f=alzado(b,altura,ring,j,signo,base),{largo:l,paño,relieve}=f
    if(l<.064)continue
    paño('clay',arcilla,0,l,-.31,alto)
    const q=ring[j],p=ring[(j+1)%ring.length]
    const medios=(q[i]<centro)!==(p[i]<centro)?[0,(centro-q[i])/(p[i]-q[i]),1]:[0,1]
    for(let s=1;s<medios.length;s++){
      const a=medios[s-1],e=medios[s]
      if(e-a<.0001)continue
      const h=techo(q[i]+(p[i]-q[i])*a),H=techo(q[i]+(p[i]-q[i])*e)
      const vértices=[f.p(l*a,alto,0),f.p(l*a,h,0),f.p(l*e,H,0),f.p(l*e,alto,0)]
      if(h<=alto+.001)vértices.splice(1,1)
      if(H<=alto+.001)vértices.splice(-1,1)
      if(vértices.length>2)f.cara('clay',arcilla,vértices)
    }
    if(l<2.3)continue
    const M=Math.max(1,Math.round(l/4.4)),w=l/M
    for(const y of [.75,3.76])for(let k=0;k<M;k++){
      const a=w*(k+.18),e=w*(k+.82)
      paño('solid',0x625349,a-.08,e+.07,y-.071,y+1.43,.023)
      paño('glass',0x55615b,a,e,y,y+1.36,.039)
      if(n===2)relieve('cement',0xa6a095,a-.11,e+.11,y-.08,y+.003,.018,.145)
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const p=tri.map(j=>ring[j])
    for(const signo of [-1,1]){
      const parte=[]
      for(let k=0;k<3;k++){
        const a=p[k],e=p[(k+1)%3],fa=signo*(a[i]-centro),fe=signo*(e[i]-centro)
        if(fa>=0)parte.push(a)
        if(fa*fe<0){
          const t=fa/(fa-fe)
          parte.push([a[0]+(e[0]-a[0])*t,a[1]+(e[1]-a[1])*t])
        }
      }
      if(parte.length<3)continue
      const [a,e,c]=parte
      if((e[1]-a[1])*(c[0]-a[0])<(e[0]-a[0])*(c[1]-a[1]))parte.reverse()
      for(let j=1;j<parte.length-1;j++){
        const puntos=[parte[0],parte[j],parte[j+1]]
        b.face(material,puntos.map(P),0xae755a,puntos.flatMap(([x,z])=>[x/1.8,z/1.8]))
      }
    }
  }
}

function ajustesBordilloPedagogica72(b,n){
  const P=(x,z,y)=>[x,y,z+.1235*(x-326)]
  for(let j=0;j<18;j++){
    const x=315.1+j*.59,e=x+.56
    b.face('solid',[P(e,2246.34,.104),P(e,2246.34,.298),P(x,2246.34,.298),P(x,2246.34,.104)],
      j%2?0x484a44:0xd4aa4b)
  }
  for(const [a,e] of [[305.4,320.2],[320.2,337.3],[337.3,352.76]]){
    b.face('paint',[P(a,2256.66,.119),P(e,2256.66,.119),P(e,2256.55,.119),P(a,2256.55,.119)],0xd1ad40)
    b.face('pavers',[P(a,2257.09,.310),P(e,2257.09,.310),P(e,2256.88,.31),P(a,2256.88,.310)],
      0xaf866d,[0,0,(e-a)*.68,0,(e-a)*.68,.17,0,.17])
  }
  if(n!==2)return
  for(const [x,z] of [[306.1,2241.2],[309.0,2241.1]]){
    b.box('solid',0x414a48,...P(x,z,.61),1.09,.17,.34,.12)
    for(const d of [-.47,.47])
      b.rod('solid',0x373c3a,P(x+d,z-.13,.47),P(x+d,z+.12,.47),.172,.170,10)
    b.rod('solid',0x81877e,P(x+.42,z,.57),P(x+.64,z,.92),.032,.024,7)
  }
}

function refugioPedagogica72(b,n){
  const P=(x,z,y)=>[x,y,z+.124*(x-348)]
  const z=2249.12,a=345.35,e=351.39
  b.box('cement',0xc0bfb1,...P((a+e)*.5,z,.305),e-a+.06,.08,1.30,-.124)
  b.box('solid',0x59727e,...P((a+e)*.5,z,2.68),e-a,.069,1.18,-.124)
  b.box('solid',0x326385,...P((a+e)*.5,z+.58,2.61),e-a,.18,.06,-.124)
  for(const x of [a+.11,348.32,e-.11]){
    b.rod('solid',0x4e615e,P(x,z-.49,.34),P(x,z-.49,2.64),.041,.038,8)
    b.rod('solid',0x4e615e,P(x,z-.49,2.63),P(x,z+.51,2.66),.036,.033,7)
  }
  b.face('glass',[P(e-.10,z-.46,.63),P(e-.10,z-.46,2.49),P(a+.12,z-.46,2.49),P(a+.12,z-.46,.63)],0x74847d)
  b.box('solid',0x686e63,...P(348.11,z-.17,.73),3.13,.085,.393,-.124)
  for(const x of [346.92,349.32])b.box('solid',0x646b62,...P(x,z-.17,.47),.14,.46,.33,-.124)
  if(n!==2)return
  b.box('solid',0x4c5b57,...P(a+.61,z-.422,1.69),.81,1.52,.077,-.124)
  b.box('solid',0xb9b2a0,...P(a+.61,z-.38,1.69),.73,1.37,.019,-.124)
  const x=e+.60,Z=z+.28
  b.rod('solid',0x8c9389,P(x,Z,.28),P(x,Z,3.10),.042,.039,7)
  b.box('solid',0x276096,...P(x,Z,2.76),.57,.70,.045,-.124)
  b.face('follaje',[P(x-.275,Z+.031,2.42),P(x+.275,Z+.031,2.42),P(x+.275,Z+.031,3.10),P(x-.275,Z+.031,3.10)],
    0xffffff,[816/1024,82/1024,1015/1024,82/1024,1015/1024,311/1024,816/1024,311/1024])
  b.rod('solid',0x777e75,P(a-.36,z+.23,.30),P(a-.36,z+.23,.98),.172,.192,10)
  b.rod('solid',0x4b5149,P(a-.36,z+.23,.98),P(a-.36,z+.23,1.035),.207,.201,10)
}

function mobiliarioMuralOeste72(b,n){
  for(const [x,z] of [[214.34,2228.70],[225.17,2229.77],[232.65,2230.82]]){
    b.box('cement',0xa8a99f,x,.49,z,1.80,.19,.55,-.123)
    b.box('solid',0x836748,x,.61,z,1.73,.075,.46,-.123)
    for(const d of [-.61,.61])b.box('cement',0x9d9d93,x+d,.36,z,.19,.27,.42,-.123)
  }
  const x=229.16,z=2249.31
  b.box('cement',0x777d72,x,1.26,z,1.24,2.22,.91,-.12)
  b.box('cement',0x8b8f82,x,2.43,z,1.34,.16,.99,-.12)
  for(let i=0;i<19;i++){
    const y=.20+.102*i,a=-.56+.196*Math.sin(i*2.41),w=.37+.25*Math.cos(i*1.71)**2
    const c=[0xb45281,0xb3a466,0x598398,0x875b87,0x829972,0xd3b5a4][i%6]
    const P=(s,y)=>[x+s,y,z-.476+.123*s]
    const v=[P(a,y),P(a+.07,y+.63),P(a+w,y+.72),P(a+w-.11,y+.11)]
    b.face('solid',v,c)
    b.face('solid',[...v].reverse(),c)
  }
  const extremo=[224.9,2253.10],origen=[213.92,2243.16]
  const ux=extremo[0]-origen[0],uz=extremo[1]-origen[1],l=Math.hypot(ux,uz)
  const p=(s,d)=>[origen[0]+s*ux-d*uz/l,.281,origen[1]+s*uz+d*ux/l]
  b.face('pavers',[p(0,1.08),p(1,1.08),p(1,-1.08),p(0,-1.08)],0xb69380,
    [0,0,l*.58,0,l*.58,1.25,0,1.25])
  const carril=x=>2246.09+.124*(x-222)
  for(const [a,e] of [[204.6,217.8],[218.23,231.42],[231.62,245.15]])
    b.face('paint',[[a,.125,carril(a)+.092],[e,.125,carril(e)+.092],[e,.125,carril(e)],[a,.125,carril(a)]],0xd4b14d)
  if(n!==2)return
  const sx=218.92,sz=2249.12
  b.rod('steel',0x737b70,[sx,.23,sz],[sx,2.56,sz],.031,.030,7)
  const señal=[[sx-.26,2.31,sz-.042],[sx,2.56,sz-.042],[sx+.26,2.31,sz-.042],[sx,2.05,sz-.042]]
  b.face('solid',señal,0xd4ae4b)
  b.face('solid',[...señal].reverse(),0xd4ae4b)
  for(const x of [199.64,201.23,202.84]){
    b.box('solid',0xb75e43,x,.43,carril(x)+.64,1.24,.53,.34,-.124)
    b.box('solid',0xd0c5a8,x,.65,carril(x)+.64,1.22,.065,.36,-.124)
  }
  const X=210.34,Z=2228.28
  b.rod('solid',0x616c63,[X,.24,Z],[X,2.43,Z],.031,.026,8)
  for(let j=0;j<12;j++){
    const a=j*Math.PI/6,e=(j+1)*Math.PI/6
    const Q=t=>[X+.79*Math.cos(t),2.19,Z+.79*Math.sin(t)]
    b.face('solid',[[X,2.47,Z],Q(e),Q(a)],j%2?0xb99a76:0x8b5f7c)
  }
}

function ensancheMural72(b,n,T,mats){
  const P=(x,z,y)=>[x,y,z+.133*(x-176.5)]
  if(n!==2)return
  for(let j=0;j<7;j++){
    const x=170.45+j*1.42,z=2225.3+(j%2)*.23
    for(const dx of [-.48,.48])
      b.rod('solid',0x39403b,P(x+dx,z-.16,.467),P(x+dx,z+.16,.467),.169,.168,9)
    b.box('solid',j%3?0x535958:0x7e4444,...P(x,z,.737),.95,.23,.29,-.135)
    b.rod('solid',0x7a8175,P(x+.46,z,.53),P(x+.61,z,.95),.030,.026,7)
  }
  for(const [x,z,c] of [[239.6,2261.76,0xa34b42],[207.9,2260.22,0x668755]]){
    b.box('solid',0x776a58,...P(x,z,.56),1.04,.59,.64,-.135)
    b.rod('solid',0x687269,P(x,z,.31),P(x,z,2.41),.028,.022,7)
    for(let j=0;j<12;j++){
      const a=j*Math.PI/6,e=a+Math.PI/6
      const Q=t=>P(x+.83*Math.cos(t),z+.83*Math.sin(t),2.12)
      b.face('solid',[P(x,z,2.45),Q(e),Q(a)],c)
    }
  }
}

function pendonesCruceTrece72(b,f,T,mats){
  const {p,largo:l}=f
  const y=5.48,h=9.95
  for(const [clave,texto,fondo,tinta,fracción,ancho] of [
    ['PendonRojoTrece72','BUENVIVIR','#a04448','#f4eee7',.115,1.88],
    ['PendonApartaestudiosTrece72','APARTAESTUDIOS CON ACABADOS','#e6e2d8','#575b5b',.29,1.63],
    ['PendonConvergeTrece72','DONDE LA CIUDAD CONVERGE','#e6e2d8','#575b5b',.46,1.39],
    ['PendonAzulTrece72','APPTIVO 72','#304465','#f3eee7',.62,1.95]
  ]){
    const a=l*fracción,e=Math.min(l-.13,a+ancho)
    if(e-a<.30)continue
    if(!mats[clave]&&typeof document!=='undefined'){
      const atlas=document.createElement('canvas')
      atlas.width=220
      atlas.height=496
      const g=atlas.getContext('2d')
      g.fillStyle=fondo
      g.fillRect(0,0,220,496)
      g.fillStyle=tinta
      g.textAlign='center'
      g.textBaseline='middle'
      if(clave==='PendonRojoTrece72'){
        g.lineWidth=9
        g.strokeStyle=tinta
        g.beginPath()
        g.moveTo(51,250);g.lineTo(51,175);g.lineTo(109,123);g.lineTo(164,175);g.lineTo(164,250)
        g.closePath();g.stroke()
        g.font='800 55px Arial, sans-serif'
        g.fillText(texto,110,303,210)
      }else{
        g.translate(110,248)
        g.rotate(-Math.PI/2)
        g.font=clave==='PendonAzulTrece72'?'italic 700 73px Arial, sans-serif':'700 64px Arial, sans-serif'
        g.fillText(texto,0,0,451)
      }
      const map=new T.CanvasTexture(atlas)
      map.colorSpace=T.SRGBColorSpace
      map.anisotropy=4
      mats[clave]=new T.MeshBasicMaterial({map})
    }
    if(mats[clave])f.cara(clave,0xffffff,[p(a,y,.29),p(a,h,.29),p(e,h,.29),p(e,y,.29)],[1,0,1,1,0,1,0,0])
    b.rod('solid',0x74796f,p(a-.05,h,.282),p(e+.06,h,.282),.021,.021,7)
  }
}

function esquinaInstitucionalTrece72(b,[id,pisos,,ring],n,altura,T,mats){
  const principal=id===217609003,arcilla=0xbb8c71,techo=.40+(id===838529281?4:pisos)*3.06
  if(id===838529281)pisos=4
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const c=ring.map(p=>altura(...p)),base=(Math.max(...c)+Math.min(...c))*.5
  for(let i=0;i<ring.length;i++){
    const f=alzado(b,altura,ring,i,signo,base),{largo:l,paño,relieve,p}=f
    if(l<.07)continue
    const calle=principal?(i===2||i===3||i===4):(ring[(i+1)%ring.length][0]-ring[i][0])*signo<-1.6
    paño('clay',arcilla,0,l,-.37,techo)
    if(id===1424078537&&calle&&l>3.4){
      paño('cement',0xd7d3c6,.053,l-.051,.14,2.99,.073)
      for(const y of [3.27,6.33,9.39])relieve('cement',0xababa1,.17,l-.17,y-.14,y-.027,.07,.59)
      if(n===2)for(let s=.55;s<l-.60;s+=1.73){
        f.cara('solid',0x756b6b,[p(s,.55,.08),p(s+.27,1.29,.08),p(s+.81,1.05,.08),p(s+.98,.57,.08)])
      }
    }
    if(l<2.03)continue
    const M=Math.max(1,Math.round(l/3.02)),w=l/M
    for(let k=0;k<pisos;k++){
      const y=.78+k*3.06
      for(let j=0;j<M;j++){
        const a=w*(j+.15),e=w*(j+.85)
        if(k===0&&calle){
          paño('solid',principal?0x4e5550:0x9b5e54,a-.06,e+.06,.35,2.36,.034)
          paño(principal?'solid':'glass',principal?0x9d534d:0x546663,a,e,.50,2.11,.050)
          if(n===2&&principal)for(let x=a+.07;x<e-.04;x+=.229)
            paño('solid',0xa76966,x-.015,x+.015,.44,2.25,.059)
          if(principal&&n===2&&j%2===0){
            const c=(a+e)*.5
            for(const [d,h,w,tinta] of [[-.23,.78,.42,0xa6a295],[.034,.93,.51,0x545957],[.29,1.10,.43,0xc09a8d]])
              f.cara('solid',tinta,[p(c+d-w*.55,h,.064),p(c+d-w*.40,h+.10,.064),
                p(c+d+w*.55,h+.17,.064),p(c+d+w*.46,h+.08,.064)])
          }
        }else{
          paño('solid',principal?0xbab3a4:0x4a514f,a-.06,e+.06,y-.062,y+1.43,.035)
          paño('glass',0x55685e,a,e,y,y+1.35,.055)
          if(n===2)paño('solid',0x747972,(a+e)*.50-.026,(a+e)*.50+.026,y,y+1.35,.075)
        }
      }
    }
    relieve('clay',arcilla,0,l,techo-.31,techo+.20,-.06,.203)
    if(principal&&i===2)pendonesCruceTrece72(b,f,T,mats)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const v=tri.map(i=>[ring[i][0],techo+base-altura(...ring[i]),ring[i][1]]),[a,e,c]=v
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))v.reverse()
    b.face('cement',v,0x9a978b)
  }
  if(principal){
    for(const [x,z] of [[156.36,2210.7],[159.64,2207.66],[162.12,2203.53]]){
      const y=techo+base-altura(x,z)
      b.rod('solid',0x787e75,[x,y,z],[x,y+2.01,z],.025,.023,7)
      b.face('solid',[[x,y+1.14,z+.022],[x,y+2.00,z+.022],[x+.81,y+1.99,z-.075],[x+.81,y+1.14,z-.075]],0xa34a45)
      b.face('solid',[[x+.81,y+1.14,z-.079],[x+.81,y+1.99,z-.079],[x,y+2.00,z+.018],[x,y+1.14,z+.018]],0xa34a45)
    }
    const x=153.8,z=2209.96,y=techo+base-altura(x,z)
    b.rod('solid',0x818781,[x,y,z],[x,y+2.9,z],.038,.030,7)
    for(const h of [.87,1.47,2.06])
      b.rod('solid',0xa0a29b,[x-.41,y+h,z],[x+.47,y+h,z],.023,.023,6)
  }
}

function marcaClaraTrece72(T,mats,clave,texto,fondo){
  if(!mats[clave]&&typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=1024
    canvas.height=224
    const g=canvas.getContext('2d')
    g.fillStyle=fondo
    g.fillRect(0,0,1024,224)
    g.fillStyle='#f7f5ed'
    g.textAlign='center'
    g.textBaseline='middle'
    g.font=clave==='KuepaTrece72'?'700 182px Arial, sans-serif':'700 123px Arial, sans-serif'
    g.fillText(texto,512,111,950)
    const mapa=new T.CanvasTexture(canvas)
    mapa.colorSpace=T.SRGBColorSpace
    mapa.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map:mapa})
  }
  return mats[clave]?clave:'solid'
}

function accesoKuepaTrece72(b,T,mats,altura){
  const nombre=marcaClaraTrece72(T,mats,'KuepaTrece72','kuepa','#dc7839')
  const p=(x,y,d)=>[x,y+altura(138.7,2214.8)-altura(x,2214.65+d),2214.65+(x-138.5)*.141+d]
  for(const [a,e,y,h,d] of [[135.36,141.54,11.24,12.52,.23],[136.89,140.13,2.35,3.02,.32]]){
    if(nombre!=='solid')
      b.face(nombre,[p(e,y,d),p(e,h,d),p(a,h,d),p(a,y,d)],0xffffff,[1,0,1,1,0,1,0,0])
    else b.face('solid',[p(e,y,d),p(e,h,d),p(a,h,d),p(a,y,d)],0xdc7839)
  }
}

function bordesOccidenteTrece72(b,T,mats,altura){
  const banco=marcaClaraTrece72(T,mats,'BancoBogotaTrece72','Banco de Bogotá','#355987')
  const A=127.3,E=136.0,z=2262.99
  const p=(x,y)=>[x,y+altura(132,z)-altura(x,z),z+.128*(x-132)]
  if(banco!=='solid')
    b.face(banco,[p(A,2.64),p(A,3.40),p(E,3.40),p(E,2.64)],0xffffff,[1,0,1,1,0,1,0,0])
  const casa=[105.8,2195.52]
  b.box('cement',0xe1ddd2,casa[0],1.41,casa[1],9.11,2.46,.12,-.128)
  b.box('solid',0x737871,casa[0]+1.57,1.29,casa[1]+.269,3.30,1.91,.071,-.128)
  const x=casa[0]-.79
  const P=(s,y)=>[x+s,y,casa[1]+.07+s*.128]
  b.face('solid',[P(.48,.20),P(.48,2.43),P(-.48,2.43),P(-.48,.20)],0xa4413f)
  for(const s of [-.36,-.12,.12,.36])
    b.rod('solid',0x704847,P(s,.24),P(s,2.41),.017,.017,6)
  for(let y=.36;y<2.40;y+=.23)
    b.rod('solid',0x704847,P(-.46,y),P(.46,y),.016,.016,6)
  const lpz=marcaClaraTrece72(T,mats,'LPZTrece72','LPZ','#ccaa55')
  const X=127.26,Z=2210.15
  b.box('steel',0x787c71,X,15.51,Z,6.68,2.04,.124,-.126)
  for(const x of [X-2.36,X+2.36])
    b.rod('steel',0x787c71,[x,12.73,Z-.10],[x,15.02,Z-.10],.043,.035,7)
  const Q=(s,y)=>[X+s,y,Z+.075+s*.127]
  if(lpz!=='solid')
    b.face(lpz,[Q(3.26,14.55),Q(3.26,16.47),Q(-3.26,16.47),Q(-3.26,14.55)],0xffffff,[1,0,1,1,0,1,0,0])
}

function torreTreceSur72(b,[id,pisosCatastro,,ring],n,altura,T,mats){
  const esbelta=id===612595920,pisos=esbelta?13:pisosCatastro,paso=3.20,techo=.41+pisos*paso
  const c=ring.map(p=>altura(...p)),base=(Math.max(...c)+Math.min(...c))*.5
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma)),arcilla=0xb68973
  for(let i=0;i<ring.length;i++){
    const f=alzado(b,altura,ring,i,signo,base),{largo:l,paño,relieve,p}=f
    if(l<.06)continue
    const xSiguiente=ring[(i+1)%ring.length][0]
    const calle=-(xSiguiente-ring[i][0])*signo/l<-.55
    const techoBajo=esbelta?3.41:6.42
    paño('clay',arcilla,0,l,-.32,techo)
    if(l<2.3)continue
    const a=.14,w=l-.29
    paño('glass',0x516660,a,l-.14,.35,techoBajo-.31,.039)
    if(n===2)for(let x=.21;x<l-.14;x+=1.38)
      paño('solid',0x687169,x-.028,x+.028,.38,techoBajo-.32,.052)
    for(let k=esbelta?1:2;k<pisos;k++){
      const y=k*paso+.66
      paño('glass',0x546461,.20,l-.20,y,y+1.78,calle?.083:.042)
      paño('clay',arcilla,.05,l-.04,y-.32,y-.025,calle?.112:.06)
      if(n===2)for(let x=.25;x<l-.26;x+=1.57)
        paño('solid',0x788076,x-.023,x+.023,y,y+1.78,calle?.097:.055)
    }
    if(esbelta&&calle&&l>3.1){
      const a=l*.38,e=l*.62
      f.relieve('glass',0x4e7167,a,e,3.95,techo-.68,.08,.246)
      if(n===2)for(let y=4.05;y<techo-.70;y+=3.20)paño('solid',0x6d897e,a,e,y,y+.083,.254)
    }
    if(!esbelta&&calle&&w>12){
      const inicio=.12,fin=l-.12
      const F=(s,y)=>p(s,y,.71)
      relieve('solid',0x566865,inicio,fin,5.97,6.29,.05,.60)
      relieve('glass',0x576863,.18,l-.18,.34,3.14,.057,.65)
      const a=l*.51,e=l*.89,y=3.18,h=4.43,color=0xa23438
      const material=artePedagogicaOeste72(T,mats,'OlimpicaTrece72')
      relieve('solid',color,a,e,y,h,.04,.64)
      if(material)f.cara(material,0xffffff,[F(a,y),F(a,h),F(e,h),F(e,y)],[1,0,1,1,0,1,0,0])
    }
    if(!esbelta&&calle&&w>1.4){
      for(let k=0;k<3;k++){
        const s=l-.97+k*.26,e=s+.28,d=.20+.085*k
        const v=[p(s,.31,d),p(s,techo-.27,d),p(e,techo-.27,d+.105),p(e,.31,d+.105)]
        f.cara('clay',arcilla,v)
      }
    }
    relieve(esbelta?'cement':'clay',esbelta?0xc4c5ba:arcilla,0,l,techo-.27,techo+.11,-.12,.19)
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const pts=tri.map(i=>[ring[i][0],techo+base-altura(...ring[i]),ring[i][1]]),[a,e,c]=pts
    if((e[2]-a[2])*(c[0]-a[0])<(e[0]-a[0])*(c[2]-a[2]))pts.reverse()
    b.face('cement',pts,0x92968b)
  }
  if(esbelta){
    const x=178.22,z=2283.0,y=techo+base-altura(x,z)
    for(const X of [x-3.25,x+3.25])b.box('clay',arcilla,X,y+1.15,z,1.03,2.40,5.81,.13)
    b.box('clay',arcilla,x,y+2.41,z,7.51,.47,5.88,.13)
  }
}

function localesYDesvioTrece72(b,n,T,mats){
  const clave='GiocondaTrece72'
  if(!mats[clave]&&typeof document!=='undefined'){
    const atlas=document.createElement('canvas')
    atlas.width=768
    atlas.height=160
    const g=atlas.getContext('2d')
    g.fillStyle='#b7c6a4';g.fillRect(0,0,768,160)
    g.font='600 102px Georgia, serif'
    g.fillStyle='#435a4a'
    g.textAlign='center'
    g.textBaseline='middle'
    g.fillText('Gioconda',384,84,680)
    const mapa=new T.CanvasTexture(atlas)
    mapa.colorSpace=T.SRGBColorSpace
    mats[clave]=new T.MeshBasicMaterial({map:mapa})
  }
  const Q=(x,y)=>[x,y,2271.41+.125*(x-224.8)]
  if(mats[clave])b.face(clave,[Q(221.8,2.55),Q(221.8,3.30),Q(227.6,3.30),Q(227.6,2.55)],0xffffff,
    [1,0,1,1,0,1,0,0])
  const P=(x,z,y)=>[x,y,z+.124*(x-184)]
  if(n===2){
    const x=180.71,z=2260.71
    b.rod('solid',0x5a6f6c,P(x,z,.23),P(x,z,2.47),.031,.025,7)
    for(let j=0;j<10;j++){
      const a=j*Math.PI/5,e=a+Math.PI/5
      const Q=t=>P(x+.98*Math.cos(t),z+.84*Math.sin(t),2.14)
      b.face('solid',[P(x,z,2.51),Q(e),Q(a)],j%2?0x55548a:0x3d6190)
    }
  }
  for(const [a,e] of [[171.2,182.97],[191.06,204.1]]){
    for(const y of [.38,1.25])b.rod('solid',0x567564,P(a,2261.39,y),P(e,2261.39,y),.025,.025,7)
    for(let x=a+.11;x<e-.10;x+=n===2?.24:.44)
      b.rod('solid',0x567564,P(x,2261.39,.26),P(x,2261.39,1.26),.015,.015,6)
    for(let x=a+.13;x<e-1.3;x+=1.72){
      b.box('solid',0xb86446,...P(x+.61,2260.48,.40),1.18,.57,.36,-.124)
      b.box('solid',0xd4ccbd,...P(x+.61,2260.48,.705),1.19,.083,.38,-.124)
    }
  }
  if(typeof document!=='undefined'){
    for(const [material,texto,subtitulo,fondo,ancho] of [
      ['pasoPeatonalTrece72','PASO PEATONAL POR','SENDERO CRA 15  →','#dc8d46',768],
      ['desvioTrece72','DESVÍO','→','#dcb04e',384]
    ]){
      if(mats[material])continue
      const atlas=document.createElement('canvas')
      atlas.width=ancho
      atlas.height=192
      const g=atlas.getContext('2d')
      g.fillStyle=fondo
      g.fillRect(0,0,ancho,192)
      g.fillStyle=material==='desvioTrece72'?'#a33d36':'#2e322c'
      g.font='700 70px Arial, sans-serif'
      g.textAlign='center'
      g.textBaseline='middle'
      g.fillText(texto,ancho/2,57,ancho*.9)
      g.fillStyle='#2e322c'
      g.fillText(subtitulo,ancho/2,139,ancho*.9)
      const map=new T.CanvasTexture(atlas)
      map.colorSpace=T.SRGBColorSpace
      map.anisotropy=4
      mats[material]=new T.MeshBasicMaterial({map})
    }
  }
  for(const [clave,a,e,z,y,h,lado] of [
    ['pasoPeatonalTrece72',174.15,179.64,2260.16,.52,1.77,1],
    ['desvioTrece72',182.73,183.69,2230.258,.66,1.066,-1]
  ]){
    if(!mats[clave])continue
    const frente=[P(a,z,y),P(a,z,h),P(e,z,h),P(e,z,y)]
    b.face(clave,lado>0?frente:frente.reverse(),0xffffff,[1,0,1,1,0,1,0,0])
  }
  if(n!==2)return
  b.rod('cement',0x7e8479,P(186.6,2233.6,.109),P(186.6,2233.6,.126),.282,.282,16)
  for(const [x,z,d] of [[173.12,2228.03,1],[187.45,2227.24,-1],[177.94,2260.1,1]]){
    b.rod('solid',0xba9e4b,P(x,z,.21),P(x,z,4.98),.057,.038,8)
    b.rod('solid',0xba9e4b,P(x,z,4.95),P(x+d*1.62,z,5.16),.041,.030,8)
    b.box('solid',0x4c514a,...P(x+d*1.58,z,4.74),.245,.77,.224)
  }
  for(const x of [170.62,171.66,173.12,176.54]){
    b.rod('solid',0xd0ab45,P(x,2228.62,.28),P(x,2228.62,.97),.073,.071,8)
    b.rod('solid',0x515044,P(x,2228.62,.55),P(x,2228.62,.66),.075,.075,8)
  }
  const x=183.21,z=2230.17
  b.box('solid',0xd8ac52,...P(x,z,.86),.96,.40,.103,-.124)
}

function vallaYObraTrece72(b,n){
  const p=(x,y)=>[x,y,2225.33+.13*(x-178.30)]
  for(const [a,e] of [[173.8,177.1],[182.4,185.7]]){
    for(let x=a;x<e+.08;x+=1.09)b.rod('solid',0x697267,p(x,.16),p(x,1.39),.028,.026,7)
    for(const y of [.43,1.10])b.rod('solid',0x7c8273,p(a,y),p(e,y),.018,.018,6)
    if(n===2)for(let x=a+.11;x<e-.06;x+=.148)
      b.rod('solid',0x798475,p(x,.24),p(x,1.29),.009,.009,4)
    const v=[p(a,.86),p(a,.923),p(e,.770),p(e,.706)]
    b.face('solid',v,0xc4a13d)
    b.face('solid',[...v].reverse(),0xc4a13d)
  }
}

function vallaCubiertaTrece72(b,n){
  const x=179.37,z=2313.90,y=.43+2*2.94
  for(const d of [-2.63,2.63]){
    b.rod('steel',0x737b76,[x+d,y-.16,z],[x+d,y+3.25,z],.058,.045,8)
    b.rod('steel',0x727974,[x+d,y,z+1.44],[x+d,y+2.66,z],.048,.040,8)
  }
  b.box('solid',0x898c83,x,y+2.53,z,6.34,1.68,.16)
  if(n===2)for(let a=-2.64;a<2.69;a+=1.32)
    b.rod('steel',0x626b65,[x+a,y+1.72,z+.103],[x+a+1.31,y+3.32,z+.103],.026,.026,6)
}

function frentesOccidenteTrece72(b,n,altura,ring,T){
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.max(...cotas)+Math.min(...cotas))*.5
  for(let i=0;i<ring.length;i++){
    const f=alzado(b,altura,ring,i,signo,base),l=f.largo
    if(l<8.0)continue
    const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length]
    if((X-x)*signo>-2.0||Math.min(z,Z)<2204)continue
    const verde=0x46594f
    for(const y of [3.22,6.32,9.47,12.35])
      f.relieve('solid',verde,.06,l-.06,y,y+.27,.027,.19)
    const módulos=Math.max(2,Math.round(l/3.73))
    for(let j=0;j<=módulos;j++){
      const a=Math.max(.025,l*j/módulos-.113),e=Math.min(l-.025,l*j/módulos+.113)
      f.relieve('solid',verde,a,e,.26,12.53,.039,.222)
    }
  }
  const A=97.52,E=111.74,z=2200.09
  for(const y of [.47,1.93])b.rod('solid',0x474e45,[A,y,z],[E,y,z+.10],.022,.022,6)
  for(let x=A+.07;x<E-.08;x+=n===2?.21:.41)
    b.rod('solid',0x485045,[x,.26,z],[x,2.04,z+.10*(x-A)/(E-A)],.012,.011,5)
  for(const x of [98.06,110.86])b.box('cement',0xb6b0a0,x,1.03,z,.24,1.98,.28)
  for(const [x,X] of [[98.20,102.19],[109.2,110.69]]){
    b.box('cement',0x9e9e92,(x+X)*.5,.41,z-.049,X-x,.52,.14)
    b.box('solid',0x4e514c,(x+X)*.5,1.31,z-.082,X-x,1.28,.041)
  }
}

function medianaYAndenP28Calle72(b,n){
  const p=(x,y,d=0)=>[x,y,2235.45+.130*(x-95.40)+d]
  for(let x=88.24;x<112.34;x+=.72){
    for(const [a,e,c] of [[-.49,-.08,0xa68a7f],[-.08,.47,0xb0ada0]]){
      const v=[p(x,.229,a),p(x,.229,e),p(x+.72,.229,e),p(x+.72,.229,a)]
      b.face('pavers',v,c,[x*.7,0,x*.7,.4,(x+.72)*.7,.4,(x+.72)*.7,0])
    }
    if(n===2)for(let j=0;j<6;j++){
      const a=Math.PI*(1-j/6),e=Math.PI*(1-(j+1)/6)
      b.rod('steel',0x5a645a,p(x+.36+.36*Math.cos(a),.26+.43*Math.sin(a),-.60),
        p(x+.36+.36*Math.cos(e),.26+.43*Math.sin(e),-.60),.018,.018,5)
    }
  }
  b.box('cement',0xb0b0a6,...p(108.74,.59,1.28),1.88,.16,.46,-.13)
  b.box('cement',0xa9aaa1,...p(108.74,.88,1.47),1.88,.34,.12,-.13)
  for(const a of [108.14,109.31])b.box('cement',0x9b9d92,...p(a,.38,1.26),.16,.33,.39,-.13)
  const q=(x,y,d=0)=>[x,y,2215.63+.130*(x-99.81)+d]
  for(const x of [88.17,89.39,90.61,94.94])
    b.rod('steel',0x646a64,q(x,.20),q(x,.82),.047,.046,7)
  b.rod('solid',0x696c66,q(98.15,.25),q(98.15,.89),.23,.26,10)
  b.rod('cement',0xaaa99d,q(90.90,.21),q(90.90,5.99),.074,.047,9)
  b.rod('steel',0x737c72,q(90.90,5.95),q(90.90,6.20,1.78),.044,.030,7)
  b.box('solid',0xb6b7aa,...q(90.90,6.10,1.66),.35,.09,.35)
}

function basamentoOccidenteTrece72(b,n,altura){
  const p=(x,y,d=0)=>{
    const z=2258.10+(x-90.8)*.144+d
    return [x,y+altura(100.7,2259.72)-altura(x,z),z]
  }
  for(const [a,e,tono] of [[91.07,96.58,0x986355],[96.90,103.74,0xb2a074],[104.08,111.73,0xa38262]]){
    b.face('glass',[p(a,.41,-.037),p(a,2.57,-.037),p(e,2.57,-.037),p(e,.41,-.037)],0x566c63)
    b.face('solid',[p(a,2.56,-.031),p(a,2.85,-.031),p(e,2.85,-.031),p(e,2.56,-.031)],tono)
    if(n===2)for(let x=a+.56;x<e-.17;x+=1.02)
      b.rod('steel',0x858b80,p(x,.43,-.064),p(x,2.56,-.064),.022,.022,6)
  }
}

function detalleDeprimidoCaracas72(b,n,T,mats){
  // Eje occidental de desnivelesDatos, tramo recto de la calzada hacia el poniente.
  const eje=[[54.957,2219.727],[58.69,2220.04],[64.76,2220.76],
    [74.469,2221.902],[84.178,2223.043],[93.888,2224.185],[101.17,2225.041]]
  const pavimento=-5.5+.186
  const concreto=0xa3a39e,bloque=0x747773,junta=0x8b8e87
  for(let i=1;i<eje.length;i++){
    const [x,z]=eje[i-1],[X,Z]=eje[i],l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l
    for(const lado of [-1,1]){
      const p=(s,y,d=.0)=>[x+u*s-v*lado*(3.72-d),pavimento+y,z+v*s+u*lado*(3.72-d)]
      const paño=(m,c,a,e,y,h,d)=>{
        const cara=[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)]
        const uv=[a*.65,y*.73,a*.65,h*.73,e*.65,h*.73,e*.65,y*.73]
        b.face(m,lado>0?cara:([...cara].reverse()),c,lado>0?uv:[uv[6],uv[7],uv[4],uv[5],uv[2],uv[3],uv[0],uv[1]])
      }
      paño('cement',bloque,.035,l-.034,.47,2.56,.032)
      paño('cement',concreto,.035,l-.034,2.56,5.03,.034)
      paño('solid',0x91948d,.035,l-.034,2.54,2.60,.042)
      for(let k=0;k<5;k++){
        const y=.61+k*.393
        paño('solid',junta,.038,l-.038,y,y+.016,.041)
        if(n===2)for(let s=.46+(k%2)*.34;s<l-.085;s+=.72)
          paño('solid',junta,s,s+.016,y+.017,y+.374,.042)
      }
      for(let s=2.08;s<l-.05;s+=3.72)
        paño('solid',0x8d908a,s,s+.024,2.60,5.03,.044)
      if(lado===-1){
        b.rod('steel',0x898f87,p(.08,4.76,.095),p(l-.07,4.76,.095),.022,.022,7)
        if(n===2)for(let s=.585;s<l-.17;s+=1.72)
          paño('solid',0x6c756e,s,s+.045,4.70,4.82,.114)
        if(i===2||i===4){
          const a=l*.43,e=a+.44
          paño('solid',0x373e3c,a,e,3.59,4.10,.125)
          paño('solid',0xa8ada3,a+.038,e-.035,3.65,4.00,.136)
          for(let s=a+.065;s<e-.041;s+=.086)
            paño('solid',0x4a524e,s,s+.030,3.65,4.02,.144)
        }
      }else if(n===2){
        const s=l*.51
        const q=[p(s-.12,2.28,.081),p(s+.12,2.28,.081),p(s+.096,2.43,.081),p(s-.09,2.40,.081)]
        b.face('solid',q,0xd9dbce)
      }
    }
    const Q=(s,d,h=.029)=>[x+u*s-v*d,pavimento+h,z+v*s+u*d]
    for(const [d,color] of [[-3.27,0xe2ddd2],[3.27,0xc1a359]])
      b.face('paint',[Q(.02,d+.043),Q(l-.02,d+.043),Q(l-.02,d-.043),Q(.02,d-.043)],color)
    if(n===2){
      for(const lado of [-1,1]){
        const d=lado*3.58
        b.box('solid',0xa19986,...Q(l*.35,d,.105),.14,.08,.082,-Math.atan2(v,u))
        b.box('solid',0x9f473d,...Q(l*.35,d+lado*.004,.150),.11,.037,.069,-Math.atan2(v,u))
      }
    }
    if(i!==4||n!==2)continue
    const clave='DespacioCaracas72'
    if(!mats[clave]&&typeof document!=='undefined'){
      const atlas=document.createElement('canvas')
      atlas.width=256
      atlas.height=512
      const g=atlas.getContext('2d')
      g.fillStyle='#e5e2d4'
      g.font='700 52px Arial, sans-serif'
      g.textAlign='center'
      g.textBaseline='middle'
      g.fillText('Cl 72',128,153,220)
      g.font='700 42px Arial, sans-serif'
      g.fillText('DESPACIO',128,349,235)
      const mapa=new T.CanvasTexture(atlas)
      mapa.colorSpace=T.SRGBColorSpace
      mapa.anisotropy=4
      mats[clave]=new T.MeshBasicMaterial({map:mapa,alphaTest:.4})
    }
    if(mats[clave])b.face(clave,[Q(1.12,2.76),Q(l-1.1,2.76),Q(l-1.1,.62),Q(1.12,.62)],0xffffff,
      [1,1,1,0,0,0,0,1])
  }
}

function cubiertasCruceCaracas72(b,d,n){
  // Tomar las cotas del mismo perfil de cubierta que usa el lote base.
  const equipos=[
    [1043573774,6.31,[[50.3,2255.8],[58.2,2256.6],[64.0,2257.2],[53.1,2263.7]]],
    [427497863,6.31,[[52.6,2284.5],[60.5,2286.5],[70.2,2287.9],[76.6,2291.1]]],
    [1334472761,11.38,[[59.8,2194.4],[66.1,2195.0]]]
  ]
  for(const [id,techo,centros] of equipos){
    if(!d[1].some(p=>p[0]===id))continue
    for(const [j,[x,z]] of centros.entries()){
      if(n===1&&j%2)continue
      b.box('steel',0x797e76,x,techo+.086,z,1.64,.19,1.18,.10)
      b.box('solid',0xa4a7a0,x,techo+.457,z,1.49,.58,1.04,.10)
      if(n===2){
        b.box('steel',0x5c645e,x,techo+.765,z,.80,.08,.63,.10)
        for(const h of [-.24,0,.24])
          b.box('solid',0x9b9e96,x+h,techo+.816,z,.036,.024,.56,.10)
      }
    }
  }
  // Remate mate en el bloque de cinco plantas, visible también en la ficha vecina.
  if(d[1].some(p=>p[0]===700075767)){
    const puntos=[[14.2,16.16,2166.38],[24.93,16.16,2166.55],[23.88,16.16,2173.53],[13.75,16.16,2173.34]]
    b.face('steel',[...puntos].reverse(),0x787974,[0,0,8,0,8,1,0,1])
  }
}

function rotuloPanamericanaQuince72(b,altura,T,mats){
  if(!mats||typeof document==='undefined')return
  const clave='PanamericanaQuince72'
  if(!mats[clave]){
    const c=document.createElement('canvas')
    c.width=1536
    c.height=192
    const g=c.getContext('2d')
    g.fillStyle='#203549'
    g.fillRect(0,0,c.width,c.height)
    g.fillStyle='#eee9df'
    g.font='700 138px Arial, sans-serif'
    g.textAlign='center'
    g.textBaseline='middle'
    g.fillText('PANAMERICANA',c.width*.50,96,c.width*.91)
    const mapa=new T.CanvasTexture(c)
    mapa.colorSpace=T.SRGBColorSpace
    mapa.anisotropy=4
    mats[clave]=new T.MeshBasicMaterial({map:mapa})
  }
  const x=50.4,z=2189.2,base=altura(x,z)
  const L=Math.hypot(4.4,29.6),u=4.4/L,v=-29.6/L
  const p=(s,y)=>{
    const X=x+u*s+v*.58,Z=z+v*s-u*.58
    return [X,y+base-altura(X,Z),Z]
  }
  b.face(clave,[p(-6.18,3.31),p(-6.18,4.68),p(6.18,4.68),p(6.18,3.31)],0xffffff,
    [1,0,1,1,0,1,0,0])
}

function cubiertaNaveCaracas72(b,n){
  const x=49.62,centro=2258.31,y=6.41,a=-1.34,e=1.34
  const p=(t,s)=>[x+s,y+.63*Math.cos(t),centro+1.35*Math.sin(t)+s*.094]
  for(let k=0;k<8;k++){
    const u=a+(e-a)*k/8,v=a+(e-a)*(k+1)/8
    const cuadro=[p(u,0),p(v,0),p(v,12.01),p(u,12.01)]
    b.face('steel',cuadro,0x647b89,[0,0,0,1,7,1,7,0])
    if(n===2)b.rod('steel',0x727f83,p(u,.03),p(u,11.99),.026,.026,6)
  }
}

function crucesDeServicioCaracas72(b,d,n,altura){
  if(d[1].some(([id])=>id===700075767)){
    const A=[24.4,2179.6],E=[11.0,2177.6]
    const L=Math.hypot(E[0]-A[0],E[1]-A[1]),u=(E[0]-A[0])/L,v=(E[1]-A[1])/L
    const base=altura(...A)
    const p=(s,y,d=.104)=>{
      const x=A[0]+s*u+d*v,z=A[1]+s*v-d*u
      return [x,y+base-altura(x,z),z]
    }
    const panel=(m,c,a,e,y,h)=>{
      const d=m==='steel'?.153:m==='clay'?.104:.134
      b.face(m,[p(a,y,d),p(a,h,d),p(e,h,d),p(e,y,d)],c,
        m==='clay'?[a*.45,y*.45,a*.45,h*.45,e*.45,h*.45,e*.45,y*.45]:undefined)
    }
    panel('clay',0xa66851,.12,L-.11,.25,3.16)
    panel('solid',0x49675d,.12,L-.11,.17,2.25)
    for(const [a,e] of [[.32,3.83],[4.06,7.94],[8.12,L-.28]]){
      panel('steel',0x64736a,a,e,.31,2.09)
      if(n===2)for(let s=a+.08;s<e-.08;s+=.20)
        panel('solid',0x586860,s,s+.022,.31,2.09)
    }
    panel('solid',0x77847b,.12,L-.11,2.22,2.29)
    const suelo=(s,d)=>{const [x,,z]=p(s,0,d);return [x,.198,z]}
    for(const [a,e,c] of [[.32,4.1,0x9a776f],[4.1,4.36,0xa9a49a],[4.36,9.38,0x9c7a72],
      [9.38,9.68,0xa9a49a],[9.68,L-.29,0x9a776f]]){
      b.face('pavers',[suelo(a,-.22),suelo(e,-.22),suelo(e,-1.05),suelo(a,-1.05)].reverse(),c,
        [a*.65,0,e*.65,0,e*.65,.60,a*.65,.60])
    }
  }
  for(const [x,z] of [[26.35,2217.15],[-21.55,2220.85]]){
    b.rod('cement',0x9c9b92,[x,.142,z],[x,.173,z],.31,.31,16)
    b.rod('solid',0x686e67,[x,.173,z],[x,.184,z],.248,.248,16)
    if(n===2)for(const k of [-.13,0,.13])
      b.rod('steel',0x898e85,[x-.081,.186,z+k],[x+.082,.186,z+k],.011,.011,5)
  }
}

function edificioSurCaracas72(b,n,altura,T,[,,,ring]){
  const forma=ring.map(p=>new T.Vector2(...p)),signo=Math.sign(T.ShapeUtils.area(forma))
  const cotas=ring.map(p=>altura(...p)),base=(Math.min(...cotas)+Math.max(...cotas))*.5
  const ladrillo=0x916150,paso=3.04,techo=paso*5
  for(let i=0;i<ring.length;i++){
    const {largo,paño,relieve}=alzado(b,altura,ring,i,signo,base)
    paño('brick',ladrillo,0,largo,-.34,techo)
    if(largo<2)continue
    const módulos=Math.max(2,Math.round(largo/2.65))
    for(let f=1;f<5;f++){
      const y=f*paso
      paño('solid',0x535550,.19,largo-.19,y+.70,y+2.33,.018)
      for(let m=0;m<módulos;m++){
        const a=largo*m/módulos+.19,e=largo*(m+1)/módulos-.115
        if(e>a)paño('glass',0x68767a,a,e,y+.77,y+2.28,.032)
      }
      if(n===2)paño('steel',0x87877f,.19,largo-.19,y+.70,y+.736,.058)
    }
    relieve('brick',ladrillo,.02,largo-.02,techo-.19,techo+.07,.013,.11)
    if(i===1||i===2){
      paño('glass',0x5c6d6b,largo*.12,largo*.87,.42,2.31,.037)
      paño('solid',i===1?0x5a627e:0x9a4c44,largo*.12,largo*.87,2.31,2.83,.047)
      for(let j=1;j<módulos;j++){
        const a=largo*.12+largo*.75*j/módulos
        paño('steel',0x868379,a,a+.052,.45,2.33,.056)
      }
    }
  }
  for(const tri of T.ShapeUtils.triangulateShape(forma,[])){
    const p=tri.map(i=>{const [x,z]=ring[i];return [x,techo+base-altura(x,z),z]})
    const [a,c,e]=p
    if((c[2]-a[2])*(e[0]-a[0])<(c[0]-a[0])*(e[2]-a[2]))p.reverse()
    b.face('cement',p,0x8e8276)
  }
}

export function detalle({b,t,d,n,altura,T,mats}) {
  if(n&&t.id==='0_9'){
    detalleDeprimidoCaracas72(b,n,T,mats)
    if(d[bloqueSurCaracas72])edificioSurCaracas72(b,n,altura,T,d[bloqueSurCaracas72])
    cubiertasCruceCaracas72(b,d,n)
    crucesDeServicioCaracas72(b,d,n,altura)
    if(d[1].some(([id])=>id===1334472761))rotuloPanamericanaQuince72(b,altura,T,mats)
    if(d[1].some(([id])=>id===1043573774))cubiertaNaveCaracas72(b,n)
  }
  if(n&&t.id==='0_9'){
    const frente=d[1].find(([id])=>id===852048679)
    if(frente){
      frentesOccidenteTrece72(b,n,altura,frente[3],T)
      medianaYAndenP28Calle72(b,n)
    }
    if(d[1].some(([id])=>id===124189692))basamentoOccidenteTrece72(b,n,altura)
  }

  if(n&&(t.id==='1_9'||t.id==='2_9'))cruceOnce72(b,n,t.id)
  if(n&&t.id==='1_9'&&d[prediosCruceTrece72]?.some(([id])=>id===217609003))vallaYObraTrece72(b,n)
  if(n&&t.id==='1_10'&&d[1].some(([id])=>id===1102704737))vallaCubiertaTrece72(b,n)
  if(n&&d[institucionalOnce72]){
    edificioOnce72(b,d[institucionalOnce72],altura,n,T)
    bordeInstitucionalOnce72(b,n)
    pabellonPedagogica72(b,n,T,mats)
    hitoYMuralPedagogica72(b,n,T,mats,altura,d[predioMuralPedagogica72])
    if(d[predioMuralPedagogica72]){
      plazoletaOccidentalPedagogica72(b,n)
      mobiliarioMuralOeste72(b,n)
      ensancheMural72(b,n,T,mats)
      pasacalleNorte72(b,T,mats)
      if(d[prediosCruceTrece72]?.some(([id])=>id===838529281))cruceTrece72(b,n,T,mats)
      localesYDesvioTrece72(b,n,T,mats)
    }
    ajustesBordilloPedagogica72(b,n)
    refugioPedagogica72(b,n)
    paraderoInstitucionalOnce72(b,n,T,mats)
    jardinInstitucionalOnce72(b,n)
  }
  if(n)for(const predio of d[prediosCruceTrece72]??[]){
    if(predio[0]===831170469||predio[0]===612595920)torreTreceSur72(b,predio,n,altura,T,mats)
    else{
      esquinaInstitucionalTrece72(b,predio,n,altura,T,mats)
      if(predio[0]===1236222944){
        accesoKuepaTrece72(b,T,mats,altura)
        bordesOccidenteTrece72(b,T,mats,altura)
      }
    }
  }
  if(n)for(const predio of d[casasPedagogica72]??[])casaTejaPedagogica72(b,predio,n,altura,T,mats)
  if(n)for(const predio of d[torresSurPedagogica72]??[])torresPedagogicaSur72(b,predio,n,altura,T,mats)
  if(t.id==='1_9'&&n){
    const vidrio=d[1].find(([id])=>id===1123972601)
    if(vidrio)montantesOnce72(b,vidrio[3],altura,n,T)
  }
  if(n&&d[frenteDecima72])torreFrenteDecima72(b,d[frenteDecima72],altura,n,T,mats)
  if(n&&d[oficinasLadrilloChile72])oficinasFrenteChile72(b,d[oficinasLadrilloChile72],altura,n,T)
  if(t.id==='2_9'&&n){
    const centro=d[1].find(([id])=>id===1229084319)
    if(centro)vallaAvenidaChile72(b,centro[3],altura,n,T,mats)
  }
  if(n&&d[casaDeTeja72])casaDeTejaDelSur72(b,d[casaDeTeja72][3],altura,n,T)
  if(n&&d[casonaNovena72])casonaDeLaNovena72(b,d[casonaNovena72][3],altura,n,T)
  if(t.id==='2_9'&&n){
    const centro=d[1].find(([id])=>id===1229084319)
    if(centro)avenidaChile72(b,centro,altura,n,T,mats)
    const locales=d[torreLocalesPorciuncula72]
    if(locales){
      oficinasGrisesPorciuncula72(b,locales,altura,n,T)
      if(n===2)farmaciaFrenteChile72(b,locales,altura,T,mats)
    }
    if(d[temploAvenidaChile72])rematesTemploChile72(b,n)
  }
  if(n&&d[predioBBVA72])torreBBVA72(b,d[predioBBVA72],altura,n,T,mats)
  if(n&&d[predioDunkin72])baseDunkinFidelidad72(b,d[predioDunkin72],altura,n,T)
  if(n&&d[torreTerrazas])edificioTerrazas72(b,d[torreTerrazas],altura,T,n)
  if(n&&d[torrePiedra]){
    bancoDePiedra72(b,d[torrePiedra],altura,T,n,mats)
    pasoEntreTorres72(b,n)
    aceraNovenaNorte72(b,d[0],n)
    avisoParaderoNovena72(b,n,T,mats)
    sucursalMedianaNorte72(b,n,T,mats)
  }
  if(t.id==='3_9'&&n&&d[torreOficinasRoja])oficinaLadrilloCristal72(b,d[torreOficinasRoja],altura,T,n,mats)
  if(t.id==='3_9'&&n&&d[torreRoja]){
    edificioRojoNorte(b,d[torreRoja],n,altura,T)
    remateRojoNovena72(b,d[torreRoja],altura,n,T,mats)
  }
  if (t.id === '3_10') {
    if (n) calzada(b,d[0])
    ladoSur(b,d,altura,n,T,mats)
    if(n){
      for(const p of d[vitrinasSur72]??[])frenteSurNovena72(b,p,n,altura,T)
      separadorCercaNovena72(b,n)
      plazoletaOccidenteNovena72(b,n)
      if(d[conjuntoDeLadrillo])muroHistoricoNovena72(b,n)
      logosLocales72(b,n,T,mats)
      aleroHistorico72(b,d,n,altura)
    }
  }
  const anillo = d[volumen]
  if (!anillo) return
  const [, estilo, alto, aLaCalle] = sectores[t.id]
  let area = 0
  let minimo = Infinity
  let maximo = -Infinity
  for (let i = 0; i < anillo.length; i++) {
    const [x, z] = anillo[i]
    const [X, Z] = anillo[(i + 1) % anillo.length]
    area += x * Z - z * X
    const h = altura(x, z)
    minimo = Math.min(minimo, h)
    maximo = Math.max(maximo, h)
  }
  const referencia = (maximo + minimo) / 2
  if(estilo==='hdi') {
    bordeJardineraHDI(b,anillo,n)
    if(n===2) vadoAzul(b)
  }
  for (let i = 0; i < anillo.length; i++) {
    const f = alzado(b, altura, anillo, i, Math.sign(area), referencia)
    const nivel = aLaCalle.includes(i) ? n : Math.min(n,1)
    if (f.largo < 2) f.paño('solid', estilo === 'hdi' ? 0xded0ae : estilo === 'piedra' ? 0x686866 : 0xb5947d, 0, f.largo, .09, alto, 0)
    else if (estilo === 'hdi') {
      aseguradora(f, i, nivel)
      if(i===3)accesosHdiNorte(f,nivel)
    }
    else if (estilo === 'piedra') oficinaSur(b,f,nivel,i,T,mats)
    else ladrilloSur(f, nivel)
  }
  const contorno = anillo.map(([x,z]) => new T.Vector2(x,z))
  const posiciones = anillo.map(([x,z]) => [x,alto + referencia - altura(x,z),z])
  for (const indices of T.ShapeUtils.triangulateShape(contorno,[])) {
    const [a,c,e] = indices.map(i => posiciones[i])
    const arriba = (c[2]-a[2])*(e[0]-a[0]) > (c[0]-a[0])*(e[2]-a[2])
    b.face('cement',arriba ? [a,c,e] : [a,e,c],0x969084)
  }
}
